
// ================= own drawings (Folge 46, Einstein's fridge) =================
// a union of circles with ONE outline (outline circles under a clipped fill), a darker underside and light highlights
const puffs = (id, cs, col, cd, cl, ow = 12) => {
  const x0 = Math.min(...cs.map(([x, , r]) => x - r)), x1 = Math.max(...cs.map(([x, , r]) => x + r));
  const y0 = Math.min(...cs.map(([, y, r]) => y - r)), y1 = Math.max(...cs.map(([, y, r]) => y + r));
  const w = x1 - x0, h = y1 - y0;
  return `<defs><clipPath id="${id}-pc">${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}"/>`).join("")}</clipPath></defs>
  ${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="${ow}"/>`).join("")}
  <g clip-path="url(#${id}-pc)"><path d="M${f1(x0 - 10)} ${f1(y0 - 10)} H${f1(x1 + 10)} V${f1(y1 + 10)} H${f1(x0 - 10)} Z" fill="${col}"/>
  <path d="${ell(x0 + w * 0.55, y1 + h * 0.08, w * 0.6, h * 0.36)}" fill="${cd}" opacity=".7"/>
  ${cl ? cs.map(([x, y, r]) => `<path d="${circ(x - r * 0.3, y - r * 0.34, r * 0.34)}" fill="${cl}" opacity=".75"/>`).join("") : ""}</g>`;
};
// the warning triangle (hazard sign): yellow, thick dark border, a "!" drawn as shapes (no text); viewBox 200 x 180
const WARNTRI = (stand = false) => SV(200, stand ? 250 : 180, `${stand ? `<path d="M100 160 L62 244 M100 160 L138 244" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M100 160 L62 244 M100 160 L138 244" stroke="${IRONL}" stroke-width="7" stroke-linecap="round"/>` : ""}
  <path d="M100 14 Q110 14 116 24 L190 152 Q196 166 180 168 H20 Q4 166 10 152 L84 24 Q90 14 100 14 Z" fill="${YEL}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M100 38 L172 156 H28 Z" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round" opacity=".35"/>
  <path d="${rr(89, 62, 22, 60, 11)}" fill="${K}"/><path d="${circ(100, 140, 12)}" fill="${K}"/>`);

// ---------- Einstein: ONLY a silhouette (bust, profile facing right), wild hair as one puffy outline with light strands; viewBox 300 x 440.
// o.arm: "none", "point" (arm up and forward, a finger), "chin" (hand at the chin, thinking), "shake" (arm forward). o.flip: faces left.
// Groups <p>-ar arm, <p>-hd head and hair (nod) ----------
const EINB = (p, o = {}) => { const arm = o.arm || "none";
  const hair = puffs(`${p}-h`, [[150, 190, 76], [112, 118, 46], [160, 98, 48], [206, 116, 38], [74, 160, 44], [62, 212, 36], [84, 252, 30], [120, 78, 30], [196, 80, 26], [236, 140, 24], [40, 180, 26]], SIL, SILD, null, 12);
  const ARM = { none: "",
    point: `${outl("M196 326 Q250 280 270 214", SILL, 40, 10)}<path d="M258 222 Q262 168 280 172 Q292 178 282 222 Z" fill="${SILL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(272, 218, 24)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>`,
    chin: `${outl("M176 430 Q236 370 222 280", SILL, 40, 10)}<path d="${circ(222, 272, 25)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>`,
    shake: `${outl("M190 330 Q250 320 292 330", SILL, 40, 10)}<path d="${circ(296, 330, 24)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>` }[arm];
  const inner_ = `<path d="M22 440 Q20 330 96 300 Q150 284 204 300 Q280 330 278 440 Z" fill="${SILD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M112 300 L150 372 L188 300" fill="none" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/><path d="M150 372 V440" stroke="${SILL}" stroke-width="5"/>
  <path d="${rr(128, 250, 46, 60, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd">${hair}<path d="M224 186 Q250 204 230 218 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M226 226 Q244 232 238 244 Q226 242 218 236 Z" fill="${SIL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${["M86 130 Q110 96 146 92", "M60 196 Q56 160 82 138", "M170 80 Q198 74 218 98", "M74 246 Q60 228 66 208"].map((d) => `<path d="${d}" fill="none" stroke="${SILL}" stroke-width="7" stroke-linecap="round"/>`).join("")}</g>
  <g id="${p}-ar">${ARM}</g>`;
  return SV(300, 440, o.flip ? `<g transform="translate(300 0) scale(-1 1)">${inner_}</g>` : inner_); };
const EINPIV = { point: "196 326", chin: "176 430", shake: "190 330" };
// ---------- Szilárd: ONLY a silhouette (bust, profile facing left), neat hair with a side parting, round glasses; viewBox 300 x 440 ----------
const SZIB = (p) => SV(300, 440, `<g transform="translate(300 0) scale(-1 1)"><path d="M26 440 Q24 334 98 304 Q150 290 202 304 Q276 334 274 440 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M114 304 L150 366 L186 304" fill="none" stroke="${IRONL}" stroke-width="7" stroke-linejoin="round"/><path d="M142 330 L150 366 L158 330 Z" fill="${RED}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${rr(126, 254, 48, 60, 14)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="${circ(150, 196, 74)}" fill="${IRON}" stroke="${K}" stroke-width="8"/><path d="M220 190 Q244 208 224 222 Z" fill="${IRON}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M76 190 Q70 118 140 112 Q206 108 224 160 Q180 136 150 150 Q110 124 86 200 Z" fill="${IROND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M150 150 Q130 134 104 150" fill="none" stroke="${IRONL}" stroke-width="5" stroke-linecap="round"/>
  <path d="M150 188 H176" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="${circ(196, 188, 22)}" fill="#DDEBFF" stroke="${K}" stroke-width="7"/><path d="M186 180 Q192 174 200 176" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M218 188 L226 192" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="${ell(112, 200, 12, 18)}" fill="${IROND}" stroke="${K}" stroke-width="5"/></g></g>`);

// ---------- the old fridge (around 1930): a cabinet on legs with a round cooling drum on top; viewBox 380 x 480.
// o.board: a chalkboard panel with "E=mc²" on the door; o.ajar: the door stands a little open (dark gap at the right edge) ----------
const FRIDGE1 = (p, o = {}) => SV(380, 480, `<defs><clipPath id="${p}-fc"><path d="${rr(30, 120, 320, 330, 30)}"/></clipPath></defs>
  <path d="${rr(70, 430, 30, 46, 8)}" fill="${IRON}" stroke="${K}" stroke-width="6"/><path d="${rr(280, 430, 30, 46, 8)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(96, 98, 188, 30, 8)}" fill="${CHROMED}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(118, 18, 144, 90, 36)}" fill="${CHROME}" stroke="${K}" stroke-width="8"/>${[40, 58, 76, 94].map((y) => `<path d="M128 ${y} H252" stroke="${CHROMED}" stroke-width="5"/>`).join("")}<path d="M136 30 Q160 24 180 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(30, 120, 320, 330, 30)}" fill="${FRIDGE}"/>
  <g clip-path="url(#${p}-fc)"><path d="M300 110 H360 V460 H300 Z" fill="${FRIDGED}" opacity=".7"/><path d="M40 400 H350 V460 H40 Z" fill="${FRIDGED}" opacity=".5"/></g>
  <path d="${rr(30, 120, 320, 330, 30)}" fill="none" stroke="${K}" stroke-width="8"/>
  <path d="${rr(48, 138, 284, 290, 20)}" fill="none" stroke="${FRIDGED}" stroke-width="6"/>
  ${o.ajar ? `<path d="M326 146 L350 140 V434 L326 426 Z" fill="#1A2A1E" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : ""}
  <path d="${rr(296, 230, 22, 92, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="6"/><path d="M302 240 V300" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="M62 150 Q64 142 76 140 H140" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  ${o.board ? `<rect x="58" y="168" width="232" height="124" rx="12" fill="${BOARD}" stroke="${K}" stroke-width="6"/><path d="M70 278 Q120 272 160 280" fill="none" stroke="${CHALK}" stroke-width="3" opacity=".35"/>
  <text id="${p}-emc" x="174" y="257" text-anchor="middle" font-family="Lilita One" font-size="76" fill="${CHALK}" letter-spacing="1">E=mc²</text>` : ""}`);

// ---------- the Berlin study: blackboard with unreadable chalk formulas (squiggles, fraction bars, an integral) and "E=mc²"; viewBox 540 x 400.
// Chalk strokes <p>-q0..n are drawn in (pathLength 1, dash offset) ----------
const SQUIG = ["M60 86 Q70 60 84 86 T108 86", "M124 70 L150 100 M150 70 L124 100", "M170 86 H230", "M182 64 Q196 50 206 66 Q214 80 228 62", "M186 108 Q200 96 212 110",
  "M60 150 Q56 120 70 116 M70 116 Q62 150 66 184 Q70 200 60 196", "M90 150 Q110 136 124 152 Q134 166 150 150", "M166 152 H200 M183 136 V168", "M220 150 Q236 132 252 150 Q262 162 280 146",
  "M300 70 Q320 56 336 74 Q348 90 372 70", "M392 64 V104 M380 84 H404", "M424 86 Q440 70 456 90 T488 84", "M310 150 H460", "M322 128 Q340 114 352 132", "M390 128 L410 104 L428 132", "M330 176 Q350 166 366 178 Q380 188 400 174"];
const BLACKB = (p) => SV(540, 400, `<path d="${rr(8, 8, 524, 384, 18)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(30, 30, 480, 324, 8)}" fill="${BOARD}" stroke="${K}" stroke-width="6"/>
  <path d="M40 60 Q200 40 360 64" fill="none" stroke="#fff" stroke-width="10" opacity=".05"/><path d="M60 320 Q260 300 480 330" fill="none" stroke="#fff" stroke-width="14" opacity=".05"/>
  ${SQUIG.map((d, i) => `<path id="${p}-q${i}" d="${d}" pathLength="1" fill="none" stroke="${CHALK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".85" stroke-dasharray="1 1"/>`).join("")}
  <rect x="40" y="214" width="300" height="130" rx="6" fill="${BOARD}" opacity="0"/>
  <text id="${p}-emc" x="190" y="312" text-anchor="middle" font-family="Lilita One" font-size="92" fill="${CHALK}" letter-spacing="2">E=mc²</text>
  <path d="${rr(20, 352, 500, 20, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(400, 340, 46, 14, 5)}" fill="${CHALK}" stroke="${K}" stroke-width="4"/><path d="${rr(90, 340, 60, 16, 5)}" fill="#8A7A6A" stroke="${K}" stroke-width="4"/>`);
// a desk with books and a green banker's lamp; viewBox 460 x 200
const DESK = (p) => SV(460, 200, `<path d="${rr(40, 100, 30, 96, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(390, 100, 30, 96, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(10, 76, 440, 34, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M24 86 H300" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(40, 40, 110, 22, 4)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${rr(50, 18, 96, 22, 4)}" fill="${BLUEP}" stroke="${K}" stroke-width="5"/><path d="${rr(36, 60, 124, 18, 4)}" fill="${GREEND}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(190, 58, 110, 20, 6)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/><path d="M204 66 H284" stroke="${PAPERD}" stroke-width="3"/>
  <path d="M356 76 V34" stroke="${K}" stroke-width="10"/><path d="M356 76 V34" stroke="${BRASS}" stroke-width="4"/><path d="${ell(356, 76, 30, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/>
  <path d="M312 40 Q356 -6 400 40 Z" fill="${GREEN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path id="${p}-lg" d="M316 42 L290 92 H422 L396 42 Z" fill="${BULB}" opacity=".25"/>`);

// ---------- the newspaper: masthead bars (no name), the headline "Gefährliches Leck!" in a band, columns, a little picture of a fridge with a
// green puff; viewBox 780 x 640 ----------
const NEWSP = (p) => SV(780, 640, `<path d="M14 24 L758 10 L766 628 L20 616 Z" fill="${NEWS}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M40 46 H740 M40 62 H740" stroke="${K}" stroke-width="5"/><path d="${rr(250, 70, 280, 26, 6)}" fill="${NEWSD}"/><path d="M40 106 H740" stroke="${K}" stroke-width="4"/>
  <rect x="48" y="118" width="684" height="120" rx="8" fill="${NEWS}" stroke="${K}" stroke-width="5"/>
  <text id="${p}-hl" x="390" y="206" text-anchor="middle" font-family="Lilita One" font-size="80" fill="${K}" letter-spacing="1.5">Gefährliches Leck!</text>
  <path id="${p}-ul" d="M92 222 H688" stroke="${RED}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>
  <path d="${rr(48, 262, 300, 220, 8)}" fill="#DCD2BA" stroke="${K}" stroke-width="5"/>
  <path d="${rr(118, 316, 110, 150, 14)}" fill="${FRIDGE}" stroke="${K}" stroke-width="5"/><path d="${rr(140, 296, 66, 24, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="4"/><path d="M214 360 V400" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  ${puffs(`${p}-gp`, [[260, 340, 30], [290, 318, 24], [296, 356, 22], [318, 336, 18]], GAS, GASD, GASL, 7)}
  ${Array.from({ length: 9 }, (_, i) => `<path d="M378 ${276 + i * 24} H${i % 3 === 2 ? 640 : 728}" stroke="${NEWSD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  ${Array.from({ length: 4 }, (_, i) => `<path d="M56 ${510 + i * 26} H${i === 3 ? 240 : 340}" stroke="${NEWSD}" stroke-width="10" stroke-linecap="round"/><path d="M380 ${510 + i * 26} H${i === 3 ? 580 : 728}" stroke="${NEWSD}" stroke-width="10" stroke-linecap="round"/>`).join("")}`);
// a silhouette hand gripping the paper edge (mitten with thumb); viewBox 90 x 120
const HANDG = (flip) => SV(90, 120, `<g${flip ? ` transform="translate(90 0) scale(-1 1)"` : ""}><path d="M60 10 Q86 14 84 60 Q84 106 56 112 Q24 116 18 84 L14 40 Q14 12 60 10 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M34 46 Q4 44 6 64 Q10 80 36 76" fill="${SILL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`);

// ---------- the friendly green comic gas cloud (no face, nothing scary); viewBox 360 x 300; groups <p>-g0..3 puff clusters ----------
const GASCL = (p) => SV(360, 300, [[[120, 210, 56], [170, 190, 50], [80, 240, 38], [160, 244, 40]], [[230, 150, 52], [270, 118, 40], [196, 124, 36], [266, 172, 38]],
  [[120, 110, 40], [84, 90, 30], [150, 84, 30]], [[300, 230, 36], [326, 200, 26], [270, 250, 26]]].map((cs, i) => `<g id="${p}-g${i}">${puffs(`${p}-g${i}`, cs, GAS, GASD, GASL, 10)}
  ${cs.slice(0, 2).map(([x, y, r]) => `<path d="M${f1(x - r * 0.4)} ${f1(y + r * 0.2)} Q${f1(x)} ${f1(y - r * 0.2)} ${f1(x + r * 0.4)} ${f1(y + r * 0.15)}" fill="none" stroke="${GASD}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`).join("")}</g>`).join(""));

// ---------- old gas cylinders (olive, rust, grey), each with a warning triangle label (shapes only); viewBox 170 x h ----------
const CYLINDER = (p, h, col, cd, cl) => SV(170, h, `<defs><clipPath id="${p}-cc"><path d="${rr(20, 70, 130, h - 80, 56)}"/></clipPath></defs>
  <path d="${rr(64, 22, 42, 40, 8)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="M50 30 H120" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M50 30 H120" stroke="${BRASSL}" stroke-width="7" stroke-linecap="round"/>
  <path d="${rr(72, 54, 26, 24, 4)}" fill="${BRASSD}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(20, 70, 130, h - 80, 56)}" fill="${col}"/>
  <g clip-path="url(#${p}-cc)"><path d="M112 60 H160 V${h} H112 Z" fill="${cd}" opacity=".7"/><path d="M14 ${h - 70} H160 V${h - 46} H14 Z" fill="${cd}" opacity=".8"/><path d="M40 90 Q44 160 40 ${h - 120}" fill="none" stroke="${cl}" stroke-width="12" stroke-linecap="round" opacity=".8"/></g>
  <path d="${rr(20, 70, 130, h - 80, 56)}" fill="none" stroke="${K}" stroke-width="8"/>
  <g transform="translate(43 ${f1(h * 0.42)}) scale(0.42)">${inner(WARNTRI())}</g>`);

// ---------- the light bulb with a glowing filament; viewBox 200 x 280; group <p>-fi filament, <p>-gw glass glow ----------
const BULBSVG = (p) => SV(200, 280, `<path id="${p}-gw" d="${circ(100, 96, 84)}" fill="${BULB}" opacity=".0"/>
  <path d="M100 14 Q176 14 178 92 Q178 136 140 166 Q128 178 128 196 H72 Q72 178 60 166 Q22 136 22 92 Q24 14 100 14 Z" fill="#FFF8D2" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M52 70 Q60 40 90 32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path id="${p}-fi" d="M80 190 V130 L70 110 L86 100 L100 116 L114 100 L130 110 L120 130 V190" fill="none" stroke="${BULBD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  ${[0, 1, 2].map((i) => `<path d="${rr(70, 196 + i * 22, 60, 22, 8)}" fill="${i % 2 ? STEELD : STEEL}" stroke="${K}" stroke-width="6"/>`).join("")}<path d="M86 262 H114 L106 274 H94 Z" fill="${IRON}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);

// ---------- the drawing of the new fridge on blueprint paper: cabinet, a boiler flask, coiled tubes, pipes; the lines are drawn in
// (pathLength 1); viewBox 720 x 560 ----------
const PLANL = ["M120 80 H380 V500 H120 Z", "M120 250 H380", "M160 120 H340 V220 H160 Z", "M420 470 V170 Q420 120 470 120 H540",
  "M540 120 Q600 120 600 170 V220 Q600 250 570 250 H500 Q470 250 470 280 Q470 310 500 310 H570 Q600 310 600 340 Q600 370 570 370 H500 Q470 370 470 400 Q470 430 500 430 H600",
  "M600 430 V480 H420", "M380 160 H420", "M380 420 H420", "M200 300 Q250 280 300 300 M200 340 Q250 320 300 340 M200 380 Q250 360 300 380"];
const PLAN = (p) => SV(720, 560, `<path d="${rr(12, 12, 696, 536, 14)}" fill="${BLUEP}" stroke="${K}" stroke-width="9"/>
  ${Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 54} 30 V530" stroke="${BLUEPL}" stroke-width="2" opacity=".35"/>`).join("")}${Array.from({ length: 9 }, (_, i) => `<path d="M30 ${50 + i * 56} H690" stroke="${BLUEPL}" stroke-width="2" opacity=".35"/>`).join("")}
  <path d="M26 26 H694 V534 H26 Z" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>
  ${PLANL.map((d, i) => `<path id="${p}-l${i}" d="${d}" pathLength="1" stroke-dasharray="1 1" fill="none" stroke="#fff" stroke-width="${i > 2 && i < 6 ? 12 : 8}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
  <path id="${p}-fl" d="${circ(420, 470, 46)}" fill="${BLUEPD}" stroke="#fff" stroke-width="8"/>
  ${[[414, 486, 9], [432, 462, 7], [406, 458, 6]].map(([x, y, r], i) => `<path id="${p}-b${i}" d="${circ(x, y, r)}" fill="none" stroke="#fff" stroke-width="4"/>`).join("")}`);
const PENCIL = () => SV(70, 300, `<path d="${rr(18, 10, 34, 220, 6)}" fill="${YEL}" stroke="${K}" stroke-width="7"/><path d="M26 10 V230 M44 10 V230" stroke="${BULBD}" stroke-width="4"/>
  <path d="M18 230 L35 290 L52 230 Z" fill="#F4D6A8" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M29 272 L35 290 L41 272 Z" fill="${K}"/><path d="${rr(18, 0, 34, 24, 6)}" fill="${PINK}" stroke="${K}" stroke-width="6"/>`);

// ---------- the motor (cylinder with cooling fins, a wheel that spins) and the red "no" sign; viewBox 560 x 380 ----------
const MOTORSVG = (p) => SV(560, 380, `<path d="${rr(60, 300, 380, 50, 12)}" fill="${IRON}" stroke="${K}" stroke-width="8"/><path d="M110 300 L140 250 H360 L390 300 Z" fill="${IRONL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(80, 90, 340, 190, 60)}" fill="${STEEL}" stroke="${K}" stroke-width="9"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${124 + i * 32} 102 V268" stroke="${STEELD}" stroke-width="9" stroke-linecap="round"/>`).join("")}
  <path d="M100 120 Q160 100 250 104" fill="none" stroke="${STEELL}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(420, 166, 60, 38, 8)}" fill="${STEELD}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-wh"><path d="${circ(486, 185, 56)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="${circ(486, 185, 20)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>${[0, 60, 120].map((a) => `<path d="M${f1(486 + 50 * Math.cos((a * Math.PI) / 180))} ${f1(185 + 50 * Math.sin((a * Math.PI) / 180))} L${f1(486 - 50 * Math.cos((a * Math.PI) / 180))} ${f1(185 - 50 * Math.sin((a * Math.PI) / 180))}" stroke="${K}" stroke-width="7"/>`).join("")}</g>
  <path d="M90 180 Q40 180 40 240 Q40 290 20 300" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M90 180 Q40 180 40 240 Q40 290 20 300" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>`);
const NOSIGN = () => SV(440, 440, `<path d="${circ(220, 220, 180)}" fill="none" stroke="${K}" stroke-width="64"/><path d="${circ(220, 220, 180)}" fill="none" stroke="${RED}" stroke-width="44"/>
  <path d="M93 93 L347 347" stroke="${K}" stroke-width="64" stroke-linecap="round"/><path d="M93 93 L347 347" stroke="${RED}" stroke-width="44" stroke-linecap="round"/><path d="M110 150 Q130 110 170 90" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`);
const BUBBLE1 = (r = 24) => SV(2 * r + 8, 2 * r + 8, `<path d="${circ(r + 4, r + 4, r)}" fill="#BFEAFF" fill-opacity=".55" stroke="${K}" stroke-width="5"/><path d="M${f1(r * 0.55)} ${f1(r * 0.9)} Q${f1(r * 0.7)} ${f1(r * 0.5)} ${f1(r * 1.1)} ${f1(r * 0.45)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

// ---------- the cut-away fridge: thick insulated walls, a cold food shelf, a boiler with bubbles, tubes with flowing liquid, a thermometer;
// viewBox 620 x 640; <p>-fw the flowing liquid (dash offset), <p>-u0..4 bubbles, <p>-tl thermometer level ----------
const XFLOW = "M470 560 V140 Q470 96 514 96 Q556 96 556 140 V220 Q556 250 526 250 Q496 250 496 280 Q496 310 526 310 Q556 310 556 340 Q556 370 526 370 Q496 370 496 400 Q496 430 526 430 Q556 430 556 460 V560 Z";
const XSEC = (p) => SV(620, 640, `<defs><clipPath id="${p}-xc"><path d="${rr(74, 74, 472, 492, 18)}"/></clipPath><clipPath id="${p}-bc"><path d="${rr(416, 380, 52, 160, 20)}"/></clipPath></defs>
  <path d="${rr(40, 40, 540, 560, 36)}" fill="${FRIDGE}" stroke="${K}" stroke-width="9"/>
  <path d="${rr(58, 58, 504, 524, 26)}" fill="#F6D98A" stroke="${K}" stroke-width="5"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${58 + i * 28} 58 l-24 24" stroke="${BULBD}" stroke-width="4" opacity=".6"/>`).join("")}
  <path d="${rr(74, 74, 472, 492, 18)}" fill="#DDEFFA" stroke="${K}" stroke-width="6"/>
  <g clip-path="url(#${p}-xc)"><path d="M74 74 H392 V566 H74 Z" fill="#C4E4FA"/>
  <path d="M90 250 H380 M90 420 H380" stroke="${CHROMED}" stroke-width="9" stroke-linecap="round"/>
  <path d="${rr(120, 160, 56, 90, 14)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="${rr(132, 140, 32, 24, 6)}" fill="${BLUE}" stroke="${K}" stroke-width="4"/>
  <path d="M216 250 L260 196 L304 250 Z" fill="${YEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(250, 232, 6)}" fill="${BULBD}"/><path d="${circ(272, 238, 4)}" fill="${BULBD}"/>
  <path d="${circ(170, 384, 34)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="M170 350 Q176 336 188 334" fill="none" stroke="${GREEND}" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(240, 340, 100, 80, 12)}" fill="${GREEN}" stroke="${K}" stroke-width="5"/><path d="M252 352 H326" stroke="#fff" stroke-width="5" opacity=".6"/>
  ${[[100, 110], [340, 130], [360, 480], [110, 500], [250, 470]].map(([x, y]) => `<path d="M${x - 14} ${y} H${x + 14} M${x} ${y - 14} V${y + 14} M${x - 10} ${y - 10} L${x + 10} ${y + 10} M${x + 10} ${y - 10} L${x - 10} ${y + 10}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>
  <path d="${XFLOW}" fill="none" stroke="${K}" stroke-width="30" stroke-linejoin="round"/><path d="${XFLOW}" fill="none" stroke="#E8F2FA" stroke-width="18" stroke-linejoin="round"/>
  <path id="${p}-fw" d="${XFLOW}" fill="none" stroke="${BLUE}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="26 18"/>
  <path d="${rr(416, 380, 52, 160, 20)}" fill="#FFE0B8" stroke="${K}" stroke-width="7"/>
  <g clip-path="url(#${p}-bc)"><path d="M416 450 H470 V540 H416 Z" fill="${ORANGE}" opacity=".6"/>${[0, 1, 2, 3, 4].map((i) => `<path id="${p}-u${i}" d="${circ(430 + (i % 3) * 12, 530, 6 + (i % 2) * 3)}" fill="#fff" stroke="${K}" stroke-width="3"/>`).join("")}</g>
  <path d="M424 556 Q442 540 460 556" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`);
const THERMO = (p) => SV(90, 340, `<path d="${rr(28, 10, 34, 260, 17)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${circ(45, 290, 36)}" fill="${BLUE}" stroke="${K}" stroke-width="7"/>
  <path id="${p}-tl" d="${rr(37, 40, 16, 240, 8)}" fill="${BLUE}"/>${[60, 100, 140, 180, 220].map((y) => `<path d="M62 ${y} H74" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M36 280 Q30 270 36 258" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);

// ---------- the patent certificate: cream paper, wavy ornamental border, a small fridge sketch, lines of writing, a signature, "1930";
// viewBox 460 x 580 ----------
const wave = (x0, y0, x1, y1, n) => { let d = `M${x0} ${y0}`; const dx = (x1 - x0) / n, dy = (y1 - y0) / n; for (let i = 0; i < n; i++) d += ` q${f1(dx / 2 + (dy ? 10 : 0))} ${f1(dy / 2 + (dx ? -10 : 0))} ${f1(dx)} ${f1(dy)}`; return d; };
const CERT46 = (p) => SV(460, 580, `<path d="${rr(14, 14, 432, 552, 10)}" fill="${PARCH}" stroke="${K}" stroke-width="9"/>
  <path d="${rr(36, 36, 388, 508, 6)}" fill="none" stroke="${INK}" stroke-width="5"/>
  <path d="${wave(50, 50, 410, 50, 12)}" fill="none" stroke="${INK}" stroke-width="4"/><path d="${wave(50, 530, 410, 530, 12)}" fill="none" stroke="${INK}" stroke-width="4"/>
  ${[[36, 36], [424, 36], [36, 544], [424, 544]].map(([x, y]) => `<path d="${circ(x, y, 14)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(170, 86, 120, 150, 14)}" fill="none" stroke="${INK}" stroke-width="6"/><path d="M170 150 H290" stroke="${INK}" stroke-width="5"/><path d="M300 110 Q330 110 330 140 V170 Q330 190 312 190 Q296 190 296 206 Q296 222 312 222 H330" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="112" y="252" width="236" height="96" rx="6" fill="${PARCH}"/>
  <text id="${p}-yr" x="230" y="328" text-anchor="middle" font-family="Lilita One" font-size="78" fill="${INK}" letter-spacing="2">1930</text>
  ${[372, 400, 428].map((y, i) => `<path d="M80 ${y} H${i === 2 ? 300 : 380}" stroke="${PARCHD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  <path d="M90 488 Q110 462 124 486 Q136 506 152 474 Q166 450 176 484 Q190 500 220 476" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
// the star seal: a gold star with a ring, two red ribbon tails; viewBox 220 x 260
const STARSEAL = () => SV(220, 260, `<path d="M84 140 L56 252 L88 232 L110 258 L114 150 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M136 140 L164 252 L132 232 L110 258 L106 150 Z" fill="${VELVD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${starPath(110, 112, 104)}" fill="${GOLDB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(110, 116, 42)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="6"/>
  <path d="${starPath(110, 116, 26)}" fill="${GOLDD}"/><path d="M70 70 L88 52" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`);

// ---------- the handshake: two sleeves (dark suit with a white cuff / grey suit), the hands clasped in the middle; viewBox 780 x 300;
// and the purse (kiss-lock clasp) with coins; viewBox 320 x 280 ----------
const SHAKE = () => SV(780, 300, `<path d="M-4 96 L300 110 Q320 112 320 134 V190 Q320 210 300 212 L-4 226 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M790 92 L480 104 Q460 106 460 128 V188 Q460 208 480 210 L790 224 Z" fill="${COAT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(296, 112, 40, 104, 12)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${rr(446, 106, 40, 108, 12)}" fill="#EDE8DC" stroke="${K}" stroke-width="7"/>
  <path d="M330 130 Q390 96 452 124 L456 196 Q396 226 334 200 Z" fill="${SILL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M356 130 Q400 118 430 134" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M350 156 Q396 146 436 160 M352 180 Q394 172 434 184" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="M388 96 Q420 70 444 88 Q450 104 420 116" fill="${SILL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M40 130 H240 M560 126 H760" stroke="${SILL}" stroke-width="6" opacity=".5" stroke-linecap="round"/>`);
const PURSE = (p) => SV(320, 280, `<path d="M40 110 Q20 270 160 270 Q300 270 280 110 Z" fill="${LEATH}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M70 150 Q80 240 160 244" fill="none" stroke="${LEATHL}" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M60 130 Q160 150 260 130" fill="none" stroke="${LEATHD}" stroke-width="6" stroke-dasharray="12 10"/>
  <path d="M36 112 Q160 80 284 112" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M36 112 Q160 80 284 112" fill="none" stroke="${BRASS}" stroke-width="10" stroke-linecap="round"/>
  <g id="${p}-cl"><path d="${circ(146, 78, 16)}" fill="${BRASSL}" stroke="${K}" stroke-width="6"/><path d="${circ(176, 78, 16)}" fill="${BRASSL}" stroke="${K}" stroke-width="6"/></g>`);
const COIN46 = () => SV(110, 110, `<path d="${circ(55, 55, 48)}" fill="${GOLDB}" stroke="${K}" stroke-width="7"/><path d="${circ(55, 55, 32)}" fill="none" stroke="${GOLDD}" stroke-width="5"/><path d="${starPath(55, 57, 18)}" fill="${GOLDD}"/>`);

// ---------- the factory: brick hall with a saw-tooth roof, a chimney, arched windows, a big gate whose two doors swing open; no name.
// viewBox 800 x 640; <p>-dl / <p>-dr door halves (hinges at the outer edges), <p>-in the warm light inside ----------
const FACTORY = (p) => SV(800, 640, `<path d="${rr(640, 40, 70, 250, 8)}" fill="${BRICK}" stroke="${K}" stroke-width="8"/><path d="M640 80 H710 M640 110 H710" stroke="${K}" stroke-width="6"/><path d="${rr(630, 26, 90, 26, 6)}" fill="${BRICKD}" stroke="${K}" stroke-width="7"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${40 + i * 180} 260 L${40 + i * 180} 160 L${220 + i * 180} 260 Z" fill="${BRICKD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M${52 + i * 180} 250 L${52 + i * 180} 180 L${170 + i * 180} 246 Z" fill="#9AD4F0" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join("")}
  <path d="${rr(30, 250, 740, 380, 12)}" fill="${BRICK}" stroke="${K}" stroke-width="9"/>
  ${Array.from({ length: 11 }, (_, r) => `<path d="M40 ${290 + r * 30} H760" stroke="${BRICKD}" stroke-width="3" opacity=".6"/>`).join("")}${Array.from({ length: 60 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return `<path d="M${(r % 2 ? 100 : 70) + c * 120} ${262 + r * 30} v28" stroke="${BRICKD}" stroke-width="3" opacity=".5"/>`; }).join("")}
  ${[90, 190, 590, 690].map((x) => `<path d="M${x - 36} 420 V338 Q${x - 36} 300 ${x} 300 Q${x + 36} 300 ${x + 36} 338 V420 Z" fill="#FFD98A" stroke="${K}" stroke-width="7"/><path d="M${x} 302 V420 M${x - 36} 360 H${x + 36}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M250 630 V400 Q250 360 290 360 H510 Q550 360 550 400 V630 Z" fill="${IROND}" stroke="${K}" stroke-width="9"/>
  <g id="${p}-in"><path d="M262 630 V404 Q262 372 292 372 H508 Q538 372 538 404 V630 Z" fill="#FFE27A"/><path d="M330 630 L300 420 H500 L470 630 Z" fill="#FFF6C8" opacity=".8"/>${[0, 1, 2].map((i) => `<path d="M${320 + i * 60} 630 V${520 - i * 20}" stroke="#E8B84A" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>
  <g id="${p}-dl"><path d="M262 630 V404 Q262 372 292 372 H400 V630 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${[420, 480, 540, 600].map((y) => `<path d="M270 ${y} H392" stroke="${WOODD}" stroke-width="5"/>`).join("")}<path d="M272 620 L392 400" stroke="${WOODD}" stroke-width="9"/><path d="${rr(376, 490, 12, 50, 5)}" fill="${IRONL}" stroke="${K}" stroke-width="4"/></g>
  <g id="${p}-dr"><path d="M538 630 V404 Q538 372 508 372 H400 V630 Z" fill="${WOODL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${[420, 480, 540, 600].map((y) => `<path d="M408 ${y} H530" stroke="${WOOD}" stroke-width="5"/>`).join("")}<path d="M528 620 L408 400" stroke="${WOOD}" stroke-width="9"/><path d="${rr(412, 490, 12, 50, 5)}" fill="${IRONL}" stroke="${K}" stroke-width="4"/></g>`);

// ---------- the filing cabinet with the top drawer pulled out, rolled plans and sheets sticking up; viewBox 520 x 680.
// <p>-dr the top drawer front (open: y 80, scale 1.1 about 260 70), <p>-in the drawer inside + plans (squashed to the slot when it closes) ----------
const CABINET = (p) => SV(520, 680, `<path d="${rr(40, 40, 440, 630, 20)}" fill="${CAB}" stroke="${K}" stroke-width="9"/><path d="M430 50 H470 V660 H430 Z" fill="${CABD}" opacity=".6"/>
  ${[1, 2].map((i) => `<path d="${rr(70, 70 + i * 196, 380, 176, 14)}" fill="${CABL}" stroke="${K}" stroke-width="7"/><path d="${rr(210, 124 + i * 196, 100, 24, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="6"/><path d="${rr(220, 90 + i * 196, 80, 26, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="${rr(70, 70, 380, 176, 14)}" fill="#1E2434" stroke="${K}" stroke-width="7"/>
  <g id="${p}-in"><path d="M70 70 H450 L470 150 H50 Z" fill="#8A98AE" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[[110, 150, BLUEP, BLUEPL], [176, 150, "#F6EEDC", "#D8CBAE"], [250, 150, BLUEPD, BLUEP], [330, 150, "#F6EEDC", "#D8CBAE"]].map(([x, y, c, c2], i) => i % 2 ? `<path d="M${x} ${y} L${x + 6} ${y - 96} L${x + 70} ${y - 90} L${x + 66} ${y} Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M${x + 14} ${y - 70} H${x + 56} M${x + 14} ${y - 50} H${x + 50}" stroke="${c2}" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="${rr(x, y - 118, 50, 126, 25)}" fill="${c}" stroke="${K}" stroke-width="6"/><path d="${ell(x + 25, y - 110, 20, 10)}" fill="${c2}" stroke="${K}" stroke-width="4"/><path d="M${x + 12} ${y - 80} V${y - 10}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`).join("")}</g>
  <g id="${p}-dr"><path d="${rr(70, 70, 380, 176, 14)}" fill="${CABL}" stroke="${K}" stroke-width="7"/><path d="${rr(210, 124, 100, 24, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="6"/><path d="${rr(220, 90, 80, 26, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/></g>`);
const DUST = (p) => SV(520, 200, puffs(`${p}-pf`, [[70, 130, 40], [140, 104, 44], [230, 124, 50], [320, 100, 44], [400, 126, 42], [460, 140, 30], [190, 150, 34], [350, 150, 34]], "#EEF0F8", "#C4CADC", "#FFFFFF", 8));

// ---------- the new gas cylinder (light blue, glossy, a snowflake emblem) and the green check mark badge ----------
const NEWCYL = () => SV(240, 620, `<defs><clipPath id="ncyl-c"><path d="${rr(24, 110, 192, 500, 80)}"/></clipPath></defs>
  <path d="${rr(92, 60, 56, 60, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="7"/><path d="${rr(70, 20, 100, 46, 18)}" fill="#fff" stroke="${K}" stroke-width="7"/>
  <path d="${rr(24, 110, 192, 500, 80)}" fill="${NCYL}"/>
  <g clip-path="url(#ncyl-c)"><path d="M160 100 H230 V620 H160 Z" fill="${NCYLD}" opacity=".6"/><path d="M14 250 H230 V300 H14 Z" fill="#fff"/><path d="M56 150 Q62 330 56 540" fill="none" stroke="${NCYLL}" stroke-width="16" stroke-linecap="round"/></g>
  <path d="${rr(24, 110, 192, 500, 80)}" fill="none" stroke="${K}" stroke-width="9"/>
  <g transform="translate(120 420)">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0 -58 V58" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M-16 -44 L0 -30 L16 -44 M-16 44 L0 30 L16 44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}</g>`);
const CHECK = () => SV(220, 220, `<path d="${circ(110, 110, 96)}" fill="${GREEN}" stroke="${K}" stroke-width="10"/><path d="M60 114 L96 150 L162 76" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 114 L96 150 L162 76" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 80 Q60 48 92 36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`);
const FLAKE = (col = "#fff") => SV(100, 100, `<g transform="translate(50 50)">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0 -40 V40" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M0 -40 V40" stroke="${col}" stroke-width="8" stroke-linecap="round"/></g>`).join("")}</g>`);

// ---------- the open fridge with food: shelves with a milk bottle, a cheese wedge, an apple, carrots, a jam jar, a lemonade bottle; the
// open door with eggs and a bottle; light spilling out; viewBox 680 x 620. Food groups <p>-f0..5 ----------
const OPENFR = (p) => SV(680, 620, `<path d="${rr(20, 40, 420, 570, 34)}" fill="${FRIDGE}" stroke="${K}" stroke-width="9"/>
  <path d="${rr(46, 66, 368, 518, 20)}" fill="#FFF8DE" stroke="${K}" stroke-width="6"/><path d="${ell(230, 120, 160, 50)}" fill="#fff" opacity=".8"/>
  <path d="M60 250 H400 M60 420 H400" stroke="${CHROMED}" stroke-width="10" stroke-linecap="round"/>
  <g id="${p}-f0"><path d="M92 240 V150 Q92 130 104 122 V98 H136 V122 Q148 130 148 150 V240 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(100, 86, 40, 18, 6)}" fill="${BLUE}" stroke="${K}" stroke-width="5"/><path d="M92 180 H148" stroke="${BLUE}" stroke-width="10"/></g>
  <g id="${p}-f1"><path d="M176 240 L300 240 L300 196 L176 226 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(230, 226, 7)}" fill="${BULBD}"/><path d="${circ(272, 218, 9)}" fill="${BULBD}"/></g>
  <g id="${p}-f2"><path d="M320 240 Q300 200 330 184 Q350 178 360 190 Q370 178 390 184 Q412 204 394 240 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M360 188 Q362 170 374 164" fill="none" stroke="${WOODD}" stroke-width="6" stroke-linecap="round"/><path d="M372 170 Q388 160 394 172 Q382 178 372 170 Z" fill="${GREEN}" stroke="${K}" stroke-width="4"/></g>
  <g id="${p}-f3">${[0, 1].map((i) => `<path d="M${90 + i * 70} 410 L${120 + i * 70} 300 L${150 + i * 70} 410 Z" fill="${ORANGE}" stroke="${K}" stroke-width="6" stroke-linejoin="round" transform="rotate(${i ? 12 : -8} ${120 + i * 70} 410)"/><path d="M${112 + i * 70} 300 Q${120 + i * 70} 270 ${128 + i * 70} 300" fill="${GREEN}" stroke="${K}" stroke-width="5" transform="rotate(${i ? 12 : -8} ${120 + i * 70} 410)"/>`).join("")}</g>
  <g id="${p}-f4"><path d="${rr(250, 320, 80, 90, 14)}" fill="${VELV}" stroke="${K}" stroke-width="6"/><path d="M242 320 Q290 296 338 320 L330 336 H250 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${rr(266, 350, 48, 30, 6)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/></g>
  <g id="${p}-f5"><path d="M350 410 V340 Q350 322 362 314 V290 H384 V314 Q396 322 396 340 V410 Z" fill="${GREEN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M360 340 V396" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>
  <path d="${rr(90, 450, 280, 110, 18)}" fill="#E6F2FA" stroke="${K}" stroke-width="6"/><path d="M110 476 H350" stroke="#fff" stroke-width="6" opacity=".8"/>
  <path d="M440 52 L640 100 V560 L440 606 Z" fill="${FRIDGED}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M462 90 L620 124 V536 L462 574 Z" fill="${FRIDGE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M466 250 L616 262 M466 420 L616 424" stroke="${CHROMED}" stroke-width="9" stroke-linecap="round"/>
  ${[0, 1, 2].map((i) => `<path d="${ell(500 + i * 40, 234 + i * 1.5, 16, 22)}" fill="#FFF2DA" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M520 412 V348 Q520 334 530 328 V306 H550 V328 Q560 334 560 348 V412 Z" fill="${BLUE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the old fridge with "E=mc²" on its door, Einstein's silhouette beside it, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-gl`, "", 110, 978, 440, 440, HALO(220, "#8AE0FF"))}
${box(`${p}-fr`, cls, 130, 966, 380, 480, FRIDGE1(`${p}-fr`, { board: true }), "50% 100%")}
${box(`${p}-ei`, cls, 530, 1046, 264, 387, EINB(`${p}-ei`, { flip: true }), "50% 100%")}
${box(`${p}-q0`, cls, 846, 1000, 80, 112, QM(), "50% 100%")}
${SPARKS(p, [[110, 1010], [560, 1010], [930, 1210]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["gl", "fr", "ei", "ei-hd", "q0", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
      gsap.set("#${p}-ei-hd", { svgOrigin: "150 250" });`;
// the fridge sways a little, Einstein's head tilts, the "?" wobbles; every loop ends in the frame-0 state
const hookAnim = (p, d) => `${loopKF(`#${p}-fr`, "{ rotation: [0, 1.5, 0, -1.5, 0], scaleY: [1, 1.02, 1, 1.02, 1] }", 0, d, 1.3)}
${loopKF(`#${p}-ei-hd`, "{ rotation: [0, -5, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-ei`, "{ y: [0, -8, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-q0`, "{ rotation: [0, 10, 0, -10, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-gl`, "{ scale: [1, 1.05, 1] }", 0, d, 0.85)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: alter Kuehlschrank mit E=mc2 auf der Tuer, Einstein-Silhouette, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}
// a chalk line drawn in: pathLength 1, offset 1 -> 0
const drawIn = (sel, at, dur = 0.25) => `      tl.fromTo("${sel}", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${dur}, ease: "power1.inOut", immediateRender: true }, ${at});`;

// ================= ZIMMER: the Berlin study - blackboard with formulas and "E=mc²", a desk, Einstein's silhouette points at the board (c02) =================
{
  const p = "zimmer";
  const [s, d] = S(p);
  scenes.push(scene(p, "Berliner Arbeitszimmer: Formeltafel, Schreibtisch, Einstein-Silhouette zeigt auf die Tafel", s, d, "",
    `${box("zimmer-bb", "zimmer-stk", 100, 560, 540, 400, BLACKB("zimmer-bb"), "50% 50%")}
${box("zimmer-ei", "zimmer-stk", 600, 820, 300, 440, EINB("zimmer-ei", { arm: "point", flip: true }), "50% 100%")}
${box("zimmer-dk", "zimmer-stk", 500, 1160, 460, 200, DESK("zimmer-dk"), "50% 100%")}
${SPARKS(p, [[690, 640], [150, 1120]], 40)}`,
    `      gsap.set("#zimmer-ei-ar", { svgOrigin: "${EINPIV.point}" }); gsap.set("#zimmer-ei-hd", { svgOrigin: "150 250" });
${pop("#zimmer-bb", 0, 0.9, 0.24, 0, 20)}${pop("#zimmer-ei", 0.03, 0.85, 0.24, 0, 26)}${pop("#zimmer-dk", 0.05, 0.85, 0.24, 0, 20)}
${SQUIG.map((_, i) => drawIn(`#zimmer-bb-q${i}`, f2(0.05 + i * 0.07), 0.22)).join("\n")}
      tl.fromTo("#zimmer-bb-emc", { scale: 0.6, opacity: 0, svgOrigin: "190 280" }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.05);
${loopKF("#zimmer-ei-ar", "{ rotation: [0, -8, 0, 6, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#zimmer-ei-hd", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#zimmer-dk-lg", "{ opacity: [0.25, 0.45, 0.25] }", 0.2, f2(d - 0.3), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ZEITUNG: the newspaper "Gefährliches Leck!" held by two silhouette hands, the wild hair peeks over the top (c03) =================
{
  const p = "zeitung";
  const [s, d] = S(p);
  const hair = SV(340, 190, puffs("zeitung-hr", [[170, 150, 80], [100, 118, 50], [240, 118, 50], [150, 70, 44], [210, 72, 38], [60, 150, 34], [280, 150, 34]], SIL, SILD, null, 12) +
    ["M90 110 Q120 70 160 66", "M220 70 Q256 80 270 110"].map((dd) => `<path d="${dd}" fill="none" stroke="${SILL}" stroke-width="7" stroke-linecap="round"/>`).join(""));
  scenes.push(scene(p, "Zeitung mit Schlagzeile Gefaehrliches Leck!, Haarschopf dahinter, Haende halten sie", s, d, "",
    `${box("zeitung-hr", "zeitung-stk", 370, 650, 340, 190, hair, "50% 100%")}
${box("zeitung-np", "zeitung-stk", 150, 760, 780, 640, NEWSP("zeitung-np"), "50% 50%")}
${box("zeitung-h0", "zeitung-stk", 112, 1000, 90, 120, HANDG(false), "50% 50%")}
${box("zeitung-h1", "zeitung-stk", 880, 990, 90, 120, HANDG(true), "50% 50%")}`,
    `${pop("#zeitung-np", 0, 0.85, 0.24, -3, 24)}${pop("#zeitung-hr", 0.08, 0.7, 0.22, 0, 30)}${pop("#zeitung-h0", 0.02, 0.7, 0.2, 0, 0)}${pop("#zeitung-h1", 0.02, 0.7, 0.2, 0, 0)}
${drawIn("#zeitung-np-ul", 0.45, 0.3)}
      tl.to("#zeitung-np-hl", { keyframes: { scale: [1, 1.06, 1] }, svgOrigin: "390 180", duration: 0.35, ease: "none" }, 0.8);
${loopKF("#zeitung-np", "{ rotation: [0, 1, 0, -1, 0], y: [0, -6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#zeitung-h0", "{ rotation: [0, 1, 0, -1, 0], y: [0, -6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#zeitung-h1", "{ rotation: [0, 1, 0, -1, 0], y: [0, -6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#zeitung-hr", "{ y: [0, -14, 0], rotation: [0, -3, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= LECK: the old fridge with its door ajar, a friendly green comic gas cloud puffs out, a warning triangle on a stand (c04) =================
{
  const p = "leck";
  const [s, d] = S(p);
  scenes.push(scene(p, "Alter Kuehlschrank undicht: gruene Comic-Gaswolke, Warndreieck", s, d, "",
    `${box("leck-fr", "leck-stk", 100, 900, 380, 480, FRIDGE1("leck-fr", { ajar: true }), "50% 100%")}
${box("leck-gc", "", 400, 820, 360, 300, GASCL("leck-gc"), "0% 100%")}
${box("leck-wt", "leck-stk", 770, 1050, 200, 250, WARNTRI(true), "50% 100%")}`,
    `      gsap.set(["#leck-gc-g0", "#leck-gc-g1", "#leck-gc-g2", "#leck-gc-g3"], { svgOrigin: "80 280" });
${pop("#leck-fr", 0, 0.85, 0.24, 0, 20)}
      tl.fromTo("#leck-gc-g0", { scale: 0.35 }, { scale: 1, duration: 0.5, ease: "power2.out", immediateRender: true }, 0);
${[1, 2, 3].map((i) => `      tl.fromTo("#leck-gc-g${i}", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: true }, ${f2(0.15 + i * 0.18)});`).join("\n")}
${popWhole("#leck-wt", 0.35, -12, 0)}
      tl.to("#leck-wt", { keyframes: { rotation: [0, -6, 5, -3, 0] }, duration: 0.6, ease: "none" }, 0.62);
${loopKF("#leck-gc", "{ x: [0, 8, 0, -4, 0], y: [0, -10, 0, -6, 0] }", 0.2, f2(d - 0.3), 0.9)}
${loopKF("#leck-fr", "{ rotation: [0, -1.2, 0, 1.2, 0] }", 0.3, f2(d - 0.4), 0.55)}`));
}

// ================= FLASCHEN: three old gas cylinders with warning triangles (no skull), one wobbles and lets out a small green puff (c05) =================
{
  const p = "flaschen";
  const [s, d] = S(p);
  const puff = SV(160, 130, puffs("flaschen-pf", [[80, 76, 40], [40, 88, 26], [120, 86, 28], [84, 40, 26]], GAS, GASD, GASL, 9));
  scenes.push(scene(p, "Alte Gasflaschen mit Warndreieck, kleiner gruener Puff", s, d, "",
    `${box("flaschen-c0", "flaschen-stk", 150, 820, 170, 560, CYLINDER("flaschen-c0", 560, CYL, CYLD, CYLL), "50% 100%")}
${box("flaschen-c1", "flaschen-stk", 380, 740, 170, 640, CYLINDER("flaschen-c1", 640, BRICK, BRICKD, "#D88A6A"), "50% 100%")}
${box("flaschen-c2", "flaschen-stk", 610, 880, 170, 500, CYLINDER("flaschen-c2", 500, IRONL, IRON, "#8A94B4"), "50% 100%")}
${box("flaschen-pf", "", 612, 770, 160, 130, puff, "50% 100%")}`,
    `${pop("#flaschen-c0", 0, 0.8, 0.24, 0, 24)}${pop("#flaschen-c1", 0.05, 0.8, 0.24, 0, 24)}${pop("#flaschen-c2", 0.1, 0.8, 0.24, 0, 24)}
      tl.to("#flaschen-c1", { keyframes: { rotation: [0, -4, 3, -2, 0] }, duration: 0.6, ease: "none" }, 0.5);
      tl.fromTo("#flaschen-pf", { scale: 0.2, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.55);
${loopKF("#flaschen-pf", "{ y: [0, -14, 0], x: [0, 10, 0] }", 1.05, f2(d - 1.15), 0.6)}
${loopKF("#flaschen-c0", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#flaschen-c2", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= IDEE: Einstein thinks (hand at the chin), a light bulb pops up above his head and lights up (c06) =================
{
  const p = "idee";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gluehbirne ueber Einsteins Silhouette", s, d, "",
    `${box("idee-gr", "", 380, 620, 400, 400, GLOWR(200, BULB, "idee-gg"))}
${box("idee-ei", "idee-stk", 250, 930, 320, 469, EINB("idee-ei", { arm: "chin" }), "50% 100%")}
${box("idee-bu", "idee-stk", 500, 660, 160, 224, BULBSVG("idee-bu"), "50% 100%")}
${SPARKS(p, [[420, 700], [760, 760], [760, 1020]], 46)}`,
    `      gsap.set("#idee-gr", { transformOrigin: "50% 50%" }); gsap.set("#idee-gg", { svgOrigin: "200 200" }); gsap.set("#idee-ei-ar", { svgOrigin: "${EINPIV.chin}" }); gsap.set("#idee-ei-hd", { svgOrigin: "150 250" });
${pop("#idee-ei", 0, 0.85, 0.24, 0, 24)}
      tl.fromTo("#idee-bu", { scale: 0.3, opacity: 0, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.35);
      tl.fromTo("#idee-gr", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.6);
      tl.to("#idee-bu-gw", { opacity: 0.55, duration: 0.15, ease: "none" }, 0.6);
      tl.to("#idee-bu-fi", { stroke: "${ORANGE}", duration: 0.15, ease: "none" }, 0.6);
      tl.to("#idee-gg", { rotation: 30, duration: ${f2(d - 0.7)}, ease: "none" }, 0.6);
      tl.to("#idee-ei-hd", { rotation: -8, duration: 0.25, ease: "power2.out" }, 0.6);
${loopKF("#idee-bu", "{ y: [0, -10, 0], rotation: [0, 4, 0] }", 0.7, f2(d - 0.8), 0.6)}
${loopKF("#idee-ei-ar", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.4), 0.5)}
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= SZILARD: Einstein (left) and his former student Szilárd with round glasses (right), the name plate "Leó Szilárd" (c07) =================
{
  const p = "szilard";
  const [s, d] = S(p);
  scenes.push(scene(p, "Einstein und Szilard als Silhouetten, Namensschild Leo Szilard", s, d, "",
    `${box("szilard-ei", "szilard-stk", 120, 870, 300, 440, EINB("szilard-ei", { arm: "shake" }), "50% 100%")}
${box("szilard-sz", "szilard-stk", 590, 860, 300, 440, SZIB("szilard-sz"), "50% 100%")}
${plate("szilard-pl", 500, 1264, 480, 116, "Leó Szilárd", 78, `background:${CREAM};`, K)}
${SPARKS(p, [[470, 860], [960, 900]], 40)}`,
    `      gsap.set(["#szilard-ei-hd", "#szilard-sz-hd"], { svgOrigin: "150 250" }); gsap.set("#szilard-ei-ar", { svgOrigin: "${EINPIV.shake}" });
${pop("#szilard-ei", 0, 0.85, 0.24, 0, 22)}
      tl.fromTo("#szilard-sz", { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.05);
${popWhole("#szilard-pl", 0.3, -5, 0)}
${loopKF("#szilard-ei-hd", "{ rotation: [0, 6, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#szilard-sz-hd", "{ rotation: [0, -5, 0] }", 0.5, f2(d - 0.6), 0.7)}
${loopKF("#szilard-ei-ar", "{ rotation: [0, -6, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#szilard-pl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.6, f2(d - 0.7), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ENTWURF: the drawing of the new fridge on blueprint paper - the lines draw themselves, a pencil follows (c08) =================
{
  const p = "entwurf";
  const [s, d] = S(p);
  scenes.push(scene(p, "Entwurf auf Blaupapier: Schrank, Roehren, Kolben - Linien zeichnen sich, Bleistift", s, d, "",
    `${box("entwurf-pl", "entwurf-stk", 160, 800, 720, 560, PLAN("entwurf-pl"), "50% 50%")}
${box("entwurf-pc", "entwurf-stk", 800, 760, 70, 300, PENCIL(), "50% 100%")}`,
    `${pop("#entwurf-pl", 0, 0.9, 0.24, -2, 20)}
${PLANL.map((_, i) => drawIn(`#entwurf-pl-l${i}`, f2(0.08 + i * 0.14), i === 4 ? 0.5 : 0.3)).join("\n")}
      tl.fromTo("#entwurf-pl-fl", { scale: 0, svgOrigin: "420 470" }, { scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.5);
${[0, 1, 2].map((i) => `      tl.fromTo("#entwurf-pl-b${i}", { y: 0, opacity: 0 }, { y: -40, opacity: 1, duration: 0.5, ease: "none", immediateRender: true }, ${f2(0.8 + i * 0.2)});`).join("\n")}
      tl.fromTo("#entwurf-pc", { x: -560, y: 40, rotation: 14 }, { x: -60, y: 260, rotation: 8, duration: 1.2, ease: "sine.inOut", immediateRender: true }, 0);
      tl.to("#entwurf-pc", { x: 0, y: 0, rotation: 0, duration: ${f2(d - 1.3)}, ease: "sine.inOut" }, 1.2);
${loopKF("#entwurf-pl", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= MOTOR: a motor with a spinning wheel - the red "no" sign slams over it, bubbles rise (c09) =================
{
  const p = "motor";
  const [s, d] = S(p);
  const BUBS = [[160, 1250, 22], [300, 1300, 16], [880, 1220, 20], [840, 1330, 14], [140, 1040, 14], [920, 980, 18]];
  scenes.push(scene(p, "Motor wird durchgestrichen, Blasen steigen", s, d, "",
    `${box("motor-mo", "motor-stk", 240, 860, 560, 380, MOTORSVG("motor-mo"), "50% 100%")}
${box("motor-no", "motor-stk", 330, 690, 380, 380, NOSIGN(), "50% 50%")}
${BUBS.map(([x, y, r], i) => box(`motor-u${i}`, "", x - r - 4, y - r - 4, 2 * r + 8, 2 * r + 8, BUBBLE1(r))).join("\n")}`,
    `      gsap.set("#motor-mo-wh", { svgOrigin: "486 185" });
${pop("#motor-mo", 0, 0.85, 0.24, 0, 22)}
      tl.to("#motor-mo-wh", { rotation: 720, duration: 0.5, ease: "none" }, 0);
      tl.fromTo("#motor-no", { scale: 1.15, opacity: 0, rotation: -10 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.45);
      tl.to("#motor-no", { keyframes: { scale: [1, 0.9, 1.04, 1] }, duration: 0.25, ease: "none" }, 0.67);
      tl.to("#motor-mo-wh", { rotation: 760, duration: 0.5, ease: "power3.out" }, 0.5);
      tl.to("#motor-mo", { keyframes: { y: [0, 8, 0], scaleY: [1, 0.96, 1] }, duration: 0.25, ease: "none" }, 0.67);
${BUBS.map((_, i) => `      tl.fromTo("#motor-u${i}", { y: 0, opacity: 0, scale: 0.5 }, { y: -${160 + (i % 3) * 30}, opacity: 1, scale: 1, duration: ${f2(d - 0.3 - i * 0.05)}, ease: "sine.out", immediateRender: true }, ${f2(0.1 + i * 0.05)});`).join("\n")}
${loopKF("#motor-no", "{ rotation: [0, -3, 0, 3, 0] }", 0.95, f2(d - 1.05), 0.6)}`));
}

// ================= SCHNITT: the cut-away fridge - only the liquid flows in the tubes and bubbles rise, the thermometer falls (c10) =================
{
  const p = "schnitt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kuehlschrank-Querschnitt: Fluessigkeit fliesst, Blasen steigen, Thermometer faellt", s, d, "",
    `${box("schnitt-xs", "schnitt-stk", 250, 760, 620, 640, XSEC("schnitt-xs"), "50% 50%")}
${box("schnitt-th", "schnitt-stk", 120, 900, 90, 340, THERMO("schnitt-th"), "50% 100%")}
${SPARKS(p, [[150, 820], [170, 1320]], 40)}`,
    `      gsap.set("#schnitt-th-tl", { svgOrigin: "45 280" });
${pop("#schnitt-xs", 0, 0.9, 0.24, 0, 20)}${pop("#schnitt-th", 0.06, 0.8, 0.22, -6, 0)}
      tl.fromTo("#schnitt-xs-fw", { strokeDashoffset: 0 }, { strokeDashoffset: -${44 * 12}, duration: ${d}, ease: "none", immediateRender: true }, 0);
${[0, 1, 2, 3, 4].map((i) => `      tl.fromTo("#schnitt-xs-u${i}", { y: 0 }, { y: -160, duration: 0.7, ease: "power1.in", repeat: ${Math.max(0, Math.floor((d - 0.2 - i * 0.14) / 0.7) - 1)}, immediateRender: true }, ${f2(0.1 + i * 0.14)});`).join("\n")}
      tl.fromTo("#schnitt-th-tl", { scaleY: 1, fill: "${RED}" }, { scaleY: 0.35, fill: "${BLUE}", duration: 1.4, ease: "power2.inOut", immediateRender: true }, 0.2);
${loopKF("#schnitt-th", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= PATENT: the certificate with a fridge sketch and "1930", the plate "Patent", the gold star seal is pressed on (c11) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde 1930 mit Stern-Siegel", s, d, "",
    `${box("patent-gr", "", 250, 700, 560, 560, GLOWR(280, GOLDL, "patent-gg"))}
${box("patent-ce", "patent-stk", 300, 700, 460, 580, CERT46("patent-ce"), "50% 50%")}
${box("patent-se", "patent-stk", 640, 1080, 200, 236, STARSEAL(), "50% 40%")}
${plate("patent-pl", 376, 586, 308, 110, "Patent", 80, `background:${YEL};`, K)}
${SPARKS(p, [[200, 800], [880, 860], [200, 1220]], 46)}`,
    `      gsap.set("#patent-gr", { transformOrigin: "50% 50%" }); gsap.set("#patent-gg", { svgOrigin: "280 280" });
${pop("#patent-ce", 0, 0.85, 0.24, 4, 20)}
${popWhole("#patent-pl", 0.1, 6, 0)}
      tl.fromTo("#patent-gr", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#patent-gg", { rotation: -30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#patent-se", { opacity: 0, scale: 1.25, rotation: -40 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.4);
      tl.to("#patent-se", { keyframes: { scale: [1, 0.86, 1.06, 1] }, duration: 0.25, ease: "none" }, 0.62);
${loopKF("#patent-ce", "{ rotation: [0, -1.2, 0, 1.2, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#patent-pl", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 0.65)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= KAUF: a handshake (two silhouette sleeves), below a purse that opens, coins hop out (c12) =================
{
  const p = "kauf";
  const [s, d] = S(p);
  const CO = [[300, 1040], [520, 990], [730, 1050]];
  scenes.push(scene(p, "Handschlag-Silhouetten und Geldbeutel mit Muenzen", s, d, "",
    `${box("kauf-hs", "kauf-stk", 150, 650, 780, 300, SHAKE(), "50% 50%")}
${box("kauf-pu", "kauf-stk", 380, 1100, 320, 280, PURSE("kauf-pu"), "50% 100%")}
${CO.map(([x, y], i) => box(`kauf-c${i}`, "kauf-stk", x - 55, y - 55, 110, 110, COIN46())).join("\n")}
${SPARKS(p, [[200, 1050], [880, 1000], [880, 1260]], 44)}`,
    `      gsap.set("#kauf-pu-cl", { svgOrigin: "161 78" });
${pop("#kauf-hs", 0, 0.85, 0.24, 0, 0)}${pop("#kauf-pu", 0.08, 0.7, 0.24, 0, 24)}
${loopKF("#kauf-hs", "{ y: [0, -22, 0, 18, 0] }", 0.2, f2(d - 0.3), 0.55)}
${CO.map((_, i) => `      tl.fromTo("#kauf-c${i}", { opacity: 0, scale: 0.4, y: 200, x: ${(1 - i) * 110} }, { opacity: 1, scale: 1, y: 0, x: 0, duration: 0.35, ease: "back.out(1.8)", immediateRender: true }, ${f2(0.45 + i * 0.15)});
${loopKF(`#kauf-c${i}`, "{ rotation: [0, 14, 0, -14, 0], y: [0, -12, 0, -12, 0] }", f2(0.8 + i * 0.15), f2(d - 0.9 - i * 0.15), 0.6)}`).join("\n")}
      tl.to("#kauf-pu-cl", { keyframes: { y: [0, -10, 0], scale: [1, 1.15, 1] }, duration: 0.3, ease: "none" }, 0.4);
${loopKF("#kauf-pu", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.7)}
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= FABRIK: the factory (no name) - its big gate opens slowly, warm light inside (c13) =================
{
  const p = "fabrik";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fabrik ohne Namen, grosses Tor oeffnet sich langsam", s, d, "",
    `${box("fabrik-fa", "fabrik-stk", 140, 760, 800, 640, FACTORY("fabrik-fa"), "50% 100%")}`,
    `      gsap.set("#fabrik-fa-dl", { svgOrigin: "262 500" }); gsap.set("#fabrik-fa-dr", { svgOrigin: "538 500" });
${pop("#fabrik-fa", 0, 0.92, 0.24, 0, 16)}
      tl.to("#fabrik-fa-dl", { scaleX: 0.3, duration: ${f2(d - 0.4)}, ease: "power1.inOut" }, 0.2);
      tl.to("#fabrik-fa-dr", { scaleX: 0.3, duration: ${f2(d - 0.4)}, ease: "power1.inOut" }, 0.2);
      tl.fromTo("#fabrik-fa-in", { opacity: 0.7 }, { opacity: 1, duration: ${f2(d - 0.4)}, ease: "none", immediateRender: true }, 0.2);`));
}

// ================= SCHUBLADE: the filing cabinet - the open drawer with the plans SLAMS shut, a dust puff, it shakes (c14, punchline) =================
{
  const p = "schublade";
  const [s, d] = S(p);
  const SLAM = 0.2;
  scenes.push(scene(p, "Aktenschrank: Schublade mit Plaenen knallt zu", s, d, "",
    `${box("schublade-ca", "schublade-stk", 280, 700, 520, 680, CABINET("schublade-ca"), "50% 100%")}
${box("schublade-du", "", 280, 690, 520, 200, DUST("schublade-du"), "50% 50%")}
${[[200, 760], [880, 800], [200, 1180], [880, 1150]].map(([x, y], i) => box(`schublade-st${i}`, "schublade-stk", x - 40, y - 40, 80, 80, STAR(i % 2 ? "#fff" : YEL))).join("\n")}`,
    `      gsap.set("#schublade-ca-dr", { svgOrigin: "260 70" }); gsap.set("#schublade-ca-in", { svgOrigin: "260 70" });
      // open at the cut (plans visible), then it slams shut
      tl.fromTo("#schublade-ca-dr", { y: 80, scale: 1.1 }, { y: 0, scale: 1, duration: 0.12, ease: "power4.in", immediateRender: true }, ${SLAM});
      tl.fromTo("#schublade-ca-in", { scaleY: 1 }, { scaleY: 0, duration: 0.12, ease: "power4.in", immediateRender: true }, ${SLAM});
      tl.fromTo("#schublade-ca", { y: 0 }, { keyframes: { y: [0, 10, -6, 3, 0], rotation: [0, -1.5, 1, -0.5, 0] }, duration: 0.4, ease: "none", immediateRender: true }, ${f2(SLAM + 0.12)});
      tl.fromTo("#schublade-du", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, ${f2(SLAM + 0.12)});
      tl.to("#schublade-du", { opacity: 0, scale: 1.08, duration: 0.3, ease: "power1.in" }, ${f2(SLAM + 0.4)});
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#schublade-st${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(SLAM + 0.14 + i * 0.06)});
${loopKF(`#schublade-st${i}`, "{ rotation: [0, 30, 0, -30, 0], scale: [1, 0.8, 1, 0.8, 1] }", f2(SLAM + 0.4 + i * 0.06), f2(d - SLAM - 0.5 - i * 0.06), 0.7)}`).join("\n")}
${loopKF("#schublade-ca", "{ scaleY: [1, 1.015, 1] }", 0.8, f2(d - 0.9), 0.6)}`));
}

// ================= NEUGAS: the new light-blue gas cylinder with a snowflake, a big green check mark, snowflakes (c15) =================
{
  const p = "neugas";
  const [s, d] = S(p);
  const FL = [[220, 860], [860, 1160], [230, 1240], [900, 880]];
  scenes.push(scene(p, "Neue Gasflasche mit Haken", s, d, "",
    `${box("neugas-gr", "", 240, 820, 560, 560, GLOWR(280, "#C8F6FF", "neugas-gg"))}
${box("neugas-cy", "neugas-stk", 400, 800, 208, 537, NEWCYL(), "50% 100%")}
${box("neugas-ck", "neugas-stk", 650, 850, 200, 200, CHECK(), "50% 50%")}
${FL.map(([x, y], i) => box(`neugas-f${i}`, "neugas-stk", x - 36, y - 36, 72, 72, FLAKE(i % 2 ? "#BFEAFF" : "#fff"))).join("\n")}`,
    `      gsap.set("#neugas-gr", { transformOrigin: "50% 50%" }); gsap.set("#neugas-gg", { svgOrigin: "280 280" });
${pop("#neugas-cy", 0, 0.8, 0.26, 0, 26)}
      tl.fromTo("#neugas-gr", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#neugas-gg", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#neugas-ck", { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.45);
${loopKF("#neugas-ck", "{ scale: [1, 1.08, 1] }", 0.8, f2(d - 0.9), 0.6)}
${loopKF("#neugas-cy", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${FL.map((_, i) => `      tl.fromTo("#neugas-f${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.08)});
${loopKF(`#neugas-f${i}`, "{ rotation: [0, 60], y: [0, 14] }", f2(0.4 + i * 0.08), f2(d - 0.5 - i * 0.08), 0.9).replace('"sine.inOut"', '"none"')}`).join("\n")}`));
}

// ================= FRAGE: the open fridge full of food, light spills out; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-fr", "#frage-lt", "#frage-s0", "#frage-s1"];
  const light = SV(300, 560, `<path d="M0 40 L300 0 V560 L0 520 Z" fill="${BULB}" opacity=".22"/>`);
  scenes.push(scene(p, "Offener Kuehlschrank mit Essen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-lt", "", 100, 800, 300, 560, light, "0% 50%")}
${box("frage-fr", "frage-stk", 150, 780, 680, 620, OPENFR("frage-fr"), "50% 100%")}
${SPARKS(p, [[120, 820], [930, 880]], 40)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set([0, 1, 2, 3, 4, 5].map((i) => "#frage-fr-f" + i), { transformOrigin: "50% 100%" });
${pop("#frage-fr", 0, 0.85, 0.24, 0, 22)}
      tl.fromTo("#frage-lt", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: true }, 0.1);
${[0, 1, 2, 3, 4, 5].map((i) => `      tl.fromTo("#frage-fr-f${i}", { scale: 0.5 }, { scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, ${f2(0.15 + i * 0.07)});
${loopKF(`#frage-fr-f${i}`, `{ y: [0, ${i % 2 ? -10 : -6}, 0], rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, f2(0.45 + i * 0.07), f2(LOOP - 0.55 - i * 0.07), 0.6 + i * 0.05)}`).join("\n")}
${loopKF("#frage-fr", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the fridge shrinks with the text in the last 3 frames; in the loop frame the hook picture replaces it
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
