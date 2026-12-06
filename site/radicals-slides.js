"use strict";

window.radicalsSlides = (() => {
  const n = (value) => `<mn>${value}</mn>`;
  const op = (symbol) => `<mo>${symbol}</mo>`;
  const a = "<mi>a</mi>";
  const root = (content) => `<msqrt><mrow>${content}</mrow></msqrt>`;
  const power = (exponent) => `<msup>${a}${n(exponent)}</msup>`;
  const squared = (content) => `<msup><mrow>${op("(")}${content}${op(")")}</mrow>${n(2)}</msup>`;
  const equals = op("=");
  const times = op("·");
  const original = root(n(243) + power(25));
  const factoredNumber = root(n(81) + times + n(3) + power(25));
  const nineOutside = n(9) + root(n(3) + power(25));
  const factoredPower = n(9) + root(power(24) + times + n(3) + a);
  const answer = n(9) + power(12) + root(n(3) + a);
  const line = (math) => `<div class="board-equation"><math>${math}</math></div>`;
  const equality = (left, right) => `<div class="board-equation board-equality"><math>${left}</math><math>${equals + right}</math></div>`;
  const slides = [
    {
      title: "What does question 1 want?",
      lead: "Copy the whole expression. The square-root bar covers both 243 and a²⁵. To simplify, take out factors whose square roots you can find.",
      ink: line(original),
      description: "The square root of the entire product of 243 and a to the 25th power.",
      takeaway: "Start with 243. Which perfect square divides it?",
    },
    {
      title: "Find a square inside 243",
      lead: "The digits of 243 add to 9, so 3 divides 243. That leaves 81, which is 9 × 9. Write 81 · 3 in place of 243.",
      ink: line(n(243) + op("÷") + n(3) + equals + n(81)) + line(original + equals + factoredNumber),
      description: "243 divided by 3 equals 81. The square root of 243 a to the 25th equals the square root of the product of 81, 3, and a to the 25th.",
      takeaway: "Check that 81 × 3 gives 243. Both factors still go under the bar.",
    },
    {
      title: "Take the square root of 81",
      lead: "The original square root is real for a ≥ 0. Both factors under the bar are then nonnegative, so you can take their square roots separately. The square root of 81 is 9.",
      ink: equality(factoredNumber, root(n(81)) + times + root(n(3) + power(25))) + line(equals + nineOutside),
      description: "Start with the square root of the product of 81 and 3 a to the 25th. Separate the two square roots and take the square root of 81. The result is 9 times the square root of 3 a to the 25th.",
      takeaway: "Write 9 in front. Keep 3 and a²⁵ together under the bar.",
    },
    {
      title: "Find a square inside a²⁵",
      lead: "Set one of the 25 copies of a aside. The other 24 split into two equal groups of 12. That makes a²⁴ a square.",
      ink: line(power(25) + equals + power(12) + times + power(12) + times + a) + line(nineOutside + equals + factoredPower),
      description: "a to the 25th is a to the 12th times a to the 12th times a. Rewrite 9 times the square root of 3 a to the 25th as 9 times the square root of a to the 24th times 3a.",
      takeaway: "Count 12 + 12 + 1 copies. Keep the single a beside the 3 under the bar.",
    },
    {
      title: "Take the square root of a²⁴",
      lead: "What multiplies by itself to give a²⁴? It’s a¹². Take that square root and multiply it by the 9 already in front.",
      ink: equality(factoredPower, n(9) + times + root(power(24)) + times + root(n(3) + a)) + line(equals + answer),
      description: "Start with 9 times the square root of the product of a to the 24th and 3a. Split their roots, keeping the 9 outside. The simplified result is 9 a to the 12th times the square root of 3a.",
      takeaway: "The square root of 3a stays. There are no more pairs of factors to pull out.",
    },
    {
      title: "Check your answer",
      lead: "A square root should give back the quantity under the original bar when you square it. Check both pieces of your answer.",
      ink: line(squared(n(9) + power(12)) + equals + n(81) + power(24)) + line(squared(root(n(3) + a)) + equals + n(3) + a) + line(n(81) + power(24) + times + n(3) + a + equals + n(243) + power(25)),
      description: "Squaring the outside factor gives 81 a to the 24th. Squaring the radical gives 3a. Multiplying gives the original 243 a to the 25th.",
      takeaway: "The squared result is 243a²⁵ and the answer is nonnegative for a ≥ 0. That’s the principal square root.",
    },
  ];

  let index = 0;
  let timer = null;
  let deck;

  function writtenSolution() {
    return `<details class="written-walkthrough"><summary>Read the written solution for question 1</summary>
        <ol class="notebook-lines">
          <li>Copy the question. For a real square root, a must be at least zero because a²⁵ has the same sign as a. ${line(original)}</li>
          <li>Rewrite 243 as 81 × 3. ${line(equals + factoredNumber)}</li>
          <li>Take the square root of 81. ${line(equals + nineOutside)}</li>
          <li>Split off 24 copies of a. ${line(equals + factoredPower)}</li>
          <li>Since a²⁴ = (a¹²)² and a¹² ≥ 0, take a¹² outside. ${line(equals + answer)}</li>
        </ol>
      </details>`;
  }

  function render() {
    return `<section class="radical-deck" aria-labelledby="radical-deck-title">
      <div class="deck-intro">
        <h4 id="radical-deck-title" tabindex="-1">Question 1 notebook</h4>
        <span class="deck-count" data-deck-count></span>
      </div>
      <div class="deck-page" data-deck-page></div>
      <div class="deck-controls">
        <button class="button" type="button" data-slide-action="previous">Previous step</button>
        <button class="button primary" type="button" data-slide-action="next">Next step</button>
        <button class="button deck-play" type="button" data-slide-action="play">Play slideshow</button>
      </div>
      <div class="slide-jumps" role="group" aria-label="Go to a notebook step">
        ${slides.map((slide, i) => `<button type="button" data-slide-index="${i}" aria-label="Step ${i + 1}, ${slide.title}">${i + 1}</button>`).join("")}
      </div>
      <p class="sr-only" data-slide-status role="status"></p>
    </section>`;
  }

  function show(announce = false) {
    const slide = slides[index];
    deck.querySelector("[data-deck-count]").textContent = `Step ${index + 1} of ${slides.length}`;
    deck.querySelector("[data-deck-page]").innerHTML = `<div class="deck-slide">
      <div class="deck-copy"><h5>${slide.title}</h5><p>${slide.lead}</p></div>
      <div class="notebook-work" role="img" aria-label="${slide.description}"><div aria-hidden="true">${slide.ink}</div></div>
      <p class="deck-takeaway">${slide.takeaway}</p>
    </div>`;
    deck.querySelector('[data-slide-action="previous"]').disabled = index === 0;
    deck.querySelector('[data-slide-action="next"]').disabled = index === slides.length - 1;
    deck.querySelector('[data-slide-action="play"]').textContent = timer ? "Pause slideshow" : index === slides.length - 1 ? "Replay slideshow" : "Play slideshow";
    for (const button of deck.querySelectorAll("[data-slide-index]")) {
      if (Number(button.dataset.slideIndex) === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    }
    if (announce) deck.querySelector("[data-slide-status]").textContent = `Step ${index + 1}: ${slide.title}`;
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function goTo(next) {
    index = Math.min(Math.max(next, 0), slides.length - 1);
    if (index === slides.length - 1) stop();
    show(true);
  }

  function mount() {
    stop();
    deck = document.querySelector(".radical-deck");
    if (!deck) return;
    show();
    window.lessonFullscreen?.mount(deck, {controls: deck.querySelector(".deck-intro")});
    const disclosure = deck.closest("details");
    disclosure?.addEventListener("toggle", () => {
      if (disclosure.open || !timer) return;
      stop();
      show();
    });
    deck.addEventListener("click", (event) => {
      const action = event.target.closest("[data-slide-action]")?.dataset.slideAction;
      const jump = event.target.closest("[data-slide-index]")?.dataset.slideIndex;
      if (action === "play") {
        if (timer) stop();
        else {
          if (index === slides.length - 1) index = 0;
          timer = setInterval(() => goTo(index + 1), 9500);
        }
        show();
        return;
      }
      if (!action && jump === undefined) return;
      stop();
      goTo(jump === undefined ? index + (action === "next" ? 1 : -1) : Number(jump));
      if (event.target.disabled) deck.querySelector('[data-slide-index][aria-current="step"]').focus();
    });
    deck.addEventListener("keydown", (event) => {
      if (!event.target.matches("[data-slide-action], [data-slide-index]") ||
        !["ArrowLeft", "ArrowRight"].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      stop();
      goTo(index + (event.key === "ArrowRight" ? 1 : -1));
      if (document.activeElement.disabled) deck.querySelector('[data-slide-index][aria-current="step"]').focus();
    });
  }

  return { render, writtenSolution, mount, stop, reset() { stop(); index = 0; } };
})();
