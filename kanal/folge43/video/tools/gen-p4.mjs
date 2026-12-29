// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// H deep blue with soft rays, stars at the very top and a dark furrowed ground (hook, loop); K Prussian farmland by day (sun in the top corner,
// hills, brown furrows low); E the same field in the evening; D desk (dark green wall, wooden planks low); P purple glow; N moonlit night;
// T teal glow; S slate; G palace garden (sky, lawn, gravel path); V the garden in warm evening light; W deep blue; F kitchen (warm wall,
// wooden table low). Floors are furrows, lawn, gravel or planks, never a checkerboard. =================
{
  const R = mulberry32(4343);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  const hills = (y, c1, c2) => `<path d="M0 ${y + 40} Q180 ${y - 60} 380 ${y + 20} Q560 ${y - 80} 760 ${y + 10} Q920 ${y - 50} 1080 ${y + 20} V1920 H0 Z" fill="${c1}"/><path d="M0 ${y + 140} Q270 ${y + 60} 540 ${y + 130} Q810 ${y + 70} 1080 ${y + 130} V1920 H0 Z" fill="${c2}"/>`;
  // furrowed field: curved furrow lines that widen towards the viewer (perspective), one soil tone, darker furrows
  const furrows = (y0, base, line) => `<path d="M0 ${y0} Q540 ${y0 - 30} 1080 ${y0} V1920 H0 Z" fill="${base}"/>` + Array.from({ length: 9 }, (_, i) => { const y = y0 + 24 + i * (22 + i * 9); return `<path d="M0 ${y} Q540 ${y - 30 + i * 2} 1080 ${y}" fill="none" stroke="${line}" stroke-width="${5 + i}"/>`; }).join("");
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h, off = (r % 3) * 170;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/>` + [0, 1, 2].map((k) => `<path d="M${(off + k * 400) % 1080 + 60} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/>`).join(""); }).join("");
  const lawn = (y0, c1, c2, path) => `<path d="M0 ${y0} Q540 ${y0 - 40} 1080 ${y0} V1920 H0 Z" fill="${c1}"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M0 ${y0 + 60 + i * 80} Q540 ${y0 + 30 + i * 80} 1080 ${y0 + 60 + i * 80}" fill="none" stroke="${c2}" stroke-width="10" opacity=".6"/>`).join("") +
    (path ? `<path d="M470 ${y0 - 20} Q430 ${y0 + 200} 300 1920 H780 Q650 ${y0 + 200} 610 ${y0 - 20} Z" fill="${path}"/>` : "");
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}${furrows(1420, "#18204A", "#24306A")}`],
    k: [`linear-gradient(180deg, #2E78BE 0%, #5AA2DA 55%, #9CD0EE 100%)`, `<path d="${circ(990, 110, 86)}" fill="#FFE27A" opacity=".9"/>${hills(1210, "#5AA64E", "#4A9246")}${furrows(1340, "#8A5A34", "#6A4224")}`],
    e: [`linear-gradient(180deg, #3A3A86 0%, #8A5A9A 50%, #E89A6A 88%, #F2B878 100%)`, `<path d="${circ(96, 120, 76)}" fill="#FFD86A" opacity=".85"/>${hills(1210, "#5A6A4A", "#4A5A40")}${furrows(1340, "#7A4E30", "#5A3820")}`],
    d: [`linear-gradient(180deg, #1E3A34 0%, #24443C 100%)`, `${planks(1380, "#8A5430", "#5E3418")}`],
    p: [`radial-gradient(ellipse 70% 50% at 50% 50%, #5A2E7A 0%, #3A1E5A 60%, #22123A 100%)`, `${rays(0.05)}<path d="M0 1430 Q540 1400 1080 1430 V1920 H0 Z" fill="#1E1034"/>`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 45%, #2E2A6A 0%, #1E1A4E 60%, #120F30 100%)`, `<path d="${circ(940, 130, 72)}" fill="#FFF3C8" opacity=".92"/>${starsAt(18, 30, 240)}${hills(1250, "#1A1A40", "#151434")}${furrows(1380, "#141230", "#201C44")}`],
    t: [`radial-gradient(ellipse 70% 50% at 50% 50%, #1E6A6E 0%, #164E54 60%, #0E3036 100%)`, `${rays(0.06)}`],
    s: [`linear-gradient(180deg, #2A3048 0%, #333A56 100%)`, `<path d="M0 1450 H1080 V1920 H0 Z" fill="#232840"/>`],
    g: [`linear-gradient(180deg, #3A86CA 0%, #6AB0E2 55%, #A8D8F0 100%)`, `<path d="${circ(980, 120, 80)}" fill="#FFE27A" opacity=".9"/>${lawn(1270, "#5BB65A", "#4A9E4A", "#E6D3A8")}`],
    v: [`linear-gradient(180deg, #4A4A9A 0%, #9A6AA8 50%, #F0A870 100%)`, `${starsAt(6, 30, 200)}${lawn(1300, "#4E9A50", "#3E8444", "")}`],
    w: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2A3A8A 0%, #1E2A66 60%, #121A44 100%)`, `${rays(0.05)}${starsAt(10, 30, 220)}`],
    f: [`linear-gradient(180deg, #8A3A2A 0%, #A24A30 60%, #B85A36 100%)`, `${planks(1250, "#B8763E", "#7A4A22", 70)}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["k", "c02", "c04"], ["d", "c04", "c05"], ["k", "c05", "c06"], ["p", "c06", "c07"], ["e", "c07", "c08"], ["p", "c08", "c09"], ["n", "c09", "c10"],
    ["t", "c10", "c11"], ["d", "c11", "c12"], ["s", "c12", "c13"], ["g", "c13", "c14"], ["v", "c14", "c15"], ["w", "c15", "c16"], ["f", "c16", "c17"]];
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
${Object.entries(looks).map(([k, [g]]) => `    #bg-${k} { background: ${g}; }`).join("\n")}
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
${Object.entries(looks).map(([k, [, svg]]) => `    <div id="bg-${k}" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${svg}</svg></div>`).join("\n")}
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; H is the base layer, the others cover it in their scenes; frame 0 and the loop show H
      gsap.set([${[...new Set(sw.map(([k]) => k))].map((k) => `"#bg-${k}"`).join(", ")}], { opacity: 0 });
${sw.map(([k, a, b]) => `      tl.set("#bg-${k}", { opacity: 1 }, ${C[a][0]}); tl.set("#bg-${k}", { opacity: 0 }, ${C[b][0]});`).join("\n")}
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
  attn:       { eye: 1.04, ps: 0.85, px: 0, py: -2, bL: -6, bR: -6, tL: 6, tR: 6, mx: 0.32, my: 0.14, g: 0, aR: 0, aL: 0 },
  capup:      { eye: 1.0, ps: 0.8, px: 0, py: -16, bL: 0, bR: 0, tL: -4, tR: -4, mx: 0.5, my: 0.55, g: 0, aR: -45, aL: 40 },
  peel:       { eye: 1.04, ps: 0.95, px: -16, py: 6, bL: -12, bR: -14, tL: 0, tR: 0, mx: 0.4, my: 0.35, g: 0, aR: -30, aL: 30 },
  down:       { eye: 1.08, ps: 0.85, px: -14, py: 16, bL: -16, bR: -16, tL: -6, tR: -6, mx: 0.5, my: 0.55, g: 0, aR: -40, aL: 30 },
  // raises his index finger (right arm up to the side, the finger shows)
  point:      { eye: 1.04, ps: 0.9, px: -8, py: -6, bL: -16, bR: -8, tL: 0, tR: 4, mx: 0.4, my: 0.35, g: 0, aR: -40, aL: 135 },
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
// ---------- Klotz gag (Folge 43): he juggles a potato in his visible left hand, it falls behind his back at LEGENDE, he holds one up like a trophy
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const JUG_T = f2(C.c03[0] + 0.3);     // "KARTOFFELN!": a potato appears in his left hand (front arm copy), he juggles it
const DROP_T = f2(C.c12[0] + 0.9);    // "Trick: LEGENDE.": one throw too high, it falls behind his back
const TROPHY_T = f2(C.c14[0] + 0.25); // punchline: he holds a potato up like a trophy
const ROLL_T = f2(C.c16[0] + 1.3);    // before the loop: it drops off his hand and rolls behind him out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[JUG_T, f2(DROP_T + 0.75)], [TROPHY_T, f2(ROLL_T + 0.45)]], R: [] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "happy"], [f2(JUG_T + 0.3), "look"], [C.c04[0], "impressed"], [C.c05[0], "worried"], [C.c06[0], "curious"], [C.c07[0], "surprised"],
  [C.c08[0], "wow"], [C.c09[0], "look"], [C.c10[0], "happy"], [f2(C.c10[0] + 0.45), "stare"], [C.c11[0], "worried"], [C.c12[0], "curious"], [DROP_T, "up"],
  [f2(DROP_T + 0.5), "surprised"], [C.c13[0], "curious"], [C.c14[0], "happy"], [C.c15[0], "impressed"], [C.c16[0], "curious"], [ROLL_T, "down"],
  [f2(ROLL_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the potato (front copy, held in his hand; back copy, behind his body in a clip box): 100 x 75 body units, centre 54.5 units above the hand
const PW = 100, PH = 75, HJ = [-24, 150], HT = [-30, 40];
const pc = (H) => [H[0], H[1] - 54.5];                                    // potato centre when the hand is at H
const PB = { l: f1((pc(HJ)[0] - PW / 2) * U), t: f1((pc(HJ)[1] - PH / 2) * U), w: f1(PW * U), h: f1(PH * U) };
const off = (P) => [f1((P[0] - pc(HJ)[0]) * U), f1((P[1] - pc(HJ)[1]) * U)]; // potato offset (px) for a potato centre P (body units)
const offH = (H) => off(pc(H));
let gag = "";
{
  EXEMPT["k-pot"] = [[JUG_T, f2(DROP_T + 0.3)], [TROPHY_T, f2(ROLL_T + 0.55)]];
  EXEMPT["k-potb"] = [[f2(DROP_T + 0.2), f2(DROP_T + 0.8)], [f2(ROLL_T + 0.35), f2(ROLL_T + 1.1)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-m1", "#k-m2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-g2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const pmv = (A, B, t0, dd, ease = "power2.inOut", sel = "#k-pot", extra = "") => `      tl.fromTo("${sel}", { x: ${A[0]}, y: ${A[1]} }, { x: ${B[0]}, y: ${B[1]}, ${extra}duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const H0 = handAt("L", moodAt(JUG_T - 0.01).aL, 1), HE1 = handAt("L", moodAt(DROP_T + 0.75).aL, 1);
  const JS = f2(JUG_T + 0.3), NJ = Math.floor((DROP_T - 0.15 - JS) / 0.6), CYC = 0.6;
  const T0 = handAt("L", moodAt(TROPHY_T - 0.01).aL, 1), HE2 = handAt("L", moodAt(ROLL_T + 0.45).aL, 1);
  const GROUND = [-30, 286], APEX = [30, 10], FALL = [120, 350], ROLLTO = [286, 286];
  gag += `      // (${JUG_T}) his left hand (front arm copy) comes up to his side; the potato is IN his hand from its first frame (it grows there)
      tl.set("#k-armL", { opacity: 0 }, ${JUG_T}); tl.set("#k-afL2", { opacity: 1, y: 0 }, ${JUG_T});
      tl.set("#k-pot", { opacity: 1, x: ${offH(H0)[0]}, y: ${offH(H0)[1]}, scale: 0.4, rotation: 0 }, ${JUG_T});
${mv(H0, HJ, JUG_T, 0.25, "power2.out")}${pmv(offH(H0), [0, 0], JUG_T, 0.25, "power2.out", "#k-pot", "scale: 1, ")}      // juggling: ${NJ} small tosses (0.6 s each) just above his palm, the hand dips, throws and catches; the potato turns once per toss
      tl.to("#k-afL2", { keyframes: { y: [0, 8, -10, -4, 0, 3, 0] }, duration: ${CYC}, ease: "none", repeat: ${NJ - 1} }, ${JS});
      tl.to("#k-pot", { keyframes: { y: [0, ${f1(8 * U)}, ${f1(-14 * U)}, ${f1(-50 * U)}, ${f1(-54 * U)}, ${f1(-22 * U)}, 0], rotation: [0, 0, 40, 150, 250, 330, 360] }, duration: ${CYC}, ease: "none", repeat: ${NJ - 1} }, ${JS});
      tl.set("#k-pot", { rotation: 0 }, ${f2(JS + NJ * CYC)});
      // (${DROP_T}) LEGENDE: one throw too high - up over his head, then it falls BEHIND his back (back copy in the clip box that ends at his feet line)
      tl.to("#k-afL2", { keyframes: { y: [0, 10, -16, -8] }, duration: 0.25, ease: "none" }, ${f2(DROP_T - 0.05)});
${pmv([0, 0], off(APEX), f2(DROP_T + 0.05), 0.22, "power2.out", "#k-pot", "rotation: 160, ")}      tl.set("#k-pot", { opacity: 0 }, ${f2(DROP_T + 0.27)}); tl.set("#k-potb", { opacity: 1, x: ${off(APEX)[0]}, y: ${off(APEX)[1]}, rotation: 160 }, ${f2(DROP_T + 0.27)});
${pmv(off(APEX), off(FALL), f2(DROP_T + 0.27), 0.42, "power2.in", "#k-potb", "rotation: 340, ")}      tl.set("#k-potb", { opacity: 0 }, ${f2(DROP_T + 0.72)});
      tl.to("#k-afL2", { y: 0, duration: 0.2, ease: "power2.out" }, ${f2(DROP_T + 0.2)});
${mv(HJ, HE1, f2(DROP_T + 0.45), 0.28)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(DROP_T + 0.74)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(DROP_T + 0.75).aL} }, ${f2(DROP_T + 0.74)});
      // (${TROPHY_T}) punchline: his hand comes up with a potato (in the hand from the first frame) and holds it high like a trophy
      tl.set("#k-armL", { opacity: 0 }, ${TROPHY_T}); tl.set("#k-afL2", { opacity: 1, y: 0 }, ${TROPHY_T});
      tl.set("#k-pot", { opacity: 1, x: ${offH(T0)[0]}, y: ${offH(T0)[1]}, scale: 0.4, rotation: 0 }, ${TROPHY_T});
${mv(T0, HT, TROPHY_T, 0.3, "power2.out")}${pmv(offH(T0), offH(HT), TROPHY_T, 0.3, "power2.out", "#k-pot", "scale: 1, ")}      tl.to("#k-pot", { keyframes: { rotation: [0, -10, 0, 10, 0], scale: [1, 1.08, 1, 1.08, 1] }, duration: 0.8, ease: "none", repeat: ${Math.floor((ROLL_T - TROPHY_T - 0.45) / 0.8) - 1} }, ${f2(TROPHY_T + 0.35)});
      // (${ROLL_T}) it drops off his hand beside him (left of his body, never in front of his face or feet), then rolls BEHIND him and is gone
${pmv(offH(HT), off(GROUND), ROLL_T, 0.35, "power2.in", "#k-pot", "rotation: 0, ")}      tl.to("#k-pot", { keyframes: { scaleY: [1, 0.85, 1], scaleX: [1, 1.1, 1] }, duration: 0.12, ease: "none" }, ${f2(ROLL_T + 0.35)});
      tl.set("#k-pot", { opacity: 0 }, ${f2(ROLL_T + 0.47)}); tl.set("#k-potb", { opacity: 1, x: ${off(GROUND)[0]}, y: ${off(GROUND)[1]}, rotation: 0, scale: 1 }, ${f2(ROLL_T + 0.47)});
${pmv(off(GROUND), off(ROLLTO), f2(ROLL_T + 0.47), 0.55, "power1.in", "#k-potb", "rotation: 360, ")}      tl.set("#k-potb", { opacity: 0 }, ${f2(ROLL_T + 1.05)});
${mv(HT, HE2, f2(ROLL_T + 0.1), 0.3)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(ROLL_T + 0.44)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(ROLL_T + 0.45).aL} }, ${f2(ROLL_T + 0.44)});
`;
}
export const KLOTZ_INFO = { JUG_T, DROP_T, TROPHY_T, ROLL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-pot", "#k-potb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afL2", { opacity: 0 }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-pot", "#k-potb"], { transformOrigin: "50% 50%" });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK}); tl.set("#k-afL2", { y: 0 }, ${LOOPK});
      tl.set("#k-afL2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his left arm for the potato gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched);
// drawn over everything, so the hand that holds the potato stays visible (it stays beside his body, never over his eyes)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afL2"><line id="k-m1" x1="48" y1="190" x2="48" y2="270" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/><line id="k-m2" x1="48" y1="190" x2="48" y2="270" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/>
    <circle id="k-g2" cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the potato in his hand: in front of his body (it stays left of his body, beside his face, never over his eyes)
const potFront = `      <div id="k-pot" class="k-prop" style="left:${PB.l}px;top:${PB.t}px;width:${PB.w}px;height:${PB.h}px;">${POTATO(7)}</div>`;
// the back copy sits BEHIND his body in a clip box whose bottom is his feet line (body y 324) and whose right edge is inside his right foot
// (body x 228): when it falls or rolls behind him it never shows below or in front of his feet and never comes out on his right side
const CLIPB = { l: -200, t: -400, w: f1(200 + 228 * U), h: f1(400 + 324 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        <div id="k-potb" class="k-prop" style="left:${f1(PB.l - CLIPB.l)}px;top:${f1(PB.t - CLIPB.t)}px;width:${PB.w}px;height:${PB.h}px;">${POTATO(7).replace(/<svg /, '<svg ')}</div>
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back potato
       BEHIND his body, the potato in his hand in front, the front arm copy (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-pot, #k-potb { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${potFront}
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
const JUGS = []; { const JS = f2(JUG_T + 0.3), NJ = Math.floor((DROP_T - 0.15 - JS) / 0.6); for (let i = 0; i < NJ; i++) JUGS.push([JS + i * 0.6 + 0.2, "toss", 0.03], [JS + i * 0.6 + 0.58, "plop", 0.025]); }
const sfx = [
  [0.0, "pop1", 0.2], [0.15, "twinkle", 0.08], [0.3, "boing", 0.1], [0.65, "step", 0.07], [1.3, "hmm", 0.08], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.05, "mill", 0.12], [c("c02") + 0.3, "ding", 0.06], [c("c02") + 0.35, "pop1", 0.1], [c("c02") + 0.7, "knock", 0.07], [c("c02") + 1.4, "knock", 0.06],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [JUG_T, "plop", 0.1], ...[0.15, 0.3, 0.45, 0.55, 0.75, 0.9, 1.05, 1.2].map((t0, i) => [c("c03") + t0 + 0.4, "potland", 0.09 - (i % 2) * 0.02]),
  ...JUGS,
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "unroll", 0.14], [c("c04") + 0.25, "pop2", 0.1], [c("c04") + 0.35, "quill", 0.07], [c("c04") + 0.72, "seal", 0.16],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.3, "grumble", 0.06], ...[0, 1, 2].map((i) => [c("c05") + 0.35 + i * 0.15, "pop2", 0.07]), [c("c05") + 1.0, "hmm", 0.08],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.12], [c("c06") + 0.3, "ping", 0.12], [c("c06") + 0.45, "shine", 0.08], [c("c06") + 1.0, "sparkle", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.12], ...[0.3, 0.7, 1.1, 1.5, 1.9].map((t0) => [c("c07") + t0, "step", 0.09]),
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "shine", 0.12], [c("c08") + 0.05, "glow", 0.08], [c("c08") + 0.45, "boing", 0.08], [c("c08") + 0.6, "twinkle", 0.07], [c("c08") + 1.2, "sparkle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.16], [c("c09") + 0.05, "owl", 0.1], ...Array.from({ length: 6 }, (_, i) => [c("c09") + 0.12 + i * 0.36, "tiptoe", 0.08]), [c("c09") + 0.5, "rustle", 0.06], [c("c09") + 1.2, "chirp", 0.05],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "ding", 0.08], [c("c10") + 0.1, "sparkle", 0.07], [c("c10") + 0.45, "stall", 0.14], [c("c10") + 0.8, "pop2", 0.09], [c("c10") + 0.85, "boing", 0.07],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "paper", 0.1], [c("c11") + 0.3, "slide", 0.08], [c("c11") + 0.5, "poof", 0.1], [c("c11") + 0.75, "pop2", 0.07], [c("c11") + 1.1, "hmm", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.12], [c("c12") + 0.2, "ding", 0.08], [c("c12") + 0.85, "boing", 0.09], [DROP_T + 0.05, "toss", 0.08], [DROP_T + 0.3, "fall", 0.08], [DROP_T + 0.7, "potland", 0.06],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13"), "burble", 0.1], [c("c13") + 0.1, "windchime", 0.06], [c("c13") + 0.5, "twinkle", 0.06],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.16], ...[0, 1, 2, 3, 4, 5].map((i) => [c("c14") + 0.3 + i * 0.07, "potland", 0.05]), [TROPHY_T + 0.1, "tada", 0.12], [TROPHY_T + 0.4, "sparkle", 0.07],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.12], [c("c15") + 0.3, "clink", 0.08], [c("c15") + 0.8, "clink", 0.06], [c("c15") + 1.6, "ding", 0.08],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.14], [c("c16") + 0.05, "sizzle", 0.08], [c("c16") + 0.15, "plop", 0.08], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [ROLL_T + 0.35, "potland", 0.07], [ROLL_T + 0.47, "roll", 0.08],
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
