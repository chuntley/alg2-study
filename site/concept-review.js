"use strict";

window.conceptReview = (() => {
  const lessons = [...window.reviewLessons].sort((a, b) => a.id - b.id);
  const storageKey = "algebra2-concept-review-v1";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  const completed = new Set(lessons.filter(lesson => saved.completed?.includes?.(lesson.id)).map(lesson => lesson.id));
  const positions = {};
  for (const lesson of lessons) {
    const previous = saved.positions?.[lesson.id];
    // The first graph review had seven chapters. Its last two follow the new plotting step.
    const chapter = typeof previous === "string" ? lesson.steps.findIndex(([title]) => title === previous)
      : lesson.id === 11 && (previous === 5 || previous === 6) ? previous + 1 : previous;
    positions[lesson.id] = Number.isInteger(chapter) && lesson.steps[chapter] ? chapter : 0;
  }
  let current = lessons.find(item => item.id === saved.last) || lessons[0];

  function save() {
    try {
      const chapterNames = Object.fromEntries(lessons.map(lesson => [lesson.id, lesson.steps[positions[lesson.id]][0]]));
      localStorage.setItem(storageKey, JSON.stringify({last: current.id, completed: [...completed], positions: chapterNames}));
    } catch {}
  }

  // Each row points guide questions to the first useful chapter for that task.
  const guideChapters = [
    [1, 1, [1]], [1, 3, [2, 3]], [1, 4, [4]], [1, 5, [5]], [1, 6, [6, 7]], [1, 7, [8]],
    [2, 0, [9, 10]], [2, 2, [11]], [2, 1, [12, 13, 14]], [2, 3, [15, 16]], [2, 4, [17]],
    [3, 1, [18, 19, 20, 21]], [3, 2, [22]], [3, 3, [23]], [3, 4, [24]], [3, 5, [25, 26, 27]],
    [4, 0, [28, 31, 33, 34]], [4, 1, [30, 35]], [4, 2, [29, 32]], [4, 3, [36, 38]], [4, 4, [37, 39]],
    [5, 0, [40, 42, 43]], [5, 2, [41]], [5, 3, [44]], [5, 5, [45]], [5, 4, [46]], [5, 6, [47, 63]],
    [6, 0, [48]], [6, 3, [49]],
    [7, 0, [50, 51]], [7, 3, [52]], [7, 4, [53]],
    [8, 0, [54, 55, 56]], [8, 1, [57]], [8, 2, [58, 59]], [8, 6, [60]],
    [9, 2, [61, 65]], [9, 4, [62]], [9, 0, [64]],
    [10, 0, [66]], [10, 2, [67]], [10, 3, [68]], [10, 5, [69]],
    [11, 2, [70, 71]], [11, 4, [72, 73, 75, 76]], [11, 5, [74]],
    [12, 0, [77]], [12, 4, [78]],
    [13, 0, [83]], [13, 1, [84]], [13, 2, [85, 89]], [13, 3, [86]], [13, 4, [87]], [13, 5, [88, 90]],
  ];
  function chapterChoices(lesson) {
    return [...lesson.concepts.map(([, title, step]) => [title, step]), ...(lesson.relatedConcepts || [])]
      .sort((a, b) => a[1] - b[1]);
  }
  function chapterHref(lesson, step) {
    return "#review-" + lesson.id + "?step=" + (step + 1);
  }
  function skillLink(question) {
    const [id, step] = guideChapters.find(([, , questions]) => questions.includes(question));
    const lesson = lessons.find(item => item.id === id);
    if (!lesson) return "";
    return `<a class="skill-review-link" href="${chapterHref(lesson, step)}">Review the skill · ${scrub(lesson.steps[step][0])} ${icon("arrow")}</a>`;
  }

  function navigation() {
    const search = elements["question-query"].value.trim().toLowerCase();
    const shown = lessons.flatMap(lesson => {
      if (!search || lesson.title.toLowerCase().includes(search)) {
        return [`<a class="topic-link" href="#review-${lesson.id}" ${current === lesson ? 'aria-current="page"' : ""}>
          <span>${scrub(lesson.title)}</span>${completed.has(lesson.id) ? '<span aria-label="reviewed">' + icon("check") + "</span>" : ""}
        </a>`];
      }
      const candidates = [...chapterChoices(lesson), ...lesson.steps.map(([title], step) => [title, step])];
      const matches = new Map();
      for (const [title, step] of candidates) {
        if (title.toLowerCase().includes(search) && !matches.has(step)) matches.set(step, title);
      }
      return [...matches].map(([step, title]) =>
        `<a class="topic-link" href="${chapterHref(lesson, step)}"><span>${scrub(title)}<small class="topic-parent">${scrub(lesson.title)}</small></span></a>`);
    });
    elements["topic-list"].innerHTML = shown.join("") || '<p class="empty">No matching lesson. Try a skill like factoring.</p>';
    elements["progress-summary"].innerHTML = `<div class="progress-track" aria-hidden="true"><span style="width:${100 * completed.size / lessons.length}%"></span></div>
      <span>${completed.size} of ${lessons.length} lessons reviewed</span>`;
  }

  function videoList(concepts) {
    return concepts.flatMap(([number]) => window.reviewVideos?.[number] ?? []).map(video => {
      const start = new URL(video.url).searchParams.get("t");
      const seconds = start && /^\d+s?$/.test(start) ? parseInt(start, 10) : 0;
      const time = seconds ? " · " + timeLabel(seconds) : "";
      return `<li><a href="${scrub(video.url)}" target="_blank" rel="noopener noreferrer">${scrub(video.title)} ${icon("external")}</a>
        <small>${scrub(video.provider)}${time}</small><p>${scrub(video.cue)}</p></li>`;
    }).join("");
  }

  function timeLabel(seconds) {
    return Math.floor(seconds/60) + ":" + String(Math.floor(seconds%60)).padStart(2, "0");
  }

  function render(requested, requestedStep) {
    current = lessons.find(item => item.id === requested) || current;
    const lesson = current;
    const specificStep = requested === lesson.id && Number.isInteger(requestedStep) && !!lesson.steps[requestedStep];
    if (specificStep) positions[lesson.id] = requestedStep;
    const choicesForLesson = chapterChoices(lesson);
    const next = lessons[lessons.indexOf(lesson) + 1];
    const reviewed = completed.has(lesson.id);
    navigation();
    save();
    elements.lesson.innerHTML = `
      <header class="concept-header">
        <h1 id="review-title" tabindex="-1">${scrub(lesson.title)}</h1>
        <span>Lesson ${lesson.id} of ${lessons.length}</span>
      </header>
      <p class="concept-intro">${scrub(lesson.intro)}</p>
      <div class="concept-tools">
        <h2 id="concept-choices-title" hidden>${choicesForLesson.length > 1 ? "Jump to a concept" : "Concept in this lesson"}</h2>
        <button type="button" data-review-videos>${icon("play")} Videos to watch</button>
        <div hidden class="concept-choices" role="group" aria-labelledby="concept-choices-title">
          ${choicesForLesson.map(([title, step]) => `<button type="button" data-review-concept="${step}">${scrub(title)}</button>`).join("")}
        </div>
      </div>
      <section class="whiteboard-lesson concept-theater" aria-labelledby="review-title">
        <div class="concept-film">
          ${whiteboardMedia(`review-${lesson.id}`, `${lesson.title} narrated whiteboard`, "OpenAI Marin")}
        </div>
        <nav hidden class="concept-chapters" aria-label="Whiteboard chapters"><h2>Jump to a step</h2></nav>
      </section>
      <section class="concept-notebook" aria-label="Lesson notes">
        <details><summary>Read the worked steps</summary>
          ${renderSteps(lesson.steps)}
        </details>
      </section>
      <section class="review-practice" aria-labelledby="review-practice-title">
        <h2 id="review-practice-title">Try it on paper</h2>
        <p class="review-problem">${formatMath(lesson.check[0])}</p>
        <details><summary>Show the reasoning</summary><p>${formatMath(lesson.check[1])}</p></details>
      </section>
      <section class="external-lessons" aria-labelledby="review-watch-title">
        <h2 id="review-watch-title" tabindex="-1">Videos to watch</h2>
        <ul>${videoList(lesson.concepts)}</ul>
      </section>
      <section class="guide-transfer" aria-label="Apply this lesson">
        <h2>Try the study guide</h2>
        <div>${lesson.questions.map(id => `<a class="button" href="#question-${id}">Question ${id} ${icon("arrow")}</a>`).join("")}</div>
      </section>
      <nav class="pager" aria-label="Review lesson progress">
        <button class="button" data-review-complete type="button" aria-pressed="${reviewed}">${icon("check")} <span>${reviewed ? "Lesson reviewed" : "Mark lesson reviewed"}</span></button>
        <a class="button primary" href="${next ? "#review-" + next.id : "#study"}">${next ? "Next · " + scrub(next.title) : "Open the study guide"} ${icon("arrow")}</a>
      </nav>`;
    elements.lesson.querySelector("[data-review-complete]").addEventListener("click", event => {
      if (completed.has(lesson.id)) completed.delete(lesson.id); else completed.add(lesson.id);
      const marked = completed.has(lesson.id);
      event.currentTarget.setAttribute("aria-pressed", String(marked));
      event.currentTarget.querySelector("span").textContent = marked ? "Lesson reviewed" : "Mark lesson reviewed";
      announce(marked ? "Lesson marked reviewed." : "Lesson marked for review.");
      save();
      navigation();
    });
    const choices = [...elements.lesson.querySelectorAll("[data-review-concept]")];
    const newestFirst = choices.slice().reverse();
    function markConcept(chapter) {
      const currentChoice = newestFirst.find(button => Number(button.dataset.reviewConcept) <= chapter) || choices[0];
      for (const button of choices) {
        if (button === currentChoice) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      }
    }
    for (const button of choices) {
      button.addEventListener("click", () => {
        elements.lesson.querySelector(`[data-video-chapter="${button.dataset.reviewConcept}"]`).click();
      });
    }
    markConcept(positions[lesson.id]);
    elements.lesson.querySelector("[data-review-videos]").addEventListener("click", () => {
      const heading = document.getElementById("review-watch-title");
      heading.focus({preventScroll: true});
      heading.scrollIntoView({block: "start"});
    });
    const video = elements.lesson.querySelector("[data-board-media]");
    window.whiteboardVideo?.mount(null, {id: lesson.id, startChapter: positions[lesson.id], showChapters(chapters) {
      const nav = elements.lesson.querySelector(".concept-chapters");
      nav.insertAdjacentHTML("beforeend", chapters.map((c, i) =>
        `<button type="button" data-video-chapter="${i}"><time>${timeLabel(c.start)}</time><span>${scrub(c.title)}</span></button>`
      ).join(""));
      nav.hidden = false;
      elements.lesson.querySelector("#concept-choices-title").hidden = false;
      elements.lesson.querySelector(".concept-choices").hidden = false;
    }, onChapter(index) {
      if (elements.lesson.querySelector("[data-board-media]") !== video || positions[lesson.id] === index) return;
      positions[lesson.id] = index;
      if (specificStep) history.replaceState(history.state, "", chapterHref(lesson, index));
      markConcept(index);
      save();
    }});
  }

  return {navigation, render, skillLink};
})();
