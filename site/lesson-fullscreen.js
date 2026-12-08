"use strict";

window.lessonFullscreen = (() => {
  const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  let updateCurrent;
  for (const event of ["fullscreenchange", "webkitfullscreenchange"]) {
    document.addEventListener(event, () => updateCurrent?.());
  }

  function mount(surface, {video, controls} = {}) {
    if (surface.querySelector("[data-lesson-fullscreen]")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button lesson-fullscreen-button";
    button.dataset.lessonFullscreen = "";
    if (!controls) {
      controls = document.createElement("div");
      controls.className = "lesson-player-controls";
      surface.prepend(controls);
    }
    controls.append(button);
    surface.classList.add("lesson-fullscreen-surface");
    if (video) surface.classList.add("lesson-fullscreen-player");

    let expanded = false;
    let wasOpen = false;
    let restorePage;
    const inNativeVideo = () => video && (fullscreenElement() === video
      || video.webkitDisplayingFullscreen || video.webkitPresentationMode === "fullscreen");

    function sync() {
      const fillsWindow = expanded || fullscreenElement() === surface;
      const open = fillsWindow || inNativeVideo();
      surface.classList.toggle("lesson-fullscreen-active", fillsWindow);
      button.textContent = expanded ? "Exit expanded view" : open ? "Exit full screen" : "Full screen";
      if (!open && wasOpen && surface.isConnected) button.focus({preventScroll: true});
      wasOpen = open;
      if (!open && updateCurrent === sync) updateCurrent = undefined;
    }

    function leaveExpandedView() {
      expanded = false;
      surface.classList.remove("lesson-fullscreen-fallback");
      surface.removeAttribute("role");
      surface.removeAttribute("aria-modal");
      if (video) surface.removeAttribute("aria-label");
      restorePage?.();
      restorePage = undefined;
      sync();
    }

    function expandInPage() {
      const madeInert = [];
      for (let parent = surface.parentElement, branch = surface; parent; branch = parent, parent = parent.parentElement) {
        for (const sibling of parent.children) {
          if (!(sibling instanceof HTMLElement) || sibling === branch || sibling.inert) continue;
          sibling.inert = true;
          madeInert.push(sibling);
        }
        if (parent === document.body) break;
      }
      const pageOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      const events = new AbortController();
      document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        leaveExpandedView();
      }, {signal: events.signal});
      window.addEventListener("hashchange", leaveExpandedView, {signal: events.signal});
      const observer = new MutationObserver(() => {
        if (!surface.isConnected) leaveExpandedView();
      });
      observer.observe(document.body, {childList: true, subtree: true});
      restorePage = () => {
        events.abort();
        observer.disconnect();
        document.documentElement.style.overflow = pageOverflow;
        for (const sibling of madeInert) sibling.inert = false;
      };
      expanded = true;
      surface.classList.add("lesson-fullscreen-fallback");
      surface.setAttribute("role", "dialog");
      surface.setAttribute("aria-modal", "true");
      if (video) surface.setAttribute("aria-label", "Whiteboard video");
      sync();
      button.focus({preventScroll: true});
    }

    button.addEventListener("click", async () => {
      if (expanded) {
        leaveExpandedView();
        return;
      }
      if (fullscreenElement()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen || document.webkitCancelFullScreen;
        try { await exit?.call(document); } catch { /* The browser can exit before the button callback. */ }
        sync();
        return;
      }
      if (inNativeVideo()) {
        if (video.webkitExitFullscreen) video.webkitExitFullscreen();
        else video.webkitSetPresentationMode?.("inline");
        return;
      }
      updateCurrent = sync;
      const request = (document.fullscreenEnabled && surface.requestFullscreen)
        || (document.webkitFullscreenEnabled && (surface.webkitRequestFullscreen || surface.webkitRequestFullScreen));
      if (request) {
        try {
          await request.call(surface);
          sync();
          return;
        } catch {
          if (!surface.isConnected) return;
        }
      }
      // On iPhone, Safari may allow fullscreen for a video even without the element API.
      if (video instanceof HTMLVideoElement) {
        try {
          if (video.webkitSupportsFullscreen && video.webkitEnterFullscreen) {
            video.webkitEnterFullscreen();
            return;
          }
          if (video.webkitSupportsPresentationMode?.("fullscreen")) {
            video.webkitSetPresentationMode("fullscreen");
            return;
          }
        } catch {
          // Keep the same player in the viewport when native presentation is unavailable.
        }
      }
      expandInPage();
    });

    for (const event of ["fullscreenchange", "webkitbeginfullscreen", "webkitendfullscreen", "webkitpresentationmodechanged"]) {
      video?.addEventListener(event, sync);
    }
    sync();
  }

  return {mount};
})();
