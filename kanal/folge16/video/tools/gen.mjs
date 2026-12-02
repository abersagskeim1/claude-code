// Generator for Folge 16 "Der gesprengte Wal" (Staffel 2): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-15 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digits (and the ½) with a 16 px outline, plates for platefit,
// counters/plates appear as a whole, Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop.
// New in Folge 16: a Pacific beach under grey clouds. Own vector drawings: a friendly flat whale silhouette (neutral dot eye,
// no details), comic TNT crates with a glowing fuse, smooth wave strips, a town sign FLORENCE, OREGON, a tape measure with
// "rund 14 m", an authority sign STRASSENBEHÖRDE with a hard hat and a cone, a crate stack on a scale with "½ t", circling
// gulls and a thought bubble with small grey blobs (symbol figure with a hard hat, no face), a TV camera with REC and a
// cameraman (cap, no face), a comic explosion cloud (no strobe, no white flash, soft shake), grey blobs flying in arcs,
// an arrow "bis zu 240 m", a car that gets a comic dent, parting smoke, the whale still lying there, a comment bubble.
// Klotz gag: he holds a closed umbrella (frame 0 and end), opens it just in time when the blobs rain, peeks out from under it,
// closes it relieved - and one late grey blob lands on his head anyway (gone again at the loop).
// All scene graphics stay in x 100-980 (Ken Burns 1.03 keeps them inside 80-1000), under the captions, and right of x 620
// they end above y 1250 (Klotz's umbrella reaches up to y ~1310).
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
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", ORANGE = "#FF7A1A", PAPER = "#FFF8E8";
const SAND = "#E2C17E", SAND_D = "#C49A55", SAND_L = "#F1DCA8";
const SEA = "#4F7FA8", SEA_D = "#36597E", SEA_L = "#8DB5D6", FOAM = "#E8F1F8";
const WHALE = "#5E7396", WHALE_D = "#465A7C", WHALE_L = "#A9BAD3";
const CRATE = "#C8843E", CRATE_D = "#8A5524", BLOB = "#8E95A6", BLOB_D = "#666D80", BLOB_L = "#B9BFCC";
const TEAL = "#17A99B", GREEN = "#1E7A4C", SMOKE = "#7E8598", SMOKE_L = "#A3A9B8", METAL = "#9AA3C0", METAL_D = "#5D6688";
const CLOUD = "#B7BFCF", CLOUD_D = "#8D97AD";

// ================= timing: one row per caption; cuts on whole tenths =================
// a caption with n words needs n x 0.35 s (min 1.1 s) fully readable + the word pop-in + the exit
const CD = [["c01", 2.6], ["c02", 2.4], ["c03", 2.4], ["c04", 2.8], ["c05", 2.0], ["c06", 2.0], ["c07", 2.0], ["c08", 2.8], ["c09", 2.0],
  ["c10", 2.0], ["c11", 2.4], ["c12", 2.4], ["c13", 2.4], ["c14", 1.6], ["c15", 2.4], ["c16", 3.0], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, strand: C.c02, ort: C.c03, mass: C.c04, amt: C.c05, plan: C.c06, tonne: C.c07, moewe: C.c08, kamera: C.c09,
  bumm: C.c10, regen: C.c11, weite: C.c12, auto: C.c13, rauch: C.c14, da: C.c15, frage: [C.c16[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawings (own designs, flat vector) =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SVC = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// smooth closed path through points (Catmull-Rom -> cubic Bezier): clouds, smoke, blobs, explosion - no corners anywhere
const smooth = (pts) => {
  const n = pts.length; let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + " Z";
};
// bumpy round shape: radius modulated by k bumps (cloud / explosion) plus a seeded wobble
const bumpy = (cx, cy, rx, ry, n0, k, amp, seed = 1, flat = 0) => {
  const RS = mulberry32(seed); const pts = []; const n = Math.max(n0, k * 8);
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r = 1 + amp * Math.cos(k * a) + (RS() - 0.5) * amp * 0.25;
    let y = cy + Math.sin(a) * ry * r; if (flat && y > cy + ry * flat) y = cy + ry * flat + (y - cy - ry * flat) * 0.25; pts.push([cx + Math.cos(a) * rx * r, y]); }
  return smooth(pts);
};
const blobPath = (cx, cy, r, seed) => { const RS = mulberry32(seed); const ph = RS() * 6, ph2 = RS() * 6;
  return smooth(Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; const q = 1 + 0.16 * Math.sin(2 * a + ph) + 0.1 * Math.sin(3 * a + ph2);
    return [cx + Math.cos(a) * r * q * 1.15, cy + Math.sin(a) * r * q * 0.85]; })); };

// ---------- whale (viewBox 640 x 300): a friendly flat silhouette lying on the sand; neutral dot eye, no details ----------
const WHALEIN = () => `
  <path d="M30 170 C30 90 90 60 200 58 C320 56 430 90 520 140 C545 152 560 150 575 135 C590 110 605 85 630 74 C628 108 618 130 600 150 C622 160 634 182 632 212 C606 200 588 186 574 178 C540 205 450 248 310 252 C170 256 60 250 40 220 C32 205 30 190 30 170 Z" fill="${WHALE}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M52 216 C120 238 230 244 330 238 C420 232 500 206 556 180 C500 222 420 246 310 248 C190 252 84 246 52 216 Z" fill="${WHALE_L}"/>
  <path d="M120 84 C180 70 260 72 330 86" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".3"/>
  <path d="M250 200 C266 228 296 248 332 246 C322 226 300 208 280 196 Z" fill="${WHALE_D}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="112" cy="150" r="10" fill="${K}"/><circle cx="115" cy="147" r="3" fill="#fff"/>
  <path d="M42 196 C80 202 118 202 156 196" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
const WHALESV = () => SV(640, 300, WHALEIN());
const WHALE_OUT = "M30 170 C30 90 90 60 200 58 C320 56 430 90 520 140 C545 152 560 150 575 135 C590 110 605 85 630 74 C628 108 618 130 600 150 C622 160 634 182 632 212 C606 200 588 186 574 178 C540 205 450 248 310 252 C170 256 60 250 40 220 C32 205 30 190 30 170 Z";
// ---------- comic TNT crate (viewBox 200 x 170): planks, a red band with TNT (real <rect>s, so platefit finds the text's box) ----------
const CRATEIN = () => `<rect x="6" y="6" width="188" height="158" rx="12" fill="${CRATE}" stroke="${K}" stroke-width="8"/>
  <path d="M14 26 H186 M14 144 H186" stroke="${CRATE_D}" stroke-width="7" stroke-linecap="round"/>
  <path d="M22 14 L40 26 M178 14 L160 26 M22 156 L40 144 M178 156 L160 144" stroke="${CRATE_D}" stroke-width="6" stroke-linecap="round"/>
  <rect x="16" y="38" width="168" height="94" rx="10" fill="${RED}" stroke="${K}" stroke-width="6"/>
  <text x="100" y="112" text-anchor="middle" font-family="Lilita One" font-size="76" fill="#fff" stroke="${K}" stroke-width="10" paint-order="stroke fill" letter-spacing="1.5">TNT</text>`;
const CRATESV = () => SV(200, 170, CRATEIN());
// fuse from the crate lid, a smooth curl (local coords of the crate's viewBox, ends at the spark point)
const FUSE = (d) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#E8D8B0" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 8"/>`;
// glowing spark: a star + soft glow (seek-safe flicker by scale/rotation)
const SPARKGLOW = (p) => SV(100, 100, `<circle cx="50" cy="50" r="40" fill="${YEL}" opacity=".35"/><g id="${p}-sk"><path d="M50 6 L58 38 L92 30 L66 52 L88 80 L54 66 L44 96 L38 62 L8 70 L30 48 L12 20 L42 34 Z" fill="${YEL}" stroke="${ORANGE}" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="50" r="12" fill="#FFF6C8"/></g>`);
const sparkle = (p, t0, d) => { const n = Math.max(1, Math.round(d / 0.24)), per = f2(d / n);
  return `      gsap.set("#${p}-sk", { svgOrigin: "50 50" });
      tl.fromTo("#${p}-sk", { scale: 1, rotation: 0 }, { keyframes: { scale: [1, 0.72, 1.0], rotation: [0, 18, 36] }, duration: ${per}, ease: "none", repeat: ${n - 1}, immediateRender: ${t0 === 0} }, ${t0});`; };
// ---------- grey blob (abstract "piece", not realistic): smooth shape + highlight; viewBox 100 x 80 ----------
const BLOBSV = (seed) => SV(100, 80, `<path d="${blobPath(50, 42, 30, seed)}" fill="${BLOB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 30 C40 24 50 22 58 24" fill="none" stroke="${BLOB_L}" stroke-width="7" stroke-linecap="round"/>`);
const SPLATSV = (seed) => SV(120, 50, `<path d="${smooth(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, RS = mulberry32(seed + i); return [60 + Math.cos(a) * (46 + RS() * 10), 30 + Math.sin(a) * (13 + RS() * 6)]; }))}" fill="${BLOB_D}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
// ---------- wave strip (clipped svg, rows of smooth crests; each row scrolls one wavelength per period, the box never moves) ----------
const wavePath = (w, y, L, a, h) => { let d = `M${-L} ${y} Q${-L + L / 4} ${y - a} ${-L + L / 2} ${y}`; for (let x = -L + L / 2; x < w + L; x += L / 2) d += ` T${x + L / 2} ${y}`; return d + ` L${w + L} ${h + 20} L${-L} ${h + 20} Z`; };
const WAVES = (p, w, h, rows) => SVC(w, h, `<defs><linearGradient id="${p}-wm" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity="1"/><stop offset=".92" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="${p}-mk" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#${p}-wm)"/></mask></defs>
  <g mask="url(#${p}-mk)">${rows.map((r, i) => `<g id="${p}-wg${i}"><path d="${wavePath(w, r.y, r.L, r.a, h)}" fill="${r.c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${wavePath(w, r.y + 12, r.L, r.a * 0.5, h).split(" L")[0]}" fill="none" stroke="${FOAM}" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`).join("")}</g>`);
const waveRun = (p, rows, t0, d) => rows.map((r, i) => { const n = Math.max(1, Math.round(d / r.per)), per = f2(d / n), dir = i % 2 ? -1 : 1;
  return `      tl.fromTo("#${p}-wg${i}", { x: 0 }, { x: ${dir * r.L}, duration: ${per}, ease: "none", repeat: ${n - 1}, immediateRender: ${t0 === 0} }, ${t0});`; }).join("\n");
// ---------- cloud (smooth): a soft grey cloud with a flat-ish bottom ----------
const CLOUDSV = (w, h, seed, col = CLOUD) => SV(w, h, `<path d="${bumpy(w / 2, h * 0.56, w * 0.42, h * 0.36, 16, 5, 0.12, seed, 0.62)}" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${bumpy(w / 2 - w * 0.06, h * 0.5, w * 0.24, h * 0.16, 12, 3, 0.1, seed + 3)}" fill="#fff" opacity=".35"/>`);
// ---------- gull (new design, viewBox 160 x 100): side view, white body, grey wing that flaps by a morph ----------
const GW_A = "M70 52 C60 20 40 6 14 4 C34 18 44 36 52 58 Z";
const GW_B = "M70 52 C60 70 44 86 20 94 C36 78 44 66 52 58 Z";
const GULLSV = (p) => SV(160, 100, `<path d="M30 60 C40 44 70 40 100 44 C118 46 130 40 140 34 C150 32 156 40 152 48 C146 58 130 62 118 66 C96 74 60 76 30 60 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M152 42 L160 46 L152 50 Z" fill="${YEL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="141" cy="41" r="4" fill="${K}"/>
  <path d="M30 60 L8 52 L14 66 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path id="${p}" d="${GW_A}" fill="${METAL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
const flapRun = (id, t0, d, per0 = 0.36) => { const n = Math.max(1, Math.round(d / per0)), h = f2(d / n / 2);
  return `      tl.fromTo("#${id}", { attr: { d: "${GW_A}" } }, { attr: { d: "${GW_B}" }, duration: ${h}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1}, immediateRender: ${t0 === 0} }, ${t0});`; };
// ---------- symbol figure (no face): coat + round head + a hat (viewBox 140 x 230) ----------
const FIG = (coat, hat) => SV(140, 230, `<path d="M28 226 C20 160 26 120 70 112 C114 120 120 160 112 226 Z" fill="${coat}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="70" cy="76" r="34" fill="#E6CFB2" stroke="${K}" stroke-width="7"/>${hat}`);
const HARDHAT_S = `<path d="M32 66 C32 26 108 26 108 66 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M20 66 H120 C120 76 20 76 20 66 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M70 30 V64" stroke="#E0A800" stroke-width="7" stroke-linecap="round"/>`;
const CAP_S = `<path d="M36 64 C36 30 104 30 104 64 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M96 60 C112 58 128 60 134 66 C120 70 106 70 96 68 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
const NUMDOT = (t) => t.replace(/(\d)\.(\d)/g, '$1<span class="nd" style="display:inline-block;margin:0 0.08em;">.</span>$2');
// white text gets a dark outline: 16 px when the label holds digits (or ½), else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /[\d½]/.test(txt) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map(NUMDOT).join("<br/>")}</div></div>`;
};
const stk = (s, p) => s.replace(/STKC/g, p + "-stk");
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out" }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)" }, ${at});` : "");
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
// a flight along a parabola: x linear, y from y0 over a top to y1 (keyframes sampled, so the arc is smooth)
const arc = (sel, at, d, x0, y0, x1, y1, top, rot = 0) => { const N = 10; const xs = [], ys = []; const cy = 2 * top - (y0 + y1) / 2;
  for (let i = 0; i <= N; i++) { const u = i / N; xs.push(f1(x0 + (x1 - x0) * u)); ys.push(f1((1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1)); }
  return `      tl.set("${sel}", { opacity: 1 }, ${at});
      tl.fromTo("${sel}", { x: ${xs[0]}, y: ${ys[0]}, rotation: 0 }, { keyframes: { x: [${xs.join(", ")}], y: [${ys.join(", ")}], rotation: [0, ${rot}] }, duration: ${d}, ease: "none", immediateRender: true }, ${at});`; };

// ================= HOOK picture (frame 0 = thumbnail motif): the whale lies on a sand mound, a TNT crate with a glowing fuse next to it =================
const hookCss = (p) => `
   #${p}-sd{${abs(100, 1110, 560, 130)}}
   #${p}-wh{${abs(100, 870, 640, 300)}}
   #${p}-cr{${abs(780, 1050, 200, 170)}transform-origin:50% 100%;}
   #${p}-gw{${abs(908, 948, 70, 70)}}`;
const hookBody = (p) => stk(`      <div id="${p}-sd" class="STKC">${SV(560, 130, `<path d="M10 126 C60 40 180 18 290 20 C400 22 500 50 550 126 Z" fill="${SAND}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M90 80 C150 60 220 54 280 56" fill="none" stroke="${SAND_L}" stroke-width="10" stroke-linecap="round"/>`)}</div>
      <div id="${p}-wh" class="STKC">${WHALESV()}</div>
      <div id="${p}-cr" class="STKC">${SV(200, 170, CRATEIN() + FUSE("M120 8 C124 -22 156 -20 158 -44 C160 -60 150 -70 162 -82"))}</div>
      <div id="${p}-gw">${SPARKGLOW(p)}</div>`, p);
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookIdle = (p, t0, d) => `${sparkle(p, t0, d)}
${loopKF(`#${p}-cr`, "{ rotation: [0, -1.5, 0, 1.5, 0] }", t0, d, 0.6, t0 === 0 ? "" : ", immediateRender: false")}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Wal am Strand, TNT-Kiste mit glimmender Zuendschnur", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= STRAND: wide beach - drifting clouds, rolling waves, the whale small on the sand (c02) =================
{
  const p = "strand";
  const [s, d] = S(p);
  const rows = [{ y: 34, L: 190, a: 16, c: SEA_L, per: 1.2 }, { y: 70, L: 230, a: 18, c: SEA, per: 1.0 }];
  const BEACH = SV(860, 230, `<path d="M4 52 C120 30 260 60 420 44 C580 28 720 54 856 42 C868 110 850 190 760 214 C560 232 300 232 100 214 C14 196 -6 120 4 52 Z" fill="${SAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 150 C120 140 180 142 230 150 M620 170 C680 160 740 162 790 172" fill="none" stroke="${SAND_D}" stroke-width="8" stroke-linecap="round" opacity=".6"/>`);
  scenes.push(scene(p, "Strand mit Wellen, Wolken und Wal", s, d,
    `#strand-c0{${abs(130, 780, 300, 120)}}
     #strand-c1{${abs(600, 800, 260, 104)}}
     #strand-wv{${abs(110, 880, 860, 160)}}
     #strand-be{${abs(110, 1010, 860, 230)}transform-origin:50% 100%;}
     #strand-wh{${abs(380, 1010, 380, 178)}transform-origin:50% 100%;}`,
    stk(`      <div id="strand-c0">${CLOUDSV(300, 120, 11)}</div>
      <div id="strand-c1">${CLOUDSV(260, 104, 23, CLOUD_D)}</div>
      <div id="strand-wv">${WAVES(p, 860, 160, rows)}</div>
      <div id="strand-be" class="STKC">${BEACH}</div>
      <div id="strand-wh" class="STKC">${WHALESV()}</div>`, p),
    `${pop("#strand-be", 0, 0.92, 0.3)}
${pop("#strand-wh", 0.08, 0.8, 0.3, 0, 18)}
      tl.fromTo("#strand-c0", { x: -30 }, { x: 40, duration: ${d}, ease: "none" }, 0);
      tl.fromTo("#strand-c1", { x: 30 }, { x: -40, duration: ${d}, ease: "none" }, 0);
${waveRun(p, rows, 0, d)}`));
}

// ================= ORT: a green town sign FLORENCE, OREGON on two posts, dune grass sways (c03) =================
{
  const p = "ort";
  const [s, d] = S(p);
  const POSTS = SV(520, 190, `<path d="${rr(70, 0, 40, 186, 10)}" fill="${METAL}" stroke="${K}" stroke-width="7"/><path d="${rr(410, 0, 40, 186, 10)}" fill="${METAL}" stroke="${K}" stroke-width="7"/>
    <path d="M82 14 V170 M422 14 V170" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
  const GRASS = SV(260, 150, `<path d="M20 146 C60 80 120 60 240 146 Z" fill="${SAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <g id="ort-gr"><path d="M80 110 C76 70 70 40 52 14 M110 100 C112 60 120 30 140 6 M140 108 C150 76 168 54 196 40 M96 104 C90 80 80 64 64 56" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/>
    <path d="M80 110 C76 70 70 40 52 14 M110 100 C112 60 120 30 140 6 M140 108 C150 76 168 54 196 40 M96 104 C90 80 80 64 64 56" fill="none" stroke="#7FA65A" stroke-width="6" stroke-linecap="round"/></g>`);
  scenes.push(scene(p, "Ortsschild FLORENCE, OREGON", s, d,
    `#ort-ps{${abs(280, 1050, 520, 190)}}
     #ort-sg{transform-origin:50% 0%;}
     #ort-gs{${abs(110, 1170, 260, 150)}}`,
    stk(`      <div id="ort-ps" class="STKC">${POSTS}</div>
${plate("ort-sg", 200, 850, 680, 230, "FLORENCE,|OREGON", 86, `background:${GREEN};`, "#fff", `<div id="ort-in" style="${abs(8, 8, 650, 200)}border:5px solid #fff;border-radius:12px;opacity:.85;"></div>`)}
      <div id="ort-gs" class="STKC">${GRASS}</div>`, p),
    `${pop("#ort-ps", 0, 0.9, 0.25)}
      tl.fromTo("#ort-sg", { scale: 0.85, rotation: -5 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#ort-sg", { y: -30 }, { y: 0, duration: 0.3, ease: "back.out(2.2)" }, 0);
${pop("#ort-gs", 0.12, 0.8, 0.25)}
      gsap.set("#ort-gr", { svgOrigin: "110 110" });
${loopKF("#ort-gr", "{ rotation: [0, 5, 0, -3, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.to("#ort-sg", { keyframes: { rotation: [0, 1.2, -0.8, 0] }, duration: 0.9, ease: "sine.inOut" }, 0.5);`));
}

// ================= MASS: a tape measure is pulled along the whale, plate "rund 14 m" (c04) =================
{
  const p = "mass";
  const [s, d] = S(p);
  const CASE = SV(150, 130, `<path d="${rr(6, 6, 138, 118, 30)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><circle cx="78" cy="64" r="30" fill="#E0A800" stroke="${K}" stroke-width="6"/><circle cx="78" cy="64" r="10" fill="${K}"/>
    <path d="M24 30 C34 20 50 16 64 16" fill="none" stroke="#FFF1B8" stroke-width="8" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Massband am Wal, rund 14 m", s, d,
    `#mass-wh{${abs(150, 840, 640, 300)}transform-origin:50% 100%;}
     #mass-tp{${abs(170, 1148, 650, 40)}border:6px solid ${K};border-radius:8px;background-color:${YEL};background-image:repeating-linear-gradient(90deg, ${K} 0 5px, transparent 5px 32px);background-size:100% 45%;background-repeat:repeat-x;clip-path:inset(0 0 0 100%);}
     #mass-cs{${abs(800, 1104, 150, 130)}transform-origin:50% 50%;}
     #mass-m0{${abs(176, 1060, 14, 140)}border-radius:7px;background:${RED};border:4px solid ${K};opacity:0;}`,
    stk(`      <div id="mass-wh" class="STKC">${WHALESV()}</div>
      <div id="mass-m0"></div>
      <div id="mass-tp" class="STKC"></div>
      <div id="mass-cs" class="STKC">${CASE}</div>
${plate("mass-pl", 160, 1236, 440, 120, "rund 14 m", 84, `background:${TEAL};`, "#fff")}`, p),
    `${pop("#mass-wh", 0, 0.9, 0.3, 0, 16)}
${pop("#mass-cs", 0.1, 0.7, 0.25)}
      tl.fromTo("#mass-tp", { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.6, ease: "power2.inOut", immediateRender: true }, 0.3);
      tl.to("#mass-cs", { rotation: -360, duration: 0.55, ease: "power2.inOut" }, 0.36);
      tl.fromTo("#mass-m0", { opacity: 0, scaleY: 0.4 }, { opacity: 1, scaleY: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.85);
      // the length plate appears as a whole
${popWhole("#mass-pl", 0.95)}
${loopKF("#mass-pl", "{ y: [0, -6, 0] }", 1.3, f2(d - 1.4), 1.0)}`));
}

// ================= AMT: the sign STRASSENBEHÖRDE, a hard hat drops in, a traffic cone (c05) =================
{
  const p = "amt";
  const [s, d] = S(p);
  const HAT = SV(300, 190, `<path d="M44 150 C44 62 100 22 150 22 C200 22 256 62 256 150 Z" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M130 26 C126 70 126 110 130 150 M170 26 C174 70 174 110 170 150" fill="none" stroke="#E0A800" stroke-width="12" stroke-linecap="round"/>
    <path d="M10 150 C10 136 290 136 290 150 C290 172 10 172 10 150 Z" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M80 70 C92 52 108 42 124 38" fill="none" stroke="#FFF6C8" stroke-width="10" stroke-linecap="round"/>`);
  const CONE = SV(160, 210, `<path d="M64 14 C72 4 88 4 96 14 L136 180 H24 Z" fill="${ORANGE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M52 66 H108 L118 108 H42 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${rr(8, 176, 144, 28, 10)}" fill="${ORANGE}" stroke="${K}" stroke-width="8"/>`);
  scenes.push(scene(p, "Schild STRASSENBEHOERDE, Bauhelm, Leitkegel", s, d,
    `#amt-sg{transform-origin:50% 50%;}
     #amt-ht{${abs(200, 1040, 300, 190)}transform-origin:50% 100%;}
     #amt-cn{${abs(590, 1030, 160, 210)}transform-origin:50% 100%;}`,
    stk(`${plate("amt-sg", 140, 840, 800, 140, "STRASSENBEHÖRDE", 78, `background:${ORANGE};`)}
      <div id="amt-cn" class="STKC">${CONE}</div>
      <div id="amt-ht" class="STKC">${HAT}</div>`, p),
    `      tl.fromTo("#amt-sg", { scale: 0.85 }, { scale: 1, duration: 0.28, ease: "power3.out", immediateRender: true }, 0);
${pop("#amt-cn", 0, 0.75, 0.25)}
      // the hard hat drops onto the sand and settles
      tl.fromTo("#amt-ht", { y: -120, opacity: 0, rotation: -14 }, { y: 0, opacity: 1, rotation: 0, duration: 0.35, ease: "power2.in", immediateRender: true }, 0.25);
      tl.to("#amt-ht", { keyframes: { scaleY: [1, 0.86, 1.03, 1], scaleX: [1, 1.08, 0.98, 1] }, duration: 0.35, ease: "none" }, 0.6);
      tl.to("#amt-ht", { keyframes: { rotation: [0, -4, 3, 0] }, duration: 0.6, ease: "sine.inOut" }, 0.95);
${loopKF("#amt-cn", "{ rotation: [0, 2, 0, -2, 0] }", 0.5, f2(d - 0.6), 1.0)}`));
}

// ================= PLAN: one big comic TNT crate, the fuse glows, a soft glow pulses (c06) =================
{
  const p = "plan";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosse TNT-Kiste, Zuendschnur glimmt", s, d,
    `#plan-gl{${abs(360, 840, 360, 360)}border-radius:50%;background:radial-gradient(circle, rgba(255,210,63,.45) 0%, rgba(255,210,63,0) 68%);}
     #plan-cr{${abs(300, 900, 400, 340)}transform-origin:50% 100%;}
     #plan-gw{${abs(616, 760, 120, 120)}}`,
    stk(`      <div id="plan-gl"></div>
      <div id="plan-cr" class="STKC">${SV(200, 170, CRATEIN() + FUSE("M124 8 C128 -14 150 -18 160 -34 C168 -46 164 -56 168 -60"))}</div>
      <div id="plan-gw">${SPARKGLOW(p)}</div>`, p),
    `      tl.fromTo("#plan-cr", { scale: 0.8 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#plan-cr", { y: -24 }, { y: 0, duration: 0.3, ease: "back.out(2.2)" }, 0);
      tl.fromTo("#plan-gw", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.25);
${sparkle(p, 0.3, f2(d - 0.4))}
${loopKF("#plan-gl", "{ scale: [1, 1.15, 1], opacity: [1, 0.6, 1] }", 0, d, 0.5)}
${shake("#plan-cr", 0.45, 6, 0.4)}
${loopKF("#plan-cr", "{ rotation: [0, -1.2, 0, 1.2, 0] }", 0.9, f2(d - 1.0), 0.45)}`));
}

// ================= TONNE: crates drop one by one onto a platform scale; the dial swings up, plate "½ t" (c07) =================
{
  const p = "tonne";
  const [s, d] = S(p);
  const POS = [[110, 1050], [310, 1050], [510, 1050], [210, 880], [410, 880], [310, 710]];
  const DIAL = SV(220, 330, `<path d="M110 300 V170" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M110 300 V170" stroke="${METAL}" stroke-width="9" stroke-linecap="round"/>
    <path d="${rr(40, 296, 140, 30, 10)}" fill="${METAL_D}" stroke="${K}" stroke-width="7"/>
    <circle cx="110" cy="100" r="92" fill="${CREAM}" stroke="${K}" stroke-width="9"/>
    ${Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (0.8 + i * 0.233); return `<path d="M${f1(110 + Math.cos(a) * 62)} ${f1(100 + Math.sin(a) * 62)} L${f1(110 + Math.cos(a) * 78)} ${f1(100 + Math.sin(a) * 78)}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`; }).join("")}
    <g id="tonne-nd"><path d="M110 100 L110 32" stroke="${RED}" stroke-width="9" stroke-linecap="round"/></g><circle cx="110" cy="100" r="12" fill="${K}"/>`);
  scenes.push(scene(p, "Kisten stapeln sich auf der Waage, halbe Tonne", s, d,
    `#tonne-pf{${abs(100, 1218, 620, 30)}border:6px solid ${K};border-radius:10px;background:${METAL_D};}
     ${POS.map(([x, y], i) => `#tonne-k${i}{${abs(x, y, 200, 170)}transform-origin:50% 100%;}`).join("\n     ")}
     #tonne-dl{${abs(750, 915, 220, 330)}}`,
    stk(`      <div id="tonne-pf" class="STKC"></div>
${POS.map((_, i) => `      <div id="tonne-k${i}" class="STKC">${CRATESV()}</div>`).join("\n")}
      <div id="tonne-dl" class="STKC">${DIAL}</div>
${plate("tonne-pl", 760, 770, 200, 120, "½ t", 90, `background:${RED};`, "#fff")}`, p),
    `${pop("#tonne-pf", 0, 0.9, 0.2)}
${pop("#tonne-dl", 0, 0.85, 0.25)}
      gsap.set("#tonne-nd", { svgOrigin: "110 100", rotation: -75 });
${POS.map((_, i) => { const at = f2(i < 3 ? i * 0.08 : 0.25 + (i - 3) * 0.2); return `      tl.fromTo("#tonne-k${i}", { y: ${i === 5 ? -60 : i < 3 ? -50 : -140}, opacity: ${i < 3 ? 1 : 0} }, { y: 0, opacity: 1, duration: 0.18, ease: "power2.in", immediateRender: true }, ${at});
      tl.to("#tonne-k${i}", { keyframes: { scaleY: [1, 0.9, 1], scaleX: [1, 1.05, 1] }, duration: 0.16, ease: "none" }, ${f2(at + 0.18)});
      tl.to("#tonne-nd", { rotation: ${f2(-75 + (i + 1) * 25)}, duration: 0.15, ease: "power2.out" }, ${f2(at + 0.18)});`; }).join("\n")}
      // the weight plate appears as a whole
${popWhole("#tonne-pl", 1.05, -6, -3)}
${loopKF("#tonne-nd", "{ rotation: [75, 71, 75] }", 1.3, f2(d - 1.4), 0.5)}`));
}

// ================= MOEWE: three gulls circle; a hard-hat figure (no face) thinks of small pieces for the gulls (c08) =================
{
  const p = "moewe";
  const [s, d] = S(p);
  const G = [[200, 800, 0], [480, 780, 1.3], [760, 810, 2.6]];
  const BUB = SV(560, 300, `<path d="${bumpy(300, 140, 240, 116, 18, 6, 0.07, 5)}" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="44" cy="262" r="14" fill="#fff" stroke="${K}" stroke-width="6"/><circle cx="86" cy="232" r="20" fill="#fff" stroke="${K}" stroke-width="6"/>
    ${[[190, 110, 3], [260, 160, 7], [330, 100, 9], [390, 170, 12], [440, 120, 15], [210, 185, 17]].map(([x, y, sd]) => `<path id="moewe-b${sd}" d="${blobPath(x, y, 22, sd)}" fill="${BLOB}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}`);
  scenes.push(scene(p, "Moewen kreisen, Gedankenblase mit kleinen Stuecken", s, d,
    `${G.map(([x, y], i) => `#moewe-g${i}{${abs(x, y, 128, 80)}}`).join("\n     ")}
     #moewe-fg{${abs(120, 1110, 140, 230)}transform-origin:50% 100%;}
     #moewe-bb{${abs(270, 930, 560, 300)}transform-origin:10% 90%;}`,
    stk(`${G.map((_, i) => `      <div id="moewe-g${i}">${GULLSV(`moewe-w${i}`)}</div>`).join("\n")}
      <div id="moewe-fg" class="STKC">${FIG("#3B5BA0", HARDHAT_S)}</div>
      <div id="moewe-bb" class="STKC">${BUB}</div>`, p),
    `${pop("#moewe-fg", 0, 0.8, 0.25)}
      tl.fromTo("#moewe-bb", { scale: 0.6 }, { scale: 1, duration: 0.35, ease: "power3.out", immediateRender: true }, 0);
${G.map(([, , ph], i) => `      tl.fromTo("#moewe-g${i}", { scale: 0.7 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(i * 0.05)});
${loopKF(`#moewe-g${i}`, `{ x: [0, ${i === 2 ? 40 : 60}, 0, ${i === 2 ? -40 : -60}, 0], y: [0, -16, 0, 16, 0] }`, 0, d, 1.4)}
${flapRun(`moewe-w${i}`, 0, d, 0.34 + i * 0.04)}`).join("\n")}
${[3, 7, 9, 12, 15, 17].map((sd, i) => `      gsap.set("#moewe-b${sd}", { transformOrigin: "50% 50%" });
      tl.fromTo("#moewe-b${sd}", { scale: 0 }, { scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.2 + i * 0.08)});`).join("\n")}
${loopKF("#moewe-bb", "{ y: [0, -8, 0] }", 0.6, f2(d - 0.7), 1.0)}`));
}

// ================= KAMERA: a TV camera on a tripod films the whale, REC blinks, a cameraman with a cap (no face) (c09) =================
{
  const p = "kamera";
  const [s, d] = S(p);
  const CAM = SV(380, 230, `<path d="${rr(110, 50, 230, 150, 22)}" fill="#3A4466" stroke="${K}" stroke-width="9"/>
    <path d="M110 90 L40 70 V180 L110 160 Z" fill="#2A3150" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <ellipse cx="40" cy="125" rx="18" ry="55" fill="#7FA8D8" stroke="${K}" stroke-width="8"/><ellipse cx="36" cy="110" rx="6" ry="18" fill="#fff" opacity=".6"/>
    <path d="M170 50 C170 18 280 18 280 50" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/>
    <path d="${rr(300, 70, 70, 56, 10)}" fill="#2A3150" stroke="${K}" stroke-width="7"/>
    <path d="M140 170 H310" stroke="#56628C" stroke-width="10" stroke-linecap="round"/>`);
  const TRI = SV(250, 120, `<path d="M125 6 L30 114 M125 6 L220 114 M125 6 V114" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M125 6 L30 114 M125 6 L220 114 M125 6 V114" stroke="${METAL}" stroke-width="7" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Fernsehkamera mit REC filmt den Wal", s, d,
    `#kamera-wh{${abs(110, 1120, 240, 113)}transform-origin:50% 100%;}
     #kamera-tr{${abs(445, 1120, 250, 120)}}
     #kamera-cm{${abs(380, 900, 380, 230)}transform-origin:60% 100%;}
     #kamera-fg{${abs(790, 1010, 140, 230)}transform-origin:50% 100%;}
     #kamera-rd{${abs(405, 802, 64, 64)}border-radius:50%;background:${RED};border:6px solid ${K};}`,
    stk(`      <div id="kamera-wh" class="STKC">${WHALESV()}</div>
      <div id="kamera-tr" class="STKC">${TRI}</div>
      <div id="kamera-cm" class="STKC">${CAM}</div>
      <div id="kamera-fg" class="STKC">${FIG("#2F8F6F", CAP_S)}</div>
      <div id="kamera-rd" class="STKC"></div>
${plate("kamera-pl", 490, 780, 220, 110, "REC", 80, `background:#1B2340;`, "#fff")}`, p),
    `${pop("#kamera-tr", 0, 0.85, 0.25)}
${pop("#kamera-cm", 0.05, 0.8, 0.3, 0, 16)}
${pop("#kamera-fg", 0.12, 0.8, 0.25)}
${pop("#kamera-wh", 0.08, 0.8, 0.25)}
      tl.fromTo(["#kamera-pl", "#kamera-rd"], { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.3);
      tl.to("#kamera-rd", { keyframes: { opacity: [1, 0.25, 1] }, duration: 0.5, ease: "none", repeat: 2 }, 0.6);
      tl.to("#kamera-cm", { keyframes: { rotation: [0, -3, 0, -2, 0] }, duration: 1.4, ease: "sine.inOut" }, 0.45);`));
}

// ================= BUMM: a comic explosion cloud (orange/yellow inside grey smoke, no white, no strobe), soft shake (c10) =================
{
  const p = "bumm";
  const [s, d] = S(p);
  const RS = mulberry32(70);
  const bits = Array.from({ length: 8 }, (_, i) => { const a = -Math.PI * 0.95 + (i / 7) * Math.PI * 0.9; return { a, r: 260 + RS() * 60, s: 40 + RS() * 18 }; });
  scenes.push(scene(p, "Comic-Explosion BUMM", s, d,
    `#bumm-sh{position:absolute;inset:0;}
     #bumm-sm{${abs(150, 800, 780, 440)}transform-origin:50% 80%;}
     #bumm-fi{${abs(250, 860, 580, 340)}transform-origin:50% 80%;}
     #bumm-co{${abs(370, 930, 340, 220)}transform-origin:50% 80%;}
     ${bits.map((b, i) => `#bumm-b${i}{${abs(Math.round(540 - b.s / 2), Math.round(1100 - b.s / 2), Math.round(b.s), Math.round(b.s * 0.8))}}`).join("\n     ")}`,
    `      <div id="bumm-sh">
        <div id="bumm-sm">${SV(780, 440, `<path d="${bumpy(390, 220, 350, 190, 26, 9, 0.09, 31)}" fill="${SMOKE}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="${bumpy(300, 170, 150, 70, 14, 4, 0.1, 32)}" fill="${SMOKE_L}" opacity=".7"/>`)}</div>
        <div id="bumm-fi">${SV(580, 340, `<path d="${bumpy(290, 170, 250, 140, 24, 10, 0.11, 41)}" fill="${ORANGE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`)}</div>
        <div id="bumm-co">${SV(340, 220, `<path d="${bumpy(170, 110, 145, 92, 20, 7, 0.12, 51)}" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${bumpy(140, 90, 60, 30, 10, 3, 0.1, 52)}" fill="#FFE98A"/>`)}</div>
${bits.map((b, i) => `        <div id="bumm-b${i}">${SV(100, 80, `<path d="${blobPath(50, 42, 28, 90 + i)}" fill="${SMOKE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`)}</div>`).join("\n")}
      </div>`,
    `      // the cloud is there from the cut frame (scale 0.55, no flash), grows to its size without overshoot
      tl.fromTo("#bumm-sm", { scale: 0.55 }, { scale: 1, duration: 0.45, ease: "power3.out" }, 0);
      tl.fromTo("#bumm-fi", { scale: 0.5 }, { scale: 1, duration: 0.4, ease: "power3.out" }, 0.03);
      tl.fromTo("#bumm-co", { scale: 0.45 }, { scale: 1, duration: 0.35, ease: "power3.out" }, 0.06);
${bits.map((b, i) => `      tl.fromTo("#bumm-b${i}", { x: 0, y: 0, scale: 0.4, opacity: 0 }, { keyframes: { x: [0, ${f1(Math.cos(b.a) * b.r * 1.15)}], y: [0, ${f1(Math.sin(b.a) * b.r * 0.62)}], scale: [0.4, 1, 0.8], opacity: [1, 1, 0] }, duration: 0.7, ease: "power2.out", immediateRender: true }, 0.05);`).join("\n")}
      // soft camera shake (sine, small, no strobe)
      tl.to("#bumm-sh", { keyframes: { x: [0, -9, 7, -5, 3, 0], y: [0, 5, -4, 3, -1, 0] }, duration: 0.6, ease: "sine.inOut" }, 0.02);
${loopKF("#bumm-sm", "{ scale: [1, 1.03, 1] }", 0.5, f2(d - 0.6), 0.7)}
${loopKF("#bumm-fi", "{ scale: [1, 0.96, 1] }", 0.45, f2(d - 0.55), 0.5)}
${loopKF("#bumm-co", "{ scale: [1, 1.05, 1] }", 0.4, f2(d - 0.5), 0.4)}`));
}

// ================= REGEN: grey blobs fly in arcs out of a smoke puff and land as splats (they stay under the caption) (c11) =================
const FLY = [[300, 1110, 560, 1150, 820, 0.0], [300, 1110, 880, 1140, 860, 0.12], [300, 1110, 720, 1160, 800, 0.26], [300, 1110, 470, 1160, 840, 0.4], [300, 1110, 895, 1150, 900, 0.55], [300, 1110, 640, 1150, 830, 0.7]];
{
  const p = "regen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Graue Kleckse fliegen in Boegen", s, d,
    `#regen-gd{${abs(110, 1160, 860, 80)}}
     #regen-sm{${abs(110, 990, 360, 220)}transform-origin:30% 90%;}
     ${FLY.map(([, , x1, y1], i) => `#regen-sp${i}{${abs(x1 - 60, y1 + 10, 120, 50)}transform-origin:50% 80%;}`).join("\n     ")}
     ${FLY.map(([x0, y0], i) => `#regen-f${i}{${abs(-50, -40, 100, 80)}}`).join("\n     ")}`,
    `      <div id="regen-gd" class="regen-stk">${SV(860, 80, `<path d="M4 30 C200 10 420 26 600 16 C720 10 800 18 856 26 C864 48 850 72 820 76 H40 C12 72 0 52 4 30 Z" fill="${SAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`)}</div>
      <div id="regen-sm" class="regen-stk">${SV(360, 220, `<path d="${bumpy(180, 120, 160, 90, 18, 5, 0.1, 61, 0.8)}" fill="${CLOUD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${bumpy(140, 90, 60, 26, 10, 3, 0.1, 62)}" fill="${SMOKE_L}" opacity=".7"/>`)}</div>
${FLY.map((_, i) => `      <div id="regen-sp${i}">${SPLATSV(200 + i * 7)}</div>`).join("\n")}
${FLY.map((_, i) => `      <div id="regen-f${i}">${BLOBSV(300 + i * 11)}</div>`).join("\n")}`,
    `${pop("#regen-gd", 0, 0.92, 0.2)}
${pop("#regen-sm", 0, 0.85, 0.25)}
${loopKF("#regen-sm", "{ scale: [1, 1.04, 1] }", 0.3, f2(d - 0.4), 0.8)}
      gsap.set([${FLY.map((_, i) => `"#regen-sp${i}", "#regen-f${i}"`).join(", ")}], { opacity: 0 });
${FLY.map(([x0, y0, x1, y1, top, at], i) => `${arc(`#regen-f${i}`, f2(0.1 + at), 0.75, x0, y0, x1, y1, top, i % 2 ? -260 : 300)}
      tl.set("#regen-f${i}", { opacity: 0 }, ${f2(0.85 + at)});
      tl.fromTo("#regen-sp${i}", { opacity: 1, scaleX: 0.3, scaleY: 0.3 }, { opacity: 1, scaleX: 1, scaleY: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, ${f2(0.85 + at)});`).join("\n")}`));
}

// ================= WEITE: a long arrow from the small whale to the right, a blob flies along, plate "bis zu 240 m" (c12) =================
{
  const p = "weite";
  const [s, d] = S(p);
  const ARROW = SV(620, 110, `<path d="M10 55 H540" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M520 12 L606 55 L520 98 Z" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M10 55 H540" stroke="${YEL}" stroke-width="18" stroke-linecap="round"/><path d="M60 55 H500" stroke="${K}" stroke-width="5" stroke-dasharray="18 22" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Pfeil bis zu 240 m", s, d,
    `#weite-wh{${abs(110, 1090, 240, 113)}transform-origin:50% 100%;}
     #weite-ar{${abs(350, 920, 620, 110)}clip-path:inset(0 75% 0 0);}
     #weite-fl{${abs(-50, -40, 100, 80)}}
     #weite-sp{${abs(840, 1040, 120, 50)}transform-origin:50% 80%;}`,
    stk(`      <div id="weite-wh" class="STKC">${WHALESV()}</div>
      <div id="weite-ar" class="STKC">${ARROW}</div>
      <div id="weite-sp">${SPLATSV(410)}</div>
      <div id="weite-fl">${BLOBSV(420)}</div>
${plate("weite-pl", 380, 1110, 520, 120, "bis zu 240 m", 80, `background:${TEAL};`, "#fff")}`, p),
    `${pop("#weite-wh", 0, 0.8, 0.25)}
      tl.fromTo("#weite-ar", { clipPath: "inset(0 75% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power2.out", immediateRender: true }, 0);
      gsap.set("#weite-sp", { opacity: 0 });
      gsap.set("#weite-fl", { opacity: 0 });
${arc("#weite-fl", 0.15, 0.75, 330, 1110, 900, 1040, 850, 420)}
      tl.set("#weite-fl", { opacity: 0 }, 0.9);
      tl.fromTo("#weite-sp", { opacity: 1, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, 0.9);
      // the distance plate appears as a whole
${popWhole("#weite-pl", 0.85)}
${loopKF("#weite-pl", "{ y: [0, -6, 0] }", 1.2, f2(d - 1.3), 1.0)}`));
}

// ================= AUTO: a blob drops onto a car, the roof gets a comic dent, the car squashes, stars fly (c13) =================
{
  const p = "auto";
  const [s, d] = S(p);
  const ROOF_A = "M150 122 C170 60 210 44 285 44 C360 44 396 60 424 122 Z", ROOF_B = "M150 122 C172 74 212 96 285 108 C360 96 394 74 424 122 Z";
  const WIN_A = "M180 118 C194 78 222 64 274 64 L274 118 Z M296 118 L296 64 C344 64 372 78 394 118 Z", WIN_B = "M180 118 C196 88 226 102 274 112 L274 118 Z M296 118 L296 112 C342 102 370 88 394 118 Z";
  const CAR = SV(560, 270, `<path id="auto-rf" d="${ROOF_A}" fill="${TEAL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path id="auto-wn" d="${WIN_A}" fill="#BFE3F5" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M36 200 C36 150 80 124 150 120 H424 C484 124 524 146 530 190 C532 210 520 222 500 222 H58 C44 222 36 214 36 200 Z" fill="${TEAL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M60 168 H510" stroke="#0E7368" stroke-width="8" stroke-linecap="round"/><path d="${rr(490, 150, 34, 22, 8)}" fill="${YEL}" stroke="${K}" stroke-width="5"/><path d="${rr(36, 154, 28, 20, 8)}" fill="${RED}" stroke="${K}" stroke-width="5"/>
    <circle cx="146" cy="222" r="40" fill="#2A3150" stroke="${K}" stroke-width="8"/><circle cx="146" cy="222" r="15" fill="${METAL}"/>
    <circle cx="428" cy="222" r="40" fill="#2A3150" stroke="${K}" stroke-width="8"/><circle cx="428" cy="222" r="15" fill="${METAL}"/>`);
  const b = burst("auto-st", 7, 540, 1000, 44, 170, 13, [YEL, "#fff"], 0.55);
  scenes.push(scene(p, "Auto bekommt eine Comic-Delle", s, d,
    `#auto-cr{${abs(255, 960, 560, 270)}transform-origin:50% 100%;}
     #auto-fl{${abs(490, 760, 100, 80)}}
     #auto-sp{${abs(480, 1030, 120, 50)}transform-origin:50% 90%;}`,
    stk(`      <div id="auto-cr" class="STKC">${CAR}</div>
      <div id="auto-sp">${SPLATSV(510)}</div>
      <div id="auto-fl">${BLOBSV(520)}</div>
${b.html}`, p),
    `${pop("#auto-cr", 0, 0.88, 0.3, 0, 16)}
      gsap.set("#auto-sp", { opacity: 0 });
      tl.fromTo("#auto-fl", { y: 0, opacity: 0, rotation: 0 }, { keyframes: { y: [0, 60, 270], opacity: [0, 1, 1], rotation: [0, 40, 120] }, duration: 0.45, ease: "power1.in", immediateRender: true }, 0.25);
      tl.set("#auto-fl", { opacity: 0 }, 0.7);
      tl.fromTo("#auto-sp", { opacity: 1, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, 0.7);
      tl.fromTo("#auto-rf", { attr: { d: "${ROOF_A}" } }, { attr: { d: "${ROOF_B}" }, duration: 0.12, ease: "power2.out", immediateRender: false }, 0.7);
      tl.fromTo("#auto-wn", { attr: { d: "${WIN_A}" } }, { attr: { d: "${WIN_B}" }, duration: 0.12, ease: "power2.out", immediateRender: false }, 0.7);
      tl.to("#auto-sp", { y: 36, duration: 0.12, ease: "power2.out" }, 0.7);
      tl.to("#auto-cr", { keyframes: { scaleY: [1, 0.88, 1.03, 1], scaleX: [1, 1.05, 0.99, 1] }, duration: 0.4, ease: "none" }, 0.7);
${b.js(0.72)}
${shake("#auto-cr", 1.1, 6, 0.35)}`));
}

// ================= RAUCH: smoke clouds drift apart and reveal the whale's dashed outline (c14) =================
{
  const p = "rauch";
  const [s, d] = S(p);
  scenes.push(scene(p, "Rauch verzieht sich, Umriss des Wals", s, d,
    `#rauch-ol{${abs(240, 900, 600, 281)}}
     #rauch-c0{${abs(130, 860, 420, 300)}}
     #rauch-c1{${abs(520, 880, 420, 280)}}
     #rauch-c2{${abs(300, 1030, 460, 220)}}`,
    `      <div id="rauch-ol">${SV(640, 300, `<path d="${WHALE_OUT}" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="26 20" stroke-linejoin="round" opacity=".85"/>`)}</div>
      <div id="rauch-c0">${CLOUDSV(420, 300, 71, SMOKE)}</div>
      <div id="rauch-c1">${CLOUDSV(420, 280, 72, SMOKE_L)}</div>
      <div id="rauch-c2">${CLOUDSV(460, 220, 73, SMOKE)}</div>`,
    `      tl.fromTo("#rauch-c0", { x: 60, opacity: 1 }, { x: -20, opacity: 0.85, duration: ${d}, ease: "power1.out" }, 0);
      tl.fromTo("#rauch-c1", { x: -70, opacity: 1 }, { x: 30, opacity: 0.85, duration: ${d}, ease: "power1.out" }, 0);
      tl.fromTo("#rauch-c2", { y: -40, opacity: 1 }, { y: 20, opacity: 0.7, duration: ${d}, ease: "power1.out" }, 0);
      tl.fromTo("#rauch-ol", { opacity: 0.4 }, { opacity: 1, duration: 0.8, ease: "power1.out", immediateRender: true }, 0.2);`));
}

// ================= DA (punchline): the whale still lies there, nearly unchanged; smoke wisps rise; shake on DA (c15) =================
{
  const p = "da";
  const [s, d] = S(p);
  const WISP = (i) => SV(60, 160, `<path d="M30 156 C6 126 54 100 30 70 C8 44 46 24 30 4" fill="none" stroke="${SMOKE_L}" stroke-width="14" stroke-linecap="round" opacity=".85"/>`);
  scenes.push(scene(p, "Wal liegt groesstenteils noch da", s, d,
    `#da-sd{${abs(140, 1100, 720, 140)}}
     #da-wh{${abs(170, 880, 640, 300)}transform-origin:50% 100%;}
     ${[0, 1, 2].map((i) => `#da-w${i}{${abs(260 + i * 170, 800, 50, 110)}}`).join("\n     ")}`,
    stk(`      <div id="da-sd" class="STKC">${SV(720, 140, `<path d="M10 136 C70 40 220 20 360 22 C500 24 650 44 710 136 Z" fill="${SAND}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
        ${[[120, 110, 1], [600, 104, 2], [480, 124, 3]].map(([x, y, sd]) => `<path d="${blobPath(x, y, 12, 600 + sd)}" fill="${BLOB}" stroke="${K}" stroke-width="4"/>`).join("")}`)}</div>
      <div id="da-wh" class="STKC">${WHALESV()}</div>
${[0, 1, 2].map((i) => `      <div id="da-w${i}">${WISP(i)}</div>`).join("\n")}`, p),
    `${pop("#da-sd", 0, 0.92, 0.25)}
${pop("#da-wh", 0, 0.85, 0.3, 0, 20)}
${[0, 1, 2].map((i) => `      tl.fromTo("#da-w${i}", { y: 40, opacity: 0 }, { keyframes: { y: [40, 0, -8], opacity: [0, 0.9, 0] }, duration: 1.2, ease: "none", repeat: 1, immediateRender: true }, ${f2(0.1 + i * 0.3)});`).join("\n")}
${shake("#da-wh", 0.5, 12, 0.45)}
${shake("#da-sd", 0.5, 8, 0.45)}`));
}

// ================= FRAGE + loop: a comment bubble with "?" and typing dots; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const BUB = SV(560, 360, `<path d="M60 40 C140 14 420 14 500 40 C548 60 552 230 500 260 C450 284 330 288 250 284 L150 346 L170 280 C110 278 70 270 50 250 C8 214 12 64 60 40 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`);
  const SMALL = SV(200, 130, `<path d="M30 20 C70 6 140 6 172 22 C196 36 196 84 172 98 C150 110 110 112 80 110 L46 128 L54 106 C26 98 10 84 12 60 C14 40 18 26 30 20 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <circle id="frage-d0" cx="62" cy="60" r="11" fill="${K}"/><circle id="frage-d1" cx="102" cy="60" r="11" fill="${K}"/><circle id="frage-d2" cx="142" cy="60" r="11" fill="${K}"/>`);
  const hookIds = [`#${p}-sd`, `#${p}-wh`, `#${p}-cr`, `#${p}-gw`];
  const own = ["#frage-bb", "#frage-q", "#frage-sm"];
  scenes.push(scene(p, "Kommentar-Frage und Loop", s, d, hookCss(p) + `
     #frage-bb{${abs(150, 840, 560, 360)}transform-origin:30% 100%;}
     #frage-q{${abs(330, 880, 200, 240)}${LBL(170, YEL)}line-height:240px;-webkit-text-stroke:16px ${K};paint-order:stroke fill;transform-origin:50% 70%;}
     #frage-sm{${abs(740, 880, 200, 130)}transform-origin:20% 100%;}`,
    hookBody(p) + `
      <div id="frage-bb" class="frage-stk">${BUB}</div>
      <div id="frage-q">?</div>
      <div id="frage-sm" class="frage-stk">${SMALL}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-bb", 0, 0.7, 0.3)}
      tl.fromTo("#frage-q", { scale: 0.5, rotation: 15 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out" }, 0.15);
      tl.fromTo("#frage-sm", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.35);
${[0, 1, 2].map((i) => `      gsap.set("#frage-d${i}", { transformOrigin: "50% 50%" });
${loopKF(`#frage-d${i}`, "{ y: [0, -10, 0, 0, 0] }", f2(0.6 + i * 0.12), f2(LOOP - 0.85), 0.75)}`).join("\n")}
${loopKF("#frage-q", "{ y: [0, -14, 0], rotation: [0, -6, 0, 6, 0] }", 0.5, f2(LOOP - 0.55), 1.0)}
      // loop (${LOOP}): hard switch in one frame - question picture gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: Pacific beach under grey clouds - gradient sky, smooth drifting clouds, sea with crests, sand dunes (loop-seamless) =================
{
  const L = 240;
  const crest = (y, a) => { let dd = `M${-L} ${y} Q${-L + L / 4} ${y - a} ${-L + L / 2} ${y}`; for (let x = -L + L / 2; x < 1080 + L; x += L / 2) dd += ` T${x + L / 2} ${y}`; return dd; };
  const per = (LAST + 1 / 30) / 12; // whole periods over the film
  const cl = [[60, 330, 360, 130, 81, 0.16], [640, 520, 400, 140, 82, 0.12], [300, 1380, 420, 120, 83, 0.12]];
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0E1530 0%, #1A2748 40%, #34496E 72%, #5C7196 100%); }
    .bg-cl { position: absolute; }
    #bg-ld { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
${cl.map(([x, y, w, h, sd, op], i) => `    <div id="bg-c${i}" class="bg-cl" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${op};">${SVC(w, h, `<path d="${bumpy(w / 2, h * 0.55, w * 0.46, h * 0.4, 16, 5, 0.12, sd, 0.6)}" fill="#DDE3EE"/>`)}</div>`).join("\n")}
    <svg id="bg-ld" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1560 C180 1548 360 1572 540 1560 C720 1548 900 1572 1080 1560 L1080 1920 L0 1920 Z" fill="${SEA_D}"/>
      <g id="bg-w0"><path d="${crest(1600, 9)}" fill="none" stroke="${SEA_L}" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>
      <g id="bg-w1"><path d="${crest(1636, 10)}" fill="none" stroke="${FOAM}" stroke-width="5" stroke-linecap="round" opacity=".4"/></g>
      <path d="M0 1680 C160 1650 320 1650 480 1676 C640 1702 820 1690 1080 1660 L1080 1920 L0 1920 Z" fill="${SAND_D}"/>
      <path d="M0 1740 C200 1716 380 1722 560 1748 C740 1774 900 1760 1080 1734 L1080 1920 L0 1920 Z" fill="${SAND}"/>
      <path d="M90 1820 C150 1810 210 1812 260 1822 M380 1860 C440 1850 500 1852 550 1862" fill="none" stroke="${SAND_D}" stroke-width="7" stroke-linecap="round" opacity=".5"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // clouds drift and come back, crests scroll: whole periods over the film, so the last frame leads straight back into frame 0
${cl.map((_, i) => `      tl.fromTo("#bg-c${i}", { x: 0 }, { x: ${[60, -70, 50][i]}, duration: ${(LAST + 1 / 30) / (2 * (i + 1))}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (i + 1) - 1} }, 0);`).join("\n")}
      tl.fromTo("#bg-w0", { x: 0 }, { x: ${L}, duration: ${per.toFixed(5)}, ease: "none", repeat: 11 }, 0);
      tl.fromTo("#bg-w1", { x: 0 }, { x: ${-L}, duration: ${(per * 2).toFixed(5)}, ease: "none", repeat: 5 }, 0);
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest, 210 px: DA). "/" line break. "+" glues a word to the one before (no gap): counted as one word.
// "#" a date badge (the year in a red pill, 130 px Lilita, white digits with a 16 px outline; a dateline, not a caption word).
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Hook: "[1970:] / Wie wird man / einen WAL los?" (6 words + date badge).
// Against orphans, over-wide lines and > 6 words (each change keeps the meaning): "In Oregon / in den USA.", "Er ist rund / 14 Meter lang.",
// "Die / Straßenbehörde / soll räumen.", "DYNAMIT / ist ihr Plan.", "Die Idee: / kleine Stücke / für Möwen.", "Es regnet / WALSTÜCKE / vom Himmel.",
// "Ein Stück / zerdrückt / ein AUTO.", "Liegt / größtenteils / noch DA.", "Was hättest du / mit ihm gemacht?".
const HOOKW = ["#1970:", "/", "Wie", "wird", "man", "/", "einen", "*WAL", "los?"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Ein", "toter", "Wal", "/", "am", "Strand."] },
  { id: "c03", words: ["In", "Oregon", "/", "in", "den", "USA."] },
  { id: "c04", words: ["Er", "ist", "rund", "/", "*14", "Meter", "lang."] },
  { id: "c05", words: ["Die", "/", "Straßenbehörde", "/", "soll", "räumen."] },
  { id: "c06", words: ["*DYNAMIT", "/", "ist", "ihr", "Plan."], shake: true },
  { id: "c07", words: ["Eine", "halbe", "/", "*TONNE", "davon."] },
  { id: "c08", words: ["Die", "Idee:", "/", "kleine", "Stücke", "/", "für", "Möwen."] },
  { id: "c09", words: ["Ein", "Fernsehteam", "/", "filmt", "alles."] },
  { id: "c10", words: ["Dann:", "*BUMM."], shake: true },
  { id: "c11", words: ["Es", "regnet", "/", "*WALSTÜCKE", "/", "vom", "Himmel."] },
  { id: "c12", words: ["Bis", "zu", "*240", "/", "Meter", "weit."] },
  { id: "c13", words: ["Ein", "Stück", "/", "zerdrückt", "/", "ein", "*AUTO."], shake: true },
  { id: "c14", words: ["Und", "der", "Wal?"] },
  { id: "c15", words: ["Liegt", "/", "größtenteils", "/", "noch", "!DA."], shake: true },
  { id: "c16", words: ["Was", "hättest", "du", "/", "mit", "ihm", "gemacht?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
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
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 210px; line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 14px 0 #050814; }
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

// ================= Klotz (rig from Folge 1-15; new gag: umbrella, peeking, a grey blob on his head) =================
// eyes always open: no mood closes the lids. The left hand holds the umbrella the whole film (arm fixed at HOLD).
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -45 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -40 },
  peek:       { eye: 1.1, ps: 0.9, px: -16, py: -4, bL: -14, bR: -20, tL: 4, tR: -4, mx: 0.4, my: 0.4, g: 0, aR: -30 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40 },
  jawdrop:    { eye: 1.18, ps: 0.55, px: -6, py: -8, bL: -22, bR: -22, tL: -4, tR: -4, mx: 1.1, my: 1.7, jy: 14, g: 0, aR: -45 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35 },
  eager:      { eye: 1.08, ps: 1.05, px: -10, py: -6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aR: -40 },
};
const HOLD = 155; // left arm angle: the hand holds the umbrella handle
const LOOPK = C.c17[0];
const UMB_OPEN = f2(C.c11[0] + 0.2), PEEK = f2(C.c14[0] + 0.1), UMB_CLOSE = f2(C.c15[0] + 0.9);
const BLOB_T = f2(C.c16[0] + 0.75), BLOB_LAND = f2(BLOB_T + 0.4);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "surprised"], [C.c06[0], "jawdrop"], [C.c07[0], "nervous"],
  [C.c08[0], "curious"], [C.c09[0], "eager"], [C.c10[0], "shock"], [C.c11[0], "nervous"], [C.c12[0], "jawdrop"], [C.c13[0], "shock"],
  [C.c14[0], "peek"], [C.c15[0], "jawdrop"], [f2(UMB_CLOSE + 0.1), "happy"], [C.c16[0], "happy"], [BLOB_LAND, "surprised"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { UMB_OPEN, UMB_CLOSE, BLOB_T, LOOPK };

const klotzSvg = `<svg viewBox="0 0 300 330" width="100%" height="100%" overflow="visible">
  <defs>
    <clipPath id="k-clipL"><ellipse cx="108" cy="140" rx="40" ry="46"/></clipPath>
    <clipPath id="k-clipR"><ellipse cx="192" cy="140" rx="40" ry="46"/></clipPath>
  </defs>
  <g id="k-armR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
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
  <g id="k-armL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
</svg>`;
// umbrella in wrap px (the wrap is 260 x 286; svg scale 260/300): the left hand at HOLD deg sits at H, the canopy apex at A.
const SC = 260 / 300;
const HAND = (() => { const a = (HOLD * Math.PI) / 180; return [(48 - 80 * Math.sin(a)) * SC, (190 + 80 * Math.cos(a)) * SC]; })();
const APEX = [88, -96];
const ANG = (Math.atan2(APEX[0] - HAND[0], HAND[1] - APEX[1]) * 180) / Math.PI; // tilt of the shaft from vertical (clockwise)
const SLEN = Math.hypot(APEX[0] - HAND[0], HAND[1] - APEX[1]);
const rot = ([x, y]) => { const a = (ANG * Math.PI) / 180; return [APEX[0] + x * Math.cos(a) - y * Math.sin(a), APEX[1] + x * Math.sin(a) + y * Math.cos(a)]; };
const bbox = (pts, pad) => { const xs = pts.map((p) => rot(p)[0]), ys = pts.map((p) => rot(p)[1]); const x0 = Math.floor(Math.min(...xs) - pad), y0 = Math.floor(Math.min(...ys) - pad); return [x0, y0, Math.ceil(Math.max(...xs) + pad) - x0, Math.ceil(Math.max(...ys) + pad) - y0]; };
const UMB = (id, localPts, inner, pad = 10) => { const [x, y, w, h] = bbox(localPts, pad);
  return { css: `#${id}{position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;}`, html: `<div id="${id}" class="k-prop"><svg viewBox="${x} ${y} ${w} ${h}" width="100%" height="100%" overflow="visible"><g transform="translate(${f1(APEX[0])} ${f1(APEX[1])}) rotate(${f1(ANG)})">${inner}</g></svg></div>`, box: [x, y, w, h] }; };
// shaft (behind the body) + a J handle under the hand; local frame: apex at (0,0), shaft down +y
const U_SHAFT = UMB("k-umS", [[-6, -24], [6, -24], [-30, SLEN + 40], [6, SLEN + 40]],
  `<path d="M0 -20 V${f1(SLEN + 8)}" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M0 -18 V${f1(SLEN + 6)}" stroke="#7A5A3A" stroke-width="6" stroke-linecap="round"/>
   <path d="M0 ${f1(SLEN + 6)} C0 ${f1(SLEN + 36)} -26 ${f1(SLEN + 36)} -26 ${f1(SLEN + 18)}" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M0 ${f1(SLEN + 6)} C0 ${f1(SLEN + 36)} -26 ${f1(SLEN + 36)} -26 ${f1(SLEN + 18)}" fill="none" stroke="#7A5A3A" stroke-width="6" stroke-linecap="round"/>
   <circle cx="0" cy="-22" r="8" fill="${K}"/>`);
// closed canopy: a slim furled shape along the upper shaft
const U_CLOSED = UMB("k-umC", [[-17, 0], [17, 0], [-17, 130], [17, 130]],
  `<g transform="scale(0.66)"><path d="M0 0 C14 40 24 120 22 168 C16 182 8 190 0 196 C-8 190 -16 182 -22 168 C-24 120 -14 40 0 0 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
   <path d="M0 8 C6 60 8 130 4 186" fill="none" stroke="#B5222C" stroke-width="5" stroke-linecap="round"/><path d="M-16 150 C-6 154 6 154 16 150" fill="none" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/></g>`);
// open canopy: a smooth dome with scalloped rim, red/cream panels (opens by scaling the inner group around the apex)
const domePanels = () => { const R = 122, H = 78; const rim = (x) => H - 7 * Math.cos((x / R) * Math.PI * 3); let s = "";
  const xs = [-122, -73.2, -24.4, 24.4, 73.2, 122];
  for (let i = 0; i < 5; i++) { const a = xs[i], b = xs[i + 1];
    s += `<path d="M0 0 C${f1(a * 0.5)} ${f1(H * 0.1)} ${f1(a * 0.95)} ${f1(H * 0.45)} ${a} ${f1(rim(a))} Q${f1((a + b) / 2)} ${f1(rim(a) - 18)} ${b} ${f1(rim(b))} C${f1(b * 0.95)} ${f1(H * 0.45)} ${f1(b * 0.5)} ${f1(H * 0.1)} 0 0 Z" fill="${i % 2 ? CREAM : RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`; }
  return s; };
const U_OPEN = UMB("k-umO", [[-130, -6], [130, -6], [-130, 90], [130, 90], [0, -10]], `<g id="k-umOg">${domePanels()}</g>`);
const KBLOB = SV(110, 70, `<path d="${smooth([[8, 52], [14, 26], [38, 12], [62, 8], [88, 16], [104, 38], [100, 58], [84, 64], [78, 70], [70, 62], [42, 64], [30, 70], [24, 62]])}" fill="${BLOB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M40 24 C50 18 62 16 72 18" fill="none" stroke="${BLOB_L}" stroke-width="7" stroke-linecap="round"/>`);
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
      tl.set("#k-armL", { rotation: ${HOLD} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};
const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-umC", { opacity: 1 }); gsap.set("#k-umO", { opacity: 0 });
      gsap.set("#k-umOg", { transformOrigin: "50% 0%", scaleX: 0.12, scaleY: 0.5 });
      gsap.set("#k-blob", { opacity: 0, x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, transformOrigin: "50% 100%" });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${HOLD} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -10, duration: ${f2(DUR / 60)}, ease: "sine.inOut", yoyo: true, repeat: 59 }, 0);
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
kJs += `      // GAG 1 (${UMB_OPEN}): "Es regnet WALSTÜCKE" - Klotz opens the umbrella just in time (furled canopy off, the dome unfolds around the apex, no overshoot)
      tl.set("#k-umC", { opacity: 0 }, ${UMB_OPEN});
      tl.set("#k-umO", { opacity: 1 }, ${UMB_OPEN});
      tl.fromTo("#k-umOg", { scaleX: 0.12, scaleY: 0.5 }, { scaleX: 1, scaleY: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${UMB_OPEN});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1] }, duration: 0.3, ease: "none" }, ${f2(UMB_OPEN + 0.05)});
      // GAG 2 (${PEEK}): "Und der Wal?" - he leans out from under the umbrella and peeks, then back
      tl.to("#k-wrap", { keyframes: { rotation: [0, -7, -7, 0], x: [0, -10, -10, 0] }, duration: 1.3, ease: "sine.inOut" }, ${PEEK});
      // GAG 3 (${UMB_CLOSE}): relieved, he closes the umbrella (dome folds, furled canopy back)
      tl.to("#k-umOg", { scaleX: 0.12, scaleY: 0.5, duration: 0.2, ease: "power2.in" }, ${UMB_CLOSE});
      tl.set("#k-umO", { opacity: 0 }, ${f2(UMB_CLOSE + 0.2)});
      tl.set("#k-umC", { opacity: 1 }, ${f2(UMB_CLOSE + 0.2)});
      // GAG 4 (${BLOB_T}): one late grey blob flies in from the right and lands on his head anyway
      tl.set("#k-blob", { opacity: 1 }, ${BLOB_T});
      tl.fromTo("#k-blob", { x: 70 }, { x: 0, duration: 0.4, ease: "none", immediateRender: false }, ${BLOB_T});
      tl.fromTo("#k-blob", { y: -300 }, { y: 0, duration: 0.4, ease: "power2.in", immediateRender: false }, ${BLOB_T});
      tl.fromTo("#k-blob", { rotation: 30 }, { rotation: 0, duration: 0.4, ease: "none", immediateRender: false }, ${BLOB_T});
      tl.to("#k-blob", { keyframes: { scaleY: [1, 0.62, 1.08, 1], scaleX: [1, 1.3, 0.96, 1] }, duration: 0.35, ease: "none" }, ${BLOB_LAND});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.86, 1.04, 1], scaleX: [1, 1.08, 0.98, 1] }, duration: 0.35, ease: "none" }, ${BLOB_LAND});
${loopKF("#k-blob", "{ scaleY: [1, 0.95, 1], scaleX: [1, 1.03, 1] }", f2(BLOB_LAND + 0.4), f2(LOOPK - BLOB_LAND - 0.45), 0.6)}
      // loop (${LOOPK}): blob gone, umbrella closed, frame-0 shock pose - all in this very frame
      tl.set("#k-blob", { opacity: 0, x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0 }, ${LOOPK});
      tl.set("#k-umO", { opacity: 0 }, ${LOOPK}); tl.set("#k-umC", { opacity: 1 }, ${LOOPK});
      tl.set("#k-umOg", { scaleX: 0.12, scaleY: 0.5 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, x: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(60,40,10,.28); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-body { position: absolute; inset: 0; }
    ${U_SHAFT.css} ${U_CLOSED.css} ${U_OPEN.css}
    #k-blob { position: absolute; left: 75px; top: 8px; width: 110px; height: 70px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      ${U_SHAFT.html}
      ${U_CLOSED.html}
      <div id="k-body">
${klotzSvg}
      </div>
      ${U_OPEN.html}
      <div id="k-blob" class="k-prop">${KBLOB}</div>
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
const sfx = [
  [0.0, "boom_small", 0.25], [0.0, "surf", 0.35], [0.05, "fuse", 0.35], [0.3, "boing", 0.25], [0.6, "gull", 0.2],
  [c("c02"), "whoosh1", 0.3], [c("c02") + 0.1, "surf", 0.4], [c("c02") + 0.8, "gull", 0.25],
  [c("c03"), "pop1", 0.35], [c("c03") + 0.05, "creak", 0.35], [c("c03") + 0.15, "pop2", 0.3],
  [c("c04"), "pop1", 0.35], [c("c04") + 0.3, "tape", 0.4], [c("c04") + 0.9, "click", 0.35], [c("c04") + 0.95, "ding", 0.3],
  [c("c05"), "pop1", 0.35], [c("c05") + 0.12, "pop2", 0.3], [c("c05") + 0.6, "clonk", 0.45],
  [c("c06") - 0.05, "whoosh2", 0.3], [c("c06"), "thud", 0.4], [c("c06") + 0.25, "fuse", 0.35], [c("c06") + 0.45, "hmm", 0.25],
  ...[0, 1, 2, 3, 4, 5].map((i) => [c("c07") + 0.18 + (i < 3 ? i * 0.08 : 0.25 + (i - 3) * 0.2), "crate", 0.32]), [c("c07") + 1.05, "ding", 0.3],
  [c("c08"), "pop1", 0.3], [c("c08") + 0.1, "gull", 0.35], [c("c08") + 0.25, "thought", 0.3], [c("c08") + 1.4, "gull", 0.25],
  [c("c09"), "pop1", 0.35], [c("c09") + 0.3, "rec", 0.35], [c("c09") + 0.45, "click", 0.3],
  [c("c10") - 0.1, "fuse", 0.3], [c("c10"), "boom", 0.32],
  [c("c11") + 0.1, "whoosh1", 0.3], [UMB_OPEN, "umbrella", 0.45], ...FLY.map(([, , , , , at], i) => [c("c11") + 0.85 + at, "splat", 0.35 - (i % 2) * 0.05]),
  [c("c12") + 0.15, "zoom", 0.3], [c("c12") + 0.9, "splat", 0.35], [c("c12") + 0.85, "pop2", 0.3],
  [c("c13") + 0.25, "whoosh2", 0.3], [c("c13") + 0.7, "crunch", 0.5], [c("c13") + 0.72, "sparkle", 0.25],
  [c("c14"), "wind", 0.35], [PEEK + 0.1, "hmm", 0.3],
  [c("c15") + 0.45, "impact", 0.45], [c("c15") + 0.5, "womp", 0.35], [UMB_CLOSE, "umbrella", 0.3],
  [c("c16"), "pop1", 0.35], [c("c16") + 0.4, "pop2", 0.3], [BLOB_T, "whoosh2", 0.3], [BLOB_LAND, "splat", 0.5], [BLOB_LAND + 0.1, "boing", 0.25],
  [LOOPK - 0.15, "whoosh2", 0.35], [LOOPK, "boom_small", 0.25], [LOOPK, "surf", 0.3], [LOOPK + 0.05, "fuse", 0.3],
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
      <audio id="music-beach" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, umbrella: { shaft: U_SHAFT.box, closed: U_CLOSED.box, open: U_OPEN.box, hand: HAND.map(f1), ang: f1(ANG) } }));
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "boom", c("c10"), "punch", c("c15"));
