// ================= backgrounds (eleven looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// H deep blue with soft rays and a few stars at the very top (hook, frage, loop); M supermarket (ceiling lamps at the very top, tiled floor
// from y 1420); L kitchen (wall tiles low, counter); G windowsill (window frame at the very top, table); P plantation (sun in the top corner,
// hills and ground low); O office (baseboard, floor); W water (waves low); Q gloomy plantation (grey-green); R 1950s (diamond border at the
// very top, red-cream checker floor); Z purple rays (punchline); K green rays (check mark) =================
{
  const R = mulberry32(4141);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  const checker = (y0, a, b, s = 90) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${a}"/>` + Array.from({ length: Math.ceil(1080 / s) * Math.ceil((1920 - y0) / s) }, (_, i) => { const c = i % Math.ceil(1080 / s), r = Math.floor(i / Math.ceil(1080 / s)); return (c + r) % 2 ? `<path d="M${c * s} ${y0 + r * s} h${s} v${s} h-${s} Z" fill="${b}"/>` : ""; }).join("");
  const lamps = [140, 540, 940].map((x) => `<path d="M${x - 110} 0 H${x + 110} V40 Q${x} 70 ${x - 110} 40 Z" fill="#DDEFEA" opacity=".55"/><path d="M${x - 90} 40 H${x + 90}" stroke="#fff" stroke-width="10" opacity=".5"/>`).join("");
  const tiles = (y0, y1, line) => Array.from({ length: Math.floor((y1 - y0) / 80) + 1 }, (_, i) => `<path d="M0 ${y0 + i * 80} H1080" stroke="${line}" stroke-width="4"/>`).join("") + Array.from({ length: 14 }, (_, i) => `<path d="M${i * 80} ${y0} V${y1}" stroke="${line}" stroke-width="4"/>`).join("");
  const hills = (y, c1, c2) => `<path d="M0 ${y + 40} Q180 ${y - 60} 380 ${y + 20} Q560 ${y - 80} 760 ${y + 10} Q920 ${y - 50} 1080 ${y + 20} V1920 H0 Z" fill="${c1}"/><path d="M0 ${y + 140} Q270 ${y + 60} 540 ${y + 130} Q810 ${y + 70} 1080 ${y + 130} V1920 H0 Z" fill="${c2}"/>`;
  const waves = (y0) => Array.from({ length: 6 }, (_, i) => { const y = y0 + i * 110; let d = `M0 ${y}`; for (let x = 0; x < 1080; x += 120) d += ` Q${x + 30} ${y - 22} ${x + 60} ${y} Q${x + 90} ${y + 22} ${x + 120} ${y}`; return `<path d="${d}" fill="none" stroke="#9FD8FF" stroke-width="6" opacity="${(0.32 - i * 0.04).toFixed(2)}"/>`; }).join("");
  const diamonds = Array.from({ length: 12 }, (_, i) => `<path d="M${i * 96 + 48} 150 L${i * 96 + 96} 200 L${i * 96 + 48} 250 L${i * 96} 200 Z" fill="${CREAM}" opacity=".3"/>`).join("");
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}`],
    m: [`linear-gradient(180deg, #1E4E54 0%, #24606A 60%, #2C6E76 100%)`, `${lamps}<path d="M0 1414 H1080 V1428 H0 Z" fill="#163C42"/>${checker(1428, "#EADFC4", "#2E8A8E")}`],
    l: [`linear-gradient(180deg, #23384E 0%, #2A4660 100%)`, `${tiles(1080, 1400, "#34587A")}<path d="M0 1400 H1080 V1440 H0 Z" fill="#C8A47A"/><path d="M0 1440 H1080 V1920 H0 Z" fill="#7A5A3E"/>`],
    g: [`linear-gradient(180deg, #4A3A30 0%, #5A463A 100%)`, `<path d="M120 0 V230 H960 V0" fill="#7FB2D8" opacity=".5"/><path d="M120 0 V230 H960 V0 M540 0 V230" fill="none" stroke="#E8DCC8" stroke-width="18" opacity=".7"/><path d="M0 1400 H1080 V1440 H0 Z" fill="${WOODL}"/><path d="M0 1440 H1080 V1920 H0 Z" fill="${WOOD}"/>`],
    p: [`linear-gradient(180deg, #2A6AAE 0%, #4A8ACA 55%, #8AC0E0 100%)`, `<path d="${circ(1000, 110, 90)}" fill="#FFE27A" opacity=".85"/>${hills(1200, "#3E8E4A", "#2E7A3C")}`],
    o: [`linear-gradient(180deg, #34385A 0%, #3E4468 100%)`, `<path d="M0 1380 H1080 V1410 H0 Z" fill="#5A6088"/><path d="M0 1410 H1080 V1920 H0 Z" fill="#262A44"/>`],
    w: [`linear-gradient(180deg, #123A66 0%, #1A4E80 55%, #22689A 100%)`, `${waves(1300)}`],
    q: [`linear-gradient(180deg, #3A4A48 0%, #4A5C56 60%, #5A6A5E 100%)`, `${hills(1240, "#3E5A40", "#2E4832")}`],
    r: [`linear-gradient(180deg, #1E5A5E 0%, #246A6C 100%)`, `${diamonds}${checker(1400, "#E8DCC0", "#C8453C", 96)}`],
    z: [`radial-gradient(ellipse 70% 50% at 50% 45%, #5A2E84 0%, #42206A 60%, #2E164E 100%)`, `${rays(0.07, 1950)}`],
    k: [`radial-gradient(ellipse 70% 50% at 50% 45%, #1E7A4A 0%, #16603A 60%, #0E4428 100%)`, `${rays(0.07, 1950)}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["m", "c02", "c05"], ["l", "c05", "c07"], ["g", "c07", "c08"], ["p", "c08", "c09"], ["o", "c09", "c10"], ["w", "c10", "c11"], ["q", "c11", "c12"],
    ["r", "c12", "c14"], ["z", "c14", "c15"], ["k", "c15", "c16"]];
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
      gsap.set([${sw.map(([k]) => `"#bg-${k}"`).join(", ")}], { opacity: 0 });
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
// ---------- Klotz gag (Folge 41): the banana he peels, two clone mini bananas behind him ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const PEEL_T = f2(C.c08[0] + 0.3);   // "neue Pflanzen aus ABLEGERN": his visible left hand brings a banana up beside him and peels it
const MINI_T = f2(C.c09[0] + 0.35);  // "Jede ist eine KOPIE.": two identical mini bananas with Klotz eyes pop up BEHIND him (left and right)
const DROP_T = f2(C.c16[0] + 1.25);  // before the loop: the banana with its peel drops out of the picture (left of his feet), the minis sink behind him
const SOFT_T = f2(LOOPK - 0.5);      // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[PEEL_T, f2(DROP_T + 0.5)]], R: [] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "wow"], [C.c04[0], "impressed"], [C.c05[0], "curious"], [C.c06[0], "stare"], [C.c07[0], "worried"],
  [C.c08[0], "impressed"], [f2(PEEL_T + 0.55), "peel"], [f2(PEEL_T + 1.3), "happy"], [C.c09[0], "wow"], [f2(MINI_T + 0.35), "happy"], [C.c10[0], "worried"],
  [C.c11[0], "shock"], [C.c12[0], "surprised"], [C.c13[0], "happy"], [C.c14[0], "peel"], [f2(C.c14[0] + 0.9), "wow"], [C.c15[0], "happy"], [C.c16[0], "curious"],
  [DROP_T, "down"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the held banana: viewBox 100 x 220 drawn at 0.8 (80 x 176 px); the hand holds it at its bottom (viewBox 50, 200 = box px 40, 160)
const HB = [-50, 172], HB2 = [-50, 162];
const BANB = { w: 80, h: 176 }; BANB.l = f1(HB[0] * U - 40); BANB.t = f1(HB[1] * U - 160);
// the minis: viewBox 110 x 220 drawn at 0.6 (66 x 132 px), behind his top corners (eyes above his head line)
const MINB = { w: 66, h: 132, t: -62, lL: -12, lR: 196 };
let gag = "";
{
  EXEMPT["k-ban"] = [[PEEL_T, f2(DROP_T + 1.0)]];
  for (const id of ["k-mL", "k-mR"]) EXEMPT[id] = [[MINI_T, f2(DROP_T + 1.0)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-m1", "#k-m2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-g2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const H0 = handAt("L", moodAt(PEEL_T - 0.01).aL, 1), HE = handAt("L", moodAt(DROP_T + 0.6).aL, 1);
  const flip = (i, t) => `      tl.fromTo("#k-ban-f${i}", { scaleY: -1 }, { scaleY: 1, duration: 0.16, ease: "power2.in", immediateRender: false }, ${t});
${mv(HB, HB2, f2(t - 0.06), 0.08, "power2.out")}${mv(HB2, HB, f2(t + 0.02), 0.12)}      tl.to("#k-ban", { keyframes: { y: [0, ${f1((HB2[1] - HB[1]) * U)}, 0], rotation: [0, ${i === 1 ? 6 : -6}, 0] }, duration: 0.2, ease: "none" }, ${f2(t - 0.06)});
`;
  gag += `      // (${PEEL_T}) his left hand (front arm copy) comes out beside him, the banana appears IN the hand and he peels it strip by strip
      tl.set("#k-armL", { opacity: 0 }, ${PEEL_T}); tl.set("#k-afL2", { opacity: 1 }, ${PEEL_T});
${mv(H0, HB, PEEL_T, 0.3)}      tl.set("#k-ban", { opacity: 1 }, ${f2(PEEL_T + 0.3)});
      tl.fromTo("#k-ban", { scale: 0.6 }, { scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, ${f2(PEEL_T + 0.3)});
      tl.set("#k-ban-cv", { opacity: 0 }, ${f2(PEEL_T + 0.6)});
${flip(0, f2(PEEL_T + 0.6))}${flip(1, f2(PEEL_T + 0.85))}${flip(2, f2(PEEL_T + 1.1))}      // (${MINI_T}) KOPIE: two identical mini bananas pop up behind his head, left and right
      tl.fromTo("#k-mL", { opacity: 0, y: 60, scale: 0.5 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(1.8)", immediateRender: false }, ${MINI_T});
      tl.fromTo("#k-mR", { opacity: 0, y: 60, scale: 0.5 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(1.8)", immediateRender: false }, ${f2(MINI_T + 0.12)});
      tl.to(["#k-mL", "#k-mR"], { keyframes: { rotation: [0, -6, 0, 6, 0] }, duration: 1.2, ease: "sine.inOut", repeat: ${Math.floor((DROP_T - MINI_T - 0.5) / 1.2) - 1} }, ${f2(MINI_T + 0.4)});
      // (${DROP_T}) the hand lets go: the banana with its peel drops straight down out of the picture (left of his feet, never in front of them)
      tl.to("#k-ban", { y: 620, rotation: -25, duration: 0.55, ease: "power2.in" }, ${DROP_T});
      tl.set("#k-ban", { opacity: 0 }, ${f2(DROP_T + 0.56)});
${mv(HB, HE, f2(DROP_T + 0.1), 0.3)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(DROP_T + 0.42)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(DROP_T + 0.6).aL} }, ${f2(DROP_T + 0.42)});
      // the minis hop and then sink BEHIND him (towards his middle, smaller; clipped at his feet line)
      tl.to("#k-mL", { keyframes: { y: [0, -24, 330], x: [0, 0, 100], scale: [1, 1, 0.5] }, duration: 0.75, ease: "power1.in" }, ${f2(DROP_T + 0.15)});
      tl.to("#k-mR", { keyframes: { y: [0, -24, 330], x: [0, 0, -100], scale: [1, 1, 0.5] }, duration: 0.75, ease: "power1.in" }, ${f2(DROP_T + 0.25)});
      tl.set(["#k-mL", "#k-mR"], { opacity: 0 }, ${f2(DROP_T + 1.0)});
`;
}
export const KLOTZ_INFO = { PEEL_T, MINI_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-ban", "#k-mL", "#k-mR"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afL2", { opacity: 0 });
      gsap.set(["#k-ban-f0", "#k-ban-f1", "#k-ban-f2"], { svgOrigin: "50 112", scaleY: -1 }); gsap.set("#k-ban-cv", { opacity: 1 }); gsap.set("#k-ban", { transformOrigin: "50% 91%" }); gsap.set(["#k-mL", "#k-mR"], { transformOrigin: "50% 100%" });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set(["#k-ban-f0", "#k-ban-f1", "#k-ban-f2"], { scaleY: -1 }, ${LOOPK}); tl.set("#k-ban-cv", { opacity: 1 }, ${LOOPK});
      tl.set("#k-afL2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his left arm for the banana gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched);
// drawn over everything, so the hand that holds the banana stays visible
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afL2"><line id="k-m1" x1="48" y1="190" x2="48" y2="270" stroke="#7A2E00" stroke-width="46" stroke-linecap="round"/><line id="k-m2" x1="48" y1="190" x2="48" y2="270" stroke="#F06A0C" stroke-width="34" stroke-linecap="round"/>
    <circle id="k-g2" cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the banana: in front of him but only BESIDE him (left of his body, beside his head; never in front of his face); the hand is drawn over it
const banFront = `      <div id="k-ban" class="k-prop" style="left:${BANB.l}px;top:${BANB.t}px;width:${BANB.w}px;height:${BANB.h}px;">${HELDB("k-ban")}</div>`;
// the minis sit BEHIND his body in a clip box that ends at his feet line (body y 250): when they sink they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: 660, h: f1(400 + 250 * U) };
const miniBack = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
${["L", "R"].map((s) => `        <div id="k-m${s}" class="k-prop" style="left:${f1(MINB["l" + s] - CLIPB.l)}px;top:${f1(MINB.t - CLIPB.t)}px;width:${MINB.w}px;height:${MINB.h}px;">${MINIB("k-m" + s + "i")}</div>`).join("\n")}
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the minis BEHIND his body,
       the banana beside him on the left, the front arm copy (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-ban, #k-mL, #k-mR { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${miniBack}
      <div id="k-body">
${klotzSvg}
      </div>
${banFront}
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.7, "clone", 0.1], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "plop", 0.1], [c("c02") + 0.2, "plop", 0.09], [c("c02") + 0.5, "shine", 0.07],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.4, "glow", 0.12], [c("c03") + 0.6, "pop2", 0.12],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "swing", 0.1], [c("c04") + 0.4, "sparkle", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.05, "slide", 0.1], [c("c05") + 0.3, "hmm", 0.09],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [c("c06") + 0.25 + i * 0.06, "tick", 0.05]), [c("c06") + 0.8, "nope", 0.12],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], [c("c07") + 0.4, "drip", 0.1], [c("c07") + 0.9, "drip", 0.09], [c("c07") + 1.4, "drip", 0.08], [c("c07") + 0.7, "hmm", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.14], [c("c08") + 0.35, "grow", 0.1], [PEEL_T + 0.3, "pop1", 0.1], [PEEL_T + 0.6, "peelb", 0.12], [PEEL_T + 0.85, "peelb", 0.11], [PEEL_T + 1.1, "peelb", 0.11],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09") + 0.1, "copier", 0.12], [c("c09") + 0.35, "pop2", 0.1], [c("c09") + 0.73, "pop2", 0.1], [c("c09") + 1.11, "pop2", 0.1], [MINI_T, "clone", 0.12], [MINI_T + 0.12, "boing", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "reel", 0.12], [c("c10") + 0.45, "alarm", 0.06], [c("c10") + 0.6, "pop2", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.05, "poof", 0.12], [c("c11") + 0.95, "wilt", 0.12], [c("c11") + 1.2, "sigh", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.14], [c("c12") + 0.1, "poof", 0.11], [c("c12") + 1.0, "wilt", 0.11], [c("c12") + 1.3, "sigh", 0.07],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13"), "pop2", 0.14], [c("c13") + 0.3, "windchime", 0.08], [c("c13") + 1.4, "giggle", 0.06],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.18], [c("c14") + 0.05, "tada", 0.12], [c("c14") + 0.3, "boing", 0.1], [c("c14") + 0.4, "sparkle", 0.08],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "ding", 0.14], [c("c15") + 0.1, "chime", 0.07], [c("c15") + 0.2, "slide", 0.1], [c("c15") + 0.45, "boing", 0.07], [c("c15") + 0.9, "tick", 0.06],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.16], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [DROP_T, "fall", 0.08], [DROP_T + 0.2, "boing", 0.08],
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
