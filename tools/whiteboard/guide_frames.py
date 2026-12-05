"""Compose each narrated chalkboard from its authored lines and graph."""

import re

from PIL import Image, ImageDraw
from guide_ink import display_math, ink_bounds, paint_strokes
from guide_plots import BLUE, GREEN, INK, PAPER, font, plot_for, review_plot

WIDTH, HEIGHT = 1024, 576
LEFT = 54
TOP = 158


def ink_row(text, max_width, preferred):
    paths, advance = display_math(text)
    scale = min(preferred, max_width / max(1, advance))
    left, top, _, bottom = ink_bounds(paths)
    return [
        ([(LEFT + (x - left) * scale, (y - top) * scale) for x, y in pts], p * scale) for pts, p in paths
    ], (bottom - top) * scale


def wrap_board_line(line, width, preferred):
    # Keep shorter equations together. Break wordy classifications and point lists at natural spaces.
    if display_math(line)[1] * min(preferred, 2.55) <= width:
        return [line]
    parts = re.findall(r"\([^()]*\),?|\S+", line)
    if "".join(parts).replace(" ", "") != line.replace(" ", ""):
        return [line]
    rows = []
    for word in parts:
        if not rows or display_math(rows[-1] + " " + word)[1] * min(preferred, 2.55) > width:
            rows.append(word)
        else:
            rows[-1] += " " + word
    return rows


def chapter_board(n, lesson, i):
    title, _, *lines = lesson["steps"][i]
    # Chalkboard SE uses the keyboard minus glyph for headings.
    title = title.replace("−", "-")
    image = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
    d = ImageDraw.Draw(image)
    heading_size = 44
    while d.textlength(title, font=font(heading_size)) > 780:
        heading_size -= 1
    d.text((LEFT, 27), title, fill=GREEN, font=font(heading_size))
    review = "concepts" in lesson
    label = f"Lesson {n}" if review else f"Question {n}"
    d.text((WIDTH - LEFT, 48), label, anchor="rm", font=font(24), fill=BLUE)
    d.line([(LEFT, 95), (181, 94), (243, 96)], fill=GREEN, width=2)
    diagram = review_plot(lesson.get("diagrams", {}).get(str(i))) if review else plot_for(n, i, len(lesson["steps"]))
    available = 530 if diagram else WIDTH - 2 * LEFT
    if diagram:
        diagram.thumbnail((366, 324), Image.Resampling.LANCZOS)
    if i and not review:
        previous = lesson["steps"][i - 1][-1]
        carry, width = display_math(previous)
        if width < 360 and previous not in lines:
            d.text((LEFT, 111), "Last step", font=font(21), fill=BLUE)
            scale = min(2.0, 770 / max(1, width))
            left, top, _, _ = ink_bounds(carry)
            carry = [
                ([(172 + (x - left) * scale, 108 + (y - top) * scale) for x, y in pts], p * scale)
                for pts, p in carry
            ]
            paint_strokes(image, carry, BLUE)
    if lines[0] == "Zero | Multiplicity | Effect":
        origins = [LEFT, 250, 560]
        widths = [155, 272, 410]
        groups = []
        for index, line in enumerate(lines):
            paths = []
            for cell, origin, limit in zip(line.split(" | "), origins, widths, strict=True):
                word, _ = ink_row(cell, limit, 3.8)
                paths.extend([([(x + origin - LEFT, y + TOP + 71 * index) for x, y in pts], pen)
                              for pts, pen in word])
            groups.append(paths)
        d.line((LEFT, TOP + 50, WIDTH - LEFT, TOP + 50), fill=BLUE, width=2)
        return image, groups

    rows = [
        (line_i, part)
        for line_i, line in enumerate(lines)
        for part in wrap_board_line(line, available, 4.1)
    ]
    # Keep the entire result above the native player's bottom control area.
    max_area = 453 - TOP
    preferred = 4.5 if len(rows) <= 3 else 3.8

    def measure():
        return [(idx, *ink_row(text, available, preferred)) for idx, text in rows]

    content = measure()
    while sum(h for _, _, h in content) + 11 * (len(rows) - 1) > max_area:
        preferred *= 0.94
        content = measure()
    gap = min(45, (max_area - sum(h for _, _, h in content)) / max(1, len(rows) - 1))
    y = TOP if len(rows) > 2 else TOP + 25
    groups = [[] for line in lines]
    for idx, paths, h in content:
        groups[idx].extend([([(x, b + y) for x, b in pts], pen) for pts, pen in paths])
        y += h + gap
    if diagram:
        image.paste(diagram, (WIDTH - LEFT - diagram.width, TOP + (260 - diagram.height) // 2))
    return image, groups


def chapter_images(n, lesson, i, cue, frames, fps, folder):
    image, groups = chapter_board(n, lesson, i)
    all_frames = {}

    def snapshot(frame, board):
        path = folder / f"{i}-{frame:05}.png"
        board.save(path, compress_level=1)
        all_frames[frame] = path

    snapshot(0, image)
    # Anchor each operation to a spoken phrase, keeping the last result visible to pause on.
    captions = cue["captions"]

    def local(p):
        return round((p["start"] - cue["start"]) * fps) + 4

    duration = frames - 8
    starts = []
    for j in range(len(groups)):
        expected = round(j * duration / len(groups)) + 4
        closest = min(
            [expected] + [local(p) for p in captions if abs(local(p) - expected) < fps],
            key=lambda target: abs(target - expected) if target != expected else fps * 0.8,
        )
        starts.append(max(starts[-1] + 2 if starts else 4, closest))
    for j, (paths, start, end) in enumerate(zip(groups, starts, starts[1:] + [frames])):
        write = max(
            1, min(end - start - 1, round(fps * min(2.3, 0.45 + sum(len(p) for p, _ in paths) / 550)))
        )
        color = (
            GREEN
            if j == len(groups) - 1 and i == len(lesson["steps"]) - 1
            else BLUE
            if j == 0 and len(groups) > 1
            else INK
        )
        for k in range(1, write + 1):
            current = image.copy()
            paint_strokes(current, paths, color, k / write)
            snapshot(start + k - 1, current)
        image = current
    return all_frames, image
