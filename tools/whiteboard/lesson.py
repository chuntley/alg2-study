"""Question, written work, margin notes and voice script for each board."""
from dataclasses import dataclass


@dataclass(frozen=True)
class Line:
    math: str
    note: str  # A newline is a deliberate pen lift onto the next line.
    speech: str


LESSON = [
    ("Read the question", [
        Line("√{243a^{25}}", "one bar over\nboth factors", "Take a look at the bar. Where does it end? Right past the exponent on the letter A. So we're taking the square root of the whole product: two hundred forty-three times A to the twenty-fifth power."),
        Line("25 copies of a", "all multiplied\ntogether", "That little twenty-five belongs to the letter. Imagine writing A times A, twenty-five times. The exponent saves us all that writing. To simplify, we'll look for groups we can take the square root of."),
        Line("a ≥ 0", "zero works too", "One detail before we start. If the letter A stood for a negative number, twenty-five negative factors would give a negative product. For this square root to be real, A has to be zero or positive."),
    ]),
    ("Start with 243", [
        Line("243 ÷ 3 = 81", "try 3 since\n2 + 4 + 3 = 9", "Let's leave the letter alone for a moment. How could we break up two hundred forty-three? Its digits add to nine, so three divides it evenly. Try the division on your paper. You should get eighty-one."),
        Line("81 = 9 × 9", "a matching pair", "Now we have something useful. Eighty-one is nine times nine. So when we see the square root of eighty-one, we already know what to write: nine."),
        Line("√{81 · 3a^{25}}", "81 × 3 still\ngives 243", "Write the original square root again. This time, put eighty-one times three where two hundred forty-three used to be. Keep the letter and its exponent under the same bar."),
        Line("= 9√{3a^{25}}", "take the root\nof 81", "Now take the square root of eighty-one. Write nine out front. What stays under the bar? The three, and all twenty-five copies of A. We've handled the number."),
    ]),
    ("Pair the letters", [
        Line("9√{3a^{25}}", "keep the 9\nout front", "Start from the line you just wrote. The nine stays put. Let's look for a square hiding in those twenty-five copies of A."),
        Line("25 = 12 + 12 + 1", "two equal groups\nand one spare", "Can you put twenty-five copies into two equal groups? You'd have one left over. Set that one aside. Now split the other twenty-four: twelve in each group."),
        Line("a^{25} = a^{12} · a^{12} · a", "count them back\n12 + 12 + 1", "Here's what that looks like in algebra. A group of twelve is A to the twelfth. Write it twice, then multiply by the single A you set aside. Count them back and you'll get twenty-five."),
        Line("a^{24} = (a^{12})^{2}", "the part we can\ntake a root of", "See the two identical groups? Together they're A to the twelfth, squared. That accounts for twenty-four copies. Taking the square root of that part will give one group of twelve."),
    ]),
    ("Finish the root", [
        Line("9√{a^{24} · 3a}", "keep the spare a\nwith the 3", "Let's collect everything on one line. The nine is out front. Inside, write A to the twenty-fourth, then the leftovers: three times A. Notice where the spare A went."),
        Line("= 9 · √{a^{24}} · √{3a}", "take each root\nseparately", "Both factors under the bar are nonnegative, so we can split their square roots. We know the first one. What's the square root of A to the twenty-fourth?"),
        Line("= 9a^{12}√{3a}", "one group of 12\ncomes out", "A to the twelfth. Write it beside the nine. Read your answer aloud: nine times A to the twelfth, times the square root of three A."),
        Line("3a = 3 · a", "no pair left\nunder the bar", "How do you know you're finished? Look only under the bar. One three, one A. There's no pair of matching factors to take out. You can leave your answer in that exact form."),
    ]),
    ("Check the answer", [
        Line("9a^{12}√{3a}", "square it to check", "Want to check your work? Square the answer. We should get exactly what was under the bar in the original question."),
        Line("(9a^{12})^{2} = 81a^{24}", "9 × 9 = 81\n12 + 12 = 24", "First square the part in front. Nine times nine gives eighty-one. Multiplying A to the twelfth by itself gives A to the twenty-fourth."),
        Line("(√{3a})^{2} = 3a", "squaring undoes\nthe root", "Now square the radical. That gives back three A. All that's left to do is multiply the two results."),
        Line("81a^{24} · 3a = 243a^{25}", "back to the\noriginal radicand", "Eighty-one times three is two hundred forty-three. Twenty-four copies of A times one more makes twenty-five. There's our original product. And our answer is nonnegative, just as a square root should be."),
    ]),
]
