// Generator for Folge 17 "13-Jähriger spielt Tetris kaputt" (Staffel 2): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-16 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digits with a 16 px outline, plates for platefit,
// counters/plates appear as a whole, Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop.
// New in Folge 17: a block-game look with OWN block shapes (single squares, 2-blocks, 3-blocks, 5-cell heaps - never the
// seven 4-cell shapes), own pastel colours (mint, pink, lilac, lime, peach), a free play field (no 10x20 well, no logo),
// a generic screen, a generic top-loading console silhouette (not a Nintendo design), a generic bean-shaped controller,
// the player only as a symbol (headphones + controller, no face, no figure), level counters, an octagon stop sign "29",
// a tear-off calendar 1989 -> 2023, a soft freeze with gentle noise (no strobe, no white flash), a comic crack, a trophy.
// Klotz gag: he stacks three blocks into a crooked tower, two blocks fall on his head (Level 1. Game over.), then he turns
// the tower into a mini trophy - the two head blocks hop over and become its handles. At the loop everything is gone again.
// All scene graphics stay in x 100-980 (Ken Burns 1.03 keeps them inside 80-1000), below the captions (y >= 790), and right
// of x 660 they end above y 1420 (Klotz stands at x 700-960, y 1480-1766).
import fs from "node:fs";
import path from "node:path";

const OUT = process.argv[2];
fs.mkdirSync(path.join(OUT, "compositions"), { recursive: true });
for (const f of fs.readdirSync(path.join(OUT, "compositions"))) fs.unlinkSync(path.join(OUT, "compositions", f));

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f2 = (x) => +(+x).toFixed(3);
const f1 = (x) => +(+x).toFixed(1);

const K = "#0A0F22";
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", ORANGE = "#FF7A1A";
// own block palette (not the classic block-game colours)
const MINT = "#4FE0B0", PINK = "#FF6FB5", LILAC = "#A98BFF", LIME = "#B8EB4A", PEACH = "#FFAE7A";
const PAL = [MINT, PINK, LILAC, LIME, PEACH];
const FRAME = "#3A4677", SCR = "#121A36", ICE = "#BDEBFF", TEAL = "#17A99B", METAL = "#9AA3C0", PAD = "#2A2D52", BODY = "#3B3F6B";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.4], ["c02", 2.4], ["c03", 2.8], ["c04", 1.8], ["c05", 2.4], ["c06", 2.4], ["c07", 2.4], ["c08", 1.8], ["c09", 2.4],
  ["c10", 2.0], ["c11", 2.4], ["c12", 2.4], ["c13", 2.4], ["c14", 2.4], ["c15", 2.0], ["c16", 2.2], ["c17", 2.6], ["c18", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c18[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, alter: C.c02, nes: C.c03, jahr: C.c04, tempo: C.c05, stopp: C.c06, technik: C.c07, rolling: C.c08, zaehler: C.c09,
  rekord: C.c10, frieren: C.c11, absturz: C.c12, erster: C.c13, jahre: C.c14, versuch: C.c15, gameover: C.c16, frage: [C.c17[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SVC = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;

// ---------- blocks: own style (soft rounded square, a light glint, a faint bottom line) ----------
const cell = (x, y, u, col) => `<rect x="${f1(x + 2)}" y="${f1(y + 2)}" width="${f1(u - 4)}" height="${f1(u - 4)}" rx="${f1(u * 0.22)}" fill="${col}" stroke="${K}" stroke-width="${u >= 40 ? 5 : 4}"/>` +
  `<rect x="${f1(x + u * 0.2)}" y="${f1(y + u * 0.17)}" width="${f1(u * 0.3)}" height="${f1(u * 0.13)}" rx="${f1(u * 0.065)}" fill="#fff" opacity=".6"/>` +
  `<path d="M${f1(x + u * 0.24)} ${f1(y + u * 0.78)} H${f1(x + u * 0.76)}" stroke="${K}" stroke-opacity=".22" stroke-width="${f1(u * 0.08)}" stroke-linecap="round"/>`;
// shapes: 1, 2, 3 and 5 cells (never 4-cell shapes)
const SH = {
  one: [[0, 0]], duoH: [[0, 0], [1, 0]], duoV: [[0, 0], [0, 1]], tri: [[0, 0], [1, 0], [2, 0]], hook3: [[0, 0], [0, 1], [1, 1]],
  stair5: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]], cup5: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 0]], plus5: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], diag: [[0, 0], [1, 1]],
};
const pieceWH = (sh, u) => { const c = SH[sh]; return [(Math.max(...c.map((q) => q[0])) + 1) * u, (Math.max(...c.map((q) => q[1])) + 1) * u]; };
const PIECE = (sh, u, col) => { const [w, h] = pieceWH(sh, u); return SV(w, h, SH[sh].map(([cx, cy], i) => cell(cx * u, cy * u, u, Array.isArray(col) ? col[i % col.length] : col)).join("")); };

// ---------- the screen (a generic display, free play field; no grid) ----------
const SX = 130, SY = 790, SW = 820, SHH = 600; // outer frame (abs)
const FX = SX + 30, FY = SY + 30, FW = 760, FH = 540; // play field clip (abs)
const SCREENSV = () => SV(SW, SHH, `<path d="${rr(5, 5, SW - 10, SHH - 10, 44)}" fill="${FRAME}" stroke="${K}" stroke-width="9"/>
  <path d="M70 19 H330" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".25"/>
  <path d="${rr(25, 25, SW - 50, SHH - 50, 26)}" fill="${SCR}" stroke="${K}" stroke-width="6"/>
  ${[[90, 70], [250, 120], [690, 80], [140, 300], [610, 260], [420, 60], [720, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".22"/>`).join("")}`);
// ground heap in the field (clip coords): 15 columns of u 48, uneven heights, no full rows
const HU = 48, HEAPH = [2, 3, 2, 1, 3, 4, 2, 1, 2, 3, 1, 2, 3, 2, 1];
const HEAPSV = () => { const RS = mulberry32(17); let s = "";
  HEAPH.forEach((h, i) => { for (let j = 0; j < h; j++) s += cell(20 + i * HU, FH - (j + 1) * HU, HU, PAL[Math.floor(RS() * PAL.length)]); });
  return SVC(FW, FH, s); };
// the frozen moment (clip coords: left, top) - the thumbnail picture; the freeze in c11 stops exactly here
const FROZEN = [
  { sh: "stair5", col: [PINK], x: 500, y: 40 }, { sh: "duoV", col: [MINT], x: 300, y: 170 },
  { sh: "tri", col: [LIME], x: 60, y: 200 }, { sh: "cup5", col: [LILAC], x: 600, y: 210 },
];
// comic crack over the glass (clip coords)
const CRACK = "M540 0 L488 92 L556 150 L440 262 L512 330 L392 452 L430 540";
const CRACKB = ["M488 92 L408 112", "M440 262 L352 238", "M512 330 L604 368", "M556 150 L640 128"];
const CRACKSV = (p, draw = false) => SVC(FW, FH, [CRACK, ...CRACKB].map((d, i) => `<g id="${p}-ck${i}"><path d="${d}" fill="none" stroke="${K}" stroke-width="${i ? 11 : 15}" stroke-linejoin="round" stroke-linecap="round"${draw ? ' pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"' : ""}/><path d="${d}" fill="none" stroke="#fff" stroke-width="${i ? 4 : 6}" stroke-linejoin="round" stroke-linecap="round"${draw ? ' pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"' : ""}/></g>`).join(""));
// little ice stars beside the frozen pieces
const ICESTAR = SV(40, 40, `<path d="M20 2 V38 M4 11 L36 29 M4 29 L36 11" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M20 2 V38 M4 11 L36 29 M4 29 L36 11" stroke="${ICE}" stroke-width="4" stroke-linecap="round"/>`);
// soft noise layers (seeded dots; the picture's brightness stays the same, only the pattern changes)
const NOISESV = (seed) => { const RS = mulberry32(seed); let s = "";
  for (let i = 0; i < 170; i++) { const w = 3 + Math.floor(RS() * 5); s += `<rect x="${Math.floor(RS() * FW)}" y="${Math.floor(RS() * FH)}" width="${w}" height="${Math.max(2, w - 2)}" fill="#fff"/>`; }
  return SVC(FW, FH, s); };

// ---------- player symbol: headphones + controller (no head, no face, no figure) ----------
const HEADSET = SV(300, 220, `<path d="M50 170 C40 60 100 14 150 14 C200 14 260 60 250 170" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/>
  <path d="M50 170 C40 60 100 14 150 14 C200 14 260 60 250 170" fill="none" stroke="${LILAC}" stroke-width="16" stroke-linecap="round"/>
  <path d="${rr(16, 120, 70, 96, 26)}" fill="${PINK}" stroke="${K}" stroke-width="8"/><path d="${rr(214, 120, 70, 96, 26)}" fill="${PINK}" stroke="${K}" stroke-width="8"/>
  <path d="M34 140 V194 M266 140 V194" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>`);
const CTRLIN = (p) => `<path d="M80 60 C160 22 400 22 480 60 C560 100 572 250 502 282 C452 302 404 262 362 232 H198 C156 262 108 302 58 282 C-12 250 0 100 80 60 Z" fill="${BODY}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M110 66 C190 44 280 42 340 46" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".2"/>
  <circle cx="150" cy="146" r="54" fill="${PAD}" stroke="${K}" stroke-width="7"/><circle cx="150" cy="146" r="24" fill="${LILAC}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(238, 140, 34, 18, 9)}" fill="${METAL}" stroke="${K}" stroke-width="5"/><path d="${rr(290, 140, 34, 18, 9)}" fill="${METAL}" stroke="${K}" stroke-width="5"/>
  <g id="${p}-b0"><circle cx="404" cy="104" r="26" fill="${PINK}" stroke="${K}" stroke-width="7"/></g>
  <g id="${p}-b1"><circle cx="456" cy="150" r="26" fill="${MINT}" stroke="${K}" stroke-width="7"/></g>
  <g id="${p}-b2"><circle cx="404" cy="196" r="26" fill="${PEACH}" stroke="${K}" stroke-width="7"/></g>`;
const CTRLSV = (p) => SV(560, 300, CTRLIN(p));

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
const NUMDOT = (t) => t.replace(/(\d)\.(\d)/g, '$1<span class="nd" style="display:inline-block;margin:0 0.08em;">.</span>$2');
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map(NUMDOT).join("<br/>")}</div></div>`;
};
const stk = (s, p) => s.replace(/STKC/g, p + "-stk");
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or counter) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };

const EXD = 0.1; // exit: shrink + dim over the last 3 frames, gone exactly at the cut
function scene(id, title, start, dur, css, body, js, opts = {}) {
  const exit = opts.exit !== false, kb = opts.kb !== false;
  const html = `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; overflow: hidden; }
    #${id}-out, #${id}-kb { position: absolute; inset: 0; transform-origin: 540px 1050px; }
    .${id}-stk { ${STK} }
    .spk { position: absolute; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    .fclip { position: absolute; overflow: hidden; border-radius: 22px; }
    .pc { position: absolute; }
    ${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="${id}-out"><div id="${id}-kb">
${body}
    </div></div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // visible from the cut frame on (no delayed fade-in), so no cut shows an empty picture
${kb ? `      tl.fromTo("#${id}-kb", { scale: 1 }, { scale: 1.03, duration: ${dur}, ease: "none" }, 0);` : ""}
${js}
${exit ? `      // exit: the old picture is gone exactly at the cut, the next one is there in the same frame
      tl.to("#${id}-out", { keyframes: { opacity: [1, 1, 0.5], scale: [1, 0.95, 0.88] }, duration: ${EXD}, ease: "none" }, ${f2(dur - EXD)});` : ""}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
  fs.writeFileSync(path.join(OUT, "compositions", `${id}.html`), html);
  return { id, title, start, dur };
}
const shake = (sel, at, a = 10, d = 0.4) => `      tl.to("${sel}", { keyframes: { x: [0, ${-a}, ${f2(a * 0.7)}, ${f2(-a * 0.4)}, 0], y: [0, ${f2(a * 0.3)}, ${f2(-a * 0.2)}, 0, 0] }, duration: ${d}, ease: "sine.inOut" }, ${at});`;
function burst(p, n, cx, cy, size, rad, seed, cols = [YEL, "#fff"], ry = 1) {
  const RS = mulberry32(seed);
  const items = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + RS() * 0.5; const r = rad * (0.75 + RS() * 0.25); return { x: Math.round(Math.cos(a) * r), y: Math.round(Math.sin(a) * r * ry), s: Math.round(size * (0.7 + RS() * 0.6)) }; });
  const html = items.map((it, i) => `<div id="${p}-${i}" class="spk" style="left:${cx - it.s / 2}px;top:${cy - it.s / 2}px;width:${it.s}px;height:${it.s}px;">${SPARK(cols[i % cols.length])}</div>`).join("");
  const js = (at) => items.map((it, i) => `      tl.fromTo("#${p}-${i}", { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 }, { keyframes: { x: [0, ${it.x}], y: [0, ${it.y}], scale: [0, 1, 0], rotation: [0, 120] }, duration: 0.6, ease: "power1.out", immediateRender: true }, ${at});`).join("\n");
  return { html, js };
}
// a flight along a parabola: x linear, y from y0 over a top to y1
const arcKF = (x0, y0, x1, y1, top, N = 10) => { const xs = [], ys = []; const cy = 2 * top - (y0 + y1) / 2;
  for (let i = 0; i <= N; i++) { const u = i / N; xs.push(f1(x0 + (x1 - x0) * u)); ys.push(f1((1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1)); }
  return { xs, ys }; };

// falling pieces in a clipped field: y runs over a cycle of M = field height + piece height (modifiers wrap it, seek-safe).
// The piece's box sits at top = -h, so y in [0, M) moves it from just above the field to just below it.
const fallJs = (sel, h, dist, ph, t0, d, ease) => { const M = FH + h;
  return `      tl.fromTo("${sel}", { y: 0 }, { y: ${dist}, duration: ${d}, ease: "${ease}", immediateRender: true, modifiers: { y: gsap.utils.unitize((v) => (((parseFloat(v) + ${ph}) % ${M}) + ${M}) % ${M}) } }, ${t0});`; };

// ================= HOOK picture (frame 0 = thumbnail motif): the screen, blocks frozen mid-fall, comic crack, LEVEL 157 =================
const screenCss = (p) => `
   #${p}-sc{${abs(SX, SY, SW, SHH)}}
   #${p}-fc{${abs(FX, FY, FW, FH)}}
   #${p}-hp{position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;}
   ${FROZEN.map((q, i) => { const [w, h] = pieceWH(q.sh, HU); return `#${p}-fz${i}{${abs(q.x, q.y, w, h)}}`; }).join("\n   ")}`;
const hookCss = (p) => screenCss(p) + `
   #${p}-ck{position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;}
   ${[[150, 150], [270, 140], [470, 250], [700, 180]].map(([x, y], i) => `#${p}-ic${i}{${abs(x, y, 40, 40)}}`).join("\n   ")}`;
const frozenPieces = (p) => FROZEN.map((q, i) => `        <div id="${p}-fz${i}" class="pc">${PIECE(q.sh, HU, q.col)}</div>`).join("\n");
const hookBody = (p) => stk(`      <div id="${p}-sc" class="STKC">${SCREENSV()}</div>
      <div id="${p}-fc" class="fclip">
${frozenPieces(p)}
        <div id="${p}-hp">${HEAPSV()}</div>
${[0, 1, 2, 3].map((i) => `        <div id="${p}-ic${i}" class="pc">${ICESTAR}</div>`).join("\n")}
        <div id="${p}-ck">${CRACKSV(p)}</div>
      </div>
${plate(`${p}-lv`, 178, 842, 470, 116, "LEVEL 157", 80, `background:${RED};`, "#fff")}`, p);
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookIdle = (p, t0, d) => `${FROZEN.map((_, i) => loopKF(`#${p}-fz${i}`, `{ x: [0, ${i % 2 ? 2 : -2}, 0, ${i % 2 ? -2 : 2}, 0] }`, t0, d, 0.24 + i * 0.03, t0 === 0 ? "" : ", immediateRender: false")).join("\n")}
${[0, 1, 2, 3].map((i) => `      gsap.set("#${p}-ic${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-ic${i}`, "{ scale: [1, 0.75, 1], rotation: [0, 30, 60] }", t0, d, 0.6 + i * 0.1, t0 === 0 ? "" : ", immediateRender: false")}`).join("\n")}
${loopKF(`#${p}-lv`, "{ scale: [1, 1.03, 1] }", t0, d, 0.8, t0 === 0 ? "" : ", immediateRender: false")}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Bildschirm, Bloecke eingefroren, Riss, LEVEL 157", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= ALTER: the player as a symbol (headphones over a controller) + a big block with a pixel "13" (c02) =================
{
  const p = "alter";
  const [s, d] = S(p);
  const one = [[2, 0], [1, 1], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [1, 6], [2, 6], [3, 6]];
  const three = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 1], [4, 2], [1, 3], [2, 3], [3, 3], [4, 4], [4, 5], [0, 6], [1, 6], [2, 6], [3, 6]];
  const u = 22, ox = 51, oy = 83; // pixel digits 154 px tall (smaller than the punchline "1")
  const TILE = SV(320, 320, `<path d="${rr(6, 6, 308, 308, 54)}" fill="${PINK}" stroke="${K}" stroke-width="9"/>
    <path d="M40 34 H150" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".45"/>
    ${[...one.map(([x, y]) => [ox + (x - 1) * u, oy + y * u]), ...three.map(([x, y]) => [ox + 4 * u + x * u, oy + y * u])].map(([x, y]) => `<rect x="${x + 1}" y="${y + 1}" width="${u - 2}" height="${u - 2}" rx="5" fill="#fff" stroke="${K}" stroke-width="2"/>`).join("")}`);
  const bits = [[560, 1240, MINT], [930, 870, LIME], [580, 860, LILAC]];
  scenes.push(scene(p, "Spieler-Symbol und Block mit 13", s, d,
    `#alter-hs{${abs(140, 860, 300, 220)}transform-origin:50% 100%;}
     #alter-ct{${abs(130, 1100, 320, 171)}transform-origin:50% 100%;}
     #alter-tl{${abs(600, 880, 320, 320)}transform-origin:50% 100%;}
     ${bits.map(([x, y], i) => `#alter-x${i}{${abs(x - 24, y - 24, 48, 48)}}`).join("\n     ")}`,
    stk(`      <div id="alter-ct" class="STKC">${CTRLSV("alter")}</div>
      <div id="alter-hs" class="STKC">${HEADSET}</div>
      <div id="alter-tl" class="STKC">${TILE}</div>
${bits.map(([, , c], i) => `      <div id="alter-x${i}" class="pc">${PIECE("one", 48, c)}</div>`).join("\n")}`, p),
    `${pop("#alter-ct", 0, 0.85, 0.25)}
${pop("#alter-hs", 0.05, 0.8, 0.3, 0, -20)}
      // the block with the number appears as a whole (scale + spring in y), visible from the cut frame
${pop("#alter-tl", 0, 0.8, 0.3, 0, -30)}
${bits.map((_, i) => `      tl.fromTo("#alter-x${i}", { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(0.3 + i * 0.1)});
${loopKF(`#alter-x${i}`, `{ y: [0, ${i % 2 ? -12 : -18}, 0], rotation: [0, ${i % 2 ? 8 : -8}, 0] }`, f2(0.6 + i * 0.1), f2(d - 0.75 - i * 0.1), 0.7)}`).join("\n")}
${loopKF("#alter-hs", "{ y: [0, -10, 0] }", 0.4, f2(d - 0.5), 0.9)}
      tl.to("#alter-tl", { keyframes: { rotation: [0, -3, 2, 0] }, duration: 0.8, ease: "sine.inOut" }, 0.5);`));
}

// ================= NES: a generic top-loading console silhouette, a cartridge slides in, plate NES-TETRIS (c03) =================
{
  const p = "nes";
  const [s, d] = S(p);
  const CON = SV(460, 210, `<path d="${rr(8, 44, 444, 160, 32)}" fill="#6A6FA8" stroke="${K}" stroke-width="9"/>
    <path d="${rr(44, 20, 372, 56, 20)}" fill="#4E5388" stroke="${K}" stroke-width="8"/>
    <path d="${rr(150, 30, 160, 20, 8)}" fill="${K}"/>
    <path d="M40 96 H200" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".22"/>
    <circle cx="74" cy="152" r="16" fill="${PAD}" stroke="${K}" stroke-width="6"/><circle cx="122" cy="152" r="16" fill="${PAD}" stroke="${K}" stroke-width="6"/>
    <path d="M250 130 H380 M250 152 H380 M250 174 H380" stroke="#4E5388" stroke-width="9" stroke-linecap="round"/>
    <circle id="nes-led" cx="412" cy="150" r="11" fill="${RED}" stroke="${K}" stroke-width="5"/>`);
  const CART = SV(150, 190, `<path d="${rr(6, 6, 138, 178, 16)}" fill="${LIME}" stroke="${K}" stroke-width="8"/>
    <path d="${rr(24, 26, 102, 82, 10)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/>
    ${cell(36, 60, 28, PINK)}${cell(64, 60, 28, MINT)}${cell(64, 32, 28, LILAC)}
    <path d="M30 132 H120 M30 152 H120" stroke="#8DB83A" stroke-width="8" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Generische Konsole, Modul, Schild NES-TETRIS", s, d,
    `#nes-ca{${abs(455, 860, 150, 190)}}
     #nes-co{${abs(310, 1030, 460, 210)}transform-origin:50% 100%;}
     #nes-pl{transform-origin:50% 50%;}`,
    stk(`      <div id="nes-ca" class="STKC">${CART}</div>
      <div id="nes-co" class="STKC">${CON}</div>
${plate("nes-pl", 270, 1282, 540, 112, "NES-TETRIS", 80, `background:${TEAL};`, "#fff")}`, p),
    `${pop("#nes-co", 0, 0.85, 0.3, 0, 18)}
${pop("#nes-ca", 0, 0.8, 0.25)}
      // the cartridge slides down into the slot (it sits behind the console)
      tl.to("#nes-ca", { y: 92, duration: 0.3, ease: "power2.in" }, 0.4);
      tl.to("#nes-co", { keyframes: { scaleY: [1, 0.95, 1.02, 1], scaleX: [1, 1.03, 0.99, 1] }, duration: 0.3, ease: "none" }, 0.7);
      gsap.set("#nes-led", { transformOrigin: "50% 50%" });
      tl.fromTo("#nes-led", { fill: "${RED}" }, { fill: "${LIME}", duration: 0.1, ease: "none", immediateRender: true }, 0.72);
${loopKF("#nes-led", "{ scale: [1, 1.25, 1] }", 0.8, f2(d - 0.9), 0.5)}
      // the name plate appears as a whole
${popWhole("#nes-pl", 0.55)}
${loopKF("#nes-pl", "{ y: [0, -6, 0] }", 0.9, f2(d - 1.0), 1.0)}`));
}

// ================= JAHR: a tear-off calendar, two blank sheets fly off, the sheet 1989 (c04) =================
const CALSV = (w, h) => SV(w, h, `<path d="${rr(4, 34, w - 8, h - 38, 28)}" fill="#2E3A66" stroke="${K}" stroke-width="8"/>
  <path d="M4 62 C4 46 16 34 32 34 H${w - 32} C${w - 16} 34 ${w - 4} 46 ${w - 4} 62 V110 H4 Z" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[w * 0.3, w * 0.7].map((x) => `<path d="${rr(x - 16, 0, 32, 74, 16)}" fill="${METAL}" stroke="${K}" stroke-width="7"/><circle cx="${x}" cy="74" r="10" fill="${K}"/>`).join("")}`);
{
  const p = "jahr";
  const [s, d] = S(p);
  scenes.push(scene(p, "Abreisskalender 1989", s, d,
    `#jahr-cl{${abs(330, 820, 420, 480)}transform-origin:50% 100%;}
     #jahr-s0, #jahr-s1{${abs(352, 948, 376, 330)}border-radius:16px;border:7px solid ${K};background:${CREAM};transform-origin:50% 0%;}
     #jahr-sh{transform-origin:50% 0%;}`,
    stk(`      <div id="jahr-cl" class="STKC">${CALSV(420, 480)}</div>
${plate("jahr-sh", 352, 948, 376, 330, "1989", 130, `background:${LILAC};`, "#fff")}
      <div id="jahr-s1"></div>
      <div id="jahr-s0"></div>`, p),
    `${pop("#jahr-cl", 0, 0.9, 0.25)}
      // two blank sheets fly off, the year sheet below is there as a whole
      tl.to("#jahr-s0", { scaleY: 0, y: -40, rotation: -6, duration: 0.16, ease: "power2.in" }, 0.08);
      tl.set("#jahr-s0", { opacity: 0 }, 0.24);
      tl.to("#jahr-s1", { scaleY: 0, y: -40, rotation: 6, duration: 0.16, ease: "power2.in" }, 0.26);
      tl.set("#jahr-s1", { opacity: 0 }, 0.42);
      tl.to("#jahr-sh", { keyframes: { rotation: [0, 2, -1.5, 0] }, duration: 0.6, ease: "sine.inOut" }, 0.45);
${loopKF("#jahr-cl", "{ y: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.7)}`));
}

// ================= TEMPO: the screen, blocks fall faster and faster, speed streaks, LEVEL 29 (c05) =================
const fieldBody = (p, pieces, extra = "") => `      <div id="${p}-sc" class="${p}-stk">${SCREENSV()}</div>
      <div id="${p}-fc" class="fclip">
${pieces.map((q, i) => `        <div id="${p}-pc${i}" class="pc">${PIECE(q.sh, HU, q.col)}</div>`).join("\n")}
        <div id="${p}-hp">${HEAPSV()}</div>
${extra}
      </div>`;
const fieldCss = (p, pieces) => `
   #${p}-sc{${abs(SX, SY, SW, SHH)}}
   #${p}-fc{${abs(FX, FY, FW, FH)}}
   #${p}-hp{position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;}
   ${pieces.map((q, i) => { const [w, h] = pieceWH(q.sh, HU); return `#${p}-pc${i}{${abs(q.x, -h, w, h)}}`; }).join("\n   ")}`;
{
  const p = "tempo";
  const [s, d] = S(p);
  const PCS = [{ sh: "duoV", col: [PEACH], x: 40 }, { sh: "stair5", col: [MINT], x: 150 }, { sh: "one", col: [PINK], x: 340 },
    { sh: "cup5", col: [LIME], x: 420 }, { sh: "tri", col: [LILAC], x: 590 }, { sh: "diag", col: [PINK], x: 250 }, { sh: "hook3", col: [MINT], x: 660 }];
  const RS = mulberry32(29);
  const ST = Array.from({ length: 9 }, (_, i) => ({ x: 30 + i * 84 + Math.floor(RS() * 30), ph: Math.floor(RS() * 600) }));
  scenes.push(scene(p, "Bloecke fallen immer schneller, LEVEL 29", s, d,
    fieldCss(p, PCS) + `
   ${ST.map((q, i) => `#tempo-st${i}{${abs(q.x, -100, 7, 100)}border-radius:4px;background:#fff;opacity:.35;}`).join("\n   ")}`,
    fieldBody(p, PCS, ST.map((_, i) => `        <div id="tempo-st${i}"></div>`).join("\n")) + "\n" +
    plate("tempo-lv", 178, 842, 420, 116, "LEVEL 29", 80, `background:${RED};`, "#fff"),
    `${pop("#tempo-sc", 0, 0.94, 0.25)}
${pop("#tempo-fc", 0, 0.94, 0.25)}
      // pieces accelerate (power2.in) - each wraps from below the heap back to above the field
${PCS.map((q, i) => { const [, h] = pieceWH(q.sh, HU); return fallJs(`#tempo-pc${i}`, h, f1((FH + h) * (3 + (i % 3))), Math.floor(RS() * (FH + h)), 0, d, "power2.in"); }).join("\n")}
${ST.map((q, i) => fallJs(`#tempo-st${i}`, 100, f1((FH + 100) * 6), q.ph, 0, d, "power2.in")).join("\n")}
      // the level plate appears as a whole
${popWhole("#tempo-lv", 0.1)}
      tl.to("#tempo-lv", { keyframes: { x: [0, -5, 5, -3, 0] }, duration: 0.3, ease: "none", repeat: 2 }, 1.0);`));
}

// ================= STOPP: an octagon stop sign "29" swings in, a striped barrier, blocks pile up against it (c06) =================
{
  const p = "stopp";
  const [s, d] = S(p);
  const oct = (cx, cy, r) => Array.from({ length: 8 }, (_, i) => { const a = (Math.PI / 8) * (2 * i + 1); return `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`; }).join(" L");
  const SIGN = SV(380, 380, `<path d="M${oct(190, 190, 184)} Z" fill="${RED}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M${oct(190, 190, 160)} Z" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
    <rect x="66" y="96" width="248" height="188" fill="none" stroke="none"/>
    <text x="190" y="252" text-anchor="middle" font-family="Lilita One" font-size="170" fill="#fff" stroke="${K}" stroke-width="16" paint-order="stroke fill" letter-spacing="3">29</text>`);
  const BAR = SV(820, 70, `<path d="${rr(5, 5, 810, 60, 30)}" fill="#fff" stroke="${K}" stroke-width="8"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${60 + i * 84} 9 L${100 + i * 84} 9 L${70 + i * 84} 61 L${30 + i * 84} 61 Z" fill="${RED}"/>`).join("")}
    <path d="${rr(5, 5, 810, 60, 30)}" fill="none" stroke="${K}" stroke-width="8"/>`);
  const PL = [{ sh: "duoH", col: [MINT], x: 150, w: 96 }, { sh: "one", col: [PEACH], x: 262, w: 48 }, { sh: "hook3", col: [LILAC], x: 770, w: 96 }, { sh: "one", col: [LIME], x: 880, w: 48 }];
  scenes.push(scene(p, "Stoppschild 29 und Schranke", s, d,
    `#stopp-po{${abs(520, 1150, 40, 170)}border-radius:12px;border:7px solid ${K};background:${METAL};}
     #stopp-sg{${abs(350, 790, 380, 380)}transform-origin:50% 100%;}
     #stopp-br{${abs(130, 1300, 820, 70)}transform-origin:50% 50%;}
     ${PL.map((q, i) => { const [w, h] = pieceWH(q.sh, HU); return `#stopp-b${i}{${abs(q.x, 1300 - h, w, h)}transform-origin:50% 100%;}`; }).join("\n     ")}`,
    stk(`      <div id="stopp-po" class="STKC"></div>
      <div id="stopp-sg" class="STKC">${SIGN}</div>
${PL.map((q, i) => `      <div id="stopp-b${i}" class="pc">${PIECE(q.sh, HU, q.col)}</div>`).join("\n")}
      <div id="stopp-br" class="STKC">${BAR}</div>`, p),
    `${pop("#stopp-po", 0, 0.9, 0.2)}
${pop("#stopp-br", 0, 0.9, 0.25)}
      // the sign swings in as a whole (rotation + scale, no overshoot)
      tl.fromTo("#stopp-sg", { scale: 0.8, rotation: -16 }, { scale: 1, rotation: 0, duration: 0.35, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#stopp-sg", { keyframes: { rotation: [0, 3, -2, 1, 0] }, duration: 1.0, ease: "sine.inOut" }, 0.5);
${PL.map((_, i) => `      tl.fromTo("#stopp-b${i}", { y: -260, opacity: 0 }, { keyframes: { y: [-260, 0], opacity: [0, 1, 1, 1] }, duration: 0.3, ease: "power2.in", immediateRender: true }, ${f2(0.15 + i * 0.14)});
      tl.to("#stopp-b${i}", { keyframes: { scaleY: [1, 0.85, 1.04, 1], scaleX: [1, 1.1, 0.98, 1] }, duration: 0.25, ease: "none" }, ${f2(0.45 + i * 0.14)});`).join("\n")}
${shake("#stopp-br", 0.46, 5, 0.3)}`));
}

// ================= TECHNIK: a generic controller; three finger symbols roll over the buttons in a wave (c07) =================
{
  const p = "technik";
  const [s, d] = S(p);
  const FING = SV(60, 140, `<path d="${rr(5, 5, 50, 130, 25)}" fill="#F1E6FF" stroke="${K}" stroke-width="7"/><path d="M18 22 V70" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`);
  const ARR = SV(240, 90, `<path d="M20 74 C60 10 170 6 214 54" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M20 74 C60 10 170 6 214 54" fill="none" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/>
    <path d="M226 26 L222 82 L172 62 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  const FX0 = [622, 688, 754];
  scenes.push(scene(p, "Controller, Finger rollen ueber die Tasten", s, d,
    `#technik-ct{${abs(260, 1020, 560, 300)}transform-origin:50% 100%;}
     ${FX0.map((x, i) => `#technik-f${i}{${abs(x, 900 + i * 22, 60, 140)}transform-origin:50% 100%;}`).join("\n     ")}
     #technik-ar{${abs(590, 800, 240, 90)}}`,
    stk(`      <div id="technik-ct" class="STKC">${CTRLSV("technik")}</div>
${FX0.map((_, i) => `      <div id="technik-f${i}" class="STKC">${FING}</div>`).join("\n")}
      <div id="technik-ar" class="STKC">${ARR}</div>`, p),
    `${pop("#technik-ct", 0, 0.85, 0.3, 0, 18)}
${FX0.map((_, i) => `      tl.fromTo("#technik-f${i}", { scale: 0.6, rotation: ${-10 + i * 8} }, { scale: 1, rotation: ${-10 + i * 8}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(0.05 + i * 0.05)});`).join("\n")}
      tl.fromTo("#technik-ar", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.35, ease: "power2.out", immediateRender: true }, 0.3);
      // the rolling wave: each finger presses in turn, its button dips
${[0, 1, 2].map((i) => `      gsap.set("#technik-b${i}", { transformOrigin: "50% 50%" });
${loopKF(`#technik-f${i}`, "{ y: [0, 30, 0, 0, 0] }", f2(0.45 + i * 0.1), f2(d - 0.65 - i * 0.1), 0.5)}
${loopKF(`#technik-b${i}`, "{ scale: [1, 0.82, 1, 1, 1] }", f2(0.45 + i * 0.1), f2(d - 0.65 - i * 0.1), 0.5)}`).join("\n")}
${loopKF("#technik-ar", "{ x: [0, 10, 0] }", 0.7, f2(d - 0.8), 0.5)}`));
}

// ================= ROLLING: a hanging sign "ROLLING", a spinning round arrow, small blocks tumble along (c08) =================
{
  const p = "rolling";
  const [s, d] = S(p);
  const RING = SV(240, 240, `<g id="rolling-rg"><path d="M120 22 A98 98 0 0 1 214 104" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M120 22 A98 98 0 0 1 214 104" fill="none" stroke="${MINT}" stroke-width="13" stroke-linecap="round"/>
    <path d="M120 218 A98 98 0 0 1 26 136" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M120 218 A98 98 0 0 1 26 136" fill="none" stroke="${MINT}" stroke-width="13" stroke-linecap="round"/>
    <path d="M190 104 L238 104 L214 142 Z" fill="${MINT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M50 136 L2 136 L26 98 Z" fill="${MINT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
  const CH = SV(20, 90, `<path d="M10 4 V86" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M10 4 V86" stroke="${METAL}" stroke-width="5" stroke-linecap="round" stroke-dasharray="12 8"/>`);
  scenes.push(scene(p, "Schild ROLLING", s, d,
    `#rolling-rl{${abs(250, 796, 580, 26)}border-radius:13px;border:6px solid ${K};background:${METAL};}
     #rolling-c0{${abs(340, 808, 20, 90)}} #rolling-c1{${abs(720, 808, 20, 90)}}
     #rolling-sg{transform-origin:50% -60px;}
     #rolling-rn{${abs(420, 1100, 240, 240)}}
     ${[0, 1, 2].map((i) => `#rolling-k${i}{${abs(150 + i * 70, 1312, 56, 56)}transform-origin:50% 50%;}`).join("\n     ")}`,
    stk(`      <div id="rolling-rl" class="STKC"></div>
      <div id="rolling-c0">${CH}</div><div id="rolling-c1">${CH}</div>
${plate("rolling-sg", 240, 890, 600, 170, "ROLLING", 110, `background:${PINK};`, "#fff")}
      <div id="rolling-rn" class="STKC">${RING}</div>
${[0, 1, 2].map((i) => `      <div id="rolling-k${i}" class="pc">${PIECE("one", 56, [LIME, PEACH, LILAC][i])}</div>`).join("\n")}`, p),
    `      // the sign appears as a whole and swings on its chains
${pop("#rolling-sg", 0, 0.75, 0.25)}
      tl.to("#rolling-sg", { keyframes: { rotation: [0, 2.5, -2, 1, 0] }, duration: 1.2, ease: "sine.inOut" }, 0.3);
${pop("#rolling-rl", 0, 0.9, 0.2)}
${pop("#rolling-rn", 0.05, 0.6, 0.3)}
      gsap.set("#rolling-rg", { svgOrigin: "120 120" });
      tl.fromTo("#rolling-rg", { rotation: 0 }, { rotation: 540, duration: ${d}, ease: "none", immediateRender: true }, 0);
${[0, 1, 2].map((i) => `      tl.fromTo("#rolling-k${i}", { x: 0, rotation: 0 }, { x: ${560 - i * 20}, rotation: 360, duration: ${f2(d - 0.15)}, ease: "none", immediateRender: true }, 0.05);
      tl.to("#rolling-k${i}", { keyframes: { y: [0, -10, 0, -10, 0, -10, 0, -10, 0] }, duration: ${f2(d - 0.15)}, ease: "none" }, 0.05);`).join("\n")}`));
}

// ================= ZAEHLER: a level counter counts up 30 ... 140, an arrow up, a block column grows (c09) =================
const counterPlate = (id, val) => plate(id, 290, 900, 500, 300, `LEVEL|<span id="${id}-n" style="display:inline-block;">${val}</span>`, 120, `background:${RED};`, "#fff");
{
  const p = "zaehler";
  const [s, d] = S(p);
  const ARRU = SV(120, 240, `<path d="M60 8 L112 90 H80 V232 H40 V90 H8 Z" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Level-Zaehler zaehlt hoch", s, d,
    `#zaehler-ar{${abs(830, 930, 120, 240)}}
     ${Array.from({ length: 6 }, (_, i) => `#zaehler-c${i}{${abs(150, 1300 - (i + 1) * 64, 64, 64)}transform-origin:50% 50%;}`).join("\n     ")}`,
    stk(`${counterPlate("zaehler-pl", 30)}
      <div id="zaehler-ar" class="STKC">${ARRU}</div>
${Array.from({ length: 6 }, (_, i) => `      <div id="zaehler-c${i}" class="pc">${PIECE("one", 64, PAL[i % 5])}</div>`).join("\n")}`, p),
    `      // the counter appears as a whole, then counts up (whole numbers only)
${pop("#zaehler-pl", 0, 0.75, 0.25)}
      tl.fromTo("#zaehler-pl-n", { innerText: 30 }, { innerText: 140, snap: { innerText: 1 }, duration: ${f2(d - 0.55)}, ease: "power1.in", immediateRender: true }, 0.3);
${pop("#zaehler-ar", 0, 0.7, 0.25)}
${loopKF("#zaehler-ar", "{ y: [0, -24, 0] }", 0.3, f2(d - 0.4), 0.45)}
${Array.from({ length: 6 }, (_, i) => `      tl.fromTo("#zaehler-c${i}", { scale: 0 }, { scale: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, ${f2(0.3 + i * 0.28)});`).join("\n")}`));
}

// ================= REKORD: the counter stands at 157, rays turn behind it, sparkles (c10) =================
{
  const p = "rekord";
  const [s, d] = S(p);
  const RAYS = SV(700, 700, `<g id="rekord-rg">${Array.from({ length: 12 }, (_, i) => { const a0 = (i / 12) * Math.PI * 2, a1 = a0 + Math.PI / 18; return `<path d="M350 350 L${f1(350 + 330 * Math.cos(a0))} ${f1(350 + 330 * Math.sin(a0))} L${f1(350 + 330 * Math.cos(a1))} ${f1(350 + 330 * Math.sin(a1))} Z" fill="${YEL}" opacity=".3"/>`; }).join("")}</g>`);
  const b = burst("rekord-sp", 8, 540, 1050, 54, 330, 157, [YEL, "#fff", MINT]);
  scenes.push(scene(p, "Zaehler bei 157 mit Strahlen", s, d,
    `#rekord-ry{${abs(190, 700, 700, 700)}}`,
    stk(`      <div id="rekord-ry">${RAYS}</div>
${counterPlate("rekord-pl", 157)}
${b.html}`, p),
    `      gsap.set("#rekord-rg", { svgOrigin: "350 350" });
      tl.fromTo("#rekord-rg", { rotation: 0, scale: 0.7 }, { rotation: 40, scale: 1, duration: ${d}, ease: "power1.out", immediateRender: true }, 0);
      // the counter is there from the cut frame (it arrived at 157) and pulses once
      tl.to("#rekord-pl", { keyframes: { scale: [1, 1.08, 1] }, duration: 0.35, ease: "sine.inOut" }, 0.1);
${b.js(0.12)}
${loopKF("#rekord-pl", "{ y: [0, -8, 0] }", 0.6, f2(d - 0.7), 0.7)}`));
}

// ================= FRIEREN: blocks fall fast, then the picture freezes exactly in the hook pose; ice tint, soft noise, EINGEFROREN (c11) =================
const FZ = 0.5; // freeze moment (scene time)
const NZ = [0, 1, 2]; // noise layers
const noiseCss = (p) => NZ.map((i) => `#${p}-nz${i}{position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;opacity:0;}`).join("\n   ") + `
   #${p}-ti{position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;background:rgba(150,215,255,.2);}`;
const noiseBody = (p, seed) => `        <div id="${p}-ti"></div>
${NZ.map((i) => `        <div id="${p}-nz${i}">${NOISESV(seed + i)}</div>`).join("\n")}`;
// one layer visible at a time, switching every 0.1 s at a low, constant opacity (no strobe, no flash)
const noiseRun = (p, t0, t1) => { let js = ""; let k = 0;
  for (let t = t0; t < t1 - 1e-6; t = f2(t + 0.1), k++) NZ.forEach((i) => { js += `      tl.set("#${p}-nz${i}", { opacity: ${k % 3 === i ? 0.16 : 0} }, ${f2(t)});\n`; });
  return js; };
{
  const p = "frieren";
  const [s, d] = S(p);
  const PCS = FROZEN.map((q) => ({ ...q }));
  scenes.push(scene(p, "Spiel friert ein, sanftes Rauschen", s, d,
    fieldCss(p, PCS) + "\n   " + noiseCss(p) + `
   ${[[150, 150], [270, 140], [470, 250], [700, 180]].map(([x, y], i) => `#${p}-ic${i}{${abs(x, y, 40, 40)}}`).join("\n   ")}`,
    fieldBody(p, PCS, `${[0, 1, 2, 3].map((i) => `        <div id="${p}-ic${i}" class="pc">${ICESTAR}</div>`).join("\n")}
${noiseBody(p, 500)}`) + "\n" +
    plate("frieren-lv", 178, 842, 470, 116, "LEVEL 157", 80, `background:${RED};`, "#fff") + "\n" +
    plate("frieren-pl", 225, 1080, 630, 120, "EINGEFROREN", 84, `background:${ICE};`),
    `      // fast fall until the freeze: every piece stops exactly where the hook picture shows it
${PCS.map((q, i) => { const [, h] = pieceWH(q.sh, HU); const M = FH + h, dist = f1(M * 1.4), yT = q.y + h; const ph = f1((((yT - dist) % M) + M) % M); return fallJs(`#frieren-pc${i}`, h, dist, ph, 0, FZ, "none"); }).join("\n")}
      // the freeze: ice tint fades in softly, the noise starts at a low level, ice stars pop
      tl.fromTo("#frieren-ti", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: true }, ${FZ});
${noiseRun(p, FZ, d)}
${[0, 1, 2, 3].map((i) => `      gsap.set("#frieren-ic${i}", { transformOrigin: "50% 50%" });
      tl.fromTo("#frieren-ic${i}", { scale: 0 }, { scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(FZ + 0.05 + i * 0.05)});`).join("\n")}
${popWhole("#frieren-pl", f2(FZ + 0.25))}
${loopKF("#frieren-pl", "{ scale: [1, 1.03, 1] }", f2(FZ + 0.6), f2(d - FZ - 0.7), 0.8)}`));
}

// ================= ABSTURZ: the frozen picture, a comic crack runs over the glass, the screen jolts, shards drop (c12) =================
{
  const p = "absturz";
  const [s, d] = S(p);
  const SHARD = (i) => SV(40, 40, `<path d="M4 6 L36 ${10 + i * 6} L${14 + i * 4} 36 Z" fill="#DDE8FF" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
  const SHP = [[420, 520], [500, 500], [380, 470]];
  scenes.push(scene(p, "Comic-Riss, Absturz", s, d,
    screenCss(p) + "\n   " + noiseCss(p) + `
   #${p}-ck{position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;}
   #${p}-sh{position:absolute;inset:0;}
   ${SHP.map(([x, y], i) => `#${p}-d${i}{${abs(x - 20, y - 300, 40, 40)}}`).join("\n   ")}`,
    `      <div id="absturz-sh">
` + stk(`      <div id="${p}-sc" class="STKC">${SCREENSV()}</div>
      <div id="${p}-fc" class="fclip">
${frozenPieces(p)}
        <div id="${p}-hp">${HEAPSV()}</div>
${noiseBody(p, 700)}
        <div id="${p}-ck">${CRACKSV(p, true)}</div>
${SHP.map((_, i) => `        <div id="${p}-d${i}" class="pc">${SHARD(i)}</div>`).join("\n")}
      </div>
${plate(`${p}-lv`, 178, 842, 470, 116, "LEVEL 157", 80, `background:${RED};`, "#fff")}`, p) + `
      </div>`,
    `${noiseRun(p, 0, d)}
      // the crack draws itself (main line, then the branches)
${[0, 1, 2, 3, 4].map((i) => `      tl.to("#absturz-ck${i} path", { attr: { "stroke-dashoffset": 0 }, duration: ${i ? 0.15 : 0.3}, ease: "power2.out" }, ${f2(i ? 0.35 + i * 0.05 : 0.1)});`).join("\n")}
      // soft jolt (sine, small) when it breaks
      tl.to("#absturz-sh", { keyframes: { x: [0, -8, 6, -4, 2, 0], y: [0, 4, -3, 2, 0, 0], rotation: [0, -0.8, 0.6, -0.3, 0, 0] }, duration: 0.5, ease: "sine.inOut" }, 0.38);
      tl.to("#absturz-sh", { rotation: -1.5, duration: 0.4, ease: "power2.out" }, 0.9);
${SHP.map((_, i) => `      gsap.set("#absturz-d${i}", { opacity: 0 });
      tl.set("#absturz-d${i}", { opacity: 1 }, ${f2(0.55 + i * 0.15)});
      tl.fromTo("#absturz-d${i}", { y: 0, rotation: 0 }, { y: 330, rotation: ${i % 2 ? -160 : 200}, duration: 0.7, ease: "power2.in", immediateRender: false }, ${f2(0.55 + i * 0.15)});`).join("\n")}`));
}

// ================= ERSTER: a trophy with a moving shine, twinkling sparks, the player symbol beside it (c13) =================
const CUP = "M80 40 H260 C262 150 236 230 170 262 C104 230 78 150 80 40 Z";
const TROPHYSV = (p) => SV(340, 460, `<defs><clipPath id="${p}-cc"><path d="${CUP}"/></clipPath></defs>
  <path d="M82 70 C20 66 20 170 104 188" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M82 70 C20 66 20 170 104 188" fill="none" stroke="${YEL}" stroke-width="11" stroke-linecap="round"/>
  <path d="M258 70 C320 66 320 170 236 188" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M258 70 C320 66 320 170 236 188" fill="none" stroke="${YEL}" stroke-width="11" stroke-linecap="round"/>
  <path d="M150 256 H190 L198 330 H142 Z" fill="#E0A800" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${CUP}" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <g clip-path="url(#${p}-cc)"><rect id="${p}-gl" x="-120" y="0" width="54" height="300" fill="#fff" opacity=".6" transform="skewX(-20)"/></g>
  <path d="M170 92 L183 124 L218 126 L191 148 L200 182 L170 163 L140 182 L149 148 L122 126 L157 124 Z" fill="${ORANGE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M100 60 C104 120 118 170 140 206" fill="none" stroke="#FFF1B8" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(96, 326, 148, 46, 12)}" fill="#3A4466" stroke="${K}" stroke-width="8"/><path d="${rr(74, 368, 192, 76, 16)}" fill="#2E3A66" stroke="${K}" stroke-width="8"/>
  <path d="${rr(110, 392, 120, 26, 10)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/>`);
{
  const p = "erster";
  const [s, d] = S(p);
  const SP = [[340, 860], [760, 900], [330, 1120], [780, 1160], [560, 820]];
  scenes.push(scene(p, "Pokal glaenzt", s, d,
    `#erster-gw{${abs(320, 820, 440, 440)}border-radius:50%;background:radial-gradient(circle, rgba(255,210,63,.45) 0%, rgba(255,210,63,0) 68%);}
     #erster-tr{${abs(370, 830, 340, 460)}transform-origin:50% 100%;}
     #erster-hs{${abs(120, 1180, 180, 132)}}
     #erster-ct{${abs(104, 1300, 212, 114)}}
     ${SP.map(([x, y], i) => `#erster-s${i}{${abs(x - 30, y - 30, 60, 60)}transform-origin:50% 50%;}`).join("\n     ")}`,
    stk(`      <div id="erster-gw"></div>
      <div id="erster-tr" class="STKC">${TROPHYSV(p)}</div>
      <div id="erster-ct" class="STKC">${CTRLSV("erster")}</div>
      <div id="erster-hs" class="STKC">${HEADSET}</div>
${SP.map((_, i) => `      <div id="erster-s${i}" class="spk">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n")}`, p),
    `${pop("#erster-tr", 0, 0.8, 0.3, 0, 24)}
${pop("#erster-ct", 0.05, 0.8, 0.25)}
${pop("#erster-hs", 0.1, 0.8, 0.25)}
${loopKF("#erster-gw", "{ scale: [1, 1.12, 1], opacity: [1, 0.7, 1] }", 0, d, 0.6)}
      tl.fromTo("#erster-gl", { attr: { x: -120 } }, { attr: { x: 380 }, duration: 0.55, ease: "power1.inOut", immediateRender: true, repeat: 1, repeatDelay: 0.35 }, 0.3);
${SP.map((_, i) => `      tl.fromTo("#erster-s${i}", { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1, 0.4, 1, 0], rotation: [0, 90] }, duration: 1.0, ease: "sine.inOut", immediateRender: true }, ${f2(0.15 + i * 0.15)});`).join("\n")}`));
}

// ================= JAHRE: the calendar sheet 1989 flips up to 2023, badge "34 JAHRE" (c14) =================
{
  const p = "jahre";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kalender 1989 blaettert zu 2023, 34 Jahre", s, d,
    `#jahre-cl{${abs(350, 800, 380, 440)}transform-origin:50% 100%;}
     #jahre-a{transform-origin:50% 0%;}`,
    stk(`      <div id="jahre-cl" class="STKC">${CALSV(380, 440)}</div>
${plate("jahre-b", 370, 920, 340, 300, "2023", 120, `background:${MINT};`, "#fff").replace('class="plate"', 'class="plate" data-layout-allow-overlap')}
${plate("jahre-a", 370, 920, 340, 300, "1989", 120, `background:${LILAC};`, "#fff").replace('class="plate"', 'class="plate" data-layout-allow-overlap')}
${plate("jahre-pl", 330, 1286, 420, 112, "34 JAHRE", 80, `background:${TEAL};`, "#fff")}`, p),
    `${pop("#jahre-cl", 0, 0.92, 0.25)}
      // the 1989 sheet flips up and away; 2023 lies below as a whole
      tl.to("#jahre-a", { scaleY: 0, y: -30, duration: 0.22, ease: "power2.in" }, 0.45);
      tl.set("#jahre-a", { opacity: 0 }, 0.67);
      tl.to("#jahre-b", { keyframes: { rotation: [0, -2, 1.5, 0] }, duration: 0.5, ease: "sine.inOut" }, 0.67);
      // the badge appears as a whole
${popWhole("#jahre-pl", 0.85, -4, -2)}
${loopKF("#jahre-pl", "{ y: [0, -6, 0] }", 1.2, f2(d - 1.3), 0.6)}`));
}

// ================= VERSUCH: Klotz's own try - an empty practice field, one block sinks down very slowly, START blinks (c15) =================
{
  const p = "versuch";
  const [s, d] = S(p);
  scenes.push(scene(p, "Uebungsfeld, ein Block sinkt langsam", s, d,
    `#versuch-fd{${abs(200, 820, 680, 470)}border-radius:30px;border:7px dashed rgba(255,255,255,.55);background:rgba(18,26,54,.75);}
     #versuch-bk{${abs(505, 860, 70, 70)}}
     #versuch-mk{${abs(470, 1240, 140, 14)}border-radius:7px;background:rgba(255,255,255,.35);}
     #versuch-st{transform-origin:50% 50%;}`,
    `      <div id="versuch-fd"></div>
      <div id="versuch-mk"></div>
      <div id="versuch-bk" class="pc">${PIECE("one", 70, MINT)}</div>
${plate("versuch-st", 230, 1150, 290, 110, "START", 76, `background:${LIME};`)}`,
    `${pop("#versuch-fd", 0, 0.94, 0.25)}
${popWhole("#versuch-st", 0.1)}
      tl.fromTo("#versuch-bk", { y: 0 }, { y: 240, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${loopKF("#versuch-st", "{ scale: [1, 1.05, 1] }", 0.4, f2(d - 0.5), 0.75)}`));
}

// ================= GAMEOVER: a small field overflowing with a messy heap; a soft red pulse, the heap slumps (c16) =================
{
  const p = "gameover";
  const [s, d] = S(p);
  const RS = mulberry32(1);
  const COLS = [6, 7, 5, 8, 6, 7, 5, 6];
  let heap = "";
  COLS.forEach((h, i) => { for (let j = 0; j < h; j++) { const x = 16 + i * 54 + Math.floor((RS() - 0.5) * 10), y = 470 - (j + 1) * 54 + Math.floor(RS() * 6); heap += `<g transform="rotate(${f1((RS() - 0.5) * 14)} ${x + 27} ${y + 27})">${cell(x, y, 54, PAL[Math.floor(RS() * 5)])}</g>`; } });
  scenes.push(scene(p, "Ueberfuelltes Feld, Game over", s, d,
    `#gameover-fr{${abs(140, 830, 480, 490)}border-radius:30px;border:9px solid ${K};background:${SCR};box-shadow:0 0 0 7px ${FRAME};}
     #gameover-gw{${abs(140, 830, 480, 490)}border-radius:30px;border:9px solid ${RED};opacity:0;}
     #gameover-fc{${abs(150, 840, 460, 470)}}
     #gameover-hp{position:absolute;left:0;top:0;width:460px;height:470px;transform-origin:50% 100%;}`,
    `      <div id="gameover-fr"></div>
      <div id="gameover-fc" class="fclip"><div id="gameover-hp">${SVC(460, 470, heap)}</div></div>
      <div id="gameover-gw"></div>`,
    `${pop("#gameover-fr", 0, 0.94, 0.2)}
      // soft red pulse of the frame (slow, never a flash)
${loopKF("#gameover-gw", "{ opacity: [0, 0.8, 0] }", 0.1, f2(d - 0.2), 0.9)}
      tl.to("#gameover-hp", { keyframes: { scaleY: [1, 0.9, 1.02, 1], scaleX: [1, 1.04, 0.99, 1] }, duration: 0.4, ease: "none" }, 0.35);
${shake("#gameover-fc", 0.35, 6, 0.4)}`));
}

// ================= FRAGE + loop: a comment card with a controller icon, typing bars and a check badge; then the hook picture again (c17 + c18) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c18[0] - s);
  const CARD = SV(640, 340, `<path d="M40 10 H600 C622 10 630 18 630 40 V250 C630 272 622 280 600 280 H170 L96 334 L110 280 H40 C18 280 10 272 10 250 V40 C10 18 18 10 40 10 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`);
  const hookIds = [`#${p}-sc`, `#${p}-fc`, `#${p}-lv`];
  const own = ["#frage-cd", "#frage-ci", "#frage-l0", "#frage-l1", "#frage-l2", "#frage-ok"];
  const OK = SV(120, 120, `<circle cx="60" cy="60" r="52" fill="${MINT}" stroke="${K}" stroke-width="8"/><path d="M34 62 L54 82 L88 40" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 62 L54 82 L88 40" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Kommentar-Frage und Loop", s, d, hookCss(p) + `
     #frage-cd{${abs(140, 830, 640, 340)}transform-origin:20% 100%;}
     #frage-ci{${abs(180, 880, 200, 107)}}
     ${[[410, 890, 300], [410, 950, 240], [180, 1030, 420]].map(([x, y, w], i) => `#frage-l${i}{${abs(x, y, w, 30)}border-radius:15px;background:#C9CFE6;transform-origin:0% 50%;}`).join("\n     ")}
     #frage-ok{${abs(800, 820, 120, 120)}transform-origin:50% 50%;}`,
    hookBody(p) + `
      <div id="frage-cd" class="frage-stk">${CARD}</div>
      <div id="frage-ci">${CTRLSV("frage")}</div>
${[0, 1, 2].map((i) => `      <div id="frage-l${i}"></div>`).join("\n")}
      <div id="frage-ok" class="frage-stk">${OK}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-cd", 0, 0.7, 0.3)}
${pop("#frage-ci", 0.1, 0.6, 0.25)}
${[0, 1, 2].map((i) => `      tl.fromTo("#frage-l${i}", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
      tl.fromTo("#frage-ok", { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 1.3);
${loopKF("#frage-ok", "{ y: [0, -10, 0] }", 1.6, f2(LOOP - 1.65), 0.6)}
${loopKF("#frage-cd", "{ y: [0, -6, 0] }", 0.4, f2(LOOP - 0.45), 0.9)}
      // loop (${LOOP}): hard switch in one frame - card gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night blue, faint big pixel squares drifting (whole periods: loop-seamless), a dark floor =================
{
  const RS = mulberry32(1989);
  const SQ = Array.from({ length: 9 }, (_, i) => ({ x: 60 + Math.floor(RS() * 900), y: 260 + Math.floor(RS() * 1300), s: 40 + Math.floor(RS() * 60), c: PAL[i % 5], a: 0.07 + RS() * 0.05 }));
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0E1530 0%, #16204A 50%, #222E62 100%); }
    .bg-sq { position: absolute; border-radius: 22%; }
    #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
${SQ.map((q, i) => `    <div id="bg-q${i}" class="bg-sq" style="left:${q.x}px;top:${q.y}px;width:${q.s}px;height:${q.s}px;background:${q.c};opacity:${f2(q.a)};"></div>`).join("\n")}
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1740 C300 1728 780 1728 1080 1740 L1080 1920 L0 1920 Z" fill="#1B2550"/>
      <path d="M0 1740 C300 1728 780 1728 1080 1740" fill="none" stroke="#3A4677" stroke-width="6"/>
      <path d="M120 1820 H300 M420 1860 H600" stroke="#2A3670" stroke-width="10" stroke-linecap="round"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // squares float up and down and turn: whole periods over the film, so the last frame leads straight back into frame 0
${SQ.map((q, i) => `      tl.fromTo("#bg-q${i}", { y: 0, rotation: 0 }, { y: ${i % 2 ? -40 : 40}, rotation: ${i % 2 ? 20 : -20}, duration: ${(P / (2 * (1 + (i % 3)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (1 + (i % 3)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest, 270 px: the "1"). "/" line break. "+" glues a word to the one before (no gap): counted as one word.
// "#" a date badge (the year in a red pill, 130 px Lilita, white digits with a 16 px outline; a dateline, not a caption word).
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Against orphans, over-wide lines and > 6 words (each change keeps the meaning): "Das Spiel: / Tetris für / das NES.", "Ab Level 29: / irre SCHNELL.",
// "„ROLLING“ / heißt sie.", "Lange galt: Hier / ist SCHLUSS.", "Er bringt es / zum ABSTURZ.", "Als ERSTER / Mensch der Welt.", "Welches / Spiel hast du / mal „besiegt“?".
const HOOKW = ["#2023:", "/", "Er", "spielt", "/", "Tetris", "*KAPUTT."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Und", "er", "ist", "/", "erst", "*13."] },
  { id: "c03", words: ["Das", "Spiel:", "/", "Tetris", "für", "/", "das", "NES."] },
  { id: "c04", words: ["Erschienen", "*1989."] },
  { id: "c05", words: ["Ab", "Level", "*29:", "/", "irre", "*SCHNELL."] },
  { id: "c06", words: ["Lange", "galt:", "Hier", "/", "ist", "*SCHLUSS."], shake: true },
  { id: "c07", words: ["Dann", "kommt", "eine", "/", "neue", "*TECHNIK."] },
  { id: "c08", words: ["*„ROLLING“", "/", "heißt", "sie."] },
  { id: "c09", words: ["Damit", "geht", "es", "/", "immer", "*WEITER."] },
  { id: "c10", words: ["Dezember", "*2023,", "/", "Level", "*157."] },
  { id: "c11", words: ["Plötzlich:", "/", "Das", "Spiel", "/", "*FRIERT", "ein."] },
  { id: "c12", words: ["Er", "bringt", "es", "/", "zum", "*ABSTURZ."], shake: true },
  { id: "c13", words: ["Als", "*ERSTER", "/", "Mensch", "der", "Welt."] },
  { id: "c14", words: ["*34", "Jahre", "nach", "/", "dem", "Erscheinen."] },
  { id: "c15", words: ["Klotz", "versucht", "/", "es", "auch", "+…"] },
  { id: "c16", words: ["Level", "!1.", "/", "Game", "over."], shake: true },
  { id: "c17", words: ["Welches", "/", "Spiel", "hast", "du", "/", "mal", "„besiegt“?"], hard: true },
  { id: "c18", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const glue = (w) => w[0] === "+";
  const core = (w) => (glue(w) ? w.slice(1) : w);
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(core(w)[0]) && core(w).length > 1 ? core(w)[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? core(w).slice(1) : core(w)).replace(/</g, "&lt;"));
    if (k === "#") return `<span id="${c.id}-yr" class="yr">${txt}</span>`;
    const nx = c.words[i + 1] === "/" ? c.words[i + 2] : c.words[i + 1];
    const prev = c.words[i - 1];
    const pk = glue(w) && prev ? kind(prev) : "";
    const kk = k || pk;
    const gl = [glue(w) ? "gl" : "", nx && glue(nx) ? "gr" : ""].filter(Boolean).join(" ");
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[kk] + (gl ? " " + gl : "");
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  let inner = "";
  spans.forEach((sp, i) => { inner += (i && !glue(c.words[i]) ? " " : "") + sp; });
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner.replace(/ <br\/> /g, "<br/>").replace(/ <br\/>/g, "<br/>").replace(/<br\/> /g, "<br/>")}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, lastAt = c.s;
  c.words.forEach((w, i) => {
    let k = kind(w);
    if (k === "br" || k === "#") return;
    if (!glue(w)) wc++;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = glue(w) ? lastAt : f2(c.s + 0.02 + n * STG);
    lastAt = at;
    if (!glue(w)) n++;
    if (glue(w) && c.words[i - 1] && kind(c.words[i - 1])) k = kind(c.words[i - 1]);
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      if (c.shake && !glue(w)) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
      full = Math.max(full, at + KD);
    } else {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: ${PD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 26 }, { y: 0, duration: ${PD}, ease: "back.out(1.6)" }, ${at});\n`;
      full = Math.max(full, at + PD);
    }
  });
  if (wc > 6) throw new Error(c.id + " has more than 6 words");
  if (c.loop) { report.push(`${c.id} loop copy of c01, complete @${full.toFixed(2)} (end ${c.e})`); if (full > DUR - 0.1) throw new Error("loop caption not complete before the end"); continue; }
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.01);
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * wc);
  report.push(`${c.id} ${wc}w ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: 92px; line-height: 1.12; color: #fff; letter-spacing: 0; word-spacing: 0; }
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .w.gl { margin-left: 0; } .w.gr { margin-right: 0; }
    .g { display: inline-block; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.02em; }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 270px; line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 14px 0 #050814; }
    .yr { display: inline-block; margin: 0 0 14px; padding: 8px 34px 10px; border: 7px solid ${K}; border-radius: 24px; background: ${RED};
      font-family: 'Lilita One'; font-weight: 400; font-size: 130px; line-height: 1.0; letter-spacing: 0.02em; color: #fff;
      -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; box-shadow: 0 12px 0 rgba(5,8,20,.55); }
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${capHtml}  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
${capJs}      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`);

// ================= Klotz (rig from Folge 1-16; new gag: block tower, blocks on his head, a mini trophy) =================
// eyes always open: no mood closes the lids.
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  jawdrop:    { eye: 1.18, ps: 0.55, px: -6, py: -8, bL: -22, bR: -22, tL: -4, tR: -4, mx: 1.1, my: 1.7, jy: 14, g: 0, aR: -45, aL: 45 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40, aL: 15 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  eager:      { eye: 1.08, ps: 1.05, px: -10, py: -6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aR: -40, aL: 60 },
  stack:      { eye: 1.06, ps: 1.0, px: -18, py: 4, bL: -16, bR: -10, tL: -2, tR: 4, mx: 0.35, my: 0.3, g: 0, aR: -20, aL: 70 },
  bonk:       { eye: 1.16, ps: 0.5, px: 0, py: -10, bL: -22, bR: -22, tL: 6, tR: 6, mx: 0.9, my: 1.3, jy: 8, g: 0, aR: -40, aL: 50 },
  proud:      { eye: 1.04, ps: 1, px: -16, py: 2, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -50, aL: 75 },
};
const LOOPK = C.c18[0];
const STACK0 = f2(C.c15[0] + 0.15);           // three tower blocks drop, one after the other
const FALL_T = f2(C.c16[0] + 0.3);            // two blocks fall on his head
const HOP_T = f2(C.c17[0] + 0.35);            // the head blocks hop over and become the trophy's handles
const moods = [
  [C.c02[0], "surprised"], [C.c03[0], "curious"], [C.c04[0], "look"], [C.c05[0], "nervous"], [C.c06[0], "impressed"], [C.c07[0], "eager"],
  [C.c08[0], "happy"], [C.c09[0], "impressed"], [C.c10[0], "jawdrop"], [C.c11[0], "shock"], [C.c12[0], "jawdrop"], [C.c13[0], "happy"],
  [C.c14[0], "surprised"], [C.c15[0], "stack"], [f2(FALL_T + 0.3), "bonk"], [C.c17[0], "eager"], [f2(HOP_T + 0.5), "proud"], [LOOPK, "shock"],
];
// Klotz's wrap: left 700, top 1480, 260 x 286 (svg scale 260/300). Tower (abs): base duoH, stem one, cup duoH, u 64, right edge 612, trophy handles up to 652 (gap 48 to Klotz).
const TU = 64, TX = 484;
const TOWER = [ // [id, shape, colour, left, top, crooked dx, crooked rotation]
  ["k-tw0", "duoH", LILAC, TX, 1766 - TU, 0, 0], ["k-tw1", "one", PEACH, TX + TU / 2, 1766 - 2 * TU, 6, -6], ["k-tw2", "duoH", MINT, TX, 1766 - 3 * TU, 14, 12]];
const HB = [ // head blocks in k-sq coords (wrap px): land on the head (top of the body at y 41.6)
  { id: "k-hb0", col: PINK, x: 102, y: -12, rot: 0, at: FALL_T }, { id: "k-hb1", col: LIME, x: 118, y: -62, rot: 10, at: f2(FALL_T + 0.18) }];
const HU2 = 52, HDU = 40; // head block size, handle size
const HANDLES = [{ id: "k-hd0", x: TX - HDU, y: 1766 - 3 * TU + 12 }, { id: "k-hd1", x: TX + 2 * TU, y: 1766 - 3 * TU + 12 }];
// Klotz's bob (y 0 .. -10, sine.inOut, yoyo, 60 half cycles over the film) evaluated at time t, for the hand-over of the head blocks
const BOBP = f2(DUR / 60);
const bobAt = (t) => { const ph = t / BOBP, k = Math.floor(ph), fr = ph - k; const e = -(Math.cos(Math.PI * fr) - 1) / 2; return k % 2 ? -10 * (1 - e) : -10 * e; };
export const KLOTZ_INFO = { STACK0, FALL_T, HOP_T, LOOPK };

const klotzSvg = `<svg viewBox="0 0 300 330" width="100%" height="100%" overflow="visible">
  <defs>
    <clipPath id="k-clipL"><ellipse cx="108" cy="140" rx="40" ry="46"/></clipPath>
    <clipPath id="k-clipR"><ellipse cx="192" cy="140" rx="40" ry="46"/></clipPath>
  </defs>
  <g id="k-armR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-armL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <ellipse cx="105" cy="304" rx="36" ry="17" fill="#D95F0A" stroke="#7A2E00" stroke-width="6"/>
  <ellipse cx="195" cy="304" rx="36" ry="17" fill="#D95F0A" stroke="#7A2E00" stroke-width="6"/>
  <rect x="40" y="48" width="220" height="250" rx="72" fill="#FF7A1A" stroke="#7A2E00" stroke-width="8"/>
  <path d="M48 220 Q60 290 150 292 Q240 290 252 220 L252 236 Q246 294 150 294 Q54 294 48 236 Z" fill="#E8650C"/>
  <ellipse cx="92" cy="86" rx="38" ry="18" fill="#fff" opacity=".28" transform="rotate(-24 92 86)"/>
  <ellipse id="k-chkL" cx="72" cy="198" rx="20" ry="12" fill="#FF5A6E" opacity=".4"/><ellipse id="k-chkR" cx="228" cy="198" rx="20" ry="12" fill="#FF5A6E" opacity=".4"/>
  <g id="k-eyes">
    <g id="k-eyeL"><ellipse cx="108" cy="140" rx="40" ry="46" fill="#fff" stroke="#3A1400" stroke-width="5"/>
      <g clip-path="url(#k-clipL)"><g id="k-pupL"><circle cx="108" cy="142" r="18" fill="#141414"/><circle cx="114" cy="135" r="6" fill="#fff"/></g>
      <rect id="k-lidL" x="64" y="90" width="88" height="100" fill="#FF7A1A"/></g></g>
    <g id="k-eyeR"><ellipse cx="192" cy="140" rx="40" ry="46" fill="#fff" stroke="#3A1400" stroke-width="5"/>
      <g clip-path="url(#k-clipR)"><g id="k-pupR"><circle cx="192" cy="142" r="18" fill="#141414"/><circle cx="198" cy="135" r="6" fill="#fff"/></g>
      <rect id="k-lidR" x="148" y="90" width="88" height="100" fill="#FF7A1A"/></g></g>
  </g>
  <rect id="k-browL" x="80" y="74" width="58" height="15" rx="7.5" fill="#5A2200"/>
  <rect id="k-browR" x="162" y="74" width="58" height="15" rx="7.5" fill="#5A2200"/>
  <g id="k-mouth"><ellipse cx="150" cy="228" rx="26" ry="28" fill="#3A0A0A" stroke="#2A0505" stroke-width="4"/><ellipse cx="150" cy="244" rx="15" ry="8" fill="#FF5A6E"/></g>
  <g id="k-grin"><path d="M98 212 Q150 278 202 212 Q150 226 98 212 Z" fill="#3A0A0A" stroke="#2A0505" stroke-width="4" stroke-linejoin="round"/><path d="M128 246 Q150 256 172 246 Q150 238 128 246 Z" fill="#FF5A6E"/></g>
  <g id="k-sweat"><path d="M262 92 Q276 112 270 124 Q262 132 254 124 Q248 112 262 92 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/></g>
</svg>`;
// dizzy stars after the bonk (small, around the head; k-prop)
const STARS = SV(240, 70, [[30, 40], [120, 18], [210, 40]].map(([x, y]) => `<path transform="translate(${x - 22} ${y - 22}) scale(0.44)" d="M50 2 L62 36 L98 38 L70 60 L80 96 L50 76 L20 96 L30 60 L2 38 L38 36 Z" fill="${YEL}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`).join(""));
const TSPARK = SV(80, 80, `<path d="M40 2 Q45 35 78 40 Q45 45 40 78 Q35 45 2 40 Q35 35 40 2 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
let kJs = "";
const setMood = (m, t, dur) => {
  const p = { ...M[m] };
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
};
// the same pose set instantly (tl.set) at t: used for the loop frame, so face and arms equal frame 0 in that very frame
const setMoodNow = (m, t) => {
  const p = { ...M[m] };
  return `      tl.set(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye} }, ${t});
      tl.set(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps} }, ${t});
      tl.set(["#k-lidL", "#k-lidR"], { scaleY: 0 }, ${t});
      tl.set("#k-browL", { y: ${p.bL}, rotation: ${p.tL} }, ${t});
      tl.set("#k-browR", { y: ${p.bR}, rotation: ${-p.tR} }, ${t});
      tl.set("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g ? 0 : 1} }, ${t});
      tl.set("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g} }, ${t});
      tl.set("#k-armL", { rotation: ${p.aL} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};
const p0 = M.shock;
const allProps = [...TOWER.map((q) => "#" + q[0]), ...HB.map((q) => "#" + q.id), ...HANDLES.map((q) => "#" + q.id), "#k-stars", "#k-tsp"];
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set([${allProps.map((x) => `"${x}"`).join(", ")}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -10, duration: ${BOBP}, ease: "sine.inOut", yoyo: true, repeat: 59 }, 0);
      // hook: shocked jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.06, 1], scaleX: [1, 1.07, 0.97, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
}
kJs += `      // GAG 1 (${STACK0}): "Klotz versucht es auch" - three blocks drop onto his pile, the top one lands crooked
${TOWER.map(([id, , , , , dx, r], i) => { const at = f2(STACK0 + i * 0.42); return `      tl.set("#${id}", { opacity: 1 }, ${at});
      tl.fromTo("#${id}", { y: -170, x: ${dx}, rotation: ${f2(r * 0.4)} }, { y: 0, x: ${dx}, rotation: ${r}, duration: 0.24, ease: "power2.in", immediateRender: false }, ${at});
      tl.to("#k-armL", { keyframes: { rotation: [${M.stack.aL}, 95, ${M.stack.aL}] }, duration: 0.3, ease: "sine.inOut" }, ${f2(at + 0.12)});`; }).join("\n")}
${loopKF("#k-tw2", `{ rotation: [${TOWER[2][6]}, ${TOWER[2][6] - 4}, ${TOWER[2][6]}, ${TOWER[2][6] + 3}, ${TOWER[2][6]}] }`, f2(STACK0 + 1.15), f2(HOP_T - STACK0 - 1.2), 0.5, ", immediateRender: false")}
      // GAG 2 (${FALL_T}): "Level 1. Game over." - two blocks fall from above onto his head; bonk, dizzy stars (eyes stay open)
${HB.map((q, i) => `      tl.set("#${q.id}", { opacity: 1 }, ${q.at});
      tl.fromTo("#${q.id}", { y: -230, rotation: ${q.rot - 30} }, { y: 0, rotation: ${q.rot}, duration: 0.3, ease: "power2.in", immediateRender: false }, ${q.at});
      tl.to("#k-sq", { keyframes: { scaleY: [1, ${i ? 0.9 : 0.84}, 1.04, 1], scaleX: [1, 1.07, 0.98, 1] }, duration: 0.3, ease: "none" }, ${f2(q.at + 0.3)});`).join("\n")}
      tl.set("#k-stars", { opacity: 1 }, ${f2(FALL_T + 0.55)});
      tl.fromTo("#k-stars", { scale: 0.3 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${f2(FALL_T + 0.55)});
${loopKF("#k-stars", "{ x: [0, 14, 0, -14, 0], rotation: [0, 6, 0, -6, 0] }", f2(FALL_T + 0.8), f2(HOP_T - FALL_T - 0.95), 0.6, ", immediateRender: false")}
      tl.to("#k-stars", { opacity: 0, scale: 0.4, duration: 0.15, ease: "power2.in" }, ${f2(HOP_T - 0.15)});
      // GAG 3 (${HOP_T}): the head blocks hop over and become the handles; the crooked top straightens: a mini trophy
${HB.map((q, i) => { const hd = HANDLES[i]; const bob = bobAt(HOP_T);
  const cx0 = 700 + q.x + HU2 / 2, cy0 = 1480 + bob + q.y + HU2 / 2, cx1 = hd.x + HDU / 2, cy1 = hd.y + HDU / 2;
  const a = arcKF(f1(cx0 - cx1), f1(cy0 - cy1), 0, 0, f1(Math.min(cy0, cy1) - cy1 - 120 - i * 30));
  return `      tl.set("#${q.id}", { opacity: 0 }, ${f2(HOP_T + i * 0.12)});
      tl.set("#${hd.id}", { opacity: 1 }, ${f2(HOP_T + i * 0.12)});
      tl.fromTo("#${hd.id}", { x: ${a.xs[0]}, y: ${a.ys[0]}, rotation: ${q.rot} }, { keyframes: { x: [${a.xs.join(", ")}], y: [${a.ys.join(", ")}], rotation: [${q.rot}, ${i ? 360 : -360}] }, duration: 0.45, ease: "none", immediateRender: false }, ${f2(HOP_T + i * 0.12)});
      tl.fromTo("#${hd.id}", { scale: ${f2(HU2 / HDU)} }, { scale: 1, duration: 0.45, ease: "power1.in", immediateRender: false }, ${f2(HOP_T + i * 0.12)});`; }).join("\n")}
      tl.to("#k-tw2", { x: 0, rotation: 0, duration: 0.25, ease: "power3.out" }, ${f2(HOP_T + 0.1)});
      tl.to("#k-tw1", { x: 0, rotation: 0, duration: 0.25, ease: "power3.out" }, ${f2(HOP_T + 0.1)});
      tl.set("#k-tsp", { opacity: 1 }, ${f2(HOP_T + 0.6)});
      tl.fromTo("#k-tsp", { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1, 0.5, 1, 0.6, 1], rotation: [0, 90] }, duration: 1.2, ease: "sine.inOut", immediateRender: false }, ${f2(HOP_T + 0.6)});
      // loop (${LOOPK}): all blocks and stars gone, frame-0 shock pose - all in this very frame
      tl.set([${allProps.map((x) => `"${x}"`).join(", ")}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, x: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-body { position: absolute; inset: 0; }
    .k-prop { position: absolute; }
    ${TOWER.map(([id, sh, , x, y]) => { const [w, h] = pieceWH(sh, TU); return `#${id}{left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform-origin:50% 100%;}`; }).join("\n    ")}
    ${HB.map((q) => `#${q.id}{left:${q.x}px;top:${q.y}px;width:${HU2}px;height:${HU2}px;transform-origin:50% 50%;}`).join("\n    ")}
    ${HANDLES.map((q) => `#${q.id}{left:${q.x}px;top:${q.y}px;width:${HDU}px;height:${HDU}px;transform-origin:50% 50%;}`).join("\n    ")}
    #k-stars { left: 10px; top: -70px; width: 240px; height: 70px; transform-origin: 50% 100%; }
    #k-tsp { left: ${TX + 2 * TU - 30}px; top: ${1766 - 3 * TU - 50}px; width: 80px; height: 80px; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
${TOWER.map(([id, sh, col]) => `    <div id="${id}" class="k-prop k-blk">${PIECE(sh, TU, col)}</div>`).join("\n")}
${HANDLES.map((q, i) => `    <div id="${q.id}" class="k-prop k-blk">${PIECE("one", HDU, HB[i].col)}</div>`).join("\n")}
    <div id="k-tsp" class="k-prop">${TSPARK}</div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
${HB.map((q) => `      <div id="${q.id}" class="k-prop k-blk">${PIECE("one", HU2, q.col)}</div>`).join("\n")}
      <div id="k-stars" class="k-prop">${STARS}</div>
    </div></div></div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
${kJs}      window.__timelines["klotz"] = tl;
    })();
  </script>
</template>
`);

// ================= index.html + sound =================
const c = (id) => C[id][0];
const FREEZE_T = f2(c("c11") + FZ), RESUME_T = c("c13"), PUNCH_T = c("c16");
const sfx = [
  [0.0, "static", 0.18], [0.0, "freeze", 0.3], [0.3, "boing", 0.25], [0.45, "crack", 0.2],
  [c("c02"), "whoosh1", 0.3], [c("c02") + 0.02, "drop", 0.4], [c("c02") + 0.3, "blip", 0.25], [c("c02") + 0.4, "blip2", 0.22], [c("c02") + 0.5, "blip", 0.2],
  [c("c03"), "pop1", 0.35], [c("c03") + 0.4, "whoosh2", 0.25], [c("c03") + 0.7, "cart", 0.5], [c("c03") + 0.72, "chime", 0.25], [c("c03") + 0.55, "pop2", 0.3],
  [c("c04"), "pop1", 0.3], [c("c04") + 0.08, "flip", 0.4], [c("c04") + 0.26, "flip", 0.35], [c("c04") + 0.45, "ding", 0.25],
  [c("c05"), "whoosh1", 0.3], [c("c05") + 0.1, "pop2", 0.3], [c("c05") + 0.2, "zoom", 0.3], [c("c05") + 1.0, "blip", 0.2], [c("c05") + 1.4, "zoom", 0.3],
  [c("c06"), "clang", 0.4], ...[0, 1, 2, 3].map((i) => [c("c06") + 0.45 + i * 0.14, "drop", 0.32]),
  [c("c07"), "pop1", 0.35], [c("c07") + 0.3, "whoosh2", 0.25], [c("c07") + 0.45, "roll", 0.4], [c("c07") + 1.45, "roll", 0.35],
  [c("c08"), "pop2", 0.35], [c("c08") + 0.05, "chime", 0.3], [c("c08") + 0.1, "roll", 0.3],
  [c("c09"), "pop1", 0.3], [c("c09") + 0.3, "ticks", 0.35],
  [c("c10"), "trophy", 0.35], [c("c10") + 0.12, "sparkle", 0.3],
  [c("c11"), "whoosh1", 0.25], [FREEZE_T, "freeze", 0.45], [FREEZE_T, "static", 0.35], [FREEZE_T + 0.3, "static", 0.3], [FREEZE_T + 0.75, "pop2", 0.3],
  [c("c12"), "static", 0.3], [c("c12") + 0.1, "crack", 0.5], [c("c12") + 0.38, "impact", 0.35], [c("c12") + 0.55, "shard", 0.35], [c("c12") + 1.0, "static", 0.25],
  [c("c13"), "trophy", 0.35], [c("c13") + 0.3, "shine", 0.3], [c("c13") + 1.2, "shine", 0.25],
  [c("c14"), "pop1", 0.3], [c("c14") + 0.45, "flip", 0.4], [c("c14") + 0.85, "ding", 0.3],
  [c("c15"), "pop1", 0.3], ...[0, 1, 2].map((i) => [STACK0 + i * 0.42 + 0.24, "drop", 0.45]),
  [PUNCH_T, "gameover", 0.45], ...HB.map((q) => [q.at + 0.3, "bonk", 0.5]), [FALL_T + 0.55, "stars", 0.3],
  [c("c17"), "pop1", 0.35], [HOP_T, "jump", 0.3], [HOP_T + 0.45, "drop", 0.35], [HOP_T + 0.57, "drop", 0.3], [HOP_T + 0.6, "trophy", 0.3], [c("c17") + 1.3, "ding", 0.3],
  [LOOPK - 0.15, "whoosh2", 0.35], [LOOPK, "freeze", 0.25], [LOOPK, "static", 0.15],
].map(([t, n, v]) => [f2(t), n, v]).filter(([t, , v]) => v > 0 && t < DUR - 0.05);
const wavDur = (n) => { const st = fs.statSync(path.join(OUT, "assets", "sfx", n + ".wav")); return f2((st.size - 44) / (44100 * 4)); };
const lanes = [];
const sfxTags = sfx.slice().sort((a, b) => a[0] - b[0]).map(([t, n, v], i) => {
  const dd = f2(Math.min(wavDur(n), DUR - t));
  let lane = lanes.findIndex((e) => e <= t + 1e-6);
  if (lane < 0) { lanes.push(t + dd); lane = lanes.length - 1; } else lanes[lane] = t + dd;
  return `      <audio id="sfx-${String(i + 1).padStart(2, "0")}-${n}" class="clip" src="assets/sfx/${n}.wav" data-start="${t}" data-duration="${dd}" data-track-index="${6 + lane}" data-volume="${v}"></audio>`;
});
const host = (id, start, dur, track, z, kind = "graphics") => `      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${start}" data-duration="${dur}" data-track-index="${track}" data-track-kind="${kind}" data-width="1080" data-height="1920" style="z-index:${z}"></div>`;
const index = `<!doctype html>
<html lang="de" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      ${FONTFACE}
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #0E1530; }
      #root { position: relative; width: 100%; height: 100%; background: #0E1530; font-family: 'Inter', sans-serif; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${host("bg", 0, DUR, 0, 1)}
${scenes.map((s, i) => host(s.id, s.start, s.dur, 1 + (i % 2), 2)).join("\n")}
${host("klotz", 0, DUR, 3, 3)}
${host("captions", 0, DUR, 4, 4, "captions")}
      <audio id="music-chip" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
${sfxTags.join("\n")}
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(OUT, "index.html"), index);
for (const f of fs.readdirSync(path.join(OUT, "compositions"))) {
  const ids = [...fs.readFileSync(path.join(OUT, "compositions", f), "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) throw new Error("duplicate ids in " + f + ": " + [...new Set(dup)].join(", "));
}
{ // ids must also be unique across the whole film (all compositions share one document)
  const all = {};
  for (const f of fs.readdirSync(path.join(OUT, "compositions"))) for (const m of fs.readFileSync(path.join(OUT, "compositions", f), "utf8").matchAll(/\sid="([^"]+)"/g)) { if (m[1] === "root") continue; (all[m[1]] ||= new Set()).add(f); }
  const multi = Object.entries(all).filter(([, s]) => s.size > 1);
  if (multi.length) throw new Error("ids shared between compositions: " + multi.map(([k, s]) => k + " (" + [...s].join(",") + ")").join("; "));
  const idx = [...index.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((x) => all[x]);
  if (idx.length) throw new Error("index ids also used in compositions: " + idx.join(", "));
}
fs.writeFileSync(path.join(OUT, "tools", "cuts.txt"), scenes.slice(1).map((s) => s.start).join(","));
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, FREEZE_T, RESUME_T, PUNCH_T, DUR }));
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "freeze", FREEZE_T, "resume", RESUME_T, "punch", PUNCH_T);
