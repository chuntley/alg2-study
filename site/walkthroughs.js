"use strict";

window.guideLessons = {};

window.walkthroughs = (() => {
  const examples = {};
  function add(ids, title, prompt, meaning, steps, transfer, extra = {}) {
    for (const id of ids) examples[id] = { title, prompt, meaning, steps, transfer, ...extra };
  }

  add([1], "Simplify a square root with a variable", "Simplify √(432x⁹), assuming x ≥ 0.",
    "The bar of the square root covers the entire product 432x⁹. The 9 counts copies of x multiplied together. Simplify means rewrite the same value with fewer factors under the bar. The expression is real for x ≥ 0, since an odd power of a negative x would put a negative number under the square root.", [
      ["Separate a square number", "You do not have to spot 144 immediately. Break 432 into 16 and 27. Then break 27 into 9 and 3. Because 16 and 9 are both squares, their product is a square. That leaves 3 inside.", "432 = 16 · 27 = 16 · 9 · 3", "= 144 · 3"],
      ["Separate an even power", "A square root cuts the exponent of a perfect square in half. Split 9 into 8 + 1, so you can take the square root of x⁸ and leave one x inside.", "x⁹ = x⁸ · x = (x⁴)² · x"],
      ["Pull out the square factors", "Take the square root of 144 and x⁸. The remaining product 3x stays under the radical.", "√(432x⁹) = √(144x⁸ · 3x)", "= 12x⁴ · √(3x)"],
      ["Check by putting the factors back", "Square the outside factor, then multiply by the radicand. You should recover the original expression inside the root.", "(12x⁴)² · 3x = 432x⁹"],
    ], "For the guide question, find a perfect-square factor of 243 and split a²⁵ into a²⁴ · a.");

  add([2], "Multiply two cube roots", "Simplify ∛(−12p⁴) · ∛(18p³).",
    "Both radicals have index 3, so each is a cube root. You can multiply the expressions inside one cube root and then pull out perfect cubes. A negative number can have a real cube root.", [
      ["Combine inside one root", "The indices match. Multiply −12 by 18. The same base p appears in both factors, so add 4 and 3 to get 7.", "∛(−12p⁴) · ∛(18p³) = ∛(−216p⁷)"],
      ["Recognize the cubes", "The cube of −6 is −216. Six copies of p make the cube of p², with one extra p left under the root.", "−216 = (−6)³", "p⁷ = (p²)³ · p"],
      ["Take the cube roots and check", "Pull out −6 and p². Cube their product and multiply by the remaining p to recover the combined radicand.", "∛(−216p⁷) = −6p² · ∛p", "(−6p²)³ · p = −216p⁷"],
    ], "In the guide problem, combine the two radicands first. After multiplying, divide the exponent of p by 3 and use the remainder to see what stays inside.");

  add([3], "Divide fourth roots", "Simplify ⁴√(48a¹¹b⁵) / ⁴√(3a²b), for a,b > 0.",
    "The fraction bar means divide the top by the bottom. Because the roots have the same index and the denominator is defined and nonzero, you can first simplify their quotient under one fourth root.", [
      ["Put the quotient under one root", "Divide 48 by 3. Subtract exponents when dividing powers with the same base, so a has exponent 11 − 2 and b has exponent 5 − 1.", "⁴√((48a¹¹b⁵)/(3a²b)) = ⁴√(16a⁹b⁴)"],
      ["Find the fourth powers", "Take four powers at a time. Eight copies of a form the fourth power of a², leaving one a. Taking the fourth root of b⁴ gives the nonnegative magnitude of b, which equals b here.", "16 = 2⁴", "a⁹ = (a²)⁴ · a", "⁴√(b⁴) = |b| = b"],
      ["Take the principal fourth root", "Pull the perfect fourth powers out as 2, a², and b. The remaining a stays under the fourth root.", "⁴√(16a⁹b⁴) = 2a²b · ⁴√a", "(2a²b)⁴ · a = 16a⁹b⁴"],
    ], "First check which values keep the top radicand at least zero and the bottom radicand strictly above zero. Then divide the coefficients and subtract the exponents inside one fourth root.");

  add([4], "Combine like radicals", "Simplify 2√50 − √8 + 3√27.",
    "This asks you to add or subtract terms with roots. First simplify each root. Then combine coefficients only when the remaining roots match.", [
      ["Reduce each radical", "Find one perfect-square factor under each root.", "√50 = √(25 · 2) = 5√2", "√8 = √(4 · 2) = 2√2", "√27 = √(9 · 3) = 3√3"],
      ["Keep the coefficients and signs", "Replace each square root with its equivalent expression. Keep the outside 2, the subtraction, and the outside 3.", "2(5√2) − 2√2 + 3(3√3)", "= 10√2 − 2√2 + 9√3"],
      ["Combine like terms", "The first two terms share √2, so subtract their coefficients. The third term has √3 and stays separate.", "(10 − 2)√2 + 9√3 = 8√2 + 9√3"],
    ], "Simplify each root on its own line in the guide question. Circle the ones whose remaining radicands match.");

  add([5], "Distribute a radical", "Simplify √3(√3 − 2√6).",
    "A factor written before parentheses multiplies every term inside. After distributing, simplify the products of roots and keep the subtraction sign.", [
      ["Distribute to both terms", "Multiply √3 by the first term and by the full second term. Carry the coefficient 2 along.", "√3(√3 − 2√6) = √3 · √3 − 2(√3 · √6)"],
      ["Multiply inside each pair of roots", "For these positive radicands, √a times √b equals √(ab).", "√3 · √3 = 3", "√3 · √6 = √18 = 3√2"],
      ["Put the terms back together", "Multiply the 2 by the 3 outside the radical. Keep the plain number and the radical term separate.", "3 − 2(3√2) = 3 − 6√2"],
    ], "Draw two arrows from the outside root in the guide expression, one to each term in parentheses.");

  add([6], "Remove a square root from the denominator", "Rationalize 8/√20.",
    "Rationalize the denominator means rewrite the fraction with a rational number on the bottom. Start by simplifying the square root and reducing any shared factors.", [
      ["Simplify and reduce", "Since 20 is 4 times 5, the root is 2√5. Divide the top and bottom by 2.", "8/√20 = 8/(2√5) = 4/√5"],
      ["Multiply by a form of 1", "Multiply the top and bottom by √5. The two matching square roots on the bottom multiply to 5.", "(4/√5) · (√5/√5) = 4√5/5"],
      ["Check against the original fraction", "Multiply the result by the original denominator. If the expressions agree, the product gives the original numerator.", "(4√5/5) · 2√5 = 8"],
    ], "Start with the largest square factor of the guide denominator. Reduce the whole-number factors before clearing the root.");

  add([7], "Rationalize with two terms in the numerator", "Rationalize (√3 − 6√5)/√12.",
    "The square root in the denominator simplifies. Whatever you multiply the bottom by to clear that root also multiplies both terms on top.", [
      ["Simplify the denominator", "Take the square factor 4 out of √12. Keep parentheses around the numerator to show what gets multiplied next.", "√12 = 2√3", "(√3 − 6√5)/(2√3)"],
      ["Multiply the whole numerator and denominator", "Multiply by √3/√3 to preserve the value. The matching roots in the first top term give 3. The second top term gives −6√15. The denominator gives 2 times 3.", "(√3 − 6√5)√3 = 3 − 6√15", "(2√3)√3 = 6"],
      ["Reduce every term by the shared factor", "The numerator coefficients and the denominator all share 3. Divide each by 3.", "(3 − 6√15)/6 = (1 − 2√15)/2"],
    ], "After simplifying the guide denominator, draw an arrow from the multiplying root to each numerator term.");

  add([8], "Use a conjugate to rationalize a denominator", "Rationalize (1 + √2)/(3 − √2).",
    "The denominator contains a subtraction, so multiplying by just the square root does not remove both terms. A conjugate changes the sign between the terms and makes the middle products cancel.", [
      ["Write the conjugate", "For 3 − √2 the conjugate is 3 + √2. Multiply the top and bottom by that same expression.", "(1 + √2)/(3 − √2) · (3 + √2)/(3 + √2)"],
      ["Multiply the denominator", "The products +3√2 and −3√2 cancel. The square of √2 is 2.", "(3 − √2)(3 + √2) = 3² − (√2)² = 7"],
      ["Multiply the numerator", "Distribute both terms. Combine the two terms with √2 and the two plain numbers.", "(1 + √2)(3 + √2) = 3 + √2 + 3√2 + 2", "= 5 + 4√2"],
      ["Write the equivalent fraction", "The bottom is a rational number and there is no common factor of all the terms.", "(5 + 4√2)/7"],
    ], "Change the minus in your denominator to a plus. Write that conjugate over itself before multiplying.");

  add([9, 10], "Read fractional exponents as roots", "Write 96^(1/2) and (−54)^(1/3) in simplest radical form.",
    "Radical form uses a root symbol. Write the fractional exponent m/n in lowest terms first. In a^(m/n), the bottom n tells you which root to take and the top m tells you the power. An odd root can take a negative input.", [
      ["Replace the exponent by a root", "A denominator of 2 means square root. A denominator of 3 means cube root. Both numerators are 1, so there is no additional power to take.", "96^(1/2) = √96", "(−54)^(1/3) = ∛(−54)"],
      ["Pull out a perfect square", "The largest square factor of 96 is 16. Its square root is 4.", "√96 = √(16 · 6) = 4√6"],
      ["Pull out a perfect cube", "Use −27 as the cube factor so the negative sign comes out cleanly.", "∛(−54) = ∛((−27) · 2) = −3∛2"],
    ], "Read the denominator of the exponent in the guide first. Then look for a perfect power with that same index.");

  add([11], "Convert and simplify powers with fourths", "Write x^(7/4)y^(5/4) in simplest radical form, for x,y ≥ 0.",
    "Both exponent denominators are 4, so both roots are fourth roots. The goal is to leave only exponents smaller than 4 under the radical.", [
      ["Split each exponent", "Take 4/4, or one whole power, out of each exponent. The remainders are 3/4 and 1/4.", "7/4 = 1 + 3/4", "5/4 = 1 + 1/4"],
      ["Separate the whole powers", "The outside part is xy. Rewrite the fractional parts as fourth roots.", "x^(7/4)y^(5/4) = xy · ⁴√(x³) · ⁴√y"],
      ["Combine the matching roots", "Both radicands are nonnegative under the assumptions and both indices are 4.", "xy · ⁴√(x³y)"],
    ], "For each variable in your problem, divide the numerator of its exponent by 4. Use the quotient outside and the remainder inside.");

  add([12, 13, 14], "Rewrite a root using a fractional exponent", "Write ∛125, √((uv)⁷), and ⁴√(6r³s⁹) in exponential form. Assume variables are positive.",
    "Exponential form uses a power instead of a root symbol. Parentheses show what the root applies to. If a root covers a product, the exponent must cover the whole product.", [
      ["Use the root index as the denominator", "A cube root has index 3. The base is 125 and the numerator is 1.", "∛125 = 125^(1/3)"],
      ["Keep an existing power", "A square root raises its input to 1/2. Multiply the power 7 by 1/2.", "√((uv)⁷) = ((uv)⁷)^(1/2) = (uv)^(7/2)"],
      ["Group all terms below the radical", "The fourth root covers 6, r³, and s⁹ together. Give the entire product the exponent 1/4.", "⁴√(6r³s⁹) = (6r³s⁹)^(1/4)"],
    ], "Put parentheses around everything under the radical bar before adding the fractional exponent.");

  add([15, 16, 17], "Choose the exponent rule from the operation", "Simplify n^(5/2) · n², k^(13/4)/k^(1/2), and (27^(2/3))^(−1/2). Use n ≥ 0 and k > 0.",
    "Decide whether you are multiplying powers, dividing powers, or raising a power to another power. Each has a different rule. A negative exponent tells you to take a reciprocal.", [
      ["Add when multiplying the same base", "Zero is allowed for n because both factors are defined there. Rewrite 2 as 4/2. Then separate the whole power from the remaining square root.", "n^(5/2) · n² = n^(9/2) = n⁴ · √n"],
      ["Subtract when dividing the same base", "The denominator is the square root of k, so k must be positive. Use fourths for both exponents. The result 11/4 equals 2 + 3/4.", "k^(13/4)/k^(1/2) = k^(13/4 − 2/4) = k^(11/4)", "= k² · ⁴√(k³)"],
      ["Multiply for a power of a power", "Multiply 2/3 by −1/2 to get −1/3. The minus makes a reciprocal, and the cube root of 27 is 3.", "(27^(2/3))^(−1/2) = 27^(−1/3)", "= 1/∛27 = 1/3"],
    ], "Name the operation in your guide expression before touching the fractions. That tells you how to combine the exponents.");

  add([18], "Simplify the square root of a negative number", "Simplify √(−121).",
    "A square of a real number is nonnegative. The imaginary unit i satisfies i² = −1, so √(−a) = i√a for positive a.", [
      ["Write the imaginary unit", "Turn the negative radicand into a positive radicand with a factor of i outside.", "√(−121) = i√121"],
      ["Evaluate the positive root", "Since 11² = 121, the principal square root of 121 is 11. Write the coefficient before i.", "i√121 = 11i"],
      ["Square to check", "Squaring multiplies 11² by i², giving the original radicand. The principal root has a positive imaginary coefficient.", "(11i)² = 121(−1) = −121"],
    ], "Write i times the square root of the positive radicand, then evaluate that positive square root.");

  add([19], "Multiply radicals with one negative radicand", "Simplify 2√(−6) · √10.",
    "Move the negative sign out as i first. The remaining radicals have positive radicands, so you can use the product rule for square roots.", [
      ["Rewrite the negative root", "The coefficient 2 stays. Replace √(−6) with i√6.", "2√(−6) · √10 = 2i√6 · √10"],
      ["Combine the positive roots", "The root product is √60. Four is a perfect-square factor of 60, leaving 15 in the root.", "√6 · √10 = √60 = 2√15"],
      ["Multiply the outside coefficients", "Multiply the original 2 by the new 2 from the radical. Keep i outside the root and leave 15 under it.", "2i(2√15) = 4i√15"],
    ], "Pull out i before combining any radicands. Then look for a perfect square in their positive product.");

  add([20, 21], "Use the repeating powers of i", "Simplify 7i⁶³ and (i³ · √3)² · 2i.",
    "The exponent applies to i just like a power of a variable, but i² equals −1. Because i⁴ = 1, each new group of four factors of i contributes 1. The powers repeat in groups of four.", [
      ["Make pairs of i factors", "Group 62 of the 63 factors into 31 pairs. Each pair gives −1. An odd number of negative factors gives −1, and one unpaired i remains.", "7i⁶³ = 7(i²)³¹i = 7(−1)³¹i = −7i"],
      ["Use the remainder for a big exponent", "63 is 4 × 15 + 3. The first 60 factors of i form 15 groups of four. Each group equals 1, leaving three factors whose product is i³.", "7i⁶³ = 7(i⁴)¹⁵i³ = 7(−i) = −7i"],
      ["Apply an outside square to both factors", "For the second expression, square i³ and √3. Since i⁶ = −1, the squared product is −3.", "(i³ · √3)² · 2i = i⁶ · 3 · 2i = −6i"],
    ], "Group pairs into i² = −1. Two pairs give i⁴ = 1, a shortcut for large powers. If there is an outside exponent, apply it to every factor inside.");

  add([22], "Subtract complex numbers", "Simplify (2 − 5i) − (4 + 3i).",
    "A complex number has a real part and a coefficient of i. The subtraction applies to the entire second number. Real and imaginary parts combine separately.", [
      ["Distribute the minus sign", "Subtract both 4 and 3i. Write the result without parentheses so both sign changes are visible.", "2 − 5i − 4 − 3i"],
      ["Collect like terms", "Group the terms without i and the terms with i.", "(2 − 4) + (−5 − 3)i"],
      ["Write in standard form", "Put the real part first and write the negative imaginary part with a minus sign.", "−2 − 8i"],
    ], "Before doing arithmetic, write the two signed terms that come from the second parentheses.");

  add([23], "Multiply two complex binomials", "Expand (3 + 4i)(2 − i) in standard form.",
    "Each term in the first factor multiplies both terms in the second. Once the products are written, i² becomes −1 and counts as a real number.", [
      ["Write four products", "Multiply 3 by 2 and by −i. Then multiply 4i by 2 and by −i. Keep the minus sign on the last product.", "(3 + 4i)(2 − i) = 6 − 3i + 8i − 4i²"],
      ["Turn the squared i into a real term", "Since i² = −1, the last product becomes positive 4.", "−4i² = −4(−1) = 4"],
      ["Group real and imaginary terms", "Add 6 and 4 for the real part. Add the coefficients −3 and 8 for the coefficient of i.", "(6 + 4) + (−3 + 8)i = 10 + 5i"],
    ], "Multiply each pair of terms in the guide before replacing i² and collecting like terms.");

  add([24], "Square a complex binomial", "Expand (3 − 4i)² in standard form.",
    "A square on parentheses means multiply the binomial by itself. Multiply every pair of terms, including the two middle products, then replace i² with −1.", [
      ["Write both factors", "Writing the second copy makes it harder to forget a product.", "(3 − 4i)(3 − 4i)"],
      ["Distribute every pair", "Multiply 3 by each term, and −4i by each term. Keep i² until the next line.", "9 − 12i − 12i + 16i²"],
      ["Use i² = −1", "The i² term is real: 16 × (−1) is −16. Combine the two real terms and the two imaginary terms.", "9 − 16 − 24i = −7 − 24i"],
    ], "Draw a 2 × 2 multiplication grid if you tend to miss terms. Replace i² before collecting the real terms.");

  add([25], "Clear i from a one-term denominator", "Write 9/(4i) in standard form.",
    "The fraction asks what number times 4i gives 9. A factor of i on top and bottom leaves the fraction’s value unchanged.", [
      ["Multiply by one", "Choose i/i so that the two copies of i in the denominator multiply to i².", "9/(4i) · (i/i) = 9i/(4i²)"],
      ["Use i² = −1", "Replacing i² makes the denominator negative. Move that sign to the numerator.", "9i/(4i²) = 9i/(−4)", "= −(9/4)i"],
      ["Check the sign", "Multiply by the original denominator. The two negative signs cancel.", "[−(9/4)i](4i) = −9i²", "= 9"],
    ], "On #25, multiply 15/(6i) by i/i. What happens to the sign when you replace i²?");

  add([26], "Divide by a pure imaginary number", "Write (4 − 6i)/(2i) in a + bi form.",
    "The final form a + bi has real coefficients. Here the denominator is a single multiple of i, so multiplying by i/i turns it into a real number.", [
      ["Multiply top and bottom by i", "Multiplying by i/i is multiplying by 1. Distribute i through both terms in the numerator.", "(4 − 6i)/(2i) · i/i = (4i − 6i²)/(2i²)"],
      ["Replace each i² by −1", "This makes the denominator −2. In the numerator, −6i² becomes +6.", "(4i − 6i²)/(2i²) = (6 + 4i)/(−2)"],
      ["Divide both terms by the real denominator", "Divide 6 and 4i by −2 separately. Put the real part first.", "−3 − 2i"],
    ], "If the bottom is just a multiple of i, write i/i as your first move and apply it to the whole fraction.");

  add([27], "Divide using a complex conjugate", "Write (2 + 3i)/(1 − 2i) in a + bi form.",
    "The denominator has two parts. Its conjugate keeps the real part and changes the sign of the imaginary part. The product of those conjugates is real.", [
      ["Choose the conjugate", "Use 1 + 2i on the top and bottom. Keep both expressions grouped.", "(2 + 3i)/(1 − 2i) · (1 + 2i)/(1 + 2i)"],
      ["Make the denominator real", "The middle products cancel. The last term is −4i², so it becomes +4.", "(1 − 2i)(1 + 2i) = 1 − 4i² = 5"],
      ["Distribute in the numerator", "Multiply each pair. Replace 6i² with −6 and collect like terms.", "(2 + 3i)(1 + 2i) = 2 + 4i + 3i + 6i²", "= −4 + 7i"],
      ["Separate the two coefficients", "Divide each term by 5 to see a and b.", "−4/5 + (7/5)i"],
    ], "Write the conjugate of your denominator. Multiply the denominator first to check that no i term remains.");

  add([28, 30, 33], "Classify a number after simplifying", "Classify (√36)/4, √7 − √7, and √11.",
    "Name all number sets the simplified value belongs to. A value can fit several sets at once. The nested order is natural, whole, integer, rational, real, then complex. Irrational numbers are real and complex too.", [
      ["Simplify the fraction", "The root covers only 36. Divide 6 by 4. A ratio of integers is rational, and every rational number is real and complex.", "(√36)/4 = 6/4 = 3/2", "Sets: rational, real, complex"],
      ["Simplify before judging the roots", "Two copies of the same value cancel. Zero is whole, and it also belongs to all the larger sets listed here.", "√7 − √7 = 0", "Sets: whole, integer, rational, real, complex"],
      ["Check the remaining radicand", "11 is a positive integer and not a perfect square. Its square root cannot be written as a fraction of integers.", "√11", "Sets: irrational, real, complex"],
    ], "Reduce the entire expression first. For a result that is a whole number, keep moving outward through the larger sets.");

  add([31], "Classify a value inside absolute-value bars", "Simplify |2 − 5²| and name every set it belongs to.",
    "The bars ask for the distance from zero after you evaluate everything inside. The exponent applies to 5.", [
      ["Work inside the bars", "Square first, then subtract. Keep the bars while the inside is still being evaluated.", "|2 − 5²| = |2 − 25|", "= |−23|"],
      ["Find the distance", "From −23 to zero is 23 units.", "|−23| = 23"],
      ["Name all the sets", "Start with the counting numbers and follow the larger sets in order. You can write 23 as a fraction and as a complex number with imaginary part zero.", "23 = 23/1 = 23 + 0i", "Natural, whole, integer, rational, real, complex"],
    ], "On #31, square the 4 while keeping both bars on the page. What value do the bars enclose after subtraction?");

  add([34], "Classify a negative square root", "Simplify −√(32/8) and name every set it belongs to.",
    "The radical bar covers the fraction. The minus sign in front takes the opposite of the principal square root.", [
      ["Simplify the radicand", "Divide inside the root. Keep the leading minus sign outside.", "−√(32/8) = −√4"],
      ["Take the root, then its opposite", "The principal square root of 4 is 2. The leading minus gives its opposite.", "√4 = 2", "−√4 = −2"],
      ["Start at integers and work outward", "A negative integer can be written over 1. It lies in the rational, real and complex sets as well.", "−2 = −2/1 = −2 + 0i", "Integer, rational, real, complex"],
    ], "On #34, simplify 45/5 under the bar. Where will the minus sign go when you write your next line?");

  add([29, 32, 35], "Classify numbers that contain i", "Classify √(−25), 2 + 4i, and (−2i)(3i).",
    "A nonzero i term makes a number nonreal. An expression that contains i can still simplify to a real number, so simplify first.", [
      ["Find a pure imaginary value", "The minus sign is under the radical bar. Write the principal square root as i times the square root of 25. The real part is zero and the coefficient of i is nonzero, so the result is pure imaginary.", "√(−25) = i√25 = 5i", "Sets: pure imaginary, nonreal complex"],
      ["Read both parts", "The real part is 2 and the imaginary coefficient is 4. The value 2 + 4i is nonreal complex.", "2 + 4i → nonreal complex"],
      ["Multiply before classifying", "The coefficient product is −6 and i² is −1. Once those are multiplied, the result is a positive integer.", "(−2i)(3i) = −6i² = 6", "Sets: natural, whole, integer, rational, real, complex"],
    ], "Look at the final simplified number. If i has disappeared, classify the real value that remains.");

  add([36, 37, 38, 39], "Identify the property from what changed", "Name the property in 3(a − b) = 3a − 3b, p · q = q · p, 7 + (−7) = 0, and (2/5)(5/2) = 1.",
    "A property is the rule that explains why two sides are equal. Compare the sides and name the specific change: spreading a factor, swapping order, adding an opposite, or multiplying by a reciprocal.", [
      ["Look for a factor spreading into parentheses", "The 3 becomes a factor on both a and b. This is the distributive property.", "3(a − b) = 3a − 3b"],
      ["Look for a swap in order", "The factors are the same and only their order changes. This is the commutative property of multiplication.", "p · q = q · p"],
      ["Distinguish the two inverses", "An opposite adds to zero. A nonzero number times its reciprocal equals one.", "7 + (−7) = 0   → additive inverse", "(2/5)(5/2) = 1   → multiplicative inverse"],
    ], "Say out loud what changed between the two sides of your equation before choosing a property name.");

  add([40], "Factor a difference of squares", "Factor 18x² − 50y² completely.",
    "Factoring rewrites a sum or difference as a product. Start with the greatest common factor. After that, look for one square minus another square.", [
      ["Take out the common factor", "Both coefficients share 2, with no common variable across the terms.", "18x² − 50y² = 2(9x² − 25y²)"],
      ["Name the squares", "The expressions being squared are 3x and 5y.", "9x² − 25y² = (3x)² − (5y)²"],
      ["Write the two factors", "The pattern A² − B² = (A − B)(A + B) gives opposite middle terms when multiplied.", "2(3x − 5y)(3x + 5y)"],
    ], "Take out the common factor in the guide first. Then identify A and B from their squares.");

  add([41, 43], "Factor a sum of cubes", "Factor z³ + 125 and 3ab⁵ + 81ab² completely.",
    "The goal is to express each polynomial as a product. Look for a shared factor before applying the pattern for adding two cubes.", [
      ["Find any greatest common factor", "There is nothing to take out of the first expression. Both terms in the second share 3, a, and two powers of b, so divide each term by 3ab².", "z³ + 125", "3ab⁵ + 81ab² = 3ab²(b³ + 27)"],
      ["Identify the cube bases", "Use 5³ for 125 and 3³ for 27. The sum pattern uses plus in the first factor and minus in the middle of the quadratic.", "z³ + 5³ and b³ + 3³", "A³ + B³ = (A + B)(A² − AB + B²)"],
      ["Substitute and keep every factor", "Use z and 5 in the first pattern, then b and 3 in the second. Keep the 3ab² from the first step.", "(z + 5)(z² − 5z + 25)", "3ab²(b + 3)(b² − 3b + 9)"],
    ], "Check for shared factors first, then rewrite the two remaining terms as cubes.");

  add([42], "Take out a common factor before factoring cubes", "Factor 40t⁴ − 5t completely.",
    "The difference-of-cubes pattern applies after taking out the greatest common factor. Take every shared number and variable factor out first.", [
      ["Take out the greatest common factor", "Both terms are divisible by 5t. Dividing the first term leaves 8t³, and dividing the second leaves 1.", "40t⁴ − 5t = 5t(8t³ − 1)"],
      ["Name both cube bases", "Eight and t³ are both cubes, so the first base is 2t. The second base is 1. Square the full 2t to get 4t².", "8t³ − 1 = (2t)³ − 1³", "A³ − B³ = (A − B)(A² + AB + B²)"],
      ["Substitute both bases", "Use 2t and 1 in the pattern and keep the 5t. Multiplying the two inside factors gives back 8t³ − 1.", "5t(2t − 1)(4t² + 2t + 1)"],
    ], "After taking out the common factor, ask what base cubed gives each inside term. Include any coefficient in that base.");

  add([44], "Spot a perfect-square trinomial", "Factor 6x³ − 24x² + 24x completely.",
    "A trinomial has three terms. After taking out a common factor, see whether the remaining trinomial is the square of a binomial.", [
      ["Divide out the greatest common factor", "Every term contains 6x. Divide each term by 6x to get the inside coefficients.", "6x³ − 24x² + 24x = 6x(x² − 4x + 4)"],
      ["Check the pattern", "The first and last terms are x² and 2². The middle term is −2(x)(2), so the signs fit (x − 2)².", "x² − 4x + 4 = x² − 2(x)(2) + 2²"],
      ["Keep every factor", "Write the whole expression, including the part factored out first.", "6x(x − 2)²"],
    ], "After taking out the common factor, check whether the middle term is twice the product of the square roots, with the right sign.");

  add([45], "Treat x² as one quantity", "Factor x⁴ − 10x² + 24 over the integers.",
    "Even though you see x⁴, this has the shape of an ordinary quadratic in x². Substitute one letter for x², factor, then switch back and keep looking for factors.", [
      ["Make the substitution", "If u = x², then x⁴ = u². Keep the coefficients the same.", "x⁴ − 10x² + 24 → u² − 10u + 24"],
      ["Factor the quadratic", "Look for two numbers that multiply to 24 and add to −10. Use −4 and −6.", "u² − 10u + 24 = (u − 4)(u − 6)"],
      ["Return to x", "Replace each u by x². Four is a perfect square, so x² − 4 gives another pair of factors.", "(x² − 4)(x² − 6)"],
      ["Finish factoring over the integers", "Use the plus and minus pair for x² − 4. Six is not a perfect square, so keep x² − 6 as a quadratic factor over the integers.", "(x − 2)(x + 2)(x² − 6)"],
    ], "Write u = x². After substituting back, inspect each factor for one more pattern.");

  add([46], "Factor a trinomial by splitting the middle term", "Factor 12x³ + 14x² − 6x completely.",
    "Start by taking out the factor shared by all terms. For the trinomial that remains, the leading coefficient is not 1, so splitting the middle term helps you group it.", [
      ["Remove the common factor", "Each term contains 2x. Divide each coefficient by 2 and remove one power of x from each term.", "12x³ + 14x² − 6x = 2x(6x² + 7x − 3)"],
      ["Find the two middle coefficients", "Multiply 6 and −3 to get −18. Look for two numbers that multiply to −18 and add to 7: 9 and −2.", "6x² + 7x − 3 = 6x² + 9x − 2x − 3"],
      ["Group and factor", "Take out 3x in the first group and −1 in the second. The same binomial appears twice.", "3x(2x + 3) − 1(2x + 3)"],
      ["Finish the product", "Factor out the repeated binomial and keep the original 2x.", "2x(3x − 1)(2x + 3)"],
    ], "After taking out the common coefficient and variable, label a, b, and c. Look for a pair with product ac and sum b.");

  add([47], "Factor a four-term polynomial by grouping", "Factor 4x³ − 20x² − x + 5 completely.",
    "Grouping means putting the first two terms together and the last two together. If both groups can produce the same factor, that factor can come out of the whole expression.", [
      ["Form two groups", "Keep each original sign with its term.", "(4x³ − 20x²) + (−x + 5)"],
      ["Make the group factors match", "The first group has common factor 4x². From the second group take out −1, so it also contains x − 5.", "4x²(x − 5) − 1(x − 5)"],
      ["Pull out the repeated binomial", "Combine the factors that were multiplying x − 5. The leftover 4x² − 1 is a difference of squares.", "(x − 5)(4x² − 1)", "= (x − 5)(2x − 1)(2x + 1)"],
    ], "In the second group, try factoring out a negative if the binomial appears with the opposite signs.");

  add([48], "Divide a cubic by long division", "Divide x³ + 5x² + 2x − 7 by x + 2.",
    "Write the divisor outside the bracket and keep a column for each power inside. Each subtraction removes the highest power that is still left.", [
      ["Start with the leading terms", "Divide x³ by x to get x². Write x² above the squared column. Multiply it by both terms of the divisor, then subtract that product. Bring down +2x.", "x²(x + 2) = x³ + 2x²", "(x³ + 5x²) − (x³ + 2x²) = 3x²"],
      ["Repeat in the next column", "Divide 3x² by x to get +3x in the quotient. Subtract its entire product. Bring down −7 beside the remaining −4x.", "3x(x + 2) = 3x² + 6x", "(3x² + 2x) − (3x² + 6x) = −4x"],
      ["Find the remainder", "Divide −4x by x to get −4. Subtracting its product changes both signs. The remainder is 1 and its degree is smaller than the divisor’s.", "−4(x + 2) = −4x − 8", "(−4x − 7) − (−4x − 8) = 1"],
      ["Write and check your result", "Write the remainder over the divisor. Multiply the polynomial quotient by the divisor and add the remainder to recover the original cubic.", "x² + 3x − 4 + 1/(x + 2)", "(x + 2)(x² + 3x − 4) + 1 = x³ + 5x² + 2x − 7"],
    ], "In the guide question, line up like powers and put parentheses around each product before subtracting it.");

  add([49], "Keep the missing term in synthetic division", "Divide 2x⁴ − 5x² + x − 7 by x − 2. Give the quotient and remainder.",
    "The missing power still needs a place in the coefficient row. A zero shows that the input has no x³ term. Leaving it out shifts every column to the wrong power.", [
      ["Write every coefficient", "The dividend starts at degree 4, so write five entries from x⁴ down to the constant. Use 2 because x − 2 is zero at x = 2.", "c = 2", "Coefficients: 2, 0, −5, 1, −7"],
      ["Multiply and add across the row", "Bring down 2. Multiply it by c and add in the next column to get 4. Then repeat from each new value.", "0 + 2·2 = 4", "−5 + 2·4 = 3", "1 + 2·3 = 7", "−7 + 2·7 = 7"],
      ["Read the result by degree", "Dividing a fourth-degree polynomial by a linear factor gives a third-degree quotient. The last 7 is the remainder.", "Quotient: 2x³ + 4x² + 3x + 7", "Remainder: 7"],
      ["Check the result by rebuilding", "Multiply the divisor and quotient, then add the remainder. You get the original dividend.", "(x − 2)(2x³ + 4x² + 3x + 7) + 7", "= 2x⁴ − 5x² + x − 7"],
    ], "Before calculating, write the guide coefficient row and point to which entry represents x³.");

  add([50], "Find both values that give the same distance", "Solve and check |4x + 3| = 5.",
    "The bars tell you the distance of the entire expression inside them from zero. Solving means finding every value of the letter that gives the stated distance. To check a value, put it back in the original equation.", [
      ["Read the distance", "Start at zero on a number line. You can move five units right to 5, or five units left to −5. Either one has absolute value 5.", "|5| = 5", "|−5| = 5"],
      ["Write both possible inside values", "Copy the expression from between the bars into each equation. In one case it equals 5. In the other it equals −5.", "4x + 3 = 5   or   4x + 3 = −5"],
      ["Solve the first case", "Subtract 3 from both sides to leave 4x alone. Then divide both sides by 4.", "4x = 5 − 3 = 2", "x = 2/4 = 1/2"],
      ["Solve the second case", "Use the same moves on the equation that starts at −5. Subtracting 3 takes you three units farther left.", "4x = −5 − 3 = −8", "x = −8/4 = −2"],
      ["Check each value", "Substitute into the original expression, multiply, then add. Apply the bars last. Both results have the required distance of 5.", "|4(1/2) + 3| = |2 + 3| = 5", "|4(−2) + 3| = |−8 + 3| = |−5| = 5"],
    ], "On question 50, use 9 as the distance. Copy 4m + 5 twice and write the two possible inside values.", {
      original: {
        title: "Read the written solution for question 50",
        guidance: [
          "Cover 4m + 5 with your finger and read what remains as “the absolute value of something is nine.” Think of a point nine units left of zero and another nine units right.",
          "Uncover 4m + 5. That whole expression can equal either point. Write it on the left in each case, then undo the addition before dividing.",
          "For a fraction like −7/2, multiply by 4 first. Four halves make two, so 4 times −7/2 is −14. Keep the bars until you finish the addition.",
        ],
        reference: { source: "lesson-1.4", page: 1, label: "Class reference · 1.4 Absolute Value Equations, p. 1, #1 and #3" },
        steps: [
          ["Read the bars", "The bars surround 4m + 5, so 9 is the distance of that whole expression from zero. There are two points at that distance, one on each side of zero.", "|9| = 9", "|−9| = 9"],
          ["Write two equations", "Use the unchanged inside expression in both equations. One equation allows it to land at 9 and the other allows it to land at −9.", "4m + 5 = 9   or   4m + 5 = −9"],
          ["Find m when the inside is 9", "Subtract 5 from both sides. Once 4m is alone, divide by 4.", "4m = 9 − 5 = 4", "m = 4/4 = 1"],
          ["Find m when the inside is −9", "Subtract 5 from −9 to get −14. Divide by 4 and reduce the fraction by 2.", "4m = −9 − 5 = −14", "m = −14/4 = −7/2"],
          ["Check both in the original bars", "The first value makes the inside 9. The second makes it −9. Taking each absolute value gives 9, so both values solve the equation.", "|4(1) + 5| = |4 + 5| = |9| = 9", "|4(−7/2) + 5| = |−14 + 5| = |−9| = 9", "m = 1   or   m = −7/2"],
        ],
      },
    });

  add([51], "Solve an absolute-value equation", "Solve and check −3|2x − 1| + 4 = −11.",
    "The vertical bars mean distance from zero. When that distance is positive, the inside expression can equal the positive distance or its negative. First isolate the bars.", [
      ["Get the bars alone", "Subtract 4 from both sides, then divide both sides by −3.", "−3|2x − 1| = −15", "|2x − 1| = 5"],
      ["Write the two inside equations", "Both +5 and −5 have absolute value 5.", "2x − 1 = 5         or         2x − 1 = −5"],
      ["Solve both", "Add 1 to each side of each equation and divide by 2.", "2x = 6 → x = 3", "2x = −4 → x = −2"],
      ["Check in the original", "At 3 the bars contain 5, and at −2 they contain −5. Evaluate the entire left side for each input.", "x = 3: −3|2(3) − 1| + 4 = −3|5| + 4 = −11", "x = −2: −3|2(−2) − 1| + 4 = −3|−5| + 4 = −11", "Solutions: x = −2 or x = 3"],
    ], "Get the absolute-value expression by itself. Then write both possible values of the inside.");

  add([52], "Solve an absolute-value inequality that stays between", "Solve |x + 4| ≤ 6. Graph the answer and write interval notation.",
    "Read the inequality as distance at most 6. That means within a span, including both endpoints. Your answer needs a number-line graph and interval notation.", [
      ["Turn the distance into two bounds", "The inside value must be between −6 and 6. Use ≤ on both sides because equality is allowed.", "−6 ≤ x + 4 ≤ 6"],
      ["Isolate x in the middle", "Subtract 4 from all three parts together.", "−6 − 4 ≤ x ≤ 6 − 4", "−10 ≤ x ≤ 2"],
      ["Transfer to the number line", "Put filled dots at −10 and 2. Shade between them. Square brackets include the endpoints.", "[−10, 2]"],
    ], "Treat the guide problem as a distance from the center. The included endpoints will have closed dots and square brackets.");

  add([53], "Solve an absolute-value inequality with a negative multiplier", "Solve −4|3x + 2| < −16. Graph the answer and write interval notation.",
    "You are looking for every input that makes the inequality true. A negative number outside the bars can change which side of the endpoints to shade. Isolate the bars before deciding.", [
      ["Divide and reverse the sign", "Dividing both sides by −4 reverses their order. The absolute value is now greater than 4.", "−4|3x + 2| < −16", "|3x + 2| > 4"],
      ["Split into two outside regions", "A distance greater than 4 means the inside value is to the left of −4 or to the right of 4.", "3x + 2 < −4       or       3x + 2 > 4"],
      ["Solve each piece", "Subtract 2, then divide by positive 3. This time the inequality signs stay in the same direction.", "3x < −6 → x < −2", "3x > 2 → x > 2/3"],
      ["Graph and write the union", "The endpoints are open because the inequalities are strict. Shade left of −2 and right of 2/3. The union symbol joins the two rays.", "(−∞, −2) ∪ (2/3, ∞)"],
    ], "In the guide problem, divide by the negative number and rewrite the inequality before deciding whether the solution goes inside or outside.");

  add([54, 55], "Use the discriminant to classify the roots", "Find the discriminant of x² + 2x + 5 = 0 and 3x² − 12 = 0. Describe the roots.",
    "The discriminant is the expression under the square root in the quadratic formula. This question asks for its value and the kind of roots it predicts. You can classify the roots without finding the roots themselves.", [
      ["Identify a, b, and c", "Use standard form ax² + bx + c = 0. A missing x term has coefficient zero.", "x² + 2x + 5 = 0 → a = 1, b = 2, c = 5", "3x² − 12 = 0 → a = 3, b = 0, c = −12"],
      ["Calculate b² − 4ac", "Substitute signed values. Use parentheses around negative coefficients so their signs are easy to see.", "2² − 4(1)(5) = 4 − 20 = −16", "0² − 4(3)(−12) = 144"],
      ["Classify the results", "Both quadratics have integer coefficients. A negative discriminant gives two nonreal complex roots. A positive perfect-square discriminant gives two distinct rational roots, while a positive nonsquare gives two distinct irrational roots. Zero gives one repeated rational root.", "−16 → two nonreal complex roots", "144 = 12² → two rational roots"],
    ], "Write a, b and c explicitly and keep their signs. Decide the root type only after computing the discriminant.");

  add([56], "Classify roots with a positive nonsquare discriminant", "Find the discriminant of −2x² + 3x + 4 = 0 and describe the roots.",
    "The discriminant b² − 4ac tells whether the roots are real. For a quadratic with integer coefficients, it also tells whether two real roots are rational or irrational.", [
      ["Read the signed coefficients", "The negative sign is part of the leading coefficient. Write each coefficient with its sign before substituting.", "a = −2, b = 3, c = 4"],
      ["Substitute and track the minus signs", "The product 4ac is −32. Subtracting that negative number adds 32 to b².", "b² − 4ac = 3² − 4(−2)(4)", "= 9 + 32 = 41"],
      ["Use the sign and then check the square", "A positive discriminant gives two distinct real roots. Forty-one is between 6² and 7², so its square root is irrational.", "36 < 41 < 49", "Two distinct real irrational roots."],
    ], "Carry the sign of a into the discriminant. If the result is positive, check whether it is a perfect square before classifying.");

  add([57], "Solve by isolating a square", "Solve 3x² − 12 = 42. Give exact answers.",
    "Solve means find every x that makes the equation true. When there is an x² term and no x term, isolate the square, then account for both signs.", [
      ["Isolate the squared term", "Add 12 to both sides and divide both sides by 3.", "3x² = 54", "x² = 18"],
      ["Take both possible square roots", "A positive number and its negative have the same square. Write ± so you keep both solutions.", "x = ±√18"],
      ["Simplify the radical and check", "18 = 9·2, and √9 = 3. Both signs give x² = 18, which restores the original equation.", "x = ±3√2", "3(18) − 12 = 42"],
    ], "Isolate x² completely before square-rooting, then keep both signs.");

  add([58], "Complete the square", "Solve x² − 10x + 29 = 0.",
    "Completing the square creates a binomial squared, which you can solve by taking roots. If the coefficient on x² is not 1, divide all terms by that coefficient first. Give exact roots, including i if the square equals a negative.", [
      ["Move the constant", "Leave the x² and x terms together with a leading coefficient of 1.", "x² − 10x = −29"],
      ["Find the term that completes the square", "Half of −10 is −5. Its square is 25. Add 25 to both sides to preserve equality.", "x² − 10x + 25 = −29 + 25"],
      ["Write the binomial square", "The left side equals (x − 5)². The right side is −4, a signal for complex roots.", "(x − 5)² = −4"],
      ["Take both roots and isolate x", "The principal square root of −4 is 2i. A square equation permits both signs.", "x − 5 = ±2i", "x = 5 ± 2i"],
    ], "Check that the leading coefficient is 1. Then write half the x coefficient and square it before adding it to both sides.");

  add([59], "Divide first to complete the square", "Solve 4x² − 16x = 5. Give exact answers.",
    "Completing the square uses a leading coefficient of 1. Divide every term and both sides by the leading coefficient before taking half of the new x coefficient.", [
      ["Divide every term by 4", "The right side also gets divided by 4. Keep the fraction exact.", "4x² − 16x = 5", "x² − 4x = 5/4"],
      ["Complete the square", "Half of −4 is −2. Its square is 4, so add 4 on both sides. On the right, write 4 as 16/4 to combine.", "x² − 4x + 4 = 5/4 + 16/4", "(x − 2)² = 21/4"],
      ["Use both square roots", "The square root of 21/4 is √21/2. Include the positive and negative possibilities, then add 2.", "x − 2 = ±√21/2", "x = 2 ± √21/2"],
    ], "Divide both sides of the guide equation by the coefficient on x² before finding the number that completes the square.");

  add([60], "Move terms, then factor the quadratic", "Solve 3x² − 12x − 15 = x − 5.",
    "Gather all the terms on one side so the other side is zero. Look for a way to factor the resulting quadratic, then find the input that makes each factor zero.", [
      ["Move the full right-hand side", "Subtract x and add 5 to both sides. Combine the x terms and the constants separately.", "3x² − 12x − 15 − x + 5 = 0", "3x² − 13x − 10 = 0"],
      ["Split the middle term", "Multiply a by c to get 3 times −10, or −30. The numbers −15 and 2 multiply to −30 and add to −13, so use those to split −13x.", "3x² − 15x + 2x − 10 = 0"],
      ["Group and factor", "Take 3x out of the first group and 2 out of the second. Both groups have the same x − 5 factor.", "3x(x − 5) + 2(x − 5) = 0", "(3x + 2)(x − 5) = 0"],
      ["Use the zero-product rule", "If two factors multiply to zero, one of them must be zero. Solve each factor equation separately.", "3x + 2 = 0 → x = −2/3", "x − 5 = 0 → x = 5"],
    ], "Move the guide terms to one side first. Then find a pair of numbers with product ac and sum b.");

  add([61], "Build a quadratic from its roots", "Write a monic quadratic with roots 4 and −5 in factored and standard forms.",
    "A root is an input that makes the output zero. The question gives the roots and asks you to build an equation. Factored form shows the zeros directly. Standard form expands the product.", [
      ["Make one factor for each root", "For a root r, use x − r. Subtracting a negative root gives a plus sign.", "4 → x − 4", "−5 → x + 5"],
      ["Multiply the factors to write the equation", "Monic means leading coefficient 1, so multiply just those factors.", "y = (x − 4)(x + 5)"],
      ["Expand to standard form", "Distribute both factors and combine the x terms. Check by asking whether either factor is zero at each root.", "y = x² + 5x − 4x − 20", "= x² + x − 20"],
    ], "For each given root, write x minus that root, including any negative sign.");

  add([62], "Solve a difference-of-cubes equation", "Solve x³ − 8 = 0, including nonreal roots.",
    "Solving a polynomial means finding every input that makes it zero. Factoring gives smaller equations. A quadratic factor with no real roots can still give complex solutions.", [
      ["Factor the difference of cubes", "Write 8 as 2³. In the pattern (a − b)(a² + ab + b²), use x for a and 2 for b.", "x³ − 8 = x³ − 2³", "= (x − 2)(x² + 2x + 4)"],
      ["Set both factors equal to zero", "Either factor can make the product zero. The linear factor gives one root, and the quadratic is a second equation to solve.", "x − 2 = 0 → x = 2", "x² + 2x + 4 = 0"],
      ["Apply the quadratic formula", "Here a = 1, b = 2, and c = 4. The negative discriminant gives two nonreal roots. Simplify √(−12) to 2i√3 before dividing by 2.", "b² − 4ac = 2² − 4(1)(4) = −12", "x = (−2 ± √(−12))/2 = (−2 ± 2i√3)/2", "x = −1 ± i√3"],
      ["List all three roots", "Use both signs for the quadratic factor and include the root from the linear factor.", "2, −1 + i√3, −1 − i√3"],
    ], "Start by recognizing the two cubes. Solve one equation for the linear factor and another for the quadratic factor.", {
      original: {
        title: "Read the written solution for question 62",
        guidance: [
          "For a³ − b³, use (a − b)(a² + ab + b²). The minus stays in the first factor, and all three terms in the quadratic are added.",
          "Set each factor equal to zero in its own equation. Taking the real cube root can give you one solution, so finish solving the quadratic factor to find the other two.",
          "For the quadratic formula, write down a, b, and c before you substitute. If b² − 4ac is negative, pull out i and keep both the plus and minus cases.",
        ],
        reference: { source: "lesson-5.5", page: 1, label: "Class reference · 5.5 Solving Polynomial Equations, p. 1, #4–5" },
        patternReference: { source: "factoring-brochure", page: 4, label: "Class factoring brochure · p. 4, example 1 (x³ − 27)" },
        steps: [
          ["Find the cubes", "Write 27 as 3³ so you can identify the two bases. In the difference-of-cubes pattern, they play the roles of a and b.", "x³ − 27 = x³ − 3³", "a³ − b³ = (a − b)(a² + ab + b²)"],
          ["Split the product", "Use x and 3 in the pattern. A product equals zero when at least one factor equals zero, so solve each factor in its own equation.", "(x − 3)(x² + 3x + 9) = 0", "x − 3 = 0 → x = 3", "x² + 3x + 9 = 0"],
          ["Solve the quadratic", "Put a = 1, b = 3, and c = 9 into the quadratic formula. The negative discriminant gives an imaginary part. Since 27 = 9 × 3, the principal square root of −27 is 3i√3.", "b² − 4ac = 3² − 4(1)(9) = 9 − 36 = −27", "x = (−3 ± √(−27))/2", "x = (−3 ± 3i√3)/2"],
          ["List all three roots", "The first factor gives the real root. The plus and minus signs give one conjugate pair from the quadratic factor.", "x = 3", "x = (−3 + 3i√3)/2", "x = (−3 − 3i√3)/2"],
        ],
      },
    });

  add([63], "Find every root of a cubic by grouping", "Solve 3x³ − 4x² + 12x − 16 = 0, including nonreal roots.",
    "The four terms make two groups. If each group has the same binomial factor, take it out so you can solve two smaller equations.", [
      ["Find the repeated binomial", "Take x² out of the first pair and 4 out of the second pair. Both groups have a factor of 3x − 4 left.", "x²(3x − 4) + 4(3x − 4) = 0", "(3x − 4)(x² + 4) = 0"],
      ["Set the linear factor to zero", "A product is zero when at least one factor is zero. Find the real root from the first factor.", "3x − 4 = 0 → x = 4/3"],
      ["Set the quadratic factor to zero", "Subtract 4 to isolate the square. Both signs of 2i square to −4.", "x² + 4 = 0 → x² = −4", "x = ±2i"],
      ["List and check all three roots", "At 4/3 the linear factor is zero. At either complex root the quadratic factor is zero, so the full product is zero in every case.", "x = 4/3, 2i, −2i"],
    ], "Write one small equation for every factor. Even if you find a real root quickly, check what the remaining quadratic contributes.");

  add([64], "Read zeros and multiplicities from factors", "Describe the zeros, multiplicities and graph behavior of −x(x − 4)²(2x + 1)³.",
    "A zero is an x-value where the graph meets the x-axis. Multiplicity tells how many times the factor occurs. The parity of that count tells whether the graph crosses or turns back.", [
      ["Find the x-value for every factor", "Set each distinct factor to zero. For 2x + 1, subtract 1 and then divide by 2. The outside constant −1 cannot be zero.", "x = 0", "x − 4 = 0 → x = 4", "2x + 1 = 0 → x = −1/2"],
      ["Read each multiplicity", "The exponent on the entire factor gives this count. An unwritten exponent is 1.", "0 has multiplicity 1", "4 has multiplicity 2", "−1/2 has multiplicity 3"],
      ["Connect the counts to the graph", "Odd multiplicities cross the axis. An odd multiplicity above 1 produces a flatter crossing. Even multiplicities touch and turn.", "0: crosses", "4: touches and turns", "−1/2: crosses and flattens"],
    ], "Make three columns: zero, exponent, and behavior. Fill in one row per distinct factor.");

  add([65], "Use multiplicities to build a polynomial", "Write a monic polynomial in standard form with zeros −2 of multiplicity 2 and 5 of multiplicity 1.",
    "The roots tell you what each factor is. Multiplicity tells you the exponent on that factor. Standard form means multiplying everything out and listing powers from highest to lowest.", [
      ["Translate roots to factors", "Subtract each root from x. Use the multiplicity as the exponent.", "−2 → (x + 2)²", "5 → (x − 5)"],
      ["Write the product", "Use leading coefficient 1 for a monic polynomial. Expand the square first.", "(x + 2)²(x − 5) = (x² + 4x + 4)(x − 5)"],
      ["Distribute and combine", "Multiply the full first factor by x and again by −5. Combine like powers.", "x³ + 4x² + 4x − 5x² − 20x − 20", "= x³ − x² − 16x − 20"],
    ], "Build the factors first. Leave the repeated one with its exponent until you begin expanding.");

  add([66, 67], "Undo a root with the matching power", "Solve and check √(3x + 1) − 2 = 5 and ∛(5x − 3) = −2.",
    "A radical equation has a variable under a root. Get the root by itself and use its index to choose the power that undoes it. Check each candidate in the original.", [
      ["Isolate the square root", "The −2 is outside the root, so add 2 first. The cube root in the second equation is already by itself.", "√(3x + 1) = 7", "∛(5x − 3) = −2"],
      ["Undo each root", "Square both sides of the first equation. Cube both sides of the second. Cubing preserves the negative sign.", "3x + 1 = 49 → 3x = 48 → x = 16", "5x − 3 = −8 → 5x = −5 → x = −1"],
      ["Check in the originals", "Substitute each candidate into its original equation. Both sides must have exactly the same value.", "√(3·16 + 1) − 2 = √49 − 2 = 5", "∛(5(−1) − 3) = ∛(−8) = −2"],
    ], "Identify the root index and move only terms outside the radical before raising both sides to a power.");

  add([68], "Solve when both sides are square roots", "Solve and check √(5 − 2m) = √(m + 2).",
    "Both sides are principal square roots. When their values are equal, their radicands are equal. A candidate has to keep both original radicands nonnegative.", [
      ["Check what must be defined", "A real square root requires a nonnegative radicand. Here m must satisfy both conditions.", "5 − 2m ≥ 0 → m ≤ 5/2", "m + 2 ≥ 0 → m ≥ −2"],
      ["Equate the radicands", "Both square roots are already isolated, so squaring gives a simpler equation.", "5 − 2m = m + 2", "3 = 3m → m = 1"],
      ["Check both sides at the candidate", "1 is in the allowed interval. Both sides give exactly √3, so it solves the original.", "√(5 − 2·1) = √3", "√(1 + 2) = √3"],
    ], "Write down each radicand on its own side. After solving, check both of them in the unsquared equation.");

  add([69], "Check for an extraneous solution", "Solve and check √(12 − a) = a.",
    "The principal square root on the left cannot be negative, so any solution must have a ≥ 0. Squaring can make a negative right side appear to work, so treat every result as a candidate until you check it.", [
      ["Write the restrictions", "The radicand must be nonnegative, and the right side must match a nonnegative square root.", "12 − a ≥ 0 and a ≥ 0", "Allowed: 0 ≤ a ≤ 12"],
      ["Square both sides and solve", "The radical is isolated. Squaring removes it and produces an ordinary quadratic.", "12 − a = a²", "a² + a − 12 = 0", "(a + 4)(a − 3) = 0 → a = −4 or a = 3"],
      ["Test both candidates in the original", "The negative candidate produces a sign mismatch. Squaring hid that mismatch.", "a = 3: √(12 − 3) = √9 = 3 ✓", "a = −4: √(12 + 4) = √16 = 4, which is not −4"],
      ["Keep the solution that checks", "A candidate that solves the squared equation but fails the original is called extraneous.", "Solution: a = 3"],
    ], "Before squaring, ask whether the right side can be negative. After solving, substitute each candidate into the original line.");

  add([70, 71], "Read transformations from an equation", "Describe the parent family and transformations of y = −3√(x + 4) + 2 and y = (1/2)(x − 3)² + 1.",
    "The parent is the simplest graph with that shape. Look at the main operation on x to identify it. Changes inside the root or parentheses move the graph horizontally. Changes outside affect the output.", [
      ["Identify each parent", "The square root comes directly from y = √x. A squared expression comes from y = x².", "y = −3√(x + 4) + 2 → square root", "y = (1/2)(x − 3)² + 1 → quadratic"],
      ["Find where the inside is zero", "This is where the parent’s anchor moves horizontally. For x + 4, zero occurs at −4. For x − 3, it occurs at 3.", "x + 4 = 0 → left 4", "x − 3 = 0 → right 3"],
      ["Read the changes outside", "−3 stretches output by 3 and reflects across the x-axis before the shifts, then +2 moves it up. A factor of 1/2 compresses output, then +1 moves it up.", "Square-root endpoint: (−4, 2)", "Quadratic vertex: (3, 1)"],
    ], "Start by naming the parent. Write an equation for where the inside equals zero, then read the multiplier and constant outside.");

  add([72], "Graph a quadratic from its vertex", "Graph y = (x + 2)² − 5. Identify its main features.",
    "A vertex is the turning point of a parabola. Domain lists possible x-values and range lists possible y-values. Increasing and decreasing intervals describe which way the graph moves as you read from left to right.", [
      ["Find the vertex", "The squared term is smallest when its inside is zero. That happens at x = −2, giving y = −5.", "(x + 2) = 0 → x = −2", "Vertex: (−2, −5)"],
      ["Plot matching points", "Use one x-value a unit left of the vertex and one a unit right. The squared result is 1 on either side, so both outputs equal −4.", "x = −3 → y = −4", "x = −1 → y = −4"],
      ["Read the features from the graph", "The squared term is nonnegative, so the vertex is the minimum. The left part falls toward the vertex and the right part rises away from it.", "Domain: all reals; range: [−5, ∞)", "Decreasing: (−∞, −2); increasing: (−2, ∞)", "Both ends rise."],
    ], "For your guide parabola, find the vertex first. Use one point on either side before deciding where the graph increases.",
    { plot: "quadratic", caption: "The vertex is (−2, −5). Matching points lie at (−3, −4) and (−1, −4)." });

  add([73], "Graph an absolute-value function", "Graph y = −2|x − 1| + 4. Identify its main features.",
    "Absolute value graphs have two straight arms. The vertex occurs when the expression inside the bars equals zero. A negative multiplier makes the V point down.", [
      ["Find the vertex", "Make the inside zero and compute the output. This gives the top of the downward V.", "x − 1 = 0 → x = 1", "y = −2·0 + 4 = 4 → vertex (1, 4)"],
      ["Find one point on each side", "At x = 0 and x = 2 the distance from 1 is 1. Both outputs are 2.", "y(0) = 2", "y(2) = 2"],
      ["Read the domain, range, and direction", "There is no restriction on x. The maximum output is 4. Read each arm from left to right.", "Domain: all reals; range: (−∞, 4]", "Increasing: (−∞, 1); decreasing: (1, ∞)", "Both ends fall."],
    ], "Find the vertex in your guide first, then pick two equally spaced x-values to see the reflected arms.",
    { plot: "absolute", caption: "The downward V has a maximum at (1, 4). The points (0, 2) and (2, 2) sit on opposite arms." });

  add([74], "Read the turning points of a cubic", "Graph y = x³ − 3x² + 4. Identify extrema and describe the graph.",
    "A relative maximum is where the graph switches from climbing to falling. A relative minimum is where it switches from falling to climbing. Use the x-values of those switches to write the intervals.", [
      ["Plot points or graph the equation", "In Desmos, enter the full expression. To start a hand sketch, evaluate a few inputs on both sides of the apparent turns.", "f(−1) = 0, f(0) = 4, f(1) = 2", "f(2) = 0, f(3) = 4"],
      ["Mark the direction changes", "The graph rises to (0, 4), falls to (2, 0), then rises again. In Desmos you can select the graph near those turns and inspect their coordinates.", "Relative maximum: (0, 4)", "Relative minimum: (2, 0)"],
      ["Write the other features", "Use the x-coordinates 0 and 2 for intervals. A positive leading cubic term gives a left end that falls and a right end that rises.", "Increasing: (−∞, 0) ∪ (2, ∞)", "Decreasing: (0, 2)", "Domain and range: all reals"],
    ], "Enter your complete cubic, find both turns, and write their x-coordinates before describing direction intervals.",
    { plot: "cubic", caption: "The graph changes direction at (0, 4) and (2, 0). Follow the curve from left to right." });

  add([75], "Find the endpoint of a square-root graph", "Graph y = 2√(x − 1) − 3. Describe its endpoint and features.",
    "A square-root graph has an endpoint because negative inputs to the root are not allowed in a real graph. Find the first possible input by making the radicand zero.", [
      ["Find the allowed inputs", "Set the radicand greater than or equal to zero. The boundary x = 1 is included.", "x − 1 ≥ 0 → x ≥ 1", "Domain: [1, ∞)"],
      ["Plot the endpoint and convenient points", "Substitute x = 1 for the endpoint. Choose other inputs that make x − 1 a perfect square.", "x = 1 → y = −3", "x = 2 → y = −1", "x = 5 → y = 1"],
      ["Read the range, direction and end behavior", "Start at the endpoint (1, −3) and move right. The square root grows as its input grows, and the positive multiplier 2 keeps that direction. The graph increases on its full domain, including its starting input. There is no left tail.", "Endpoint: (1, −3); range: [−3, ∞)", "Increasing: [1, ∞); decreasing: none", "As x → ∞, y → ∞."],
    ], "Write the radicand ≥ 0 first. Use the boundary value to locate the endpoint.",
    { plot: "square-root", caption: "The curve starts at (1, −3). Choose perfect-square radicands to plot (2, −1) and (5, 1)." });

  add([76], "Find the center of a cube-root graph", "Graph y = −∛(x − 2) + 1. Describe its center and features.",
    "A cube root accepts negative, zero, and positive inputs. Its center is where the inside equals zero. The negative sign outside the root reflects the graph vertically.", [
      ["Find the center", "Set the inside equal to zero and find the resulting output.", "x − 2 = 0 → x = 2", "y = −∛0 + 1 = 1 → center (2, 1)"],
      ["Plot points on both sides", "Make x − 2 equal −1 and 1, two easy cube roots. Remember that the negative sign outside negates each cube-root output.", "x = 1 → y = −(−1) + 1 = 2", "x = 3 → y = −1 + 1 = 0"],
      ["Describe the whole curve", "The reflection makes outputs decrease through the center without turning. The graph continues both ways, so it has no endpoint.", "Domain and range: all reals", "Decreasing: (−∞, ∞); increasing: none", "As x → −∞, y → ∞. As x → ∞, y → −∞."],
    ], "Find the center and plot a point on each side. For a cube root, the graph continues in both directions.",
    { plot: "cube-root", caption: "The reflected cube-root curve decreases through its center at (2, 1)." });

  add([77], "Graph a strict absolute-value inequality", "Graph y < |x + 2| − 1.",
    "You’re graphing all the points that make the inequality true. At each x-value, the right side gives the height of the boundary. A point belongs to the graph when its y-value is lower than that height.", [
      ["Find and sketch the boundary", "Set x + 2 equal to zero for the vertex. The factor on the absolute value is positive, so the V opens up.", "y = |x + 2| − 1", "Vertex: (−2, −1)"],
      ["Decide which side to shade", "The inequality means every solution has y below the boundary at its x-value. Test (0, 0), which is below the boundary at x = 0.", "0 < |0 + 2| − 1", "0 < 1, so (0, 0) is included."],
      ["Use a dashed boundary", "A point on the boundary makes the two sides equal. A strict less-than sign excludes it, so draw dashes and shade below the V.", "Dashed V; shade below."],
    ], "Start by graphing the equality. Write “strict” beside the inequality sign so you remember to use a dashed boundary.",
    {
      pointTable: {step: 0, pairs: [[-3, 0], [-2, -1], [-1, 0]]},
      plot: "less",
      caption: "The dashed boundary is excluded. The shaded region below it includes (0, 0).",
      original: {
        title: "Read the graphing steps for question 77",
        pointTable: {step: 2, pairs: [[3, 0], [4, -1], [5, 0]]},
        reference: { source: "lesson-3.2", page: 2, label: "Class reference · 3.2 Graphing Absolute Value, p. 2, #7–10" },
        steps: [
          ["Read the inequality", "Use y for the height on the grid. Start by drawing the boundary, where the two sides are equal. You’ll use the original < sign when deciding whether to include that line and where to shade.", "y < |x − 4| − 1", "Boundary: y = |x − 4| − 1"],
          ["Find and plot the vertex", "Absolute value is smallest when its inside is zero. Find the x that makes x − 4 zero, then plug it into the boundary to get the vertex’s y-coordinate.", "x − 4 = 0 → x = 4", "y = |4 − 4| − 1 = −1", "Vertex: (4, −1)"],
          ["Build a dashed V", "Move one unit to each side of the vertex. Both inputs are one unit away from 4, so they give the same y-value. Draw a dashed ray through each point from the vertex. The strict < sign excludes points where the two sides are equal.", "x = 3 → y = |3 − 4| − 1 = 0", "x = 5 → y = |5 − 4| − 1 = 0", "Plot (3, 0) and (5, 0)."],
          ["Shade and check", "Shade straight down from the boundary at each x. Test the origin in the original inequality to check which side belongs. At (3, 0), the two sides are equal, so this boundary point stays out.", "(0, 0): 0 < |0 − 4| − 1 → 0 < 3 ✓", "(3, 0): 0 < |3 − 4| − 1 → 0 < 0 ✗"],
        ],
      },
    });

  add([78], "Graph an inclusive absolute-value inequality", "Graph y ≥ −2|x − 1| + 3.",
    "The expression on the right gives the height of the boundary at each x. The ≥ sign asks for points on or above that height, so it includes the boundary itself.", [
      ["Find and sketch the boundary", "Setting x − 1 equal to zero gives the vertex. The negative multiplier makes the V open down.", "y = −2|x − 1| + 3", "Vertex: (1, 3)"],
      ["Plot one point on each arm", "Inputs 0 and 2 are both one unit from the vertex. The factor −2 takes each output two units down from 3.", "x = 0 → y = 1", "x = 2 → y = 1"],
      ["Test a point off the boundary", "At x = 0, the boundary height is 1, so the origin is below it. Check whether the origin satisfies the original sign.", "0 ≥ −2|0 − 1| + 3", "0 ≥ 1 is false, so the origin is not shaded."],
      ["Include the boundary and shade above", "An equal y-value is allowed. Draw the boundary solid and shade the side above the V.", "Solid V; shade above."],
    ], "Plot the guide vertex, then choose inputs that turn the fractional multiplier into a whole-number change. Use a solid boundary and test a point away from it.",
    {
      pointTable: { step: 1, pairs: [[0, 1], [1, 3], [2, 1]] },
      plot: "greater",
      caption: "The solid boundary is included. The origin lies below it and outside the shaded region.",
    });

  add([83], "Evaluate first, then subtract", "Let f(x) = x² + 3x − 4. Find f(5) − 2.",
    "The 5 in parentheses is the input. The subtraction outside the parentheses acts on the output.", [
      ["Substitute into both x positions", "Each x in the rule receives the same input.", "f(5) = (5)² + 3(5) − 4"],
      ["Find the output", "Square and multiply before adding the terms.", "f(5) = 25 + 15 − 4", "= 36"],
      ["Apply the outside subtraction", "The question asks for two less than that output.", "f(5) − 2 = 36 − 2", "= 34"],
    ], "On #83, write f(7) on its own line and substitute 7 in both places. Save the outside subtraction for the next line.");

  add([84], "Find the input from the output", "Let g(x) = x + 2. If g(x) = −9, find x.",
    "The value −9 is the output. You need the input that produces it.", [
      ["Write the equation", "Replace g(x) with its rule and keep the given output on the right.", "x + 2 = −9"],
      ["Undo the addition", "Subtract 2 on both sides to leave x alone.", "x = −9 − 2", "x = −11"],
      ["Test the input", "Put −11 back into the original rule and compare its output with the given value.", "g(−11) = −11 + 2", "= −9"],
    ], "On #84, set the rule x + 1 equal to the given output. Which operation leaves x alone?");

  add([85], "Subtract two function rules", "Let f(x) = x² + 3x − 4 and g(x) = x + 2. Find (f − g)(x).",
    "At the same input x, subtract the entire output of g from the output of f.", [
      ["Write both rules", "Put parentheses around g(x) to show which terms are being subtracted.", "(f − g)(x) = f(x) − g(x)", "= (x² + 3x − 4) − (x + 2)"],
      ["Distribute the minus sign", "Taking away x + 2 subtracts both the x and the 2.", "= x² + 3x − 4 − x − 2"],
      ["Collect like terms", "Combine the x terms and the constants. Keep the squared term.", "(f − g)(x) = x² + 2x − 6"],
    ], "For the subtraction #85, put the whole rule x + 1 in parentheses after the minus sign.");

  add([86], "Multiply two function rules", "Let f(x) = x² + 3x − 4 and h(x) = 3 − 2x². Find (f · h)(x).",
    "The filled dot asks for a product. At each x, multiply the two outputs.", [
      ["Write the factors", "Keep each polynomial together inside its own parentheses.", "(f · h)(x) = (x² + 3x − 4)(3 − 2x²)"],
      ["Distribute each term of h", "Multiply 3 by every term of f. Do the same with −2x², keeping the sign of each product.", "3(x² + 3x − 4) = 3x² + 9x − 12", "−2x²(x² + 3x − 4) = −2x⁴ − 6x³ + 8x²"],
      ["Add the partial products", "Only 8x² and 3x² have the same power. Add them and write the result in descending powers.", "(f · h)(x) = −2x⁴ − 6x³ + (8 + 3)x² + 9x − 12", "= −2x⁴ − 6x³ + 11x² + 9x − 12"],
    ], "On #86, write the product of the two rules. Make one row for 15 times f(x) and another for −2x² times f(x).");

  add([87], "Divide functions and identify excluded inputs", "Let f(x) = x² + 3x − 4 and g(x) = x + 2. Simplify (g/f)(x) and list its excluded inputs.",
    "Read g/f in order. Put the rule for g on top and the rule for f on the bottom. Find every input that makes the denominator zero.", [
      ["Write numerator over denominator", "Substitute the expression for each function in the order shown.", "(g/f)(x) = (x + 2)/(x² + 3x − 4)"],
      ["Find all denominator zeros", "The numbers 4 and −1 multiply to −4 and add to 3. Factor the denominator, then set each factor equal to zero.", "x² + 3x − 4 = (x + 4)(x − 1)", "Excluded inputs: x = −4 and x = 1"],
      ["Check for a shared factor", "The numerator x + 2 differs from both denominator factors, so leave the factors in place. A shared x term on its own cannot be canceled.", "(x + 2)/((x + 4)(x − 1))", "Restrictions: x ≠ −4 and x ≠ 1"],
    ], "Write the guide quotient as a fraction and find the original denominator zeros before simplifying.");

  add([88], "Put one rule inside another", "Let g(x) = x + 2 and h(x) = 3 − 2x². Find (h ∘ g)(x).",
    "The open circle means composition. Start with x, apply g, then give the whole output of g to h.", [
      ["Write the nested functions", "The rule on the right of the circle takes x first.", "(h ∘ g)(x) = h(g(x))", "= h(x + 2)"],
      ["Replace the input of h", "Its rule squares the input, so put parentheses around the entire expression.", "h(x + 2) = 3 − 2(x + 2)²"],
      ["Expand the square", "Multiply two copies of the binomial. Keep the middle terms.", "(x + 2)² = (x + 2)(x + 2)", "= x² + 4x + 4"],
      ["Simplify the outside rule", "Multiply all three terms by −2 and combine the constants.", "(h ∘ g)(x) = 3 − 2(x² + 4x + 4)", "= −2x² − 8x − 5"],
    ], "On #88, write h(g(x)) and replace g(x) first. Which whole expression gets squared in h?");

  add([89], "Add two outputs at a negative input", "Let f(x) = x² + 3x − 4 and h(x) = 3 − 2x². Find (f + h)(−3).",
    "The plus sign adds the two outputs. Both functions receive the same input, −3.", [
      ["Write the two evaluations", "Keep parentheses around the negative input when substituting.", "(f + h)(−3) = f(−3) + h(−3)"],
      ["Find each output", "Squaring −3 gives 9. The coefficient −2 in h multiplies that square.", "f(−3) = (−3)² + 3(−3) − 4", "= 9 − 9 − 4 = −4", "h(−3) = 3 − 2(−3)²", "= 3 − 18 = −15"],
      ["Add", "Both outputs are negative, so their sum is farther below zero.", "(f + h)(−3) = −4 + (−15)", "= −19"],
    ], "On #89, write f(−2) + h(−2). Find each output on a separate line before adding.");

  add([90], "Pass a number through two functions", "Let f(x) = x² + 3x − 4 and g(x) = x + 2. Find g(f(3)).",
    "The inner parentheses tell you where 3 goes. The output of f becomes the input of g.", [
      ["Evaluate the inner function", "Use 3 in both x positions of f.", "f(3) = 3² + 3(3) − 4", "= 9 + 9 − 4 = 14"],
      ["Use that output as the next input", "Now replace f(3) inside g with its value.", "g(f(3)) = g(14)"],
      ["Evaluate the outer function", "The rule for g adds 2 to the input it receives.", "g(14) = 14 + 2", "= 16"],
    ], "On #90, calculate f(8) first. Write g with that result in parentheses before applying its rule.");

  return examples;
})();
