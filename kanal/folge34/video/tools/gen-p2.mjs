// ================= own drawings (Folge 34) =================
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
const HEART = (col = RED) => SV(100, 90, `<path d="M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 22 Q28 14 36 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);

// --- the PLUSH bear (viewBox 300 x 370): light brown, sitting, front view; dashed seams, button eyes with two holes, a stitched nose
// and mouth, a lighter belly and muzzle. Groups: <p>-hd head, <p>-bd body, <p>-aL/<p>-aR arms (shoulder pivots 84 206 / 216 206),
// <p>-lL/<p>-lR legs, <p>-eL/<p>-eR ears, <p>-bt buttons. Options: joint (round joint discs at shoulders and hips: movable arms and
// legs), bow (a red bow at the neck) ---
const SEAM = `fill="none" stroke="${PLD}" stroke-width="4.5" stroke-dasharray="9 7" stroke-linecap="round"`;
const PLUSH = (p, o = {}) => {
  const jt = (x, y) => (o.joint ? `<path d="${circ(x, y, 14)}" fill="${PLL}" stroke="${PLD}" stroke-width="4"/><path d="M${x - 6} ${y} H${x + 6} M${x} ${y - 6} V${y + 6}" stroke="${PLD}" stroke-width="3.5" stroke-linecap="round"/>` : "");
  const leg = (id, cx) => `<g id="${p}-${id}"><path d="${ell(cx, 324, 46, 36)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${ell(cx + (cx < 150 ? -6 : 6), 334, 25, 19)}" fill="${PLL}" stroke="${PLD}" stroke-width="3"/>${jt(cx + (cx < 150 ? 8 : -8), 300)}</g>`;
  const arm = (id, cx, rot, sx) => `<g id="${p}-${id}"><path d="${ell(cx, 240, 29, 52)}" transform="rotate(${rot} ${cx} 240)" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${ell(cx + (cx < 150 ? -6 : 6), 274, 15, 12)}" fill="${PLL}"/><path d="M${sx} 214 Q${cx} 236 ${cx + (cx < 150 ? -4 : 4)} 262" ${SEAM}/>${jt(sx, 208)}</g>`;
  const ear = (id, cx) => `<g id="${p}-${id}"><path d="${circ(cx, 66, 35)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${circ(cx + (cx < 150 ? 5 : -5), 70, 18)}" fill="${PLL}"/></g>`;
  const btn = (cx) => `<path d="${circ(cx, 108, 15)}" fill="${BTN}" stroke="#000" stroke-width="3"/><path d="${circ(cx - 4.5, 108, 2.8)} ${circ(cx + 4.5, 108, 2.8)}" fill="#7A5638"/><path d="M${cx - 9} 101 Q${cx - 5} 96 ${cx + 1} 96" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  return SV(300, 370, `${leg("lL", 96)}${leg("lR", 204)}
  <g id="${p}-bd"><path d="${ell(150, 256, 92, 84)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${ell(150, 266, 56, 54)}" fill="${PLL}"/><path d="M150 210 V316" ${SEAM}/></g>
  ${arm("aL", 72, 26, 86)}${arm("aR", 228, -26, 214)}
  ${o.bow ? `<g id="${p}-bw"><path d="M150 200 L108 180 L112 222 Z M150 200 L192 180 L188 222 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(150, 201, 13)}" fill="#E02E2E" stroke="${K}" stroke-width="6"/></g>` : ""}
  <g id="${p}-hd">${ear("eL", 82)}${ear("eR", 218)}
    <path d="${ell(150, 120, 98, 84)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="M150 38 V80" ${SEAM}/>
    <path d="${ell(150, 152, 46, 33)}" fill="${PLL}" stroke="${PLD}" stroke-width="4"/>
    <path d="M133 137 Q150 128 167 137 Q161 153 150 155 Q139 153 133 137 Z" fill="${BTN}"/>
    <path d="M150 155 V165 M150 165 Q140 175 130 167 M150 165 Q160 175 170 167" fill="none" stroke="${BTN}" stroke-width="4.5" stroke-linecap="round"/>
    <g id="${p}-bt">${btn(112)}${btn(188)}</g></g>`);
};

// --- the REAL black bear (viewBox 360 x 340): dark fur, a tan muzzle, round ears, natural eyes with whites and highlights (no seams,
// no buttons), sitting. Faces: <p>-fw worried (brows up in the middle, small o mouth), <p>-fr relieved (happy closed eyes, smile).
// <p>-hd head group. Unhurt and cute. ---
const BEAR = (p, face = "w") => SV(360, 340, `<path d="${ell(110, 314, 54, 26)}" fill="${BKD}" stroke="${K}" stroke-width="7"/><path d="${ell(250, 314, 54, 26)}" fill="${BKD}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(100, 318, 22, 12)} ${ell(260, 318, 22, 12)}" fill="${BM}" opacity=".7"/>
  <path d="${ell(180, 248, 116, 90)}" fill="${BK}" stroke="${K}" stroke-width="7"/><path d="${ell(180, 262, 62, 56)}" fill="${BKL}" opacity=".55"/>
  <path d="${ell(126, 298, 32, 23)}" fill="${BKD}" stroke="${K}" stroke-width="6"/><path d="${ell(234, 298, 32, 23)}" fill="${BKD}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="${circ(88, 60, 32)}" fill="${BK}" stroke="${K}" stroke-width="7"/><path d="${circ(272, 60, 32)}" fill="${BK}" stroke="${K}" stroke-width="7"/>
    <path d="${circ(92, 64, 15)} ${circ(268, 64, 15)}" fill="${BKL}"/>
    <path d="${ell(180, 122, 108, 88)}" fill="${BK}" stroke="${K}" stroke-width="7"/><path d="M110 70 Q130 52 160 50" fill="none" stroke="${BKL}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    <path d="${ell(180, 162, 52, 38)}" fill="${BM}" stroke="${K}" stroke-width="5"/><path d="${ell(180, 172, 30, 14)}" fill="${BML}" opacity=".6"/>
    <path d="${ell(180, 143, 22, 15)}" fill="#0B0B10"/><path d="M170 138 Q176 134 183 135" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>
    <g id="${p}-fw"${face === "w" ? "" : ` opacity="0"`}><path d="${ell(136, 110, 15, 18)} ${ell(224, 110, 15, 18)}" fill="#fff" stroke="${K}" stroke-width="4"/>
      <path d="${circ(140, 114, 9)} ${circ(220, 114, 9)}" fill="#0B0B10"/><path d="${circ(143, 110, 3.5)} ${circ(223, 110, 3.5)}" fill="#fff"/>
      <path d="M116 86 L152 76 M244 86 L208 76" fill="none" stroke="${BKL}" stroke-width="7" stroke-linecap="round"/>
      <path d="${ell(180, 180, 9, 10)}" fill="#3A0A0A" stroke="${K}" stroke-width="3"/></g>
    <g id="${p}-fr"${face === "r" ? "" : ` opacity="0"`}><path d="M120 114 Q136 98 152 114 M208 114 Q224 98 240 114" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <path d="M156 174 Q180 196 204 174" fill="#3A0A0A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      <path d="${ell(112, 146, 14, 8)} ${ell(248, 146, 14, 8)}" fill="#FF7A8A" opacity=".55"/></g></g>`);

// --- the silhouette (viewBox 400 x 520), profile to the right: campaign hat with a dent and a band, nose, a moustache hint, a pince-nez
// hint, shoulders. Flat navy with outline (no portrait). Options: bino (arm up, binoculars at the eyes), chin (hand at the chin) ---
const SILH = (p, o = {}) => SV(400, 520, `<path d="M20 520 C24 430 96 392 170 380 L258 380 C330 392 384 430 392 520 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M214 384 L190 450 M214 384 L238 450" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(178, 300, 72, 96, 20)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="M214 166 C262 166 290 198 293 236 L318 280 L292 290 C290 322 262 348 214 348 C168 348 134 306 134 256 C134 206 168 166 214 166 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${ell(194, 262, 12, 19)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
    <path d="M258 298 C276 286 304 292 318 306 C304 320 278 314 258 312 Z" fill="${SILL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${o.bino ? "" : `<path d="${circ(262, 236, 14)}" fill="none" stroke="${SILL}" stroke-width="4"/><path d="M248 236 L200 244" stroke="${SILL}" stroke-width="3"/>`}
    <path d="M132 180 C128 112 168 76 214 76 C260 76 298 112 294 180 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M214 80 V116" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M138 160 H290" stroke="${SILL}" stroke-width="10"/>
    <path d="${ell(214, 180, 140, 22)}" fill="${SILD}" stroke="${K}" stroke-width="6"/></g>
  ${o.bino ? `<g id="${p}-ar">${outl("M120 470 C170 430 230 360 262 290", SILD, 42, 10)}<path d="${circ(266, 276, 26)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>
    <path d="${rr(266, 208, 70, 30, 12)}" fill="#202434" stroke="${K}" stroke-width="6"/><path d="${rr(266, 244, 70, 30, 12)}" fill="#202434" stroke="${K}" stroke-width="6"/>
    <path d="${ell(336, 223, 6, 13)} ${ell(336, 259, 6, 13)}" fill="${GLASS}" stroke="${K}" stroke-width="4"/></g>` : ""}
  ${o.chin ? `<g id="${p}-ar">${outl("M110 486 C170 470 236 420 262 352", SILD, 42, 10)}<path d="${circ(268, 340, 26)}" fill="${SILL}" stroke="${K}" stroke-width="6"/><path d="M276 318 Q290 300 286 286" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M276 318 Q290 300 286 286" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/></g>` : ""}`);

// --- a swamp tree trunk (viewBox 160 x 720) with bark lines, a side branch and hanging moss ---
const TRUNK = (p) => SV(160, 720, `<path d="M40 720 C52 520 58 260 50 40 Q80 20 112 40 C104 260 110 520 128 720 Z" fill="#5A4636" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M66 120 C70 220 62 300 70 400 M90 200 C94 300 86 420 96 560 M74 470 C76 540 72 600 80 680" fill="none" stroke="#3E2F24" stroke-width="6" stroke-linecap="round"/>
  ${outl("M106 120 C130 104 146 96 158 98", "#5A4636", 16, 10)}
  <g id="${p}-ms"><path d="M112 112 C116 150 108 180 114 214 M126 106 C132 140 124 170 130 196 M140 100 C146 130 140 150 146 176 M58 40 C56 80 64 110 58 150 M74 36 C76 64 70 90 74 120" fill="none" stroke="${MOSS}" stroke-width="7" stroke-linecap="round"/></g>`);

// --- a loose rope (viewBox 460 x 180): a loop around the trunk at the left (x 10-150), a knot, a long sagging slack line and a wide,
// loose loop that hangs low in front of the bear (x 210-450). Nothing is tight. ---
const ROPEG = () => { const d1 = "M14 38 Q80 64 146 38", d2 = "M146 40 C180 150 214 160 236 112", d3 = "M226 96 C250 170 420 176 446 96";
  const tw = (d) => `<path d="${d}" fill="none" stroke="${ROPED}" stroke-width="10" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  return SV(460, 180, `${outl(d1, ROPE, 12, 8)}${tw(d1)}${outl(d2, ROPE, 12, 8)}${tw(d2)}${outl(d3, ROPE, 12, 8)}${tw(d3)}<path d="${circ(146, 40, 13)}" fill="${ROPE}" stroke="${K}" stroke-width="6"/>`); };

// --- binoculars view (viewBox 820 x 520): two overlapping round views onto an empty clearing; <p>-pan pans the landscape ---
const BINOV = (p) => SV(820, 520, `<defs><clipPath id="${p}-cp"><path d="${circ(290, 260, 228)} ${circ(530, 260, 228)}"/></clipPath></defs>
  <path d="${circ(290, 260, 228)}" fill="none" stroke="${K}" stroke-width="30"/><path d="${circ(530, 260, 228)}" fill="none" stroke="${K}" stroke-width="30"/>
  <path d="${circ(290, 260, 228)}" fill="none" stroke="#C9D3E6" stroke-width="12"/><path d="${circ(530, 260, 228)}" fill="none" stroke="#C9D3E6" stroke-width="12"/>
  <g clip-path="url(#${p}-cp)"><rect x="0" y="0" width="820" height="520" fill="#BFE0D8"/>
    <g id="${p}-pan"><path d="M-200 300 C-60 250 60 270 180 240 C320 210 460 250 600 236 C740 222 860 250 1020 240 V520 H-200 Z" fill="#6E9A5A"/>
      <path d="${ell(-60, 230, 90, 60)} ${ell(60, 214, 80, 70)} ${ell(700, 210, 90, 64)} ${ell(830, 226, 80, 54)}" fill="#4F7A48"/>
      <path d="M-200 360 C0 340 200 356 420 344 C620 334 820 352 1020 340 V520 H-200 Z" fill="#8DBA66"/>
      <path d="M300 404 L304 348 H352 L356 404 Z" fill="#8A6440" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${ell(328, 348, 26, 8)}" fill="#C9A06A" stroke="${K}" stroke-width="5"/>
      <path d="M520 420 l8 -26 l8 24 l10 -30 l6 32 Z M140 430 l8 -26 l8 24 l10 -30 l6 32 Z M760 410 l8 -26 l8 24 l10 -30 l6 32 Z" fill="#5E8E46" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      <path d="${circ(220, 440, 7)} ${circ(620, 452, 7)} ${circ(440, 470, 6)}" fill="#FFD23F"/></g>
    <rect x="0" y="0" width="820" height="520" fill="#fff" opacity=".08"/></g>
  <path d="M120 120 Q160 70 220 58" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>`);

// --- a red stop sign with a raised white hand (viewBox 400 x 400) ---
const STOPH = () => SV(400, 400, `<path d="${circ(200, 200, 186)}" fill="${RED}" stroke="${K}" stroke-width="10"/><path d="${circ(200, 200, 162)}" fill="none" stroke="#fff" stroke-width="9"/>
  <g stroke="${K}" stroke-width="7" stroke-linejoin="round" fill="#fff">
  <path d="${rr(126, 92, 34, 130, 17)}"/><path d="${rr(166, 72, 34, 150, 17)}"/><path d="${rr(206, 78, 34, 144, 17)}"/><path d="${rr(246, 102, 32, 120, 16)}"/>
  <path d="M120 190 C104 168 80 160 72 176 C66 190 96 226 112 262 C126 296 160 318 206 318 C258 318 282 284 282 236 V196 H120 Z"/></g>
  <path d="M130 200 H276" stroke="#fff" stroke-width="12"/><path d="M150 252 Q200 270 250 252" fill="none" stroke="#C9D3E6" stroke-width="6" stroke-linecap="round"/>`);
// --- a relief puff (viewBox 160 x 110) ---
const PUFF = () => SV(160, 110, `<path d="M30 70 C10 70 8 42 30 40 C34 16 66 12 78 30 C92 10 128 16 128 42 C152 44 154 78 128 80 C118 100 84 100 74 86 C60 100 32 94 30 70 Z" fill="#fff" stroke="#9AA4C8" stroke-width="6"/>`);

// --- a balance (viewBox 600 x 500): stand, beam <p>-bm (pivot 300 112), pans <p>-pL / <p>-pR hanging at the beam ends.
// Left pan: a small bear head (light); right pan: a big hat (heavy) ---
const PAN = (cx, inner) => `<path d="M${cx} 118 L${cx - 66} 262 M${cx} 118 L${cx + 66} 262" stroke="${K}" stroke-width="5"/>${inner}<path d="M${cx - 84} 262 H${cx + 84} Q${cx + 70} 304 ${cx} 304 Q${cx - 70} 304 ${cx - 84} 262 Z" fill="${STEEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
const SCALE = (p) => SV(600, 500, `<path d="${rr(190, 452, 220, 40, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(284, 110, 32, 350, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-bm"><path d="${rr(40, 100, 520, 24, 12)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${circ(300, 112, 20)}" fill="${YEL}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-pL">${PAN(58, `<g transform="translate(-7 184) scale(0.36)"><path d="${circ(88, 60, 32)} ${circ(272, 60, 32)}" fill="${BK}" stroke="${K}" stroke-width="20"/><path d="${ell(180, 122, 108, 88)}" fill="${BK}" stroke="${K}" stroke-width="20"/><path d="${ell(180, 160, 50, 36)}" fill="${BM}"/><path d="${ell(180, 143, 22, 15)}" fill="#0B0B10"/><path d="${circ(140, 110, 13)} ${circ(220, 110, 13)}" fill="#fff"/><path d="${circ(141, 112, 7)} ${circ(219, 112, 7)}" fill="#0B0B10"/></g>`)}</g>
  <g id="${p}-pR">${PAN(542, `<path d="M476 252 C470 196 500 170 542 170 C584 170 614 196 608 252 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M542 174 V200" stroke="${K}" stroke-width="5"/><path d="M476 238 H608" stroke="${SILL}" stroke-width="9"/><path d="${ell(542, 254, 92, 14)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>`)}</g>`);
// --- a thumbs-down fist (viewBox 200 x 240) ---
const THUMBD = () => SV(200, 240, `<path d="M40 30 C40 14 60 8 80 10 H150 C176 10 186 30 182 56 L176 120 C174 140 158 150 140 150 H118 L116 206 C116 230 82 232 80 208 L74 150 H56 C40 150 30 138 32 122 Z" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M60 50 H150 M58 84 H152 M60 116 H140" fill="none" stroke="#D9A520" stroke-width="6" stroke-linecap="round"/>`);

// --- an own sepia newspaper page (viewBox 600 x 780): a masthead band with ornaments (no name, no text), rules, text columns as lines,
// a framed box with an OWN line drawing in brown ink: a bear cub sitting, a hat on the ground, a heart between them. Every ink stroke
// has pathLength 1 so the drawing can be drawn on (<p>-d0..). ---
const NEWSINK = [
  "M50 520 H330",                                                                    // ground
  "M220 300 C192 300 176 280 178 256 C180 232 200 216 222 216 C246 216 264 234 264 258 C264 282 246 300 220 300",   // head
  "M190 228 C178 214 184 196 198 200 M250 228 C262 214 256 196 242 200",              // ears
  "M206 260 h0 M236 260 h0 M212 280 Q221 288 230 280",                               // eyes, mouth
  "M190 296 C168 326 168 380 180 410 C190 430 252 430 262 410 C274 380 272 326 250 296", // body
  "M184 330 C170 350 172 370 186 374 M256 330 C270 350 268 370 254 374",             // arms
  "M180 410 C170 430 186 444 206 432 M262 410 C272 430 256 444 236 432",             // feet
  "M70 470 C70 430 92 412 116 412 C140 412 162 430 162 470 M50 474 C80 486 150 486 182 474", // hat
  "M128 352 C114 336 96 344 102 360 C106 372 128 386 128 386 C128 386 150 372 154 360 C160 344 142 336 128 352 Z", // heart
];
const NEWS = (p) => { let lines = ""; for (let i = 0; i < 9; i++) lines += `M34 ${226 + i * 30} H${i % 4 === 3 ? 150 : 186} `;
  for (let c = 0; c < 3; c++) for (let i = 0; i < 6; i++) lines += `M${34 + c * 186} ${606 + i * 26} H${c * 186 + (i === 5 ? 130 : 196)} `;
  return SV(600, 780, `<path d="M14 10 H586 L594 770 H8 Z" fill="${SEP}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 40 H570 V118 H30 Z" fill="${INK}" opacity=".88"/><path d="${star(70, 79, 18, 8)} ${star(530, 79, 18, 8)}" fill="${SEP}"/>
  <path d="M130 70 H470 M150 92 H450" stroke="${SEP}" stroke-width="9" stroke-linecap="round" opacity=".5"/>
  <path d="M30 140 H570 M30 152 H570" stroke="${INK}" stroke-width="4"/>
  <path d="${lines}" stroke="${SEPD}" stroke-width="10" stroke-linecap="round"/>
  <path d="M34 186 H186" stroke="${INK}" stroke-width="16" stroke-linecap="round" opacity=".7"/>
  <rect x="210" y="176" width="364" height="400" fill="#F6E9C9" stroke="${INK}" stroke-width="6"/>
  <g transform="translate(212 150) scale(1)">${NEWSINK.map((d, i) => `<path id="${p}-d${i}" d="${d}" pathLength="1" fill="none" stroke="${INK}" stroke-width="${i === 3 ? 9 : 6}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1"/>`).join("")}</g>
  <path d="M8 770 L594 770 L586 10" fill="none" stroke="${SEPD}" stroke-width="6" opacity=".5"/>`); };
// --- a dip pen (viewBox 80 x 300), nib at the bottom (40 296) ---
const PEN = () => SV(80, 300, `<path d="${rr(22, 6, 36, 200, 16)}" fill="#3A2A5E" stroke="${K}" stroke-width="6"/><path d="M28 40 H52" stroke="#6A5A9E" stroke-width="6" stroke-linecap="round"/>
  <path d="M24 200 H56 L50 236 H30 Z" fill="${STEELD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M30 236 H50 L40 296 Z" fill="#E8C060" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M40 250 V282" stroke="${K}" stroke-width="3"/>`);

// --- a shop front (viewBox 820 x 620): striped awning with a scalloped edge, a painted wooden frame, a big window (glass with
// reflections) with a shelf of toys (ball, blocks, a drum, a sailboat), a door at the right. withToys false: an emptied shelf space
// for the sign and the bear ---
const SHOP = (p, toys = true) => { let stripes = "", scal = "M30 150 ";
  for (let i = 0; i < 10; i++) { stripes += `<path d="M${30 + i * 76} 40 H${30 + i * 76 + 76} V150 H${30 + i * 76} Z" fill="${i % 2 ? CREAM : RED}"/>`; scal += `Q${30 + i * 76 + 38} 196 ${30 + i * 76 + 76} 150 `; }
  return SV(820, 620, `<path d="M10 120 H810 V612 H10 Z" fill="#2F5D50" stroke="${K}" stroke-width="8"/>
  <path d="M60 210 H600 V560 H60 Z" fill="${GLASS}" fill-opacity=".55" stroke="${K}" stroke-width="8"/>
  <path d="M640 230 H770 V604 H640 Z" fill="#7A4A26" stroke="${K}" stroke-width="7"/><path d="M660 250 H750 V380 H660 Z" fill="${GLASS}" fill-opacity=".6" stroke="${K}" stroke-width="5"/><path d="${circ(746, 440, 9)}" fill="${YEL}" stroke="${K}" stroke-width="4"/>
  ${toys ? `<path d="M76 470 H584" stroke="${WOODD}" stroke-width="16"/>
  <path d="${rr(220, 392, 62, 70, 8)}" fill="${YEL}" stroke="${K}" stroke-width="6"/><path d="${rr(288, 392, 62, 70, 8)}" fill="${GREEN}" stroke="${K}" stroke-width="6"/><path d="${rr(254, 322, 62, 70, 8)}" fill="${RED}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(390, 386, 92, 76, 10)}" fill="#E04848" stroke="${K}" stroke-width="6"/><path d="M390 400 L482 448 M482 400 L390 448" stroke="${CREAM}" stroke-width="6"/><path d="${ell(436, 386, 46, 12)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="M500 450 H574 L562 470 H512 Z" fill="${WOOD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M536 450 V350 L570 430 H536" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : `<path d="M76 540 H584" stroke="${WOODD}" stroke-width="16"/>`}
  <path d="M90 250 L150 230 M100 300 L220 254 M470 540 L590 494" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".35"/>
  ${stripes}<path d="${scal} V150 Z" fill="${RED}"/><path d="M30 40 H790 V150 ${scal.replace("M30 150 ", "").split(" Q").reverse().length ? "" : ""}" fill="none"/>
  <path d="M30 40 H790 V150 ${(() => { let s = ""; for (let i = 9; i >= 0; i--) s += `Q${30 + i * 76 + 38} 196 ${30 + i * 76} 150 `; return s; })()} Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M20 40 H800" stroke="${K}" stroke-width="14" stroke-linecap="round"/>`); };
// --- a hand (sleeve and cuff from the left) holding a small newspaper with a bear sketch (viewBox 440 x 340) ---
const HANDNEWS = () => SV(440, 340, `<path d="M170 30 H420 L426 300 H164 Z" fill="${SEP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M186 52 H404" stroke="${INK}" stroke-width="18" opacity=".85"/><path d="M186 86 H260 M186 110 H260 M186 134 H250 M186 158 H260 M186 182 H244 M186 206 H260 M186 230 H256 M186 254 H240" stroke="${SEPD}" stroke-width="9" stroke-linecap="round"/>
  <rect x="276" y="80" width="134" height="150" fill="#F6E9C9" stroke="${INK}" stroke-width="4"/>
  <path d="M343 140 m-26 0 a26 24 0 1 0 52 0 a26 24 0 1 0 -52 0 M322 124 c-8 -10 -2 -20 8 -16 M364 124 c8 -10 2 -20 -8 -16 M334 140 h0 M352 140 h0 M318 162 C304 190 312 214 343 214 C374 214 382 190 368 162" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M276 250 H410 M276 274 H380" stroke="${SEPD}" stroke-width="9" stroke-linecap="round"/>
  <path d="M0 196 H96 V300 H0 Z" fill="#3A4A7A" stroke="${K}" stroke-width="7"/><path d="${rr(84, 186, 40, 124, 10)}" fill="${CUFF}" stroke="${K}" stroke-width="6"/>
  <path d="M120 200 C150 178 186 176 196 196 C214 200 216 222 200 230 C214 238 212 260 196 262 C206 274 196 292 178 290 L130 296 C122 296 120 290 120 282 Z" fill="${SKIN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M168 168 C182 150 206 154 204 176 L198 214" fill="${SKIN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M182 230 H200 M178 262 H196" stroke="${SKIND}" stroke-width="4" stroke-linecap="round"/>`);

// --- a sewing needle with a red thread tail (viewBox 320 x 120); eye at the left, tip at the right (314 60) ---
const NEEDLE = () => SV(320, 120, `${outl("M50 60 C20 40 6 80 -20 72 C-34 68 -40 80 -46 82", RED, 7, 8)}
  <path d="M30 52 L300 58 L316 60 L300 62 L30 68 Q18 60 30 52 Z" fill="${STEEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${ell(46, 60, 10, 3.5)}" fill="${K}"/><path d="M70 56 H260" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`);
// --- a thread spool (viewBox 140 x 170) ---
const SPOOL = () => SV(140, 170, `<path d="${rr(6, 6, 128, 26, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="${rr(6, 138, 128, 26, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 30, 100, 110, 6)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="M24 50 H116 M24 70 H116 M24 90 H116 M24 110 H116" stroke="#B82020" stroke-width="5"/>`);

// --- a name tag (viewBox 600 x 300): white card with a red top band, a clip and a small hat icon. The name itself is a plate ---
const TAG = () => SV(600, 300, `<path d="${rr(8, 8, 584, 284, 30)}" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M12 80 V38 Q12 12 38 12 H562 Q588 12 588 38 V80 Z" fill="${RED}"/><path d="M12 80 H588" stroke="${K}" stroke-width="6"/>
  <path d="${rr(250, -26, 100, 50, 12)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>
  <path d="M40 66 C38 40 50 28 70 28 C90 28 102 40 100 66 Z" fill="${SILD}" stroke="${K}" stroke-width="4"/><path d="${ell(70, 66, 44, 8)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
  <path d="M500 46 H560" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`);
// --- a down arrow (viewBox 80 x 120) ---
const DOWNARR = () => SV(80, 120, outl("M40 10 V104 M14 76 L40 104 L66 76", YEL, 12, 10));

// --- the fair hall (viewBox 820 x 620): a timber-framed front (cream walls, dark timber posts, rails and braces), a steep tiled roof
// with a dormer, a big arched door with warm light inside, small-paned windows, bunting under the eaves (no text, no flags) ---
const HALL = (p) => { let fl = "", flc = [RED, YEL, GREEN, "#4FA8FF"];
  for (let i = 0; i < 11; i++) { const x = 70 + i * 62, y = 238 + Math.sin((i / 10) * Math.PI) * 26; fl += `<path d="M${x} ${f1(y)} L${x + 62} ${f1(238 + Math.sin(((i + 1) / 10) * Math.PI) * 26)} L${x + 31} ${f1(y + 50)} Z" fill="${flc[i % 4]}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`; }
  const win = (x, y) => `<path d="${rr(x, y, 86, 100, 6)}" fill="#FFD98A" stroke="${K}" stroke-width="6"/><path d="M${x + 43} ${y} V${y + 100} M${x} ${y + 50} H${x + 86}" stroke="${TIM}" stroke-width="7"/>`;
  return SV(820, 620, `<path d="M40 220 H780 V612 H40 Z" fill="${WALL}" stroke="${K}" stroke-width="8"/>
  <path d="M40 220 V612 M180 220 V612 M300 220 V612 M520 220 V612 M640 220 V612 M780 220 V612 M40 360 H300 M520 360 H780 M40 480 H300 M520 480 H780" stroke="${TIM}" stroke-width="16"/>
  <path d="M40 360 L180 220 M180 360 L300 220 M520 220 L640 360 M640 220 L780 360 M40 480 L180 612 M180 612 L300 480 M520 612 L640 480 M640 612 L780 480" stroke="${TIM}" stroke-width="12"/>
  ${win(70, 380)}${win(196, 380)}${win(538, 380)}${win(664, 380)}
  <path d="M310 612 V420 C310 340 510 340 510 420 V612 Z" fill="#FFC870" stroke="${K}" stroke-width="8"/><g id="${p}-gl"><path d="M330 612 V424 C330 364 490 364 490 424 V612 Z" fill="#FFE7A6"/></g>
  <path d="M320 612 V430 C320 400 350 384 380 380 V612 Z M500 612 V430 C500 400 470 384 440 380 V612 Z" fill="${WOOD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M10 228 L410 20 L810 228 Z" fill="${ROOF}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M110 176 L710 176 M200 130 L620 130 M290 84 L530 84" stroke="${ROOFD}" stroke-width="7"/>
  <path d="M360 200 V140 L410 104 L460 140 V200 Z" fill="${WALL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(386, 142, 48, 50, 6)}" fill="#FFD98A" stroke="${K}" stroke-width="5"/>
  <path d="M600 110 V40 H650 V136" fill="${ROOFD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M40 238 Q410 290 780 238" fill="none" stroke="${K}" stroke-width="4"/><g id="${p}-fl">${fl}</g>`); };

// --- a fair stand (viewBox 760 x 600): striped canopy with a scalloped edge on two poles, a table with a green cloth and fringe ---
const STAND = () => { let st = "", sc = "";
  for (let i = 0; i < 8; i++) st += `<path d="M${40 + i * 85} 20 H${125 + i * 85} V110 H${40 + i * 85} Z" fill="${i % 2 ? CREAM : "#2F6FD1"}"/>`;
  for (let i = 0; i < 8; i++) sc += `Q${40 + i * 85 + 42} 156 ${125 + i * 85} 110 `;
  return SV(760, 600, `<path d="${rr(60, 110, 22, 480, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="${rr(678, 110, 22, 480, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>
  ${st}<path d="M40 110 ${sc} V110 Z" fill="#2F6FD1"/><path d="M40 20 H720 V110 ${(() => { let s = ""; for (let i = 7; i >= 0; i--) s += `Q${40 + i * 85 + 42} 156 ${40 + i * 85} 110 `; return s; })()} Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M90 400 H670 V560 H90 Z" fill="${GREEN}" stroke="${K}" stroke-width="8"/><path d="M90 400 H670" stroke="${GREEND}" stroke-width="18"/>
  <path d="M110 560 v24 M150 560 v24 M190 560 v24 M230 560 v24 M270 560 v24 M310 560 v24 M350 560 v24 M390 560 v24 M430 560 v24 M470 560 v24 M510 560 v24 M550 560 v24 M590 560 v24 M630 560 v24" stroke="${YEL}" stroke-width="8" stroke-linecap="round"/>
  <path d="M120 440 H300 M120 480 H260" stroke="${GREEND}" stroke-width="8" stroke-linecap="round" opacity=".6"/>`); };
// --- motion arcs (viewBox 90 x 120) ---
const ARCS = () => SV(90, 120, `${outl("M20 14 Q70 60 20 106", "#fff", 7, 8)}${outl("M50 30 Q80 60 50 90", "#fff", 7, 8)}`);

// --- an order slip (viewBox 380 x 480): ruled paper, a header band, rows with a small teddy icon and squiggle handwriting, a big
// quantity field; the red stamp mark (<p>-mk: a ring with a check mark, no text) appears when the stamp hits ---
const SLIP = (p) => SV(380, 480, `<path d="M10 10 H370 V470 H10 Z" fill="#FFFDF4" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M10 10 H370 V70 H10 Z" fill="#4FA8FF" stroke="${K}" stroke-width="8"/><path d="M40 40 H200" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <path d="M30 120 H350 M30 180 H350 M30 240 H350 M30 300 H350 M30 360 H350" stroke="#BFD6F0" stroke-width="4"/><path d="M90 80 V460" stroke="#F3A0A0" stroke-width="4"/>
  <g transform="translate(30 76) scale(0.15)">${inner(PLUSH(p + "-ic"))}</g>
  <path d="M110 104 C130 92 140 112 156 100 S184 92 200 104 S230 112 250 98" fill="none" stroke="#2C3E8C" stroke-width="6" stroke-linecap="round"/>
  <path d="M110 164 C130 154 150 170 170 158 S200 150 214 162" fill="none" stroke="#2C3E8C" stroke-width="6" stroke-linecap="round"/>
  <path d="M110 224 C126 214 140 230 160 218" fill="none" stroke="#2C3E8C" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(110, 266, 240, 76, 10)}" fill="#FFF3B0" stroke="${K}" stroke-width="6"/><path d="M130 304 C150 280 170 322 190 296 S226 280 240 306 S280 320 320 292" fill="none" stroke="#2C3E8C" stroke-width="8" stroke-linecap="round"/>
  <g id="${p}-mk" opacity="0"><path d="${circ(250, 400, 52)}" fill="none" stroke="${RED}" stroke-width="10"/><path d="${circ(250, 400, 38)}" fill="none" stroke="${RED}" stroke-width="4"/><path d="M226 400 L244 418 L276 382" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`);
// --- a rubber stamp (viewBox 160 x 220): round wooden knob, neck, base with red rubber at the bottom ---
const STAMP = () => SV(160, 220, `<path d="${circ(80, 46, 38)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${rr(62, 78, 36, 70, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(16, 144, 128, 50, 10)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${rr(22, 192, 116, 20, 6)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="M60 30 Q70 20 84 20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`);
// --- a wooden crate (viewBox 200 x 160) with slats and a small teddy-head burn mark (no text) ---
const CRATE = () => SV(200, 160, `<path d="${rr(6, 6, 188, 148, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M8 56 H192 M8 104 H192" stroke="${WOOD}" stroke-width="8"/>
  <path d="M10 10 L190 150 M190 10 L10 150" stroke="${WOOD}" stroke-width="10" opacity=".55"/><path d="M6 6 H194 V154 H6 Z" fill="none" stroke="${WOODD}" stroke-width="12"/><path d="${rr(6, 6, 188, 148, 8)}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="${circ(100, 80, 22)} ${circ(82, 60, 9)} ${circ(118, 60, 9)}" fill="${WOODD}" opacity=".8"/>`);
// --- a speech bubble with three dots and a heart (viewBox 300 x 230) ---
const BUBBLE = (p) => SV(300, 230, `<path d="M40 14 H260 Q290 14 290 44 V150 Q290 180 260 180 H120 L70 222 L80 180 H40 Q10 180 10 150 V44 Q10 14 40 14 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-d0" d="${circ(90, 98, 18)}" fill="${SIL}"/><path id="${p}-d1" d="${circ(150, 98, 18)}" fill="${SIL}"/><path id="${p}-d2" d="${circ(210, 98, 18)}" fill="${SIL}"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the plush bear big in front, the silhouette with hat behind, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-sl`, cls, 440, 790, 400, 520, SILH(`${p}-sl`), "50% 100%")}
${box(`${p}-pb`, cls, 120, 920, 400, 493, PLUSH(`${p}-pb`, { bow: true }), "50% 100%")}
${box(`${p}-qm`, cls, 846, 800, 120, 168, QM(), "50% 100%")}
${SPARKS(p, [[110, 880], [560, 840]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-sl", { rotation: 0, y: 0 }); gsap.set("#${p}-pb", { scaleY: 1, rotation: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });
      gsap.set("#${p}-pb-hd", { svgOrigin: "150 200", rotation: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-pb`, "{ scaleY: [1, 1.03, 1] }", 0, d, 1.25)}
${loopKF(`#${p}-pb-hd`, "{ rotation: [0, -6, 0, 6, 0] }", 0, d, 2.5)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.25)}
${loopKF(`#${p}-sl`, "{ rotation: [0, -1.5, 0] }", 0, d, 2.5)}
${twinkle(p, 2, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Pluesch-Teddy gross vorn, Silhouette mit Hut dahinter, gelbes Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= JAGD: the silhouette with binoculars in the swamp forest, reeds in front (c02) =================
const REEDS = (n, seed) => { const R = mulberry32(seed); let o = "";
  for (let i = 0; i < n; i++) { const x = 20 + i * (200 / n) + R() * 10, h = 150 + R() * 90; o += outl(`M${f1(x)} 260 Q${f1(x + 6)} ${f1(260 - h / 2)} ${f1(x + (R() - 0.5) * 20)} ${f1(260 - h)}`, "#4F7A48", 8, 6) + `<path d="${rr(f1(x - 9 + (R() - 0.5) * 20 * 0.9), f1(260 - h - 6), 18, 52, 9)}" fill="#7A4A26" stroke="${K}" stroke-width="5"/>`; }
  return SV(240, 260, o); };
{
  const p = "jagd";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette mit Hut und Fernglas sucht, Schilf davor", s, d, "",
    `${box("jagd-sl", "jagd-stk", 250, 745, 500, 650, SILH("jagd-sl", { bino: true }), "50% 100%")}
${box("jagd-rd", "jagd-stk", 125, 1170, 230, 250, REEDS(5, 41), "50% 100%")}
${box("jagd-re", "jagd-stk", 760, 1150, 200, 217, REEDS(4, 77), "50% 100%")}
${box("jagd-ln", "jagd-stk", 780, 880, 120, 160, SV(120, 160, `${outl("M10 30 L90 10", "#fff", 7, 8)}${outl("M10 80 H100", "#fff", 7, 8)}${outl("M10 130 L90 150", "#fff", 7, 8)}`))}
${SPARKS(p, [[720, 940]], 50)}`,
    `${pop("#jagd-sl", 0, 0.85, 0.3, 0, 30)}
${pop("#jagd-rd", 0, 0.8, 0.25)}
${pop("#jagd-re", 0.04, 0.8, 0.25)}
      // he scans the swamp: the whole figure turns a little left and right
${loopKF("#jagd-sl", "{ rotation: [0, -2.5, 0, 2.5, 0], x: [0, -14, 0, 14, 0] }", 0.3, f2(d - 0.4), 1.6)}
      tl.fromTo("#jagd-ln", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.35);
${loopKF("#jagd-ln", "{ x: [0, 12, 0], opacity: [1, 0.4, 1] }", 0.55, f2(d - 0.7), 0.5)}
${loopKF("#jagd-rd", "{ rotation: [0, 3, 0, -3, 0] }", 0.2, f2(d - 0.3), 1.0)}
${loopKF("#jagd-re", "{ rotation: [0, -3, 0, 3, 0] }", 0.2, f2(d - 0.3), 1.0)}
${twinkle(p, 1, 0.2, f2(d - 0.3))}`));
}

// ================= KEINEN: binoculars view onto an empty clearing, the view pans, a "?" pops (c03) =================
{
  const p = "keinen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fernglas-Blick auf leere Lichtung, Fragezeichen", s, d, "",
    `${box("keinen-bv", "keinen-stk", 130, 790, 820, 520, BINOV("keinen-bv"))}
${box("keinen-qm", "keinen-stk", 490, 1200, 100, 140, QM(), "50% 100%")}`,
    `${pop("#keinen-bv", 0, 0.85, 0.3)}
      // the view sweeps left and right over the empty clearing
      tl.fromTo("#keinen-bv-pan", { x: 120 }, { x: -110, duration: 0.9, ease: "sine.inOut", immediateRender: true }, 0);
      tl.to("#keinen-bv-pan", { x: 60, duration: 0.7, ease: "sine.inOut" }, 0.9);
      tl.to("#keinen-bv-pan", { x: 20, duration: 0.4, ease: "sine.inOut" }, 1.6);
      tl.fromTo("#keinen-qm", { opacity: 0, scale: 0.3, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.75);
${loopKF("#keinen-qm", "{ rotation: [0, -12, 0, 12, 0] }", 1.0, f2(d - 1.1), 0.8)}`));
}

// ================= FEST: a cute black bear sits at a swamp tree, a LOOSE rope (c04); Klotz hides behind his sign =================
const bearIdle = (p, t0, d) => `      gsap.set("#${p}-hd", { svgOrigin: "180 200" });
${loopKF(`#${p}-hd`, "{ rotation: [0, -5, 0, 5, 0] }", t0, d, 1.4)}`;
{
  const p = "fest";
  const [s, d] = S(p);
  scenes.push(scene(p, "Niedlicher schwarzer Baer sitzt am Baum, lockeres Seil", s, d, "",
    `${box("fest-tr", "fest-stk", 160, 700, 150, 675, TRUNK("fest-tr"), "50% 100%")}
${box("fest-br", "fest-stk", 300, 1080, 360, 340, BEAR("fest-br"), "50% 100%")}
${box("fest-rp", "fest-stk", 150, 1228, 460, 180, ROPEG(), "50% 50%")}
${box("fest-sw", "fest-stk", 618, 1050, 40, 60, SV(40, 60, `<path d="M20 4 Q36 30 32 44 Q26 56 14 50 Q4 40 20 4 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/>`))}`,
    `${pop("#fest-tr", 0, 0.9, 0.25)}
${pop("#fest-br", 0, 0.8, 0.3, 0, 30)}
      tl.fromTo("#fest-rp", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.12);
${bearIdle("fest-br", 0.3, f2(d - 0.4))}
${loopKF("#fest-br", "{ scaleY: [1, 1.03, 1] }", 0.3, f2(d - 0.4), 0.9)}
      gsap.set("#fest-tr-ms", { svgOrigin: "100 100" });
${loopKF("#fest-tr-ms", "{ skewX: [0, 4, 0, -4, 0] }", 0, f2(d - 0.1), 1.8)}
      tl.fromTo("#fest-sw", { opacity: 0, y: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.7);
      tl.to("#fest-sw", { y: 30, opacity: 0, duration: 0.5, ease: "power1.in" }, 1.0);`));
}

// ================= ZOEGERN: the silhouette (hand at the chin) faces the bear and hesitates; "?" above him, the bear looks back (c05) =================
{
  const p = "zoegern";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette zoegert (Hand am Kinn) vor dem Baeren, Fragezeichen", s, d, "",
    `${box("zoegern-tr", "zoegern-stk", 730, 760, 110, 500, TRUNK("zoegern-tr"), "50% 100%")}
${box("zoegern-sl", "zoegern-stk", 125, 870, 400, 520, SILH("zoegern-sl", { chin: true }), "50% 100%")}
${box("zoegern-br", "zoegern-stk", 590, 1080, 330, 312, BEAR("zoegern-br"), "50% 100%")}
${box("zoegern-qm", "zoegern-stk", 390, 680, 100, 140, QM(), "50% 100%")}
${box("zoegern-ex", "zoegern-stk", 860, 960, 50, 116, EXM("#fff"), "50% 100%")}`,
    `${pop("#zoegern-sl", 0, 0.85, 0.3, 0, 30)}
${pop("#zoegern-br", 0, 0.8, 0.3)}
${pop("#zoegern-tr", 0, 0.9, 0.25)}
      tl.fromTo("#zoegern-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#zoegern-qm", "{ rotation: [0, -12, 0, 12, 0] }", 0.55, f2(d - 0.65), 0.8)}
      tl.fromTo("#zoegern-ex", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.5);
      // he hesitates: head tilts, the hand taps the chin; the bear trembles a little
      gsap.set("#zoegern-sl-hd", { svgOrigin: "214 340" });
${loopKF("#zoegern-sl-hd", "{ rotation: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#zoegern-sl-ar", "{ y: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.45)}
${loopKF("#zoegern-br", "{ x: [0, -3, 3, 0] }", 0.4, f2(d - 0.5), 0.2)}`));
}

// ================= NEIN: a big red stop hand; the bear breathes out, relieved (c06) =================
{
  const p = "nein";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosses rotes Stopp-Handzeichen, Baer atmet erleichtert auf", s, d, "",
    `${box("nein-st", "nein-stk", 110, 790, 380, 380, STOPH())}
${box("nein-br", "nein-stk", 520, 1060, 350, 330, BEAR("nein-br"), "50% 100%")}
${box("nein-pf", "nein-stk", 760, 900, 160, 110, PUFF())}`,
    `${pop("#nein-st", 0, 0.6, 0.25, -10)}
${pop("#nein-br", 0, 0.85, 0.25)}
      tl.to("#nein-st", { keyframes: { scale: [1, 1.1, 1] }, duration: 0.3, ease: "none" }, 0.3);
${loopKF("#nein-st", "{ rotation: [0, -4, 0, 4, 0] }", 0.65, f2(d - 0.75), 1.0)}
      // the bear: worried at first, then relieved (eyes close happily), a puff of breath, it sags with relief
      tl.set("#nein-br-fw", { opacity: 1 }, 0); tl.set("#nein-br-fr", { opacity: 0 }, 0);
      tl.set("#nein-br-fw", { opacity: 0 }, 0.55); tl.set("#nein-br-fr", { opacity: 1 }, 0.55);
      tl.to("#nein-br", { keyframes: { scaleY: [1, 1.06, 0.95, 1] }, duration: 0.5, ease: "none" }, 0.55);
      tl.fromTo("#nein-pf", { opacity: 0, scale: 0.3, x: -60 }, { opacity: 1, scale: 1, x: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.62);
      tl.to("#nein-pf", { opacity: 0, scale: 1.3, duration: 0.35, ease: "power1.in" }, 1.2);
${bearIdle("nein-br", 1.1, f2(d - 1.2))}`));
}

// ================= UNFAIR: the tied bear (loose rope) looks sad, a big thumbs-down shakes next to it (c07) =================
{
  const p = "unfair";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gefesselter Baer (lockeres Seil) traurig, grosses Daumen runter", s, d, "",
    `${box("unfair-tr", "unfair-stk", 120, 725, 150, 675, TRUNK("unfair-tr"), "50% 100%")}
${box("unfair-br", "unfair-stk", 260, 1080, 360, 340, BEAR("unfair-br"), "50% 100%")}
${box("unfair-rp", "unfair-stk", 110, 1228, 460, 180, ROPEG(), "50% 50%")}
${box("unfair-th", "unfair-stk", 660, 790, 270, 324, THUMBD(), "50% 0%")}
${box("unfair-td", "unfair-stk", 560, 1150, 40, 60, SV(40, 60, `<path d="M20 4 Q36 30 32 44 Q26 56 14 50 Q4 40 20 4 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/>`))}`,
    `${pop("#unfair-tr", 0, 0.9, 0.25)}
${pop("#unfair-br", 0, 0.85, 0.25)}
      tl.fromTo("#unfair-rp", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.05);
      tl.fromTo("#unfair-th", { opacity: 0, scale: 0.4, rotation: 20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
      tl.to("#unfair-th", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 0.5);
${loopKF("#unfair-th", "{ y: [0, 22, 0], rotation: [0, -4, 0] }", 0.85, f2(d - 0.95), 0.45)}
${bearIdle("unfair-br", 0.3, f2(d - 0.4))}
      gsap.set("#unfair-tr-ms", { svgOrigin: "100 100" });
${loopKF("#unfair-tr-ms", "{ skewX: [0, 4, 0, -4, 0] }", 0, f2(d - 0.1), 1.8)}
      tl.fromTo("#unfair-td", { opacity: 0, y: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.6);
      tl.to("#unfair-td", { y: 30, opacity: 0, duration: 0.5, ease: "power1.in" }, 0.9);`));
}

// ================= KARIKATUR: the sepia newspaper page, a pen draws the own line drawing (c08) =================
{
  const p = "karikatur";
  const [s, d] = S(p);
  // pen path: the nib follows a few points of the drawing (page box 140,760 scale 480/600 = 0.8; drawing offset 212,150)
  const PX = (x) => f1(140 + (212 + x) * 0.8 - 40 * 0.8 - 0), PY = (y) => f1(760 + (150 + y) * 0.8 - 296 * 0.8);
  const pts = [[220, 216], [264, 258], [180, 300], [250, 420], [116, 412], [128, 352], [300, 520]];
  scenes.push(scene(p, "Sepia-Zeitungsseite, Feder zeichnet eigene Strichzeichnung (Baer, Hut, Herz)", s, d, "",
    `${box("karikatur-pg", "karikatur-stk", 140, 760, 480, 624, NEWS("karikatur-pg"))}
${box("karikatur-pn", "karikatur-stk", 0, 0, 64, 240, PEN(), "50% 100%")}
${SPARKS(p, [[760, 900], [880, 1180]], 56)}`,
    `${pop("#karikatur-pg", 0, 0.85, 0.3, -4)}
      gsap.set("#karikatur-pg", { rotation: -2 });
${NEWSINK.map((_, i) => `      tl.fromTo("#karikatur-pg-d${i}", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${f2(1.3 / NEWSINK.length + 0.05)}, ease: "none", immediateRender: true }, ${f2(0.25 + (i * 1.3) / NEWSINK.length)});`).join("\n")}
      gsap.set("#karikatur-pn", { rotation: 28, transformOrigin: "50% 100%", x: ${PX(pts[0][0])}, y: ${PY(pts[0][1])} });
${seq("#karikatur-pn", pts.map(([x, y]) => ({ x: +PX(x), y: +PY(y) })), 0.2, 1.45, "sine.inOut")}
      tl.fromTo("#karikatur-pn", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 0);
      tl.to("#karikatur-pn", { x: 760, y: 980, rotation: 18, duration: 0.3, ease: "power2.out" }, 1.7);
      tl.fromTo(["#karikatur-s0", "#karikatur-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.55);
${twinkle(p, 2, 1.55, f2(d - 1.65))}`));
}

// ================= LADEN: a shop window; a hand holds the newspaper with the bear drawing (c09) =================
{
  const p = "laden";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schaufenster eines Ladens, Hand haelt Zeitung mit Baeren-Zeichnung", s, d, "",
    `${box("laden-sh", "laden-stk", 130, 740, 820, 620, SHOP("laden-sh"))}
${box("laden-hn", "laden-stk", 145, 1010, 480, 371, HANDNEWS(), "0% 60%")}
${box("laden-ex", "laden-stk", 600, 1000, 56, 130, EXM(), "50% 100%")}`,
    `${pop("#laden-sh", 0, 0.9, 0.25)}
      tl.fromTo("#laden-hn", { x: -40, scale: 0.85, opacity: 1 }, { x: 0, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#laden-ex", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.55);
${loopKF("#laden-ex", "{ rotation: [0, -10, 0, 10, 0] }", 0.8, f2(d - 0.9), 0.6)}
${loopKF("#laden-hn", "{ rotation: [0, -2, 0, 2, 0], y: [0, -6, 0, -6, 0] }", 0.4, f2(d - 0.5), 0.9)}`));
}

// ================= NAEHEN: needle and thread; the plush bear comes together piece by piece, the buttons pop on (c10) =================
{
  const p = "naehen";
  const [s, d] = S(p);
  // plush box 170,860 w 360 (scale 1.2): needle stitches along head seam, belly seam, arm seams
  const PB = (x, y) => [f1(230 + x * 1.2), f1(860 + y * 1.2)];
  const route = [[150, 40], [150, 82], [150, 214], [150, 312], [214, 214], [230, 262], [190, 300], [150, 312]].map(([x, y]) => { const [X, Y] = PB(x, y); return { x: f1(X - 314 * 0.8), y: f1(Y - 60 * 0.8) }; });
  scenes.push(scene(p, "Nadel und Faden, Pluesch-Teddy entsteht Stueck fuer Stueck, Knopfaugen", s, d, "",
    `${box("naehen-pb", "naehen-stk", 230, 860, 360, 444, PLUSH("naehen-pb"), "50% 100%")}
${box("naehen-sp", "naehen-stk", 660, 1170, 112, 136, SPOOL(), "50% 100%")}
${box("naehen-nd", "naehen-stk", 0, 0, 256, 96, NEEDLE(), "98% 50%")}
${SPARKS(p, [[600, 900], [130, 1000]], 54)}`,
    `${pop("#naehen-pb", 0, 0.9, 0.25)}
${pop("#naehen-sp", 0, 0.8, 0.25)}
      // the pieces fly in (head and body are there from the first frame)
      tl.fromTo("#naehen-pb-aL", { x: -90, y: 20 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.05);
      tl.fromTo("#naehen-pb-aR", { x: 90, y: 20 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.12);
      tl.fromTo("#naehen-pb-lL", { x: -60, y: 70 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.18);
      tl.fromTo("#naehen-pb-lR", { x: 60, y: 70 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.24);
      tl.fromTo("#naehen-pb-eL", { x: -40, y: -60 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.3);
      tl.fromTo("#naehen-pb-eR", { x: 40, y: -60 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.36);
      gsap.set("#naehen-pb-bt", { svgOrigin: "150 108" });
      tl.fromTo("#naehen-pb-bt", { scale: 0 }, { scale: 1, duration: 0.2, ease: "back.out(3)", immediateRender: true }, 1.5);
      // the needle stitches along the seams (tip on the seam)
      gsap.set("#naehen-nd", { rotation: -30, x: ${route[0].x}, y: ${route[0].y} });
${seq("#naehen-nd", route, 0.35, 1.15, "sine.inOut")}
      tl.fromTo("#naehen-nd", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 0.3);
      tl.to("#naehen-nd", { x: 520, y: 1000, rotation: -10, duration: 0.3, ease: "power2.out" }, 1.52);
      tl.fromTo(["#naehen-s0", "#naehen-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.6);
${twinkle(p, 2, 1.6, f2(d - 1.7))}
${loopKF("#naehen-sp", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= SCHILD: the shop window with the sign "TEDDY'S BEAR", the plush bear sits in front (c11) =================
{
  const p = "schild";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schaufenster mit Schild TEDDY'S BEAR, Pluesch-Teddy sitzt davor", s, d, "",
    `${box("schild-sh", "schild-stk", 130, 740, 820, 620, SHOP("schild-sh", false))}
${plate("schild-pl", 300, 930, 400, 190, "TEDDY&rsquo;S|BEAR", 74, `background:${CREAM};`, K)}
${box("schild-pb", "schild-stk", 340, 1128, 250, 308, PLUSH("schild-pb", { bow: true }), "50% 100%")}
${SPARKS(p, [[770, 960], [800, 1200]], 56)}`,
    `${pop("#schild-sh", 0, 0.92, 0.25)}
${popWhole("#schild-pl", 0, -6, -2)}
${pop("#schild-pb", 0.06, 0.7, 0.3, 0, 30)}
      gsap.set("#schild-pb-aR", { svgOrigin: "214 208" }); gsap.set("#schild-pb-hd", { svgOrigin: "150 200" });
${loopKF("#schild-pb-aR", "{ rotation: [0, -40, 0] }", 0.4, f2(d - 0.9), 0.5)}
${loopKF("#schild-pb-hd", "{ rotation: [0, 6, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#schild-pl", "{ rotation: [-2, 2, -2] }", 0.3, f2(d - 0.8), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= NAME: a name tag THEODORE, an arrow, then TEDDY (c12) =================
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Namensschild THEODORE, Pfeil, TEDDY", s, d, "",
    `${box("name-tg", "name-stk", 210, 760, 560, 280, TAG())}
${plate("name-p1", 270, 870, 440, 130, "THEODORE", 80, `background:#fff;`, K)}
${box("name-ar", "name-stk", 452, 1060, 76, 114, DOWNARR(), "50% 0%")}
${plate("name-p2", 320, 1196, 340, 140, "TEDDY", 96, `background:${YEL};`, K)}
${box("name-pb", "name-stk", 125, 1160, 200, 246, PLUSH("name-pb"), "50% 100%")}
${SPARKS(p, [[720, 1220], [270, 1100]], 54)}`,
    `${pop("#name-tg", 0, 0.85, 0.25)}
${popWhole("#name-p1", 0, -4, 0)}
${pop("#name-pb", 0.05, 0.7, 0.25)}
      tl.fromTo("#name-ar", { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.55);
${popWhole("#name-p2", 0.85, 8, 0)}
      tl.to("#name-p2", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 1.1);
      tl.fromTo(["#name-s0", "#name-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.0);
${twinkle(p, 2, 1.0, f2(d - 1.1))}
      gsap.set("#name-pb-aR", { svgOrigin: "214 208" });
${loopKF("#name-pb-aR", "{ rotation: [0, -40, 0] }", 0.3, f2(d - 0.4), 0.5)}
${loopKF("#name-ar", "{ y: [0, 10, 0] }", 0.9, f2(d - 1.0), 0.5)}
${plateOut("#name-p1", d)}
${plateOut("#name-p2", d)}`));
}

// ================= MESSE: the timber-framed fair hall with bunting (c13, badge 1903) =================
{
  const p = "messe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Messehalle mit Fachwerk, Wimpel, warmes Licht im Tor", s, d, "",
    `${box("messe-hl", "messe-stk", 130, 765, 820, 620, HALL("messe-hl"), "50% 100%")}
${SPARKS(p, [[120, 860], [960, 900]], 50)}`,
    `${pop("#messe-hl", 0, 0.85, 0.3, 0, 30)}
${loopKF("#messe-hl-fl", "{ y: [0, 6, 0] }", 0.2, f2(d - 0.3), 0.7)}
${loopKF("#messe-hl-gl", "{ opacity: [1, 0.55, 1] }", 0.2, f2(d - 0.3), 0.7)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= STAND: a fair stand, a jointed plush bear on the table moves its arms and legs (c14) =================
{
  const p = "stand";
  const [s, d] = S(p);
  scenes.push(scene(p, "Messestand, Pluesch-Baer mit beweglichen Armen und Beinen", s, d, "",
    `${box("stand-st", "stand-stk", 150, 760, 760, 600, STAND(), "50% 100%")}
${box("stand-pb", "stand-stk", 400, 880, 260, 321, PLUSH("stand-pb", { joint: true }), "50% 100%")}
${box("stand-a0", "stand-stk", 300, 950, 70, 94, ARCS())}
${box("stand-a1", "stand-stk", 690, 950, 70, 94, ARCS(), "50% 50%")}`,
    `${pop("#stand-st", 0, 0.9, 0.25)}
${pop("#stand-pb", 0.05, 0.7, 0.3, 0, 30)}
      gsap.set("#stand-pb-aL", { svgOrigin: "86 208" }); gsap.set("#stand-pb-aR", { svgOrigin: "214 208" });
      gsap.set("#stand-pb-lL", { svgOrigin: "104 300" }); gsap.set("#stand-pb-lR", { svgOrigin: "196 300" });
      gsap.set("#stand-a1", { scaleX: -1 });
      // movable arms and legs: they swing around their joint discs
${loopKF("#stand-pb-aL", "{ rotation: [0, 60, 0] }", 0.35, f2(d - 0.45), 0.6)}
${loopKF("#stand-pb-aR", "{ rotation: [0, -60, 0] }", 0.35, f2(d - 0.45), 0.6)}
${loopKF("#stand-pb-lL", "{ rotation: [0, 22, 0] }", 0.5, f2(d - 0.6), 0.6)}
${loopKF("#stand-pb-lR", "{ rotation: [0, -22, 0] }", 0.5, f2(d - 0.6), 0.6)}
      tl.fromTo(["#stand-a0", "#stand-a1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.4);
${loopKF("#stand-a0", "{ opacity: [1, 0.3, 1] }", 0.55, f2(d - 0.65), 0.6)}
${loopKF("#stand-a1", "{ opacity: [1, 0.3, 1] }", 0.55, f2(d - 0.65), 0.6)}`));
}

// ================= BESTELLT: an order slip, a stamp hits it, crates stack up (c15, the punchline) =================
{
  const p = "bestellt";
  const [s, d] = S(p);
  const CR = [[440, 1300], [440, 1172], [440, 1044], [300, 1300]];
  scenes.push(scene(p, "Bestellzettel, Stempel knallt drauf, Kisten tuermen sich", s, d, "",
    `${box("bestellt-sl", "bestellt-stk", 128, 990, 280, 354, SLIP("bestellt-sl"))}
${box("bestellt-sp", "bestellt-stk", 240, 1080, 120, 165, STAMP(), "50% 100%")}
${CR.slice(0, 3).map(([l, t], i) => box(`bestellt-c${i}`, "bestellt-stk", l, t, 160, 128, CRATE(), "50% 100%")).join("\n")}`,
    `      gsap.set("#bestellt-sl", { rotation: -4 });
${pop("#bestellt-sl", 0, 0.85, 0.25)}
      // the stamp comes down and hits (the mark appears), then lifts away
      tl.fromTo("#bestellt-sp", { y: -50, opacity: 1 }, { y: 70, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.05);
      tl.set("#bestellt-sl-mk", { opacity: 1 }, 0.3);
      tl.to("#bestellt-sp", { keyframes: { scaleY: [1, 0.85, 1] }, duration: 0.15, ease: "none" }, 0.3);
      tl.to("#bestellt-sp", { y: -40, rotation: 14, x: 40, duration: 0.3, ease: "power2.out" }, 0.48);
      // the punchline hit: a jolt
      tl.to("#bestellt-out", { keyframes: { x: [0, -14, 12, -8, 5, 0], rotation: [0, -0.8, 0.6, -0.4, 0.2, 0] }, duration: 0.4, ease: "none" }, 0.32);
${CR.slice(0, 3).map((_, i) => `      tl.fromTo("#bestellt-c${i}", { y: ${i === 2 ? -40 : -90}, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, ${f2(0.45 + i * 0.25)});
      tl.to("#bestellt-c${i}", { keyframes: { scaleY: [1, 0.86, 1.04, 1] }, duration: 0.25, ease: "none" }, ${f2(0.7 + i * 0.25)});`).join("\n")}
${loopKF("#bestellt-sl", "{ rotation: [-4, -1, -4] }", 0.8, f2(d - 0.9), 1.0)}
${loopKF("#bestellt-sp", "{ y: [-40, -56, -40] }", 0.8, f2(d - 0.9), 0.7)}`));
}

// ================= FRAGE + loop: the plush bear waves, a speech bubble; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-sl`, `#${hp}-pb`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`];
  scenes.push(scene(p, "Pluesch-Teddy winkt, Sprechblase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-pb", "frage-stk", 150, 960, 330, 407, PLUSH("frage-pb", { bow: true }), "50% 100%")}
${box("frage-bb", "frage-stk", 520, 790, 300, 230, BUBBLE("frage-bb"), "20% 100%")}
${box("frage-h0", "frage-stk", 560, 1080, 80, 72, HEART())}
${box("frage-h1", "frage-stk", 700, 1120, 64, 58, HEART())}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1", { scale: 1, rotation: 0 });
${pop("#frage-pb", 0, 0.7, 0.3, 0, 30)}
      gsap.set("#frage-pb-aR", { svgOrigin: "214 208" }); gsap.set("#frage-pb-hd", { svgOrigin: "150 200" });
${loopKF("#frage-pb-aR", "{ rotation: [0, -50, 0] }", 0.25, f2(LOOP - 0.6), 0.5)}
${loopKF("#frage-pb-hd", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(LOOP - 0.6), 1.0)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
${[0, 1, 2].map((i) => loopKF(`#frage-bb-d${i}`, "{ y: [0, -14, 0] }", f2(0.45 + i * 0.12), f2(LOOP - 0.85 - i * 0.12), 0.6)).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#frage-h${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.5 + i * 0.2)});
${loopKF(`#frage-h${i}`, "{ scale: [1, 1.15, 1] }", f2(0.7 + i * 0.2), f2(LOOP - 1.1 - i * 0.2), 0.5)}`).join("\n")}
      // everything leaves in the last 6 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to(["#frage-pb", "#frage-bb", "#frage-h0", "#frage-h1"], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.2)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
