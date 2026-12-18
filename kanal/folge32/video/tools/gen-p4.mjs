// ================= background: a cork pinboard. The upper part (behind the caption block, y 0-1000) is dark navy with only a very faint
// cork grain; the board with its wooden frame starts at y 1040. Push pins and two small notes only at the very top (y < 220) =================
{
  const P = LAST + 1 / 30;
  const RK = mulberry32(3232); let grain = "", grainTop = "";
  for (let i = 0; i < 900; i++) { const x = f1(RK() * 1080), y = f1(1060 + RK() * 860), r = f1(2 + RK() * 5);
    grain += `M${f1(x - r)} ${y} A${r} ${f1(r * 0.7)} 0 1 0 ${f1(x + r)} ${y} A${r} ${f1(r * 0.7)} 0 1 0 ${f1(x - r)} ${y} Z `; }
  for (let i = 0; i < 260; i++) { const x = f1(RK() * 1080), y = f1(RK() * 1000), r = f1(2 + RK() * 4);
    grainTop += `M${f1(x - r)} ${y} A${r} ${r} 0 1 0 ${f1(x + r)} ${y} A${r} ${r} 0 1 0 ${f1(x - r)} ${y} Z `; }
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-wall { position: absolute; inset: 0; background: linear-gradient(180deg, #0E1530 0%, #121A38 55%, #1A1E3A 100%); }
    #bg-dec { position: absolute; left: 0; top: 0; }
    .bg-n { position: absolute; transform-origin: 50% 8%; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-wall"></div>
    <svg id="bg-dec" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="${grainTop}" fill="#6B4E36" opacity=".10"/>
      <path d="M0 1040 H1080 V1920 H0 Z" fill="${CORKD}"/>
      <path d="${grain}" fill="${CORK}" opacity=".55"/>
      <path d="M0 1040 H1080 V1920 H0 Z" fill="#0E1530" opacity=".28"/>
      <path d="M0 1028 H1080 V1062 H0 Z" fill="${WOOD}" stroke="${K}" stroke-width="6"/><path d="M0 1038 H1080" stroke="${WOODL}" stroke-width="5" opacity=".7"/>
      <path d="M0 0 H1080 V40 H0 Z" fill="${WOODD}" opacity=".9"/>
    </svg>
    <div id="bg-n0" class="bg-n" style="left:120px;top:70px;width:120px;height:120px;opacity:.75">${NOTESQ(NOTE, NOTED, LINES)}</div>
    <div id="bg-n1" class="bg-n" style="left:850px;top:60px;width:110px;height:110px;opacity:.75">${NOTESQ(PINK, PINKD, LINES)}</div>
    <div id="bg-p0" style="position:absolute;left:160px;top:56px;width:40px;height:48px;">${PIN(RED)}</div>
    <div id="bg-p1" style="position:absolute;left:885px;top:46px;width:40px;height:48px;">${PIN("#3FA0FF")}</div>
    <div id="bg-p2" style="position:absolute;left:40px;top:1080px;width:40px;height:48px;">${PIN(GREEN)}</div>
    <div id="bg-p3" style="position:absolute;left:1000px;top:1090px;width:40px;height:48px;">${PIN(YEL)}</div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the two small notes at the top sway; whole cycles over the film, so the last frame leads straight back into frame 0
      tl.fromTo("#bg-n0", { rotation: -3 }, { rotation: 3, duration: ${(P / 24).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 23 }, 0);
      tl.fromTo("#bg-n1", { rotation: 4 }, { rotation: -2, duration: ${(P / 30).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 29 }, 0);
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= Klotz (rig from Folge 1-29 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  hungry:     { eye: 1.08, ps: 1.0, px: -14, py: 6, bL: -14, bR: -14, tL: -2, tR: -2, mx: 0.8, my: 0.9, g: 0, aR: -40, aL: 40 },
  // proud, covered in notes
  proud:      { eye: 1.04, ps: 1, px: 0, py: -6, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -35, aL: 35 },
  // a note on his forehead: eyes wide, pupils look up at it, small mouth, arms down
  stuck:      { eye: 1.14, ps: 0.7, px: 0, py: -16, bL: -10, bR: -10, tL: 6, tR: 6, mx: 0.4, my: 0.5, g: 0, aR: -20, aL: 20 },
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
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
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
// ---------- Klotz gag (Folge 32): he sticks yellow notes on himself with his hands, one after another ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const NS = 64;       // note size in body units
const PIV = { R: [252, 190], L: [48, 190] };
// note centres on his body (avoiding his eyes and mouth), the arm that sticks it, its rotation, the time
const KN = [
  { c: [232, 268], s: "R", r: 8, t: f2(C.c02[0] + 0.6) },
  { c: [68, 268], s: "L", r: -8, t: f2(C.c03[0] + 0.6) },
  { c: [222, 54], s: "R", r: 10, t: f2(C.c04[0] + 0.6) },
  { c: [78, 54], s: "L", r: -10, t: f2(C.c05[0] + 0.6) },
  { c: [150, 292], s: "R", r: 3, t: f2(C.c06[0] + 0.55) },
  { c: [78, 222], s: "L", r: -6, t: f2(C.c06[0] + 1.35) },
  { c: [222, 222], s: "R", r: 6, t: f2(C.c07[0] + 0.6) },
  { c: [30, 128], s: "L", r: -12, t: f2(C.c07[0] + 1.5) },
  { c: [270, 128], s: "R", r: 12, t: f2(C.c08[0] + 0.6) },
];
const FALL_T = f2(C.c10[0] + 0.45);   // the tests go "mau": all notes fall off and out of the picture
const FORE_T = f2(C.c14[0] + 0.5);    // the punchline: one yellow sheet flutters down onto his forehead
const FN = { c: [150, 56], r: -6 };
const PEEL_T = f2(C.c15[0] + 0.8);    // he reaches up with his right hand, peels it off and lets it fall
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "worried"], [C.c04[0], "curious"], [C.c05[0], "look"], [C.c06[0], "worried"], [C.c07[0], "happy"],
  [C.c08[0], "shock"], [C.c09[0], "proud"], [C.c10[0], "worried"], [FALL_T, "shock"], [f2(FALL_T + 0.6), "worried"],
  [C.c11[0], "impressed"], [C.c12[0], "wow"], [C.c13[0], "happy"], [C.c14[0], "surprised"], [FORE_T, "shock"], [f2(FORE_T + 0.45), "stuck"],
  [C.c15[0], "happy"], [f2(PEEL_T + 1.0), "happy"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const unwrap = (a, ref) => { while (a - ref > 180) a -= 360; while (a - ref < -180) a += 360; return a; };
const EXEMPT = {};
// a path as consecutive fromTo segments (no keyframe tweens on the notes: their lazily recorded start values broke cold seeks)
const segs = (sel, P, t0, d) => { const n = P.length - 1, sd = f2(d / n); let o = "";
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${JSON.stringify(P[k]).replace(/"(\w+)":/g, "$1: ")}, { ...${JSON.stringify(P[k + 1]).replace(/"(\w+)":/g, "$1: ")}, duration: ${sd}, ease: "none", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
let gag = "";
// the hands move on straight lines between waypoints (body units); the front arm copy follows with rotation (unwrapped step by step)
// and stretch (scaleY = distance / 80), so the hand never swings wide out of the picture
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const route = (W, n) => { const out = [W[0]]; for (let i = 1; i < W.length; i++) for (let k = 1; k <= n; k++) out.push(lerp(W[i - 1], W[i], k / n)); return out; };
const poseOf = (side, H, prev) => { const [px, py] = PIV[side], dx = H[0] - px, dy = H[1] - py; let a = (Math.atan2(-dx, dy) * 180) / Math.PI; if (prev != null) a = unwrap(a, prev);
  return { rotation: f1(a), scaleY: f2(Math.max(0.55, Math.hypot(dx, dy) / 80)) }; };
const poses = (side, Hs, a0) => { let prev = a0; return Hs.map((H) => { const q = poseOf(side, H, prev); prev = q.rotation; return q; }); };
KN.forEach((n, i) => {
  const [px, py] = PIV[n.s], dx = n.c[0] - px, dy = n.c[1] - py, L = Math.hypot(dx, dy);
  const off = Math.max(0, Math.min(22, L - 56)), u = [dx / L, dy / L];
  const rest = n.s === "R" ? moodAt(n.t).aR : moodAt(n.t).aL;
  const H0 = handAt(n.s, rest, 1), H1 = [n.c[0] - u[0] * off, n.c[1] - u[1] * off];
  const arm = `#k-af${n.s}`, body = n.s === "R" ? "#k-armR" : "#k-armL", id = `#k-n${i}`;
  const go = route([H0, H1], 5), back = route([H1, H0], 3);
  const pg = poses(n.s, go, rest), pb = poses(n.s, back, pg[pg.length - 1].rotation);
  pb[pb.length - 1] = { rotation: f1(unwrap(rest, pb[pb.length - 2].rotation)), scaleY: 1 };
  // the note sits in the hand at first (centred on it, a bit smaller) and ends at its place on his body
  const notes = go.map((H, k) => { const c = [H[0] + u[0] * off * k / 5, H[1] + u[1] * off * k / 5]; return { x: f1((c[0] - n.c[0]) * U), y: f1((c[1] - n.c[1]) * U), rotation: f1((n.r * k) / 5), scale: f2(0.8 + 0.2 * k / 5) }; });
  const t0 = n.t;
  EXEMPT[`k-n${i}`] = [[t0, f2(FALL_T + 1.0)]];
  gag += `      // note ${i} (${n.s} arm) @ ${t0}: it pops into his hand, the hand carries it to its place (${n.c}), pats it on, the arm goes back
      tl.set("${body}", { opacity: 0 }, ${t0}); tl.set("${arm}", { opacity: 1, rotation: ${pg[0].rotation}, scaleY: 1 }, ${t0});
      tl.set("${id}", { x: ${notes[0].x}, y: ${notes[0].y}, rotation: 0 }, ${t0});
      tl.fromTo("${id}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 0.8, duration: 0.15, ease: "power3.out", immediateRender: false }, ${t0});
${segs(arm, pg, f2(t0 + 0.18), 0.3)}${segs(id, notes, f2(t0 + 0.18), 0.3)}      tl.fromTo("${id}", { scale: 1 }, { scale: 1.14, duration: 0.07, ease: "none", immediateRender: false }, ${f2(t0 + 0.48)});
      tl.fromTo("${id}", { scale: 1.14 }, { scale: 1, duration: 0.07, ease: "none", immediateRender: false }, ${f2(t0 + 0.55)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.96, 1.02, 1] }, duration: 0.22, ease: "none" }, ${f2(t0 + 0.48)});
${segs(arm, pb, f2(t0 + 0.56), 0.24)}      tl.set("${arm}", { opacity: 0 }, ${f2(t0 + 0.82)}); tl.set("${body}", { opacity: 1 }, ${f2(t0 + 0.82)});
`;
});
gag += `      // (${FALL_T}) the tests go "mau": he shivers, all notes fall off and out of the picture
      tl.to("#k-sq", { keyframes: { x: [0, -8, 8, -6, 6, 0] }, duration: 0.3, ease: "none" }, ${f2(FALL_T - 0.3)});
${KN.map((n, i) => `      tl.to("#k-n${i}", { y: ${560 + (i % 3) * 30}, x: ${f1((150 - n.c[0]) * 0.25)}, rotation: ${n.r + (i % 2 ? 160 : -160)}, duration: ${f2(0.6 + (i % 4) * 0.06)}, ease: "power2.in" }, ${f2(FALL_T + (i % 5) * 0.05)});
      tl.set("#k-n${i}", { opacity: 0 }, ${f2(FALL_T + 0.95)});`).join("\n")}
`;
// the forehead sheet: flutters down from above his head and sticks; later his right hand peels it off
{
  const N = FN.c, id = "#k-nf";
  const rest = moodAt(PEEL_T).aR;
  const R0 = handAt("R", rest, 1), WP = [296, 122], G = [N[0] + NS / 2, N[1] + NS / 2], Q = [286, 30];
  // up along his right side, over to the sheet's lower right corner; pull it up and away; back down the same way
  const up = route([R0, WP, G], 3), pull = route([G, Q], 4), down = route([Q, WP, R0], 3);
  const pu = poses("R", up, rest), pp2 = poses("R", pull, pu[pu.length - 1].rotation), pd = poses("R", down, pp2[pp2.length - 1].rotation);
  pd[pd.length - 1] = { rotation: f1(unwrap(rest, pd[pd.length - 2].rotation)), scaleY: 1 };
  const nt = pull.map((H, k) => ({ x: f1((H[0] - NS / 2 - N[0]) * U), y: f1((H[1] - NS / 2 - N[1]) * U), rotation: [FN.r, 6, 14, 20, 24][k], scaleY: [1, 0.85, 0.9, 1, 1][k] }));
  const end = nt[nt.length - 1];
  EXEMPT["k-nf"] = [[f2(FORE_T - 0.6), LOOPK]];
  gag += `      // (${FORE_T}) the punchline: a yellow sheet flutters down onto his forehead and sticks there
      tl.set("${id}", { opacity: 1 }, ${f2(FORE_T - 0.5)});
${segs(id, [{ x: 60, y: -280, rotation: 30 }, { x: -30, y: -190, rotation: -20 }, { x: 30, y: -90, rotation: 15 }, { x: 0, y: 0, rotation: FN.r }], f2(FORE_T - 0.5), 0.5)}      tl.fromTo("${id}", { scale: 1 }, { scale: 1.15, duration: 0.07, ease: "none", immediateRender: false }, ${FORE_T});
      tl.fromTo("${id}", { scale: 1.15 }, { scale: 1, duration: 0.07, ease: "none", immediateRender: false }, ${f2(FORE_T + 0.07)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.03, 1], y: [0, 6, 0, 0] }, duration: 0.3, ease: "none" }, ${FORE_T});
      // (${PEEL_T}) his right hand goes up his right side to the sheet's corner, peels it off up and away, lets go; it falls out of the picture
      tl.set("#k-armR", { opacity: 0 }, ${PEEL_T}); tl.set("#k-afR", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${PEEL_T});
${segs("#k-afR", pu, PEEL_T, 0.33)}${segs("#k-afR", pp2, f2(PEEL_T + 0.35), 0.25)}${segs(id, nt, f2(PEEL_T + 0.35), 0.25)}      tl.to("${id}", { y: ${f1(end.y + 640)}, x: ${f1(end.x + 10)}, rotation: -120, duration: 0.7, ease: "power2.in" }, ${f2(PEEL_T + 0.62)});
      tl.set("${id}", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleY: 1 }, ${f2(PEEL_T + 1.34)});
${segs("#k-afR", pd, f2(PEEL_T + 0.65), 0.36)}      tl.set("#k-afR", { opacity: 0 }, ${f2(PEEL_T + 1.02)}); tl.set("#k-armR", { opacity: 1 }, ${f2(PEEL_T + 1.02)});
`;
}
export const KLOTZ_INFO = { FALL_T, FORE_T, PEEL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };

const p0 = M.shock;
const NOTEIDS = [...KN.map((_, i) => `"#k-n${i}"`), `"#k-nf"`].join(", ");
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
      gsap.set([${NOTEIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleY: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 70)}, ease: "sine.inOut", yoyo: true, repeat: 69 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== FORE_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no notes, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${NOTEIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleY: 1 }, ${LOOPK});
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the notes) for the moments his hands carry a note
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
const noteDiv = (id, c, col = NOTE, cd = NOTED) => `      <div id="${id}" class="k-prop" style="left:${f1((c[0] - NS / 2) * U)}px;top:${f1((c[1] - NS / 2) * U)}px;width:${f1(NS * U)}px;height:${f1(NS * U)}px;">${NOTESQ(col, cd, "")}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The notes are inside his squash layer (they move with him); the front arm
       copies (#k-arms) are drawn over them, so the hand that carries a note stays visible. */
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
${KN.map((n, i) => noteDiv(`k-n${i}`, n.c)).join("\n")}
${noteDiv("k-nf", FN.c)}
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
  [0.0, "pin", 0.2], [0.3, "boing", 0.12], [0.45, "wahwah", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "clink", 0.14], [c("c02") + 0.1, "blubb", 0.16], [c("c02") + 0.5, "hop", 0.1],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.16], [c("c03") + 0.3, "slide", 0.18], [c("c03") + 1.2, "slide", 0.12],
  [c("c04"), "pop2", 0.16], [c("c04") + 0.35, "peel", 0.24], [c("c04") + 0.8, "pat", 0.2], [c("c04") + 1.25, "peel", 0.22], [c("c04") + 1.7, "pat", 0.18],
  [c("c05") - 0.05, "whoosh1", 0.18], [c("c05") + 0.25, "plopp", 0.12], [c("c05") + 0.38, "plopp", 0.1], [c("c05") + 0.51, "plopp", 0.12], [c("c05") + 0.64, "plopp", 0.1], [c("c05") + 0.8, "hmm", 0.14],
  [c("c06"), "pop1", 0.16], [c("c06") + 0.3, "shuffle", 0.2], [c("c06") + 1.45, "ding", 0.1],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07") + 0.2, "choir", 0.22],
  [c("c08"), "pop2", 0.16], [c("c08") + 0.35, "fall", 0.08], [c("c08") + 0.63, "flick", 0.14], [c("c08") + 0.91, "flick", 0.12], [c("c08") + 1.19, "flick", 0.12],
  [c("c09") - 0.05, "whoosh1", 0.18], [c("c09") + 0.45, "pat", 0.18], [c("c09") + 0.67, "pat", 0.16], [c("c09") + 0.89, "pat", 0.16], [c("c09") + 1.0, "tada", 0.16],
  [c("c10"), "pop1", 0.16], [c("c10") + 0.2, "wahwah", 0.18], [FALL_T, "rustle", 0.22], [FALL_T + 0.1, "fall", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.14], [c("c11") + 0.3, "flutter", 0.14], [c("c11") + 1.2, "flutter", 0.12],
  [c("c12"), "pop1", 0.16], [c("c12") + 0.25, "rise", 0.12], [c("c12") + 1.3, "ding", 0.14], [c("c12") + 1.35, "sparkle", 0.1],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13"), "box", 0.14], ...Array.from({ length: 10 }, (_, i) => [c("c13") + 0.25 + i * 0.12, "pop2", 0.07]), [c("c13") + 1.5, "sparkle", 0.1],
  [PUNCH_T - 0.05, "whoosh2", 0.2], [PUNCH_T + 0.3, "thump", 0.28], [PUNCH_T + 0.3, "paper", 0.26], [PUNCH_T + 0.35, "flutter", 0.16], [FORE_T, "pat", 0.26],
  [c("c15"), "pop2", 0.2], [c("c15") + 0.3, "blip", 0.08], [c("c15") + 0.42, "blip", 0.08], [c("c15") + 0.54, "blip", 0.08],
  [PEEL_T + 0.35, "peel", 0.26], [PEEL_T + 0.65, "fall", 0.08], [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pin", 0.18], [LOOPK + 0.3, "boing", 0.1],
  ...KN.map((n) => [n.t, "pop1", 0.07]), ...KN.map((n) => [n.t + 0.48, "pat", 0.14]),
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
