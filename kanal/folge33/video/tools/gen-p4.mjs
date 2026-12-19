// ================= background: the Australian bush at night. The upper part (behind the caption block, y 280-1000) is plain night
// sky with only a few very faint stars; a crescent moon and brighter stars only at the very top (y < 260); eucalyptus silhouettes at
// both sides from y 980 down; red earth from y 1470 with pebbles and grass tufts =================
{
  const P = LAST + 1 / 30;
  const RK = mulberry32(3333); let starsTop = "", starsFaint = "", peb = "";
  for (let i = 0; i < 46; i++) { const x = f1(30 + RK() * 1020), y = f1(30 + RK() * 220), r = f1(1.6 + RK() * 2.6); starsTop += circ(x, y, r) + " "; }
  for (let i = 0; i < 40; i++) { const x = f1(RK() * 1080), y = f1(280 + RK() * 700), r = f1(1.2 + RK() * 1.6); starsFaint += circ(x, y, r) + " "; }
  for (let i = 0; i < 70; i++) { const x = f1(RK() * 1080), y = f1(1500 + RK() * 410), rx = f1(4 + RK() * 9); peb += ell(x, y, rx, f1(rx * 0.55)) + " "; }
  // a eucalyptus silhouette: a slim leaning trunk with two branches and drooping leaf clusters
  const tree = (x0, dir, h) => { const tx = (k) => f1(x0 + dir * k);
    const trunk = `M${tx(-22)} 1480 C${tx(-14)} ${1480 - h * 0.4} ${tx(10)} ${1480 - h * 0.7} ${tx(30)} ${1480 - h} L${tx(50)} ${1480 - h + 8} C${tx(30)} ${1480 - h * 0.7} ${tx(18)} ${1480 - h * 0.4} ${tx(24)} 1480 Z`;
    const br = `M${tx(8)} ${f1(1480 - h * 0.55)} C${tx(60)} ${f1(1480 - h * 0.7)} ${tx(110)} ${f1(1480 - h * 0.72)} ${tx(150)} ${f1(1480 - h * 0.78)} M${tx(18)} ${f1(1480 - h * 0.75)} C${tx(-20)} ${f1(1480 - h * 0.85)} ${tx(-40)} ${f1(1480 - h * 0.9)} ${tx(-60)} ${f1(1480 - h * 0.95)}`;
    let lv = ""; const RL = mulberry32(x0 * 7 + 1);
    for (const [cx, cy, n] of [[150, h * 0.78, 9], [-60, h * 0.95, 7], [36, h, 10]]) for (let k = 0; k < n; k++) {
      const lx = x0 + dir * (cx + (RL() - 0.5) * 120), ly = 1480 - cy + (RL() - 0.3) * 80;
      lv += ell(f1(lx), f1(ly), f1(10 + RL() * 8), f1(26 + RL() * 14)) + " "; }
    return `<path d="${trunk}" fill="#0B1228"/><path d="${br}" fill="none" stroke="#0B1228" stroke-width="8" stroke-linecap="round"/><path d="${lv}" fill="#101A36"/>`; };
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1128 0%, #0E1530 40%, #16224A 78%, #2A2140 100%); }
    #bg-dec { position: absolute; left: 0; top: 0; }
    #bg-moon, #bg-tw0, #bg-tw1, #bg-tw2 { position: absolute; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-dec" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="${starsTop}" fill="#FFF6D8" opacity=".75"/>
      <path d="${starsFaint}" fill="#FFF6D8" opacity=".12"/>
      ${tree(60, 1, 560)}
      ${tree(1020, -1, 500)}
      <path d="M0 1478 C180 1462 320 1486 540 1472 C760 1460 900 1484 1080 1470 V1920 H0 Z" fill="#8A3A1F"/>
      <path d="M0 1478 C180 1462 320 1486 540 1472 C760 1460 900 1484 1080 1470" fill="none" stroke="#B5552C" stroke-width="10"/>
      <path d="${peb}" fill="#6A2A14" opacity=".7"/>
      <path d="M0 1478 H1080 V1920 H0 Z" fill="#0E1530" opacity=".25"/>
      <path d="M40 1488 l10 -34 l6 30 l12 -40 l6 42 l14 -30 l4 32 Z M960 1484 l8 -30 l8 26 l12 -36 l6 38 l12 -26 l2 28 Z M470 1478 l6 -22 l6 20 l8 -26 l6 28 Z" fill="#3F5A2C" stroke="#0A0F22" stroke-width="4" stroke-linejoin="round"/>
    </svg>
    <div id="bg-moon" style="left:850px;top:70px;width:150px;height:150px;"><svg viewBox="0 0 150 150" width="100%" height="100%"><path d="M96 14 A62 62 0 1 0 136 110 A50 50 0 1 1 96 14 Z" fill="#FFF1C2" stroke="#0A0F22" stroke-width="6"/><path d="${circ(52, 92, 6)} ${circ(70, 120, 4)}" fill="#E9D59A"/></svg></div>
    <div id="bg-tw0" style="left:140px;top:120px;width:40px;height:40px;">${SPARK("#FFF6D8")}</div>
    <div id="bg-tw1" style="left:520px;top:60px;width:34px;height:34px;">${SPARK("#FFF6D8")}</div>
    <div id="bg-tw2" style="left:690px;top:190px;width:30px;height:30px;">${SPARK("#FFF6D8")}</div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // twinkling stars and a gently swaying moon: whole cycles over the film, so the last frame leads straight back into frame 0
      tl.fromTo("#bg-tw0", { scale: 1, opacity: 1 }, { scale: 0.5, opacity: 0.4, duration: ${(P / 28).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 27 }, 0);
      tl.fromTo("#bg-tw1", { scale: 1, opacity: 1 }, { scale: 0.5, opacity: 0.4, duration: ${(P / 36).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 35 }, 0);
      tl.fromTo("#bg-tw2", { scale: 1, opacity: 1 }, { scale: 0.5, opacity: 0.4, duration: ${(P / 22).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 21 }, 0);
      tl.fromTo("#bg-moon", { rotation: -4 }, { rotation: 4, duration: ${(P / 8).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 7 }, 0);
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= Klotz (rig from Folge 1-32 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // looks at the cube in his left hand (pupils far left)
  lookL:      { eye: 1.08, ps: 0.9, px: -18, py: -4, bL: -16, bR: -10, tL: 0, tR: 0, mx: 0.5, my: 0.5, g: 0, aR: -40, aL: 30 },
  // looks down at himself in shock (pupils down), worried brows
  lookdown:   { eye: 1.14, ps: 0.75, px: 0, py: 22, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 30 },
  // a medal around his neck: proud grin, chin up
  proud:      { eye: 1.04, ps: 1, px: 0, py: -6, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -35, aL: 35 },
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
` + (ARMLOCK.some(([a, b]) => t >= a && t < b) ? "" : `      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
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
// ---------- Klotz gag (Folge 33): he is a block himself ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const CMP_T = f2(C.c03[0] + 0.3);     // a cube pops into his raised left hand; he compares it with himself
const LOOKD_T = f2(CMP_T + 0.75);     // he looks down at himself in shock and sweats
const DROP_T = f2(CMP_T + 1.4);       // he lets the cube fall out of the picture, the arm goes back
const MED_T = f2(C.c15[0] + 0.36);    // the punchline: a mini medal comes down from above and hangs around him
const MOFF_T = f2(LOOPK - 1.4);       // the medal slips off and falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = [[CMP_T, f2(DROP_T + 0.35)]];
const moods = [
  [C.c02[0], "happy"], [C.c03[0], "surprised"], [f2(CMP_T + 0.3), "lookL"], [LOOKD_T, "lookdown"], [f2(DROP_T + 0.1), "worried"],
  [C.c04[0], "wow"], [C.c05[0], "impressed"], [C.c06[0], "curious"], [C.c07[0], "look"], [C.c08[0], "surprised"], [C.c09[0], "curious"],
  [C.c10[0], "wow"], [C.c11[0], "look"], [C.c12[0], "happy"], [C.c13[0], "surprised"], [C.c14[0], "happy"], [C.c15[0], "shock"],
  [MED_T, "proud"], [C.c16[0], "curious"], [f2(MOFF_T + 0.1), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const unwrap = (a, ref) => { while (a - ref > 180) a -= 360; while (a - ref < -180) a += 360; return a; };
const EXEMPT = {};
const segs = (sel, P, t0, d) => { const n = P.length - 1, sd = f2(d / n); let o = "";
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${JSON.stringify(P[k]).replace(/"(\w+)":/g, "$1: ")}, { ...${JSON.stringify(P[k + 1]).replace(/"(\w+)":/g, "$1: ")}, duration: ${sd}, ease: "none", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const route = (W, n) => { const out = [W[0]]; for (let i = 1; i < W.length; i++) for (let k = 1; k <= n; k++) out.push(lerp(W[i - 1], W[i], k / n)); return out; };
const poseOf = (side, H, prev) => { const [px, py] = PIV[side], dx = H[0] - px, dy = H[1] - py; let a = (Math.atan2(-dx, dy) * 180) / Math.PI; if (prev != null) a = unwrap(a, prev);
  return { rotation: f1(a), scaleY: f2(Math.max(0.55, Math.hypot(dx, dy) / 80)) }; };
const poses = (side, Hs, a0) => { let prev = a0; return Hs.map((H) => { const q = poseOf(side, H, prev); prev = q.rotation; return q; }); };
const CS = 88;                 // the cube in his hand (body units)
const CB0 = [-34, 150];        // where the hand holds it up: left of his face, at eye height
let gag = "";
{
  const rest = moodAt(CMP_T).aL;
  const H0 = handAt("L", rest, 1), H1 = [CB0[0], CB0[1] + 18];
  const up = route([H0, H1], 5), back = route([H1, H0], 3);
  const pu = poses("L", up, rest), pb = poses("L", back, pu[pu.length - 1].rotation);
  pb[pb.length - 1] = { rotation: f1(unwrap(moodAt(DROP_T + 0.4).aL, pb[pb.length - 2].rotation)), scaleY: 1 };
  // the cube rides on top of the hand: its centre is the hand point lifted by half a cube
  const cubeAt = (H) => ({ x: f1((H[0] - CB0[0]) * U), y: f1((H[1] - 18 - CB0[1]) * U) }); // cube bottom on top of the hand
  const cp = up.map((H) => cubeAt(H));
  EXEMPT["k-cb"] = [[CMP_T, f2(DROP_T + 1.2)]];
  gag += `      // (${CMP_T}) a cube pops onto his left hand, the hand lifts it up next to his face; he compares it with himself
      tl.set("#k-armL", { opacity: 0 }, ${CMP_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${CMP_T});
      tl.set("#k-cb", { x: ${cp[0].x}, y: ${cp[0].y}, rotation: 0 }, ${CMP_T});
      tl.fromTo("#k-cb", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${CMP_T});
${segs("#k-afL", pu, f2(CMP_T + 0.12), 0.3)}${segs("#k-cb", cp, f2(CMP_T + 0.12), 0.3)}${segs("#k-cb", [{ rotation: 0 }, { rotation: -8 }, { rotation: 6 }, { rotation: 0 }], f2(CMP_T + 0.45), 0.48)}
      // (${LOOKD_T}) he looks down at himself: he is a block too! sweat drops
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.94, 1.03, 1] }, duration: 0.3, ease: "none" }, ${LOOKD_T});
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${f2(LOOKD_T + 0.05)});
      tl.to("#k-sweat", { y: 36, opacity: 0, duration: 0.45, ease: "power1.in" }, ${f2(LOOKD_T + 0.3)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(LOOKD_T + 0.8)});
      // (${DROP_T}) he lets go: the cube falls out of the picture, the hand goes back down
      tl.fromTo("#k-cb", { y: ${cp[cp.length - 1].y}, rotation: 0 }, { y: ${f1(cp[cp.length - 1].y + 700)}, rotation: -120, duration: 0.6, ease: "power2.in", immediateRender: false }, ${DROP_T});
      tl.to("#k-cb", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(DROP_T + 0.56)}); // stays below the picture, invisible, until the loop reset
${segs("#k-afL", pb, f2(DROP_T + 0.05), 0.24)}      tl.set("#k-afL", { opacity: 0 }, ${f2(DROP_T + 0.3)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(DROP_T + 0.3)});
`;
}
{
  EXEMPT["k-md"] = [[f2(MED_T - 0.5), f2(MOFF_T + 1.0)]]; EXEMPT["k-mdb"] = EXEMPT["k-md"];
  gag += `      // (${MED_T}) the punchline: a mini medal on a ribbon comes down from above and hangs around him
      // the whole medal comes down in the back layer (disc included), slips behind his head; the moment it lands, the front layer
      // (short V + disc below his mouth) appears in front of him
      tl.set("#k-mdb", { opacity: 1 }, ${f2(MED_T - 0.36)}); tl.set("#k-mdbd", { opacity: 1 }, ${f2(MED_T - 0.36)});
      tl.set("#k-mdbd", { opacity: 0 }, ${MED_T}); tl.set("#k-md", { opacity: 1 }, ${MED_T});
${segs("#k-md, #k-mdb", [{ x: 0, y: -340, rotation: 0 }, { x: 0, y: -226, rotation: 0 }, { x: 0, y: -112, rotation: 0 }, { x: 0, y: 0, rotation: 0 }], f2(MED_T - 0.36), 0.36)}      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.03, 1], y: [0, 6, 0, 0] }, duration: 0.3, ease: "none" }, ${MED_T});
      gsap.set("#k-mdd", { svgOrigin: "150 318" });
      tl.to("#k-mdd", { keyframes: { rotation: [0, 14, -10, 6, 0] }, duration: 0.8, ease: "none" }, ${f2(MED_T + 0.05)});
      tl.to("#k-mdd", { keyframes: { scale: [1, 1.15, 1] }, duration: 0.4, ease: "none" }, ${f2(MED_T + 1.0)});
      // (${MOFF_T}) the medal slips off and falls out of the picture
      tl.to(["#k-md", "#k-mdb"], { y: 640, rotation: 30, duration: 0.65, ease: "power2.in" }, ${MOFF_T});
      tl.to(["#k-md", "#k-mdb"], { opacity: 0, duration: 0.05, ease: "none" }, ${f2(MOFF_T + 0.61)});
`;
}
export const KLOTZ_INFO = { CMP_T, LOOKD_T, DROP_T, MED_T, MOFF_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };

const p0 = M.shock;
const PROPIDS = `"#k-cb", "#k-md", "#k-mdb"`;
const MDBD0 = `      gsap.set("#k-mdbd", { opacity: 0 });\n`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set("#k-afL", { svgOrigin: "48 190", opacity: 0, rotation: 0, scaleY: 1 }); gsap.set("#k-afR", { svgOrigin: "252 190", opacity: 0, rotation: 0, scaleY: 1 });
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
${MDBD0}      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== LOOKD_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-mdbd", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the props) for the moment his hand holds the cube
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the cube in his hand (a k-prop sitting on the hand point) and the medal (ribbon over the top of his head, down his sides, a gold disc
// below his mouth; viewBox in body units, box only as wide as the ribbon)
const cubeDiv = `      <div id="k-cb" class="k-prop" style="left:${f1((CB0[0] - CS / 2) * U)}px;top:${f1((CB0[1] - CS) * U)}px;width:${f1(CS * U)}px;height:${f1(CS * U)}px;">${CUBE()}</div>`;
// the medal in two layers that move together: the back layer (behind his body) holds the lanyard loop and the strands - on him only the
// short loop over his head shows, as if the band ran behind his head; the front layer holds a short V of the band and the gold disc,
// which hangs well below his mouth. Both boxes only as wide as the band (body units x 96-204, y 16-350).
const MV = `viewBox="96 16 108 334" width="100%" height="100%" overflow="visible"`;
const MEDALB = `<svg ${MV}><path d="M112 66 Q112 24 150 24 Q188 24 188 66 M112 66 L120 276 M188 66 L180 276" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 66 Q112 24 150 24 Q188 24 188 66 M112 66 L120 276 M188 66 L180 276" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <g id="k-mdbd"><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
  <path d="${circ(150, 318, 23)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${star(150, 318, 14, 6)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="3" stroke-linejoin="round"/></g></svg>`;
const MEDALF = `<svg ${MV}><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M120 266 L144 302 M180 266 L156 302" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
  <g id="k-mdd"><path d="${circ(150, 318, 23)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${star(150, 318, 14, 6)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="3" stroke-linejoin="round"/></g></svg>`;
const mdBox = (id, svg) => `      <div id="${id}" class="k-prop" style="left:${f1(96 * U)}px;top:${f1(16 * U)}px;width:${f1(108 * U)}px;height:${f1(334 * U)}px;transform-origin:50% 0%;">${svg}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The cube and the medal are inside his squash layer (they move with him); the front
       arm copies (#k-arms) are drawn over them, so the hand that holds the cube stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${mdBox("k-mdb", MEDALB)}
      <div id="k-body">
${klotzSvg}
      </div>
${mdBox("k-md", MEDALF)}
${cubeDiv}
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
const PUNCH_T = c("c15");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.5, "hmm", 0.1],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.3, "chime", 0.1], [c("c02") + 0.6, "hop", 0.1],
  [c("c03"), "fall", 0.08], [c("c03") + 0.28, "plop", 0.22], [c("c03") + 0.62, "twinkle", 0.12], [c("c03") + 0.4, "sniff", 0.35], [c("c03") + 1.2, "sniff", 0.3],
  [CMP_T, "pop1", 0.12], [LOOKD_T, "hmm", 0.14], [DROP_T + 0.2, "fall", 0.08],
  [c("c04") - 0.05, "whoosh2", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "rattle", 0.16], [c("c04") + 0.9, "tick", 0.12], [c("c04") + 1.72, "ding", 0.14],
  [c("c05") - 0.05, "whoosh1", 0.18], [c("c05"), "clack", 0.2], [c("c05") + 0.35, "slide", 0.16], [c("c05") + 0.5, "blip", 0.1],
  [c("c06"), "pop1", 0.16], [c("c06") + 0.2, "hmm", 0.14], [c("c06") + 0.3, "flutter", 0.08],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.14], [c("c07") + 0.3, "slide", 0.14], [c("c07") + 1.2, "slide", 0.12],
  [c("c08"), "pop1", 0.14], ...[0.25, 0.6, 0.95, 1.3].map((x) => [c("c08") + x, "pump", 0.22]), [c("c08") + 0.35, "squeak", 0.14], [c("c08") + 1.05, "squeak", 0.12],
  [c("c09") - 0.05, "whoosh1", 0.18], [c("c09") + 0.35, "squeak", 0.1], [c("c09") + 1.15, "squeak", 0.09],
  [c("c10"), "pop2", 0.14], [c("c10") + 0.2, "slide", 0.14], [c("c10") + 0.62, "shine", 0.12], [c("c10") + 1.57, "plop", 0.22], [c("c10") + 1.6, "sparkle", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.55, "jump", 0.12], [c("c11") + 1.05, "knock", 0.18],
  [c("c12"), "pop1", 0.14], [c("c12") + 0.35, "roll", 0.2], [c("c12") + 0.95, "fall", 0.1], [c("c12") + 0.4, "knock", 0.1],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13"), "rise", 0.12], [c("c13") + 0.45, "sparkle", 0.12], [c("c13") + 0.5, "chime", 0.1],
  [c("c14"), "pop2", 0.16], [c("c14") + 0.3, "giggle", 0.2], [c("c14") + 1.2, "giggle", 0.16],
  [PUNCH_T - 0.05, "whoosh2", 0.2], [PUNCH_T + 0.3, "thump", 0.28], [PUNCH_T + 0.32, "tada", 0.2], [PUNCH_T + 0.05, "plop", 0.18], [MED_T, "jingle", 0.26],
  [c("c16"), "pop2", 0.18], [c("c16") + 0.3, "blip", 0.08], [c("c16") + 0.45, "blip", 0.08], [c("c16") + 0.6, "blip", 0.08],
  [MOFF_T, "fall", 0.08], [MOFF_T + 0.2, "jingle", 0.12], [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
