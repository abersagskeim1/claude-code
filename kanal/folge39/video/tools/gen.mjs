// Generator for Folge 39 "Die Ersten im All waren Fliegen" (Staffel 4): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-38 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, numbers with a 16 px outline, plates appear as a whole and leave (>= 6 frames)
// before the next caption, Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop,
// every new scene is visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and
// every plate) is gone just before, no background detail behind the caption block.
// New in Folge 39 (all own flat drawings): five backgrounds (a starry night sky; a desert at dawn with mesas, dunes and cacti; deep space;
// space with the curve of the Earth; a lab wall with tiles); an own slim generic rocket (white with red fins and stripes, no markings, no
// emblems, no lettering) with a round window; cute comic fruit flies with big red eyes and mini space helmets (never hurt, nothing icky);
// a launch tower; researchers ONLY as silhouettes (clipboard, magnifying glass); the Earth with radiation waves; a DNA double helix next to a
// fly and a human silhouette; a small capsule with a window; a countdown with smoke clouds; a striped parachute; the landing in the sand.
// Klotz gag: a comic fly rises from behind him and lands on his head; at "Ab ins ALL!" his visible right hand puts a mini helmet on it;
// at "LEBEND!" it cheers; before the loop it flies off behind him out of the picture.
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
const SIL = "#34407A", SILD = "#283466", SILL = "#56649E";                                  // researcher silhouettes
const HULL = "#F4F6FB", HULLD = "#C9D0E2", HULLS = "#9AA4C2", FIN = "#E8423A", FIND = "#A82420";   // the rocket (no markings)
const WIN = "#7FD3FF", WIND = "#2E7AB8", METAL = "#B8C2D8", METALD = "#6E7A98";
const FLYB = "#E8B464", FLYBD = "#A8742E", FLYE = "#E8333A", FLYED = "#8A1418", WING = "#DDF3FF";   // cute fruit fly
const HELM = "#E8F7FF", SAND = "#F2C987", SANDD = "#D69E52", CACT = "#3FAF6A", CACTD = "#22804A";
const FLAME = "#FFB23F", FLAMEL = "#FFE98A", FLAMER = "#FF6A2A", SMOKE = "#E8ECF6", SMOKED = "#B4BCD4";
const EARTH = "#3A8CE8", EARTHD = "#1E5AAA", LAND = "#4FC36A", LANDD = "#2E8A4A";
const CHUTE1 = "#FF5A4E", CHUTE2 = "#FFF4E4", GREEN = "#3FD17A", PAPER = "#F6EEDC", PAPERD = "#D8CBAE";
const DNA1 = "#FF6FA8", DNA2 = "#5BC8FF", GLASS = "#E4F4FF";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.7], ["c02", 2.1], ["c03", 2.2], ["c04", 2.7], ["c05", 2.3], ["c06", 2.7], ["c07", 2.7], ["c08", 2.3], ["c09", 2.7],
  ["c10", 2.0], ["c11", 2.3], ["c12", 2.3], ["c13", 1.8], ["c14", 2.3], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, fliegen: C.c02, frucht: C.c03, wueste: C.c04, forscher: C.c05, strahlung: C.c06, gene: C.c07, rakete: C.c08, countdown: C.c09,
  start: C.c10, trennung: C.c11, schirm: C.c12, landung: C.c13, lebend: C.c14, frage: [C.c15[0], DUR],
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

// ================= own drawings (Folge 39) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const pt = (cx, cy, r, a) => `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`;
const HEARTP = "M50 84 C20 62 4 46 4 28 C4 12 16 2 30 2 C40 2 46 8 50 16 C54 8 60 2 70 2 C84 2 96 12 96 28 C96 46 80 62 50 84 Z";

// ---------- the rocket: own slim generic shape, white hull, red nose and fins, one round window; NO markings, emblems or letters ----------
// viewBox 240 x 820: nose tip y 20, nozzle bottom y 650, flame below (group <p>-fl, origin at the nozzle)
const ROCKET = (p, o = {}) => SV(240, 820, `<g id="${p}-fl">
    <path d="M78 648 Q120 830 162 648 Z" fill="${FLAMER}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M92 648 Q120 770 148 648 Z" fill="${FLAME}"/><path d="M104 648 Q120 712 136 648 Z" fill="${FLAMEL}"/></g>
  <path d="M60 470 L12 604 Q8 628 32 628 L62 600 Z M180 470 L228 604 Q232 628 208 628 L178 600 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M86 598 H154 L166 652 H74 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 200 Q60 112 120 20 Q180 112 180 200 V570 Q180 600 150 606 H90 Q60 600 60 570 Z" fill="${HULL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M152 128 Q170 168 170 204 V568 Q170 590 152 598 Z" fill="${HULLD}"/>
  <path d="M120 20 Q146 60 160 104 H80 Q94 60 120 20 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 396 H180 V428 H60 Z" fill="${FIN}" stroke="${K}" stroke-width="6"/>
  <path d="M112 520 H128 V640 H112 Z" fill="${FIND}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(120, 250, 50)}" fill="${METAL}" stroke="${K}" stroke-width="8"/>
  <path d="${circ(120, 250, 36)}" fill="${o.winFill || WIN}" stroke="${K}" stroke-width="6"/>
  ${o.win || `<path d="M98 236 Q106 222 122 220" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`}
  ${[300, 340, 470, 510].map((y) => `<path d="${circ(74, y, 4)} ${circ(166, y, 4)}" fill="${HULLS}"/>`).join("")}`);
// a "?" inside the window (hook, loop)
const WINQM = `<g transform="translate(104 222) scale(0.34)">${inner(QM())}</g>`;

// ---------- a cute comic fruit fly (front view): big red eyes with highlights, a smile, small waving arms, glassy wings; optional mini helmet ----------
// viewBox 200 x 200; arms <id>-aL / <id>-aR (shoulders 72 126 / 128 126), wings <id>-wg
const HELMSV = (handle = false) => `<path d="${circ(100, 68, 56)}" fill="${HELM}" opacity=".35"/>
  <path d="${circ(100, 68, 56)}" fill="none" stroke="${K}" stroke-width="10"/><path d="${circ(100, 68, 56)}" fill="none" stroke="#fff" stroke-width="4"/>
  <path d="M64 44 Q76 26 98 20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".95"/>
  ${handle ? `<g id="k-hmh"><path d="M150 92 H214" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M150 92 H214" stroke="${METAL}" stroke-width="7" stroke-linecap="round"/></g>` : ""}
  <path d="${rr(54, 110, 92, 18, 9)}" fill="${METAL}" stroke="${K}" stroke-width="6"/><path d="${circ(100, 119, 4)}" fill="${RED}"/>`;
const FLY = (id, o = {}) => SV(200, 200, `<g id="${id}-wg"><path d="${ell(46, 112, 42, 26)}" transform="rotate(-28 46 112)" fill="${WING}" stroke="${K}" stroke-width="6" opacity=".95"/>
    <path d="${ell(154, 112, 42, 26)}" transform="rotate(28 154 112)" fill="${WING}" stroke="${K}" stroke-width="6" opacity=".95"/>
    <path d="M28 104 Q46 98 64 108 M136 108 Q154 98 172 104" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M84 176 L74 194 M116 176 L126 194" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="${ell(100, 142, 34, 42)}" fill="${FLYB}" stroke="${K}" stroke-width="6"/>
  <path d="M70 136 Q100 148 130 136 M74 158 Q100 168 126 158" fill="none" stroke="${FLYBD}" stroke-width="7" stroke-linecap="round"/>
  <g id="${id}-aL">${outl("M72 126 Q52 118 40 96", FLYB, 9, 10)}<path d="${circ(40, 94, 9)}" fill="${FLYB}" stroke="${K}" stroke-width="5"/></g>
  <g id="${id}-aR">${outl("M128 126 Q148 118 160 96", FLYB, 9, 10)}<path d="${circ(160, 94, 9)}" fill="${FLYB}" stroke="${K}" stroke-width="5"/></g>
  <path d="M90 36 Q86 24 80 18 M110 36 Q114 24 120 18" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="${circ(80, 18, 5)} ${circ(120, 18, 5)}" fill="${FLYBD}" stroke="${K}" stroke-width="3"/>
  <path d="${circ(100, 72, 40)}" fill="${FLYB}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(80, 68, 19, 23)} ${ell(120, 68, 19, 23)}" fill="${FLYE}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(74, 59, 7)} ${circ(114, 59, 7)}" fill="#fff"/><path d="${circ(86, 77, 3)} ${circ(126, 77, 3)}" fill="#fff" opacity=".85"/>
  <path d="M88 94 Q100 104 112 94" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <path d="${ell(64, 90, 7, 4)} ${ell(136, 90, 7, 4)}" fill="#FF8A9A" opacity=".7"/>
  ${o.helmet !== false ? HELMSV() : ""}`);
const flyIdle = (id, t0, d, k = 0) => `      gsap.set(["#${id}-aL"], { svgOrigin: "72 126" }); gsap.set(["#${id}-aR"], { svgOrigin: "128 126" }); gsap.set("#${id}-wg", { svgOrigin: "100 110" });
${loopKF(`#${id}-wg`, "{ scaleX: [1, 0.82, 1], scaleY: [1, 1.06, 1] }", t0, d, 0.12 + k * 0.01)}`;
const flyWave = (id, side, t0, d, per = 0.4) => loopKF(`#${id}-a${side}`, `{ rotation: [0, ${side === "R" ? 26 : -26}, 0, ${side === "R" ? 14 : -14}, 0] }`, t0, d, per);
const flyCheer = (id, t0, d, per = 0.3) => `      tl.to("#${id}-aL", { rotation: 40, duration: 0.15, ease: "power2.out" }, ${t0}); tl.to("#${id}-aR", { rotation: -40, duration: 0.15, ease: "power2.out" }, ${t0});
${loopKF(`#${id}-aL`, "{ rotation: [40, 58, 40] }", f2(t0 + 0.15), f2(d - 0.15), per)}
${loopKF(`#${id}-aR`, "{ rotation: [-40, -58, -40] }", f2(t0 + 0.15), f2(d - 0.15), per)}`;

// ---------- researchers: ONLY silhouettes (lab coat, no face) ----------
// viewBox 220 x 560; o.hand: extra drawing at the hand; arm <p>-arm (shoulder 150 170)
const RESEARCHER = (p, o = {}) => SV(220, 560, `<path d="M70 470 L66 550 H98 L104 470 Z M120 470 L126 550 H158 L152 470 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M56 156 Q110 130 164 156 L192 476 H28 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M110 150 V470 M84 150 L110 210 L136 150" fill="none" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 280 H92 M128 300 H160" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M96 118 H124 V150 H96 Z" fill="${SILD}"/>
  <path d="${circ(110, 76, 46)}" fill="${SIL}" stroke="${K}" stroke-width="7"/>
  <path d="M66 70 Q72 26 112 26 Q150 26 156 66 Q132 52 110 54 Q86 56 66 70 Z" fill="${SILD}"/>
  ${o.glasses ? `<path d="M76 78 H144" stroke="${SILL}" stroke-width="5"/><path d="${circ(92, 80, 13)} ${circ(128, 80, 13)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>` : ""}
  <g id="${p}-arm">${outl(o.armPath || "M150 170 Q176 240 160 300", SIL, 30, 12)}${o.hand || ""}</g>
  ${o.arm2 || outl("M70 170 Q44 260 58 340", SIL, 30, 12)}`);
const CLIPBOARD = (x, y) => `<g transform="translate(${x} ${y})"><path d="${rr(-46, -60, 92, 124, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="${rr(-36, -46, 72, 100, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(-18, -68, 36, 18, 5)}" fill="${METAL}" stroke="${K}" stroke-width="5"/><path d="M-24 -24 H24 M-24 -4 H18 M-24 16 H24 M-24 36 H10" stroke="${PAPERD}" stroke-width="6" stroke-linecap="round"/></g>`;
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18";
const LENSAT = (x, y, r, insideSvg = "", id = "") => `<g${id ? ` id="${id}"` : ""} transform="translate(${x} ${y})"><path d="M${f1(r * 0.7)} ${f1(r * 0.7)} L${f1(r * 1.6)} ${f1(r * 1.6)}" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M${f1(r * 0.7)} ${f1(r * 0.7)} L${f1(r * 1.6)} ${f1(r * 1.6)}" stroke="${WOOD}" stroke-width="18" stroke-linecap="round"/>
  <path d="${circ(0, 0, r)}" fill="${GLASS}" stroke="${K}" stroke-width="10"/>${insideSvg}<path d="${circ(0, 0, r)}" fill="none" stroke="${METAL}" stroke-width="5"/><path d="M${f1(-r * 0.6)} ${f1(-r * 0.2)} Q${f1(-r * 0.5)} ${f1(-r * 0.6)} ${f1(-r * 0.1)} ${f1(-r * 0.66)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
const miniFly = (x, y, s) => `<g transform="translate(${f1(x - 100 * s)} ${f1(y - 100 * s)}) scale(${s})">${inner(FLY("", { helmet: false })).replace(/ id="-[a-zA-Z]+"/g, "")}</g>`;

// ---------- clouds of smoke / sand: overlapping circles with one merged outline ----------
const CLOUD = (w, h, cs, fill = SMOKE, shade = SMOKED) => SV(w, h, `${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="14"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${fill}"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x + r * 0.25, y + r * 0.3, r * 0.55)}" fill="${shade}" opacity=".45"/>`).join("")}`);
const PUFF = (w, h, seed, fill, shade) => { const R = mulberry32(seed); const n = 6; const cs = Array.from({ length: n }, (_, i) => [f1(w * (0.18 + (0.64 * i) / (n - 1))), f1(h * (0.55 + (R() - 0.5) * 0.2)), f1(Math.min(w / 6.2, h * 0.36) * (0.8 + R() * 0.4))]);
  cs.push([f1(w * 0.38), f1(h * 0.36), f1(Math.min(w / 6, h * 0.3))], [f1(w * 0.62), f1(h * 0.34), f1(Math.min(w / 6.4, h * 0.3))]); return CLOUD(w, h, cs, fill, shade); };

// ---------- the launch tower (own lattice) ----------
const TOWER = (p) => SV(160, 760, `<path d="M24 20 V740 M136 20 V740" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M24 20 V740 M136 20 V740" stroke="#D2563C" stroke-width="9" stroke-linecap="round"/>
  ${Array.from({ length: 9 }, (_, i) => { const y = 40 + i * 78; return outl(`M24 ${y} L136 ${y + 78} M136 ${y} L24 ${y + 78}`, "#D2563C", 5, 8) + outl(`M24 ${y} H136`, "#D2563C", 6, 8); }).join("")}
  ${outl("M136 200 H176", METAL, 10, 10)}${outl("M136 430 H176", METAL, 10, 10)}
  <g id="${p}-lt"><path d="${circ(80, 14, 12)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${circ(80, 14, 24)}" fill="${RED}" opacity=".25"/></g>`);
const PADBASE = () => SV(420, 44, `<path d="${rr(4, 4, 412, 36, 10)}" fill="${METALD}" stroke="${K}" stroke-width="7"/><path d="M30 22 H390" stroke="${METAL}" stroke-width="6" stroke-dasharray="26 18"/>`);
const CACTUS = (h = 360) => SV(200, h, `<path d="M84 ${h - 6} V60 Q84 20 100 20 Q116 20 116 60 V${h - 6} Z" fill="${CACT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M84 ${f1(h * 0.55)} H52 Q36 ${f1(h * 0.55)} 36 ${f1(h * 0.45)} V${f1(h * 0.3)} Q36 ${f1(h * 0.22)} 48 ${f1(h * 0.22)} Q60 ${f1(h * 0.22)} 60 ${f1(h * 0.3)} V${f1(h * 0.45)} H84 Z" fill="${CACT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M116 ${f1(h * 0.42)} H146 Q162 ${f1(h * 0.42)} 162 ${f1(h * 0.32)} V${f1(h * 0.16)} Q162 ${f1(h * 0.08)} 150 ${f1(h * 0.08)} Q138 ${f1(h * 0.08)} 138 ${f1(h * 0.16)} V${f1(h * 0.33)} H116 Z" fill="${CACT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M100 40 V${h - 20}" stroke="${CACTD}" stroke-width="6" stroke-linecap="round"/>`);

// ---------- the Earth (own generic globe) and radiation waves ----------
const GLOBE = (p) => SV(500, 500, `<defs><clipPath id="${p}-gc"><path d="${circ(250, 250, 236)}"/></clipPath></defs>
  <path d="${circ(250, 250, 240)}" fill="${EARTH}" stroke="${K}" stroke-width="10"/>
  <g clip-path="url(#${p}-gc)"><g id="${p}-ld">
    <path d="M60 150 Q120 90 190 120 Q230 140 210 190 Q180 230 200 270 Q170 320 120 290 Q80 260 90 210 Q40 200 60 150 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
    <path d="M290 80 Q360 60 400 110 Q430 160 380 180 Q340 190 330 230 Q300 250 280 210 Q260 160 290 80 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
    <path d="M300 300 Q360 280 400 320 Q420 380 370 420 Q320 440 300 400 Q280 350 300 300 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
    <path d="M-160 150 Q-100 90 -30 120 Q10 140 -10 190 Q-40 230 -20 270 Q-50 320 -100 290 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
  </g>
  <path d="M120 360 Q180 340 230 360 M260 140 Q300 124 340 136 M80 240 Q110 228 140 238" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".85"/>
  <path d="${circ(330, 330, 230)}" fill="${EARTHD}" opacity=".3"/></g>
  <path d="M110 120 Q150 70 210 56" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"/>`);
const RING = (r) => SV(2 * r + 40, 2 * r + 40, `<path d="${circ(r + 20, r + 20, r)}" fill="none" stroke="${K}" stroke-width="22" stroke-dasharray="70 46" stroke-linecap="round"/><path d="${circ(r + 20, r + 20, r)}" fill="none" stroke="${YEL}" stroke-width="10" stroke-dasharray="70 46" stroke-linecap="round"/>`);
const ZAP = () => SV(80, 120, `<path d="M48 4 L10 66 H38 L28 116 L72 46 H44 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);

// ---------- DNA double helix (two strands, rungs), a human silhouette ----------
const HELIX = (p) => { const n = 9, H = 700, W = 180; let s1 = "", s2 = "", rungs = "";
  for (let i = 0; i <= 64; i++) { const y = 20 + (i / 64) * H, a = (i / 64) * Math.PI * 2 * 2.25; const x1 = W / 2 + Math.sin(a) * 70, x2 = W / 2 - Math.sin(a) * 70; s1 += `${i ? "L" : "M"}${f1(x1)} ${f1(y)} `; s2 += `${i ? "L" : "M"}${f1(x2)} ${f1(y)} `; }
  for (let i = 0; i < n * 2; i++) { const y = 20 + ((i + 0.5) / (n * 2)) * H, a = ((i + 0.5) / (n * 2)) * Math.PI * 2 * 2.25, x1 = W / 2 + Math.sin(a) * 66, x2 = W / 2 - Math.sin(a) * 66;
    rungs += `<path id="${p}-r${i}" d="M${f1(x1)} ${f1(y)} L${f1(x2)} ${f1(y)}" stroke="${i % 2 ? YEL : GREEN}" stroke-width="12" stroke-linecap="round"/>`; }
  return SV(W, H + 40, `<g id="${p}-rg"><g stroke="${K}" stroke-width="20" stroke-linecap="round">${rungs.replace(/ id="[^"]+"/g, "").replace(/stroke="[^"]+" stroke-width="12"/g, "")}</g>${rungs}</g>${outl(s1, DNA1, 16, 12)}${outl(s2, DNA2, 16, 12)}`); };
const HUMAN = () => SV(230, 660, `<path d="M70 420 L64 640 H104 L114 420 Z M126 420 L130 640 H170 L160 420 Z" fill="${SILD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M50 200 Q115 168 180 200 L176 440 H54 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${outl("M58 210 Q30 300 40 400", SIL, 34, 12)}${outl("M172 210 Q200 300 190 400", SIL, 34, 12)}
  <path d="M100 150 H130 V190 H100 Z" fill="${SILD}"/><path d="${circ(115, 100, 58)}" fill="${SIL}" stroke="${K}" stroke-width="8"/>`);
const SIMEQ = () => SV(110, 80, `${outl("M12 28 Q34 12 55 28 Q76 44 98 28", YEL, 12, 12)}${outl("M12 56 Q34 40 55 56 Q76 72 98 56", YEL, 12, 12)}`);

// ---------- the capsule (small round canister with a window, red lid with a ring for the parachute lines) ----------
// viewBox 200 x 240; lid <p>-lid (hinge at 50 44)
const CAPSULE = (p, o = {}) => SV(200, 240, `<path d="M40 70 Q40 46 66 44 H134 Q160 46 160 70 V196 Q160 222 134 222 H66 Q40 222 40 196 Z" fill="${METAL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M138 56 Q150 62 150 76 V194 Q150 210 138 214 Z" fill="${METALD}" opacity=".45"/>
  <path d="M40 198 Q100 246 160 198 Z" fill="${METALD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${o.open ? `<path d="${ell(100, 50, 54, 12)}" fill="#1A2350" stroke="${K}" stroke-width="6"/>` : ""}
  <path d="${circ(100, 128, 40)}" fill="${METALD}" stroke="${K}" stroke-width="7"/><path d="${circ(100, 128, 30)}" fill="${WIN}" stroke="${K}" stroke-width="5"/>
  ${o.flies !== false ? `<g>${miniFly(86, 132, 0.2)}${miniFly(114, 126, 0.2)}</g>` : ""}
  <path d="M84 112 Q90 104 100 102" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  ${[70, 180].map((y) => `<path d="${circ(54, y, 4)} ${circ(146, y, 4)}" fill="${METALD}"/>`).join("")}
  <g id="${p}-lid"><path d="M46 48 Q100 -6 154 48 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M74 30 Q90 20 104 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="${circ(100, 14, 9)}" fill="none" stroke="${K}" stroke-width="9"/><path d="${circ(100, 14, 9)}" fill="none" stroke="${METAL}" stroke-width="4"/></g>`);

// ---------- the parachute (red and white gores, scalloped edge, lines down to the capsule ring) ----------
// viewBox 520 x 480: canopy y 20-280, lines end at 260 466 (= the capsule ring)
const CHUTE = (p) => { const xs = [20, 100, 180, 260, 340, 420, 500];
  let d = "M20 250 Q20 28 260 20 Q500 28 500 250"; for (let i = xs.length - 1; i > 0; i--) d += ` Q${(xs[i] + xs[i - 1]) / 2} 290 ${xs[i - 1]} 250`; d += " Z";
  const bands = xs.slice(0, -1).map((x, i) => `<path d="M${x} 300 L${x} 250 Q${x + (260 - x) * 0.1} 120 260 10 L${xs[i + 1]} 250 L${xs[i + 1]} 300 Z" fill="${i % 2 ? CHUTE2 : CHUTE1}"/>`).join("");
  return SV(520, 480, `${xs.map((x) => `<path d="M${x} 252 L260 466" stroke="${K}" stroke-width="7"/><path d="M${x} 252 L260 466" stroke="#fff" stroke-width="3"/>`).join("")}
  <defs><clipPath id="${p}-cc"><path d="${d}"/></clipPath></defs><g clip-path="url(#${p}-cc)">${bands}</g>
  <path d="${d}" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  ${xs.slice(1, -1).map((x) => `<path d="M260 22 Q${260 + (x - 260) * 0.75} 90 ${x} 252" fill="none" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="M120 120 Q170 54 250 40" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>`); };
const FLATCHUTE = () => SV(280, 120, `<path d="M10 100 Q40 30 100 50 Q140 10 190 46 Q250 30 270 100 Z" fill="${CHUTE1}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M70 100 Q90 60 110 54 M150 100 Q170 54 196 50" fill="none" stroke="${CHUTE2}" stroke-width="16" stroke-linecap="round"/><path d="M10 100 H270" stroke="${K}" stroke-width="7"/>`);
const BUBBLE = () => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <g transform="translate(116 26) scale(0.96)">${inner(QM())}</g>`);
const THINK = () => SV(220, 190, `<path d="${circ(40, 170, 12)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="${circ(66, 140, 18)}" fill="#fff" stroke="${K}" stroke-width="7"/>
  <path d="M70 70 Q60 20 110 18 Q150 4 176 36 Q214 44 206 84 Q214 124 172 128 Q150 150 116 132 Q78 140 72 108 Q44 96 70 70 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <g transform="translate(116 34) scale(0.64)">${inner(QM())}</g>`);
const JAR = () => SV(160, 200, `<path d="M30 40 H130 V180 Q130 196 114 196 H46 Q30 196 30 180 Z" fill="${GLASS}" fill-opacity=".55" stroke="${K}" stroke-width="7"/>
  <path d="${rr(22, 18, 116, 28, 8)}" fill="${METAL}" stroke="${K}" stroke-width="6"/><path d="M46 70 V160" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  ${miniFly(78, 110, 0.26)}${miniFly(106, 150, 0.22)}`);
const CRATE = () => SV(220, 150, `<path d="${rr(6, 6, 208, 138, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M14 52 H206 M14 98 H206" stroke="${WOODD}" stroke-width="6"/><path d="M20 14 L200 136" stroke="${WOODL}" stroke-width="8" opacity=".6"/>`);
const SPEED = (h) => SV(30, h, `<path d="M15 10 V${h - 10}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`);
const CONF = (col, k) => SV(40, 40, k % 2 ? `<path d="${rr(6, 12, 28, 16, 4)}" fill="${col}" stroke="${K}" stroke-width="4"/>` : `<path d="${circ(20, 20, 12)}" fill="${col}" stroke="${K}" stroke-width="4"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the rocket in the starry sky, a small "?" in its window, a moon =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-mo`, cls, 760, 800, 150, 150, SV(150, 150, `<path d="M108 14 Q40 20 30 80 Q30 136 100 140 Q60 120 58 78 Q58 34 108 14 Z" fill="${CREAM}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`), "50% 50%")}
${box(`${p}-rk`, cls, 335, 800, 190, 650, ROCKET(p, { win: WINQM }), "50% 45%")}
${SPARKS(p, [[190, 880], [830, 1060], [180, 1320], [690, 1290]], 52).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-rk", { rotation: 6, x: 0, y: 0 }); gsap.set("#${p}-fl", { svgOrigin: "120 650", scaleY: 1, scaleX: 1 }); gsap.set("#${p}-mo", { rotation: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-rk`, "{ y: [0, -14, 0, -6, 0], rotation: [6, 4.5, 6, 7.5, 6] }", 0, d, 1.25)}
${loopKF(`#${p}-fl`, "{ scaleY: [1, 1.22, 0.9, 1.12, 1], scaleX: [1, 0.92, 1.05, 0.95, 1] }", 0, d, 0.42)}
${loopKF(`#${p}-mo`, "{ rotation: [0, -5, 0, 5, 0] }", 0, d, 2.5)}
${twinkle(p, 4, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Rakete im Sternenhimmel, Fragezeichen im Fenster, Mond", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= FLIEGEN: a big round rocket window, three fruit flies with helmets wave out of it (c02) =================
{
  const p = "fliegen";
  const [s, d] = S(p);
  const hull = SV(800, 760, `<path d="${rr(6, 6, 788, 748, 60)}" fill="${HULL}" stroke="${K}" stroke-width="9"/><path d="M640 14 Q780 20 786 120 V640 Q780 740 640 746 Z" fill="${HULLD}" opacity=".6"/>
    <path d="M6 640 H794 V690 H6 Z" fill="${FIN}" stroke="${K}" stroke-width="7"/>
    ${[[60, 80], [740, 80], [60, 580], [740, 580]].map(([x, y]) => `<path d="${circ(x, y, 10)}" fill="${HULLS}" stroke="${K}" stroke-width="3"/>`).join("")}
    <path d="${circ(400, 330, 300)}" fill="${METAL}" stroke="${K}" stroke-width="10"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="${circ(400 + 272 * Math.cos((i * Math.PI) / 6), 330 + 272 * Math.sin((i * Math.PI) / 6), 9)}" fill="${METALD}"/>`).join("")}
    <path d="${circ(400, 330, 246)}" fill="#1A2560" stroke="${K}" stroke-width="9"/><path d="${circ(470, 400, 200)}" fill="#22306E"/>`);
  const glare = SV(560, 560, `<path d="M90 230 Q120 120 230 84" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".5"/><path d="M110 300 Q112 280 118 262" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".45"/>`);
  const F = [[315, 800, 200], [440, 760, 220], [585, 800, 200]];
  scenes.push(scene(p, "Grosses Raketenfenster, drei Comic-Fruchtfliegen mit Mini-Helmen winken heraus", s, d, "",
    `${box("fliegen-hl", "fliegen-stk", 140, 600, 800, 760, hull)}
${F.map(([l, t, w], i) => box(`fliegen-f${i}`, "fliegen-stk", l, t + 60, w, w, FLY(`fliegen-f${i}`), "50% 100%")).join("\n")}
${box("fliegen-gl", "fliegen-stk", 260, 650, 560, 560, glare)}`,
    `${pop("#fliegen-hl", 0, 0.94, 0.22)}
${F.map((_, i) => `      tl.fromTo("#fliegen-f${i}", { y: 70, scale: 0.8 }, { y: 0, scale: 1, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, ${f2(0.05 + i * 0.12)});
${flyIdle(`fliegen-f${i}`, 0, d, i)}
${flyWave(`fliegen-f${i}`, i === 0 ? "L" : "R", f2(0.4 + i * 0.1), f2(d - 0.5 - i * 0.1), 0.42 + i * 0.05)}
${loopKF(`#fliegen-f${i}`, "{ y: [0, -12, 0] }", f2(0.4 + i * 0.12), f2(d - 0.5 - i * 0.12), 0.6 + i * 0.07)}`).join("\n")}`,
    ));
}

// ================= FRUCHT: one fly in close-up with its helmet, a name plate "Drosophila" (c03) =================
{
  const p = "frucht";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fruchtfliege in Grossaufnahme mit Helm, Namensschild Drosophila", s, d, "",
    `${box("frucht-fy", "frucht-stk", 330, 650, 460, 460, FLY("frucht-fy"), "50% 100%")}
${plate("frucht-nm", 260, 1140, 560, 140, "Drosophila", 84)}
${SPARKS(p, [[220, 760], [880, 820], [900, 1200]], 52)}`,
    `${pop("#frucht-fy", 0, 0.85, 0.28, -6, 30)}
${flyIdle("frucht-fy", 0, d)}
${flyWave("frucht-fy", "R", 0.35, f2(d - 0.45), 0.45)}
${loopKF("#frucht-fy", "{ y: [0, -14, 0], rotation: [0, 2, 0] }", 0.35, f2(d - 0.45), 0.9)}
${popWhole("#frucht-nm", 0.3, -4, 0)}
${loopKF("#frucht-nm", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.6, f2(d - 1.1), 0.8)}
${plateOut("#frucht-nm", d)}
      tl.fromTo(["#frucht-s0", "#frucht-s1", "#frucht-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= WUESTE: desert in New Mexico, a launch tower, the rocket on its pad, cacti (c04) =================
{
  const p = "wueste";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wueste mit Kakteen, Startturm und Rakete auf der Rampe", s, d, "",
    `${box("wueste-tw", "wueste-stk", 400, 650, 160, 720, TOWER(p))}
${box("wueste-rk", "wueste-stk", 540, 680, 180, 615, ROCKET(p), "50% 100%")}
${box("wueste-pb", "wueste-stk", 360, 1366, 420, 44, PADBASE())}
${box("wueste-c0", "wueste-stk", 110, 1010, 220, 400, CACTUS(400), "50% 100%")}
${box("wueste-c1", "wueste-stk", 800, 1120, 150, 250, CACTUS(330), "50% 100%")}`,
    `${pop("#wueste-tw", 0, 0.92, 0.24, 0, 20)}
${pop("#wueste-rk", 0, 0.9, 0.26, 0, 30)}
${pop("#wueste-pb", 0, 0.9, 0.2)}
${pop("#wueste-c0", 0, 0.8, 0.26, -6)}
${pop("#wueste-c1", 0.1, 0.8, 0.26, 6)}
      gsap.set("#wueste-fl", { opacity: 0 }); gsap.set("#wueste-lt", { svgOrigin: "80 14" });
${loopKF("#wueste-lt", "{ opacity: [1, 0.2, 1], scale: [1, 0.8, 1] }", 0, d, 0.6)}
${loopKF("#wueste-c0", "{ rotation: [0, 2.5, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.2)}
${loopKF("#wueste-c1", "{ rotation: [0, -3, 0, 2.5, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#wueste-rk", "{ y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= FORSCHER: two researcher silhouettes (clipboard, magnifying glass) over a jar with flies, a thought bubble "?" (c05) =================
{
  const p = "forscher";
  const [s, d] = S(p);
  const r1 = RESEARCHER("forscher-a", { armPath: "M150 170 Q186 220 170 262", hand: CLIPBOARD(150, 270) });
  const r2 = RESEARCHER("forscher-b", { glasses: true, armPath: "M70 170 Q40 220 20 240", hand: LENSAT(-70, 150, 56, miniFly(0, 4, 0.4), "forscher-ln"), arm2: outl("M150 170 Q176 260 160 340", SIL, 30, 12) });
  scenes.push(scene(p, "Zwei Forscher-Silhouetten mit Klemmbrett und Lupe, Glas mit Fliegen auf Kiste, Denkblase mit Fragezeichen", s, d, "",
    `${box("forscher-r1", "forscher-stk", 120, 800, 230, 585, r1, "50% 100%")}
${box("forscher-r2", "forscher-stk", 690, 790, 230, 585, r2, "50% 100%")}
${box("forscher-cr", "forscher-stk", 380, 1250, 220, 150, CRATE())}
${box("forscher-jr", "forscher-stk", 410, 1060, 160, 200, JAR(), "50% 100%")}
${box("forscher-th", "forscher-stk", 400, 680, 220, 190, THINK(), "10% 100%")}`,
    `${pop("#forscher-r1", 0, 0.9, 0.25, 0, 24)}
${pop("#forscher-r2", 0.06, 0.9, 0.25, 0, 24)}
${pop("#forscher-cr", 0, 0.9, 0.2)}
${pop("#forscher-jr", 0.1, 0.7, 0.25, -8, 20)}
      tl.fromTo("#forscher-th", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.5);
${loopKF("#forscher-th", "{ y: [0, -10, 0], rotation: [0, 3, 0] }", 0.8, f2(d - 0.9), 0.9)}
      gsap.set("#forscher-a-arm", { svgOrigin: "150 170" }); gsap.set("#forscher-b-arm", { svgOrigin: "70 170" });
${loopKF("#forscher-a-arm", "{ rotation: [0, -5, 0, 3, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#forscher-b-arm", "{ rotation: [0, 6, 0, -4, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#forscher-jr", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.5)}`));
}

// ================= STRAHLUNG: the Earth, radiation waves pulse out around it, little zaps (c06) =================
{
  const p = "strahlung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Erde mit pulsierenden Strahlenwellen und kleinen Blitzen", s, d, "",
    `${[0, 1, 2].map((i) => box(`strahlung-w${i}`, "strahlung-stk", 270, 810, 540, 540, RING(250))).join("\n")}
${box("strahlung-gl", "strahlung-stk", 290, 830, 500, 500, GLOBE(p))}
${[[160, 860, -14], [860, 900, 12], [190, 1240, 10], [830, 1250, -10]].map(([x, y, r], i) => box(`strahlung-z${i}`, "strahlung-stk", x - 40, y - 60, 80, 120, ZAP())).join("\n")}`,
    `${pop("#strahlung-gl", 0, 0.85, 0.28)}
${loopKF("#strahlung-ld", "{ x: [0, 60] }", 0, d, d)}
${[0, 1, 2].map((i) => `      tl.fromTo("#strahlung-w${i}", { scale: 0.93, opacity: 0 }, { keyframes: { scale: [0.93, 1.05, 1.17], opacity: [0, 1, 0] }, duration: 1.2, ease: "none", repeat: ${Math.floor((d - 0.1 - i * 0.4) / 1.2) - 1}, immediateRender: true }, ${f2(0.1 + i * 0.4)});`).join("\n")}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#strahlung-z${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.4 + i * 0.18)});
${loopKF(`#strahlung-z${i}`, `{ rotation: [${[-14, 12, 10, -10][i]}, ${[-4, 2, 0, 0][i]}, ${[-14, 12, 10, -10][i]}], scale: [1, 1.12, 1] }`, f2(0.6 + i * 0.18), f2(d - 0.7 - i * 0.18), 0.5)}`).join("\n")}`));
}

// ================= GENE: a fly, a DNA double helix, a human silhouette; wavy "similar" signs between them (c07) =================
{
  const p = "gene";
  const [s, d] = S(p);
  scenes.push(scene(p, "DNA-Doppelhelix zwischen Fruchtfliege und Menschen-Silhouette, Aehnlich-Zeichen", s, d, "",
    `${box("gene-hx", "gene-stk", 458, 730, 165, 678, HELIX(p), "50% 50%")}
${box("gene-fy", "gene-stk", 120, 880, 260, 260, FLY("gene-fy"), "50% 100%")}
${box("gene-hm", "gene-stk", 705, 740, 209, 600, HUMAN(), "50% 100%")}
${box("gene-e0", "gene-stk", 330, 1180, 110, 80, SIMEQ())}
${box("gene-e1", "gene-stk", 620, 1180, 110, 80, SIMEQ())}`,
    `${pop("#gene-hx", 0, 0.85, 0.28, 0, 30)}
${pop("#gene-fy", 0.05, 0.8, 0.25, -8, 20)}
${pop("#gene-hm", 0.1, 0.9, 0.25, 0, 24)}
${flyIdle("gene-fy", 0, d)}
${flyWave("gene-fy", "R", 0.4, f2(d - 0.5), 0.45)}
${loopKF("#gene-hx", "{ scaleX: [1, 0.86, 1, 0.86, 1] }", 0, d, 1.3)}
${Array.from({ length: 18 }, (_, i) => loopKF(`#gene-r${i}`, "{ opacity: [1, 0.55, 1] }", f2(0.05 * i), f2(d - 0.05 * i - 0.05), 0.9)).join("\n")}
${loopKF("#gene-hm", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.4, f2(d - 0.5), 1.1)}
${[0, 1].map((i) => `      tl.fromTo("#gene-e${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.7 + i * 0.25)});
${loopKF(`#gene-e${i}`, "{ y: [0, -8, 0] }", f2(0.95 + i * 0.25), f2(d - 1.05 - i * 0.25), 0.6)}`).join("\n")}`));
}

// ================= RAKETE: a researcher (silhouette) on a platform puts the capsule into the open hatch of the rocket (c08) =================
{
  const p = "rakete";
  const [s, d] = S(p);
  const r = RESEARCHER("rakete-r", { armPath: "M150 170 Q200 210 236 200", arm2: outl("M70 170 Q130 230 220 230", SIL, 30, 12) });
  const hatch = SV(110, 150, `<path d="${rr(6, 6, 98, 138, 14)}" fill="#1A2350" stroke="${K}" stroke-width="7"/>`);
  const door = SV(110, 150, `<path d="${rr(6, 6, 98, 138, 14)}" fill="${HULL}" stroke="${K}" stroke-width="7"/><path d="M22 74 H44" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Forscher-Silhouette setzt die Kapsel in die offene Luke der Rakete ein", s, d, "",
    `${box("rakete-rk", "rakete-stk", 505, 650, 216, 738, ROCKET(p))}
${box("rakete-ht", "rakete-stk", 555, 930, 110, 150, hatch)}
${box("rakete-cp", "rakete-stk", 400, 960, 110, 132, CAPSULE(p), "50% 50%")}
${box("rakete-dr", "rakete-stk", 555, 930, 110, 150, door, "0% 50%")}
${box("rakete-r", "rakete-stk", 150, 830, 230, 585, r, "50% 100%")}`,
    `${pop("#rakete-rk", 0, 0.92, 0.24, 0, 20)}
${pop("#rakete-r", 0, 0.9, 0.25, 0, 24)}
      gsap.set("#rakete-fl", { opacity: 0 }); gsap.set("#rakete-dr", { scaleX: 1, opacity: 0 });
      // the capsule is in his hands from the cut on, he pushes it into the hatch; the door swings shut
      tl.fromTo("#rakete-cp", { x: -60, y: 10, rotation: -6 }, { x: 160, y: -20, rotation: 0, duration: 0.9, ease: "power2.inOut", immediateRender: true }, 0.25);
      tl.to("#rakete-cp", { scale: 0.7, opacity: 0, duration: 0.2, ease: "power2.in" }, 1.1);
      tl.fromTo("#rakete-dr", { opacity: 1, scaleX: -0.3 }, { opacity: 1, scaleX: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, 1.3);
      gsap.set("#rakete-r-arm", { svgOrigin: "150 170" });
      tl.fromTo("#rakete-r", { x: -60 }, { x: 100, duration: 0.9, ease: "power2.inOut", immediateRender: true }, 0.25);
${loopKF("#rakete-r", "{ rotation: [0, -2, 0] }", 1.2, f2(d - 1.3), 0.5)}
${loopKF("#rakete-rk", "{ y: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= COUNTDOWN: the rocket on the pad, smoke clouds grow at the base, it trembles more and more (c09) =================
{
  const p = "countdown";
  const [s, d] = S(p);
  scenes.push(scene(p, "Countdown: Rakete auf der Rampe, Rauchwolken quellen an der Basis, Rakete zittert", s, d, "",
    `${box("countdown-tw", "countdown-stk", 290, 640, 140, 664, TOWER(p))}
${box("countdown-rk", "countdown-stk", 430, 600, 200, 683, ROCKET(p), "50% 100%")}
${box("countdown-pb", "countdown-stk", 300, 1250, 380, 40, PADBASE())}
${box("countdown-k0", "countdown-stk", 110, 1180, 280, 200, PUFF(280, 200, 7), "80% 80%")}
${box("countdown-k1", "countdown-stk", 380, 1250, 250, 170, PUFF(250, 170, 9), "50% 80%")}
${box("countdown-k2", "countdown-stk", 640, 1170, 270, 190, PUFF(270, 190, 11), "20% 80%")}`,
    `${pop("#countdown-rk", 0, 0.92, 0.22)}
${pop("#countdown-tw", 0, 0.92, 0.22)}
${pop("#countdown-pb", 0, 0.92, 0.2)}
      gsap.set("#countdown-fl", { svgOrigin: "120 650", scaleY: 0.2, scaleX: 0.5, opacity: 0 }); gsap.set("#countdown-lt", { svgOrigin: "80 14" });
${loopKF("#countdown-lt", "{ opacity: [1, 0.2, 1] }", 0, d, 0.5)}
${[0, 1, 2].map((i) => `      tl.fromTo("#countdown-k${i}", { scale: 0.55, opacity: 1 }, { scale: 1, duration: ${f2(d - 0.3)}, ease: "power1.out", immediateRender: true }, 0);
${loopKF(`#countdown-k${i}`, "{ y: [0, -8, 0], rotation: [0, 2, 0] }", 0.1, f2(d - 0.2), 0.5 + i * 0.08)}`).join("\n")}
      // trembling that grows with every number (3, 2, 1)
${[0, 1, 2].map((k) => loopKF("#countdown-rk", `{ x: [0, ${2 + k * 2}, 0, ${-2 - k * 2}, 0] }`, f2(0.0 + k * 0.6), k < 2 ? 0.6 : f2(d - 1.3), 0.12)).join("\n")}
      tl.to("#countdown-fl", { opacity: 1, scaleY: 0.7, scaleX: 0.9, duration: 0.3, ease: "power2.out" }, 1.3);
${loopKF("#countdown-fl", "{ scaleY: [0.7, 0.95, 0.75, 0.9, 0.7] }", 1.6, f2(d - 1.7), 0.3)}`));
}

// ================= START: the rocket lifts off and rises into space, speed lines rush down, the Earth curves below (c10) =================
{
  const p = "start";
  const [s, d] = S(p);
  const SL = [[150, 680, 300], [260, 980, 220], [780, 680, 260], [880, 900, 240], [690, 940, 180]];
  scenes.push(scene(p, "Rakete steigt ins All, Flamme, Geschwindigkeitslinien, Erdkruemmung unten", s, d, "",
    `${SL.map(([x, y, h], i) => box(`start-l${i}`, "start-sl", x, y, 30, h, SPEED(h))).join("\n")}
${box("start-rk", "start-stk", 430, 560, 200, 683, ROCKET(p), "50% 50%")}`,
    `      gsap.set("#start-fl", { svgOrigin: "120 650" });
      tl.fromTo("#start-rk", { y: 160 }, { y: 0, duration: ${f2(d - 0.2)}, ease: "power1.inOut", immediateRender: true }, 0);
${loopKF("#start-fl", "{ scaleY: [1.15, 1.4, 1.05, 1.3, 1.15], scaleX: [1, 0.9, 1.05, 0.92, 1] }", 0, d, 0.24)}
${loopKF("#start-rk", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0, d, 0.3)}
${SL.map(([x, y, h], i) => `      tl.fromTo("#start-l${i}", { y: -120, opacity: 0 }, { keyframes: { y: [-120, 40, 200], opacity: [0, 1, 0] }, duration: ${f2(0.5 + (i % 3) * 0.08)}, ease: "none", repeat: ${Math.floor((d - 0.2) / (0.5 + (i % 3) * 0.08)) - 1}, immediateRender: true }, ${f2(i * 0.07)});`).join("\n")}`));
}

// ================= TRENNUNG: high up, the capsule separates from the rocket: a puff, the capsule drifts up and away (c11) =================
{
  const p = "trennung";
  const [s, d] = S(p);
  const body = SV(240, 640, `<path d="M60 470 L12 604 Q8 628 32 628 L62 600 Z M180 470 L228 604 Q232 628 208 628 L178 600 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M86 598 H154 L166 638 H74 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 180 H180 V570 Q180 600 150 606 H90 Q60 600 60 570 Z" fill="${HULL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M152 186 H170 V568 Q170 590 152 598 Z" fill="${HULLD}"/><path d="M60 396 H180 V428 H60 Z" fill="${FIN}" stroke="${K}" stroke-width="6"/>
    <path d="M112 520 H128 V630 H112 Z" fill="${FIND}" stroke="${K}" stroke-width="5"/><path d="M56 170 H184 V194 H56 Z" fill="${METALD}" stroke="${K}" stroke-width="6"/>
    ${[300, 340, 470, 510].map((y) => `<path d="${circ(74, y, 4)} ${circ(166, y, 4)}" fill="${HULLS}"/>`).join("")}`);
  scenes.push(scene(p, "Kapsel trennt sich oben von der Rakete, kleine Wolke, Kapsel schwebt davon", s, d, "",
    `${box("trennung-bd", "trennung-stk", 300, 760, 200, 533, body, "50% 30%")}
${box("trennung-pf", "trennung-stk", 220, 860, 120, 70, PUFF(120, 70, 21), "100% 50%")}
${box("trennung-pg", "trennung-stk", 460, 860, 120, 70, PUFF(120, 70, 23), "0% 50%")}
${box("trennung-cp", "trennung-stk", 335, 760 - 150, 130, 156, CAPSULE(p), "50% 50%")}
${SPARKS(p, [[200, 720], [880, 1000], [620, 1300]], 50)}`,
    `      gsap.set(["#trennung-pf", "#trennung-pg"], { opacity: 0, scale: 0.3 });
      tl.fromTo("#trennung-cp", { y: 156 }, { y: 150, duration: 0.4, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#trennung-bd", { y: 0, rotation: 0 }, { y: 6, duration: 0.4, ease: "none", immediateRender: true }, 0);
      // (0.45) the clamp opens: a small puff, the capsule goes up and to the right, the rocket body falls back down-left
      tl.to(["#trennung-pf", "#trennung-pg"], { keyframes: { opacity: [0, 1, 1, 0], scale: [0.3, 1, 1.15, 1.2] }, duration: 0.8, ease: "none" }, 0.45);
      tl.to("#trennung-pf", { x: -50, duration: 0.8, ease: "power2.out" }, 0.45); tl.to("#trennung-pg", { x: 50, duration: 0.8, ease: "power2.out" }, 0.45);
      tl.to("#trennung-cp", { x: 360, y: 60, rotation: 28, duration: ${f2(d - 0.65)}, ease: "power2.out" }, 0.45);
      tl.to("#trennung-bd", { x: -110, y: 110, rotation: -12, duration: ${f2(d - 0.65)}, ease: "power1.in" }, 0.45);
      tl.fromTo(["#trennung-s0", "#trennung-s1", "#trennung-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.5);
${twinkle(p, 3, 0.5, f2(d - 0.6))}`));
}

// ================= SCHIRM: the capsule (= "sie") hangs below a striped parachute and sways down over the desert (c12) =================
{
  const p = "schirm";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kapsel schwebt am rot-weissen Fallschirm ueber der Wueste", s, d, "",
    `      <div id="schirm-grp" style="${abs(250, 650, 520, 640)}transform-origin:260px 0px;">
  ${box("schirm-ch", "schirm-stk", 0, 0, 520, 480, CHUTE(p))}
  ${box("schirm-cp", "schirm-stk", 195, 452, 130, 156, CAPSULE(p), "50% 0%")}
      </div>`,
    `      tl.fromTo("#schirm-grp", { y: 0, scale: 0.97 }, { y: 90, scale: 1, duration: ${f2(d - 0.15)}, ease: "power1.out", immediateRender: true }, 0);
${loopKF("#schirm-grp", "{ rotation: [0, 4, 0, -4, 0] }", 0, f2(d - 0.15), 1.8)}
${loopKF("#schirm-ch", "{ scaleY: [1, 0.96, 1] }", 0, f2(d - 0.15), 0.7)}
${loopKF("#schirm-cp", "{ rotation: [0, -3, 0, 3, 0] }", 0.2, f2(d - 0.4), 0.9)}`));
}

// ================= LANDUNG: the capsule lands in the sand (puffs), the parachute lies flat, a researcher (silhouette) opens the lid (c13) =================
{
  const p = "landung";
  const [s, d] = S(p);
  const r = RESEARCHER("landung-r", { armPath: "M70 170 Q20 260 -70 330", arm2: outl("M150 170 Q170 250 150 320", SIL, 30, 12) });
  scenes.push(scene(p, "Kapsel landet im Sand, Sandwolken, Fallschirm liegt flach, Forscher-Silhouette oeffnet den Deckel", s, d, "",
    `${box("landung-fc", "landung-stk", 110, 1230, 280, 120, FLATCHUTE(), "100% 100%")}
${box("landung-cp", "landung-stk", 390, 1110, 170, 204, CAPSULE(p), "50% 100%")}
${box("landung-p0", "landung-stk", 250, 1250, 180, 120, PUFF(180, 120, 31, SAND, SANDD), "80% 80%")}
${box("landung-p1", "landung-stk", 520, 1260, 160, 110, PUFF(160, 110, 33, SAND, SANDD), "20% 80%")}
${box("landung-r", "landung-stk", 640, 790, 230, 585, r, "50% 100%")}`,
    `      tl.fromTo("#landung-cp", { y: -260, rotation: -6 }, { y: 0, rotation: 0, duration: 0.28, ease: "power2.in", immediateRender: true }, 0);
      tl.to("#landung-cp", { keyframes: { scaleY: [1, 0.86, 1.04, 1], scaleX: [1, 1.1, 0.98, 1] }, duration: 0.3, ease: "none" }, 0.28);
${[0, 1].map((i) => `      tl.fromTo("#landung-p${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 1, 1, 0.85], scale: [0.4, 1, 1.12, 1.18] }, duration: ${f2(d - 0.45)}, ease: "none", immediateRender: true }, 0.27);`).join("\n")}
      tl.fromTo("#landung-fc", { scaleY: 1.6, scaleX: 0.8 }, { scaleY: 1, scaleX: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.1);
${pop("#landung-r", 0, 0.92, 0.25, 0, 20)}
      gsap.set("#landung-r-arm", { svgOrigin: "70 170" }); gsap.set("#landung-lid", { svgOrigin: "46 48" });
      tl.fromTo("#landung-r", { x: 60 }, { x: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.3);
      tl.to("#landung-r-arm", { rotation: 18, duration: 0.3, ease: "power2.inOut" }, 0.8);
      tl.to("#landung-lid", { keyframes: { rotation: [0, -14, -10, -22] }, duration: ${f2(d - 1.3)}, ease: "none" }, 1.05);
${loopKF("#landung-r", "{ rotation: [0, -1.5, 0] }", 0.85, f2(d - 1.0), 0.6)}`));
}

// ================= LEBEND: the lid is open, the flies fly out cheering (helmets on), confetti, the researcher cheers (c14) =================
{
  const p = "lebend";
  const [s, d] = S(p);
  const F = [[130, 720], [360, 640], [580, 650], [790, 740]];
  const r = RESEARCHER("lebend-r", { armPath: "M150 170 Q190 110 196 40", arm2: outl("M70 170 Q30 110 24 40", SIL, 30, 12) });
  const CC = [[230, 980, YEL], [480, 900, RED], [700, 960, GREEN], [880, 1010, DNA2], [300, 1180, DNA1], [640, 1120, YEL], [160, 1080, DNA2], [820, 1200, RED]];
  scenes.push(scene(p, "Fliegen fliegen jubelnd aus der offenen Kapsel, Konfetti, Forscher-Silhouette jubelt", s, d, "",
    `${box("lebend-r", "lebend-stk", 110, 880, 200, 509, r, "50% 100%")}
${box("lebend-cp", "lebend-stk", 400, 1180, 170, 204, CAPSULE(p, { open: true, flies: false }), "50% 100%")}
${CC.map(([x, y, c], i) => box(`lebend-k${i}`, "lebend-stk", x - 20, y - 20, 40, 40, CONF(c, i))).join("\n")}
${F.map(([x, y], i) => box(`lebend-f${i}`, "lebend-stk", x, y, 160, 160, FLY(`lebend-f${i}`), "50% 50%")).join("\n")}`,
    `      gsap.set("#lebend-lid", { svgOrigin: "46 48", rotation: -110 });
${pop("#lebend-cp", 0, 0.92, 0.2)}
${pop("#lebend-r", 0, 0.9, 0.25, 0, 20)}
${loopKF("#lebend-r", "{ y: [0, -26, 0] }", 0.2, f2(d - 0.3), 0.45)}
${F.map(([x, y], i) => `      tl.fromTo("#lebend-f${i}", { x: ${405 - x}, y: ${1210 - y}, scale: 0.35, rotation: ${i < 2 ? -20 : 20} }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.42, ease: "power2.out", immediateRender: true }, ${f2(0.02 + i * 0.06)});
${flyIdle(`lebend-f${i}`, 0, d, i)}
${flyCheer(`lebend-f${i}`, f2(0.4 + i * 0.05), f2(d - 0.5 - i * 0.05), 0.28 + i * 0.03)}
${loopKF(`#lebend-f${i}`, "{ y: [0, -24, 0] }", f2(0.5 + i * 0.06), f2(d - 0.6 - i * 0.06), 0.42 + i * 0.04)}`).join("\n")}
${CC.map((_, i) => `      tl.fromTo("#lebend-k${i}", { opacity: 0, scale: 0.3, rotation: 0 }, { opacity: 1, scale: 1, rotation: ${i % 2 ? 160 : -160}, duration: 0.5, ease: "power2.out", immediateRender: true }, ${f2(0.15 + i * 0.05)});
${loopKF(`#lebend-k${i}`, `{ y: [0, 18, 0], rotation: [${i % 2 ? 160 : -160}, ${i % 2 ? 200 : -200}, ${i % 2 ? 160 : -160}] }`, f2(0.65 + i * 0.05), f2(d - 0.75 - i * 0.05), 0.7)}`).join("\n")}`));
}

// ================= FRAGE: the rocket with a "?" in its window, a comment bubble with "?"; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-mo`, `#${hp}-rk`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`, `#${hp}-s3`];
  const own = ["#frage-bb", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Rakete mit Fragezeichen im Fenster, Kommentar-Blase mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-rk", "frage-stk", 190, 740, 190, 650, ROCKET(p, { win: WINQM }), "50% 50%")}
${box("frage-bb", "frage-stk", 560, 750, 300, 240, BUBBLE(), "20% 100%")}
${SPARKS(p, [[500, 1150], [880, 1080]], 50)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2, #${hp}-s3", { scale: 1, rotation: 0 });
      gsap.set("#frage-fl", { svgOrigin: "120 650" });
${pop("#frage-rk", 0, 0.85, 0.25, -4, 20)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.35);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.6, f2(LOOP - 0.8), 1.0)}
${loopKF("#frage-rk", "{ rotation: [0, -3, 0, 3, 0], y: [0, -10, 0, -10, 0] }", 0.3, f2(LOOP - 0.5), 1.1)}
${loopKF("#frage-fl", "{ scaleY: [1, 1.2, 0.9, 1.1, 1] }", 0, f2(LOOP - 0.1), 0.4)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // only the comment bubble and the sparkles fade with the text in the last 3 frames; the rocket stays full, the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set("#frage-rk", { opacity: 0 }, ${LOOP}); // the rocket stays fully visible up to the loop frame (hard cut to the hook picture)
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
const NB = "\u00A0"; // a no-break space inside ONE word box (punctuation that belongs to the word)
const NN = "\u202F"; // a narrow no-break space between a number and its unit (one word box)
const HOOKW = ["#1947", "/", "Die", "ersten", "Tiere", "/", "im", "*ALL", "waren" + NB + "…"];
// "at": optional start offsets (s) of the words after the caption's first-word time (the countdown 3 ... 2 ... 1 ... comes beat by beat)
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["*{170}FLIEGEN!"] },
  { id: "c03", words: ["Ja,", "wirklich:", "/", "*{118}FRUCHTFLIEGEN."] },
  { id: "c04", words: ["USA,", "eine", "Wüste", "/", "in", "*{120}NEW", "*{120}MEXICO."] },
  { id: "c05", words: ["Die", "Forscher", "wollen", "/", "etwas", "*WISSEN:"] },
  { id: "c06", words: ["Was", "macht", "die", "/", "*STRAHLUNG", "/", "mit", "Lebewesen?"] },
  { id: "c07", words: ["Die", "Gene", "der", "/", "Fliegen", "ähneln", "/", "*UNSEREN."] },
  { id: "c08", words: ["Also:", "Fliegen", "in", "/", "die", "*RAKETE!"] },
  { id: "c09", words: ["*{150}3" + NB + "…", "*{150}2" + NB + "…", "*{150}1" + NB + "…"], at: [0, 0.6, 1.2] },
  { id: "c10", words: ["Ab", "ins", "*ALL!"] },
  { id: "c11", words: ["Oben", "trennt", "sich", "/", "die", "*KAPSEL."] },
  { id: "c12", words: ["Ein", "*{118}FALLSCHIRM", "/", "bremst", "sie", "ab."] },
  { id: "c13", words: ["Und", "die", "Fliegen?"] },
  { id: "c14", words: ["!LEBEND!"], shake: "y" },
  { id: "c15", words: ["Welches", "Tier", "/", "schickst", "*DU", "/", "ins", "All?"], fadeEnd: true },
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
    wc += w.split(/[~\u202F]/).length;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s - LEAD + (c.at ? c.at[n] : n * STG));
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
  const ex = c.hard ? c.e : c.fadeEnd ? f2(c.e - 0.1) : f2(c.e - EXIT - 0.07);
  if (!c.hard) capJs += `      tl.to("#${c.id}-in", { opacity: 0, scale: 0.85, duration: ${c.fadeEnd ? 0.1 : EXIT}, ease: "${c.fadeEnd ? "none" : "power2.in"}" }, ${ex});\n`; // fadeEnd: the last panel fades together with its graphics, gone at the loop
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
// ================= backgrounds (five looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// N a starry night sky (stars only at the very top and low on the sides), dark dunes at the bottom (hook, fliegen, frage, loop);
// D a desert at dawn: violet-to-orange sky, mesas on the horizon from y 1130, dunes, cacti at the far edges (wueste, forscher, rakete,
// countdown, schirm, landung, lebend); S deep space with stars (strahlung); O space with the curve of the Earth at the bottom (start,
// trennung); L a lab wall with tiles from y 1080 and a bench at the bottom, shelves with flasks at the very top (frucht, gene) =================
{
  const R = mulberry32(3939);
  const starsAt = (n, y0, y1, side = false) => Array.from({ length: n }, () => { let x = 30 + R() * 1020; if (side && x > 140 && x < 940) x = x < 540 ? 30 + R() * 110 : 940 + R() * 110; const y = y0 + R() * (y1 - y0), r = 2 + R() * 3.2;
    return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const cact = (x, y, s, col = "#2E8A5A") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 V-150 Q-14 -170 0 -170 Q14 -170 14 -150 V0 Z M-14 -80 H-38 Q-48 -80 -48 -92 V-120 Q-48 -128 -40 -128 Q-32 -128 -32 -120 V-96 H-14 Z M14 -100 H36 Q46 -100 46 -112 V-136 Q46 -144 38 -144 Q30 -144 30 -136 V-116 H14 Z" fill="${col}" stroke="#1A3A2A" stroke-width="5" stroke-linejoin="round"/></g>`;
  const flasks = [80, 200, 330, 760, 880, 990].map((x, i) => `<path d="M${x - 14} 120 V150 L${x - 40} 210 Q${x - 44} 222 ${x - 30} 222 H${x + 30} Q${x + 44} 222 ${x + 40} 210 L${x + 14} 150 V120 Z" fill="${["#5BC8FF", "#FF6FA8", "#3FD17A"][i % 3]}" fill-opacity=".55" stroke="#0A1A22" stroke-width="5"/>`).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-n { background: radial-gradient(ellipse 70% 50% at 50% 55%, #22306A 0%, #141D42 60%, #0E1530 100%); }
    #bg-d { background: linear-gradient(180deg, #1E2558 0%, #3A2F72 38%, #7A4A86 58%, #D9746A 68%, #FFB277 73%, #FFC98A 100%); }
    #bg-s { background: radial-gradient(ellipse 80% 55% at 50% 55%, #18204E 0%, #0C1230 65%, #070A1E 100%); }
    #bg-o { background: radial-gradient(ellipse 80% 55% at 50% 45%, #18204E 0%, #0C1230 65%, #070A1E 100%); }
    #bg-l { background: linear-gradient(180deg, #173844 0%, #1C424E 50%, #204A56 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-n" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(18, 30, 240)}${starsAt(12, 1000, 1440, true)}
        <path d="M0 1490 Q180 1440 360 1480 Q560 1520 760 1470 Q930 1430 1080 1475 V1920 H0 Z" fill="#141D42"/><path d="M0 1490 Q180 1440 360 1480 Q560 1520 760 1470 Q930 1430 1080 1475" fill="none" stroke="#2E3C7A" stroke-width="10"/>
      </svg>
    </div>
    <div id="bg-d" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(10, 30, 220)}
        <path d="${circ(820, 1210, 110)}" fill="#FFE3A0" opacity=".85"/>
        <path d="M0 1190 L60 1130 H230 L270 1190 L330 1150 H460 L500 1200 L700 1200 L760 1140 H930 L980 1190 L1080 1170 V1260 H0 Z" fill="#8A4A6A"/>
        <path d="M0 1250 Q270 1210 540 1250 Q810 1290 1080 1240 V1920 H0 Z" fill="#F2C987"/>
        <path d="M0 1380 Q300 1330 620 1390 Q860 1430 1080 1370 V1920 H0 Z" fill="#E6B36E"/>
        <path d="M0 1600 Q360 1540 700 1610 Q900 1650 1080 1590 V1920 H0 Z" fill="#D69E52"/>
        ${cact(40, 1330, 1.2)}${cact(1040, 1320, 1.1)}${cact(960, 1250, 0.55, "#3A7A5A")}${cact(120, 1255, 0.5, "#3A7A5A")}
      </svg>
    </div>
    <div id="bg-s" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(22, 30, 250)}${starsAt(28, 1000, 1900)}${starsAt(8, 300, 1000, true)}</svg>
    </div>
    <div id="bg-o" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(22, 30, 250)}${starsAt(10, 1000, 1360)}${starsAt(8, 300, 1000, true)}
        <path d="${circ(540, 3060, 1640)}" fill="#5BC8FF" opacity=".25"/>
        <path d="${circ(540, 3060, 1610)}" fill="#3A8CE8" stroke="#7FD3FF" stroke-width="12"/>
        <path d="M60 1560 Q200 1500 360 1530 Q420 1600 300 1640 Q160 1660 60 1620 Z M620 1490 Q760 1470 880 1520 Q900 1580 780 1600 Q660 1590 620 1490 Z" fill="#4FC36A" stroke="#2E8A4A" stroke-width="6"/>
        <path d="M200 1480 Q300 1462 400 1474 M700 1600 Q800 1590 900 1604" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>
      </svg>
    </div>
    <div id="bg-l" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V236 H0 Z" fill="#12303A"/><path d="M0 222 H1080 V240 H0 Z" fill="#8A9AB8" stroke="#0A1A22" stroke-width="5"/>${flasks}
        ${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${1100 + i * 64} H1080" stroke="#2C5A66" stroke-width="5"/>`).join("")}
        ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 120 + (0)} 1100 V1470" stroke="#2C5A66" stroke-width="5"/>`).join("")}
        <path d="M0 1470 H1080 V1510 H0 Z" fill="#8A9AB8" stroke="#0A1A22" stroke-width="6"/><path d="M0 1510 H1080 V1920 H0 Z" fill="#26344E"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(30 + i * 270, 1550, 240, 330, 12)}" fill="none" stroke="#1A2438" stroke-width="8"/><path d="M${120 + i * 270} 1600 H${180 + i * 270}" stroke="#8A9AB8" stroke-width="10" stroke-linecap="round"/>`).join("")}
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; N (night) is the base layer, the others cover it in their scenes; frame 0 and the loop show N
      gsap.set(["#bg-d", "#bg-s", "#bg-o", "#bg-l"], { opacity: 0 });
      tl.set("#bg-l", { opacity: 1 }, ${C.c03[0]}); tl.set("#bg-l", { opacity: 0 }, ${C.c04[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c04[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c06[0]});
      tl.set("#bg-s", { opacity: 1 }, ${C.c06[0]}); tl.set("#bg-s", { opacity: 0 }, ${C.c07[0]});
      tl.set("#bg-l", { opacity: 1 }, ${C.c07[0]}); tl.set("#bg-l", { opacity: 0 }, ${C.c08[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c08[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-o", { opacity: 1 }, ${C.c10[0]}); tl.set("#bg-o", { opacity: 0 }, ${C.c12[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c12[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c15[0]});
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
  // with the glasses on: calm, focused, a small o mouth
  nerd:       { eye: 1.0, ps: 0.95, px: -4, py: 6, bL: -10, bR: -10, tL: 0, tR: 0, mx: 0.35, my: 0.3, g: 0, aR: -30, aL: 30 },
  // looks up at the fly on his head
  up:         { eye: 1.06, ps: 0.95, px: 8, py: -18, bL: -16, bR: -18, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -35, aL: 30 },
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
// ---------- Klotz gag (Folge 39) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const FLY_T = f2(C.c08[0] + 0.5);     // "Also: Fliegen in die RAKETE!": a comic fly rises from behind him and lands on his head
const HELM_T = f2(C.c10[0] + 0.3);    // "Ab ins ALL!": his visible right hand puts a mini helmet on it
const CHEER_T = f2(C.c14[0] + 0.1);   // "LEBEND!": the fly cheers on his head
const FALL_T = f2(C.c15[0] + 1.4);    // before the loop: the fly (with its helmet) takes off and flies down behind him out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [], R: [[HELM_T, f2(HELM_T + 1.4)]] };
const moods = [
  [C.c02[0], "wow"], [C.c03[0], "curious"], [C.c04[0], "look"], [C.c05[0], "curious"], [C.c06[0], "worried"], [C.c07[0], "surprised"],
  [C.c08[0], "happy"], [f2(FLY_T + 0.7), "up"], [C.c09[0], "worried"], [C.c10[0], "wow"], [HELM_T, "happy"], [C.c11[0], "impressed"],
  [C.c12[0], "look"], [C.c13[0], "worried"], [C.c14[0], "happy"], [C.c15[0], "curious"], [FALL_T, "up"], [f2(FALL_T + 0.5), "surprised"],
  [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the fly: a 72 px box (viewBox 200) sitting on the top of his head at body x 222 (its feet on the head outline, y ~56)
const FLYW = 84, FLYC = [f1(222 * U), f1(56 * U)];
const FB = { l: f1(FLYC[0] - FLYW / 2), t: f1(FLYC[1] + 6 - (194 / 200) * FLYW) };
// hand points (body units): beside his head, top right (the arm stays right of his eye), holding the helmet's little side handle
const H1 = [300, 0], H2 = [290, 10];
const HD1 = [f1((H1[0] - H2[0]) * U), f1((H1[1] - H2[1]) * U)];
let gag = "";
{
  for (const id of ["k-fy", "k-hm", "k-cf"]) EXEMPT[id] = [[FLY_T, f2(FALL_T + 1.0)]];
  const restR = moodAt(HELM_T - 0.01).aR, H0 = handAt("R", restR, 1);
  const endR = moodAt(HELM_T + 1.45).aR, HE = handAt("R", endR, 1);
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-l1", "#k-l2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-h2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  gag += `      // (${FLY_T}) the fly starts hidden BEHIND his body (at its middle), rises behind him and lands on top of his head (it never covers his face)
      tl.set("#k-fy", { opacity: 1 }, ${FLY_T});
      tl.fromTo("#k-fg", { x: -40, y: 150 }, { keyframes: { x: [-40, -10, 16, 6, 0], y: [150, 90, 10, -50, 0] }, duration: 0.9, ease: "none", immediateRender: false }, ${FLY_T});
      tl.to("#k-fg", { keyframes: { scaleY: [1, 0.86, 1.06, 1], scaleX: [1, 1.08, 0.97, 1] }, duration: 0.25, ease: "none" }, ${f2(FLY_T + 0.9)});
      gsap.set("#k-fy-wg", { svgOrigin: "100 110" }); gsap.set("#k-fy-aL", { svgOrigin: "72 126", rotation: 0, scale: 1 }); gsap.set("#k-fy-aR", { svgOrigin: "128 126", rotation: 0, scale: 1 });
${loopKF("#k-fy-wg", "{ scaleX: [1, 0.7, 1], scaleY: [1, 1.08, 1] }", FLY_T, f2(FALL_T + 0.9 - FLY_T), 0.1)}
${loopKF("#k-fy-aR", "{ rotation: [0, 24, 0] }", f2(FLY_T + 1.2), f2(HELM_T - FLY_T - 1.3), 0.5)}
      // (${HELM_T}) his right hand comes up beside his head (front arm copy), a mini helmet appears in it, the hand sets it on the fly
      tl.set("#k-armR", { opacity: 0 }, ${HELM_T}); tl.set("#k-afR2", { opacity: 1 }, ${HELM_T});
${mv(H0, H1, HELM_T, 0.3)}      tl.set("#k-hm", { opacity: 1 }, ${f2(HELM_T + 0.3)});
      tl.fromTo("#k-hm", { x: ${HD1[0]}, y: ${HD1[1]}, scale: 0.3 }, { x: ${HD1[0]}, y: ${HD1[1]}, scale: 1, duration: 0.14, ease: "back.out(2)", immediateRender: false }, ${f2(HELM_T + 0.3)});
      // the hand holds the helmet still for 5 frames (${f2(HELM_T + 0.44)}-${f2(HELM_T + 0.61)}), then sets it on
${mv(H1, H2, f2(HELM_T + 0.61), 0.3)}      tl.fromTo("#k-hm", { x: ${HD1[0]}, y: ${HD1[1]} }, { x: 0, y: 0, duration: 0.3, ease: "power2.inOut", immediateRender: false }, ${f2(HELM_T + 0.61)});
      tl.to("#k-fg", { keyframes: { scaleY: [1, 0.9, 1] }, duration: 0.18, ease: "none" }, ${f2(HELM_T + 0.91)});
      tl.to("#k-hmh", { opacity: 0, duration: 0.15, ease: "none" }, ${f2(HELM_T + 1.03)}); // the hand lets go: the little handle folds away
${mv(H2, HE, f2(HELM_T + 1.01), 0.32)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(HELM_T + 1.34)}); tl.set("#k-armR", { opacity: 1, rotation: ${endR} }, ${f2(HELM_T + 1.34)});
      // (${CHEER_T}) LEBEND: the fly cheers on his head (arms up, hops)
      tl.to("#k-fy-aL", { rotation: 25, scale: 1.4, duration: 0.15, ease: "power2.out" }, ${CHEER_T}); tl.to("#k-fy-aR", { rotation: -25, scale: 1.4, duration: 0.15, ease: "power2.out" }, ${CHEER_T});
${loopKF("#k-fy-aL", "{ rotation: [25, 38, 25] }", f2(CHEER_T + 0.15), f2(C.c15[0] - CHEER_T - 0.25), 0.25)}
${loopKF("#k-fy-aR", "{ rotation: [-25, -38, -25] }", f2(CHEER_T + 0.15), f2(C.c15[0] - CHEER_T - 0.25), 0.25)}
${loopKF("#k-fg", "{ y: [0, -40, 0] }", f2(CHEER_T + 0.1), f2(C.c15[0] - CHEER_T - 0.2), 0.4)}
      tl.to(["#k-fy-aL", "#k-fy-aR"], { rotation: 0, scale: 1, duration: 0.2, ease: "power2.inOut" }, ${f2(C.c15[0])});
${[0, 1].map((k) => { const t0 = f2(CHEER_T + 0.15 + k * 0.85); return `      tl.fromTo("#k-cf", { opacity: 0, scale: 0.4, y: 24, rotation: ${k ? 20 : -20} }, { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${t0});
      tl.to("#k-cf", { y: -22, rotation: ${k ? -10 : 10}, duration: 0.5, ease: "none" }, ${f2(t0 + 0.18)}); tl.to("#k-cf", { opacity: 0, scale: 1.1, duration: 0.14, ease: "none" }, ${f2(t0 + 0.54)});`; }).join("\n")}
      // (${FALL_T}) it takes off, turns and dives BEHIND his body down out of the picture, helmet and all
      tl.fromTo("#k-fg", { x: 0, y: 0, rotation: 0 }, { x: 14, y: -60, rotation: 12, duration: 0.25, ease: "power2.out", immediateRender: false }, ${FALL_T});
      tl.fromTo("#k-fg", { x: 14, y: -60, rotation: 12 }, { x: -50, y: 700, rotation: -30, duration: 0.6, ease: "power2.in", immediateRender: false }, ${f2(FALL_T + 0.25)});
      tl.to(["#k-fy", "#k-hm"], { opacity: 0, duration: 0.04, ease: "none" }, ${f2(FALL_T + 0.86)});
`;
}
export const KLOTZ_INFO = { FLY_T, HELM_T, CHEER_T, FALL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-fy", "#k-hm", "#k-cf"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afR2", { opacity: 0 });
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-fg", { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 }); gsap.set("#k-hmh", { opacity: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fg", { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 }, ${LOOPK});
      tl.set("#k-afR2", { opacity: 0 }, ${LOOPK}); tl.set("#k-hmh", { opacity: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his right arm for the helmet gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR2"><line id="k-l1" x1="252" y1="190" x2="252" y2="270" stroke="#7A2E00" stroke-width="46" stroke-linecap="round"/><line id="k-l2" x1="252" y1="190" x2="252" y2="270" stroke="#F06A0C" stroke-width="34" stroke-linecap="round"/>
    <circle id="k-h2" cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the fly and its helmet (same box; the helmet has a little side handle the hand holds), both BEHIND his body, on top of his head
const fbox = `left:${FB.l}px;top:${FB.t}px;width:${FLYW}px;height:${FLYW}px;`;
const fgDiv = `      <div id="k-fg" style="position:absolute;left:0;top:0;width:260px;height:286px;transform-origin:${FLYC[0]}px ${FLYC[1]}px;">
        <div id="k-fy" class="k-prop" style="${fbox}">${FLY("k-fy", { helmet: false })}</div>
        <div id="k-hm" class="k-prop" style="${fbox}">${SV(200, 200, HELMSV(true))}</div>
      </div>
      <div id="k-cf" class="k-prop" style="left:${f1(FLYC[0] - 50)}px;top:-125px;width:100px;height:60px;">${SV(100, 60, [[14, 40, YEL, 0], [30, 16, RED, 1], [50, 34, GREEN, 0], [68, 12, DNA2, 1], [86, 38, DNA1, 0], [42, 52, DNA2, 1], [76, 54, YEL, 1], [58, 6, YEL, 0]].map(([x, y, c, k]) => k ? `<path d="${rr(x - 7, y - 4, 14, 8, 2)}" fill="${c}" stroke="${K}" stroke-width="2.5" transform="rotate(${(x * 7) % 60 - 30} ${x} ${y})"/>` : `<path d="${circ(x, y, 5)}" fill="${c}" stroke="${K}" stroke-width="2.5"/>`).join(""))}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The fly and its helmet are inside his squash layer (they move with him) and lie BEHIND his body
       (on top of his head, they never cover his face); the front arm copy (#k-arms) is drawn over everything, so the hand that holds the helmet stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-fy { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${fgDiv}
      <div id="k-body">
${klotzSvg}
      </div>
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
const PUNCH_T = c("c14");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.6, "rocket", 0.05], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "bzz", 0.1], [c("c02") + 0.45, "blip", 0.1], [c("c02") + 0.6, "blip", 0.08], [c("c02") + 0.9, "giggle", 0.07],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.1, "bzz", 0.1], [c("c03") + 0.3, "pop2", 0.12], [c("c03") + 0.5, "ding", 0.1], [c("c03") + 0.65, "twinkle", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.1, "wind", 0.12], [c("c04") + 0.4, "beep", 0.06], [c("c04") + 1.6, "beep", 0.05],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.2, "pencil", 0.12], [c("c05") + 0.5, "pop2", 0.12], [c("c05") + 0.9, "hmm", 0.1], [c("c05") + 1.4, "glass", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], [c("c06") + 0.1, "wave", 0.12], [c("c06") + 0.4, "zap", 0.1], [c("c06") + 0.6, "blip", 0.08], [c("c06") + 1.3, "wave", 0.1], [c("c06") + 2.0, "zap", 0.07],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], [c("c07") + 0.2, "scan", 0.1], [c("c07") + 0.7, "ding", 0.1], [c("c07") + 0.95, "ding", 0.08], [c("c07") + 1.2, "sparkle", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.14], [c("c08") + 0.3, "slide", 0.12], [c("c08") + 1.1, "latch", 0.14], [c("c08") + 1.3, "clank", 0.12],
  [FLY_T, "bzz", 0.12], [FLY_T + 0.9, "hop", 0.1], [FLY_T + 1.1, "giggle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.14], [c("c09") - 0.08, "beep", 0.16], [c("c09") + 0.52, "beep", 0.16], [c("c09") + 1.12, "beep2", 0.18], [c("c09") + 0.1, "steam", 0.12], [c("c09") + 1.3, "rumble", 0.12],
  [c("c10") - 0.05, "rocket", 0.24], [c("c10") + 0.3, "whoosh1", 0.12],
  [HELM_T + 0.05, "slide", 0.08], [HELM_T + 0.3, "pop2", 0.12], [HELM_T + 0.91, "clink", 0.14], [HELM_T + 1.1, "giggle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.45, "latch", 0.14], [c("c11") + 0.5, "steam", 0.12], [c("c11") + 0.6, "zoom", 0.08], [c("c11") + 0.8, "sparkle", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "chute", 0.18], [c("c12") + 0.4, "wind", 0.1],
  [c("c13") - 0.05, "whoosh2", 0.16], [c("c13") + 0.25, "sandthud", 0.2], [c("c13") + 0.3, "impact", 0.06], [c("c13") + 1.05, "creak", 0.1], [c("c13") + 1.3, "hmm", 0.08],
  [c("c14") - 0.05, "whoosh1", 0.2], [c("c14") + 0.02, "impact", 0.18], [c("c14") + 0.05, "bzz", 0.14], [c("c14") + 0.1, "cheer", 0.12], [c("c14") + 0.2, "tada", 0.12], [c("c14") + 0.3, "sparkle", 0.1], [CHEER_T + 0.2, "giggle", 0.07],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.35, "blip", 0.1], [c("c15") + 0.9, "hmm", 0.07],
  [FALL_T, "bzz", 0.12], [FALL_T + 0.3, "fall", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
