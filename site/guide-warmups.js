"use strict";

window.guideWarmup = (() => {
  // Sample the inverse parent curves by their output so the curve stays smooth at zero.
  const parents = [
    { name: "Linear", formula: "y = x", shape: "A straight line rises one unit for every step right.", points: [[-1,-1],[0,0],[1,1]], limit: 4.2, curve: t => [t,t] },
    { name: "Absolute value", formula: "y = |x|", shape: "Two straight arms meet at a sharp corner at the origin.", points: [[-2,2],[0,0],[2,2]], limit: 4.2, curve: t => [t,Math.abs(t)] },
    { name: "Quadratic", formula: "y = x²", shape: "A smooth U turns at the origin. Its two sides mirror each other.", points: [[-2,4],[0,0],[2,4]], limit: Math.sqrt(4.4), curve: t => [t,t*t] },
    { name: "Cubic", formula: "y = x³", shape: "An increasing S-shaped curve flattens as it passes through the origin.", points: [[-1,-1],[0,0],[1,1]], limit: Math.cbrt(4.4), curve: t => [t,t**3] },
    { name: "Square root", formula: "y = √x", shape: "Start with a closed endpoint at the origin. The curve rises and flattens to its right.", points: [[0,0],[1,1],[4,2]], limit: Math.sqrt(4.4), curve: t => [t*t,t], endpoint: true },
    { name: "Cube root", formula: "y = ∛x", shape: "An increasing S-shaped curve climbs steeply through the origin and flattens farther out.", points: [[-1,-1],[0,0],[1,1]], limit: Math.cbrt(4.4), curve: t => [t**3,t] },
  ];

  function sketch(parent, index) {
    const { name, formula, shape, points, limit, curve, endpoint } = parent;
    const start = endpoint ? 0 : -limit;
    const scale = 12;
    const map = ([x,y]) => [(x*scale).toFixed(2),(-y*scale).toFixed(2)];
    const path = Array.from({length: 65}, (_, i) => {
      const [x,y] = map(curve(start + (limit-start)*i/64));
      return (i ? "L" : "M") + x + " " + y;
    }).join(" ");
    const ticks = [-4,-3,-2,-1,1,2,3,4].map(n => {
      const v = n*scale;
      return `M${v} -1.7v3.4 M-1.7 ${v}h3.4`;
    }).join(" ");
    const arrow = `warmup-parent-arrow-${index}`;
    const dots = points.map(point => {
      const [x,y] = map(point);
      return `<circle cx="${x}" cy="${y}" r="2.15"/>`;
    }).join("");
    const anchors = points.map(([x,y]) => `(${x}, ${y})`.replaceAll("-", "−")).join(", ");
    return `<figure class="warmup-graph">
      <figcaption><strong>${name}</strong> <span>${formula}</span></figcaption>
      <svg viewBox="-63 -63 126 126" role="img" aria-label="${name} parent graph. ${shape}">
        <defs><marker id="${arrow}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="5.3" markerHeight="5.3" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" stroke-width="1.7"/></marker></defs>
        <g class="warmup-axes"><path d="M-58 0H57 M0 57V-57 M54 -2L57 0L54 2 M-2 -54L0 -57L2 -54"/><path d="${ticks}"/></g>
        <g class="warmup-axis-labels"><text x="56" y="10">x</text><text x="4" y="-53">y</text><text x="11" y="8">1</text></g>
        <path class="warmup-curve" d="${path}" marker-end="url(#${arrow})" ${endpoint ? "" : `marker-start="url(#${arrow})"`}/>
        <g class="warmup-points">${dots}</g>
      </svg>
      <p>${shape}</p><p class="warmup-anchors">${anchors}</p>
    </figure>`;
  }

  const items = {
    2: {
      title: "Powers of i", page: 2, source: "lesson-4.4", classPage: 1, label: "4.4 Pure Imaginary Numbers, p. 1",
      hint: "Start with the definition of i. Multiply your answer by i to fill the next blank.",
      reveal: "Check the four powers",
      answer: () => `<dl class="warmup-rules">
        <dt>First power</dt><dd>i = √(−1)</dd>
        <dt>Second power</dt><dd>i² = −1</dd>
        <dt>Third power</dt><dd>i³ = i² · i = −i</dd>
        <dt>Fourth power</dt><dd>i⁴ = (i²)² = 1</dd>
        </dl><p>Multiply by i once more and you’re back at i. For a larger power, remove groups of four. For example, i¹⁴ = (i⁴)³ · i² = −1.</p>`,
    },
    4: {
      title: "Special factoring patterns", page: 3, source: "lesson-5.2", classPage: 1, label: "5.2 Factoring Polynomials, p. 1",
      hint: "Write the factors for a² − b², a³ + b³, and a³ − b³. Leave space for a three-term factor in each cube pattern.",
      reveal: "Check the three identities",
      answer: () => `<dl class="warmup-rules">
        <dt>Difference of squares</dt><dd>a² − b² = (a + b)(a − b)</dd>
        <dt>Sum of cubes</dt><dd>a³ + b³ = (a + b)(a² − ab + b²)</dd>
        <dt>Difference of cubes</dt><dd>a³ − b³ = (a − b)(a² + ab + b²)</dd>
        </dl><p>In both cube patterns, copy the original sign into the short factor. Reverse it for the middle term in the long factor. The last term is always +b². For x³ + 8, the bases are x and 2, so the factors are (x + 2)(x² − 2x + 4).</p>`,
    },
    7: {
      title: "The discriminant", page: 5, source: "unit-4-guide-v2", classPage: 4, label: "Unit 4 guide, p. 4, quadratic formula",
      hint: "Start from ax² + bx + c = 0. Which part of the quadratic formula sits under the square-root sign?",
      reveal: "Check the formula and root types",
      answer: () => `<p class="warmup-formula">d = b² − 4ac</p>
        <p>For the integer coefficients on the guide, read the sign first. If d is positive, also check whether it is a perfect square.</p>
        <dl class="warmup-rules">
        <dt>d &lt; 0</dt><dd>Two nonreal complex roots (the guide calls these imaginary roots).</dd>
        <dt>d = 0</dt><dd>One distinct rational root, repeated twice.</dd>
        <dt>d &gt; 0, perfect square</dt><dd>Two distinct rational roots.</dd>
        <dt>d &gt; 0, not a perfect square</dt><dd>Two distinct irrational roots.</dd>
        </dl><p>For x² − 2x − 1 = 0, d = (−2)² − 4(1)(−1) = 8. Eight is positive and lies between 4 and 9, so the two roots are real and irrational.</p>`,
    },
    10: {
      title: "Six parent graphs", page: 8, source: "lesson-3.3", classPage: 1, label: "3.3 Identifying Transformations, p. 1",
      hint: "Draw six pairs of axes and write one equation above each. Mark (0, 0) first, then use another point to set each shape.",
      reveal: "Compare the six sketches",
      answer: () => `<p>Each tick is one unit. Follow the arrows from the marked points to see how the graph continues.</p>
        <div class="warmup-graphs">${parents.map(sketch).join("")}</div>`,
    },
  };

  return (topicIndex, prompt) => {
    const item = items[topicIndex];
    if (!item || !prompt) return "";
    const escapedPrompt = prompt.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return `<details class="warmup guide-warmup"><summary>Warm-up · ${item.title}</summary>
      <p>${escapedPrompt}</p><p>${item.hint}</p>
      <details class="warmup-check"><summary>${item.reveal}</summary>${item.answer()}</details>
      <p class="warmup-references">${sourceCitation("final-guide", "Study guide, p. " + item.page, item.page)}
      ${sourceCitation(item.source, item.label, item.classPage)}</p>
    </details>`;
  };
})();
