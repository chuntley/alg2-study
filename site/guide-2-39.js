"use strict";

Object.assign(window.guideLessons, {
  2: {
    intro: "Combine the two cube roots. Multiply −18 by 4 and add the exponents on p.",
    reference: ["rational-equations-activity", 3],
    steps: [
      ["Use one cube root", "Both roots have index three. The coefficients multiply to negative seventy-two. The powers have the same base, so nine plus five gives exponent fourteen.", "∛(−18p⁹) · ∛(4p⁵)", "= ∛(−72p¹⁴)"],
      ["Find the cubes", "Break negative seventy-two into negative eight times nine. Split fourteen copies of p into twelve and two. Negative eight and p to the twelfth are perfect cubes.", "−72 = (−2)³ · 9", "p¹⁴ = (p⁴)³ · p²"],
      ["Pull out the cubes", "The cube root of negative eight is negative two. The cube root of p to the twelfth is p to the fourth. Leave nine p squared under the cube root. Cubing the outside factor and multiplying by the inside recovers negative seventy-two p to the fourteenth.", "−2p⁴ · ∛(9p²)", "(−2p⁴)³ · 9p² = −72p¹⁴"],
    ],
  },
  3: {
    intro: "Check the denominator before combining the two fourth roots. It must be real and nonzero.",
    reference: ["rational-equations-activity", 4],
    steps: [
      ["Keep the original domain", "For a real quotient, the denominator needs a positive radicand. That means a is nonzero and b is positive. Then the numerator has the sign of a, because thirteen is odd. Its radicand must be nonnegative, so a also has to be positive.", "2a²b > 0 → a ≠ 0, b > 0", "With b > 0: 32a¹³b⁵ ≥ 0 → a ≥ 0", "a ≥ 0 and a ≠ 0 → a > 0"],
      ["Divide inside the root", "The root indices match. Divide the coefficients and subtract the exponents on each matching base. Thirty-two over two is sixteen. Thirteen minus two is eleven, and five minus one is four.", "⁴√(32a¹³b⁵) / ⁴√(2a²b)", "= ⁴√(16a¹¹b⁴)"],
      ["Find fourth powers", "Sixteen is two to the fourth. Split a to the eleventh into eight factors and three leftovers. Both a squared and b are positive here, so their fourth powers come out as they are.", "16 = 2⁴", "a¹¹ = (a²)⁴·a³", "⁴√(b⁴) = b"],
      ["Write the final radical", "Bring two, a squared, and b out. The three leftover copies of a stay under the fourth root. Raising the outside factor to the fourth power and multiplying by a cubed gives you back the simplified radicand. Keep the original restriction that both variables are positive.", "2a²b · ⁴√(a³)", "a > 0, b > 0", "(2a²b)⁴ · a³ = 16a¹¹b⁴"],
    ],
  },
  4: {
    intro: "Look for a perfect-square factor in each radicand before trying to combine any terms.",
    reference: ["rational-equations-activity", 2],
    steps: [
      ["Find the square factors", "Seventy-two is thirty-six times two. Eight is four times two. Twenty is four times five. Taking out the square parts gives two square-root-of-two terms and one square-root-of-five term.", "√72 = 6√2", "√8 = 2√2", "√20 = 2√5"],
      ["Multiply by each coefficient", "Keep the signs from the original expression. Three times six is eighteen. The middle term is negative two times two, so its coefficient is negative four. The last coefficient is positive four.", "3(6√2) − 2(2√2) + 2(2√5)", "= 18√2 − 4√2 + 4√5"],
      ["Combine matching roots", "Only the first two terms have matching radicands. Subtract four from eighteen to get fourteen. Leave the square root of five term on its own.", "14√2 + 4√5"],
    ],
  },
  5: {
    intro: "Draw two distribution arrows from the outside √2, one to each term in the parentheses.",
    reference: ["rational-equations-activity", 3],
    steps: [
      ["Distribute to both terms", "Multiply the outside square root of two by the first square root of two and by negative six times the square root of ten.", "√2(√2 − 6√10)", "= √2 · √2 − 6√2 · √10"],
      ["Multiply under each root", "The first product is the square root of four, which equals two. The second pair of roots multiplies to the square root of twenty. The negative six stays outside.", "√2 · √2 = 2", "√2 · √10 = √20", "2 − 6√20"],
      ["Simplify the root of twenty", "Twenty is four times five. Take out the square root of four, which is two. Multiply negative six by two to get negative twelve. The exact result is two minus twelve square root of five.", "√20 = 2√5", "2 − 6(2√5) = 2 − 12√5"],
    ],
  },
  6: {
    intro: "Rewrite √12 as 2√3. Cancel the shared factor of 2 before rationalizing.",
    reference: ["rational-equations-activity", 4],
    steps: [
      ["Reduce the fraction first", "Twelve is four times three. The square root of twelve is two square root of three. Divide the top and bottom by two to make the next step easier.", "√12 = 2√3", "6/(2√3) = 3/√3"],
      ["Clear the root downstairs", "Multiply both the numerator and denominator by the square root of three. That multiplies the fraction by one. The denominator becomes three because the two matching roots multiply to three.", "(3/√3)(√3/√3)", "= 3√3/3"],
      ["Cancel and check", "Cancel the factor of three. The result is the square root of three. As a check, multiply it by the original denominator. The product is six, the original numerator.", "√3", "√3 · √12 = √36 = 6"],
    ],
  },
  7: {
    intro: "Replace √8 with 2√2, then multiply both the top and bottom by √2.",
    reference: ["rational-equations-activity", 4],
    steps: [
      ["Simplify the denominator", "The square root of eight is two square root of two. Leave the numerator in parentheses so both terms get multiplied in the next step.", "√8 = 2√2", "(√2 − 2√3)/(2√2)"],
      ["Multiply both terms upstairs", "Multiply the top and bottom by the square root of two. Upstairs the first product becomes two, and the second becomes negative two square root of six. Downstairs two times the square root of two squared is four.", "(√2 − 2√3) · √2 = 2 − 2√6", "2√2 · √2 = 4"],
      ["Reduce the shared factor", "Both top terms and the denominator share a factor of two. Divide the entire numerator and denominator by two. The denominator is rational and there is no common factor left.", "(2 − 2√6)/4", "= (1 − √6)/2"],
    ],
  },
  8: {
    intro: "Write the conjugate 5 + √3 next to the denominator. Multiply both the numerator and denominator by it.",
    reference: ["rational-equations-activity", 4],
    steps: [
      ["Choose the conjugate", "Keep five and the square root of three, but change the sign between them. Multiplying top and bottom by five plus the square root of three leaves the fraction’s value unchanged.", "(2 + √3)/(5 − √3)", "Multiply by (5 + √3)/(5 + √3)"],
      ["Make a rational denominator", "When you multiply conjugates, the middle products cancel. Five squared is twenty-five and the square root of three squared is three. Subtract to get twenty-two.", "(5 − √3)(5 + √3)", "= 25 − 3 = 22"],
      ["Expand the numerator", "Multiply each of the two top terms by both terms in the conjugate. Combine ten and three, then add the two square root of three and the five square root of three.", "(2 + √3)(5 + √3)", "= 10 + 2√3 + 5√3 + 3", "= 13 + 7√3"],
      ["Write the simplified fraction", "Put the simplified numerator over twenty-two. Thirteen and seven have no shared factor with twenty-two, so the fraction cannot be reduced.", "(13 + 7√3)/22"],
    ],
  },
});

Object.assign(window.guideLessons, {
  9: {
    intro: "Read the 2 in the denominator of the exponent as a square root.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Translate the exponent", "An exponent of one-half means take the principal square root. The exponent’s numerator is one, so there is no additional power to apply.", "150^(1/2) = √150"],
      ["Find a square factor", "One hundred fifty is twenty-five times six. Split the square root into a product so the square part is easy to evaluate.", "150 = 25 · 6", "√150 = √25 · √6"],
      ["Simplify and check", "The square root of twenty-five is five. Six has no square factor greater than one. Square five square root of six to check that it gives twenty-five times six, which is one hundred fifty.", "5√6", "(5√6)² = 150"],
    ],
  },
  10: {
    intro: "The denominator 3 makes this a cube root, so the negative radicand is allowed.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Keep the negative inside", "The exponent one-third tells you to take a cube root. An odd root can have a negative radicand, since a negative number cubed is negative.", "(−32)^(1/3) = ∛(−32)"],
      ["Find the perfect cube", "Write negative thirty-two as negative eight times four. Since negative two cubed is negative eight, you can take that factor out of the cube root.", "−32 = (−2)³ · 4", "∛(−32) = −2∛4"],
      ["Cube the result to check", "The cube of negative two is negative eight, and cubing the cube root of four gives four. Their product is negative thirty-two, so the negative sign is correct.", "(−2∛4)³ = (−8) · 4 = −32", "−2∛4"],
    ],
  },
  11: {
    intro: "Both root indices are 4. Split 11 into 8 + 3 and 5 into 4 + 1 before simplifying.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Read the shared index", "The denominator four gives a fourth root for both factors. On the real domain, x and y are both nonnegative. Combine the two fourth roots into one.", "x^(11/4)y^(5/4)", "= ⁴√(x¹¹y⁵)", "x ≥ 0, y ≥ 0"],
      ["Find complete fourth powers", "Eight copies of x make a fourth power of x squared, leaving three copies under the root. Four copies of y make a fourth power of y, leaving one more copy under the root.", "x¹¹ = (x²)⁴ · x³", "y⁵ = y⁴ · y"],
      ["Take out the fourth powers", "The fourth root of the first perfect power gives x squared. The fourth root of y to the fourth gives y because y is nonnegative. Keep x cubed times y under the root. Multiplying this radicand by the fourth power of the outside factor restores the original radicand.", "x²y · ⁴√(x³y)", "x ≥ 0, y ≥ 0", "(x²y)⁴ · x³y = x¹¹y⁵"],
    ],
  },
  12: {
    intro: "Put the root index 3 in the denominator of the exponent.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Find the index", "The small three on the radical is the root index. The radicand is sixty-four, which will be the base in exponential form.", "∛64", "Index 3"],
      ["Use a fractional exponent", "The exponent’s denominator is the root index. The numerator is one because we are taking one cube root of the base.", "∛64 = 64^(1/3)"],
      ["Check the value", "Four cubed is sixty-four. That checks that the exponent one-third undoes a cube. Write your answer in the requested exponential form, sixty-four raised to one-third.", "4³ = 64", "64^(1/3)"],
    ],
  },
  13: {
    intro: "Treat xy as one base. Put the power 5 over the square-root index 2.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Keep the product together", "The parentheses put both x and y in one base. The whole product is raised to the fifth power under the square root.", "√((xy)⁵)", "Base (xy), power 5, index 2"],
      ["Combine the power and root", "The square root contributes a power of one-half. Multiply the exponent five by one-half to get five-halves. Keep the parentheses around x y.", "((xy)⁵)^(1/2)", "= (xy)^(5/2)"],
      ["Keep the real domain", "A fifth power keeps the sign of its base. The original expression is real when the product x y is nonnegative. The new exponential form has the same condition.", "(xy)^(5/2), xy ≥ 0"],
    ],
  },
  14: {
    intro: "Put parentheses around 10r⁷s¹². The exponent 1/4 applies to that entire radicand.",
    reference: ["lesson-6.1", 1],
    steps: [
      ["Read the entire radical", "The small four is the root index. The radical bar covers ten times r to the seventh times s to the twelfth. Keep all of that together as one base.", "⁴√(10r⁷s¹²)", "Base (10r⁷s¹²)"],
      ["Move the index into the exponent", "Use one for the numerator and four for the denominator. That exponent belongs outside the parentheses so it applies to the coefficient and both variables.", "⁴√(10r⁷s¹²)", "= (10r⁷s¹²)^(1/4)"],
      ["Check the translation", "A real fourth root needs a nonnegative radicand. If s is zero, the product is zero for any real r. Otherwise s to the twelfth is positive, so r must be zero or positive. For those inputs, raising our answer to the fourth power recovers the original radicand.", "(10r⁷s¹²)^(1/4)", "Real when r ≥ 0 or s = 0"],
    ],
  },
  15: {
    intro: "Write the unmarked exponent on n as 1, then add it to 7/2.",
    reference: ["lesson-5.1", 1],
    steps: [
      ["Add exponents of the same base", "Both factors have base n. The second factor has exponent one, which is two-halves. Add seven-halves and two-halves to get nine-halves.", "n^(7/2) · n¹", "= n^(7/2 + 2/2) = n^(9/2)"],
      ["Separate the whole power", "Nine-halves is four plus one-half. Pull out the four whole copies of n and read one-half as a square root of the remaining n.", "9/2 = 4 + 1/2", "n^(9/2) = n⁴ · √n"],
      ["Check in exponential form", "The original square-root exponent requires n to be nonnegative. In the result, four plus the one-half from the square root adds back to nine-halves.", "n⁴ · √n, n ≥ 0", "4 + 1/2 = 9/2"],
    ],
  },
  16: {
    intro: "The bases match. Rewrite the denominator’s exponent as 2/4 so you can subtract it.",
    reference: ["lesson-5.1", 1],
    steps: [
      ["Record the original domain", "The denominator is the square root of k. It has to be real and nonzero, so k is strictly positive.", "k^(15/4) / k^(1/2)", "k > 0"],
      ["Subtract exponents", "Dividing powers with the same base means subtract the denominator’s exponent. One-half is two-fourths, so fifteen-fourths minus two-fourths is thirteen-fourths.", "15/4 − 1/2 = 15/4 − 2/4", "= 13/4"],
      ["Convert to simplest radical form", "Thirteen-fourths is three plus one-fourth. Write k cubed outside the fourth root. The one-fourth leaves one k under the radical. The two exponents add back to thirteen-fourths.", "13/4 = 3 + 1/4", "k³ · ⁴√(k), k > 0"],
    ],
  },
  17: {
    intro: "Multiply the inner and outer exponents. Then turn the negative exponent into a reciprocal.",
    reference: ["quiz-5.1", 1],
    steps: [
      ["Use the power rule", "A power raised to another power keeps the base. Multiply four thirds by negative one half to get negative two thirds. Write that as the new exponent on eight.", "(4/3)(−1/2) = −2/3", "(8^(4/3))^(−1/2) = 8^(−2/3)"],
      ["Move to the reciprocal", "The negative exponent gives a reciprocal. The remaining denominator three tells you to cube-root eight. Then square the result. Two squared is four, so the expression is one fourth.", "8^(−2/3) = 1/(8^(2/3))", "1/(∛8)² = 1/2² = 1/4"],
      ["Check by evaluating inside first", "The cube root of eight is two, and two to the fourth power is sixteen. The outside exponent says take the reciprocal of the square root of sixteen. That gives one fourth again.", "8^(4/3) = 2⁴ = 16", "16^(−1/2) = 1/√16 = 1/4"],
    ],
  },
});

Object.assign(window.guideLessons, {
  18: {
    intro: "Rewrite the square root of −81 as i times the square root of 81.",
    reference: ["lesson-4.4", 1],
    steps: [
      ["Use the imaginary unit", "A square root of a negative number uses i. Pull out i, leaving the positive magnitude eighty-one under the square root.", "i = √(−1)", "√(−81) = i√81"],
      ["Evaluate the positive root", "Eighty-one is nine squared. The principal square root of positive eighty-one is nine, so write nine times i.", "√81 = 9", "√(−81) = 9i"],
      ["Square to check", "Square nine i. Nine squared is eighty-one and i squared is negative one. That gives the original radicand, negative eighty-one.", "(9i)² = 81i² = −81"],
    ],
  },
  19: {
    intro: "Pull i out of √(−14) before multiplying it by the other square root.",
    reference: ["lesson-4.4", 1],
    steps: [
      ["Separate i first", "Rewrite the square root of negative fourteen as i times the square root of fourteen. Now the roots you will multiply both have positive radicands.", "2√(−14) · √8", "= 2i√14 · √8"],
      ["Multiply the positive radicands", "Fourteen times eight is one hundred twelve. Keep the coefficient two and the i outside the radical.", "√14 · √8 = √112", "2i√112"],
      ["Extract the square factor", "One hundred twelve is sixteen times seven. The square root of sixteen is four. Multiply the outside two by four to get eight i times the square root of seven.", "√112 = 4√7", "2i · 4√7 = 8i√7"],
    ],
  },
  20: {
    intro: "Split the 49 factors of i into pairs and one leftover. Each pair is i² = −1.",
    reference: ["lesson-4.4", 1],
    steps: [
      ["Pair the factors of i", "Two copies of i multiply to negative one. Forty-nine factors give twenty-four pairs and one leftover i. Keep the outside eighteen for the last step.", "i² = −1", "49 = 2 · 24 + 1", "i⁴⁹ = (i²)²⁴ · i"],
      ["Check the sign of the pairs", "Each pair gives negative one. Twenty-four is even, so the negative ones cancel in pairs and give positive one. The leftover i stays.", "(i²)²⁴ · i = (−1)²⁴ · i", "= 1 · i = i"],
      ["Restore the coefficient", "Multiply the leftover i by the original eighteen. For the recall box, i is the square root of negative one, and the powers go i, negative one, negative i, then one. Forty-nine is one more than a multiple of four, so the cycle confirms the leftover i.", "18i⁴⁹ = 18i", "i = √(−1), i² = −1", "i³ = −i, i⁴ = 1", "49 = 4 · 12 + 1"],
    ],
  },
  21: {
    intro: "Apply the outside square to both factors. Then combine all the powers of i before replacing i² with −1.",
    reference: ["lesson-4.4", 1],
    steps: [
      ["Square both factors", "Apply the square to i cubed and to the square root of five. Multiply the exponents three and two for i, and square the radical to get five. Keep the outside two i.", "(i³ · √5)² · 2i = (i³)² · (√5)² · 2i", "= i⁶ · 5 · 2i"],
      ["Combine the powers of i", "Five times two is ten. The outside i adds one to the exponent six. Seven copies of i make three pairs and one extra i.", "i⁶ · 5 · 2i = 10i⁷", "10i⁷ = 10(i²)³ · i"],
      ["Replace the pairs with negative one", "Each i squared is negative one. An odd number of these pairs gives a negative product. The coefficient ten becomes negative ten, and one i remains.", "10(i²)³ · i = 10(−1)³ · i", "= −10i"],
    ],
  },
  22: {
    intro: "Distribute the subtraction to both terms inside the second parentheses.",
    reference: ["lesson-4.5", 1],
    steps: [
      ["Distribute the minus sign", "Subtracting the second complex number changes the sign of both its real term and its imaginary term. Positive five becomes negative five, and positive two i becomes negative two i.", "(4 − 7i) − (5 + 2i)", "= 4 − 7i − 5 − 2i"],
      ["Collect like terms", "Group the ordinary numbers together and the coefficients of i together. Four minus five is negative one. Negative seven minus two is negative nine.", "(4 − 5) + (−7 − 2)i", "= −1 − 9i"],
      ["Write the standard form", "Put the real part first and the imaginary part second. As a check, add five plus two i back to the answer. You get the original first number.", "−1 − 9i", "(−1 − 9i) + (5 + 2i) = 4 − 7i"],
    ],
  },
  23: {
    intro: "Write all four products from distributing both terms in the first factor.",
    reference: ["lesson-4.5", 1],
    steps: [
      ["Multiply each pair", "Nine times four is thirty-six. Nine times negative i is negative nine i. Two i times four is eight i. Two i times negative i is negative two i squared.", "(9 + 2i)(4 − i)", "= 36 − 9i + 8i − 2i²"],
      ["Replace i squared", "I squared is negative one. That turns negative two i squared into positive two. Combine negative nine i and positive eight i to get negative i.", "−2i² = −2(−1) = 2", "−9i + 8i = −i"],
      ["Combine the real terms", "Add thirty-six and two to get thirty-eight. Leave negative i as the separate imaginary term. The result is thirty-eight minus i.", "36 + 2 − i = 38 − i"],
    ],
  },
  24: {
    intro: "Write (6 − 2i) twice and multiply. Keep both middle products.",
    reference: ["lesson-4.5", 1],
    steps: [
      ["Write two equal factors", "A square means multiply the binomial by itself. Writing both copies makes it easy to see that each six also has to multiply a negative two i.", "(6 − 2i)²", "= (6 − 2i)(6 − 2i)"],
      ["Multiply all four pairs", "Six times six is thirty-six. The middle products are both negative twelve i. Negative two i times negative two i is positive four i squared.", "= 36 − 12i − 12i + 4i²", "= 36 − 24i + 4i²"],
      ["Use i squared and combine", "I squared is negative one, so four i squared becomes negative four. Thirty-six minus four is thirty-two. The imaginary term is still negative twenty-four i.", "36 − 24i − 4 = 32 − 24i"],
    ],
  },
  25: {
    intro: "Multiply the top and bottom by i so the denominator contains i².",
    reference: ["lesson-4.6", 1],
    steps: [
      ["Multiply by a form of one", "The denominator is six i. Multiply both the numerator and denominator by i. The denominator becomes six i squared.", "(15/(6i))(i/i)", "= 15i/(6i²)"],
      ["Make the denominator real", "Replace i squared with negative one. Six times negative one is negative six. Move the negative sign to the top and reduce fifteen over six by three.", "15i/(−6) = −15i/6", "= −5i/2"],
      ["Multiply back to check", "Multiply negative five i over two by the original denominator six i. The product is negative fifteen i squared, which is positive fifteen. That matches the numerator.", "(−5i/2)(6i) = −15i² = 15"],
    ],
  },
  26: {
    intro: "Multiply both top terms by i, and multiply the denominator 2i by that same i.",
    reference: ["lesson-4.6", 1],
    steps: [
      ["Multiply by i over i", "Distribute the new i to each term in the numerator. Multiplying the denominator by i gives two i squared.", "((1 − 5i)/(2i))(i/i)", "= (i − 5i²)/(2i²)"],
      ["Simplify both parts", "Each i squared is negative one. Upstairs negative five times negative one becomes positive five. Downstairs two times negative one is negative two.", "i − 5i² = 5 + i", "2i² = −2", "(5 + i)/(−2)"],
      ["Divide both numerator terms", "Move the negative sign to both numerator terms so the denominator is positive. Split the fraction to show the real part and the coefficient of i. Multiplying back by two i gives one minus five i.", "(−5 − i)/2", "= −5/2 − i/2", "(−5/2 − i/2)(2i) = 1 − 5i"],
    ],
  },
  27: {
    intro: "Use 7 + i, the conjugate of the denominator 7 − i.",
    reference: ["lesson-4.6", 1],
    steps: [
      ["Choose the conjugate", "Keep the real part seven and reverse the sign of the imaginary part. Multiply the numerator and denominator by seven plus i.", "(3 − 3i)/(7 − i)", "Multiply by (7 + i)/(7 + i)"],
      ["Simplify the denominator", "Seven times seven is forty-nine. The positive and negative seven i cancel. Negative i squared is positive one, so the denominator is fifty.", "(7 − i)(7 + i)", "= 49 − i² = 50"],
      ["Distribute the numerator", "Multiply both terms by both terms. The real terms are twenty-one and negative three i squared, which is positive three. The imaginary terms are three i and negative twenty-one i.", "(3 − 3i)(7 + i)", "= 21 + 3i − 21i − 3i²", "= 24 − 18i"],
      ["Write real and imaginary parts", "Divide the whole numerator and denominator by two to get twelve minus nine i over twenty-five. Split that fraction to show the real part and the coefficient of i separately, as in standard form.", "(24 − 18i)/50", "= (12 − 9i)/25", "= 12/25 − 9i/25"],
    ],
  },
});

Object.assign(window.guideLessons, {
  28: {
    intro: "The square-root bar covers 64. Evaluate the numerator before classifying the fraction.",
    reference: ["lesson-4.6", 2],
    steps: [
      ["Simplify the numerator", "The square root of sixty-four is eight. The five is below the fraction bar, so it stays as the denominator.", "(√64)/5 = 8/5"],
      ["Find the smallest set", "Eight-fifths is a ratio of two integers with a nonzero denominator, so it is rational. Eight-fifths equals one and three-fifths, so it sits between whole numbers.", "8/5 = 1 + 3/5", "Rational"],
      ["Include the larger sets", "Every rational number is real. Every real number is also complex with zero as its imaginary coefficient. List rational, real, and complex.", "8/5 = 8/5 + 0i", "Rational, real, complex"],
    ],
  },
  29: {
    intro: "Simplify the square root first. Its negative radicand will give a multiple of i.",
    reference: ["lesson-4.4", 1],
    steps: [
      ["Take out i", "Turn the negative radicand into i times the square root of its positive magnitude. The square root of thirty-six is six.", "√(−36) = i√36 = 6i"],
      ["Read the two components", "In standard form, six i has a real component of zero, and an imaginary coefficient of six. A number with these components is pure imaginary.", "6i = 0 + 6i", "Pure imaginary"],
      ["Name both sets", "The expression has the form a plus b i, so it is also complex. Six i belongs to the pure imaginary numbers and to the complex numbers.", "Pure imaginary, complex", "(6i)² = −36"],
    ],
  },
  30: {
    intro: "Subtract the two identical square roots before deciding which sets the result belongs to.",
    reference: ["lesson-1.1", 1],
    steps: [
      ["Cancel equal quantities", "Any number minus itself is zero. The square root of three appears once with a plus sign and once with a minus sign, so it cancels.", "√3 − √3 = 0"],
      ["Start with whole numbers", "In the course convention, natural numbers start at one. Whole numbers also contain zero. So whole numbers are the smallest set on the class chart that contains this answer.", "Whole numbers include 0"],
      ["Include the larger sets", "Zero is also an integer. You can write it as zero over one, so it is rational. All rational numbers are real, and all real numbers are complex.", "0 = 0/1 = 0 + 0i", "Whole, integer, rational", "Real, complex"],
    ],
  },
  31: {
    intro: "Work inside the absolute-value bars first. Square 4 before subtracting.",
    reference: ["lesson-1.1", 1],
    steps: [
      ["Apply the order of operations", "Evaluate the power inside the bars. Four squared is sixteen, so the value inside the absolute value is one minus sixteen, which is negative fifteen.", "|1 − 4²|", "= |1 − 16| = |−15|"],
      ["Find the distance from zero", "Absolute value means distance from zero. Negative fifteen is fifteen units from zero, so the simplified value is positive fifteen.", "|−15| = 15"],
      ["List all the containing sets", "Fifteen is a counting number. It is natural, whole, and an integer. Write it over one to see that it is rational, and add zero i to see that it is real and complex.", "15 = 15/1 = 15 + 0i", "Natural, whole, integer", "Rational, real, complex"],
    ],
  },
  32: {
    intro: "Read 2 + 5i in the form a + bi. Identify the real part a and imaginary coefficient b.",
    reference: ["lesson-4.6", 2],
    steps: [
      ["Identify both components", "The expression is already in standard form. The real part is the ordinary number two. The coefficient of i is five.", "2 + 5i", "a = 2, b = 5"],
      ["Check the imaginary coefficient", "A real number written in this form has an imaginary coefficient of zero. Here the coefficient is five, which makes the number nonreal.", "b = 5 ≠ 0", "Nonreal"],
      ["Classify the entire number", "Five i makes this a nonreal complex number. A pure imaginary number has real part zero, and this one has real part two. Classify the value two plus five i as nonreal complex.", "a = 2 ≠ 0, b = 5 ≠ 0", "Nonreal complex"],
    ],
  },
  33: {
    intro: "Compare 15 with the nearby perfect squares 9 and 16.",
    reference: ["lesson-1.1", 1],
    steps: [
      ["Locate the square root", "Three squared is nine and four squared is sixteen. Fifteen is between those consecutive squares, so its square root lies between three and four.", "3² = 9 < 15 < 16 = 4²", "3 < √15 < 4"],
      ["Decide whether it is rational", "A square root of a positive integer is rational only if that integer is a perfect square. Fifteen has no square factor above one. The exact value stays the square root of fifteen, and it is irrational.", "15 = 3 · 5", "√15 is irrational"],
      ["Include real and complex", "This is a real square root of a positive number. It is also complex because any real number can have zero i added to its standard form. List irrational, real, and complex.", "√15 = √15 + 0i", "Irrational, real, complex"],
    ],
  },
  34: {
    intro: "Evaluate 45/5 under the square root and keep the minus sign outside.",
    reference: ["lesson-1.1", 1],
    steps: [
      ["Simplify under the bar", "Forty-five divided by five is nine. Keep the leading negative sign outside the root where the question puts it.", "−√(45/5) = −√9"],
      ["Apply the outside minus", "The principal square root of nine is positive three. The minus sign in front gives negative three, a negative integer.", "√9 = 3", "−√9 = −3"],
      ["List the containing sets", "Negative three is an integer. It can be written over one, so it is rational. It is also real and complex. The negative sign places it outside the whole and natural numbers.", "−3 = −3/1 = −3 + 0i", "Integer, rational, real, complex"],
    ],
  },
  35: {
    intro: "Multiply the coefficients and multiply i by i separately.",
    reference: ["lesson-4.6", 2],
    steps: [
      ["Group the factors", "Negative eight times five gives negative forty. The two copies of i multiply to i squared.", "(−8i)(5i) = −40i²"],
      ["Replace i squared", "I squared is negative one. Negative forty times negative one is positive forty, so the simplified result is real.", "−40i² = −40(−1) = 40"],
      ["List the number sets", "Forty is a positive counting number. It belongs to the natural, whole, integer, and rational sets, and also to the real and complex numbers.", "40 = 40/1 = 40 + 0i", "Natural, whole, integer", "Rational, real, complex"],
    ],
  },
  36: {
    intro: "Track the outside √5. It multiplies each term of the difference.",
    reference: ["rational-equations-activity", 3],
    steps: [
      ["Follow the outside factor", "On the left, the square root of five multiplies the whole difference. On the right, that same factor appears twice because it multiplies each inside term.", "√5(8 − √3)", "= √5 · 8 − √5 · √3"],
      ["Keep the subtraction", "The first product is positive and the second is subtracted. Reorder the factors within each product to write the expression in the order shown on the guide.", "8√5 − √3 · √5"],
      ["Name the property", "The change from a factor outside parentheses to two products is the distributive property of multiplication over subtraction.", "a(b − c) = ab − ac", "Distributive property"],
    ],
  },
  37: {
    intro: "Compare the coefficients of 2m³ and −2m³. What happens when you add two and negative two?",
    reference: ["lesson-1.1", 1],
    steps: [
      ["Identify the opposites", "The first coefficient is two. The second is negative two, so the second term is the opposite of the first. The exponent on m stays the same in both terms.", "2m³ and −(2m³)"],
      ["Add the pair", "Adding a term and its opposite cancels the entire term. This gives zero for any value of m.", "2m³ + (−2m³)", "= (2 − 2)m³ = 0"],
      ["Name the property", "A number’s additive inverse is the number you add to it to get zero. Here negative two m cubed is the additive inverse of two m cubed.", "a + (−a) = 0", "Additive inverse property"],
    ],
  },
  38: {
    intro: "Compare the two sides and look at what happens to the order of the factors.",
    reference: ["lesson-4.6", 2],
    steps: [
      ["Find the two factors", "One factor is negative nine. The other is the entire complex number two plus three i. The multiplication dot stays between those same two factors.", "−9 · (2 + 3i)", "(2 + 3i) · (−9)"],
      ["Recognize the swap", "The factor that was written first is now second. Their product stays the same because the order of multiplication can be reversed, including for complex numbers.", "a · b = b · a"],
      ["Name the property", "Commutative means you can switch the order. The operation is multiplication, so use the full name, commutative property of multiplication.", "Commutative property", "of multiplication"],
    ],
  },
  39: {
    intro: "Check that x is nonzero, then compare the numerator and denominator of each fraction.",
    reference: ["lesson-1.1", 1],
    steps: [
      ["Check the denominator", "The second fraction has x in the denominator, so x cannot equal zero. This also means the first fraction is nonzero and has a reciprocal.", "(x/5)(5/x)", "x ≠ 0"],
      ["Multiply or cancel", "One fraction is the reciprocal of the other. The x and five factors cancel between numerator and denominator. The product equals one.", "(x/5)(5/x) = 5x/(5x) = 1"],
      ["Name the property", "A nonzero number times its reciprocal equals one. The property is called the multiplicative inverse property.", "a · (1/a) = 1, a ≠ 0", "Multiplicative inverse property"],
    ],
  },
});
