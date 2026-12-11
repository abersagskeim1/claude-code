// Generator for Folge 25 "Die erste Webcam filmte Kaffee" (1991; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-24 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside or after numbers is its own element, plates for platefit, counters/plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop,
// every new scene is visible in its first frame, number and unit ("128 × 128 Pixel", "3.350 Pfund") stay together (protected space),
// the first word of every caption comes ~2 frames before its cut, the old one is gone just before, no dimming at a scene exit.
// New in Folge 25 (all own flat drawings, no photo, no copy of known photos of the pot, no logos, no crests):
// a beige 90s CRT monitor with a greenish-grey pixel picture of a coffee pot, a lab corridor with a plain text sign "CAMBRIDGE",
// a glass carafe (black lid, handle, spout, brown coffee, steam) on a warming plate, researchers only as mugs with steam,
// a staircase with a dotted arrow, a camera on a tripod with a red REC dot (box body, short wide lens), three CRTs,
// a 16 x 16 pixel picture with the plate "128 × 128", a green check, a globe with own abstract land blobs (no real map),
// mini monitors orbiting the globe, a trophy with a star, a wooden auction gavel with the plain text plate "eBay",
// stacks of gold coins with a drawn "£", the pot flying along a dotted trail to an arrow + plate "DEUTSCHLAND" (no map, no flag),
// a comment bubble. Klotz gag: he runs (on the spot) with his mug to the pot - empty, he sags (disappointed, eyes open);
// later he films his own mug with a cardboard camera and at the end waves into it. At the loop mug and camera are gone,
// frame-0 amazed pose. Klotz stays at x 700-960, y 1480-1766.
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
const BEIGE = "#E6DABD", BEIGED = "#B8A783", BEIGEL = "#F5EEDB", SCR = "#122019";
const PIXC = ["#16211B", "#41564A", "#86A091", "#D3E5D6"]; // greenish-grey monitor tones (dark -> light)
const GLASS = "#DDF1FF", COFFEE = "#6B3A1E", COFFEEL = "#9A5E35", BLACKP = "#2B2D36", BLACKL = "#4A4D5C";
const PLATEC = "#8E95A8", PLATED = "#5F6680", HOT = "#FF5A3C";
const CAMB = "#5C6378", CAMBL = "#7D86A0", LENS = "#9FD3FF";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const GOLD = "#FFC93C", GOLDD = "#C98A14", GOLDL = "#FFE7A0";
const GREEN = "#2FBF71", OCEAN = "#3A7BEF", OCEAND = "#2A5BC0", LAND = "#4CC38A", LANDD = "#2E9A66";
const CARD = "#D19A5C", CARDD = "#A16E36", CARDL = "#E8BE86";
const MUGR = "#FF6B6B", MUGB = "#5B8FE8", MUGK = "#2EC4B6";
const WALL = "#5A6F96", WALLD = "#45587F", FLOOR = "#3B456E", CEIL = "#2C3560", DOOR = "#B07A45", DOORD = "#7E5228";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.2], ["c03", 2.3], ["c04", 2.3], ["c05", 1.8], ["c06", 2.3], ["c07", 2.3], ["c08", 2.7], ["c09", 2.7],
  ["c10", 2.3], ["c11", 2.7], ["c12", 2.3], ["c13", 2.1], ["c14", 1.8], ["c15", 2.9], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, labor: C.c02, kanne: C.c03, weg: C.c04, leer: C.c05, kamera: C.c06, monitore: C.c07, pixel: C.c08, blick: C.c09,
  internet: C.c10, welt: C.c11, pokal: C.c12, auktion: C.c13, pfund: C.c14, spiegel: C.c15, frage: [C.c16[0], DUR],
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
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`)
  .replace(/(\d)\.(?!\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 0 0 ${g}em;">.</span>`);
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "", ff) => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col, ff)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or sign, badge) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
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
// --- the pixel picture of the coffee pot (N x N cells, 4 greenish-grey tones), level 0 (empty) .. 1 (full) ---
// shape in unit coordinates: a glass carafe with a black lid + collar, a spout on the left, a handle on the right, on a warming plate.
function potTone(u, v, level, R) {
  const c = 0.44;
  if (v >= 0.86 && v < 0.93 && u > 0.12 && u < 0.78) return v < 0.885 ? 3 : 1;           // warming plate
  if (v >= 0.93 && v < 0.97 && u > 0.08 && u < 0.82) return 1;
  // handle (black ring on the right)
  { const dx = (u - (c + 0.25)) / 0.13, dy = (v - 0.6) / 0.16, r = Math.hypot(dx, dy); if (u > c + 0.19 && r < 1 && r > 0.45) return 0; }
  if (v >= 0.42 && v < 0.86) {
    const k = Math.min(1, (v - 0.42) / 0.3);
    let hw = 0.13 + 0.14 * Math.sin((k * Math.PI) / 2);
    if (v > 0.78) hw -= (v - 0.78) * 0.9;
    const d = Math.abs(u - c);
    if (d < hw) {
      if (d > hw - 0.065 || v > 0.82) return 0;                                             // glass outline (dark)
      const ly = 0.82 - level * 0.3;
      if (level > 0 && v > ly) return 0;                                                    // coffee (dark)
      if (level > 0 && v > ly - 0.04) return 1;                                             // coffee surface
      return 3;                                                                             // bright empty glass
    }
  }
  if (v >= 0.31 && v < 0.42 && Math.abs(u - c) < 0.15) return 0;                          // collar
  if (v >= 0.33 && v < 0.38 && u > c - 0.24 && u < c - 0.14) return 0;                   // spout
  if (v >= 0.25 && v < 0.31 && Math.abs(u - c) < 0.1) return 0;                           // lid
  if (v >= 0.21 && v < 0.25 && Math.abs(u - c) < 0.04) return 0;                          // knob
  return R() < 0.06 ? 1 : 2;                                                                // background with a light dither
}
// one row = one <g> (for the row-by-row build in c08); same-tone runs merged into one rect
const PIXROWS = (p, N, size, level, seed = 5) => {
  const R = mulberry32(seed), cs = size / N; let s = "";
  for (let j = 0; j < N; j++) {
    let row = "", i = 0;
    const tones = Array.from({ length: N }, (_, ii) => potTone((ii + 0.5) / N, (j + 0.5) / N, level, R));
    while (i < N) { let k = i; while (k + 1 < N && tones[k + 1] === tones[i]) k++; row += `<rect x="${f1(i * cs)}" y="${f1(j * cs)}" width="${f1((k - i + 1) * cs + 0.6)}" height="${f1(cs + 0.6)}" fill="${PIXC[tones[i]]}"/>`; i = k + 1; }
    s += `<g id="${p}-r${j}">${row}</g>`;
  }
  return s;
};
// --- a beige 90s CRT monitor (viewBox 400 x 370); the screen is x 46-354 / y 40-262, the pixel picture a 212 square in it ---
const CRT = (p, screen, o = {}) => SV(400, 370, `<defs><clipPath id="${p}-sc"><path d="${rr(46, 40, 308, 222, 26)}"/></clipPath></defs>
  <path d="M140 300 L260 300 L282 350 Q284 362 272 362 H128 Q116 362 118 350 Z" fill="${BEIGED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(8, 8, 384, 300, 34)}" fill="${BEIGE}" stroke="${K}" stroke-width="8"/>
  <path d="M30 286 H370" stroke="${BEIGED}" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(34, 28, 332, 246, 32)}" fill="${BEIGED}"/>
  <path d="${rr(46, 40, 308, 222, 26)}" fill="${SCR}"/>
  <g clip-path="url(#${p}-sc)"><g id="${p}-on">${screen}</g>
    <path d="${Array.from({ length: 22 }, (_, i) => `M46 ${44 + i * 10} H354`).join(" ")}" stroke="#000" stroke-width="3" opacity=".18"/>
    <rect id="${p}-bar" x="46" y="20" width="308" height="26" fill="#E8FFF0" opacity=".12"/>
    <path d="M70 70 Q90 52 130 50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".22"/></g>
  <path d="${rr(46, 40, 308, 222, 26)}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="${circ(338, 290, 8)}" fill="${o.led || "#3DDC84"}" stroke="${K}" stroke-width="4"/>
  <path d="M260 290 H300" stroke="${BEIGED}" stroke-width="6" stroke-linecap="round"/>`);
const PIXSCREEN = (p, N, level, seed) => `<rect x="46" y="40" width="308" height="222" fill="${PIXC[1]}"/>${nest(94, 45, 212, 212, 212, 212, SV(212, 212, PIXROWS(p, N, 212, level, seed)))}`;
// --- the glass carafe (viewBox 300 x 340): black lid, collar and handle, a spout on the left, brown coffee (level 0..1), a shine ---
const POTBODY = "M100 118 C96 156 42 196 42 262 C42 310 92 328 150 328 C208 328 258 310 258 262 C258 196 204 156 200 118 Z";
const POT = (p, level = 1) => { const ly = f1(318 - level * 150);
  return SV(300, 340, `<defs><clipPath id="${p}-gc"><path d="${POTBODY}"/></clipPath></defs>
  <path d="M206 126 C264 120 286 146 284 196 C282 240 262 262 236 270" fill="none" stroke="${K}" stroke-width="38" stroke-linecap="round"/>
  <path d="M206 126 C264 120 286 146 284 196 C282 240 262 262 236 270" fill="none" stroke="${BLACKP}" stroke-width="22" stroke-linecap="round"/>
  <path d="${POTBODY}" fill="${GLASS}" opacity=".55"/>
  <g clip-path="url(#${p}-gc)"><g id="${p}-cf">${level > 0 ? `<rect x="30" y="${ly}" width="240" height="${f1(340 - ly)}" fill="${COFFEE}"/><path d="${ell(150, ly, 120, 10)}" fill="${COFFEEL}"/>` : ""}</g></g>
  <path d="M74 250 Q72 200 104 164" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/>
  <path d="${POTBODY}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M90 96 L52 86 Q46 92 52 100 L90 114 Z" fill="${BLACKP}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${rr(84, 86, 132, 40, 10)}" fill="${BLACKP}" stroke="${K}" stroke-width="7"/><path d="M96 96 H204" stroke="${BLACKL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M98 88 Q150 40 202 88 Z" fill="${BLACKP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(136, 40, 28, 20, 7)}" fill="${BLACKP}" stroke="${K}" stroke-width="6"/>`); };
// the warming plate (viewBox 340 x 90): a grey box, the dark round heating plate, a red light
const WARM = () => SV(340, 90, `<path d="${ell(170, 22, 120, 12)}" fill="${HOT}" opacity=".35"/>
  <path d="${rr(8, 28, 324, 56, 14)}" fill="${PLATEC}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(40, 14, 260, 22, 9)}" fill="#3A3F50" stroke="${K}" stroke-width="6"/>
  <path d="M30 46 H250" stroke="#B6BCCD" stroke-width="6" stroke-linecap="round"/>
  <path d="${circ(294, 58, 10)}" fill="${HOT}" stroke="${K}" stroke-width="4"/>`);
// steam: three soft wavy lines (each a group for its own loop)
const STEAM = (p, w = 120, h = 90) => SV(w, h, [0, 1, 2].map((i) => { const x = f1(w * (0.25 + i * 0.25));
  return `<g id="${p}-m${i}"><path d="M${x} ${h - 6} q-14 -${f1(h * 0.2)} 0 -${f1(h * 0.4)} t0 -${f1(h * 0.4)}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/></g>`; }).join(""));
const steamLoop = (p, t0, d, ex = "") => [0, 1, 2].map((i) => loopKF(`#${p}-m${i}`, "{ y: [0, -10, 0], opacity: [0.9, 0.35, 0.9] }", f2(t0 + i * 0.12), f2(d - i * 0.12), 0.8 + i * 0.1, ex)).join("\n");
// a mug (viewBox 120 x 110): the researchers are only mugs (no faces, no names)
const MUG = (col, stripe = "#fff") => SV(120, 110, `<path d="M84 38 C112 36 114 78 84 80" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M84 38 C112 36 114 78 84 80" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round"/>
  <path d="${rr(12, 18, 78, 86, 14)}" fill="${col}" stroke="${K}" stroke-width="7"/>
  <path d="M14 46 H88" stroke="${stripe}" stroke-width="10" opacity=".85"/>
  <path d="${ell(51, 20, 37, 7)}" fill="${COFFEE}" stroke="${K}" stroke-width="5"/>
  <path d="M26 62 V88" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>`);
// the camera on a tripod (viewBox 260 x 300, lens to the right): a box body, a short wide lens, a viewfinder, a red REC dot
const CAMERA = (p, flip = false) => SV(260, 300, `<g${flip ? ` transform="matrix(-1 0 0 1 260 0)"` : ""}>
  <path d="M128 172 L66 292 M128 172 L128 296 M128 172 L190 292" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M128 172 L66 292 M128 172 L128 296 M128 172 L190 292" stroke="#8A90A6" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(100, 156, 56, 22, 6)}" fill="#3A3F50" stroke="${K}" stroke-width="6"/>
  <path d="${rr(64, 28, 58, 32, 8)}" fill="${CAMBL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(28, 56, 170, 104, 18)}" fill="${CAMB}" stroke="${K}" stroke-width="7"/>
  <path d="M44 74 H180" stroke="${CAMBL}" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(194, 72, 42, 72, 10)}" fill="#3A3F50" stroke="${K}" stroke-width="7"/>
  <path d="${ell(238, 108, 13, 32)}" fill="${LENS}" stroke="${K}" stroke-width="6"/><path d="M236 92 Q242 100 240 112" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path id="${p}-rg" d="${circ(62, 108, 22)}" fill="${RED}" opacity=".35"/>
  <path id="${p}-rec" d="${circ(62, 108, 13)}" fill="${RED}" stroke="${K}" stroke-width="5"/>
  <path d="M90 130 H170" stroke="#3A3F50" stroke-width="7" stroke-linecap="round"/></g>`);
// a little round "?" in yellow (viewBox 100 x 140)
const QM = () => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${YEL}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
// the globe (viewBox S x S): blue ocean, own abstract land blobs (no real continents) that drift (rotation), grid lines
const BLOBS = (S, ox) => [[0.2, 0.3, 0.14, 0.1], [0.45, 0.62, 0.12, 0.16], [0.72, 0.3, 0.16, 0.09], [0.85, 0.7, 0.1, 0.12], [0.3, 0.82, 0.09, 0.06]]
  .map(([x, y, a, b]) => `<path d="M${f1((x - a) * S + ox)} ${f1(y * S)} C${f1((x - a) * S + ox)} ${f1((y - b * 1.3) * S)} ${f1((x + a * 0.6) * S + ox)} ${f1((y - b * 1.2) * S)} ${f1((x + a) * S + ox)} ${f1((y - b * 0.2) * S)} C${f1((x + a * 1.1) * S + ox)} ${f1((y + b) * S)} ${f1((x - a * 0.4) * S + ox)} ${f1((y + b * 1.3) * S)} ${f1((x - a) * S + ox)} ${f1(y * S)} Z" fill="${LAND}" stroke="${LANDD}" stroke-width="${f1(S * 0.012)}"/>`).join("");
const GLOBE = (p, S) => SV(S, S, `<defs><clipPath id="${p}-gc"><path d="${circ(S / 2, S / 2, S / 2 - 4)}"/></clipPath>
    <radialGradient id="${p}-og" cx="36%" cy="32%" r="75%"><stop offset="0" stop-color="#6FA2FF"/><stop offset=".6" stop-color="${OCEAN}"/><stop offset="1" stop-color="${OCEAND}"/></radialGradient></defs>
  <path d="${circ(S / 2, S / 2, S / 2 + S * 0.05)}" fill="#7FB0FF" opacity=".15"/>
  <path d="${circ(S / 2, S / 2, S / 2 - 4)}" fill="url(#${p}-og)"/>
  <g clip-path="url(#${p}-gc)"><g id="${p}-ld">${BLOBS(S, 0)}${BLOBS(S, S)}</g>
    <path d="${ell(S / 2, S / 2, S * 0.22, S / 2)} ${ell(S / 2, S / 2, S * 0.4, S / 2)} M${S / 2} 0 V${S} M0 ${S / 2} H${S} M0 ${f1(S * 0.27)} H${S} M0 ${f1(S * 0.73)} H${S}" fill="none" stroke="#fff" stroke-width="${f1(S * 0.008)}" opacity=".35"/>
    <path d="${circ(S * 0.62, S * 0.6, S * 0.52)}" fill="#0A1A50" opacity=".18"/></g>
  <path d="M${f1(S * 0.2)} ${f1(S * 0.3)} Q${f1(S * 0.26)} ${f1(S * 0.18)} ${f1(S * 0.38)} ${f1(S * 0.12)}" fill="none" stroke="#fff" stroke-width="${f1(S * 0.025)}" stroke-linecap="round" opacity=".55"/>
  <path d="${circ(S / 2, S / 2, S / 2 - 4)}" fill="none" stroke="${K}" stroke-width="${f1(Math.max(6, S * 0.018))}"/>`);
// a mini monitor (CRT, 400 x 370 viewBox) with a small pixel pot
const MINIMON = (p, seed) => CRT(p, PIXSCREEN(p + "-px", 16, 0.7, seed));
// the trophy (viewBox 320 x 400): gold cup, two handles, a star on the front, a wooden base (no text)
const TROPHY = (p) => SV(320, 400, `<path d="M74 60 C20 60 16 150 92 168" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M74 60 C20 60 16 150 92 168" fill="none" stroke="${GOLD}" stroke-width="15" stroke-linecap="round"/>
  <path d="M246 60 C300 60 304 150 228 168" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M246 60 C300 60 304 150 228 168" fill="none" stroke="${GOLD}" stroke-width="15" stroke-linecap="round"/>
  <path d="${rr(88, 322, 144, 66, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(118, 338, 84, 30, 6)}" fill="${GOLDL}" stroke="${K}" stroke-width="5"/>
  <path d="M132 236 H188 L196 300 Q160 312 124 300 Z" fill="${GOLDD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(106, 294, 108, 32, 10)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/>
  <path d="M60 36 H260 Q262 160 196 214 Q178 236 160 238 Q142 236 124 214 Q58 160 60 36 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(160, 38, 100, 14)}" fill="${GOLDD}" stroke="${K}" stroke-width="7"/>
  <path d="M92 70 Q94 140 128 186" fill="none" stroke="${GOLDL}" stroke-width="12" stroke-linecap="round" opacity=".9"/>
  <g id="${p}-st"><path d="M160 84 L172 114 L204 116 L179 136 L188 168 L160 150 L132 168 L141 136 L116 116 L148 114 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`);
// the auction gavel (viewBox 400 x 280): wooden head on the left with bands, handle to the right (pivot at its end, 388 140)
const GAVEL = () => SV(400, 280, `<path d="${rr(150, 124, 246, 32, 16)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(40, 70, 120, 140, 26)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(28, 86, 24, 108, 8)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(148, 86, 24, 108, 8)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="M70 92 Q66 140 72 188" fill="none" stroke="${WOODL}" stroke-width="10" stroke-linecap="round" opacity=".9"/>
  <path d="M190 132 H370" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".4"/>`);
const BLOCK = () => SV(260, 90, `<path d="${rr(10, 24, 240, 60, 22)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${ell(130, 28, 118, 18)}" fill="${WOOD}" stroke="${K}" stroke-width="6"/>`);
// a podium (viewBox 300 x 300)
const PODIUM = () => SV(300, 300, `<path d="${rr(20, 20, 260, 34, 10)}" fill="${BEIGEL}" stroke="${K}" stroke-width="7"/>
  <path d="M44 54 H256 V262 H44 Z" fill="${BEIGE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 70 V250 M150 70 V250 M216 70 V250" stroke="${BEIGED}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(10, 258, 280, 34, 10)}" fill="${BEIGEL}" stroke="${K}" stroke-width="7"/>`);
// a gold coin seen from the side (viewBox 200 x 80): rim band + face with a drawn "£"
const POUND = (cx, cy, s) => `<path d="M${f1(cx + 10 * s)} ${f1(cy - 16 * s)} Q${f1(cx - 4 * s)} ${f1(cy - 22 * s)} ${f1(cx - 6 * s)} ${f1(cy - 6 * s)} V${f1(cy + 14 * s)} M${f1(cx - 16 * s)} ${f1(cy)} H${f1(cx + 6 * s)} M${f1(cx - 16 * s)} ${f1(cy + 15 * s)} H${f1(cx + 16 * s)}" fill="none" stroke="${GOLDD}" stroke-width="${f1(6 * s)}" stroke-linecap="round" stroke-linejoin="round"/>`;
const COIN = () => SV(200, 80, `<path d="M8 30 V48 A92 26 0 0 0 192 48 V30 Z" fill="${GOLDD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 50 V60 M60 56 V67 M100 58 V69 M140 56 V67 M170 50 V60" stroke="${K}" stroke-width="4" opacity=".5"/>
  <path d="${ell(100, 30, 92, 26)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${ell(100, 30, 70, 18)}" fill="none" stroke="${GOLDD}" stroke-width="4"/>
  <g transform="matrix(1 0 0 0.36 0 19.2)">${POUND(100, 30, 1.3)}</g>`);
// a cardboard box camera for Klotz (viewBox 130 x 100, lens = a cardboard tube to the left, grip point at 122 56): tape, a red dot, no text
// light cardboard camera (viewBox 180 x 138; his hand grips it at 169 77 = 94% 56%): pale cardboard, dark outline, big glass lens on the left
const KCAM = SV(180, 138, `<path d="${rr(6, 44, 46, 56, 8)}" fill="#E2BE84" stroke="${K}" stroke-width="6"/>
  <path d="${ell(10, 72, 10, 26)}" fill="#BFE6FF" stroke="${K}" stroke-width="6"/><path d="${ell(10, 72, 4, 12)}" fill="#5EA8D8"/><path d="M8 58 Q12 54 15 60" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="${rr(50, 26, 124, 96, 12)}" fill="#F2DAAE" stroke="${K}" stroke-width="7"/>
  <path d="M62 50 H160 M62 70 H160 M62 90 H160" stroke="#D9B47C" stroke-width="4" opacity=".8"/>
  <path d="M96 22 L108 126" stroke="#FFF4C8" stroke-width="16"/><path d="M96 22 L108 126" stroke="${K}" stroke-width="2" opacity=".3"/>
  <path d="${rr(70, 6, 48, 24, 6)}" fill="#E2BE84" stroke="${K}" stroke-width="6"/>
  <path d="${circ(150, 46, 10)}" fill="${RED}" stroke="${K}" stroke-width="5"/>`);
// speed lines while he trots (viewBox 330 x 200 = his squash layer from x -60): three behind him, two above the mug
const KLINES = SV(330, 200, `<g stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9">
  <path d="M300 56 H324"/><path d="M294 104 H324"/><path d="M300 152 H324"/>
  <path d="M14 60 Q28 48 42 60"/><path d="M8 96 Q26 82 44 96"/></g>`);
// Klotz's own mug (viewBox 100 x 90, handle on the right; his hand grips it at 84 47)
const KMUG = SV(100, 90, `<path d="M64 26 C94 24 96 68 66 70" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M64 26 C94 24 96 68 66 70" fill="none" stroke="${MUGK}" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(6, 10, 64, 74, 12)}" fill="${MUGK}" stroke="${K}" stroke-width="6"/>
  <path d="M8 40 H68" stroke="${YEL}" stroke-width="9"/>
  <path d="${ell(38, 12, 31, 6)}" fill="#1E7F77" stroke="${K}" stroke-width="5"/>
  <path d="M18 52 V74" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): a CRT with the pixel coffee pot, the camera with the REC dot beside it =================
const hookCss = (p) => `
   #${p}-crt{${abs(100, 890, 540, 500)}transform-origin:50% 100%;}
   #${p}-cam{${abs(690, 912, 270, 312)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-crt" class="${p}-stk">${CRT(p + "-cr", PIXSCREEN(p + "-px", 24, 0.7, 3))}</div>
      <div id="${p}-cam" class="${p}-stk">${CAMERA(p + "-ca", true)}</div>`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  const nb = Math.max(1, Math.round(d / 0.9)), pb = f2(d / nb);
  return `      gsap.set(["#${p}-ca-rec", "#${p}-ca-rg"], { svgOrigin: "62 108" });
${loopKF(`#${p}-ca-rec`, "{ opacity: [1, 0.45, 1] }", t0, d, 1.0, ex)}
${loopKF(`#${p}-ca-rg`, "{ scale: [1, 1.35, 1], opacity: [0.35, 0.1, 0.35] }", t0, d, 1.0, ex)}
${loopKF(`#${p}-crt`, "{ rotation: [0, -1, 0, 1, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-cam`, "{ y: [0, -8, 0] }", t0, d, 1.1, ex)}
      tl.fromTo("#${p}-cr-bar", { y: 0 }, { y: 240, duration: ${pb}, ease: "none", repeat: ${nb - 1}${ex} }, ${t0});`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Roehrenmonitor mit Pixel-Kaffeekanne, Kamera mit REC-Punkt", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= LABOR: a lab corridor (perspective), doors, ceiling lights, a plain text sign "CAMBRIDGE" (c02) =================
{
  const p = "labor";
  const [s, d] = S(p);
  const W = 860, H = 700, bx0 = 320, bx1 = 540, by0 = 200, by1 = 470;
  const lerp = (a, b, k) => a + (b - a) * k;
  // a door on the left / right wall between depth k0..k1 (0 = front edge, 1 = back wall)
  const door = (side, k0, k1, id) => {
    const xf = (k) => side < 0 ? lerp(0, bx0, k) : lerp(W, bx1, k), yt = (k) => lerp(0, by0, k), yb = (k) => lerp(H, by1, k);
    const x0 = xf(k0), x1 = xf(k1), t0 = lerp(yb(k0), yt(k0), 0.78), t1 = lerp(yb(k1), yt(k1), 0.78);
    return `<path id="${id}" d="M${f1(x0)} ${f1(yb(k0))} L${f1(x0)} ${f1(t0)} L${f1(x1)} ${f1(t1)} L${f1(x1)} ${f1(yb(k1))} Z" fill="${DOOR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
      <path d="${circ(lerp(x0, x1, 0.8), lerp(lerp(yb(k0), t0, 0.45), lerp(yb(k1), t1, 0.45), 0.8), 7 - 4 * k0)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`;
  };
  const light = (k0, k1) => { const xl = (k) => lerp(250, bx0 + 40, k), xr = (k) => lerp(W - 250, bx1 - 40, k), y = (k) => lerp(12, by0 - 6, k);
    return `<path d="M${f1(xl(k0))} ${f1(y(k0))} L${f1(xr(k0))} ${f1(y(k0))} L${f1(xr(k1))} ${f1(y(k1))} L${f1(xl(k1))} ${f1(y(k1))} Z" fill="#FFF3C4" stroke="${K}" stroke-width="4"/>`; };
  const COR = SV(W, H, `<defs><clipPath id="${p}-cc"><path d="${rr(4, 4, W - 8, H - 8, 26)}"/></clipPath></defs>
    <g clip-path="url(#${p}-cc)">
    <path d="M0 0 H${W} L${bx1} ${by0} H${bx0} Z" fill="${CEIL}"/>
    <path d="M0 0 L${bx0} ${by0} V${by1} L0 ${H} Z" fill="${WALL}"/>
    <path d="M${W} 0 L${bx1} ${by0} V${by1} L${W} ${H} Z" fill="${WALLD}"/>
    <path d="M0 ${H} L${bx0} ${by1} H${bx1} L${W} ${H} Z" fill="${FLOOR}"/>
    <path d="${[0.2, 0.4, 0.6, 0.8].map((k) => `M${f1(lerp(0, bx0, k))} ${f1(lerp(H, by1, k))} H${f1(lerp(W, bx1, k))}`).join(" ")} M${(bx0 + bx1) / 2} ${by1} L${W / 2} ${H}" stroke="#4E5A8A" stroke-width="5"/>
    <path d="M${bx0} ${by0} H${bx1} V${by1} H${bx0} Z" fill="#6F86B0" stroke="${K}" stroke-width="5"/>
    <path d="M${bx0 + 70} ${by1} V${by0 + 70} H${bx1 - 70} V${by1} Z" fill="${DOOR}" stroke="${K}" stroke-width="5"/>
    <g id="${p}-gl"><path d="M${bx0 + 80} ${by0 + 80} H${bx1 - 80} V${by0 + 140} H${bx0 + 80} Z" fill="#FFF3C4" stroke="${K}" stroke-width="4"/></g>
    ${light(0.12, 0.3)}${light(0.5, 0.64)}${light(0.8, 0.88)}
    ${door(-1, 0.18, 0.42, p + "-d0")}${door(-1, 0.62, 0.76, p + "-d1")}${door(1, 0.3, 0.52, p + "-d2")}${door(1, 0.7, 0.82, p + "-d3")}
    <path d="M0 ${f1(H * 0.62)} L${bx0} ${f1(lerp(by1, by0, 0.38))} M${W} ${f1(H * 0.62)} L${bx1} ${f1(lerp(by1, by0, 0.38))}" stroke="#7E95C0" stroke-width="7" opacity=".7"/>
    </g><path d="${rr(4, 4, W - 8, H - 8, 26)}" fill="none" stroke="${K}" stroke-width="8"/>`);
  scenes.push(scene(p, "Labor-Flur in Perspektive, Tueren, Deckenlampen, Schild CAMBRIDGE", s, d,
    `#labor-co{${abs(130, 690, 820, 668)}transform-origin:50% 30%;}
     #labor-sg{${abs(270, 720, 540, 116)}transform-origin:50% 0%;}`,
    `      <div id="labor-co" class="labor-stk">${COR}</div>
${plate("labor-sg", 270, 720, 540, 116, "CAMBRIDGE", 80)}`,
    `${pop("#labor-co", 0, 0.9, 0.3)}
      tl.fromTo("#labor-co", { scale: 1 }, { scale: 1.03, duration: ${f2(d - 0.4)}, ease: "sine.inOut", immediateRender: false }, 0.3);
${popWhole("#labor-sg", 0.12, -4, 0)}
${loopKF("#labor-sg", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 1.4)}
${loopKF("#labor-gl", "{ opacity: [1, 0.7, 1] }", 0.2, f2(d - 0.3), 0.9)}`));
}

// ================= KANNE: the glass carafe on the warming plate on a counter, two researcher mugs with steam (c03) =================
{
  const p = "kanne";
  const [s, d] = S(p);
  const COUNTER = SV(820, 120, `<path d="${rr(6, 6, 808, 34, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M40 40 H780 V112 H40 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M300 40 V112 M520 40 V112" stroke="${K}" stroke-width="6"/><path d="${rr(150, 64, 60, 12, 6)} ${rr(380, 64, 60, 12, 6)} ${rr(610, 64, 60, 12, 6)}" fill="${WOODD}"/>`);
  scenes.push(scene(p, "Glaskanne auf Waermeplatte, zwei Forscher-Tassen mit Dampf", s, d,
    `#kanne-ct{${abs(130, 1282, 820, 120)}}
     #kanne-wm{${abs(370, 1196, 340, 90)}}
     #kanne-pt{${abs(400, 905, 280, 317)}transform-origin:50% 100%;}
     #kanne-ps{${abs(480, 790, 120, 100)}}
     #kanne-ma{${abs(170, 1152, 150, 137)}transform-origin:50% 100%;}
     #kanne-mb{${abs(760, 1152, 150, 137)}transform-origin:50% 100%;}
     #kanne-sa{${abs(175, 1060, 110, 90)}}
     #kanne-sb{${abs(765, 1060, 110, 90)}}`,
    `      <div id="kanne-ct" class="kanne-stk">${COUNTER}</div>
      <div id="kanne-wm" class="kanne-stk">${WARM()}</div>
      <div id="kanne-pt" class="kanne-stk">${POT("kanne-po", 1)}</div>
      <div id="kanne-ps">${STEAM("kanne-st", 120, 100)}</div>
      <div id="kanne-ma" class="kanne-stk">${MUG(MUGR)}</div>
      <div id="kanne-mb" class="kanne-stk">${MUG(MUGB)}</div>
      <div id="kanne-sa">${STEAM("kanne-sx", 110, 90)}</div>
      <div id="kanne-sb">${STEAM("kanne-sy", 110, 90)}</div>`,
    `${pop("#kanne-pt", 0, 0.8, 0.3)}
${pop("#kanne-ma", 0.1, 0.7, 0.25, 0, 30)}
${pop("#kanne-mb", 0.2, 0.7, 0.25, 0, 30)}
      tl.to("#kanne-ma", { keyframes: { x: [0, 30, 0], y: [0, -24, 0] }, duration: 0.5, ease: "none" }, 0.6);
      tl.to("#kanne-mb", { keyframes: { x: [0, -30, 0], y: [0, -24, 0] }, duration: 0.5, ease: "none" }, 1.0);
      tl.to("#kanne-ma", { keyframes: { x: [0, 30, 0], y: [0, -24, 0] }, duration: 0.5, ease: "none" }, 1.45);
${steamLoop("kanne-st", 0.1, f2(d - 0.2))}
${steamLoop("kanne-sx", 0.3, f2(d - 0.4))}
${steamLoop("kanne-sy", 0.35, f2(d - 0.45))}`));
}

// ================= WEG: a staircase up to the small pot (top left), a dotted arrow climbs it; Klotz runs with his mug (c04) =================
{
  const p = "weg";
  const [s, d] = S(p);
  const st = [[820, 760]]; for (let k = 0; k < 5; k++) { const [x, y] = st[st.length - 1]; st.push([x, y - 124]); st.push([x - 124, y - 124]); }
  const poly = `M820 760 ${st.slice(1).map(([x, y]) => `L${x} ${y}`).join(" ")} L0 140 L0 760 Z`;
  const STAIRS = SV(820, 760, `<path d="${poly}" fill="#4B5A8C" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4].map((k) => `<path d="M${820 - (k + 1) * 124 + 8} ${760 - (k + 1) * 124 + 10} H${820 - k * 124 - 8}" stroke="#7E8FC4" stroke-width="10" stroke-linecap="round"/>`).join("")}
    <path d="M10 150 H190" stroke="#7E8FC4" stroke-width="10" stroke-linecap="round"/>`);
  // dotted arrow along the stairs (12 dots from the bottom right to the landing), the head at the end
  const DOTS = Array.from({ length: 12 }, (_, i) => { const k = i / 11; return [f1(860 - 640 * k), f1(1260 - 470 * k - 50 * Math.sin(Math.PI * k))]; });
  scenes.push(scene(p, "Treppe hoch zur kleinen Kanne, gepunkteter Pfeil", s, d,
    `#weg-tr{${abs(110, 640, 820, 760)}}
     #weg-pt{${abs(150, 612, 150, 170)}transform-origin:50% 100%;}
     #weg-wm{${abs(140, 766, 170, 45)}}
     #weg-q{${abs(318, 600, 70, 98)}transform-origin:50% 100%;}
     .weg-dt{position:absolute;width:34px;height:34px;}
     #weg-ah{${abs(250, 740, 90, 90)}transform-origin:50% 50%;}`,
    `      <div id="weg-tr" class="weg-stk">${STAIRS}</div>
      <div id="weg-wm" class="weg-stk">${WARM()}</div>
      <div id="weg-pt" class="weg-stk">${POT("weg-po", 0.6)}</div>
      <div id="weg-q" class="weg-stk">${QM()}</div>
${DOTS.map(([x, y], i) => `      <div id="weg-d${i}" class="weg-dt" style="left:${f1(x - 17)}px;top:${f1(y - 17)}px;">${SV(34, 34, `<path d="${circ(17, 17, 12)}" fill="${YEL}" stroke="${K}" stroke-width="5"/>`)}</div>`).join("\n")}
      <div id="weg-ah">${SV(90, 90, `<path d="M74 12 L16 40 L58 70 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`)}</div>`,
    `${pop("#weg-tr", 0, 0.92, 0.3)}
${pop("#weg-pt", 0, 0.7, 0.3)}
${DOTS.map((_, i) => `      tl.fromTo("#weg-d${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.07)});`).join("\n")}
      tl.fromTo("#weg-ah", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.15 + 12 * 0.07)});
${popWhole("#weg-q", 1.15, -10, 0)}
${loopKF("#weg-q", "{ rotation: [0, -8, 0, 8, 0] }", 1.45, f2(d - 1.55), 0.7)}
${loopKF("#weg-pt", "{ y: [0, -6, 0] }", 0.4, f2(d - 0.5), 0.8)}`));
}

// ================= LEER: the empty pot tilts to pour - only one single drop falls onto the warming plate (c05) =================
{
  const p = "leer";
  const [s, d] = S(p);
  // spout tip in the pot svg: (52, 93) -> screen (380 + 52 * 320/300, 590 + 93 * 363/340)
  const SX = f1(380 + 52 * 320 / 300), SY = f1(700 + 93 * 363 / 340);
  scenes.push(scene(p, "Leere Kanne kippt, nur ein einziger Tropfen faellt", s, d,
    `#leer-wm{${abs(350, 1034, 380, 100)}}
     #leer-pt{${abs(380, 700, 320, 363)}transform-origin:${f1((SX - 380) / 320 * 100)}% ${f1((SY - 700) / 363 * 100)}%;}
     #leer-dr{${abs(SX - 14, SY - 6, 28, 38)}transform-origin:50% 100%;}`,
    `      <div id="leer-wm" class="leer-stk">${WARM()}</div>
      <div id="leer-dr">${SV(28, 38, `<path d="M14 2 Q26 20 24 28 Q20 36 14 36 Q8 36 4 28 Q2 20 14 2 Z" fill="${COFFEEL}" stroke="${K}" stroke-width="4"/>`)}</div>
      <div id="leer-pt" class="leer-stk">${POT("leer-po", 0)}</div>`,
    `      gsap.set("#leer-dr", { opacity: 0 });
${pop("#leer-pt", 0, 0.85, 0.25)}
      tl.to("#leer-pt", { rotation: -42, duration: 0.3, ease: "power2.inOut" }, 0.26);
      tl.set("#leer-dr", { opacity: 1 }, 0.55);
      tl.fromTo("#leer-dr", { y: 0, scaleY: 1, scaleX: 1 }, { y: ${f1(1056 - SY - 32)}, duration: 0.32, ease: "power2.in", immediateRender: false }, 0.55);
      tl.to("#leer-dr", { keyframes: { scaleY: [1, 0.35], scaleX: [1, 1.8] }, duration: 0.1, ease: "none" }, 0.87);
      tl.to("#leer-dr", { opacity: 0, duration: 0.15, ease: "power1.out" }, 0.98);
      tl.to("#leer-pt", { keyframes: { rotation: [-42, -48, -36, -46, -38, -42] }, duration: 0.5, ease: "none" }, 1.1);`));
}

// ================= KAMERA: the camera on its tripod moves in and aims at the pot (view cone), the REC dot lights up (c06) =================
{
  const p = "kamera";
  const [s, d] = S(p);
  const CONE = SV(440, 340, `<path d="M0 120 L440 10 L440 330 Z" fill="${YEL}" opacity=".22"/><path d="M0 120 L440 10 M0 120 L440 330" stroke="${YEL}" stroke-width="6" stroke-dasharray="18 14" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Kamera auf Stativ faehrt ein, zielt auf die Kanne, REC-Punkt", s, d,
    `#kamera-wm{${abs(620, 1196, 300, 79)}}
     #kamera-pt{${abs(650, 920, 240, 272)}transform-origin:50% 100%;}
     #kamera-cn{${abs(400, 830, 440, 340)}transform-origin:0% 35%;}
     #kamera-ca{${abs(130, 790, 300, 346)}transform-origin:50% 100%;}`,
    `      <div id="kamera-cn">${CONE}</div>
      <div id="kamera-wm" class="kamera-stk">${WARM()}</div>
      <div id="kamera-pt" class="kamera-stk">${POT("kamera-po", 1)}</div>
      <div id="kamera-ca" class="kamera-stk">${CAMERA("kamera-cm")}</div>`,
    `      gsap.set(["#kamera-cm-rec", "#kamera-cm-rg"], { svgOrigin: "62 108" });
      tl.fromTo("#kamera-ca", { x: -40, scale: 0.85, rotation: -6 }, { x: 0, scale: 1, rotation: 0, duration: 0.4, ease: "power3.out", immediateRender: true }, 0);
${pop("#kamera-pt", 0, 0.85, 0.25)}
      tl.fromTo("#kamera-cn", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.55);
      tl.fromTo("#kamera-cm-rec", { fill: "#5A2020" }, { fill: "${RED}", duration: 0.1, ease: "none", immediateRender: true }, 0.5);
      tl.fromTo("#kamera-cm-rg", { opacity: 0 }, { opacity: 0.35, duration: 0.1, ease: "none", immediateRender: true }, 0.5);
${loopKF("#kamera-cm-rg", "{ scale: [1, 1.4, 1], opacity: [0.35, 0.1, 0.35] }", 0.7, f2(d - 0.8), 1.0)}
${loopKF("#kamera-cn", "{ opacity: [1, 0.7, 1] }", 0.95, f2(d - 1.05), 0.8)}`));
}

// ================= MONITORE: three CRTs switch on, each shows the pot; cables run to the camera below (c07) =================
{
  const p = "monitore";
  const [s, d] = S(p);
  const MON = [[110, 640], [410, 600], [710, 640]];
  const CAB = `<svg viewBox="100 0 760 330" width="100%" height="100%" overflow="visible">` + (`<path id="monitore-cb" d="M130 230 C130 300 330 300 410 300 M430 190 V290 M730 230 C730 300 530 300 450 300" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M130 230 C130 300 330 300 410 300 M430 190 V290 M730 230 C730 300 530 300 450 300" fill="none" stroke="#8A90A6" stroke-width="6" stroke-linecap="round"/>`) + `</svg>`;
  scenes.push(scene(p, "Drei Roehrenmonitore schalten ein und zeigen die Kanne, Kabel zur Kamera", s, d,
    MON.map(([x, y], i) => `#monitore-m${i}{${abs(x, y, 260, 240)}transform-origin:50% 100%;}`).join("\n     ") + `
     #monitore-cw{${abs(100, 660, 760, 330)}}
     #monitore-ca{${abs(440, 1040, 200, 231)}transform-origin:50% 100%;}`,
    `      <div id="monitore-cw">${CAB}</div>
${MON.map((_, i) => `      <div id="monitore-m${i}" class="monitore-stk">${CRT(`monitore-c${i}`, PIXSCREEN(`monitore-p${i}`, 20, 0.7, 11 + i))}</div>`).join("\n")}
      <div id="monitore-ca" class="monitore-stk">${CAMERA("monitore-cm")}</div>`,
    `${MON.map((_, i) => `${pop(`#monitore-m${i}`, f2(i * 0.12), 0.7, 0.28)}
      gsap.set("#monitore-c${i}-on", { svgOrigin: "200 151" });
      tl.fromTo("#monitore-c${i}-on", { scaleY: 0.04, opacity: 0.3 }, { scaleY: 1, opacity: 1, duration: 0.22, ease: "power2.out", immediateRender: true }, ${f2(0.35 + i * 0.2)});
${loopKF(`#monitore-m${i}`, "{ y: [0, -6, 0] }", f2(0.9 + i * 0.1), f2(d - 1.0 - i * 0.1), 0.9)}`).join("\n")}
${pop("#monitore-ca", 0, 0.8, 0.25)}
      tl.fromTo("#monitore-cw", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: true }, 0.2);`));
}

// ================= PIXEL: a big 16 x 16 pixel picture builds up row by row, the plate "128 × 128" (c08) =================
{
  const p = "pixel";
  const [s, d] = S(p);
  const N = 24, SZ = 560;
  const FR = SV(SZ + 40, SZ + 40, `<path d="${rr(4, 4, SZ + 32, SZ + 32, 18)}" fill="${BEIGE}" stroke="${K}" stroke-width="8"/>
    <rect x="20" y="20" width="${SZ}" height="${SZ}" fill="${SCR}"/>${nest(20, 20, SZ, SZ, SZ, SZ, SV(SZ, SZ, PIXROWS("pixel-px", N, SZ, 0.7, 21)))}
    <path d="M20 20 H${SZ + 20} V${SZ + 20} H20 Z" fill="none" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Grobes Pixelbild der Kanne baut sich Zeile fuer Zeile auf, Schild 128 x 128", s, d,
    `#pixel-fr{${abs(240, 580, SZ + 40, SZ + 40)}transform-origin:50% 50%;}
     #pixel-pl{${abs(290, 1222, 500, 130)}transform-origin:50% 50%;}`,
    `      <div id="pixel-fr" class="pixel-stk">${FR}</div>
${plate("pixel-pl", 290, 1222, 500, 130, "128&nbsp;×&nbsp;128", 96, `background:${RED};`, "#fff")}`,
    `${pop("#pixel-fr", 0, 0.9, 0.25)}
${Array.from({ length: N }, (_, j) => j ? `      tl.fromTo("#pixel-px-r${j}", { opacity: 0.3 }, { opacity: 1, duration: 0.04, ease: "none", immediateRender: true }, ${f2(0.05 + j * 0.06)});` : "").join("\n")}
${popWhole("#pixel-pl", 1.05, -4, 0)}
${loopKF("#pixel-pl", "{ y: [0, -6, 0] }", 1.35, f2(d - 1.45), 0.9)}
${loopKF("#pixel-fr", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 1.1, f2(d - 1.2), 1.4)}`));
}

// ================= BLICK: the monitor - the pot fills up in pixel steps, the "?" turns into a green check, a mug hops up (c09) =================
{
  const p = "blick";
  const [s, d] = S(p);
  const LV = [0, 0.35, 0.7, 1];
  const SCREEN = LV.map((lv, i) => `<g id="blick-l${i}">${PIXSCREEN(`blick-p${i}`, 20, lv, 7)}</g>`).join("");
  const CHECK = SV(220, 220, `<path d="${circ(110, 110, 100)}" fill="${GREEN}" stroke="${K}" stroke-width="8"/><path d="M60 114 L96 150 L162 76" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 114 L96 150 L162 76" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Monitor: Kanne fuellt sich in Pixelstufen, Fragezeichen wird gruener Haken", s, d,
    `#blick-mo{${abs(120, 640, 560, 518)}transform-origin:50% 100%;}
     #blick-q{${abs(780, 660, 110, 154)}transform-origin:50% 100%;}
     #blick-ck{${abs(730, 650, 210, 210)}transform-origin:50% 50%;}
     #blick-mg{${abs(770, 1040, 170, 156)}transform-origin:50% 100%;}
     #blick-ms{${abs(780, 930, 120, 100)}}`,
    `      <div id="blick-mo" class="blick-stk">${CRT("blick-cr", SCREEN)}</div>
      <div id="blick-q" class="blick-stk">${QM()}</div>
      <div id="blick-ck" class="blick-stk">${CHECK}</div>
      <div id="blick-mg" class="blick-stk">${MUG(MUGR)}</div>
      <div id="blick-ms">${STEAM("blick-st", 120, 100)}</div>`,
    `      gsap.set(["#blick-l1", "#blick-l2", "#blick-l3"], { opacity: 0 }); gsap.set("#blick-ck", { opacity: 0 });
${pop("#blick-mo", 0, 0.85, 0.25)}
${pop("#blick-q", 0, 0.6, 0.25)}
${pop("#blick-mg", 0, 0.7, 0.25, 0, 24)}
${[1, 2, 3].map((i) => `      tl.set("#blick-l${i}", { opacity: 1 }, ${f2(0.45 + i * 0.25)});`).join("\n")}
      tl.to("#blick-q", { scale: 0.2, opacity: 0, duration: 0.12, ease: "power2.in" }, 1.25);
${popWhole("#blick-ck", 1.33, -12, 0)}
${loopKF("#blick-ck", "{ scale: [1, 1.05, 1] }", 1.6, f2(d - 1.7), 0.7)}
${loopKF("#blick-q", "{ rotation: [0, -8, 0, 8, 0] }", 0.3, 0.9, 0.45)}
      tl.to("#blick-mg", { keyframes: { y: [0, -40, 0] }, duration: 0.4, ease: "none" }, 1.45);
${steamLoop("blick-st", 0.2, f2(d - 0.3))}`));
}

// ================= INTERNET: the globe, lines grow out to four small monitors (c10) =================
{
  const p = "internet";
  const [s, d] = S(p);
  const MM = [[110, 650], [790, 650], [110, 1220], [790, 1220]];
  const GC = [540, 1020], GR = 230;
  const LINES = `<svg viewBox="110 650 860 766" width="100%" height="100%" overflow="visible">` + MM.map(([x, y], i) => { const tx = x + 90, ty = y + 83, a = Math.atan2(ty - GC[1], tx - GC[0]);
    const sx = GC[0] + Math.cos(a) * (GR + 6), sy = GC[1] + Math.sin(a) * (GR + 6);
    return `<path id="internet-ln${i}" d="M${f1(sx)} ${f1(sy)} L${f1(tx - Math.cos(a) * 100)} ${f1(ty - Math.sin(a) * 92)}" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="110" fill="none" stroke="${YEL}" stroke-width="10" stroke-linecap="round"/>`; }).join("") + `</svg>`;
  scenes.push(scene(p, "Weltkugel, Linien wachsen zu vier kleinen Monitoren", s, d,
    `#internet-gl{${abs(GC[0] - GR, GC[1] - GR, 2 * GR, 2 * GR)}transform-origin:50% 50%;}
     #internet-lw{${abs(110, 650, 860, 766)}}
     ${MM.map(([x, y], i) => `#internet-m${i}{${abs(x, y, 180, 166)}transform-origin:50% 50%;}`).join("\n     ")}`,
    `      <div id="internet-lw">${LINES}</div>
      <div id="internet-gl" class="internet-stk">${GLOBE("internet-go", 2 * GR)}</div>
${MM.map((_, i) => `      <div id="internet-m${i}" class="internet-stk">${MINIMON(`internet-n${i}`, 31 + i)}</div>`).join("\n")}`,
    `${pop("#internet-gl", 0, 0.8, 0.3)}
      tl.fromTo("#internet-go-ld", { x: 0 }, { x: ${-2 * GR}, duration: ${f2(d * 2.2)}, ease: "none", immediateRender: true }, 0);
${MM.map((_, i) => `      tl.fromTo("#internet-ln${i}", { attr: { "stroke-dashoffset": 110 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.3, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.12)});
      tl.fromTo("#internet-m${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(0.55 + i * 0.12)});
${loopKF(`#internet-m${i}`, "{ y: [0, -8, 0] }", f2(0.85 + i * 0.12), f2(d - 0.95 - i * 0.12), 0.9)}`).join("\n")}`));
}

// ================= WELT: many mini monitors with the pot orbit around the globe (c11) =================
{
  const p = "welt";
  const [s, d] = S(p);
  const n = 8, cx = 540, cy = 1030, rx = 330, ry = 245, W = 130, H = 120, PHI = 0.6;
  const pos = (i, ph) => { const a = (i / n) * 2 * Math.PI + ph; return [cx + rx * Math.cos(a) - W / 2, cy + ry * Math.sin(a) - H / 2]; };
  scenes.push(scene(p, "Acht Mini-Monitore mit der Kanne kreisen um die Weltkugel", s, d,
    `#welt-gl{${abs(cx - 160, cy - 160, 320, 320)}transform-origin:50% 50%;}
     ${Array.from({ length: n }, (_, i) => { const [x, y] = pos(i, 0); return `#welt-m${i}{${abs(f1(x), f1(y), W, H)}transform-origin:50% 50%;}`; }).join("\n     ")}`,
    `      <div id="welt-gl" class="welt-stk">${GLOBE("welt-go", 320)}</div>
${Array.from({ length: n }, (_, i) => `      <div id="welt-m${i}" class="welt-stk">${MINIMON(`welt-n${i}`, 41 + i)}</div>`).join("\n")}`,
    `${pop("#welt-gl", 0, 0.8, 0.3)}
      tl.fromTo("#welt-go-ld", { x: 0 }, { x: -320, duration: ${f2(d * 1.6)}, ease: "none", immediateRender: true }, 0);
${Array.from({ length: n }, (_, i) => { const [x0, y0] = pos(i, 0); const ks = [0, 1, 2, 3, 4, 5, 6].map((k) => pos(i, (PHI * k) / 6));
  return `      tl.fromTo("#welt-m${i}", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(i * 0.06)});
      tl.to("#welt-m${i}", { keyframes: { x: [${ks.map(([x]) => f1(x - x0)).join(", ")}], y: [${ks.map(([, y]) => f1(y - y0)).join(", ")}] }, duration: ${f2(d - 0.05)}, ease: "none" }, 0);`; }).join("\n")}`));
}

// ================= POKAL: a golden trophy with a star next to the camera, sparkles (c12) =================
{
  const p = "pokal";
  const [s, d] = S(p);
  scenes.push(scene(p, "Goldener Pokal mit Stern neben der Kamera, Funkeln", s, d,
    `#pokal-tr{${abs(150, 640, 360, 450)}transform-origin:50% 100%;}
     #pokal-ca{${abs(600, 760, 300, 346)}transform-origin:50% 100%;}`,
    `      <div id="pokal-tr" class="pokal-stk">${TROPHY("pokal-tp")}</div>
      <div id="pokal-ca" class="pokal-stk">${CAMERA("pokal-cm")}</div>
${SPARKS(p, [[120, 700], [560, 690], [540, 1060], [960, 720]], 52)}`,
    `      gsap.set("#pokal-tp-st", { svgOrigin: "160 128" }); gsap.set(["#pokal-cm-rec", "#pokal-cm-rg"], { svgOrigin: "62 108" });
${pop("#pokal-tr", 0, 0.75, 0.3, -6, 40)}
${pop("#pokal-ca", 0.05, 0.85, 0.25)}
      tl.fromTo("#pokal-tp-st", { rotation: 0, scale: 1 }, { rotation: 72, scale: 1, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.35);
${loopKF("#pokal-cm-rg", "{ scale: [1, 1.4, 1], opacity: [0.35, 0.1, 0.35] }", 0.2, f2(d - 0.3), 1.0)}
${loopKF("#pokal-tr", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 1.4)}
${twinkle(p, 4, 0.05, f2(d - 0.15))}`));
}

// ================= AUKTION: the pot on a podium, a wooden gavel knocks three times on its block, the plate "eBay" (c13) =================
{
  const p = "auktion";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kanne auf Podest, Auktions-Hammer klopft dreimal, Schild eBay", s, d,
    `#auktion-po{${abs(160, 1090, 300, 300)}}
     #auktion-pt{${abs(200, 852, 220, 249)}transform-origin:50% 100%;}
     #auktion-bl{${abs(580, 1122, 260, 90)}}
     #auktion-gv{${abs(560, 900, 360, 252)}transform-origin:97% 50%;}
     #auktion-pl{${abs(610, 1236, 300, 156)}transform-origin:50% 50%;}`,
    `      <div id="auktion-po" class="auktion-stk">${PODIUM()}</div>
      <div id="auktion-pt" class="auktion-stk">${POT("auktion-pp", 1)}</div>
      <div id="auktion-bl" class="auktion-stk">${BLOCK()}</div>
      <div id="auktion-gv" class="auktion-stk">${GAVEL()}</div>
${plate("auktion-pl", 610, 1236, 300, 156, "eBay", 96, `background:${YEL};`)}`,
    `      gsap.set("#auktion-gv", { rotation: 22 });
${pop("#auktion-po", 0, 0.9, 0.25)}
${pop("#auktion-pt", 0, 0.75, 0.3)}
${pop("#auktion-bl", 0, 0.85, 0.25)}
${[0.3, 0.8, 1.3].map((t) => `      tl.to("#auktion-gv", { keyframes: { rotation: [22, -9, 22] }, duration: 0.34, ease: "none" }, ${t});`).join("\n")}
${popWhole("#auktion-pl", 0.95, -6, 0)}
${loopKF("#auktion-pt", "{ y: [0, -6, 0] }", 0.35, f2(d - 0.45), 0.8)}`));
}

// ================= PFUND: gold coins with "£" drop and stack up in three towers (c14) =================
{
  const p = "pfund";
  const [s, d] = S(p);
  const ST = [[150, 5], [390, 7], [630, 9]], BASE = 1340, STEP = 22;
  let body = "", js = "", k = 0;
  const all = [];
  ST.forEach(([x, n], si) => { for (let j = 0; j < n; j++) all.push([si, j, x]); });
  all.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  // draw bottom coins first (paint order): sort by stack index then level for the markup
  const markup = all.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  for (const [si, j, x] of markup) body += `      <div id="pfund-c${si}-${j}" class="pfund-cn" style="${abs(x, BASE - j * STEP, 200, 80)}">${COIN()}</div>\n`;
  for (const [si, j] of all) {
    if (j < 3) continue; // a visible stack from the first frame
    const at = f2(0.05 + k * 0.055); k++;
    js += `      tl.fromTo("#pfund-c${si}-${j}", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "power2.in", immediateRender: true }, ${at});\n`;
  }
  scenes.push(scene(p, "Goldmuenzen mit Pfund-Zeichen fallen und stapeln sich zu drei Tuermen", s, d,
    `.pfund-cn{filter: drop-shadow(0 8px 0 rgba(0,0,0,.3));}`,
    body + SPARKS(p, [[140, 1180], [960, 1040]], 50),
    `${ST.map((_, si) => [0, 1, 2].map((j) => pop(`#pfund-c${si}-${j}`, 0, 0.8, 0.2)).join("\n")).join("\n")}
${js}${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= SPIEGEL (punchline): the pot flies along a dotted trail to the arrow + plate "DEUTSCHLAND" (c15) =================
{
  const p = "spiegel";
  const [s, d] = S(p);
  const P0 = [130, 960], KX = [0, 160, 330, 480, 580], KY = [0, -50, -60, -20, 40];
  const TR = Array.from({ length: 9 }, (_, i) => { const k = (i + 0.5) / 9, x = P0[0] + 90 + 580 * k, y = P0[1] + 102 - 70 * Math.sin(Math.PI * k * 0.9) + 40 * k; return [f1(x), f1(y)]; });
  const ARROW = SV(180, 120, `<path d="M10 42 H100 V12 L170 60 L100 108 V78 H10 Z" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Kanne fliegt auf gepunkteter Spur zu Pfeil und Schild DEUTSCHLAND", s, d,
    `#spiegel-pt{${abs(P0[0], P0[1], 180, 204)}transform-origin:50% 50%;}
     .spiegel-tr{position:absolute;width:30px;height:30px;}
     #spiegel-ar{${abs(110, 1258, 180, 120)}transform-origin:0% 50%;}`,
    `${TR.map(([x, y], i) => `      <div id="spiegel-t${i}" class="spiegel-tr" style="left:${f1(x - 15)}px;top:${f1(y - 15)}px;">${SV(30, 30, `<path d="${circ(15, 15, 10)}" fill="#fff" stroke="${K}" stroke-width="4"/>`)}</div>`).join("\n")}
      <div id="spiegel-ar" class="spiegel-stk">${ARROW}</div>
${plate("spiegel-pl", 310, 1250, 640, 136, "DEUTSCHLAND", 90, `background:${CREAM};`)}
      <div id="spiegel-pt" class="spiegel-stk">${POT("spiegel-po", 1)}</div>
${SPARKS(p, [[900, 1000], [640, 960]], 52)}`,
    `${pop("#spiegel-pt", 0, 0.8, 0.25)}
      tl.to("#spiegel-pt", { keyframes: { x: [${KX.join(", ")}], y: [${KY.join(", ")}], rotation: [0, -12, 8, -6, 0] }, duration: 1.0, ease: "none" }, 0.15);
${TR.map((_, i) => `      tl.fromTo("#spiegel-t${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.12, ease: "power3.out", immediateRender: true }, ${f2(0.2 + i * 0.1)});`).join("\n")}
      tl.fromTo("#spiegel-ar", { scaleX: 0.2, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.5);
${popWhole("#spiegel-pl", 0.62, -4, 0)}
      tl.to("#spiegel-pt", { keyframes: { y: [${KY[4]}, ${KY[4] - 20}, ${KY[4]}] }, duration: 0.5, ease: "sine.inOut", repeat: ${Math.max(1, Math.round((d - 1.35) / 0.5)) - 1} }, 1.2);
${loopKF("#spiegel-ar", "{ x: [0, 10, 0] }", 0.8, f2(d - 0.9), 0.6)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= FRAGE + loop: a comment bubble with a small camera, a "?" and typing dots; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const BUB = SV(640, 480, `<path d="M60 20 H580 Q620 20 620 60 V330 Q620 370 580 370 H470 L520 460 L390 370 H60 Q20 370 20 330 V60 Q20 20 60 20 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    ${nest(50, 50, 220, 254, 260, 300, CAMERA("frage-cm"))}
    <g id="frage-qq">${nest(360, 56, 100, 140, 100, 140, QM())}</g>
    ${[0, 1, 2].map((i) => `<path id="frage-d${i}" d="${circ(340 + i * 56, 300, 18)}" fill="#C9CFE6"/>`).join("")}`);
  const hookIds = [`#${p}-crt`, `#${p}-cam`];
  scenes.push(scene(p, "Kommentar-Blase mit Kamera, Fragezeichen, Tipp-Punkten; Loop", s, d, hookCss(p) + `
     #frage-bb{${abs(160, 690, 640, 480)}transform-origin:50% 90%;}`,
    hookBody(p) + `
      <div id="frage-bb" class="frage-stk">${BUB}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frage-qq", { svgOrigin: "410 196" }); gsap.set(["#frage-cm-rec", "#frage-cm-rg"], { svgOrigin: "62 108" });
${pop("#frage-bb", 0, 0.8, 0.3, 0, 24)}
${loopKF("#frage-qq", "{ rotation: [0, -10, 0, 10, 0] }", 0.3, f2(LOOP - 0.35), 1.0)}
${[0, 1, 2].map((i) => loopKF(`#frage-d${i}`, "{ opacity: [1, 0.25, 1] }", f2(0.2 + i * 0.12), f2(LOOP - 0.3 - i * 0.12), 0.6)).join("\n")}
${loopKF("#frage-cm-rg", "{ scale: [1, 1.4, 1], opacity: [0.35, 0.1, 0.35] }", 0.2, f2(LOOP - 0.3), 1.0)}
${loopKF("#frage-bb", "{ y: [0, -8, 0] }", 0.35, f2(LOOP - 0.4), 1.0)}
      // loop (${LOOP}): hard switch in one frame - bubble gone, hook picture in its frame-0 pose
      tl.set("#frage-bb", { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night blue lab wall with a few faint pixel squares (never behind the caption block) and a floor =================
{
  const RS = mulberry32(25);
  // no detail behind the caption block (x 40-1040, y 240-900): nothing between the words
  const SQ = Array.from({ length: 70 }, () => [RS() * 1060, 30 + RS() * 1520, 6 + RS() * 10, 0.08 + RS() * 0.16]).filter(([x, y]) => !(y > 240 && y < 900 && x > 20 && x < 1050));
  const TWC = SQ.filter((_, i) => i % 6 === 0).slice(0, 8);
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
${SQ.map(([x, y, r, o], i) => `      <rect${TWC.includes(SQ[i]) ? ` id="bg-t${TWC.indexOf(SQ[i])}"` : ""} x="${f1(x)}" y="${f1(y)}" width="${f1(r)}" height="${f1(r)}" fill="${i % 5 === 0 ? "#86A091" : "#7F95D6"}" opacity="${f2(o)}"/>`).join("\n")}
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
      // a few squares glow softly: whole periods over the film, so the last frame leads straight back into frame 0
${TWC.map((_, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(TWC[i][3])} }, { opacity: ${f2(TWC[i][3] * 2.2)}, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption word (not in the 6-word limit),
// but its words count for the reading time.
// Fixed word gap: every word has 11 px margins (each word is an inline-block, so a word never breaks inside). No negative letter spacing
// anywhere. Body 88 px + 1.5 % letter spacing.
// Line breaks against orphans and lines > 920 px (texts as in the script, only broken differently):
// hook "Diese WEBCAM / filmte / nur KAFFEE." ("filmte nur KAFFEE." is 961 px, every other split leaves "KAFFEE." alone),
// "Ein / Computer-Labor / in Cambridge." ("Ein Computer-Labor" ~ 920 px with its outline), "Die Kanne: LEER." (one line),
// "2001: Versteigerung bei eBay." -> date badge "2001" + "Versteigerung / bei eBay." ("2001: Versteigerung" is 941 px),
// "Der Käufer: / SPIEGEL / ONLINE / aus Deutschland!" (punchline in two lines, one line would be 982 px).
// Punchline "SPIEGEL ONLINE" at PT px: the largest type in the film (keywords 140, plates <= 96, badge 80).
const HOOKW = ["#1991", "/", "Diese", "*WEBCAM", "/", "filmte", "/", "nur", "*KAFFEE."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Ein", "/", "Computer-Labor", "/", "in", "Cambridge."] },
  { id: "c03", words: ["Alle", "teilen", "sich", "/", "eine", "Kaffeekanne."] },
  { id: "c04", words: ["Oft", "war", "der", "/", "Weg", "umsonst."] },
  { id: "c05", words: ["Die", "Kanne:", "*LEER."], shake: true },
  { id: "c06", words: ["Also", "kam", "eine", "/", "Kamera", "davor."] },
  { id: "c07", words: ["Die", "Labor-Monitore", "/", "zeigten", "das", "Bild."] },
  { id: "c08", words: ["Schwarz-weiß,", "/", "nur", "128~×~128~Pixel."] },
  { id: "c09", words: ["Noch", "Kaffee", "da?", "/", "Ein", "Blick", "genügt."] },
  { id: "c10", words: ["1993", "kam", "sie", "/", "ins", "*INTERNET."] },
  { id: "c11", words: ["Die", "Welt", "schaute", "/", "einer", "Kanne", "zu."] },
  { id: "c12", words: ["Sie", "gilt", "als", "/", "erste", "Webcam."] },
  { id: "c13", words: ["#2001", "/", "Versteigerung", "/", "bei", "eBay."] },
  { id: "c14", words: ["Für", "(", "*3.350", "Pfund.", ")"] },
  { id: "c15", words: ["Der", "Käufer:", "/", "!SPIEGEL", "/", "!ONLINE", "/", "aus", "Deutschland!"], shake: "y" },
  { id: "c16", words: ["Was", "würdest", "*DU", "/", "live", "filmen?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut; the old caption's exit ends 0.07 s before its cut,
// so the frame where the new word starts shows only the fading old one and the next frame only the new one (never both, never empty).
const LEAD = 0.1;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : w === "(" ? "open" : w === ")" ? "close" : "*!#^".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "open") return `<span class="nb">`; // number + unit never break apart
    if (k === "close") return `</span><!--/nb-->`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr"${i ? ' style="margin:0 11px 12px"' : ""}>${esc(w.slice(1))}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${esc(k ? w.slice(1) : w)}</span></span>`;
  });
  const inner = spans.join(" ").replace(/ <br\/> /g, "<br/>").replace(/<span class="nb"> /g, '<span class="nb">').replace(/ <\/span><!--\/nb-->/g, "</span>");
  const cs = c.still || c.loop ? c.s : f2(c.s - LEAD), cd = f2(c.e - cs);
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${cs}" data-duration="${cd}" data-track-index="${track}" data-layout-allow-overlap>${inner}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br" || k === "open" || k === "close") return;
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
      else if (c.shake) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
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
const PT = +(process.env.PT || 170); // punchline size: the largest type in the film
const BODY = +(process.env.BODY || 88);
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: ${BODY}px; line-height: 1.12; color: #fff; letter-spacing: 0.015em; word-spacing: 0; }
    .nb { white-space: nowrap; }
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .g { display: inline-block; }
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

// ================= Klotz (rig from Folge 1-24 at his usual place; gag: mug run - empty pot - sagging; cardboard camera, filming his mug, waving) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // runs with his mug (left hand fixed at 60 degrees, the mug in it), grin, looks left (to the pot)
  run:        { eye: 1.06, ps: 1.0, px: -16, py: -6, bL: -8, bR: -8, tL: 6, tR: 6, mx: 0, my: 0, g: 1, gs: 0.75, aR: -40, aL: 60 },
  // disappointed: brows' inner ends up, a frown, pupils down - eyes wide open (never sleepy)
  sad:        { eye: 1.04, ps: 0.9, px: -6, py: 10, bL: -10, bR: -10, tL: -16, tR: -16, mx: 0, my: 0, g: 0, fr: 1, aR: -12, aL: 60 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 60 },
  // cheers: right arm up (left keeps the mug), big grin
  cheer:      { eye: 1.06, ps: 1.0, px: -8, py: -10, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.95, aR: -140, aL: 60 },
  // films his mug with the cardboard camera (left hand), looks down-left
  film:       { eye: 1.06, ps: 1.0, px: -14, py: 8, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.7, aR: -35, aL: 60 },
  // waves into the camera (right arm up, the wave is a separate loop), looks at the viewer
  wave:       { eye: 1.06, ps: 1.0, px: -4, py: 0, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -140, aL: 60 },
};
const klotzSvg = `<svg viewBox="0 0 300 330" width="100%" height="100%" overflow="visible">
  <defs>
    <clipPath id="k-clipL"><ellipse cx="108" cy="140" rx="40" ry="46"/></clipPath>
    <clipPath id="k-clipR"><ellipse cx="192" cy="140" rx="40" ry="46"/></clipPath>
  </defs>
  <g id="k-armR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-armL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <ellipse id="k-footL" cx="105" cy="304" rx="36" ry="17" fill="#D95F0A" stroke="#7A2E00" stroke-width="6"/>
  <ellipse id="k-footR" cx="195" cy="304" rx="36" ry="17" fill="#D95F0A" stroke="#7A2E00" stroke-width="6"/>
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
  <g id="k-frown"><path d="M116 246 Q150 214 184 246" fill="none" stroke="#3A0A0A" stroke-width="11" stroke-linecap="round"/></g>
  <g id="k-sweat"><path d="M262 92 Q276 112 270 124 Q262 132 254 124 Q248 112 262 92 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/></g>
</svg>`;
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
      ${prevAR != null && Math.min(prevAR, p.aR) < -80 && Math.max(prevAR, p.aR) > -100
        ? `tl.to("#k-armR", { keyframes: { rotation: [${prevAR}, ${f1((prevAR + p.aR) / 2)}, ${p.aR}], scaleY: [1, 0.7, 1] }, duration: ${f2(dur * 1.3)}, ease: "none" }, ${f2(t + 0.08)});`
        : `tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});`}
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
const LOOPK = C.c17[0];
const MUG_T = f2(C.c04[0] + 0.05);           // his mug pops into his left hand
const RUN0 = f2(C.c04[0] + 0.3), RUN1 = f2(C.c05[0] - 0.05); // he runs on the spot (whole steps)
const RUN_N = Math.max(1, Math.round((RUN1 - RUN0) / 0.2)), RUN_P = f2((RUN1 - RUN0) / RUN_N);
const SAG_T = f2(C.c05[0] + 0.35);           // "LEER": he sags (disappointed, eyes open)
const UNSAG_T = f2(C.c06[0] + 0.02);
const DOWN_T = f2(C.c16[0] + 0.05);          // the mug hops down onto the floor
const CAM_T = f2(C.c16[0] + 0.4);            // the cardboard camera in his left hand
const WAVE_T = f2(C.c16[0] + 1.35);          // the camera turns to him, he waves into it
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "happy"], [C.c04[0], "run"], [C.c05[0], "sad"], [C.c06[0], "curious"], [C.c07[0], "impressed"],
  [C.c08[0], "look"], [C.c09[0], "happy"], [C.c10[0], "surprised"], [C.c11[0], "impressed"], [C.c12[0], "happy"], [C.c13[0], "surprised"],
  [C.c14[0], "wow"], [C.c15[0], "cheer"], [C.c16[0], "film"], [WAVE_T, "wave"], [LOOPK, "shock"],
];
const HOLD = (t) => t >= C.c04[0] && t < LOOPK; // while the mug (later the camera) is in his left hand the left arm stays at 60 degrees
export const KLOTZ_INFO = { MUG_T, SAG_T, DOWN_T, CAM_T, WAVE_T, LOOPK,
  PLATE_TIMES: [f2(MUG_T + 0.6), f2(SAG_T + 0.5), f2(CAM_T + 0.5), f2(WAVE_T + 0.6)],
  EXEMPT: { "k-mug": [[MUG_T, LOOPK]], "k-cam": [[CAM_T, LOOPK]] } };

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set(["#k-footL", "#k-footR"], { y: 0 });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set("#k-lines", { opacity: 0, x: 0 });
      gsap.set(["#k-mug", "#k-cam"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleX: 1 });
      gsap.set("#k-mug", { transformOrigin: "84% 52%" }); gsap.set("#k-cam", { transformOrigin: "94% 56%" });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
prevAR = M.shock.aR;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  // the squash accent at a mood change (not at the sag / unsag, which own the squash layer then)
  if (t < LOOPK && t !== C.c05[0] && t !== C.c06[0]) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22, HOLD(t));
  prevAR = M[m].aR;
}
kJs += `      // GAG 1 (${MUG_T}): his mug in his left hand; he runs on the spot (feet, hops, right arm swings, leaning left to the pot) in whole steps until ${RUN1}
      tl.fromTo("#k-mug", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${MUG_T});
      tl.to("#k-sq", { rotation: -5, duration: 0.2, ease: "power2.out" }, ${f2(RUN0 - 0.1)});
      tl.to("#k-sq", { keyframes: { y: [0, -16, 0] }, duration: ${RUN_P}, ease: "sine.inOut", repeat: ${RUN_N - 1} }, ${RUN0});
      tl.to("#k-footL", { keyframes: { y: [0, -16, 0, 0, 0] }, duration: ${f2(RUN_P * 2)}, ease: "none", repeat: ${Math.max(1, Math.floor(RUN_N / 2)) - 1} }, ${RUN0});
      tl.to("#k-footR", { keyframes: { y: [0, 0, 0, -16, 0] }, duration: ${f2(RUN_P * 2)}, ease: "none", repeat: ${Math.max(1, Math.floor(RUN_N / 2)) - 1} }, ${RUN0});
      tl.to("#k-armR", { keyframes: { rotation: [-40, -75, -40, -15, -40] }, duration: ${f2(RUN_P * 2)}, ease: "none", repeat: ${Math.max(1, Math.floor(RUN_N / 2)) - 1} }, ${RUN0});
      tl.to("#k-sweat", { keyframes: { opacity: [0, 1, 1, 0], scale: [0, 1, 1, 1], y: [0, 0, 10, 26] }, duration: 0.9, ease: "none" }, ${f2(RUN0 + 0.4)});
      tl.to("#k-sq", { rotation: 0, duration: 0.15, ease: "power2.out" }, ${RUN1});
      tl.to("#k-lines", { opacity: 1, duration: 0.1, ease: "none" }, ${RUN0});
      tl.to("#k-lines", { keyframes: { x: [0, 8, 0], opacity: [1, 0.55, 1] }, duration: ${RUN_P}, ease: "none", repeat: ${RUN_N - 1} }, ${f2(RUN0 + 0.1)});
      tl.to("#k-lines", { opacity: 0, duration: 0.1, ease: "none" }, ${RUN1});
      // the pot is EMPTY (${SAG_T}): he sags - squashed down, wider, disappointed (eyes open), the mug hangs a little
      tl.to("#k-sq", { scaleY: 0.86, scaleX: 1.06, duration: 0.35, ease: "power2.out" }, ${SAG_T});
      tl.to("#k-mug", { rotation: 14, duration: 0.35, ease: "power2.out" }, ${SAG_T});
      tl.to("#k-sq", { scaleY: 1, scaleX: 1, duration: 0.3, ease: "power3.out" }, ${UNSAG_T});
      tl.to("#k-mug", { rotation: 0, duration: 0.3, ease: "power3.out" }, ${UNSAG_T});
      // GAG 2 (${DOWN_T}): the mug hops down onto the floor in front of him, the cardboard camera (${CAM_T}) films it
      tl.to("#k-mug", { keyframes: { x: [0, -100, -190], y: [0, -46, 32] }, duration: 0.3, ease: "none" }, ${DOWN_T});
      tl.fromTo("#k-cam", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: false }, ${CAM_T});
      tl.to("#k-cam", { keyframes: { rotation: [0, -3, 0, 3, 0] }, duration: 0.8, ease: "sine.inOut" }, ${f2(CAM_T + 0.25)});
      // (${WAVE_T}) the camera turns to him (mirrored at the grip), he waves into it
      tl.to("#k-cam", { scaleX: -1, x: -90, duration: 0.25, ease: "power2.inOut" }, ${WAVE_T}); // turned to him, held out in front so it never covers his eyes
      tl.to("#k-armR", { keyframes: { rotation: [-140, -165, -125, -165, -125, -150] }, duration: ${f2(LOOPK - WAVE_T - 0.35)}, ease: "sine.inOut" }, ${f2(WAVE_T + 0.3)});
      // loop (${LOOPK}): no mug, no camera; frame-0 amazed pose - all in this very frame
      tl.set(["#k-mug", "#k-cam"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleX: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-lines", { opacity: 0, x: 0 }, ${LOOPK});
      tl.set(["#k-footL", "#k-footR"], { y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       mug in his left hand x 597-697 / y 1632-1722 (on the floor x 447-547 / y 1676-1766), cardboard camera x 560-690 / y 1623-1723. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-mug { left: -119px; top: 146px; width: 120px; height: 108px; }
    #k-cam { left: -187px; top: 122px; width: 180px; height: 138px; }
    #k-lines { position: absolute; left: -60px; top: 20px; width: 330px; height: 200px; opacity: 0; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-lines">${KLINES}</div>
      <div id="k-mug" class="k-prop">${KMUG}</div>
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-cam" class="k-prop">${KCAM}</div>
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
  [0.0, "impact", 0.25], [0.05, "click", 0.3], [0.3, "boing", 0.15], [0.1, "hum", 0.2], [0.05, "hmm", 0.15],
  [c("c02") - 0.05, "whoosh1", 0.25], [c("c02"), "pop2", 0.25], [c("c02") + 0.12, "ding", 0.15], [c("c02") + 0.2, "step", 0.2], [c("c02") + 0.5, "step", 0.2],
  [c("c03"), "pop1", 0.3], [c("c03") + 0.05, "brew", 0.3], [c("c03") + 0.1, "hop", 0.2], [c("c03") + 0.2, "hop", 0.2], [c("c03") + 0.6, "clink", 0.3], [c("c03") + 1.0, "clink", 0.3], [c("c03") + 1.45, "clink", 0.25],
  [c("c04"), "pop2", 0.3], [MUG_T, "pop1", 0.25], ...Array.from({ length: RUN_N }, (_, i) => [RUN0 + i * RUN_P + 0.05, "step", 0.22]),
  ...Array.from({ length: 12 }, (_, i) => [c("c04") + 0.15 + i * 0.07, "blip", 0.08]), [c("c04") + 1.15, "hmm", 0.2],
  [c("c05"), "whoosh2", 0.2], [c("c05") + 0.15, "pour", 0.3], [c("c05") + 0.87, "drip", 0.4], [SAG_T, "fall", 0.25],
  [c("c06"), "whoosh1", 0.25], [c("c06") + 0.5, "click", 0.45], [c("c06") + 0.55, "rise", 0.15],
  [c("c07"), "pop1", 0.25], [c("c07") + 0.12, "pop2", 0.2], [c("c07") + 0.24, "pop1", 0.2], ...[0, 1, 2].map((i) => [c("c07") + 0.35 + i * 0.2, "tvon", 0.25]),
  [c("c08"), "pop2", 0.25], [c("c08") + 0.05, "scan", 0.25], [c("c08") + 1.05, "ding", 0.25], [c("c08") + 1.05, "pop1", 0.25],
  [c("c09"), "pop1", 0.25], ...[1, 2, 3].map((i) => [c("c09") + 0.45 + i * 0.25, "blip", 0.2]), [c("c09") + 1.33, "tada", 0.3], [c("c09") + 1.45, "hop", 0.25],
  [c("c10"), "pop2", 0.25], [c("c10") + 0.3, "zoom", 0.25], ...[0, 1, 2, 3].map((i) => [c("c10") + 0.55 + i * 0.12, "pop1", 0.2]),
  [c("c11"), "whoosh1", 0.2], ...Array.from({ length: 8 }, (_, i) => [c("c11") + i * 0.06, "blip", 0.1]), [c("c11") + 0.6, "cheer", 0.25],
  [c("c12"), "pop2", 0.25], [c("c12") + 0.35, "sparkle", 0.25], [c("c12") + 0.9, "shine", 0.2], [c("c12") + 0.4, "fanfare", 0.2],
  [c("c13"), "pop1", 0.25], ...[0.3, 0.8, 1.3].map((t) => [c("c13") + t + 0.16, "knock", 0.5]), [c("c13") + 0.95, "ding", 0.25],
  ...Array.from({ length: 18 }, (_, i) => [c("c14") + 0.25 + i * 0.055, "coin", 0.18]), [c("c14"), "pop2", 0.25],
  [PUNCH_T - 0.05, "whoosh1", 0.25], [PUNCH_T + 0.15, "zoom", 0.2], [PUNCH_T + 0.62, "impact", 0.3], [PUNCH_T + 0.62, "gong", 0.25], [PUNCH_T + 0.7, "cheer", 0.3], [PUNCH_T + 1.15, "tada", 0.25],
  [c("c16"), "pop2", 0.3], [DOWN_T + 0.28, "plop", 0.3], [CAM_T, "pop1", 0.25], [CAM_T + 0.3, "click", 0.35], [WAVE_T, "whoosh2", 0.2], [WAVE_T + 0.3, "boing", 0.15],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.2], [LOOPK + 0.05, "click", 0.25],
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
