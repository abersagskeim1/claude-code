// Generator for Folge 15 "Sealand - ein Land auf einer Plattform" (Staffel 2): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-14 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digits with a 16 px outline, plates for platefit,
// number plates appear as a whole, Klotz's bob ends at the loop exactly in the frame-0 pose.
// New in Folge 15: North Sea. Own vector drawings: a platform on two thick concrete pillars with a hut and a mast,
// an own fantasy flag (split diagonally white/orange with a small black circle; NOT the real Sealand flag, like no real flag), a floating crown,
// smooth scrolling wave strips (SVG paths), a seagull, compass with an N plate, coastline with a lighthouse, dashed
// distance line "12 km", a blueprint with a line drawing that draws itself + "1943", a hat-and-suitcase symbol figure
// (no face) climbing a ladder + calendar "1967", crown with rotating rays + flag hoist, wooden sign SEALAND, a perforated
// stamp with a postmark and a passport silhouette, shadow figures with suitcases on the deck (no weapons, no fight),
// the flag goes up again, a swinging ship's bell, a diplomat's briefcase "BOTSCHAFT" with a raised bowler hat,
// a brass porthole with a zoom out onto the tiny platform, a round knob stamp "NICHT ANERKANNT" on a globe card,
// a browser window with a certificate "ADELSTITEL" and a cart button clicked by a cursor, a crown on a velvet cushion + "?".
// Klotz gag: he sits in a small inflatable boat (frame 0 and end), paddles at "Besuch", puts on a paper crown at
// "Adelstitel" - and a broad foam wave sloshes over the boat (touching him only 32.8-33.8 s) and leaves him wet.
// All scene graphics stay in x 100-980 (Ken Burns 1.03 keeps them inside 80-1000) and in y 770-1360 (under the captions, above Klotz).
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
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", ORANGE = "#FF7A1A", PAPER = "#FFF8E8";
const METAL = "#9AA3C0", METAL_D = "#5D6688", BRASS = "#E3A83B", BRASS_D = "#A8701C", WOOD = "#B07A45", WOOD_D = "#6E4524";
const SEA = "#4F7396", SEA_D = "#35536F", SEA_L = "#8FAFCB", FOAM = "#E3EEF6", CONC = "#B3B5BF", CONC_D = "#7C7F8E", RUST = "#D0703F";
const TEAL = "#17A99B", TEAL_D = "#0E7368", GOLD = "#F5C242", GOLD_D = "#B8861B", SHADOW = "#1A1F3A", SHADOW_L = "#4A5480", BLUEP = "#2C6CC4";

// ================= timing: one row per caption; cuts on whole tenths =================
// a caption with n words needs n x 0.35 s (min 1.1 s) fully readable + the word pop-in + the exit
const CD = [["c01", 2.4], ["c02", 2.0], ["c03", 2.4], ["c04", 2.0], ["c05", 2.4], ["c06", 2.8], ["c07", 1.6], ["c08", 2.0], ["c09", 2.4],
  ["c10", 2.4], ["c11", 2.0], ["c12", 2.6], ["c13", 2.4], ["c14", 2.0], ["c15", 2.8], ["c16", 2.8], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, nord: C.c02, kueste: C.c03, bau: C.c04, einzug: C.c05, fuerst: C.c06, name: C.c07, marke: C.c08, besetz: C.c09,
  zurueck: C.c10, besuch: C.c11, diplo: C.c12, meer: C.c13, stempel: C.c14, titel: C.c15, frage: [C.c16[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawings (own designs, flat vector) =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SVC = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
// rounded rectangle as one smooth path (arcs at the corners)
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;

// ---------- fantasy flag: split diagonally (white upper hoist / orange lower fly), small black circle in the middle; checked against real flags
// (Bhutan = yellow/orange with a dragon, Sealand = red/white/black band, Japan/Niger/India = no diagonal) - it resembles none. Two cloth shapes with the same commands (GSAP morphs them) ----------
const FLAG_A = ["M78 30 C122 14 174 46 222 30 L222 120 C174 136 122 104 78 120 Z", "M222 30 L222 120 C174 136 122 104 78 120 Z"];
const FLAG_B = ["M78 30 C122 46 174 14 222 30 L222 120 C174 104 122 136 78 120 Z", "M222 30 L222 120 C174 104 122 136 78 120 Z"];
const FLAGG = (p) => `<g id="${p}-fl"><path id="${p}-fa" d="${FLAG_A[0]}" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path id="${p}-fb" d="${FLAG_A[1]}" fill="${ORANGE}"/><path id="${p}-fo" d="${FLAG_A[0]}" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="150" cy="75" r="11" fill="${K}"/></g>`;
const flutter = (p, t0, d, per0 = 0.5) => { const n = Math.max(1, Math.round(d / per0)), h = f2(d / n / 2);
  return [["fa", 0], ["fo", 0], ["fb", 1]].map(([k, i]) => `      tl.fromTo("#${p}-${k}", { attr: { d: "${FLAG_A[i]}" } }, { attr: { d: "${FLAG_B[i]}" }, duration: ${h}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1}, immediateRender: false }, ${t0});`).join("\n"); };
// ---------- platform on two thick concrete pillars (viewBox 560 x 660): hut, railing, mast; flag optional ----------
const PLATIN = (p, o = {}) => `
  <path d="${rr(110, 326, 92, 334, 20)}" fill="${CONC}" stroke="${K}" stroke-width="8"/><path d="${rr(358, 326, 92, 334, 20)}" fill="${CONC}" stroke="${K}" stroke-width="8"/>
  ${[420, 510, 590].map((y) => `<path d="M116 ${y} Q156 ${y + 14} 196 ${y} M364 ${y} Q404 ${y + 14} 444 ${y}" fill="none" stroke="${CONC_D}" stroke-width="7" stroke-linecap="round"/>`).join("")}
  <path d="M130 350 V640 M378 350 V640" stroke="#fff" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"/>
  <path d="M40 216 H290 M40 262 V216 M110 262 V216 M180 262 V216 M250 262 V216" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <path d="M300 156 Q400 104 500 156 Z" fill="${RUST}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(308, 150, 184, 114, 12)}" fill="#E9E3D2" stroke="${K}" stroke-width="8"/>
  <path d="${rr(334, 186, 50, 78, 10)}" fill="${SEA_D}" stroke="${K}" stroke-width="6"/><path d="${rr(410, 180, 58, 44, 10)}" fill="#FFE9A8" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 258, 520, 76, 16)}" fill="${CONC}" stroke="${K}" stroke-width="8"/><path d="${rr(36, 306, 488, 14, 7)}" fill="${CONC_D}" opacity=".6"/>
  <path d="M72 262 V26" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M72 258 V30" stroke="${METAL}" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="20" r="10" fill="${GOLD}" stroke="${K}" stroke-width="5"/>
  ${o.flag === false ? "" : FLAGG(p)}`;
const PLAT = (p, o) => SV(560, 660, PLATIN(p, o));
// ---------- crown (viewBox 240 x 170) ----------
const CROWNIN = (id = "") => `<g${id ? ` id="${id}"` : ""}><path d="M24 140 L14 46 L70 92 L120 22 L170 92 L226 46 L216 140 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(18, 128, 204, 34, 12)}" fill="${GOLD_D}" stroke="${K}" stroke-width="7"/>
  <circle cx="14" cy="42" r="12" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="120" cy="18" r="13" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="226" cy="42" r="12" fill="#fff" stroke="${K}" stroke-width="5"/>
  <circle cx="70" cy="145" r="9" fill="${RED}" stroke="${K}" stroke-width="4"/><circle cx="120" cy="145" r="10" fill="${TEAL}" stroke="${K}" stroke-width="4"/><circle cx="170" cy="145" r="9" fill="${RED}" stroke="${K}" stroke-width="4"/>
  <path d="M48 110 L44 74" stroke="#FFF1B8" stroke-width="8" stroke-linecap="round"/></g>`;
const CROWN = () => SV(240, 170, CROWNIN());
// ---------- seagull (viewBox 140 x 70): two smooth wing arcs, the wings flap by a morph ----------
const GULL_A = "M8 40 C30 10 56 12 70 38 C84 12 110 10 132 40 C110 26 86 28 70 48 C54 28 30 26 8 40 Z";
const GULL_B = "M8 22 C30 30 56 34 70 40 C84 34 110 30 132 22 C112 40 88 46 70 52 C52 46 28 40 8 22 Z";
const GULL = (p) => SV(140, 70, `<path id="${p}-gw" d="${GULL_A}" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="70" cy="44" r="7" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M70 50 L76 56 L66 56 Z" fill="${YEL}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`);
const gullFlap = (p, t0, d, per0 = 0.4) => { const n = Math.max(1, Math.round(d / per0)), h = f2(d / n / 2);
  return `      tl.fromTo("#${p}-gw", { attr: { d: "${GULL_A}" } }, { attr: { d: "${GULL_B}" }, duration: ${h}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1}, immediateRender: false }, ${t0});`; };
// ---------- wave strip (clipped svg, rows of smooth crests; each row scrolls one wavelength per period inside the svg, so the box never moves) ----------
const wavePath = (w, y, L, a, h) => { let d = `M${-L} ${y} Q${-L + L / 4} ${y - a} ${-L + L / 2} ${y}`; for (let x = -L + L / 2; x < w + L; x += L / 2) d += ` T${x + L / 2} ${y}`; return d + ` L${w + L} ${h + 20} L${-L} ${h + 20} Z`; };
const WAVES = (p, w, h, rows) => SVC(w, h, `<defs><linearGradient id="${p}-wm" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".1" stop-color="#fff" stop-opacity="1"/><stop offset=".9" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="${p}-wv2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".55" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="${p}-mk" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#${p}-wm)"/></mask>
  <mask id="${p}-mv" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#${p}-wv2)"/></mask></defs>
  <g mask="url(#${p}-mk)"><g mask="url(#${p}-mv)">${rows.map((r, i) => `<g id="${p}-wg${i}"><path d="${wavePath(w, r.y, r.L, r.a, h)}" fill="${r.c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${wavePath(w, r.y + 16, r.L, r.a * 0.6, h).split(" L")[0]}" fill="none" stroke="${FOAM}" stroke-width="5" stroke-linecap="round" opacity=".55"/></g>`).join("")}</g></g>`);
const waveRun = (p, rows, t0, d) => rows.map((r, i) => { const n = Math.max(1, Math.round(d / r.per)), per = f2(d / n), dir = i % 2 ? -1 : 1;
  return `      tl.fromTo("#${p}-wg${i}", { x: 0 }, { x: ${dir * r.L}, duration: ${per}, ease: "none", repeat: ${n - 1}, immediateRender: ${t0 === 0} }, ${t0});`; }).join("\n");
const WROWS = [{ y: 40, L: 172, a: 16, c: SEA_L, per: 1.2 }, { y: 70, L: 200, a: 18, c: SEA, per: 1.0 }];
// ---------- symbol person: bowler hat + coat silhouette + suitcase, no face (viewBox 120 x 180) ----------
const PERSON = (col = "#2B3358", hat = K, case_ = WOOD) => SV(120, 180, `<path d="M30 176 C22 120 26 84 60 76 C94 84 98 120 90 176 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M34 52 C34 18 86 18 86 52 Z" fill="${hat}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M22 54 C40 46 80 46 98 54 C80 62 40 62 22 54 Z" fill="${hat}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60 60 C74 60 78 70 74 78 L46 78 C42 70 46 60 60 60 Z" fill="${col}" stroke="${K}" stroke-width="5"/>
  <path d="M94 128 C100 118 112 118 114 128" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="${rr(80, 128, 40, 44, 8)}" fill="${case_}" stroke="${K}" stroke-width="6"/>`);
const SHADOWP = () => PERSON(SHADOW, SHADOW, "#3A2F2A");

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;`;
const NUMDOT = (t) => t.replace(/(\d)\.(\d)/g, '$1<span class="nd" style="display:inline-block;margin:0 0.08em;">.</span>$2');
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map(NUMDOT).join("<br/>")}</div></div>`;
};
const stk = (s, p) => s.replace(/STKC/g, p + "-stk");
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out" }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)" }, ${at});` : "");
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
// line drawing helper: paths with pathLength=1 drawn from 0 to 1
const drawIn = (sel, at, d) => `      tl.fromTo("${sel}", { attr: { "stroke-dashoffset": 1.1 } }, { attr: { "stroke-dashoffset": 0 }, duration: ${d}, ease: "power1.inOut", immediateRender: true }, ${at});`;
const DL = ` pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"`;

// ================= HOOK picture (frame 0 = thumbnail motif): platform on two pillars in the sea, fantasy flag flutters, a crown floats above, a gull =================
const hookCss = (p) => `
   #${p}-pf{${abs(170, 702, 560, 660)}}
   #${p}-cr{${abs(720, 715, 240, 170)}transform-origin:50% 50%;}
   #${p}-gl{${abs(790, 1030, 140, 70)}}
   #${p}-wv{${abs(110, 1270, 860, 140)}}`;
const hookBody = (p) => stk(`      <div id="${p}-pf" class="STKC">${PLAT(p)}</div>
      <div id="${p}-cr" class="STKC">${CROWN()}</div>
      <div id="${p}-gl">${GULL(p)}</div>
      <div id="${p}-wv">${WAVES(p, 860, 140, WROWS)}</div>`, p);
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece use the same start values; whole periods)
const hookIdle = (p, t0, d) => `${flutter(p, t0, d, 0.6)}
${loopKF(`#${p}-cr`, "{ y: [0, -14, 0], rotation: [0, 3, 0] }", t0, d, 1.2, ", immediateRender: false")}
${loopKF(`#${p}-gl`, "{ y: [0, -12, 0] }", t0, d, 0.6, ", immediateRender: false")}
${gullFlap(p, t0, d, 0.3)}
${waveRun(p, WROWS, t0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Plattform auf zwei Saeulen im Meer, Fantasie-Flagge, Krone", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= NORD: compass with an N plate above, the needle swings to north, three wave rows (c02) =================
{
  const p = "nord";
  const [s, d] = S(p);
  const ticks = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r0 = i % 4 ? 96 : 84; return `<path d="M${f2(140 + Math.cos(a) * r0)} ${f2(140 + Math.sin(a) * r0)} L${f2(140 + Math.cos(a) * 108)} ${f2(140 + Math.sin(a) * 108)}" stroke="${K}" stroke-width="${i % 4 ? 4 : 8}" stroke-linecap="round"/>`; }).join("");
  const COMP = SV(280, 280, `<circle cx="140" cy="140" r="132" fill="${BRASS}" stroke="${K}" stroke-width="8"/><circle cx="140" cy="140" r="112" fill="${CREAM}" stroke="${K}" stroke-width="6"/>${ticks}
    <g id="nord-nd"><path d="M140 52 L160 140 L120 140 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M140 228 L160 140 L120 140 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
    <circle cx="140" cy="140" r="12" fill="${METAL_D}" stroke="${K}" stroke-width="5"/>`);
  const rows = [{ y: 40, L: 180, a: 18, c: SEA_L, per: 1.0 }, { y: 100, L: 220, a: 20, c: SEA, per: 0.8 }, { y: 160, L: 200, a: 18, c: SEA_D, per: 1.0 }];
  scenes.push(scene(p, "Kompass mit N, Wellen der Nordsee", s, d,
    `#nord-cp{${abs(400, 760, 280, 280)}transform-origin:50% 50%;}
     #nord-wv{${abs(110, 1060, 860, 290)}}`,
    stk(`      <div id="nord-wv">${WAVES(p, 860, 290, rows)}</div>
      <div id="nord-cp" class="STKC">${COMP}</div>
${plate("nord-n", 710, 800, 130, 130, "N", 90, `background:${RED};`, "#fff")}`, p),
    `${pop("#nord-cp", 0, 0.8, 0.3, 0, 16)}
${pop("#nord-n", 0.15, 0.7, 0.25)}
      gsap.set("#nord-nd", { svgOrigin: "140 140" });
      tl.fromTo("#nord-nd", { rotation: 70 }, { keyframes: { rotation: [70, -25, 14, -6, 0] }, duration: 1.2, ease: "sine.inOut", immediateRender: true }, 0.1);
${waveRun(p, rows, 0, d)}`));
}

// ================= KUESTE: coastline with a lighthouse (England), dashed distance line to a mini platform, plate "12 km" (c03) =================
{
  const p = "kueste";
  const [s, d] = S(p);
  const LAND = SV(360, 520, `<path d="M8 8 H240 C300 70 236 150 290 232 C344 314 250 400 300 512 H8 Z" fill="#6BBF59" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M240 8 C300 70 236 150 290 232 C344 314 250 400 300 512" fill="none" stroke="#F2D28B" stroke-width="14" stroke-linecap="round" transform="translate(-14 0)"/>
    <path d="${rr(150, 210, 70, 60, 8)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M140 214 L185 180 L230 214 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${rr(60, 330, 70, 56, 8)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M50 334 L95 300 L140 334 Z" fill="${RUST}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M200 430 L212 330 H248 L260 430 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M207 390 H253 M209 360 H251" stroke="${RED}" stroke-width="14"/>
    <path d="${rr(206, 300, 48, 32, 8)}" fill="${YEL}" stroke="${K}" stroke-width="6"/><path d="M200 300 Q230 278 260 300 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
  const LINE = SV(340, 70, `<path d="M30 35 H310" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-dasharray="26 22"/><path d="M30 35 H310" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="26 22"/>
    <path d="M40 14 L14 35 L40 56" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 14 L14 35 L40 56" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M300 14 L326 35 L300 56" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M300 14 L326 35 L300 56" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`);
  const rows = [{ y: 30, L: 160, a: 14, c: SEA, per: 1.2 }];
  scenes.push(scene(p, "Kuestenlinie England, 12 km zur Plattform", s, d,
    `#kueste-ld{${abs(110, 810, 360, 520)}transform-origin:0% 50%;}
     #kueste-pf{${abs(790, 990, 180, 212)}transform-origin:50% 100%;}
     #kueste-ln{${abs(455, 1050, 340, 70)}clip-path:inset(0 100% 0 0);}
     #kueste-wv{${abs(480, 1220, 490, 120)}}`,
    stk(`      <div id="kueste-wv">${WAVES(p, 490, 120, rows)}</div>
      <div id="kueste-ld" class="STKC">${LAND}</div>
      <div id="kueste-pf" class="STKC">${PLAT(p)}</div>
      <div id="kueste-ln" class="STKC">${LINE}</div>
${plate("kueste-en", 120, 812, 340, 150, "England", 80)}
${plate("kueste-km", 485, 1130, 290, 120, "12 km", 90, `background:${TEAL};`, "#fff")}`, p),
    `${pop("#kueste-ld", 0, 0.9, 0.3)}
${pop("#kueste-en", 0.1, 0.8, 0.25, 0, 14)}
${pop("#kueste-pf", 0.1, 0.8, 0.3)}
      tl.fromTo("#kueste-ln", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power2.inOut", immediateRender: true }, 0.35);
      // the distance plate appears as a whole
      tl.fromTo("#kueste-km", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.75);
${flutter(p, 0, d, 0.6)}
${waveRun(p, rows, 0, d)}`));
}

// ================= BAU: blueprint with a self-drawing line plan of the platform, dimension line, plate 1943 (c04) =================
{
  const p = "bau";
  const [s, d] = S(p);
  const grid = Array.from({ length: 19 }, (_, i) => `<path d="M${30 + i * 40} 60 V500" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>`).join("") + Array.from({ length: 11 }, (_, i) => `<path d="M20 ${80 + i * 40} H800" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>`).join("");
  const W = `fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;
  const plan = [
    `M150 460 V300 M200 460 V300 M330 460 V300 M380 460 V300`,
    `M100 300 H430 V250 H100 Z`,
    `M260 250 V170 H400 V250 M250 176 Q330 140 410 176`,
    `M120 250 V120`,
    `M90 486 H460 M90 474 V498 M460 474 V498`,
  ];
  const BP = SV(820, 540, `<path d="${rr(10, 30, 800, 500, 16)}" fill="${BLUEP}" stroke="${K}" stroke-width="8"/>${grid}
    <path d="${rr(2, 6, 816, 50, 25)}" fill="#5A90DC" stroke="${K}" stroke-width="8"/><path d="M30 22 H790" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round"/>
    ${plan.map((dd, i) => `<path id="bau-d${i}" d="${dd}" ${W}${DL}/>`).join("")}
    <path id="bau-d5" d="M520 120 H760 M520 170 H700 M520 220 H740" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"${DL}/>`);
  scenes.push(scene(p, "Blaupause der Plattform, 1943", s, d,
    `#bau-bp{${abs(130, 790, 820, 540)}transform-origin:50% 0%;}`,
    stk(`      <div id="bau-bp" class="STKC">${BP}</div>
${plate("bau-yr", 680, 1180, 240, 120, "1943", 90, `background:${RED};`, "#fff")}`, p),
    `${pop("#bau-bp", 0, 0.9, 0.3, 0, 18)}
${[0, 1, 2, 3, 4, 5].map((i) => drawIn(`#bau-d${i}`, f2(0.2 + i * 0.14), 0.35)).join("\n")}
      // the year plate appears as a whole
      tl.fromTo("#bau-yr", { scale: 0.6, opacity: 0, rotation: -8 }, { scale: 1, opacity: 1, rotation: -4, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.7);`));
}

// ================= EINZUG: a symbol man (hat, coat, suitcase; no face) climbs a ladder onto the platform; calendar 1967 (c05) =================
{
  const p = "einzug";
  const [s, d] = S(p);
  const LADDER = SV(80, 340, `<path d="M14 6 V336 M66 6 V336" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M14 6 V336 M66 6 V336" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M14 ${30 + i * 42} H66" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M14 ${30 + i * 42} H66" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/>`).join("")}`);
  scenes.push(scene(p, "Mann mit Hut und Koffer klettert auf die Plattform, 1967", s, d,
    `#einzug-pf{${abs(450, 800, 476, 561)}transform-origin:50% 100%;}
     #einzug-ld{${abs(462, 1005, 80, 340)}}
     #einzug-mn{${abs(442, 1150, 120, 180)}}`,
    stk(`      <div id="einzug-pf" class="STKC">${PLAT(p, { flag: false })}</div>
      <div id="einzug-ld" class="STKC">${LADDER}</div>
      <div id="einzug-mn" class="STKC">${PERSON()}</div>
${plate("einzug-yr", 130, 880, 260, 150, "1967", 100, `background:${RED};`, "#fff")}`, p),
    `${pop("#einzug-pf", 0, 0.9, 0.3)}
${pop("#einzug-ld", 0.05, 0.9, 0.25)}
${pop("#einzug-mn", 0.1, 0.8, 0.25)}
      // the calendar plate appears as a whole
      tl.fromTo("#einzug-yr", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.15);
      // climb: rung by rung up, then a step onto the deck
${[0, 1, 2, 3].map((i) => `      tl.to("#einzug-mn", { y: ${-(i + 1) * 83}, duration: 0.2, ease: "power2.out" }, ${f2(0.35 + i * 0.24)});`).join("\n")}
      tl.to("#einzug-mn", { x: 110, duration: 0.3, ease: "power2.inOut" }, 1.35);
      tl.to("#einzug-mn", { keyframes: { rotation: [0, 4, -3, 0] }, duration: 0.4, ease: "sine.inOut" }, 1.7);`));
}

// ================= FUERST: rays rotate behind a big crown, the fantasy flag is hoisted on a mast, sparkles (c06) =================
{
  const p = "fuerst";
  const [s, d] = S(p);
  const rays = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, b = a + 0.16, R = 290;
    return `<path d="M0 0 L${f2(Math.cos(a) * R)} ${f2(Math.sin(a) * R)} A${R} ${R} 0 0 1 ${f2(Math.cos(b) * R)} ${f2(Math.sin(b) * R)} Z" fill="${YEL}" opacity=".28"/>`; }).join("");
  const MAST = SV(180, 560, `<path d="M30 550 V20" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M30 546 V24" stroke="${METAL}" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="14" r="10" fill="${GOLD}" stroke="${K}" stroke-width="5"/>
    <path d="M30 40 H6 V540 H30" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
    <g id="fuerst-fh" transform="translate(-44 0)">${FLAGG(p)}</g>`);
  const b = burst("fuerst-sp", 8, 540, 1020, 44, 230, 7, [YEL, "#fff", TEAL], 0.8);
  scenes.push(scene(p, "Krone ploppt, Flagge wird gehisst", s, d,
    `#fuerst-ry{${abs(240, 770, 600, 580)}}
     #fuerst-cr{${abs(340, 900, 400, 284)}transform-origin:50% 60%;}
     #fuerst-ms{${abs(800, 790, 180, 560)}}`,
    stk(`      <div id="fuerst-ry">${SVC(600, 580, `<g transform="translate(300 290)"><g id="fuerst-rg">${rays}</g></g>`)}</div>
      <div id="fuerst-ms" class="STKC">${MAST}</div>
      <div id="fuerst-cr" class="STKC">${CROWN()}</div>
${b.html}`, p),
    `      gsap.set("#fuerst-rg", { svgOrigin: "0 0" });
      tl.fromTo("#fuerst-rg", { rotation: 0 }, { rotation: ${f2(d * 30)}, duration: ${d}, ease: "none" }, 0);
      tl.fromTo("#fuerst-cr", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out", immediateRender: true }, 0.05);
      tl.fromTo("#fuerst-cr", { y: 40 }, { y: 0, duration: 0.35, ease: "back.out(2.2)" }, 0.05);
${pop("#fuerst-ms", 0, 0.9, 0.25)}
      tl.fromTo("#fuerst-fh", { y: 400 }, { y: 0, duration: 1.0, ease: "power2.inOut", immediateRender: true }, 0.3);
${flutter(p, 0, d, 0.6)}
${b.js(0.4)}
${loopKF("#fuerst-cr", "{ y: [0, -10, 0] }", 0.5, f2(d - 0.6), 1.0)}`));
}

// ================= NAME: wooden sign SEALAND on two posts, a gull lands on it (c07) =================
{
  const p = "name";
  const [s, d] = S(p);
  const POSTS = SV(600, 280, `<path d="${rr(70, 0, 44, 270, 12)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(486, 0, 44, 270, 12)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
    <path d="M84 20 V250 M500 20 V250" stroke="${WOOD_D}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`);
  scenes.push(scene(p, "Schild SEALAND", s, d,
    `#name-ps{${abs(240, 1070, 600, 280)}}
     #name-sg{transform-origin:50% 0%;}
     #name-gl{${abs(760, 800, 140, 70)}}`,
    stk(`      <div id="name-ps" class="STKC">${POSTS}</div>
${plate("name-sg", 170, 900, 740, 210, "SEALAND", 140, `background:${WOOD};`, "#fff", `<div id="name-gr" style="${abs(14, 150, 698, 16)}border-radius:8px;background:${WOOD_D};opacity:.5;"></div>`)}
      <div id="name-gl">${GULL(p)}</div>`, p),
    `${pop("#name-ps", 0, 0.9, 0.25)}
      tl.fromTo("#name-sg", { scale: 0.8, rotation: -6 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out" }, 0);
      tl.fromTo("#name-sg", { y: -30 }, { y: 0, duration: 0.3, ease: "back.out(2.2)" }, 0);
      tl.fromTo("#name-gl", { x: 60, y: -40, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: true }, 0.35);
${gullFlap(p, 0, 0.8, 0.2)}
      tl.to("#name-sg", { keyframes: { rotation: [0, 1.5, -1, 0] }, duration: 0.8, ease: "sine.inOut" }, 0.7);`));
}

// ================= MARKE: a perforated stamp (sea, mini platform, crown) with a postmark drawn over it, a passport silhouette (c08) =================
{
  const p = "marke";
  const [s, d] = S(p);
  // perforated edge: a rectangle whose edges are made of small inward arcs
  const perf = (x0, y0, w, h, r, n, m) => { const sx = w / n, sy = h / m; let dd = `M${x0} ${y0}`;
    for (let i = 0; i < n; i++) dd += ` L${f2(x0 + i * sx + sx / 2 - r)} ${y0} A${r} ${r} 0 0 0 ${f2(x0 + i * sx + sx / 2 + r)} ${y0} L${f2(x0 + (i + 1) * sx)} ${y0}`;
    for (let i = 0; i < m; i++) dd += ` L${x0 + w} ${f2(y0 + i * sy + sy / 2 - r)} A${r} ${r} 0 0 0 ${x0 + w} ${f2(y0 + i * sy + sy / 2 + r)} L${x0 + w} ${f2(y0 + (i + 1) * sy)}`;
    for (let i = 0; i < n; i++) dd += ` L${f2(x0 + w - i * sx - sx / 2 + r)} ${y0 + h} A${r} ${r} 0 0 0 ${f2(x0 + w - i * sx - sx / 2 - r)} ${y0 + h} L${f2(x0 + w - (i + 1) * sx)} ${y0 + h}`;
    for (let i = 0; i < m; i++) dd += ` L${x0} ${f2(y0 + h - i * sy - sy / 2 + r)} A${r} ${r} 0 0 0 ${x0} ${f2(y0 + h - i * sy - sy / 2 - r)} L${x0} ${f2(y0 + h - (i + 1) * sy)}`;
    return dd + " Z"; };
  const STAMP = SV(340, 420, `<path d="${perf(14, 14, 312, 392, 11, 8, 10)}" fill="${PAPER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${rr(44, 44, 252, 332, 10)}" fill="#9AD2F2" stroke="${K}" stroke-width="5"/>
    <circle cx="236" cy="110" r="30" fill="${YEL}" stroke="${K}" stroke-width="5"/>
    <g transform="translate(90 150) scale(0.3)">${PLATIN("marke-sp", { flag: false })}</g>
    <path d="${wavePath(252, 340, 70, 10, 376).replace(/-?\d+(\.\d+)? /, (m) => m)}" fill="${SEA}" stroke="${K}" stroke-width="5" transform="translate(44 0)" clip-path="url(#marke-sc)"/>
    <defs><clipPath id="marke-sc"><path d="${rr(0, 44, 252, 332, 10)}"/></clipPath></defs>
    <g transform="translate(150 60) scale(0.3)">${CROWNIN()}</g>`);
  const PM = SV(300, 220, `<circle id="marke-pm0" cx="90" cy="100" r="70" fill="none" stroke="#3A3F5C" stroke-width="8" opacity=".75"${DL}/>
    <path id="marke-pm1" d="M150 60 C180 40 210 80 240 60 C260 48 280 60 296 54 M150 100 C180 80 210 120 240 100 C260 88 280 100 296 94 M150 140 C180 120 210 160 240 140 C260 128 280 140 296 134" fill="none" stroke="#3A3F5C" stroke-width="8" stroke-linecap="round" opacity=".75"${DL}/>`);
  const PASS = SV(360, 480, `<path d="${rr(10, 10, 340, 460, 26)}" fill="${TEAL_D}" stroke="${K}" stroke-width="8"/><path d="${rr(10, 10, 46, 460, 20)}" fill="#0A5A52"/>
    <path d="${rr(84, 46, 236, 388, 14)}" fill="none" stroke="${GOLD}" stroke-width="5"/>
    <g transform="translate(130 120) scale(0.6)">${CROWNIN()}</g>
    <path d="M110 300 Q150 276 190 300 T270 300 T350 300" fill="none" stroke="${GOLD}" stroke-width="8" stroke-linecap="round" transform="translate(-10 0)"/>
    <path d="M110 336 Q150 312 190 336 T270 336" fill="none" stroke="${GOLD}" stroke-width="8" stroke-linecap="round" transform="translate(10 0)"/>`);
  scenes.push(scene(p, "Briefmarke und Pass", s, d,
    `#marke-st{${abs(150, 840, 340, 420)}transform-origin:50% 50%;}
     #marke-pm{${abs(300, 800, 300, 220)}}
     #marke-ps{${abs(580, 820, 360, 480)}transform-origin:50% 100%;}`,
    stk(`      <div id="marke-ps" class="STKC">${PASS}</div>
      <div id="marke-st" class="STKC">${STAMP}</div>
      <div id="marke-pm">${PM}</div>`, p),
    `      tl.fromTo("#marke-st", { scale: 0.7, rotation: -14 }, { scale: 1, rotation: -5, duration: 0.3, ease: "power3.out" }, 0);
      tl.fromTo("#marke-st", { y: -24 }, { y: 0, duration: 0.3, ease: "back.out(2.2)" }, 0);
      tl.fromTo("#marke-ps", { scale: 0.75, rotation: 10 }, { scale: 1, rotation: 4, duration: 0.3, ease: "power3.out" }, 0.1);
${drawIn("#marke-pm0", 0.5, 0.3)}
${drawIn("#marke-pm1", 0.6, 0.35)}
${loopKF("#marke-ps", "{ rotation: [4, 1, 4] }", 0.5, f2(d - 0.6), 1.2)}`));
}

// ================= BESETZ: shadow figures with suitcases (no weapons, no faces) appear on the deck; the mast is empty (c09) =================
const SH = [[320, 0.15], [430, 0.35], [640, 0.55]];
const besetzCss = (p) => `#${p}-pf{${abs(300, 790, 476, 561)}}
     ${SH.map(([x], i) => `#${p}-s${i}{${abs(x, 873, 94, 141)}transform-origin:50% 100%;}`).join("\n     ")}
     #${p}-wv{${abs(110, 1250, 860, 110)}}`;
const besetzBody = (p, flag) => stk(`      <div id="${p}-wv">${WAVES(p, 860, 110, [WROWS[0]])}</div>
      <div id="${p}-pf" class="STKC">${PLAT(p, { flag })}</div>
${SH.map((_, i) => `      <div id="${p}-s${i}" class="STKC">${SHADOWP()}</div>`).join("\n")}`, p);
{
  const p = "besetz";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schattenfiguren mit Koffern besetzen die Plattform", s, d, besetzCss(p), besetzBody(p, false),
    `${pop("#besetz-pf", 0, 0.9, 0.3)}
${SH.map(([, at], i) => `      tl.fromTo("#besetz-s${i}", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${at});
      tl.fromTo("#besetz-s${i}", { y: -60 }, { y: 0, duration: 0.22, ease: "power2.in", immediateRender: true }, ${at});
${loopKF(`#besetz-s${i}`, "{ rotation: [0, -3, 0, 3, 0] }", f2(at + 0.3), f2(d - at - 0.45), 0.8)}`).join("\n")}
${waveRun(p, [WROWS[0]], 0, d)}`));
}

// ================= ZURUECK: the same deck; the shadow figures pop away, the fantasy flag is hoisted again, sparkles (c10) =================
{
  const p = "zurueck";
  const [s, d] = S(p);
  const b = burst("zurueck-sp", 7, 400, 860, 40, 120, 21, [YEL, "#fff", TEAL], 0.7);
  scenes.push(scene(p, "Familie holt die Plattform zurueck, Flagge geht wieder hoch", s, d, besetzCss(p) + `
     .zurueck-pf{position:absolute;width:56px;height:56px;border-radius:50%;background:#E3E6F0;border:5px solid ${K};opacity:0;}`,
    besetzBody(p, true) + `
${SH.map(([x], i) => `      <div id="zurueck-pu${i}" class="zurueck-pf" style="left:${x + 19}px;top:930px;"></div>`).join("\n")}
${b.html}`,
    `      gsap.set("#zurueck-fl", { y: 190, opacity: 0 });
${SH.map((_, i) => `      tl.to("#zurueck-s${i}", { scale: 0, opacity: 0, duration: 0.2, ease: "power2.in" }, ${f2(0.15 + i * 0.12)});
      tl.fromTo("#zurueck-pu${i}", { scale: 0.4, opacity: 0 }, { keyframes: { scale: [0.4, 1.1, 1.3], opacity: [0, 0.9, 0] }, duration: 0.45, ease: "power1.out", immediateRender: true }, ${f2(0.25 + i * 0.12)});`).join("\n")}
      tl.set("#zurueck-fl", { opacity: 1 }, 0.55);
      tl.to("#zurueck-fl", { y: 0, duration: 0.8, ease: "power2.inOut" }, 0.55);
${flutter(p, 0, d, 0.6)}
${b.js(1.35)}
${waveRun(p, [WROWS[0]], 0, d)}`));
}

// ================= BESUCH: a ship's bell on a bracket swings and rings, sound arcs (c11) =================
{
  const p = "besuch";
  const [s, d] = S(p);
  const arcs = (side) => [0, 1, 2].map((k) => { const r = 120 + k * 36, sg = side < 0 ? -1 : 1, a0 = -0.5, a1 = 0.5;
    const x0 = f2(250 + sg * Math.cos(a0) * r), y0 = f2(260 + Math.sin(a0) * r), x1 = f2(250 + sg * Math.cos(a1) * r), y1 = f2(260 + Math.sin(a1) * r);
    return `<path d="M${x0} ${y0} A${r} ${r} 0 0 ${sg > 0 ? 1 : 0} ${x1} ${y1}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`; }).join("");
  const BELL = SV(500, 480, `<path d="${rr(120, 10, 260, 40, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="M250 50 V96" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
    <g id="besuch-sl">${arcs(-1)}</g><g id="besuch-sr">${arcs(1)}</g>
    <g id="besuch-bl"><path d="M250 92 C232 92 230 112 250 112 C270 112 268 92 250 92 Z" fill="none" stroke="${K}" stroke-width="8"/>
      <path d="M250 330 V392" stroke="${K}" stroke-width="10" stroke-linecap="round"/><circle cx="250" cy="400" r="20" fill="${BRASS_D}" stroke="${K}" stroke-width="6"/>
      <path d="M190 160 C190 124 310 124 310 160 C312 230 330 300 372 340 C380 352 370 364 356 364 H144 C130 364 120 352 128 340 C170 300 188 230 190 160 Z" fill="${BRASS}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
      <path d="M140 330 C200 342 300 342 360 330" fill="none" stroke="${BRASS_D}" stroke-width="10" stroke-linecap="round"/>
      <path d="M214 170 C210 220 200 270 176 314" fill="none" stroke="#FFE9A8" stroke-width="12" stroke-linecap="round"/></g>`);
  scenes.push(scene(p, "Schiffsglocke laeutet", s, d,
    `#besuch-be{${abs(290, 800, 500, 480)}transform-origin:50% 0%;}`,
    stk(`      <div id="besuch-be" class="STKC">${BELL}</div>`, p),
    `${pop("#besuch-be", 0, 0.85, 0.3, 0, -20)}
      gsap.set("#besuch-bl", { svgOrigin: "250 100" }); gsap.set("#besuch-sl", { svgOrigin: "250 260" }); gsap.set("#besuch-sr", { svgOrigin: "250 260" });
      tl.fromTo("#besuch-bl", { rotation: 0 }, { keyframes: { rotation: [0, 16, -14, 12, -10, 8, -6, 4, 0] }, duration: 1.7, ease: "sine.inOut", immediateRender: true }, 0.2);
      tl.fromTo(["#besuch-sl", "#besuch-sr"], { opacity: 0, scale: 0.7 }, { keyframes: { opacity: [0, 1, 0.3, 1, 0.3, 1, 0], scale: [0.7, 1, 0.9, 1, 0.9, 1, 1.05] }, duration: 1.6, ease: "none", immediateRender: true }, 0.25);`));
}

// ================= DIPLO (punchline): a diplomat's briefcase with the plate BOTSCHAFT, a bowler hat lifts above it (greeting), shake + sparkles (c12) =================
{
  const p = "diplo";
  const [s, d] = S(p);
  const CASE = SV(600, 400, `<path d="M220 92 C220 30 380 30 380 92" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M220 92 C220 30 380 30 380 92" fill="none" stroke="${WOOD_D}" stroke-width="18" stroke-linecap="round"/>
    <path d="${rr(10, 84, 580, 306, 40)}" fill="#8B5A2B" stroke="${K}" stroke-width="9"/><path d="M14 170 C200 196 400 196 586 170" fill="none" stroke="${K}" stroke-width="7"/>
    <path d="${rr(130, 150, 46, 50, 10)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${rr(424, 150, 46, 50, 10)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>
    <path d="M40 120 C60 106 90 102 120 104" fill="none" stroke="#B98552" stroke-width="10" stroke-linecap="round"/>`);
  const HAT = SV(220, 110, `<path d="M56 74 C56 10 164 10 164 74 Z" fill="#23283F" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M56 66 C90 60 130 60 164 66 L164 76 C130 70 90 70 56 76 Z" fill="${RED}"/>
    <path d="M10 82 C50 66 170 66 210 82 C180 100 40 100 10 82 Z" fill="#23283F" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  const b = burst("diplo-sp", 8, 540, 1100, 46, 300, 3, [YEL, "#fff"], 0.6);
  scenes.push(scene(p, "Diplomaten-Koffer BOTSCHAFT", s, d,
    `#diplo-cs{${abs(240, 900, 600, 400)}transform-origin:50% 100%;}
     #diplo-ht{${abs(430, 800, 220, 110)}transform-origin:50% 100%;}`,
    stk(`      <div id="diplo-cs" class="STKC">${CASE}</div>
${plate("diplo-pl", 295, 1110, 490, 120, "BOTSCHAFT", 80, `background:${CREAM};`)}
      <div id="diplo-ht" class="STKC">${HAT}</div>
${b.html}`, p),
    `      tl.fromTo(["#diplo-cs", "#diplo-pl"], { scale: 0.8 }, { scale: 1, duration: 0.3, ease: "power3.out" }, 0);
      tl.fromTo(["#diplo-cs", "#diplo-pl"], { y: -40 }, { y: 0, duration: 0.3, ease: "back.out(2.2)" }, 0);
${pop("#diplo-ht", 0.1, 0.6, 0.25)}
${shake("#diplo-cs", 0.55, 12, 0.4)}
${shake("#diplo-pl", 0.55, 12, 0.4)}
${b.js(0.5)}
      // greeting: the hat lifts a little and tilts, twice
      tl.to("#diplo-ht", { keyframes: { y: [0, -14, 0, -14, 0], rotation: [0, -10, 0, -10, 0] }, duration: 1.4, ease: "sine.inOut" }, 0.9);`));
}

// ================= MEER: a brass porthole, inside the camera zooms out until the platform is tiny in the open sea (c13) =================
{
  const p = "meer";
  const [s, d] = S(p);
  const PH = SV(540, 540, `<defs><clipPath id="meer-cl"><circle cx="270" cy="270" r="226"/></clipPath>
    <linearGradient id="meer-sk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9CC3E6"/><stop offset="1" stop-color="#D8E8F5"/></linearGradient></defs>
    <g clip-path="url(#meer-cl)"><rect x="0" y="0" width="540" height="540" fill="url(#meer-sk)"/>
      <g id="meer-in"><path d="${wavePath(540, 300, 90, 8, 560)}" fill="${SEA}" stroke="${K}" stroke-width="4"/>
        <g transform="translate(252 266) scale(0.07)">${PLATIN("meer-pf")}</g>
        <path d="${wavePath(540, 340, 120, 10, 560)}" fill="${SEA_D}" opacity=".8"/>
        <path d="${wavePath(540, 410, 150, 12, 560)}" fill="${SEA_D}"/></g>
      <path d="M120 120 C160 90 200 84 240 90" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".5"/></g>
    <circle cx="270" cy="270" r="242" fill="none" stroke="${K}" stroke-width="44"/><circle cx="270" cy="270" r="242" fill="none" stroke="${BRASS}" stroke-width="28"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.39; return `<circle cx="${f2(270 + Math.cos(a) * 242)}" cy="${f2(270 + Math.sin(a) * 242)}" r="9" fill="${BRASS_D}" stroke="${K}" stroke-width="4"/>`; }).join("")}`);
  scenes.push(scene(p, "Bullauge: winzige Plattform im weiten Meer", s, d,
    `#meer-ph{${abs(270, 800, 540, 540)}transform-origin:50% 50%;}`,
    stk(`      <div id="meer-ph" class="STKC">${PH}</div>`, p),
    `${pop("#meer-ph", 0, 0.85, 0.3)}
      gsap.set("#meer-in", { svgOrigin: "270 285" });
      tl.fromTo("#meer-in", { scale: 4.2 }, { scale: 1, duration: 1.4, ease: "power2.inOut", immediateRender: true }, 0.2);
${loopKF("#meer-in", "{ y: [0, -5, 0] }", 0, d, 0.8)}`));
}

// ================= STEMPEL: a globe card; a round knob stamp comes down and leaves NICHT ANERKANNT (c14) =================
{
  const p = "stempel";
  const [s, d] = S(p);
  const CARD = SV(760, 500, `<path d="${rr(8, 8, 744, 484, 24)}" fill="${PAPER}" stroke="${K}" stroke-width="8"/>
    <circle cx="180" cy="250" r="140" fill="#BFE0F5" stroke="${K}" stroke-width="7"/>
    <path d="M180 110 C110 160 110 340 180 390 M180 110 C250 160 250 340 180 390 M180 110 V390 M40 250 H320 M60 180 C130 200 230 200 300 180 M60 320 C130 300 230 300 300 320" fill="none" stroke="#6B8FB0" stroke-width="5"/>
    <path d="M110 190 C130 170 170 176 176 200 C182 224 150 236 130 228 C110 222 100 204 110 190 Z M200 270 C230 256 262 274 256 302 C250 326 214 330 202 312 C192 296 190 278 200 270 Z" fill="#7CC36A" stroke="${K}" stroke-width="5"/>
    ${[90, 150, 360, 420].map((y, i) => `<path d="${rr(360, y, i % 2 ? 250 : 340, 18, 9)}" fill="#DCD3BE"/>`).join("")}`);
  const TOOL = SV(300, 300, `<circle cx="150" cy="60" r="52" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="M118 40 C126 26 140 20 154 20" fill="none" stroke="#FF9A9A" stroke-width="10" stroke-linecap="round"/>
    <path d="M128 106 C128 140 120 170 104 196 H196 C180 170 172 140 172 106 Z" fill="${WOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M30 230 C30 196 270 196 270 230 C270 262 30 262 30 230 Z" fill="${WOOD_D}" stroke="${K}" stroke-width="8"/><path d="M44 262 C44 286 256 286 256 262" fill="${RED}" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Stempel NICHT ANERKANNT", s, d,
    `#stempel-cd{${abs(160, 820, 760, 500)}transform-origin:50% 50%;}
     #stempel-im{background:rgba(255,59,59,.10);border-color:${RED};border-width:10px;filter:none;}
     #stempel-tl{${abs(470, 770, 300, 300)}}`,
    stk(`      <div id="stempel-cd" class="STKC">${CARD}</div>
${plate("stempel-im", 390, 950, 520, 250, "NICHT|ANERKANNT", 80, "", RED)}
      <div id="stempel-tl" class="STKC">${TOOL}</div>`, p),
    `${pop("#stempel-cd", 0, 0.88, 0.3, 0, 18)}
      gsap.set("#stempel-im", { rotation: -6, opacity: 0 });
      tl.fromTo("#stempel-tl", { y: -130, opacity: 1 }, { y: 0, duration: 0.2, ease: "power2.in", immediateRender: true }, 0.2);
      tl.set("#stempel-im", { opacity: 1 }, 0.4);
${shake("#stempel-cd", 0.4, 8, 0.3)}
      tl.to("#stempel-tl", { y: -110, duration: 0.3, ease: "power2.out" }, 0.55);
      tl.to("#stempel-tl", { opacity: 0, duration: 0.25, ease: "power1.in" }, 0.7);
      tl.fromTo("#stempel-im", { scale: 1.04 }, { scale: 1, duration: 0.2, ease: "power3.out" }, 0.4);`));
}

// ================= TITEL: a browser window with a certificate ADELSTITEL (scroll, wax seal), a cursor clicks a cart button (c15) =================
{
  const p = "titel";
  const [s, d] = S(p);
  const WIN = SV(840, 540, `<path d="${rr(6, 6, 828, 528, 28)}" fill="#E8ECF6" stroke="${K}" stroke-width="8"/><path d="M10 74 H830" stroke="${K}" stroke-width="6"/>
    <circle cx="48" cy="40" r="11" fill="${RED}" stroke="${K}" stroke-width="4"/><circle cx="84" cy="40" r="11" fill="${YEL}" stroke="${K}" stroke-width="4"/><circle cx="120" cy="40" r="11" fill="#5FD37A" stroke="${K}" stroke-width="4"/>
    <path d="${rr(160, 22, 600, 36, 18)}" fill="#fff" stroke="${K}" stroke-width="5"/>`);
  const CERT = SV(520, 420, `<path d="M40 40 H480 V380 H40 Z" fill="${PAPER}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M20 40 C20 14 60 14 60 40 H480 C480 14 520 14 520 40 C520 64 480 64 480 40" fill="#F0E2C0" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M20 380 C20 406 60 406 60 380 H480 C480 406 520 406 520 380 C520 356 480 356 480 380" fill="#F0E2C0" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${rr(90, 210, 300, 16, 8)}" fill="#DCD3BE"/><path d="${rr(90, 246, 220, 16, 8)}" fill="#DCD3BE"/>
    <path d="M380 300 L366 372 L392 356 L410 378 L414 304 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="400" cy="300" r="40" fill="#C8252B" stroke="${K}" stroke-width="7"/><circle cx="400" cy="300" r="24" fill="none" stroke="#FF7A7A" stroke-width="5"/>`);
  const CART = SV(180, 130, `<path d="${rr(6, 6, 168, 118, 26)}" fill="${YEL}" stroke="${K}" stroke-width="8"/>
    <path d="M40 40 H58 L72 88 H126 L138 54 H64" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="102" r="8" fill="${K}"/><circle cx="118" cy="102" r="8" fill="${K}"/>`);
  const CUR = SV(60, 80, `<path d="M6 4 L6 64 L22 50 L34 76 L46 70 L34 46 L54 44 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Browser mit Urkunde ADELSTITEL und Warenkorb", s, d,
    `#titel-wn{${abs(120, 800, 840, 540)}transform-origin:50% 50%;}
     #titel-ce{${abs(150, 890, 520, 420)}transform-origin:50% 50%;}
     #titel-ct{${abs(730, 1150, 180, 130)}transform-origin:50% 50%;}
     #titel-cu{${abs(860, 1230, 60, 80)}}
     #titel-rp{${abs(780, 1175, 80, 80)}border-radius:50%;border:6px solid #fff;opacity:0;}`,
    stk(`      <div id="titel-wn" class="STKC">${WIN}</div>
      <div id="titel-ce">${CERT}</div>
${plate("titel-pl", 180, 960, 470, 110, "ADELSTITEL", 76, `background:${GOLD};`)}
      <div id="titel-ct" class="STKC">${CART}</div>
      <div id="titel-rp"></div>
      <div id="titel-cu">${CUR}</div>`, p),
    `${pop("#titel-wn", 0, 0.9, 0.3, 0, 16)}
      tl.fromTo(["#titel-ce", "#titel-pl"], { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.15);
${pop("#titel-ct", 0.3, 0.7, 0.25)}
      tl.fromTo("#titel-cu", { x: 60, y: 60, opacity: 0 }, { x: -60, y: -40, opacity: 1, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.5);
      tl.to("#titel-ct", { keyframes: { scale: [1, 0.92, 1] }, duration: 0.25, ease: "sine.inOut" }, 1.05);
      tl.fromTo("#titel-rp", { scale: 0.4, opacity: 0 }, { keyframes: { scale: [0.4, 1.4], opacity: [0.9, 0] }, duration: 0.45, ease: "power1.out", immediateRender: true }, 1.05);
      tl.to("#titel-cu", { keyframes: { scale: [1, 0.85, 1] }, duration: 0.25, ease: "sine.inOut" }, 1.05);
${loopKF("#titel-ce", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.5, f2(d - 0.6), 1.1)}`));
}

// ================= FRAGE + loop: a crown on a velvet cushion, a big "?" sways; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const CUSH = SV(540, 280, `<path d="M40 110 C120 70 420 70 500 110 C540 150 540 210 500 236 C420 270 120 270 40 236 C0 210 0 150 40 110 Z" fill="#C2264B" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M80 130 C170 104 370 104 460 130" fill="none" stroke="#E5597A" stroke-width="12" stroke-linecap="round"/>
    ${[[40, 112], [500, 112], [40, 234], [500, 234]].map(([x, y]) => `<path d="M${x} ${y} C${x + (x < 270 ? -22 : 22)} ${y + 10} ${x + (x < 270 ? -26 : 26)} ${y + 34} ${x + (x < 270 ? -14 : 14)} ${y + 40}" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M${x} ${y} C${x + (x < 270 ? -22 : 22)} ${y + 10} ${x + (x < 270 ? -26 : 26)} ${y + 34} ${x + (x < 270 ? -14 : 14)} ${y + 40}" fill="none" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/>`).join("")}`);
  const hookIds = [`#${p}-pf`, `#${p}-cr`, `#${p}-gl`, `#${p}-wv`];
  const own = ["#frage-cu", "#frage-kr", "#frage-q"];
  scenes.push(scene(p, "Frage und Loop", s, d, hookCss(p) + `
     #frage-cu{${abs(270, 1060, 540, 280)}transform-origin:50% 100%;}
     #frage-kr{${abs(390, 880, 300, 213)}transform-origin:50% 100%;}
     #frage-q{${abs(720, 830, 180, 240)}${LBL(160, YEL)}line-height:240px;-webkit-text-stroke:16px ${K};paint-order:stroke fill;transform-origin:50% 70%;}`,
    hookBody(p) + `
      <div id="frage-cu" class="frage-stk">${CUSH}</div>
      <div id="frage-kr" class="frage-stk">${CROWN()}</div>
      <div id="frage-q">?</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-cu", 0, 0.8, 0.3)}
${pop("#frage-kr", 0.1, 0.6, 0.3, 0, -30)}
      tl.fromTo("#frage-q", { scale: 0.5, rotation: 15 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out" }, 0.2);
${loopKF("#frage-q", "{ y: [0, -14, 0], rotation: [0, -6, 0, 6, 0] }", 0.5, f2(LOOP - 0.55), 1.0)}
${loopKF("#frage-kr", "{ y: [0, -10, 0] }", 0.45, f2(LOOP - 0.5), 0.9)}
      // loop (${LOOP}): hard switch in one frame - question picture gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: dusk over the North Sea - gradient sky, twinkling stars, a soft moon glow, the sea surface with slow crests (loop-seamless) =================
{
  const RS = mulberry32(1967);
  const stars = Array.from({ length: 46 }, (_, i) => ({ x: Math.round(20 + RS() * 1040), y: Math.round(20 + RS() * 1500), r: +(1.2 + RS() * 1.5).toFixed(1), g: i % 3 }));
  const L = 240;
  const crest = (y, a) => { let dd = `M${-L} ${y} Q${-L + L / 4} ${y - a} ${-L + L / 2} ${y}`; for (let x = -L + L / 2; x < 1080 + L; x += L / 2) dd += ` T${x + L / 2} ${y}`; return dd; };
  const per = (LAST + 1 / 30) / 12; // whole periods over the film
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0E1530 0%, #16244A 45%, #24406A 78%, #3A5E86 100%); }
    #bg-gw { position: absolute; left: 380px; top: 1250px; width: 800px; height: 600px; background: radial-gradient(ellipse at center, rgba(255,210,140,.18) 0%, rgba(255,210,140,0) 65%); }
    .bg-st { position: absolute; left: 0; top: 0; }
    #bg-se { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div><div id="bg-gw"></div>
${[0, 1, 2].map((g) => `    <svg id="bg-st${g}" class="bg-st" width="1080" height="1920">${stars.filter((s) => s.g === g).map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#fff" opacity=".7"/>`).join("")}</svg>`).join("\n")}
    <svg id="bg-se" width="1080" height="1920" viewBox="0 0 1080 1920"><path d="M0 1712 C180 1696 360 1726 540 1712 C720 1698 900 1726 1080 1712 L1080 1920 L0 1920 Z" fill="${SEA_D}"/>
      <path d="M0 1712 C180 1696 360 1726 540 1712 C720 1698 900 1726 1080 1712" fill="none" stroke="${SEA_L}" stroke-width="6"/>
      <g id="bg-c0"><path d="${crest(1780, 10)}" fill="none" stroke="${SEA_L}" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>
      <g id="bg-c1"><path d="${crest(1850, 12)}" fill="none" stroke="${SEA_L}" stroke-width="5" stroke-linecap="round" opacity=".35"/></g></svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // twinkle and crests: whole periods over the film, so the last frame leads straight back into frame 0
${[0, 1, 2].map((g) => `      tl.fromTo("#bg-st${g}", { opacity: 1 }, { keyframes: { opacity: [1, ${[0.35, 0.5, 0.4][g]}, 1] }, duration: ${(LAST / (6 + g * 2)).toFixed(5)}, ease: "sine.inOut", repeat: ${5 + g * 2} }, 0);`).join("\n")}
      tl.fromTo("#bg-c0", { x: 0 }, { x: ${L}, duration: ${per.toFixed(5)}, ease: "none", repeat: 11 }, 0);
      tl.fromTo("#bg-c1", { x: 0 }, { x: ${-L}, duration: ${(per * 2).toFixed(5)}, ease: "none", repeat: 5 }, 0);
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest, 180 px: DIPLOMAT stays under 920 px). "/" line break. "+" glues a word to the one before (no gap): counted as one word.
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Hook with the year (review 01.12.): "1967: / Ein LAND auf / einer Plattform." (two lines would be wider than 920 px).
// Against orphans / over-wide lines (each change keeps the meaning): "Gebaut 1943, / im Weltkrieg." (the year from the fact check
// instead of "Zweiten"), "Sein eigenes / FÜRSTENTUM / ruft er aus." (same statement, verb at the end), "1978: Fremde / BESETZEN / die Plattform.", "Ein / DIPLOMAT /
// aus Deutschland.", "Für eine / Plattform / im Meer.", "Aber Adelstitel / kann man / online kaufen.", "Würdest du / Lord von / Sealand werden?".
const HOOKW = ["1967:", "/", "Ein", "*LAND", "auf", "/", "einer", "Plattform."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Mitten", "in", "/", "der", "Nordsee."] },
  { id: "c03", words: ["Rund", "*12", "km", "/", "vor", "England."] },
  { id: "c04", words: ["Gebaut", "*1943", "+,", "/", "im", "Weltkrieg."] },
  { id: "c05", words: ["*1967", "zieht", "/", "ein", "Mann", "ein."] },
  { id: "c06", words: ["Sein", "eigenes", "/", "*FÜRSTENTUM", "/", "ruft", "er", "aus."], shake: true },
  { id: "c07", words: ["Name:", "Sealand."] },
  { id: "c08", words: ["Mit", "Briefmarken", "/", "und", "Pässen."] },
  { id: "c09", words: ["*1978", "+:", "Fremde", "/", "*BESETZEN", "/", "die", "Plattform."], shake: true },
  { id: "c10", words: ["Die", "Familie", "holt", "/", "sie", "zurück."] },
  { id: "c11", words: ["Und", "dann", "/", "kommt", "Besuch:"] },
  { id: "c12", words: ["Ein", "/", "!DIPLOMAT", "/", "aus", "Deutschland."], shake: true },
  { id: "c13", words: ["Für", "eine", "/", "Plattform", "/", "im", "Meer."] },
  { id: "c14", words: ["Anerkannt?", "Von", "/", "*KEINEM", "Land."], shake: true },
  { id: "c15", words: ["Aber", "Adelstitel", "/", "kann", "man", "/", "online", "kaufen."] },
  { id: "c16", words: ["Würdest", "du", "/", "Lord", "von", "/", "Sealand", "werden?"], hard: true },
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
  const kind = (w) => (w === "/" ? "br" : "*!".includes(core(w)[0]) && core(w).length > 1 ? core(w)[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? core(w).slice(1) : core(w)).replace(/</g, "&lt;"));
    const nx = c.words[i + 1] === "/" ? c.words[i + 2] : c.words[i + 1];
    const prev = c.words[i - 1];
    // a glued punctuation mark takes the style of the word it is glued to (a keyword's comma/colon is yellow Lilita too)
    const pk = glue(w) && prev ? kind(prev) : "";
    const kk = k || pk;
    const gl = [glue(w) ? "gl" : "", nx && glue(nx) ? "gr" : ""].filter(Boolean).join(" ");
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[kk] + (gl ? " " + gl : "");
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  let inner = "";
  spans.forEach((sp, i) => { inner += (i && !glue(c.words[i]) ? " " : "") + sp; });
  capHtml += `      <div id="${c.id}" class="cap clip${c.cls ? " " + c.cls : ""}" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner.replace(/ <br\/> /g, "<br/>").replace(/ <br\/>/g, "<br/>").replace(/<br\/> /g, "<br/>")}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, lastAt = c.s;
  c.words.forEach((w, i) => {
    let k = kind(w);
    if (k === "br") return;
    if (!glue(w)) wc++;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    // a glued mark pops in together with its word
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
    .w.gl { margin-left: 0; } .w.gr { margin-right: 0; }
    .g { display: inline-block; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.02em; }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 180px; line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 14px 0 #050814; }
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

// ================= Klotz (rig from Folge 1-14; new gag: inflatable boat, paddle, paper crown, splash) =================
// eyes always open: no mood closes the lids. The right arm never points further out than -45 deg (x <= 1000).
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
};
const LOOPK = C.c17[0];
const PAD_ON = f2(C.c11[0] + 0.1), PAD_OFF = f2(C.c12[0] + 0.3);
const CROWN_ON = f2(C.c15[0] + 0.45), WAVE_T = f2(C.c15[0] + 1.4), WET = f2(WAVE_T + 0.5);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "surprised"], [C.c06[0], "jawdrop"], [C.c07[0], "happy"],
  [C.c08[0], "eager"], [C.c09[0], "shock"], [C.c10[0], "happy"], [C.c11[0], "eager"], [C.c12[0], "surprised"], [C.c13[0], "jawdrop"],
  [C.c14[0], "nervous"], [C.c15[0], "happy"], [WET, "shock"], [C.c16[0], "happy"], [LOOPK, "shock"],
];
// while paddling the left hand holds the paddle grip (70 deg)
const armL = (t, def) => (t >= PAD_ON - 0.05 && t < PAD_OFF ? 70 : def);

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
  <g id="k-wet">${[[70, 64, 1], [232, 70, 0.9], [150, 40, 1.1], [52, 170, 0.8], [250, 176, 0.85]].map(([x, y, sc]) => `<path d="M${x} ${y} Q${f2(x + 12 * sc)} ${f2(y + 18 * sc)} ${f2(x + 7 * sc)} ${f2(y + 28 * sc)} Q${x} ${f2(y + 35 * sc)} ${f2(x - 7 * sc)} ${f2(y + 28 * sc)} Q${f2(x - 12 * sc)} ${f2(y + 18 * sc)} ${x} ${y} Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/>`).join("")}
    <path d="M62 118 Q58 150 64 176 M238 118 Q242 150 236 176" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/></g>
</svg>`;
// inflatable boat (box 345 x 170 relative to the wrap at -50/160): back tube behind Klotz, front tube in front of his lower body
const BOAT_BACK = SV(345, 170, `<path d="M40 30 C100 18 245 18 305 30 C330 36 330 66 305 70 C245 60 100 60 40 70 C15 66 15 36 40 30 Z" fill="#E0A800" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
const BOAT_FRONT = SV(345, 170, `<path d="M44 66 C110 80 235 80 301 66 C338 58 344 112 318 136 C300 152 270 156 240 156 H105 C75 156 45 152 27 136 C1 112 7 58 44 66 Z" fill="#FFC93C" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 118 C80 132 265 132 315 118" fill="none" stroke="#E0A800" stroke-width="10" stroke-linecap="round"/>
  <path d="M70 92 C90 108 112 108 132 92 M213 92 C233 108 255 108 275 92" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  <path d="M52 84 C70 78 92 80 104 86" fill="none" stroke="#FFF1B8" stroke-width="9" stroke-linecap="round"/>`);
// paddle: grip at local (110, 26) = his left hand
const KPROP_PAD = () => SV(140, 260, `<path d="M110 26 L42 196" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M110 26 L42 196" stroke="${WOOD}" stroke-width="9" stroke-linecap="round"/>
  <path d="M44 186 C70 196 66 236 36 252 C10 246 2 212 22 192 C28 186 36 184 44 186 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><circle cx="110" cy="26" r="13" fill="${WOOD_D}" stroke="${K}" stroke-width="5"/>`);
// paper crown (cardboard, zigzag top, smooth outline)
const KPROP_CROWN = () => SV(120, 86, `<path d="M10 80 C8 60 8 40 10 22 L32 44 L60 10 L88 44 L110 22 C112 40 112 60 110 80 C78 86 42 86 10 80 Z" fill="#F0C060" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M14 66 C44 72 76 72 106 66" fill="none" stroke="#C98F2A" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="52" r="8" fill="${RED}" stroke="${K}" stroke-width="4"/>`);
// the wave next to the boat (left of it, never over Klotz): a smooth curl with foam, plus spray drops above it
// a broad foam wave (review 01.12.): rolls in from the left, its crest with a foam cap sloshes over the boat (it may touch Klotz
// only between 32.8 and 33.8 s, never the text), spray drops fly up; afterwards he is wet. Box x 470-1000, y 1560-1920.
const KPROP_WAVE = () => SV(530, 360, `<path d="M0 360 C20 250 80 190 170 160 C250 134 320 110 380 88 C440 68 500 74 518 108 C528 130 508 150 486 142 C468 136 470 116 488 112 C462 100 430 108 414 134 C396 166 430 240 516 296 V364 Z" fill="${SEA}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M40 300 C80 230 150 200 230 180" fill="none" stroke="${SEA_L}" stroke-width="12" stroke-linecap="round"/>
  <g id="k-wc"><path d="M150 168 C230 140 310 116 380 92 C436 74 480 78 496 102" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M150 168 C230 140 310 116 380 92 C436 74 480 78 496 102" fill="none" stroke="${FOAM}" stroke-width="20" stroke-linecap="round"/>
  ${[[250, 136, 20], [330, 108, 24], [400, 82, 26], [456, 76, 22], [494, 98, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="6"/>`).join("")}</g>`);
const SPRAY = [[300, 190, 1.2, -60], [340, 170, 1, -20], [380, 190, 1.1, -40], [250, 200, 0.9, -80], [400, 200, 0.8, 0], [200, 210, 0.8, -100], [320, 210, 0.9, -10], [360, 205, 0.7, -70], [280, 215, 0.7, -30]];
const KPROP_SPRAY = () => SV(430, 230, SPRAY.map(([x, y, sc], i) => `<g id="k-sp${i}"><path d="M${x} ${f2(y - 18 * sc)} Q${f2(x + 12 * sc)} ${y} ${x} ${f2(y + 12 * sc)} Q${f2(x - 12 * sc)} ${y} ${x} ${f2(y - 18 * sc)} Z" fill="${FOAM}" stroke="${K}" stroke-width="4"/></g>`).join(""));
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
      gsap.set("#k-wet", { opacity: 0, y: 0 });
      gsap.set("#k-pad", { opacity: 0, rotation: 0, transformOrigin: "78.6% 10%" });
      gsap.set("#k-crown", { opacity: 0, scale: 1, x: 0, y: 0, rotation: 0, transformOrigin: "50% 100%" });
      gsap.set("#k-wave", { opacity: 0, x: 0, scaleY: 1, transformOrigin: "0% 100%" });
      gsap.set("#k-spray", { opacity: 0 });
      gsap.set(["#k-armL", "#k-armR"], { opacity: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob (Klotz with his boat): an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -12, duration: ${f2(DUR / 80)}, ease: "sine.inOut", yoyo: true, repeat: 79 }, 0);
      // hook: shocked jump in the boat, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.06, 1], scaleX: [1, 1.07, 0.97, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
}
const padN = Math.round((PAD_OFF - 0.2 - PAD_ON - 0.15) / 0.5);
kJs += `      // GAG 1 (${PAD_ON}): "Und dann kommt Besuch" - Klotz picks up a paddle and paddles (the boat rocks), puts it away at ${PAD_OFF}
      tl.to("#k-pad", { opacity: 1, duration: 0.12, ease: "none" }, ${PAD_ON});
      tl.to("#k-pad", { keyframes: { rotation: [0, 22, -14, 0] }, duration: 0.5, ease: "sine.inOut", repeat: ${padN - 1} }, ${f2(PAD_ON + 0.15)});
      tl.to("#k-bob", { keyframes: { rotation: [0, -2, 0, 0] }, duration: 0.5, ease: "sine.inOut", repeat: ${padN - 1} }, ${f2(PAD_ON + 0.15)});
      tl.to("#k-pad", { opacity: 0, duration: 0.15, ease: "none" }, ${f2(PAD_OFF - 0.15)});
      // GAG 2 (${CROWN_ON}): "Adelstitel" - a paper crown grows on his head (he squashes with joy)
      tl.set("#k-crown", { opacity: 1 }, ${CROWN_ON});
      tl.fromTo("#k-crown", { scale: 0.2 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, ${CROWN_ON});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.04, 1] }, duration: 0.35, ease: "none" }, ${f2(CROWN_ON + 0.2)});
      // (${WAVE_T}) the foam wave rolls in from the left, rises, its crest sloshes over the boat, spray flies, it rolls back (gone by ${f2(WAVE_T + 0.9)})
      gsap.set("#k-wc", { svgOrigin: "300 160" });
      tl.set("#k-wave", { opacity: 1 }, ${WAVE_T});
      tl.fromTo("#k-wave", { x: -150, scaleY: 0.2 }, { x: 0, scaleY: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, ${WAVE_T});
      tl.fromTo("#k-wc", { rotation: 0 }, { keyframes: { rotation: [0, 10, 6] }, duration: 0.3, ease: "sine.inOut", immediateRender: false }, ${f2(WAVE_T + 0.3)});
      tl.set("#k-spray", { opacity: 1 }, ${f2(WAVE_T + 0.3)});
${SPRAY.map(([, , , dx], i) => `      tl.fromTo("#k-sp${i}", { x: 0, y: 0, opacity: 1 }, { keyframes: { x: [0, ${dx}], y: [0, ${-90 - (i % 4) * 25}, ${-20 - (i % 3) * 10}], opacity: [1, 1, 0] }, duration: 0.5, ease: "power1.out", immediateRender: false }, ${f2(WAVE_T + 0.3 + (i % 3) * 0.03)});`).join("\n")}
      tl.to("#k-wave", { x: -160, scaleY: 0.15, duration: 0.3, ease: "power2.in" }, ${f2(WAVE_T + 0.6)});
      tl.set(["#k-wave", "#k-spray"], { opacity: 0 }, ${f2(WAVE_T + 0.9)});
      tl.to("#k-wrap", { keyframes: { rotation: [0, -4, -1, 0] }, duration: 0.5, ease: "sine.inOut" }, ${f2(WAVE_T + 0.3)});
      tl.to("#k-wet", { opacity: 1, duration: 0.15, ease: "none" }, ${WET});
      tl.to("#k-wrap", { keyframes: { rotation: [0, -4, -1, 0] }, duration: 0.5, ease: "sine.inOut" }, ${f2(WAVE_T + 0.35)});
      tl.to("#k-crown", { rotation: 12, x: 6, y: 6, duration: 0.3, ease: "power2.out" }, ${WET});
${loopKF("#k-wet", "{ y: [0, 6, 0] }", f2(WET + 0.2), f2(LOOPK - WET - 0.3), 0.8)}
      // loop (${LOOPK}): crown, drops, paddle, wave off; frame-0 shock pose; only the boat stays, as in frame 0
      tl.set("#k-crown", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set("#k-wet", { opacity: 0, y: 0 }, ${LOOPK});
      tl.set(["#k-pad", "#k-wave", "#k-spray"], { opacity: 0 }, ${LOOPK});
      tl.set(["#k-armL", "#k-armR"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK}); tl.set("#k-bob", { rotation: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-boatb, #k-boatf { position: absolute; left: -50px; top: 160px; width: 345px; height: 170px; }
    #k-pad { position: absolute; left: -133px; top: 160px; width: 140px; height: 260px; }
    #k-crown { position: absolute; left: 70px; top: -42px; width: 120px; height: 86px; }
    #k-wave { position: absolute; left: 470px; top: 1560px; width: 530px; height: 360px; }
    #k-spray { position: absolute; left: 560px; top: 1440px; width: 430px; height: 230px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-wrap"><div id="k-bob">
      <div id="k-boatb" class="k-prop">${BOAT_BACK}</div>
      <div id="k-sq">
${klotzSvg}
        <div id="k-crown" class="k-prop">${KPROP_CROWN()}</div>
      </div>
      <div id="k-boatf" class="k-prop">${BOAT_FRONT}</div>
      <div id="k-pad" class="k-prop">${KPROP_PAD()}</div>
    </div></div>
    <div id="k-wave" class="k-prop">${KPROP_WAVE()}</div>
    <div id="k-spray" class="k-prop">${KPROP_SPRAY()}</div>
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
  [0.0, "impact", 0.3], [0.0, "surf", 0.35], [0.1, "flap", 0.3], [0.2, "gull", 0.3], [0.3, "boing", 0.25],
  [c("c02"), "pop1", 0.4], [c("c02") + 0.1, "swish", 0.3], [c("c02") + 0.2, "ratchet", 0.3], [c("c02") + 0.3, "surf", 0.3],
  [c("c03"), "pop1", 0.35], [c("c03") + 0.1, "pop2", 0.3], [c("c03") + 0.35, "whoosh1", 0.35], [c("c03") + 0.75, "ding", 0.3],
  [c("c04"), "paper", 0.35], [c("c04") + 0.2, "scribble", 0.3], [c("c04") + 0.6, "scribble", 0.3], [c("c04") + 0.7, "pop2", 0.35],
  [c("c05"), "pop1", 0.35], [c("c05") + 0.15, "pop2", 0.3], ...[0, 1, 2, 3].map((i) => [c("c05") + 0.35 + i * 0.24, "step", 0.4]), [c("c05") + 1.35, "thud", 0.3],
  [c("c06"), "fanfare", 0.4], [c("c06") + 0.05, "shimmer", 0.3], [c("c06") + 0.3, "hoist", 0.35], [c("c06") + 0.4, "sparkle", 0.3], [c("c06") + 0.55, "flap", 0.25],
  [c("c07"), "thud", 0.35], [c("c07") + 0.35, "gull", 0.35], [c("c07") + 0.4, "flap", 0.2],
  [c("c08"), "pop1", 0.35], [c("c08") + 0.1, "pop2", 0.3], [c("c08") + 0.5, "stamp", 0.35], [c("c08") + 0.55, "paper", 0.25],
  [c("c09"), "hmm", 0.3], ...SH.map(([, at], i) => [c("c09") + at, i % 2 ? "pop2" : "pop1", 0.35]), [c("c09") + 0.3, "womp", 0.3],
  ...[0, 1, 2].map((i) => [c("c10") + 0.25 + i * 0.12, "pop2", 0.3]), [c("c10") + 0.55, "hoist", 0.35], [c("c10") + 1.35, "sparkle", 0.3], [c("c10") + 1.35, "fanfare", 0.25],
  [c("c11"), "pop1", 0.3], [c("c11") + 0.2, "shipbell", 0.4], [c("c11") + 0.8, "shipbell", 0.3], ...[0, 1, 2].map((i) => [PAD_ON + 0.3 + i * 0.5, "paddle", 0.35]),
  [c("c12") - 0.05, "whoosh2", 0.35], [c("c12"), "drop", 0.4], [c("c12") + 0.55, "impact", 0.45], [c("c12") + 0.55, "fanfare", 0.4], [c("c12") + 0.5, "sparkle", 0.3], [c("c12") + 0.9, "swish", 0.25],
  [c("c13"), "pop1", 0.3], [c("c13") + 0.2, "zoom", 0.3], [c("c13") + 0.3, "surf", 0.35], [c("c13") + 0.4, "womp", 0.35],
  [c("c14") + 0.15, "whoosh2", 0.3], [c("c14") + 0.4, "stamp", 0.5], [c("c14") + 0.42, "paper", 0.3],
  [c("c15"), "pop1", 0.35], [c("c15") + 0.15, "pop2", 0.3], [CROWN_ON, "sparkle", 0.3], [c("c15") + 1.05, "click", 0.35], [c("c15") + 1.1, "ding", 0.3], [WAVE_T, "surf", 0.4], [f2(WAVE_T + 0.35), "splash", 0.5],
  [c("c16"), "pop1", 0.35], [c("c16") + 0.1, "shimmer", 0.25], [c("c16") + 0.6, "hmm", 0.3], [c("c16") + 1.5, "gull", 0.2],
  [LOOPK - 0.15, "whoosh2", 0.4], [LOOPK, "impact", 0.3], [LOOPK, "surf", 0.3], [LOOPK + 0.1, "flap", 0.25],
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
      <audio id="music-shanty" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", c("c12"), "musicgap", f2(c("c12") - 0.3));
