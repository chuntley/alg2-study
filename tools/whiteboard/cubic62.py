"""Animated solution of mid-year study guide #62, using class worksheet 5.5's factoring method."""
from math import atan2, cos, pi, sin
from pathlib import Path
import tempfile

from PIL import ImageDraw

from lesson import Line
from narration import api_key, narrate
from build import (COLORS, FPS, MEDIA, SCALE, build, encode_board, geometry, glyph_stamp,
                   ink_between, layout, math_length, pause_frame, pixels, smooth, stamp_at)
from lettering import lettering
from math_layout import fraction, ink_bounds


LESSON = [
    ("Find the cubes", [
        Line("x^{3} − 27 = 0", "", "Which numbers can you cube to get twenty-seven? Three works. Write that down as a first guess. The guide asks for complex solutions too, so let's factor the equation to see what else works."),
        Line("x^{3} − 3^{3} = 0", "", "Rewrite twenty-seven as three cubed. Now each term is a cube, and there's a minus sign between them. That's how you recognize a difference of cubes."),
        Line("a^{3} − b^{3} = (a − b)(a^{2} + ab + b^{2})", "", "Here's the pattern. The first factor is the difference of the two bases. The second is the first base squared, plus their product, plus the second base squared."),
        Line("(x − 3)(x^{2} + 3x + 9) = 0", "", "For this problem the bases are x and three. Put them in the pattern. Their product is three x. Three squared gives nine. Copy this factored line before you go on."),
    ]),
    ("Split the product", [
        Line("(x − 3)(x^{2} + 3x + 9) = 0", "", "Why bother factoring? Because two things multiply to zero only if at least one of them is zero. Each pair of parentheses gives us an equation to solve."),
        Line("x − 3 = 0", "", "Follow the first factor. Set x minus three equal to zero, then add three to both sides. There is the solution we guessed: x equals three."),
        Line("x^{2} + 3x + 9 = 0", "", "Now follow the other factor. This is a quadratic. The positive factor pairs of nine are one and nine, or three and three. Neither pair adds to three. Let's use the quadratic formula."),
    ]),
    ("Solve the quadratic", [
        Line("x^{2} + 3x + 9 = 0", "", "Start a new line with the quadratic alone. Match it to a x squared plus b x plus c equals zero. The coefficient of x squared is one, the coefficient of x is three, and the constant is nine."),
        Line("", "", "Write the quadratic formula. The whole numerator goes over two a. Put three wherever you see b, one wherever you see a, and nine wherever you see c."),
        Line("3^{2} − 4(1)(9) = 9 − 36 = −27", "", "Work under the radical first. Three squared is nine. Four times one times nine is thirty-six. Nine minus thirty-six is negative twenty-seven. That's where the imaginary part comes from."),
        Line("", "", "Copy the rest of the fraction. Keep negative three in front of the plus or minus sign. The denominator is two times one, which is two."),
    ]),
    ("List all three roots", [
        Line("√{−27} = i√{27} = 3i√{3}", "", "The square root of negative twenty-seven is i times the square root of twenty-seven. Here i squared is negative one. Since twenty-seven is nine times three, the square root of twenty-seven simplifies to three times the square root of three."),
        Line("", "", "Put that back into the fraction. The plus or minus tells you to write two answers. Both have the same real part. Their imaginary parts have opposite signs."),
        Line("x = 3", "", "Bring the real solution back from the first factor. Here's your whole answer: one real root and two complex conjugates. The real root makes the first factor zero. Each conjugate makes the quadratic factor zero. All three solve the original equation."),
    ]),
]

HEADINGS = ["Where do we start?", "What makes a product zero?", "How do we solve this factor?", "What are the three roots?"]


INK, BLUE, GREEN = COLORS['ink'], COLORS['note'], COLORS['green']


def hand(text, x, y, size=3.7, width=900):
    return layout(text, x, y, size, width)


def center(paths):
    left, top, right, bottom = ink_bounds(paths)
    return (left + right) / 2, (top + bottom) / 2


def centered(text, x, y, size):
    strokes, _ = lettering(text, 0, y, size)
    current_x, _ = center(strokes)
    return hand(text, x - current_x, y, size)


def at_fraction_bar(text, x, bar_y, size):
    equals, _ = lettering('=', 0, 0, size)
    _, center_y = center(equals)
    return hand(text, x, bar_y - center_y, size)


def factor_branches():
    left, next_x = lettering('(x − 3)', 104, 130, 4.15)
    right, next_x = lettering('(x^{2} + 3x + 9)', next_x + 120, 130, 4.15)
    dot_x = (ink_bounds(left)[2] + ink_bounds(right)[0]) / 2
    product_dot = centered('·', dot_x, 130, 4.15)
    return left + product_dot + right + hand(' = 0', next_x, 130, 4.15), center(left)[0], center(right)[0]


PARENT_BAR = 213
PARENT_FRACTION = fraction('−3 ± 3i√{3}', '2', 460, PARENT_BAR, 3.6)
CHILD_BAR = 352
CHILD_SIZE = 3.5
CHILD_FRACTIONS = [
    fraction(f'−3 {sign} 3i√{{3}}', '2', left, CHILD_BAR, CHILD_SIZE)
    for sign, left in (('+', 330), ('−', 715))
]


def arrow(x1, y1, x2, y2):
    theta = atan2(y2-y1,x2-x1)
    head = [(x2-11*cos(theta+d),y2-11*sin(theta+d)) for d in (-.48,.48)]
    return [([(x1,y1),(x2,y2)],2.1), ([head[0],(x2,y2),head[1]],2.3)]


def beats(chapter, row):
    text = LESSON[chapter][1][row].math
    if chapter == 0:
        if row == 0:
            return [(0, '', hand(text,54,124,5), INK),
                    (.35,'three works',hand('3 × 3 × 3 = 27',575,139,2.9,393),BLUE)]
        if row == 1:
            return [(0,'', hand(text,54,216,4.4),INK),
                    (.45,'each term', hand('bases     x and 3',575,219,2.8,395),BLUE)]
        if row == 2:
            return [(0,'',hand(text,54,308,3.65),BLUE)]
        return [(0,'',hand(text,54,411,4),GREEN)]
    if chapter == 1:
        # Keep each equation directly below the factor that produced it.
        product, left_x, right_x = factor_branches()
        if row == 0:
            return [(0, '', product, INK)]
        if row == 1:
            return [(0, '', arrow(left_x, 190, left_x, 233) + centered(text, left_x, 261, 4.4), BLUE),
                    (.53, 'add three', centered('x = 3', left_x, 359, 5), GREEN)]
        return [(0, '', arrow(right_x, 190, right_x, 233) + centered(text, right_x, 261, 3.95), BLUE),
                (.64, 'neither pair', centered('use the quadratic formula', right_x, 367, 2.6), INK)]
    if chapter == 2:
        if row == 0:
            return [(0,'',hand(text,50,120,3.85),INK),
                    (.38,'coefficient',hand('a = 1    b = 3    c = 9',545,126,2.7,420),BLUE)]
        if row == 1:
            bar_y = 254
            formula = at_fraction_bar('x =', 52, bar_y, 3.15) + fraction('−b ± √{b^{2} − 4ac}', '2a', 155, bar_y, 3.1)
            substitute = at_fraction_bar('=', 541, bar_y, 3.15) + fraction('−3 ± √{3^{2} − 4(1)(9)}', '2(1)', 595, bar_y, 2.9)
            return [(0, '', formula, INK), (.48, 'put three', substitute, BLUE)]
        if row == 2:
            return [(0, '', hand(text, 55, 344, 3.1), BLUE)]
        bar_y = 364
        result = at_fraction_bar('x =', 645, bar_y, 3.25) + fraction('−3 ± √{−27}', '2', 735, bar_y, 3.25)
        return [(0, '', result, GREEN)]
    if row == 0:
        return [(0, '', hand(text, 55, 108, 4, 900), BLUE)]
    if row == 1:
        parent = at_fraction_bar('x =', 360, PARENT_BAR, 3.55) + PARENT_FRACTION
        connectors = arrow(552, 269, 445, 285) + arrow(610, 269, 826, 285)
        children = [at_fraction_bar('x =', left, CHILD_BAR, CHILD_SIZE) + paths
                    for left, paths in zip((230, 615), CHILD_FRACTIONS)]
        return [(0, '', parent, INK),
                (.48, 'two answers', connectors, BLUE),
                (.58, 'imaginary', children[0] + children[1], GREEN)]
    return [(0, '', at_fraction_bar(text, 52, CHILD_BAR, 3.9), GREEN),
            (.34, 'one real root', hand('real root', 53, 379, 2.35, 207), BLUE)]


def split_signs(encoder, board, frames):
    # Start below the parent denominator and land in each child's sign slot.
    prefix, _ = lettering('−3 ', 0, 0, CHILD_SIZE)
    start = len(prefix)
    markers = []
    for sign, paths, source_x, bend in zip(('+', '−'), CHILD_FRACTIONS, (526, 635), (-38, 48)):
        strokes, _ = lettering(sign, 0, 0, CHILD_SIZE)
        target_x, target_y = center(paths[start:start + len(strokes)])
        stamp = glyph_stamp(sign, GREEN, CHILD_SIZE)
        left, top, right, bottom = stamp.getbbox()
        offset = ((left + right) / (2 * SCALE), (top + bottom) / (2 * SCALE))
        markers.append((stamp, offset, source_x, target_x, target_y, bend))
    for n in range(frames):
        t = smooth(n / max(1, frames - 1))
        moving = board.copy()
        for stamp, (offset_x, offset_y), source_x, target_x, target_y, bend in markers:
            x = source_x + (target_x - source_x) * t + bend * sin(pi * t)
            y = 272 + (target_y - 272) * t
            stamp_at(moving, stamp, x - offset_x, y - offset_y)
        encoder.stdin.write(pixels(moving))
    for stamp, (offset_x, offset_y), _, target_x, target_y, _ in markers:
        stamp_at(board, stamp, target_x - offset_x, target_y - offset_y)


def render_cue(encoder, board, chapter, row, frames, cue):
    sequence = beats(chapter,row)
    starts = [0]
    for offset, phrase, _, _ in sequence[1:]:
        target = pause_frame(cue,phrase,offset,frames)
        starts.append(min(frames-len(sequence)+len(starts), max(starts[-1]+1,target)))
    for (_, _, strokes, color), start, end in zip(sequence, starts, starts[1:]+[frames]):
        length = end - start
        write_frames = max(FPS//2,min(round(math_length(strokes)*FPS/410),4*FPS))
        if (chapter,row)==(3,1) and start==starts[1]:
            moving = min(FPS, length//2)
            still = pixels(board)
            for _ in range(length-moving):
                encoder.stdin.write(still)
            split_signs(encoder,board,moving)
            segments, distances = geometry(strokes)
            ink_between(ImageDraw.Draw(board), segments, distances, 0, distances[-1], color)
        else:
            encode_board(encoder,board,strokes,color,length,min(write_frames,length))


if __name__ == '__main__':
    key = api_key()
    takes = [[narrate(line.speech,key) for line in lines] for _,lines in LESSON]
    with tempfile.TemporaryDirectory(dir=MEDIA.parent.parent/'tools') as folder:
        build(Path(folder), takes, lesson=LESSON, headings=HEADINGS, stem='polynomial-62',
              chapters_js='polynomial62Chapters', render_cue=render_cue)
