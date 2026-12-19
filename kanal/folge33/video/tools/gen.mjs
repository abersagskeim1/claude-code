// Generator for Folge 33 "Wombats machen Wuerfel" (Staffel 4, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-32 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, numbers with a 16 px outline, plates appear as a whole and leave before the
// next caption, Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene
// is visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone
// just before, no background detail behind the caption block.
// New in Folge 33 (all own flat drawings): the Australian bush at night (stars, a crescent moon, eucalyptus silhouettes, red earth);
// an own cute cartoon wombat (side view, round, brown-grey, small ears, button nose) that waves and sniffs; clean brown cartoon
// cubes with soft rounded edges (no dice pips, no steam, no flies); a counter plate 1 -> 100; a ruler with a 2 cm bracket; orbiting
// question marks; a stylised tube (no organ) with a magnifier; a long modelling balloon inflated in the tube by a hand pump; tube zones
// stiff (dark) and soft (light) that bulge unevenly; a blob shaped into a cube inside the tube; a stone; a ball that rolls away while
// the cube stays; a generic trophy (no logo) with a laughing face and a plate "PHYSIK"; a podium; animal silhouettes with "?".
// Klotz gag: he is a block himself - when the cubes appear he holds one up next to him, compares, looks down at himself in shock and
// sweats while a wombat sniffs at him; at the punchline a mini medal comes down from above onto him; it slips off and falls out of
// the picture before the loop.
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
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6";
const WB = "#8E7B6A", WBD = "#6A584A", WBL = "#B9A898", WBP = "#E9A7A0", NOSE = "#33261F";   // wombat
const PO_F = "#8A5A33", PO_T = "#AD7749", PO_R = "#683E22", PO_E = "#4A2A14";                // cubes (clean cartoon brown)
const STONE = "#8C93A8", STONED = "#646B82", STONEL = "#B3B9CA";
const TB = "#F3B9A6", TBD = "#B9705C", TBL = "#FFDCCF";                                     // the stylised tube
const GOLD = "#FFC53D", GOLDD = "#D9931A", GOLDL = "#FFE79A";
const BALL = "#4FA8FF", BALLD = "#2C76C9";                                                   // modelling balloon
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const RULER = "#F6D36B", RULERD = "#C99A2A";
const GREEN = "#3FD17A", GREEND = "#239A55";
const SIL = "#34407A", SILD = "#283466";
const CREAMD = "#E9D9B8";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.1], ["c03", 2.1], ["c04", 2.7], ["c05", 2.4], ["c06", 2.0], ["c07", 2.1], ["c08", 2.4], ["c09", 2.7],
  ["c10", 2.1], ["c11", 2.4], ["c12", 2.1], ["c13", 2.7], ["c14", 2.7], ["c15", 2.6], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, wombat: C.c02, ecken: C.c03, zaehler: C.c04, lineal: C.c05, wie: C.c06, darm: C.c07, ballon: C.c08, ungleich: C.c09,
  formen: C.c10, revier: C.c11, rollen: C.c12, preis: C.c13, forschung: C.c14, physik: C.c15, frage: [C.c16[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];
// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
const circ = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)} Z`;
const ell = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const inner = (svg) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
const nest = (x, y, w, h, vw, vh, svg) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" overflow="visible">${inner(svg)}</svg>`;
const pp = (a, r, c = 200) => [f1(c + r * Math.cos((a * Math.PI) / 180)), f1(c + r * Math.sin((a * Math.PI) / 180))];

// ---------- fonts and plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const LBL = (size, col = K, ff = "'Lilita One'") => `font-family:${ff};font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
// a dot or a comma between digits (and a dot after a number) is its own element with a small fixed gap
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)([.,])(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">$2</span>$3`)
  .replace(/(\d)\.(?!\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 0 0 ${g}em;">.</span>`);
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "", ff) => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col, ff)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or sign, badge, prop) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// a plate leaves before the next caption's first word (that starts 0.1 s before the cut): gone at d - 0.27, the scene stays (no empty frame)
const plateOut = (sel, d) => `      tl.to("${sel}", { scale: 0.6, opacity: 0, duration: 0.08, ease: "power2.in" }, ${f2(d - 0.35)});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };
const SPARKS = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");

const EXD = 0.1; // exit: a short shrink over the last 3 frames (no dimming), gone exactly at the cut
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
      tl.to("#${id}-out", { keyframes: { scale: [1, 0.95, 0.88] }, duration: ${EXD}, ease: "none" }, ${f2(dur - EXD)});` : ""}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
  fs.writeFileSync(path.join(OUT, "compositions", `${id}.html`), html);
  return { id, title, start, dur };
}

// ================= own drawings (Folge 33) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// consecutive fromTo segments along a list of states (no keyframe tweens: cold seeks stay exact)
const seq = (sel, P, t0, d, ease = "none") => { const n = P.length - 1, sd = d / n; let o = "";
  const js = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${js(P[k])}, { ...${js(P[k + 1])}, duration: ${f2(sd)}, ease: "${ease}", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };

// --- the wombat (viewBox 420 x 300), side view facing right: a low, squat barrel body, a broad flat almost square head sitting
// right on the body (no neck), NO light muzzle, a big wide dark nose straight on the head, small ears set far back at the sides of the
// head, small button eyes, short stubby legs. <p>-hd head group (sniff tilt), <p>-ns nose, <p>-pw a raised front paw (only when wave) ---
const WOMBAT = (p, wave = false) => SV(420, 300, `<path d="${rr(58, 232, 60, 52, 22)}" fill="${WBD}" stroke="${K}" stroke-width="7"/><path d="${rr(208, 236, 58, 48, 22)}" fill="${WBD}" stroke="${K}" stroke-width="7"/>
<path d="M24 206 C20 138 86 104 180 100 C246 98 292 112 316 140 L318 246 C262 262 132 264 70 256 C38 250 26 232 24 206 Z" fill="${WB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M70 244 C130 256 220 256 290 246" fill="none" stroke="${WBD}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
<path d="M92 136 q12 -10 24 0 M150 122 q12 -10 24 0 M84 182 q12 -10 24 0 M200 150 q12 -10 24 0 M140 190 q12 -10 24 0" fill="none" stroke="${WBD}" stroke-width="5" stroke-linecap="round"/>
<path d="${rr(96, 238, 62, 50, 22)}" fill="${WB}" stroke="${K}" stroke-width="7"/><path d="M110 284 v-9 M126 286 v-10 M142 284 v-9" stroke="${WBL}" stroke-width="4" stroke-linecap="round"/>
${wave ? "" : `<path d="${rr(252, 240, 62, 48, 22)}" fill="${WB}" stroke="${K}" stroke-width="7"/><path d="M266 284 v-9 M282 286 v-10 M298 284 v-9" stroke="${WBL}" stroke-width="4" stroke-linecap="round"/>`}
<g id="${p}-hd">
<path d="M262 124 Q262 98 280 100 Q292 104 290 126 Z M288 120 Q290 94 308 98 Q318 104 312 126 Z" fill="${WB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
<path d="M248 150 C248 124 270 112 318 112 C364 112 396 120 404 150 L406 206 C404 236 380 248 336 248 C284 248 252 238 248 214 Z" fill="${WB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M300 136 q10 -8 20 0" fill="none" stroke="${WBD}" stroke-width="5" stroke-linecap="round"/>
<path d="${circ(346, 156, 8)}" fill="#1A1410"/><path d="${circ(349, 153, 2.8)}" fill="#fff"/>
<path d="${ell(352, 196, 13, 8)}" fill="#F08A8A" opacity=".5"/>
<g id="${p}-ns"><path d="M372 150 C372 136 384 130 400 130 C414 130 420 140 420 156 L420 176 C420 190 412 196 398 196 C382 196 372 188 372 176 Z" fill="${NOSE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
<path d="M384 146 Q394 138 408 142" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><path d="${ell(402, 182, 6, 4)}" fill="#120C08"/></g>
<path d="M378 214 q10 8 22 0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
</g>
${wave ? `<g id="${p}-pw"><path d="${rr(280, 226, 124, 42, 21)}" fill="${WB}" stroke="${K}" stroke-width="7"/><path d="M390 236 h-11 M394 247 h-13 M390 258 h-11" stroke="${WBL}" stroke-width="4" stroke-linecap="round"/></g>` : ""}`);

// --- a clean cartoon cube (viewBox 100 x 100): soft rounded outline, three brown faces, a highlight, a few tiny specks. No pips. ---
const CUBE = () => SV(100, 100, `<path d="M10 34 L34 11 H90 V70 L67 93 H10 Z" fill="${PO_F}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>
<path d="M10 34 L34 11 H90 L67 34 Z" fill="${PO_T}" stroke="${PO_T}" stroke-width="4" stroke-linejoin="round"/>
<path d="M67 34 L90 11 V70 L67 93 Z" fill="${PO_R}" stroke="${PO_R}" stroke-width="4" stroke-linejoin="round"/>
<path d="M10 34 H67 L90 11 M67 34 V93" fill="none" stroke="${PO_E}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M22 29 L36 17 H54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>
<path d="${circ(26, 56, 2.6)} ${circ(48, 72, 2.4)} ${circ(40, 48, 2)} ${circ(78, 50, 2.2)}" fill="${PO_E}" opacity=".55"/>`);
// --- a soft round lump (viewBox 100 x 100), the same brown, before it is shaped ---
const BLOB = () => SV(100, 100, `<path d="M14 58 C10 30 34 14 54 16 C80 18 92 38 88 60 C84 82 66 88 48 88 C28 88 16 78 14 58 Z" fill="${PO_F}" stroke="${K}" stroke-width="7"/>
<path d="M28 40 Q38 28 54 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/><path d="${circ(40, 62, 2.4)} ${circ(64, 70, 2.2)}" fill="${PO_E}" opacity=".55"/>`);
// --- a brown ball (viewBox 100 x 100), the same material, with specks so its rolling is visible ---
const BALLB = () => SV(100, 100, `<path d="${circ(50, 50, 42)}" fill="${PO_F}" stroke="${K}" stroke-width="7"/><path d="M26 34 Q36 20 52 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>
<path d="${circ(40, 60, 4)} ${circ(64, 40, 3.5)} ${circ(62, 70, 3.5)} ${circ(30, 44, 2.6)}" fill="${PO_E}" opacity=".7"/>`);
// --- a big question mark (viewBox 100 x 140) ---
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
// --- a stone (viewBox 420 x 220) with a fairly flat top (y ~ 46-58 between x 120 and 360) ---
const STONEG = () => SV(420, 220, `<path d="M18 206 C6 150 40 70 120 56 C200 44 300 42 360 68 C412 92 416 168 402 206 Z" fill="${STONE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M60 120 C80 84 120 70 170 66" fill="none" stroke="${STONEL}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
<path d="M260 190 C320 186 370 170 390 140" fill="none" stroke="${STONED}" stroke-width="12" stroke-linecap="round"/>
<path d="M300 92 l-18 24 l12 18 M150 150 l22 14" fill="none" stroke="${STONED}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
// --- a ruler (viewBox 620 x 120): 0-6 cm, 1 cm = 90 units from x 30; mm ticks; no digits ---
const RULERG = () => { let tk = ""; for (let i = 0; i <= 60; i++) { const x = 30 + i * 9, h = i % 10 === 0 ? 44 : i % 5 === 0 ? 30 : 18; tk += `M${x} 26 V${26 + h} `; }
  return SV(620, 120, `<path d="${rr(4, 20, 612, 92, 12)}" fill="${RULER}" stroke="${K}" stroke-width="7"/><path d="M14 100 H606" stroke="${RULERD}" stroke-width="6" opacity=".6"/>
<path d="${tk}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`); };
// --- a double arrow (viewBox 240 x 60) for the 2 cm bracket ---
const DARR = (w) => SV(w, 60, `${outl(`M18 30 H${w - 18} M40 10 L18 30 L40 50 M${w - 40} 10 L${w - 18} 30 L${w - 40} 50`, YEL, 10, 10)}`);
// --- a magnifier (viewBox 220 x 220) ---
const MAG = () => SV(220, 220, `${outl("M150 150 L204 204", WOODD, 24, 10)}<path d="${circ(92, 92, 70)}" fill="#BFE6FF" fill-opacity=".35" stroke="${K}" stroke-width="22"/><path d="${circ(92, 92, 70)}" fill="none" stroke="#C9D3E6" stroke-width="11"/>
<path d="M54 74 Q66 46 96 40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`);
// --- the S-shaped stylised tube (viewBox 860 x 580): a soft peach hose with rings and a highlight (no organ, nothing anatomical) ---
const SPATH = "M70 110 C330 110 300 290 430 290 C560 290 530 470 790 470";
const STUBE = () => SV(860, 580, `<path d="${SPATH}" fill="none" stroke="${K}" stroke-width="134"/><path d="${SPATH}" fill="none" stroke="${TB}" stroke-width="118"/>
<path d="${SPATH}" fill="none" stroke="${TBD}" stroke-width="118" stroke-dasharray="9 36" stroke-dashoffset="-20" opacity=".9"/>
<path d="${ell(70, 110, 20, 60)}" fill="${TBD}" stroke="${K}" stroke-width="7"/><path d="${ell(70, 110, 9, 36)}" fill="#5A2E22"/>
<path d="${ell(790, 470, 20, 60)}" fill="${TB}" stroke="${K}" stroke-width="7"/><path d="${ell(790, 470, 9, 36)}" fill="#5A2E22"/>
<path d="M70 82 C320 82 292 262 430 262 C566 262 540 442 790 442" fill="none" stroke="${TBL}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`);
// --- a hand pump (viewBox 160 x 360): red cylinder; the handle <p>-ph moves down and up ---
const PUMP = (p) => SV(160, 360, `<g id="${p}-ph"><path d="${rr(70, 26, 20, 110, 6)}" fill="#B9C2D2" stroke="${K}" stroke-width="6"/><path d="${rr(16, 8, 128, 28, 13)}" fill="#E04848" stroke="${K}" stroke-width="7"/></g>
<path d="${rr(40, 112, 80, 196, 18)}" fill="#E04848" stroke="${K}" stroke-width="8"/><path d="M58 136 V280" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"/>
<path d="${rr(12, 296, 136, 40, 14)}" fill="#A83030" stroke="${K}" stroke-width="7"/>`);
// --- the long modelling balloon (viewBox 640 x 120), knot at the left ---
const BALLOON = () => SV(640, 120, `<path d="M34 60 L8 40 L8 80 Z" fill="${BALLD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(30, 12, 600, 96, 48)}" fill="${BALL}" stroke="${K}" stroke-width="7"/>
<path d="M86 38 H560" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".5"/>`);
// --- a straight piece of the tube (viewBox 700 x 200): back (darker inside) and a translucent front with rings ---
const TUBEB = () => SV(700, 200, `<path d="${rr(6, 6, 688, 188, 90)}" fill="${TB}"/><path d="M30 150 H670" stroke="${TBD}" stroke-width="30" stroke-linecap="round" opacity=".35"/>`);
const TUBEF = () => SV(700, 200, `<path d="${rr(6, 6, 688, 188, 90)}" fill="none" stroke="#fff" stroke-width="20"/><path d="${rr(6, 6, 688, 188, 90)}" fill="none" stroke="${K}" stroke-width="10"/>
<path d="${Array.from({ length: 14 }, (_, i) => `M${f1(70 + i * 43)} 9 V191`).join(" ")}" stroke="${TBD}" stroke-width="6" opacity=".45"/><path d="M80 34 H620" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".45"/>`);
// --- one zone of the tube wall (viewBox 140 x 180): stiff (dark, ribbed) or soft (light); end pieces rounded ---
const ZONE = (stiff, end = "", alpha = 1) => { const col = stiff ? TBD : TBL;
  const body = end === "L" ? `M70 6 H140 V174 H70 A84 84 0 0 1 70 6 Z` : end === "R" ? `M0 6 H70 A84 84 0 0 1 70 174 H0 Z` : `M0 6 H140 V174 H0 Z`;
  const wall = end === "L" ? `M140 6 H70 A84 84 0 0 0 70 174 H140` : end === "R" ? `M0 6 H70 A84 84 0 0 1 70 174 H0` : `M0 6 H140 M0 174 H140`;
  return SV(140, 180, `<path d="${body}" fill="${col}" fill-opacity="${alpha}"/>${stiff ? `<path d="M30 20 V160 M70 20 V160 M110 20 V160" stroke="${PO_E}" stroke-width="6" stroke-linecap="round" opacity=".35"/>` : `<path d="M24 40 H116" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`}
<path d="${wall}" fill="none" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`); };
// --- an up/down stretch arrow (viewBox 60 x 90) ---
const VARR = () => SV(60, 90, outl("M30 12 V78 M12 30 L30 12 L48 30 M12 60 L30 78 L48 60", YEL, 9, 9));
// --- a generic trophy (viewBox 400 x 500): gold cup with two handles, stem, wooden base. Emblem: a star, or a laughing face. No logo ---
const TROPHY = (p, face = false) => SV(400, 500, `${outl("M92 108 C14 108 18 236 124 238", GOLDD, 20, 12)}${outl("M308 108 C386 108 382 236 276 238", GOLDD, 20, 12)}
<path d="M80 68 H320 C320 214 280 282 200 292 C120 282 80 214 80 68 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M114 96 C114 178 134 230 168 262" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".45"/>
<path d="${rr(64, 48, 272, 38, 15)}" fill="${GOLDL}" stroke="${K}" stroke-width="7"/>
<path d="M178 288 H222 L234 352 H166 Z" fill="${GOLDD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
<path d="${rr(146, 340, 108, 30, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/>
<path d="${rr(92, 368, 216, 110, 16)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="M112 392 H288" stroke="${WOODL}" stroke-width="7" stroke-linecap="round" opacity=".5"/>
${face ? `<g id="${p}-fc"><path d="M144 150 Q162 124 180 150 M220 150 Q238 124 256 150" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
<path d="M146 178 Q200 262 254 178 Z" fill="#3A0A0A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${ell(200, 222, 24, 12)}" fill="#FF5A6E"/>
<path d="${ell(132, 180, 15, 9)} ${ell(268, 180, 15, 9)}" fill="#FF7A5A" opacity=".6"/></g>`
    : `<path d="${star(200, 166, 54, 24)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="7" stroke-linejoin="round"/>`}`);
// --- short laugh lines (viewBox 90 x 120) ---
const LAUGH = () => SV(90, 120, `${outl("M14 26 L60 10", YEL, 9, 8)}${outl("M10 60 H70", YEL, 9, 8)}${outl("M14 94 L60 110", YEL, 9, 8)}`);
// --- a podium block (viewBox 360 x 220) with a star ---
const PODIUM = () => SV(360, 220, `<path d="${rr(10, 20, 340, 192, 16)}" fill="#3E4F86" stroke="${K}" stroke-width="8"/><path d="M18 62 H342" stroke="#5A6CA8" stroke-width="12"/>
<path d="${star(180, 132, 50, 22)}" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
// --- animal silhouettes (flat navy with an outline and a small eye): koala (260 x 300), platypus (340 x 180), kangaroo (300 x 380) ---
const KOALA = () => SV(260, 300, `<path d="${ell(130, 236, 92, 62)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/>
<path d="${circ(48, 72, 44)} ${circ(212, 72, 44)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/><path d="${circ(48, 74, 22)} ${circ(212, 74, 22)}" fill="${SILD}"/>
<path d="${ell(130, 118, 92, 80)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/><path d="${ell(130, 132, 22, 30)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
<path d="${circ(96, 104, 8)} ${circ(164, 104, 8)}" fill="#fff"/>`);
const PLATY = () => SV(340, 180, `<path d="${rr(6, 96, 86, 44, 20)}" fill="${SILD}" stroke="${K}" stroke-width="4.5"/>
<path d="${ell(170, 110, 108, 56)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/>
<path d="${rr(250, 88, 84, 40, 20)}" fill="${SILD}" stroke="${K}" stroke-width="4.5"/><path d="${rr(110, 150, 40, 22, 10)} ${rr(200, 150, 40, 22, 10)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
<path d="${circ(236, 92, 7)}" fill="#fff"/>`);
const ROO = () => SV(300, 380, `${outl("M110 330 C60 352 26 362 8 362", SIL, 26, 9)}
<path d="M120 360 C70 356 60 300 72 250 C84 196 118 168 150 160 C146 120 156 86 186 66 L176 18 L204 52 L216 14 L226 60 C258 70 272 92 258 106 C242 118 218 112 206 120 C206 160 222 196 222 246 C222 300 206 330 248 354 Z" fill="${SIL}" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M232 356 H274" stroke="${K}" stroke-width="19" stroke-linecap="round"/><path d="M232 356 H274" stroke="${SILD}" stroke-width="10" stroke-linecap="round"/>
<path d="${circ(222, 84, 7)}" fill="#fff"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the wombat big, a big yellow "?", three small cubes in front =================
const HC = [[140, 1296, 150, -8], [318, 1318, 128, 6], [462, 1290, 150, 0]];
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-wb`, cls, 110, 810, 690, 493, WOMBAT(p + "-wb"), "50% 100%")}
${box(`${p}-qm`, cls, 806, 750, 150, 210, QM(), "50% 100%")}
${HC.map(([l, t, w], i) => box(`${p}-c${i}`, cls, l, t, w, w, CUBE(), "50% 100%")).join("\n")}
${SPARKS(p, [[136, 1000], [720, 1300]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-wb", { rotation: 0, scaleY: 1, y: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });
${HC.map(([, , , r], i) => `      gsap.set("#${p}-c${i}", { rotation: ${r}, y: 0, scaleY: 1 });`).join("\n")}`;
const hookAnim = (p, d) => `${loopKF(`#${p}-wb`, "{ scaleY: [1, 1.025, 1] }", 0, d, 1.25)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.25)}
${HC.map((_, i) => loopKF(`#${p}-c${i}`, "{ y: [0, -22, 0, 0], scaleY: [1, 1.04, 1, 1] }", f2(0.15 + i * 0.2), f2(d - 0.15 - i * 0.2), 0.8)).join("\n")}
${twinkle(p, 2, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosser Wombat, gelbes Fragezeichen, drei kleine braune Wuerfel davor", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= WOMBAT: the wombat waves with its front paw in front of the bush (c02) =================
{
  const p = "wombat";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wombat winkt mit der Vorderpfote", s, d, "",
    `${box("wombat-wb", "wombat-stk", 160, 860, 690, 493, WOMBAT("wombat-wb", true), "50% 100%")}
${box("wombat-hl", "wombat-stk", 850, 1040, 90, 120, LAUGH(), "50% 50%")}
${SPARKS(p, [[150, 900], [900, 1180]], 56)}`,
    `${pop("#wombat-wb", 0, 0.85, 0.3, 0, 30)}
      gsap.set("#wombat-wb-pw", { svgOrigin: "296 247" }); gsap.set("#wombat-hl", { rotation: -10, opacity: 0 }); gsap.set("#wombat-wb-pw", { rotation: -10 });
${loopKF("#wombat-wb-pw", "{ rotation: [-10, -38, -6, -38, -10] }", 0.25, f2(d - 0.4), 0.9)}
      tl.fromTo("#wombat-hl", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#wombat-hl", "{ scale: [1, 0.8, 1] }", 0.5, f2(d - 0.75), 0.45)}
      gsap.set("#wombat-wb-hd", { svgOrigin: "320 220" });
${loopKF("#wombat-wb-hd", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.45), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ECKEN: a cube drops and plops, its corners flash; the wombat sniffs towards Klotz (c03) =================
{
  const p = "ecken";
  const [s, d] = S(p);
  const CX = 150, CY = 990, CW = 300;
  const corners = [[CX + 0.10 * CW, CY + 0.34 * CW], [CX + 0.34 * CW, CY + 0.11 * CW], [CX + 0.90 * CW, CY + 0.11 * CW], [CX + 0.90 * CW, CY + 0.70 * CW], [CX + 0.10 * CW, CY + 0.93 * CW], [CX + 0.67 * CW, CY + 0.93 * CW]];
  scenes.push(scene(p, "Ein Wuerfel plumpst, seine Ecken blinken; der Wombat schnuppert Richtung Klotz", s, d, "",
    `${box("ecken-wb", "ecken-stk", 500, 1060, 420, 300, WOMBAT("ecken-wb"), "50% 100%")}
${box("ecken-sn", "ecken-stk", 896, 1250, 70, 96, SV(70, 96, outl("M14 10 Q40 22 24 40 M30 50 Q56 62 40 82", "#fff", 6, 8)))}
${box("ecken-cb", "ecken-stk", CX, CY, CW, CW, CUBE(), "50% 100%")}
${SPARKS(p, corners, 60)}`,
    `      gsap.set("#ecken-wb", { rotation: 7 }); gsap.set("#ecken-wb-hd", { svgOrigin: "318 170" });
${pop("#ecken-wb", 0, 0.85, 0.25)}
      // the cube drops from above into its place and plops (squash), then sits
      tl.fromTo("#ecken-cb", { y: -260, opacity: 0, scaleY: 1, scaleX: 1 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.in", immediateRender: true }, 0);
      tl.to("#ecken-cb", { keyframes: { scaleY: [1, 0.78, 1.08, 1], scaleX: [1, 1.16, 0.96, 1] }, duration: 0.34, ease: "none" }, 0.28);
${corners.map((_, i) => `      tl.fromTo("#ecken-s${i}", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1.2, duration: 0.14, ease: "power3.out", immediateRender: true }, ${f2(0.62 + (i % 3) * 0.12)});`).join("\n")}
${twinkle(p, corners.length, 0.8, f2(d - 0.95))}
      // the wombat sniffs: nose wiggles, head dips towards Klotz, sniff marks pulse
${loopKF("#ecken-wb-ns", "{ y: [0, -5, 0, -4, 0], x: [0, 3, 0, 2, 0] }", 0.3, f2(d - 0.4), 0.5)}
${loopKF("#ecken-wb-hd", "{ rotation: [0, 6, 0] }", 0.3, f2(d - 0.4), 0.9)}
      tl.fromTo("#ecken-sn", { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.45);
${loopKF("#ecken-sn", "{ x: [0, 10, 0], opacity: [1, 0.35, 1] }", 0.6, f2(d - 0.75), 0.5)}
${loopKF("#ecken-cb", "{ rotation: [0, -2, 0, 2, 0] }", 0.7, f2(d - 0.8), 0.9)}`));
}

// ================= ZAEHLER: a counter plate rattles 1 -> 100, cube rows fill (c04) =================
{
  const p = "zaehler";
  const [s, d] = S(p);
  const N = 18, CS = 108;
  const pos = Array.from({ length: N }, (_, i) => [150 + (i % 6) * 135, 900 + Math.floor(i / 6) * 135]);
  scenes.push(scene(p, "Zaehler-Schild rattert 1 bis 100, Wuerfel-Reihen fuellen sich", s, d, "",
    `${plate("zaehler-pl", 360, 640, 360, 200, "1", 150, `background:#fff;`, K)}
${pos.map(([l, t], i) => box(`zaehler-c${i}`, "zaehler-stk", l, t, CS, CS, CUBE(), "50% 100%")).join("\n")}`,
    `${pop("#zaehler-pl", 0, 0.75, 0.25)}
      { const o = { v: 1 }; const el = document.querySelector("#zaehler-pl-t");
        tl.fromTo(o, { v: 1 }, { v: 100, duration: 1.5, ease: "power1.in", immediateRender: true, onUpdate: () => { el.textContent = String(Math.round(o.v)); } }, 0.2); }
${pos.map((_, i) => i < 6 ? pop(`#zaehler-c${i}`, f2(i * 0.03), 0.6, 0.25) : `      tl.fromTo("#zaehler-c${i}", { opacity: 0, scale: 0.3, y: -40 }, { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.3 + 1.35 * Math.pow((i - 6) / (N - 7), 0.7))});`).join("\n")}
      tl.to("#zaehler-pl", { keyframes: { scale: [1, 1.12, 1], rotation: [0, -3, 0] }, duration: 0.3, ease: "none" }, 1.72);
${pos.map((_, i) => loopKF(`#zaehler-c${i}`, "{ y: [0, -8, 0] }", f2(1.9 + (i % 6) * 0.03), f2(d - 2.0 - (i % 6) * 0.03), 0.4)).join("\n")}
${plateOut("#zaehler-pl", d)}`));
}

// ================= LINEAL: a ruler, a cube sits on it at 0-2 cm, a yellow double arrow over the cube (c05) =================
{
  const p = "lineal";
  const [s, d] = S(p);
  const RL = 130, RT = 1250, RW = 820, RH = f1(RW * 120 / 620), CM = RW * 90 / 620;
  const CB = 400, CBT = f1(RT + RH * 20 / 120 - CB * 0.93);
  const AX = f1(RL + 30 * RW / 620), AW = f1(2 * CM);
  scenes.push(scene(p, "Lineal, Wuerfel liegt bei 0 bis 2 cm, gelber Doppelpfeil", s, d, "",
    `${box("lineal-rl", "lineal-stk", RL, RT, RW, RH, RULERG(), "50% 50%")}
${box("lineal-bd", "", AX, f1(RT + RH * 20 / 120 + 4), AW, f1(RH * 0.6), SV(100, 100, `<path d="M0 0 H100 V100 H0 Z" fill="${YEL}" opacity=".45"/>`, ` preserveAspectRatio="none"`), "0% 50%")}
${box("lineal-cb", "lineal-stk", RL, CBT, CB, CB, CUBE(), "50% 100%")}
${box("lineal-ar", "lineal-stk", AX, f1(CBT - 20), AW, 60, DARR(AW), "50% 50%")}
${SPARKS(p, [[f1(AX + AW + 330), f1(CBT + 120)]], 60)}`,
    `${pop("#lineal-rl", 0, 0.85, 0.25)}
${pop("#lineal-cb", 0.05, 0.8, 0.3, 0, 30)}
      tl.fromTo("#lineal-bd", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.35);
      tl.fromTo("#lineal-ar", { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.45);
${loopKF("#lineal-ar", "{ scaleX: [1, 1.05, 1] }", 0.8, f2(d - 0.95), 0.55)}
${loopKF("#lineal-cb", "{ scaleY: [1, 1.03, 1] }", 0.4, f2(d - 0.5), 0.7)}
      tl.fromTo("#lineal-s0", { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.7);
${twinkle(p, 1, 0.7, f2(d - 0.85))}`));
}

// ================= WIE: a cube in the middle, three question marks circle around it (c06) =================
{
  const p = "wie";
  const [s, d] = S(p);
  const CX = 540, CY = 1110, RX = 330, RY = 220, QW = 100, QH = 140, NS = 16;
  const orbit = (i) => Array.from({ length: NS + 1 }, (_, k) => { const a = ((i * 120 + (k * 150) / NS) * Math.PI) / 180;
    return { x: f1(CX + RX * Math.cos(a) - QW / 2), y: f1(CY + RY * Math.sin(a) * 0.9 - QH / 2), rotation: f1(Math.sin(a * 2) * 12) }; });
  scenes.push(scene(p, "Wuerfel in der Mitte, drei Fragezeichen kreisen", s, d, "",
    `${box("wie-cb", "wie-stk", CX - 150, CY - 150, 300, 300, CUBE(), "50% 50%")}
${[0, 1, 2].map((i) => box(`wie-q${i}`, "wie-stk", 0, 0, QW, QH, QM(i === 1 ? "#fff" : YEL), "50% 50%")).join("\n")}`,
    `${pop("#wie-cb", 0, 0.8, 0.3)}
${loopKF("#wie-cb", "{ rotation: [0, -8, 0, 8, 0] }", 0.3, f2(d - 0.4), 1.0)}
${[0, 1, 2].map((i) => { const P = orbit(i); return `      gsap.set("#wie-q${i}", ${JSON.stringify(P[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#wie-q${i}", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(i * 0.06)});
${seq(`#wie-q${i}`, P, 0, f2(d - 0.1))}`; }).join("\n")}`));
}

// ================= DARM: the S-shaped stylised tube, a magnifier glides along it (c07) =================
{
  const p = "darm";
  const [s, d] = S(p);
  const TL = 110, TT = 820;
  const along = [[70, 110], [250, 140], [360, 250], [470, 310], [580, 420], [700, 470]].map(([x, y]) => ({ x: f1(TL + x - 92), y: f1(TT + y - 92) }));
  scenes.push(scene(p, "Stilisierte Roehre (S-Form), Lupe gleitet entlang", s, d, "",
    `${box("darm-tb", "darm-stk", TL, TT, 860, 580, STUBE(), "50% 50%")}
${box("darm-mg", "darm-stk", 0, 0, 220, 220, MAG(), "42% 42%")}`,
    `${pop("#darm-tb", 0, 0.85, 0.3)}
      gsap.set("#darm-mg", ${JSON.stringify(along[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#darm-mg", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.1);
${seq("#darm-mg", along, 0.3, f2(d - 0.5), "sine.inOut")}
${loopKF("#darm-tb", "{ scaleY: [1, 1.02, 1] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= BALLON: a hand pump inflates a long modelling balloon inside the straight tube (c08) =================
{
  const p = "ballon";
  const [s, d] = S(p);
  const TL = 260, TT = 1000;
  const PS = [0.25, 0.6, 0.95, 1.3];
  scenes.push(scene(p, "Handpumpe blaest einen langen Modellier-Luftballon in der Roehre auf", s, d, "",
    `${box("ballon-hs", "ballon-stk", 150, 1100, 140, 140, SV(140, 140, outl("M40 130 C40 60 80 40 130 40", "#5A6378", 16, 10)))}
${box("ballon-pm", "ballon-stk", 104, 1060, 150, 338, PUMP("ballon-pm"), "50% 100%")}
${box("ballon-tb", "", TL, TT, 700, 200, TUBEB(), "50% 50%")}
${box("ballon-bl", "", TL + 10, TT + 40, 600, 120, BALLOON(), "0% 50%")}
${box("ballon-tf", "", TL, TT, 700, 200, TUBEF(), "50% 50%")}`,
    `${pop("#ballon-tf", 0, 0.88, 0.25)}${pop("#ballon-tb", 0, 0.88, 0.25)}
${pop("#ballon-pm", 0.04, 0.85, 0.25, 0, 20)}
      gsap.set("#ballon-pm-ph", { y: 0 });
      tl.fromTo("#ballon-bl", { scaleX: 0.1, scaleY: 0.45 }, { scaleX: 0.1, scaleY: 0.45, duration: 0.01, immediateRender: true }, 0);
${PS.map((t0, k) => `      tl.to("#ballon-pm-ph", { y: 90, duration: 0.16, ease: "power2.in" }, ${t0});
      tl.to("#ballon-pm-ph", { y: 0, duration: 0.16, ease: "power2.out" }, ${f2(t0 + 0.18)});
      tl.to("#ballon-bl", { scaleX: ${f2(0.1 + 0.9 * (k + 1) / PS.length)}, scaleY: ${f2(0.45 + 0.55 * (k + 1) / PS.length)}, duration: 0.2, ease: "power2.out" }, ${f2(t0 + 0.1)});`).join("\n")}
      // full: the tube walls stretch a little
      tl.to(["#ballon-tf", "#ballon-tb"], { keyframes: { scaleY: [1, 1.1, 1.05] }, duration: 0.3, ease: "none" }, 1.55);
${loopKF("#ballon-bl", "{ y: [0, -4, 0] }", 1.6, f2(d - 1.7), 0.3)}`));
}

// ================= UNGLEICH: the tube in zones: stiff (dark) zones stay, soft (light) zones bulge out (c09) =================
const zones = (p, n, L, T, alpha = 1, cls = `${p}-stk`) => Array.from({ length: n }, (_, i) => box(`${p}-z${i}`, cls, L + i * 140, T, 140, 180, ZONE(i % 2 === 1, i === 0 ? "L" : i === n - 1 ? "R" : "", alpha), "50% 50%")).join("\n");
{
  const p = "ungleich";
  const [s, d] = S(p);
  const L = 120, TT = 970, n = 6;
  const soft = [0, 2, 4];
  scenes.push(scene(p, "Roehre in Zonen: steife (dunkel) bleiben, weiche (hell) dehnen sich", s, d, "",
    `${zones(p, n, L, TT)}
${soft.map((i) => box(`ungleich-a${i}`, "ungleich-stk", L + i * 140 + 40, TT - 120, 60, 90, VARR(), "50% 50%") + "\n" + box(`ungleich-b${i}`, "ungleich-stk", L + i * 140 + 40, TT + 210, 60, 90, VARR(), "50% 50%")).join("\n")}`,
    `${Array.from({ length: n }, (_, i) => pop(`#ungleich-z${i}`, f2(i * 0.03), 0.85, 0.22)).join("\n")}
${soft.map((i, k) => `      tl.fromTo(["#ungleich-a${i}", "#ungleich-b${i}"], { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.45 + k * 0.1)});
${loopKF(`#ungleich-z${i}`, "{ scaleY: [1, 1.32, 1] }", f2(0.35 + k * 0.1), f2(d - 0.55 - k * 0.1), 0.8)}
${loopKF(`#ungleich-a${i}`, "{ y: [0, -24, 0] }", f2(0.65 + k * 0.1), f2(d - 0.85 - k * 0.1), 0.8)}
${loopKF(`#ungleich-b${i}`, "{ y: [0, 24, 0] }", f2(0.65 + k * 0.1), f2(d - 0.85 - k * 0.1), 0.8)}`).join("\n")}
${[1, 3, 5].map((i) => loopKF(`#ungleich-z${i}`, "{ scaleY: [1, 1.02, 1] }", 0.35, f2(d - 0.45), 0.4)).join("\n")}`));
}

// ================= FORMEN: a soft lump travels through the zoned tube and comes out as a cube; it drops and sits (c10) =================
{
  const p = "formen";
  const [s, d] = S(p);
  const L = 120, TT = 940, n = 5, B = 130, cy = TT + 90 - B / 2;
  const P = [0, 0.25, 0.5, 0.75, 1].map((k) => ({ x: f1(L + 30 + k * 560), y: f1(cy) }));
  scenes.push(scene(p, "Weicher Klumpen wandert durch die Roehre und kommt als Wuerfel heraus", s, d, "",
    `${zones(p, n, L, TT)}
${box("formen-bl", "formen-stk", 0, 0, B, B, BLOB(), "50% 50%")}
${box("formen-cb", "formen-stk", 0, 0, B, B, CUBE(), "50% 100%")}
${SPARKS(p, [[840, 1220], [930, 1320]], 56)}`,
    `${Array.from({ length: n }, (_, i) => pop(`#formen-z${i}`, f2(i * 0.03), 0.85, 0.22)).join("\n")}
      gsap.set(["#formen-bl", "#formen-cb"], ${JSON.stringify(P[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#formen-bl", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#formen-cb", { opacity: 0 }, { opacity: 0, duration: 0.01, immediateRender: true }, 0);
${seq("#formen-bl", P, 0.15, 1.0)}${seq("#formen-cb", P, 0.15, 1.0)}
      // the soft zones squeeze it while it passes; halfway it turns into a cube (cross-fade + a squash)
${loopKF("#formen-bl", "{ scaleY: [1, 0.86, 1], scaleX: [1, 1.1, 1] }", 0.15, 0.5, 0.25)}
      tl.to("#formen-bl", { opacity: 0, duration: 0.18, ease: "none" }, 0.62);
      tl.fromTo("#formen-cb", { opacity: 0, scaleY: 0.86 }, { opacity: 1, scaleY: 1, duration: 0.18, ease: "none", immediateRender: false }, 0.62);
      // out of the open end: it drops onto the ground and plops
      tl.to("#formen-cb", { x: ${L + n * 140 + 10}, duration: 0.42, ease: "none" }, 1.15);
      tl.to("#formen-cb", { y: 1270, rotation: 12, duration: 0.42, ease: "power2.in" }, 1.15);
      tl.to("#formen-cb", { rotation: 0, duration: 0.12, ease: "power2.out" }, 1.57);
      tl.to("#formen-cb", { keyframes: { scaleY: [1, 0.8, 1.06, 1], scaleX: [1, 1.14, 0.97, 1] }, duration: 0.3, ease: "none" }, 1.57);
      tl.fromTo(["#formen-s0", "#formen-s1"], { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 1.6);
${twinkle(p, 2, 1.6, f2(d - 1.7))}
${[0, 2, 4].map((i) => loopKF(`#formen-z${i}`, "{ scaleY: [1, 1.18, 1] }", f2(0.3 + i * 0.05), f2(d - 0.45 - i * 0.05), 0.6)).join("\n")}`));
}

// ================= REVIER: the wombat flips a cube in an arc onto a stone (c11) =================
{
  const p = "revier";
  const [s, d] = S(p);
  const ST = [560, 1170, 400, 210], CS = 110;
  const top = ST[1] + (46 / 220) * ST[3];
  const P = [{ x: 470, y: 1240, rotation: 0 }, { x: 560, y: 1060, rotation: 40 }, { x: 640, y: 1010, rotation: 70 }, { x: 700, y: f1(top - CS + 4), rotation: 90 }];
  scenes.push(scene(p, "Wombat setzt einen Wuerfel auf einen Stein", s, d, "",
    `${box("revier-st", "revier-stk", ST[0], ST[1], ST[2], ST[3], STONEG(), "50% 100%")}
${box("revier-wb", "revier-stk", 110, 1060, 420, 300, WOMBAT("revier-wb"), "50% 100%")}
${box("revier-cb", "revier-stk", 0, 0, CS, CS, CUBE(), "50% 100%")}
${SPARKS(p, [[690, 1000], [860, 1060]], 56)}`,
    `${pop("#revier-st", 0, 0.85, 0.25)}
${pop("#revier-wb", 0.04, 0.85, 0.25)}
      gsap.set("#revier-cb", ${JSON.stringify(P[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#revier-cb", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out", immediateRender: true }, 0.3);
      gsap.set("#revier-wb-hd", { svgOrigin: "318 200" });
      tl.to("#revier-wb-hd", { keyframes: { rotation: [0, 10, -8, 0] }, duration: 0.5, ease: "none" }, 0.4);
${seq("#revier-cb", P, 0.55, 0.5, "sine.inOut")}      tl.to("#revier-cb", { keyframes: { scaleY: [1, 0.82, 1.05, 1] }, duration: 0.26, ease: "none" }, 1.05);
      tl.fromTo(["#revier-s0", "#revier-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.1);
${twinkle(p, 2, 1.1, f2(d - 1.2))}
${loopKF("#revier-wb", "{ scaleY: [1, 1.03, 1] }", 1.1, f2(d - 1.2), 0.6)}`));
}

// ================= ROLLEN: on the stone a ball rolls off and falls out of the picture, the cube stays (c12) =================
{
  const p = "rollen";
  const [s, d] = S(p);
  const ST = [300, 1120, 500, 262], CS = 120;
  const top = ST[1] + (50 / 220) * ST[3];
  scenes.push(scene(p, "Kugel rollt vom Stein und faellt aus dem Bild, Wuerfel bleibt liegen", s, d, "",
    `${box("rollen-st", "rollen-stk", ST[0], ST[1], ST[2], ST[3], STONEG(), "50% 100%")}
${box("rollen-cb", "rollen-stk", 560, f1(top - CS + 6), CS, CS, CUBE(), "50% 100%")}
${box("rollen-bl", "rollen-stk", 420, f1(top - CS + 8), CS, CS, BALLB(), "50% 50%")}`,
    `${pop("#rollen-st", 0, 0.85, 0.25)}
${pop("#rollen-cb", 0.04, 0.8, 0.25)}
${pop("#rollen-bl", 0.04, 0.8, 0.25)}
      // the ball rolls left over the edge (turning), then drops down out of the picture
      tl.to("#rollen-bl", { x: -150, y: 26, rotation: -150, duration: 0.6, ease: "power1.in" }, 0.35);
      tl.to("#rollen-bl", { x: -230, rotation: -320, duration: 0.6, ease: "none" }, 0.95);
      tl.to("#rollen-bl", { y: 900, duration: 0.6, ease: "power2.in" }, 0.95);
      tl.set("#rollen-bl", { opacity: 0 }, 1.56);
      // the cube just wobbles and stays
      tl.to("#rollen-cb", { keyframes: { rotation: [0, -6, 4, -2, 0] }, duration: 0.5, ease: "none" }, 0.4);
${loopKF("#rollen-cb", "{ scaleY: [1, 1.04, 1] }", 1.0, f2(d - 1.1), 0.5)}`));
}

// ================= PREIS: a generic trophy floats in (c13, badge 2019) =================
{
  const p = "preis";
  const [s, d] = S(p);
  scenes.push(scene(p, "Generischer Pokal schwebt ein", s, d, "",
    `${box("preis-tr", "preis-stk", 350, 880, 380, 475, TROPHY("preis-tr"), "50% 50%")}
${SPARKS(p, [[250, 1000], [830, 940], [820, 1270]], 60)}`,
    `      tl.fromTo("#preis-tr", { y: 160, scale: 0.6, rotation: -8 }, { y: 0, scale: 1, rotation: 0, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
${loopKF("#preis-tr", "{ y: [0, -18, 0], rotation: [0, 2, 0] }", 0.5, f2(d - 0.6), 1.0)}
      tl.fromTo(["#preis-s0", "#preis-s1", "#preis-s2"], { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.1, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= FORSCHUNG: the trophy with a laughing face shakes with laughter (c14) =================
{
  const p = "forschung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pokal mit lachendem Gesicht schuettelt sich vor Lachen", s, d, "",
    `${box("forschung-tr", "forschung-stk", 350, 800, 380, 475, TROPHY("forschung-tr", true), "50% 100%")}
${box("forschung-l0", "forschung-stk", 230, 900, 90, 120, LAUGH(), "50% 50%")}
${box("forschung-l1", "forschung-stk", 760, 900, 90, 120, LAUGH(), "50% 50%")}`,
    `${pop("#forschung-tr", 0, 0.85, 0.3)}
      gsap.set("#forschung-l0", { scaleX: -1 });
      tl.fromTo(["#forschung-l0", "#forschung-l1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.3);
${loopKF("#forschung-tr", "{ rotation: [0, -5, 0, 5, 0], y: [0, -10, 0, -10, 0] }", 0.3, f2(d - 0.4), 0.42)}
${loopKF("#forschung-l1", "{ scale: [1, 0.7, 1] }", 0.35, f2(d - 0.45), 0.42)}
      gsap.set("#forschung-tr-fc", { svgOrigin: "200 180" });
${loopKF("#forschung-tr-fc", "{ scaleY: [1, 0.9, 1] }", 0.3, f2(d - 0.4), 0.21)}`));
}

// ================= PHYSIK: the trophy with the plate "PHYSIK", a cube on a podium (c15, the punchline) =================
{
  const p = "physik";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pokal mit Schild PHYSIK, Wuerfel auf dem Siegerpodest", s, d, "",
    `${box("physik-tr", "physik-stk", 130, 760, 330, 412, TROPHY("physik-tr"), "50% 100%")}
${plate("physik-pl", 100, 1196, 330, 124, "PHYSIK", 80, `background:${CREAM};`, K)}
${box("physik-pd", "physik-stk", 436, 1256, 240, 147, PODIUM(), "50% 100%")}
${box("physik-cb", "physik-stk", 496, 1146, 124, 124, CUBE(), "50% 100%")}
${SPARKS(p, [[560, 960], [880, 1000], [500, 820]], 60)}`,
    `${pop("#physik-tr", 0, 0.85, 0.3, 0, 30)}
${pop("#physik-pd", 0, 0.85, 0.25)}
      tl.fromTo("#physik-cb", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.05);
      tl.to("#physik-cb", { keyframes: { scaleY: [1, 0.8, 1.06, 1], scaleX: [1, 1.12, 0.97, 1] }, duration: 0.3, ease: "none" }, 0.3);
${popWhole("#physik-pl", 0.3, -8, -3)}
      // the punchline hit: a jolt
      tl.to("#physik-out", { keyframes: { x: [0, -14, 12, -8, 5, 0], rotation: [0, -0.8, 0.6, -0.4, 0.2, 0] }, duration: 0.4, ease: "none" }, 0.32);
      tl.fromTo(["#physik-s0", "#physik-s1", "#physik-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}
${loopKF("#physik-pl", "{ rotation: [-3, 2, -3] }", 0.6, f2(d - 1.0), 0.8)}
${loopKF("#physik-cb", "{ y: [0, -14, 0] }", 0.7, f2(d - 0.8), 0.6)}
${loopKF("#physik-tr", "{ rotation: [0, 3, 0, -3, 0] }", 0.7, f2(d - 0.8), 1.0)}
${plateOut("#physik-pl", d)}`));
}

// ================= FRAGE + loop: animal silhouettes with question marks; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-wb`, `#${hp}-qm`, ...HC.map((_, i) => `#${hp}-c${i}`), `#${hp}-s0`, `#${hp}-s1`];
  const AN = [["ko", 110, 1080, 240, 277, KOALA()], ["pl", 380, 1210, 300, 159, PLATY()], ["ro", 700, 1030, 230, 291, ROO()]];
  const QP = [[190, 880], [490, 1010], [770, 830]];
  scenes.push(scene(p, "Tier-Silhouetten (Koala, Schnabeltier, Kaenguru) mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${AN.map(([k, l, t, w, h, svg]) => box(`frage-${k}`, "frage-stk", l, t, w, h, svg, "50% 100%")).join("\n")}
${QP.map(([l, t], i) => box(`frage-q${i}`, "frage-stk", l, t, 80, 112, QM(), "50% 100%")).join("\n")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1", { scale: 1, rotation: 0 });
${AN.map(([k], i) => `      tl.fromTo("#frage-${k}", { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, ${f2(i * 0.06)});
${loopKF(`#frage-${k}`, "{ scaleY: [1, 1.04, 1], y: [0, -10, 0] }", f2(0.35 + i * 0.1), f2(LOOP - 0.8 - i * 0.1), 0.7)}`).join("\n")}
${QP.map((_, i) => `      tl.fromTo("#frage-q${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.3 + i * 0.15)});
${loopKF(`#frage-q${i}`, "{ rotation: [0, -12, 0, 12, 0] }", f2(0.5 + i * 0.15), f2(LOOP - 0.95 - i * 0.15), 0.8)}`).join("\n")}
      // the silhouettes leave in the last 6 frames before the loop (opacity + scale), the hook picture replaces them in the loop frame
      tl.to([${AN.map(([k]) => `"#frage-${k}"`).join(", ")}, ${QP.map((_, i) => `"#frage-q${i}"`).join(", ")}], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.2)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit,
// "Februar 1637", stay together). "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption
// word (not in the 6-word limit), but its words count for the reading time.
// Fixed word gap: ONE source - every word box has GAPW/2 margins (each word is an inline-block, no text spaces between word boxes;
// "~" is a box of exactly GAPW). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// "[X]" inside a word: only X is a yellow keyword (Lilita 140 px), the rest of the word stays body text ("[RADAR]-Geräte.").
const HOOKW = ["#AUSTRALIEN", "/", "Dieses", "Tier", "macht", "/", "*100~WÜRFEL?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Das", "ist", "ein", "/", "*WOMBAT."] },
  { id: "c03", words: ["Sein", "Kot", "hat", "/", "*ECKEN!"] },
  { id: "c04", words: ["Pro", "Nacht", "bis", "zu", "/", "*100", "Stück!"] },
  { id: "c05", words: ["Jeder", "Würfel", "/", "etwa", "*2\u202Fcm", "groß."] },
  { id: "c06", words: ["Aber", "*WIE", "/", "geht", "das?!"] },
  { id: "c07", words: ["Forscher", "prüfen", "/", "den", "*DARM."] },
  { id: "c08", words: ["Sie", "blasen", "darin", "/", "*{112}LUFTBALLONS", "auf!"] },
  { id: "c09", words: ["Die", "Darmwand:", "/", "mal", "steif,", "/", "mal", "*WEICH!"] },
  { id: "c10", words: ["So", "entstehen", "die", "/", "*ECKEN!"] },
  { id: "c11", words: ["Und", "wozu?", "/", "Vermutlich", "als", "/", "[REVIER]-Zeichen."] },
  { id: "c12", words: ["Würfel", "rollen", "/", "kaum", "*WEG!"] },
  { id: "c13", words: ["#2019", "/", "Die", "Forscher", "/", "bekommen", "einen", "/", "*PREIS."] },
  { id: "c14", words: ["Den", "Ig-Nobelpreis", "/", "für", "Forschung", "zum", "/", "*LACHEN."] },
  { id: "c15", words: ["Kategorie:", "/", "!PHYSIK!"], shake: "y" },
  { id: "c16", words: ["Welches", "Tier", "/", "ist", "noch", "/", "*VERRÜCKTER?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const GAPW = 28; // the one fixed word gap (px) between word boxes
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut; the old caption's exit ends 0.07 s before its cut,
// so the frame where the new word starts shows only the fading old one and the next frame only the new one (never both, never empty).
const LEAD = 0.1;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, `<span class="sp" style="display:inline-block;width:${GAPW}px;"></span>`)
    .replace(/\[([^\]]+)\]/g, `<span class="kwi">$1</span>`);
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr"${i ? ` style="margin:0 ${GAPW / 2}px 12px"` : ""}>${esc(w.slice(1))}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    let txt = k ? w.slice(1) : w, size = "";
    const m = txt.match(/^\{(\d+)\}(.*)$/);
    if (m) { size = ` style="font-size:${m[1]}px"`; txt = m[2]; }
    if (/\u202Fcm/.test(txt)) size = ` style="text-transform:none"`; // "2 cm": the unit stays lower case
    return `<span id="${c.id}-o${i}" class="${cls}"${size}><span id="${c.id}-w${i}" class="g">${esc(txt)}</span></span>`;
  });
  const inner = spans.join(""); // no text spaces between the word boxes: the margin of .w is the only word gap
  const cs = c.still || c.loop ? c.s : f2(c.s - LEAD), cd = f2(c.e - cs);
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${cs}" data-duration="${cd}" data-track-index="${track}" data-layout-allow-overlap><div id="${c.id}-in" class="ci">${inner}</div></div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") {
      bw += w.slice(1).split(/[ ~]/).length;
      if (!c.still && !c.loop) { const at = c.s; capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${at});\n`; full = Math.max(full, at + KD); } // the date badge comes with the new scene (at the cut), not before
      return;
    }
    wc += w.split("~").length;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s - LEAD + n * STG);
    n++;
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      if (c.shake === "y") capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { y: [0, -14, 8, -4, 0] }, duration: 0.4, ease: "none" }, ${f2(at + 0.28)});\n`;
      full = Math.max(full, at + KD);
    } else {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: ${PD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 26 }, { y: 0, duration: ${PD}, ease: "back.out(1.6)" }, ${at});\n`;
      full = Math.max(full, at + PD);
    }
  });
  if (wc > 6) throw new Error(c.id + " has more than 6 words");
  if (c.loop) { report.push(`${c.id} loop copy of c01, complete @${full.toFixed(2)} (end ${c.e})`); if (full > DUR - 0.1) throw new Error("loop caption not complete before the end"); continue; }
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.07);
  if (!c.hard) capJs += `      tl.to("#${c.id}-in", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 200); // punchline size: the largest type in the film
const BODY = +(process.env.BODY || 88);
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: ${BODY}px; line-height: 1.12; color: #fff; letter-spacing: 0.015em; word-spacing: 0; }
    .w { display: inline-block; margin: 0 ${GAPW / 2}px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .g { display: inline-block; white-space: nowrap; }
    .ci { transform-origin: 50% 30%; } /* exit: the whole caption block fades and scales as one (word gaps scale with the words, no spacing tween) */
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
    .kwi { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; letter-spacing: 0.01em; }
    .yr { display: inline-block; margin: 0 0 22px; padding: 12px 30px 14px; border: 7px solid ${K}; border-radius: 24px; background: ${RED}; vertical-align: middle;
      font-family: 'Lilita One'; font-weight: 400; font-size: 80px; line-height: 1.0; letter-spacing: 0.02em; word-spacing: 0; color: #fff;
      -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; box-shadow: 0 10px 0 rgba(5,8,20,.55); }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: ${PT}px; line-height: 1.0; letter-spacing: 0.01em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 12px 0 #050814; }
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
// ================= background: the Australian bush at night. The upper part (behind the caption block, y 280-1000) is plain night
// sky with only a few very faint stars; a crescent moon and brighter stars only at the very top (y < 260); eucalyptus silhouettes at
// both sides from y 980 down; red earth from y 1470 with pebbles and grass tufts =================
{
  const P = LAST + 1 / 30;
  const RK = mulberry32(3333); let starsTop = "", starsFaint = "", peb = "";
  for (let i = 0; i < 46; i++) { const x = f1(30 + RK() * 1020), y = f1(30 + RK() * 220), r = f1(1.6 + RK() * 2.6); starsTop += circ(x, y, r) + " "; }
  for (let i = 0; i < 40; i++) { const x = f1(RK() * 1080), y = f1(280 + RK() * 700), r = f1(1.2 + RK() * 1.6); starsFaint += circ(x, y, r) + " "; }
  for (let i = 0; i < 70; i++) { const x = f1(RK() * 1080), y = f1(1500 + RK() * 410), rx = f1(4 + RK() * 9); peb += ell(x, y, rx, f1(rx * 0.55)) + " "; }
  // a eucalyptus silhouette: a slim leaning trunk with two branches and drooping leaf clusters
  const tree = (x0, dir, h) => { const tx = (k) => f1(x0 + dir * k);
    const trunk = `M${tx(-22)} 1480 C${tx(-14)} ${1480 - h * 0.4} ${tx(10)} ${1480 - h * 0.7} ${tx(30)} ${1480 - h} L${tx(50)} ${1480 - h + 8} C${tx(30)} ${1480 - h * 0.7} ${tx(18)} ${1480 - h * 0.4} ${tx(24)} 1480 Z`;
    const br = `M${tx(8)} ${f1(1480 - h * 0.55)} C${tx(60)} ${f1(1480 - h * 0.7)} ${tx(110)} ${f1(1480 - h * 0.72)} ${tx(150)} ${f1(1480 - h * 0.78)} M${tx(18)} ${f1(1480 - h * 0.75)} C${tx(-20)} ${f1(1480 - h * 0.85)} ${tx(-40)} ${f1(1480 - h * 0.9)} ${tx(-60)} ${f1(1480 - h * 0.95)}`;
    let lv = ""; const RL = mulberry32(x0 * 7 + 1);
    for (const [cx, cy, n] of [[150, h * 0.78, 9], [-60, h * 0.95, 7], [36, h, 10]]) for (let k = 0; k < n; k++) {
      const lx = x0 + dir * (cx + (RL() - 0.5) * 120), ly = 1480 - cy + (RL() - 0.3) * 80;
      lv += ell(f1(lx), f1(ly), f1(10 + RL() * 8), f1(26 + RL() * 14)) + " "; }
    return `<path d="${trunk}" fill="#0B1228"/><path d="${br}" fill="none" stroke="#0B1228" stroke-width="8" stroke-linecap="round"/><path d="${lv}" fill="#101A36"/>`; };
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1128 0%, #0E1530 40%, #16224A 78%, #2A2140 100%); }
    #bg-dec { position: absolute; left: 0; top: 0; }
    #bg-moon, #bg-tw0, #bg-tw1, #bg-tw2 { position: absolute; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-dec" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="${starsTop}" fill="#FFF6D8" opacity=".75"/>
      <path d="${starsFaint}" fill="#FFF6D8" opacity=".12"/>
      ${tree(60, 1, 560)}
      ${tree(1020, -1, 500)}
      <path d="M0 1478 C180 1462 320 1486 540 1472 C760 1460 900 1484 1080 1470 V1920 H0 Z" fill="#8A3A1F"/>
      <path d="M0 1478 C180 1462 320 1486 540 1472 C760 1460 900 1484 1080 1470" fill="none" stroke="#B5552C" stroke-width="10"/>
      <path d="${peb}" fill="#6A2A14" opacity=".7"/>
      <path d="M0 1478 H1080 V1920 H0 Z" fill="#0E1530" opacity=".25"/>
      <path d="M40 1488 l10 -34 l6 30 l12 -40 l6 42 l14 -30 l4 32 Z M960 1484 l8 -30 l8 26 l12 -36 l6 38 l12 -26 l2 28 Z M470 1478 l6 -22 l6 20 l8 -26 l6 28 Z" fill="#3F5A2C" stroke="#0A0F22" stroke-width="4" stroke-linejoin="round"/>
    </svg>
    <div id="bg-moon" style="left:850px;top:70px;width:150px;height:150px;"><svg viewBox="0 0 150 150" width="100%" height="100%"><path d="M96 14 A62 62 0 1 0 136 110 A50 50 0 1 1 96 14 Z" fill="#FFF1C2" stroke="#0A0F22" stroke-width="6"/><path d="${circ(52, 92, 6)} ${circ(70, 120, 4)}" fill="#E9D59A"/></svg></div>
    <div id="bg-tw0" style="left:140px;top:120px;width:40px;height:40px;">${SPARK("#FFF6D8")}</div>
    <div id="bg-tw1" style="left:520px;top:60px;width:34px;height:34px;">${SPARK("#FFF6D8")}</div>
    <div id="bg-tw2" style="left:690px;top:190px;width:30px;height:30px;">${SPARK("#FFF6D8")}</div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // twinkling stars and a gently swaying moon: whole cycles over the film, so the last frame leads straight back into frame 0
      tl.fromTo("#bg-tw0", { scale: 1, opacity: 1 }, { scale: 0.5, opacity: 0.4, duration: ${(P / 28).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 27 }, 0);
      tl.fromTo("#bg-tw1", { scale: 1, opacity: 1 }, { scale: 0.5, opacity: 0.4, duration: ${(P / 36).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 35 }, 0);
      tl.fromTo("#bg-tw2", { scale: 1, opacity: 1 }, { scale: 0.5, opacity: 0.4, duration: ${(P / 22).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 21 }, 0);
      tl.fromTo("#bg-moon", { rotation: -4 }, { rotation: 4, duration: ${(P / 8).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 7 }, 0);
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= Klotz (rig from Folge 1-32 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // looks at the cube in his left hand (pupils far left)
  lookL:      { eye: 1.08, ps: 0.9, px: -18, py: -4, bL: -16, bR: -10, tL: 0, tR: 0, mx: 0.5, my: 0.5, g: 0, aR: -40, aL: 30 },
  // looks down at himself in shock (pupils down), worried brows
  lookdown:   { eye: 1.14, ps: 0.75, px: 0, py: 22, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 30 },
  // a medal around his neck: proud grin, chin up
  proud:      { eye: 1.04, ps: 1, px: 0, py: -6, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -35, aL: 35 },
};
const setMood = (m, t, dur) => {
  const p = { ...M[m] };
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: 0, opacity: ${p.g ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
` + (ARMLOCK.some(([a, b]) => t >= a && t < b) ? "" : `      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`);
};
const setMoodNow = (m, t) => {
  const p = { ...M[m] };
  return `      tl.set(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye} }, ${t});
      tl.set(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps} }, ${t});
      tl.set(["#k-lidL", "#k-lidR"], { scaleY: 0 }, ${t});
      tl.set("#k-browL", { y: ${p.bL}, rotation: ${p.tL} }, ${t});
      tl.set("#k-browR", { y: ${p.bR}, rotation: ${-p.tR} }, ${t});
      tl.set("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: 0, opacity: ${p.g ? 0 : 1} }, ${t});
      tl.set("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g} }, ${t});
      tl.set("#k-armL", { rotation: ${p.aL} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};
const LOOPK = C.c17[0];
// ---------- Klotz gag (Folge 33): he is a block himself ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const CMP_T = f2(C.c03[0] + 0.3);     // a cube pops into his raised left hand; he compares it with himself
const LOOKD_T = f2(CMP_T + 0.75);     // he looks down at himself in shock and sweats
const DROP_T = f2(CMP_T + 1.4);       // he lets the cube fall out of the picture, the arm goes back
const MED_T = f2(C.c15[0] + 0.36);    // the punchline: a mini medal comes down from above and hangs around him
const MOFF_T = f2(LOOPK - 1.4);       // the medal slips off and falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = [[CMP_T, f2(DROP_T + 0.35)]];
const moods = [
  [C.c02[0], "happy"], [C.c03[0], "surprised"], [f2(CMP_T + 0.3), "lookL"], [LOOKD_T, "lookdown"], [f2(DROP_T + 0.1), "worried"],
  [C.c04[0], "wow"], [C.c05[0], "impressed"], [C.c06[0], "curious"], [C.c07[0], "look"], [C.c08[0], "surprised"], [C.c09[0], "curious"],
  [C.c10[0], "wow"], [C.c11[0], "look"], [C.c12[0], "happy"], [C.c13[0], "surprised"], [C.c14[0], "happy"], [C.c15[0], "shock"],
  [MED_T, "proud"], [C.c16[0], "curious"], [f2(MOFF_T + 0.1), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const unwrap = (a, ref) => { while (a - ref > 180) a -= 360; while (a - ref < -180) a += 360; return a; };
const EXEMPT = {};
const segs = (sel, P, t0, d) => { const n = P.length - 1, sd = f2(d / n); let o = "";
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${JSON.stringify(P[k]).replace(/"(\w+)":/g, "$1: ")}, { ...${JSON.stringify(P[k + 1]).replace(/"(\w+)":/g, "$1: ")}, duration: ${sd}, ease: "none", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const route = (W, n) => { const out = [W[0]]; for (let i = 1; i < W.length; i++) for (let k = 1; k <= n; k++) out.push(lerp(W[i - 1], W[i], k / n)); return out; };
const poseOf = (side, H, prev) => { const [px, py] = PIV[side], dx = H[0] - px, dy = H[1] - py; let a = (Math.atan2(-dx, dy) * 180) / Math.PI; if (prev != null) a = unwrap(a, prev);
  return { rotation: f1(a), scaleY: f2(Math.max(0.55, Math.hypot(dx, dy) / 80)) }; };
const poses = (side, Hs, a0) => { let prev = a0; return Hs.map((H) => { const q = poseOf(side, H, prev); prev = q.rotation; return q; }); };
const CS = 88;                 // the cube in his hand (body units)
const CB0 = [-34, 150];        // where the hand holds it up: left of his face, at eye height
let gag = "";
{
  const rest = moodAt(CMP_T).aL;
  const H0 = handAt("L", rest, 1), H1 = [CB0[0], CB0[1] + 18];
  const up = route([H0, H1], 5), back = route([H1, H0], 3);
  const pu = poses("L", up, rest), pb = poses("L", back, pu[pu.length - 1].rotation);
  pb[pb.length - 1] = { rotation: f1(unwrap(moodAt(DROP_T + 0.4).aL, pb[pb.length - 2].rotation)), scaleY: 1 };
  // the cube rides on top of the hand: its centre is the hand point lifted by half a cube
  const cubeAt = (H) => ({ x: f1((H[0] - CB0[0]) * U), y: f1((H[1] - 18 - CB0[1]) * U) }); // cube bottom on top of the hand
  const cp = up.map((H) => cubeAt(H));
  EXEMPT["k-cb"] = [[CMP_T, f2(DROP_T + 1.2)]];
  gag += `      // (${CMP_T}) a cube pops onto his left hand, the hand lifts it up next to his face; he compares it with himself
      tl.set("#k-armL", { opacity: 0 }, ${CMP_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${CMP_T});
      tl.set("#k-cb", { x: ${cp[0].x}, y: ${cp[0].y}, rotation: 0 }, ${CMP_T});
      tl.fromTo("#k-cb", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${CMP_T});
${segs("#k-afL", pu, f2(CMP_T + 0.12), 0.3)}${segs("#k-cb", cp, f2(CMP_T + 0.12), 0.3)}${segs("#k-cb", [{ rotation: 0 }, { rotation: -8 }, { rotation: 6 }, { rotation: 0 }], f2(CMP_T + 0.45), 0.48)}
      // (${LOOKD_T}) he looks down at himself: he is a block too! sweat drops
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.94, 1.03, 1] }, duration: 0.3, ease: "none" }, ${LOOKD_T});
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${f2(LOOKD_T + 0.05)});
      tl.to("#k-sweat", { y: 36, opacity: 0, duration: 0.45, ease: "power1.in" }, ${f2(LOOKD_T + 0.3)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(LOOKD_T + 0.8)});
      // (${DROP_T}) he lets go: the cube falls out of the picture, the hand goes back down
      tl.fromTo("#k-cb", { y: ${cp[cp.length - 1].y}, rotation: 0 }, { y: ${f1(cp[cp.length - 1].y + 700)}, rotation: -120, duration: 0.6, ease: "power2.in", immediateRender: false }, ${DROP_T});
      tl.to("#k-cb", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(DROP_T + 0.56)}); // stays below the picture, invisible, until the loop reset
${segs("#k-afL", pb, f2(DROP_T + 0.05), 0.24)}      tl.set("#k-afL", { opacity: 0 }, ${f2(DROP_T + 0.3)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(DROP_T + 0.3)});
`;
}
{
  EXEMPT["k-md"] = [[f2(MED_T - 0.5), f2(MOFF_T + 1.0)]]; EXEMPT["k-mdb"] = EXEMPT["k-md"];
  gag += `      // (${MED_T}) the punchline: a mini medal on a ribbon comes down from above and hangs around him
      // the whole medal comes down in the back layer (disc included), slips behind his head; the moment it lands, the front layer
      // (short V + disc below his mouth) appears in front of him
      tl.set("#k-mdb", { opacity: 1 }, ${f2(MED_T - 0.36)}); tl.set("#k-mdbd", { opacity: 1 }, ${f2(MED_T - 0.36)});
      tl.set("#k-mdbd", { opacity: 0 }, ${MED_T}); tl.set("#k-md", { opacity: 1 }, ${MED_T});
${segs("#k-md, #k-mdb", [{ x: 0, y: -340, rotation: 0 }, { x: 0, y: -226, rotation: 0 }, { x: 0, y: -112, rotation: 0 }, { x: 0, y: 0, rotation: 0 }], f2(MED_T - 0.36), 0.36)}      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.03, 1], y: [0, 6, 0, 0] }, duration: 0.3, ease: "none" }, ${MED_T});
      gsap.set("#k-mdd", { svgOrigin: "150 318" });
      tl.to("#k-mdd", { keyframes: { rotation: [0, 14, -10, 6, 0] }, duration: 0.8, ease: "none" }, ${f2(MED_T + 0.05)});
      tl.to("#k-mdd", { keyframes: { scale: [1, 1.15, 1] }, duration: 0.4, ease: "none" }, ${f2(MED_T + 1.0)});
      // (${MOFF_T}) the medal slips off and falls out of the picture
      tl.to(["#k-md", "#k-mdb"], { y: 640, rotation: 30, duration: 0.65, ease: "power2.in" }, ${MOFF_T});
      tl.to(["#k-md", "#k-mdb"], { opacity: 0, duration: 0.05, ease: "none" }, ${f2(MOFF_T + 0.61)});
`;
}
export const KLOTZ_INFO = { CMP_T, LOOKD_T, DROP_T, MED_T, MOFF_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };

const p0 = M.shock;
const PROPIDS = `"#k-cb", "#k-md", "#k-mdb"`;
const MDBD0 = `      gsap.set("#k-mdbd", { opacity: 0 });\n`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set("#k-afL", { svgOrigin: "48 190", opacity: 0, rotation: 0, scaleY: 1 }); gsap.set("#k-afR", { svgOrigin: "252 190", opacity: 0, rotation: 0, scaleY: 1 });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-puff", { opacity: 0 }); gsap.set(["#k-wetL", "#k-wetR"], { opacity: 0 }); gsap.set("#k-tears", { opacity: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL}, opacity: 1 }); gsap.set("#k-armR", { rotation: ${p0.aR}, opacity: 1 });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0, x: 0, y: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
${MDBD0}      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== LOOKD_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-mdbd", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the props) for the moment his hand holds the cube
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the cube in his hand (a k-prop sitting on the hand point) and the medal (ribbon over the top of his head, down his sides, a gold disc
// below his mouth; viewBox in body units, box only as wide as the ribbon)
const cubeDiv = `      <div id="k-cb" class="k-prop" style="left:${f1((CB0[0] - CS / 2) * U)}px;top:${f1((CB0[1] - CS) * U)}px;width:${f1(CS * U)}px;height:${f1(CS * U)}px;">${CUBE()}</div>`;
// the medal in two layers that move together: the back layer (behind his body) holds the lanyard loop and the strands - on him only the
// short loop over his head shows, as if the band ran behind his head; the front layer holds a short V of the band and the gold disc,
// which hangs well below his mouth. Both boxes only as wide as the band (body units x 96-204, y 16-350).
const MV = `viewBox="96 16 108 334" width="100%" height="100%" overflow="visible"`;
const MEDALB = `<svg ${MV}><path d="M112 66 Q112 24 150 24 Q188 24 188 66 M112 66 L120 276 M188 66 L180 276" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 66 Q112 24 150 24 Q188 24 188 66 M112 66 L120 276 M188 66 L180 276" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <g id="k-mdbd"><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
  <path d="${circ(150, 318, 23)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${star(150, 318, 14, 6)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="3" stroke-linejoin="round"/></g></svg>`;
const MEDALF = `<svg ${MV}><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
  <g id="k-mdd"><path d="${circ(150, 318, 23)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${star(150, 318, 14, 6)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="3" stroke-linejoin="round"/></g></svg>`;
const mdBox = (id, svg) => `      <div id="${id}" class="k-prop" style="left:${f1(96 * U)}px;top:${f1(16 * U)}px;width:${f1(108 * U)}px;height:${f1(334 * U)}px;transform-origin:50% 0%;">${svg}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The cube and the medal are inside his squash layer (they move with him); the front
       arm copies (#k-arms) are drawn over them, so the hand that holds the cube stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${mdBox("k-mdb", MEDALB)}
      <div id="k-body">
${klotzSvg}
      </div>
${mdBox("k-md", MEDALF)}
${cubeDiv}
      ${ARMS}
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
const PUNCH_T = c("c15");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.5, "hmm", 0.1],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.3, "chime", 0.1], [c("c02") + 0.6, "hop", 0.1],
  [c("c03"), "fall", 0.08], [c("c03") + 0.28, "plop", 0.22], [c("c03") + 0.62, "twinkle", 0.12], [c("c03") + 0.4, "sniff", 0.35], [c("c03") + 1.2, "sniff", 0.3],
  [CMP_T, "pop1", 0.12], [LOOKD_T, "hmm", 0.14], [DROP_T + 0.2, "fall", 0.08],
  [c("c04") - 0.05, "whoosh2", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "rattle", 0.16], [c("c04") + 0.9, "tick", 0.12], [c("c04") + 1.72, "ding", 0.14],
  [c("c05") - 0.05, "whoosh1", 0.18], [c("c05"), "clack", 0.2], [c("c05") + 0.35, "slide", 0.16], [c("c05") + 0.5, "blip", 0.1],
  [c("c06"), "pop1", 0.16], [c("c06") + 0.2, "hmm", 0.14], [c("c06") + 0.3, "flutter", 0.08],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.14], [c("c07") + 0.3, "slide", 0.14], [c("c07") + 1.2, "slide", 0.12],
  [c("c08"), "pop1", 0.14], ...[0.25, 0.6, 0.95, 1.3].map((x) => [c("c08") + x, "pump", 0.22]), [c("c08") + 0.35, "squeak", 0.14], [c("c08") + 1.05, "squeak", 0.12],
  [c("c09") - 0.05, "whoosh1", 0.18], [c("c09") + 0.35, "squeak", 0.1], [c("c09") + 1.15, "squeak", 0.09],
  [c("c10"), "pop2", 0.14], [c("c10") + 0.2, "slide", 0.14], [c("c10") + 0.62, "shine", 0.12], [c("c10") + 1.57, "plop", 0.22], [c("c10") + 1.6, "sparkle", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.55, "jump", 0.12], [c("c11") + 1.05, "knock", 0.18],
  [c("c12"), "pop1", 0.14], [c("c12") + 0.35, "roll", 0.2], [c("c12") + 0.95, "fall", 0.1], [c("c12") + 0.4, "knock", 0.1],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13"), "rise", 0.12], [c("c13") + 0.45, "sparkle", 0.12], [c("c13") + 0.5, "chime", 0.1],
  [c("c14"), "pop2", 0.16], [c("c14") + 0.3, "giggle", 0.2], [c("c14") + 1.2, "giggle", 0.16],
  [PUNCH_T - 0.05, "whoosh2", 0.2], [PUNCH_T + 0.3, "thump", 0.28], [PUNCH_T + 0.32, "tada", 0.2], [PUNCH_T + 0.05, "plop", 0.18], [MED_T, "jingle", 0.26],
  [c("c16"), "pop2", 0.18], [c("c16") + 0.3, "blip", 0.08], [c("c16") + 0.45, "blip", 0.08], [c("c16") + 0.6, "blip", 0.08],
  [MOFF_T, "fall", 0.08], [MOFF_T + 0.2, "jingle", 0.12], [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
      <audio id="music-tune" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, PUNCH_T, DUR }));
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", PUNCH_T, JSON.stringify(KLOTZ_INFO));
