export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const num = (n) => n.toLocaleString("en-US");

export function drawLine(canvas, labels, values, color = "#17517c") {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const padL = 44, padR = 12, padT = 14, padB = 26;
  const min = Math.min(...values), max = Math.max(...values);
  const span = (max - min) || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const X = (i) => padL + (i / (values.length - 1)) * (W - padL - padR);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = "#dde3ea";
  ctx.fillStyle = "#5d6b7a";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "right";
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4;
    ctx.beginPath(); ctx.moveTo(padL, Y(v)); ctx.lineTo(W - padR, Y(v)); ctx.stroke();
    ctx.fillText(v.toFixed(v < 10 ? 1 : 0), padL - 6, Y(v) + 4);
  }
  if (lo < 0 && hi > 0) { ctx.strokeStyle = "#b9c4d0"; ctx.beginPath(); ctx.moveTo(padL, Y(0)); ctx.lineTo(W - padR, Y(0)); ctx.stroke(); }
  ctx.beginPath();
  values.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = color;
  values.forEach((v, i) => { ctx.beginPath(); ctx.arc(X(i), Y(v), 3.5, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = "#5d6b7a"; ctx.textAlign = "center"; ctx.font = "11px sans-serif";
  labels.forEach((l, i) => { if (i % 2 === 0 || i === labels.length - 1) ctx.fillText(l, X(i), H - 8); });
  ctx.fillStyle = "#1c2733"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "right";
  ctx.fillText(values[values.length - 1], X(values.length - 1), Y(values[values.length - 1]) - 10);
}

export function drawBars(canvas, labels, values, color = "#17517c") {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const padL = 40, padR = 10, padT = 14, padB = 26;
  const max = Math.max(...values.map(Math.abs), 1) * 1.15;
  const zeroY = padT + (H - padT - padB) / 2;
  const Y = (v) => zeroY - (v / max) * ((H - padT - padB) / 2);
  const bw = Math.min(34, ((W - padL - padR) / labels.length) * 0.62);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = "#b9c4d0";
  ctx.beginPath(); ctx.moveTo(padL, zeroY); ctx.lineTo(W - padR, zeroY); ctx.stroke();
  ctx.fillStyle = "#5d6b7a"; ctx.font = "11px sans-serif"; ctx.textAlign = "right";
  ctx.fillText(max.toFixed(0), padL - 6, Y(max / 1.15) + 4);
  ctx.fillText("0", padL - 6, zeroY + 4);
  labels.forEach((l, i) => {
    const x = padL + ((i + 0.5) / labels.length) * (W - padL - padR) - bw / 2;
    ctx.fillStyle = values[i] < 0 ? "#b3352c" : color;
    ctx.fillRect(x, Math.min(Y(values[i]), zeroY), bw, Math.abs(Y(values[i]) - zeroY));
    ctx.fillStyle = "#5d6b7a"; ctx.textAlign = "center";
    if (i % 2 === 0 || i === labels.length - 1) ctx.fillText(l, x + bw / 2, H - 8);
  });
}

export function drawDonut(canvas, entries) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2;
  const R = Math.min(W, H) / 2 - 8, r0 = R * 0.6;
  const total = entries.reduce((s, e) => s + e.value, 0) || 1;
  let a = -Math.PI / 2;
  ctx.clearRect(0, 0, W, H);
  for (const e of entries) {
    const sweep = (e.value / total) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a, a + sweep); ctx.closePath();
    ctx.fillStyle = e.color; ctx.fill();
    a += sweep;
  }
  ctx.beginPath(); ctx.arc(cx, cy, r0, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
  ctx.fillStyle = "#1c2733"; ctx.font = "bold 17px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("GDP", cx, cy + 2);
  ctx.font = "11px sans-serif"; ctx.fillStyle = "#5d6b7a";
  ctx.fillText("by sector", cx, cy + 18);
}

export function drawPyramid(canvas, rows) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const midX = W / 2, labelW = 52, top = 8, bottom = 22;
  const max = Math.max(...rows.flatMap((r) => [r.male, r.female]));
  const rowH = (H - top - bottom) / rows.length;
  ctx.clearRect(0, 0, W, H);
  ctx.font = "11px sans-serif";
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    const mw = (r.male / max) * (midX - labelW / 2 - 6);
    const fw = (r.female / max) * (midX - labelW / 2 - 6);
    ctx.fillStyle = "#17517c";
    ctx.fillRect(midX - labelW / 2 - mw, y + 1, mw, rowH - 2);
    ctx.fillStyle = "#c8542a";
    ctx.fillRect(midX + labelW / 2, y + 1, fw, rowH - 2);
    ctx.fillStyle = "#1c2733"; ctx.textAlign = "center";
    ctx.fillText(r.group, midX, y + rowH / 2 + 4);
  });
  ctx.fillStyle = "#17517c"; ctx.textAlign = "right";
  ctx.fillText("Men", midX - labelW / 2 - 4, H - 6);
  ctx.fillStyle = "#c8542a"; ctx.textAlign = "left";
  ctx.fillText("Women", midX + labelW / 2 + 4, H - 6);
}
