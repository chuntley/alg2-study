"""Coordinate sketches used both on the written page and in the guide videos."""

from functools import lru_cache
from math import ceil, copysign, floor, hypot, sqrt
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PAPER, INK, BLUE, GREEN = "#fcfbf6", "#20343a", "#235e91", "#11645a"
FONT_DIR = Path("/System/Library/Fonts/Supplemental")


@lru_cache(maxsize=64)
def font(size):
    for candidate in (FONT_DIR / "ChalkboardSE.ttc", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(str(candidate), size)
        except OSError:
            continue
    return ImageFont.load_default(size=size)


def cbrt(x):
    return copysign(abs(x) ** (1 / 3), x)


# Axis bounds, curve, and exact points used during the lesson.
PLOTS = {
    70: ((-1, 16, -6, 4), lambda x: -2 * sqrt(x - 9), [(9, 0), (10, -2), (13, -4)]),
    71: ((-13, 2, -3, 8), lambda x: (x + 7) ** 2 / 3 - 2, [(-7, -2), (-10, 1), (-4, 1)]),
    72: ((0, 10, -4, 9), lambda x: (x - 5) ** 2 - 3, [(5, -3), (4, -2), (6, -2), (3, 1), (7, 1)]),
    73: (
        (-9, 3, -10, 2),
        lambda x: -2 * abs(x + 3) - 1,
        [(-3, -1), (-4, -3), (-2, -3), (-5, -5), (-1, -5)],
    ),
    74: ((0, 6, -5, 8), lambda x: (x - 1) * (x - 4) ** 2, [(1, 0), (2, 4), (3, 2), (4, 0), (5, 4)]),
    75: ((-1, 11, 0, 7), lambda x: sqrt(x) / 2 + 4, [(0, 4), (1, 4.5), (4, 5), (9, 5.5)]),
    76: (
        (-13, 7, -10, 0),
        lambda x: -cbrt(x + 3) - 6,
        [(-3, -6), (-4, -5), (-2, -7), (-11, -4), (5, -8)],
    ),
    78: ((-7, 7, -1, 8), lambda x: 5 - abs(x) / 2, [(0, 5), (-2, 4), (2, 4), (-4, 3), (4, 3)]),
}
PARENTS = {
    "Quadratic": (lambda x: x * x, [(-1, 1), (0, 0), (1, 1)]),
    "Square root": (sqrt, [(0, 0), (1, 1), (4, 2)]),
}


def graph(bounds, curve, points, *, shade=False, show_curve=True):
    size, left, top, right, bottom = 500, 48, 22, 456, 354
    canvas = Image.new("RGB", (size, 400), PAPER)
    d = ImageDraw.Draw(canvas)
    xmin, xmax, ymin, ymax = bounds

    def px(x):
        return left + (x - xmin) * (right - left) / (xmax - xmin)

    def py(y):
        return bottom - (y - ymin) * (bottom - top) / (ymax - ymin)

    if shade:
        for xpixel in range(left, right + 1):
            y = curve(xmin + (xpixel - left) * (xmax - xmin) / (right - left))
            d.line((xpixel, top, xpixel, min(bottom, max(top, py(y)))), fill="#c9dfd1")
    for x in range(ceil(xmin), floor(xmax) + 1):
        d.line((px(x), top, px(x), bottom), fill="#d8dcd6", width=1)
    for y in range(ceil(ymin), floor(ymax) + 1):
        d.line((left, py(y), right, py(y)), fill="#d8dcd6", width=1)
    d.line((left, py(0), right + 7, py(0)), fill=INK, width=2)
    d.line((px(0), top - 6, px(0), bottom), fill=INK, width=2)
    d.line([(right + 1, py(0) - 4), (right + 8, py(0)), (right + 1, py(0) + 4)], fill=INK, width=2)
    d.line([(px(0) - 4, top + 1), (px(0), top - 7), (px(0) + 4, top + 1)], fill=INK, width=2)
    d.text((right + 11, py(0) - 13), "x", font=font(18), fill=INK)
    d.text((px(0) + 6, top - 17), "y", font=font(18), fill=INK)
    xstep = max(1, ceil((xmax - xmin) / 7))
    ystep = max(1, ceil((ymax - ymin) / 6))
    for x in range(ceil(xmin), floor(xmax) + 1):
        if x % xstep == 0:
            d.text((px(x), bottom + 6), str(x), font=font(18), anchor="mt", fill=INK)
    for y in range(ceil(ymin), floor(ymax) + 1):
        if y % ystep == 0:
            d.text((left - 8, py(y)), str(y), font=font(18), anchor="rm", fill=INK)
    def draw_segment(trace):
        if not show_curve or len(trace) < 2:
            return
        d.line(trace, fill=BLUE, width=4)
        for tip, inside, direction in ((trace[0], trace[min(10, len(trace)-1)], -1),
                                       (trace[-1], trace[max(0, len(trace)-11)], 1)):
            # Only continued curves receive arrows. A square root starts at a closed dot.
            x = xmin + (tip[0] - left) * (xmax - xmin) / (right - left)
            try:
                curve(x + direction * (xmax - xmin) / (right - left))
            except ValueError:
                continue
            dx, dy = tip[0] - inside[0], tip[1] - inside[1]
            length = hypot(dx, dy)
            if length:
                u, v = dx / length, dy / length
                back = (tip[0] - 13*u, tip[1] - 13*v)
                d.line([(back[0] + 6*v, back[1] - 6*u), tip,
                        (back[0] - 6*v, back[1] + 6*u)], fill=BLUE, width=4)

    trace = []
    for i in range((right - left) * 2 + 1):
        x = xmin + i * (xmax - xmin) / (2 * (right - left))
        try:
            y = curve(x)
        except ValueError:
            y = float("nan")
        if ymin <= y <= ymax:
            trace.append((px(x), py(y)))
        elif trace:
            draw_segment(trace)
            trace = []
    draw_segment(trace)
    for x, y in points:
        cx, cy = px(x), py(y)
        d.ellipse((cx - 4, cy - 4, cx + 4, cy + 4), fill=GREEN)
    return canvas


def number_line(n):
    img = Image.new("RGB", (500, 170), PAPER)
    d = ImageDraw.Draw(img)
    a, b = (-1, 5) if n == 52 else (-3, 4)

    def to_x(x):
        return 42 + (x + 5) * 33

    y = 82
    d.line((22, y, 478, y), fill=INK, width=2)
    for x in range(-5, 9):
        xx = to_x(x)
        d.line((xx, y - 5, xx, y + 5), fill=INK, width=2)
        if x in (a, b, 0):
            d.text((xx, y + 14), str(x), font=font(23), anchor="mt", fill=INK)
    for lo, hi in [(to_x(a), to_x(b))] if n == 52 else [(22, to_x(a)), (to_x(b), 478)]:
        d.line((lo, y, hi, y), fill=GREEN, width=6)
    for x in (a, b):
        xx = to_x(x)
        d.ellipse(
            (xx - 7, y - 7, xx + 7, y + 7), outline=GREEN, width=3, fill=GREEN if n == 52 else PAPER
        )
    for x, sign in [(22, 1), (478, -1)]:
        d.line(
            [(x + sign * 9, y - 6), (x, y), (x + sign * 9, y + 6)],
            fill=GREEN if n == 53 else INK,
            width=3,
        )
    return img


def division_setup(n, chapter):
    from guide_ink import paint_strokes, pen_text, shifted

    image = Image.new("RGB", (500, 395 if n == 48 else 202), PAPER)
    draw = ImageDraw.Draw(image)

    def write(x, y, term, color=INK):
        paths, width = pen_text(term, 2.4)
        paint_strokes(image, shifted(paths, x - width / 2, y), color)

    if n == 49:
        columns = (105, 185, 265, 345, 435)
        write(36, 37, "8", BLUE)
        for x, term in zip(columns, ("1", "0", "−64", "−7", "61")):
            write(x, 37, term)
        draw.line([(66, 28), (66, 122), (476, 122)], fill=INK, width=3)
        if chapter >= 1:
            for x, product in zip(columns[1:], ("8", "64", "0", "−56")):
                write(x, 85, product, BLUE)
            for x, term in zip(columns, ("1", "8", "0", "−7", "5")):
                write(x, 141, term, GREEN)
        if chapter >= 2:
            draw.rectangle((399, 123, 475, 182), outline=GREEN, width=2)
        return image

    columns = (151, 247, 343, 439)
    write(58, 69, "a + 2")
    draw.line([(109, 97), (109, 53), (482, 53)], fill=INK, width=3)
    for x, term in zip(columns, ("a³", "+ 6a²", "+ 2a", "− 20")):
        write(x, 69, term)
    for x, term, first in zip(columns[1:], ("a²", "+ 4a", "− 6"), (0, 2, 3)):
        if chapter >= first:
            write(x, 20, term, GREEN)
    # Each subtraction encloses the entire aligned product in parentheses.
    rows = [
        (1, 111, 0, "a³", "+ 2a²", "4a²", "+ 2a"),
        (2, 199, 1, "4a²", "+ 8a", "−6a", "− 20"),
        (3, 287, 2, "−6a", "− 12", "−8", None),
    ]
    for first, y, col, left, right, difference, brought_down in rows:
        if chapter < first:
            break
        x1, x2 = columns[col:col + 2]
        write(x1 - 48, y, "−(")
        write(x1, y, left, BLUE)
        write(x2, y, right, BLUE)
        write(x2 + 47, y, ")")
        draw.line((x1 - 61, y + 31, x2 + 57, y + 31), fill=INK, width=2)
        write(x2, y + 45, difference, GREEN)
        if brought_down:
            write(columns[col + 2], y + 45, brought_down)
    return image


def plot_for(n, chapter, count):
    if n in (48, 49):
        return division_setup(n, chapter)
    if n in (52, 53):
        return number_line(n) if chapter == count - 1 else None
    if n not in PLOTS:
        return None
    bounds, curve, points = PLOTS[n]
    if chapter == 0 and n in (70, 71):
        fun, pts = PARENTS["Square root" if n == 70 else "Quadratic"]
        return graph((-4, 5, -2, 6), fun, pts)
    if chapter == 1 and n in (70, 71):
        return graph(bounds, curve, points[:1], show_curve=False)
    if chapter == 0:
        return graph(bounds, curve, points if n == 74 else points[:1], show_curve=False)
    return graph(bounds, curve, points, shade=n == 78 and chapter == count - 1)


def review_plot(spec):
    if spec is None:
        return None
    if isinstance(spec, list):
        question, stage = spec
        # Number lines and shaded regions are shown at the final stage.
        return plot_for(question, stage, {70: 3, 71: 3}.get(question, 4))
    absolute_stages = {"77-points": 7, "77-boundary": 8, "77-shaded": 10}
    if spec in absolute_stages:
        from graph77 import graph_image
        return graph_image(absolute_stages[spec])
    if spec not in ("parents-1", "parents-2"):
        raise ValueError(f"Unknown concept diagram {spec}")
    image = Image.new("RGB", (364, 320), PAPER)
    draw = ImageDraw.Draw(image)
    families = [
        ("Linear", lambda x: x, -2, 2), ("Absolute value", abs, -2, 2),
        ("Quadratic", lambda x: x*x, -1.42, 1.42), ("Cubic", lambda x: x**3, -1.26, 1.26),
        ("Square root", sqrt, 0, 2), ("Cube root", cbrt, -2, 2),
    ]
    selected = families[:3] if spec == "parents-1" else families[3:]
    for (cx, cy), (name, curve, lo, hi) in zip([(90, 89), (270, 89), (180, 249)], selected):
        draw.text((cx, cy - 85), name, font=font(20), fill=INK, anchor="mt")
        draw.line((cx-67,cy,cx+67,cy), fill="#809089", width=2)
        draw.line((cx,cy-57,cx,cy+57), fill="#809089", width=2)
        xs = [lo+(hi-lo)*i/200 for i in range(201)]
        trace = [(cx+26*x,cy-26*curve(x)) for x in xs]
        draw.line(trace, fill=BLUE, width=3)
        ends = [(trace[-1], trace[-6])]
        if name != "Square root":
            ends.append((trace[0], trace[5]))
        for tip, inside in ends:
            dx, dy = tip[0] - inside[0], tip[1] - inside[1]
            length = hypot(dx, dy)
            ux, uy = dx/length, dy/length
            back = (tip[0] - 7*ux, tip[1] - 7*uy)
            draw.line([(back[0]+3*uy, back[1]-3*ux), tip, (back[0]-3*uy, back[1]+3*ux)], fill=BLUE, width=2)
        if name == "Square root":
            draw.ellipse((cx-4,cy-4,cx+4,cy+4), fill=GREEN)
    return image
