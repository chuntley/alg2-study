"use strict";

// Each template builds its prompt and check from the same small integer parameters.
window.makePractice = function makePractice(question) {
  const pick = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const n = pick(2, 8);
  const m = n + pick(1, 4);
  const k = pick(2, 5);
  const primes = [2, 3, 5, 7];
  const primeIndex = pick(0, primes.length - 1);
  const prime = primes[primeIndex];
  const otherPrime = primes[(primeIndex + 1) % primes.length];
  const result = (prompt, answer) => ({ prompt, answer });
  const signed = (value, variable = "") => {
    if (value === 0) return "";
    const coefficient = Math.abs(value) === 1 && variable ? "" : Math.abs(value);
    return (value < 0 ? " − " : " + ") + coefficient + variable;
  };
  const gcd = (x, y) => y ? gcd(y, x % y) : x;
  const fraction = (a, b) => {
    const sign = a * b < 0 ? "−" : "";
    a = Math.abs(a);
    b = Math.abs(b);
    const d = gcd(a, b);
    return b / d === 1 ? sign + a / d : sign + a / d + "/" + b / d;
  };

  if (question === 1) return result(
    `Simplify √(${n * n * prime}x⁷), assuming x ≥ 0.`,
    `Take out √(${n * n}x⁶). The result is ${n}x³ · √(${prime}x).`
  );
  if (question === 2) return result(
    `Simplify ∛(−${n * n}p⁵) · ∛(${n * prime}p⁶).`,
    `The combined radicand is −${n ** 3 * prime}p¹¹. Pull out the perfect cube to get −${n}p³ · ∛(${prime}p²).`
  );
  if (question === 3) {
    const base = n + 1;
    return result(`Simplify ⁴√(${2 * base ** 4}a¹³b⁵) / ⁴√(2a²b). Where is the original quotient defined over the reals?`,
      `The radicand in the denominator must be positive, so a ≠ 0 and b > 0. The numerator then requires a > 0. On this domain divide the radicands to get ⁴√(${base ** 4}a¹¹b⁴) = ${base}a²b · ⁴√(a³).`);
  }
  if (question === 4) return result(
    `Simplify 2√${m * m * prime} − √${n * n * prime} + 3√${k * k * otherPrime}.`,
    `The first two terms simplify to ${2 * m}√${prime} and −${n}√${prime}. Keep the last radical separate. The result is ${2 * m - n}√${prime} + ${3 * k}√${otherPrime}.`
  );
  if (question === 5) return result(
    `Simplify √${prime}(√${prime} − ${n}√${prime * otherPrime}).`,
    `Distribute. The first product is ${prime}. The second square-root product is √${prime * prime * otherPrime} = ${prime}√${otherPrime}. The result is ${prime} − ${n * prime}√${otherPrime}.`
  );
  if (question === 6) return result(
    `Simplify and rationalize ${3 * n * prime}/√${9 * prime}.`,
    `Rewrite the denominator as 3√${prime} and cancel 3. Multiply the remaining fraction by √${prime}/√${prime} to get ${n}√${prime}.`
  );
  if (question === 7) return result(
    `Rationalize (√${prime} − ${n * prime}√${otherPrime})/√${4 * prime}.`,
    `Rewrite the denominator as 2√${prime} and multiply both parts of the fraction by √${prime}. Cancel the shared factor of ${prime} to get (1 − ${n}√${prime * otherPrime})/2.`
  );
  if (question === 8) {
    const real = m + prime;
    const radical = m + 1;
    const denominator = m * m - prime;
    const common = gcd(gcd(real, radical), denominator);
    const coefficient = radical / common;
    const top = `${real / common} + ${coefficient === 1 ? "" : coefficient}√${prime}`;
    const bottom = denominator / common;
    return result(
      `Rationalize (1 + √${prime})/(${m} − √${prime}).`,
      `Multiply the numerator and denominator by the conjugate ${m} + √${prime}. After reducing any common factor, the result is ${bottom === 1 ? top : `(${top})/${bottom}`}.`
    );
  }
  if (question <= 11) {
    const variants = {
      9: [`${n * n * prime}^(1/2)`, `${n}√${prime}`],
      10: [`(−${n ** 3 * prime})^(1/3)`, `−${n}∛${prime}`],
      11: [`x^(${4 * n + 1}/4)y^(5/4)`, `x^${n}y · ⁴√(xy)`],
    };
    const [expression, answer] = variants[question];
    return result(`Rewrite ${expression} in simplest radical form.${question === 11 ? " Assume x and y are nonnegative." : ""}`, `The denominator of the exponent is the root index. The result is ${answer}.`);
  }
  if (question <= 14) {
    const cube = (n === 4 ? 9 : n) ** 3;
    const exponent = 2 * n + 3;
    const forms = {
      12: [`∛${cube}`, `${cube}^(1/3)`, ""],
      13: [`√((xy)^${exponent})`, `(xy)^(${fraction(exponent, 2)})`, " Use real values with xy ≥ 0."],
      14: [`⁴√(${m}x^${n}y^${k})`, `(${m}x^${n}y^${k})^(1/4)`, " Use real values with x,y ≥ 0."],
    };
    const [expression, answer, domain] = forms[question];
    return result(`Write ${expression} in exponential form.${domain}`, `Use the root index as the denominator of the exponent. The result is ${answer}.`);
  }
  if (question <= 17) {
    const multiplierPower = k % 2 === 0 && n !== 3 ? 1 : k;
    const quotientPower = n === 3 ? 9 : n;
    const expressions = {
      15: [`x^(${2 * n + 1}/2) · ${multiplierPower === 1 ? "x" : "x^" + multiplierPower}`, `x^${n + multiplierPower} · √x`],
      16: [`x^(${4 * quotientPower + 3}/4) / x^(1/2)`, `x^${quotientPower} · ⁴√x`],
      17: [`(${n ** 3}^(2/3))^(−1/2)`, `1/${n}`],
    };
    const [expression, answer] = expressions[question];
    return result(`Simplify ${expression}. Give your answer in simplest radical form.${question === 15 ? " Assume x ≥ 0." : question === 16 ? " Assume x > 0." : ""}`, `Use ${["the product rule", "the quotient rule", "the power rule and reciprocal"][question - 15]}. The result is ${answer}.`);
  }
  if (question <= 21) {
    const power = 4 * (n + 4) + (k % 4);
    const powers = [`${m}`, `${m}i`, `−${m}`, `−${m}i`];
    const items = {
      18: [`√(−${n * n})`, `${n}i`],
      19: [`2√(−${n * n * prime}) · √${otherPrime}`, `${2 * n}i√${prime * otherPrime}`],
      20: [`${m}i^${power}`, powers[power % 4]],
      21: [`(i³ · √${prime})² · ${m}i`, `−${m * prime}i`],
    };
    const [expression, answer] = items[question];
    const reason = {
      18: `Write i√${n * n}. The positive square root of ${n * n} is ${n}.`,
      19: `The first root simplifies to ${n}i√${prime}. Keep its outside 2, then multiply √${prime} by √${otherPrime}.`,
      20: `The exponent is 4 · ${Math.floor(power / 4)} + ${power % 4}. Each block of four i’s equals 1, leaving i^${power % 4}. Keep the coefficient ${m}.`,
      21: `Replace i³ with −i. Squaring −i gives −1, and squaring √${prime} gives ${prime}. Now multiply −${prime} by ${m}i.`,
    };
    return result(`Simplify ${expression}.`, `${reason[question]} The result is ${answer}.`);
  }
  if (question === 22) return result(`Simplify (${m} − ${n}i) − (${n} + ${k}i).`, `Distribute the subtraction to both terms. The result is ${m - n} − ${n + k}i.`);
  if (question === 23) return result(
    `Multiply (${m} + ${n}i)(${k} − ${k + 1}i).`,
    `Multiply all four pairs and replace i² by −1. The product is ${m * k + n * (k + 1)} − ${m * (k + 1) - n * k}i.`
  );
  if (question === 24) return result(
    `Expand (${m + 4} − ${n}i)².`,
    `Keep both middle products and replace i² by −1. The result is ${(m + 4) ** 2 - n * n} − ${2 * (m + 4) * n}i.`
  );
  if (question <= 26) return question === 25
    ? result(`Write ${m}/(${n}i) in standard form.`, `Multiply top and bottom by i. The result is −(${fraction(m, n)})i.`)
    : result(`Write (${m} − ${n}i)/(${n}i) in a + bi form.`, `Multiplying by i/i makes the denominator −${n}. The result is −1 − (${fraction(m, n)})i.`);
  if (question === 27) {
    const denominator = 1 + k * k;
    const real = fraction(m - n * k, denominator);
    const imaginary = fraction(m * k + n, denominator);
    const term = imaginary === "1" ? "i" : `(${imaginary})i`;
    return result(
      `Write (${m} + ${n}i)/(1 − ${k}i) in a + bi form.`,
      `Multiply by (1 + ${k}i)/(1 + ${k}i). The denominator becomes ${denominator}, and the result is ${real === "0" ? term : `${real} + ${term}`}.`
    );
  }
  if (question <= 35) {
    const items = {
      28: [`(√${n * n})/${n + 1}`, fraction(n, n + 1), "rational, real, complex"],
      29: [`√(−${(m + 5) ** 2})`, `${m + 5}i`, "pure imaginary, nonreal complex"],
      30: [`√${n * n * prime} − ${n}√${prime}`, "0", "whole, integer, rational, real, complex"],
      31: [`|${n} − ${m}²|`, String(m * m - n), "natural, whole, integer, rational, real, complex"],
      32: [`${m} + ${n}i`, `${m} + ${n}i`, "nonreal complex"],
      33: [`√${prime}`, `√${prime}`, "irrational, real, complex"],
      34: [`−√(${n * n * (m + 5)}/${m + 5})`, `−${n}`, "integer, rational, real, complex"],
      35: [`−${m}i · ${n + 4}i`, String(m * (n + 4)), "natural, whole, integer, rational, real, complex"],
    };
    const [expression, simplified, sets] = items[question];
    return result(`Simplify and classify ${expression}.`, `The simplified value is ${simplified}. It belongs to these sets: ${sets}.`);
  }
  if (question <= 39) {
    const expressions = [
      [`${n}(x − ${m}) = ${n}x − ${m * n}`, "Distributive property"],
      [`${n}x + (−${n}x) = 0`, "Additive inverse"],
      [`${n}(x + ${m}) = (x + ${m}) · ${n}`, "Commutative property of multiplication"],
      [`(x/${n})(${n}/x) = 1, for x ≠ 0`, "Multiplicative inverse"],
    ];
    const [expression, answer] = expressions[question - 36];
    return result(`Name the property in ${expression}.`, answer);
  }
  if (question <= 47) {
    const cube = n === 4 ? 9 : n;
    const squareBase = 2 * n + 1;
    const cubeBase = k === 3 ? 6 : k;
    const repeated = n === 5 ? 9 : n;
    const nonsquare = m * m + 1;
    const expressions = [
      [`8x² − ${2 * squareBase * squareBase}y²`, `2(2x − ${squareBase}y)(2x + ${squareBase}y)`],
      [`x³ + ${cube ** 3}`, `(x + ${cube})(x² − ${cube}x + ${cube * cube})`],
      [`${2 * cubeBase ** 3}x⁴ − 2x`, `2x(${cubeBase}x − 1)(${cubeBase * cubeBase}x² + ${cubeBase}x + 1)`],
      [`3xy⁵ + ${3 * n ** 3}xy²`, `3xy²(y + ${n})(y² − ${n}y + ${n * n})`],
      [`x³ − ${2 * repeated}x² + ${repeated * repeated}x`, `x(x − ${repeated})²`],
      [`x⁴ − ${n * n + nonsquare}x² + ${n * n * nonsquare}`, `(x − ${n})(x + ${n})(x² − ${nonsquare})`],
      [`6x³ + ${3 * (2 * m - 1)}x² − ${3 * m}x`, `3x(2x − 1)(x + ${m})`],
      [`${n * n}x³ + ${n * n * m}x² − x − ${m}`, `(x + ${m})(${n}x − 1)(${n}x + 1)`],
    ];
    const [expression, answer] = expressions[question - 40];
    const reasoning = [
      `Take out 2. The difference inside is (2x)² − (${squareBase}y)², so use the sum and difference of the two bases.`,
      `Recognize x³ + ${cube}³. For a sum of cubes the short factor adds the bases and the long factor has a negative middle term.`,
      `Take out 2x. The remaining difference is (${cubeBase}x)³ − 1³, so its short factor is ${cubeBase}x − 1.`,
      `Take out 3xy². You now have y³ + ${n}³ inside the parentheses. Use the sum-of-cubes pattern.`,
      `Take out x. In the trinomial, the last term is ${repeated}² and the middle term is −2 · ${repeated} · x. It equals (x − ${repeated})².`,
      `Let u = x². The numbers −${n * n} and −${nonsquare} multiply to ${n * n * nonsquare} and add to −${n * n + nonsquare}. Substitute x² back, then factor x² − ${n * n} as a difference of squares.`,
      `Take out 3x. In the factoring X for the remaining trinomial, ${2 * m} and −1 multiply to −${2 * m} and add to ${2 * m - 1}. Split the middle term and group.`,
      `Group the first two terms and the last two. They give ${n * n}x²(x + ${m}) − (x + ${m}). Take out the shared binomial, then factor ${n * n}x² − 1.`,
    ];
    return result(`Factor completely over the integers: ${expression}.`, `${reasoning[question - 40]} The result is ${answer}.`);
  }
  if (question === 48) return result(
    `Divide x³ + ${n + k}x²${signed(n * k - m, "x")} − ${n * m + k} by x + ${n}. Give the quotient and remainder.`,
    `Subtract x²(x + ${n}) first. The leading term left is ${k}x², so write +${k}x in the quotient. Subtract ${k}x(x + ${n}) to leave −${m}x, then bring down −${n * m + k}. Subtract −${m}(x + ${n}). The quotient is x² + ${k}x − ${m}, with remainder −${k}. Multiply the divisor by the quotient and add the remainder to check.`
  );
  if (question === 49) {
    const coefficients = [1, 0, -n * n, -m, k];
    const products = [""], sums = [coefficients[0]];
    for (const coefficient of coefficients.slice(1)) {
      const product = n * sums[sums.length - 1];
      products.push(product);
      sums.push(coefficient + product);
    }
    return {
      prompt: `Divide x⁴ − ${n * n}x² − ${m}x + ${k} by x − ${n}. Give the quotient and remainder.`,
      answer: `Use ${n} on the left because x − ${n} vanishes there. Keep the zero in the cubic column. Bring down 1, then multiply each bottom entry by ${n} and add in the next column. Read the first four bottom entries as coefficients starting at x³. The quotient is x³ + ${n}x² − ${m}. The remainder is ${sums[sums.length - 1]}.`,
      table: {
        label: "Synthetic division work",
        columns: ["", "x⁴", "x³", "x²", "x", "1"],
        rows: [["Dividend", ...coefficients], [`Multiply by ${n}`, ...products], ["Bottom row", ...sums]],
      },
    };
  }
  if (question === 50) {
    const offset = 2 * k + 1;
    const distance = 4 * n + offset;
    const negative = fraction(-distance - offset, 4);
    return result(`Solve and check |4m + ${offset}| = ${distance}.`,
      `Set 4m + ${offset} equal to ${distance} or −${distance}. Subtract ${offset} and divide by 4 in each case. For m = ${n}, the inside is ${4 * n} + ${offset} = ${distance}. For m = ${negative}, it is −${distance + offset} + ${offset} = −${distance}. Both absolute values equal ${distance}.`);
  }
  if (question === 51) {
    return result(`Solve and check −3|2x − ${n}| + ${k} = ${k - 3 * m}.`, `Isolate the bars, then set 2x − ${n} equal to ${m} and −${m}. The solutions are ${fraction(n - m, 2)} and ${fraction(n + m, 2)}. For both, the absolute value is ${m}, so the original left side is ${k - 3 * m}.`);
  }
  if (question <= 53) return question === 52
    ? result(`Solve |x + ${n}| ≤ ${m}. Graph the answer on a number line and write interval notation.`, `The inside must be between −${m} and ${m}, inclusive. Write −${m} ≤ x + ${n} ≤ ${m}. Subtract ${n} from all three parts to get −${n + m} ≤ x ≤ ${m - n}. Draw filled dots at the endpoints and shade between them. [−${n + m}, ${m - n}]`)
    : result(`Solve −2|2x − ${n}| < −${2 * m}. Graph the answer on a number line and write interval notation.`, `Divide by −2 and flip the sign, then solve 2x − ${n} < −${m} or 2x − ${n} > ${m}. Shade outward from the open endpoints. (−∞, ${fraction(n - m, 2)}) ∪ (${fraction(n + m, 2)}, ∞)`);
  if (question <= 56) {
    const variants = {
      54: [`x² − ${2 * n}x + ${n * n + m}`, -4 * m, "two nonreal complex roots"],
      55: [`3x² − ${3 * n * n}`, 36 * n * n, "two rational roots"],
      56: [`−x² + ${2 * n}x + ${(n + 1) ** 2 - n * n + 1}`, 4 * ((n + 1) ** 2 + 1), "two irrational roots"],
    };
    const [expression, d, type] = variants[question];
    const coefficients = {
      54: [1, -2 * n, n * n + m],
      55: [3, 0, -3 * n * n],
      56: [-1, 2 * n, (n + 1) ** 2 - n * n + 1],
    };
    const [a, b, c] = coefficients[question];
    const lower = Math.floor(Math.sqrt(Math.abs(d)));
    const reason = d < 0 ? "A negative discriminant has no real square root."
      : lower * lower === d ? `${d} is a positive perfect square, ${lower}².`
      : `${d} is between ${lower}² and ${lower + 1}², so its square root is irrational.`;
    return result(`Find the discriminant of ${expression} = 0 and classify the roots.`,
      `Use a = ${a}, b = ${b}, c = ${c}. Substitute (${b})² − 4(${a})(${c}) to get b² − 4ac = ${d}. ${reason} There are ${type}.`);
  }
  if (question <= 60) {
    const center = n === 8 ? 9 : n;
    const odd = 2 * k + 1;
    const linear = odd - 2 * n;
    const constant = -n * odd;
    const variants = {
      57: [`2x² − ${2 * k} = ${2 * n * n * prime - 2 * k}`, `Isolate x² to get ${n * n * prime}. The two roots are ±${n}√${prime}.`],
      58: [`x² − ${2 * center}x + ${center * center + k * k} = 0`, `Complete the square to get (x − ${center})² = −${k * k}. The two roots are ${center} ± ${k}i.`],
      59: [`4x² − ${8 * n}x = −${4 * n * n - prime}`, `Divide by 4 and complete the square to get (x − ${n})² = ${prime}/4. The two roots are ${n} ± √${prime}/2.`],
      60: [`2x²${signed(linear + 1, "x")}${signed(constant - k)} = x − ${k}`, `Move all terms to one side and factor as (2x + ${odd})(x − ${n}) = 0. The two roots are ${fraction(-odd, 2)} and ${n}.`],
    };
    const [expression, answer] = variants[question];
    return result(`Solve ${expression}. Give exact roots.`, answer);
  }
  if (question === 61) return result(
    `Write a monic quadratic with zeros −${m} and ${n} in factored and standard forms.`,
    `y = (x + ${m})(x − ${n}) = x²${signed(m - n, "x")} − ${m * n}.`
  );
  if (question === 62) {
    const base = n === 3 ? 9 : n;
    const half = base / 2;
    const pair = Number.isInteger(half)
      ? `−${half} ± ${half === 1 ? "" : half}i√3`
      : `(−${base} ± ${base}i√3)/2`;
    return result(
      `Solve x³ − ${base ** 3} = 0, including nonreal roots.`,
      `Factor (x − ${base})(x² + ${base}x + ${base * base}). The roots are ${base} and ${pair}.`
    );
  }
  if (question === 63) return result(
    `Solve 3x³ − ${m}x² + ${3 * n * n}x − ${m * n * n} = 0, including nonreal roots.`,
    `Group to get (3x − ${m})(x² + ${n * n}). The roots are ${fraction(m, 3)} and ±${n}i.`
  );
  if (question === 64) {
    const intercept = 2 * m + 1;
    const zero = fraction(-intercept, 2);
    return result(`Give the zeros, multiplicities, and graph behavior of −x(x − ${n})²(2x + ${intercept})³.`,
      `Set each factor equal to zero. The graph crosses at 0 (multiplicity 1), touches and turns at ${n} (multiplicity 2), and crosses while flattening at ${zero} (multiplicity 3).`);
  }
  if (question === 65) {
    return result(`Write a monic polynomial in standard form with zero −${n} of multiplicity 2 and zero ${m} of multiplicity 1.`,
      `Expand (x + ${n})²(x − ${m}) to get f(x) = x³${signed(2 * n - m, "x²")}${signed(n * n - 2 * n * m, "x")}${signed(-n * n * m)}.`);
  }
  if (question === 66) return result(`Solve and check √(2x${signed(n * n - 2 * k)}) + 3 = ${n + 3}.`, `Isolate the square root and square. x = ${k}, giving √${n * n} + 3 = ${n + 3}.`);
  if (question === 67) return result(`Solve and check ∛(2x + ${n ** 3 + 2 * k}) = ${n}.`, `Cube both sides. x = −${k}, giving ∛${n ** 3} = ${n}.`);
  if (question === 68) return result(
    `Solve and check √(${m + 2 * n} − 2x) = √(x + ${m - n}).`,
    `Both radicands must be nonnegative, so ${n - m} ≤ x ≤ ${fraction(m + 2 * n, 2)}. Squaring gives ${m + 2 * n} − 2x = x + ${m - n}. At x = ${n}, both original sides equal √${m}.`
  );
  if (question === 69) {
    const root = n === 7 ? 9 : n;
    return result(`Solve and check √(${root * (root + 1)} − x) = x.`,
      `A solution must have 0 ≤ x ≤ ${root * (root + 1)}. Squaring gives candidates ${root} and −${root + 1}. At x = ${root}, the left side is √${root * root} = ${root}. At the negative candidate, the original sides are ${root + 1} and −${root + 1}. Only ${root} works.`);
  }
  if (question <= 71) return question === 70
    ? result(`Describe the parent family and transformations of y = −${k}√(x − ${n}).`, `Square root. Stretch output by ${k}, reflect across the x-axis, shift right ${n}.`)
    : result(`Describe the parent family and transformations of y = (1/${k})(x + ${n})² − ${m}.`, `Quadratic. Compress output by 1/${k}, shift left ${n} and down ${m}.`);
  if (question <= 73) return question === 72
    ? result(`Graph y = (x − ${n})² − ${m}. Give its vertex, domain, range, end behavior and monotonic intervals.`, `Vertex (${n}, −${m}). Plot (${n - 1}, ${1 - m}) and (${n + 1}, ${1 - m}). Domain (−∞, ∞), range [−${m}, ∞). Both ends rise. Decreasing on (−∞, ${n}), increasing on (${n}, ∞).`)
    : result(`Graph y = −2|x + ${n}| + ${m}. Give its vertex, domain, range, end behavior and monotonic intervals.`, `Vertex (−${n}, ${m}). Plot (−${n + 1}, ${m - 2}) and (${1 - n}, ${m - 2}). Domain (−∞, ∞), range (−∞, ${m}]. Both ends fall. Increasing on (−∞, −${n}), decreasing on (−${n}, ∞).`);
  if (question === 74) return result(
    `Graph y = x³ − ${3 * n}x² + ${3 * n * n - 3}x${signed(3 * n + m - n ** 3)}. Find its extrema, domain, range, end behavior and monotonic intervals.`,
    `Relative maximum (${n - 1}, ${m + 2}) and minimum (${n + 1}, ${m - 2}). Plot (${n}, ${m}) between them. Domain and range (−∞, ∞). Left end falls and right end rises. Decreasing on (${n - 1}, ${n + 1}), increasing on (−∞, ${n - 1}) ∪ (${n + 1}, ∞).`
  );
  if (question === 75) return result(
    `Graph y = (1/${k})√(x − ${n}) + ${m}. Find its endpoint, domain, range, end behavior and monotonic intervals.`,
    `Endpoint (${n}, ${m}). At x = ${n + 1}, the height is ${m} + 1/${k}. Domain [${n}, ∞), range [${m}, ∞). Increasing on [${n}, ∞), with no decreasing interval. The right end rises. There is no left tail toward negative infinity.`
  );
  if (question === 76) return result(
    `Graph y = −∛(x + ${n}) + ${m}. Find its center, domain, range, end behavior and monotonic intervals. Does it have an endpoint or turning point?`,
    `Center (−${n}, ${m}). Plot (−${n + 1}, ${m + 1}) and (${1 - n}, ${m - 1}). The curve has no endpoint or turning point. Domain and range (−∞, ∞). It decreases on (−∞, ∞) and has no increasing interval. The left end rises and the right end falls.`
  );
  if (question <= 78) return question === 77
    ? result(`Graph y < |x − ${n}| − ${m}. Describe the boundary and shading.`, `Draw an upright, dashed V with vertex (${n}, −${m}). The arms pass through (${n - 1}, ${1 - m}) and (${n + 1}, ${1 - m}). Shade below the V.`)
    : result(`Graph y ≥ −(1/${k})|x + ${n}| + ${m}. Describe the boundary and shading.`, `Draw a downward V through (−${n + k}, ${m - 1}), (−${n}, ${m}), and (${k - n}, ${m - 1}). Use a solid boundary and shade above it.`);

  const linear = n - m;
  const constant = -n * m;
  const offset = n + 1;
  const f = (x) => x * x + linear * x + constant;
  const g = (x) => x + offset;
  const h = (x) => m - 2 * x * x;
  const context = `Use f(x) = x²${signed(linear, "x")}${signed(constant)}, g(x) = x + ${offset}, and h(x) = ${m} − 2x².`;
  const functions = {
    83: [`Find f(${m + 1}) − 2.`, `First substitute into f to get f(${m + 1}) = ${f(m + 1)}. Subtract 2 to get ${f(m + 1) - 2}.`],
    84: [`Solve g(x) = −${m}.`, `Solve x + ${offset} = −${m} to get x = −${m + offset}.`],
    85: ["Find (f − g)(x).", `Subtract the entire g(x) rule. The result is x²${signed(linear - 1, "x")}${signed(constant - offset)}.`],
    86: ["Find (f · h)(x).", `Multiply every term of f(x) by both terms of h(x). The product is −2x⁴${signed(-2 * linear, "x³")}${signed(m - 2 * constant, "x²")}${signed(m * linear, "x")}${signed(m * constant)}.`],
    87: ["Simplify (g/f)(x) and list excluded inputs.", `The quotient is (x + ${offset})/((x + ${n})(x − ${m})). Both x = −${n} and x = ${m} make the original denominator zero, so exclude them.`],
    88: ["Find (h ∘ g)(x).", `Put g(x) where x appears in h(x). The result is ${m} − 2(x + ${offset})², or −2x²${signed(-4 * offset, "x")}${signed(m - 2 * offset * offset)}.`],
    89: [`Find (f + h)(−${k}).`, `At x = −${k}, f gives ${f(-k)} and h gives ${h(-k)}. Add the two outputs to get ${f(-k) + h(-k)}.`],
    90: [`Find g(f(${m + 2})).`, `The inner function gives f(${m + 2}) = ${f(m + 2)}. Use that as the input to g to get ${g(f(m + 2))}.`],
  };
  const [prompt, answer] = functions[question];
  return { context, prompt, answer };
};
