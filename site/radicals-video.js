"use strict";

window.whiteboardVideo = (() => {
  const lessons = {
    1: {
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
    lessons[id] = {
      chapters: () => window.guideRecordings?.[id]?.chapters,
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
    return `<section class="whiteboard-lesson" aria-labelledby="whiteboard-title">
      <h4 id="whiteboard-title" tabindex="-1">Question ${questionId} at the whiteboard</h4>
      <p class="board-invitation">${scrub(lesson.invitation)}</p>
      ${guidance}
      <div class="whiteboard-media">
        ${whiteboardMedia(questionMediaStem(questionId), `Question ${questionId} at the whiteboard`, lesson.voice())}
      </div>
      <div class="whiteboard-tools">
        <p class="board-prompt" data-board-prompt>${scrub(lesson.prompts[0])}</p>
      </div>
    </section>`;
  }

  function showQuestionChapters(lesson, chapters) {
    lesson.querySelector(".whiteboard-tools").insertAdjacentHTML("beforeend", `
      <h5 class="whiteboard-chapter-heading" id="whiteboard-chapter-heading">Jump to a step</h5>
      <nav class="whiteboard-chapters" aria-labelledby="whiteboard-chapter-heading">
        ${chapters.map((chapter, i) => `<button type="button" data-video-chapter="${i}">
          <time>${timeLabel(chapter.start)}</time> ${scrub(chapter.title)}</button>`).join("")}
      </nav>`);
    lesson.insertAdjacentHTML("beforeend", `<details class="written-walkthrough"><summary>Read the narration</summary>
      ${chapters.map(chapter => `<section class="voice-transcript"><h5>${scrub(chapter.title)}</h5>
        ${chapter.cues.map(cue => `<p>${scrub(cue.text)}</p>`).join("")}</section>`).join("")}
    </details>`);
  }

  const cueRequests = new Map();
  function loadCues(stem) {
    if (!cueRequests.has(stem)) {
      const script = document.createElement("script");
      script.src = `site/media/${stem}-cues.js?v=${whiteboardMediaVersion}`;
      const request = new Promise(resolve => {
        script.onload = resolve;
        script.onerror = () => {
          cueRequests.delete(stem);
          script.remove();
          resolve();
        };
      });
      cueRequests.set(stem, request);
      document.head.append(script);
    }
    return cueRequests.get(stem);
  }

  function mountCaptions(lesson, video, chapters) {
    if (!video.addTextTrack || !window.VTTCue || !chapters.length) return;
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
    captionStrip.dataset.longestCue = Array.from(captions.cues ?? [], cue => cue.text)
      .reduce((longest, text) => text.length > longest.length ? text : longest, "");
    captions.mode = "disabled";
    const toggle = lesson.querySelector("[data-board-cc]");
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener("click", () => {
        captions.mode = captions.mode === "disabled" ? "hidden" : "disabled";
        syncCaptions();
      });
    }
    function syncCaptions() {
      const nativePresentation = document.fullscreenElement === video
        || document.webkitFullscreenElement === video
        || document.pictureInPictureElement === video
        || video.webkitDisplayingFullscreen
        || ["fullscreen", "picture-in-picture"].includes(video.webkitPresentationMode);
      const inline = toggle ? captions.mode !== "disabled" : captions.mode === "showing" && !nativePresentation;
      toggle?.setAttribute("aria-pressed", String(inline));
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
  }

  function mount(questionId, review) {
    const lesson = document.querySelector(".whiteboard-lesson");
    if (!lesson) return;
    const video = lesson.querySelector("[data-board-media]");
    if (video.tagName === "AUDIO") {
      window.whiteboardPictures.mount(video, review ? `review-${review.id}` : questionMediaStem(questionId));
    }
    let chapters = [];
    let buttons = [];
    window.lessonFullscreen?.mount(video.parentElement, {video});
    const notice = lesson.querySelector("[data-playback-status]");
    const message = notice.querySelector("[role=status]");
    const retry = notice.querySelector("[data-retry-video]");
    function showNotice(text, loading = false) {
      if (message.textContent !== text) message.textContent = text;
      message.classList.toggle("loading-indicator", loading);
      retry.hidden = loading;
      notice.hidden = false;
    }
    function showError() {
      showNotice("The whiteboard couldn’t play. Retry the video or open the video file.");
    }

    let activeChapter = -1;
    let pendingTime = null;
    function seekWhenReady() {
      if (pendingTime === null || video.error || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
      video.currentTime = pendingTime;
      pendingTime = null;
    }
    function play() {
      seekWhenReady();
      // Safari needs the play request during the tap, even if seeking must wait for metadata.
      video.play().catch(error => {
        if (error.name === "AbortError" || !video.isConnected) return;
        if (error.name === "NotAllowedError") {
          showNotice("Press Play in the video controls to start the whiteboard.");
          video.focus();
        } else showError();
      });
    }
    function reloadVideo() {
      pendingTime = pendingTime ?? video.currentTime;
      video.focus({preventScroll: true});
      video.load();
      play();
    }
    retry.addEventListener("click", reloadVideo);
    video.addEventListener("error", showError);
    function syncLoading() {
      if (video.error) return showError();
      if (video.seeking) showNotice("Loading this step…", true);
      else if ((!video.paused && video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) ||
        (video.readyState === HTMLMediaElement.HAVE_NOTHING && video.networkState === HTMLMediaElement.NETWORK_LOADING)) {
        showNotice("Loading the whiteboard…", true);
      } else if (message.classList.contains("loading-indicator")) notice.hidden = true;
    }
    for (const event of ["loadstart", "loadedmetadata", "loadeddata", "play", "seeking", "seeked", "waiting",
      "stalled", "suspend", "pause", "canplay", "ended"]) video.addEventListener(event, syncLoading);
    video.addEventListener("playing", () => {
      if (document.activeElement === retry) video.focus({preventScroll: true});
      notice.hidden = true;
    });
    syncLoading();

    function markChapter() {
      if (pendingTime !== null) return;
      let index = chapters.length - 1;
      while (index >= 0 && chapters[index].start > video.currentTime + .001) index--;
      if (index === activeChapter || index < 0) return;
      activeChapter = index;
      if (review) review.onChapter(index);
      else lesson.querySelector("[data-board-prompt]").textContent = lessons[questionId].prompts[index] ?? "";
      buttons.forEach((button, i) => {
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    }
    video.addEventListener("timeupdate", markChapter);
    video.addEventListener("loadedmetadata", seekWhenReady);
    const getChapters = review ? () => window.reviewRecordings?.[review.id]?.chapters : lessons[questionId]?.chapters;
    if (!getChapters) return;
    let usedPlayer = false;
    const rememberInteraction = () => { usedPlayer = true; };
    video.addEventListener("play", rememberInteraction, {once: true});
    video.addEventListener("seeking", rememberInteraction, {once: true});
    const loadingChapters = lesson.querySelector("[data-chapters-loading]");
    const retryChapters = lesson.querySelector("[data-retry-chapters]");
    const stem = review ? "review" : window.guideLessons[questionId] ? "guide" : questionMediaStem(questionId);
    function installChapters() {
      if (!lesson.isConnected) return;
      loadingChapters.hidden = true;
      chapters = getChapters() ?? [];
      if (!chapters.length) {
        cueRequests.delete(stem);
        retryChapters.hidden = false;
        return;
      }
      if (review) review.showChapters(chapters);
      else showQuestionChapters(lesson, chapters);
      buttons = [...lesson.querySelectorAll("[data-video-chapter]")];
      buttons.forEach((button, i) => button.addEventListener("click", () => {
        pendingTime = chapters[i].start;
        if (video.error) reloadVideo();
        else play();
        // On a phone the chapter list and the board can be multiple screens apart.
        if (window.matchMedia("(max-width: 820px), (max-width: 940px) and (max-height: 520px)").matches) {
          const frame = video.getBoundingClientRect();
          if (frame.top < 0 || frame.bottom > window.innerHeight) {
            video.focus({preventScroll: true});
            video.scrollIntoView({block: "center"});
          }
        }
      }));
      if (!usedPlayer && video.paused && !video.currentTime) pendingTime = chapters[review?.startChapter]?.start || null;
      seekWhenReady();
      markChapter();
      mountCaptions(lesson, video, chapters);
    }
    function requestChapters() {
      retryChapters.hidden = true;
      loadingChapters.hidden = false;
      loadCues(stem).then(installChapters);
    }
    retryChapters.addEventListener("click", requestChapters);
    if (getChapters()) installChapters();
    else requestChapters();
  }

  return { render, mount, has: questionId => Object.prototype.hasOwnProperty.call(lessons, questionId) };
})();
