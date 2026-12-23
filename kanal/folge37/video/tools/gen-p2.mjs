// ================= own drawings (Folge 37) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// consecutive fromTo segments along a list of states (no keyframe tweens: cold seeks stay exact)
const seq = (sel, P, t0, d, ease = "none") => { const n = P.length - 1, sd = d / n; let o = "";
  const js = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${js(P[k])}, { ...${js(P[k + 1])}, duration: ${f2(sd)}, ease: "${ease}", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const HEARTP = "M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z";
const HEART = (col = RED) => SV(100, 90, `<path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 22 Q28 14 36 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
const heartAt = (cx, cy, s, col = RED, sw = 7) => `<g transform="translate(${f1(cx - 50 * s)} ${f1(cy - 44 * s)}) scale(${s})"><path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="${f1(sw / s)}" stroke-linejoin="round"/></g>`;
const pt = (cx, cy, r, a) => `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`;

// --- small icons in svg coordinates: a house (bottom centre cx, by), a tree, a coin with a heart, a die ---
const houseAt = (cx, by, s, roof = ROOF, wall = WALL) => { const w = 40 * s, h = 30 * s, sw = f1(Math.max(3, 5 * s));
  return `<path d="M${f1(cx - w / 2)} ${f1(by)} V${f1(by - h)} H${f1(cx + w / 2)} V${f1(by)} Z" fill="${wall}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<path d="M${f1(cx - w / 2 - 6 * s)} ${f1(by - h + 2 * s)} L${f1(cx)} ${f1(by - h - 24 * s)} L${f1(cx + w / 2 + 6 * s)} ${f1(by - h + 2 * s)} Z" fill="${roof}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<path d="M${f1(cx - 5 * s)} ${f1(by)} V${f1(by - 14 * s)} H${f1(cx + 5 * s)} V${f1(by)} Z" fill="${WOODD}"/>`; };
const treeAt = (cx, by, s) => `<path d="M${f1(cx - 4 * s)} ${f1(by)} V${f1(by - 18 * s)} H${f1(cx + 4 * s)} V${f1(by)} Z" fill="${WOODD}" stroke="${K}" stroke-width="${f1(Math.max(2.5, 4 * s))}"/><path d="${circ(cx, by - 30 * s, 17 * s)}" fill="${TREE}" stroke="${K}" stroke-width="${f1(Math.max(3, 5 * s))}"/><path d="${circ(cx - 5 * s, by - 35 * s, 5 * s)}" fill="#6CC27A"/>`;
const coinAt = (cx, cy, r) => `<path d="${circ(cx, cy, r)}" fill="${GOLD}" stroke="${K}" stroke-width="${f1(Math.max(3, r * 0.2))}"/><path d="${circ(cx, cy, r * 0.68)}" fill="none" stroke="${GOLDD}" stroke-width="${f1(Math.max(2, r * 0.12))}"/>${heartAt(cx, cy + r * 0.04, r * 0.0085, GOLDD, Math.max(2, r * 0.08))}`;
const pips = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const dieAt = (cx, cy, s, n, rot = 0) => `<g transform="translate(${cx} ${cy}) rotate(${rot})"><path d="${rr(-s / 2, -s / 2, s, s, s * 0.2)}" fill="#fff" stroke="${K}" stroke-width="${f1(Math.max(3, s * 0.08))}"/>${pips[n].map(([a, b]) => `<path d="${circ(a * s * 0.25, b * s * 0.25, s * 0.085)}" fill="${n === 1 ? RED : K}"/>`).join("")}</g>`;
const DIE = (n = 5) => SV(100, 100, dieAt(50, 50, 86, n));

// --- own play money: a pale green bill with a heart in a round medallion (viewBox 160 x 96) ---
const BILLSVG = () => SV(160, 96, `<path d="${rr(4, 4, 152, 88, 10)}" fill="${BILL}" stroke="${K}" stroke-width="6"/><path d="${rr(16, 15, 128, 66, 8)}" fill="none" stroke="${BILLD}" stroke-width="4"/>
  <path d="${circ(80, 48, 24)}" fill="${BILLL}" stroke="${BILLD}" stroke-width="4"/>${heartAt(80, 50, 0.3, RED, 4)}<path d="${circ(32, 30, 6)} ${circ(128, 66, 6)}" fill="${BILLD}"/>`);
const billAt = (cx, cy, s, rot) => `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(rot)}) scale(${s}) translate(-80 -48)">${inner(BILLSVG())}</g>`;
// --- a pile of coins (viewBox 200 x 150): three stacks ---
const COINS = () => { let o = ""; for (const [x, n] of [[50, 3], [100, 5], [150, 2]]) for (let i = 0; i < n; i++) o += `<path d="${ell(x, 130 - i * 18, 36, 13)}" fill="${i === n - 1 ? GOLD : GOLDD}" stroke="${K}" stroke-width="6"/>`;
  return SV(200, 150, o + `<path d="${ell(100, 130 - 4 * 18, 22, 7)}" fill="none" stroke="${GOLDD}" stroke-width="4"/>`); };

// --- the ROUND fantasy board (viewBox 500 x 500): a wooden rim, a ring of 16 cream fields with icons (house, tree, coin, heart), a green land
// centre with a river, houses and trees; no corners, no colour bars, no names ---
const BOARD = (o = {}) => {
  const N = 16, cx = 250, cy = 250, R1 = 232, R0 = 160;
  let fl = "", ic = "";
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * 2 * Math.PI - Math.PI / 2 - Math.PI / N, a1 = a0 + (2 * Math.PI) / N, am = (a0 + a1) / 2;
    fl += `<path d="M${pt(cx, cy, R0, a0)} L${pt(cx, cy, R1, a0)} A${R1} ${R1} 0 0 1 ${pt(cx, cy, R1, a1)} L${pt(cx, cy, R0, a1)} A${R0} ${R0} 0 0 0 ${pt(cx, cy, R0, a0)} Z" fill="${FIELD[i % 2]}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
    const x = cx + 197 * Math.cos(am), y = cy + 197 * Math.sin(am);
    const k = i % 4;
    ic += k === 0 ? houseAt(x, y + 13, 0.78, [ROOF, "#5B8EF0", "#B07AE8", "#3FB06A"][(i / 4) | 0]) : k === 1 ? treeAt(x, y + 22, 0.72) : k === 2 ? coinAt(x, y, 15) : heartAt(x, y + 1, 0.3, RED, 4);
  }
  const land = `<path d="${circ(cx, cy, R0)}" fill="${LAND}" stroke="${K}" stroke-width="6"/>
    <path d="M120 300 C170 270 200 330 250 300 C300 270 330 320 382 288" fill="none" stroke="${SEA}" stroke-width="16" stroke-linecap="round"/>
    ${treeAt(160, 250, 1.1)}${treeAt(330, 236, 0.95)}${houseAt(215, 232, 1.25)}${houseAt(282, 214, 1.05, "#5B8EF0")}${houseAt(250, 368, 1.05, "#B07AE8")}${treeAt(318, 372, 0.85)}`;
  const dice = o.dice ? `${dieAt(206, 300, 52, 5, -14)}${dieAt(286, 322, 52, 3, 12)}` : "";
  return SV(500, 500, `<path d="${circ(cx, cy, 246)}" fill="${WOODL}" stroke="${K}" stroke-width="9"/><path d="${circ(cx, cy, 238)}" fill="none" stroke="${WOOD}" stroke-width="6"/>${fl}${ic}${land}${dice}`);
};
// one half of the board (the cut side gets a dark edge); side L shows x 0-250, R x 250-500
const HALF = (side) => `<svg viewBox="${side === "L" ? 0 : 250} 0 250 500" width="100%" height="100%" overflow="hidden">${inner(BOARD())}<path d="M250 0 V500" stroke="${K}" stroke-width="14"/></svg>`;

// --- block-figure game piece (viewBox 120 x 210): a rounded block head, a block body, a base slab; own design, no original token ---
const FIG = (c, o = {}) => {
  const [col, dk] = FIGC[c];
  const arm = { down: ["M32 108 Q16 132 18 162", "M88 108 Q104 132 102 162"], up: ["M32 106 Q10 84 10 52", "M88 106 Q110 84 110 52"], out: ["M32 112 Q8 118 -20 122", "M88 112 Q112 118 140 122"] }[o.arms || "down"];
  const hand = { down: [[18, 164], [102, 164]], up: [[10, 50], [110, 50]], out: [[-22, 122], [142, 122]] }[o.arms || "down"];
  const mouth = { happy: `<path d="M46 66 Q60 78 74 66" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
    sad: `<path d="M47 74 Q60 63 73 74" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
    grin: `<path d="M42 62 Q60 86 78 62 Z" fill="${K}"/><path d="M50 72 Q60 78 70 72" fill="none" stroke="#FF8FA0" stroke-width="5" stroke-linecap="round"/>`,
    smug: `<path d="M46 68 Q62 76 76 62" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` }[o.mood || "happy"];
  const brows = o.mood === "sad" ? `<path d="M40 43 L54 37 M80 43 L66 37" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` : o.mood === "smug" ? `<path d="M40 40 L54 37 M66 37 L80 40" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` : "";
  const pockets = o.pockets ? `<path d="M22 140 L6 166 Q18 180 30 168 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M98 140 L114 166 Q102 180 90 168 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : "";
  const crown = o.crown ? `<path d="M30 24 L34 -16 L48 4 L60 -22 L72 4 L86 -16 L90 24 Z" fill="${GOLD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(60, 8, 6)}" fill="${RED}" stroke="${K}" stroke-width="3"/>` : "";
  return SV(120, 210, `${arm.map((d) => outl(d, col, 16, 10)).join("")}${hand.map(([x, y]) => `<path d="${circ(x, y, 11)}" fill="${col}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(6, 186, 108, 22, 8)}" fill="${dk}" stroke="${K}" stroke-width="6"/>
  <path d="M30 94 H90 Q98 94 99 102 L106 182 Q106 190 98 190 H22 Q14 190 14 182 L21 102 Q22 94 30 94 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M26 104 L22 176" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>${pockets}
  <path d="${rr(24, 18, 72, 70, 20)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M34 34 Q38 26 46 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>
  <path d="${circ(47, 50, 7)} ${circ(73, 50, 7)}" fill="${K}"/><path d="${circ(49, 48, 2.4)} ${circ(75, 48, 2.4)}" fill="#fff"/>${brows}${mouth}${crown}`);
};

// --- a money mountain (viewBox 460 x 520): a mound of own bills and coins, a few houses on the slopes; the peak at (230, 150) ---
const MOUNT = (seed) => {
  const R = mulberry32(seed);
  let o = `<path d="M8 512 C40 380 120 230 230 150 C340 230 420 380 452 512 Z" fill="${BILLD}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`;
  const pts = [];
  for (let k = 0; k < 46; k++) { const y = 190 + R() * 300, half = ((y - 150) / 362) * 210, x = 230 + (R() * 2 - 1) * half * 0.86; pts.push([x, y]); }
  pts.sort((a, b) => a[1] - b[1]);
  pts.forEach(([x, y], k) => { o += k % 5 === 4 ? coinAt(x, y, 17) : billAt(x, y, 0.42 + R() * 0.12, R() * 70 - 35); });
  o += houseAt(130, 470, 1.1) + houseAt(345, 490, 1.0, "#5B8EF0") + houseAt(290, 330, 0.9, "#B07AE8") + coinAt(176, 300, 20);
  return SV(460, 520, o);
};

// --- a woman silhouette with a feather hat, seated, facing right, writing with a quill (viewBox 320 x 470); arm group id `${p}-arm` ---
const WHEAD = (fill = SIL) => `<path d="M100 96 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0" fill="${fill}" stroke="${K}" stroke-width="6"/>
  <path d="M138 132 H164 V166 H138 Z" fill="${fill}" stroke="${K}" stroke-width="6"/>
  <path d="M150 66 C178 66 188 84 186 98 L198 112 L186 116 C188 132 176 140 160 140 C136 142 116 126 116 102 C116 80 130 66 150 66 Z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M116 46 C82 18 50 14 30 26 C56 28 84 42 108 62 Z" fill="${SILL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M112 72 Q114 30 152 28 Q190 30 192 72 Z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M74 80 Q150 54 230 72 Q154 92 74 80 Z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M114 62 Q152 54 190 62" fill="none" stroke="${SILL}" stroke-width="8"/><path d="${circ(184, 54, 11)}" fill="#E8553A" stroke="${K}" stroke-width="5"/>`;
const WOMAN = (p) => SV(320, 470, `<path d="M64 200 H90 V462 H64 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="M70 214 H84" stroke="${WOOD}" stroke-width="6"/>
  <path d="M112 262 H182 Q234 266 240 298 L256 458 Q180 470 100 458 Q94 360 112 262 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M126 290 Q180 286 226 300" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M120 164 Q150 152 180 164 L188 204 Q192 240 178 268 H118 Q108 232 112 202 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${WHEAD()}
  <g id="${p}-arm">${outl("M168 184 Q196 236 236 236 L292 222", SIL, 24, 12)}<path d="${ell(166, 186, 22, 26)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
    <path d="M300 222 L346 156" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M314 202 C318 176 336 154 352 146 C350 168 336 192 318 210 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${circ(296, 222, 13)}" fill="${SIL}" stroke="${K}" stroke-width="6"/></g>`);
// --- a desk with a tilted drawing board (viewBox 560 x 400): the paper shows the round board being drawn (ids `${p}-sk0..2`), houses `${p}-h0..2` ---
const DESK = (p) => SV(560, 400, `<path d="M30 318 H58 V398 H30 Z M502 318 H530 V398 H502 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(0, 250, 560, 30, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M18 280 H542 V322 H18 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(250, 292, 60, 16, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <path d="M60 252 L100 34 H400 L440 252 Z" fill="${WOODL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 238 L116 54 H384 L416 238 Z" fill="${PAPER}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path id="${p}-sk0" d="M250 70 A132 76 0 1 1 249.9 70 Z" fill="none" stroke="${SIL}" stroke-width="7" stroke-linecap="round"/>
  <path id="${p}-sk1" d="M250 104 A82 42 0 1 1 249.9 104 Z" fill="none" stroke="${SIL}" stroke-width="6" stroke-linecap="round"/>
  <path id="${p}-sk2" d="M250 70 V104 M382 146 H332 M250 222 V188 M118 146 H168 M343 92 L308 116 M343 200 L308 176 M157 200 L192 176 M157 92 L192 116" fill="none" stroke="${SIL}" stroke-width="5" stroke-linecap="round"/>
  <g id="${p}-h0">${houseAt(222, 150, 0.85)}</g><g id="${p}-h1">${houseAt(276, 160, 0.75, "#5B8EF0")}</g><g id="${p}-h2">${treeAt(250, 186, 0.6)}</g>
  <path d="M470 252 V214 Q470 202 482 202 H508 Q520 202 520 214 V252 Z" fill="#2A3460" stroke="${K}" stroke-width="6"/><path d="M482 202 V192 H508 V202" fill="#2A3460" stroke="${K}" stroke-width="5"/><path d="M476 230 H514" stroke="#5E9CC2" stroke-width="5" opacity=".6"/>`);
// --- a cameo with her profile (viewBox 300 x 360) ---
const CAMEO = () => SV(300, 360, `<path d="${ell(150, 180, 142, 172)}" fill="${GOLD}" stroke="${K}" stroke-width="9"/><path d="${ell(150, 180, 118, 148)}" fill="#BFD8F2" stroke="${GOLDD}" stroke-width="8"/>
  ${[...Array(12)].map((_, i) => { const a = (i / 12) * 2 * Math.PI; return `<path d="${circ(150 + 130 * Math.cos(a), 180 + 160 * Math.sin(a), 6)}" fill="${GOLDD}"/>`; }).join("")}
  <g transform="translate(18 64) scale(0.86)">${WHEAD()}<path d="M120 164 Q150 152 180 164 L196 230 Q150 246 104 230 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
// --- a name card with a flourish signature (no readable text; viewBox 520 x 260), the flourish id `${p}-sg` ---
const NCARD = (p) => SV(520, 260, `<path d="${rr(6, 6, 508, 248, 18)}" fill="${PAPER}" stroke="${K}" stroke-width="8"/><path d="${rr(22, 22, 476, 216, 12)}" fill="none" stroke="${GOLD}" stroke-width="7"/>
  <path id="${p}-sg" d="M70 170 C80 90 120 70 118 130 C116 176 96 186 108 150 C120 116 150 104 160 140 C166 166 182 160 192 132 C200 110 214 112 214 140 C214 160 232 160 242 136 C254 108 270 118 266 146 C262 172 288 166 300 136 C312 106 330 102 336 134 C340 156 362 158 380 128 C394 104 414 104 420 132 C426 160 446 150 462 120" fill="none" stroke="${SIL}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M70 204 H462" stroke="${PAPERD}" stroke-width="6" stroke-linecap="round"/>`);
const QUILL = () => SV(160, 220, `<path d="M16 210 L66 120" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M10 216 L24 196 L30 202 Z" fill="${K}"/>
  <path d="M40 166 C40 100 90 30 150 8 C150 70 110 140 52 176 Z" fill="${CREAM}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M50 168 C80 120 110 70 146 14" fill="none" stroke="${CREAMD}" stroke-width="5"/>`);
const INKWELL = () => SV(170, 180, `<path d="M20 170 Q14 110 40 90 H130 Q156 110 150 170 Z" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M56 90 V64 H114 V90" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M48 60 H122" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M36 128 Q38 106 56 100" fill="none" stroke="#9FD3F0" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="M140 172 Q170 176 164 160" fill="none" stroke="#2A3460" stroke-width="8" stroke-linecap="round"/>`);
// --- a patent certificate (viewBox 600 x 640): rolled ends, an own double border, a laurel-and-star header, text bars, the board sketch ---
const CERT = () => SV(600, 640, `<path d="M30 22 H570 V618 H30 Z" fill="${PARCH}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(6, 0, 588, 44, 22)} ${rr(6, 596, 588, 44, 22)}" fill="${PARCHD}" stroke="${K}" stroke-width="7"/><path d="M40 22 H560 M40 618 H560" stroke="${K}" stroke-width="4"/>
  <path d="M56 58 H544 V582 H56 Z" fill="none" stroke="${WOODD}" stroke-width="5"/><path d="M68 70 H532 V570 H68 Z" fill="none" stroke="${WOODD}" stroke-width="3"/>
  ${[[68, 70], [532, 70], [68, 570], [532, 570]].map(([x, y]) => `<path d="${circ(x, y, 10)}" fill="${GOLD}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="${star(300, 104, 26, 11)}" fill="${GOLD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${[-1, 1].map((sd) => `<path d="M${300 + sd * 40} 124 Q${300 + sd * 100} 120 ${300 + sd * 130} 84" fill="none" stroke="${TREED}" stroke-width="6" stroke-linecap="round"/>` + [0, 1, 2].map((k) => `<path d="${ell(300 + sd * (62 + k * 26), 116 - k * 10, 12, 6)}" fill="${TREE}" stroke="${K}" stroke-width="3" transform="rotate(${sd * -30} ${300 + sd * (62 + k * 26)} ${116 - k * 10})"/>`).join("")).join("")}
  <path d="M150 150 H450 M190 172 H410" stroke="${PARCHD}" stroke-width="8" stroke-linecap="round"/>
  <path d="${circ(300, 262, 70)}" fill="none" stroke="${SIL}" stroke-width="7"/><path d="${circ(300, 262, 42)}" fill="${LAND}" fill-opacity=".5" stroke="${SIL}" stroke-width="5"/>
  ${[...Array(12)].map((_, i) => { const a = (i / 12) * 2 * Math.PI; return `<path d="M${pt(300, 262, 42, a)} L${pt(300, 262, 70, a)}" stroke="${SIL}" stroke-width="4"/>`; }).join("")}${houseAt(300, 274, 0.8)}
  <path d="M110 500 H300 M110 530 H250" stroke="${PARCHD}" stroke-width="8" stroke-linecap="round"/><path d="M110 470 C130 440 150 470 170 452 C190 436 200 470 230 450" fill="none" stroke="${SIL}" stroke-width="5" stroke-linecap="round"/>`);
// --- a red wax seal with two ribbon tails (viewBox 170 x 200) ---
const SEAL = () => { let d = ""; for (let i = 0; i <= 24; i++) { const a = (i / 24) * 2 * Math.PI, r = i % 2 ? 66 : 74; d += `${i ? "L" : "M"}${pt(85, 80, r, a)} `; }
  return SV(170, 200, `<path d="M60 120 L40 196 L62 182 L74 198 L84 124 Z M110 120 L130 196 L108 182 L96 198 L86 124 Z" fill="${WAX}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${d}Z" fill="${WAX}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(85, 80, 48)}" fill="none" stroke="${WAXD}" stroke-width="7"/>${heartAt(85, 82, 0.5, WAXL, 5)}
  <path d="M50 52 Q60 36 78 32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>`); };
// --- a magnifying glass (viewBox 320 x 320): lens centre (128, 128) r 104; inside a magnified house with a coin ---
const MAG = (p) => SV(320, 320, `<defs><clipPath id="${p}-lc"><path d="${circ(128, 128, 100)}"/></clipPath></defs>
  <path d="M206 206 L300 300" stroke="${K}" stroke-width="44" stroke-linecap="round"/><path d="M206 206 L300 300" stroke="${WOOD}" stroke-width="30" stroke-linecap="round"/>
  <path d="${circ(128, 128, 100)}" fill="#E4F4FF" fill-opacity=".55"/>
  <g clip-path="url(#${p}-lc)">${houseAt(118, 178, 2.6)}${coinAt(194, 96, 30)}</g>
  <path d="${circ(128, 128, 104)}" fill="none" stroke="${K}" stroke-width="28"/><path d="${circ(128, 128, 104)}" fill="none" stroke="${BRASS}" stroke-width="16"/>
  <path d="M66 92 Q82 58 120 48" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".75"/>`);
// --- a warning triangle with an exclamation mark (viewBox 320 x 284) ---
const WARN = () => SV(320, 284, `<path d="M160 14 Q172 14 180 28 L306 248 Q314 266 296 270 H24 Q6 266 14 248 L140 28 Q148 14 160 14 Z" fill="${YEL}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>
  <path d="M160 52 L270 244 H50 Z" fill="none" stroke="${RED}" stroke-width="12" stroke-linejoin="round"/>
  <path d="M160 100 V184" stroke="${K}" stroke-width="28" stroke-linecap="round"/><path d="${circ(160, 222, 15)}" fill="${K}"/>`);
const WARNRING = () => SV(320, 284, `<path d="M160 14 Q172 14 180 28 L306 248 Q314 266 296 270 H24 Q6 266 14 248 L140 28 Q148 14 160 14 Z" fill="none" stroke="${YEL}" stroke-width="10" stroke-linejoin="round"/>`);
// --- an open empty purse with a little moth (viewBox 260 x 200) ---
const PURSE = () => SV(260, 200, `<path d="M30 80 Q20 190 130 192 Q240 190 230 80 Z" fill="#B0603A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 80 Q130 40 230 80 Q130 110 30 80 Z" fill="#3A1A10" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 70 Q70 36 100 40 M200 70 Q190 36 160 40" fill="none" stroke="${BRASS}" stroke-width="10" stroke-linecap="round"/><path d="${circ(100, 40, 9)} ${circ(160, 40, 9)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <path d="M60 150 Q130 170 200 150" fill="none" stroke="#7A3A1E" stroke-width="6" stroke-linecap="round"/>`);
const MOTH = (p) => SV(120, 100, `<g id="${p}-wl"><path d="M58 50 C30 10 6 24 10 50 C14 70 40 70 58 54 Z" fill="#E9E4D8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <g id="${p}-wr"><path d="M62 50 C90 10 114 24 110 50 C106 70 80 70 62 54 Z" fill="#E9E4D8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <path d="${ell(60, 54, 8, 20)}" fill="#8A7A66" stroke="${K}" stroke-width="4"/><path d="M56 36 Q50 22 42 20 M64 36 Q70 22 78 20" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`);
// --- a big green check mark in a circle (viewBox 400 x 400) ---
const CHECK = () => SV(400, 400, `<path d="${circ(200, 200, 186)}" fill="${GREEN}" stroke="${K}" stroke-width="12"/><path d="${circ(200, 200, 156)}" fill="none" stroke="#7FE8A6" stroke-width="8" opacity=".7"/>
  ${outl("M108 206 L174 270 L296 134", "#fff", 40, 18)}<path d="M96 120 Q120 76 170 60" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`);
// --- an own fantasy globe (viewBox 420 x 420): sea, green blobs, a meridian grid ---
const GLOBE = () => SV(420, 420, `<path d="${circ(210, 210, 196)}" fill="${SEA}" stroke="${K}" stroke-width="11"/>
  <path d="M110 110 C150 80 210 96 214 140 C218 180 170 176 160 214 C150 250 110 244 96 206 C84 172 80 134 110 110 Z" fill="${LAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M252 220 C292 196 344 214 340 262 C336 312 292 340 262 318 C236 300 222 244 252 220 Z" fill="${LAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M270 92 C296 80 330 98 320 124 C306 146 270 128 270 92 Z" fill="${LAND}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M210 14 C130 80 130 340 210 406 M210 14 C290 80 290 340 210 406 M20 210 H400 M44 120 H376 M44 300 H376" fill="none" stroke="#fff" stroke-width="4" opacity=".35"/>
  <path d="M96 96 Q130 56 184 44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`);
// --- a closed games box (own design: blue box, a lid with a yellow "?" medallion, two dice on the front; viewBox 420 x 300), lid id `${p}-ld` ---
const GAMEBOX = (p) => SV(420, 300, `<path d="${rr(26, 130, 368, 160, 14)}" fill="#2F5CB8" stroke="${K}" stroke-width="9"/>${dieAt(120, 214, 64, 5, -10)}${dieAt(300, 218, 64, 3, 12)}
  <g id="${p}-ld"><path d="M14 74 L46 26 H374 L406 74 Z" fill="#8FB2F6" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${rr(8, 70, 404, 80, 12)}" fill="#5B8EF0" stroke="${K}" stroke-width="9"/>
  <path d="${circ(210, 110, 50)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><g transform="translate(182 66) scale(0.56 0.62)">${inner(QM(RED))}</g>
  <path d="M40 92 H130 M290 92 H380" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/></g>`);
// --- the four friends hand in hand (viewBox 760 x 240): block figures with arms out, the hands overlap ---
const FRIENDS = (p) => SV(760, 240, ["b", "g", "p", "o"].map((c, i) => `<g id="${p}-f${i}">${nest(40 + i * 170, 20, 120, 210, 120, 210, FIG(c, { arms: "out", mood: i % 2 ? "grin" : "happy" }))}</g>`).join(""));

// ================= HOOK picture (frame 0 = thumbnail motif): the round board with two dice, a warning triangle with "!" above it =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-bd`, cls, 110, 860, 560, 560, BOARD({ dice: true }))}
${box(`${p}-wn`, cls, 650, 790, 300, 266, WARN(), "50% 100%")}
${SPARKS(p, [[600, 860], [130, 840], [960, 1140]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-bd", { rotation: 0, scale: 1 }); gsap.set("#${p}-wn", { rotation: 0, scale: 1 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-bd`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 1.25)}
${loopKF(`#${p}-wn`, "{ rotation: [0, 4, 0, -4, 0], scale: [1, 1.06, 1, 1.06, 1] }", 0, d, 1.25)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: rundes Fantasie-Spielbrett mit Wuerfeln, Warndreieck mit Ausrufezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= FRAU (1904): a woman silhouette with a feather hat at her desk draws the round board on a tilted drawing board (c02) =================
{
  const p = "frau";
  const [s, d] = S(p);
  scenes.push(scene(p, "Frauen-Silhouette mit Hut am Schreibtisch zeichnet das runde Brett", s, d, "",
    `${box("frau-dk", "frau-stk", 330, 1010, 560, 400, DESK(p), "50% 100%")}
${box("frau-wm", "frau-stk", 100, 950, 320, 470, WOMAN(p), "50% 100%")}
${SPARKS(p, [[780, 960], [560, 920], [900, 1180]], 50)}`,
    `${pop("#frau-dk", 0, 0.9, 0.25)}
${pop("#frau-wm", 0, 0.9, 0.25, 0, 24)}
      gsap.set("#frau-arm", { svgOrigin: "168 186" });
${loopKF("#frau-arm", "{ rotation: [0, -4, 1, -3, 0] }", 0.2, f2(d - 0.3), 0.45)}
${[0, 1, 2].map((i) => `      tl.fromTo("#frau-sk${i}", { strokeDasharray: 900, strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: ${[0.7, 0.5, 0.4][i]}, ease: "power1.inOut", immediateRender: true }, ${[0.1, 0.7, 1.1][i]});`).join("\n")}
${[0, 1, 2].map((i) => `      gsap.set("#frau-h${i}", { transformOrigin: "50% 100%" });
      tl.fromTo("#frau-h${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(1.3 + i * 0.18)});`).join("\n")}
      tl.fromTo(["#frau-s0", "#frau-s1", "#frau-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.6);
${twinkle(p, 3, 1.6, f2(d - 1.7))}`));
}

// ================= NAME: a cameo with her profile, a quill writes a flourish on a name card, an inkwell (c03) =================
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kamee mit ihrem Profil, Feder schreibt Schnoerkel auf Namenskarte, Tintenfass", s, d, "",
    `${box("name-cm", "name-stk", 170, 720, 300, 360, CAMEO(), "50% 100%")}
${box("name-nc", "name-stk", 380, 1080, 520, 260, NCARD(p))}
${box("name-ik", "name-stk", 130, 1230, 170, 180, INKWELL(), "50% 100%")}
${box("name-ql", "name-stk", 760, 900, 160, 220, QUILL(), "0% 100%")}
${SPARKS(p, [[620, 780], [900, 840], [560, 1000]], 50)}`,
    `${pop("#name-cm", 0, 0.85, 0.25, -6)}
${pop("#name-nc", 0, 0.85, 0.25)}
${pop("#name-ik", 0, 0.85, 0.25)}
      tl.fromTo("#name-sg", { strokeDasharray: 1500, strokeDashoffset: 1500 }, { strokeDashoffset: 0, duration: 1.1, ease: "none", immediateRender: true }, 0.15);
      tl.fromTo("#name-ql", { x: -400, y: 60 }, { x: 0, y: 0, duration: 1.1, ease: "none", immediateRender: true }, 0.15);
${loopKF("#name-ql", "{ rotation: [0, -8, 0, 6, 0] }", 0.15, 1.1, 0.28)}
${loopKF("#name-cm", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.fromTo(["#name-s0", "#name-s1", "#name-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.25);
${twinkle(p, 3, 1.25, f2(d - 1.35))}`));
}

// ================= PATENT: the certificate with the number plate, a red wax seal is pressed on (c04) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde mit eigenem Rahmen, Nummer 748.626, rotes Wachssiegel", s, d, "",
    `${box("patent-ct", "patent-stk", 180, 784, 580, 619, CERT(), "50% 100%")}
${plate("patent-nr", 230, 1108, 480, 112, "Nr. 748.626", 76, `background:${CREAM};`)}
${box("patent-sl", "patent-stk", 598, 1205, 164, 193, SEAL())}
${SPARKS(p, [[860, 900], [120, 1000], [880, 1180]], 50)}`,
    `${pop("#patent-ct", 0, 0.85, 0.28, 0, 30)}
${popWhole("#patent-nr", 0.3)}
      tl.fromTo("#patent-sl", { opacity: 0, scale: 1.3, y: -90, rotation: -20 }, { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.6);
      tl.to("#patent-sl", { keyframes: { scaleX: [1, 1.12, 0.96, 1], scaleY: [1, 0.88, 1.04, 1] }, duration: 0.3, ease: "none" }, 0.82);
      tl.to("#patent-ct", { keyframes: { y: [0, 8, 0] }, duration: 0.2, ease: "none" }, 0.82);
${loopKF("#patent-ct", "{ rotation: [0, -1, 0, 1, 0] }", 1.1, f2(d - 1.2), 1.0)}
${plateOut("#patent-nr", d)}
      tl.fromTo(["#patent-s0", "#patent-s1", "#patent-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.85);
${twinkle(p, 3, 0.85, f2(d - 0.95))}`));
}

// ================= ZEIGEN: her board, a magnifying glass moves over it (c05) =================
{
  const p = "zeigen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ihr rundes Brett, Lupe gleitet darueber (vergroessert Haus und Muenze)", s, d, "",
    `${box("zeigen-bd", "zeigen-stk", 130, 800, 520, 520, BOARD())}
${box("zeigen-mg", "zeigen-stk", 470, 760, 320, 320, MAG(p), "40% 40%")}`,
    `${pop("#zeigen-bd", 0, 0.85, 0.25)}
${pop("#zeigen-mg", 0, 0.7, 0.25, 10)}
      tl.fromTo("#zeigen-mg", { x: 0, y: 0 }, { x: -230, y: 120, duration: 0.8, ease: "sine.inOut", immediateRender: false }, 0.3);
      tl.fromTo("#zeigen-mg", { x: -230, y: 120 }, { x: -90, y: 260, duration: 0.7, ease: "sine.inOut", immediateRender: false }, 1.1);
      tl.fromTo("#zeigen-mg", { scale: 1 }, { scale: 1.08, duration: 0.3, ease: "power2.out", immediateRender: false }, 1.8);
${loopKF("#zeigen-bd", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= MIETE: a payer (blue) gives bills to the owner (green) of a house on a field (c06) =================
{
  const p = "miete";
  const [s, d] = S(p);
  const FROM = [190, 1110], TO = [690, 1250];
  const billFly = (i, t0) => { const H = [FROM, [440, 900 + i * 20], TO]; const P = [0, 0.25, 0.5, 0.75, 1].map((k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k;
      return { x: f1(a * H[0][0] + b * H[1][0] + c * H[2][0] - FROM[0]), y: f1(a * H[0][1] + b * H[1][1] + c * H[2][1] - FROM[1]), rotation: f1(-20 + 40 * k + i * 6) }; });
    return `      tl.fromTo("#miete-b${i}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: true }, ${f2(t0)});
${seq(`#miete-b${i}`, P, f2(t0), 0.5)}      tl.to("#miete-b${i}", { y: ${f1(P[4].y + 70 - i * 22)}, rotation: ${[-8, 6, -3][i]}, duration: 0.15, ease: "power2.in" }, ${f2(t0 + 0.5)});`; };
  scenes.push(scene(p, "Haus auf einem Feld, blaue Figur zahlt Spielgeld an gruene Besitzer-Figur", s, d, "",
    `${box("miete-fd", "miete-stk", 300, 1180, 320, 150, SV(320, 150, `<path d="M20 30 Q160 -6 300 30 L280 140 Q160 116 40 140 Z" fill="${FIELD[1]}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`))}
${box("miete-hs", "miete-stk", 330, 920, 260, 300, SV(260, 300, houseAt(130, 292, 5.2)), "50% 100%")}
${box("miete-pa", "miete-stk", 130, 1100, 130, 228, FIG("b", { mood: "sad" }), "50% 100%")}
${box("miete-ow", "miete-stk", 640, 1070, 140, 245, FIG("g", { mood: "grin", arms: "up" }), "50% 100%")}
${[0, 1, 2].map((i) => box(`miete-b${i}`, "miete-stk", FROM[0] - 60, FROM[1] - 36, 120, 72, BILLSVG())).join("\n")}`,
    `${pop("#miete-fd", 0, 0.85, 0.22)}
${pop("#miete-hs", 0, 0.8, 0.25, 0, 30)}
${pop("#miete-pa", 0, 0.8, 0.25)}
${pop("#miete-ow", 0, 0.8, 0.25)}
${[0, 1, 2].map((i) => billFly(i, 0.35 + i * 0.4)).join("\n")}
${loopKF("#miete-ow", "{ y: [0, -14, 0] }", 0.6, f2(d - 0.7), 0.45)}
${loopKF("#miete-pa", "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 0.9)}`));
}

// ================= ALLES: one figure (crown) on top of a money mountain; bills rain onto it (c07) =================
{
  const p = "alles";
  const [s, d] = S(p);
  scenes.push(scene(p, "Eine Figur mit Krone thront auf einem Geldberg, Scheine regnen dazu", s, d, "",
    `${box("alles-mt", "alles-stk", 105, 910, 415, 469, MOUNT(37), "50% 100%")}
${box("alles-fg", "alles-stk", 250, 810, 130, 228, FIG("g", { crown: true, arms: "up", mood: "grin" }), "50% 100%")}
${[0, 1, 2, 3].map((i) => box(`alles-r${i}`, "alles-stk", [150, 300, 420, 220][i], 660, 100, 60, BILLSVG())).join("\n")}
${SPARKS(p, [[860, 880], [900, 1090], [950, 1300]], 52)}`,
    `${pop("#alles-mt", 0, 0.8, 0.3, 0, 30)}
${pop("#alles-fg", 0.05, 0.6, 0.3, 0, -40)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#alles-r${i}", { opacity: 0, y: 0, rotation: ${i * 30 - 40} }, { opacity: 1, y: 40, rotation: ${i * 30 - 20}, duration: 0.15, ease: "none", immediateRender: true }, ${f2(0.3 + i * 0.3)});
      tl.fromTo("#alles-r${i}", { y: 40 }, { y: ${[330, 260, 360, 300][i]}, rotation: ${i * 30 + 10}, duration: 0.4, ease: "power2.in", immediateRender: false }, ${f2(0.45 + i * 0.3)});
      tl.to("#alles-r${i}", { opacity: 0, scale: 0.6, duration: 0.1, ease: "none" }, ${f2(0.85 + i * 0.3)});`).join("\n")}
${[0, 1, 2, 3].map((i) => `      tl.to("#alles-mt", { keyframes: { scaleX: [1, 1.025, 1], scaleY: [1, 0.975, 1] }, duration: 0.2, ease: "none" }, ${f2(0.85 + i * 0.3)});`).join("\n")}
${loopKF("#alles-fg", "{ y: [0, -12, 0], rotation: [0, -4, 0] }", 0.4, f2(d - 0.5), 0.5)}
      tl.fromTo(["#alles-s0", "#alles-s1", "#alles-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.5);
${twinkle(p, 3, 0.5, f2(d - 0.6))}`));
}

// ================= PLEITE: three figures with turned-out empty pockets, an empty purse with a moth (c08) =================
{
  const p = "pleite";
  const [s, d] = S(p);
  scenes.push(scene(p, "Drei Figuren mit leeren, herausgestuelpten Taschen, leerer Geldbeutel mit Motte", s, d, "",
    `${[0, 1, 2].map((i) => box(`pleite-f${i}`, "pleite-stk", 100 + i * 150, 1110, 120, 210, FIG(["b", "p", "r"][i], { pockets: true, mood: "sad" }), "50% 100%")).join("\n")}
${box("pleite-pu", "pleite-stk", 660, 820, 260, 200, PURSE(), "50% 100%")}
${box("pleite-mo", "pleite-stk", 730, 800, 120, 100, MOTH(p))}`,
    `${[0, 1, 2].map((i) => `${pop(`#pleite-f${i}`, f2(i * 0.08), 0.8, 0.25)}
${loopKF(`#pleite-f${i}`, "{ rotation: [0, -3, 0, 3, 0] }", f2(0.35 + i * 0.08), f2(d - 0.45 - i * 0.08), 1.0 + i * 0.1)}`).join("\n")}
${pop("#pleite-pu", 0, 0.8, 0.25)}
      gsap.set(["#pleite-wl"], { svgOrigin: "60 52" }); gsap.set(["#pleite-wr"], { svgOrigin: "60 52" });
      tl.fromTo("#pleite-mo", { opacity: 0, x: 0, y: 40, scale: 0.5 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 0.4);
      tl.fromTo("#pleite-mo", { x: 0, y: 0 }, { x: 80, y: -60, duration: 0.7, ease: "sine.inOut", immediateRender: false }, 0.65);
      tl.fromTo("#pleite-mo", { x: 80, y: -60 }, { x: -10, y: -110, duration: 0.8, ease: "sine.inOut", immediateRender: false }, 1.35);
${loopKF("#pleite-wl", "{ scaleX: [1, 0.4, 1] }", 0.4, f2(d - 0.5), 0.16)}
${loopKF("#pleite-wr", "{ scaleX: [1, 0.4, 1] }", 0.4, f2(d - 0.5), 0.16)}`));
}

// ================= WARNUNG: the warning triangle throbs, a ring pulses out (c09) =================
{
  const p = "warnung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Warndreieck pocht, Ring pulsiert nach aussen", s, d, "",
    `${box("warnung-rg", "warnung-stk", 260, 800, 560, 497, WARNRING(), "50% 60%")}
${box("warnung-wn", "warnung-stk", 260, 800, 560, 497, WARN(), "50% 60%")}
${SPARKS(p, [[150, 900], [930, 1000], [180, 1300]], 54)}`,
    `${pop("#warnung-wn", 0, 0.6, 0.25, -12)}
      tl.set("#warnung-rg", { opacity: 0 }, 0);
${[0, 1, 2].map((i) => `      tl.fromTo("#warnung-rg", { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.25, duration: 0.5, ease: "power1.out", immediateRender: false }, ${f2(0.35 + i * 0.6)});`).join("\n")}
${[0, 1, 2].map((i) => `      tl.to("#warnung-wn", { keyframes: { scale: [1, 1.1, 1] }, duration: 0.3, ease: "none" }, ${f2(0.35 + i * 0.6)});`).join("\n")}
      tl.fromTo(["#warnung-s0", "#warnung-s1", "#warnung-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.3);
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= REGELN: the board splits into two halves, plates 1 and 2, a coin pile on 1, a heart on 2 (c10) =================
const halvesBody = (p, cls, L, T0, sc, gap, o = {}) => { const w = 250 * sc, h = 500 * sc;
  return `${box(`${p}-hl`, cls, L, T0, w, h, HALF("L"), "100% 50%")}
${box(`${p}-hr`, cls, L + w + gap, T0, w, h, HALF("R"), "0% 50%")}
${o.icons ? `${box(`${p}-cn`, cls, L + w / 2 - 70 * sc * 1.6, T0 + h / 2 - 55 * sc * 1.6, 140 * sc * 1.6, 105 * sc * 1.6, COINS())}
${box(`${p}-hz`, cls, L + w + gap + w / 2 - 50 * sc * 1.6, T0 + h / 2 - 45 * sc * 1.6, 100 * sc * 1.6, 90 * sc * 1.6, HEART())}` : ""}
${o.plates ? `${plate(`${p}-p1`, L + w / 2 - 56, T0 - 140, 112, 112, "1", 80)}
${plate(`${p}-p2`, L + w + gap + w / 2 - 56, T0 - 140, 112, 112, "2", 80)}` : ""}`; };
{
  const p = "regeln";
  const [s, d] = S(p);
  scenes.push(scene(p, "Brett teilt sich in zwei Haelften, Schilder 1 und 2, Muenzstapel und Herz", s, d, "",
    halvesBody(p, `${p}-stk`, 160, 860, 1, 260, { icons: true, plates: true }),
    `      // the whole board first (both halves pushed together), then they slide apart
      tl.fromTo("#regeln-hl", { x: 130 }, { x: 0, rotation: -5, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.45);
      tl.fromTo("#regeln-hr", { x: -130 }, { x: 0, rotation: 5, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.45);
${pop("#regeln-hl", 0, 0.85, 0.2)}
${pop("#regeln-hr", 0, 0.85, 0.2)}
      tl.set(["#regeln-hl", "#regeln-hr"], { rotation: 0 }, 0);
${popWhole("#regeln-p1", 0.8)}
${popWhole("#regeln-p2", 0.95)}
      tl.fromTo("#regeln-cn", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.85);
      tl.fromTo("#regeln-hz", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 1.0);
${loopKF("#regeln-hz", "{ scale: [1, 1.15, 1] }", 1.25, f2(d - 1.35), 0.5)}
${loopKF("#regeln-cn", "{ y: [0, -10, 0] }", 1.1, f2(d - 1.2), 0.6)}
${plateOut("#regeln-p1", d)}
${plateOut("#regeln-p2", d)}`));
}

// ================= ALLE: plate 2, four figures hand in hand, a heart above them, every one with a bill (c11) =================
{
  const p = "alle";
  const [s, d] = S(p);
  scenes.push(scene(p, "Vier Figuren Hand in Hand, Herz darueber, Schild 2", s, d, "",
    `${box("alle-fr", "alle-stk", 160, 1120, 760, 240, FRIENDS(p), "50% 100%")}
${box("alle-hz", "alle-stk", 470, 830, 160, 144, HEART())}
${plate("alle-p2", 140, 800, 112, 112, "2", 80)}
${[0, 1, 2, 3].map((i) => box(`alle-b${i}`, "alle-stk", 230 + i * 170, 1030, 90, 54, BILLSVG())).join("\n")}
${SPARKS(p, [[760, 880], [880, 1000], [320, 1000]], 50)}`,
    `${pop("#alle-fr", 0, 0.85, 0.25, 0, 30)}
${popWhole("#alle-p2", 0)}
      tl.fromTo("#alle-hz", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#alle-hz", "{ scale: [1, 1.18, 1] }", 0.65, f2(d - 0.75), 0.5)}
${[0, 1, 2, 3].map((i) => `      gsap.set("#alle-f${i}", { transformOrigin: "50% 100%" });
${loopKF(`#alle-f${i}`, `{ y: [0, ${i % 2 ? -14 : -8}, 0] }`, 0.3, f2(d - 0.4), 0.5)}
      tl.fromTo("#alle-b${i}", { opacity: 0, y: -60, rotation: -20 }, { opacity: 1, y: 0, rotation: ${i % 2 ? 8 : -8}, duration: 0.25, ease: "power2.out", immediateRender: true }, ${f2(0.7 + i * 0.12)});`).join("\n")}
${plateOut("#alle-p2", d)}
      tl.fromTo(["#alle-s0", "#alle-s1", "#alle-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= HEUTE: a fantasy globe with a big "?", the two half boards 1 and 2 below (c12) =================
{
  const p = "heute";
  const [s, d] = S(p);
  scenes.push(scene(p, "Geschlossene Spielschachtel mit Fragezeichen, darunter die Brett-Haelften 1 und 2", s, d, "",
    `${box("heute-gb", "heute-stk", 330, 790, 420, 300, GAMEBOX(p), "50% 100%")}
${box("heute-hl", "heute-stk", 130, 1080, 150, 300, HALF("L"))}
${box("heute-hr", "heute-stk", 790, 1060, 150, 300, HALF("R"))}
${plate("heute-p1", 290, 1180, 104, 104, "1", 80)}
${plate("heute-p2", 676, 1160, 104, 104, "2", 80)}`,
    `${pop("#heute-gb", 0, 0.8, 0.25, 0, 30)}
      gsap.set("#heute-ld", { svgOrigin: "210 150" });
${loopKF("#heute-ld", "{ y: [0, -26, 0], rotation: [0, -4, 0] }", 0.3, f2(d - 0.4), 0.6)}
${loopKF("#heute-gb", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.4), 1.2)}
${pop("#heute-hl", 0.2, 0.7, 0.25)}
${pop("#heute-hr", 0.3, 0.7, 0.25)}
${popWhole("#heute-p1", 0.5)}
${popWhole("#heute-p2", 0.6)}
${plateOut("#heute-p1", d)}
${plateOut("#heute-p2", d)}`));
}

// ================= GEMEIN (punchline): rule 1 - one figure with a crown thrones on a money mountain, two poor figures, the stamp GEMEIN (c13) =================
{
  const p = "gemein";
  const [s, d] = S(p);
  scenes.push(scene(p, "Regel 1: Figur mit Krone auf Geldberg, zwei arme Figuren, roter Stempel GEMEIN", s, d, "",
    `${box("gemein-mt", "gemein-stk", 100, 900, 460, 520, MOUNT(1337), "50% 100%")}
${box("gemein-fg", "gemein-stk", 265, 800, 130, 228, FIG("g", { crown: true, mood: "smug", arms: "up" }), "50% 100%")}
${box("gemein-f0", "gemein-stk", 690, 1170, 110, 192, FIG("b", { pockets: true, mood: "sad" }), "50% 100%")}
${box("gemein-f1", "gemein-stk", 830, 1170, 110, 192, FIG("r", { pockets: true, mood: "sad" }), "50% 100%")}
${plate("gemein-p1", 450, 950, 112, 112, "1", 80)}
${plate("gemein-st", 200, 1090, 470, 140, "GEMEIN", 96, `background:rgba(255,241,214,.94);border-color:${RED};border-width:10px;`, RED).replace(/(id="gemein-st-t" style="position:absolute;left:0;top:)(\d+)px/, (m, a, b) => a + (+b + 20) + "px")}`,
    `${pop("#gemein-mt", 0, 0.8, 0.25, 0, 30)}
${pop("#gemein-fg", 0, 0.6, 0.3, 0, -40)}
${pop("#gemein-f0", 0.1, 0.8, 0.25)}
${pop("#gemein-f1", 0.15, 0.8, 0.25)}
${popWhole("#gemein-p1", 0.1)}
      tl.fromTo("#gemein-st", { opacity: 0, scale: 1.15, rotation: -14 }, { opacity: 1, scale: 1, rotation: -10, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.55);
      tl.to("#gemein-st", { keyframes: { scale: [1, 1.06, 1] }, duration: 0.2, ease: "none" }, 0.75);
      tl.to("#gemein-out", { keyframes: { x: [0, -12, 10, -6, 0] }, duration: 0.3, ease: "none" }, 0.75);
${loopKF("#gemein-fg", "{ rotation: [0, -4, 0, 4, 0] }", 0.4, f2(d - 0.5), 0.8)}
${[0, 1].map((i) => loopKF(`#gemein-f${i}`, "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 1.0 + i * 0.15)).join("\n")}
${plateOut("#gemein-p1", d)}
${plateOut("#gemein-st", d)}`));
}

// ================= STIMMT: a big green check mark, the patent certificate (small) beside it (c14) =================
{
  const p = "stimmt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosser gruener Haken, kleine Patent-Urkunde daneben", s, d, "",
    `${box("stimmt-ct", "stimmt-stk", 130, 1050, 260, 277, CERT())}
${box("stimmt-ck", "stimmt-stk", 380, 760, 440, 440, CHECK())}
${SPARKS(p, [[330, 800], [900, 1240], [480, 1300]], 54)}`,
    `${pop("#stimmt-ct", 0, 0.8, 0.25, -14)}
      gsap.set("#stimmt-ct", { rotation: -8 });
      tl.fromTo("#stimmt-ck", { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0.1);
${loopKF("#stimmt-ck", "{ scale: [1, 1.06, 1] }", 0.45, f2(d - 0.55), 0.5)}
      tl.fromTo(["#stimmt-s0", "#stimmt-s1", "#stimmt-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= FRAGE: the two halves 1 (coins) and 2 (heart), a "?" between them; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-bd`, `#${hp}-wn`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-hl", "#frage-hr", "#frage-cn", "#frage-hz", "#frage-qm", "#frage-p1", "#frage-p2"];
  scenes.push(scene(p, "Brett-Haelften 1 (Muenzen) und 2 (Herz), Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${halvesBody(p, `${p}-stk`, 150, 880, 1, 280, { icons: true, plates: true })}
${box("frage-qm", "frage-stk", 480, 1000, 120, 168, QM(), "50% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-hl", 0, 0.8, 0.25, -6)}
${pop("#frage-hr", 0.05, 0.8, 0.25, 6)}
      tl.fromTo("#frage-cn", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.2);
      tl.fromTo("#frage-hz", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.3);
${popWhole("#frage-p1", 0.1)}
${popWhole("#frage-p2", 0.15)}
      tl.fromTo("#frage-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-qm", "{ rotation: [0, -10, 0, 10, 0] }", 0.65, f2(LOOP - 0.85), 0.8)}
${loopKF("#frage-hz", "{ scale: [1, 1.15, 1] }", 0.55, f2(LOOP - 0.75), 0.5)}
${loopKF("#frage-hl", "{ y: [0, -12, 0] }", 0.3, f2(LOOP - 0.5), 0.7)}
${loopKF("#frage-hr", "{ y: [0, -12, 0] }", 0.65, f2(LOOP - 0.85), 0.7)}
      // text and graphics of the last panel fade out TOGETHER in the last 3 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
