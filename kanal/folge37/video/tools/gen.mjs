// Generator for Folge 37 "Monopoly sollte warnen" (Staffel 4, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-36 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, numbers with a 16 px outline, plates appear as a whole and leave (>= 6 frames)
// before the next caption, Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop,
// every new scene is visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and
// every plate) is gone just before, no background detail behind the caption block.
// New in Folge 37 (all own flat drawings, NO real Monopoly design: no corner fields, no colour bars, no logo, no original tokens, no street
// names): three backgrounds (an inventor's workshop around 1904 with wainscot panels, a hanging lamp and a desk; a green felt games table;
// the channel's night blue); an own ROUND fantasy board (a ring of cream fields with little houses, trees, coins and hearts, a green land
// centre); a woman silhouette with a feather hat at a desk, drawing the board on a tilted drawing board; a cameo with her profile, a name
// card with a quill writing an (unreadable) flourish, an inkwell; a patent certificate with an own border, the board sketch, the number
// plate 748.626 and a red wax seal with ribbons; a magnifying glass over the board; block-figure game pieces (no original tokens) with
// faces, turned-out pockets and a crown; own play money with a heart; a money mountain; a warning triangle; the board split in two halves
// (plates 1 and 2); figures hand in hand with a heart; a closed games box with a "?"; a red stamp GEMEIN; a green check mark.
// People only as silhouettes (Lizzie Magie: hat, bun, high collar; no portrait).
// Klotz gag: he rolls a die (the die in his visible hand, shaken, thrown, it tumbles out of the picture); he collects a stack of play money
// in his hand; at "einer ALLES" bills keep raining onto it until it is an absurd wobbly tower; at "PLEITE" it topples out of the picture.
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
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", CREAMD = "#E9D9B8";
const SIL = "#34407A", SILD = "#283466", SILL = "#56649E";                                  // silhouette
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const BRASS = "#E2B44A", BRASSD = "#9C7420", STEEL = "#D7DEEA", STEELD = "#8D98AE";
const GLASS = "#9FD3F0", GLASSD = "#5E9CC2", GREEN = "#3FD17A", GREEND = "#239A55";
const ROOF = "#E0523E", ROOFD = "#9A2E22", WALL = "#FFF1D6", WALLD = "#D9C49A";
const GOLD = "#F5C542", GOLDD = "#B8861A", PAPER = "#F6EEDC", PAPERD = "#D8CBAE", PARCH = "#F3E2B8", PARCHD = "#C9A86A";
const LAND = "#7FC27A", LANDD = "#4E9A4E", TREE = "#3E9A4E", TREED = "#246A32";
const BILL = "#CDEFC0", BILLD = "#7FBF78", BILLL = "#E8FADF";                               // own play money (pale green, a heart)
const FIELD = ["#FFF1D6", "#F6DDAE"];                                                     // board fields: two cream tones only
const FIGC = { g: ["#3FD17A", "#23905A"], b: ["#5B8EF0", "#2F5CB8"], p: ["#B07AE8", "#7A46B8"], r: ["#FF6B6B", "#C23A3A"], o: ["#FFB03F", "#C27A12"] };
const WAX = "#D2322C", WAXD = "#8E1A16", WAXL = "#F06A5E";
const SEA = "#5FA8E8", SEAD = "#2F6EB0";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.5], ["c02", 2.3], ["c03", 2.0], ["c04", 2.7], ["c05", 2.3], ["c06", 2.3], ["c07", 2.3], ["c08", 2.3], ["c09", 2.3],
  ["c10", 2.3], ["c11", 2.7], ["c12", 2.7], ["c13", 2.5], ["c14", 2.0], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, frau: C.c02, name: C.c03, patent: C.c04, zeigen: C.c05, miete: C.c06, alles: C.c07, pleite: C.c08, warnung: C.c09,
  regeln: C.c10, alle: C.c11, heute: C.c12, gemein: C.c13, stimmt: C.c14, frage: [C.c15[0], DUR],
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

// ================= own drawings (Folge 37) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star = (cx, cy, R, r, n = 5) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// consecutive fromTo segments along a list of states (no keyframe tweens: cold seeks stay exact)
const seq = (sel, P, t0, d, ease = "none") => { const n = P.length - 1, sd = d / n; let o = "";
  const js = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${js(P[k])}, { ...${js(P[k + 1])}, duration: ${f2(sd)}, ease: "${ease}", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const HEARTP = "M50 84 C20 62 6 44 6 28 C6 12 20 4 32 4 C42 4 48 10 50 18 C52 10 58 4 68 4 C80 4 94 12 94 28 C94 44 80 62 50 84 Z";
const HEART = (col = RED) => SV(100, 90, `<path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M24 22 Q28 14 36 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
const heartAt = (cx, cy, s, col = RED, sw = 7) => `<g transform="translate(${f1(cx - 50 * s)} ${f1(cy - 44 * s)}) scale(${s})"><path d="${HEARTP}" fill="${col}" stroke="${K}" stroke-width="${f1(sw / s)}" stroke-linejoin="round"/></g>`;
const pt = (cx, cy, r, a) => `${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`;

// --- small icons in svg coordinates: a house (bottom centre cx, by), a tree, a coin with a heart, a die ---
const houseAt = (cx, by, s, roof = ROOF, wall = WALL) => { const w = 40 * s, h = 30 * s, sw = f1(Math.max(3, 5 * s));
  return `<path d="M${f1(cx - w / 2)} ${f1(by)} V${f1(by - h)} H${f1(cx + w / 2)} V${f1(by)} Z" fill="${wall}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<path d="M${f1(cx - w / 2 - 6 * s)} ${f1(by - h + 2 * s)} L${f1(cx)} ${f1(by - h - 24 * s)} L${f1(cx + w / 2 + 6 * s)} ${f1(by - h + 2 * s)} Z" fill="${roof}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<path d="M${f1(cx - 5 * s)} ${f1(by)} V${f1(by - 14 * s)} H${f1(cx + 5 * s)} V${f1(by)} Z" fill="${WOODD}"/>`; };
const treeAt = (cx, by, s) => `<path d="M${f1(cx - 4 * s)} ${f1(by)} V${f1(by - 18 * s)} H${f1(cx + 4 * s)} V${f1(by)} Z" fill="${WOODD}" stroke="${K}" stroke-width="${f1(Math.max(2.5, 4 * s))}"/><path d="${circ(cx, by - 30 * s, 17 * s)}" fill="${TREE}" stroke="${K}" stroke-width="${f1(Math.max(3, 5 * s))}"/><path d="${circ(cx - 5 * s, by - 35 * s, 5 * s)}" fill="#6CC27A"/>`;
const coinAt = (cx, cy, r) => `<path d="${circ(cx, cy, r)}" fill="${GOLD}" stroke="${K}" stroke-width="${f1(Math.max(3, r * 0.2))}"/><path d="${circ(cx, cy, r * 0.68)}" fill="none" stroke="${GOLDD}" stroke-width="${f1(Math.max(2, r * 0.12))}"/>${heartAt(cx, cy + r * 0.04, r * 0.0085, GOLDD, Math.max(2, r * 0.08))}`;
const pips = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const dieAt = (cx, cy, s, n, rot = 0) => `<g transform="translate(${cx} ${cy}) rotate(${rot})"><path d="${rr(-s / 2, -s / 2, s, s, s * 0.2)}" fill="#fff" stroke="${K}" stroke-width="${f1(Math.max(3, s * 0.08))}"/>${pips[n].map(([a, b]) => `<path d="${circ(a * s * 0.25, b * s * 0.25, s * 0.085)}" fill="${n === 1 ? RED : K}"/>`).join("")}</g>`;
const DIE = (n = 5) => SV(100, 100, dieAt(50, 50, 86, n));

// --- own play money: a pale green bill with a heart in a round medallion (viewBox 160 x 96) ---
const BILLSVG = () => SV(160, 96, `<path d="${rr(4, 4, 152, 88, 10)}" fill="${BILL}" stroke="${K}" stroke-width="6"/><path d="${rr(16, 15, 128, 66, 8)}" fill="none" stroke="${BILLD}" stroke-width="4"/>
  <path d="${circ(80, 48, 24)}" fill="${BILLL}" stroke="${BILLD}" stroke-width="4"/>${heartAt(80, 50, 0.3, RED, 4)}<path d="${circ(32, 30, 6)} ${circ(128, 66, 6)}" fill="${BILLD}"/>`);
const billAt = (cx, cy, s, rot) => `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(rot)}) scale(${s}) translate(-80 -48)">${inner(BILLSVG())}</g>`;
// --- a pile of coins (viewBox 200 x 150): three stacks ---
const COINS = () => { let o = ""; for (const [x, n] of [[50, 3], [100, 5], [150, 2]]) for (let i = 0; i < n; i++) o += `<path d="${ell(x, 130 - i * 18, 36, 13)}" fill="${i === n - 1 ? GOLD : GOLDD}" stroke="${K}" stroke-width="6"/>`;
  return SV(200, 150, o + `<path d="${ell(100, 130 - 4 * 18, 22, 7)}" fill="none" stroke="${GOLDD}" stroke-width="4"/>`); };

// --- the ROUND fantasy board (viewBox 500 x 500): a wooden rim, a ring of 16 cream fields with icons (house, tree, coin, heart), a green land
// centre with a river, houses and trees; no corners, no colour bars, no names ---
const BOARD = (o = {}) => {
  const N = 16, cx = 250, cy = 250, R1 = 232, R0 = 160;
  let fl = "", ic = "";
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * 2 * Math.PI - Math.PI / 2 - Math.PI / N, a1 = a0 + (2 * Math.PI) / N, am = (a0 + a1) / 2;
    fl += `<path d="M${pt(cx, cy, R0, a0)} L${pt(cx, cy, R1, a0)} A${R1} ${R1} 0 0 1 ${pt(cx, cy, R1, a1)} L${pt(cx, cy, R0, a1)} A${R0} ${R0} 0 0 0 ${pt(cx, cy, R0, a0)} Z" fill="${FIELD[i % 2]}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
    const x = cx + 197 * Math.cos(am), y = cy + 197 * Math.sin(am);
    const k = i % 4;
    ic += k === 0 ? houseAt(x, y + 13, 0.78, [ROOF, "#5B8EF0", "#B07AE8", "#3FB06A"][(i / 4) | 0]) : k === 1 ? treeAt(x, y + 22, 0.72) : k === 2 ? coinAt(x, y, 15) : heartAt(x, y + 1, 0.3, RED, 4);
  }
  const land = `<path d="${circ(cx, cy, R0)}" fill="${LAND}" stroke="${K}" stroke-width="6"/>
    <path d="M120 300 C170 270 200 330 250 300 C300 270 330 320 382 288" fill="none" stroke="${SEA}" stroke-width="16" stroke-linecap="round"/>
    ${treeAt(160, 250, 1.1)}${treeAt(330, 236, 0.95)}${houseAt(215, 232, 1.25)}${houseAt(282, 214, 1.05, "#5B8EF0")}${houseAt(250, 368, 1.05, "#B07AE8")}${treeAt(318, 372, 0.85)}`;
  const dice = o.dice ? `${dieAt(206, 300, 52, 5, -14)}${dieAt(286, 322, 52, 3, 12)}` : "";
  return SV(500, 500, `<path d="${circ(cx, cy, 246)}" fill="${WOODL}" stroke="${K}" stroke-width="9"/><path d="${circ(cx, cy, 238)}" fill="none" stroke="${WOOD}" stroke-width="6"/>${fl}${ic}${land}${dice}`);
};
// one half of the board (the cut side gets a dark edge); side L shows x 0-250, R x 250-500
const HALF = (side) => `<svg viewBox="${side === "L" ? 0 : 250} 0 250 500" width="100%" height="100%" overflow="hidden">${inner(BOARD())}<path d="M250 0 V500" stroke="${K}" stroke-width="14"/></svg>`;

// --- block-figure game piece (viewBox 120 x 210): a rounded block head, a block body, a base slab; own design, no original token ---
const FIG = (c, o = {}) => {
  const [col, dk] = FIGC[c];
  const arm = { down: ["M32 108 Q16 132 18 162", "M88 108 Q104 132 102 162"], up: ["M32 106 Q10 84 10 52", "M88 106 Q110 84 110 52"], out: ["M32 112 Q8 118 -20 122", "M88 112 Q112 118 140 122"] }[o.arms || "down"];
  const hand = { down: [[18, 164], [102, 164]], up: [[10, 50], [110, 50]], out: [[-22, 122], [142, 122]] }[o.arms || "down"];
  const mouth = { happy: `<path d="M46 66 Q60 78 74 66" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
    sad: `<path d="M47 74 Q60 63 73 74" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
    grin: `<path d="M42 62 Q60 86 78 62 Z" fill="${K}"/><path d="M50 72 Q60 78 70 72" fill="none" stroke="#FF8FA0" stroke-width="5" stroke-linecap="round"/>`,
    smug: `<path d="M46 68 Q62 76 76 62" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` }[o.mood || "happy"];
  const brows = o.mood === "sad" ? `<path d="M40 43 L54 37 M80 43 L66 37" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` : o.mood === "smug" ? `<path d="M40 40 L54 37 M66 37 L80 40" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` : "";
  const pockets = o.pockets ? `<path d="M22 140 L6 166 Q18 180 30 168 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M98 140 L114 166 Q102 180 90 168 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : "";
  const crown = o.crown ? `<path d="M30 24 L34 -16 L48 4 L60 -22 L72 4 L86 -16 L90 24 Z" fill="${GOLD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(60, 8, 6)}" fill="${RED}" stroke="${K}" stroke-width="3"/>` : "";
  return SV(120, 210, `${arm.map((d) => outl(d, col, 16, 10)).join("")}${hand.map(([x, y]) => `<path d="${circ(x, y, 11)}" fill="${col}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(6, 186, 108, 22, 8)}" fill="${dk}" stroke="${K}" stroke-width="6"/>
  <path d="M30 94 H90 Q98 94 99 102 L106 182 Q106 190 98 190 H22 Q14 190 14 182 L21 102 Q22 94 30 94 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M26 104 L22 176" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>${pockets}
  <path d="${rr(24, 18, 72, 70, 20)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M34 34 Q38 26 46 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>
  <path d="${circ(47, 50, 7)} ${circ(73, 50, 7)}" fill="${K}"/><path d="${circ(49, 48, 2.4)} ${circ(75, 48, 2.4)}" fill="#fff"/>${brows}${mouth}${crown}`);
};

// --- a money mountain (viewBox 460 x 520): a mound of own bills and coins, a few houses on the slopes; the peak at (230, 150) ---
const MOUNT = (seed) => {
  const R = mulberry32(seed);
  let o = `<path d="M8 512 C40 380 120 230 230 150 C340 230 420 380 452 512 Z" fill="${BILLD}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`;
  const pts = [];
  for (let k = 0; k < 46; k++) { const y = 190 + R() * 300, half = ((y - 150) / 362) * 210, x = 230 + (R() * 2 - 1) * half * 0.86; pts.push([x, y]); }
  pts.sort((a, b) => a[1] - b[1]);
  pts.forEach(([x, y], k) => { o += k % 5 === 4 ? coinAt(x, y, 17) : billAt(x, y, 0.42 + R() * 0.12, R() * 70 - 35); });
  o += houseAt(130, 470, 1.1) + houseAt(345, 490, 1.0, "#5B8EF0") + houseAt(290, 330, 0.9, "#B07AE8") + coinAt(176, 300, 20);
  return SV(460, 520, o);
};

// --- a woman silhouette with a feather hat, seated, facing right, writing with a quill (viewBox 320 x 470); arm group id `${p}-arm` ---
const WHEAD = (fill = SIL) => `<path d="M100 96 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0" fill="${fill}" stroke="${K}" stroke-width="6"/>
  <path d="M138 132 H164 V166 H138 Z" fill="${fill}" stroke="${K}" stroke-width="6"/>
  <path d="M150 66 C178 66 188 84 186 98 L198 112 L186 116 C188 132 176 140 160 140 C136 142 116 126 116 102 C116 80 130 66 150 66 Z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M116 46 C82 18 50 14 30 26 C56 28 84 42 108 62 Z" fill="${SILL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M112 72 Q114 30 152 28 Q190 30 192 72 Z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M74 80 Q150 54 230 72 Q154 92 74 80 Z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M114 62 Q152 54 190 62" fill="none" stroke="${SILL}" stroke-width="8"/><path d="${circ(184, 54, 11)}" fill="#E8553A" stroke="${K}" stroke-width="5"/>`;
const WOMAN = (p) => SV(320, 470, `<path d="M64 200 H90 V462 H64 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="M70 214 H84" stroke="${WOOD}" stroke-width="6"/>
  <path d="M112 262 H182 Q234 266 240 298 L256 458 Q180 470 100 458 Q94 360 112 262 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M126 290 Q180 286 226 300" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M120 164 Q150 152 180 164 L188 204 Q192 240 178 268 H118 Q108 232 112 202 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${WHEAD()}
  <g id="${p}-arm">${outl("M168 184 Q196 236 236 236 L292 222", SIL, 24, 12)}<path d="${ell(166, 186, 22, 26)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
    <path d="M300 222 L346 156" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M314 202 C318 176 336 154 352 146 C350 168 336 192 318 210 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${circ(296, 222, 13)}" fill="${SIL}" stroke="${K}" stroke-width="6"/></g>`);
// --- a desk with a tilted drawing board (viewBox 560 x 400): the paper shows the round board being drawn (ids `${p}-sk0..2`), houses `${p}-h0..2` ---
const DESK = (p) => SV(560, 400, `<path d="M30 318 H58 V398 H30 Z M502 318 H530 V398 H502 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(0, 250, 560, 30, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M18 280 H542 V322 H18 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(250, 292, 60, 16, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <path d="M60 252 L100 34 H400 L440 252 Z" fill="${WOODL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 238 L116 54 H384 L416 238 Z" fill="${PAPER}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path id="${p}-sk0" d="M250 70 A132 76 0 1 1 249.9 70 Z" fill="none" stroke="${SIL}" stroke-width="7" stroke-linecap="round"/>
  <path id="${p}-sk1" d="M250 104 A82 42 0 1 1 249.9 104 Z" fill="none" stroke="${SIL}" stroke-width="6" stroke-linecap="round"/>
  <path id="${p}-sk2" d="M250 70 V104 M382 146 H332 M250 222 V188 M118 146 H168 M343 92 L308 116 M343 200 L308 176 M157 200 L192 176 M157 92 L192 116" fill="none" stroke="${SIL}" stroke-width="5" stroke-linecap="round"/>
  <g id="${p}-h0">${houseAt(222, 150, 0.85)}</g><g id="${p}-h1">${houseAt(276, 160, 0.75, "#5B8EF0")}</g><g id="${p}-h2">${treeAt(250, 186, 0.6)}</g>
  <path d="M470 252 V214 Q470 202 482 202 H508 Q520 202 520 214 V252 Z" fill="#2A3460" stroke="${K}" stroke-width="6"/><path d="M482 202 V192 H508 V202" fill="#2A3460" stroke="${K}" stroke-width="5"/><path d="M476 230 H514" stroke="#5E9CC2" stroke-width="5" opacity=".6"/>`);
// --- a cameo with her profile (viewBox 300 x 360) ---
const CAMEO = () => SV(300, 360, `<path d="${ell(150, 180, 142, 172)}" fill="${GOLD}" stroke="${K}" stroke-width="9"/><path d="${ell(150, 180, 118, 148)}" fill="#BFD8F2" stroke="${GOLDD}" stroke-width="8"/>
  ${[...Array(12)].map((_, i) => { const a = (i / 12) * 2 * Math.PI; return `<path d="${circ(150 + 130 * Math.cos(a), 180 + 160 * Math.sin(a), 6)}" fill="${GOLDD}"/>`; }).join("")}
  <g transform="translate(18 64) scale(0.86)">${WHEAD()}<path d="M120 164 Q150 152 180 164 L196 230 Q150 246 104 230 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
// --- a name card with a flourish signature (no readable text; viewBox 520 x 260), the flourish id `${p}-sg` ---
const NCARD = (p) => SV(520, 260, `<path d="${rr(6, 6, 508, 248, 18)}" fill="${PAPER}" stroke="${K}" stroke-width="8"/><path d="${rr(22, 22, 476, 216, 12)}" fill="none" stroke="${GOLD}" stroke-width="7"/>
  <path id="${p}-sg" d="M70 170 C80 90 120 70 118 130 C116 176 96 186 108 150 C120 116 150 104 160 140 C166 166 182 160 192 132 C200 110 214 112 214 140 C214 160 232 160 242 136 C254 108 270 118 266 146 C262 172 288 166 300 136 C312 106 330 102 336 134 C340 156 362 158 380 128 C394 104 414 104 420 132 C426 160 446 150 462 120" fill="none" stroke="${SIL}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M70 204 H462" stroke="${PAPERD}" stroke-width="6" stroke-linecap="round"/>`);
const QUILL = () => SV(160, 220, `<path d="M16 210 L66 120" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M10 216 L24 196 L30 202 Z" fill="${K}"/>
  <path d="M40 166 C40 100 90 30 150 8 C150 70 110 140 52 176 Z" fill="${CREAM}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M50 168 C80 120 110 70 146 14" fill="none" stroke="${CREAMD}" stroke-width="5"/>`);
const INKWELL = () => SV(170, 180, `<path d="M20 170 Q14 110 40 90 H130 Q156 110 150 170 Z" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M56 90 V64 H114 V90" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M48 60 H122" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M36 128 Q38 106 56 100" fill="none" stroke="#9FD3F0" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="M140 172 Q170 176 164 160" fill="none" stroke="#2A3460" stroke-width="8" stroke-linecap="round"/>`);
// --- a patent certificate (viewBox 600 x 640): rolled ends, an own double border, a laurel-and-star header, text bars, the board sketch ---
const CERT = () => SV(600, 640, `<path d="M30 22 H570 V618 H30 Z" fill="${PARCH}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(6, 0, 588, 44, 22)} ${rr(6, 596, 588, 44, 22)}" fill="${PARCHD}" stroke="${K}" stroke-width="7"/><path d="M40 22 H560 M40 618 H560" stroke="${K}" stroke-width="4"/>
  <path d="M56 58 H544 V582 H56 Z" fill="none" stroke="${WOODD}" stroke-width="5"/><path d="M68 70 H532 V570 H68 Z" fill="none" stroke="${WOODD}" stroke-width="3"/>
  ${[[68, 70], [532, 70], [68, 570], [532, 570]].map(([x, y]) => `<path d="${circ(x, y, 10)}" fill="${GOLD}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="${star(300, 104, 26, 11)}" fill="${GOLD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${[-1, 1].map((sd) => `<path d="M${300 + sd * 40} 124 Q${300 + sd * 100} 120 ${300 + sd * 130} 84" fill="none" stroke="${TREED}" stroke-width="6" stroke-linecap="round"/>` + [0, 1, 2].map((k) => `<path d="${ell(300 + sd * (62 + k * 26), 116 - k * 10, 12, 6)}" fill="${TREE}" stroke="${K}" stroke-width="3" transform="rotate(${sd * -30} ${300 + sd * (62 + k * 26)} ${116 - k * 10})"/>`).join("")).join("")}
  <path d="M150 150 H450 M190 172 H410" stroke="${PARCHD}" stroke-width="8" stroke-linecap="round"/>
  <path d="${circ(300, 262, 70)}" fill="none" stroke="${SIL}" stroke-width="7"/><path d="${circ(300, 262, 42)}" fill="${LAND}" fill-opacity=".5" stroke="${SIL}" stroke-width="5"/>
  ${[...Array(12)].map((_, i) => { const a = (i / 12) * 2 * Math.PI; return `<path d="M${pt(300, 262, 42, a)} L${pt(300, 262, 70, a)}" stroke="${SIL}" stroke-width="4"/>`; }).join("")}${houseAt(300, 274, 0.8)}
  <path d="M110 500 H300 M110 530 H250" stroke="${PARCHD}" stroke-width="8" stroke-linecap="round"/><path d="M110 470 C130 440 150 470 170 452 C190 436 200 470 230 450" fill="none" stroke="${SIL}" stroke-width="5" stroke-linecap="round"/>`);
// --- a red wax seal with two ribbon tails (viewBox 170 x 200) ---
const SEAL = () => { let d = ""; for (let i = 0; i <= 24; i++) { const a = (i / 24) * 2 * Math.PI, r = i % 2 ? 66 : 74; d += `${i ? "L" : "M"}${pt(85, 80, r, a)} `; }
  return SV(170, 200, `<path d="M60 120 L40 196 L62 182 L74 198 L84 124 Z M110 120 L130 196 L108 182 L96 198 L86 124 Z" fill="${WAX}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${d}Z" fill="${WAX}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(85, 80, 48)}" fill="none" stroke="${WAXD}" stroke-width="7"/>${heartAt(85, 82, 0.5, WAXL, 5)}
  <path d="M50 52 Q60 36 78 32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>`); };
// --- a magnifying glass (viewBox 320 x 320): lens centre (128, 128) r 104; inside a magnified house with a coin ---
const MAG = (p) => SV(320, 320, `<defs><clipPath id="${p}-lc"><path d="${circ(128, 128, 100)}"/></clipPath></defs>
  <path d="M206 206 L300 300" stroke="${K}" stroke-width="44" stroke-linecap="round"/><path d="M206 206 L300 300" stroke="${WOOD}" stroke-width="30" stroke-linecap="round"/>
  <path d="${circ(128, 128, 100)}" fill="#E4F4FF" fill-opacity=".55"/>
  <g clip-path="url(#${p}-lc)">${houseAt(118, 178, 2.6)}${coinAt(194, 96, 30)}</g>
  <path d="${circ(128, 128, 104)}" fill="none" stroke="${K}" stroke-width="28"/><path d="${circ(128, 128, 104)}" fill="none" stroke="${BRASS}" stroke-width="16"/>
  <path d="M66 92 Q82 58 120 48" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".75"/>`);
// --- a warning triangle with an exclamation mark (viewBox 320 x 284) ---
const WARN = () => SV(320, 284, `<path d="M160 14 Q172 14 180 28 L306 248 Q314 266 296 270 H24 Q6 266 14 248 L140 28 Q148 14 160 14 Z" fill="${YEL}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>
  <path d="M160 52 L270 244 H50 Z" fill="none" stroke="${RED}" stroke-width="12" stroke-linejoin="round"/>
  <path d="M160 100 V184" stroke="${K}" stroke-width="28" stroke-linecap="round"/><path d="${circ(160, 222, 15)}" fill="${K}"/>`);
const WARNRING = () => SV(320, 284, `<path d="M160 14 Q172 14 180 28 L306 248 Q314 266 296 270 H24 Q6 266 14 248 L140 28 Q148 14 160 14 Z" fill="none" stroke="${YEL}" stroke-width="10" stroke-linejoin="round"/>`);
// --- an open empty purse with a little moth (viewBox 260 x 200) ---
const PURSE = () => SV(260, 200, `<path d="M30 80 Q20 190 130 192 Q240 190 230 80 Z" fill="#B0603A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 80 Q130 40 230 80 Q130 110 30 80 Z" fill="#3A1A10" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M60 70 Q70 36 100 40 M200 70 Q190 36 160 40" fill="none" stroke="${BRASS}" stroke-width="10" stroke-linecap="round"/><path d="${circ(100, 40, 9)} ${circ(160, 40, 9)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <path d="M60 150 Q130 170 200 150" fill="none" stroke="#7A3A1E" stroke-width="6" stroke-linecap="round"/>`);
const MOTH = (p) => SV(120, 100, `<g id="${p}-wl"><path d="M58 50 C30 10 6 24 10 50 C14 70 40 70 58 54 Z" fill="#E9E4D8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <g id="${p}-wr"><path d="M62 50 C90 10 114 24 110 50 C106 70 80 70 62 54 Z" fill="#E9E4D8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <path d="${ell(60, 54, 8, 20)}" fill="#8A7A66" stroke="${K}" stroke-width="4"/><path d="M56 36 Q50 22 42 20 M64 36 Q70 22 78 20" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`);
// --- a big green check mark in a circle (viewBox 400 x 400) ---
const CHECK = () => SV(400, 400, `<path d="${circ(200, 200, 186)}" fill="${GREEN}" stroke="${K}" stroke-width="12"/><path d="${circ(200, 200, 156)}" fill="none" stroke="#7FE8A6" stroke-width="8" opacity=".7"/>
  ${outl("M108 206 L174 270 L296 134", "#fff", 40, 18)}<path d="M96 120 Q120 76 170 60" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`);
// --- an own fantasy globe (viewBox 420 x 420): sea, green blobs, a meridian grid ---
const GLOBE = () => SV(420, 420, `<path d="${circ(210, 210, 196)}" fill="${SEA}" stroke="${K}" stroke-width="11"/>
  <path d="M110 110 C150 80 210 96 214 140 C218 180 170 176 160 214 C150 250 110 244 96 206 C84 172 80 134 110 110 Z" fill="${LAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M252 220 C292 196 344 214 340 262 C336 312 292 340 262 318 C236 300 222 244 252 220 Z" fill="${LAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M270 92 C296 80 330 98 320 124 C306 146 270 128 270 92 Z" fill="${LAND}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M210 14 C130 80 130 340 210 406 M210 14 C290 80 290 340 210 406 M20 210 H400 M44 120 H376 M44 300 H376" fill="none" stroke="#fff" stroke-width="4" opacity=".35"/>
  <path d="M96 96 Q130 56 184 44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`);
// --- a closed games box (own design: blue box, a lid with a yellow "?" medallion, two dice on the front; viewBox 420 x 300), lid id `${p}-ld` ---
const GAMEBOX = (p) => SV(420, 300, `<path d="${rr(26, 130, 368, 160, 14)}" fill="#2F5CB8" stroke="${K}" stroke-width="9"/>${dieAt(120, 214, 64, 5, -10)}${dieAt(300, 218, 64, 3, 12)}
  <g id="${p}-ld"><path d="M14 74 L46 26 H374 L406 74 Z" fill="#8FB2F6" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${rr(8, 70, 404, 80, 12)}" fill="#5B8EF0" stroke="${K}" stroke-width="9"/>
  <path d="${circ(210, 110, 50)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><g transform="translate(182 66) scale(0.56 0.62)">${inner(QM(RED))}</g>
  <path d="M40 92 H130 M290 92 H380" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/></g>`);
// --- the four friends hand in hand (viewBox 760 x 240): block figures with arms out, the hands overlap ---
const FRIENDS = (p) => SV(760, 240, ["b", "g", "p", "o"].map((c, i) => `<g id="${p}-f${i}">${nest(40 + i * 170, 20, 120, 210, 120, 210, FIG(c, { arms: "out", mood: i % 2 ? "grin" : "happy" }))}</g>`).join(""));

// ================= HOOK picture (frame 0 = thumbnail motif): the round board with two dice, a warning triangle with "!" above it =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-bd`, cls, 110, 860, 560, 560, BOARD({ dice: true }))}
${box(`${p}-wn`, cls, 650, 790, 300, 266, WARN(), "50% 100%")}
${SPARKS(p, [[600, 860], [130, 840], [960, 1140]], 54).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-bd", { rotation: 0, scale: 1 }); gsap.set("#${p}-wn", { rotation: 0, scale: 1 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-bd`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 1.25)}
${loopKF(`#${p}-wn`, "{ rotation: [0, 4, 0, -4, 0], scale: [1, 1.06, 1, 1.06, 1] }", 0, d, 1.25)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: rundes Fantasie-Spielbrett mit Wuerfeln, Warndreieck mit Ausrufezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= FRAU (1904): a woman silhouette with a feather hat at her desk draws the round board on a tilted drawing board (c02) =================
{
  const p = "frau";
  const [s, d] = S(p);
  scenes.push(scene(p, "Frauen-Silhouette mit Hut am Schreibtisch zeichnet das runde Brett", s, d, "",
    `${box("frau-dk", "frau-stk", 330, 1010, 560, 400, DESK(p), "50% 100%")}
${box("frau-wm", "frau-stk", 100, 950, 320, 470, WOMAN(p), "50% 100%")}
${SPARKS(p, [[780, 960], [560, 920], [900, 1180]], 50)}`,
    `${pop("#frau-dk", 0, 0.9, 0.25)}
${pop("#frau-wm", 0, 0.9, 0.25, 0, 24)}
      gsap.set("#frau-arm", { svgOrigin: "168 186" });
${loopKF("#frau-arm", "{ rotation: [0, -4, 1, -3, 0] }", 0.2, f2(d - 0.3), 0.45)}
${[0, 1, 2].map((i) => `      tl.fromTo("#frau-sk${i}", { strokeDasharray: 900, strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: ${[0.7, 0.5, 0.4][i]}, ease: "power1.inOut", immediateRender: true }, ${[0.1, 0.7, 1.1][i]});`).join("\n")}
${[0, 1, 2].map((i) => `      gsap.set("#frau-h${i}", { transformOrigin: "50% 100%" });
      tl.fromTo("#frau-h${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(1.3 + i * 0.18)});`).join("\n")}
      tl.fromTo(["#frau-s0", "#frau-s1", "#frau-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.6);
${twinkle(p, 3, 1.6, f2(d - 1.7))}`));
}

// ================= NAME: a cameo with her profile, a quill writes a flourish on a name card, an inkwell (c03) =================
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kamee mit ihrem Profil, Feder schreibt Schnoerkel auf Namenskarte, Tintenfass", s, d, "",
    `${box("name-cm", "name-stk", 170, 720, 300, 360, CAMEO(), "50% 100%")}
${box("name-nc", "name-stk", 380, 1080, 520, 260, NCARD(p))}
${box("name-ik", "name-stk", 130, 1230, 170, 180, INKWELL(), "50% 100%")}
${box("name-ql", "name-stk", 760, 900, 160, 220, QUILL(), "0% 100%")}
${SPARKS(p, [[620, 780], [900, 840], [560, 1000]], 50)}`,
    `${pop("#name-cm", 0, 0.85, 0.25, -6)}
${pop("#name-nc", 0, 0.85, 0.25)}
${pop("#name-ik", 0, 0.85, 0.25)}
      tl.fromTo("#name-sg", { strokeDasharray: 1500, strokeDashoffset: 1500 }, { strokeDashoffset: 0, duration: 1.1, ease: "none", immediateRender: true }, 0.15);
      tl.fromTo("#name-ql", { x: -400, y: 60 }, { x: 0, y: 0, duration: 1.1, ease: "none", immediateRender: true }, 0.15);
${loopKF("#name-ql", "{ rotation: [0, -8, 0, 6, 0] }", 0.15, 1.1, 0.28)}
${loopKF("#name-cm", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.fromTo(["#name-s0", "#name-s1", "#name-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.25);
${twinkle(p, 3, 1.25, f2(d - 1.35))}`));
}

// ================= PATENT: the certificate with the number plate, a red wax seal is pressed on (c04) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde mit eigenem Rahmen, Nummer 748.626, rotes Wachssiegel", s, d, "",
    `${box("patent-ct", "patent-stk", 180, 784, 580, 619, CERT(), "50% 100%")}
${plate("patent-nr", 230, 1108, 480, 112, "Nr. 748.626", 76, `background:${CREAM};`)}
${box("patent-sl", "patent-stk", 598, 1205, 164, 193, SEAL())}
${SPARKS(p, [[860, 900], [120, 1000], [880, 1180]], 50)}`,
    `${pop("#patent-ct", 0, 0.85, 0.28, 0, 30)}
${popWhole("#patent-nr", 0.3)}
      tl.fromTo("#patent-sl", { opacity: 0, scale: 1.3, y: -90, rotation: -20 }, { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.6);
      tl.to("#patent-sl", { keyframes: { scaleX: [1, 1.12, 0.96, 1], scaleY: [1, 0.88, 1.04, 1] }, duration: 0.3, ease: "none" }, 0.82);
      tl.to("#patent-ct", { keyframes: { y: [0, 8, 0] }, duration: 0.2, ease: "none" }, 0.82);
${loopKF("#patent-ct", "{ rotation: [0, -1, 0, 1, 0] }", 1.1, f2(d - 1.2), 1.0)}
${plateOut("#patent-nr", d)}
      tl.fromTo(["#patent-s0", "#patent-s1", "#patent-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.85);
${twinkle(p, 3, 0.85, f2(d - 0.95))}`));
}

// ================= ZEIGEN: her board, a magnifying glass moves over it (c05) =================
{
  const p = "zeigen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ihr rundes Brett, Lupe gleitet darueber (vergroessert Haus und Muenze)", s, d, "",
    `${box("zeigen-bd", "zeigen-stk", 130, 800, 520, 520, BOARD())}
${box("zeigen-mg", "zeigen-stk", 470, 760, 320, 320, MAG(p), "40% 40%")}`,
    `${pop("#zeigen-bd", 0, 0.85, 0.25)}
${pop("#zeigen-mg", 0, 0.7, 0.25, 10)}
      tl.fromTo("#zeigen-mg", { x: 0, y: 0 }, { x: -230, y: 120, duration: 0.8, ease: "sine.inOut", immediateRender: false }, 0.3);
      tl.fromTo("#zeigen-mg", { x: -230, y: 120 }, { x: -90, y: 260, duration: 0.7, ease: "sine.inOut", immediateRender: false }, 1.1);
      tl.fromTo("#zeigen-mg", { scale: 1 }, { scale: 1.08, duration: 0.3, ease: "power2.out", immediateRender: false }, 1.8);
${loopKF("#zeigen-bd", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= MIETE: a payer (blue) gives bills to the owner (green) of a house on a field (c06) =================
{
  const p = "miete";
  const [s, d] = S(p);
  const FROM = [190, 1110], TO = [690, 1250];
  const billFly = (i, t0) => { const H = [FROM, [440, 900 + i * 20], TO]; const P = [0, 0.25, 0.5, 0.75, 1].map((k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k;
      return { x: f1(a * H[0][0] + b * H[1][0] + c * H[2][0] - FROM[0]), y: f1(a * H[0][1] + b * H[1][1] + c * H[2][1] - FROM[1]), rotation: f1(-20 + 40 * k + i * 6) }; });
    return `      tl.fromTo("#miete-b${i}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: true }, ${f2(t0)});
${seq(`#miete-b${i}`, P, f2(t0), 0.5)}      tl.to("#miete-b${i}", { y: ${f1(P[4].y + 70 - i * 22)}, rotation: ${[-8, 6, -3][i]}, duration: 0.15, ease: "power2.in" }, ${f2(t0 + 0.5)});`; };
  scenes.push(scene(p, "Haus auf einem Feld, blaue Figur zahlt Spielgeld an gruene Besitzer-Figur", s, d, "",
    `${box("miete-fd", "miete-stk", 300, 1180, 320, 150, SV(320, 150, `<path d="M20 30 Q160 -6 300 30 L280 140 Q160 116 40 140 Z" fill="${FIELD[1]}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`))}
${box("miete-hs", "miete-stk", 330, 920, 260, 300, SV(260, 300, houseAt(130, 292, 5.2)), "50% 100%")}
${box("miete-pa", "miete-stk", 130, 1100, 130, 228, FIG("b", { mood: "sad" }), "50% 100%")}
${box("miete-ow", "miete-stk", 640, 1070, 140, 245, FIG("g", { mood: "grin", arms: "up" }), "50% 100%")}
${[0, 1, 2].map((i) => box(`miete-b${i}`, "miete-stk", FROM[0] - 60, FROM[1] - 36, 120, 72, BILLSVG())).join("\n")}`,
    `${pop("#miete-fd", 0, 0.85, 0.22)}
${pop("#miete-hs", 0, 0.8, 0.25, 0, 30)}
${pop("#miete-pa", 0, 0.8, 0.25)}
${pop("#miete-ow", 0, 0.8, 0.25)}
${[0, 1, 2].map((i) => billFly(i, 0.35 + i * 0.4)).join("\n")}
${loopKF("#miete-ow", "{ y: [0, -14, 0] }", 0.6, f2(d - 0.7), 0.45)}
${loopKF("#miete-pa", "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 0.9)}`));
}

// ================= ALLES: one figure (crown) on top of a money mountain; bills rain onto it (c07) =================
{
  const p = "alles";
  const [s, d] = S(p);
  scenes.push(scene(p, "Eine Figur mit Krone thront auf einem Geldberg, Scheine regnen dazu", s, d, "",
    `${box("alles-mt", "alles-stk", 105, 910, 415, 469, MOUNT(37), "50% 100%")}
${box("alles-fg", "alles-stk", 250, 810, 130, 228, FIG("g", { crown: true, arms: "up", mood: "grin" }), "50% 100%")}
${[0, 1, 2, 3].map((i) => box(`alles-r${i}`, "alles-stk", [150, 300, 420, 220][i], 660, 100, 60, BILLSVG())).join("\n")}
${SPARKS(p, [[860, 880], [900, 1090], [950, 1300]], 52)}`,
    `${pop("#alles-mt", 0, 0.8, 0.3, 0, 30)}
${pop("#alles-fg", 0.05, 0.6, 0.3, 0, -40)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#alles-r${i}", { opacity: 0, y: 0, rotation: ${i * 30 - 40} }, { opacity: 1, y: 40, rotation: ${i * 30 - 20}, duration: 0.15, ease: "none", immediateRender: true }, ${f2(0.3 + i * 0.3)});
      tl.fromTo("#alles-r${i}", { y: 40 }, { y: ${[330, 260, 360, 300][i]}, rotation: ${i * 30 + 10}, duration: 0.4, ease: "power2.in", immediateRender: false }, ${f2(0.45 + i * 0.3)});
      tl.to("#alles-r${i}", { opacity: 0, scale: 0.6, duration: 0.1, ease: "none" }, ${f2(0.85 + i * 0.3)});`).join("\n")}
${[0, 1, 2, 3].map((i) => `      tl.to("#alles-mt", { keyframes: { scaleX: [1, 1.025, 1], scaleY: [1, 0.975, 1] }, duration: 0.2, ease: "none" }, ${f2(0.85 + i * 0.3)});`).join("\n")}
${loopKF("#alles-fg", "{ y: [0, -12, 0], rotation: [0, -4, 0] }", 0.4, f2(d - 0.5), 0.5)}
      tl.fromTo(["#alles-s0", "#alles-s1", "#alles-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.5);
${twinkle(p, 3, 0.5, f2(d - 0.6))}`));
}

// ================= PLEITE: three figures with turned-out empty pockets, an empty purse with a moth (c08) =================
{
  const p = "pleite";
  const [s, d] = S(p);
  scenes.push(scene(p, "Drei Figuren mit leeren, herausgestuelpten Taschen, leerer Geldbeutel mit Motte", s, d, "",
    `${[0, 1, 2].map((i) => box(`pleite-f${i}`, "pleite-stk", 100 + i * 150, 1110, 120, 210, FIG(["b", "p", "r"][i], { pockets: true, mood: "sad" }), "50% 100%")).join("\n")}
${box("pleite-pu", "pleite-stk", 660, 820, 260, 200, PURSE(), "50% 100%")}
${box("pleite-mo", "pleite-stk", 730, 800, 120, 100, MOTH(p))}`,
    `${[0, 1, 2].map((i) => `${pop(`#pleite-f${i}`, f2(i * 0.08), 0.8, 0.25)}
${loopKF(`#pleite-f${i}`, "{ rotation: [0, -3, 0, 3, 0] }", f2(0.35 + i * 0.08), f2(d - 0.45 - i * 0.08), 1.0 + i * 0.1)}`).join("\n")}
${pop("#pleite-pu", 0, 0.8, 0.25)}
      gsap.set(["#pleite-wl"], { svgOrigin: "60 52" }); gsap.set(["#pleite-wr"], { svgOrigin: "60 52" });
      tl.fromTo("#pleite-mo", { opacity: 0, x: 0, y: 40, scale: 0.5 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 0.4);
      tl.fromTo("#pleite-mo", { x: 0, y: 0 }, { x: 80, y: -60, duration: 0.7, ease: "sine.inOut", immediateRender: false }, 0.65);
      tl.fromTo("#pleite-mo", { x: 80, y: -60 }, { x: -10, y: -110, duration: 0.8, ease: "sine.inOut", immediateRender: false }, 1.35);
${loopKF("#pleite-wl", "{ scaleX: [1, 0.4, 1] }", 0.4, f2(d - 0.5), 0.16)}
${loopKF("#pleite-wr", "{ scaleX: [1, 0.4, 1] }", 0.4, f2(d - 0.5), 0.16)}`));
}

// ================= WARNUNG: the warning triangle throbs, a ring pulses out (c09) =================
{
  const p = "warnung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Warndreieck pocht, Ring pulsiert nach aussen", s, d, "",
    `${box("warnung-rg", "warnung-stk", 260, 800, 560, 497, WARNRING(), "50% 60%")}
${box("warnung-wn", "warnung-stk", 260, 800, 560, 497, WARN(), "50% 60%")}
${SPARKS(p, [[150, 900], [930, 1000], [180, 1300]], 54)}`,
    `${pop("#warnung-wn", 0, 0.6, 0.25, -12)}
      tl.set("#warnung-rg", { opacity: 0 }, 0);
${[0, 1, 2].map((i) => `      tl.fromTo("#warnung-rg", { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.25, duration: 0.5, ease: "power1.out", immediateRender: false }, ${f2(0.35 + i * 0.6)});`).join("\n")}
${[0, 1, 2].map((i) => `      tl.to("#warnung-wn", { keyframes: { scale: [1, 1.1, 1] }, duration: 0.3, ease: "none" }, ${f2(0.35 + i * 0.6)});`).join("\n")}
      tl.fromTo(["#warnung-s0", "#warnung-s1", "#warnung-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.3);
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= REGELN: the board splits into two halves, plates 1 and 2, a coin pile on 1, a heart on 2 (c10) =================
const halvesBody = (p, cls, L, T0, sc, gap, o = {}) => { const w = 250 * sc, h = 500 * sc;
  return `${box(`${p}-hl`, cls, L, T0, w, h, HALF("L"), "100% 50%")}
${box(`${p}-hr`, cls, L + w + gap, T0, w, h, HALF("R"), "0% 50%")}
${o.icons ? `${box(`${p}-cn`, cls, L + w / 2 - 70 * sc * 1.6, T0 + h / 2 - 55 * sc * 1.6, 140 * sc * 1.6, 105 * sc * 1.6, COINS())}
${box(`${p}-hz`, cls, L + w + gap + w / 2 - 50 * sc * 1.6, T0 + h / 2 - 45 * sc * 1.6, 100 * sc * 1.6, 90 * sc * 1.6, HEART())}` : ""}
${o.plates ? `${plate(`${p}-p1`, L + w / 2 - 56, T0 - 140, 112, 112, "1", 80)}
${plate(`${p}-p2`, L + w + gap + w / 2 - 56, T0 - 140, 112, 112, "2", 80)}` : ""}`; };
{
  const p = "regeln";
  const [s, d] = S(p);
  scenes.push(scene(p, "Brett teilt sich in zwei Haelften, Schilder 1 und 2, Muenzstapel und Herz", s, d, "",
    halvesBody(p, `${p}-stk`, 160, 860, 1, 260, { icons: true, plates: true }),
    `      // the whole board first (both halves pushed together), then they slide apart
      tl.fromTo("#regeln-hl", { x: 130 }, { x: 0, rotation: -5, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.45);
      tl.fromTo("#regeln-hr", { x: -130 }, { x: 0, rotation: 5, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.45);
${pop("#regeln-hl", 0, 0.85, 0.2)}
${pop("#regeln-hr", 0, 0.85, 0.2)}
      tl.set(["#regeln-hl", "#regeln-hr"], { rotation: 0 }, 0);
${popWhole("#regeln-p1", 0.8)}
${popWhole("#regeln-p2", 0.95)}
      tl.fromTo("#regeln-cn", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.85);
      tl.fromTo("#regeln-hz", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 1.0);
${loopKF("#regeln-hz", "{ scale: [1, 1.15, 1] }", 1.25, f2(d - 1.35), 0.5)}
${loopKF("#regeln-cn", "{ y: [0, -10, 0] }", 1.1, f2(d - 1.2), 0.6)}
${plateOut("#regeln-p1", d)}
${plateOut("#regeln-p2", d)}`));
}

// ================= ALLE: plate 2, four figures hand in hand, a heart above them, every one with a bill (c11) =================
{
  const p = "alle";
  const [s, d] = S(p);
  scenes.push(scene(p, "Vier Figuren Hand in Hand, Herz darueber, Schild 2", s, d, "",
    `${box("alle-fr", "alle-stk", 160, 1120, 760, 240, FRIENDS(p), "50% 100%")}
${box("alle-hz", "alle-stk", 470, 830, 160, 144, HEART())}
${plate("alle-p2", 140, 800, 112, 112, "2", 80)}
${[0, 1, 2, 3].map((i) => box(`alle-b${i}`, "alle-stk", 230 + i * 170, 1030, 90, 54, BILLSVG())).join("\n")}
${SPARKS(p, [[760, 880], [880, 1000], [320, 1000]], 50)}`,
    `${pop("#alle-fr", 0, 0.85, 0.25, 0, 30)}
${popWhole("#alle-p2", 0)}
      tl.fromTo("#alle-hz", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#alle-hz", "{ scale: [1, 1.18, 1] }", 0.65, f2(d - 0.75), 0.5)}
${[0, 1, 2, 3].map((i) => `      gsap.set("#alle-f${i}", { transformOrigin: "50% 100%" });
${loopKF(`#alle-f${i}`, `{ y: [0, ${i % 2 ? -14 : -8}, 0] }`, 0.3, f2(d - 0.4), 0.5)}
      tl.fromTo("#alle-b${i}", { opacity: 0, y: -60, rotation: -20 }, { opacity: 1, y: 0, rotation: ${i % 2 ? 8 : -8}, duration: 0.25, ease: "power2.out", immediateRender: true }, ${f2(0.7 + i * 0.12)});`).join("\n")}
${plateOut("#alle-p2", d)}
      tl.fromTo(["#alle-s0", "#alle-s1", "#alle-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= HEUTE: a fantasy globe with a big "?", the two half boards 1 and 2 below (c12) =================
{
  const p = "heute";
  const [s, d] = S(p);
  scenes.push(scene(p, "Geschlossene Spielschachtel mit Fragezeichen, darunter die Brett-Haelften 1 und 2", s, d, "",
    `${box("heute-gb", "heute-stk", 330, 790, 420, 300, GAMEBOX(p), "50% 100%")}
${box("heute-hl", "heute-stk", 130, 1080, 150, 300, HALF("L"))}
${box("heute-hr", "heute-stk", 790, 1060, 150, 300, HALF("R"))}
${plate("heute-p1", 290, 1180, 104, 104, "1", 80)}
${plate("heute-p2", 676, 1160, 104, 104, "2", 80)}`,
    `${pop("#heute-gb", 0, 0.8, 0.25, 0, 30)}
      gsap.set("#heute-ld", { svgOrigin: "210 150" });
${loopKF("#heute-ld", "{ y: [0, -26, 0], rotation: [0, -4, 0] }", 0.3, f2(d - 0.4), 0.6)}
${loopKF("#heute-gb", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.4), 1.2)}
${pop("#heute-hl", 0.2, 0.7, 0.25)}
${pop("#heute-hr", 0.3, 0.7, 0.25)}
${popWhole("#heute-p1", 0.5)}
${popWhole("#heute-p2", 0.6)}
${plateOut("#heute-p1", d)}
${plateOut("#heute-p2", d)}`));
}

// ================= GEMEIN (punchline): rule 1 - one figure with a crown thrones on a money mountain, two poor figures, the stamp GEMEIN (c13) =================
{
  const p = "gemein";
  const [s, d] = S(p);
  scenes.push(scene(p, "Regel 1: Figur mit Krone auf Geldberg, zwei arme Figuren, roter Stempel GEMEIN", s, d, "",
    `${box("gemein-mt", "gemein-stk", 100, 900, 460, 520, MOUNT(1337), "50% 100%")}
${box("gemein-fg", "gemein-stk", 265, 800, 130, 228, FIG("g", { crown: true, mood: "smug", arms: "up" }), "50% 100%")}
${box("gemein-f0", "gemein-stk", 690, 1170, 110, 192, FIG("b", { pockets: true, mood: "sad" }), "50% 100%")}
${box("gemein-f1", "gemein-stk", 830, 1170, 110, 192, FIG("r", { pockets: true, mood: "sad" }), "50% 100%")}
${plate("gemein-p1", 450, 950, 112, 112, "1", 80)}
${plate("gemein-st", 200, 1090, 470, 140, "GEMEIN", 96, `background:rgba(255,241,214,.94);border-color:${RED};border-width:10px;`, RED).replace(/(id="gemein-st-t" style="position:absolute;left:0;top:)(\d+)px/, (m, a, b) => a + (+b + 20) + "px")}`,
    `${pop("#gemein-mt", 0, 0.8, 0.25, 0, 30)}
${pop("#gemein-fg", 0, 0.6, 0.3, 0, -40)}
${pop("#gemein-f0", 0.1, 0.8, 0.25)}
${pop("#gemein-f1", 0.15, 0.8, 0.25)}
${popWhole("#gemein-p1", 0.1)}
      tl.fromTo("#gemein-st", { opacity: 0, scale: 1.15, rotation: -14 }, { opacity: 1, scale: 1, rotation: -10, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.55);
      tl.to("#gemein-st", { keyframes: { scale: [1, 1.06, 1] }, duration: 0.2, ease: "none" }, 0.75);
      tl.to("#gemein-out", { keyframes: { x: [0, -12, 10, -6, 0] }, duration: 0.3, ease: "none" }, 0.75);
${loopKF("#gemein-fg", "{ rotation: [0, -4, 0, 4, 0] }", 0.4, f2(d - 0.5), 0.8)}
${[0, 1].map((i) => loopKF(`#gemein-f${i}`, "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 1.0 + i * 0.15)).join("\n")}
${plateOut("#gemein-p1", d)}
${plateOut("#gemein-st", d)}`));
}

// ================= STIMMT: a big green check mark, the patent certificate (small) beside it (c14) =================
{
  const p = "stimmt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosser gruener Haken, kleine Patent-Urkunde daneben", s, d, "",
    `${box("stimmt-ct", "stimmt-stk", 130, 1050, 260, 277, CERT())}
${box("stimmt-ck", "stimmt-stk", 380, 760, 440, 440, CHECK())}
${SPARKS(p, [[330, 800], [900, 1240], [480, 1300]], 54)}`,
    `${pop("#stimmt-ct", 0, 0.8, 0.25, -14)}
      gsap.set("#stimmt-ct", { rotation: -8 });
      tl.fromTo("#stimmt-ck", { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0.1);
${loopKF("#stimmt-ck", "{ scale: [1, 1.06, 1] }", 0.45, f2(d - 0.55), 0.5)}
      tl.fromTo(["#stimmt-s0", "#stimmt-s1", "#stimmt-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= FRAGE: the two halves 1 (coins) and 2 (heart), a "?" between them; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-bd`, `#${hp}-wn`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-hl", "#frage-hr", "#frage-cn", "#frage-hz", "#frage-qm", "#frage-p1", "#frage-p2"];
  scenes.push(scene(p, "Brett-Haelften 1 (Muenzen) und 2 (Herz), Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${halvesBody(p, `${p}-stk`, 150, 880, 1, 280, { icons: true, plates: true })}
${box("frage-qm", "frage-stk", 480, 1000, 120, 168, QM(), "50% 100%")}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-hl", 0, 0.8, 0.25, -6)}
${pop("#frage-hr", 0.05, 0.8, 0.25, 6)}
      tl.fromTo("#frage-cn", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.2);
      tl.fromTo("#frage-hz", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.3);
${popWhole("#frage-p1", 0.1)}
${popWhole("#frage-p2", 0.15)}
      tl.fromTo("#frage-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-qm", "{ rotation: [0, -10, 0, 10, 0] }", 0.65, f2(LOOP - 0.85), 0.8)}
${loopKF("#frage-hz", "{ scale: [1, 1.15, 1] }", 0.55, f2(LOOP - 0.75), 0.5)}
${loopKF("#frage-hl", "{ y: [0, -12, 0] }", 0.3, f2(LOOP - 0.5), 0.7)}
${loopKF("#frage-hr", "{ y: [0, -12, 0] }", 0.65, f2(LOOP - 0.85), 0.7)}
      // text and graphics of the last panel fade out TOGETHER in the last 3 frames before the loop (opacity + scale), the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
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
const HOOKW = ["#MYTHOS-CHECK", "/", "Monopoly", "war", "eine", "/", "*WARNUNG?!"];
const NB = "\u00A0"; // a no-break space inside ONE word box (punctuation that belongs to the word)
const NN = "\u202F"; // a narrow no-break space between a number and its unit (one word box)
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Eine", "Frau", "/", "erfindet", "ein", "/", "*BRETTSPIEL."] },
  { id: "c03", words: ["Ihr", "Name:", "/", "*{124}LIZZIE", "*{124}MAGIE."] },
  { id: "c04", words: ["#1904", "/", "Sie", "bekommt", "ein", "/", "*PATENT", "dafür."] },
  { id: "c05", words: ["Das", "Spiel", "soll", "/", "etwas", "*ZEIGEN."] },
  { id: "c06", words: ["Wer", "Land", "besitzt,", "/", "kassiert", "*MIETE."] },
  { id: "c07", words: ["Am", "Ende", "hat", "/", "einer", "*ALLES" + NB + "…"] },
  { id: "c08", words: ["…" + NB + "und", "alle", "anderen", "/", "sind", "*PLEITE."] },
  { id: "c09", words: ["Genau", "das", "ist", "/", "die", "*WARNUNG!"] },
  { id: "c10", words: ["Es", "gibt", "sogar", "zwei", "/", "*VERSIONEN."] },
  { id: "c11", words: ["Bei", "Version", "2", "/", "gewinnen", "*ALLE!"] },
  { id: "c12", words: ["Und", "welche", "wurde", "/", "*MONOPOLY?"] },
  { id: "c13", words: ["Die", "!GEMEINE", "/", "Version", "natürlich!"], shake: "y" },
  { id: "c14", words: ["Mythos?", "/", "*STIMMT!"] },
  { id: "c15", words: ["Welche", "Version", "/", "spielst", "*DU?"], fadeEnd: true },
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
    wc += w.split(/[~\u202F]/).length;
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
  const ex = c.hard ? c.e : c.fadeEnd ? f2(c.e - 0.1) : f2(c.e - EXIT - 0.07);
  if (!c.hard) capJs += `      tl.to("#${c.id}-in", { opacity: 0, scale: 0.85, duration: ${c.fadeEnd ? 0.1 : EXIT}, ease: "${c.fadeEnd ? "none" : "power2.in"}" }, ${ex});\n`; // fadeEnd: the last panel fades together with its graphics, gone at the loop
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 172); // punchline size: the largest type in the film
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
// A an inventor's workshop around 1904 (a warm wall, a picture rail and a hanging gas lamp at the very top, wainscot panels from y 1060,
// a desk with a drawer at the bottom) for the 1904 scenes; B a green felt games table (a faint stitched border >= 40 px away from every
// caption line, a wooden table edge at the bottom) for the game scenes and the loop; C the channel's night blue with a soft glow and a few
// stars at the very top (warning and myth check) =================
{
  const R = mulberry32(3737);
  const panels = [0, 1, 2, 3].map((i) => `<path d="${rr(36 + i * 256, 1100, 240, 340, 12)}" fill="none" stroke="#5A3A22" stroke-width="10"/><path d="${rr(56 + i * 256, 1120, 200, 300, 8)}" fill="#3E2A1A" opacity=".5"/>`).join("");
  const stars = Array.from({ length: 14 }, () => { const x = 40 + R() * 1000, y = 30 + R() * 200, r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.4).toFixed(2)}"/>`; }).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-a { background: linear-gradient(180deg, #2A1B12 0%, #33221A 45%, #3C2A1C 100%); }
    #bg-b { background: radial-gradient(ellipse 80% 60% at 50% 55%, #2E7A52 0%, #1F5E3E 60%, #164630 100%); }
    #bg-c { background: radial-gradient(ellipse 70% 50% at 50% 55%, #22306A 0%, #141D42 60%, #0E1530 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-b" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="${rr(22, 22, 1036, 1440, 30)}" fill="none" stroke="#3E9A6A" stroke-width="4" stroke-dasharray="18 14" opacity=".55"/>
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#7A4A22"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0 ${1560 + i * 64} Q540 ${1540 + i * 64} 1080 ${1566 + i * 64}" fill="none" stroke="#5E3818" stroke-width="5" opacity=".6"/>`).join("")}
      </svg>
    </div>
    <div id="bg-a" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">
        <path d="M0 0 H1080 V150 H0 Z" fill="#241710"/><path d="M0 150 H1080" stroke="#6A3C18" stroke-width="14"/>
        <path d="M880 0 V120" stroke="#9C7420" stroke-width="6"/><path d="M846 120 H914 L930 176 Q880 200 830 176 Z" fill="#E2B44A" stroke="#0A0F22" stroke-width="6" stroke-linejoin="round"/><path d="${ell(880, 196, 24, 14)}" fill="#FFE9A0" opacity=".9"/>
        <path d="M0 1060 H1080" stroke="#6A3C18" stroke-width="12"/>${panels}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#6A3C18"/><path d="M0 1480 H1080" stroke="#C98A4E" stroke-width="14"/><path d="M0 1494 H1080" stroke="#0A0F22" stroke-width="5"/>
        ${[0, 1].map((i) => `<path d="${rr(60 + i * 540, 1560, 420, 200, 14)}" fill="none" stroke="#4A2810" stroke-width="10"/><path d="${rr(240 + i * 540, 1640, 60, 18, 8)}" fill="#E2B44A" opacity=".75"/>`).join("")}
      </svg>
    </div>
    <div id="bg-c" class="bgl">
      <svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${stars}
        <path d="M0 1480 H1080 V1920 H0 Z" fill="#141D42"/><path d="M0 1480 H1080" stroke="#2E3C7A" stroke-width="12"/>
      </svg>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; B (felt table) is the base layer, A and C cover it in their scenes; frame 0 and the loop show B
      gsap.set(["#bg-a", "#bg-c"], { opacity: 0 });
      tl.set("#bg-a", { opacity: 1 }, ${C.c02[0]}); tl.set("#bg-a", { opacity: 0 }, ${C.c05[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c09[0]}); tl.set("#bg-c", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-c", { opacity: 1 }, ${C.c14[0]}); tl.set("#bg-c", { opacity: 0 }, ${C.c15[0]});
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
const LOOPK = C.c16[0];
// ---------- Klotz gag (Folge 37) ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const DICE_T = f2(C.c05[0] + 0.3);    // "etwas ZEIGEN": his left hand goes up, a die appears in it
const SHAKE_T = f2(DICE_T + 0.45);    // he shakes it
const THROW_T = f2(SHAKE_T + 0.6);    // he throws it: it tumbles out of the picture
const STACK_T = f2(C.c06[0] + 0.35);  // "kassiert MIETE": his hand goes up again, play money piles up in it
const GROW_T = f2(C.c07[0] + 0.35);   // "einer ALLES": bills keep raining onto his stack, an absurd wobbly tower
const TOPPLE_T = f2(C.c08[0] + 0.35); // "PLEITE": the tower topples and falls out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[DICE_T, f2(THROW_T + 0.6)], [STACK_T, f2(TOPPLE_T + 0.7)]], R: [] };
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "impressed"], [C.c04[0], "wow"], [C.c05[0], "happy"], [THROW_T, "wow"], [C.c06[0], "happy"],
  [C.c07[0], "wow"], [f2(GROW_T + 1.0), "happy"], [C.c08[0], "worried"], [TOPPLE_T, "shock"], [f2(TOPPLE_T + 0.8), "worried"],
  [C.c09[0], "shock"], [C.c10[0], "curious"], [C.c11[0], "happy"], [C.c12[0], "look"], [C.c13[0], "shock"], [C.c14[0], "happy"],
  [C.c15[0], "curious"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const unwrap = (a, ref) => { while (a - ref > 180) a -= 360; while (a - ref < -180) a += 360; return a; };
const EXEMPT = {};
const jso = (q) => JSON.stringify(q).replace(/"(\w+)":/g, "$1: ");
const segs = (sel, P, t0, d) => { const n = P.length - 1, sd = f2(d / n); let o = "";
  for (let k = 0; k < n; k++) o += `      tl.fromTo("${sel}", ${jso(P[k])}, { ...${jso(P[k + 1])}, duration: ${sd}, ease: "none", immediateRender: false }, ${f2(t0 + k * sd)});\n`;
  return o; };
const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const route = (W, n) => { const out = [W[0]]; for (let i = 1; i < W.length; i++) for (let k = 1; k <= n; k++) out.push(lerp(W[i - 1], W[i], k / n)); return out; };
const poseOf = (side, H, prev) => { const [px, py] = PIV[side], dx = H[0] - px, dy = H[1] - py; let a = (Math.atan2(-dx, dy) * 180) / Math.PI; if (prev != null) a = unwrap(a, prev);
  return { rotation: f1(a), scaleY: f2(Math.max(0.55, Math.hypot(dx, dy) / 80)) }; };
const poses = (side, Hs, a0) => { let prev = a0; return Hs.map((H) => { const q = poseOf(side, H, prev); prev = q.rotation; return q; }); };
const lastRot = (P) => P[P.length - 1].rotation;
let gag = "";
// hand points (body units): beside his face with the die, up-left for the throw, beside his body holding the money stack
const HSHOW = [-34, 150], HTHROW = [-66, 72], HHOLD = [-50, 166];
const DOFF = -36; // the die's centre sits above the hand point (body units)
const DS = 64;    // die size (px)
const dAt = (H, r = 0) => ({ x: f1(H[0] * U), y: f1((H[1] + DOFF) * U), rotation: r });
// the money stack: NSL slabs (own bills seen from the side) in a wrapper whose bottom centre rests on the hand
const NSL = 30, SLH = 15, SLW = 120;
const HHp = [f1(HHOLD[0] * U), f1(HHOLD[1] * U)];
const ST = { l: f1(HHp[0] - SLW / 2 - 12), t: f1(HHp[1] - 8 - NSL * SLH - 6), w: SLW + 24, h: NSL * SLH + 6 };
const slabT = (k) => k < 3 ? f2(STACK_T + 0.35 + k * 0.15) : k < 6 ? f2(C.c06[0] + 1.3 + (k - 3) * 0.15) : f2(GROW_T + (k - 6) * 0.05);
{
  // --- the die ---
  const rest = moodAt(DICE_T - 0.01).aL;
  const H0 = handAt("L", rest, 1);
  const up = route([H0, HSHOW], 5), pu = poses("L", up, rest);
  const shk = [0, 1, 2, 3, 4, 5, 6].map((i) => (i % 2 ? [HSHOW[0] + 4, HSHOW[1] - 22] : HSHOW));
  const ps = poses("L", shk, lastRot(pu));
  const th = route([HSHOW, HTHROW], 2), pt2 = poses("L", th, lastRot(ps));
  const endA = moodAt(THROW_T + 0.35).aL;
  const bk = route([HTHROW, handAt("L", endA, 1)], 4), pb = poses("L", bk, lastRot(pt2));
  pb[pb.length - 1] = { rotation: f1(unwrap(endA, pb[pb.length - 2].rotation)), scaleY: 1 };
  const tin = f2(DICE_T + 0.3);
  const rel = dAt(HTHROW);
  const fl = Array.from({ length: 9 }, (_, i) => { const k = i / 8; return { x: f1(rel.x - 150 * k), y: f1(rel.y - 400 * k + 1000 * k * k), rotation: f1(-600 * k) }; });
  EXEMPT["k-dc"] = [[DICE_T, f2(THROW_T + 0.5)]];
  gag += `      // (${DICE_T}) his left hand goes up, a die appears in it
      tl.set("#k-armL", { opacity: 0 }, ${DICE_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu[0].rotation}, scaleY: 1 }, ${DICE_T});
${segs("#k-afL", pu, DICE_T, 0.3)}      tl.set("#k-dc", ${jso(dAt(HSHOW))}, ${tin});
      tl.fromTo("#k-dc", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2)", immediateRender: false }, ${tin});
      // (${SHAKE_T}) he shakes it (three times up and down)
${segs("#k-afL", ps, SHAKE_T, 0.6)}${segs("#k-dc", shk.map((H, i) => dAt(H, i % 2 ? 20 : 0)), SHAKE_T, 0.6)}      // (${THROW_T}) he throws it: up-left, then it tumbles down out of the picture
${segs("#k-afL", pt2, THROW_T, 0.1)}${segs("#k-dc", th.map((H) => dAt(H)), THROW_T, 0.1)}${segs("#k-dc", fl, f2(THROW_T + 0.1), 0.72)}      tl.to("#k-dc", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(THROW_T + 0.8)});
${segs("#k-afL", pb, f2(THROW_T + 0.12), 0.3)}      tl.set("#k-afL", { opacity: 0 }, ${f2(THROW_T + 0.43)}); tl.set("#k-armL", { opacity: 1, rotation: ${lastRot(pb)} }, ${f2(THROW_T + 0.43)});
`;
  // --- the money stack ---
  const rest2 = moodAt(STACK_T - 0.01).aL;
  const H2 = handAt("L", rest2, 1);
  const u2 = route([H2, HHOLD], 5), pu2 = poses("L", u2, rest2);
  const endB = moodAt(TOPPLE_T + 0.5).aL;
  const b2 = route([HHOLD, handAt("L", endB, 1)], 4), pb2 = poses("L", b2, lastRot(pu2));
  pb2[pb2.length - 1] = { rotation: f1(unwrap(endB, pb2[pb2.length - 2].rotation)), scaleY: 1 };
  for (let k = 0; k < NSL; k++) EXEMPT[`k-sl${k}`] = [[STACK_T, f2(TOPPLE_T + 1.0)]];
  gag += `      // (${STACK_T}) his hand goes up again; bills pile up on it, one by one
      tl.set("#k-armL", { opacity: 0 }, ${STACK_T}); tl.set("#k-afL", { opacity: 1, rotation: ${pu2[0].rotation}, scaleY: 1 }, ${STACK_T});
${segs("#k-afL", pu2, STACK_T, 0.3)}${Array.from({ length: NSL }, (_, k) => `      tl.fromTo("#k-sl${k}", { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.in", immediateRender: false }, ${slabT(k)});`).join("\n")}
      tl.to("#k-st", { keyframes: { scaleY: [1, 0.96, 1] }, duration: 0.15, ease: "none" }, ${f2(slabT(5) + 0.1)});
      // (${GROW_T}) ALLES: the tower grows absurdly and wobbles
${loopKF("#k-st", "{ rotation: [0, -3, 0, 3, 0] }", f2(GROW_T + 0.5), f2(TOPPLE_T - GROW_T - 0.5), 0.9)}
      // (${TOPPLE_T}) PLEITE: it tips over to the right (pivot at his hand) BEHIND him (the stack is drawn behind his body) and falls out of the picture; the hand goes back down
      tl.fromTo("#k-st", { rotation: 0, y: 0 }, { rotation: 20, y: 30, duration: 0.25, ease: "power2.in", immediateRender: false }, ${TOPPLE_T});
      tl.fromTo("#k-st", { rotation: 20, y: 30 }, { rotation: 28, y: 900, duration: 0.55, ease: "power2.in", immediateRender: false }, ${f2(TOPPLE_T + 0.25)});
      tl.to("#k-st", { opacity: 0, duration: 0.04, ease: "none" }, ${f2(TOPPLE_T + 0.8)});
${segs("#k-afL", pb2, f2(TOPPLE_T + 0.1), 0.3)}      tl.set("#k-afL", { opacity: 0 }, ${f2(TOPPLE_T + 0.41)}); tl.set("#k-armL", { opacity: 1, rotation: ${lastRot(pb2)} }, ${f2(TOPPLE_T + 0.41)});
`;
}
export const KLOTZ_INFO = { DICE_T, SHAKE_T, THROW_T, STACK_T, GROW_T, TOPPLE_T, SOFT_T, LOOPK, PLATE_TIMES: [f2(GROW_T + 1.5)], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-dc", ${Array.from({ length: NSL }, (_, k) => `"#k-sl${k}"`).join(", ")}`;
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-st", { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-st", { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, scaleY: 1 }, ${LOOPK});
      tl.set(["#k-afL", "#k-afR"], { opacity: 0, rotation: 0, scaleY: 1 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms (drawn over his body and the props) while his hand holds the pill or the fry
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-afL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// his props: the die (own die, five pips up) and the stack of play money (slabs = own bills seen from the side, a heart on each edge)
const dcDiv = `      <div id="k-dc" class="k-prop" style="left:${-DS / 2}px;top:${-DS / 2}px;width:${DS}px;height:${DS}px;">${DIE(5)}</div>`;
const SLAB = () => SV(120, 20, `<path d="${rr(3, 3, 114, 15, 5)}" fill="${BILL}" stroke="${K}" stroke-width="4"/><path d="M14 10.5 H106" stroke="${BILLD}" stroke-width="3"/>${heartAt(60, 11, 0.12, RED, 2)}`);
const RS2 = mulberry32(737);
const stDiv = `      <div id="k-st" style="position:absolute;left:${ST.l}px;top:${ST.t}px;width:${ST.w}px;height:${ST.h}px;transform-origin:50% 100%;">
${Array.from({ length: NSL }, (_, k) => `        <div id="k-sl${k}" class="k-prop" style="left:${f1(12 + (RS2() * 2 - 1) * 7)}px;top:${ST.h - 6 - (k + 1) * SLH - 4}px;width:${SLW}px;height:20px;">${SLAB()}</div>`).join("\n")}
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The die and the money stack are inside his squash layer (they move with him); the stack lies BEHIND his body (it never covers his face);
       the front arm copies (#k-arms) are drawn over them, so the hand that holds the die or the stack stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-dc, #k-st { ${STK} }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${stDiv}
      <div id="k-body">
${klotzSvg}
      </div>
${dcDiv}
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
const PUNCH_T = c("c13");
const sfx = [
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.35, "alarm", 0.08], [1.0, "dice", 0.1], [1.6, "twinkle", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "quill", 0.14], [c("c02") + 0.8, "pencil", 0.12], [c("c02") + 1.3, "plop", 0.1], [c("c02") + 1.5, "plop", 0.1], [c("c02") + 1.65, "sparkle", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.15, "quill", 0.16], [c("c03") + 1.25, "twinkle", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "paper", 0.16], [c("c04") + 0.3, "pop2", 0.12], [c("c04") + 0.8, "seal", 0.24], [c("c04") + 0.82, "stempel", 0.14], [c("c04") + 0.9, "sparkle", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.3, "slide", 0.1], [c("c05") + 1.1, "slide", 0.1], [c("c05") + 1.8, "hmm", 0.1],
  [DICE_T + 0.3, "pop2", 0.12], [SHAKE_T, "dice", 0.16], [THROW_T + 0.05, "whoosh1", 0.1], [THROW_T + 0.4, "dice", 0.1], [THROW_T + 0.5, "fall", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], ...[0, 1, 2].map((i) => [c("c06") + 0.35 + i * 0.4, "flick", 0.12]), ...[0, 1, 2].map((i) => [c("c06") + 0.9 + i * 0.4, "coin", 0.12]),
  ...[0, 1, 2, 3, 4, 5].map((i) => [slabT(i) + 0.1, "plop", 0.06]),
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], ...[0, 1, 2, 3].map((i) => [c("c07") + 0.85 + i * 0.3, "coins", 0.1]), [GROW_T, "shuffle", 0.14], [GROW_T + 0.4, "shuffle", 0.12], [GROW_T + 0.8, "shuffle", 0.12], [GROW_T + 1.2, "rise", 0.1], [GROW_T + 1.3, "tada", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.12], [TOPPLE_T, "topple", 0.22], [c("c08") + 0.5, "flutter", 0.08], [c("c08") + 1.2, "sigh", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop1", 0.14], [c("c09") + 0.35, "alarm", 0.14], [c("c09") + 1.55, "alarm", 0.1],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop2", 0.14], [c("c10") + 0.45, "slide", 0.16], [c("c10") + 0.8, "pop1", 0.12], [c("c10") + 0.95, "pop2", 0.12], [c("c10") + 1.0, "coins", 0.08],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop1", 0.14], [c("c11") + 0.4, "ping", 0.14], [c("c11") + 0.7, "cheer", 0.1], ...[0, 1, 2, 3].map((i) => [c("c11") + 0.7 + i * 0.12, "blip", 0.06]),
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop2", 0.14], [c("c12") + 0.3, "hmm", 0.12], [c("c12") + 0.5, "pop1", 0.1], [c("c12") + 0.6, "pop2", 0.1],
  [PUNCH_T - 0.05, "whoosh1", 0.2], [PUNCH_T + 0.02, "impact", 0.2], [PUNCH_T + 0.1, "coins", 0.12], [PUNCH_T + 0.75, "stempel", 0.26], [PUNCH_T + 0.77, "impact", 0.1], [PUNCH_T + 0.9, "giggle", 0.08],
  [c("c14") - 0.05, "whoosh2", 0.18], [c("c14") + 0.1, "ding", 0.16], [c("c14") + 0.2, "tada", 0.14], [c("c14") + 0.45, "sparkle", 0.1],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.16], [c("c15") + 0.4, "blip", 0.1], [c("c15") + 1.2, "hop", 0.08], [c("c15") + 1.9, "hop", 0.08],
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
