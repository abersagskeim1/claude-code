// Generator for Folge 31 "Ein Schokoriegel erfindet die Mikrowelle" (Staffel 4): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-30 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y), numbers with a 16 px outline,
// a dot or comma between digits as its own element, plates appear as a whole and leave before the next caption, Klotz's bob ends at
// the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is visible in its first frame,
// the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before, no background
// detail behind the caption block.
// New in Folge 31 (all own flat drawings): a 1940s lab (green tiled wall, a wooden workbench, cables); an own generic radar set (green-grey
// cabinet with rivets, two needle meters, knobs, a glass tube with an orange glow on top, a horn antenna sending wave arcs); a lab-coat
// figure only as a silhouette (no face, no portrait); a coat pocket close-up; a chocolate bar in a plain cream wrapper with a red band
// (no brand, no text) and its melted version with drips and a puddle; a striped bowl of corn kernels and popcorn; an egg in an egg
// cup and a comic burst cloud with shell pieces; a generic patent certificate with a seal and a red stamp "PATENT"; a giant cabinet
// oven with a sign "RADARANGE" (text only); a measuring tape with "1,80 m"; a floor scale with a big dial; a small generic microwave.
// Klotz gag: he holds his own egg up to the radar set; it bursts, egg yolk on his forehead (stays as a stain); at the end he wipes it
// off with a checked cloth, the cloth falls out of the picture before the loop.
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
const GOLD = "#FFC23A", GOLDD = "#C8891A", GOLDL = "#FFE59A";
const PAPER = "#F7F3E8";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const STAMPR = "#E2364A";
const GREEN = "#3FD17A";
const GREYD = "#7E8396", GREYL = "#C9CFE6";
const STEEL = "#B4BFCC", STEELD = "#7D8999", STEELL = "#DCE3EC";
const MET = "#7FA08F", METD = "#4E6E5F", METL = "#ABC8B8";
const GLOW = "#FF9A3C", GLOWL = "#FFD28A";
const CHOC = "#6B3A1E", CHOCD = "#45230F", CHOCL = "#93582F";
const WRAP = "#F3E7C9", WRAPD = "#D8C79F";
const EGGC = "#FFF4E2", EGGD = "#E8D3B4", YOLK = "#FFC21A", YOLKD = "#E39A00";
const COAT = "#F4F6FA", COATD = "#C9D2E3", SIL = "#1A2340";
const CORN = "#FFD54A", CORND = "#E0A82A";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.2], ["c03", 2.7], ["c04", 2.3], ["c05", 2.1], ["c06", 2.0], ["c07", 2.0], ["c08", 2.0], ["c09", 2.3],
  ["c10", 2.1], ["c11", 3.1], ["c12", 2.5], ["c13", 2.3], ["c14", 2.8], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, radar: C.c02, geraet: C.c03, tasche: C.c04, schmilz: C.c05, warum: C.c06, popcorn: C.c07, ueberall: C.c08, ei: C.c09,
  explod: C.c10, patent: C.c11, ofen: C.c12, hoch: C.c13, kilo: C.c14, mikro: [C.c15[0], DUR],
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

// ================= own drawings (Folge 31) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// --- a generic 1940s radar set (viewBox 440 x 520): green-grey cabinet with rivets, a horn antenna on the left, two needle meters
// (<p>-n1 around 190 290, <p>-n2 around 338 300), knobs, vent slots, a glass tube on top with an orange glow (<p>-gl around 250 80). No logo. ---
const RADAR = (p) => SV(440, 520, `<path d="${circ(250, 76, 92)}" fill="${GLOW}" opacity=".14"/><path d="${circ(250, 78, 66)}" fill="${GLOW}" opacity=".24"/>
  <path d="M86 232 L14 190 V350 L86 308 Z" fill="${METD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 206 V334" stroke="${METL}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(80, 150, 340, 350, 26)}" fill="${MET}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(98, 166, 304, 34, 14)}" fill="${METL}" opacity=".55"/>
  <path d="${circ(102, 176, 6)} ${circ(398, 176, 6)} ${circ(102, 476, 6)} ${circ(398, 476, 6)}" fill="${METD}" stroke="${K}" stroke-width="3"/>
  <path d="${circ(190, 292, 64)}" fill="#FBF6E6" stroke="${K}" stroke-width="7"/>
  ${[-70, -50, -30, -10, 10, 30, 50, 70].map((a) => { const r = (a * Math.PI) / 180; return `<path d="M${f1(190 + 44 * Math.sin(r))} ${f1(292 - 44 * Math.cos(r))} L${f1(190 + 54 * Math.sin(r))} ${f1(292 - 54 * Math.cos(r))}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`; }).join("")}
  <path d="M${f1(190 + 50 * Math.sin(0.79))} ${f1(292 - 50 * Math.cos(0.79))} A50 50 0 0 1 ${f1(190 + 50 * Math.sin(1.22))} ${f1(292 - 50 * Math.cos(1.22))}" fill="none" stroke="${RED}" stroke-width="9"/>
  <g id="${p}-n1"><path d="M190 300 L190 246" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g><path d="${circ(190, 292, 10)}" fill="${K}"/>
  <path d="${circ(338, 300, 46)}" fill="#FBF6E6" stroke="${K}" stroke-width="6"/>
  ${[-60, -30, 0, 30, 60].map((a) => { const r = (a * Math.PI) / 180; return `<path d="M${f1(338 + 30 * Math.sin(r))} ${f1(300 - 30 * Math.cos(r))} L${f1(338 + 38 * Math.sin(r))} ${f1(300 - 38 * Math.cos(r))}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`; }).join("")}
  <g id="${p}-n2"><path d="M338 306 L338 268" stroke="${RED}" stroke-width="6" stroke-linecap="round"/></g><path d="${circ(338, 300, 7)}" fill="${K}"/>
  <path d="${circ(150, 410, 22)} ${circ(222, 410, 22)} ${circ(294, 410, 22)}" fill="${STEELD}" stroke="${K}" stroke-width="6"/>
  <path d="M150 410 L150 392 M222 410 L236 398 M294 410 L280 396" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(342, 392, 52, 36, 8)}" fill="${METD}" stroke="${K}" stroke-width="5"/><path d="M360 410 L380 398" stroke="${YEL}" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(120, 452, 260, 10, 5)} ${rr(120, 470, 260, 10, 5)}" fill="${METD}"/>
  <path d="${rr(200, 118, 100, 40, 10)}" fill="${METD}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-gl"><path d="${ell(250, 80, 28, 38)}" fill="${GLOW}"/><path d="${ell(250, 86, 14, 22)}" fill="${GLOWL}"/></g>
  <path d="M236 118 V98 Q250 66 264 98 V118" fill="none" stroke="#8A3A10" stroke-width="4"/>
  <path d="M212 120 V64 Q212 22 250 22 Q288 22 288 64 V120 Z" fill="#DDF3FF" fill-opacity=".25" stroke="${K}" stroke-width="7"/>
  <path d="M224 62 Q226 42 240 34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`);
const WAVEC = "#7FE8FF";
// wave arcs sent to the left (viewBox 160 x 240), <p>-w0 nearest the antenna
const WAVES = (p) => SV(160, 240, [0, 1, 2].map((i) => { const x = 140 - i * 50; return `<g id="${p}-w${i}">${outl(`M${x} 40 Q${x - 56} 120 ${x} 200`, WAVEC, 9, 10)}</g>`; }).join(""));
const radarSet = (p) => `      gsap.set("#${p}-n1", { svgOrigin: "190 292", rotation: -30 }); gsap.set("#${p}-n2", { svgOrigin: "338 300", rotation: 20 });
      gsap.set("#${p}-gl", { svgOrigin: "250 80", scale: 1 });`;
// idle: needles twitch, the tube glows (whole periods); hot: the needles jump further
const radarIdle = (p, t0, d, hot = false, ex = "") => `${loopKF(`#${p}-n1`, hot ? "{ rotation: [-30, 40, 10, 55, -30] }" : "{ rotation: [-30, -5, -22, 8, -30] }", t0, d, hot ? 0.45 : 0.6, ex)}
${loopKF(`#${p}-n2`, "{ rotation: [20, -25, 10, -35, 20] }", t0, d, 0.5, ex)}
${loopKF(`#${p}-gl`, hot ? "{ scale: [1, 1.25, 1], opacity: [1, 0.75, 1] }" : "{ scale: [1, 1.12, 1], opacity: [1, 0.85, 1] }", t0, d, 0.4, ex)}`;
const wavesIdle = (p, t0, d, ex = "") => [0, 1, 2].map((i) => loopKF(`#${p}-w${i}`, "{ opacity: [1, 0.25, 1], x: [0, -14, 0] }", t0, d, 0.5, ex)).join("\n");
const CHUNK = (x, y, w, h, r = 0) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})"><path d="${rr(x, y, w, h, 6)}" fill="${CHOC}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(x + 6, y + 6, w - 12, h - 12, 4)}" fill="${CHOCL}"/><path d="${rr(x + 11, y + 11, w - 22, h - 22, 3)}" fill="${CHOC}"/>
  <path d="M${x + 9} ${y + 9} H${x + w - 14}" stroke="#B5794A" stroke-width="4" stroke-linecap="round"/></g>`;
// --- the chocolate bar (viewBox 320 x 130): plain cream wrapper with a red band (no brand, no text), the chocolate end on the right ---
const BAR = () => SV(320, 130, `${CHUNK(212, 26, 50, 40)}${CHUNK(212, 64, 50, 40)}${CHUNK(260, 26, 48, 40)}${CHUNK(260, 64, 48, 40)}
  <path d="M26 20 H230 V110 H26 L14 99 L26 88 L14 77 L26 66 L14 55 L26 44 L14 33 Z" fill="${WRAP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M96 22 H150 V108 H96 Z" fill="${RED}"/><path d="M96 20 V110 M150 20 V110" stroke="${K}" stroke-width="5"/>
  <path d="M40 36 H84 M162 36 H214" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>
  <path d="M226 22 Q238 65 226 108" fill="none" stroke="${WRAPD}" stroke-width="5"/>`);
// --- the melted bar (viewBox 360 x 260): sagging wrapper, drooping chocolate, drips <p>-d0/<p>-d1 (grow from their tops), puddle <p>-pd ---
const MELT = (p) => SV(360, 260, `<g id="${p}-pd"><path d="${ell(282, 236, 74, 17)}" fill="${CHOC}" stroke="${K}" stroke-width="6"/><path d="${ell(262, 231, 26, 5)}" fill="${CHOCL}"/></g>
  <g id="${p}-d0"><path d="M300 150 Q298 190 308 204 Q322 192 318 150 Z" fill="${CHOC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  <g id="${p}-d1"><path d="M262 140 Q262 166 270 174 Q280 166 278 140 Z" fill="${CHOC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  ${CHUNK(226, 48, 44, 40, 4)}${CHUNK(228, 88, 44, 40, 8)}
  ${CHUNK(270, 60, 40, 40, 16)}${CHUNK(266, 100, 40, 38, 22)}
  <path d="M306 80 Q336 92 332 130 Q328 156 304 150 Q286 146 290 120 Q294 96 306 80 Z" fill="${CHOC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M312 96 Q324 104 322 122" fill="none" stroke="${CHOCL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M30 44 Q128 32 230 46 Q236 90 230 134 Q128 112 30 126 L18 114 L30 102 L18 90 L30 78 L18 66 L30 56 Z" fill="${WRAP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M212 42 L230 46 L242 54 L232 66 L244 78 L232 92 L244 106 L232 120 L240 132 L230 134 L212 132 Z" fill="#D9DEE8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M102 40 Q126 38 156 40 L154 118 Q126 116 100 120 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M44 58 Q70 52 90 54 M168 54 Q196 54 206 58" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>`);
const meltSet = (p, grown = 1) => `      gsap.set("#${p}-d0", { svgOrigin: "309 150", scaleY: ${grown} }); gsap.set("#${p}-d1", { svgOrigin: "270 140", scaleY: ${grown} });
      gsap.set("#${p}-pd", { svgOrigin: "282 236", scale: ${grown} });`;
// --- the lab-coat figure ONLY as a silhouette (viewBox 300 x 720): dark head without any face, white coat, a chest pocket with the bar's
// top peeking out, a dark hand reaching to the right. Not a portrait of anybody. ---
const COATFIG = () => SV(300, 720, `<path d="${rr(102, 560, 40, 150, 16)} ${rr(160, 560, 40, 150, 16)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="${ell(118, 708, 34, 13)} ${ell(186, 708, 34, 13)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  ${outl("M94 190 Q62 290 70 404", COAT, 34)}<path d="${circ(70, 424, 21)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="M86 172 Q150 146 214 172 L242 592 Q150 612 58 592 Z" fill="${COAT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M204 182 L230 588 Q214 594 198 594 Z" fill="${COATD}"/>
  <path d="${rr(178, 226, 16, 40, 4)}" fill="${WRAP}" stroke="${K}" stroke-width="4"/><path d="${rr(181, 216, 10, 14, 3)}" fill="${CHOC}" stroke="${K}" stroke-width="3"/>
  <path d="${rr(166, 250, 50, 46, 6)}" fill="${COAT}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(84, 440, 50, 46, 6)}" fill="${COAT}" stroke="${K}" stroke-width="5"/>
  <path d="M124 160 L150 262 L176 160" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M150 262 V590" stroke="${COATD}" stroke-width="5"/>
  <path d="${circ(150, 310, 7)} ${circ(150, 380, 7)} ${circ(150, 450, 7)}" fill="${COATD}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(132, 128, 36, 40, 8)}" fill="${SIL}"/>
  <path d="${circ(150, 88, 58)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${ell(96, 96, 10, 16)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <g id="coatarm">${outl("M208 188 Q262 236 286 330", COAT, 34)}<path d="${circ(290, 350, 21)}" fill="${SIL}" stroke="${K}" stroke-width="5"/></g>`);
// --- a coat pocket close-up (viewBox 620 x 560); the bar <p>-bar stands upright in the pocket (behind the pocket front) ---
const POCK = (p) => SV(620, 560, `<path d="${rr(10, 10, 600, 540, 44)}" fill="${COAT}" stroke="${K}" stroke-width="8"/>
  <path d="M40 40 Q150 240 70 530 M560 60 Q520 300 580 520" fill="none" stroke="${COATD}" stroke-width="22" stroke-linecap="round" opacity=".7"/>
  <path d="M470 14 L556 290 L606 300" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M490 40 L566 276" fill="none" stroke="${COATD}" stroke-width="4" stroke-dasharray="12 10"/>
  <g id="${p}-bar"><g transform="translate(244 430) rotate(-90)">${inner(BAR())}</g></g>
  <path d="M146 250 H474 L456 516 Q310 536 164 516 Z" fill="${COAT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M166 272 H454 L440 498 Q310 514 178 498 Z" fill="none" stroke="${COATD}" stroke-width="5" stroke-dasharray="14 10"/>
  <path d="M190 300 Q240 290 290 300" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`);
// --- popcorn: one popped piece (viewBox 100 x 90) and a corn kernel (viewBox 40 x 50) ---
const PCP = `${circ(36, 52, 24)} ${circ(62, 46, 26)} ${circ(48, 28, 21)} ${circ(72, 68, 17)} ${circ(30, 72, 15)}`;
const PC = () => SV(100, 90, `<path d="${PCP}" fill="${K}" stroke="${K}" stroke-width="12"/><path d="${PCP}" fill="#FFF8E6"/>
  <path d="${ell(56, 60, 11, 8)} ${ell(34, 40, 6, 5)}" fill="${CORN}"/><path d="M40 22 Q48 16 56 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);
const KERN = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -15 Q13 -12 12 4 Q8 16 0 16 Q-8 16 -12 4 Q-13 -12 0 -15 Z" fill="${CORN}" stroke="${K}" stroke-width="4"/><path d="M-4 -8 Q-2 -12 3 -12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
// --- a striped bowl full of corn kernels (viewBox 360 x 220); <p>-kn the kernel heap ---
const BOWL = (p) => { const RK = mulberry32(31); const ks = Array.from({ length: 22 }, (_, i) => KERN(f1(60 + (i % 11) * 24 + RK() * 8), f1(i < 11 ? 66 : 50 + RK() * 6 - (Math.abs(5 - (i % 11)) < 3 ? 14 : 0)), f1(RK() * 80 - 40))).join("");
  return SV(360, 220, `<defs><clipPath id="${p}-bc"><path d="M20 70 H340 Q330 200 180 206 Q30 200 20 70 Z"/></clipPath></defs>
  <g id="${p}-kn">${ks}</g>
  <path d="M20 70 H340 Q330 200 180 206 Q30 200 20 70 Z" fill="#fff"/>
  <g clip-path="url(#${p}-bc)"><path d="${[40, 110, 180, 250, 320].map((x) => `M${x - 18} 60 H${x + 18} L${x + 10} 220 H${x - 10} Z`).join(" ")}" fill="${RED}"/></g>
  <path d="M20 70 H340 Q330 200 180 206 Q30 200 20 70 Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(180, 70, 162, 14)}" fill="none" stroke="${K}" stroke-width="8"/>`); };
// --- an egg (viewBox 140 x 180) and an egg cup (viewBox 160 x 120) ---
const EGG = () => SV(140, 180, `<path d="M70 8 C110 8 132 76 132 112 C132 150 104 174 70 174 C36 174 8 150 8 112 C8 76 30 8 70 8 Z" fill="${EGGC}" stroke="${K}" stroke-width="7"/>
  <path d="M100 120 C100 146 86 160 64 164 C96 166 120 146 120 116 Z" fill="${EGGD}"/><path d="M40 60 Q48 36 64 28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`);
const CUP = () => SV(160, 120, `<path d="M18 8 H142 Q138 66 98 78 V94 H130 Q134 112 126 112 H34 Q26 112 30 94 H62 V78 Q22 66 18 8 Z" fill="#5FA8E8" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M34 22 Q44 52 66 62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`);
// --- a comic burst cloud (viewBox 360 x 320): spiky white star, a yolk splash in the middle, droplets (no text) ---
const BURSTP = (() => { let d = ""; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 92 : 150 + (i % 4 === 0 ? 10 : -8); d += `${i ? "L" : "M"}${f1(180 + r * Math.cos(a))} ${f1(160 + r * 0.86 * Math.sin(a))} `; } return d + "Z"; })();
const BURST = () => SV(360, 320, `<path d="${BURSTP}" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M120 150 Q118 104 166 112 Q196 84 226 116 Q262 122 248 164 Q262 204 216 206 Q186 230 156 204 Q112 200 120 150 Z" fill="${YOLK}" stroke="${YOLKD}" stroke-width="7"/>
  <path d="M156 136 Q170 122 190 126" fill="none" stroke="#FFF1A8" stroke-width="9" stroke-linecap="round"/>
  <path d="${circ(96, 104, 11)} ${circ(272, 230, 9)} ${circ(262, 96, 8)} ${circ(98, 222, 8)}" fill="${YOLK}" stroke="${YOLKD}" stroke-width="4"/>`);
// two egg-shell halves (viewBox 120 x 90)
const SHELLH = (flip) => SV(120, 90, `<path d="M10 40 Q14 ${flip ? 84 : 6} 60 ${flip ? 86 : 4} Q106 ${flip ? 84 : 6} 110 40 L94 30 L80 46 L64 30 L48 46 L32 30 Z" fill="${EGGC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
// --- a patent certificate (viewBox 640 x 480): ornamental border, title bars, a sketch of a box with waves, a gold seal with ribbons ---
const CERT = () => SV(640, 480, `<path d="${rr(10, 10, 620, 460, 14)}" fill="${PAPER}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(34, 34, 572, 412, 6)}" fill="none" stroke="${GOLDD}" stroke-width="6"/><path d="${rr(48, 48, 544, 384, 4)}" fill="none" stroke="${GOLDD}" stroke-width="2"/>
  <path d="${[[34, 34], [606, 34], [34, 446], [606, 446]].map(([x, y]) => circ(x, y, 12)).join(" ")}" fill="${GOLD}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(170, 72, 300, 28, 14)}" fill="#5B6280"/><path d="${rr(214, 114, 212, 18, 9)}" fill="${GREYL}"/>
  <path d="${[170, 206, 242, 278, 314].map((y, i) => rr(80, y, i % 2 ? 230 : 270, 14, 7)).join(" ")}" fill="${GREYL}"/>
  <path d="${rr(392, 164, 170, 150, 8)}" fill="#fff" stroke="#3E6FB0" stroke-width="5"/><path d="${rr(412, 186, 96, 100, 6)}" fill="none" stroke="#3E6FB0" stroke-width="4"/>
  <path d="M530 196 V276 M430 220 Q446 236 430 252 M452 214 Q474 236 452 258 M474 208 Q502 236 474 264" fill="none" stroke="#3E6FB0" stroke-width="4" stroke-linecap="round"/>
  <path d="M98 400 L82 462 L110 446 L126 470 L136 410 Z M162 400 L178 462 L150 446 L134 470 L124 410 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${circ(130, 380, 46)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(130, 380, 32)}" fill="none" stroke="${GOLDD}" stroke-width="4"/>
  <path d="${STAR(130, 380, 22)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M398 404 Q418 380 432 404 T466 400 Q480 386 500 402" fill="none" stroke="#23304F" stroke-width="5" stroke-linecap="round"/>`);
// --- a hand (dark silhouette, coat sleeve) holding a red-knobbed metal stamp (viewBox 200 x 300) ---
const STAMPH = () => SV(200, 300, `<path d="${rr(72, 0, 56, 116, 10)}" fill="${COAT}" stroke="${K}" stroke-width="7"/><path d="M76 96 H124" stroke="${COATD}" stroke-width="6"/>
  <path d="${rr(90, 186, 20, 56, 6)}" fill="${STEELD}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(100, 168, 32, 24)}" fill="${RED}" stroke="${K}" stroke-width="7"/>
  <path d="M66 150 Q62 112 100 112 Q138 112 134 150 Q130 166 112 162 Q100 172 88 162 Q70 166 66 150 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${rr(38, 236, 124, 40, 10)}" fill="${METD}" stroke="${K}" stroke-width="7"/><path d="${rr(46, 272, 108, 18, 4)}" fill="${STAMPR}" stroke="${K}" stroke-width="5"/>`);
// --- the giant cabinet oven (viewBox 380 x 700): steel cabinet, control panel with dials and lamps (<p>-lp), a door with a window and
// its glow (<p>-in), vents, feet. The sign "RADARANGE" is a separate text plate. ---
const OVEN = (p) => SV(380, 700, `<path d="${rr(10, 10, 360, 660, 22)}" fill="${STEEL}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(318, 20, 44, 640, 16)}" fill="${STEELD}" opacity=".55"/><path d="M30 30 V650" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/>
  <path d="${rr(34, 32, 312, 112, 10)}" fill="#2B3550" stroke="${K}" stroke-width="6"/>
  <path d="${circ(96, 88, 30)} ${circ(190, 88, 30)}" fill="${STEELL}" stroke="${K}" stroke-width="5"/><path d="M96 88 L96 64 M190 88 L210 70" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-lp"><path d="${circ(268, 74, 13)}" fill="${GLOW}" stroke="${K}" stroke-width="4"/></g><path d="${circ(310, 74, 13)}" fill="${GREEN}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(250, 104, 80, 18, 6)}" fill="${STEELD}"/>
  <path d="${rr(34, 166, 312, 300, 14)}" fill="${STEELL}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(62, 194, 232, 200, 10)}" fill="#1B2236" stroke="${K}" stroke-width="6"/>
  <g id="${p}-in" opacity="0"><path d="${rr(72, 204, 212, 180, 8)}" fill="${GLOW}" opacity=".85"/><path d="${ell(178, 360, 80, 12)}" fill="${GLOWL}"/></g>
  <path d="M84 228 L132 204 M84 270 L176 214" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/>
  <path d="${rr(308, 232, 20, 140, 10)}" fill="${STEELD}" stroke="${K}" stroke-width="5"/>
  <path d="${[494, 520, 546, 572, 598].map((y) => rr(50, y, 280, 12, 6)).join(" ")}" fill="${STEELD}"/>
  <path d="${rr(30, 664, 64, 30, 8)} ${rr(286, 664, 64, 30, 8)}" fill="#3A4256" stroke="${K}" stroke-width="6"/>`);
// --- a measuring tape (viewBox 80 x 700): yellow band, a tick every 35 units, a red top mark ---
const TAPE = (h = 757) => SV(80, h, `<path d="${rr(10, 0, 60, h, 8)}" fill="${YEL}" stroke="${K}" stroke-width="6"/>
  <path d="${Array.from({ length: Math.floor((h - 10) / 35) }, (_, i) => `M10 ${h - 35 - i * 35} H${i % 2 ? 34 : 50}`).join(" ")}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(4, -6, 72, 18, 6)}" fill="${RED}" stroke="${K}" stroke-width="5"/>`);
// --- a floor scale: the platform (viewBox 560 x 140, a pipe to the dial on the right) and the dial on its post (viewBox 300 x 620,
// needle <p>-nd around 150 150, from -120 deg (empty) to +120 deg (full); red zone at the end) ---
const PLAT = () => SV(560, 140, `<path d="M540 70 H620" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M540 70 H620" stroke="${STEELD}" stroke-width="14" stroke-linecap="round"/>
  <path d="${rr(10, 30, 540, 76, 14)}" fill="${STEELD}" stroke="${K}" stroke-width="8"/><path d="${rr(28, 14, 504, 30, 10)}" fill="${STEELL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(40, 100, 60, 30, 6)} ${rr(460, 100, 60, 30, 6)}" fill="#3A4256" stroke="${K}" stroke-width="6"/><path d="M60 70 H500" stroke="#3A4256" stroke-width="6" stroke-dasharray="20 14"/>`);
const DIAL = (p) => SV(300, 620, `<path d="${rr(128, 250, 44, 340, 10)}" fill="${STEELD}" stroke="${K}" stroke-width="7"/><path d="${rr(90, 584, 120, 30, 10)}" fill="#3A4256" stroke="${K}" stroke-width="6"/>
  <path d="${circ(150, 150, 142)}" fill="${METD}" stroke="${K}" stroke-width="8"/><path d="${circ(150, 150, 120)}" fill="#FBF6E6" stroke="${K}" stroke-width="6"/>
  <path d="M${f1(150 + 100 * Math.sin(1.57))} ${f1(150 - 100 * Math.cos(1.57))} A100 100 0 0 1 ${f1(150 + 100 * Math.sin(2.09))} ${f1(150 - 100 * Math.cos(2.09))}" fill="none" stroke="${RED}" stroke-width="18"/>
  ${Array.from({ length: 13 }, (_, i) => { const a = ((-120 + i * 20) * Math.PI) / 180; return `<path d="M${f1(150 + 84 * Math.sin(a))} ${f1(150 - 84 * Math.cos(a))} L${f1(150 + (i % 2 ? 100 : 108) * Math.sin(a))} ${f1(150 - (i % 2 ? 100 : 108) * Math.cos(a))}" stroke="${K}" stroke-width="${i % 2 ? 4 : 6}" stroke-linecap="round"/>`; }).join("")}
  <g id="${p}-nd"><path d="M150 168 L150 52" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><path d="M150 168 L150 52" stroke="${K}" stroke-width="3" stroke-linecap="round" opacity=".4"/></g>
  <path d="${circ(150, 150, 16)}" fill="${K}"/><path d="M70 92 Q96 56 140 46" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`);
// --- dust puff (viewBox 120 x 80) and a floor crack (viewBox 200 x 60) ---
const DUST = () => SV(120, 80, `<path d="M20 60 Q8 40 30 34 Q34 12 60 18 Q86 8 94 32 Q116 36 104 58 Q92 72 62 66 Q36 74 20 60 Z" fill="#E8E2D2" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const CRACK = () => SV(200, 60, outl("M10 30 L50 20 L74 40 L110 16 L140 36 L190 26", "#2B3550", 6, 6));
// --- a small generic microwave (viewBox 420 x 260): window with a turntable and a mug (<p>-mg), glow (<p>-gw), buttons, a dial ---
const MICRO = (p) => SV(420, 260, `<path d="${rr(10, 10, 400, 240, 20)}" fill="#E9EEF5" stroke="${K}" stroke-width="8"/>
  <path d="${rr(32, 34, 254, 192, 12)}" fill="#26304C" stroke="${K}" stroke-width="6"/>
  <g id="${p}-gw"><path d="${rr(40, 42, 238, 176, 8)}" fill="${GLOW}" opacity=".55"/></g>
  <path d="${ell(160, 196, 96, 14)}" fill="#9FB4CC" stroke="${K}" stroke-width="5"/>
  <g id="${p}-mg"><path d="M184 136 Q212 136 212 158 Q212 178 186 176" fill="none" stroke="${K}" stroke-width="16"/><path d="M184 136 Q212 136 212 158 Q212 178 186 176" fill="none" stroke="#fff" stroke-width="7"/>
    <path d="${rr(128, 120, 62, 70, 10)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="${rr(128, 138, 62, 14, 0)}" fill="${RED}"/></g>
  <path d="M60 60 L110 42 M60 96 L150 52" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>
  <path d="${rr(304, 34, 86, 192, 10)}" fill="#D3DBE6" stroke="${K}" stroke-width="5"/>
  <path d="${[0, 1, 2].map((r) => [0, 1].map((c) => rr(316 + c * 38, 50 + r * 32, 26, 20, 6)).join(" ")).join(" ")}" fill="#fff" stroke="${K}" stroke-width="4"/>
  <path d="${circ(347, 190, 24)}" fill="${STEELL}" stroke="${K}" stroke-width="5"/><path d="M347 190 L347 170" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`);
// --- a comment bubble with three typing dots (viewBox 360 x 240) ---
const COMM = (p) => SV(360, 240, `<path d="M28 12 H332 Q348 12 348 28 V160 Q348 176 332 176 H130 L70 232 L84 176 H28 Q12 176 12 160 V28 Q12 12 28 12 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${[110, 180, 250].map((x, i) => `<g id="${p}-dt${i}"><path d="${circ(x, 94, 22)}" fill="${i === 1 ? YEL : "#5B6280"}" stroke="${K}" stroke-width="5"/></g>`).join("")}`);
// --- a big "?" (viewBox 100 x 140) ---
const QM = (col = YEL) => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const STAR = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const [x, y] = pp(-90 + i * 36, i % 2 ? r * 0.45 : r, 0); d += `${i ? "L" : "M"}${f1(cx + x)} ${f1(cy + y)} `; } return d + "Z"; };
// --- the lab workbench (viewBox 900 x 190): wooden top, apron, two legs, a hanging cable ---
const BENCH = (w = 900) => SV(w, 190, `<path d="${rr(60, 60, 40, 130, 8)} ${rr(w - 100, 60, 40, 130, 8)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(16, 30, w - 32, 44, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(0, 0, w, 38, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M24 14 H${w - 220}" stroke="#E8B47A" stroke-width="6" stroke-linecap="round"/>
  ${outl(`M${w * 0.32} 40 Q${w * 0.38} 150 ${w * 0.48} 46`, "#2B3550", 10, 8)}`);
// --- a small lab instrument (viewBox 240 x 220): a box with a round green screen and a moving trace <p>-tr ---
const SCOPE = (p) => SV(240, 220, `<defs><clipPath id="${p}-sc"><path d="${circ(98, 100, 62)}"/></clipPath></defs>
  <path d="${rr(10, 20, 220, 190, 18)}" fill="${METD}" stroke="${K}" stroke-width="8"/>
  <path d="${circ(98, 100, 70)}" fill="#2B3550" stroke="${K}" stroke-width="7"/><path d="${circ(98, 100, 62)}" fill="#14402F"/>
  <g clip-path="url(#${p}-sc)"><g id="${p}-tr"><path d="M-60 100 ${Array.from({ length: 10 }, (_, i) => `Q${-45 + i * 30} ${i % 2 ? 130 : 70} ${-30 + i * 30} 100`).join(" ")}" fill="none" stroke="#6BFFB0" stroke-width="6" stroke-linecap="round"/></g></g>
  <path d="M40 100 H156 M98 42 V158" stroke="#2E6A50" stroke-width="2"/>
  <path d="${circ(198, 70, 16)} ${circ(198, 130, 16)}" fill="${STEELD}" stroke="${K}" stroke-width="5"/><path d="M198 70 L198 58 M198 130 L208 122" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="${rr(28, 6, 60, 18, 6)}" fill="${STEELD}" stroke="${K}" stroke-width="5"/>`);
// --- heat waves above the melting bar (viewBox 300 x 160) ---
const HEAT = (p) => SV(300, 160, [60, 150, 240].map((x, i) => `<g id="${p}-h${i}">${outl(`M${x} 150 Q${x - 26} 120 ${x} 90 Q${x + 26} 60 ${x} 30`, "#FFB36B", 8, 8)}</g>`).join(""));

// ================= HOOK picture (frame 0 = thumbnail motif): the glowing radar set, wave arcs, the melted bar dripping in front =================
const hookBody = (p) => `${box(`${p}-rd`, `${p}-stk`, 400, 830, 470, 555, RADAR(`${p}-rd`))}
${box(`${p}-wv`, `${p}-stk`, 250, 940, 150, 225, WAVES(`${p}-wv`))}
${box(`${p}-mb`, `${p}-stk`, 96, 1090, 540, 390, MELT(`${p}-mb`))}
${SPARKS(p, [[300, 880], [930, 900], [950, 1200]], 54)}`;
const hookSet = (p) => `${radarSet(`${p}-rd`)}
${meltSet(`${p}-mb`)}
      gsap.set("#${p}-rd", { scale: 1 });`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: geschmolzener Schokoriegel vor gluehendem Radar-Geraet, Wellen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${radarIdle(`${p}-rd`, 0, d, true)}
${wavesIdle(`${p}-wv`, 0, d)}
${loopKF(`#${p}-mb-d0`, "{ scaleY: [1, 1.12, 1] }", 0, d, 0.65)}
${loopKF(`#${p}-mb-d1`, "{ scaleY: [1, 1.15, 1] }", 0, d, 0.5)}
${loopKF(`#${p}-mb`, "{ scaleY: [1, 0.97, 1] }", 0, d, 0.9)}
${twinkle(p, 3, 0, d)}`, { kb: false }));
}

// ================= RADAR: the lab workbench with the radar set and a small screen instrument; needles twitch (c02) =================
{
  const p = "radar";
  const [s, d] = S(p);
  scenes.push(scene(p, "Labor-Werkbank mit Radar-Geraet und kleinem Messgeraet, Zeiger zucken", s, d, "",
    `${box("radar-bn", "radar-stk", 112, 1232, 860, 188, BENCH(860), "50% 100%")}
${box("radar-sc", "radar-stk", 130, 1022, 240, 220, SCOPE("radar-sc"), "50% 100%")}
${box("radar-rd", "radar-stk", 470, 742, 418, 494, RADAR("radar-rd"), "50% 100%")}
${box("radar-wv", "radar-stk", 330, 860, 130, 195, WAVES("radar-wv"))}`,
    `${radarSet("radar-rd")}
${pop("#radar-bn", 0, 0.9, 0.3)}
${pop("#radar-rd", 0, 0.8, 0.3, 0, 40)}
${pop("#radar-sc", 0.06, 0.75, 0.3, -6, 30)}
      tl.fromTo("#radar-wv", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.45);
${radarIdle("radar-rd", 0.2, f2(d - 0.3))}
${wavesIdle("radar-wv", 0.5, f2(d - 0.6))}
${loopKF("#radar-sc-tr", "{ x: [0, -60] }", 0.1, f2(d - 0.2), 0.4)}
${loopKF("#radar-sc", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.5)}`));
}

// ================= GERAET: the lab-coat silhouette right next to the radar set; waves run from the antenna to him (c03) =================
{
  const p = "geraet";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette im Laborkittel direkt neben dem Radar-Geraet, Wellenlinien", s, d, "",
    `${box("geraet-fg", "geraet-stk", 120, 744, 284, 682, COATFIG(), "50% 100%")}
${box("geraet-rd", "geraet-stk", 596, 880, 374, 442, RADAR("geraet-rd"), "50% 100%")}
${box("geraet-wv", "geraet-stk", 440, 1000, 140, 210, WAVES("geraet-wv"))}`,
    `${radarSet("geraet-rd")}
${pop("#geraet-fg", 0, 0.85, 0.3, 0, 40)}
${pop("#geraet-rd", 0.05, 0.8, 0.3, 0, 30)}
      tl.fromTo("#geraet-wv", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.4);
${radarIdle("geraet-rd", 0.2, f2(d - 0.3), true)}
${wavesIdle("geraet-wv", 0.45, f2(d - 0.55))}
${loopKF("#geraet-fg", "{ rotation: [0, 1.5, 0, -1, 0] }", 0.35, f2(d - 0.45), 1.1)}`));
}

// ================= TASCHE: a close-up of the coat pocket; the bar slides up a bit and wobbles; sparkles (c04) =================
{
  const p = "tasche";
  const [s, d] = S(p);
  scenes.push(scene(p, "Nahaufnahme Kitteltasche, Schokoriegel schaut heraus", s, d, "",
    `${box("tasche-pk", "tasche-stk", 170, 720, 744, 672, POCK("tasche-pk"))}
${SPARKS(p, [[300, 760], [800, 790]], 56)}`,
    `${pop("#tasche-pk", 0, 0.88, 0.3)}
      gsap.set("#tasche-pk-bar", { svgOrigin: "310 250" });
      tl.fromTo("#tasche-pk-bar", { y: 70 }, { y: 0, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);
${loopKF("#tasche-pk-bar", "{ rotation: [0, -4, 0, 4, 0] }", 0.7, f2(d - 0.8), 0.7)}
      tl.fromTo(["#tasche-s0", "#tasche-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.55);
${twinkle(p, 2, 0.55, f2(d - 0.65))}`));
}

// ================= SCHMILZ: the bar big, melting: drips grow, a drop falls, the puddle spreads; heat waves (c05) =================
{
  const p = "schmilz";
  const [s, d] = S(p);
  scenes.push(scene(p, "Riegel schmilzt: Tropfen wachsen, Schoko-Pfuetze breitet sich aus, Hitzewellen", s, d, "",
    `${box("schmilz-ht", "schmilz-stk", 380, 600, 300, 160, HEAT("schmilz-ht"))}
${box("schmilz-mb", "schmilz-stk", 130, 700, 792, 572, MELT("schmilz-mb"))}
${box("schmilz-dp", "schmilz-stk", 742, 1150, 36, 50, SV(36, 50, `<path d="M18 2 Q32 28 30 36 Q26 48 18 48 Q10 48 6 36 Q4 28 18 2 Z" fill="${CHOC}" stroke="${K}" stroke-width="5"/>`))}`,
    `${meltSet("schmilz-mb", 0.25)}
${pop("#schmilz-mb", 0, 0.85, 0.3)}
      tl.to("#schmilz-mb-d0", { scaleY: 1, duration: 0.9, ease: "power1.in" }, 0.2);
      tl.to("#schmilz-mb-d1", { scaleY: 1, duration: 0.8, ease: "power1.in" }, 0.45);
      tl.to("#schmilz-mb-pd", { scale: 1, duration: 1.2, ease: "power2.out" }, 0.3);
      // a drop falls from the long drip into the puddle (twice)
      gsap.set("#schmilz-dp", { opacity: 0 });
      tl.fromTo("#schmilz-dp", { y: 0, opacity: 1 }, { y: 100, opacity: 1, duration: 0.35, ease: "power2.in", immediateRender: false }, 1.05);
      tl.set("#schmilz-dp", { opacity: 0 }, 1.4);
      tl.fromTo("#schmilz-dp", { y: 0, opacity: 1 }, { y: 100, opacity: 1, duration: 0.35, ease: "power2.in", immediateRender: false }, 1.5);
      tl.set("#schmilz-dp", { opacity: 0 }, 1.85);
      tl.fromTo("#schmilz-ht", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.1);
${[0, 1, 2].map((i) => loopKF(`#schmilz-ht-h${i}`, "{ y: [0, -14, 0], opacity: [1, 0.5, 1] }", f2(0.1 + i * 0.08), f2(d - 0.3), 0.55)).join("\n")}
${loopKF("#schmilz-mb", "{ scaleY: [1, 0.97, 1] }", 0.35, f2(d - 0.45), 0.8)}`));
}

// ================= WARUM: the radar set in the middle, question marks pop up around it, the melted bar at its foot (c06) =================
{
  const p = "warum";
  const [s, d] = S(p);
  scenes.push(scene(p, "Radar-Geraet, Fragezeichen ploppen auf, geschmolzener Riegel davor", s, d, "",
    `${box("warum-rd", "warum-stk", 330, 660, 440, 520, RADAR("warum-rd"), "50% 100%")}
${box("warum-mb", "warum-stk", 130, 1150, 360, 260, MELT("warum-mb"))}
${box("warum-q0", "warum-stk", 150, 700, 100, 140, QM(), "50% 100%")}
${box("warum-q1", "warum-stk", 830, 680, 100, 140, QM("#fff"), "50% 100%")}
${box("warum-q2", "warum-stk", 800, 1010, 80, 112, QM(), "50% 100%")}`,
    `${radarSet("warum-rd")}
${meltSet("warum-mb")}
${pop("#warum-rd", 0, 0.85, 0.3, 0, 30)}
${pop("#warum-mb", 0.04, 0.8, 0.3)}
${popWhole("#warum-q0", 0.3, -20, 0)}
${popWhole("#warum-q1", 0.45, 20, 0)}
${popWhole("#warum-q2", 0.6, -15, 0)}
${radarIdle("warum-rd", 0.2, f2(d - 0.3))}
${loopKF("#warum-q0", "{ y: [0, -14, 0] }", 0.6, f2(d - 0.7), 0.6)}
${loopKF("#warum-q1", "{ y: [0, -12, 0], rotation: [0, 8, 0] }", 0.75, f2(d - 0.85), 0.7)}
${loopKF("#warum-q2", "{ y: [0, -10, 0] }", 0.9, f2(d - 1.0), 0.5)}
${loopKF("#warum-rd", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.4, f2(d - 0.5), 0.8)}`));
}

// ================= POPCORN: a striped bowl of kernels on the bench in front of the radar set; waves; the kernels jiggle (c07) =================
{
  const p = "popcorn";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gestreifte Schuessel mit Maiskoernern vor dem Radar-Geraet, Wellen", s, d, "",
    `${box("popcorn-bn", "popcorn-stk", 110, 1262, 860, 166, BENCH(860), "50% 100%")}
${box("popcorn-rd", "popcorn-stk", 586, 824, 374, 442, RADAR("popcorn-rd"), "50% 100%")}
${box("popcorn-bw", "popcorn-stk", 140, 1060, 360, 220, BOWL("popcorn-bw"), "50% 100%")}
${box("popcorn-wv", "popcorn-stk", 440, 960, 130, 195, WAVES("popcorn-wv"))}`,
    `${radarSet("popcorn-rd")}
${pop("#popcorn-bn", 0, 0.9, 0.3)}
${pop("#popcorn-rd", 0, 0.85, 0.3, 0, 30)}
${pop("#popcorn-bw", 0.05, 0.8, 0.3, 0, 30)}
      tl.fromTo("#popcorn-wv", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.4);
${radarIdle("popcorn-rd", 0.2, f2(d - 0.3), true)}
${wavesIdle("popcorn-wv", 0.45, f2(d - 0.55))}
${loopKF("#popcorn-bw-kn", "{ y: [0, -6, 0, -3, 0] }", 0.6, f2(d - 0.7), 0.3)}
${loopKF("#popcorn-bw", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.9, f2(d - 1.0), 0.3)}`));
}

// ================= UEBERALL: popcorn bursts out of the bowl and flies everywhere; some pieces fall out of the picture (c08) =================
{
  const p = "ueberall";
  const [s, d] = S(p);
  const RP = mulberry32(8);
  // landing spots: below the caption (y >= 640), away from Klotz's corner (x > 600 only above y 1300)
  const SP = [[195, 720], [350, 680], [500, 730], [680, 690], [860, 720], [200, 930], [400, 890], [620, 900], [850, 920], [200, 1150],
    [800, 1110], [880, 1300], [225, 1350], [340, 1110], [640, 1300]];
  const pcs = SP.map(([x, y], i) => box(`ueberall-p${i}`, "ueberall-stk", x - 55, y - 50, 110, 99, PC()));
  scenes.push(scene(p, "Popcorn platzt aus der Schuessel und fliegt durchs ganze Bild", s, d, "",
    `${box("ueberall-bw", "ueberall-stk", 360, 1150, 360, 220, BOWL("ueberall-bw"), "50% 100%")}
${pcs.join("\n")}`,
    `${pop("#ueberall-bw", 0, 0.85, 0.25)}
${SP.map(([x, y], i) => { const at = f2(0.05 + i * 0.07), dx = 540 - x, dy = 1190 - y;
      return `      tl.fromTo("#ueberall-p${i}", { x: ${dx}, y: ${dy}, scale: 0.3, rotation: ${Math.round(RP() * 120 - 60)}, opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.32, ease: "power2.out", immediateRender: true }, ${at});`; }).join("\n")}
${loopKF("#ueberall-bw", "{ y: [0, -10, 0], scaleX: [1, 1.04, 1] }", 0, f2(d - 0.1), 0.2)}
${SP.map((_, i) => loopKF(`#ueberall-p${i}`, `{ y: [0, ${i % 2 ? -10 : 8}, 0], rotation: [0, ${i % 2 ? 10 : -10}, 0] }`, f2(0.45 + i * 0.07), f2(d - 0.5 - i * 0.07 - 0.45), 0.5)).join("\n")}
      // three pieces on the left fall down out of the picture at the end
${[0, 5, 9, 12].map((i, k) => `      tl.to("#ueberall-p${i}", { y: 1400, rotation: 200, duration: 0.55, ease: "power2.in" }, ${f2(d - 0.75 + k * 0.05)});`).join("\n")}`));
}

// ================= EI: an egg in an egg cup in front of the radar set; it wobbles; waves (c09) =================
const eiBody = (p) => `${box(`${p}-bn`, `${p}-stk`, 110, 1262, 860, 166, BENCH(860), "50% 100%")}
${box(`${p}-rd`, `${p}-stk`, 586, 824, 374, 442, RADAR(`${p}-rd`), "50% 100%")}
${box(`${p}-cp`, `${p}-stk`, 230, 1150, 160, 120, CUP(), "50% 100%")}
${box(`${p}-eg`, `${p}-stk`, 240, 1000, 140, 180, EGG(), "50% 100%")}
${box(`${p}-wv`, `${p}-stk`, 440, 960, 130, 195, WAVES(`${p}-wv`))}`;
{
  const p = "ei";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ei im Eierbecher vor dem Radar-Geraet, wackelt, Wellen", s, d, "", eiBody(p),
    `${radarSet("ei-rd")}
${pop("#ei-bn", 0, 0.9, 0.3)}
${pop("#ei-rd", 0, 0.85, 0.3, 0, 30)}
${pop("#ei-cp", 0.04, 0.8, 0.3)}
${pop("#ei-eg", 0.1, 0.6, 0.3, 0, -40)}
      tl.fromTo("#ei-wv", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.45);
${radarIdle("ei-rd", 0.2, f2(d - 0.3), true)}
${wavesIdle("ei-wv", 0.5, f2(d - 0.6))}
      // the egg wobbles faster and faster
${loopKF("#ei-eg", "{ rotation: [0, -5, 0, 5, 0] }", 0.5, 0.8, 0.4)}
${loopKF("#ei-eg", "{ rotation: [0, -9, 0, 9, 0], y: [0, -6, 0, -6, 0] }", 1.3, f2(d - 1.4), 0.25)}`));
}

// ================= EXPLOD: the egg bursts: a comic cloud with yolk, shell halves fly and fall out; a jolt (c10) =================
{
  const p = "explod";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ei platzt: Comic-Wolke mit Eigelb, Schalenhaelften fliegen weg", s, d, "",
    eiBody(p) + `
${box("explod-bs", "explod-stk", 130, 920, 360, 320, BURST())}
${box("explod-h0", "explod-stk", 250, 1040, 120, 90, SHELLH(false))}
${box("explod-h1", "explod-stk", 250, 1120, 120, 90, SHELLH(true))}`,
    `${radarSet("explod-rd")}
      gsap.set(["#explod-bs", "#explod-h0", "#explod-h1"], { opacity: 0 });
${radarIdle("explod-rd", 0, f2(d - 0.1), true)}
${wavesIdle("explod-wv", 0, f2(d - 0.1))}
${loopKF("#explod-eg", "{ rotation: [0, -9, 0, 9, 0] }", 0, 0.25, 0.25)}
      // (0.3) the egg swells and bursts
      tl.to("#explod-eg", { scaleX: 1.2, scaleY: 1.1, duration: 0.08, ease: "power2.in" }, 0.25);
      tl.set("#explod-eg", { opacity: 0 }, 0.33);
      tl.fromTo("#explod-bs", { scale: 0.3, opacity: 1, rotation: -10 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, 0.33);
      tl.to("#explod-out", { keyframes: { x: [0, -14, 12, -8, 5, 0], rotation: [0, -1, 0.8, -0.5, 0.2, 0] }, duration: 0.4, ease: "none" }, 0.33);
      tl.set("#explod-h0", { opacity: 1 }, 0.36);
      tl.to("#explod-h0", { keyframes: { x: [0, -90, -150], y: [0, -180, 900], rotation: [0, -120, -260] }, duration: 1.1, ease: "none" }, 0.36);
      tl.set("#explod-h1", { opacity: 1 }, 0.4);
      tl.to("#explod-h1", { keyframes: { x: [0, 60, 90], y: [0, -120, 900], rotation: [0, 140, 300] }, duration: 1.1, ease: "none" }, 0.4);
${loopKF("#explod-bs", "{ scale: [1, 1.05, 1], rotation: [0, 3, 0] }", 0.6, f2(d - 0.7), 0.5)}`));
}

// ================= PATENT: a generic patent certificate; a hand with a metal stamp comes down: "PATENT" in red (c11, date 1945) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde, Hand mit Stempel kommt runter, roter Stempel PATENT", s, d, "",
    `${box("patent-ct", "patent-stk", 162, 858, 744, 558, CERT())}
${plate("patent-st", 501, 1180, 390, 116, "PATENT", 92, `background:rgba(255,248,236,.94);border-color:${STAMPR};`, STAMPR)}
${box("patent-hd", "patent-stk", 601, 858, 200, 300, STAMPH(), "50% 100%")}
${SPARKS(p, [[140, 1010], [940, 920]], 50)}`,
    `${pop("#patent-ct", 0, 0.85, 0.3, -3, 30)}
${loopKF("#patent-ct", "{ rotation: [0, -1, 0, 1, 0] }", 0.35, 0.9, 0.9)}
      gsap.set("#patent-st", { opacity: 0, rotation: -9 });
      // (0.7) the hand with the stamp appears above the certificate, (0.95) comes down, (1.1) the red stamp is there, a jolt; it lifts off
      tl.fromTo("#patent-hd", { opacity: 0, scale: 0.7, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.7);
      tl.to("#patent-hd", { y: 150, duration: 0.15, ease: "power3.in" }, 0.95);
      tl.to("#patent-hd", { scaleY: 0.92, duration: 0.06, ease: "none" }, 1.1);
      tl.set("#patent-st", { opacity: 1, scale: 1.06 }, 1.12);
      tl.to("#patent-st", { scale: 1, duration: 0.15, ease: "power2.out" }, 1.12);
      tl.to("#patent-out", { keyframes: { x: [0, -10, 9, -6, 3, 0], rotation: [0, -0.8, 0.6, -0.4, 0.2, 0] }, duration: 0.4, ease: "none" }, 1.12);
      tl.to("#patent-hd", { y: 0, scaleY: 1, duration: 0.25, ease: "power2.out" }, 1.25);
      tl.to("#patent-hd", { opacity: 0, scale: 0.7, duration: 0.15, ease: "power2.in" }, 1.5);
      tl.fromTo(["#patent-s0", "#patent-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 1.2);
${twinkle(p, 2, 1.2, f2(d - 1.3))}
${loopKF("#patent-st", "{ scale: [1, 1.04, 1] }", 1.65, f2(d - 2.1), 0.5)}
${plateOut("#patent-st", d)}`));
}

// ================= OFEN: the giant cabinet oven rises up from below, sign "RADARANGE", lamps blink, steam (c12, date 1947) =================
{
  const p = "ofen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Riesiger Schrank-Ofen faehrt hoch, Schild RADARANGE", s, d, "",
    `${box("ofen-ov", "ofen-stk", 190, 960, 440, 810, OVEN("ofen-ov"), "50% 100%")}
${plate("ofen-sg", 150, 854, 520, 116, "RADARANGE", 76, `background:${CREAM};`, K)}
${box("ofen-d0", "ofen-stk", 116, 1500, 120, 80, DUST())}
${box("ofen-d1", "ofen-stk", 130, 1380, 90, 60, DUST())}
${SPARKS(p, [[740, 1000], [130, 1100]], 50)}`,
    `      tl.fromTo("#ofen-ov", { y: 260 }, { y: 0, duration: 0.45, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo(["#ofen-d0", "#ofen-d1"], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 0.3);
      tl.to(["#ofen-d0", "#ofen-d1"], { opacity: 0, y: -30, scale: 1.3, duration: 0.4, ease: "power1.in" }, 0.7);
${popWhole("#ofen-sg", 0.25, -6, -2)}
      gsap.set("#ofen-ov-lp", { svgOrigin: "268 74" });
${loopKF("#ofen-ov-lp", "{ opacity: [1, 0.2, 1] }", 0.5, f2(d - 0.6), 0.4)}
      tl.to("#ofen-ov-in", { opacity: 1, duration: 0.3, ease: "power2.out" }, 0.7);
${loopKF("#ofen-ov-in", "{ opacity: [1, 0.7, 1] }", 1.0, f2(d - 1.1), 0.5)}
      tl.fromTo(["#ofen-s0", "#ofen-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.55);
${twinkle(p, 2, 0.55, f2(d - 0.65))}
${loopKF("#ofen-sg", "{ rotation: [-2, 1, -2] }", 0.75, f2(d - 1.15), 0.8)}
      tl.to("#ofen-sg", { opacity: 0, scale: 0.9, duration: 0.2, ease: "power1.in" }, ${f2(d - 0.45)});`));
}

// ================= HOCH: the oven next to a measuring tape that rolls up to "1,80 m"; a dashed line at the top (c13) =================
{
  const p = "hoch";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ofen neben Massband bis 1,80 m", s, d, "",
    `${box("hoch-ov", "hoch-stk", 130, 700, 400, 737, OVEN("hoch-ov"), "50% 100%")}
${box("hoch-ln", "hoch-stk", 130, 672, 500, 16, SV(500, 16, `<path d="M8 8 H492" stroke="${RED}" stroke-width="7" stroke-dasharray="22 14" stroke-linecap="round"/>`), "100% 50%")}
${box("hoch-tp", "hoch-stk", 576, 680, 80, 757, TAPE(757), "50% 100%")}
${plate("hoch-sg", 664, 615, 300, 130, "1,80 m", 76, `background:#fff;`, K)}`,
    `${pop("#hoch-ov", 0, 0.9, 0.3)}
      gsap.set("#hoch-ov-in", { opacity: 1 });
      tl.fromTo("#hoch-tp", { scaleY: 0.05 }, { scaleY: 1, duration: 0.55, ease: "power2.out", immediateRender: true }, 0.1);
      tl.fromTo("#hoch-ln", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.65);
${popWhole("#hoch-sg", 0.7, 6, 0)}
${loopKF("#hoch-ov-in", "{ opacity: [1, 0.7, 1] }", 0.3, f2(d - 0.4), 0.5)}
${loopKF("#hoch-sg", "{ scale: [1, 1.04, 1] }", 1.0, f2(d - 1.4), 0.6)}
${loopKF("#hoch-ov", "{ scaleY: [1, 1.015, 1] }", 0.35, f2(d - 0.45), 0.7)}
${plateOut("#hoch-sg", d)}`));
}

// ================= KILO: the oven drops onto a floor scale, the needle slams into the red zone, the floor shakes, dust, cracks (c14) =================
{
  const p = "kilo";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ofen auf Bodenwaage, Zeiger knallt an, Boden bebt", s, d, "",
    `${box("kilo-pl", "kilo-stk", 100, 1288, 560, 140, PLAT())}
${box("kilo-ov", "kilo-stk", 170, 710, 320, 590, OVEN("kilo-ov"), "50% 100%")}
${box("kilo-dl", "kilo-stk", 690, 760, 270, 558, DIAL("kilo-dl"), "50% 100%")}
${box("kilo-c0", "kilo-stk", 110, 1420, 200, 60, CRACK())}
${box("kilo-c1", "kilo-stk", 430, 1430, 200, 60, CRACK())}
${box("kilo-d0", "kilo-stk", 110, 1230, 120, 80, DUST())}
${box("kilo-d1", "kilo-stk", 520, 1240, 120, 80, DUST())}`,
    `      gsap.set("#kilo-dl-nd", { svgOrigin: "150 150", rotation: -120 });
      gsap.set("#kilo-ov-in", { opacity: 1 });
${pop("#kilo-pl", 0, 0.9, 0.25)}
${pop("#kilo-dl", 0, 0.85, 0.25)}
      // (0-0.3) the oven drops from above onto the platform
      tl.fromTo("#kilo-ov", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.in", immediateRender: true }, 0);
      tl.to("#kilo-ov", { keyframes: { scaleY: [1, 0.94, 1.02, 1], scaleX: [1, 1.04, 0.99, 1] }, duration: 0.3, ease: "none" }, 0.3);
      // (0.32) the needle slams into the red zone and quivers there
      tl.to("#kilo-dl-nd", { rotation: 112, duration: 0.14, ease: "power3.in" }, 0.32);
${loopKF("#kilo-dl-nd", "{ rotation: [112, 104, 112] }", 0.46, f2(d - 0.6), 0.12)}
      tl.to("#kilo-out", { keyframes: { x: [0, -16, 14, -10, 7, -3, 0], y: [0, 6, -4, 3, -1, 0, 0] }, duration: 0.5, ease: "none" }, 0.32);
      tl.fromTo(["#kilo-d0", "#kilo-d1"], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, 0.32);
      tl.to(["#kilo-d0", "#kilo-d1"], { opacity: 0, y: -40, scale: 1.4, duration: 0.5, ease: "power1.in" }, 0.7);
      tl.fromTo(["#kilo-c0", "#kilo-c1"], { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, 0.34);
${loopKF("#kilo-ov-in", "{ opacity: [1, 0.7, 1] }", 0.6, f2(d - 0.7), 0.5)}
${loopKF("#kilo-pl", "{ y: [0, 3, 0] }", 0.85, f2(d - 0.95), 0.25)}`));
}

// ================= MIKRO + loop: a comment bubble with typing dots, a small generic microwave with a mug turning; "?"; then the hook
// picture again (c15 + c16) =================
{
  const p = "mikro";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "mikroh";
  const hookIds = [`#${hp}-rd`, `#${hp}-wv`, `#${hp}-mb`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  scenes.push(scene(p, "Kommentarblase, kleine generische Mikrowelle mit Tasse, Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp).replace(new RegExp(`${hp}-stk`, "g"), `${p}-stk`)}
${box("mikro-cb", "mikro-stk", 120, 700, 360, 240, COMM("mikro-cb"), "20% 100%")}
${box("mikro-mw", "mikro-stk", 400, 980, 560, 347, MICRO("mikro-mw"))}
${box("mikro-q0", "mikro-stk", 200, 1040, 90, 126, QM(), "50% 100%")}
${box("mikro-q1", "mikro-stk", 290, 1210, 64, 90, QM("#fff"), "50% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${popWhole("#mikro-cb", 0, -8, 0)}
${pop("#mikro-mw", 0.05, 0.8, 0.3, 0, 30)}
${popWhole("#mikro-q0", 0.35, -15, 0)}
${popWhole("#mikro-q1", 0.5, 15, 0)}
${[0, 1, 2].map((i) => loopKF(`#mikro-cb-dt${i}`, "{ y: [0, -14, 0, 0] }", f2(0.3 + i * 0.12), f2(LOOP - 0.5 - i * 0.12), 0.6)).join("\n")}
      gsap.set("#mikro-mw-mg", { svgOrigin: "170 155" });
${loopKF("#mikro-mw-mg", "{ x: [0, 18, 0, -18, 0], scaleX: [1, 0.9, 1, 0.9, 1] }", 0.4, f2(LOOP - 0.5), 1.0)}
${loopKF("#mikro-mw-gw", "{ opacity: [1, 0.6, 1] }", 0.4, f2(LOOP - 0.5), 0.5)}
${loopKF("#mikro-q0", "{ y: [0, -12, 0] }", 0.6, f2(LOOP - 0.7), 0.7)}
${loopKF("#mikro-q1", "{ y: [0, -10, 0] }", 0.7, f2(LOOP - 0.8), 0.6)}
${loopKF("#mikro-cb", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
      // loop (${LOOP}): hard switch in one frame - bubble, microwave and "?" gone, the hook picture in its frame-0 state (held still)
      tl.set(["#mikro-cb", "#mikro-mw", "#mikro-q0", "#mikro-q1"], { opacity: 0 }, ${LOOP});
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
const HOOKW = ["#1940er", "/", "*{112}SCHOKORIEGEL", "/", "{76}erfindet", "/", "{76}die", "{76}Mikrowelle?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Percy", "Spencer", "baut", "/", "[RADAR]-Geräte."] },
  { id: "c03", words: ["Er", "steht", "direkt", "/", "neben", "dem", "/", "*GERÄT."] },
  { id: "c04", words: ["In", "seiner", "/", "Tasche:", "ein", "/", "*{114}SCHOKORIEGEL."] },
  { id: "c05", words: ["Der", "Riegel?", "/", "*{126}GESCHMOLZEN!"] },
  { id: "c06", words: ["Was", "ist", "da", "/", "*PASSIERT?"] },
  { id: "c07", words: ["Spencer", "testet", "/", "*POPCORN."] },
  { id: "c08", words: ["Es", "poppt", "/", "*ÜBERALL!"] },
  { id: "c09", words: ["Dann", "probiert", "er", "/", "ein", "*EI."] },
  { id: "c10", words: ["Das", "Ei", "/", "*EXPLODIERT!"] },
  { id: "c11", words: ["#1945", "/", "Spencers", "Firma", "/", "meldet", "ein", "/", "*PATENT", "an."] },
  { id: "c12", words: ["#1947", "/", "Der", "erste", "/", "*{120}MIKROWELLEN-", "/", "*{120}OFEN."] },
  { id: "c13", words: ["Fast", "1,80~m", "/", "*HOCH!"] },
  { id: "c14", words: ["Und", "er", "wiegt", "rund", "/", "!340~KILO!"], shake: "y" },
  { id: "c15", words: ["Was", "machst", "du", "/", "in", "der", "/", "*{126}MIKROWELLE?"], hard: true },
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
const PT = +(process.env.PT || 196); // punchline size: the largest type in the film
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
// ================= background: a 1940s lab - a dark green wall, green tiles in the lower half, a pipe with three small indicator lamps at
// the very top, a dark floor. Nothing behind the caption block (y 220-1000): pipe only above y 200, tiles only below y 1040 =================
{
  const P = LAST + 1 / 30;
  const TL = [];
  for (let y = 1060; y < 1600; y += 90) TL.push(`M0 ${y} H1080`);
  for (let r = 0, y = 1060; y < 1600; y += 90, r++) for (let x = (r % 2) * 60; x <= 1080; x += 120) TL.push(`M${x} ${y} V${Math.min(1600, y + 90)}`);
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-wall { position: absolute; inset: 0; background: linear-gradient(180deg, #0C1A22 0%, #0F2A2C 40%, #123632 70%, #143C35 100%); }
    #bg-dec { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-wall"></div>
    <svg id="bg-dec" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1040 H1080 V1600 H0 Z" fill="#17463D" opacity=".55"/>
      <path d="${TL.join(" ")}" fill="none" stroke="#0E2E29" stroke-width="5" opacity=".8"/>
      <path d="M0 1040 H1080" stroke="#2A6A5A" stroke-width="10"/>
      <path d="M0 1600 H1080 V1920 H0 Z" fill="#1A2233"/><path d="M0 1600 H1080" stroke="#2E3A55" stroke-width="8"/>
      <path d="M-200 1920 L300 1600 M300 1920 L480 1600 M780 1920 L600 1600 M1280 1920 L780 1600" stroke="#232D44" stroke-width="5"/>
      <path d="M0 118 H1080" stroke="#0A0F22" stroke-width="30"/><path d="M0 118 H1080" stroke="#3E5A66" stroke-width="18"/>
      <path d="M140 104 V132 M460 104 V132 M780 104 V132" stroke="#0A0F22" stroke-width="24"/><path d="M140 104 V132 M460 104 V132 M780 104 V132" stroke="#58747F" stroke-width="12"/>
${[[250, 160], [560, 160], [870, 160]].map(([x, y], i) => `      <path d="M${x} 126 V${y - 16}" stroke="#3E5A66" stroke-width="6"/><circle cx="${x}" cy="${y}" r="16" fill="#0A0F22"/><circle id="bg-l${i}" cx="${x}" cy="${y}" r="10" fill="${i === 1 ? "#FF9A3C" : "#3FD17A"}"/>`).join("\n")}
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // three lamps blink; whole cycles over the film, so the last frame leads straight back into frame 0
${[0, 1, 2].map((i) => `      tl.fromTo("#bg-l${i}", { opacity: 1 }, { opacity: 0.25, duration: ${(P / (2 * (12 + 3 * i))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (12 + 3 * i) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= Klotz (rig from Folge 1-29 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  hungry:     { eye: 1.08, ps: 1.0, px: -14, py: 6, bL: -14, bR: -14, tL: -2, tR: -2, mx: 0.8, my: 0.9, g: 0, aR: -40, aL: 40 },
  // holds his own egg up to the radar set: pupils left, mouth open, left arm out
  reach:      { eye: 1.08, ps: 0.9, px: -18, py: 4, bL: -16, bR: -16, tL: -2, tR: -2, mx: 0.6, my: 0.7, g: 0, aR: -30, aL: 80 },
  // egg yolk in his face: stunned, eyes wide open, small mouth, arms down
  yolk:       { eye: 1.14, ps: 0.65, px: 0, py: 0, bL: -10, bR: -10, tL: 8, tR: 8, mx: 0.4, my: 0.5, g: 0, aR: -20, aL: 20 },
  // looks up at the giant oven
  up:         { eye: 1.08, ps: 0.9, px: -10, py: -16, bL: -18, bR: -18, tL: -4, tR: -4, mx: 0.6, my: 0.7, g: 0, aR: -40, aL: 30 },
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
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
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
};const LOOPK = C.c16[0];
const EGG_T = f2(C.c09[0] + 0.45);     // he holds his own egg up to the radar set (it pops into his left hand)
const BURST_T = f2(C.c10[0] + 0.33);   // it bursts together with the big egg: comic burst, shell halves fall out, yolk on his forehead
const WIPE_T = f2(C.c15[0] + 0.9);     // a checked cloth comes up, he wipes the yolk off (two strokes) ...
const DROP_T = f2(WIPE_T + 0.75);      // ... and drops the cloth: it falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);        // his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "look"], [C.c04[0], "curious"], [C.c05[0], "shock"], [C.c06[0], "curious"], [C.c07[0], "look"],
  [C.c08[0], "wow"], [C.c09[0], "curious"], [f2(EGG_T + 0.05), "reach"], [BURST_T, "shock"], [f2(BURST_T + 0.5), "yolk"],
  [C.c11[0], "impressed"], [C.c12[0], "up"], [C.c13[0], "wow"], [C.c14[0], "worried"], [f2(C.c14[0] + 0.32), "shock"],
  [C.c15[0], "happy"], [f2(WIPE_T - 0.05), "worried"], [f2(DROP_T), "happy"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { EGG_T, BURST_T, WIPE_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [],
  EXEMPT: { "k-egg": [[EGG_T, f2(BURST_T + 0.1)]], "k-pow": [[BURST_T, f2(BURST_T + 0.7)]], "k-sh0": [[BURST_T, f2(BURST_T + 1.2)]], "k-sh1": [[BURST_T, f2(BURST_T + 1.2)]],
    "k-tuch": [[WIPE_T, LOOPK]] } };

// the yolk stain on his forehead (body svg units, drawn before the brows so raised brows stay visible), with one drip between the eyes
const YOLKSVG = `<g id="k-yolk" opacity="0"><g transform="translate(-60 -16) scale(1.4)"><path d="M108 52 Q112 30 140 36 Q160 24 182 38 Q204 40 196 58 Q192 72 168 68 Q156 78 140 70 Q112 72 108 52 Z" fill="${EGGC}" stroke="#B89A70" stroke-width="4"/>
  <path d="${circ(152, 52, 15)}" fill="${YOLK}" stroke="${YOLKD}" stroke-width="4"/><path d="M146 46 Q150 42 156 43" fill="none" stroke="#FFF1A8" stroke-width="4" stroke-linecap="round"/>
  <g id="k-drip"><path d="M146 64 Q144 84 150 92 Q158 84 156 64 Z" fill="${YOLK}" stroke="${YOLKD}" stroke-width="3"/></g></g></g>
  `;
// a front copy of his right arm (drawn over the face) for the wipe: same shapes as k-armR, hidden except while he wipes
const ARMF = `<g id="k-armF" opacity="0"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8").replace('<rect id="k-browL"', YOLKSVG + '<rect id="k-browL"').replace("</svg>", ARMF + "</svg>");
// the wipe: the front arm (pivot 252 190, stretched 1.35 along its length) swings up over his head; the cloth sits in the hand,
// offset towards the forehead. Cloth position in px inside his 260 x 286 box (body svg units * 260/300).
const ARMS_K = 1.35, WIPE_A = [150, 162, 140, 162, 150];
const clothAt = (a) => { const r = (a * Math.PI) / 180, U = 260 / 300; return [f1((252 - 80 * ARMS_K * Math.sin(r) - 35) * U), f1((190 + 80 * ARMS_K * Math.cos(r) - 35) * U)]; };
// the checked cloth (viewBox 110 x 80)
const TUCH = SV(110, 80, `<defs><clipPath id="k-tc"><path d="M8 14 Q50 2 102 10 Q108 40 100 70 Q56 80 10 68 Q2 40 8 14 Z"/></clipPath></defs>
  <path d="M8 14 Q50 2 102 10 Q108 40 100 70 Q56 80 10 68 Q2 40 8 14 Z" fill="#fff"/>
  <g clip-path="url(#k-tc)"><path d="M0 0 H22 V90 H0 Z M44 0 H66 V90 H44 Z M88 0 H110 V90 H88 Z M0 18 H110 V36 H0 Z M0 54 H110 V70 H0 Z" fill="#5FA8E8" opacity=".55"/></g>
  <path d="M8 14 Q50 2 102 10 Q108 40 100 70 Q56 80 10 68 Q2 40 8 14 Z" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

const p0 = M.shock;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-puff", { opacity: 0 }); gsap.set(["#k-wetL", "#k-wetR"], { opacity: 0 }); gsap.set("#k-tears", { opacity: 0 });
      gsap.set("#k-yolk", { svgOrigin: "153 57", opacity: 0, scale: 1, scaleX: 1 }); gsap.set("#k-drip", { svgOrigin: "151 74", scaleY: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set(["#k-egg", "#k-pow", "#k-sh0", "#k-sh1", "#k-tuch"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // 340 kilo: he hops with the floor
      tl.to("#k-sq", { keyframes: { y: [0, -30, 0, -12, 0] }, duration: 0.5, ease: "none" }, ${f2(C.c14[0] + 0.32)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== BURST_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += `      // GAG (${EGG_T}): his own egg pops into his left hand, he holds it towards the radar set; it trembles
      tl.fromTo("#k-egg", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: false }, ${EGG_T});
${loopKF("#k-egg", "{ rotation: [0, -6, 0, 6, 0] }", f2(EGG_T + 0.25), f2(BURST_T - EGG_T - 0.35), 0.3)}
      // (${BURST_T}) it bursts: a small comic burst, two shell halves fall out of the picture, yolk on his forehead, he jolts back
      tl.to("#k-egg", { scale: 1.25, duration: 0.06, ease: "power2.in" }, ${f2(BURST_T - 0.06)});
      tl.set("#k-egg", { opacity: 0, scale: 1, rotation: 0 }, ${BURST_T});
      tl.fromTo("#k-pow", { opacity: 1, scale: 0.3 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${BURST_T});
      tl.to("#k-pow", { opacity: 0, scale: 1.2, duration: 0.25, ease: "power2.in" }, ${f2(BURST_T + 0.4)});
      tl.set(["#k-sh0", "#k-sh1"], { opacity: 1, x: 0, y: 0, rotation: 0 }, ${BURST_T});
      tl.to("#k-sh0", { keyframes: { x: [0, -60, -90], y: [0, -90, 330], rotation: [0, -140, -280] }, duration: 0.95, ease: "none" }, ${BURST_T});
      tl.to("#k-sh1", { keyframes: { x: [0, -10, -30], y: [0, -60, 300], rotation: [0, 120, 260] }, duration: 0.95, ease: "none" }, ${f2(BURST_T + 0.04)});
      tl.set(["#k-sh0", "#k-sh1"], { opacity: 0, x: 0, y: 0, rotation: 0 }, ${f2(BURST_T + 1.0)});
      tl.fromTo("#k-yolk", { opacity: 1, scale: 0.2 }, { scale: 1, opacity: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${f2(BURST_T + 0.04)});
      tl.fromTo("#k-drip", { scaleY: 0.2 }, { scaleY: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, ${f2(BURST_T + 0.3)});
      tl.to("#k-sq", { keyframes: { x: [0, 10, 0], rotation: [0, 4, 0], scaleY: [1, 0.92, 1] }, duration: 0.35, ease: "none" }, ${BURST_T});
      // (${WIPE_T}) he raises his right arm (front copy over his face), the cloth in his hand; he wipes the stain off his forehead
      // (two strokes); (${DROP_T}) he lets the cloth fall out of the picture, the arm goes back down to the frame-0 side pose
      gsap.set("#k-armF", { svgOrigin: "252 190", rotation: 0, scaleY: 1 });
      tl.set("#k-armF", { opacity: 1, rotation: -45, scaleY: 1 }, ${WIPE_T});
      tl.set("#k-armR", { opacity: 0 }, ${WIPE_T});
      tl.to("#k-armF", { rotation: ${WIPE_A[0]}, scaleY: ${ARMS_K}, duration: 0.2, ease: "power2.out" }, ${WIPE_T});
      tl.set("#k-tuch", { x: ${clothAt(WIPE_A[0])[0]}, y: ${clothAt(WIPE_A[0])[1]}, rotation: -10 }, ${WIPE_T});
      tl.fromTo("#k-tuch", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${f2(WIPE_T + 0.08)});
      tl.to("#k-armF", { keyframes: { rotation: [${WIPE_A.join(", ")}] }, duration: 0.45, ease: "none" }, ${f2(WIPE_T + 0.22)});
      tl.to("#k-tuch", { keyframes: { x: [${WIPE_A.map((a) => clothAt(a)[0]).join(", ")}], y: [${WIPE_A.map((a) => clothAt(a)[1]).join(", ")}] }, duration: 0.45, ease: "none" }, ${f2(WIPE_T + 0.22)});
      tl.to("#k-yolk", { keyframes: { scaleX: [1, 0.8, 0.5, 0.2], opacity: [1, 0.8, 0.5, 0] }, duration: 0.45, ease: "none" }, ${f2(WIPE_T + 0.22)});
      tl.to("#k-tuch", { y: ${f1(clothAt(WIPE_A[WIPE_A.length - 1])[1] + 440)}, rotation: -60, duration: 0.5, ease: "power2.in" }, ${DROP_T});
      tl.to("#k-armF", { rotation: -35, scaleY: 1, duration: 0.3, ease: "power2.inOut" }, ${f2(DROP_T + 0.02)});
      tl.set("#k-armR", { opacity: 1, rotation: -35 }, ${f2(DROP_T + 0.34)});
      tl.set("#k-armF", { opacity: 0, rotation: 0, scaleY: 1 }, ${f2(DROP_T + 0.34)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.95, 1.03, 1] }, duration: 0.3, ease: "none" }, ${f2(DROP_T + 0.05)});
      // loop (${LOOPK}): no props, no stain, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set(["#k-egg", "#k-pow", "#k-sh0", "#k-sh1", "#k-tuch"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set("#k-yolk", { opacity: 0, scale: 1, scaleX: 1 }, ${LOOPK});
      tl.set("#k-armF", { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set("#k-armR", { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       egg x 590-670 / y 1600-1700 (in his left hand), burst x 530-730 / y 1550-1728, cloth in his raised right hand over his forehead x ~800-940 / y ~1470-1560. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-egg { left: -110px; top: 120px; width: 80px; height: 100px; transform-origin: 50% 90%; }
    #k-pow { left: -170px; top: 70px; width: 200px; height: 178px; }
    #k-sh0 { left: -116px; top: 130px; width: 60px; height: 45px; }
    #k-sh1 { left: -86px; top: 172px; width: 60px; height: 45px; }
    #k-tuch { left: -45px; top: -33px; width: 90px; height: 66px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-egg" class="k-prop">${EGG()}</div>
      <div id="k-pow" class="k-prop">${BURST()}</div>
      <div id="k-sh0" class="k-prop">${SHELLH(false)}</div>
      <div id="k-sh1" class="k-prop">${SHELLH(true)}</div>
      <div id="k-tuch" class="k-prop">${TUCH}</div>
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
const PUNCH_T = c("c14");
const PUNCH_HIT = f2(PUNCH_T + 0.32);
const sfx = [
  [0.0, "hum", 0.16], [0.3, "boing", 0.12], [0.35, "zap", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "clank", 0.18], [c("c02") + 0.3, "beep", 0.1], [c("c02") + 0.5, "zap", 0.12], [c("c02") + 1.2, "beep", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.2], [c("c03"), "pop1", 0.18], [c("c03") + 0.4, "zap", 0.14], [c("c03") + 1.1, "hum", 0.12],
  [c("c04"), "rustle", 0.2], [c("c04") + 0.3, "slide", 0.16], [c("c04") + 0.55, "sparkle", 0.12],
  [c("c05") - 0.05, "whoosh1", 0.18], [c("c05"), "pop2", 0.16], [c("c05") + 0.25, "melt", 0.22], [c("c05") + 1.05, "drip", 0.2], [c("c05") + 1.5, "drip", 0.16],
  [c("c06"), "pop1", 0.18], [c("c06") + 0.3, "hmm", 0.14], [c("c06") + 0.45, "plopp", 0.12], [c("c06") + 0.6, "plopp", 0.1],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "clank", 0.14], [c("c07") + 0.45, "zap", 0.14], [c("c07") + 1.0, "rattle", 0.16],
  [c("c08"), "popcorn", 0.24], [c("c08") + 0.4, "popcorn", 0.18], [c("c08") + 1.25, "fall", 0.08],
  [c("c09") - 0.05, "whoosh1", 0.18], [c("c09"), "pop2", 0.16], [c("c09") + 0.45, "zap", 0.14], [EGG_T, "plopp", 0.16], [c("c09") + 1.3, "rattle", 0.14],
  [BURST_T - 0.02, "crack", 0.24], [BURST_T, "splat", 0.26], [BURST_T + 0.04, "thump", 0.12], [BURST_T + 0.4, "fall", 0.08],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "paper", 0.2], [c("c11") + 0.7, "pop2", 0.12], [c("c11") + 1.1, "stempel", 0.34], [c("c11") + 1.2, "sparkle", 0.12],
  [c("c12"), "rise", 0.2], [c("c12") + 0.45, "pop1", 0.16], [c("c12") + 0.7, "hum", 0.14], [c("c12") + 0.9, "ding", 0.12],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13") + 0.1, "ratchet", 0.2], [c("c13") + 0.7, "pop2", 0.16],
  [PUNCH_T - 0.05, "whoosh2", 0.2], [PUNCH_T + 0.28, "rise", 0.0], [PUNCH_HIT, "clang", 0.3], [PUNCH_HIT, "rumble", 0.3], [PUNCH_HIT + 0.02, "thump", 0.16], [PUNCH_T + 0.9, "sparkle", 0.12],
  [c("c15"), "pop2", 0.2], [c("c15") + 0.3, "blip", 0.08], [c("c15") + 0.42, "blip", 0.08], [c("c15") + 0.54, "blip", 0.08], [c("c15") + 0.7, "ding", 0.1],
  [WIPE_T + 0.2, "wipe", 0.2], [DROP_T + 0.1, "fall", 0.08], [LOOPK - 0.15, "whoosh2", 0.22], [LOOPK, "hum", 0.16], [LOOPK + 0.3, "boing", 0.1],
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
