"""Lay out and progressively draw the guide's mathematical notation in marker strokes."""

import math
import re

from PIL import Image, ImageDraw
from lettering import LETTERS, parse_glyph
from math_layout import ink_bounds

# Letter coordinates share the ten-unit cap height of the original whiteboard.
EXTRA = {
    "A": "0,10 3.8,0 7.5,10 / 1.4,6.6 6.3,6.5",
    "B": "1,10 1,0 Q10,-1 6,4 Q5,5 1,5 Q9,3.8 7,8 Q6,10 1,10",
    "D": "1,10 1,0 Q7,-.5 7,5 Q7,10 1,10",
    "E": "7,0 1,0 1,10 7,10 / 1,4.8 6,4.8",
    "G": "7,1 Q0,-3 .5,6 Q.5,11 6.8,9.3 L6.8,5.8 4,5.8",
    "I": "1,0 6.5,0 / 3.8,0 3.7,10 / 1,10 6.5,10",
    "J": "2.4,0 7.2,0 / 6,0 6,7 Q5.9,12 .6,8",
    "K": "1,0 1,10 / 7,0 1,6 7,10",
    "L": "1,0 1,10 7,10",
    "M": ".5,10 1,0 4.8,6 8.5,0 9,10",
    "N": "1,10 1,0 7.5,10 7.5,0",
    "O": "4,0 Q0,0 .4,6 Q.5,11 4.7,10 Q9,10 8,4 Q7.8,0 4,0",
    "Q": "4,0 Q0,0 .5,6 Q.5,11 5,10 Q9,9 8,4 Q7.8,0 4,0 / 5,7 9,11",
    "T": "0,0 8.4,0 / 4.2,0 4,10",
    "U": ".6,0 .8,7 Q2,13 7.6,8 L8,0",
    "X": "0,0 7,10 / 7,0 0,10",
    "Y": "0,0 4,5 8,0 / 4,5 4,10",
    "Z": "0,0 7.5,0 0,10 7.5,10",
    "/": ".3,11 6.2,-1",
    "[": "4,-1 1,-1 1,11 4,11",
    "]": "1,-1 4,-1 4,11 1,11",
    "{": "4,-1 Q1,-1 2,3 Q2,5 0,5 Q2,5 2,7 Q1,11 4,11",
    "}": "0,-1 Q3,-1 2,3 Q2,5 4,5 Q2,5 2,7 Q3,11 0,11",
    ":": "2,4 2.1,4.1 / 2,9 2.1,9.1",
    ".": "1.4,9.8 1.5,9.9",
    "'": "2,0 .6,2.8",
    "!": "2,0 1.8,7 / 1.8,10 1.9,10",
    ";": "2,4 2.1,4.1 / 2,8.5 .8,11",
    ">": ".5,1.5 6.6,5.3 .7,9.2",
    "≤": "6.5,1.1 .7,4.6 6.5,7.5 / .7,10 6.5,10",
    "≠": ".2,4 7,4 / .3,7 7,7 / 6.2,.5 1,10",
    "→": "0,5 12,5 / 8,1.8 12,5 8,8.2",
    "←": "12,5 0,5 / 4,1.8 0,5 4,8.2",
    "∞": "5.2,5.8 Q2.1,.5 .4,4.6 Q-1,10 2.2,8.7 Q3.6,8.3 5.2,5.8 Q8.4,.1 10.2,4.6 Q11.6,9.3 8.3,8.5 Q6.9,8 5.2,5.8",
    "∪": ".6,2 .6,6 Q1,12 6.9,8 L7.2,2",
    "∈": "7,2 Q0,1 .8,6 Q1,10 7,9 / 1,5.5 6.1,5.5",
    "∘": "3,3.5 Q0,3.7 .5,6.5 Q1,9 4,7.5 Q6.4,5 3,3.5",
    "≈": "0,4 Q2,1.5 4,3.2 Q6,5 8,2.8 / 0,7.4 Q2,5 4,6.8 Q6,8.4 8,6.3",
    "…": "1,9 1.1,9 / 4,9 4.1,9 / 7,9 7.1,9",
    "%": "1,10 7,0 / 1,1 Q-1,3 1.3,3.3 Q3,2 1,1 / 6.4,7 Q4,9 6.6,9.8 Q8.5,8.4 6.4,7",
}
GLYPHS = {**LETTERS, **{key: parse_glyph(spec) for key, spec in EXTRA.items()}}
SUP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ", "0123456789−+n")
SUP_CHARS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ"
NORMAL = str.maketrans(
    {
        "’": "'",
        "‘": "'",
        "–": "−",
        "-": "−",
        "⇒": "→",
        "•": "·",
        "⋅": "·",
        "∕": "/",
        "⁄": "/",
        "ℝ": "R",
        "∅": "{}",
        "½": "1/2",
        "¼": "1/4",
        " ": " ",
        "\u00a0": " ",
    }
)


def shifted(paths, x=0, y=0):
    return [([(a + x, b + y) for a, b in points], pen) for points, pen in paths]


def group_end(text, start):
    depth = 1
    for i in range(start + 1, len(text)):
        depth += (text[i] == "(") - (text[i] == ")")
        if not depth:
            return i + 1
    return len(text)


def radical_end(text, i):
    if i < len(text) and text[i] == "(":
        return group_end(text, i)
    match = re.match(r"[−-]?\d+(?:\.\d+)?|[a-zA-Z]", text[i:])
    if match:
        end = i + match.end()
        while end < len(text) and text[end] in SUP_CHARS:
            end += 1
        return end
    return i


def pen_text(text, size=1):
    """Return paths and advance. Raised powers and indexed radical bars follow their operands."""
    text = text.translate(NORMAL)
    out, x, i = [], 0, 0
    while i < len(text):
        c = text[i]
        if c.isspace():
            x += 3.8 * size
            i += 1
            continue
        if c in SUP_CHARS and not text.startswith("⁴√", i) or c == "^":
            if c == "^":
                start = i + 1
                if text[start : start + 1] == "(":
                    end = group_end(text, start)
                    exponent = text[start + 1 : end - 1]
                else:
                    match = re.match(r"[−+]?\d+|[a-z]", text[start:])
                    if not match:
                        raise ValueError(f"Unrecognized exponent in {text!r}")
                    end = start + match.end()
                    exponent = text[start:end]
            else:
                end = i + 1
                while end < len(text) and text[end] in SUP_CHARS:
                    end += 1
                exponent = text[i:end].translate(SUP)
            part, w = pen_text(exponent, size * 0.61)
            out.extend(shifted(part, x, -4 * size))
            x += w
            i = end
            continue
        if c in "√∛∜" or text.startswith("⁴√", i):
            index = "3" if c == "∛" else "4" if c in "∜⁴" else ""
            start = i + (2 if c == "⁴" else 1)
            end = radical_end(text, start)
            inner = text[start:end]
            if inner.startswith("(") and inner.endswith(")"):
                inner = inner[1:-1]
            part, w = pen_text(inner, size)
            offset = 9 * size if index else 7.7 * size
            top = min(0, ink_bounds(part)[1] if part else 0) - 1.6 * size
            out.append(
                (
                    [
                        (x + 0.7 * size, 6.5 * size),
                        (x + 2.6 * size, 5.7 * size),
                        (x + 4.8 * size, 10.3 * size),
                        (x + offset, top),
                        (x + offset + w, top),
                    ],
                    size,
                )
            )
            if index:
                idx, _ = pen_text(index, 0.47 * size)
                out.extend(shifted(idx, x, -2.3 * size))
            out.extend(shifted(part, x + offset))
            x += offset + w + 2 * size
            i = end
            continue
        paths = GLYPHS.get(c)
        if paths is None:
            raise ValueError(f"Unsupported whiteboard character {c!r} in {text!r}")
        for path in paths:
            out.append(([(x + a * size, b * size) for a, b in path], size))
        x += (max(a for path in paths for a, _ in path) + 2.1) * size
        i += 1
    return out, x


def paint_strokes(image, paths, color, position=1):
    left, top, right, bottom = ink_bounds(paths)
    x0, y0 = math.floor(left) - 2, math.floor(top) - 2
    w, h = math.ceil(right) - x0 + 3, math.ceil(bottom) - y0 + 3
    mask = Image.new("L", (2 * w, 2 * h))
    draw = ImageDraw.Draw(mask)
    remaining = sum(math.dist(a, b) for pts, _ in paths for a, b in zip(pts, pts[1:])) * position
    for pts, pen in paths:
        points = [(2 * (x - x0), 2 * (y - y0)) for x, y in pts]
        width = max(2, round(1.9 * pen))
        distance = sum(math.dist(a, b) for a, b in zip(pts, pts[1:]))
        if distance < pen * 0.45:
            x, y = points[0]
            r = max(width / 2, 1.6)
            draw.ellipse((x - r, y - r, x + r, y + r), fill=255)
        elif remaining >= distance:
            draw.line(points, fill=255, width=width, joint="curve")
        else:
            for a, b in zip(points, points[1:]):
                d = math.dist(a, b) / 2
                if remaining < d:
                    ratio = remaining / d
                    draw.line(
                        [a, (a[0] + ratio * (b[0] - a[0]), a[1] + ratio * (b[1] - a[1]))],
                        fill=255,
                        width=width,
                    )
                    break
                draw.line([a, b], fill=255, width=width)
                remaining -= d
            break
        remaining -= distance
        if remaining <= 0:
            break
    image.paste(color, (x0, y0, x0 + w, y0 + h), mask.resize((w, h), Image.Resampling.LANCZOS))


def display_math(text):
    """Stack simple quotients on each side of an equality; keep operation order explicit."""
    pieces = re.split(r"( = | → | ≠ | < | > | ≤ | ≥ )", text)
    result, x = [], 0
    for piece in pieces:
        depth, slashes = 0, []
        for i, c in enumerate(piece):
            if c == "(":
                depth += 1
            elif c == ")":
                depth -= 1
            elif c == "/" and depth == 0:
                slashes.append(i)
        stacked = False
        if len(slashes) == 1 and not re.search(r"[a-zA-Z]{3,}|[:,;]", piece):
            a, b = piece[: slashes[0]], piece[slashes[0] + 1 :]
            # A trailing product or sum following a slash is not all in its denominator.
            simple = r"(?:\([^()]+\)|[−+]?\d*[a-zA-Z0-9√∛⁰¹²³⁴⁵⁶⁷⁸⁹]+)"
            if re.fullmatch(simple, a) and re.fullmatch(simple, b):
                a = a[1:-1] if a.startswith("(") else a
                b = b[1:-1] if b.startswith("(") else b
                num, wn = pen_text(a, 0.78)
                den, wd = pen_text(b, 0.78)
                w = max(wn, wd) + 2.8
                result.extend(shifted(num, x + (w - wn) / 2, 3.4 - ink_bounds(num)[3]))
                result.append(([(x, 5.5), (x + w, 5.5)], 0.65))
                result.extend(shifted(den, x + (w - wd) / 2, 7.6 - ink_bounds(den)[1]))
                x += w + 1.4
                stacked = True
        if not stacked:
            part, w = pen_text(piece)
            result.extend(shifted(part, x))
            x += w
    return result, x
