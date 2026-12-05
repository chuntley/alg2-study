"""Render question 77 with a fixed-scale graph that accumulates the student's work."""
import math
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

from build import (COLORS, FPS, MEDIA, PAPER, SCALE, build, geometry, ink_between, layout,
                   mark, pause_frame, pixels, smooth)
from inequality77 import LESSON
from narration import api_key, narrate

HEADINGS = ['What does the sign ask for?', 'Where does the V turn?',
            'How do we draw the V?', 'Which side gets shaded?']
# The same grid and scale persist through all four boards.
UNIT = 35
X0, Y0 = 616, 322
INK, GREEN, BLUE = COLORS['ink'], COLORS['green'], COLORS['note']
RUST = '#984528'


def xy(x, y):
    return (X0 + UNIT*x, Y0 - UNIT*y)


def string(draw, text, x, y, size=2.1, color=INK, width=425, progress=1):
    paths = layout(text, x, y, size, width)
    segments, lengths = geometry(paths)
    ink_between(draw, segments, lengths, 0, lengths[-1] * min(1, max(0, progress)), color)


def point(draw, x, y, color, hollow=False, radius=5):
    x, y = xy(x,y)
    box = tuple(round(n*SCALE) for n in (x-radius,y-radius,x+radius,y+radius))
    draw.ellipse(box, fill=PAPER if hollow else color, outline=color, width=2*SCALE)


def grid(draw, shade):
    if shade > 0:
        stop = -2 + 12 * shade
        top = [xy(-2,5)]
        if stop >= 4:
            top.append(xy(4,-1))
        top += [xy(stop,abs(stop-4)-1), xy(stop,-4), xy(-2,-4)]
        draw.polygon([(int(x*SCALE),int(y*SCALE)) for x,y in top], fill='#d4eadf')
    for x in range(-2,11):
        mark(draw, [xy(x,-4),xy(x,6)], '#cdd6d3', .65)
    for y in range(-4,7):
        mark(draw, [xy(-2,y),xy(10,y)], '#cdd6d3', .65)
    for ends in [((-2,0),(10.24,0)),((0,-4),(0,6.24))]:
        mark(draw,[xy(*p) for p in ends],'#627570',1.5)
    for poly in [[(10,.1),(10.24,0),(10,-.1)],[(-.1,6),(0,6.24),(.1,6)]]:
        mark(draw,[xy(*p) for p in poly],'#627570',1.5)
    # Put the number labels on the frame so none are covered by the moving points or the V.
    tick_ink = '#53645f'
    for x in range(-2, 11, 2):
        u, v = xy(x, -4)
        value = str(x).replace('-', '−')
        mark(draw, [(u, v), (u, v + 5)], tick_ink, 1.2)
        string(draw, value, u - (12 if len(value) > 1 else 6), v + 16, 1.5, tick_ink)
    for y in range(-4, 7, 2):
        u, v = xy(-2, y)
        value = str(y).replace('-', '−')
        mark(draw, [(u - 5, v), (u, v)], tick_ink, 1.2)
        string(draw, value, u - (31 if len(value) > 1 else 19), v - 8, 1.5, tick_ink)
    string(draw, 'x', 986, Y0 - 11, 1.85)
    string(draw, 'y', X0 + 13, 84, 1.85)


def dashed_v(draw, amount):
    for side in (-1, 1):
        length = 6 * UNIT * math.sqrt(2)
        extent = length * amount
        for start in range(0, math.ceil(extent), 15):
            a = start / (UNIT*math.sqrt(2))
            b = min(start+9, extent) / (UNIT*math.sqrt(2))
            mark(draw, [xy(4+side*a,-1+a),xy(4+side*b,-1+b)], GREEN, 2.7)
        if amount >= .99:
            u,v = xy(4+6*side,5)
            mark(draw, [(u-side*8,v+2),(u,v),(u-side*2,v+8)], GREEN, 2.2)


def graph(board, step, t):
    draw=ImageDraw.Draw(board)
    shade = (t if step==10 else int(step>10))
    grid(draw, shade)
    if step in (4,5):
        # Show the horizontal and vertical moves separately before the table is built.
        right = 4*(t if step==4 else 1)
        mark(draw, [xy(0,0),xy(right,0)], BLUE, 2.6)
        if step==5:
            mark(draw,[xy(4,0),xy(4,-t)],BLUE,2.6)
        point(draw, right, -t if step==5 else 0, BLUE, True)
    if step in (6,7):
        for x in range(3,6):
            if x == 5 and step == 6:
                continue
            if (x,step) in {(3,6),(5,7)}:
                # Travel one unit horizontally and one unit up from the vertex.
                mark(draw,[xy(4,-1),xy(4+(x-4)*min(t*2,1),-1)],BLUE,1.5)
                if t >= .5:
                    mark(draw,[xy(x,-1),xy(x,-1+max(0,t*2-1))], BLUE,1.5)
                if t<1:
                    continue
            point(draw,x,abs(x-4)-1,BLUE,True,4)
    if step==8:
        if t < .20:
            for x in (3, 4, 5):
                point(draw,x,abs(x-4)-1,BLUE,True,4)
        dashed_v(draw,t)
    if step>8:
        dashed_v(draw,1)
    if step>=9:
        if step>9 or t>.25:
            point(draw,0,0,BLUE)
            u,v=xy(0,0)
            mark(draw, [(u - 7, v + 7), (u - 20, v + 20)], BLUE, 1.35)
            string(draw, 'in', u - 49, v + 24, 2.15, BLUE)
    if step==11 and t>.2:
        u,v=xy(4,0)
        mark(draw,[(u-4,v-4),(u+4,v+4)],RUST,2.3)
        mark(draw,[(u+4,v-4),(u-4,v+4)],RUST,2.3)
        mark(draw, [(u + 6, v - 8), (u + 19, v - 32)], RUST, 1.35)
        string(draw, 'out', u + 10, v - 64, 2.15, RUST)


# Ink appears on the left while its corresponding action happens on the grid.
WRITING = [
    [('f(x) < |x − 4| − 1',4.1,132),('f(x) is the height y',2.5,205)],
    [('y < |x − 4| − 1',4.1,273),('which y values work?',2.35,333)],
    [('y = |x − 4| − 1',3.8,397),('start with the boundary',2.3,454)],
    [('x − 4 = 0',4.3,138),('smallest distance is 0',2.45,211)],
    [('x = 4',4.3,270),('move right 4',2.4,330)],
    [('y = |4 − 4| − 1 = −1',3.7,390),('vertex (4, −1)',2.8,451)],
    [('x       y',2.9,115),('3       0',3.0,182),('|3 − 4| − 1 = 0',2.55,183),
     ('4      −1',3.0,241)],
    [('5       0',3.0,305),('|5 − 4| − 1 = 0',2.55,306)],
    [('−1 < −1 ?',3.35,394),('false   use dashes',2.45,453)],
    [('try (0, 0)',3.0,126),('0 < |0 − 4| − 1',3.4,182),('0 < 3    yes',3.2,239)],
    [('shade below each arm',2.9,318)],
    [('try (4, 0)',2.75,394),('0 < −1    false',3.05,448)],
]

# A phrase from Marin's recording marks when to start moving the graph.
ACTIONS = {
    4: ('move four spaces', .35, 1.3),
    5: ('one space below', .62, 1.15),
    6: ('mark three', .74, 1.1),
    7: ('mark five', .52, 1.1),
    8: ('draw both arms', .66, 2.1),
    9: ('yes', .76, .8),
    10: ('each x', .16, 4.4),
    11: ('false', .65, .9),
}


def render_graph_cue(encoder, board, chapter, row, frames, cue):
    step = chapter*3 + row
    entries = WRITING[step]
    letters = []
    for i, (text, size, y) in enumerate(entries):
        x = 52
        if (step,i) in {(6,2),(7,1)}:
            x = 225
        color = BLUE if (step,i) in {(0,1),(1,1),(2,1),(3,1),(4,1),(6,2),(7,1)} else INK
        if (step,i) in {(5,1),(9,2),(10,0)}:
            color = GREEN
        paths = layout(text,x,y,size,489-x)
        segments, distances = geometry(paths)
        letters.append((segments,distances,color))
    if step==6:
        guide = ImageDraw.Draw(board)
        mark(guide, [(48,158),(200,157)], BLUE,1.5)
        mark(guide, [(109,115),(108,352)], BLUE,1.5)
    # Leave time to follow each calculation before revealing the next one.
    starts = [round(i*frames*.65 / max(1,len(letters)-1)) for i in range(len(letters))]
    if step==6:
        starts = [0, round(frames*.60), round(frames*.23), FPS]
    if step==7:
        starts = [round(frames*.42), 0]
    if step in ACTIONS:
        phrase, fallback, duration = ACTIONS[step]
        action_start = pause_frame(cue,phrase,fallback,frames)
        action_length = round(duration*FPS)
    else:
        action_start, action_length = frames, FPS
    previous = None
    last_time = None
    for i in range(frames):
        changed = False
        for j,(segments, distances, color) in enumerate(letters):
            length = distances[-1]
            count = max(12, min(2*FPS, math.ceil(length/380*FPS)))
            now = i - starts[j]
            if 0<=now<count:
                ink_between(ImageDraw.Draw(board),segments,distances,length*now/count,length*(now+1)/count,color)
                changed=True
        t = smooth((i-action_start)/action_length)
        if changed or t != last_time or previous is None:
            frame = board.copy()
            graph(frame,step,t)
            previous = pixels(frame)
            last_time = t
        encoder.stdin.write(previous)
    # The exporter takes its poster from this board; subsequent frames repaint the grid.
    if step==1:
        graph(board,step,1)


def graph_image(step):
    board = Image.new("RGB", (1024 * SCALE, 576 * SCALE), PAPER)
    graph(board, step, 1)
    return board.crop(tuple(v * SCALE for v in (504, 78, 1015, 525)))


if __name__ == '__main__':
    key=api_key()
    takes=[[narrate(line.speech,key) for line in lines] for _,lines in LESSON]
    with tempfile.TemporaryDirectory(dir=MEDIA.parent.parent/'tools') as temp:
        build(Path(temp), takes, lesson=LESSON, headings=HEADINGS, stem='inequality-77',
              chapters_js='inequality77Chapters', render_cue=render_graph_cue)
    graph_image(11).save(MEDIA / "inequality-77-graph.png")
