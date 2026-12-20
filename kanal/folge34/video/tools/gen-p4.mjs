// ================= backgrounds (three looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// A swamp forest in the US South (moss hanging from the top, two mossy side trunks, misty cypress silhouettes low at the sides, warm
// autumn light low, dark water with lily pads and cypress knees, fireflies) for the hunt and the loop; B a Brooklyn street at dusk
// (brick walls at the sides, distant houses low, a gas lamp, cobblestones); C a German fair hall inside (roof truss and lamps at the
// very top, timber-framed side walls, a plank floor, distant stands) =================
{
  const P = LAST + 1 / 30;
  const R = mulberry32(3434);
  const moss = (x0, n, len) => { let d = ""; for (let i = 0; i < n; i++) { const x = x0 + i * 14 + R() * 8, l = len * (0.6 + R() * 0.5); d += `M${f1(x)} 0 C${f1(x + 6)} ${f1(l * 0.4)} ${f1(x - 6)} ${f1(l * 0.7)} ${f1(x + 2)} ${f1(l)} `; } return d; };
  let mossTop = moss(120, 9, 200) + moss(420, 7, 150) + moss(760, 10, 230);
  let lily = "", knees = "", ff = "", rip = "";
  for (let i = 0; i < 9; i++) { const x = f1(60 + R() * 960), y = f1(1560 + R() * 320), r = f1(26 + R() * 22); lily += `<path d="M${x} ${y} m-${r} 0 a${r} ${f1(r * 0.42)} 0 1 0 ${f1(2 * r)} 0 a${r} ${f1(r * 0.42)} 0 1 0 -${f1(2 * r)} 0 Z" fill="#3E6A3A" stroke="#0A0F22" stroke-width="4"/><path d="M${x} ${y} l${f1(r * 0.8)} -${f1(r * 0.25)}" stroke="#16302A" stroke-width="5"/>`; }
  for (const [x, h] of [[150, 60], [200, 40], [870, 70], [930, 44], [560, 36]]) knees += `<path d="M${x - 22} 1500 Q${x - 6} ${1500 - h} ${x} ${1500 - h} Q${x + 6} ${1500 - h} ${x + 22} 1500 Z" fill="#3A2C24" stroke="#0A0F22" stroke-width="4"/>`;
  for (let i = 0; i < 12; i++) rip += `M${f1(R() * 1000)} ${f1(1520 + R() * 380)} h${f1(40 + R() * 80)} `;
  const FF = [[90, 180], [300, 110], [520, 210], [700, 150], [960, 230], [60, 1440], [1010, 1400], [420, 1560], [780, 1600]];
  const trunkSide = (x, dir) => `<path d="M${x} 0 H${x + dir * 96} C${x + dir * 80} 600 ${x + dir * 86} 1200 ${x + dir * 120} 1500 H${x} Z" fill="#14231F" stroke="#0A0F22" stroke-width="6"/>
      <path d="M${x + dir * 40} 260 C${x + dir * 44} 500 ${x + dir * 36} 800 ${x + dir * 48} 1100" fill="none" stroke="#0E1A17" stroke-width="8" stroke-linecap="round"/>
      <path d="M${x + dir * 96} 300 C${x + dir * 104} 360 ${x + dir * 92} 400 ${x + dir * 100} 460 M${x + dir * 90} 520 C${x + dir * 98} 580 ${x + dir * 88} 610 ${x + dir * 96} 680" fill="none" stroke="#5E7A52" stroke-width="7" stroke-linecap="round"/>`;
  const cypress = (x, w, h) => `<path d="M${x - w / 2} 1480 C${x - w / 2} ${1480 - h * 0.5} ${x - w * 0.18} ${1480 - h * 0.9} ${x} ${1480 - h} C${x + w * 0.18} ${1480 - h * 0.9} ${x + w / 2} ${1480 - h * 0.5} ${x + w / 2} 1480 Z" fill="#22403A"/>`;
  // B: brick walls, houses, a gas lamp, cobbles
  let bricks = "", cob = "", houses = "";
  for (let y = 0; y < 1480; y += 40) for (const [x0, x1] of [[0, 92], [988, 1080]]) for (let x = x0 - ((y / 40) % 2) * 30; x < x1; x += 60) bricks += `M${Math.max(x0, x) + 3} ${y + 3} H${Math.min(x1, x + 57)} V${y + 37} H${Math.max(x0, x) + 3} Z `;
  for (let i = 0; i < 80; i++) { const x = f1(R() * 1080), y = f1(1500 + R() * 410), rx = f1(18 + R() * 12); cob += ell(x, y, rx, f1(rx * 0.5)) + " "; }
  for (const [x, w, h] of [[100, 150, 360], [250, 120, 260], [830, 120, 300], [940, 140, 400]]) { houses += `<path d="M${x} 1480 V${1480 - h} H${x + w} V1480 Z" fill="#2A2350"/>`; for (let k = 0; k < Math.floor(h / 90); k++) houses += `<path d="M${x + 20} ${1480 - h + 30 + k * 90} h26 v34 h-26 Z M${x + w - 46} ${1480 - h + 30 + k * 90} h26 v34 h-26 Z" fill="#FFD98A" opacity="${k % 2 ? 0.55 : 0.85}"/>`; }
  // C: roof truss, lamps, side walls, planks, distant stands
  let truss = "", planks = "", lamps = "", wallC = "";
  for (let i = 0; i < 6; i++) { const x = i * 216; truss += `M${x} 40 L${x + 108} 200 L${x + 216} 40 M${x + 108} 200 V40 `; }
  for (let y = 1490; y < 1920; y += 56) planks += `M0 ${y} H1080 `;
  for (let i = 0; i < 14; i++) planks += `M${f1(R() * 1080)} ${1490 + Math.floor(R() * 8) * 56} v56 `;
  for (const x of [200, 540, 880]) lamps += `<path d="M${x} 40 V170" stroke="#0A0F22" stroke-width="5"/><path d="M${x - 40} 210 Q${x} 150 ${x + 40} 210 Z" fill="#3A2A20" stroke="#0A0F22" stroke-width="5"/><path d="${circ(x, 220, 16)}" fill="#FFE7A6"/>`;
  for (const [x0, x1] of [[0, 66], [1014, 1080]]) { wallC += `<path d="M${x0} 260 H${x1} V1480 H${x0} Z" fill="#E9D4A8"/>`; for (let y = 260; y < 1480; y += 240) wallC += `<path d="M${x0} ${y} H${x1} M${x0} ${y} L${x1} ${y + 240} M${x1} ${y} L${x0} ${y + 240}" stroke="#5A3A20" stroke-width="14"/>`; wallC += `<path d="M${x0 === 0 ? 62 : 1018} 260 V1480" stroke="#5A3A20" stroke-width="16"/>`; }
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-a { background: linear-gradient(180deg, #0D1E2A 0%, #102631 38%, #1B3836 72%, #3D4A30 92%, #4A4628 100%); }
    #bg-b { background: linear-gradient(180deg, #14163A 0%, #1B1A44 40%, #33285A 75%, #5A3450 100%); }
    #bg-c { background: linear-gradient(180deg, #231611 0%, #2C1A14 40%, #3E2519 78%, #4E2E1C 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
    .bg-ff { position: absolute; width: 18px; height: 18px; border-radius: 50%; background: #FFE98A; box-shadow: 0 0 14px 6px rgba(255,233,138,.45); }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 1240 C200 1210 400 1260 600 1236 C800 1214 940 1250 1080 1232 V1480 H0 Z" fill="#C99A4E" opacity=".10"/>
        ${cypress(60, 170, 420)}${cypress(190, 120, 300)}${cypress(900, 130, 340)}${cypress(1030, 170, 450)}
        <path d="${ell(260, 1400, 380, 46)} ${ell(820, 1420, 380, 40)}" fill="#DCE8DE" opacity=".10"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#13302E"/><path d="M0 1480 H1080" stroke="#2E5248" stroke-width="8"/>
        <path d="${rip}" stroke="#2E5A50" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        ${knees}${lily}
        ${trunkSide(0, 1)}${trunkSide(1080, -1)}
        <path d="M0 0 H1080 V34 C900 60 700 40 540 56 C380 70 200 44 0 64 Z" fill="#14231F"/>
        <path d="${mossTop}" fill="none" stroke="#5E7A52" stroke-width="8" stroke-linecap="round"/>
      </svg>
${FF.map(([x, y], i) => `      <div id="bg-ff${i}" class="bg-ff" style="left:${x}px;top:${y}px;"></div>`).join("\n")}
    </div>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="${circ(160, 110, 3)} ${circ(420, 70, 2.5)} ${circ(640, 150, 3)} ${circ(860, 90, 2.5)} ${circ(300, 210, 2)} ${circ(760, 230, 2)}" fill="#FFF6D8" opacity=".7"/>
        ${houses}
        <path d="M0 0 H92 V1480 H0 Z M988 0 H1080 V1480 H988 Z" fill="#5A2A24"/><path d="${bricks}" fill="#8A3E30"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#33304A"/><path d="${cob}" fill="#45405E" stroke="#26233A" stroke-width="3"/>
        <path d="M0 1480 H1080" stroke="#6A6488" stroke-width="12"/>
        <path d="M120 1480 V1060" stroke="#0A0F22" stroke-width="22"/><path d="M120 1480 V1060" stroke="#2A2A3A" stroke-width="12"/>
        <path d="M92 1060 H148 L140 1000 H100 Z" fill="#FFE7A6" stroke="#0A0F22" stroke-width="6" stroke-linejoin="round"/><path d="M90 1000 H150 L120 972 Z" fill="#2A2A3A" stroke="#0A0F22" stroke-width="6" stroke-linejoin="round"/>
      </svg>
      <div id="bg-lg" style="position:absolute;left:30px;top:930px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle, rgba(255,231,166,.45), rgba(255,231,166,0) 70%);"></div>
    </div>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V40 H0 Z" fill="#1A0F0B"/><path d="${truss}" fill="none" stroke="#5A3A20" stroke-width="16" stroke-linejoin="round"/><path d="M0 40 H1080" stroke="#5A3A20" stroke-width="20"/>
        ${lamps}
        <path d="M120 1480 V1240 H330 V1480 Z M760 1480 V1260 H960 V1480 Z" fill="#3A2418"/><path d="M110 1240 H340 L320 1200 H130 Z M750 1260 H970 L950 1220 H770 Z" fill="#7A3020"/>
        ${wallC}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#7A4A26"/><path d="${planks}" stroke="#5A3418" stroke-width="5"/><path d="M0 1480 H1080" stroke="#3A2010" stroke-width="10"/>
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; at the loop the swamp is back (frame 0)
      // A is the base layer (always there); B and C cover it in their scenes
      gsap.set(["#bg-b", "#bg-c"], { opacity: 0 });
      tl.set("#bg-b", { opacity: 1 }, ${C.c08[0]});
      tl.set("#bg-b", { opacity: 0 }, ${C.c13[0]}); tl.set("#bg-c", { opacity: 1 }, ${C.c13[0]});
      tl.set("#bg-c", { opacity: 0 }, ${C.c16[0]});
      // fireflies: whole cycles over the film, so the last frame leads straight back into frame 0
${FF.map((_, i) => { const n = [14, 18, 22, 16, 20, 12, 24, 18, 14][i]; return `      tl.fromTo("#bg-ff${i}", { opacity: 1, scale: 1 }, { opacity: 0.25, scale: 0.5, duration: ${(P / (2 * n)).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1} }, 0);`; }).join("\n")}
      tl.fromTo("#bg-lg", { opacity: 1 }, { opacity: 0.6, duration: ${(P / 24).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 23 }, 0);
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}
// ================= Klotz (rig from Folge 1-33 at his usual place) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // hiding behind his sign: eyes wide, pupils to the bear (left), worried brows (the sign covers his mouth)
  scared:     { eye: 1.14, ps: 0.72, px: -16, py: -2, bL: -18, bR: -18, tL: -14, tR: -14, mx: 0.5, my: 0.6, g: 0, aR: -40, aL: 30 },
  // cuddles his mini teddy (left): happy grin, pupils to the teddy
  love:       { eye: 1.04, ps: 1, px: -16, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.85, aR: -35, aL: 35 },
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
// ---------- Klotz gag (Folge 34) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const SIGN_T = f2(C.c04[0] + 0.15);   // the bear appears: he grabs his own little sign and hides behind it
const SIGNOFF_T = f2(C.c06[0] + 0.6); // "NEIN!": relieved, he lets the sign fall out of the picture
const TED_T = f2(C.c10[0] + 0.55);    // the plush bear is sewn: a mini teddy pops onto his raised hand, he cuddles it
const CARRY_T = f2(TED_T + 1.45);     // then he holds it at his side
const RAIN_T = f2(C.c15[0] + 0.3);    // "3.000 STUECK!": mini teddies rain around him
const TDROP_T = f2(LOOPK - 1.5);      // his teddy slips from his hand and falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[SIGN_T, f2(SIGNOFF_T + 0.35)], [TED_T, f2(TDROP_T + 0.35)]], R: [[SIGN_T, f2(SIGNOFF_T + 0.35)]] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [SIGN_T, "scared"], [C.c05[0], "scared"], [SIGNOFF_T, "happy"], [C.c07[0], "surprised"],
  [C.c08[0], "impressed"], [C.c09[0], "look"], [C.c10[0], "surprised"], [f2(TED_T + 0.3), "love"], [C.c11[0], "happy"], [C.c12[0], "wow"],
  [C.c13[0], "surprised"], [C.c14[0], "impressed"], [C.c15[0], "shock"], [C.c16[0], "curious"], [f2(TDROP_T + 0.1), "surprised"],
  [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const unwrap = (a, ref) => { while (a - ref > 180) a -= 360; while (a - ref < -180) a += 360; return a; };
const EXEMPT = {};
const segs = (sel, P, t0, d) => { const n = P.length - 1, sd = f2(d / n); let o = "";
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${JSON.stringify(P[k]).replace(/"(\w+)":/g, "$1: ")}, { ...${JSON.stringify(P[k + 1]).replace(/"(\w+)":/g, "$1: ")}, duration: ${sd}, ease: "none", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const route = (W, n) => { const out = [W[0]]; for (let i = 1; i < W.length; i++) for (let k = 1; k <= n; k++) out.push(lerp(W[i - 1], W[i], k / n)); return out; };
const poseOf = (side, H, prev) => { const [px, py] = PIV[side], dx = H[0] - px, dy = H[1] - py; let a = (Math.atan2(-dx, dy) * 180) / Math.PI; if (prev != null) a = unwrap(a, prev);
  return { rotation: f1(a), scaleY: f2(Math.max(0.55, Math.hypot(dx, dy) / 80)) }; };
const poses = (side, Hs, a0) => { let prev = a0; return Hs.map((H) => { const q = poseOf(side, H, prev); prev = q.rotation; return q; }); };
let gag = "";
// --- the sign: a small wooden board (body units x 34-266, y 196-320) with a drawn mini Klotz; both hands grip its side edges ---
const SG = { x: 34, y: 196, w: 232, h: 124 }, SGLOW = 34;
{
  const restL = moodAt(SIGN_T - 0.01).aL, restR = moodAt(SIGN_T - 0.01).aR;
  const gripL = [SG.x + 4, SG.y + 62], gripR = [SG.x + SG.w - 4, SG.y + 62];
  const lowL = [gripL[0], gripL[1] + SGLOW], lowR = [gripR[0], gripR[1] + SGLOW];
  const H0L = handAt("L", restL, 1), H0R = handAt("R", restR, 1);
  const inL = poses("L", route([H0L, lowL], 3), restL), inR = poses("R", route([H0R, lowR], 3), restR);
  const upL = poses("L", route([lowL, gripL], 3), inL[inL.length - 1].rotation), upR = poses("R", route([lowR, gripR], 3), inR[inR.length - 1].rotation);
  const offL = moodAt(SIGNOFF_T + 0.05).aL, offR = moodAt(SIGNOFF_T + 0.05).aR;
  const outL = poses("L", route([gripL, handAt("L", offL, 1)], 3), upL[upL.length - 1].rotation), outR = poses("R", route([gripR, handAt("R", offR, 1)], 3), upR[upR.length - 1].rotation);
  outL[outL.length - 1] = { rotation: f1(unwrap(offL, outL[outL.length - 2].rotation)), scaleY: 1 }; outR[outR.length - 1] = { rotation: f1(unwrap(offR, outR[outR.length - 2].rotation)), scaleY: 1 };
  EXEMPT["k-sg"] = [[SIGN_T, f2(SIGNOFF_T + 1.0)]];
  const t1 = f2(SIGN_T + 0.15), t2 = f2(SIGN_T + 0.3);
  gag += `      // (${SIGN_T}) the bear appears: both hands grab his own little sign (low), lift it up to just below his eyes; he hides and trembles
      tl.set(["#k-armL", "#k-armR"], { opacity: 0 }, ${SIGN_T});
      tl.set("#k-afL", { opacity: 1, rotation: ${inL[0].rotation}, scaleY: 1 }, ${SIGN_T}); tl.set("#k-afR", { opacity: 1, rotation: ${inR[0].rotation}, scaleY: 1 }, ${SIGN_T});
${segs("#k-afL", inL, SIGN_T, 0.15)}${segs("#k-afR", inR, SIGN_T, 0.15)}      tl.set("#k-sg", { x: 0, y: ${f1(SGLOW * U)}, rotation: 0 }, ${SIGN_T});
      tl.fromTo("#k-sg", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "power3.out", immediateRender: false }, ${SIGN_T});
${segs("#k-afL", upL, t1, 0.15)}${segs("#k-afR", upR, t1, 0.15)}      tl.fromTo("#k-sg", { y: ${f1(SGLOW * U)} }, { y: 0, duration: 0.15, ease: "none", immediateRender: false }, ${t1});
      tl.to("#k-sq", { keyframes: { x: [0, -3, 3, -3, 3, -2, 2, 0] }, duration: 0.5, ease: "none" }, ${f2(t2 + 0.1)});
      tl.to("#k-sq", { keyframes: { x: [0, -3, 3, -3, 3, -2, 2, 0] }, duration: 0.5, ease: "none" }, ${f2(C.c05[0] + 0.2)});
      tl.to("#k-sg", { keyframes: { rotation: [0, -3, 3, 0] }, duration: 0.6, ease: "none" }, ${f2(C.c05[0] + 0.9)});
      // (${SIGNOFF_T}) relieved: he lets go, the sign falls out of the picture, the arms go back
      tl.fromTo("#k-sg", { y: 0, rotation: 0 }, { y: 640, rotation: 35, duration: 0.6, ease: "power2.in", immediateRender: false }, ${SIGNOFF_T});
      tl.to("#k-sg", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(SIGNOFF_T + 0.56)});
${segs("#k-afL", outL, f2(SIGNOFF_T + 0.03), 0.24)}${segs("#k-afR", outR, f2(SIGNOFF_T + 0.03), 0.24)}      tl.set(["#k-afL", "#k-afR"], { opacity: 0 }, ${f2(SIGNOFF_T + 0.3)});
      tl.set("#k-armL", { opacity: 1, rotation: ${outL[outL.length - 1].rotation} }, ${f2(SIGNOFF_T + 0.3)}); tl.set("#k-armR", { opacity: 1, rotation: ${outR[outR.length - 1].rotation} }, ${f2(SIGNOFF_T + 0.3)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.03, 1] }, duration: 0.35, ease: "none" }, ${SIGNOFF_T});
`;
}
// --- the mini teddy (TS body units wide) on his left hand: next to his face to cuddle, then at his side ---
const TS = 104, TH = f1(TS * 370 / 300);
const TB0 = [-30, 150];           // hand point while cuddling: left of his face, at eye height
const TCARRY = [-4, 252];         // hand point while carrying (near his rest pose)
{
  const rest = moodAt(TED_T - 0.01).aL;
  const H0 = handAt("L", rest, 1), H1 = [TB0[0], TB0[1] + 18];
  const up = route([H0, H1], 5), pu = poses("L", up, rest);
  const dn = route([H1, TCARRY], 4), pd = poses("L", dn, pu[pu.length - 1].rotation);
  const endA = moodAt(TDROP_T + 0.4).aL;
  const back = route([TCARRY, handAt("L", endA, 1)], 2), pb = poses("L", back, pd[pd.length - 1].rotation);
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const tAt = (H) => ({ x: f1((H[0] - TB0[0]) * U), y: f1((H[1] - 18 - (TB0[1])) * U) }); // teddy bottom on top of the hand
  const tdn = dn.map((H) => tAt(H));
  const last = tdn[tdn.length - 1];
  EXEMPT["k-td"] = [[TED_T, f2(TDROP_T + 1.2)]];
  EXEMPT["k-ht0"] = [[TED_T, f2(TED_T + 1.9)]]; EXEMPT["k-ht1"] = EXEMPT["k-ht0"];
  const tin = f2(TED_T + 0.3);
  gag += `      // (${TED_T}) his left hand goes up; a mini teddy pops onto it next to his face; he cuddles it (hearts, squeeze, the teddy wiggles)
      tl.set("#k-armL", { opacity: 0 }, ${TED_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${TED_T});
${segs("#k-afL", pu, TED_T, 0.3)}      tl.set("#k-td", { x: 0, y: 0, rotation: 0 }, ${tin});
      tl.fromTo("#k-td", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, ${tin});
      tl.to("#k-td", { keyframes: { rotation: [0, 10, -8, 6, 0] }, duration: 0.8, ease: "none" }, ${f2(tin + 0.2)});
      tl.to("#k-sq", { keyframes: { scaleX: [1, 0.94, 1.03, 0.96, 1], scaleY: [1, 1.04, 0.98, 1.02, 1] }, duration: 0.7, ease: "none" }, ${f2(tin + 0.25)});
${[0, 1].map((i) => `      tl.fromTo("#k-ht${i}", { opacity: 0, scale: 0.3, y: 0 }, { opacity: 1, scale: 1, y: -20, duration: 0.25, ease: "power3.out", immediateRender: false }, ${f2(tin + 0.2 + i * 0.2)});
      tl.to("#k-ht${i}", { y: -60, opacity: 0, duration: 0.45, ease: "power1.in" }, ${f2(tin + 0.75 + i * 0.2)});`).join("\n")}
      // (${CARRY_T}) he lowers it and holds it at his side
${segs("#k-afL", pd, CARRY_T, 0.32)}${segs("#k-td", tdn, CARRY_T, 0.32)}${loopKF("#k-td", "{ rotation: [0, -6, 0, 6, 0] }", f2(CARRY_T + 0.4), f2(TDROP_T - CARRY_T - 0.5), 1.6)}
      // (${TDROP_T}) it slips off his hand and falls out of the picture, the hand goes back
      tl.fromTo("#k-td", { y: ${last.y}, rotation: 0 }, { y: ${f1(last.y + 520)}, rotation: -90, duration: 0.6, ease: "power2.in", immediateRender: false }, ${TDROP_T});
      tl.to("#k-td", { opacity: 0, duration: 0.05, ease: "none" }, ${f2(TDROP_T + 0.56)});
${segs("#k-afL", pb, f2(TDROP_T + 0.05), 0.2)}      tl.set("#k-afL", { opacity: 0 }, ${f2(TDROP_T + 0.26)}); tl.set("#k-armL", { opacity: 1, rotation: ${pb[pb.length - 1].rotation} }, ${f2(TDROP_T + 0.26)});
`;
}
// --- the rain of mini teddies at the punchline (outside his box, in the picture, all gone before the next caption) ---
const RAIN = [[720, 1150, 0], [860, 1190, 0.12], [780, 1130, 0.25], [925, 1260, 0.38], [705, 1290, 0.5], [830, 1150, 0.62], [915, 1140, 0.8], [740, 1210, 0.95], [790, 1240, 1.1], [880, 1300, 1.25]];
{
  RAIN.forEach(([x, y, dt], i) => {
    const t0 = f2(RAIN_T + dt);
    EXEMPT[`k-r${i}`] = [[t0, f2(t0 + 1.2)]];
    gag += `      tl.fromTo("#k-r${i}", { opacity: 0, scale: 0.4, y: 0, rotation: ${i % 2 ? -20 : 20} }, { opacity: 1, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: false }, ${t0});
      tl.fromTo("#k-r${i}", { y: 0, rotation: ${i % 2 ? -20 : 20} }, { y: ${1960 - y}, rotation: ${i % 2 ? 160 : -160}, duration: 0.9, ease: "power2.in", immediateRender: false }, ${t0});
      tl.set("#k-r${i}", { opacity: 0 }, ${f2(t0 + 0.92)});
`;
  });
}
export const KLOTZ_INFO = { SIGN_T, SIGNOFF_T, TED_T, CARRY_T, RAIN_T, TDROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-sg", "#k-td", "#k-ht0", "#k-ht1", ${RAIN.map((_, i) => `"#k-r${i}"`).join(", ")}`;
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); 
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the props) while his hands hold the sign or the teddy
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// his own sign: a wooden board with a drawn mini Klotz (no text)
const SIGNSVG = SV(232, 124, `<path d="${rr(4, 4, 224, 116, 14)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${rr(16, 16, 200, 92, 8)}" fill="${CREAM}" stroke="${WOODD}" stroke-width="5"/>
  <path d="${rr(86, 26, 60, 66, 18)}" fill="#FF7A1A" stroke="#7A2E00" stroke-width="5"/><path d="${circ(104, 52, 9)} ${circ(128, 52, 9)}" fill="#fff" stroke="#3A1400" stroke-width="3"/><path d="${circ(104, 54, 4)} ${circ(128, 54, 4)}" fill="#141414"/><path d="${ell(116, 76, 6, 7)}" fill="#3A0A0A"/>
  <path d="M30 30 L60 30 M172 94 L202 94" stroke="${WOODD}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);
const sgDiv = `      <div id="k-sg" class="k-prop" style="left:${f1(SG.x * U)}px;top:${f1(SG.y * U)}px;width:${f1(SG.w * U)}px;height:${f1(SG.h * U)}px;">${SIGNSVG}</div>`;
const tdDiv = `      <div id="k-td" class="k-prop" style="left:${f1((TB0[0] - TS / 2) * U)}px;top:${f1((TB0[1] - TH) * U)}px;width:${f1(TS * U)}px;height:${f1(TH * U)}px;transform-origin:50% 100%;">${PLUSH("k-tdp", { bow: true })}</div>`;
const htDiv = [[-10, 20, 56], [40, -10, 44]].map(([x, y, w], i) => `      <div id="k-ht${i}" class="k-prop" style="left:${f1(x * U)}px;top:${f1(y * U)}px;width:${w}px;height:${f1(w * 0.9)}px;">${HEART()}</div>`).join("\n");
const rainDiv = RAIN.map(([x, y], i) => `    <div id="k-r${i}" class="k-prop" style="left:${x - 40}px;top:${y - 50}px;width:80px;height:99px;">${PLUSH(`k-r${i}p`, { bow: i % 2 === 0 })}</div>`).join("\n");
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The sign and the teddy are inside his squash layer (they move with him); the
       front arm copies (#k-arms) are drawn over them, so the hands that hold them stay visible. The rain teddies are in the picture. */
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
${sgDiv}
${tdDiv}
${htDiv}
      ${ARMS}
    </div></div></div>
${rainDiv}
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.5, "hmm", 0.1], [1.2, "croak", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.3, "rustle", 0.12], [c("c02") + 1.1, "chirp", 0.1], [c("c02") + 1.6, "croak", 0.1],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.2, "slide", 0.12], [c("c03") + 0.8, "hmm", 0.14], [c("c03") + 1.2, "chirp", 0.09],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.16], [c("c04") + 0.12, "creak", 0.16], [SIGN_T, "flick", 0.14], [SIGN_T + 0.3, "shrink", 0.08], [c("c04") + 0.75, "drip", 0.1],
  [c("c05"), "pop1", 0.14], [c("c05") + 0.3, "hmm", 0.14], [c("c05") + 0.5, "blip", 0.08], [c("c05") + 0.4, "rattle", 0.06],
  [c("c06") - 0.05, "whoosh2", 0.2], [c("c06") + 0.05, "block", 0.2], [c("c06") + 0.3, "thump", 0.14], [c("c06") + 0.55, "sigh", 0.3], [SIGNOFF_T + 0.25, "fall", 0.08],
  [c("c07"), "pop2", 0.14], [c("c07") + 0.25, "creak", 0.14], [c("c07") + 0.45, "clang", 0.06], [c("c07") + 0.6, "buzz", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "paper", 0.18], [c("c08") + 0.25, "quill", 0.2], [c("c08") + 1.0, "quill", 0.16], [c("c08") + 1.55, "sparkle", 0.1],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop1", 0.14], [c("c09") + 0.05, "rustle", 0.16], [c("c09") + 0.55, "ding", 0.1], [c("c09") + 0.2, "windchime", 0.06],
  [c("c10"), "pop2", 0.14], ...[0.08, 0.2, 0.32].map((x) => [c("c10") + x, "hop", 0.08]), [c("c10") + 0.4, "stitch", 0.2], [c("c10") + 0.95, "stitch", 0.18], [c("c10") + 1.5, "plopp", 0.16], [c("c10") + 1.6, "sparkle", 0.1],
  [TED_T + 0.3, "pop1", 0.14], [TED_T + 0.5, "twinkle", 0.1],
  [c("c11") - 0.05, "whoosh1", 0.18], [c("c11"), "ding", 0.12], [c("c11") + 0.1, "plop", 0.14], [c("c11") + 0.3, "chime", 0.08],
  [c("c12"), "pop2", 0.14], [c("c12") + 0.55, "slide", 0.12], [c("c12") + 0.85, "pop1", 0.16], [c("c12") + 1.1, "shine", 0.12],
  [c("c13") - 0.05, "whoosh2", 0.2], [c("c13"), "rise", 0.12], [c("c13") + 0.3, "handbell", 0.1], [c("c13") + 0.4, "grumble", 0.08],
  [c("c14"), "pop1", 0.14], [c("c14") + 0.35, "ratchet", 0.12], [c("c14") + 0.95, "ratchet", 0.1], [c("c14") + 1.55, "ratchet", 0.1],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.3, "stempel", 0.3], [PUNCH_T + 0.32, "tada", 0.2], ...[0, 1, 2].map((i) => [PUNCH_T + 0.68 + i * 0.25, "box", 0.16]),
  ...RAIN.slice(0, 8).map(([, , dt], i) => [RAIN_T + dt, i % 2 ? "pop2" : "pop1", 0.06]), [RAIN_T + 0.2, "windchime", 0.1],
  [c("c16"), "pop2", 0.18], [c("c16") + 0.25, "blip", 0.08], [c("c16") + 0.4, "blip", 0.08], [c("c16") + 0.55, "blip", 0.08], [c("c16") + 0.6, "twinkle", 0.08],
  [TDROP_T, "fall", 0.08], [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.3, "boing", 0.1],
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
