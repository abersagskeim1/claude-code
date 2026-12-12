// Generator for Folge 26 "Nintendo verkaufte erst Spielkarten" (1889; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-25 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside or after numbers is its own element, plates for platefit, counters/plates appear as a whole ("1.000.000+"),
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop,
// every new scene is visible in its first frame, number and unit ("1 MILLION") stay together (protected space),
// the first word of every caption comes ~2 frames before its cut, the old one is gone just before, no dimming at a scene exit,
// flying props leave the picture instead of lying around, no background detail behind the caption block.
// New in Folge 26 (all own flat drawings; no logo, no product copy, no flag, no original card designs, no faces, no names):
// flower cards with OWN simple flowers (pink blossom, orange maple leaf, yellow daisy, red tulip) and a plain card back,
// a generic turquoise handheld (own layout: three round buttons in a row, a dot speaker, light-blue screen, no lettering),
// a red circle with a yellow ring behind the card fan (on night blue, half covered - not a flag), a Kyoto town house with a lantern
// and a plain text plate "KYOTO", an Eiffel tower silhouette with lattice and the plate "1889", a card fan opening, a mulberry tree
// with a peeled bark strip, a wooden stamp printing a card, a light bulb, a yellow taxi with checker band and the plate "TAXI",
// a rice bowl with visible grains and chopsticks, a thumbs-down hand, a factory hall with a suit silhouette (no face),
// a scissor-lattice grabber (true scissor geometry: it gets taller when it contracts), gloved hands with a wrench at a gear,
// a pyramid of plain boxes with the plate "1.000.000+", a workbench with a desk lamp that switches on (soft yellow, no flash),
// confetti around the handheld, a comment bubble. Klotz gag: he shuffles cards - they fly away and leave the picture;
// later he extends a cardboard scissor grabber, fetches one card back and proudly holds it. At the loop all props are gone.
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
const PINK = "#FF9EC4", PINKD = "#E2588F", LEAF = "#FF8A2A", LEAFD = "#C8561A", GRN = "#3FB66B", GRND = "#24834A";
const CBACK = "#B8322E", CBACKL = "#F2C14E";
const GREY = "#B9BDC9", GREYD = "#7E8396", GREYL = "#DADDE6", SCRG = "#BFE6FF", SCRGD = "#1B2A6B";
const CONS = "#2EC4B6", CONSD = "#1E8F86", CONSL = "#8FE8DF", HEART = "#FF3B3B", HEARTL = "#FFB3B3";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const ROOF = "#3E4660", ROOFL = "#5B6585";
const TOWER = "#C88A4A", TOWERD = "#8A5726";
const BARK = "#7A5232", BARKD = "#4E331C", BARKL = "#A27650", INNER = "#EBD3A4";
const TAXI = "#FFC928", TAXID = "#D79A00", GLASSB = "#BFE6FF";
const BOWL = "#3A7BEF", BOWLD = "#2A5BC0", RICE = "#FFFDF5", RICEL = "#CFC6AE", STICK = "#C0392B";
const GLOVE = "#F2C9A0", GLOVED = "#C9946A", SLEEVE = "#5B8FE8", WGLOVE = "#5B8FE8", WGLOVED = "#3C6CC0";
const SUIT = "#1B1F33", SUITL = "#8A90A6";
const WALL = "#5A6F96", WALLD = "#45587F", FLOOR = "#3B456E", WIN = "#9FD3FF";
const STEEL = "#C7CCD8", STEELD = "#7E8396", GRIP = "#2FBF71";
const BOX = "#D19A5C", BOXD = "#A16E36", BOXL = "#E8BE86";
const PAPER = "#F7F3E8", PEN = "#3A7BEF";
const PAPP = "#D9AE72", PAPPD = "#A87A40", PAPPL = "#F0D3A0";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.0], ["c03", 2.2], ["c04", 2.0], ["c05", 2.3], ["c06", 2.6], ["c07", 1.9], ["c08", 1.9], ["c09", 1.8],
  ["c10", 1.8], ["c11", 2.7], ["c12", 2.3], ["c13", 2.3], ["c14", 2.4], ["c15", 2.0], ["c16", 2.4], ["c17", 2.8], ["c18", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c18[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, kyoto: C.c02, eiffel: C.c03, hanafuda: C.c04, blumen: C.c05, rinde: C.c06, idee: C.c07, taxi: C.c08, reis: C.c09,
  flop: C.c10, chef: C.c11, greifarm: C.c12, technik: C.c13, million: C.c14, werkbank: C.c15, konsole: C.c16, frage: [C.c17[0], DUR],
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
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`)
  .replace(/(\d)\.(?!\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 0 0 ${g}em;">.</span>`);
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "", ff) => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col, ff)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or sign, badge) appears as one piece: scale + opacity together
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
// --- own simple flowers (no copy of real card designs) ---
const BLOSSOM = (cx, cy, s, id = "") => `<g${id ? ` id="${id}"` : ""}>${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${cx}" cy="${f1(cy - 17 * s)}" rx="${f1(12 * s)}" ry="${f1(18 * s)}" transform="rotate(${i * 72} ${cx} ${cy})" fill="${PINK}" stroke="${K}" stroke-width="${f1(3.5 * s)}"/>`).join("")}
  ${[0, 1, 2, 3, 4].map((i) => `<path d="M${cx} ${f1(cy - 6 * s)} V${f1(cy - 22 * s)}" transform="rotate(${i * 72 + 36} ${cx} ${cy})" stroke="${PINKD}" stroke-width="${f1(3 * s)}" stroke-linecap="round"/>`).join("")}
  <path d="${circ(cx, cy, 8 * s)}" fill="${YEL}" stroke="${K}" stroke-width="${f1(3 * s)}"/></g>`;
const leafPts = (cx, cy, s) => { const P = [[-105, 0.62], [-80, 0.36], [-52, 0.9], [-26, 0.4], [0, 1], [26, 0.4], [52, 0.9], [80, 0.36], [105, 0.62], [150, 0.28], [-150, 0.28]];
  return P.map(([a, r]) => { const rad = (a * Math.PI) / 180; return `${f1(cx + Math.sin(rad) * r * 40 * s)} ${f1(cy - Math.cos(rad) * r * 40 * s)}`; }); };
const MAPLE = (cx, cy, s, id = "") => { const pts = leafPts(cx, cy, s);
  return `<g${id ? ` id="${id}"` : ""}><path d="M${cx} ${f1(cy + 6 * s)} Q${f1(cx + 4 * s)} ${f1(cy + 30 * s)} ${f1(cx + 14 * s)} ${f1(cy + 48 * s)}" fill="none" stroke="${LEAFD}" stroke-width="${f1(5 * s)}" stroke-linecap="round"/>
  <path d="M${pts.join(" L")} Z" fill="${LEAF}" stroke="${K}" stroke-width="${f1(3.5 * s)}" stroke-linejoin="round"/>
  <path d="${[[-52, 0.75], [0, 0.85], [52, 0.75], [-105, 0.5], [105, 0.5]].map(([a, r]) => { const rad = (a * Math.PI) / 180; return `M${cx} ${f1(cy + 4 * s)} L${f1(cx + Math.sin(rad) * r * 40 * s)} ${f1(cy - Math.cos(rad) * r * 40 * s)}`; }).join(" ")}" stroke="${LEAFD}" stroke-width="${f1(2.5 * s)}" stroke-linecap="round"/></g>`; };
const DAISY = (cx, cy, s, id = "") => `<g${id ? ` id="${id}"` : ""}><path d="M${cx} ${f1(cy + 10 * s)} V${f1(cy + 52 * s)}" stroke="${GRND}" stroke-width="${f1(6 * s)}" stroke-linecap="round"/>
  <path d="M${cx} ${f1(cy + 38 * s)} Q${f1(cx + 22 * s)} ${f1(cy + 22 * s)} ${f1(cx + 26 * s)} ${f1(cy + 36 * s)} Q${f1(cx + 14 * s)} ${f1(cy + 44 * s)} ${cx} ${f1(cy + 38 * s)} Z" fill="${GRN}" stroke="${K}" stroke-width="${f1(2.5 * s)}"/>
  ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="${cx}" cy="${f1(cy - 15 * s)}" rx="${f1(7 * s)}" ry="${f1(13 * s)}" transform="rotate(${i * 45} ${cx} ${cy})" fill="${YEL}" stroke="${K}" stroke-width="${f1(3 * s)}"/>`).join("")}
  <path d="${circ(cx, cy, 9 * s)}" fill="${LEAF}" stroke="${K}" stroke-width="${f1(3 * s)}"/></g>`;
const TULIP = (cx, cy, s, id = "") => `<g${id ? ` id="${id}"` : ""}><path d="M${cx} ${f1(cy + 8 * s)} V${f1(cy + 52 * s)}" stroke="${GRND}" stroke-width="${f1(6 * s)}" stroke-linecap="round"/>
  <path d="M${cx} ${f1(cy + 46 * s)} Q${f1(cx - 26 * s)} ${f1(cy + 30 * s)} ${f1(cx - 22 * s)} ${f1(cy + 14 * s)} Q${f1(cx - 4 * s)} ${f1(cy + 26 * s)} ${cx} ${f1(cy + 46 * s)} Z" fill="${GRN}" stroke="${K}" stroke-width="${f1(2.5 * s)}"/>
  <path d="M${f1(cx - 20 * s)} ${f1(cy - 22 * s)} L${f1(cx - 10 * s)} ${f1(cy - 8 * s)} L${cx} ${f1(cy - 26 * s)} L${f1(cx + 10 * s)} ${f1(cy - 8 * s)} L${f1(cx + 20 * s)} ${f1(cy - 22 * s)} Q${f1(cx + 24 * s)} ${f1(cy + 12 * s)} ${cx} ${f1(cy + 12 * s)} Q${f1(cx - 24 * s)} ${f1(cy + 12 * s)} ${f1(cx - 20 * s)} ${f1(cy - 22 * s)} Z" fill="${RED}" stroke="${K}" stroke-width="${f1(3 * s)}" stroke-linejoin="round"/></g>`;
const MOTIF = { bl: BLOSSOM, lf: MAPLE, da: DAISY, tu: TULIP };
// a flower card (viewBox 120 x 180): cream face, a thin red inner frame, one own flower; id of the flower group = <p>-m
const CARD = (p, m, extra = "") => SV(120, 180, `<path d="${rr(4, 4, 112, 172, 14)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(14, 14, 92, 152, 8)}" fill="none" stroke="${RED}" stroke-width="4"/>
  ${m ? MOTIF[m](60, m === "bl" ? 86 : m === "lf" ? 80 : 74, 1.25, p ? p + "-m" : "") : ""}${extra}`);
// the plain card back (viewBox 120 x 180): dark red with a golden frame and a diamond
const CARDBACK = () => SV(120, 180, `<path d="${rr(4, 4, 112, 172, 14)}" fill="${CBACK}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(16, 16, 88, 148, 8)}" fill="none" stroke="${CBACKL}" stroke-width="4"/>
  <path d="M60 58 L84 90 L60 122 L36 90 Z" fill="none" stroke="${CBACKL}" stroke-width="5" stroke-linejoin="round"/>`);
// the generic handheld (viewBox 300 x 460): turquoise rounded box (light-blue screen) (all corners equal), greenish screen, three round buttons in a row,
// a speaker of round holes; no lettering, no cross pad
const CONSOLE = (p, screen) => SV(300, 460, `<defs><clipPath id="${p}-sc"><path d="${rr(62, 64, 176, 142, 10)}"/></clipPath></defs>
  <path d="${rr(10, 10, 280, 440, 42)}" fill="${CONS}" stroke="${K}" stroke-width="8"/>
  <path d="M34 40 V420" stroke="${CONSL}" stroke-width="10" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(40, 42, 220, 186, 20)}" fill="${CONSD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(62, 64, 176, 142, 10)}" fill="${SCRG}"/>
  <g clip-path="url(#${p}-sc)"><g id="${p}-scr">${screen}</g><path d="M76 84 Q96 72 130 72" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/></g>
  <path d="${rr(62, 64, 176, 142, 10)}" fill="none" stroke="${K}" stroke-width="5"/>
  ${[[90, "#fff"], [150, YEL], [210, LEAF]].map(([x, c], i) => `<g id="${p}-b${i}"><path d="${circ(x, 296, 27)}" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M${x - 12} ${287} Q${x - 6} ${279} ${x + 4} ${279}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`).join("")}
  ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => `<path d="${circ(102 + c * 24, 372 + r * 22, 6)}" fill="${CONSD}"/>`).join("")).join("")}`);
// screen content: a dark green "?" (for the hook) / a pixel blossom (for the punchline)
const SCRQ = `<path d="M124 112 C124 82 176 80 176 110 C176 130 150 132 150 152" fill="none" stroke="${SCRGD}" stroke-width="16" stroke-linecap="round"/><path d="${circ(150, 178, 10)}" fill="${SCRGD}"/>`;
const PIXB = (() => { const g = [".........", ".##...##.", "#oo#.####", "#o#######", "#########", ".#######.", "..#####..", "...###...", "....#...."]; let s = "";
  g.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") s += `<rect x="${86 + i * 14}" y="${74 + j * 14}" width="14.6" height="14.6" fill="${ch === "o" ? HEARTL : HEART}"/>`; })); return s; })();
// a yellow round "?" (viewBox 100 x 140)
const QM = () => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${YEL}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
// a yellow "!" (viewBox 80 x 160)
const EXCL = () => SV(80, 160, `<path d="M28 12 H52 L46 108 H34 Z" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(40, 138, 15)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
// steam: three soft wavy lines (each a group for its own loop)
const STEAM = (p, w = 120, h = 90) => SV(w, h, [0, 1, 2].map((i) => { const x = f1(w * (0.25 + i * 0.25));
  return `<g id="${p}-m${i}"><path d="M${x} ${h - 6} q-14 -${f1(h * 0.2)} 0 -${f1(h * 0.4)} t0 -${f1(h * 0.4)}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/></g>`; }).join(""));
const steamLoop = (p, t0, d, ex = "") => [0, 1, 2].map((i) => loopKF(`#${p}-m${i}`, "{ y: [0, -10, 0], opacity: [0.9, 0.35, 0.9] }", f2(t0 + i * 0.12), f2(d - i * 0.12), 0.8 + i * 0.1, ex)).join("\n");

// ================= HOOK picture (frame 0 = thumbnail motif): card fan in front of a red circle, the turquoise handheld with "?" =================
const FAN = [["bl", -32], ["lf", -16], ["da", 0], ["tu", 16], ["bl", 32]];
const hookCss = (p) => `
   #${p}-rc{${abs(150, 880, 460, 460)}transform-origin:50% 50%;}
   ${FAN.map((_, i) => `#${p}-c${i}{${abs(300, 1050, 170, 255)}transform-origin:50% 100%;}`).join("\n   ")}
   #${p}-gb{${abs(694, 930, 256, 393)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-rc">${SV(460, 460, `<path d="${circ(230, 230, 222)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><path d="${circ(230, 230, 196)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="M90 160 Q120 100 180 74" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".35"/>`)}</div>
${FAN.map(([m], i) => `      <div id="${p}-c${i}" class="${p}-stk">${CARD(`${p}-k${i}`, m)}</div>`).join("\n")}
      <div id="${p}-gb" class="${p}-stk">${CONSOLE(p + "-cs", SCRQ)}</div>`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${FAN.map(([, r], i) => `      gsap.set("#${p}-c${i}", { rotation: ${r} });
${loopKF(`#${p}-c${i}`, `{ rotation: [${r}, ${r + (i < 2 ? -2 : i > 2 ? 2 : 0)}, ${r}] }`, t0, d, 1.3, ex)}`).join("\n")}
${loopKF(`#${p}-rc`, "{ scale: [1, 1.03, 1] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-gb`, "{ y: [0, -10, 0], rotation: [0, 2, 0] }", t0, d, 1.1, ex)}
      gsap.set("#${p}-cs-scr", { svgOrigin: "150 140" });
${loopKF(`#${p}-cs-scr`, "{ scale: [1, 1.12, 1] }", t0, d, 0.65, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Faecher aus Blumen-Spielkarten vor rotem Kreis, tuerkise Handkonsole mit Fragezeichen", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= KYOTO: a wooden town house with tiled roofs, lattice, a red curtain, a lantern; a sign post with the plate "KYOTO" (c02) =================
{
  const p = "kyoto";
  const [s, d] = S(p);
  const HOUSE = SV(560, 500, `<path d="M40 498 H520" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
    <path d="${rr(60, 150, 440, 120, 4)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(110, 174, 340, 64, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/>
    <path d="${Array.from({ length: 18 }, (_, i) => `M${124 + i * 18} 178 V234`).join(" ")}" stroke="${WOODL}" stroke-width="6"/>
    <path d="M10 140 Q280 70 550 140 L520 172 Q280 120 40 172 Z" fill="${ROOF}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${Array.from({ length: 11 }, (_, i) => { const x = 60 + i * 44; return `M${x} ${f1(150 - 50 * Math.sin(Math.PI * (x - 10) / 540) + 6)} V${f1(158 - 32 * Math.sin(Math.PI * (x - 10) / 540) + 6)}`; }).join(" ")}" stroke="${ROOFL}" stroke-width="6" stroke-linecap="round"/>
    <path d="${rr(50, 300, 460, 196, 4)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="M20 296 Q280 248 540 296 L512 324 Q280 286 48 324 Z" fill="${ROOF}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${rr(80, 342, 230, 140, 4)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/>
    <path d="${Array.from({ length: 12 }, (_, i) => `M${94 + i * 18} 346 V478`).join(" ")}" stroke="${WOODL}" stroke-width="7"/>
    <path d="${rr(340, 334, 140, 160, 4)}" fill="#2B2D36" stroke="${K}" stroke-width="6"/>
    <g id="${p}-nr"><path d="M334 334 H486 V410 H334 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M384 342 V410 M436 342 V410" stroke="${K}" stroke-width="6"/></g>`);
  const LANTERN = SV(90, 150, `<path d="M45 0 V20" stroke="${K}" stroke-width="5"/><path d="${rr(26, 18, 38, 14, 4)}" fill="${K}"/>
    <path d="${ell(45, 76, 38, 48)}" fill="${RED}" stroke="${K}" stroke-width="6"/>
    <path d="M10 62 Q45 54 80 62 M8 78 Q45 72 82 78 M10 94 Q45 90 80 94" fill="none" stroke="#B0222A" stroke-width="4"/>
    <path d="M30 56 Q26 76 32 100" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>
    <path d="${rr(26, 120, 38, 14, 4)}" fill="${K}"/><path d="M45 134 V148" stroke="${YEL}" stroke-width="6" stroke-linecap="round"/>`);
  const POST = SV(40, 470, `<path d="${rr(6, 4, 28, 462, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Kyoto: Holzhaus mit Ziegeldach, Laterne, Schild KYOTO", s, d,
    `#kyoto-hs{${abs(110, 760, 560, 500)}transform-origin:50% 100%;}
     #kyoto-ln{${abs(560, 1052, 90, 150)}transform-origin:50% 0%;}
     #kyoto-po{${abs(780, 900, 40, 470)}transform-origin:50% 100%;}
     #kyoto-sg{${abs(640, 760, 330, 136)}transform-origin:50% 100%;}`,
    `      <div id="kyoto-hs" class="kyoto-stk">${HOUSE}</div>
      <div id="kyoto-po" class="kyoto-stk">${POST}</div>
      <div id="kyoto-ln" class="kyoto-stk">${LANTERN}</div>
${plate("kyoto-sg", 640, 760, 330, 136, "KYOTO", 90)}`,
    `${pop("#kyoto-hs", 0, 0.88, 0.3)}
${pop("#kyoto-po", 0, 0.8, 0.25)}
${popWhole("#kyoto-sg", 0.15, -6, 0)}
${loopKF("#kyoto-ln", "{ rotation: [0, 6, 0, -6, 0] }", 0.1, f2(d - 0.2), 1.2)}
${loopKF("#kyoto-sg", "{ rotation: [0, 2, 0, -2, 0] }", 0.45, f2(d - 0.55), 1.4)}
${plateOut("#kyoto-sg", d)}
      gsap.set("#kyoto-nr", { svgOrigin: "410 334" });
${loopKF("#kyoto-nr", "{ skewX: [0, 4, 0, -4, 0] }", 0.2, f2(d - 0.3), 1.0)}`));
}

// ================= EIFFEL: a small Eiffel tower silhouette next to a stack of cards, the plate "1889" (c03) =================
const TOWERSVG = (p) => { const outline = "M24 596 Q76 430 116 300 L134 140 L144 44 L150 4 L156 44 L166 140 L184 300 Q224 430 276 596 L224 596 Q150 470 76 596 Z";
  return SV(300, 600, `<defs><clipPath id="${p}-tc"><path d="${outline}"/></clipPath></defs>
  <path d="${outline}" fill="${TOWER}"/>
  <g clip-path="url(#${p}-tc)" stroke="${TOWERD}" stroke-width="4" opacity=".85">${Array.from({ length: 30 }, (_, i) => `<path d="M${-300 + i * 30} 600 L${i * 30} 0 M${i * 30 - 300} 0 L${i * 30} 600"/>`).join("")}</g>
  <path d="${outline}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(46, 392, 208, 26, 6)}" fill="${TOWERD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(106, 236, 88, 20, 5)}" fill="${TOWERD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(128, 112, 44, 14, 4)}" fill="${TOWERD}" stroke="${K}" stroke-width="5"/>
  <path d="M90 596 Q150 500 210 596" fill="none" stroke="${K}" stroke-width="6"/>`); };
const STACK = (p) => SV(240, 210, `${[0, 1, 2, 3, 4].map((i) => nest(10 + i * 4, 70 - i * 10, 160, 120, 180, 120, SV(180, 120, `<path d="${rr(4, 4, 172, 112, 12)}" fill="${CBACK}" stroke="${K}" stroke-width="6"/><path d="${rr(16, 14, 148, 92, 6)}" fill="none" stroke="${CBACKL}" stroke-width="4"/>`))).join("")}
  ${nest(40, 0, 130, 195, 120, 180, CARD(p + "-top", "bl"))}`);
{
  const p = "eiffel";
  const [s, d] = S(p);
  scenes.push(scene(p, "Eiffelturm-Silhouette neben Kartenstapel, Schild 1889", s, d,
    `#eiffel-tw{${abs(150, 700, 300, 600)}transform-origin:50% 100%;}
     #eiffel-st{${abs(560, 1060, 240, 210)}transform-origin:50% 100%;}
     #eiffel-pl{${abs(540, 790, 300, 140)}transform-origin:50% 50%;}`,
    `      <div id="eiffel-tw" class="eiffel-stk">${TOWERSVG("eiffel-tv")}</div>
      <div id="eiffel-st" class="eiffel-stk">${STACK("eiffel-sk")}</div>
${plate("eiffel-pl", 540, 790, 300, 140, "1889", 100, `background:${RED};`, "#fff")}
${SPARKS(p, [[300, 680], [900, 1080]], 50)}`,
    `${pop("#eiffel-tw", 0, 0.85, 0.3)}
${pop("#eiffel-st", 0.05, 0.75, 0.25, 0, 30)}
${popWhole("#eiffel-pl", 0.3, -6, 0)}
${loopKF("#eiffel-pl", "{ y: [0, -6, 0] }", 0.6, f2(d - 0.7), 0.9)}
${plateOut("#eiffel-pl", d)}
${loopKF("#eiffel-st", "{ rotation: [0, -2, 0, 2, 0] }", 0.35, f2(d - 0.45), 1.3)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= HANAFUDA: six flower cards fan out from one stack (c04) =================
{
  const p = "hanafuda";
  const [s, d] = S(p);
  const MS = ["lf", "da", "bl", "tu", "lf", "bl"], ROT = [-40, -24, -8, 8, 24, 40];
  scenes.push(scene(p, "Sechs Blumen-Karten faechern auf", s, d,
    MS.map((_, i) => `#hanafuda-c${i}{${abs(440, 1060, 200, 300)}transform-origin:50% 100%;}`).join("\n     "),
    MS.map((m, i) => `      <div id="hanafuda-c${i}" class="hanafuda-stk">${CARD(`hanafuda-k${i}`, m)}</div>`).join("\n") + "\n" + SPARKS(p, [[200, 900], [880, 900]], 52),
    `${MS.map((_, i) => `      tl.fromTo("#hanafuda-c${i}", { rotation: ${f1(ROT[i] * 0.15)}, scale: 0.9 }, { rotation: ${ROT[i]}, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: true }, ${f2(0.1 + i * 0.06)});`).join("\n")}
${loopKF("#hanafuda-c0", "{ rotation: [-40, -43, -40] }", 0.8, f2(d - 0.9), 0.9)}
${loopKF("#hanafuda-c5", "{ rotation: [40, 43, 40] }", 0.8, f2(d - 0.9), 0.9)}
${twinkle(p, 2, 0.6, f2(d - 0.7))}`));
}

// ================= BLUMEN: two big cards - the blossom and the maple leaf grow on them, petals float (c05) =================
{
  const p = "blumen";
  const [s, d] = S(p);
  const PET = [[300, 1260], [470, 1330], [640, 1250], [820, 1320]];
  scenes.push(scene(p, "Zwei grosse Karten: Bluete und Ahornblatt wachsen darauf", s, d,
    `#blumen-ca{${abs(150, 640, 300, 450)}transform-origin:50% 100%;}
     #blumen-cb{${abs(600, 660, 300, 450)}transform-origin:50% 100%;}
     .blumen-pt{position:absolute;width:44px;height:44px;}`,
    `      <div id="blumen-ca" class="blumen-stk">${CARD("blumen-ka", "bl")}</div>
      <div id="blumen-cb" class="blumen-stk">${CARD("blumen-kb", "lf")}</div>
${PET.map(([x, y], i) => `      <div id="blumen-p${i}" class="blumen-pt" style="left:${x - 22}px;top:${y - 22}px;">${SV(44, 44, `<path d="${ell(22, 22, 12, 18)}" fill="${i % 2 ? LEAF : PINK}" stroke="${K}" stroke-width="4"/>`)}</div>`).join("\n")}`,
    `      gsap.set("#blumen-ca", { rotation: -6 }); gsap.set("#blumen-cb", { rotation: 6 });
      gsap.set("#blumen-ka-m", { svgOrigin: "60 86" }); gsap.set("#blumen-kb-m", { svgOrigin: "60 80" });
${pop("#blumen-ca", 0, 0.85, 0.25)}
${pop("#blumen-cb", 0.05, 0.85, 0.25)}
      tl.fromTo("#blumen-ka-m", { scale: 0.2, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.4, ease: "power3.out", immediateRender: true }, 0.25);
      tl.fromTo("#blumen-kb-m", { scale: 0.2, rotation: 40 }, { scale: 1, rotation: 0, duration: 0.4, ease: "power3.out", immediateRender: true }, 0.45);
${loopKF("#blumen-ka-m", "{ rotation: [0, 8, 0, -8, 0] }", 0.7, f2(d - 0.8), 1.2)}
${loopKF("#blumen-kb-m", "{ rotation: [0, -6, 0, 6, 0] }", 0.9, f2(d - 1.0), 1.2)}
${PET.map((_, i) => loopKF(`#blumen-p${i}`, `{ y: [0, -24, 0], x: [0, ${i % 2 ? 10 : -10}, 0], rotation: [0, ${i % 2 ? 40 : -40}, 0] }`, f2(0.05 + i * 0.1), f2(d - 0.15 - i * 0.1), 0.9 + i * 0.07)).join("\n")}`));
}

// ================= RINDE: a mulberry tree with a peeled bark strip, an arrow, a wooden stamp prints a blossom onto a blank card (c06) =================
{
  const p = "rinde";
  const [s, d] = S(p);
  const TREE = SV(300, 560, `<path d="M96 556 Q110 360 112 200 Q100 150 70 120 M112 200 Q140 150 196 110 M168 556 Q160 380 164 230 Q190 170 240 150" fill="none" stroke="${K}" stroke-width="0"/>
    <path d="M70 556 Q92 380 100 220 Q76 170 40 140 L52 124 Q92 150 116 196 Q130 150 176 104 L192 118 Q156 160 150 220 Q168 196 212 178 L220 194 Q172 220 160 262 Q166 400 190 556 Z" fill="${BARK}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M96 540 Q104 440 108 300 M124 546 Q126 420 128 280 M150 540 Q146 430 148 300 M172 540 Q164 470 162 400" fill="none" stroke="${BARKD}" stroke-width="5" stroke-linecap="round"/>
    <path d="M118 300 Q130 296 146 304 L150 420 Q134 428 116 420 Z" fill="${INNER}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${[[40, 128, -30], [70, 96, -10], [184, 96, 20], [222, 172, 40], [150, 70, 0]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y + 30} C${x - 34} ${y + 6} ${x - 26} ${y - 30} ${x} ${y - 20} C${x + 26} ${y - 30} ${x + 34} ${y + 6} ${x} ${y + 30} Z" fill="${GRN}" stroke="${K}" stroke-width="5"/><path d="M${x} ${y + 26} V${y - 14}" stroke="${GRND}" stroke-width="4"/></g>`).join("")}`);
  // the peeled strip: a long ragged band with fibres, hanging from the bare spot
  const STRIP = SV(170, 260, `<path d="M20 10 C34 80 54 150 70 205 C80 240 120 246 126 214 C130 190 104 184 96 204" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round"/>
    <path d="M20 10 C34 80 54 150 70 205" fill="none" stroke="${BARK}" stroke-width="27" stroke-linecap="round"/>
    <path d="M70 205 C80 240 120 246 126 214 C130 190 104 184 96 204" fill="none" stroke="${INNER}" stroke-width="27" stroke-linecap="round"/>
    <path d="M14 14 C28 80 46 146 62 198 M27 12 C40 80 60 146 76 196" fill="none" stroke="${BARKD}" stroke-width="4" stroke-dasharray="16 10" stroke-linecap="round"/>
    <path d="M86 230 Q104 240 118 222" fill="none" stroke="${BARKL}" stroke-width="4" stroke-linecap="round"/>`);
  const ARROW = SV(120, 80, `<path d="M6 30 H66 V8 L114 40 L66 72 V50 H6 Z" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  const STAMP = SV(200, 230, `<path d="${circ(100, 38, 30)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(84, 62, 32, 64, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/>
    <path d="${rr(16, 118, 168, 86, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="M34 140 H166 M34 160 H150" stroke="${WOODL}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <path d="${rr(26, 200, 148, 22, 6)}" fill="${PINKD}" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Maulbeerbaum mit abgezogenem Rindenstreifen, Holzstempel druckt Bluete auf Karte", s, d,
    `#rinde-tr{${abs(100, 720, 300, 560)}transform-origin:50% 100%;}
     #rinde-sp{${abs(214, 1020, 170, 260)}transform-origin:10% 4%;}
     #rinde-ar{${abs(410, 1100, 120, 80)}transform-origin:0% 50%;}
     #rinde-cd{${abs(600, 1056, 170, 255)}transform-origin:50% 100%;}
     #rinde-sm{${abs(585, 760, 200, 230)}transform-origin:50% 100%;}`,
    `      <div id="rinde-tr" class="rinde-stk">${TREE}</div>
      <div id="rinde-sp" class="rinde-stk">${STRIP}</div>
      <div id="rinde-ar" class="rinde-stk">${ARROW}</div>
      <div id="rinde-cd" class="rinde-stk">${CARD("rinde-kc", "bl")}</div>
      <div id="rinde-sm" class="rinde-stk">${STAMP}</div>`,
    `      gsap.set("#rinde-kc-m", { opacity: 0, svgOrigin: "60 86" });
${pop("#rinde-tr", 0, 0.88, 0.3)}
${pop("#rinde-cd", 0, 0.8, 0.25)}
${pop("#rinde-sm", 0, 0.8, 0.25)}
      tl.fromTo("#rinde-sp", { rotation: -14 }, { rotation: 0, duration: 0.4, ease: "power3.out", immediateRender: true }, 0.1);
${loopKF("#rinde-sp", "{ rotation: [0, 4, 0] }", 0.5, f2(d - 0.6), 1.0)}
      tl.fromTo("#rinde-ar", { scaleX: 0.2, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.25);
${loopKF("#rinde-ar", "{ x: [0, 10, 0] }", 0.5, f2(d - 0.6), 0.6)}
      // the stamp knocks twice; at the first knock the blossom is printed
      tl.to("#rinde-sm", { keyframes: { y: [0, -40, 86, 80, 0] }, duration: 0.5, ease: "none" }, 0.45);
      tl.set("#rinde-kc-m", { opacity: 1 }, 0.66);
      tl.fromTo("#rinde-kc-m", { scale: 0.85 }, { scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, 0.66);
      tl.to("#rinde-sm", { keyframes: { y: [0, -40, 86, 80, 0] }, duration: 0.5, ease: "none" }, 1.3);
      tl.to("#rinde-cd", { keyframes: { scaleY: [1, 0.97, 1] }, duration: 0.16, ease: "none" }, 0.62);
      tl.to("#rinde-cd", { keyframes: { scaleY: [1, 0.97, 1] }, duration: 0.16, ease: "none" }, 1.47);`));
}

// ================= IDEE: a light bulb switches on (soft yellow ramp, no flash), rays, a "?" turns into sparkles (c07) =================
{
  const p = "idee";
  const [s, d] = S(p);
  const BULB = SV(300, 420, `<path id="${p}-gl" d="${circ(150, 150, 150)}" fill="${YEL}" opacity=".0"/>
    <path id="${p}-gs" d="M70 214 Q40 180 40 140 Q40 40 150 36 Q260 40 260 140 Q260 180 230 214 Q206 240 204 276 H96 Q94 240 70 214 Z" fill="#FFF6C9" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M118 270 V200 Q118 170 136 180 Q150 190 150 170 Q150 190 164 180 Q182 170 182 200 V270" fill="none" stroke="${LEAF}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M84 120 Q90 80 128 64" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>
    <path d="${rr(92, 272, 116, 98, 16)}" fill="${GREY}" stroke="${K}" stroke-width="7"/>
    <path d="M96 298 H204 M96 322 H204 M96 346 H204" stroke="${GREYD}" stroke-width="6"/>
    <path d="M124 370 H176 L166 398 H134 Z" fill="#5E6375" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
  const RAYS = SV(500, 500, `<g stroke="${K}" stroke-width="22" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = (i * 45 - 90) * Math.PI / 180; return `<path d="M${f1(250 + Math.cos(a) * 190)} ${f1(250 + Math.sin(a) * 190)} L${f1(250 + Math.cos(a) * 236)} ${f1(250 + Math.sin(a) * 236)}"/>`; }).join("")}</g>
    <g stroke="${YEL}" stroke-width="11" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = (i * 45 - 90) * Math.PI / 180; return `<path d="M${f1(250 + Math.cos(a) * 190)} ${f1(250 + Math.sin(a) * 190)} L${f1(250 + Math.cos(a) * 236)} ${f1(250 + Math.sin(a) * 236)}"/>`; }).join("")}</g>`);
  scenes.push(scene(p, "Gluehbirne geht sanft an, Strahlen", s, d,
    `#idee-ry{${abs(290, 640, 500, 500)}transform-origin:50% 50%;}
     #idee-bb{${abs(390, 740, 300, 420)}transform-origin:50% 100%;}`,
    `      <div id="idee-ry">${RAYS}</div>
      <div id="idee-bb" class="idee-stk">${BULB}</div>
${SPARKS(p, [[220, 1240], [860, 1240]], 56)}`,
    `${pop("#idee-bb", 0, 0.8, 0.3, 0, 30)}
      tl.fromTo("#idee-gs", { fill: "#FFF6C9" }, { fill: "#FFE45C", duration: 0.3, ease: "power1.inOut", immediateRender: true }, 0.35);
      tl.fromTo("#idee-gl", { opacity: 0 }, { opacity: 0.3, duration: 0.3, ease: "power1.inOut", immediateRender: true }, 0.35);
      tl.fromTo("#idee-ry", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.4);
${loopKF("#idee-ry", "{ rotation: [0, 6, 0] }", 0.7, f2(d - 0.8), 0.8)}
${loopKF("#idee-bb", "{ rotation: [0, 3, 0, -3, 0] }", 0.4, f2(d - 0.5), 1.2)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= TAXI: a yellow taxi (checker band, roof plate "TAXI", no lights bar) rolls in, wheels turn, speed lines (c08) =================
{
  const p = "taxi";
  const [s, d] = S(p);
  const WHEEL = (id, cx) => `<path d="${circ(cx, 270, 58)}" fill="#2B2D36" stroke="${K}" stroke-width="7"/><g id="${id}"><path d="${circ(cx, 270, 30)}" fill="${GREYL}" stroke="${K}" stroke-width="5"/><path d="M${cx - 26} 270 H${cx + 26} M${cx} 244 V296" stroke="${GREYD}" stroke-width="6"/></g>`;
  const CAR = SV(720, 330, `<path d="M300 28 V62 M420 28 V62" stroke="${K}" stroke-width="10"/>
    <path d="M150 154 L232 66 H492 L580 154 Z" fill="${TAXI}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M196 148 L250 88 H352 V148 Z" fill="${GLASSB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M378 148 V88 H476 L532 148 Z" fill="${GLASSB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M226 132 L262 96" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <path d="${rr(14, 148, 692, 122, 44)}" fill="${TAXI}" stroke="${K}" stroke-width="8"/>
    <path d="M24 196 H696" stroke="${K}" stroke-width="0"/>
    ${Array.from({ length: 34 }, (_, i) => `<rect x="${30 + i * 19.4}" y="${i % 2 ? 190 : 206}" width="19.4" height="16" fill="${K}"/>`).join("")}
    <path d="M30 190 H692 M30 222 H692" stroke="${K}" stroke-width="3"/>
    <path d="M365 156 V262" stroke="${TAXID}" stroke-width="6"/>
    <path d="${rr(300, 168, 36, 10, 5)} ${rr(420, 168, 36, 10, 5)}" fill="${TAXID}"/>
    <path d="${ell(690, 172, 14, 18)}" fill="#FFF6C9" stroke="${K}" stroke-width="5"/>
    <path d="${rr(14, 160, 20, 30, 6)}" fill="${RED}" stroke="${K}" stroke-width="5"/>
    ${WHEEL(p + "-w0", 170)}${WHEEL(p + "-w1", 552)}`);
  const LINES = SV(90, 200, `<g stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"><path d="M10 40 H80"/><path d="M24 100 H84"/><path d="M10 160 H80"/></g>`);
  scenes.push(scene(p, "Gelbes Taxi mit Schachbrett-Band und Dachschild TAXI faehrt ein", s, d,
    `#taxi-gr{${abs(150, 872, 720, 460)}transform-origin:50% 100%;}
     #taxi-cr{position:absolute;left:0;top:130px;width:720px;height:330px;}
     #taxi-ln{${abs(100, 1080, 90, 200)}}`,
    `      <div id="taxi-ln">${LINES}</div>
      <div id="taxi-gr"><div id="taxi-cr" class="taxi-stk">${CAR}</div>
${plate("taxi-sg", 230, 12, 260, 128, "TAXI", 84, `background:${YEL};`)}
      </div>`,
    `      gsap.set(["#taxi-w0"], { svgOrigin: "170 270" }); gsap.set(["#taxi-w1"], { svgOrigin: "552 270" });
      tl.fromTo("#taxi-gr", { x: -60 }, { x: 0, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo(["#taxi-w0", "#taxi-w1"], { rotation: 0 }, { rotation: 900, duration: ${f2(d)}, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#taxi-ln", { opacity: 1, x: 0 }, { opacity: 0, x: -10, duration: 0.5, ease: "power1.in", immediateRender: true }, 0.2);
      tl.to("#taxi-gr", { keyframes: { rotation: [0, -2, 1, 0] }, duration: 0.35, ease: "none" }, 0.5);
${loopKF("#taxi-cr", "{ y: [0, -5, 0] }", 0.85, f2(d - 0.95), 0.35)}`));
}

// ================= REIS: a blue bowl heaped with rice (visible grains), chopsticks across, steam (c09) =================
const BOWLSVG = (p) => { const R = mulberry32(9); let grains = "";
  for (let k = 0; k < 140; k++) { const x = 80 + R() * 280, y = 40 + R() * 108;
    if (((x - 220) / 150) ** 2 + ((y - 152) / 92) ** 2 > 0.8) continue; grains += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="9" ry="5" transform="rotate(${f1(R() * 180)} ${f1(x)} ${f1(y)})" fill="#fff" stroke="${RICEL}" stroke-width="2.5"/>`; }
  return SV(480, 330, `<path d="M58 152 C60 40 380 40 382 152 Z" fill="${RICE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${grains}
  <path d="M90 140 L452 34" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M90 140 L452 34" stroke="${STICK}" stroke-width="8" stroke-linecap="round"/>
  <path d="M110 156 L466 70" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M110 156 L466 70" stroke="${STICK}" stroke-width="8" stroke-linecap="round"/>
  <path d="M30 150 H410 Q404 296 220 304 Q36 296 30 150 Z" fill="${BOWL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M44 196 Q80 176 116 196 T188 196 T260 196 T332 196 T398 192" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>
  <path d="M70 240 Q120 280 200 282" fill="none" stroke="${BOWLD}" stroke-width="8" stroke-linecap="round"/>
  <path d="${rr(160, 296, 120, 26, 8)}" fill="${BOWLD}" stroke="${K}" stroke-width="6"/>`); };
{
  const p = "reis";
  const [s, d] = S(p);
  scenes.push(scene(p, "Blaue Reisschale mit Reiskoernern, Staebchen, Dampf", s, d,
    `#reis-bw{${abs(290, 960, 480, 330)}transform-origin:50% 100%;}
     #reis-sm{${abs(390, 780, 220, 170)}}`,
    `      <div id="reis-sm">${STEAM("reis-st", 220, 170)}</div>
      <div id="reis-bw" class="reis-stk">${BOWLSVG("reis-bo")}</div>
${SPARKS(p, [[200, 1000], [880, 960]], 50)}`,
    `${pop("#reis-bw", 0, 0.8, 0.3, 0, 30)}
      tl.fromTo("#reis-sm", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: true }, 0.1);
${steamLoop("reis-st", 0.2, f2(d - 0.3))}
      tl.to("#reis-bw", { keyframes: { scaleY: [1, 0.94, 1.02, 1], scaleX: [1, 1.04, 0.99, 1] }, duration: 0.3, ease: "none" }, 0.5);
${loopKF("#reis-bw", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.85, f2(d - 0.95), 0.9)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= FLOP: the bowl tips over to the side, the steam is gone, a thumbs-down hand pops up (c10) =================
{
  const p = "flop";
  const [s, d] = S(p);
  const THUMB = SV(240, 320, `<path d="${rr(40, 0, 160, 46, 10)}" fill="${SLEEVE}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(28, 40, 184, 150, 46)}" fill="${GLOVE}" stroke="${K}" stroke-width="7"/>
    <path d="M150 74 H206 M150 110 H208 M150 146 H204" stroke="${GLOVED}" stroke-width="7" stroke-linecap="round"/>
    <path d="M78 170 Q70 250 84 296 Q100 316 120 300 Q132 256 128 180 Z" fill="${GLOVE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M92 282 Q104 292 116 284" fill="none" stroke="${GLOVED}" stroke-width="5" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Reisschale kippt um, Daumen runter", s, d,
    `#flop-bw{${abs(200, 980, 480, 330)}transform-origin:46% 92%;}
     #flop-th{${abs(720, 860, 240, 320)}transform-origin:50% 0%;}`,
    `      <div id="flop-bw" class="flop-stk">${BOWLSVG("flop-bo")}</div>
      <div id="flop-th" class="flop-stk">${THUMB}</div>`,
    `${pop("#flop-bw", 0, 0.9, 0.2)}
      tl.to("#flop-bw", { rotation: -24, duration: 0.35, ease: "power2.in" }, 0.2);
      tl.to("#flop-bw", { keyframes: { rotation: [-24, -18, -22, -20] }, duration: 0.4, ease: "none" }, 0.55);
      tl.fromTo("#flop-th", { scale: 0.3, opacity: 0, rotation: 20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.45);
      tl.to("#flop-th", { keyframes: { y: [0, 26, 0, 18, 0] }, duration: 0.6, ease: "none" }, 0.75);
${loopKF("#flop-th", "{ rotation: [0, -4, 0, 4, 0] }", 1.4, f2(d - 1.5), 0.6)}`));
}

// lattice: N cells; cell width w, constant bar length L: height h = sqrt(L^2 - w^2) (taller when contracted)
const LAT = (N, L, w) => ({ w, h: f1(Math.sqrt(L * L - w * w)) });
const latticeTweens = (pre, N, x0, cy, a, b, t0, dur, ease = "power2.inOut", dir = 1) => {
  // a, b: {w, h} start and end; dir = +1 grows to the right of x0, -1 to the left
  let js = "";
  for (let i = 0; i < N; i++) {
    const xa0 = x0 + dir * i * a.w, xa1 = x0 + dir * (i + 1) * a.w, xb0 = x0 + dir * i * b.w, xb1 = x0 + dir * (i + 1) * b.w;
    js += `      tl.fromTo("#${pre}-u${i}", { attr: { x1: ${f1(xa0)}, y1: ${f1(cy - a.h / 2)}, x2: ${f1(xa1)}, y2: ${f1(cy + a.h / 2)} } }, { attr: { x1: ${f1(xb0)}, y1: ${f1(cy - b.h / 2)}, x2: ${f1(xb1)}, y2: ${f1(cy + b.h / 2)} }, duration: ${dur}, ease: "${ease}", immediateRender: ${t0 === 0} }, ${t0});\n`;
    js += `      tl.fromTo("#${pre}-v${i}", { attr: { x1: ${f1(xa0)}, y1: ${f1(cy + a.h / 2)}, x2: ${f1(xa1)}, y2: ${f1(cy - a.h / 2)} } }, { attr: { x1: ${f1(xb0)}, y1: ${f1(cy + b.h / 2)}, x2: ${f1(xb1)}, y2: ${f1(cy - b.h / 2)} }, duration: ${dur}, ease: "${ease}", immediateRender: ${t0 === 0} }, ${t0});\n`;
  }
  return js;
};
// ================= CHEF: a factory hall as backdrop, a big toy scissor grabber in the middle extends and snaps, a "!" right above it,
// a small suit silhouette without a face at the side (c11) =================
{
  const p = "chef";
  const [s, d] = S(p);
  const W = 820, H = 640;
  const HALL = SV(W, H, `<defs><clipPath id="${p}-hc"><path d="${rr(4, 4, W - 8, H - 8, 26)}"/></clipPath></defs>
    <g clip-path="url(#${p}-hc)">
    <path d="M0 0 H${W} V${H} H0 Z" fill="${WALL}"/>
    <path d="M0 120 ${Array.from({ length: 5 }, (_, i) => `L${i * 164 + 110} 30 L${i * 164 + 110} 120 L${(i + 1) * 164} 120`).join(" ")} V0 H0 Z" fill="${WALLD}"/>
    ${Array.from({ length: 5 }, (_, i) => `<path d="M${i * 164 + 18} 112 L${i * 164 + 100} 46 V112 Z" fill="${WIN}" opacity=".65"/>`).join("")}
    <path d="M0 120 ${Array.from({ length: 5 }, (_, i) => `L${i * 164 + 110} 30 L${i * 164 + 110} 120 L${(i + 1) * 164} 120`).join(" ")}" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    ${[60, 300, 540].map((x) => `<path d="${rr(x, 170, 200, 170, 8)}" fill="${WIN}" stroke="${K}" stroke-width="6"/><path d="M${x + 100} 170 V340 M${x} 255 H${x + 200}" stroke="${K}" stroke-width="5"/>`).join("")}
    <path d="M0 470 H${W} V${H} H0 Z" fill="${FLOOR}"/><path d="M0 470 H${W}" stroke="${K}" stroke-width="6"/>
    <path d="M0 540 H${W} M0 600 H${W}" stroke="#4E5A8A" stroke-width="5"/>
    </g><path d="${rr(4, 4, W - 8, H - 8, 26)}" fill="none" stroke="${K}" stroke-width="8"/>`);
  const SUITSVG = SV(260, 460, `<path d="M108 100 H152 V150 H108 Z" fill="${SUIT}" stroke="${SUITL}" stroke-width="6"/>
    <path d="${ell(130, 68, 52, 62)}" fill="${SUIT}" stroke="${SUITL}" stroke-width="6"/>
    <path d="M26 230 Q30 150 130 140 Q230 150 234 230 L244 456 H16 Z" fill="${SUIT}" stroke="${SUITL}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M100 142 L130 236 L160 142 Z" fill="#fff" stroke="${SUITL}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M122 152 H138 L146 236 L130 262 L114 236 Z" fill="${RED}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M96 144 L130 300 M164 144 L130 300" stroke="${SUITL}" stroke-width="6" stroke-linecap="round"/>
    <path d="M130 316 V440" stroke="${SUITL}" stroke-width="4" opacity=".6"/>`);
  // the toy (viewBox 600 x 240): two ring grips, a 4-cell scissor lattice (true geometry, bar length 110), a claw with two jaws
  const N = 4, Lb = 110, A = LAT(N, Lb, 40), B = LAT(N, Lb, 96), X0 = 130, CY = 120;
  const bars = (st) => [[K, 24, "o"], [STEEL, 12, ""]].map(([col, sw, o]) => Array.from({ length: N }, (_, i) => { const xa = X0 + i * st.w, xb = X0 + (i + 1) * st.w;
    return `<line id="${p}-t${o}-u${i}" x1="${f1(xa)}" y1="${f1(CY - st.h / 2)}" x2="${f1(xb)}" y2="${f1(CY + st.h / 2)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/><line id="${p}-t${o}-v${i}" x1="${f1(xa)}" y1="${f1(CY + st.h / 2)}" x2="${f1(xb)}" y2="${f1(CY - st.h / 2)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`; }).join("")).join("");
  const JAW = (sg) => `<path d="M0 ${sg * 10} L8 ${sg * 34} Q38 ${sg * 58} 66 ${sg * 32} Q76 ${sg * 20} 64 ${sg * 12}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 ${sg * 10} L8 ${sg * 34} Q38 ${sg * 58} 66 ${sg * 32} Q76 ${sg * 20} 64 ${sg * 12}" fill="none" stroke="${GRIP}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  const TOY = SV(600, 240, `${bars(A)}
    <path d="${rr(X0 - 11, CY - 66, 22, 132, 9)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>
    ${Array.from({ length: N }, (_, i) => `<path id="${p}-tj${i}" d="${circ(X0 + (i + 0.5) * A.w, CY, 8)}" fill="${GRIP}" stroke="${K}" stroke-width="4"/>`).join("")}
    <g id="${p}-tc"><g id="${p}-tju">${JAW(-1)}</g><g id="${p}-tjl">${JAW(1)}</g>
      <path d="${rr(-11, -66, 22, 132, 9)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/><path d="${circ(5, 0, 16)}" fill="${GRIP}" stroke="${K}" stroke-width="6"/></g>
    ${[[K, 24], [STEEL, 11]].map(([c, w]) => `<path d="M${X0} ${CY - 24} L92 ${CY - 24} L52 ${CY - 78} M${X0} ${CY + 24} L92 ${CY + 24} L52 ${CY + 78}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
    <path d="${circ(40, CY - 98, 26)} ${circ(40, CY + 98, 26)}" fill="none" stroke="${K}" stroke-width="24"/><path d="${circ(40, CY - 98, 26)} ${circ(40, CY + 98, 26)}" fill="none" stroke="${GRIP}" stroke-width="12"/>`);
  const latT = (a, b, t0, dur, ease) => latticeTweens(`${p}-t`, N, X0, CY, a, b, t0, dur, ease) + latticeTweens(`${p}-to`, N, X0, CY, a, b, t0, dur, ease) +
    Array.from({ length: N }, (_, i) => `      tl.fromTo("#${p}-tj${i}", { x: ${f1((i + 0.5) * (a.w - A.w))} }, { x: ${f1((i + 0.5) * (b.w - A.w))}, duration: ${dur}, ease: "${ease}", immediateRender: false }, ${t0});\n`).join("") +
    `      tl.fromTo("#${p}-tc", { x: ${f1(X0 + N * a.w)} }, { x: ${f1(X0 + N * b.w)}, duration: ${dur}, ease: "${ease}", immediateRender: false }, ${t0});\n`;
  const C2 = LAT(N, Lb, 70);
  scenes.push(scene(p, "Fabrikhalle, grosser Scherengitter-Spielzeuggreifer in der Mitte faehrt aus, Ausrufezeichen darueber, kleine Anzug-Silhouette", s, d,
    `#chef-hl{${abs(130, 720, 820, 640)}transform-origin:50% 50%;}
     #chef-su{${abs(810, 1110, 160, 283)}transform-origin:50% 100%;}
     #chef-ex{${abs(436, 878, 80, 160)}transform-origin:50% 100%;}
     #chef-ty{${abs(180, 1080, 600, 240)}transform-origin:30% 50%;}`,
    `      <div id="chef-hl" class="chef-stk">${HALL}</div>
      <div id="chef-su">${SUITSVG}</div>
      <div id="chef-ty" class="chef-stk">${TOY}</div>
      <div id="chef-ex" class="chef-stk">${EXCL()}</div>`,
    `      gsap.set("#chef-tc", { x: ${f1(X0 + N * A.w)}, y: ${CY} });
      gsap.set(["#chef-tju", "#chef-tjl"], { svgOrigin: "0 0", rotation: 0 });
${pop("#chef-hl", 0, 0.92, 0.3)}
${pop("#chef-su", 0.05, 0.85, 0.25, 0, 30)}
${pop("#chef-ty", 0, 0.75, 0.25)}
      // the lattice extends (0.35-0.8), the jaws snap shut (0.82) and open again (1.05)
${latT(A, B, 0.35, 0.45, "power2.inOut")}      tl.to("#chef-tju", { rotation: 22, duration: 0.1, ease: "power2.in" }, 0.82);
      tl.to("#chef-tjl", { rotation: -22, duration: 0.1, ease: "power2.in" }, 0.82);
      tl.to(["#chef-tju", "#chef-tjl"], { rotation: 0, duration: 0.15, ease: "power2.out" }, 1.05);
      // the "!" pops right above the toy
      tl.fromTo("#chef-ex", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.8);
      tl.to("#chef-ex", { keyframes: { rotation: [0, -10, 8, -4, 0] }, duration: 0.4, ease: "none" }, 1.02);
      tl.to("#chef-su", { keyframes: { y: [0, -14, 0] }, duration: 0.3, ease: "none" }, 0.82);
      // a second short pump (1.5-2.2): in a little and out again
${latT(B, C2, 1.5, 0.3, "power2.inOut")}${latT(C2, B, 1.85, 0.3, "power2.inOut")}${loopKF("#chef-ex", "{ y: [0, -8, 0] }", 1.45, f2(d - 1.55), 0.7)}`));
}

// ================= GREIFARM: a scissor-lattice grabber (true geometry) extends from its grips, the claw closes on a ball (c12) =================
{
  const p = "greifarm";
  const [s, d] = S(p);
  const N = 4, Lb = 150, A = LAT(N, Lb, 50), B = LAT(N, Lb, 136);
  const X0 = 150, CY = 150; // inside the arm svg (viewBox 760 x 300): grips end at x 150
  // two bar layers: a dark outline line under a light line, so every bar reads as one steel bar with a dark edge
  const bars = (pre, st) => Array.from({ length: N }, (_, i) => { const xa = X0 + i * st.w, xb = X0 + (i + 1) * st.w;
    return `<line id="${pre}-ou${i}" x1="${f1(xa)}" y1="${f1(CY - st.h / 2)}" x2="${f1(xb)}" y2="${f1(CY + st.h / 2)}" stroke="${K}" stroke-width="26" stroke-linecap="round"/><line id="${pre}-ov${i}" x1="${f1(xa)}" y1="${f1(CY + st.h / 2)}" x2="${f1(xb)}" y2="${f1(CY - st.h / 2)}" stroke="${K}" stroke-width="26" stroke-linecap="round"/>`; }).join("") +
    Array.from({ length: N }, (_, i) => { const xa = X0 + i * st.w, xb = X0 + (i + 1) * st.w;
    return `<line id="${pre}-u${i}" x1="${f1(xa)}" y1="${f1(CY - st.h / 2)}" x2="${f1(xb)}" y2="${f1(CY + st.h / 2)}" stroke="${STEEL}" stroke-width="13" stroke-linecap="round"/><line id="${pre}-v${i}" x1="${f1(xa)}" y1="${f1(CY + st.h / 2)}" x2="${f1(xb)}" y2="${f1(CY - st.h / 2)}" stroke="${STEEL}" stroke-width="13" stroke-linecap="round"/>`; }).join("");
  const ARM = SV(760, 300, `${bars(p + "-l", A)}
    <path d="${rr(X0 - 12, CY - 82, 24, 164, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>
    ${Array.from({ length: N }, (_, i) => `<path id="${p}-j${i}" d="${circ(X0 + (i + 0.5) * A.w, CY, 8)}" fill="${GRIP}" stroke="${K}" stroke-width="4"/>`).join("")}
    <g id="${p}-cl"><g id="${p}-ju"><path d="M0 -10 L10 -40 Q44 -66 76 -36 Q86 -22 74 -14" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -10 L10 -40 Q44 -66 76 -36 Q86 -22 74 -14" fill="none" stroke="${GRIP}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g id="${p}-jl"><path d="M0 10 L10 40 Q44 66 76 36 Q86 22 74 14" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 10 L10 40 Q44 66 76 36 Q86 22 74 14" fill="none" stroke="${GRIP}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
      <path d="${rr(-12, -82, 24, 164, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/><path d="${circ(6, 0, 18)}" fill="${GRIP}" stroke="${K}" stroke-width="6"/></g>
    <path d="M150 ${CY - 28} L106 ${CY - 28} L60 ${CY - 96} M150 ${CY + 28} L106 ${CY + 28} L60 ${CY + 96}" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M150 ${CY - 28} L106 ${CY - 28} L60 ${CY - 96} M150 ${CY + 28} L106 ${CY + 28} L60 ${CY + 96}" fill="none" stroke="${STEEL}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${circ(48, CY - 112, 30)} ${circ(48, CY + 112, 30)}" fill="none" stroke="${K}" stroke-width="26"/><path d="${circ(48, CY - 112, 30)} ${circ(48, CY + 112, 30)}" fill="none" stroke="${GRIP}" stroke-width="14"/>`);
  // the arm svg: left 110 -> grips x 110-200, lattice from x 260; ball at the far right
  const BALL = SV(110, 110, `<path d="${circ(55, 55, 48)}" fill="${RED}" stroke="${K}" stroke-width="7"/><path d="M20 55 Q55 30 90 55" fill="none" stroke="#fff" stroke-width="8" opacity=".9"/><path d="M30 34 Q40 22 56 20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`);
  const tipA = X0 + N * A.w, tipB = X0 + N * B.w;
  // jumps: joints and claw move by i*(w - A.w) relative to the drawn (contracted) start
  const jointsT = (a, b, t0, dur, ease) => Array.from({ length: N }, (_, i) => `      tl.fromTo("#${p}-j${i}", { x: ${f1((i + 0.5) * (a.w - A.w))} }, { x: ${f1((i + 0.5) * (b.w - A.w))}, duration: ${dur}, ease: "${ease}", immediateRender: false }, ${t0});\n`).join("") +
    `      tl.fromTo("#${p}-cl", { x: ${f1(X0 + N * a.w)} }, { x: ${f1(X0 + N * b.w)}, duration: ${dur}, ease: "${ease}", immediateRender: false }, ${t0});\n`;
  const C2 = LAT(N, Lb, 118);
  const barT = (a, b, t0, dur, ease) => ["l", "lo"].map((pre) => latticeTweens(`${p}-${pre}`, N, X0, CY, a, b, t0, dur, ease)).join("")
    .replace(/#greifarm-lo-u/g, "#greifarm-l-ou").replace(/#greifarm-lo-v/g, "#greifarm-l-ov");
  scenes.push(scene(p, "Scherengitter-Greifarm faehrt aus, Greifer schliesst sich um einen Ball", s, d,
    `#greifarm-ar{${abs(110, 870, 760, 300)}}
     #greifarm-bl{${abs(f1(110 + tipB + 50 - 55), 965, 110, 110)}transform-origin:50% 50%;}`,
    `      <div id="greifarm-ar" class="greifarm-stk">${ARM}</div>
      <div id="greifarm-bl" class="greifarm-stk">${BALL}</div>`,
    `      gsap.set("#greifarm-cl", { x: ${f1(tipA)}, y: ${CY} });
      gsap.set("#greifarm-ju", { svgOrigin: "0 0" }); gsap.set("#greifarm-jl", { svgOrigin: "0 0" });
      gsap.set(["#greifarm-ju", "#greifarm-jl"], { rotation: 0 });
${pop("#greifarm-ar", 0, 0.9, 0.25)}
${pop("#greifarm-bl", 0, 0.7, 0.25)}
      // extend (0.25-0.7): the lattice gets long and flat, the claw reaches the ball
${barT(A, B, 0.25, 0.45, "power2.inOut")}${jointsT(A, B, 0.25, 0.45, "power2.inOut")}
      // the jaws close on the ball (0.72)
      tl.to("#greifarm-ju", { rotation: 16, duration: 0.12, ease: "power2.in" }, 0.72);
      tl.to("#greifarm-jl", { rotation: -16, duration: 0.12, ease: "power2.in" }, 0.72);
      // pull back a little with the ball (1.0-1.4), the ball moves with the claw
${barT(B, C2, 1.0, 0.4, "power2.inOut")}${jointsT(B, C2, 1.0, 0.4, "power2.inOut")}
      tl.to("#greifarm-bl", { x: ${f1(N * (C2.w - B.w))}, duration: 0.4, ease: "power2.inOut" }, 1.0);
      tl.to("#greifarm-bl", { keyframes: { rotation: [0, -10, 8, 0] }, duration: 0.5, ease: "none" }, 1.45);`));
}

// ================= TECHNIK: two bare hands turn a wrench on the bolt of a gear (c13) =================
{
  const p = "technik";
  const [s, d] = S(p);
  const teeth = 12, R0 = 120, R1 = 148;
  const gearPath = Array.from({ length: teeth }, (_, i) => { const a0 = (i / teeth) * 2 * Math.PI, a1 = a0 + Math.PI / teeth * 0.45, a2 = a0 + Math.PI / teeth * 1.05, a3 = a0 + Math.PI / teeth * 1.5;
    const pt = (a, r) => `${f1(160 + Math.cos(a) * r)} ${f1(160 + Math.sin(a) * r)}`; return `${i ? "L" : "M"}${pt(a0, R0)} L${pt(a1, R1)} L${pt(a2, R1)} L${pt(a3, R0)}`; }).join(" ") + " Z";
  const GEAR = SV(320, 320, `<path d="${gearPath}" fill="${YEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${circ(160, 160, 80)}" fill="#E8B92E" stroke="${K}" stroke-width="6"/>
    ${[0, 1, 2, 3].map((i) => { const a = i * Math.PI / 2 + 0.6; return `<path d="${circ(160 + Math.cos(a) * 56, 160 + Math.sin(a) * 56, 12)}" fill="${WOODD}" opacity=".35"/>`; }).join("")}
    <path d="M160 132 L184 146 V174 L160 188 L136 174 V146 Z" fill="${GREYD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
  // the wrench points left from its head (head centre at 520 80 in a 600 x 160 viewBox); two blue work gloves hold the handle
  // a bare hand (skin tone) around the handle: palm, four fingers wrapped across the handle with nails, a thumb on top, a blue sleeve
  const GLOVEW = (x) => `<path d="${rr(x - 30, 42, 62, 96, 24)}" fill="${GLOVE}" stroke="${K}" stroke-width="7"/>
    ${[64, 72, 70, 58].map((w, k) => { const y = 50 + k * 21; return `<path d="${rr(x - 40, y, w, 23, 11.5)}" fill="${GLOVE}" stroke="${K}" stroke-width="5"/><path d="${rr(x - 40 + w - 15, y + 5, 9, 13, 4)}" fill="#FBE3CC" stroke="${GLOVED}" stroke-width="2"/>`; }).join("")}
    <path d="M${x + 22} 60 Q${x + 14} 30 ${x - 16} 32 Q${x - 38} 36 ${x - 30} 50 Q${x - 6} 48 ${x + 6} 64 Z" fill="${GLOVE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${x - 24} 40 Q${x - 30} 42 ${x - 28} 47" fill="none" stroke="${GLOVED}" stroke-width="3" stroke-linecap="round"/>
    <path d="${rr(x - 34, 134, 68, 30, 8)}" fill="${SLEEVE}" stroke="${K}" stroke-width="6"/>`;
  const WRENCH = SV(600, 160, `<path d="${rr(40, 62, 440, 36, 18)}" fill="${STEEL}" stroke="${K}" stroke-width="7"/>
    <path d="M60 72 H440" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
    <path d="M470 30 Q520 6 568 30 L548 58 L520 58 L520 102 L548 102 L568 130 Q520 154 470 130 Q450 80 470 30 Z" fill="${STEEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    ${GLOVEW(150)}${GLOVEW(290)}`);
  scenes.push(scene(p, "Zwei Haende (Hautton, Finger) drehen Schraubenschluessel am Zahnrad", s, d,
    `#technik-gr{${abs(470, 760, 320, 320)}transform-origin:50% 50%;}
     #technik-wr{${abs(110, 840, 600, 160)}transform-origin:86.67% 50%;}`,
    `      <div id="technik-gr" class="technik-stk">${GEAR}</div>
      <div id="technik-wr" class="technik-stk">${WRENCH}</div>
${SPARKS(p, [[860, 800], [300, 1320]], 52)}`,
    `      gsap.set("#technik-wr", { rotation: -32 });
${pop("#technik-gr", 0, 0.8, 0.3)}
      tl.fromTo("#technik-wr", { scale: 0.85, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
${[0.35, 0.95, 1.55].map((t) => `      tl.to("#technik-wr", { keyframes: { rotation: [-32, -14, -32] }, duration: 0.5, ease: "power1.inOut" }, ${t});
      tl.to("#technik-gr", { rotation: "+=30", duration: 0.25, ease: "power2.out" }, ${f2(t)});`).join("\n")}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= MILLION: plain cardboard boxes stack up into a pyramid, the counter plate "1.000.000+" appears as a whole (c14) =================
{
  const p = "million";
  const [s, d] = S(p);
  const BOXSVG = SV(160, 130, `<path d="${rr(6, 6, 148, 118, 8)}" fill="${BOX}" stroke="${K}" stroke-width="7"/><path d="M8 34 H152" stroke="${BOXD}" stroke-width="5"/><path d="M80 8 V60" stroke="${BOXL}" stroke-width="16"/><path d="M80 8 V60" stroke="${BOXD}" stroke-width="2" opacity=".5"/><path d="M22 100 H58" stroke="${BOXD}" stroke-width="6" stroke-linecap="round"/>`);
  const POS = [[150, 1240], [320, 1240], [490, 1240], [660, 1240], [235, 1120], [405, 1120], [575, 1120], [320, 1000], [490, 1000], [405, 880]];
  scenes.push(scene(p, "Kartons stapeln sich zur Pyramide, Zaehler-Schild 1.000.000+", s, d,
    `.million-bx{position:absolute;width:160px;height:130px;filter: drop-shadow(0 8px 0 rgba(0,0,0,.3));}
     #million-pl{${abs(170, 712, 740, 136)}transform-origin:50% 50%;}`,
    POS.map(([x, y], i) => `      <div id="million-b${i}" class="million-bx" style="left:${x}px;top:${y}px;">${BOXSVG}</div>`).join("\n") + "\n" +
    plate("million-pl", 170, 712, 740, 136, "1.000.000+", 96, `background:${RED};`, "#fff") + "\n" + SPARKS(p, [[150, 960], [900, 1000]], 52),
    `${[0, 1, 2, 3].map((i) => pop(`#million-b${i}`, 0, 0.85, 0.2)).join("\n")}
${POS.slice(4).map((_, k) => `      tl.fromTo("#million-b${k + 4}", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power2.in", immediateRender: true }, ${f2(0.1 + k * 0.12)});`).join("\n")}
${popWhole("#million-pl", 0.85, -5, 0)}
      tl.to("#million-pl", { keyframes: { scale: [1, 1.06, 1] }, duration: 0.3, ease: "none" }, 1.2);
${loopKF("#million-pl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 1.55, f2(d - 1.65), 0.8)}
${plateOut("#million-pl", d)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= WERKBANK: a workbench with a sketch, screwdriver and parts; the desk lamp switches on (soft yellow ramp) (c15) =================
{
  const p = "werkbank";
  const [s, d] = S(p);
  const BENCH = SV(820, 400, `<path d="M60 70 V390 M760 70 V390" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M60 70 V390 M760 70 V390" stroke="${WOODD}" stroke-width="16" stroke-linecap="round"/>
    <path d="${rr(10, 40, 800, 50, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="8"/>
    <path d="${rr(470, 96, 240, 90, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="6"/><path d="${rr(560, 130, 60, 16, 8)}" fill="${WOODD}"/>
    <path d="M80 300 H740" stroke="${K}" stroke-width="14" stroke-linecap="round"/>`);
  const SKETCH = SV(240, 170, `<path d="M10 20 L226 6 L234 156 L18 164 Z" fill="${PAPER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${rr(84, 26, 70, 110, 12)}" fill="none" stroke="${PEN}" stroke-width="5"/><path d="${rr(96, 38, 46, 38, 4)}" fill="none" stroke="${PEN}" stroke-width="4"/>
    <path d="${circ(104, 104, 7)} ${circ(119, 104, 7)} ${circ(134, 104, 7)}" fill="none" stroke="${PEN}" stroke-width="4"/>
    <path d="M30 50 H66 M30 70 H60 M170 50 H206 M170 70 H200 M172 120 H210" stroke="${PEN}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`);
  const DRIVER = SV(260, 60, `<path d="${rr(6, 14, 100, 34, 14)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="M106 31 H236 L252 31" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M106 31 H240" stroke="${STEEL}" stroke-width="6" stroke-linecap="round"/>`);
  const LAMP = SV(300, 320, `<path d="${ell(80, 300, 70, 16)}" fill="${GREYD}" stroke="${K}" stroke-width="6"/>
    <path d="M80 296 L120 150 L210 100" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 296 L120 150 L210 100" fill="none" stroke="${GRIP}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${circ(120, 150, 12)}" fill="${GREYL}" stroke="${K}" stroke-width="5"/>
    <path d="M190 70 L272 150 L232 176 Q196 150 166 112 Z" fill="${GRIP}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path id="${p}-lb" d="${ell(254, 166, 22, 14)}" fill="#8A8F80" stroke="${K}" stroke-width="5"/>`);
  const CONE = SV(360, 160, `<path d="M10 0 L350 130 L90 156 Z" fill="${YEL}" opacity=".35"/>`);
  scenes.push(scene(p, "Werkbank mit Skizze, Schraubenzieher, Schreibtischlampe geht an", s, d,
    `#werkbank-bn{${abs(130, 990, 820, 400)}transform-origin:50% 100%;}
     #werkbank-cn{${abs(404, 880, 360, 160)}transform-origin:3% 0%;}
     #werkbank-lp{${abs(160, 720, 300, 320)}transform-origin:30% 100%;}
     #werkbank-sk{${abs(560, 860, 240, 170)}transform-origin:50% 100%;}
     #werkbank-dr{${abs(360, 960, 260, 60)}}`,
    `      <div id="werkbank-bn" class="werkbank-stk">${BENCH}</div>
      <div id="werkbank-cn">${CONE}</div>
      <div id="werkbank-sk" class="werkbank-stk">${SKETCH}</div>
      <div id="werkbank-dr" class="werkbank-stk">${DRIVER}</div>
      <div id="werkbank-lp" class="werkbank-stk">${LAMP}</div>`,
    `${pop("#werkbank-bn", 0, 0.9, 0.25)}
${pop("#werkbank-lp", 0, 0.85, 0.25)}
${pop("#werkbank-sk", 0.05, 0.8, 0.25, -6)}
${pop("#werkbank-dr", 0.1, 0.8, 0.2)}
      // the lamp switches on: a soft ramp over 0.3 s (no flash)
      tl.fromTo("#werkbank-lb", { fill: "#8A8F80" }, { fill: "#FFE45C", duration: 0.3, ease: "power1.inOut", immediateRender: true }, 0.5);
      tl.fromTo("#werkbank-cn", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.inOut", immediateRender: true }, 0.5);
${loopKF("#werkbank-cn", "{ opacity: [1, 0.85, 1] }", 0.85, f2(d - 0.95), 0.7)}
${loopKF("#werkbank-sk", "{ y: [0, -6, 0] }", 0.85, f2(d - 0.95), 0.9)}`));
}

// ================= KONSOLE (punchline): the generic turquoise handheld with a red pixel heart, confetti (c16) =================
{
  const p = "konsole";
  const [s, d] = S(p);
  const R = mulberry32(26);
  const CF = Array.from({ length: 14 }, (_, i) => { const left = i % 2 === 0; return [left ? 130 + R() * 170 : 780 + R() * 170, 900 + (i >> 1) * 74 + R() * 30, [YEL, PINK, "#2EC4B6", LEAF, "#fff"][i % 5], R()]; });
  scenes.push(scene(p, "Generische Tuerkise Handkonsole mit rotem Pixel-Herz, Konfetti", s, d,
    `#konsole-gb{${abs(390, 870, 300, 460)}transform-origin:50% 60%;}
     .konsole-cf{position:absolute;width:34px;height:20px;}`,
    `${CF.map(([x, y, c], i) => `      <div id="konsole-f${i}" class="konsole-cf" style="left:${f1(x - 17)}px;top:${f1(y - 10)}px;">${SV(34, 20, `<path d="${rr(2, 2, 30, 16, 4)}" fill="${c}" stroke="${K}" stroke-width="3"/>`)}</div>`).join("\n")}
      <div id="konsole-gb" class="konsole-stk">${CONSOLE("konsole-cs", PIXB)}</div>
${SPARKS(p, [[310, 900], [770, 900], [270, 1340], [810, 1340]], 54)}`,
    `${pop("#konsole-gb", 0, 0.6, 0.3, -8, 40)}
      tl.to("#konsole-gb", { keyframes: { rotation: [0, -4, 4, -2, 0] }, duration: 0.45, ease: "none" }, 0.62);
${CF.map(([, , , r], i) => `      tl.fromTo("#konsole-f${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, ${f2(0.55 + (i % 7) * 0.04)});
${loopKF(`#konsole-f${i}`, `{ y: [0, 26, 0], rotation: [0, ${r > 0.5 ? 180 : -180}, ${r > 0.5 ? 360 : -360}] }`, 0.8, f2(d - 0.9), 0.9 + r * 0.4)}`).join("\n")}
      gsap.set(["#konsole-cs-b0", "#konsole-cs-b1", "#konsole-cs-b2"], { transformOrigin: "50% 50%" });
${[0, 1, 2].map((i) => `      tl.to("#konsole-cs-b${i}", { keyframes: { scale: [1, 0.85, 1] }, duration: 0.2, ease: "none" }, ${f2(0.9 + i * 0.25)});`).join("\n")}
${twinkle(p, 4, 0.05, f2(d - 0.15))}`));
}

// ================= FRAGE + loop: a comment bubble with a "?", a small flower card and typing dots; then the hook picture again (c17 + c18) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c18[0] - s);
  const BUB = SV(640, 480, `<path d="M60 20 H580 Q620 20 620 60 V330 Q620 370 580 370 H470 L520 460 L390 370 H60 Q20 370 20 330 V60 Q20 20 60 20 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    ${nest(70, 56, 150, 225, 120, 180, CARD("", "lf"))}
    <g id="frage-qq">${nest(300, 56, 100, 140, 100, 140, QM())}</g>
    ${nest(430, 80, 130, 195, 120, 180, CARD("", "tu"))}
    ${[0, 1, 2].map((i) => `<path id="frage-d${i}" d="${circ(300 + i * 56, 300, 18)}" fill="#C9CFE6"/>`).join("")}`);
  const hookIds = [`#${p}-rc`, ...FAN.map((_, i) => `#${p}-c${i}`), `#${p}-gb`];
  scenes.push(scene(p, "Kommentar-Blase mit Fragezeichen und Karten, Tipp-Punkte; Loop", s, d, hookCss(p) + `
     #frage-bb{${abs(160, 720, 640, 480)}transform-origin:50% 90%;}`,
    hookBody(p) + `
      <div id="frage-bb" class="frage-stk">${BUB}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frage-qq", { svgOrigin: "350 196" });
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

// ================= background: night blue with a few faint petals and dots (never behind the caption block) and a floor =================
{
  const RS = mulberry32(26);
  // no detail behind the caption block (x 20-1060, y 240-920): nothing between the words
  const SQ = Array.from({ length: 80 }, () => [RS() * 1060, 30 + RS() * 1520, 7 + RS() * 9, 0.08 + RS() * 0.14, RS() * 180]).filter(([x, y]) => !(y > 220 && y < 940 && x > 0 && x < 1080));
  const TWC = SQ.filter((_, i) => i % 6 === 0).slice(0, 8);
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
${SQ.map(([x, y, r, o, a], i) => `      <ellipse${TWC.includes(SQ[i]) ? ` id="bg-t${TWC.indexOf(SQ[i])}"` : ""} cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 0.55)}" ry="${f1(r)}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})" fill="${i % 4 === 0 ? "#FF9EC4" : "#7F95D6"}" opacity="${f2(o)}"/>`).join("\n")}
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
      // a few petals glow softly: whole periods over the film, so the last frame leads straight back into frame 0
${TWC.map((_, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(TWC[i][3])} }, { opacity: ${f2(TWC[i][3] * 2.2)}, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// "^" inside a word: the rest of that word is a keyword glued to it ("Instant-^REIS!" = one word, REIS in yellow Lilita, no gap).
// "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption word (not in the 6-word limit),
// but its words count for the reading time.
// Fixed word gap: every word has 11 px margins (each word is an inline-block, so a word never breaks inside). No negative letter spacing
// anywhere. Body 88 px + 1.5 % letter spacing.
// Line breaks against orphans and lines > 920 px (measured):
// hook "Nintendo / verkaufte nur / SPIELKARTEN." - the keyword on its own line (as asked: "SPIELKARTEN ggf. eigene Zeile";
// "nur SPIELKARTEN." is 1081 px, "Nintendo verkaufte" 902 px leaves SPIELKARTEN alone anyway),
// "HANAFUDA / heißen die Karten." (the keyword first: "Die Karten heißen HANAFUDA" would leave it alone in the last line),
// "Das heißt: Karten / mit BLUMEN." (= Blumen-Karten, "Das heißt: / Blumen-Karten." would be an orphan),
// "Maulbeer-Rinde / war das Material." ("Gemacht aus Rinde vom Maulbeerbaum": "vom Maulbeerbaum." alone is 960 px),
// "Dann eine / TAXI-Firma!" (TAXI glued as keyword, 696 px; the keyword word on its own line), "1966" as date badge + "sieht der Chef / ein Spielzeug.",
// "Instant-REIS!" (the script's "Und Instant-REIS!" is 922 px with the 140 px keyword, any split an orphan),
// "Von einem / Techniker / der Fabrik." ("Von einem Techniker" 996 px), "Über / 1 MILLION / Mal verkauft!",
// "Dieser Techniker / entwickelte später" ("entwickelte später …" is 1016 px; the "…" opens the next caption),
// "… den GAME / BOY!" (punchline at PT 200 px, cap height ~140: the largest type; "GAME BOY!" is 1083 px; keywords 140 = cap ~98,
// plates <= 100, badge 80), "Was hat dich / am meisten / ÜBERRASCHT?" ("meisten überrascht?" is 967 px; keyword line 907 px).
const NB = " ";
const HOOKW = ["#1889", "/", "Nintendo", "/", "verkaufte", "nur", "/", "*SPIELKARTEN."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Gegründet", "in", "/", "Kyoto,", "Japan."] },
  { id: "c03", words: ["Im", "Jahr", "/", "des", "Eiffelturms."] },
  { id: "c04", words: ["*HANAFUDA", "/", "heißen", "die", "Karten."] },
  { id: "c05", words: ["Das", "heißt:", "Karten", "/", "mit", "*BLUMEN."] },
  { id: "c06", words: ["Maulbeer-Rinde", "/", "war", "das", "Material."] },
  { id: "c07", words: ["Später", "probiert", "/", "Nintendo", "Neues."] },
  { id: "c08", words: ["Dann", "eine", "/", "^TAXI^-Firma!"] },
  { id: "c09", words: ["Instant-^REIS!"], shake: true },
  { id: "c10", words: ["Der", "Reis", "floppt."] },
  { id: "c11", words: ["#1966", "/", "sieht", "der", "Chef", "/", "ein", "Spielzeug."] },
  { id: "c12", words: ["Ein", "*GREIFARM,", "/", "gebaut", "aus", "Spaß."] },
  { id: "c13", words: ["Von", "einem", "/", "Techniker", "/", "der", "Fabrik."] },
  { id: "c14", words: ["Über", "/", "*1~MILLION", "/", "Mal", "verkauft!"] },
  { id: "c15", words: ["Dieser", "Techniker", "/", "entwickelte", "später"] },
  { id: "c16", words: [`…${NB}den`, "!GAME", "/", "!BOY!"], shake: "y" },
  { id: "c17", words: ["Was", "hat", "dich", "/", "am", "meisten", "/", "*ÜBERRASCHT?"], hard: true },
  { id: "c18", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut; the old caption's exit ends 0.07 s before its cut,
// so the frame where the new word starts shows only the fading old one and the next frame only the new one (never both, never empty).
const LEAD = 0.1;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr"${i ? ' style="margin:0 11px 12px"' : ""}>${esc(w.slice(1))}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    const txt = k ? w.slice(1) : w;
    // "^" segments alternate plain / keyword: "Instant-^REIS!", "^TAXI^-Firma!"
    const body = txt.includes("^") ? txt.split("^").map((t, j) => (j % 2 ? `<span class="kwi">${esc(t)}</span>` : esc(t))).join("") : esc(txt);
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${body}</span></span>`;
  });
  const inner = spans.join(" ").replace(/ <br\/> /g, "<br/>");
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
    const glued = w.includes("^");
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s - LEAD + n * STG);
    n++;
    if (k || glued) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      if (c.shake === "y") capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { y: [0, -14, 8, -4, 0] }, duration: 0.4, ease: "none" }, ${f2(at + 0.28)});\n`;
      else if (c.shake) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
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
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .g { display: inline-block; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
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

// ================= Klotz (rig from Folge 1-25 at his usual place; gag: card shuffle - the cards fly away and leave the picture;
// later a cardboard scissor grabber fetches one card back, he proudly holds it) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  happy:      { eye: 1.04, ps: 1, px: -8, py: -4, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // shuffling: looks down-left at his cards, a small concentrated grin (eyes wide open)
  deal:       { eye: 1.05, ps: 1.0, px: -14, py: 10, bL: -10, bR: -10, tL: 4, tR: 4, mx: 0, my: 0, g: 1, gs: 0.6, aR: -40, aL: 60 },
  // disappointed: brows' inner ends up, a frown, pupils down - eyes wide open (never sleepy)
  sad:        { eye: 1.04, ps: 0.9, px: -6, py: 10, bL: -10, bR: -10, tL: -16, tR: -16, mx: 0, my: 0, g: 0, fr: 1, aR: -12, aL: 20 },
  wow:        { eye: 1.12, ps: 0.7, px: -10, py: -6, bL: -18, bR: -18, tL: -6, tR: -6, mx: 0.8, my: 0.9, g: 0, aR: -45, aL: 45 },
  // grabbing with his cardboard grabber: looks left along it, determined grin
  grab:       { eye: 1.06, ps: 1.0, px: -16, py: 2, bL: -8, bR: -8, tL: 6, tR: 6, mx: 0, my: 0, g: 1, gs: 0.7, aR: -30, aL: 60 },
  cheer:      { eye: 1.06, ps: 1.0, px: -8, py: -10, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.95, aR: -140, aL: 60 },
  // proud: big grin, right arm up, the rescued card in his left hand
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
const LOOPK = C.c18[0];
const DECK_T = f2(C.c06[0] + 0.05);           // the deck pops into his left hand
const RIFF0 = f2(C.c06[0] + 0.35), RIFF_N = 4, RIFF_P = 0.28;
const FLY_T = f2(RIFF0 + RIFF_N * RIFF_P + 0.1); // the cards fly away and leave the picture (bottom edge)
const FLY_D = 0.75;
const ARM_T = f2(C.c12[0] + 0.05);            // the cardboard grabber appears (contracted)
const CARD_T = f2(ARM_T + 0.1);               // one card comes back up from the bottom edge
const EXT_T = f2(ARM_T + 0.45), EXT_D = 0.5;  // the grabber extends to it
const GRAB_T = f2(EXT_T + EXT_D + 0.05);      // the jaws close
const RET_T = f2(GRAB_T + 0.2), RET_D = 0.5;  // pulls it back
const OFF_T = f2(RET_T + RET_D + 0.05);       // the grabber folds away, the card goes into his hand
const PROUD_T = f2(C.c17[0] + 0.3);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "impressed"], [C.c04[0], "happy"], [C.c05[0], "look"], [C.c06[0], "deal"], [FLY_T, "shock"],
  [C.c07[0], "curious"], [C.c08[0], "wow"], [C.c09[0], "happy"], [C.c10[0], "sad"], [C.c11[0], "surprised"], [C.c12[0], "grab"],
  [OFF_T, "happy"], [C.c13[0], "impressed"], [C.c14[0], "cheer"], [C.c15[0], "look"], [C.c16[0], "wow"], [C.c17[0], "proud"], [LOOPK, "shock"],
];
const HOLD = (t) => (t >= DECK_T && t < FLY_T) || (t >= ARM_T && t < LOOPK); // while a prop is in his left hand the left arm stays at 60 degrees
export const KLOTZ_INFO = { DECK_T, FLY_T, ARM_T, CARD_T, GRAB_T, OFF_T, PROUD_T, LOOPK,
  PLATE_TIMES: [f2(DECK_T + 0.6), f2(EXT_T + 0.3), f2(PROUD_T + 0.5)],
  EXEMPT: { "k-deck": [[DECK_T, f2(FLY_T + 0.05)]], "k-f0": [[FLY_T, f2(FLY_T + FLY_D + 0.05)]], "k-f1": [[FLY_T, f2(FLY_T + FLY_D + 0.05)]],
    "k-f2": [[FLY_T, f2(FLY_T + FLY_D + 0.05)]], "k-f3": [[FLY_T, f2(FLY_T + FLY_D + 0.05)]], "k-arm": [[ARM_T, f2(OFF_T + 0.25)]], "k-card": [[GRAB_T, LOOPK]] } };

// the cardboard grabber (viewBox 470 x 140, in his layer at local x -488..-18, y 140..280): grip bracket at x 460, lattice to the left
const KN = 4, KL = 102.5, KA = LAT(KN, KL, 22), KB = LAT(KN, KL, 96), KX0 = 460, KCY = 70;
const kBars = () => Array.from({ length: KN }, (_, i) => { const xa = KX0 - i * KA.w, xb = KX0 - (i + 1) * KA.w;
  return `<line id="k-al-ou${i}" x1="${f1(xa)}" y1="${f1(KCY - KA.h / 2)}" x2="${f1(xb)}" y2="${f1(KCY + KA.h / 2)}" stroke="${K}" stroke-width="17" stroke-linecap="round"/><line id="k-al-ov${i}" x1="${f1(xa)}" y1="${f1(KCY + KA.h / 2)}" x2="${f1(xb)}" y2="${f1(KCY - KA.h / 2)}" stroke="${K}" stroke-width="17" stroke-linecap="round"/>`; }).join("") +
  Array.from({ length: KN }, (_, i) => { const xa = KX0 - i * KA.w, xb = KX0 - (i + 1) * KA.w;
  return `<line id="k-al-u${i}" x1="${f1(xa)}" y1="${f1(KCY - KA.h / 2)}" x2="${f1(xb)}" y2="${f1(KCY + KA.h / 2)}" stroke="${PAPP}" stroke-width="8" stroke-linecap="round"/><line id="k-al-v${i}" x1="${f1(xa)}" y1="${f1(KCY + KA.h / 2)}" x2="${f1(xb)}" y2="${f1(KCY - KA.h / 2)}" stroke="${PAPP}" stroke-width="8" stroke-linecap="round"/>`; }).join("");
const KARM = SV(470, 140, `${kBars()}
  ${Array.from({ length: KN }, (_, i) => `<path id="k-aj${i}" d="${circ(KX0 - (i + 0.5) * KA.w, KCY, 6)}" fill="${PAPPD}" stroke="${K}" stroke-width="3"/>`).join("")}
  <path d="${rr(KX0 - 10, KCY - 54, 20, 108, 6)}" fill="${PAPPL}" stroke="${K}" stroke-width="5"/>
  <g id="k-acl"><path d="${rr(-8, -54, 16, 108, 6)}" fill="${PAPPL}" stroke="${K}" stroke-width="5"/>
    <g id="k-aju"><path d="M-6 -16 L-30 -46 L-62 -34 L-40 -10 Z" fill="${PAPP}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
    <g id="k-ajl"><path d="M-6 16 L-30 46 L-62 34 L-40 10 Z" fill="${PAPP}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g></g>
  <path d="M${KX0 - 4} ${KCY - 30} H${KX0 + 4} M${KX0 - 4} ${KCY + 30} H${KX0 + 4}" stroke="#FFF4C8" stroke-width="10"/>`);
const kLatT = (a, b, t0, dur, ease) => latticeTweens("k-al", KN, KX0, KCY, a, b, t0, dur, ease, -1) +
  latticeTweens("k-alo", KN, KX0, KCY, a, b, t0, dur, ease, -1).replace(/#k-alo-u/g, "#k-al-ou").replace(/#k-alo-v/g, "#k-al-ov") +
  Array.from({ length: KN }, (_, i) => `      tl.fromTo("#k-aj${i}", { x: ${f1(-(i + 0.5) * (a.w - KA.w))} }, { x: ${f1(-(i + 0.5) * (b.w - KA.w))}, duration: ${dur}, ease: "${ease}", immediateRender: false }, ${t0});\n`).join("") +
  `      tl.fromTo("#k-acl", { x: ${f1(KX0 - KN * a.w)} }, { x: ${f1(KX0 - KN * b.w)}, duration: ${dur}, ease: "${ease}", immediateRender: false }, ${t0});\n`;
const CARD_DX = f1(KN * (KB.w - KA.w)); // the card travels with the claw from the far end back to the contracted tip
const FLY = [[-70, -200], [-160, 170], [-250, -260], [-330, 300]];
const FLYM = ["bl", "lf", "da", "tu"];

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
      gsap.set(["#k-deck", "#k-f0", "#k-f1", "#k-f2", "#k-f3", "#k-arm", "#k-card"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set("#k-deck", { transformOrigin: "90% 50%" }); gsap.set(["#k-f0", "#k-f1", "#k-f2", "#k-f3", "#k-card"], { transformOrigin: "50% 50%" });
      gsap.set("#k-arm", { transformOrigin: "98% 50%" }); gsap.set("#k-dB", { transformOrigin: "50% 100%" });
      gsap.set("#k-acl", { x: ${f1(KX0 - KN * KA.w)}, y: ${KCY} }); gsap.set(["#k-aju", "#k-ajl"], { svgOrigin: "0 0", rotation: 0 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
prevAR = M.shock.aR;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22, HOLD(t));
  prevAR = M[m].aR;
}
kJs += `      // GAG 1 (${DECK_T}): a deck of cards in his left hand; he riffles it (${RIFF_N} x ${RIFF_P} s), right arm helps
      tl.fromTo("#k-deck", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${DECK_T});
      tl.to("#k-dB", { keyframes: { y: [0, -34, -10, 0], x: [0, -14, -24, 0], rotation: [0, -18, -8, 0] }, duration: ${RIFF_P}, ease: "none", repeat: ${RIFF_N - 1} }, ${RIFF0});
      tl.to("#k-armR", { keyframes: { rotation: [-40, -56, -40] }, duration: ${RIFF_P}, ease: "none", repeat: ${RIFF_N - 1} }, ${RIFF0});
      // (${FLY_T}) the cards slip away: four cards fly up-left and fall out of the picture at the bottom; the deck is gone
      tl.set("#k-deck", { opacity: 0 }, ${FLY_T});
${FLY.map(([dx, r], i) => `      tl.set("#k-f${i}", { opacity: 1 }, ${FLY_T});
      tl.to("#k-f${i}", { keyframes: { x: [${[0, 1, 2, 3, 4, 5, 6].map((k) => f1(dx * k / 6)).join(", ")}], y: [0, -70, -95, -70, 20, 190, 440], rotation: [${[0, 1, 2, 3, 4, 5, 6].map((k) => f1(r * k / 6)).join(", ")}] }, duration: ${FLY_D}, ease: "none" }, ${f2(FLY_T + i * 0.03)});
      tl.set("#k-f${i}", { opacity: 0 }, ${f2(FLY_T + FLY_D + 0.1)});`).join("\n")}
      tl.to("#k-sweat", { keyframes: { opacity: [0, 1, 1, 0], scale: [0, 1, 1, 1], y: [0, 0, 10, 26] }, duration: 0.9, ease: "none" }, ${f2(FLY_T + 0.1)});
      // GAG 2 (${ARM_T}): the cardboard grabber; a card comes back up from the bottom edge, the grabber fetches it
      tl.fromTo("#k-arm", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${ARM_T});
      tl.set("#k-card", { opacity: 1 }, ${CARD_T});
      tl.fromTo("#k-card", { y: 320, rotation: -20 }, { y: 0, rotation: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, ${CARD_T});
      tl.to("#k-card", { keyframes: { rotation: [0, -6, 6, 0] }, duration: 0.4, ease: "none" }, ${f2(CARD_T + 0.45)});
${kLatT(KA, KB, EXT_T, EXT_D, "power2.inOut")}      tl.to("#k-aju", { rotation: -18, duration: 0.12, ease: "power2.in" }, ${GRAB_T});
      tl.to("#k-ajl", { rotation: 18, duration: 0.12, ease: "power2.in" }, ${GRAB_T});
${kLatT(KB, KA, RET_T, RET_D, "power2.inOut")}      tl.to("#k-card", { x: ${CARD_DX}, duration: ${RET_D}, ease: "power2.inOut" }, ${RET_T});
      // (${OFF_T}) the grabber folds into his hand, the card slides into his left hand
      tl.to("#k-arm", { scale: 0.5, opacity: 0, duration: 0.15, ease: "power2.in" }, ${OFF_T});
      tl.set(["#k-aju", "#k-ajl"], { rotation: 0 }, ${f2(OFF_T + 0.2)});
      tl.to("#k-card", { x: ${f1(CARD_DX + 100)}, y: -6, duration: 0.25, ease: "power3.out" }, ${OFF_T});
      // (${PROUD_T}) he proudly shows it: up a bit, a small wiggle
      tl.to("#k-card", { y: -46, rotation: -8, duration: 0.3, ease: "power3.out" }, ${PROUD_T});
      tl.to("#k-card", { keyframes: { rotation: [-8, 6, -8] }, duration: 0.8, ease: "sine.inOut", repeat: ${Math.max(1, Math.round((LOOPK - PROUD_T - 0.4) / 0.8)) - 1} }, ${f2(PROUD_T + 0.3)});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4 }, ${PROUD_T}); tl.to(["#k-chkL", "#k-chkR"], { opacity: 0.7, duration: 0.3 }, ${PROUD_T});
      // loop (${LOOPK}): no props; frame-0 amazed pose - all in this very frame
      tl.set(["#k-deck", "#k-f0", "#k-f1", "#k-f2", "#k-f3", "#k-arm", "#k-card"], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set(["#k-footL", "#k-footR"], { y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       deck / flying cards in his left hand x 616-686 / y 1632-1732, cardboard grabber x 212-682 / y 1620-1760, the rescued card. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-deck { left: -84px; top: 152px; width: 70px; height: 100px; }
    #k-dA, #k-dB { position: absolute; left: 0; top: 0; width: 64px; height: 96px; }
    #k-dB { left: 6px; top: 4px; }
    #k-f0, #k-f1, #k-f2, #k-f3 { left: -84px; top: 152px; width: 64px; height: 96px; }
    #k-arm { left: -488px; top: 140px; width: 470px; height: 140px; }
    #k-card { left: -474px; top: 162px; width: 64px; height: 96px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-arm" class="k-prop">${KARM}</div>
      <div id="k-card" class="k-prop">${CARD("", "bl")}</div>
${FLYM.map((m, i) => `      <div id="k-f${i}" class="k-prop">${CARD("", m)}</div>`).join("\n")}
      <div id="k-deck" class="k-prop"><div id="k-dA">${CARDBACK()}</div><div id="k-dB">${CARDBACK()}</div></div>
      <div id="k-body">
${klotzSvg}
      </div>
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
const PUNCH_T = c("c16");
const sfx = [
  [0.0, "impact", 0.22], [0.05, "shuffle", 0.3], [0.3, "boing", 0.15], [0.1, "hmm", 0.12],
  [c("c02") - 0.05, "whoosh1", 0.25], [c("c02"), "pop2", 0.25], [c("c02") + 0.15, "pop1", 0.22], [c("c02") + 0.2, "windchime", 0.3],
  [c("c03"), "pop1", 0.28], [c("c03") + 0.05, "pop2", 0.2], [c("c03") + 0.3, "ding", 0.22], [c("c03") + 0.1, "sparkle", 0.18],
  [c("c04"), "whoosh2", 0.22], [c("c04") + 0.1, "flutter", 0.25], ...Array.from({ length: 6 }, (_, i) => [c("c04") + 0.1 + i * 0.06, "flick", 0.2]),
  [c("c05"), "pop1", 0.28], [c("c05") + 0.25, "plop", 0.25], [c("c05") + 0.45, "plop", 0.22], [c("c05") + 0.6, "twinkle", 0.2],
  [c("c06"), "pop2", 0.28], [c("c06") + 0.7, "block", 0.45], [c("c06") + 1.55, "block", 0.4],
  [DECK_T, "pop1", 0.22], ...Array.from({ length: RIFF_N }, (_, i) => [RIFF0 + i * RIFF_P, "shuffle", 0.3]), [FLY_T, "flutter", 0.35], [FLY_T, "whoosh1", 0.2], [FLY_T + 0.1, "fall", 0.18],
  [c("c07"), "pop2", 0.25], [c("c07") + 0.35, "rise", 0.18], [c("c07") + 0.45, "shine", 0.2],
  [c("c08") - 0.05, "whoosh1", 0.25], [c("c08") + 0.1, "zoom", 0.15], [c("c08") + 0.55, "horn", 0.28],
  [c("c09"), "pop1", 0.28], [c("c09") + 0.1, "steam", 0.3], [c("c09") + 0.5, "plop", 0.3],
  [c("c10"), "whoosh2", 0.2], [c("c10") + 0.2, "fall", 0.25], [c("c10") + 0.45, "pop2", 0.2], [c("c10") + 0.75, "hop", 0.15],
  [c("c11"), "pop2", 0.25], [c("c11") + 0.1, "hum", 0.15], [c("c11") + 0.75, "boing", 0.15], [c("c11") + 0.75, "ding", 0.2],
  [c("c12"), "pop1", 0.25], [c("c12") + 0.25, "crank", 0.3], [c("c12") + 0.72, "click", 0.35], [c("c12") + 1.0, "crank", 0.22],
  [ARM_T, "pop2", 0.2], [CARD_T, "flick", 0.3], [EXT_T, "crank", 0.25], [GRAB_T, "click", 0.3], [RET_T, "crank", 0.2], [OFF_T, "pop1", 0.2], [OFF_T + 0.1, "tada", 0.2],
  [c("c13"), "pop2", 0.25], ...[0.35, 0.95, 1.55].map((t) => [c("c13") + t, "ratchet", 0.3]),
  [c("c14"), "pop1", 0.25], ...Array.from({ length: 6 }, (_, k) => [c("c14") + 0.32 + k * 0.12, "thump", 0.15]), [c("c14") + 0.85, "ding", 0.25], [c("c14") + 0.9, "cheer", 0.25], [c("c14") + 0.2, "sparkle", 0.15],
  [c("c15"), "pop2", 0.25], [c("c15") + 0.5, "click", 0.3], [c("c15") + 0.5, "glow", 0.2],
  [PUNCH_T - 0.05, "whoosh1", 0.25], [PUNCH_T, "impact", 0.25], [PUNCH_T + 0.15, "chime", 0.3], [PUNCH_T + 0.55, "scraps", 0.2], [PUNCH_T + 0.6, "cheer", 0.3], [PUNCH_T + 0.9, "tada", 0.22],
  ...[0, 1, 2].map((i) => [PUNCH_T + 0.9 + i * 0.25, "blip", 0.15]),
  [c("c17"), "pop2", 0.3], [PROUD_T, "twinkle", 0.25], [PROUD_T + 0.05, "hop", 0.15],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.2], [LOOPK + 0.05, "shuffle", 0.25],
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
