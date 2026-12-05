"""Serve the tutor's public files on localhost from any working directory."""
import argparse
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class TutorHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        self.range_length = None
        self.seekable_media = False
        path = Path(self.translate_path(self.path)).resolve()
        allowed = path in {ROOT, ROOT / 'index.html'} or any(
            path.is_relative_to(ROOT / directory) for directory in ('site', 'sources', 'study')
        )
        if not allowed:
            self.send_error(404)
            return None
        self.seekable_media = path.suffix.lower() == '.mp4' and path.is_file()
        if self.seekable_media and self.headers.get('Range'):
            match = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers['Range'].strip())
            if match and any(match.groups()):
                return self.media_range(path, *match.groups())
        return super().send_head()

    def end_headers(self):
        if getattr(self, 'seekable_media', False):
            self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def media_range(self, path, first, last):
        try:
            source = path.open('rb')
        except OSError:
            self.send_error(404)
            return None
        stat = os.fstat(source.fileno())
        size = stat.st_size
        modified = self.date_time_string(stat.st_mtime)
        if self.headers.get('If-Range', modified) != modified:
            source.close()
            return super().send_head()

        start = int(first) if first else max(size - int(last), 0)
        end = min(int(last), size - 1) if first and last else size - 1
        if start > end:
            source.close()
            self.send_response(416)
            self.send_header('Content-Range', f'bytes */{size}')
            self.send_header('Content-Length', '0')
            self.end_headers()
            return None

        source.seek(start)
        self.range_length = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', 'video/mp4')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self.range_length))
        self.send_header('Last-Modified', modified)
        self.end_headers()
        return source

    def copyfile(self, source, outputfile):
        if self.range_length is None:
            return super().copyfile(source, outputfile)
        remaining = self.range_length
        while remaining:
            chunk = source.read(min(remaining, 64 * 1024))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)

    def list_directory(self, path):
        self.send_error(404)
        return None


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('port', type=int, default=8000, nargs='?')
    args = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1', args.port), TutorHandler) as server:
        server.serve_forever()
