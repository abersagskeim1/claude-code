
// ================= own drawings (Folge 32) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// --- a push pin (viewBox 40 x 48): round head with a highlight, a short needle ---
const PIN = (col = RED) => SV(40, 48, `<path d="M20 30 L20 46" stroke="#8A93A8" stroke-width="4" stroke-linecap="round"/><path d="${circ(20, 18, 15)}" fill="${col}" stroke="${K}" stroke-width="5"/><path d="${circ(15, 13, 4)}" fill="#fff" opacity=".7"/>`);
// --- a sticky note (viewBox 100 x 100): plain square, a darker glue band at the top, a curled corner bottom right; optional mark ---
const NOTESQ = (col = NOTE, cd = NOTED, mark = "") => SV(100, 100, `<path d="M8 6 H94 V72 Q92 90 72 96 H8 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M11 9 H91 V24 H11 Z" fill="${cd}" opacity=".5"/><path d="M94 72 Q76 74 72 96 Q88 90 94 72 Z" fill="${cd}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${mark}`);
const QMK = `<path d="M36 44 C36 24 66 24 66 42 C66 54 50 56 50 68" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="${circ(50, 82, 6)}" fill="${K}"/>`;
const LINES = `<path d="M22 42 H78 M22 58 H70 M22 74 H54" stroke="#B08A1A" stroke-width="6" stroke-linecap="round"/>`;
const DASH = `<path d="M32 56 H68" stroke="#6B7390" stroke-width="10" stroke-linecap="round"/>`;
const CHECKM = outl("M28 54 L45 70 L74 34", GREEN, 10, 8);
// --- a plain sheet of paper (viewBox 100 x 76) ---
const SHEET = (col = NOTE, cd = NOTED) => SV(100, 76, `<path d="M6 6 H94 V70 H6 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M18 26 H70 M18 42 H82" stroke="${cd}" stroke-width="5" stroke-linecap="round"/>`);
// --- a generic glue tube (viewBox 360 x 150): crimped end, white body with a plain yellow band (no brand, no text), blue cap ---
const TUBEG = (dusty = false) => SV(360, 150, `<path d="M14 18 H46 V132 H14 Z" fill="${TUBED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M22 24 V126 M30 24 V126 M38 24 V126" stroke="${K}" stroke-width="3" opacity=".45"/>
  <path d="M44 18 L248 34 Q274 38 278 56 V94 Q274 112 248 116 L44 132 Z" fill="${TUBE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M112 23 L196 30 V120 L112 127 Z" fill="${YEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M62 36 L236 48" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>
  <path d="M276 60 H300 V90 H276 Z" fill="${TUBED}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(298, 46, 52, 58, 12)}" fill="${CAPC}" stroke="${K}" stroke-width="7"/><path d="M312 53 V97 M324 53 V97 M336 53 V97" stroke="${CAPD}" stroke-width="4"/>
  ${dusty ? `<path d="M52 24 L246 39 Q266 42 272 54" stroke="#A9AFBD" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M300 49 H346" stroke="#A9AFBD" stroke-width="9" stroke-linecap="round"/>
  ${[[80, 60], [150, 70], [220, 64], [120, 96], [200, 100]].map(([x, y]) => `<path d="${circ(x, y, 4)}" fill="#A9AFBD"/>`).join("")}` : ""}`);
// --- a hand (white, dark outline) with the thumb up, in a 120 x 120 frame centred at 60 60; turned to point sideways or down ---
const HAND = (fill = "#fff", ink = K) => `<path d="${rr(44, 8, 26, 54, 13)}" fill="${fill}" stroke="${ink}" stroke-width="6"/><path d="${rr(12, 52, 26, 56, 6)}" fill="${fill}" stroke="${ink}" stroke-width="6"/>
  <path d="${rr(36, 46, 64, 62, 16)}" fill="${fill}" stroke="${ink}" stroke-width="6"/><path d="M64 63 H92 M64 78 H92 M64 93 H90" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
// --- a round badge with a thumb (viewBox 200 x 200): rot 0 up, 90 sideways, 180 down ---
const THUMBB = (rot, bg) => SV(200, 200, `<path d="${circ(100, 100, 92)}" fill="${bg}" stroke="${K}" stroke-width="8"/><path d="M40 70 Q60 30 104 22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"/>
  <g transform="translate(40 40) rotate(${rot} 60 60)">${HAND()}</g>`);
// --- a check badge (viewBox 200 x 200) ---
const CHECKB = () => SV(200, 200, `<path d="${circ(100, 100, 92)}" fill="${GREEN}" stroke="${K}" stroke-width="8"/>${outl("M54 104 L86 136 L148 66", "#fff", 22, 12)}`);
// --- a wooden rack with three test tubes (viewBox 260 x 380); the middle one holds the bubbly glue, its bubbles <p>-b0..b4 rise ---
const RACK = (p) => {
  const tube = (x, col, lvl, extra = "") => `<defs><clipPath id="${p}-c${x}"><path d="M${x} 40 V300 A26 26 0 0 0 ${x + 52} 300 V40 Z"/></clipPath></defs>
  <path d="M${x} 40 V300 A26 26 0 0 0 ${x + 52} 300 V40 Z" fill="${GLASS}" opacity=".6"/>
  <g clip-path="url(#${p}-c${x})"><path d="M${x - 4} ${lvl} H${x + 56} V340 H${x - 4} Z" fill="${col}"/>${extra}</g>
  <path d="M${x + 12} 60 V290" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>
  <path d="M${x} 40 V300 A26 26 0 0 0 ${x + 52} 300 V40" fill="none" stroke="${K}" stroke-width="6"/><path d="${rr(x - 7, 30, 66, 16, 6)}" fill="${GLASSD}" stroke="${K}" stroke-width="5"/>`;
  const bub = [[118, 300, 10], [138, 270, 8], [124, 236, 11], [142, 200, 7], [120, 170, 9]].map(([x, y, r], i) => `<g id="${p}-b${i}"><path d="${circ(x, y, r)}" fill="#fff" stroke="${GLUED}" stroke-width="3"/></g>`).join("");
  return SV(260, 380, `<path d="${rr(14, 170, 18, 186, 6)} ${rr(228, 170, 18, 186, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(4, 176, 252, 26, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="6"/>
  ${tube(30, "#6FB8FF", 190)}${tube(104, GLUE, 140, bub)}${tube(178, ORNG, 220)}
  <path d="${rr(4, 324, 252, 34, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M16 334 H244" stroke="${WOODL}" stroke-width="5" opacity=".7"/>`);
};
// --- a dumbbell (viewBox 300 x 120) and three short power lines (viewBox 80 x 120) ---
const DUMB = () => SV(300, 120, `<path d="${rr(40, 50, 220, 20, 8)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(16, 12, 36, 96, 10)} ${rr(248, 12, 36, 96, 10)}" fill="#3A4256" stroke="${K}" stroke-width="7"/>
  <path d="${rr(54, 26, 22, 68, 8)} ${rr(224, 26, 22, 68, 8)}" fill="#5A6580" stroke="${K}" stroke-width="6"/>
  <path d="M26 24 V62 M258 24 V62" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>`);
const POWL = () => SV(80, 120, `${outl("M10 20 L56 6", YEL, 9, 8)}${outl("M14 60 H70", YEL, 9, 8)}${outl("M10 100 L56 114", YEL, 9, 8)}`);
// --- a magnifier (viewBox 300 x 300) showing tiny glue spheres <p>-sp in its glass ---
const MAGN = (p) => {
  const RK = mulberry32(32); let sp = "";
  for (let i = 0; i < 26; i++) { const x = f1(40 + RK() * 160), y = f1(40 + RK() * 160), r = f1(11 + RK() * 9);
    sp += `<path d="${circ(x, y, r)}" fill="${["#FFFFFF", "#E8F3FF", "#FFF6D6"][i % 3]}" stroke="#7A8AA8" stroke-width="3"/><path d="${circ(x - r * 0.35, y - r * 0.35, r * 0.28)}" fill="#fff"/>`; }
  return SV(300, 300, `<defs><clipPath id="${p}-cl"><path d="${circ(120, 120, 90)}"/></clipPath></defs>
  ${outl("M196 196 L272 272", "#7A4E2A", 30, 12)}
  <path d="${circ(120, 120, 104)}" fill="#3A4256" stroke="${K}" stroke-width="7"/><path d="${circ(120, 120, 90)}" fill="#BFE6FF"/>
  <g clip-path="url(#${p}-cl)"><g id="${p}-sp">${sp}</g></g>
  <path d="M60 78 Q78 50 112 44" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/>`);
};
// --- a pinching cartoon hand from the lower right (viewBox 240 x 260): blue sleeve, a flat hand (no person), pinch point ~ 55 42 ---
const SKIN = "#F5C79E";
const HANDP = () => SV(240, 260, `${outl("M236 256 L178 198", "#7CA6E0", 84, 12)}${outl("M182 202 L122 142", SKIN, 56, 10)}
  <path d="${circ(108, 124, 44)}" fill="${SKIN}" stroke="${K}" stroke-width="6"/>${outl("M92 104 L48 50", SKIN, 26, 10)}${outl("M124 92 L66 40", SKIN, 24, 10)}
  <path d="M100 150 Q114 156 128 150 M112 108 Q120 116 130 112" fill="none" stroke="#C98E62" stroke-width="5" stroke-linecap="round"/>`);
// --- a desk calendar board (viewBox 340 x 400) with rings; the year sheets are plates on top ---
const CAL = () => SV(340, 400, `<path d="${rr(10, 36, 320, 354, 18)}" fill="#3A4256" stroke="${K}" stroke-width="7"/>
  ${[70, 130, 210, 270].map((x) => outl(`M${x} 52 V22 Q${x} 10 ${x + 12} 10 Q${x + 24} 10 ${x + 24} 22`, STEELL, 8, 8)).join("")}`);
// --- a wall shelf (viewBox 440 x 300) with the dusty glue tube on it, a cobweb under the board, dust motes <p>-m0..m2 ---
const SHELF = (p) => SV(440, 300, `<path d="M40 182 L40 290 L110 182 Z M400 182 L400 290 L330 182 Z" fill="${WOODD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M120 186 L240 186 M120 186 L150 290 M120 186 L200 270 M120 186 L230 226" stroke="#C9CFE6" stroke-width="3" opacity=".85"/>
  <path d="M142 186 Q150 204 134 214 M168 186 Q176 214 146 236 M196 186 Q206 226 160 262 M222 186 Q232 236 180 282" fill="none" stroke="#C9CFE6" stroke-width="3" opacity=".85"/>
  ${nest(40, 36, 340, 142, 360, 150, TUBEG(true))}
  <path d="${rr(0, 160, 440, 28, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M12 168 H428" stroke="${WOODL}" stroke-width="4" opacity=".7"/>
  ${[[90, 70], [300, 40], [380, 110]].map(([x, y], i) => `<g id="${p}-m${i}"><path d="${circ(x, y, 6)}" fill="#D8DCE8" opacity=".85"/></g>`).join("")}`);
// --- a music stand (viewBox 300 x 560): tripod, pole, a desk with a music sheet (staff lines, note heads; no text, no symbol) ---
const STAND = () => {
  let st = "";
  for (const y0 of [64, 112, 160]) { for (let k = 0; k < 5; k++) st += `M58 ${y0 + k * 7} H244 `; }
  const heads = [[80, 71], [110, 64], [140, 78], [172, 68], [206, 75], [90, 119], [124, 126], [160, 112], [196, 122], [228, 115], [82, 170], [118, 160], [150, 174], [188, 165], [222, 160]]
    .map(([x, y]) => `<path d="${ell(x, y, 7, 5)}" fill="${K}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 6} ${y} V${y - 22}" stroke="${K}" stroke-width="3"/>`).join("");
  return SV(300, 560, `${outl("M150 384 L64 548 M150 384 L236 548 M150 384 L150 548", "#4A5470", 12, 10)}${outl("M150 236 L150 400", "#4A5470", 16, 10)}
  <path d="${rr(16, 30, 268, 214, 14)}" fill="#2F3650" stroke="${K}" stroke-width="7"/>
  <g transform="rotate(-2 150 120)"><path d="${rr(40, 22, 222, 196, 6)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/><path d="${st}" stroke="#8C93A8" stroke-width="2.5"/>${heads}</g>
  <path d="${rr(10, 232, 280, 22, 8)}" fill="#4A5470" stroke="${K}" stroke-width="6"/>`);
};
// --- a singing note glyph (viewBox 120 x 160): eighth note with a little face, mouth <p>-m opens and closes ---
const NOTEG = (p, col) => SV(120, 160, `<path d="M76 120 V16" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M76 120 V16" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
  <path d="M76 14 Q114 32 108 80 Q98 52 76 50 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${ell(46, 124, 36, 27)}" transform="rotate(-20 46 124)" fill="${col}" stroke="${K}" stroke-width="7"/>
  <path d="${circ(34, 120, 4.5)} ${circ(56, 112, 4.5)}" fill="${K}"/><g id="${p}-m"><path d="${ell(48, 134, 8, 7)}" fill="#3A0A0A"/></g>`);
// --- a closed hymn book (viewBox 380 x 480): dark red cover, spine, a gold frame and a music note on the cover (no cross, no symbol) ---
const BOOKC = () => SV(380, 480, `<path d="${rr(338, 24, 30, 432, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/><path d="M346 60 V420 M356 60 V420" stroke="${PAPERD}" stroke-width="3"/>
  <path d="${rr(30, 10, 320, 460, 18)}" fill="${BOOK}" stroke="${K}" stroke-width="8"/><path d="${rr(10, 10, 60, 460, 14)}" fill="${BOOKD}" stroke="${K}" stroke-width="8"/>
  <path d="M20 60 H60 M20 420 H60" stroke="#D9A441" stroke-width="6"/>
  <path d="${rr(104, 60, 210, 360, 12)}" fill="none" stroke="#D9A441" stroke-width="6"/>
  <path d="M190 280 V180 L250 166 V262" fill="none" stroke="#D9A441" stroke-width="10" stroke-linejoin="round"/><path d="${ell(176, 284, 18, 13)} ${ell(236, 266, 18, 13)}" fill="#D9A441"/>
  <path d="M60 40 Q120 24 200 30" fill="none" stroke="${BOOKL}" stroke-width="8" stroke-linecap="round" opacity=".8"/>`);
// --- a paper strip (bookmark, viewBox 40 x 170) ---
const STRIP = (col = "#FFFDF4") => SV(40, 170, `<path d="${rr(4, 4, 32, 162, 4)}" fill="${col}" stroke="${K}" stroke-width="5"/><path d="M12 30 H28 M12 46 H24" stroke="${PAPERD}" stroke-width="4" stroke-linecap="round"/>`);
// --- an open hymn book (viewBox 600 x 380); yellow sticky strips <p>-y0..y2 tucked in at the top edge (behind the pages) ---
const BOOKO = (p) => {
  const lines = (x0, x1, s) => Array.from({ length: 6 }, (_, i) => `M${x0} ${100 + i * 36} Q${(x0 + x1) / 2} ${84 + i * 36 + s} ${x1} ${104 + i * 36}`).join(" ");
  const ys = [[120, -44, 140, -4], [372, -58, 156, 3], [462, -34, 130, 6]];
  return SV(600, 380, `<path d="M18 64 Q300 40 300 74 Q300 40 582 64 L588 364 Q300 344 300 374 Q300 344 12 364 Z" fill="${BOOK}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${ys.map(([x, y, h, r], i) => `<g id="${p}-y${i}"><g transform="rotate(${r} ${x + 23} ${y + h})"><path d="${rr(x, y, 46, h, 4)}" fill="${NOTE}" stroke="${K}" stroke-width="6"/><path d="M${x + 4} ${y + h - 40} H${x + 42}" stroke="${NOTED}" stroke-width="14"/></g></g>`).join("")}
  <path d="M38 54 Q170 22 296 58 V350 Q170 318 38 340 Z" fill="${PAPER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M304 58 Q430 22 562 54 V340 Q430 318 304 350 Z" fill="${PAPER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${lines(70, 270, -8)} ${lines(330, 530, 8)}" fill="none" stroke="${PAPERD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M300 60 V352" stroke="${PAPERD}" stroke-width="5"/>`);
};
// --- a chalkboard on an easel (viewBox 560 x 480): a thumb sideways <p>-t0 and a thumb down <p>-t1 in chalk, a flat wavy line <p>-ln ---
const BOARD = (p) => SV(560, 480, `${outl("M130 300 L76 470 M430 300 L484 470", WOODD, 16, 10)}
  <path d="${rr(10, 10, 540, 326, 16)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(32, 32, 496, 282, 8)}" fill="#24453A" stroke="${K}" stroke-width="5"/>
  <g id="${p}-t0"><g transform="translate(70 36) scale(1.5) rotate(90 60 60)">${HAND("#E8F0EA", "#24453A")}</g></g>
  <g id="${p}-t1"><g transform="translate(310 36) scale(1.5) rotate(180 60 60)">${HAND("#E8F0EA", "#24453A")}</g></g>
  <g id="${p}-ln"><path d="M70 250 Q120 232 170 250 T270 250 T370 252 T470 248" fill="none" stroke="#E8F0EA" stroke-width="8" stroke-linecap="round" opacity=".92"/></g>
  <path d="${rr(40, 322, 480, 18, 6)}" fill="${WOODL}" stroke="${K}" stroke-width="5"/><path d="${rr(380, 310, 46, 14, 5)}" fill="#fff" stroke="${K}" stroke-width="4"/>`);
// --- a city skyline (viewBox 840 x 420): flat blocks with lit windows, a ground band ---
const CITYS = () => {
  const B = [[0, 120, 230, CITYL], [110, 110, 320, CITY], [214, 130, 190, CITYL], [338, 100, 360, CITY], [432, 140, 250, CITYL], [566, 110, 300, CITY], [670, 170, 210, CITYL]];
  let s = "";
  for (const [x, w, h, col] of B) {
    const y = 404 - h;
    s += `<path d="M${x} 404 V${y} H${x + w} V404 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
    for (let wy = y + 26; wy < 380; wy += 46) for (let wx = x + 20; wx < x + w - 30; wx += 36) {
      const lit = ((wx * 7 + wy * 3) % 5) < 3; s += `<path d="${rr(wx, wy, 18, 24, 3)}" fill="${lit ? WIN : CITYD}"/>`;
    }
  }
  return SV(840, 420, `<path d="M380 44 V20 M380 20 L396 30" stroke="${K}" stroke-width="5"/>${s}<path d="${rr(0, 398, 840, 22, 6)}" fill="#1B2240" stroke="${K}" stroke-width="5"/>`);
};
// --- a sample parcel on a parachute (viewBox 120 x 170): striped canopy, strings, a cardboard box with a yellow note sticker ---
const PARCEL = () => SV(120, 170, `<path d="M14 62 L54 118 M60 62 L60 118 M106 62 L66 118" stroke="${K}" stroke-width="3"/>
  <path d="M8 62 Q60 -16 112 62 Q99 54 86 62 Q73 54 60 62 Q47 54 34 62 Q21 54 8 62 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M34 62 Q36 20 60 12 Q50 30 47 58 Z M86 62 Q84 20 60 12 Q70 30 73 58 Z" fill="${RED}"/>
  <path d="${rr(34, 112, 52, 46, 6)}" fill="#C98A4E" stroke="${K}" stroke-width="6"/><path d="M60 112 V158" stroke="#8E5A2C" stroke-width="5"/><path d="${rr(44, 124, 22, 20, 2)}" fill="${NOTE}" stroke="${K}" stroke-width="3"/>`);
// --- a progress bar (viewBox 840 x 170): the green fill <p>-fl grows from the left; ticks every 10 %, a marker at 90 % ---
const BARP = (p) => SV(840, 170, `<defs><clipPath id="${p}-cl"><path d="${rr(22, 22, 796, 126, 18)}"/></clipPath></defs>
  <path d="${rr(6, 6, 828, 158, 28)}" fill="#1E2850" stroke="${K}" stroke-width="8"/>
  <g clip-path="url(#${p}-cl)"><g id="${p}-fl"><path d="M22 22 H818 V148 H22 Z" fill="${GREEN}"/><path d="M22 34 H818" stroke="#fff" stroke-width="10" opacity=".35"/>
  ${Array.from({ length: 16 }, (_, i) => `<path d="M${40 + i * 56} 148 L${80 + i * 56} 22" stroke="${GREEND}" stroke-width="16" opacity=".35"/>`).join("")}</g></g>
  <path d="${Array.from({ length: 9 }, (_, i) => `M${f1(22 + 79.6 * (i + 1))} 128 V148`).join(" ")}" stroke="${K}" stroke-width="4" opacity=".5"/>
  <path d="${rr(22, 22, 796, 126, 18)}" fill="none" stroke="${K}" stroke-width="5"/>`);
// --- a shop shelf (viewBox 840 x 660): striped awning, two boards; note-pad blocks <p>-k0..k9 (no brand), red price tags ---
const PAD = (x, yb, i, p) => `<g id="${p}-k${i}"><path d="M${x} ${yb - 96} L${x + 20} ${yb - 116} H${x + 130} L${x + 110} ${yb - 96} Z" fill="${NOTEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M${x + 110} ${yb - 96} L${x + 130} ${yb - 116} V${yb - 20} L${x + 110} ${yb} Z" fill="${NOTED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(x, yb - 96, 110, 96, 6)}" fill="${NOTE}" stroke="${K}" stroke-width="6"/><path d="M${x + 8} ${yb - 30} H${x + 102} M${x + 8} ${yb - 18} H${x + 102}" stroke="${NOTED}" stroke-width="4"/></g>`;
const SHOP = (p) => {
  let aw = "", sc = "M10 96";
  for (let i = 0; i < 12; i++) { const x = 10 + i * 68.3; aw += `<path d="M${f1(x)} 10 H${f1(x + 68.3)} V96 H${f1(x)} Z" fill="${i % 2 ? "#fff" : RED}"/>`; sc += ` Q${f1(x + 34)} 136 ${f1(x + 68.3)} 96`; }
  const pads = [0, 1, 2, 3, 4].map((i) => PAD(84 + i * 136, 330, i, p)).join("") + [0, 1, 2, 3, 4].map((i) => PAD(84 + i * 136, 590, i + 5, p)).join("");
  const tags = [0, 1, 2, 3, 4].map((i) => `<path d="M${132 + i * 136} 358 H${176 + i * 136} V386 H${132 + i * 136} Z M${132 + i * 136} 620 H${176 + i * 136} V648 H${132 + i * 136} Z" fill="${RED}" stroke="${K}" stroke-width="4"/>`).join("");
  return SV(840, 660, `<path d="${rr(50, 96, 740, 524, 6)}" fill="#2A3358" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 96, 34, 560, 8)} ${rr(786, 96, 34, 560, 8)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  ${pads}<path d="${rr(10, 330, 820, 26, 6)} ${rr(10, 590, 820, 30, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>${tags}
  ${aw}<path d="${sc} V10 H829.6 V96" fill="none"/><path d="${sc}" fill="none" stroke="${K}" stroke-width="7"/>
  ${Array.from({ length: 12 }, (_, i) => { const x = 10 + i * 68.3; return `<path d="M${f1(x)} 96 Q${f1(x + 34)} 136 ${f1(x + 68.3)} 96 Z" fill="${i % 2 ? "#fff" : RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`; }).join("")}
  <path d="${rr(4, 4, 832, 30, 10)}" fill="#C9303A" stroke="${K}" stroke-width="7"/>`);
};
// --- a ream of yellow leftover paper (viewBox 420 x 360): stacked sheets, a plain white band, a few sheets sticking out ---
const STACK = () => SV(420, 360, `<path d="M30 300 L-6 276 L70 262 Z" fill="${NOTEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M390 240 L432 214 L380 196 Z" fill="${NOTEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(20, 120, 380, 226, 10)}" fill="${NOTE}" stroke="${K}" stroke-width="7"/>
  <path d="${Array.from({ length: 13 }, (_, i) => `M28 ${146 + i * 15} H392`).join(" ")}" stroke="${NOTED}" stroke-width="4"/>
  <path d="M14 210 H406 V262 H14 Z" fill="${PAPER}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(8, 98, 404, 38, 8)}" fill="${NOTEL}" stroke="${K}" stroke-width="6" transform="rotate(-2 210 117)"/>`);
// --- a sign post (viewBox 30 x 160) ---
const POST = () => SV(30, 160, `<path d="${rr(5, 0, 20, 160, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>`);
// --- a note-shaped comment bubble (viewBox 480 x 420): big yellow note with a tail and three typing dots <p>-dt0..2 ---
const NOTEB = (p) => SV(480, 420, `<path d="M70 322 L52 410 L150 322 Z" fill="${NOTE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M12 12 H468 V250 Q462 316 392 326 H12 Z" fill="${NOTE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M16 16 H464 V60 H16 Z" fill="${NOTED}" opacity=".5"/>
  <path d="M468 250 Q404 256 392 326 Q446 306 468 250 Z" fill="${NOTED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 300 L150 300" stroke="${NOTED}" stroke-width="10" stroke-linecap="round"/>
  ${[150, 240, 330].map((x, i) => `<g id="${p}-dt${i}"><path d="${circ(x, 180, 26)}" fill="#3A4256" stroke="${K}" stroke-width="5"/></g>`).join("")}`);

// ================= HOOK picture (frame 0 = thumbnail motif): the glue tube big and tilted, a note hanging loosely from its band,
// a red thumbs-down badge =================
const hookBody = (p) => `${box(`${p}-nt`, `${p}-stk`, 300, 1128, 250, 250, NOTESQ(NOTE, NOTED, LINES), "14% 6%")}
${box(`${p}-tb`, `${p}-stk`, 130, 900, 700, 292, TUBEG())}
${box(`${p}-th`, `${p}-stk`, 740, 1168, 220, 220, THUMBB(180, RED))}
${SPARKS(p, [[140, 860], [890, 930]], 54)}`;
const hookSet = (p) => `      gsap.set("#${p}-tb", { rotation: -9 }); gsap.set("#${p}-nt", { rotation: 14 }); gsap.set("#${p}-th", { rotation: 0, scale: 1 });`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Kleber-Tube, ein Zettel haengt lose herunter, Daumen-runter-Plakette", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${loopKF(`#${p}-nt`, "{ rotation: [14, 24, 14] }", 0, d, 0.85)}
${loopKF(`#${p}-th`, "{ rotation: [0, -10, 0, 8, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-tb`, "{ y: [0, -8, 0] }", 0, d, 1.3)}
${twinkle(p, 2, 0, d)}`, { kb: false }));
}

// ================= CHEMIE: a rack with test tubes (bubbly glue in the middle one), a dumbbell (= strong), the tube (c02) =================
{
  const p = "chemie";
  const [s, d] = S(p);
  scenes.push(scene(p, "Reagenzglaeser im Staender mit blubberndem Kleber, Hantel als Symbol fuer stark, Tube", s, d, "",
    `${box("chemie-rk", "chemie-stk", 110, 800, 320, 468, RACK("chemie-rk"), "50% 100%")}
${box("chemie-db", "chemie-stk", 500, 820, 430, 172, DUMB(), "50% 50%")}
${box("chemie-pl", "chemie-stk", 440, 1006, 60, 90, POWL())}
${box("chemie-tb", "chemie-stk", 500, 1150, 460, 192, TUBEG(), "50% 100%")}`,
    `${pop("#chemie-rk", 0, 0.85, 0.3, 0, 30)}
${pop("#chemie-tb", 0.05, 0.8, 0.3, 0, 30)}
${pop("#chemie-db", 0.1, 0.7, 0.3, -8)}
      gsap.set("#chemie-pl", { scaleX: -1 });
      tl.fromTo("#chemie-pl", { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.5);
${loopKF("#chemie-db", "{ y: [0, -40, 0], rotation: [0, -4, 0] }", 0.45, f2(d - 0.55), 0.6)}
${loopKF("#chemie-pl", "{ opacity: [1, 0.3, 1] }", 0.65, f2(d - 0.75), 0.6)}
${[0, 1, 2, 3, 4].map((i) => loopKF(`#chemie-rk-b${i}`, "{ y: [0, -40], opacity: [1, 0] }", f2(0.1 + i * 0.07), f2(d - 0.3 - i * 0.07), 0.55)).join("\n")}
${loopKF("#chemie-tb", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.9)}`));
}

// ================= SCHWACH: a note slides slowly down the cork board; a magnifier shows tiny glue spheres (c03) =================
{
  const p = "schwach";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zettel rutscht langsam an der Pinnwand herunter, Lupe zeigt Kleber-Kuegelchen", s, d, "",
    `${box("schwach-nt", "schwach-stk", 130, 740, 330, 330, NOTESQ(NOTE, NOTED, LINES), "50% 0%")}
${box("schwach-ml", "schwach-stk", 170, 1110, 250, 60, SV(250, 60, outl("M20 10 V50 M125 10 V50 M230 10 V50", "#C9CFE6", 7, 8)))}
${box("schwach-mg", "schwach-stk", 530, 790, 430, 430, MAGN("schwach-mg"))}`,
    `${pop("#schwach-nt", 0, 0.85, 0.25)}
${pop("#schwach-mg", 0.06, 0.8, 0.3, 8, 30)}
      // the note slips down slowly and tilts (the glue holds only weakly)
      tl.to("#schwach-nt", { y: 250, rotation: -7, duration: ${f2(d - 0.6)}, ease: "power1.in" }, 0.3);
      tl.fromTo("#schwach-ml", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.5);
      tl.to("#schwach-ml", { y: 250, duration: ${f2(d - 0.8)}, ease: "power1.in" }, 0.5);
      gsap.set("#schwach-mg-sp", { svgOrigin: "120 120" });
${loopKF("#schwach-mg-sp", "{ x: [0, 6, 0, -6, 0], y: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#schwach-mg", "{ rotation: [0, -4, 0] }", 0.4, f2(d - 0.5), 1.0)}`));
}

// ================= ABZIEH: a silhouette hand peels a note off and sticks it back on, twice (c04) =================
{
  const p = "abzieh";
  const [s, d] = S(p);
  // the note's top edge stays; when it lifts (scaleY 0.5) its bottom edge rises by half the height and the pinching hand goes with it
  const NH = 400, up = NH * 0.5;
  scenes.push(scene(p, "Silhouetten-Hand zieht einen Zettel ab und klebt ihn wieder an", s, d, "",
    `${box("abzieh-pn", "abzieh-stk", 420, 742, 50, 60, PIN(BLUE))}
${box("abzieh-nt", "abzieh-stk", 245, 760, NH, NH, NOTESQ(NOTE, NOTED, LINES), "50% 0%")}
${box("abzieh-hd", "abzieh-stk", 390, 1118, 240, 260, HANDP(), "23% 16%")}
${SPARKS(p, [[170, 1120], [900, 860]], 50)}`,
    `${pop("#abzieh-nt", 0, 0.88, 0.25)}
      tl.fromTo("#abzieh-hd", { opacity: 0, x: 120, y: 80 }, { opacity: 1, x: 0, y: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#abzieh-pn", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 0.0);
${[0.35, 1.25].map((t0) => `      tl.to("#abzieh-nt", { scaleY: 0.5, rotation: -4, duration: 0.3, ease: "power2.out" }, ${t0});
      tl.to("#abzieh-hd", { y: ${-up}, x: -16, duration: 0.3, ease: "power2.out" }, ${t0});
      tl.to("#abzieh-nt", { scaleY: 1, rotation: 0, duration: 0.25, ease: "power2.in" }, ${f2(t0 + 0.45)});
      tl.to("#abzieh-hd", { y: 0, x: 0, duration: 0.25, ease: "power2.in" }, ${f2(t0 + 0.45)});
      tl.to("#abzieh-nt", { keyframes: { scaleX: [1, 1.04, 1] }, duration: 0.15, ease: "none" }, ${f2(t0 + 0.7)});`).join("\n")}
      tl.fromTo(["#abzieh-s0", "#abzieh-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.7);
${twinkle(p, 2, 0.7, f2(d - 0.8))}`));
}

// ================= WOFUER: the tube in the middle, notes with a drawn "?" pop up around it (c05) =================
{
  const p = "wofuer";
  const [s, d] = S(p);
  const Q = [[140, 760, 200, -10], [770, 720, 190, 8], [120, 1180, 170, 6], [770, 1180, 180, -8]];
  scenes.push(scene(p, "Tube in der Mitte, Zettel mit Fragezeichen ploppen auf", s, d, "",
    `${box("wofuer-tb", "wofuer-stk", 230, 960, 620, 258, TUBEG())}
${Q.map(([l, t, w], i) => box(`wofuer-q${i}`, "wofuer-stk", l, t, w, w, NOTESQ(i % 2 ? NOTEL : NOTE, NOTED, QMK), "50% 0%")).join("\n")}`,
    `${pop("#wofuer-tb", 0, 0.85, 0.3, -6, 30)}
${Q.map(([, , , r], i) => popWhole(`#wofuer-q${i}`, f2(0.25 + i * 0.13), r * 2, r)).join("\n")}
${loopKF("#wofuer-tb", "{ rotation: [0, -3, 0, 3, 0], y: [0, -10, 0, -10, 0] }", 0.35, f2(d - 0.45), 1.0)}
${Q.map(([, , , r], i) => loopKF(`#wofuer-q${i}`, `{ rotation: [${r}, ${-r}, ${r}] }`, f2(0.6 + i * 0.13), f2(d - 0.7 - i * 0.13), 0.7 + i * 0.08)).join("\n")}`));
}

// ================= JAHRE: a desk calendar flips from 1968 to 1974; the tube gathers dust on a shelf with a cobweb (c06) =================
{
  const p = "jahre";
  const [s, d] = S(p);
  const YRS = [1968, 1969, 1970, 1971, 1972, 1973, 1974];
  const band = `<div style="position:absolute;left:0;top:0;width:100%;height:44px;background:${RED};border-bottom:6px solid ${K};border-radius:11px 11px 0 0;"></div>`;
  // the sheets lie on top of each other (1968 on top); each flies up and fades in 4 frames, the next one is already below
  scenes.push(scene(p, "Kalender blaettert von 1968 bis 1974, Tube verstaubt im Regal mit Spinnennetz", s, d, "",
    `${box("jahre-cb", "jahre-stk", 110, 760, 360, 424, CAL())}
${YRS.slice().reverse().map((y) => plate(`jahre-y${y}`, 140, 838, 300, 320, String(y), 96, `background:${PAPER};`, K, band)).join("\n")}
${box("jahre-sh", "jahre-stk", 520, 1010, 440, 300, SHELF("jahre-sh"))}`,
    `${pop("#jahre-cb", 0, 0.88, 0.25)}
${pop("#jahre-sh", 0.05, 0.85, 0.3, 0, 30)}
      tl.fromTo("#jahre-y1968", { scale: 0.88 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
      gsap.set([${YRS.slice(1).map((y) => `"#jahre-y${y}"`).join(", ")}], { opacity: 0 });
${YRS.slice(0, -1).map((y, i) => `      tl.to("#jahre-y${y}", { y: -100, x: -24, rotation: -12, opacity: 0, duration: 0.1, ease: "power2.in" }, ${f2(0.3 + i * 0.19)});
      tl.fromTo("#jahre-y${YRS[i + 1]}", { opacity: 1, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.08, ease: "power2.out", immediateRender: false }, ${f2(0.4 + i * 0.19)});`).join("\n")}
${[0, 1, 2].map((i) => loopKF(`#jahre-sh-m${i}`, "{ y: [0, -18, 0], x: [0, 8, 0], opacity: [0.9, 0.3, 0.9] }", f2(0.2 + i * 0.1), f2(d - 0.4 - i * 0.1), 0.9)).join("\n")}
      tl.to("#jahre-y1974", { keyframes: { scale: [1, 1.06, 1] }, duration: 0.3, ease: "none" }, ${f2(0.3 + 6 * 0.19)});
      // the calendar (board + the 1974 sheet) leaves as a whole with the cut: opacity + scale over 6 frames, gone at the cut
      tl.to(["#jahre-cb", "#jahre-y1974"], { opacity: 0, scale: 0.85, duration: 0.2, ease: "power1.in" }, ${f2(d - 0.2)});`));
}

// ================= CHOR: a music stand with a sheet; singing note glyphs bob and open their mouths (c07, date 1974). No people =================
{
  const p = "chor";
  const [s, d] = S(p);
  const N = [[560, 790, 150, YEL], [770, 880, 130, "#fff"], [600, 1080, 140, PINK]];
  scenes.push(scene(p, "Notenstaender mit Notenblatt, singende Noten schweben", s, d, "",
    `${box("chor-st", "chor-stk", 140, 760, 360, 672, STAND(), "50% 100%")}
${N.map(([l, t, w, col], i) => box(`chor-n${i}`, "chor-stk", l, t, w, f2(w * 4 / 3), NOTEG(`chor-n${i}`, col), "50% 80%")).join("\n")}`,
    `${pop("#chor-st", 0, 0.88, 0.3, 0, 30)}
${N.map((_, i) => popWhole(`#chor-n${i}`, f2(0.2 + i * 0.15), i % 2 ? 15 : -15, 0)).join("\n")}
${N.map((_, i) => loopKF(`#chor-n${i}`, `{ y: [0, -26, 0], rotation: [0, ${i % 2 ? 8 : -8}, 0] }`, f2(0.45 + i * 0.15), f2(d - 0.55 - i * 0.15), 0.7)).join("\n")}
${N.map((_, i) => `      gsap.set("#chor-n${i}-m", { svgOrigin: "48 134" });\n${loopKF(`#chor-n${i}-m`, "{ scaleY: [1, 1.9, 1], scaleX: [1, 1.2, 1] }", f2(0.45 + i * 0.15), f2(d - 0.55 - i * 0.15), 0.35)}`).join("\n")}
${loopKF("#chor-st", "{ rotation: [0, -1, 0, 1, 0] }", 0.35, f2(d - 0.45), 1.2)}`));
}

// ================= BUCH: the closed hymn book shakes, white paper strips slip out at its bottom and fall out of the picture (c08) =================
{
  const p = "buch";
  const [s, d] = S(p);
  const ST = [[300, 1020, -6], [380, 1030, 8], [460, 1010, -10], [530, 1030, 5]];
  scenes.push(scene(p, "Gesangbuch wackelt, Papierstreifen fallen unten heraus und aus dem Bild", s, d, "",
    `${ST.map(([l, t], i) => box(`buch-s${i}`, "buch-stk", l, t, 48, 204, STRIP(), "50% 50%")).join("\n")}
${box("buch-bk", "buch-stk", 230, 690, 400, 505, BOOKC(), "50% 100%")}`,
    `${pop("#buch-bk", 0, 0.88, 0.3, 0, 30)}
${loopKF("#buch-bk", "{ rotation: [0, -3, 0, 3, 0] }", 0.25, f2(d - 0.35), 0.45)}
${ST.map(([, , r], i) => `      tl.fromTo("#buch-s${i}", { y: 0, rotation: 0 }, { y: 1000, rotation: ${r * 6}, x: ${i % 2 ? 30 : -30}, duration: 0.9, ease: "power2.in", immediateRender: true }, ${f2(0.35 + i * 0.28)});`).join("\n")}`));
}

// ================= BLEIBEN: the open hymn book; three yellow sticky strips slide into the top edge and stay; a check badge (c09) =================
{
  const p = "bleiben";
  const [s, d] = S(p);
  scenes.push(scene(p, "Offenes Gesangbuch, gelbe Klebestreifen bleiben am Seitenrand, Haken", s, d, "",
    `${box("bleiben-bo", "bleiben-stk", 130, 800, 760, 481, BOOKO("bleiben-bo"))}
${box("bleiben-ck", "bleiben-stk", 780, 1130, 180, 180, CHECKB())}`,
    `${pop("#bleiben-bo", 0, 0.88, 0.3, 0, 30)}
${[0, 1, 2].map((i) => `      tl.fromTo("#bleiben-bo-y${i}", { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power3.in", immediateRender: true }, ${f2(0.2 + i * 0.22)});
      gsap.set("#bleiben-bo-y${i}", { transformOrigin: "50% 100%" });
      tl.to("#bleiben-bo-y${i}", { keyframes: { scaleY: [1, 0.9, 1.04, 1] }, duration: 0.25, ease: "none" }, ${f2(0.45 + i * 0.22)});`).join("\n")}
${popWhole("#bleiben-ck", 1.0, -20, 0)}
${loopKF("#bleiben-ck", "{ scale: [1, 1.08, 1] }", 1.3, f2(d - 1.4), 0.6)}
${loopKF("#bleiben-bo", "{ rotation: [0, -1, 0, 1, 0] }", 0.4, f2(d - 0.5), 1.1)}`));
}

// ================= MAU: a chalkboard on an easel: a thumb sideways, a thumb down, a flat wavy line (c10) =================
{
  const p = "mau";
  const [s, d] = S(p);
  scenes.push(scene(p, "Tafel mit Daumen seitwaerts und Daumen runter, flache Linie", s, d, "",
    `${box("mau-bd", "mau-stk", 170, 730, 640, 549, BOARD("mau-bd"), "50% 100%")}`,
    `${pop("#mau-bd", 0, 0.88, 0.3, 0, 30)}
      gsap.set("#mau-bd-t0", { svgOrigin: "160 126" }); gsap.set("#mau-bd-t1", { svgOrigin: "400 126" });
      tl.fromTo("#mau-bd-t0", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
      tl.fromTo("#mau-bd-t1", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.4);
      tl.fromTo("#mau-bd-ln", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, 0.6);
${loopKF("#mau-bd-t0", "{ rotation: [0, -12, 0, 12, 0] }", 0.5, f2(d - 0.6), 0.7)}
${loopKF("#mau-bd-t1", "{ y: [0, 10, 0] }", 0.7, f2(d - 0.8), 0.5)}`));
}

// ================= STADT: a city skyline; a hand from the left hands out sample parcels (no parachutes): each pops onto the palm,
// the hand tosses it, it falls in an arc onto a roof and stays there (c11, date 1978) =================
// a palm-up giving hand (viewBox 260 x 170): blue sleeve, flat hand (no person); the palm top is at ~ 150 86
const HANDG = () => SV(260, 170, `<path d="${rr(4, 78, 96, 74, 16)}" fill="#7CA6E0" stroke="${K}" stroke-width="7"/>
  <path d="M90 92 Q160 74 232 94 Q252 104 236 118 Q176 136 92 142 Z" fill="${SKIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M160 112 H222 M150 126 H210" stroke="#C98E62" stroke-width="5" stroke-linecap="round"/>${outl("M112 96 Q118 64 142 58", SKIN, 22, 10)}`);
// a sample parcel (viewBox 90 x 76): cardboard box, tape, a yellow note sticker (no brand)
const BOXP = () => SV(90, 76, `<path d="${rr(6, 10, 78, 60, 7)}" fill="#C98A4E" stroke="${K}" stroke-width="6"/><path d="M6 24 H84" stroke="#8E5A2C" stroke-width="5"/><path d="M45 10 V70" stroke="#E7C08A" stroke-width="8"/><path d="${rr(54, 34, 22, 20, 2)}" fill="${NOTE}" stroke="${K}" stroke-width="3"/>`);
{
  const p = "stadt";
  const [s, d] = S(p);
  const HL = 130, HT = 790, PX = HL + 150, PY = HT + 86;            // palm top centre on screen
  // roof targets (box centre x, roof y) on the skyline (svg 840 x 420 drawn at 820 x 410 from x 110, y 1000)
  const R = [[271, 1082], [489, 1043], [600, 1150], [847, 1189]];
  const BW = 90, BH = 76, T0 = [0.25, 0.75, 1.25, 1.75];
  scenes.push(scene(p, "Stadt-Silhouette, eine Hand verteilt Probe-Paeckchen, sie fallen auf die Daecher", s, d, "",
    `${box("stadt-ct", "stadt-stk", 110, 1000, 820, 410, CITYS(), "50% 100%")}
${R.map(([x, y], i) => box(`stadt-p${i}`, "stadt-stk", f1(x - BW / 2), y - BH, BW, BH, BOXP(), "50% 100%")).join("\n")}
${box("stadt-hd", "stadt-stk", HL, HT, 260, 170, HANDG(), "8% 70%")}`,
    `${pop("#stadt-ct", 0, 0.9, 0.3)}
      tl.fromTo("#stadt-hd", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0);
${R.map(([x, y], i) => { const dx = f1(PX - x), dy = f1(PY - y), t0 = T0[i];
  return `      // parcel ${i}: on the palm at ${t0}, tossed at ${f2(t0 + 0.2)}, lands on the roof at ${f2(t0 + 0.75)}
      gsap.set("#stadt-p${i}", { opacity: 0 });
      tl.set("#stadt-p${i}", { x: ${dx}, y: ${dy}, rotation: 0 }, ${t0});
      tl.fromTo("#stadt-p${i}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${t0});
      tl.fromTo("#stadt-hd", { rotation: 0 }, { rotation: -10, duration: 0.1, ease: "power2.out", immediateRender: false }, ${f2(t0 + 0.2)});
      tl.fromTo("#stadt-hd", { rotation: -10 }, { rotation: 0, duration: 0.15, ease: "power2.in", immediateRender: false }, ${f2(t0 + 0.3)});
      tl.fromTo("#stadt-p${i}", { x: ${dx} }, { x: 0, duration: 0.55, ease: "none", immediateRender: false }, ${f2(t0 + 0.2)});
      tl.fromTo("#stadt-p${i}", { y: ${dy} }, { y: ${f1(765 + BH - y)}, duration: 0.2, ease: "power1.out", immediateRender: false }, ${f2(t0 + 0.2)});
      tl.fromTo("#stadt-p${i}", { y: ${f1(765 + BH - y)} }, { y: 0, duration: 0.35, ease: "power2.in", immediateRender: false }, ${f2(t0 + 0.4)});
      tl.fromTo("#stadt-p${i}", { rotation: 0 }, { rotation: ${i % 2 ? 25 : -25}, duration: 0.5, ease: "none", immediateRender: false }, ${f2(t0 + 0.2)});
      tl.fromTo("#stadt-p${i}", { rotation: ${i % 2 ? 25 : -25} }, { rotation: 0, duration: 0.08, ease: "power2.out", immediateRender: false }, ${f2(t0 + 0.75)});
      tl.fromTo("#stadt-p${i}", { scaleY: 0.82, scaleX: 1.1 }, { scaleY: 1, scaleX: 1, duration: 0.15, ease: "power2.out", immediateRender: false }, ${f2(t0 + 0.75)});`; }).join("\n")}
      tl.to("#stadt-hd", { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(d - 0.45)});`));
}

// ================= PROZENT: a bar fills to 90 %; ten tester notes: nine turn yellow with a check, one stays grey; plate "90 %" (c12) =================
{
  const p = "prozent";
  const [s, d] = S(p);
  const tok = (i) => { const col = i % 5, row = Math.floor(i / 5); return [150 + col * 160, 1050 + row * 170]; };
  scenes.push(scene(p, "Balken fuellt sich auf 90 Prozent, neun von zehn Zetteln mit Haken", s, d, "",
    `${box("prozent-br", "prozent-stk", 120, 850, 840, 170, BARP("prozent-br"))}
${Array.from({ length: 10 }, (_, i) => { const [l, t] = tok(i); return box(`prozent-g${i}`, "prozent-stk", l, t, 130, 130, NOTESQ("#C9CFE6", "#9AA3BE", DASH)) + "\n" +
      box(`prozent-y${i}`, "prozent-stk", l, t, 130, 130, NOTESQ(NOTE, NOTED, CHECKM)); }).join("\n")}
${plate("prozent-pc", 690, 700, 270, 130, "90&#8239;%", 96, `background:#fff;`, K)}`,
    `${pop("#prozent-br", 0, 0.9, 0.25)}
      gsap.set("#prozent-br-fl", { svgOrigin: "22 85", scaleX: 0 });
      tl.to("#prozent-br-fl", { scaleX: 0.9, duration: 1.0, ease: "power1.inOut" }, 0.25);
${Array.from({ length: 10 }, (_, i) => `      tl.fromTo("#prozent-g${i}", { scale: 0.7 }, { scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(i * 0.02)});
      gsap.set("#prozent-y${i}", { opacity: 0 });`).join("\n")}
${Array.from({ length: 9 }, (_, i) => `      tl.fromTo("#prozent-y${i}", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${f2(0.3 + i * 0.105)});
      tl.set("#prozent-g${i}", { opacity: 0 }, ${f2(0.45 + i * 0.105)});`).join("\n")}
${popWhole("#prozent-pc", 0.95, 8, 0)}
${loopKF("#prozent-pc", "{ scale: [1, 1.05, 1] }", 1.3, f2(d - 1.7), 0.6)}
${plateOut("#prozent-pc", d)}`));
}

// ================= LADEN: a shop shelf with a striped awning; yellow note-pad blocks appear on the boards one after another (c13, 1980) =================
{
  const p = "laden";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ladenregal mit Markise, gelbe Zettelbloecke fuellen die Boeden (ohne Marke)", s, d, "",
    `${box("laden-sh", "laden-stk", 160, 776, 760, 597, SHOP("laden-sh"), "50% 100%")}
${SPARKS(p, [[130, 800], [130, 1440]], 50)}`,
    `${pop("#laden-sh", 0, 0.9, 0.3, 0, 30)}
${Array.from({ length: 10 }, (_, i) => `      gsap.set("#laden-sh-k${i}", { svgOrigin: "${84 + (i % 5) * 136 + 65} ${i < 5 ? 330 : 590}" });
      ${i < 9 ? `tl.fromTo("#laden-sh-k${i}", { opacity: 0, scale: 0.4, y: -40 }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.25 + i * 0.15)});` : ""}`).join("\n")}
      // the last block slides in from the right late (2.1 s) and nudges its neighbour; meanwhile a slow zoom keeps the shelf moving
      tl.fromTo("#laden-sh-k9", { opacity: 0, x: 170 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out", immediateRender: true }, 2.1);
      tl.fromTo("#laden-sh-k8", { x: 0 }, { x: -12, duration: 0.08, ease: "power2.out", immediateRender: false }, 2.42);
      tl.fromTo("#laden-sh-k8", { x: -12 }, { x: 0, duration: 0.18, ease: "power2.inOut", immediateRender: false }, 2.5);
      tl.set("#laden-sh", { transformOrigin: "50% 0%" }, 0.4);
      tl.fromTo("#laden-sh", { scale: 1 }, { scale: 1.03, duration: ${f2(d - 0.5)}, ease: "sine.inOut", immediateRender: false }, 0.4);
      tl.fromTo(["#laden-s0", "#laden-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 1.5);
${twinkle(p, 2, 1.5, f2(d - 1.6))}`));
}

// ================= REST: a ream of yellow leftover paper with a sign "REST"; yellow sheets flutter up (c14, the punchline) =================
{
  const p = "rest";
  const [s, d] = S(p);
  const FL = [[120, 960, -20], [790, 1060, 15], [110, 1250, 10], [820, 900, -8]];
  scenes.push(scene(p, "Papierstapel mit Schild REST, gelbe Blaetter flattern", s, d, "",
    `${box("rest-po", "rest-stk", 500, 990, 30, 140, POST(), "50% 100%")}
${box("rest-sk", "rest-stk", 200, 960, 500, 429, STACK(), "50% 100%")}
${plate("rest-sg", 380, 880, 270, 130, "REST", 96, `background:#fff;`, K)}
${FL.map(([l, t], i) => box(`rest-f${i}`, "rest-stk", l, t, 120, 92, SHEET())).join("\n")}`,
    `${pop("#rest-sk", 0, 0.88, 0.3, 0, 30)}
      tl.fromTo("#rest-po", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 0);
${popWhole("#rest-sg", 0.1, -10, -4)}
      // the punchline hit (0.3): a jolt, the sheets flutter up out of the stack
      tl.to("#rest-out", { keyframes: { x: [0, -14, 12, -8, 5, 0], rotation: [0, -0.8, 0.6, -0.4, 0.2, 0] }, duration: 0.4, ease: "none" }, 0.3);
${FL.map(([, , r], i) => `      tl.fromTo("#rest-f${i}", { opacity: 0, scale: 0.4, y: 120, rotation: 0 }, { opacity: 1, scale: 1, y: 0, rotation: ${r}, duration: 0.35, ease: "power3.out", immediateRender: true }, ${f2(0.35 + i * 0.1)});
${loopKF(`#rest-f${i}`, `{ y: [0, -24, 0], rotation: [${r}, ${-r}, ${r}] }`, f2(0.75 + i * 0.1), f2(d - 1.25 - i * 0.1), 0.8)}
      tl.to("#rest-f${i}", { opacity: 0, scale: 0.6, duration: 0.15, ease: "power2.in" }, ${f2(d - 0.45)});`).join("\n")}
${loopKF("#rest-sg", "{ rotation: [-4, 3, -4] }", 0.45, f2(d - 0.95), 0.8)}
${plateOut("#rest-sg", d)}`));
}

// ================= FARBE + loop: a note-shaped comment bubble with typing dots, coloured notes pinned around; then the hook picture again
// (c15 + c16) =================
{
  const p = "farbe";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "farbeh";
  const hookIds = [`#${hp}-tb`, `#${hp}-nt`, `#${hp}-th`, `#${hp}-s0`, `#${hp}-s1`];
  const CN = [[110, 760, 190, PINK, PINKD, -8], [800, 740, 170, BLUE, BLUED, 7], [110, 1160, 180, MINT, MINTD, 6], [800, 1180, 160, ORNG, "#E08A2E", -6]];
  scenes.push(scene(p, "Zettel-Kommentarblase mit Tipp-Punkten, bunte Zettel angepinnt; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp).replace(new RegExp(`${hp}-stk`, "g"), `${p}-stk`)}
${CN.map(([l, t, w, c, cd], i) => box(`farbe-n${i}`, "farbe-stk", l, t, w, w, NOTESQ(c, cd, LINES), "50% 6%") + "\n" + box(`farbe-p${i}`, "farbe-stk", l + w / 2 - 22, t - 22, 44, 53, PIN(i % 2 ? RED : "#3FA0FF"))).join("\n")}
${box("farbe-cb", "farbe-stk", 330, 720, 440, 385, NOTEB("farbe-cb"), "15% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1", { scale: 1, rotation: 0 });
      // visible from the cut frame on (scale pop, no fade-in), so the cut shows no empty picture
${pop("#farbe-cb", 0, 0.8, 0.3, -8)}
${CN.map(([, , , , , r], i) => `      gsap.set("#farbe-n${i}", { rotation: ${r} });
      tl.fromTo("#farbe-n${i}", { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, ${f2(i * 0.05)});
      tl.fromTo("#farbe-p${i}", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.15, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.12)});
${loopKF(`#farbe-n${i}`, `{ rotation: [${r}, ${-r}, ${r}] }`, f2(0.45 + i * 0.12), f2(LOOP - 0.85 - i * 0.12), 0.9)}`).join("\n")}
${[0, 1, 2].map((i) => loopKF(`#farbe-cb-dt${i}`, "{ y: [0, -16, 0, 0] }", f2(0.3 + i * 0.12), f2(LOOP - 0.5 - i * 0.12), 0.6)).join("\n")}
${loopKF("#farbe-cb", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(LOOP - 0.4), 1.0)}
      // the coloured notes leave a bit before the loop (opacity + scale over 6 frames), bubble and pins with them
      tl.to([${CN.map((_, i) => `"#farbe-n${i}", "#farbe-p${i}"`).join(", ")}], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.45)});
      // loop (${LOOP}): one-frame switch: the bubble is gone, the hook picture in its frame-0 state
      tl.set("#farbe-cb", { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
