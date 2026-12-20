// Generator for Folge 34 "Der Teddybaer und der Praesident" (Staffel 4): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-33 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, numbers with a 16 px outline, plates appear as a whole and leave (>= 6 frames)
// before the next caption, Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop,
// every new scene is visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and
// every plate) is gone just before, no background detail behind the caption block.
// New in Folge 34 (all own flat drawings): three backgrounds (a southern swamp forest with moss trees and mist, a Brooklyn street at
// dusk, a German fair hall with timber framing); a silhouette with a campaign hat and a moustache hint (no portrait); a cute black bear
// (unhurt, a loose rope); binoculars view of an empty clearing; a red stop hand; a tipping balance; an own sepia newspaper page with an
// own line drawing (bear cub and a hat, drawn by a pen); a shop window with an awning and a sign; needle and thread sewing a light-brown
// plush bear (seams, button eyes); a name tag THEODORE -> TEDDY; a timber-framed fair hall; a fair stand with a jointed plush bear;
// an order slip with a rubber stamp; stacking crates; mini teddies.
// Klotz gag: when the bear appears he hides behind his own little sign (both hands on its edges, eyes peeking over it) and drops it
// when Roosevelt says no; while the plush bear is sewn he gets a mini teddy and cuddles it; at "3.000 STUECK!" mini teddies rain around
// him; before the loop his teddy falls out of the picture.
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
const PL = "#D9A066", PLD = "#A86F3C", PLL = "#F4D3A4", BTN = "#1E1410";                    // plush bear (light brown, seams, buttons)
const BK = "#2B2A35", BKD = "#1A1922", BKL = "#4A4860", BM = "#C99B6B", BML = "#E3C095";   // the real black bear (dark)
const SIL = "#34407A", SILD = "#283466", SILL = "#56649E";                                  // silhouette
const SEP = "#E9D6AE", SEPD = "#C2A06A", INK = "#4A3420";                                  // sepia paper, brown ink
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const TIM = "#5A3A20", WALL = "#F3E3C0", ROOF = "#B5462E", ROOFD = "#8A3020";             // timber framing
const ROPE = "#D8B36A", ROPED = "#9C7A36";
const GLASS = "#9FD3F0", GREEN = "#3FD17A", GREEND = "#239A55", MOSS = "#7F9A6A";
const SKIN = "#F2C9A0", SKIND = "#C9946A", CUFF = "#F4F1E8";
const STEEL = "#D7DEEA", STEELD = "#8D98AE";
const CREAMD = "#E9D9B8";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.7], ["c02", 2.3], ["c03", 2.1], ["c04", 2.3], ["c05", 2.1], ["c06", 2.1], ["c07", 2.1], ["c08", 2.3], ["c09", 2.3],
  ["c10", 2.3], ["c11", 2.3], ["c12", 2.7], ["c13", 2.2], ["c14", 2.3], ["c15", 2.8], ["c16", 2.7], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, jagd: C.c02, keinen: C.c03, fest: C.c04, zoegern: C.c05, nein: C.c06, unfair: C.c07, karikatur: C.c08, laden: C.c09,
  naehen: C.c10, schild: C.c11, name: C.c12, messe: C.c13, stand: C.c14, bestellt: C.c15, frage: [C.c16[0], DUR],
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
const pp = (a, r, c = 200) => [f1(c + r * Math.cos((a * Math.PI) / 180)), f1(c + r * Math.sin((a * Math.PI) / 180))];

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
// a plate leaves over 6+ frames (0.2 s) before the next caption's first word (that starts 0.1 s before the cut): gone at d - 0.27,
// the scene stays (no empty frame)
const plateOut = (sel, d) => `      tl.to("${sel}", { scale: 0.6, opacity: 0, duration: 0.2, ease: "power2.in" }, ${f2(d - 0.47)});`;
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

// ================= own drawings (Folge 34) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// consecutive fromTo segments along a list of states (no keyframe tweens: cold seeks stay exact)
const seq = (sel, P, t0, d, ease = "none") => { const n = P.length - 1, sd = d / n; let o = "";
  const js = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${js(P[k])}, { ...${js(P[k + 1])}, duration: ${f2(sd)}, ease: "${ease}", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };

// --- a big question mark (viewBox 100 x 140) ---
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
// --- an exclamation mark (viewBox 60 x 140) ---
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
// --- a heart (viewBox 100 x 90) ---
const HEART = (col = RED) => SV(100, 90, `<path d="M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 22 Q28 14 36 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);

// --- the PLUSH bear (viewBox 300 x 370): light brown, sitting, front view; dashed seams, button eyes with two holes, a stitched nose
// and mouth, a lighter belly and muzzle. Groups: <p>-hd head, <p>-bd body, <p>-aL/<p>-aR arms (shoulder pivots 84 206 / 216 206),
// <p>-lL/<p>-lR legs, <p>-eL/<p>-eR ears, <p>-bt buttons. Options: joint (round joint discs at shoulders and hips: movable arms and
// legs), bow (a red bow at the neck) ---
const SEAM = `fill="none" stroke="${PLD}" stroke-width="4.5" stroke-dasharray="9 7" stroke-linecap="round"`;
const PLUSH = (p, o = {}) => {
  const jt = (x, y) => (o.joint ? `<path d="${circ(x, y, 14)}" fill="${PLL}" stroke="${PLD}" stroke-width="4"/><path d="M${x - 6} ${y} H${x + 6} M${x} ${y - 6} V${y + 6}" stroke="${PLD}" stroke-width="3.5" stroke-linecap="round"/>` : "");
  const leg = (id, cx) => `<g id="${p}-${id}"><path d="${ell(cx, 324, 46, 36)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${ell(cx + (cx < 150 ? -6 : 6), 334, 25, 19)}" fill="${PLL}" stroke="${PLD}" stroke-width="3"/>${jt(cx + (cx < 150 ? 8 : -8), 300)}</g>`;
  const arm = (id, cx, rot, sx) => `<g id="${p}-${id}"><path d="${ell(cx, 240, 29, 52)}" transform="rotate(${rot} ${cx} 240)" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${ell(cx + (cx < 150 ? -6 : 6), 274, 15, 12)}" fill="${PLL}"/><path d="M${sx} 214 Q${cx} 236 ${cx + (cx < 150 ? -4 : 4)} 262" ${SEAM}/>${jt(sx, 208)}</g>`;
  const ear = (id, cx) => `<g id="${p}-${id}"><path d="${circ(cx, 66, 35)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${circ(cx + (cx < 150 ? 5 : -5), 70, 18)}" fill="${PLL}"/></g>`;
  const btn = (cx) => `<path d="${circ(cx, 108, 15)}" fill="${BTN}" stroke="#000" stroke-width="3"/><path d="${circ(cx - 4.5, 108, 2.8)} ${circ(cx + 4.5, 108, 2.8)}" fill="#7A5638"/><path d="M${cx - 9} 101 Q${cx - 5} 96 ${cx + 1} 96" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  return SV(300, 370, `${leg("lL", 96)}${leg("lR", 204)}
  <g id="${p}-bd"><path d="${ell(150, 256, 92, 84)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="${ell(150, 266, 56, 54)}" fill="${PLL}"/><path d="M150 210 V316" ${SEAM}/></g>
  ${arm("aL", 72, 26, 86)}${arm("aR", 228, -26, 214)}
  ${o.bow ? `<g id="${p}-bw"><path d="M150 200 L108 180 L112 222 Z M150 200 L192 180 L188 222 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(150, 201, 13)}" fill="#E02E2E" stroke="${K}" stroke-width="6"/></g>` : ""}
  <g id="${p}-hd">${ear("eL", 82)}${ear("eR", 218)}
    <path d="${ell(150, 120, 98, 84)}" fill="${PL}" stroke="${K}" stroke-width="7"/><path d="M150 38 V80" ${SEAM}/>
    <path d="${ell(150, 152, 46, 33)}" fill="${PLL}" stroke="${PLD}" stroke-width="4"/>
    <path d="M133 137 Q150 128 167 137 Q161 153 150 155 Q139 153 133 137 Z" fill="${BTN}"/>
    <path d="M150 155 V165 M150 165 Q140 175 130 167 M150 165 Q160 175 170 167" fill="none" stroke="${BTN}" stroke-width="4.5" stroke-linecap="round"/>
    <g id="${p}-bt">${btn(112)}${btn(188)}</g></g>`);
};

// --- the REAL black bear (viewBox 360 x 340): dark fur, a tan muzzle, round ears, natural eyes with whites and highlights (no seams,
// no buttons), sitting. Faces: <p>-fw worried (brows up in the middle, small o mouth), <p>-fr relieved (happy closed eyes, smile).
// <p>-hd head group. Unhurt and cute. ---
const BEAR = (p, face = "w") => SV(360, 340, `<path d="${ell(110, 314, 54, 26)}" fill="${BKD}" stroke="${K}" stroke-width="7"/><path d="${ell(250, 314, 54, 26)}" fill="${BKD}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(100, 318, 22, 12)} ${ell(260, 318, 22, 12)}" fill="${BM}" opacity=".7"/>
  <path d="${ell(180, 248, 116, 90)}" fill="${BK}" stroke="${K}" stroke-width="7"/><path d="${ell(180, 262, 62, 56)}" fill="${BKL}" opacity=".55"/>
  <path d="${ell(126, 298, 32, 23)}" fill="${BKD}" stroke="${K}" stroke-width="6"/><path d="${ell(234, 298, 32, 23)}" fill="${BKD}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="${circ(88, 60, 32)}" fill="${BK}" stroke="${K}" stroke-width="7"/><path d="${circ(272, 60, 32)}" fill="${BK}" stroke="${K}" stroke-width="7"/>
    <path d="${circ(92, 64, 15)} ${circ(268, 64, 15)}" fill="${BKL}"/>
    <path d="${ell(180, 122, 108, 88)}" fill="${BK}" stroke="${K}" stroke-width="7"/><path d="M110 70 Q130 52 160 50" fill="none" stroke="${BKL}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    <path d="${ell(180, 162, 52, 38)}" fill="${BM}" stroke="${K}" stroke-width="5"/><path d="${ell(180, 172, 30, 14)}" fill="${BML}" opacity=".6"/>
    <path d="${ell(180, 143, 22, 15)}" fill="#0B0B10"/><path d="M170 138 Q176 134 183 135" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>
    <g id="${p}-fw"${face === "w" ? "" : ` opacity="0"`}><path d="${ell(136, 110, 15, 18)} ${ell(224, 110, 15, 18)}" fill="#fff" stroke="${K}" stroke-width="4"/>
      <path d="${circ(140, 114, 9)} ${circ(220, 114, 9)}" fill="#0B0B10"/><path d="${circ(143, 110, 3.5)} ${circ(223, 110, 3.5)}" fill="#fff"/>
      <path d="M116 86 L152 76 M244 86 L208 76" fill="none" stroke="${BKL}" stroke-width="7" stroke-linecap="round"/>
      <path d="${ell(180, 180, 9, 10)}" fill="#3A0A0A" stroke="${K}" stroke-width="3"/></g>
    <g id="${p}-fr"${face === "r" ? "" : ` opacity="0"`}><path d="M120 114 Q136 98 152 114 M208 114 Q224 98 240 114" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <path d="M156 174 Q180 196 204 174" fill="#3A0A0A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      <path d="${ell(112, 146, 14, 8)} ${ell(248, 146, 14, 8)}" fill="#FF7A8A" opacity=".55"/></g></g>`);

// --- the silhouette (viewBox 400 x 520), profile to the right: campaign hat with a dent and a band, nose, a moustache hint, a pince-nez
// hint, shoulders. Flat navy with outline (no portrait). Options: bino (arm up, binoculars at the eyes), chin (hand at the chin) ---
const SILH = (p, o = {}) => SV(400, 520, `<path d="M20 520 C24 430 96 392 170 380 L258 380 C330 392 384 430 392 520 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M214 384 L190 450 M214 384 L238 450" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(178, 300, 72, 96, 20)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="M214 166 C262 166 290 198 293 236 L318 280 L292 290 C290 322 262 348 214 348 C168 348 134 306 134 256 C134 206 168 166 214 166 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${ell(194, 262, 12, 19)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
    <path d="M258 298 C276 286 304 292 318 306 C304 320 278 314 258 312 Z" fill="${SILL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${o.bino ? "" : `<path d="${circ(262, 236, 14)}" fill="none" stroke="${SILL}" stroke-width="4"/><path d="M248 236 L200 244" stroke="${SILL}" stroke-width="3"/>`}
    <path d="M132 180 C128 112 168 76 214 76 C260 76 298 112 294 180 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M214 80 V116" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M138 160 H290" stroke="${SILL}" stroke-width="10"/>
    <path d="${ell(214, 180, 140, 22)}" fill="${SILD}" stroke="${K}" stroke-width="6"/></g>
  ${o.bino ? `<g id="${p}-ar">${outl("M120 470 C170 430 230 360 262 290", SILD, 42, 10)}<path d="${circ(266, 276, 26)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>
    <path d="${rr(266, 208, 70, 30, 12)}" fill="#202434" stroke="${K}" stroke-width="6"/><path d="${rr(266, 244, 70, 30, 12)}" fill="#202434" stroke="${K}" stroke-width="6"/>
    <path d="${ell(336, 223, 6, 13)} ${ell(336, 259, 6, 13)}" fill="${GLASS}" stroke="${K}" stroke-width="4"/></g>` : ""}
  ${o.chin ? `<g id="${p}-ar">${outl("M110 486 C170 470 236 420 262 352", SILD, 42, 10)}<path d="${circ(268, 340, 26)}" fill="${SILL}" stroke="${K}" stroke-width="6"/><path d="M276 318 Q290 300 286 286" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M276 318 Q290 300 286 286" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/></g>` : ""}`);

// --- a swamp tree trunk (viewBox 160 x 720) with bark lines, a side branch and hanging moss ---
const TRUNK = (p) => SV(160, 720, `<path d="M40 720 C52 520 58 260 50 40 Q80 20 112 40 C104 260 110 520 128 720 Z" fill="#5A4636" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M66 120 C70 220 62 300 70 400 M90 200 C94 300 86 420 96 560 M74 470 C76 540 72 600 80 680" fill="none" stroke="#3E2F24" stroke-width="6" stroke-linecap="round"/>
  ${outl("M106 120 C130 104 146 96 158 98", "#5A4636", 16, 10)}
  <g id="${p}-ms"><path d="M112 112 C116 150 108 180 114 214 M126 106 C132 140 124 170 130 196 M140 100 C146 130 140 150 146 176 M58 40 C56 80 64 110 58 150 M74 36 C76 64 70 90 74 120" fill="none" stroke="${MOSS}" stroke-width="7" stroke-linecap="round"/></g>`);

// --- a loose rope (viewBox 460 x 180): a loop around the trunk at the left (x 10-150), a knot, a long sagging slack line and a wide,
// loose loop that hangs low in front of the bear (x 210-450). Nothing is tight. ---
const ROPEG = () => { const d1 = "M14 38 Q80 64 146 38", d2 = "M146 40 C180 150 214 160 236 112", d3 = "M226 96 C250 170 420 176 446 96";
  const tw = (d) => `<path d="${d}" fill="none" stroke="${ROPED}" stroke-width="10" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  return SV(460, 180, `${outl(d1, ROPE, 12, 8)}${tw(d1)}${outl(d2, ROPE, 12, 8)}${tw(d2)}${outl(d3, ROPE, 12, 8)}${tw(d3)}<path d="${circ(146, 40, 13)}" fill="${ROPE}" stroke="${K}" stroke-width="6"/>`); };

// --- binoculars view (viewBox 820 x 520): two overlapping round views onto an empty clearing; <p>-pan pans the landscape ---
const BINOV = (p) => SV(820, 520, `<defs><clipPath id="${p}-cp"><path d="${circ(290, 260, 228)} ${circ(530, 260, 228)}"/></clipPath></defs>
  <path d="${circ(290, 260, 228)}" fill="none" stroke="${K}" stroke-width="30"/><path d="${circ(530, 260, 228)}" fill="none" stroke="${K}" stroke-width="30"/>
  <path d="${circ(290, 260, 228)}" fill="none" stroke="#C9D3E6" stroke-width="12"/><path d="${circ(530, 260, 228)}" fill="none" stroke="#C9D3E6" stroke-width="12"/>
  <g clip-path="url(#${p}-cp)"><rect x="0" y="0" width="820" height="520" fill="#BFE0D8"/>
    <g id="${p}-pan"><path d="M-200 300 C-60 250 60 270 180 240 C320 210 460 250 600 236 C740 222 860 250 1020 240 V520 H-200 Z" fill="#6E9A5A"/>
      <path d="${ell(-60, 230, 90, 60)} ${ell(60, 214, 80, 70)} ${ell(700, 210, 90, 64)} ${ell(830, 226, 80, 54)}" fill="#4F7A48"/>
      <path d="M-200 360 C0 340 200 356 420 344 C620 334 820 352 1020 340 V520 H-200 Z" fill="#8DBA66"/>
      <path d="M300 404 L304 348 H352 L356 404 Z" fill="#8A6440" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${ell(328, 348, 26, 8)}" fill="#C9A06A" stroke="${K}" stroke-width="5"/>
      <path d="M520 420 l8 -26 l8 24 l10 -30 l6 32 Z M140 430 l8 -26 l8 24 l10 -30 l6 32 Z M760 410 l8 -26 l8 24 l10 -30 l6 32 Z" fill="#5E8E46" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      <path d="${circ(220, 440, 7)} ${circ(620, 452, 7)} ${circ(440, 470, 6)}" fill="#FFD23F"/></g>
    <rect x="0" y="0" width="820" height="520" fill="#fff" opacity=".08"/></g>
  <path d="M120 120 Q160 70 220 58" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>`);

// --- a red stop sign with a raised white hand (viewBox 400 x 400) ---
const STOPH = () => SV(400, 400, `<path d="${circ(200, 200, 186)}" fill="${RED}" stroke="${K}" stroke-width="10"/><path d="${circ(200, 200, 162)}" fill="none" stroke="#fff" stroke-width="9"/>
  <g stroke="${K}" stroke-width="7" stroke-linejoin="round" fill="#fff">
  <path d="${rr(126, 92, 34, 130, 17)}"/><path d="${rr(166, 72, 34, 150, 17)}"/><path d="${rr(206, 78, 34, 144, 17)}"/><path d="${rr(246, 102, 32, 120, 16)}"/>
  <path d="M120 190 C104 168 80 160 72 176 C66 190 96 226 112 262 C126 296 160 318 206 318 C258 318 282 284 282 236 V196 H120 Z"/></g>
  <path d="M130 200 H276" stroke="#fff" stroke-width="12"/><path d="M150 252 Q200 270 250 252" fill="none" stroke="#C9D3E6" stroke-width="6" stroke-linecap="round"/>`);
// --- a relief puff (viewBox 160 x 110) ---
const PUFF = () => SV(160, 110, `<path d="M30 70 C10 70 8 42 30 40 C34 16 66 12 78 30 C92 10 128 16 128 42 C152 44 154 78 128 80 C118 100 84 100 74 86 C60 100 32 94 30 70 Z" fill="#fff" stroke="#9AA4C8" stroke-width="6"/>`);

// --- a balance (viewBox 600 x 500): stand, beam <p>-bm (pivot 300 112), pans <p>-pL / <p>-pR hanging at the beam ends.
// Left pan: a small bear head (light); right pan: a big hat (heavy) ---
const PAN = (cx, inner) => `<path d="M${cx} 118 L${cx - 66} 262 M${cx} 118 L${cx + 66} 262" stroke="${K}" stroke-width="5"/>${inner}<path d="M${cx - 84} 262 H${cx + 84} Q${cx + 70} 304 ${cx} 304 Q${cx - 70} 304 ${cx - 84} 262 Z" fill="${STEEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
const SCALE = (p) => SV(600, 500, `<path d="${rr(190, 452, 220, 40, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(284, 110, 32, 350, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-bm"><path d="${rr(40, 100, 520, 24, 12)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${circ(300, 112, 20)}" fill="${YEL}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-pL">${PAN(58, `<g transform="translate(-7 184) scale(0.36)"><path d="${circ(88, 60, 32)} ${circ(272, 60, 32)}" fill="${BK}" stroke="${K}" stroke-width="20"/><path d="${ell(180, 122, 108, 88)}" fill="${BK}" stroke="${K}" stroke-width="20"/><path d="${ell(180, 160, 50, 36)}" fill="${BM}"/><path d="${ell(180, 143, 22, 15)}" fill="#0B0B10"/><path d="${circ(140, 110, 13)} ${circ(220, 110, 13)}" fill="#fff"/><path d="${circ(141, 112, 7)} ${circ(219, 112, 7)}" fill="#0B0B10"/></g>`)}</g>
  <g id="${p}-pR">${PAN(542, `<path d="M476 252 C470 196 500 170 542 170 C584 170 614 196 608 252 Z" fill="${SILD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M542 174 V200" stroke="${K}" stroke-width="5"/><path d="M476 238 H608" stroke="${SILL}" stroke-width="9"/><path d="${ell(542, 254, 92, 14)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>`)}</g>`);
// --- a thumbs-down fist (viewBox 200 x 240) ---
const THUMBD = () => SV(200, 240, `<path d="M40 30 C40 14 60 8 80 10 H150 C176 10 186 30 182 56 L176 120 C174 140 158 150 140 150 H118 L116 206 C116 230 82 232 80 208 L74 150 H56 C40 150 30 138 32 122 Z" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M60 50 H150 M58 84 H152 M60 116 H140" fill="none" stroke="#D9A520" stroke-width="6" stroke-linecap="round"/>`);

// --- an own sepia newspaper page (viewBox 600 x 780): a masthead band with ornaments (no name, no text), rules, text columns as lines,
// a framed box with an OWN line drawing in brown ink: a bear cub sitting, a hat on the ground, a heart between them. Every ink stroke
// has pathLength 1 so the drawing can be drawn on (<p>-d0..). ---
const NEWSINK = [
  "M50 520 H330",                                                                    // ground
  "M220 300 C192 300 176 280 178 256 C180 232 200 216 222 216 C246 216 264 234 264 258 C264 282 246 300 220 300",   // head
  "M190 228 C178 214 184 196 198 200 M250 228 C262 214 256 196 242 200",              // ears
  "M206 260 h0 M236 260 h0 M212 280 Q221 288 230 280",                               // eyes, mouth
  "M190 296 C168 326 168 380 180 410 C190 430 252 430 262 410 C274 380 272 326 250 296", // body
  "M184 330 C170 350 172 370 186 374 M256 330 C270 350 268 370 254 374",             // arms
  "M180 410 C170 430 186 444 206 432 M262 410 C272 430 256 444 236 432",             // feet
  "M70 470 C70 430 92 412 116 412 C140 412 162 430 162 470 M50 474 C80 486 150 486 182 474", // hat
  "M128 352 C114 336 96 344 102 360 C106 372 128 386 128 386 C128 386 150 372 154 360 C160 344 142 336 128 352 Z", // heart
];
const NEWS = (p) => { let lines = ""; for (let i = 0; i < 9; i++) lines += `M34 ${226 + i * 30} H${i % 4 === 3 ? 150 : 186} `;
  for (let c = 0; c < 3; c++) for (let i = 0; i < 6; i++) lines += `M${34 + c * 186} ${606 + i * 26} H${c * 186 + (i === 5 ? 130 : 196)} `;
  return SV(600, 780, `<path d="M14 10 H586 L594 770 H8 Z" fill="${SEP}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 40 H570 V118 H30 Z" fill="${INK}" opacity=".88"/><path d="${star(70, 79, 18, 8)} ${star(530, 79, 18, 8)}" fill="${SEP}"/>
  <path d="M130 70 H470 M150 92 H450" stroke="${SEP}" stroke-width="9" stroke-linecap="round" opacity=".5"/>
  <path d="M30 140 H570 M30 152 H570" stroke="${INK}" stroke-width="4"/>
  <path d="${lines}" stroke="${SEPD}" stroke-width="10" stroke-linecap="round"/>
  <path d="M34 186 H186" stroke="${INK}" stroke-width="16" stroke-linecap="round" opacity=".7"/>
  <rect x="210" y="176" width="364" height="400" fill="#F6E9C9" stroke="${INK}" stroke-width="6"/>
  <g transform="translate(212 150) scale(1)">${NEWSINK.map((d, i) => `<path id="${p}-d${i}" d="${d}" pathLength="1" fill="none" stroke="${INK}" stroke-width="${i === 3 ? 9 : 6}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1"/>`).join("")}</g>
  <path d="M8 770 L594 770 L586 10" fill="none" stroke="${SEPD}" stroke-width="6" opacity=".5"/>`); };
// --- a dip pen (viewBox 80 x 300), nib at the bottom (40 296) ---
const PEN = () => SV(80, 300, `<path d="${rr(22, 6, 36, 200, 16)}" fill="#3A2A5E" stroke="${K}" stroke-width="6"/><path d="M28 40 H52" stroke="#6A5A9E" stroke-width="6" stroke-linecap="round"/>
  <path d="M24 200 H56 L50 236 H30 Z" fill="${STEELD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M30 236 H50 L40 296 Z" fill="#E8C060" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M40 250 V282" stroke="${K}" stroke-width="3"/>`);

// --- a shop front (viewBox 820 x 620): striped awning with a scalloped edge, a painted wooden frame, a big window (glass with
// reflections) with a shelf of toys (ball, blocks, a drum, a sailboat), a door at the right. withToys false: an emptied shelf space
// for the sign and the bear ---
const SHOP = (p, toys = true) => { let stripes = "", scal = "M30 150 ";
  for (let i = 0; i < 10; i++) { stripes += `<path d="M${30 + i * 76} 40 H${30 + i * 76 + 76} V150 H${30 + i * 76} Z" fill="${i % 2 ? CREAM : RED}"/>`; scal += `Q${30 + i * 76 + 38} 196 ${30 + i * 76 + 76} 150 `; }
  return SV(820, 620, `<path d="M10 120 H810 V612 H10 Z" fill="#2F5D50" stroke="${K}" stroke-width="8"/>
  <path d="M60 210 H600 V560 H60 Z" fill="${GLASS}" fill-opacity=".55" stroke="${K}" stroke-width="8"/>
  <path d="M640 230 H770 V604 H640 Z" fill="#7A4A26" stroke="${K}" stroke-width="7"/><path d="M660 250 H750 V380 H660 Z" fill="${GLASS}" fill-opacity=".6" stroke="${K}" stroke-width="5"/><path d="${circ(746, 440, 9)}" fill="${YEL}" stroke="${K}" stroke-width="4"/>
  ${toys ? `<path d="M76 470 H584" stroke="${WOODD}" stroke-width="16"/>
  <path d="${rr(220, 392, 62, 70, 8)}" fill="${YEL}" stroke="${K}" stroke-width="6"/><path d="${rr(288, 392, 62, 70, 8)}" fill="${GREEN}" stroke="${K}" stroke-width="6"/><path d="${rr(254, 322, 62, 70, 8)}" fill="${RED}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(390, 386, 92, 76, 10)}" fill="#E04848" stroke="${K}" stroke-width="6"/><path d="M390 400 L482 448 M482 400 L390 448" stroke="${CREAM}" stroke-width="6"/><path d="${ell(436, 386, 46, 12)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="M500 450 H574 L562 470 H512 Z" fill="${WOOD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M536 450 V350 L570 430 H536" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : `<path d="M76 540 H584" stroke="${WOODD}" stroke-width="16"/>`}
  <path d="M90 250 L150 230 M100 300 L220 254 M470 540 L590 494" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".35"/>
  ${stripes}<path d="${scal} V150 Z" fill="${RED}"/><path d="M30 40 H790 V150 ${scal.replace("M30 150 ", "").split(" Q").reverse().length ? "" : ""}" fill="none"/>
  <path d="M30 40 H790 V150 ${(() => { let s = ""; for (let i = 9; i >= 0; i--) s += `Q${30 + i * 76 + 38} 196 ${30 + i * 76} 150 `; return s; })()} Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M20 40 H800" stroke="${K}" stroke-width="14" stroke-linecap="round"/>`); };
// --- a hand (sleeve and cuff from the left) holding a small newspaper with a bear sketch (viewBox 440 x 340) ---
const HANDNEWS = () => SV(440, 340, `<path d="M170 30 H420 L426 300 H164 Z" fill="${SEP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M186 52 H404" stroke="${INK}" stroke-width="18" opacity=".85"/><path d="M186 86 H260 M186 110 H260 M186 134 H250 M186 158 H260 M186 182 H244 M186 206 H260 M186 230 H256 M186 254 H240" stroke="${SEPD}" stroke-width="9" stroke-linecap="round"/>
  <rect x="276" y="80" width="134" height="150" fill="#F6E9C9" stroke="${INK}" stroke-width="4"/>
  <path d="M343 140 m-26 0 a26 24 0 1 0 52 0 a26 24 0 1 0 -52 0 M322 124 c-8 -10 -2 -20 8 -16 M364 124 c8 -10 2 -20 -8 -16 M334 140 h0 M352 140 h0 M318 162 C304 190 312 214 343 214 C374 214 382 190 368 162" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M276 250 H410 M276 274 H380" stroke="${SEPD}" stroke-width="9" stroke-linecap="round"/>
  <path d="M0 196 H96 V300 H0 Z" fill="#3A4A7A" stroke="${K}" stroke-width="7"/><path d="${rr(84, 186, 40, 124, 10)}" fill="${CUFF}" stroke="${K}" stroke-width="6"/>
  <path d="M120 200 C150 178 186 176 196 196 C214 200 216 222 200 230 C214 238 212 260 196 262 C206 274 196 292 178 290 L130 296 C122 296 120 290 120 282 Z" fill="${SKIN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M168 168 C182 150 206 154 204 176 L198 214" fill="${SKIN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M182 230 H200 M178 262 H196" stroke="${SKIND}" stroke-width="4" stroke-linecap="round"/>`);

// --- a sewing needle with a red thread tail (viewBox 320 x 120); eye at the left, tip at the right (314 60) ---
const NEEDLE = () => SV(320, 120, `${outl("M50 60 C20 40 6 80 -20 72 C-34 68 -40 80 -46 82", RED, 7, 8)}
  <path d="M30 52 L300 58 L316 60 L300 62 L30 68 Q18 60 30 52 Z" fill="${STEEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${ell(46, 60, 10, 3.5)}" fill="${K}"/><path d="M70 56 H260" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`);
// --- a thread spool (viewBox 140 x 170) ---
const SPOOL = () => SV(140, 170, `<path d="${rr(6, 6, 128, 26, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="${rr(6, 138, 128, 26, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 30, 100, 110, 6)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="M24 50 H116 M24 70 H116 M24 90 H116 M24 110 H116" stroke="#B82020" stroke-width="5"/>`);

// --- a name tag (viewBox 600 x 300): white card with a red top band, a clip and a small hat icon. The name itself is a plate ---
const TAG = () => SV(600, 300, `<path d="${rr(8, 8, 584, 284, 30)}" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M12 80 V38 Q12 12 38 12 H562 Q588 12 588 38 V80 Z" fill="${RED}"/><path d="M12 80 H588" stroke="${K}" stroke-width="6"/>
  <path d="${rr(250, -26, 100, 50, 12)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>
  <path d="M40 66 C38 40 50 28 70 28 C90 28 102 40 100 66 Z" fill="${SILD}" stroke="${K}" stroke-width="4"/><path d="${ell(70, 66, 44, 8)}" fill="${SILD}" stroke="${K}" stroke-width="4"/>
  <path d="M500 46 H560" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`);
// --- a down arrow (viewBox 80 x 120) ---
const DOWNARR = () => SV(80, 120, outl("M40 10 V104 M14 76 L40 104 L66 76", YEL, 12, 10));

// --- the fair hall (viewBox 820 x 620): a timber-framed front (cream walls, dark timber posts, rails and braces), a steep tiled roof
// with a dormer, a big arched door with warm light inside, small-paned windows, bunting under the eaves (no text, no flags) ---
const HALL = (p) => { let fl = "", flc = [RED, YEL, GREEN, "#4FA8FF"];
  for (let i = 0; i < 11; i++) { const x = 70 + i * 62, y = 238 + Math.sin((i / 10) * Math.PI) * 26; fl += `<path d="M${x} ${f1(y)} L${x + 62} ${f1(238 + Math.sin(((i + 1) / 10) * Math.PI) * 26)} L${x + 31} ${f1(y + 50)} Z" fill="${flc[i % 4]}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`; }
  const win = (x, y) => `<path d="${rr(x, y, 86, 100, 6)}" fill="#FFD98A" stroke="${K}" stroke-width="6"/><path d="M${x + 43} ${y} V${y + 100} M${x} ${y + 50} H${x + 86}" stroke="${TIM}" stroke-width="7"/>`;
  return SV(820, 620, `<path d="M40 220 H780 V612 H40 Z" fill="${WALL}" stroke="${K}" stroke-width="8"/>
  <path d="M40 220 V612 M180 220 V612 M300 220 V612 M520 220 V612 M640 220 V612 M780 220 V612 M40 360 H300 M520 360 H780 M40 480 H300 M520 480 H780" stroke="${TIM}" stroke-width="16"/>
  <path d="M40 360 L180 220 M180 360 L300 220 M520 220 L640 360 M640 220 L780 360 M40 480 L180 612 M180 612 L300 480 M520 612 L640 480 M640 612 L780 480" stroke="${TIM}" stroke-width="12"/>
  ${win(70, 380)}${win(196, 380)}${win(538, 380)}${win(664, 380)}
  <path d="M310 612 V420 C310 340 510 340 510 420 V612 Z" fill="#FFC870" stroke="${K}" stroke-width="8"/><g id="${p}-gl"><path d="M330 612 V424 C330 364 490 364 490 424 V612 Z" fill="#FFE7A6"/></g>
  <path d="M320 612 V430 C320 400 350 384 380 380 V612 Z M500 612 V430 C500 400 470 384 440 380 V612 Z" fill="${WOOD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M10 228 L410 20 L810 228 Z" fill="${ROOF}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M110 176 L710 176 M200 130 L620 130 M290 84 L530 84" stroke="${ROOFD}" stroke-width="7"/>
  <path d="M360 200 V140 L410 104 L460 140 V200 Z" fill="${WALL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(386, 142, 48, 50, 6)}" fill="#FFD98A" stroke="${K}" stroke-width="5"/>
  <path d="M600 110 V40 H650 V136" fill="${ROOFD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M40 238 Q410 290 780 238" fill="none" stroke="${K}" stroke-width="4"/><g id="${p}-fl">${fl}</g>`); };

// --- a fair stand (viewBox 760 x 600): striped canopy with a scalloped edge on two poles, a table with a green cloth and fringe ---
const STAND = () => { let st = "", sc = "";
  for (let i = 0; i < 8; i++) st += `<path d="M${40 + i * 85} 20 H${125 + i * 85} V110 H${40 + i * 85} Z" fill="${i % 2 ? CREAM : "#2F6FD1"}"/>`;
  for (let i = 0; i < 8; i++) sc += `Q${40 + i * 85 + 42} 156 ${125 + i * 85} 110 `;
  return SV(760, 600, `<path d="${rr(60, 110, 22, 480, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="${rr(678, 110, 22, 480, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>
  ${st}<path d="M40 110 ${sc} V110 Z" fill="#2F6FD1"/><path d="M40 20 H720 V110 ${(() => { let s = ""; for (let i = 7; i >= 0; i--) s += `Q${40 + i * 85 + 42} 156 ${40 + i * 85} 110 `; return s; })()} Z" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M90 400 H670 V560 H90 Z" fill="${GREEN}" stroke="${K}" stroke-width="8"/><path d="M90 400 H670" stroke="${GREEND}" stroke-width="18"/>
  <path d="M110 560 v24 M150 560 v24 M190 560 v24 M230 560 v24 M270 560 v24 M310 560 v24 M350 560 v24 M390 560 v24 M430 560 v24 M470 560 v24 M510 560 v24 M550 560 v24 M590 560 v24 M630 560 v24" stroke="${YEL}" stroke-width="8" stroke-linecap="round"/>
  <path d="M120 440 H300 M120 480 H260" stroke="${GREEND}" stroke-width="8" stroke-linecap="round" opacity=".6"/>`); };
// --- motion arcs (viewBox 90 x 120) ---
const ARCS = () => SV(90, 120, `${outl("M20 14 Q70 60 20 106", "#fff", 7, 8)}${outl("M50 30 Q80 60 50 90", "#fff", 7, 8)}`);

// --- an order slip (viewBox 380 x 480): ruled paper, a header band, rows with a small teddy icon and squiggle handwriting, a big
// quantity field; the red stamp mark (<p>-mk: a ring with a check mark, no text) appears when the stamp hits ---
const SLIP = (p) => SV(380, 480, `<path d="M10 10 H370 V470 H10 Z" fill="#FFFDF4" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M10 10 H370 V70 H10 Z" fill="#4FA8FF" stroke="${K}" stroke-width="8"/><path d="M40 40 H200" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <path d="M30 120 H350 M30 180 H350 M30 240 H350 M30 300 H350 M30 360 H350" stroke="#BFD6F0" stroke-width="4"/><path d="M90 80 V460" stroke="#F3A0A0" stroke-width="4"/>
  <g transform="translate(30 76) scale(0.15)">${inner(PLUSH(p + "-ic"))}</g>
  <path d="M110 104 C130 92 140 112 156 100 S184 92 200 104 S230 112 250 98" fill="none" stroke="#2C3E8C" stroke-width="6" stroke-linecap="round"/>
  <path d="M110 164 C130 154 150 170 170 158 S200 150 214 162" fill="none" stroke="#2C3E8C" stroke-width="6" stroke-linecap="round"/>
  <path d="M110 224 C126 214 140 230 160 218" fill="none" stroke="#2C3E8C" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(110, 266, 240, 76, 10)}" fill="#FFF3B0" stroke="${K}" stroke-width="6"/><path d="M130 304 C150 280 170 322 190 296 S226 280 240 306 S280 320 320 292" fill="none" stroke="#2C3E8C" stroke-width="8" stroke-linecap="round"/>
  <g id="${p}-mk" opacity="0"><path d="${circ(250, 400, 52)}" fill="none" stroke="${RED}" stroke-width="10"/><path d="${circ(250, 400, 38)}" fill="none" stroke="${RED}" stroke-width="4"/><path d="M226 400 L244 418 L276 382" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`);
// --- a rubber stamp (viewBox 160 x 220): round wooden knob, neck, base with red rubber at the bottom ---
const STAMP = () => SV(160, 220, `<path d="${circ(80, 46, 38)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${rr(62, 78, 36, 70, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(16, 144, 128, 50, 10)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${rr(22, 192, 116, 20, 6)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="M60 30 Q70 20 84 20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`);
// --- a wooden crate (viewBox 200 x 160) with slats and a small teddy-head burn mark (no text) ---
const CRATE = () => SV(200, 160, `<path d="${rr(6, 6, 188, 148, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="M8 56 H192 M8 104 H192" stroke="${WOOD}" stroke-width="8"/>
  <path d="M10 10 L190 150 M190 10 L10 150" stroke="${WOOD}" stroke-width="10" opacity=".55"/><path d="M6 6 H194 V154 H6 Z" fill="none" stroke="${WOODD}" stroke-width="12"/><path d="${rr(6, 6, 188, 148, 8)}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="${circ(100, 80, 22)} ${circ(82, 60, 9)} ${circ(118, 60, 9)}" fill="${WOODD}" opacity=".8"/>`);
// --- a speech bubble with three dots and a heart (viewBox 300 x 230) ---
const BUBBLE = (p) => SV(300, 230, `<path d="M40 14 H260 Q290 14 290 44 V150 Q290 180 260 180 H120 L70 222 L80 180 H40 Q10 180 10 150 V44 Q10 14 40 14 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path id="${p}-d0" d="${circ(90, 98, 18)}" fill="${SIL}"/><path id="${p}-d1" d="${circ(150, 98, 18)}" fill="${SIL}"/><path id="${p}-d2" d="${circ(210, 98, 18)}" fill="${SIL}"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the plush bear big in front, the silhouette with hat behind, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-sl`, cls, 440, 790, 400, 520, SILH(`${p}-sl`), "50% 100%")}
${box(`${p}-pb`, cls, 120, 920, 400, 493, PLUSH(`${p}-pb`, { bow: true }), "50% 100%")}
${box(`${p}-qm`, cls, 846, 800, 120, 168, QM(), "50% 100%")}
${SPARKS(p, [[110, 880], [560, 840]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-sl", { rotation: 0, y: 0 }); gsap.set("#${p}-pb", { scaleY: 1, rotation: 0 }); gsap.set("#${p}-qm", { rotation: 8, y: 0 });
      gsap.set("#${p}-pb-hd", { svgOrigin: "150 200", rotation: 0 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-pb`, "{ scaleY: [1, 1.03, 1] }", 0, d, 1.25)}
${loopKF(`#${p}-pb-hd`, "{ rotation: [0, -6, 0, 6, 0] }", 0, d, 2.5)}
${loopKF(`#${p}-qm`, "{ rotation: [8, -6, 8] }", 0, d, 1.25)}
${loopKF(`#${p}-sl`, "{ rotation: [0, -1.5, 0] }", 0, d, 2.5)}
${twinkle(p, 2, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Pluesch-Teddy gross vorn, Silhouette mit Hut dahinter, gelbes Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= JAGD: the silhouette with binoculars in the swamp forest, reeds in front (c02) =================
const REEDS = (n, seed) => { const R = mulberry32(seed); let o = "";
  for (let i = 0; i < n; i++) { const x = 20 + i * (200 / n) + R() * 10, h = 150 + R() * 90; o += outl(`M${f1(x)} 260 Q${f1(x + 6)} ${f1(260 - h / 2)} ${f1(x + (R() - 0.5) * 20)} ${f1(260 - h)}`, "#4F7A48", 8, 6) + `<path d="${rr(f1(x - 9 + (R() - 0.5) * 20 * 0.9), f1(260 - h - 6), 18, 52, 9)}" fill="#7A4A26" stroke="${K}" stroke-width="5"/>`; }
  return SV(240, 260, o); };
{
  const p = "jagd";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette mit Hut und Fernglas sucht, Schilf davor", s, d, "",
    `${box("jagd-sl", "jagd-stk", 250, 745, 500, 650, SILH("jagd-sl", { bino: true }), "50% 100%")}
${box("jagd-rd", "jagd-stk", 125, 1170, 230, 250, REEDS(5, 41), "50% 100%")}
${box("jagd-re", "jagd-stk", 760, 1150, 200, 217, REEDS(4, 77), "50% 100%")}
${box("jagd-ln", "jagd-stk", 780, 880, 120, 160, SV(120, 160, `${outl("M10 30 L90 10", "#fff", 7, 8)}${outl("M10 80 H100", "#fff", 7, 8)}${outl("M10 130 L90 150", "#fff", 7, 8)}`))}
${SPARKS(p, [[720, 940]], 50)}`,
    `${pop("#jagd-sl", 0, 0.85, 0.3, 0, 30)}
${pop("#jagd-rd", 0, 0.8, 0.25)}
${pop("#jagd-re", 0.04, 0.8, 0.25)}
      // he scans the swamp: the whole figure turns a little left and right
${loopKF("#jagd-sl", "{ rotation: [0, -2.5, 0, 2.5, 0], x: [0, -14, 0, 14, 0] }", 0.3, f2(d - 0.4), 1.6)}
      tl.fromTo("#jagd-ln", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.35);
${loopKF("#jagd-ln", "{ x: [0, 12, 0], opacity: [1, 0.4, 1] }", 0.55, f2(d - 0.7), 0.5)}
${loopKF("#jagd-rd", "{ rotation: [0, 3, 0, -3, 0] }", 0.2, f2(d - 0.3), 1.0)}
${loopKF("#jagd-re", "{ rotation: [0, -3, 0, 3, 0] }", 0.2, f2(d - 0.3), 1.0)}
${twinkle(p, 1, 0.2, f2(d - 0.3))}`));
}

// ================= KEINEN: binoculars view onto an empty clearing, the view pans, a "?" pops (c03) =================
{
  const p = "keinen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fernglas-Blick auf leere Lichtung, Fragezeichen", s, d, "",
    `${box("keinen-bv", "keinen-stk", 130, 790, 820, 520, BINOV("keinen-bv"))}
${box("keinen-qm", "keinen-stk", 490, 1200, 100, 140, QM(), "50% 100%")}`,
    `${pop("#keinen-bv", 0, 0.85, 0.3)}
      // the view sweeps left and right over the empty clearing
      tl.fromTo("#keinen-bv-pan", { x: 120 }, { x: -110, duration: 0.9, ease: "sine.inOut", immediateRender: true }, 0);
      tl.to("#keinen-bv-pan", { x: 60, duration: 0.7, ease: "sine.inOut" }, 0.9);
      tl.to("#keinen-bv-pan", { x: 20, duration: 0.4, ease: "sine.inOut" }, 1.6);
      tl.fromTo("#keinen-qm", { opacity: 0, scale: 0.3, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.75);
${loopKF("#keinen-qm", "{ rotation: [0, -12, 0, 12, 0] }", 1.0, f2(d - 1.1), 0.8)}`));
}

// ================= FEST: a cute black bear sits at a swamp tree, a LOOSE rope (c04); Klotz hides behind his sign =================
const bearIdle = (p, t0, d) => `      gsap.set("#${p}-hd", { svgOrigin: "180 200" });
${loopKF(`#${p}-hd`, "{ rotation: [0, -5, 0, 5, 0] }", t0, d, 1.4)}`;
{
  const p = "fest";
  const [s, d] = S(p);
  scenes.push(scene(p, "Niedlicher schwarzer Baer sitzt am Baum, lockeres Seil", s, d, "",
    `${box("fest-tr", "fest-stk", 160, 700, 150, 675, TRUNK("fest-tr"), "50% 100%")}
${box("fest-br", "fest-stk", 300, 1080, 360, 340, BEAR("fest-br"), "50% 100%")}
${box("fest-rp", "fest-stk", 150, 1228, 460, 180, ROPEG(), "50% 50%")}
${box("fest-sw", "fest-stk", 618, 1050, 40, 60, SV(40, 60, `<path d="M20 4 Q36 30 32 44 Q26 56 14 50 Q4 40 20 4 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/>`))}`,
    `${pop("#fest-tr", 0, 0.9, 0.25)}
${pop("#fest-br", 0, 0.8, 0.3, 0, 30)}
      tl.fromTo("#fest-rp", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.12);
${bearIdle("fest-br", 0.3, f2(d - 0.4))}
${loopKF("#fest-br", "{ scaleY: [1, 1.03, 1] }", 0.3, f2(d - 0.4), 0.9)}
      gsap.set("#fest-tr-ms", { svgOrigin: "100 100" });
${loopKF("#fest-tr-ms", "{ skewX: [0, 4, 0, -4, 0] }", 0, f2(d - 0.1), 1.8)}
      tl.fromTo("#fest-sw", { opacity: 0, y: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.7);
      tl.to("#fest-sw", { y: 30, opacity: 0, duration: 0.5, ease: "power1.in" }, 1.0);`));
}

// ================= ZOEGERN: the silhouette (hand at the chin) faces the bear and hesitates; "?" above him, the bear looks back (c05) =================
{
  const p = "zoegern";
  const [s, d] = S(p);
  scenes.push(scene(p, "Silhouette zoegert (Hand am Kinn) vor dem Baeren, Fragezeichen", s, d, "",
    `${box("zoegern-tr", "zoegern-stk", 730, 760, 110, 500, TRUNK("zoegern-tr"), "50% 100%")}
${box("zoegern-sl", "zoegern-stk", 125, 870, 400, 520, SILH("zoegern-sl", { chin: true }), "50% 100%")}
${box("zoegern-br", "zoegern-stk", 590, 1080, 330, 312, BEAR("zoegern-br"), "50% 100%")}
${box("zoegern-qm", "zoegern-stk", 390, 680, 100, 140, QM(), "50% 100%")}
${box("zoegern-ex", "zoegern-stk", 860, 960, 50, 116, EXM("#fff"), "50% 100%")}`,
    `${pop("#zoegern-sl", 0, 0.85, 0.3, 0, 30)}
${pop("#zoegern-br", 0, 0.8, 0.3)}
${pop("#zoegern-tr", 0, 0.9, 0.25)}
      tl.fromTo("#zoegern-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#zoegern-qm", "{ rotation: [0, -12, 0, 12, 0] }", 0.55, f2(d - 0.65), 0.8)}
      tl.fromTo("#zoegern-ex", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.5);
      // he hesitates: head tilts, the hand taps the chin; the bear trembles a little
      gsap.set("#zoegern-sl-hd", { svgOrigin: "214 340" });
${loopKF("#zoegern-sl-hd", "{ rotation: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#zoegern-sl-ar", "{ y: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.45)}
${loopKF("#zoegern-br", "{ x: [0, -3, 3, 0] }", 0.4, f2(d - 0.5), 0.2)}`));
}

// ================= NEIN: a big red stop hand; the bear breathes out, relieved (c06) =================
{
  const p = "nein";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosses rotes Stopp-Handzeichen, Baer atmet erleichtert auf", s, d, "",
    `${box("nein-st", "nein-stk", 110, 790, 380, 380, STOPH())}
${box("nein-br", "nein-stk", 520, 1060, 350, 330, BEAR("nein-br"), "50% 100%")}
${box("nein-pf", "nein-stk", 760, 900, 160, 110, PUFF())}`,
    `${pop("#nein-st", 0, 0.6, 0.25, -10)}
${pop("#nein-br", 0, 0.85, 0.25)}
      tl.to("#nein-st", { keyframes: { scale: [1, 1.1, 1] }, duration: 0.3, ease: "none" }, 0.3);
${loopKF("#nein-st", "{ rotation: [0, -4, 0, 4, 0] }", 0.65, f2(d - 0.75), 1.0)}
      // the bear: worried at first, then relieved (eyes close happily), a puff of breath, it sags with relief
      tl.set("#nein-br-fw", { opacity: 1 }, 0); tl.set("#nein-br-fr", { opacity: 0 }, 0);
      tl.set("#nein-br-fw", { opacity: 0 }, 0.55); tl.set("#nein-br-fr", { opacity: 1 }, 0.55);
      tl.to("#nein-br", { keyframes: { scaleY: [1, 1.06, 0.95, 1] }, duration: 0.5, ease: "none" }, 0.55);
      tl.fromTo("#nein-pf", { opacity: 0, scale: 0.3, x: -60 }, { opacity: 1, scale: 1, x: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.62);
      tl.to("#nein-pf", { opacity: 0, scale: 1.3, duration: 0.35, ease: "power1.in" }, 1.2);
${bearIdle("nein-br", 1.1, f2(d - 1.2))}`));
}

// ================= UNFAIR: the tied bear (loose rope) looks sad, a big thumbs-down shakes next to it (c07) =================
{
  const p = "unfair";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gefesselter Baer (lockeres Seil) traurig, grosses Daumen runter", s, d, "",
    `${box("unfair-tr", "unfair-stk", 120, 725, 150, 675, TRUNK("unfair-tr"), "50% 100%")}
${box("unfair-br", "unfair-stk", 260, 1080, 360, 340, BEAR("unfair-br"), "50% 100%")}
${box("unfair-rp", "unfair-stk", 110, 1228, 460, 180, ROPEG(), "50% 50%")}
${box("unfair-th", "unfair-stk", 660, 790, 270, 324, THUMBD(), "50% 0%")}
${box("unfair-td", "unfair-stk", 560, 1150, 40, 60, SV(40, 60, `<path d="M20 4 Q36 30 32 44 Q26 56 14 50 Q4 40 20 4 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/>`))}`,
    `${pop("#unfair-tr", 0, 0.9, 0.25)}
${pop("#unfair-br", 0, 0.85, 0.25)}
      tl.fromTo("#unfair-rp", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.05);
      tl.fromTo("#unfair-th", { opacity: 0, scale: 0.4, rotation: 20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
      tl.to("#unfair-th", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 0.5);
${loopKF("#unfair-th", "{ y: [0, 22, 0], rotation: [0, -4, 0] }", 0.85, f2(d - 0.95), 0.45)}
${bearIdle("unfair-br", 0.3, f2(d - 0.4))}
      gsap.set("#unfair-tr-ms", { svgOrigin: "100 100" });
${loopKF("#unfair-tr-ms", "{ skewX: [0, 4, 0, -4, 0] }", 0, f2(d - 0.1), 1.8)}
      tl.fromTo("#unfair-td", { opacity: 0, y: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.6);
      tl.to("#unfair-td", { y: 30, opacity: 0, duration: 0.5, ease: "power1.in" }, 0.9);`));
}

// ================= KARIKATUR: the sepia newspaper page, a pen draws the own line drawing (c08) =================
{
  const p = "karikatur";
  const [s, d] = S(p);
  // pen path: the nib follows a few points of the drawing (page box 140,760 scale 480/600 = 0.8; drawing offset 212,150)
  const PX = (x) => f1(140 + (212 + x) * 0.8 - 40 * 0.8 - 0), PY = (y) => f1(760 + (150 + y) * 0.8 - 296 * 0.8);
  const pts = [[220, 216], [264, 258], [180, 300], [250, 420], [116, 412], [128, 352], [300, 520]];
  scenes.push(scene(p, "Sepia-Zeitungsseite, Feder zeichnet eigene Strichzeichnung (Baer, Hut, Herz)", s, d, "",
    `${box("karikatur-pg", "karikatur-stk", 140, 760, 480, 624, NEWS("karikatur-pg"))}
${box("karikatur-pn", "karikatur-stk", 0, 0, 64, 240, PEN(), "50% 100%")}
${SPARKS(p, [[760, 900], [880, 1180]], 56)}`,
    `${pop("#karikatur-pg", 0, 0.85, 0.3, -4)}
      gsap.set("#karikatur-pg", { rotation: -2 });
${NEWSINK.map((_, i) => `      tl.fromTo("#karikatur-pg-d${i}", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${f2(1.3 / NEWSINK.length + 0.05)}, ease: "none", immediateRender: true }, ${f2(0.25 + (i * 1.3) / NEWSINK.length)});`).join("\n")}
      gsap.set("#karikatur-pn", { rotation: 28, transformOrigin: "50% 100%", x: ${PX(pts[0][0])}, y: ${PY(pts[0][1])} });
${seq("#karikatur-pn", pts.map(([x, y]) => ({ x: +PX(x), y: +PY(y) })), 0.2, 1.45, "sine.inOut")}
      tl.fromTo("#karikatur-pn", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 0);
      tl.to("#karikatur-pn", { x: 760, y: 980, rotation: 18, duration: 0.3, ease: "power2.out" }, 1.7);
      tl.fromTo(["#karikatur-s0", "#karikatur-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.55);
${twinkle(p, 2, 1.55, f2(d - 1.65))}`));
}

// ================= LADEN: a shop window; a hand holds the newspaper with the bear drawing (c09) =================
{
  const p = "laden";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schaufenster eines Ladens, Hand haelt Zeitung mit Baeren-Zeichnung", s, d, "",
    `${box("laden-sh", "laden-stk", 130, 740, 820, 620, SHOP("laden-sh"))}
${box("laden-hn", "laden-stk", 145, 1010, 480, 371, HANDNEWS(), "0% 60%")}
${box("laden-ex", "laden-stk", 600, 1000, 56, 130, EXM(), "50% 100%")}`,
    `${pop("#laden-sh", 0, 0.9, 0.25)}
      tl.fromTo("#laden-hn", { x: -40, scale: 0.85, opacity: 1 }, { x: 0, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#laden-ex", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.55);
${loopKF("#laden-ex", "{ rotation: [0, -10, 0, 10, 0] }", 0.8, f2(d - 0.9), 0.6)}
${loopKF("#laden-hn", "{ rotation: [0, -2, 0, 2, 0], y: [0, -6, 0, -6, 0] }", 0.4, f2(d - 0.5), 0.9)}`));
}

// ================= NAEHEN: needle and thread; the plush bear comes together piece by piece, the buttons pop on (c10) =================
{
  const p = "naehen";
  const [s, d] = S(p);
  // plush box 170,860 w 360 (scale 1.2): needle stitches along head seam, belly seam, arm seams
  const PB = (x, y) => [f1(230 + x * 1.2), f1(860 + y * 1.2)];
  const route = [[150, 40], [150, 82], [150, 214], [150, 312], [214, 214], [230, 262], [190, 300], [150, 312]].map(([x, y]) => { const [X, Y] = PB(x, y); return { x: f1(X - 314 * 0.8), y: f1(Y - 60 * 0.8) }; });
  scenes.push(scene(p, "Nadel und Faden, Pluesch-Teddy entsteht Stueck fuer Stueck, Knopfaugen", s, d, "",
    `${box("naehen-pb", "naehen-stk", 230, 860, 360, 444, PLUSH("naehen-pb"), "50% 100%")}
${box("naehen-sp", "naehen-stk", 660, 1170, 112, 136, SPOOL(), "50% 100%")}
${box("naehen-nd", "naehen-stk", 0, 0, 256, 96, NEEDLE(), "98% 50%")}
${SPARKS(p, [[600, 900], [130, 1000]], 54)}`,
    `${pop("#naehen-pb", 0, 0.9, 0.25)}
${pop("#naehen-sp", 0, 0.8, 0.25)}
      // the pieces fly in (head and body are there from the first frame)
      tl.fromTo("#naehen-pb-aL", { x: -90, y: 20 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.05);
      tl.fromTo("#naehen-pb-aR", { x: 90, y: 20 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.12);
      tl.fromTo("#naehen-pb-lL", { x: -60, y: 70 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.18);
      tl.fromTo("#naehen-pb-lR", { x: 60, y: 70 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.24);
      tl.fromTo("#naehen-pb-eL", { x: -40, y: -60 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.3);
      tl.fromTo("#naehen-pb-eR", { x: 40, y: -60 }, { x: 0, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.36);
      gsap.set("#naehen-pb-bt", { svgOrigin: "150 108" });
      tl.fromTo("#naehen-pb-bt", { scale: 0 }, { scale: 1, duration: 0.2, ease: "back.out(3)", immediateRender: true }, 1.5);
      // the needle stitches along the seams (tip on the seam)
      gsap.set("#naehen-nd", { rotation: -30, x: ${route[0].x}, y: ${route[0].y} });
${seq("#naehen-nd", route, 0.35, 1.15, "sine.inOut")}
      tl.fromTo("#naehen-nd", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: true }, 0.3);
      tl.to("#naehen-nd", { x: 520, y: 1000, rotation: -10, duration: 0.3, ease: "power2.out" }, 1.52);
      tl.fromTo(["#naehen-s0", "#naehen-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.6);
${twinkle(p, 2, 1.6, f2(d - 1.7))}
${loopKF("#naehen-sp", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= SCHILD: the shop window with the sign "TEDDY'S BEAR", the plush bear sits in front (c11) =================
{
  const p = "schild";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schaufenster mit Schild TEDDY'S BEAR, Pluesch-Teddy sitzt davor", s, d, "",
    `${box("schild-sh", "schild-stk", 130, 740, 820, 620, SHOP("schild-sh", false))}
${plate("schild-pl", 300, 930, 400, 190, "TEDDY&rsquo;S|BEAR", 74, `background:${CREAM};`, K)}
${box("schild-pb", "schild-stk", 340, 1128, 250, 308, PLUSH("schild-pb", { bow: true }), "50% 100%")}
${SPARKS(p, [[770, 960], [800, 1200]], 56)}`,
    `${pop("#schild-sh", 0, 0.92, 0.25)}
${popWhole("#schild-pl", 0, -6, -2)}
${pop("#schild-pb", 0.06, 0.7, 0.3, 0, 30)}
      gsap.set("#schild-pb-aR", { svgOrigin: "214 208" }); gsap.set("#schild-pb-hd", { svgOrigin: "150 200" });
${loopKF("#schild-pb-aR", "{ rotation: [0, -40, 0] }", 0.4, f2(d - 0.9), 0.5)}
${loopKF("#schild-pb-hd", "{ rotation: [0, 6, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#schild-pl", "{ rotation: [-2, 2, -2] }", 0.3, f2(d - 0.8), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= NAME: a name tag THEODORE, an arrow, then TEDDY (c12) =================
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Namensschild THEODORE, Pfeil, TEDDY", s, d, "",
    `${box("name-tg", "name-stk", 210, 760, 560, 280, TAG())}
${plate("name-p1", 270, 870, 440, 130, "THEODORE", 80, `background:#fff;`, K)}
${box("name-ar", "name-stk", 452, 1060, 76, 114, DOWNARR(), "50% 0%")}
${plate("name-p2", 320, 1196, 340, 140, "TEDDY", 96, `background:${YEL};`, K)}
${box("name-pb", "name-stk", 125, 1160, 200, 246, PLUSH("name-pb"), "50% 100%")}
${SPARKS(p, [[720, 1220], [270, 1100]], 54)}`,
    `${pop("#name-tg", 0, 0.85, 0.25)}
${popWhole("#name-p1", 0, -4, 0)}
${pop("#name-pb", 0.05, 0.7, 0.25)}
      tl.fromTo("#name-ar", { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.55);
${popWhole("#name-p2", 0.85, 8, 0)}
      tl.to("#name-p2", { keyframes: { scale: [1, 1.12, 1] }, duration: 0.3, ease: "none" }, 1.1);
      tl.fromTo(["#name-s0", "#name-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.0);
${twinkle(p, 2, 1.0, f2(d - 1.1))}
      gsap.set("#name-pb-aR", { svgOrigin: "214 208" });
${loopKF("#name-pb-aR", "{ rotation: [0, -40, 0] }", 0.3, f2(d - 0.4), 0.5)}
${loopKF("#name-ar", "{ y: [0, 10, 0] }", 0.9, f2(d - 1.0), 0.5)}
${plateOut("#name-p1", d)}
${plateOut("#name-p2", d)}`));
}

// ================= MESSE: the timber-framed fair hall with bunting (c13, badge 1903) =================
{
  const p = "messe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Messehalle mit Fachwerk, Wimpel, warmes Licht im Tor", s, d, "",
    `${box("messe-hl", "messe-stk", 130, 765, 820, 620, HALL("messe-hl"), "50% 100%")}
${SPARKS(p, [[120, 860], [960, 900]], 50)}`,
    `${pop("#messe-hl", 0, 0.85, 0.3, 0, 30)}
${loopKF("#messe-hl-fl", "{ y: [0, 6, 0] }", 0.2, f2(d - 0.3), 0.7)}
${loopKF("#messe-hl-gl", "{ opacity: [1, 0.55, 1] }", 0.2, f2(d - 0.3), 0.7)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= STAND: a fair stand, a jointed plush bear on the table moves its arms and legs (c14) =================
{
  const p = "stand";
  const [s, d] = S(p);
  scenes.push(scene(p, "Messestand, Pluesch-Baer mit beweglichen Armen und Beinen", s, d, "",
    `${box("stand-st", "stand-stk", 150, 760, 760, 600, STAND(), "50% 100%")}
${box("stand-pb", "stand-stk", 400, 880, 260, 321, PLUSH("stand-pb", { joint: true }), "50% 100%")}
${box("stand-a0", "stand-stk", 300, 950, 70, 94, ARCS())}
${box("stand-a1", "stand-stk", 690, 950, 70, 94, ARCS(), "50% 50%")}`,
    `${pop("#stand-st", 0, 0.9, 0.25)}
${pop("#stand-pb", 0.05, 0.7, 0.3, 0, 30)}
      gsap.set("#stand-pb-aL", { svgOrigin: "86 208" }); gsap.set("#stand-pb-aR", { svgOrigin: "214 208" });
      gsap.set("#stand-pb-lL", { svgOrigin: "104 300" }); gsap.set("#stand-pb-lR", { svgOrigin: "196 300" });
      gsap.set("#stand-a1", { scaleX: -1 });
      // movable arms and legs: they swing around their joint discs
${loopKF("#stand-pb-aL", "{ rotation: [0, 60, 0] }", 0.35, f2(d - 0.45), 0.6)}
${loopKF("#stand-pb-aR", "{ rotation: [0, -60, 0] }", 0.35, f2(d - 0.45), 0.6)}
${loopKF("#stand-pb-lL", "{ rotation: [0, 22, 0] }", 0.5, f2(d - 0.6), 0.6)}
${loopKF("#stand-pb-lR", "{ rotation: [0, -22, 0] }", 0.5, f2(d - 0.6), 0.6)}
      tl.fromTo(["#stand-a0", "#stand-a1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.4);
${loopKF("#stand-a0", "{ opacity: [1, 0.3, 1] }", 0.55, f2(d - 0.65), 0.6)}
${loopKF("#stand-a1", "{ opacity: [1, 0.3, 1] }", 0.55, f2(d - 0.65), 0.6)}`));
}

// ================= BESTELLT: an order slip, a stamp hits it, crates stack up (c15, the punchline) =================
{
  const p = "bestellt";
  const [s, d] = S(p);
  const CR = [[440, 1300], [440, 1172], [440, 1044], [300, 1300]];
  scenes.push(scene(p, "Bestellzettel, Stempel knallt drauf, Kisten tuermen sich", s, d, "",
    `${box("bestellt-sl", "bestellt-stk", 128, 990, 280, 354, SLIP("bestellt-sl"))}
${box("bestellt-sp", "bestellt-stk", 240, 1080, 120, 165, STAMP(), "50% 100%")}
${CR.slice(0, 3).map(([l, t], i) => box(`bestellt-c${i}`, "bestellt-stk", l, t, 160, 128, CRATE(), "50% 100%")).join("\n")}`,
    `      gsap.set("#bestellt-sl", { rotation: -4 });
${pop("#bestellt-sl", 0, 0.85, 0.25)}
      // the stamp comes down and hits (the mark appears), then lifts away
      tl.fromTo("#bestellt-sp", { y: -50, opacity: 1 }, { y: 70, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.05);
      tl.set("#bestellt-sl-mk", { opacity: 1 }, 0.3);
      tl.to("#bestellt-sp", { keyframes: { scaleY: [1, 0.85, 1] }, duration: 0.15, ease: "none" }, 0.3);
      tl.to("#bestellt-sp", { y: -40, rotation: 14, x: 40, duration: 0.3, ease: "power2.out" }, 0.48);
      // the punchline hit: a jolt
      tl.to("#bestellt-out", { keyframes: { x: [0, -14, 12, -8, 5, 0], rotation: [0, -0.8, 0.6, -0.4, 0.2, 0] }, duration: 0.4, ease: "none" }, 0.32);
${CR.slice(0, 3).map((_, i) => `      tl.fromTo("#bestellt-c${i}", { y: ${i === 2 ? -40 : -90}, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, ${f2(0.45 + i * 0.25)});
      tl.to("#bestellt-c${i}", { keyframes: { scaleY: [1, 0.86, 1.04, 1] }, duration: 0.25, ease: "none" }, ${f2(0.7 + i * 0.25)});`).join("\n")}
${loopKF("#bestellt-sl", "{ rotation: [-4, -1, -4] }", 0.8, f2(d - 0.9), 1.0)}
${loopKF("#bestellt-sp", "{ y: [-40, -56, -40] }", 0.8, f2(d - 0.9), 0.7)}`));
}

// ================= FRAGE + loop: the plush bear waves, a speech bubble; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-sl`, `#${hp}-pb`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`];
  scenes.push(scene(p, "Pluesch-Teddy winkt, Sprechblase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-pb", "frage-stk", 150, 960, 330, 407, PLUSH("frage-pb", { bow: true }), "50% 100%")}
${box("frage-bb", "frage-stk", 520, 790, 300, 230, BUBBLE("frage-bb"), "20% 100%")}
${box("frage-h0", "frage-stk", 560, 1080, 80, 72, HEART())}
${box("frage-h1", "frage-stk", 700, 1120, 64, 58, HEART())}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1", { scale: 1, rotation: 0 });
${pop("#frage-pb", 0, 0.7, 0.3, 0, 30)}
      gsap.set("#frage-pb-aR", { svgOrigin: "214 208" }); gsap.set("#frage-pb-hd", { svgOrigin: "150 200" });
${loopKF("#frage-pb-aR", "{ rotation: [0, -50, 0] }", 0.25, f2(LOOP - 0.6), 0.5)}
${loopKF("#frage-pb-hd", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(LOOP - 0.6), 1.0)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
${[0, 1, 2].map((i) => loopKF(`#frage-bb-d${i}`, "{ y: [0, -14, 0] }", f2(0.45 + i * 0.12), f2(LOOP - 0.85 - i * 0.12), 0.6)).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#frage-h${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.5 + i * 0.2)});
${loopKF(`#frage-h${i}`, "{ scale: [1, 1.15, 1] }", f2(0.7 + i * 0.2), f2(LOOP - 1.1 - i * 0.2), 0.5)}`).join("\n")}
      // everything leaves in the last 6 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to(["#frage-pb", "#frage-bb", "#frage-h0", "#frage-h1"], { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" }, ${f2(LOOP - 0.2)});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit,
// "Februar 1637", stay together). "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption
// word (not in the 6-word limit), but its words count for the reading time.
// Fixed word gap: ONE source - every word box has GAPW/2 margins (each word is an inline-block, no text spaces between word boxes;
// "~" is a box of exactly GAPW). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// "[X]" inside a word: only X is a yellow keyword (Lilita 140 px), the rest of the word stays body text ("[RADAR]-Geräte.").
const HOOKW = ["#1902", "/", "Der", "*TEDDY", "heißt", "/", "wie", "ein", "Präsident?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["US-Präsident", "/", "Roosevelt", "geht", "/", "auf", "*{126}BÄRENJAGD."] },
  { id: "c03", words: ["Er", "findet", "/", "*KEINEN", "Bären."] },
  { id: "c04", words: ["Helfer", "binden", "einen", "/", "Bären", "*FEST."] },
  { id: "c05", words: ["Roosevelt", "soll", "ihn", "/", "*SCHIESSEN."] },
  { id: "c06", words: ["Doch", "er", "sagt:", "/", "*NEIN!"] },
  { id: "c07", words: ["Das", "wäre", "/", "*UNFAIR!"] },
  { id: "c08", words: ["Ein", "Zeichner", "macht", "/", "eine", "*{122}KARIKATUR."] },
  { id: "c09", words: ["Ein", "Ladenbesitzer", "/", "sieht", "die", "*ZEICHNUNG."] },
  { id: "c10", words: ["Seine", "Frau", "/", "näht", "einen", "/", "*{132}PLÜSCHBÄREN."] },
  { id: "c11", words: ["Im", "Schaufenster:", "/", "„[TEDDY’S]", "Bear“!"] },
  { id: "c12", words: ["„Teddy“", "ist", "der", "/", "Spitzname", "von", "/", "*THEODORE."] },
  { id: "c13", words: ["Gleichzeitig", "in", "/", "*{132}DEUTSCHLAND:"] },
  { id: "c14", words: ["Dort", "gibt", "es", "auch", "/", "*{132}PLÜSCHBÄREN!"] },
  { id: "c15", words: ["#1903", "/", "Ein", "Amerikaner", "/", "bestellt", "!3.000", "/", "!STÜCK!"], shake: "y" },
  { id: "c16", words: ["Wie", "heißt", "/", "*DEIN", "Teddy?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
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
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, `<span class="sp" style="display:inline-block;width:${GAPW}px;"></span>`)
    .replace(/\[([^\]]+)\]/g, `<span class="kwi">$1</span>`);
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr"${i ? ` style="margin:0 ${GAPW / 2}px 12px"` : ""}>${esc(w.slice(1))}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    let txt = k ? w.slice(1) : w, size = "";
    const m = txt.match(/^\{(\d+)\}(.*)$/);
    if (m) { size = ` style="font-size:${m[1]}px"`; txt = m[2]; }
    if (/\u202Fcm/.test(txt)) size = ` style="text-transform:none"`; // "2 cm": the unit stays lower case
    return `<span id="${c.id}-o${i}" class="${cls}"${size}><span id="${c.id}-w${i}" class="g">${esc(txt)}</span></span>`;
  });
  const inner = spans.join(""); // no text spaces between the word boxes: the margin of .w is the only word gap
  const cs = c.still || c.loop ? c.s : f2(c.s - LEAD), cd = f2(c.e - cs);
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${cs}" data-duration="${cd}" data-track-index="${track}" data-layout-allow-overlap><div id="${c.id}-in" class="ci">${inner}</div></div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") {
      bw += w.slice(1).split(/[ ~]/).length;
      if (!c.still && !c.loop) { const at = c.s; capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${at});\n`; full = Math.max(full, at + KD); } // the date badge comes with the new scene (at the cut), not before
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
  if (!c.hard) capJs += `      tl.to("#${c.id}-in", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 190); // punchline size: the largest type in the film
const BODY = +(process.env.BODY || 88);
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: ${BODY}px; line-height: 1.12; color: #fff; letter-spacing: 0.015em; word-spacing: 0; }
    .w { display: inline-block; margin: 0 ${GAPW / 2}px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .g { display: inline-block; white-space: nowrap; }
    .ci { transform-origin: 50% 30%; } /* exit: the whole caption block fades and scales as one (word gaps scale with the words, no spacing tween) */
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.16; text-transform: uppercase; letter-spacing: 0.01em; }
    .kwi { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; letter-spacing: 0.01em; }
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
