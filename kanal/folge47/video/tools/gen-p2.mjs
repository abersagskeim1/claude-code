// ================= own drawings (Folge 47, the first traffic light, London 1868) =================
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
const HORSES = [["#C27A42", "#8E5228", "#E3A672", "#5A3418"], ["#F2E6D2", "#C8B89A", "#FFFFFF", "#8A7A66"], ["#6E4A34", "#4A2E1E", "#9A6E50", "#2E1A10"]];
const CARRS = [["#2E4E8A", "#1E3566", "#4E74B8"], ["#8E2A34", "#641A22", "#B8464E"], ["#2E6A4A", "#1C4A32", "#4E926A"]];
const MANE3 = "#2E1A10";
const MASTC = "#2E5A4A", MASTD = "#1C3A2E", MASTL = "#4E8A72";
const PARLC = "#4A3E6E", PARLD = "#342A52", PARLL = "#6A5E92", WIN = "#FFD98A";
const LAMPR = "#FF4A3A", LAMPRL = "#FFB09A", LAMPG = "#3FE07A", LAMPGL = "#B4FFD0", AMBER = "#FFB22E";

// ---------- a cute comic horse (side view, facing right); viewBox 300 x 300. Groups: <p>-hd head + neck (nods about the withers 190 120),
// <p>-lf / <p>-lb front / back legs (trot: they swing about the shoulder / hip), <p>-tl tail, <p>-pu pupil, <p>-ew eye white ----------
const HORSE = (p, o = {}) => { const [c, cd, cl, mn] = HORSES[o.v || 0];
  const leg = (x, y) => `<path d="${rr(x, y, 26, 96, 12)}" fill="${c}" stroke="${K}" stroke-width="7"/><path d="${rr(x - 2, y + 80, 30, 22, 7)}" fill="${MANE3}" stroke="${K}" stroke-width="6"/>`;
  return `<g id="${p}-tl"><path d="M64 128 Q18 116 20 172 Q22 206 46 222 Q36 186 52 164 Q60 152 70 148 Z" fill="${mn}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>
  <g id="${p}-lb">${leg(68, 166)}${leg(104, 172)}</g><g id="${p}-lf">${leg(168, 170)}${leg(202, 166)}</g>
  <path d="${ell(136, 148, 90, 56)}" fill="${c}" stroke="${K}" stroke-width="8"/><path d="${ell(146, 172, 60, 20)}" fill="${cl}" opacity=".45"/>
  <path d="M60 118 Q70 102 96 98" fill="none" stroke="${cl}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <g id="${p}-hd"><path d="M176 122 Q192 62 220 42 L254 70 Q228 98 226 150 Z" fill="${c}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${puffs(`${p}-mn`, [[214, 32, 14], [204, 52, 14], [196, 74, 14], [190, 96, 13], [186, 116, 11]], mn, MANE3, null, 8)}
  <path d="M222 30 L222 2 L242 24 Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M226 22 L226 10 L234 20 Z" fill="${cd}"/>
  <path d="M212 30 Q240 12 266 30 L292 70 Q302 94 280 102 Q260 108 246 94 L214 62 Q202 44 212 30 Z" fill="${c}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(278, 86, 22, 17)}" fill="${cl}" stroke="${K}" stroke-width="5"/><path d="${ell(286, 82, 4, 3)}" fill="${K}"/>
  <path d="M272 98 Q280 102 288 98" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
  <path d="${ell(256, 72, 9, 5)}" fill="#FF8AA0" opacity=".6"/>
  <g id="${p}-ew"><path d="${circ(238, 46, 14)}" fill="#fff" stroke="${K}" stroke-width="5"/><g id="${p}-pu"><path d="${circ(242, 47, 7.5)}" fill="${K}"/><path d="${circ(245, 43, 2.6)}" fill="#fff"/></g></g>
  <path d="M184 104 Q206 124 232 112" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/><path d="${circ(206, 116, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="3"/></g>`; };
const HORSESV = (p, o) => SV(300, 300, HORSE(p, o));
// ---------- a spoked carriage wheel; group id spins about its centre ----------
const WHEEL = (id, cx, cy, r, col) => `<g id="${id}"><path d="${circ(cx, cy, r)}" fill="none" stroke="${K}" stroke-width="${f1(r * 0.3)}"/><path d="${circ(cx, cy, r)}" fill="none" stroke="${col}" stroke-width="${f1(r * 0.16)}"/>
  ${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<path d="M${cx} ${cy} L${f1(cx + r * 0.9 * Math.cos(a))} ${f1(cy + r * 0.9 * Math.sin(a))}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`; }).join("")}
  <path d="${circ(cx, cy, r * 0.22)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>`;
// ---------- a person: ONLY a silhouette; viewBox 120 x 320; o.hat "top" (top hat), "bonnet" (lady with a bonnet and a long dress),
// "bowler"; groups <p>-ht hat, <p>-l0 / <p>-l1 legs (walk: swing about the hip 60 240) ----------
const PERSON = (p, o = {}) => { const hat = o.hat || "top", col = o.col || SIL, cl = o.cl || SILL;
  const HAT = { top: `<path d="${rr(38, 2, 44, 52, 4)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M40 40 H80" stroke="${RED}" stroke-width="6"/><path d="${rr(24, 50, 72, 11, 5)}" fill="${col}" stroke="${K}" stroke-width="6"/>`,
    bowler: `<path d="M34 58 Q34 20 60 20 Q86 20 86 58 Z" fill="${col}" stroke="${K}" stroke-width="6"/><path d="${rr(24, 52, 72, 10, 5)}" fill="${col}" stroke="${K}" stroke-width="6"/>`,
    bonnet: `<path d="M30 92 Q26 44 60 40 Q96 44 92 88 Q80 62 60 62 Q40 62 30 92 Z" fill="${cl}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 78 Q60 96 88 78" fill="none" stroke="${PINK}" stroke-width="6" stroke-linecap="round"/>` }[hat];
  const body = hat === "bonnet" ? `<path d="M40 112 Q60 104 80 112 L88 170 L112 300 H8 L32 170 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M34 196 H86" stroke="${cl}" stroke-width="6"/>`
    : `<g id="${p}-l0"><path d="${rr(36, 236, 20, 74, 9)}" fill="${col}" stroke="${K}" stroke-width="6"/></g><g id="${p}-l1"><path d="${rr(64, 236, 20, 74, 9)}" fill="${col}" stroke="${K}" stroke-width="6"/></g>
  <path d="M30 118 Q60 104 90 118 L100 252 H20 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M60 118 V250" stroke="${cl}" stroke-width="5"/>`;
  return SV(120, 320, `${body}<path d="${circ(60, 88, 25)}" fill="${col}" stroke="${K}" stroke-width="6"/><g id="${p}-ht">${HAT}</g>${o.cane ? `<path d="M100 150 L110 304" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` : ""}`); };
// a flying top hat (viewBox 100 x 90)
const FHAT = (col = SIL) => SV(100, 90, `<path d="${rr(28, 6, 44, 56, 5)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M30 46 H70" stroke="${RED}" stroke-width="7"/><path d="${rr(12, 58, 76, 13, 6)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M36 14 V40" stroke="${SILL}" stroke-width="5" stroke-linecap="round"/>`);
// ---------- a carriage with a coachman silhouette (top hat) and a cute horse in front; viewBox 600 x 320.
// Groups <p>-c0 / <p>-c1 wheels, <p>-cm coachman, horse groups <p>-h-* ----------
const HCART = (p, o = {}) => { const [b, bd, bl] = CARRS[o.c || 0];
  const cart = `<path d="M246 196 L330 178" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M246 196 L330 178" stroke="${WOODL}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-cm"><path d="M222 96 Q226 58 246 54 Q266 58 270 96 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${circ(246, 44, 16)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(232, 0, 28, 34, 3)}" fill="${SIL}" stroke="${K}" stroke-width="5"/><path d="${rr(222, 30, 48, 8, 4)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="M262 80 Q290 60 300 40" stroke="${K}" stroke-width="4" fill="none"/></g>
  <path d="${rr(216, 92, 64, 18, 6)}" fill="${bd}" stroke="${K}" stroke-width="6"/>
  <path d="M34 100 H226 Q246 100 246 120 V204 Q246 222 228 222 H44 Q26 222 26 204 V114 Q26 100 34 100 Z" fill="${b}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(16, 78, 222, 28, 12)}" fill="${bd}" stroke="${K}" stroke-width="7"/><path d="M40 86 H214" stroke="${bl}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(50, 120, 74, 56, 10)}" fill="#FFE8B0" stroke="${K}" stroke-width="6"/><path d="M87 120 V176" stroke="${K}" stroke-width="4"/>
  <path d="${rr(140, 116, 88, 92, 10)}" fill="none" stroke="${bl}" stroke-width="6"/><path d="${circ(150, 164, 5)}" fill="${BRASS}"/>
  <path d="M34 196 H238" stroke="${BRASS}" stroke-width="6"/>
  ${WHEEL(`${p}-c0`, 74, 246, 56, WOODL)}${WHEEL(`${p}-c1`, 212, 258, 44, WOODL)}`;
  return SV(600, 320, `${cart}${nest(300, 14, 300, 300, 300, 300, HORSESV(`${p}-h`, { v: o.v || 0 }))}`); };
const HC = { w0: "74 246", w1: "212 258" }; // wheel centres (cart units)
// horse pivots inside HCART (horse units shifted by 300 14)
const HPIV = { hd: "190 120", lf: "190 176", lb: "98 172", tl: "66 140" };

// ---------- the parliament: a long generic neo-gothic hall with pinnacles and rows of lit windows, a square central tower and a tall clock
// tower with a lit clock face (no real details, no coat of arms); viewBox 920 x 560; groups <p>-hh / <p>-hm clock hands (origin 800 214) ----------
const PARL = (p) => { let pin = "", win = "";
  for (let x = 20; x <= 680; x += 44) pin += `<path d="M${x - 9} 312 L${x} 262 L${x + 9} 312 Z" fill="${PARLC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let r = 0; r < 3; r++) for (let x = 36; x < 690; x += 44) if (!(x > 140 && x < 250)) win += `<path d="M${x - 8} ${372 + r * 60} V${352 + r * 60} Q${x} ${340 + r * 60} ${x + 8} ${352 + r * 60} V${372 + r * 60} Z" fill="${WIN}" opacity="${[0.95, 0.7, 0.85][(x / 44 + r) % 3 | 0]}"/>`;
  return SV(920, 560, `<path d="M0 312 H700 V560 H0 Z" fill="${PARLC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${pin}${win}
  <path d="M0 540 H700" stroke="${PARLD}" stroke-width="14"/>
  <path d="M150 312 V140 H240 V312 Z" fill="${PARLD}" stroke="${K}" stroke-width="7"/><path d="M144 140 L150 96 H240 L246 140 Z" fill="${PARLC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[160, 195, 230].map((x) => `<path d="M${x - 8} 96 L${x} 66 L${x + 8} 96 Z" fill="${PARLC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}
  ${[0, 1, 2].map((r) => `<path d="${rr(172, 170 + r * 46, 14, 28, 7)}" fill="${WIN}"/><path d="${rr(204, 170 + r * 46, 14, 28, 7)}" fill="${WIN}"/>`).join("")}
  <path d="M752 560 V280 H848 V560 Z" fill="${PARLD}" stroke="${K}" stroke-width="8"/>
  ${[0, 1, 2, 3, 4].map((r) => `<path d="${rr(770, 300 + r * 50, 16, 30, 8)}" fill="${WIN}" opacity=".8"/><path d="${rr(814, 300 + r * 50, 16, 30, 8)}" fill="${WIN}" opacity=".8"/>`).join("")}
  <path d="${rr(738, 150, 124, 134, 8)}" fill="${PARLC}" stroke="${K}" stroke-width="8"/>
  <path d="${circ(800, 214, 50)}" fill="${CREAM}" stroke="${K}" stroke-width="8"/><path d="${circ(800, 214, 40)}" fill="none" stroke="${PARLL}" stroke-width="3"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<path d="M${f1(800 + 36 * Math.cos(a))} ${f1(214 + 36 * Math.sin(a))} L${f1(800 + 42 * Math.cos(a))} ${f1(214 + 42 * Math.sin(a))}" stroke="${K}" stroke-width="4"/>`; }).join("")}
  <g id="${p}-hh"><path d="M800 214 V184" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g><g id="${p}-hm"><path d="M800 214 V178" stroke="${K}" stroke-width="5" stroke-linecap="round" transform="rotate(120 800 214)"/></g>
  <path d="${circ(800, 214, 6)}" fill="${K}"/>
  <path d="M732 150 L756 112 H844 L868 150 Z" fill="${PARLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(758, 76, 84, 40, 6)}" fill="${PARLC}" stroke="${K}" stroke-width="6"/>${[772, 800, 828].map((x) => `<path d="${rr(x - 6, 84, 12, 24, 6)}" fill="${WIN}"/>`).join("")}
  <path d="M752 78 L800 4 L848 78 Z" fill="${PARLC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M800 4 V-14" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  ${[744, 856].map((x) => `<path d="M${x - 8} 150 L${x} 118 L${x + 8} 150 Z" fill="${PARLC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}`); };
const CLOUD = (col = "#FFF6EC", cd = "#E8D2C8") => SV(300, 140, puffs("cl" + col.slice(1) + cd.slice(1), [[80, 90, 46], [150, 70, 58], [220, 88, 46], [120, 100, 36], [190, 104, 36]], col, cd, "#FFFFFF", 10));
const BIRD = () => SV(80, 40, `<path d="M4 24 Q22 4 40 22 Q58 4 76 24" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);

// ---------- the engineer: ONLY a silhouette bust (facing right) with a top hat, mutton-chop whiskers, a high collar and a bow tie, one hand at
// the chin (thinking); viewBox 320 x 460; groups <p>-hd head and hat (nods about 160 300), <p>-ar arm (about 110 450) ----------
const ENG = (p) => SV(320, 460, `<path d="M24 460 Q22 352 98 320 Q160 302 222 320 Q298 352 296 460 Z" fill="${SILD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M120 320 L160 396 L200 320" fill="none" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/><path d="M160 396 V460" stroke="${SILL}" stroke-width="5"/>
  <path d="M136 318 L160 342 L184 318 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M142 334 L160 344 L142 354 Z M178 334 L160 344 L178 354 Z" fill="${RED}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${rr(138, 266, 46, 60, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="M112 204 Q110 120 166 118 Q226 120 228 200 Q228 262 176 282 Q122 280 112 204 Z" fill="${SIL}" stroke="${K}" stroke-width="7"/>
  <path d="M226 190 Q252 204 232 222 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${puffs(`${p}-wh`, [[128, 236, 22], [140, 262, 20], [120, 212, 16], [158, 276, 16]], SILD, SILD, null, 8)}
  <path d="${rr(114, 18, 104, 104, 8)}" fill="${SILD}" stroke="${K}" stroke-width="7"/><path d="M118 92 H214" stroke="${RED}" stroke-width="10"/>
  <path d="${rr(86, 112, 160, 18, 9)}" fill="${SILD}" stroke="${K}" stroke-width="7"/><path d="M134 30 V84" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/></g>
  <g id="${p}-ar">${outl("M110 450 Q196 410 236 300", SILL, 42, 10)}<path d="${circ(238, 292, 26)}" fill="${SILL}" stroke="${K}" stroke-width="6"/></g>`);
// ---------- the idea bulb (a comic symbol): glass, filament, screw base, rays; viewBox 220 x 300; <p>-gw glow, <p>-ry rays ----------
const BULB2 = (p) => SV(220, 300, `<g id="${p}-ry">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.95 + i * 0.1375); return `<path d="M${f1(110 + 104 * Math.cos(a))} ${f1(104 + 104 * Math.sin(a))} L${f1(110 + 136 * Math.cos(a))} ${f1(104 + 136 * Math.sin(a))}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M${f1(110 + 104 * Math.cos(a))} ${f1(104 + 104 * Math.sin(a))} L${f1(110 + 136 * Math.cos(a))} ${f1(104 + 136 * Math.sin(a))}" stroke="${YEL}" stroke-width="8" stroke-linecap="round"/>`; }).join("")}</g>
  <path id="${p}-gw" d="${circ(110, 104, 92)}" fill="${BULB}" opacity=".35"/>
  <path d="M110 24 Q176 24 180 100 Q180 142 146 170 V196 H74 V170 Q40 142 40 100 Q44 24 110 24 Z" fill="${BULB}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M70 70 Q80 48 104 42" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
  <path d="M86 170 L94 120 Q110 100 126 120 L134 170" fill="none" stroke="${HEAT}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${rr(70, 194, 80, 60, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="8"/><path d="M72 214 H148 M72 234 H148" stroke="${STEELD}" stroke-width="6"/>
  <path d="M90 254 H130 L122 276 H98 Z" fill="${IRON}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

// ---------- a railway semaphore signal: lattice post, a red arm with a white stripe on a pivot (group <p>-arm, origin 196 150), the
// spectacle with red and green glasses, a lamp, a small ladder; viewBox 380 x 760 ----------
const RAILSIG = (p) => SV(380, 760, `<path d="M150 740 L168 110 H208 L226 740 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${Array.from({ length: 12 }, (_, i) => `<path d="M${170 - i * 1.2} ${150 + i * 50} L${206 + i * 1.2} ${175 + i * 50} M${206 + i * 1.2} ${150 + i * 50} L${170 - i * 1.2} ${175 + i * 50}" stroke="${IRONL}" stroke-width="5"/>`).join("")}
  <path d="M120 760 L130 716 H246 L256 760 Z" fill="${CABD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M232 250 V700 M262 250 V700" stroke="${K}" stroke-width="7"/>${Array.from({ length: 10 }, (_, i) => `<path d="M232 ${270 + i * 45} H262" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="${rr(150, 236, 76, 64, 10)}" fill="${IROND}" stroke="${K}" stroke-width="7"/><path id="${p}-lm" d="${circ(188, 268, 20)}" fill="${YEL}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(188, 96, 20)}" fill="${IRONL}" stroke="${K}" stroke-width="6"/><path d="M188 76 V56" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <g id="${p}-arm"><path d="${rr(196, 130, 180, 40, 8)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="M324 134 V166 M342 134 V166" stroke="#fff" stroke-width="12"/>
  <path d="M120 130 H186 V196 Q150 204 120 180 Z" fill="${IROND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${circ(140, 152, 13)}" fill="${LAMPR}" stroke="${K}" stroke-width="4"/><path d="${circ(162, 178, 11)}" fill="${LAMPG}" stroke="${K}" stroke-width="4"/>
  <path d="${circ(196, 150, 12)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>`);
// ---------- a small cute steam locomotive (facing right); viewBox 380 x 250; groups <p>-w0..2 wheels ----------
const LOCO = (p) => SV(380, 250, `<path d="${rr(20, 40, 110, 140, 12)}" fill="${CARRS[2][0]}" stroke="${K}" stroke-width="8"/><path d="${rr(8, 24, 134, 26, 10)}" fill="${CARRS[2][1]}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(40, 66, 70, 52, 8)}" fill="#FFE8B0" stroke="${K}" stroke-width="6"/>
  <path d="${rr(120, 86, 220, 96, 46)}" fill="${CARRS[2][0]}" stroke="${K}" stroke-width="8"/><path d="M160 92 V178 M220 90 V180 M280 92 V178" stroke="${BRASS}" stroke-width="7"/>
  <path d="M286 86 L282 30 H322 L318 86 Z" fill="${IRON}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(274, 20, 56, 16, 6)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(200, 78, 16)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="M340 160 L370 196 H330 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M20 184 H350" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
  ${WHEEL(`${p}-w0`, 78, 204, 38, RED)}${WHEEL(`${p}-w1`, 190, 210, 32, RED)}${WHEEL(`${p}-w2`, 280, 210, 32, RED)}
  <path d="M78 204 H280" stroke="${STEEL}" stroke-width="8" stroke-linecap="round"/>`);
const TRACK = () => SV(880, 100, `<path d="M0 64 H880" stroke="${K}" stroke-width="10"/>${Array.from({ length: 16 }, (_, i) => `<path d="${rr(10 + i * 55, 44, 34, 46, 5)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M0 40 H880" stroke="${K}" stroke-width="16"/><path d="M0 38 H880" stroke="${STEELL}" stroke-width="7"/>`);
const STEAM = (p, n = 4) => SV(300, 300, puffs(p, [[150, 250, 40], [120, 190, 48], [170, 140, 52], [130, 70, 56]].slice(0, n), "#F4F6FA", "#C8CEDC", "#FFFFFF", 10));

// ---------- the first traffic light: a tall cast-iron mast (dark green with gold rings), a lantern on top with a glass that shows red or green
// (groups <p>-lr red glass, <p>-lg green glass, <p>-lt the turning glass drum, <p>-gw glow), two semaphore arms on pivots (<p>-al left, origin
// 244 213; <p>-ar right, origin 276 213; 0 = horizontal = stop, +-45 = slanted = caution, +-90 = hanging down), optional lever at the base
// (<p>-lv, origin 330 800); viewBox 520 x 860 ----------
const MPIV = { al: "244 213", ar: "276 213", lv: "330 800", lt: "260 126" };
const MAST = (p, o = {}) => SV(520, 860, `<g id="${p}-gw"><path d="${circ(260, 126, 130)}" fill="${o.glow || LAMPR}" opacity=".18"/><path d="${circ(260, 126, 88)}" fill="${o.glow || LAMPR}" opacity=".25"/></g>
  <path d="M196 850 L206 790 H314 L324 850 Z" fill="${MASTD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${rr(212, 730, 96, 70, 10)}" fill="${MASTC}" stroke="${K}" stroke-width="8"/>
  <path d="M226 250 H294 L304 736 H216 Z" fill="${MASTC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M240 262 L236 724" stroke="${MASTL}" stroke-width="8" stroke-linecap="round"/>
  ${[330, 480, 630].map((y) => `<path d="${rr(214, y, 92, 18, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>`).join("")}
  ${o.lever ? `<g id="${p}-lv"><path d="M330 800 L398 700" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M330 800 L398 700" stroke="${STEEL}" stroke-width="8" stroke-linecap="round"/><path d="${circ(400, 697, 15)}" fill="${RED}" stroke="${K}" stroke-width="6"/></g>
  <path d="${rr(300, 780, 44, 40, 8)}" fill="${MASTD}" stroke="${K}" stroke-width="6"/><path d="${circ(330, 800, 9)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>` : ""}
  <path d="${rr(206, 196, 108, 60, 12)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="M216 214 H304" stroke="${BRASSL}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-al"><path d="${rr(44, 196, 204, 34, 10)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="${rr(70, 206, 140, 14, 7)}" fill="#fff"/><path d="${circ(244, 213, 13)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>
  <g id="${p}-ar"><path d="${rr(272, 196, 204, 34, 10)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="${rr(310, 206, 140, 14, 7)}" fill="#fff"/><path d="${circ(276, 213, 13)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>
  <path d="${rr(212, 168, 96, 30, 8)}" fill="${MASTD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(214, 72, 92, 100, 14)}" fill="${MASTD}" stroke="${K}" stroke-width="8"/>
  <g id="${p}-lt"><path id="${p}-lg" d="${rr(230, 86, 60, 74, 10)}" fill="${LAMPG}" stroke="${K}" stroke-width="5"/><path id="${p}-lr" d="${rr(230, 86, 60, 74, 10)}" fill="${o.off ? "#7A4A4A" : LAMPR}" stroke="${K}" stroke-width="5"/>
  <path d="M240 98 Q244 92 252 92" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></g>
  <path d="M206 76 Q260 18 314 76 Z" fill="${MASTC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(260, 24, 11)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/>`);

// ---------- the policeman: ONLY a silhouette (facing right) with the tall domed helmet (no badge), a belted tunic; one arm reaches forward to
// the lever (group <p>-ar, origin 120 150); viewBox 220 x 460 ----------
const COP = (p) => SV(220, 460, `<path d="${rr(64, 330, 34, 124, 12)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${rr(112, 330, 34, 124, 12)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="M60 146 Q104 130 150 146 L162 344 H50 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M54 272 H158" stroke="${K}" stroke-width="12"/><path d="${rr(96, 262, 22, 20, 4)}" fill="${STEEL}" stroke="${K}" stroke-width="4"/>
  ${[176, 208, 240].map((y) => `<path d="${circ(106, y, 5)}" fill="${STEEL}"/>`).join("")}
  <path d="${circ(106, 112, 30)}" fill="${SIL}" stroke="${K}" stroke-width="7"/><path d="M134 110 Q146 118 134 128 Z" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="M70 96 Q70 24 106 20 Q142 24 142 96 Z" fill="${SILD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(62, 90, 88, 14, 7)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(106, 16, 8)}" fill="${SILD}" stroke="${K}" stroke-width="5"/><path d="M86 40 Q92 30 102 28" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-ar">${outl("M120 160 Q176 220 204 250", SILL, 36, 10)}<path d="${circ(206, 252, 20)}" fill="${SILL}" stroke="${K}" stroke-width="6"/></g>`);

// ---------- the wall calendar: red binding with rings, a stack of sheets (grids of day boxes, no words); viewBox 380 x 440.
// The header carries the plate "1868" (HTML plate over the binding) ----------
const CALSHEET = (p, n = 0) => SV(320, 330, `<path d="${rr(6, 6, 308, 318, 14)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M6 60 H314" stroke="${PAPERD}" stroke-width="5"/>
  <path d="${rr(40, 18, 240, 28, 10)}" fill="${[SILL, TEAL, PURP][n % 3]}" opacity=".6"/>
  ${Array.from({ length: 30 }, (_, i) => `<path d="${rr(24 + (i % 6) * 46, 78 + Math.floor(i / 6) * 46, 36, 36, 6)}" fill="${i % 6 === 5 ? "#FFD6D0" : "#EEF0F6"}" stroke="${PAPERD}" stroke-width="3"/>`).join("")}
  <path d="${circ(24 + ((n * 4 + 2) % 6) * 46 + 18, 78 + ((n + 2) % 5) * 46 + 18, 24)}" fill="none" stroke="${RED}" stroke-width="6"/>`);
const CALBACK = () => SV(380, 440, `<path d="${rr(20, 60, 340, 370, 18)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="${rr(10, 14, 360, 92, 18)}" fill="${RED}" stroke="${K}" stroke-width="8"/>
  ${[80, 190, 300].map((x) => `<path d="${rr(x - 10, 0, 20, 40, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>`).join("")}`);

// ---------- the hourglass: wooden frame, glass, sand on top (<p>-st, shrinks) and below (<p>-sb, grows), a thin stream; viewBox 220 x 340 ----------
const HOURG = (p) => SV(220, 340, `<path d="M52 40 Q52 150 104 170 Q52 190 52 300 H168 Q168 190 116 170 Q168 150 168 40 Z" fill="#E6F4FF" stroke="${K}" stroke-width="8" stroke-linejoin="round" opacity=".95"/>
  <g id="${p}-st"><path d="M64 70 Q70 140 110 164 Q150 140 156 70 Z" fill="${GOLDB}" stroke="${GOLDD}" stroke-width="4"/></g>
  <path id="${p}-sr" d="M110 166 V292" stroke="${GOLDB}" stroke-width="5"/>
  <g id="${p}-sb"><path d="M62 296 Q110 224 158 296 Z" fill="${GOLDB}" stroke="${GOLDD}" stroke-width="4"/></g>
  <path d="M70 60 Q72 100 92 130" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(20, 14, 180, 30, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(20, 296, 180, 30, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
  <path d="M38 44 V296 M182 44 V296" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M38 44 V296 M182 44 V296" stroke="${WOODL}" stroke-width="8" stroke-linecap="round"/>`);

// ---------- the horse close-up (bust facing right): big eye (<p>-ew white, <p>-pu pupil), ears (<p>-er), mane, a bridle; viewBox 400 x 460 ----------
const HBUST = (p, o = {}) => { const [c, cd, cl, mn] = HORSES[o.v || 0];
  return SV(400, 460, `<path d="M20 460 Q30 300 110 230 L200 200 Q250 300 250 460 Z" fill="${c}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M70 420 Q90 320 140 270" fill="none" stroke="${cl}" stroke-width="12" stroke-linecap="round" opacity=".6"/>
  ${puffs(`${p}-mn`, [[120, 110, 30], [104, 160, 32], [92, 212, 32], [84, 266, 30], [80, 318, 28], [78, 368, 24]], mn, MANE3, null, 10)}
  <g id="${p}-er"><path d="M150 100 L140 20 L196 80 Z" fill="${c}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M154 82 L150 44 L178 76 Z" fill="${cd}"/></g>
  <path d="M130 100 Q196 60 254 100 L356 220 Q384 262 352 290 Q316 316 276 286 L150 212 Q106 170 130 100 Z" fill="${c}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="${ell(336, 256, 50, 38)}" fill="${cl}" stroke="${K}" stroke-width="7"/><path d="${ell(352, 244, 9, 6)}" fill="${K}"/><path d="M316 280 Q336 292 356 282" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  <path d="${ell(282, 190, 16, 9)}" fill="#FF8AA0" opacity=".6"/>
  <path d="M166 96 Q160 160 184 222 L292 212" fill="none" stroke="#5A3418" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${circ(184, 222, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <g id="${p}-ew"><path d="${circ(212, 140, 30)}" fill="#fff" stroke="${K}" stroke-width="7"/><g id="${p}-pu"><path d="${circ(218, 142, 15)}" fill="${K}"/><path d="${circ(224, 134, 5)}" fill="#fff"/></g></g>
  <path id="${p}-br" d="M184 104 Q210 92 238 104" fill="none" stroke="${MANE3}" stroke-width="9" stroke-linecap="round"/>`); };

// ---------- an old motor car around 1886 (generic, NO brand): big spoked wheels, a carriage-like body with a tufted bench, a tiller,
// a brass lamp, a driver silhouette with a cap and goggles; o.ghost: a dashed white outline only; viewBox 560 x 360; wheels <p>-w0 / <p>-w1 ----------
const CAR = (p, o = {}) => { const g = !!o.ghost;
  const F = (c) => (g ? "none" : c), S = g ? `stroke="#fff" stroke-dasharray="18 14"` : `stroke="${K}"`;
  const wheel = (id, cx, cy, r) => g ? `<path d="${circ(cx, cy, r)}" fill="none" ${S} stroke-width="10"/>` : WHEEL(id, cx, cy, r, IRONL);
  return SV(560, 360, `${g ? "" : `<g id="${p}-dr"><path d="M196 150 Q200 100 232 96 Q264 100 268 150 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${circ(232, 80, 22)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M208 70 Q232 50 256 70 L262 78 H204 Z" fill="${SILD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${rr(226, 76, 32, 14, 7)}" fill="${STEEL}" stroke="${K}" stroke-width="4"/>
  <path d="M262 124 Q300 112 322 122" fill="none" stroke="${SILL}" stroke-width="16" stroke-linecap="round"/></g>`}
  <path d="M322 124 L352 214" ${S} stroke-width="9" stroke-linecap="round"/><path d="M306 120 H338" ${S} stroke-width="9" stroke-linecap="round"/>
  <path d="M150 100 Q150 80 170 80 H196 Q212 80 212 100 V170 H150 Z" fill="${F(VELV)}" ${S} stroke-width="7" stroke-linejoin="round"/>
  ${g ? "" : `<path d="M160 100 H204 M160 130 H204" stroke="${VELVD}" stroke-width="5"/>`}
  <path d="M70 170 H420 Q470 170 476 216 L480 240 H60 Q48 204 70 170 Z" fill="${F(CARRS[1][0])}" ${S} stroke-width="8" stroke-linejoin="round"/>
  ${g ? "" : `<path d="M84 190 H460" stroke="${BRASS}" stroke-width="6"/><path d="${rr(100, 196, 120, 30, 8)}" fill="none" stroke="${CARRS[1][2]}" stroke-width="5"/>`}
  <path d="M420 170 Q440 120 470 118" fill="none" ${S} stroke-width="8" stroke-linecap="round"/>
  <g id="${p}-lp"><path d="${rr(440, 132, 44, 38, 8)}" fill="${F(BRASS)}" ${S} stroke-width="6"/><path d="${circ(486, 151, 12)}" fill="${F(BULB)}" ${S} stroke-width="5"/></g>
  <path d="M40 250 H500" ${S} stroke-width="12" stroke-linecap="round"/>
  ${wheel(`${p}-w0`, 130, 276, 74)}${wheel(`${p}-w1`, 420, 292, 58)}
  ${g ? "" : `<path d="${rr(20, 236, 30, 14, 5)}" fill="${IRON}" stroke="${K}" stroke-width="5"/>`}`); };
const CARPIV = { w0: "130 276", w1: "420 292" };

// ---------- the modern traffic light (generic, no brand): housing with visors, red lit (<p>-r), amber (<p>-y), green (<p>-g) dim; a pole;
// viewBox 240 x 780 ----------
const TLIGHT = (p) => SV(240, 780, `<path d="${rr(100, 400, 40, 380, 12)}" fill="${IRONL}" stroke="${K}" stroke-width="8"/><path d="M112 410 V770" stroke="${CABL}" stroke-width="6"/>
  <path d="${rr(34, 14, 172, 400, 30)}" fill="#2A2E3A" stroke="${K}" stroke-width="9"/><path d="M54 30 V396" stroke="#3E4456" stroke-width="8" stroke-linecap="round"/>
  ${[[90, "r", RED, "#6A2A2A"], [212, "y", AMBER, "#6A5020"], [334, "g", GREEN, "#1E5A36"]].map(([y, k, on, off]) => `<path d="${circ(120, y, 48)}" fill="#14161E" stroke="${K}" stroke-width="6"/>
  <path id="${p}-${k}0" d="${circ(120, y, 40)}" fill="${off}"/><path id="${p}-${k}" d="${circ(120, y, 40)}" fill="${on}" opacity="${k === "r" ? 1 : 0}"/>
  <path d="M74 ${y - 30} Q120 ${y - 70} 166 ${y - 30} L176 ${y - 48} Q120 ${y - 92} 64 ${y - 48} Z" fill="#20242E" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}
  <path d="M96 66 Q104 56 116 56" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`);
// the waiting display: a dark box with 8 segments that light up one after another (<p>-b0..7) and a small hourglass icon; viewBox 460 x 170
const WAITBOX = (p) => SV(460, 170, `<path d="${rr(8, 8, 444, 154, 24)}" fill="#2A2E3A" stroke="${K}" stroke-width="9"/>
  <path d="M40 46 H80 L62 84 L80 122 H40 L58 84 Z" fill="none" stroke="${YEL}" stroke-width="7" stroke-linejoin="round"/>
  ${Array.from({ length: 8 }, (_, i) => `<path d="${rr(104 + i * 41, 50, 32, 70, 8)}" fill="#3E4456"/><path id="${p}-b${i}" d="${rr(104 + i * 41, 50, 32, 70, 8)}" fill="${YEL}" opacity="0"/>`).join("")}`);
const EXCL = (col = YEL) => SV(60, 140, `<path d="M18 10 H42 L36 92 H24 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(30, 118, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const MOON = () => SV(200, 200, `<path d="${circ(100, 100, 70)}" fill="#FFF3C4" stroke="${K}" stroke-width="8"/><path d="${circ(76, 80, 14)}" fill="#EAD9A0"/><path d="${circ(118, 124, 18)}" fill="#EAD9A0"/><path d="${circ(124, 70, 8)}" fill="#EAD9A0"/>`);

// ---------- small extra drawings for the scenes ----------
const flipSV = (svg, w) => svg.replace(/^(<svg[^>]*>)/, `$1<g transform="translate(${w} 0) scale(-1 1)">`).replace(/<\/svg>$/, "</g></svg>");
// a rider: ONLY a silhouette with a top hat on a cute horse; viewBox 300 x 380; horse groups <p>-h-*, rider <p>-rd (bobs)
const RIDER = (p) => SV(300, 380, `${nest(0, 80, 300, 300, 300, 300, HORSESV(`${p}-h`, { v: 2 }))}
  <g id="${p}-rd"><path d="M104 196 Q100 150 128 122 Q150 112 166 124 Q178 152 170 200 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M120 196 Q130 250 116 268" stroke="${K}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M120 196 Q130 250 116 268" stroke="${SIL}" stroke-width="14" stroke-linecap="round" fill="none"/>
  <path d="${circ(146, 98, 22)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${rr(126, 34, 40, 50, 4)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${rr(114, 78, 64, 10, 5)}" fill="${SILD}" stroke="${K}" stroke-width="5"/>
  <path d="M130 70 H162" stroke="${RED}" stroke-width="6"/>${outl("M160 140 Q196 160 222 150", SILL, 20, 8)}<path d="M222 150 L246 140" stroke="${K}" stroke-width="4"/></g>`);
// a thought bubble (cloud) with a dashed "ghost" car inside and a "?"; viewBox 500 x 340
const THINK = (p) => SV(500, 340, `${puffs(`${p}-cl`, [[110, 150, 80], [200, 110, 92], [310, 110, 92], [400, 150, 80], [260, 200, 96], [150, 210, 70], [370, 210, 70]], "#FFFFFF", "#DCE4F2", null, 10)}
  <path d="${circ(60, 300, 22)}" fill="#fff" stroke="${K}" stroke-width="8"/><path d="${circ(24, 330, 12)}" fill="#fff" stroke="${K}" stroke-width="6"/>
  <g id="${p}-gc">${nest(100, 70, 280, 180, 560, 360, CAR(`${p}-gcar`, { ghost: true }).replace(/#fff/g, SIL).replace(/stroke-width="(\d+)"/g, (m, w) => `stroke-width="${+w + 6}"`))}</g>
  <g id="${p}-q">${nest(388, 60, 70, 98, 100, 140, QM())}</g>`);
const cartSet = (p) => `      gsap.set("#${p}-c0", { svgOrigin: "${HC.w0}" }); gsap.set("#${p}-c1", { svgOrigin: "${HC.w1}" });
${horseSet(`${p}-h`)}`;
const horseSet = (hp) => `      gsap.set("#${hp}-hd", { svgOrigin: "${HPIV.hd}" }); gsap.set("#${hp}-lf", { svgOrigin: "${HPIV.lf}" }); gsap.set("#${hp}-lb", { svgOrigin: "${HPIV.lb}" }); gsap.set("#${hp}-tl", { svgOrigin: "${HPIV.tl}" });`;
// a cheerful trot in place: legs swing, head nods, tail swishes (every loop over whole periods, ends in the start pose)
const horseLoop = (hp, t0, d, per = 0.5, a = 1) => `${loopKF(`#${hp}-lf`, `{ rotation: [0, ${9 * a}, 0, ${-9 * a}, 0] }`, t0, d, per)}
${loopKF(`#${hp}-lb`, `{ rotation: [0, ${-9 * a}, 0, ${9 * a}, 0] }`, t0, d, per)}
${loopKF(`#${hp}-hd`, `{ rotation: [0, ${-5 * a}, 0] }`, t0, d, per / 2)}
${loopKF(`#${hp}-tl`, "{ rotation: [0, 12, 0, -8, 0] }", t0, d, per * 1.4)}`;
const spin = (sel, t0, d, turns) => `      tl.fromTo("${sel}", { rotation: 0 }, { rotation: ${turns * 360}, duration: ${d}, ease: "none", immediateRender: true }, ${t0});`;
const cartLoop = (p, t0, d, turns = 1, per = 0.5, a = 1) => `${spin(`#${p}-c0`, t0, d, turns)}
${spin(`#${p}-c1`, t0, d, f2(turns * 1.27))}
${horseLoop(`${p}-h`, t0, d, per, a)}`;

// ================= HOOK picture (frame 0 = thumbnail motif): the mast with its arms out and the red gas lantern, a cute horse with a
// carriage in front of it, a "?" over the horse =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-ms`, cls, 100, 790, 410, 678, MAST(`${p}-ms`), "50% 100%")}
${box(`${p}-ca`, cls, 370, 1080, 610, 325, HCART(`${p}-ca`, { c: 1, v: 0 }), "50% 100%")}
${box(`${p}-q0`, cls, 860, 930, 90, 126, QM(), "50% 100%")}
${SPARKS(p, [[580, 900], [130, 1040], [800, 980]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["ms", "ms-gw", "ca", "ca-h-hd", "ca-h-lf", "ca-h-lb", "ca-h-tl", "q0", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
${cartSet(`${p}-ca`)}
      gsap.set("#${p}-ms-gw", { svgOrigin: "${MPIV.lt}" });`;
// the horse nods, swishes its tail and lifts a hoof, the "?" wobbles, the lantern glows; every loop ends in the frame-0 state
const hookAnim = (p, d) => `${loopKF(`#${p}-ca-h-hd`, "{ rotation: [0, -6, 0] }", 0, d, 0.65)}
${loopKF(`#${p}-ca-h-tl`, "{ rotation: [0, 14, 0, -8, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-ca-h-lf`, "{ rotation: [0, 10, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-q0`, "{ rotation: [0, 10, 0, -10, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-ms-gw`, "{ scale: [1, 1.12, 1] }", 0, d, 0.65)}
${loopKF(`#${p}-ca`, "{ y: [0, -4, 0] }", 0, d, 0.65)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Ampelmast mit roter Gaslaterne, Pferd mit Kutsche, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= PARLAMENT: London at sunset - the parliament silhouette with the clock tower, clouds drift, birds, a small carriage (c02) =================
{
  const p = "parlament";
  const [s, d] = S(p);
  scenes.push(scene(p, "London: Parlaments-Silhouette mit Uhrturm, Wolken, kleine Kutsche", s, d, "",
    `${box("parlament-k0", "parlament-stk", 140, 640, 240, 112, CLOUD())}
${box("parlament-k1", "parlament-stk", 520, 680, 200, 93, CLOUD("#FFE9DA", "#E8C4B8"))}
${box("parlament-pa", "parlament-stk", 110, 730, 860, 523, PARL("parlament-pa"), "50% 100%")}
${box("parlament-b0", "", 420, 800, 70, 35, BIRD())}${box("parlament-b1", "", 500, 760, 56, 28, BIRD())}
${box("parlament-ca", "parlament-stk", 140, 1266, 300, 160, HCART("parlament-ca", { c: 0, v: 1 }), "50% 100%")}`,
    `      gsap.set("#parlament-pa-hh", { svgOrigin: "800 214" }); gsap.set("#parlament-pa-hm", { svgOrigin: "800 214" });
${cartSet("parlament-ca")}
${pop("#parlament-pa", 0, 0.9, 0.24, 0, 20)}${pop("#parlament-ca", 0.05, 0.85, 0.24, 0, 16)}
      tl.to("#parlament-pa-hm", { rotation: 360, duration: ${f2(d - 0.1)}, ease: "none" }, 0); tl.to("#parlament-pa-hh", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#parlament-k0", { x: 0 }, { x: 40, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#parlament-k1", { x: 0 }, { x: -36, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#parlament-ca", { x: 0 }, { x: 150, duration: ${d}, ease: "none", immediateRender: true }, 0);
${cartLoop("parlament-ca", 0, d, 2, 0.45)}
${[0, 1].map((i) => `      tl.fromTo("#parlament-b${i}", { x: 0, y: 0 }, { x: ${i ? 90 : 120}, y: ${i ? -20 : -30}, duration: ${d}, ease: "none", immediateRender: true }, 0);
${loopKF(`#parlament-b${i}`, "{ scaleY: [1, 0.5, 1] }", 0, d, 0.3 + i * 0.05)}`).join("\n")}`));
}

// ================= CHAOS: two carriages crosswise, the horses neigh ("!"), pedestrians hop aside, top hats fly (c03) =================
{
  const p = "chaos";
  const [s, d] = S(p);
  const HATS = [[230, 980, -30], [470, 930, 25], [800, 880, -20]];
  scenes.push(scene(p, "Chaos: Kutschen kreuz und quer, Huete fliegen, Pferde wiehern", s, d, "",
    `${box("chaos-a", "chaos-stk", 120, 700, 440, 235, HCART("chaos-a", { c: 0, v: 0 }), "50% 50%")}
${box("chaos-b", "chaos-stk", 500, 1040, 460, 245, flipSV(HCART("chaos-b", { c: 2, v: 1 }), 600), "50% 50%")}
${box("chaos-p0", "chaos-stk", 150, 1110, 100, 267, PERSON("chaos-p0", { hat: "top" }), "50% 100%")}
${box("chaos-p1", "chaos-stk", 300, 1150, 96, 256, PERSON("chaos-p1", { hat: "bonnet", col: "#5A3A6E", cl: "#8A6AA8" }), "50% 100%")}
${HATS.map(([x, y], i) => box(`chaos-h${i}`, "chaos-stk", x - 40, y - 36, 80, 72, FHAT(i === 1 ? "#4A2E1E" : SIL))).join("\n")}
${box("chaos-e0", "chaos-stk", 560, 700, 44, 102, EXCL())}${box("chaos-e1", "chaos-stk", 470, 1060, 44, 102, EXCL("#fff"))}`,
    `      gsap.set("#chaos-a", { rotation: -14 }); gsap.set("#chaos-b", { rotation: 12 });
${cartSet("chaos-a")}
${cartSet("chaos-b")}
      tl.fromTo("#chaos-a", { scale: 0.88 }, { scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#chaos-b", { scale: 0.88 }, { scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.03);
${loopKF("#chaos-a", "{ rotation: [-14, -11, -14, -17, -14] }", 0.25, f2(d - 0.35), 0.5)}
${loopKF("#chaos-b", "{ rotation: [12, 15, 12, 9, 12] }", 0.25, f2(d - 0.35), 0.55)}
${loopKF("#chaos-a-h-hd", "{ rotation: [0, -14, 0] }", 0.1, f2(d - 0.2), 0.45)}
${loopKF("#chaos-b-h-hd", "{ rotation: [0, -12, 0] }", 0.15, f2(d - 0.25), 0.5)}
${horseLoop("chaos-a-h", 0.1, f2(d - 0.2), 0.3, 1.4)}
${horseLoop("chaos-b-h", 0.1, f2(d - 0.2), 0.34, 1.4)}
${[0, 1].map((i) => `${loopKF(`#chaos-p${i}`, `{ y: [0, ${i ? -26 : -34}, 0], rotation: [0, ${i ? 6 : -6}, 0] }`, f2(0.05 + i * 0.1), f2(d - 0.2 - i * 0.1), 0.42)}`).join("\n")}
${HATS.map(([, , r], i) => `      tl.fromTo("#chaos-h${i}", { y: 40, rotation: 0 }, { y: -70, rotation: ${r * 8}, duration: 0.7, ease: "power2.out", immediateRender: true }, ${f2(0.05 + i * 0.12)});
      tl.to("#chaos-h${i}", { y: 20, rotation: ${r * 14}, duration: ${f2(d - 0.9 - i * 0.12)}, ease: "sine.inOut" }, ${f2(0.75 + i * 0.12)});`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#chaos-e${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.2 + i * 0.25)});
${loopKF(`#chaos-e${i}`, "{ rotation: [0, 12, 0, -12, 0] }", f2(0.45 + i * 0.25), f2(d - 0.55 - i * 0.25), 0.4)}`).join("\n")}`));
}

// ================= GEWUSEL: a busy row - pedestrians with top hats behind, a carriage and a rider in front, all bustling (c04) =================
{
  const p = "gewusel";
  const [s, d] = S(p);
  const PP = [[150, 820, "top", SIL], [330, 840, "bonnet", "#5A3A6E"], [560, 820, "bowler", "#3A2E4E"], [780, 830, "top", "#2E3A5E"]];
  scenes.push(scene(p, "Gewusel: Kutsche, Reiter, Fussgaenger mit Zylinder", s, d, "",
    `${PP.map(([x, y, h, c], i) => box(`gewusel-p${i}`, "gewusel-stk", x, y, 84, 224, PERSON(`gewusel-p${i}`, { hat: h, col: c, cl: h === "bonnet" ? "#8A6AA8" : SILL, cane: i === 3 }), "50% 100%")).join("\n")}
${box("gewusel-ca", "gewusel-stk", 100, 1110, 520, 277, HCART("gewusel-ca", { c: 1, v: 2 }), "50% 100%")}
${box("gewusel-rd", "gewusel-stk", 650, 1030, 292, 370, RIDER("gewusel-rd"), "50% 100%")}`,
    `${cartSet("gewusel-ca")}
${horseSet("gewusel-rd-h")}
${pop("#gewusel-ca", 0, 0.88, 0.22, 0, 18)}${pop("#gewusel-rd", 0.03, 0.88, 0.22, 0, 18)}
${PP.map((_, i) => `${pop(`#gewusel-p${i}`, f2(0.02 * i), 0.85, 0.22, 0, 14)}
${loopKF(`#gewusel-p${i}`, "{ y: [0, -10, 0] }", 0.25, f2(d - 0.35), 0.32 + i * 0.03)}
${PP[i][2] === "bonnet" ? loopKF(`#gewusel-p${i}`, "{ rotation: [0, 3, 0, -3, 0] }", 0.25, f2(d - 0.35), 0.64) : `      gsap.set(["#gewusel-p${i}-l0", "#gewusel-p${i}-l1"], { svgOrigin: "60 240" });
${loopKF(`#gewusel-p${i}-l0`, "{ rotation: [0, 14, 0, -14, 0] }", 0.25, f2(d - 0.35), 0.64 + i * 0.06)}
${loopKF(`#gewusel-p${i}-l1`, "{ rotation: [0, -14, 0, 14, 0] }", 0.25, f2(d - 0.35), 0.64 + i * 0.06)}`}
      tl.fromTo("#gewusel-p${i}", { x: 0 }, { x: ${[24, -20, 26, -18][i]}, duration: ${d}, ease: "none", immediateRender: true }, 0);`).join("\n")}
${cartLoop("gewusel-ca", 0.2, f2(d - 0.3), 2, 0.4)}
${horseLoop("gewusel-rd-h", 0.2, f2(d - 0.3), 0.36)}
${loopKF("#gewusel-rd-rd", "{ y: [0, -8, 0] }", 0.2, f2(d - 0.3), 0.36)}
${loopKF("#gewusel-ca", "{ y: [0, -5, 0] }", 0.2, f2(d - 0.3), 0.4)}`));
}

// ================= INGENIEUR: the railway engineer (silhouette with a top hat) thinks, an idea bulb lights up, name plate (c05) =================
{
  const p = "ingenieur";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ingenieur-Silhouette mit Zylinder, Gluehbirne, Namensschild John Peake Knight", s, d, "",
    `${box("ingenieur-en", "ingenieur-stk", 250, 790, 340, 489, ENG("ingenieur-en"), "50% 100%")}
${box("ingenieur-bu", "ingenieur-stk", 620, 770, 190, 259, BULB2("ingenieur-bu"), "50% 100%")}
${plate("ingenieur-pl", 190, 1288, 700, 112, "John Peake Knight", 76, `background:${CREAM};`, K)}
${SPARKS(p, [[180, 880], [900, 1120]], 40)}`,
    `      gsap.set("#ingenieur-en-hd", { svgOrigin: "160 300" }); gsap.set("#ingenieur-en-ar", { svgOrigin: "110 450" }); gsap.set("#ingenieur-bu-ry", { svgOrigin: "110 104" }); gsap.set("#ingenieur-bu-gw", { svgOrigin: "110 104" });
${pop("#ingenieur-en", 0, 0.88, 0.24, 0, 22)}
${popWhole("#ingenieur-bu", 0.3, -10, 0)}
      tl.fromTo("#ingenieur-bu-ry", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.5);
${loopKF("#ingenieur-bu-ry", "{ scale: [1, 1.1, 1] }", 0.75, f2(d - 0.85), 0.5)}
${loopKF("#ingenieur-bu-gw", "{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }", 0.75, f2(d - 0.85), 0.5)}
${loopKF("#ingenieur-bu", "{ y: [0, -10, 0] }", 0.6, f2(d - 0.7), 0.7)}
${popWhole("#ingenieur-pl", 0.2, -4, 0)}
${loopKF("#ingenieur-en-hd", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#ingenieur-en-ar", "{ rotation: [0, -4, 0] }", 0.3, f2(d - 0.4), 0.4)}
${loopKF("#ingenieur-pl", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0.5, f2(d - 0.6), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= BAHN: a railway signal whose arm goes up and down, a little steam engine puffs on the track (c06) =================
{
  const p = "bahn";
  const [s, d] = S(p);
  scenes.push(scene(p, "Bahnsignal mit Arm, kleine Dampflok auf Gleis", s, d, "",
    `${box("bahn-st0", "bahn-stk", 330, 930, 150, 150, STEAM("bahn-st0p", 3), "50% 100%")}
${box("bahn-st1", "bahn-stk", 250, 760, 190, 190, STEAM("bahn-st1p", 4), "50% 100%")}
${box("bahn-sg", "bahn-stk", 600, 645, 300, 600, RAILSIG("bahn-sg"), "50% 100%")}
${box("bahn-tr", "bahn-stk", 100, 1300, 880, 100, TRACK())}
${box("bahn-lo", "bahn-stk", 110, 1090, 380, 250, LOCO("bahn-lo"), "50% 100%")}`,
    `      gsap.set("#bahn-sg-arm", { svgOrigin: "196 150" }); ["w0", "w1", "w2"].forEach((w, i) => gsap.set("#bahn-lo-" + w, { svgOrigin: ["78 204", "190 210", "280 210"][i] }));
${pop("#bahn-sg", 0, 0.9, 0.24, 0, 20)}${pop("#bahn-lo", 0.04, 0.88, 0.24, 0, 16)}
      tl.fromTo("#bahn-sg-arm", { rotation: 0 }, { keyframes: { rotation: [0, -40, -40, 0, 0, -40] }, duration: ${f2(d - 0.4)}, ease: "power2.inOut", immediateRender: true }, 0.25);
${["w0", "w1", "w2"].map((w, i) => spin(`#bahn-lo-${w}`, 0, d, i ? 2.4 : 2)).join("\n")}
${loopKF("#bahn-lo", "{ y: [0, -5, 0], scaleY: [1, 0.98, 1] }", 0.2, f2(d - 0.3), 0.3)}
${[0, 1].map((i) => `      tl.fromTo("#bahn-st${i}", { y: 40, scale: 0.6, opacity: 0.4 }, { y: -60, scale: 1.05, opacity: 1, duration: ${f2(d * 0.7)}, ease: "sine.out", immediateRender: true }, ${f2(i * 0.3)});`).join("\n")}
${loopKF("#bahn-sg-lm", "{ opacity: [1, 0.6, 1] }", 0.3, f2(d - 0.4), 0.5)}`));
}

// ================= MAST: the tall mast - its two arms fold out from the mast (c07) =================
{
  const p = "mast";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hoher Mast, zwei Arme klappen aus", s, d, "",
    `${box("mast-ms", "mast-stk", 300, 620, 480, 794, MAST("mast-ms", { off: true }), "50% 100%")}
${SPARKS(p, [[330, 870], [750, 870], [180, 1200], [900, 1250]], 44)}`,
    `      gsap.set("#mast-ms-al", { svgOrigin: "${MPIV.al}" }); gsap.set("#mast-ms-ar", { svgOrigin: "${MPIV.ar}" }); gsap.set("#mast-ms-gw", { opacity: 0 });
${pop("#mast-ms", 0, 0.92, 0.24, 0, 20)}
      tl.fromTo("#mast-ms-al", { rotation: -90 }, { rotation: 0, duration: 0.4, ease: "back.out(1.8)", immediateRender: true }, 0.45);
      tl.fromTo("#mast-ms-ar", { rotation: 90 }, { rotation: 0, duration: 0.4, ease: "back.out(1.8)", immediateRender: true }, 0.6);
${loopKF("#mast-ms-al", "{ rotation: [0, -5, 0] }", 1.1, f2(d - 1.2), 0.5)}
${loopKF("#mast-ms-ar", "{ rotation: [0, 5, 0] }", 1.15, f2(d - 1.25), 0.5)}
${loopKF("#mast-ms", "{ scaleY: [1, 1.01, 1] }", 0.3, f2(d - 0.4), 0.7)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#mast-s${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(i < 2 ? 0.85 + i * 0.15 : 0.2 + i * 0.1)});
${loopKF(`#mast-s${i}`, "{ rotation: [0, 45, 90], scale: [1, 0.6, 1] }", f2(1.2 + i * 0.05), f2(d - 1.3 - i * 0.05), 0.7)}`).join("\n")}`));
}

// ================= STOPP: arms out (horizontal) - the carriage rolls up and stops in front of the mast (c08) =================
const mastSet = (m) => `      gsap.set("#${m}-al", { svgOrigin: "${MPIV.al}" }); gsap.set("#${m}-ar", { svgOrigin: "${MPIV.ar}" }); gsap.set("#${m}-gw", { svgOrigin: "${MPIV.lt}" }); gsap.set("#${m}-lt", { svgOrigin: "${MPIV.lt}" });`;
{
  const p = "stopp";
  const [s, d] = S(p);
  scenes.push(scene(p, "Arme waagerecht: Kutsche haelt", s, d, "",
    `${box("stopp-ms", "stopp-stk", 470, 640, 440, 728, MAST("stopp-ms", { off: true }), "50% 100%")}
${box("stopp-ca", "stopp-stk", 100, 1130, 500, 267, HCART("stopp-ca", { c: 2, v: 0 }), "50% 100%")}
${box("stopp-e0", "stopp-stk", 520, 1000, 44, 102, EXCL("#fff"))}
${SPARKS(p, [[500, 820], [880, 820]], 44)}`,
    `${mastSet("stopp-ms")}
${cartSet("stopp-ca")}
      gsap.set("#stopp-ms-gw", { opacity: 0 });
${pop("#stopp-ms", 0, 0.92, 0.22, 0, 16)}
      tl.fromTo("#stopp-ms-al", { rotation: -20 }, { rotation: 0, duration: 0.25, ease: "back.out(2.5)", immediateRender: true }, 0);
      tl.fromTo("#stopp-ms-ar", { rotation: 20 }, { rotation: 0, duration: 0.25, ease: "back.out(2.5)", immediateRender: true }, 0);
      // the carriage rolls in and stops dead, the horse leans back, then everybody waits
      tl.fromTo("#stopp-ca", { x: -20 }, { x: 60, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#stopp-ca-c0", { rotation: 0 }, { rotation: 160, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#stopp-ca-c1", { rotation: 0 }, { rotation: 200, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#stopp-ca", { keyframes: { rotation: [0, -3, 1.5, 0] }, duration: 0.4, ease: "none" }, 0.5);
      tl.to("#stopp-ca-h-hd", { keyframes: { rotation: [0, 10, -4, 0] }, duration: 0.5, ease: "none" }, 0.5);
      tl.to("#stopp-ca-h-lf", { keyframes: { rotation: [0, -14, 0] }, duration: 0.4, ease: "none" }, 0.5);
      tl.fromTo("#stopp-e0", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, 0.55);
${loopKF("#stopp-e0", "{ rotation: [0, 10, 0, -10, 0] }", 0.8, f2(d - 0.9), 0.5)}
${loopKF("#stopp-ca-h-tl", "{ rotation: [0, 12, 0, -8, 0] }", 0.9, f2(d - 1.0), 0.6)}
${loopKF("#stopp-ca-h-hd", "{ rotation: [0, -4, 0] }", 1.0, f2(d - 1.1), 0.45)}
${loopKF("#stopp-ms-al", "{ rotation: [0, -3, 0] }", 0.3, f2(d - 0.4), 0.4)}
${loopKF("#stopp-ms-ar", "{ rotation: [0, 3, 0] }", 0.3, f2(d - 0.4), 0.4)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= VORSICHT: arms slanted - the carriage rolls past slowly, the horse on tiptoes (c09) =================
{
  const p = "vorsicht";
  const [s, d] = S(p);
  scenes.push(scene(p, "Arme schraeg: Kutsche faehrt langsam", s, d, "",
    `${box("vorsicht-ms", "vorsicht-stk", 110, 640, 440, 728, MAST("vorsicht-ms", { off: true }), "50% 100%")}
${box("vorsicht-ca", "vorsicht-stk", 420, 1140, 480, 256, HCART("vorsicht-ca", { c: 0, v: 1 }), "50% 100%")}
${SPARKS(p, [[600, 760], [930, 980]], 40)}`,
    `${mastSet("vorsicht-ms")}
${cartSet("vorsicht-ca")}
      gsap.set("#vorsicht-ms-gw", { opacity: 0 });
${pop("#vorsicht-ms", 0, 0.92, 0.22, 0, 16)}${pop("#vorsicht-ca", 0.03, 0.9, 0.22, 0, 14)}
      tl.fromTo("#vorsicht-ms-al", { rotation: 0 }, { rotation: -45, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.05);
      tl.fromTo("#vorsicht-ms-ar", { rotation: 0 }, { rotation: 45, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.05);
      tl.fromTo("#vorsicht-ca", { x: 0 }, { x: 68, duration: ${d}, ease: "none", immediateRender: true }, 0);
${cartLoop("vorsicht-ca", 0, d, 0.5, 0.9, 0.6)}
${loopKF("#vorsicht-ca", "{ y: [0, -4, 0] }", 0, d, 0.9)}
${loopKF("#vorsicht-ms-al", "{ rotation: [-45, -49, -45] }", 0.5, f2(d - 0.6), 0.6)}
${loopKF("#vorsicht-ms-ar", "{ rotation: [45, 49, 45] }", 0.5, f2(d - 0.6), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= NACHT: night - the gas lantern on the mast lights up, the moon, stars (c10) =================
{
  const p = "nacht";
  const [s, d] = S(p);
  scenes.push(scene(p, "Nacht: Gaslaterne am Mast leuchtet, Mond", s, d, "",
    `${box("nacht-mo", "nacht-stk", 780, 660, 160, 160, MOON())}
${box("nacht-ms", "nacht-stk", 170, 640, 480, 794, MAST("nacht-ms", { glow: HEATL }), "50% 100%")}
${SPARKS(p, [[720, 900], [880, 1060], [140, 1100]], 40)}`,
    `${mastSet("nacht-ms")}
${pop("#nacht-ms", 0, 0.92, 0.22, 0, 16)}${pop("#nacht-mo", 0.05, 0.85, 0.22, 0, 12)}
      // the lantern is dark at the cut, then the gas flame comes on and it glows
      tl.fromTo("#nacht-ms-gw", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.3);
      tl.fromTo("#nacht-ms-lr", { opacity: 0.35 }, { opacity: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, 0.3);
${loopKF("#nacht-ms-gw", "{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }", 0.65, f2(d - 0.75), 0.4)}
${loopKF("#nacht-mo", "{ rotation: [0, 6, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#nacht-ms-al", "{ rotation: [0, -2, 0] }", 0.3, f2(d - 0.4), 0.6)}
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= ROTGRUEN: the lantern close up - its glass drum turns: red, green, red, green (c11) =================
{
  const p = "rotgruen";
  const [s, d] = S(p);
  const SW = [[0.45, "g"], [0.95, "r"], [1.4, "g"]];
  scenes.push(scene(p, "Laterne dreht sich: rot und gruen", s, d, "",
    `${box("rotgruen-ms", "rotgruen-stk", 268, 530, 543, 898, MAST("rotgruen-ms"), "50% 100%")}
${SPARKS(p, [[200, 700], [880, 700], [160, 1000], [920, 1000]], 48)}`,
    `${mastSet("rotgruen-ms")}
${pop("#rotgruen-ms", 0, 0.92, 0.22, 0, 0)}
      gsap.set("#rotgruen-ms-lg", { opacity: 1 }); gsap.set("#rotgruen-ms-lr", { opacity: 1 });
${SW.map(([t, c]) => `      tl.to("#rotgruen-ms-lt", { keyframes: { scaleX: [1, 0.05, 1] }, duration: 0.16, ease: "none" }, ${f2(t - 0.08)});
      tl.set("#rotgruen-ms-lr", { opacity: ${c === "r" ? 1 : 0} }, ${t}); tl.set("#rotgruen-ms-gw path", { fill: "${c === "r" ? LAMPR : LAMPG}" }, ${t});
      tl.fromTo("#rotgruen-ms-gw", { scale: 0.85 }, { scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, ${t});`).join("\n")}
      tl.set("#rotgruen-ms-gw path", { fill: "${LAMPR}" }, 0);
${loopKF("#rotgruen-ms", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.25, f2(d - 0.35), 0.9)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`, { kb: false }));
}

// ================= POLIZIST: the policeman (silhouette with the helmet) pulls the lever at the mast's base, the arms move (c12) =================
{
  const p = "polizist";
  const [s, d] = S(p);
  const PULL = [0.35, 1.25];
  scenes.push(scene(p, "Polizisten-Silhouette mit Helm am Hebel", s, d, "",
    `${box("polizist-ms", "polizist-stk", 300, 610, 440, 728, MAST("polizist-ms", { lever: true }), "50% 100%")}
${box("polizist-co", "polizist-stk", 624, 948, 220, 460, flipSV(COP("polizist-co"), 220), "50% 100%")}
${SPARKS(p, [[170, 900], [880, 820]], 40)}`,
    `${mastSet("polizist-ms")}
      gsap.set("#polizist-ms-lv", { svgOrigin: "${MPIV.lv}" }); gsap.set("#polizist-co-ar", { svgOrigin: "120 160" });
${pop("#polizist-ms", 0, 0.92, 0.22, 0, 16)}${pop("#polizist-co", 0.03, 0.9, 0.22, 0, 16)}
${PULL.map((t, i) => `      tl.to("#polizist-ms-lv", { keyframes: { rotation: [0, 28, 28, 0] }, duration: 0.7, ease: "power1.inOut" }, ${t});
      tl.to("#polizist-co-ar", { keyframes: { rotation: [0, 12, 12, 0] }, duration: 0.7, ease: "power1.inOut" }, ${t});
      tl.to("#polizist-co", { keyframes: { rotation: [0, -2, -2, 0] }, duration: 0.7, ease: "power1.inOut" }, ${t});
      tl.to("#polizist-ms-al", { keyframes: { rotation: [0, -45, -45, 0] }, duration: 0.7, ease: "power1.inOut" }, ${f2(t + 0.08)});
      tl.to("#polizist-ms-ar", { keyframes: { rotation: [0, 45, 45, 0] }, duration: 0.7, ease: "power1.inOut" }, ${f2(t + 0.08)});`).join("\n")}
${loopKF("#polizist-ms-gw", "{ scale: [1, 1.08, 1] }", 0.2, f2(d - 0.3), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= LANGE: the mast fades, calendar sheets fly off one after another (the calendar says "1868") (c13) =================
{
  const p = "lange";
  const [s, d] = S(p);
  const SH = [0.3, 0.75, 1.2];
  scenes.push(scene(p, "Kalenderblaetter fliegen, Mast verblasst", s, d, "",
    `${box("lange-ms", "lange-stk", 120, 640, 400, 662, MAST("lange-ms", { off: true }), "50% 100%")}
${box("lange-cb", "lange-stk", 560, 660, 380, 440, CALBACK())}
${box("lange-k3", "", 600, 776, 300, 309, CALSHEET("lange-k3p", 3))}
${[2, 1, 0].map((i) => box(`lange-k${i}`, "", 600, 776, 300, 309, CALSHEET(`lange-k${i}p`, i), "0% 100%")).join("\n")}
${plate("lange-pl", 640, 664, 220, 106, "1868", 76, `background:${RED};`, "#fff")}`,
    `${mastSet("lange-ms")}
      gsap.set("#lange-ms-gw", { opacity: 0 });
${pop("#lange-ms", 0, 0.92, 0.22, 0, 16)}${pop("#lange-cb", 0.03, 0.9, 0.22, 0, 14)}
      tl.fromTo("#lange-ms", { opacity: 1 }, { opacity: 0.45, duration: ${f2(d - 0.3)}, ease: "power1.in", immediateRender: true }, 0.2);
${SH.map((t, i) => `      tl.to("#lange-k${i}", { x: -260, y: 300, rotation: -50, opacity: 0, scale: 0.8, duration: 0.55, ease: "power1.in" }, ${t});`).join("\n")}
      tl.set(["#lange-k0", "#lange-k1", "#lange-k2"], { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 }, 0);
${loopKF("#lange-cb", "{ rotation: [0, 1, 0, -1, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#lange-ms-al", "{ rotation: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= VERRUECKT: a big "?" bounces over the carriage (c14) =================
{
  const p = "verrueckt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fragezeichen ueber Kutsche", s, d, "",
    `${box("verrueckt-ca", "verrueckt-stk", 180, 1070, 660, 352, HCART("verrueckt-ca", { c: 1, v: 1 }), "50% 100%")}
${box("verrueckt-q0", "verrueckt-stk", 470, 690, 140, 196, QM(), "50% 100%")}
${box("verrueckt-q1", "verrueckt-stk", 280, 790, 70, 98, QM("#fff"), "50% 100%")}
${box("verrueckt-q2", "verrueckt-stk", 760, 760, 70, 98, QM("#fff"), "50% 100%")}`,
    `${cartSet("verrueckt-ca")}
${pop("#verrueckt-ca", 0, 0.88, 0.22, 0, 16)}
      tl.fromTo("#verrueckt-q0", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.1);
${[1, 2].map((i) => `      tl.fromTo("#verrueckt-q${i}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.25 + i * 0.12)});
${loopKF(`#verrueckt-q${i}`, `{ rotation: [0, ${i === 1 ? -14 : 14}, 0], y: [0, -12, 0] }`, f2(0.5 + i * 0.12), f2(d - 0.6 - i * 0.12), 0.45)}`).join("\n")}
${loopKF("#verrueckt-q0", "{ y: [0, -30, 0], scaleY: [1, 1.06, 1] }", 0.35, f2(d - 0.45), 0.42)}
      gsap.set("#verrueckt-ca-h-pu", { x: 0, y: 0 });
      tl.to("#verrueckt-ca-h-pu", { x: -2, y: -4, duration: 0.2, ease: "power2.out" }, 0.2);
${loopKF("#verrueckt-ca-h-hd", "{ rotation: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.42)}
${loopKF("#verrueckt-ca-h-tl", "{ rotation: [0, 14, 0, -10, 0] }", 0.2, f2(d - 0.3), 0.7)}
${loopKF("#verrueckt-ca", "{ rotation: [0, 1, 0, -1, 0] }", 0.3, f2(d - 0.4), 0.84)}`));
}

// ================= WARTEN: the horse waits next to an hourglass and dreams of a car ("?") (c15) =================
{
  const p = "warten";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pferd wartet, Sanduhr, Gedankenblase mit Auto-Umriss", s, d, "",
    `${box("warten-hb", "warten-stk", 110, 880, 420, 483, HBUST("warten-hb", { v: 0 }), "50% 100%")}
${box("warten-th", "warten-stk", 470, 760, 500, 340, THINK("warten-th"), "10% 100%")}
${box("warten-hg", "warten-stk", 640, 1100, 170, 263, HOURG("warten-hg"), "50% 50%")}`,
    `      gsap.set("#warten-hg-st", { svgOrigin: "110 164" }); gsap.set("#warten-hg-sb", { svgOrigin: "110 296" }); gsap.set("#warten-hb-pu", { x: 0, y: 0 }); gsap.set("#warten-hb-er", { svgOrigin: "160 100" });
${pop("#warten-hb", 0, 0.9, 0.22, 0, 18)}${pop("#warten-hg", 0.04, 0.85, 0.22, 0, 14)}
${popWhole("#warten-th", 0.25, -6, 0)}
      tl.fromTo("#warten-hg-st", { scale: 1 }, { scale: 0.35, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);
      tl.fromTo("#warten-hg-sb", { scale: 0.4 }, { scale: 1, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);
${loopKF("#warten-hg", "{ rotation: [0, 4, 0, -4, 0] }", 0.3, f2(d - 0.4), 0.9)}
      tl.to("#warten-hb-pu", { x: 6, y: -8, duration: 0.25, ease: "power2.out" }, 0.3);
${loopKF("#warten-hb-er", "{ rotation: [0, -10, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#warten-th-gc", "{ opacity: [1, 0.45, 1] }", 0.5, f2(d - 0.6), 0.5)}
${loopKF("#warten-th", "{ y: [0, -8, 0] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#warten-hb", "{ rotation: [0, 1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= AUTO: the first car rolls up from the distance, the horse is amazed (eyes wide, "!") (c16, punchline) =================
{
  const p = "auto";
  const [s, d] = S(p);
  scenes.push(scene(p, "Oldtimer faehrt ins Bild, Pferd staunt", s, d, "",
    `${box("auto-hb", "auto-stk", 112, 900, 370, 425, HBUST("auto-hb", { v: 1 }), "50% 100%")}
${box("auto-car", "auto-stk", 450, 1040, 520, 334, CAR("auto-car"), "50% 100%")}
${box("auto-e0", "auto-stk", 380, 770, 48, 112, EXCL())}${box("auto-e1", "auto-stk", 460, 750, 48, 112, EXCL())}`,
    `      gsap.set("#auto-car-w0", { svgOrigin: "${CARPIV.w0}" }); gsap.set("#auto-car-w1", { svgOrigin: "${CARPIV.w1}" }); gsap.set("#auto-hb-pu", { x: 0, y: 0 });
      gsap.set("#auto-hb-ew", { svgOrigin: "212 140" }); gsap.set("#auto-hb-er", { svgOrigin: "160 100" });
${pop("#auto-hb", 0, 0.9, 0.22, 0, 18)}
      // the car comes from the distance: small and higher up, it rolls forward to full size (no growth from zero)
      tl.fromTo("#auto-car", { scale: 0.45, y: -180 }, { scale: 1, y: 0, duration: 0.55, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#auto-car-w0", { rotation: 0 }, { rotation: 900, duration: ${d}, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#auto-car-w1", { rotation: 0 }, { rotation: 1150, duration: ${d}, ease: "power2.out", immediateRender: true }, 0);
${loopKF("#auto-car", "{ y: [0, -6, 0], rotation: [0, -0.8, 0] }", 0.6, f2(d - 0.7), 0.2)}
      // the horse is amazed: the eye opens wide, the pupil jumps to the car, the ears go up
      tl.to("#auto-hb-ew", { scale: 1.3, duration: 0.2, ease: "back.out(2.5)" }, 0.3);
      tl.to("#auto-hb-pu", { x: 8, y: 4, scale: 0.8, duration: 0.2, ease: "power2.out" }, 0.3);
      tl.to("#auto-hb-er", { rotation: -14, duration: 0.2, ease: "back.out(2)" }, 0.3);
      tl.to("#auto-hb", { keyframes: { y: [0, -24, 0], rotation: [0, -3, 0] }, duration: 0.4, ease: "none" }, 0.3);
${[0, 1].map((i) => `      tl.fromTo("#auto-e${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.4 + i * 0.1)});
${loopKF(`#auto-e${i}`, `{ rotation: [0, ${i ? 12 : -12}, 0], y: [0, -8, 0] }`, f2(0.65 + i * 0.1), f2(d - 0.75 - i * 0.1), 0.4)}`).join("\n")}
`));
}

// ================= FRAGE: today's traffic light (red) with a waiting bar that fills; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c18[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-tl", "#frage-wb", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Heutige Ampel mit Wartebalken; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-tl", "frage-stk", 180, 650, 220, 715, TLIGHT("frage-tl"), "50% 100%")}
${box("frage-wb", "frage-stk", 450, 880, 480, 177, WAITBOX("frage-wb"), "50% 50%")}
${SPARKS(p, [[470, 1160], [920, 1200]], 40)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
${pop("#frage-tl", 0, 0.9, 0.22, 0, 18)}${pop("#frage-wb", 0.05, 0.85, 0.22, 0, 14)}
${Array.from({ length: 8 }, (_, i) => `      tl.fromTo("#frage-wb-b${i}", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
${loopKF("#frage-tl-r", "{ opacity: [1, 0.75, 1] }", 0.2, f2(LOOP - 0.3), 0.6)}
${loopKF("#frage-wb", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
${loopKF("#frage-tl", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.3, f2(LOOP - 0.4), 1.1)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the light and the bar shrink with the text in the last 3 frames; in the loop frame the hook picture replaces them
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
