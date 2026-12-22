// ================= backgrounds (three looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// A a post office around 1913 (narrow pigeonhole sorting shelves at the sides, kept >= 40 px away from every caption line, a cornice at the
// top, a wooden counter with a brass rail at the bottom) for the post-office scenes and the loop; B open country (sky, drifting clouds at the
// very top, low hills, grass at the bottom); C a railway station (narrow brick pillars, an iron canopy and a clock at the very top, a
// platform with a yellow edge) =================
{
  const P = LAST + 1 / 30;
  const R = mulberry32(3636);
  let shelvesA = "";
  for (const [x0, x1] of [[0, 52], [1028, 1080]]) {
    shelvesA += `<path d="M${x0} 0 H${x1} V1480 H${x0} Z" fill="#3A2214"/>`;
    for (let y = 120; y < 1480; y += 96) {
      shelvesA += `<path d="M${x0} ${y} H${x1}" stroke="#6A3C18" stroke-width="10"/>`;
      if (R() < 0.7) shelvesA += `<path d="M${x0 + 10 + R() * 8} ${y - 8} V${y - 50 - R() * 20} H${x0 + 30 + R() * 8} V${y - 8} Z" fill="${R() < 0.5 ? "#F3E6C8" : "#D9A86A"}" opacity=".8"/>`;
    }
    shelvesA += `<path d="M${x0 === 0 ? 52 : 1028} 0 V1480" stroke="#6A3C18" stroke-width="12"/>`;
  }
  const dentA = Array.from({ length: 27 }, (_, i) => `M${i * 40 + 8} 64 h24 v18 h-24 Z`).join(" ");
  // B: clouds and hills
  const CLOUD = (x, y, sc) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M20 70 C0 70 0 40 24 40 C24 14 60 8 70 30 C86 12 116 24 106 50 C122 60 112 86 92 82 C80 98 44 98 36 84 C30 86 20 82 20 70 Z" fill="#EAF4FF" opacity=".9"/></g>`;
  // C: bricks
  let bricks = "";
  for (const [x0, x1] of [[0, 52], [1028, 1080]]) for (let y = 0, r = 0; y < 1480; y += 30, r++) for (let x = x0 - (r % 2) * 20; x < x1; x += 40) bricks += `M${Math.max(x0, x) + 2} ${y + 2} H${Math.min(x1, x + 40) - 2} V${y + 28} H${Math.max(x0, x) + 2} Z `;
  let truss = ""; for (let i = 0; i < 9; i++) truss += `M${i * 135} 190 Q${i * 135 + 67} 110 ${i * 135 + 135} 190 `;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-a { background: linear-gradient(180deg, #241812 0%, #2E2016 40%, #3A2A1C 75%, #48321E 100%); }
    #bg-b { background: linear-gradient(180deg, #1E3A7A 0%, #2B4F96 40%, #3E6AB0 75%, #4F7EC0 100%); }
    #bg-c { background: linear-gradient(180deg, #1C2130 0%, #232A3C 40%, #2C3448 78%, #343E54 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
    .bg-cl { position: absolute; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        ${shelvesA}
        <path d="M0 0 H1080 V60 H0 Z" fill="#2A170C"/><path d="${dentA}" fill="#5A341A"/><path d="M0 92 H1080" stroke="#6A3C18" stroke-width="12"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#6A3C18"/><path d="M0 1480 H1080" stroke="#E2B44A" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(30 + i * 262, 1540, 236, 330, 14)}" fill="none" stroke="#4A2810" stroke-width="10"/><path d="${rr(118 + i * 262, 1600, 60, 14, 6)}" fill="#9C7420" opacity=".7"/>`).join("")}
      </svg>
    </div>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 1330 C200 1270 360 1300 540 1340 C720 1290 900 1260 1080 1320 V1920 H0 Z" fill="#3E8A3E"/>
        <path d="M0 1400 C240 1360 420 1390 600 1420 C780 1380 940 1370 1080 1400 V1920 H0 Z" fill="#4F9E48"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#5FB05A"/><path d="M0 1480 H1080" stroke="#2E6A2E" stroke-width="10"/>
        ${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 50 + 20} 1560 l8 -22 l8 22" fill="none" stroke="#3E8A3E" stroke-width="6" stroke-linecap="round"/>`).join("")}
      </svg>
      <div id="bg-cl0" class="bg-cl" style="left:60px;top:70px;width:240px;height:200px;"><svg viewBox="0 0 240 200" width="100%" height="100%">${CLOUD(0, 0, 2)}</svg></div>
      <div id="bg-cl1" class="bg-cl" style="left:720px;top:40px;width:300px;height:250px;"><svg viewBox="0 0 240 200" width="100%" height="100%">${CLOUD(0, 0, 2)}</svg></div>
    </div>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H52 V1480 H0 Z M1028 0 H1080 V1480 H1028 Z" fill="#8E3A2E"/><path d="${bricks}" fill="#B8503E" opacity=".75"/>
        <path d="M0 0 H1080 V40 H0 Z" fill="#141826"/><path d="${truss}" fill="none" stroke="#4A5478" stroke-width="12"/><path d="M0 190 H1080" stroke="#4A5478" stroke-width="14"/>
        <path d="M540 40 V70" stroke="#4A5478" stroke-width="8"/><path d="${circ(540, 120, 52)}" fill="#F4F6FB" stroke="#0A0F22" stroke-width="8"/><path d="M540 120 V84 M540 120 L566 132" stroke="#0A0F22" stroke-width="7" stroke-linecap="round"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#5A6478"/><path d="M0 1480 H1080 V1508 H0 Z" fill="#FFD23F"/><path d="M0 1508 H1080" stroke="#0A0F22" stroke-width="6"/>
        ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 96} 1508 V1920" stroke="#4A5466" stroke-width="5"/>`).join("")}
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; at the loop the post office is back (frame 0)
      // A is the base layer (always there); B and C cover it in their scenes
      gsap.set(["#bg-b", "#bg-c"], { opacity: 0 });
      tl.set("#bg-b", { opacity: 1 }, ${C.c03[0]}); tl.set("#bg-b", { opacity: 0 }, ${C.c05[0]});
      tl.set("#bg-b", { opacity: 1 }, ${C.c06[0]}); tl.set("#bg-b", { opacity: 0 }, ${C.c08[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c08[0]}); tl.set("#bg-c", { opacity: 0 }, ${C.c09[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c10[0]}); tl.set("#bg-c", { opacity: 0 }, ${C.c11[0]});
      tl.set("#bg-b", { opacity: 1 }, ${C.c11[0]}); tl.set("#bg-b", { opacity: 0 }, ${C.c12[0]});
      // clouds drift: whole yoyo cycles over the film, so the last frame leads straight back into frame 0
      tl.fromTo("#bg-cl0", { x: 0 }, { x: 60, duration: ${(P / 6).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 5 }, 0);
      tl.fromTo("#bg-cl1", { x: 0 }, { x: -50, duration: ${(P / 8).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 7 }, 0);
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
// ---------- Klotz gag (Folge 35) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const STAMP_T = f2(C.c06[0] + 0.45);  // "bringt es HIN": his left hand goes up, a stamp appears in it (he wants to be posted too)
const STICK_T = f2(STAMP_T + 0.6);     // he presses it onto his forehead
const BACK_T = f2(STICK_T + 0.45);     // the hand goes back down, the stamp stays on his forehead
const RUB_T = f2(C.c14[0] + 0.3);      // VERBOTEN!: a hand with a rubber stamp comes down from above
const HIT_T = f2(RUB_T + 0.3);         // it hits his head: the red mark ZURUECK stays on him
const PEEL_T = f2(C.c15[0] + 0.3);     // right after the cut he reaches up and peels stamp and mark off
const DROP_T = f2(PEEL_T + 0.6);       // he lets go: both fall out of the picture
const SOFT_T = f2(LOOPK - 0.5);        // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[STAMP_T, f2(BACK_T + 0.4)], [PEEL_T, f2(DROP_T + 0.4)]], R: [] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "surprised"], [C.c04[0], "happy"], [C.c05[0], "wow"], [C.c06[0], "look"], [f2(STAMP_T + 0.3), "wow"],
  [f2(BACK_T + 0.05), "happy"], [C.c07[0], "surprised"], [C.c08[0], "worried"], [C.c09[0], "impressed"], [C.c10[0], "wow"], [C.c11[0], "happy"],
  [C.c12[0], "curious"], [C.c13[0], "shock"], [C.c14[0], "surprised"], [RUB_T, "look"], [HIT_T, "stop"], [f2(HIT_T + 0.55), "worried"],
  [C.c15[0], "curious"], [f2(DROP_T + 0.1), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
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
const lastRot = (P) => P[P.length - 1].rotation;
let gag = "";
// --- the forehead stamp (FSW x FSH body units): centre FC on his forehead (rotation -12) once it is stuck; while he holds it its centre is
// at the hand point + FOFF ---
const FSW = 54, FSH = 64, FC = [96, 36], FOFF = [26, -34];
const HSHOW = [-30, 150];  // hand point: he shows the stamp beside his face
const HPRESS = [70, 70];   // hand point: he presses the stamp onto his forehead (stamp centre = FC)
const HPULL = [-52, 128];  // hand point: he pulls stamp and mark off to the side
// the ZURUECK mark (px inside his box): a plate leaning on top of his head
const ZR = { l: -40, t: -70, w: 316, h: 112 };
// the rubber stamp with the hand from above (px inside his box), its rubber lands on his head top
const RS = { l: 60, t: -285, w: 140, h: 336 };
{
  const rest = moodAt(STAMP_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const fAt = (H, r = 0) => ({ x: f1((H[0] + FOFF[0] - FC[0]) * U), y: f1((H[1] + FOFF[1] - FC[1]) * U), rotation: r });
  const up = route([H0, HSHOW], 5), pu = poses("L", up, rest);
  const st = route([HSHOW, HPRESS], 5), ps = poses("L", st, lastRot(pu));
  const endA = moodAt(BACK_T + 0.3).aL;
  const bk = route([HPRESS, handAt("L", endA, 1)], 4), pb = poses("L", bk, lastRot(ps));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const tin = f2(STAMP_T + 0.3);
  EXEMPT["k-fs"] = [[STAMP_T, f2(DROP_T + 0.8)]];
  gag += `      // (${STAMP_T}) his left hand goes up; a stamp appears in it beside his face
      tl.set("#k-armL", { opacity: 0 }, ${STAMP_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${STAMP_T});
${segs("#k-afL", pu, STAMP_T, 0.3)}      tl.set("#k-fs", ${JSON.stringify(fAt(HSHOW)).replace(/"(\w+)":/g, "$1: ")}, ${tin});
      tl.fromTo("#k-fs", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${tin});
      // (${STICK_T}) he presses it onto his forehead (a small squash), then his hand goes back down; the stamp stays
${segs("#k-afL", ps, STICK_T, 0.3)}${segs("#k-fs", st.map((H, i) => fAt(H, f1(-12 * i / (st.length - 1)))), STICK_T, 0.3)}      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.94, 1.02, 1] }, duration: 0.25, ease: "none" }, ${f2(STICK_T + 0.3)});
${segs("#k-afL", pb, BACK_T, 0.3)}      tl.set("#k-afL", { opacity: 0 }, ${f2(BACK_T + 0.31)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(BACK_T + 0.31)});
${loopKF("#k-fs", "{ rotation: [-12, -9, -12] }", f2(BACK_T + 0.4), f2(RUB_T - BACK_T - 0.5), 0.8)}
`;
  // the rubber stamp from above and the mark
  EXEMPT["k-rs"] = [[RUB_T, f2(HIT_T + 0.6)]]; EXEMPT["k-zr"] = [[f2(HIT_T - 0.05), f2(DROP_T + 0.8)]];
  gag += `      // (${RUB_T}) VERBOTEN!: a hand with a rubber stamp comes down from above onto his head
      tl.fromTo("#k-rs", { opacity: 0, y: -300 }, { opacity: 1, y: -180, duration: 0.16, ease: "power2.out", immediateRender: false }, ${RUB_T});
      tl.fromTo("#k-rs", { y: -180 }, { y: 0, duration: 0.14, ease: "power3.in", immediateRender: false }, ${f2(HIT_T - 0.14)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.86, 1.05, 1], scaleX: [1, 1.06, 0.98, 1] }, duration: 0.35, ease: "none" }, ${HIT_T});
      tl.fromTo("#k-zr", { opacity: 0, scale: 1.04, rotation: -5 }, { opacity: 1, scale: 1, rotation: -5, duration: 0.08, ease: "power2.out", immediateRender: false }, ${f2(HIT_T + 0.02)});
      tl.fromTo("#k-rs", { y: 0, opacity: 1 }, { y: -320, opacity: 0, duration: 0.4, ease: "power2.in", immediateRender: false }, ${f2(HIT_T + 0.14)});
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, ${f2(HIT_T + 0.1)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(HIT_T + 0.9)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(HIT_T + 1.55)});
${loopKF("#k-zr", "{ rotation: [-5, -3, -5] }", f2(HIT_T + 0.2), f2(PEEL_T - HIT_T - 0.3), 0.7)}
`;
  // the peel before the loop
  const rest2 = moodAt(PEEL_T - 0.01).aL;
  const H2 = handAt("L", rest2, 1);
  const ru = route([H2, HPRESS], 5), pr = poses("L", ru, rest2);
  const pl = route([HPRESS, HPULL], 3), pp2 = poses("L", pl, lastRot(pr));
  const endB = moodAt(DROP_T + 0.3).aL;
  const bb = route([HPULL, handAt("L", endB, 1)], 3), pbb = poses("L", bb, lastRot(pp2));
  pbb[pbb.length - 1] = { rotation: f1(unwrap(endB, pbb[pbb.length - 2].rotation)), scaleY: 1 };
  const GRAB = f2(PEEL_T + 0.3);
  const fl = pl.map((H, i) => fAt(H, f1(-12 - 40 * i / (pl.length - 1))));
  const zl = pl.map((H) => ({ x: f1((H[0] - HPRESS[0]) * U), y: f1((H[1] - HPRESS[1]) * U) }));
  const lf = fl[fl.length - 1], lz = zl[zl.length - 1];
  gag += `      // (${PEEL_T}) he reaches up to his forehead, grabs stamp and mark and pulls them off to the side
      tl.set("#k-armL", { opacity: 0 }, ${PEEL_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pr[0].rotation}, scaleY: 1 }, ${PEEL_T});
${segs("#k-afL", pr, PEEL_T, 0.3)}${segs("#k-afL", pp2, GRAB, 0.28)}${segs("#k-fs", fl, GRAB, 0.28)}${segs("#k-zr", zl.map((q, i) => ({ ...q, rotation: f1(-5 - 20 * i / (zl.length - 1)) })), GRAB, 0.28)}      // (${DROP_T}) he lets go: both fall out of the picture
      tl.fromTo("#k-fs", { x: ${lf.x}, y: ${lf.y}, rotation: ${lf.rotation} }, { x: ${f1(lf.x - 60)}, y: ${f1(lf.y + 620)}, rotation: -200, duration: 0.6, ease: "power2.in", immediateRender: false }, ${DROP_T});
      tl.to("#k-fs", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(DROP_T + 0.56)});
      tl.fromTo("#k-zr", { x: ${lz.x}, y: ${lz.y}, rotation: -25 }, { x: ${f1(lz.x - 40)}, y: ${f1(lz.y + 700)}, rotation: -80, duration: 0.6, ease: "power2.in", immediateRender: false }, ${f2(DROP_T + 0.05)});
      tl.to("#k-zr", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(DROP_T + 0.61)});
${segs("#k-afL", pbb, f2(DROP_T + 0.02), 0.25)}      tl.set("#k-afL", { opacity: 0 }, ${f2(DROP_T + 0.28)}); tl.set("#k-armL", { opacity: 1, rotation: ${pbb[pbb.length - 1].rotation} }, ${f2(DROP_T + 0.28)});
`;
}
export const KLOTZ_INFO = { STAMP_T, STICK_T, BACK_T, RUB_T, HIT_T, PEEL_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [f2(HIT_T + 0.8)], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-fs", "#k-zr", "#k-rs"`;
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
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); 
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the props) while his hand holds the pill or the fry
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// his props: the forehead stamp (an own stamp with a heart), the mark ZURUECK (a plate), the rubber stamp held by a hand from above
const fsDiv = `      <div id="k-fs" class="k-prop" style="left:${f1((FC[0] - FSW / 2) * U)}px;top:${f1((FC[1] - FSH / 2) * U)}px;width:${f1(FSW * U)}px;height:${f1(FSH * U)}px;">${STAMP(STAMPC[0], "heart")}</div>`;
const zrDiv = `      <div id="k-zr" class="k-prop" style="left:${ZR.l}px;top:${ZR.t}px;width:${ZR.w}px;height:${ZR.h}px;">
${plate("k-zrp", 0, 0, ZR.w, ZR.h, "ZURÜCK", 72, `background:rgba(255,241,214,.95);border-color:${RED};`, RED)}
      </div>`;
const rsDiv = `      <div id="k-rs" class="k-prop" style="left:${RS.l}px;top:${RS.t}px;width:${RS.w}px;height:${RS.h}px;">${RSTAMP()}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The forehead stamp, the mark ZURUECK and the rubber stamp are inside his squash layer (they move with him);
       the front arm copies (#k-arms) are drawn over them, so the hand that holds the stamp stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-fs, #k-rs { ${STK} }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
${fsDiv}
${zrDiv}
${rsDiv}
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
const PUNCH_T = c("c13");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.5, "hmm", 0.1], [1.2, "creak", 0.08], [1.6, "twinkle", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], ...[0.3, 0.6, 0.9, 1.2, 1.5].map((k, i) => [c("c02") + k, i % 2 ? "box" : "slide", 0.12]),
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.6, "ping", 0.2], [c("c03") + 0.7, "sparkle", 0.1],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.25, "rise", 0.1], [c("c04") + 1.1, "ding", 0.12], [c("c04") + 1.2, "twinkle", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "stamp", 0.14], ...[0, 1, 2, 3].map((i) => [c("c05") + 0.5 + i * 0.25, "coin", 0.12]), [c("c05") + 1.5, "sparkle", 0.08],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06") + 0.15, "posthorn", 0.14], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [c("c06") + 0.05 + i * 0.3, "step", 0.1]),
  [STAMP_T + 0.3, "pop2", 0.14], [STICK_T + 0.3, "stamp", 0.12], [BACK_T + 0.1, "twinkle", 0.08],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], [c("c07") + 0.4, "sparkle", 0.1], [c("c07") + 1.1, "hop", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "paper", 0.16], [c("c08") + 0.75, "scribble", 0.16], [c("c08") + 0.95, "scribble", 0.14], [c("c08") + 1.2, "buzz", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop1", 0.14], [c("c09") + 0.2, "creak", 0.12], [c("c09") + 0.72, "stempel", 0.24], [c("c09") + 0.74, "impact", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop2", 0.14], ...[0, 2, 4, 6, 8, 10].map((i) => [c("c10") + 0.2 + i * 0.09, "blip", 0.08]), [c("c10") + 0.2, "chug", 0.1], [c("c10") + 1.3, "ding", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "chug", 0.16], [c("c11") + 0.8, "chug", 0.14], [c("c11") + 0.3, "whistle", 0.1], [c("c11") + 1.0, "steam", 0.1], [c("c11") + 1.6, "chug", 0.12],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.14], [c("c12") + 0.35, "slide", 0.1], [c("c12") + 0.5, "hmm", 0.1], [c("c12") + 0.9, "slide", 0.1], [c("c12") + 1.45, "slide", 0.08],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.02, "impact", 0.22], [PUNCH_T + 0.05, "tada", 0.18], ...[0, 1, 2, 3, 4].map((i) => [PUNCH_T + 0.28 + i * 0.14, "stamp", 0.1]), [PUNCH_T + 1.1, "stempel", 0.2],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14"), "pop2", 0.14], [c("c14") + 0.1, "buzz", 0.1], [RUB_T, "whoosh1", 0.14], [HIT_T, "stempel", 0.24], [HIT_T + 0.05, "boing", 0.1],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.35, "blip", 0.1], [c("c15") + 0.6, "hop", 0.08], [c("c15") + 1.2, "hop", 0.08], [PEEL_T + 0.3, "peel", 0.14], [DROP_T + 0.1, "fall", 0.08],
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
