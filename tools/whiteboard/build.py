"""Build the locally playable lesson using Python 3, Pillow, websockets and FFmpeg.

Run: python tools/whiteboard/build.py
Set OPENAI_API_KEY or save the key in config/openai-api-key.txt.
Only narration generation connects to OpenAI. Completed takes are cached locally.
"""
from array import array
import bisect
import json
import math
from pathlib import Path
import re
import subprocess
import tempfile
import wave

from PIL import Image, ImageDraw

from lettering import lettering
from lesson import LESSON
from image_playback import export_images
from narration import api_key, narrate

SITE = Path(__file__).resolve().parents[2] / 'site'
MEDIA = SITE / 'media'
SIZE = (1024, 576)
FPS = 20
RATE = 24000
STEP_HOLD_SECONDS = 3
SENTENCE_HOLD_SECONDS = 1.4
SCALE = 2
PAPER = '#fcfbf6'
COLORS = {'ink': '#20343a', 'green': '#11645a', 'note': '#235e91'}


def run(args):
    subprocess.run(args, check=True)


def layout(text, x, y, scale, max_width):
    paths, right = lettering(text, x, y, scale)
    if right - x > max_width:
        paths, _ = lettering(text, x, y, scale * max_width / (right - x))
    return paths


def geometry(paths):
    segments, distances = [], [0.0]
    for points, pen in paths:
        for start, end in zip(points, points[1:]):
            segments.append((start, end, pen))
            distances.append(distances[-1] + math.dist(start, end))
    return segments, distances


def ink_between(draw, segments, distances, start, end, color):
    for i in range(bisect.bisect_right(distances, start)-1, len(segments)):
        if distances[i] >= end:
            break
        p, q, pen = segments[i]
        length = distances[i+1] - distances[i]
        if length == 0:
            continue
        begin = max(0, (start-distances[i])/length)
        finish = min(1, (end-distances[i])/length)
        def along(f):
            return tuple(round((a + f*(b-a))*SCALE) for a, b in zip(p, q))
        p1, p2 = along(begin), along(finish)
        width = max(2, round(.82*pen*SCALE))
        draw.line([p1, p2], fill=color, width=width)
        r = width // 2
        for x, y in (p1, p2):
            draw.ellipse((x-r, y-r, x+r, y+r), fill=color)


def encode_board(output, board, paths, color, frames, write_frames):
    segments, distances = geometry(paths)
    draw = ImageDraw.Draw(board)
    length = distances[-1]
    write_frames = min(frames, write_frames)
    for i in range(write_frames):
        ink_between(draw, segments, distances, length*i/write_frames,
                    length*(i+1)/write_frames, color)
        rgb = board.resize(SIZE, Image.Resampling.LANCZOS).tobytes()
        output.write(rgb)
    for _ in range(frames-write_frames):
        output.write(rgb)


QUESTIONS = [
    "What does this bar cover?",
    "Where does the 9 come from?",
    "How do we split 25 copies?",
    "What stays under the root?",
    "Can we get back to 243a^{25}?",
]


def smooth(value):
    value = min(1, max(0, value))
    return value * value * (3 - 2 * value)


def pixels(board):
    return board.resize(SIZE, Image.Resampling.LANCZOS).tobytes()


def glyph_stamp(text, color, size):
    paths, end = lettering(text, 4, 4 + size * 3, size)
    stamp = Image.new('RGBA', (math.ceil((end + 4) * SCALE), math.ceil((18 * size + 8) * SCALE)))
    segments, distances = geometry(paths)
    ink_between(ImageDraw.Draw(stamp), segments, distances, 0, distances[-1], color)
    return stamp


def stamp_at(board, stamp, x, y):
    board.paste(stamp, (round(x*SCALE), round(y*SCALE)), stamp)


def mark(draw, points, color, width=2):
    draw.line([(round(x*SCALE), round(y*SCALE)) for x, y in points],
              fill=color, width=round(width*SCALE), joint='curve')


def pause_frame(cue, phrase, fallback, frames):
    """Anchor motion to the matching phrase in this recording."""
    for part in cue['captions']:
        if phrase in part['text'].lower():
            return round((part['start'] - cue['start'])*FPS)
    return round(frames*fallback)


def animate_nine(output, board, line, frames, cue):
    # One copy of the matched 9s goes in front. The whole 81 remains visible on the previous line.
    motion = round(1.4 * FPS)
    travel = max(FPS, pause_frame(cue, 'write nine', .28, frames))
    leftover = max(travel + motion, pause_frame(cue, 'the three', .58, frames))
    green = COLORS['green']
    prefix, digit_x = lettering('= ', 46, 405, 4.45)
    digit, root_x = lettering('9', digit_x, 405, 4.45)
    tail = layout('√{3a^{25}}', root_x, 405, 4.45, 360)
    pair_mark = [([(229, 269), (296, 271), (374, 268)], 2.3),
                 ([(121, 365), (154, 367), (189, 364)], 2.3)]
    encode_board(output, board, pair_mark + prefix, green, travel, min(travel, FPS))
    nine = glyph_stamp('9', green, 4.45)
    for j in range(motion):
        t = j / (motion - 1)
        # Carry the copy through the empty gutter beside the work, then along its new row.
        down = smooth(t / .52)
        across = smooth((t - .52) / .48)
        x = 401 + 28 * down + (digit_x - 429) * across
        y = 231 + (405 - 231) * down
        moving = board.copy()
        stamp_at(moving, nine, x-4, y-4-4.45*3)
        output.write(pixels(moving))
    strokes, lengths = geometry(digit)
    ink_between(ImageDraw.Draw(board), strokes, lengths, 0, lengths[-1], green)
    still = pixels(board)
    for _ in range(leftover - travel - motion):
        output.write(still)
    notes = margin_note(line, 405)
    remaining = frames - leftover
    tail_frames = min(remaining//2, 2*FPS)
    encode_board(output, board, tail, green, tail_frames, tail_frames)
    encode_board(output, board, notes, COLORS['note'], remaining-tail_frames, 2*FPS)


def animate_groups(output, board, line, frames, cue):
    # Show all 25 factors first. Animate the *same* factors to their destinations.
    split = pause_frame(cue, 'now split', .66, frames)
    spare = pause_frame(cue, 'one left over', .32, frames)
    separate_rows = round(.44 * FPS)
    gather_groups = round(.86 * FPS)
    label = max(split + separate_rows + gather_groups,
                pause_frame(cue, 'twelve in each', .85, frames))
    note = COLORS['note']
    regular = glyph_stamp('a', COLORS['ink'], 2.85)
    single = glyph_stamp('a', '#964822', 2.85)
    group_label = glyph_stamp('12 copies', note, 2.25)
    spare_label = glyph_stamp('1 spare', '#964822', 2.25)
    prefix, end = lettering('25', 84, 217, 4)
    suffix, _ = lettering(' = 12 + 12 + 1', end, 217, 4)
    marks = geometry(suffix + margin_note(line, 217))
    prefix_paths, lengths = geometry(prefix)
    ink_between(ImageDraw.Draw(board), prefix_paths, lengths, 0, lengths[-1], COLORS['ink'])
    for i in range(frames):
        if i >= split:
            # Complete the written count as the two groups settle.
            span = max(1, frames-split-FPS//2)
            length = marks[1][-1]
            ink_between(ImageDraw.Draw(board), *marks, length*min(1,(i-split)/span),
                        length*min(1,(i-split+1)/span), note)
        frame = board.copy()
        count = min(25, 1 + int(i * 25 / (2.0*FPS)))
        for n in range(count):
            x0, y0 = 72 + 35*n, 319
            if n == 24:
                vertical = smooth((i - spare) / (FPS * .55))
                x, y = x0, y0 + (351 - y0) * vertical
            else:
                # Separate vertically before gathering so the two rows never cross each other.
                vertical = smooth((i - split) / separate_rows)
                horizontal = smooth((i - split - separate_rows) / gather_groups)
                x1 = 110 + (n // 12) * 370 + (n % 6) * 42
                y1 = 288 if n % 12 < 6 else 351
                x = x0 + (x1 - x0) * horizontal
                y = y0 + (y1 - y0) * vertical
            stamp_at(frame, single if n == 24 and i >= spare else regular, x, y)
        if i >= label:
            draw = ImageDraw.Draw(frame)
            for x in (114, 484):
                mark(draw, [(x, 405), (x+1, 413), (x+225, 414), (x+226, 405)], note)
                stamp_at(frame, group_label, x+36, 419)
            stamp_at(frame, spare_label, 864, 419)
        output.write(pixels(frame))
    return frame


def margin_note(line, y):
    strokes = [([(592, y+14), (579, y+16), (559, y+16)], 1.8)]
    for n, words in enumerate(line.note.splitlines()):
        strokes.extend(layout(words, 616, y + n * 34 + 1, 2.45, 364))
    return strokes


def write_line(output, board, line, row, frames, chapter):
    y = 123 + row * 94
    # Keep the equals signs in the margin when one line continues the previous line.
    x = 46 if line.math.startswith('=') else 84
    math_strokes = layout(line.math, x, y, 4.45, 518 - x)
    notes = margin_note(line, y)
    color = COLORS['green'] if (chapter, row) in {(1, 3), (2, 3), (3, 2), (4, 3)} else COLORS['ink']
    math_frames = min(frames // 2, max(FPS, round(math_length(math_strokes) / 380 * FPS)))
    encode_board(output, board, math_strokes, color, math_frames, math_frames)
    rest = frames - math_frames
    encode_board(output, board, notes, COLORS['note'], rest,
                 min(rest, max(FPS, round(math_length(notes) / 420 * FPS))))


def short_captions(text, pcm, start):
    # Split at spoken sentence/clause breaks, then snap each boundary to a nearby pause.
    phrases = []
    for sentence in re.split(r'(?<=[.?!:])\s+', text):
        if len(sentence) > 88:
            phrases.extend(re.split(r'(?<=,)\s+', sentence))
        else:
            phrases.append(sentence)
    samples = array('h', pcm)
    duration = len(samples) / RATE
    total_words = len(text.split())
    used_words = 0
    boundaries = [0]
    for phrase in phrases[:-1]:
        used_words += len(phrase.split())
        expected = duration * used_words / total_words
        left = max(boundaries[-1] + .15, expected - .7)
        right = min(duration - .1, expected + .7)
        windows = range(math.ceil(left * 50), math.floor(right * 50) + 1)
        def pause_score(i):
            sound = samples[i * (RATE//50):(i+1) * (RATE//50)]
            volume = sum(abs(sample) for sample in sound) / max(len(sound), 1)
            return volume + abs(i / 50 - expected) * 55
        boundary = min(windows, key=pause_score) / 50 if windows else expected
        boundaries.append(boundary)
    boundaries.append(duration)
    return [{'start': round(start + a, 3), 'end': round(start + b, 3), 'text': phrase}
            for phrase, a, b in zip(phrases, boundaries, boundaries[1:])]


def pace_take(text, pcm, start, fps):
    """Insert thinking time at sentence breaks where the recording is already quiet."""
    captions = short_captions(text, pcm, start)
    end = round(start + len(pcm) / (2 * RATE), 3)
    raw = {'start': round(start, 3), 'end': end, 'text': text, 'captions': captions}
    paced_captions = [dict(part) for part in captions]
    samples = memoryview(pcm).cast('h')
    samples_per_frame = RATE // fps
    half_window = RATE // 16
    holds = {}
    audio = bytearray()
    previous = 0
    added = 0
    for i, part in enumerate(captions[:-1]):
        if not part['text'].rstrip().endswith(('.', '?', '!')):
            continue
        expected = (part['end'] - start) * fps
        # Caption boundaries are approximate. Require a quiet eighth of a second
        # before lengthening it, so a timing estimate cannot split a spoken word.
        first = max(math.ceil(expected - .45 * fps), math.ceil(half_window / samples_per_frame))
        last = min(math.floor(expected + .45 * fps), (len(samples) - half_window) // samples_per_frame)
        for frame in sorted(range(first, last + 1), key=lambda n: abs(n - expected)):
            center = frame * samples_per_frame
            if not (captions[i]['start'] + .15 < start + frame / fps < captions[i+1]['end'] - .15):
                continue
            if center * 2 <= previous or max(map(abs, samples[center-half_window:center+half_window])) > 200:
                continue
            hold = round(SENTENCE_HOLD_SECONDS * fps)
            holds[frame] = hold
            audio.extend(pcm[previous:center * 2])
            audio.extend(bytes(hold * samples_per_frame * 2))
            previous = center * 2
            added += hold
            # Both captions meet at the silent cut. Keep the finished idea visible during the hold.
            boundary = round(start + (frame + added) / fps, 3)
            paced_captions[i]['end'] = boundary
            paced_captions[i+1]['start'] = boundary
            break
    audio.extend(pcm[previous:])
    for original, paced in zip(captions, paced_captions):
        for edge in ('start', 'end'):
            if paced[edge] == original[edge]:
                elapsed = original[edge] - start
                extra = sum(hold for f, hold in holds.items() if f / fps <= elapsed)
                paced[edge] = round(original[edge] + extra / fps, 3)
    return raw, {**raw, 'captions': paced_captions, 'end': round(end + added / fps, 3)}, audio, holds


class HeldFrames:
    """Keep the last rendered frame on screen during each added silence."""

    def __init__(self, stream, holds):
        self.stream = stream
        self.holds = holds
        self.count = 0

    def write(self, pixels):
        self.count += 1
        for _ in range(1 + self.holds.get(self.count, 0)):
            self.stream.write(pixels)


def build(folder, takes, *, lesson=LESSON, headings=QUESTIONS, stem='radicals-1',
          chapters_js='radicalVideoChapters', render_cue=None):
    MEDIA.mkdir(exist_ok=True)
    timeline = []
    track = folder / 'voice.wav'
    silent = folder / 'board.mp4'
    encoder = subprocess.Popen([
        'ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
        '-s', '1024x576', '-r', str(FPS), '-i', '-', '-c:v', 'libx264',
        '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', silent
    ], stdin=subprocess.PIPE)
    clock = 0
    with wave.open(str(track), 'wb') as voice:
        voice.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        for chapter_number, (title, lines) in enumerate(lesson):
            board = Image.new('RGB', tuple(n*SCALE for n in SIZE), PAPER)
            timeline.append({'title': title, 'start': clock/FPS, 'cues': []})
            heading = layout(headings[chapter_number], 46, 26, 3.5, 925)
            heading.append(([(46, 82), (160, 81), (256, 83)], 1.6))
            count = FPS
            encode_board(encoder.stdin, board, heading, COLORS['green'], count, count)
            voice.writeframes(bytes(count*RATE//FPS*2))
            clock += count
            diagram = None
            for row, line in enumerate(lines):
                pcm, text = takes[chapter_number][row]
                start = clock/FPS
                spoken = len(pcm) / (2*RATE)
                frames = math.ceil((spoken + .45) * FPS)
                cue, paced, audio, holds = pace_take(text, pcm, start, FPS)
                timeline[-1]['cues'].append(paced)
                holds[frames] = STEP_HOLD_SECONDS * FPS
                length = frames + sum(holds.values())
                voice.writeframes(audio + bytes(length * RATE // FPS * 2 - len(audio)))
                output = HeldFrames(encoder.stdin, holds)
                if render_cue:
                    render_cue(output, board, chapter_number, row, frames, cue)
                elif (chapter_number, row) == (1, 3):
                    animate_nine(output, board, line, frames, cue)
                elif (chapter_number, row) == (2, 1):
                    diagram = animate_groups(output, board, line, frames, cue)
                else:
                    transition = 0
                    if diagram is not None:
                        transition = FPS // 2
                        for j in range(transition):
                            blend = Image.blend(diagram, board, (j+1)/transition)
                            output.write(pixels(blend))
                        diagram = None
                    write_line(output, board, line, row, frames-transition, chapter_number)
                if output.count != frames:
                    raise ValueError(f"{stem}: expected {frames} animation frames, drew {output.count}")
                clock += length
                if chapter_number == 0 and row == 1:
                    board.resize(SIZE, Image.Resampling.LANCZOS).save(folder / f'{stem}-poster.png')
            print(f'Wrote {title} at {clock/FPS:.1f}s', flush=True)
    encoder.stdin.close()
    if encoder.wait():
        raise RuntimeError('Video encoder failed')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', silent, '-i', track, '-c:v', 'copy',
         '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', folder / f'{stem}.mp4'])
    (folder / f'{stem}-cues.js').write_text(f'window.{chapters_js} = ' +
        json.dumps(timeline, indent=2, ensure_ascii=False) +
        f';\nwindow.{chapters_js.removesuffix("Chapters")}Voice = "OpenAI Marin";\n')

    export_images(folder / f"{stem}.mp4", MEDIA)
    for name in (f'{stem}.mp4', f'{stem}-poster.png', f'{stem}-cues.js'):
        (folder / name).replace(MEDIA / name)


def math_length(paths):
    return sum(math.dist(a, b) for points, _ in paths for a, b in zip(points, points[1:]))


if __name__ == '__main__':
    key = api_key()
    takes = [[narrate(line.speech, key) for line in lines] for _, lines in LESSON]
    with tempfile.TemporaryDirectory(dir=MEDIA.parent.parent / 'tools') as temp:
        build(Path(temp), takes)
