// Generator for Folge 35 "Ketchup war Medizin" (Staffel 4, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-34 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, numbers with a 16 px outline, plates appear as a whole and leave (>= 6 frames)
// before the next caption, Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop,
// every new scene is visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and
// every plate) is gone just before, no background detail behind the caption block.
// New in Folge 35 (all own flat drawings): three backgrounds (a 19th-century pharmacy with wooden shelves, glass jars with blank labels
// and a counter; a tiled test laboratory; a snack bar with a checkered floor); an old ketchup bottle WITHOUT a brand (round shoulders,
// a long neck, a cork, a cream label with a green pharmacy cross); a medicine spoon; a doctor silhouette with a top hat; a light bulb;
// a faceless tomato; a stylised belly (again at "Gegen DURCHFALL?") and stomach with gears; a pill box with the label TOMATE; red tomato pills; own sepia ads
// (no names); coins; a magnifying glass; a test tube; a cut pill; a red X; turning arrows; a pill box with a clock and a lightning
// arrow (the stylised laxative symbol, nothing gross); a fries tray; ketchup and mayo bowls.
// Klotz gag: he gets a tomato pill on his hand and is about to swallow it; at "KEINE Tomate!" he stops; at the punchline he throws it
// away in horror (it falls out of the picture); at the end he dips a fry into his own little ketchup cup and grins; before the loop the
// fry and the cup fall out of the picture.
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
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", CREAMD = "#E9D9B8";
const TOM = "#E8382E", TOMD = "#B5221C", TOML = "#FF7A5C", LEAF = "#3FA34D", LEAFD = "#25702F";   // tomato, ketchup red, leaf green
const KET = "#C8221A", KETD = "#8E140F";
const SIL = "#34407A", SILD = "#283466", SILL = "#56649E";                                  // silhouette
const SEP = "#E9D6AE", SEPD = "#C2A06A", INK = "#4A3420";                                  // sepia paper, brown ink
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const GLASS = "#9FD3F0", GLASSD = "#5E9CC2", GREEN = "#3FD17A", GREEND = "#239A55";
const SKIN = "#F2C9A0", SKIND = "#C9946A", PINK = "#F49AA6", PINKD = "#C2606E";
const STEEL = "#D7DEEA", STEELD = "#8D98AE", TIN = "#C9B37A", TIND = "#8E7840";
const FRY = "#FFC94A", FRYD = "#D99A1E", MAYO = "#FFF6D2", MAYOD = "#E4D49A", GOLD = "#F5C542", GOLDD = "#B8861A";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.7], ["c03", 2.1], ["c04", 2.3], ["c05", 2.2], ["c06", 2.3], ["c07", 2.7], ["c08", 2.3], ["c09", 2.3],
  ["c10", 2.3], ["c11", 2.3], ["c12", 2.7], ["c13", 2.3], ["c14", 2.3], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, idee: C.c02, gesund: C.c03, durchfall: C.c04, verdauung: C.c05, pillen: C.c06, geschaeft: C.c07, nachahmer: C.c08,
  pruefen: C.c09, keine: C.c10, gegenteil: C.c11, abfuehr: C.c12, vorbei: C.c13, sosse: C.c14, frage: [C.c15[0], DUR],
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
// a plate leaves over 6+ frames (0.2 s) before the next caption's first word (that starts 0.1 s before the cut): gone at d - 0.27,
// the scene stays (no empty frame)
const plateOut = (sel, d) => `      tl.to("${sel}", { scale: 0.6, opacity: 0, duration: 0.2, ease: "power2.in" }, ${f2(d - 0.47)});`;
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

// ================= own drawings (Folge 35) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// consecutive fromTo segments along a list of states (no keyframe tweens: cold seeks stay exact)
const seq = (sel, P, t0, d, ease = "none") => { const n = P.length - 1, sd = d / n; let o = "";
  const js = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${js(P[k])}, { ...${js(P[k + 1])}, duration: ${f2(sd)}, ease: "${ease}", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };

// --- a big question mark (viewBox 100 x 140) ---
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
// --- an exclamation mark (viewBox 60 x 140) ---
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
// --- a heart (viewBox 100 x 90) ---
const HEART = (col = RED) => SV(100, 90, `<path d="M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 22 Q28 14 36 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
// --- a green plus (pharmacy cross, viewBox 100 x 100; green, so it is never the red-cross emblem) ---
const PLUS = (col = GREEN) => SV(100, 100, `<path d="M36 6 H64 V36 H94 V64 H64 V94 H36 V64 H6 V36 H36 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M42 14 V40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);

// --- the OLD ketchup bottle (viewBox 240 x 560): NO brand. Round shoulders, a long neck, a cork, glass with red ketchup inside, an
// oval cream label with a green pharmacy cross (no text, no keystone, no neck band) ---
const BOTTLE = (p) => SV(240, 560, `<path d="M96 46 H144 V150 C144 200 220 212 220 272 V508 Q220 546 184 546 H56 Q20 546 20 508 V272 C20 212 96 200 96 150 Z" fill="${GLASS}" fill-opacity=".45" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M103 118 H137 V154 C137 208 211 218 211 276 V504 Q211 537 180 537 H60 Q29 537 29 504 V276 C29 218 103 208 103 154 Z" fill="${KET}"/>
  <path d="M40 300 C40 260 60 240 90 226" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".4"/><path d="M200 300 V480" stroke="${KETD}" stroke-width="10" stroke-linecap="round" opacity=".6"/>
  <path d="${ell(120, 386, 82, 90)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/><path d="${ell(120, 386, 70, 78)}" fill="none" stroke="${GREEND}" stroke-width="4" stroke-dasharray="10 7"/>
  <g transform="translate(84 350) scale(0.72)">${inner(PLUS())}</g>
  <path d="M110 70 V140" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
  <g id="${p}-ck"><path d="${rr(88, 6, 64, 54, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M100 20 H140 M100 36 H132" stroke="${WOODD}" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`);
// --- a medicine spoon with ketchup and four tomato pills on it (viewBox 360 x 140), bowl at the right ---
const SPOON = () => SV(360, 140, `${outl("M18 92 Q120 84 214 72", STEEL, 22, 14)}<path d="${ell(282, 68, 72, 46)}" fill="${STEEL}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(286, 66, 54, 30)}" fill="${KET}"/><path d="M40 86 H150" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  ${[[252, 50], [300, 40], [322, 70], [276, 78]].map(([x, y]) => `<g transform="translate(${x - 22} ${y - 23}) scale(0.44)">${inner(PILL())}</g>`).join("")}`);

// --- the doctor silhouette (viewBox 400 x 560), profile to the right: a tall top hat with a band, a coat with lapels, a bow tie
// hint, a high collar; flat navy with outline (no portrait). <p>-hd head group ---
const DOC = (p) => SV(400, 560, `<path d="M20 560 C24 470 96 432 170 420 L258 420 C330 432 384 470 392 560 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M190 424 L170 520 M238 424 L258 520" fill="none" stroke="${SILL}" stroke-width="7" stroke-linecap="round"/>
  <path d="${rr(178, 340, 72, 96, 20)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M190 430 L214 444 L238 430 L238 462 L214 448 L190 462 Z" fill="${SILL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <g id="${p}-hd"><path d="M214 206 C262 206 290 238 293 276 L318 320 L292 330 C290 362 262 388 214 388 C168 388 134 346 134 296 C134 246 168 206 214 206 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${ell(194, 302, 12, 19)}" fill="${SILD}" stroke="${K}" stroke-width="4"/><path d="M160 260 C150 300 156 330 170 350" fill="none" stroke="${SILD}" stroke-width="10" stroke-linecap="round"/>
    <path d="M152 216 L162 40 H282 L290 216 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M156 178 H288" stroke="${SILL}" stroke-width="16"/>
    <path d="M178 60 V160" stroke="${SILL}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    <path d="${ell(222, 214, 118, 18)}" fill="${SILD}" stroke="${K}" stroke-width="6"/></g>`);
// --- a light bulb (viewBox 200 x 280): <p>-gl the lit glass (yellow), <p>-ry rays ---
const BULB = (p) => { let ry = ""; for (let i = 0; i < 7; i++) { const a = (-180 + i * 30) * Math.PI / 180; ry += `M${f1(100 + 96 * Math.cos(a))} ${f1(100 + 96 * Math.sin(a))} L${f1(100 + 124 * Math.cos(a))} ${f1(100 + 124 * Math.sin(a))} `; }
  return SV(200, 280, `<g id="${p}-ry">${outl(ry, YEL, 10, 10)}</g>
  <path d="M100 18 C146 18 178 52 178 96 C178 130 154 148 142 172 H58 C46 148 22 130 22 96 C22 52 54 18 100 18 Z" fill="#FFF6C8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-gl" d="M100 18 C146 18 178 52 178 96 C178 130 154 148 142 172 H58 C46 148 22 130 22 96 C22 52 54 18 100 18 Z" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M78 168 V128 L92 110 L100 126 L108 110 L122 128 V168" fill="none" stroke="#C9871A" stroke-width="6" stroke-linejoin="round"/>
  <path d="M52 76 Q60 46 88 38" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(60, 170, 80, 74, 12)}" fill="${STEEL}" stroke="${K}" stroke-width="7"/><path d="M62 194 H138 M62 218 H138" stroke="${STEELD}" stroke-width="6"/><path d="M80 244 H120 L110 266 H90 Z" fill="${STEELD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`); };
// --- a tomato WITHOUT a face (viewBox 360 x 340): lobed body, creases, a highlight, a green calyx and stem ---
const TOMATO = (p) => SV(360, 340, `<path d="M180 64 C262 50 342 112 340 202 C338 292 270 332 180 332 C90 332 22 292 20 202 C18 112 98 50 180 64 Z" fill="${TOM}" stroke="${K}" stroke-width="8"/>
  <path d="M122 84 C100 130 104 184 122 226 M238 84 C260 130 256 184 238 226" fill="none" stroke="${TOMD}" stroke-width="7" stroke-linecap="round" opacity=".55"/>
  <path d="${ell(104, 140, 30, 18)}" transform="rotate(-30 104 140)" fill="#fff" opacity=".45"/><path d="M300 230 C292 280 250 306 200 312" fill="none" stroke="${TOMD}" stroke-width="10" stroke-linecap="round" opacity=".5"/>
  <g id="${p}-lf"><path d="${star(180, 70, 66, 20, 5)}" fill="${LEAF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(171, 10, 18, 58, 8)}" fill="${LEAFD}" stroke="${K}" stroke-width="6"/></g>`);
// --- a stylised belly (viewBox 320 x 360): a round tummy with a navel and a waistband (clipped), rumble lines <p>-zz at the sides ---
const BELLY = (p) => SV(320, 360, `<defs><clipPath id="${p}-cp"><path d="${ell(160, 178, 132, 150)}"/></clipPath></defs>
  <path d="${ell(160, 178, 132, 150)}" fill="${SKIN}" stroke="${K}" stroke-width="8"/>
  <g clip-path="url(#${p}-cp)"><path d="M0 262 H320 V360 H0 Z" fill="#4A6ACF"/><path d="M0 262 H320" stroke="${K}" stroke-width="7"/><path d="M0 284 H320" stroke="#6E8AE6" stroke-width="6" stroke-dasharray="14 10"/></g>
  <path d="${ell(160, 178, 132, 150)}" fill="none" stroke="${K}" stroke-width="8"/>
  <path d="M146 196 Q160 212 174 196" fill="none" stroke="${SKIND}" stroke-width="7" stroke-linecap="round"/><path d="M80 90 Q100 66 130 58" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/>
  <g id="${p}-zz">${outl("M-34 120 l14 14 l-14 14 l14 14 l-14 14", "#fff", 6, 8)}${outl("M354 120 l-14 14 l14 14 l-14 14 l14 14", "#fff", 6, 8)}</g>`);
// --- a gear path (centre, outer radius, teeth) ---
const GEARP = (cx, cy, R, n) => { const r0 = R * 0.78; let d = ""; for (let i = 0; i < n; i++) { const a0 = (i / n) * 2 * Math.PI, w = Math.PI / n;
  for (const [a, r] of [[a0 - w * 0.5, r0], [a0 - w * 0.3, R], [a0 + w * 0.3, R], [a0 + w * 0.5, r0]]) d += `${d ? "L" : "M"}${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))} `; }
  return d + "Z"; };
const GEAR = (p, col = YEL, n = 9) => SV(200, 200, `<g id="${p}-g"><path d="${GEARP(100, 100, 92, n)}" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(100, 100, 28)}" fill="${CREAM}" stroke="${K}" stroke-width="7"/></g>`);
// --- a stylised stomach (viewBox 340 x 360): a pink bean shape with the gullet at the top; two gears inside (<p>-g0 at 200 240,
// <p>-g1 at 128 196) ---
const STOMACH = (p) => SV(340, 360, `<path d="M112 14 C112 60 94 82 84 110 C54 190 72 300 170 322 C262 342 326 282 314 200 C304 140 252 128 222 156 C202 176 184 168 176 140 C168 110 172 60 172 14 Z" fill="${PINK}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M120 120 C102 170 104 250 160 286" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/><path d="M290 220 C284 270 248 300 206 304" fill="none" stroke="${PINKD}" stroke-width="9" stroke-linecap="round" opacity=".6"/>
  <g id="${p}-g0"><path d="${GEARP(214, 236, 54, 9)}" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(214, 236, 16)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/></g>
  <g id="${p}-g1"><path d="${GEARP(134, 188, 36, 7)}" fill="${STEEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(134, 188, 11)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/></g>`);

// --- a round pill tin (viewBox 440 x 320): lid <p>-ld (pivot 30 96), body with bands and a highlight. label: "plate" (a cream field
// left free for a DOM plate), "tomato" (a little tomato icon), "q" (a question mark), "bolt" (a clock and a lightning arrow:
// the stylised "works fast" symbol of the punchline, nothing gross), "none" ---
const MINITOM = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M0 -30 C38 -34 52 -6 50 12 C48 36 26 46 0 46 C-26 46 -48 36 -50 12 C-52 -6 -38 -34 0 -30 Z" fill="${TOM}" stroke="${K}" stroke-width="6"/><path d="${star(0, -26, 26, 8, 5)}" fill="${LEAF}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${ell(-22, -6, 10, 6)}" fill="#fff" opacity=".5"/></g>`;
const PBOX = (p, o = {}) => { const col = o.col || TIN, cold = o.cold || TIND, lid = o.lid || GOLD, lab = o.label || "plate";
  const icon = { plate: "", none: "", tomato: MINITOM(220, 192, 1.1),
    q: `<g transform="translate(176 140) scale(0.62)">${inner(QM(RED))}</g>`,
    bolt: `<path d="${circ(160, 196, 44)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M160 166 V196 L182 210" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M236 142 L292 142 L268 186 L304 186 L240 258 L254 206 L222 206 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>` }[lab];
  return SV(440, 320, `<path d="${rr(24, 84, 392, 226, 34)}" fill="${col}" stroke="${K}" stroke-width="8"/><path d="M28 116 H412 M28 282 H412" stroke="${cold}" stroke-width="7"/>
  <path d="M48 140 V258" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".4"/>
  ${lab === "plate" ? "" : `<path d="${rr(76, 130, 288, 132, 20)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>${icon}`}
  <g id="${p}-ld"><path d="${rr(10, 26, 420, 78, 28)}" fill="${lid}" stroke="${K}" stroke-width="8"/><path d="M40 50 H180" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>${MINITOM(330, 62, 0.52)}</g>`); };
// --- one red tomato pill (viewBox 100 x 100): round, a score line, a little green leaf mark, a highlight ---
const PILL = () => SV(100, 100, `<path d="${circ(50, 52, 42)}" fill="${TOM}" stroke="${K}" stroke-width="7"/><path d="M18 56 H82" stroke="${TOMD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M50 22 Q62 12 72 20 Q62 30 50 22 Z" fill="${LEAF}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${ell(34, 36, 10, 6)}" fill="#fff" opacity=".55"/>`);
// --- a cut pill (viewBox 360 x 200): two halves <p>-hL / <p>-hR; inside dull grey-beige chalk powder (no tomato red) ---
const CUTPILL = (p) => { const R = mulberry32(35); let sp = ""; for (let i = 0; i < 18; i++) sp += circ(f1(40 + R() * 100), f1(60 + R() * 80), f1(3 + R() * 3)) + " ";
  let sp2 = ""; for (let i = 0; i < 18; i++) sp2 += circ(f1(220 + R() * 100), f1(60 + R() * 80), f1(3 + R() * 3)) + " ";
  return SV(360, 200, `<g id="${p}-hL"><path d="M170 10 A90 90 0 0 0 170 190 Z" fill="${TOM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M160 26 A74 74 0 0 0 160 174 Z" fill="#D9D2C2" stroke="#A89E88" stroke-width="5"/><path d="${sp}" fill="#B8AE98"/></g>
  <g id="${p}-hR"><path d="M190 10 A90 90 0 0 1 190 190 Z" fill="${TOM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M200 26 A74 74 0 0 1 200 174 Z" fill="#D9D2C2" stroke="#A89E88" stroke-width="5"/><path d="${sp2}" fill="#B8AE98"/></g>`); };
// --- a big red X (viewBox 300 x 300), two strokes <p>-x0 / <p>-x1 with pathLength 1 (drawn on) ---
const BIGX = (p) => SV(300, 300, ["M50 50 L250 250", "M250 50 L50 250"].map((d, i) => `<path id="${p}-o${i}" d="${d}" pathLength="1" fill="none" stroke="${K}" stroke-width="64" stroke-linecap="round" stroke-dasharray="1 1"/><path id="${p}-x${i}" d="${d}" pathLength="1" fill="none" stroke="${RED}" stroke-width="44" stroke-linecap="round" stroke-dasharray="1 1"/>`).join(""));
// --- a fat arrow pointing up (viewBox 160 x 320); two colour layers <p>-gn (green) / <p>-rd (red, hidden at first) ---
const ARROWUP = (p) => { const d = "M80 10 L150 110 H110 V306 H50 V110 H10 Z";
  return SV(160, 320, `<path id="${p}-gn" d="${d}" fill="${GREEN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path id="${p}-rd" d="${d}" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round" opacity="0"/><path d="M64 130 V280" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".4"/>`); };
// --- a magnifying glass (viewBox 300 x 300): lens at 110 110 (r 86), wooden handle to the lower right ---
const LUPE = () => SV(300, 300, `<path d="M172 172 L276 276" stroke="${K}" stroke-width="50" stroke-linecap="round"/><path d="M176 176 L274 274" stroke="${WOOD}" stroke-width="34" stroke-linecap="round"/><path d="M196 196 L262 262" stroke="${WOODL}" stroke-width="8" stroke-linecap="round" opacity=".6"/>
  <path d="${circ(110, 110, 86)}" fill="${GLASS}" fill-opacity=".35" stroke="${K}" stroke-width="22"/><path d="${circ(110, 110, 86)}" fill="none" stroke="${STEEL}" stroke-width="10"/>
  <path d="M62 84 Q74 56 104 48" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>`);
// --- a test tube in a small wooden stand (viewBox 160 x 420): liquid <p>-lq, bubbles <p>-b0..2 ---
const TUBE = (p) => SV(160, 420, `<path d="M44 20 H116 V318 Q116 356 80 356 Q44 356 44 318 Z" fill="${GLASS}" fill-opacity=".35" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-lq" d="M50 190 Q80 180 110 190 V318 Q110 350 80 350 Q50 350 50 318 Z" fill="${TOML}"/>
  ${[0, 1, 2].map((i) => `<path id="${p}-b${i}" d="${circ(64 + i * 16, 320 - i * 22, 7 - i)}" fill="#fff" opacity=".75"/>`).join("")}
  <path d="M60 40 V170" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/><path d="${rr(34, 8, 92, 22, 10)}" fill="${GLASS}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(8, 300, 144, 40, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(18, 340, 26, 72, 6)} ${rr(116, 340, 26, 72, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>`);
// --- a small dish with three pills (viewBox 400 x 140) ---
const DISH = () => SV(400, 140, `<path d="${ell(200, 96, 186, 38)}" fill="#F4F6FB" stroke="${K}" stroke-width="8"/><path d="${ell(200, 90, 150, 24)}" fill="#DCE2EE"/>
  ${[[130, 70], [200, 58], [270, 72]].map(([x, y]) => `<g transform="translate(${x - 34} ${y - 36}) scale(0.68)">${inner(PILL())}</g>`).join("")}`);
// --- an own sepia newspaper ad (viewBox 380 x 520): a double frame, a dark band with stars (no name, no text), a drawn pill tin and a
// tomato in brown ink, text as lines, a pointing star. v: layout variant ---
const AD = (p, v = 0) => { let lines = ""; for (let i = 0; i < 5; i++) lines += `M44 ${380 + i * 24} H${i === 4 ? 220 : 336} `;
  const tin = `<path d="${rr(v ? 196 : 52, 168, 140, 96, 14)}" fill="none" stroke="${INK}" stroke-width="7"/><path d="${rr(v ? 188 : 44, 150, 156, 30, 10)}" fill="${SEPD}" stroke="${INK}" stroke-width="6"/><path d="${circ(v ? 266 : 122, 222, 22)}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  const tom = `<g transform="translate(${v ? 118 : 262} 216) scale(0.95)"><path d="M0 -30 C38 -34 52 -6 50 12 C48 36 26 46 0 46 C-26 46 -48 36 -50 12 C-52 -6 -38 -34 0 -30 Z" fill="none" stroke="${INK}" stroke-width="7"/><path d="${star(0, -26, 26, 8, 5)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return SV(380, 520, `<path d="M10 10 H370 V510 H10 Z" fill="${SEP}" stroke="${K}" stroke-width="8"/><path d="M26 26 H354 V494 H26 Z" fill="none" stroke="${INK}" stroke-width="5"/>
  <path d="M40 44 H340 V112 H40 Z" fill="${INK}" opacity=".88"/><path d="${star(78, 78, 18, 8)} ${star(302, 78, 18, 8)} ${star(190, 78, 14, 6)}" fill="${SEP}"/>
  <path d="M110 70 H160 M220 70 H270 M110 90 H160 M220 90 H270" stroke="${SEP}" stroke-width="8" stroke-linecap="round" opacity=".5"/>
  ${tin}${tom}<path d="M44 300 H336 M44 312 H336" stroke="${INK}" stroke-width="4"/>
  <path d="M60 340 H320" stroke="${INK}" stroke-width="16" stroke-linecap="round" opacity=".75"/>
  <path d="${lines}" stroke="${SEPD}" stroke-width="10" stroke-linecap="round"/>
  <path d="${star(300, 470, 16, 7)}" fill="${INK}"/><path d="M10 510 H370 V10" fill="none" stroke="${SEPD}" stroke-width="6" opacity=".5"/>`); };
// --- red cross-out strokes over an ad (viewBox 380 x 520): <p>-c0 / <p>-c1 with pathLength 1 ---
const CROSS = (p) => SV(380, 520, ["M40 60 L340 460", "M340 60 L40 460"].map((d, i) => `<path id="${p}-k${i}" d="${d}" pathLength="1" fill="none" stroke="${K}" stroke-width="46" stroke-linecap="round" stroke-dasharray="1 1"/><path id="${p}-c${i}" d="${d}" pathLength="1" fill="none" stroke="${RED}" stroke-width="30" stroke-linecap="round" stroke-dasharray="1 1"/>`).join(""));
// --- a coin seen from the front (viewBox 100 x 100), a star in the middle (no currency sign) ---
const COIN = () => SV(100, 100, `<path d="${circ(50, 50, 44)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="${circ(50, 50, 32)}" fill="none" stroke="${GOLDD}" stroke-width="5"/><path d="${star(50, 50, 18, 8)}" fill="${GOLDD}"/><path d="M26 34 Q32 22 44 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
// --- a coin lying in a stack (viewBox 140 x 50) ---
const COINS = () => SV(140, 50, `<path d="M8 18 V30 Q8 44 70 44 Q132 44 132 30 V18" fill="${GOLDD}" stroke="${K}" stroke-width="6"/><path d="${ell(70, 18, 62, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${star(70, 18, 9, 4)}" fill="${GOLDD}"/>`);
// --- a fries tray (viewBox 360 x 380): red-white striped paper cup, fries sticking out, a ketchup dollop <p>-kd on top ---
const FRIES = (p) => { let fr = ""; const F = [[86, 40, -10], [126, 20, -4], [166, 6, 2], [206, 14, 6], [246, 30, 10], [106, 70, -16], [226, 60, 14], [150, 54, -2], [190, 44, 4]];
  for (const [x, y, r] of F) fr += `<path d="${rr(x, y, 30, 200, 6)}" transform="rotate(${r} ${x + 15} 240)" fill="${FRY}" stroke="${K}" stroke-width="6"/><path d="M${x + 9} ${y + 16} V${y + 120}" transform="rotate(${r} ${x + 15} 240)" stroke="#FFE69A" stroke-width="5" stroke-linecap="round"/>`;
  let st = ""; for (let i = 0; i < 6; i++) st += `<path d="M${40 + i * 48} 150 H${64 + i * 48} L${74 + i * 36 * 0.9} 370 H${60 + i * 36 * 0.9} Z" fill="${RED}"/>`;
  return SV(360, 380, `${fr}<defs><clipPath id="${p}-cp"><path d="M30 150 H330 L292 370 H68 Z"/></clipPath></defs>
  <path d="M30 150 H330 L292 370 H68 Z" fill="#fff"/><g clip-path="url(#${p}-cp)">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${10 + i * 50} 150 H${36 + i * 50} L${50 + i * 40} 370 H${24 + i * 40} Z" fill="${RED}"/>`).join("")}</g>
  <path d="M30 150 H330 L292 370 H68 Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M26 150 H334" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
  <g id="${p}-kd"><path d="M120 58 C130 26 170 16 196 30 C224 18 262 34 254 66 C270 84 246 104 222 96 C206 112 170 114 156 98 C128 106 104 84 120 58 Z" fill="${KET}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M150 46 Q168 34 188 40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/></g>`); };
// --- a sauce bowl (viewBox 260 x 200): white bowl, sauce top (col), one fry dipped in it ---
const BOWL = (p, col, cold) => SV(260, 200, `<g id="${p}-fr"><path d="${rr(150, 0, 28, 150, 6)}" transform="rotate(16 164 120)" fill="${FRY}" stroke="${K}" stroke-width="6"/></g>
  <path d="M12 84 H248 Q240 192 130 192 Q20 192 12 84 Z" fill="#F4F6FB" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(130, 84, 118, 26)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M70 78 Q100 66 136 70" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M200 96 Q206 110 198 124" fill="none" stroke="${cold}" stroke-width="8" stroke-linecap="round"/>
  <path d="M40 120 Q60 160 110 172" fill="none" stroke="#C9D3E6" stroke-width="9" stroke-linecap="round"/>`);
// --- speed lines (viewBox 120 x 160) ---
const SPEED = (dir = 1) => SV(120, 160, `${outl(dir > 0 ? "M10 30 H100 M30 80 H110 M10 130 H90" : "M110 30 H20 M90 80 H10 M110 130 H30", "#fff", 8, 8)}`);
// --- a curved arrow (viewBox 240 x 140) from the left to the right ---
const CARROW = () => SV(240, 140, outl("M16 110 C60 20 160 10 214 70 M180 70 H218 V30", YEL, 14, 12));
// --- a small lightning bolt (viewBox 90 x 140) ---
const BOLT = () => SV(90, 140, `<path d="M50 6 L12 78 H42 L30 134 L80 52 H50 L64 6 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the old ketchup bottle big, a spoon with ketchup, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-bt`, cls, 230, 800, 270, 630, BOTTLE(`${p}-bt`), "50% 100%")}
${box(`${p}-sp`, cls, 548, 1140, 400, 156, SPOON(), "10% 60%")}
${box(`${p}-qm`, cls, 820, 812, 114, 160, QM(), "50% 100%")}
${SPARKS(p, [[150, 880], [600, 900], [700, 1360]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-bt", { rotation: 0, scaleY: 1 }); gsap.set("#${p}-sp", { rotation: -10, y: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-bt`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 2.6)}
${loopKF(`#${p}-sp`, "{ rotation: [-10, -14, -10], y: [0, -10, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: alte Ketchup-Flasche (ohne Marke) mit Apotheken-Plus, Loeffel mit Ketchup, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= IDEE: the doctor silhouette with a top hat, a light bulb lights up (c02) =================
{
  const p = "idee";
  const [s, d] = S(p);
  scenes.push(scene(p, "Arzt-Silhouette mit Zylinder, Gluehbirne leuchtet auf", s, d, "",
    `${box("idee-dc", "idee-stk", 160, 800, 420, 588, DOC("idee-dc"), "50% 100%")}
${box("idee-bl", "idee-stk", 650, 810, 190, 266, BULB("idee-bl"), "50% 100%")}
${SPARKS(p, [[900, 900], [620, 1150]], 52)}`,
    `${pop("#idee-dc", 0, 0.85, 0.3, 0, 30)}
${pop("#idee-bl", 0, 0.7, 0.25)}
      // the bulb is off at first, then it lights up with rays, and he looks up to it
      tl.fromTo("#idee-bl-gl", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: true }, 0.55);
      gsap.set("#idee-bl-ry", { svgOrigin: "100 100" });
      tl.fromTo("#idee-bl-ry", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.55);
      tl.to("#idee-bl", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 0.55);
${loopKF("#idee-bl-ry", "{ scale: [1, 1.08, 1], opacity: [1, 0.7, 1] }", 0.8, f2(d - 0.9), 0.5)}
      gsap.set("#idee-dc-hd", { svgOrigin: "214 380" });
      tl.fromTo("#idee-dc-hd", { rotation: 0 }, { rotation: -7, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.6);
${loopKF("#idee-dc-hd", "{ rotation: [-7, -3, -7] }", 0.95, f2(d - 1.05), 0.6)}
      tl.fromTo(["#idee-s0", "#idee-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.65);
${twinkle(p, 2, 0.65, f2(d - 0.75))}`));
}

// ================= GESUND: a big tomato without a face, hearts and sparkles (c03) =================
{
  const p = "gesund";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosse Tomate ohne Gesicht, Herzen und Funkeln", s, d, "",
    `${box("gesund-tm", "gesund-stk", 250, 860, 430, 406, TOMATO("gesund-tm"), "50% 100%")}
${box("gesund-h0", "gesund-stk", 720, 880, 120, 108, HEART())}
${box("gesund-h1", "gesund-stk", 120, 1000, 96, 86, HEART())}
${box("gesund-h2", "gesund-stk", 740, 1160, 90, 81, HEART())}
${SPARKS(p, [[200, 900], [700, 1060], [180, 1230]], 56)}`,
    `${pop("#gesund-tm", 0, 0.7, 0.3, 0, 40)}
${loopKF("#gesund-tm", "{ scaleY: [1, 0.95, 1.03, 1], scaleX: [1, 1.04, 0.98, 1] }", 0.3, f2(d - 0.4), 0.6)}
      gsap.set("#gesund-tm-lf", { svgOrigin: "180 70" });
${loopKF("#gesund-tm-lf", "{ rotation: [0, -8, 0, 8, 0] }", 0.3, f2(d - 0.4), 1.2)}
${[0, 1, 2].map((i) => `      tl.fromTo("#gesund-h${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.25 + i * 0.15)});
${loopKF(`#gesund-h${i}`, "{ scale: [1, 1.15, 1], y: [0, -8, 0] }", f2(0.5 + i * 0.15), f2(d - 0.6 - i * 0.15), 0.55)}`).join("\n")}
${twinkle(p, 3, 0, f2(d - 0.1))}`));
}

// ================= DURCHFALL: the bottle, a curved arrow to a stylised belly; a green plus appears, the rumble calms (c04) =================
{
  const p = "durchfall";
  const [s, d] = S(p);
  scenes.push(scene(p, "Flasche, Pfeil auf stilisierten Bauch, gruenes Plus", s, d, "",
    `${box("durchfall-bt", "durchfall-stk", 130, 860, 200, 467, BOTTLE("durchfall-bt"), "50% 100%")}
${box("durchfall-ar", "durchfall-stk", 330, 900, 240, 140, CARROW())}
${box("durchfall-by", "durchfall-stk", 600, 880, 300, 338, BELLY("durchfall-by"), "50% 100%")}
${box("durchfall-pl", "durchfall-stk", 700, 960, 100, 100, PLUS())}`,
    `${pop("#durchfall-bt", 0, 0.85, 0.25)}
${pop("#durchfall-by", 0, 0.85, 0.25)}
      tl.fromTo("#durchfall-ar", { opacity: 0, scale: 0.5, x: -40 }, { opacity: 1, scale: 1, x: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
${loopKF("#durchfall-ar", "{ x: [0, 12, 0] }", 0.45, f2(d - 0.55), 0.5)}
      // the belly rumbles (small shake, rumble lines), then the plus pops on and it calms down
${loopKF("#durchfall-by", "{ x: [0, -5, 5, 0] }", 0.1, 0.8, 0.2)}
      gsap.set("#durchfall-by-zz", { opacity: 1 });
      tl.to("#durchfall-by-zz", { opacity: 0, duration: 0.15, ease: "none" }, 1.0);
      tl.fromTo("#durchfall-pl", { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.95);
${loopKF("#durchfall-pl", "{ scale: [1, 1.12, 1] }", 1.2, f2(d - 1.3), 0.5)}
${loopKF("#durchfall-bt", "{ rotation: [0, 8, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= VERDAUUNG: a stylised stomach with turning gears, more gears beside it (c05) =================
{
  const p = "verdauung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Stilisierter Magen mit drehenden Zahnraedern", s, d, "",
    `${box("verdauung-st", "verdauung-stk", 330, 840, 380, 402, STOMACH("verdauung-st"), "50% 100%")}
${box("verdauung-g0", "verdauung-stk", 130, 1100, 160, 160, GEAR("verdauung-g0", STEEL, 9))}
${box("verdauung-g1", "verdauung-stk", 760, 960, 140, 140, GEAR("verdauung-g1", YEL, 8))}
${SPARKS(p, [[200, 920], [860, 1200]], 52)}`,
    `${pop("#verdauung-st", 0, 0.85, 0.3, 0, 30)}
${pop("#verdauung-g0", 0.05, 0.6, 0.25)}
${pop("#verdauung-g1", 0.1, 0.6, 0.25)}
      gsap.set("#verdauung-st-g0", { svgOrigin: "214 236" }); gsap.set("#verdauung-st-g1", { svgOrigin: "134 188" });
      tl.fromTo("#verdauung-st-g0", { rotation: 0 }, { rotation: 200, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#verdauung-st-g1", { rotation: 0 }, { rotation: -300, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#verdauung-g0", { rotation: 0 }, { rotation: -160, duration: ${f2(d - 0.35)}, ease: "none", immediateRender: false }, 0.35);
      tl.fromTo("#verdauung-g1", { rotation: 0 }, { rotation: 200, duration: ${f2(d - 0.35)}, ease: "none", immediateRender: false }, 0.35);
${loopKF("#verdauung-st", "{ scaleY: [1, 1.03, 1], rotation: [0, -2, 0] }", 0.3, f2(d - 0.4), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= PILLEN: the pill tin "TOMATE", its lid lifts, pills roll out (c06); Klotz gets one =================
{
  const p = "pillen";
  const [s, d] = S(p);
  const PILLS = [[620, 1010, 0.35], [750, 1080, 0.45], [870, 990, 0.55], [660, 1190, 0.6], [800, 1230, 0.7]];
  scenes.push(scene(p, "Pillendose TOMATE, Deckel hebt sich, rote Pillen kullern", s, d, "",
    `      <div id="pillen-bx" style="${abs(130, 920, 460, 334)}transform-origin:50% 100%;">
${box("pillen-tn", "pillen-stk", 0, 0, 460, 334, PBOX("pillen-tn", { label: "plate" }))}
${plate("pillen-pl", 58, 132, 344, 140, "TOMATE", 74, `background:${CREAM};`, KETD)}
      </div>
${PILLS.map(([x, y], i) => box(`pillen-p${i}`, "pillen-stk", x, y, 92, 92, PILL())).join("\n")}`,
    `${pop("#pillen-bx", 0, 0.85, 0.3, 0, 30)}
      gsap.set("#pillen-tn-ld", { svgOrigin: "24 100" });
      tl.fromTo("#pillen-tn-ld", { rotation: 0, y: 0 }, { rotation: -16, y: -30, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.25);
${loopKF("#pillen-tn-ld", "{ rotation: [-16, -12, -16] }", 0.5, f2(d - 0.6), 0.5)}
${PILLS.map(([x, y, t0], i) => `      tl.fromTo("#pillen-p${i}", { opacity: 0, x: ${560 - x}, y: ${960 - y}, rotation: -200, scale: 0.5 }, { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, ${t0});
${loopKF(`#pillen-p${i}`, "{ y: [0, -10, 0], rotation: [0, 10, 0] }", f2(t0 + 0.45), f2(d - t0 - 0.55), 0.5 + i * 0.07)}`).join("\n")}
${loopKF("#pillen-bx", "{ rotation: [0, -2, 0, 2, 0] }", 0.35, f2(d - 0.45), 1.0)}`));
}

// ================= GESCHAEFT: two own sepia ads (no names), coins fall onto a growing stack (c07) =================
{
  const p = "geschaeft";
  const [s, d] = S(p);
  const ST = [0, 1, 2, 3, 4];
  scenes.push(scene(p, "Eigene Sepia-Zeitungsanzeigen ohne Namen, Muenzen stapeln sich", s, d, "",
    `${box("geschaeft-a0", "geschaeft-stk", 110, 830, 340, 465, AD("geschaeft-a0", 0))}
${box("geschaeft-a1", "geschaeft-stk", 470, 870, 320, 438, AD("geschaeft-a1", 1))}
${ST.map((i) => box(`geschaeft-c${i}`, "geschaeft-stk", 830, 1330 - i * 36, 140, 50, COINS())).join("\n")}
${box("geschaeft-cf", "geschaeft-stk", 860, 900, 90, 90, COIN())}
${SPARKS(p, [[900, 1050], [470, 1340]], 50)}`,
    `${pop("#geschaeft-a0", 0, 0.85, 0.3, -6)}
${pop("#geschaeft-a1", 0.06, 0.85, 0.3, 6)}
      gsap.set("#geschaeft-a0", { rotation: -4 }); gsap.set("#geschaeft-a1", { rotation: 4 });
${loopKF("#geschaeft-a0", "{ rotation: [-4, -2, -4] }", 0.4, f2(d - 0.5), 1.1)}
${loopKF("#geschaeft-a1", "{ rotation: [4, 2, 4] }", 0.4, f2(d - 0.5), 1.1)}
      // the coin stack grows: each coin drops in from above
      gsap.set("#geschaeft-c0", { opacity: 1 });
${ST.slice(1).map((i) => `      tl.fromTo("#geschaeft-c${i}", { opacity: 0, y: -160 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.in", immediateRender: true }, ${f2(0.25 + i * 0.32)});
      tl.to("#geschaeft-c${i}", { keyframes: { scaleY: [1, 0.85, 1] }, duration: 0.12, ease: "none" }, ${f2(0.47 + i * 0.32)});`).join("\n")}
      // a single coin spins above the stack
${loopKF("#geschaeft-cf", "{ scaleX: [1, 0.15, 1], y: [0, -10, 0] }", 0, f2(d - 0.1), 0.5)}
${twinkle(p, 2, 0, f2(d - 0.1))}`));
}

// ================= NACHAHMER: many pill tins side by side (own copies with icons), they pop in one after another (c08) =================
{
  const p = "nachahmer";
  const [s, d] = S(p);
  const TINS = [
    [112, 950, { col: "#5A8FE0", cold: "#3A6AB8", lid: "#8FB6F2", label: "tomato" }], [326, 950, { col: "#46B06A", cold: "#2E8A4E", lid: "#7FD39A", label: "q" }],
    [540, 950, { col: "#A46ADB", cold: "#7C46B4", lid: "#C79CF0", label: "tomato" }], [754, 950, { col: TIN, cold: TIND, lid: GOLD, label: "q" }],
    [220, 1150, { col: "#E07A3A", cold: "#B8561E", lid: "#F4A66E", label: "q" }], [434, 1150, { col: "#3FB8B0", cold: "#22908A", lid: "#7ADAD4", label: "tomato" }],
    [648, 1150, { col: "#E0567A", cold: "#B8345A", lid: "#F48CA6", label: "tomato" }],
  ];
  scenes.push(scene(p, "Viele Pillendosen nebeneinander (Nachahmer), poppen nacheinander auf", s, d, "",
    TINS.map(([x, y, o], i) => box(`nachahmer-t${i}`, "nachahmer-stk", x, y, 210, 153, PBOX(`nachahmer-t${i}`, o), "50% 100%")).join("\n"),
    `${TINS.map((_, i) => `      tl.fromTo("#nachahmer-t${i}", { opacity: ${i < 2 ? 1 : 0}, scale: ${i < 2 ? 0.85 : 0.4}, y: ${i < 2 ? 20 : -40} }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, ${i < 2 ? 0 : f2(0.1 + i * 0.13)});
${loopKF(`#nachahmer-t${i}`, "{ y: [0, -14, 0], rotation: [0, 3, 0] }", f2(1.05 + i * 0.05), f2(d - 1.15 - i * 0.05), 0.55)}`).join("\n")}`));
}

// ================= PRUEFEN: a magnifying glass sweeps over a dish with pills, a test tube bubbles (c09) =================
{
  const p = "pruefen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Lupe gleitet ueber Schale mit Pillen, Reagenzglas blubbert", s, d, "",
    `${box("pruefen-tb", "pruefen-stk", 130, 850, 150, 394, TUBE("pruefen-tb"), "50% 100%")}
${box("pruefen-ds", "pruefen-stk", 340, 1230, 400, 140, DISH())}
${box("pruefen-lp", "pruefen-stk", 390, 920, 300, 300, LUPE(), "37% 37%")}
${SPARKS(p, [[860, 940], [300, 1330]], 50)}`,
    `${pop("#pruefen-tb", 0, 0.85, 0.25)}
${pop("#pruefen-ds", 0, 0.85, 0.25)}
${pop("#pruefen-lp", 0.05, 0.7, 0.3, -20)}
      // the lens sweeps over the pills (left, right, back to the middle), the bubbles rise
      tl.fromTo("#pruefen-lp", { x: 0, y: 0 }, { x: -120, y: 30, duration: 0.6, ease: "sine.inOut", immediateRender: false }, 0.35);
      tl.to("#pruefen-lp", { x: 130, y: 20, duration: 0.8, ease: "sine.inOut" }, 0.95);
      tl.to("#pruefen-lp", { x: 0, y: 0, duration: 0.45, ease: "sine.inOut" }, 1.75);
${[0, 1, 2].map((i) => `      tl.fromTo("#pruefen-tb-b${i}", { y: 0, opacity: 0.75 }, { y: -110, opacity: 0, duration: 0.7, ease: "power1.in", repeat: ${Math.max(0, Math.floor((d - 0.3 - i * 0.2) / 0.7) - 1)}, immediateRender: true }, ${f2(0.2 + i * 0.2)});`).join("\n")}
${loopKF("#pruefen-tb", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= KEINE: a pill is cut open (dull powder inside, no tomato), a big red X (c10) =================
{
  const p = "keine";
  const [s, d] = S(p);
  scenes.push(scene(p, "Aufgeschnittene Pille (innen nur Pulver, keine Tomate), grosses rotes X", s, d, "",
    `${box("keine-cp", "keine-stk", 160, 900, 480, 267, CUTPILL("keine-cp"))}
${box("keine-x", "keine-stk", 250, 860, 300, 300, BIGX("keine-x"))}
${box("keine-tm", "keine-stk", 740, 950, 180, 170, TOMATO("keine-tm"), "50% 100%")}
${box("keine-qm", "keine-stk", 790, 1150, 80, 112, QM("#fff"), "50% 100%")}`,
    `${pop("#keine-cp", 0, 0.85, 0.25)}
      tl.fromTo("#keine-cp-hL", { x: 10 }, { x: -30, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.1);
      tl.fromTo("#keine-cp-hR", { x: -10 }, { x: 30, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.1);
${pop("#keine-tm", 0, 0.8, 0.25)}
      tl.fromTo("#keine-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#keine-qm", "{ rotation: [0, -12, 0, 12, 0] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#keine-tm", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 0.9)}
      // the X strokes are drawn on, then the X stamps once
${[0, 1].map((i) => `      tl.fromTo(["#keine-x-o${i}", "#keine-x-x${i}"], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.14, ease: "power2.out", immediateRender: true }, ${f2(0.45 + i * 0.16)});`).join("\n")}
      tl.fromTo("#keine-x", { scale: 1 }, { keyframes: { scale: [1, 1.12, 1] }, duration: 0.25, ease: "none", immediateRender: false }, 0.78);
${loopKF("#keine-x", "{ rotation: [0, -3, 0, 3, 0] }", 1.1, f2(d - 1.2), 0.6)}`));
}

// ================= GEGENTEIL: the belly symbol again with a green plus between two green arrows; the arrows turn round and become
// red, the plus pops off, the belly rumbles (c11, "Gegen DURCHFALL? Im GEGENTEIL ...") =================
{
  const p = "gegenteil";
  const [s, d] = S(p);
  scenes.push(scene(p, "Bauch-Symbol mit gruenem Plus zwischen Pfeilen; Pfeile drehen sich um und werden rot, Plus faellt ab, Bauch grummelt", s, d, "",
    `${box("gegenteil-aL", "gegenteil-stk", 175, 890, 140, 280, ARROWUP("gegenteil-aL"))}
${box("gegenteil-aR", "gegenteil-stk", 765, 890, 140, 280, ARROWUP("gegenteil-aR"))}
${box("gegenteil-by", "gegenteil-stk", 390, 890, 300, 338, BELLY("gegenteil-by"), "50% 100%")}
${box("gegenteil-pl", "gegenteil-stk", 490, 960, 100, 100, PLUS())}`,
    `${pop("#gegenteil-aL", 0, 0.7, 0.25)}
${pop("#gegenteil-aR", 0.05, 0.7, 0.25)}
${pop("#gegenteil-by", 0, 0.85, 0.25)}
      // the green plus sits on the belly (it should help) ... then it pops off and the belly rumbles again
      gsap.set("#gegenteil-by-zz", { opacity: 0 });
      tl.fromTo("#gegenteil-pl", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.1);
      tl.to("#gegenteil-pl", { opacity: 0, scale: 0.3, rotation: 40, duration: 0.2, ease: "power2.in" }, 0.85);
      tl.to("#gegenteil-by-zz", { opacity: 1, duration: 0.1, ease: "none" }, 1.0);
${loopKF("#gegenteil-aL", "{ y: [0, -14, 0] }", 0.25, 0.5, 0.5)}
${loopKF("#gegenteil-aR", "{ y: [0, -14, 0] }", 0.25, 0.5, 0.5)}
      // the arrows turn round (180 degrees) and change colour half-way
${["aL", "aR"].map((a, i) => `      tl.fromTo("#gegenteil-${a}", { rotation: 0 }, { rotation: ${i ? -180 : 180}, duration: 0.45, ease: "back.inOut(1.4)", immediateRender: false }, ${f2(0.8 + i * 0.1)});
      tl.set("#gegenteil-${a}-rd", { opacity: 1 }, ${f2(1.02 + i * 0.1)}); tl.set("#gegenteil-${a}-gn", { opacity: 0 }, ${f2(1.02 + i * 0.1)});
${loopKF(`#gegenteil-${a}`, "{ y: [0, 14, 0] }", f2(1.35 + i * 0.1), f2(d - 1.45 - i * 0.1), 0.5)}`).join("\n")}
${loopKF("#gegenteil-by", "{ x: [0, -5, 5, 0] }", 1.0, f2(d - 1.1), 0.2)}`));
}

// ================= ABFUEHR (punchline): the pill tin with the clock + lightning arrow symbol shakes, speed lines, bolts (c12) =================
{
  const p = "abfuehr";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pillendose mit Uhr- und Blitz-Pfeil-Symbol wackelt, Speedlines, Blitze (nichts Ekliges)", s, d, "",
    `${box("abfuehr-tn", "abfuehr-stk", 230, 900, 500, 364, PBOX("abfuehr-tn", { label: "bolt", col: "#7A86A8", cold: "#55607E", lid: "#A9B4D0" }), "50% 100%")}
${box("abfuehr-sl", "abfuehr-stk", 125, 990, 110, 147, SPEED(-1))}
${box("abfuehr-sr", "abfuehr-stk", 750, 990, 110, 147, SPEED(1))}
${box("abfuehr-b0", "abfuehr-stk", 800, 880, 80, 124, BOLT())}
${box("abfuehr-b1", "abfuehr-stk", 150, 1180, 70, 109, BOLT())}`,
    `${pop("#abfuehr-tn", 0, 0.6, 0.25, -8)}
      gsap.set("#abfuehr-tn-ld", { svgOrigin: "24 100" });
${loopKF("#abfuehr-tn", "{ x: [0, -10, 10, -10, 10, 0], rotation: [0, -3, 3, -3, 3, 0] }", 0.25, f2(d - 0.35), 0.45)}
${loopKF("#abfuehr-tn-ld", "{ y: [0, -24, 0], rotation: [0, -6, 0] }", 0.25, f2(d - 0.35), 0.3)}
${[["sl", 0.15], ["sr", 0.2]].map(([k, t0]) => `      tl.fromTo("#abfuehr-${k}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, ${t0});
${loopKF(`#abfuehr-${k}`, `{ x: [0, ${k === "sl" ? -14 : 14}, 0], opacity: [1, 0.5, 1] }`, f2(t0 + 0.2), f2(d - t0 - 0.3), 0.3)}`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#abfuehr-b${i}", { opacity: 0, scale: 0.3, rotation: ${i ? -30 : 30} }, { opacity: 1, scale: 1, rotation: 0, duration: 0.18, ease: "power3.out", immediateRender: true }, ${f2(0.35 + i * 0.15)});
${loopKF(`#abfuehr-b${i}`, "{ scale: [1, 1.2, 1], rotation: [0, 10, 0] }", f2(0.55 + i * 0.15), f2(d - 0.65 - i * 0.15), 0.4)}`).join("\n")}`));
}

// ================= VORBEI: the two ads get crossed out with red strokes and sag (c13) =================
{
  const p = "vorbei";
  const [s, d] = S(p);
  scenes.push(scene(p, "Die Anzeigen werden rot durchgestrichen und sacken ab", s, d, "",
    `${box("vorbei-a0", "vorbei-stk", 160, 850, 330, 451, AD("vorbei-a0", 0), "50% 100%")}
${box("vorbei-a1", "vorbei-stk", 560, 870, 330, 452, AD("vorbei-a1", 1), "50% 100%")}
${box("vorbei-x0", "vorbei-stk", 160, 850, 330, 451, CROSS("vorbei-x0"))}
${box("vorbei-x1", "vorbei-stk", 560, 870, 330, 452, CROSS("vorbei-x1"))}`,
    `${pop("#vorbei-a0", 0, 0.9, 0.25)}
${pop("#vorbei-a1", 0.05, 0.9, 0.25)}
${[0, 1].map((i) => [0, 1].map((k) => `      tl.fromTo(["#vorbei-x${i}-k${k}", "#vorbei-x${i}-c${k}"], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.16, ease: "power2.out", immediateRender: true }, ${f2(0.35 + i * 0.4 + k * 0.18)});`).join("\n")).join("\n")}
      // after the cross-out both sag a little (rotation and squash from the bottom), together with their strokes
${[0, 1].map((i) => `      tl.fromTo(["#vorbei-a${i}", "#vorbei-x${i}"], { rotation: 0, scaleY: 1 }, { rotation: ${i ? 6 : -6}, scaleY: 0.96, duration: 0.4, ease: "power2.out", immediateRender: false }, ${f2(0.8 + i * 0.4)});
${["a", "x"].map((k) => loopKF(`#vorbei-${k}${i}`, `{ rotation: [${i ? 6 : -6}, ${i ? 4 : -4}, ${i ? 6 : -6}] }`, f2(1.25 + i * 0.4), f2(d - 1.35 - i * 0.4), 0.6)).join("\n")}`).join("\n")}
      gsap.set(["#vorbei-x0", "#vorbei-x1"], { transformOrigin: "50% 100%" });`));
}

// ================= SOSSE: the old bottle and a fries tray; a ketchup dollop lands on the fries (c14); Klotz dips his fry =================
{
  const p = "sosse";
  const [s, d] = S(p);
  scenes.push(scene(p, "Alte Flasche und Pommes-Schale, Ketchup-Klecks landet auf den Pommes", s, d, "",
    `${box("sosse-bt", "sosse-stk", 130, 820, 190, 443, BOTTLE("sosse-bt"), "50% 100%")}
${box("sosse-fr", "sosse-stk", 380, 880, 360, 380, FRIES("sosse-fr"), "50% 100%")}
${box("sosse-h0", "sosse-stk", 790, 900, 100, 90, HEART())}
${SPARKS(p, [[860, 1120], [350, 1300]], 52)}`,
    `${pop("#sosse-bt", 0, 0.85, 0.25)}
${pop("#sosse-fr", 0, 0.8, 0.3, 0, 30)}
      gsap.set("#sosse-fr-kd", { svgOrigin: "190 100" });
      tl.fromTo("#sosse-fr-kd", { opacity: 0, y: -160, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.3);
      tl.to("#sosse-fr-kd", { keyframes: { scaleY: [1, 0.75, 1.08, 1], scaleX: [1, 1.2, 0.95, 1] }, duration: 0.35, ease: "none" }, 0.55);
${loopKF("#sosse-fr", "{ rotation: [0, -2, 0, 2, 0] }", 0.9, f2(d - 1.0), 0.9)}
${loopKF("#sosse-bt", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.fromTo("#sosse-h0", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#sosse-h0", "{ scale: [1, 1.15, 1] }", 1.0, f2(d - 1.1), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= FRAGE + loop: a ketchup bowl and a mayo bowl hop in turn, a "?" between them; then the hook picture again =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-bt`, `#${hp}-sp`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  scenes.push(scene(p, "Ketchup- und Mayo-Schaelchen huepfen abwechselnd, Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-k", "frage-stk", 120, 1010, 340, 262, BOWL("frage-k", KET, KETD), "50% 100%")}
${box("frage-m", "frage-stk", 560, 1010, 340, 262, BOWL("frage-m", MAYO, MAYOD), "50% 100%")}
${box("frage-qm", "frage-stk", 455, 830, 110, 154, QM(), "50% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-k", 0, 0.7, 0.3, 0, 30)}
${pop("#frage-m", 0.06, 0.7, 0.3, 0, 30)}
      tl.fromTo("#frage-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.25);
${loopKF("#frage-qm", "{ rotation: [0, -12, 0, 12, 0] }", 0.5, f2(LOOP - 0.8), 0.8)}
      // the bowls hop in turn
${loopKF("#frage-k", "{ y: [0, -40, 0, 0, 0], scaleY: [1, 1.04, 0.94, 1, 1] }", 0.35, f2(LOOP - 0.65), 1.0)}
${loopKF("#frage-m", "{ y: [0, 0, 0, -40, 0], scaleY: [1, 1, 1, 1.04, 0.94] }", 0.35, f2(LOOP - 0.65), 1.0)}
      // everything leaves in the last 6 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to(["#frage-k", "#frage-m", "#frage-qm"], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.2)});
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
const HOOKW = ["#1834", "/", "*KETCHUP", "/", "als", "Medizin?!"];
const NB = "\u00A0"; // a no-break space inside ONE word box (punctuation that belongs to the word)
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Ein", "Arzt", "aus", "Ohio", "/", "glaubt", "*FEST:"] },
  { id: "c03", words: ["Tomaten", "sind", "/", "*GESUND!"] },
  { id: "c04", words: ["Ketchup", "soll", "/", "helfen", "gegen", "/", "*DURCHFALL."] },
  { id: "c05", words: ["Und", "bei", "schlechter", "/", "*VERDAUUNG!"] },
  { id: "c06", words: ["Bald", "gibt", "es", "/", "*TOMATEN-", "/", "*PILLEN!"] },
  { id: "c07", words: ["Ein", "Händler", "wittert", "/", "großes", "*GELD."] },
  { id: "c08", words: ["Es", "folgen", "viele", "/", "*NACHAHMER."] },
  { id: "c09", words: ["Dann", "prüft", "man", "/", "die", "*PILLEN."] },
  { id: "c10", words: ["In", "manchen:", "/", "*KEINE", "Tomate!"] },
  { id: "c11", words: ["Gegen", "Durchfall?", "/", "Im", "*{122}GEGENTEIL" + NB + "…"] },
  { id: "c12", words: ["Manche", "enthalten", "/", "!ABFÜHR-", "/", "!MITTEL!"], shake: "y" },
  { id: "c13", words: ["Danach", "ist", "der", "/", "Hype", "*VORBEI."] },
  { id: "c14", words: ["Ketchup", "bleibt" + NB + "–", "/", "als", "*SOSSE!"] },
  { id: "c15", words: ["Ketchup", "oder", "/", "*MAYO?"], hard: true },
  { id: "c16", words: HOOKW, loop: true },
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
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.16; text-transform: uppercase; letter-spacing: 0.01em; }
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
// ================= backgrounds (three looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// A a 19th-century pharmacy (narrow wooden side shelves, kept >= 40 px away from every caption line, with glass jars with BLANK labels, a cornice at the top, a faint drawer cabinet low,
// a wooden counter at the bottom with a mortar and pestle) for the story and the loop; B a tiled test laboratory (a flask shelf at the
// very top, tiled side walls, a lab bench); C a snack bar (a striped awning at the top, panelled sides, a checkered floor) =================
{
  const P = LAST + 1 / 30;
  const R = mulberry32(3535);
  // A: shelves with jars
  let shelvesA = "", drawers = "";
  const JC = ["#7FB8D8", "#9FD08A", "#E8B86A", "#C99ADB", "#E89090"];
  const jar = (x, y, w, h, c) => `<path d="${rr(x, y - h, w, h, 10)}" fill="${c}" fill-opacity=".55" stroke="#0A0F22" stroke-width="5"/><path d="${rr(x + 4, y - h - 14, w - 8, 16, 5)}" fill="#3A2214" stroke="#0A0F22" stroke-width="4"/><path d="${rr(x + 8, y - h * 0.62, w - 16, h * 0.32, 4)}" fill="#F3E6C8" stroke="#0A0F22" stroke-width="3"/>`;
  for (const [x0, x1, side] of [[0, 52, 0], [1028, 1080, 1]]) {
    shelvesA += `<path d="M${x0} 0 H${x1} V1480 H${x0} Z" fill="#3A2214"/>`;
    for (let y = 230; y < 1480; y += 210) {
      shelvesA += jar(side ? x0 + 8 : x0 - 14, y, 54, 84 + R() * 40, JC[Math.floor(R() * 5)]);
      shelvesA += `<path d="M${x0} ${y} H${x1}" stroke="#6A3C18" stroke-width="16"/><path d="M${x0} ${y + 8} H${x1}" stroke="#0A0F22" stroke-width="4" opacity=".6"/>`;
    }
    shelvesA += `<path d="M${side ? x0 : x1} 0 V1480" stroke="#6A3C18" stroke-width="12"/>`;
  }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { const x = 110 + c * 96, y = 1196 + r * 92; drawers += `<path d="${rr(x, y, 88, 84, 6)}" fill="#4A2C18" stroke="#2A170C" stroke-width="5"/><path d="${circ(x + 44, y + 42, 7)}" fill="#C9A06A"/>`; }
  const dent = Array.from({ length: 27 }, (_, i) => `M${i * 40 + 8} 64 h24 v18 h-24 Z`).join(" ");
  // B: tiles, flasks, bench
  let tiles = "", flasks = "";
  for (const [x0, x1] of [[0, 52], [1028, 1080]]) for (let y = 0; y < 1480; y += 60) for (let x = x0; x < x1; x += 60) tiles += `M${x + 3} ${y + 3} H${Math.min(x1, x + 57)} V${y + 57} H${x + 3} Z `;
  let tilesLow = ""; for (let y = 1120; y < 1480; y += 60) tilesLow += `M52 ${y} H1028 `; for (let x = 112; x < 1028; x += 60) tilesLow += `M${x} 1120 V1480 `;
  for (const [x, c] of [[150, "#FF7A5C"], [300, "#7FD39A"], [450, "#8FB6F2"], [630, "#FFD23F"], [780, "#C79CF0"], [930, "#FF7A5C"]]) flasks += `<path d="M${x - 14} 70 H${x + 14} V120 L${x + 46} 196 H${x - 46} L${x - 14} 120 Z" fill="#CFE6F2" fill-opacity=".35" stroke="#0A0F22" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 30} 160 H${x + 30} L${x + 44} 194 H${x - 44} Z" fill="${c}" opacity=".85"/>`;
  // C: awning, checkered floor, side panels
  let awn = "", chk = "";
  for (let i = 0; i < 12; i++) awn += `<path d="M${i * 90} 0 H${i * 90 + 90} V150 Q${i * 90 + 45} 200 ${i * 90} 150 Z" fill="${i % 2 ? "#F4EFE6" : "#D8323A"}" stroke="#0A0F22" stroke-width="5"/>`;
  for (let y = 1490; y < 1920; y += 70) for (let x = ((y - 1490) / 70) % 2 ? 0 : 70; x < 1080; x += 140) chk += `M${x} ${y} h70 v70 h-70 Z `;
  const MOTE = [[90, 160], [300, 110], [520, 230], [760, 140], [960, 250], [60, 1400], [1010, 1380], [430, 1700], [250, 1820]];
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-a { background: linear-gradient(180deg, #24160F 0%, #2E1C13 40%, #3C2518 75%, #4A2E1C 100%); }
    #bg-b { background: linear-gradient(180deg, #102A34 0%, #143440 40%, #1C4450 78%, #24525A 100%); }
    #bg-c { background: linear-gradient(180deg, #2E1220 0%, #3A1626 40%, #4A1C2E 78%, #5A2434 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
    .bg-mt { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #FFE7B0; box-shadow: 0 0 12px 5px rgba(255,231,176,.4); }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <g opacity=".35">${drawers}</g>
        ${shelvesA}
        <path d="M0 0 H1080 V60 H0 Z" fill="#2A170C"/><path d="${dent}" fill="#5A341A"/><path d="M0 92 H1080" stroke="#6A3C18" stroke-width="12"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#6A3C18"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(30 + i * 262, 1540, 236, 330, 14)}" fill="none" stroke="#4A2810" stroke-width="10"/>`).join("")}
        <path d="M108 1406 H222 Q218 1470 165 1474 Q112 1470 108 1406 Z" fill="#B8B0A0" stroke="#0A0F22" stroke-width="6" stroke-linejoin="round"/><path d="${ell(165, 1406, 57, 12)}" fill="#8E8676" stroke="#0A0F22" stroke-width="5"/>
        <path d="M180 1404 L232 1340" stroke="#0A0F22" stroke-width="22" stroke-linecap="round"/><path d="M180 1404 L232 1340" stroke="#D8D0C0" stroke-width="12" stroke-linecap="round"/>
      </svg>
${MOTE.map(([x, y], i) => `      <div id="bg-mt${i}" class="bg-mt" style="left:${x}px;top:${y}px;"></div>`).join("\n")}
    </div>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V40 H0 Z" fill="#0C2028"/>${flasks}<path d="M0 200 H1080" stroke="#8D98AE" stroke-width="14"/>
        <path d="M0 0 H52 V1480 H0 Z M1028 0 H1080 V1480 H1028 Z" fill="#7FA8B8"/><path d="${tiles}" fill="#CFE2EA" opacity=".55"/>
        <path d="${tilesLow}" stroke="#2E5A66" stroke-width="3" opacity=".6"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#33424E"/><path d="M0 1480 H1080 V1520 H0 Z" fill="#C9D3E6"/><path d="M0 1520 H1080" stroke="#0A0F22" stroke-width="6"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(40 + i * 260, 1570, 220, 300, 10)}" fill="none" stroke="#25323C" stroke-width="10"/><path d="${rr(130 + i * 260, 1600, 40, 12, 6)}" fill="#8D98AE"/>`).join("")}
      </svg>
    </div>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H52 V1480 H0 Z M1028 0 H1080 V1480 H1028 Z" fill="#6A2A3A"/>
        ${[0, 1, 2].map((i) => `<path d="${rr(8, 1030 + i * 150, 36, 120, 10)} ${rr(1036, 1030 + i * 150, 36, 120, 10)}" fill="none" stroke="#8A3A4E" stroke-width="8"/>`).join("")}
        ${awn}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#E8E0D0"/><path d="${chk}" fill="#2A2A3A"/><path d="M0 1480 H1080" stroke="#C9D3E6" stroke-width="16"/><path d="M0 1490 H1080" stroke="#0A0F22" stroke-width="5"/>
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; at the loop the pharmacy is back (frame 0)
      // A is the base layer (always there); B and C cover it in their scenes
      gsap.set(["#bg-b", "#bg-c"], { opacity: 0 });
      tl.set("#bg-b", { opacity: 1 }, ${C.c09[0]});
      tl.set("#bg-b", { opacity: 0 }, ${C.c13[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c14[0]});
      tl.set("#bg-c", { opacity: 0 }, ${C.c16[0]});
      // dust motes glow: whole cycles over the film, so the last frame leads straight back into frame 0
${MOTE.map((_, i) => { const n = [14, 18, 22, 16, 20, 12, 24, 18, 14][i]; return `      tl.fromTo("#bg-mt${i}", { opacity: 1, scale: 1 }, { opacity: 0.25, scale: 0.5, duration: ${(P / (2 * n)).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1} }, 0);`; }).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}
// ================= Klotz (rig from Folge 1-34 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // about to swallow the pill: mouth wide open, pupils down-left to the pill at his mouth
  eager:      { eye: 1.04, ps: 1, px: -6, py: 10, bL: -12, bR: -12, tL: 0, tR: 0, mx: 0.85, my: 0.95, g: 0, aR: -30, aL: 30 },
  // he stops dead: eyes wide, pupils on the pill, small o mouth
  stop:       { eye: 1.15, ps: 0.68, px: -6, py: 10, bL: -20, bR: -20, tL: -10, tR: -10, mx: 0.4, my: 0.45, g: 0, aR: -50, aL: 30 },
  // stares at the pill at arm's length (left), worried brows
  stare:      { eye: 1.12, ps: 0.72, px: -16, py: -2, bL: -18, bR: -18, tL: -14, tR: -14, mx: 0.45, my: 0.5, g: 0, aR: -45, aL: 30 },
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
` + (ARMLOCK.R.some(([a, b]) => t >= a && t < b) ? "" : `      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`) + (ARMLOCK.L.some(([a, b]) => t >= a && t < b) ? "" : `      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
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
const LOOPK = C.c16[0];
// ---------- Klotz gag (Folge 35) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const PILL_T = f2(C.c06[0] + 0.6);    // TOMATEN-PILLEN: his left hand goes up, a tomato pill pops onto it
const PCARRY_T = f2(PILL_T + 1.1);    // he holds it at his side
const LIFT_T = f2(C.c09[0] + 1.3);    // he raises it to his open mouth, about to swallow it
const STOP_T = f2(C.c10[0] + 0.3);    // "KEINE Tomate!": he stops dead, the pill just before his mouth
const HOLD_T = f2(STOP_T + 0.55);     // he holds it away at arm's length and stares at it
const THROW_T = f2(C.c12[0] + 0.35);  // punchline: horrified, he throws it away; it falls out of the picture
const FRY_T = f2(C.c14[0] + 0.25);    // a little ketchup cup appears beside him, a fry on his left hand
const DIP_T = f2(FRY_T + 0.5);        // he dips the fry into the ketchup and grins
const FDROP_T = f2(LOOPK - 1.3);      // the fry and the cup fall out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[PILL_T, f2(THROW_T + 0.4)], [FRY_T, f2(FDROP_T + 0.35)]], R: [] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "happy"], [C.c04[0], "worried"], [C.c05[0], "look"], [C.c06[0], "surprised"], [f2(PILL_T + 0.3), "wow"],
  [C.c07[0], "impressed"], [C.c08[0], "surprised"], [C.c09[0], "curious"], [LIFT_T, "eager"], [STOP_T, "stop"], [HOLD_T, "stare"],
  [C.c11[0], "worried"], [THROW_T, "shock"], [C.c13[0], "look"], [C.c14[0], "surprised"], [f2(DIP_T + 0.35), "happy"], [C.c15[0], "curious"],
  [f2(FDROP_T + 0.1), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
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
const lastRot = (P) => P[P.length - 1].rotation;
let gag = "";
// --- the tomato pill (PS body units) sits on his left hand: hand point H, pill bottom at H.y - 18 ---
const PS = 58;
const PB0 = [-30, 168];   // hand point: held up beside his face / at arm's length
const PCAR = [-4, 262];   // hand point while carrying it at his side
const PMOUTH = [128, 268]; // hand point at his mouth (the pill just left of the mouth)
const PSTOP = [104, 278];  // he stops, a little back from the mouth
{
  const rest = moodAt(PILL_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const tAt = (H) => ({ x: f1((H[0] - PB0[0]) * U), y: f1((H[1] - PB0[1]) * U) });
  const up = route([H0, PB0], 5), pu = poses("L", up, rest);
  const dn = route([PB0, PCAR], 4), pd = poses("L", dn, lastRot(pu));
  const li = route([PCAR, PMOUTH], 5), pl = poses("L", li, lastRot(pd));
  const sp = route([PMOUTH, PSTOP], 2), ps = poses("L", sp, lastRot(pl));
  const ho = route([PSTOP, PB0], 5), ph = poses("L", ho, lastRot(ps));
  const PTHROW = [-58, 118];
  const th = route([PB0, PTHROW], 2), pt = poses("L", th, lastRot(ph));
  const endA = moodAt(THROW_T + 0.5).aL;
  const bk = route([PTHROW, handAt("L", endA, 1)], 3), pb = poses("L", bk, lastRot(pt));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const tin = f2(PILL_T + 0.3);
  const thr = tAt(PTHROW);
  EXEMPT["k-pl"] = [[PILL_T, f2(THROW_T + 0.9)]];
  gag += `      // (${PILL_T}) his left hand goes up; a tomato pill pops onto it beside his face
      tl.set("#k-armL", { opacity: 0 }, ${PILL_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${PILL_T});
${segs("#k-afL", pu, PILL_T, 0.3)}      tl.set("#k-pl", { x: 0, y: 0, rotation: 0 }, ${tin});
      tl.fromTo("#k-pl", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${tin});
      tl.to("#k-pl", { keyframes: { rotation: [0, 14, -10, 0] }, duration: 0.6, ease: "none" }, ${f2(tin + 0.2)});
      // (${PCARRY_T}) he lowers it and carries it at his side
${segs("#k-afL", pd, PCARRY_T, 0.32)}${segs("#k-pl", dn.map(tAt), PCARRY_T, 0.32)}${loopKF("#k-pl", "{ rotation: [0, -8, 0, 8, 0] }", f2(PCARRY_T + 0.4), f2(LIFT_T - PCARRY_T - 0.5), 1.4)}
      // (${LIFT_T}) he lifts it to his open mouth, about to swallow it
${segs("#k-afL", pl, LIFT_T, 0.45)}${segs("#k-pl", li.map(tAt), LIFT_T, 0.45)}      // (${STOP_T}) "KEINE Tomate!": he stops dead, a small jerk back, a sweat drop
${segs("#k-afL", ps, STOP_T, 0.1)}${segs("#k-pl", sp.map(tAt), STOP_T, 0.1)}      tl.to("#k-sq", { keyframes: { x: [0, -4, 4, -3, 3, 0] }, duration: 0.35, ease: "none" }, ${STOP_T});
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(STOP_T + 0.05)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(STOP_T + 0.9)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(STOP_T + 1.55)});
      // (${HOLD_T}) he holds it away at arm's length and stares at it
${segs("#k-afL", ph, HOLD_T, 0.35)}${segs("#k-pl", ho.map(tAt), HOLD_T, 0.35)}${loopKF("#k-pl", "{ rotation: [0, -6, 0, 6, 0] }", f2(HOLD_T + 0.4), f2(THROW_T - HOLD_T - 0.5), 0.8)}
      // (${THROW_T}) punchline: he throws it away in horror; it flies up a little, then falls out of the picture
${segs("#k-afL", pt, THROW_T, 0.1)}${segs("#k-pl", th.map(tAt), THROW_T, 0.1)}      tl.fromTo("#k-pl", { x: ${thr.x}, y: ${thr.y}, rotation: 0 }, { x: ${f1(thr.x - 90)}, y: ${f1(thr.y - 50)}, rotation: 160, duration: 0.15, ease: "power2.out", immediateRender: false }, ${f2(THROW_T + 0.1)});
      tl.fromTo("#k-pl", { x: ${f1(thr.x - 90)}, y: ${f1(thr.y - 50)}, rotation: 160 }, { x: ${f1(thr.x - 170)}, y: ${f1(thr.y + 620)}, rotation: 520, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(THROW_T + 0.25)});
      tl.to("#k-pl", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(THROW_T + 0.76)});
${segs("#k-afL", pb, f2(THROW_T + 0.12), 0.24)}      tl.set("#k-afL", { opacity: 0 }, ${f2(THROW_T + 0.37)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(THROW_T + 0.37)});
`;
}
// --- the fry (FW x FL units) hangs from his left hand (its top at the hand); the ketchup cup stands at his left ---
const FW = 22, FL = 92;
const HF0 = [-41, 146];    // hand point: the fry above the cup
const HFDIP = [-41, 194];  // hand point: the fry tip in the cup
const KC = { x: -96, y: 258, w: 112, h: 69 };
{
  const rest = moodAt(FRY_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const fAt = (H) => ({ x: f1((H[0] - HF0[0]) * U), y: f1((H[1] - HF0[1]) * U) });
  const up = route([H0, HF0], 4), pu = poses("L", up, rest);
  const dn = route([HF0, HFDIP], 2), pd = poses("L", dn, lastRot(pu));
  const uq = route([HFDIP, HF0], 2), pq = poses("L", uq, lastRot(pd));
  const endA = moodAt(FDROP_T + 0.4).aL;
  const bk = route([HF0, handAt("L", endA, 1)], 3), pb = poses("L", bk, lastRot(pq));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const fin = f2(FRY_T + 0.28);
  EXEMPT["k-fr"] = [[FRY_T, f2(FDROP_T + 0.9)]]; EXEMPT["k-kc"] = [[FRY_T, f2(FDROP_T + 0.9)]];
  gag += `      // (${FRY_T}) a little ketchup cup pops up beside him; his left hand goes up, a fry appears in it
      tl.fromTo("#k-kc", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, ${FRY_T});
      tl.set("#k-armL", { opacity: 0 }, ${FRY_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${FRY_T});
${segs("#k-afL", pu, FRY_T, 0.28)}      tl.set("#k-fr", { x: 0, y: 0, rotation: 0 }, ${fin});
      tl.fromTo("#k-fr", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2)", immediateRender: false }, ${fin});
      // (${DIP_T}) he dips it into the ketchup (the tip turns red), lifts it again and grins
${segs("#k-afL", pd, DIP_T, 0.18)}${segs("#k-fr", dn.map(fAt), DIP_T, 0.18)}      tl.set("#k-frt", { opacity: 1 }, ${f2(DIP_T + 0.2)});
      tl.to("#k-kc", { keyframes: { scaleY: [1, 0.9, 1] }, duration: 0.2, ease: "none" }, ${f2(DIP_T + 0.16)});
${segs("#k-afL", pq, f2(DIP_T + 0.3), 0.2)}${segs("#k-fr", uq.map(fAt), f2(DIP_T + 0.3), 0.2)}${loopKF("#k-fr", "{ rotation: [0, -10, 0, 10, 0] }", f2(DIP_T + 0.6), f2(FDROP_T - DIP_T - 0.7), 0.9)}
      // (${FDROP_T}) the fry slips out of his hand and the cup tips over the edge: both fall out of the picture
      tl.fromTo("#k-fr", { y: 0, rotation: 0 }, { y: 560, rotation: -120, duration: 0.6, ease: "power2.in", immediateRender: false }, ${FDROP_T});
      tl.to("#k-fr", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(FDROP_T + 0.56)});
      tl.fromTo("#k-kc", { y: 0, rotation: 0 }, { y: 420, rotation: -40, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(FDROP_T + 0.12)});
      tl.to("#k-kc", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(FDROP_T + 0.63)});
${segs("#k-afL", pb, f2(FDROP_T + 0.05), 0.2)}      tl.set("#k-afL", { opacity: 0 }, ${f2(FDROP_T + 0.26)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(FDROP_T + 0.26)});
`;
}
export const KLOTZ_INFO = { PILL_T, PCARRY_T, LIFT_T, STOP_T, HOLD_T, THROW_T, FRY_T, DIP_T, FDROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-pl", "#k-fr", "#k-kc"`;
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
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); 
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the props) while his hand holds the pill or the fry
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// his props: the tomato pill, the fry (its tip <k-frt> turns red after the dip), the little ketchup cup
const plDiv = `      <div id="k-pl" class="k-prop" style="left:${f1((PB0[0] - PS / 2) * U)}px;top:${f1((PB0[1] - 18 - PS) * U)}px;width:${f1(PS * U)}px;height:${f1(PS * U)}px;">${PILL()}</div>`;
const FRYSVG = SV(FW, FL, `<path d="${rr(1, 1, FW - 2, FL - 2, 4)}" fill="${FRY}" stroke="${K}" stroke-width="4"/><path d="M6 8 V50" stroke="#FFE69A" stroke-width="3" stroke-linecap="round"/><g id="k-frt" opacity="0"><path d="M1 ${FL - 26} H${FW - 1} V${FL - 5} Q${FW - 1} ${FL - 1} ${FW - 5} ${FL - 1} H5 Q1 ${FL - 1} 1 ${FL - 5} Z" fill="${KET}" stroke="${K}" stroke-width="4"/></g>`);
const frDiv = `      <div id="k-fr" class="k-prop" style="left:${f1((HF0[0] - FW / 2) * U)}px;top:${f1((HF0[1] + 2) * U)}px;width:${f1(FW * U)}px;height:${f1(FL * U)}px;transform-origin:50% 0%;">${FRYSVG}</div>`;
const KCSVG = SV(94, 58, `<path d="M4 14 H90 Q86 56 47 56 Q8 56 4 14 Z" fill="#F4F6FB" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${ell(47, 14, 43, 10)}" fill="${KET}" stroke="${K}" stroke-width="5"/><path d="M18 30 Q26 46 44 50" fill="none" stroke="#C9D3E6" stroke-width="5" stroke-linecap="round"/>`);
const kcDiv = `      <div id="k-kc" class="k-prop" style="left:${f1(KC.x * U)}px;top:${f1(KC.y * U)}px;width:${f1(KC.w * U)}px;height:${f1(KC.h * U)}px;transform-origin:50% 100%;">${KCSVG}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The pill, the fry and the cup are inside his squash layer (they move with him);
       the front arm copies (#k-arms) are drawn over them, so the hand that holds the pill or the fry stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
${plDiv}
${frDiv}
${kcDiv}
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
const PUNCH_T = c("c12");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.5, "hmm", 0.1], [1.2, "cork", 0.12], [1.6, "twinkle", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.55, "ping", 0.2], [c("c02") + 0.65, "sparkle", 0.1],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "boing", 0.14], [c("c03") + 0.25, "pop1", 0.12], [c("c03") + 0.4, "pop2", 0.12], [c("c03") + 0.55, "pop1", 0.12], [c("c03") + 0.7, "twinkle", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "slide", 0.12], [c("c04") + 0.1, "rumble", 0.08], [c("c04") + 0.95, "ding", 0.12], [c("c04") + 1.0, "sparkle", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.16], [c("c05"), "pop1", 0.14], [c("c05") + 0.2, "gears", 0.16], [c("c05") + 1.4, "gears", 0.12],
  [c("c06") - 0.05, "whoosh1", 0.2], [c("c06"), "pop2", 0.16], [c("c06") + 0.25, "tin", 0.2], [c("c06") + 0.35, "pills", 0.2], [PILL_T + 0.3, "pop1", 0.14], [PILL_T + 0.35, "twinkle", 0.08],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "paper", 0.18], ...[1, 2, 3, 4].map((i) => [c("c07") + 0.47 + i * 0.32, "coin", 0.12]), [c("c07") + 1.9, "sparkle", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop1", 0.14], ...[2, 3, 4, 5, 6].map((i) => [c("c08") + 0.1 + i * 0.13, i % 2 ? "pop2" : "pop1", 0.1]), [c("c08") + 1.0, "boing", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "lid", 0.12], [c("c09") + 0.2, "blubb", 0.12], [c("c09") + 0.4, "slide", 0.1], [c("c09") + 1.0, "slide", 0.1], [c("c09") + 1.0, "blubb", 0.1], [LIFT_T, "rise", 0.1],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10") + 0.1, "snip", 0.16], [STOP_T, "impact", 0.12], [c("c10") + 0.45, "block", 0.18], [c("c10") + 0.6, "block", 0.18], [c("c10") + 0.8, "buzz", 0.08],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.14], [c("c11") + 0.8, "whoosh1", 0.14], [c("c11") + 0.9, "whoosh2", 0.12], [c("c11") + 1.05, "fall", 0.08], [c("c11") + 1.3, "rattle", 0.08],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.02, "impact", 0.22], [PUNCH_T + 0.05, "tada", 0.18], [PUNCH_T + 0.25, "zap", 0.12], [PUNCH_T + 0.3, "rattle", 0.1], [THROW_T, "whoosh2", 0.16], [THROW_T + 0.4, "fall", 0.1],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13"), "paper", 0.16], [c("c13") + 0.35, "scribble", 0.18], [c("c13") + 0.75, "scribble", 0.16], [c("c13") + 0.9, "sigh", 0.14], [c("c13") + 1.3, "shrink", 0.08],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14"), "pop1", 0.14], [c("c14") + 0.5, "dollop", 0.22], [c("c14") + 0.8, "twinkle", 0.08], [FRY_T, "pop2", 0.12], [DIP_T + 0.15, "dollop", 0.12], [DIP_T + 0.45, "sparkle", 0.08],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.25, "blip", 0.1], [c("c15") + 0.45, "hop", 0.1], [c("c15") + 0.95, "hop", 0.1], [c("c15") + 1.45, "hop", 0.1], [c("c15") + 1.95, "hop", 0.08],
  [FDROP_T, "fall", 0.08], [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
