// Generator for Folge 14 "Ein Bug aus dem Weltall?" (Staffel 2, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-13 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Folge-12/13 improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digit keywords with a 16 px outline, plates for platefit.
// New in Folge 14: space + clockwork level. Own vector drawings: an own round game figure with a violet beanie (mint body,
// no known game character), retro TV with a level inside, ringed planet, particle light streak (soft glow, no strobe),
// speedrun monitor with a clock face and a stopwatch, live-stream window with a LIVE plate and chat bubbles, meshing gears
// (smooth arc teeth) with a pendulum, launch and landing on brass platforms, magnifier "???", money stacks, a hanging
// price tag 1.000 $ with dropping characters, empty checklist with a pencil, rubber stamp THEORIE, planet hit by a
// particle, memory chip with a bit row 0/1 (one bit flips), arrow from the bit to the figure, stamp NICHT BEWIESEN,
// floating "?", two comment bubbles (planet vs. loose plug).
// Klotz gag: he wears a tin-foil hat against space rays (a gag, nobody is mocked), straightens it when the particle
// flies, takes it off at "ungeklärt" and shrugs. Always on his usual spot; at the loop the hat is back on, as in frame 0.
// All scene graphics stay in x 100-980 (Ken Burns 1.03 keeps them inside 80-1000) and in y 770-1340 (under the captions, above Klotz).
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

const K = "#0A0F22";
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", ORANGE = "#FF7A1A", PINK = "#FF6F91", PAPER = "#FFF8E8";
const METAL = "#9AA3C0", METAL_D = "#5D6688", BRASS = "#E3A83B", BRASS_D = "#A8701C", CYAN = "#7FE7FF", WOOD = "#B07A45", WOOD_D = "#6E4524";
const FIGC = "#5FD3A6", FIGD = "#2E9C74", CAP = "#8A5CF5", CAPD = "#5E37C2", FEET = "#3B2A6B";
const BILL = "#3DAA6E", BILL_D = "#1F7A4C", CHIP = "#2A2F4A", CELL = "#454A66", ALU = "#DCE3EE", ALU_D = "#9EA9BC";

// ================= timing: one row per caption; cuts on whole tenths =================
// a caption with n words needs n x 0.35 s (min 1.1 s) fully readable + the word pop-in + the exit
const CD = [["c01", 2.4], ["c02", 2.8], ["c03", 1.6], ["c04", 2.0], ["c05", 2.4], ["c06", 2.0], ["c07", 1.6], ["c08", 2.8], ["c09", 2.0],
  ["c10", 2.4], ["c11", 2.0], ["c12", 2.4], ["c13", 2.8], ["c14", 2.4], ["c15", 2.2], ["c16", 2.4], ["c17", 2.8], ["c18", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c18[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, run: C.c02, live: C.c03, uhr: C.c04, flug: C.c05, land: C.c06, lupe: C.c07, geld: C.c08, preis: C.c09, liste: C.c10,
  theo: C.c11, all: C.c12, bit: C.c13, erkl: C.c14, nein: C.c15, offen: C.c16, frage: [C.c17[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawings (own designs, flat vector) =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SVC = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
// rounded rectangle as one smooth path (arcs at the corners)
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;

// ---------- the game figure (viewBox 200 x 230): own round character, mint body, violet beanie with a yellow pompom ----------
const FIGG = (p, o = {}) => {
  const hy = o.up ? 86 : 152, hx = o.up ? 22 : 18, lx = o.lx || 0, ly = o.ly || 0;
  return `<g id="${p}-fb">
  <ellipse cx="72" cy="212" rx="28" ry="13" fill="${FEET}" stroke="${K}" stroke-width="6"/><ellipse cx="128" cy="212" rx="28" ry="13" fill="${FEET}" stroke="${K}" stroke-width="6"/>
  <circle cx="${hx}" cy="${hy}" r="17" fill="${FIGC}" stroke="${K}" stroke-width="6"/><circle cx="${200 - hx}" cy="${hy}" r="17" fill="${FIGC}" stroke="${K}" stroke-width="6"/>
  <circle cx="100" cy="134" r="74" fill="${FIGC}" stroke="${K}" stroke-width="7"/>
  <path d="M40 160 C58 196 142 196 160 160 C150 200 50 200 40 160 Z" fill="${FIGD}" opacity=".45"/>
  <ellipse cx="58" cy="122" rx="13" ry="8" fill="#fff" opacity=".4" transform="rotate(-40 58 122)"/>
  <ellipse cx="80" cy="134" rx="15" ry="19" fill="#fff" stroke="${K}" stroke-width="4"/><ellipse cx="120" cy="134" rx="15" ry="19" fill="#fff" stroke="${K}" stroke-width="4"/>
  <circle cx="${82 + lx}" cy="${138 + ly}" r="8" fill="${K}"/><circle cx="${122 + lx}" cy="${138 + ly}" r="8" fill="${K}"/>
  <ellipse cx="56" cy="164" rx="11" ry="7" fill="${PINK}" opacity=".6"/><ellipse cx="144" cy="164" rx="11" ry="7" fill="${PINK}" opacity=".6"/>
  ${o.oh ? `<ellipse cx="100" cy="176" rx="9" ry="11" fill="#3A0A0A"/>` : `<path d="M86 170 Q100 184 114 170" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`}
  <path d="M34 106 C28 40 172 40 166 106 C130 94 70 94 34 106 Z" fill="${CAP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M52 76 C82 62 118 62 148 76" fill="none" stroke="#B89CFF" stroke-width="8" stroke-linecap="round"/>
  <path d="M34 106 C70 94 130 94 166 106 C178 110 178 120 166 120 C130 110 70 110 34 120 C22 120 22 110 34 106 Z" fill="${CAPD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="100" cy="42" r="15" fill="${YEL}" stroke="${K}" stroke-width="6"/></g>`;
};
const FIG = (p, o) => SV(200, 230, FIGG(p, o));
// brass platform block (viewBox w x h) with rivets
const PLATF = (w, h) => SV(w, h, `<path d="${rr(4, 4, w - 8, h - 8, 14)}" fill="${BRASS}" stroke="${K}" stroke-width="7"/><path d="${rr(16, h - 28, w - 32, 10, 5)}" fill="${BRASS_D}" opacity=".7"/>${Array.from({ length: Math.floor((w - 48) / 60) + 1 }, (_, i) => `<circle cx="${24 + i * 60}" cy="22" r="5" fill="${BRASS_D}"/>`).join("")}`);
// gear: teeth with arc tips and arc roots (smooth circles), centred on (0,0)
const gearD = (r, N, a) => {
  const p = (2 * Math.PI) / N, R = r + a, Rr = r - a, pt = (rad, ang) => `${f2(Math.cos(ang) * rad)} ${f2(Math.sin(ang) * rad)}`;
  let d = "";
  for (let k = 0; k < N; k++) {
    const c = k * p;
    d += `${k ? "L" : "M"}${pt(Rr, c - 0.25 * p)} L${pt(R, c - 0.15 * p)} A${R} ${R} 0 0 1 ${pt(R, c + 0.15 * p)} L${pt(Rr, c + 0.25 * p)} A${Rr} ${Rr} 0 0 1 ${pt(Rr, c + 0.75 * p)} `;
  }
  return d + "Z";
};
const GEARIN = (r, N, a, fill, dark) => `<path d="${gearD(r, N, a)}" fill="${fill}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><circle r="${f2(r * 0.66)}" fill="none" stroke="${dark}" stroke-width="7" opacity=".6"/>
  ${Array.from({ length: 5 }, (_, i) => { const an = (i / 5) * Math.PI * 2; return `<circle cx="${f2(Math.cos(an) * r * 0.42)}" cy="${f2(Math.sin(an) * r * 0.42)}" r="${f2(r * 0.12)}" fill="${dark}" stroke="${K}" stroke-width="4"/>`; }).join("")}
  <circle r="${f2(r * 0.18)}" fill="${METAL}" stroke="${K}" stroke-width="6"/>`;
const gearBox = (r, a) => r + a + 8;
// the gear turns as an inner <g id> about (0,0), so the svg box itself never grows while it spins
const GEAR = (id, r, N, a, fill = BRASS, dark = BRASS_D) => { const h = gearBox(r, a); return `<svg viewBox="${-h} ${-h} ${2 * h} ${2 * h}" width="100%" height="100%" overflow="visible"><g id="${id}">${GEARIN(r, N, a, fill, dark)}</g></svg>`; };
// particle light streak: gradient line (transparent tail -> white head), wide soft glow, head with a soft halo
const STREAK = (p, w, h, x1, y1, x2, y2, hx = x2, hy = y2) => SV(w, h, `<defs><linearGradient id="${p}-gr" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${CYAN}" stop-opacity="0"/><stop offset=".55" stop-color="${CYAN}" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient></defs>
  <path id="${p}-sl" d="M${x1} ${y1} L${x2} ${y2}" stroke="url(#${p}-gr)" stroke-width="28" stroke-linecap="round" opacity=".35" fill="none"/>
  <path id="${p}-sc" d="M${x1} ${y1} L${x2} ${y2}" stroke="url(#${p}-gr)" stroke-width="10" stroke-linecap="round" fill="none"/>
  <g id="${p}-hd"><circle id="${p}-hg" cx="${hx}" cy="${hy}" r="30" fill="${CYAN}" opacity=".45"/><circle cx="${hx}" cy="${hy}" r="13" fill="#fff"/></g>`);
// retro TV (viewBox 600 x 480): cream body, dark screen (x 40-440, y 70-430), two knobs, speaker slots, antenna, legs
const TV = () => SV(600, 480, `<path d="M240 40 L170 -40 M240 40 L320 -50" stroke="${K}" stroke-width="9" stroke-linecap="round"/><circle cx="170" cy="-40" r="11" fill="${METAL}" stroke="${K}" stroke-width="5"/><circle cx="320" cy="-50" r="11" fill="${METAL}" stroke="${K}" stroke-width="5"/>
  <path d="M210 44 A30 30 0 0 1 270 44 Z" fill="${METAL_D}" stroke="${K}" stroke-width="6"/>
  <path d="M110 452 L92 478 M490 452 L508 478" stroke="${K}" stroke-width="14" stroke-linecap="round"/>
  <path d="${rr(10, 40, 580, 420, 48)}" fill="#E8D9BC" stroke="${K}" stroke-width="9"/><path d="${rr(26, 56, 430, 388, 40)}" fill="#C9B793"/>
  <path d="${rr(40, 70, 400, 360, 36)}" fill="#1E2547" stroke="${K}" stroke-width="7"/>
  <circle cx="520" cy="140" r="34" fill="${METAL}" stroke="${K}" stroke-width="7"/><path d="M520 140 L520 112" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <circle cx="520" cy="240" r="34" fill="${METAL}" stroke="${K}" stroke-width="7"/><path d="M520 240 L544 226" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  ${[320, 345, 370, 395].map((y) => `<path d="M488 ${y} H552" stroke="#9C8A68" stroke-width="9" stroke-linecap="round"/>`).join("")}`);
// small ringed planet (viewBox 230 x 170)
const RPLANET = () => SV(230, 170, `<path d="M18 104 C10 80 220 40 212 66" fill="none" stroke="#E7C873" stroke-width="12" stroke-linecap="round"/>
  <circle cx="115" cy="85" r="62" fill="#E07A5F" stroke="${K}" stroke-width="7"/><path d="M60 70 C90 60 140 60 172 72 M58 100 C96 110 140 110 170 98" fill="none" stroke="#B8553D" stroke-width="9" stroke-linecap="round"/>
  <path d="M212 66 C222 92 20 132 18 104" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M212 66 C222 92 20 132 18 104" fill="none" stroke="#F6D88A" stroke-width="10" stroke-linecap="round"/>`);
// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;`;
const NUMDOT = (t) => t.replace(/(\d)\.(\d)/g, '$1<span class="nd" style="display:inline-block;margin:0 0.08em;">.</span>$2');
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:10px ${K};paint-order:stroke fill;` : ""}">${rows.map(NUMDOT).join("<br/>")}</div></div>`;
};
const stk = (s, p) => s.replace(/STKC/g, p + "-stk");
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out" }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)" }, ${at});` : "");
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };
const spin = (sel, deg, t0, d, from = 0) => `      tl.fromTo("${sel}", { rotation: ${f2(from)} }, { rotation: ${f2(from + deg)}, duration: ${d}, ease: "none", immediateRender: ${t0 === 0} }, ${t0});`;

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
const fall = (sel, y0, H, size, v, d, rot = 0, t0 = 0) => {
  let s = "", t = 0, y = y0;
  const r = (dy) => (rot ? `, rotation: "+=${f2((rot * dy) / v)}"` : "");
  while (t < d - 1e-6) { const dt = Math.min(f2((H - y) / v), f2(d - t)); s += `      tl.fromTo("${sel}", { y: ${f2(y)} }, { y: ${f2(y + dt * v)}${r(dt * v)}, duration: ${dt}, ease: "none", immediateRender: ${t === 0 && t0 === 0} }, ${f2(t0 + t)});\n`; t = f2(t + dt); y = -size; }
  return s;
};
// soft head motion of a streak: the trail grows (dash) while the head travels from (x1,y1) to (x2,y2); no flicker
const streakRun = (p, x1, y1, x2, y2, at, d) => { const L = f2(Math.hypot(x2 - x1, y2 - y1));
  return `      tl.fromTo(["#${p}-sl", "#${p}-sc"], { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: ${d}, ease: "power1.in", immediateRender: true }, ${at});
      tl.fromTo("#${p}-hd", { x: 0, y: 0 }, { x: ${f2(x2 - x1)}, y: ${f2(y2 - y1)}, duration: ${d}, ease: "power1.in", immediateRender: true }, ${at});`; };
const dashAttr = (x1, y1, x2, y2) => { const L = f2(Math.hypot(x2 - x1, y2 - y1)); return ` stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"`; };
const STREAKRUN = (p, w, h, x1, y1, x2, y2) => STREAK(p, w, h, x1, y1, x2, y2, x1, y1).replace(/(id="[^"]+-s[lc]")/g, `$1${dashAttr(x1, y1, x2, y2)}`);

// ================= HOOK picture (frame 0 = thumbnail motif): particle streak from the starry sky into a retro TV, the figure flies up in the level =================
const hookCss = (p) => `
   #${p}-rp{${abs(110, 1110, 230, 170)}transform-origin:50% 50%;}
   #${p}-tv{${abs(340, 810, 620, 496)}}
   #${p}-scr{${abs(381, 882, 414, 372)}overflow:hidden;border-radius:37px;background:linear-gradient(180deg,#34479A 0%,#6476C8 62%,#8C78D6 100%);}
   #${p}-sg{${abs(236, 150, 236, 236)}opacity:.55;transform-origin:50% 50%;}
   #${p}-p1{${abs(18, 300, 180, 48)}}
   #${p}-p2{${abs(262, 64, 136, 40)}}
   #${p}-fw{${abs(128, 92, 150, 290)}}
   #${p}-fg{${abs(0, 0, 150, 172)}}
   .${p}-ml{position:absolute;top:184px;width:14px;border-radius:7px;background:#fff;}
   #${p}-sk{${abs(110, 770, 400, 260)}}`;
const hookBody = (p) => stk(`      <div id="${p}-rp" class="STKC">${RPLANET()}</div>
      <div id="${p}-tv" class="STKC">${TV()}</div>
      <div id="${p}-scr">
        <div id="${p}-sg">${GEAR(p + "-sgr", 90, 9, 14, "#8E9BD8", "#5D6AAE")}</div>
        <div id="${p}-p1">${PLATF(180, 48)}</div>
        <div id="${p}-p2">${PLATF(136, 40)}</div>
        <div id="${p}-fw"><div id="${p}-fg">${FIG(p + "-f", { up: true, oh: true })}</div>
          <div id="${p}-ml0" class="${p}-ml" style="left:33px;height:70px;"></div><div id="${p}-ml1" class="${p}-ml" style="left:68px;height:96px;"></div><div id="${p}-ml2" class="${p}-ml" style="left:103px;height:70px;"></div></div>
      </div>
      <div id="${p}-sk">${STREAK(p + "-s", 400, 260, 14, 14, 350, 215)}</div>`, p);
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop frame use the same start values)
const hookIdle = (p, t0, d) => `      gsap.set("#${p}-s-hg", { svgOrigin: "350 215" });
${loopKF(`#${p}-fw`, "{ y: [0, -14, 0] }", t0, d, 0.6, ", immediateRender: false")}
${loopKF(`.${p}-ml`, "{ opacity: [0.9, 0.5, 0.9], scaleY: [1, 0.8, 1] }", t0, d, 0.6, ", immediateRender: false")}
${loopKF(`#${p}-s-hg`, "{ scale: [1, 1.3, 1], opacity: [0.45, 0.7, 0.45] }", t0, d, 0.8, ", immediateRender: false")}
${loopKF(`#${p}-rp`, "{ y: [0, -8, 0], rotation: [0, 3, 0] }", t0, d, 1.2, ", immediateRender: false")}
      gsap.set("#${p}-sgr", { svgOrigin: "0 0" });
      tl.fromTo("#${p}-sgr", { rotation: 0 }, { rotation: ${f2(d * 40)}, duration: ${d}, ease: "none", immediateRender: false }, ${t0});`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Teilchen-Lichtstrich in den Fernseher, Figur fliegt hoch", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= RUN: speedrun - monitor with a clockwork level (clock face without numbers, steps, gear), stopwatch, plate "Super Mario 64" (c02) =================
{
  const p = "run";
  const [s, d] = S(p);
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 108 : 98; return `<path d="M${f2(210 + Math.cos(a) * r0)} ${f2(200 + Math.sin(a) * r0)} L${f2(210 + Math.cos(a) * 122)} ${f2(200 + Math.sin(a) * 122)}" stroke="${K}" stroke-width="${i % 3 ? 5 : 9}" stroke-linecap="round"/>`; }).join("");
  const MON = SV(780, 430, `<path d="M330 392 L304 426 H476 L450 392 Z" fill="${METAL_D}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${rr(6, 6, 768, 390, 30)}" fill="#2B2F45" stroke="${K}" stroke-width="8"/><path d="${rr(30, 30, 720, 340, 18)}" fill="#5468C0"/>
    <circle cx="210" cy="200" r="134" fill="${CREAM}" stroke="${K}" stroke-width="9"/>${ticks}
    <g id="run-hh"><path d="M210 200 L210 128" stroke="${K}" stroke-width="12" stroke-linecap="round"/></g><g id="run-hm"><path d="M210 200 L292 200" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g><circle cx="210" cy="200" r="12" fill="${K}"/>
    <g id="run-gr" transform="translate(640 330)">${GEARIN(54, 5, 12, "#8E9BD8", "#5D6AAE")}</g>
    <path d="${rr(410, 296, 110, 34, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="${rr(530, 236, 110, 34, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="${rr(640, 170, 96, 34, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>
    <g id="run-fw"><g transform="translate(420 194) scale(0.46)">${FIGG("run-f", { lx: 4 })}</g></g>`);
  const SW = SV(140, 160, `<path d="${rr(56, 4, 28, 26, 6)}" fill="${METAL}" stroke="${K}" stroke-width="6"/><path d="M104 36 L118 24" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="70" cy="92" r="62" fill="#fff" stroke="${K}" stroke-width="8"/>${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return `<path d="M${f2(70 + Math.cos(a) * 42)} ${f2(92 + Math.sin(a) * 42)} L${f2(70 + Math.cos(a) * 52)} ${f2(92 + Math.sin(a) * 52)}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`; }).join("")}
    <g id="run-swh"><path d="M70 92 L70 46" stroke="${RED}" stroke-width="7" stroke-linecap="round"/></g><circle cx="70" cy="92" r="8" fill="${K}"/>`);
  scenes.push(scene(p, "Speedrun: Monitor mit Uhrwerk-Level, Stoppuhr, Schild Super Mario 64", s, d,
    `#run-mn{${abs(150, 790, 780, 430)}transform-origin:50% 100%;}
     #run-sw{${abs(830, 770, 140, 160)}transform-origin:50% 50%;}`,
    stk(`      <div id="run-mn" class="STKC">${MON}</div>
      <div id="run-sw" class="STKC">${SW}</div>
${plate("run-pl", 140, 1210, 600, 130, "Super Mario 64", 72)}`, p),
    `      gsap.set("#run-hh", { svgOrigin: "210 200" }); gsap.set("#run-hm", { svgOrigin: "210 200" }); gsap.set("#run-swh", { svgOrigin: "70 92" }); gsap.set("#run-gr", { svgOrigin: "640 330" });
${pop("#run-mn", 0, 0.88, 0.3, 0, 18)}
${pop("#run-sw", 0.1, 0.7, 0.25)}
${pop("#run-pl", 0.15, 0.8, 0.25, 0, 16)}
      tl.fromTo("#run-hm", { rotation: 0 }, { rotation: ${f2(d * 220)}, duration: ${d}, ease: "none" }, 0);
      tl.fromTo("#run-hh", { rotation: 0 }, { rotation: ${f2(d * 20)}, duration: ${d}, ease: "none" }, 0);
      tl.fromTo("#run-swh", { rotation: 0 }, { rotation: ${f2(d * 360)}, duration: ${d}, ease: "none" }, 0);
      tl.fromTo("#run-gr", { rotation: 0 }, { rotation: ${f2(-d * 90)}, duration: ${d}, ease: "none" }, 0);
      // the figure hops up the three steps
      tl.fromTo("#run-fw", { x: 0 }, { x: 120, duration: 0.35, ease: "power1.inOut" }, 0.45);
      tl.fromTo("#run-fw", { y: 0 }, { keyframes: { y: [0, -90, -60] }, duration: 0.35, ease: "sine.inOut" }, 0.45);
      tl.to("#run-fw", { x: 230, duration: 0.35, ease: "power1.inOut" }, 1.05);
      tl.to("#run-fw", { keyframes: { y: [-60, -150, -126] }, duration: 0.35, ease: "sine.inOut" }, 1.05);
${loopKF("#run-sw", "{ rotation: [0, -5, 5, 0] }", 0.4, 2.2, 0.55)}`));
}

// ================= LIVE: stream window with a LIVE plate (pulsing dot), chat bubbles pop up and scroll (c03) =================
{
  const p = "live";
  const [s, d] = S(p);
  const WIN = SV(620, 440, `<path d="${rr(6, 6, 608, 428, 26)}" fill="#1D2240" stroke="${K}" stroke-width="8"/>
    <circle cx="40" cy="33" r="9" fill="${RED}"/><circle cx="70" cy="33" r="9" fill="${YEL}"/><circle cx="100" cy="33" r="9" fill="#5FD37A"/>
    <path d="${rr(22, 60, 576, 336, 14)}" fill="#4A5BB0"/>
    <g opacity=".45" transform="translate(470 200)">${GEARIN(70, 7, 14, "#8E9BD8", "#5D6AAE")}</g>
    <path d="${rr(60, 320, 200, 40, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="${rr(300, 250, 150, 40, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>
    <g id="live-fw"><g transform="translate(108 222) scale(0.46)">${FIGG("live-f")}</g></g>
    <path d="${rr(22, 408, 576, 12, 6)}" fill="#3A3F66"/><path id="live-pb" d="${rr(22, 408, 576, 12, 6)}" fill="${RED}"/>`);
  const RS = mulberry32(14);
  const bubbles = Array.from({ length: 8 }, (_, i) => ({ c: [YEL, PINK, CYAN, "#5FD37A", ORANGE, "#B89CFF"][i % 6], w1: Math.round(50 + RS() * 40), w2: Math.round(30 + RS() * 40), ic: i % 3 }));
  const icon = (k) => k === 0 ? `<path d="M126 40 C116 30 110 22 116 16 C121 11 126 14 126 18 C126 14 131 11 136 16 C142 22 136 30 126 40 Z" fill="${RED}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`
    : k === 1 ? `<circle cx="126" cy="27" r="12" fill="${YEL}" stroke="${K}" stroke-width="3"/><path d="M120 30 Q126 36 132 30" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>` : `<path d="M126 14 L130 24 L140 26 L132 32 L134 42 L126 36 L118 42 L120 32 L112 26 L122 24 Z" fill="${YEL}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  const BUB = (b) => SV(158, 60, `<path d="${rr(3, 3, 152, 54, 16)}" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="26" cy="30" r="14" fill="${b.c}" stroke="${K}" stroke-width="4"/>
    <path d="${rr(48, 18, b.w1, 9, 4.5)}" fill="#C9CEE4"/><path d="${rr(48, 34, b.w2, 9, 4.5)}" fill="#C9CEE4"/>${icon(b.ic)}`);
  // bubble i sits at top 22 + i*72 inside the scrolling list; 4 are there at the cut, then one every 0.28 s, the list scrolls up by 72 each
  scenes.push(scene(p, "Live-Stream mit LIVE-Schild und Chat", s, d,
    `#live-wn{${abs(120, 800, 620, 440)}transform-origin:50% 50%;}
     #live-lv{${abs(150, 876, 280, 100)}background:${RED};}
     #live-dt{${abs(20, 28, 30, 30)}border-radius:50%;background:#fff;border:4px solid ${K};}
     #live-ch{${abs(770, 800, 200, 470)}background:#262B4D;border:7px solid ${K};border-radius:22px;overflow:hidden;}
     #live-bs{position:absolute;left:0;top:0;width:186px;height:1000px;}
     .live-b{position:absolute;left:14px;width:158px;height:60px;transform-origin:0% 50%;}`,
    stk(`      <div id="live-wn" class="STKC">${WIN}</div>
      <div id="live-lv" class="plate"><div id="live-dt"></div><div id="live-lv-t" style="position:absolute;left:58px;top:7px;width:208px;${LBL(72, "#fff")}line-height:73px;-webkit-text-stroke:10px ${K};paint-order:stroke fill;">LIVE</div></div>
      <div id="live-ch" class="STKC"><div id="live-bs">
${bubbles.map((b, i) => `        <div id="live-b${i}" class="live-b" style="top:${22 + i * 72}px;">${BUB(b)}</div>`).join("\n")}
      </div></div>`, p),
    `${pop("#live-wn", 0, 0.88, 0.3, 0, 18)}
${pop("#live-lv", 0.05, 0.7, 0.25)}
${pop("#live-ch", 0.05, 0.9, 0.25)}
      gsap.set("#live-pb", { scaleX: 0.3, transformOrigin: "0% 50%" });
      tl.to("#live-pb", { scaleX: 0.5, duration: ${d}, ease: "none" }, 0);
${loopKF("#live-dt", "{ scale: [1, 0.75, 1], opacity: [1, 0.6, 1] }", 0, d, 0.8)}
${loopKF("#live-fw", "{ y: [0, -40, 0] }", 0, d, 0.4)}
${bubbles.map((b, i) => i < 4 ? "" : `      tl.fromTo("#live-b${i}", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.2 + (i - 4) * 0.28)});
${i >= 5 ? `      tl.to("#live-bs", { y: ${-72 * (i - 4)}, duration: 0.2, ease: "power2.out" }, ${f2(0.2 + (i - 4) * 0.28)});` : ""}`).join("\n")}`));
}

// ================= UHR: three meshing gears (arc teeth, opposite directions) and a swinging pendulum (c04) =================
{
  const p = "uhr";
  const [s, d] = S(p);
  const A = 18, w1 = 40; // deg/s of the big gear
  const g1 = { r: 170, N: 17, cx: 330, cy: 1080, f: BRASS, dk: BRASS_D, rho: 0 };
  const mesh = (g, r, N, ang, f, dk) => { const th = (ang * Math.PI) / 180, cx = g.cx + Math.cos(th) * (g.r + r), cy = g.cy + Math.sin(th) * (g.r + r);
    const p1 = 360 / g.N, p2 = 360 / N, d1 = Math.round(ang / p1) * p1 - ang; return { r, N, cx: f2(cx), cy: f2(cy), f, dk, rho: f2((((ang + 180 - (d1 * g.r) / r - 0.5 * p2) % p2) + p2) % p2) }; };
  const g2 = mesh(g1, 100, 10, -40, "#8E9BD8", "#5D6AAE"), g3 = mesh(g1, 80, 8, 25, "#E07A5F", "#B8553D");
  const gs = [g1, g2, g3];
  const PEND = SV(200, 520, `<path d="${rr(40, 0, 120, 30, 8)}" fill="${BRASS}" stroke="${K}" stroke-width="7"/>
    <g id="uhr-pr"><path d="${rr(94, 20, 12, 372, 6)}" fill="${METAL}" stroke="${K}" stroke-width="5"/><circle cx="100" cy="430" r="56" fill="${BRASS}" stroke="${K}" stroke-width="8"/><circle cx="100" cy="430" r="34" fill="none" stroke="${BRASS_D}" stroke-width="6"/><path d="M76 404 Q86 394 100 392" fill="none" stroke="#FFE9A8" stroke-width="8" stroke-linecap="round"/></g>
    <circle cx="100" cy="22" r="12" fill="${METAL_D}" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "Zahnraeder und Pendel", s, d,
    `${gs.map((g, i) => `#uhr-g${i}{${abs(f2(g.cx - gearBox(g.r, A)), f2(g.cy - gearBox(g.r, A)), 2 * gearBox(g.r, A), 2 * gearBox(g.r, A))}transform-origin:50% 50%;}`).join("\n     ")}
     #uhr-pd{${abs(730, 780, 200, 520)}transform-origin:50% 0%;}`,
    stk(`${gs.map((g, i) => `      <div id="uhr-g${i}" class="STKC">${GEAR(`uhr-g${i}r`, g.r, g.N, A, g.f, g.dk)}</div>`).join("\n")}
      <div id="uhr-pd" class="STKC">${PEND}</div>`, p),
    `${gs.map((g, i) => `      gsap.set("#uhr-g${i}r", { svgOrigin: "0 0", rotation: ${g.rho} });
      tl.fromTo("#uhr-g${i}", { scale: 0.85 }, { scale: 1, duration: 0.3, ease: "power3.out" }, ${f2(i * 0.08)});
${spin(`#uhr-g${i}r`, (i === 0 ? 1 : -g1.r / g.r) * w1 * d, 0, d, g.rho)}`).join("\n")}
      gsap.set("#uhr-pr", { svgOrigin: "100 22" });
${pop("#uhr-pd", 0, 0.85, 0.3)}
      tl.fromTo("#uhr-pr", { rotation: -11 }, { rotation: 11, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: ${Math.round(d / 0.5) - 1}, immediateRender: true }, 0);`));
}

// ================= FLUG: the figure stands on a low platform, crouches and shoots straight up with motion lines (c05) =================
{
  const p = "flug";
  const [s, d] = S(p);
  const b = burst("flug-sp", 8, 330, 1250, 40, 150, 5, [YEL, "#fff", CYAN], 0.5);
  scenes.push(scene(p, "Figur fliegt hoch", s, d,
    `#flug-bg{${abs(616, 816, 348, 348)}opacity:.35;transform-origin:50% 50%;}
     #flug-p1{${abs(150, 1250, 360, 80)}transform-origin:50% 100%;}
     #flug-fw{${abs(250, 1066, 160, 330)}}
     #flug-fg{${abs(0, 0, 160, 184)}transform-origin:50% 100%;}
     .flug-ml{position:absolute;top:196px;width:14px;border-radius:7px;background:#fff;opacity:0;}`,
    stk(`      <div id="flug-bg">${GEAR("flug-bgr", 150, 15, 16, "#8E9BD8", "#5D6AAE")}</div>
      <div id="flug-p1" class="STKC">${PLATF(360, 80)}</div>
      <div id="flug-fw"><div id="flug-fg" class="STKC">${FIG("flug-f", { up: true, oh: true })}</div>
        <div id="flug-ml0" class="flug-ml" style="left:30px;height:90px;"></div><div id="flug-ml1" class="flug-ml" style="left:73px;height:120px;"></div><div id="flug-ml2" class="flug-ml" style="left:116px;height:90px;"></div></div>
${b.html}`, p),
    `      gsap.set("#flug-bgr", { svgOrigin: "0 0" });
${spin("#flug-bgr", d * 25, 0, d)}
${pop("#flug-p1", 0, 0.9, 0.25)}
${pop("#flug-fg", 0, 0.8, 0.25)}
      tl.to("#flug-fg", { scaleY: 0.84, scaleX: 1.06, duration: 0.15, ease: "power2.out" }, 0.3);
      tl.to("#flug-fg", { scaleY: 1, scaleX: 1, duration: 0.15, ease: "power2.out" }, 0.45);
      tl.fromTo("#flug-fw", { y: 0 }, { y: -300, duration: 0.35, ease: "power2.out" }, 0.45);
      tl.fromTo(".flug-ml", { opacity: 0, scaleY: 0.4 }, { opacity: 0.9, scaleY: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, 0.45);
${loopKF("#flug-fw", "{ y: [-300, -316, -300] }", 0.8, f2(d - 0.8), 0.5)}
${loopKF(".flug-ml", "{ opacity: [0.9, 0.5, 0.9], scaleY: [1, 0.8, 1] }", 0.65, f2(d - 0.65), 0.5)}
${b.js(0.45)}`));
}

// ================= LAND: the figure drops onto a higher platform (squash), dashed flight arc, question marks (c06) =================
{
  const p = "land";
  const [s, d] = S(p);
  const qs = [[470, 880, -12], [530, 790, 8], [860, 800, 14]];
  scenes.push(scene(p, "Figur landet auf hoeherer Plattform", s, d,
    `#land-p1{${abs(140, 1250, 300, 80)}}
     #land-p2{${abs(540, 1000, 360, 80)}transform-origin:50% 0%;}
     #land-ar{${abs(270, 790, 500, 470)}}
     #land-fg{${abs(640, 816, 160, 184)}transform-origin:50% 100%;}
     .land-q{position:absolute;width:90px;height:110px;${LBL(96, YEL)}line-height:110px;-webkit-text-stroke:14px ${K};paint-order:stroke fill;transform-origin:50% 90%;}`,
    stk(`      <div id="land-ar">${SV(500, 470, `<path id="land-arp" d="M20 450 C60 130 330 -40 430 200" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 24" opacity=".75"/>`)}</div>
      <div id="land-p1" class="STKC">${PLATF(300, 80)}</div>
      <div id="land-p2" class="STKC">${PLATF(360, 80)}</div>
      <div id="land-fg" class="STKC">${FIG("land-f", { oh: true })}</div>
${qs.map(([x, y], i) => `      <div id="land-q${i}" class="land-q" style="left:${x}px;top:${y}px;">?</div>`).join("\n")}`, p),
    `${pop("#land-p1", 0, 0.9, 0.25)}
${pop("#land-p2", 0, 0.9, 0.25)}
      tl.fromTo("#land-fg", { y: -150 }, { y: 0, duration: 0.3, ease: "power2.in" }, 0);
      tl.fromTo("#land-fg", { scaleY: 1, scaleX: 1 }, { keyframes: { scaleY: [1, 0.8, 1.04, 1], scaleX: [1, 1.12, 0.98, 1] }, duration: 0.35, ease: "none" }, 0.3);
      tl.to("#land-p2", { keyframes: { y: [0, 8, 0] }, duration: 0.25, ease: "sine.inOut" }, 0.3);
      tl.fromTo("#land-arp", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": -104 }, duration: ${d}, ease: "none" }, 0);
${qs.map(([, , r], i) => `      tl.fromTo("#land-q${i}", { scale: 0, opacity: 1, rotation: ${r * 2} }, { scale: 1, rotation: ${r}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(0.45 + i * 0.15)});
${loopKF(`#land-q${i}`, `{ rotation: [${r}, ${-r}, ${r}], y: [0, -8, 0] }`, f2(0.7 + i * 0.15), f2(d - 0.8 - i * 0.15), 0.6)}`).join("\n")}`));
}

// ================= LUPE: a magnifier with "???" sweeps over the level (c07) =================
{
  const p = "lupe";
  const [s, d] = S(p);
  const LENS = SV(300, 380, `<path d="M222 226 L282 352" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M222 226 L282 352" stroke="${WOOD}" stroke-width="26" stroke-linecap="round"/>
    <circle cx="140" cy="140" r="118" fill="#BFE6FF" fill-opacity=".35" stroke="${K}" stroke-width="30"/><circle cx="140" cy="140" r="118" fill="none" stroke="#5C6385" stroke-width="16"/>
    <path d="M76 96 A78 78 0 0 1 130 64" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`);
  scenes.push(scene(p, "Lupe sucht", s, d,
    `#lupe-p1{${abs(140, 1240, 300, 70)}}
     #lupe-p2{${abs(560, 1020, 340, 70)}}
     #lupe-fg{${abs(660, 860, 140, 161)}transform-origin:50% 100%;}
     #lupe-lw{${abs(140, 830, 300, 380)}}
     #lupe-ln{${abs(0, 0, 300, 380)}}
     #lupe-qq{${abs(50, 90, 180, 100)}${LBL(84, YEL)}line-height:100px;-webkit-text-stroke:12px ${K};paint-order:stroke fill;transform-origin:50% 50%;}`,
    stk(`      <div id="lupe-p1" class="STKC">${PLATF(300, 70)}</div>
      <div id="lupe-p2" class="STKC">${PLATF(340, 70)}</div>
      <div id="lupe-fg" class="STKC">${FIG("lupe-f", { lx: -5, ly: -4 })}</div>
      <div id="lupe-lw"><div id="lupe-ln" class="STKC">${LENS}</div><div id="lupe-qq">???</div></div>`, p),
    `${pop("#lupe-lw", 0, 0.8, 0.25)}
      tl.fromTo("#lupe-lw", { x: 0 }, { x: 430, duration: 1.3, ease: "power1.inOut" }, 0.1);
      tl.fromTo("#lupe-lw", { y: 0 }, { keyframes: { y: [0, -40, 0] }, duration: 1.3, ease: "sine.inOut" }, 0.1);
${loopKF("#lupe-qq", "{ scale: [1, 0.9, 1], rotation: [0, -6, 0] }", 0, d, 0.4)}
${loopKF("#lupe-fg", "{ rotation: [0, -5, 0, 5, 0] }", 0, d, 0.8)}`));
}

// ================= GELD: three money stacks drop in, bills float down, sparkles (c08) =================
{
  const p = "geld";
  const [s, d] = S(p);
  const STACK = (n) => { const h = 60 + n * 38; let g = ""; for (let i = 0; i < n; i++) { const y = h - 56 - i * 38; g += `<path d="${rr(10, y, 230, 48, 8)}" fill="${i % 2 ? BILL : "#48B97A"}" stroke="${K}" stroke-width="6"/><path d="${rr(104, y + 3, 42, 42, 4)}" fill="${CREAM}" stroke="${K}" stroke-width="4"/>`; }
    const ty = h - 56 - (n - 1) * 38; return SV(250, h, g + `<circle cx="56" cy="${ty + 24}" r="13" fill="none" stroke="${BILL_D}" stroke-width="5"/><circle cx="194" cy="${ty + 24}" r="13" fill="none" stroke="${BILL_D}" stroke-width="5"/>`); };
  const BILLF = SV(110, 56, `<path d="${rr(4, 4, 102, 48, 8)}" fill="${BILL}" stroke="${K}" stroke-width="5"/><circle cx="55" cy="28" r="13" fill="${CREAM}" stroke="${K}" stroke-width="4"/>`);
  const st = [[140, 1060, 6], [415, 1004, 8], [690, 1060, 6]];
  const RS = mulberry32(1000);
  const H = 250, fl = Array.from({ length: 6 }, (_, i) => ({ x: Math.round(20 + ((i * 139) % 740) + RS() * 30), y0: Math.round(-60 + RS() * (H + 40)), v: Math.round(120 + RS() * 70), r: i % 2 ? 40 : -40 }));
  const b = burst("geld-sp", 8, 540, 1010, 44, 220, 9, [YEL, "#fff"], 0.5);
  scenes.push(scene(p, "Geldstapel", s, d,
    `.geld-s{position:absolute;width:250px;transform-origin:50% 100%;}
     #geld-fb{${abs(120, 790, 840, H)}overflow:hidden;}
     .geld-f{position:absolute;top:0;width:110px;height:56px;}`,
    stk(`      <div id="geld-fb">
${fl.map((f, i) => `        <div id="geld-f${i}" class="geld-f" style="left:${f.x}px;">${BILLF}</div>`).join("\n")}
      </div>
${st.map(([x, y, n], i) => `      <div id="geld-s${i}" class="geld-s STKC" style="left:${x}px;top:${y}px;height:${60 + n * 38}px;">${STACK(n)}</div>`).join("\n")}
${b.html}`, p),
    `${st.map((_, i) => pop(`#geld-s${i}`, f2(i * 0.3), 0.85, 0.3, 0, -70)).join("\n")}
${fl.map((f, i) => fall(`#geld-f${i}`, f.y0, H, 56, f.v, d, f.r)).join("")}
${b.js(1.0)}
${loopKF("#geld-s1", "{ scaleY: [1, 1.03, 1] }", 1.0, f2(d - 1.1), 0.6)}`));
}

// ================= PREIS: hanging price tag "1.000 $" (characters drop in one by one, no other numbers), coins below (c09) =================
{
  const p = "preis";
  const [s, d] = S(p);
  const chars = ["1", ".", "0", "0", "0", "$"];
  const COIN = SV(90, 90, `<circle cx="45" cy="45" r="40" fill="#F2B705" stroke="${K}" stroke-width="7"/><circle cx="45" cy="45" r="26" fill="none" stroke="#C98F00" stroke-width="6"/><path d="M26 34 Q32 22 44 20" fill="none" stroke="#FFF3B0" stroke-width="6" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Preisschild 1.000 $", s, d,
    `#preis-st{${abs(190, 790, 700, 100)}}
     #preis-tw{${abs(190, 870, 700, 250)}transform-origin:50% -32%;}
     #preis-tg{${abs(0, 0, 700, 250)}background:${BILL_D};}
     #preis-in{${abs(10, 10, 666, 216)}border:5px dashed rgba(255,255,255,.45);border-radius:12px;}
     .preis-c{display:inline-block;}
     .preis-k{position:absolute;top:1180px;width:90px;height:90px;transform-origin:50% 50%;}`,
    stk(`      <div id="preis-st">${SV(700, 100, `<path d="M350 16 L70 98 M350 16 L630 98" stroke="${K}" stroke-width="7" stroke-linecap="round"/><circle cx="350" cy="16" r="12" fill="${METAL}" stroke="${K}" stroke-width="6"/>`)}</div>
      <div id="preis-tw">
      <div id="preis-tg" class="plate"><div id="preis-in"></div><div id="preis-tg-t" style="position:absolute;left:0;top:47px;width:100%;${LBL(150, "#fff")}line-height:153px;-webkit-text-stroke:16px ${K};paint-order:stroke fill;">${chars.map((c, i) => `<span id="preis-c${i}" class="preis-c${c === "." ? " nd" : ""}" style="${c === "." ? "margin:0 0.08em;" : c === "$" ? "margin-left:0.25em;" : ""}">${c}</span>`).join("")}</div></div>
      </div>
${[0, 1, 2, 3, 4].map((i) => `      <div id="preis-k${i}" class="preis-k STKC" style="left:${250 + i * 120}px;">${COIN}</div>`).join("\n")}`, p),
    `${pop("#preis-tw", 0, 0.85, 0.3, 0, -40)}
${chars.map((c, i) => `      tl.fromTo("#preis-c${i}", { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.1)});`).join("\n")}
      tl.to("#preis-tw", { keyframes: { rotation: [0, 2.5, -2, 1, 0] }, duration: 1.2, ease: "sine.inOut" }, 0.75);
${[0, 1, 2, 3, 4].map((i) => `      tl.fromTo("#preis-k${i}", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.85 + i * 0.08)});
${loopKF(`#preis-k${i}`, "{ y: [0, -10, 0] }", f2(1.1 + i * 0.08), f2(d - 1.2 - i * 0.08), 0.5)}`).join("\n")}`));
}

// ================= LISTE: clipboard with four empty boxes, a pencil hovers over each box but ticks none (c10) =================
{
  const p = "liste";
  const [s, d] = S(p);
  const CB = SV(480, 540, `<path d="${rr(10, 30, 460, 500, 30)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(40, 80, 400, 430, 10)}" fill="#fff" stroke="${K}" stroke-width="5"/>
    <path d="${rr(170, 8, 140, 56, 14)}" fill="${METAL}" stroke="${K}" stroke-width="7"/><circle cx="240" cy="30" r="9" fill="${METAL_D}"/>
    ${[0, 1, 2, 3].map((i) => { const y = 120 + i * 95; return `<path id="liste-bx${i}" d="${rr(70, y, 64, 64, 12)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="${rr(160, y + 12, 230, 16, 8)}" fill="#C9CEE4"/><path d="${rr(160, y + 38, 150, 14, 7)}" fill="#DDE1EF"/>`; }).join("")}`);
  const PEN = SV(90, 230, `<path d="${rr(25, -12, 40, 28, 10)}" fill="${PINK}" stroke="${K}" stroke-width="6"/><path d="${rr(25, 12, 40, 22, 3)}" fill="${METAL}" stroke="${K}" stroke-width="6"/>
    <path d="M25 32 H65 V170 H25 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M45 34 V168" stroke="#E0A800" stroke-width="5"/>
    <path d="M25 170 L45 224 L65 170 Z" fill="${CREAM}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M38 205 L45 224 L52 205 Z" fill="${K}"/>`);
  // pencil tip (local 45, 224) above box i centre (abs 332, 952 + i*95); the pencil leans 25 deg about its tip
  scenes.push(scene(p, "Leere Checkliste mit Bleistift", s, d,
    `#liste-cb{${abs(230, 800, 480, 540)}transform-origin:50% 0%;}
     #liste-pc{${abs(287, 718, 90, 230)}transform-origin:50% 97%;}`,
    stk(`      <div id="liste-cb" class="STKC">${CB}</div>
      <div id="liste-pc" class="STKC">${PEN}</div>`, p),
    `${pop("#liste-cb", 0, 0.88, 0.3, 0, 18)}
      gsap.set("#liste-pc", { rotation: 25 });
      tl.fromTo("#liste-pc", { scale: 0.7 }, { scale: 1, duration: 0.25, ease: "power3.out" }, 0.05);
${[0, 1, 2, 3].map((i) => `      tl.to("#liste-pc", { y: ${i * 95}, duration: 0.18, ease: "power2.inOut" }, ${f2(0.15 + i * 0.45)});
      tl.to("#liste-pc", { keyframes: { x: [0, 10, -6, 0], rotation: [25, 30, 22, 25] }, duration: 0.25, ease: "sine.inOut" }, ${f2(0.33 + i * 0.45)});
      tl.to("#liste-bx${i}", { attr: { fill: "#FFE1E1" }, duration: 0.12, ease: "none" }, ${f2(0.33 + i * 0.45)});
      tl.to("#liste-bx${i}", { attr: { fill: "#ffffff" }, duration: 0.15, ease: "none" }, ${f2(0.47 + i * 0.45)});`).join("\n")}
      tl.to("#liste-pc", { y: 200, x: 60, rotation: 40, duration: 0.3, ease: "power2.inOut" }, 2.0);`));
}

// ================= THEO: a big rubber stamp comes down onto a paper and leaves THEORIE (c11) =================
const PAPERSHEET = (w, h, doodle = "") => SV(w, h, `<path d="M8 8 H${w - 70} L${w - 8} 70 V${h - 8} H8 Z" fill="${PAPER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${w - 70} 8 V70 H${w - 8}" fill="#E8DEC8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[50, 88].map((y, i) => `<path d="${rr(50, y, i ? 300 : 460, 16, 8)}" fill="#D9D2C2"/>`).join("")}${[h - 96, h - 58].map((y, i) => `<path d="${rr(50, y, i ? 380 : 520, 16, 8)}" fill="#D9D2C2"/>`).join("")}${doodle}`);
{
  const p = "theo";
  const [s, d] = S(p);
  const STAMP = SV(600, 330, `<ellipse cx="300" cy="44" rx="74" ry="42" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="M262 30 Q280 16 300 14" fill="none" stroke="#FF9A9A" stroke-width="9" stroke-linecap="round"/>
    <path d="${rr(268, 76, 64, 118, 16)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
    <path d="${rr(20, 190, 560, 90, 18)}" fill="${WOOD_D}" stroke="${K}" stroke-width="8"/><path d="${rr(36, 276, 528, 42, 8)}" fill="${RED}" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Stempel THEORIE", s, d,
    `#theo-pp{${abs(170, 850, 740, 460)}transform-origin:50% 50%;}
     #theo-im{${abs(250, 985, 580, 190)}background:rgba(255,59,59,.10);border-color:${RED};border-width:10px;filter:none;}
     #theo-st{${abs(240, 820, 600, 330)}}`,
    stk(`      <div id="theo-pp" class="STKC">${PAPERSHEET(740, 460)}</div>
${plate("theo-im", 250, 985, 580, 190, "THEORIE", 110, "", RED)}
      <div id="theo-st" class="STKC">${STAMP}</div>`, p),
    `${pop("#theo-pp", 0, 0.88, 0.3, 0, 18)}
      gsap.set("#theo-im", { rotation: -5, opacity: 0 });
      tl.fromTo("#theo-st", { y: -150, opacity: 1 }, { y: 0, duration: 0.2, ease: "power2.in", immediateRender: true }, 0.2);
      tl.set("#theo-im", { opacity: 1 }, 0.4);
${shake("#theo-pp", 0.4, 8, 0.3)}
      tl.to("#theo-st", { y: -170, duration: 0.3, ease: "power2.out" }, 0.55);
      tl.to("#theo-st", { opacity: 0, duration: 0.25, ease: "power1.in" }, 0.7);
      tl.fromTo("#theo-im", { scale: 1.04 }, { scale: 1, duration: 0.2, ease: "power3.out" }, 0.4);`));
}

// ================= ALL: stars, a particle flies as a light streak from the top right onto a planet, soft glow at the impact (c12) =================
{
  const p = "all";
  const [s, d] = S(p);
  const RS = mulberry32(64);
  const stars = Array.from({ length: 8 }, (_, i) => ({ x: Math.round(130 + ((i * 113) % 760) + RS() * 30), y: Math.round(810 + RS() * 300), s: Math.round(26 + RS() * 20), c: i % 2 ? "#fff" : YEL })).filter((st) => !(st.x > 330 && st.y > 900 && st.y < 1150));
  const PLANET = SVC(540, 290, `<defs><clipPath id="all-pcl"><circle cx="270" cy="470" r="340"/></clipPath></defs>
    <circle cx="270" cy="470" r="358" fill="${CYAN}" opacity=".25"/><circle cx="270" cy="470" r="340" fill="#2F7FD6" stroke="${K}" stroke-width="8"/>
    <g clip-path="url(#all-pcl)"><path d="M120 150 C160 120 230 130 250 170 C270 210 220 240 170 232 C120 226 90 180 120 150 Z M330 140 C380 120 450 150 440 200 C432 236 380 250 350 226 C320 204 300 160 330 140 Z M40 250 C80 230 120 250 110 290 L30 290 Z" fill="#4CB86A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
    <path d="M90 200 A340 340 0 0 1 200 142" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/>`);
  scenes.push(scene(p, "Teilchen aus dem All trifft Planet", s, d,
    `#all-pl{${abs(100, 1080, 540, 290)}}
     #all-sk{${abs(360, 790, 600, 440)}}
     #all-rg{${abs(320, 1125, 160, 160)}border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,.9) 0%, rgba(127,231,255,.6) 40%, rgba(127,231,255,0) 70%);opacity:0;}
${stars.map((st, i) => `     #all-s${i}{${abs(st.x, st.y, st.s, st.s)}}`).join("\n")}`,
    stk(`${stars.map((st, i) => `      <div id="all-s${i}" class="spk">${SPARK(st.c)}</div>`).join("\n")}
      <div id="all-pl" class="STKC">${PLANET}</div>
      <div id="all-sk">${STREAKRUN("all-k", 600, 440, 585, 14, 40, 415)}</div>
      <div id="all-rg"></div>`, p),
    `${pop("#all-pl", 0, 0.9, 0.3, 0, 20)}
${stars.map((st, i) => loopKF(`#all-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", 0, d, f2(0.9 + (i % 3) * 0.2))).join("\n")}
      gsap.set("#all-k-hg", { svgOrigin: "585 14" });
${streakRun("all-k", 585, 14, 40, 415, 0.15, 1.15)}
${loopKF("#all-k-hg", "{ scale: [1, 1.3, 1], opacity: [0.45, 0.7, 0.45] }", 0, 1.2, 0.6)}
      tl.to("#all-k-hd", { opacity: 0, duration: 0.3, ease: "power1.out" }, 1.3);
      tl.fromTo("#all-rg", { scale: 0.3, opacity: 0 }, { keyframes: { scale: [0.3, 1.6], opacity: [0.9, 0] }, duration: 0.8, ease: "power1.out", immediateRender: true }, 1.3);
      tl.to(["#all-k-sl", "#all-k-sc"], { opacity: 0.25, duration: 0.6, ease: "power1.out" }, 1.4);`));
}

// ================= BIT: memory chip with a row of bits 0/1 (decoration), a particle streak hits one cell, it flips 0 -> 1 (c13) =================
const CHIPSVG = (w, h, pins) => SV(w, h, `${Array.from({ length: pins }, (_, i) => { const x = Math.round(50 + (i * (w - 100)) / (pins - 1) - 13); return `<path d="${rr(x, 0, 26, 36, 6)}" fill="${METAL}" stroke="${K}" stroke-width="5"/><path d="${rr(x, h - 36, 26, 36, 6)}" fill="${METAL}" stroke="${K}" stroke-width="5"/>`; }).join("")}
  <path d="${rr(10, 26, w - 20, h - 52, 24)}" fill="${CHIP}" stroke="${K}" stroke-width="8"/><circle cx="40" cy="56" r="10" fill="#1A1E33"/>`);
{
  const p = "bit";
  const [s, d] = S(p);
  const bits = ["0", "1", "1", "0", "1", "0", "0", "1"], FL = 5, cx = (i) => 151 + i * 98;
  const b = burst("bit-sp", 8, cx(FL) + 46, 1000, 40, 150, 11, [YEL, "#fff", CYAN], 1);
  scenes.push(scene(p, "Bit-Reihe, ein Bit kippt", s, d,
    `#bit-ch{${abs(130, 870, 820, 300)}}
     #bit-gl{${abs(cx(FL) - 64, 890, 220, 220)}border-radius:50%;background:radial-gradient(circle, rgba(255,210,63,.85) 0%, rgba(255,210,63,.35) 45%, rgba(255,210,63,0) 70%);opacity:0;}
     #bit-c${FL}{transform-origin:50% 50%;}
     #bit-sk{${abs(150, 780, 560, 170)}}`,
    stk(`      <div id="bit-ch" class="STKC">${CHIPSVG(820, 300, 10)}</div>
      <div id="bit-gl"></div>
${bits.map((v, i) => plate(`bit-c${i}`, cx(i), 935, 92, 130, v, 76, `background:${CELL};`, "#fff", i === FL ? `<div id="bit-c${i}-n" style="position:absolute;left:0;top:23px;width:100%;${LBL(76, K)}line-height:78px;opacity:0;">1</div>` : "")).join("\n")}
      <div id="bit-sk">${STREAKRUN("bit-k", 560, 170, 14, 14, 537, 150)}</div>
${b.html}`, p),
    `${pop("#bit-ch", 0, 0.9, 0.3, 0, 18)}
${bits.map((_, i) => `      tl.fromTo("#bit-c${i}", { scale: 0.6 }, { scale: 1, duration: 0.2, ease: "power3.out" }, ${f2(0.04 * i)});`).join("\n")}
      gsap.set("#bit-k-hg", { svgOrigin: "14 14" });
${streakRun("bit-k", 14, 14, 537, 150, 0.15, 0.6)}
      tl.to("#bit-k-hd", { opacity: 0, duration: 0.2, ease: "power1.out" }, 0.75);
      tl.to(["#bit-k-sl", "#bit-k-sc"], { opacity: 0, duration: 0.5, ease: "power1.out" }, 0.8);
      tl.fromTo("#bit-gl", { opacity: 0, scale: 0.6 }, { keyframes: { opacity: [0, 1, 0.55], scale: [0.6, 1.1, 1] }, duration: 0.6, ease: "sine.out", immediateRender: true }, 0.72);
      // the flip: the cell turns over (scaleY), shows 1 on yellow
      tl.to("#bit-c${FL}", { scaleY: 0.05, duration: 0.1, ease: "power2.in" }, 0.75);
      tl.set("#bit-c${FL}-t", { opacity: 0 }, 0.85); tl.set("#bit-c${FL}-n", { opacity: 1 }, 0.85); tl.set("#bit-c${FL}", { backgroundColor: "${YEL}" }, 0.85);
      tl.to("#bit-c${FL}", { scaleY: 1, duration: 0.12, ease: "power2.out" }, 0.85);
${b.js(0.9)}
${loopKF(`#bit-c${FL}`, "{ y: [0, -8, 0] }", 1.1, f2(d - 1.2), 0.5)}`));
}

// ================= ERKL: a curved arrow from the flipped bit to the figure that flies up (c14) =================
{
  const p = "erkl";
  const [s, d] = S(p);
  const P = [[30, 260], [50, 90], [220, 10], [390, 110]];
  const bz = (t) => [0, 1].map((k) => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]);
  let L = 0; for (let i = 1; i <= 200; i++) { const a = bz((i - 1) / 200), c = bz(i / 200); L += Math.hypot(c[0] - a[0], c[1] - a[1]); } L = f2(L + 2);
  const ang = f2((Math.atan2(P[3][1] - P[2][1], P[3][0] - P[2][0]) * 180) / Math.PI);
  const dpath = `M${P[0][0]} ${P[0][1]} C${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`;
  scenes.push(scene(p, "Pfeil vom Bit zur Figur", s, d,
    `#erkl-ch{${abs(120, 1050, 280, 260)}}
     #erkl-p{${abs(600, 1240, 300, 70)}}
     #erkl-fw{${abs(670, 860, 160, 330)}}
     #erkl-fg{${abs(0, 0, 160, 184)}}
     .erkl-ml{position:absolute;top:196px;width:14px;border-radius:7px;background:#fff;}
     #erkl-ar{${abs(270, 820, 420, 300)}}`,
    stk(`      <div id="erkl-ch" class="STKC">${CHIPSVG(280, 260, 3)}</div>
${plate("erkl-c", 210, 1115, 100, 130, "1", 90, `background:${YEL};`, K)}
      <div id="erkl-p" class="STKC">${PLATF(300, 70)}</div>
      <div id="erkl-fw"><div id="erkl-fg" class="STKC">${FIG("erkl-f", { up: true, oh: true })}</div>
        <div id="erkl-ml0" class="erkl-ml" style="left:30px;height:80px;"></div><div id="erkl-ml1" class="erkl-ml" style="left:73px;height:110px;"></div><div id="erkl-ml2" class="erkl-ml" style="left:116px;height:80px;"></div></div>
      <div id="erkl-ar">${SV(420, 300, `<path id="erkl-a0" d="${dpath}" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"/><path id="erkl-a1" d="${dpath}" fill="none" stroke="${YEL}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"/>
        <g id="erkl-ah" transform="translate(${P[3][0]} ${P[3][1]}) rotate(${ang})"><path d="M-34 -26 L6 0 L-34 26" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 -26 L6 0 L-34 26" fill="none" stroke="${YEL}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>`)}</div>`, p),
    `${pop("#erkl-ch", 0, 0.9, 0.3, 0, 18)}
${pop("#erkl-c", 0.05, 0.6, 0.25)}
${pop("#erkl-p", 0, 0.9, 0.25)}
${pop("#erkl-fw", 0.05, 0.8, 0.25)}
      gsap.set("#erkl-ah", { opacity: 0 });
      tl.to(["#erkl-a0", "#erkl-a1"], { attr: { "stroke-dashoffset": 0 }, duration: 0.6, ease: "power2.inOut" }, 0.25);
      tl.to("#erkl-ah", { opacity: 1, duration: 0.08, ease: "none" }, 0.8);
      tl.fromTo("#erkl-c", { backgroundColor: "${YEL}" }, { keyframes: { backgroundColor: ["${YEL}", "#FFF3B0", "${YEL}"] }, duration: 0.6, ease: "sine.inOut", repeat: 2 }, 0.3);
${loopKF("#erkl-fw", "{ y: [0, -16, 0] }", 0.3, f2(d - 0.4), 0.5)}
${loopKF(".erkl-ml", "{ opacity: [0.9, 0.5, 0.9], scaleY: [1, 0.8, 1] }", 0, d, 0.5)}`));
}

// ================= NEIN (punchline): stamp NICHT BEWIESEN slams onto the case paper, shake, dust puffs (c15) =================
{
  const p = "nein";
  const [s, d] = S(p);
  const doodle = `<g transform="translate(120 150)" opacity=".55"><path d="${rr(0, 0, 160, 110, 14)}" fill="none" stroke="#8A8270" stroke-width="6"/><path d="M200 90 C260 20 330 20 380 70" fill="none" stroke="#8A8270" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 16"/><circle cx="440" cy="80" r="40" fill="none" stroke="#8A8270" stroke-width="6"/></g>`;
  const puffs = [[220, 1210], [860, 1150], [240, 930], [850, 900], [540, 1240], [520, 900]];
  scenes.push(scene(p, "Stempel NICHT BEWIESEN", s, d,
    `#nein-pp{${abs(170, 830, 740, 480)}transform-origin:50% 50%;}
     #nein-st{background:rgba(255,59,59,.12);border-color:${RED};border-width:12px;filter:none;}
     .nein-pf{position:absolute;width:56px;height:56px;border-radius:50%;background:#E8E2D4;border:5px solid ${K};opacity:0;}`,
    stk(`      <div id="nein-pp" class="STKC">${PAPERSHEET(740, 480, doodle)}</div>
${puffs.map(([x, y], i) => `      <div id="nein-pf${i}" class="nein-pf" style="left:${x - 28}px;top:${y - 28}px;"></div>`).join("\n")}
${plate("nein-st", 200, 920, 680, 300, "NICHT|BEWIESEN", 110, "", RED)}`, p),
    `${pop("#nein-pp", 0, 0.9, 0.25, 0, 16)}
      gsap.set("#nein-st", { rotation: -6, opacity: 0 });
      tl.fromTo("#nein-st", { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "power2.in", immediateRender: false }, 0.12);
${shake("#nein-pp", 0.28, 12, 0.4)}
${shake("#nein-st", 0.28, 12, 0.4)}
${puffs.map(([x, y], i) => { const dx = f2((x - 540) * 0.12), dy = f2((y - 1070) * 0.15); return `      tl.fromTo("#nein-pf${i}", { scale: 0.4, opacity: 0, x: 0, y: 0 }, { keyframes: { scale: [0.4, 1, 1.2], opacity: [0, 0.9, 0], x: [0, ${dx}], y: [0, ${dy}] }, duration: 0.6, ease: "power1.out", immediateRender: true }, 0.28);`; }).join("\n")}
${loopKF("#nein-st", "{ scale: [1, 1.02, 1] }", 0.8, f2(d - 0.9), 0.7)}`));
}

// ================= OFFEN: a big "?" floats, small dots orbit around it, the figure on its platform looks up (c16) =================
{
  const p = "offen";
  const [s, d] = S(p);
  const dots = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return [f2(180 + Math.cos(a) * 160 - 12), f2(180 + Math.sin(a) * 160 - 12), [CYAN, YEL, "#fff"][i % 3]]; });
  scenes.push(scene(p, "Fragezeichen schwebt", s, d,
    `#offen-p{${abs(140, 1240, 320, 70)}}
     #offen-fg{${abs(220, 1056, 160, 184)}transform-origin:50% 100%;}
     #offen-or{${abs(470, 800, 360, 360)}transform-origin:50% 50%;}
     .offen-o{position:absolute;width:24px;height:24px;border-radius:50%;border:4px solid ${K};}
     #offen-q{${abs(520, 850, 260, 260)}${LBL(170, YEL)}line-height:260px;-webkit-text-stroke:16px ${K};paint-order:stroke fill;transform-origin:50% 60%;}`,
    stk(`      <div id="offen-p" class="STKC">${PLATF(320, 70)}</div>
      <div id="offen-fg" class="STKC">${FIG("offen-f", { lx: 5, ly: -7 })}</div>
      <div id="offen-or">${dots.map(([x, y, c], i) => `<div id="offen-o${i}" class="offen-o" style="left:${x}px;top:${y}px;background:${c};"></div>`).join("")}</div>
      <div id="offen-q">?</div>`, p),
    `${pop("#offen-p", 0, 0.9, 0.25)}
${pop("#offen-fg", 0, 0.85, 0.25)}
      tl.fromTo("#offen-q", { scale: 0.6, rotation: 15 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out" }, 0.05);
${loopKF("#offen-q", "{ y: [0, -16, 0], rotation: [0, -6, 0, 6, 0] }", 0.35, f2(d - 0.45), 1.0)}
      tl.fromTo("#offen-or", { rotation: 0 }, { rotation: ${f2(d * 45)}, duration: ${d}, ease: "none" }, 0);
      tl.fromTo(".offen-o", { scale: 0 }, { scale: 1, duration: 0.25, ease: "power3.out", stagger: 0.05 }, 0.1);
${loopKF("#offen-fg", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= FRAGE + loop: two comment bubbles (planet with a streak vs. a loose plug with a soft spark), then the hook picture again (c17 + c18) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c18[0] - s);
  const bub = (tailRight) => `<path d="M40 8 H340 A32 32 0 0 1 372 40 V240 A32 32 0 0 1 340 272 H${tailRight ? 330 : 120} L${tailRight ? 352 : 60} 322 L${tailRight ? 270 : 180} 272 H40 A32 32 0 0 1 8 240 V40 A32 32 0 0 1 40 8 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`;
  const BL = SV(380, 330, `${bub(false)}<circle cx="160" cy="160" r="66" fill="#2F7FD6" stroke="${K}" stroke-width="7"/><path d="M120 140 C140 120 180 124 186 150 C190 172 160 186 140 176 C120 168 108 152 120 140 Z" fill="#4CB86A" stroke="${K}" stroke-width="4"/>
    <path d="M330 40 L232 112" stroke="${CYAN}" stroke-width="22" stroke-linecap="round" opacity=".45"/><path d="M330 40 L232 112" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="232" cy="112" r="11" fill="#fff" stroke="${CYAN}" stroke-width="5"/>`);
  const BR = SV(380, 330, `${bub(true)}<path d="${rr(40, 110, 110, 100, 18)}" fill="#E6E9F5" stroke="${K}" stroke-width="7"/><circle cx="78" cy="160" r="8" fill="${K}"/><circle cx="112" cy="160" r="8" fill="${K}"/>
    <path d="M330 220 C300 250 250 230 260 190" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/>
    <g id="frage-pg"><path d="M170 150 H194 M170 172 H194" stroke="${METAL_D}" stroke-width="9" stroke-linecap="round"/><path d="${rr(190, 128, 80, 66, 16)}" fill="${ORANGE}" stroke="${K}" stroke-width="7"/></g>
    <g id="frage-sp"><path d="M162 112 Q166 126 180 130 Q166 134 162 148 Q158 134 144 130 Q158 126 162 112 Z" fill="${YEL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`);
  const hookIds = [`#${p}-rp`, `#${p}-tv`, `#${p}-scr`, `#${p}-sk`];
  const own = ["#frage-bl", "#frage-br"];
  scenes.push(scene(p, "Frage und Loop", s, d, hookCss(p) + `
     #frage-bl{${abs(130, 830, 380, 330)}transform-origin:30% 100%;}
     #frage-br{${abs(570, 830, 380, 330)}transform-origin:70% 100%;}`,
    hookBody(p) + `
      <div id="frage-bl" class="frage-stk">${BL}</div>
      <div id="frage-br" class="frage-stk">${BR}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-bl", 0, 0.7, 0.3)}
${pop("#frage-br", 0.15, 0.7, 0.3)}
${loopKF("#frage-bl", "{ y: [0, -10, 0] }", 0.3, f2(LOOP - 0.35), 1.0)}
${loopKF("#frage-br", "{ y: [0, 10, 0] }", 0.45, f2(LOOP - 0.5), 1.0)}
      gsap.set("#frage-sp", { svgOrigin: "162 130" });
${loopKF("#frage-pg", "{ x: [0, 8, 0] }", 0.4, f2(LOOP - 0.45), 0.7)}
${loopKF("#frage-sp", "{ scale: [0.6, 1, 0.6], opacity: [0.5, 1, 0.5] }", 0.4, f2(LOOP - 0.45), 0.7)}
      // loop (${LOOP}): hard switch in one frame - question picture gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: deep space - gradient, soft nebula, twinkling star points, a cratered moon horizon (loop-seamless) =================
{
  const RS = mulberry32(2013);
  const stars = Array.from({ length: 60 }, (_, i) => ({ x: Math.round(20 + RS() * 1040), y: Math.round(20 + RS() * 1580), r: +(1.2 + RS() * 1.6).toFixed(1), g: i % 3 }));
  const ground = "M0 1660 C200 1630 420 1640 600 1655 C800 1672 960 1640 1080 1650 L1080 1920 L0 1920 Z";
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0E1530 0%, #141C44 40%, #1E1F55 72%, #2A2063 100%); }
    #bg-nb0 { position: absolute; left: -200px; top: 900px; width: 800px; height: 600px; background: radial-gradient(ellipse at center, rgba(140,90,220,.28) 0%, rgba(140,90,220,0) 65%); }
    #bg-nb1 { position: absolute; left: 500px; top: 200px; width: 760px; height: 560px; background: radial-gradient(ellipse at center, rgba(70,140,230,.22) 0%, rgba(70,140,230,0) 65%); }
    #bg-gd { position: absolute; left: 0; top: 0; }
    .bg-st { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div><div id="bg-nb0"></div><div id="bg-nb1"></div>
${[0, 1, 2].map((g) => `    <svg id="bg-st${g}" class="bg-st" width="1080" height="1920">${stars.filter((s) => s.g === g).map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#fff" opacity=".75"/>`).join("")}</svg>`).join("\n")}
    <svg id="bg-gd" width="1080" height="1920" viewBox="0 0 1080 1920"><path d="${ground}" fill="#3B3F63"/><path d="M0 1660 C200 1630 420 1640 600 1655 C800 1672 960 1640 1080 1650" fill="none" stroke="#5A5F88" stroke-width="8"/>
      <ellipse cx="150" cy="1740" rx="70" ry="18" fill="#2E3152"/><ellipse cx="430" cy="1810" rx="90" ry="22" fill="#2E3152"/><ellipse cx="300" cy="1880" rx="50" ry="12" fill="#2E3152"/><ellipse cx="560" cy="1720" rx="40" ry="10" fill="#2E3152"/></svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // twinkle: whole periods over the film, so the last frame leads straight back into frame 0
${[0, 1, 2].map((g) => `      tl.fromTo("#bg-st${g}", { opacity: 1 }, { keyframes: { opacity: [1, ${[0.35, 0.5, 0.4][g]}, 1] }, duration: ${(LAST / (6 + g * 2)).toFixed(5)}, ease: "sine.inOut", repeat: ${5 + g * 2} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest, 200 px). "/" line break. "+" glues a word to the one before (no gap): counted as one word.
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Against orphans / over-wide lines (each change keeps the meaning): hook "2013: Ein Bug aus / dem WELTALL?!" (86 px, "?!" in the text face, glued),
// "Plötzlich fliegt / die Figur HOCH.", "Auf eine / höhere Plattform.", "Niemand / weiß, warum.", "Ein Profi / setzt eine / Belohnung aus:",
// "Nachgemacht hat / es niemand so.", "Dann eine / wilde THEORIE:", "kippt ein / einziges BIT / im Speicher.", "Bewiesen? / Bisher NEIN.",
// "Bis heute / ist es ungeklärt.", "Weltall oder / Wackelkontakt? / Was glaubst du?".
const HOOKW = ["2013:", "Ein", "Bug", "aus", "/", "dem", "*WELTALL", "+?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true, cls: "s86" },
  { id: "c02", words: ["Ein", "Speedrun", "in", "/", "Super", "Mario", "64."] },
  { id: "c03", words: ["Live", "im", "Stream."] },
  { id: "c04", words: ["Ein", "Level", "/", "voller", "Zahnräder."] },
  { id: "c05", words: ["Plötzlich", "fliegt", "/", "die", "Figur", "*HOCH."], shake: true },
  { id: "c06", words: ["Auf", "eine", "/", "höhere", "Plattform."] },
  { id: "c07", words: ["Niemand", "/", "weiß,", "warum."] },
  { id: "c08", words: ["Ein", "Profi", "/", "setzt", "eine", "/", "Belohnung", "aus:"] },
  { id: "c09", words: ["*1.000", "Dollar", "/", "fürs", "Nachmachen."], shake: true },
  { id: "c10", words: ["Nachgemacht", "hat", "/", "es", "niemand", "so."] },
  { id: "c11", words: ["Dann", "eine", "/", "wilde", "*THEORIE:"] },
  { id: "c12", words: ["Ein", "Teilchen", "/", "aus", "dem", "All", "+…"] },
  { id: "c13", words: ["kippt", "ein", "/", "einziges", "*BIT", "/", "im", "Speicher."], shake: true },
  { id: "c14", words: ["Das", "würde", "den", "/", "Sprung", "erklären."] },
  { id: "c15", words: ["Bewiesen?", "/", "Bisher", "!NEIN."], shake: true },
  { id: "c16", words: ["Bis", "heute", "/", "ist", "es", "ungeklärt."] },
  { id: "c17", words: ["Weltall", "oder", "/", "Wackelkontakt?", "/", "Was", "glaubst", "du?"], hard: true },
  { id: "c18", words: HOOKW, loop: true, cls: "s86" },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const glue = (w) => w[0] === "+";
  const core = (w) => (glue(w) ? w.slice(1) : w);
  const kind = (w) => (w === "/" ? "br" : "*!".includes(core(w)[0]) && core(w).length > 1 ? core(w)[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? core(w).slice(1) : core(w)).replace(/</g, "&lt;"));
    const nx = c.words[i + 1] === "/" ? c.words[i + 2] : c.words[i + 1];
    const gl = [glue(w) ? "gl" : "", nx && glue(nx) ? "gr" : ""].filter(Boolean).join(" ");
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k] + (gl ? " " + gl : "");
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  let inner = "";
  spans.forEach((sp, i) => { inner += (i && !glue(c.words[i]) ? " " : "") + sp; });
  capHtml += `      <div id="${c.id}" class="cap clip${c.cls ? " " + c.cls : ""}" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner.replace(/ <br\/> /g, "<br/>").replace(/ <br\/>/g, "<br/>").replace(/<br\/> /g, "<br/>")}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (!glue(w)) wc++;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s + 0.02 + n * STG);
    if (!glue(w)) n++;
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      if (c.shake) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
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
  if (!c.hard) capJs += `      tl.to("#${c.id} .g", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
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
    .cap.s86 { font-size: 86px; } /* hook: both lines stay under 920 px without a smaller word gap */
    .w.gl { margin-left: 0; } .w.gr { margin-right: 0; }
    .g { display: inline-block; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.02em; }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 200px; line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 14px 0 #050814; }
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

// ================= Klotz (rig from Folge 1-13; new gag: tin-foil hat against space rays - straightens it, takes it off, shrugs) =================
// eyes always open: no mood closes the lids, no wink. The right arm never points further out than -45 deg (x <= 1000).
// While the front arm straightens the hat, the left arm is hidden; from the moment he takes the hat off he holds it in the left hand (115 deg).
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aL: 70, aR: -45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aL: 55, aR: -45 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aL: 40, aR: -40 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aL: 40, aR: -40 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aL: 40, aR: -40 },
  jawdrop:    { eye: 1.18, ps: 0.55, px: -6, py: -8, bL: -22, bR: -22, tL: -4, tR: -4, mx: 1.1, my: 1.7, jy: 14, g: 0, aL: 60, aR: -45 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aL: 40, aR: -40 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aL: 35, aR: -35 },
  eager:      { eye: 1.08, ps: 1.05, px: -10, py: -6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aL: 40, aR: -40 },
  shrug:      { eye: 1.06, ps: 0.9, px: 12, py: -10, bL: -22, bR: -10, tL: 10, tR: -4, mx: 0.55, my: 0.22, g: 0, aL: 115, aR: -45 },
};
const LOOPK = C.c18[0];
const TILT = f2(C.c12[0] + 0.55), FIX_ON = f2(C.c12[0] + 0.9), FIX_OFF = f2(C.c12[0] + 1.75), HAT_OFF = f2(C.c16[0] + 0.3);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "surprised"], [C.c04[0], "look"], [C.c05[0], "jawdrop"], [C.c06[0], "surprised"], [C.c07[0], "curious"],
  [C.c08[0], "impressed"], [C.c09[0], "eager"], [C.c10[0], "nervous"], [C.c11[0], "surprised"], [C.c12[0], "look"], [C.c13[0], "shock"],
  [C.c14[0], "impressed"], [C.c15[0], "jawdrop"], [C.c16[0], "shrug"], [C.c17[0], "happy"], [LOOPK, "shock"],
];
const armL = (t, def) => (t >= HAT_OFF - 0.35 && t < LOOPK ? 115 : def);

const klotzSvg = `<svg viewBox="0 0 300 330" width="100%" height="100%" overflow="visible">
  <defs>
    <clipPath id="k-clipL"><ellipse cx="108" cy="140" rx="40" ry="46"/></clipPath>
    <clipPath id="k-clipR"><ellipse cx="192" cy="140" rx="40" ry="46"/></clipPath>
  </defs>
  <g id="k-armL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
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
</svg>`;
// Klotz props: the tin-foil hat (crinkled cone, smooth outline) and a front arm that reaches up to the hat brim
const KPROP_HAT = () => SV(150, 120, `<path d="M10 108 C36 100 114 100 140 108 C128 76 100 30 80 10 C76 5 72 5 68 10 C48 32 22 76 10 108 Z" fill="${ALU}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M68 14 L58 60 L30 98 M80 14 L92 56 L122 100 M58 60 L92 56 M42 84 L76 74 L106 82" fill="none" stroke="${ALU_D}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M60 32 C50 52 40 72 30 92" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <path d="M6 108 C40 98 110 98 144 108 C148 116 142 121 132 119 C100 113 50 113 18 119 C8 121 2 116 6 108 Z" fill="#C3CBD9" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="74" cy="9" r="8" fill="${ALU}" stroke="${K}" stroke-width="4"/>`);
const KPROP_FIX = () => SV(110, 220, `<path d="M42 200 C30 150 44 112 64 90" fill="none" stroke="#7A2E00" stroke-width="40" stroke-linecap="round"/><path d="M42 200 C30 150 44 112 64 90" fill="none" stroke="#F06A0C" stroke-width="28" stroke-linecap="round"/>
  <circle cx="68" cy="84" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/>`);
let kJs = "";
const setMood = (m, t, dur) => {
  const p = { ...M[m] };
  p.aL = armL(t, p.aL);
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.04)});
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
};
// the same pose set instantly (tl.set) at t: used for the loop frame, so face and arms equal frame 0 in that very frame
const setMoodNow = (m, t) => {
  const p = { ...M[m] };
  p.aL = armL(t, p.aL);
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
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-fix", { opacity: 0, scale: 0.6, transformOrigin: "40% 90%" });
      gsap.set("#k-hat", { x: 0, y: 0, rotation: 0, opacity: 1, transformOrigin: "50% 90%" });
      gsap.set(["#k-armL", "#k-armR"], { opacity: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob: an even number of half-cycles up to the loop frame (back at 0 there, as in frame 0), then the same bob again from the loop on
      tl.fromTo("#k-bob", { y: 0 }, { y: -12, duration: ${f2(LOOPK / 78)}, ease: "sine.inOut", yoyo: true, repeat: 77 }, 0);
      tl.fromTo("#k-bob", { y: 0 }, { y: -12, duration: ${f2(LOOPK / 78)}, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${LOOPK});
      // hook: shocked jump (the hat jumps along), a sweat drop
      tl.to("#k-wrap", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.06, 1], scaleX: [1, 1.07, 0.97, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22); // at the loop the frame-0 face and arms are set in the loop frame itself
}
kJs += `      // GAG 1 (${TILT}): the particle flies by - the tin-foil hat slips askew; (${FIX_ON}) he straightens it with his hand and presses it on
      tl.to("#k-hat", { rotation: 14, x: 8, duration: 0.2, ease: "power2.out" }, ${TILT});
      tl.set("#k-armL", { opacity: 0 }, ${FIX_ON});
      tl.to("#k-fix", { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out" }, ${FIX_ON});
      tl.to("#k-hat", { rotation: 0, x: 0, duration: 0.25, ease: "power2.inOut" }, ${f2(FIX_ON + 0.15)});
      tl.to("#k-hat", { keyframes: { y: [0, 6, 0, 4, 0] }, duration: 0.5, ease: "sine.inOut" }, ${f2(FIX_ON + 0.4)});
      tl.to("#k-fix", { opacity: 0, scale: 0.6, duration: 0.15, ease: "power2.in" }, ${f2(FIX_OFF - 0.15)});
      tl.set("#k-armL", { opacity: 1 }, ${FIX_OFF});
      // GAG 2 (${HAT_OFF}): "ungeklaert" - he takes the hat off (it ends in his raised left hand) and shrugs twice
      tl.to("#k-hat", { x: -151, y: 135, rotation: -20, duration: 0.35, ease: "power2.inOut" }, ${HAT_OFF});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.02, 1, 0.93, 1.02, 1] }, duration: 0.9, ease: "sine.inOut" }, ${f2(HAT_OFF + 0.35)});
      tl.to("#k-wrap", { keyframes: { y: [0, -10, 0, -10, 0] }, duration: 0.9, ease: "sine.inOut" }, ${f2(HAT_OFF + 0.35)});
      tl.to("#k-hat", { keyframes: { rotation: [-20, -12, -20] }, duration: 0.8, ease: "sine.inOut", repeat: ${Math.max(0, Math.floor((LOOPK - HAT_OFF - 0.5) / 0.8) - 1)} }, ${f2(HAT_OFF + 0.4)});
      // loop (${LOOPK}): hat back on the head, front arm off, both arms back, frame-0 shock pose with the jump
      tl.set("#k-hat", { x: 0, y: 0, rotation: 0, opacity: 1 }, ${LOOPK});
      tl.set("#k-fix", { opacity: 0, scale: 0.6 }, ${LOOPK});
      tl.set(["#k-armL", "#k-armR"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1 }, ${LOOPK});
      tl.to("#k-wrap", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, ${f2(LOOPK + 0.3)});
`;
// moon rock under Klotz (viewBox 360 x 140): a smooth blob with craters
const MOONROCK = SV(360, 140, `<path d="M24 122 C8 78 56 44 118 48 C160 22 232 24 272 48 C330 52 360 92 340 124 C300 138 64 138 24 122 Z" fill="#8C93AE" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <ellipse cx="110" cy="92" rx="26" ry="11" fill="#6F7694"/><ellipse cx="220" cy="74" rx="20" ry="8" fill="#6F7694"/><ellipse cx="270" cy="108" rx="30" ry="10" fill="#6F7694"/><path d="M70 70 C100 56 140 54 170 58" fill="none" stroke="#B4BAD0" stroke-width="7" stroke-linecap="round"/>`);
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-pod { position: absolute; left: 640px; top: 1730px; width: 360px; height: 140px; }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-hat { position: absolute; left: 55px; top: -60px; width: 150px; height: 120px; }
    #k-fix { position: absolute; left: 0px; top: -40px; width: 110px; height: 220px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-pod">${MOONROCK}</div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${klotzSvg}
      <div id="k-hat" class="k-prop">${KPROP_HAT()}</div>
      <div id="k-fix" class="k-prop">${KPROP_FIX()}</div>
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
  [0.0, "impact", 0.3], [0.0, "zap", 0.45], [0.1, "launch", 0.3], [0.2, "shimmer", 0.3], [0.3, "boing", 0.25], [0.35, "crinkle", 0.25],
  [c("c02"), "pop1", 0.4], [c("c02") + 0.1, "ticks", 0.35], [c("c02") + 0.15, "pop2", 0.3], [c("c02") + 0.45, "jump", 0.3], [c("c02") + 1.05, "jump", 0.3], [c("c02") + 1.4, "ticks", 0.3],
  [c("c03"), "ping", 0.4], [c("c03"), "hum", 0.3], ...[0.2, 0.48, 0.76, 1.04].map((x) => [c("c03") + x, "chat", 0.35]),
  [c("c04"), "ratchet", 0.35], [c("c04") + 0.1, "pop2", 0.3], ...[0.5, 1.0, 1.5].map((x) => [c("c04") + x, "tock", 0.35]),
  [c("c05"), "pop1", 0.35], [c("c05") + 0.3, "boing", 0.25], [c("c05") + 0.45, "launch", 0.45], [c("c05") + 0.5, "sparkle", 0.3], [c("c05") + 0.5, "zoom", 0.25],
  [c("c06"), "whoosh2", 0.35], [c("c06") + 0.3, "land", 0.45], ...[0.45, 0.6, 0.75].map((x, i) => [c("c06") + x, i % 2 ? "pop2" : "pop1", 0.3]),
  [c("c07"), "hmm", 0.35], [c("c07") + 0.15, "swish", 0.3], [c("c07") + 0.85, "swish", 0.3],
  ...[0, 0.3, 0.6].map((x) => [c("c08") + x, "drop", 0.4]), [c("c08") + 0.1, "paper", 0.25], [c("c08") + 1.0, "sparkle", 0.3], [c("c08") + 1.05, "coin", 0.3],
  ...[0, 1, 2, 3, 4, 5].map((i) => [c("c09") + 0.15 + i * 0.1, "drop", 0.3]), [c("c09") + 0.8, "cash", 0.45], ...[0, 2, 4].map((i) => [c("c09") + 0.85 + i * 0.08, "coin", 0.25]),
  ...[0, 1, 2, 3].map((i) => [c("c10") + 0.33 + i * 0.45, "scribble", 0.3]), [c("c10") + 2.0, "error", 0.25],
  [c("c11") + 0.15, "whoosh2", 0.3], [c("c11") + 0.4, "stamp", 0.5], [c("c11") + 0.42, "paper", 0.3],
  [c("c12") + 0.15, "zap", 0.5], [c("c12") + 0.3, "shimmer", 0.3], [TILT, "crinkle", 0.4], [f2(FIX_ON + 0.15), "crinkle", 0.35], [c("c12") + 1.3, "thud", 0.25], [c("c12") + 1.3, "shine", 0.3],
  [c("c13") + 0.15, "zap", 0.4], [c("c13") + 0.75, "blip", 0.45], [c("c13") + 0.9, "sparkle", 0.3],
  [c("c14"), "pop1", 0.35], [c("c14") + 0.25, "zoom", 0.3], [c("c14") + 0.8, "ding", 0.3],
  [c("c15") + 0.26, "stamp", 0.55], [c("c15") + 0.28, "impact", 0.4], [c("c15") + 0.6, "womp", 0.35],
  [c("c16"), "shimmer", 0.2], [HAT_OFF, "crinkle", 0.4], [c("c16") + 0.7, "hmm", 0.35],
  [c("c17"), "pop1", 0.4], [c("c17") + 0.15, "pop2", 0.3], [c("c17") + 0.4, "chat", 0.3], ...[0.6, 1.3, 2.0].map((x) => [c("c17") + x, "click", 0.25]),
  [LOOPK - 0.15, "whoosh2", 0.4], [LOOPK, "impact", 0.3], [LOOPK, "zap", 0.4], [LOOPK + 0.1, "launch", 0.25],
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
      <audio id="music-space" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", c("c15"), "musicgap", f2(c("c15") - 0.3));
