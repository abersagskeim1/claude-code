// ================= backgrounds (three looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// A a 19th-century pharmacy (wooden side shelves with glass jars with BLANK labels, a cornice at the top, a faint drawer cabinet low,
// a wooden counter at the bottom with a mortar and pestle) for the story and the loop; B a tiled test laboratory (a flask shelf at the
// very top, tiled side walls, a lab bench); C a snack bar (a striped awning at the top, panelled sides, a checkered floor) =================
{
  const P = LAST + 1 / 30;
  const R = mulberry32(3535);
  // A: shelves with jars
  let shelvesA = "", drawers = "";
  const JC = ["#7FB8D8", "#9FD08A", "#E8B86A", "#C99ADB", "#E89090"];
  const jar = (x, y, w, h, c) => `<path d="${rr(x, y - h, w, h, 10)}" fill="${c}" fill-opacity=".55" stroke="#0A0F22" stroke-width="5"/><path d="${rr(x + 4, y - h - 14, w - 8, 16, 5)}" fill="#3A2214" stroke="#0A0F22" stroke-width="4"/><path d="${rr(x + 8, y - h * 0.62, w - 16, h * 0.32, 4)}" fill="#F3E6C8" stroke="#0A0F22" stroke-width="3"/>`;
  for (const [x0, x1, side] of [[0, 96, 0], [984, 1080, 1]]) {
    shelvesA += `<path d="M${x0} 0 H${x1} V1480 H${x0} Z" fill="#3A2214"/>`;
    for (let y = 230; y < 1480; y += 210) {
      shelvesA += jar(side ? x0 + 14 : x0 + 8, y, 58, 84 + R() * 40, JC[Math.floor(R() * 5)]) + jar(side ? x0 + 60 : x0 - 30, y, 50, 70 + R() * 30, JC[Math.floor(R() * 5)]);
      shelvesA += `<path d="M${x0} ${y} H${x1}" stroke="#6A3C18" stroke-width="16"/><path d="M${x0} ${y + 8} H${x1}" stroke="#0A0F22" stroke-width="4" opacity=".6"/>`;
    }
    shelvesA += `<path d="M${side ? x0 : x1} 0 V1480" stroke="#6A3C18" stroke-width="12"/>`;
  }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { const x = 110 + c * 96, y = 1196 + r * 92; drawers += `<path d="${rr(x, y, 88, 84, 6)}" fill="#4A2C18" stroke="#2A170C" stroke-width="5"/><path d="${circ(x + 44, y + 42, 7)}" fill="#C9A06A"/>`; }
  const dent = Array.from({ length: 27 }, (_, i) => `M${i * 40 + 8} 64 h24 v18 h-24 Z`).join(" ");
  // B: tiles, flasks, bench
  let tiles = "", flasks = "";
  for (const [x0, x1] of [[0, 100], [980, 1080]]) for (let y = 0; y < 1480; y += 60) for (let x = x0; x < x1; x += 60) tiles += `M${x + 3} ${y + 3} H${Math.min(x1, x + 57)} V${y + 57} H${x + 3} Z `;
  let tilesLow = ""; for (let y = 1120; y < 1480; y += 60) tilesLow += `M100 ${y} H980 `; for (let x = 100; x < 980; x += 60) tilesLow += `M${x} 1120 V1480 `;
  for (const [x, c] of [[150, "#FF7A5C"], [300, "#7FD39A"], [450, "#8FB6F2"], [630, "#FFD23F"], [780, "#C79CF0"], [930, "#FF7A5C"]]) flasks += `<path d="M${x - 14} 70 H${x + 14} V120 L${x + 46} 196 H${x - 46} L${x - 14} 120 Z" fill="#CFE6F2" fill-opacity=".35" stroke="#0A0F22" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 30} 160 H${x + 30} L${x + 44} 194 H${x - 44} Z" fill="${c}" opacity=".85"/>`;
  // C: awning, checkered floor, side panels
  let awn = "", chk = "";
  for (let i = 0; i < 12; i++) awn += `<path d="M${i * 90} 0 H${i * 90 + 90} V150 Q${i * 90 + 45} 200 ${i * 90} 150 Z" fill="${i % 2 ? "#F4EFE6" : "#D8323A"}" stroke="#0A0F22" stroke-width="5"/>`;
  for (let y = 1490; y < 1920; y += 70) for (let x = ((y - 1490) / 70) % 2 ? 0 : 70; x < 1080; x += 140) chk += `M${x} ${y} h70 v70 h-70 Z `;
  const MOTE = [[90, 160], [300, 110], [520, 230], [760, 140], [960, 250], [60, 1400], [1010, 1380], [430, 1700], [250, 1820]];
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-a { background: linear-gradient(180deg, #24160F 0%, #2E1C13 40%, #3C2518 75%, #4A2E1C 100%); }
    #bg-b { background: linear-gradient(180deg, #102A34 0%, #143440 40%, #1C4450 78%, #24525A 100%); }
    #bg-c { background: linear-gradient(180deg, #2E1220 0%, #3A1626 40%, #4A1C2E 78%, #5A2434 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
    .bg-mt { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #FFE7B0; box-shadow: 0 0 12px 5px rgba(255,231,176,.4); }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <g opacity=".35">${drawers}</g>
        ${shelvesA}
        <path d="M0 0 H1080 V60 H0 Z" fill="#2A170C"/><path d="${dent}" fill="#5A341A"/><path d="M0 92 H1080" stroke="#6A3C18" stroke-width="12"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#6A3C18"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(30 + i * 262, 1540, 236, 330, 14)}" fill="none" stroke="#4A2810" stroke-width="10"/>`).join("")}
        <path d="M108 1406 H222 Q218 1470 165 1474 Q112 1470 108 1406 Z" fill="#B8B0A0" stroke="#0A0F22" stroke-width="6" stroke-linejoin="round"/><path d="${ell(165, 1406, 57, 12)}" fill="#8E8676" stroke="#0A0F22" stroke-width="5"/>
        <path d="M180 1404 L232 1340" stroke="#0A0F22" stroke-width="22" stroke-linecap="round"/><path d="M180 1404 L232 1340" stroke="#D8D0C0" stroke-width="12" stroke-linecap="round"/>
      </svg>
${MOTE.map(([x, y], i) => `      <div id="bg-mt${i}" class="bg-mt" style="left:${x}px;top:${y}px;"></div>`).join("\n")}
    </div>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V40 H0 Z" fill="#0C2028"/>${flasks}<path d="M0 200 H1080" stroke="#8D98AE" stroke-width="14"/>
        <path d="M0 0 H100 V1480 H0 Z M980 0 H1080 V1480 H980 Z" fill="#7FA8B8"/><path d="${tiles}" fill="#CFE2EA" opacity=".55"/>
        <path d="${tilesLow}" stroke="#2E5A66" stroke-width="3" opacity=".6"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#33424E"/><path d="M0 1480 H1080 V1520 H0 Z" fill="#C9D3E6"/><path d="M0 1520 H1080" stroke="#0A0F22" stroke-width="6"/>
        ${[0, 1, 2, 3].map((i) => `<path d="${rr(40 + i * 260, 1570, 220, 300, 10)}" fill="none" stroke="#25323C" stroke-width="10"/><path d="${rr(130 + i * 260, 1600, 40, 12, 6)}" fill="#8D98AE"/>`).join("")}
      </svg>
    </div>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H96 V1480 H0 Z M984 0 H1080 V1480 H984 Z" fill="#6A2A3A"/>
        ${[0, 1, 2].map((i) => `<path d="${rr(14, 1030 + i * 150, 68, 120, 10)} ${rr(998, 1030 + i * 150, 68, 120, 10)}" fill="none" stroke="#8A3A4E" stroke-width="8"/>`).join("")}
        ${awn}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#E8E0D0"/><path d="${chk}" fill="#2A2A3A"/><path d="M0 1480 H1080" stroke="#C9D3E6" stroke-width="16"/><path d="M0 1490 H1080" stroke="#0A0F22" stroke-width="5"/>
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; at the loop the pharmacy is back (frame 0)
      // A is the base layer (always there); B and C cover it in their scenes
      gsap.set(["#bg-b", "#bg-c"], { opacity: 0 });
      tl.set("#bg-b", { opacity: 1 }, ${C.c09[0]});
      tl.set("#bg-b", { opacity: 0 }, ${C.c13[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c14[0]});
      tl.set("#bg-c", { opacity: 0 }, ${C.c16[0]});
      // dust motes glow: whole cycles over the film, so the last frame leads straight back into frame 0
${MOTE.map((_, i) => { const n = [14, 18, 22, 16, 20, 12, 24, 18, 14][i]; return `      tl.fromTo("#bg-mt${i}", { opacity: 1, scale: 1 }, { opacity: 0.25, scale: 0.5, duration: ${(P / (2 * n)).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1} }, 0);`; }).join("\n")}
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
const PILL_T = f2(C.c06[0] + 0.6);    // TOMATEN-PILLEN: his left hand goes up, a tomato pill pops onto it
const PCARRY_T = f2(PILL_T + 1.1);    // he holds it at his side
const LIFT_T = f2(C.c09[0] + 1.3);    // he raises it to his open mouth, about to swallow it
const STOP_T = f2(C.c10[0] + 0.3);    // "KEINE Tomate!": he stops dead, the pill just before his mouth
const HOLD_T = f2(STOP_T + 0.55);     // he holds it away at arm's length and stares at it
const THROW_T = f2(C.c12[0] + 0.35);  // punchline: horrified, he throws it away; it falls out of the picture
const FRY_T = f2(C.c14[0] + 0.25);    // a little ketchup cup appears beside him, a fry on his left hand
const DIP_T = f2(FRY_T + 0.5);        // he dips the fry into the ketchup and grins
const FDROP_T = f2(LOOPK - 1.3);      // the fry and the cup fall out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[PILL_T, f2(THROW_T + 0.4)], [FRY_T, f2(FDROP_T + 0.35)]], R: [] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "happy"], [C.c04[0], "worried"], [C.c05[0], "look"], [C.c06[0], "surprised"], [f2(PILL_T + 0.3), "wow"],
  [C.c07[0], "impressed"], [C.c08[0], "surprised"], [C.c09[0], "curious"], [LIFT_T, "eager"], [STOP_T, "stop"], [HOLD_T, "stare"],
  [C.c11[0], "worried"], [THROW_T, "shock"], [C.c13[0], "look"], [C.c14[0], "surprised"], [f2(DIP_T + 0.35), "happy"], [C.c15[0], "curious"],
  [f2(FDROP_T + 0.1), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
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
// --- the tomato pill (PS body units) sits on his left hand: hand point H, pill bottom at H.y - 18 ---
const PS = 58;
const PB0 = [-30, 168];   // hand point: held up beside his face / at arm's length
const PCAR = [-4, 262];   // hand point while carrying it at his side
const PMOUTH = [128, 268]; // hand point at his mouth (the pill just left of the mouth)
const PSTOP = [104, 278];  // he stops, a little back from the mouth
{
  const rest = moodAt(PILL_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const tAt = (H) => ({ x: f1((H[0] - PB0[0]) * U), y: f1((H[1] - PB0[1]) * U) });
  const up = route([H0, PB0], 5), pu = poses("L", up, rest);
  const dn = route([PB0, PCAR], 4), pd = poses("L", dn, lastRot(pu));
  const li = route([PCAR, PMOUTH], 5), pl = poses("L", li, lastRot(pd));
  const sp = route([PMOUTH, PSTOP], 2), ps = poses("L", sp, lastRot(pl));
  const ho = route([PSTOP, PB0], 5), ph = poses("L", ho, lastRot(ps));
  const PTHROW = [-58, 118];
  const th = route([PB0, PTHROW], 2), pt = poses("L", th, lastRot(ph));
  const endA = moodAt(THROW_T + 0.5).aL;
  const bk = route([PTHROW, handAt("L", endA, 1)], 3), pb = poses("L", bk, lastRot(pt));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const tin = f2(PILL_T + 0.3);
  const thr = tAt(PTHROW);
  EXEMPT["k-pl"] = [[PILL_T, f2(THROW_T + 0.9)]];
  gag += `      // (${PILL_T}) his left hand goes up; a tomato pill pops onto it beside his face
      tl.set("#k-armL", { opacity: 0 }, ${PILL_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${PILL_T});
${segs("#k-afL", pu, PILL_T, 0.3)}      tl.set("#k-pl", { x: 0, y: 0, rotation: 0 }, ${tin});
      tl.fromTo("#k-pl", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${tin});
      tl.to("#k-pl", { keyframes: { rotation: [0, 14, -10, 0] }, duration: 0.6, ease: "none" }, ${f2(tin + 0.2)});
      // (${PCARRY_T}) he lowers it and carries it at his side
${segs("#k-afL", pd, PCARRY_T, 0.32)}${segs("#k-pl", dn.map(tAt), PCARRY_T, 0.32)}${loopKF("#k-pl", "{ rotation: [0, -8, 0, 8, 0] }", f2(PCARRY_T + 0.4), f2(LIFT_T - PCARRY_T - 0.5), 1.4)}
      // (${LIFT_T}) he lifts it to his open mouth, about to swallow it
${segs("#k-afL", pl, LIFT_T, 0.45)}${segs("#k-pl", li.map(tAt), LIFT_T, 0.45)}      // (${STOP_T}) "KEINE Tomate!": he stops dead, a small jerk back, a sweat drop
${segs("#k-afL", ps, STOP_T, 0.1)}${segs("#k-pl", sp.map(tAt), STOP_T, 0.1)}      tl.to("#k-sq", { keyframes: { x: [0, -4, 4, -3, 3, 0] }, duration: 0.35, ease: "none" }, ${STOP_T});
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(STOP_T + 0.05)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(STOP_T + 0.9)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(STOP_T + 1.55)});
      // (${HOLD_T}) he holds it away at arm's length and stares at it
${segs("#k-afL", ph, HOLD_T, 0.35)}${segs("#k-pl", ho.map(tAt), HOLD_T, 0.35)}${loopKF("#k-pl", "{ rotation: [0, -6, 0, 6, 0] }", f2(HOLD_T + 0.4), f2(THROW_T - HOLD_T - 0.5), 0.8)}
      // (${THROW_T}) punchline: he throws it away in horror; it flies up a little, then falls out of the picture
${segs("#k-afL", pt, THROW_T, 0.1)}${segs("#k-pl", th.map(tAt), THROW_T, 0.1)}      tl.fromTo("#k-pl", { x: ${thr.x}, y: ${thr.y}, rotation: 0 }, { x: ${f1(thr.x - 90)}, y: ${f1(thr.y - 50)}, rotation: 160, duration: 0.15, ease: "power2.out", immediateRender: false }, ${f2(THROW_T + 0.1)});
      tl.fromTo("#k-pl", { x: ${f1(thr.x - 90)}, y: ${f1(thr.y - 50)}, rotation: 160 }, { x: ${f1(thr.x - 170)}, y: ${f1(thr.y + 620)}, rotation: 520, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(THROW_T + 0.25)});
      tl.to("#k-pl", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(THROW_T + 0.76)});
${segs("#k-afL", pb, f2(THROW_T + 0.12), 0.24)}      tl.set("#k-afL", { opacity: 0 }, ${f2(THROW_T + 0.37)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(THROW_T + 0.37)});
`;
}
// --- the fry (FW x FL units) hangs from his left hand (its top at the hand); the ketchup cup stands at his left ---
const FW = 22, FL = 92;
const HF0 = [-41, 146];    // hand point: the fry above the cup
const HFDIP = [-41, 194];  // hand point: the fry tip in the cup
const KC = { x: -96, y: 258, w: 112, h: 69 };
{
  const rest = moodAt(FRY_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const fAt = (H) => ({ x: f1((H[0] - HF0[0]) * U), y: f1((H[1] - HF0[1]) * U) });
  const up = route([H0, HF0], 4), pu = poses("L", up, rest);
  const dn = route([HF0, HFDIP], 2), pd = poses("L", dn, lastRot(pu));
  const uq = route([HFDIP, HF0], 2), pq = poses("L", uq, lastRot(pd));
  const endA = moodAt(FDROP_T + 0.4).aL;
  const bk = route([HF0, handAt("L", endA, 1)], 3), pb = poses("L", bk, lastRot(pq));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const fin = f2(FRY_T + 0.28);
  EXEMPT["k-fr"] = [[FRY_T, f2(FDROP_T + 0.9)]]; EXEMPT["k-kc"] = [[FRY_T, f2(FDROP_T + 0.9)]];
  gag += `      // (${FRY_T}) a little ketchup cup pops up beside him; his left hand goes up, a fry appears in it
      tl.fromTo("#k-kc", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, ${FRY_T});
      tl.set("#k-armL", { opacity: 0 }, ${FRY_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${FRY_T});
${segs("#k-afL", pu, FRY_T, 0.28)}      tl.set("#k-fr", { x: 0, y: 0, rotation: 0 }, ${fin});
      tl.fromTo("#k-fr", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2)", immediateRender: false }, ${fin});
      // (${DIP_T}) he dips it into the ketchup (the tip turns red), lifts it again and grins
${segs("#k-afL", pd, DIP_T, 0.18)}${segs("#k-fr", dn.map(fAt), DIP_T, 0.18)}      tl.set("#k-frt", { opacity: 1 }, ${f2(DIP_T + 0.2)});
      tl.to("#k-kc", { keyframes: { scaleY: [1, 0.9, 1] }, duration: 0.2, ease: "none" }, ${f2(DIP_T + 0.16)});
${segs("#k-afL", pq, f2(DIP_T + 0.3), 0.2)}${segs("#k-fr", uq.map(fAt), f2(DIP_T + 0.3), 0.2)}${loopKF("#k-fr", "{ rotation: [0, -10, 0, 10, 0] }", f2(DIP_T + 0.6), f2(FDROP_T - DIP_T - 0.7), 0.9)}
      // (${FDROP_T}) the fry slips out of his hand and the cup tips over the edge: both fall out of the picture
      tl.fromTo("#k-fr", { y: 0, rotation: 0 }, { y: 560, rotation: -120, duration: 0.6, ease: "power2.in", immediateRender: false }, ${FDROP_T});
      tl.to("#k-fr", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(FDROP_T + 0.56)});
      tl.fromTo("#k-kc", { y: 0, rotation: 0 }, { y: 420, rotation: -40, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(FDROP_T + 0.12)});
      tl.to("#k-kc", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(FDROP_T + 0.63)});
${segs("#k-afL", pb, f2(FDROP_T + 0.05), 0.2)}      tl.set("#k-afL", { opacity: 0 }, ${f2(FDROP_T + 0.26)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(FDROP_T + 0.26)});
`;
}
export const KLOTZ_INFO = { PILL_T, PCARRY_T, LIFT_T, STOP_T, HOLD_T, THROW_T, FRY_T, DIP_T, FDROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-pl", "#k-fr", "#k-kc"`;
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
// his props: the tomato pill, the fry (its tip <k-frt> turns red after the dip), the little ketchup cup
const plDiv = `      <div id="k-pl" class="k-prop" style="left:${f1((PB0[0] - PS / 2) * U)}px;top:${f1((PB0[1] - 18 - PS) * U)}px;width:${f1(PS * U)}px;height:${f1(PS * U)}px;">${PILL()}</div>`;
const FRYSVG = SV(FW, FL, `<path d="${rr(1, 1, FW - 2, FL - 2, 4)}" fill="${FRY}" stroke="${K}" stroke-width="4"/><path d="M6 8 V50" stroke="#FFE69A" stroke-width="3" stroke-linecap="round"/><g id="k-frt" opacity="0"><path d="M1 ${FL - 26} H${FW - 1} V${FL - 5} Q${FW - 1} ${FL - 1} ${FW - 5} ${FL - 1} H5 Q1 ${FL - 1} 1 ${FL - 5} Z" fill="${KET}" stroke="${K}" stroke-width="4"/></g>`);
const frDiv = `      <div id="k-fr" class="k-prop" style="left:${f1((HF0[0] - FW / 2) * U)}px;top:${f1((HF0[1] + 2) * U)}px;width:${f1(FW * U)}px;height:${f1(FL * U)}px;transform-origin:50% 0%;">${FRYSVG}</div>`;
const KCSVG = SV(94, 58, `<path d="M4 14 H90 Q86 56 47 56 Q8 56 4 14 Z" fill="#F4F6FB" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${ell(47, 14, 43, 10)}" fill="${KET}" stroke="${K}" stroke-width="5"/><path d="M18 30 Q26 46 44 50" fill="none" stroke="#C9D3E6" stroke-width="5" stroke-linecap="round"/>`);
const kcDiv = `      <div id="k-kc" class="k-prop" style="left:${f1(KC.x * U)}px;top:${f1(KC.y * U)}px;width:${f1(KC.w * U)}px;height:${f1(KC.h * U)}px;transform-origin:50% 100%;">${KCSVG}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The pill, the fry and the cup are inside his squash layer (they move with him);
       the front arm copies (#k-arms) are drawn over them, so the hand that holds the pill or the fry stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
${plDiv}
${frDiv}
${kcDiv}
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
const PUNCH_T = c("c12");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.5, "hmm", 0.1], [1.2, "cork", 0.12], [1.6, "twinkle", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.55, "ping", 0.2], [c("c02") + 0.65, "sparkle", 0.1],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "boing", 0.14], [c("c03") + 0.25, "pop1", 0.12], [c("c03") + 0.4, "pop2", 0.12], [c("c03") + 0.55, "pop1", 0.12], [c("c03") + 0.7, "twinkle", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "slide", 0.12], [c("c04") + 0.1, "rumble", 0.08], [c("c04") + 0.95, "ding", 0.12], [c("c04") + 1.0, "sparkle", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.16], [c("c05"), "pop1", 0.14], [c("c05") + 0.2, "gears", 0.16], [c("c05") + 1.4, "gears", 0.12],
  [c("c06") - 0.05, "whoosh1", 0.2], [c("c06"), "pop2", 0.16], [c("c06") + 0.25, "tin", 0.2], [c("c06") + 0.35, "pills", 0.2], [PILL_T + 0.3, "pop1", 0.14], [PILL_T + 0.35, "twinkle", 0.08],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "paper", 0.18], ...[1, 2, 3, 4].map((i) => [c("c07") + 0.47 + i * 0.32, "coin", 0.12]), [c("c07") + 1.9, "sparkle", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop1", 0.14], ...[2, 3, 4, 5, 6].map((i) => [c("c08") + 0.1 + i * 0.13, i % 2 ? "pop2" : "pop1", 0.1]), [c("c08") + 1.0, "boing", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "lid", 0.12], [c("c09") + 0.2, "blubb", 0.12], [c("c09") + 0.4, "slide", 0.1], [c("c09") + 1.0, "slide", 0.1], [c("c09") + 1.0, "blubb", 0.1], [LIFT_T, "rise", 0.1],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10") + 0.1, "snip", 0.16], [STOP_T, "impact", 0.12], [c("c10") + 0.45, "block", 0.18], [c("c10") + 0.6, "block", 0.18], [c("c10") + 0.8, "buzz", 0.08],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.14], [c("c11") + 0.8, "whoosh1", 0.14], [c("c11") + 0.9, "whoosh2", 0.12], [c("c11") + 1.05, "fall", 0.08], [c("c11") + 1.3, "rattle", 0.08],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.02, "impact", 0.22], [PUNCH_T + 0.05, "tada", 0.18], [PUNCH_T + 0.25, "zap", 0.12], [PUNCH_T + 0.3, "rattle", 0.1], [THROW_T, "whoosh2", 0.16], [THROW_T + 0.4, "fall", 0.1],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13"), "paper", 0.16], [c("c13") + 0.35, "scribble", 0.18], [c("c13") + 0.75, "scribble", 0.16], [c("c13") + 0.9, "sigh", 0.14], [c("c13") + 1.3, "shrink", 0.08],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14"), "pop1", 0.14], [c("c14") + 0.5, "dollop", 0.22], [c("c14") + 0.8, "twinkle", 0.08], [FRY_T, "pop2", 0.12], [DIP_T + 0.15, "dollop", 0.12], [DIP_T + 0.45, "sparkle", 0.08],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.25, "blip", 0.1], [c("c15") + 0.45, "hop", 0.1], [c("c15") + 0.95, "hop", 0.1], [c("c15") + 1.45, "hop", 0.1], [c("c15") + 1.95, "hop", 0.08],
  [FDROP_T, "fall", 0.08], [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
