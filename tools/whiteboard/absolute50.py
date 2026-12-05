"""Question 50: read an absolute value as distance, solve both cases, and check."""
from pathlib import Path
import tempfile

from build import (COLORS, FPS, MEDIA, build, encode_board, layout, math_length)
from lesson import Line
from lettering import lettering
from math_layout import fraction
from narration import api_key, narrate


LESSON = [
    ("Read the bars", [
        Line("|4m + 5| = 9", "", "Look at the two bars. Everything between them, four m plus five, is one number. Its absolute value tells us how far that number is from zero."),
        Line("", "", "Picture zero in the middle of a number line. Move nine units to the right and you land on nine. Move nine units to the left instead and you land on negative nine. Both trips have the same length."),
        Line("", "", "Those two points tell us what four m plus five could equal. We still have to find m itself."),
    ]),
    ("Make two cases", [
        Line("|4m + 5| = 9", "", "Copy the original equation. The bars are already by themselves on the left, so we're ready to write two ordinary equations."),
        Line("4m + 5 = 9", "", "In the first case, the number inside the bars is positive nine. Copy the entire expression, four m plus five, and set it equal to nine."),
        Line("4m + 5 = −9", "", "In the second case, copy that very same expression and set it equal to negative nine. Only the number on the right changes sign. Either case can give a solution."),
    ]),
    ("Solve both equations", [
        Line("", "", "Let's solve the positive-nine case first. Subtract five from both sides. That leaves four m equal to four. Divide both sides by four, and m equals one."),
        Line("", "", "Now take the negative-nine case. Again subtract five from both sides. Negative nine minus five is negative fourteen. So four m equals negative fourteen."),
        Line("", "", "Divide by four. Negative fourteen fourths simplifies to negative seven halves, because both fourteen and four are divisible by two. We now have two values to check."),
    ]),
    ("Check both answers", [
        Line("", "", "Put one back into the original expression. Four times one plus five is nine. The absolute value of nine is nine, so one works."),
        Line("", "", "Now put in negative seven halves. Four times negative seven halves is negative fourteen. Add five to get negative nine. The bars turn that into its distance from zero, which is nine. This one works too."),
        Line("", "", "Write both answers: m equals one, or m equals negative seven halves. Each one makes the original equation true."),
    ]),
]

HEADINGS = ["What do the bars tell us?", "What could be inside?", "How do we find m?", "Can both values work?"]


INK, BLUE, GREEN = COLORS['ink'], COLORS['note'], COLORS['green']


def hand(text, x, y, size, width=920):
    return layout(text, x, y, size, width)


def centered(text, center_x, y, size, width=920):
    _, advance = lettering(text, 0, 0, size)
    return hand(text, center_x - min(advance, width) / 2, y, size, width)


def line(points, pen=2.4):
    return [(points, pen)]


def number_line():
    strokes = line([(152, 340), (872, 340)])
    strokes += line([(163, 334), (152, 340), (163, 346)])
    strokes += line([(862, 334), (873, 340), (862, 346)])
    for index in range(-10, 11):
        x = 512 + index * 32
        height = 10 if index in (-9, 0, 9) else 4
        strokes += line([(x, 340-height), (x, 340+height)], 1.7)
    return strokes + centered('0', 512, 360, 3.2)


def trip(direction):
    # Write each journey from zero outward. Leave both arrows on the board.
    end = 512 + 288 * direction
    middle = 512 + 144 * direction
    strokes = line([(512 + direction * 5, 302), (end - direction, 302)], 3.0)
    strokes += line([(end-direction*13, 294), (end, 302), (end-direction*13, 310)], 3.0)
    strokes += centered('9 units', middle, 251, 2.8)
    return strokes + centered('9' if direction == 1 else '−9', end, 360, 3.5)


def branch(direction):
    end = 512 + direction * 188
    return (line([(512 + direction*12, 196), (end, 257)]) +
            line([(end-direction*10, 246), (end, 257), (end-direction*17, 256)]))


def beats(chapter, row):
    # Each phrase is the point where a new piece of the student's work appears.
    equation = '|4m + 5| = 9'
    if chapter == 0:
        if row == 0:
            _, start = lettering('|', 0, 0, 4.6)
            _, end = lettering('|4m + 5', 0, 0, 4.6)
            _, width = lettering(equation, 0, 0, 4.6)
            left = 512 - width/2
            return [(0, '', centered(equation, 512, 130, 4.6), INK),
                    (.28, 'everything between', line([(left+start, 193), (left+end-6, 193)], 3), BLUE)]
        if row == 1:
            return [(0, '', number_line(), INK),
                    (.23, 'move nine units to the right', trip(1), BLUE),
                    (.54, 'move nine units to the left', trip(-1), GREEN)]
        return [(0, '', centered('4m + 5 can be 9 or −9', 512, 442, 3.75), INK)]
    if chapter == 1:
        if row == 0:
            return [(0, '', centered(equation, 512, 127, 4.6), INK)]
        if row == 1:
            return [(0, '', branch(-1), BLUE),
                    (.35, 'copy the entire', centered('4m + 5 = 9', 280, 289, 4.0, 421), BLUE)]
        return [(0, '', branch(1), GREEN),
                (.19, 'negative nine', centered('4m + 5 = −9', 744, 289, 4.0, 431), GREEN),
                (.69, 'either case', centered('solve each equation for m', 512, 422, 3.2), INK)]
    left, right = 65, 549
    if chapter == 2:
        if row == 0:
            return [(0, '', hand('4m + 5 = 9', left, 127, 3.8), BLUE),
                    (.25, 'subtract five', hand('4m = 9 − 5', left, 210, 3.6), INK),
                    (.49, 'four m equal', hand('4m = 4', left, 285, 3.6), INK),
                    (.68, 'divide both', hand('m = 4 ÷ 4 = 1', left, 395, 3.6, 431), BLUE)]
        if row == 1:
            return [(0, '', hand('4m + 5 = −9', right, 127, 3.8), GREEN),
                    (.27, 'subtract five', hand('4m = −9 − 5', right, 210, 3.6), INK),
                    (.67, 'so four m', hand('4m = −14', right, 285, 3.6), INK)]
        return [(0, '', hand('m =', right, 395, 3.6) + fraction('−14','4', 652, 415, 3.3), GREEN),
                (.29, 'negative fourteen fourths', hand('=', 788, 395, 3.6) + fraction('−7','2', 843, 415, 3.3), GREEN)]
    if row == 0:
        return [(0, '', hand('m = 1', left, 126, 3.7), BLUE),
                (.28, 'four times one', hand('|4(1) + 5|', left, 219, 3.9, 432), INK),
                (.62, 'absolute value', hand('|9| = 9', left, 306, 3.9), BLUE)]
    if row == 1:
        return [(0, '', hand('m =', right, 122, 3.7) + fraction('−7','2', 657, 142, 2.55), GREEN),
                (.16, 'four times', hand('4 ×', right, 212, 3.55) + fraction('−7','2', 651, 232, 2.65)
                    + hand('= −14', 746, 212, 3.55), INK),
                (.42, 'add five', hand('|−14 + 5| = |−9|', right, 305, 3.3, 417), INK),
                (.68, 'the bars', hand('|−9| = 9', right, 370, 3.65), GREEN)]
    return [(0, '', hand('m = 1    or    m =', 278, 470, 3.8) + fraction('−7','2', 680, 491, 3.1), INK)]


def render_cue(encoder, board, chapter, row, frames, cue):
    sequence = beats(chapter, row)
    starts = [0]
    for offset, phrase, _, _ in sequence[1:]:
        target = round(frames * offset)
        for part in cue['captions']:
            words = part['text'].lower()
            position = words.find(phrase)
            if position >= 0:
                elapsed = len(words[:position].split()) / len(words.split())
                time = part['start'] + (part['end'] - part['start']) * elapsed
                target = round((time - cue['start']) * FPS)
                break
        starts.append(min(frames-len(sequence)+len(starts), max(starts[-1]+1, target)))
    for (_, _, strokes, ink), start, end in zip(sequence, starts, starts[1:]+[frames]):
        duration = end - start
        write_frames = max(FPS//2, round(math_length(strokes)*FPS/440))
        encode_board(encoder, board, strokes, ink, duration, min(duration, write_frames))


if __name__ == '__main__':
    key = api_key()
    takes = [[narrate(line.speech, key) for line in lines] for _, lines in LESSON]
    with tempfile.TemporaryDirectory(dir=MEDIA.parent.parent/'tools') as folder:
        build(Path(folder), takes, lesson=LESSON, headings=HEADINGS, stem='absolute-50',
              chapters_js='absolute50Chapters', render_cue=render_cue)
