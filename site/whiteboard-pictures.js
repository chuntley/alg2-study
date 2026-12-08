"use strict";

// Safari can advance the media clock and play audio while its native video surface stays black.
window.boardTimings = Object.create(null);
window.whiteboardPictures = (() => {
  const requests = new Map();
  const desktopSafari = /Macintosh/.test(navigator.userAgent)
    && /Version\/[^ ]+.*Safari\//.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1);

  function loadTiming(stem, folder) {
    if (!requests.has(stem)) {
      const script = document.createElement("script");
      const ready = new Promise((resolve, reject) => {
        script.onload = () => window.boardTimings[stem] ? resolve(window.boardTimings[stem]) : reject();
        script.onerror = reject;
      }).catch(error => {
        requests.delete(stem);
        throw error;
      }).finally(() => script.remove());
      requests.set(stem, ready);
      script.src = folder + "/timing.js?v=" + whiteboardMediaVersion;
      document.head.append(script);
    }
    return requests.get(stem);
  }

  function mount(audio, stem) {
    const surface = audio.parentElement;
    const canvas = surface.querySelector("canvas");
    const context = canvas.getContext("2d");
    const folder = "site/media/" + stem + "-pictures";
    const status = surface.querySelector("[data-picture-status]");
    const retry = surface.querySelector("[data-retry-pictures]");
    const images = new Map();
    let timing, timer, failed = false, painted = -1;

    function notice(text, error = false) {
      if (status.textContent !== text) status.textContent = text;
      status.hidden = !text;
      status.classList.toggle("loading-indicator", !!text && !error);
      retry.hidden = !error;
    }

    function fail() {
      failed = true;
      clearTimeout(timer);
      audio.pause();
      notice("The whiteboard pictures couldn’t load.", true);
    }

    function loadSheet(number) {
      let image = images.get(number);
      if (!image) {
        image = new Image();
        images.set(number, image);
        image.onload = sync;
        image.onerror = () => {
          // Surface a failure only once this sheet is needed on screen.
          if (images.get(number) === image) sync();
        };
        image.src = folder + "/" + number + ".webp?v=" + whiteboardMediaVersion;
      }
      return image;
    }

    function sync() {
      clearTimeout(timer);
      if (!timing || failed || !audio.isConnected) return;
      const {ticks, grid, fps} = timing;
      const tick = Math.floor(audio.currentTime * fps);
      let lo = 0, hi = ticks.length;
      while (lo + 1 < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (ticks[mid] <= tick) lo = mid;
        else hi = mid;
      }
      const perSheet = grid * grid;
      const sheet = Math.floor(lo / perSheet);
      for (const key of images.keys()) {
        if (key !== sheet && key !== sheet + 1) images.delete(key);
      }
      const image = loadSheet(sheet);
      if (image.complete && !image.naturalWidth) return fail();
      if (image.complete && image.naturalWidth && painted !== lo) {
        const cell = lo % perSheet;
        const width = image.naturalWidth / grid, height = image.naturalHeight / grid;
        context.drawImage(image, cell % grid * width, Math.floor(cell / grid) * height, width, height,
          0, 0, canvas.width, canvas.height);
        painted = lo;
        notice("");
      } else if (!image.complete) {
        notice("Loading whiteboard pictures…");
      } else if (!status.hidden) {
        notice("");
      }
      if (!audio.paused && !audio.ended && audio.playbackRate > 0) {
        const nextSheet = ticks[(sheet + 1) * perSheet];
        if (nextSheet !== undefined && (nextSheet - tick) / fps < 4) loadSheet(sheet + 1);
        if (hi < ticks.length) {
          const delay = (ticks[hi] / fps - audio.currentTime) / audio.playbackRate;
          timer = setTimeout(sync, Math.max(16, delay * 1000));
        }
      }
    }

    function start() {
      failed = false;
      images.clear();
      painted = -1;
      notice("Loading whiteboard pictures…");
      loadTiming(stem, folder).then(data => {
        if (!context) return fail();
        timing = data;
        sync();
      }).catch(fail);
    }

    for (const event of ["playing", "pause", "timeupdate", "seeking", "seeked", "ended", "ratechange"]) {
      audio.addEventListener(event, sync);
    }
    retry.addEventListener("click", start);
    start();
  }
  return {desktopSafari, mount};
})();
