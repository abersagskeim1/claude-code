// ================= own drawings (Folge 36) =================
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
const HEARTP = "M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z";
const HEART = (col = RED) => SV(100, 90, `<path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 22 Q28 14 36 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
const heartAt = (cx, cy, s, col = RED, sw = 7) => `<g transform="translate(${f1(cx - 50 * s)} ${f1(cy - 44 * s)}) scale(${s})"><path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="${f1(sw / s)}" stroke-linejoin="round"/></g>`;

// --- a perforated stamp edge: a rectangle whose four sides have round bites (clockwise, the bites go inwards) ---
const perf = (x, y, w, h, r) => {
  const edge = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(L / (r * 3.4))), ux = (x1 - x0) / L, uy = (y1 - y0) / L, gap = (L - n * 2 * r) / (n + 1);
    let s = "", cx = x0, cy = y0;
    for (let i = 0; i < n; i++) { cx += ux * gap; cy += uy * gap; s += `L${f1(cx)} ${f1(cy)} `; cx += ux * 2 * r; cy += uy * 2 * r; s += `A${r} ${r} 0 0 0 ${f1(cx)} ${f1(cy)} `; }
    return s + `L${f1(x1)} ${f1(y1)} `; };
  return `M${x} ${y} ` + edge(x, y, x + w, y) + edge(x + w, y, x + w, y + h) + edge(x + w, y + h, x, y + h) + edge(x, y + h, x, y) + "Z";
};
// --- own stamp motifs (drawn inside a 156 x 150 field at 22 70); none copies a real stamp ---
const MOTIF = {
  horn: `<path d="M44 150 C44 110 80 96 110 104 C140 112 150 140 132 158 C116 174 88 168 84 150 C82 136 96 128 108 134" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M44 150 C44 110 80 96 110 104 C140 112 150 140 132 158 C116 174 88 168 84 150 C82 136 96 128 108 134" fill="none" stroke="${BRASS}" stroke-width="9" stroke-linecap="round"/><path d="M30 132 L58 150 L30 176 Z" fill="${BRASS}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M150 164 L172 184" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`,
  heart: heartAt(100, 150, 0.9, RED, 6),
  star: `<path d="${star(100, 150, 52, 22)}" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`,
  train: `<path d="${rr(46, 130, 90, 44, 8)}" fill="${ENG}" stroke="${K}" stroke-width="5"/><path d="${rr(116, 108, 40, 66, 6)}" fill="${ENG}" stroke="${K}" stroke-width="5"/><path d="M62 130 V108 H80 V130" fill="${ENG}" stroke="${K}" stroke-width="5"/><path d="${circ(70, 184, 13)} ${circ(132, 184, 13)}" fill="${STEEL}" stroke="${K}" stroke-width="5"/><path d="${circ(66, 94, 10)} ${circ(84, 80, 13)}" fill="#fff" stroke="${K}" stroke-width="4"/>`,
  env: `<path d="${rr(42, 116, 116, 76, 6)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M44 120 L100 162 L156 120" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${heartAt(100, 176, 0.22, RED, 3)}`,
  flower: `${[0, 72, 144, 216, 288].map((a) => { const [x, y] = pp(a - 90, 26, 0); return `<path d="${circ(100 + x, 150 + y, 18)}" fill="#fff" stroke="${K}" stroke-width="5"/>`; }).join("")}<path d="${circ(100, 150, 15)}" fill="${YEL}" stroke="${K}" stroke-width="5"/>`,
  pram: `<path d="M50 150 A48 48 0 0 1 98 102 V150 Z" fill="${SILL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M46 150 H150 Q150 184 112 186 H84 Q46 184 46 150 Z" fill="${SIL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M150 150 L170 124" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="${circ(72, 196, 10)} ${circ(126, 196, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="4"/>`,
  none: "",
};
// --- a stamp (viewBox 200 x 240): white perforated paper, a coloured field, an own motif; the upper field stays free for a value plate ---
const STAMP = (col, motif = "horn", o = {}) => SV(200, 240, `<path d="${perf(4, 4, 192, 232, 9)}" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${rr(22, 22, 156, 196, 6)}" fill="${col}" stroke="${K}" stroke-width="5"/><path d="${rr(30, 30, 140, 180, 4)}" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>
  ${MOTIF[motif]}${o.wave ? `<path d="M30 70 Q60 56 90 70 T150 70 T190 70" fill="none" stroke="${K}" stroke-width="4" opacity=".35"/>` : ""}`);

// --- a pram silhouette (viewBox 320 x 300): hood, body with a pink blanket edge, handle, wheels; <p>-st: room for an own stamp ---
const PRAM = (p) => SV(320, 300, `<path d="M40 150 A112 112 0 0 1 152 38 V150 Z" fill="${SILL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M70 150 A82 82 0 0 1 152 68 M100 150 A52 52 0 0 1 152 98" fill="none" stroke="${SIL}" stroke-width="7"/>
  <path d="M152 140 Q176 118 200 140 Q224 118 248 140 L250 152 H150 Z" fill="${BLAN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M28 148 H262 Q262 232 178 240 H112 Q28 232 28 148 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M48 170 Q60 222 120 226" fill="none" stroke="${SILL}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  ${outl("M258 156 L300 96", SILD, 12, 10)}${outl("M286 92 L314 104", SILD, 14, 10)}
  ${outl("M100 236 L84 262 M200 236 L216 262", SILD, 8, 8)}
  <path d="${circ(84, 266, 30)} ${circ(216, 266, 30)}" fill="${STEEL}" stroke="${K}" stroke-width="8"/><path d="${circ(84, 266, 9)} ${circ(216, 266, 9)}" fill="${STEELD}" stroke="${K}" stroke-width="5"/>
  <path d="M60 266 H108 M84 242 V290 M192 266 H240 M216 242 V290" stroke="${STEELD}" stroke-width="5"/>
  <g transform="translate(172 160) rotate(8) scale(0.36)">${inner(STAMP(STAMPC[0], "heart"))}</g>`);
// --- a post-office platform scale (viewBox 520 x 620): a dial head with a needle <p>-nd (pivot 260 140), a brass column, a big platform ---
const SCALE = (p) => { let ticks = ""; for (let i = 0; i < 11; i++) { const a = -210 + i * 24, [x0, y0] = pp(a, 80, 0), [x1, y1] = pp(a, i % 5 ? 90 : 96, 0); ticks += `M${f1(260 + x0)} ${f1(140 + y0)} L${f1(260 + x1)} ${f1(140 + y1)} `; }
  return SV(520, 620, `<path d="${rr(236, 236, 48, 300, 14)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="M250 250 V520" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
  <path d="${circ(260, 140, 120)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="${circ(260, 140, 100)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="${ticks}" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M196 84 Q226 58 262 56" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <g id="${p}-nd">${outl("M260 140 L260 62", RED, 9, 8)}</g><path d="${circ(260, 140, 14)}" fill="${BRASSD}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(260, 14, 14)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 528, 480, 40, 14)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="M44 540 H476" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>
  <path d="${rr(40, 566, 440, 42, 10)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="${rr(60, 600, 60, 18, 6)} ${rr(400, 600, 60, 18, 6)}" fill="${K}"/>`); };
// --- a parcel (viewBox w x h): kraft paper, twine cross with a knot, a small label ---
const PARCEL = (w, h, o = {}) => SV(w, h, `<path d="${rr(5, 5, w - 10, h - 10, 10)}" fill="${o.col || KRAFT}" stroke="${K}" stroke-width="7"/>
  <path d="M${w * 0.5} 8 V${h - 8} M8 ${h * 0.5} H${w - 8}" stroke="${TWINE}" stroke-width="${Math.max(6, w * 0.05)}"/><path d="M${w * 0.5} 8 V${h - 8} M8 ${h * 0.5} H${w - 8}" stroke="${KRAFTD}" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="${circ(w * 0.5, h * 0.5, Math.max(7, w * 0.05))}" fill="${TWINE}" stroke="${K}" stroke-width="4"/>
  ${o.label === false ? "" : `<path d="${rr(w * 0.12, h * 0.14, w * 0.3, h * 0.26, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/>`}
  ${o.heart ? heartAt(w * 0.72, h * 0.74, w / 520, RED, 5) : ""}`);
// --- sorting compartments (viewBox 660 x 540): a wooden cabinet with 3 x 3 cells; static letter bundles in some cells ---
const SORT = () => { let cells = "", fill = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 24 + c * 208, y = 24 + r * 168; cells += `<path d="${rr(x, y, 196, 152, 6)}" fill="#3A2214" stroke="${K}" stroke-width="5"/><path d="M${x + 6} ${y + 140} H${x + 190}" stroke="#2A170C" stroke-width="8"/>`; }
  for (const [c, r, n] of [[1, 0, 3], [2, 1, 2], [0, 2, 4], [2, 2, 2]]) { const x = 24 + c * 208, y = 24 + r * 168; for (let i = 0; i < n; i++) fill += `<path d="${rr(x + 20 + i * 38, y + 46 - (i % 2) * 8, 30, 98 + (i % 2) * 8, 3)}" fill="${i % 2 ? PAPER : "#FFF8E8"}" stroke="${K}" stroke-width="4"/>`; }
  return SV(660, 540, `<path d="${rr(0, 0, 660, 540, 16)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="M14 14 H646" stroke="${WOODL}" stroke-width="6" stroke-linecap="round" opacity=".7"/>${cells}${fill}
  ${[0, 1, 2].map((c) => `<path d="${rr(76 + c * 208, 172 + 0 * 168 - 20, 92, 14, 4)} ${rr(76 + c * 208, 340 - 20, 92, 14, 4)} ${rr(76 + c * 208, 508 - 20, 92, 14, 4)}" fill="${BRASS}" stroke="${K}" stroke-width="3"/>`).join("")}`); };
// --- a family house (viewBox 420 x 520): roof, chimney, door, two lit windows; in the left one two parent silhouettes (no faces) ---
const HOUSE = (p) => SV(420, 520, `<path d="${rr(300, 70, 50, 110, 6)}" fill="${ROOFD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(44, 200, 332, 306, 10)}" fill="${WALL}" stroke="${K}" stroke-width="8"/><path d="M60 486 H360" stroke="${WALLD}" stroke-width="8" stroke-linecap="round"/>
  <path d="M12 226 L210 44 L408 226 Z" fill="${ROOF}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M60 204 L210 66" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>
  <path d="${rr(172, 356, 78, 150, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${circ(234, 434, 7)}" fill="${BRASS}"/>
  <g id="${p}-wl"><path d="${rr(72, 254, 92, 86, 6)} ${rr(258, 254, 92, 86, 6)}" fill="#FFE79A" stroke="${K}" stroke-width="7"/></g>
  <path d="${circ(102, 300, 15)} ${circ(136, 296, 17)}" fill="${SIL}"/><path d="M84 340 Q102 312 120 340 Z M116 340 Q136 308 156 340 Z" fill="${SIL}"/>
  <path d="M118 256 V338 M74 296 H162 M304 256 V338 M260 296 H348" stroke="${K}" stroke-width="5"/>`);
// --- a light bulb (viewBox 200 x 300), new design: round glass, spiral filament, threaded base; <p>-gl lit glass, <p>-ry rays ---
const BULB = (p) => { let ry = ""; for (let i = 0; i < 8; i++) { const a = -200 + i * 31.4, [x0, y0] = pp(a, 98, 0), [x1, y1] = pp(a, 122, 0); ry += `M${f1(100 + x0)} ${f1(96 + y0)} L${f1(100 + x1)} ${f1(96 + y1)} `; }
  const glass = "M100 14 C150 14 182 50 182 96 C182 130 160 146 146 166 V184 H54 V166 C40 146 18 130 18 96 C18 50 50 14 100 14 Z";
  return SV(200, 300, `<g id="${p}-ry">${outl(ry, YEL, 12, 10)}</g>
  <path d="${glass}" fill="#FFF8D8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-gl" d="${glass}" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M80 166 V122 M120 166 V122 M80 122 C80 100 92 100 92 112 C92 124 104 124 104 112 C104 100 116 100 120 122" fill="none" stroke="#B9781A" stroke-width="6" stroke-linecap="round"/>
  <path d="M44 84 Q52 44 92 32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/>
  <path d="${rr(54, 184, 92, 64, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="7"/><path d="M56 204 L144 198 M56 226 L144 220" stroke="${BRASSD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M72 248 H128 L114 278 H86 Z" fill="${BRASSD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`); };
// --- grandma's cottage (viewBox 360 x 380): round roof, chimney with smoke <p>-sm0..2, a heart window <p>-hw, a door, flowers ---
const OMAHAUS = (p) => SV(360, 380, `<path d="${rr(250, 30, 40, 90, 6)}" fill="${ROOFD}" stroke="${K}" stroke-width="7"/>
  ${[0, 1, 2].map((i) => `<path id="${p}-sm${i}" d="${circ(270 + i * 14, 14 - i * 30, 14 + i * 5)}" fill="#fff" stroke="${K}" stroke-width="5" opacity=".9"/>`).join("")}
  <path d="${rr(36, 150, 288, 214, 18)}" fill="#F8D9A8" stroke="${K}" stroke-width="8"/>
  <path d="M8 172 Q180 -40 352 172 Z" fill="${ROOF}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M60 142 Q120 70 190 62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>
  <g id="${p}-hw">${heartAt(130, 238, 0.95, "#FF8FA0", 7)}</g><path d="M130 206 V272 M96 234 H164" stroke="${K}" stroke-width="4" opacity=".5"/>
  <path d="M222 364 V264 Q222 228 256 228 Q290 228 290 264 V364 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(276, 304, 6)}" fill="${BRASS}"/>
  ${[60, 100, 150, 190].map((x, i) => `<path d="M${x} 364 V340" stroke="${HILLD}" stroke-width="5"/><path d="${circ(x, 334, 10)}" fill="${["#FF8FA0", YEL, "#C79CF0", "#FF8FA0"][i]}" stroke="${K}" stroke-width="4"/>`).join("")}`);
// --- a wicker basket with a baby seen from behind (viewBox 220 x 180): pink blanket, a round bonnet with a frill, a tiny waving hand <p>-hd ---
const BASKET = (p) => SV(220, 180, `<g id="${p}-hd"><path d="M146 66 L162 28" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M146 66 L162 28" stroke="${SKIN}" stroke-width="11" stroke-linecap="round"/><path d="${circ(164, 22, 13)}" fill="${SKIN}" stroke="${K}" stroke-width="5"/></g>
  <path d="${circ(92, 56, 36)}" fill="#FFF6E6" stroke="${K}" stroke-width="6"/><path d="M58 50 Q92 34 126 50" fill="none" stroke="${BLAN}" stroke-width="6" stroke-linecap="round"/><path d="M70 30 Q92 22 114 30" fill="none" stroke="${CREAMD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M18 76 Q48 54 78 72 Q110 52 142 72 Q172 54 202 76 L200 92 H20 Z" fill="${BLAN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M14 86 H206 L188 160 Q110 178 32 160 Z" fill="${BASK}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M30 108 H192 M36 132 H186" stroke="${BASKD}" stroke-width="6"/><path d="M60 88 L56 164 M100 88 V170 M140 88 L144 168 M178 88 L170 160" stroke="${BASKD}" stroke-width="4" opacity=".7"/>`);
// --- a postman silhouette walking to the right (viewBox 380 x 620): cap with visor, coat, a mail bag, legs <p>-lA / <p>-lB (pivot 180 420);
// he carries the baby basket safely in his front arm ---
const POSTMAN = (p) => { const leg = (id, c) => `<g id="${id}"><path d="${rr(160, 410, 42, 150, 18)}" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M152 548 H232 Q240 572 214 576 H156 Q144 566 152 548 Z" fill="${K}"/></g>`;
  return SV(380, 620, `${leg(`${p}-lB`, SILD)}${leg(`${p}-lA`, SIL)}
  <path d="M108 236 Q100 196 140 184 H226 Q262 196 256 236 L270 436 H96 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M182 190 V430" stroke="${SILL}" stroke-width="6"/><path d="${circ(196, 250, 7)} ${circ(196, 300, 7)} ${circ(196, 350, 7)}" fill="${BRASS}"/>
  <path d="M100 378 H266" stroke="${SILD}" stroke-width="14"/>
  <path d="M132 190 L84 352" stroke="${WOODD}" stroke-width="12" stroke-linecap="round"/>
  <path d="${rr(40, 330, 92, 92, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M40 360 Q86 384 132 360 V344 H40 Z" fill="${WOODD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(86, 372, 7)}" fill="${BRASS}"/>
  <path d="${rr(168, 156, 46, 40, 12)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(196, 118, 50)}" fill="${SIL}" stroke="${K}" stroke-width="7"/><path d="M232 124 L250 140 L232 148" fill="${SIL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M138 96 Q140 44 200 42 Q252 44 252 92 V104 H138 Z" fill="${SILD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M244 96 L298 110 L244 116 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M140 100 H250" stroke="${SILL}" stroke-width="8"/><path d="${circ(206, 72, 9)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  ${nest(186, 200, 190, 156, 220, 180, BASKET(`${p}-bk`))}
  ${outl("M200 206 Q206 316 250 338 Q300 352 352 324", SIL, 30, 12)}<path d="${circ(354, 320, 18)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>`); };
// --- a roadside tree (viewBox 220 x 340) ---
const TREE = () => SV(220, 340, `<path d="${rr(92, 200, 36, 136, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="M110 10 C170 10 210 56 206 110 C214 160 176 214 110 210 C44 214 6 160 14 110 C10 56 50 10 110 10 Z" fill="${HILL}" stroke="${K}" stroke-width="8"/>
  <path d="M54 80 Q70 44 110 38" fill="none" stroke="#9FE08A" stroke-width="9" stroke-linecap="round" opacity=".7"/><path d="${circ(150, 120, 9)} ${circ(80, 150, 9)} ${circ(120, 80, 8)}" fill="#FF6E5A" stroke="${K}" stroke-width="4"/>`);
// --- a country road band (viewBox 860 x 80): dirt road with grass edges; <p>-mk moving stones ---
const ROAD = (p) => SV(860, 80, `<path d="${rr(0, 8, 860, 66, 30)}" fill="#C9A878" stroke="${K}" stroke-width="7"/><path d="M20 22 H840" stroke="#E2C89A" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-mk">${Array.from({ length: 12 }, (_, i) => `<path d="${ell(40 + i * 110, 50 - (i % 2) * 10, 14, 6)}" fill="#A88A5E"/>`).join("")}</g>`, ` style="overflow:hidden"`);
// --- the girl from behind (viewBox 300 x 520): a knit cap with a pompom, braids with bows, a blue coat with a belt tab and buttons, stockings
// and boots; her right arm <p>-wv (pivot 214 204) waves ---
const GIRL = (p) => SV(300, 520, `<path d="M110 430 V490 M190 430 V490" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M110 430 V488 M190 430 V488" stroke="#E8E0F0" stroke-width="22" stroke-linecap="round"/>
  <path d="${ell(110, 500, 26, 16)} ${ell(190, 500, 26, 16)}" fill="${HAIRD}" stroke="${K}" stroke-width="6"/>
  <path d="M86 212 L66 360" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M86 212 L66 360" stroke="${COATD}" stroke-width="28" stroke-linecap="round"/><path d="${circ(64, 368, 15)}" fill="${SKIN}" stroke="${K}" stroke-width="5"/>
  <g id="${p}-wv"><path d="M214 210 L262 96" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M214 210 L262 96" stroke="${COAT}" stroke-width="28" stroke-linecap="round"/><path d="${circ(266, 84, 17)}" fill="${SKIN}" stroke="${K}" stroke-width="5"/></g>
  <path d="M94 196 Q150 176 206 196 L246 440 Q150 462 54 440 Z" fill="${COAT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M150 196 V450" stroke="${COATD}" stroke-width="6"/><path d="${rr(104, 322, 92, 22, 8)}" fill="${COATD}" stroke="${K}" stroke-width="5"/><path d="${circ(116, 333, 6)} ${circ(184, 333, 6)}" fill="${BRASS}"/>
  <path d="M74 300 Q70 380 64 430" fill="none" stroke="${COATL}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <path d="M100 196 Q150 220 200 196 Q190 178 150 178 Q110 178 100 196 Z" fill="${COATD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M130 170 Q122 226 128 282 M170 170 Q178 226 172 282" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M130 170 Q122 226 128 282 M170 170 Q178 226 172 282" fill="none" stroke="${HAIR}" stroke-width="15" stroke-linecap="round" stroke-dasharray="14 4"/>
  ${heartAt(128, 292, 0.24, CAP, 4)}${heartAt(172, 292, 0.24, CAP, 4)}
  <path d="${circ(150, 128, 60)}" fill="${HAIR}" stroke="${K}" stroke-width="7"/><path d="M150 112 V180 M150 118 Q124 142 112 172 M150 118 Q176 142 188 172 M136 114 Q116 132 98 148 M164 114 Q184 132 202 148" fill="none" stroke="${HAIRD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M86 122 Q88 52 150 50 Q212 52 214 122 Q150 104 86 122 Z" fill="${CAP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M88 116 Q150 96 212 116" fill="none" stroke="${CAPD}" stroke-width="10"/><path d="M118 62 V108 M150 54 V102 M182 62 V108" stroke="${CAPD}" stroke-width="5" opacity=".6"/>
  <path d="${circ(150, 42, 22)}" fill="#FFF6E6" stroke="${K}" stroke-width="6"/>`);
// --- mountains (viewBox 860 x 380): three snowy peaks, pine trees at their feet ---
const MOUNTAINS = () => { const pk = (x, w, h, c) => `<path d="M${x - w} 380 L${x} ${380 - h} L${x + w} 380 Z" fill="${c}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M${f1(x - w * 0.28)} ${f1(380 - h * 0.72)} L${x} ${380 - h} L${f1(x + w * 0.28)} ${f1(380 - h * 0.72)} L${f1(x + w * 0.12)} ${f1(380 - h * 0.64)} L${x} ${f1(380 - h * 0.74)} L${f1(x - w * 0.14)} ${f1(380 - h * 0.64)} Z" fill="${SNOW}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  let pines = ""; for (let i = 0; i < 9; i++) { const x = 40 + i * 98, h = 70 + (i % 3) * 16; pines += `<path d="M${x} ${380 - h} L${x + 28} 376 H${x - 28} Z" fill="${HILLD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`; }
  return SV(860, 380, `${pk(190, 200, 280, MTND)}${pk(650, 220, 300, MTND)}${pk(420, 240, 370, MTN)}${pines}`); };
// --- a train ticket (viewBox 560 x 300): cardboard, a stub with a punch hole, a little train, text as lines (no words) ---
const TICKET = () => SV(560, 300, `<path d="${rr(6, 6, 548, 288, 26)}" fill="#F2D49A" stroke="${K}" stroke-width="8"/><path d="${rr(24, 24, 512, 252, 16)}" fill="none" stroke="${KRAFTD}" stroke-width="5" stroke-dasharray="14 9"/>
  <path d="M160 14 V286" stroke="${K}" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/><path d="${circ(88, 150, 22)}" fill="#0E1530" stroke="${K}" stroke-width="6"/>
  <g transform="translate(200 30) scale(1.1)">${MOTIF.train.replace(/stroke-width="5"/g, 'stroke-width="5"')}</g>
  <path d="M396 92 H508 M396 132 H490 M396 172 H508 M200 238 H500" stroke="${KRAFTD}" stroke-width="12" stroke-linecap="round"/>`);
// --- a price tag (viewBox 260 x 320): a hole with a string, a tall coin stack and an up arrow (= a lot of money) ---
const COINS1 = (x, y) => `<path d="M${x - 50} ${y} V${y + 14} Q${x - 50} ${y + 28} ${x} ${y + 28} Q${x + 50} ${y + 28} ${x + 50} ${y + 14} V${y}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/><path d="${ell(x, y, 50, 13)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`;
const PRICETAG = () => SV(260, 320, `<path d="M40 64 L130 8 L220 64 V300 Q220 312 208 312 H52 Q40 312 40 300 Z" fill="#FFF6E6" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(130, 58, 14)}" fill="#0E1530" stroke="${K}" stroke-width="6"/>
  ${[0, 1, 2, 3, 4].map((i) => COINS1(112, 270 - i * 30)).join("")}${outl("M190 250 V130 M168 156 L190 128 L212 156", RED, 12, 10)}`);
// --- a red cross-out (viewBox w x h): two strokes <p>-x0 / <p>-x1 (pathLength 1, drawn on) ---
const XOUT = (p, w, h, m = 30) => SV(w, h, [`M${m} ${m} L${w - m} ${h - m}`, `M${w - m} ${m} L${m} ${h - m}`].map((d, i) => `<path id="${p}-k${i}" d="${d}" pathLength="1" fill="none" stroke="${K}" stroke-width="50" stroke-linecap="round" stroke-dasharray="1 1"/><path id="${p}-x${i}" d="${d}" pathLength="1" fill="none" stroke="${RED}" stroke-width="32" stroke-linecap="round" stroke-dasharray="1 1"/>`).join(""));
// --- a balance letter scale (viewBox 320 x 330): base, pillar, beam <p>-bm (pivot 160 96), two pans; a small parcel left, weights right ---
const BALANCE = (p) => SV(320, 330, `<path d="M60 330 L90 280 H230 L260 330 Z" fill="${BRASS}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(146, 100, 28, 184, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="7"/><path d="M156 116 V270" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>
  <g id="${p}-bm">${outl("M30 96 H290", BRASS, 12, 10)}
    <g id="${p}-pl"><path d="M30 96 L4 166 M30 96 L56 166" stroke="${K}" stroke-width="4"/><path d="M-10 166 H70 Q66 188 30 188 Q-6 188 -10 166 Z" fill="${BRASS}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${nest(-4, 104, 68, 62, 160, 140, PARCEL(160, 140, { label: false }))}</g>
    <g id="${p}-pr"><path d="M290 96 L264 166 M290 96 L316 166" stroke="${K}" stroke-width="4"/><path d="M250 166 H330 Q326 188 290 188 Q254 188 250 166 Z" fill="${BRASS}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(270, 140, 20, 26, 4)} ${rr(294, 148, 16, 18, 4)}" fill="${STEELD}" stroke="${K}" stroke-width="4"/></g></g>
  <path d="${circ(160, 96, 14)}" fill="${BRASSD}" stroke="${K}" stroke-width="6"/>`);
// --- a parcel card on the counter (viewBox 340 x 200): paper with lines and a field for the stamp mark <p>-im (red double ring with a parcel) ---
const CARD = (p) => SV(340, 200, `<path d="${rr(6, 6, 328, 188, 10)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/><path d="M28 50 H170 M28 90 H150 M28 130 H170 M28 166 H120" stroke="${PAPERD}" stroke-width="10" stroke-linecap="round"/>
  <g id="${p}-im" opacity="0"><path d="${circ(256, 100, 66)}" fill="none" stroke="${RED}" stroke-width="9"/><path d="${circ(256, 100, 50)}" fill="none" stroke="${RED}" stroke-width="5"/>
    <path d="${rr(226, 78, 60, 46, 4)}" fill="none" stroke="${RED}" stroke-width="7"/><path d="M256 78 V124 M226 100 H286" stroke="${RED}" stroke-width="5"/></g>`);
// --- a rubber stamp held by a hand from above (viewBox 200 x 480): a dark sleeve with a cuff, a hand around the knob, the handle,
// the wooden block, red rubber at the bottom ---
const RSTAMP = () => SV(200, 480, `<path d="${rr(60, -20, 80, 230, 20)}" fill="${SIL}" stroke="${K}" stroke-width="7"/><path d="${rr(54, 176, 92, 40, 12)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>
  <path d="M86 340 V290 M114 340 V290" stroke="${K}" stroke-width="0"/><path d="${rr(84, 286, 32, 80, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(100, 284, 30)}" fill="${WOOD}" stroke="${K}" stroke-width="6"/>
  <path d="M62 222 Q60 196 100 198 Q140 196 138 222 L142 286 Q140 306 120 306 H80 Q60 306 58 286 Z" fill="${SKIN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M74 252 H126 M74 274 H126" stroke="${SKIND}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(30, 362, 140, 62, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M44 376 H156" stroke="${WOODL}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(36, 424, 128, 26, 6)}" fill="${RED}" stroke="${K}" stroke-width="6"/>`);
// --- a wooden post-office counter front (viewBox 860 x 170) ---
const COUNTER = () => SV(860, 170, `<path d="${rr(0, 0, 860, 34, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${rr(12, 30, 836, 136, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  ${[0, 1, 2, 3].map((i) => `<path d="${rr(34 + i * 206, 50, 180, 96, 8)}" fill="none" stroke="${WOODD}" stroke-width="7"/>`).join("")}`);
// --- a folded paper map (viewBox 820 x 560): land, a river, little mountains, the start house and the end heart pin; route dots elsewhere ---
const ROUTE_PTS = [[118, 448], [176, 420], [236, 404], [292, 376], [338, 334], [372, 286], [420, 252], [478, 238], [536, 232], [590, 210], [636, 178], [680, 150]];
const MAP = (p) => SV(820, 560, `<path d="M8 20 L210 8 L410 20 L610 8 L812 20 V540 L610 552 L410 540 L210 552 L8 540 Z" fill="${PAPER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M210 10 V550 M410 22 V538 M610 10 V550" stroke="${PAPERD}" stroke-width="6"/>
  <path d="M40 300 C80 200 200 160 300 190 C400 120 560 90 700 80 C780 90 790 200 760 300 C740 420 600 500 420 480 C260 520 80 470 40 300 Z" fill="${MAPG}" stroke="${HILLD}" stroke-width="5"/>
  <path d="M30 140 C160 170 230 260 300 300 C380 350 460 330 520 380 C580 430 640 470 800 470" fill="none" stroke="${MAPB}" stroke-width="16" stroke-linecap="round"/>
  ${[[300, 170], [380, 140], [470, 130], [560, 120]].map(([x, y]) => `<path d="M${x - 34} ${y + 30} L${x} ${y - 20} L${x + 34} ${y + 30} Z" fill="${MTN}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 12} ${y - 2} L${x} ${y - 20} L${x + 12} ${y - 2} Z" fill="${SNOW}"/>`).join("")}
  <g transform="translate(64 402) scale(0.26)">${inner(HOUSE(`${p}-h`)).replace(/id="[^"]+"/g, "")}</g>
  <path d="M700 150 C700 118 730 96 730 70 A30 30 0 0 0 670 70 C670 96 700 118 700 150 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${heartAt(700, 70, 0.26, "#fff", 3)}`);
// --- a small locomotive icon for the map (viewBox 120 x 90) ---
const MINILOCO = () => SV(120, 90, `<path d="${rr(8, 34, 72, 34, 8)}" fill="${ENG}" stroke="${K}" stroke-width="5"/><path d="${rr(70, 14, 42, 54, 6)}" fill="${ENG}" stroke="${K}" stroke-width="5"/><path d="${rr(80, 24, 22, 16, 3)}" fill="#FFE79A"/><path d="M22 34 V16 H36 V34" fill="${ENG}" stroke="${K}" stroke-width="5"/><path d="${circ(28, 74, 11)} ${circ(86, 74, 11)}" fill="${STEEL}" stroke="${K}" stroke-width="5"/>`);
// --- the steam train (viewBox 860 x 380), heading left: a locomotive with a chimney, cab and wheels <p>-w0..3, a red mail car (window with
// the girl <p>-gw: her waving hand <p>-gh), room for a POST plate on its side ---
const WHEEL = (id, cx, cy, r) => `<g id="${id}"><path d="${circ(cx, cy, r)}" fill="${STEEL}" stroke="${K}" stroke-width="7"/><path d="M${cx - r + 6} ${cy} H${cx + r - 6} M${cx} ${cy - r + 6} V${cy + r - 6} M${f1(cx - r * 0.6)} ${f1(cy - r * 0.6)} L${f1(cx + r * 0.6)} ${f1(cy + r * 0.6)}" stroke="${STEELD}" stroke-width="6"/><path d="${circ(cx, cy, r * 0.25)}" fill="${STEELD}" stroke="${K}" stroke-width="4"/></g>`;
const TRAIN = (p) => SV(860, 380, `<path d="M30 300 L4 336 H70 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${rr(40, 150, 240, 130, 30)}" fill="${ENG}" stroke="${K}" stroke-width="8"/><path d="M60 176 H260" stroke="${ENGL}" stroke-width="9" stroke-linecap="round"/>
  <path d="M96 150 V84 H86 V64 H150 V84 H140 V150 Z" fill="${ENGD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${ell(200, 150, 28, 22)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(250, 74, 128, 214, 10)}" fill="${ENG}" stroke="${K}" stroke-width="8"/><path d="${rr(236, 60, 156, 26, 8)}" fill="${ENGD}" stroke="${K}" stroke-width="7"/><path d="${rr(276, 102, 76, 64, 8)}" fill="#FFE79A" stroke="${K}" stroke-width="6"/>
  <path d="${rr(28, 280, 360, 26, 8)}" fill="${ENGD}" stroke="${K}" stroke-width="6"/>
  ${WHEEL(`${p}-w0`, 100, 316, 44)}${WHEEL(`${p}-w1`, 210, 316, 44)}${WHEEL(`${p}-w2`, 320, 326, 32)}
  <path d="M100 316 H210" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M100 316 H210" stroke="${STEELD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M378 256 H410" stroke="${K}" stroke-width="14"/>
  <path d="${rr(404, 116, 444, 180, 12)}" fill="${MAILC}" stroke="${K}" stroke-width="8"/><path d="M398 120 Q626 68 854 120 Z" fill="${MAILCD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M420 280 H832" stroke="${MAILCD}" stroke-width="10"/>
  <path d="${rr(430, 144, 136, 108, 10)}" fill="#BFE4FF" stroke="${K}" stroke-width="7"/>
  <g id="${p}-gw"><path d="M454 252 Q456 214 498 212 Q540 214 542 252 Z" fill="${COAT}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${circ(498, 196, 30)}" fill="${HAIR}" stroke="${K}" stroke-width="6"/><path d="M470 188 Q472 160 498 160 Q524 160 526 188 Q498 180 470 188 Z" fill="${CAP}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(498, 156, 10)}" fill="#FFF6E6" stroke="${K}" stroke-width="4"/>
    <path d="M478 214 Q470 232 474 244 M518 214 Q528 232 522 244" fill="none" stroke="${HAIR}" stroke-width="9" stroke-linecap="round"/></g>
  <g id="${p}-gh"><path d="M532 232 L566 172" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M532 232 L566 172" stroke="${COAT}" stroke-width="13" stroke-linecap="round"/><path d="${circ(569, 164, 12)}" fill="${SKIN}" stroke="${K}" stroke-width="5"/></g>
  <path d="${rr(420, 292, 420, 22, 8)}" fill="${ENGD}" stroke="${K}" stroke-width="6"/>
  ${WHEEL(`${p}-w3`, 480, 330, 30)}${WHEEL(`${p}-w4`, 560, 330, 30)}${WHEEL(`${p}-w5`, 700, 330, 30)}${WHEEL(`${p}-w6`, 780, 330, 30)}`);
// --- rails (viewBox 860 x 40): a rail and sleepers <p>-sl that move ---
const RAILS = (p) => SV(860, 40, `<g id="${p}-sl">${Array.from({ length: 19 }, (_, i) => `<path d="${rr(i * 56 - 10, 12, 30, 24, 4)}" fill="${WOODD}" stroke="${K}" stroke-width="4"/>`).join("")}</g><path d="M0 14 H860" stroke="${K}" stroke-width="12"/><path d="M0 14 H860" stroke="${STEEL}" stroke-width="5"/>`, ` style="overflow:hidden"`);
// --- a steam puff (viewBox 120 x 100) ---
const PUFF = () => SV(120, 100, `<path d="M20 70 C0 70 0 40 24 40 C24 14 60 8 70 30 C86 12 116 24 106 50 C122 60 112 86 92 82 C80 98 44 98 36 84 C30 86 20 82 20 70 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
// --- a big parcel front (viewBox 520 x 420): kraft paper, twine, an address label with lines and two EMPTY dashed stamp fields ---
const BIGPARCEL = () => SV(520, 420, `<path d="${rr(6, 6, 508, 408, 14)}" fill="${KRAFT}" stroke="${K}" stroke-width="8"/><path d="M14 28 H506" stroke="${KRAFTL}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
  <path d="M370 10 V410 M10 300 H510" stroke="${TWINE}" stroke-width="20"/><path d="M370 10 V410 M10 300 H510" stroke="${KRAFTD}" stroke-width="3" stroke-dasharray="6 7"/>
  <path d="${rr(40, 50, 290, 210, 10)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/><path d="M64 160 H250 M64 196 H300 M64 232 H220" stroke="${PAPERD}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(190, 66, 56, 66, 4)} ${rr(258, 66, 56, 66, 4)}" fill="none" stroke="${KRAFTD}" stroke-width="5" stroke-dasharray="9 7"/>
  <path d="M342 300 C320 270 330 252 370 300 C410 252 420 270 398 300 C420 330 410 348 370 300 C330 348 320 330 342 300 Z" fill="${TWINE}" stroke="${K}" stroke-width="5"/>`);
// --- a magnifying glass (viewBox 280 x 280), new design: a brass rim, a dark handle to the lower LEFT; lens at 170 110 (r 86) ---
const LUPE = () => SV(280, 280, `<path d="M106 176 L20 262" stroke="${K}" stroke-width="48" stroke-linecap="round"/><path d="M104 178 L22 260" stroke="${ENGD}" stroke-width="32" stroke-linecap="round"/><path d="M90 196 L40 246" stroke="${ENGL}" stroke-width="7" stroke-linecap="round"/>
  <path d="${circ(170, 110, 98)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="${circ(170, 110, 80)}" fill="${GLASS}" fill-opacity=".45" stroke="${K}" stroke-width="6"/>
  <path d="M120 80 Q134 50 170 44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`);
// --- the coat close-up from behind (viewBox 760 x 580): back of the head with the knit cap and pompom, braids over the shoulders, the coat back
// with collar, a seam, a belt tab with two buttons ---
const COATBACK = (p) => SV(760, 580, `<path d="M220 236 Q380 196 540 236 Q640 266 660 360 L700 580 H60 L100 360 Q120 266 220 236 Z" fill="${COAT}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M380 236 V580" stroke="${COATD}" stroke-width="8"/><path d="${rr(270, 468, 220, 44, 14)}" fill="${COATD}" stroke="${K}" stroke-width="7"/><path d="${circ(296, 490, 11)} ${circ(464, 490, 11)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <path d="M130 380 Q114 470 100 560 M630 380 Q646 470 660 560" fill="none" stroke="${COATL}" stroke-width="12" stroke-linecap="round" opacity=".6"/>
  <path d="M250 236 Q380 290 510 236 Q490 196 380 196 Q270 196 250 236 Z" fill="${COATD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M348 210 Q336 300 342 382 M412 210 Q424 300 418 382" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M348 210 Q336 300 342 382 M412 210 Q424 300 418 382" fill="none" stroke="${HAIR}" stroke-width="26" stroke-linecap="round" stroke-dasharray="20 6"/>
  ${heartAt(342, 396, 0.36, CAP, 5)}${heartAt(418, 396, 0.36, CAP, 5)}
  <path d="${circ(380, 136, 104)}" fill="${HAIR}" stroke="${K}" stroke-width="8"/><path d="M380 120 V236 M380 128 Q338 164 318 214 M380 128 Q422 164 442 214 M356 122 Q324 150 294 176 M404 122 Q436 150 466 176" fill="none" stroke="${HAIRD}" stroke-width="8" stroke-linecap="round"/>
  <path d="M272 126 Q276 28 380 26 Q484 28 488 126 Q380 98 272 126 Z" fill="${CAP}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M276 118 Q380 88 484 118" fill="none" stroke="${CAPD}" stroke-width="14"/><path d="M330 40 V104 M380 30 V96 M430 40 V104" stroke="${CAPD}" stroke-width="6" opacity=".6"/>
  <path d="${circ(380, 26, 26)}" fill="#FFF6E6" stroke="${K}" stroke-width="7"/>`);
// --- the prohibition sign (viewBox 420 x 420): white disc, red ring and slash; behind the slash a parcel with a pram icon ---
// --- a child silhouette from the side (viewBox 160 x 260): knit cap with pompom, braid, coat, waving arm; drawn twice (white halo, then navy) ---
const KIDSIL = () => { const sh = `<path d="${rr(54, 190, 22, 58, 9)} ${rr(84, 190, 22, 58, 9)}"/><path d="M50 98 Q80 84 112 98 L132 204 H28 Z"/><path d="${circ(80, 62, 34)}"/>
  <path d="M44 60 Q48 20 82 20 Q116 22 118 60 Z"/><path d="${circ(82, 16, 12)}"/>`;
  const lines = `<path d="M50 70 Q34 98 44 122"/><path d="M104 106 L136 66"/>`;
  return SV(160, 260, `<g fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round" stroke-linecap="round">${sh}</g><g fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round">${lines}</g>
  <g fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round">${lines}</g><g fill="none" stroke="${SIL}" stroke-width="12" stroke-linecap="round">${lines}</g>
  <g fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round">${sh}</g><path d="M60 120 Q56 160 50 196" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`); };
// --- the prohibition sign (viewBox 420 x 420): white disc, red ring and a THIN slash behind the symbol; a parcel at the back, a big child
// silhouette in the middle, the parcel low at its side; the slash runs BEHIND the child, both of its ends stay visible ---
const VERBOT = () => SV(420, 420, `<path d="${circ(210, 210, 200)}" fill="#fff" stroke="${K}" stroke-width="10"/>
  <path d="M112 112 L308 308" stroke="${K}" stroke-width="36" stroke-linecap="round"/><path d="M112 112 L308 308" stroke="${RED}" stroke-width="24" stroke-linecap="round"/>
  ${nest(88, 220, 104, 85, 220, 180, PARCEL(220, 180, { label: false }))}
  ${nest(146, 84, 156, 254, 160, 260, KIDSIL())}
  <path d="${circ(210, 210, 200)} ${circ(210, 210, 156)}" fill="${RED}" fill-rule="evenodd" stroke="${K}" stroke-width="8"/>
  <path d="M86 120 Q110 70 160 50" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`);
// --- a letter with a heart seal and an own stamp (viewBox 380 x 260): cream envelope, flap lines, address lines ---
const LETTER = () => SV(380, 260, `<path d="${rr(6, 6, 368, 248, 14)}" fill="#FFF8E8" stroke="${K}" stroke-width="8"/>
  <path d="M12 14 L190 136 L368 14" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M12 248 L150 124 M368 248 L230 124" stroke="${PAPERD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M70 196 H170 M70 222 H140" stroke="${PAPERD}" stroke-width="9" stroke-linecap="round"/>
  <g transform="translate(286 150) rotate(6) scale(0.34)">${inner(STAMP(STAMPC[3], "flower"))}</g>
  <path d="${circ(190, 136, 40)}" fill="${RED}" stroke="${K}" stroke-width="7"/>${heartAt(190, 138, 0.5, "#fff", 5)}`);
// --- a speech bubble with a question mark (viewBox 220 x 200) ---
const BUBBLE = () => SV(220, 200, `<path d="M30 10 H190 Q210 10 210 30 V130 Q210 150 190 150 H96 L50 192 L60 150 H30 Q10 150 10 130 V30 Q10 10 30 10 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <g transform="translate(78 20) scale(0.62 0.8)">${inner(QM(RED))}</g>`);

// ================= HOOK picture (frame 0 = thumbnail motif): a parcel scale, a pram silhouette with an own stamp on it, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-sc`, cls, 140, 818, 520, 620, SCALE(`${p}-sc`), "50% 100%")}
${box(`${p}-pr`, cls, 236, 1040, 326, 306, PRAM(`${p}-pr`), "50% 100%")}
${box(`${p}-qm`, cls, 790, 860, 120, 168, QM(), "50% 100%")}
${SPARKS(p, [[120, 900], [720, 1120], [930, 1250]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-sc-nd", { svgOrigin: "260 140", rotation: 70 }); gsap.set("#${p}-pr", { rotation: 0, y: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-sc-nd`, "{ rotation: [70, 84, 70, 58, 70] }", 0, d, 1.25)}
${loopKF(`#${p}-pr`, "{ rotation: [0, -2, 0, 2, 0], y: [0, -6, 0, -6, 0] }", 0, d, 1.25)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.25)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Paketwaage mit Kinderwagen-Silhouette und eigener Briefmarke, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= PAKET: sorting compartments in the post office, parcels slide into the cells (c02) =================
{
  const p = "paket";
  const [s, d] = S(p);
  const L0 = 210, T0 = 850;
  const cell = (c, r) => [L0 + 24 + c * 208 + 13, T0 + 24 + r * 168 + 22];
  const IN = [[0, 0, 0.3, 0], [1, 1, 0.6, 1], [2, 0, 0.9, 2], [1, 2, 1.2, 3], [0, 1, 1.5, 4]];
  scenes.push(scene(p, "Sortierfaecher im Postamt, Pakete rutschen in die Faecher", s, d, "",
    `${box("paket-sf", "paket-stk", L0, T0, 660, 540, SORT())}
${IN.map(([c, r, , i]) => { const [x, y] = cell(c, r); return box(`paket-p${i}`, "paket-stk", x, y, 170, 120, PARCEL(170, 120, { col: [KRAFT, KRAFTL, KRAFT, KRAFTL, KRAFT][i] })); }).join("\n")}`,
    `${pop("#paket-sf", 0, 0.88, 0.25)}
${IN.map(([, , t0, i]) => `      tl.fromTo("#paket-p${i}", { opacity: 0, x: -70, rotation: -8 }, { opacity: 1, x: 0, rotation: 0, duration: 0.25, ease: "power2.out", immediateRender: true }, ${t0});
      tl.to("#paket-p${i}", { keyframes: { x: [0, 6, 0], scaleX: [1, 0.96, 1] }, duration: 0.16, ease: "none" }, ${f2(t0 + 0.25)});
${loopKF(`#paket-p${i}`, "{ y: [0, -4, 0] }", f2(t0 + 0.45), f2(d - t0 - 0.55), 0.6 + i * 0.05)}`).join("\n")}
${loopKF("#paket-sf", "{ rotation: [0, -0.6, 0, 0.6, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= IDEE: the family house in Ohio, the parents in the window, a light bulb lights up (c03) =================
{
  const p = "idee";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wohnhaus, Eltern-Silhouetten im Fenster, Gluehbirne leuchtet auf", s, d, "",
    `${box("idee-hs", "idee-stk", 150, 900, 420, 520, HOUSE("idee-hs"), "50% 100%")}
${box("idee-bl", "idee-stk", 650, 860, 200, 300, BULB("idee-bl"), "50% 100%")}
${SPARKS(p, [[900, 940], [620, 1240], [890, 1300]], 52)}`,
    `${pop("#idee-hs", 0, 0.85, 0.3, 0, 30)}
${pop("#idee-bl", 0, 0.7, 0.25)}
      tl.fromTo("#idee-bl-gl", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: true }, 0.6);
      gsap.set("#idee-bl-ry", { svgOrigin: "100 96" });
      tl.fromTo("#idee-bl-ry", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.6);
      tl.to("#idee-bl", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 0.6);
${loopKF("#idee-bl-ry", "{ scale: [1, 1.08, 1], opacity: [1, 0.7, 1] }", 0.85, f2(d - 0.95), 0.5)}
${loopKF("#idee-bl", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 1.2)}
${loopKF("#idee-hs-wl", "{ opacity: [1, 0.75, 1] }", 0.2, f2(d - 0.3), 0.6)}
      tl.fromTo(["#idee-s0", "#idee-s1", "#idee-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.7);
${twinkle(p, 3, 0.7, f2(d - 0.8))}`));
}

// ================= OMA: a dashed path from the family house to grandma's cottage with a heart window; the baby basket waits (c04) =================
{
  const p = "oma";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gestrichelter Weg vom Elternhaus zum Oma-Haus mit Herz-Fenster, Babykorb", s, d, "",
    `${box("oma-pt", "oma-stk", 220, 1000, 520, 420, SV(520, 420, `<defs><clipPath id="oma-cp"><rect id="oma-cr" x="-20" y="-20" width="0" height="460"/></clipPath></defs><g clip-path="url(#oma-cp)">${outl("M40 380 C140 400 220 300 300 300 C380 300 420 220 470 140", YEL, 12, 10).replace(/stroke-linecap="round"/g, 'stroke-linecap="round" stroke-dasharray="26 22"')}</g>`))}
${box("oma-hs", "oma-stk", 110, 1110, 252, 312, HOUSE("oma-hs"), "50% 100%")}
${box("oma-oh", "oma-stk", 600, 880, 340, 359, OMAHAUS("oma-oh"), "50% 100%")}
${box("oma-bk", "oma-stk", 380, 1270, 176, 144, BASKET("oma-bk"), "50% 100%")}
${box("oma-h0", "oma-stk", 860, 860, 90, 81, HEART())}`,
    `${pop("#oma-hs", 0, 0.85, 0.25)}
${pop("#oma-oh", 0.05, 0.85, 0.25)}
${pop("#oma-bk", 0.1, 0.8, 0.25, 0, 20)}
      tl.fromTo("#oma-cr", { attr: { width: 0 } }, { attr: { width: 560 }, duration: 0.9, ease: "power1.inOut", immediateRender: true }, 0.25);
      tl.fromTo("#oma-h0", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 1.1);
${loopKF("#oma-h0", "{ scale: [1, 1.18, 1], y: [0, -8, 0] }", 1.35, f2(d - 1.45), 0.5)}
      gsap.set("#oma-oh-hw", { svgOrigin: "130 238" });
${loopKF("#oma-oh-hw", "{ scale: [1, 1.12, 1] }", 0.3, f2(d - 0.4), 0.5)}
${[0, 1, 2].map((i) => `      gsap.set("#oma-oh-sm${i}", { svgOrigin: "${270 + i * 14} ${14 - i * 30}" });
${loopKF(`#oma-oh-sm${i}`, "{ scale: [1, 1.15, 1], y: [0, -6, 0] }", 0.1, f2(d - 0.2), 0.7 + i * 0.1)}`).join("\n")}
      gsap.set("#oma-bk-hd", { svgOrigin: "146 66" });
${loopKF("#oma-bk-hd", "{ rotation: [0, 18, 0, -10, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= PORTO: an own stamp with the value 15, coins drop onto a stack (c05) =================
{
  const p = "porto";
  const [s, d] = S(p);
  scenes.push(scene(p, "Eigene Briefmarke mit Wert 15 und Posthorn, Muenzen fallen", s, d, "",
    `      <div id="porto-st" style="${abs(200, 850, 420, 504)}transform-origin:50% 60%;">
${box("porto-sv", "porto-stk", 0, 0, 420, 504, STAMP(STAMPC[2], "horn"))}
${plate("porto-pl", 92, 70, 236, 168, "15", 132, `background:${CREAM};`, K)}
      </div>
${[0, 1, 2, 3].map((i) => box(`porto-c${i}`, "porto-stk", 720, 1330 - i * 34, 200, 70, SV(140, 50, COINS1(70, 18)))).join("\n")}
${box("porto-cf", "porto-stk", 760, 880, 110, 110, SV(100, 100, `<path d="${circ(50, 50, 44)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="${circ(50, 50, 30)}" fill="none" stroke="${GOLDD}" stroke-width="6"/><path d="M36 30 Q32 22 44 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`))}`,
    `${pop("#porto-st", 0, 0.8, 0.3, -6, 30)}
${loopKF("#porto-st", "{ rotation: [0, -3, 0, 3, 0] }", 0.35, f2(d - 0.45), 1.0)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#porto-c${i}", { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.in", immediateRender: true }, ${f2(0.25 + i * 0.25)});
      tl.to("#porto-c${i}", { keyframes: { scaleY: [1, 0.85, 1] }, duration: 0.12, ease: "none" }, ${f2(0.5 + i * 0.25)});`).join("\n")}
      gsap.set("#porto-cf", { transformOrigin: "50% 50%" });
${loopKF("#porto-cf", "{ scaleX: [1, 0.2, 1, 0.2, 1], y: [0, -16, 0, -16, 0] }", 0, f2(d - 0.1), 0.8)}`));
}

// ================= HIN: the country road, a postman silhouette carries the baby basket safely in his arm, a tree (c06) =================
{
  const p = "hin";
  const [s, d] = S(p);
  scenes.push(scene(p, "Landstrasse, Postbote-Silhouette traegt den Babykorb sicher im Arm", s, d, "",
    `${box("hin-tr", "hin-stk", 740, 980, 210, 325, TREE(), "50% 100%")}
${box("hin-rd", "hin-stk", 110, 1310, 860, 80, ROAD("hin-rd"))}
${box("hin-pm", "hin-stk", 200, 730, 380, 620, POSTMAN("hin-pm"), "50% 100%")}
${box("hin-h0", "hin-stk", 610, 900, 70, 63, HEART("#FF8FA0"))}
${box("hin-h1", "hin-stk", 660, 1010, 54, 49, HEART("#FF8FA0"))}`,
    `${pop("#hin-pm", 0, 0.88, 0.25)}
${pop("#hin-tr", 0, 0.85, 0.25)}
      // he walks: legs swing, a small bob, the road stones move past
      gsap.set(["#hin-pm-lA", "#hin-pm-lB"], { svgOrigin: "181 420" });
${loopKF("#hin-pm-lA", "{ rotation: [0, 16, 0, -16, 0] }", 0, f2(d - 0.1), 0.6)}
${loopKF("#hin-pm-lB", "{ rotation: [0, -16, 0, 16, 0] }", 0, f2(d - 0.1), 0.6)}
${loopKF("#hin-pm", "{ y: [0, -8, 0, -8, 0] }", 0.25, f2(d - 0.35), 0.6)}
      tl.fromTo("#hin-rd-mk", { x: 0 }, { x: -${f2(110 * Math.round((d - 0.1) / 0.6))}, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
      gsap.set("#hin-pm-bk-hd", { svgOrigin: "146 66" });
${loopKF("#hin-pm-bk-hd", "{ rotation: [0, 20, 0, -8, 0] }", 0.2, f2(d - 0.3), 0.7)}
${[0, 1].map((i) => `      tl.fromTo("#hin-h${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.4 + i * 0.3)});
${loopKF(`#hin-h${i}`, "{ y: [0, -12, 0], scale: [1, 1.12, 1] }", f2(0.65 + i * 0.3), f2(d - 0.75 - i * 0.3), 0.6)}`).join("\n")}
${loopKF("#hin-tr", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.4), 1.2)}`));
}

// ================= MAEDCHEN: Idaho, mountains; a girl in a coat and a cap seen from behind, she waves (c07) =================
{
  const p = "maedchen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Berge in Idaho, Maedchen in Mantel und Muetze von hinten, winkt", s, d, "",
    `${box("maedchen-mt", "maedchen-stk", 150, 880, 780, 345, MOUNTAINS(), "50% 100%")}
${box("maedchen-gl", "maedchen-stk", 360, 900, 300, 520, GIRL("maedchen-gl"), "50% 100%")}
${SPARKS(p, [[210, 1330], [860, 1300]], 52)}`,
    `${pop("#maedchen-mt", 0, 0.92, 0.3)}
${pop("#maedchen-gl", 0, 0.8, 0.3, 0, 30)}
      gsap.set("#maedchen-gl-wv", { svgOrigin: "214 210" });
${loopKF("#maedchen-gl-wv", "{ rotation: [0, 22, 0, -10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#maedchen-gl", "{ y: [0, -10, 0], scaleY: [1, 1.02, 1] }", 0.35, f2(d - 0.45), 0.7)}
${twinkle(p, 2, 0, f2(d - 0.1))}`));
}

// ================= TEUER: the railway station; a train ticket with a price tag (coin stack, arrow up) is crossed out red (c08) =================
{
  const p = "teuer";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fahrkarte mit Preis-Schild (Muenzstapel), rot durchgestrichen", s, d, "",
    `      <div id="teuer-tk" style="${abs(130, 900, 560, 300)}transform-origin:50% 50%;">
${box("teuer-tv", "teuer-stk", 0, 0, 560, 300, TICKET())}
      </div>
${box("teuer-st", "teuer-stk", 640, 1000, 140, 140, SV(140, 140, outl("M10 30 C60 20 100 60 120 130", TWINE, 6, 8)))}
${box("teuer-pt", "teuer-stk", 700, 1090, 250, 308, PRICETAG(), "50% 0%")}
${box("teuer-x", "teuer-stk", 150, 900, 520, 300, XOUT("teuer-x", 520, 300, 40))}`,
    `${pop("#teuer-tk", 0, 0.85, 0.3, -6)}
      gsap.set("#teuer-tk", { rotation: -5 });
${pop("#teuer-pt", 0.08, 0.8, 0.25)}
${loopKF("#teuer-pt", "{ rotation: [0, 6, 0, -6, 0] }", 0.35, f2(d - 0.45), 0.9)}
${[0, 1].map((k) => `      tl.fromTo(["#teuer-x-k${k}", "#teuer-x-x${k}"], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.16, ease: "power2.out", immediateRender: true }, ${f2(0.75 + k * 0.2)});`).join("\n")}
      tl.to(["#teuer-tk", "#teuer-x"], { keyframes: { x: [0, -10, 10, -6, 0] }, duration: 0.3, ease: "none" }, 1.2);
${loopKF("#teuer-tk", "{ y: [0, -6, 0] }", 1.55, f2(d - 1.65), 0.6)}`));
}

// ================= SCHALTER: the post-office counter; a balance scale weighs a parcel, a hand slams a rubber stamp on the parcel card (c09) =================
{
  const p = "schalter";
  const [s, d] = S(p);
  scenes.push(scene(p, "Postschalter, Briefwaage wiegt Paket, Hand knallt Stempel auf Paketkarte", s, d, "",
    `${box("schalter-ct", "schalter-stk", 110, 1250, 860, 170, COUNTER())}
${box("schalter-bl", "schalter-stk", 170, 920, 320, 330, BALANCE("schalter-bl"), "50% 100%")}
${box("schalter-cd", "schalter-stk", 540, 1080, 340, 200, CARD("schalter-cd"), "50% 100%")}
${box("schalter-rs", "schalter-stk", 700, 720, 200, 480, RSTAMP(), "50% 100%")}`,
    `${pop("#schalter-ct", 0, 0.9, 0.25)}
${pop("#schalter-bl", 0, 0.85, 0.25)}
${pop("#schalter-cd", 0.05, 0.85, 0.25)}
      gsap.set("#schalter-bl-bm", { svgOrigin: "160 96" }); gsap.set("#schalter-bl-pl", { svgOrigin: "30 96" }); gsap.set("#schalter-bl-pr", { svgOrigin: "290 96" });
      tl.fromTo("#schalter-bl-bm", { rotation: 0 }, { rotation: -10, duration: 0.5, ease: "back.out(2)", immediateRender: true }, 0.2);
      tl.fromTo(["#schalter-bl-pl", "#schalter-bl-pr"], { rotation: 0 }, { rotation: 10, duration: 0.5, ease: "back.out(2)", immediateRender: true }, 0.2);
${loopKF("#schalter-bl-bm", "{ rotation: [-10, -7, -10] }", 0.75, f2(d - 0.85), 0.6)}
${loopKF("#schalter-bl-pl", "{ rotation: [10, 7, 10] }", 0.75, f2(d - 0.85), 0.6)}
${loopKF("#schalter-bl-pr", "{ rotation: [10, 7, 10] }", 0.75, f2(d - 0.85), 0.6)}
      // the hand with the rubber stamp: lifts, then slams down on the card (the mark appears), lifts again
      tl.fromTo("#schalter-rs", { y: -40, opacity: 0 }, { y: -60, opacity: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#schalter-rs", { y: -60 }, { y: 0, duration: 0.12, ease: "power3.in", immediateRender: false }, 0.6);
      tl.to("#schalter-cd", { keyframes: { scaleY: [1, 0.92, 1] }, duration: 0.16, ease: "none" }, 0.72);
      tl.fromTo("#schalter-cd-im", { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none", immediateRender: true }, 0.72);
      tl.fromTo("#schalter-rs", { y: 0 }, { y: -90, duration: 0.3, ease: "power2.out", immediateRender: false }, 0.85);
${loopKF("#schalter-rs", "{ y: [-90, -100, -90] }", 1.2, f2(d - 1.3), 0.6)}`));
}

// ================= ROUTE: a folded map, a dashed route of dots from the house to the heart pin, a small train runs along (c10) =================
{
  const p = "route";
  const [s, d] = S(p);
  const L0 = 130, T0 = 850, n = ROUTE_PTS.length;
  scenes.push(scene(p, "Landkarte mit gepunkteter Route, kleiner Zug faehrt mit", s, d, `.route-dot { position: absolute; width: 24px; height: 24px; border-radius: 50%; background: ${RED}; border: 5px solid ${K}; }`,
    `${box("route-mp", "route-stk", L0, T0, 820, 560, MAP("route-mp"))}
${ROUTE_PTS.map(([x, y], i) => `      <div id="route-d${i}" class="route-dot" style="left:${L0 + x - 12}px;top:${T0 + y - 12}px;"></div>`).join("\n")}
${box("route-lc", "route-stk", L0 + ROUTE_PTS[0][0] - 60, T0 + ROUTE_PTS[0][1] - 80, 120, 90, MINILOCO(), "50% 90%")}`,
    `${pop("#route-mp", 0, 0.9, 0.25)}
${ROUTE_PTS.map((_, i) => `      tl.fromTo("#route-d${i}", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: true }, ${f2(0.2 + i * 0.09)});`).join("\n")}
      tl.fromTo("#route-lc", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, 0.15);
${seq("#route-lc", ROUTE_PTS.map(([x, y]) => ({ x: x - ROUTE_PTS[0][0], y: y - ROUTE_PTS[0][1] })), 0.2, f2(0.09 * (n - 1) + 0.1))}
${loopKF("#route-lc", "{ rotation: [0, -6, 0, 6, 0] }", 0.2, f2(d - 0.3), 0.4)}
${loopKF("#route-mp", "{ rotation: [0, -0.8, 0, 0.8, 0] }", 0.3, f2(d - 0.4), 1.1)}`));
}

// ================= ZUG: the steam train with the red mail car POST; the girl waves from its window, the wheels turn, steam puffs (c11) =================
{
  const p = "zug";
  const [s, d] = S(p);
  scenes.push(scene(p, "Dampfzug mit rotem Postwagen, Maedchen winkt aus dem Fenster", s, d, `#zug-pl { border-color: ${K}; }`,
    `${box("zug-rl", "zug-stk", 110, 1372, 860, 40, RAILS("zug-rl"))}
      <div id="zug-tn" style="${abs(110, 1000, 860, 380)}transform-origin:50% 100%;">
${box("zug-tv", "zug-stk", 0, 0, 860, 380, TRAIN("zug-tn"))}
${plate("zug-pl", 588, 148, 250, 114, "POST", 80, `background:${CREAM};`, MAILCD)}
      </div>
${[0, 1, 2].map((i) => box(`zug-pf${i}`, "zug-stk", 196 + i * 40, 900 - i * 34, 120 + i * 16, 100 + i * 13, PUFF())).join("\n")}
${box("zug-h0", "zug-stk", 700, 890, 70, 63, HEART("#FF8FA0"))}`,
    `${pop("#zug-tn", 0, 0.9, 0.25)}
${[0, 1, 2, 3, 4, 5, 6].map((i) => { const [cx, cy] = [[100, 316], [210, 316], [320, 326], [480, 330], [560, 330], [700, 330], [780, 330]][i]; return `      gsap.set("#zug-tn-w${i}", { svgOrigin: "${cx} ${cy}" });
      tl.fromTo("#zug-tn-w${i}", { rotation: 0 }, { rotation: -720, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);`; }).join("\n")}
      tl.fromTo("#zug-rl-sl", { x: 0 }, { x: ${f2(56 * Math.round((d - 0.1) / 0.25))}, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${loopKF("#zug-tn", "{ y: [0, -4, 0] }", 0.25, f2(d - 0.35), 0.25)}
      gsap.set("#zug-tn-gh", { svgOrigin: "532 232" });
${loopKF("#zug-tn-gh", "{ rotation: [0, 24, 0, -12, 0] }", 0.2, f2(d - 0.3), 0.6)}
${[0, 1, 2].map((i) => `      tl.fromTo("#zug-pf${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.1 + i * 0.15)});
${loopKF(`#zug-pf${i}`, "{ scale: [1, 1.12, 1], x: [0, 10, 0] }", f2(0.3 + i * 0.15), f2(d - 0.4 - i * 0.15), 0.5 + i * 0.1)}`).join("\n")}
      tl.fromTo("#zug-h0", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.5);
${loopKF("#zug-h0", "{ y: [0, -12, 0], scale: [1, 1.15, 1] }", 0.75, f2(d - 0.85), 0.55)}`));
}

// ================= LUPE: a magnifying glass searches over a parcel whose two stamp fields are EMPTY; question marks (c12) =================
{
  const p = "lupe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Lupe sucht auf einem Paket, die Briefmarken-Felder sind leer", s, d, "",
    `${box("lupe-pc", "lupe-stk", 140, 960, 520, 420, BIGPARCEL(), "50% 100%")}
${box("lupe-lp", "lupe-stk", 330, 860, 280, 280, LUPE(), "61% 39%")}
${box("lupe-q0", "lupe-stk", 760, 880, 110, 154, QM())}
${box("lupe-q1", "lupe-stk", 830, 1120, 84, 118, QM("#fff"))}`,
    `${pop("#lupe-pc", 0, 0.88, 0.25)}
${pop("#lupe-lp", 0.05, 0.7, 0.3, 20)}
      tl.fromTo("#lupe-lp", { x: 0, y: 0 }, { x: -160, y: 80, duration: 0.55, ease: "sine.inOut", immediateRender: false }, 0.35);
      tl.to("#lupe-lp", { x: 40, y: 30, duration: 0.55, ease: "sine.inOut" }, 0.9);
      tl.to("#lupe-lp", { x: -60, y: 140, duration: 0.5, ease: "sine.inOut" }, 1.45);
      tl.to("#lupe-lp", { x: 0, y: 40, duration: ${f2(d - 2.05)}, ease: "sine.inOut" }, 1.95);
${[0, 1].map((i) => `      tl.fromTo("#lupe-q${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.5 + i * 0.35)});
${loopKF(`#lupe-q${i}`, "{ rotation: [0, -12, 0, 12, 0] }", f2(0.75 + i * 0.35), f2(d - 0.85 - i * 0.35), 0.8)}`).join("\n")}`));
}

// ================= MANTEL (punchline): the girl's coat from behind in close-up; own stamps pop onto it, the mark PAKETPOST (c13) =================
{
  const p = "mantel";
  const [s, d] = S(p);
  const ST = [[300, 1090, -8, STAMPC[0], "heart"], [500, 1060, 6, STAMPC[4], "star"], [250, 1230, 5, STAMPC[1], "train"], [610, 1190, -6, STAMPC[3], "env"], [430, 1160, -3, STAMPC[2], "flower"]];
  scenes.push(scene(p, "Mantel in Grossaufnahme von hinten, eigene Briefmarken, Stempel PAKETPOST", s, d, `#mantel-pl { border-color: ${RED}; }`,
    `${box("mantel-cb", "mantel-stk", 160, 818, 760, 580, COATBACK("mantel-cb"), "50% 100%")}
${ST.map(([x, y, r, c, m], i) => box(`mantel-s${i}`, "mantel-stk", x, y, 100, 120, STAMP(c, m))).join("\n")}
${plate("mantel-pl", 300, 1240, 476, 104, "PAKETPOST", 76, `background:rgba(255,241,214,.92);`, RED)}`,
    `${pop("#mantel-cb", 0, 0.9, 0.25)}
${ST.map(([, , r], i) => `      tl.fromTo("#mantel-s${i}", { opacity: 0, scale: 2.2, rotation: ${r - 30} }, { opacity: 1, scale: 1, rotation: ${r}, duration: 0.18, ease: "power3.in", immediateRender: true }, ${f2(0.12 + i * 0.14)});
${loopKF(`#mantel-s${i}`, `{ rotation: [${r}, ${r + 4}, ${r}] }`, f2(0.4 + i * 0.14), f2(d - 0.5 - i * 0.14), 0.5 + i * 0.06)}`).join("\n")}
      tl.fromTo("#mantel-pl", { opacity: 0, scale: 1.25, rotation: -12 }, { opacity: 1, scale: 1, rotation: -6, duration: 0.15, ease: "power3.in", immediateRender: true }, 0.95);
      tl.to("#mantel-cb", { keyframes: { x: [0, -8, 8, -4, 0] }, duration: 0.3, ease: "none" }, 1.1);
${loopKF("#mantel-cb", "{ rotation: [0, -1, 0, 1, 0] }", 1.45, f2(d - 1.55), 0.8)}`));
}

// ================= VERBOT: a prohibition sign: a big child silhouette in front of a parcel, a thin slash behind it; exclamation marks (c14) =================
{
  const p = "verbot";
  const [s, d] = S(p);
  scenes.push(scene(p, "Verbotsschild: grosse Kind-Silhouette vor einem Paket, duenner Balken dahinter", s, d, "",
    `${box("verbot-vs", "verbot-stk", 230, 890, 420, 420, VERBOT())}
${box("verbot-e0", "verbot-stk", 120, 900, 60, 140, EXM(RED))}
${box("verbot-e1", "verbot-stk", 120, 1170, 50, 116, EXM(RED))}`,
    `${pop("#verbot-vs", 0, 0.6, 0.25, -20)}
      tl.to("#verbot-vs", { keyframes: { rotation: [0, -6, 6, -3, 0] }, duration: 0.4, ease: "none" }, 0.3);
${loopKF("#verbot-vs", "{ scale: [1, 1.04, 1] }", 0.75, f2(d - 0.85), 0.5)}
${[0, 1].map((i) => `      tl.fromTo("#verbot-e${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.2 + i * 0.2)});
${loopKF(`#verbot-e${i}`, "{ y: [0, -10, 0] }", f2(0.4 + i * 0.2), f2(d - 0.5 - i * 0.2), 0.45)}`).join("\n")}`));
}

// ================= FRAGE: a letter with a heart seal, a speech bubble with "?"; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-sc`, `#${hp}-pr`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  scenes.push(scene(p, "Brief mit Herz-Siegel, Sprechblase mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-pc", "frage-stk", 220, 990, 400, 274, LETTER(), "50% 100%")}
${box("frage-hz", "frage-stk", 380, 840, 110, 99, HEART())}
${box("frage-bb", "frage-stk", 700, 870, 220, 200, BUBBLE(), "20% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-pc", 0, 0.7, 0.3, 0, 30)}
      tl.fromTo("#frage-hz", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.2);
${loopKF("#frage-hz", "{ scale: [1, 1.18, 1], y: [0, -10, 0] }", 0.45, f2(LOOP - 0.75), 0.5)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.35);
${loopKF("#frage-bb", "{ rotation: [0, -6, 0, 6, 0] }", 0.6, f2(LOOP - 0.9), 0.8)}
${loopKF("#frage-pc", "{ y: [0, -18, 0], rotation: [0, -3, 0] }", 0.35, f2(LOOP - 0.65), 0.6)}
      // text and graphics of the last panel fade out TOGETHER in the last 3 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to(["#frage-pc", "#frage-hz", "#frage-bb"], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
