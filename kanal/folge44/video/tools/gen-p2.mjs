// ================= own drawings (Folge 44, a dog and the hook-and-loop fastener) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const BUBBLE = () => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <g transform="translate(116 26) scale(0.96)">${inner(QM())}</g>`);
const GLOWR = (r, col = YEL, id = "") => SV(2 * r, 2 * r, `<g${id ? ` id="${id}"` : ""}>` + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, a2 = a + 0.13; return `<path d="M${r} ${r} L${f1(r + r * Math.cos(a))} ${f1(r + r * Math.sin(a))} L${f1(r + r * Math.cos(a2))} ${f1(r + r * Math.sin(a2))} Z" fill="${col}" opacity=".5"/>`; }).join("") + "</g>");
const HALO = (r, col = YEL) => SV(2 * r, 2 * r, `<path d="${circ(r, r, r)}" fill="${col}" opacity=".22"/><path d="${circ(r, r, r * 0.72)}" fill="${col}" opacity=".3"/>`);
const sealPath = (cx, cy, r, k = 12) => { let d = ""; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, rr2 = r + r * 0.09 * Math.cos(k * a); d += `${i ? "L" : "M"}${f1(cx + rr2 * Math.cos(a))} ${f1(cy + rr2 * Math.sin(a))} `; } return d + "Z"; };
const starPath = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
const STAR = (col = YEL) => SV(100, 100, `<path d="${starPath(50, 52, 44)}" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const HEART = () => SV(100, 90, `<path d="M50 84 C10 56 4 30 16 16 C28 2 46 8 50 24 C54 8 72 2 84 16 C96 30 90 56 50 84 Z" fill="${PINK}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M24 24 Q30 16 38 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);
// shaggy outline: rounded fur tufts around an ellipse (n tufts, amp = tuft length, seed = irregularity)
const shag = (cx, cy, rx, ry, n, amp, seed, a0 = 0) => { const R = mulberry32(seed);
  const P = (a, k) => [f1(cx + rx * k * Math.cos(a)), f1(cy + ry * k * Math.sin(a))];
  const I = Array.from({ length: n }, (_, i) => P(a0 + (i / n) * 2 * Math.PI, 1 - amp * 0.35));
  const Tt = Array.from({ length: n }, (_, i) => P(a0 + ((i + 0.5 + (R() - 0.5) * 0.3) / n) * 2 * Math.PI, 1 + amp * (1.2 + R() * 0.9)));
  let d = `M${I[0][0]} ${I[0][1]}`; for (let i = 0; i < n; i++) { const q = I[(i + 1) % n]; d += ` Q${Tt[i][0]} ${Tt[i][1]} ${q[0]} ${q[1]}`; } return d + " Z"; };

// ---------- a burr (burdock head): round, brown-green, with many tiny hooks; viewBox 100 x 100. o.tuft: purple flower tuft on top ----------
const burrInner = (seed = 1, o = {}) => { const R = mulberry32(seed + 90); const n = 18;
  const hooks = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI + (R() - 0.5) * 0.18, c = Math.cos(a), s = Math.sin(a);
    const x0 = 50 + 24 * c, y0 = 50 + 24 * s, tx = 50 + 45 * c, ty = 50 + 45 * s; // tip, then the little hook curls sideways and back
    return `M${f1(x0)} ${f1(y0)} L${f1(tx)} ${f1(ty)} Q${f1(tx + 4 * c - 7 * s)} ${f1(ty + 4 * s + 7 * c)} ${f1(tx - 4 * c - 7 * s)} ${f1(ty - 4 * s + 7 * c)}`; }).join(" ");
  const marks = Array.from({ length: 7 }, (_, i) => { const a = i * 2.4 + R(), r = 8 + R() * 13, x = 50 + r * Math.cos(a), y = 50 + r * Math.sin(a);
    return `M${f1(x - 4)} ${f1(y + 2)} Q${f1(x)} ${f1(y - 5)} ${f1(x + 4)} ${f1(y + 2)}`; }).join(" ");
  return `<path d="${hooks}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="${hooks}" fill="none" stroke="${BURD}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${circ(50, 50, 30)}" fill="${BUR}" stroke="${K}" stroke-width="6"/><path d="${circ(56, 57, 19)}" fill="${BURD}" opacity=".45"/>
  <path d="${marks}" fill="none" stroke="${BURH}" stroke-width="3.5" stroke-linecap="round"/><path d="M32 38 Q38 26 52 24" fill="none" stroke="${BURL}" stroke-width="6" stroke-linecap="round" opacity=".9"/>
  ${o.tuft ? `<path d="M38 24 L36 6 L44 18 L48 2 L52 18 L58 4 L60 20 L66 8 L64 26 Q50 20 38 24 Z" fill="${BURP}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>` : ""}`; };
const BURR = (seed = 1, o = {}) => SV(100, 100, burrInner(seed, o));
// a burr placed in a drawing (centre x, y, radius r incl. hooks) as its own group for pop-ins
const burrAt = (id, x, y, r, seed, o = {}) => `<g id="${id}"><g transform="translate(${f1(x - r)} ${f1(y - r)}) scale(${f2(r / 50)})">${burrInner(seed, o)}</g></g>`;
const burrOrg = (id, x, y) => `      gsap.set("#${id}", { svgOrigin: "${f1(x)} ${f1(y)}" });\n`;

// ---------- the dog: shaggy, friendly, side view facing right; viewBox 400 x 320. Groups <p>-tl tail, <p>-l0..3 legs, <p>-hd head,
// <p>-er ear, <p>-tg tongue, <p>-b<i> burrs in its fur (only in the fur; the dog is never hurt) ----------
const DOGLEGS = [[128, 0], [276, 0], [150, 1], [300, 1]]; // [hip x, near]
const DOG = (p, o = {}) => { const leg = (x, near, i) => `<g id="${p}-l${i}"><path d="${rr(x - 17, 190, 34, 92, 16)}" fill="${near ? FUR : FURD}" stroke="${K}" stroke-width="6"/><path d="${ell(x + 6, 284, 24, 13)}" fill="${near ? FURL : FUR}" stroke="${K}" stroke-width="6"/></g>`;
  return SV(400, 320, `<g id="${p}-tl"><path d="M100 150 Q58 146 46 96 Q40 66 58 52 Q60 76 72 94 Q66 66 84 58 Q84 92 108 126 Z" fill="${FUR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${DOGLEGS.filter(([, n]) => !n).map(([x], i) => leg(x, 0, i)).join("")}
  <path d="${shag(196, 170, 122, 66, 24, 0.11, 7)}" fill="${FUR}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ell(206, 198, 86, 22)}" fill="${FURL}" opacity=".55"/><path d="M110 150 Q140 136 168 148 M180 132 Q206 120 232 134 M124 184 Q150 176 172 188" fill="none" stroke="${FURD}" stroke-width="6" stroke-linecap="round"/>
  ${DOGLEGS.filter(([, n]) => n).map(([x], i) => leg(x, 1, i + 2)).join("")}
  <path d="M262 132 Q280 168 262 200" fill="none" stroke="${RED}" stroke-width="16" stroke-linecap="round"/><path d="${circ(272, 196, 10)}" fill="${GOLDB}" stroke="${K}" stroke-width="4"/>
  <g id="${p}-hd"><path d="${shag(306, 112, 62, 56, 16, 0.14, 11)}" fill="${FUR}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${ell(352, 134, 42, 27)}" fill="${FURL}" stroke="${K}" stroke-width="6"/>
    <g id="${p}-tg"><path d="M356 150 Q354 182 368 184 Q382 182 380 150 Z" fill="${TONG}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M368 158 V174" stroke="#D04A70" stroke-width="3"/></g>
    <path d="M340 148 Q358 160 384 146" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <path d="${ell(388, 124, 14, 11)}" fill="${NOSE}" stroke="${K}" stroke-width="3"/><path d="${ell(384, 120, 4, 3)}" fill="#fff" opacity=".8"/>
    <path d="${ell(320, 100, 14, 15)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="${circ(325, 102, 8)}" fill="${K}"/><path d="${circ(328, 98, 3)}" fill="#fff"/>
    <path d="M300 80 Q318 66 340 78" fill="none" stroke="${FURD}" stroke-width="9" stroke-linecap="round"/>
    <g id="${p}-er"><path d="M284 68 Q250 62 246 100 Q242 142 264 158 Q284 150 288 118 Q292 90 284 68 Z" fill="${EAR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M270 92 Q262 118 268 140" fill="none" stroke="${EARD}" stroke-width="5" stroke-linecap="round"/></g>
  </g>
  ${(o.burrs || []).map(([x, y, r], i) => burrAt(`${p}-b${i}`, x, y, r, 20 + i)).join("")}`);
};
const dogSet = (p, burrs = []) => `      gsap.set("#${p}-tl", { svgOrigin: "100 148" }); gsap.set("#${p}-hd", { svgOrigin: "290 160" }); gsap.set("#${p}-er", { svgOrigin: "282 72" }); gsap.set("#${p}-tg", { svgOrigin: "368 150" });
${DOGLEGS.map(([x], i) => `      gsap.set("#${p}-l${i}", { svgOrigin: "${x} 196" });`).join("\n")}
${burrs.map(([x, y], i) => burrOrg(`${p}-b${i}`, x, y)).join("")}`;
// tail wag, tongue wiggle, ear flop (idle, whole periods)
const dogIdle = (p, t0, d, per = 0.5) => `${loopKF(`#${p}-tl`, "{ rotation: [0, -16, 0, 10, 0] }", t0, d, per)}
${loopKF(`#${p}-tg`, "{ scaleY: [1, 1.12, 1] }", t0, d, per)}
${loopKF(`#${p}-er`, "{ rotation: [0, 6, 0] }", t0, d, per * 2)}`;
const dogTrot = (p, t0, d, per = 0.4) => DOGLEGS.map((_, i) => loopKF(`#${p}-l${i}`, `{ rotation: [0, ${i % 3 ? 14 : -14}, 0, ${i % 3 ? -14 : 14}, 0] }`, t0, d, per)).join("\n") + "\n" +
  loopKF(`#${p}-hd`, "{ y: [0, -5, 0] }", t0, d, per / 2);

// ---------- burdock bush: broad wavy leaves, stems with burrs (groups <p>-b<i>); viewBox 300 x 340 ----------
const BUSHB = [[92, 112, 30], [150, 62, 32], [214, 104, 30], [58, 186, 26], [246, 180, 26]];
const bleaf = (x, y, ang, len, col = LEAF) => `<path d="M0 0 C${f1(len * 0.2)} ${f1(-len * 0.55)} ${f1(len * 0.85)} ${f1(-len * 0.5)} ${len} 0 C${f1(len * 0.85)} ${f1(len * 0.5)} ${f1(len * 0.2)} ${f1(len * 0.55)} 0 0 Z" transform="translate(${x} ${y}) rotate(${ang})" fill="${col}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M6 0 H${len - 14}" transform="translate(${x} ${y}) rotate(${ang})" stroke="${LEAFD}" stroke-width="4"/>`;
const BUSH = (p, seed = 1) => SV(300, 340, `${outl(BUSHB.map(([x, y]) => `M150 330 Q${f1((150 + x) / 2)} ${f1((330 + y) / 2 + 30)} ${x} ${y + 10}`).join(" "), LEAFD, 8, 8)}
  ${bleaf(150, 318, -160, 150, LEAFD)}${bleaf(150, 318, -20, 150, LEAFD)}${bleaf(150, 322, -128, 130)}${bleaf(150, 322, -52, 130)}${bleaf(150, 326, -90, 110, LEAFL)}
  ${BUSHB.map(([x, y, r], i) => burrAt(`${p}-b${i}`, x, y, r, seed * 7 + i, { tuft: i % 2 === 0 })).join("")}`);
const bushSet = (p) => BUSHB.map(([x, y], i) => burrOrg(`${p}-b${i}`, x, y)).join("");
const bushIdle = (p, t0, d) => BUSHB.map((_, i) => loopKF(`#${p}-b${i}`, `{ rotation: [0, ${i % 2 ? 8 : -8}, 0] }`, t0, d, 0.6 + i * 0.1)).join("\n");

// ---------- fir tree; viewBox 160 x 360 ----------
const FIRT = () => SV(160, 360, `<path d="${rr(68, 290, 24, 66, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/>
  ${[[300, 76], [214, 62], [130, 48]].map(([y, w]) => `<path d="M80 ${y - 120} L${80 + w} ${y} Q80 ${y + 14} ${80 - w} ${y} Z" fill="${FIR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M80 ${y - 110} L${f1(80 - w * 0.6)} ${y - 18}" stroke="${FIRL}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`).join("")}`);

// ---------- the inventor: ONLY a silhouette (hat with a little feather, coat, rucksack, hiking stick); viewBox 260 x 620, facing right.
// o.arm: "stick" (hand on the stick), "raise" (holds a burr up in front of him), "work" (hand forward-down on the bench). Groups <p>-lg0/1 legs, <p>-ar arm ----------
const MAN = (p, o = {}) => { const arm = o.arm || "stick";
  const ad = { stick: ["M150 172 Q186 244 196 330", [196, 332]], raise: ["M150 174 Q200 236 224 206", [226, 204]], work: ["M150 174 Q190 252 236 300", [238, 302]] }[arm];
  return SV(260, 620, `${arm === "stick" ? outl("M198 300 L230 612", WOOD, 9, 8) : ""}
  <g id="${p}-lg1"><path d="${rr(104, 380, 36, 206, 14)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${ell(140, 592, 32, 14)}" fill="${SILD}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-lg0"><path d="${rr(130, 380, 38, 206, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${ell(168, 592, 33, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-up"><path d="${rr(46, 178, 50, 128, 16)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="M70 196 V286" stroke="${SILL}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <path d="M84 152 Q124 136 168 152 Q188 164 188 204 L198 418 Q132 434 66 418 L76 204 Q76 164 84 152 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M96 160 Q90 230 102 300" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(116, 124, 26, 34, 8)}" fill="${SIL}" stroke="${K}" stroke-width="5"/><path d="${circ(130, 104, 34)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M94 86 Q92 40 130 38 Q168 40 166 86 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M118 44 Q130 56 142 44" fill="none" stroke="${SILD}" stroke-width="5"/>
  <path d="M95 72 H165 V84 H95 Z" fill="${SILL}"/><path d="M156 74 Q170 52 186 36 Q178 60 162 78 Z" fill="${SILL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${ell(130, 88, 68, 12)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-ar">${outl(ad[0], SIL, 30, 12)}<path d="${circ(ad[1][0], ad[1][1], 17)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  ${arm === "raise" && o.burr ? burrAt(`${p}-hb`, 242, 182, 30, 5) : ""}</g></g>`);
};
const manWalk = (p, t0, d, per = 0.5) => `      gsap.set("#${p}-lg0", { svgOrigin: "149 392" }); gsap.set("#${p}-lg1", { svgOrigin: "122 392" });
${loopKF(`#${p}-lg0`, "{ rotation: [0, -12, 0, 12, 0] }", t0, d, per)}
${loopKF(`#${p}-lg1`, "{ rotation: [0, 12, 0, -12, 0] }", t0, d, per)}`;

// ---------- trouser legs close-up (the inventor's, as dark fabric) with boots; the top fades out; burrs <p>-b<i>; viewBox 360 x 600 ----------
const HOSEB = [[110, 250, 30], [158, 330, 26], [96, 392, 28], [252, 300, 26], [150, 196, 24], [268, 410, 24], [196, 240, 22]];
const HOSE = (p) => SV(360, 600, `<defs><linearGradient id="${p}-fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".1" stop-color="#fff" stop-opacity="1"/></linearGradient>
  <mask id="${p}-mk" maskUnits="userSpaceOnUse" x="-20" y="-20" width="400" height="640"><rect x="-20" y="-20" width="400" height="640" fill="url(#${p}-fd)"/></mask></defs>
  <g mask="url(#${p}-mk)"><path d="M200 0 H318 L314 470 H206 Z" fill="${TROUD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M40 0 H196 L200 470 Q130 480 56 470 Z" fill="${TROU}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M120 40 Q112 240 128 440 M260 40 Q252 250 262 440" fill="none" stroke="#56628A" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <path d="M14 0 H346 L354 156 Q318 176 282 158 Q250 180 214 160 Q180 182 146 160 Q110 180 76 158 Q40 176 6 156 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M110 30 Q104 100 112 162 M246 30 Q252 100 246 164 M180 20 V170" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>
  <path d="M54 452 Q128 470 202 452 V476 Q128 492 54 476 Z" fill="${TROUD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M204 452 H316 V476 H204 Z" fill="${TROUD}" stroke="${K}" stroke-width="6"/>
  <path d="M208 474 H312 L320 560 Q340 566 340 586 H206 Z" fill="${BOOTD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M58 476 H200 L204 548 Q300 552 312 582 Q312 596 296 596 H52 Q40 596 44 560 Z" fill="${BOOT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M44 578 H310" stroke="${BOOTD}" stroke-width="10"/><path d="M96 494 L150 510 M96 514 L150 528 M150 494 L96 510" stroke="${PAPER}" stroke-width="5" stroke-linecap="round"/>
  ${HOSEB.map(([x, y, r], i) => burrAt(`${p}-b${i}`, x, y, r, 40 + i)).join("")}`);

// ---------- the microscope (old brass and black iron), a burr on the stage (<p>-sb); viewBox 320 x 460 ----------
const MICRO = (p) => SV(320, 460, `<path d="M40 446 Q40 396 100 392 H232 Q292 396 292 446 Z" fill="${IRON}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(204, 300, 36, 96, 8)}" fill="${IROND}" stroke="${K}" stroke-width="6"/>
  ${outl("M228 312 Q292 250 266 150 Q252 100 210 84", IRON, 30, 12)}
  <path d="${ell(150, 356, 28, 10)}" fill="${GREY}" stroke="${K}" stroke-width="5"/><path d="M150 346 V316" stroke="${K}" stroke-width="6"/>
  <path d="${rr(64, 292, 210, 24, 6)}" fill="${IROND}" stroke="${K}" stroke-width="6"/><path d="M90 296 H250" stroke="${IRONL}" stroke-width="4"/>
  <g transform="rotate(-16 166 160)"><path d="${rr(136, 228, 34, 44, 6)}" fill="${IRONL}" stroke="${K}" stroke-width="6"/><path d="${rr(126, 64, 54, 170, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="7"/>
    <path d="M140 80 V214" stroke="${BRASSL}" stroke-width="7" stroke-linecap="round"/><path d="${rr(118, 30, 70, 42, 8)}" fill="${IRON}" stroke="${K}" stroke-width="6"/><path d="${rr(130, 16, 46, 20, 5)}" fill="${IROND}" stroke="${K}" stroke-width="5"/></g>
  <path d="${circ(250, 196, 22)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="${circ(250, 196, 9)}" fill="${BRASSD}"/>
  ${burrAt(`${p}-sb`, 186, 270, 20, 3)}`);

// ---------- the zoom circle: a magnified view through the microscope; viewBox 460 x 460. mode "burr": a whole burr, big;
// "hooks": the burr's surface with big hooks (<p>-h<i> grow from their base); "loops": hooks and fabric loops above (<p>-lp moves down onto them) ----------
const ZH = [62, 132, 202, 272, 342];
const zhook = (p, x, i, base = 340, top = 190) => `<g id="${p}-h${i}"><g transform="rotate(${[-7, 3, -4, 6, -2][i]} ${x} ${base})">${outl(`M${x} ${base + 20} V${top + 16} Q${x} ${top - 18} ${x + 22} ${top - 18} Q${x + 42} ${top - 18} ${x + 40} ${top + 8} L${x + 38} ${top + 20}`, BURL, 12, 10)}<path d="M${x + 30} ${top + 14} L${x + 38} ${top + 32} L${x + 48} ${top + 14} Z" fill="${BURL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g></g>`;
const ZOOM = (p, mode) => SV(460, 460, `<defs><clipPath id="${p}-cp"><path d="${circ(230, 230, 200)}"/></clipPath></defs>
  <path d="${circ(230, 230, 200)}" fill="#FFF6E0"/>
  <g clip-path="url(#${p}-cp)"><path d="${circ(230, 230, 200)}" fill="#FFF6E0"/>${mode === "burr" ? `<g id="${p}-c">${burrAt(`${p}-bb`, 236, 236, 190, 9)}</g>` :
    `${mode === "loops" ? `<g id="${p}-lp"><path d="M-10 -10 H470 V96 Q230 118 -10 96 Z" fill="${LOOPC}" stroke="${K}" stroke-width="7"/>${[60, 128, 196, 264, 332, 400].map((x) => outl(`M${x} 100 C${x - 40} 210 ${x + 70} 250 ${x + 34} 102`, LOOPD, 10, 8)).join("")}
      <path d="M20 40 Q60 30 100 44 M180 30 Q230 20 280 36 M330 46 Q380 34 440 48" fill="none" stroke="${LOOPD}" stroke-width="6" stroke-linecap="round"/></g>` : ""}
    <path d="M-10 330 Q230 300 470 330 V470 H-10 Z" fill="${BUR}" stroke="${K}" stroke-width="7"/><path d="M-10 380 Q230 356 470 380 V470 H-10 Z" fill="${BURD}" opacity=".5"/>
    <path d="M40 370 q10 -10 20 0 M150 360 q10 -10 20 0 M270 362 q10 -10 20 0 M380 372 q10 -10 20 0 M100 410 q10 -10 20 0 M330 412 q10 -10 20 0" fill="none" stroke="${BURH}" stroke-width="5" stroke-linecap="round"/>
    ${ZH.map((x, i) => zhook(p, x, i, 332 - (i % 2) * 6, mode === "loops" ? 186 : 176 + (i % 2) * 18)).join("")}`}</g>
  <path d="${circ(230, 230, 200)}" fill="none" stroke="${K}" stroke-width="40"/><path d="${circ(230, 230, 200)}" fill="none" stroke="${IRON}" stroke-width="26"/>
  <path d="M100 120 Q140 70 210 58" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".55"/>`);
const zoomHookOrg = (p) => ZH.map((x, i) => `      gsap.set("#${p}-h${i}", { svgOrigin: "${x} 340" });`).join("\n");

// ---------- a light bulb (new drawing): round glass with a coiled filament, ribbed base; viewBox 160 x 230 ----------
const BULB2 = (p) => SV(160, 230, `<path d="M80 6 C30 6 6 46 14 86 C20 116 44 128 50 158 H110 C116 128 140 116 146 86 C154 46 130 6 80 6 Z" fill="#FFF7B8" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <g id="${p}-gl"><path d="M80 18 C42 18 22 50 28 82 C32 102 48 114 54 140 H106 C112 114 128 102 132 82 C138 50 118 18 80 18 Z" fill="${YEL}" opacity=".8"/></g>
  <path d="M60 140 V108 L68 96 L76 108 L84 96 L92 108 L100 96 V140" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M42 54 Q48 32 70 26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(50, 156, 60, 46, 8)}" fill="${GREY}" stroke="${K}" stroke-width="6"/><path d="M52 172 H108 M52 186 H108" stroke="${GREYD}" stroke-width="5"/>
  <path d="M66 202 H94 L86 222 H74 Z" fill="${K}"/>`);

// ---------- fabric lengths hanging from a rail (groups <p>-f<i> sway); viewBox 520 x 420 ----------
const FABC = [["#E0524A", "#B03A34"], [TEAL, "#2A8A84"], [GOLDB, GOLDD], ["#9A7AE0", "#7058B8"]];
const FABRICS = (p) => SV(520, 420, `${FABC.map(([c, cd], i) => { const x = 28 + i * 120, w = 104, L = 300 + (i % 2) * 70;
    return `<g id="${p}-f${i}"><path d="M${x} 30 H${x + w} V${L} Q${x + w * 0.75} ${L + 18} ${x + w / 2} ${L} Q${x + w * 0.25} ${L - 18} ${x} ${L} Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${x + 30} 40 Q${x + 24} ${L / 2} ${x + 32} ${L - 20} M${x + 70} 40 Q${x + 78} ${L / 2} ${x + 68} ${L - 16}" fill="none" stroke="${cd}" stroke-width="6" stroke-linecap="round"/></g>`; }).join("")}
  <path d="${rr(6, 12, 508, 26, 13)}" fill="${WOOD}" stroke="${K}" stroke-width="6"/><path d="M20 20 H500" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/>`);
const fabSet = (p) => FABC.map((_, i) => `      gsap.set("#${p}-f${i}", { svgOrigin: "${80 + i * 120} 30" });`).join("\n");

// ---------- the workbench: fabric, scissors, thread spool, a little burr prototype; viewBox 620 x 280 ----------
const BENCH = () => SV(620, 280, `<path d="${rr(40, 70, 30, 200, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(550, 70, 30, 200, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(60, 150, 500, 22, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(10, 46, 600, 40, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M30 58 H590" stroke="#E0A868" stroke-width="5" stroke-linecap="round"/>
  <path d="M70 46 Q110 20 170 30 Q230 40 260 46 Z" fill="${TEAL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(300, 4, 56, 42, 6)}" fill="#E0524A" stroke="${K}" stroke-width="5"/><path d="${rr(292, 0, 72, 10, 4)}" fill="${WOODL}" stroke="${K}" stroke-width="4"/><path d="${rr(292, 40, 72, 10, 4)}" fill="${WOODL}" stroke="${K}" stroke-width="4"/>
  <path d="M400 40 L470 22 M400 40 L470 44" stroke="${GREYD}" stroke-width="8" stroke-linecap="round"/><path d="${circ(390, 30, 12)} ${circ(392, 48, 12)}" fill="none" stroke="#E0524A" stroke-width="6"/>
  ${burrAt("", 530, 28, 22, 61).replace('<g id="">', "<g>")}`);

// ---------- a tear-off wall calendar (blank sheets, no numbers): pad and one loose sheet; viewBox 220 x 280 / 200 x 220 ----------
const CALPAD = () => SV(220, 280, `<path d="${rr(10, 40, 200, 232, 12)}" fill="${PAPERD}" stroke="${K}" stroke-width="6"/><path d="${rr(10, 30, 200, 232, 12)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/>
  <path d="M10 92 V42 Q10 30 22 30 H198 Q210 30 210 42 V92 Z" fill="${RED}" stroke="${K}" stroke-width="6"/>
  ${[60, 160].map((x) => `<path d="${rr(x - 7, 12, 14, 34, 7)}" fill="${IRON}" stroke="${K}" stroke-width="4"/>`).join("")}
  ${[130, 170, 210].map((y) => `<path d="M40 ${y} H180" stroke="${PAPERD}" stroke-width="10" stroke-linecap="round"/>`).join("")}`);
const CALSHEET = () => SV(200, 220, `<path d="${rr(6, 6, 188, 208, 12)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/><path d="M6 60 V18 Q6 6 18 6 H182 Q194 6 194 18 V60 Z" fill="${RED}" stroke="${K}" stroke-width="6"/>
  ${[100, 140, 180].map((y) => `<path d="M34 ${y} H166" stroke="${PAPERD}" stroke-width="10" stroke-linecap="round"/>`).join("")}`);

// ---------- nylon tape roll (front view, <p>-rl turns) and the two tapes: hook tape (green, tiny hooks) and loop tape (fluffy loops) ----------
const NROLL = (p) => SV(320, 320, `<g id="${p}-rl"><path d="${circ(160, 160, 146)}" fill="${LOOPC}" stroke="${K}" stroke-width="8"/>
  ${[126, 106, 86].map((r) => `<path d="${circ(160, 160, r)}" fill="none" stroke="${LOOPD}" stroke-width="5"/>`).join("")}
  <path d="${circ(160, 160, 62)}" fill="#C8A06A" stroke="${K}" stroke-width="7"/><path d="${circ(160, 160, 38)}" fill="#3A2A1A" stroke="${K}" stroke-width="5"/>
  <path d="M60 90 Q90 40 150 28" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/></g>`);
const TAPE = (kind, w) => SV(w, 80, `<path d="${rr(4, 10, w - 8, 60, 12)}" fill="${kind === "hook" ? HOOKC : LOOPC}" stroke="${K}" stroke-width="6"/>
  ${kind === "hook" ? Array.from({ length: Math.floor((w - 40) / 30) }, (_, i) => { const x = 24 + i * 30, y = i % 2 ? 54 : 46;
    return `<path d="M${x} ${y + 8} V${y - 18} Q${x} ${y - 26} ${x + 7} ${y - 26} Q${x + 14} ${y - 26} ${x + 13} ${y - 18}" fill="none" stroke="${HOOKD}" stroke-width="5" stroke-linecap="round"/>`; }).join("")
    : Array.from({ length: Math.floor((w - 40) / 24) }, (_, i) => `<path d="${ell(26 + i * 24, i % 2 ? 48 : 32, 9, 11)}" fill="none" stroke="${LOOPD}" stroke-width="5"/>`).join("")}`);

// ---------- the patent certificate (parchment, border, a small hook-and-loop sketch, lines of writing, no real text) and the star seal ----------
const CERT = () => SV(520, 640, `<path d="M28 20 Q140 8 260 18 Q380 8 492 20 Q506 320 494 620 Q380 632 260 622 Q140 632 26 620 Q14 320 28 20 Z" fill="${PARCH}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(48, 40, 424, 560, 14)}" fill="none" stroke="${PARCHD}" stroke-width="8"/><path d="${rr(62, 54, 396, 532, 10)}" fill="none" stroke="${PARCHD}" stroke-width="4"/>
  <path d="${circ(260, 300, 92)}" fill="${PARCHL}" stroke="${BRASSD}" stroke-width="5"/>
  ${[204, 244, 284].map((x) => `<path d="M${x} 352 V300 Q${x} 280 ${x + 14} 280 Q${x + 28} 280 ${x + 27} 296" fill="none" stroke="${BRASSD}" stroke-width="6" stroke-linecap="round"/>`).join("")}
  ${[214, 254, 294].map((x) => `<path d="M${x} 236 C${x - 22} 290 ${x + 36} 300 ${x + 18} 236" fill="none" stroke="${BRASSD}" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M190 236 H330 M190 354 H330" stroke="${BRASSD}" stroke-width="6" stroke-linecap="round"/>
  ${[[110, 430, 300], [110, 466, 260], [110, 502, 290]].map(([x, y, w]) => `<path d="M${x} ${y} H${x + w}" stroke="${PARCHD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  <path d="M100 560 Q130 530 150 556 Q170 580 196 548 Q210 534 230 552" fill="none" stroke="#5A4A7A" stroke-width="5" stroke-linecap="round"/>`);
const STARSEAL = () => SV(200, 250, `<path d="M70 150 L46 244 L70 228 L84 248 L96 160 Z M130 150 L154 244 L130 228 L116 248 L104 160 Z" fill="${WAXD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${sealPath(100, 100, 84, 14)}" fill="${WAX}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(100, 100, 62)}" fill="none" stroke="${WAXL}" stroke-width="6"/>
  <path d="${starPath(100, 102, 48)}" fill="${GOLDB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M84 84 L94 74" stroke="${GOLDL}" stroke-width="6" stroke-linecap="round"/>`);

// ---------- a shoe with a hook-and-loop strap (two straps with D-rings; no brand, no logo, no stripes); viewBox 380 x 230, facing right ----------
const SHOEV = () => SV(380, 230, `<path d="M40 168 Q28 112 66 92 Q104 72 150 76 L206 96 Q258 116 306 128 Q360 140 360 176 Z" fill="${SHOE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 98 Q100 54 150 64 L160 88 Q110 80 76 112 Z" fill="${SHOED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M290 126 Q340 138 352 170" fill="none" stroke="${SHOED}" stroke-width="10" stroke-linecap="round"/>
  ${[[150, 92, 16], [212, 108, 12]].map(([x, y, a]) => `<g transform="rotate(${a} ${x + 60} ${y + 15})"><path d="${rr(x, y, 128, 32, 14)}" fill="${TAPEB}" stroke="${K}" stroke-width="6"/><path d="M${x + 14} ${y + 16} H${x + 100}" stroke="${TAPEBD}" stroke-width="5" stroke-dasharray="6 8" stroke-linecap="round"/>
    <path d="${rr(x + 112, y - 2, 24, 36, 8)}" fill="none" stroke="${GREYD}" stroke-width="6"/></g>`).join("")}
  <path d="M22 168 Q18 212 62 214 H330 Q370 214 370 184 Q370 168 352 168 H26 Z" fill="${SOLE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M40 196 H350" stroke="${SOLED}" stroke-width="6" stroke-linecap="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the shaggy dog full of burrs, a shoe with a hook-and-loop strap beside it, "?" =================
const HOOKBURRS = [[146, 146, 28], [214, 126, 27], [118, 200, 25], [198, 196, 26], [254, 176, 25], [292, 62, 24], [80, 84, 22]];
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-gl`, "", 130, 910, 500, 500, HALO(250, "#BFD4FF"))}
${box(`${p}-dg`, cls, 96, 900, 600, 480, DOG(`${p}-dg`, { burrs: HOOKBURRS }), "50% 100%")}
${box(`${p}-sh`, cls, 640, 1180, 336, 203, SHOEV(), "50% 100%")}
${box(`${p}-q0`, cls, 700, 950, 80, 112, QM(), "50% 100%")}${box(`${p}-q1`, cls, 850, 1010, 64, 90, QM(RED), "50% 100%")}
${SPARKS(p, [[690, 1130], [950, 1140], [130, 900]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["gl", "dg", "sh", "q0", "q1", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
${dogSet(`${p}-dg`, HOOKBURRS)}`;
// the dog wags, its tongue wiggles, the burrs wobble, the shoe bobs, the "?" wobble; all loops end in the frame-0 state
const hookAnim = (p, d) => `${dogIdle(`${p}-dg`, 0, d, 0.45)}
${HOOKBURRS.map((_, i) => loopKF(`#${p}-dg-b${i}`, `{ rotation: [0, ${i % 2 ? 10 : -10}, 0] }`, 0, d, 0.9)).join("\n")}
${loopKF(`#${p}-dg`, "{ scaleY: [1, 1.02, 1] }", 0, d, 0.9)}
${loopKF(`#${p}-sh`, "{ y: [0, -10, 0], rotation: [0, -2, 0] }", 0, d, 0.9)}
${loopKF(`#${p}-q0, #${p}-q1`, "{ rotation: [0, 8, 0, -8, 0] }", 0, d, 0.9)}
${loopKF(`#${p}-gl`, "{ scale: [1, 1.05, 1] }", 0, d, 0.9)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: struppiger Hund voller Kletten, Schuh mit Klettverschluss, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= MESTRAL: the inventor as a silhouette (hat, stick, rucksack) between fir trees, mountains behind, name plate (c02) =================
{
  const p = "mestral";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette mit Hut und Wanderstock zwischen Tannen", s, d, "",
    `${box("mestral-t0", "mestral-stk", 120, 1010, 160, 360, FIRT(), "50% 100%")}${box("mestral-t1", "mestral-stk", 770, 980, 176, 396, FIRT(), "50% 100%")}
${box("mestral-mn", "mestral-stk", 400, 770, 250, 596, MAN("mestral-mn"), "50% 100%")}
${SPARKS(p, [[300, 900], [700, 880]], 44)}`,
    `${pop("#mestral-t0", 0, 0.85, 0.24, 0, 24)}${pop("#mestral-t1", 0.03, 0.85, 0.24, 0, 24)}${pop("#mestral-mn", 0.02, 0.8, 0.26, 0, 30)}
${loopKF("#mestral-t0, #mestral-t1", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#mestral-mn", "{ rotation: [0, 1.5, 0], y: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.7)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
      // the name plate stays until the cut (it leaves with the picture)`));
}

// ================= WANDERN: on the hiking trail - the silhouette walks, the dog trots ahead (c03) =================
{
  const p = "wandern";
  const [s, d] = S(p);
  scenes.push(scene(p, "Wanderweg: Silhouette wandert, Hund trabt froehlich voraus", s, d, "",
    `${box("wandern-t0", "wandern-stk", 800, 950, 150, 338, FIRT(), "50% 100%")}
${box("wandern-mn", "wandern-stk", 150, 820, 226, 539, MAN("wandern-mn"), "50% 100%")}
${box("wandern-dg", "wandern-stk", 420, 1090, 380, 304, DOG("wandern-dg"), "50% 100%")}
${SPARKS(p, [[480, 1000], [760, 1000]], 40)}`,
    `${dogSet("wandern-dg")}
${pop("#wandern-mn", 0, 0.85, 0.24, 0, 24)}${pop("#wandern-dg", 0.03, 0.8, 0.24, 0, 24)}${pop("#wandern-t0", 0.05, 0.85, 0.22, 0, 20)}
${manWalk("wandern-mn", 0, f2(d - 0.1), 0.5)}
${dogTrot("wandern-dg", 0, f2(d - 0.1), 0.36)}
${dogIdle("wandern-dg", 0.1, f2(d - 0.2), 0.36)}
      tl.to("#wandern-mn", { x: 36, duration: ${f2(d - 0.1)}, ease: "none" }, 0); tl.to("#wandern-dg", { x: 44, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${loopKF("#wandern-mn", "{ y: [0, -6, 0] }", 0, f2(d - 0.1), 0.25)}
${loopKF("#wandern-t0", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= KLETTEN: burdock bushes, the dog in the middle gets covered with burrs (one by one), it shakes happily (c04) =================
const KLB = [[146, 146, 27], [214, 126, 26], [118, 200, 24], [198, 196, 25], [254, 176, 24], [292, 62, 23], [80, 84, 21], [346, 84, 20]];
{
  const p = "kletten";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hund im Klettenbusch, das Fell wird voller Kletten", s, d, "",
    `${box("kletten-u0", "kletten-stk", 96, 1100, 240, 272, BUSH("kletten-u0", 1), "50% 100%")}${box("kletten-u1", "kletten-stk", 690, 1080, 190, 215, BUSH("kletten-u1", 2), "50% 100%")}
${box("kletten-dg", "kletten-stk", 210, 880, 560, 448, DOG("kletten-dg", { burrs: KLB }), "50% 100%")}
${SPARKS(p, [[150, 960], [880, 960]], 42)}`,
    `${dogSet("kletten-dg", KLB)}${bushSet("kletten-u0")}${bushSet("kletten-u1")}
${pop("#kletten-u0", 0, 0.85, 0.22, 0, 20)}${pop("#kletten-u1", 0.03, 0.85, 0.22, 0, 20)}${pop("#kletten-dg", 0.02, 0.85, 0.24, 0, 24)}
${KLB.map((_, i) => `      tl.fromTo("#kletten-dg-b${i}", { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.18, ease: "back.out(2.4)", immediateRender: true }, ${f2(0.12 + i * 0.12)});`).join("\n")}
${dogIdle("kletten-dg", 0.1, f2(d - 0.2), 0.4)}
      tl.to("#kletten-dg", { keyframes: { rotation: [0, -3, 3, -2, 2, 0] }, duration: 0.6, ease: "none" }, 1.3);
${bushIdle("kletten-u0", 0.25, f2(d - 0.35))}
${bushIdle("kletten-u1", 0.25, f2(d - 0.35))}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= HOSE: his trouser legs (dark fabric, boots) - burrs stick to them too (c05) =================
{
  const p = "hose";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hosenbeine der Silhouette mit Kletten, Klettenbusch daneben", s, d, "",
    `${box("hose-u0", "hose-stk", 96, 1130, 210, 238, BUSH("hose-u0", 3), "50% 100%")}
${box("hose-le", "hose-stk", 250, 780, 360, 600, HOSE("hose-le"), "50% 100%")}
${SPARKS(p, [[160, 1100], [700, 960]], 42)}`,
    `${HOSEB.map(([x, y], i) => burrOrg(`hose-le-b${i}`, x, y)).join("")}${bushSet("hose-u0")}
${pop("#hose-le", 0, 0.9, 0.22, 0, 20)}${pop("#hose-u0", 0.03, 0.85, 0.22, 0, 20)}
${HOSEB.map((_, i) => `      tl.fromTo("#hose-le-b${i}", { scale: 0, rotation: 90 }, { scale: 1, rotation: 0, duration: 0.18, ease: "back.out(2.4)", immediateRender: true }, ${f2(0.1 + i * 0.1)});`).join("\n")}
${HOSEB.map((_, i) => loopKF(`#hose-le-b${i}`, `{ rotation: [0, ${i % 2 ? 8 : -8}, 0] }`, f2(0.3 + i * 0.1), f2(d - 0.4 - i * 0.1), 0.5)).join("\n")}
${loopKF("#hose-le", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0.25, f2(d - 0.35), 0.8)}
${bushIdle("hose-u0", 0.25, f2(d - 0.35))}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= WARUM: the silhouette holds a burr up and wonders, a big "?" (c06) =================
{
  const p = "warum";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette haelt eine Klette hoch, grosses Fragezeichen", s, d, "",
    `${box("warum-t0", "warum-stk", 780, 1000, 160, 360, FIRT(), "50% 100%")}
${box("warum-mn", "warum-stk", 230, 780, 250, 596, MAN("warum-mn", { arm: "raise", burr: true }), "50% 100%")}
${box("warum-q", "warum-stk", 560, 730, 110, 154, QM(), "50% 100%")}${box("warum-q1", "warum-stk", 680, 820, 70, 98, QM(RED), "50% 100%")}
${SPARKS(p, [[150, 900], [640, 1000]], 42)}`,
    `      gsap.set("#warum-mn-ar", { svgOrigin: "150 174" });${burrOrg("warum-mn-hb", 242, 182)}
${pop("#warum-mn", 0, 0.85, 0.24, 0, 24)}${pop("#warum-t0", 0.03, 0.85, 0.22, 0, 20)}
      tl.fromTo("#warum-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, 0.3);
      tl.fromTo("#warum-q1", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, 0.5);
${loopKF("#warum-q, #warum-q1", "{ rotation: [0, 10, 0, -10, 0] }", 0.55, f2(d - 0.65), 0.8)}
${loopKF("#warum-mn-ar", "{ rotation: [0, -4, 0, 3, 0] }", 0.25, f2(d - 0.35), 0.8)}
${loopKF("#warum-mn-hb", "{ rotation: [0, 20, 0, -20, 0] }", 0.25, f2(d - 0.35), 0.8)}
${loopKF("#warum-mn", "{ rotation: [0, -1.5, 0] }", 0.25, f2(d - 0.35), 0.8)}
${loopKF("#warum-t0", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= MIKRO: the silhouette at the microscope, the zoom circle opens on the burr (c07) =================
{
  const p = "mikro";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette am Mikroskop, Zoom-Kreis oeffnet sich auf die Klette", s, d, "",
    `${box("mikro-cn", "", 280, 760, 700, 600, SV(700, 600, `<path d="M171 399 L440 14 L566 346 Z" fill="#fff" opacity=".22"/>`))}
${box("mikro-mn", "mikro-stk", 150, 870, 200, 477, MAN("mikro-mn", { arm: "work" }), "50% 100%")}
${box("mikro-mi", "mikro-stk", 300, 940, 260, 374, MICRO("mikro-mi"), "50% 100%")}
${box("mikro-zo", "mikro-stk", 570, 740, 400, 400, ZOOM("mikro-zo", "burr"), "50% 50%")}
${SPARKS(p, [[600, 1220], [930, 1240]], 40)}`,
    `${burrOrg("mikro-mi-sb", 186, 270)}      gsap.set("#mikro-zo-c", { svgOrigin: "236 236" });
${pop("#mikro-mn", 0, 0.85, 0.24, 0, 24)}${pop("#mikro-mi", 0.02, 0.85, 0.24, 0, 24)}
      tl.fromTo("#mikro-zo", { scale: 0.35, opacity: 1 }, { scale: 1, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.1);
      tl.fromTo("#mikro-cn", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.1);
      tl.to("#mikro-zo-c", { rotation: 30, scale: 1.12, duration: ${f2(d - 0.5)}, ease: "none" }, 0.4);
${loopKF("#mikro-mi-sb", "{ scale: [1, 1.15, 1] }", 0.3, f2(d - 0.4), 0.5)}
      gsap.set("#mikro-mn-up", { svgOrigin: "130 410" });
      tl.fromTo("#mikro-mn-up", { rotation: 8 }, { rotation: 22, duration: 0.45, ease: "power2.inOut", immediateRender: true }, 0.1);
${loopKF("#mikro-mn-up", "{ rotation: [22, 24, 22] }", 0.6, f2(d - 0.7), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= HAKEN: the zoom circle, big: at "HAKEN!" the hooks grow out of the burr's surface (c08) =================
{
  const p = "haken";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zoom-Kreis: winzige Haken wachsen aus der Klette", s, d, "",
    `${box("haken-gl", "", 240, 710, 600, 600, GLOWR(300, "#fff", "haken-gr"))}
${box("haken-zo", "haken-stk", 240, 710, 600, 600, ZOOM("haken-zo", "hooks"), "50% 50%")}
${SPARKS(p, [[200, 760], [880, 760], [190, 1260]], 44)}`,
    `${zoomHookOrg("haken-zo")}      gsap.set("#haken-gl", { transformOrigin: "50% 50%" }); gsap.set("#haken-gr", { svgOrigin: "300 300" });
${pop("#haken-zo", 0, 0.9, 0.22, 0, 0)}
${ZH.map((_, i) => `      tl.fromTo("#haken-zo-h${i}", { scaleY: 0.6 }, { scaleY: 1, duration: 0.22, ease: "back.out(2.2)", immediateRender: true }, ${f2(0.12 + i * 0.05)});`).join("\n")}
${ZH.map((_, i) => loopKF(`#haken-zo-h${i}`, `{ rotation: [0, ${i % 2 ? 4 : -4}, 0] }`, f2(0.6 + i * 0.05), f2(d - 0.7 - i * 0.05), 0.5)).join("\n")}
      tl.fromTo("#haken-gl", { opacity: 0.4, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.3);
      tl.to("#haken-gr", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${twinkle(p, 3, 0.35, f2(d - 0.45))}`));
}

// ================= SCHLAUFE: the loops of fur and fabric come down - the hooks catch in them (c09) =================
{
  const p = "schlaufe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zoom-Kreis: Haken greifen in Schlaufen", s, d, "",
    `${box("schlaufe-gl", "", 240, 710, 600, 600, GLOWR(300, "#fff", "schlaufe-gr"))}
${box("schlaufe-zo", "schlaufe-stk", 240, 710, 600, 600, ZOOM("schlaufe-zo", "loops"), "50% 50%")}
${SPARKS(p, [[200, 760], [880, 760], [190, 1260]], 44)}`,
    `${zoomHookOrg("schlaufe-zo")}      gsap.set("#schlaufe-gl", { transformOrigin: "50% 50%" }); gsap.set("#schlaufe-gr", { svgOrigin: "300 300" });
${pop("#schlaufe-zo", 0, 0.92, 0.2, 0, 0)}
      tl.fromTo("#schlaufe-zo-lp", { y: -70 }, { y: 30, duration: 0.5, ease: "power2.in", immediateRender: true }, 0.1);
      tl.to("#schlaufe-zo-lp", { keyframes: { y: [30, 12, 26, 18] }, duration: 0.5, ease: "none" }, 0.6);
${ZH.map((_, i) => `      tl.to("#schlaufe-zo-h${i}", { keyframes: { rotation: [0, ${i % 2 ? -6 : 6}, 0], scaleY: [1, 0.92, 1] }, duration: 0.5, ease: "none" }, 0.6);`).join("\n")}
${loopKF("#schlaufe-zo-lp", "{ y: [18, 8, 18] }", 1.1, f2(d - 1.2), 0.5)}
      tl.to("#schlaufe-gr", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= IDEE: a light bulb lights up above the silhouette, fabric lengths beside him (c10) =================
{
  const p = "idee";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gluehbirne ueber der Silhouette, Stoffbahnen", s, d, "",
    `${box("idee-gr", "", 296, 722, 230, 230, GLOWR(115, YEL, "idee-gg"))}
${box("idee-fa", "idee-stk", 520, 840, 440, 355, FABRICS("idee-fa"), "50% 0%")}
${box("idee-mn", "idee-stk", 170, 880, 210, 501, MAN("idee-mn"), "50% 100%")}
${box("idee-bu", "idee-stk", 350, 746, 120, 172, BULB2("idee-bu"), "50% 100%")}
${SPARKS(p, [[280, 760], [520, 760]], 40)}`,
    `      gsap.set("#idee-gr", { transformOrigin: "50% 50%" }); gsap.set("#idee-gg", { svgOrigin: "115 115" });
${fabSet("idee-fa")}
${pop("#idee-mn", 0, 0.85, 0.24, 0, 24)}${pop("#idee-fa", 0.03, 0.9, 0.24, 0, 0)}${pop("#idee-bu", 0.05, 0.7, 0.24, -10, 0)}
      tl.fromTo("#idee-bu-gl", { opacity: 0.15 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: true }, 0.4);
      tl.fromTo("#idee-gr", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.4);
      tl.to("#idee-gg", { rotation: 45, duration: ${f2(d - 0.5)}, ease: "none" }, 0.4);
${loopKF("#idee-bu", "{ rotation: [0, 6, 0, -6, 0] }", 0.3, f2(d - 0.4), 0.8)}
${FABC.map((_, i) => loopKF(`#idee-fa-f${i}`, `{ rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, 0.3, f2(d - 0.4), 0.7 + i * 0.1)).join("\n")}
${loopKF("#idee-mn", "{ y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.6)}
${twinkle(p, 2, 0.45, f2(d - 0.55))}`));
}

// ================= WERK: the workshop - he works at the bench, fabric lengths hang, calendar sheets fly off (c11) =================
{
  const p = "werk";
  const [s, d] = S(p);
  const NS = 4;
  scenes.push(scene(p, "Werkstatt: Silhouette an der Werkbank, Stoffbahnen, Kalenderblaetter fliegen", s, d, "",
    `${box("werk-fa", "werk-stk", 600, 640, 370, 299, FABRICS("werk-fa"), "50% 0%")}
${box("werk-ca", "werk-stk", 380, 650, 180, 229, CALPAD(), "50% 0%")}
${Array.from({ length: NS }, (_, i) => box(`werk-cs${i}`, "werk-stk", 390, 683, 160, 176, CALSHEET(), "50% 0%")).join("\n")}
${box("werk-mn", "werk-stk", 120, 900, 220, 525, MAN("werk-mn", { arm: "work" }), "50% 100%")}
${box("werk-be", "werk-stk", 350, 1150, 580, 262, BENCH(), "50% 100%")}`,
    `${fabSet("werk-fa")}      gsap.set("#werk-mn-ar", { svgOrigin: "150 174" });
${pop("#werk-be", 0, 0.9, 0.22, 0, 16)}${pop("#werk-mn", 0.02, 0.85, 0.24, 0, 24)}${pop("#werk-fa", 0.03, 0.9, 0.22, 0, 0)}${pop("#werk-ca", 0.04, 0.85, 0.22, 0, 0)}
${Array.from({ length: NS }, (_, i) => { const t0 = f2(0.25 + i * 0.32), dir = i % 2 ? 1 : -1;
      return `      tl.fromTo("#werk-cs${i}", { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 }, { opacity: 1, duration: 0.01, immediateRender: true }, 0);
      tl.to("#werk-cs${i}", { x: ${dir * 150}, y: ${120 + i * 20}, rotation: ${dir * 50}, scale: 0.6, opacity: 0, duration: 0.6, ease: "power1.in" }, ${t0});`; }).join("\n")}
${loopKF("#werk-mn-ar", "{ rotation: [0, -10, 0, 6, 0] }", 0.25, f2(d - 0.35), 0.4)}
${FABC.map((_, i) => loopKF(`#werk-fa-f${i}`, `{ rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, 0.3, f2(d - 0.4), 0.7 + i * 0.1)).join("\n")}
${loopKF("#werk-mn", "{ y: [0, -4, 0] }", 0.25, f2(d - 0.35), 0.4)}`));
}

// ================= NYLON: the nylon roll turns, label "Nylon"; hook tape and loop tape slide in and press together (c12) =================
{
  const p = "nylon";
  const [s, d] = S(p);
  scenes.push(scene(p, "Nylon-Rolle, Haken- und Flauschband greifen ineinander", s, d, "",
    `${box("nylon-ro", "nylon-stk", 120, 760, 330, 330, NROLL("nylon-ro"), "50% 50%")}
${plate("nylon-pl", 150, 1104, 270, 128, "Nylon", 80, `background:${YEL};`)}
${box("nylon-th", "nylon-stk", 490, 860, 470, 100, TAPE("hook", 376), "50% 50%")}
${box("nylon-tl", "nylon-stk", 490, 1100, 470, 100, TAPE("loop", 376), "50% 50%")}
${SPARKS(p, [[560, 1300], [900, 1290]], 42)}`,
    `      gsap.set("#nylon-ro-rl", { svgOrigin: "160 160" });
${pop("#nylon-ro", 0, 0.85, 0.24, -20, 0)}
      tl.to("#nylon-ro-rl", { rotation: -200, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${popWhole("#nylon-pl", 0.15, -4, -1)}
${loopKF("#nylon-pl", "{ rotation: [-1, 1.5, -1] }", 0.4, f2(d - 0.9), 0.5)}
      tl.fromTo("#nylon-th", { scaleX: 0.3 }, { scaleX: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.05);
      tl.fromTo("#nylon-tl", { scaleX: 0.3 }, { scaleX: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.1);
      // they press together (hooks into loops), are pulled apart once ("ratsch") and press together again
      tl.to("#nylon-th", { y: 80, duration: 0.3, ease: "power2.in" }, 0.6); tl.to("#nylon-tl", { y: -80, duration: 0.3, ease: "power2.in" }, 0.6);
      tl.to("#nylon-th", { keyframes: { y: [80, 20, 80] }, duration: 0.6, ease: "none" }, 1.3); tl.to("#nylon-tl", { keyframes: { y: [-80, -20, -80] }, duration: 0.6, ease: "none" }, 1.3);
${loopKF("#nylon-th, #nylon-tl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 1.9, f2(d - 2.0), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= PATENT: the certificate pops up, label "Patent", the star seal is pressed on (c13) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde mit Stern-Siegel", s, d, "",
    `${box("patent-gr", "", 220, 620, 640, 640, GLOWR(320, YEL, "patent-gg"))}
${box("patent-ce", "patent-stk", 280, 560, 520, 640, CERT(), "50% 100%")}
${plate("patent-pl", 380, 610, 320, 112, "Patent", 80, `background:${YEL};`)}
${box("patent-se", "patent-stk", 600, 1000, 180, 225, STARSEAL(), "50% 50%")}
${SPARKS(p, [[200, 700], [880, 760], [200, 1180]], 44)}`,
    `      gsap.set("#patent-gr", { transformOrigin: "50% 50%" }); gsap.set("#patent-gg", { svgOrigin: "320 320" });
${pop("#patent-ce", 0, 0.85, 0.24, -4, 24)}
${popWhole("#patent-pl", 0.1, -4, -1)}
      tl.fromTo("#patent-gr", { opacity: 1, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#patent-gg", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#patent-se", { opacity: 0, scale: 1.8, rotation: -30 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.4);
      tl.to("#patent-se", { keyframes: { scale: [1, 0.9, 1.04, 1] }, duration: 0.25, ease: "none" }, 0.62);
${loopKF("#patent-ce", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#patent-pl", "{ rotation: [-1, 1.5, -1] }", 0.35, f2(d - 0.85), 0.5)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= KLETT: the burr turns into hook-and-loop tape (punchline), a shoe with the strap (c14) =================
{
  const p = "klett";
  const [s, d] = S(p);
  scenes.push(scene(p, "Klette verwandelt sich in Klettband, Schuh mit Klettverschluss", s, d, "",
    `${box("klett-gr", "", 320, 850, 440, 440, GLOWR(220, YEL, "klett-gg"))}
${box("klett-bu", "klett-stk", 390, 920, 300, 300, BURR(12), "50% 50%")}
${box("klett-th", "klett-stk", 250, 990, 580, 80, TAPE("hook", 580), "50% 50%")}
${box("klett-tl", "klett-stk", 250, 1070, 580, 80, TAPE("loop", 580), "50% 50%")}
${box("klett-sh", "klett-stk", 250, 1200, 360, 218, SHOEV(), "50% 100%")}
${SPARKS(p, [[200, 960], [880, 960], [700, 1250]], 46)}`,
    `      gsap.set("#klett-gr", { transformOrigin: "50% 50%" }); gsap.set("#klett-gg", { svgOrigin: "220 220" });
${pop("#klett-bu", 0, 0.8, 0.2, 0, 0)}
      tl.to("#klett-bu", { rotation: 200, duration: 0.25, ease: "power1.in" }, 0.2);
      // at the punchline word the burr spins, shrinks and is gone; in the same moment the tape grows out of it
      tl.to("#klett-bu", { scale: 0.2, opacity: 0, rotation: 360, duration: 0.2, ease: "power2.in" }, 0.45);
      tl.fromTo(["#klett-th", "#klett-tl"], { scaleX: 0.08, scaleY: 0.5, opacity: 0 }, { scaleX: 1, scaleY: 1, opacity: 1, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.5);
      tl.fromTo("#klett-gr", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.45);
      tl.to("#klett-gg", { rotation: 40, duration: ${f2(d - 0.55)}, ease: "none" }, 0.45);
      tl.fromTo("#klett-sh", { opacity: 0, scale: 0.5, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: "back.out(1.8)", immediateRender: true }, 0.75);
      tl.to("#klett-th", { keyframes: { y: [0, 8, 0] }, duration: 0.4, ease: "none", repeat: 3 }, 0.9); tl.to("#klett-tl", { keyframes: { y: [0, -8, 0] }, duration: 0.4, ease: "none", repeat: 3 }, 0.9);
${loopKF("#klett-sh", "{ rotation: [0, -3, 0, 3, 0] }", 1.1, f2(d - 1.2), 0.8)}
${twinkle(p, 3, 0.5, f2(d - 0.6))}`));
}

// ================= HUND: the dog wags happily, stars and hearts around it (c15) =================
{
  const p = "hund";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hund wedelt froehlich, Sterne", s, d, "",
    `${box("hund-gl", "", 290, 780, 500, 500, HALO(250, YEL))}
${box("hund-dg", "hund-stk", 240, 850, 570, 456, DOG("hund-dg"), "50% 100%")}
${box("hund-u0", "hund-stk", 110, 1120, 180, 204, BUSH("hund-u0", 4), "50% 100%")}
${[[200, 760], [820, 800], [860, 1130]].map(([x, y], i) => box(`hund-st${i}`, "hund-stk", x - 40, y - 40, 80, 80, STAR(i === 1 ? "#fff" : YEL))).join("\n")}
${box("hund-he", "hund-stk", 640, 700, 90, 81, HEART())}`,
    `${dogSet("hund-dg")}${bushSet("hund-u0")}      gsap.set("#hund-gl", { transformOrigin: "50% 50%" });
${pop("#hund-dg", 0, 0.85, 0.24, 0, 24)}${pop("#hund-u0", 0.03, 0.85, 0.22, 0, 16)}
${[0, 1, 2].map((i) => `      tl.fromTo("#hund-st${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.15 + i * 0.12)});
${loopKF(`#hund-st${i}`, "{ rotation: [0, 20, 0, -20, 0], scale: [1, 0.85, 1, 0.85, 1] }", f2(0.4 + i * 0.12), f2(d - 0.5 - i * 0.12), 0.8)}`).join("\n")}
      tl.fromTo("#hund-he", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, 0.35);
${loopKF("#hund-he", "{ scale: [1, 1.15, 1], y: [0, -10, 0] }", 0.6, f2(d - 0.7), 0.5)}
${dogIdle("hund-dg", 0.1, f2(d - 0.2), 0.3)}
${loopKF("#hund-dg", "{ y: [0, -16, 0], scaleY: [1, 1.02, 1] }", 0.25, f2(d - 0.35), 0.5)}
${loopKF("#hund-gl", "{ scale: [1, 1.03, 1] }", 0, f2(d - 0.1), 0.8)}
${bushIdle("hund-u0", 0.25, f2(d - 0.35))}`));
}

// ================= FRAGE: the hiking trail lined with burdock bushes, a comment bubble; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-bb", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Wanderweg mit Klettenbueschen, Kommentar-Blase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-u0", "frage-stk", 96, 1100, 280, 317, BUSH("frage-u0", 5), "50% 100%")}
${box("frage-u1", "frage-stk", 680, 1030, 230, 261, BUSH("frage-u1", 6), "50% 100%")}
${box("frage-k0", "frage-stk", 430, 1300, 90, 90, BURR(71), "50% 50%")}${box("frage-k1", "frage-stk", 560, 1340, 76, 76, BURR(72), "50% 50%")}
${box("frage-bb", "frage-stk", 410, 752, 250, 200, BUBBLE(), "20% 100%")}
${SPARKS(p, [[300, 1000], [680, 980]], 44)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}${bushSet("frage-u0")}${bushSet("frage-u1")}
${pop("#frage-u0", 0, 0.8, 0.24, 0, 24)}${pop("#frage-u1", 0.05, 0.8, 0.24, 0, 24)}${pop("#frage-k0", 0.1, 0.5, 0.24, -40, 0)}${pop("#frage-k1", 0.14, 0.5, 0.24, 40, 0)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.65, f2(LOOP - 0.85), 1.0)}
${loopKF("#frage-k0, #frage-k1", "{ rotation: [0, 30, 0, -30, 0] }", 0.35, f2(LOOP - 0.45), 0.8)}
${bushIdle("frage-u0", 0.3, f2(LOOP - 0.4))}
${bushIdle("frage-u1", 0.3, f2(LOOP - 0.4))}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the bubble and the sparkles fade with the text in the last 3 frames; the bushes stay full, the hook picture replaces them in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set(["#frage-u0", "#frage-u1", "#frage-k0", "#frage-k1"], { opacity: 0 }, ${LOOP});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
