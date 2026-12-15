// Generator for Folge 29 "Pac-Man und die Pizza" (Mythos-Check; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-28 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y), numbers with a 16 px
// outline, plates appear as a whole and leave before the next caption, Klotz's bob ends at the loop exactly in the frame-0 pose,
// all props leave the picture before the loop, every new scene is visible in its first frame, the first word of every caption comes
// ~2 frames before its cut, the old one (and every plate) is gone just before, no background detail behind the caption block.
// New in Folge 29 (all own flat drawings; people only as hands with a sleeve, no faces, no names; NO game character, no ghosts, no
// maze, no dot rows, no logo, no arcade cabinet): a real pizza (brown-orange crust, tomato sauce, pale cream cheese, salami, basil)
// with one slice missing and the slice beside it (hook), a sketch pad with a hand and pencil, a plate between fork and knife under a
// light bulb, a pizza box whose lid flips open, a hand that takes one slice out, a blank name tag with "?", a speech bubble
// "paku paku" with an open and a closed mouth (lips only), plates "PUCK-MAN" -> "PAC-MAN" (text only, channel font), a newspaper page
// with a hand holding a microphone, a pizza that splits in halves, the character "kuchi" painted in three brush strokes as an own
// SVG (no font glyph), "= MUND", the square frame that rounds into a closed red ring (no notch), half pizza + half ring = one whole,
// a "?" with a hero cape on a podium.
// Klotz gag: a pizza slice pops up beside him, he reaches - it slips away and falls out of the picture. At the punchline it bounces
// back up from below, he catches it, bites it and gets a tomato sauce beard. Before the loop the slice falls out, the beard fades.
import fs from "node:fs";
import path from "node:path";

const OUT = process.argv[2];
fs.mkdirSync(path.join(OUT, "compositions"), { recursive: true });
for (const f of fs.readdirSync(path.join(OUT, "compositions"))) fs.unlinkSync(path.join(OUT, "compositions", f));

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f2 = (x) => +(+x).toFixed(3);
const f1 = (x) => +(+x).toFixed(1);

const K = "#0A0F22";
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6";
const GOLD = "#FFC23A", GOLDD = "#C8891A";
const TRED = "#E2324A", TREDL = "#F2566A", LEAF = "#3FB66B", LEAFD = "#24834A";
const BULB = "#9A5E2E", BULBD = "#5E3516", BULBL = "#C99060";
const ONI = "#F4CE6A", ONID = "#C98A2E", ONIL = "#FFF3CF";
const PAPER = "#F7F3E8", PARCH = "#F3E2B8", PARCHD = "#C9A86A", INK = "#3A2A1E";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const TERRA = "#D9743A", TERRAD = "#A84F20";
const WATER = "#2F6FE0", WATERL = "#7FB2FF";
const VEL = "#7A3FB0", VELD = "#4E2478";
const VIR = "#C3A8F5", VIRD = "#8E6AD8";
const NAVY = "#24336E", NAVYD = "#141C44";
const BRICK = "#E2B07A", BRICKD = "#B9844C";
const STEEL = "#8C9AB8", STEELD = "#5E6A88";
const STAMPR = "#E2364A";
const GREEN = "#3FD17A";
const GREYD = "#7E8396", GREYL = "#C9CFE6";
const SKIN = "#F1C9A5", SKIND = "#C9946A", SLEEVE = "#2E9C8F";
const HC = ["#C2503C", "#3F7D5C", "#D9963A", "#4E6FA8"]; // house colours

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.0], ["c03", 2.0], ["c04", 2.3], ["c05", 2.4], ["c06", 2.0], ["c07", 2.7], ["c08", 2.4], ["c09", 2.4],
  ["c10", 2.6], ["c11", 2.3], ["c12", 2.2], ["c13", 2.3], ["c14", 2.6], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, desk: C.c02, essen: C.c03, karton: C.c04, idee: C.c05, name: C.c06, paku: C.c07, puck: C.c08,
  interview: C.c09, halb: C.c10, zeichen: C.c11, mund: C.c12, rund: C.c13, pointe: C.c14, held: [C.c15[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];
// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
const circ = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)} Z`;
const ell = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const inner = (svg) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
const nest = (x, y, w, h, vw, vh, svg) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" overflow="visible">${inner(svg)}</svg>`;

// ---------- fonts and plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const LBL = (size, col = K, ff = "'Lilita One'") => `font-family:${ff};font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
// a dot or a comma between digits (and a dot after a number) is its own element with a small fixed gap
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)([.,])(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">$2</span>$3`)
  .replace(/(\d)\.(?!\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 0 0 ${g}em;">.</span>`);
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "", ff) => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col, ff)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or sign, badge, prop) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// a plate leaves before the next caption's first word (that starts 0.1 s before the cut): gone at d - 0.27, the scene stays (no empty frame)
const plateOut = (sel, d) => `      tl.to("${sel}", { scale: 0.6, opacity: 0, duration: 0.08, ease: "power2.in" }, ${f2(d - 0.35)});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };
const SPARKS = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");

const EXD = 0.1; // exit: a short shrink over the last 3 frames (no dimming), gone exactly at the cut
function scene(id, title, start, dur, css, body, js, opts = {}) {
  const exit = opts.exit !== false, kb = opts.kb !== false;
  const html = `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; overflow: hidden; }
    #${id}-out, #${id}-kb { position: absolute; inset: 0; transform-origin: 540px 1050px; }
    .${id}-stk { ${STK} }
    .spk { position: absolute; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    ${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="${id}-out"><div id="${id}-kb">
${body}
    </div></div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // visible from the cut frame on (no delayed fade-in), so no cut shows an empty picture
${kb ? `      tl.fromTo("#${id}-kb", { scale: 1 }, { scale: 1.03, duration: ${dur}, ease: "none" }, 0);` : ""}
${js}
${exit ? `      // exit: the old picture is gone exactly at the cut, the next one is there in the same frame
      tl.to("#${id}-out", { keyframes: { scale: [1, 0.95, 0.88] }, duration: ${EXD}, ease: "none" }, ${f2(dur - EXD)});` : ""}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
  fs.writeFileSync(path.join(OUT, "compositions", `${id}.html`), html);
  return { id, title, start, dur };
}

// ================= own drawings (Folge 29) =================
// colours of a real pizza: brown-orange crust, tomato red, pale cream cheese (never a plain yellow disc), salami, basil
const CRUST = "#D98A3D", CRUSTL = "#F2B866", CRUSTD = "#A85F22", SAUCE = "#D9362B", CHEESE = "#FFF0C8", CHEESED = "#F1D79A";
const SAL = "#B5302A", SALD = "#7A1410", SALF = "#EE8A7E", BASIL = "#2FA35A", BASILD = "#1D6E3A";
const CARD = "#C98E56", CARDD = "#A9713E", CARDL = "#E2B07A", BRUSH = "#1E1B30", RICE = "#FBF4E2";
const SLV = "#3B7DD8", SLVD = "#2A5BA8";
const pp = (a, r, c = 200) => [f1(c + r * Math.cos((a * Math.PI) / 180)), f1(c + r * Math.sin((a * Math.PI) / 180))];
const PR = 190;
// wedge (pie slice) from angle a0 to a1 (degrees, clockwise, a1 - a0 < 180) and the pie WITHOUT that wedge
const wedgeD = (a0, a1, r = PR) => { const [x0, y0] = pp(a0, r), [x1, y1] = pp(a1, r); return `M200 200 L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`; };
const pieD = (a0, a1, r = PR) => { const [x0, y0] = pp(a0, r), [x1, y1] = pp(a1, r); return `M200 200 L${x1} ${y1} A${r} ${r} 0 1 1 ${x0} ${y0} Z`; };
const wedgeBox = (a0, a1, r = PR, pad = 8) => { const pts = [[200, 200], pp(a0, r), pp(a1, r)];
  for (let a = -360; a <= 360; a += 90) if (a > a0 && a < a1) pts.push(pp(a, r));
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  return [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad].map(f1); };
// the pizza itself (viewBox 0 0 400 400): crust ring, sauce, wavy cheese, 9 salami slices, 4 basil leaves, 4 faint cut lines
const PIZZA_LAYER = (() => {
  let ch = ""; const n = 18;
  for (let i = 0; i <= n; i++) { const a = (i / n) * 360, [x, y] = pp(a, 148);
    if (i === 0) ch += `M${x} ${y}`; else { const [qx, qy] = pp(((i - 0.5) / n) * 360, 164); ch += ` Q${qx} ${qy} ${x} ${y}`; } }
  const sal = [...Array.from({ length: 8 }, (_, k) => pp(k * 45, 108)), [200, 200]];
  const leaf = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -22 Q16 0 0 22 Q-16 0 0 -22 Z" fill="${BASIL}" stroke="${BASILD}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -16 V16" stroke="${BASILD}" stroke-width="3" stroke-linecap="round"/></g>`;
  return `<path d="${circ(200, 200, PR)}" fill="${CRUST}"/>
    <path d="${circ(200, 200, 177)}" fill="none" stroke="${CRUSTL}" stroke-width="8" opacity=".75"/>
    <path d="${circ(200, 200, 166)}" fill="${SAUCE}" stroke="${CRUSTD}" stroke-width="4"/>
    <path d="${ch} Z" fill="${CHEESE}"/>
    ${[[150, 150, 28, 16], [262, 238, 30, 14], [130, 268, 22, 12], [276, 140, 20, 12]].map(([x, y, rx, ry]) => `<path d="${ell(x, y, rx, ry)}" fill="${CHEESED}" opacity=".8"/>`).join("")}
    ${[[176, 120], [238, 176], [160, 236], [232, 270], [110, 196], [292, 210]].map(([x, y]) => `<path d="${ell(x, y, 9, 6)}" fill="${SAUCE}" opacity=".85"/>`).join("")}
    ${sal.map(([x, y]) => `<path d="${circ(x, y, 24)}" fill="${SAL}" stroke="${SALD}" stroke-width="4"/><path d="${ell(x - 7, y - 6, 4, 3)} ${ell(x + 8, y + 5, 3, 2.5)}" fill="${SALF}"/>`).join("")}
    ${[0, 90, 180, 270].map((a) => { const [x, y] = pp(a + 22, 58); return leaf(x, y, a + 40); }).join("")}
    ${[22.5, 67.5, 112.5, 157.5].map((a) => { const [x0, y0] = pp(a, 166), [x1, y1] = pp(a + 180, 166); return `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${CRUSTD}" stroke-width="3" opacity=".35"/>`; }).join("")}`;
})();
const PIZZA = () => SV(400, 400, `${PIZZA_LAYER}<path d="${circ(200, 200, PR)}" fill="none" stroke="${K}" stroke-width="7"/>`);
// a pizza with one slice missing (the gap shows the background)
const PIZZAGAP = (id, a0, a1) => SV(400, 400, `<defs><clipPath id="${id}-pc"><path d="${pieD(a0, a1, PR + 12)}"/></clipPath></defs>
  <g clip-path="url(#${id}-pc)">${PIZZA_LAYER}</g><path d="${pieD(a0, a1)}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
// one slice as its own svg (viewBox = the slice's box in pizza coordinates, so it sits exactly in the gap)
const SLICE = (id, a0, a1, extraDefs = "", maskId = "") => { const [bx, by, bw, bh] = wedgeBox(a0, a1);
  return `<svg viewBox="${bx} ${by} ${bw} ${bh}" width="100%" height="100%" overflow="visible"><defs><clipPath id="${id}-wc"><path d="${wedgeD(a0, a1, PR + 2)}"/></clipPath>${extraDefs}</defs>
  <g${maskId ? ` mask="url(#${maskId})"` : ""}><g clip-path="url(#${id}-wc)">${PIZZA_LAYER}</g><path d="${wedgeD(a0, a1)}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g></svg>`; };
// a half pizza (side "L" or "R") as its own svg in the pizza's 400 x 400 box
const HALF = (id, side) => SV(400, 400, `<defs><clipPath id="${id}-hc"><path d="${side === "L" ? "M-10 -10 H200 V410 H-10 Z" : "M200 -10 H410 V410 H200 Z"}"/></clipPath></defs>
  <g clip-path="url(#${id}-hc)">${PIZZA_LAYER}<path d="${circ(200, 200, PR)}" fill="none" stroke="${K}" stroke-width="7"/></g>
  <path d="M200 10 V390" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`);
// placement of a slice element so that it sits in the gap of a pizza element at (L, Tp) with size Sz
const sliceAt = (L, Tp, Sz, a0, a1) => { const [bx, by, bw, bh] = wedgeBox(a0, a1), k = Sz / 400; return [f1(L + bx * k), f1(Tp + by * k), f1(bw * k), f1(bh * k)]; };

// --- a fist (skin) with a cuffed sleeve going off to the right; local frame: the fist's left edge at x, centre line at y ---
const FIST = (x, y) => `<path d="${rr(x + 84, y - 50, 120, 100, 18)}" fill="${SLV}" stroke="${K}" stroke-width="7"/><path d="M${x + 110} ${y - 38} V${y + 38}" stroke="#fff" stroke-width="6" opacity=".25" stroke-linecap="round"/>
  <path d="${rr(x + 72, y - 46, 26, 92, 10)}" fill="#fff" stroke="${K}" stroke-width="6"/>
  <path d="${rr(x, y - 42, 92, 84, 30)}" fill="${SKIN}" stroke="${K}" stroke-width="7"/>
  <path d="M${x + 24} ${y - 8} H${x + 62} M${x + 22} ${y + 12} H${x + 62} M${x + 26} ${y + 30} H${x + 60}" stroke="${SKIND}" stroke-width="5" stroke-linecap="round"/>
  <path d="${ell(x + 30, y - 34, 30, 14)}" fill="${SKIN}" stroke="${K}" stroke-width="6"/>`;
// --- a hand with a yellow pencil (viewBox 340 x 340): the pencil tip at (30, 300), hand and sleeve up-right ---
const HANDPEN = () => SV(340, 340, `<g transform="translate(30 300) rotate(-48)">
    <path d="M0 0 L44 -17 V17 Z" fill="#F3D2A2" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M0 0 L14 -5.5 V5.5 Z" fill="#3A3A48"/>
    <path d="${rr(42, -17, 150, 34, 4)}" fill="${YEL}" stroke="${K}" stroke-width="6"/><path d="M50 -6 H186" stroke="#E8A92A" stroke-width="5"/>
    ${FIST(150, 0)}</g>`);
// --- a hand with a microphone (viewBox 380 x 160): grille at the left ---
const HANDMIC = () => SV(380, 160, `<defs><clipPath id="interview-gc"><path d="${circ(60, 80, 46)}"/></clipPath></defs>
  <path d="${rr(92, 62, 130, 36, 14)}" fill="${GREYD}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(60, 80, 50)}" fill="${GREYL}" stroke="${K}" stroke-width="7"/>
  <g clip-path="url(#interview-gc)"><path d="M10 50 L110 110 M10 80 L90 128 M30 34 L110 82 M10 110 L50 134 M60 30 L110 60 M10 110 L110 50 M10 80 L80 34 M30 128 L110 80 M60 132 L110 100" stroke="${STEELD}" stroke-width="4"/></g>
  <path d="M30 56 Q42 40 60 36" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>
  ${FIST(168, 80)}`);
// --- a light bulb (viewBox 160 x 230): glass, filament, screw base; <p>-lit = warm glow fill, <p>-ry = rays ---
const LBULB = (p) => SV(160, 230, `<g id="${p}-ry" opacity="0">${[-150, -120, -90, -60, -30, 0, 180].map((a) => { const [x0, y0] = pp(a, 78, 0), [x1, y1] = pp(a, 104, 0); return `<path d="M${f1(80 + x0)} ${f1(76 + y0)} L${f1(80 + x1)} ${f1(76 + y1)}" stroke="${YEL}" stroke-width="10" stroke-linecap="round"/>`; }).join("")}</g>
  <path d="M80 10 C120 10 146 40 146 76 C146 106 122 122 112 150 H48 C38 122 14 106 14 76 C14 40 40 10 80 10 Z" fill="#F4F1E4" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path id="${p}-lit" d="M80 10 C120 10 146 40 146 76 C146 106 122 122 112 150 H48 C38 122 14 106 14 76 C14 40 40 10 80 10 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round" opacity="0"/>
  <path d="M62 148 V110 Q62 92 70 92 Q80 92 80 108 Q80 92 90 92 Q98 92 98 110 V148" fill="none" stroke="${GOLDD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40 60 Q46 36 70 28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(46, 148, 68, 46, 8)}" fill="${GREYL}" stroke="${K}" stroke-width="6"/><path d="M48 162 H112 M48 178 H112" stroke="${STEELD}" stroke-width="5"/>
  <path d="M62 194 H98 L90 214 H70 Z" fill="${GREYD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
// --- the character "kuchi" (mouth) as three brush strokes (viewBox 400 x 400): left stroke, top+right stroke, bottom stroke.
// Drawn, not a font glyph. <p>-k0..k2 are the strokes (pathLength 1, revealed by dash offset) ---
const KUCHI_S = ["M104 100 C106 170 108 250 110 318", "M100 100 C170 96 236 94 298 92 C304 92 306 98 304 106 C302 170 300 250 298 316", "M112 300 C170 299 232 298 294 297"];
const KUCHI = (p, drawn = true) => SV(400, 400, KUCHI_S.map((d, i) => `<path${p ? ` id="${p}-k${i}"` : ""} d="${d}" fill="none" stroke="${BRUSH}" stroke-width="${[54, 50, 48][i]}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="${drawn ? 0 : 1}"/>`).join("") +
  `<path d="M86 84 Q96 76 112 82 M282 78 Q300 74 314 86" fill="none" stroke="${BRUSH}" stroke-width="14" stroke-linecap="round"/>`);
// --- a sheet of rice paper (viewBox 480 x 480) ---
const RICEP = () => SV(480, 480, `<path d="${rr(6, 6, 468, 468, 16)}" fill="${RICE}" stroke="${K}" stroke-width="7"/><path d="M30 40 H120 M360 440 H450" stroke="#E9DCC0" stroke-width="6" stroke-linecap="round"/>`);
// --- an open mouth and a closed mouth (only lips, no face) ---
const MOPEN = () => SV(260, 200, `<path d="${ell(130, 100, 112, 82)}" fill="#E0565B" stroke="${K}" stroke-width="7"/><path d="${ell(130, 104, 84, 56)}" fill="#3A0A0A" stroke="${K}" stroke-width="5"/>
  <path d="M66 74 Q130 56 194 74 L188 90 Q130 76 72 90 Z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${ell(130, 138, 46, 18)}" fill="#FF8A8F"/>
  <path d="M60 52 Q86 32 118 30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>`);
const MSHUT = () => SV(260, 200, `<path d="M20 100 Q70 54 130 76 Q190 54 240 100 Q190 150 130 146 Q70 150 20 100 Z" fill="#E0565B" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M30 100 Q80 110 130 104 Q180 110 230 100" fill="none" stroke="#7A1C22" stroke-width="7" stroke-linecap="round"/>
  <path d="M60 80 Q86 66 112 70" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>`);
// --- a big "?" (viewBox 100 x 140), a speech-bubble tail ---
const QM = (col = YEL) => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const STAR = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const [x, y] = pp(-90 + i * 36, i % 2 ? r * 0.45 : r, 0); d += `${i ? "L" : "M"}${f1(cx + x)} ${f1(cy + y)} `; } return d + "Z"; };

// ================= HOOK picture (frame 0 = thumbnail motif): a big real pizza with one slice missing at the top; the slice lies
// beside it on the right, a yellow "?" above the slice =================
const HZ = { L: 120, T: 800, S: 560 };
const HA0 = -112.5, HA1 = -67.5;
const hookCss = (p) => { const [, , bw, bh] = wedgeBox(HA0, HA1), k = 1.35;
  return `
   #${p}-pz{${abs(HZ.L, HZ.T, HZ.S, HZ.S)}transform-origin:50% 50%;}
   #${p}-sl{${abs(735, 1040, f1(bw * k), f1(bh * k))}transform-origin:50% 60%;}
   #${p}-qm{${abs(795, 850, 96, 134)}transform-origin:50% 100%;}`; };
const hookBody = (p) => `      <div id="${p}-pz" class="${p}-stk">${PIZZAGAP(p, HA0, HA1)}</div>
      <div id="${p}-sl" class="${p}-stk">${SLICE(p + "-s", HA0, HA1)}</div>
      <div id="${p}-qm" class="${p}-stk">${QM()}</div>
${SPARKS(p, [[150, 830], [700, 800], [130, 1400]], 50)}`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `      gsap.set("#${p}-sl", { rotation: 16 });
${loopKF(`#${p}-sl`, "{ y: [0, -14, 0], rotation: [16, 10, 16] }", t0, d, 1.0, ex)}
${loopKF(`#${p}-qm`, "{ rotation: [0, -8, 0, 8, 0] }", t0, d, 1.2, ex)}
${loopKF(`#${p}-pz`, "{ scale: [1, 1.015, 1] }", t0, d, 1.3, ex)}
${twinkle(p, 3, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosse Pizza mit fehlendem Stueck, das Stueck liegt daneben, Fragezeichen", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= DESK: a sketch pad on a wooden desk; a hand with a pencil scribbles a star, a spiral and a zigzag (c02) =================
{
  const p = "desk";
  const [s, d] = S(p);
  const PAD = SV(540, 420, `<path d="${rr(6, 26, 528, 388, 14)}" fill="#fff" stroke="${K}" stroke-width="7"/>
    <path d="${rr(6, 26, 528, 54, 14)}" fill="${GREYL}" stroke="${K}" stroke-width="6"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${50 + i * 55} 46 C${50 + i * 55} 14 ${70 + i * 55} 14 ${70 + i * 55} 46" fill="none" stroke="${STEELD}" stroke-width="7" stroke-linecap="round"/>`).join("")}
    <path id="desk-d0" d="${STAR(140, 230, 70)}" fill="none" stroke="#5A5A6E" stroke-width="9" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>
    <path id="desk-d1" d="M330 230 C330 214 352 212 354 230 C356 254 318 258 314 230 C310 196 362 190 370 230 C378 274 306 282 296 230" fill="none" stroke="#5A5A6E" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>
    <path id="desk-d2" d="M90 350 L140 320 L190 350 L240 320 L290 350 L340 320 L390 350 L440 320" fill="none" stroke="#E2324A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1"/>`);
  const DESK = SV(880, 130, `<path d="${rr(6, 6, 868, 50, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M30 22 H300 M420 36 H700" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"/>
    <path d="M40 56 H840 V120 H40 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(380, 74, 120, 28, 8)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "Zeichenblock auf Holzschreibtisch, Hand mit Bleistift kritzelt Stern, Spirale, Zickzack", s, d,
    `#desk-dk{${abs(100, 1280, 880, 130)}transform-origin:50% 100%;}
     #desk-pd{${abs(150, 840, 540, 420)}transform-origin:50% 100%;}
     #desk-hd{${abs(500, 770, 340, 340)}transform-origin:10% 90%;}`,
    `      <div id="desk-dk" class="desk-stk">${DESK}</div>
      <div id="desk-pd" class="desk-stk">${PAD}</div>
      <div id="desk-hd" class="desk-stk">${HANDPEN()}</div>`,
    `${pop("#desk-dk", 0, 0.9, 0.25)}
${pop("#desk-pd", 0, 0.85, 0.3, -3)}
      tl.fromTo("#desk-hd", { x: 120, y: -40 }, { x: -190, y: 140, duration: 0.35, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#desk-d0", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.5, ease: "none", immediateRender: true }, 0.3);
      tl.to("#desk-hd", { keyframes: { x: [-190, -120, -230, -150, -200], y: [140, 90, 160, 120, 150] }, duration: 0.5, ease: "none" }, 0.3);
      tl.to("#desk-hd", { x: 10, y: 140, duration: 0.15, ease: "power2.inOut" }, 0.8);
      tl.fromTo("#desk-d1", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.45, ease: "none", immediateRender: true }, 0.95);
      tl.to("#desk-hd", { keyframes: { x: [10, 40, -10, 50, 0], y: [140, 110, 130, 150, 140] }, duration: 0.45, ease: "none" }, 0.95);
      tl.fromTo("#desk-d2", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.3, ease: "none", immediateRender: true }, 1.4);
      tl.to("#desk-hd", { keyframes: { x: [0, -250, 80], y: [140, 260, 230] }, duration: 0.35, ease: "none" }, 1.4);`));
}

// ================= ESSEN: a white plate between a fork and a knife; a light bulb above lights up (c03) =================
{
  const p = "essen";
  const [s, d] = S(p);
  const PLATE = SV(420, 420, `<path d="${circ(210, 210, 200)}" fill="#F4F6FB" stroke="${K}" stroke-width="7"/><path d="${circ(210, 210, 140)}" fill="#fff" stroke="${GREYL}" stroke-width="6"/>
    <path d="M70 150 Q100 80 170 52" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`);
  const FORK = SV(90, 440, `<path d="M18 10 V120 Q18 160 45 166 Q72 160 72 120 V10" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18 10 V120 Q18 160 45 166 Q72 160 72 120 V10 M36 10 V120 M54 10 V120" fill="none" stroke="${GREYL}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${rr(30, 160, 30, 270, 15)}" fill="${GREYL}" stroke="${K}" stroke-width="7"/>`);
  const KNIFE = SV(90, 440, `<path d="M30 10 Q74 30 70 200 H30 Z" fill="${GREYL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M40 40 Q56 60 56 180" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <path d="${rr(26, 196, 40, 236, 16)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Teller zwischen Gabel und Messer, Gluehbirne darueber leuchtet auf", s, d,
    `#essen-pl{${abs(330, 990, 420, 420)}transform-origin:50% 50%;}
     #essen-fo{${abs(190, 980, 90, 440)}transform-origin:50% 100%;}
     #essen-kn{${abs(800, 980, 90, 440)}transform-origin:50% 100%;}
     #essen-gl{${abs(410, 770, 260, 260)}transform-origin:50% 50%;}
     #essen-bu{${abs(460, 790, 160, 230)}transform-origin:50% 100%;}`,
    `      <div id="essen-pl" class="essen-stk">${PLATE}</div>
      <div id="essen-fo" class="essen-stk">${FORK}</div>
      <div id="essen-kn" class="essen-stk">${KNIFE}</div>
      <div id="essen-gl">${SV(260, 260, `<path d="${circ(130, 130, 124)}" fill="${YEL}" opacity=".18"/><path d="${circ(130, 130, 90)}" fill="${YEL}" opacity=".22"/>`)}</div>
      <div id="essen-bu" class="essen-stk">${LBULB("essen")}</div>`,
    `${pop("#essen-pl", 0, 0.8, 0.3)}
${pop("#essen-fo", 0.04, 0.8, 0.3, -12)}
${pop("#essen-kn", 0.08, 0.8, 0.3, 12)}
${pop("#essen-bu", 0.1, 0.8, 0.3, 0, -30)}
      gsap.set("#essen-gl", { opacity: 0 });
      tl.to("#essen-lit", { opacity: 1, duration: 0.08 }, 0.55);
      tl.to("#essen-ry", { opacity: 1, duration: 0.1 }, 0.55);
      tl.fromTo("#essen-gl", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out", immediateRender: false }, 0.55);
${loopKF("#essen-gl", "{ scale: [1, 1.08, 1] }", 0.8, f2(d - 0.9), 0.6)}
${loopKF("#essen-fo", "{ rotation: [0, -4, 0, 4, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#essen-kn", "{ rotation: [0, 4, 0, -4, 0] }", 0.4, f2(d - 0.5), 1.0)}`));
}

// ================= KARTON: a pizza box seen from above; the lid flips open, a whole pizza inside, steam swirls (c04) =================
{
  const p = "karton";
  const [s, d] = S(p);
  const BASE = SV(600, 600, `<path d="${rr(6, 6, 588, 588, 18)}" fill="${CARD}" stroke="${K}" stroke-width="7"/><path d="${rr(30, 30, 540, 540, 10)}" fill="${CARDD}" stroke="${K}" stroke-width="5"/>
    ${nest(40, 40, 520, 520, 400, 400, PIZZA())}`);
  const LID = SV(600, 600, `<path d="${rr(6, 6, 588, 588, 18)}" fill="${CARDL}" stroke="${K}" stroke-width="7"/><path d="${rr(40, 40, 520, 520, 12)}" fill="none" stroke="${CARD}" stroke-width="8"/>
    <path d="${circ(300, 300, 130)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${circ(300, 300, 104)}" fill="none" stroke="${RED}" stroke-width="12"/>
    <path d="M262 330 C250 300 280 290 270 262 M300 330 C288 300 318 290 308 262 M338 330 C326 300 356 290 346 262" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>
    <path d="M80 120 L170 60" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>`);
  scenes.push(scene(p, "Pizzakarton von oben, Deckel klappt auf, ganze Pizza, Dampf", s, d,
    `#karton-ba{${abs(240, 810, 600, 600)}transform-origin:50% 50%;}
     #karton-li{${abs(240, 810, 600, 600)}transform-origin:50% 0%;}
     .karton-st{position:absolute;width:60px;height:120px;top:880px;}`,
    `      <div id="karton-ba" class="karton-stk">${BASE}</div>
${[0, 1, 2].map((i) => `      <div id="karton-s${i}" class="karton-st" style="left:${380 + i * 130}px;">${SV(60, 120, `<path d="M30 116 C6 90 54 70 30 44 C14 26 34 12 30 4" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`)}</div>`).join("\n")}
      <div id="karton-li" class="karton-stk">${LID}</div>`,
    `${pop("#karton-ba", 0, 0.85, 0.3)}
      tl.fromTo("#karton-li", { scale: 0.85 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#karton-li", { scaleY: 0.05, duration: 0.3, ease: "power2.in" }, 0.4);
      tl.set("#karton-li", { opacity: 0 }, 0.71);
      gsap.set([${[0, 1, 2].map((i) => `"#karton-s${i}"`).join(", ")}], { opacity: 0 });
${[0, 1, 2].map((i) => `      tl.fromTo("#karton-s${i}", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, ${f2(0.75 + i * 0.1)});
${loopKF(`#karton-s${i}`, "{ y: [0, -14, 0], scaleX: [1, -1, 1] }", f2(1.05 + i * 0.1), f2(d - 1.2 - i * 0.1), 0.7)}`).join("\n")}
      tl.to("#karton-ba", { keyframes: { y: [0, -10, 0] }, duration: 0.2, ease: "none" }, 0.72);`));
}

// ================= IDEE: a hand takes one slice out of the pizza; the light bulb above lights up (c05) =================
{
  const p = "idee";
  const [s, d] = S(p);
  const PL = 120, PT0 = 960, PS = 440, A0 = -67.5, A1 = -22.5;
  const [sl, st, sw, sh] = sliceAt(PL, PT0, PS, A0, A1);
  scenes.push(scene(p, "Hand nimmt ein Pizzastueck heraus, Gluehbirne leuchtet", s, d,
    `#idee-pz{${abs(PL, PT0, PS, PS)}transform-origin:50% 50%;}
     #idee-sl{${abs(sl, st, sw, sh)}transform-origin:30% 70%;}
     #idee-hd{${abs(f1(sl + sw - 30), f1(st - 30), 290, 140)}transform-origin:0% 50%;}
     #idee-gl{${abs(220, 770, 240, 240)}transform-origin:50% 50%;}
     #idee-bu{${abs(260, 780, 160, 230)}transform-origin:50% 100%;}`,
    `      <div id="idee-pz" class="idee-stk">${PIZZAGAP("idee", A0, A1)}</div>
      <div id="idee-gl">${SV(240, 240, `<path d="${circ(120, 120, 116)}" fill="${YEL}" opacity=".18"/><path d="${circ(120, 120, 84)}" fill="${YEL}" opacity=".22"/>`)}</div>
      <div id="idee-bu" class="idee-stk">${LBULB("idee")}</div>
      <div id="idee-sl" class="idee-stk">${SLICE("idee-s", A0, A1)}</div>
      <div id="idee-hd" class="idee-stk">${SV(290, 140, FIST(0, 70) + "")}</div>`,
    `${pop("#idee-pz", 0, 0.85, 0.3)}
${pop("#idee-sl", 0, 0.85, 0.3)}
${pop("#idee-bu", 0.05, 0.8, 0.3)}
      gsap.set("#idee-gl", { opacity: 0 });
      tl.fromTo("#idee-hd", { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.1);
      tl.to(["#idee-sl", "#idee-hd"], { x: 150, y: -40, duration: 0.45, ease: "power2.inOut" }, 0.45);
      tl.to("#idee-sl", { rotation: 14, duration: 0.45, ease: "power2.inOut" }, 0.45);
      tl.to("#idee-lit", { opacity: 1, duration: 0.08 }, 0.95);
      tl.to("#idee-ry", { opacity: 1, duration: 0.1 }, 0.95);
      tl.fromTo("#idee-gl", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out", immediateRender: false }, 0.95);
      tl.to("#idee-bu", { keyframes: { rotation: [0, -8, 6, -3, 0] }, duration: 0.45, ease: "none" }, 0.95);
${loopKF("#idee-gl", "{ scale: [1, 1.1, 1] }", 1.2, f2(d - 1.3), 0.6)}
${loopKF("#idee-sl", "{ y: [-40, -52, -40] }", 0.95, f2(d - 1.05), 0.7)}
${loopKF("#idee-hd", "{ y: [-40, -52, -40] }", 0.95, f2(d - 1.05), 0.7)}`));
}

// ================= NAME: a blank name tag with a big "?", two small "?" float beside it (c06) =================
{
  const p = "name";
  const [s, d] = S(p);
  const TAG = SV(580, 380, `<path d="${rr(6, 6, 568, 368, 30)}" fill="#fff" stroke="${K}" stroke-width="8"/>
    <path d="M6 110 V36 Q6 6 36 6 H544 Q574 6 574 36 V110 Z" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${rr(150, 36, 280, 22, 11)} ${rr(200, 72, 180, 18, 9)}" fill="#fff" opacity=".85"/>
    <path d="M60 330 H520" stroke="${GREYL}" stroke-width="8" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Leeres Namensschild mit grossem Fragezeichen, kleine Fragezeichen", s, d,
    `#name-tg{${abs(250, 870, 580, 380)}transform-origin:50% 0%;}
     #name-q{${abs(470, 990, 140, 196)}transform-origin:50% 100%;}
     #name-q0{${abs(140, 980, 70, 98)}transform-origin:50% 100%;}
     #name-q1{${abs(880, 1080, 70, 98)}transform-origin:50% 100%;}`,
    `      <div id="name-tg" class="name-stk">${TAG}</div>
      <div id="name-q" class="name-stk">${QM()}</div>
      <div id="name-q0" class="name-stk">${QM("#fff")}</div>
      <div id="name-q1" class="name-stk">${QM("#fff")}</div>`,
    `${pop("#name-tg", 0, 0.8, 0.3, -6, -30)}
${pop("#name-q", 0.15, 0.4, 0.3)}
${popWhole("#name-q0", 0.4, -20, -10)}
${popWhole("#name-q1", 0.55, 20, 10)}
${loopKF("#name-tg", "{ rotation: [0, -2, 0, 2, 0] }", 0.35, f2(d - 0.45), 1.0)}
${loopKF("#name-q", "{ scale: [1, 1.06, 1] }", 0.5, f2(d - 0.6), 0.5)}
${loopKF("#name-q0", "{ y: [0, -16, 0] }", 0.7, f2(d - 0.8), 0.6)}
${loopKF("#name-q1", "{ y: [0, -16, 0] }", 0.85, f2(d - 0.95), 0.6)}`));
}

// ================= PAKU: a speech bubble "paku paku"; below an open mouth and a closed mouth (only lips) take turns (c07) =================
{
  const p = "paku";
  const [s, d] = S(p);
  const ARR = SV(140, 120, `<path d="M20 50 Q70 10 120 50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M104 30 L122 52 L96 60" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M120 74 Q70 114 20 74" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M36 94 L18 72 L44 64" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Sprechblase paku paku, offener und geschlossener Mund (nur Lippen) im Wechsel", s, d,
    `#paku-bb{transform-origin:20% 100%;border-radius:80px;}
     #paku-tl{${abs(250, 990, 120, 90)}}
     #paku-mo{${abs(170, 1140, 280, 216)}transform-origin:50% 50%;}
     #paku-ms{${abs(630, 1140, 280, 216)}transform-origin:50% 50%;}
     #paku-ar{${abs(470, 1180, 140, 120)}transform-origin:50% 50%;}`,
    `${plate("paku-bb", 200, 800, 680, 196, "paku paku", 104, `background:#fff;`, K)}
      <div id="paku-tl" class="paku-stk">${SV(120, 90, `<path d="M10 0 L100 0 L24 86 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M14 -6 H96" stroke="#fff" stroke-width="10"/>`)}</div>
      <div id="paku-mo" class="paku-stk">${MOPEN()}</div>
      <div id="paku-ms" class="paku-stk">${MSHUT()}</div>
      <div id="paku-ar">${ARR}</div>`,
    `${pop("#paku-bb", 0, 0.8, 0.25)}
${pop("#paku-tl", 0, 0.8, 0.25)}
${pop("#paku-mo", 0, 0.75, 0.3)}
${pop("#paku-ms", 0.03, 0.75, 0.3)}
${popWhole("#paku-ar", 0.3)}
${loopKF("#paku-mo", "{ scale: [1, 1.12, 1, 1, 1] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#paku-ms", "{ scale: [1, 1, 1, 1.12, 1] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#paku-ar", "{ rotation: [0, 180] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#paku-bb", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.7), 0.8)}
${plateOut("#paku-bb", d)}
${plateOut("#paku-tl", d)}`));
}

// ================= PUCK: name plate "PUCK-MAN", a red arrow down to a second plate "PAC-MAN" (only text, channel font) (c08) =================
{
  const p = "puck";
  const [s, d] = S(p);
  const ARRD = SV(120, 150, `<path d="M40 6 H80 V80 H112 L60 144 L8 80 H40 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Namensschild PUCK-MAN, roter Pfeil zu PAC-MAN (nur Text)", s, d,
    `#puck-a{transform-origin:50% 50%;}
     #puck-b{transform-origin:50% 50%;}
     #puck-ar{${abs(480, 1010, 120, 150)}transform-origin:50% 0%;}`,
    `${plate("puck-a", 210, 820, 660, 176, "PUCK-MAN", 112, `background:${CREAM};`, K)}
      <div id="puck-ar" class="puck-stk">${ARRD}</div>
${plate("puck-b", 250, 1190, 580, 176, "PAC-MAN", 112, `background:#fff;border-color:${K};`, K)}`,
    `${pop("#puck-a", 0, 0.8, 0.25, -4)}
      gsap.set(["#puck-ar", "#puck-b"], { opacity: 0 });
      tl.fromTo("#puck-ar", { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, 0.75);
      tl.fromTo("#puck-b", { scale: 0.6, opacity: 0, rotation: 4 }, { scale: 1, opacity: 1, rotation: 2, duration: 0.25, ease: "power3.out", immediateRender: false }, 1.0);
${loopKF("#puck-ar", "{ y: [0, 10, 0] }", 1.0, f2(d - 1.4), 0.5)}
${plateOut("#puck-a", d)}
${plateOut("#puck-b", d)}`));
}

// ================= INTERVIEW: a newspaper page with a picture box (microphone), text lines and a red quote mark; a hand holds a
// microphone towards it (c09) =================
{
  const p = "interview";
  const [s, d] = S(p);
  const NEWS = SV(560, 620, `<path d="${rr(6, 6, 548, 608, 10)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(36, 34, 488, 56, 8)}" fill="#3A3550"/><path d="M36 110 H524" stroke="#3A3550" stroke-width="5"/>
    <path d="M40 146 H420 M40 186 H330" stroke="#5A5670" stroke-width="20" stroke-linecap="round"/>
    <path d="${rr(40, 224, 220, 200, 10)}" fill="#BFD3F0" stroke="${K}" stroke-width="5"/>
    <path d="${circ(150, 296, 34)}" fill="${GREYL}" stroke="${K}" stroke-width="5"/><path d="${rr(140, 328, 20, 56, 8)}" fill="${GREYD}" stroke="${K}" stroke-width="5"/><path d="M112 392 H188" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
    <path d="M290 236 H520 M290 272 H500 M290 308 H520 M290 344 H470 M290 380 H510 M290 416 H450 M40 466 H520 M40 502 H490 M40 538 H520 M40 574 H380" stroke="${GREYL}" stroke-width="12" stroke-linecap="round"/>`);
  const QUOTE = SV(150, 120, `<path d="M18 70 Q18 20 60 10 L64 26 Q42 36 44 56 H62 V110 H18 Z M88 70 Q88 20 130 10 L134 26 Q112 36 114 56 H132 V110 H88 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Zeitungsseite mit Bildkasten und Zitatzeichen, Hand haelt Mikrofon", s, d,
    `#interview-nw{${abs(152, 775, 560, 620)}transform-origin:50% 100%;}
     #interview-qt{${abs(540, 1215, 150, 120)}transform-origin:50% 50%;}
     #interview-mc{${abs(590, 960, 380, 160)}transform-origin:100% 50%;}`,
    `      <div id="interview-nw" class="interview-stk">${NEWS}</div>
      <div id="interview-qt" class="interview-stk">${QUOTE}</div>
      <div id="interview-mc" class="interview-stk">${HANDMIC()}</div>`,
    `${pop("#interview-nw", 0, 0.85, 0.3, -5)}
      tl.to("#interview-nw", { rotation: -3, duration: 0.3, ease: "power2.out" }, 0.3);
      tl.fromTo("#interview-mc", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", immediateRender: true }, 0.2);
${popWhole("#interview-qt", 0.7, -14, 0)}
${loopKF("#interview-qt", "{ scale: [1, 1.1, 1] }", 0.95, f2(d - 1.05), 0.5)}
${loopKF("#interview-mc", "{ y: [0, -10, 0], rotation: [0, -2, 0] }", 0.6, f2(d - 0.7), 0.8)}`));
}

// ================= HALB: a whole pizza splits into two halves that move apart; a jolt (c10) =================
{
  const p = "halb";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ganze Pizza teilt sich in zwei Haelften", s, d,
    `.halb-h{position:absolute;left:280px;top:850px;width:520px;height:520px;transform-origin:50% 50%;}`,
    `      <div id="halb-l" class="halb-h halb-stk">${HALF("halb-l", "L")}</div>
      <div id="halb-r" class="halb-h halb-stk">${HALF("halb-r", "R")}</div>
${SPARKS(p, [[540, 830], [540, 1400]], 50)}`,
    `${pop("#halb-l", 0, 0.85, 0.3)}
${pop("#halb-r", 0, 0.85, 0.3)}
      tl.to("#halb-l", { x: -90, rotation: -8, duration: 0.3, ease: "back.out(2)" }, 0.5);
      tl.to("#halb-r", { x: 90, rotation: 8, duration: 0.3, ease: "back.out(2)" }, 0.5);
      tl.to("#halb-out", { keyframes: { x: [0, -10, 9, -6, 3, 0] }, duration: 0.36, ease: "none" }, 0.6);
      tl.fromTo(["#halb-s0", "#halb-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.6);
${twinkle(p, 2, 0.6, f2(d - 0.7))}
${loopKF("#halb-l", "{ y: [0, -10, 0] }", 0.85, f2(d - 0.95), 0.9)}
${loopKF("#halb-r", "{ y: [0, 10, 0] }", 0.85, f2(d - 0.95), 0.9)}`));
}

// ================= ZEICHEN: the left half pizza, a "+", and a sheet of rice paper on which the character "kuchi" is painted in three
// brush strokes (c11) =================
{
  const p = "zeichen";
  const [s, d] = S(p);
  const PLUS = SV(100, 100, `<path d="M38 8 H62 V38 H92 V62 H62 V92 H38 V62 H8 V38 H38 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  const BR = SV(90, 300, `<path d="${rr(30, 4, 30, 210, 12)}" fill="#C9A060" stroke="${K}" stroke-width="6"/><path d="M30 60 H60 M30 120 H60" stroke="#8A6A3A" stroke-width="5"/>
    <path d="${rr(26, 200, 38, 24, 6)}" fill="${GREYD}" stroke="${K}" stroke-width="5"/><path d="M28 222 Q24 270 45 296 Q66 270 62 222 Z" fill="${BRUSH}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Halbe Pizza plus Reispapier, auf dem das Zeichen kuchi in drei Pinselstrichen entsteht", s, d,
    `#zeichen-hp{${abs(112, 920, 420, 420)}transform-origin:25% 50%;}
     #zeichen-pl{${abs(330, 1080, 90, 90)}transform-origin:50% 50%;}
     #zeichen-pa{${abs(440, 860, 500, 500)}transform-origin:50% 50%;}
     #zeichen-kc{${abs(460, 880, 460, 460)}}
     #zeichen-br{${abs(800, 800, 90, 300)}transform-origin:50% 100%;}`,
    `      <div id="zeichen-hp" class="zeichen-stk">${HALF("zeichen-h", "L")}</div>
      <div id="zeichen-pl" class="zeichen-stk">${PLUS}</div>
      <div id="zeichen-pa" class="zeichen-stk">${RICEP()}</div>
      <div id="zeichen-kc">${KUCHI("zeichen", false)}</div>
      <div id="zeichen-br" class="zeichen-stk">${BR}</div>`,
    `${pop("#zeichen-hp", 0, 0.85, 0.3)}
${pop("#zeichen-pa", 0, 0.85, 0.3)}
${popWhole("#zeichen-pl", 0.1)}
      gsap.set("#zeichen-br", { x: -265, y: -101, rotation: 0 });
      tl.fromTo("#zeichen-br", { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.15);
      // three strokes; the brush tip (x 845, y 1096 at rest) follows the stroke being painted
      tl.to("#zeichen-k0", { attr: { "stroke-dashoffset": 0 }, duration: 0.3, ease: "none" }, 0.3);
      tl.to("#zeichen-br", { x: -259, y: 150, duration: 0.3, ease: "none" }, 0.3);
      tl.to("#zeichen-br", { x: -270, y: -101, duration: 0.08, ease: "power1.inOut" }, 0.6);
      tl.to("#zeichen-k1", { attr: { "stroke-dashoffset": 0 }, duration: 0.42, ease: "none" }, 0.68);
      tl.to("#zeichen-br", { keyframes: { x: [-270, -156, -42, -35, -42], y: [-101, -105, -110, -94, 147] }, duration: 0.42, ease: "none" }, 0.68);
      tl.to("#zeichen-br", { x: -256, y: 49, duration: 0.08, ease: "power1.inOut" }, 1.1);
      tl.to("#zeichen-k2", { attr: { "stroke-dashoffset": 0 }, duration: 0.3, ease: "none" }, 1.18);
      tl.to("#zeichen-br", { x: -47, y: 46, duration: 0.3, ease: "none" }, 1.18);
      tl.to("#zeichen-br", { x: -110, y: -50, rotation: -15, duration: 0.3, ease: "power2.out" }, 1.5);
${loopKF("#zeichen-hp", "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#zeichen-pl", "{ scale: [1, 1.12, 1] }", 0.4, f2(d - 0.5), 0.6)}`));
}

// ================= MUND: the painted "kuchi" on its paper; a plate "= MUND" and a pair of lips beside it (c12) =================
{
  const p = "mund";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zeichen kuchi auf Reispapier, Plakette = MUND, Lippen", s, d,
    `#mund-pa{${abs(130, 860, 440, 440)}transform-origin:50% 50%;}
     #mund-kc{${abs(148, 878, 404, 404)}transform-origin:50% 50%;}
     #mund-pt{transform-origin:50% 50%;}
     #mund-mo{${abs(680, 1160, 220, 170)}transform-origin:50% 50%;}`,
    `      <div id="mund-pa" class="mund-stk">${RICEP()}</div>
      <div id="mund-kc">${KUCHI("")}</div>
${plate("mund-pt", 590, 940, 380, 170, "= MUND", 88, `background:${CREAM};`, K)}
      <div id="mund-mo" class="mund-stk">${MOPEN()}</div>`,
    `${pop("#mund-pa", 0, 0.85, 0.3)}
${pop("#mund-kc", 0, 0.85, 0.3)}
${popWhole("#mund-pt", 0.35, -6, -3)}
${pop("#mund-mo", 0.55, 0.5, 0.3)}
${loopKF("#mund-kc", "{ scale: [1, 1.03, 1] }", 0.4, f2(d - 0.5), 0.7)}
${loopKF("#mund-mo", "{ scaleY: [1, 0.75, 1] }", 0.9, f2(d - 1.0), 0.45)}
${plateOut("#mund-pt", d)}`));
}

// ================= RUND: the square "kuchi" gets round corners until it is a closed red ring (no notch); four small arrows push the
// corners in (c13) =================
{
  const p = "rund";
  const [s, d] = S(p);
  const RING = SV(400, 400, `<rect id="rund-rg" x="104" y="98" width="196" height="210" rx="10" ry="10" fill="none" stroke="${BRUSH}" stroke-width="52"/>`);
  const CA = SV(80, 80, `<path d="M10 10 L56 56 M56 26 V56 H26" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Eckiges Zeichen wird zu einem geschlossenen roten Kreis, Pfeile druecken die Ecken rund", s, d,
    `#rund-pa{${abs(290, 830, 500, 500)}transform-origin:50% 50%;}
     #rund-kc{${abs(310, 850, 460, 460)}}
     #rund-ri{${abs(310, 850, 460, 460)}transform-origin:50% 50%;}
     .rund-ca{position:absolute;width:80px;height:80px;}`,
    `      <div id="rund-pa" class="rund-stk">${RICEP()}</div>
      <div id="rund-kc">${KUCHI("")}</div>
      <div id="rund-ri">${RING}</div>
${[[180, 780], [820, 780], [820, 1300], [180, 1300]].map(([x, y], i) => `      <div id="rund-c${i}" class="rund-ca rund-stk" style="left:${x}px;top:${y}px;">${CA}</div>`).join("\n")}
${SPARKS(p, [[200, 1080], [880, 1080]], 50)}`,
    `${pop("#rund-pa", 0, 0.85, 0.3)}
${pop("#rund-kc", 0, 0.85, 0.3)}
      gsap.set("#rund-ri", { opacity: 0 });
${[0, 90, 180, 270].map((r, i) => `      gsap.set("#rund-c${i}", { rotation: ${r} });
      tl.fromTo("#rund-c${i}", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.15);
      tl.to("#rund-c${i}", { keyframes: { x: [0, ${[1, -1, -1, 1][i] * 30}, 0], y: [0, ${[1, 1, -1, -1][i] * 30}, 0] }, duration: 0.5, ease: "none" }, 0.4);
      tl.to("#rund-c${i}", { opacity: 0, scale: 0.6, duration: 0.15 }, 1.0);`).join("\n")}
      // the brush strokes become one frame, its corners round off until it is a closed circle; ink turns channel red
      tl.set("#rund-ri", { opacity: 1 }, 0.4); tl.set("#rund-kc", { opacity: 0 }, 0.4);
      tl.to("#rund-rg", { attr: { rx: 98, ry: 105, x: 102, y: 98, width: 196, height: 210 }, duration: 0.7, ease: "power2.inOut" }, 0.45);
      tl.to("#rund-rg", { attr: { x: 97, y: 97, width: 206, height: 206, rx: 103, ry: 103 }, stroke: "${RED}", duration: 0.3, ease: "power2.out" }, 1.15);
      tl.fromTo(["#rund-s0", "#rund-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 1.3);
${twinkle(p, 2, 1.3, f2(d - 1.4))}
${loopKF("#rund-ri", "{ scale: [1, 1.04, 1] }", 1.45, f2(d - 1.55), 0.5)}`));
}

// ================= POINTE: the left half of the pizza and the right half of the red ring slide together into one round whole; a jolt (c14) =================
{
  const p = "pointe";
  const [s, d] = S(p);
  const HRING = SV(400, 400, `<path d="M200 22 A178 178 0 0 1 200 378" fill="none" stroke="${K}" stroke-width="66" stroke-linecap="butt"/><path d="M200 22 A178 178 0 0 1 200 378" fill="none" stroke="${RED}" stroke-width="50"/>
    <path d="M250 60 A140 140 0 0 1 340 160" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/>`);
  scenes.push(scene(p, "Halbe Pizza links und halber roter Kreis rechts fuegen sich zu einem Ganzen", s, d,
    `.pointe-h{position:absolute;left:260px;top:850px;width:520px;height:520px;transform-origin:50% 50%;}`,
    `      <div id="pointe-l" class="pointe-h pointe-stk">${HALF("pointe-l", "L")}</div>
      <div id="pointe-r" class="pointe-h pointe-stk">${HRING}</div>
${SPARKS(p, [[200, 860], [880, 860], [160, 1380]], 52)}`,
    `      tl.fromTo("#pointe-l", { x: -120, scale: 0.9 }, { x: 0, scale: 1, duration: 0.35, ease: "power3.in", immediateRender: true }, 0);
      tl.fromTo("#pointe-r", { x: 120, scale: 0.9 }, { x: 0, scale: 1, duration: 0.35, ease: "power3.in", immediateRender: true }, 0);
      tl.to("#pointe-out", { keyframes: { x: [0, -12, 11, -8, 5, 0], rotation: [0, -1.2, 1, -0.6, 0.3, 0] }, duration: 0.42, ease: "none" }, 0.36);
      tl.fromTo([${[0, 1, 2].map((i) => `"#pointe-s${i}"`).join(", ")}], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}
${loopKF("#pointe-l", "{ scale: [1, 1.03, 1] }", 0.8, f2(d - 0.9), 0.6)}
${loopKF("#pointe-r", "{ scale: [1, 1.03, 1] }", 0.8, f2(d - 0.9), 0.6)}`));
}

// ================= HELD + loop: a "?" with a red hero cape stands on a podium with a star; a comment bubble pops; then the hook picture
// again (c15 + c16) =================
{
  const p = "held";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const POD = SV(440, 240, `<path d="${rr(6, 6, 428, 60, 14)}" fill="${RED}" stroke="${K}" stroke-width="7"/><path d="M30 66 H410 V232 H30 Z" fill="#E9ECF8" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${STAR(220, 150, 58)}" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M50 90 V210" stroke="#fff" stroke-width="8" opacity=".6" stroke-linecap="round"/>`);
  const CAPE = SV(260, 300, `<path d="M70 20 Q130 4 190 20 L250 280 Q200 260 160 290 Q130 266 100 290 Q60 260 10 280 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M100 40 L70 250 M160 40 L190 250" stroke="#B82A2A" stroke-width="6" stroke-linecap="round"/><path d="${ell(130, 22, 64, 14)}" fill="#B82A2A" stroke="${K}" stroke-width="6"/>`);
  const BUB = SV(180, 150, `<path d="M20 10 H160 Q174 10 174 24 V96 Q174 110 160 110 H70 L36 142 L42 110 H20 Q6 110 6 96 V24 Q6 10 20 10 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M36 44 H144 M36 76 H118" stroke="${GREYL}" stroke-width="11" stroke-linecap="round"/>`);
  const hookIds = [`#${p}-pz`, `#${p}-sl`, `#${p}-qm`, `#${p}-s0`, `#${p}-s1`, `#${p}-s2`];
  scenes.push(scene(p, "Fragezeichen mit rotem Heldenumhang auf Siegerpodest, Kommentarblase; Loop", s, d, hookCss(p) + `
     #held-po{${abs(320, 1190, 440, 240)}transform-origin:50% 100%;}
     #held-ca{${abs(410, 880, 260, 300)}transform-origin:50% 5%;}
     #held-qq{${abs(450, 860, 180, 252)}transform-origin:50% 100%;}
     #held-bu{${abs(130, 840, 180, 150)}transform-origin:20% 100%;}`,
    hookBody(p) + `
      <div id="held-ca" class="held-stk">${CAPE}</div>
      <div id="held-po" class="held-stk">${POD}</div>
      <div id="held-qq" class="held-stk">${QM()}</div>
      <div id="held-bu" class="held-stk">${BUB}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#held-po", 0, 0.85, 0.25)}
${pop("#held-qq", 0, 0.7, 0.3, 0, -30)}
      tl.fromTo("#held-ca", { scaleY: 0.4, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.2);
${loopKF("#held-ca", "{ rotation: [0, 4, 0, -4, 0], skewX: [0, 4, 0, -4, 0] }", 0.5, f2(LOOP - 0.6), 0.9)}
${loopKF("#held-qq", "{ y: [0, -12, 0] }", 0.3, f2(LOOP - 0.4), 0.7)}
${popWhole("#held-bu", 0.5, -12, 0)}
${loopKF("#held-bu", "{ rotation: [0, -4, 0, 4, 0] }", 0.75, f2(LOOP - 0.85), 0.9)}
      // loop (${LOOP}): hard switch in one frame - podium, cape, "?" and bubble gone, hook picture in its frame-0 pose
      tl.set(["#held-po", "#held-ca", "#held-qq", "#held-bu"], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}
// ================= background: night blue with a few faint dots and small crosses (never behind the caption block) and a floor =================
{
  const RS = mulberry32(28);
  // no detail behind the caption block (x 0-1080, y 220-1000): nothing between the words
  const SQ = Array.from({ length: 90 }, () => [RS() * 1060 + 10, 30 + RS() * 1540, 6 + RS() * 8, 0.08 + RS() * 0.14, RS()]).filter(([, y]) => !(y > 220 && y < 1000));
  const TWC = SQ.filter((_, i) => i % 5 === 0).slice(0, 8);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1230 0%, #121C46 60%, #18265A 100%); }
    #bg-sq, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-sq" width="1080" height="1920" viewBox="0 0 1080 1920">
${SQ.map(([x, y, r, o, k], i) => { const id = TWC.includes(SQ[i]) ? ` id="bg-t${TWC.indexOf(SQ[i])}"` : "";
    return k < 0.5 ? `      <path${id} d="M${f1(x - r)} ${f1(y)} H${f1(x + r)} M${f1(x)} ${f1(y - r)} V${f1(y + r)}" stroke="#7F95D6" stroke-width="3" stroke-linecap="round" opacity="${f2(o)}"/>`
      : `      <circle${id} cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.45)}" fill="${i % 3 === 0 ? "#FFD23F" : "#7F95D6"}" opacity="${f2(o)}"/>`; }).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1590 H1080 V1920 H0 Z" fill="#1A2350"/>
      <path d="M0 1590 H1080" stroke="#3A4A8E" stroke-width="6"/>
      <path d="${[1660, 1750, 1850].map((y) => `M0 ${y} H1080`).join(" ")} ${[120, 360, 600, 840].map((x) => `M${x} 1590 L${x - 60 + (x - 540) * 0.3} 1920`).join(" ")}" stroke="#222C5E" stroke-width="5"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // a few marks glow softly: whole periods over the film, so the last frame leads straight back into frame 0
${TWC.map((_, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(TWC[i][3])} }, { opacity: ${f2(TWC[i][3] * 2.2)}, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit,
// "Februar 1637", stay together). "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption
// word (not in the 6-word limit), but its words count for the reading time.
// Fixed word gap: ONE source - every word box has GAPW/2 margins (each word is an inline-block, no text spaces between word boxes;
// "~" is a box of exactly GAPW). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
const HOOKW = ["#1980", "/", "Pac-Man", "ist", "/", "eine", "*PIZZA?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Ein", "Spiel-Erfinder", "/", "in", "*JAPAN."] },
  { id: "c03", words: ["Thema", "des", "Spiels:", "/", "*ESSEN."] },
  { id: "c04", words: ["Er", "isst", "eine", "/", "ganze", "*PIZZA."] },
  { id: "c05", words: ["Ein", "Stück", "fehlt:", "/", "*IDEE!"] },
  { id: "c06", words: ["Und", "der", "Name?", "/", "*JAPANISCH!"] },
  { id: "c07", words: ["„Paku", "paku“:", "/", "Mund", "auf,", "/", "Mund", "*ZU."] },
  { id: "c08", words: ["Zuerst", "hieß", "er", "/", "*PUCK-MAN."] },
  { id: "c09", words: ["#1986", "/", "Doch", "der", "/", "Erfinder", "sagt:"] },
  { id: "c10", words: ["Die", "Pizza-Story?", "/", "!HALB", "wahr!"], shake: "y" },
  { id: "c11", words: ["Die", "andere", "Hälfte:", "/", "ein", "*ZEICHEN!"] },
  { id: "c12", words: ["Das", "Zeichen", "heißt", "/", "*‚MUND‘."] },
  { id: "c13", words: ["Er", "macht", "das", "/", "Eckige", "*RUND."] },
  { id: "c14", words: ["Halb", "Pizza,", "/", "halb", "!MUND!"], shake: "y" },
  { id: "c15", words: ["Welches", "Essen", "/", "wäre", "dein", "*HELD?"], hard: true },
  { id: "c16", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const GAPW = 28; // the one fixed word gap (px) between word boxes
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut; the old caption's exit ends 0.07 s before its cut,
// so the frame where the new word starts shows only the fading old one and the next frame only the new one (never both, never empty).
const LEAD = 0.1;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, `<span class="sp" style="display:inline-block;width:${GAPW}px;"></span>`);
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr"${i ? ` style="margin:0 ${GAPW / 2}px 12px"` : ""}>${esc(w.slice(1))}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    let txt = k ? w.slice(1) : w, size = "";
    const m = txt.match(/^\{(\d+)\}(.*)$/);
    if (m) { size = ` style="font-size:${m[1]}px"`; txt = m[2]; }
    return `<span id="${c.id}-o${i}" class="${cls}"${size}><span id="${c.id}-w${i}" class="g">${esc(txt)}</span></span>`;
  });
  const inner = spans.join(""); // no text spaces between the word boxes: the margin of .w is the only word gap
  const cs = c.still || c.loop ? c.s : f2(c.s - LEAD), cd = f2(c.e - cs);
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${cs}" data-duration="${cd}" data-track-index="${track}" data-layout-allow-overlap>${inner}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") {
      bw += w.slice(1).split(/[ ~]/).length;
      if (!c.still && !c.loop) { const at = f2(c.s - LEAD); capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${at});\n`; full = Math.max(full, at + KD); n++; }
      return;
    }
    wc += w.split("~").length;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s - LEAD + n * STG);
    n++;
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      if (c.shake === "y") capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { y: [0, -14, 8, -4, 0] }, duration: 0.4, ease: "none" }, ${f2(at + 0.28)});\n`;
      full = Math.max(full, at + KD);
    } else {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: ${PD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 26 }, { y: 0, duration: ${PD}, ease: "back.out(1.6)" }, ${at});\n`;
      full = Math.max(full, at + PD);
    }
  });
  if (wc > 6) throw new Error(c.id + " has more than 6 words");
  if (c.loop) { report.push(`${c.id} loop copy of c01, complete @${full.toFixed(2)} (end ${c.e})`); if (full > DUR - 0.1) throw new Error("loop caption not complete before the end"); continue; }
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.07);
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 200); // punchline size: the largest type in the film
const BODY = +(process.env.BODY || 88);
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: ${BODY}px; line-height: 1.12; color: #fff; letter-spacing: 0.015em; word-spacing: 0; }
    .w { display: inline-block; margin: 0 ${GAPW / 2}px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .g { display: inline-block; white-space: nowrap; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
    .yr { display: inline-block; margin: 0 0 22px; padding: 12px 30px 14px; border: 7px solid ${K}; border-radius: 24px; background: ${RED}; vertical-align: middle;
      font-family: 'Lilita One'; font-weight: 400; font-size: 80px; line-height: 1.0; letter-spacing: 0.02em; word-spacing: 0; color: #fff;
      -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; box-shadow: 0 10px 0 rgba(5,8,20,.55); }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: ${PT}px; line-height: 1.0; letter-spacing: 0.01em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 12px 0 #050814; }
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${capHtml}  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
${capJs}      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`);

// ================= Klotz (rig from Folge 1-27 at his usual place; gag: he guards ONE tulip bulb in a mini safe; at the end he bites a
// "bulb" from the safe - a kitchen onion - and gets tears in his wide-open eyes) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // guarding his safe: pupils to the safe (left/down), brows a little lowered at the inner ends (determined), small mouth, eyes open
  guard:      { eye: 1.06, ps: 1.0, px: -18, py: 8, bL: -10, bR: -10, tL: 8, tR: 8, mx: 0.35, my: 0.25, g: 0, aR: -30, aL: 45 },
  // worried: brows' inner ends up, a small "o", eyes wide open
  worried:    { eye: 1.1, ps: 0.8, px: -10, py: 2, bL: -16, bR: -16, tL: -14, tR: -14, mx: 0.45, my: 0.55, g: 0, aR: -45, aL: 30 },
  // relieved: soft grin, relaxed brows
  relieved:   { eye: 1.04, ps: 1, px: 0, py: -4, bL: -10, bR: -10, tL: -6, tR: -6, mx: 0, my: 0, g: 1, gs: 0.85, aR: -30, aL: 30 },
  // hungry: looks at the "bulb" in his right hand, mouth open
  hungry:     { eye: 1.08, ps: 1.0, px: 14, py: 4, bL: -14, bR: -14, tL: -2, tR: -2, mx: 0.8, my: 0.9, g: 0, aR: -50, aL: 30 },
  // teary: brows' inner ends up, a frown, eyes WIDE open (wet), tears run
  teary:      { eye: 1.1, ps: 0.85, px: 0, py: 6, bL: -16, bR: -16, tL: -16, tR: -16, mx: 0, my: 0, g: 0, fr: 1, aR: -50, aL: 30 },
};
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
let kJs = "";
let prevAR = null;
const setMood = (m, t, dur, hold = false) => {
  const p = { ...M[m], ...(hold ? { aL: 60 } : {}) };
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g || p.fr ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
      tl.to("#k-frown", { opacity: ${p.fr ? 1 : 0}, ${o} }, ${t});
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
      tl.set("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g || p.fr ? 0 : 1} }, ${t});
      tl.set("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g} }, ${t});
      tl.set("#k-frown", { opacity: ${p.fr ? 1 : 0} }, ${t});
      tl.set("#k-armL", { rotation: ${p.aL} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};

// eyes always open: no mood closes the lids.
Object.assign(M, {
  // reaching for the slice at his left side: pupils left/down, mouth open, left arm up
  reach:  { eye: 1.08, ps: 0.9, px: -18, py: 10, bL: -14, bR: -14, tL: -2, tR: -2, mx: 0.7, my: 0.8, g: 0, aR: -30, aL: 80 },
  // munching: a small grin, looking at the slice in his right hand
  munch:  { eye: 1.04, ps: 1, px: 10, py: 2, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aR: -50, aL: 35 },
});
const LOOPK = C.c16[0];
const SLIP_T = f2(C.c05[0] + 0.45);     // a pizza slice pops up on the floor at his left side ...
const REACH_T = f2(SLIP_T + 0.35);      // ... he reaches for it ...
const SLIDE_T = f2(REACH_T + 0.3);      // ... it slips away to the left and falls out of the picture
const CATCH_T = f2(C.c14[0] + 0.3);     // punchline: the slice bounces back up from below - he catches it in his right hand
const BITE_T = f2(CATCH_T + 0.75);      // he bites it: tomato sauce beard
const OFF_T = f2(LOOPK - 0.62);         // soft loop end: the slice falls out of the picture ...
const SOFT_T = f2(LOOPK - 0.5);         // ... the beard fades, his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "wow"], [C.c04[0], "hungry"], [C.c05[0], "look"], [REACH_T, "reach"], [f2(SLIDE_T + 0.15), "worried"],
  [C.c06[0], "curious"], [C.c07[0], "surprised"], [C.c08[0], "impressed"], [C.c09[0], "look"], [C.c10[0], "shock"], [C.c11[0], "curious"],
  [C.c12[0], "wow"], [C.c13[0], "impressed"], [C.c14[0], "look"], [CATCH_T, "hungry"], [f2(BITE_T + 0.2), "munch"], [C.c15[0], "happy"],
  [SOFT_T, "shock"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { SLIP_T, REACH_T, SLIDE_T, CATCH_T, BITE_T, OFF_T, SOFT_T, LOOPK,
  PLATE_TIMES: [f2(SLIP_T + 0.3), f2(BITE_T + 0.4)],
  EXEMPT: { "k-slice": [[CATCH_T, LOOPK]] } };

// the slice prop (pizza coordinates, tip to the left = towards his mouth when he holds it) with a bite mask at the tip
const KSA0 = -22.5, KSA1 = 22.5;
const KBITE = [[206, 200, 30], [214, 184, 22], [214, 216, 22]];
const KSLICE = SLICE("k-sl", KSA0, KSA1, `<mask id="k-sl-mk" maskUnits="userSpaceOnUse" x="150" y="100" width="300" height="200"><path d="M150 100 H450 V300 H150 Z" fill="#fff"/>${KBITE.map(([x, y], i) => `<circle id="k-sl-m${i}" cx="${x}" cy="${y}" r="0" fill="#000"/>`).join("")}</mask>`, "k-sl-mk");
const [, , KSW, KSH] = wedgeBox(KSA0, KSA1);
const KS_W = 124, KS_H = f1((124 * KSH) / KSW);
// the tomato sauce beard (in Klotz's body svg, under his mouth)
const BEARD = `<g id="k-beard" opacity="0"><path d="M108 258 Q150 282 192 258 Q198 278 182 288 Q178 306 166 298 Q156 312 146 300 Q132 310 126 294 Q104 284 108 258 Z" fill="#D9362B" stroke="#7A1410" stroke-width="4" stroke-linejoin="round"/>
    <path d="M128 272 Q150 282 172 272" fill="none" stroke="#FF6A5A" stroke-width="5" stroke-linecap="round"/></g>
  `;
const klotzSvg29 = klotzSvg.replace('<g id="k-tears"', BEARD + '<g id="k-tears"');

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-puff", { svgOrigin: "200 232", opacity: 0, scale: 0.5, x: 0 });
      gsap.set("#k-beard", { svgOrigin: "150 280", opacity: 0, scale: 1 });
      gsap.set(["#k-wetL", "#k-wetR"], { opacity: 0 }); gsap.set("#k-tears", { opacity: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set(["#k-footL", "#k-footR"], { y: 0 });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set("#k-slice", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, transformOrigin: "50% 50%" });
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
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22, false);
}
kJs += `      // GAG 1 (${SLIP_T}): a pizza slice pops up on the floor at his left side; (${REACH_T}) he leans and reaches for it;
      // (${SLIDE_T}) it slips away to the left and falls down out of the picture
      tl.fromTo("#k-slice", { opacity: 0, scale: 0.6, x: 0, y: 0, rotation: 0 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: false }, ${SLIP_T});
      tl.to("#k-sq", { keyframes: { rotation: [0, -5, -5, 0] }, duration: 0.75, ease: "none" }, ${REACH_T});
      tl.to("#k-slice", { x: -60, rotation: -12, duration: 0.22, ease: "power2.out" }, ${SLIDE_T});
      tl.to("#k-slice", { y: 440, rotation: -110, duration: 0.45, ease: "power2.in" }, ${f2(SLIDE_T + 0.24)});
      tl.set("#k-slice", { opacity: 0, x: 0, y: 0, rotation: 0 }, ${f2(SLIDE_T + 0.72)});
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(SLIDE_T + 0.3)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(SLIDE_T + 1.0)});
      tl.set("#k-sweat", { y: 0, scale: 0 }, ${f2(SLIDE_T + 1.65)});
      // GAG 2 (${CATCH_T}): the slice bounces back up from below the picture in an arc - he catches it in his right hand
      tl.set("#k-slice", { opacity: 1, x: 40, y: 440, rotation: 140, scale: 1 }, ${CATCH_T});
      tl.to("#k-slice", { keyframes: { x: [40, 190, 330], y: [440, -150, -24], rotation: [140, 50, 0] }, duration: 0.5, ease: "none" }, ${CATCH_T});
      tl.to("#k-sq", { keyframes: { y: [0, -20, 0] }, duration: 0.3, ease: "none" }, ${f2(CATCH_T + 0.35)});
      // (${BITE_T}) he bites: the slice goes to his mouth, a chomp, the tip is gone and a tomato sauce beard appears
      tl.to("#k-slice", { keyframes: { x: [330, 296, 296, 330] }, duration: 0.4, ease: "none" }, ${f2(BITE_T - 0.12)});
      tl.to("#k-mouth", { keyframes: { scaleY: [0.9, 0.15, 0.9, 0.2] }, duration: 0.24, ease: "none" }, ${f2(BITE_T - 0.06)});
${KBITE.map(([, , r], i) => `      tl.to("#k-sl-m${i}", { attr: { r: ${r} }, duration: 0.08, ease: "power2.out" }, ${BITE_T});`).join("\n")}
      tl.fromTo("#k-beard", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(BITE_T + 0.08)});
      // soft loop end: (${OFF_T}) the slice falls out of the picture at the bottom; (${SOFT_T}) the beard fades, frame-0 face
      tl.to("#k-slice", { keyframes: { y: [-24, -50, 440], x: [330, 320, 300], rotation: [0, -30, -160] }, duration: 0.45, ease: "power1.in" }, ${OFF_T});
      tl.to("#k-beard", { opacity: 0, duration: 0.3 }, ${SOFT_T});
      // loop (${LOOPK}): no props; frame-0 amazed pose - the face already eased there from ${SOFT_T}; this frame only pins it
      tl.set("#k-slice", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set([${KBITE.map((_, i) => `"#k-sl-m${i}"`).join(", ")}], { attr: { r: 0 } }, ${LOOPK});
      tl.set("#k-beard", { opacity: 0, scale: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK}); tl.set("#k-puff", { opacity: 0, scale: 0.5, x: 0 }, ${LOOPK});
      tl.set(["#k-footL", "#k-footR"], { y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The slice prop is inside his squash layer (it moves with him):
       on the floor at his left side x 510-634 / y 1670-1766; in his right hand (x + 330, y - 24) x 840-964. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-slice { left: -190px; top: ${f1(286 - KS_H)}px; width: ${KS_W}px; height: ${KS_H}px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg29}
      </div>
      <div id="k-slice" class="k-prop">${KSLICE}</div>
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
  [0.0, "impact", 0.2], [0.3, "boing", 0.14], [0.35, "chime", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop1", 0.2], [c("c02") + 0.3, "pencil", 0.22], [c("c02") + 0.95, "pencil", 0.2], [c("c02") + 1.4, "pencil", 0.18],
  [c("c03"), "pop2", 0.22], [c("c03") + 0.08, "clink", 0.12], [c("c03") + 0.55, "ping", 0.26], [c("c03") + 0.6, "glow", 0.1],
  [c("c04") - 0.05, "whoosh2", 0.2], [c("c04"), "pop1", 0.18], [c("c04") + 0.4, "box", 0.32], [c("c04") + 0.75, "steam", 0.12],
  [c("c05"), "pop2", 0.2], [c("c05") + 0.45, "slide", 0.14], [c("c05") + 0.95, "ping", 0.26], [SLIP_T, "plopp", 0.2], [SLIDE_T, "slide", 0.22], [SLIDE_T + 0.24, "fall", 0.1],
  [c("c06"), "pop1", 0.2], [c("c06") + 0.4, "boing", 0.1], [c("c06") + 0.55, "hop", 0.1],
  [c("c07"), "pop2", 0.2], ...[0.7, 1.1, 1.5, 1.9, 2.3].map((x, i) => [c("c07") + x, "plopp", i % 2 ? 0.1 : 0.13]),
  [c("c08"), "paper", 0.2], [c("c08") + 0.75, "whoosh1", 0.14], [c("c08") + 1.0, "pop2", 0.2],
  [c("c09"), "paper", 0.22], [c("c09") + 0.2, "pop1", 0.16], [c("c09") + 0.7, "pop2", 0.18],
  [c("c10") - 0.05, "whoosh1", 0.2], [c("c10") + 0.55, "impact", 0.2], [c("c10") + 0.6, "boing", 0.1], [c("c10") + 0.62, "sparkle", 0.12],
  [c("c11"), "pop2", 0.2], [c("c11") + 0.3, "brush", 0.2], [c("c11") + 0.68, "brush", 0.2], [c("c11") + 1.18, "brush", 0.18],
  [c("c12"), "pop1", 0.2], [c("c12") + 0.35, "pop2", 0.18], [c("c12") + 0.9, "plopp", 0.12],
  [c("c13"), "pop1", 0.18], [c("c13") + 0.45, "grow", 0.2], [c("c13") + 1.2, "shine", 0.12], [c("c13") + 1.3, "ping", 0.14],
  [PUNCH_T - 0.05, "whoosh1", 0.22], [PUNCH_T + 0.36, "impact", 0.24], [PUNCH_T + 0.38, "thump", 0.16], [PUNCH_T + 0.5, "sparkle", 0.14],
  [CATCH_T, "jump", 0.14], [BITE_T, "crunch", 0.34], [PUNCH_T + 1.5, "cheer", 0.16],
  [c("c15"), "pop2", 0.22], [c("c15") + 0.25, "flutter", 0.12], [c("c15") + 0.5, "pop1", 0.16],
  [OFF_T + 0.1, "fall", 0.1], [LOOPK - 0.15, "whoosh2", 0.24], [LOOPK, "impact", 0.18], [LOOPK + 0.3, "boing", 0.12],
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
