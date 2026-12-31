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
// ---------- Klotz gag (Folge 45): from "ZUCKERFÄDEN!" he holds a cotton candy on a stick in his LEFT hand (beside his body, never over
// his eyes; it grows with the machine's cloud); at the punchline his RIGHT hand gets a tiny toothbrush and he looks caught; before the
// loop both fly up behind his head and fall down BEHIND his body out of the picture (clip box ending inside his body, above his feet).
// While a prop is in a hand that arm is locked at one angle, and the prop is drawn with a copy of that hand on top (the hand grips it).
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const CC_T = C.c07[0];                // "ZUCKERFÄDEN!": the left arm goes up/out, the cotton candy appears in the hand
const BR_T = C.c15[0];                // punchline: the right arm goes out, a tiny toothbrush appears in the hand
const DROP_T = f2(C.c16[0] + 1.3);    // before the loop: both fly up behind his head and fall behind his body
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const AL = 40, AR = -30;              // locked arm angles while holding
const ARMLOCK = { L: [[CC_T, f2(DROP_T + 0.3)]], R: [[BR_T, f2(DROP_T + 0.3)]] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "happy"], [C.c04[0], "impressed"], [C.c05[0], "curious"], [C.c06[0], "wow"], [C.c07[0], "yum"], [C.c08[0], "wow"],
  [C.c09[0], "impressed"], [C.c10[0], "happy"], [C.c11[0], "surprised"], [C.c12[0], "worried"], [C.c13[0], "wow"], [C.c14[0], "curious"],
  [C.c15[0], "caught"], [C.c16[0], "curious"], [DROP_T, "down"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + 80 * dx), f1(py + 80 * dy)]; };
const HL = handAt("L", AL), HR = handAt("R", AR);
// prop boxes in body units: [left, top, width, height]
const CCB = [-86, 24, 132, 256], TBB = [262, 96, 60, 190];
const EXEMPT = { "k-cc": [[f2(CC_T + 0.2), DROP_T]], "k-ccb": [[DROP_T, f2(DROP_T + 0.8)]], "k-tb": [[f2(BR_T + 0.2), DROP_T]], "k-tbb": [[DROP_T, f2(DROP_T + 0.8)]] };
const CCL = [HL[0] - CCB[0], HL[1] - CCB[1]], TBL = [HR[0] - TBB[0], HR[1] - TBB[1]]; // the hand in prop-local units
const STICKTOP = [CCL[0] - 9, 118];
const CCSVG = (id) => `<svg viewBox="0 0 ${CCB[2]} ${CCB[3]}" width="100%" height="100%" overflow="visible">${outl(`M${CCL[0]} ${CCL[1] + 14} L${STICKTOP[0]} ${STICKTOP[1]}`, "#F4F0E6", 9, 6)}
  <g id="${id}-c">${fluff(id, [[66, 64, 40], [38, 86, 30], [96, 86, 30], [66, 102, 34], [50, 46, 22], [84, 44, 22]], { ow: 9 })}</g></svg>`;
const TBSVG = () => `<svg viewBox="0 0 ${TBB[2]} ${TBB[3]}" width="100%" height="100%" overflow="visible"><path d="${rr(TBL[0] - 7, 44, 14, TBL[1] - 30, 7)}" fill="${BLUE}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(TBL[0] - 8, 10, 16, 44, 7)}" fill="${BLUE}" stroke="${K}" stroke-width="4"/><path d="${rr(TBL[0] - 26, 12, 20, 38, 4)}" fill="#fff" stroke="${K}" stroke-width="3"/>
  <path d="M${TBL[0] - 24} 22 H${TBL[0] - 8} M${TBL[0] - 24} 31 H${TBL[0] - 8} M${TBL[0] - 24} 40 H${TBL[0] - 8}" stroke="${BLUE}" stroke-width="3"/><path d="M${TBL[0] - 2} 70 V${TBL[1] - 30}" stroke="#9AE0FF" stroke-width="4" stroke-linecap="round"/></svg>`;
const HANDSVG = (b, h) => `<svg viewBox="0 0 ${b[2]} ${b[3]}" width="100%" height="100%" overflow="visible"><circle cx="${h[0]}" cy="${h[1]}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></svg>`;
const pbox = (id, b, svg, cls = "k-prop", dl = 0, dt = 0) => `<div id="${id}" class="${cls}" style="left:${f1(b[0] * U - dl)}px;top:${f1(b[1] * U - dt)}px;width:${f1(b[2] * U)}px;height:${f1(b[3] * U)}px;">${svg}</div>`;
// flight paths of the prop centres (offsets in body units -> px): up behind his head, then straight down behind his body
const px2 = ([x, y]) => [f1(x * U), f1(y * U)];
const CCP = [[0, 0], [170, -130], [170, 400]], TBP = [[0, 0], [-132, -200], [-132, 340]];
let gag = `      // (${CC_T}) ZUCKERFÄDEN!: the left arm goes up/out to ${AL} deg; at ${f2(CC_T + 0.2)} the cotton candy is in the hand (hand copy on the stick)
      tl.to("#k-armL", { rotation: ${AL}, duration: 0.2, ease: "power2.out" }, ${CC_T});
      tl.set(["#k-cc", "#k-cch"], { opacity: 1 }, ${f2(CC_T + 0.2)});
      tl.fromTo("#k-cc-c", { scale: 0.3 }, { scale: 0.55, duration: 0.2, ease: "back.out(2)", immediateRender: false }, ${f2(CC_T + 0.2)});
      // it grows with the machine's cloud
      tl.to("#k-cc-c", { scale: 1, duration: 1.1, ease: "power2.out" }, ${f2(CC_T + 0.4)});
      tl.to("#k-cc", { keyframes: { rotation: [0, -4, 0, 4, 0] }, duration: 1.2, ease: "none", repeat: ${Math.floor((DROP_T - CC_T - 1.7) / 1.2) - 1} }, ${f2(CC_T + 1.5)});
      // (${BR_T}) punchline: the right arm goes out to ${AR} deg; at ${f2(BR_T + 0.2)} the toothbrush is in the hand
      tl.to("#k-armR", { rotation: ${AR}, duration: 0.2, ease: "power2.out" }, ${BR_T});
      tl.set(["#k-tb", "#k-tbh"], { opacity: 1 }, ${f2(BR_T + 0.2)});
      tl.fromTo("#k-tb", { scale: 0.4 }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, ${f2(BR_T + 0.2)});
      tl.to("#k-tb", { keyframes: { rotation: [0, -8, 0, 8, 0] }, duration: 0.5, ease: "none", repeat: 1 }, ${f2(BR_T + 0.5)});
      // (${DROP_T}) he flings both away: the back copies (behind his body, in the clip box) fly up behind his head and drop behind his body
      tl.set(["#k-cc", "#k-cch", "#k-tb", "#k-tbh"], { opacity: 0 }, ${DROP_T});
      tl.set("#k-ccb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T}); tl.set("#k-tbb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T});
      tl.to("#k-ccb", { keyframes: { x: [${CCP.map((q) => px2(q)[0]).join(", ")}], y: [${CCP.map((q) => px2(q)[1]).join(", ")}] }, rotation: 15, duration: 0.6, ease: "none" }, ${DROP_T});
      tl.to("#k-tbb", { keyframes: { x: [${TBP.map((q) => px2(q)[0]).join(", ")}], y: [${TBP.map((q) => px2(q)[1]).join(", ")}] }, rotation: -30, duration: 0.6, ease: "none" }, ${DROP_T});
      tl.set(["#k-ccb", "#k-tbb"], { opacity: 0 }, ${f2(DROP_T + 0.62)});
      tl.to("#k-armL", { rotation: 75, duration: 0.15, ease: "power2.out" }, ${DROP_T}); tl.to("#k-armR", { rotation: -50, duration: 0.15, ease: "power2.out" }, ${DROP_T});
`;
export const KLOTZ_INFO = { CC_T, BR_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-cc", "#k-cch", "#k-ccb", "#k-tb", "#k-tbh", "#k-tbb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-cc", "#k-ccb"], { transformOrigin: "${f1((CCL[0] / CCB[2]) * 100)}% ${f1((CCL[1] / CCB[3]) * 100)}%" });
      gsap.set(["#k-tb", "#k-tbb"], { transformOrigin: "${f1((TBL[0] / TBB[2]) * 100)}% ${f1((TBL[1] / TBB[3]) * 100)}%" });
      gsap.set("#k-cc-c", { svgOrigin: "${STICKTOP[0]} ${STICKTOP[1]}" }); gsap.set("#k-ccb-c", { svgOrigin: "${STICKTOP[0]} ${STICKTOP[1]}" });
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-cc-c", { scale: 0.3 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 62)}, ease: "sine.inOut", yoyo: true, repeat: 61 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // caught with the toothbrush: a little jump
      tl.to("#k-sq", { keyframes: { y: [0, -18, 0, -6, 0] }, duration: 0.5, ease: "none" }, ${f2(BR_T + 0.2)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== BR_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// the back copies sit BEHIND his body in a clip box whose bottom edge is inside his body (y 226, above his feet): when they fall behind
// him they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: f1(200 + 340 * U), h: f1(400 + 226 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pbox("k-ccb", CCB, CCSVG("k-ccb"), "k-prop", CLIPB.l, CLIPB.t)}${pbox("k-tbb", TBB, TBSVG(), "k-prop", CLIPB.l, CLIPB.t)}
      </div>`;
const frontProps = `      ${pbox("k-cc", CCB, CCSVG("k-cc"))}${pbox("k-tb", TBB, TBSVG())}
      ${pbox("k-cch", CCB, HANDSVG(CCB, CCL), "k-hand")}${pbox("k-tbh", TBB, HANDSVG(TBB, TBL), "k-hand")}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copies
       BEHIND his body, the cotton candy and the toothbrush in front with a copy of the gripping hand on top. */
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
const PUNCH_T = c("c15");
const sfx = [
  [0.0, "pop1", 0.2], [0.12, "fluff", 0.12], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.1, "giggle", 0.06], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "step", 0.08], [c("c02") + 0.3, "ding", 0.06], [c("c02") + 0.55, "hmm", 0.07], [c("c02") + 1.3, "blip", 0.06],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.12], [c("c03") + 0.45, "clap", 0.12], [c("c03") + 0.6, "clap", 0.06], [c("c03") + 0.75, "clap", 0.05], [c("c03") + 0.5, "chime", 0.06], [c("c03") + 1.3, "sparkle", 0.05],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "clank", 0.1], [c("c04") + 0.38, "fall", 0.06], [c("c04") + 0.6, "clank", 0.12], [c("c04") + 0.8, "slide", 0.08], [c("c04") + 1.05, "knock", 0.1], [c("c04") + 1.2, "hum", 0.08], [c("c04") + 1.4, "knock", 0.08], [c("c04") + 1.78, "knock", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop2", 0.1], [c("c05") + 0.1, "pour", 0.1], [c("c05") + 0.25, "sizzle", 0.1], [c("c05") + 0.5, "rise", 0.06], [c("c05") + 1.0, "sizzle", 0.08],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "whirr", 0.14], [c("c06") + 0.1, "zap", 0.05], [c("c06") + 0.3, "whoosh2", 0.08], [c("c06") + 0.8, "whoosh1", 0.06], [c("c06") + 1.3, "whoosh2", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "whirr", 0.08], [c("c07") + 0.1, "fluff", 0.14], [c("c07") + 0.3, "grow", 0.08], [c("c07") + 0.5, "fluff", 0.1], [c("c07") + 1.0, "sparkle", 0.07], [c("c07") + 1.4, "fluff", 0.07],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "paper", 0.12], [c("c08") + 0.12, "pop2", 0.1], [c("c08") + 0.62, "stamp", 0.16], [c("c08") + 0.7, "tada", 0.1],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "fanfare", 0.1], [c("c09") + 0.1, "cheer", 0.14], [c("c09") + 0.9, "grumble", 0.08], [c("c09") + 1.5, "cheer", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop1", 0.12], [c("c10") + 0.12, "box", 0.1], [c("c10") + 0.2, "chime", 0.08], [c("c10") + 0.6, "twinkle", 0.07], [c("c10") + 1.2, "sparkle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.12], [c("c11") + 0.15, "pop1", 0.08], [c("c11") + 0.42, "coin", 0.12], [c("c11") + 0.6, "coin", 0.1], [c("c11") + 1.1, "coins", 0.1],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "paper", 0.1], ...[0, 1, 2].map((i) => [c("c12") + 0.3 + i * 0.26, "snip", 0.14]), [c("c12") + 1.12, "paper", 0.12], [c("c12") + 1.15, "boing", 0.07], [c("c12") + 1.8, "hmm", 0.07],
  [c("c13") - 0.05, "whoosh2", 0.18], ...Array.from({ length: 10 }, (_, i) => [c("c13") + 0.15 + i * 0.12, i % 2 ? "blip" : "pop2", 0.06]), [c("c13") + 1.35, "ding", 0.1], [c("c13") + 1.4, "cheer", 0.12],
  [c("c14") - 0.05, "whoosh1", 0.14], [c("c14") + 0.1, "hmm", 0.08], [c("c14") + 0.75, "whoosh2", 0.08], [c("c14") + 1.05, "shine", 0.1],
  [c("c15") - 0.05, "whoosh2", 0.2], [c("c15") + 0.02, "impact", 0.14], [c("c15") + 0.1, "tada", 0.1], [BR_T + 0.2, "boing", 0.1], [c("c15") + 0.55, "twinkle", 0.1], [BR_T + 0.6, "brushy", 0.08], [c("c15") + 1.3, "giggle", 0.06],
  [c("c16") - 0.05, "whoosh1", 0.18], [c("c16"), "pop2", 0.14], [c("c16") + 0.15, "pop1", 0.08], [c("c16") + 0.4, "blip", 0.08], [c("c16") + 0.9, "hmm", 0.06],
  [DROP_T, "whoosh2", 0.12], [DROP_T + 0.4, "fall", 0.07], [DROP_T + 0.65, "plop", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.12, "fluff", 0.1],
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
