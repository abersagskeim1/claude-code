// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// H deep blue with soft rays and stars at the very top (hook, frage, loop); T evening town (stars at the very top, dark hills and cobbles low);
// F barley field (sun in the top corner, hills, golden ground low); A desk (wine-red wall, wooden table planks low); C courtroom (high arched
// windows at the very top, wood wainscot low, plank floor); M map desk (dark teal wall, planks); P country path (sun, hills); D danger (amber,
// dark hills); N night (moon in the top corner, stars, dark ground). Floors are wooden planks or cobbles, never a checkerboard. =================
{
  const R = mulberry32(4242);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  const hills = (y, c1, c2) => `<path d="M0 ${y + 40} Q180 ${y - 60} 380 ${y + 20} Q560 ${y - 80} 760 ${y + 10} Q920 ${y - 50} 1080 ${y + 20} V1920 H0 Z" fill="${c1}"/><path d="M0 ${y + 140} Q270 ${y + 60} 540 ${y + 130} Q810 ${y + 70} 1080 ${y + 130} V1920 H0 Z" fill="${c2}"/>`;
  // wooden planks: horizontal boards with staggered joints (one warm wood tone, darker seams)
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h, off = (r % 3) * 170;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/>` + [0, 1, 2].map((k) => `<path d="M${(off + k * 400) % 1080 + 60} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/>`).join(""); }).join("");
  const cobbles = (y0, base, stone) => { const RR = mulberry32(77); let s = `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>`;
    for (let r = 0; r < 9; r++) for (let x = (r % 2) * 50 - 20; x < 1100; x += 100 + Math.round(RR() * 20)) s += `<path d="${ell(x, y0 + 30 + r * 58, 40 + RR() * 8, 22)}" fill="${stone}" opacity="${(0.7 + RR() * 0.3).toFixed(2)}"/>`; return s; };
  const arches = [190, 540, 890].map((x) => `<path d="M${x - 80} 200 V90 Q${x - 80} 20 ${x} 20 Q${x + 80} 20 ${x + 80} 90 V200 Z" fill="#8FB8DA" opacity=".4" stroke="#6A4838" stroke-width="14"/><path d="M${x} 24 V200 M${x - 80} 110 H${x + 80}" stroke="#6A4838" stroke-width="10"/>`).join("");
  const wains = `<path d="M0 1060 H1080 V1410 H0 Z" fill="#4A3228"/>` + Array.from({ length: 6 }, (_, i) => `<path d="${rr(20 + i * 180, 1090, 140, 290, 14)}" fill="none" stroke="#6A4838" stroke-width="8"/>`).join("") + `<path d="M0 1056 H1080" stroke="#7A5A44" stroke-width="12"/>`;
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}`],
    t: [`linear-gradient(180deg, #1E2A62 0%, #3A3A7A 50%, #8A5A7A 85%, #C8806A 100%)`, `${starsAt(12, 30, 230)}${hills(1260, "#4A3A6A", "#3A2E58")}${cobbles(1402, "#4A3A3A", "#6E5A50")}`],
    f: [`linear-gradient(180deg, #2E78BE 0%, #5AA2DA 55%, #9CD0EE 100%)`, `<path d="${circ(990, 110, 86)}" fill="#FFE27A" opacity=".9"/>${hills(1210, "#4E9A52", "#3E8A46")}<path d="M0 1330 Q540 1290 1080 1330 V1920 H0 Z" fill="#D8A83A"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M0 ${1380 + i * 90} Q540 ${1350 + i * 90} 1080 ${1380 + i * 90}" fill="none" stroke="#B8882A" stroke-width="8"/>`).join("")}`],
    a: [`linear-gradient(180deg, #3E2434 0%, #4E2E40 100%)`, `${planks(1390, "#8A5430", "#5E3418")}`],
    c: [`linear-gradient(180deg, #2E2026 0%, #3E2A2C 100%)`, `${arches}${wains}${planks(1410, "#7A4A28", "#4E2C14")}`],
    m: [`linear-gradient(180deg, #163A44 0%, #1E4A54 100%)`, `${planks(1360, "#8A5430", "#5E3418")}`],
    p: [`linear-gradient(180deg, #2A70B4 0%, #4E96D2 55%, #8EC6E8 100%)`, `<path d="${circ(90, 110, 80)}" fill="#FFE27A" opacity=".85"/>${hills(1220, "#4E9A52", "#3E8A46")}`],
    d: [`linear-gradient(180deg, #4A2A24 0%, #6A3A2A 55%, #8A4E30 100%)`, `${rays(0.06, 1950)}${hills(1240, "#3A2A2A", "#2A1E22")}`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 45%, #3A2A6A 0%, #2A1E52 60%, #1A143A 100%)`, `<path d="${circ(940, 130, 72)}" fill="#FFF3C8" opacity=".9"/><path d="${circ(970, 112, 60)}" fill="#2A1E52" opacity=".9"/>${starsAt(16, 30, 240)}<path d="M0 1400 H1080 V1920 H0 Z" fill="#140F2E"/>`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["t", "c02", "c03"], ["f", "c03", "c04"], ["a", "c04", "c05"], ["c", "c05", "c09"], ["m", "c09", "c10"], ["t", "c10", "c11"], ["c", "c11", "c12"],
    ["p", "c12", "c13"], ["d", "c13", "c14"], ["n", "c14", "c15"], ["a", "c15", "c16"]];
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
// ---------- Klotz gag (Folge 42): the little lawyer's wig his hand puts on, the raised finger, a mini rat behind his back ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const WIG_T = f2(C.c06[0] + 0.3);    // "einen ANWALT.": his visible left hand brings the wig up beside his head and puts it on (above his brows)
const FING_T = f2(C.c08[0] + 0.05);  // "Der Anwalt sagt:": he raises his index finger like the lawyer
const RAT_T = f2(C.c14[0] + 0.3);    // "KATZEN!": a mini rat jumps up BEHIND his back and peeks over his shoulder, trembling
const DROP_T = f2(C.c16[0] + 1.3);   // before the loop: the wig hops off and falls behind him out of the picture, the mini rat sinks behind him
const SOFT_T = f2(LOOPK - 0.5);      // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[WIG_T, f2(WIG_T + 1.25)]], R: [] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "wow"], [C.c04[0], "shock"], [C.c05[0], "curious"], [C.c06[0], "impressed"], [f2(WIG_T + 0.25), "up"], [f2(WIG_T + 1.0), "happy"],
  [C.c07[0], "worried"], [FING_T, "point"], [C.c09[0], "surprised"], [C.c10[0], "wow"], [C.c11[0], "stare"], [C.c12[0], "curious"], [C.c13[0], "worried"],
  [C.c14[0], "shock"], [C.c15[0], "happy"], [C.c16[0], "curious"], [DROP_T, "up"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the wig: viewBox 280 x 140 in body units, its box origin at body (10, -4); seated, its left curl (local 20 104 = body 30 100) is where the hand holds it
const WIGB = { l: f1(10 * U), t: f1(-4 * U), w: f1(280 * U), h: f1(140 * U) };
const HC = [30, 100], HA = [-10, -40], HB = [14, -20], HW = [-40, 110];       // hand: seated curl, raised beside his head, above his head
const off = (H) => [f1((H[0] - HC[0]) * U), f1((H[1] - HC[1]) * U)]; // wig offset (px) when the hand is at H
const WIGSV = (p) => SV(280, 140, `${[[20, 70], [20, 98], [20, 126], [260, 70], [260, 98], [260, 126]].map(([x, y]) => `<path d="${circ(x, y, 16)}" fill="#fff" stroke="#3A3F5A" stroke-width="5"/><path d="M${x - 8} ${y - 2} Q${x} ${y - 10} ${x + 8} ${y - 2}" fill="none" stroke="#C8CEDE" stroke-width="4" stroke-linecap="round"/>`).join("")}
  <path d="M36 78 Q30 14 140 8 Q250 14 244 78 Q212 50 140 50 Q68 50 36 78 Z" fill="#fff" stroke="#3A3F5A" stroke-width="6" stroke-linejoin="round"/>
  ${[[72, 36], [104, 24], [140, 20], [176, 24], [208, 36]].map(([x, y]) => `<path d="M${x - 14} ${y + 6} Q${x} ${y - 10} ${x + 14} ${y + 6}" fill="none" stroke="#C8CEDE" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M60 52 Q100 40 140 40 Q180 40 220 52" fill="none" stroke="#E2E6F0" stroke-width="6" stroke-linecap="round"/>`);
// the mini rat behind his back (peeks over his right shoulder): 96 x 96 px
const MRAT = { l: 168, t: -34, w: 96, h: 96 };
let gag = "";
{
  EXEMPT["k-wig"] = [[WIG_T, f2(DROP_T + 0.3)]];
  EXEMPT["k-wigb"] = [[DROP_T, f2(DROP_T + 1.0)]];
  EXEMPT["k-rat"] = [[RAT_T, f2(DROP_T + 1.0)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-m1", "#k-m2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-g2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const wmv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo("#k-wig", { x: ${off(A)[0]}, y: ${off(A)[1]} }, { x: ${off(B)[0]}, y: ${off(B)[1]}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const H0 = handAt("L", moodAt(WIG_T - 0.01).aL, 1), HE = handAt("L", moodAt(WIG_T + 1.3).aL, 1);
  gag += `      // (${WIG_T}) his left hand (front arm copy) comes up beside his head; the wig appears IN the hand there, goes over his head and down onto it
      tl.set("#k-armL", { opacity: 0 }, ${WIG_T}); tl.set("#k-afL2", { opacity: 1 }, ${WIG_T});
      // the wig is IN his hand from the first frame: held at its left curl (transform origin), small while the hand is low and
      // grows to full size on the way up; the hand swings out to his left (HW) so the wig never passes over his face
      tl.set("#k-wig", { opacity: 1, transformOrigin: "${f1(20 / 280 * 100)}% ${f1(104 / 140 * 100)}%", x: ${off(H0)[0]}, y: ${off(H0)[1]}, scale: 0.3, rotation: -90 }, ${WIG_T});
${mv(H0, HW, WIG_T, 0.15, "power1.in")}${wmv(H0, HW, WIG_T, 0.15, "power1.in")}${mv(HW, HA, f2(WIG_T + 0.15), 0.15, "power1.out")}${wmv(HW, HA, f2(WIG_T + 0.15), 0.15, "power1.out")}      tl.to("#k-wig", { scale: 1, duration: 0.3, ease: "power1.in" }, ${WIG_T});
      // held upright (rotated -90: it points up and out, away from his face) until the hand is above his brows, then it tips over
      tl.to("#k-wig", { rotation: 0, duration: 0.15, ease: "power1.inOut" }, ${f2(WIG_T + 0.15)});
      tl.set("#k-wig", { transformOrigin: "50% 60%" }, ${f2(WIG_T + 0.4)});
${mv(HA, HB, f2(WIG_T + 0.45), 0.22)}${wmv(HA, HB, f2(WIG_T + 0.45), 0.22)}${mv(HB, HC, f2(WIG_T + 0.67), 0.22, "power2.in")}${wmv(HB, HC, f2(WIG_T + 0.67), 0.22, "power2.in")}      tl.to("#k-wig", { keyframes: { scaleY: [1, 0.9, 1.03, 1] }, duration: 0.2, ease: "none" }, ${f2(WIG_T + 0.89)});
${mv(HC, HE, f2(WIG_T + 0.95), 0.28)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(WIG_T + 1.24)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(WIG_T + 1.3).aL} }, ${f2(WIG_T + 1.24)});
      // (${FING_T}) he raises his LEFT arm (open side of the frame, away from the edge): about 20 % longer while raised
      // (arm rect 84 -> 101 units, hand and finger move along), the index finger clearly set off (white outline), a short wag
      tl.set("#k-fing", { opacity: 1 }, ${f2(FING_T + 0.25)}); tl.set("#k-fing", { opacity: 0 }, ${f2(C.c09[0] + 0.05)});
      tl.to("#k-armLr", { attr: { height: 101 }, duration: 0.2, ease: "power2.out" }, ${f2(FING_T + 0.1)}); tl.to("#k-handL", { y: 17, duration: 0.2, ease: "power2.out" }, ${f2(FING_T + 0.1)});
      tl.to("#k-armLr", { attr: { height: 84 }, duration: 0.15, ease: "power2.in" }, ${f2(C.c09[0] + 0.02)}); tl.to("#k-handL", { y: 0, duration: 0.15, ease: "power2.in" }, ${f2(C.c09[0] + 0.02)});
      tl.to("#k-armL", { keyframes: { rotation: [135, 142, 135, 142, 135] }, duration: 0.8, ease: "none" }, ${f2(FING_T + 0.45)});
      // (${RAT_T}) KATZEN: the mini rat jumps up behind his back and peeks over his right shoulder, trembling
      tl.fromTo("#k-rat", { opacity: 0, y: 150, scale: 0.7 }, { opacity: 1, y: -24, scale: 1, duration: 0.22, ease: "power2.out", immediateRender: false }, ${RAT_T});
      tl.to("#k-rat", { y: 0, duration: 0.15, ease: "power2.in" }, ${f2(RAT_T + 0.22)});
      tl.to("#k-rat", { keyframes: { x: [0, -3, 3, -3, 3, 0] }, duration: 0.5, ease: "none", repeat: ${Math.floor((DROP_T - RAT_T - 0.5) / 0.5) - 1} }, ${f2(RAT_T + 0.4)});
      // (${DROP_T}) the wig hops off his head and falls BEHIND him (back copy in the clip box that ends at his feet line), the rat sinks behind him
      tl.to("#k-wig", { y: -24, rotation: -8, duration: 0.18, ease: "power2.out" }, ${DROP_T});
      tl.set("#k-wig", { opacity: 0 }, ${f2(DROP_T + 0.18)}); tl.set("#k-wigb", { opacity: 1, y: -24, rotation: -8 }, ${f2(DROP_T + 0.18)});
      tl.to("#k-wigb", { y: 420, x: 30, rotation: 30, duration: 0.6, ease: "power2.in" }, ${f2(DROP_T + 0.18)});
      tl.set("#k-wigb", { opacity: 0 }, ${f2(DROP_T + 0.8)});
      tl.to("#k-rat", { keyframes: { y: [0, -18, 300], x: [0, 0, -60], scale: [1, 1, 0.6] }, duration: 0.7, ease: "power1.in" }, ${f2(DROP_T + 0.1)});
      tl.set("#k-rat", { opacity: 0 }, ${f2(DROP_T + 0.85)});
`;
}
export const KLOTZ_INFO = { WIG_T, FING_T, RAT_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-wig", "#k-wigb", "#k-rat"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afL2", { opacity: 0 }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-wig", "#k-wigb"], { transformOrigin: "50% 60%" }); gsap.set("#k-rat", { transformOrigin: "50% 100%" });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK}); tl.set("#k-armLr", { attr: { height: 84 } }, ${LOOPK}); tl.set("#k-handL", { y: 0 }, ${LOOPK});
      tl.set("#k-afL2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his left arm for the wig gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched);
// drawn over everything, so the hand that holds the wig stays visible (it runs beside his face, never over his eyes)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afL2"><line id="k-m1" x1="48" y1="190" x2="48" y2="270" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/><line id="k-m2" x1="48" y1="190" x2="48" y2="270" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/>
    <circle id="k-g2" cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the wig: in front of his body, seated ABOVE his brows (cap on top of his head, the curls beside his face, never over his eyes)
const wigFront = `      <div id="k-wig" class="k-prop" style="left:${WIGB.l}px;top:${WIGB.t}px;width:${WIGB.w}px;height:${WIGB.h}px;">${WIGSV("k-wigf")}</div>`;
// the back copy of the wig and the mini rat sit BEHIND his body in a clip box that ends at his feet line (body y 250): when they sink
// they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: 660, h: f1(400 + 250 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        <div id="k-wigb" class="k-prop" style="left:${f1(WIGB.l - CLIPB.l)}px;top:${f1(WIGB.t - CLIPB.t)}px;width:${WIGB.w}px;height:${WIGB.h}px;">${WIGSV("k-wigbb")}</div>
        <div id="k-rat" class="k-prop" style="left:${f1(MRAT.l - CLIPB.l)}px;top:${f1(MRAT.t - CLIPB.t)}px;width:${MRAT.w}px;height:${MRAT.h}px;">${RATSV("k-rati", { scared: true, look: [-6, 2] })}</div>
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back wig and the mini
       rat BEHIND his body, the wig on his head in front, the front arm copy (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-wig, #k-wigb, #k-rat { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${wigFront}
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
  [0.0, "pop1", 0.2], [0.15, "ratsq", 0.09], [0.3, "boing", 0.1], [0.4, "twinkle", 0.08], [0.43, "knock", 0.1], [0.87, "knock", 0.09], [1.6, "hmm", 0.08], [1.73, "knock", 0.09], [2.17, "knock", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.08, "plop", 0.1], [c("c02") + 0.2, "plop", 0.09], [c("c02") + 0.3, "ding", 0.06], [c("c02") + 0.35, "pop1", 0.1],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.3, "ratsq", 0.08], ...[0, 1, 2, 3, 4, 5, 6].map((j) => [c("c03") + 0.35 + j * 0.2, "munch", 0.08]),
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "unroll", 0.14], [c("c04") + 0.25, "pop2", 0.1], [c("c04") + 0.62, "seal", 0.16], [c("c04") + 0.75, "tremble", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.95, "knock", 0.11], [c("c05") + 2.05, "knock", 0.1], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [c("c05") + 0.2 + i * 0.25, i % 2 ? "tock" : "tick", 0.04]),
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "step", 0.12], [c("c06") + 0.15, "step", 0.11], [c("c06") + 0.3, "step", 0.1], [c("c06") + 0.32, "glow", 0.08], [WIG_T, "plop", 0.11], [WIG_T + 0.89, "wigpuff", 0.12],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.12], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [c("c07") + 0.2 + i * 0.25, i % 2 ? "tock" : "tick", 0.07]), [c("c07") + 0.5, "hmm", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop1", 0.14], [c("c08") + 0.2, "shine", 0.08], [FING_T + 0.1, "blip", 0.08], [c("c08") + 0.5, "sparkle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "unroll", 0.1], ...[0, 2, 4, 6].map((i) => [c("c09") + 0.1 + i * 0.07, "ratsq", 0.05]), [c("c09") + 0.7, "pop2", 0.09], [c("c09") + 0.8, "pop2", 0.08], [c("c09") + 0.95, "hmm", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop1", 0.12], [c("c10") + 0.25, "handbell", 0.12], [c("c10") + 0.35, "ding", 0.06], [c("c10") + 1.25, "handbell", 0.09],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.12], [c("c11") + 0.45, "boing", 0.1], [c("c11") + 0.95, "knock", 0.1], [c("c11") + 1.25, "hmm", 0.08], [c("c11") + 2.05, "knock", 0.09],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.14], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [c("c12") + 0.3 + i * 0.16, "patter", 0.07]),
  [c("c13") - 0.05, "whoosh2", 0.2], [c("c13"), "alarm", 0.1], [c("c13") + 0.24, "boing", 0.09],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.18], [c("c14") + 0.1, "grr", 0.14], [c("c14") + 0.3, "tremble", 0.09], [RAT_T, "jump", 0.08], [RAT_T + 0.2, "ratsq", 0.1],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.12], [c("c15") + 0.72, "box", 0.12], [c("c15") + 0.76, "poof", 0.12], [c("c15") + 0.85, "knock", 0.07], [c("c15") + 1.2, "sigh", 0.07],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.16], [c("c16") + 0.15, "ratsq", 0.08], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [DROP_T, "wigpuff", 0.09], [DROP_T + 0.2, "fall", 0.08],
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
