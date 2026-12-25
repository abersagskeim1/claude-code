// ================= own drawings (Folge 39) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const pt = (cx, cy, r, a) => `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`;
const HEARTP = "M50 84 C20 62 4 46 4 28 C4 12 16 2 30 2 C40 2 46 8 50 16 C54 8 60 2 70 2 C84 2 96 12 96 28 C96 46 80 62 50 84 Z";

// ---------- the rocket: own slim generic shape, white hull, red nose and fins, one round window; NO markings, emblems or letters ----------
// viewBox 240 x 820: nose tip y 20, nozzle bottom y 650, flame below (group <p>-fl, origin at the nozzle)
const ROCKET = (p, o = {}) => SV(240, 820, `<g id="${p}-fl">
    <path d="M78 648 Q120 830 162 648 Z" fill="${FLAMER}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M92 648 Q120 770 148 648 Z" fill="${FLAME}"/><path d="M104 648 Q120 712 136 648 Z" fill="${FLAMEL}"/></g>
  <path d="M60 470 L12 604 Q8 628 32 628 L62 600 Z M180 470 L228 604 Q232 628 208 628 L178 600 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M86 598 H154 L166 652 H74 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 200 Q60 112 120 20 Q180 112 180 200 V570 Q180 600 150 606 H90 Q60 600 60 570 Z" fill="${HULL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M152 128 Q170 168 170 204 V568 Q170 590 152 598 Z" fill="${HULLD}"/>
  <path d="M120 20 Q146 60 160 104 H80 Q94 60 120 20 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 396 H180 V428 H60 Z" fill="${FIN}" stroke="${K}" stroke-width="6"/>
  <path d="M112 520 H128 V640 H112 Z" fill="${FIND}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(120, 250, 50)}" fill="${METAL}" stroke="${K}" stroke-width="8"/>
  <path d="${circ(120, 250, 36)}" fill="${o.winFill || WIN}" stroke="${K}" stroke-width="6"/>
  ${o.win || `<path d="M98 236 Q106 222 122 220" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`}
  ${[300, 340, 470, 510].map((y) => `<path d="${circ(74, y, 4)} ${circ(166, y, 4)}" fill="${HULLS}"/>`).join("")}`);
// a "?" inside the window (hook, loop)
const WINQM = `<g transform="translate(104 222) scale(0.34)">${inner(QM())}</g>`;

// ---------- a cute comic fruit fly (front view): big red eyes with highlights, a smile, small waving arms, glassy wings; optional mini helmet ----------
// viewBox 200 x 200; arms <id>-aL / <id>-aR (shoulders 72 126 / 128 126), wings <id>-wg
const HELMSV = (handle = false) => `<path d="${circ(100, 68, 56)}" fill="${HELM}" opacity=".35"/>
  <path d="${circ(100, 68, 56)}" fill="none" stroke="${K}" stroke-width="10"/><path d="${circ(100, 68, 56)}" fill="none" stroke="#fff" stroke-width="4"/>
  <path d="M64 44 Q76 26 98 20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".95"/>
  ${handle ? `<g id="k-hmh"><path d="M150 92 H214" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M150 92 H214" stroke="${METAL}" stroke-width="7" stroke-linecap="round"/></g>` : ""}
  <path d="${rr(54, 110, 92, 18, 9)}" fill="${METAL}" stroke="${K}" stroke-width="6"/><path d="${circ(100, 119, 4)}" fill="${RED}"/>`;
const FLY = (id, o = {}) => SV(200, 200, `<g id="${id}-wg"><path d="${ell(46, 112, 42, 26)}" transform="rotate(-28 46 112)" fill="${WING}" stroke="${K}" stroke-width="6" opacity=".95"/>
    <path d="${ell(154, 112, 42, 26)}" transform="rotate(28 154 112)" fill="${WING}" stroke="${K}" stroke-width="6" opacity=".95"/>
    <path d="M28 104 Q46 98 64 108 M136 108 Q154 98 172 104" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M84 176 L74 194 M116 176 L126 194" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="${ell(100, 142, 34, 42)}" fill="${FLYB}" stroke="${K}" stroke-width="6"/>
  <path d="M70 136 Q100 148 130 136 M74 158 Q100 168 126 158" fill="none" stroke="${FLYBD}" stroke-width="7" stroke-linecap="round"/>
  <g id="${id}-aL">${outl("M72 126 Q52 118 40 96", FLYB, 9, 10)}<path d="${circ(40, 94, 9)}" fill="${FLYB}" stroke="${K}" stroke-width="5"/></g>
  <g id="${id}-aR">${outl("M128 126 Q148 118 160 96", FLYB, 9, 10)}<path d="${circ(160, 94, 9)}" fill="${FLYB}" stroke="${K}" stroke-width="5"/></g>
  <path d="M90 36 Q86 24 80 18 M110 36 Q114 24 120 18" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="${circ(80, 18, 5)} ${circ(120, 18, 5)}" fill="${FLYBD}" stroke="${K}" stroke-width="3"/>
  <path d="${circ(100, 72, 40)}" fill="${FLYB}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(80, 68, 19, 23)} ${ell(120, 68, 19, 23)}" fill="${FLYE}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(74, 59, 7)} ${circ(114, 59, 7)}" fill="#fff"/><path d="${circ(86, 77, 3)} ${circ(126, 77, 3)}" fill="#fff" opacity=".85"/>
  <path d="M88 94 Q100 104 112 94" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <path d="${ell(64, 90, 7, 4)} ${ell(136, 90, 7, 4)}" fill="#FF8A9A" opacity=".7"/>
  ${o.helmet !== false ? HELMSV() : ""}`);
const flyIdle = (id, t0, d, k = 0) => `      gsap.set(["#${id}-aL"], { svgOrigin: "72 126" }); gsap.set(["#${id}-aR"], { svgOrigin: "128 126" }); gsap.set("#${id}-wg", { svgOrigin: "100 110" });
${loopKF(`#${id}-wg`, "{ scaleX: [1, 0.82, 1], scaleY: [1, 1.06, 1] }", t0, d, 0.12 + k * 0.01)}`;
const flyWave = (id, side, t0, d, per = 0.4) => loopKF(`#${id}-a${side}`, `{ rotation: [0, ${side === "R" ? 26 : -26}, 0, ${side === "R" ? 14 : -14}, 0] }`, t0, d, per);
const flyCheer = (id, t0, d, per = 0.3) => `      tl.to("#${id}-aL", { rotation: 40, duration: 0.15, ease: "power2.out" }, ${t0}); tl.to("#${id}-aR", { rotation: -40, duration: 0.15, ease: "power2.out" }, ${t0});
${loopKF(`#${id}-aL`, "{ rotation: [40, 58, 40] }", f2(t0 + 0.15), f2(d - 0.15), per)}
${loopKF(`#${id}-aR`, "{ rotation: [-40, -58, -40] }", f2(t0 + 0.15), f2(d - 0.15), per)}`;

// ---------- researchers: ONLY silhouettes (lab coat, no face) ----------
// viewBox 220 x 560; o.hand: extra drawing at the hand; arm <p>-arm (shoulder 150 170)
const RESEARCHER = (p, o = {}) => SV(220, 560, `<path d="M70 470 L66 550 H98 L104 470 Z M120 470 L126 550 H158 L152 470 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M56 156 Q110 130 164 156 L192 476 H28 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M110 150 V470 M84 150 L110 210 L136 150" fill="none" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 280 H92 M128 300 H160" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M96 118 H124 V150 H96 Z" fill="${SILD}"/>
  <path d="${circ(110, 76, 46)}" fill="${SIL}" stroke="${K}" stroke-width="7"/>
  <path d="M66 70 Q72 26 112 26 Q150 26 156 66 Q132 52 110 54 Q86 56 66 70 Z" fill="${SILD}"/>
  ${o.glasses ? `<path d="M76 78 H144" stroke="${SILL}" stroke-width="5"/><path d="${circ(92, 80, 13)} ${circ(128, 80, 13)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>` : ""}
  <g id="${p}-arm">${outl(o.armPath || "M150 170 Q176 240 160 300", SIL, 30, 12)}${o.hand || ""}</g>
  ${o.arm2 || outl("M70 170 Q44 260 58 340", SIL, 30, 12)}`);
const CLIPBOARD = (x, y) => `<g transform="translate(${x} ${y})"><path d="${rr(-46, -60, 92, 124, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="${rr(-36, -46, 72, 100, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(-18, -68, 36, 18, 5)}" fill="${METAL}" stroke="${K}" stroke-width="5"/><path d="M-24 -24 H24 M-24 -4 H18 M-24 16 H24 M-24 36 H10" stroke="${PAPERD}" stroke-width="6" stroke-linecap="round"/></g>`;
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18";
const LENSAT = (x, y, r, insideSvg = "", id = "") => `<g${id ? ` id="${id}"` : ""} transform="translate(${x} ${y})"><path d="M${f1(r * 0.7)} ${f1(r * 0.7)} L${f1(r * 1.6)} ${f1(r * 1.6)}" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M${f1(r * 0.7)} ${f1(r * 0.7)} L${f1(r * 1.6)} ${f1(r * 1.6)}" stroke="${WOOD}" stroke-width="18" stroke-linecap="round"/>
  <path d="${circ(0, 0, r)}" fill="${GLASS}" stroke="${K}" stroke-width="10"/>${insideSvg}<path d="${circ(0, 0, r)}" fill="none" stroke="${METAL}" stroke-width="5"/><path d="M${f1(-r * 0.6)} ${f1(-r * 0.2)} Q${f1(-r * 0.5)} ${f1(-r * 0.6)} ${f1(-r * 0.1)} ${f1(-r * 0.66)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
const miniFly = (x, y, s) => `<g transform="translate(${f1(x - 100 * s)} ${f1(y - 100 * s)}) scale(${s})">${inner(FLY("", { helmet: false })).replace(/ id="-[a-zA-Z]+"/g, "")}</g>`;

// ---------- clouds of smoke / sand: overlapping circles with one merged outline ----------
const CLOUD = (w, h, cs, fill = SMOKE, shade = SMOKED) => SV(w, h, `${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="14"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${fill}"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x + r * 0.25, y + r * 0.3, r * 0.55)}" fill="${shade}" opacity=".45"/>`).join("")}`);
const PUFF = (w, h, seed, fill, shade) => { const R = mulberry32(seed); const n = 6; const cs = Array.from({ length: n }, (_, i) => [f1(w * (0.18 + (0.64 * i) / (n - 1))), f1(h * (0.55 + (R() - 0.5) * 0.2)), f1(Math.min(w / 6.2, h * 0.36) * (0.8 + R() * 0.4))]);
  cs.push([f1(w * 0.38), f1(h * 0.36), f1(Math.min(w / 6, h * 0.3))], [f1(w * 0.62), f1(h * 0.34), f1(Math.min(w / 6.4, h * 0.3))]); return CLOUD(w, h, cs, fill, shade); };

// ---------- the launch tower (own lattice) ----------
const TOWER = (p) => SV(160, 760, `<path d="M24 20 V740 M136 20 V740" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M24 20 V740 M136 20 V740" stroke="#D2563C" stroke-width="9" stroke-linecap="round"/>
  ${Array.from({ length: 9 }, (_, i) => { const y = 40 + i * 78; return outl(`M24 ${y} L136 ${y + 78} M136 ${y} L24 ${y + 78}`, "#D2563C", 5, 8) + outl(`M24 ${y} H136`, "#D2563C", 6, 8); }).join("")}
  ${outl("M136 200 H176", METAL, 10, 10)}${outl("M136 430 H176", METAL, 10, 10)}
  <g id="${p}-lt"><path d="${circ(80, 14, 12)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${circ(80, 14, 24)}" fill="${RED}" opacity=".25"/></g>`);
const PADBASE = () => SV(420, 44, `<path d="${rr(4, 4, 412, 36, 10)}" fill="${METALD}" stroke="${K}" stroke-width="7"/><path d="M30 22 H390" stroke="${METAL}" stroke-width="6" stroke-dasharray="26 18"/>`);
const CACTUS = (h = 360) => SV(200, h, `<path d="M84 ${h - 6} V60 Q84 20 100 20 Q116 20 116 60 V${h - 6} Z" fill="${CACT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M84 ${f1(h * 0.55)} H52 Q36 ${f1(h * 0.55)} 36 ${f1(h * 0.45)} V${f1(h * 0.3)} Q36 ${f1(h * 0.22)} 48 ${f1(h * 0.22)} Q60 ${f1(h * 0.22)} 60 ${f1(h * 0.3)} V${f1(h * 0.45)} H84 Z" fill="${CACT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M116 ${f1(h * 0.42)} H146 Q162 ${f1(h * 0.42)} 162 ${f1(h * 0.32)} V${f1(h * 0.16)} Q162 ${f1(h * 0.08)} 150 ${f1(h * 0.08)} Q138 ${f1(h * 0.08)} 138 ${f1(h * 0.16)} V${f1(h * 0.33)} H116 Z" fill="${CACT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M100 40 V${h - 20}" stroke="${CACTD}" stroke-width="6" stroke-linecap="round"/>`);

// ---------- the Earth (own generic globe) and radiation waves ----------
const GLOBE = (p) => SV(500, 500, `<defs><clipPath id="${p}-gc"><path d="${circ(250, 250, 236)}"/></clipPath></defs>
  <path d="${circ(250, 250, 240)}" fill="${EARTH}" stroke="${K}" stroke-width="10"/>
  <g clip-path="url(#${p}-gc)"><g id="${p}-ld">
    <path d="M60 150 Q120 90 190 120 Q230 140 210 190 Q180 230 200 270 Q170 320 120 290 Q80 260 90 210 Q40 200 60 150 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
    <path d="M290 80 Q360 60 400 110 Q430 160 380 180 Q340 190 330 230 Q300 250 280 210 Q260 160 290 80 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
    <path d="M300 300 Q360 280 400 320 Q420 380 370 420 Q320 440 300 400 Q280 350 300 300 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
    <path d="M-160 150 Q-100 90 -30 120 Q10 140 -10 190 Q-40 230 -20 270 Q-50 320 -100 290 Z" fill="${LAND}" stroke="${LANDD}" stroke-width="6"/>
  </g>
  <path d="M120 360 Q180 340 230 360 M260 140 Q300 124 340 136 M80 240 Q110 228 140 238" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".85"/>
  <path d="${circ(330, 330, 230)}" fill="${EARTHD}" opacity=".3"/></g>
  <path d="M110 120 Q150 70 210 56" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"/>`);
const RING = (r) => SV(2 * r + 40, 2 * r + 40, `<path d="${circ(r + 20, r + 20, r)}" fill="none" stroke="${K}" stroke-width="22" stroke-dasharray="70 46" stroke-linecap="round"/><path d="${circ(r + 20, r + 20, r)}" fill="none" stroke="${YEL}" stroke-width="10" stroke-dasharray="70 46" stroke-linecap="round"/>`);
const ZAP = () => SV(80, 120, `<path d="M48 4 L10 66 H38 L28 116 L72 46 H44 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);

// ---------- DNA double helix (two strands, rungs), a human silhouette ----------
const HELIX = (p) => { const n = 9, H = 700, W = 180; let s1 = "", s2 = "", rungs = "";
  for (let i = 0; i <= 64; i++) { const y = 20 + (i / 64) * H, a = (i / 64) * Math.PI * 2 * 2.25; const x1 = W / 2 + Math.sin(a) * 70, x2 = W / 2 - Math.sin(a) * 70; s1 += `${i ? "L" : "M"}${f1(x1)} ${f1(y)} `; s2 += `${i ? "L" : "M"}${f1(x2)} ${f1(y)} `; }
  for (let i = 0; i < n * 2; i++) { const y = 20 + ((i + 0.5) / (n * 2)) * H, a = ((i + 0.5) / (n * 2)) * Math.PI * 2 * 2.25, x1 = W / 2 + Math.sin(a) * 66, x2 = W / 2 - Math.sin(a) * 66;
    rungs += `<path id="${p}-r${i}" d="M${f1(x1)} ${f1(y)} L${f1(x2)} ${f1(y)}" stroke="${i % 2 ? YEL : GREEN}" stroke-width="12" stroke-linecap="round"/>`; }
  return SV(W, H + 40, `<g id="${p}-rg"><g stroke="${K}" stroke-width="20" stroke-linecap="round">${rungs.replace(/ id="[^"]+"/g, "").replace(/stroke="[^"]+" stroke-width="12"/g, "")}</g>${rungs}</g>${outl(s1, DNA1, 16, 12)}${outl(s2, DNA2, 16, 12)}`); };
const HUMAN = () => SV(230, 660, `<path d="M70 420 L64 640 H104 L114 420 Z M126 420 L130 640 H170 L160 420 Z" fill="${SILD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M50 200 Q115 168 180 200 L176 440 H54 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${outl("M58 210 Q30 300 40 400", SIL, 34, 12)}${outl("M172 210 Q200 300 190 400", SIL, 34, 12)}
  <path d="M100 150 H130 V190 H100 Z" fill="${SILD}"/><path d="${circ(115, 100, 58)}" fill="${SIL}" stroke="${K}" stroke-width="8"/>`);
const SIMEQ = () => SV(110, 80, `${outl("M12 28 Q34 12 55 28 Q76 44 98 28", YEL, 12, 12)}${outl("M12 56 Q34 40 55 56 Q76 72 98 56", YEL, 12, 12)}`);

// ---------- the capsule (small round canister with a window, red lid with a ring for the parachute lines) ----------
// viewBox 200 x 240; lid <p>-lid (hinge at 50 44)
const CAPSULE = (p, o = {}) => SV(200, 240, `<path d="M40 70 Q40 46 66 44 H134 Q160 46 160 70 V196 Q160 222 134 222 H66 Q40 222 40 196 Z" fill="${METAL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M138 56 Q150 62 150 76 V194 Q150 210 138 214 Z" fill="${METALD}" opacity=".45"/>
  <path d="M40 198 Q100 246 160 198 Z" fill="${METALD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${o.open ? `<path d="${ell(100, 50, 54, 12)}" fill="#1A2350" stroke="${K}" stroke-width="6"/>` : ""}
  <path d="${circ(100, 128, 40)}" fill="${METALD}" stroke="${K}" stroke-width="7"/><path d="${circ(100, 128, 30)}" fill="${WIN}" stroke="${K}" stroke-width="5"/>
  ${o.flies !== false ? `<g>${miniFly(86, 132, 0.2)}${miniFly(114, 126, 0.2)}</g>` : ""}
  <path d="M84 112 Q90 104 100 102" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  ${[70, 180].map((y) => `<path d="${circ(54, y, 4)} ${circ(146, y, 4)}" fill="${METALD}"/>`).join("")}
  <g id="${p}-lid"><path d="M46 48 Q100 -6 154 48 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M74 30 Q90 20 104 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="${circ(100, 14, 9)}" fill="none" stroke="${K}" stroke-width="9"/><path d="${circ(100, 14, 9)}" fill="none" stroke="${METAL}" stroke-width="4"/></g>`);

// ---------- the parachute (red and white gores, scalloped edge, lines down to the capsule ring) ----------
// viewBox 520 x 480: canopy y 20-280, lines end at 260 466 (= the capsule ring)
const CHUTE = (p) => { const xs = [20, 100, 180, 260, 340, 420, 500];
  let d = "M20 250 Q20 28 260 20 Q500 28 500 250"; for (let i = xs.length - 1; i > 0; i--) d += ` Q${(xs[i] + xs[i - 1]) / 2} 290 ${xs[i - 1]} 250`; d += " Z";
  const bands = xs.slice(0, -1).map((x, i) => `<path d="M${x} 300 L${x} 250 Q${x + (260 - x) * 0.1} 120 260 10 L${xs[i + 1]} 250 L${xs[i + 1]} 300 Z" fill="${i % 2 ? CHUTE2 : CHUTE1}"/>`).join("");
  return SV(520, 480, `${xs.map((x) => `<path d="M${x} 252 L260 466" stroke="${K}" stroke-width="7"/><path d="M${x} 252 L260 466" stroke="#fff" stroke-width="3"/>`).join("")}
  <defs><clipPath id="${p}-cc"><path d="${d}"/></clipPath></defs><g clip-path="url(#${p}-cc)">${bands}</g>
  <path d="${d}" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  ${xs.slice(1, -1).map((x) => `<path d="M260 22 Q${260 + (x - 260) * 0.75} 90 ${x} 252" fill="none" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="M120 120 Q170 54 250 40" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>`); };
const FLATCHUTE = () => SV(280, 120, `<path d="M10 100 Q40 30 100 50 Q140 10 190 46 Q250 30 270 100 Z" fill="${CHUTE1}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M70 100 Q90 60 110 54 M150 100 Q170 54 196 50" fill="none" stroke="${CHUTE2}" stroke-width="16" stroke-linecap="round"/><path d="M10 100 H270" stroke="${K}" stroke-width="7"/>`);
const BUBBLE = () => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <g transform="translate(116 26) scale(0.96)">${inner(QM())}</g>`);
const THINK = () => SV(220, 190, `<path d="${circ(40, 170, 12)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="${circ(66, 140, 18)}" fill="#fff" stroke="${K}" stroke-width="7"/>
  <path d="M70 70 Q60 20 110 18 Q150 4 176 36 Q214 44 206 84 Q214 124 172 128 Q150 150 116 132 Q78 140 72 108 Q44 96 70 70 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <g transform="translate(116 34) scale(0.64)">${inner(QM())}</g>`);
const JAR = () => SV(160, 200, `<path d="M30 40 H130 V180 Q130 196 114 196 H46 Q30 196 30 180 Z" fill="${GLASS}" fill-opacity=".55" stroke="${K}" stroke-width="7"/>
  <path d="${rr(22, 18, 116, 28, 8)}" fill="${METAL}" stroke="${K}" stroke-width="6"/><path d="M46 70 V160" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  ${miniFly(78, 110, 0.26)}${miniFly(106, 150, 0.22)}`);
const CRATE = () => SV(220, 150, `<path d="${rr(6, 6, 208, 138, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M14 52 H206 M14 98 H206" stroke="${WOODD}" stroke-width="6"/><path d="M20 14 L200 136" stroke="${WOODL}" stroke-width="8" opacity=".6"/>`);
const SPEED = (h) => SV(30, h, `<path d="M15 10 V${h - 10}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`);
const CONF = (col, k) => SV(40, 40, k % 2 ? `<path d="${rr(6, 12, 28, 16, 4)}" fill="${col}" stroke="${K}" stroke-width="4"/>` : `<path d="${circ(20, 20, 12)}" fill="${col}" stroke="${K}" stroke-width="4"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the rocket in the starry sky, a small "?" in its window, a moon =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-mo`, cls, 760, 800, 150, 150, SV(150, 150, `<path d="M108 14 Q40 20 30 80 Q30 136 100 140 Q60 120 58 78 Q58 34 108 14 Z" fill="${CREAM}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`), "50% 50%")}
${box(`${p}-rk`, cls, 335, 800, 190, 650, ROCKET(p, { win: WINQM }), "50% 45%")}
${SPARKS(p, [[190, 880], [830, 1060], [180, 1320], [690, 1290]], 52).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-rk", { rotation: 6, x: 0, y: 0 }); gsap.set("#${p}-fl", { svgOrigin: "120 650", scaleY: 1, scaleX: 1 }); gsap.set("#${p}-mo", { rotation: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-rk`, "{ y: [0, -14, 0, -6, 0], rotation: [6, 4.5, 6, 7.5, 6] }", 0, d, 1.25)}
${loopKF(`#${p}-fl`, "{ scaleY: [1, 1.22, 0.9, 1.12, 1], scaleX: [1, 0.92, 1.05, 0.95, 1] }", 0, d, 0.42)}
${loopKF(`#${p}-mo`, "{ rotation: [0, -5, 0, 5, 0] }", 0, d, 2.5)}
${twinkle(p, 4, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Rakete im Sternenhimmel, Fragezeichen im Fenster, Mond", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= FLIEGEN: a big round rocket window, three fruit flies with helmets wave out of it (c02) =================
{
  const p = "fliegen";
  const [s, d] = S(p);
  const hull = SV(800, 760, `<path d="${rr(6, 6, 788, 748, 60)}" fill="${HULL}" stroke="${K}" stroke-width="9"/><path d="M640 14 Q780 20 786 120 V640 Q780 740 640 746 Z" fill="${HULLD}" opacity=".6"/>
    <path d="M6 640 H794 V690 H6 Z" fill="${FIN}" stroke="${K}" stroke-width="7"/>
    ${[[60, 80], [740, 80], [60, 580], [740, 580]].map(([x, y]) => `<path d="${circ(x, y, 10)}" fill="${HULLS}" stroke="${K}" stroke-width="3"/>`).join("")}
    <path d="${circ(400, 330, 300)}" fill="${METAL}" stroke="${K}" stroke-width="10"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="${circ(400 + 272 * Math.cos((i * Math.PI) / 6), 330 + 272 * Math.sin((i * Math.PI) / 6), 9)}" fill="${METALD}"/>`).join("")}
    <path d="${circ(400, 330, 246)}" fill="#1A2560" stroke="${K}" stroke-width="9"/><path d="${circ(470, 400, 200)}" fill="#22306E"/>`);
  const glare = SV(560, 560, `<path d="M90 230 Q120 120 230 84" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".5"/><path d="M110 300 Q112 280 118 262" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".45"/>`);
  const F = [[315, 800, 200], [440, 760, 220], [585, 800, 200]];
  scenes.push(scene(p, "Grosses Raketenfenster, drei Comic-Fruchtfliegen mit Mini-Helmen winken heraus", s, d, "",
    `${box("fliegen-hl", "fliegen-stk", 140, 600, 800, 760, hull)}
${F.map(([l, t, w], i) => box(`fliegen-f${i}`, "fliegen-stk", l, t + 60, w, w, FLY(`fliegen-f${i}`), "50% 100%")).join("\n")}
${box("fliegen-gl", "fliegen-stk", 260, 650, 560, 560, glare)}`,
    `${pop("#fliegen-hl", 0, 0.94, 0.22)}
${F.map((_, i) => `      tl.fromTo("#fliegen-f${i}", { y: 70, scale: 0.8 }, { y: 0, scale: 1, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, ${f2(0.05 + i * 0.12)});
${flyIdle(`fliegen-f${i}`, 0, d, i)}
${flyWave(`fliegen-f${i}`, i === 0 ? "L" : "R", f2(0.4 + i * 0.1), f2(d - 0.5 - i * 0.1), 0.42 + i * 0.05)}
${loopKF(`#fliegen-f${i}`, "{ y: [0, -12, 0] }", f2(0.4 + i * 0.12), f2(d - 0.5 - i * 0.12), 0.6 + i * 0.07)}`).join("\n")}`,
    ));
}

// ================= FRUCHT: one fly in close-up with its helmet, a name plate "Drosophila" (c03) =================
{
  const p = "frucht";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fruchtfliege in Grossaufnahme mit Helm, Namensschild Drosophila", s, d, "",
    `${box("frucht-fy", "frucht-stk", 330, 650, 460, 460, FLY("frucht-fy"), "50% 100%")}
${plate("frucht-nm", 260, 1140, 560, 140, "Drosophila", 84)}
${SPARKS(p, [[220, 760], [880, 820], [900, 1200]], 52)}`,
    `${pop("#frucht-fy", 0, 0.85, 0.28, -6, 30)}
${flyIdle("frucht-fy", 0, d)}
${flyWave("frucht-fy", "R", 0.35, f2(d - 0.45), 0.45)}
${loopKF("#frucht-fy", "{ y: [0, -14, 0], rotation: [0, 2, 0] }", 0.35, f2(d - 0.45), 0.9)}
${popWhole("#frucht-nm", 0.3, -4, 0)}
${loopKF("#frucht-nm", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.6, f2(d - 1.1), 0.8)}
${plateOut("#frucht-nm", d)}
      tl.fromTo(["#frucht-s0", "#frucht-s1", "#frucht-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= WUESTE: desert in New Mexico, a launch tower, the rocket on its pad, cacti (c04) =================
{
  const p = "wueste";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wueste mit Kakteen, Startturm und Rakete auf der Rampe", s, d, "",
    `${box("wueste-tw", "wueste-stk", 400, 650, 160, 720, TOWER(p))}
${box("wueste-rk", "wueste-stk", 540, 680, 180, 615, ROCKET(p), "50% 100%")}
${box("wueste-pb", "wueste-stk", 360, 1366, 420, 44, PADBASE())}
${box("wueste-c0", "wueste-stk", 110, 1010, 220, 400, CACTUS(400), "50% 100%")}
${box("wueste-c1", "wueste-stk", 800, 1120, 150, 250, CACTUS(330), "50% 100%")}`,
    `${pop("#wueste-tw", 0, 0.92, 0.24, 0, 20)}
${pop("#wueste-rk", 0, 0.9, 0.26, 0, 30)}
${pop("#wueste-pb", 0, 0.9, 0.2)}
${pop("#wueste-c0", 0, 0.8, 0.26, -6)}
${pop("#wueste-c1", 0.1, 0.8, 0.26, 6)}
      gsap.set("#wueste-fl", { opacity: 0 }); gsap.set("#wueste-lt", { svgOrigin: "80 14" });
${loopKF("#wueste-lt", "{ opacity: [1, 0.2, 1], scale: [1, 0.8, 1] }", 0, d, 0.6)}
${loopKF("#wueste-c0", "{ rotation: [0, 2.5, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.2)}
${loopKF("#wueste-c1", "{ rotation: [0, -3, 0, 2.5, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#wueste-rk", "{ y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= FORSCHER: two researcher silhouettes (clipboard, magnifying glass) over a jar with flies, a thought bubble "?" (c05) =================
{
  const p = "forscher";
  const [s, d] = S(p);
  const r1 = RESEARCHER("forscher-a", { armPath: "M150 170 Q186 220 170 262", hand: CLIPBOARD(150, 270) });
  const r2 = RESEARCHER("forscher-b", { glasses: true, armPath: "M70 170 Q40 220 20 240", hand: LENSAT(-70, 150, 56, miniFly(0, 4, 0.4), "forscher-ln"), arm2: outl("M150 170 Q176 260 160 340", SIL, 30, 12) });
  scenes.push(scene(p, "Zwei Forscher-Silhouetten mit Klemmbrett und Lupe, Glas mit Fliegen auf Kiste, Denkblase mit Fragezeichen", s, d, "",
    `${box("forscher-r1", "forscher-stk", 120, 800, 230, 585, r1, "50% 100%")}
${box("forscher-r2", "forscher-stk", 690, 790, 230, 585, r2, "50% 100%")}
${box("forscher-cr", "forscher-stk", 380, 1250, 220, 150, CRATE())}
${box("forscher-jr", "forscher-stk", 410, 1060, 160, 200, JAR(), "50% 100%")}
${box("forscher-th", "forscher-stk", 400, 680, 220, 190, THINK(), "10% 100%")}`,
    `${pop("#forscher-r1", 0, 0.9, 0.25, 0, 24)}
${pop("#forscher-r2", 0.06, 0.9, 0.25, 0, 24)}
${pop("#forscher-cr", 0, 0.9, 0.2)}
${pop("#forscher-jr", 0.1, 0.7, 0.25, -8, 20)}
      tl.fromTo("#forscher-th", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.5);
${loopKF("#forscher-th", "{ y: [0, -10, 0], rotation: [0, 3, 0] }", 0.8, f2(d - 0.9), 0.9)}
      gsap.set("#forscher-a-arm", { svgOrigin: "150 170" }); gsap.set("#forscher-b-arm", { svgOrigin: "70 170" });
${loopKF("#forscher-a-arm", "{ rotation: [0, -5, 0, 3, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#forscher-b-arm", "{ rotation: [0, 6, 0, -4, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#forscher-jr", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.5)}`));
}

// ================= STRAHLUNG: the Earth, radiation waves pulse out around it, little zaps (c06) =================
{
  const p = "strahlung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Erde mit pulsierenden Strahlenwellen und kleinen Blitzen", s, d, "",
    `${[0, 1, 2].map((i) => box(`strahlung-w${i}`, "strahlung-stk", 270, 810, 540, 540, RING(250))).join("\n")}
${box("strahlung-gl", "strahlung-stk", 290, 830, 500, 500, GLOBE(p))}
${[[160, 860, -14], [860, 900, 12], [190, 1240, 10], [830, 1250, -10]].map(([x, y, r], i) => box(`strahlung-z${i}`, "strahlung-stk", x - 40, y - 60, 80, 120, ZAP())).join("\n")}`,
    `${pop("#strahlung-gl", 0, 0.85, 0.28)}
${loopKF("#strahlung-ld", "{ x: [0, 60] }", 0, d, d)}
${[0, 1, 2].map((i) => `      tl.fromTo("#strahlung-w${i}", { scale: 0.93, opacity: 0 }, { keyframes: { scale: [0.93, 1.05, 1.17], opacity: [0, 1, 0] }, duration: 1.2, ease: "none", repeat: ${Math.floor((d - 0.1 - i * 0.4) / 1.2) - 1}, immediateRender: true }, ${f2(0.1 + i * 0.4)});`).join("\n")}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#strahlung-z${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.4 + i * 0.18)});
${loopKF(`#strahlung-z${i}`, `{ rotation: [${[-14, 12, 10, -10][i]}, ${[-4, 2, 0, 0][i]}, ${[-14, 12, 10, -10][i]}], scale: [1, 1.12, 1] }`, f2(0.6 + i * 0.18), f2(d - 0.7 - i * 0.18), 0.5)}`).join("\n")}`));
}

// ================= GENE: a fly, a DNA double helix, a human silhouette; wavy "similar" signs between them (c07) =================
{
  const p = "gene";
  const [s, d] = S(p);
  scenes.push(scene(p, "DNA-Doppelhelix zwischen Fruchtfliege und Menschen-Silhouette, Aehnlich-Zeichen", s, d, "",
    `${box("gene-hx", "gene-stk", 458, 730, 165, 678, HELIX(p), "50% 50%")}
${box("gene-fy", "gene-stk", 120, 880, 260, 260, FLY("gene-fy"), "50% 100%")}
${box("gene-hm", "gene-stk", 705, 740, 209, 600, HUMAN(), "50% 100%")}
${box("gene-e0", "gene-stk", 330, 1180, 110, 80, SIMEQ())}
${box("gene-e1", "gene-stk", 620, 1180, 110, 80, SIMEQ())}`,
    `${pop("#gene-hx", 0, 0.85, 0.28, 0, 30)}
${pop("#gene-fy", 0.05, 0.8, 0.25, -8, 20)}
${pop("#gene-hm", 0.1, 0.9, 0.25, 0, 24)}
${flyIdle("gene-fy", 0, d)}
${flyWave("gene-fy", "R", 0.4, f2(d - 0.5), 0.45)}
${loopKF("#gene-hx", "{ scaleX: [1, 0.86, 1, 0.86, 1] }", 0, d, 1.3)}
${Array.from({ length: 18 }, (_, i) => loopKF(`#gene-r${i}`, "{ opacity: [1, 0.55, 1] }", f2(0.05 * i), f2(d - 0.05 * i - 0.05), 0.9)).join("\n")}
${loopKF("#gene-hm", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.4, f2(d - 0.5), 1.1)}
${[0, 1].map((i) => `      tl.fromTo("#gene-e${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.7 + i * 0.25)});
${loopKF(`#gene-e${i}`, "{ y: [0, -8, 0] }", f2(0.95 + i * 0.25), f2(d - 1.05 - i * 0.25), 0.6)}`).join("\n")}`));
}

// ================= RAKETE: a researcher (silhouette) on a platform puts the capsule into the open hatch of the rocket (c08) =================
{
  const p = "rakete";
  const [s, d] = S(p);
  const r = RESEARCHER("rakete-r", { armPath: "M150 170 Q200 210 236 200", arm2: outl("M70 170 Q130 230 220 230", SIL, 30, 12) });
  const hatch = SV(110, 150, `<path d="${rr(6, 6, 98, 138, 14)}" fill="#1A2350" stroke="${K}" stroke-width="7"/>`);
  const door = SV(110, 150, `<path d="${rr(6, 6, 98, 138, 14)}" fill="${HULL}" stroke="${K}" stroke-width="7"/><path d="M22 74 H44" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Forscher-Silhouette setzt die Kapsel in die offene Luke der Rakete ein", s, d, "",
    `${box("rakete-rk", "rakete-stk", 505, 650, 216, 738, ROCKET(p))}
${box("rakete-ht", "rakete-stk", 555, 930, 110, 150, hatch)}
${box("rakete-cp", "rakete-stk", 400, 960, 110, 132, CAPSULE(p), "50% 50%")}
${box("rakete-dr", "rakete-stk", 555, 930, 110, 150, door, "0% 50%")}
${box("rakete-r", "rakete-stk", 150, 830, 230, 585, r, "50% 100%")}`,
    `${pop("#rakete-rk", 0, 0.92, 0.24, 0, 20)}
${pop("#rakete-r", 0, 0.9, 0.25, 0, 24)}
      gsap.set("#rakete-fl", { opacity: 0 }); gsap.set("#rakete-dr", { scaleX: 1, opacity: 0 });
      // the capsule is in his hands from the cut on, he pushes it into the hatch; the door swings shut
      tl.fromTo("#rakete-cp", { x: -60, y: 10, rotation: -6 }, { x: 160, y: -20, rotation: 0, duration: 0.9, ease: "power2.inOut", immediateRender: true }, 0.25);
      tl.to("#rakete-cp", { scale: 0.7, opacity: 0, duration: 0.2, ease: "power2.in" }, 1.1);
      tl.fromTo("#rakete-dr", { opacity: 1, scaleX: -0.3 }, { opacity: 1, scaleX: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, 1.3);
      gsap.set("#rakete-r-arm", { svgOrigin: "150 170" });
      tl.fromTo("#rakete-r", { x: -60 }, { x: 100, duration: 0.9, ease: "power2.inOut", immediateRender: true }, 0.25);
${loopKF("#rakete-r", "{ rotation: [0, -2, 0] }", 1.2, f2(d - 1.3), 0.5)}
${loopKF("#rakete-rk", "{ y: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= COUNTDOWN: the rocket on the pad, smoke clouds grow at the base, it trembles more and more (c09) =================
{
  const p = "countdown";
  const [s, d] = S(p);
  scenes.push(scene(p, "Countdown: Rakete auf der Rampe, Rauchwolken quellen an der Basis, Rakete zittert", s, d, "",
    `${box("countdown-tw", "countdown-stk", 290, 640, 140, 664, TOWER(p))}
${box("countdown-rk", "countdown-stk", 430, 600, 200, 683, ROCKET(p), "50% 100%")}
${box("countdown-pb", "countdown-stk", 300, 1250, 380, 40, PADBASE())}
${box("countdown-k0", "countdown-stk", 110, 1180, 280, 200, PUFF(280, 200, 7), "80% 80%")}
${box("countdown-k1", "countdown-stk", 380, 1250, 250, 170, PUFF(250, 170, 9), "50% 80%")}
${box("countdown-k2", "countdown-stk", 640, 1170, 270, 190, PUFF(270, 190, 11), "20% 80%")}`,
    `${pop("#countdown-rk", 0, 0.92, 0.22)}
${pop("#countdown-tw", 0, 0.92, 0.22)}
${pop("#countdown-pb", 0, 0.92, 0.2)}
      gsap.set("#countdown-fl", { svgOrigin: "120 650", scaleY: 0.2, scaleX: 0.5, opacity: 0 }); gsap.set("#countdown-lt", { svgOrigin: "80 14" });
${loopKF("#countdown-lt", "{ opacity: [1, 0.2, 1] }", 0, d, 0.5)}
${[0, 1, 2].map((i) => `      tl.fromTo("#countdown-k${i}", { scale: 0.55, opacity: 1 }, { scale: 1, duration: ${f2(d - 0.3)}, ease: "power1.out", immediateRender: true }, 0);
${loopKF(`#countdown-k${i}`, "{ y: [0, -8, 0], rotation: [0, 2, 0] }", 0.1, f2(d - 0.2), 0.5 + i * 0.08)}`).join("\n")}
      // trembling that grows with every number (3, 2, 1)
${[0, 1, 2].map((k) => loopKF("#countdown-rk", `{ x: [0, ${2 + k * 2}, 0, ${-2 - k * 2}, 0] }`, f2(0.0 + k * 0.6), k < 2 ? 0.6 : f2(d - 1.3), 0.12)).join("\n")}
      tl.to("#countdown-fl", { opacity: 1, scaleY: 0.7, scaleX: 0.9, duration: 0.3, ease: "power2.out" }, 1.3);
${loopKF("#countdown-fl", "{ scaleY: [0.7, 0.95, 0.75, 0.9, 0.7] }", 1.6, f2(d - 1.7), 0.3)}`));
}

// ================= START: the rocket lifts off and rises into space, speed lines rush down, the Earth curves below (c10) =================
{
  const p = "start";
  const [s, d] = S(p);
  const SL = [[150, 680, 300], [260, 980, 220], [780, 680, 260], [880, 900, 240], [690, 940, 180]];
  scenes.push(scene(p, "Rakete steigt ins All, Flamme, Geschwindigkeitslinien, Erdkruemmung unten", s, d, "",
    `${SL.map(([x, y, h], i) => box(`start-l${i}`, "start-sl", x, y, 30, h, SPEED(h))).join("\n")}
${box("start-rk", "start-stk", 430, 560, 200, 683, ROCKET(p), "50% 50%")}`,
    `      gsap.set("#start-fl", { svgOrigin: "120 650" });
      tl.fromTo("#start-rk", { y: 160 }, { y: 0, duration: ${f2(d - 0.2)}, ease: "power1.inOut", immediateRender: true }, 0);
${loopKF("#start-fl", "{ scaleY: [1.15, 1.4, 1.05, 1.3, 1.15], scaleX: [1, 0.9, 1.05, 0.92, 1] }", 0, d, 0.24)}
${loopKF("#start-rk", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0, d, 0.3)}
${SL.map(([x, y, h], i) => `      tl.fromTo("#start-l${i}", { y: -120, opacity: 0 }, { keyframes: { y: [-120, 40, 200], opacity: [0, 1, 0] }, duration: ${f2(0.5 + (i % 3) * 0.08)}, ease: "none", repeat: ${Math.floor((d - 0.2) / (0.5 + (i % 3) * 0.08)) - 1}, immediateRender: true }, ${f2(i * 0.07)});`).join("\n")}`));
}

// ================= TRENNUNG: high up, the capsule separates from the rocket: a puff, the capsule drifts up and away (c11) =================
{
  const p = "trennung";
  const [s, d] = S(p);
  const body = SV(240, 640, `<path d="M60 470 L12 604 Q8 628 32 628 L62 600 Z M180 470 L228 604 Q232 628 208 628 L178 600 Z" fill="${FIN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M86 598 H154 L166 638 H74 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 180 H180 V570 Q180 600 150 606 H90 Q60 600 60 570 Z" fill="${HULL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M152 186 H170 V568 Q170 590 152 598 Z" fill="${HULLD}"/><path d="M60 396 H180 V428 H60 Z" fill="${FIN}" stroke="${K}" stroke-width="6"/>
    <path d="M112 520 H128 V630 H112 Z" fill="${FIND}" stroke="${K}" stroke-width="5"/><path d="M56 170 H184 V194 H56 Z" fill="${METALD}" stroke="${K}" stroke-width="6"/>
    ${[300, 340, 470, 510].map((y) => `<path d="${circ(74, y, 4)} ${circ(166, y, 4)}" fill="${HULLS}"/>`).join("")}`);
  scenes.push(scene(p, "Kapsel trennt sich oben von der Rakete, kleine Wolke, Kapsel schwebt davon", s, d, "",
    `${box("trennung-bd", "trennung-stk", 300, 760, 200, 533, body, "50% 30%")}
${box("trennung-pf", "trennung-stk", 220, 860, 120, 70, PUFF(120, 70, 21), "100% 50%")}
${box("trennung-pg", "trennung-stk", 460, 860, 120, 70, PUFF(120, 70, 23), "0% 50%")}
${box("trennung-cp", "trennung-stk", 335, 760 - 150, 130, 156, CAPSULE(p), "50% 50%")}
${SPARKS(p, [[200, 720], [880, 1000], [620, 1300]], 50)}`,
    `      gsap.set(["#trennung-pf", "#trennung-pg"], { opacity: 0, scale: 0.3 });
      tl.fromTo("#trennung-cp", { y: 156 }, { y: 150, duration: 0.4, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#trennung-bd", { y: 0, rotation: 0 }, { y: 6, duration: 0.4, ease: "none", immediateRender: true }, 0);
      // (0.45) the clamp opens: a small puff, the capsule goes up and to the right, the rocket body falls back down-left
      tl.to(["#trennung-pf", "#trennung-pg"], { keyframes: { opacity: [0, 1, 1, 0], scale: [0.3, 1, 1.15, 1.2] }, duration: 0.8, ease: "none" }, 0.45);
      tl.to("#trennung-pf", { x: -50, duration: 0.8, ease: "power2.out" }, 0.45); tl.to("#trennung-pg", { x: 50, duration: 0.8, ease: "power2.out" }, 0.45);
      tl.to("#trennung-cp", { x: 360, y: 60, rotation: 28, duration: ${f2(d - 0.65)}, ease: "power2.out" }, 0.45);
      tl.to("#trennung-bd", { x: -110, y: 110, rotation: -12, duration: ${f2(d - 0.65)}, ease: "power1.in" }, 0.45);
      tl.fromTo(["#trennung-s0", "#trennung-s1", "#trennung-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.5);
${twinkle(p, 3, 0.5, f2(d - 0.6))}`));
}

// ================= SCHIRM: the capsule (= "sie") hangs below a striped parachute and sways down over the desert (c12) =================
{
  const p = "schirm";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kapsel schwebt am rot-weissen Fallschirm ueber der Wueste", s, d, "",
    `      <div id="schirm-grp" style="${abs(250, 650, 520, 640)}transform-origin:260px 0px;">
  ${box("schirm-ch", "schirm-stk", 0, 0, 520, 480, CHUTE(p))}
  ${box("schirm-cp", "schirm-stk", 195, 452, 130, 156, CAPSULE(p), "50% 0%")}
      </div>`,
    `      tl.fromTo("#schirm-grp", { y: 0, scale: 0.97 }, { y: 90, scale: 1, duration: ${f2(d - 0.15)}, ease: "power1.out", immediateRender: true }, 0);
${loopKF("#schirm-grp", "{ rotation: [0, 4, 0, -4, 0] }", 0, f2(d - 0.15), 1.8)}
${loopKF("#schirm-ch", "{ scaleY: [1, 0.96, 1] }", 0, f2(d - 0.15), 0.7)}
${loopKF("#schirm-cp", "{ rotation: [0, -3, 0, 3, 0] }", 0.2, f2(d - 0.4), 0.9)}`));
}

// ================= LANDUNG: the capsule lands in the sand (puffs), the parachute lies flat, a researcher (silhouette) opens the lid (c13) =================
{
  const p = "landung";
  const [s, d] = S(p);
  const r = RESEARCHER("landung-r", { armPath: "M70 170 Q20 260 -70 330", arm2: outl("M150 170 Q170 250 150 320", SIL, 30, 12) });
  scenes.push(scene(p, "Kapsel landet im Sand, Sandwolken, Fallschirm liegt flach, Forscher-Silhouette oeffnet den Deckel", s, d, "",
    `${box("landung-fc", "landung-stk", 110, 1230, 280, 120, FLATCHUTE(), "100% 100%")}
${box("landung-cp", "landung-stk", 390, 1110, 170, 204, CAPSULE(p), "50% 100%")}
${box("landung-p0", "landung-stk", 250, 1250, 180, 120, PUFF(180, 120, 31, SAND, SANDD), "80% 80%")}
${box("landung-p1", "landung-stk", 520, 1260, 160, 110, PUFF(160, 110, 33, SAND, SANDD), "20% 80%")}
${box("landung-r", "landung-stk", 640, 790, 230, 585, r, "50% 100%")}`,
    `      tl.fromTo("#landung-cp", { y: -260, rotation: -6 }, { y: 0, rotation: 0, duration: 0.28, ease: "power2.in", immediateRender: true }, 0);
      tl.to("#landung-cp", { keyframes: { scaleY: [1, 0.86, 1.04, 1], scaleX: [1, 1.1, 0.98, 1] }, duration: 0.3, ease: "none" }, 0.28);
${[0, 1].map((i) => `      tl.fromTo("#landung-p${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 1, 1, 0.85], scale: [0.4, 1, 1.12, 1.18] }, duration: ${f2(d - 0.45)}, ease: "none", immediateRender: true }, 0.27);`).join("\n")}
      tl.fromTo("#landung-fc", { scaleY: 1.6, scaleX: 0.8 }, { scaleY: 1, scaleX: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.1);
${pop("#landung-r", 0, 0.92, 0.25, 0, 20)}
      gsap.set("#landung-r-arm", { svgOrigin: "70 170" }); gsap.set("#landung-lid", { svgOrigin: "46 48" });
      tl.fromTo("#landung-r", { x: 60 }, { x: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.3);
      tl.to("#landung-r-arm", { rotation: 18, duration: 0.3, ease: "power2.inOut" }, 0.8);
      tl.to("#landung-lid", { keyframes: { rotation: [0, -14, -10, -22] }, duration: ${f2(d - 1.3)}, ease: "none" }, 1.05);
${loopKF("#landung-r", "{ rotation: [0, -1.5, 0] }", 0.85, f2(d - 1.0), 0.6)}`));
}

// ================= LEBEND: the lid is open, the flies fly out cheering (helmets on), confetti, the researcher cheers (c14) =================
{
  const p = "lebend";
  const [s, d] = S(p);
  const F = [[130, 720], [360, 640], [580, 650], [790, 740]];
  const r = RESEARCHER("lebend-r", { armPath: "M150 170 Q190 110 196 40", arm2: outl("M70 170 Q30 110 24 40", SIL, 30, 12) });
  const CC = [[230, 980, YEL], [480, 900, RED], [700, 960, GREEN], [880, 1010, DNA2], [300, 1180, DNA1], [640, 1120, YEL], [160, 1080, DNA2], [820, 1200, RED]];
  scenes.push(scene(p, "Fliegen fliegen jubelnd aus der offenen Kapsel, Konfetti, Forscher-Silhouette jubelt", s, d, "",
    `${box("lebend-r", "lebend-stk", 110, 880, 200, 509, r, "50% 100%")}
${box("lebend-cp", "lebend-stk", 400, 1180, 170, 204, CAPSULE(p, { open: true, flies: false }), "50% 100%")}
${CC.map(([x, y, c], i) => box(`lebend-k${i}`, "lebend-stk", x - 20, y - 20, 40, 40, CONF(c, i))).join("\n")}
${F.map(([x, y], i) => box(`lebend-f${i}`, "lebend-stk", x, y, 160, 160, FLY(`lebend-f${i}`), "50% 50%")).join("\n")}`,
    `      gsap.set("#lebend-lid", { svgOrigin: "46 48", rotation: -110 });
${pop("#lebend-cp", 0, 0.92, 0.2)}
${pop("#lebend-r", 0, 0.9, 0.25, 0, 20)}
${loopKF("#lebend-r", "{ y: [0, -26, 0] }", 0.2, f2(d - 0.3), 0.45)}
${F.map(([x, y], i) => `      tl.fromTo("#lebend-f${i}", { x: ${405 - x}, y: ${1210 - y}, scale: 0.35, rotation: ${i < 2 ? -20 : 20} }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.42, ease: "power2.out", immediateRender: true }, ${f2(0.02 + i * 0.06)});
${flyIdle(`lebend-f${i}`, 0, d, i)}
${flyCheer(`lebend-f${i}`, f2(0.4 + i * 0.05), f2(d - 0.5 - i * 0.05), 0.28 + i * 0.03)}
${loopKF(`#lebend-f${i}`, "{ y: [0, -24, 0] }", f2(0.5 + i * 0.06), f2(d - 0.6 - i * 0.06), 0.42 + i * 0.04)}`).join("\n")}
${CC.map((_, i) => `      tl.fromTo("#lebend-k${i}", { opacity: 0, scale: 0.3, rotation: 0 }, { opacity: 1, scale: 1, rotation: ${i % 2 ? 160 : -160}, duration: 0.5, ease: "power2.out", immediateRender: true }, ${f2(0.15 + i * 0.05)});
${loopKF(`#lebend-k${i}`, `{ y: [0, 18, 0], rotation: [${i % 2 ? 160 : -160}, ${i % 2 ? 200 : -200}, ${i % 2 ? 160 : -160}] }`, f2(0.65 + i * 0.05), f2(d - 0.75 - i * 0.05), 0.7)}`).join("\n")}`));
}

// ================= FRAGE: the rocket with a "?" in its window, a comment bubble with "?"; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-mo`, `#${hp}-rk`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`, `#${hp}-s3`];
  const own = ["#frage-bb", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Rakete mit Fragezeichen im Fenster, Kommentar-Blase mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-rk", "frage-stk", 190, 740, 190, 650, ROCKET(p, { win: WINQM }), "50% 50%")}
${box("frage-bb", "frage-stk", 560, 750, 300, 240, BUBBLE(), "20% 100%")}
${SPARKS(p, [[500, 1150], [880, 1080]], 50)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2, #${hp}-s3", { scale: 1, rotation: 0 });
      gsap.set("#frage-fl", { svgOrigin: "120 650" });
${pop("#frage-rk", 0, 0.85, 0.25, -4, 20)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.35);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.6, f2(LOOP - 0.8), 1.0)}
${loopKF("#frage-rk", "{ rotation: [0, -3, 0, 3, 0], y: [0, -10, 0, -10, 0] }", 0.3, f2(LOOP - 0.5), 1.1)}
${loopKF("#frage-fl", "{ scaleY: [1, 1.2, 0.9, 1.1, 1] }", 0, f2(LOOP - 0.1), 0.4)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // only the comment bubble and the sparkles fade with the text in the last 3 frames; the rocket stays full, the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set("#frage-rk", { opacity: 0 }, ${LOOP}); // the rocket stays fully visible up to the loop frame (hard cut to the hook picture)
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
