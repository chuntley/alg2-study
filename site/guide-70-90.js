"use strict";

Object.assign(window.guideLessons, {
  70: {
    intro: "Cover the −2 with your finger. Trace the bar over x − 9. Which parent function has that square-root sign?",
    reference: ["unit-3-guide", 1],
    steps: [
      ["Recognize the parent", "The square-root sign tells us the family. Sketch the parent using the square roots you know. It starts at the origin, passes through one, one and four, two, and continues to the right.", "f(x) = −2√(x − 9)", "Parent: y = √x", "(0, 0), (1, 1), (4, 2)"],
      ["Find where the root begins", "On the parent, the first input under the root is zero. What number can you put in for x to make x minus nine equal zero? Nine. The first point moves from zero, zero to nine, zero. That’s a shift nine units right.", "x − 9 = 0", "x = 9", "Endpoint: (9, 0)"],
      ["Follow the outside factor", "Now uncover the negative two. At x equals ten, the square root is one. Multiplying by two doubles that height. The minus sign places the point below the x-axis. At thirteen, the root is two and the new height is negative four. You can describe the graph as a square root shifted right nine, stretched vertically by two, and reflected across the x-axis.", "f(10) = −2√1 = −2", "f(13) = −2√4 = −4", "(10, −2), (13, −4)"],
    ],
  },
  71: {
    intro: "Circle the little 2 on the parentheses. Write the parent function first, then separate the changes inside the parentheses from the ones outside.",
    reference: ["lesson-3.6", 1],
    steps: [
      ["Identify the family", "The expression in parentheses is squared. Start with the quadratic parent. Its graph is a U with its lowest point at the origin. That point is a convenient place to track the shifts.", "f(x) = (1/3)(x + 7)² − 2", "Parent: y = x²", "Parent vertex: (0, 0)"],
      ["Locate the new vertex", "What input makes the squared part zero? Negative seven plus seven is zero. The squared term contributes nothing there, so the final minus two gives the new height. The vertex moves seven left and two down.", "x + 7 = 0 → x = −7", "f(−7) = (1/3)(0)² − 2 = −2", "Vertex: (−7, −2)"],
      ["See what one third changes", "Move three units right from the vertex and the inside becomes three. Squaring gives nine. One third of nine is three, so the new point is only three units above the vertex. The same happens three units left. The positive factor leaves the U opening upward and compresses it vertically by a factor of one third.", "f(−4) = (1/3)(3)² − 2 = 1", "f(−10) = (1/3)(−3)² − 2 = 1", "Shift left 7 and down 2; vertical compression by 1/3."],
    ],
  },
  72: {
    intro: "Put your pencil on the input that makes x − 5 zero. That gives you the x-coordinate of the first point to plot.",
    reference: ["lesson-3.6", 1],
    steps: [
      ["Place the vertex", "Write the function in vertex form as it appears on the guide. The smallest a square can be is zero. At x equals five, the square is zero, and the height is negative three. Plot that point and lightly mark the vertical line through it for symmetry.", "f(x) = (x − 5)² − 3", "f(5) = 0² − 3 = −3", "Vertex: (5, −3)", "Axis of symmetry: x = 5"],
      ["Build the U", "Choose an x one unit to either side of five. In each case you square either one or negative one, so both heights are negative two. Two units to either side, the square is four and the height is one. Draw a smooth U through the five points with an arrow at each end.", "f(4) = f(6) = 1 − 3 = −2", "f(3) = f(7) = 4 − 3 = 1", "(3, 1), (4, −2), (5, −3), (6, −2), (7, 1)"],
      ["Read the domain and range", "Scan the graph horizontally. It continues left and right forever, so every real x is allowed. For the range, start at the lowest y, negative three, and go up. Include negative three because the vertex is on the curve.", "Domain: (−∞, ∞)", "Range: [−3, ∞)"],
      ["Trace from left to right", "Follow the curve with your finger. You travel downhill until x equals five, then uphill after five. Use x-values for the increasing and decreasing intervals. The arrows on both ends point upward, so the outputs grow without bound in either far direction.", "Decreasing: (−∞, 5)", "Increasing: (5, ∞)", "As x → −∞, f(x) → ∞", "As x → ∞, f(x) → ∞"],
    ],
  },
  73: {
    intro: "Start the V where x + 3 equals zero. Mark that x-value, then evaluate the whole expression to find the vertex height.",
    reference: ["lesson-3.4", 1],
    steps: [
      ["Place the vertex", "The vertical bars mean absolute value. The corner occurs where the inside is zero. Negative three plus three is zero, and the minus one outside puts the corner at a height of negative one. Mark the vertex three units left and one unit down from the origin.", "f(x) = −2|x + 3| − 1", "x + 3 = 0 → x = −3", "f(−3) = −2|0| − 1 = −1", "Vertex: (−3, −1)"],
      ["Draw both arms", "Move one unit either way from the corner. The absolute value becomes one, so the outside factor sends you down two. Two units from the corner, you go down four. Use straight lines through the points on each side, with arrows continuing downward.", "f(−4) = f(−2) = −2(1) − 1 = −3", "f(−5) = f(−1) = −2(2) − 1 = −5", "(−5, −5), (−4, −3), (−3, −1), (−2, −3), (−1, −5)"],
      ["Read the highest point", "Both arms continue sideways forever, which allows every x. The highest y is negative one at the vertex, and every lower y occurs. Include the vertex height when you write the range.", "Domain: (−∞, ∞)", "Range: (−∞, −1]"],
      ["Follow the direction", "Start far left and move toward the vertex. Your pencil climbs until x equals negative three. It descends as you keep moving right. At both far ends the graph is heading toward lower and lower y-values.", "Increasing: (−∞, −3)", "Decreasing: (−3, ∞)", "As x → −∞, f(x) → −∞", "As x → ∞, f(x) → −∞"],
    ],
  },
});

Object.assign(window.guideLessons, {
  74: {
    intro: "Start a small table with x = 1, 2, 3, 4, and 5. Watch where the y-values change from rising to falling or from falling to rising.",
    reference: ["lesson-5.3", 1],
    steps: [
      ["Get some points on the grid", "Copy the cubic carefully, including each minus sign. At x equals one, the four terms add to zero. At two, they add to four. Repeat for three, four, and five. Plot those values in order. Notice that the graph first climbs, then dips, then climbs again.", "f(x) = x³ − 9x² + 24x − 16", "f(1) = 1 − 9 + 24 − 16 = 0", "f(2) = 8 − 36 + 48 − 16 = 4", "(1, 0), (2, 4), (3, 2), (4, 0), (5, 4)"],
      ["Check the turns", "Enter the cubic in Desmos and select each turn to check your sketch. At two, the graph switches from rising to falling. Record the high point as an ordered pair, two, four. At four, it switches from falling to rising. Substitute four to check that height. The curve crosses the axis at one, then touches it and turns upward at four.", "Relative maximum: (2, 4)", "f(4) = 64 − 144 + 96 − 16 = 0", "Relative minimum: (4, 0)"],
      ["Follow the intervals", "Read from left to right. You climb to the peak at x equals two. From two to four, you go downhill. After four, you climb again. For the increasing blank, use the union symbol to join the two stretches. The values two and four mark the turns, so use open parentheses.", "Increasing: (−∞, 2) ∪ (4, ∞)", "Decreasing: (2, 4)"],
      ["Finish the ends and ranges", "The leading term is positive x cubed. Far left the curve runs downward, and far right it runs upward. You can put any real x into this polynomial. The unbroken curve reaches every height as it goes from the lower left to the upper right. Put all real numbers in both blanks.", "As x → −∞, f(x) → −∞", "As x → ∞, f(x) → ∞", "Domain: (−∞, ∞)", "Range: (−∞, ∞)"],
    ],
  },
  75: {
    intro: "Trace the square-root bar. Only x is underneath it. Put zero under that bar to find the first point you can plot.",
    reference: ["lesson-2.1", 1],
    steps: [
      ["Find the endpoint", "We are graphing real square roots, so the smallest input we can use is zero. The square root of zero is zero. Multiply by one half, then add four. Put a closed dot at zero, four because that input is allowed.", "f(x) = (1/2)√x + 4", "f(0) = (1/2)(0) + 4 = 4", "Endpoint: (0, 4)"],
      ["Plot easy square roots", "Choose inputs whose square roots are whole numbers. At one, the root is one, so move half a unit above four. At four, the root is two, giving a height of five. At nine, the height is five and a half. Draw a smooth curve from the endpoint through those points, flattening as it rises to the right.", "f(1) = 4 + 1/2 = 9/2", "f(4) = 4 + 2/2 = 5", "f(9) = 4 + 3/2 = 11/2"],
      ["Read what the graph covers", "Your graph begins on the y-axis and extends right. The smallest x is zero. Its lowest height is four, and the curve rises for its entire domain. Use square brackets for the two included starting values.", "Domain: [0, ∞)", "Range: [4, ∞)", "Increasing throughout [0, ∞)", "Decreasing: none"],
      ["Read the two ends", "Farther to the right, the square root grows without bound, even though it grows slowly. On the left, your pencil stops at the dot. There are no real inputs on this curve going toward negative infinity. For the left-hand blank, say there is no left tail. As you approach zero from the right, the height approaches four.", "As x → ∞, f(x) → ∞", "As x → −∞: outside the domain", "As x → 0⁺, f(x) → 4"],
    ],
  },
  76: {
    intro: "Notice the little 3 on the radical. A cube root accepts negative inputs. Start by finding the x that makes x + 3 zero.",
    reference: ["unit-3-guide", 1],
    steps: [
      ["Locate the center", "The parent cube-root graph passes through the origin. Here, negative three makes the inside zero. The minus six outside puts the corresponding point at negative three, negative six. Write that as the center. The graph continues on both sides and keeps moving downward through it, so there is no endpoint or turning point.", "f(x) = −∛(x + 3) − 6", "x + 3 = 0 → x = −3", "Center: (−3, −6)", "Endpoint or turning point: none"],
      ["Plot points on both sides", "Choose inputs that make the inside negative one, zero, and one. When x is negative four, the cube root is negative one. The minus in front changes that to positive one, then subtracting six gives negative five. At negative two, the root is one, giving negative seven. Draw a decreasing cube-root curve, steep near its center.", "f(−4) = −(−1) − 6 = −5", "f(−2) = −1 − 6 = −7", "(−4, −5), (−3, −6), (−2, −7)", "Farther points: (−11, −4), (5, −8)"],
      ["Describe its direction", "Cube roots exist for every real input and can give every real output. The reflection across the x-axis makes larger inputs produce smaller outputs. Neither the shift left nor the shift down changes that direction.", "Domain: (−∞, ∞)", "Range: (−∞, ∞)", "Increasing: none", "Decreasing: (−∞, ∞)"],
      ["Follow the arrows", "Start at the center and follow the curve toward the right. Its height keeps falling without bound. Return to the center and trace toward the left. This time the height keeps rising. Record the two limits in the order printed on your guide.", "As x → ∞, f(x) → −∞", "As x → −∞, f(x) → ∞"],
    ],
  },
  78: {
    intro: "The guide puts f(x) on the left. Write y for that height on your grid, then circle the line under the greater-than sign.",
    reference: ["lesson-3.2", 2],
    steps: [
      ["Locate the corner", "The guide writes f of x for the vertical coordinate. Write y on your grid. Replace the inequality with an equals sign to find the boundary. The bars give a V with its corner at x equals zero. At zero the absolute value contributes nothing, leaving a height of five. Start your x and y table with zero, five.", "f(x) ≥ −(1/2)|x| + 5", "Boundary: y = −(1/2)|x| + 5", "Vertex: (0, 5)"],
      ["Draw a solid inverted V", "Fill the table on both sides of zero. For x equals two, halve the distance of two and subtract one from five. The height is four. Negative two is equally far from zero, so it gives the same height. Repeat with negative four and four. Plot the pairs and connect them with straight, solid arms. The line under the inequality sign includes the boundary.", "x = 2: y = −(1/2)(2) + 5 = 4", "x = −2, 0, 2   →   y = 4, 5, 4", "x = −4, 4   →   y = 3, 3"],
      ["Test a point above", "At x equals zero the boundary height is five. A point one unit above it has y equals six. Six is greater than or equal to five, so include that point. Try the origin too. Zero is less than five, so leave the origin unshaded.", "(0, 6): 6 ≥ 5 is true", "(0, 0): 0 ≥ 5 is false"],
      ["Shade across the grid", "At every x, start at the arm and shade upward. For example, at x equals four the boundary is only three high, so the point four, four belongs even though it sits lower than the vertex. Repeat this idea across the grid. Both solid arms and the whole region above them are solutions.", "At x = 4: y ≥ −(1/2)(4) + 5 = 3", "(4, 4) is included", "Solid boundary; shade on and above the V."],
    ],
  },
});

Object.assign(window.guideLessons, {
  83: {
    intro: "Put a finger over the final −2 for a moment. What the guide asks you to find first is f(7).",
    reference: ["lesson-2.1", 2],
    steps: [
      ["Put 7 into the rule", "Look at the function named f at the top of the page. Seven is the input. Replace each x in that rule with a seven in parentheses. The subtraction of two is waiting outside the whole function value.", "f(x) = x² + 5x − 14", "f(7) = (7)² + 5(7) − 14"],
      ["Evaluate the output", "Square the seven and multiply five by seven before adding or subtracting. Forty-nine plus thirty-five gives eighty-four. After subtracting fourteen, the output of the function is seventy.", "f(7) = 49 + 35 − 14", "= 84 − 14", "= 70"],
      ["Finish the requested subtraction", "Uncover the minus two on the guide. You now have the value that goes inside the brackets. Replace the entire bracket with seventy and subtract two. Your final answer is a number.", "[f(7)] − 2 = 70 − 2", "= 68"],
    ],
  },
  84: {
    intro: "Read the words “find x.” You already know the output, −23. Write the rule for g so you can work backward to its input.",
    reference: ["lesson-2.1", 2],
    steps: [
      ["Set the output equal to −23", "The function g takes its input and adds one. The guide tells us that the result of doing that was negative twenty-three. Write the expression for g on the left, and the given output on the right.", "g(x) = x + 1", "g(x) = −23", "x + 1 = −23"],
      ["Undo the addition", "What number could you add one to and land on negative twenty-three? Undo the plus one by subtracting one from both sides. On a number line, start at negative twenty-three and take one more step left.", "x + 1 − 1 = −23 − 1", "x = −24"],
      ["Run the input forward", "Check the direction of your work. Put negative twenty-four into the original rule for g and add one. You land on the given output, so negative twenty-four is the input the question requested.", "g(−24) = −24 + 1 = −23", "Answer: x = −24"],
    ],
  },
  85: {
    intro: "Find the row marked (f − g)(x). Write the whole rule for g in parentheses after the subtraction sign.",
    reference: ["unit-5-guide", 6],
    steps: [
      ["Write the two rules", "The minus between the function names tells you to subtract the two outputs at the same input. Write f first. Then subtract the entire expression x plus one, which is the rule for g.", "(f − g)(x) = f(x) − g(x)", "= (x² + 5x − 14) − (x + 1)"],
      ["Distribute the minus", "The subtraction applies to both terms inside the last parentheses. Subtracting x plus one reduces the expression by x and by one. Copy the first polynomial with its signs unchanged.", "(f − g)(x) = x² + 5x − 14 − x − 1"],
      ["Collect and check", "Five x minus one x leaves four x. Negative fourteen minus one gives negative fifteen. Check the constant with x equals zero. The original rules give negative fourteen minus one, just what the simplified expression gives at zero.", "(f − g)(x) = x² + 4x − 15", "f(0) − g(0) = −14 − 1 = −15"],
    ],
  },
  86: {
    intro: "The filled dot between f and h means multiply. Copy both complete rules in parentheses before distributing anything.",
    reference: ["unit-5-guide", 6],
    steps: [
      ["Set up the product", "The input is still x, so the answer will be a polynomial. Put the rule for f in the first parentheses and the rule for h in the second. There are three terms in one factor and two terms in the other, so expect six products before you combine anything.", "(f · h)(x) = f(x)h(x)", "= (x² + 5x − 14)(15 − 2x²)"],
      ["Multiply by 15", "Work one term of h at a time. Multiply fifteen by the squared term, by five x, and by negative fourteen. Write the three resulting terms on a line where you can see all their signs.", "15(x² + 5x − 14)", "= 15x² + 75x − 210"],
      ["Multiply by −2x²", "Now multiply the same three terms by negative two x squared. When powers of x multiply, add their exponents. The last product is positive because both factors have a minus sign.", "−2x²(x² + 5x − 14)", "= −2x⁴ − 10x³ + 28x²"],
      ["Add the two rows", "Collect the terms in descending order of degree. Twenty-eight x squared and fifteen x squared make forty-three x squared. Keep the fourth power, third power, linear term and constant. For a quick check, at zero the original product is negative fourteen times fifteen, which matches your constant.", "(f · h)(x) = −2x⁴ − 10x³ + (28 + 15)x² + 75x − 210", "= −2x⁴ − 10x³ + 43x² + 75x − 210", "f(0)h(0) = (−14)(15) = −210"],
    ],
  },
});

Object.assign(window.guideLessons, {
  87: {
    intro: "Use the fraction problem printed as a second #85. Put g(x) in the numerator and f(x) in the denominator, in the same order as the guide.",
    reference: ["unit-5-guide", 6],
    steps: [
      ["Build the fraction", "The g sits on top of f, so put x plus one on top and the full quadratic underneath. A quotient only gives an output when its denominator is nonzero. Write that condition alongside the original fraction.", "(g/f)(x) = g(x)/f(x)", "= (x + 1)/(x² + 5x − 14)", "x² + 5x − 14 ≠ 0"],
      ["Find the forbidden inputs", "Which two integers multiply to negative fourteen and add to five? Seven and negative two. Factor the denominator, then see which inputs make either factor zero. Negative seven and positive two both need to be excluded.", "x² + 5x − 14 = (x + 7)(x − 2)", "x + 7 = 0 → x = −7", "x − 2 = 0 → x = 2"],
      ["Record the function and its domain", "Compare the numerator factor, x plus one, with each denominator factor. They are different, so the fraction is already reduced. For the domain, split the number line at negative seven and two. Those two points get open parentheses. Join all three allowed intervals. As a check, negative one is allowed. It makes the numerator zero and the denominator stays nonzero.", "(g/f)(x) = (x + 1)/[(x + 7)(x − 2)]", "x ≠ −7 and x ≠ 2", "Domain: (−∞, −7) ∪ (−7, 2) ∪ (2, ∞)", "At x = −1: 0/[6(−3)] = 0"],
    ],
  },
  88: {
    intro: "Point to the function name beside x in h(g(x)). That inner function gets the input first.",
    reference: ["unit-5-guide", 6],
    steps: [
      ["Start with the inside rule", "Look at the symbol between the two letters. A filled dot would tell you to multiply two outputs. This open circle tells you to use the first output as the next input. Write h of g of x. Start inside: g of x is x plus one. Put that whole expression into h.", "(h ∘ g)(x) = h(g(x))", "g(x) = x + 1", "h(g(x)) = h(x + 1)"],
      ["Replace the input to h", "The rule for h says to square its input, multiply by two, and subtract that quantity from fifteen. This time the input is the whole expression x plus one. Put it in parentheses before you square it.", "h(x) = 15 − 2x²", "h(x + 1) = 15 − 2(x + 1)²", "(x + 1)² = x² + 2x + 1"],
      ["Expand and check the order", "Multiply negative two into each term of the square. Combine the constants fifteen and negative two to get thirteen. To check, try an input of zero. The inside rule gives one, and h of one is thirteen, matching the constant in your answer.", "15 − 2(x² + 2x + 1) = 15 − 2x² − 4x − 2", "(h ∘ g)(x) = −2x² − 4x + 13", "g(0) = 1,   h(1) = 15 − 2(1)² = 13"],
    ],
  },
  89: {
    intro: "Copy f(−2) + h(−2). Both functions get the same input. Keep the negative two in parentheses each time you substitute.",
    reference: ["unit-5-guide", 6],
    steps: [
      ["Evaluate f at −2", "The plus between the names means add two outputs. Find the first one with the rule for f. Squaring negative two gives positive four, while multiplying five by negative two gives negative ten. Four minus ten minus fourteen is negative twenty.", "(f + h)(−2) = f(−2) + h(−2)", "f(−2) = (−2)² + 5(−2) − 14", "= 4 − 10 − 14 = −20"],
      ["Evaluate h at the same input", "Go back to the original input, negative two, for h. Square the input first. Its square is four. Two times four gives eight, and fifteen minus eight gives seven.", "h(−2) = 15 − 2(−2)²", "= 15 − 2(4) = 7"],
      ["Add the two outputs", "Bring the two values onto the same line. Starting at negative twenty and adding seven moves you seven units to the right on a number line. You arrive at negative thirteen.", "(f + h)(−2) = −20 + 7", "= −13"],
    ],
  },
  90: {
    intro: "Look at the innermost parentheses in g(f(8)). Write f(8) on your first line and save the g rule for the next line.",
    reference: ["unit-5-guide", 6],
    steps: [
      ["Start where the 8 is", "Trace the parentheses from the eight outward. The eight goes into f. Its answer goes into g. Write just f of eight first, replacing both copies of x with eight. Leave room for the new input to g on the next line.", "g(f(8))", "f(8) = (8)² + 5(8) − 14"],
      ["Find the inside result", "Square eight to get sixty-four and multiply five by eight to get forty. Add those two, then subtract fourteen. Your result, ninety, is now the input waiting inside g.", "f(8) = 64 + 40 − 14", "= 104 − 14 = 90", "g(f(8)) = g(90)"],
      ["Use the outside rule", "The rule for g adds one to its input. Add one to ninety. Follow the chain once more: eight goes into f, ninety comes out, and g turns ninety into ninety-one.", "g(x) = x + 1", "g(90) = 90 + 1 = 91", "g(f(8)) = 91"],
    ],
  },
});
