"use strict";

window.drawWalkthroughGraph = function drawWalkthroughGraph() {
  const canvas = document.getElementById("walkthrough-graph");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const plots = {
    quadratic: { f: (x) => (x + 2) ** 2 - 5, center: [-2, -3], points: [[-2, -5], [-3, -4], [-1, -4]] },
    absolute: { f: (x) => -2 * Math.abs(x - 1) + 4, center: [1, 2], points: [[1, 4], [0, 2], [2, 2]] },
    cubic: { f: (x) => x ** 3 - 3 * x ** 2 + 4, center: [1, 2], points: [[0, 4], [2, 0]] },
    "square-root": { f: (x) => 2 * Math.sqrt(x - 1) - 3, center: [3, -1], points: [[1, -3], [2, -1], [5, 1]] },
    "cube-root": { f: (x) => -Math.cbrt(x - 2) + 1, center: [2, 1], points: [[2, 1], [1, 2], [3, 0]] },
    less: { f: (x) => Math.abs(x + 2) - 1, center: [-1, 0], points: [[0, 0]], shade: "below" },
    greater: { f: (x) => -2 * Math.abs(x - 1) + 3, center: [1, 1], points: [[0, 0], [1, 4]], shade: "above" },
  };
  const plot = plots[canvas.dataset.plot];
  const { width, height } = canvas;
  const unit = 39;
  const xAt = (x) => width / 2 + (x - plot.center[0]) * unit;
  const yAt = (y) => height / 2 - (y - plot.center[1]) * unit;
  const xmin = plot.center[0] - width / (2 * unit);
  const xmax = plot.center[0] + width / (2 * unit);
  const ymin = plot.center[1] - height / (2 * unit);
  const ymax = plot.center[1] + height / (2 * unit);

  ctx.fillStyle = "#172529";
  ctx.fillRect(0, 0, width, height);
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#35484c";
  ctx.beginPath();
  for (let x = Math.ceil(xmin); x < xmax; x++) {
    ctx.moveTo(xAt(x), 0);
    ctx.lineTo(xAt(x), height);
  }
  for (let y = Math.ceil(ymin); y < ymax; y++) {
    ctx.moveTo(0, yAt(y));
    ctx.lineTo(width, yAt(y));
  }
  ctx.stroke();

  const samples = [];
  const firstX = canvas.dataset.plot === "square-root" ? 1 : xmin;
  for (let x = firstX; x <= xmax + .02; x += .02) {
    samples.push([xAt(x), yAt(plot.f(x))]);
  }
  function trace() {
    ctx.beginPath();
    ctx.moveTo(...samples[0]);
    for (const point of samples.slice(1)) ctx.lineTo(...point);
  }
  if (plot.shade) {
    trace();
    const edgeY = plot.shade === "above" ? 0 : height;
    ctx.lineTo(samples[samples.length - 1][0], edgeY);
    ctx.lineTo(samples[0][0], edgeY);
    ctx.closePath();
    ctx.fillStyle = "#33584c";
    ctx.fill();
  }

  ctx.strokeStyle = "#8daba6";
  ctx.beginPath();
  ctx.moveTo(xAt(0), 0);
  ctx.lineTo(xAt(0), height);
  ctx.moveTo(0, yAt(0));
  ctx.lineTo(width, yAt(0));
  ctx.stroke();
  ctx.font = "15px system-ui";
  ctx.fillStyle = "#c5d7d3";
  ctx.fillText("x", width - 14, Math.max(16, yAt(0) - 7));
  ctx.fillText("y", xAt(0) + 7, 16);
  ctx.fillText("0", xAt(0) - 13, Math.min(height - 4, yAt(0) + 17));
  ctx.fillText("1", xAt(1) - 4, Math.min(height - 4, yAt(0) + 17));

  ctx.strokeStyle = "#bcf0c4";
  ctx.lineWidth = 3;
  if (plot.shade === "below") ctx.setLineDash([8, 6]);
  trace();
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [x, y] of plot.points) {
    ctx.fillStyle = "#bcf0c4";
    ctx.beginPath();
    ctx.arc(xAt(x), yAt(y), 4.5, 0, Math.PI * 2);
    if (!plot.shade) {
      ctx.fill();
      continue;
    }
    const included = plot.shade === "above" ? y >= plot.f(x) : y < plot.f(x);
    ctx.strokeStyle = ctx.fillStyle;
    if (included) ctx.fill();
    else ctx.stroke();
    ctx.fillText(included ? "in" : "out", xAt(x) + 8, yAt(y) - 7);
  }
};
