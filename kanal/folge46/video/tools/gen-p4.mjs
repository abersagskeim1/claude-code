// ================= Klotz (rig from Folge 1-34 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // about to swallow the pill: mouth wide open, pupils down-left to the pill at his mouth
  eager:      { eye: 1.04, ps: 1, px: -6, py: 10, bL: -12, bR: -12, tL: 0, tR: 0, mx: 0.85, my: 0.95, g: 0, aR: -30, aL: 30 },
  // he stops dead: eyes wide, pupils on the pill, small o mouth
  stop:       { eye: 1.15, ps: 0.68, px: -6, py: 10, bL: -20, bR: -20, tL: -10, tR: -10, mx: 0.4, my: 0.45, g: 0, aR: -50, aL: 30 },
  // stares at the pill at arm's length (left), worried brows
  // with the glasses on: calm, focused, a small o mouth
  nerd:       { eye: 1.0, ps: 0.95, px: -4, py: 6, bL: -10, bR: -10, tL: 0, tR: 0, mx: 0.35, my: 0.3, g: 0, aR: -30, aL: 30 },
  // looks up at the fly on his head
  up:         { eye: 1.06, ps: 0.95, px: 8, py: -18, bL: -16, bR: -18, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -35, aL: 30 },
  attn:       { eye: 1.04, ps: 0.85, px: 0, py: -2, bL: -6, bR: -6, tL: 6, tR: 6, mx: 0.32, my: 0.14, g: 0, aR: 0, aL: 0 },
  capup:      { eye: 1.0, ps: 0.8, px: 0, py: -16, bL: 0, bR: 0, tL: -4, tR: -4, mx: 0.5, my: 0.55, g: 0, aR: -45, aL: 40 },
  peel:       { eye: 1.04, ps: 0.95, px: -16, py: 6, bL: -12, bR: -14, tL: 0, tR: 0, mx: 0.4, my: 0.35, g: 0, aR: -30, aL: 30 },
  down:       { eye: 1.08, ps: 0.85, px: -14, py: 16, bL: -16, bR: -16, tL: -6, tR: -6, mx: 0.5, my: 0.55, g: 0, aR: -40, aL: 30 },
  // raises his index finger (right arm up to the side, the finger shows)
  point:      { eye: 1.04, ps: 0.9, px: -8, py: -6, bL: -16, bR: -8, tL: 0, tR: 4, mx: 0.4, my: 0.35, g: 0, aR: -40, aL: 135 },
  // licks his lips at the cotton candy in his left hand (pupils on it, grin)
  yum:        { eye: 1.06, ps: 1.0, px: -16, py: -8, bL: -14, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 40 },
  // caught with the toothbrush: eyes wide, pupils to the side, brows up, a small o mouth
  caught:     { eye: 1.14, ps: 0.66, px: 12, py: -2, bL: -22, bR: -22, tL: 8, tR: 8, mx: 0.32, my: 0.28, g: 0, aR: -30, aL: 40 },
  stare:      { eye: 1.12, ps: 0.72, px: -16, py: -2, bL: -18, bR: -18, tL: -14, tR: -14, mx: 0.45, my: 0.5, g: 0, aR: -45, aL: 30 },
};
const setMood = (m, t, dur) => {
  const p = { ...M[m] };
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: 0, opacity: ${p.g ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
` + (ARMLOCK.R.some(([a, b]) => t >= a && t < b) ? "" : `      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`) + (ARMLOCK.L.some(([a, b]) => t >= a && t < b) ? "" : `      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`);
};
const setMoodNow = (m, t) => {
  const p = { ...M[m] };
  return `      tl.set(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye} }, ${t});
      tl.set(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps} }, ${t});
      tl.set(["#k-lidL", "#k-lidR"], { scaleY: 0 }, ${t});
      tl.set("#k-browL", { y: ${p.bL}, rotation: ${p.tL} }, ${t});
      tl.set("#k-browR", { y: ${p.bR}, rotation: ${-p.tR} }, ${t});
      tl.set("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: 0, opacity: ${p.g ? 0 : 1} }, ${t});
      tl.set("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g} }, ${t});
      tl.set("#k-armL", { rotation: ${p.aL} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};
const LOOPK = C.c17[0];
// ---------- Klotz gag (Folge 46): on "Ja, DER Einstein!" his LEFT hand holds a small wild professor wig, full size from the first frame,
// gripped at its left edge and held upright beside his head (left of his eyes); the arm reaches up (it stretches like rubber) and swings it
// over his head, the hand lowers it onto his head from above (never over his eyes) and lets go; the wig sits on top of his head, above the
// forehead, the brows and eyes stay free. From "Einstein denkt" his RIGHT hand holds a full-length piece of chalk, lifted with the arm
// (arm locked, a copy of the hand on top grips it). At "NIE!" the chalk jumps out of his hand, beside his head, and falls down BEHIND his
// back (clip box ending inside his body, above his feet). Before the loop a gust pushes the wig off his head and it sails away up and to
// the right, getting smaller and fading out (no copy behind him, so no tufts ever show beside his arms).
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const WIG_T = C.c02[0];               // "Ja, DER Einstein!": the wig is put on
const CH_T = C.c06[0];                // "Einstein denkt": the chalk appears in the right hand
const PUNCH_T0 = C.c14[0];            // "NIE!"
const DROP_T = f2(PUNCH_T0 + 0.05);   // the chalk jumps out of his hand and falls behind his back
const BLOW_T = f2(C.c16[0] + 1.2);    // the wig is blown off and falls behind him
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const AR = -30;                       // locked right arm angle while holding the chalk
const AP = 165, LP = 145, LH = 185, LA = 80; // wig: arm angle, arm length when the wig sits, arm length when it is held high, normal length
const A0 = M.shock.aL;                // the left arm angle before (frame-0 pose)
const WIG_END = f2(WIG_T + 1.2);
const W0 = -90 - A0 + AP;              // start turn of the carried wig: it stands upright (net -90 deg) beside his head
const ARMLOCK = { L: [[WIG_T, WIG_END]], R: [[CH_T, f2(DROP_T + 0.3)]] };
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "curious"], [C.c04[0], "worried"], [C.c05[0], "stare"], [C.c06[0], "nerd"], [C.c07[0], "impressed"],
  [C.c08[0], "nerd"], [C.c09[0], "wow"], [C.c10[0], "surprised"], [C.c11[0], "happy"], [C.c12[0], "wow"], [C.c13[0], "curious"],
  [C.c14[0], "shock"], [C.c15[0], "happy"], [C.c16[0], "curious"], [BLOW_T, "up"], [f2(BLOW_T + 0.6), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, L = LA) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + L * dx), f1(py + L * dy)]; };
const HR = handAt("R", AR);
const G = handAt("L", AP, LP);         // where the hand grips the wig's left tuft when it sits on his head (body units)
// the wig in body units (sits on top of the head, y -38..52 in the middle; small tufts beside the head top, x 6-50 and 250-294)
const WIGC = [[150, 10, 40], [105, 20, 32], [195, 20, 32], [64, 30, 22], [236, 30, 22], [124, -8, 26], [176, -8, 26], [150, -14, 24], [28, 50, 22], [272, 50, 22], [40, 76, 13], [260, 76, 13]];
const WIG = (id) => `${puffs(id, WIGC, "#F2F2F6", "#C4C8D8", "#FFFFFF", 10)}${["M90 20 Q110 0 134 6", "M166 6 Q190 0 212 20", "M20 46 Q30 34 44 40", "M256 40 Q270 34 282 46", "M136 40 Q150 30 164 40"].map((d) => `<path d="${d}" fill="none" stroke="#A8AEC4" stroke-width="5" stroke-linecap="round"/>`).join("")}`;
const WIGO = [150, 20];                // rotation origin of the wig (body units)
// prop boxes in body units: [left, top, width, height]
const CHB = [262, 150, 60, 130];
const CHL = [HR[0] - CHB[0], HR[1] - CHB[1]]; // the hand in prop-local units
const CHSVG = () => `<svg viewBox="0 0 ${CHB[2]} ${CHB[3]}" width="100%" height="100%" overflow="visible">${outl(`M${CHL[0]} ${CHL[1] - 4} L${CHL[0] + 16} 24`, CHALK, 16, 8)}
  <path d="${circ(CHL[0] + 17, 20, 7)}" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M${CHL[0] + 6} ${CHL[1] - 30} L${CHL[0] + 12} 50" stroke="#D8DCD0" stroke-width="4" stroke-linecap="round"/></svg>`;
const HANDSVG = (b, h) => `<svg viewBox="0 0 ${b[2]} ${b[3]}" width="100%" height="100%" overflow="visible"><circle cx="${h[0]}" cy="${h[1]}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></svg>`;
const pbox = (id, b, svg, cls = "k-prop", dl = 0, dt = 0) => `<div id="${id}" class="${cls}" style="left:${f1(b[0] * U - dl)}px;top:${f1(b[1] * U - dt)}px;width:${f1(b[2] * U)}px;height:${f1(b[3] * U)}px;">${svg}</div>`;
const u = (v) => f1(v * U);
const WB = { x: 46, y: -23, r: 10, s: 0.8 };   // the first gust: the wig is pushed off to the right and up (body units), away from his eyes
const WE = { x: 104, y: -520, r: 35, s: 0.4 }; // where it blows to: up and to the right, far away (small), fading out; first right, then up,
                                               // so it keeps the gap to the open fridge door left of him and never passes x 1000
const A_CH0 = M.stare.aR;              // the right arm angle just before "Einstein denkt" (mood of c05)
const SHO = `${f1(((PIV.R[0] - CHB[0]) / CHB[2]) * 100)}% ${f1(((PIV.R[1] - CHB[1]) / CHB[3]) * 100)}%`; // his right shoulder in the chalk box
const CHO = `${f1((CHL[0] / CHB[2]) * 100)}% ${f1((CHL[1] / CHB[3]) * 100)}%`;                           // the hand in the chalk box
const EXEMPT = { "k-ch": [[CH_T, f2(DROP_T + 0.2)]], "k-chb": [[f2(DROP_T + 0.2), f2(DROP_T + 0.9)]] };
const ease = `ease: "power2.inOut"`;
const armTo = (t, d, a, L, e = ease) => `      tl.to(["#k-armL", "#k-carry"], { rotation: ${a}, duration: ${d}, ${e} }, ${t});
      tl.to("#k-armLr", { scaleY: ${f2(L / LA)}, duration: ${d}, ${e} }, ${t}); tl.to("#k-handL", { y: ${L - LA}, duration: ${d}, ${e} }, ${t}); tl.to("#k-carl", { y: ${L - LP}, duration: ${d}, ${e} }, ${t});`;
let gag = `      // (${WIG_T}) "Ja, DER Einstein!": from the first frame the full-size wig is in his left hand, gripped at its left edge and held up
      // upright beside his head (left of his eyes); the arm reaches up and stretches and swings it over his head (it turns about the grip
      // point in step with the arm, so it never passes his eyes; the front hand copy shows the hand over his body edge)
      tl.set("#k-carry", { opacity: 1 }, ${WIG_T});
      tl.set("#k-wigin", { opacity: 1, rotation: ${W0} }, ${WIG_T});
${armTo(WIG_T, 0.25, AP, LH, `ease: "power2.out"`)}
      tl.to("#k-wigin", { rotation: 0, duration: 0.25, ease: "power2.out" }, ${WIG_T});
      // the hand lowers it straight down onto his head
${armTo(f2(WIG_T + 0.5), 0.3, AP, LP)}
      tl.set("#k-wigin", { opacity: 0 }, ${f2(WIG_T + 0.8)}); tl.set("#k-wighd", { opacity: 1 }, ${f2(WIG_T + 0.8)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.95, 1.02, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(WIG_T + 0.8)});
      // the hand lets go and goes back down
${armTo(f2(WIG_T + 0.9), 0.25, M.impressed.aL, LA)}
      tl.set("#k-carry", { opacity: 0 }, ${f2(WIG_T + 1.15)});
      // (${CH_T}) "Einstein denkt": the right arm goes out to ${AR} deg; at ${f2(CH_T + 0.2)} the chalk is in the hand
      // the full-length chalk is in the hand from the first frame: chalk and hand copy turn about his shoulder exactly like the arm
      tl.to("#k-armR", { rotation: ${AR}, duration: 0.2, ease: "power2.out" }, ${CH_T});
      tl.set(["#k-ch", "#k-chh"], { opacity: 1, transformOrigin: "${SHO}", rotation: ${f2(A_CH0 - AR)} }, ${CH_T});
      tl.to(["#k-ch", "#k-chh"], { rotation: 0, duration: 0.2, ease: "power2.out" }, ${CH_T});
      tl.set("#k-ch", { transformOrigin: "${CHO}" }, ${f2(CH_T + 0.2)});
      // he scribbles in the air while the plan is drawn and at the patent
${[C.c08[0], C.c11[0]].map((t) => `      tl.to("#k-ch", { keyframes: { rotation: [0, -10, 6, -8, 4, 0] }, duration: 0.8, ease: "none" }, ${f2(t + 0.2)});`).join("\n")}
      // (${DROP_T}) "NIE!": the chalk jumps out of his hand (up beside his head), the hand flinches; then it falls behind his back
      tl.set("#k-chh", { opacity: 0 }, ${DROP_T});
      tl.to("#k-armR", { rotation: -60, duration: 0.12, ease: "power2.out" }, ${DROP_T});
      tl.to("#k-ch", { x: ${u(6)}, y: ${u(-110)}, rotation: -20, duration: 0.2, ease: "power2.out" }, ${DROP_T});
      tl.set("#k-ch", { opacity: 0 }, ${f2(DROP_T + 0.2)});
      tl.set("#k-chb", { opacity: 1, x: ${u(6)}, y: ${u(-110)}, rotation: -20 }, ${f2(DROP_T + 0.2)});
      tl.to("#k-chb", { x: ${u(-70)}, y: ${u(330)}, rotation: -80, duration: 0.55, ease: "power2.in" }, ${f2(DROP_T + 0.2)});
      tl.set("#k-chb", { opacity: 0 }, ${f2(DROP_T + 0.8)});
      tl.to("#k-armR", { rotation: ${M.shock.aR}, duration: 0.2, ease: "power2.inOut" }, ${f2(DROP_T + 0.32)});
      // (${BLOW_T}) a gust pushes the wig off his head to the right and up (it shrinks a little: it is blown away from us) ...
      tl.to("#k-wighd", { x: ${WB.x}, y: ${WB.y}, rotation: ${WB.r}, scale: ${WB.s}, duration: 0.2, ease: "power2.out" }, ${BLOW_T});
      // ... then it sails away up and to the right out of sight: it gets smaller and fades out (exit by scale and opacity only)
      tl.to("#k-wighd", { x: ${WE.x}, rotation: ${WE.r}, scale: ${WE.s}, duration: 0.7, ease: "power3.out" }, ${f2(BLOW_T + 0.2)});
      tl.to("#k-wighd", { y: ${WE.y}, duration: 0.7, ease: "power1.in" }, ${f2(BLOW_T + 0.2)});
      tl.to("#k-wighd", { opacity: 0, duration: 0.3, ease: "power1.in" }, ${f2(BLOW_T + 0.6)});
`;
export const KLOTZ_INFO = { WIG_T, CH_T, DROP_T, BLOW_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-ch", "#k-chh", "#k-chb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set("#k-carry", { svgOrigin: "48 190", rotation: ${A0}, opacity: 0 }); gsap.set("#k-carl", { y: ${LA - LP} }); gsap.set("#k-armLr", { svgOrigin: "48 190", scaleY: 1 }); gsap.set("#k-handL", { y: 0 });
      gsap.set("#k-wigin", { svgOrigin: "${G[0]} ${G[1]}", opacity: 0, scale: 1 }); gsap.set("#k-wighd", { svgOrigin: "${WIGO[0]} ${WIGO[1]}", opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set(["#k-ch", "#k-chb"], { transformOrigin: "${CHO}" }); gsap.set("#k-chh", { transformOrigin: "${SHO}" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-puff", { opacity: 0 }); gsap.set(["#k-wetL", "#k-wetR"], { opacity: 0 }); gsap.set("#k-tears", { opacity: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL}, opacity: 1 }); gsap.set("#k-armR", { rotation: ${p0.aR}, opacity: 1 });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0, x: 0, y: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 62)}, ease: "sine.inOut", yoyo: true, repeat: 61 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // "NIE!": a startled jump
      tl.to("#k-sq", { keyframes: { y: [0, -24, 0, -8, 0] }, duration: 0.5, ease: "none" }, ${f2(PUNCH_T0 + 0.05)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== PUNCH_T0 && t !== WIG_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-wighd", "#k-carry", "#k-wigin"], { opacity: 0 }, ${LOOPK}); tl.set("#k-armLr", { scaleY: 1 }, ${LOOPK}); tl.set("#k-handL", { y: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// the back copies sit BEHIND his body in a clip box whose bottom edge is inside his body (y 226, above his feet): when they fall behind
// him they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: f1(200 + 340 * U), h: f1(400 + 226 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pbox("k-chb", CHB, CHSVG(), "k-prop", CLIPB.l, CLIPB.t)}
      </div>`;
// the wig layer in front of his body (same box and units as the body svg): the wig on his head, and the carried wig with the front copy of
// the left hand. k-carry turns exactly like the left arm (same pivot, same tweens); k-carl moves along the arm like the stretched hand;
// inside, the wig is drawn in head units turned back by -${AP} deg, so at the arm angle ${AP} deg it lands exactly on its place on the head.
const frontWig = `      <svg id="k-front" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
        <g id="k-wighd">${WIG("k-wighw")}</g>
        <g id="k-carry"><g id="k-carl"><g transform="rotate(${-AP} 48 190)"><g id="k-wigin">${WIG("k-wigiw")}</g></g><circle cx="48" cy="${190 + LP}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></g>
      </svg>`;
const frontProps = `      ${pbox("k-ch", CHB, CHSVG())}
      ${pbox("k-chh", CHB, HANDSVG(CHB, CHL), "k-hand")}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copies
       BEHIND his body, the chalk in front with a copy of the gripping hand on top; the wig layer lies over the body svg. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
    .k-hand { position: absolute; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
${frontWig}
      </div>
${frontProps}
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
const PUNCH_T = c("c14");
const sfx = [
  [0.0, "pop1", 0.2], [0.12, "glow", 0.08], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.1, "hmm", 0.06], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.14], [c("c02") + 0.06, "scribble", 0.08], [WIG_T + 0.05, "squeak", 0.07], [WIG_T + 0.25, "wigpuff", 0.12], [WIG_T + 0.8, "plop", 0.1], [c("c02") + 1.35, "blip", 0.05],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "paper", 0.14], [c("c03") + 0.2, "rustle", 0.1], [c("c03") + 0.45, "slide", 0.06], [c("c03") + 0.8, "hmm", 0.07], [c("c03") + 1.5, "rustle", 0.06],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "creak", 0.08], [c("c04") + 0.05, "hiss", 0.12], [c("c04") + 0.3, "fluff", 0.1], [c("c04") + 0.38, "alarm", 0.06], [c("c04") + 0.65, "boing", 0.06],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "clank", 0.12], [c("c05") + 0.06, "clank", 0.08], [c("c05") + 0.12, "clank", 0.06], [c("c05") + 0.5, "tock", 0.08], [c("c05") + 0.55, "hiss", 0.1], [c("c05") + 1.1, "hmm", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.1], [CH_T + 0.2, "pop1", 0.08], [c("c06") + 0.35, "blip", 0.08], [c("c06") + 0.6, "ping", 0.12], [c("c06") + 0.62, "shine", 0.08], [c("c06") + 1.3, "sparkle", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.12], [c("c07") + 0.05, "slide", 0.1], [c("c07") + 0.3, "pop2", 0.12], [c("c07") + 0.45, "chime", 0.07], [c("c07") + 1.2, "hmm", 0.06],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "paper", 0.12], [c("c08") + 0.1, "pencil", 0.12], [c("c08") + 0.2, "scribble", 0.06], [c("c08") + 0.7, "pencil", 0.1], [c("c08") + 0.85, "blubb", 0.06], [c("c08") + 1.4, "pencil", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "whirr", 0.1], [c("c09") + 0.45, "whoosh1", 0.1], [c("c09") + 0.67, "impact", 0.12], [c("c09") + 0.7, "stall", 0.08], [c("c09") + 0.95, "blubb", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10") + 0.05, "burble", 0.1], [c("c10") + 0.2, "fall", 0.05], [c("c10") + 0.6, "blubb", 0.07], [c("c10") + 1.3, "blubb", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "paper", 0.12], [c("c11") + 0.1, "pop2", 0.1], [c("c11") + 0.2, "scribble", 0.05], [c("c11") + 0.62, "stamp", 0.16], [c("c11") + 0.7, "tada", 0.1],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12") + 0.15, "clap", 0.12], [c("c12") + 0.4, "latch", 0.1], ...[0, 1, 2].map((i) => [c("c12") + 0.45 + i * 0.15, "coin", 0.1]), [c("c12") + 0.7, "clap", 0.06], [c("c12") + 1.3, "coins", 0.08], [c("c12") + 1.8, "cheer", 0.06],
  [c("c13") - 0.05, "whoosh2", 0.14], [c("c13") + 0.2, "creak", 0.12], [c("c13") + 0.3, "rumble", 0.06], [c("c13") + 1.1, "hmm", 0.06],
  [c("c14") - 0.05, "whoosh1", 0.2], [c("c14") + 0.2, "slide", 0.1], [c("c14") + 0.32, "impact", 0.2], [c("c14") + 0.32, "clank", 0.14], [c("c14") + 0.35, "poof", 0.1], [DROP_T, "toss", 0.1], [DROP_T + 0.5, "fall", 0.07], [c("c14") + 1.0, "boing", 0.06], [c("c14") + 1.4, "giggle", 0.05],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15"), "pop2", 0.12], [c("c15") + 0.3, "windchime", 0.05], [c("c15") + 0.45, "ding", 0.12], [c("c15") + 0.5, "sparkle", 0.08], [c("c15") + 1.3, "twinkle", 0.06],
  [c("c16") - 0.05, "whoosh1", 0.18], [c("c16"), "latch", 0.1], [c("c16") + 0.1, "hum", 0.06], ...[0, 1, 2].map((i) => [c("c16") + 0.15 + i * 0.14, i % 2 ? "pop2" : "pop1", 0.06]),
  [BLOW_T, "wind", 0.12], [BLOW_T + 0.05, "wigpuff", 0.1], [BLOW_T + 0.3, "whoosh2", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.12, "glow", 0.08],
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
      <audio id="music-tune" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
const used = [...new Set(["music", ...sfx.map(([, n]) => n)])].sort();
fs.writeFileSync(path.join(OUT, "tools", "cuts.txt"), scenes.slice(1).map((s) => s.start).join(","));
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, PUNCH_T, DUR }));
fs.writeFileSync(path.join(OUT, "tools", "sfx-used.txt"), used.join("\n") + "\n");
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx (", used.length, "wavs), lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", PUNCH_T, JSON.stringify(KLOTZ_INFO));
