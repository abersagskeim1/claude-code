// ================= backgrounds (four looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// A an 18th-century gentlemen's club (a deep red wall, a crystal chandelier with candles at the very top, wainscot panels from y 1060, a
// parquet floor at the bottom); B a study (a dark blue-green wall, a book shelf at the very top, wainscot, a floor); C the channel's night
// blue with a soft glow and a few stars at the very top (hook, myth check, loop); D a green felt card table seen from above (a faint
// stitched border >= 40 px away from every caption line, a wooden edge at the bottom) =================
{
  const R = mulberry32(3838);
  const panels = (col, fill) => [0, 1, 2, 3].map((i) => `<path d="${rr(36 + i * 256, 1100, 240, 340, 12)}" fill="none" stroke="${col}" stroke-width="10"/><path d="${rr(56 + i * 256, 1120, 200, 300, 8)}" fill="${fill}" opacity=".5"/>`).join("");
  const stars = Array.from({ length: 14 }, () => { const x = 40 + R() * 1000, y = 30 + R() * 200, r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.4).toFixed(2)}"/>`; }).join("");
  const chand = `<path d="M540 0 V60" stroke="#9C7420" stroke-width="6"/>
        <path d="M400 120 Q540 190 680 120" fill="none" stroke="#0A0F22" stroke-width="16" stroke-linecap="round"/><path d="M400 120 Q540 190 680 120" fill="none" stroke="#E2B44A" stroke-width="8" stroke-linecap="round"/>
        <path d="M470 110 Q540 150 610 110" fill="none" stroke="#E2B44A" stroke-width="6"/><path d="${ell(540, 80, 26, 22)}" fill="#E2B44A" stroke="#0A0F22" stroke-width="5"/>
        ${[400, 470, 540, 610, 680].map((x, i) => `<path d="${rr(x - 8, (i % 2 ? 92 : 98) - 6, 16, 26, 4)}" fill="#FFF4DC" stroke="#0A0F22" stroke-width="3"/><path d="${ell(x, (i % 2 ? 92 : 98) - 16, 6, 10)}" fill="#FFB23F"/><path d="${circ(x, (i % 2 ? 92 : 98) - 12, 22)}" fill="#FFE98A" opacity=".18"/>`).join("")}
        ${[430, 500, 580, 650].map((x) => `<path d="M${x} 150 L${x - 7} 166 L${x} 182 L${x + 7} 166 Z" fill="#CFE8FF" stroke="#0A0F22" stroke-width="3"/>`).join("")}`;
  const books = Array.from({ length: 40 }, (_, i) => { const w = 18 + R() * 10, h = 90 + R() * 40; return [w, h]; });
  let bx = 20; const shelf = books.map(([w, h], i) => { const x = bx; bx += w + 3; if (x > 1050) return ""; return `<path d="${rr(x, 150 - h, w, h, 3)}" fill="${["#7A3A22", "#2F5CB8", "#2E8A5A", "#B04A6A", "#C98A2E", "#5A4A8A"][i % 6]}" stroke="#0A0F22" stroke-width="3"/><path d="M${x + 3} ${150 - h + 16} H${x + w - 3}" stroke="#E2B44A" stroke-width="3"/>`; }).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-c { background: radial-gradient(ellipse 70% 50% at 50% 55%, #22306A 0%, #141D42 60%, #0E1530 100%); }
    #bg-a { background: linear-gradient(180deg, #3A1018 0%, #48151F 45%, #521A24 100%); }
    #bg-b { background: linear-gradient(180deg, #14262C 0%, #1A3036 45%, #20383C 100%); }
    #bg-d { background: radial-gradient(ellipse 80% 60% at 50% 55%, #2E7A52 0%, #1F5E3E 60%, #164630 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${stars}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#141D42"/><path d="M0 1480 H1080" stroke="#2E3C7A" stroke-width="12"/>
      </svg>
    </div>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${chand}
        <path d="M0 1060 H1080" stroke="#2A0A10" stroke-width="12"/>${panels("#2A0A10", "#2A0A10")}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#6A3C18"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${i * 180 - 60} 1500 L${i * 180 + 60} 1920" stroke="#4A2810" stroke-width="6" opacity=".7"/>`).join("")}
      </svg>
    </div>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V170 H0 Z" fill="#0E1C20"/>${shelf}<path d="M0 150 H1080 V170 H0 Z" fill="#6A3C18" stroke="#0A0F22" stroke-width="5"/>
        <path d="M0 1060 H1080" stroke="#0E1C20" stroke-width="12"/>${panels("#0E1C20", "#0E1C20")}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#5A3418"/><path d="M0 1480 H1080" stroke="#9A5E2E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
      </svg>
    </div>
    <div id="bg-d" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="${rr(22, 22, 1036, 1440, 30)}" fill="none" stroke="#3E9A6A" stroke-width="4" stroke-dasharray="18 14" opacity=".55"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#7A4A22"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0 ${1560 + i * 64} Q540 ${1540 + i * 64} 1080 ${1566 + i * 64}" fill="none" stroke="#5E3818" stroke-width="5" opacity=".6"/>`).join("")}
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; C (night blue) is the base layer, A, B and D cover it in their scenes; frame 0 and the loop show C
      gsap.set(["#bg-a", "#bg-b", "#bg-d"], { opacity: 0 });
      tl.set("#bg-a", { opacity: 1 }, ${C.c02[0]}); tl.set("#bg-a", { opacity: 0 }, ${C.c05[0]});
      tl.set("#bg-d", { opacity: 1 }, ${C.c05[0]}); tl.set("#bg-d", { opacity: 0 }, ${C.c07[0]});
      tl.set("#bg-a", { opacity: 1 }, ${C.c07[0]}); tl.set("#bg-a", { opacity: 0 }, ${C.c08[0]});
      tl.set("#bg-b", { opacity: 1 }, ${C.c09[0]}); tl.set("#bg-b", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-b", { opacity: 1 }, ${C.c11[0]}); tl.set("#bg-b", { opacity: 0 }, ${C.c14[0]});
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
// ---------- Klotz gag (Folge 38) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const STACK_T = f2(C.c06[0] + 0.35);  // "Fleisch zwischen BROT": his left hand goes up, a slice of bread appears in it, layers pile up
const GROW_T = f2(C.c07[0] + 0.35);   // "Andere bestellen": layers keep raining onto it - an absurdly tall sandwich
const GLASS_T = f2(C.c13[0] + 0.3);   // "ARBEIT!": his right hand puts small round glasses on, then holds a stack of papers
const FALL_T = f2(C.c15[0] + 1.4);    // before the loop: sandwich, papers and glasses fall out of the picture (behind him / down)
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[STACK_T, f2(FALL_T + 0.7)]], R: [[GLASS_T, f2(FALL_T + 0.7)]] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "worried"], [C.c05[0], "surprised"], [C.c06[0], "happy"],
  [C.c07[0], "wow"], [f2(GROW_T + 1.2), "happy"], [C.c08[0], "worried"], [C.c09[0], "impressed"], [C.c10[0], "surprised"],
  [C.c11[0], "curious"], [C.c12[0], "look"], [C.c13[0], "shock"], [GLASS_T, "nerd"], [C.c14[0], "happy"],
  [C.c15[0], "curious"], [FALL_T, "shock"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const unwrap = (a, ref) => { while (a - ref > 180) a -= 360; while (a - ref < -180) a += 360; return a; };
const EXEMPT = {};
const jso = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
const segs = (sel, P, t0, d) => { const n = P.length - 1, sd = f2(d / n); let o = "";
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${jso(P[k])}, { ...${jso(P[k + 1])}, duration: ${sd}, ease: "none", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const route = (W, n) => { const out = [W[0]]; for (let i = 1; i < W.length; i++) for (let k = 1; k <= n; k++) out.push(lerp(W[i - 1], W[i], k / n)); return out; };
const poseOf = (side, H, prev) => { const [px, py] = PIV[side], dx = H[0] - px, dy = H[1] - py; let a = (Math.atan2(-dx, dy) * 180) / Math.PI; if (prev != null) a = unwrap(a, prev);
  return { rotation: f1(a), scaleY: f2(Math.max(0.55, Math.hypot(dx, dy) / 80)) }; };
const poses = (side, Hs, a0) => { let prev = a0; return Hs.map((H) => { const q = poseOf(side, H, prev); prev = q.rotation; return q; }); };
const lastRot = (P) => P[P.length - 1].rotation;
let gag = "";
// hand points (body units): left hand low beside his body holding the sandwich; right hand at his right temple, then in front of his belly
const HHOLD = [-56, 196], HTEMP = [262, 112], HPAPER = [232, 284];
// the sandwich: layers (side view) in a wrapper whose bottom centre rests on the left hand
const LAYK = ["br", "le", "ha", "ch", "to", "br", "ha", "le", "ch", "br", "to", "ha", "le", "br"];
const LH = { br: 24, ha: 14, le: 14, ch: 10, to: 14 };
const NSL = LAYK.length, SLW = 120, TOT = LAYK.reduce((a, k) => a + LH[k], 0), OLH = 44;
const HHp = [f1(HHOLD[0] * U), f1(HHOLD[1] * U)];
const ST = { l: f1(HHp[0] - SLW / 2 - 12), t: f1(HHp[1] - 8 - TOT - OLH - 6), w: SLW + 24, h: TOT + OLH + 6 };
const slabT = (k) => k === 0 ? f2(STACK_T + 0.32) : k < 6 ? f2(C.c06[0] + 0.75 + (k - 1) * 0.22) : f2(GROW_T + (k - 6) * 0.12);
const OLIVE_T = f2(slabT(NSL - 1) + 0.15);
{
  // --- the sandwich in his left hand ---
  const rest2 = moodAt(STACK_T - 0.01).aL;
  const H2 = handAt("L", rest2, 1);
  const u2 = route([H2, HHOLD], 5), pu2 = poses("L", u2, rest2);
  const endB = moodAt(FALL_T + 0.5).aL;
  const b2 = route([HHOLD, handAt("L", endB, 1)], 4), pb2 = poses("L", b2, lastRot(pu2));
  pb2[pb2.length - 1] = { rotation: f1(unwrap(endB, pb2[pb2.length - 2].rotation)), scaleY: 1 };
  for (let k = 0; k < NSL; k++) EXEMPT[`k-sl${k}`] = [[STACK_T, f2(FALL_T + 1.0)]];
  EXEMPT["k-ol"] = [[STACK_T, f2(FALL_T + 1.0)]];
  gag += `      // (${STACK_T}) his left hand goes up; a slice of bread appears in it, then the layers drop on, one by one
      tl.set("#k-armL", { opacity: 0 }, ${STACK_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu2[0].rotation}, scaleY: 1 }, ${STACK_T});
${segs("#k-afL", pu2, STACK_T, 0.3)}      tl.fromTo("#k-sl0", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2)", immediateRender: false }, ${slabT(0)});
${Array.from({ length: NSL - 1 }, (_, j) => { const k = j + 1; return `      tl.fromTo("#k-sl${k}", { opacity: 0, y: ${k < 6 ? -50 : -50} }, { opacity: 1, y: 0, duration: ${k < 6 ? 0.14 : 0.1}, ease: "power2.in", immediateRender: false }, ${slabT(k)});`; }).join("\n")}
      tl.fromTo("#k-ol", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.in", immediateRender: false }, ${OLIVE_T});
      tl.to("#k-st", { keyframes: { scaleY: [1, 0.94, 1.02, 1] }, duration: 0.22, ease: "none" }, ${f2(OLIVE_T + 0.14)});
      // the tall sandwich wobbles while he holds it
${loopKF("#k-st", "{ rotation: [0, -2.5, 0, 2.5, 0] }", f2(OLIVE_T + 0.4), f2(FALL_T - OLIVE_T - 0.4), 1.1)}
      // (${FALL_T}) it tips over to the right (pivot at his hand) BEHIND him (the stack is drawn behind his body) and falls out of the picture
      tl.fromTo("#k-st", { rotation: 0, y: 0 }, { rotation: 20, y: 30, duration: 0.25, ease: "power2.in", immediateRender: false }, ${FALL_T});
      tl.fromTo("#k-st", { rotation: 20, y: 30 }, { rotation: 28, y: 900, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(FALL_T + 0.25)});
      tl.to("#k-st", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(FALL_T + 0.8)});
${segs("#k-afL", pb2, f2(FALL_T + 0.1), 0.3)}      tl.set("#k-afL", { opacity: 0 }, ${f2(FALL_T + 0.41)}); tl.set("#k-armL", { opacity: 1, rotation: ${lastRot(pb2)} }, ${f2(FALL_T + 0.41)});
`;
  // --- the glasses and the papers in his right hand ---
  const restR = moodAt(GLASS_T - 0.01).aR;
  const H0 = handAt("R", restR, 1);
  const up = route([H0, HTEMP], 5), pu = poses("R", up, restR);
  const dn = route([HTEMP, [270, 200], HPAPER], 3), pd = poses("R", dn, lastRot(pu));
  const endR = moodAt(FALL_T + 0.5).aR;
  const bk = route([HPAPER, handAt("R", endR, 1)], 4), pb = poses("R", bk, lastRot(pd));
  pb[pb.length - 1] = { rotation: f1(unwrap(endR, pb[pb.length - 2].rotation)), scaleY: 1 };
  for (const id of ["k-gl", "k-glb", "k-pp"]) EXEMPT[id] = [[GLASS_T, f2(FALL_T + 1.0)]];
  const GL_IN = f2(GLASS_T + 0.3), DOWN_T = f2(GLASS_T + 0.6), PP_T = f2(DOWN_T + 0.36);
  gag += `      // (${GLASS_T}) ARBEIT: his right hand goes up to his temple and unfolds small round glasses onto his face (rims only, the eyes stay free)
      tl.set("#k-armR", { opacity: 0 }, ${GLASS_T}); tl.set("#k-afR", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${GLASS_T});
${segs("#k-afR", pu, GLASS_T, 0.28)}      tl.set("#k-gl", { opacity: 1 }, ${GL_IN}); // fully opaque at once, centred on his eyes (no fade, no ghost)
      tl.fromTo("#k-gl", { scale: 1.08 }, { scale: 1, duration: 0.15, ease: "power2.out", immediateRender: false }, ${GL_IN});
      // (${DOWN_T}) the hand goes down in front of his belly; a stack of papers appears in it
${segs("#k-afR", pd, DOWN_T, 0.33)}      tl.fromTo("#k-pp", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.16, ease: "back.out(2)", immediateRender: false }, ${PP_T});
${loopKF("#k-pp", "{ rotation: [0, -3, 0, 3, 0] }", f2(PP_T + 0.3), f2(FALL_T - PP_T - 0.3), 0.9)}
      // (${FALL_T}) the papers drop down out of the picture (below his face), the glasses hop up off his head and fall BEHIND him
      tl.fromTo("#k-pp", { y: 0, rotation: 0 }, { y: 520, rotation: 40, duration: 0.6, ease: "power2.in", immediateRender: false }, ${f2(FALL_T + 0.05)});
      tl.to("#k-pp", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(FALL_T + 0.65)});
${segs("#k-afR", pb, f2(FALL_T + 0.1), 0.3)}      tl.set("#k-afR", { opacity: 0 }, ${f2(FALL_T + 0.41)}); tl.set("#k-armR", { opacity: 1, rotation: ${lastRot(pb)} }, ${f2(FALL_T + 0.41)});
      // from the moment it lifts off, the glasses are the copy BEHIND his body (they never pass over his eyes)
      tl.set("#k-gl", { opacity: 0 }, ${f2(FALL_T + 0.15)}); tl.set("#k-glb", { opacity: 1, y: 0, rotation: 0 }, ${f2(FALL_T + 0.15)});
      tl.fromTo("#k-glb", { y: 0, rotation: 0 }, { y: -120, rotation: -16, duration: 0.2, ease: "power2.out", immediateRender: false }, ${f2(FALL_T + 0.15)});
      tl.fromTo("#k-glb", { y: -120, rotation: -16 }, { y: 760, rotation: -70, duration: 0.5, ease: "power2.in", immediateRender: false }, ${f2(FALL_T + 0.35)});
      tl.to("#k-glb", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(FALL_T + 0.85)});
`;
}
export const KLOTZ_INFO = { STACK_T, GROW_T, GLASS_T, FALL_T, SOFT_T, LOOPK, PLATE_TIMES: [f2(GROW_T + 1.5)], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-gl", "#k-glb", "#k-pp", "#k-ol", ${Array.from({ length: NSL }, (_, k) => `"#k-sl${k}"`).join(", ")}`;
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-st", { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-st", { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, scaleY: 1 }, ${LOOPK});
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
// his props: the sandwich layers (own drawings, side view), an olive on a toothpick, the papers, the glasses (front copy on his face, back copy for the fall)
const LAYSV = (k) => { const h = LH[k];
  if (k === "br") return SV(120, h, `<path d="${rr(2, 2, 116, h - 4, 9)}" fill="${BREAD}" stroke="${K}" stroke-width="4"/><path d="M12 ${h - 7} H108" stroke="${CRUST}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`);
  if (k === "ha") return SV(120, h, `<path d="M2 4 Q30 0 60 4 Q90 8 118 3 L116 ${h - 3} Q88 ${h + 1} 60 ${h - 3} Q30 ${h - 7} 4 ${h - 3} Z" fill="${HAM}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`);
  if (k === "le") return SV(120, h, `<path d="M0 8 Q8 0 16 7 Q24 14 32 6 Q40 0 48 7 Q56 14 64 6 Q72 0 80 7 Q88 14 96 6 Q104 0 112 7 Q118 12 120 8 L118 ${h - 2} H2 Z" fill="${LETT}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`);
  if (k === "ch") return SV(120, h, `<path d="M3 2 H117 V7 L106 ${h - 1} L98 7 H44 L36 ${h - 1} L28 7 H3 Z" fill="${CHEESE}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`);
  return SV(120, h, `<path d="${rr(6, 2, 108, h - 4, 6)}" fill="${TOM}" stroke="${K}" stroke-width="3.5"/><path d="${circ(36, h / 2, 2.5)} ${circ(60, h / 2, 2.5)} ${circ(84, h / 2, 2.5)}" fill="${YEL}"/>`); };
const RS2 = mulberry32(838);
let cum = 0;
const stDiv = `      <div id="k-st" style="position:absolute;left:${ST.l}px;top:${ST.t}px;width:${ST.w}px;height:${ST.h}px;transform-origin:50% 100%;">
${LAYK.map((k, i) => { cum += LH[k]; return `        <div id="k-sl${i}" class="k-prop" style="left:${f1(12 + (i ? (RS2() * 2 - 1) * 5 : 0))}px;top:${ST.h - 6 - cum}px;width:${SLW}px;height:${LH[k]}px;">${LAYSV(k)}</div>`; }).join("\n")}
        <div id="k-ol" class="k-prop" style="left:${f1(12 + SLW / 2 - 14)}px;top:${ST.h - 6 - TOT - OLH + 4}px;width:28px;height:${OLH}px;">${SV(28, 44, `<path d="M14 44 V10" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M14 44 V10" stroke="${WOODL}" stroke-width="2"/><path d="${ell(14, 14, 11, 9)}" fill="#6A8A2E" stroke="${K}" stroke-width="3"/><path d="${circ(14, 14, 3)}" fill="${RED}"/>`)}</div>
      </div>`;
// glasses: drawn in body units (viewBox 40 84 230 112 of his 300 x 330 body), placed over his eyes; round steel rims around the eyes, no lens fill
const GLV = [40, 84, 230, 112];
const GLSV = () => `<svg viewBox="${GLV.join(" ")}" width="100%" height="100%" overflow="visible"><path d="${ell(108, 140, 48, 56)} ${ell(192, 140, 48, 56)}" fill="none" stroke="${K}" stroke-width="9"/><path d="${ell(108, 140, 48, 56)} ${ell(192, 140, 48, 56)}" fill="none" stroke="#C9D3E8" stroke-width="4"/><path d="M134 102 Q144 108 148 120 M218 102 Q228 108 232 120" fill="none" stroke="#F4F8FF" stroke-width="3" stroke-linecap="round"/>
  <path d="M60 122 L44 112 M240 122 L264 112" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M60 122 L44 112 M240 122 L264 112" stroke="#C9D3E8" stroke-width="3" stroke-linecap="round"/></svg>`;
const glBox = `left:${f1(GLV[0] * U)}px;top:${f1(GLV[1] * U)}px;width:${f1(GLV[2] * U)}px;height:${f1(GLV[3] * U)}px;transform-origin:50% 50%;`;
const glDiv = `      <div id="k-gl" class="k-prop" style="${glBox}">${GLSV()}</div>`;
const glbDiv = `      <div id="k-glb" class="k-prop" style="${glBox}">${GLSV()}</div>`;
// papers in his right hand (in front of his belly, below his mouth and cheek)
const HPp = [f1(HPAPER[0] * U), f1(HPAPER[1] * U)];
const ppDiv = `      <div id="k-pp" class="k-prop" style="left:${f1(HPp[0] - 40)}px;top:${f1(HPp[1] - 6 - 54)}px;width:80px;height:54px;transform-origin:50% 100%;">${SV(80, 54, [0, 1, 2, 3].map((k) => `<path d="${rr(4 + (k % 2) * 3, 40 - k * 11, 70, 12, 2)}" fill="${k % 2 ? PAPER : "#fff"}" stroke="${K}" stroke-width="3"/><path d="M${14 + (k % 2) * 3} ${46 - k * 11} H${44 + k * 5}" stroke="${PAPERD}" stroke-width="2.5"/>`).join(""))}</div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. His props are inside his squash layer (they move with him); the sandwich and the falling glasses lie BEHIND his body (they never cover his face),
       the glasses on his face are rims only, the papers are held below his mouth; the front arm copies (#k-arms) are drawn over them, so the hand that holds a prop stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-st, #k-pp, #k-glb { ${STK} }
    #k-gl { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff); } /* front glasses: no dark drop shadow, it would lie on his eyes like a lid */
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${stDiv}
${glbDiv}
      <div id="k-body">
${klotzSvg}
      </div>
${glDiv}
${ppDiv}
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.9, "flutter", 0.05], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.3, "pop1", 0.12], [c("c02") + 0.55, "slide", 0.08], [c("c02") + 0.8, "ding", 0.12], [c("c02") + 0.85, "twinkle", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.1, "flame", 0.1], ...[0, 1, 2].map((i) => [c("c03") + 0.4 + i * 0.22, "deal", 0.14]), [c("c03") + 1.2, "riffle", 0.12],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.05, "tickfast", 0.16], [c("c04") + 0.6, "flame", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.2, "riffle", 0.1], [c("c05") + 0.6, "boing", 0.1], [c("c05") + 1.3, "hop", 0.08],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], [c("c06") + 0.38, "plop", 0.1], [c("c06") + 0.58, "plop", 0.1], [c("c06") + 0.95, "squish", 0.2], [c("c06") + 1.1, "sparkle", 0.08],
  [slabT(0), "pop2", 0.12], ...[1, 2, 3, 4, 5].map((k) => [slabT(k) + 0.12, "plop", 0.06]),
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], ...[0, 1, 2].map((i) => [c("c07") + 0.35 + i * 0.3, "blip", 0.1]), ...[0, 1, 2, 3].map((i) => [GROW_T + 0.1 + i * 0.27, "plop", 0.07]), [OLIVE_T + 0.14, "squish", 0.12], [OLIVE_T + 0.2, "tada", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.14], [c("c08") + 0.25, "slide", 0.1], [c("c08") + 0.9, "slide", 0.1], [c("c08") + 1.3, "hmm", 0.1],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "paper", 0.16], [c("c09") + 0.15, "scribble", 0.1], [c("c09") + 0.55, "pop1", 0.12], [c("c09") + 0.95, "pencil", 0.14], [c("c09") + 1.3, "ding", 0.12],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "deal", 0.14], [c("c10") + 0.45, "fall", 0.06], [c("c10") + 1.13, "stempel", 0.24], [c("c10") + 1.13, "impact", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop1", 0.14], [c("c11") + 0.5, "ping", 0.14], [c("c11") + 0.8, "sparkle", 0.1],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop2", 0.14], [c("c12") + 0.15, "paper", 0.12], [c("c12") + 0.3, "quill", 0.1], [c("c12") + 0.6, "paper", 0.12],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.02, "impact", 0.2], [PUNCH_T + 0.12, "paper", 0.12], [PUNCH_T + 0.4, "tada", 0.1],
  [GLASS_T + 0.05, "slide", 0.08], [GLASS_T + 0.35, "spec", 0.16], [GLASS_T + 1.0, "paper", 0.1], [GLASS_T + 1.3, "giggle", 0.07],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14") + 0.2, "slide", 0.1], [c("c14") + 0.6, "blip", 0.06], [c("c14") + 1.4, "ding", 0.14], [c("c14") + 1.45, "sparkle", 0.08],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.35, "blip", 0.1], [c("c15") + 1.2, "hop", 0.08],
  [FALL_T, "topple", 0.2], [FALL_T + 0.1, "paper", 0.1], [FALL_T + 0.2, "spec", 0.1], [FALL_T + 0.4, "fall", 0.06],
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
