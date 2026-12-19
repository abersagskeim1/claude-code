// ================= own drawings (Folge 33) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// consecutive fromTo segments along a list of states (no keyframe tweens: cold seeks stay exact)
const seq = (sel, P, t0, d, ease = "none") => { const n = P.length - 1, sd = d / n; let o = "";
  const js = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${js(P[k])}, { ...${js(P[k + 1])}, duration: ${f2(sd)}, ease: "${ease}", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };

// --- the wombat (viewBox 420 x 300), side view facing right: a low, squat barrel body, a broad flat almost square head sitting
// right on the body (no neck), NO light muzzle, a big wide dark nose straight on the head, small ears set far back at the sides of the
// head, small button eyes, short stubby legs. <p>-hd head group (sniff tilt), <p>-ns nose, <p>-pw a raised front paw (only when wave) ---
const WOMBAT = (p, wave = false) => SV(420, 300, `<path d="${rr(58, 232, 60, 52, 22)}" fill="${WBD}" stroke="${K}" stroke-width="7"/><path d="${rr(208, 236, 58, 48, 22)}" fill="${WBD}" stroke="${K}" stroke-width="7"/>
<path d="M24 206 C20 138 86 104 180 100 C246 98 292 112 316 140 L318 246 C262 262 132 264 70 256 C38 250 26 232 24 206 Z" fill="${WB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M70 244 C130 256 220 256 290 246" fill="none" stroke="${WBD}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
<path d="M92 136 q12 -10 24 0 M150 122 q12 -10 24 0 M84 182 q12 -10 24 0 M200 150 q12 -10 24 0 M140 190 q12 -10 24 0" fill="none" stroke="${WBD}" stroke-width="5" stroke-linecap="round"/>
<path d="${rr(96, 238, 62, 50, 22)}" fill="${WB}" stroke="${K}" stroke-width="7"/><path d="M110 284 v-9 M126 286 v-10 M142 284 v-9" stroke="${WBL}" stroke-width="4" stroke-linecap="round"/>
${wave ? "" : `<path d="${rr(252, 240, 62, 48, 22)}" fill="${WB}" stroke="${K}" stroke-width="7"/><path d="M266 284 v-9 M282 286 v-10 M298 284 v-9" stroke="${WBL}" stroke-width="4" stroke-linecap="round"/>`}
<g id="${p}-hd">
<path d="M262 124 Q262 98 280 100 Q292 104 290 126 Z M288 120 Q290 94 308 98 Q318 104 312 126 Z" fill="${WB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
<path d="M248 150 C248 124 270 112 318 112 C364 112 396 120 404 150 L406 206 C404 236 380 248 336 248 C284 248 252 238 248 214 Z" fill="${WB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M300 136 q10 -8 20 0" fill="none" stroke="${WBD}" stroke-width="5" stroke-linecap="round"/>
<path d="${circ(346, 156, 8)}" fill="#1A1410"/><path d="${circ(349, 153, 2.8)}" fill="#fff"/>
<path d="${ell(352, 196, 13, 8)}" fill="#F08A8A" opacity=".5"/>
<g id="${p}-ns"><path d="M372 150 C372 136 384 130 400 130 C414 130 420 140 420 156 L420 176 C420 190 412 196 398 196 C382 196 372 188 372 176 Z" fill="${NOSE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
<path d="M384 146 Q394 138 408 142" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><path d="${ell(402, 182, 6, 4)}" fill="#120C08"/></g>
<path d="M378 214 q10 8 22 0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
</g>
${wave ? `<g id="${p}-pw"><path d="${rr(280, 226, 124, 42, 21)}" fill="${WB}" stroke="${K}" stroke-width="7"/><path d="M390 236 h-11 M394 247 h-13 M390 258 h-11" stroke="${WBL}" stroke-width="4" stroke-linecap="round"/></g>` : ""}`);

// --- a clean cartoon cube (viewBox 100 x 100): soft rounded outline, three brown faces, a highlight, a few tiny specks. No pips. ---
const CUBE = () => SV(100, 100, `<path d="M10 34 L34 11 H90 V70 L67 93 H10 Z" fill="${PO_F}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>
<path d="M10 34 L34 11 H90 L67 34 Z" fill="${PO_T}" stroke="${PO_T}" stroke-width="4" stroke-linejoin="round"/>
<path d="M67 34 L90 11 V70 L67 93 Z" fill="${PO_R}" stroke="${PO_R}" stroke-width="4" stroke-linejoin="round"/>
<path d="M10 34 H67 L90 11 M67 34 V93" fill="none" stroke="${PO_E}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M22 29 L36 17 H54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>
<path d="${circ(26, 56, 2.6)} ${circ(48, 72, 2.4)} ${circ(40, 48, 2)} ${circ(78, 50, 2.2)}" fill="${PO_E}" opacity=".55"/>`);
// --- a soft round lump (viewBox 100 x 100), the same brown, before it is shaped ---
const BLOB = () => SV(100, 100, `<path d="M14 58 C10 30 34 14 54 16 C80 18 92 38 88 60 C84 82 66 88 48 88 C28 88 16 78 14 58 Z" fill="${PO_F}" stroke="${K}" stroke-width="7"/>
<path d="M28 40 Q38 28 54 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/><path d="${circ(40, 62, 2.4)} ${circ(64, 70, 2.2)}" fill="${PO_E}" opacity=".55"/>`);
// --- a brown ball (viewBox 100 x 100), the same material, with specks so its rolling is visible ---
const BALLB = () => SV(100, 100, `<path d="${circ(50, 50, 42)}" fill="${PO_F}" stroke="${K}" stroke-width="7"/><path d="M26 34 Q36 20 52 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>
<path d="${circ(40, 60, 4)} ${circ(64, 40, 3.5)} ${circ(62, 70, 3.5)} ${circ(30, 44, 2.6)}" fill="${PO_E}" opacity=".7"/>`);
// --- a big question mark (viewBox 100 x 140) ---
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
// --- a stone (viewBox 420 x 220) with a fairly flat top (y ~ 46-58 between x 120 and 360) ---
const STONEG = () => SV(420, 220, `<path d="M18 206 C6 150 40 70 120 56 C200 44 300 42 360 68 C412 92 416 168 402 206 Z" fill="${STONE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M60 120 C80 84 120 70 170 66" fill="none" stroke="${STONEL}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
<path d="M260 190 C320 186 370 170 390 140" fill="none" stroke="${STONED}" stroke-width="12" stroke-linecap="round"/>
<path d="M300 92 l-18 24 l12 18 M150 150 l22 14" fill="none" stroke="${STONED}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
// --- a ruler (viewBox 620 x 120): 0-6 cm, 1 cm = 90 units from x 30; mm ticks; no digits ---
const RULERG = () => { let tk = ""; for (let i = 0; i <= 60; i++) { const x = 30 + i * 9, h = i % 10 === 0 ? 44 : i % 5 === 0 ? 30 : 18; tk += `M${x} 26 V${26 + h} `; }
  return SV(620, 120, `<path d="${rr(4, 20, 612, 92, 12)}" fill="${RULER}" stroke="${K}" stroke-width="7"/><path d="M14 100 H606" stroke="${RULERD}" stroke-width="6" opacity=".6"/>
<path d="${tk}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`); };
// --- a double arrow (viewBox 240 x 60) for the 2 cm bracket ---
const DARR = (w) => SV(w, 60, `${outl(`M18 30 H${w - 18} M40 10 L18 30 L40 50 M${w - 40} 10 L${w - 18} 30 L${w - 40} 50`, YEL, 10, 10)}`);
// --- a magnifier (viewBox 220 x 220) ---
const MAG = () => SV(220, 220, `${outl("M150 150 L204 204", WOODD, 24, 10)}<path d="${circ(92, 92, 70)}" fill="#BFE6FF" fill-opacity=".35" stroke="${K}" stroke-width="22"/><path d="${circ(92, 92, 70)}" fill="none" stroke="#C9D3E6" stroke-width="11"/>
<path d="M54 74 Q66 46 96 40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`);
// --- the S-shaped stylised tube (viewBox 860 x 580): a soft peach hose with rings and a highlight (no organ, nothing anatomical) ---
const SPATH = "M70 110 C330 110 300 290 430 290 C560 290 530 470 790 470";
const STUBE = () => SV(860, 580, `<path d="${SPATH}" fill="none" stroke="${K}" stroke-width="134"/><path d="${SPATH}" fill="none" stroke="${TB}" stroke-width="118"/>
<path d="${SPATH}" fill="none" stroke="${TBD}" stroke-width="118" stroke-dasharray="9 36" stroke-dashoffset="-20" opacity=".9"/>
<path d="${ell(70, 110, 20, 60)}" fill="${TBD}" stroke="${K}" stroke-width="7"/><path d="${ell(70, 110, 9, 36)}" fill="#5A2E22"/>
<path d="${ell(790, 470, 20, 60)}" fill="${TB}" stroke="${K}" stroke-width="7"/><path d="${ell(790, 470, 9, 36)}" fill="#5A2E22"/>
<path d="M70 82 C320 82 292 262 430 262 C566 262 540 442 790 442" fill="none" stroke="${TBL}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`);
// --- a hand pump (viewBox 160 x 360): red cylinder; the handle <p>-ph moves down and up ---
const PUMP = (p) => SV(160, 360, `<g id="${p}-ph"><path d="${rr(70, 26, 20, 110, 6)}" fill="#B9C2D2" stroke="${K}" stroke-width="6"/><path d="${rr(16, 8, 128, 28, 13)}" fill="#E04848" stroke="${K}" stroke-width="7"/></g>
<path d="${rr(40, 112, 80, 196, 18)}" fill="#E04848" stroke="${K}" stroke-width="8"/><path d="M58 136 V280" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"/>
<path d="${rr(12, 296, 136, 40, 14)}" fill="#A83030" stroke="${K}" stroke-width="7"/>`);
// --- the long modelling balloon (viewBox 640 x 120), knot at the left ---
const BALLOON = () => SV(640, 120, `<path d="M34 60 L8 40 L8 80 Z" fill="${BALLD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(30, 12, 600, 96, 48)}" fill="${BALL}" stroke="${K}" stroke-width="7"/>
<path d="M86 38 H560" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".5"/>`);
// --- a straight piece of the tube (viewBox 700 x 200): back (darker inside) and a translucent front with rings ---
const TUBEB = () => SV(700, 200, `<path d="${rr(6, 6, 688, 188, 90)}" fill="${TB}"/><path d="M30 150 H670" stroke="${TBD}" stroke-width="30" stroke-linecap="round" opacity=".35"/>`);
const TUBEF = () => SV(700, 200, `<path d="${rr(6, 6, 688, 188, 90)}" fill="none" stroke="#fff" stroke-width="20"/><path d="${rr(6, 6, 688, 188, 90)}" fill="none" stroke="${K}" stroke-width="10"/>
<path d="${Array.from({ length: 14 }, (_, i) => `M${f1(70 + i * 43)} 9 V191`).join(" ")}" stroke="${TBD}" stroke-width="6" opacity=".45"/><path d="M80 34 H620" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".45"/>`);
// --- one zone of the tube wall (viewBox 140 x 180): stiff (dark, ribbed) or soft (light); end pieces rounded ---
const ZONE = (stiff, end = "", alpha = 1) => { const col = stiff ? TBD : TBL;
  const body = end === "L" ? `M70 6 H140 V174 H70 A84 84 0 0 1 70 6 Z` : end === "R" ? `M0 6 H70 A84 84 0 0 1 70 174 H0 Z` : `M0 6 H140 V174 H0 Z`;
  const wall = end === "L" ? `M140 6 H70 A84 84 0 0 0 70 174 H140` : end === "R" ? `M0 6 H70 A84 84 0 0 1 70 174 H0` : `M0 6 H140 M0 174 H140`;
  return SV(140, 180, `<path d="${body}" fill="${col}" fill-opacity="${alpha}"/>${stiff ? `<path d="M30 20 V160 M70 20 V160 M110 20 V160" stroke="${PO_E}" stroke-width="6" stroke-linecap="round" opacity=".35"/>` : `<path d="M24 40 H116" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`}
<path d="${wall}" fill="none" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`); };
// --- an up/down stretch arrow (viewBox 60 x 90) ---
const VARR = () => SV(60, 90, outl("M30 12 V78 M12 30 L30 12 L48 30 M12 60 L30 78 L48 60", YEL, 9, 9));
// --- a generic trophy (viewBox 400 x 500): gold cup with two handles, stem, wooden base. Emblem: a star, or a laughing face. No logo ---
const TROPHY = (p, face = false) => SV(400, 500, `${outl("M92 108 C14 108 18 236 124 238", GOLDD, 20, 12)}${outl("M308 108 C386 108 382 236 276 238", GOLDD, 20, 12)}
<path d="M80 68 H320 C320 214 280 282 200 292 C120 282 80 214 80 68 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
<path d="M114 96 C114 178 134 230 168 262" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".45"/>
<path d="${rr(64, 48, 272, 38, 15)}" fill="${GOLDL}" stroke="${K}" stroke-width="7"/>
<path d="M178 288 H222 L234 352 H166 Z" fill="${GOLDD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
<path d="${rr(146, 340, 108, 30, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/>
<path d="${rr(92, 368, 216, 110, 16)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="M112 392 H288" stroke="${WOODL}" stroke-width="7" stroke-linecap="round" opacity=".5"/>
${face ? `<g id="${p}-fc"><path d="M144 150 Q162 124 180 150 M220 150 Q238 124 256 150" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
<path d="M146 178 Q200 262 254 178 Z" fill="#3A0A0A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${ell(200, 222, 24, 12)}" fill="#FF5A6E"/>
<path d="${ell(132, 180, 15, 9)} ${ell(268, 180, 15, 9)}" fill="#FF7A5A" opacity=".6"/></g>`
    : `<path d="${star(200, 166, 54, 24)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="7" stroke-linejoin="round"/>`}`);
// --- short laugh lines (viewBox 90 x 120) ---
const LAUGH = () => SV(90, 120, `${outl("M14 26 L60 10", YEL, 9, 8)}${outl("M10 60 H70", YEL, 9, 8)}${outl("M14 94 L60 110", YEL, 9, 8)}`);
// --- a podium block (viewBox 360 x 220) with a star ---
const PODIUM = () => SV(360, 220, `<path d="${rr(10, 20, 340, 192, 16)}" fill="#3E4F86" stroke="${K}" stroke-width="8"/><path d="M18 62 H342" stroke="#5A6CA8" stroke-width="12"/>
<path d="${star(180, 132, 50, 22)}" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
// --- animal silhouettes (flat navy with an outline and a small eye): koala (260 x 300), platypus (340 x 180), kangaroo (300 x 380) ---
const KOALA = () => SV(260, 300, `<path d="${ell(130, 236, 92, 62)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/>
<path d="${circ(48, 72, 44)} ${circ(212, 72, 44)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/><path d="${circ(48, 74, 22)} ${circ(212, 74, 22)}" fill="${SILD}"/>
<path d="${ell(130, 118, 92, 80)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/><path d="${ell(130, 132, 22, 30)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
<path d="${circ(96, 104, 8)} ${circ(164, 104, 8)}" fill="#fff"/>`);
const PLATY = () => SV(340, 180, `<path d="${rr(6, 96, 86, 44, 20)}" fill="${SILD}" stroke="${K}" stroke-width="4.5"/>
<path d="${ell(170, 110, 108, 56)}" fill="${SIL}" stroke="${K}" stroke-width="4.5"/>
<path d="${rr(250, 88, 84, 40, 20)}" fill="${SILD}" stroke="${K}" stroke-width="4.5"/><path d="${rr(110, 150, 40, 22, 10)} ${rr(200, 150, 40, 22, 10)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
<path d="${circ(236, 92, 7)}" fill="#fff"/>`);
const ROO = () => SV(300, 380, `${outl("M110 330 C60 352 26 362 8 362", SIL, 26, 9)}
<path d="M120 360 C70 356 60 300 72 250 C84 196 118 168 150 160 C146 120 156 86 186 66 L176 18 L204 52 L216 14 L226 60 C258 70 272 92 258 106 C242 118 218 112 206 120 C206 160 222 196 222 246 C222 300 206 330 248 354 Z" fill="${SIL}" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M232 356 H274" stroke="${K}" stroke-width="19" stroke-linecap="round"/><path d="M232 356 H274" stroke="${SILD}" stroke-width="10" stroke-linecap="round"/>
<path d="${circ(222, 84, 7)}" fill="#fff"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the wombat big, a big yellow "?", three small cubes in front =================
const HC = [[140, 1296, 150, -8], [318, 1318, 128, 6], [462, 1290, 150, 0]];
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-wb`, cls, 110, 810, 690, 493, WOMBAT(p + "-wb"), "50% 100%")}
${box(`${p}-qm`, cls, 806, 750, 150, 210, QM(), "50% 100%")}
${HC.map(([l, t, w], i) => box(`${p}-c${i}`, cls, l, t, w, w, CUBE(), "50% 100%")).join("\n")}
${SPARKS(p, [[136, 1000], [720, 1300]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-wb", { rotation: 0, scaleY: 1, y: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });
${HC.map(([, , , r], i) => `      gsap.set("#${p}-c${i}", { rotation: ${r}, y: 0, scaleY: 1 });`).join("\n")}`;
const hookAnim = (p, d) => `${loopKF(`#${p}-wb`, "{ scaleY: [1, 1.025, 1] }", 0, d, 1.25)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.25)}
${HC.map((_, i) => loopKF(`#${p}-c${i}`, "{ y: [0, -22, 0, 0], scaleY: [1, 1.04, 1, 1] }", f2(0.15 + i * 0.2), f2(d - 0.15 - i * 0.2), 0.8)).join("\n")}
${twinkle(p, 2, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosser Wombat, gelbes Fragezeichen, drei kleine braune Wuerfel davor", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= WOMBAT: the wombat waves with its front paw in front of the bush (c02) =================
{
  const p = "wombat";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wombat winkt mit der Vorderpfote", s, d, "",
    `${box("wombat-wb", "wombat-stk", 160, 860, 690, 493, WOMBAT("wombat-wb", true), "50% 100%")}
${box("wombat-hl", "wombat-stk", 850, 1040, 90, 120, LAUGH(), "50% 50%")}
${SPARKS(p, [[150, 900], [900, 1180]], 56)}`,
    `${pop("#wombat-wb", 0, 0.85, 0.3, 0, 30)}
      gsap.set("#wombat-wb-pw", { svgOrigin: "296 247" }); gsap.set("#wombat-hl", { rotation: -10, opacity: 0 }); gsap.set("#wombat-wb-pw", { rotation: -10 });
${loopKF("#wombat-wb-pw", "{ rotation: [-10, -38, -6, -38, -10] }", 0.25, f2(d - 0.4), 0.9)}
      tl.fromTo("#wombat-hl", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#wombat-hl", "{ scale: [1, 0.8, 1] }", 0.5, f2(d - 0.75), 0.45)}
      gsap.set("#wombat-wb-hd", { svgOrigin: "320 220" });
${loopKF("#wombat-wb-hd", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.45), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ECKEN: a cube drops and plops, its corners flash; the wombat sniffs towards Klotz (c03) =================
{
  const p = "ecken";
  const [s, d] = S(p);
  const CX = 150, CY = 990, CW = 300;
  const corners = [[CX + 0.10 * CW, CY + 0.34 * CW], [CX + 0.34 * CW, CY + 0.11 * CW], [CX + 0.90 * CW, CY + 0.11 * CW], [CX + 0.90 * CW, CY + 0.70 * CW], [CX + 0.10 * CW, CY + 0.93 * CW], [CX + 0.67 * CW, CY + 0.93 * CW]];
  scenes.push(scene(p, "Ein Wuerfel plumpst, seine Ecken blinken; der Wombat schnuppert Richtung Klotz", s, d, "",
    `${box("ecken-wb", "ecken-stk", 500, 1060, 420, 300, WOMBAT("ecken-wb"), "50% 100%")}
${box("ecken-sn", "ecken-stk", 896, 1250, 70, 96, SV(70, 96, outl("M14 10 Q40 22 24 40 M30 50 Q56 62 40 82", "#fff", 6, 8)))}
${box("ecken-cb", "ecken-stk", CX, CY, CW, CW, CUBE(), "50% 100%")}
${SPARKS(p, corners, 60)}`,
    `      gsap.set("#ecken-wb", { rotation: 7 }); gsap.set("#ecken-wb-hd", { svgOrigin: "318 170" });
${pop("#ecken-wb", 0, 0.85, 0.25)}
      // the cube drops from above into its place and plops (squash), then sits
      tl.fromTo("#ecken-cb", { y: -260, opacity: 0, scaleY: 1, scaleX: 1 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.in", immediateRender: true }, 0);
      tl.to("#ecken-cb", { keyframes: { scaleY: [1, 0.78, 1.08, 1], scaleX: [1, 1.16, 0.96, 1] }, duration: 0.34, ease: "none" }, 0.28);
${corners.map((_, i) => `      tl.fromTo("#ecken-s${i}", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1.2, duration: 0.14, ease: "power3.out", immediateRender: true }, ${f2(0.62 + (i % 3) * 0.12)});`).join("\n")}
${twinkle(p, corners.length, 0.8, f2(d - 0.95))}
      // the wombat sniffs: nose wiggles, head dips towards Klotz, sniff marks pulse
${loopKF("#ecken-wb-ns", "{ y: [0, -5, 0, -4, 0], x: [0, 3, 0, 2, 0] }", 0.3, f2(d - 0.4), 0.5)}
${loopKF("#ecken-wb-hd", "{ rotation: [0, 6, 0] }", 0.3, f2(d - 0.4), 0.9)}
      tl.fromTo("#ecken-sn", { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.45);
${loopKF("#ecken-sn", "{ x: [0, 10, 0], opacity: [1, 0.35, 1] }", 0.6, f2(d - 0.75), 0.5)}
${loopKF("#ecken-cb", "{ rotation: [0, -2, 0, 2, 0] }", 0.7, f2(d - 0.8), 0.9)}`));
}

// ================= ZAEHLER: a counter plate rattles 1 -> 100, cube rows fill (c04) =================
{
  const p = "zaehler";
  const [s, d] = S(p);
  const N = 18, CS = 108;
  const pos = Array.from({ length: N }, (_, i) => [150 + (i % 6) * 135, 900 + Math.floor(i / 6) * 135]);
  scenes.push(scene(p, "Zaehler-Schild rattert 1 bis 100, Wuerfel-Reihen fuellen sich", s, d, "",
    `${plate("zaehler-pl", 360, 640, 360, 200, "1", 150, `background:#fff;`, K)}
${pos.map(([l, t], i) => box(`zaehler-c${i}`, "zaehler-stk", l, t, CS, CS, CUBE(), "50% 100%")).join("\n")}`,
    `${pop("#zaehler-pl", 0, 0.75, 0.25)}
      { const o = { v: 1 }; const el = document.querySelector("#zaehler-pl-t");
        tl.fromTo(o, { v: 1 }, { v: 100, duration: 1.5, ease: "power1.in", immediateRender: true, onUpdate: () => { el.textContent = String(Math.round(o.v)); } }, 0.2); }
${pos.map((_, i) => i < 6 ? pop(`#zaehler-c${i}`, f2(i * 0.03), 0.6, 0.25) : `      tl.fromTo("#zaehler-c${i}", { opacity: 0, scale: 0.3, y: -40 }, { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.3 + 1.35 * Math.pow((i - 6) / (N - 7), 0.7))});`).join("\n")}
      tl.to("#zaehler-pl", { keyframes: { scale: [1, 1.12, 1], rotation: [0, -3, 0] }, duration: 0.3, ease: "none" }, 1.72);
${pos.map((_, i) => loopKF(`#zaehler-c${i}`, "{ y: [0, -8, 0] }", f2(1.9 + (i % 6) * 0.03), f2(d - 2.0 - (i % 6) * 0.03), 0.4)).join("\n")}
${plateOut("#zaehler-pl", d)}`));
}

// ================= LINEAL: a ruler, a cube sits on it at 0-2 cm, a yellow double arrow over the cube (c05) =================
{
  const p = "lineal";
  const [s, d] = S(p);
  const RL = 130, RT = 1250, RW = 820, RH = f1(RW * 120 / 620), CM = RW * 90 / 620;
  const CB = 400, CBT = f1(RT + RH * 20 / 120 - CB * 0.93);
  const AX = f1(RL + 30 * RW / 620), AW = f1(2 * CM);
  scenes.push(scene(p, "Lineal, Wuerfel liegt bei 0 bis 2 cm, gelber Doppelpfeil", s, d, "",
    `${box("lineal-rl", "lineal-stk", RL, RT, RW, RH, RULERG(), "50% 50%")}
${box("lineal-bd", "", AX, f1(RT + RH * 20 / 120 + 4), AW, f1(RH * 0.6), SV(100, 100, `<path d="M0 0 H100 V100 H0 Z" fill="${YEL}" opacity=".45"/>`, ` preserveAspectRatio="none"`), "0% 50%")}
${box("lineal-cb", "lineal-stk", RL, CBT, CB, CB, CUBE(), "50% 100%")}
${box("lineal-ar", "lineal-stk", AX, f1(CBT - 20), AW, 60, DARR(AW), "50% 50%")}
${SPARKS(p, [[f1(AX + AW + 330), f1(CBT + 120)]], 60)}`,
    `${pop("#lineal-rl", 0, 0.85, 0.25)}
${pop("#lineal-cb", 0.05, 0.8, 0.3, 0, 30)}
      tl.fromTo("#lineal-bd", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.35);
      tl.fromTo("#lineal-ar", { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.45);
${loopKF("#lineal-ar", "{ scaleX: [1, 1.05, 1] }", 0.8, f2(d - 0.95), 0.55)}
${loopKF("#lineal-cb", "{ scaleY: [1, 1.03, 1] }", 0.4, f2(d - 0.5), 0.7)}
      tl.fromTo("#lineal-s0", { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.7);
${twinkle(p, 1, 0.7, f2(d - 0.85))}`));
}

// ================= WIE: a cube in the middle, three question marks circle around it (c06) =================
{
  const p = "wie";
  const [s, d] = S(p);
  const CX = 540, CY = 1110, RX = 330, RY = 220, QW = 100, QH = 140, NS = 16;
  const orbit = (i) => Array.from({ length: NS + 1 }, (_, k) => { const a = ((i * 120 + (k * 150) / NS) * Math.PI) / 180;
    return { x: f1(CX + RX * Math.cos(a) - QW / 2), y: f1(CY + RY * Math.sin(a) * 0.9 - QH / 2), rotation: f1(Math.sin(a * 2) * 12) }; });
  scenes.push(scene(p, "Wuerfel in der Mitte, drei Fragezeichen kreisen", s, d, "",
    `${box("wie-cb", "wie-stk", CX - 150, CY - 150, 300, 300, CUBE(), "50% 50%")}
${[0, 1, 2].map((i) => box(`wie-q${i}`, "wie-stk", 0, 0, QW, QH, QM(i === 1 ? "#fff" : YEL), "50% 50%")).join("\n")}`,
    `${pop("#wie-cb", 0, 0.8, 0.3)}
${loopKF("#wie-cb", "{ rotation: [0, -8, 0, 8, 0] }", 0.3, f2(d - 0.4), 1.0)}
${[0, 1, 2].map((i) => { const P = orbit(i); return `      gsap.set("#wie-q${i}", ${JSON.stringify(P[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#wie-q${i}", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(i * 0.06)});
${seq(`#wie-q${i}`, P, 0, f2(d - 0.1))}`; }).join("\n")}`));
}

// ================= DARM: the S-shaped stylised tube, a magnifier glides along it (c07) =================
{
  const p = "darm";
  const [s, d] = S(p);
  const TL = 110, TT = 820;
  const along = [[70, 110], [250, 140], [360, 250], [470, 310], [580, 420], [700, 470]].map(([x, y]) => ({ x: f1(TL + x - 92), y: f1(TT + y - 92) }));
  scenes.push(scene(p, "Stilisierte Roehre (S-Form), Lupe gleitet entlang", s, d, "",
    `${box("darm-tb", "darm-stk", TL, TT, 860, 580, STUBE(), "50% 50%")}
${box("darm-mg", "darm-stk", 0, 0, 220, 220, MAG(), "42% 42%")}`,
    `${pop("#darm-tb", 0, 0.85, 0.3)}
      gsap.set("#darm-mg", ${JSON.stringify(along[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#darm-mg", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.1);
${seq("#darm-mg", along, 0.3, f2(d - 0.5), "sine.inOut")}
${loopKF("#darm-tb", "{ scaleY: [1, 1.02, 1] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= BALLON: a hand pump inflates a long modelling balloon inside the straight tube (c08) =================
{
  const p = "ballon";
  const [s, d] = S(p);
  const TL = 260, TT = 1000;
  const PS = [0.25, 0.6, 0.95, 1.3];
  scenes.push(scene(p, "Handpumpe blaest einen langen Modellier-Luftballon in der Roehre auf", s, d, "",
    `${box("ballon-hs", "ballon-stk", 150, 1100, 140, 140, SV(140, 140, outl("M40 130 C40 60 80 40 130 40", "#5A6378", 16, 10)))}
${box("ballon-pm", "ballon-stk", 104, 1060, 150, 338, PUMP("ballon-pm"), "50% 100%")}
${box("ballon-tb", "", TL, TT, 700, 200, TUBEB(), "50% 50%")}
${box("ballon-bl", "", TL + 10, TT + 40, 600, 120, BALLOON(), "0% 50%")}
${box("ballon-tf", "", TL, TT, 700, 200, TUBEF(), "50% 50%")}`,
    `${pop("#ballon-tf", 0, 0.88, 0.25)}${pop("#ballon-tb", 0, 0.88, 0.25)}
${pop("#ballon-pm", 0.04, 0.85, 0.25, 0, 20)}
      gsap.set("#ballon-pm-ph", { y: 0 });
      tl.fromTo("#ballon-bl", { scaleX: 0.1, scaleY: 0.45 }, { scaleX: 0.1, scaleY: 0.45, duration: 0.01, immediateRender: true }, 0);
${PS.map((t0, k) => `      tl.to("#ballon-pm-ph", { y: 90, duration: 0.16, ease: "power2.in" }, ${t0});
      tl.to("#ballon-pm-ph", { y: 0, duration: 0.16, ease: "power2.out" }, ${f2(t0 + 0.18)});
      tl.to("#ballon-bl", { scaleX: ${f2(0.1 + 0.9 * (k + 1) / PS.length)}, scaleY: ${f2(0.45 + 0.55 * (k + 1) / PS.length)}, duration: 0.2, ease: "power2.out" }, ${f2(t0 + 0.1)});`).join("\n")}
      // full: the tube walls stretch a little
      tl.to(["#ballon-tf", "#ballon-tb"], { keyframes: { scaleY: [1, 1.1, 1.05] }, duration: 0.3, ease: "none" }, 1.55);
${loopKF("#ballon-bl", "{ y: [0, -4, 0] }", 1.6, f2(d - 1.7), 0.3)}`));
}

// ================= UNGLEICH: the tube in zones: stiff (dark) zones stay, soft (light) zones bulge out (c09) =================
const zones = (p, n, L, T, alpha = 1, cls = `${p}-stk`) => Array.from({ length: n }, (_, i) => box(`${p}-z${i}`, cls, L + i * 140, T, 140, 180, ZONE(i % 2 === 1, i === 0 ? "L" : i === n - 1 ? "R" : "", alpha), "50% 50%")).join("\n");
{
  const p = "ungleich";
  const [s, d] = S(p);
  const L = 120, TT = 970, n = 6;
  const soft = [0, 2, 4];
  scenes.push(scene(p, "Roehre in Zonen: steife (dunkel) bleiben, weiche (hell) dehnen sich", s, d, "",
    `${zones(p, n, L, TT)}
${soft.map((i) => box(`ungleich-a${i}`, "ungleich-stk", L + i * 140 + 40, TT - 120, 60, 90, VARR(), "50% 50%") + "\n" + box(`ungleich-b${i}`, "ungleich-stk", L + i * 140 + 40, TT + 210, 60, 90, VARR(), "50% 50%")).join("\n")}`,
    `${Array.from({ length: n }, (_, i) => pop(`#ungleich-z${i}`, f2(i * 0.03), 0.85, 0.22)).join("\n")}
${soft.map((i, k) => `      tl.fromTo(["#ungleich-a${i}", "#ungleich-b${i}"], { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.45 + k * 0.1)});
${loopKF(`#ungleich-z${i}`, "{ scaleY: [1, 1.32, 1] }", f2(0.35 + k * 0.1), f2(d - 0.55 - k * 0.1), 0.8)}
${loopKF(`#ungleich-a${i}`, "{ y: [0, -24, 0] }", f2(0.65 + k * 0.1), f2(d - 0.85 - k * 0.1), 0.8)}
${loopKF(`#ungleich-b${i}`, "{ y: [0, 24, 0] }", f2(0.65 + k * 0.1), f2(d - 0.85 - k * 0.1), 0.8)}`).join("\n")}
${[1, 3, 5].map((i) => loopKF(`#ungleich-z${i}`, "{ scaleY: [1, 1.02, 1] }", 0.35, f2(d - 0.45), 0.4)).join("\n")}`));
}

// ================= FORMEN: a soft lump travels through the zoned tube and comes out as a cube; it drops and sits (c10) =================
{
  const p = "formen";
  const [s, d] = S(p);
  const L = 120, TT = 940, n = 5, B = 130, cy = TT + 90 - B / 2;
  const P = [0, 0.25, 0.5, 0.75, 1].map((k) => ({ x: f1(L + 30 + k * 560), y: f1(cy) }));
  scenes.push(scene(p, "Weicher Klumpen wandert durch die Roehre und kommt als Wuerfel heraus", s, d, "",
    `${zones(p, n, L, TT)}
${box("formen-bl", "formen-stk", 0, 0, B, B, BLOB(), "50% 50%")}
${box("formen-cb", "formen-stk", 0, 0, B, B, CUBE(), "50% 100%")}
${SPARKS(p, [[840, 1220], [930, 1320]], 56)}`,
    `${Array.from({ length: n }, (_, i) => pop(`#formen-z${i}`, f2(i * 0.03), 0.85, 0.22)).join("\n")}
      gsap.set(["#formen-bl", "#formen-cb"], ${JSON.stringify(P[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#formen-bl", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#formen-cb", { opacity: 0 }, { opacity: 0, duration: 0.01, immediateRender: true }, 0);
${seq("#formen-bl", P, 0.15, 1.0)}${seq("#formen-cb", P, 0.15, 1.0)}
      // the soft zones squeeze it while it passes; halfway it turns into a cube (cross-fade + a squash)
${loopKF("#formen-bl", "{ scaleY: [1, 0.86, 1], scaleX: [1, 1.1, 1] }", 0.15, 0.5, 0.25)}
      tl.to("#formen-bl", { opacity: 0, duration: 0.18, ease: "none" }, 0.62);
      tl.fromTo("#formen-cb", { opacity: 0, scaleY: 0.86 }, { opacity: 1, scaleY: 1, duration: 0.18, ease: "none", immediateRender: false }, 0.62);
      // out of the open end: it drops onto the ground and plops
      tl.to("#formen-cb", { x: ${L + n * 140 + 10}, duration: 0.42, ease: "none" }, 1.15);
      tl.to("#formen-cb", { y: 1270, rotation: 12, duration: 0.42, ease: "power2.in" }, 1.15);
      tl.to("#formen-cb", { rotation: 0, duration: 0.12, ease: "power2.out" }, 1.57);
      tl.to("#formen-cb", { keyframes: { scaleY: [1, 0.8, 1.06, 1], scaleX: [1, 1.14, 0.97, 1] }, duration: 0.3, ease: "none" }, 1.57);
      tl.fromTo(["#formen-s0", "#formen-s1"], { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 1.6);
${twinkle(p, 2, 1.6, f2(d - 1.7))}
${[0, 2, 4].map((i) => loopKF(`#formen-z${i}`, "{ scaleY: [1, 1.18, 1] }", f2(0.3 + i * 0.05), f2(d - 0.45 - i * 0.05), 0.6)).join("\n")}`));
}

// ================= REVIER: the wombat flips a cube in an arc onto a stone (c11) =================
{
  const p = "revier";
  const [s, d] = S(p);
  const ST = [560, 1170, 400, 210], CS = 110;
  const top = ST[1] + (46 / 220) * ST[3];
  const P = [{ x: 470, y: 1240, rotation: 0 }, { x: 560, y: 1060, rotation: 40 }, { x: 640, y: 1010, rotation: 70 }, { x: 700, y: f1(top - CS + 4), rotation: 90 }];
  scenes.push(scene(p, "Wombat setzt einen Wuerfel auf einen Stein", s, d, "",
    `${box("revier-st", "revier-stk", ST[0], ST[1], ST[2], ST[3], STONEG(), "50% 100%")}
${box("revier-wb", "revier-stk", 110, 1060, 420, 300, WOMBAT("revier-wb"), "50% 100%")}
${box("revier-cb", "revier-stk", 0, 0, CS, CS, CUBE(), "50% 100%")}
${SPARKS(p, [[690, 1000], [860, 1060]], 56)}`,
    `${pop("#revier-st", 0, 0.85, 0.25)}
${pop("#revier-wb", 0.04, 0.85, 0.25)}
      gsap.set("#revier-cb", ${JSON.stringify(P[0]).replace(/"(\w+)":/g, "$1: ")});
      tl.fromTo("#revier-cb", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out", immediateRender: true }, 0.3);
      gsap.set("#revier-wb-hd", { svgOrigin: "318 200" });
      tl.to("#revier-wb-hd", { keyframes: { rotation: [0, 10, -8, 0] }, duration: 0.5, ease: "none" }, 0.4);
${seq("#revier-cb", P, 0.55, 0.5, "sine.inOut")}      tl.to("#revier-cb", { keyframes: { scaleY: [1, 0.82, 1.05, 1] }, duration: 0.26, ease: "none" }, 1.05);
      tl.fromTo(["#revier-s0", "#revier-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.1);
${twinkle(p, 2, 1.1, f2(d - 1.2))}
${loopKF("#revier-wb", "{ scaleY: [1, 1.03, 1] }", 1.1, f2(d - 1.2), 0.6)}`));
}

// ================= ROLLEN: on the stone a ball rolls off and falls out of the picture, the cube stays (c12) =================
{
  const p = "rollen";
  const [s, d] = S(p);
  const ST = [300, 1120, 500, 262], CS = 120;
  const top = ST[1] + (50 / 220) * ST[3];
  scenes.push(scene(p, "Kugel rollt vom Stein und faellt aus dem Bild, Wuerfel bleibt liegen", s, d, "",
    `${box("rollen-st", "rollen-stk", ST[0], ST[1], ST[2], ST[3], STONEG(), "50% 100%")}
${box("rollen-cb", "rollen-stk", 560, f1(top - CS + 6), CS, CS, CUBE(), "50% 100%")}
${box("rollen-bl", "rollen-stk", 420, f1(top - CS + 8), CS, CS, BALLB(), "50% 50%")}`,
    `${pop("#rollen-st", 0, 0.85, 0.25)}
${pop("#rollen-cb", 0.04, 0.8, 0.25)}
${pop("#rollen-bl", 0.04, 0.8, 0.25)}
      // the ball rolls left over the edge (turning), then drops down out of the picture
      tl.to("#rollen-bl", { x: -150, y: 26, rotation: -150, duration: 0.6, ease: "power1.in" }, 0.35);
      tl.to("#rollen-bl", { x: -230, rotation: -320, duration: 0.6, ease: "none" }, 0.95);
      tl.to("#rollen-bl", { y: 900, duration: 0.6, ease: "power2.in" }, 0.95);
      tl.set("#rollen-bl", { opacity: 0 }, 1.56);
      // the cube just wobbles and stays
      tl.to("#rollen-cb", { keyframes: { rotation: [0, -6, 4, -2, 0] }, duration: 0.5, ease: "none" }, 0.4);
${loopKF("#rollen-cb", "{ scaleY: [1, 1.04, 1] }", 1.0, f2(d - 1.1), 0.5)}`));
}

// ================= PREIS: a generic trophy floats in (c13, badge 2019) =================
{
  const p = "preis";
  const [s, d] = S(p);
  scenes.push(scene(p, "Generischer Pokal schwebt ein", s, d, "",
    `${box("preis-tr", "preis-stk", 350, 880, 380, 475, TROPHY("preis-tr"), "50% 50%")}
${SPARKS(p, [[250, 1000], [830, 940], [820, 1270]], 60)}`,
    `      tl.fromTo("#preis-tr", { y: 160, scale: 0.6, rotation: -8 }, { y: 0, scale: 1, rotation: 0, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
${loopKF("#preis-tr", "{ y: [0, -18, 0], rotation: [0, 2, 0] }", 0.5, f2(d - 0.6), 1.0)}
      tl.fromTo(["#preis-s0", "#preis-s1", "#preis-s2"], { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.1, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= FORSCHUNG: the trophy with a laughing face shakes with laughter (c14) =================
{
  const p = "forschung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pokal mit lachendem Gesicht schuettelt sich vor Lachen", s, d, "",
    `${box("forschung-tr", "forschung-stk", 350, 800, 380, 475, TROPHY("forschung-tr", true), "50% 100%")}
${box("forschung-l0", "forschung-stk", 230, 900, 90, 120, LAUGH(), "50% 50%")}
${box("forschung-l1", "forschung-stk", 760, 900, 90, 120, LAUGH(), "50% 50%")}`,
    `${pop("#forschung-tr", 0, 0.85, 0.3)}
      gsap.set("#forschung-l0", { scaleX: -1 });
      tl.fromTo(["#forschung-l0", "#forschung-l1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.3);
${loopKF("#forschung-tr", "{ rotation: [0, -5, 0, 5, 0], y: [0, -10, 0, -10, 0] }", 0.3, f2(d - 0.4), 0.42)}
${loopKF("#forschung-l1", "{ scale: [1, 0.7, 1] }", 0.35, f2(d - 0.45), 0.42)}
      gsap.set("#forschung-tr-fc", { svgOrigin: "200 180" });
${loopKF("#forschung-tr-fc", "{ scaleY: [1, 0.9, 1] }", 0.3, f2(d - 0.4), 0.21)}`));
}

// ================= PHYSIK: the trophy with the plate "PHYSIK", a cube on a podium (c15, the punchline) =================
{
  const p = "physik";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pokal mit Schild PHYSIK, Wuerfel auf dem Siegerpodest", s, d, "",
    `${box("physik-tr", "physik-stk", 130, 760, 330, 412, TROPHY("physik-tr"), "50% 100%")}
${plate("physik-pl", 100, 1196, 330, 124, "PHYSIK", 80, `background:${CREAM};`, K)}
${box("physik-pd", "physik-stk", 436, 1256, 240, 147, PODIUM(), "50% 100%")}
${box("physik-cb", "physik-stk", 496, 1146, 124, 124, CUBE(), "50% 100%")}
${SPARKS(p, [[560, 960], [880, 1000], [500, 820]], 60)}`,
    `${pop("#physik-tr", 0, 0.85, 0.3, 0, 30)}
${pop("#physik-pd", 0, 0.85, 0.25)}
      tl.fromTo("#physik-cb", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.05);
      tl.to("#physik-cb", { keyframes: { scaleY: [1, 0.8, 1.06, 1], scaleX: [1, 1.12, 0.97, 1] }, duration: 0.3, ease: "none" }, 0.3);
${popWhole("#physik-pl", 0.3, -8, -3)}
      // the punchline hit: a jolt
      tl.to("#physik-out", { keyframes: { x: [0, -14, 12, -8, 5, 0], rotation: [0, -0.8, 0.6, -0.4, 0.2, 0] }, duration: 0.4, ease: "none" }, 0.32);
      tl.fromTo(["#physik-s0", "#physik-s1", "#physik-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}
${loopKF("#physik-pl", "{ rotation: [-3, 2, -3] }", 0.6, f2(d - 1.0), 0.8)}
${loopKF("#physik-cb", "{ y: [0, -14, 0] }", 0.7, f2(d - 0.8), 0.6)}
${loopKF("#physik-tr", "{ rotation: [0, 3, 0, -3, 0] }", 0.7, f2(d - 0.8), 1.0)}
${plateOut("#physik-pl", d)}`));
}

// ================= FRAGE + loop: animal silhouettes with question marks; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-wb`, `#${hp}-qm`, ...HC.map((_, i) => `#${hp}-c${i}`), `#${hp}-s0`, `#${hp}-s1`];
  const AN = [["ko", 110, 1080, 240, 277, KOALA()], ["pl", 380, 1210, 300, 159, PLATY()], ["ro", 700, 1030, 230, 291, ROO()]];
  const QP = [[190, 880], [490, 1010], [770, 830]];
  scenes.push(scene(p, "Tier-Silhouetten (Koala, Schnabeltier, Kaenguru) mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${AN.map(([k, l, t, w, h, svg]) => box(`frage-${k}`, "frage-stk", l, t, w, h, svg, "50% 100%")).join("\n")}
${QP.map(([l, t], i) => box(`frage-q${i}`, "frage-stk", l, t, 80, 112, QM(), "50% 100%")).join("\n")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1", { scale: 1, rotation: 0 });
${AN.map(([k], i) => `      tl.fromTo("#frage-${k}", { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, ${f2(i * 0.06)});
${loopKF(`#frage-${k}`, "{ scaleY: [1, 1.04, 1], y: [0, -10, 0] }", f2(0.35 + i * 0.1), f2(LOOP - 0.8 - i * 0.1), 0.7)}`).join("\n")}
${QP.map((_, i) => `      tl.fromTo("#frage-q${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.3 + i * 0.15)});
${loopKF(`#frage-q${i}`, "{ rotation: [0, -12, 0, 12, 0] }", f2(0.5 + i * 0.15), f2(LOOP - 0.95 - i * 0.15), 0.8)}`).join("\n")}
      // the silhouettes leave in the last 6 frames before the loop (opacity + scale), the hook picture replaces them in the loop frame
      tl.to([${AN.map(([k]) => `"#frage-${k}"`).join(", ")}, ${QP.map((_, i) => `"#frage-q${i}"`).join(", ")}], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.2)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
