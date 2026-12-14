// Generator for Folge 28 "Tulpenmanie" (Mythos-Check; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-27 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element ("5.000"), plates for platefit, plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop,
// every new scene is visible in its first frame, number and unit stay together ("5.000 Gulden", "Februar 1637", protected spaces),
// the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before,
// no dimming at a scene exit, falling props leave the picture, no background detail behind the caption block.
// New in Folge 28 (all own flat drawings; people only as a hand with a sleeve, no faces, no flags, no names, no copies of real
// paintings or prints): a brass balance with a red-white flamed tulip against a stepped-gable canal house (hook), a row of four
// canal houses with different gables over canal water, a striped tulip growing from a terracotta pot between two plain ones,
// a magnifier over the striped bloom showing a friendly round lilac virus (scalloped, no spikes), a stepped price arrow over
// growing coin stacks and a "G" coin, a tulip bulb under a glass dome on a velvet cushion with the price plate, the balance
// again (bulb against house) swinging into balance, a calendar sheet "FEB", an empty auction table with a hand bell, empty chairs
// and a rolling tumbleweed, a price curve that crashes with falling coins, an old pamphlet with flourishes, a sailor cap and a
// bitten tulip bulb, a friendly barred window with the sailor cap behind it, a hand with a magnifier over file binders, a round
// seal stamp "MYTHOS?" on the pamphlet, a big "?" with tulip, house, coin and bulb circling it.
// Klotz gag: he guards ONE tulip bulb in a mini safe beside him (door opens, the bulb glints, door shuts). At the punchline he
// breathes out (a small puff). At the end he takes a bulb out of the safe, bites it - it is a kitchen onion (golden, shell rings,
// white rings at the bite) - and gets tears in his wide-open eyes. Before the loop the onion and the safe fall out of the picture,
// the tears fade and his face eases into the frame-0 amazed look.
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
const GOLD = "#FFC23A", GOLDD = "#C8891A";
const TRED = "#E2324A", TREDL = "#F2566A", LEAF = "#3FB66B", LEAFD = "#24834A";
const BULB = "#9A5E2E", BULBD = "#5E3516", BULBL = "#C99060";
const ONI = "#F4CE6A", ONID = "#C98A2E", ONIL = "#FFF3CF";
const PAPER = "#F7F3E8", PARCH = "#F3E2B8", PARCHD = "#C9A86A", INK = "#3A2A1E";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const TERRA = "#D9743A", TERRAD = "#A84F20";
const WATER = "#2F6FE0", WATERL = "#7FB2FF";
const VEL = "#7A3FB0", VELD = "#4E2478";
const VIR = "#C3A8F5", VIRD = "#8E6AD8";
const NAVY = "#24336E", NAVYD = "#141C44";
const BRICK = "#E2B07A", BRICKD = "#B9844C";
const STEEL = "#8C9AB8", STEELD = "#5E6A88";
const STAMPR = "#E2364A";
const GREEN = "#3FD17A";
const GREYD = "#7E8396", GREYL = "#C9CFE6";
const SKIN = "#F1C9A5", SKIND = "#C9946A", SLEEVE = "#2E9C8F";
const HC = ["#C2503C", "#3F7D5C", "#D9963A", "#4E6FA8"]; // house colours

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.7], ["c03", 2.3], ["c04", 2.0], ["c05", 2.3], ["c06", 2.4], ["c07", 2.7], ["c08", 2.7], ["c09", 2.0],
  ["c10", 2.7], ["c11", 2.7], ["c12", 2.0], ["c13", 2.0], ["c14", 2.6], ["c15", 2.6], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, holland: C.c02, streifen: C.c03, virus: C.c04, preise: C.c05, zwiebel: C.c06, haus: C.c07, februar: C.c08,
  sturz: C.c09, flugblatt: C.c10, matrose: C.c11, gitter: C.c12, akten: C.c13, keinen: C.c14, frage: [C.c15[0], DUR],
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

// ================= own drawings =================
// --- a tulip (viewBox 240 x 420): green stem with two long leaves, a cup bloom of three pointed petals. striped: red petals with
// white flame streaks along the petals ("broken" tulip). The bloom group is <p>-bl (svgOrigin 120 200 = the bloom's base) ---
const TULIP = (p = "", striped = true, col = TRED, colL = TREDL) => SV(240, 420, `
  <path d="M118 404 C60 386 28 306 38 226 C70 268 102 320 118 366 Z" fill="${LEAF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M122 404 C182 388 214 322 206 252 C176 292 142 334 122 372 Z" fill="${LEAF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 300 C64 280 70 262 80 250 M182 312 C180 296 176 284 170 274" stroke="${LEAFD}" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M120 412 V186" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M120 408 V190" stroke="${LEAF}" stroke-width="8" stroke-linecap="round"/>
  <g${p ? ` id="${p}-bl"` : ""}>
  <path d="M44 40 C30 120 58 196 120 198 C182 196 210 120 196 40 C176 70 160 84 150 90 L120 30 L90 90 C80 84 64 70 44 40 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M74 96 C70 160 92 198 120 198 C148 198 170 160 166 96 C150 70 132 54 120 46 C108 54 90 70 74 96 Z" fill="${colL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${striped ? `<path d="M120 186 C112 150 112 108 120 62 M98 182 C88 150 88 122 94 98 M142 182 C152 150 152 122 146 98 M62 150 C52 120 50 90 52 58 M178 150 C188 120 190 90 188 58" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
  <path d="M120 170 C116 140 116 110 120 80 M62 132 C58 112 57 92 58 72 M178 132 C182 112 183 92 182 72" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`
    : `<path d="M96 110 C92 140 98 170 110 184" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/>`}
  </g>`);
// --- a canal house (viewBox 200 x 340): gable "step" | "bell" | "neck", white-framed windows, a door, a round attic window.
// Window glass group <p>-lit (yellow light, opacity 0 at start) ---
const GABLE = {
  step: "M10 336 V140 H28 V112 H46 V84 H64 V56 H82 V28 H118 V56 H136 V84 H154 V112 H172 V140 H190 V336 Z",
  bell: "M10 336 V150 Q10 122 40 118 C62 114 60 74 78 54 Q100 22 122 54 C140 74 138 114 160 118 Q190 122 190 150 V336 Z",
  neck: "M10 336 V150 H44 C48 126 62 116 62 96 V40 H138 V96 C138 116 152 126 156 150 H190 V336 Z",
};
const HOUSE = (p = "", g = "step", col = HC[0]) => { const win = (x, y, w, h) => `<path d="${rr(x, y, w, h, 4)}" fill="#BFE6FF" stroke="${K}" stroke-width="5"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#fff" stroke-width="4"/>`;
  const W = [[36, 162, 46, 54], [118, 162, 46, 54], [36, 232, 46, 54]], W2 = [[118, 232, 46, 54]];
  return SV(200, 340, `<path d="${GABLE[g]}" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M14 150 H186" stroke="#fff" stroke-width="7" opacity=".55"/>
  ${[...W, ...W2].map(([x, y, w, h]) => win(x, y, w, h)).join("")}
  <g${p ? ` id="${p}-lit"` : ""} opacity="${p ? 0 : 0}">${[...W, ...W2].map(([x, y, w, h]) => `<path d="${rr(x + 3, y + 3, w - 6, h - 6, 3)}" fill="${YEL}" opacity=".85"/>`).join("")}</g>
  <path d="${circ(100, g === "step" ? 92 : 96, 15)}" fill="#BFE6FF" stroke="${K}" stroke-width="5"/>
  <path d="M78 336 V298 Q78 280 100 280 Q122 280 122 298 V336 Z" fill="${WOODD}" stroke="${K}" stroke-width="5"/>
  <path d="M100 18 V${g === "step" ? 28 : 40}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`); };
// --- a tulip bulb (viewBox 160 x 190): brown teardrop with a pointed tip, darker tunic lines, pale roots ---
const BULBP = "M80 8 C94 40 150 70 148 120 C146 160 116 178 80 178 C44 178 14 160 12 120 C10 70 66 40 80 8 Z";
const BULBSV = (extra = "") => SV(160, 190, `<path d="M58 176 L50 188 M80 178 V190 M102 176 L110 188 M70 178 L66 190 M90 178 L94 190" stroke="#E8D5B0" stroke-width="5" stroke-linecap="round"/>
  <path d="${BULBP}" fill="${BULB}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M80 22 C66 70 48 118 56 170 M80 22 C96 70 114 118 106 170" fill="none" stroke="${BULBD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M80 10 C84 24 90 34 98 44" fill="none" stroke="${BULBL}" stroke-width="5" stroke-linecap="round"/>
  <path d="M40 90 Q46 70 60 60" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/>${extra}`);
// --- a kitchen onion (viewBox 160 x 190): round, light golden with darker shell rings, a dry neck, a root beard ---
const ONIONP = "M80 30 C130 30 152 80 150 118 C148 162 118 182 80 182 C42 182 12 162 10 118 C8 80 30 30 80 30 Z";
const ONIONSV = () => SV(160, 190, `<path d="M60 180 L54 190 M72 182 L70 190 M88 182 L90 190 M100 180 L106 190" stroke="#E8D5B0" stroke-width="5" stroke-linecap="round"/>
  <path d="${ONIONP}" fill="${ONI}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M80 36 C46 62 36 140 64 178 M80 36 C114 62 124 140 96 178 M80 36 C70 80 70 140 80 180" fill="none" stroke="${ONID}" stroke-width="4" stroke-linecap="round"/>
  <path d="M70 36 C72 22 76 12 80 2 C84 12 88 22 90 36 Z" fill="#D8B070" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
// --- a gulden coin face (viewBox 120 x 120): own "G" stamp as a path (no letters as text) ---
const COIN = () => SV(120, 120, `<path d="${circ(60, 60, 54)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="${circ(60, 60, 42)}" fill="none" stroke="${GOLDD}" stroke-width="4"/>
  <path d="M77 43 A25 25 0 1 0 85 62 H66" fill="none" stroke="${GOLDD}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M30 46 Q36 34 46 28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`);
// --- a coin stack (viewBox 140 x H) of n coins seen from the side ---
const STACK = (n) => { const H = 30 + n * 18; let s = "";
  for (let i = 0; i < n; i++) { const y = H - 20 - i * 18; s += `<path d="M10 ${y - 12} V${y} A60 14 0 0 0 130 ${y} V${y - 12}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/><path d="${ell(70, y - 12, 60, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`; }
  return [SV(140, H, s), H]; };
// --- the balance (viewBox 880 x 640): brass post on a wooden base; the beam group <p>-bm (svgOrigin 440 66) carries a red needle
// and two pans <p>-pL / <p>-pR (svgOrigin at their hang points 160 66 / 720 66) that hang on two chains; items stand in the pans ---
const pan = (id, hx, item) => `<g id="${id}"><path d="M${hx} 66 L${hx - 104} 470 M${hx} 66 L${hx + 104} 470" stroke="${GREYD}" stroke-width="6" stroke-dasharray="12 6" stroke-linecap="round"/>
    ${item}<path d="M${hx - 114} 466 H${hx + 114} Q${hx + 102} 522 ${hx} 526 Q${hx - 102} 522 ${hx - 114} 466 Z" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M${hx - 80} 482 Q${hx - 40} 500 ${hx} 502" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/></g>`;
const SCALE = (p, L, R) => SV(880, 640, `  <path d="M300 630 L340 584 H540 L580 630 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(424, 70, 32, 520, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="M434 110 V560" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>
  <g id="${p}-bm">${pan(p + "-pL", 160, L)}${pan(p + "-pR", 720, R)}
    <path d="M432 66 L440 4 L448 66 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${rr(140, 52, 600, 28, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="M170 60 H400" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/>
    <path d="${circ(440, 66, 24)}" fill="${GOLDD}" stroke="${K}" stroke-width="6"/><path d="${circ(160, 66, 11)} ${circ(720, 66, 11)}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/></g>`);
// --- a big "?" (viewBox 100 x 140) ---
const QM = () => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${YEL}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
// --- a red "!" (viewBox 60 x 160) ---
const EXCL = () => SV(60, 160, `<path d="M18 12 H42 L38 104 H22 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(30, 136, 14)}" fill="${RED}" stroke="${K}" stroke-width="7"/>`);
// --- the old pamphlet (viewBox 620 x 640): parchment, double border, four ink flourishes, a wavy title bar, an ink tulip, a
// zigzag down arrow and grey text lines (no letters, no names) ---
const FLOUR = `<path d="M30 110 C30 60 56 34 104 34 C140 34 150 64 130 76 C114 86 98 72 108 60 M34 140 C44 118 58 108 74 104" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
const PAMPHLET = (p) => SV(620, 640, `<path d="${rr(6, 6, 608, 628, 14)}" fill="${PARCH}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(26, 26, 568, 588, 8)}" fill="none" stroke="${PARCHD}" stroke-width="5"/>
  ${FLOUR}<g transform="translate(620 0) scale(-1 1)">${FLOUR}</g><g transform="translate(0 640) scale(1 -1)">${FLOUR}</g><g transform="translate(620 640) scale(-1 -1)">${FLOUR}</g>
  <path d="M170 92 Q210 74 250 92 T330 92 T410 92 T450 92" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
  <path d="M200 130 H420" stroke="${PARCHD}" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(200 160) scale(0.62)"><path d="M44 40 C30 120 58 196 120 198 C182 196 210 120 196 40 C176 70 160 84 150 90 L120 30 L90 90 C80 84 64 70 44 40 Z M74 96 C70 160 92 198 120 198 C148 198 170 160 166 96 M120 198 V330 M120 330 C80 320 56 280 60 240 M120 330 C160 320 184 290 180 256" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/></g>
  <g${p ? ` id="${p}-zz"` : ""}><path d="M380 190 L440 250 L400 270 L470 350" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M444 352 L476 358 L470 326" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path d="M120 430 H500 M120 476 H470 M120 522 H500 M120 568 H400" stroke="${PARCHD}" stroke-width="10" stroke-linecap="round"/>`);
// --- the sailor cap (viewBox 340 x 240): flat navy top, a dark band with white piping and a small gold anchor, two ribbons (<p>-rb) ---
const CAP = (p) => SV(340, 240, `<g${p ? ` id="${p}-rb"` : ""}><path d="M262 120 C276 160 284 196 300 228 L282 220 L276 236 C262 200 250 160 240 124 Z" fill="${NAVY}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M232 124 C238 166 238 200 248 232 L232 222 L222 234 C214 196 212 160 212 126 Z" fill="${NAVYD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <path d="M60 96 Q170 136 280 96 L272 136 Q170 172 68 136 Z" fill="${NAVYD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ell(170, 72, 156, 52)}" fill="${NAVY}" stroke="${K}" stroke-width="7"/>
  <path d="M28 66 Q170 136 312 66" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path d="M80 52 Q170 26 250 44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>
  <path d="M170 116 V146 M158 122 H182 M154 136 Q170 156 186 136" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/><path d="${circ(170, 112, 5)}" fill="none" stroke="${GOLD}" stroke-width="4"/>`);
// --- a file binder seen from its spine (viewBox 90 x 300): coloured spine, blank label, finger hole ---
const BINDER = (col) => SV(90, 300, `<path d="${rr(4, 4, 82, 292, 8)}" fill="${col}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(18, 40, 54, 92, 6)}" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M28 66 H62 M28 86 H62 M28 106 H52" stroke="${GREYL}" stroke-width="5" stroke-linecap="round"/>
  <path d="${circ(45, 232, 17)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M14 20 V280" stroke="#fff" stroke-width="5" opacity=".3"/>`);
// --- a friendly virus (viewBox 200 x 200): a round lilac scalloped blob (like a little cloud flower), a soft highlight and a few
// pale spots along one curve (not a face, no spikes, no red) ---
const VIRUS = () => { let d = ""; const n = 10;
  for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * Math.PI, x = 100 + 70 * Math.cos(a), y = 100 + 70 * Math.sin(a);
    if (i === 0) d += `M${f1(x)} ${f1(y)}`; else { const am = ((i - 0.5) / n) * 2 * Math.PI; d += ` Q${f1(100 + 92 * Math.cos(am))} ${f1(100 + 92 * Math.sin(am))} ${f1(x)} ${f1(y)}`; } }
  return SV(200, 200, `<path d="${d} Z" fill="${VIR}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 86 Q70 58 100 50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>
  <path d="${circ(124, 110, 9)} ${circ(110, 134, 7)} ${circ(140, 86, 6)}" fill="${VIRD}" opacity=".55"/>`); };

// ================= HOOK picture (frame 0 = thumbnail motif): the brass balance, a red-white flamed tulip in the left pan, a stepped
// canal house in the right pan, level (in balance) =================
const SCL_L = 100, SCL_T = 786;
const hookCss = (p) => `
   #${p}-sc{${abs(SCL_L, SCL_T, 880, 640)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-sc" class="${p}-stk">${SCALE(p, nest(52, 104, 216, 378, 240, 420, TULIP(p + "-t")), nest(622, 140, 196, 334, 200, 340, HOUSE("", "step", HC[0])))}</div>
${SPARKS(p, [[330, 900], [560, 1340], [880, 1380]], 52)}`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `      gsap.set("#${p}-bm", { svgOrigin: "440 66" }); gsap.set("#${p}-pL", { svgOrigin: "160 66" }); gsap.set("#${p}-pR", { svgOrigin: "720 66" });
      gsap.set("#${p}-t-bl", { svgOrigin: "120 200" });
${loopKF(`#${p}-bm`, "{ rotation: [0, -2.5, 0, 2.5, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-pL`, "{ rotation: [0, 2.5, 0, -2.5, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-pR`, "{ rotation: [0, 2.5, 0, -2.5, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-t-bl`, "{ rotation: [0, -4, 0, 4, 0] }", t0, d, 0.9, ex)}
${twinkle(p, 3, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Waage, links geflammte Tulpe, rechts Grachtenhaus, im Gleichgewicht", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= HOLLAND: a row of four canal houses (stepped, bell, neck, stepped gables) over canal water; windows light up (c02) =================
{
  const p = "holland";
  const [s, d] = S(p);
  const G = ["step", "bell", "neck", "bell"];
  const wave = (y0, x0, x1, per = 70, a = 10) => { let w = `M${x0} ${y0}`; for (let x = x0; x < x1; x += per) w += ` Q${x + per / 4} ${y0 - a} ${x + per / 2} ${y0} Q${x + (3 * per) / 4} ${y0 + a} ${x + per} ${y0}`; return w + ` V160 H${x0} Z`; };
  const WAT = SV(860, 150, `<defs><clipPath id="holland-cp"><path d="${rr(0, 0, 860, 150, 16)}"/></clipPath></defs>
    <g clip-path="url(#holland-cp)"><path d="M0 0 H860 V150 H0 Z" fill="${WATER}"/><g id="holland-w0"><path d="${wave(40, -140, 1000)}" fill="${WATERL}" opacity=".6"/></g>
    <g id="holland-w1"><path d="${wave(90, -140, 1000, 90, 8)}" fill="${WATER}"/></g>
    <path d="M120 120 H220 M420 126 H540 M690 116 H780" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".4"/></g>
    <path d="${rr(3, 3, 854, 144, 16)}" fill="none" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Reihe von vier Grachtenhaeusern mit verschiedenen Giebeln ueber Grachtenwasser", s, d,
    `#holland-wa{${abs(110, 1176, 860, 150)}}
     .holland-h{position:absolute;top:836px;width:205px;height:348px;transform-origin:50% 100%;}`,
    `      <div id="holland-wa" class="holland-stk">${WAT}</div>
${G.map((g, i) => `      <div id="holland-h${i}" class="holland-h holland-stk" style="left:${122 + i * 210}px;">${HOUSE("holland-h" + i, g, HC[i])}</div>`).join("\n")}`,
    `${G.map((_, i) => pop(`#holland-h${i}`, f2(i * 0.06), 0.8, 0.3, 0, 40)).join("\n")}
${G.map((_, i) => `      tl.fromTo("#holland-h${i}-lit", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power2.out", immediateRender: true }, ${f2(0.6 + i * 0.22)});`).join("\n")}
${loopKF("#holland-h1", "{ rotation: [0, -1, 0, 1, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#holland-h2", "{ rotation: [0, 1, 0, -1, 0] }", 0.4, f2(d - 0.5), 1.1)}
      tl.fromTo("#holland-w0", { x: 0 }, { x: -70, duration: ${f2((d - 0.1) / Math.round((d - 0.1) / 0.8))}, ease: "none", repeat: ${Math.round((d - 0.1) / 0.8) - 1} }, 0);
      tl.fromTo("#holland-w1", { x: -90 }, { x: 0, duration: ${f2((d - 0.1) / Math.round((d - 0.1) / 1.0))}, ease: "none", repeat: ${Math.round((d - 0.1) / 1.0) - 1} }, 0);`));
}

// ================= STREIFEN: a big striped tulip grows from a terracotta pot between two small plain tulips (yellow, red) (c03) =================
{
  const p = "streifen";
  const [s, d] = S(p);
  const POT = (w) => SV(240, 170, `<path d="${rr(6, 6, 228, 40, 10)}" fill="${TERRA}" stroke="${K}" stroke-width="7"/><path d="M22 44 H218 L196 164 H44 Z" fill="${TERRA}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M40 60 H200" stroke="${TERRAD}" stroke-width="6"/><path d="M60 70 L72 150" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/>`);
  scenes.push(scene(p, "Grosse rot-weiss geflammte Tulpe waechst aus Topf, links und rechts schlichte Tulpen", s, d,
    `#streifen-tu{${abs(380, 700, 320, 560)}transform-origin:50% 100%;}
     #streifen-po{${abs(420, 1236, 240, 170)}transform-origin:50% 100%;}
     #streifen-a{${abs(150, 960, 150, 262)}transform-origin:50% 100%;}
     #streifen-ap{${abs(150, 1206, 150, 106)}transform-origin:50% 100%;}
     #streifen-b{${abs(790, 960, 150, 262)}transform-origin:50% 100%;}
     #streifen-bp{${abs(790, 1206, 150, 106)}transform-origin:50% 100%;}`,
    `      <div id="streifen-a" class="streifen-stk">${TULIP("streifen-a", false, "#FFD23F", "#FFE27A")}</div>
      <div id="streifen-ap" class="streifen-stk">${POT()}</div>
      <div id="streifen-b" class="streifen-stk">${TULIP("streifen-b", false, "#E8453C", "#F26A5E")}</div>
      <div id="streifen-bp" class="streifen-stk">${POT()}</div>
      <div id="streifen-tu" class="streifen-stk">${TULIP("streifen-t")}</div>
      <div id="streifen-po" class="streifen-stk">${POT()}</div>
${SPARKS(p, [[300, 760], [800, 800], [740, 1110]], 54)}`,
    `${pop("#streifen-po", 0, 0.85, 0.25)}
${pop("#streifen-ap", 0, 0.85, 0.25)}
${pop("#streifen-bp", 0.03, 0.85, 0.25)}
${pop("#streifen-a", 0.05, 0.6, 0.3)}
${pop("#streifen-b", 0.08, 0.6, 0.3)}
      tl.fromTo("#streifen-tu", { scale: 0.35 }, { scale: 1, duration: 0.7, ease: "power3.out", immediateRender: true }, 0);
      gsap.set("#streifen-t-bl", { svgOrigin: "120 200" });
      tl.fromTo("#streifen-t-bl", { scale: 0.6 }, { scale: 1, duration: 0.4, ease: "power3.out", immediateRender: true }, 0.4);
${loopKF("#streifen-tu", "{ rotation: [0, -2, 0, 2, 0] }", 0.75, f2(d - 0.85), 1.2)}
${loopKF("#streifen-a", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#streifen-b", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 1.0)}
      tl.fromTo([${[0, 1, 2].map((i) => `"#streifen-s${i}"`).join(", ")}], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= VIRUS: a big striped tulip; a magnifier slides over its bloom; in the lens the white stripe and a friendly
// round virus (c04) =================
{
  const p = "virus";
  const [s, d] = S(p);
  const MAG = SV(360, 470, `<defs><clipPath id="virus-lc"><path d="${circ(170, 170, 136)}"/></clipPath></defs>
    <path d="M262 266 L330 450" stroke="${K}" stroke-width="46" stroke-linecap="round"/><path d="M262 266 L330 450" stroke="${WOODD}" stroke-width="32" stroke-linecap="round"/>
    <g clip-path="url(#virus-lc)"><path d="M0 0 H360 V360 H0 Z" fill="${TREDL}"/>
      <path d="M150 360 C120 260 130 140 190 0" fill="none" stroke="#fff" stroke-width="70" stroke-linecap="round"/>
      <path d="M150 360 C120 260 130 140 190 0" fill="none" stroke="${TRED}" stroke-width="10" stroke-linecap="round" opacity=".5"/>
      <g id="virus-vi">${nest(92, 92, 156, 156, 200, 200, VIRUS())}</g>
      <path d="M70 110 Q96 60 150 44" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55"/></g>
    <path d="${circ(170, 170, 136)}" fill="none" stroke="${K}" stroke-width="30"/><path d="${circ(170, 170, 136)}" fill="none" stroke="${GOLD}" stroke-width="16"/>`);
  scenes.push(scene(p, "Lupe auf geflammter Bluete, im Glas ein freundliches rundes Virus", s, d,
    `#virus-tu{${abs(120, 690, 380, 665)}transform-origin:50% 100%;}
     #virus-mg{${abs(420, 700, 360, 470)}transform-origin:30% 30%;}`,
    `      <div id="virus-tu" class="virus-stk">${TULIP("virus-t")}</div>
      <div id="virus-mg" class="virus-stk">${MAG}</div>`,
    `${pop("#virus-tu", 0, 0.85, 0.3)}
      tl.fromTo("#virus-mg", { x: 160, rotation: 12 }, { x: 0, rotation: 0, duration: 0.4, ease: "power3.out", immediateRender: true }, 0);
      gsap.set("#virus-vi", { svgOrigin: "170 170" });
      tl.fromTo("#virus-vi", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.45);
${loopKF("#virus-vi", "{ scale: [1, 1.08, 1], rotation: [0, 8, 0] }", 0.75, f2(d - 0.85), 0.6)}
${loopKF("#virus-mg", "{ y: [0, -8, 0] }", 0.4, f2(d - 0.5), 0.8)}`));
}

// ================= PREISE: a stepped green price arrow climbs over three growing coin stacks; a big "G" coin bounces (c05) =================
{
  const p = "preise";
  const [s, d] = S(p);
  const PTS = [[40, 520], [170, 430], [240, 460], [370, 320], [440, 350], [570, 190], [630, 214], [700, 80]];
  const line = "M" + PTS.map(([x, y]) => `${x} ${y}`).join(" L");
  const ARR = SV(760, 560, `<path d="${line}" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1" id="preise-l0"/>
    <path d="${line}" fill="none" stroke="${GREEN}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1" id="preise-l1"/>
    <g id="preise-hd"><path d="M640 92 L712 36 L730 128 Z" fill="${GREEN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>`);
  const st = [5, 8, 11].map((n) => STACK(n));
  scenes.push(scene(p, "Gruener Stufenpfeil steigt, Muenzstapel wachsen, G-Muenze huepft", s, d,
    `#preise-ar{${abs(170, 740, 760, 560)}}
     .preise-st{position:absolute;width:140px;transform-origin:50% 100%;}
     #preise-co{${abs(150, 760, 150, 150)}transform-origin:50% 50%;}`,
    `${st.map(([svg, H], i) => `      <div id="preise-k${i}" class="preise-st preise-stk" style="left:${250 + i * 170}px;top:${1330 - H}px;height:${H}px;">${svg}</div>`).join("\n")}
      <div id="preise-ar" class="preise-stk">${ARR}</div>
      <div id="preise-co" class="preise-stk">${COIN()}</div>`,
    `${st.map((_, i) => `      tl.fromTo("#preise-k${i}", { scaleY: 0.3 }, { scaleY: 1, duration: 0.35, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.25)});`).join("\n")}
      tl.fromTo(["#preise-l0", "#preise-l1"], { attr: { "stroke-dashoffset": 0.85 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.9, ease: "power1.inOut", immediateRender: true }, 0);
      gsap.set("#preise-hd", { svgOrigin: "700 80" });
      tl.fromTo("#preise-hd", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.85);
${pop("#preise-co", 0, 0.7, 0.3, -20)}
${loopKF("#preise-co", "{ y: [0, -26, 0], rotation: [0, 10, 0] }", 0.35, f2(d - 0.45), 0.55)}
${loopKF("#preise-hd", "{ scale: [1, 1.12, 1] }", 1.1, f2(d - 1.2), 0.5)}`));
}

// ================= ZWIEBEL: a tulip bulb under a glass dome on a purple velvet cushion; a halo pulses; plate "5.000 Gulden" (c06) =================
{
  const p = "zwiebel";
  const [s, d] = S(p);
  const CUSH = SV(480, 170, `<path d="M34 40 Q240 10 446 40 Q472 90 446 140 Q240 166 34 140 Q8 90 34 40 Z" fill="${VEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 52 Q240 30 420 52" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".28"/>
    <path d="M40 46 Q240 18 440 46 M40 134 Q240 158 440 134" fill="none" stroke="${GOLD}" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/>
    ${[[34, 40], [446, 40], [34, 140], [446, 140]].map(([x, y]) => `<path d="${circ(x + (x < 240 ? -6 : 6), y + (y < 90 ? -4 : 6), 12)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`).join("")}`);
  const DOME = SV(340, 400, `<path d="M30 392 V200 C30 90 90 30 170 30 C250 30 310 90 310 200 V392" fill="#DFF3FF" fill-opacity=".16" stroke="${K}" stroke-width="8"/>
    <path d="M70 200 C70 130 104 84 150 70" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/><path d="M76 240 V330" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>
    <path d="${circ(170, 22, 20)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${rr(14, 380, 312, 22, 10)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Tulpenzwiebel unter Glasglocke auf Samtkissen", s, d,
    `#zwiebel-cu{${abs(300, 1150, 480, 170)}transform-origin:50% 100%;}
     #zwiebel-ha{${abs(400, 900, 280, 280)}transform-origin:50% 50%;}
     #zwiebel-bu{${abs(458, 996, 164, 194)}transform-origin:50% 100%;}
     #zwiebel-do{${abs(370, 800, 340, 400)}transform-origin:50% 100%;}`,
    `      <div id="zwiebel-ha">${SV(280, 280, `<path d="${circ(140, 140, 130)}" fill="${YEL}" opacity=".22"/><path d="${circ(140, 140, 96)}" fill="${YEL}" opacity=".22"/>`)}</div>
      <div id="zwiebel-cu" class="zwiebel-stk">${CUSH}</div>
      <div id="zwiebel-bu" class="zwiebel-stk">${BULBSV()}</div>
      <div id="zwiebel-do">${DOME}</div>
${SPARKS(p, [[250, 900], [840, 960], [230, 1250]], 52)}`,
    `${pop("#zwiebel-cu", 0, 0.85, 0.25)}
${pop("#zwiebel-bu", 0.04, 0.6, 0.3)}
      tl.fromTo("#zwiebel-do", { y: -70, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#zwiebel-ha", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.25);
${loopKF("#zwiebel-ha", "{ scale: [1, 1.1, 1] }", 0.55, f2(d - 0.65), 0.7)}
${loopKF("#zwiebel-bu", "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 1.0)}
${twinkle(p, 3, 0.05, f2(d - 0.15))}`));
}

// ================= HAUS: the balance again: a tulip bulb drops into the left pan, the beam swings from the house side into balance (c07) =================
{
  const p = "haus";
  const [s, d] = S(p);
  scenes.push(scene(p, "Waage: Tulpenzwiebel gegen Grachtenhaus, schwingt ins Gleichgewicht", s, d,
    `#haus-sc{${abs(SCL_L, SCL_T + 10, 880, 640)}transform-origin:50% 100%;}`,
    `      <div id="haus-sc" class="haus-stk">${SCALE(p, `<g id="haus-bu">${nest(84, 300, 152, 180, 160, 190, BULBSV())}</g>`, nest(622, 140, 196, 334, 200, 340, HOUSE("haus-ho", "neck", HC[3])))}</div>
${SPARKS(p, [[300, 880], [780, 880]], 52)}`,
    `      gsap.set("#haus-bm", { svgOrigin: "440 66" }); gsap.set("#haus-pL", { svgOrigin: "160 66" }); gsap.set("#haus-pR", { svgOrigin: "720 66" });
${pop("#haus-sc", 0, 0.9, 0.25)}
      // the house side is down at the cut; the bulb drops in, the beam swings into balance (pans counter-rotate, stay upright)
      gsap.set("#haus-bm", { rotation: 12 }); gsap.set(["#haus-pL", "#haus-pR"], { rotation: -12 });
      tl.fromTo("#haus-bu", { y: -260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.in", immediateRender: true }, 0.2);
      tl.to("#haus-bm", { keyframes: { rotation: [12, -6, 3, -1.5, 0] }, duration: 1.0, ease: "none" }, 0.5);
      tl.to(["#haus-pL", "#haus-pR"], { keyframes: { rotation: [-12, 6, -3, 1.5, 0] }, duration: 1.0, ease: "none" }, 0.5);
      tl.fromTo(["#haus-s0", "#haus-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 1.4);
${twinkle(p, 2, 1.4, f2(d - 1.5))}
      tl.fromTo("#haus-ho-lit", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 1.4);`, { kb: false }));
}

// ================= FEBRUAR: a calendar sheet "FEB"; an empty auction table with a hand bell that rings; three empty chairs; a
// tumbleweed rolls past (c08) =================
{
  const p = "februar";
  const [s, d] = S(p);
  const CAL = SV(320, 380, `<path d="${rr(6, 20, 308, 354, 20)}" fill="#fff" stroke="${K}" stroke-width="7"/>
    <rect x="8" y="22" width="304" height="122" rx="18" fill="${RED}" stroke="${K}" stroke-width="7"/>
    <text id="februar-ct" x="160" y="114" font-family="Lilita One" font-size="84" text-anchor="middle" fill="#fff" stroke="${K}" stroke-width="10" paint-order="stroke fill" letter-spacing="2">FEB</text>
    <path d="${rr(70, 4, 22, 46, 10)} ${rr(228, 4, 22, 46, 10)}" fill="${GREYL}" stroke="${K}" stroke-width="5"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="${rr(36 + (i % 4) * 64, 170 + Math.floor(i / 4) * 62, 48, 46, 8)}" fill="${i === 5 ? YEL : "#EEF0F8"}" stroke="${GREYL}" stroke-width="4"/>`).join("")}`);
  const TABLE = SV(640, 220, `<path d="${rr(8, 20, 624, 44, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
    <path d="M40 64 H600 V120 Q320 140 40 120 Z" fill="${VEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M40 108 Q320 128 600 108" fill="none" stroke="${GOLD}" stroke-width="6" stroke-dasharray="14 10"/>
    <path d="M60 120 V212 M580 120 V212" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M60 120 V212 M580 120 V212" stroke="${WOOD}" stroke-width="12" stroke-linecap="round"/>`);
  const BELL = SV(120, 140, `<path d="${rr(50, 2, 20, 40, 8)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/>
    <path d="M18 116 C18 70 30 40 60 40 C90 40 102 70 102 116 Z" fill="${GOLD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${rr(8, 110, 104, 16, 8)}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/><path d="${circ(60, 132, 8)}" fill="${GOLDD}" stroke="${K}" stroke-width="4"/>
    <path d="M38 98 C38 76 42 60 52 52" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`);
  const CHAIR = SV(120, 210, `<path d="${rr(16, 6, 88, 96, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="6"/><path d="${rr(30, 20, 60, 66, 10)}" fill="${VEL}" stroke="${K}" stroke-width="5"/>
    <path d="${rr(8, 110, 104, 26, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="M24 136 V204 M96 136 V204" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M24 136 V204 M96 136 V204" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/>`);
  const TUMB = SV(110, 110, `<path d="${circ(55, 55, 48)}" fill="#C9A86A" fill-opacity=".35" stroke="${K}" stroke-width="6"/>
    <path d="M20 40 Q55 10 90 44 Q60 70 24 70 Q50 90 86 74 M34 24 Q30 60 56 96 M78 22 Q92 60 64 98 M14 58 Q56 40 98 60" fill="none" stroke="#8A6A3A" stroke-width="6" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Kalenderblatt FEB, leerer Auktionstisch mit Glocke, leere Stuehle, rollender Steppenlaeufer", s, d,
    `#februar-ca{${abs(130, 680, 320, 380)}transform-origin:50% 0%;}
     .februar-ch{position:absolute;top:760px;width:120px;height:210px;transform-origin:50% 100%;}
     #februar-ta{${abs(220, 1150, 640, 220)}transform-origin:50% 100%;}
     #februar-be{${abs(480, 1040, 120, 140)}transform-origin:50% 0%;}
     #februar-tw{${abs(120, 1290, 110, 110)}transform-origin:50% 50%;}`,
    `      <div id="februar-ca" class="februar-stk">${CAL}</div>
${[0, 1, 2].map((i) => `      <div id="februar-c${i}" class="februar-ch februar-stk" style="left:${540 + i * 140}px;">${CHAIR}</div>`).join("\n")}
      <div id="februar-ta" class="februar-stk">${TABLE}</div>
      <div id="februar-be" class="februar-stk">${BELL}</div>
      <div id="februar-tw" class="februar-stk">${TUMB}</div>`,
    `${pop("#februar-ca", 0, 0.85, 0.3, -6)}
${pop("#februar-ta", 0, 0.9, 0.25)}
${[0, 1, 2].map((i) => pop(`#februar-c${i}`, f2(0.05 + i * 0.05), 0.85, 0.25)).join("\n")}
${pop("#februar-be", 0.1, 0.7, 0.25)}
      tl.to("#februar-be", { keyframes: { rotation: [0, -18, 16, -12, 8, -4, 0] }, duration: 0.6, ease: "none" }, 0.45);
      tl.to("#februar-be", { keyframes: { rotation: [0, -14, 12, -6, 0] }, duration: 0.45, ease: "none" }, 1.4);
      gsap.set("#februar-tw", { opacity: 0 }); tl.set("#februar-tw", { opacity: 1 }, 0.6);
      tl.fromTo("#februar-tw", { x: 0, rotation: 0 }, { x: 440, rotation: 400, duration: ${f2(d - 0.9)}, ease: "none", immediateRender: true }, 0.6);
${loopKF("#februar-tw", "{ y: [0, -24, 0] }", 0.6, f2(d - 0.9), 0.45)}
${loopKF("#februar-ca", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 1.2)}`));
}

// ================= STURZ: a price chart: the curve climbs to a peak and then crashes; a red arrow points down; coins fall (c09) =================
{
  const p = "sturz";
  const [s, d] = S(p);
  const UP = "M90 520 C180 500 260 440 330 360 C390 290 430 180 500 96";
  const DOWN = "M500 96 C540 200 560 330 610 430 C640 490 690 520 760 530";
  const CH = SV(820, 600, `<path d="M60 20 V560 H800" fill="none" stroke="${GREYL}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M60 420 H790 M60 280 H790 M60 140 H790" stroke="${GREYL}" stroke-width="4" stroke-dasharray="14 14" opacity=".45"/>
    <path id="sturz-u0" d="${UP}" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>
    <path id="sturz-u1" d="${UP}" fill="none" stroke="${GREEN}" stroke-width="18" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>
    <path id="sturz-d0" d="${DOWN}" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>
    <path id="sturz-d1" d="${DOWN}" fill="none" stroke="${RED}" stroke-width="18" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>
    <g id="sturz-ar"><path d="M700 300 H760 V400 H800 L730 480 L660 400 H700 Z" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>`);
  scenes.push(scene(p, "Kurve steigt und stuerzt steil ab, roter Pfeil nach unten, Muenzen fallen", s, d,
    `#sturz-ch{${abs(120, 790, 820, 600)}}
     .sturz-co{position:absolute;top:840px;width:96px;height:96px;transform-origin:50% 50%;}`,
    `      <div id="sturz-ch" class="sturz-stk">${CH}</div>
${[0, 1, 2].map((i) => `      <div id="sturz-c${i}" class="sturz-co sturz-stk" style="left:${560 + i * 90}px;">${COIN()}</div>`).join("\n")}`,
    `${pop("#sturz-ch", 0, 0.9, 0.25)}
      tl.fromTo(["#sturz-u0", "#sturz-u1"], { attr: { "stroke-dashoffset": 0.55 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.4, ease: "power1.out", immediateRender: true }, 0);
      tl.fromTo(["#sturz-d0", "#sturz-d1"], { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.4, ease: "power2.in", immediateRender: true }, 0.45);
      gsap.set("#sturz-ar", { svgOrigin: "730 390" });
      tl.fromTo("#sturz-ar", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.85);
${loopKF("#sturz-ar", "{ y: [0, 14, 0] }", 1.05, f2(d - 1.15), 0.45)}
${[0, 1, 2].map((i) => `      gsap.set("#sturz-c${i}", { opacity: 0 }); tl.set("#sturz-c${i}", { opacity: 1 }, ${f2(0.55 + i * 0.22)});
      tl.fromTo("#sturz-c${i}", { y: 0, rotation: 0 }, { y: 360, rotation: ${i % 2 ? -200 : 200}, duration: 0.5, ease: "power2.in", immediateRender: true }, ${f2(0.55 + i * 0.22)});
      tl.to("#sturz-c${i}", { opacity: 0, scale: 0.6, duration: 0.1 }, ${f2(1.05 + i * 0.22)});`).join("\n")}`));
}

// ================= FLUGBLATT: an old pamphlet with flourishes, an ink tulip and a red zigzag arrow; two red "!" pop and wobble (c10) =================
{
  const p = "flugblatt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Altes Flugblatt mit Schnoerkeln, Tinten-Tulpe und rotem Zickzackpfeil, rote Ausrufezeichen", s, d,
    `#flugblatt-pa{${abs(230, 770, 620, 640)}transform-origin:50% 100%;}
     #flugblatt-e0{${abs(120, 800, 60, 160)}transform-origin:50% 100%;}
     #flugblatt-e1{${abs(900, 800, 60, 160)}transform-origin:50% 100%;}`,
    `      <div id="flugblatt-pa" class="flugblatt-stk">${PAMPHLET("flugblatt")}</div>
      <div id="flugblatt-e0" class="flugblatt-stk">${EXCL()}</div>
      <div id="flugblatt-e1" class="flugblatt-stk">${EXCL()}</div>`,
    `${pop("#flugblatt-pa", 0, 0.8, 0.3, -4, -30)}
      gsap.set("#flugblatt-zz", { svgOrigin: "430 270" });
      tl.fromTo("#flugblatt-zz", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.45);
${popWhole("#flugblatt-e0", 0.7, -20, -8)}
${popWhole("#flugblatt-e1", 0.85, 20, 8)}
${loopKF("#flugblatt-e0", "{ rotation: [-8, 4, -8] }", 0.95, f2(d - 1.05), 0.4)}
${loopKF("#flugblatt-e1", "{ rotation: [8, -4, 8] }", 1.1, f2(d - 1.2), 0.4)}
      tl.to("#flugblatt-pa", { keyframes: { x: [0, -8, 7, -4, 0] }, duration: 0.35, ease: "none" }, 0.7);
${loopKF("#flugblatt-pa", "{ rotation: [0, -1.2, 0, 1.2, 0] }", 1.1, f2(d - 1.2), 1.2)}`));
}

// ================= MATROSE: a sailor cap hops (ribbons flutter); a tulip bulb gets a bite (white flesh rim), crumbs fly (c11) =================
// the bite: the bulb is masked by three circles (radius grows from 0), and a cream rim band shows the bulb's flesh at the bite
const BITE = (p, cx, cy, rs, flesh, rings, shape = BULBP) => {
  const cs = [[cx, cy - 26], [cx - 10, cy], [cx, cy + 26]];
  return {
    defs: `<mask id="${p}-mk" maskUnits="userSpaceOnUse" x="-50" y="-50" width="300" height="300"><path d="M-50 -50 H250 V250 H-50 Z" fill="#fff"/>${cs.map(([x, y], i) => `<circle id="${p}-m${i}" cx="${x}" cy="${y}" r="0" fill="#000"/>`).join("")}</mask>
      <clipPath id="${p}-cl"><path d="${shape}"/></clipPath>
      <mask id="${p}-mi" maskUnits="userSpaceOnUse" x="-50" y="-50" width="300" height="300"><path d="M-50 -50 H250 V250 H-50 Z" fill="#fff"/>${cs.map(([x, y], i) => `<circle id="${p}-n${i}" cx="${x}" cy="${y}" r="0" fill="#000"/>`).join("")}</mask>`,
    rim: `<g clip-path="url(#${p}-cl)"><g mask="url(#${p}-mi)">${cs.map(([x, y], i) => `<circle id="${p}-r${i}" cx="${x}" cy="${y}" r="0" fill="${flesh}" stroke="${K}" stroke-width="4"/>`).join("")}
      ${rings ? `<g id="${p}-rg" opacity="0">${cs.map(([x, y]) => `<path d="${circ(x, y, rs + 4)} ${circ(x, y, rs + 10)}" fill="none" stroke="${ONID}" stroke-width="3" opacity=".7"/>`).join("")}</g>` : ""}</g></g>`,
    js: (at, dur = 0.12) => `      tl.to([${cs.map((_, i) => `"#${p}-m${i}"`).join(", ")}], { attr: { r: ${rs} }, duration: ${dur}, ease: "power2.out" }, ${at});
      tl.to([${cs.map((_, i) => `"#${p}-r${i}"`).join(", ")}], { attr: { r: ${rs + 14} }, duration: ${dur}, ease: "power2.out" }, ${at});
      tl.to([${cs.map((_, i) => `"#${p}-n${i}"`).join(", ")}], { attr: { r: ${rs} }, duration: ${dur}, ease: "power2.out" }, ${at});` +
      (rings ? `\n      tl.to("#${p}-rg", { opacity: 1, duration: ${dur} }, ${at});` : ""),
    reset: (at) => `      tl.set([${cs.map((_, i) => `"#${p}-m${i}", "#${p}-r${i}", "#${p}-n${i}"`).join(", ")}], { attr: { r: 0 } }, ${at});` + (rings ? `\n      tl.set("#${p}-rg", { opacity: 0 }, ${at});` : ""),
  };
};
{
  const p = "matrose";
  const [s, d] = S(p);
  const B = BITE("matrose-b", 16, 96, 26, "#F6EBD2", false);
  const BIT = SV(160, 190, `<defs>${B.defs}</defs><g mask="url(#matrose-b-mk)">${inner(BULBSV())}</g>${B.rim}`);
  const CRUMB = SV(30, 30, `<path d="M6 10 L20 4 L26 18 L12 26 Z" fill="#F6EBD2" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`);
  const FISH = `<path d="M150 120 C170 96 214 96 236 120 C214 144 170 144 150 120 Z" fill="#9FC3E8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M150 120 L128 102 V138 Z" fill="#9FC3E8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(220, 116, 5)}" fill="${K}"/>`;
  const THINK = SV(300, 260, `<path d="${circ(250, 18, 9)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="${circ(226, 44, 14)}" fill="#fff" stroke="${K}" stroke-width="5"/>
    <path d="M60 110 Q40 70 84 62 Q100 30 144 46 Q180 30 204 62 Q252 62 244 110 Q272 150 232 184 Q220 228 170 216 Q140 246 104 220 Q56 230 52 188 Q14 160 60 110 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    ${nest(58, 74, 96, 114, 160, 190, ONIONSV())}<g transform="translate(-6 30)">${FISH}</g>`);
  scenes.push(scene(p, "Matrosenmuetze mit Baendern huepft, Tulpenzwiebel bekommt einen Biss, Denkblase mit Kuechenzwiebel und Fisch", s, d,
    `#matrose-cp{${abs(140, 800, 340, 240)}transform-origin:50% 100%;}
     #matrose-bu{${abs(560, 920, 260, 309)}transform-origin:50% 100%;}
     .matrose-cr{position:absolute;width:30px;height:30px;left:560px;top:1010px;}
     #matrose-th{${abs(150, 1060, 300, 260)}transform-origin:85% 0%;}`,
    `      <div id="matrose-cp" class="matrose-stk">${CAP("matrose")}</div>
      <div id="matrose-th" class="matrose-stk">${THINK}</div>
      <div id="matrose-bu" class="matrose-stk">${BIT}</div>
${[0, 1, 2].map((i) => `      <div id="matrose-k${i}" class="matrose-cr">${CRUMB}</div>`).join("\n")}`,
    `${pop("#matrose-cp", 0, 0.75, 0.3, -10, -40)}
${pop("#matrose-bu", 0.05, 0.8, 0.3)}
${popWhole("#matrose-th", 0.35)}
${loopKF("#matrose-th", "{ y: [0, -8, 0] }", 0.6, f2(d - 0.7), 0.8)}
${loopKF("#matrose-cp", "{ y: [0, -30, 0], rotation: [0, -5, 0] }", 0.35, f2(d - 0.45), 0.6)}
      gsap.set("#matrose-rb", { svgOrigin: "240 120" });
${loopKF("#matrose-rb", "{ rotation: [0, 8, 0, -4, 0] }", 0.3, f2(d - 0.4), 0.5)}
${B.js(0.75)}
      tl.to("#matrose-bu", { keyframes: { x: [0, 10, 0], rotation: [0, 4, 0] }, duration: 0.25, ease: "none" }, 0.75);
${[0, 1, 2].map((i) => `      tl.fromTo("#matrose-k${i}", { x: 0, y: 0, opacity: 0, rotation: 0 }, { keyframes: { x: [0, ${-40 - i * 30}, ${-70 - i * 40}], y: [0, ${-60 + i * 30}, ${80 + i * 40}], opacity: [1, 1, 0] }, rotation: ${120 + i * 60}, duration: 0.6, ease: "none", immediateRender: true }, ${f2(0.78 + i * 0.04)});`).join("\n")}
${loopKF("#matrose-bu", "{ rotation: [0, -2, 0, 2, 0] }", 1.1, f2(d - 1.2), 1.0)}`));
}

// ================= GITTER: a friendly brick wall with a barred window (round light bars); the sailor cap peeks behind the bars,
// a tiny bitten bulb on the sill (c12) =================
{
  const p = "gitter";
  const [s, d] = S(p);
  const R = mulberry32(28);
  let bricks = "";
  for (let r = 0; r < 9; r++) for (let c = -1; c < 6; c++) { const x = 20 + c * 120 + (r % 2 ? 60 : 0), y = 20 + r * 58; if (x > 600 || x + 110 < 20) continue;
    bricks += `<path d="${rr(Math.max(20, x), y, Math.min(110, 600 - Math.max(20, x), x + 110 - 20), 50, 8)}" fill="${R() < 0.3 ? BRICKD : BRICK}" opacity=".9"/>`; }
  const WALL = SV(620, 560, `<path d="${rr(6, 6, 608, 548, 26)}" fill="#C99460" stroke="${K}" stroke-width="7"/>${bricks}
    <path d="${rr(150, 110, 320, 300, 34)}" fill="#8FB4E8" stroke="${K}" stroke-width="8"/><path d="M170 140 L260 120 M170 180 L300 150" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>
    <g id="gitter-cp">${nest(180, 220, 260, 184, 340, 240, CAP(""))}</g>
    <path d="${[200, 260, 320, 380, 440].map((x) => `M${x - 14} 112 H${x + 14} V408 H${x - 14} Z`).slice(0, 4).join(" ")}" fill="none"/>
    ${[205, 265, 325, 385].map((x, i) => `<path id="gitter-b${i}" d="${rr(x, 108, 30, 304, 15)}" fill="${GREYL}" stroke="${K}" stroke-width="6"/>`).join("")}
    <path d="${rr(150, 236, 320, 26, 13)}" fill="${GREYL}" stroke="${K}" stroke-width="6"/>
    <path d="${rr(126, 404, 368, 34, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
    ${nest(410, 350, 52, 62, 160, 190, BULBSV())}`);
  scenes.push(scene(p, "Comic-Gitterfenster in Ziegelwand, Matrosenmuetze hinter den Staeben", s, d,
    `#gitter-wa{${abs(230, 760, 620, 560)}transform-origin:50% 100%;}`,
    `      <div id="gitter-wa" class="gitter-stk">${WALL}</div>
${SPARKS(p, [[160, 900], [920, 960]], 48)}`,
    `${pop("#gitter-wa", 0, 0.85, 0.3)}
      gsap.set("#gitter-cp", { svgOrigin: "310 404" });
      tl.fromTo("#gitter-cp", { y: 90 }, { y: 0, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.25);
${loopKF("#gitter-cp", "{ rotation: [0, -4, 0, 4, 0], y: [0, -6, 0, -6, 0] }", 0.6, f2(d - 0.7), 1.0)}
${[0, 1, 2, 3].map((i) => `      gsap.set("#gitter-b${i}", { svgOrigin: "${220 + i * 60} 260" });
      tl.to("#gitter-b${i}", { keyframes: { scaleX: [1, 1.2, 0.92, 1] }, duration: 0.3, ease: "none" }, ${f2(0.05 + i * 0.05)});`).join("\n")}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= AKTEN: a hand with a magnifier glides over a shelf of file binders (c13) =================
{
  const p = "akten";
  const [s, d] = S(p);
  const COLS = ["#E8453C", "#3F7D5C", "#4E6FA8", "#D9963A", "#7A3FB0", "#3FB6A8", "#C2503C"];
  const SHELF = SV(800, 360, `${COLS.map((c, i) => nest(30 + i * 106, 20, 92, 306, 90, 300, BINDER(c))).join("")}
    <path d="${rr(6, 320, 788, 34, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>`);
  // a hand (only the hand and a short sleeve, emoji style) holding a magnifier; the handle runs down-right at 45 degrees
  const HAND = SV(460, 460, `<g transform="rotate(45 300 300)">
      <path d="${rr(366, 250, 76, 100, 22)}" fill="${SLEEVE}" stroke="${K}" stroke-width="7"/><path d="M400 262 V338" stroke="#fff" stroke-width="6" opacity=".25" stroke-linecap="round"/>
      <path d="${rr(344, 256, 30, 88, 10)}" fill="#fff" stroke="${K}" stroke-width="6"/>
      <path d="M190 300 H300" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M190 300 H300" stroke="${WOODD}" stroke-width="26" stroke-linecap="round"/>
      <path d="${rr(270, 262, 82, 78, 28)}" fill="${SKIN}" stroke="${K}" stroke-width="7"/>
      <path d="M292 292 V338 M312 292 V338 M332 292 V338" stroke="${SKIND}" stroke-width="5" stroke-linecap="round"/>
      <path d="${ell(296, 266, 30, 14)}" fill="${SKIN}" stroke="${K}" stroke-width="6"/></g>
    <path d="${circ(150, 150, 120)}" fill="#DFF3FF" fill-opacity=".3" stroke="${K}" stroke-width="28"/><path d="${circ(150, 150, 120)}" fill="none" stroke="${STEEL}" stroke-width="14"/>
    <path d="M78 110 Q100 66 150 54" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".7"/>`);
  scenes.push(scene(p, "Hand mit Lupe gleitet ueber Regal mit Aktenordnern", s, d,
    `#akten-sh{${abs(140, 960, 800, 360)}transform-origin:50% 100%;}
     #akten-hd{${abs(120, 700, 460, 460)}transform-origin:70% 90%;}`,
    `      <div id="akten-sh" class="akten-stk">${SHELF}</div>
      <div id="akten-hd" class="akten-stk">${HAND}</div>`,
    `${pop("#akten-sh", 0, 0.9, 0.25)}
      tl.fromTo("#akten-hd", { x: 20, y: 60, rotation: 0 }, { x: 0, y: 0, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#akten-hd", { x: 340, duration: ${f2(d - 0.55)}, ease: "sine.inOut" }, 0.3);
${loopKF("#akten-hd", "{ y: [0, -18, 0] }", 0.3, f2(d - 0.45), 0.55)}`));
}

// ================= KEINEN (punchline): a round seal stamp comes down on the pamphlet and prints "MYTHOS?" in a red ring; a shake (c14) =================
{
  const p = "keinen";
  const [s, d] = S(p);
  const STAMP = SV(260, 300, `<path d="${circ(130, 50, 40)}" fill="${STAMPR}" stroke="${K}" stroke-width="7"/><path d="M110 34 Q120 22 136 20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>
    <path d="${rr(112, 86, 36, 74, 10)}" fill="${GREYD}" stroke="${K}" stroke-width="7"/>
    <path d="M40 220 Q40 160 130 156 Q220 160 220 220 Z" fill="${STEEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${rr(30, 216, 200, 44, 12)}" fill="${STAMPR}" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Runder Siegelstempel druckt MYTHOS? auf das Flugblatt", s, d,
    `#keinen-pa{${abs(230, 770, 620, 640)}transform-origin:50% 100%;}
     #keinen-st{${abs(410, 760, 260, 300)}transform-origin:50% 100%;}`,
    `      <div id="keinen-pa" class="keinen-stk">${PAMPHLET("keinen")}</div>
${plate("keinen-im", 280, 980, 520, 180, "MYTHOS?", 88, `background:rgba(255,255,255,.88);border-color:${STAMPR};border-width:9px;border-radius:90px;box-shadow:inset 0 0 0 7px rgba(255,255,255,.9), inset 0 0 0 13px ${STAMPR};`, STAMPR)}
      <div id="keinen-st" class="keinen-stk">${STAMP}</div>
${SPARKS(p, [[170, 840], [910, 860], [170, 1330]], 52)}`,
    `${pop("#keinen-pa", 0, 0.9, 0.25)}
      gsap.set("#keinen-im", { rotation: -9, opacity: 0 });
      tl.fromTo("#keinen-st", { y: -40, scale: 0.8, opacity: 0.6 }, { y: 0, scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#keinen-st", { y: 150, duration: 0.12, ease: "power3.in" }, 0.24);
      tl.set("#keinen-im", { opacity: 1 }, 0.36);
      tl.to("#keinen-st", { y: 0, duration: 0.22, ease: "power2.out" }, 0.5);
      tl.to("#keinen-st", { scale: 0.4, opacity: 0, duration: 0.16, ease: "power2.in" }, 0.75);
      tl.to("#keinen-out", { keyframes: { x: [0, -12, 11, -8, 5, 0], rotation: [0, -1.2, 1, -0.6, 0.3, 0] }, duration: 0.42, ease: "none" }, 0.36);
${loopKF("#keinen-im", "{ scale: [1, 1.04, 1] }", 1.0, f2(d - 1.1), 0.6)}
      tl.fromTo([${[0, 1, 2].map((i) => `"#keinen-s${i}"`).join(", ")}], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= FRAGE + loop: a big "?" with tulip, house, coin and bulb circling it; then the hook picture again (c15 + c16) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const ICONS = [[TULIP("", true), 96, 168], [HOUSE("", "bell", HC[2]), 100, 170], [COIN(), 110, 110], [BULBSV(), 96, 114]];
  const OR = 250, OC = [540, 1020];
  const hookIds = [`#${p}-sc`, `#${p}-s0`, `#${p}-s1`, `#${p}-s2`];
  scenes.push(scene(p, "Grosses Fragezeichen, Tulpe, Haus, Muenze und Zwiebel kreisen; Loop", s, d, hookCss(p) + `
     #frage-qm{${abs(450, 860, 180, 252)}transform-origin:50% 100%;}
     #frage-or{${abs(OC[0], OC[1], 0, 0)}}
     .frage-ic{position:absolute;}`,
    hookBody(p) + `
      <div id="frage-qm" class="frage-stk">${QM()}</div>
      <div id="frage-or">
${ICONS.map(([svg, w, h], i) => { const a = (i * Math.PI) / 2 - Math.PI / 4; return `        <div id="frage-i${i}" class="frage-ic frage-stk" style="left:${f1(OR * Math.cos(a) - w / 2)}px;top:${f1(OR * Math.sin(a) - h / 2)}px;width:${w}px;height:${h}px;">${svg}</div>`; }).join("\n")}
      </div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-qm", 0, 0.7, 0.3, 0, 30)}
${loopKF("#frage-qm", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(LOOP - 0.35), 1.1)}
${ICONS.map((_, i) => `      tl.fromTo("#frage-i${i}", { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, ${f2(i * 0.04)});`).join("\n")}
      tl.to("#frage-or", { rotation: 50, duration: ${f2(LOOP - 0.05)}, ease: "none" }, 0);
      tl.to([${ICONS.map((_, i) => `"#frage-i${i}"`).join(", ")}], { rotation: -50, duration: ${f2(LOOP - 0.05)}, ease: "none" }, 0);
      // loop (${LOOP}): hard switch in one frame - "?" and icons gone, hook picture in its frame-0 pose
      tl.set(["#frage-qm", "#frage-or"], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night blue with a few faint dots and small crosses (never behind the caption block) and a floor =================
{
  const RS = mulberry32(28);
  // no detail behind the caption block (x 0-1080, y 220-1000): nothing between the words
  const SQ = Array.from({ length: 90 }, () => [RS() * 1060 + 10, 30 + RS() * 1540, 6 + RS() * 8, 0.08 + RS() * 0.14, RS()]).filter(([, y]) => !(y > 220 && y < 1000));
  const TWC = SQ.filter((_, i) => i % 5 === 0).slice(0, 8);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1230 0%, #121C46 60%, #18265A 100%); }
    #bg-sq, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-sq" width="1080" height="1920" viewBox="0 0 1080 1920">
${SQ.map(([x, y, r, o, k], i) => { const id = TWC.includes(SQ[i]) ? ` id="bg-t${TWC.indexOf(SQ[i])}"` : "";
    return k < 0.5 ? `      <path${id} d="M${f1(x - r)} ${f1(y)} H${f1(x + r)} M${f1(x)} ${f1(y - r)} V${f1(y + r)}" stroke="#7F95D6" stroke-width="3" stroke-linecap="round" opacity="${f2(o)}"/>`
      : `      <circle${id} cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.45)}" fill="${i % 3 === 0 ? "#FFD23F" : "#7F95D6"}" opacity="${f2(o)}"/>`; }).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1590 H1080 V1920 H0 Z" fill="#1A2350"/>
      <path d="M0 1590 H1080" stroke="#3A4A8E" stroke-width="6"/>
      <path d="${[1660, 1750, 1850].map((y) => `M0 ${y} H1080`).join(" ")} ${[120, 360, 600, 840].map((x) => `M${x} 1590 L${x - 60 + (x - 540) * 0.3} 1920`).join(" ")}" stroke="#222C5E" stroke-width="5"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // a few marks glow softly: whole periods over the film, so the last frame leads straight back into frame 0
${TWC.map((_, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(TWC[i][3])} }, { opacity: ${f2(TWC[i][3] * 2.2)}, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit,
// "Februar 1637", stay together). "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption
// word (not in the 6-word limit), but its words count for the reading time.
// Fixed word gap: ONE source - every word box has GAPW/2 margins (each word is an inline-block, no text spaces between word boxes;
// "~" is a box of exactly GAPW). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
const HOOKW = ["#1637", "/", "Eine", "*TULPE", "/", "für", "ein", "*HAUS?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Holland,", "1637.", "/", "Fast", "400~Jahre", "her."] },
  { id: "c03", words: ["Gestreifte", "Tulpen", "/", "sind", "der", "Hit."] },
  { id: "c04", words: ["Die", "Streifen?", "/", "Ein", "*VIRUS!"] },
  { id: "c05", words: ["Die", "Preise", "steigen", "/", "und", "steigen."] },
  { id: "c06", words: ["Tulpenzwiebeln:", "/", "bis", "5.000~Gulden."] },
  { id: "c07", words: ["So", "viel", "wie", "ein", "/", "schönes", "*HAUS!"] },
  { id: "c08", words: ["Februar~1637:", "/", "Keiner", "will", "/", "mehr", "*KAUFEN."] },
  { id: "c09", words: ["Die", "Preise", "/", "*STÜRZEN", "ab."] },
  { id: "c10", words: ["Später", "hieß", "es:", "/", "Viele", "waren", "/", "*PLEITE!"] },
  { id: "c11", words: ["Angeblich", "aß", "ein", "/", "Matrose", "eine", "/", `*{${process.env.KWZ || 118}}TULPENZWIEBEL.`] },
  { id: "c12", words: ["Und", "kam", "ins", "/", "*GEFÄNGNIS!"] },
  { id: "c13", words: ["Eine", "Historikerin", "/", "hat", "nachgeprüft."] },
  { id: "c14", words: ["Pleitefälle?", "/", "Sie", "fand", "/", "!KEINEN."], shake: "y" },
  { id: "c15", words: ["Zu", "schön,", "um", "/", "*WAHR", "zu", "sein?"], hard: true },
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
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, `<span class="sp" style="display:inline-block;width:${GAPW}px;"></span>`);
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
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${cs}" data-duration="${cd}" data-track-index="${track}" data-layout-allow-overlap>${inner}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") {
      bw += w.slice(1).split(/[ ~]/).length;
      if (!c.still && !c.loop) { const at = f2(c.s - LEAD); capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${at});\n`; full = Math.max(full, at + KD); n++; }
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
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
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
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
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

// ================= Klotz (rig from Folge 1-27 at his usual place; gag: he guards ONE tulip bulb in a mini safe; at the end he bites a
// "bulb" from the safe - a kitchen onion - and gets tears in his wide-open eyes) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // guarding his safe: pupils to the safe (left/down), brows a little lowered at the inner ends (determined), small mouth, eyes open
  guard:      { eye: 1.06, ps: 1.0, px: -18, py: 8, bL: -10, bR: -10, tL: 8, tR: 8, mx: 0.35, my: 0.25, g: 0, aR: -30, aL: 45 },
  // worried: brows' inner ends up, a small "o", eyes wide open
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // relieved: soft grin, relaxed brows
  relieved:   { eye: 1.04, ps: 1, px: 0, py: -4, bL: -10, bR: -10, tL: -6, tR: -6, mx: 0, my: 0, g: 1, gs: 0.85, aR: -30, aL: 30 },
  // hungry: looks at the "bulb" in his right hand, mouth open
  hungry:     { eye: 1.08, ps: 1.0, px: 14, py: 4, bL: -14, bR: -14, tL: -2, tR: -2, mx: 0.8, my: 0.9, g: 0, aR: -50, aL: 30 },
  // teary: brows' inner ends up, a frown, eyes WIDE open (wet), tears run
  teary:      { eye: 1.1, ps: 0.85, px: 0, py: 6, bL: -16, bR: -16, tL: -16, tR: -16, mx: 0, my: 0, g: 0, fr: 1, aR: -50, aL: 30 },
};
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
let kJs = "";
let prevAR = null;
const setMood = (m, t, dur, hold = false) => {
  const p = { ...M[m], ...(hold ? { aL: 60 } : {}) };
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g || p.fr ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
      tl.to("#k-frown", { opacity: ${p.fr ? 1 : 0}, ${o} }, ${t});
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
      tl.set("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g || p.fr ? 0 : 1} }, ${t});
      tl.set("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g} }, ${t});
      tl.set("#k-frown", { opacity: ${p.fr ? 1 : 0} }, ${t});
      tl.set("#k-armL", { rotation: ${p.aL} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};

// eyes always open: no mood closes the lids.
const LOOPK = C.c16[0];
const SAFE_T = f2(C.c05[0] + 0.35);      // the mini safe pops up at his left side
const SOPEN_T = f2(SAFE_T + 0.4);       // its door opens: ONE tulip bulb inside, it glints ...
const SSHUT_T = f2(SOPEN_T + 0.75);     // ... and he shuts it again, guarding
const PEEK_T = f2(C.c09[0] + 0.3);      // prices crash: he hugs/pats the safe (the safe hops), worried
const RELIEF_T = f2(C.c14[0] + 0.55);   // "KEINEN": he breathes out (a small puff), relieved
const SOPEN2_T = f2(C.c15[0] + 0.2);    // the end: he opens the safe again ...
const ONION_T = f2(SOPEN2_T + 0.2);     // ... a "bulb" flies into his right hand (it is a golden kitchen onion)
const BITE_T = f2(ONION_T + 0.55);      // he bites it: white rings at the bite
const TEARS_T = f2(BITE_T + 0.25);      // tears in his wide-open eyes, tears run down
const OFF_T = f2(LOOPK - 0.62);         // soft loop end: onion and safe fall out of the picture ...
const SOFT_T = f2(LOOPK - 0.5);         // ... tears fade and his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "wow"], [C.c04[0], "curious"], [C.c05[0], "surprised"], [SAFE_T, "guard"], [C.c06[0], "wow"],
  [f2(C.c06[0] + 1.2), "guard"], [C.c07[0], "impressed"], [C.c08[0], "curious"], [C.c09[0], "worried"], [C.c10[0], "shock"],
  [C.c11[0], "surprised"], [C.c12[0], "wow"], [C.c13[0], "curious"], [C.c14[0], "look"], [RELIEF_T, "relieved"], [C.c15[0], "happy"],
  [ONION_T, "hungry"], [TEARS_T, "teary"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const HOLD = (t) => t >= SAFE_T && t < OFF_T && t < ONION_T; // while the safe stands beside him his left arm rests on it
export const KLOTZ_INFO = { SAFE_T, SOPEN_T, SSHUT_T, PEEK_T, RELIEF_T, SOPEN2_T, ONION_T, BITE_T, TEARS_T, OFF_T, SOFT_T, LOOPK,
  PLATE_TIMES: [f2(SOPEN_T + 0.3), f2(BITE_T + 0.4)],
  EXEMPT: { "k-onion": [[ONION_T, LOOPK]] } };

// the mini safe (viewBox 130 x 130): steel body, dark inside with ONE tulip bulb (and a glint), a door with dial and handle
// (group k-sdoor, svgOrigin 16 61 = its hinge)
const KSAFE = SV(130, 130, `<path d="${rr(14, 118, 26, 12, 4)} ${rr(90, 118, 26, 12, 4)}" fill="${STEELD}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(4, 4, 122, 118, 14)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(16, 16, 98, 90, 8)}" fill="#1B2350" stroke="${K}" stroke-width="4"/>
  ${nest(40, 30, 50, 60, 160, 190, BULBSV())}
  <g id="k-sglint">${nest(78, 22, 26, 26, 100, 100, SPARK(YEL))}</g>
  <g id="k-sdoor"><path d="${rr(16, 16, 98, 90, 8)}" fill="#AEB8D2" stroke="${K}" stroke-width="5"/>
    <path d="${circ(66, 58, 21)}" fill="${GREYL}" stroke="${K}" stroke-width="5"/><path d="M66 40 V48 M84 58 H76 M66 76 V68 M48 58 H56" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <path d="M66 58 L76 48" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    <path d="${rr(92, 46, 12, 26, 6)}" fill="${STEELD}" stroke="${K}" stroke-width="4"/>
    <path d="${rr(10, 26, 12, 16, 4)} ${rr(10, 80, 12, 16, 4)}" fill="${STEELD}" stroke="${K}" stroke-width="4"/></g>`);
// the kitchen onion (viewBox 160 x 190) with its bite: golden, darker shell rings, a dry neck; the bite shows white rings
const OB = BITE("k-ob", 18, 104, 24, "#FFFDF2", true, ONIONP);
const KONION = SV(160, 190, `<defs>${OB.defs}</defs><g mask="url(#k-ob-mk)">
  <path d="M60 180 L54 190 M72 182 L70 190 M88 182 L90 190 M100 180 L106 190" stroke="#E8D5B0" stroke-width="5" stroke-linecap="round"/>
  <path d="${ONIONP}" fill="${ONI}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M80 36 C46 62 36 140 64 178 M80 36 C114 62 124 140 96 178 M80 36 C70 80 70 140 80 180" fill="none" stroke="${ONID}" stroke-width="4" stroke-linecap="round"/>
  <path d="M40 86 Q48 62 64 52" fill="none" stroke="${ONIL}" stroke-width="8" stroke-linecap="round" opacity=".8"/></g>${OB.rim}
  <path d="M70 36 C72 22 76 12 80 2 C84 12 88 22 90 36 Z" fill="#D8B070" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-puff", { svgOrigin: "200 232", opacity: 0, scale: 0.5, x: 0 });
      gsap.set(["#k-wetL", "#k-wetR"], { opacity: 0 }); gsap.set("#k-tears", { opacity: 0 }); gsap.set(["#k-tearL", "#k-tearR"], { y: 0, opacity: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set(["#k-footL", "#k-footR"], { y: 0 });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set(["#k-safe", "#k-onion"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set("#k-safe", { transformOrigin: "50% 100%" }); gsap.set("#k-onion", { transformOrigin: "50% 50%" });
      gsap.set("#k-sdoor", { svgOrigin: "16 61", scaleX: 1 }); gsap.set("#k-sglint", { svgOrigin: "91 35", scale: 0, opacity: 0 });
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
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22, HOLD(t));
}
kJs += `      // GAG 1 (${SAFE_T}): a mini safe pops up at his left side; (${SOPEN_T}) the door opens: ONE tulip bulb, it glints; (${SSHUT_T}) shut
      tl.fromTo("#k-safe", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: false }, ${SAFE_T});
      tl.to("#k-sdoor", { scaleX: 0.12, duration: 0.2, ease: "power2.inOut" }, ${SOPEN_T});
      tl.to("#k-sglint", { keyframes: { scale: [0, 1.3, 0.9, 1.2, 0], opacity: [1, 1, 1, 1, 0], rotation: [0, 45, 90, 135, 180] }, duration: 0.6, ease: "none" }, ${f2(SOPEN_T + 0.12)});
      tl.to("#k-sdoor", { scaleX: 1, duration: 0.15, ease: "power2.in" }, ${SSHUT_T});
      tl.to("#k-safe", { keyframes: { y: [0, -8, 0] }, duration: 0.18, ease: "none" }, ${f2(SSHUT_T + 0.15)});
      // (${PEEK_T}) prices crash: the safe hops twice under his patting arm, a sweat drop
      tl.to("#k-safe", { keyframes: { y: [0, -10, 0, -6, 0] }, duration: 0.5, ease: "none" }, ${PEEK_T});
      tl.to("#k-armL", { keyframes: { rotation: [60, 70, 60, 70, 60] }, duration: 0.5, ease: "none" }, ${PEEK_T});
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(PEEK_T + 0.1)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(PEEK_T + 0.9)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(PEEK_T + 1.55)});
      // (${RELIEF_T}) "KEINEN": he breathes out - a small puff drifts from his mouth, his body sinks a little
      tl.fromTo("#k-puff", { opacity: 0, scale: 0.5, x: 0 }, { keyframes: { opacity: [0, 1, 1, 0], scale: [0.5, 1, 1.1, 1.2], x: [0, 8, 14, 20] }, duration: 0.9, ease: "none", immediateRender: false }, ${RELIEF_T});
      tl.to("#k-body", { keyframes: { scaleY: [1, 0.95, 1], scaleX: [1, 1.03, 1] }, duration: 0.6, ease: "sine.inOut" }, ${RELIEF_T});
      // GAG 2 (${SOPEN2_T}): he opens the safe again; (${ONION_T}) a "bulb" flies into his right hand - a golden kitchen onion ...
      tl.to("#k-sdoor", { scaleX: 0.12, duration: 0.18, ease: "power2.inOut" }, ${SOPEN2_T});
      tl.set("#k-onion", { opacity: 1, x: -315, y: 26, scale: 0.4, rotation: 0 }, ${ONION_T});
      tl.to("#k-onion", { keyframes: { x: [-315, -160, 0], y: [26, -120, 0], scale: [0.4, 0.8, 1], rotation: [0, -120, -360] }, duration: 0.4, ease: "none" }, ${ONION_T});
      tl.set("#k-onion", { rotation: 0 }, ${f2(ONION_T + 0.41)});
      tl.to("#k-sdoor", { scaleX: 1, duration: 0.15, ease: "power2.in" }, ${f2(ONION_T + 0.3)});
      // ... (${BITE_T}) he bites: the onion goes to his mouth, a chomp, white rings at the bite
      tl.to("#k-onion", { keyframes: { x: [0, -24, -24, 0] }, duration: 0.4, ease: "none" }, ${f2(BITE_T - 0.12)});
      tl.to("#k-mouth", { keyframes: { scaleY: [0.9, 0.15, 0.9, 0.2] }, duration: 0.24, ease: "none" }, ${f2(BITE_T - 0.06)});
${OB.js(BITE_T, 0.08)}
      // (${TEARS_T}) tears in his wide-open eyes; drops run down his cheeks
      tl.to(["#k-wetL", "#k-wetR"], { opacity: 0.9, duration: 0.25 }, ${TEARS_T});
      tl.set("#k-tears", { opacity: 1 }, ${TEARS_T});
      tl.fromTo(["#k-tearL", "#k-tearR"], { y: 0, opacity: 1 }, { y: 46, opacity: 0, duration: 0.42, ease: "power1.in", repeat: ${Math.max(1, Math.floor((SOFT_T - TEARS_T) / 0.42)) - 1}, immediateRender: false }, ${TEARS_T});
      tl.to("#k-body", { keyframes: { x: [0, -3, 3, -3, 3, 0] }, duration: 0.5, ease: "none" }, ${f2(TEARS_T + 0.05)});
      // soft loop end: (${OFF_T}) the onion and the safe fall out of the picture at the bottom; (${SOFT_T}) tears fade, frame-0 face
      tl.to("#k-onion", { keyframes: { y: [0, -30, 420], x: [0, -10, -30], rotation: [0, -30, -160] }, duration: 0.45, ease: "power1.in" }, ${OFF_T});
      tl.to("#k-safe", { y: 400, duration: 0.42, ease: "power2.in" }, ${f2(OFF_T + 0.05)});
      tl.to(["#k-wetL", "#k-wetR", "#k-tears"], { opacity: 0, duration: 0.3 }, ${SOFT_T});
      // loop (${LOOPK}): no props; frame-0 amazed pose - the face already eased there from ${SOFT_T}; this frame only pins it
      tl.set(["#k-safe", "#k-onion"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
${OB.reset(LOOPK)}
      tl.set("#k-sdoor", { scaleX: 1 }, ${LOOPK});
      tl.set(["#k-wetL", "#k-wetR", "#k-tears"], { opacity: 0 }, ${LOOPK}); tl.set(["#k-tearL", "#k-tearR"], { y: 0, opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK}); tl.set("#k-puff", { opacity: 0, scale: 0.5, x: 0 }, ${LOOPK});
      tl.set(["#k-footL", "#k-footR"], { y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       mini safe at his left side x 520-650 / y 1636-1766, onion in his right hand x 850-950 / y 1640-1759. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-safe { left: -180px; top: 156px; width: 130px; height: 130px; }
    #k-onion { left: 150px; top: 160px; width: 100px; height: 119px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-safe" class="k-prop">${KSAFE}</div>
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-onion" class="k-prop">${KONION}</div>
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
  [0.0, "impact", 0.2], [0.3, "boing", 0.14], [0.35, "chime", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.22], ...[0, 1, 2, 3].map((i) => [c("c02") + i * 0.06, "pop1", 0.14]), [c("c02") + 0.1, "wave", 0.22], ...[0, 1, 2, 3].map((i) => [c("c02") + 0.6 + i * 0.22, "blip", 0.08]),
  [c("c03"), "pop2", 0.22], [c("c03") + 0.05, "grow", 0.22], [c("c03") + 0.45, "sparkle", 0.15], [c("c03") + 0.6, "twinkle", 0.12],
  [c("c04") - 0.05, "whoosh2", 0.2], [c("c04") + 0.45, "plop", 0.25], [c("c04") + 0.5, "boing", 0.08],
  [c("c05"), "rise", 0.18], ...[0, 1, 2].map((i) => [c("c05") + 0.15 + i * 0.25, "coins", 0.2]), [SAFE_T, "thump", 0.18], [SOPEN_T, "latch", 0.25], [SOPEN_T + 0.15, "sparkle", 0.12], [SSHUT_T, "latch", 0.22],
  [c("c06"), "pop2", 0.22], [c("c06") + 0.02, "glass", 0.18], [c("c06") + 0.25, "glow", 0.14], [c("c06") + 0.55, "coin", 0.22], [c("c06") + 0.6, "ding", 0.16],
  [c("c07"), "pop1", 0.2], [c("c07") + 0.42, "thump", 0.2], [c("c07") + 0.5, "creak", 0.16], [c("c07") + 1.4, "chime", 0.13],
  [c("c08"), "paper", 0.2], [c("c08") + 0.45, "handbell", 0.25], [c("c08") + 1.4, "handbell", 0.18], [c("c08") + 0.6, "rustle", 0.12],
  [c("c09") - 0.05, "whoosh1", 0.2], [c("c09"), "rise", 0.12], [c("c09") + 0.45, "whistle", 0.22], ...[0, 1, 2].map((i) => [c("c09") + 0.95 + i * 0.22, "coin", 0.14]), [PEEK_T, "hop", 0.12],
  [c("c10"), "paper", 0.25], [c("c10") + 0.45, "pop2", 0.18], [c("c10") + 0.7, "boing", 0.12], [c("c10") + 0.85, "boing", 0.1],
  [c("c11"), "pop1", 0.22], [c("c11") + 0.35, "hop", 0.1], [c("c11") + 0.95, "hop", 0.1], [c("c11") + 0.75, "crunch", 0.32],
  [c("c12") - 0.05, "whoosh2", 0.2], [c("c12") + 0.05, "clang", 0.2], [c("c12") + 0.25, "plop", 0.14],
  [c("c13"), "pop2", 0.2], [c("c13") + 0.3, "rustle", 0.14], [c("c13") + 1.0, "blip", 0.08],
  [PUNCH_T - 0.05, "whoosh1", 0.22], [PUNCH_T + 0.34, "stamp", 0.4], [PUNCH_T + 0.36, "impact", 0.16], [RELIEF_T, "sigh", 0.22], [PUNCH_T + 0.5, "sparkle", 0.14], [PUNCH_T + 1.4, "cheer", 0.18],
  [c("c15"), "pop2", 0.24], [SOPEN2_T, "latch", 0.22], [ONION_T, "jump", 0.14], [BITE_T, "crunch", 0.4], [TEARS_T + 0.1, "sniff", 0.22], [TEARS_T + 0.6, "sniff", 0.18],
  [OFF_T + 0.1, "fall", 0.1], [LOOPK - 0.15, "whoosh2", 0.24], [LOOPK, "impact", 0.18], [LOOPK + 0.3, "boing", 0.12],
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
