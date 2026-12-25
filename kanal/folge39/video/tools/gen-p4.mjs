// ================= backgrounds (five looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// N a starry night sky (stars only at the very top and low on the sides), dark dunes at the bottom (hook, fliegen, frage, loop);
// D a desert at dawn: violet-to-orange sky, mesas on the horizon from y 1130, dunes, cacti at the far edges (wueste, forscher, rakete,
// countdown, schirm, landung, lebend); S deep space with stars (strahlung); O space with the curve of the Earth at the bottom (start,
// trennung); L a lab wall with tiles from y 1080 and a bench at the bottom, shelves with flasks at the very top (frucht, gene) =================
{
  const R = mulberry32(3939);
  const starsAt = (n, y0, y1, side = false) => Array.from({ length: n }, () => { let x = 30 + R() * 1020; if (side && x > 140 && x < 940) x = x < 540 ? 30 + R() * 110 : 940 + R() * 110; const y = y0 + R() * (y1 - y0), r = 2 + R() * 3.2;
    return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const cact = (x, y, s, col = "#2E8A5A") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 V-150 Q-14 -170 0 -170 Q14 -170 14 -150 V0 Z M-14 -80 H-38 Q-48 -80 -48 -92 V-120 Q-48 -128 -40 -128 Q-32 -128 -32 -120 V-96 H-14 Z M14 -100 H36 Q46 -100 46 -112 V-136 Q46 -144 38 -144 Q30 -144 30 -136 V-116 H14 Z" fill="${col}" stroke="#1A3A2A" stroke-width="5" stroke-linejoin="round"/></g>`;
  const flasks = [80, 200, 330, 760, 880, 990].map((x, i) => `<path d="M${x - 14} 120 V150 L${x - 40} 210 Q${x - 44} 222 ${x - 30} 222 H${x + 30} Q${x + 44} 222 ${x + 40} 210 L${x + 14} 150 V120 Z" fill="${["#5BC8FF", "#FF6FA8", "#3FD17A"][i % 3]}" fill-opacity=".55" stroke="#0A1A22" stroke-width="5"/>`).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-n { background: radial-gradient(ellipse 70% 50% at 50% 55%, #22306A 0%, #141D42 60%, #0E1530 100%); }
    #bg-d { background: linear-gradient(180deg, #1E2558 0%, #3A2F72 38%, #7A4A86 58%, #D9746A 68%, #FFB277 73%, #FFC98A 100%); }
    #bg-s { background: radial-gradient(ellipse 80% 55% at 50% 55%, #18204E 0%, #0C1230 65%, #070A1E 100%); }
    #bg-o { background: radial-gradient(ellipse 80% 55% at 50% 45%, #18204E 0%, #0C1230 65%, #070A1E 100%); }
    #bg-l { background: linear-gradient(180deg, #173844 0%, #1C424E 50%, #204A56 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-n" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(18, 30, 240)}${starsAt(12, 1000, 1440, true)}
        <path d="M0 1490 Q180 1440 360 1480 Q560 1520 760 1470 Q930 1430 1080 1475 V1920 H0 Z" fill="#141D42"/><path d="M0 1490 Q180 1440 360 1480 Q560 1520 760 1470 Q930 1430 1080 1475" fill="none" stroke="#2E3C7A" stroke-width="10"/>
      </svg>
    </div>
    <div id="bg-d" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(10, 30, 220)}
        <path d="${circ(820, 1210, 110)}" fill="#FFE3A0" opacity=".85"/>
        <path d="M0 1190 L60 1130 H230 L270 1190 L330 1150 H460 L500 1200 L700 1200 L760 1140 H930 L980 1190 L1080 1170 V1260 H0 Z" fill="#8A4A6A"/>
        <path d="M0 1250 Q270 1210 540 1250 Q810 1290 1080 1240 V1920 H0 Z" fill="#F2C987"/>
        <path d="M0 1380 Q300 1330 620 1390 Q860 1430 1080 1370 V1920 H0 Z" fill="#E6B36E"/>
        <path d="M0 1600 Q360 1540 700 1610 Q900 1650 1080 1590 V1920 H0 Z" fill="#D69E52"/>
        ${cact(40, 1330, 1.2)}${cact(1040, 1320, 1.1)}${cact(960, 1250, 0.55, "#3A7A5A")}${cact(120, 1255, 0.5, "#3A7A5A")}
      </svg>
    </div>
    <div id="bg-s" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(22, 30, 250)}${starsAt(28, 1000, 1900)}${starsAt(8, 300, 1000, true)}</svg>
    </div>
    <div id="bg-o" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(22, 30, 250)}${starsAt(10, 1000, 1360)}${starsAt(8, 300, 1000, true)}
        <path d="${circ(540, 3060, 1640)}" fill="#5BC8FF" opacity=".25"/>
        <path d="${circ(540, 3060, 1610)}" fill="#3A8CE8" stroke="#7FD3FF" stroke-width="12"/>
        <path d="M60 1560 Q200 1500 360 1530 Q420 1600 300 1640 Q160 1660 60 1620 Z M620 1490 Q760 1470 880 1520 Q900 1580 780 1600 Q660 1590 620 1490 Z" fill="#4FC36A" stroke="#2E8A4A" stroke-width="6"/>
        <path d="M200 1480 Q300 1462 400 1474 M700 1600 Q800 1590 900 1604" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>
      </svg>
    </div>
    <div id="bg-l" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V236 H0 Z" fill="#12303A"/><path d="M0 222 H1080 V240 H0 Z" fill="#8A9AB8" stroke="#0A1A22" stroke-width="5"/>${flasks}
        ${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${1100 + i * 64} H1080" stroke="#2C5A66" stroke-width="5"/>`).join("")}
        ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 120 + (0)} 1100 V1470" stroke="#2C5A66" stroke-width="5"/>`).join("")}
        <path d="M0 1470 H1080 V1510 H0 Z" fill="#8A9AB8" stroke="#0A1A22" stroke-width="6"/><path d="M0 1510 H1080 V1920 H0 Z" fill="#26344E"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(30 + i * 270, 1550, 240, 330, 12)}" fill="none" stroke="#1A2438" stroke-width="8"/><path d="M${120 + i * 270} 1600 H${180 + i * 270}" stroke="#8A9AB8" stroke-width="10" stroke-linecap="round"/>`).join("")}
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; N (night) is the base layer, the others cover it in their scenes; frame 0 and the loop show N
      gsap.set(["#bg-d", "#bg-s", "#bg-o", "#bg-l"], { opacity: 0 });
      tl.set("#bg-l", { opacity: 1 }, ${C.c03[0]}); tl.set("#bg-l", { opacity: 0 }, ${C.c04[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c04[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c06[0]});
      tl.set("#bg-s", { opacity: 1 }, ${C.c06[0]}); tl.set("#bg-s", { opacity: 0 }, ${C.c07[0]});
      tl.set("#bg-l", { opacity: 1 }, ${C.c07[0]}); tl.set("#bg-l", { opacity: 0 }, ${C.c08[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c08[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-o", { opacity: 1 }, ${C.c10[0]}); tl.set("#bg-o", { opacity: 0 }, ${C.c12[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c12[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c15[0]});
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}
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
const LOOPK = C.c16[0];
// ---------- Klotz gag (Folge 39) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const FLY_T = f2(C.c08[0] + 0.5);     // "Also: Fliegen in die RAKETE!": a comic fly rises from behind him and lands on his head
const HELM_T = f2(C.c10[0] + 0.3);    // "Ab ins ALL!": his visible right hand puts a mini helmet on it
const CHEER_T = f2(C.c14[0] + 0.1);   // "LEBEND!": the fly cheers on his head
const FALL_T = f2(C.c15[0] + 1.4);    // before the loop: the fly (with its helmet) takes off and flies down behind him out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [], R: [[HELM_T, f2(HELM_T + 1.4)]] };
const moods = [
  [C.c02[0], "wow"], [C.c03[0], "curious"], [C.c04[0], "look"], [C.c05[0], "curious"], [C.c06[0], "worried"], [C.c07[0], "surprised"],
  [C.c08[0], "happy"], [f2(FLY_T + 0.7), "up"], [C.c09[0], "worried"], [C.c10[0], "wow"], [HELM_T, "happy"], [C.c11[0], "impressed"],
  [C.c12[0], "look"], [C.c13[0], "worried"], [C.c14[0], "happy"], [C.c15[0], "curious"], [FALL_T, "up"], [f2(FALL_T + 0.5), "surprised"],
  [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the fly: a 72 px box (viewBox 200) sitting on the top of his head at body x 222 (its feet on the head outline, y ~56)
const FLYW = 84, FLYC = [f1(222 * U), f1(56 * U)];
const FB = { l: f1(FLYC[0] - FLYW / 2), t: f1(FLYC[1] + 6 - (194 / 200) * FLYW) };
// hand points (body units): beside his head, top right (the arm stays right of his eye), holding the helmet's little side handle
const H1 = [300, 0], H2 = [290, 10];
const HD1 = [f1((H1[0] - H2[0]) * U), f1((H1[1] - H2[1]) * U)];
let gag = "";
{
  for (const id of ["k-fy", "k-hm", "k-cf"]) EXEMPT[id] = [[FLY_T, f2(FALL_T + 1.0)]];
  const restR = moodAt(HELM_T - 0.01).aR, H0 = handAt("R", restR, 1);
  const endR = moodAt(HELM_T + 1.45).aR, HE = handAt("R", endR, 1);
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-l1", "#k-l2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-h2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  gag += `      // (${FLY_T}) the fly starts hidden BEHIND his body (at its middle), rises behind him and lands on top of his head (it never covers his face)
      tl.set("#k-fy", { opacity: 1 }, ${FLY_T});
      tl.fromTo("#k-fg", { x: -40, y: 150 }, { keyframes: { x: [-40, -10, 16, 6, 0], y: [150, 90, 10, -50, 0] }, duration: 0.9, ease: "none", immediateRender: false }, ${FLY_T});
      tl.to("#k-fg", { keyframes: { scaleY: [1, 0.86, 1.06, 1], scaleX: [1, 1.08, 0.97, 1] }, duration: 0.25, ease: "none" }, ${f2(FLY_T + 0.9)});
      gsap.set("#k-fy-wg", { svgOrigin: "100 110" }); gsap.set("#k-fy-aL", { svgOrigin: "72 126", rotation: 0, scale: 1 }); gsap.set("#k-fy-aR", { svgOrigin: "128 126", rotation: 0, scale: 1 });
${loopKF("#k-fy-wg", "{ scaleX: [1, 0.7, 1], scaleY: [1, 1.08, 1] }", FLY_T, f2(FALL_T + 0.9 - FLY_T), 0.1)}
${loopKF("#k-fy-aR", "{ rotation: [0, 24, 0] }", f2(FLY_T + 1.2), f2(HELM_T - FLY_T - 1.3), 0.5)}
      // (${HELM_T}) his right hand comes up beside his head (front arm copy), a mini helmet appears in it, the hand sets it on the fly
      tl.set("#k-armR", { opacity: 0 }, ${HELM_T}); tl.set("#k-afR2", { opacity: 1 }, ${HELM_T});
${mv(H0, H1, HELM_T, 0.3)}      tl.set("#k-hm", { opacity: 1 }, ${f2(HELM_T + 0.3)});
      tl.fromTo("#k-hm", { x: ${HD1[0]}, y: ${HD1[1]}, scale: 0.3 }, { x: ${HD1[0]}, y: ${HD1[1]}, scale: 1, duration: 0.14, ease: "back.out(2)", immediateRender: false }, ${f2(HELM_T + 0.3)});
      // the hand holds the helmet still for 5 frames (${f2(HELM_T + 0.44)}-${f2(HELM_T + 0.61)}), then sets it on
${mv(H1, H2, f2(HELM_T + 0.61), 0.3)}      tl.fromTo("#k-hm", { x: ${HD1[0]}, y: ${HD1[1]} }, { x: 0, y: 0, duration: 0.3, ease: "power2.inOut", immediateRender: false }, ${f2(HELM_T + 0.61)});
      tl.to("#k-fg", { keyframes: { scaleY: [1, 0.9, 1] }, duration: 0.18, ease: "none" }, ${f2(HELM_T + 0.91)});
      tl.to("#k-hmh", { opacity: 0, duration: 0.15, ease: "none" }, ${f2(HELM_T + 1.03)}); // the hand lets go: the little handle folds away
${mv(H2, HE, f2(HELM_T + 1.01), 0.32)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(HELM_T + 1.34)}); tl.set("#k-armR", { opacity: 1, rotation: ${endR} }, ${f2(HELM_T + 1.34)});
      // (${CHEER_T}) LEBEND: the fly cheers on his head (arms up, hops)
      tl.to("#k-fy-aL", { rotation: 25, scale: 1.4, duration: 0.15, ease: "power2.out" }, ${CHEER_T}); tl.to("#k-fy-aR", { rotation: -25, scale: 1.4, duration: 0.15, ease: "power2.out" }, ${CHEER_T});
${loopKF("#k-fy-aL", "{ rotation: [25, 38, 25] }", f2(CHEER_T + 0.15), f2(C.c15[0] - CHEER_T - 0.25), 0.25)}
${loopKF("#k-fy-aR", "{ rotation: [-25, -38, -25] }", f2(CHEER_T + 0.15), f2(C.c15[0] - CHEER_T - 0.25), 0.25)}
${loopKF("#k-fg", "{ y: [0, -40, 0] }", f2(CHEER_T + 0.1), f2(C.c15[0] - CHEER_T - 0.2), 0.4)}
      tl.to(["#k-fy-aL", "#k-fy-aR"], { rotation: 0, scale: 1, duration: 0.2, ease: "power2.inOut" }, ${f2(C.c15[0])});
${[0, 1].map((k) => { const t0 = f2(CHEER_T + 0.15 + k * 0.85); return `      tl.fromTo("#k-cf", { opacity: 0, scale: 0.4, y: 24, rotation: ${k ? 20 : -20} }, { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${t0});
      tl.to("#k-cf", { y: -22, rotation: ${k ? -10 : 10}, duration: 0.5, ease: "none" }, ${f2(t0 + 0.18)}); tl.to("#k-cf", { opacity: 0, scale: 1.1, duration: 0.14, ease: "none" }, ${f2(t0 + 0.54)});`; }).join("\n")}
      // (${FALL_T}) it takes off, turns and dives BEHIND his body down out of the picture, helmet and all
      tl.fromTo("#k-fg", { x: 0, y: 0, rotation: 0 }, { x: 14, y: -60, rotation: 12, duration: 0.25, ease: "power2.out", immediateRender: false }, ${FALL_T});
      tl.fromTo("#k-fg", { x: 14, y: -60, rotation: 12 }, { x: -50, y: 700, rotation: -30, duration: 0.6, ease: "power2.in", immediateRender: false }, ${f2(FALL_T + 0.25)});
      tl.to(["#k-fy", "#k-hm"], { opacity: 0, duration: 0.04, ease: "none" }, ${f2(FALL_T + 0.86)});
`;
}
export const KLOTZ_INFO = { FLY_T, HELM_T, CHEER_T, FALL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-fy", "#k-hm", "#k-cf"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afR2", { opacity: 0 });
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-fg", { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 }); gsap.set("#k-hmh", { opacity: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fg", { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 }, ${LOOPK});
      tl.set("#k-afR2", { opacity: 0 }, ${LOOPK}); tl.set("#k-hmh", { opacity: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his right arm for the helmet gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR2"><line id="k-l1" x1="252" y1="190" x2="252" y2="270" stroke="#7A2E00" stroke-width="46" stroke-linecap="round"/><line id="k-l2" x1="252" y1="190" x2="252" y2="270" stroke="#F06A0C" stroke-width="34" stroke-linecap="round"/>
    <circle id="k-h2" cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the fly and its helmet (same box; the helmet has a little side handle the hand holds), both BEHIND his body, on top of his head
const fbox = `left:${FB.l}px;top:${FB.t}px;width:${FLYW}px;height:${FLYW}px;`;
const fgDiv = `      <div id="k-fg" style="position:absolute;left:0;top:0;width:260px;height:286px;transform-origin:${FLYC[0]}px ${FLYC[1]}px;">
        <div id="k-fy" class="k-prop" style="${fbox}">${FLY("k-fy", { helmet: false })}</div>
        <div id="k-hm" class="k-prop" style="${fbox}">${SV(200, 200, HELMSV(true))}</div>
      </div>
      <div id="k-cf" class="k-prop" style="left:${f1(FLYC[0] - 50)}px;top:-125px;width:100px;height:60px;">${SV(100, 60, [[14, 40, YEL, 0], [30, 16, RED, 1], [50, 34, GREEN, 0], [68, 12, DNA2, 1], [86, 38, DNA1, 0], [42, 52, DNA2, 1], [76, 54, YEL, 1], [58, 6, YEL, 0]].map(([x, y, c, k]) => k ? `<path d="${rr(x - 7, y - 4, 14, 8, 2)}" fill="${c}" stroke="${K}" stroke-width="2.5" transform="rotate(${(x * 7) % 60 - 30} ${x} ${y})"/>` : `<path d="${circ(x, y, 5)}" fill="${c}" stroke="${K}" stroke-width="2.5"/>`).join(""))}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The fly and its helmet are inside his squash layer (they move with him) and lie BEHIND his body
       (on top of his head, they never cover his face); the front arm copy (#k-arms) is drawn over everything, so the hand that holds the helmet stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-fy { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${fgDiv}
      <div id="k-body">
${klotzSvg}
      </div>
      ${ARMS}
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.6, "rocket", 0.05], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "bzz", 0.1], [c("c02") + 0.45, "blip", 0.1], [c("c02") + 0.6, "blip", 0.08], [c("c02") + 0.9, "giggle", 0.07],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.1, "bzz", 0.1], [c("c03") + 0.3, "pop2", 0.12], [c("c03") + 0.5, "ding", 0.1], [c("c03") + 0.65, "twinkle", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.1, "wind", 0.12], [c("c04") + 0.4, "beep", 0.06], [c("c04") + 1.6, "beep", 0.05],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.2, "pencil", 0.12], [c("c05") + 0.5, "pop2", 0.12], [c("c05") + 0.9, "hmm", 0.1], [c("c05") + 1.4, "glass", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], [c("c06") + 0.1, "wave", 0.12], [c("c06") + 0.4, "zap", 0.1], [c("c06") + 0.6, "blip", 0.08], [c("c06") + 1.3, "wave", 0.1], [c("c06") + 2.0, "zap", 0.07],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], [c("c07") + 0.2, "scan", 0.1], [c("c07") + 0.7, "ding", 0.1], [c("c07") + 0.95, "ding", 0.08], [c("c07") + 1.2, "sparkle", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.14], [c("c08") + 0.3, "slide", 0.12], [c("c08") + 1.1, "latch", 0.14], [c("c08") + 1.3, "clank", 0.12],
  [FLY_T, "bzz", 0.12], [FLY_T + 0.9, "hop", 0.1], [FLY_T + 1.1, "giggle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.14], [c("c09") - 0.08, "beep", 0.16], [c("c09") + 0.52, "beep", 0.16], [c("c09") + 1.12, "beep2", 0.18], [c("c09") + 0.1, "steam", 0.12], [c("c09") + 1.3, "rumble", 0.12],
  [c("c10") - 0.05, "rocket", 0.24], [c("c10") + 0.3, "whoosh1", 0.12],
  [HELM_T + 0.05, "slide", 0.08], [HELM_T + 0.3, "pop2", 0.12], [HELM_T + 0.91, "clink", 0.14], [HELM_T + 1.1, "giggle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.45, "latch", 0.14], [c("c11") + 0.5, "steam", 0.12], [c("c11") + 0.6, "zoom", 0.08], [c("c11") + 0.8, "sparkle", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "chute", 0.18], [c("c12") + 0.4, "wind", 0.1],
  [c("c13") - 0.05, "whoosh2", 0.16], [c("c13") + 0.25, "sandthud", 0.2], [c("c13") + 0.3, "impact", 0.06], [c("c13") + 1.05, "creak", 0.1], [c("c13") + 1.3, "hmm", 0.08],
  [c("c14") - 0.05, "whoosh1", 0.2], [c("c14") + 0.02, "impact", 0.18], [c("c14") + 0.05, "bzz", 0.14], [c("c14") + 0.1, "cheer", 0.12], [c("c14") + 0.2, "tada", 0.12], [c("c14") + 0.3, "sparkle", 0.1], [CHEER_T + 0.2, "giggle", 0.07],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.35, "blip", 0.1], [c("c15") + 0.9, "hmm", 0.07],
  [FALL_T, "bzz", 0.12], [FALL_T + 0.3, "fall", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
fs.writeFileSync(path.join(OUT, "tools", "cuts.txt"), scenes.slice(1).map((s) => s.start).join(","));
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, PUNCH_T, DUR }));
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", PUNCH_T, JSON.stringify(KLOTZ_INFO));
