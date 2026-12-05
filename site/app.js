"use strict";

const { topics, sources, guide, hasOriginals } = window.studyData;
const originalGuide = hasOriginals ? guide : "";
const questions = topics.flatMap((topic) => topic.questions);
const questionById = new Map(questions.map((question) => [question.id, question]));
const sourceById = new Map(sources.map((source) => [source.id, source]));
const elements = Object.fromEntries([
  "study-layout", "lesson", "topic-list", "topic-controls", "topic-toggle",
  "question-search", "question-query", "progress-summary", "secondary-view", "footer-guide", "status",
].map((id) => [id, document.getElementById(id)]));
const storageKey = "algebra2-review-v1";
const defaultState = { last: 1, reviewed: [], scratch: {}, notes: "" };
let state;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
  state = {
    last: questionById.has(saved?.last) ? saved.last : 1,
    reviewed: Array.isArray(saved?.reviewed) ? saved.reviewed.filter((id) => questionById.has(id)) : [],
    scratch: saved?.scratch && typeof saved.scratch === "object" ? saved.scratch : {},
    notes: typeof saved?.notes === "string" ? saved.notes : "",
  };
} catch {
  state = structuredClone(defaultState);
}

let current = questionById.get(state.last);
let activeView;
let helpMode = state.last === 1 ? "example" : "understand";
let practiceItem = null;
let answerVisible = false;
let focusQuestion = false;

// Both prompts follow the operation on the student's generated problem.
const practiceMoves = new Map([
  [[1], "Split the number into a perfect square times a leftover factor. Split the variable power into pairs and a leftover copy.", "Take the square root of each square factor. Keep the leftover factors together under the radical bar."],
  [[2, 3], "Look at the small index on each radical. Since the indices match, combine the radicands using the operation between them.", "For a cube root, look for groups of three equal factors. For a fourth root, look for groups of four. Keep any restrictions from the original denominator."],
  [[4], "Simplify each square root separately. Keep its outside coefficient attached.", "Circle terms with the same radical. Add or subtract only their coefficients."],
  [[5], "Draw two arrows from the outside radical, one to each term inside the parentheses.", "Multiply first, keeping the sign of each term. Then take out any perfect-square factors."],
  [[6, 7], "Simplify the radical in the denominator. Which square root could multiply it to make a whole number?", "Multiply the top and bottom by that same root. If the numerator has two terms, multiply both before reducing."],
  [[8], "Copy the two terms of the denominator and switch the sign between them. This partner is the conjugate.", "Multiply the numerator and denominator by that partner. Check that the middle products in the denominator cancel."],
  [[9, 10, 11], "Write the root index from the bottom of the fractional exponent. The top tells you the power.", "Find a perfect power that matches the index. For a variable, count complete groups and leave the remaining copies inside."],
  [[12, 13, 14], "Copy everything under the radical as one quantity. Write an exponent of one over the root index.", "Keep parentheses around a product or power raised to the fractional exponent. The requested answer uses an exponent."],
  [[15, 16, 17], "Identify the operation. Multiplying matching bases adds exponents, dividing them subtracts exponents, and raising a power to another power multiplies exponents.", "Simplify the new exponent as a fraction. A negative exponent asks for a reciprocal. Translate the fraction into a root and simplify."],
  [[18, 19], "Separate the negative sign inside the square root by writing an i times the square root of the positive radicand.", "Look for a perfect-square factor. If there is another radical to multiply, work with the remaining nonnegative radicands."],
  [[20, 21], "Write i² = −1, i³ = −i, and i⁴ = 1. Match the power you see to this cycle.", "For a large exponent, remove groups of four. If the expression is squared, square the entire quantity in parentheses before multiplying the last factor."],
  [[22], "Put a minus sign in front of both terms in the second pair of parentheses.", "Collect the real terms together and the coefficients of i together."],
  [[23, 24], "Write both factors. If the expression is squared, write the same binomial twice.", "Multiply all four term pairs, replace i² by −1, and collect real and imaginary parts."],
  [[25, 26, 27], "Look at the denominator. For a single multiple of i, multiply top and bottom by i. For a two-term complex denominator, use its conjugate.", "Multiply every term in the numerator as well. Replace i² with −1, then divide each part of the numerator by the real denominator."],
  [[28, 29, 30, 31, 32, 33, 34, 35], "Simplify the value first. Check whether any nonzero imaginary part survives.", "For a real value, list every set it belongs to, including real and complex. In this class zero is whole and natural numbers start at one. A nonzero multiple of i alone is pure imaginary."],
  [[36, 37, 38, 39], "Compare both sides. Which terms or factors moved, combined, or appeared in more than one place?", "Look for a factor multiplying both terms, factors trading places, opposites adding to zero, or reciprocals multiplying to one."],
  [[40, 41, 42, 43, 44, 45, 46, 47], "Check for a greatest common factor first and keep it outside. Count the terms left inside.", "For two terms, look for square or cube patterns. For three, look for a repeated square or use the factoring X. For four, factor each pair and look for a shared binomial. Inspect every factor once more."],
  [[48], "Write the dividend in descending powers under the division bracket. Leave a column for every power, using zero if a term is missing.", "Divide the leading terms. Multiply the new quotient term by the whole divisor, subtract that whole product, then bring down the next term."],
  [[49], "Set the divisor equal to zero to find the number for the left of the synthetic row. Write a coefficient for each power, including the missing cubic term.", "Bring the first coefficient straight down. Multiply, then add in the next column. The last entry is the remainder."],
  [[50, 51], "Isolate the absolute-value bars. Once they equal a positive distance, write two equations for the expression inside.", "Use the positive distance in one equation and its negative in the other. Substitute both solutions into the original bars."],
  [[52, 53], "Isolate the bars first. If you divide by a negative coefficient, reverse the inequality sign.", "A distance at most a positive number gives the interval between two endpoints. A distance greater than that number gives two outward rays. Include an endpoint only if equality is allowed."],
  [[54, 55, 56], "Write a, b, and c with their signs. Use zero for a missing linear coefficient. Substitute into d = b² − 4ac.", "For these integer coefficients, a negative d gives two nonreal roots and zero gives one repeated rational root. A positive perfect square gives two rational roots. Any other positive d gives two irrational roots."],
  [[57], "Move the constant and divide until x² is alone.", "Take both square roots, positive and negative. Pull any perfect-square factor out before writing your answers."],
  [[58, 59], "Move the constant across the equals sign if needed, then divide every term by the coefficient of x².", "Take half the new x coefficient, square it, and add that amount to both sides. Factor the left side as a square and take both roots."],
  [[60], "Move everything to one side so the other side is zero. Combine like terms before factoring.", "Use the factoring X to split the middle term. Once you have a product equal to zero, set each factor equal to zero and solve both equations."],
  [[61, 65], "Start with the given zeros. A zero r gives a factor (x − r). Write the factors before expanding.", "Use the stated multiplicity as the exponent on a factor. Monic means the leading coefficient is one. Multiply the factors and collect powers in descending order."],
  [[62, 63], "Get a product equal to zero. For a difference of cubes use the cube pattern. For four terms, look for a common binomial by grouping.", "Set each factor equal to zero. Keep the quadratic factor and solve it too, even when its roots involve i."],
  [[64], "For each distinct factor, write the input that makes it zero. Remember any x outside the parentheses.", "The exponent on that factor is its multiplicity. Odd multiplicities cross the axis. Even multiplicities touch and turn."],
  [[66, 67, 68, 69], "Isolate the radical and read its index. Undo a square root by squaring both sides. Undo a cube root by cubing both sides.", "For a square root, check its radicand and the sign of the expression equal to it. Test every candidate in the original equation."],
  [[70, 71], "Identify the parent from the square root or square. Find the x-value that makes the expression inside it zero.", "Trace what the outside multiplier does to a parent height, then apply any vertical shift. Describe each change in words."],
  [[72, 73, 75, 76], "Find where the shifted input is zero. Plot that anchor point, then substitute a second allowed input.", "Read domain horizontally and range vertically. Follow the graph from left to right to say where it increases or decreases."],
  [[74], "Graph the cubic and locate the two points where it changes direction. Check each height by substituting its x-coordinate.", "Use both coordinates for a relative maximum or minimum. Use only the x-coordinates to write the intervals between turns."],
  [[77, 78], "Replace the inequality sign with an equals sign to get the V-shaped boundary. Find its vertex and a point on each arm.", "Use dashes for a strict inequality and a solid line when equality is included. Substitute a point off the boundary to decide which side to shade."],
  [[83], "Put the given input in parentheses everywhere x appears in f. Finish the square before adding or subtracting.", "After finding f at that input, look outside the function notation and perform the remaining subtraction."],
  [[84], "The question gives the output of g. Write the formula for g(x) on one side and that output on the other.", "Solve for the missing input. Put your value back into g to see whether it produces the given output."],
  [[85, 86, 89], "Write both function rules with parentheses. The operation between their names tells you what to do with the two outputs.", "For subtraction, change both signs in the second group. For multiplication, distribute every term. If a number is given, use that same input in both functions."],
  [[87], "Write the first function as the numerator and the second as the denominator. Factor the original denominator.", "Set each denominator factor equal to zero and exclude those inputs. Any common factor may cancel only after its original restriction is recorded."],
  [[88, 90], "Start at the innermost function. Write its output before touching the outside rule.", "Substitute that entire output in parentheses everywhere the outer function uses its input. Square a binomial before combining terms."],
].flatMap(([ids, first, next]) => ids.map(id => [id, {first, next}])));

const firstMoves = {
  1: "Write 243 ÷ 3 = 81. Since 81 = 9 × 9, rewrite the question as √(81 · 3a²⁵). Take the square root of 81 on your next line.",
  3: "Divide the radicands under one fourth root, then look for fourth powers. Which variable exponents can you subtract?",
  8: "Use the denominator’s conjugate, 5 + √3. What do the two middle terms do when you multiply the denominators?",
  20: "Circle pairs of i factors. Each pair is i² = −1. How many pairs fit into 49, and what is left?",
  27: "The denominator is 7 − i. Multiply both parts of the fraction by 7 + i, then replace i² with −1.",
  36: "Look at what happens to both terms inside the parentheses when you multiply by √5.",
  45: "Let u = x². Rewrite x⁴ as u² and factor the resulting quadratic in u.",
  47: "Group the first two terms and the last two. In the second group, factor out −1 so the binomials can match.",
  48: "Place a + 2 outside the division bracket. Inside, start with a³. What do you multiply a by to make a³?",
  49: "Keep a slot for x³. Your coefficient row starts 1, 0, −64. The zero holds the cubic column open.",
  50: "Point to 4m + 5 between the bars. Which two numbers are exactly 9 units from zero?",
  51: "Subtract 6 and divide by −5 to isolate the bars before making the two cases.",
  52: "Read |x − 2| as distance from 2. The included points are at most 3 units away.",
  53: "Divide both sides by −2 and reverse the inequality. Now decide whether a distance greater than 7 goes inside or outside the endpoints.",
  54: "Use a = 1, b = −7, c = 15. Square b before you subtract 4ac.",
  55: "The missing x term means b = 0. Include that zero when computing the discriminant.",
  57: "Move the constant away from x² before taking square roots. Remember the two signs.",
  58: "Half of −16 is −8. Use its square to complete the square and see why i appears.",
  59: "Divide every term by 9 before completing the square.",
  60: "Move x − 5 to the left. Once the right side is zero, look for two numbers whose product is ac and whose sum is the middle coefficient.",
  62: "Write 27 as 3³. Match x³ − 3³ with the difference-of-cubes pattern before trying to solve.",
  63: "Group the cubic and squared terms, then the linear and constant terms. The same binomial appears in both groups.",
  64: "Set each factor equal to zero. The exponent on that factor tells you whether the graph crosses or turns.",
  68: "Both sides are principal square roots. Equate the radicands, then check that both are defined at your candidate.",
  69: "Since the left side is a principal square root, the right side must be ≥ 0. After squaring, test each candidate in the original.",
  74: "In Desmos, locate the two turning points. Use their x-values to mark where the graph changes direction.",
  75: "Start at x = 0, the first allowed input. Find its y-value before choosing another point.",
  76: "Set x + 3 equal to zero to find the center. The minus sign outside the root reflects the parent curve.",
  77: "Write y = |x − 4| − 1 to find the boundary. Set x − 4 equal to zero, then plug in that x to get the vertex’s y-coordinate.",
  78: "Sketch the boundary before shading. The ≥ sign includes the boundary and shades above it.",
  84: "Set x + 1 = −23 and solve for the input x.",
  87: "Find where f(x) is zero before simplifying g(x)/f(x). Those inputs are excluded by the original quotient.",
  88: "In h ∘ g, g takes the input first. Replace every x in h(x) with g(x).",
  90: "Evaluate f at 8 first. Use that result as the input to g.",
};

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    announce("Browser storage is unavailable. Keep this tab open to retain your work.");
  }
}

function announce(message) { elements.status.textContent = message; }
function scrub(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}
function external(href, label) {
  return `<a href="${scrub(href)}" target="_blank" rel="noopener noreferrer">${scrub(label)} ${icon("external")}</a>`;
}
function sourceCitation(id, label, page) {
  const source = sourceById.get(id);
  if (hasOriginals && source?.original) {
    return external(source.original + (page ? "#page=" + page : ""), label);
  }
  if (!source) return scrub(label);
  const citation = "#source-" + id + (page ? "?page=" + page : "");
  return `<a href="${scrub(citation)}">${scrub(label)}</a>`;
}
function topicFor(id) {
  return topics.find((topic) => topic.questions.some((question) => question.id === id));
}
function currentContext(topic) { return practiceItem?.context ?? (practiceItem ? "" : topic.context); }
function moveFocus(id) {
  const element = document.getElementById(id);
  if (element) element.focus({ preventScroll: true });
}

function renderNavigation(topic) {
  const search = elements["question-query"].value.trim().toLowerCase();
  const id = /^#?\s*(\d+)$/.exec(search);
  const matching = id
    ? topics.filter((option) => option.questions.some((q) => q.id === Number(id[1])))
    : topics.filter((option) => (option.title + " " + option.originalTitle).toLowerCase().includes(search));
  elements["topic-list"].innerHTML = matching.length ? matching.map((option) => {
    const first = option.questions[0].id;
    const last = option.questions.at(-1).id;
    const target = id ? Number(id[1]) : first;
    return `<a class="topic-link" href="#question-${target}" ${option === topic ? 'aria-current="true"' : ""}>${scrub(option.title)} <span class="topic-range">${first}–${last}</span></a>`;
  }).join("") : `<p class="empty">${id ? "That question is outside the assigned review." : "No matching topic. Try a question number."}</p>`;
  const completed = new Set(state.reviewed).size;
  elements["progress-summary"].innerHTML = `
    <div class="progress-track" aria-hidden="true"><span style="width:${completed / questions.length * 100}%"></span></div>
    <span>${completed} of ${questions.length} reviewed</span>`;
}

function relevantExplanations(topic) {
  const matching = topic.explanations.filter((line) => {
    const groups = [...line.matchAll(/(?:Questions?\s+|#)(\d+)(?:–(\d+))?/gi)];
    return groups.some(([, first, last]) => current.id >= Number(first) && current.id <= Number(last || first));
  });
  return [...matching, ...topic.explanations.filter((line) => !matching.includes(line))];
}

function relevantVideos(topic) {
  const match = (video) => [...video.cue.matchAll(/#(\d+)(?:–(\d+))?/g)]
    .some(([, first, last]) => current.id >= Number(first) && current.id <= Number(last || first));
  return [...topic.videos].sort((a, b) => Number(match(b)) - Number(match(a)));
}

function getHint(topic) {
  if (practiceItem) return practiceMoves.get(current.id).first;
  if (firstMoves[current.id]) return firstMoves[current.id];
  const text = relevantExplanations(topic)[0];
  return text.split(/(?<=[.!?])\s+(?=[A-Z])/).slice(0, 2).join(" ");
}

function formatMath(text) {
  return scrub(text).replace(/\^\(([^()]+)\)|\^(\d+)/g, (_, grouped, integer) => `<sup>${grouped ?? integer}</sup>`);
}

const guidePointTables = {
  73: {step: 1, pairs: [[-5, -5], [-4, -3], [-3, -1], [-2, -3], [-1, -5]]},
  78: {step: 1, pairs: [[-4, 3], [-2, 4], [0, 5], [2, 4], [4, 3]]},
};

function workTable(label, columns, rows) {
  const headers = columns.map(column => `<th scope="col">${scrub(column)}</th>`).join("");
  const body = rows.map(row => `<tr>${row.map(value => `<td>${formatMath(String(value))}</td>`).join("")}</tr>`).join("");
  return `<table class="work-table" aria-label="${scrub(label)}"><thead><tr>${headers}</tr></thead><tbody>${body}</tbody></table>`;
}

function writtenMath(lines) {
  if (!lines.length) return "";
  if (lines[0] === "Zero | Multiplicity | Effect") {
    const [columns, ...rows] = lines.map(line => line.split(" | "));
    return workTable("Zeros and their graph behavior", columns, rows);
  }
  return `<div class="math-work">${lines.map(line => `<div>${formatMath(line)}</div>`).join("")}</div>`;
}

function renderSteps(steps, pointTable) {
  return `<ol class="example-steps">
    ${steps.map(([title, explanation, ...math], index) => `
      <li class="example-step">
        <h5>${scrub(title)}</h5>
        <p>${scrub(explanation)}</p>
        ${writtenMath(math)}
        ${index === pointTable?.step ? workTable("Coordinates to plot", ["x", "y"], pointTable.pairs) : ""}
      </li>`).join("")}
  </ol>`;
}

function workedExample(example) {
  return `<article class="walkthrough" aria-labelledby="example-title">
    <header class="example-intro">
      <h4 id="example-title">${scrub(example.title)}</h4>
      <p class="example-prompt">${formatMath(example.prompt)}</p>
      <p>${scrub(example.meaning)}</p>
    </header>
    ${renderSteps(example.steps, example.pointTable)}
    ${example.plot ? `<figure class="example-graph">
      <canvas id="walkthrough-graph" width="540" height="330" data-plot="${scrub(example.plot)}" aria-hidden="true"></canvas>
      <figcaption>${scrub(example.caption)}</figcaption>
    </figure>` : ""}
    <section class="example-transfer" aria-labelledby="try-your-turn">
      <h5 id="try-your-turn">${practiceItem ? "Use this on your practice problem" : `Your turn · Question #${current.id}`}</h5>
      <p>${scrub(practiceItem ? practiceMoves.get(current.id).first : example.transfer)}</p>
      <button class="button" data-action="back-to-problem">${icon("prev")} Back to ${practiceItem ? "practice" : `question #${current.id}`}</button>
    </section>
  </article>`;
}

function moreGuidance(topic, firstMove, specificGuidance) {
  const hint = specificGuidance ? firstMoves[current.id] : getHint(topic);
  const guidance = specificGuidance ?? (practiceItem ? [practiceMoves.get(current.id).next] : relevantExplanations(topic));
  const paragraphs = [...new Set([hint, ...guidance])].filter(text => text && text !== firstMove);
  const referenceLinks = topic.references.map((ref) => {
    const id = ref.url.split("#")[1];
    const source = sources.find((item) => item.id.replaceAll(".", "") === id);
    if (source) return `<a href="#source-${source.id}">${scrub(ref.name)}</a>`;
    return hasOriginals || /^https?:\/\//.test(ref.url) ? external(ref.url, ref.name) : scrub(ref.name);
  }).join("");
  return `<details class="written-walkthrough more-guidance">
    <summary>More guidance</summary>
    ${paragraphs.map(text => `<p>${scrub(text)}</p>`).join("")}
    <div class="reference-links">${referenceLinks}</div>
  </details>`;
}

function renderHelp(topic) {
  const example = window.walkthroughs[current.id];
  const guideLesson = !practiceItem && window.guideLessons[current.id];
  const original = !practiceItem && example.original;
  let content;
  if (helpMode === "understand" && guideLesson) {
    const [sourceId, page] = guideLesson.reference;
    const source = sourceById.get(sourceId);
    const guidance = moreGuidance(topic, guideLesson.intro, [guideLesson.steps[0][1]]);
    const board = window.whiteboardVideo.has(current.id)
      ? window.whiteboardVideo.render(current.id, guidance)
      : `<div class="question-explainer"><h4>What to write first</h4><p>${scrub(guideLesson.intro)}</p></div>${guidance}`;
    const graphDescriptions = {
      48: "Long division by a + 2. The three subtractions leave 4a², then −6a, then −8. The quotient above the bracket is a² + 4a − 6.",
      49: "Synthetic division with 8 outside. The coefficients are 1, 0, −64, −7, 61. The bottom row gives quotient coefficients 1, 8, 0, −7 and remainder 5.",
      52: "A number line with a closed segment from −1 to 5, including both endpoints.",
      53: "Open endpoints at −3 and 4 with rays extending left of −3 and right of 4.",
      70: "A square-root curve starting at (9, 0) and falling through (10, −2) and (13, −4).",
      71: "An upward-opening parabola with vertex (−7, −2) passing through (−10, 1) and (−4, 1).",
      72: "An upward-opening parabola with vertex (5, −3) and axis of symmetry x = 5.",
      73: "A downward-opening V with vertex (−3, −1) and arms falling two units per unit away from the vertex.",
      74: "A cubic crossing (1, 0), reaching a local maximum at (2, 4) and touching the x-axis at the local minimum (4, 0).",
      75: "An increasing square-root curve starting at the included endpoint (0, 4) and passing through (4, 5).",
      76: "A decreasing cube-root curve passing through its center (−3, −6) and extending in both directions.",
      78: "A solid downward-opening V with vertex (0, 5), with the area above the boundary shaded.",
    };
    const graph = graphDescriptions[current.id];
    const classLabel = guideLesson.referenceLabel || (sourceId === "lesson-6.1" ? "Practice the root arithmetic" : "Class reference");
    content = `${board}
      <details class="written-walkthrough">
        <summary>Read the written solution for question ${current.id}</summary>
        ${renderSteps(guideLesson.steps, guidePointTables[current.id])}
        ${graph ? `<figure class="guide-plot"><img src="site/media/guide-${current.id}-graph.png" alt="${scrub(graph)}"></figure>` : ""}
      </details>
      <p class="reference-links radical-reference">${sourceCitation(sourceId, classLabel + " · " + source.title.trim() + ", p. " + page, page)}</p>`;
  } else if (helpMode === "understand" && original) {
    const { source, page, label } = original.reference;
    const pattern = original.patternReference;
    content = `${window.whiteboardVideo.render(current.id, moreGuidance(topic, undefined, original.guidance))}
      <details class="written-walkthrough">
        <summary>${scrub(original.title)}</summary>
        ${renderSteps(original.steps, original.pointTable)}
        ${current.id === 77 ? '<figure class="guide-plot"><img src="site/media/inequality-77-graph.png" alt="A dashed V with vertex (4, −1). At each x, the shading lies below the dashed boundary and includes the origin. The point (4, 0) is outside the shaded area."></figure>' : ""}
      </details>
      <p class="reference-links radical-reference">${sourceCitation(source, label, page)} ${pattern ? sourceCitation(pattern.source, pattern.label, pattern.page) : ""}</p>`;
  } else if (helpMode === "understand") {
    const firstMove = practiceItem ? practiceMoves.get(current.id).first : (firstMoves[current.id] || example.transfer);
    content = `<div class="question-explainer">
      ${practiceItem ? `<h4>${scrub(example.title)}</h4>` : `<h4>What is this asking?</h4>
        <p>The square-root bar covers all of 243a²⁵. The 25 means there are 25 factors of a. Simplifying means writing the same value with as few factors as possible left under the bar. Start with the number, then look for pairs among the letters.</p>
        <h4>What to write first</h4>`}
      <p>${scrub(firstMove)}</p>
    </div>
    ${moreGuidance(topic, firstMove)}`;
  } else if (helpMode === "example") {
    content = current.id === 1 && !practiceItem
      ? `${window.whiteboardVideo.render(current.id)}
        <details class="written-walkthrough self-paced-notebook">
          <summary>Step through the notebook yourself</summary>
          ${window.radicalsSlides.render()}
        </details>
        <details class="written-walkthrough">
          <summary>Read a similar worked example · √(432x⁹)</summary>
          ${workedExample(example)}
        </details>
        <p class="reference-links radical-reference">${sourceCitation("lesson-6.1", "Class practice · Lesson 6.1, p. 1, #8 and #14", 1)} ${sourceCitation("rational-equations-activity", "See square factors taken out · Operations With Radicals, p. 2, #1", 2)}</p>
        <div class="reference-links radical-reference">
          ${external("https://openstax.org/books/elementary-algebra-2e/pages/9-2-simplify-square-roots#fs-id1169596377846", "See the number and variable steps together · OpenStax, Example 9.16")}
          ${external("https://www.purplemath.com/modules/radicals.htm", "See how pairs come out of a square root · Purplemath")}
        </div>`
      : workedExample(example);
  } else {
    content = `<ul class="help-links">${relevantVideos(topic).map((video) =>
      `<li>${video.cue ? `<p>${scrub(video.cue)}</p>` : ""}${video.links.map((link) => external(link.url, link.name)).join("")}</li>`
    ).join("")}</ul>`;
  }
  return `<aside class="help" aria-labelledby="help-title">
    <h3 id="help-title">${icon("bulb")} Get unstuck</h3>
    <div class="help-tabs" role="group" aria-label="Kind of help">
      ${[["understand", "Start here"], ["example", "Worked example"], ["video", "Videos"]].map(([key, label]) =>
        `<button class="help-tab" type="button" data-action="help-${key}" aria-pressed="${helpMode === key}">${label}</button>`).join("")}
    </div>
    <div class="help-pane">${content}</div>
  </aside>`;
}

function renderStudy() {
  const topic = topicFor(current.id);
  const hasWhiteboard = !practiceItem && window.whiteboardVideo.has(current.id);
  elements.lesson.classList.toggle("whiteboard-question", hasWhiteboard);
  elements.lesson.classList.toggle("lesson-q1", hasWhiteboard && current.id === 1);
  elements.lesson.classList.toggle("guide-solutions", hasWhiteboard && (window.guideLessons[current.id] || [50, 62].includes(current.id)));
  renderNavigation(topic);
  const position = questions.indexOf(current);
  const before = questions[position - 1];
  const after = questions[position + 1];
  const reviewed = state.reviewed.includes(current.id);
  const currentTitle = practiceItem ? `Practice for #${current.id}` : `Question #${current.id}`;
  const equation = practiceItem ? practiceItem.prompt : current.text;
  const equationMarkup = current.id === 1 && !practiceItem
    ? '<math><msqrt><mrow><mn>243</mn><msup><mi>a</mi><mn>25</mn></msup></mrow></msqrt></math>'
    : formatMath(equation);
  const qNote = current.id === 87 && !practiceItem ? "Printed as the second #85 in the worksheet." : "";
  const context = currentContext(topic);
  const directions = practiceItem ? "" : current.id === 1 ? "Simplify each expression." : current.directions;
  const guideLink = originalGuide
    ? `<a class="button page-link" href="${scrub(originalGuide)}" target="_blank" rel="noopener noreferrer">${icon("book")} Study guide PDF ${icon("external")}</a>`
    : `<a class="button page-link" href="#source-final-guide">${icon("book")} Study guide source</a>`;
  const pageCitation = originalGuide
    ? external(originalGuide + "#page=" + current.page, "PDF page " + current.page)
    : `<span class="problem-source">Study guide, p. ${current.page}</span>`;
  elements.lesson.innerHTML = `
    <div class="lesson-top"><h2 id="lesson-title" tabindex="-1">${scrub(topic.title)}</h2>
      ${guideLink}
    </div>
    <nav class="question-list" aria-label="Questions in this lesson">${topic.questions.map((question) =>
      `<a class="question-chip ${state.reviewed.includes(question.id) ? "done" : ""}" href="#question-${question.id}"
          ${current.id === question.id ? 'aria-current="page"' : ""}
          aria-label="Question ${question.id}${state.reviewed.includes(question.id) ? ", reviewed" : ""}">${question.id}</a>`
    ).join("")}</nav>
    ${window.guideWarmup(topics.indexOf(topic), topic.warmup)}
    <div class="study-work">
      <article class="problem">
        <div class="problem-head">
          <h3 id="problem-title" tabindex="-1">${currentTitle}</h3>
          ${practiceItem ? "" : pageCitation}
        </div>
        ${context ? `<p class="question-note">${scrub(context)}</p>` : ""}
        ${directions ? `<p class="question-note">${scrub(directions)}</p>` : ""}
        ${qNote ? `<p class="question-note">${qNote}</p>` : ""}
        <p class="equation ${[1, 3, 4, 5].includes(topics.indexOf(topic)) && !practiceItem ? "expression" : ""}">${equationMarkup}</p>
        ${answerVisible && practiceItem ? `<p class="practice-check"><strong>Answer check</strong><br>${formatMath(practiceItem.answer)}</p>` : ""}
        <div class="work-actions">
          ${practiceItem
            ? `<button class="button soft" data-action="generate">${icon("repeat")} Another problem</button>
               <button class="button light" data-action="check-answer" aria-expanded="${answerVisible}">${answerVisible ? "Hide check" : "Show answer check"}</button>
               <button class="button light" data-action="original">${icon("prev")} Original question</button>`
            : `<button class="button soft" data-action="generate">${icon("repeat")} Try a similar problem</button>
               <button class="button light" data-action="review" aria-pressed="${reviewed}">${icon("check")} ${reviewed ? "Reviewed" : "Mark reviewed"}</button>
               ${hasWhiteboard ? `<button class="button light" data-action="open-whiteboard">${icon("play")} Whiteboard video</button>` : ""}`}
        </div>
      </article>
      ${renderHelp(topic)}
    </div>
    <nav class="pager" aria-label="Question order">
      ${before ? `<a class="button" href="#question-${before.id}">${icon("prev")} Question ${before.id}</a>` : `<button class="button" disabled>${icon("prev")} Previous question</button>`}
      ${after ? `<a class="button" href="#question-${after.id}">Question ${after.id} ${icon("arrow")}</a>` : `<button class="button" disabled>Last assigned question</button>`}
    </nav>`;
  window.drawWalkthroughGraph();
  window.radicalsSlides.mount();
  window.whiteboardVideo.mount(current.id);
}

function normalizeSourceSearch(value) {
  return value.toLowerCase().replace(/[-_\s]+/g, " ").trim();
}

function sourceEntry(source, search, selected, page) {
  const metadata = normalizeSourceSearch([source.title, source.role, source.id, source.extent].join(" "));
  const metadataMatch = search.split(" ").every((term) => metadata.includes(term));
  const index = source.pages ?? [];
  if (!metadataMatch && !(hasOriginals && index.some((parts) => normalizeSourceSearch(parts.join(" ")).includes(search)))) return "";
  const entryId = "source-entry-" + scrub(source.id);
  const description = `<small>${scrub(source.role)} · ${scrub(source.extent)}${page ? " · Cited page " + page : ""}</small>`;
  if (hasOriginals && source.original) {
    return `<details class="source-entry" id="${entryId}" ${selected ? "open" : ""}>
      <summary>${scrub(source.title)}</summary>
      ${description}
      <div class="source-body">${sourceCitation(source.id, page ? "Open original, p. " + page : "Open original", page)}</div>
    </details>`;
  }
  return `<article class="source-entry" id="${entryId}">
    <h2 class="source-title" tabindex="-1">${scrub(source.title)}</h2>
    ${description}
    ${source.id === "final-guide" ? '<div class="source-body"><a href="#study">Open the study guide</a></div>' : ""}
  </article>`;
}

function renderSourceResults(search, selected = "", page) {
  const query = normalizeSourceSearch(search);
  const matches = sources.map((source) => {
    const isSelected = selected === source.id;
    return sourceEntry(source, query, isSelected, isSelected ? page : undefined);
  }).filter(Boolean);
  document.getElementById("source-count").textContent = matches.length + (matches.length === 1 ? " source" : " sources");
  document.getElementById("source-results").innerHTML = matches.join("") || '<p class="empty">Try a lesson number or a different keyword.</p>';
}

function renderSources(selected, page) {
  const intro = hasOriginals
    ? "Search by title or content, then open the original document."
    : 'Search course materials by title or lesson number. The <a href="#study">study guide</a> includes all assigned questions. Original class files are available in the full local copy.';
  elements["secondary-view"].innerHTML = `
    <h1 id="view-title" tabindex="-1">Course sources</h1>
    <p>${intro}</p>
    <div class="search-box source-search">
      ${icon("search")}<input type="search" id="source-query" aria-label="Search course sources" placeholder="${hasOriginals ? "Search course materials" : "Find a title or lesson number"}" value="${scrub(selected || "")}">
    </div>
    <div id="source-count" class="source-count" aria-live="polite"></div>
    <div id="source-results"></div>`;
  renderSourceResults(selected || "", selected, page);
  if (selected) document.getElementById("source-entry-" + selected)?.querySelector("summary, .source-title").focus();
}

function renderRoute() {
  elements.lesson.querySelector("video")?.pause();
  window.radicalsSlides.stop();
  const route = location.hash.slice(1) || "review";
  const id = Number(/^question-(\d+)$/.exec(route)?.[1]);
  const next = questionById.get(id);
  const [path, query] = route.split("?", 2);
  const sourceRoute = path.startsWith("source-");
  const source = sourceRoute ? sourceById.get(path.slice(7)) : undefined;
  const citedPage = Number(new URLSearchParams(query).get("page"));
  const sourcePage = Number.isSafeInteger(citedPage) && citedPage > 0 && citedPage <= Number.parseInt(source?.extent, 10) ? citedPage : undefined;
  const reviewRoute = /^review(?:-(\d+))?$/.exec(route);
  const previousView = activeView;
  activeView = route === "sources" || sourceRoute ? "sources" : reviewRoute ? "review" : "study";
  const review = activeView === "review";
  if (previousView !== activeView || reviewRoute?.[1]) elements["question-query"].value = "";
  document.getElementById("index-heading").textContent = review ? "Concept lessons" : "Question topics";
  const searchLabel = review ? "Find a lesson or concept" : "Find a topic or question number";
  elements["question-query"].setAttribute("aria-label", searchLabel);
  elements["question-query"].placeholder = review ? "Find a concept" : "Find a topic or #";
  elements["topic-list"].setAttribute("aria-label", review ? "Concept lessons" : "Study guide topics");
  elements.lesson.classList.toggle("concept-review", review);
  elements.lesson.setAttribute("aria-label", review ? "Current concept lesson" : "Current question");
  if (previousView !== activeView || reviewRoute) {
    elements["topic-controls"].classList.remove("open");
    elements["topic-toggle"].setAttribute("aria-expanded", "false");
    elements["topic-toggle"].setAttribute("aria-label", "Show topics");
  }
  for (const link of document.querySelectorAll("[data-view]")) {
    if (link.dataset.view === activeView || (link.dataset.view === "workspace" && activeView !== "sources")) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  elements["study-layout"].hidden = activeView === "sources";
  elements["secondary-view"].hidden = activeView !== "sources";
  if (activeView === "sources") renderSources(source?.id, sourcePage);
  else if (review) {
    elements.lesson.classList.remove("whiteboard-question", "lesson-q1", "guide-solutions");
    window.conceptReview.render(Number(reviewRoute[1]));
    if (focusQuestion) {
      moveFocus("review-title");
      elements.lesson.scrollIntoView({block: "start"});
    }
  } else {
    if (next) {
      current = next;
      elements["question-query"].value = "";
      state.last = current.id;
      persist();
      practiceItem = null;
      answerVisible = false;
      helpMode = current.id === 1 ? "example" : "understand";
      if (current.id === 1) window.radicalsSlides.reset();
    }
    renderStudy();
    if (next) {
      if (focusQuestion) {
        moveFocus("problem-title");
        elements["topic-controls"].classList.remove("open");
        elements["topic-toggle"].setAttribute("aria-expanded", "false");
        elements["topic-toggle"].setAttribute("aria-label", "Show study guide topics");
      }
      elements.lesson.scrollIntoView({ block: "start" });
    }
  }
  if (focusQuestion && activeView === "sources" && !source) moveFocus("view-title");
  focusQuestion = false;
}

function newPractice() {
  const previous = practiceItem;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    practiceItem = window.makePractice(current.id);
    if (previous?.prompt !== practiceItem.prompt || previous?.context !== practiceItem.context) break;
  }
  answerVisible = false;
}

elements["topic-toggle"].addEventListener("click", () => {
  const open = elements["topic-controls"].classList.toggle("open");
  elements["topic-toggle"].setAttribute("aria-expanded", String(open));
  elements["topic-toggle"].setAttribute("aria-label", open ? "Hide topics" : "Show topics");
});
elements["question-query"].addEventListener("input", () => {
  if (activeView === "review") window.conceptReview.navigation();
  else renderNavigation(topicFor(current.id));
});
elements["question-search"].addEventListener("submit", (event) => {
  event.preventDefault();
  elements["topic-list"].querySelector("a")?.click();
});

document.addEventListener("input", (event) => {
  const { id, value } = event.target;
  if (id === "source-query") renderSourceResults(value);
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
    const href = link.getAttribute("href");
    if (href === "#workspace") {
      event.preventDefault();
      const workspace = document.getElementById("workspace");
      workspace.focus({ preventScroll: true });
      workspace.scrollIntoView({ block: "start" });
    } else {
      focusQuestion = true;
      if (href === location.hash) {
        event.preventDefault();
        renderRoute();
      } else if (href === "#study" || href === "#sources" || href.startsWith("#source-")) {
        window.scrollTo(0, 0);
      }
    }
  }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "open-whiteboard") {
    if (!document.getElementById("whiteboard-title")) {
      helpMode = current.id === 1 ? "example" : "understand";
      renderStudy();
    }
    const title = document.getElementById("whiteboard-title");
    title?.focus({ preventScroll: true });
    title?.scrollIntoView({ block: "start" });
    return;
  }
  if (action === "back-to-problem") {
    moveFocus("problem-title");
    document.querySelector(".problem")?.scrollIntoView({ block: "start" });
    return;
  }
  if (action === "generate") newPractice();
  else if (action === "original") { practiceItem = null; answerVisible = false; }
  else if (action === "check-answer") answerVisible = !answerVisible;
  else if (action === "review") {
    const index = state.reviewed.indexOf(current.id);
    if (index >= 0) state.reviewed.splice(index, 1);
    else state.reviewed.push(current.id);
    state.last = current.id;
    persist();
    announce(index < 0 ? `Question ${current.id} marked reviewed.` : `Question ${current.id} marked for review.`);
  } else if (action.startsWith("help-")) helpMode = action.slice(5);
  renderStudy();
  if (action === "generate" || action === "original") moveFocus("problem-title");
  else document.querySelector(`[data-action="${action}"]`)?.focus();
});

window.addEventListener("hashchange", renderRoute);
const footerGuide = elements["footer-guide"];
footerGuide.href = originalGuide || "#study";
if (!originalGuide) {
  footerGuide.removeAttribute("target");
  footerGuide.removeAttribute("rel");
  footerGuide.textContent = "Open study guide";
}
renderRoute();
