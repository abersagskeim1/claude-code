// ================= backgrounds (eight looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// N a dusk street (stars only at the very top, roofs and chimneys low, two gas lanterns at the far edges, cobbles) (hook, frage, loop);
// W the cobbler's workshop (plank wainscot from y 1040, a shelf with shoes at the very top, floor boards); T the junk shop (shelf with
// junk at the very top, wainscot, floor); S a street in the afternoon (house fronts only low at the sides, cobbles from y 1250);
// R the town hall office (panels, tiled floor); P a stage (dark, curtains at the sides, low); Z deep blue with soft rays low;
// K royal purple with a gold band and a red carpet =================
{
  const R = mulberry32(4040);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const cobbles = (y0, base, dk) => { let s = `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>`, y = y0 + 8, h = 20, row = 0;
    while (y < 1920) { const w = h * 2.3, off = (row % 2) * (w / 2 + 3); for (let x = -off; x < 1080; x += w + 7) s += `<path d="${rr(f1(x), f1(y), f1(w), f1(h), f1(h * 0.42))}" fill="${dk}" opacity=".55"/>`; y += h + 7; h *= 1.13; row++; }
    return s; };
  const boards = (y0, base, line, n = 8) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: n }, (_, i) => `<path d="M0 ${f1(y0 + 30 + i * (i + 4) * 9)} H1080" stroke="${line}" stroke-width="5"/>`).join("");
  const planks = (y0, y1, base, line) => `<path d="M0 ${y0} H1080 V${y1} H0 Z" fill="${base}"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${i * 100 + 40} ${y0} V${y1}" stroke="${line}" stroke-width="5"/>`).join("") + `<path d="M0 ${y0} H1080" stroke="${line}" stroke-width="12"/>`;
  const panels = (y0, y1, base, frame) => `<path d="M0 ${y0} H1080 V${y1} H0 Z" fill="${base}"/><path d="M0 ${y0} H1080" stroke="${frame}" stroke-width="14"/>` + Array.from({ length: 5 }, (_, i) => `<path d="${rr(30 + i * 210, y0 + 40, 180, y1 - y0 - 80, 10)}" fill="none" stroke="${frame}" stroke-width="7"/>`).join("");
  const lamp = (x, y) => nest(x, y, 110, 476, 120, 520, LANTERN());
  const roofs = `<path d="M0 1320 V1210 L60 1160 L120 1210 V1180 H200 L260 1120 L320 1180 V1200 H400 V1150 L470 1100 L540 1150 V1190 H620 L680 1140 L740 1190 V1170 H820 L880 1120 L940 1170 V1200 H1000 L1040 1160 L1080 1190 V1320 Z" fill="#1A2046"/>
        <path d="M150 1180 V1130 H176 V1180 Z M500 1120 V1080 H524 V1120 Z M860 1130 V1092 H884 V1130 Z" fill="#1A2046"/>
        ${[[90, 1230], [300, 1220], [520, 1210], [700, 1225], [900, 1215]].map(([x, y]) => `<path d="${rr(x, y, 34, 44, 6)}" fill="${FLAMEC}" opacity=".55"/>`).join("")}`;
  const shoesShelf = `<path d="M0 230 H1080 V252 H0 Z" fill="#8A5A3A" stroke="#2A160A" stroke-width="5"/>${[90, 260, 780, 950].map((x) => `<path d="M${x} 230 Q${x} 186 ${x + 36} 182 H${x + 60} Q${x + 110} 192 ${x + 116} 222 Q${x + 118} 230 ${x + 108} 230 Z" fill="#6A3A1E" stroke="#2A160A" stroke-width="5"/>`).join("")}`;
  const junkShelf = `<path d="M0 230 H1080 V252 H0 Z" fill="#5A4A3A" stroke="#1A120A" stroke-width="5"/>
        <path d="M90 230 Q70 190 100 150 H140 Q170 190 150 230 Z" fill="#8A6AA8" stroke="#1A120A" stroke-width="5"/>
        <path d="${circ(280, 180, 46)}" fill="#C8B07A" stroke="#1A120A" stroke-width="5"/><path d="M280 180 V150 M280 180 H302" stroke="#1A120A" stroke-width="5"/><path d="M250 226 H310 V230 H250 Z" fill="#1A120A"/>
        <path d="M780 230 Q770 180 820 176 Q870 180 860 230 Z M860 196 Q890 196 884 214" fill="#7A9A8A" stroke="#1A120A" stroke-width="5"/>
        <path d="M940 230 V170 H1000 V230 Z" fill="#9A6A4A" stroke="#1A120A" stroke-width="5"/>`;
  const houses = (side) => { const x0 = side ? 960 : 0; return `<path d="M${x0} 760 H${x0 + 120} V1300 H${x0} Z" fill="#B07A5E"/><path d="M${x0} 760 H${x0 + 120}" stroke="#6A4434" stroke-width="10"/>` +
    [820, 960, 1100].map((y) => `<path d="${rr(x0 + (side ? 26 : 30), y, 64, 96, 6)}" fill="#3A4C7A" stroke="#6A4434" stroke-width="6"/>`).join(""); };
  const curtain = (side) => { const x0 = side ? 1080 : 0, sg = side ? -1 : 1; return `<path d="M${x0} 0 H${x0 + sg * 50} Q${x0 + sg * 40} 700 ${x0 + sg * 60} 1000 Q${x0 + sg * 150} 1150 ${x0 + sg * 130} 1300 H${x0} Z" fill="#8E1E2E"/>` +
    `<path d="M${x0 + sg * 20} 0 Q${x0 + sg * 16} 700 ${x0 + sg * 30} 1000 Q${x0 + sg * 80} 1160 ${x0 + sg * 70} 1300" fill="none" stroke="#5E1020" stroke-width="10"/>`; };
  const rays = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 1900 L${f1(540 + 1400 * Math.cos(a))} ${f1(1900 + 1400 * Math.sin(a))} L${f1(540 + 1400 * Math.cos(a + 0.05))} ${f1(1900 + 1400 * Math.sin(a + 0.05))} Z" fill="#fff" opacity=".06"/>`; }).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-n { background: radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%); }
    #bg-w { background: linear-gradient(180deg, #3E2A22 0%, #4E3428 100%); }
    #bg-t { background: linear-gradient(180deg, #2C403C 0%, #34504A 100%); }
    #bg-s { background: linear-gradient(180deg, #2E4A80 0%, #4E6CA4 45%, #8A8CB8 75%, #C89A86 100%); }
    #bg-r { background: linear-gradient(180deg, #4E2630 0%, #5E2E36 100%); }
    #bg-p { background: radial-gradient(ellipse 60% 45% at 50% 50%, #2A2044 0%, #170F2A 70%, #0E0A1C 100%); }
    #bg-z { background: linear-gradient(180deg, #17305E 0%, #1E3C74 60%, #26498A 100%); }
    #bg-k { background: radial-gradient(ellipse 70% 50% at 50% 45%, #5A2E84 0%, #42206A 60%, #2E164E 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-n" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(16, 30, 240)}${roofs}${cobbles(1300, "#3A3A5A", "#55557A")}${lamp(-10, 880)}${lamp(980, 880)}</svg></div>
    <div id="bg-w" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${shoesShelf}${planks(1040, 1300, "#5E3E2C", "#4A2E1E")}${boards(1300, "#3A2418", "#2A1810")}</svg></div>
    <div id="bg-t" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${junkShelf}${panels(1040, 1300, "#22342F", "#3E5A52")}${boards(1300, "#3E2C22", "#2A1C14")}</svg></div>
    <div id="bg-s" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${houses(0)}${houses(1)}${cobbles(1250, "#8A8296", "#A8A0B2")}</svg></div>
    <div id="bg-r" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${panels(1040, 1250, "#3E1E1A", "#6A3A2E")}<path d="M0 1250 H1080 V1920 H0 Z" fill="#3A2A2E"/>${Array.from({ length: 70 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); return (c + r) % 2 ? `<path d="M${c * 108} ${1250 + r * 96} h108 v96 h-108 Z" fill="#4E3A3E"/>` : ""; }).join("")}</svg></div>
    <div id="bg-p" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${curtain(0)}${curtain(1)}${boards(1250, "#2A1E30", "#1C1222")}</svg></div>
    <div id="bg-z" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${rays}${starsAt(10, 30, 240)}</svg></div>
    <div id="bg-k" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920"><path d="M0 1300 H1080 V1330 H0 Z" fill="${GOLD}"/><path d="M0 1330 H1080 V1920 H0 Z" fill="#7A1E2E"/><path d="M300 1330 L180 1920 H900 L780 1330 Z" fill="#9A2A3A"/></svg></div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; N (dusk street) is the base layer, the others cover it in their scenes; frame 0 and the loop show N
      gsap.set(["#bg-w", "#bg-t", "#bg-s", "#bg-r", "#bg-p", "#bg-z", "#bg-k"], { opacity: 0 });
      tl.set("#bg-w", { opacity: 1 }, ${C.c02[0]}); tl.set("#bg-w", { opacity: 0 }, ${C.c04[0]});
      tl.set("#bg-t", { opacity: 1 }, ${C.c04[0]}); tl.set("#bg-t", { opacity: 0 }, ${C.c06[0]});
      tl.set("#bg-s", { opacity: 1 }, ${C.c06[0]}); tl.set("#bg-s", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-r", { opacity: 1 }, ${C.c10[0]}); tl.set("#bg-r", { opacity: 0 }, ${C.c13[0]});
      tl.set("#bg-p", { opacity: 1 }, ${C.c13[0]}); tl.set("#bg-p", { opacity: 0 }, ${C.c14[0]});
      tl.set("#bg-z", { opacity: 1 }, ${C.c14[0]}); tl.set("#bg-z", { opacity: 0 }, ${C.c15[0]});
      tl.set("#bg-k", { opacity: 1 }, ${C.c15[0]}); tl.set("#bg-k", { opacity: 0 }, ${C.c16[0]});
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
// ---------- Klotz gag (Folge 40): the much too big uniform cap ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const CAP_T = f2(C.c05[0] + 0.25);   // "Er sieht aus wie ein HAUPTMANN.": his visible hand puts on a much too big cap, then he salutes
const ATTN_T = f2(C.c08[0] + 0.1);   // "GEHORCHEN!": he stands to attention (arms straight down, body stretched)
const SLIDE_T = f2(C.c13[0] + 0.25); // "UNIFORM!": the cap slides down to his brows, never over his eyes
const PUSH_T = f2(C.c15[0] + 0.35);  // "KAISER.": his hand pushes the cap back up
const FALL_T = f2(C.c16[0] + 1.25);  // before the loop: the cap hops off and falls BEHIND him out of the picture
const SOFT_T = f2(LOOPK - 0.5);      // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [], R: [[CAP_T, f2(CAP_T + 1.95)], [PUSH_T, f2(PUSH_T + 1.0)]] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "worried"], [C.c04[0], "wow"], [C.c05[0], "impressed"], [f2(CAP_T + 0.95), "happy"], [C.c06[0], "surprised"],
  [C.c07[0], "look"], [ATTN_T, "attn"], [C.c09[0], "happy"], [C.c10[0], "wow"], [C.c11[0], "impressed"], [C.c12[0], "curious"],
  [C.c13[0], "wow"], [SLIDE_T, "capup"], [C.c14[0], "happy"], [C.c15[0], "impressed"], [f2(PUSH_T + 0.7), "wow"], [C.c16[0], "curious"],
  [FALL_T, "up"], [f2(FALL_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the cap: viewBox 340 x 160 at body (-20, -98): band bottom at body y 40, visor bottom ~y 60 (his eyes start at y ~88)
const CAPB = { l: f1(-20 * U), t: f1(-98 * U), w: f1(340 * U), h: f1(160 * U) };
const OU = (x, y) => `x: ${f1(x * U)}, y: ${f1(y * U)}`;
// hand points (body units): H1 beside his head top right holding the cap at its band, H2 the cap set on, H3 the salute at the visor's right end
const H1 = [300, -36], H2 = [290, 18], H3 = [276, 46], HP1 = [292, 38], HP2 = [292, 18];
let gag = "";
{
  for (const id of ["k-cap", "k-capB"]) EXEMPT[id] = [[CAP_T, f2(FALL_T + 1.0)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-l1", "#k-l2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-h2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const CAPS = `["#k-cap", "#k-capB"]`;
  const H0 = handAt("R", moodAt(CAP_T - 0.01).aR, 1), HE = handAt("R", moodAt(CAP_T + 2.0).aR, 1);
  const P0 = handAt("R", moodAt(PUSH_T - 0.01).aR, 1), PE = handAt("R", moodAt(PUSH_T + 1.05).aR, 1);
  gag += `      // (${CAP_T}) his right hand (front arm copy) comes up beside his head, the cap appears IN the hand, he sets it on, then salutes
      tl.set("#k-armR", { opacity: 0 }, ${CAP_T}); tl.set("#k-afR2", { opacity: 1 }, ${CAP_T});
${mv(H0, H1, CAP_T, 0.3)}      tl.set("#k-cap", { opacity: 1 }, ${f2(CAP_T + 0.3)});
      tl.fromTo(${CAPS}, { ${OU(10, -56)}, scale: 0.6, transformOrigin: "89% 72%" }, { ${OU(10, -56)}, scale: 1, transformOrigin: "89% 72%", duration: 0.12, ease: "power2.out", immediateRender: false }, ${f2(CAP_T + 0.3)});
      tl.set(${CAPS}, { transformOrigin: "50% 100%" }, ${f2(CAP_T + 0.45)});
      // the hand holds the cap still for 5 frames (${f2(CAP_T + 0.44)}-${f2(CAP_T + 0.61)}), then puts it on
${mv(H1, H2, f2(CAP_T + 0.61), 0.3)}      tl.fromTo(${CAPS}, { ${OU(10, -56)} }, { x: 0, y: 0, duration: 0.3, ease: "power2.inOut", immediateRender: false }, ${f2(CAP_T + 0.61)});
      tl.to("#k-cap", { keyframes: { scaleY: [1, 0.92, 1.03, 1] }, duration: 0.2, ease: "none" }, ${f2(CAP_T + 0.91)});
${mv(H2, H3, f2(CAP_T + 0.95), 0.15, "power2.out")}      // salute held ${f2(CAP_T + 1.1)}-${f2(CAP_T + 1.6)}
${mv(H3, HE, f2(CAP_T + 1.6), 0.32)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(CAP_T + 1.93)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(CAP_T + 2.0).aR} }, ${f2(CAP_T + 1.93)});
      // (${ATTN_T}) attention: the whole figure (cap included) stretches a little and stays so until the next cut
      tl.to("#k-att", { scaleY: 1.06, scaleX: 0.97, duration: 0.15, ease: "power2.out" }, ${ATTN_T});
      tl.to("#k-att", { scaleY: 1, scaleX: 1, duration: 0.15, ease: "power2.inOut" }, ${f2(C.c09[0] - 0.05)});
      // (${SLIDE_T}) UNIFORM: the cap slides down to just above his brows (visor bottom at body y ~72, brows from 74, eyes from ~94) and wobbles
      tl.to(${CAPS}, { keyframes: { y: [0, ${f1(14 * U)}, ${f1(9 * U)}, ${f1(13 * U)}, ${f1(11 * U)}, ${f1(12 * U)}], rotation: [0, -5, 4, -3, 2, 0] }, duration: 0.6, ease: "none" }, ${SLIDE_T});
      // (${PUSH_T}) his hand pushes it back up
      tl.set("#k-armR", { opacity: 0 }, ${PUSH_T}); tl.set("#k-afR2", { opacity: 1 }, ${PUSH_T});
${mv(P0, HP1, PUSH_T, 0.3)}${mv(HP1, HP2, f2(PUSH_T + 0.32), 0.22)}      tl.to(${CAPS}, { y: 0, duration: 0.22, ease: "power2.inOut" }, ${f2(PUSH_T + 0.32)});
${mv(HP2, PE, f2(PUSH_T + 0.6), 0.32)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(PUSH_T + 0.93)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(PUSH_T + 1.05).aR} }, ${f2(PUSH_T + 0.93)});
      // (${FALL_T}) the cap hops up off his head, then (fully above his head) the copy BEHIND his body takes over and falls down out of the picture
      tl.to(${CAPS}, { ${OU(-10, -50)}, rotation: -10, duration: 0.22, ease: "power2.out" }, ${FALL_T});
      tl.set("#k-cap", { opacity: 0 }, ${f2(FALL_T + 0.22)}); tl.set("#k-capB", { opacity: 1 }, ${f2(FALL_T + 0.22)});
      tl.to(${CAPS}, { ${OU(0, 520)}, rotation: 0, scale: 0.5, duration: 0.6, ease: "power2.in" }, ${f2(FALL_T + 0.22)});
      tl.set("#k-capB", { opacity: 0 }, ${f2(FALL_T + 0.84)});
`;
}
export const KLOTZ_INFO = { CAP_T, ATTN_T, SLIDE_T, PUSH_T, FALL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-cap", "#k-capB"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afR2", { opacity: 0 });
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-att", { scaleX: 1, scaleY: 1 });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-att", { scaleX: 1, scaleY: 1 }, ${LOOPK});
      tl.set("#k-afR2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his right arm for the cap gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR2"><line id="k-l1" x1="252" y1="190" x2="252" y2="270" stroke="#7A2E00" stroke-width="46" stroke-linecap="round"/><line id="k-l2" x1="252" y1="190" x2="252" y2="270" stroke="#F06A0C" stroke-width="34" stroke-linecap="round"/>
    <circle id="k-h2" cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the cap: a front copy (over his body, for wearing; it never reaches his eyes) and a back copy (BEHIND his body, only for the fall)
const cbox = `left:${CAPB.l}px;top:${CAPB.t}px;width:${CAPB.w}px;height:${CAPB.h}px;transform-origin:50% 100%;`;
const capFront = `      <div id="k-cap" class="k-prop" style="${cbox}">${CAPSV()}</div>`;
// the back copy sits in a clip box that ends at his feet line (body y 250, above the gap between his feet): while it falls behind him it never shows below or in front of his feet
const CLIPB = { l: -200, t: -400, w: 660, h: f1(400 + 250 * U) };
const capBack = `      <div id="k-capclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        <div id="k-capB" class="k-prop" style="left:${f1(CAPB.l - CLIPB.l)}px;top:${f1(CAPB.t - CLIPB.t)}px;width:${CAPB.w}px;height:${CAPB.h}px;transform-origin:50% 100%;">${CAPSV()}</div>
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The cap is inside his squash layer (it moves with him): a front copy for wearing (it never reaches his eyes) and a back copy
       BEHIND his body for the fall; the front arm copy (#k-arms) is drawn over everything, so the hand that holds the cap stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-att { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-cap, #k-capB { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq"><div id="k-att">
${capBack}
      <div id="k-body">
${klotzSvg}
      </div>
${capFront}
      ${ARMS}
    </div></div></div></div>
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.7, "drum", 0.08], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.3, "knock", 0.1], [c("c02") + 0.66, "knock", 0.09], [c("c02") + 1.02, "knock", 0.09], [c("c02") + 1.38, "knock", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.3, "sigh", 0.1], [c("c03") + 0.55, "flutter", 0.1], [c("c03") + 1.2, "paper", 0.1],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "slide", 0.1], [c("c04") + 0.45, "glow", 0.08], [c("c04") + 0.6, "twinkle", 0.08], [c("c04") + 1.5, "sparkle", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.4, "shine", 0.08],
  [CAP_T + 0.05, "slide", 0.08], [CAP_T + 0.3, "pop2", 0.12], [CAP_T + 0.91, "plop", 0.12], [CAP_T + 0.95, "salute", 0.14], [CAP_T + 1.05, "fanfare2", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "boots", 0.16], [c("c06") + 1.0, "boots", 0.14], [c("c06") + 0.1, "drum", 0.08], [c("c06") + 2.0, "boots", 0.12],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.14], [c("c07") + 0.15, "boing", 0.1], [c("c07") + 0.3, "stomp", 0.14],
  [c("c08") - 0.05, "whoosh1", 0.16], [c("c08"), "boots", 0.16], [ATTN_T + 0.05, "stomp", 0.18], [c("c08") + 1.0, "boots", 0.14], [c("c08") + 0.2, "drum", 0.09],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop1", 0.14], [c("c09") + 0.1, "boots", 0.1], [c("c09") + 1.1, "boots", 0.09], [c("c09") + 0.5, "gong", 0.06],
  [c("c10") - 0.05, "whoosh1", 0.2], [c("c10") + 0.12, "boing", 0.12], [c("c10") + 0.2, "impact", 0.08], [c("c10") + 0.25, "pop2", 0.12], [c("c10") + 0.6, "hmm", 0.08], [c("c10") + 1.2, "stomp", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.3, "creak", 0.1], [c("c11") + 0.4, "register", 0.16], [c("c11") + 0.5, "coins", 0.12],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12") + 0.2, "blip", 0.1], [c("c12") + 0.32, "blip", 0.09], [c("c12") + 0.44, "blip", 0.09], [c("c12") + 0.56, "blip", 0.08], [c("c12") + 1.0, "hmm", 0.08],
  [c("c13") - 0.05, "whoosh2", 0.2], [c("c13") + 0.02, "impact", 0.18], [c("c13") + 0.05, "tada", 0.12], [c("c13") + 0.15, "drum", 0.12], [c("c13") + 0.3, "sparkle", 0.1], [SLIDE_T, "slide", 0.1], [SLIDE_T + 0.3, "boing", 0.08],
  [c("c14") - 0.05, "whoosh1", 0.18], [c("c14"), "news", 0.16], [c("c14") + 0.25, "chuckle", 0.14], [c("c14") + 0.5, "news", 0.12], [c("c14") + 0.9, "giggle", 0.08],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15"), "royal", 0.14], [c("c15") + 0.7, "seal", 0.16], [c("c15") + 0.9, "chime", 0.06], [PUSH_T + 0.32, "slide", 0.08], [PUSH_T + 0.55, "pop2", 0.08],
  [c("c16") - 0.05, "whoosh1", 0.18], [c("c16"), "pop2", 0.16], [c("c16") + 0.35, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [FALL_T, "boing", 0.1], [FALL_T + 0.3, "fall", 0.07],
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
