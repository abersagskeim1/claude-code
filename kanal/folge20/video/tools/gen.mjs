// Generator for Folge 20 "Caligulas Pferd - Konsul?" (Staffelfinale Staffel 2, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-19 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element, digits with a 16 px outline, plates for platefit, counters/plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop (the laurel wreath is gone again),
// every new scene is visible in its first frame, number and unit stay together (protected space).
// New in Folge 20: ancient Rome - smooth fluted columns, a temple front, a calendar scroll, a friendly cartoon horse (front view,
// laurel wreath as a flat ring around the forehead, one-eye wink), a senate chair (curule X-legs, purple cushion), the emperor only as a symbol (gold laurel + sceptre
// on a cushion), a name plate INCITATUS, a marble stable with an arched door, an ivory manger with hay, a purple blanket and a gem
// collar, a scroll that unrolls with a quill, senators only as togas without faces, a podium with three marble steps and the plate
// KONSUL, a stamp FAKT-CHECK, two upright scrolls with name plates SUETON / CASSIUS DIO and a dashed plan, a certificate stamped NIE,
// a magnifier over a scroll, a comment card. Background: night sky over a marble floor with a smooth mosaic band.
// Klotz gag: he wears a mini toga and wants into the senate too (he raises his hand at KONSUL); at the end the horse tosses him its
// laurel wreath, which lands on his head. At the loop the wreath is gone again.
// Scene graphics stay in x 110-970 (Ken Burns 1.03 keeps them inside 80-1000), below the captions (from y 720/760), above y 1420
// right of x 660 (Klotz stands at x 700-960, y 1480-1766).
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
const MINT = "#4FE0B0", PINK = "#FF6FB5", SEA = "#5BB8E8";
const GOLD = "#FFC93C", GOLDD = "#E0A800", BROWN = "#A0622D", LEATHER = "#7A4A2A", PAPER = "#FFF6E3", INK = "#C9CFE6";
const MARBLE = "#F3EEE6", MARBLED = "#D9D1C6", VEIN = "#B4AAC8", PURPLE = "#8E3BBF", PURPLED = "#6A2590";
const GREEN = "#62C24E", LEAFD = "#3E8F2E", HORSEC = "#C27A3E", HORSEL = "#EDB985", MANE = "#5B3216", IVORY = "#FFF4DA";
const TOGAW = "#F7F2E8", TOGAD = "#E3DACA", SKIN = "#F2C9A0";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 3.3], ["c02", 1.9], ["c03", 2.4], ["c04", 1.8], ["c05", 2.4], ["c06", 2.0], ["c07", 2.4], ["c08", 2.0], ["c09", 2.8],
  ["c10", 2.4], ["c11", 2.0], ["c12", 2.4], ["c13", 2.4], ["c14", 2.0], ["c15", 2.8], ["c16", 3.0], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, rom: C.c02, kaiser: C.c03, name: C.c04, stall: C.c05, krippe: C.c06, decke: C.c07, rolle: C.c08, konsul: C.c09,
  amt: C.c10, check: C.c11, quellen: C.c12, nie: C.c13, lupe: C.c14, spott: C.c15, frage: [C.c16[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
const circ = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)} Z`;
const ell = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;

// ---------- laurel wreath (240 x 150): two leafy branches meeting at a ribbon, smooth leaf paths along a quadratic curve ----------
const LEAF = "M0 0 C9 -11 27 -11 38 0 C27 11 9 11 0 0 Z";
const laurelG = (col = GREEN, dark = LEAFD) => {
  const P0 = [118, 134], P1 = [22, 132], P2 = [34, 24];
  const B = (t) => [0, 1].map((k) => (1 - t) ** 2 * P0[k] + 2 * (1 - t) * t * P1[k] + t * t * P2[k]);
  const D = (t) => [0, 1].map((k) => 2 * (1 - t) * (P1[k] - P0[k]) + 2 * t * (P2[k] - P1[k]));
  let leaves = "";
  [0.1, 0.24, 0.38, 0.52, 0.66, 0.8].forEach((t, i) => {
    const [x, y] = B(t), [dx, dy] = D(t), a = (Math.atan2(dy, dx) * 180) / Math.PI;
    for (const s of [-1, 1]) leaves += `<path d="${LEAF}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + s * 38)})" fill="${(i + (s > 0)) % 2 ? col : dark}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  });
  const [ex, ey] = B(1), [ddx, ddy] = D(1);
  leaves += `<path d="${LEAF}" transform="translate(${f1(ex)} ${f1(ey)}) rotate(${f1((Math.atan2(ddy, ddx) * 180) / Math.PI)})" fill="${col}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  const branch = `<path d="M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>${leaves}`;
  return `${branch}<g transform="translate(240 0) scale(-1 1)">${branch}</g><path d="${ell(120, 136, 16, 11)}" fill="${RED}" stroke="${K}" stroke-width="5"/>`;
};
const LAUREL = (col, dark) => SV(240, 150, laurelG(col, dark));
// the wreath ON A HEAD (horse, Klotz), seen from the front (240 x 60): two flat branches meet at a berry in the middle of the forehead and run
// out sideways almost level (sinking a little towards the temples), the leaves lie sideways along them - nothing points up.
const LEAF2 = "M0 0 C7 -8 22 -8 30 0 C22 8 7 8 0 0 Z";
const ringG = (col = GREEN, dark = LEAFD) => {
  const P0 = [120, 28], P1 = [60, 28], P2 = [6, 44];
  const B = (t) => [0, 1].map((k) => (1 - t) ** 2 * P0[k] + 2 * (1 - t) * t * P1[k] + t * t * P2[k]);
  const D = (t) => [0, 1].map((k) => 2 * (1 - t) * (P1[k] - P0[k]) + 2 * t * (P2[k] - P1[k]));
  let leaves = "";
  [0.08, 0.22, 0.36, 0.5, 0.64, 0.78, 0.92].forEach((t, i) => {
    const [x, y] = B(t), [dx, dy] = D(t), a = (Math.atan2(dy, dx) * 180) / Math.PI;
    for (const s of [-1, 1]) leaves += `<path d="${LEAF2}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + s * 24)})" fill="${(i + (s > 0)) % 2 ? col : dark}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
  });
  const [ex, ey] = B(1), [ddx, ddy] = D(1);
  leaves += `<path d="${LEAF2}" transform="translate(${f1(ex)} ${f1(ey)}) rotate(${f1((Math.atan2(ddy, ddx) * 180) / Math.PI)})" fill="${col}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const br = `<path d="M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${dark}" stroke-width="3.5" stroke-linecap="round"/>${leaves}`;
  return `${br}<g transform="translate(240 0) scale(-1 1)">${br}</g><path d="${circ(120, 28, 9)}" fill="${RED}" stroke="${K}" stroke-width="4"/>`;
};
const RING = () => SV(240, 60, ringG());
// the ring on the horse's head (horse coordinates): x 76-284, y 70-122 (scale 0.867): level across the forehead, its ends at the temples well below
// the roots of the (tall) ears, above the eyes
const RING_X = 76, RING_Y = 70, RING_S = 0.867;

// ---------- the cartoon horse Incitatus (360 x 430, front view: neck, head, ears, forelock, blaze, muzzle; optional laurel, lids for a wink, grin) ----------
const HORSE = (p, o = {}) => {
  const eye = (cx, cy, s) => `<path d="${ell(cx, cy, 24, 28)}" fill="#fff" stroke="${K}" stroke-width="6"/>
    <g clip-path="url(#${p}-hc${s})"><g id="${p}-hp${s}"><path d="${circ(cx + 3, cy + 6, 12)}" fill="#1A1A1A"/><path d="${circ(cx + 7, cy, 4.5)}" fill="#fff"/></g>
    ${o.wink ? `<path id="${p}-hl${s}" d="M${cx - 28} ${cy - 30} H${cx + 28} V${cy + 30} H${cx - 28} Z" fill="${HORSEC}"/>` : ""}</g>`;
  return SV(360, 430, `<defs><clipPath id="${p}-hcL"><path d="${ell(138, 156, 24, 28)}"/></clipPath><clipPath id="${p}-hcR"><path d="${ell(222, 156, 24, 28)}"/></clipPath></defs>
  <path d="M122 232 C114 310 102 372 88 426 H272 C258 372 246 310 238 232 Z" fill="${HORSEC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M128 238 C108 300 100 360 94 420 C106 398 112 376 122 358 C118 384 116 404 116 422 L132 422 C134 360 142 300 154 246 Z" fill="${MANE}"/>
  <path d="M150 330 C170 340 190 340 210 330" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>
  <g id="${p}-hhd">
    <path d="M116 64 C96 26 94 -8 102 -34 C126 -18 146 10 154 42 Z" fill="${HORSEC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M122 46 C110 24 106 2 109 -18 C126 -6 136 12 142 30 Z" fill="#F2A0A8"/>
    <path d="M244 64 C264 26 266 -8 258 -34 C234 -18 214 10 206 42 Z" fill="${HORSEC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M238 46 C250 24 254 2 251 -18 C234 -6 224 12 218 30 Z" fill="#F2A0A8"/>
    <path d="M106 98 C106 20 254 20 254 98 C258 150 246 198 240 236 L120 236 C114 198 102 150 106 98 Z" fill="${HORSEC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M170 74 C176 68 184 68 190 74 L196 206 C186 212 174 212 164 206 Z" fill="#fff" opacity=".92"/>
    <path d="${ell(180, 262, 76, 58)}" fill="${HORSEL}" stroke="${K}" stroke-width="8"/>
    <path d="${ell(152, 258, 9, 13)}" fill="#5A2E14"/><path d="${ell(208, 258, 9, 13)}" fill="#5A2E14"/>
    ${o.grin ? `<path d="M140 286 Q180 330 220 286 Q180 300 140 286 Z" fill="#3A0A0A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : `<path d="M146 292 Q180 314 214 292" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`}
    <path d="${ell(116, 206, 14, 8)}" fill="#FF7E8E" opacity=".5"/><path d="${ell(244, 206, 14, 8)}" fill="#FF7E8E" opacity=".5"/>
    ${eye(138, 156, "L")}${eye(222, 156, "R")}
    <path d="M148 46 C152 14 208 14 212 46 C202 66 192 54 186 74 C178 54 160 68 148 46 Z" fill="${MANE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    ${o.laurel ? `<g id="${p}-hlr"><g transform="translate(${RING_X} ${RING_Y}) scale(${RING_S})">${ringG()}</g></g>` : ""}
  </g>`);
};
const horseSet = (p, o = {}) => `      gsap.set("#${p}-hhd", { svgOrigin: "180 236" });${o.wink ? `
      gsap.set("#${p}-hlL", { svgOrigin: "138 126", scaleY: 0 }); gsap.set("#${p}-hlR", { svgOrigin: "222 126", scaleY: 0 });` : ""}`;

// ---------- Roman shapes ----------
const flutes = (xs, y0, y1, col = "#D2CABD") => xs.map((x) => `<path d="M${x} ${y0} L${x + 1} ${y1}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`).join("");
const COLUMN = SV(140, 620, `<path d="${rr(8, 580, 124, 34, 10)}" fill="${MARBLED}" stroke="${K}" stroke-width="7"/><path d="${rr(22, 558, 96, 24, 8)}" fill="${MARBLE}" stroke="${K}" stroke-width="7"/>
  <path d="M32 58 H108 L102 560 H38 Z" fill="${MARBLE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${flutes([52, 70, 88], 76, 544)}
  <path d="M44 80 L46 540" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(22, 30, 96, 30, 12)}" fill="${MARBLE}" stroke="${K}" stroke-width="7"/>
  <path d="${circ(26, 46, 19)}" fill="${MARBLE}" stroke="${K}" stroke-width="7"/><path d="${circ(114, 46, 19)}" fill="${MARBLE}" stroke="${K}" stroke-width="7"/>
  <path d="M26 46 m-8 0 a8 8 0 1 0 8 -8" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M114 46 m8 0 a8 8 0 1 1 -8 -8" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(4, 6, 132, 26, 9)}" fill="${MARBLED}" stroke="${K}" stroke-width="7"/>`);
const TEMPLE = SV(760, 430, `<path d="M20 118 L380 14 L740 118 Z" fill="${MARBLE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M90 104 L380 34 L670 104 Z" fill="${MARBLED}" opacity=".7"/><path d="${circ(380, 80, 22)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 116, 720, 46, 10)}" fill="${MARBLED}" stroke="${K}" stroke-width="8"/><path d="M50 140 H710" stroke="${MARBLE}" stroke-width="6" stroke-dasharray="26 18" stroke-linecap="round"/>
  ${[70, 250, 430, 610].map((x) => `<path d="M${x + 6} 172 H${x + 74} L${x + 70} 358 H${x + 10} Z" fill="${MARBLE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${flutes([x + 26, x + 40, x + 54], 186, 346)}<path d="${rr(x - 6, 160, 92, 18, 8)}" fill="${MARBLE}" stroke="${K}" stroke-width="6"/><path d="${rr(x - 4, 352, 88, 14, 6)}" fill="${MARBLE}" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="${rr(30, 362, 700, 30, 10)}" fill="${MARBLED}" stroke="${K}" stroke-width="7"/><path d="${rr(6, 390, 748, 36, 12)}" fill="${MARBLE}" stroke="${K}" stroke-width="7"/>`);
const CHAIRBACK = SV(340, 340, `<path d="${rr(20, 14, 300, 318, 70)}" fill="${MARBLE}" stroke="${K}" stroke-width="8"/><path d="${rr(48, 42, 244, 262, 52)}" fill="${PURPLE}" stroke="${K}" stroke-width="5"/>
  <path d="M80 70 C120 56 160 54 200 60" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/><path d="${circ(170, 16, 22)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`);
const CHAIRSEAT = SV(460, 260, `<path d="M70 84 C150 140 300 180 392 246 M390 84 C310 140 160 180 68 246" fill="none" stroke="${K}" stroke-width="32" stroke-linecap="round"/>
  <path d="M70 84 C150 140 300 180 392 246 M390 84 C310 140 160 180 68 246" fill="none" stroke="${GOLD}" stroke-width="17" stroke-linecap="round"/>
  <path d="${circ(230, 166, 18)}" fill="${GOLDD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(14, 20, 432, 80, 36)}" fill="${PURPLE}" stroke="${K}" stroke-width="8"/><path d="M46 44 H414" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>
  <path d="M40 78 H420" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/><path d="${circ(30, 96, 13)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/><path d="${circ(430, 96, 13)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`);
// a senator only as a toga: a plain round head without a face, a draped toga with a purple stripe
const TOGA = SV(220, 380, `<path d="M24 376 C26 250 54 150 110 124 C166 150 194 250 196 376 Z" fill="${TOGAW}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M64 146 C120 196 160 266 186 372 L150 376 C128 290 92 222 48 178 Z" fill="${TOGAD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M62 150 C118 200 156 268 182 370" fill="none" stroke="${PURPLE}" stroke-width="9" stroke-linecap="round"/>
  <path d="M40 262 C70 250 90 262 104 280 M44 318 C70 308 88 318 100 334" fill="none" stroke="#CFC6B4" stroke-width="6" stroke-linecap="round"/>
  <path d="${circ(110, 66, 48)}" fill="${SKIN}" stroke="${K}" stroke-width="7"/><path d="M84 46 C92 34 104 30 116 32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>`);
const EXCL = (col = RED) => SV(60, 120, `<path d="${rr(18, 6, 24, 74, 12)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="${circ(30, 102, 13)}" fill="${col}" stroke="${K}" stroke-width="6"/>`);
const HEART = (col = RED) => SV(120, 110, `<path d="M60 104 C20 74 4 50 4 32 C4 14 18 4 34 4 C46 4 56 12 60 22 C64 12 74 4 86 4 C102 4 116 14 116 32 C116 50 100 74 60 104 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 30 C26 20 34 16 42 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`);
const STAMP = SV(220, 260, `<path d="${ell(110, 40, 48, 34)}" fill="${PURPLE}" stroke="${K}" stroke-width="8"/><path d="M86 70 H134 L126 152 H94 Z" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(70, 140, 80, 22, 10)}" fill="${GOLDD}" stroke="${K}" stroke-width="6"/><path d="M10 192 A100 36 0 0 1 210 192 V218 A100 36 0 0 1 10 218 Z" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(110, 192, 100, 36)}" fill="#FF6B6B" stroke="${K}" stroke-width="6"/><path d="M90 26 A28 22 0 0 1 120 14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>`);
const SCROLLV = SV(240, 380, `<path d="${rr(30, 34, 180, 312, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/>
  ${[80, 120, 160, 200, 240, 280].map((y, i) => `<path d="M56 ${y} H${i % 3 === 2 ? 150 : 184}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`).join("")}
  ${[24, 356].map((y) => `<path d="${rr(16, y - 20, 208, 40, 20)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/><path d="${circ(16, y, 15)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(224, y, 15)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`).join("")}`);
const SPARKS = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
// the dot inside a number is its own element; gap in em (plates 0.08 em, captions 0.02 em)
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`);
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or counter) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");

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

// ================= HOOK picture (frame 0 = thumbnail motif): the horse with its laurel on the senate chair between two columns =================
const HOOKSTARS = [[300, 830], [780, 830], [272, 1250], [808, 1250]];
const hookCss = (p) => `
   #${p}-cl{${abs(112, 842, 126, 558)}}
   #${p}-cr{${abs(842, 842, 126, 558)}}
   #${p}-cb{${abs(370, 905, 340, 340)}}
   #${p}-ho{${abs(378, 800, 324, 387)}}
   #${p}-se{${abs(310, 1150, 460, 260)}}`;
const hookBody = (p) => `      <div id="${p}-cl" class="${p}-stk">${COLUMN}</div>
      <div id="${p}-cr" class="${p}-stk">${COLUMN}</div>
      <div id="${p}-cb" class="${p}-stk">${CHAIRBACK}</div>
      <div id="${p}-ho" class="${p}-stk">${HORSE(p + "-h", { laurel: true })}</div>
      <div id="${p}-se" class="${p}-stk">${CHAIRSEAT}</div>
${SPARKS(p, HOOKSTARS)}`;
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${loopKF(`#${p}-h-hhd`, "{ rotation: [0, -3, 0, 3, 0] }", t0, d, 1.6, ex)}
${loopKF(`#${p}-h-hlr`, "{ y: [0, -4, 0] }", t0, d, 0.8, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Pferd mit Lorbeer auf dem Senatsstuhl zwischen Saeulen", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${horseSet(p + "-h")}
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= ROM: a temple front with four columns, a calendar scroll unrolls below (c02) =================
{
  const p = "rom";
  const [s, d] = S(p);
  const CAL = SV(600, 150, `${[0, 1].map((r) => Array.from({ length: 8 }, (_, i) => `<path d="${rr(22 + i * 72, 18 + r * 64, 56, 50, 12)}" fill="${r === 1 && i === 5 ? RED : r ? MARBLED : "#EADFC8"}" stroke="${K}" stroke-width="5"/>`).join("")).join("")}`);
  scenes.push(scene(p, "Tempel mit Saeulen, Kalender-Rolle rollt auf", s, d,
    `#rom-tp{${abs(160, 790, 760, 430)}transform-origin:50% 100%;}
     #rom-pa{${abs(230, 1252, 620, 150)}background:${PAPER};border:7px solid ${K};border-radius:10px;transform-origin:50% 50%;}
     #rom-cal{${abs(4, -4, 600, 150)}}
     #rom-r0{${abs(190, 1236, 50, 182)}background:${BROWN};border:7px solid ${K};border-radius:25px;}
     #rom-r1{${abs(840, 1236, 50, 182)}background:${BROWN};border:7px solid ${K};border-radius:25px;}`,
    `      <div id="rom-tp" class="rom-stk">${TEMPLE}</div>
      <div id="rom-pa" class="rom-stk"><div id="rom-cal">${CAL}</div></div>
      <div id="rom-r0" class="rom-stk"></div><div id="rom-r1" class="rom-stk"></div>
${SPARKS(p, [[150, 860], [930, 860]], 54)}`,
    `${pop("#rom-tp", 0, 0.9, 0.3, 0, 30)}
      // the calendar scroll is there from the cut (rolled up in the middle) and unrolls to both sides
      tl.fromTo("#rom-pa", { scaleX: 0.08 }, { scaleX: 1, duration: 0.6, ease: "power2.out", immediateRender: true }, 0.15);
      tl.fromTo("#rom-r0", { x: 290 }, { x: 0, duration: 0.6, ease: "power2.out", immediateRender: true }, 0.15);
      tl.fromTo("#rom-r1", { x: -290 }, { x: 0, duration: 0.6, ease: "power2.out", immediateRender: true }, 0.15);
${loopKF("#rom-tp", "{ y: [0, -6, 0] }", 0.4, f2(d - 0.5), 1.1)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= KAISER: the emperor only as a symbol (gold laurel + sceptre on a cushion), hearts float to the horse (c03) =================
{
  const p = "kaiser";
  const [s, d] = S(p);
  const SYM = SV(360, 420, `<g transform="rotate(62 180 226)"><path d="${rr(170, 40, 22, 340, 11)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="${circ(181, 40, 30)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="${circ(181, 40, 13)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${rr(160, 92, 42, 16, 8)}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/></g>
    <path d="${rr(16, 250, 328, 112, 50)}" fill="${PURPLE}" stroke="${K}" stroke-width="8"/><path d="M50 276 C110 264 200 264 300 276" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/>
    <path d="${circ(28, 352, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/><path d="${circ(332, 352, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>
    <g transform="translate(36 112) scale(1.2)">${laurelG(GOLD, GOLDD)}</g>`);
  const HS = [[0, 470, 1010], [1, 520, 1130], [2, 560, 930]];
  scenes.push(scene(p, "Kaiser-Symbol (Lorbeer + Zepter), Herzen zum Pferd", s, d,
    `#kaiser-sy{${abs(130, 860, 360, 420)}transform-origin:50% 100%;}
     #kaiser-ho{${abs(660, 900, 270, 323)}transform-origin:50% 100%;}
     #kaiser-hb{${abs(500, 1000, 120, 110)}transform-origin:50% 50%;}
     ${HS.map(([i, x, y]) => `#kaiser-h${i}{${abs(x, y, 60, 55)}opacity:0;transform-origin:50% 50%;}`).join("\n     ")}`,
    `      <div id="kaiser-sy" class="kaiser-stk">${SYM}</div>
      <div id="kaiser-ho" class="kaiser-stk">${HORSE("kaiser-h")}</div>
      <div id="kaiser-hb" class="kaiser-stk">${HEART()}</div>
${HS.map(([i]) => `      <div id="kaiser-h${i}">${HEART(PINK)}</div>`).join("\n")}`,
    `${horseSet("kaiser-h")}
${pop("#kaiser-sy", 0, 0.85, 0.3, -4, 24)}
${pop("#kaiser-ho", 0, 0.85, 0.3, 4, 24)}
${pop("#kaiser-hb", 0.1, 0.5, 0.3)}
${loopKF("#kaiser-hb", "{ scale: [1, 1.15, 1] }", 0.45, f2(d - 0.55), 0.5)}
      // little hearts drift from the symbol to the horse
${HS.map(([i]) => `      tl.fromTo("#kaiser-h${i}", { opacity: 0, x: -60, y: 40, scale: 0.5 }, { keyframes: { opacity: [0, 1, 1, 0], x: [-60, 40, 110], y: [40, -10, -40], scale: [0.5, 1, 0.8] }, duration: 1.1, ease: "power1.out", immediateRender: true }, ${f2(0.35 + i * 0.3)});`).join("\n")}
${loopKF("#kaiser-h-hhd", "{ rotation: [0, 5, 0] }", 0.4, f2(d - 0.5), 0.9)}
${loopKF("#kaiser-sy", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 1.6)}`));
}

// ================= NAME: the horse head above a name plate INCITATUS (c04) =================
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Namensschild INCITATUS", s, d,
    `#name-ho{${abs(414, 790, 252, 301)}transform-origin:50% 100%;}
     #name-pl{transform-origin:50% 50%;}
     #name-l0{${abs(130, 1110, 130, 81)}transform-origin:100% 50%;}
     #name-l1{${abs(820, 1110, 130, 81)}transform-origin:0% 50%;}`,
    `      <div id="name-ho" class="name-stk">${HORSE("name-h")}</div>
${plate("name-pl", 230, 1080, 620, 190, "INCITATUS", 104, `background:${YEL};`, K, `<div id="name-in" style="position:absolute;left:10px;top:10px;right:10px;bottom:10px;border:6px solid ${K};border-radius:10px;"></div>`)}
      <div id="name-l0">${LAUREL()}</div>
      <div id="name-l1"><div style="position:absolute;inset:0;transform:scaleX(-1);">${LAUREL()}</div></div>
${SPARKS(p, [[200, 1330], [880, 1330]], 54)}`,
    `${horseSet("name-h")}
${pop("#name-ho", 0, 0.85, 0.25, 0, 20)}
      // the plate is there as a whole from the cut frame (scale only, no letter-by-letter), then sways a little
${pop("#name-pl", 0, 0.8, 0.3, -4)}
${pop("#name-l0", 0, 0.6, 0.25)}
${pop("#name-l1", 0, 0.6, 0.25)}
      tl.to("#name-pl", { keyframes: { rotation: [0, 2, -1.5, 0] }, duration: 0.8, ease: "sine.inOut" }, 0.4);
${loopKF("#name-h-hhd", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(d - 0.4), 1.2)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= STALL: a marble stable with an arched door, the horse looks out over the half door (c05) =================
{
  const p = "stall";
  const [s, d] = S(p);
  const STALLSV = SV(760, 600, `<path d="${rr(30, 540, 700, 52, 14)}" fill="${MARBLED}" stroke="${K}" stroke-width="8"/>
    <path d="${rr(60, 140, 640, 410, 18)}" fill="${MARBLE}" stroke="${K}" stroke-width="8"/>
    <path d="M150 220 C190 200 200 250 236 236 M560 210 C600 240 620 214 650 244 M150 460 C180 440 200 480 236 466 M560 470 C590 450 620 494 650 474 M300 180 C330 170 350 196 380 186" fill="none" stroke="${VEIN}" stroke-width="5" stroke-linecap="round"/>
    <path d="${rr(78, 150, 58, 392, 10)}" fill="${MARBLE}" stroke="${K}" stroke-width="6"/><path d="${rr(624, 150, 58, 392, 10)}" fill="${MARBLE}" stroke="${K}" stroke-width="6"/>${flutes([98, 116, 644, 662], 166, 528)}
    <path d="M20 150 L380 26 L740 150 Z" fill="${MARBLE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M100 136 L380 44 L660 136 Z" fill="${MARBLED}" opacity=".7"/>
    <path d="${circ(380, 104, 28)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>
    <path d="M240 540 V330 A140 140 0 0 1 520 330 V540 Z" fill="#2A1D3E" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M232 334 A148 148 0 0 1 528 334" fill="none" stroke="${MARBLED}" stroke-width="14"/>`);
  const DOOR = SV(280, 110, `<path d="${rr(6, 6, 268, 98, 12)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/><path d="M24 22 L256 88 M24 88 L256 22" stroke="${LEATHER}" stroke-width="8" stroke-linecap="round"/><path d="${circ(140, 55, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`);
  const SHINE = SV(120, 560, `<path d="M40 0 H80 L60 560 H20 Z" fill="#fff" opacity=".55"/>`);
  scenes.push(scene(p, "Marmor-Stall mit Pferd in der Tuer", s, d,
    `#stall-st{${abs(160, 790, 760, 600)}transform-origin:50% 100%;}
     #stall-cp{${abs(220, 930, 640, 410)}overflow:hidden;border-radius:18px;}
     #stall-sh{${abs(-120, 0, 120, 410)}}
     #stall-ho{${abs(429, 1036, 223, 267)}transform-origin:50% 100%;}
     #stall-dr{${abs(400, 1226, 280, 110)}}`,
    `      <div id="stall-st" class="stall-stk">${STALLSV}
      </div>
      <div id="stall-cp"><div id="stall-sh">${SHINE}</div></div>
      <div id="stall-ho">${HORSE("stall-h")}</div>
      <div id="stall-dr" class="stall-stk">${DOOR}</div>
${SPARKS(p, [[200, 900], [880, 900], [540, 870]], 54)}`,
    `${horseSet("stall-h")}
${pop("#stall-st", 0, 0.9, 0.3, 0, 30)}
${pop("#stall-dr", 0, 0.9, 0.3, 0, 30)}
      // the horse peeks out over the half door, a shine sweeps over the marble
      tl.fromTo("#stall-ho", { y: 120 }, { y: 0, duration: 0.4, ease: "power3.out", immediateRender: true }, 0.25);
      // (the shine stays inside x 80-1000 and is faded out at both ends)
      tl.fromTo("#stall-sh", { x: 0, opacity: 0 }, { keyframes: { x: [0, 760], opacity: [0, 1, 1, 0] }, duration: 0.8, ease: "power1.inOut", immediateRender: true }, 0.5);
${loopKF("#stall-h-hhd", "{ rotation: [0, 4, 0, -4, 0] }", 0.7, f2(d - 0.8), 1.5)}
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= KRIPPE: an ivory manger full of hay, a shine sweep, sparkles (c06) =================
{
  const p = "krippe";
  const [s, d] = S(p);
  const KR = SV(640, 400, `<path d="${rr(100, 290, 40, 102, 14)}" fill="${IVORY}" stroke="${K}" stroke-width="7"/><path d="${rr(500, 290, 40, 102, 14)}" fill="${IVORY}" stroke="${K}" stroke-width="7"/>
    <path d="M80 120 C96 64 136 92 158 52 C182 92 220 42 250 82 C282 32 320 82 342 40 C370 90 410 48 432 82 C462 40 500 92 520 58 C542 100 560 90 570 120 Z" fill="#E8C35A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M140 96 L170 66 M300 92 L330 56 M440 96 L470 70" stroke="#C99A2E" stroke-width="5" stroke-linecap="round"/>
    <path d="M40 124 H600 L548 300 H92 Z" fill="${IVORY}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M140 210 C160 176 204 176 214 206 C224 236 268 236 288 206 M352 206 C372 236 416 236 426 206 C436 176 480 176 500 210" fill="none" stroke="#E6D3A8" stroke-width="8" stroke-linecap="round"/>
    <path d="${circ(320, 206, 22)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>
    <path d="${rr(24, 106, 592, 36, 18)}" fill="#FFFBEF" stroke="${K}" stroke-width="7"/><path d="M60 118 H300" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Elfenbein-Krippe mit Heu", s, d,
    `#krippe-kr{${abs(220, 910, 640, 400)}transform-origin:50% 100%;}
     #krippe-cp{${abs(260, 1034, 560, 176)}overflow:hidden;}
     #krippe-sh{${abs(-120, -20, 80, 230)}background:rgba(255,255,255,.7);transform:skewX(-18deg);}
     #krippe-sw{${abs(0, 0, 80, 230)}}`,
    `      <div id="krippe-kr" class="krippe-stk">${KR}</div>
      <div id="krippe-cp"><div id="krippe-sw"><div id="krippe-sh"></div></div></div>
${SPARKS(p, [[190, 950], [890, 960], [300, 1350], [780, 1350]], 56)}`,
    `${pop("#krippe-kr", 0, 0.85, 0.3, 0, 26)}
      tl.fromTo("#krippe-sw", { x: 0, opacity: 0 }, { keyframes: { x: [0, 660], opacity: [0, 1, 1, 0] }, duration: 0.7, ease: "power1.inOut", immediateRender: true }, 0.35);
${loopKF("#krippe-kr", "{ rotation: [0, -1, 0, 1, 0] }", 0.4, f2(d - 0.5), 1.4)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= DECKE: a purple blanket with a gold border waves, a gem collar sparkles (c07) =================
{
  const p = "decke";
  const [s, d] = S(p);
  const BL = SV(560, 360, `<path d="M20 30 C140 10 280 40 400 20 C460 12 510 18 540 26 L540 290 C430 300 300 280 180 300 C110 310 60 304 20 296 Z" fill="${PURPLE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M46 54 C150 38 280 62 400 44 C450 38 490 42 514 48 L514 268 C420 276 300 258 180 276 C116 284 72 280 46 274 Z" fill="none" stroke="${GOLD}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M70 80 C150 66 230 80 300 72" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".25"/>
    <g transform="translate(208 102) scale(0.6)">${laurelG(GOLD, GOLDD)}</g>
    ${Array.from({ length: 10 }, (_, i) => { const x = 40 + i * 52, y = 300 - 12 * Math.sin((i / 9) * Math.PI); return `<path d="M${x} ${f1(y - 4)} V${f1(y + 26)}" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M${x} ${f1(y - 4)} V${f1(y + 26)}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>`; }).join("")}`);
  const GEMS = [RED, MINT, SEA, PINK, RED, MINT, SEA];
  const COL = SV(420, 300, `<path d="${ell(210, 110, 190, 96)} ${ell(210, 104, 150, 70)}" fill-rule="evenodd" fill="${GOLD}" stroke="${K}" stroke-width="8"/>
    ${GEMS.map((c, i) => { const a = ((20 + i * 23.3) * Math.PI) / 180; return `<path d="${circ(210 + 170 * Math.cos(a), 108 + 84 * Math.sin(a), 17)}" fill="${c}" stroke="${K}" stroke-width="6"/>`; }).join("")}
    <path d="M210 196 L252 240 L210 292 L168 240 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M196 226 L210 212" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`);
  scenes.push(scene(p, "Purpurdecke und Edelstein-Halsband", s, d,
    `#decke-bl{${abs(140, 790, 560, 360)}transform-origin:0% 50%;}
     #decke-co{${abs(450, 1100, 420, 300)}transform-origin:50% 0%;}`,
    `      <div id="decke-bl" class="decke-stk">${BL}</div>
      <div id="decke-co" class="decke-stk">${COL}</div>
${SPARKS(p, [[600, 1330], [470, 1180], [850, 1150], [770, 800]], 52)}`,
    `${pop("#decke-bl", 0, 0.85, 0.3, -4, 0)}
${pop("#decke-co", 0.1, 0.7, 0.3, 6, 30)}
${loopKF("#decke-bl", "{ skewY: [0, 3, 0, -3, 0], scaleX: [1, 0.97, 1, 0.97, 1] }", 0.35, f2(d - 0.45), 1.0)}
${loopKF("#decke-co", "{ rotation: [0, 3, 0, -3, 0] }", 0.45, f2(d - 0.55), 1.2)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= ROLLE: a big scroll unrolls from the middle, lines are written, a quill moves (c08) =================
{
  const p = "rolle";
  const [s, d] = S(p);
  const QUILL = SV(130, 240, `<path d="M118 6 C60 30 30 100 22 200 C60 160 104 100 118 6 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M110 20 C80 70 50 130 26 214" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M26 206 L14 236" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`);
  const LINES = [[70, 520], [130, 600], [190, 460], [250, 560]];
  scenes.push(scene(p, "Schriftrolle rollt auf, Feder schreibt", s, d,
    `#rolle-pa{${abs(190, 880, 700, 360)}background:${PAPER};border:8px solid ${K};border-radius:12px;transform-origin:50% 50%;}
     ${LINES.map(([y, w], i) => `#rolle-l${i}{${abs(60, y, w, 26)}border-radius:13px;background:${INK};transform-origin:0% 50%;}`).join("\n     ")}
     #rolle-r0{${abs(150, 860, 60, 400)}background:${BROWN};border:8px solid ${K};border-radius:30px;}
     #rolle-r1{${abs(870, 860, 60, 400)}background:${BROWN};border:8px solid ${K};border-radius:30px;}
     #rolle-q{${abs(640, 820, 130, 240)}transform-origin:10% 100%;}`,
    `      <div id="rolle-pa" class="rolle-stk">
${LINES.map((_, i) => `        <div id="rolle-l${i}"></div>`).join("\n")}
      </div>
      <div id="rolle-r0" class="rolle-stk"></div><div id="rolle-r1" class="rolle-stk"></div>
      <div id="rolle-q" class="rolle-stk">${QUILL}</div>`,
    `      tl.fromTo("#rolle-pa", { scaleX: 0.1 }, { scaleX: 1, duration: 0.5, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#rolle-r0", { x: 330 }, { x: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#rolle-r1", { x: -330 }, { x: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0);
${pop("#rolle-q", 0, 0.7, 0.3)}
      // the lines are written one after the other, the quill follows the line ends
${LINES.map(([y, w], i) => `      tl.fromTo("#rolle-l${i}", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power1.inOut", immediateRender: true }, ${f2(0.45 + i * 0.3)});`).join("\n")}
      tl.to("#rolle-q", { keyframes: { x: [${LINES.map(([, w]) => w - 520).join(", ")}, 0], y: [${LINES.map(([y]) => y - 40).join(", ")}, 0], rotation: [0, -8, 0, -8, 0] }, duration: 1.3, ease: "none" }, 0.45);`));
}

// ================= KONSUL: the horse on the senate chair, two togas (senators without faces) recoil, exclamation marks (c09) =================
{
  const p = "konsul";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pferd auf dem Senatsstuhl, Senatoren-Togen entsetzt", s, d,
    `#konsul-cb{${abs(396, 900, 289, 289)}}
     #konsul-ho{${abs(411, 820, 259, 310)}transform-origin:50% 100%;}
     #konsul-se{${abs(379, 1100, 322, 182)}}
     #konsul-t0{${abs(150, 960, 198, 342)}transform-origin:50% 100%;}
     #konsul-t1{${abs(732, 960, 198, 342)}transform-origin:50% 100%;}
     #konsul-e0{${abs(219, 800, 60, 120)}transform-origin:50% 100%;}
     #konsul-e1{${abs(801, 800, 60, 120)}transform-origin:50% 100%;}`,
    `      <div id="konsul-cb" class="konsul-stk">${CHAIRBACK}</div>
      <div id="konsul-ho" class="konsul-stk">${HORSE("konsul-h", { laurel: true })}</div>
      <div id="konsul-se" class="konsul-stk">${CHAIRSEAT}</div>
      <div id="konsul-t0" class="konsul-stk">${TOGA}</div>
      <div id="konsul-t1" class="konsul-stk"><div style="position:absolute;inset:0;transform:scaleX(-1);">${TOGA}</div></div>
      <div id="konsul-e0" class="konsul-stk">${EXCL()}</div>
      <div id="konsul-e1" class="konsul-stk">${EXCL()}</div>`,
    `${horseSet("konsul-h")}
${pop("#konsul-cb", 0, 0.85, 0.25)}
${pop("#konsul-ho", 0, 0.85, 0.3, 0, 30)}
${pop("#konsul-se", 0, 0.85, 0.25)}
${pop("#konsul-t0", 0, 0.85, 0.25)}
${pop("#konsul-t1", 0, 0.85, 0.25)}
      // the senators recoil in horror, exclamation marks pop up
      tl.to("#konsul-t0", { rotation: -5, x: -6, duration: 0.25, ease: "power3.out" }, 0.35);
      tl.to("#konsul-t1", { rotation: 5, x: 6, duration: 0.25, ease: "power3.out" }, 0.35);
${popWhole("#konsul-e0", 0.4)}
${popWhole("#konsul-e1", 0.4)}
${loopKF("#konsul-e0", "{ rotation: [0, -10, 0, 10, 0] }", 0.7, f2(d - 0.8), 0.5)}
${loopKF("#konsul-e1", "{ rotation: [0, 10, 0, -10, 0] }", 0.7, f2(d - 0.8), 0.5)}
${loopKF("#konsul-t0", "{ y: [0, -6, 0] }", 0.65, f2(d - 0.75), 0.4)}
${loopKF("#konsul-t1", "{ y: [0, -6, 0] }", 0.65, f2(d - 0.75), 0.4)}
      // the horse nods proudly
${loopKF("#konsul-h-hhd", "{ rotation: [0, -5, 0, 5, 0], y: [0, -6, 0, -6, 0] }", 0.4, f2(d - 0.5), 1.2)}`));
}

// ================= AMT: a podium of three marble steps, the top one is the plate KONSUL, a gold laurel above with turning rays (c10) =================
{
  const p = "amt";
  const [s, d] = S(p);
  const RAYS = SV(400, 400, `<g id="amt-rg">` + Array.from({ length: 12 }, (_, i) => { const a0 = (i / 12) * Math.PI * 2, a1 = a0 + Math.PI / 24; return `<path d="M200 200 L${f1(200 + 200 * Math.cos(a0))} ${f1(200 + 200 * Math.sin(a0))} L${f1(200 + 200 * Math.cos(a1))} ${f1(200 + 200 * Math.sin(a1))} Z" fill="${YEL}" opacity=".4"/>`; }).join("") + `</g>`);
  const STEP = (id, l, t, w, h) => `      <div id="${id}" class="amt-stk" style="${abs(l, t, w, h)}background:${MARBLE};border:7px solid ${K};border-radius:14px;"><div style="position:absolute;left:14px;right:14px;top:12px;height:10px;border-radius:5px;background:#fff;opacity:.7;"></div></div>`;
  scenes.push(scene(p, "Podest mit drei Stufen, oben KONSUL, goldener Lorbeer", s, d,
    `#amt-ry{${abs(340, 735, 400, 400)}transform-origin:50% 50%;}
     #amt-lr{${abs(420, 850, 240, 150)}transform-origin:50% 100%;}
     #amt-pl{transform-origin:50% 100%;}`,
    `      <div id="amt-ry">${RAYS}</div>
${STEP("amt-st0", 160, 1270, 760, 120)}
${STEP("amt-st1", 260, 1150, 560, 128)}
${plate("amt-pl", 350, 1026, 380, 132, "KONSUL", 86, `background:${MARBLE};`)}
      <div id="amt-lr" class="amt-stk">${LAUREL(GOLD, GOLDD)}</div>
${SPARKS(p, [[300, 900], [780, 900], [210, 1200], [870, 1200]], 52)}`,
    `${pop("#amt-st0", 0, 0.9, 0.25, 0, 20)}
${pop("#amt-st1", 0.05, 0.85, 0.25, 0, 20)}
      // the top step carries the plate KONSUL: it appears as a whole
${popWhole("#amt-pl", 0.1)}
${pop("#amt-ry", 0.2, 0.6, 0.35)}
      gsap.set("#amt-rg", { svgOrigin: "200 200" });
      tl.fromTo("#amt-rg", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);
      tl.fromTo("#amt-lr", { y: -60, scale: 0.6 }, { y: 0, scale: 1, duration: 0.4, ease: "power3.out", immediateRender: true }, 0.15);
${loopKF("#amt-lr", "{ y: [0, -10, 0] }", 0.6, f2(d - 0.7), 1.0)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= CHECK: a sheet with the horse and lines; a stamp drops and leaves FAKT-CHECK (c11) =================
{
  const p = "check";
  const [s, d] = S(p);
  const HIT = 0.45;
  scenes.push(scene(p, "Stempel FAKT-CHECK", s, d,
    `#check-sh{position:absolute;inset:0;}
     #check-pp{${abs(200, 860, 680, 500)}background:${PAPER};border:8px solid ${K};border-radius:16px;}
     #check-ho{${abs(30, 24, 150, 179)}}
     ${[[210, 50, 400], [210, 104, 330], [210, 158, 380]].map(([x, y, w], i) => `#check-l${i}{${abs(x, y, w, 24)}border-radius:12px;background:${INK};}`).join("\n     ")}
     #check-st{${abs(430, 760, 220, 260)}transform-origin:50% 100%;}`,
    `      <div id="check-sh">
      <div id="check-pp" class="check-stk">
        <div id="check-ho">${HORSE("check-h")}</div>
        <div id="check-l0"></div><div id="check-l1"></div><div id="check-l2"></div>
${plate("check-im", 34, 250, 600, 150, "FAKT-CHECK", 86, `background:rgba(255,59,59,.08);border-color:${RED};`, RED)}
      </div>
      </div>
      <div id="check-st" class="check-stk">${STAMP}</div>`,
    `${horseSet("check-h")}
${pop("#check-pp", 0, 0.9, 0.25)}
${pop("#check-st", 0, 0.85, 0.2)}
      // the stamp hovers, then drops straight down onto the sheet
      tl.to("#check-st", { keyframes: { y: [0, -14, 0] }, duration: 0.22, ease: "sine.inOut" }, 0.02);
      tl.to("#check-st", { y: 250, duration: 0.2, ease: "power2.in" }, ${f2(HIT - 0.2)});
      tl.to("#check-st", { keyframes: { scaleY: [1, 0.86, 1.02, 1], scaleX: [1, 1.06, 0.99, 1] }, duration: 0.22, ease: "none" }, ${HIT});
      // the imprint is there as a whole the moment the stamp lifts off it
      gsap.set("#check-im", { rotation: -5, opacity: 0 });
      tl.to("#check-st", { y: 40, x: 250, rotation: 14, duration: 0.35, ease: "power2.out" }, ${f2(HIT + 0.22)});
      tl.set("#check-im", { opacity: 1 }, ${f2(HIT + 0.22)});
      tl.fromTo("#check-im", { scale: 1.1 }, { scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, ${f2(HIT + 0.22)});
      tl.to("#check-sh", { keyframes: { x: [0, -10, 8, -5, 2, 0], y: [0, 6, -4, 2, 0, 0] }, duration: 0.4, ease: "sine.inOut" }, ${HIT});
${loopKF("#check-st", "{ y: [40, 30, 40] }", f2(HIT + 0.6), f2(d - HIT - 0.7), 0.6)}`));
}

// ================= QUELLEN: two upright scrolls with name plates SUETON / CASSIUS DIO, between them a dashed plan of the horse on the chair (c12) =================
{
  const p = "quellen";
  const [s, d] = S(p);
  const PLAN = SV(220, 220, `<path d="${rr(10, 10, 200, 200, 30)}" fill="rgba(91,184,232,.25)" stroke="#fff" stroke-width="6" stroke-dasharray="16 10"/>
    <path d="M70 60 C70 40 150 40 150 60 C152 92 146 118 142 140 L78 140 C74 118 68 92 70 60 Z" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="12 8" stroke-linejoin="round"/>
    <path d="M50 150 H170 M60 160 L160 196 M160 160 L60 196" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="12 8" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Zwei Schriftrollen SUETON und CASSIUS DIO, gestrichelter Plan", s, d,
    `#quellen-r0{${abs(150, 820, 240, 380)}transform-origin:50% 100%;}
     #quellen-r1{${abs(670, 820, 240, 380)}transform-origin:50% 100%;}
     #quellen-pn{${abs(420, 880, 220, 220)}transform-origin:50% 50%;}`,
    `      <div id="quellen-r0" class="quellen-stk">${SCROLLV}</div>
      <div id="quellen-r1" class="quellen-stk">${SCROLLV}</div>
      <div id="quellen-pn">${PLAN}</div>
${plate("quellen-p0", 120, 1222, 320, 112, "SUETON", 76, `background:${CREAM};`)}
${plate("quellen-p1", 600, 1210, 362, 196, "CASSIUS|DIO", 76, `background:${CREAM};`)}`,
    `${pop("#quellen-r0", 0, 0.85, 0.3, -5, 24)}
${pop("#quellen-r1", 0.05, 0.85, 0.3, 5, 24)}
      // both name plates appear as a whole, at the same time
${popWhole("#quellen-p0", 0.2)}
${popWhole("#quellen-p1", 0.2)}
      // the plan is only dashed: it appears, then pulses softly
${pop("#quellen-pn", 0.45, 0.6, 0.3)}
${loopKF("#quellen-pn", "{ opacity: [1, 0.55, 1] }", 0.8, f2(d - 0.9), 0.8)}
${loopKF("#quellen-r0", "{ rotation: [0, -2, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#quellen-r1", "{ rotation: [0, 2, 0] }", 0.4, f2(d - 0.5), 1.0)}`));
}

// ================= NIE: a certificate KONSUL with the horse on its chair; a huge stamp imprint NIE slams onto it (c13, the punchline) =================
{
  const p = "nie";
  const [s, d] = S(p);
  const HIT = 0.3;
  scenes.push(scene(p, "Urkunde KONSUL, grosser Stempel NIE", s, d,
    `#nie-sh{position:absolute;inset:0;}
     #nie-pp{${abs(170, 800, 740, 560)}background:${PAPER};border:8px solid ${K};border-radius:16px;}
     #nie-bd{position:absolute;left:14px;top:14px;right:14px;bottom:14px;border:6px solid ${PURPLE};border-radius:10px;}
     #nie-ho{${abs(276, 140, 170, 203)}}
     #nie-se{${abs(256, 300, 210, 119)}}
     #nie-lr{${abs(30, 30, 120, 75)}} #nie-lr2{${abs(574, 30, 120, 75)}}
     #nie-im{transform-origin:50% 50%;}`,
    `      <div id="nie-sh">
      <div id="nie-pp" class="nie-stk"><div id="nie-bd"></div>
${plate("nie-ti", 200, 34, 324, 108, "KONSUL", 76, `background:${CREAM};`)}
        <div id="nie-lr">${LAUREL(GOLD, GOLDD)}</div><div id="nie-lr2">${LAUREL(GOLD, GOLDD)}</div>
        <div id="nie-ho">${HORSE("nie-h", { laurel: true })}</div>
        <div id="nie-se">${CHAIRSEAT}</div>
${plate("nie-im", 120, 190, 480, 270, "NIE", 180, `background:rgba(255,59,59,.12);border-color:${RED};border-width:12px;`, RED)}
      </div>
      </div>`,
    `${horseSet("nie-h")}
${pop("#nie-pp", 0, 0.9, 0.25)}
      // the stamp imprint slams down as a whole (big, rotated), the sheet shakes
      gsap.set("#nie-im", { opacity: 0, rotation: -10 });
      tl.set("#nie-im", { opacity: 1 }, ${HIT});
      tl.fromTo("#nie-im", { scale: 1.6 }, { scale: 1, duration: 0.16, ease: "power3.in", immediateRender: false }, ${HIT});
      tl.to("#nie-sh", { keyframes: { x: [0, -14, 10, -6, 3, 0], y: [0, 8, -5, 3, 0, 0] }, duration: 0.45, ease: "sine.inOut" }, ${f2(HIT + 0.16)});
      tl.to("#nie-im", { keyframes: { scale: [1, 1.04, 1] }, duration: 0.5, ease: "sine.inOut" }, ${f2(HIT + 0.9)});`));
}

// ================= LUPE: a magnifier glides over a scroll and stops at a little horse icon (c14) =================
{
  const p = "lupe";
  const [s, d] = S(p);
  const LENS = SV(300, 300, `<path d="M172 172 L272 272" stroke="${K}" stroke-width="42" stroke-linecap="round"/><path d="M172 172 L272 272" stroke="${BROWN}" stroke-width="26" stroke-linecap="round"/>
    <path d="${circ(110, 110, 90)}" fill="rgba(190,230,255,.35)" stroke="${K}" stroke-width="28"/><path d="${circ(110, 110, 90)}" fill="none" stroke="${GOLD}" stroke-width="14"/>
    <path d="M56 84 A62 62 0 0 1 94 50" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Lupe ueber Schriftrolle", s, d,
    `#lupe-pa{${abs(190, 960, 700, 330)}background:${PAPER};border:8px solid ${K};border-radius:12px;}
     ${[[60, 50, 500], [60, 110, 420], [60, 170, 470], [60, 230, 300]].map(([x, y, w], i) => `#lupe-l${i}{${abs(x, y, w, 24)}border-radius:12px;background:${INK};}`).join("\n     ")}
     #lupe-hi{${abs(520, 150, 120, 143)}}
     #lupe-r0{${abs(150, 940, 60, 370)}background:${BROWN};border:8px solid ${K};border-radius:30px;}
     #lupe-r1{${abs(870, 940, 60, 370)}background:${BROWN};border:8px solid ${K};border-radius:30px;}
     #lupe-lg{${abs(250, 860, 300, 300)}transform-origin:37% 37%;}`,
    `      <div id="lupe-pa" class="lupe-stk">
${[0, 1, 2, 3].map((i) => `        <div id="lupe-l${i}"></div>`).join("\n")}
        <div id="lupe-hi">${HORSE("lupe-h")}</div>
      </div>
      <div id="lupe-r0" class="lupe-stk"></div><div id="lupe-r1" class="lupe-stk"></div>
      <div id="lupe-lg" class="lupe-stk">${LENS}</div>`,
    `${horseSet("lupe-h")}
${pop("#lupe-pa", 0, 0.9, 0.25)}
${pop("#lupe-r0", 0, 0.9, 0.25)}
${pop("#lupe-r1", 0, 0.9, 0.25)}
${pop("#lupe-lg", 0, 0.7, 0.3)}
      // the magnifier searches along the lines, then stops over the little horse and zooms in
      tl.to("#lupe-lg", { keyframes: { x: [0, 160, 40, 300, 370], y: [0, 60, 150, 110, 230] }, duration: 1.1, ease: "sine.inOut" }, 0.3);
      tl.to("#lupe-lg", { keyframes: { scale: [1, 1.12, 1.06] }, duration: 0.35, ease: "power2.out" }, 1.4);`));
}

// ================= SPOTT: the horse grins and winks with ONE eye at two togas (senators without faces) who duck (c15) =================
{
  const p = "spott";
  const [s, d] = S(p);
  const DROP = SV(40, 56, `<path d="M20 4 Q36 30 32 42 Q26 54 14 50 Q4 44 8 30 Q12 18 20 4 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/>`);
  const WINK = 0.6;
  scenes.push(scene(p, "Pferd zwinkert mit einem Auge, Senatoren-Togen", s, d,
    `#spott-ho{${abs(600, 860, 306, 366)}transform-origin:50% 100%;}
     #spott-t0{${abs(130, 1070, 165, 285)}transform-origin:50% 100%;}
     #spott-t1{${abs(330, 1070, 165, 285)}transform-origin:50% 100%;}
     #spott-d0{${abs(290, 1050, 40, 56)}opacity:0;} #spott-d1{${abs(490, 1050, 40, 56)}opacity:0;}
     #spott-sp{${abs(850, 930, 60, 60)}}`,
    `      <div id="spott-ho" class="spott-stk">${HORSE("spott-h", { laurel: true, wink: true, grin: true })}</div>
      <div id="spott-t0" class="spott-stk">${TOGA}</div>
      <div id="spott-t1" class="spott-stk">${TOGA}</div>
      <div id="spott-d0">${DROP}</div><div id="spott-d1">${DROP}</div>
      <div id="spott-sp" class="spk">${SPARK("#fff")}</div>`,
    `${horseSet("spott-h", { wink: true })}
${pop("#spott-ho", 0, 0.85, 0.3, 0, 24)}
${pop("#spott-t0", 0, 0.85, 0.25)}
${pop("#spott-t1", 0.05, 0.85, 0.25)}
      // the horse winks with its right eye only (the left one stays open), a sparkle at the eye
      tl.to("#spott-h-hlR", { keyframes: { scaleY: [0, 1, 1, 0] }, duration: 0.45, ease: "none" }, ${WINK});
      gsap.set("#spott-sp", { scale: 0, transformOrigin: "50% 50%" });
      tl.to("#spott-sp", { keyframes: { scale: [0, 1, 0.6, 1, 0], rotation: [0, 90] }, duration: 0.7, ease: "sine.inOut" }, ${f2(WINK + 0.1)});
      tl.to("#spott-h-hhd", { keyframes: { rotation: [0, 6, 0] }, duration: 0.5, ease: "sine.inOut" }, ${WINK});
      // the senators duck and sweat
      tl.to(["#spott-t0", "#spott-t1"], { scaleY: 0.9, duration: 0.25, ease: "power2.out" }, ${f2(WINK + 0.2)});
      tl.fromTo("#spott-d0", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 10, 40] }, duration: 0.8, ease: "power1.in", immediateRender: true }, ${f2(WINK + 0.3)});
      tl.fromTo("#spott-d1", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 10, 40] }, duration: 0.8, ease: "power1.in", immediateRender: true }, ${f2(WINK + 0.45)});
${loopKF("#spott-h-hlr", "{ y: [0, -5, 0] }", 1.2, f2(d - 1.3), 0.7)}
${loopKF("#spott-t0", "{ rotation: [0, -3, 0, 3, 0] }", 1.2, f2(d - 1.3), 0.8)}
${loopKF("#spott-t1", "{ rotation: [0, 3, 0, -3, 0] }", 1.2, f2(d - 1.3), 0.8)}`));
}

// ================= FRAGE + loop: a comment card and a question badge; the horse tosses its laurel to Klotz; then the hook picture again (c16 + c17) =================
const LOR_REL = 0.9;                       // the horse's laurel leaves its head (relative to the scene)
const HOSPOS = [140, 1060, 0.889];         // horse in the frage scene: left, top, scale (its laurel = Klotz's k-lor, same place and size)
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const CARD = SV(680, 340, `<path d="M40 10 H640 C662 10 670 18 670 40 V230 C670 252 662 260 640 260 H220 L150 330 L156 260 H40 C18 260 10 252 10 230 V40 C10 18 18 10 40 10 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`);
  const QB = SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><text x="65" y="98" text-anchor="middle" font-family="Lilita One" font-size="90" fill="${K}" stroke="#fff" stroke-width="6" paint-order="stroke fill" letter-spacing="2">?</text>`);
  const hookIds = [`#${p}-cl`, `#${p}-cr`, `#${p}-cb`, `#${p}-ho`, `#${p}-se`, ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-cd", "#frage-mi", "#frage-l0", "#frage-l1", "#frage-l2", "#frage-qb", "#frage-hs"];
  const [hl, ht, hs] = HOSPOS;
  scenes.push(scene(p, "Kommentar-Frage, Pferd wirft Klotz den Lorbeer zu, Loop", s, d, hookCss(p) + `
     #frage-cd{${abs(140, 720, 680, 340)}transform-origin:20% 100%;}
     #frage-mi{${abs(176, 760, 160, 100)}}
     ${[[370, 776, 380], [370, 836, 300], [180, 900, 560]].map(([x, y, w], i) => `#frage-l${i}{${abs(x, y, w, 30)}border-radius:15px;background:${INK};transform-origin:0% 50%;}`).join("\n     ")}
     #frage-qb{${abs(838, 740, 130, 130)}transform-origin:50% 50%;}
     #frage-hs{${abs(hl, ht, f1(360 * hs), f1(430 * hs))}transform-origin:50% 100%;}`,
    hookBody(p) + `
      <div id="frage-cd" class="frage-stk">${CARD}</div>
      <div id="frage-mi">${LAUREL()}</div>
${[0, 1, 2].map((i) => `      <div id="frage-l${i}"></div>`).join("\n")}
      <div id="frage-qb" class="frage-stk">${QB}</div>
      <div id="frage-hs" class="frage-stk">${HORSE("frage-x", { laurel: true, grin: true })}</div>`,
    `${horseSet(p + "-h")}
${horseSet("frage-x")}
      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-cd", 0, 0.7, 0.3)}
${pop("#frage-mi", 0.05, 0.6, 0.25)}
${pop("#frage-hs", 0, 0.85, 0.3, 0, 24)}
${[0, 1, 2].map((i) => `      tl.fromTo("#frage-l${i}", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
      tl.fromTo("#frage-qb", { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#frage-qb", "{ y: [0, 10, 0] }", 1.1, f2(LOOP - 1.15), 0.6)}
${loopKF("#frage-cd", "{ y: [0, -6, 0] }", 0.4, f2(LOOP - 0.45), 0.9)}
      // the horse nods and tosses its laurel (from here on it is Klotz's prop k-lor, same place and size)
      tl.to("#frage-x-hhd", { keyframes: { rotation: [0, -8, 10, 0] }, duration: 0.5, ease: "sine.inOut" }, ${f2(LOR_REL - 0.2)});
      tl.set("#frage-x-hlr", { opacity: 0 }, ${LOR_REL});
${loopKF("#frage-x-hhd", "{ rotation: [0, 4, 0, -4, 0] }", f2(LOR_REL + 0.4), f2(LOOP - LOR_REL - 0.45), 1.0)}
      // loop (${LOOP}): hard switch in one frame - card and horse gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night sky over Rome, faint stars that twinkle in whole periods (loop-seamless), a marble floor with a smooth mosaic band =================
{
  const RS = mulberry32(37);
  const ST = Array.from({ length: 28 }, () => ({ x: 20 + Math.floor(RS() * 1040), y: 40 + Math.floor(RS() * 1100), r: 2 + Math.floor(RS() * 4), a: 0.25 + RS() * 0.4 }));
  const TW = ST.slice(0, 10);
  const P = LAST + 1 / 30;
  const TILE = Array.from({ length: 18 }, (_, i) => `<path d="${rr(6 + i * 60, 1618, 48, 40, 12)}" fill="${i % 2 ? "#B98A2A" : "#5A3480"}" opacity=".8"/>`).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1128 0%, #1A1F4E 52%, #33285A 80%, #4A3462 100%); }
    #bg-st, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-st" width="1080" height="1920" viewBox="0 0 1080 1920">
${ST.map((q, i) => `      <path id="bg-t${i}" d="${circ(q.x, q.y, q.r)}" fill="#fff" opacity="${f2(q.a)}"/>`).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1590 H1080 V1920 H0 Z" fill="#3B3566"/>
      <path d="M0 1600 H1080 V1676 H0 Z" fill="#2A2550"/>
      ${TILE}
      <path d="M0 1600 H1080 M0 1676 H1080" stroke="#8C7FB8" stroke-width="6"/>
      <path d="M60 1760 C200 1740 300 1790 420 1770 M620 1830 C760 1806 880 1850 1020 1826" fill="none" stroke="#5A5290" stroke-width="7" stroke-linecap="round"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // ten stars twinkle: whole periods over the film, so the last frame leads straight back into frame 0
${TW.map((q, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(q.a)} }, { opacity: 0.05, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Against orphans, over-wide lines (> 920 px) and > 6 words (each change keeps the meaning):
// Hook (review round 1): a date badge "Vor fast 2.000 Jahren" (red pill, 80 px Lilita, white digits with a 16 px outline; a dateline, not a caption
// word, but its 4 words count for the reading time: hook 3.3 s) above "Ein PFERD in / der Regierung?!"; the second insert is "Im antiken ROM." (no
// second date). Body text 89 px with +1.5 % letter spacing (about as wide as 92 px without, but the fills no longer touch).
// "Konsul wurde / das Pferd NIE." (NIE 205 px, still the largest type: the stamp NIE is 180 px; 230 px would make the line 926 px). "Viele Historiker / glauben aber:" stays: without "aber" either
// "glauben:" is alone in the last line or "Historiker glauben:" is wider than 920 px. "Name: Incitatus." (one line; "INCITATUS" as keyword is 1050 px),
// "Angeblich: / ein Stall / aus MARMOR.", "Purpurdecken, / ein Halsband / mit JUWELEN." ("ein Edelstein-Halsband." is 1110 px; Juwelen = Edelsteine),
// "KONSUL will er / das Pferd machen." (= "Er will es zum KONSUL machen."; "KONSUL machen." is 935 px), "FAKT-CHECK: / Aber stimmt das?" (FAKT-CHECK
// is 840 px and cannot share the last line), "Viele Historiker / glauben aber:" ("Historiker glauben:" alone would leave "Viele" ... / one word),
// "Wen machst du / zum CHEF?" (= "Wen würdest du zum Chef machen?"; "zum CHEF machen?" is 980 px).
const HOOKW = ["#Vor fast 2.000 Jahren", "/", "Ein", "*PFERD", "in", "/", "der", "Regierung?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Im", "antiken", "*ROM."] },
  { id: "c03", words: ["Kaiser", "Caligula", "/", "liebt", "sein", "*PFERD."] },
  { id: "c04", words: ["Name:", "Incitatus."] },
  { id: "c05", words: ["Angeblich:", "/", "ein", "Stall", "/", "aus", "*MARMOR."] },
  { id: "c06", words: ["Eine", "*KRIPPE", "/", "aus", "Elfenbein."] },
  { id: "c07", words: ["Purpurdecken,", "/", "ein", "Halsband", "/", "mit", "*JUWELEN."] },
  { id: "c08", words: ["Und", "dann", "/", "heißt", "es:"] },
  { id: "c09", words: ["*KONSUL", "will", "er", "/", "das", "Pferd", "machen."], shake: true },
  { id: "c10", words: ["Zum", "höchsten", "/", "Amt", "im", "*STAAT."] },
  { id: "c11", words: ["*FAKT-CHECK:", "/", "Aber", "stimmt", "das?"] },
  { id: "c12", words: ["Die", "Quellen", "/", "schreiben:", "/", "nur", "*GEPLANT."] },
  { id: "c13", words: ["Konsul", "wurde", "/", "das", "Pferd", "!NIE."], shake: "y" },
  { id: "c14", words: ["Viele", "Historiker", "/", "glauben", "aber:"] },
  { id: "c15", words: ["Das", "war", "*SPOTT", "/", "über", "den", "Senat."] },
  { id: "c16", words: ["Wen", "machst", "du", "/", "zum", "*CHEF?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(w[0]) && w.length > 1 ? w[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? w.slice(1) : w).replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
    if (k === "#") return `<span id="${c.id}-yr" class="yr">${txt}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  const inner = spans.join(" ").replace(/ <br\/> /g, "<br/>");
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") { // the date badge: a dateline (not a caption word, so not in the 6-word limit), but its words count for the reading time
      bw += w.slice(1).split(/[ ~]/).length;
      if (!c.still && !c.loop) { capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${f2(c.s + 0.02)});\n`; full = Math.max(full, c.s + 0.02 + KD); }
      return;
    }
    wc += w.split("~").length;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s + 0.02 + n * STG);
    n++;
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      // the punchline only jumps (y), no sideways shake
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
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.01);
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 205); // punchline size: the largest type in the film
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: 89px; line-height: 1.12; color: #fff; letter-spacing: 0.015em; word-spacing: 0; }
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

// ================= Klotz (rig from Folge 1-19; new: a mini toga; gag: he raises his hand for the senate, the horse tosses him its laurel) =================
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
  proud:      { eye: 1.04, ps: 1, px: -16, py: 2, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -50, aL: 75 },
  // "me too!": the right arm straight up (he wants into the senate as well), eyes on the horse. The arm turns up behind his body
  // (clockwise to 200 deg, the same as -160), so it never sticks out sideways past x 1000 on its way up or down.
  raise:      { eye: 1.1, ps: 1.05, px: -14, py: -10, bL: -18, bR: -18, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.85, aR: 200, aL: 30 },
};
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
  <g id="k-toga">
    <path d="M44 264 C110 276 190 276 256 264 L256 268 C252 290 230 300 150 300 C70 300 48 290 44 268 Z" fill="${TOGAW}" stroke="#7A2E00" stroke-width="5" stroke-linejoin="round"/>
    <path d="M226 186 C250 204 258 232 256 266 L222 274 C226 244 222 214 208 196 Z" fill="${TOGAD}" stroke="#7A2E00" stroke-width="5" stroke-linejoin="round"/>
    <path d="M48 268 C112 280 188 280 252 268" fill="none" stroke="${PURPLE}" stroke-width="7" stroke-linecap="round"/>
    <path d="M222 196 C240 214 248 238 246 262" fill="none" stroke="${PURPLE}" stroke-width="6" stroke-linecap="round"/>
  </g>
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

// eyes always open: no mood closes the lids.
const LOOPK = C.c17[0];
const RAISE_T = f2(C.c09[0] + 0.45);           // "me too!" - he raises his hand for the senate
const LOR_T = f2(C.c16[0] + LOR_REL);          // the horse's laurel becomes Klotz's prop k-lor ...
const LOR_ON = f2(LOR_T + 0.6);                // ... and lands on his head
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "impressed"], [C.c04[0], "look"], [C.c05[0], "jawdrop"], [C.c06[0], "surprised"], [C.c07[0], "impressed"],
  [C.c08[0], "curious"], [C.c09[0], "surprised"], [RAISE_T, "raise"], [C.c10[0], "eager"], [C.c11[0], "nervous"], [C.c12[0], "look"],
  [C.c13[0], "jawdrop"], [C.c14[0], "curious"], [C.c15[0], "happy"], [C.c16[0], "eager"], [f2(LOR_ON + 0.05), "proud"], [LOOPK, "shock"],
];
// the laurel's start offset (its place on the horse's head in the frage scene) relative to its place on Klotz's head
const LOR_W = f1(240 * RING_S * HOSPOS[2]), LOR_H = f1(60 * RING_S * HOSPOS[2]), LOR_L = f1(830 - LOR_W / 2), LOR_TOP = 1498;
const [hl, ht, hs] = HOSPOS;
const LOR_DX = f1(hl + RING_X * hs - LOR_L), LOR_DY = f1(ht + RING_Y * hs - LOR_TOP);
export const KLOTZ_INFO = { RAISE_T, LOR_T, LOR_ON, LOOPK, EXEMPT: { "k-lor": [LOR_T, LOOPK] } };

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-lor", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set(["#k-lsp0", "#k-lsp1"], { scale: 0, rotation: 0, transformOrigin: "50% 50%" });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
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
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.05, 1], scaleX: [1, 1.04, 0.98, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
}
kJs += `      // GAG 1 (${RAISE_T}): KONSUL - Klotz in his mini toga raises his hand: he wants into the senate too (the arm waves)
      tl.to("#k-armR", { keyframes: { rotation: [200, 186, 200, 186, 200] }, duration: 1.2, ease: "sine.inOut" }, ${f2(RAISE_T + 0.4)});
      tl.to("#k-sq", { keyframes: { y: [0, -14, 0, -14, 0] }, duration: 1.2, ease: "sine.inOut" }, ${f2(RAISE_T + 0.4)});
      // GAG 2 (${LOR_T}): the horse tosses its laurel - it flies in an arc and lands on Klotz's head, two sparkles
      tl.set("#k-lor", { opacity: 1, x: ${LOR_DX}, y: ${LOR_DY} }, ${LOR_T});
      tl.to("#k-lor", { keyframes: { x: [${LOR_DX}, ${f1(LOR_DX * 0.55)}, ${f1(LOR_DX * 0.15)}, 0], y: [${LOR_DY}, ${f1(LOR_DY - 70)}, ${f1(LOR_DY * 0.45 - 40)}, 0], rotation: [0, -120, -260, -360] }, duration: 0.6, ease: "none" }, ${LOR_T});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.04, 1], scaleX: [1, 1.05, 0.98, 1] }, duration: 0.3, ease: "none" }, ${LOR_ON});
      tl.to("#k-lor", { keyframes: { y: [0, 8, -3, 0] }, duration: 0.3, ease: "none" }, ${LOR_ON});
${[0, 1].map((i) => `      tl.to("#k-lsp${i}", { keyframes: { scale: [0, 1, 0.5, 1, 0], rotation: [0, 180] }, duration: 0.9, ease: "sine.inOut" }, ${f2(LOR_ON + 0.1 + i * 0.3)});`).join("\n")}
      // loop (${LOOPK}): the laurel is gone, frame-0 shock pose - all in this very frame
      tl.set("#k-lor", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set(["#k-lsp0", "#k-lsp1"], { scale: 0, rotation: 0 }, ${LOOPK});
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
    #k-lor { left: 0; top: 0; width: ${LOR_W}px; height: ${LOR_H}px; transform-origin: 50% 50%; ${STK} }
    #k-lor-s { position: absolute; inset: 0; }
    #k-lsp0 { position: absolute; left: -30px; top: -20px; width: 44px; height: 44px; }
    #k-lsp1 { position: absolute; left: ${f1(LOR_W - 20)}px; top: -10px; width: 36px; height: 36px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-lpos" style="position:absolute;left:${f1(LOR_L - 700)}px;top:${f1(LOR_TOP - 1480)}px;width:${LOR_W}px;height:${LOR_H}px;">
        <div id="k-lor" class="k-prop"><div id="k-lor-s">${RING()}</div><div id="k-lsp0">${TSPARK}</div><div id="k-lsp1">${TSPARK}</div></div>
      </div>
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
const PUNCH_T = c("c13");
const sfx = [
  [0.0, "impact", 0.3], [0.0, "neigh", 0.3], [0.05, "twinkle", 0.25], [0.3, "boing", 0.2],
  [c("c02"), "whoosh1", 0.3], [c("c02") + 0.05, "pop1", 0.3], [c("c02") + 0.15, "unroll", 0.35], [c("c02") + 0.75, "ding", 0.2],
  [c("c03"), "pop2", 0.3], [c("c03") + 0.1, "heart", 0.3], [c("c03") + 0.4, "heart", 0.2], [c("c03") + 0.7, "heart", 0.2],
  [c("c04"), "pop1", 0.3], [c("c04") + 0.05, "kaching", 0.25], [c("c04") + 0.3, "clop", 0.3],
  [c("c05"), "whoosh2", 0.3], [c("c05") + 0.05, "rumble", 0.3], [c("c05") + 0.25, "clop", 0.3], [c("c05") + 0.5, "shine", 0.3],
  [c("c06"), "pop2", 0.3], [c("c06") + 0.35, "shine", 0.3], [c("c06") + 0.1, "sparkle", 0.2],
  [c("c07"), "flutter", 0.3], [c("c07") + 0.1, "pop1", 0.3], [c("c07") + 0.3, "jingle", 0.3],
  [c("c08"), "unroll", 0.35], [c("c08") + 0.45, "draw", 0.3], [c("c08") + 1.05, "draw", 0.25],
  [c("c09"), "fanfare", 0.35], [c("c09") + 0.35, "gasp", 0.35], [RAISE_T + 0.05, "jump", 0.3], [RAISE_T + 0.5, "boing", 0.2],
  [c("c10"), "pop1", 0.3], [c("c10") + 0.05, "step", 0.3], [c("c10") + 0.15, "step", 0.3], [c("c10") + 0.25, "shine", 0.3], [c("c10") + 0.2, "ding", 0.25],
  [c("c11"), "pop2", 0.3], [c("c11") + 0.25, "whoosh2", 0.3], [c("c11") + 0.45, "stamp", 0.55],
  [c("c12"), "unroll", 0.3], [c("c12") + 0.05, "unroll", 0.2], [c("c12") + 0.2, "pop1", 0.3], [c("c12") + 0.45, "twinkle", 0.25],
  [PUNCH_T, "pop1", 0.25], [PUNCH_T + 0.3, "gong", 0.45], [PUNCH_T + 0.3, "stamp", 0.5],
  [c("c14"), "pop2", 0.3], [c("c14") + 0.3, "zoom", 0.25], [c("c14") + 1.4, "ding", 0.3],
  [c("c15"), "pop1", 0.3], [c("c15") + 0.6, "wink", 0.35], [c("c15") + 0.65, "neigh", 0.25], [c("c15") + 0.85, "boing", 0.2],
  [c("c16"), "pop1", 0.3], [c("c16") + 0.8, "pop2", 0.25], [LOR_T - 0.1, "neigh", 0.2], [LOR_T, "whoosh1", 0.3], [LOR_ON, "ding", 0.35], [LOR_ON + 0.1, "sparkle", 0.3],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.25], [LOOPK, "twinkle", 0.2],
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
      <audio id="music-rome" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
