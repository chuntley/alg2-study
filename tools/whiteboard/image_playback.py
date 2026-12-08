"""Export synchronized still frames and AAC for playback without a video decoder."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import re
import subprocess
import tempfile

from PIL import Image

FPS = 5
GRID = 3


def export_images(movie, destination):
    folder = destination / (movie.stem + "-pictures")
    folder.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=folder) as tmp:
        stage = Path(tmp)
        # Drop repeated frames during writing pauses. Keep their original presentation times.
        filters = f"fps={FPS},mpdecimate=hi=384:lo=128:frac=0.02,showinfo,tile={GRID}x{GRID}"
        result = subprocess.run([
            "ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-i", str(movie),
            "-map", "0:v:0", "-vf", filters, "-threads", "1", "-fps_mode", "passthrough",
            "-start_number", "0", str(stage / "%d.png"),
            "-map", "0:a:0", "-c:a", "copy", "-movflags", "+faststart", str(stage / "voice.m4a"),
        ], capture_output=True, text=True)
        if result.returncode:
            raise RuntimeError(result.stderr[-2000:])
        ticks = [int(t) for t in re.findall(r"\bn:\s*\d+\s+pts:\s*(\d+)\s+pts_time:", result.stderr)]
        sheets = sorted(stage.glob("*.png"))
        if not ticks or ticks[0] != 0 or ticks != sorted(set(ticks)) or len(sheets) != (len(ticks)+GRID**2-1)//GRID**2:
            raise ValueError(f"Incomplete picture timeline for {movie.name}")
        for sheet in sheets:
            with Image.open(sheet) as image:
                image.save(sheet.with_suffix(".webp"), quality=86, method=2)
        timing = {"fps": FPS, "grid": GRID, "ticks": ticks}
        (stage / "timing.js").write_text(f'window.boardTimings[{json.dumps(movie.stem)}] = {json.dumps(timing, separators=(",", ":"))};\n')
        for path in [*stage.glob("*.webp"), stage / "voice.m4a", stage / "timing.js"]:
            path.replace(folder / path.name)
        for old in folder.glob("*.webp"):
            if old.stem.isdecimal() and int(old.stem) >= len(sheets):
                old.unlink()


if __name__ == "__main__":
    media = Path(__file__).resolve().parents[2] / "site/media"
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(lambda movie: export_images(movie, media), sorted(media.glob("*.mp4"))))
