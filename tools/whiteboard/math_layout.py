"""Position handwritten equations using the visible bounds of their pen strokes."""

from lettering import lettering


def ink_bounds(paths):
    """Return the left, top, right and bottom of the strokes, including pen width."""
    return (
        min(x - pen / 2 for points, pen in paths for x, _ in points),
        min(y - pen / 2 for points, pen in paths for _, y in points),
        max(x + pen / 2 for points, pen in paths for x, _ in points),
        max(y + pen / 2 for points, pen in paths for _, y in points),
    )


def fraction(numerator, denominator, left, bar_y, size):
    """Center the visible numerator and denominator ink around a horizontal bar."""
    top, _ = lettering(numerator, 0, 0, size)
    bottom, _ = lettering(denominator, 0, 0, size)
    top_bounds = ink_bounds(top)
    bottom_bounds = ink_bounds(bottom)
    side_padding = max(7, 2 * size)
    gap = max(5, 1.75 * size)
    bar_pen = 2.1
    width = max(top_bounds[2] - top_bounds[0], bottom_bounds[2] - bottom_bounds[0]) + 2 * side_padding
    center = left + width / 2

    def position(paths, bounds, dy):
        dx = center - (bounds[0] + bounds[2]) / 2
        return [([(x + dx, y + dy) for x, y in points], pen) for points, pen in paths]

    return (
        position(top, top_bounds, bar_y - bar_pen / 2 - gap - top_bounds[3])
        + [([(left, bar_y), (left + width, bar_y)], bar_pen)]
        + position(bottom, bottom_bounds, bar_y + bar_pen / 2 + gap - bottom_bounds[1])
    )
