// ================= own drawings (Folge 38) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const HEARTP = "M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z";
const heartAt = (cx, cy, s, col = RED, sw = 7) => `<g transform="translate(${f1(cx - 50 * s)} ${f1(cy - 44 * s)}) scale(${s})"><path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="${f1(sw / s)}" stroke-linejoin="round"/></g>`;
const pt = (cx, cy, r, a) => `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`;

// --- playing-card suits (centred on 0 0, about 44 units high), no letters or numbers on the cards ---
const SUIT = {
  s: "M0 -22 C8 -10 22 -2 22 8 C22 18 10 22 2 14 L6 24 H-6 L-2 14 C-10 22 -22 18 -22 8 C-22 -2 -8 -10 0 -22 Z",
  d: "M0 -23 L17 0 L0 23 L-17 0 Z",
  c: `${circ(0, -10, 9.5)} ${circ(-10.5, 5, 9.5)} ${circ(10.5, 5, 9.5)} M-3 4 L-7 23 H7 L3 4 Z`,
  h: "M0 20 C-12 11 -21 3 -21 -6 C-21 -14 -15 -19 -9 -19 C-4 -19 -1 -16 0 -12 C1 -16 4 -19 9 -19 C15 -19 21 -14 21 -6 C21 3 12 11 0 20 Z",
};
const suitAt = (k, cx, cy, s) => `<path d="${SUIT[k]}" transform="translate(${f1(cx)} ${f1(cy)}) scale(${s})" fill="${"hd".includes(k) ? CARDR : K}" stroke="${"hd".includes(k) ? "#8A1418" : K}" stroke-width="${f1(1.5 / s)}" stroke-linejoin="round"/>`;
// a playing card (viewBox 120 x 170): white face, a fine inner frame, one big suit, two small corner suits
const CARD = (k) => SV(120, 170, `<path d="${rr(4, 4, 112, 162, 12)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="${rr(16, 16, 88, 138, 6)}" fill="none" stroke="#E6E9F2" stroke-width="3"/>
  ${suitAt(k, 60, 86, 1.35)}${suitAt(k, 24, 30, 0.42)}<g transform="rotate(180 96 140)">${suitAt(k, 96, 140, 0.42)}</g>`);
const cardAt = (k, cx, cy, s, rot) => `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(rot)}) scale(${s}) translate(-60 -85)">${inner(CARD(k))}</g>`;
const backAt = (cx, cy, s, rot) => `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(rot)}) scale(${s}) translate(-60 -85)"><path d="${rr(4, 4, 112, 162, 12)}" fill="${CARDR}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(16, 16, 88, 138, 6)}" fill="none" stroke="${CREAM}" stroke-width="4"/><path d="M60 34 L92 85 L60 136 L28 85 Z" fill="none" stroke="${CREAM}" stroke-width="4"/><path d="${circ(60, 85, 10)}" fill="${CREAM}"/></g>`;

// --- the sandwich: a triangular half seen in 3/4 view (viewBox 540 x 400): top face = a bread triangle with crust, front face = the cut
// with bread, lettuce, ham, cheese, bread. Option flag: a toothpick with a small red flag showing a yellow crown (id `${p}-fg`) ---
const SWBODY = `<path d="M60 236 L300 96 L480 236 Z" fill="${BREAD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M96 228 L300 112 L448 228" fill="none" stroke="${CRUST}" stroke-width="12" stroke-linejoin="round" opacity=".55"/>
  <path d="M60 236 H480 V268 H60 Z" fill="${BREAD}" stroke="${K}" stroke-width="7"/>
  <path d="M52 268 Q80 256 104 270 Q130 284 156 268 Q182 254 208 270 Q236 286 262 268 Q288 254 314 270 Q340 286 366 268 Q392 254 418 270 Q444 284 488 268 L484 290 H56 Z" fill="${LETT}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M58 288 H482 Q490 300 482 314 H58 Q50 300 58 288 Z" fill="${HAM}" stroke="${K}" stroke-width="6"/><path d="M80 300 H200 M260 302 H420" stroke="${HAMD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M60 314 H480 V326 L452 346 L432 326 H330 L310 342 L290 326 H170 L150 344 L130 326 H60 Z" fill="${CHEESE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 326 H480 V366 Q480 376 470 376 H70 Q60 376 60 366 Z" fill="${BREAD}" stroke="${K}" stroke-width="7"/><path d="M76 366 H464" stroke="${CRUST}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
  <path d="M120 250 Q160 244 200 250" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>`;
const CROWNP = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 18 L-34 -14 L-16 2 L0 -22 L16 2 L34 -14 L30 18 Z" fill="${YEL}" stroke="${K}" stroke-width="${f1(5 / s)}" stroke-linejoin="round"/><path d="${circ(0, 8, 5)}" fill="${RED}"/></g>`;
const SANDWICH = (p, o = {}) => SV(540, 400, `${o.flag ? `<path d="M300 150 V8" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M300 150 V8" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/>
  <g id="${p}-fg"><path d="M304 12 H404 L388 44 L404 76 H304 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${CROWNP(350, 44, 0.85)}</g>` : ""}${SWBODY}`);
// a plate (viewBox 620 x 150)
const PLATE = () => SV(620, 150, `<path d="${ell(310, 76, 300, 66)}" fill="#fff" stroke="${K}" stroke-width="8"/><path d="${ell(310, 70, 222, 42)}" fill="#E8EEF8" stroke="#B9C6DE" stroke-width="5"/>
  <path d="${ell(310, 76, 270, 54)}" fill="none" stroke="#5B8EF0" stroke-width="4" opacity=".6"/><path d="M90 60 Q130 40 190 36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`);
// a small crown (viewBox 140 x 100)
const CROWN = () => SV(140, 100, `<path d="M14 88 L8 22 L40 52 L70 8 L100 52 L132 22 L126 88 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M20 88 H120" stroke="${GOLDD}" stroke-width="8"/><path d="${circ(70, 62, 9)}" fill="${RED}" stroke="${K}" stroke-width="4"/><path d="${circ(36, 68, 6)} ${circ(104, 68, 6)}" fill="#5B8EF0" stroke="${K}" stroke-width="3"/>`);

// --- the earl, ONLY as a silhouette facing right: curled wig with side rolls, a queue with a black bow, a tricorn with gold trim,
// a lace jabot (head box 220 x 200, neck bottom at about 104 172) ---
const HEAD = (o = {}) => { const f = o.fill || SIL, l = o.light || SILL, hat = o.hat !== false;
  return `<path d="M58 132 Q34 160 30 196 Q46 196 56 172 Q62 154 70 142 Z" fill="${f}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M56 140 L36 128 L40 152 Z M56 140 L74 124 L72 150 Z" fill="${K}"/>
  <path d="M80 176 L84 148 H112 L108 176 Z" fill="${f}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M72 76 C88 54 128 50 142 74 L144 92 L160 112 L146 117 L148 125 L142 129 L147 135 L139 141 C137 153 125 157 112 155 L100 158 C76 156 54 136 54 108 C54 94 60 84 72 76 Z" fill="${f}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M64 94 C70 66 110 56 134 72 C112 70 92 80 84 98 Z" fill="${l}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${ell(70, 114, 17, 10)} ${ell(70, 136, 17, 10)}" fill="${l}" stroke="${K}" stroke-width="5"/>
  <path d="M100 168 Q112 166 120 172 L116 182 L124 190 L114 196 L118 206 Q104 204 98 196 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${hat ? `<path d="M70 58 Q100 22 136 52 Z" fill="${f}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 66 Q52 38 98 46 Q146 38 178 60 L168 74 Q104 56 42 80 Z" fill="${f}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M38 70 Q100 46 172 64" fill="none" stroke="${BRASS}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M60 86 C60 52 92 40 118 46 C138 50 146 64 144 76 C124 64 92 66 70 96 Z" fill="${l}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}`; };
// a coat torso (seated or standing) under the head; cuffs and buttons in gold
const COAT = (f = SIL) => `<path d="M58 196 Q88 172 128 176 Q170 180 190 214 L212 420 H34 Q30 300 58 196 Z" fill="${f}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M150 190 Q176 230 180 300 L186 420" fill="none" stroke="${SILD}" stroke-width="6"/>${[0, 1, 2, 3].map((i) => `<path d="${circ(170 + i * 3, 236 + i * 44, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="3"/>`).join("")}`;
// an arm reaching forward to the table (shoulder 120 210 -> hand), lace cuff at the wrist; `extra` is drawn at the hand
const ARMF = (p, id, hx, hy, extra = "", f = SIL) => `<g id="${p}-${id}">${outl(`M118 214 Q150 300 ${hx - 34} ${hy}`, f, 34, 12)}
  <path d="M${hx - 48} ${hy - 22} L${hx - 26} ${hy - 26} L${hx - 22} ${hy + 22} L${hx - 44} ${hy + 22} Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${circ(hx - 6, hy, 18)}" fill="${f}" stroke="${K}" stroke-width="6"/>${extra}</g>`;
// standing earl (viewBox 260 x 600): head, long coat, breeches, stockings, buckled shoes, a cane
const EARLSTAND = (p) => SV(260, 600, `<path d="M84 420 L80 540 H108 L112 420 Z M140 420 L146 540 H174 L168 420 Z" fill="${SILL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M70 540 H118 Q126 560 112 566 H64 Q56 552 70 540 Z M136 540 H188 Q200 560 184 566 H134 Q126 552 136 540 Z" fill="${K}"/><path d="${rr(84, 544, 20, 12, 3)} ${rr(152, 544, 20, 12, 3)}" fill="${BRASS}"/>
  <path d="M72 380 H184 L176 440 H80 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <g transform="translate(0 0)">${COAT()}</g>
  <path d="M222 300 L236 570" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M222 300 L236 570" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/><path d="${circ(222, 296, 12)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/>
  <g id="${p}-am">${outl("M150 210 Q196 250 214 304", SIL, 34, 12)}<path d="M196 290 L222 282 L232 306 L206 314 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(222, 310, 17)}" fill="${SIL}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-hd">${HEAD()}</g>`);
// seated earl behind a table (viewBox 320 x 420): head, torso, one arm forward (id `${p}-arm`) with `hand` content, an optional raised
// second arm with a small sandwich at the mouth (id `${p}-arm2`)
const EARLSEAT = (p, hand = "", o = {}) => SV(320, 420, `${COAT()}${o.sw ? `<g id="${p}-arm2">${outl("M96 222 Q150 250 176 176", SIL, 30, 12)}
  <g transform="translate(200 146) scale(0.24) translate(-270 -236)">${SWBODY}</g><path d="${circ(178, 170, 16)}" fill="${SIL}" stroke="${K}" stroke-width="6"/></g>` : ""}
  <g id="${p}-hd">${HEAD()}</g>${ARMF(p, "arm", 286, 316, hand)}`);
// a fan of five cards held in the hand at (280, 316) (in the seated earl's svg units)
const FANAT = (hx, hy) => ["s", "h", "c", "d", "h"].map((k, i) => cardAt(k, hx + 4 + Math.sin(((i - 2) * 16 * Math.PI) / 180) * 40, hy - 40 - Math.cos(((i - 2) * 16 * Math.PI) / 180) * 30, 0.42, (i - 2) * 16)).join("");
// a quill in the hand (pointing down-right to the paper)
const QUILLAT = (hx, hy) => `<path d="M${hx + 4} ${hy + 4} L${hx + 30} ${hy + 46}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="M${hx - 4} ${hy + 8} C${hx - 30} ${hy - 40} ${hx - 26} ${hy - 96} ${hx + 4} ${hy - 130} C${hx + 22} ${hy - 90} ${hx + 18} ${hy - 30} ${hx + 6} ${hy + 6} Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M${hx} ${hy} C${hx - 8} ${hy - 50} ${hx - 6} ${hy - 90} ${hx + 2} ${hy - 124}" fill="none" stroke="${CREAMD}" stroke-width="4"/>`;

// --- a card table (viewBox 860 x 320): green felt top with a wooden rim, curved legs ---
const CARDTABLE = () => SV(860, 320, `<path d="M70 120 Q40 220 76 312 H100 Q86 220 112 128 Z M790 120 Q820 220 784 312 H760 Q774 220 748 128 Z" fill="${WOODD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M400 130 Q384 220 404 312 H456 Q476 220 460 130 Z" fill="${WOODD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${rr(16, 40, 828, 96, 30)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(40, 26, 780, 70, 24)}" fill="${FELT}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(60, 36, 740, 50, 18)}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-dasharray="14 10" opacity=".7"/><path d="M40 112 H820" stroke="${WOODL}" stroke-width="6" opacity=".7"/>`);
// --- a three-armed brass candelabra (viewBox 240 x 340), flames `${p}-f0..2` ---
const flameAt = (id, cx, by, s = 1) => `<g id="${id}"><path d="M${cx} ${by - 46 * s} C${cx + 16 * s} ${by - 26 * s} ${cx + 14 * s} ${by - 6 * s} ${cx} ${by} C${cx - 14 * s} ${by - 6 * s} ${cx - 16 * s} ${by - 26 * s} ${cx} ${by - 46 * s} Z" fill="${FLAME}" stroke="${K}" stroke-width="${f1(4 * s)}" stroke-linejoin="round"/><path d="${ell(cx, by - 14 * s, 6 * s, 10 * s)}" fill="${FLAMEL}"/></g>`;
const CANDELABRA = (p) => SV(240, 340, `<path d="M70 330 Q120 300 170 330 Z" fill="${BRASS}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M112 300 V170 H128 V300 Z" fill="${BRASS}" stroke="${K}" stroke-width="6"/>
  <path d="M40 150 Q40 200 120 200 Q200 200 200 150" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M40 150 Q40 200 120 200 Q200 200 200 150" fill="none" stroke="${BRASS}" stroke-width="9" stroke-linecap="round"/>
  ${[40, 120, 200].map((x, i) => `<path d="M${x - 22} ${i === 1 ? 130 : 150} H${x + 22} L${x + 14} ${i === 1 ? 146 : 166} H${x - 14} Z" fill="${BRASS}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(x - 13, i === 1 ? 70 : 90, 26, 62, 5)}" fill="${WAX}" stroke="${K}" stroke-width="5"/>${flameAt(`${p}-f${i}`, x, i === 1 ? 64 : 84, 0.9)}`).join("")}
  <path d="${circ(120, 240, 12)}" fill="${BRASSD}" stroke="${K}" stroke-width="5"/>`);
// --- a wall clock (viewBox 400 x 400), hands `${p}-mh` (minute) and `${p}-hh` (hour) turn about 200 200 ---
const CLOCK = (p) => SV(400, 400, `<path d="${circ(200, 200, 190)}" fill="${WOOD}" stroke="${K}" stroke-width="10"/><path d="${circ(200, 200, 160)}" fill="${CREAM}" stroke="${K}" stroke-width="8"/>
  ${[...Array(12)].map((_, i) => { const a = (i / 12) * 2 * Math.PI; return `<path d="M${pt(200, 200, i % 3 ? 136 : 122, a)} L${pt(200, 200, 150, a)}" stroke="${K}" stroke-width="${i % 3 ? 6 : 12}" stroke-linecap="round"/>`; }).join("")}
  <path d="M60 120 Q90 60 150 46" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>
  <g id="${p}-hh"><path d="M200 214 L200 112" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M200 214 L200 112" stroke="${SIL}" stroke-width="10" stroke-linecap="round"/></g>
  <g id="${p}-mh"><path d="M200 222 L200 66" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M200 222 L200 66" stroke="${RED}" stroke-width="7" stroke-linecap="round"/></g>
  <path d="${circ(200, 200, 16)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>`);
// --- a tall candle in a holder (viewBox 200 x 440): wax `${p}-wx` (shrinks from the bottom), flame `${p}-fl`, drips `${p}-dr` ---
const CANDLE = (p) => SV(200, 440, `<path d="M20 420 Q100 380 180 420 Z" fill="${BRASS}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M60 404 H140 L130 380 H70 Z" fill="${BRASS}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M150 400 Q186 400 186 370 Q186 344 160 350" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M150 400 Q186 400 186 370 Q186 344 160 350" fill="none" stroke="${BRASS}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-wx"><path d="${rr(68, 120, 64, 262, 8)}" fill="${WAX}" stroke="${K}" stroke-width="6"/><path d="M82 140 V360" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>
  <path id="${p}-dr" d="M128 230 Q134 270 130 300 M74 200 Q68 250 72 280" fill="none" stroke="${WAXD}" stroke-width="10" stroke-linecap="round"/>
  <g id="${p}-fw"><path d="M100 120 V100" stroke="${K}" stroke-width="5"/>${flameAt(`${p}-fl`, 100, 104, 1.5)}</g>`);
// --- silhouette hands seen from above (no face): left hand holds a fan of cards, the right one is free (viewBox 440 x 560 / 360 x 470) ---
const HANDP = "M-40 -10 Q-46 -64 -30 -70 Q-16 -72 -14 -40 L-12 -96 Q-12 -112 0 -112 Q12 -112 12 -96 L14 -40 L18 -88 Q20 -102 32 -100 Q44 -98 42 -84 L40 -36 L48 -66 Q52 -78 62 -74 Q72 -70 68 -56 L58 0 Q54 52 10 60 Q-34 62 -40 -10 Z";
const HANDCARDS = (p) => SV(440, 560, `<path d="M40 560 L150 360 L250 410 L190 560 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M150 360 L250 410 L240 434 Q196 444 140 382 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M140 372 L118 352 L146 346 L136 322 L166 330 L170 304 L194 324 L206 302 L222 330 L244 318 L248 346 L272 346 L258 372 L270 390 L250 410 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <g id="${p}-fan">${["s", "c", "h", "d", "h"].map((k, i) => cardAt(k, 214 + (i - 2) * 50, 170 + Math.abs(i - 2) * 14, 1.05, (i - 2) * 14)).join("")}</g>
  <g transform="translate(214 290) rotate(-12)"><path d="${HANDP}" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
const FREEHAND = (p) => SV(360, 470, `<path d="M330 470 L230 300 L140 350 L190 470 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M230 300 L140 350 L150 372 Q196 380 240 322 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M236 310 L258 290 L232 284 L244 262 L214 268 L212 244 L188 262 L178 240 L162 268 L140 256 L136 284 L112 286 L126 310 L116 330 L140 350 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <g id="${p}-fp"><g transform="translate(170 180) rotate(18) scale(1.15)"><path d="${HANDP}" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g></g>`);
// --- bread slices, ham and lettuce seen from the side ---
const SLICE = () => SV(540, 64, `<path d="${rr(6, 6, 528, 52, 22)}" fill="${BREAD}" stroke="${K}" stroke-width="7"/><path d="${rr(6, 6, 528, 52, 22)}" fill="none" stroke="${CRUST}" stroke-width="5" opacity=".0"/>
  <path d="M30 44 H510" stroke="${CRUST}" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M60 22 Q120 16 180 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
  ${[90, 200, 310, 420].map((x) => `<path d="${ell(x, 30, 6, 3)}" fill="${BREADD}" opacity=".6"/>`).join("")}`);
const HAMSV = () => SV(520, 40, `<path d="M10 12 Q60 2 110 12 Q160 22 210 10 Q260 0 310 12 Q360 22 410 10 Q460 2 510 12 L506 30 Q456 40 406 30 Q356 20 306 32 Q256 40 206 30 Q156 20 106 32 Q56 40 12 30 Z" fill="${HAM}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 20 Q120 14 180 22 M300 22 Q360 16 430 20" fill="none" stroke="${HAMD}" stroke-width="5" stroke-linecap="round"/>`);
const LETTSV = () => SV(512, 36, `<path d="M4 22 Q30 2 56 18 Q82 34 108 16 Q134 0 160 18 Q186 34 212 16 Q238 0 264 18 Q290 34 316 16 Q342 0 368 18 Q394 34 420 16 Q446 0 472 18 Q492 30 508 18 L504 32 H8 Z" fill="${LETT}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
// --- another gentleman (bust, viewBox 240 x 300): own tints, wigs without tricorn or with; mirrored when `flip` ---
const GENT = (f, o = {}) => SV(240, 300, `<g transform="${o.flip ? "translate(240 0) scale(-1 1)" : ""} translate(10 0)">${HEAD({ fill: f, light: o.light || SILL, hat: !!o.hat })}
  <path d="M40 204 Q78 178 124 182 Q170 186 188 220 L200 300 H24 Q24 250 40 204 Z" fill="${f}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
// a speech bubble with a small sandwich and "!" (viewBox 230 x 180)
const BUBBLE = () => SV(230, 180, `<path d="M30 10 H200 Q222 10 222 32 V110 Q222 132 200 132 H96 L60 172 L66 132 H30 Q8 132 8 110 V32 Q8 10 30 10 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <g transform="translate(96 74) scale(0.26) translate(-270 -236)">${SWBODY}</g><g transform="translate(166 26) scale(0.5)">${inner(EXM(RED))}</g>`);
// --- an empty file folder, open (viewBox 600 x 390): manila folder, empty sheets, a little cobweb, a string tie ---
const FOLDER = () => SV(600, 390, `<path d="M20 70 H220 L250 40 H360 L380 70 H580 V372 H20 Z" fill="#D9A85A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(50, 92, 240, 262, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/><path d="${rr(310, 92, 240, 262, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/>
  <path d="M300 72 V372" stroke="${K}" stroke-width="6"/><path d="M30 372 H570" stroke="#A87A30" stroke-width="10"/>
  <path d="M520 98 L548 98 M548 98 L548 126 M548 98 L516 130 M528 98 Q532 112 548 110 M536 98 Q542 118 548 118" fill="none" stroke="#9AA4C8" stroke-width="3" stroke-linecap="round"/>
  <path d="${circ(300, 240, 10)}" fill="${CRUST}" stroke="${K}" stroke-width="4"/><path d="M300 240 Q250 300 240 360" fill="none" stroke="${CRUST}" stroke-width="5"/>`);
// --- a magnifying glass (viewBox 300 x 300): lens centre 120 120 r 92, an empty magnified page corner inside ---
const LENS = (p) => SV(300, 300, `<defs><clipPath id="${p}-lc"><path d="${circ(120, 120, 88)}"/></clipPath></defs>
  <path d="M190 190 L282 282" stroke="${K}" stroke-width="46" stroke-linecap="round"/><path d="M190 190 L282 282" stroke="${SIL}" stroke-width="30" stroke-linecap="round"/><path d="M196 196 L214 214" stroke="${BRASS}" stroke-width="32"/>
  <path d="${circ(120, 120, 92)}" fill="${GLASS}" fill-opacity=".5"/>
  <g clip-path="url(#${p}-lc)"><path d="M40 60 H200" stroke="${PAPERD}" stroke-width="8" opacity=".0"/></g>
  <path d="${circ(120, 120, 96)}" fill="none" stroke="${K}" stroke-width="26"/><path d="${circ(120, 120, 96)}" fill="none" stroke="${BRASS}" stroke-width="14"/>
  <path d="M62 86 Q76 54 112 44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`);
// --- an open diary (viewBox 860 x 440): leather cover, two cream pages with unreadable ink scribbles (ids `${p}-l0..4`), a ribbon ---
const scrib = (x0, x1, y, seed) => { const R = mulberry32(seed); let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 22) d += ` q${f1(6 + R() * 4)} ${f1(-10 - R() * 8)} ${f1(11)} 0 t11 0`; return d; };
const DIARY = (p) => SV(860, 440, `<path d="M20 40 Q220 10 430 46 Q640 10 840 40 V420 Q640 392 430 424 Q220 392 20 420 Z" fill="#7A3A22" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M44 52 Q230 28 424 62 V404 Q230 376 44 398 Z" fill="${PARCH}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M436 62 Q630 28 816 52 V398 Q630 376 436 404 Z" fill="${PARCH}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M430 60 V410" stroke="${PARCHD}" stroke-width="10"/><path d="M600 40 V0 L616 16 L632 0 V40" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round" transform="translate(0 414) scale(1 -1) translate(0 -400)"/>
  ${[0, 1, 2, 3, 4].map((i) => `<path id="${p}-l${i}" d="${scrib(82, i === 4 ? 260 : 390, 112 + i * 56, 380 + i)}" fill="none" stroke="#3A3060" stroke-width="5" stroke-linecap="round"/>`).join("")}
  ${[0, 1].map((i) => `<path id="${p}-r${i}" d="${scrib(474, i ? 680 : 780, 110 + i * 50, 390 + i)}" fill="none" stroke="#3A3060" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path id="${p}-r2" d="${scrib(474, 760, 340, 393)}" fill="none" stroke="#3A3060" stroke-width="5" stroke-linecap="round"/>`);
const UNDERLINE = () => SV(380, 40, `<path id="tagebuch-ul" d="M10 24 Q100 10 190 22 Q280 34 370 16" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`);
// --- a big red X (viewBox 400 x 400) ---
const XMARK = () => SV(400, 400, `${outl("M80 80 L320 320", RED, 56, 22)}${outl("M320 80 L80 320", RED, 56, 22)}<path d="M96 70 L140 114" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/>`);
// --- a stack of books (viewBox 400 x 420), spines with gold bands, no titles ---
const BOOKS = () => { const B = [[20, 330, 360, 80, "#7A3A22"], [44, 260, 320, 70, "#2F5CB8"], [30, 196, 330, 64, "#2E8A5A"], [60, 130, 290, 66, "#B04A6A"], [40, 70, 300, 60, "#C98A2E"]];
  return SV(400, 420, B.map(([x, y, w, h, c]) => `<path d="${rr(x, y, w, h, 10)}" fill="${c}" stroke="${K}" stroke-width="7"/><path d="M${x + w - 26} ${y + 8} V${y + h - 8}" stroke="${PAPER}" stroke-width="10" opacity=".9"/>
  <path d="M${x + 30} ${y + 14} V${y + h - 14} M${x + 52} ${y + 14} V${y + h - 14}" stroke="${GOLD}" stroke-width="6"/><path d="${rr(x + 90, y + h / 2 - 9, w * 0.38, 18, 9)}" fill="${GOLD}" opacity=".85"/>`).join("")); };
// --- a light bulb with rays (viewBox 200 x 240), rays `${p}-ry` ---
const BULBSV = (p) => SV(200, 240, `<g id="${p}-ry">${[...Array(8)].map((_, i) => { const a = -Math.PI / 2 + ((i - 3.5) / 7) * Math.PI * 1.25; return outl(`M${pt(100, 92, 82, a)} L${pt(100, 92, 100, a)}`, YEL, 10, 8); }).join("")}</g>
  <path d="M100 18 C146 18 168 52 166 86 C164 116 140 128 136 158 H64 C60 128 36 116 34 86 C32 52 54 18 100 18 Z" fill="${BULB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M80 150 Q84 110 74 96 Q90 104 100 96 Q110 104 126 96 Q116 110 120 150" fill="none" stroke="${BULBD}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(62, 158, 76, 22, 6)} ${rr(66, 180, 68, 20, 6)}" fill="#AAB4C8" stroke="${K}" stroke-width="6"/><path d="M84 200 H116 L108 214 H92 Z" fill="${K}"/>
  <path d="M60 70 Q68 44 94 36" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`);
// --- an oval silhouette cameo of the earl in a gold frame (viewBox 300 x 360) ---
const ECAMEO = () => SV(300, 360, `<path d="${ell(150, 180, 142, 172)}" fill="${GOLD}" stroke="${K}" stroke-width="9"/><path d="${ell(150, 180, 118, 148)}" fill="#F3E7CC" stroke="${GOLDD}" stroke-width="8"/>
  ${[...Array(14)].map((_, i) => { const a = (i / 14) * 2 * Math.PI; return `<path d="${circ(150 + 130 * Math.cos(a), 180 + 160 * Math.sin(a), 5)}" fill="${GOLDD}"/>`; }).join("")}
  <g transform="translate(32 54) scale(0.95)">${HEAD()}<path d="M56 200 Q90 180 128 184 Q166 188 182 216 L190 246 Q120 262 44 246 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
// --- a writing desk (viewBox 860 x 350): top board, a skirt with two drawers, legs only at the far ends ---
const DESK = () => SV(860, 164, `<path d="${rr(0, 0, 860, 40, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="8"/><path d="M14 40 H846 V160 H14 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(80, 62, 300, 74, 8)} ${rr(480, 62, 300, 74, 8)}" fill="none" stroke="${WOODD}" stroke-width="7"/><path d="${circ(230, 99, 10)} ${circ(630, 99, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>`);
const DESKLEG = () => SV(44, 190, `<path d="M4 0 H40 V186 H4 Z" fill="${WOODD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
// a stack of paper sheets (viewBox 160 x h): n sheets, alternately offset, a band around it
const PAPERS = (n, seed) => { const R = mulberry32(seed), h = 14 + n * 16;
  return SV(160, h, Array.from({ length: n }, (_, k) => { const y = h - 8 - (k + 1) * 16, x = 10 + (R() * 2 - 1) * 8; return `<path d="${rr(x, y, 132, 18, 3)}" fill="${k % 2 ? PAPER : "#fff"}" stroke="${K}" stroke-width="5"/><path d="M${x + 16} ${y + 9} H${x + 60 + R() * 50}" stroke="${PAPERD}" stroke-width="4" stroke-linecap="round"/>`; }).join("")); };
const INKPOT = () => SV(140, 150, `<path d="M16 140 Q10 90 34 76 H106 Q130 90 124 140 Z" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M46 76 V54 H94 V76" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M40 50 H100" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M30 112 Q32 94 48 88" fill="none" stroke="#9FD3F0" stroke-width="6" stroke-linecap="round" opacity=".7"/>`);
// --- a balance (viewBox 800 x 480): post, beam `${p}-bm` about 400 120, pans `${p}-pl` (check mark) and `${p}-pr` (X) ---
const PAN = (cx, icon) => `<path d="M${cx} 120 L${cx - 90} 300 M${cx} 120 L${cx + 90} 300" stroke="${K}" stroke-width="6"/><path d="M${cx - 120} 300 H${cx + 120} Q${cx + 100} 360 ${cx} 362 Q${cx - 100} 360 ${cx - 120} 300 Z" fill="${BRASS}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${icon}`;
const SCALE = (p) => SV(800, 480, `<path d="M280 470 Q400 420 520 470 Z" fill="${WOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M386 450 V110 H414 V450 Z" fill="${BRASS}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-pl">${PAN(130, `<path d="${circ(130, 250, 62)}" fill="${GREEN}" stroke="${K}" stroke-width="8"/>${outl("M98 252 L122 276 L164 226", "#fff", 18, 10)}`)}</g>
  <g id="${p}-pr">${PAN(670, `<path d="${circ(670, 250, 62)}" fill="${RED}" stroke="${K}" stroke-width="8"/>${outl("M646 226 L694 274 M694 226 L646 274", "#fff", 18, 10)}`)}</g>
  <g id="${p}-bm"><path d="${rr(110, 108, 580, 26, 13)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="${circ(130, 121, 10)} ${circ(670, 121, 10)}" fill="${BRASSD}" stroke="${K}" stroke-width="4"/></g>
  <path d="${circ(400, 106, 26)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="M400 66 L414 92 H386 Z" fill="${GOLD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
// a comment bubble with a "?" (viewBox 300 x 240)
const CBUBBLE = () => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <g transform="translate(106 26) scale(0.95 0.95)">${inner(QM(YEL))}</g><path d="${circ(60, 96, 10)} ${circ(240, 96, 10)}" fill="#C9D3E8"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): a big sandwich with a crown flag on a plate, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-pl`, cls, 110, 1236, 620, 150, PLATE())}
${box(`${p}-sw`, cls, 150, 870, 540, 400, SANDWICH(p, { flag: true }), "50% 100%")}
${box(`${p}-qm`, cls, 800, 900, 110, 154, QM(), "50% 100%")}
${SPARKS(p, [[770, 1130], [140, 980], [930, 1290]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-sw", { rotation: 0, scale: 1 }); gsap.set("#${p}-qm", { rotation: 0, scale: 1 }); gsap.set("#${p}-fg", { svgOrigin: "304 44", rotation: 0, scaleX: 1 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-sw`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 1.25)}
${loopKF(`#${p}-qm`, "{ rotation: [0, 8, 0, -8, 0], scale: [1, 1.06, 1, 1.06, 1] }", 0, d, 1.25)}
${loopKF(`#${p}-fg`, "{ scaleX: [1, 0.86, 1, 0.92, 1], rotation: [0, -4, 0, 3, 0] }", 0, d, 0.62)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosses Sandwich mit Kroenchen-Faehnchen auf Teller, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= GRAF (1700er): the earl standing (silhouette), a name plate "John Montagu" with a crown (c02) =================
{
  const p = "graf";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grafen-Silhouette stehend (Peruecke, Dreispitz, Gehstock), Namensschild John Montagu mit Krone", s, d, "",
    `${box("graf-er", "graf-stk", 150, 876, 260, 600, EARLSTAND(p), "50% 100%")}
${plate("graf-nm", 500, 1050, 420, 236, "John|Montagu", 84).replace(/(id="graf-nm-t" style="position:absolute;left:0;top:)(\d+)px/, (m, a, b) => a + (+b - 8) + "px")}
${box("graf-cr", "graf-stk", 640, 940, 140, 100, CROWN(), "50% 100%")}
${SPARKS(p, [[520, 980], [930, 1010], [470, 1330]], 50)}`,
    `${pop("#graf-er", 0, 0.9, 0.25, 0, 24)}
      gsap.set("#graf-hd", { svgOrigin: "100 160" }); gsap.set("#graf-am", { svgOrigin: "150 210" });
      tl.to("#graf-hd", { keyframes: { rotation: [0, 8, 0] }, duration: 0.5, ease: "sine.inOut" }, 0.5);
${loopKF("#graf-hd", "{ rotation: [0, 3, 0, -2, 0] }", 1.1, f2(d - 1.2), 1.0)}
${loopKF("#graf-am", "{ rotation: [0, -4, 0] }", 0.3, f2(d - 0.4), 0.7)}
${popWhole("#graf-nm", 0.3)}
      tl.fromTo("#graf-cr", { opacity: 0, y: -50, rotation: -20 }, { opacity: 1, y: 0, rotation: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.55);
${loopKF("#graf-cr", "{ rotation: [0, -6, 0, 6, 0] }", 0.9, f2(d - 1.0), 0.9)}
${plateOut("#graf-nm", d)}
      tl.to("#graf-cr", { scale: 0.6, opacity: 0, duration: 0.2, ease: "power2.in" }, ${f2(d - 0.47)});
      tl.fromTo(["#graf-s0", "#graf-s1", "#graf-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.8);
${twinkle(p, 3, 0.8, f2(d - 0.9))}`));
}

// ================= KARTEN: the earl at the card table with a fan of cards, a candelabra, cards on the felt (c03) =================
{
  const p = "karten";
  const [s, d] = S(p);
  scenes.push(scene(p, "Graf (Silhouette) am Kartentisch mit Kartenfaecher, Kerzenleuchter, Karten auf dem Filz", s, d, "",
    `${box("karten-er", "karten-stk", 140, 800, 320, 420, EARLSEAT(p, FANAT(280, 316)), "50% 100%")}
${box("karten-cl", "karten-stk", 690, 830, 220, 312, CANDELABRA(p), "50% 100%")}
${box("karten-tb", "karten-stk", 110, 1110, 860, 310, CARDTABLE())}
${[0, 1, 2].map((i) => box(`karten-c${i}`, "karten-stk", 450 + i * 70, 1104, 84, 119, SV(120, 170, i === 1 ? inner(CARD("h")) : inner(SV(120, 170, backAt(60, 85, 1, 0)))))).join("\n")}`,
    `${pop("#karten-tb", 0, 0.92, 0.22)}
${pop("#karten-er", 0, 0.9, 0.25, 0, 20)}
${pop("#karten-cl", 0, 0.85, 0.25)}
${[0, 1, 2].map((i) => `      tl.fromTo("#karten-c${i}", { opacity: 0, y: -160, rotation: ${-30 + i * 20} }, { opacity: 1, y: 0, rotation: ${[-12, 4, 16][i]}, duration: 0.25, ease: "power2.out", immediateRender: true }, ${f2(0.35 + i * 0.22)});`).join("\n")}
      gsap.set("#karten-arm", { svgOrigin: "118 214" }); gsap.set("#karten-hd", { svgOrigin: "100 160" });
${loopKF("#karten-arm", "{ rotation: [0, -5, 0, 3, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#karten-hd", "{ rotation: [0, 4, 0] }", 0.5, f2(d - 0.6), 1.1)}
${[0, 1, 2].map((i) => `      gsap.set("#karten-f${i}", { transformOrigin: "50% 100%" });
${loopKF(`#karten-f${i}`, "{ scaleY: [1, 1.18, 0.92, 1], scaleX: [1, 0.9, 1.06, 1] }", 0, d, 0.4 + i * 0.07)}`).join("\n")}`));
}

// ================= UHR: a wall clock whose hands race, a candle that melts (c04) =================
{
  const p = "uhr";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wanduhr, Zeiger rasen; Kerze brennt herunter", s, d, "",
    `${box("uhr-ck", "uhr-stk", 140, 760, 420, 420, CLOCK(p))}
${box("uhr-cd", "uhr-stk", 650, 780, 200, 440, CANDLE(p), "50% 100%")}
${[0, 1, 2].map((i) => box(`uhr-c${i}`, "uhr-stk", 210 + i * 110, 1240, 84, 119, SV(120, 170, inner(SV(120, 170, backAt(60, 85, 1, 0)))))).join("\n")}`,
    `${pop("#uhr-ck", 0, 0.88, 0.25)}
${pop("#uhr-cd", 0, 0.88, 0.25)}
${[0, 1, 2].map((i) => `      tl.fromTo("#uhr-c${i}", { opacity: 0, scale: 0.5, rotation: 0 }, { opacity: 1, scale: 1, rotation: ${[-14, 6, 18][i]}, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.1 + i * 0.12)});`).join("\n")}
      gsap.set(["#uhr-mh", "#uhr-hh"], { svgOrigin: "200 200" });
      tl.fromTo("#uhr-mh", { rotation: 0 }, { rotation: 2160, duration: ${f2(d - 0.1)}, ease: "power1.in", immediateRender: true }, 0);
      tl.fromTo("#uhr-hh", { rotation: 30 }, { rotation: 210, duration: ${f2(d - 0.1)}, ease: "power1.in", immediateRender: true }, 0);
      tl.to("#uhr-ck", { keyframes: { rotation: [0, -2, 2, -2, 2, 0] }, duration: 0.5, ease: "none" }, 1.2);
      gsap.set("#uhr-wx", { svgOrigin: "100 382" });
      tl.fromTo("#uhr-wx", { scaleY: 1 }, { scaleY: 0.42, duration: ${f2(d - 0.2)}, ease: "power1.in", immediateRender: true }, 0.1);
      tl.fromTo("#uhr-fw", { y: 0 }, { y: ${f1(262 * 0.58)}, duration: ${f2(d - 0.2)}, ease: "power1.in", immediateRender: true }, 0.1);
      tl.fromTo("#uhr-dr", { strokeDasharray: 400, strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1.2, ease: "none", immediateRender: true }, 0.3);
      gsap.set("#uhr-fl", { transformOrigin: "50% 100%" });
${loopKF("#uhr-fl", "{ scaleY: [1, 1.2, 0.9, 1], scaleX: [1, 0.9, 1.08, 1] }", 0, d, 0.35)}`));
}

// ================= HAND: silhouette hands seen from above: one holds the cards, the other one is free (c05) =================
{
  const p = "hand";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zwei Silhouetten-Haende von oben: eine haelt die Karten, die andere ist frei und winkt", s, d, "",
    `${box("hand-hc", "hand-stk", 110, 820, 440, 560, HANDCARDS(p), "30% 100%")}
${box("hand-fh", "hand-stk", 590, 800, 360, 470, FREEHAND(p), "80% 100%")}
${box("hand-ex", "hand-stk", 880, 820, 60, 140, EXM(), "50% 100%")}`,
    `${pop("#hand-hc", 0, 0.88, 0.25, -4, 30)}
${pop("#hand-fh", 0.05, 0.88, 0.25, 4, 30)}
      gsap.set("#hand-fp", { svgOrigin: "170 240" });
${loopKF("#hand-fp", "{ rotation: [0, -10, 0, 10, 0] }", 0.4, f2(d - 0.5), 0.55)}
${loopKF("#hand-hc", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.fromTo("#hand-ex", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.6);
${loopKF("#hand-ex", "{ rotation: [0, 10, 0, -10, 0] }", 0.85, f2(d - 0.95), 0.6)}`));
}

// ================= BROT: bread, lettuce and ham on a plate; the top slice closes over them (c06) =================
{
  const p = "brot";
  const [s, d] = S(p);
  scenes.push(scene(p, "Brotscheibe, Salat, Schinken fallen auf Teller, obere Scheibe klappt zu", s, d, "",
    `${box("brot-pl", "brot-stk", 150, 1104, 640, 150, PLATE())}
${box("brot-b0", "brot-stk", 200, 1086, 540, 64, SLICE())}
${box("brot-lt", "brot-stk", 214, 1060, 512, 36, LETTSV())}
${box("brot-hm", "brot-stk", 210, 1032, 520, 40, HAMSV())}
${box("brot-b1", "brot-stk", 200, 972, 540, 64, SLICE(), "2% 100%")}
${SPARKS(p, [[860, 900], [130, 900], [880, 1120]], 52)}`,
    `${pop("#brot-pl", 0, 0.9, 0.22)}
${pop("#brot-b0", 0, 0.85, 0.22)}
      tl.fromTo("#brot-lt", { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.in", immediateRender: true }, 0.2);
      tl.fromTo("#brot-hm", { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.in", immediateRender: true }, 0.4);
      tl.fromTo("#brot-b1", { opacity: 0, rotation: -35, y: -20 }, { opacity: 1, rotation: -35, y: -20, duration: 0.15, ease: "none", immediateRender: true }, 0.55);
      tl.fromTo("#brot-b1", { rotation: -35, y: -20 }, { rotation: 0, y: 0, duration: 0.3, ease: "power2.in", immediateRender: false }, 0.75);
      tl.to(["#brot-b0", "#brot-lt", "#brot-hm", "#brot-b1"], { keyframes: { scaleY: [1, 0.86, 1.04, 1] }, duration: 0.25, ease: "none" }, 1.05);
      tl.fromTo(["#brot-s0", "#brot-s1", "#brot-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.1);
${twinkle(p, 3, 1.1, f2(d - 1.2))}`));
}

// ================= ANDERE: three other gentlemen behind the table, speech bubbles with a sandwich and "!" (c07) =================
{
  const p = "andere";
  const [s, d] = S(p);
  const G = [[110, 960, SIL2, { light: "#7A6AA0" }], [420, 940, SIL3, { hat: true, light: "#5A8A96" }], [730, 960, SIL4, { flip: true, light: "#8E6A7A" }]];
  scenes.push(scene(p, "Drei andere Herren (Silhouetten) mit Sprechblasen: Sandwich und Ausrufezeichen", s, d, "",
    `${G.map(([x, y, f, o], i) => box(`andere-g${i}`, "andere-stk", x, y, 240, 300, GENT(f, o), "50% 100%")).join("\n")}
${box("andere-tb", "andere-stk", 100, 1170, 880, 84, SV(880, 84, `<path d="${rr(6, 6, 868, 72, 20)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(26, 6, 828, 30, 12)}" fill="${FELT}" stroke="${K}" stroke-width="6"/>`))}
${[0, 1, 2].map((i) => box(`andere-b${i}`, "andere-stk", 140 + i * 300, 760, 230, 180, BUBBLE(), "30% 100%")).join("\n")}`,
    `${[0, 1, 2].map((i) => pop(`#andere-g${i}`, f2(i * 0.05), 0.85, 0.22, 0, 20)).join("\n")}
${pop("#andere-tb", 0, 0.95, 0.2)}
${[0, 1, 2].map((i) => `      tl.fromTo("#andere-b${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.35 + i * 0.3)});
${loopKF(`#andere-b${i}`, "{ y: [0, -10, 0] }", f2(0.6 + i * 0.3), f2(d - 0.7 - i * 0.3), 0.5)}
${loopKF(`#andere-g${i}`, "{ rotation: [0, -3, 0, 3, 0] }", f2(0.3 + i * 0.1), f2(d - 0.4 - i * 0.1), 0.8 + i * 0.1)}`).join("\n")}`));
}

// ================= BEWEIS: an empty file folder, a magnifying glass searches over it (c08) =================
{
  const p = "beweis";
  const [s, d] = S(p);
  scenes.push(scene(p, "Leere Akte, Lupe sucht darueber", s, d, "",
    `${box("beweis-fd", "beweis-stk", 140, 846, 600, 390, FOLDER())}
${box("beweis-ln", "beweis-stk", 600, 760, 300, 300, LENS(p), "40% 40%")}`,
    `${pop("#beweis-fd", 0, 0.88, 0.22)}
${pop("#beweis-ln", 0, 0.7, 0.25, 10)}
      tl.fromTo("#beweis-ln", { x: 0, y: 0 }, { x: -380, y: 90, duration: 0.65, ease: "sine.inOut", immediateRender: false }, 0.25);
      tl.fromTo("#beweis-ln", { x: -380, y: 90 }, { x: -120, y: 150, duration: 0.6, ease: "sine.inOut", immediateRender: false }, 0.9);
${loopKF("#beweis-fd", "{ rotation: [0, -1, 0, 1, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= TAGEBUCH (1762): an open diary, the word "Sandwich" gets underlined (c09) =================
{
  const p = "tagebuch";
  const [s, d] = S(p);
  scenes.push(scene(p, "Offenes Tagebuch, Schnoerkel-Zeilen, Wort Sandwich wird rot unterstrichen", s, d, "",
    `${box("tagebuch-bk", "tagebuch-stk", 160, 870, 762, 390, DIARY(p))}
${plate("tagebuch-nm", 530, 1020, 380, 116, "Sandwich", 80, `background:${PARCH};border-color:${PARCHD};`)}
${box("tagebuch-us", "tagebuch-stk", 530, 1140, 380, 40, UNDERLINE())}
${box("tagebuch-ql", "tagebuch-stk", 160, 1090, 200, 160, SV(200, 160, `<g transform="rotate(64 100 80)">${QUILLAT(100, 120)}</g>`))}`,
    `${pop("#tagebuch-bk", 0, 0.88, 0.25, 0, 24)}
${[0, 1, 2, 3, 4].map((i) => `      tl.fromTo("#tagebuch-l${i}", { strokeDasharray: 600, strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.3, ease: "none", immediateRender: true }, ${f2(0.15 + i * 0.12)});`).join("\n")}
${[0, 1, 2].map((i) => `      tl.fromTo("#tagebuch-r${i}", { strokeDasharray: 600, strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.3, ease: "none", immediateRender: true }, ${f2(0.2 + i * 0.15)});`).join("\n")}
${popWhole("#tagebuch-nm", 0.55)}
      tl.fromTo("#tagebuch-ul", { strokeDasharray: 420, strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 0.35, ease: "power1.inOut", immediateRender: true }, 0.95);
      tl.to("#tagebuch-nm", { keyframes: { scale: [1, 1.08, 1] }, duration: 0.3, ease: "none" }, 1.3);
${loopKF("#tagebuch-ql", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(d - 0.4), 0.8)}
${plateOut("#tagebuch-nm", d)}
      tl.to("#tagebuch-us", { opacity: 0, duration: 0.2, ease: "power2.in" }, ${f2(d - 0.47)});`));
}

// ================= KEIN WORT: a fan of playing cards fades, a red X stamps over it (c10) =================
{
  const p = "keinwort";
  const [s, d] = S(p);
  const K4 = ["s", "h", "c", "d"];
  scenes.push(scene(p, "Spielkarten-Faecher verblasst, rotes X", s, d, "",
    `${K4.map((k, i) => box(`keinwort-c${i}`, "keinwort-stk", 446, 860, 170, 241, CARD(k), "50% 100%")).join("\n")}
${box("keinwort-x", "keinwort-stk", 390, 880, 280, 280, XMARK())}`,
    `${K4.map((k, i) => `      tl.fromTo("#keinwort-c${i}", { opacity: 1, rotation: 0, scale: 0.9 }, { opacity: 1, rotation: ${(i - 1.5) * 18}, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(i * 0.06)});`).join("\n")}
      tl.to([${K4.map((k, i) => `"#keinwort-c${i}"`).join(", ")}], { opacity: 0.5, duration: 0.5, ease: "power1.in" }, 0.45);
      tl.fromTo("#keinwort-x", { opacity: 0, scale: 1.2, rotation: -12 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.18, ease: "power3.in", immediateRender: true }, 0.95);
      tl.to("#keinwort-out", { keyframes: { x: [0, -12, 10, -6, 0] }, duration: 0.3, ease: "none" }, 1.13);
${loopKF("#keinwort-x", "{ scale: [1, 1.05, 1] }", 1.4, f2(d - 1.5), 0.45)}`));
}

// ================= BIOGRAF: a stack of books with a light bulb above it, the earl's silhouette cameo (c11) =================
{
  const p = "biograf";
  const [s, d] = S(p);
  scenes.push(scene(p, "Buecherstapel mit Gluehbirne, Scherenschnitt-Medaillon des Grafen", s, d, "",
    `${box("biograf-bk", "biograf-stk", 120, 1000, 400, 420, BOOKS(), "50% 100%")}
${box("biograf-bl", "biograf-stk", 220, 760, 200, 240, BULBSV(p), "50% 100%")}
${box("biograf-cm", "biograf-stk", 610, 790, 300, 360, ECAMEO(), "50% 100%")}`,
    `${pop("#biograf-bk", 0, 0.85, 0.25, 0, 30)}
${pop("#biograf-cm", 0.05, 0.85, 0.25, 6)}
      tl.fromTo("#biograf-bl", { opacity: 0, scale: 0.3, y: 60 }, { opacity: 1, scale: 1, y: 0, duration: 0.25, ease: "back.out(1.8)", immediateRender: true }, 0.5);
      gsap.set("#biograf-ry", { svgOrigin: "100 92" });
      tl.fromTo("#biograf-ry", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#biograf-ry", "{ scale: [1, 1.12, 1] }", 1.0, f2(d - 1.1), 0.45)}
${loopKF("#biograf-cm", "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#biograf-bk", "{ rotation: [0, -1, 0, 1, 0] }", 0.4, f2(d - 0.5), 0.8)}`));
}

// ================= PAPIER: the earl at his desk, paper stacks pile up (c12); ARBEIT: he writes with a quill, a sandwich at his mouth (c13) =================
const deskScene = (p, title, d, writing) => {
  const ST = [[470, 120, 11, 1], [630, 760 - 760, 17, 2], [790, 0, 9, 3]];
  const hs = [14 + 11 * 16, 14 + 17 * 16, 14 + 9 * 16];
  const xs = [470, 630, 790];
  const body = `${box(`${p}-er`, `${p}-stk`, 130, 700, 320, 420, EARLSEAT(p, QUILLAT(286, 300), { sw: writing }), "50% 100%")}
${box(`${p}-ik`, `${p}-stk`, 300, 966, 110, 118, INKPOT())}
${box(`${p}-l0`, `${p}-stk`, 128, 1232, 44, 190, DESKLEG())}
${box(`${p}-l1`, `${p}-stk`, 904, 1232, 44, 186, DESKLEG())}
${box(`${p}-dk`, `${p}-stk`, 116, 1081, 840, 160, DESK())}
${[0, 1, 2].map((i) => box(`${p}-p${i}`, `${p}-stk`, xs[i], 1084 - hs[i], 160, hs[i], PAPERS([11, 17, 9][i], 50 + i), "50% 100%")).join("\n")}`;
  return { body, hs };
};
{
  const p = "papier";
  const [s, d] = S(p);
  const { body } = deskScene(p, "", d, false);
  scenes.push(scene(p, "Graf (Silhouette) am Schreibtisch mit Federkiel, Papierstapel tuermen sich", s, d, "", body,
    `${pop("#papier-dk", 0, 0.92, 0.22)}
${pop(["#papier-l0", "#papier-l1"].join(", "), 0, 0.92, 0.22)}
${pop("#papier-er", 0, 0.9, 0.25, 0, 20)}
${pop("#papier-ik", 0.05, 0.8, 0.2)}
${[0, 1, 2].map((i) => `      tl.fromTo("#papier-p${i}", { scaleY: 0.15, opacity: 0 }, { scaleY: 1, opacity: 1, duration: ${[0.5, 0.8, 0.4][i]}, ease: "power2.out", immediateRender: true }, ${[0.15, 0.3, 0.6][i]});
${loopKF(`#papier-p${i}`, "{ rotation: [0, -1.5, 0, 1.5, 0] }", f2(1.1 + i * 0.05), f2(d - 1.2 - i * 0.05), 0.6 + i * 0.1)}`).join("\n")}
      gsap.set("#papier-arm", { svgOrigin: "118 214" }); gsap.set("#papier-hd", { svgOrigin: "100 160" });
${loopKF("#papier-arm", "{ rotation: [0, -4, 1, -3, 0] }", 0.2, f2(d - 0.3), 0.4)}
      tl.to("#papier-hd", { keyframes: { rotation: [0, -6, 0] }, duration: 0.6, ease: "sine.inOut" }, 1.2);`));
}
{
  const p = "arbeit";
  const [s, d] = S(p);
  const { body } = deskScene(p, "", d, true);
  scenes.push(scene(p, "Pointe: Graf am Schreibtisch schreibt mit Federkiel, Sandwich am Mund, Papierberge", s, d, "",
    `${body}
${SPARKS(p, [[920, 980], [560, 800], [160, 1010]], 52)}`,
    `${pop("#arbeit-dk", 0, 0.92, 0.22)}
${pop(["#arbeit-l0", "#arbeit-l1"].join(", "), 0, 0.92, 0.22)}
${pop("#arbeit-er", 0, 0.9, 0.25, 0, 20)}
${pop("#arbeit-ik", 0, 0.9, 0.2)}
${[0, 1, 2].map((i) => `${pop(`#arbeit-p${i}`, f2(0.02 * i), 0.9, 0.22)}
${loopKF(`#arbeit-p${i}`, "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.4), 0.45 + i * 0.1)}`).join("\n")}
      gsap.set("#arbeit-arm", { svgOrigin: "118 214" }); gsap.set("#arbeit-arm2", { svgOrigin: "96 222" }); gsap.set("#arbeit-hd", { svgOrigin: "100 160" });
${loopKF("#arbeit-arm", "{ rotation: [0, -5, 1, -4, 0] }", 0.1, f2(d - 0.2), 0.3)}
${loopKF("#arbeit-arm2", "{ rotation: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.5)}
      tl.to("#arbeit-out", { keyframes: { x: [0, -12, 10, -6, 0] }, duration: 0.3, ease: "none" }, 0.12);
      tl.fromTo(["#arbeit-s0", "#arbeit-s1", "#arbeit-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= HALB: a balance with a check mark and an X, it settles level (c14) =================
{
  const p = "halb";
  const [s, d] = S(p);
  scenes.push(scene(p, "Waage: Haken und X halten sich die Waage", s, d, "",
    `${box("halb-sc", "halb-stk", 140, 770, 800, 480, SCALE(p), "50% 100%")}
${SPARKS(p, [[540, 790], [160, 820], [920, 830]], 50)}`,
    `${pop("#halb-sc", 0, 0.85, 0.25, 0, 24)}
      gsap.set("#halb-bm", { svgOrigin: "400 121" });
      tl.fromTo("#halb-bm", { rotation: 0 }, { keyframes: { rotation: [0, -7, 5, -3, 1.5, 0] }, duration: 1.3, ease: "none", immediateRender: true }, 0.2);
      tl.fromTo("#halb-pl", { y: 0 }, { keyframes: { y: [0, 33, -24, 14, -7, 0] }, duration: 1.3, ease: "none", immediateRender: true }, 0.2);
      tl.fromTo("#halb-pr", { y: 0 }, { keyframes: { y: [0, -33, 24, -14, 7, 0] }, duration: 1.3, ease: "none", immediateRender: true }, 0.2);
      tl.fromTo(["#halb-s0", "#halb-s1", "#halb-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.4);
${twinkle(p, 3, 1.4, f2(d - 1.5))}`));
}

// ================= FRAGE: a sandwich on a plate, a comment bubble with "?"; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-pl`, `#${hp}-sw`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-pl", "#frage-sw", "#frage-bb"];
  scenes.push(scene(p, "Sandwich auf Teller, Kommentar-Blase mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-pl", "frage-stk", 120, 1110, 520, 126, SV(620, 150, inner(PLATE())))}
${box("frage-sw", "frage-stk", 150, 820, 460, 340, SANDWICH(p), "50% 100%")}
${box("frage-bb", "frage-stk", 640, 760, 300, 240, CBUBBLE(), "20% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-pl", 0, 0.85, 0.22)}
${pop("#frage-sw", 0, 0.8, 0.25, -4, 20)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.35);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.6, f2(LOOP - 0.8), 1.0)}
${loopKF("#frage-sw", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(LOOP - 0.5), 1.1)}
      // text and graphics of the last panel fade out TOGETHER in the last 3 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
