"""Handwritten graph and timed narration for mid-year guide question 77 (p. 10)."""
from lesson import Line

LESSON = [
    ("Read the inequality", [
        Line("f(x) < |x − 4| − 1", "", "Question seventy-seven says to graph this inequality. The guide writes f of x on the left. On your grid, that's the vertical coordinate, y. We're looking for all the points that make the statement true."),
        Line("y < |x − 4| − 1", "", "Pick an x. The expression on the right gives a height at that x. Less than means we can use any y below that height. First we need to see where those heights are on the grid."),
        Line("y = |x − 4| − 1", "", "For a moment, write an equals sign. This lets us draw the boundary. Those two upright bars mean absolute value: distance from zero. That's what gives our boundary its V shape."),
    ]),
    ("Find the vertex", [
        Line("x − 4 = 0", "", "Where is the bend in the V? Look inside the absolute value bars. A distance is smallest when it's zero. Which x makes x minus four equal zero?"),
        Line("x = 4", "", "Four does. Start at the origin and move four spaces to the right. That gives the horizontal position of the bend."),
        Line("y = |4 − 4| − 1 = −1", "", "Now find its height. Four minus four is zero. The absolute value of zero is zero. Subtract one, and you're one space below the horizontal axis. The vertex is four, negative one."),
    ]),
    ("Build the V", [
        Line("x = 3", "", "Let's use the x and y table from class. We already have the middle row. Pick three, one step to the left of four. Three minus four is negative one. Its absolute value is one. Subtract one and you get zero. Mark three, zero."),
        Line("x = 5", "", "Try five on the other side. Five minus four is one. Its absolute value is one, and one minus one is zero. Mark five, zero. See how a step to either side raises the height by one?"),
        Line("y < |x − 4| − 1", "", "Now check the sign on the original question. It's strictly less than. At the vertex we'd be asking whether negative one is less than itself. That's false. Draw both arms with dashes and keep extending them. Every point on this V is excluded."),
    ]),
    ("Shade and check", [
        Line("(0, 0)", "", "Which side gets shaded? Let's test the origin. Put zero in for both x and y. The right side is the absolute value of negative four, minus one. That gives three. Is zero less than three? Yes. The origin belongs in our shading."),
        Line("y < |x − 4| − 1", "", "Watch one vertical slice at a time. For each x, shade everything below its dashed boundary height. As the boundary rises on the two arms, the shading rises with it. Leave the region between the arms above the V clear."),
        Line("(4, 0)", "", "Check a point in the clear region: four, zero. At x equal to four the boundary height is negative one. Zero is above that. Zero less than negative one is false. Your finished graph should include the origin, leave this point clear, and have a dashed V."),
    ]),
]
