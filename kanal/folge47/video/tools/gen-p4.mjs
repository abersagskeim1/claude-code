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
const LOOPK = C.c18[0];
// ---------- Klotz gag (Folge 47): from "CHAOS!" on he directs the traffic with a small traffic paddle (Kelle) in his RIGHT hand. He pulls it
// out from behind his back: the arm swings up BEHIND his body (via his left side and over his head, never out to the right) with the paddle
// rigidly in the hand (a back copy, drawn behind the body, so it is hidden by his body and only shows above his head); as soon as the hand
// comes out beside his head, a front copy with a copy of the gripping hand takes over (full size from its first visible frame, never growing
// in the hand, never floating). The disc is red on one side and green on the other; he flips it (squash about the disc centre, colour swap at
// the thinnest moment). At the punchline ("18 JAHRE") it jumps out of his hand in amazement and falls down BEHIND his back, cut off at the
// lower edge of his body (the back clip box ends inside his body, above his feet): never in front of his face or his feet, never between them.
// The arm then swings back down behind his body (again via his left side). Gone long before the loop.
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const KE_T = C.c03[0];                // "CHAOS!": he pulls the paddle out
const PUNCH_T0 = C.c16[0];            // "18 JAHRE später!"
const DROP_T = f2(PUNCH_T0 + 0.05);   // the paddle jumps out of his hand and falls behind his back
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const AR = 205;                       // held: arm up and a little to the right (= -155 deg), the hand beside his head
const AMID = 120;                     // the arm angle where the (hidden) back copy is switched on: hand and disc inside his body outline
const RAISE1 = 0.16, RAISE2 = 0.2;
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, L = 80) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + L * dx), f1(py + L * dy)]; };
const HR = handAt("R", AR);           // the hand while he holds the paddle (body units)
// the paddle box in body units: handle from the hand straight up, disc above it (right of his head, above the body top, x <= 316)
const KB = [250, 0, 72, 130];
const KL = [HR[0] - KB[0], HR[1] - KB[1]]; // the hand in prop-local units
const DC = [KL[0], 36];                    // disc centre (prop-local)
const KSVG = (pre) => `<svg viewBox="0 0 ${KB[2]} ${KB[3]}" width="100%" height="100%" overflow="visible">${outl(`M${KL[0]} ${KL[1] + 6} V${DC[1] + 24}`, "#F4F4F8", 12, 8)}
  <g id="${pre}d"><path d="${circ(DC[0], DC[1], 29)}" fill="#fff" stroke="${K}" stroke-width="6"/><path id="${pre}g" d="${circ(DC[0], DC[1], 21)}" fill="${GREEN}"/><path id="${pre}r" d="${circ(DC[0], DC[1], 21)}" fill="${RED}"/>
  <path d="M${DC[0] - 12} ${DC[1] - 10} Q${DC[0] - 6} ${DC[1] - 17} ${DC[0] + 2} ${DC[1] - 17}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g></svg>`;
const HANDSVG = (b, h) => `<svg viewBox="0 0 ${b[2]} ${b[3]}" width="100%" height="100%" overflow="visible"><circle cx="${h[0]}" cy="${h[1]}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></svg>`;
const pbox = (id, b, svg, cls = "k-prop", dl = 0, dt = 0) => `<div id="${id}" class="${cls}" style="left:${f1(b[0] * U - dl)}px;top:${f1(b[1] * U - dt)}px;width:${f1(b[2] * U)}px;height:${f1(b[3] * U)}px;">${svg}</div>`;
const u = (v) => f1(v * U);
const SHO = `${f1(((PIV.R[0] - KB[0]) / KB[2]) * 100)}% ${f1(((PIV.R[1] - KB[1]) / KB[3]) * 100)}%`; // his right shoulder in the paddle box
const KHO = `${f1((KL[0] / KB[2]) * 100)}% ${f1((KL[1] / KB[3]) * 100)}%`;                           // the hand in the paddle box
// flips: [time, colour after the flip]
const FLIPS = [[f2(C.c04[0] + 0.3), "g"], [f2(C.c06[0] + 0.3), "r"], [f2(C.c09[0] + 0.25), "g"], [f2(C.c10[0] + 0.35), "r"], [f2(C.c11[0] + 0.45), "g"],
  [f2(C.c11[0] + 0.95), "r"], [f2(C.c11[0] + 1.4), "g"], [f2(C.c12[0] + 0.5), "r"], [f2(C.c14[0] + 0.3), "g"], [f2(C.c15[0] + 0.4), "r"]];
const colAt = (t) => { let c = "r"; for (const [ft, fc] of FLIPS) if (ft <= t) c = fc; return c; };
const HOLD0 = f2(KE_T + RAISE1 + RAISE2);
const EXEMPT = { "k-ke": [[HOLD0, f2(DROP_T + 0.2)]], "k-keb": [[f2(KE_T + RAISE1), f2(HOLD0 + 0.01)], [f2(DROP_T + 0.2), f2(DROP_T + 0.9)]] };
const ARMLOCK = { L: [], R: [[KE_T, f2(DROP_T + 0.8)]] };
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "worried"], [C.c04[0], "look"], [C.c05[0], "curious"], [C.c06[0], "impressed"], [C.c07[0], "wow"],
  [C.c08[0], "stop"], [C.c09[0], "look"], [C.c10[0], "wow"], [C.c11[0], "happy"], [C.c12[0], "impressed"], [C.c13[0], "worried"],
  [C.c14[0], "curious"], [C.c15[0], "stare"], [C.c16[0], "shock"], [C.c17[0], "happy"], [f2(C.c17[0] + 1.4), "curious"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const A_PRE = M.impressed.aR;          // the right arm angle just before "CHAOS!" (mood of c02)
const ease = `ease: "power2.inOut"`;
let gag = `      // (${KE_T}) "CHAOS!": the right arm swings up behind his body (via his left side, over his head); the paddle is rigidly in the hand
      tl.to("#k-armR", { rotation: ${AMID}, duration: ${RAISE1}, ease: "power1.in" }, ${KE_T});
      tl.to("#k-armR", { rotation: ${AR}, duration: ${RAISE2}, ease: "power2.out" }, ${f2(KE_T + RAISE1)});
      tl.set("#k-keb", { opacity: 1, transformOrigin: "${SHO}", rotation: ${AMID - AR}, x: 0, y: 0 }, ${f2(KE_T + RAISE1)});
      tl.to("#k-keb", { rotation: 0, duration: ${RAISE2}, ease: "power2.out" }, ${f2(KE_T + RAISE1)});
      // the hand is out beside his head: the front copy with the gripping hand takes over
      tl.set("#k-keb", { opacity: 0 }, ${HOLD0}); tl.set(["#k-ke", "#k-keh"], { opacity: 1 }, ${HOLD0}); tl.set("#k-keb", { transformOrigin: "${KHO}", rotation: 0 }, ${HOLD0});
      // he waves it like a policeman while the carriages bustle and while the policeman pulls the lever
${[[f2(HOLD0 + 0.1), f2(C.c04[0] + 0.15)], [f2(C.c04[0] + 0.55), f2(C.c05[0] - 0.1)], [f2(C.c12[0] + 0.75), f2(C.c13[0] - 0.1)]].map(([a, b]) => loopKF("#k-ke", "{ rotation: [0, -6, 0, 6, 0] }", a, f2(b - a), 0.5)).join("\n")}
${FLIPS.map(([t, c]) => `      tl.to("#k-ked", { keyframes: { scaleX: [1, 0.06, 1] }, duration: 0.16, ease: "none" }, ${f2(t - 0.08)}); tl.set("#k-ker", { opacity: ${c === "r" ? 1 : 0} }, ${t});`).join("\n")}
      // (${DROP_T}) "18 JAHRE": the paddle jumps out of his hand (up beside his head), the hand flinches; then it falls behind his back
      tl.set("#k-keh", { opacity: 0 }, ${DROP_T});
      tl.to("#k-ke", { y: ${u(-46)}, rotation: -25, duration: 0.2, ease: "power2.out" }, ${DROP_T});
      tl.set("#k-ke", { opacity: 0 }, ${f2(DROP_T + 0.2)});
      tl.set("#k-keb", { opacity: 1, x: 0, y: ${u(-46)}, rotation: -25 }, ${f2(DROP_T + 0.2)}); tl.set("#k-kebr", { opacity: ${colAt(DROP_T) === "r" ? 1 : 0} }, ${f2(DROP_T + 0.2)});
      tl.to("#k-keb", { x: ${u(-110)}, y: ${u(330)}, rotation: -110, duration: 0.55, ease: "power2.in" }, ${f2(DROP_T + 0.2)});
      tl.set("#k-keb", { opacity: 0 }, ${f2(DROP_T + 0.8)});
      // the arm goes back down behind his body (via his left side, never out to the right)
      tl.to("#k-armR", { rotation: ${AR + 15}, duration: 0.12, ease: "power2.out" }, ${DROP_T});
      tl.to("#k-armR", { rotation: ${M.shock.aR}, duration: 0.5, ease: "power2.inOut" }, ${f2(DROP_T + 0.25)});
`;
export const KLOTZ_INFO = { KE_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-ke", "#k-keh", "#k-keb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-ke", "#k-keb"], { transformOrigin: "${KHO}" }); gsap.set("#k-keh", { transformOrigin: "${SHO}" });
      gsap.set(["#k-ked", "#k-kebd"], { svgOrigin: "${DC[0]} ${DC[1]}", scaleX: 1 }); gsap.set(["#k-ker", "#k-kebr"], { opacity: 1 });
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
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 64)}, ease: "sine.inOut", yoyo: true, repeat: 63 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // punchline: a startled jump
      tl.to("#k-sq", { keyframes: { y: [0, -24, 0, -8, 0] }, duration: 0.5, ease: "none" }, ${f2(PUNCH_T0 + 0.05)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== PUNCH_T0) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// the back copy sits BEHIND his body in a clip box whose bottom edge is inside his body (y 226, above his feet): when it falls behind
// him it never shows below or in front of his feet
const CLIPB = { l: -200, t: -400, w: f1(200 + 340 * U), h: f1(400 + 226 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pbox("k-keb", KB, KSVG("k-keb"), "k-prop", CLIPB.l, CLIPB.t)}
      </div>`;
const frontProps = `      ${pbox("k-ke", KB, KSVG("k-ke"))}
      ${pbox("k-keh", KB, HANDSVG(KB, KL), "k-hand")}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copy
       BEHIND his body, the paddle in front with a copy of the gripping hand on top. */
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
const PUNCH_T = c("c16");
const sfx = [
  [0.0, "pop1", 0.2], [0.05, "neigh", 0.1], [0.12, "glow", 0.07], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.0, "hoof", 0.08], [1.3, "snort", 0.07], [1.95, "sparkle", 0.06], [2.3, "hoof", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.12], [c("c02") + 0.15, "clock", 0.14], [c("c02") + 0.1, "trot", 0.08], [c("c02") + 1.3, "trot", 0.07],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "neigh", 0.14], [c("c03") + 0.05, "toss", 0.1], [c("c03") + 0.17, "toss", 0.08], [c("c03") + 0.29, "toss", 0.08], [c("c03") + 0.45, "neigh", 0.1],
  [KE_T + 0.1, "slide", 0.08], [HOLD0, "pop1", 0.08], [c("c03") + 0.3, "trot", 0.1], [c("c03") + 0.9, "boing", 0.06], [c("c03") + 1.2, "trot", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "trot", 0.12], [c("c04") + 0.1, "step", 0.08], [c("c04") + 0.42, "step", 0.07], [c("c04") + 0.74, "step", 0.07], [c("c04") + 1.2, "trot", 0.1], [c("c04") + 1.5, "snort", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop2", 0.1], [c("c05") + 0.2, "pop1", 0.08], [c("c05") + 0.3, "ping", 0.12], [c("c05") + 0.5, "shine", 0.08], [c("c05") + 1.1, "hmm", 0.07], [c("c05") + 1.9, "sparkle", 0.05],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "chug", 0.12], [c("c06") + 0.25, "clank", 0.08], [c("c06") + 0.9, "chug", 0.1], [c("c06") + 1.0, "steam", 0.06], [c("c06") + 1.5, "clank", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.1], [c("c07") + 0.45, "creak", 0.12], [c("c07") + 0.55, "clank", 0.1], [c("c07") + 0.7, "clank", 0.1], [c("c07") + 0.9, "sparkle", 0.07], [c("c07") + 1.6, "tada", 0.06],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "trot", 0.12], [c("c08") + 0.45, "stall", 0.08], [c("c08") + 0.5, "snort", 0.1], [c("c08") + 0.55, "ding", 0.08], [c("c08") + 1.0, "neigh", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09") + 0.05, "creak", 0.1], [c("c09") + 0.1, "hoof", 0.08], [c("c09") + 0.55, "hoof", 0.07], [c("c09") + 1.0, "hoof", 0.07], [c("c09") + 1.45, "hoof", 0.06],
  [c("c10") - 0.05, "whoosh1", 0.16], [c("c10") + 0.3, "gaslit", 0.14], [c("c10") + 0.35, "glow", 0.08], [c("c10") + 0.9, "owl", 0.05], [c("c10") + 1.2, "twinkle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.16], [c("c11"), "pop1", 0.1], [c("c11") + 0.45, "blip", 0.08], [c("c11") + 0.95, "blip", 0.08], [c("c11") + 1.4, "blip", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop2", 0.1], [c("c12") + 0.35, "lever", 0.12], [c("c12") + 0.5, "creak", 0.08], [c("c12") + 1.25, "lever", 0.1], [c("c12") + 1.4, "creak", 0.07], [c("c12") + 2.0, "hmm", 0.05],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13") + 0.3, "flap", 0.12], [c("c13") + 0.75, "flap", 0.1], [c("c13") + 1.2, "flap", 0.1], [c("c13") + 1.6, "fall", 0.05],
  [c("c14") - 0.05, "whoosh1", 0.18], [c("c14") + 0.1, "boing", 0.1], [c("c14") + 0.35, "pop2", 0.06], [c("c14") + 0.6, "hmm", 0.08],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15") + 0.1, "tick", 0.07], [c("c15") + 0.25, "pop1", 0.08], [c("c15") + 0.6, "tick", 0.06], [c("c15") + 1.1, "tick", 0.06], [c("c15") + 1.6, "tick", 0.06], [c("c15") + 1.2, "snort", 0.06],
  [c("c16") - 0.05, "whoosh1", 0.2], [c("c16"), "putt", 0.16], [c("c16") + 0.05, "impact", 0.14], [c("c16") + 0.3, "neigh", 0.12], [DROP_T, "toss", 0.1], [DROP_T + 0.5, "fall", 0.07], [c("c16") + 1.1, "putt", 0.12], [c("c16") + 1.6, "giggle", 0.05],
  [c("c17") - 0.05, "whoosh2", 0.18], [c("c17"), "pop1", 0.1], [c("c17") + 0.1, "beep", 0.06], ...Array.from({ length: 8 }, (_, i) => [c("c17") + 0.3 + i * 0.3, "tick", 0.05]), [c("c17") + 2.0, "hmm", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.05, "neigh", 0.08], [LOOPK + 0.12, "glow", 0.07],
  ...FLIPS.map(([t]) => [f2(t - 0.06), "flip", 0.07]),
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
