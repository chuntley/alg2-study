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

  function navigation() {
    const search = elements["question-query"].value.trim().toLowerCase();
    const shown = lessons.filter(lesson => [lesson.title, ...lesson.concepts.map(c => c[1]), ...lesson.steps.map(s => s[0])]
      .some(text => text.toLowerCase().includes(search)));
    elements["topic-list"].innerHTML = shown.map(lesson =>
      `<a class="topic-link" href="#review-${lesson.id}" ${current === lesson ? 'aria-current="page"' : ""}>
        <span>${scrub(lesson.title)}</span>${completed.has(lesson.id) ? '<span aria-label="reviewed">' + icon("check") + "</span>" : ""}
      </a>`).join("") || '<p class="empty">No matching lesson. Try a skill like factoring.</p>';
    elements["progress-summary"].innerHTML = `<div class="progress-track" aria-hidden="true"><span style="width:${100 * completed.size / lessons.length}%"></span></div>
      <span>${completed.size} of ${lessons.length} lessons reviewed</span>`;
  }

  function videoList(concepts) {
    return concepts.flatMap(([number]) => window.reviewVideos[number]).map(video => {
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

  function render(requested) {
    current = lessons.find(item => item.id === requested) || current;
    const lesson = current;
    const recording = window.reviewRecordings[lesson.id];
    const chapters = recording.chapters;
    const next = lessons[lessons.indexOf(lesson) + 1];
    const media = "site/media/review-" + lesson.id;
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
        <h2 id="concept-choices-title">${lesson.concepts.length > 1 ? "Jump to a concept" : "Concept in this lesson"}</h2>
        <button type="button" data-review-videos>${icon("play")} Videos to watch</button>
        <div class="concept-choices" role="group" aria-labelledby="concept-choices-title">
          ${lesson.concepts.map(([, title, step]) => `<button type="button" data-review-concept="${step}">${scrub(title)}</button>`).join("")}
        </div>
      </div>
      <section class="whiteboard-lesson concept-theater" aria-labelledby="review-title">
        <div class="concept-film">
          <video controls playsinline preload="metadata" aria-label="${scrub(lesson.title)} narrated whiteboard"
            src="${media}.mp4" poster="${media}-poster.png"><a href="${media}.mp4">Open the whiteboard video</a></video>
          <div class="whiteboard-captions" hidden><span></span></div>
          <p class="voice-credit">AI-generated narration · OpenAI Marin</p>
        </div>
        <nav class="concept-chapters" aria-label="Whiteboard chapters">
          <h2>Jump to a step</h2>
          ${chapters.map((c, i) => `<button type="button" data-video-chapter="${i}"><time>${timeLabel(c.start)}</time><span>${scrub(c.title)}</span></button>`).join("")}
        </nav>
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
    function markConcept(chapter) {
      const currentChoice = choices.findLast(button => Number(button.dataset.reviewConcept) <= chapter) || choices[0];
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
    const video = elements.lesson.querySelector("video");
    window.whiteboardVideo.mount(null, {chapters, startChapter: positions[lesson.id], onChapter(index) {
      if (elements.lesson.querySelector("video") !== video || positions[lesson.id] === index) return;
      positions[lesson.id] = index;
      markConcept(index);
      save();
    }});
  }

  return {navigation, render};
})();
