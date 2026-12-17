// ================= background: a 1940s lab - a dark green wall, green tiles in the lower half, a pipe with three small indicator lamps at
// the very top, a dark floor. Nothing behind the caption block (y 220-1000): pipe only above y 200, tiles only below y 1040 =================
{
  const P = LAST + 1 / 30;
  const TL = [];
  for (let y = 1060; y < 1600; y += 90) TL.push(`M0 ${y} H1080`);
  for (let r = 0, y = 1060; y < 1600; y += 90, r++) for (let x = (r % 2) * 60; x <= 1080; x += 120) TL.push(`M${x} ${y} V${Math.min(1600, y + 90)}`);
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-wall { position: absolute; inset: 0; background: linear-gradient(180deg, #0C1A22 0%, #0F2A2C 40%, #123632 70%, #143C35 100%); }
    #bg-dec { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-wall"></div>
    <svg id="bg-dec" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1040 H1080 V1600 H0 Z" fill="#17463D" opacity=".55"/>
      <path d="${TL.join(" ")}" fill="none" stroke="#0E2E29" stroke-width="5" opacity=".8"/>
      <path d="M0 1040 H1080" stroke="#2A6A5A" stroke-width="10"/>
      <path d="M0 1600 H1080 V1920 H0 Z" fill="#1A2233"/><path d="M0 1600 H1080" stroke="#2E3A55" stroke-width="8"/>
      <path d="M-200 1920 L300 1600 M300 1920 L480 1600 M780 1920 L600 1600 M1280 1920 L780 1600" stroke="#232D44" stroke-width="5"/>
      <path d="M0 118 H1080" stroke="#0A0F22" stroke-width="30"/><path d="M0 118 H1080" stroke="#3E5A66" stroke-width="18"/>
      <path d="M140 104 V132 M460 104 V132 M780 104 V132" stroke="#0A0F22" stroke-width="24"/><path d="M140 104 V132 M460 104 V132 M780 104 V132" stroke="#58747F" stroke-width="12"/>
${[[250, 160], [560, 160], [870, 160]].map(([x, y], i) => `      <path d="M${x} 126 V${y - 16}" stroke="#3E5A66" stroke-width="6"/><circle cx="${x}" cy="${y}" r="16" fill="#0A0F22"/><circle id="bg-l${i}" cx="${x}" cy="${y}" r="10" fill="${i === 1 ? "#FF9A3C" : "#3FD17A"}"/>`).join("\n")}
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // three lamps blink; whole cycles over the film, so the last frame leads straight back into frame 0
${[0, 1, 2].map((i) => `      tl.fromTo("#bg-l${i}", { opacity: 1 }, { opacity: 0.25, duration: ${(P / (2 * (12 + 3 * i))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (12 + 3 * i) - 1} }, 0);`).join("\n")}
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
  // holds his own egg up to the radar set: pupils left, mouth open, left arm out
  reach:      { eye: 1.08, ps: 0.9, px: -18, py: 4, bL: -16, bR: -16, tL: -2, tR: -2, mx: 0.6, my: 0.7, g: 0, aR: -30, aL: 80 },
  // egg yolk in his face: stunned, eyes wide open, small mouth, arms down
  yolk:       { eye: 1.14, ps: 0.65, px: 0, py: 0, bL: -10, bR: -10, tL: 8, tR: 8, mx: 0.4, my: 0.5, g: 0, aR: -20, aL: 20 },
  // looks up at the giant oven
  up:         { eye: 1.08, ps: 0.9, px: -10, py: -16, bL: -18, bR: -18, tL: -4, tR: -4, mx: 0.6, my: 0.7, g: 0, aR: -40, aL: 30 },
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
};const LOOPK = C.c16[0];
const EGG_T = f2(C.c09[0] + 0.45);     // he holds his own egg up to the radar set (it pops into his left hand)
const BURST_T = f2(C.c10[0] + 0.33);   // it bursts together with the big egg: comic burst, shell halves fall out, yolk on his forehead
const WIPE_T = f2(C.c15[0] + 0.9);     // a checked cloth comes up, he wipes the yolk off (two strokes) ...
const DROP_T = f2(WIPE_T + 0.75);      // ... and drops the cloth: it falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);        // his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "look"], [C.c04[0], "curious"], [C.c05[0], "shock"], [C.c06[0], "curious"], [C.c07[0], "look"],
  [C.c08[0], "wow"], [C.c09[0], "curious"], [f2(EGG_T + 0.05), "reach"], [BURST_T, "shock"], [f2(BURST_T + 0.5), "yolk"],
  [C.c11[0], "impressed"], [C.c12[0], "up"], [C.c13[0], "wow"], [C.c14[0], "worried"], [f2(C.c14[0] + 0.32), "shock"],
  [C.c15[0], "happy"], [f2(WIPE_T - 0.05), "worried"], [f2(DROP_T), "happy"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { EGG_T, BURST_T, WIPE_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [],
  EXEMPT: { "k-egg": [[EGG_T, f2(BURST_T + 0.1)]], "k-pow": [[BURST_T, f2(BURST_T + 0.7)]], "k-sh0": [[BURST_T, f2(BURST_T + 1.2)]], "k-sh1": [[BURST_T, f2(BURST_T + 1.2)]],
    "k-tuch": [[WIPE_T, LOOPK]] } };

// the yolk stain on his forehead (body svg units, drawn before the brows so raised brows stay visible), with one drip between the eyes
const YOLKSVG = `<g id="k-yolk" opacity="0"><g transform="translate(-60 -16) scale(1.4)"><path d="M108 52 Q112 30 140 36 Q160 24 182 38 Q204 40 196 58 Q192 72 168 68 Q156 78 140 70 Q112 72 108 52 Z" fill="${EGGC}" stroke="#B89A70" stroke-width="4"/>
  <path d="${circ(152, 52, 15)}" fill="${YOLK}" stroke="${YOLKD}" stroke-width="4"/><path d="M146 46 Q150 42 156 43" fill="none" stroke="#FFF1A8" stroke-width="4" stroke-linecap="round"/>
  <g id="k-drip"><path d="M146 64 Q144 84 150 92 Q158 84 156 64 Z" fill="${YOLK}" stroke="${YOLKD}" stroke-width="3"/></g></g></g>
  `;
// a front copy of his right arm (drawn over the face) for the wipe: same shapes as k-armR, hidden except while he wipes
const ARMF = `<g id="k-armF" opacity="0"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8").replace('<rect id="k-browL"', YOLKSVG + '<rect id="k-browL"').replace("</svg>", ARMF + "</svg>");
// the wipe: the front arm (pivot 252 190, stretched 1.35 along its length) swings up over his head; the cloth sits in the hand,
// offset towards the forehead. Cloth position in px inside his 260 x 286 box (body svg units * 260/300).
const ARMS_K = 1.35, WIPE_A = [150, 162, 140, 162, 150];
const clothAt = (a) => { const r = (a * Math.PI) / 180, U = 260 / 300; return [f1((252 - 80 * ARMS_K * Math.sin(r) - 35) * U), f1((190 + 80 * ARMS_K * Math.cos(r) - 35) * U)]; };
// the checked cloth (viewBox 110 x 80)
const TUCH = SV(110, 80, `<defs><clipPath id="k-tc"><path d="M8 14 Q50 2 102 10 Q108 40 100 70 Q56 80 10 68 Q2 40 8 14 Z"/></clipPath></defs>
  <path d="M8 14 Q50 2 102 10 Q108 40 100 70 Q56 80 10 68 Q2 40 8 14 Z" fill="#fff"/>
  <g clip-path="url(#k-tc)"><path d="M0 0 H22 V90 H0 Z M44 0 H66 V90 H44 Z M88 0 H110 V90 H88 Z M0 18 H110 V36 H0 Z M0 54 H110 V70 H0 Z" fill="#5FA8E8" opacity=".55"/></g>
  <path d="M8 14 Q50 2 102 10 Q108 40 100 70 Q56 80 10 68 Q2 40 8 14 Z" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

const p0 = M.shock;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-puff", { opacity: 0 }); gsap.set(["#k-wetL", "#k-wetR"], { opacity: 0 }); gsap.set("#k-tears", { opacity: 0 });
      gsap.set("#k-yolk", { svgOrigin: "153 57", opacity: 0, scale: 1, scaleX: 1 }); gsap.set("#k-drip", { svgOrigin: "151 74", scaleY: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set(["#k-egg", "#k-pow", "#k-sh0", "#k-sh1", "#k-tuch"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // 340 kilo: he hops with the floor
      tl.to("#k-sq", { keyframes: { y: [0, -30, 0, -12, 0] }, duration: 0.5, ease: "none" }, ${f2(C.c14[0] + 0.32)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== BURST_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += `      // GAG (${EGG_T}): his own egg pops into his left hand, he holds it towards the radar set; it trembles
      tl.fromTo("#k-egg", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: false }, ${EGG_T});
${loopKF("#k-egg", "{ rotation: [0, -6, 0, 6, 0] }", f2(EGG_T + 0.25), f2(BURST_T - EGG_T - 0.35), 0.3)}
      // (${BURST_T}) it bursts: a small comic burst, two shell halves fall out of the picture, yolk on his forehead, he jolts back
      tl.to("#k-egg", { scale: 1.25, duration: 0.06, ease: "power2.in" }, ${f2(BURST_T - 0.06)});
      tl.set("#k-egg", { opacity: 0, scale: 1, rotation: 0 }, ${BURST_T});
      tl.fromTo("#k-pow", { opacity: 1, scale: 0.3 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${BURST_T});
      tl.to("#k-pow", { opacity: 0, scale: 1.2, duration: 0.25, ease: "power2.in" }, ${f2(BURST_T + 0.4)});
      tl.set(["#k-sh0", "#k-sh1"], { opacity: 1, x: 0, y: 0, rotation: 0 }, ${BURST_T});
      tl.to("#k-sh0", { keyframes: { x: [0, -60, -90], y: [0, -90, 330], rotation: [0, -140, -280] }, duration: 0.95, ease: "none" }, ${BURST_T});
      tl.to("#k-sh1", { keyframes: { x: [0, -10, -30], y: [0, -60, 300], rotation: [0, 120, 260] }, duration: 0.95, ease: "none" }, ${f2(BURST_T + 0.04)});
      tl.set(["#k-sh0", "#k-sh1"], { opacity: 0, x: 0, y: 0, rotation: 0 }, ${f2(BURST_T + 1.0)});
      tl.fromTo("#k-yolk", { opacity: 1, scale: 0.2 }, { scale: 1, opacity: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${f2(BURST_T + 0.04)});
      tl.fromTo("#k-drip", { scaleY: 0.2 }, { scaleY: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, ${f2(BURST_T + 0.3)});
      tl.to("#k-sq", { keyframes: { x: [0, 10, 0], rotation: [0, 4, 0], scaleY: [1, 0.92, 1] }, duration: 0.35, ease: "none" }, ${BURST_T});
      // (${WIPE_T}) he raises his right arm (front copy over his face), the cloth in his hand; he wipes the stain off his forehead
      // (two strokes); (${DROP_T}) he lets the cloth fall out of the picture, the arm goes back down to the frame-0 side pose
      gsap.set("#k-armF", { svgOrigin: "252 190", rotation: 0, scaleY: 1 });
      tl.set("#k-armF", { opacity: 1, rotation: -45, scaleY: 1 }, ${WIPE_T});
      tl.set("#k-armR", { opacity: 0 }, ${WIPE_T});
      tl.to("#k-armF", { rotation: ${WIPE_A[0]}, scaleY: ${ARMS_K}, duration: 0.2, ease: "power2.out" }, ${WIPE_T});
      tl.set("#k-tuch", { x: ${clothAt(WIPE_A[0])[0]}, y: ${clothAt(WIPE_A[0])[1]}, rotation: -10 }, ${WIPE_T});
      tl.fromTo("#k-tuch", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${f2(WIPE_T + 0.08)});
      tl.to("#k-armF", { keyframes: { rotation: [${WIPE_A.join(", ")}] }, duration: 0.45, ease: "none" }, ${f2(WIPE_T + 0.22)});
      tl.to("#k-tuch", { keyframes: { x: [${WIPE_A.map((a) => clothAt(a)[0]).join(", ")}], y: [${WIPE_A.map((a) => clothAt(a)[1]).join(", ")}] }, duration: 0.45, ease: "none" }, ${f2(WIPE_T + 0.22)});
      tl.to("#k-yolk", { keyframes: { scaleX: [1, 0.8, 0.5, 0.2], opacity: [1, 0.8, 0.5, 0] }, duration: 0.45, ease: "none" }, ${f2(WIPE_T + 0.22)});
      tl.to("#k-tuch", { y: ${f1(clothAt(WIPE_A[WIPE_A.length - 1])[1] + 440)}, rotation: -60, duration: 0.5, ease: "power2.in" }, ${DROP_T});
      tl.to("#k-armF", { rotation: -35, scaleY: 1, duration: 0.3, ease: "power2.inOut" }, ${f2(DROP_T + 0.02)});
      tl.set("#k-armR", { opacity: 1, rotation: -35 }, ${f2(DROP_T + 0.34)});
      tl.set("#k-armF", { opacity: 0, rotation: 0, scaleY: 1 }, ${f2(DROP_T + 0.34)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.95, 1.03, 1] }, duration: 0.3, ease: "none" }, ${f2(DROP_T + 0.05)});
      // loop (${LOOPK}): no props, no stain, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set(["#k-egg", "#k-pow", "#k-sh0", "#k-sh1", "#k-tuch"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set("#k-yolk", { opacity: 0, scale: 1, scaleX: 1 }, ${LOOPK});
      tl.set("#k-armF", { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set("#k-armR", { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       egg x 590-670 / y 1600-1700 (in his left hand), burst x 530-730 / y 1550-1728, cloth in his raised right hand over his forehead x ~800-940 / y ~1470-1560. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-egg { left: -110px; top: 120px; width: 80px; height: 100px; transform-origin: 50% 90%; }
    #k-pow { left: -170px; top: 70px; width: 200px; height: 178px; }
    #k-sh0 { left: -116px; top: 130px; width: 60px; height: 45px; }
    #k-sh1 { left: -86px; top: 172px; width: 60px; height: 45px; }
    #k-tuch { left: -45px; top: -33px; width: 90px; height: 66px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-egg" class="k-prop">${EGG()}</div>
      <div id="k-pow" class="k-prop">${BURST()}</div>
      <div id="k-sh0" class="k-prop">${SHELLH(false)}</div>
      <div id="k-sh1" class="k-prop">${SHELLH(true)}</div>
      <div id="k-tuch" class="k-prop">${TUCH}</div>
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
const PUNCH_HIT = f2(PUNCH_T + 0.32);
const sfx = [
  [0.0, "hum", 0.16], [0.3, "boing", 0.12], [0.35, "zap", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "clank", 0.18], [c("c02") + 0.3, "beep", 0.1], [c("c02") + 0.5, "zap", 0.12], [c("c02") + 1.2, "beep", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.2], [c("c03"), "pop1", 0.18], [c("c03") + 0.4, "zap", 0.14], [c("c03") + 1.1, "hum", 0.12],
  [c("c04"), "rustle", 0.2], [c("c04") + 0.3, "slide", 0.16], [c("c04") + 0.55, "sparkle", 0.12],
  [c("c05") - 0.05, "whoosh1", 0.18], [c("c05"), "pop2", 0.16], [c("c05") + 0.25, "melt", 0.22], [c("c05") + 1.05, "drip", 0.2], [c("c05") + 1.5, "drip", 0.16],
  [c("c06"), "pop1", 0.18], [c("c06") + 0.3, "hmm", 0.14], [c("c06") + 0.45, "plopp", 0.12], [c("c06") + 0.6, "plopp", 0.1],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "clank", 0.14], [c("c07") + 0.45, "zap", 0.14], [c("c07") + 1.0, "rattle", 0.16],
  [c("c08"), "popcorn", 0.24], [c("c08") + 0.4, "popcorn", 0.18], [c("c08") + 1.25, "fall", 0.08],
  [c("c09") - 0.05, "whoosh1", 0.18], [c("c09"), "pop2", 0.16], [c("c09") + 0.45, "zap", 0.14], [EGG_T, "plopp", 0.16], [c("c09") + 1.3, "rattle", 0.14],
  [BURST_T - 0.02, "crack", 0.24], [BURST_T, "splat", 0.26], [BURST_T + 0.04, "thump", 0.12], [BURST_T + 0.4, "fall", 0.08],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "paper", 0.2], [c("c11") + 0.7, "pop2", 0.12], [c("c11") + 1.1, "stempel", 0.34], [c("c11") + 1.2, "sparkle", 0.12],
  [c("c12"), "rise", 0.2], [c("c12") + 0.45, "pop1", 0.16], [c("c12") + 0.7, "hum", 0.14], [c("c12") + 0.9, "ding", 0.12],
  [c("c13") - 0.05, "whoosh1", 0.18], [c("c13") + 0.1, "ratchet", 0.2], [c("c13") + 0.7, "pop2", 0.16],
  [PUNCH_T - 0.05, "whoosh2", 0.2], [PUNCH_T + 0.28, "rise", 0.0], [PUNCH_HIT, "clang", 0.3], [PUNCH_HIT, "rumble", 0.3], [PUNCH_HIT + 0.02, "thump", 0.16], [PUNCH_T + 0.9, "sparkle", 0.12],
  [c("c15"), "pop2", 0.2], [c("c15") + 0.3, "blip", 0.08], [c("c15") + 0.42, "blip", 0.08], [c("c15") + 0.54, "blip", 0.08], [c("c15") + 0.7, "ding", 0.1],
  [WIPE_T + 0.2, "wipe", 0.2], [DROP_T + 0.1, "fall", 0.08], [LOOPK - 0.15, "whoosh2", 0.22], [LOOPK, "hum", 0.16], [LOOPK + 0.3, "boing", 0.1],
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
