
// ================= background: a night aquarium - deep water gradient, a sandy floor with pebbles, seaweed at both edges and bubbles
// rising at the edges. Nothing behind the caption block (y 220-1000): ripples only above y 200, bubbles only below y 1040 =================
{
  const P = LAST + 1 / 30;
  const RS = mulberry32(30);
  const BUB = Array.from({ length: 10 }, (_, i) => [i % 2 ? 1030 + RS() * 30 : 22 + RS() * 30, 1560 - RS() * 40, 6 + RS() * 7, 3 + (i % 4)]);
  const WEED = [[30, 1600, 380, 1], [62, 1600, 260, -1], [1050, 1600, 360, -1], [1016, 1600, 240, 1]];
  const PEB = Array.from({ length: 16 }, () => [RS() * 1080, 1640 + RS() * 260, 8 + RS() * 14]);
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1432 0%, #0E1F46 45%, #10305A 78%, #133A66 100%); }
    #bg-dec, #bg-fl { position: absolute; left: 0; top: 0; }
    .bg-w { position: absolute; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-dec" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 70 Q135 50 270 70 T540 70 T810 70 T1080 70 M0 140 Q135 122 270 140 T540 140 T810 140 T1080 140" fill="none" stroke="#5FA8E8" stroke-width="5" opacity=".1"/>
${BUB.map(([x, y, r], i) => `      <circle id="bg-b${i}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="#8FD3FF" stroke-width="3" opacity="0"/>`).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
${WEED.map(([x, y, h, s], i) => `      <g id="bg-w${i}"><path d="M${x} ${y} C${x + 30 * s} ${y - h * 0.3} ${x - 30 * s} ${y - h * 0.6} ${x + 10 * s} ${y - h}" fill="none" stroke="#14513F" stroke-width="22" stroke-linecap="round"/><path d="M${x} ${y} C${x + 30 * s} ${y - h * 0.3} ${x - 30 * s} ${y - h * 0.6} ${x + 10 * s} ${y - h}" fill="none" stroke="#1F7A5A" stroke-width="10" stroke-linecap="round"/></g>`).join("\n")}
      <path d="M0 1600 Q140 1580 280 1598 T560 1596 T840 1598 T1080 1592 V1920 H0 Z" fill="#2C3A6E"/>
      <path d="M0 1600 Q140 1580 280 1598 T560 1596 T840 1598 T1080 1592" fill="none" stroke="#4A5A9A" stroke-width="6"/>
      <path d="M40 1690 Q160 1676 280 1690 M600 1720 Q720 1706 840 1720 M200 1830 Q320 1816 440 1830 M760 1860 Q880 1846 1000 1860" fill="none" stroke="#3A4A86" stroke-width="5" stroke-linecap="round"/>
      <path d="${PEB.map(([x, y, r]) => ell(x, y, r, r * 0.6)).join(" ")}" fill="#3A4A86"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // bubbles at the edges rise from the floor to y ~1050 and fade; whole cycles over the film, invisible at both ends of a cycle
${BUB.map(([, , , n], i) => `      tl.fromTo("#bg-b${i}", { y: 0, opacity: 0 }, { keyframes: { y: [0, -500], opacity: [0, 0.5, 0.5, 0] }, duration: ${(P / n).toFixed(5)}, ease: "none", repeat: ${n - 1} }, ${(((i * 0.37) % 1) * 0).toFixed(2)});`).join("\n")}
      // seaweed sways: an even number of half-cycles over the film, so the last frame leads straight back into frame 0
${WEED.map(([x, y], i) => `      gsap.set("#bg-w${i}", { svgOrigin: "${x} ${y}" });
      tl.fromTo("#bg-w${i}", { rotation: ${i % 2 ? 3 : -3} }, { rotation: ${i % 2 ? -3 : 3}, duration: ${(P / (2 * (5 + i))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (5 + i) - 1} }, 0);`).join("\n")}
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
  // proud of his cardboard arms: looks down at them, grin
  proud:      { eye: 1.05, ps: 1, px: -4, py: 10, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.85, aR: -55, aL: 55 },
  // reaching for the two mini boxes at his left side: pupils left/down, mouth open, left arm out
  reach:      { eye: 1.08, ps: 0.9, px: -18, py: 10, bL: -14, bR: -14, tL: -2, tR: -2, mx: 0.7, my: 0.8, g: 0, aR: -30, aL: 80 },
  // two shells in his mouth: eyes wide open, mouth open behind the shells
  shells:     { eye: 1.1, ps: 0.85, px: 0, py: 2, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0.75, my: 0.6, g: 0, aR: -45, aL: 45 },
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
const LOOPK = C.c17[0];
const ARMS_T = f2(C.c08[0] + 0.35);   // he ties on eight cardboard arms (they come up from below to his waist)
const BOX_T = f2(C.c13[0] + 0.15);    // "8 von 8": two mini boxes pop up at his left side ...
const OPEN_T = f2(BOX_T + 0.5);       // ... he opens BOTH lids at once ...
const FLY_T = f2(OPEN_T + 0.1);       // ... both shells fly into his mouth
const BOXOFF_T = f2(OPEN_T + 0.85);   // the boxes pop away
const GULP_T = f2(C.c14[0] + 0.75);   // he gulps the shells down
const WAVE_T = f2(C.c16[0] + 0.25);   // he waves with all eight cardboard arms
const OFF_T = f2(LOOPK - 0.62);       // soft loop end: the cardboard arms fall out of the picture ...
const SOFT_T = f2(LOOPK - 0.5);       // ... his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "curious"], [C.c04[0], "look"], [C.c05[0], "curious"], [C.c06[0], "wow"], [C.c07[0], "look"],
  [C.c08[0], "surprised"], [f2(ARMS_T + 0.3), "proud"], [C.c09[0], "wow"], [C.c10[0], "worried"], [C.c11[0], "impressed"], [C.c12[0], "happy"],
  [C.c13[0], "hungry"], [f2(BOX_T + 0.2), "reach"], [f2(FLY_T + 0.28), "shells"], [f2(GULP_T + 0.15), "happy"], [C.c15[0], "shock"],
  [C.c16[0], "happy"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { ARMS_T, BOX_T, OPEN_T, FLY_T, BOXOFF_T, GULP_T, WAVE_T, OFF_T, SOFT_T, LOOPK,
  PLATE_TIMES: [f2(ARMS_T + 0.6), f2(FLY_T + 0.5)],
  EXEMPT: { "k-arms": [[ARMS_T, LOOPK]] } };

// the cardboard arms (svg 395 x 170, placed at local x -100 / y 214 in Klotz's 260 x 286 box): a cardboard belt with tape around his
// waist, eight wavy cardboard strips with marker dots as suckers; the right ones stay short (screen x <= ~962)
const ASTR = ["M150 56 C120 70 70 60 42 80 C18 96 22 120 42 112", "M165 58 C140 90 100 100 82 124 C66 144 86 158 100 145",
  "M186 60 C176 95 152 115 152 140 C152 158 172 160 176 146", "M210 60 C212 95 200 120 210 144 C216 158 236 152 230 140",
  "M238 60 C248 95 240 118 254 140 C264 156 282 146 274 134", "M262 58 C280 88 296 102 304 124 C310 142 294 150 286 140",
  "M288 58 C306 76 322 84 330 100 C336 116 320 124 312 114", "M312 54 C326 58 336 62 338 76 C340 90 326 94 320 84"];
const AROOT = ASTR.map((d) => d.match(/^M(\S+) (\S+)/).slice(1, 3).join(" "));
const ARMS = SV(395, 170, `${ASTR.map((d, i) => `<g id="k-a${i}"><path d="${d}" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CARD}" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CARDD}" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 17" stroke-dashoffset="-12"/></g>`).join("")}
  <path d="${rr(124, 20, 214, 42, 14)}" fill="${CARD}" stroke="${K}" stroke-width="6"/><path d="M140 34 H320" stroke="${CARDL}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(216, 16, 30, 50, 4)}" fill="#EDE6CC" stroke="${K}" stroke-width="4" opacity=".95"/>`);
const SHELLS = `<g id="k-shells" opacity="0"><g id="k-shA"><g transform="scale(.46)">${SHELL()}</g></g><g id="k-shB"><g transform="scale(.46)">${SHELL()}</g></g></g>
  `;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8").replace('<g id="k-tears"', SHELLS + '<g id="k-tears"');
// shell positions in body-svg units (body svg 300 x 330 drawn at 260 x 286 px, 0.867 px per unit)
const SHA = [-271, 290], SHB = [-133, 290], MOA = [130, 238], MOB = [170, 238];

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
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set("#k-arms", { opacity: 0, y: 0 });
${ASTR.map((_, i) => `      gsap.set("#k-a${i}", { svgOrigin: "${AROOT[i]}", rotation: 0 });`).join("\n")}
      gsap.set(["#k-bxA", "#k-bxB"], { opacity: 0, scale: 1, transformOrigin: "50% 100%" });
      gsap.set(["#k-bxA-ld", "#k-bxB-ld"], { svgOrigin: "20 104", rotation: 0, y: 0 });
      gsap.set("#k-shells", { opacity: 0 });
      gsap.set("#k-shA", { x: ${SHA[0]}, y: ${SHA[1]}, rotation: 0, scale: 1 }); gsap.set("#k-shB", { x: ${SHB[0]}, y: ${SHB[1]}, rotation: 0, scale: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // the fans are angry: a sweat drop again
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(C.c10[0] + 0.3)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(C.c10[0] + 1.2)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(C.c10[0] + 1.85)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
const wiggle = (t, d, amp, per) => ASTR.map((_, i) => loopKF(`#k-a${i}`, `{ rotation: [0, ${(i % 2 ? 1 : -1) * amp * (i >= 5 ? 0.5 : 1)}, 0, ${(i % 2 ? -1 : 1) * amp * (i >= 5 ? 0.5 : 1)}, 0] }`, t, d, per)).join("\n");
kJs += `      // GAG 1 (${ARMS_T}): he ties on eight cardboard arms - they come up from below to his waist, he hops, they wiggle
      tl.fromTo("#k-arms", { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, ${ARMS_T});
      tl.to("#k-sq", { keyframes: { y: [0, 8, -16, 0] }, duration: 0.45, ease: "none" }, ${ARMS_T});
${wiggle(f2(ARMS_T + 0.35), 1.0, 12, 0.5)}
      // the world champion: the arms wiggle with joy
${wiggle(f2(C.c12[0] + 0.25), 1.4, 12, 0.35)}
      // GAG 2 (${BOX_T}): two mini boxes pop up at his left side, shells inside; (${OPEN_T}) both lids open at once;
      // (${FLY_T}) both shells fly into his mouth; (${BOXOFF_T}) the boxes pop away
      tl.fromTo(["#k-bxA", "#k-bxB"], { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: false, stagger: 0.06 }, ${BOX_T});
      tl.fromTo("#k-shells", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, ${BOX_T});
      tl.to(["#k-bxA-ld", "#k-bxB-ld"], { rotation: -60, y: -8, duration: 0.18, ease: "power2.out" }, ${OPEN_T});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.94, 1.03, 1] }, duration: 0.3, ease: "none" }, ${OPEN_T});
      tl.to("#k-shA", { keyframes: { x: [${SHA[0]}, -50, ${MOA[0]}], y: [${SHA[1]}, 130, ${MOA[1]}], rotation: [0, -40, -22], scale: [1, 1, 0.9] }, duration: 0.4, ease: "none" }, ${FLY_T});
      tl.to("#k-shB", { keyframes: { x: [${SHB[0]}, 40, ${MOB[0]}], y: [${SHB[1]}, 150, ${MOB[1]}], rotation: [0, 30, 22], scale: [1, 1, 0.9] }, duration: 0.4, ease: "none" }, ${f2(FLY_T + 0.06)});
      tl.to(["#k-bxA", "#k-bxB"], { opacity: 0, scale: 0.6, duration: 0.2, ease: "power2.in" }, ${BOXOFF_T});
      tl.set(["#k-bxA-ld", "#k-bxB-ld"], { rotation: 0, y: 0 }, ${f2(BOXOFF_T + 0.25)});
      // (${GULP_T}) gulp: both shells slip into his mouth
      tl.to(["#k-shA", "#k-shB"], { x: 150, y: 232, scale: 0, duration: 0.25, ease: "power2.in" }, ${GULP_T});
      tl.set("#k-shells", { opacity: 0 }, ${f2(GULP_T + 0.26)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 1.05, 0.95, 1] }, duration: 0.3, ease: "none" }, ${f2(GULP_T + 0.2)});
      // (${WAVE_T}) he waves with all eight cardboard arms (and his own two)
${wiggle(WAVE_T, f2(OFF_T - WAVE_T - 0.05), 16, 0.5)}
      tl.to("#k-armL", { keyframes: { rotation: [35, 120, 80, 120, 80, 120, 35] }, duration: ${f2(OFF_T - WAVE_T - 0.15)}, ease: "none" }, ${f2(WAVE_T + 0.1)});
      // soft loop end: (${OFF_T}) the cardboard arms fall down out of the picture; (${SOFT_T}) frame-0 face
      tl.to("#k-arms", { y: 330, duration: 0.45, ease: "power2.in" }, ${OFF_T});
      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set("#k-arms", { opacity: 0, y: 0 }, ${LOOPK});
${ASTR.map((_, i) => `      tl.set("#k-a${i}", { rotation: 0 }, ${LOOPK});`).join("\n")}
      tl.set(["#k-bxA", "#k-bxB"], { opacity: 0, scale: 1 }, ${LOOPK});
      tl.set("#k-shells", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       cardboard arms x 600-~962 / y 1694-1864 (screen); mini boxes x 410-520 and 530-640 / y 1656-1766. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-arms { left: -100px; top: 214px; width: 395px; height: 170px; }
    #k-bxA { left: -290px; top: 176px; width: 110px; height: 110px; }
    #k-bxB { left: -170px; top: 176px; width: 110px; height: 110px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-arms" class="k-prop">${ARMS}</div>
      <div id="k-bxA" class="k-prop">${BOX("k-bxA", false)}</div>
      <div id="k-bxB" class="k-prop">${BOX("k-bxB", false)}</div>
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
const PUNCH_T = c("c15");
const sfx = [
  [0.0, "blubb", 0.22], [0.3, "boing", 0.12], [0.35, "chime", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop1", 0.2], [c("c02") + 0.2, "blubb", 0.2], [c("c02") + 0.35, "pop2", 0.14],
  [c("c03") - 0.05, "whoosh2", 0.2], [c("c03"), "splash", 0.22], [c("c03") + 0.08, "splash", 0.16], [c("c03") + 0.5, "blubb", 0.18],
  [c("c04"), "pop1", 0.18], [c("c04") + 0.2, "plopp", 0.16], [c("c04") + 0.35, "plopp", 0.14], [c("c04") + 0.45, "sparkle", 0.1], [c("c04") + 0.6, "pop2", 0.14], [c("c04") + 0.75, "pop2", 0.12],
  [c("c05"), "pop1", 0.18], [c("c05") + 0.3, "hmm", 0.14], [c("c05") + 0.45, "hop", 0.08],
  [c("c06"), "pop2", 0.2], [c("c06") + 0.45, "lid", 0.3], [c("c06") + 0.6, "blubb", 0.14], [c("c06") + 0.75, "ding", 0.18],
  [c("c07") - 0.05, "whoosh1", 0.18], [c("c07"), "paper", 0.18], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [c("c07") + 0.15 + i * 0.09, "blip", 0.07]), [c("c07") + 0.1, "slide", 0.14],
  [c("c08"), "pop1", 0.18], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [c("c08") + 0.15 + i * 0.14, "tick", 0.16]), [ARMS_T, "rustle", 0.2], [ARMS_T + 0.05, "hop", 0.1],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop2", 0.18], [c("c09") + 0.5, "lid", 0.3], [c("c09") + 0.62, "blubb", 0.12], [c("c09") + 0.8, "ding", 0.18],
  [c("c10"), "pop1", 0.18], [c("c10") + 0.05, "grumble", 0.22], [c("c10") + 0.3, "boing", 0.1], [c("c10") + 0.5, "plopp", 0.1],
  [c("c11") - 0.05, "whoosh1", 0.2], [c("c11"), "pop2", 0.18], [c("c11") + 0.2, "roll", 0.22], [c("c11") + 0.55, "lid", 0.3], [c("c11") + 0.85, "ding", 0.18],
  [c("c12"), "fanfare2", 0.2], [c("c12") + 0.15, "stadium", 0.3], [c("c12") + 0.3, "sparkle", 0.12],
  [c("c13"), "pop1", 0.18], [c("c13") + 0.35, "ding", 0.2], [c("c13") + 0.55, "chime", 0.1], [BOX_T, "plopp", 0.16], [OPEN_T, "lid", 0.3], [OPEN_T + 0.02, "lid", 0.2], [FLY_T + 0.36, "plopp", 0.18],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14"), "pop2", 0.18], [c("c14") + 0.5, "lid", 0.3], [c("c14") + 0.8, "ding", 0.18], [GULP_T, "gulp", 0.22],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.36, "stempel", 0.34], [PUNCH_T + 0.38, "thump", 0.12], [PUNCH_T + 0.5, "sparkle", 0.14], [PUNCH_T + 0.9, "cheer", 0.14],
  [c("c16"), "pop2", 0.2], [c("c16") + 0.3, "flutter", 0.12], [WAVE_T, "rustle", 0.12], [c("c16") + 1.2, "flutter", 0.1],
  [OFF_T + 0.1, "fall", 0.1], [LOOPK - 0.15, "whoosh2", 0.22], [LOOPK, "blubb", 0.2], [LOOPK + 0.3, "boing", 0.1],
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
