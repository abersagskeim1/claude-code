// Generator for Folge 27 "War Napoleon wirklich klein?" (Mythos-Check; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-26 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot or comma inside numbers is its own element ("1,69"), plates for platefit, plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop,
// every new scene is visible in its first frame, number and unit stay together ("5 Fuß", "2 Zoll", protected spaces),
// the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before,
// no dimming at a scene exit, falling props leave the picture, no background detail behind the caption block.
// New in Folge 27 (all own flat drawings; Napoleon and the cartoonist only as symbols: a bicorne hat and a quill; no faces,
// no flags, no tricolour stripes, no copies of real paintings or cartoons): a bicorne hat with a golden cockade on a tiny
// measuring stick with a "?" (hook), the hat on a red cushion on a podium under a soft spotlight, a wall measuring board with
// a hat marker and the plate "5 Fuß 2 Zoll", the hat shrinking under a magnifier, two coasts with the Channel as a wave and a
// quill sketching on paper, an own joke drawing (huge hat on a tiny coat with boots), "before / 1803" drawings side by side,
// a cork board where the joke drawing multiplies, two upright rulers (the English one crossed out), a French and an English
// ruler with different tick spacing (true ratio 1 pouce = 1.066 inch) and guide lines, the marker jumping to "etwa 1,69 m",
// a rubber stamp printing "MYTHOS" on the joke drawing, a figure growing to normal proportions at the board, a comment bubble.
// Klotz gag: he measures himself with a ruler (few big ticks), reads a small number and droops (mouth corners and arms,
// eyes wide open); the ruler tips over and falls out of the picture. At the punchline he flips a ruler to its other scale
// (many fine ticks), grows a little and finally poses proudly with a folded paper hat. At the loop all props are gone.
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
const HATC = "#2B2830", GOLD = "#FFC23A", GOLDD = "#C8891A";
const CUSH = "#C8324A", CUSHD = "#8E1F33";
const MARB = "#DADDE6", MARBD = "#9EA4B8";
const PAPER = "#F7F3E8", PAPERD = "#D9D3C2", INK = "#2A2F4A";
const RULY = "#FFD23F", RULYD = "#E0A800", RULB = "#BFE6FF", RULBD = "#7FB2E0";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const CORK = "#C99A5E", CORKD = "#A07440";
const SEA = "#2F6FE0", SEAL = "#7FB2FF", LAND = "#3FB66B", LANDD = "#24834A", CLIFF = "#F4F1E8", SAND = "#E8C98A";
const STAMPR = "#E2364A";
const COAT = "#3566C8", COATD = "#244A96", BOOT = "#1B1F33";
const GREEN = "#3FD17A";
const GREYD = "#7E8396", GREYL = "#C9CFE6";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.3], ["c03", 2.8], ["c04", 2.0], ["c05", 2.5], ["c06", 2.4], ["c07", 2.4], ["c08", 2.1], ["c09", 2.8],
  ["c10", 2.4], ["c11", 2.4], ["c12", 2.8], ["c13", 2.4], ["c14", 2.8], ["c15", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c15[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, kaiser: C.c02, messen: C.c03, winzig: C.c04, zeichner: C.c05, minik: C.c06, vorher: C.c07, pinwand: C.c08,
  lineale: C.c09, zoll: C.c10, meter: C.c11, normal: C.c12, gross: C.c13, frage: [C.c14[0], DUR],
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

// ================= own drawings =================
// --- the bicorne hat, worn sideways (viewBox 400 x 210): dark dome with two points, golden edge braid, a golden cockade
// (a rosette, no flag colours) with a strap; the bottom edge sits at y 156 in the middle. Cockade group id = <p>-ck ---
const HATP = "M12 170 C56 162 92 44 200 32 C308 44 344 162 388 170 C326 150 268 156 200 156 C132 156 74 150 12 170 Z";
const HAT = (p = "") => SV(400, 210, `<path d="${HATP}" fill="${HATC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M40 160 C82 120 110 60 200 50 C290 60 318 120 360 160" fill="none" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M30 164 C110 146 290 146 370 164" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M120 86 Q156 62 194 60" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".22"/>
  <path d="M262 104 L256 152 H282 L276 104 Z" fill="${GOLD}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <g${p ? ` id="${p}-ck"` : ""}><path d="${circ(268, 94, 30)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>
    <path d="${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `M${f1(268 + 14 * Math.cos(a))} ${f1(94 + 14 * Math.sin(a))} L${f1(268 + 25 * Math.cos(a))} ${f1(94 + 25 * Math.sin(a))}`; }).join(" ")}" stroke="${GOLDD}" stroke-width="4" stroke-linecap="round"/>
    <path d="${circ(268, 94, 10)}" fill="${GOLDD}" stroke="${K}" stroke-width="4"/></g>`);
// --- a tiny measuring stick on a small foot (viewBox 80 x 300): cream board with ticks, no digits ---
const MSTICK = () => SV(80, 300, `<path d="${ell(40, 290, 46, 9)}" fill="#000" opacity=".25"/>
  <path d="${rr(18, 0, 44, 276, 8)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="${Array.from({ length: 12 }, (_, i) => `M18 ${262 - i * 21} H${i % 2 ? 34 : 46}`).join(" ")}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
  <path d="${rr(4, 268, 72, 22, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>`);
// --- a wall measuring board (viewBox 150 x H), ticks every 20 from the bottom on the side the marker comes from; no digits ---
const BOARD = (H, side = "R") => { let t = "";
  for (let k = 0, y = H - 24; y > 24; k++, y -= 20) { const len = k % 4 === 0 ? 62 : k % 2 === 0 ? 42 : 24; t += side === "R" ? `M140 ${y} H${140 - len} ` : `M10 ${y} H${10 + len} `; }
  return SV(150, H, `<path d="${rr(10, 4, 130, H - 8, 12)}" fill="${CREAM}" stroke="${K}" stroke-width="7"/><path d="${t}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`); };
// --- the marker: a red arrow with a small hat riding on it (viewBox 180 x 140); "L" points left, "R" points right ---
const MARKER = (dir = "L") => { const g = `<path d="M4 104 L46 72 H172 V136 H46 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${nest(44, 22, 128, 67, 400, 210, HAT())}`;
  return SV(180, 140, dir === "L" ? g : `<g transform="translate(180 0) scale(-1 1)">${g}</g>`); };
// --- a standing figure as a symbol (viewBox 200 x 520): long blue coat, cream vest, white breeches, boots, the hat on the collar.
// No head, no face. Body group <p>-fb, hat group <p>-fh (svgOrigin 100 100 = the hat's bottom on the collar) ---
const FIGURE = (p) => SV(200, 520, `<g${p ? ` id="${p}-fb"` : ""}>
  <path d="M60 470 H92 V400 H60 Z M108 470 H140 V400 H108 Z" fill="${CREAM}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M56 456 H94 V500 Q94 514 80 514 H40 Q28 514 30 504 Q34 492 56 488 Z" fill="${BOOT}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M106 456 H144 V488 Q166 492 170 504 Q172 514 160 514 H120 Q106 514 106 500 Z" fill="${BOOT}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M16 142 Q16 128 32 128 H50 V332 Q50 346 33 346 Q16 346 16 332 Z" fill="${COATD}" stroke="${K}" stroke-width="6"/>
  <path d="M184 142 Q184 128 168 128 H150 V332 Q150 346 167 346 Q184 346 184 332 Z" fill="${COATD}" stroke="${K}" stroke-width="6"/>
  <path d="M52 118 H148 L172 410 H28 Z" fill="${COAT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 120 L100 330 L116 120 Z" fill="${CREAM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${[0, 1, 2, 3].map((i) => `<path d="${circ(72 - i * 3, 160 + i * 56, 7)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/><path d="${circ(128 + i * 3, 160 + i * 56, 7)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`).join("")}
  <path d="${rr(56, 94, 88, 32, 10)}" fill="${COATD}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(33, 356, 15)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="${circ(167, 356, 15)}" fill="#fff" stroke="${K}" stroke-width="5"/>
  </g><g${p ? ` id="${p}-fh"` : ""}>${nest(0, 22, 200, 105, 400, 210, HAT())}</g>`);
// --- the own joke drawing (viewBox 300 x 260): a huge hat on a tiny coat with tiny boots and a tiny sword (no face).
// Figure group <p>-fg, boots <p>-b0 / <p>-b1 ---
const MINI = (p) => SV(300, 260, `<g${p ? ` id="${p}-fg"` : ""}>
  <path d="M136 150 H164 L172 210 H128 Z" fill="${COAT}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M142 208 V224 M158 208 V224" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <g${p ? ` id="${p}-b0"` : ""}><path d="M132 220 H148 V238 H124 Q118 238 121 231 Q124 226 132 225 Z" fill="${BOOT}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>
  <g${p ? ` id="${p}-b1"` : ""}><path d="M152 220 H168 V225 Q176 226 179 231 Q182 238 176 238 H152 Z" fill="${BOOT}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>
  <path d="M170 176 L204 144" stroke="${GREYD}" stroke-width="6" stroke-linecap="round"/><path d="M166 172 L176 182" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  ${nest(0, 40, 300, 158, 400, 210, HAT(p ? p + "-h" : ""))}</g>`);
// --- a paper sheet (viewBox w x h) with faint lines and an optional drawing inside ---
const SHEET = (w, h, drawing = "", lines = true) => SV(w, h, `<path d="${rr(4, 4, w - 8, h - 8, 10)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/>
  <path d="M${w - 50} ${h - 6} L${w - 6} ${h - 50} L${w - 6} ${h - 14} Q${w - 6} ${h - 6} ${w - 14} ${h - 6} Z" fill="${PAPERD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${lines ? `<path d="${Array.from({ length: Math.floor((h - 60) / 44) }, (_, i) => `M30 ${50 + i * 44} H${w - 30}`).join(" ")}" stroke="#E6DFCB" stroke-width="3"/>` : ""}${drawing}`);
// --- a quill (viewBox 120 x 280), the nib at the bottom left (8, 272) ---
const QUILL = () => SV(120, 280, `<path d="M8 272 L24 232" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <path d="M22 238 C34 170 66 88 114 6 C124 64 104 146 42 230 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M24 234 Q70 118 114 6" fill="none" stroke="${GREYD}" stroke-width="4"/>
  <path d="${[0, 1, 2, 3, 4].map((i) => `M${50 + i * 11} ${170 - i * 30} L${70 + i * 10} ${176 - i * 32}`).join(" ")}" stroke="${GREYL}" stroke-width="4" stroke-linecap="round"/>`);
// --- a yellow round "?" (viewBox 100 x 140) ---
const QM = () => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${YEL}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
// --- rulers: horizontal (viewBox L x W) with ticks at "top" or "bottom", or upright (viewBox W x L) with ticks from the bottom
// on the "left" or "right"; unit u with half and quarter ticks; no digits. shadeU: the first unit is shaded darker ---
const RULER = (L, W, u, col, edge = "bottom", shade = null) => { let t = "";
  for (let k = 0; ; k++) { const x = f1(22 + (k * u) / 4); if (x > L - 14) break; const len = k % 4 === 0 ? W * 0.5 : k % 2 === 0 ? W * 0.34 : W * 0.2;
    t += edge === "bottom" ? `M${x} ${W - 6} V${f1(W - 6 - len)} ` : `M${x} 6 V${f1(6 + len)} `; }
  return SV(L, W, `<path d="${rr(4, 4, L - 8, W - 8, 12)}" fill="${col}" stroke="${K}" stroke-width="7"/>${shade ? `<path d="M22 8 H${f1(22 + u)} V${W - 8} H22 Z" fill="${shade}" opacity=".55"/>` : ""}
    <path d="M18 ${f1(W / 2)} H${L - 18}" stroke="#fff" stroke-width="6" opacity=".25"/><path d="${t}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`); };
const RULERV = (W, L, u, col, edge = "right", sub = 4) => { let t = "";
  for (let k = 0; ; k++) { const y = f1(L - 22 - (k * u) / sub); if (y < 14) break; const len = k % sub === 0 ? W * 0.5 : (sub === 4 && k % 2 === 0) ? W * 0.34 : W * 0.2;
    t += edge === "right" ? `M${W - 6} ${y} H${f1(W - 6 - len)} ` : `M6 ${y} H${f1(6 + len)} `; }
  return SV(W, L, `<path d="${rr(4, 4, W - 8, L - 8, 12)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M${f1(W / 2)} 18 V${L - 18}" stroke="#fff" stroke-width="6" opacity=".25"/><path d="${t}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`); };
// --- a red push pin (viewBox 40 x 40) ---
const PIN = () => SV(40, 40, `<path d="${circ(20, 20, 15)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${circ(15, 15, 4)}" fill="#fff" opacity=".7"/>`);
// --- a yellow arrow (viewBox 90 x 60) pointing right, or left ---
const ARROW = (dir = "R") => SV(90, 60, `<g${dir === "L" ? ' transform="translate(90 0) scale(-1 1)"' : ""}><path d="M4 20 H50 V4 L86 30 L50 56 V40 H4 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`);
const XMARK = () => SV(200, 200, `<path d="M30 54 L54 30 L100 76 L146 30 L170 54 L124 100 L170 146 L146 170 L100 124 L54 170 L30 146 L76 100 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): a big wall measuring board with ticks on the left; with a clear gap
// to its right the wide bicorne with its golden cockade, tilted -9 degrees (so it reads as a hat, not an umbrella); a "?" below =================
const HOOKROT = -9;
const hookCss = (p) => `
   #${p}-st{${abs(130, 700, 150, 720)}transform-origin:50% 100%;}
   #${p}-hat{${abs(370, 900, 580, 305)}transform-origin:50% 74%;transform:rotate(${HOOKROT}deg);}
   #${p}-qm{${abs(500, 1290, 110, 154)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-st" class="${p}-stk">${BOARD(720, "R")}</div>
      <div id="${p}-hat" class="${p}-stk">${HAT(p + "-h")}</div>
      <div id="${p}-qm" class="${p}-stk">${QM()}</div>
${SPARKS(p, [[380, 820], [930, 1300], [370, 1400]], 54)}`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `      gsap.set("#${p}-hat", { rotation: ${HOOKROT} });
${loopKF(`#${p}-hat`, `{ rotation: [${HOOKROT}, ${HOOKROT - 3}, ${HOOKROT}, ${HOOKROT + 3}, ${HOOKROT}], y: [0, -6, 0, -6, 0] }`, t0, d, 1.6, ex)}
${loopKF(`#${p}-qm`, "{ rotation: [0, -8, 0, 8, 0] }", t0, d, 1.2, ex)}
      gsap.set("#${p}-h-ck", { svgOrigin: "268 94" });
${loopKF(`#${p}-h-ck`, "{ scale: [1, 1.15, 1] }", t0, d, 0.65, ex)}
${twinkle(p, 3, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosse Messlatte, daneben breiter Zweispitz mit Kokarde, gekippt, Fragezeichen", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= KAISER: the hat on a red cushion on a marble podium under a soft spotlight (c02) =================
{
  const p = "kaiser";
  const [s, d] = S(p);
  const SPOT = SV(580, 820, `<path d="M250 0 H330 L580 820 H0 Z" fill="${YEL}" opacity=".13"/>`);
  const PODIUM = SV(540, 230, `<path d="${rr(70, 4, 400, 70, 10)}" fill="${MARB}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(6, 70, 528, 154, 12)}" fill="${MARB}" stroke="${K}" stroke-width="7"/>
    <path d="${[0, 1, 2, 3, 4, 5].map((i) => `M${70 + i * 80} 92 V204`).join(" ")}" stroke="${MARBD}" stroke-width="8" stroke-linecap="round"/>
    <path d="M90 22 H300" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`);
  const CUSHION = SV(420, 130, `<path d="M30 40 Q210 6 390 40 Q414 76 390 112 Q210 128 30 112 Q6 76 30 40 Z" fill="${CUSH}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 52 Q210 26 360 52" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/>
    ${[[30, 40], [390, 40], [30, 112], [390, 112]].map(([x, y]) => `<path d="M${x} ${y} L${x + (x < 200 ? -14 : 14)} ${y + 18}" stroke="${GOLDD}" stroke-width="6" stroke-linecap="round"/><path d="${circ(x + (x < 200 ? -16 : 16), y + 24, 9)}" fill="${GOLD}" stroke="${K}" stroke-width="4"/>`).join("")}`);
  scenes.push(scene(p, "Hut mit goldener Kokarde auf rotem Kissen, Marmor-Podest, Spotlicht", s, d,
    `#kaiser-sp{${abs(250, 600, 580, 820)}transform-origin:50% 100%;}
     #kaiser-po{${abs(270, 1190, 540, 230)}transform-origin:50% 100%;}
     #kaiser-cu{${abs(330, 1066, 420, 130)}transform-origin:50% 100%;}
     #kaiser-hat{${abs(300, 918, 480, 252)}transform-origin:50% 74%;}`,
    `      <div id="kaiser-sp">${SPOT}</div>
      <div id="kaiser-po" class="kaiser-stk">${PODIUM}</div>
      <div id="kaiser-cu" class="kaiser-stk">${CUSHION}</div>
      <div id="kaiser-hat" class="kaiser-stk">${HAT("kaiser-h")}</div>
${SPARKS(p, [[200, 900], [880, 900], [180, 1330], [880, 1320]], 54)}`,
    `      tl.fromTo("#kaiser-sp", { opacity: 0.4 }, { opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0);
${loopKF("#kaiser-sp", "{ opacity: [1, 0.7, 1] }", 0.3, f2(d - 0.4), 0.9)}
${pop("#kaiser-po", 0, 0.85, 0.3)}
${pop("#kaiser-cu", 0.04, 0.7, 0.3, 0, 20)}
${pop("#kaiser-hat", 0.08, 0.6, 0.35, -8, -70)}
${loopKF("#kaiser-hat", "{ rotation: [0, -2, 0, 2, 0] }", 0.45, f2(d - 0.55), 1.4)}
      gsap.set("#kaiser-h-ck", { svgOrigin: "268 94" });
${loopKF("#kaiser-h-ck", "{ scale: [1, 1.2, 1] }", 0.45, f2(d - 0.55), 0.6)}
${twinkle(p, 4, 0.05, f2(d - 0.15))}`));
}

// ================= MESSEN: a wall measuring board, the hat marker rises to its mark, the plate "5 Fuß 2 Zoll" (c03) =================
{
  const p = "messen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Messlatte an der Wand, Hut-Marke steigt, Plakette 5 Fuss 2 Zoll", s, d,
    `#messen-bd{${abs(170, 640, 150, 790)}transform-origin:50% 100%;}
     #messen-mk{${abs(306, 1240, 180, 140)}transform-origin:0% 75%;}`,
    `      <div id="messen-bd" class="messen-stk">${BOARD(790, "R")}</div>
      <div id="messen-mk" class="messen-stk">${MARKER("L")}</div>
${plate("messen-pl", 500, 900, 466, 128, "5&nbsp;Fuß 2&nbsp;Zoll", 80, `background:${RED};`, "#fff")}
${plate("messen-p2", 340, 1064, 620, 220, "englisch gelesen:|≈&nbsp;1,57&nbsp;m", 72, `background:${COAT};`, "#fff")}`,
    `${pop("#messen-bd", 0, 0.85, 0.3)}
${pop("#messen-mk", 0, 0.7, 0.25)}
      tl.to("#messen-mk", { y: -376, duration: 0.55, ease: "power2.out" }, 0.1);
${loopKF("#messen-mk", "{ y: [-376, -368, -376] }", 0.9, f2(d - 1.0), 0.7)}
${popWhole("#messen-pl", 0.62, -5, 0)}
${loopKF("#messen-pl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 1.1, f2(d - 1.2), 1.0)}
${plateOut("#messen-pl", d)}
${popWhole("#messen-p2", 1.0, 4, 0)}
${plateOut("#messen-p2", d)}`));
}

// ================= WINZIG: the hat shrinks with a wobble, a magnifier comes over the tiny hat, two arrows point at it (c04) =================
{
  const p = "winzig";
  const [s, d] = S(p);
  const MAG = SV(330, 420, `<path d="M252 252 L312 404" stroke="${K}" stroke-width="44" stroke-linecap="round"/><path d="M252 252 L312 404" stroke="${WOOD}" stroke-width="30" stroke-linecap="round"/>
    <path d="${circ(165, 165, 132)}" fill="none" stroke="${K}" stroke-width="30"/><path d="${circ(165, 165, 132)}" fill="none" stroke="${GREYL}" stroke-width="16"/>
    <path d="M86 112 Q110 72 156 62" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>`);
  scenes.push(scene(p, "Hut schrumpft wackelnd, Lupe ueber dem winzigen Hut, Pfeile", s, d,
    `#winzig-hat{${abs(290, 800, 500, 263)}transform-origin:50% 74%;}
     #winzig-mg{${abs(375, 830, 330, 420)}transform-origin:50% 40%;}
     #winzig-aL{${abs(150, 935, 90, 60)}transform-origin:50% 50%;}
     #winzig-aR{${abs(840, 935, 90, 60)}transform-origin:50% 50%;}`,
    `      <div id="winzig-hat" class="winzig-stk">${HAT("winzig-h")}</div>
      <div id="winzig-mg" class="winzig-stk">${MAG}</div>
      <div id="winzig-aL" class="winzig-stk">${ARROW("R")}</div>
      <div id="winzig-aR" class="winzig-stk">${ARROW("L")}</div>`,
    `${pop("#winzig-hat", 0, 0.85, 0.2)}
      tl.to("#winzig-hat", { keyframes: { scale: [1, 0.82, 0.62, 0.45, 0.34], rotation: [0, -9, 8, -5, 0] }, duration: 0.85, ease: "none" }, 0.2);
${loopKF("#winzig-hat", "{ rotation: [0, -4, 0, 4, 0] }", 1.05, f2(d - 1.15), 0.5)}
${popWhole("#winzig-aL", 0.35)}
${popWhole("#winzig-aR", 0.35)}
${loopKF("#winzig-aL", "{ x: [0, 40, 0] }", 0.6, f2(d - 0.7), 0.45)}
${loopKF("#winzig-aR", "{ x: [0, -40, 0] }", 0.6, f2(d - 0.7), 0.45)}
${popWhole("#winzig-mg", 1.0, -10, 0)}
${loopKF("#winzig-mg", "{ y: [0, -8, 0] }", 1.25, f2(d - 1.35), 0.7)}`));
}

// ================= ZEICHNER: two coasts with the Channel as a wave between them; a quill sketches a hat on paper (c05) =================
{
  const p = "zeichner";
  const [s, d] = S(p);
  const COASTL = SV(300, 190, `<path d="M0 92 H300 L284 190 H0 Z" fill="${CLIFF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M40 104 L34 180 M100 104 L92 180 M170 104 L166 180 M240 104 L234 180" stroke="${GREYL}" stroke-width="6" stroke-linecap="round"/>
    <path d="M0 62 Q40 40 90 52 Q150 30 210 48 Q262 36 300 58 V96 H0 Z" fill="${LAND}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
  const COASTR = SV(280, 160, `<path d="M0 160 V100 Q50 62 120 72 Q200 44 280 68 V160 Z" fill="${LAND}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M0 118 Q90 100 160 112 Q220 104 280 110 V160 H0 Z" fill="${SAND}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
  const wave = (y0, x0, x1, per = 60, a = 16) => { let w = `M${x0} ${y0}`; for (let x = x0; x < x1; x += per) w += ` Q${x + per / 4} ${y0 - a} ${x + per / 2} ${y0} Q${x + (3 * per) / 4} ${y0 + a} ${x + per} ${y0}`; return w + ` V200 H${x0} Z`; };
  const SEASV = SV(860, 120, `<defs><clipPath id="zeichner-cp"><path d="M0 0 H860 V120 H0 Z"/></clipPath></defs>
    <g clip-path="url(#zeichner-cp)"><path d="M0 30 H860 V120 H0 Z" fill="${SEA}"/><g id="zeichner-w0"><path d="${wave(30, -120, 980)}" fill="${SEAL}"/></g>
    <g id="zeichner-w1"><path d="${wave(70, -120, 980, 80, 12)}" fill="${SEA}"/></g></g>
    <path d="M0 116 H860" stroke="${K}" stroke-width="6"/>`);
  // the sketch: the hat outline in ink, scaled 0.9 at (100, 60) of the 560 x 390 paper; drawn by a dash reveal
  const INKP = `<g transform="translate(100 60) scale(0.9)"><path id="zeichner-ink" d="${HATP}" pathLength="1" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"/></g>`;
  const NIB = [[111, 213], [180, 120], [280, 89], [380, 120], [449, 213], [280, 200], [111, 213]];
  scenes.push(scene(p, "Zwei Kuesten mit Welle (Aermelkanal), Feder zeichnet Hut-Umriss auf Papier", s, d,
    `#zeichner-se{${abs(110, 860, 860, 120)}}
     #zeichner-cl{${abs(110, 770, 300, 190)}transform-origin:50% 100%;}
     #zeichner-cr{${abs(690, 810, 280, 160)}transform-origin:50% 100%;}
     #zeichner-pa{${abs(250, 1010, 560, 375)}transform-origin:50% 100%;}
     #zeichner-qu{${abs(250 + 111 - 8, 1010 + 213 - 272, 120, 280)}transform-origin:7% 97%;}`,
    `      <div id="zeichner-se" class="zeichner-stk">${SEASV}</div>
      <div id="zeichner-cl" class="zeichner-stk">${COASTL}</div>
      <div id="zeichner-cr" class="zeichner-stk">${COASTR}</div>
      <div id="zeichner-pa" class="zeichner-stk">${SHEET(560, 375, INKP)}</div>
      <div id="zeichner-qu" class="zeichner-stk">${QUILL()}</div>`,
    `${pop("#zeichner-cl", 0, 0.85, 0.3)}
${pop("#zeichner-cr", 0.03, 0.85, 0.3)}
${pop("#zeichner-pa", 0.05, 0.8, 0.3)}
${pop("#zeichner-qu", 0.1, 0.7, 0.25)}
      tl.fromTo("#zeichner-w0", { x: 0 }, { x: -60, duration: ${f2((d - 0.1) / Math.round((d - 0.1) / 0.8))}, ease: "none", repeat: ${Math.round((d - 0.1) / 0.8) - 1} }, 0);
      tl.fromTo("#zeichner-w1", { x: -80 }, { x: 0, duration: ${f2((d - 0.1) / Math.round((d - 0.1) / 1.0))}, ease: "none", repeat: ${Math.round((d - 0.1) / 1.0) - 1} }, 0);
      tl.fromTo("#zeichner-ink", { attr: { "stroke-dashoffset": 1.1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 1.6, ease: "none", immediateRender: true }, 0.4);
      tl.to("#zeichner-qu", { keyframes: { x: [${NIB.map(([x]) => x - NIB[0][0]).join(", ")}], y: [${NIB.map(([, y]) => y - NIB[0][1]).join(", ")}] }, duration: 1.6, ease: "none" }, 0.4);
${loopKF("#zeichner-qu", "{ rotation: [0, -6, 0, 6, 0] }", 0.4, 1.6, 0.27)}
${loopKF("#zeichner-qu", "{ rotation: [0, -10, 0] }", 2.0, f2(d - 2.1), 0.4)}`));
}

// ================= MINIK: the own joke drawing on a big sheet: a huge hat on a tiny coat, tiny boots hop, ink arrows (c06) =================
{
  const p = "minik";
  const [s, d] = S(p);
  const inkArrow = (x, y, dir) => `<g id="minik-i${dir === 1 ? "L" : "R"}"><path d="M${x} ${y} H${x + dir * 110}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${x + dir * 82} ${y - 24} L${x + dir * 112} ${y} L${x + dir * 82} ${y + 24}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const DRAW = `${nest(150, 190, 380, 329, 300, 260, MINI("minik"))}${inkArrow(90, 470, 1)}${inkArrow(590, 470, -1)}
    <path d="M150 620 Q340 600 530 620" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
  scenes.push(scene(p, "Eigene Witzzeichnung: riesiger Hut auf winzigem Mantel mit Stiefeln", s, d,
    `#minik-pa{${abs(200, 620, 680, 780)}transform-origin:50% 100%;}`,
    `      <div id="minik-pa" class="minik-stk">${SHEET(680, 780, DRAW)}</div>
${SPARKS(p, [[150, 700], [930, 760]], 50)}`,
    `${pop("#minik-pa", 0, 0.85, 0.3, -3)}
      gsap.set("#minik-fg", { svgOrigin: "150 238" });
      tl.fromTo("#minik-fg", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.12);
      gsap.set(["#minik-b0", "#minik-b1"], { svgOrigin: "150 238" });
${loopKF("#minik-b0", "{ y: [0, -10, 0] }", 0.5, f2(d - 0.6), 0.36)}
${loopKF("#minik-b1", "{ y: [0, 0, -10, 0] }", 0.5, f2(d - 0.6), 0.36)}
${loopKF("#minik-fg", "{ rotation: [0, -3, 0, 3, 0] }", 0.45, f2(d - 0.55), 0.9)}
      tl.fromTo(["#minik-iL", "#minik-iR"], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power2.out", immediateRender: true }, 0.5);
${loopKF("#minik-iL", "{ x: [0, 18, 0] }", 0.65, f2(d - 0.75), 0.5)}
${loopKF("#minik-iR", "{ x: [0, -18, 0] }", 0.65, f2(d - 0.75), 0.5)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= VORHER: two sheets side by side - a normally proportioned figure ("VORHER") vs a tiny one ("1803") (c07) =================
{
  const p = "vorher";
  const [s, d] = S(p);
  const L = SHEET(360, 640, nest(80, 60, 200, 520, 200, 520, FIGURE("vorher-a")), false);
  const R = SHEET(340, 640, `<g id="vorher-tg">${nest(130, 404, 80, 208, 200, 520, FIGURE(""))}</g>`, false);
  scenes.push(scene(p, "Zwei Zeichnungen: vorher normal gross, 1803 winzig", s, d,
    `#vorher-pl{${abs(130, 750, 360, 640)}transform-origin:50% 100%;}
     #vorher-pr{${abs(610, 750, 340, 640)}transform-origin:50% 100%;}`,
    `      <div id="vorher-pl" class="vorher-stk">${L}</div>
      <div id="vorher-pr" class="vorher-stk">${R}</div>
${plate("vorher-p1", 140, 610, 340, 112, "VORHER", 76)}
${plate("vorher-p2", 650, 610, 260, 112, "1803", 80, `background:${RED};`, "#fff")}`,
    `${pop("#vorher-pl", 0, 0.85, 0.3, -3, 24)}
${pop("#vorher-pr", 0.06, 0.85, 0.3, 3, 24)}
${popWhole("#vorher-p1", 0.2, -5, 0)}
${popWhole("#vorher-p2", 0.35, 5, 0)}
      gsap.set("#vorher-tg", { svgOrigin: "170 612" });
${loopKF("#vorher-tg", "{ y: [0, -14, 0], rotation: [0, -4, 0] }", 0.5, f2(d - 0.6), 0.45)}
      gsap.set("#vorher-a-fh", { svgOrigin: "100 100" });
${loopKF("#vorher-a-fh", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 1.0)}
${plateOut("#vorher-p1", d)}
${plateOut("#vorher-p2", d)}`));
}

// ================= PINWAND: a cork board; the joke drawing is pinned in the middle and multiplies into four copies (c08) =================
{
  const p = "pinwand";
  const [s, d] = S(p);
  const R = mulberry32(27);
  const BOARDSV = SV(820, 760, `<path d="${rr(4, 4, 812, 752, 22)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(30, 30, 760, 700, 10)}" fill="${CORK}" stroke="${WOODD}" stroke-width="6"/>
    <path d="${Array.from({ length: 70 }, () => circ(f1(50 + R() * 720), f1(50 + R() * 660), f1(3 + R() * 4))).join(" ")}" fill="${CORKD}" opacity=".7"/>`);
  const sheet = (w, h) => SHEET(w, h, nest(w * 0.12, h * 0.2, w * 0.76, h * 0.56, 300, 260, MINI("")), false);
  const CP = [[160, 672, -6], [740, 672, 5], [160, 1162, 4], [740, 1162, -5]];
  scenes.push(scene(p, "Pinnwand: Witzbild wird angepinnt und vervielfaeltigt sich", s, d,
    `#pinwand-bd{${abs(130, 640, 820, 760)}transform-origin:50% 50%;}
     #pinwand-m{${abs(380, 800, 320, 380)}transform-origin:50% 8%;}
     .pinwand-c{position:absolute;width:180px;height:214px;transform-origin:50% 8%;}
     .pinwand-pn{position:absolute;left:50%;top:-6px;width:40px;height:40px;margin-left:-20px;}`,
    `      <div id="pinwand-bd" class="pinwand-stk">${BOARDSV}</div>
${CP.map(([x, y], i) => `      <div id="pinwand-c${i}" class="pinwand-c" style="left:${x}px;top:${y}px;">${sheet(180, 214)}<div id="pinwand-cp${i}" class="pinwand-pn">${PIN()}</div></div>`).join("\n")}
      <div id="pinwand-m">${sheet(320, 380)}<div id="pinwand-mp" class="pinwand-pn">${PIN()}</div></div>`,
    `${pop("#pinwand-bd", 0, 0.92, 0.25)}
      tl.fromTo("#pinwand-m", { scale: 1.3, rotation: -14 }, { scale: 1, rotation: -3, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
${loopKF("#pinwand-m", "{ rotation: [-3, 2, -3] }", 0.3, f2(d - 0.4), 1.0)}
${CP.map(([, , r], i) => `      tl.fromTo("#pinwand-c${i}", { scale: 0.5, opacity: 0, rotation: 0 }, { scale: 1, opacity: 1, rotation: ${r}, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.55 + i * 0.15)});`).join("\n")}
      tl.fromTo("#pinwand-mp", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15, ease: "power3.out", immediateRender: true }, 0.22);`));
}

// ================= LINEALE: two upright rulers spin in (yellow with wide ticks, light blue with narrower ticks); the light blue one
// is crossed out ("kein englisches") (c09) =================
{
  const p = "lineale";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zwei Lineale stehen auf, das hellblaue wird rot durchgestrichen", s, d,
    `#lineale-rf{${abs(300, 740, 150, 680)}transform-origin:50% 100%;}
     #lineale-re{${abs(640, 800, 130, 600)}transform-origin:50% 100%;}
     #lineale-x{${abs(605, 1000, 200, 200)}transform-origin:50% 50%;}`,
    `      <div id="lineale-rf" class="lineale-stk">${RULERV(150, 680, 128, RULY, "right")}</div>
      <div id="lineale-re" class="lineale-stk">${RULERV(130, 600, 120, RULB, "left")}</div>
      <div id="lineale-x" class="lineale-stk">${XMARK()}</div>
${SPARKS(p, [[200, 800], [520, 760], [180, 1300]], 54)}`,
    `${pop("#lineale-rf", 0, 0.7, 0.3, -25)}
${pop("#lineale-re", 0.2, 0.7, 0.3, 25)}
${popWhole("#lineale-x", 1.0, -20, 0)}
${loopKF("#lineale-x", "{ scale: [1, 0.92, 1] }", 1.25, f2(d - 1.35), 0.5)}
${loopKF("#lineale-rf", "{ rotation: [0, -2, 0, 2, 0] }", 0.35, f2(d - 0.45), 1.2)}
${twinkle(p, 3, 0.05, f2(d - 0.15))}`));
}

// ================= ZOLL: a French ruler (yellow, unit 200) above an English one (light blue, unit 187.6 = 200 / 1.066), aligned at
// zero; dashed red guides from the French unit marks show the English marks falling behind; plates name both (c10) =================
{
  const p = "zoll";
  const [s, d] = S(p);
  const UF = 200, UE = f2(200 / 1.066);
  const GUIDES = SV(850, 110, [0, 1, 2, 3, 4].map((k) => `<path id="zoll-g${k}" d="M${22 + k * UF} 0 V110" stroke="${RED}" stroke-width="6" stroke-dasharray="14 10"/>`).join(""));
  scenes.push(scene(p, "Franzoesisches und englisches Lineal mit unterschiedlichem Abstand, Hilfslinien", s, d,
    `#zoll-rf{${abs(120, 780, 850, 120)}transform-origin:0% 50%;}
     #zoll-re{${abs(120, 1010, 850, 120)}transform-origin:0% 50%;}
     #zoll-gd{${abs(120, 900, 850, 110)}}`,
    `${plate("zoll-pf", 120, 650, 530, 112, "FRANZÖSISCH", 72, `background:${RULY};`)}
      <div id="zoll-rf" class="zoll-stk">${RULER(850, 120, UF, RULY, "bottom", RULYD)}</div>
      <div id="zoll-gd">${GUIDES}</div>
      <div id="zoll-re" class="zoll-stk">${RULER(850, 120, UE, RULB, "top", RULBD)}</div>
${plate("zoll-pe", 120, 1160, 380, 112, "ENGLISCH", 72, `background:${RULB};`)}`,
    `${pop("#zoll-rf", 0, 0.8, 0.25)}
${pop("#zoll-re", 0.1, 0.8, 0.25)}
${popWhole("#zoll-pf", 0.15, -4, 0)}
${popWhole("#zoll-pe", 0.25, 4, 0)}
${[0, 1, 2, 3, 4].map((k) => `      tl.fromTo("#zoll-g${k}", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out", immediateRender: true }, ${f2(0.55 + k * 0.18)});`).join("\n")}
${loopKF("#zoll-re", "{ x: [0, 3, 0] }", 1.5, f2(d - 1.6), 0.4)}
${plateOut("#zoll-pf", d)}
${plateOut("#zoll-pe", d)}`));
}

// ================= METER: the board on the right; the hat marker jumps up to a higher mark, the plate "etwa 1,69 m" (c11) =================
{
  const p = "meter";
  const [s, d] = S(p);
  scenes.push(scene(p, "Messlatte rechts, Hut-Marke springt hoch, Plakette etwa 1,69 m", s, d,
    `#meter-bd{${abs(790, 790, 150, 630)}transform-origin:50% 100%;}
     #meter-mk{${abs(614, 1180, 180, 140)}transform-origin:100% 75%;}`,
    `      <div id="meter-bd" class="meter-stk">${BOARD(630, "L")}</div>
      <div id="meter-mk" class="meter-stk">${MARKER("R")}</div>
${plate("meter-pl", 104, 880, 494, 130, "etwa 1,69&nbsp;m", 80, `background:${RED};`, "#fff")}
${SPARKS(p, [[200, 1150], [480, 760]], 50)}`,
    `${pop("#meter-bd", 0, 0.85, 0.3)}
${pop("#meter-mk", 0, 0.75, 0.2)}
      tl.to("#meter-mk", { y: -410, duration: 0.3, ease: "power2.out" }, 0.2);
      tl.to("#meter-mk", { y: -330, duration: 0.2, ease: "power2.in" }, 0.5);
      tl.to("#meter-mk", { keyframes: { y: [-330, -350, -330] }, duration: 0.2, ease: "none" }, 0.7);
${loopKF("#meter-mk", "{ rotation: [0, 3, 0, -3, 0] }", 0.95, f2(d - 1.05), 0.8)}
${popWhole("#meter-pl", 0.75, -5, 0)}
${loopKF("#meter-pl", "{ y: [0, -6, 0] }", 1.0, f2(d - 1.1), 0.8)}
${plateOut("#meter-pl", d)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= NORMAL (punchline): a rubber stamp prints "MYTHOS" on the joke drawing; a shake (c12) =================
{
  const p = "normal";
  const [s, d] = S(p);
  const STAMP = SV(300, 300, `<path d="${ell(150, 44, 56, 40)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(128, 70, 44, 90, 10)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(36, 150, 228, 92, 16)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M60 172 H200" stroke="${WOODL}" stroke-width="8" stroke-linecap="round"/>
    <path d="${rr(28, 236, 244, 50, 10)}" fill="${STAMPR}" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Stempel MYTHOS auf das Witzbild", s, d,
    `#normal-pa{${abs(250, 790, 580, 580)}transform-origin:50% 100%;}
     #normal-st{${abs(390, 770, 300, 300)}transform-origin:50% 100%;}`,
    `      <div id="normal-pa" class="normal-stk">${SHEET(580, 580, nest(90, 110, 400, 347, 300, 260, MINI("normal")), false)}</div>
${plate("normal-im", 315, 1040, 450, 150, "MYTHOS", 96, `background:rgba(255,255,255,.9);border-color:${STAMPR};border-width:8px;`, STAMPR)}
      <div id="normal-st" class="normal-stk">${STAMP}</div>`,
    `${pop("#normal-pa", 0, 0.85, 0.3)}
${pop("#normal-st", 0, 0.7, 0.2)}
      gsap.set("#normal-im", { rotation: -8, opacity: 0 });
      tl.to("#normal-st", { y: 96, duration: 0.12, ease: "power3.in" }, 0.24);
      tl.set("#normal-im", { opacity: 1 }, 0.36);
      tl.to("#normal-st", { y: 0, duration: 0.25, ease: "power2.out" }, 0.55);
      tl.to("#normal-st", { scale: 0.4, opacity: 0, duration: 0.18, ease: "power2.in" }, 0.85);
      tl.to("#normal-out", { keyframes: { x: [0, -12, 11, -8, 5, 0], rotation: [0, -1.2, 1, -0.6, 0.3, 0] }, duration: 0.42, ease: "none" }, 0.36);
${loopKF("#normal-im", "{ scale: [1, 1.04, 1] }", 1.1, f2(d - 1.2), 0.6)}
      gsap.set(["#normal-b0", "#normal-b1"], { svgOrigin: "150 238" });
${loopKF("#normal-b0", "{ y: [0, -8, 0] }", 1.0, f2(d - 1.1), 0.4)}
${loopKF("#normal-b1", "{ y: [0, 0, -8, 0] }", 1.0, f2(d - 1.1), 0.4)}`));
}

// ================= GROSS: next to the board, a small figure with a huge hat grows to normal proportions; a green band marks its top (c13) =================
{
  const p = "gross";
  const [s, d] = S(p);
  scenes.push(scene(p, "Figur waechst an der Messlatte auf normale Proportionen, gruene Marke", s, d,
    `#gross-bd{${abs(180, 680, 150, 700)}transform-origin:50% 100%;}
     #gross-fg{${abs(410, 740, 240, 624)}transform-origin:50% 100%;}
     #gross-bn{${abs(186, 758, 216, 56)}transform-origin:0% 50%;}`,
    `      <div id="gross-bd" class="gross-stk">${BOARD(700, "R")}</div>
      <div id="gross-bn">${SV(216, 56, `<path d="${rr(4, 6, 208, 44, 12)}" fill="${GREEN}" opacity=".55" stroke="${K}" stroke-width="6"/>`)}</div>
      <div id="gross-fg" class="gross-stk">${FIGURE("gross")}</div>
${SPARKS(p, [[800, 800], [860, 1100], [560, 720]], 52)}`,
    `      gsap.set("#gross-fh", { svgOrigin: "100 100" });
      tl.fromTo("#gross-fg", { scale: 0.42 }, { scale: 1, duration: 0.8, ease: "power3.out", immediateRender: true }, 0.2);
      tl.fromTo("#gross-fh", { scale: 2.1 }, { scale: 1, duration: 0.8, ease: "power3.out", immediateRender: true }, 0.2);
      tl.set("#gross-fg", { scale: 0.42 }, 0);
${pop("#gross-bd", 0, 0.85, 0.25)}
      tl.fromTo("#gross-bn", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 1.05);
${loopKF("#gross-fg", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 1.1, f2(d - 1.2), 1.0)}
${twinkle(p, 3, 0.05, f2(d - 0.15))}`));
}

// ================= FRAGE + loop: a comment bubble with a hat, a "?" and a ruler, typing dots; then the hook picture again (c14 + c15) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c15[0] - s);
  const BUB = SV(660, 500, `<path d="M60 20 H600 Q640 20 640 60 V340 Q640 380 600 380 H500 L560 470 L400 380 H60 Q20 380 20 340 V60 Q20 20 60 20 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    ${nest(48, 120, 200, 105, 400, 210, HAT())}
    <g id="frage-qq">${nest(282, 50, 100, 140, 100, 140, QM())}</g>
    ${nest(430, 96, 190, 44, 850, 120, RULER(850, 120, 200, RULY, "bottom"))}
    ${nest(430, 160, 190, 44, 850, 120, RULER(850, 120, 187.6, RULB, "top"))}
    ${[0, 1, 2].map((i) => `<path id="frage-d${i}" d="${circ(276 + i * 56, 300, 18)}" fill="${GREYL}"/>`).join("")}`);
  const hookIds = [`#${p}-st`, `#${p}-hat`, `#${p}-qm`, `#${p}-s0`, `#${p}-s1`, `#${p}-s2`];
  scenes.push(scene(p, "Kommentar-Blase mit Hut, Fragezeichen und Linealen, Tipp-Punkte; Loop", s, d, hookCss(p) + `
     #frage-bb{${abs(150, 720, 660, 500)}transform-origin:50% 90%;}`,
    hookBody(p) + `
      <div id="frage-bb" class="frage-stk">${BUB}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frage-qq", { svgOrigin: "332 190" });
${pop("#frage-bb", 0, 0.8, 0.3, 0, 24)}
${loopKF("#frage-qq", "{ rotation: [0, -10, 0, 10, 0] }", 0.3, f2(LOOP - 0.35), 1.0)}
${[0, 1, 2].map((i) => loopKF(`#frage-d${i}`, "{ opacity: [1, 0.25, 1] }", f2(0.2 + i * 0.12), f2(LOOP - 0.3 - i * 0.12), 0.6)).join("\n")}
${loopKF("#frage-bb", "{ y: [0, -8, 0] }", 0.35, f2(LOOP - 0.4), 1.0)}
      // loop (${LOOP}): hard switch in one frame - bubble gone, hook picture in its frame-0 pose
      tl.set("#frage-bb", { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night blue with a few faint dots and small crosses (never behind the caption block) and a floor =================
{
  const RS = mulberry32(27);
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
// "*" keyword (yellow Lilita, 140 px; "*{130}MINI-KAISER." = a smaller size for a keyword that must stay in one line),
// "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption word (not in the 6-word limit),
// but its words count for the reading time.
// Fixed word gap: every word has 11 px margins (each word is an inline-block, so a word never breaks inside). No negative letter spacing
// anywhere. Body 88 px + 1.5 % letter spacing.
// Line breaks against orphans and lines > 920 px (measured with the real fonts):
// hook "Alle denken: / Napoleon war / KLEIN." (keyword line), "Frankreichs / berühmter Kaiser." (script: "Der berühmte Kaiser der
// Franzosen." - "Der berühmte Kaiser" is 965 px, "Kaiser der Franzosen." 1024 px), "Gemessen: / 5 Fuß, 2 Zoll.",
// "Klingt / WINZIG, oder?" ("Klingt WINZIG, oder?" 1167 px), "1803" badge + "Ein britischer / Zeichner spottet.",
// "Er malt ihn als / MINI-KAISER." (keyword 130 px: 140 px is 947 px wide), "Vorher war er / normal gezeichnet.",
// "Das Witzbild / bleibt hängen.", "FRANZÖSISCHES / Maß war das, / kein englisches!" (keyword 120 px = 897 px, one line;
// "Aber: Das war FRANZÖSISCHES Maß!" leaves "Maß!" alone in the last line at any size >= 120 px),
// "Ein französischer / Zoll war länger.", "In Metern: / etwa 1,69.", "Ganz / NORMAL / für seine Zeit!" (punchline PT 200 px,
// cap height ~140: the largest type; keywords <= 140 = cap <= ~98, plates <= 96, badge 80), "Der kleine / Napoleon? / Ein Witzbild."
// ("Der kleine Napoleon?" 991 px), "Welchen Mythos / hast du / GEGLAUBT?" (keyword line).
const NB = " ";
const HOOKW = ["Alle", "denken:", "/", "Napoleon", "war", "/", "*KLEIN."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Frankreichs", "/", "berühmter", "Kaiser."] },
  { id: "c03", words: ["Gemessen:", "/", "5~Fuß", "2~Zoll."] },
  { id: "c04", words: ["Klingt", "/", "*WINZIG,", "oder?"] },
  { id: "c05", words: ["#1803", "/", "Ein", "britischer", "/", "Zeichner", "spottet."] },
  { id: "c06", words: ["Er", "malt", "ihn", "als", "/", "*{130}MINI-KAISER."] },
  { id: "c07", words: ["Vorher", "war", "er", "/", "normal", "gezeichnet."] },
  { id: "c08", words: ["Das", "Witzbild", "/", "bleibt", "hängen."] },
  { id: "c09", words: ["*{120}FRANZÖSISCHES", "/", "Maß", "war", "das,", "/", "kein", "englisches!"] },
  { id: "c10", words: ["Ein", "französischer", "/", "Zoll", "war", "länger."] },
  { id: "c11", words: ["In", "Metern:", "/", "etwa", "1,69~m."] },
  { id: "c12", words: ["Ganz", "/", "!NORMAL", "/", "für", "seine", "Zeit!"], shake: "y" },
  { id: "c13", words: ["Der", "kleine", "/", "Napoleon?", "/", "Ein", "Witzbild."] },
  { id: "c14", words: ["Welchen", "Mythos", "/", "hast", "du", "/", "*GEGLAUBT?"], hard: true },
  { id: "c15", words: HOOKW, loop: true },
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
  // "~" (number + unit stay together) is a box of exactly the word gap, so "5 Fuß 2 Zoll" has one even gap everywhere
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

// ================= Klotz (rig from Folge 1-26 at his usual place; gag: he measures himself with a ruler, reads a small number and
// droops; the ruler falls out of the picture. At the punchline he flips a ruler to its fine scale, grows a little and poses
// proudly with a folded paper hat) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  // measuring: looks up-left at the top of his ruler, mouth a small "o", eyes wide open
  lookup:     { eye: 1.08, ps: 1.0, px: -14, py: -18, bL: -16, bR: -16, tL: -2, tR: -2, mx: 0.4, my: 0.4, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // disappointed: brows' inner ends up, a frown (mouth corners down), right arm hangs - eyes wide open (never sleepy)
  sad:        { eye: 1.04, ps: 0.9, px: -6, py: 10, bL: -10, bR: -10, tL: -16, tR: -16, mx: 0, my: 0, g: 0, fr: 1, aR: -8, aL: 20 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  cheer:      { eye: 1.06, ps: 1.0, px: -8, py: -10, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.95, aR: -140, aL: 60 },
  // proud: big grin, right arm up
  proud:      { eye: 1.06, ps: 1.0, px: -4, py: -2, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 1, aR: -140, aL: 60 },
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
      ${prevAR != null && Math.min(prevAR, p.aR) < -80 && Math.max(prevAR, p.aR) > -100
        ? `tl.to("#k-armR", { keyframes: { rotation: [${prevAR}, ${f1((prevAR + p.aR) / 2)}, ${p.aR}], scaleY: [1, 0.7, 1] }, duration: ${f2(dur * 1.3)}, ease: "none" }, ${f2(t + 0.08)});`
        : `tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});`}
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
const LOOPK = C.c15[0];
const RUL_T = f2(C.c04[0] + 0.05);      // a ruler (side A: three big ticks) pops up at his left side
const READ_T = f2(C.c04[0] + 0.6);      // he reads a small number: puzzled (not sad)
const DROP_T = f2(C.c05[0] + 0.3), DROP_D = 0.7; // the ruler tips over and falls out of the picture (bottom edge)
const RUL2_T = f2(C.c12[0] + 0.12);     // at the punchline the ruler is back (side A)
const FLIP_T = f2(C.c12[0] + 0.7);      // he flips it to side B (many fine ticks)
const GROW_T = f2(FLIP_T + 0.32);       // he raises the ruler and nods, pleased: NORMAL (he does not grow)
const HAT_T = f2(C.c14[0] + 0.3);       // the folded paper hat lands on his head
const RDROP2_T = f2(LOOPK - 0.75);      // loop end, soft: the ruler tips over and falls out at the bottom ...
const HATOFF_T = f2(LOOPK - 0.42);      // ... the paper hat flies off (up a little, then down out of the picture) ...
const SOFT_T = f2(LOOPK - 0.5);         // ... and his face eases into the frame-0 amazed look
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "curious"], [RUL_T, "lookup"], [READ_T, "surprised"], [C.c05[0], "surprised"], [C.c06[0], "wow"],
  [C.c07[0], "look"], [C.c08[0], "surprised"], [C.c09[0], "wow"], [C.c10[0], "curious"], [C.c11[0], "impressed"], [RUL2_T, "lookup"],
  [GROW_T, "cheer"], [C.c13[0], "happy"], [C.c14[0], "proud"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const HOLD = (t) => (t >= RUL_T && t < DROP_T) || (t >= RUL2_T && t < RDROP2_T); // while he holds the ruler the left arm stays at 60 degrees
export const KLOTZ_INFO = { RUL_T, READ_T, DROP_T, RUL2_T, FLIP_T, GROW_T, HAT_T, RDROP2_T, HATOFF_T, LOOPK,
  PLATE_TIMES: [f2(READ_T + 0.3), f2(GROW_T + 0.5), f2(HAT_T + 0.8)],
  EXEMPT: { "k-rul": [[RUL_T, f2(DROP_T + DROP_D + 0.1)], [RUL2_T, f2(RDROP2_T + DROP_D + 0.1)]], "k-phat": [[HAT_T, LOOPK]] } };

// Klotz's ruler (viewBox 56 x 306): side A yellow with three big ticks (unit 96), side B light blue with many fine ticks (unit 24)
const KRUL = SV(56, 306, `<g id="k-rA"><path d="${rr(4, 4, 48, 298, 10)}" fill="${RULY}" stroke="${K}" stroke-width="6"/>
    <path d="${[0, 1, 2, 3].map((i) => `M52 ${290 - i * 96} H22`).join(" ")}" stroke="${K}" stroke-width="7" stroke-linecap="round"/></g>
  <g id="k-rB"><path d="${rr(4, 4, 48, 298, 10)}" fill="${RULB}" stroke="${K}" stroke-width="6"/>
    <path d="${Array.from({ length: 12 }, (_, i) => `M52 ${290 - i * 24} H${i % 2 ? 36 : 24}`).join(" ")}" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`);
// the folded paper hat (viewBox 180 x 110): a newspaper hat with grey lines (no letters)
const KHAT = SV(180, 110, `<path d="M14 92 L90 8 L166 92 Z" fill="${PAPER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M56 60 H124 M66 48 H114 M46 72 H134" stroke="${GREYL}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(4, 80, 172, 26, 6)}" fill="${PAPERD}" stroke="${K}" stroke-width="6"/><path d="M20 93 H160" stroke="${GREYL}" stroke-width="4" stroke-linecap="round"/>`);

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" }); gsap.set("#k-frown", { opacity: 0 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set(["#k-footL", "#k-footR"], { y: 0 });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1, rotation: 0 }); gsap.set("#k-body", { scale: 1 });
      gsap.set(["#k-rul", "#k-phat"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleX: 1 });
      gsap.set("#k-rul", { transformOrigin: "50% 100%" }); gsap.set("#k-phat", { transformOrigin: "50% 100%" });
      gsap.set("#k-rA", { opacity: 1 }); gsap.set("#k-rB", { opacity: 0 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 62)}, ease: "sine.inOut", yoyo: true, repeat: 61 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
`;
prevAR = M.shock.aR;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22, HOLD(t));
  prevAR = M[m].aR;
}
kJs += `      // GAG 1 (${RUL_T}): a ruler (three big ticks) pops up at his left side; he looks up at its top ...
      tl.fromTo("#k-rul", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${RUL_T});
      // ... (${READ_T}) reads a small number: puzzled - a little head tilt, eyes wide open (no frown, no sag)
      tl.to("#k-body", { keyframes: { rotation: [0, -5, -5, 0] }, duration: 0.9, ease: "sine.inOut" }, ${f2(READ_T + 0.05)});
      // (${DROP_T}) the ruler tips over to the left and falls out of the picture at the bottom
      tl.to("#k-rul", { rotation: -28, duration: 0.25, ease: "power2.in" }, ${DROP_T});
      tl.to("#k-rul", { y: 760, duration: ${f2(DROP_D - 0.15)}, ease: "power2.in" }, ${f2(DROP_T + 0.15)});
      tl.set("#k-rul", { opacity: 0, y: 0, rotation: 0 }, ${f2(DROP_T + DROP_D + 0.05)});
      // GAG 2 (${RUL2_T}): the ruler again (side A); (${FLIP_T}) he flips it to side B with the fine scale ...
      tl.fromTo("#k-rul", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${RUL2_T});
      tl.to("#k-rul", { scaleX: 0, duration: 0.15, ease: "power2.in" }, ${FLIP_T});
      tl.set("#k-rA", { opacity: 0 }, ${f2(FLIP_T + 0.15)}); tl.set("#k-rB", { opacity: 1 }, ${f2(FLIP_T + 0.15)});
      tl.to("#k-rul", { scaleX: 1, duration: 0.15, ease: "power2.out" }, ${f2(FLIP_T + 0.15)});
      // ... (${GROW_T}) he lifts the ruler up and nods, pleased: his size is NORMAL (he does not grow); lowered again at c13
      tl.to("#k-rul", { y: -24, duration: 0.2, ease: "power3.out" }, ${GROW_T});
      tl.to("#k-body", { keyframes: { y: [0, 6, 0, 6, 0] }, duration: 0.8, ease: "sine.inOut" }, ${f2(GROW_T + 0.05)});
      tl.to("#k-rul", { y: 0, duration: 0.25, ease: "power2.inOut" }, ${f2(C.c13[0] + 0.1)});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4 }, ${GROW_T}); tl.to(["#k-chkL", "#k-chkR"], { opacity: 0.7, duration: 0.3 }, ${GROW_T});
      // (${HAT_T}) the folded paper hat drops onto his head; a proud little wiggle
      tl.fromTo("#k-phat", { opacity: 0, y: -90, rotation: -12 }, { opacity: 1, y: 0, rotation: -6, duration: 0.35, ease: "power2.in", immediateRender: false }, ${HAT_T});
      tl.to("#k-phat", { keyframes: { rotation: [-6, 4, -6] }, duration: 0.8, ease: "sine.inOut", repeat: ${Math.max(1, Math.floor((HATOFF_T - HAT_T - 0.4) / 0.8)) - 1} }, ${f2(HAT_T + 0.4)});
      // soft loop end: (${RDROP2_T}) the ruler tips over and falls out at the bottom; (${HATOFF_T}) the paper hat hops off and falls out
      tl.to("#k-rul", { rotation: -28, duration: 0.25, ease: "power2.in" }, ${RDROP2_T});
      tl.to("#k-rul", { y: 760, duration: ${f2(DROP_D - 0.15)}, ease: "power2.in" }, ${f2(RDROP2_T + 0.15)});
      tl.set("#k-rul", { opacity: 0 }, ${f2(RDROP2_T + DROP_D + 0.02)});
      tl.to("#k-phat", { keyframes: { y: [0, -50, 620], x: [0, -14, -40], rotation: [-6, -24, -70] }, duration: 0.38, ease: "power1.in" }, ${HATOFF_T});
      // loop (${LOOPK}): no props; frame-0 amazed pose - the face already eased there from ${SOFT_T}; this frame only pins it
      tl.set(["#k-rul", "#k-phat"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1, scaleX: 1 }, ${LOOPK});
      tl.set("#k-rA", { opacity: 1 }, ${LOOPK}); tl.set("#k-rB", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set(["#k-footL", "#k-footR"], { y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       ruler at his left side x 622-678 / y 1460-1766, paper hat on his head x 740-920 / y 1418-1528. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-rul { left: -78px; top: -20px; width: 56px; height: 306px; }
    #k-phat { left: 40px; top: -62px; width: 180px; height: 110px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-rul" class="k-prop">${KRUL}</div>
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-phat" class="k-prop">${KHAT}</div>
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
const PUNCH_T = c("c12");
const sfx = [
  [0.0, "impact", 0.2], [0.3, "boing", 0.15], [0.35, "clack", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.25], [c("c02"), "thump", 0.2], [c("c02") + 0.1, "pop2", 0.22], [c("c02") + 0.3, "fanfare2", 0.22], [c("c02") + 0.4, "sparkle", 0.15],
  [c("c03"), "pop1", 0.25], [c("c03") + 0.15, "rise", 0.16], [c("c03") + 0.62, "clack", 0.3], [c("c03") + 0.66, "ding", 0.2],
  [c("c04"), "pop2", 0.22], [c("c04") + 0.2, "shrink", 0.25], [RUL_T, "clack", 0.25], [READ_T, "blip", 0.12], [c("c04") + 1.0, "pop1", 0.2],
  [c("c05") - 0.05, "whoosh2", 0.2], [c("c05"), "wave", 0.25], [c("c05") + 0.4, "quill", 0.32], [c("c05") + 1.2, "quill", 0.28],
  [DROP_T, "whoosh1", 0.14], [DROP_T + 0.25, "fall", 0.1],
  [c("c06"), "pop1", 0.25], [c("c06") + 0.12, "quill", 0.22], ...[0.5, 0.86, 1.22, 1.58].map((t) => [c("c06") + t, "hop", 0.1]), [c("c06") + 0.5, "boing", 0.1],
  [c("c07"), "pop2", 0.22], [c("c07") + 0.06, "paper", 0.18], [c("c07") + 0.22, "ding", 0.15], [c("c07") + 0.37, "ding", 0.13],
  [c("c08") - 0.05, "whoosh1", 0.22], [c("c08") + 0.22, "pin", 0.3], ...[0, 1, 2, 3].map((i) => [c("c08") + 0.55 + i * 0.15, "pin", 0.18]), [c("c08") + 0.6, "paper", 0.15],
  [c("c09") - 0.05, "whoosh2", 0.22], [c("c09") + 0.25, "clack", 0.32], [c("c09") + 0.45, "clack", 0.28], [c("c09") + 1.0, "thump", 0.22], [c("c09") + 0.3, "sparkle", 0.14],
  [c("c10"), "pop1", 0.22], [c("c10") + 0.1, "clack", 0.25], [c("c10") + 0.25, "clack", 0.22], ...[0, 1, 2, 3, 4].map((k) => [c("c10") + 0.55 + k * 0.18, "blip", 0.12]),
  [c("c11"), "pop2", 0.22], [c("c11") + 0.2, "boing", 0.2], [c("c11") + 0.5, "clack", 0.25], [c("c11") + 0.75, "ding", 0.2], [c("c11") + 0.8, "sparkle", 0.12],
  [PUNCH_T - 0.05, "whoosh1", 0.25], [PUNCH_T + 0.34, "stamp", 0.4], [PUNCH_T + 0.36, "impact", 0.18], [RUL2_T, "clack", 0.18], [FLIP_T, "flick", 0.28],
  [GROW_T, "clack", 0.2], [GROW_T + 0.1, "hop", 0.12], [GROW_T + 0.5, "hop", 0.12], [GROW_T + 0.15, "fanfare2", 0.3], [PUNCH_T + 1.6, "cheer", 0.2],
  [c("c13"), "pop2", 0.22], [c("c13") + 0.2, "grow", 0.2], [c("c13") + 1.05, "ding", 0.18], [c("c13") + 1.2, "twinkle", 0.18],
  [c("c14"), "pop2", 0.28], [HAT_T, "paper", 0.25], [HAT_T + 0.35, "hop", 0.14], ...[0, 1, 2].map((i) => [c("c14") + 0.7 + i * 0.25, "blip", 0.1]),
  [RDROP2_T + 0.2, "fall", 0.1], [HATOFF_T, "whoosh1", 0.16], [LOOPK - 0.15, "whoosh2", 0.28], [LOOPK, "impact", 0.18], [LOOPK + 0.3, "boing", 0.12],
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
