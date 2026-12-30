// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain sky or wall):
// H deep night blue with soft rays, faint stars at the very top, distant blue mountains low and a dark meadow (hook, loop); A Swiss mountains by
// day (sun in the top corner, snowy peaks from y 1000 on, fir forest, meadow); W the same with a winding hiking trail; B a warm late-summer
// meadow under the mountains; L lab (dark teal wall, wooden desk planks low); Z purple glow; I deep blue with rays; S workshop (warm wood wall
// boards, plank floor); N teal glow; P burgundy glow; Q magenta glow (punchline); D sunny meadow; F evening trail. Floors are meadow, trail
// or planks, never a checkerboard. =================
{
  const R = mulberry32(4444);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  // a mountain range: peaks [x, top y] joined by valleys; snow caps on the high ones
  const range = (peaks, base, col, snow, shade) => { let d = `M-20 ${base}`; peaks.forEach(([x, y], i) => { const nx = peaks[i + 1] ? peaks[i + 1][0] : 1100; d += ` L${x} ${y} L${f1((x + nx) / 2)} ${f1(Math.max(y, peaks[i + 1] ? peaks[i + 1][1] : y) + 90)}`; }); d += ` L1100 ${base} Z`;
    const caps = snow ? peaks.filter(([, y]) => y < base - 150).map(([x, y]) => `<path d="M${x} ${y} L${x + 46} ${y + 62} L${x + 22} ${y + 54} L${x} ${y + 72} L${x - 20} ${y + 52} L${x - 44} ${y + 60} Z" fill="${snow}"/>`).join("") : "";
    const sh = shade ? peaks.map(([x, y]) => `<path d="M${x} ${y} L${x + 70} ${base} L${x + 10} ${base} Z" fill="${shade}" opacity=".35"/>`).join("") : "";
    return `<path d="${d}" fill="${col}"/>${sh}${caps}`; };
  const forest = (y, col, n = 22, h = 70) => Array.from({ length: n }, (_, i) => { const x = -20 + i * (1120 / (n - 1)) + (R() - 0.5) * 20, hh = h * (0.8 + R() * 0.4);
    return `<path d="M${f1(x)} ${f1(y - hh)} L${f1(x + hh * 0.38)} ${y + 6} L${f1(x - hh * 0.38)} ${y + 6} Z" fill="${col}"/>`; }).join("") + `<path d="M0 ${y} H1080 V${y + 40} H0 Z" fill="${col}"/>`;
  const meadow = (y0, c1, c2) => `<path d="M0 ${y0} Q540 ${y0 - 40} 1080 ${y0} V1920 H0 Z" fill="${c1}"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${y0 + 70 + i * 90} Q540 ${y0 + 36 + i * 90} 1080 ${y0 + 70 + i * 90}" fill="none" stroke="${c2}" stroke-width="10" opacity=".55"/>`).join("") +
    Array.from({ length: 26 }, () => { const x = 30 + R() * 1020, y = y0 + 60 + R() * (1900 - y0 - 80); return `<path d="M${f1(x)} ${f1(y)} l-6 -16 M${f1(x)} ${f1(y)} l0 -20 M${f1(x)} ${f1(y)} l6 -16" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>`; }).join("");
  const trail = (y0, col, edge) => `<path d="M520 ${y0} Q470 ${y0 + 120} 560 ${y0 + 240} Q660 ${y0 + 380} 420 1920 H860 Q900 ${y0 + 380} 680 ${y0 + 240} Q600 ${y0 + 120} 600 ${y0} Z" fill="${col}" stroke="${edge}" stroke-width="8"/>`;
  const boards = (base, seam) => `<path d="M0 0 H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${60 + i * 120} 0 V1920" stroke="${seam}" stroke-width="6"/>`).join("");
  // long floor boards: one seam per row at an irregular place (no brick or checkerboard pattern)
  const SEAMS = [180, 760, 430, 920, 300, 640, 120, 520, 860];
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/><path d="M${SEAMS[r % SEAMS.length]} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/><path d="M40 ${y + h * 0.5} H${SEAMS[r % SEAMS.length] - 40}" stroke="${seam}" stroke-width="2" opacity=".35"/>`; }).join("");
  const PK1 = [[60, 1030], [250, 1000], [430, 1060], [640, 1000], [850, 1040], [1040, 1010]], PK2 = [[150, 1130], [380, 1110], [600, 1150], [800, 1100], [1000, 1140]];
  const alps = (snow, c1, c2, sh) => `${range(PK1, 1300, c1, snow, sh)}${range(PK2, 1300, c2, snow, sh)}`;
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}${range(PK1.map(([x, y]) => [x, y + 80]), 1420, "#222A60", "#3A4488")}<path d="M0 1400 Q540 1370 1080 1400 V1920 H0 Z" fill="#16203E"/>`],
    a: [`linear-gradient(180deg, #2E7CC4 0%, #5AA6DE 55%, #A4D6F2 100%)`, `<path d="${circ(990, 110, 86)}" fill="#FFE27A" opacity=".9"/>${alps("#FFFFFF", "#7A8CB8", "#5E72A4", "#3E4E80")}${forest(1270, "#2E6A48", 24, 90)}${meadow(1320, "#5BB65A", "#3A8E44")}`],
    w: [`linear-gradient(180deg, #2E7CC4 0%, #5AA6DE 55%, #A4D6F2 100%)`, `<path d="${circ(110, 120, 80)}" fill="#FFE27A" opacity=".9"/>${alps("#FFFFFF", "#7A8CB8", "#5E72A4", "#3E4E80")}${forest(1260, "#2E6A48", 24, 80)}${meadow(1300, "#5BB65A", "#3A8E44")}${trail(1300, "#E6CFA0", "#C8AA74")}`],
    b: [`linear-gradient(180deg, #3A7AB8 0%, #7AB0D8 50%, #F2D49A 100%)`, `<path d="${circ(960, 120, 80)}" fill="#FFD86A" opacity=".9"/>${alps("#FFF6E8", "#8A88B0", "#6E6E9A", "#4A4A78")}${forest(1270, "#3A6A40", 24, 80)}${meadow(1310, "#8AB850", "#6A9A3A")}`],
    l: [`linear-gradient(180deg, #1E3A40 0%, #244448 100%)`, `${planks(1380, "#8A5430", "#5E3418")}`],
    z: [`radial-gradient(ellipse 70% 50% at 50% 50%, #5A2E7A 0%, #3A1E5A 60%, #22123A 100%)`, `${rays(0.05, 1000)}`],
    i: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2A3A8A 0%, #1E2A66 60%, #121A44 100%)`, `${rays(0.05)}${starsAt(10, 30, 220)}`],
    s: [`linear-gradient(180deg, #6A3E22 0%, #7A4A28 100%)`, `${boards("#6E4224", "#5A321A")}${planks(1400, "#A86A3A", "#6A4020", 70)}`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 50%, #1E6A6E 0%, #164E54 60%, #0E3036 100%)`, `${rays(0.06)}`],
    p: [`radial-gradient(ellipse 70% 50% at 50% 50%, #7A2A3A 0%, #5A1A2A 60%, #3A0E1A 100%)`, `${rays(0.05)}`],
    q: [`radial-gradient(ellipse 70% 50% at 50% 55%, #8A2A7A 0%, #5E1A5A 60%, #36103A 100%)`, `${rays(0.07, 1100)}`],
    d: [`linear-gradient(180deg, #3A8AD0 0%, #6AB4E6 55%, #B0DEF4 100%)`, `<path d="${circ(980, 120, 80)}" fill="#FFE27A" opacity=".9"/>${range(PK2, 1280, "#8AA0C8", "#FFFFFF", "#5A6E9E")}${meadow(1250, "#5BB65A", "#4A9E4A")}`],
    f: [`linear-gradient(180deg, #4A4A9A 0%, #9A6AA8 50%, #F0A870 100%)`, `${starsAt(6, 30, 200)}${alps("#F8E4E8", "#6A5A8E", "#54487A", "#3A3060")}${forest(1270, "#2E4A44", 24, 80)}${meadow(1300, "#4E8A50", "#3E7444")}${trail(1300, "#D8B890", "#B08A64")}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["a", "c02", "c03"], ["w", "c03", "c04"], ["b", "c04", "c06"], ["a", "c06", "c07"], ["l", "c07", "c08"], ["z", "c08", "c10"], ["i", "c10", "c11"],
    ["s", "c11", "c12"], ["n", "c12", "c13"], ["p", "c13", "c14"], ["q", "c14", "c15"], ["d", "c15", "c16"], ["f", "c16", "c17"]];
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
const KLOTZ_EXTRA = {};
// ---------- Klotz gag (Folge 44): a burr flies onto the side of his head and sticks there (above where an ear would be, never over his eyes);
// he plucks it off with his visible right hand and flicks it behind him; at the punchline he holds two hook-and-loop strips in his hands and
// claps them together above his head; before the loop the strips fall behind him out of the picture.
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const BURR_T = f2(C.c04[0] + 0.45);   // "KLETTEN!": the burr hits the side of his head and sticks
const PLUCK_T = f2(C.c05[0] + 0.35);  // "AUCH!": his right hand plucks it off, shows it, flicks it behind him
const CLAP_T = f2(C.c14[0] + 0.3);    // punchline: a strip in each hand, hands up, he claps them together above his head
const DROP_T = f2(C.c16[0] + 1.2);    // before the loop: he lets go, the strips fall behind him
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[CLAP_T, f2(DROP_T + 0.45)]], R: [[PLUCK_T, f2(PLUCK_T + 1.6)], [CLAP_T, f2(DROP_T + 0.45)]] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "happy"], [C.c04[0], "surprised"], [BURR_T, "up"], [C.c05[0], "up"], [f2(PLUCK_T + 1.05), "surprised"], [C.c06[0], "curious"],
  [C.c07[0], "look"], [C.c08[0], "wow"], [C.c09[0], "impressed"], [C.c10[0], "happy"], [C.c11[0], "curious"], [C.c12[0], "impressed"], [C.c13[0], "wow"],
  [C.c14[0], "happy"], [C.c15[0], "happy"], [C.c16[0], "curious"], [DROP_T, "down"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + 80 * dx), f1(py + 80 * dy)]; };
const mid = (A, B) => [f1((A[0] + B[0]) / 2), f1((A[1] + B[1]) / 2)];
const EXEMPT = {};
// props (body units): the burr 64 x 64, home = stuck on his head at BH; the strips 30 x 64, home = in his hands when closed above his head
const BW = 64, BH = [264, 80], SW = 48, SHH = 100;
const HCL = { L: [112, -20], R: [188, -20] }, HOP = { L: [56, -6], R: [244, -6] }, EL = { L: [-6, 124], R: [306, 124] };
const SOFF = { L: [14, -54], R: [-14, -54] }; // strip centre relative to the hand
const stripHome = (s) => [HCL[s][0] + SOFF[s][0], HCL[s][1] + SOFF[s][1]];
const offB = (P) => [f1((P[0] - BH[0]) * U), f1((P[1] - BH[1]) * U)];
const offS = (s, H) => { const h = stripHome(s); return [f1((H[0] + SOFF[s][0] - h[0]) * U), f1((H[1] + SOFF[s][1] - h[1]) * U)]; };
const offSP = (s, P) => { const h = stripHome(s); return [f1((P[0] - h[0]) * U), f1((P[1] - h[1]) * U)]; };
let gag = "";
{
  // arm copy with an elbow: upper arm pivot -> E, forearm E -> H, hand circle at H (lines and circle move by their attributes)
  const arm = (s, E0, H0, E1, H1, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-u${s}1", "#k-u${s}2"], { attr: { x2: ${E0[0]}, y2: ${E0[1]} } }, { attr: { x2: ${E1[0]}, y2: ${E1[1]} }, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo(["#k-f${s}1", "#k-f${s}2"], { attr: { x1: ${E0[0]}, y1: ${E0[1]}, x2: ${H0[0]}, y2: ${H0[1]} } }, { attr: { x1: ${E1[0]}, y1: ${E1[1]}, x2: ${H1[0]}, y2: ${H1[1]} }, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-h${s}", { attr: { cx: ${H0[0]}, cy: ${H0[1]} } }, { attr: { cx: ${H1[0]}, cy: ${H1[1]} }, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const straight = (s, H0, H1, t0, dd, ease) => arm(s, mid(PIV[s], H0), H0, mid(PIV[s], H1), H1, t0, dd, ease);
  const pmv = (sel, A, B, t0, dd, ease = "power2.inOut", extra = "") => `      tl.fromTo("${sel}", { x: ${A[0]}, y: ${A[1]} }, { x: ${B[0]}, y: ${B[1]}, ${extra}duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  // ---- the burr
  const START = [305, -150], G = [282, 112], G2 = [296, 40], GB = [232, 14], FALL = [160, 300];
  const bOf = (H) => [H[0] + BH[0] - G[0], H[1] + BH[1] - G[1]]; // burr centre while it is in his hand at H
  const HR0 = handAt("R", moodAt(PLUCK_T - 0.01).aR), HR1 = handAt("R", moodAt(PLUCK_T + 1.6).aR);
  EXEMPT["k-bur"] = [[f2(BURR_T - 0.35), f2(PLUCK_T + 1.0)]];
  EXEMPT["k-burb"] = [[f2(PLUCK_T + 0.9), f2(PLUCK_T + 1.4)]];
  gag += `      // (${BURR_T}) KLETTEN!: a burr flies in from above-right (never over his eyes) and sticks to the side of his head
      tl.set("#k-bur", { opacity: 1, x: ${offB(START)[0]}, y: ${offB(START)[1]}, scale: 0.6, rotation: 0 }, ${f2(BURR_T - 0.3)});
${pmv("#k-bur", offB(START), [0, 0], f2(BURR_T - 0.3), 0.3, "power2.in", "scale: 1, rotation: 540, ")}      tl.set("#k-bur", { rotation: 0 }, ${BURR_T});
      tl.to("#k-bur", { keyframes: { scaleX: [1, 1.25, 0.9, 1], scaleY: [1, 0.8, 1.08, 1] }, duration: 0.25, ease: "none" }, ${BURR_T});
      tl.to("#k-bur", { keyframes: { rotation: [0, 8, 0, -6, 0] }, duration: 0.8, ease: "none" }, ${f2(BURR_T + 0.3)});
      // (${PLUCK_T}) his right hand (front arm copy) reaches up beside his face to the burr, grabs it and pulls it off
      tl.set("#k-armR", { opacity: 0 }, ${PLUCK_T}); tl.set("#k-afR2", { opacity: 1 }, ${PLUCK_T});
${straight("R", HR0, HR0, PLUCK_T, 0.01, "none")}${straight("R", HR0, G, f2(PLUCK_T + 0.01), 0.3, "power2.out")}      tl.to("#k-bur", { keyframes: { scale: [1, 0.9, 1] }, duration: 0.12, ease: "none" }, ${f2(PLUCK_T + 0.3)});
${straight("R", G, G2, f2(PLUCK_T + 0.38), 0.25, "back.out(1.6)")}${pmv("#k-bur", [0, 0], offB(bOf(G2)), f2(PLUCK_T + 0.38), 0.25, "back.out(1.6)")}      tl.to("#k-bur", { keyframes: { rotation: [0, 15, 0, -15, 0] }, duration: 0.3, ease: "none" }, ${f2(PLUCK_T + 0.65)});
      // (${f2(PLUCK_T + 0.8)}) his hand carries it (still holding it) to the top of his head; at ${f2(PLUCK_T + 0.95)} he lets go and it drops
      // straight down BEHIND his body (back copy in the clip box, which ends inside the body above his feet), gone by ${f2(PLUCK_T + 1.3)}
${straight("R", G2, GB, f2(PLUCK_T + 0.8), 0.15, "power2.inOut")}${pmv("#k-bur", offB(bOf(G2)), offB(bOf(GB)), f2(PLUCK_T + 0.8), 0.15, "power2.inOut")}      tl.set("#k-bur", { opacity: 0 }, ${f2(PLUCK_T + 0.95)}); tl.set("#k-burb", { opacity: 1, x: ${offB(bOf(GB))[0]}, y: ${offB(bOf(GB))[1]}, rotation: 0 }, ${f2(PLUCK_T + 0.95)});
${pmv("#k-burb", offB(bOf(GB)), offB(FALL), f2(PLUCK_T + 0.95), 0.32, "power2.in", "rotation: 160, ")}      tl.set("#k-burb", { opacity: 0 }, ${f2(PLUCK_T + 1.3)});
${straight("R", GB, HR1, f2(PLUCK_T + 1.0), 0.3)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(PLUCK_T + 1.3)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(PLUCK_T + 1.6).aR} }, ${f2(PLUCK_T + 1.3)});
`;
  // ---- the strips
  const HL0 = handAt("L", moodAt(CLAP_T - 0.01).aL), HR2 = handAt("R", moodAt(CLAP_T - 0.01).aR);
  const HLE = handAt("L", moodAt(DROP_T + 0.45).aL), HRE = handAt("R", moodAt(DROP_T + 0.45).aR);
  EXEMPT["k-sh"] = [[CLAP_T, f2(DROP_T + 0.05)]]; EXEMPT["k-sl"] = [[CLAP_T, f2(DROP_T + 0.05)]];
  EXEMPT["k-shb"] = [[DROP_T, f2(DROP_T + 0.8)]]; EXEMPT["k-slb"] = [[DROP_T, f2(DROP_T + 0.8)]];
  const both = (fn) => fn("L", "#k-sh") + fn("R", "#k-sl");
  const NCL = 3, CY = 0.36, C0 = f2(CLAP_T + 0.32);
  let claps = "";
  const clapAt = (t, dOpen = 0.18) => both((s, sel) => `${arm(s, EL[s], HOP[s], EL[s], HCL[s], t, 0.1, "power2.in")}${pmv(sel, offS(s, HOP[s]), [0, 0], t, 0.1, "power2.in")}${arm(s, EL[s], HCL[s], EL[s], HOP[s], f2(t + 0.16), dOpen, "power2.out")}${pmv(sel, [0, 0], offS(s, HOP[s]), f2(t + 0.16), dOpen, "power2.out")}`);
  for (let i = 0; i < NCL; i++) claps += clapAt(f2(C0 + i * CY));
  const CEND = f2(C0 + NCL * CY);                  // hands open after the last clap; they close and hold the strips together
  const AGAIN = f2(C.c15[0] + 0.8);                // one more clap at "HUNDES!" (pulled open and pressed together: "ratsch")
  gag += `      // (${CLAP_T}) punchline: both arms switch to the front copies with an elbow; a strip grows in each hand from its first frame
      tl.set(["#k-armL", "#k-armR"], { opacity: 0 }, ${CLAP_T}); tl.set(["#k-afL2", "#k-afR2"], { opacity: 1 }, ${CLAP_T});
      tl.set("#k-sh", { opacity: 1, x: ${offS("L", HL0)[0]}, y: ${offS("L", HL0)[1]}, scale: 0.4, rotation: 0 }, ${CLAP_T});
      tl.set("#k-sl", { opacity: 1, x: ${offS("R", HR2)[0]}, y: ${offS("R", HR2)[1]}, scale: 0.4, rotation: 0 }, ${CLAP_T});
${arm("L", mid(PIV.L, HL0), HL0, EL.L, HOP.L, CLAP_T, 0.3, "power2.out")}${arm("R", mid(PIV.R, HR2), HR2, EL.R, HOP.R, CLAP_T, 0.3, "power2.out")}${pmv("#k-sh", offS("L", HL0), offS("L", HOP.L), CLAP_T, 0.3, "power2.out", "scale: 1, ")}${pmv("#k-sl", offS("R", HR2), offS("R", HOP.R), CLAP_T, 0.3, "power2.out", "scale: 1, ")}      // ${NCL} claps above his head (hands never over his eyes: the forearms come from the elbows outside his head)
${claps}${both((s, sel) => `${arm(s, EL[s], HOP[s], EL[s], HCL[s], CEND, 0.12, "power2.in")}${pmv(sel, offS(s, HOP[s]), [0, 0], CEND, 0.12, "power2.in")}`)}      tl.to(["#k-sh", "#k-sl"], { keyframes: { rotation: [0, -6, 0, 6, 0] }, duration: 0.8, ease: "none", repeat: ${Math.floor((AGAIN - CEND - 0.3) / 0.8) - 1} }, ${f2(CEND + 0.2)});
${both((s, sel) => `${arm(s, EL[s], HCL[s], EL[s], HOP[s], AGAIN, 0.18, "power2.out")}${pmv(sel, [0, 0], offS(s, HOP[s]), AGAIN, 0.18, "power2.out")}${arm(s, EL[s], HOP[s], EL[s], HCL[s], f2(AGAIN + 0.3), 0.1, "power2.in")}${pmv(sel, offS(s, HOP[s]), [0, 0], f2(AGAIN + 0.3), 0.1, "power2.in")}`)}      tl.to(["#k-sh", "#k-sl"], { keyframes: { y: [0, -6, 0] }, duration: 0.5, ease: "none", repeat: ${Math.floor((DROP_T - AGAIN - 0.5) / 0.5) - 1} }, ${f2(AGAIN + 0.45)});
      // (${DROP_T}) he lets go: the strips fall BEHIND him (back copies in the clip box), the hands go back down
      tl.set(["#k-sh", "#k-sl"], { opacity: 0 }, ${DROP_T}); tl.set("#k-shb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T}); tl.set("#k-slb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T});
${pmv("#k-shb", [0, 0], offSP("L", [140, 400]), DROP_T, 0.55, "power2.in", "rotation: -40, ")}${pmv("#k-slb", [0, 0], offSP("R", [160, 400]), DROP_T, 0.55, "power2.in", "rotation: 40, ")}      tl.set(["#k-shb", "#k-slb"], { opacity: 0 }, ${f2(DROP_T + 0.6)});
${arm("L", EL.L, HCL.L, EL.L, HOP.L, DROP_T, 0.14, "power2.out")}${arm("R", EL.R, HCL.R, EL.R, HOP.R, DROP_T, 0.14, "power2.out")}${arm("L", EL.L, HOP.L, mid(PIV.L, HLE), HLE, f2(DROP_T + 0.14), 0.28)}${arm("R", EL.R, HOP.R, mid(PIV.R, HRE), HRE, f2(DROP_T + 0.14), 0.28)}      tl.set(["#k-afL2", "#k-afR2"], { opacity: 0 }, ${f2(DROP_T + 0.44)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(DROP_T + 0.45).aL} }, ${f2(DROP_T + 0.44)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(DROP_T + 0.45).aR} }, ${f2(DROP_T + 0.44)});
`;
  gag += `      // claps: ${Array.from({ length: NCL }, (_, i) => f2(C0 + i * CY + 0.1)).join(", ")}, again ${f2(AGAIN + 0.4)}\n`;
  KLOTZ_EXTRA.CLAPS = [...Array.from({ length: NCL }, (_, i) => f2(C0 + i * CY + 0.1)), f2(CEND + 0.12), f2(AGAIN + 0.4)];
  KLOTZ_EXTRA.RIPS = [f2(PLUCK_T + 0.38), f2(AGAIN)];
}
export const KLOTZ_INFO = { BURR_T, PLUCK_T, CLAP_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-bur", "#k-burb", "#k-sh", "#k-sl", "#k-shb", "#k-slb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set(["#k-afL2", "#k-afR2"], { opacity: 0 }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set([${PROPIDS}], { transformOrigin: "50% 50%" });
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
      // the burr hits: a little squash
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.05, 1], scaleX: [1, 1.05, 0.98, 1] }, duration: 0.3, ease: "none" }, ${BURR_T});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && Math.abs(t - BURR_T) > 0.2) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-afL2", "#k-afR2"], { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms: upper arm (pivot -> elbow) and forearm (elbow -> hand) as lines, the hand a round circle (never stretched);
// drawn over everything, so the hands that hold the burr or the strips stay visible (beside his face or above his head, never over his eyes)
const armCopy = (s, P) => `<g id="k-af${s}2"><line id="k-u${s}1" x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${P[1] + 40}" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/><line id="k-f${s}1" x1="${P[0]}" y1="${P[1] + 40}" x2="${P[0]}" y2="${P[1] + 80}" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/>
    <line id="k-u${s}2" x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${P[1] + 40}" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/><line id="k-f${s}2" x1="${P[0]}" y1="${P[1] + 40}" x2="${P[0]}" y2="${P[1] + 80}" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/>
    <circle id="k-h${s}" cx="${P[0]}" cy="${P[1] + 80}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>`;
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  ${armCopy("L", PIV.L)}${armCopy("R", PIV.R)}</svg>`;
const STRIP = (kind) => SV(40, 84, `<path d="${rr(3, 3, 34, 78, 10)}" fill="${kind === "hook" ? HOOKC : LOOPC}" stroke="${K}" stroke-width="5"/>` + (kind === "hook"
  ? [18, 36, 54, 72].map((y, i) => `<path d="M${i % 2 ? 22 : 13} ${y + 5} V${y - 5} Q${i % 2 ? 22 : 13} ${y - 10} ${i % 2 ? 27 : 18} ${y - 10} Q${i % 2 ? 32 : 23} ${y - 10} ${i % 2 ? 32 : 23} ${y - 5}" fill="none" stroke="${HOOKD}" stroke-width="3.5" stroke-linecap="round"/>`).join("")
  : [16, 32, 48, 64].map((y, i) => `<path d="${ell(i % 2 ? 25 : 15, y, 6, 6.5)}" fill="none" stroke="${LOOPD}" stroke-width="3.5"/>`).join("")));
const pdiv = (id, c, w, h, svg, dl = 0, dt = 0) => `<div id="${id}" class="k-prop" style="left:${f1((c[0] - w / 2) * U - dl)}px;top:${f1((c[1] - h / 2) * U - dt)}px;width:${f1(w * U)}px;height:${f1(h * U)}px;">${svg}</div>`;
// the back copies sit BEHIND his body in a clip box whose bottom is his feet line (body y 324) and whose right edge is inside his right foot
// (body x 228): when they fall behind him they never show below or in front of his feet and never come out on his right side
const CLIPB = { l: -200, t: -400, w: f1(200 + 250 * U), h: f1(400 + 226 * U) }; // right/bottom edges inside the body (x 250, y 226): nothing shows between or in front of his feet
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pdiv("k-burb", BH, BW, BW, BURR(77), CLIPB.l, CLIPB.t)}
        ${pdiv("k-shb", stripHome("L"), SW, SHH, STRIP("hook"), CLIPB.l, CLIPB.t)}${pdiv("k-slb", stripHome("R"), SW, SHH, STRIP("loop"), CLIPB.l, CLIPB.t)}
      </div>`;
const frontProps = `      ${pdiv("k-bur", BH, BW, BW, BURR(77))}
      ${pdiv("k-sh", stripHome("L"), SW, SHH, STRIP("hook"))}${pdiv("k-sl", stripHome("R"), SW, SHH, STRIP("loop"))}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copies
       BEHIND his body, the burr and the strips in front, the front arm copies (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${frontProps}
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
  [0.0, "pop1", 0.2], [0.15, "woof", 0.14], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.3, "pant", 0.07], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.05, "cowbell", 0.08], [c("c02") + 0.25, "ding", 0.06], [c("c02") + 0.3, "pop1", 0.1], [c("c02") + 1.2, "chirp", 0.05],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.12], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [c("c03") + 0.1 + i * 0.25, i % 2 ? "patter" : "step", i % 2 ? 0.07 : 0.06]), [c("c03") + 0.6, "woof", 0.1], [c("c03") + 1.5, "chirp", 0.05],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "rustle", 0.1], ...Array.from({ length: 9 }, (_, i) => [c("c04") + 0.12 + i * 0.12, "tack", 0.06 + (i % 2) * 0.02]),
  [BURR_T - 0.3, "whoosh2", 0.12], [BURR_T, "tack", 0.16], [BURR_T + 0.02, "boing", 0.1], [c("c04") + 1.3, "pant", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop2", 0.12], ...Array.from({ length: 7 }, (_, i) => [c("c05") + 0.1 + i * 0.1, "tack", 0.06]), [PLUCK_T + 0.38, "ratsch", 0.09], [PLUCK_T + 0.95, "flick", 0.08], [PLUCK_T + 1.25, "plop", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop1", 0.12], [c("c06") + 0.3, "hmm", 0.09], [c("c06") + 0.5, "blip", 0.07], [c("c06") + 1.4, "hmm", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "click", 0.1], [c("c07") + 0.1, "zoom", 0.1], [c("c07") + 0.6, "ratchet", 0.07],
  [c("c08") - 0.05, "whoosh1", 0.16], [c("c08"), "zoom", 0.1], [c("c08") + 0.32, "grow", 0.08], [c("c08") + 0.35, "sparkle", 0.07], [c("c08") + 0.6, "twinkle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.16], [c("c09") + 0.1, "slide", 0.08], [c("c09") + 0.6, "tack", 0.12], [c("c09") + 0.62, "ratsch", 0.05], [c("c09") + 1.2, "ding", 0.06],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop2", 0.12], [c("c10") + 0.4, "ping", 0.12], [c("c10") + 0.5, "shine", 0.08], [c("c10") + 1.2, "sparkle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "knock", 0.08], ...[0, 1, 2, 3].map((i) => [c("c11") + 0.25 + i * 0.32, "flick", 0.07]), ...[0, 1, 2].map((i) => [c("c11") + 0.3 + i * 0.4, "stitch", 0.05]),
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "unroll", 0.12], [c("c12") + 0.15, "pop1", 0.1], [c("c12") + 0.85, "tack", 0.12], [c("c12") + 1.3, "ratsch", 0.1], [c("c12") + 1.6, "tack", 0.1],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13"), "paper", 0.1], [c("c13") + 0.1, "pop2", 0.1], [c("c13") + 0.62, "stamp", 0.16], [c("c13") + 0.7, "tada", 0.1],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.14], [c("c14") + 0.45, "zap", 0.06], [c("c14") + 0.5, "shine", 0.1], [c("c14") + 0.75, "pop1", 0.1],
  ...KLOTZ_EXTRA.CLAPS.map((t, i) => [t, "clap", i < 3 ? 0.14 : 0.1]), [KLOTZ_EXTRA.RIPS[1], "ratsch", 0.1], [PUNCH_T + 1.0, "sparkle", 0.07],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "woof", 0.14], [c("c15") + 0.15, "twinkle", 0.08], [c("c15") + 0.4, "pant", 0.07], [c("c15") + 1.2, "woof", 0.1],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.14], [c("c16") + 0.1, "rustle", 0.07], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07], [c("c16") + 1.5, "chirp", 0.05],
  [DROP_T + 0.05, "fall", 0.07], [DROP_T + 0.5, "plop", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.15, "woof", 0.1],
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
