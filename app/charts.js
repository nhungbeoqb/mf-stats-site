// Canvas charts, drawn by hand from data.js — no chart library, no network.
// Every chart labels its axes and its values so it reads at a glance.

const INK = '#1e2a32';
const MUTED = '#5b6b73';
const RED = '#d42b1e';
const TEAL = '#0e7c6b';
const GOLD = '#e8a100';
const BLUE = '#2563eb';
const GRID = '#e3ddd2';

function setup(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const h = heightCss;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '13px system-ui, sans-serif';
  return { ctx, w, h };
}

function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

// Line chart of a yearly series. years: number[], values: number[].
export function drawLine(canvas, years, values, opts = {}) {
  const { ctx, w, h } = setup(canvas, opts.height || 260);
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const max = niceMax(Math.max(...values) * 1.08);
  const min = opts.min ?? 0;
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  ctx.strokeStyle = GRID; ctx.lineWidth = 1;
  ctx.fillStyle = MUTED; ctx.textAlign = 'right';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    ctx.beginPath(); ctx.moveTo(padL, y(v)); ctx.lineTo(w - padR, y(v)); ctx.stroke();
    ctx.fillText(String(Math.round(v)), padL - 8, y(v) + 4);
  }
  ctx.textAlign = 'center';
  years.forEach((yr, i) => { if (i % 2 === 0 || i === years.length - 1) ctx.fillText(String(yr), x(i), h - 8); });
  // Area fill.
  ctx.beginPath(); ctx.moveTo(x(0), y(values[0]));
  values.forEach((v, i) => ctx.lineTo(x(i), y(v)));
  ctx.lineTo(x(values.length - 1), y(min)); ctx.lineTo(x(0), y(min)); ctx.closePath();
  ctx.fillStyle = opts.fill || 'rgba(212, 43, 30, 0.10)'; ctx.fill();
  // Line + dots + last value label.
  ctx.beginPath(); values.forEach((v, i) => (i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))));
  ctx.strokeStyle = opts.color || RED; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.fillStyle = opts.color || RED;
  values.forEach((v, i) => { ctx.beginPath(); ctx.arc(x(i), y(v), 3.5, 0, 7); ctx.fill(); });
  ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'left';
  const last = values[values.length - 1];
  ctx.fillText(String(last), Math.min(x(values.length - 1) + 8, w - 60), y(last) - 8);
  ctx.font = '13px system-ui, sans-serif';
}

// Vertical bar chart of a yearly series.
export function drawBars(canvas, years, values, opts = {}) {
  const { ctx, w, h } = setup(canvas, opts.height || 260);
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const max = niceMax(Math.max(...values) * 1.08);
  const min = opts.min ?? 0;
  const slot = (w - padL - padR) / years.length;
  const bw = Math.min(34, slot * 0.62);
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  ctx.strokeStyle = GRID; ctx.lineWidth = 1; ctx.fillStyle = MUTED; ctx.textAlign = 'right';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    ctx.beginPath(); ctx.moveTo(padL, y(v)); ctx.lineTo(w - padR, y(v)); ctx.stroke();
    ctx.fillText(String(Math.round(v)), padL - 8, y(v) + 4);
  }
  ctx.textAlign = 'center';
  years.forEach((yr, i) => {
    const cx = padL + slot * i + slot / 2;
    ctx.fillStyle = i === years.length - 1 ? (opts.color || TEAL) : (opts.bar || '#2f9e8c');
    const top = y(values[i]);
    ctx.fillRect(cx - bw / 2, top, bw, y(min) - top);
    if (i % 2 === 0 || i === years.length - 1) ctx.fillStyle = MUTED;
    if (i % 2 === 0 || i === years.length - 1) ctx.fillText(String(yr), cx, h - 8);
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(String(values[i]), cx, top - 6);
    ctx.font = '13px system-ui, sans-serif';
  });
}

// Horizontal bars for labelled shares (age groups, sectors, regions).
export function drawHbars(canvas, rows, opts = {}) {
  const rowH = 34;
  const { ctx, w, h } = setup(canvas, rows.length * rowH + 16);
  const padL = opts.labelWidth || 190, padR = 56, padT = 8;
  const max = opts.max || Math.max(...rows.map((r) => r.value));
  ctx.font = '14px system-ui, sans-serif';
  rows.forEach((r, i) => {
    const yTop = padT + i * rowH;
    const yMid = yTop + rowH / 2;
    ctx.fillStyle = INK; ctx.textAlign = 'right';
    ctx.fillText(r.label, padL - 10, yMid + 5);
    const bw = ((w - padL - padR) * r.value) / max;
    ctx.fillStyle = r.color || (i % 2 ? TEAL : '#2f9e8c');
    ctx.fillRect(padL, yTop + 6, Math.max(bw, 2), 20);
    ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText(opts.format ? opts.format(r.value) : `${r.value}%`, padL + bw + 8, yMid + 5);
    ctx.font = '14px system-ui, sans-serif';
  });
}

// Population pyramid: one bar per 5-year band, oldest at the top.
// Band labels sit in a fixed left column, values in a fixed right column,
// so the bars form a clean centred pyramid.
export function drawPyramid(canvas, bands) {
  const rowH = 22;
  const { ctx, w, h } = setup(canvas, bands.length * rowH + 30);
  const labelW = 52, valueW = 52;
  const max = Math.max(...bands.map((b) => b.share));
  const mid = w / 2;
  const half = (w - labelW - valueW) / 2 - 10;
  ctx.font = '13px system-ui, sans-serif';
  [...bands].reverse().forEach((b, i) => {
    const yTop = 8 + i * rowH;
    const bw = (half * b.share) / max;
    ctx.fillStyle = RED;
    ctx.fillRect(mid - bw, yTop + 3, bw, 15);
    ctx.fillStyle = INK; ctx.textAlign = 'right';
    ctx.fillText(b.band, labelW - 6, yTop + 15);
    ctx.textAlign = 'left';
    ctx.fillText(`${b.share}%`, w - valueW + 6, yTop + 15);
  });
  ctx.fillStyle = MUTED; ctx.textAlign = 'center';
  ctx.fillText('Share of total population, 2024 — UN World Population Prospects', mid, h - 8);
}

export const PALETTE = { INK, MUTED, RED, TEAL, GOLD, BLUE };
