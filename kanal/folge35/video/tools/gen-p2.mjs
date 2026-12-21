// ================= own drawings (Folge 35) =================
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
// --- a green plus (pharmacy cross, viewBox 100 x 100; green, so it is never the red-cross emblem) ---
const PLUS = (col = GREEN) => SV(100, 100, `<path d="M36 6 H64 V36 H94 V64 H64 V94 H36 V64 H6 V36 H36 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M42 14 V40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);

// --- the OLD ketchup bottle (viewBox 240 x 560): NO brand. Round shoulders, a long neck, a cork, glass with red ketchup inside, an
// oval cream label with a green pharmacy cross (no text, no keystone, no neck band) ---
const BOTTLE = (p) => SV(240, 560, `<path d="M96 46 H144 V150 C144 200 220 212 220 272 V508 Q220 546 184 546 H56 Q20 546 20 508 V272 C20 212 96 200 96 150 Z" fill="${GLASS}" fill-opacity=".45" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M103 118 H137 V154 C137 208 211 218 211 276 V504 Q211 537 180 537 H60 Q29 537 29 504 V276 C29 218 103 208 103 154 Z" fill="${KET}"/>
  <path d="M40 300 C40 260 60 240 90 226" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".4"/><path d="M200 300 V480" stroke="${KETD}" stroke-width="10" stroke-linecap="round" opacity=".6"/>
  <path d="${ell(120, 386, 82, 90)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/><path d="${ell(120, 386, 70, 78)}" fill="none" stroke="${GREEND}" stroke-width="4" stroke-dasharray="10 7"/>
  <g transform="translate(84 350) scale(0.72)">${inner(PLUS())}</g>
  <path d="M110 70 V140" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
  <g id="${p}-ck"><path d="${rr(88, 6, 64, 54, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M100 20 H140 M100 36 H132" stroke="${WOODD}" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`);
// --- a medicine spoon with ketchup and four tomato pills on it (viewBox 360 x 140), bowl at the right ---
const SPOON = () => SV(360, 140, `${outl("M18 92 Q120 84 214 72", STEEL, 22, 14)}<path d="${ell(282, 68, 72, 46)}" fill="${STEEL}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(286, 66, 54, 30)}" fill="${KET}"/><path d="M40 86 H150" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  ${[[252, 50], [300, 40], [322, 70], [276, 78]].map(([x, y]) => `<g transform="translate(${x - 22} ${y - 23}) scale(0.44)">${inner(PILL())}</g>`).join("")}`);

// --- the doctor silhouette (viewBox 400 x 560), profile to the right: a tall top hat with a band, a coat with lapels, a bow tie
// hint, a high collar; flat navy with outline (no portrait). <p>-hd head group ---
const DOC = (p) => SV(400, 560, `<path d="M20 560 C24 470 96 432 170 420 L258 420 C330 432 384 470 392 560 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M190 424 L170 520 M238 424 L258 520" fill="none" stroke="${SILL}" stroke-width="7" stroke-linecap="round"/>
  <path d="${rr(178, 340, 72, 96, 20)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M190 430 L214 444 L238 430 L238 462 L214 448 L190 462 Z" fill="${SILL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <g id="${p}-hd"><path d="M214 206 C262 206 290 238 293 276 L318 320 L292 330 C290 362 262 388 214 388 C168 388 134 346 134 296 C134 246 168 206 214 206 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${ell(194, 302, 12, 19)}" fill="${SILD}" stroke="${K}" stroke-width="4"/><path d="M160 260 C150 300 156 330 170 350" fill="none" stroke="${SILD}" stroke-width="10" stroke-linecap="round"/>
    <path d="M152 216 L162 40 H282 L290 216 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M156 178 H288" stroke="${SILL}" stroke-width="16"/>
    <path d="M178 60 V160" stroke="${SILL}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    <path d="${ell(222, 214, 118, 18)}" fill="${SILD}" stroke="${K}" stroke-width="6"/></g>`);
// --- a light bulb (viewBox 200 x 280): <p>-gl the lit glass (yellow), <p>-ry rays ---
const BULB = (p) => { let ry = ""; for (let i = 0; i < 7; i++) { const a = (-180 + i * 30) * Math.PI / 180; ry += `M${f1(100 + 96 * Math.cos(a))} ${f1(100 + 96 * Math.sin(a))} L${f1(100 + 124 * Math.cos(a))} ${f1(100 + 124 * Math.sin(a))} `; }
  return SV(200, 280, `<g id="${p}-ry">${outl(ry, YEL, 10, 10)}</g>
  <path d="M100 18 C146 18 178 52 178 96 C178 130 154 148 142 172 H58 C46 148 22 130 22 96 C22 52 54 18 100 18 Z" fill="#FFF6C8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-gl" d="M100 18 C146 18 178 52 178 96 C178 130 154 148 142 172 H58 C46 148 22 130 22 96 C22 52 54 18 100 18 Z" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M78 168 V128 L92 110 L100 126 L108 110 L122 128 V168" fill="none" stroke="#C9871A" stroke-width="6" stroke-linejoin="round"/>
  <path d="M52 76 Q60 46 88 38" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(60, 170, 80, 74, 12)}" fill="${STEEL}" stroke="${K}" stroke-width="7"/><path d="M62 194 H138 M62 218 H138" stroke="${STEELD}" stroke-width="6"/><path d="M80 244 H120 L110 266 H90 Z" fill="${STEELD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`); };
// --- a tomato WITHOUT a face (viewBox 360 x 340): lobed body, creases, a highlight, a green calyx and stem ---
const TOMATO = (p) => SV(360, 340, `<path d="M180 64 C262 50 342 112 340 202 C338 292 270 332 180 332 C90 332 22 292 20 202 C18 112 98 50 180 64 Z" fill="${TOM}" stroke="${K}" stroke-width="8"/>
  <path d="M122 84 C100 130 104 184 122 226 M238 84 C260 130 256 184 238 226" fill="none" stroke="${TOMD}" stroke-width="7" stroke-linecap="round" opacity=".55"/>
  <path d="${ell(104, 140, 30, 18)}" transform="rotate(-30 104 140)" fill="#fff" opacity=".45"/><path d="M300 230 C292 280 250 306 200 312" fill="none" stroke="${TOMD}" stroke-width="10" stroke-linecap="round" opacity=".5"/>
  <g id="${p}-lf"><path d="${star(180, 70, 66, 20, 5)}" fill="${LEAF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(171, 10, 18, 58, 8)}" fill="${LEAFD}" stroke="${K}" stroke-width="6"/></g>`);
// --- a stylised belly (viewBox 320 x 360): a round tummy with a navel and a waistband (clipped), rumble lines <p>-zz at the sides ---
const BELLY = (p) => SV(320, 360, `<defs><clipPath id="${p}-cp"><path d="${ell(160, 178, 132, 150)}"/></clipPath></defs>
  <path d="${ell(160, 178, 132, 150)}" fill="${SKIN}" stroke="${K}" stroke-width="8"/>
  <g clip-path="url(#${p}-cp)"><path d="M0 262 H320 V360 H0 Z" fill="#4A6ACF"/><path d="M0 262 H320" stroke="${K}" stroke-width="7"/><path d="M0 284 H320" stroke="#6E8AE6" stroke-width="6" stroke-dasharray="14 10"/></g>
  <path d="${ell(160, 178, 132, 150)}" fill="none" stroke="${K}" stroke-width="8"/>
  <path d="M146 196 Q160 212 174 196" fill="none" stroke="${SKIND}" stroke-width="7" stroke-linecap="round"/><path d="M80 90 Q100 66 130 58" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/>
  <g id="${p}-zz">${outl("M-34 120 l14 14 l-14 14 l14 14 l-14 14", "#fff", 6, 8)}${outl("M354 120 l-14 14 l14 14 l-14 14 l14 14", "#fff", 6, 8)}</g>`);
// --- a gear path (centre, outer radius, teeth) ---
const GEARP = (cx, cy, R, n) => { const r0 = R * 0.78; let d = ""; for (let i = 0; i < n; i++) { const a0 = (i / n) * 2 * Math.PI, w = Math.PI / n;
  for (const [a, r] of [[a0 - w * 0.5, r0], [a0 - w * 0.3, R], [a0 + w * 0.3, R], [a0 + w * 0.5, r0]]) d += `${d ? "L" : "M"}${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))} `; }
  return d + "Z"; };
const GEAR = (p, col = YEL, n = 9) => SV(200, 200, `<g id="${p}-g"><path d="${GEARP(100, 100, 92, n)}" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(100, 100, 28)}" fill="${CREAM}" stroke="${K}" stroke-width="7"/></g>`);
// --- a stylised stomach (viewBox 340 x 360): a pink bean shape with the gullet at the top; two gears inside (<p>-g0 at 200 240,
// <p>-g1 at 128 196) ---
const STOMACH = (p) => SV(340, 360, `<path d="M112 14 C112 60 94 82 84 110 C54 190 72 300 170 322 C262 342 326 282 314 200 C304 140 252 128 222 156 C202 176 184 168 176 140 C168 110 172 60 172 14 Z" fill="${PINK}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M120 120 C102 170 104 250 160 286" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/><path d="M290 220 C284 270 248 300 206 304" fill="none" stroke="${PINKD}" stroke-width="9" stroke-linecap="round" opacity=".6"/>
  <g id="${p}-g0"><path d="${GEARP(214, 236, 54, 9)}" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(214, 236, 16)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/></g>
  <g id="${p}-g1"><path d="${GEARP(134, 188, 36, 7)}" fill="${STEEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(134, 188, 11)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/></g>`);

// --- a round pill tin (viewBox 440 x 320): lid <p>-ld (pivot 30 96), body with bands and a highlight. label: "plate" (a cream field
// left free for a DOM plate), "tomato" (a little tomato icon), "q" (a question mark), "bolt" (a clock and a lightning arrow:
// the stylised "works fast" symbol of the punchline, nothing gross), "none" ---
const MINITOM = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M0 -30 C38 -34 52 -6 50 12 C48 36 26 46 0 46 C-26 46 -48 36 -50 12 C-52 -6 -38 -34 0 -30 Z" fill="${TOM}" stroke="${K}" stroke-width="6"/><path d="${star(0, -26, 26, 8, 5)}" fill="${LEAF}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${ell(-22, -6, 10, 6)}" fill="#fff" opacity=".5"/></g>`;
const PBOX = (p, o = {}) => { const col = o.col || TIN, cold = o.cold || TIND, lid = o.lid || GOLD, lab = o.label || "plate";
  const icon = { plate: "", none: "", tomato: MINITOM(220, 192, 1.1),
    q: `<g transform="translate(176 140) scale(0.62)">${inner(QM(RED))}</g>`,
    bolt: `<path d="${circ(160, 196, 44)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M160 166 V196 L182 210" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M236 142 L292 142 L268 186 L304 186 L240 258 L254 206 L222 206 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>` }[lab];
  return SV(440, 320, `<path d="${rr(24, 84, 392, 226, 34)}" fill="${col}" stroke="${K}" stroke-width="8"/><path d="M28 116 H412 M28 282 H412" stroke="${cold}" stroke-width="7"/>
  <path d="M48 140 V258" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".4"/>
  ${lab === "plate" ? "" : `<path d="${rr(76, 130, 288, 132, 20)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>${icon}`}
  <g id="${p}-ld"><path d="${rr(10, 26, 420, 78, 28)}" fill="${lid}" stroke="${K}" stroke-width="8"/><path d="M40 50 H180" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>${MINITOM(330, 62, 0.52)}</g>`); };
// --- one red tomato pill (viewBox 100 x 100): round, a score line, a little green leaf mark, a highlight ---
const PILL = () => SV(100, 100, `<path d="${circ(50, 52, 42)}" fill="${TOM}" stroke="${K}" stroke-width="7"/><path d="M18 56 H82" stroke="${TOMD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M50 22 Q62 12 72 20 Q62 30 50 22 Z" fill="${LEAF}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${ell(34, 36, 10, 6)}" fill="#fff" opacity=".55"/>`);
// --- a cut pill (viewBox 360 x 200): two halves <p>-hL / <p>-hR; inside dull grey-beige chalk powder (no tomato red) ---
const CUTPILL = (p) => { const R = mulberry32(35); let sp = ""; for (let i = 0; i < 18; i++) sp += circ(f1(40 + R() * 100), f1(60 + R() * 80), f1(3 + R() * 3)) + " ";
  let sp2 = ""; for (let i = 0; i < 18; i++) sp2 += circ(f1(220 + R() * 100), f1(60 + R() * 80), f1(3 + R() * 3)) + " ";
  return SV(360, 200, `<g id="${p}-hL"><path d="M170 10 A90 90 0 0 0 170 190 Z" fill="${TOM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M160 26 A74 74 0 0 0 160 174 Z" fill="#D9D2C2" stroke="#A89E88" stroke-width="5"/><path d="${sp}" fill="#B8AE98"/></g>
  <g id="${p}-hR"><path d="M190 10 A90 90 0 0 1 190 190 Z" fill="${TOM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M200 26 A74 74 0 0 1 200 174 Z" fill="#D9D2C2" stroke="#A89E88" stroke-width="5"/><path d="${sp2}" fill="#B8AE98"/></g>`); };
// --- a big red X (viewBox 300 x 300), two strokes <p>-x0 / <p>-x1 with pathLength 1 (drawn on) ---
const BIGX = (p) => SV(300, 300, ["M50 50 L250 250", "M250 50 L50 250"].map((d, i) => `<path id="${p}-o${i}" d="${d}" pathLength="1" fill="none" stroke="${K}" stroke-width="64" stroke-linecap="round" stroke-dasharray="1 1"/><path id="${p}-x${i}" d="${d}" pathLength="1" fill="none" stroke="${RED}" stroke-width="44" stroke-linecap="round" stroke-dasharray="1 1"/>`).join(""));
// --- a fat arrow pointing up (viewBox 160 x 320); two colour layers <p>-gn (green) / <p>-rd (red, hidden at first) ---
const ARROWUP = (p) => { const d = "M80 10 L150 110 H110 V306 H50 V110 H10 Z";
  return SV(160, 320, `<path id="${p}-gn" d="${d}" fill="${GREEN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path id="${p}-rd" d="${d}" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round" opacity="0"/><path d="M64 130 V280" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".4"/>`); };
// --- a magnifying glass (viewBox 300 x 300): lens at 110 110 (r 86), wooden handle to the lower right ---
const LUPE = () => SV(300, 300, `<path d="M172 172 L276 276" stroke="${K}" stroke-width="50" stroke-linecap="round"/><path d="M176 176 L274 274" stroke="${WOOD}" stroke-width="34" stroke-linecap="round"/><path d="M196 196 L262 262" stroke="${WOODL}" stroke-width="8" stroke-linecap="round" opacity=".6"/>
  <path d="${circ(110, 110, 86)}" fill="${GLASS}" fill-opacity=".35" stroke="${K}" stroke-width="22"/><path d="${circ(110, 110, 86)}" fill="none" stroke="${STEEL}" stroke-width="10"/>
  <path d="M62 84 Q74 56 104 48" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>`);
// --- a test tube in a small wooden stand (viewBox 160 x 420): liquid <p>-lq, bubbles <p>-b0..2 ---
const TUBE = (p) => SV(160, 420, `<path d="M44 20 H116 V318 Q116 356 80 356 Q44 356 44 318 Z" fill="${GLASS}" fill-opacity=".35" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-lq" d="M50 190 Q80 180 110 190 V318 Q110 350 80 350 Q50 350 50 318 Z" fill="${TOML}"/>
  ${[0, 1, 2].map((i) => `<path id="${p}-b${i}" d="${circ(64 + i * 16, 320 - i * 22, 7 - i)}" fill="#fff" opacity=".75"/>`).join("")}
  <path d="M60 40 V170" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/><path d="${rr(34, 8, 92, 22, 10)}" fill="${GLASS}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(8, 300, 144, 40, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(18, 340, 26, 72, 6)} ${rr(116, 340, 26, 72, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>`);
// --- a small dish with three pills (viewBox 400 x 140) ---
const DISH = () => SV(400, 140, `<path d="${ell(200, 96, 186, 38)}" fill="#F4F6FB" stroke="${K}" stroke-width="8"/><path d="${ell(200, 90, 150, 24)}" fill="#DCE2EE"/>
  ${[[130, 70], [200, 58], [270, 72]].map(([x, y]) => `<g transform="translate(${x - 34} ${y - 36}) scale(0.68)">${inner(PILL())}</g>`).join("")}`);
// --- an own sepia newspaper ad (viewBox 380 x 520): a double frame, a dark band with stars (no name, no text), a drawn pill tin and a
// tomato in brown ink, text as lines, a pointing star. v: layout variant ---
const AD = (p, v = 0) => { let lines = ""; for (let i = 0; i < 5; i++) lines += `M44 ${380 + i * 24} H${i === 4 ? 220 : 336} `;
  const tin = `<path d="${rr(v ? 196 : 52, 168, 140, 96, 14)}" fill="none" stroke="${INK}" stroke-width="7"/><path d="${rr(v ? 188 : 44, 150, 156, 30, 10)}" fill="${SEPD}" stroke="${INK}" stroke-width="6"/><path d="${circ(v ? 266 : 122, 222, 22)}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  const tom = `<g transform="translate(${v ? 118 : 262} 216) scale(0.95)"><path d="M0 -30 C38 -34 52 -6 50 12 C48 36 26 46 0 46 C-26 46 -48 36 -50 12 C-52 -6 -38 -34 0 -30 Z" fill="none" stroke="${INK}" stroke-width="7"/><path d="${star(0, -26, 26, 8, 5)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return SV(380, 520, `<path d="M10 10 H370 V510 H10 Z" fill="${SEP}" stroke="${K}" stroke-width="8"/><path d="M26 26 H354 V494 H26 Z" fill="none" stroke="${INK}" stroke-width="5"/>
  <path d="M40 44 H340 V112 H40 Z" fill="${INK}" opacity=".88"/><path d="${star(78, 78, 18, 8)} ${star(302, 78, 18, 8)} ${star(190, 78, 14, 6)}" fill="${SEP}"/>
  <path d="M110 70 H160 M220 70 H270 M110 90 H160 M220 90 H270" stroke="${SEP}" stroke-width="8" stroke-linecap="round" opacity=".5"/>
  ${tin}${tom}<path d="M44 300 H336 M44 312 H336" stroke="${INK}" stroke-width="4"/>
  <path d="M60 340 H320" stroke="${INK}" stroke-width="16" stroke-linecap="round" opacity=".75"/>
  <path d="${lines}" stroke="${SEPD}" stroke-width="10" stroke-linecap="round"/>
  <path d="${star(300, 470, 16, 7)}" fill="${INK}"/><path d="M10 510 H370 V10" fill="none" stroke="${SEPD}" stroke-width="6" opacity=".5"/>`); };
// --- red cross-out strokes over an ad (viewBox 380 x 520): <p>-c0 / <p>-c1 with pathLength 1 ---
const CROSS = (p) => SV(380, 520, ["M40 60 L340 460", "M340 60 L40 460"].map((d, i) => `<path id="${p}-k${i}" d="${d}" pathLength="1" fill="none" stroke="${K}" stroke-width="46" stroke-linecap="round" stroke-dasharray="1 1"/><path id="${p}-c${i}" d="${d}" pathLength="1" fill="none" stroke="${RED}" stroke-width="30" stroke-linecap="round" stroke-dasharray="1 1"/>`).join(""));
// --- a coin seen from the front (viewBox 100 x 100), a star in the middle (no currency sign) ---
const COIN = () => SV(100, 100, `<path d="${circ(50, 50, 44)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/><path d="${circ(50, 50, 32)}" fill="none" stroke="${GOLDD}" stroke-width="5"/><path d="${star(50, 50, 18, 8)}" fill="${GOLDD}"/><path d="M26 34 Q32 22 44 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
// --- a coin lying in a stack (viewBox 140 x 50) ---
const COINS = () => SV(140, 50, `<path d="M8 18 V30 Q8 44 70 44 Q132 44 132 30 V18" fill="${GOLDD}" stroke="${K}" stroke-width="6"/><path d="${ell(70, 18, 62, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${star(70, 18, 9, 4)}" fill="${GOLDD}"/>`);
// --- a fries tray (viewBox 360 x 380): red-white striped paper cup, fries sticking out, a ketchup dollop <p>-kd on top ---
const FRIES = (p) => { let fr = ""; const F = [[86, 40, -10], [126, 20, -4], [166, 6, 2], [206, 14, 6], [246, 30, 10], [106, 70, -16], [226, 60, 14], [150, 54, -2], [190, 44, 4]];
  for (const [x, y, r] of F) fr += `<path d="${rr(x, y, 30, 200, 6)}" transform="rotate(${r} ${x + 15} 240)" fill="${FRY}" stroke="${K}" stroke-width="6"/><path d="M${x + 9} ${y + 16} V${y + 120}" transform="rotate(${r} ${x + 15} 240)" stroke="#FFE69A" stroke-width="5" stroke-linecap="round"/>`;
  let st = ""; for (let i = 0; i < 6; i++) st += `<path d="M${40 + i * 48} 150 H${64 + i * 48} L${74 + i * 36 * 0.9} 370 H${60 + i * 36 * 0.9} Z" fill="${RED}"/>`;
  return SV(360, 380, `${fr}<defs><clipPath id="${p}-cp"><path d="M30 150 H330 L292 370 H68 Z"/></clipPath></defs>
  <path d="M30 150 H330 L292 370 H68 Z" fill="#fff"/><g clip-path="url(#${p}-cp)">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${10 + i * 50} 150 H${36 + i * 50} L${50 + i * 40} 370 H${24 + i * 40} Z" fill="${RED}"/>`).join("")}</g>
  <path d="M30 150 H330 L292 370 H68 Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M26 150 H334" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
  <g id="${p}-kd"><path d="M120 58 C130 26 170 16 196 30 C224 18 262 34 254 66 C270 84 246 104 222 96 C206 112 170 114 156 98 C128 106 104 84 120 58 Z" fill="${KET}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M150 46 Q168 34 188 40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/></g>`); };
// --- a sauce bowl (viewBox 260 x 200): white bowl, sauce top (col), one fry dipped in it ---
const BOWL = (p, col, cold) => SV(260, 200, `<g id="${p}-fr"><path d="${rr(150, 0, 28, 150, 6)}" transform="rotate(16 164 120)" fill="${FRY}" stroke="${K}" stroke-width="6"/></g>
  <path d="M12 84 H248 Q240 192 130 192 Q20 192 12 84 Z" fill="#F4F6FB" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(130, 84, 118, 26)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M70 78 Q100 66 136 70" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M200 96 Q206 110 198 124" fill="none" stroke="${cold}" stroke-width="8" stroke-linecap="round"/>
  <path d="M40 120 Q60 160 110 172" fill="none" stroke="#C9D3E6" stroke-width="9" stroke-linecap="round"/>`);
// --- speed lines (viewBox 120 x 160) ---
const SPEED = (dir = 1) => SV(120, 160, `${outl(dir > 0 ? "M10 30 H100 M30 80 H110 M10 130 H90" : "M110 30 H20 M90 80 H10 M110 130 H30", "#fff", 8, 8)}`);
// --- a curved arrow (viewBox 240 x 140) from the left to the right ---
const CARROW = () => SV(240, 140, outl("M16 110 C60 20 160 10 214 70 M180 70 H218 V30", YEL, 14, 12));
// --- a small lightning bolt (viewBox 90 x 140) ---
const BOLT = () => SV(90, 140, `<path d="M50 6 L12 78 H42 L30 134 L80 52 H50 L64 6 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the old ketchup bottle big, a spoon with ketchup, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-bt`, cls, 230, 800, 270, 630, BOTTLE(`${p}-bt`), "50% 100%")}
${box(`${p}-sp`, cls, 548, 1140, 400, 156, SPOON(), "10% 60%")}
${box(`${p}-qm`, cls, 820, 812, 114, 160, QM(), "50% 100%")}
${SPARKS(p, [[150, 880], [600, 900], [700, 1360]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-bt", { rotation: 0, scaleY: 1 }); gsap.set("#${p}-sp", { rotation: -10, y: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-bt`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 2.6)}
${loopKF(`#${p}-sp`, "{ rotation: [-10, -14, -10], y: [0, -10, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: alte Ketchup-Flasche (ohne Marke) mit Apotheken-Plus, Loeffel mit Ketchup, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= IDEE: the doctor silhouette with a top hat, a light bulb lights up (c02) =================
{
  const p = "idee";
  const [s, d] = S(p);
  scenes.push(scene(p, "Arzt-Silhouette mit Zylinder, Gluehbirne leuchtet auf", s, d, "",
    `${box("idee-dc", "idee-stk", 160, 800, 420, 588, DOC("idee-dc"), "50% 100%")}
${box("idee-bl", "idee-stk", 650, 810, 190, 266, BULB("idee-bl"), "50% 100%")}
${SPARKS(p, [[900, 900], [620, 1150]], 52)}`,
    `${pop("#idee-dc", 0, 0.85, 0.3, 0, 30)}
${pop("#idee-bl", 0, 0.7, 0.25)}
      // the bulb is off at first, then it lights up with rays, and he looks up to it
      tl.fromTo("#idee-bl-gl", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: true }, 0.55);
      gsap.set("#idee-bl-ry", { svgOrigin: "100 100" });
      tl.fromTo("#idee-bl-ry", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.55);
      tl.to("#idee-bl", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 0.55);
${loopKF("#idee-bl-ry", "{ scale: [1, 1.08, 1], opacity: [1, 0.7, 1] }", 0.8, f2(d - 0.9), 0.5)}
      gsap.set("#idee-dc-hd", { svgOrigin: "214 380" });
      tl.fromTo("#idee-dc-hd", { rotation: 0 }, { rotation: -7, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.6);
${loopKF("#idee-dc-hd", "{ rotation: [-7, -3, -7] }", 0.95, f2(d - 1.05), 0.6)}
      tl.fromTo(["#idee-s0", "#idee-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.65);
${twinkle(p, 2, 0.65, f2(d - 0.75))}`));
}

// ================= GESUND: a big tomato without a face, hearts and sparkles (c03) =================
{
  const p = "gesund";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosse Tomate ohne Gesicht, Herzen und Funkeln", s, d, "",
    `${box("gesund-tm", "gesund-stk", 250, 860, 430, 406, TOMATO("gesund-tm"), "50% 100%")}
${box("gesund-h0", "gesund-stk", 720, 880, 120, 108, HEART())}
${box("gesund-h1", "gesund-stk", 120, 1000, 96, 86, HEART())}
${box("gesund-h2", "gesund-stk", 740, 1160, 90, 81, HEART())}
${SPARKS(p, [[200, 900], [700, 1060], [180, 1230]], 56)}`,
    `${pop("#gesund-tm", 0, 0.7, 0.3, 0, 40)}
${loopKF("#gesund-tm", "{ scaleY: [1, 0.95, 1.03, 1], scaleX: [1, 1.04, 0.98, 1] }", 0.3, f2(d - 0.4), 0.6)}
      gsap.set("#gesund-tm-lf", { svgOrigin: "180 70" });
${loopKF("#gesund-tm-lf", "{ rotation: [0, -8, 0, 8, 0] }", 0.3, f2(d - 0.4), 1.2)}
${[0, 1, 2].map((i) => `      tl.fromTo("#gesund-h${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.25 + i * 0.15)});
${loopKF(`#gesund-h${i}`, "{ scale: [1, 1.15, 1], y: [0, -8, 0] }", f2(0.5 + i * 0.15), f2(d - 0.6 - i * 0.15), 0.55)}`).join("\n")}
${twinkle(p, 3, 0, f2(d - 0.1))}`));
}

// ================= DURCHFALL: the bottle, a curved arrow to a stylised belly; a green plus appears, the rumble calms (c04) =================
{
  const p = "durchfall";
  const [s, d] = S(p);
  scenes.push(scene(p, "Flasche, Pfeil auf stilisierten Bauch, gruenes Plus", s, d, "",
    `${box("durchfall-bt", "durchfall-stk", 130, 860, 200, 467, BOTTLE("durchfall-bt"), "50% 100%")}
${box("durchfall-ar", "durchfall-stk", 330, 900, 240, 140, CARROW())}
${box("durchfall-by", "durchfall-stk", 600, 880, 300, 338, BELLY("durchfall-by"), "50% 100%")}
${box("durchfall-pl", "durchfall-stk", 700, 960, 100, 100, PLUS())}`,
    `${pop("#durchfall-bt", 0, 0.85, 0.25)}
${pop("#durchfall-by", 0, 0.85, 0.25)}
      tl.fromTo("#durchfall-ar", { opacity: 0, scale: 0.5, x: -40 }, { opacity: 1, scale: 1, x: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
${loopKF("#durchfall-ar", "{ x: [0, 12, 0] }", 0.45, f2(d - 0.55), 0.5)}
      // the belly rumbles (small shake, rumble lines), then the plus pops on and it calms down
${loopKF("#durchfall-by", "{ x: [0, -5, 5, 0] }", 0.1, 0.8, 0.2)}
      gsap.set("#durchfall-by-zz", { opacity: 1 });
      tl.to("#durchfall-by-zz", { opacity: 0, duration: 0.15, ease: "none" }, 1.0);
      tl.fromTo("#durchfall-pl", { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.95);
${loopKF("#durchfall-pl", "{ scale: [1, 1.12, 1] }", 1.2, f2(d - 1.3), 0.5)}
${loopKF("#durchfall-bt", "{ rotation: [0, 8, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= VERDAUUNG: a stylised stomach with turning gears, more gears beside it (c05) =================
{
  const p = "verdauung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Stilisierter Magen mit drehenden Zahnraedern", s, d, "",
    `${box("verdauung-st", "verdauung-stk", 330, 840, 380, 402, STOMACH("verdauung-st"), "50% 100%")}
${box("verdauung-g0", "verdauung-stk", 130, 1100, 160, 160, GEAR("verdauung-g0", STEEL, 9))}
${box("verdauung-g1", "verdauung-stk", 760, 960, 140, 140, GEAR("verdauung-g1", YEL, 8))}
${SPARKS(p, [[200, 920], [860, 1200]], 52)}`,
    `${pop("#verdauung-st", 0, 0.85, 0.3, 0, 30)}
${pop("#verdauung-g0", 0.05, 0.6, 0.25)}
${pop("#verdauung-g1", 0.1, 0.6, 0.25)}
      gsap.set("#verdauung-st-g0", { svgOrigin: "214 236" }); gsap.set("#verdauung-st-g1", { svgOrigin: "134 188" });
      tl.fromTo("#verdauung-st-g0", { rotation: 0 }, { rotation: 200, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#verdauung-st-g1", { rotation: 0 }, { rotation: -300, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#verdauung-g0", { rotation: 0 }, { rotation: -160, duration: ${f2(d - 0.35)}, ease: "none", immediateRender: false }, 0.35);
      tl.fromTo("#verdauung-g1", { rotation: 0 }, { rotation: 200, duration: ${f2(d - 0.35)}, ease: "none", immediateRender: false }, 0.35);
${loopKF("#verdauung-st", "{ scaleY: [1, 1.03, 1], rotation: [0, -2, 0] }", 0.3, f2(d - 0.4), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= PILLEN: the pill tin "TOMATE", its lid lifts, pills roll out (c06); Klotz gets one =================
{
  const p = "pillen";
  const [s, d] = S(p);
  const PILLS = [[620, 1010, 0.35], [750, 1080, 0.45], [870, 990, 0.55], [660, 1190, 0.6], [800, 1230, 0.7]];
  scenes.push(scene(p, "Pillendose TOMATE, Deckel hebt sich, rote Pillen kullern", s, d, "",
    `      <div id="pillen-bx" style="${abs(130, 920, 460, 334)}transform-origin:50% 100%;">
${box("pillen-tn", "pillen-stk", 0, 0, 460, 334, PBOX("pillen-tn", { label: "plate" }))}
${plate("pillen-pl", 58, 132, 344, 140, "TOMATE", 74, `background:${CREAM};`, KETD)}
      </div>
${PILLS.map(([x, y], i) => box(`pillen-p${i}`, "pillen-stk", x, y, 92, 92, PILL())).join("\n")}`,
    `${pop("#pillen-bx", 0, 0.85, 0.3, 0, 30)}
      gsap.set("#pillen-tn-ld", { svgOrigin: "24 100" });
      tl.fromTo("#pillen-tn-ld", { rotation: 0, y: 0 }, { rotation: -16, y: -30, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.25);
${loopKF("#pillen-tn-ld", "{ rotation: [-16, -12, -16] }", 0.5, f2(d - 0.6), 0.5)}
${PILLS.map(([x, y, t0], i) => `      tl.fromTo("#pillen-p${i}", { opacity: 0, x: ${560 - x}, y: ${960 - y}, rotation: -200, scale: 0.5 }, { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, ${t0});
${loopKF(`#pillen-p${i}`, "{ y: [0, -10, 0], rotation: [0, 10, 0] }", f2(t0 + 0.45), f2(d - t0 - 0.55), 0.5 + i * 0.07)}`).join("\n")}
${loopKF("#pillen-bx", "{ rotation: [0, -2, 0, 2, 0] }", 0.35, f2(d - 0.45), 1.0)}`));
}

// ================= GESCHAEFT: two own sepia ads (no names), coins fall onto a growing stack (c07) =================
{
  const p = "geschaeft";
  const [s, d] = S(p);
  const ST = [0, 1, 2, 3, 4];
  scenes.push(scene(p, "Eigene Sepia-Zeitungsanzeigen ohne Namen, Muenzen stapeln sich", s, d, "",
    `${box("geschaeft-a0", "geschaeft-stk", 110, 830, 340, 465, AD("geschaeft-a0", 0))}
${box("geschaeft-a1", "geschaeft-stk", 470, 870, 320, 438, AD("geschaeft-a1", 1))}
${ST.map((i) => box(`geschaeft-c${i}`, "geschaeft-stk", 830, 1330 - i * 36, 140, 50, COINS())).join("\n")}
${box("geschaeft-cf", "geschaeft-stk", 860, 900, 90, 90, COIN())}
${SPARKS(p, [[900, 1050], [470, 1340]], 50)}`,
    `${pop("#geschaeft-a0", 0, 0.85, 0.3, -6)}
${pop("#geschaeft-a1", 0.06, 0.85, 0.3, 6)}
      gsap.set("#geschaeft-a0", { rotation: -4 }); gsap.set("#geschaeft-a1", { rotation: 4 });
${loopKF("#geschaeft-a0", "{ rotation: [-4, -2, -4] }", 0.4, f2(d - 0.5), 1.1)}
${loopKF("#geschaeft-a1", "{ rotation: [4, 2, 4] }", 0.4, f2(d - 0.5), 1.1)}
      // the coin stack grows: each coin drops in from above
      gsap.set("#geschaeft-c0", { opacity: 1 });
${ST.slice(1).map((i) => `      tl.fromTo("#geschaeft-c${i}", { opacity: 0, y: -160 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.in", immediateRender: true }, ${f2(0.25 + i * 0.32)});
      tl.to("#geschaeft-c${i}", { keyframes: { scaleY: [1, 0.85, 1] }, duration: 0.12, ease: "none" }, ${f2(0.47 + i * 0.32)});`).join("\n")}
      // a single coin spins above the stack
${loopKF("#geschaeft-cf", "{ scaleX: [1, 0.15, 1], y: [0, -10, 0] }", 0, f2(d - 0.1), 0.5)}
${twinkle(p, 2, 0, f2(d - 0.1))}`));
}

// ================= NACHAHMER: many pill tins side by side (own copies with icons), they pop in one after another (c08) =================
{
  const p = "nachahmer";
  const [s, d] = S(p);
  const TINS = [
    [112, 950, { col: "#5A8FE0", cold: "#3A6AB8", lid: "#8FB6F2", label: "tomato" }], [326, 950, { col: "#46B06A", cold: "#2E8A4E", lid: "#7FD39A", label: "q" }],
    [540, 950, { col: "#A46ADB", cold: "#7C46B4", lid: "#C79CF0", label: "tomato" }], [754, 950, { col: TIN, cold: TIND, lid: GOLD, label: "q" }],
    [220, 1150, { col: "#E07A3A", cold: "#B8561E", lid: "#F4A66E", label: "q" }], [434, 1150, { col: "#3FB8B0", cold: "#22908A", lid: "#7ADAD4", label: "tomato" }],
    [648, 1150, { col: "#E0567A", cold: "#B8345A", lid: "#F48CA6", label: "tomato" }],
  ];
  scenes.push(scene(p, "Viele Pillendosen nebeneinander (Nachahmer), poppen nacheinander auf", s, d, "",
    TINS.map(([x, y, o], i) => box(`nachahmer-t${i}`, "nachahmer-stk", x, y, 210, 153, PBOX(`nachahmer-t${i}`, o), "50% 100%")).join("\n"),
    `${TINS.map((_, i) => `      tl.fromTo("#nachahmer-t${i}", { opacity: ${i < 2 ? 1 : 0}, scale: ${i < 2 ? 0.85 : 0.4}, y: ${i < 2 ? 20 : -40} }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, ${i < 2 ? 0 : f2(0.1 + i * 0.13)});
${loopKF(`#nachahmer-t${i}`, "{ y: [0, -14, 0], rotation: [0, 3, 0] }", f2(1.05 + i * 0.05), f2(d - 1.15 - i * 0.05), 0.55)}`).join("\n")}`));
}

// ================= PRUEFEN: a magnifying glass sweeps over a dish with pills, a test tube bubbles (c09) =================
{
  const p = "pruefen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Lupe gleitet ueber Schale mit Pillen, Reagenzglas blubbert", s, d, "",
    `${box("pruefen-tb", "pruefen-stk", 130, 850, 150, 394, TUBE("pruefen-tb"), "50% 100%")}
${box("pruefen-ds", "pruefen-stk", 340, 1230, 400, 140, DISH())}
${box("pruefen-lp", "pruefen-stk", 390, 920, 300, 300, LUPE(), "37% 37%")}
${SPARKS(p, [[860, 940], [300, 1330]], 50)}`,
    `${pop("#pruefen-tb", 0, 0.85, 0.25)}
${pop("#pruefen-ds", 0, 0.85, 0.25)}
${pop("#pruefen-lp", 0.05, 0.7, 0.3, -20)}
      // the lens sweeps over the pills (left, right, back to the middle), the bubbles rise
      tl.fromTo("#pruefen-lp", { x: 0, y: 0 }, { x: -120, y: 30, duration: 0.6, ease: "sine.inOut", immediateRender: false }, 0.35);
      tl.to("#pruefen-lp", { x: 130, y: 20, duration: 0.8, ease: "sine.inOut" }, 0.95);
      tl.to("#pruefen-lp", { x: 0, y: 0, duration: 0.45, ease: "sine.inOut" }, 1.75);
${[0, 1, 2].map((i) => `      tl.fromTo("#pruefen-tb-b${i}", { y: 0, opacity: 0.75 }, { y: -110, opacity: 0, duration: 0.7, ease: "power1.in", repeat: ${Math.max(0, Math.floor((d - 0.3 - i * 0.2) / 0.7) - 1)}, immediateRender: true }, ${f2(0.2 + i * 0.2)});`).join("\n")}
${loopKF("#pruefen-tb", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= KEINE: a pill is cut open (dull powder inside, no tomato), a big red X (c10) =================
{
  const p = "keine";
  const [s, d] = S(p);
  scenes.push(scene(p, "Aufgeschnittene Pille (innen nur Pulver, keine Tomate), grosses rotes X", s, d, "",
    `${box("keine-cp", "keine-stk", 160, 900, 480, 267, CUTPILL("keine-cp"))}
${box("keine-x", "keine-stk", 250, 860, 300, 300, BIGX("keine-x"))}
${box("keine-tm", "keine-stk", 740, 950, 180, 170, TOMATO("keine-tm"), "50% 100%")}
${box("keine-qm", "keine-stk", 790, 1150, 80, 112, QM("#fff"), "50% 100%")}`,
    `${pop("#keine-cp", 0, 0.85, 0.25)}
      tl.fromTo("#keine-cp-hL", { x: 10 }, { x: -30, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.1);
      tl.fromTo("#keine-cp-hR", { x: -10 }, { x: 30, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.1);
${pop("#keine-tm", 0, 0.8, 0.25)}
      tl.fromTo("#keine-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#keine-qm", "{ rotation: [0, -12, 0, 12, 0] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#keine-tm", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 0.9)}
      // the X strokes are drawn on, then the X stamps once
${[0, 1].map((i) => `      tl.fromTo(["#keine-x-o${i}", "#keine-x-x${i}"], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.14, ease: "power2.out", immediateRender: true }, ${f2(0.45 + i * 0.16)});`).join("\n")}
      tl.fromTo("#keine-x", { scale: 1 }, { keyframes: { scale: [1, 1.12, 1] }, duration: 0.25, ease: "none", immediateRender: false }, 0.78);
${loopKF("#keine-x", "{ rotation: [0, -3, 0, 3, 0] }", 1.1, f2(d - 1.2), 0.6)}`));
}

// ================= GEGENTEIL: the belly symbol again with a green plus between two green arrows; the arrows turn round and become
// red, the plus pops off, the belly rumbles (c11, "Gegen DURCHFALL? Im GEGENTEIL ...") =================
{
  const p = "gegenteil";
  const [s, d] = S(p);
  scenes.push(scene(p, "Bauch-Symbol mit gruenem Plus zwischen Pfeilen; Pfeile drehen sich um und werden rot, Plus faellt ab, Bauch grummelt", s, d, "",
    `${box("gegenteil-aL", "gegenteil-stk", 175, 890, 140, 280, ARROWUP("gegenteil-aL"))}
${box("gegenteil-aR", "gegenteil-stk", 765, 890, 140, 280, ARROWUP("gegenteil-aR"))}
${box("gegenteil-by", "gegenteil-stk", 390, 890, 300, 338, BELLY("gegenteil-by"), "50% 100%")}
${box("gegenteil-pl", "gegenteil-stk", 490, 960, 100, 100, PLUS())}`,
    `${pop("#gegenteil-aL", 0, 0.7, 0.25)}
${pop("#gegenteil-aR", 0.05, 0.7, 0.25)}
${pop("#gegenteil-by", 0, 0.85, 0.25)}
      // the green plus sits on the belly (it should help) ... then it pops off and the belly rumbles again
      gsap.set("#gegenteil-by-zz", { opacity: 0 });
      tl.fromTo("#gegenteil-pl", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.1);
      tl.to("#gegenteil-pl", { opacity: 0, scale: 0.3, rotation: 40, duration: 0.2, ease: "power2.in" }, 0.85);
      tl.to("#gegenteil-by-zz", { opacity: 1, duration: 0.1, ease: "none" }, 1.0);
${loopKF("#gegenteil-aL", "{ y: [0, -14, 0] }", 0.25, 0.5, 0.5)}
${loopKF("#gegenteil-aR", "{ y: [0, -14, 0] }", 0.25, 0.5, 0.5)}
      // the arrows turn round (180 degrees) and change colour half-way
${["aL", "aR"].map((a, i) => `      tl.fromTo("#gegenteil-${a}", { rotation: 0 }, { rotation: ${i ? -180 : 180}, duration: 0.45, ease: "back.inOut(1.4)", immediateRender: false }, ${f2(0.8 + i * 0.1)});
      tl.set("#gegenteil-${a}-rd", { opacity: 1 }, ${f2(1.02 + i * 0.1)}); tl.set("#gegenteil-${a}-gn", { opacity: 0 }, ${f2(1.02 + i * 0.1)});
${loopKF(`#gegenteil-${a}`, "{ y: [0, 14, 0] }", f2(1.35 + i * 0.1), f2(d - 1.45 - i * 0.1), 0.5)}`).join("\n")}
${loopKF("#gegenteil-by", "{ x: [0, -5, 5, 0] }", 1.0, f2(d - 1.1), 0.2)}`));
}

// ================= ABFUEHR (punchline): the pill tin with the clock + lightning arrow symbol shakes, speed lines, bolts (c12) =================
{
  const p = "abfuehr";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pillendose mit Uhr- und Blitz-Pfeil-Symbol wackelt, Speedlines, Blitze (nichts Ekliges)", s, d, "",
    `${box("abfuehr-tn", "abfuehr-stk", 230, 900, 500, 364, PBOX("abfuehr-tn", { label: "bolt", col: "#7A86A8", cold: "#55607E", lid: "#A9B4D0" }), "50% 100%")}
${box("abfuehr-sl", "abfuehr-stk", 125, 990, 110, 147, SPEED(-1))}
${box("abfuehr-sr", "abfuehr-stk", 750, 990, 110, 147, SPEED(1))}
${box("abfuehr-b0", "abfuehr-stk", 800, 880, 80, 124, BOLT())}
${box("abfuehr-b1", "abfuehr-stk", 150, 1180, 70, 109, BOLT())}`,
    `${pop("#abfuehr-tn", 0, 0.6, 0.25, -8)}
      gsap.set("#abfuehr-tn-ld", { svgOrigin: "24 100" });
${loopKF("#abfuehr-tn", "{ x: [0, -10, 10, -10, 10, 0], rotation: [0, -3, 3, -3, 3, 0] }", 0.25, f2(d - 0.35), 0.45)}
${loopKF("#abfuehr-tn-ld", "{ y: [0, -24, 0], rotation: [0, -6, 0] }", 0.25, f2(d - 0.35), 0.3)}
${[["sl", 0.15], ["sr", 0.2]].map(([k, t0]) => `      tl.fromTo("#abfuehr-${k}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, ${t0});
${loopKF(`#abfuehr-${k}`, `{ x: [0, ${k === "sl" ? -14 : 14}, 0], opacity: [1, 0.5, 1] }`, f2(t0 + 0.2), f2(d - t0 - 0.3), 0.3)}`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#abfuehr-b${i}", { opacity: 0, scale: 0.3, rotation: ${i ? -30 : 30} }, { opacity: 1, scale: 1, rotation: 0, duration: 0.18, ease: "power3.out", immediateRender: true }, ${f2(0.35 + i * 0.15)});
${loopKF(`#abfuehr-b${i}`, "{ scale: [1, 1.2, 1], rotation: [0, 10, 0] }", f2(0.55 + i * 0.15), f2(d - 0.65 - i * 0.15), 0.4)}`).join("\n")}`));
}

// ================= VORBEI: the two ads get crossed out with red strokes and sag (c13) =================
{
  const p = "vorbei";
  const [s, d] = S(p);
  scenes.push(scene(p, "Die Anzeigen werden rot durchgestrichen und sacken ab", s, d, "",
    `${box("vorbei-a0", "vorbei-stk", 160, 850, 330, 451, AD("vorbei-a0", 0), "50% 100%")}
${box("vorbei-a1", "vorbei-stk", 560, 870, 330, 452, AD("vorbei-a1", 1), "50% 100%")}
${box("vorbei-x0", "vorbei-stk", 160, 850, 330, 451, CROSS("vorbei-x0"))}
${box("vorbei-x1", "vorbei-stk", 560, 870, 330, 452, CROSS("vorbei-x1"))}`,
    `${pop("#vorbei-a0", 0, 0.9, 0.25)}
${pop("#vorbei-a1", 0.05, 0.9, 0.25)}
${[0, 1].map((i) => [0, 1].map((k) => `      tl.fromTo(["#vorbei-x${i}-k${k}", "#vorbei-x${i}-c${k}"], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.16, ease: "power2.out", immediateRender: true }, ${f2(0.35 + i * 0.4 + k * 0.18)});`).join("\n")).join("\n")}
      // after the cross-out both sag a little (rotation and squash from the bottom), together with their strokes
${[0, 1].map((i) => `      tl.fromTo(["#vorbei-a${i}", "#vorbei-x${i}"], { rotation: 0, scaleY: 1 }, { rotation: ${i ? 6 : -6}, scaleY: 0.96, duration: 0.4, ease: "power2.out", immediateRender: false }, ${f2(0.8 + i * 0.4)});
${["a", "x"].map((k) => loopKF(`#vorbei-${k}${i}`, `{ rotation: [${i ? 6 : -6}, ${i ? 4 : -4}, ${i ? 6 : -6}] }`, f2(1.25 + i * 0.4), f2(d - 1.35 - i * 0.4), 0.6)).join("\n")}`).join("\n")}
      gsap.set(["#vorbei-x0", "#vorbei-x1"], { transformOrigin: "50% 100%" });`));
}

// ================= SOSSE: the old bottle and a fries tray; a ketchup dollop lands on the fries (c14); Klotz dips his fry =================
{
  const p = "sosse";
  const [s, d] = S(p);
  scenes.push(scene(p, "Alte Flasche und Pommes-Schale, Ketchup-Klecks landet auf den Pommes", s, d, "",
    `${box("sosse-bt", "sosse-stk", 130, 820, 190, 443, BOTTLE("sosse-bt"), "50% 100%")}
${box("sosse-fr", "sosse-stk", 380, 880, 360, 380, FRIES("sosse-fr"), "50% 100%")}
${box("sosse-h0", "sosse-stk", 790, 900, 100, 90, HEART())}
${SPARKS(p, [[860, 1120], [350, 1300]], 52)}`,
    `${pop("#sosse-bt", 0, 0.85, 0.25)}
${pop("#sosse-fr", 0, 0.8, 0.3, 0, 30)}
      gsap.set("#sosse-fr-kd", { svgOrigin: "190 100" });
      tl.fromTo("#sosse-fr-kd", { opacity: 0, y: -160, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.3);
      tl.to("#sosse-fr-kd", { keyframes: { scaleY: [1, 0.75, 1.08, 1], scaleX: [1, 1.2, 0.95, 1] }, duration: 0.35, ease: "none" }, 0.55);
${loopKF("#sosse-fr", "{ rotation: [0, -2, 0, 2, 0] }", 0.9, f2(d - 1.0), 0.9)}
${loopKF("#sosse-bt", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.fromTo("#sosse-h0", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#sosse-h0", "{ scale: [1, 1.15, 1] }", 1.0, f2(d - 1.1), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= FRAGE + loop: a ketchup bowl and a mayo bowl hop in turn, a "?" between them; then the hook picture again =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-bt`, `#${hp}-sp`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  scenes.push(scene(p, "Ketchup- und Mayo-Schaelchen huepfen abwechselnd, Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-k", "frage-stk", 120, 1010, 340, 262, BOWL("frage-k", KET, KETD), "50% 100%")}
${box("frage-m", "frage-stk", 560, 1010, 340, 262, BOWL("frage-m", MAYO, MAYOD), "50% 100%")}
${box("frage-qm", "frage-stk", 455, 830, 110, 154, QM(), "50% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-k", 0, 0.7, 0.3, 0, 30)}
${pop("#frage-m", 0.06, 0.7, 0.3, 0, 30)}
      tl.fromTo("#frage-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.25);
${loopKF("#frage-qm", "{ rotation: [0, -12, 0, 12, 0] }", 0.5, f2(LOOP - 0.8), 0.8)}
      // the bowls hop in turn
${loopKF("#frage-k", "{ y: [0, -40, 0, 0, 0], scaleY: [1, 1.04, 0.94, 1, 1] }", 0.35, f2(LOOP - 0.65), 1.0)}
${loopKF("#frage-m", "{ y: [0, 0, 0, -40, 0], scaleY: [1, 1, 1, 1.04, 0.94] }", 0.35, f2(LOOP - 0.65), 1.0)}
      // everything leaves in the last 6 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to(["#frage-k", "#frage-m", "#frage-qm"], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.2)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
