// ================= own drawings (Folge 40, Berlin 1906) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const CLOUD = (w, h, cs, fill = "#E8E2D4", shade = "#B8AE9A") => SV(w, h, `${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="12"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${fill}"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x + r * 0.25, y + r * 0.3, r * 0.55)}" fill="${shade}" opacity=".45"/>`).join("")}`);
const PUFF = (w, h, seed, fill, shade) => { const R = mulberry32(seed); const n = 5; const cs = Array.from({ length: n }, (_, i) => [f1(w * (0.2 + (0.6 * i) / (n - 1))), f1(h * (0.58 + (R() - 0.5) * 0.2)), f1(Math.min(w / 5.6, h * 0.34) * (0.8 + R() * 0.4))]);
  cs.push([f1(w * 0.42), f1(h * 0.38), f1(Math.min(w / 5.5, h * 0.3))], [f1(w * 0.62), f1(h * 0.36), f1(Math.min(w / 6, h * 0.28))]); return CLOUD(w, h, cs, fill, shade); };
const BUBBLE = (sym = "?") => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  ${sym === "?" ? `<g transform="translate(116 26) scale(0.96)">${inner(QM())}</g>` : `<g transform="translate(92 24) scale(0.98)">${inner(EXM(RED))}</g><g transform="translate(152 24) scale(0.98)">${inner(EXM(RED))}</g>`}`);

// ---------- people: ONLY silhouettes (no face, no portrait, no photo rebuild) ----------
// viewBox 240 x 620, feet at y ~600. Arms <p>-aR (shoulder 170 172) / <p>-aL (shoulder 70 172), legs <p>-lL / <p>-lR (hips 100 / 140, 410).
// kind: civil (jacket, flat cap) | uni (long coat, belt, peaked cap; plain buttons, NO insignia) | soldier (tunic, spiked helmet WITHOUT any
// plate or emblem; o.rifle: a plain stroke over the shoulder, pointing up, never aimed) | mayor (round coat, gold chain of office, plain medallion)
const ARMD = { R: "M170 172 Q186 260 178 350", L: "M70 172 Q54 260 62 350" };
const PERSON = (p, o = {}) => {
  const kind = o.kind || "civil";
  const col = kind === "uni" ? UNI : kind === "soldier" ? "#2C3656" : SIL, dk = kind === "uni" ? UNID : SILD, lt = kind === "uni" ? UNIL : SILL;
  const legTop = kind === "uni" ? 470 : 410;
  const leg = (side, x) => `<g id="${p}-l${side}">${outl(`M${x} ${legTop} V584`, dk, 36, 10)}<path d="${side === "L" ? "M76 576 H116 Q130 588 118 602 H76 Q66 590 76 576 Z" : "M124 576 H164 Q174 590 164 602 H122 Q110 588 124 576 Z"}" fill="#10142A" stroke="${K}" stroke-width="6"/></g>`;
  const body = {
    civil: `<path d="M66 168 Q120 146 174 168 L188 422 H52 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M120 168 V420 M96 162 L120 220 L144 162" fill="none" stroke="${lt}" stroke-width="6" stroke-linejoin="round"/>
      ${o.pockets ? `<path d="M52 300 Q30 312 36 344 Q58 350 70 326 Z M188 300 Q210 312 204 344 Q182 350 170 326 Z" fill="#F4F0E6" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` : `<path d="M70 320 H100 M140 320 H170" stroke="${lt}" stroke-width="6" stroke-linecap="round"/>`}`,
    uni: `<path d="M64 166 Q120 144 176 166 L198 478 H42 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M120 170 V476" stroke="${dk}" stroke-width="6"/><path d="${rr(56, 292, 128, 20, 6)}" fill="${dk}" stroke="${K}" stroke-width="5"/>
      ${[196, 236, 272, 340, 384].map((y) => `<path d="${circ(130, y, 6)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`).join("")}
      <path d="M92 154 H148 L144 178 H96 Z" fill="${dk}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
    soldier: `<path d="M68 168 Q120 148 172 168 L182 422 H58 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="${rr(62, 300, 116, 18, 6)}" fill="#1C2440" stroke="${K}" stroke-width="5"/><path d="M120 172 V420" stroke="#1C2440" stroke-width="6"/>`,
    mayor: `<path d="M62 168 Q120 146 178 168 Q220 300 186 430 H54 Q20 300 62 168 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      ${outl("M84 176 Q120 268 156 176", GOLD, 9, 8)}${[0.2, 0.4, 0.6, 0.8].map((u) => { const x = (1 - u) * (1 - u) * 84 + 2 * u * (1 - u) * 120 + u * u * 156, y = (1 - u) * (1 - u) * 176 + 2 * u * (1 - u) * 268 + u * u * 176; return `<path d="${circ(x, y, 7)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`; }).join("")}
      <path d="${circ(120, 252, 21)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(120, 252, 10)}" fill="${GOLDD}"/>`,
  }[kind];
  const head = `<path d="M104 128 H136 V170 H104 Z" fill="${dk}"/><path d="${circ(120, 100, 44)}" fill="${col}" stroke="${K}" stroke-width="7"/>`;
  const hat = {
    civil: `<path d="M74 96 Q72 54 120 52 Q168 54 166 92 Z" fill="${dk}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M70 90 H174 Q192 96 176 104 H70 Q62 96 70 90 Z" fill="${dk}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`,
    uni: `<path d="M66 82 Q58 50 120 44 Q182 50 174 82 Z" fill="${UNI}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(72, 76, 96, 18, 5)}" fill="${CAPR}" stroke="${K}" stroke-width="5"/>
      <path d="M78 92 Q120 110 162 92 L160 102 Q120 120 80 102 Z" fill="#10142A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
    soldier: `<path d="M76 100 Q74 54 120 52 Q166 54 164 100 Z" fill="#1A1E30" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M112 56 L120 14 L128 56 Z" fill="#8A90A8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M78 98 Q120 112 162 98 L162 106 Q120 120 78 106 Z" fill="#10142A" stroke="${K}" stroke-width="5"/><path d="M92 70 Q100 60 112 58" fill="none" stroke="#4A5070" stroke-width="5" stroke-linecap="round"/>`,
    mayor: `<path d="M80 80 Q90 56 120 56 Q150 56 160 80 Q140 68 120 70 Q100 68 80 80 Z" fill="${dk}"/>`,
  }[kind];
  const rifle = o.rifle ? outl("M184 344 L214 40", "#3A2E22", 9, 8) : "";
  return SV(240, 620, `${leg("L", 100)}${leg("R", 140)}${body}${rifle}${head}${hat}
    <g id="${p}-aL">${outl(o.aL || ARMD.L, col, 30, 12)}${o.handL || ""}</g>
    <g id="${p}-aR">${outl(o.aR || ARMD.R, col, 30, 12)}${o.handR || ""}</g>`);
};
const armSet = (p) => `      gsap.set("#${p}-aR", { svgOrigin: "170 172" }); gsap.set("#${p}-aL", { svgOrigin: "70 172" }); gsap.set("#${p}-lL", { svgOrigin: "100 420" }); gsap.set("#${p}-lR", { svgOrigin: "140 420" });`;
// marching: legs swing in turn, the body bobs (whole periods inside [t0, t0 + d])
const march = (p, t0, d, per = 0.5, ph = 0) => `${loopKF(`#${p}-lL`, `{ rotation: [0, ${ph ? -14 : 14}, 0, ${ph ? 14 : -14}, 0] }`, t0, d, per)}
${loopKF(`#${p}-lR`, `{ rotation: [0, ${ph ? 14 : -14}, 0, ${ph ? -14 : 14}, 0] }`, t0, d, per)}`;
const FINGER = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${outl("M0 0 H34", SIL, 12, 10)}</g>`;
const HAMMER = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${outl("M0 0 V-70", WOODL, 12, 10)}<path d="${rr(-30, -96, 60, 30, 8)}" fill="#8A90A8" stroke="${K}" stroke-width="6"/></g>`;

// ---------- the town hall: OWN generic red brick building with a tower (no real building copied, no flag) ----------
// viewBox 520 x 620; clock hands <p>-hm / <p>-hh (centre 260 150)
const RATHAUS = (p) => SV(520, 620, `<path d="M230 0 L260 -18 L290 0 Z" fill="${ROOF}"/>
  <path d="M222 70 L260 -14 L298 70 Z" fill="${ROOF}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M206 70 H314 V320 H206 Z" fill="${BRICK}" stroke="${K}" stroke-width="7"/>
  ${[100, 130, 200, 230, 260, 290].map((y) => `<path d="M210 ${y} H310" stroke="${BRICKD}" stroke-width="3" opacity=".55"/>`).join("")}
  <path d="${circ(260, 150, 40)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/>${[0, 90, 180, 270].map((a) => { const [x, y] = pp(a, 31, 0); return `<path d="${circ(260 + x, 150 + y, 4)}" fill="${K}"/>`; }).join("")}
  <g id="${p}-hm">${outl("M260 150 V122", K, 5, 0)}</g><g id="${p}-hh">${outl("M260 150 H280", K, 6, 0)}</g>
  <path d="M236 232 Q236 210 260 210 Q284 210 284 232 V262 H236 Z" fill="#2A3460" stroke="${K}" stroke-width="5"/>
  <path d="M10 300 L70 226 H450 L510 300 Z" fill="${ROOF}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M90 236 H430" stroke="${ROOFD}" stroke-width="6"/>
  <path d="M20 300 H500 V610 H20 Z" fill="${BRICK}" stroke="${K}" stroke-width="7"/>
  ${[340, 380, 420, 460, 500, 540, 580].map((y, i) => `<path d="M24 ${y} H496" stroke="${BRICKD}" stroke-width="3" opacity=".5"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M${50 + k * 70 + (i % 2) * 35} ${y - 40} V${y}" stroke="${BRICKD}" stroke-width="3" opacity=".35"/>`).join("")}`).join("")}
  <path d="M20 300 H500 V322 H20 Z" fill="${BRICKL}" stroke="${K}" stroke-width="5"/>
  ${[60, 150, 330, 420].map((x) => `<path d="M${x} 400 Q${x} 360 ${x + 20} 360 Q${x + 40} 360 ${x + 40} 400 V460 H${x} Z" fill="${GLASS}" stroke="${K}" stroke-width="6"/><path d="M${x + 20} 362 V458 M${x} 412 H${x + 40}" stroke="${K}" stroke-width="4"/>`).join("")}
  ${[60, 150, 330, 420].map((x) => `<path d="M${x} 540 Q${x} 500 ${x + 20} 500 Q${x + 40} 500 ${x + 40} 540 V590 H${x} Z" fill="#2A3460" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="M215 610 V480 Q215 420 260 420 Q305 420 305 480 V610 Z" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="M260 424 V608" stroke="${K}" stroke-width="5"/>
  <path d="M200 610 H320 V626 H200 Z" fill="${STONE}" stroke="${K}" stroke-width="5"/>`);

// ---------- the cobbler's boot (lace-up, own shape), the peaked uniform cap (front view, plain: NO cockade, NO badge) ----------
const BOOT = () => SV(220, 260, `<path d="M60 10 H140 V170 Q200 178 210 222 Q212 246 190 248 H40 Q24 246 26 224 L40 170 Z" fill="${LEATHER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M40 222 H210" stroke="${LEATHERD}" stroke-width="10"/><path d="M26 236 Q120 252 208 236" fill="none" stroke="${K}" stroke-width="6"/>
  ${[40, 70, 100, 130].map((y) => `<path d="M80 ${y} L120 ${y + 14} M120 ${y} L80 ${y + 14}" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M60 10 H140 V30 H60 Z" fill="${LEATHERD}" stroke="${K}" stroke-width="6"/><path d="M150 186 Q176 190 190 206" fill="none" stroke="#C07848" stroke-width="7" stroke-linecap="round" opacity=".7"/>`);
// viewBox 340 x 160: crown y 8-96, band 92-138, visor bottom ~158 (centre)
const CAPIN = `<path d="M24 96 Q6 34 92 16 Q170 2 248 16 Q334 34 316 96 Z" fill="${UNI}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M60 40 Q120 22 190 22" fill="none" stroke="${UNIL}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(36, 92, 268, 46, 10)}" fill="${CAPR}" stroke="${K}" stroke-width="7"/><path d="M44 104 H296" stroke="${CAPRD}" stroke-width="5" opacity=".6"/>
  <path d="M64 132 Q170 160 276 132 L272 142 Q170 176 68 142 Z" fill="#10142A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
const CAPSV = () => SV(340, 160, CAPIN);

// ---------- street things ----------
const LANTERN = () => SV(120, 520, `<path d="M52 120 H68 V500 H52 Z" fill="${LAMP}" stroke="${K}" stroke-width="6"/><path d="M36 500 H84 V516 H36 Z" fill="${LAMP}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(60, 74, 58)}" fill="${FLAMEC}" opacity=".25"/>
  <path d="M30 40 H90 L80 116 H40 Z" fill="${FLAMEC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M60 40 V116" stroke="${K}" stroke-width="4"/>
  <path d="M22 40 L60 10 L98 40 Z" fill="${LAMP}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 116 H86 V126 H34 Z" fill="${LAMP}" stroke="${K}" stroke-width="5"/>`);
const BENCH = (o = {}) => SV(300, 220, `<path d="M10 60 H290 V90 H10 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M30 90 V214 M270 90 V214" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M30 90 V214 M270 90 V214" stroke="${WOODD}" stroke-width="12" stroke-linecap="round"/>
  <path d="M30 170 H270" stroke="${WOODD}" stroke-width="10"/>
  ${o.last ? `<path d="M150 60 V30 M120 30 H180" stroke="#8A90A8" stroke-width="10" stroke-linecap="round"/><path d="M100 30 Q100 -20 150 -24 Q200 -20 210 20 Q212 30 200 32 H100 Z" fill="${LEATHER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` : ""}
  ${o.shoe ? `<path d="M40 60 Q40 26 70 24 H90 Q130 30 140 52 Q142 60 132 60 Z" fill="${LEATHER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` : ""}
  ${o.tools ? `<g transform="translate(220 40) rotate(-20)">${outl("M0 0 H50", WOODL, 9, 8)}<path d="${rr(44, -12, 20, 24, 4)}" fill="#8A90A8" stroke="${K}" stroke-width="5"/></g>` : ""}`);
const COBWEB = () => SV(160, 160, `<path d="M0 0 L150 30 M0 0 L120 120 M0 0 L30 150 M40 8 Q36 36 8 40 M80 16 Q72 70 16 80 M120 24 Q104 100 24 118" fill="none" stroke="#E8E2D4" stroke-width="4" opacity=".75"/>`);
const MOTH = (p) => SV(90, 70, `<g id="${p}-wg"><path d="M45 36 Q10 0 4 30 Q4 54 45 40 Z M45 36 Q80 0 86 30 Q86 54 45 40 Z" fill="#C8C0B0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><path d="${ell(45, 40, 7, 16)}" fill="#7A7060" stroke="${K}" stroke-width="4"/>
  <path d="M42 26 Q36 12 30 10 M48 26 Q54 12 60 10" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`);
// clothes rail with hangers: an old brown coat, the uniform (centre, plain buttons, NO insignia), a grey coat; viewBox 540 x 650
const HANGER = (x) => `<path d="M${x} 44 Q${x} 26 ${x + 12} 30" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 70} 92 L${x} 50 L${x + 70} 92" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`;
const COAT = (x, col, dk, o = {}) => `<path d="M${x - 66} 92 Q${x} 74 ${x + 66} 92 L${x + 84} ${o.long ? 470 : 380} H${x - 84} Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x - 66} 96 L${x - 104} 300 L${x - 80} 306 L${x - 58} 150 M${x + 66} 96 L${x + 104} 300 L${x + 80} 306 L${x + 58} 150" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x} 90 V${o.long ? 468 : 378}" stroke="${dk}" stroke-width="6"/>
  ${o.uni ? `<path d="${rr(x - 72, 230, 144, 20, 6)}" fill="${dk}" stroke="${K}" stroke-width="5"/>${[120, 160, 200, 280, 330, 380].map((y) => `<path d="${circ(x + 12, y, 7)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`).join("")}<path d="M${x - 30} 84 H${x + 30} L${x + 26} 110 H${x - 26} Z" fill="${dk}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
    : `<path d="M${x - 50} 300 H${x - 20} M${x + 20} 300 H${x + 50}" stroke="${dk}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 40} 200 Q${x - 30} 214 ${x - 20} 204" fill="none" stroke="${dk}" stroke-width="5"/>`}`;
const RAIL = (p) => SV(540, 650, `<path d="M30 30 H510" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M30 30 H510" stroke="#9A9EAE" stroke-width="12" stroke-linecap="round"/>
  <path d="M30 30 V630 M510 30 V630" stroke="${K}" stroke-width="20"/><path d="M30 30 V630 M510 30 V630" stroke="#9A9EAE" stroke-width="10"/><path d="M0 634 H70 M470 634 H540" stroke="${K}" stroke-width="16" stroke-linecap="round"/>
  <g id="${p}-c0">${HANGER(118)}${COAT(118, "#8A5A34", "#5E3A1E")}</g>
  <g id="${p}-c2">${HANGER(430)}${COAT(430, "#7A808E", "#545A68")}</g>
  <g id="${p}-c1">${HANGER(272)}${COAT(272, UNI, UNID, { uni: true, long: true })}</g>`);
// wall mirror (oval, wooden frame) with the reflection of the uniformed silhouette (head and shoulders); viewBox 300 x 440
const MIRROR = () => SV(300, 440, `<path d="${ell(150, 220, 140, 210)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><defs><clipPath id="mir-cl"><path d="${ell(150, 220, 112, 182)}"/></clipPath></defs>
  <path d="${ell(150, 220, 112, 182)}" fill="#BFE4F4" stroke="${K}" stroke-width="6"/>
  <g clip-path="url(#mir-cl)"><g transform="translate(30 150) scale(1)">${inner(PERSON("", { kind: "uni" })).replace(/ id="-[a-zA-Z]+"/g, "")}</g>
  <path d="M70 120 L150 40 M90 170 L190 70" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".55"/></g>
  <path d="M150 0 L150 14" stroke="${K}" stroke-width="6"/>`);
// the road to the town hall: cobbles in perspective, widening towards the bottom left; viewBox 480 x 200
const ROAD = () => { let s = `<path d="M300 0 H380 L480 200 H0 Z" fill="${STONE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
  for (let r = 0; r < 6; r++) { const y = 14 + r * 32, u = y / 200; const xl = 300 * (1 - u), xr = 380 + 100 * u, n = 3 + r;
    for (let k = 0; k < n; k++) { const w = (xr - xl) / n; s += `<path d="${rr(f1(xl + k * w + 3), y, f1(w - 6), 22, 7)}" fill="${STONED}" opacity=".55"/>`; } }
  return SV(480, 200, s); };
const DESK = () => SV(360, 200, `<path d="M0 30 H360 V60 H0 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M20 60 H340 V196 H20 Z" fill="${WOODD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(40, 80, 130, 96, 6)} ${rr(190, 80, 130, 96, 6)}" fill="none" stroke="${WOOD}" stroke-width="6"/><path d="M95 128 H115 M245 128 H265" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M40 30 L60 6 H150 L130 30 Z" fill="${PAPER}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M250 30 V-2 M240 -2 H262" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`);
// the town cash box: own iron chest with rivets; lid <p>-lid (hinge at the back left 20 70); viewBox 420 x 330
const COINSV = (r = 30) => SV(2 * r + 12, 2 * r + 12, `<path d="${circ(r + 6, r + 6, r)}" fill="${COIN}" stroke="${K}" stroke-width="6"/><path d="${circ(r + 6, r + 6, r * 0.62)}" fill="none" stroke="${COIND}" stroke-width="5"/>`);
const NOTE = () => SV(150, 84, `<path d="${rr(4, 4, 142, 76, 8)}" fill="#8FD39A" stroke="${K}" stroke-width="6"/><path d="${ell(75, 42, 22, 22)}" fill="none" stroke="#3E8A4E" stroke-width="5"/><path d="M18 20 H44 M106 64 H132" stroke="#3E8A4E" stroke-width="5" stroke-linecap="round"/>`);
const CHEST = (p) => SV(420, 330, `<path d="M40 120 H380 V100 Q380 90 370 90 H50 Q40 90 40 100 Z" fill="${COIND}"/>
  ${[[110, 96], [170, 84], [230, 92], [290, 86], [340, 98]].map(([x, y]) => `<path d="${circ(x, y, 26)}" fill="${COIN}" stroke="${K}" stroke-width="5"/><path d="${circ(x, y, 15)}" fill="none" stroke="${COIND}" stroke-width="4"/>`).join("")}
  <path d="M20 110 H400 V310 Q400 324 386 324 H34 Q20 324 20 310 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M20 170 H400 M20 270 H400" stroke="${IROND}" stroke-width="10"/>${[40, 380].map((x) => [140, 200, 240, 300].map((y) => `<path d="${circ(x, y, 6)}" fill="#8A96B4" stroke="${K}" stroke-width="3"/>`).join("")).join("")}
  <path d="${rr(170, 180, 80, 80, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(210, 210, 11)} M206 216 H214 V242 H206 Z" fill="${K}"/>
  <g id="${p}-lid"><path d="M14 110 V70 Q14 30 60 30 H360 Q406 30 406 70 V110 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M30 70 H390" stroke="${IROND}" stroke-width="10"/><path d="M60 46 H200" stroke="#8A96B4" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`);
const GLOWR = (r, col = YEL, id = "") => SV(2 * r, 2 * r, `<g${id ? ` id="${id}"` : ""}>` + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, a2 = a + 0.13; return `<path d="M${r} ${r} L${f1(r + r * Math.cos(a))} ${f1(r + r * Math.sin(a))} L${f1(r + r * Math.cos(a2))} ${f1(r + r * Math.sin(a2))} Z" fill="${col}" opacity=".5"/>`; }).join("") + "</g>");
// spotlight cone, tailor's dummy with the uniform and the cap (no head, no insignia)
const SPOT = () => SV(560, 600, `<path d="M230 0 H330 L560 600 H0 Z" fill="${FLAMEC}" opacity=".28"/><path d="M255 0 H305 L430 600 H130 Z" fill="#fff" opacity=".12"/><path d="${ell(280, 590, 270, 26)}" fill="${FLAMEC}" opacity=".35"/>`);
const DUMMY = (p) => SV(280, 520, `<path d="M140 380 V500 M90 506 H190" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M140 380 V500 M90 506 H190" stroke="${WOOD}" stroke-width="12" stroke-linecap="round"/>
  <path d="M124 96 H156 V120 H124 Z" fill="${WOOD}" stroke="${K}" stroke-width="5"/>
  <g transform="translate(-132 10)">${COAT(272, UNI, UNID, { uni: true })}</g>
  <g transform="translate(40 2) scale(0.6)">${CAPIN}</g>`);
// newspapers: plain text bars (only the big one carries the plate "EXTRABLATT", drawn as a plate div on top); viewBox 520 x 520
const PAPERSV = (big = true) => SV(520, 520, `<path d="M10 10 H510 V510 H10 Z" fill="${PAPER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M490 14 V506" stroke="${PAPERD}" stroke-width="10"/>
  ${big ? `<path d="${rr(40, 170, 200, 170, 8)}" fill="#D8E4F0" stroke="${K}" stroke-width="5"/><g transform="translate(58 214) scale(0.48)">${CAPIN}</g>` : ""}
  ${Array.from({ length: big ? 8 : 10 }, (_, i) => { const y = (big ? 180 : 50) + i * 36; return `<path d="M${big && y < 350 ? 266 : 40} ${y} H${460 - (i % 3) * 30}" stroke="#9A9282" stroke-width="12" stroke-linecap="round"/>`; }).join("")}
  ${big ? `<path d="M40 470 H300 M40 440 H460" stroke="#9A9282" stroke-width="12" stroke-linecap="round"/>` : ""}`);
const LAUGH = (p) => SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="7"/><path d="M30 52 Q40 38 50 52 M80 52 Q90 38 100 52" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="M32 72 H98 Q96 108 65 110 Q34 108 32 72 Z" fill="#3A0A0A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M46 96 Q65 88 84 96 Q76 106 65 106 Q54 106 46 96 Z" fill="#FF5A6E"/>
  <g id="${p}-tr"><path d="M18 58 Q8 74 14 82 Q22 88 26 76 Q26 68 18 58 Z M112 58 Q122 74 116 82 Q108 88 104 76 Q104 68 112 58 Z" fill="${BLUE}" stroke="${K}" stroke-width="4"/></g>`);
// a generic crown (gold, red velvet, round jewels; no cross, no national symbol); viewBox 260 x 200
const CROWN = () => SV(260, 200, `<path d="M40 120 Q130 60 220 120 V150 H40 Z" fill="#C8303A" stroke="${K}" stroke-width="6"/>
  <path d="M24 150 L14 50 L74 100 L130 22 L186 100 L246 50 L236 150 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[[14, 50], [130, 22], [246, 50]].map(([x, y]) => `<path d="${circ(x, y, 13)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="${rr(18, 146, 224, 42, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/>
  ${[[60, 167, RED], [130, 167, BLUE], [200, 167, GREEN]].map(([x, y, c]) => `<path d="${circ(x, y, 11)}" fill="${c}" stroke="${K}" stroke-width="4"/>`).join("")}<path d="${circ(130, 108, 12)}" fill="${RED}" stroke="${K}" stroke-width="4"/>
  <path d="M44 120 L40 80" stroke="#FFE9A0" stroke-width="7" stroke-linecap="round" opacity=".8"/>`);
// the pardon document: a scroll with text bars and a plain red wax seal (<p>-sl, centre 330 286); viewBox 420 x 360
const SCROLL = (p) => SV(420, 360, `<path d="M40 30 H380 V320 H40 Z" fill="${PAPER}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(20, 10, 380, 36, 18)} ${rr(20, 306, 380, 36, 18)}" fill="${PAPERD}" stroke="${K}" stroke-width="7"/>
  ${[80, 116, 152, 188, 224].map((y, i) => `<path d="M80 ${y} H${340 - (i % 2) * 50}" stroke="#9A9282" stroke-width="11" stroke-linecap="round"/>`).join("")}
  <path d="M80 270 Q110 250 130 272 Q150 290 180 262" fill="none" stroke="#4A4A6A" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-sl"><path d="M300 300 L290 344 L312 330 L330 350 L338 306 Z" fill="${CAPRD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, r = i % 2 ? 34 : 40; return `${i ? "L" : "M"}${f1(330 + r * Math.cos(a))} ${f1(286 + r * Math.sin(a))}`; }).join(" ")} Z" fill="${CAPR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(330, 286, 20)}" fill="none" stroke="${CAPRD}" stroke-width="5"/></g>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the town hall with its tower, in front a cobbler's boot and the uniform cap, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-rh`, cls, 338, 920, 403, 480, RATHAUS(p), "50% 100%")}
${box(`${p}-bt`, cls, 110, 1150, 230, 272, BOOT(), "50% 100%")}
${box(`${p}-cp`, cls, 560, 1262, 300, 141, CAPSV(), "50% 100%")}
${box(`${p}-qm`, cls, 830, 935, 110, 154, QM(), "50% 100%")}
${SPARKS(p, [[220, 1040], [880, 1110], [470, 1310]], 50).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-hm", { svgOrigin: "260 150", rotation: 0 }); gsap.set("#${p}-hh", { svgOrigin: "260 150", rotation: 0 });
      gsap.set(["#${p}-bt", "#${p}-cp", "#${p}-qm", "#${p}-rh"], { rotation: 0, y: 0, scale: 1 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-qm`, "{ rotation: [0, 8, 0, -8, 0], y: [0, -10, 0, -10, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-bt`, "{ rotation: [0, -3, 0, 3, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-cp`, "{ rotation: [0, 3, 0, -3, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-hm`, "{ rotation: [0, 180, 360] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: rotes Backstein-Rathaus mit Turm, davor Schusterstiefel und Uniformmuetze, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= VOIGT: the cobbler (silhouette) with his hammer, a sign "Schuster", a workbench with a shoe on the last (c02) =================
{
  const p = "voigt";
  const [s, d] = S(p);
  const v = PERSON("voigt-v", { aR: "M170 172 Q226 176 230 124", handR: HAMMER(230, 124, 24) });
  scenes.push(scene(p, "Schuster-Silhouette mit Hammer, Schild Schuster, Werkbank mit Schuh auf dem Leisten", s, d, "",
    `${box("voigt-v", "voigt-stk", 390, 790, 264, 682, v, "50% 100%")}
${box("voigt-bn", "voigt-stk", 680, 1170, 280, 220, BENCH({ last: true, tools: true }), "50% 100%")}
${plate("voigt-nm", 102, 830, 350, 120, "Schuster", 76)}`,
    `${armSet("voigt-v")}
${pop("#voigt-v", 0, 0.9, 0.26, 0, 26)}
${pop("#voigt-bn", 0.05, 0.85, 0.24)}
${loopKF("#voigt-v-aR", "{ rotation: [0, 22, 0] }", 0.25, f2(d - 0.35), 0.36)}
${popWhole("#voigt-nm", 0.25, -5, -2)}
${loopKF("#voigt-nm", "{ rotation: [-2, 1, -2] }", 0.5, f2(d - 1.0), 0.8)}
${plateOut("#voigt-nm", d)}`));
}

// ================= PLEITE: Voigt (silhouette) shrugs with his pockets turned out, a moth flies out, the bench is dusty, a cobweb (c03) =================
{
  const p = "pleite";
  const [s, d] = S(p);
  const v = PERSON("pleite-v", { pockets: true, aR: "M170 172 Q222 214 236 172", aL: "M70 172 Q18 214 4 172" });
  scenes.push(scene(p, "Silhouette mit leeren, herausgestuelpten Taschen zuckt mit den Schultern, Motte fliegt heraus, staubige Werkbank", s, d, "",
    `${box("pleite-bn", "pleite-stk", 102, 1170, 280, 206, BENCH({ shoe: true }), "50% 100%")}
${box("pleite-cw", "pleite-stk", 124, 720, 150, 150, COBWEB())}
${box("pleite-v", "pleite-stk", 400, 740, 264, 682, v, "50% 100%")}
${[0, 1, 2].map((i) => box(`pleite-d${i}`, "pleite-stk", [150, 240, 310][i], [1110, 1090, 1120][i], 110, 80, PUFF(110, 80, 40 + i, "#D8CFC0", "#A89E8A"))).join("\n")}
${box("pleite-mo", "pleite-stk", 600, 1080, 90, 70, MOTH("pleite-mo"))}`,
    `${armSet("pleite-v")}
${pop("#pleite-v", 0, 0.9, 0.26, 0, 26)}
${pop("#pleite-bn", 0, 0.9, 0.22)}
${loopKF("#pleite-v", "{ y: [0, -14, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#pleite-v-aR", "{ rotation: [0, -10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#pleite-v-aL", "{ rotation: [0, 10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${[0, 1, 2].map((i) => `      tl.fromTo("#pleite-d${i}", { opacity: 0, scale: 0.4, y: 10 }, { keyframes: { opacity: [0, 1, 1, 0.7], scale: [0.4, 1, 1.1, 1.2], y: [10, -10, -30, -44] }, duration: ${f2(d - 0.5 - i * 0.2)}, ease: "none", immediateRender: true }, ${f2(0.2 + i * 0.2)});`).join("\n")}
      gsap.set("#pleite-mo-wg", { svgOrigin: "45 38" });
      tl.fromTo("#pleite-mo", { opacity: 0, x: 0, y: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "none", immediateRender: true }, 0.55);
      tl.fromTo("#pleite-mo", { x: 0, y: 0 }, { keyframes: { x: [0, 40, 10, 70, 120], y: [0, -90, -170, -230, -290] }, duration: ${f2(d - 0.75)}, ease: "none", immediateRender: false }, 0.55);
${loopKF("#pleite-mo-wg", "{ scaleY: [1, 0.4, 1] }", 0.55, f2(d - 0.65), 0.16)}`));
}

// ================= TROEDEL: the junk shop rail with the uniform in the middle (glow), Voigt (silhouette) points at it (c04) =================
{
  const p = "troedel";
  const [s, d] = S(p);
  const v = PERSON("troedel-v", { aR: "M170 172 Q226 150 258 110", handR: FINGER(258, 110, -38) });
  scenes.push(scene(p, "Troedelladen: Kleiderstange mit altem Mantel, Hauptmannsuniform in der Mitte leuchtet, Silhouette zeigt darauf", s, d, "",
    `${box("troedel-gl", "troedel-stk", 552, 800, 300, 300, GLOWR(150, YEL, "troedel-gl-g"), "50% 50%")}
${box("troedel-rl", "troedel-stk", 420, 740, 540, 650, RAIL(p), "50% 100%")}
${box("troedel-v", "troedel-stk", 102, 790, 252, 651, v, "50% 100%")}
${SPARKS(p, [[600, 1220], [820, 1180], [700, 860]], 50)}`,
    `${armSet("troedel-v")}
${pop("#troedel-rl", 0, 0.92, 0.24)}
${pop("#troedel-v", 0, 0.9, 0.26, 0, 26)}
      gsap.set("#troedel-c1", { svgOrigin: "272 44" }); gsap.set("#troedel-c0", { svgOrigin: "118 44" }); gsap.set("#troedel-c2", { svgOrigin: "430 44" });
${loopKF("#troedel-c0", "{ rotation: [0, 2, 0, -2, 0] }", 0.2, f2(d - 0.3), 1.2)}
${loopKF("#troedel-c2", "{ rotation: [0, -2, 0, 2, 0] }", 0.2, f2(d - 0.3), 1.1)}
${loopKF("#troedel-c1", "{ rotation: [0, 3, 0, -3, 0] }", 0.5, f2(d - 0.6), 0.9)}
      gsap.set("#troedel-gl-g", { svgOrigin: "150 150" }); tl.fromTo("#troedel-gl-g", { rotation: 0 }, { rotation: 20, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#troedel-gl", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.45);
      tl.to("#troedel-gl-g", { rotation: 60, duration: ${f2(d - 0.85)}, ease: "none" }, 0.85);
${loopKF("#troedel-v-aR", "{ rotation: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.6)}
      tl.fromTo(["#troedel-s0", "#troedel-s1", "#troedel-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= HAUPTMANN: Voigt (silhouette) now in the uniform with the peaked cap, proud; a wall mirror shows the uniform (c05) =================
{
  const p = "hauptmann";
  const [s, d] = S(p);
  const v = PERSON("hauptmann-v", { kind: "uni", aR: "M170 172 Q214 240 186 296", aL: "M70 172 Q26 240 54 296" });
  scenes.push(scene(p, "Silhouette jetzt in Uniform mit Schirmmuetze, stolz, Hand an der Huefte; Wandspiegel zeigt die Uniform", s, d, "",
    `${box("hauptmann-mr", "hauptmann-stk", 640, 740, 270, 396, MIRROR(), "50% 0%")}
${box("hauptmann-v", "hauptmann-stk", 250, 765, 276, 713, v, "50% 100%")}
${SPARKS(p, [[200, 900], [580, 840], [560, 1200]], 52)}`,
    `${armSet("hauptmann-v")}
${pop("#hauptmann-v", 0, 0.86, 0.28, -4, 30)}
${pop("#hauptmann-mr", 0.05, 0.9, 0.24)}
${loopKF("#hauptmann-v", "{ scaleY: [1, 1.03, 1], y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#hauptmann-mr", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.2)}
      tl.fromTo(["#hauptmann-s0", "#hauptmann-s1", "#hauptmann-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= SOLDATEN: a cobbled street, Voigt (uniform) waves, three soldiers (silhouettes, spiked helmets, rifles as strokes) march in (c06) =================
const SOLD = (id) => PERSON(id, { kind: "soldier", rifle: true, aR: "M170 172 Q194 260 186 340", aL: "M70 172 Q50 250 60 330" });
{
  const p = "soldaten";
  const [s, d] = S(p);
  const v = PERSON("soldaten-v", { kind: "uni", aR: "M170 172 Q214 120 222 70" });
  const X = [420, 580, 740];
  scenes.push(scene(p, "Kopfsteinpflaster, Hauptmann-Silhouette winkt, drei Soldaten-Silhouetten mit Pickelhaube marschieren im Gleichschritt heran", s, d, "",
    `${box("soldaten-v", "soldaten-stk", 102, 790, 240, 620, v, "50% 100%")}
      <div id="soldaten-row" style="${abs(0, 0, 1080, 1920)}">
${X.map((x, i) => box(`soldaten-s${i}`, "soldaten-stk", x, 800, 187, 484, SOLD(`soldaten-s${i}`), "50% 100%")).join("\n")}
      </div>`,
    `${armSet("soldaten-v")}${X.map((_, i) => armSet(`soldaten-s${i}`)).join("")}
${pop("#soldaten-v", 0, 0.9, 0.26, 0, 26)}
      tl.fromTo("#soldaten-row", { x: 40 }, { x: -30, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${X.map((_, i) => `${march(`soldaten-s${i}`, 0, f2(d - 0.1), 0.5)}
${loopKF(`#soldaten-s${i}`, "{ y: [0, -8, 0] }", 0, f2(d - 0.1), 0.25)}`).join("\n")}
${loopKF("#soldaten-v-aR", "{ rotation: [0, 16, 0] }", 0.3, f2(d - 0.4), 0.45)}`));
}

// ================= BEFEHL: Voigt (uniform) points ahead, a speech bubble "!!", the soldiers listen (c07) =================
{
  const p = "befehl";
  const [s, d] = S(p);
  const v = PERSON("befehl-v", { kind: "uni", aR: "M170 172 Q236 176 296 150", handR: FINGER(296, 150, -20) });
  const X = [540, 670, 800];
  scenes.push(scene(p, "Hauptmann-Silhouette zeigt mit dem Zeigefinger nach vorn, Sprechblase mit Ausrufezeichen, drei Soldaten hoeren zu", s, d, "",
    `${box("befehl-v", "befehl-stk", 120, 720, 288, 744, v, "50% 100%")}
${box("befehl-bb", "befehl-stk", 560, 720, 330, 264, BUBBLE("!"), "20% 100%")}
${X.map((x, i) => box(`befehl-s${i}`, "befehl-stk", x, 955, 132, 341, SOLD(`befehl-s${i}`), "50% 100%")).join("\n")}
${[0, 1, 2].map((i) => box(`befehl-m${i}`, "befehl-stk", 500, 870 + i * 40, 50, 20, SV(50, 20, outl("M4 10 H46", "#fff", 8, 8)))).join("\n")}`,
    `${armSet("befehl-v")}
${pop("#befehl-v", 0, 0.9, 0.24, 0, 24)}
${X.map((_, i) => pop(`#befehl-s${i}`, f2(0.05 + i * 0.05), 0.85, 0.22)).join("\n")}
      tl.fromTo("#befehl-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.15);
${loopKF("#befehl-bb", "{ rotation: [0, -3, 0, 3, 0], scale: [1, 1.04, 1, 1.04, 1] }", 0.4, f2(d - 0.5), 0.7)}
      tl.to("#befehl-v-aR", { keyframes: { rotation: [0, -6, 0, -6, 0] }, duration: 0.6, ease: "none" }, 0.2);
${[0, 1, 2].map((i) => `      tl.fromTo("#befehl-m${i}", { opacity: 0, x: -20 }, { keyframes: { opacity: [0, 1, 1, 0], x: [-20, 0, 10, 20] }, duration: 0.6, ease: "none", immediateRender: true }, ${f2(0.2 + i * 0.08)});
      tl.fromTo("#befehl-m${i}", { opacity: 0, x: -20 }, { keyframes: { opacity: [0, 1, 1, 0], x: [-20, 0, 10, 20] }, duration: 0.6, ease: "none", immediateRender: false }, ${f2(0.9 + i * 0.08)});`).join("\n")}
${X.map((_, i) => loopKF(`#befehl-s${i}`, "{ y: [0, -6, 0] }", f2(0.3 + i * 0.05), f2(d - 0.45 - i * 0.05), 0.5)).join("\n")}`));
}

// ================= FOLGEN: Voigt (uniform) marches ahead, the soldiers follow in a row (c08) =================
{
  const p = "folgen";
  const [s, d] = S(p);
  const v = PERSON("folgen-v", { kind: "uni", aL: "M70 172 Q24 132 14 84" });
  const X = [360, 520, 680];
  scenes.push(scene(p, "Hauptmann-Silhouette marschiert voran, drei Soldaten folgen in einer Reihe im Gleichschritt", s, d, "",
    `      <div id="folgen-row" style="${abs(0, 0, 1080, 1920)}">
${box("folgen-v", "folgen-stk", 125, 800, 228, 589, v, "50% 100%")}
${X.map((x, i) => box(`folgen-s${i}`, "folgen-stk", x, 850, 173, 446, SOLD(`folgen-s${i}`), "50% 100%")).join("\n")}
      </div>
${[0, 1, 2].map((i) => box(`folgen-p${i}`, "folgen-stk", [430, 590, 750][i], 1240, 90, 60, PUFF(90, 60, 80 + i, "#D8CFC0", "#A89E8A"))).join("\n")}`,
    `${armSet("folgen-v")}${X.map((_, i) => armSet(`folgen-s${i}`)).join("")}
      tl.fromTo("#folgen-row", { x: 30 }, { x: -20, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${march("folgen-v", 0, f2(d - 0.1), 0.5, 1)}
${loopKF("#folgen-v", "{ y: [0, -8, 0] }", 0, f2(d - 0.1), 0.25)}
${loopKF("#folgen-v-aL", "{ rotation: [0, 8, 0] }", 0, f2(d - 0.1), 0.5)}
${X.map((_, i) => `${march(`folgen-s${i}`, 0, f2(d - 0.1), 0.5, 1)}
${loopKF(`#folgen-s${i}`, "{ y: [0, -8, 0] }", 0, f2(d - 0.1), 0.25)}`).join("\n")}
${[0, 1, 2].map((i) => `      tl.fromTo("#folgen-p${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 0.9, 0], scale: [0.4, 1, 1.2] }, duration: 0.5, ease: "none", immediateRender: true }, ${f2(0.15 + i * 0.12)});
      tl.fromTo("#folgen-p${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 0.9, 0], scale: [0.4, 1, 1.2] }, duration: 0.5, ease: "none", immediateRender: false }, ${f2(0.9 + i * 0.12)});`).join("\n")}`));
}

// ================= KOEPENICK: the town hall with its tower, a cobbled road leads to the door, a tiny column marches there (c09) =================
{
  const p = "koepenick";
  const [s, d] = S(p);
  const TINY = (i) => PERSON(`koepenick-t${i}`, { kind: i ? "soldier" : "uni", rifle: !!i });
  scenes.push(scene(p, "Rathaus mit Turm, Kopfsteinstrasse fuehrt zur Tuer, kleine Kolonne marschiert hin, Gaslaterne", s, d, "",
    `${box("koepenick-ln", "koepenick-stk", 100, 900, 110, 476, LANTERN(), "50% 100%")}
${box("koepenick-rh", "koepenick-stk", 300, 724, 480, 572, RATHAUS(p), "50% 100%")}
${box("koepenick-rd", "koepenick-stk", 170, 1290, 432, 180, ROAD(), "50% 0%")}
${[0, 1, 2, 3].map((i) => box(`koepenick-t${i}`, "koepenick-stk", 300 - i * 70, 1250 + i * 34, 72, 186, TINY(i), "50% 100%")).join("\n")}`,
    `      gsap.set("#koepenick-hm", { svgOrigin: "260 150" });
${pop("#koepenick-rh", 0, 0.9, 0.26, 0, 20)}
${pop("#koepenick-rd", 0, 0.9, 0.2)}
${pop("#koepenick-ln", 0.05, 0.85, 0.24)}
      tl.to("#koepenick-hm", { rotation: 360, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#koepenick-t${i}", { x: 0, y: 0, scale: 1 }, { x: ${150 + i * 20}, y: ${-70 - i * 20}, scale: 0.75, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${loopKF(`#koepenick-t${i}`, "{ rotation: [0, 5, 0, -5, 0] }", 0, f2(d - 0.1), 0.5)}`).join("\n")}`));
}

// ================= MEISTER: the mayor (silhouette, gold chain of office) is startled, Voigt (uniform) points at him, a soldier stands by (c10) =================
{
  const p = "meister";
  const [s, d] = S(p);
  const v = PERSON("meister-v", { kind: "uni", aR: "M170 172 Q232 172 290 160", handR: FINGER(290, 160, -10) });
  const m = PERSON("meister-m", { kind: "mayor", aR: "M170 172 Q222 130 214 76", aL: "M70 172 Q18 130 26 76" });
  scenes.push(scene(p, "Buergermeister-Silhouette mit Amtskette erschrickt, Hauptmann-Silhouette zeigt auf ihn, ein Soldat steht daneben", s, d, "",
    `${box("meister-v", "meister-stk", 102, 800, 228, 589, v, "50% 100%")}
${box("meister-m", "meister-stk", 390, 790, 240, 620, m, "50% 100%")}
${box("meister-so", "meister-stk", 700, 840, 173, 446, SOLD("meister-so"), "50% 100%")}
${[0, 1].map((i) => box(`meister-x${i}`, "meister-stk", [420, 570][i], 690, 46, 108, EXM(), "50% 100%")).join("\n")}
${[0, 1].map((i) => box(`meister-sw${i}`, "meister-stk", [400, 604][i], 840, 30, 44, SV(30, 44, `<path d="M15 2 Q28 24 24 34 Q15 44 6 34 Q2 24 15 2 Z" fill="${BLUE}" stroke="${K}" stroke-width="4"/>`))).join("\n")}`,
    `${armSet("meister-v")}${armSet("meister-m")}${armSet("meister-so")}
${pop("#meister-v", 0, 0.9, 0.24, 0, 24)}
${pop("#meister-so", 0.05, 0.9, 0.24, 0, 24)}
      tl.fromTo("#meister-m", { scaleY: 1, y: 0 }, { keyframes: { scaleY: [1, 0.9, 1.06, 1], y: [0, 0, -30, 0] }, duration: 0.45, ease: "none", immediateRender: true }, 0.12);
${[0, 1].map((i) => `      tl.fromTo("#meister-x${i}", { opacity: 0, scale: 0.3, rotation: ${i ? 14 : -14} }, { opacity: 1, scale: 1, rotation: ${i ? 8 : -8}, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.2 + i * 0.08)});
${loopKF(`#meister-x${i}`, `{ rotation: [${i ? 8 : -8}, ${i ? -2 : 2}, ${i ? 8 : -8}] }`, f2(0.45 + i * 0.08), f2(d - 0.6 - i * 0.08), 0.4)}`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#meister-sw${i}", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 10, 30, 50] }, duration: 0.9, ease: "none", immediateRender: true }, ${f2(0.4 + i * 0.45)});`).join("\n")}
${loopKF("#meister-m-aR", "{ rotation: [0, 8, 0] }", 0.5, f2(d - 0.6), 0.3)}
${loopKF("#meister-m-aL", "{ rotation: [0, -8, 0] }", 0.5, f2(d - 0.6), 0.3)}
${loopKF("#meister-v-aR", "{ rotation: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.6)}`));
}

// ================= KASSE: the town cash box opens, coins shine and jump, notes flutter; Voigt (uniform) reaches for it (c11) =================
{
  const p = "kasse";
  const [s, d] = S(p);
  const v = PERSON("kasse-v", { kind: "uni", aR: "M170 172 Q226 228 268 246", aL: "M70 172 Q150 250 200 262" });
  const CO = [[440, 880], [540, 800], [640, 860], [500, 940], [610, 950]];
  scenes.push(scene(p, "Eiserne Stadtkasse oeffnet sich, Muenzen glaenzen und springen, Scheine flattern, Hauptmann-Silhouette greift zu", s, d, "",
    `${box("kasse-gl", "kasse-stk", 360, 820, 360, 360, GLOWR(180, YEL, "kasse-gl-g"), "50% 50%")}
${box("kasse-ch", "kasse-stk", 340, 960, 410, 322, CHEST(p), "50% 100%")}
${CO.map(([x, y], i) => box(`kasse-c${i}`, "kasse-stk", x - 30, y - 30, 72, 72, COINSV(30))).join("\n")}
${[0, 1].map((i) => box(`kasse-n${i}`, "kasse-stk", [380, 600][i], [830, 790][i], 150, 84, NOTE())).join("\n")}
${box("kasse-v", "kasse-stk", 102, 800, 228, 589, v, "50% 100%")}
${SPARKS(p, [[420, 1000], [700, 1010]], 48)}`,
    `${armSet("kasse-v")}
${pop("#kasse-ch", 0, 0.9, 0.22)}
${pop("#kasse-v", 0, 0.9, 0.24, 0, 24)}
      gsap.set("#kasse-lid", { svgOrigin: "20 110" });
      tl.fromTo("#kasse-lid", { rotation: 0, y: 0 }, { rotation: -24, y: -40, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.3);
      gsap.set("#kasse-gl-g", { svgOrigin: "180 180" }); tl.fromTo("#kasse-gl-g", { rotation: 0 }, { rotation: 15, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#kasse-gl", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.35);
      tl.to("#kasse-gl-g", { rotation: 50, duration: ${f2(d - 0.8)}, ease: "none" }, 0.7);
${CO.map(([x, y], i) => `      tl.fromTo("#kasse-c${i}", { opacity: 0, x: ${540 - x}, y: ${1060 - y}, scale: 0.5 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.45 + i * 0.07)});
${loopKF(`#kasse-c${i}`, "{ scaleX: [1, 0.2, 1], y: [0, -16, 0] }", f2(0.8 + i * 0.07), f2(d - 0.95 - i * 0.07), 0.5)}`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#kasse-n${i}", { opacity: 0, y: 200, rotation: 0 }, { opacity: 1, y: 0, rotation: ${i ? 14 : -14}, duration: 0.4, ease: "power2.out", immediateRender: true }, ${f2(0.55 + i * 0.1)});
${loopKF(`#kasse-n${i}`, `{ rotation: [${i ? 14 : -14}, ${i ? -6 : 6}, ${i ? 14 : -14}], y: [0, 14, 0] }`, f2(0.95 + i * 0.1), f2(d - 1.1 - i * 0.1), 0.6)}`).join("\n")}
      tl.fromTo(["#kasse-s0", "#kasse-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.5);
${twinkle(p, 2, 0.5, f2(d - 0.6))}`));
}

// ================= WARUM: a clerk, the mayor and two soldiers (silhouettes) stand in a row, a "?" pops up over each head (c12) =================
{
  const p = "warum";
  const [s, d] = S(p);
  const F = [
    ["warum-a", { kind: "civil" }, 110, 800, 0.8],
    ["warum-b", { kind: "mayor" }, 320, 800, 0.8],
    ["warum-c", { kind: "soldier", rifle: true }, 550, 820, 0.77],
    ["warum-d", { kind: "soldier", rifle: true }, 770, 850, 0.72],
  ];
  scenes.push(scene(p, "Schreiber, Buergermeister und zwei Soldaten als Silhouetten in einer Reihe, ueber jedem Kopf ein Fragezeichen", s, d, "",
    `${F.map(([id, o, l, t, k]) => box(id, `${p}-stk`, l, t, f1(240 * k), f1(620 * k), PERSON(id, o), "50% 100%")).join("\n")}
${F.map(([id, , l, t, k], i) => box(`warum-q${i}`, `${p}-stk`, f1(l + 120 * k - 34), f1(t + 40 * k - 112), 68, 95, QM(), "50% 100%")).join("\n")}`,
    `${F.map(([id], i) => `${armSet(id)}
${pop(`#${id}`, f2(i * 0.04), 0.9, 0.22)}
      tl.fromTo("#warum-q${i}", { opacity: 0, scale: 0.3, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.2 + i * 0.12)});
${loopKF(`#warum-q${i}`, `{ rotation: [0, ${i % 2 ? 10 : -10}, 0, ${i % 2 ? -10 : 10}, 0] }`, f2(0.45 + i * 0.12), f2(d - 0.6 - i * 0.12), 0.8)}
${loopKF(`#${id}`, "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 0.8 + i * 0.1)}`).join("\n")}`));
}

// ================= POINTE: the uniform on a tailor's dummy in the spotlight, rays turn behind it (c13) =================
{
  const p = "pointe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Uniform mit Muetze auf einer Schneiderpuppe im Rampenlicht, Strahlen drehen sich, Funkeln", s, d, "",
    `${box("pointe-sp", "pointe-sp0", 260, 690, 560, 600, SPOT(), "50% 0%")}
${box("pointe-ry", "pointe-stk", 290, 720, 500, 500, GLOWR(250, YEL, "pointe-ry-g"), "50% 50%")}
${box("pointe-dm", "pointe-stk", 400, 760, 280, 520, DUMMY(p), "50% 100%")}
${SPARKS(p, [[300, 860], [790, 900], [330, 1200], [760, 1180]], 56)}`,
    `${pop("#pointe-dm", 0, 0.8, 0.3, -6, 30)}
      tl.fromTo("#pointe-sp", { opacity: 0.3, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 0);
      gsap.set("#pointe-ry-g", { svgOrigin: "250 250" }); tl.fromTo("#pointe-ry-g", { rotation: 0 }, { rotation: 20, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#pointe-ry", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.05);
      tl.to("#pointe-ry-g", { rotation: 80, duration: ${f2(d - 0.45)}, ease: "none" }, 0.35);
${loopKF("#pointe-dm", "{ scale: [1, 1.04, 1] }", 0.35, f2(d - 0.45), 0.45)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= LACHT: newspapers "EXTRABLATT" fly in, laughing faces bounce (c14) =================
{
  const p = "lacht";
  const [s, d] = S(p);
  const SM = [[135, 770, 190, -12], [760, 790, 190, 12], [140, 1110, 180, 10]];
  const LF = [[130, 1270], [480, 1260], [810, 1120]];
  scenes.push(scene(p, "Zeitungen EXTRABLATT fliegen herein, lachende Gesichter huepfen", s, d, "",
    `${SM.map(([l, t, w], i) => box(`lacht-p${i}`, "lacht-stk", l, t, w, w, PAPERSV(false))).join("\n")}
      <div id="lacht-np" style="${abs(250, 720, 520, 520)}transform-origin:50% 50%;">
${box("lacht-big", "lacht-stk", 0, 0, 520, 520, PAPERSV(true))}
${plate("lacht-ex", 30, 40, 460, 112, "EXTRABLATT", 72, `background:${PAPER};`)}
      </div>
${LF.map(([l, t], i) => box(`lacht-f${i}`, "lacht-stk", l, t, 130, 130, LAUGH(`lacht-f${i}`), "50% 100%")).join("\n")}`,
    `      tl.fromTo("#lacht-np", { rotation: -30, scale: 0.5 }, { rotation: -5, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
${loopKF("#lacht-np", "{ rotation: [-5, -2, -5], y: [0, -10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${SM.map(([, , , r], i) => `      tl.fromTo("#lacht-p${i}", { scale: 0.3, rotation: ${r * 4}, opacity: 1 }, { scale: 1, rotation: ${r}, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.05 + i * 0.08)});
${loopKF(`#lacht-p${i}`, `{ rotation: [${r}, ${-r / 2}, ${r}], y: [0, 16, 0] }`, f2(0.4 + i * 0.08), f2(d - 0.55 - i * 0.08), 0.8)}`).join("\n")}
${LF.map((_, i) => `      tl.fromTo("#lacht-f${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.25 + i * 0.08)});
${loopKF(`#lacht-f${i}`, "{ y: [0, -26, 0], rotation: [0, 8, 0, -8, 0] }", f2(0.45 + i * 0.08), f2(d - 0.6 - i * 0.08), 0.36)}`).join("\n")}`));
}

// ================= KAISER: a crown over a document with a red wax seal; Voigt (silhouette, own clothes again) cheers (c15) =================
{
  const p = "kaiser";
  const [s, d] = S(p);
  const v = PERSON("kaiser-v", { aR: "M170 172 Q220 120 214 66", aL: "M70 172 Q20 120 26 66" });
  scenes.push(scene(p, "Krone ueber einer Urkunde mit rotem Siegel, Silhouette von Voigt jubelt", s, d, "",
    `${box("kaiser-gl", "kaiser-stk", 390, 730, 300, 300, GLOWR(150, GOLD, "kaiser-gl-g"), "50% 50%")}
${box("kaiser-cr", "kaiser-stk", 410, 740, 260, 200, CROWN(), "50% 100%")}
${box("kaiser-sc", "kaiser-stk", 340, 935, 410, 351, SCROLL(p), "50% 0%")}
${box("kaiser-v", "kaiser-stk", 128, 820, 228, 589, v, "50% 100%")}
${SPARKS(p, [[360, 790], [720, 800], [800, 1020]], 50)}`,
    `${armSet("kaiser-v")}
${pop("#kaiser-sc", 0, 0.86, 0.26)}
${pop("#kaiser-v", 0, 0.9, 0.24, 0, 24)}
      tl.fromTo("#kaiser-cr", { y: -60, opacity: 1, rotation: -8 }, { y: 0, rotation: 0, duration: 0.35, ease: "back.out(1.8)", immediateRender: true }, 0);
${loopKF("#kaiser-cr", "{ y: [0, -12, 0], rotation: [0, 3, 0, -3, 0] }", 0.35, f2(d - 0.45), 1.0)}
      gsap.set("#kaiser-gl-g", { svgOrigin: "150 150" }); tl.fromTo("#kaiser-gl-g", { rotation: 0 }, { rotation: 15, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#kaiser-gl", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.1);
      tl.to("#kaiser-gl-g", { rotation: 60, duration: ${f2(d - 0.5)}, ease: "none" }, 0.4);
      gsap.set("#kaiser-sl", { svgOrigin: "330 286" });
      tl.fromTo("#kaiser-sl", { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.7);
      tl.to("#kaiser-sc", { keyframes: { scaleY: [1, 0.96, 1] }, duration: 0.2, ease: "none" }, 0.9);
${loopKF("#kaiser-v", "{ y: [0, -24, 0] }", 0.3, f2(d - 0.4), 0.45)}
${loopKF("#kaiser-v-aR", "{ rotation: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.45)}
${loopKF("#kaiser-v-aL", "{ rotation: [0, 8, 0] }", 0.3, f2(d - 0.4), 0.45)}
      tl.fromTo(["#kaiser-s0", "#kaiser-s1", "#kaiser-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.8);
${twinkle(p, 3, 0.8, f2(d - 0.9))}`));
}

// ================= FRAGE: the big uniform cap with a "?", a comment bubble "?"; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-rh`, `#${hp}-bt`, `#${hp}-cp`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-bb", "#frage-qm", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Grosse Uniformmuetze mit Fragezeichen, Kommentar-Blase mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-cp", "frage-stk", 270, 960, 480, 226, CAPSV(), "50% 100%")}
${box("frage-qm", "frage-stk", 484, 740, 112, 157, QM(), "50% 100%")}
${box("frage-bb", "frage-stk", 700, 770, 260, 208, BUBBLE(), "20% 100%")}
${SPARKS(p, [[220, 940], [800, 1150]], 50)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-cp", 0, 0.85, 0.25, -4, 20)}
      tl.fromTo("#frage-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.2);
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.35);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.6, f2(LOOP - 0.8), 1.0)}
${loopKF("#frage-qm", "{ rotation: [0, 8, 0, -8, 0] }", 0.45, f2(LOOP - 0.6), 0.9)}
${loopKF("#frage-cp", "{ rotation: [0, -3, 0, 3, 0], y: [0, -10, 0, -10, 0] }", 0.3, f2(LOOP - 0.5), 1.1)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // only the bubble, the "?" and the sparkles fade with the text in the last 3 frames; the cap stays full, the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set("#frage-cp", { opacity: 0 }, ${LOOP});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
