"use strict";

(() => {
  const local = location.protocol === "file:" ||
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);

  // Ordered classic scripts also work when the student opens index.html directly.
  const scripts = local ? ["site/local-source-text.js", "site/app.js"] : ["site/app.js"];
  for (const path of scripts) {
    const script = document.createElement("script");
    script.async = false;
    script.src = path;
    document.head.append(script);
  }
})();
