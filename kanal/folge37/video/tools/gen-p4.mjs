// ================= backgrounds (three looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// A an inventor's workshop around 1904 (a warm wall, a picture rail and a hanging gas lamp at the very top, wainscot panels from y 1060,
// a desk with a drawer at the bottom) for the 1904 scenes; B a green felt games table (a faint stitched border >= 40 px away from every
// caption line, a wooden table edge at the bottom) for the game scenes and the loop; C the channel's night blue with a soft glow and a few
// stars at the very top (warning and myth check) =================
{
  const R = mulberry32(3737);
  const panels = [0, 1, 2, 3].map((i) => `<path d="${rr(36 + i * 256, 1100, 240, 340, 12)}" fill="none" stroke="#5A3A22" stroke-width="10"/><path d="${rr(56 + i * 256, 1120, 200, 300, 8)}" fill="#3E2A1A" opacity=".5"/>`).join("");
  const stars = Array.from({ length: 14 }, () => { const x = 40 + R() * 1000, y = 30 + R() * 200, r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.4).toFixed(2)}"/>`; }).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-a { background: linear-gradient(180deg, #2A1B12 0%, #33221A 45%, #3C2A1C 100%); }
    #bg-b { background: radial-gradient(ellipse 80% 60% at 50% 55%, #2E7A52 0%, #1F5E3E 60%, #164630 100%); }
    #bg-c { background: radial-gradient(ellipse 70% 50% at 50% 55%, #22306A 0%, #141D42 60%, #0E1530 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="${rr(22, 22, 1036, 1440, 30)}" fill="none" stroke="#3E9A6A" stroke-width="4" stroke-dasharray="18 14" opacity=".55"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#7A4A22"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0 ${1560 + i * 64} Q540 ${1540 + i * 64} 1080 ${1566 + i * 64}" fill="none" stroke="#5E3818" stroke-width="5" opacity=".6"/>`).join("")}
      </svg>
    </div>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V150 H0 Z" fill="#241710"/><path d="M0 150 H1080" stroke="#6A3C18" stroke-width="14"/>
        <path d="M880 0 V120" stroke="#9C7420" stroke-width="6"/><path d="M846 120 H914 L930 176 Q880 200 830 176 Z" fill="#E2B44A" stroke="#0A0F22" stroke-width="6" stroke-linejoin="round"/><path d="${ell(880, 196, 24, 14)}" fill="#FFE9A0" opacity=".9"/>
        <path d="M0 1060 H1080" stroke="#6A3C18" stroke-width="12"/>${panels}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#6A3C18"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1].map((i) => `<path d="${rr(60 + i * 540, 1560, 420, 200, 14)}" fill="none" stroke="#4A2810" stroke-width="10"/><path d="${rr(240 + i * 540, 1640, 60, 18, 8)}" fill="#E2B44A" opacity=".75"/>`).join("")}
      </svg>
    </div>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${stars}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#141D42"/><path d="M0 1480 H1080" stroke="#2E3C7A" stroke-width="12"/>
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; B (felt table) is the base layer, A and C cover it in their scenes; frame 0 and the loop show B
      gsap.set(["#bg-a", "#bg-c"], { opacity: 0 });
      tl.set("#bg-a", { opacity: 1 }, ${C.c02[0]}); tl.set("#bg-a", { opacity: 0 }, ${C.c05[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c09[0]}); tl.set("#bg-c", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c14[0]}); tl.set("#bg-c", { opacity: 0 }, ${C.c15[0]});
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
// ---------- Klotz gag (Folge 37) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const DICE_T = f2(C.c05[0] + 0.3);    // "etwas ZEIGEN": his left hand goes up, a die appears in it
const SHAKE_T = f2(DICE_T + 0.45);    // he shakes it
const THROW_T = f2(SHAKE_T + 0.6);    // he throws it: it tumbles out of the picture
const STACK_T = f2(C.c06[0] + 0.35);  // "kassiert MIETE": his hand goes up again, play money piles up in it
const GROW_T = f2(C.c07[0] + 0.35);   // "einer ALLES": bills keep raining onto his stack, an absurd wobbly tower
const TOPPLE_T = f2(C.c08[0] + 0.35); // "PLEITE": the tower topples and falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[DICE_T, f2(THROW_T + 0.6)], [STACK_T, f2(TOPPLE_T + 0.7)]], R: [] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "impressed"], [C.c04[0], "wow"], [C.c05[0], "happy"], [THROW_T, "wow"], [C.c06[0], "happy"],
  [C.c07[0], "wow"], [f2(GROW_T + 1.0), "happy"], [C.c08[0], "worried"], [TOPPLE_T, "shock"], [f2(TOPPLE_T + 0.8), "worried"],
  [C.c09[0], "shock"], [C.c10[0], "curious"], [C.c11[0], "happy"], [C.c12[0], "look"], [C.c13[0], "shock"], [C.c14[0], "happy"],
  [C.c15[0], "curious"], [SOFT_T, "shock"], [LOOPK, "shock"],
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
// hand points (body units): beside his face with the die, up-left for the throw, beside his body holding the money stack
const HSHOW = [-34, 150], HTHROW = [-66, 72], HHOLD = [-50, 166];
const DOFF = -36; // the die's centre sits above the hand point (body units)
const DS = 64;    // die size (px)
const dAt = (H, r = 0) => ({ x: f1(H[0] * U), y: f1((H[1] + DOFF) * U), rotation: r });
// the money stack: NSL slabs (own bills seen from the side) in a wrapper whose bottom centre rests on the hand
const NSL = 30, SLH = 15, SLW = 120;
const HHp = [f1(HHOLD[0] * U), f1(HHOLD[1] * U)];
const ST = { l: f1(HHp[0] - SLW / 2 - 12), t: f1(HHp[1] - 8 - NSL * SLH - 6), w: SLW + 24, h: NSL * SLH + 6 };
const slabT = (k) => k < 3 ? f2(STACK_T + 0.35 + k * 0.15) : k < 6 ? f2(C.c06[0] + 1.3 + (k - 3) * 0.15) : f2(GROW_T + (k - 6) * 0.05);
{
  // --- the die ---
  const rest = moodAt(DICE_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const up = route([H0, HSHOW], 5), pu = poses("L", up, rest);
  const shk = [0, 1, 2, 3, 4, 5, 6].map((i) => (i % 2 ? [HSHOW[0] + 4, HSHOW[1] - 22] : HSHOW));
  const ps = poses("L", shk, lastRot(pu));
  const th = route([HSHOW, HTHROW], 2), pt2 = poses("L", th, lastRot(ps));
  const endA = moodAt(THROW_T + 0.35).aL;
  const bk = route([HTHROW, handAt("L", endA, 1)], 4), pb = poses("L", bk, lastRot(pt2));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const tin = f2(DICE_T + 0.3);
  const rel = dAt(HTHROW);
  const fl = Array.from({ length: 9 }, (_, i) => { const k = i / 8; return { x: f1(rel.x - 150 * k), y: f1(rel.y - 400 * k + 1000 * k * k), rotation: f1(-600 * k) }; });
  EXEMPT["k-dc"] = [[DICE_T, f2(THROW_T + 0.5)]];
  gag += `      // (${DICE_T}) his left hand goes up, a die appears in it
      tl.set("#k-armL", { opacity: 0 }, ${DICE_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${DICE_T});
${segs("#k-afL", pu, DICE_T, 0.3)}      tl.set("#k-dc", ${jso(dAt(HSHOW))}, ${tin});
      tl.fromTo("#k-dc", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2)", immediateRender: false }, ${tin});
      // (${SHAKE_T}) he shakes it (three times up and down)
${segs("#k-afL", ps, SHAKE_T, 0.6)}${segs("#k-dc", shk.map((H, i) => dAt(H, i % 2 ? 20 : 0)), SHAKE_T, 0.6)}      // (${THROW_T}) he throws it: up-left, then it tumbles down out of the picture
${segs("#k-afL", pt2, THROW_T, 0.1)}${segs("#k-dc", th.map((H) => dAt(H)), THROW_T, 0.1)}${segs("#k-dc", fl, f2(THROW_T + 0.1), 0.72)}      tl.to("#k-dc", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(THROW_T + 0.8)});
${segs("#k-afL", pb, f2(THROW_T + 0.12), 0.3)}      tl.set("#k-afL", { opacity: 0 }, ${f2(THROW_T + 0.43)}); tl.set("#k-armL", { opacity: 1, rotation: ${lastRot(pb)} }, ${f2(THROW_T + 0.43)});
`;
  // --- the money stack ---
  const rest2 = moodAt(STACK_T - 0.01).aL;
  const H2 = handAt("L", rest2, 1);
  const u2 = route([H2, HHOLD], 5), pu2 = poses("L", u2, rest2);
  const endB = moodAt(TOPPLE_T + 0.5).aL;
  const b2 = route([HHOLD, handAt("L", endB, 1)], 4), pb2 = poses("L", b2, lastRot(pu2));
  pb2[pb2.length - 1] = { rotation: f1(unwrap(endB, pb2[pb2.length - 2].rotation)), scaleY: 1 };
  for (let k = 0; k < NSL; k++) EXEMPT[`k-sl${k}`] = [[STACK_T, f2(TOPPLE_T + 1.0)]];
  gag += `      // (${STACK_T}) his hand goes up again; bills pile up on it, one by one
      tl.set("#k-armL", { opacity: 0 }, ${STACK_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu2[0].rotation}, scaleY: 1 }, ${STACK_T});
${segs("#k-afL", pu2, STACK_T, 0.3)}${Array.from({ length: NSL }, (_, k) => `      tl.fromTo("#k-sl${k}", { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.in", immediateRender: false }, ${slabT(k)});`).join("\n")}
      tl.to("#k-st", { keyframes: { scaleY: [1, 0.96, 1] }, duration: 0.15, ease: "none" }, ${f2(slabT(5) + 0.1)});
      // (${GROW_T}) ALLES: the tower grows absurdly and wobbles
${loopKF("#k-st", "{ rotation: [0, -3, 0, 3, 0] }", f2(GROW_T + 0.5), f2(TOPPLE_T - GROW_T - 0.5), 0.9)}
      // (${TOPPLE_T}) PLEITE: it tips over to the right (pivot at his hand) BEHIND him (the stack is drawn behind his body) and falls out of the picture; the hand goes back down
      tl.fromTo("#k-st", { rotation: 0, y: 0 }, { rotation: 20, y: 30, duration: 0.25, ease: "power2.in", immediateRender: false }, ${TOPPLE_T});
      tl.fromTo("#k-st", { rotation: 20, y: 30 }, { rotation: 28, y: 900, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(TOPPLE_T + 0.25)});
      tl.to("#k-st", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(TOPPLE_T + 0.8)});
${segs("#k-afL", pb2, f2(TOPPLE_T + 0.1), 0.3)}      tl.set("#k-afL", { opacity: 0 }, ${f2(TOPPLE_T + 0.41)}); tl.set("#k-armL", { opacity: 1, rotation: ${lastRot(pb2)} }, ${f2(TOPPLE_T + 0.41)});
`;
}
export const KLOTZ_INFO = { DICE_T, SHAKE_T, THROW_T, STACK_T, GROW_T, TOPPLE_T, SOFT_T, LOOPK, PLATE_TIMES: [f2(GROW_T + 1.5)], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-dc", ${Array.from({ length: NSL }, (_, k) => `"#k-sl${k}"`).join(", ")}`;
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
// his props: the die (own die, five pips up) and the stack of play money (slabs = own bills seen from the side, a heart on each edge)
const dcDiv = `      <div id="k-dc" class="k-prop" style="left:${-DS / 2}px;top:${-DS / 2}px;width:${DS}px;height:${DS}px;">${DIE(5)}</div>`;
const SLAB = () => SV(120, 20, `<path d="${rr(3, 3, 114, 15, 5)}" fill="${BILL}" stroke="${K}" stroke-width="4"/><path d="M14 10.5 H106" stroke="${BILLD}" stroke-width="3"/>${heartAt(60, 11, 0.12, RED, 2)}`);
const RS2 = mulberry32(737);
const stDiv = `      <div id="k-st" style="position:absolute;left:${ST.l}px;top:${ST.t}px;width:${ST.w}px;height:${ST.h}px;transform-origin:50% 100%;">
${Array.from({ length: NSL }, (_, k) => `        <div id="k-sl${k}" class="k-prop" style="left:${f1(12 + (RS2() * 2 - 1) * 7)}px;top:${ST.h - 6 - (k + 1) * SLH - 4}px;width:${SLW}px;height:20px;">${SLAB()}</div>`).join("\n")}
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The die and the money stack are inside his squash layer (they move with him); the stack lies BEHIND his body (it never covers his face);
       the front arm copies (#k-arms) are drawn over them, so the hand that holds the die or the stack stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-dc, #k-st { ${STK} }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${stDiv}
      <div id="k-body">
${klotzSvg}
      </div>
${dcDiv}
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.35, "alarm", 0.08], [1.0, "dice", 0.1], [1.6, "twinkle", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "quill", 0.14], [c("c02") + 0.8, "pencil", 0.12], [c("c02") + 1.3, "plop", 0.1], [c("c02") + 1.5, "plop", 0.1], [c("c02") + 1.65, "sparkle", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.15, "quill", 0.16], [c("c03") + 1.25, "twinkle", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "paper", 0.16], [c("c04") + 0.3, "pop2", 0.12], [c("c04") + 0.8, "seal", 0.24], [c("c04") + 0.82, "stempel", 0.14], [c("c04") + 0.9, "sparkle", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.3, "slide", 0.1], [c("c05") + 1.1, "slide", 0.1], [c("c05") + 1.8, "hmm", 0.1],
  [DICE_T + 0.3, "pop2", 0.12], [SHAKE_T, "dice", 0.16], [THROW_T + 0.05, "whoosh1", 0.1], [THROW_T + 0.4, "dice", 0.1], [THROW_T + 0.5, "fall", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], ...[0, 1, 2].map((i) => [c("c06") + 0.35 + i * 0.4, "flick", 0.12]), ...[0, 1, 2].map((i) => [c("c06") + 0.9 + i * 0.4, "coin", 0.12]),
  ...[0, 1, 2, 3, 4, 5].map((i) => [slabT(i) + 0.1, "plop", 0.06]),
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], ...[0, 1, 2, 3].map((i) => [c("c07") + 0.85 + i * 0.3, "coins", 0.1]), [GROW_T, "shuffle", 0.14], [GROW_T + 0.4, "shuffle", 0.12], [GROW_T + 0.8, "shuffle", 0.12], [GROW_T + 1.2, "rise", 0.1], [GROW_T + 1.3, "tada", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.12], [TOPPLE_T, "topple", 0.22], [c("c08") + 0.5, "flutter", 0.08], [c("c08") + 1.2, "sigh", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop1", 0.14], [c("c09") + 0.35, "alarm", 0.14], [c("c09") + 1.55, "alarm", 0.1],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop2", 0.14], [c("c10") + 0.45, "slide", 0.16], [c("c10") + 0.8, "pop1", 0.12], [c("c10") + 0.95, "pop2", 0.12], [c("c10") + 1.0, "coins", 0.08],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop1", 0.14], [c("c11") + 0.4, "ping", 0.14], [c("c11") + 0.7, "cheer", 0.1], ...[0, 1, 2, 3].map((i) => [c("c11") + 0.7 + i * 0.12, "blip", 0.06]),
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop2", 0.14], [c("c12") + 0.3, "hmm", 0.12], [c("c12") + 0.5, "pop1", 0.1], [c("c12") + 0.6, "pop2", 0.1],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.02, "impact", 0.2], [PUNCH_T + 0.1, "coins", 0.12], [PUNCH_T + 0.75, "stempel", 0.26], [PUNCH_T + 0.77, "impact", 0.1], [PUNCH_T + 0.9, "giggle", 0.08],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14") + 0.1, "ding", 0.16], [c("c14") + 0.2, "tada", 0.14], [c("c14") + 0.45, "sparkle", 0.1],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.4, "blip", 0.1], [c("c15") + 1.2, "hop", 0.08], [c("c15") + 1.9, "hop", 0.08],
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
