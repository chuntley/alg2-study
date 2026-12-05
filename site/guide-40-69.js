"use strict";

Object.assign(window.guideLessons, {
  40: {
    intro: "Circle 36 and 64. Divide both by their greatest common factor before looking for the square pattern.",
    reference: ["lesson-5.2", 1],
    referenceLabel: "Take out a common factor before factoring squares, #8",
    steps: [
      ["Take out the common factor", "Four is the greatest common factor of thirty-six and sixty-four. The first term has x and the second has y, so no letter is common to both terms. Divide both terms by four.", "36x² − 64y² = 4(9x² − 16y²)"],
      ["Find the two squares", "Nine x squared is the square of the quantity three x. Sixteen y squared is the square of the quantity four y. Two squares separated by a minus sign give a difference of squares.", "9x² = (3x)²", "16y² = (4y)²"],
      ["Write the two factors", "Write three x minus four y and three x plus four y. Keep the four out front. The cross terms cancel when you multiply, and multiplying the remaining squares by four recovers the original expression.", "4(3x − 4y)(3x + 4y)", "= 4(9x² − 16y²)", "= 36x² − 64y²"],
    ],
  },
  41: {
    intro: "Check for a common factor first. Then write 64 as a cube and underline the plus sign.",
    reference: ["lesson-5.2", 1],
    referenceLabel: "Practice the sum-of-cubes pattern, #5",
    steps: [
      ["Name the cube bases", "The two terms share only the factor one. Four times four times four is sixty-four, so the bases are m and four. The cubes are added, so use the sum-of-cubes pattern.", "m³ + 64 = m³ + 4³"],
      ["Build both factors", "Add the bases to get the first factor, m plus four. In the second factor, square m, subtract the product four m, and add four squared, which is sixteen.", "m + 4", "m² − 4m + 16", "(m + 4)(m² − 4m + 16)"],
      ["Check the cancellation", "Multiplying by m gives m cubed, minus four m squared, plus sixteen m. Multiplying by four gives four m squared, minus sixteen m, plus sixty-four. Both middle pairs cancel.", "m(m² − 4m + 16)", "= m³ − 4m² + 16m", "4(m² − 4m + 16)", "= 4m² − 16m + 64"],
    ],
  },
  42: {
    intro: "Underline 3k in both terms. Divide each term by 3k and write the two pieces inside parentheses.",
    reference: ["lesson-5.5", 1],
    referenceLabel: "See the same first factoring steps, #6",
    steps: [
      ["Take out three k", "Both coefficients divide by three, and both terms have at least one k. Dividing eighty-one k to the fourth by three k leaves twenty-seven k cubed. Dividing negative three k by three k leaves negative one.", "81k⁴ − 3k = 3k(27k³ − 1)"],
      ["Find the cube bases", "Twenty-seven k cubed is the cube of three k. One is the cube of one. The minus sign means subtract the bases in the first factor.", "27k³ − 1 = (3k)³ − 1³", "3k − 1"],
      ["Build the other factor", "Square three k to get nine k squared. Add the product three k times one and then add one squared. Keep the common factor three k. The two new factors multiply back to twenty-seven k cubed minus one.", "9k² + 3k + 1", "3k(3k − 1)(9k² + 3k + 1)", "= 3k(27k³ − 1)"],
    ],
  },
  43: {
    intro: "Find the common factor in both terms. Use the smaller exponent of y when you pull it out.",
    reference: ["lesson-5.2", 1],
    referenceLabel: "Take out a common factor before factoring cubes, #7",
    steps: [
      ["Pull out two x y squared", "Both terms have a factor of two x and at least two copies of y. Divide out two x y squared. That leaves y cubed in the first term and one hundred twenty-five in the second.", "2xy⁵ + 250xy² = 2xy²(y³ + 125)"],
      ["Recognize the sum of cubes", "Five cubed is one hundred twenty-five. The cubes are added, so the short factor is y plus five. For the longer factor, subtract five y between the two squares.", "y³ + 125 = y³ + 5³", "(y + 5)(y² − 5y + 25)"],
      ["Keep the common factor", "Write the two x y squared outside the new factors. Test your work by multiplying the parentheses back to y cubed plus one hundred twenty-five, then distributing the outside factor.", "2xy²(y + 5)(y² − 5y + 25)", "= 2xy²(y³ + 125)", "= 2xy⁵ + 250xy²"],
    ],
  },
  44: {
    intro: "Every term has p. Take out one p and look for two numbers that add to negative 10 and multiply to 25.",
    reference: ["lesson-5.2", 2],
    referenceLabel: "Find a repeated factor after removing the GCF, #20",
    steps: [
      ["Take out p", "Each term has at least one p. Pull one p out of each term so that the remaining expression starts with p squared.", "p³ − 10p² + 25p = p(p² − 10p + 25)"],
      ["Find the repeated factor", "Two negative numbers multiply to a positive twenty-five. Negative five plus negative five is negative ten, so use p minus five for both factors.", "(−5)(−5) = 25", "−5 + (−5) = −10", "p(p − 5)(p − 5) = p(p − 5)²"],
      ["Check the middle term", "Multiplying the two binomials gives two copies of negative five p, so the middle term is negative ten p. Distribute the p out front to return to the original cubic.", "(p − 5)² = p² − 10p + 25", "p(p − 5)² = p³ − 10p² + 25p"],
    ],
  },
  45: {
    intro: "Write u = x² so the fourth power becomes u². Factor the new trinomial first.",
    reference: ["lesson-5.2", 2],
    referenceLabel: "Factor a quadratic in a squared variable, #15",
    steps: [
      ["Spot the quadratic form", "There is an x to the fourth and an x squared. If u means x squared, then u squared means x to the fourth. Substitute u and look for a familiar quadratic.", "u = x²", "x⁴ − 11x² + 28 = u² − 11u + 28"],
      ["Find the pair", "Negative four and negative seven multiply to positive twenty-eight and add to negative eleven. So the factors in u are u minus four and u minus seven.", "(−4)(−7) = 28", "−4 − 7 = −11", "u² − 11u + 28 = (u − 4)(u − 7)"],
      ["Put x squared back", "Replace u in both factors. The first factor is a difference of squares, since four is two squared. Seven has no integer square root, so x squared minus seven stays in the integer factorization.", "(x² − 4)(x² − 7)", "= (x − 2)(x + 2)(x² − 7)"],
      ["Multiply to check", "The first two factors combine to x squared minus four. When you multiply that by x squared minus seven, the two middle terms total negative eleven x squared and the constants multiply to twenty-eight.", "(x² − 4)(x² − 7)", "= x⁴ − 7x² − 4x² + 28", "= x⁴ − 11x² + 28"],
    ],
  },
  46: {
    intro: "Factor out 2x. Then multiply the leading coefficient and constant inside the parentheses to find the middle-term split.",
    reference: ["factoring-brochure", 5],
    referenceLabel: "Use the factoring X after taking out the GCF",
    steps: [
      ["Pull out two x", "Each term is divisible by two x. After dividing, the three terms are two x squared, nine x, and negative five. Keep two x outside while you work on the trinomial.", "4x³ + 18x² − 10x = 2x(2x² + 9x − 5)"],
      ["Split nine x", "In the factoring X, put the product of two and negative five at the top, and the needed sum, nine, at the bottom. Ten and negative one fit on the sides. Write ten x minus x in place of nine x and carry the outside two x onto the new line.", "10 · (−1) = −10", "10 + (−1) = 9", "2x(2x² + 10x − x − 5)"],
      ["Group the matching pieces", "Inside the brackets, take two x from the first group and negative one from the second. Both groups leave x plus five. Pull it out and keep the two x that was already outside the brackets.", "2x[2x(x + 5) − (x + 5)]", "= 2x(2x − 1)(x + 5)"],
      ["Check by distributing", "Multiply two x minus one by x plus five. Its middle terms are ten x and negative x. Their sum is nine x, and distributing the outside two x gives the original three terms.", "(2x − 1)(x + 5) = 2x² + 9x − 5", "2x(2x² + 9x − 5)", "= 4x³ + 18x² − 10x"],
    ],
  },
  47: {
    intro: "Separate the first two terms from the last two. Take 9x² out of the first group and negative 1 out of the second group.",
    reference: ["lesson-5.2", 2],
    referenceLabel: "Group terms, then factor the remaining squares, #23–24",
    steps: [
      ["Group the four terms", "Put parentheses around the first pair and the last pair. Keep each original sign with its term. The first group shares nine x squared. Pull negative one out of the second group to leave the same x minus seven.", "(9x³ − 63x²) + (−x + 7)", "9x³ − 63x² = 9x²(x − 7)", "−x + 7 = −1(x − 7)"],
      ["Pull out the shared binomial", "Both groups now have exactly the same x minus seven. Write it once and collect what is left over, nine x squared minus one.", "9x²(x − 7) − 1(x − 7)", "= (x − 7)(9x² − 1)"],
      ["Factor the last pair of squares", "Nine x squared is the square of the quantity three x. One is its own square. Split their difference into conjugate factors. Multiplying the new factors cancels the middle terms and gives nine x squared minus one back.", "9x² − 1 = (3x − 1)(3x + 1)", "(x − 7)(3x − 1)(3x + 1)"],
    ],
  },
  48: {
    intro: "Set up long division with a + 2 outside the bracket. Write the cubic inside in descending powers of a.",
    reference: ["lesson-5.6", 1],
    referenceLabel: "Follow the long-division columns and remainder, #1",
    steps: [
      ["Set up the division", "Place a plus two outside the bracket and the full dividend inside. Start with the leading terms. A cubed divided by a is a squared. Write that above the squared column as the first part of the quotient.", "a + 2 | a³ + 6a² + 2a − 20", "a³/a = a²"],
      ["Multiply, subtract, and bring down", "Multiply a squared by the whole divisor. Line up a cubed with a cubed and two a squared with the squared term. Subtract both terms. Four a squared is left. Now bring down positive two a.", "a²(a + 2) = a³ + 2a²", "(a³ + 6a²) − (a³ + 2a²) = 4a²", "Bring down: 4a² + 2a"],
      ["Find the next quotient term", "Four a squared divided by a is four a. Write positive four a in the quotient. Multiply by a plus two and subtract the entire product. Two a minus eight a is negative six a. Bring down negative twenty.", "4a²/a = 4a", "4a(a + 2) = 4a² + 8a", "(4a² + 2a) − (4a² + 8a) = −6a", "Bring down: −6a − 20"],
      ["Subtract the final product", "Negative six a divided by a is negative six. Its product with the divisor is negative six a minus twelve. Subtracting that whole product means negative twenty plus twelve, leaving negative eight. The constant remainder has lower degree than the divisor, so stop.", "−6a/a = −6", "−6(a + 2) = −6a − 12", "(−6a − 20) − (−6a − 12) = −8"],
      ["Write and check the quotient", "The quotient is a squared plus four a minus six. Write the remainder negative eight over the original divisor. To check, multiply the polynomial quotient by the divisor and add the remainder. That gets you back to the dividend.", "a² + 4a − 6 − 8/(a + 2)", "(a + 2)(a² + 4a − 6) − 8", "= a³ + 6a² + 2a − 20"],
    ],
  },
  49: {
    intro: "Write a zero coefficient for the missing x³ term, then put 8 on the left of the synthetic-division row.",
    reference: ["lesson-5.7", 1],
    referenceLabel: "See the missing cubic column in synthetic division, #6",
    steps: [
      ["Keep every power lined up", "The divisor x minus eight gives eight on the left. The x cubed term is missing, so a zero must sit right after the leading one. Then write negative sixty-four, negative seven, and sixty-one.", "x − 8 = 0", "x = 8", "8 | 1   0   −64   −7   61"],
      ["Bring down and repeat", "Bring down one. Eight times one added to zero gives eight. Eight times eight cancels negative sixty-four, so bring the zero forward. The next entry stays negative seven. Finally, add negative fifty-six to sixty-one to get five.", "0 + 8(1) = 8", "−64 + 8(8) = 0", "−7 + 8(0) = −7", "61 + 8(−7) = 5"],
      ["Read the bottom row", "In the synthetic setup, each product goes one column to its right. Read the bottom row from left to right. The quotient starts one power lower than the dividend, so the zero in this row stands for zero x. Box off the last entry, five, as the remainder.", "Products: 8, 64, 0, −56", "Bottom: 1, 8, 0, −7 | 5", "Quotient: x³ + 8x² − 7"],
      ["Write and check the quotient", "Place the five over the original divisor, x minus eight. To check, multiply the polynomial quotient by the divisor and add five. The cubic terms cancel and you're back to the original dividend.", "x³ + 8x² − 7 + 5/(x − 8)", "(x − 8)(x³ + 8x² − 7) + 5", "= x⁴ − 64x² − 7x + 61"],
    ],
  },
  51: {
    intro: "Subtract 6 from both sides. Then divide by negative 5 to get the absolute value alone.",
    reference: ["lesson-1.4", 1],
    referenceLabel: "Solve after dividing by a negative factor, #5",
    steps: [
      ["Isolate the absolute value", "Subtract six so the right side becomes negative twenty. Divide both sides by negative five. That leaves the absolute value of seven minus x equal to four.", "−5|7 − x| + 6 = −14", "−5|7 − x| = −20", "|7 − x| = 4"],
      ["Write the two cases", "Seven minus x is exactly four units from zero, so it can be four or negative four. Solve them separately. Subtract seven and then divide by negative one in both cases.", "7 − x = 4    or    7 − x = −4", "−x = −3    or    −x = −11", "x = 3    or    x = 11"],
      ["Check the original", "At x equals three, the expression inside the bars is four. At x equals eleven, it is negative four. Both absolute values equal four, and negative five times four plus six is negative fourteen.", "−5|7 − 3| + 6 = −14", "−5|7 − 11| + 6 = −14", "x = 3    or    x = 11"],
    ],
  },
  52: {
    intro: "Mark 2 on a number line. Find the points exactly 3 units to its left and right.",
    reference: ["quiz-1.2-corrections", 2],
    referenceLabel: "See a three-part inequality and closed interval, #11",
    steps: [
      ["Read the distance", "The absolute value of x minus two measures how far x is from two. This problem asks for a distance of at most three, so x can be up to three units on either side of two.", "|x − 2| ≤ 3", "−3 ≤ x − 2 ≤ 3"],
      ["Find the endpoints", "Add two to all three parts. Negative three plus two is negative one, and three plus two is five. Both endpoints count because the distance is allowed to equal three.", "−3 + 2 ≤ x ≤ 3 + 2", "−1 ≤ x ≤ 5"],
      ["Test the distance", "The endpoint negative one is three units from two, so it belongs. The point two itself has distance zero. Six is four units from two, so it is beyond the shaded segment.", "|−1 − 2| = 3", "|2 − 2| = 0", "|6 − 2| = 4 > 3"],
      ["Draw the included segment", "Put a filled dot at negative one and another at five. Shade only the segment between them. Square brackets in interval notation show that both endpoints are included.", "−1 ≤ x ≤ 5", "[−1, 5]"],
    ],
  },
  53: {
    intro: "Divide both sides by negative 2. Reverse the inequality sign on your next line.",
    reference: ["unit-1-exam", 5],
    referenceLabel: "See the sign reverse and the two intervals, #30",
    steps: [
      ["Divide and reverse the sign", "Divide both sides by negative two. Because the divisor is negative, less than becomes greater than. Negative fourteen divided by negative two is seven.", "−2|2x − 1| < −14", "|2x − 1| > 7"],
      ["Split into two outside cases", "A distance greater than seven means the inside is less than negative seven or greater than seven. Add one in each case, then divide by positive two. No more sign changes are needed.", "2x − 1 < −7    or    2x − 1 > 7", "2x < −6    or    2x > 8", "x < −3    or    x > 4"],
      ["Check a ray and the gap", "At negative four, the absolute value is nine. Negative two times nine is negative eighteen, which is less than negative fourteen. At zero, the left side is negative two, so the gap between the rays does not belong.", "x = −4:  −2|−9| = −18 < −14", "x = 0:  −2|−1| = −2 > −14"],
      ["Draw the two rays", "Use an open dot at negative three and an open dot at four. Shade left from negative three and right from four. The interval uses parentheses at both endpoints and at both infinities.", "x < −3    or    x > 4", "(−∞, −3) ∪ (4, ∞)"],
    ],
  },
  54: {
    intro: "Label a = 1, b = −7 and c = 15. Put the negative 7 in parentheses before squaring.",
    reference: ["final-guide", 5],
    referenceLabel: "Review the four discriminant cases",
    steps: [
      ["Read the three coefficients", "The equation is already equal to zero. The coefficient of x squared is one, the coefficient of x is negative seven, and the constant is fifteen. Copy the sign on negative seven.", "x² − 7x + 15 = 0", "a = 1,   b = −7,   c = 15"],
      ["Evaluate the discriminant", "Square negative seven first to get positive forty-nine. Then multiply four, one, and fifteen to get sixty. Forty-nine minus sixty is negative eleven.", "d = b² − 4ac", "d = (−7)² − 4(1)(15)", "d = 49 − 60 = −11"],
      ["Classify the roots", "The discriminant is the number under the square root in the quadratic formula. Negative eleven gives an imaginary part. The plus and minus cases give two distinct nonreal complex roots.", "d = −11 < 0", "2 nonreal complex roots"],
    ],
  },
  55: {
    intro: "Write 2x² + 0x − 72 = 0 so the missing x coefficient has a place in the discriminant.",
    reference: ["final-guide", 5],
    referenceLabel: "Review the four discriminant cases",
    steps: [
      ["Fill the missing coefficient", "There is no term with just x. Think of it as zero x, so b is zero. Here a is two and c is negative seventy-two.", "2x² + 0x − 72 = 0", "a = 2,   b = 0,   c = −72"],
      ["Track the negative constant", "Zero squared is zero. Four times two times negative seventy-two is negative five hundred seventy-six. Subtracting that negative number gives positive five hundred seventy-six.", "d = 0² − 4(2)(−72)", "d = 0 − (−576) = 576"],
      ["Check for a perfect square", "Twenty-four squared equals five hundred seventy-six. A positive perfect-square discriminant gives two distinct rational roots. As a check, the original equation simplifies to x squared equals thirty-six, so the roots are six and negative six.", "576 = 24²", "2 rational roots", "2x² = 72    gives    x = ±6"],
    ],
  },
  56: {
    intro: "Write −x² as −1x², so a = −1, b = 9 and c = 23. Keep the negative on a when evaluating 4ac.",
    reference: ["final-guide", 5],
    referenceLabel: "Review the four discriminant cases",
    steps: [
      ["Copy the signed coefficients", "The first term is negative x squared, so the coefficient you write is negative one. The nine belongs to the x term, and the constant is twenty-three.", "−x² + 9x + 23 = 0", "a = −1,   b = 9,   c = 23"],
      ["Compute the discriminant", "Nine squared is eighty-one. Four times negative one times twenty-three is negative ninety-two. Subtracting negative ninety-two means adding ninety-two, giving one hundred seventy-three.", "d = 9² − 4(−1)(23)", "d = 81 + 92 = 173"],
      ["Compare nearby squares", "Thirteen squared is one hundred sixty-nine, and fourteen squared is one hundred ninety-six. The discriminant falls between them. It is positive but not a perfect square, so the equation has two distinct real irrational roots.", "13² = 169 < 173 < 196 = 14²", "d = 173", "2 real irrational roots"],
    ],
  },
  57: {
    intro: "Add 18 to both sides, then divide by the coefficient 2. There is no x term to move.",
    reference: ["unit-4-exam", 3],
    referenceLabel: "Isolate the square and keep both roots, #17",
    steps: [
      ["Get the square alone", "Add eighteen to seventy-eight to get ninety-six. Divide both sides by two, the coefficient of x squared. Then x squared equals forty-eight.", "2x² − 18 = 78", "2x² = 96", "x² = 48"],
      ["Take both square roots", "A positive or a negative number can square to forty-eight, so use plus or minus. Sixteen times three is forty-eight. Take out the square root of sixteen, which is four, leaving the square root of three.", "x = ±√48", "48 = 16 · 3", "x = ±4√3"],
      ["Put either root back", "Squaring either sign of four times the square root of three gives forty-eight. Two times that is ninety-six, and ninety-six minus eighteen is seventy-eight. Both roots work.", "(±4√3)² = 48", "2(48) − 18 = 78"],
    ],
  },
  58: {
    intro: "Move 73 to the right. Take half of negative 16, then square it to find what to add to both sides.",
    reference: ["lesson-4.7", 2],
    referenceLabel: "Complete the square to find a complex pair, #9",
    steps: [
      ["Move the constant", "The coefficient of x squared is already one. Subtract seventy-three from both sides to leave x squared minus sixteen x on the left.", "x² − 16x + 73 = 0", "x² − 16x = −73"],
      ["Complete the square", "Half of negative sixteen is negative eight. Its square is sixty-four. Add sixty-four to both sides, then factor the left as x minus eight squared. The right becomes negative nine.", "(−16/2)² = 64", "x² − 16x + 64 = −73 + 64", "(x − 8)² = −9"],
      ["Find the complex pair", "The principal square root of negative nine is three i. Take both signs and then add eight. The two answers are eight plus three i and eight minus three i.", "x − 8 = ±3i", "x = 8 ± 3i"],
      ["Check in the squared form", "After subtracting eight from either answer, the value is plus or minus three i. Squaring gives nine times i squared, which is negative nine. Both answers satisfy that equivalent equation.", "(±3i)² = 9i² = −9"],
    ],
  },
  59: {
    intro: "Divide the entire equation by 9, including the 11, so you can complete the square with a leading coefficient of 1.",
    reference: ["lesson-4.7", 1],
    referenceLabel: "Divide first, then complete the square, #4",
    steps: [
      ["Make the leading coefficient one", "Divide nine x squared, negative eighteen x, and eleven by nine. The result is x squared minus two x equals eleven ninths.", "9x² − 18x = 11", "x² − 2x = 11/9"],
      ["Complete the square", "Half of negative two is negative one, and its square is one. Add one to both sides. Eleven ninths plus nine ninths is twenty ninths, and the left side is x minus one squared.", "(−2/2)² = 1", "x² − 2x + 1 = 11/9 + 1", "(x − 1)² = 20/9"],
      ["Take both roots", "The square root of twenty is two times the square root of five. The square root of nine is three. Keep both signs, then add one to get the two exact roots.", "x − 1 = ±√(20/9)", "x − 1 = ±2√5/3", "x = 1 ± 2√5/3"],
      ["Check the original expression", "The original left side is nine times x minus one squared, minus nine. Substituting twenty ninths for that square gives twenty minus nine, which is eleven for either root.", "9x² − 18x = 9(x − 1)² − 9", "9(20/9) − 9 = 11"],
    ],
  },
  60: {
    intro: "Subtract x and add 5 on both sides. Combine the x terms and, separately, the constants.",
    reference: ["unit-4-exam", 3],
    referenceLabel: "Move the terms, split the middle term, and group, #16",
    steps: [
      ["Move everything to the left", "Subtract x from both sides and add five. Negative ten x minus x is negative eleven x. Negative twenty-six plus five is negative twenty-one.", "2x² − 10x − 26 = x − 5", "2x² − 11x − 21 = 0"],
      ["Split the middle term", "Two times negative twenty-one is negative forty-two. Negative fourteen and positive three multiply to negative forty-two and add to negative eleven. Write those two middle terms and factor by grouping.", "2x² − 14x + 3x − 21 = 0", "2x(x − 7) + 3(x − 7) = 0", "(2x + 3)(x − 7) = 0"],
      ["Solve the two factors", "A product can equal zero when either factor is zero. Two x plus three gives x equals negative three halves. X minus seven gives x equals seven.", "2x + 3 = 0    or    x − 7 = 0", "x = −3/2    or    x = 7"],
      ["Check both answers", "For x equals seven, the two sides of the original are both two. For x equals negative three halves, the left side is nine halves plus fifteen minus twenty-six, or negative thirteen halves. The right side is also negative thirteen halves.", "98 − 70 − 26 = 7 − 5 = 2", "9/2 + 15 − 26 = −13/2", "−3/2 − 5 = −13/2"],
    ],
  },
  61: {
    intro: "Write one factor that vanishes at negative 7 and a second that vanishes at 1.",
    reference: ["lesson-4.2", 2],
    referenceLabel: "Compare roots with the factors that give them, #13–14",
    steps: [
      ["Turn roots into factors", "A factor x minus a root becomes zero at that root. For negative seven, subtracting a negative gives x plus seven. For one, the factor is x minus one.", "x − (−7) = x + 7", "x − 1"],
      ["Write factored and standard form", "Choose leading coefficient one. Multiply x plus seven by x minus one. The middle terms are negative x and seven x, which combine to six x, and the constant is negative seven.", "f(x) = (x + 7)(x − 1)", "f(x) = x² − x + 7x − 7", "f(x) = x² + 6x − 7"],
      ["Check the two zeros", "At negative seven the first factor is zero. At one the second factor is zero. Both products are zero, so this quadratic has exactly the two roots requested.", "f(−7) = 0(−8) = 0", "f(1) = 8(0) = 0"],
    ],
  },
  63: {
    intro: "Group the first two terms and the last two terms. Pull x² from the first group and 9 from the second.",
    reference: ["lesson-5.5", 2],
    referenceLabel: "Group the cubic and solve both factors, #11",
    steps: [
      ["Group the cubic", "Take x squared out of two x cubed minus five x squared. Take nine out of eighteen x minus forty-five. Both groups leave the same binomial, two x minus five.", "2x³ − 5x² = x²(2x − 5)", "18x − 45 = 9(2x − 5)"],
      ["Factor out the binomial", "Pull out two x minus five. What remains is x squared plus nine. A product equals zero when at least one factor is zero, so write each factor as its own equation.", "(2x − 5)(x² + 9) = 0", "2x − 5 = 0    or    x² + 9 = 0"],
      ["Find all three roots", "The linear equation gives five halves. The quadratic gives x squared equals negative nine. Both positive three i and negative three i square to negative nine.", "2x = 5    gives    x = 5/2", "x² = −9    gives    x = ±3i", "x = 5/2,   3i,   −3i"],
      ["Check the matching factor", "Five halves makes the first factor zero. Either complex value squares to negative nine and therefore makes the second factor zero. All three make the product zero in the original cubic.", "2(5/2) − 5 = 0", "(±3i)² + 9 = −9 + 9 = 0"],
    ],
  },
  64: {
    intro: "Underline x, (3x + 2)⁷ and (x − 1)². Solve the base of each variable factor equal to zero.",
    reference: ["lesson-5.4", 1],
    referenceLabel: "Compare crossing and bouncing for repeated zeros, #2",
    steps: [
      ["Read all three factors", "The function is already factored. Negative two is a constant and never makes the product zero. The x beside it is a factor, though. Set x, three x plus two, and x minus one equal to zero.", "f(x) = −2x(3x + 2)⁷(x − 1)²", "x = 0", "3x + 2 = 0", "x − 1 = 0"],
      ["Match each root with its power", "The lone x has an unwritten exponent of one, so zero has multiplicity one. Three x plus two vanishes at negative two thirds and has exponent seven. X minus one vanishes at one and has exponent two.", "x = 0    multiplicity 1", "x = −2/3    multiplicity 7", "x = 1    multiplicity 2"],
      ["Give the graph behavior", "An odd exponent lets the factor change sign, so the graph crosses at negative two thirds and at zero. It flattens as it crosses at the seventh-power root. The squared factor stays nonnegative on both sides of one, so the graph touches and turns there.", "x = −2/3    crosses and flattens", "x = 0    crosses", "x = 1    touches and turns"],
      ["Fill all three table rows", "Record each zero, its multiplicity, and the effect on the graph in the same row. Negative two thirds has multiplicity seven, so the graph flattens as it crosses. Zero has multiplicity one and crosses. One has multiplicity two, so the graph touches and turns. Near one, the other factors together are negative, so it touches from below.", "Zero | Multiplicity | Effect", "−2/3 | 7 | crosses and flattens", "0 | 1 | crosses", "1 | 2 | touches and turns"],
    ],
  },
  65: {
    intro: "Write x + 4 twice for the root of multiplicity 2, and x − 3 once.",
    reference: ["unit-5-exam", 3],
    referenceLabel: "Build a cubic from its zeros and expand, #12",
    steps: [
      ["Build the factored form", "The root negative four gives x plus four and multiplicity two means two copies. The root three gives x minus three once. Set the leading coefficient to one to make one polynomial that works.", "f(x) = (x + 4)²(x − 3)"],
      ["Square, then distribute", "Square x plus four to get x squared plus eight x plus sixteen. Distribute first by x and then by negative three. Keep both rows to line up the powers.", "(x + 4)² = x² + 8x + 16", "x(x² + 8x + 16) = x³ + 8x² + 16x", "−3(x² + 8x + 16) = −3x² − 24x − 48"],
      ["Combine and check", "Eight x squared minus three x squared is five x squared. Sixteen x minus twenty-four x is negative eight x. The factored form checks the roots. At negative four the repeated factor vanishes, and at three the single factor vanishes.", "f(x) = x³ + 5x² − 8x − 48", "f(−4) = 0²(−7) = 0", "f(3) = 7²(0) = 0"],
    ],
  },
  66: {
    intro: "Subtract 10 from both sides before squaring. Leave the square root by itself on the left.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Isolate the square root", "Ten is outside the root bar. Subtract it from both sides, leaving the square root of eight x minus seven equal to five. Now the entire left side is a square root.", "√(8x − 7) + 10 = 15", "√(8x − 7) = 5"],
      ["Square and solve", "Square each side. The left becomes eight x minus seven and the right becomes twenty-five. Add seven and divide by eight to get four.", "8x − 7 = 25", "8x = 32", "x = 4"],
      ["Check before keeping the answer", "Put four into the original equation. Eight times four minus seven is twenty-five. Its principal square root is five, and five plus ten is fifteen. The candidate works.", "8(4) − 7 = 25", "√25 + 10 = 15"],
    ],
  },
  67: {
    intro: "Point to the index 3. Cube both sides to undo this cube root.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Match the power to the root", "The small three makes this a cube root. It is already alone. Cubing both sides undoes it, and four cubed is sixty-four.", "∛(2x + 12) = 4", "2x + 12 = 4³ = 64"],
      ["Solve the linear equation", "Subtract twelve from sixty-four to get fifty-two. Divide by two to get twenty-six. Cubing is one-to-one on real numbers, so this step has only one candidate.", "2x = 52", "x = 26"],
      ["Check the cube root", "Two times twenty-six plus twelve equals sixty-four. The cube root of sixty-four is four, which matches the right side of the original.", "2(26) + 12 = 64", "∛64 = 4"],
    ],
  },
  68: {
    intro: "Check that both radicands are nonnegative for any answer. Then square the two already-isolated roots.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Check the real domain", "Each radicand must be at least zero. On the left, dividing by negative four reverses the inequality, so m is at most negative seven fourths. On the right, divide by positive two to find that m is at least negative eleven halves.", "−7 − 4m ≥ 0    gives    m ≤ −7/4", "2m + 11 ≥ 0    gives    m ≥ −11/2", "−11/2 ≤ m ≤ −7/4"],
      ["Equate the radicands", "On the real domain, both principal square roots are nonnegative. Squaring both sides gives an equality between their radicands. Add four m, subtract eleven, and divide by six.", "−7 − 4m = 2m + 11", "−18 = 6m", "m = −3"],
      ["Check both original roots", "Negative three makes the left radicand negative seven plus twelve, or five. It makes the right radicand negative six plus eleven, also five. Both square roots exist and both equal the square root of five.", "−7 − 4(−3) = 5", "2(−3) + 11 = 5", "√5 = √5"],
    ],
  },
  69: {
    intro: "Write a ≥ 0 because a equals a principal square root. Check that the expression under that root is also nonnegative.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Identify the possible inputs", "The radicand fifty-six minus a must be nonnegative, which puts a at or below fifty-six. The square root itself is nonnegative, so a must also be at or above zero.", "56 − a ≥ 0", "a ≥ 0", "0 ≤ a ≤ 56"],
      ["Square and collect the terms", "The square root is isolated. Square both sides to get fifty-six minus a equals a squared. Add a and subtract fifty-six to write the quadratic equal to zero.", "√(56 − a) = a", "56 − a = a²", "a² + a − 56 = 0"],
      ["Find the two candidates", "Positive eight and negative seven multiply to negative fifty-six and add to positive one. The factors are a plus eight and a minus seven. Solve them to get negative eight and seven.", "(a + 8)(a − 7) = 0", "a = −8    or    a = 7"],
      ["Reject the extraneous candidate", "At seven, the square root of forty-nine is seven, so it works. At negative eight, the square root of sixty-four is positive eight, which is different from negative eight. Only seven solves the original.", "a = 7:  √(56 − 7) = 7", "a = −8:  √(56 + 8) = 8 ≠ −8", "a = 7"],
    ],
  },
});
