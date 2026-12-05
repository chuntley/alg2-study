"use strict";

window.whiteboardVideo = (() => {
  const lessons = {
    1: {
      stem: "radicals-1",
      chapters: () => window.radicalVideoChapters,
      voice: () => window.radicalVideoVoice ?? "Samantha",
      invitation: "Copy the whole square root. Its bar covers both 243 and a²⁵. To simplify, look for square factors you can take out. Write 243 as 81 · 3 under the bar first.",
      prompts: [
        "Trace the bar with your finger. Which factors are underneath it?",
        "Cover the next line. If 243 is 81 × 3, which factor has a square root you know?",
        "Set one of the 25 copies of a aside. How many copies fit in each of two equal groups?",
        "Before you take the last root, point to the two factors that will stay under the bar.",
        "When you square your answer, which multiplication brings the exponent back to 25?",
      ],
    },
    50: {
      stem: "absolute-50",
      chapters: () => window.absolute50Chapters,
      voice: () => window.absolute50Voice,
      invitation: "Copy |4m + 5| = 9. The bars tell us that 4m + 5 is nine units from zero. Sketch a number line and mark zero. Which two points are nine units away?",
      prompts: [
        "Put your finger on everything between the bars. What number on the right tells you its distance from zero?",
        "Write 4m + 5 twice. What belongs on the right of each equals sign so you cover both points on your number line?",
        "In the equation 4m + 5 = −9, what do you get when you subtract 5 from both sides?",
        "Put −7/2 in place of m. What is 4m + 5 before you take its absolute value? What does it become afterward?",
      ],
    },
    62: {
      stem: "polynomial-62",
      chapters: () => window.polynomial62Chapters,
      voice: () => window.polynomial62Voice,
      invitation: "Copy x³ − 27 = 0. Pause as you go and write one small equation for each factor. Keep going until you’ve found all three roots.",
      prompts: [
        "What whole number cubed equals 27? Write both cubes with their bases showing.",
        "Once you’ve factored, set each factor equal to zero. Which equation can you solve without the quadratic formula?",
        "Use a = 1, b = 3, and c = 9. What does the sign of b² − 4ac tell you about the two roots from this factor?",
        "Separate the plus and minus cases. Can you point to the factor that gives each of the three roots?",
      ],
    },
    77: {
      stem: "inequality-77",
      chapters: () => window.inequality77Chapters,
      voice: () => window.inequality77Voice,
      invitation: "Copy the inequality and sketch a grid. Pause at each chapter to add the next step to your graph.",
      prompts: [
        "Read y < |x − 4| − 1 aloud. At a fixed x, does y need to be higher or lower than the expression on the right?",
        "What x makes x − 4 equal zero? Plug that x into the boundary equation to find the y-coordinate of the vertex.",
        "Pick an x one step left of the vertex and another one step right. What y-value do they share?",
        "Test (0, 0) in the original inequality. Should your shading include it? Should it include a point on the V?",
      ],
    },
  };

  for (const [id, guide] of Object.entries(window.guideLessons)) {
    const recording = window.guideRecordings?.[id];
    if (!recording) continue;
    lessons[id] = {
      stem: `guide-${id}`,
      chapters: () => recording.chapters,
      voice: () => "OpenAI Marin",
      invitation: guide.intro,
      prompts: guide.steps.map(step => step[1].replace(/([.!?])\s+[\s\S]*$/, "$1")),
    };
  }

  function timeLabel(time) {
    const seconds = Math.floor(time);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function render(questionId, guidance = "") {
    const lesson = lessons[questionId];
    const chapters = lesson.chapters() ?? [];
    const media = `site/media/${lesson.stem}`;
    const videoFile = `${media}.mp4`;
    const voice = lesson.voice();
    const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return `<section class="whiteboard-lesson" aria-labelledby="whiteboard-title">
      <h4 id="whiteboard-title" tabindex="-1">Question ${questionId} at the whiteboard</h4>
      <p class="board-invitation">${escape(lesson.invitation)}</p>
      ${guidance}
      <div class="whiteboard-media">
        <video controls playsinline preload="metadata" aria-labelledby="whiteboard-title"
          poster="${media}-poster.png" src="${videoFile}">
          <a href="${videoFile}">Open the narrated video</a>
        </video>
        <div class="whiteboard-captions" hidden><span></span></div>
        <p class="voice-credit">AI-generated narration${voice ? ` · ${escape(voice)}` : ""}</p>
      </div>
      <div class="whiteboard-tools">
        <p class="board-prompt" data-board-prompt>${escape(lesson.prompts[0])}</p>
        ${chapters.length ? `<h5 class="whiteboard-chapter-heading" id="whiteboard-chapter-heading">Jump to a step</h5>
        <nav class="whiteboard-chapters" aria-labelledby="whiteboard-chapter-heading">
          ${chapters.map((chapter, i) => `<button type="button" data-video-chapter="${i}">
            <time>${timeLabel(chapter.start)}</time> ${escape(chapter.title)}</button>`).join("")}
        </nav>` : ""}
      </div>
      ${chapters.length ? `<details class="written-walkthrough"><summary>Read the narration</summary>
        ${chapters.map(chapter => `<section class="voice-transcript"><h5>${escape(chapter.title)}</h5>
          ${chapter.cues.map(cue => `<p>${escape(cue.text)}</p>`).join("")}</section>`).join("")}
      </details>` : ""}
    </section>`;
  }

  function mount(questionId, review) {
    const lesson = document.querySelector(".whiteboard-lesson");
    if (!lesson) return;
    const prompts = review ? [] : lessons[questionId].prompts;
    const chapters = review ? review.chapters : lessons[questionId].chapters() ?? [];
    if (!chapters.length) return;
    const video = lesson.querySelector("video");
    window.lessonFullscreen.mount(video.parentElement, {video});
    // Adding local cues directly also supports opening index.html from disk.
    const captions = video.addTextTrack("captions", "English", "en");
    captions.mode = "hidden";
    for (const chapter of chapters) {
      for (const cue of chapter.cues) {
        for (const part of cue.captions ?? [cue]) {
          captions.addCue(new VTTCue(part.start, part.end, part.text));
        }
      }
    }
    const captionStrip = lesson.querySelector(".whiteboard-captions");
    const captionText = captionStrip.querySelector("span");
    // Lay out the strip for a full cue at this player's actual width.
    captionStrip.dataset.longestCue = Array.from(captions.cues, cue => cue.text)
      .reduce((longest, text) => text.length > longest.length ? text : longest, "");
    captions.mode = "disabled";
    function syncCaptions() {
      const nativePresentation = document.fullscreenElement === video
        || document.webkitFullscreenElement === video
        || document.pictureInPictureElement === video
        || video.webkitDisplayingFullscreen
        || ["fullscreen", "picture-in-picture"].includes(video.webkitPresentationMode);
      const inline = captions.mode === "showing" && !nativePresentation;
      video.classList.toggle("inline-captions", inline);
      captionStrip.hidden = !inline;
      captionText.textContent = inline ? Array.from(captions.activeCues ?? [], cue => cue.text).join(" ") : "";
    }
    captions.addEventListener("cuechange", syncCaptions);
    video.textTracks.addEventListener("change", syncCaptions);
    for (const event of ["seeked", "fullscreenchange", "webkitpresentationmodechanged",
      "webkitbeginfullscreen", "webkitendfullscreen", "enterpictureinpicture", "leavepictureinpicture"]) {
      video.addEventListener(event, syncCaptions);
    }
    syncCaptions();

    const buttons = [...lesson.querySelectorAll("[data-video-chapter]")];
    let activeChapter = -1;
    let pendingChapter = review?.startChapter > 0 && chapters[review.startChapter] ? review.startChapter : null;
    function seekToPendingChapter() {
      if (pendingChapter === null || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
      video.currentTime = chapters[pendingChapter].start;
      pendingChapter = null;
    }
    function markChapter() {
      if (pendingChapter !== null) return;
      const index = chapters.findLastIndex(chapter => video.currentTime >= chapter.start - .001);
      if (index === activeChapter || index < 0) return;
      activeChapter = index;
      if (review) review.onChapter(index);
      else lesson.querySelector("[data-board-prompt]").textContent = prompts[index] ?? "";
      buttons.forEach((button, i) => {
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    }
    buttons.forEach((button, i) => button.addEventListener("click", () => {
      pendingChapter = i;
      seekToPendingChapter();
      // Safari needs the play request during the tap, even if the seek must wait for metadata.
      video.play().catch(() => video.focus());
      // On a phone the chapter list and the board can be multiple screens apart.
      if (window.matchMedia("(max-width: 820px), (max-width: 940px) and (max-height: 520px)").matches) {
        const frame = video.getBoundingClientRect();
        if (frame.top < 0 || frame.bottom > window.innerHeight) {
          video.focus({preventScroll: true});
          video.scrollIntoView({block: "center"});
        }
      }
    }));
    video.addEventListener("timeupdate", markChapter);
    video.addEventListener("loadedmetadata", seekToPendingChapter);
    seekToPendingChapter();
    markChapter();
  }

  return { render, mount, has: questionId => Object.hasOwn(lessons, questionId) };
})();
