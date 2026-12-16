// Generator for Folge 30 "Krake Paul tippt die WM" (Staffel 3, Finale): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-29 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y), numbers with a 16 px outline,
// "8 von 8" in one word box, plates appear as a whole and leave before the next caption, Klotz's bob ends at the loop exactly in the
// frame-0 pose, all props leave the picture before the loop, every new scene is visible in its first frame, the first word of every
// caption comes ~2 frames before its cut, the old one (and every plate) is gone just before, no background detail (bubbles included)
// behind the caption block.
// New in Folge 30 (all own flat drawings): an aquarium (water, sand, bubbles, seaweed); an own friendly comic octopus (reddish brown,
// big round open eyes, a smile, 8 curling arms with suckers); transparent food boxes with a lid and a scallop shell inside; text-only
// country signs (DEUTSCHLAND / GEGNER / SPANIEN / ENGLAND - no flags, no crests); a generic black-and-white football; a tally board
// with 7 and 8 squares and green ticks; angry speech bubbles with "!!" (shapes); a generic cup trophy with two handles (NOT the real
// World Cup trophy); a passport with a rubber stamp "GESCHLÜPFT: ENGLAND"; a comment bubble. No FIFA/World Cup logo, no Sea Life logo.
// Klotz gag: he ties eight cardboard arms around his waist and plays oracle himself; at "8 von 8" two mini boxes pop up, he opens both
// at once and ends up with two shells in his mouth; at the end he waves with all eight cardboard arms; before the loop they fall out.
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
const GOLD = "#FFC23A", GOLDD = "#C8891A", GOLDL = "#FFE59A";
const PAPER = "#F7F3E8";
const WOOD = "#9A5E2E", WOODD = "#6A3C18", WOODL = "#C98A4E";
const STAMPR = "#E2364A";
const GREEN = "#3FD17A";
const GREYD = "#7E8396", GREYL = "#C9CFE6";
const STEEL = "#8C9AB8", STEELD = "#5E6A88";
const LEAF = "#3FB66B", LEAFD = "#24834A";
const CARD = "#C98E56", CARDD = "#8A5A2E", CARDL = "#E2B07A";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.3], ["c03", 2.3], ["c04", 2.7], ["c05", 2.3], ["c06", 2.1], ["c07", 2.0], ["c08", 2.0], ["c09", 2.0],
  ["c10", 2.3], ["c11", 2.3], ["c12", 2.0], ["c13", 2.7], ["c14", 2.1], ["c15", 2.5], ["c16", 2.4], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, aqua: C.c02, boxen: C.c03, futter: C.c04, zuerst: C.c05, tipp: C.c06, sieben: C.c07, richtig: C.c08, halb: C.c09,
  sauer: C.c10, finale: C.c11, welt: C.c12, acht: C.c13, engl: C.c14, pointe: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 30) =================
// --- the octopus "Paul" (viewBox 400 x 420): a round reddish-brown head (mantle) with big open eyes, a smile and rosy cheeks,
// 8 thick curling arms with light suckers (a row of round dots). Friendly, clearly an octopus: big head on top, arms curl at the tips.
// <p>-t0..7 the arms (wave around their roots), <p>-pl/<p>-pr the pupils, <p>-ms the smile, <p>-mo a small "o" mouth. No lids. ---
const OC = "#D45A40", OCL = "#F08C6C", CUP = "#FFD8C4";
const mir = (d, W = 400) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${f1(W - +x)} ${y}`);
const TENT0 = ["M152 246 C110 258 66 236 40 262 C18 284 36 310 58 296",
  "M164 258 C130 296 86 300 74 336 C66 364 96 372 100 350",
  "M180 266 C160 314 150 340 140 368 C132 392 160 400 162 378",
  "M195 270 C194 318 204 350 190 380 C182 400 208 408 212 388"];
const TENTS = [...TENT0, ...TENT0.map((d) => mir(d))];
const TROOT = TENTS.map((d) => d.match(/^M(\S+) (\S+)/).slice(1, 3).join(" "));
const OCTO = (p) => SV(400, 420, `${TENTS.map((d, i) => `<g id="${p}-t${i}"><path d="${d}" fill="none" stroke="${K}" stroke-width="44" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${OC}" stroke-width="31" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CUP}" stroke-width="9" stroke-linecap="round" stroke-dasharray="0.1 21" stroke-dashoffset="-16"/></g>`).join("")}
  <path d="M200 22 C292 22 330 92 326 160 C322 232 272 272 200 272 C128 272 78 232 74 160 C70 92 108 22 200 22 Z" fill="${OC}" stroke="${K}" stroke-width="8"/>
  <path d="${ell(150, 70, 16, 10)} ${ell(266, 98, 12, 8)} ${ell(238, 54, 9, 6)} ${ell(118, 120, 8, 6)}" fill="${OCL}"/>
  <path d="M112 96 Q126 56 168 42" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/>
  <path d="${ell(118, 214, 20, 12)} ${ell(282, 214, 20, 12)}" fill="#FF8A9A" opacity=".75"/>
  <path d="${ell(158, 166, 34, 38)} ${ell(242, 166, 34, 38)}" fill="#fff" stroke="${K}" stroke-width="6"/>
  <g id="${p}-pl"><path d="${circ(162, 172, 18)}" fill="#141414"/><path d="${circ(168, 164, 6)}" fill="#fff"/></g>
  <g id="${p}-pr"><path d="${circ(246, 172, 18)}" fill="#141414"/><path d="${circ(252, 164, 6)}" fill="#fff"/></g>
  <g id="${p}-ms"><path d="M176 222 Q200 246 224 222" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g>
  <g id="${p}-mo" opacity="0"><path d="${ell(200, 232, 13, 15)}" fill="#3A0A0A" stroke="${K}" stroke-width="5"/></g>`);
// idle: the arms wave gently around their roots (whole periods), pupils at rest
const octoIdle = (p, t0, d, amp = 5, extra = "", skip = []) => TENTS.map((_, i) => skip.includes(i) ? "" : `      gsap.set("#${p}-t${i}", { svgOrigin: "${TROOT[i]}" });
${loopKF(`#${p}-t${i}`, `{ rotation: [0, ${i % 2 ? amp : -amp}, 0, ${i % 2 ? -amp : amp}, 0] }`, t0, d, 1.1 + (i % 3) * 0.15, extra)}`).join("\n");
// --- a scallop shell around (0, 0): fan with ribs and a small hinge ---
const SHELL = () => `<path d="M-52 6 C-58 -34 -30 -60 0 -62 C30 -60 58 -34 52 6 C30 16 -30 16 -52 6 Z" fill="#FFE0CC" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[-58, -34, -11, 11, 34, 58].map((a) => { const r = (Math.PI * a) / 180; return `<path d="M0 8 L${f1(Math.sin(r) * 46)} ${f1(-Math.cos(r) * 50 + 2)}" stroke="#E39B7E" stroke-width="5" stroke-linecap="round"/>`; }).join("")}
  <path d="M-18 8 L18 8 L24 24 L-24 24 Z" fill="#FFCDB4" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
// --- a transparent food box (viewBox 300 x 300): back edges, glass front, glare, air holes; <p>-sh the shell inside, <p>-ld the lid
// (open it with rotation around "20 104" (left hinge, negative) or "280 104" (right hinge, positive)) ---
const GLASS = "#BFE8FF";
const BOX = (p, shell = true) => SV(300, 300, `<path d="${rr(52, 70, 196, 172, 10)}" fill="${GLASS}" opacity=".16"/>
  <path d="${rr(52, 70, 196, 172, 10)} M52 242 L24 284 M248 242 L276 284 M52 70 L24 98 M248 70 L276 98" fill="none" stroke="#DFF4FF" stroke-width="5" opacity=".6"/>
  ${shell ? `<g id="${p}-sh"><g transform="translate(150 240) scale(.9)">${SHELL()}</g></g>` : ""}
  <path d="${rr(24, 98, 252, 188, 14)}" fill="${GLASS}" opacity=".3"/>
  <path d="${rr(24, 98, 252, 188, 14)}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="${rr(33, 107, 234, 170, 9)}" fill="none" stroke="#fff" stroke-width="3" opacity=".65"/>
  <path d="M50 152 L96 118 M50 198 L140 130" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>
  <path d="${circ(206, 126, 5)} ${circ(226, 126, 5)} ${circ(246, 126, 5)}" fill="${K}" opacity=".45"/>
  <g id="${p}-ld"><path d="${rr(14, 64, 272, 40, 12)}" fill="#CDEFFF" stroke="${K}" stroke-width="7"/><path d="M32 78 H150" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><path d="${rr(128, 42, 44, 24, 8)}" fill="#7FC4F0" stroke="${K}" stroke-width="6"/></g>`);
// --- a generic black-and-white football (viewBox 100 x 100) ---
const BALL = (p) => { const pg = (cx, cy, r, a0) => Array.from({ length: 5 }, (_, i) => { const a = ((a0 + i * 72) * Math.PI) / 180; return `${i ? "L" : "M"}${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`; }).join(" ") + " Z";
  const outer = [0, 1, 2, 3, 4].map((i) => { const a = ((-54 + i * 72) * Math.PI) / 180; return pg(50 + 47 * Math.cos(a), 50 + 47 * Math.sin(a), 13, 126 + i * 72); }).join(" ");
  const seams = [0, 1, 2, 3, 4].map((i) => { const a = ((-90 + i * 72) * Math.PI) / 180; return `M${f1(50 + 16 * Math.cos(a))} ${f1(50 + 16 * Math.sin(a))} L${f1(50 + 31 * Math.cos(a))} ${f1(50 + 31 * Math.sin(a))}`; }).join(" ");
  return SV(100, 100, `<defs><clipPath id="${p}-bc"><path d="${circ(50, 50, 45)}"/></clipPath></defs><path d="${circ(50, 50, 46)}" fill="#fff"/>
  <g clip-path="url(#${p}-bc)"><path d="${pg(50, 50, 16, -90)} ${outer}" fill="#23263A"/><path d="${seams}" stroke="#23263A" stroke-width="3"/></g>
  <path d="${circ(50, 50, 46)}" fill="none" stroke="${K}" stroke-width="6"/><path d="M22 34 Q28 20 42 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`); };
// --- a green tick (viewBox 120 x 100) ---
const CHECK = () => SV(120, 100, `<path d="M16 54 L46 84 L106 16" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 54 L46 84 L106 16" fill="none" stroke="${GREEN}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`);
// --- a big "?" (viewBox 100 x 140) ---
const QM = (col = YEL) => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const STAR = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const [x, y] = pp(-90 + i * 36, i % 2 ? r * 0.45 : r, 0); d += `${i ? "L" : "M"}${f1(cx + x)} ${f1(cy + y)} `; } return d + "Z"; };
// --- a tally board on a clipboard (viewBox 740 x 560): a football in the header, n squares (4 + n-4), <p>-q<i> squares, <p>-k<i> ticks ---
const TALLY = (p, n, on) => { const sq = []; const row = (k, y) => { const w = k * 130 + (k - 1) * 30, x0 = (740 - w) / 2; for (let i = 0; i < k; i++) sq.push([x0 + i * 160, y]); };
  row(4, 210); row(n - 4, 370);
  return SV(740, 560, `<path d="${rr(6, 30, 728, 524, 28)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(40, 70, 660, 460, 12)}" fill="#FBF7EC" stroke="${K}" stroke-width="5"/>
  <path d="${rr(270, 6, 200, 70, 16)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/><path d="${rr(310, 24, 120, 22, 10)}" fill="${STEELD}"/>
  ${nest(70, 92, 90, 90, 100, 100, BALL(p + "-b"))}<path d="${rr(186, 110, 300, 22, 11)} ${rr(186, 148, 190, 18, 9)}" fill="${GREYL}"/>
  ${sq.map(([x, y], i) => `<g id="${p}-q${i}"><path d="${rr(x, y, 130, 130, 16)}" fill="#fff" stroke="${K}" stroke-width="6"/><g id="${p}-k${i}" opacity="${on ? 1 : 0}">${nest(x + 8, y + 16, 114, 95, 120, 100, CHECK())}</g></g>`).join("")}`); };
const tallyBox = (n) => { const out = []; const row = (k, y) => { const w = k * 130 + (k - 1) * 30, x0 = (740 - w) / 2; for (let i = 0; i < k; i++) out.push(`${x0 + i * 160 + 65}px ${y + 65}px`); }; row(4, 210); row(n - 4, 370); return out; };
// --- a generic cup trophy with two handles on a plinth (viewBox 320 x 440); NOT the World Cup trophy (no figures, no globe) ---
const TROPHY = () => SV(320, 440, `<path d="M84 72 C18 66 16 176 100 186 M236 72 C302 66 304 176 220 186" fill="none" stroke="${K}" stroke-width="32" stroke-linecap="round"/>
  <path d="M84 72 C18 66 16 176 100 186 M236 72 C302 66 304 176 220 186" fill="none" stroke="${GOLD}" stroke-width="18" stroke-linecap="round"/>
  <path d="M64 40 H256 C256 150 214 206 160 214 C106 206 64 150 64 40 Z" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ell(160, 40, 96, 15)}" fill="${GOLDL}" stroke="${K}" stroke-width="6"/>
  <path d="M98 70 C98 130 116 170 140 188" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".55"/>
  <path d="${STAR(170, 112, 34)}" fill="#FFF3C4" stroke="${GOLDD}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(144, 210, 32, 60, 6)}" fill="${GOLDD}" stroke="${K}" stroke-width="6"/><path d="${ell(160, 276, 36, 14)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>
  <path d="M104 290 H216 L234 340 H86 Z" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(62, 338, 196, 86, 10)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${rr(112, 362, 96, 38, 6)}" fill="${GOLDL}" stroke="${K}" stroke-width="5"/>`);
// --- an angry speech bubble with "!!" (shapes, viewBox 280 x 220) and an anger mark (viewBox 100 x 100) ---
const ANGRY = (tailL = true) => SV(280, 220, `<path d="${tailL ? "M24 12 H256 Q270 12 270 26 V150 Q270 164 256 164 H96 L48 208 L60 164 H24 Q10 164 10 150 V26 Q10 12 24 12 Z" : "M24 12 H256 Q270 12 270 26 V150 Q270 164 256 164 H220 L232 208 L184 164 H24 Q10 164 10 150 V26 Q10 12 24 12 Z"}" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(102, 34, 30, 82, 15)} ${rr(150, 34, 30, 82, 15)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${circ(117, 138, 15)} ${circ(165, 138, 15)}" fill="${RED}" stroke="${K}" stroke-width="5"/>`);
const ANGER = () => SV(100, 100, [0, 90, 180, 270].map((r) => `<path d="M38 18 Q38 38 18 38" transform="rotate(${r} 50 50)" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M38 18 Q38 38 18 38" transform="rotate(${r} 50 50)" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`).join(""));
const BUBBLE = (p, x, y, s) => `      <div id="${p}" class="bub" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;">${SV(40, 40, `<path d="${circ(20, 20, 16)}" fill="#BFE8FF" fill-opacity=".25" stroke="#DFF4FF" stroke-width="4"/><path d="M12 16 Q14 10 20 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`)}</div>`;
// rising bubbles: one whole cycle per period, invisible at both ends of the cycle
const bubbleRise = (sel, t0, d, per0, dy, extra = "") => loopKF(sel, `{ y: [0, ${-dy}], opacity: [0, 1, 1, 0], scale: [0.7, 1, 1.1, 1.2] }`, t0, d, per0, extra);

// lid open helpers (left hinge: negative rotation; right hinge: positive)
const lidOpen = (p, at, side = "R", deg = 70) => `      gsap.set("#${p}-ld", { svgOrigin: "${side === "R" ? "280 104" : "20 104"}" });
      tl.to("#${p}-ld", { rotation: ${side === "R" ? deg : -deg}, y: -6, duration: 0.22, ease: "power2.out" }, ${at});`;
const shellUp = (p, at, d, dy = 120) => `      tl.to("#${p}-sh", { y: ${-dy}, duration: 0.3, ease: "power3.out" }, ${at});
${loopKF(`#${p}-sh`, `{ y: [${-dy}, ${-dy - 10}, ${-dy}] }`, f2(at + 0.3), f2(d - at - 0.4), 0.6)}`;

// ================= HOOK picture (frame 0 = thumbnail motif): the octopus in the aquarium above two transparent boxes with "?" signs,
// a football between them =================
const hookCss = (p) => `
   #${p}-ok{${abs(330, 760, 400, 420)}transform-origin:50% 100%;}
   #${p}-bl{${abs(100, 1020, 280, 280)}transform-origin:50% 100%;}
   #${p}-br{${abs(700, 1020, 280, 280)}transform-origin:50% 100%;}
   #${p}-ql{transform-origin:50% 50%;} #${p}-qr{transform-origin:50% 50%;}
   #${p}-ba{${abs(475, 1262, 130, 130)}transform-origin:50% 50%;}`;
const hookBody = (p) => `      <div id="${p}-ok" class="${p}-stk">${OCTO(p + "-ok")}</div>
      <div id="${p}-bl" class="${p}-stk">${BOX(p + "-bl")}</div>
      <div id="${p}-br" class="${p}-stk">${BOX(p + "-br")}</div>
${plate(p + "-ql", 175, 1300, 130, 120, "?", 96, `background:${CREAM};`, K)}
${plate(p + "-qr", 775, 1300, 130, 120, "?", 96, `background:${CREAM};`, K)}
      <div id="${p}-ba" class="${p}-stk">${BALL(p + "-ba")}</div>
${SPARKS(p, [[150, 880], [930, 880], [560, 1450]], 50)}`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${octoIdle(p + "-ok", t0, d, 5, ex)}
${loopKF(`#${p}-ok`, "{ y: [0, -14, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-bl`, "{ rotation: [0, -2, 0, 2, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-br`, "{ rotation: [0, 2, 0, -2, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-ba`, "{ y: [0, -12, 0], rotation: [0, 0, 0] }", t0, d, 0.65, ex)}
${twinkle(p, 3, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Krake ueber zwei durchsichtigen Boxen mit Fragezeichen-Schildern, Fussball", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}
${plateOut("#hook-ql", d)}
${plateOut("#hook-qr", d)}`, { kb: false }));
}

// ================= AQUA: a fish tank with water, sand, seaweed and the small octopus; bubbles rise; sign "OBERHAUSEN" (c02) =================
{
  const p = "aqua";
  const [s, d] = S(p);
  const TANK = SV(780, 520, `<path d="${rr(14, 40, 752, 466, 14)}" fill="#2E86C1"/>
    <path d="M14 96 Q110 80 200 96 T390 96 T580 96 T766 96 V40 H14 Z" fill="#6FC0F0" opacity=".45"/>
    <path d="M14 424 Q120 398 230 420 T450 414 T766 420 V492 Q766 506 752 506 H28 Q14 506 14 492 Z" fill="#E8C27A"/>
    <path d="${ell(120, 470, 16, 9)} ${ell(612, 478, 12, 7)} ${ell(680, 462, 9, 6)} ${ell(250, 486, 10, 6)}" fill="#C99A52"/>
    <path d="M90 440 C66 384 114 344 88 292 C68 252 102 222 96 186 M140 440 C130 400 160 370 146 330" fill="none" stroke="${LEAFD}" stroke-width="24" stroke-linecap="round"/>
    <path d="M90 440 C66 384 114 344 88 292 C68 252 102 222 96 186 M140 440 C130 400 160 370 146 330" fill="none" stroke="${LEAF}" stroke-width="12" stroke-linecap="round"/>
    <path d="M690 440 C714 390 668 350 692 300 C708 268 682 240 690 210" fill="none" stroke="${LEAFD}" stroke-width="24" stroke-linecap="round"/>
    <path d="M690 440 C714 390 668 350 692 300 C708 268 682 240 690 210" fill="none" stroke="${LEAF}" stroke-width="12" stroke-linecap="round"/>
    <path d="M560 440 Q600 380 650 440 Z" fill="#8C96B8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${nest(290, 206, 200, 210, 400, 420, OCTO("aqua-o"))}
    <path d="${rr(8, 34, 764, 478, 16)}" fill="none" stroke="${K}" stroke-width="8"/>
    <path d="M44 140 L104 100 M44 186 L150 116" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>
    <path d="${rr(0, 14, 780, 40, 10)}" fill="#34406E" stroke="${K}" stroke-width="7"/>`);
  const BUB = [[330, 1150, 34], [420, 1200, 26], [640, 1170, 30], [720, 1210, 22], [520, 1120, 24]];
  scenes.push(scene(p, "Aquarium mit Wasser, Sand, Wasserpflanzen und kleinem Kraken, Blasen steigen, Schild OBERHAUSEN", s, d,
    `#aqua-tk{${abs(150, 790, 780, 520)}transform-origin:50% 50%;}
     #aqua-sg{transform-origin:50% 50%;}
     .bub{position:absolute;}`,
    `      <div id="aqua-tk" class="aqua-stk">${TANK}</div>
${BUB.map(([x, y, sz], i) => BUBBLE(`aqua-u${i}`, x, y, sz)).join("\n")}
${plate("aqua-sg", 290, 1286, 500, 112, "OBERHAUSEN", 72, `background:${CREAM};`, K)}`,
    `${pop("#aqua-tk", 0, 0.85, 0.3)}
${octoIdle("aqua-o", 0.2, f2(d - 0.3), 6)}
${BUB.map((_, i) => `      gsap.set("#aqua-u${i}", { opacity: 0 });
${bubbleRise(`#aqua-u${i}`, f2(0.1 + i * 0.12), f2(d - 0.25 - i * 0.12), 0.9 + (i % 2) * 0.2, 280)}`).join("\n")}
${popWhole("#aqua-sg", 0.35, -4, -2)}
${plateOut("#aqua-sg", d)}`));
}

// ================= BOXEN: a water surface line; two empty transparent boxes sink into the water; bubbles; the octopus watches (c03) =================
{
  const p = "boxen";
  const [s, d] = S(p);
  const WS = SV(900, 70, `<path d="M0 35 Q56 15 112 35 T225 35 T337 35 T450 35 T562 35 T675 35 T787 35 T900 35" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M0 35 Q56 15 112 35 T225 35 T337 35 T450 35 T562 35 T675 35 T787 35 T900 35" fill="none" stroke="#7FD0FF" stroke-width="8" stroke-linecap="round"/>`);
  const BUB = [[200, 1120, 30], [380, 1150, 24], [690, 1120, 30], [860, 1140, 24], [300, 1180, 20], [780, 1180, 20]];
  scenes.push(scene(p, "Wasseroberflaeche, zwei leere durchsichtige Boxen sinken ins Wasser, Blasen, Krake schaut zu", s, d,
    `#boxen-ws{${abs(150, 780, 780, 70)}}
     #boxen-bl{${abs(150, 900, 300, 300)}transform-origin:50% 50%;}
     #boxen-br{${abs(630, 900, 300, 300)}transform-origin:50% 50%;}
     #boxen-ok{${abs(410, 1190, 220, 231)}transform-origin:50% 100%;}
     .bub{position:absolute;}`,
    `      <div id="boxen-ws">${WS}</div>
      <div id="boxen-ok" class="boxen-stk">${OCTO("boxen-ok")}</div>
      <div id="boxen-bl" class="boxen-stk">${BOX("boxen-bl", false)}</div>
      <div id="boxen-br" class="boxen-stk">${BOX("boxen-br", false)}</div>
${BUB.map(([x, y, sz], i) => BUBBLE(`boxen-u${i}`, x, y, sz)).join("\n")}`,
    `${loopKF("#boxen-ws", "{ x: [0, -20, 0, 20, 0] }", 0, d, 1.15)}
      tl.fromTo("#boxen-bl", { y: -110, rotation: -6 }, { y: 0, rotation: 0, duration: 0.6, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#boxen-br", { y: -110, rotation: 6 }, { y: 0, rotation: 0, duration: 0.6, ease: "power2.out", immediateRender: true }, 0.08);
${pop("#boxen-ok", 0, 0.8, 0.3)}
      tl.to(["#boxen-ok-pl", "#boxen-ok-pr"], { y: -10, duration: 0.3, ease: "power2.out" }, 0.1);
${octoIdle("boxen-ok", 0.3, f2(d - 0.4), 6)}
${loopKF("#boxen-bl", "{ y: [0, -8, 0] }", 0.7, f2(d - 0.8), 0.8)}
${loopKF("#boxen-br", "{ y: [0, 8, 0] }", 0.75, f2(d - 0.85), 0.8)}
${BUB.map((_, i) => `      gsap.set("#boxen-u${i}", { opacity: 0 });
${bubbleRise(`#boxen-u${i}`, f2(0.45 + i * 0.08), f2(d - 0.55 - i * 0.08), 0.8, 230)}`).join("\n")}`));
}

// ================= FUTTER: both boxes with a shell inside each; signs DEUTSCHLAND / GEGNER (text only) (c04) =================
{
  const p = "futter";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zwei Boxen mit je einer Muschel, Schilder DEUTSCHLAND und GEGNER (nur Text)", s, d,
    `#futter-bl{${abs(150, 790, 330, 330)}transform-origin:50% 100%;}
     #futter-br{${abs(620, 790, 330, 330)}transform-origin:50% 100%;}
     #futter-sl{transform-origin:50% 50%;} #futter-sr{transform-origin:50% 50%;}`,
    `      <div id="futter-bl" class="futter-stk">${BOX("futter-bl")}</div>
      <div id="futter-br" class="futter-stk">${BOX("futter-br")}</div>
${plate("futter-sl", 100, 1140, 520, 112, "DEUTSCHLAND", 72, `background:#fff;`, K)}
${plate("futter-sr", 650, 1140, 310, 112, "GEGNER", 72, `background:#fff;`, K)}
${SPARKS(p, [[315, 980], [785, 980]], 46)}`,
    `${pop("#futter-bl", 0, 0.85, 0.3)}
${pop("#futter-br", 0.04, 0.85, 0.3)}
      gsap.set(["#futter-bl-sh", "#futter-br-sh"], { transformOrigin: "50% 100%" });
      tl.fromTo("#futter-bl-sh", { scale: 0 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.2);
      tl.fromTo("#futter-br-sh", { scale: 0 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.35);
      tl.fromTo(["#futter-s0", "#futter-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.45);
${twinkle(p, 2, 0.45, f2(d - 0.55))}
${popWhole("#futter-sl", 0.6, -5, -2)}
${popWhole("#futter-sr", 0.75, 5, 2)}
${loopKF("#futter-bl", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 1.1)}
${loopKF("#futter-br", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 1.1)}
${plateOut("#futter-sl", d)}
${plateOut("#futter-sr", d)}`));
}

// ================= ZUERST: the octopus hovers between the two boxes and looks left and right; two "?" (c05) =================
{
  const p = "zuerst";
  const [s, d] = S(p);
  scenes.push(scene(p, "Krake schwebt zwischen zwei Boxen und schaut hin und her, Fragezeichen", s, d,
    `#zuerst-ok{${abs(340, 770, 400, 420)}transform-origin:50% 50%;}
     #zuerst-bl{${abs(100, 1080, 280, 280)}transform-origin:50% 100%;}
     #zuerst-br{${abs(700, 1080, 280, 280)}transform-origin:50% 100%;}
     #zuerst-q0{${abs(130, 830, 90, 126)}transform-origin:50% 100%;}
     #zuerst-q1{${abs(860, 830, 90, 126)}transform-origin:50% 100%;}`,
    `      <div id="zuerst-ok" class="zuerst-stk">${OCTO("zuerst-ok")}</div>
      <div id="zuerst-bl" class="zuerst-stk">${BOX("zuerst-bl")}</div>
      <div id="zuerst-br" class="zuerst-stk">${BOX("zuerst-br")}</div>
      <div id="zuerst-q0" class="zuerst-stk">${QM()}</div>
      <div id="zuerst-q1" class="zuerst-stk">${QM("#fff")}</div>`,
    `${pop("#zuerst-ok", 0, 0.85, 0.3)}
${pop("#zuerst-bl", 0, 0.85, 0.3)}
${pop("#zuerst-br", 0.04, 0.85, 0.3)}
${popWhole("#zuerst-q0", 0.3, -20, -8)}
${popWhole("#zuerst-q1", 0.45, 20, 8)}
      tl.to("#zuerst-ok", { keyframes: { x: [0, -40, 0, 40, 0] }, duration: 1.8, ease: "sine.inOut" }, 0.3);
      tl.to(["#zuerst-ok-pl", "#zuerst-ok-pr"], { keyframes: { x: [0, -12, 0, 12, 0] }, duration: 1.8, ease: "sine.inOut" }, 0.3);
${octoIdle("zuerst-ok", 0.1, f2(d - 0.2), 6)}
${loopKF("#zuerst-q0", "{ rotation: [-8, -16, -8] }", 0.6, f2(d - 0.7), 0.6)}
${loopKF("#zuerst-q1", "{ rotation: [8, 16, 8] }", 0.7, f2(d - 0.8), 0.6)}`));
}

// ================= TIPP: the octopus leans to the box; its lid flips open, the shell rises out; a green tick (c06) =================
{
  const p = "tipp";
  const [s, d] = S(p);
  scenes.push(scene(p, "Krake neigt sich zur Box, Deckel klappt auf, Muschel steigt heraus, gruener Haken", s, d,
    `#tipp-ok{${abs(100, 800, 380, 399)}transform-origin:50% 100%;}
     #tipp-bx{${abs(520, 900, 360, 360)}transform-origin:50% 100%;}
     #tipp-ck{${abs(630, 1120, 170, 142)}transform-origin:50% 50%;}`,
    `      <div id="tipp-ok" class="tipp-stk">${OCTO("tipp-ok")}</div>
      <div id="tipp-bx" class="tipp-stk">${BOX("tipp-bx")}</div>
      <div id="tipp-ck" class="tipp-stk">${CHECK()}</div>`,
    `${pop("#tipp-ok", 0, 0.85, 0.3)}
${pop("#tipp-bx", 0.03, 0.85, 0.3)}
      tl.to("#tipp-ok", { rotation: 9, x: 30, duration: 0.3, ease: "power2.out" }, 0.3);
      tl.to(["#tipp-ok-pl", "#tipp-ok-pr"], { x: 12, y: 6, duration: 0.25, ease: "power2.out" }, 0.15);
${octoIdle("tipp-ok", 0.1, f2(d - 0.2), 6)}
${lidOpen("tipp-bx", 0.45, "R", 70)}
${shellUp("tipp-bx", 0.6, d, 120)}
${popWhole("#tipp-ck", 0.75, -10, 0)}
${loopKF("#tipp-ck", "{ scale: [1, 1.08, 1] }", 1.0, f2(d - 1.1), 0.5)}`));
}

// ================= SIEBEN: a tally board with 7 empty squares; a football rolls in (c07) =================
{
  const p = "sieben";
  const [s, d] = S(p);
  const cen = tallyBox(7);
  scenes.push(scene(p, "Strichliste mit 7 leeren Feldern, Fussball rollt herein", s, d,
    `#sieben-tb{${abs(170, 780, 740, 560)}transform-origin:50% 50%;}
     #sieben-ba{${abs(140, 1250, 120, 120)}transform-origin:50% 50%;}`,
    `      <div id="sieben-tb" class="sieben-stk">${TALLY("sieben-tb", 7, false)}</div>
      <div id="sieben-ba" class="sieben-stk">${BALL("sieben-ba")}</div>`,
    `${pop("#sieben-tb", 0, 0.85, 0.3, -3)}
${cen.map((o, i) => `      gsap.set("#sieben-tb-q${i}", { svgOrigin: "${o.replace(/px/g, "")}" });
      tl.fromTo("#sieben-tb-q${i}", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.09)});`).join("\n")}
      tl.fromTo("#sieben-ba", { x: -30, rotation: -200, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.1);
${loopKF("#sieben-ba", "{ y: [0, -14, 0] }", 0.7, f2(d - 0.8), 0.5)}
${loopKF("#sieben-tb", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.4, f2(d - 0.5), 1.2)}`));
}

// ================= RICHTIG: the same kind of board; 7 green ticks fill one after another; the small octopus cheers (c08) =================
{
  const p = "richtig";
  const [s, d] = S(p);
  const cen = tallyBox(7);
  scenes.push(scene(p, "Strichliste: 7 gruene Haken fuellen sich nacheinander, kleiner Krake jubelt", s, d,
    `#richtig-tb{${abs(170, 780, 740, 560)}transform-origin:50% 50%;}
     #richtig-ok{${abs(115, 1140, 240, 252)}transform-origin:50% 100%;}`,
    `      <div id="richtig-tb" class="richtig-stk">${TALLY("richtig-tb", 7, false)}</div>
      <div id="richtig-ok" class="richtig-stk">${OCTO("richtig-ok")}</div>
${SPARKS(p, [[930, 800], [140, 1000]], 48)}`,
    `${pop("#richtig-tb", 0, 0.9, 0.25, 2)}
${pop("#richtig-ok", 0, 0.8, 0.3, 0, 30)}
${cen.map((o, i) => `      gsap.set("#richtig-tb-k${i}", { svgOrigin: "${o.replace(/px/g, "")}" });
      tl.fromTo("#richtig-tb-k${i}", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.14, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.14)});`).join("\n")}
${octoIdle("richtig-ok", 0.1, f2(d - 0.2), 12)}
${loopKF("#richtig-ok", "{ y: [0, -24, 0] }", 0.3, f2(d - 0.4), 0.45)}
      tl.fromTo(["#richtig-s0", "#richtig-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 1.1);
${twinkle(p, 2, 1.1, f2(d - 1.2))}`));
}

// ================= HALB: boxes DEUTSCHLAND / SPANIEN; the octopus opens the SPANIEN box; tick (c09) =================
{
  const p = "halb";
  const [s, d] = S(p);
  scenes.push(scene(p, "Boxen DEUTSCHLAND und SPANIEN (nur Text), Krake oeffnet SPANIEN, Haken", s, d,
    `#halb-ok{${abs(400, 760, 280, 294)}transform-origin:50% 100%;}
     #halb-bl{${abs(140, 960, 320, 320)}transform-origin:50% 100%;}
     #halb-br{${abs(620, 960, 320, 320)}transform-origin:50% 100%;}
     #halb-ck{${abs(700, 1110, 160, 133)}transform-origin:50% 50%;}
     #halb-sl{transform-origin:50% 50%;} #halb-sr{transform-origin:50% 50%;}`,
    `      <div id="halb-ok" class="halb-stk">${OCTO("halb-ok")}</div>
      <div id="halb-bl" class="halb-stk">${BOX("halb-bl")}</div>
      <div id="halb-br" class="halb-stk">${BOX("halb-br")}</div>
${plate("halb-sl", 100, 1290, 520, 110, "DEUTSCHLAND", 72, `background:#fff;`, K)}
${plate("halb-sr", 630, 1290, 340, 110, "SPANIEN", 72, `background:#fff;`, K)}
      <div id="halb-ck" class="halb-stk">${CHECK()}</div>`,
    `${pop("#halb-ok", 0, 0.85, 0.3, 0, -20)}
${pop("#halb-bl", 0, 0.85, 0.3)}
${pop("#halb-br", 0.04, 0.85, 0.3)}
${popWhole("#halb-sl", 0.05, -4, -2)}
${popWhole("#halb-sr", 0.1, 4, 2)}
      tl.to("#halb-ok", { rotation: 10, x: 40, duration: 0.3, ease: "power2.out" }, 0.3);
      tl.to(["#halb-ok-pl", "#halb-ok-pr"], { x: 12, y: 8, duration: 0.25, ease: "power2.out" }, 0.2);
${octoIdle("halb-ok", 0.1, f2(d - 0.2), 6)}
${lidOpen("halb-br", 0.5, "R", 70)}
${shellUp("halb-br", 0.62, d, 110)}
${popWhole("#halb-ck", 0.8, -10, 0)}
${plateOut("#halb-sl", d)}
${plateOut("#halb-sr", d)}`));
}

// ================= SAUER: angry speech bubbles with "!!" and anger marks pop up; the octopus ducks, sweat drop, eyes stay open (c10) =================
{
  const p = "sauer";
  const [s, d] = S(p);
  const DROP = SV(50, 70, `<path d="M25 4 Q44 34 40 50 Q34 66 25 66 Q16 66 10 50 Q6 34 25 4 Z" fill="#9FD3FF" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "Wuetende Sprechblasen mit !! und Aerger-Zeichen, Krake duckt sich, Schweisstropfen", s, d,
    `#sauer-b0{${abs(125, 790, 280, 220)}transform-origin:30% 100%;}
     #sauer-b1{${abs(670, 790, 280, 220)}transform-origin:70% 100%;}
     #sauer-b2{${abs(135, 1130, 270, 212)}transform-origin:30% 100%;}
     #sauer-a0{${abs(470, 790, 90, 90)}transform-origin:50% 50%;}
     #sauer-a1{${abs(850, 1080, 90, 90)}transform-origin:50% 50%;}
     #sauer-ok{${abs(400, 980, 360, 378)}transform-origin:50% 100%;}
     #sauer-sw{${abs(720, 990, 50, 70)}transform-origin:50% 0%;}`,
    `      <div id="sauer-ok" class="sauer-stk">${OCTO("sauer-ok")}</div>
      <div id="sauer-sw" class="sauer-stk">${DROP}</div>
      <div id="sauer-b0" class="sauer-stk">${ANGRY(false)}</div>
      <div id="sauer-b1" class="sauer-stk">${ANGRY(true)}</div>
      <div id="sauer-b2" class="sauer-stk">${ANGRY(false)}</div>
      <div id="sauer-a0" class="sauer-stk">${ANGER()}</div>
      <div id="sauer-a1" class="sauer-stk">${ANGER()}</div>`,
    `${pop("#sauer-ok", 0, 0.9, 0.25)}
${popWhole("#sauer-b0", 0.05, -10, -4)}
${popWhole("#sauer-b1", 0.2, 10, 4)}
${popWhole("#sauer-b2", 0.35, -8, -3)}
${popWhole("#sauer-a0", 0.3)}
${popWhole("#sauer-a1", 0.45)}
      // ducks: squashes down, looks up, small "o" mouth - eyes stay wide open
      tl.to("#sauer-ok", { scaleY: 0.8, scaleX: 1.08, duration: 0.25, ease: "power2.out" }, 0.3);
      tl.to(["#sauer-ok-pl", "#sauer-ok-pr"], { y: -12, duration: 0.2, ease: "power2.out" }, 0.3);
      tl.to("#sauer-ok-ms", { opacity: 0, duration: 0.1 }, 0.3); tl.to("#sauer-ok-mo", { opacity: 1, duration: 0.1 }, 0.3);
${octoIdle("sauer-ok", 0.1, f2(d - 0.2), 4)}
      gsap.set("#sauer-sw", { opacity: 0 });
      tl.fromTo("#sauer-sw", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, 0.5);
${loopKF("#sauer-sw", "{ y: [0, 18, 0] }", 0.75, f2(d - 0.85), 0.7)}
${loopKF("#sauer-b0", "{ rotation: [-4, -8, -4, 0, -4] }", 0.35, f2(d - 0.45), 0.5)}
${loopKF("#sauer-b1", "{ rotation: [4, 8, 4, 0, 4] }", 0.45, f2(d - 0.55), 0.5)}
${loopKF("#sauer-b2", "{ rotation: [-3, -7, -3, 1, -3] }", 0.6, f2(d - 0.7), 0.5)}
${loopKF("#sauer-a0", "{ scale: [1, 1.2, 1] }", 0.55, f2(d - 0.65), 0.4)}
${loopKF("#sauer-a1", "{ scale: [1, 1.2, 1] }", 0.7, f2(d - 0.8), 0.4)}`));
}

// ================= FINALE: two soft spotlights; a big box "SPANIEN"; the octopus opens it; a football rolls in; tick (c11) =================
{
  const p = "finale";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosse Box SPANIEN (nur Text), Krake oeffnet sie, Fussball rollt, Haken", s, d,
    `     #finale-ok{${abs(90, 860, 300, 315)}transform-origin:50% 100%;}
     #finale-bx{${abs(380, 860, 340, 340)}transform-origin:50% 100%;}
     #finale-sg{transform-origin:50% 50%;}
     #finale-ba{${abs(145, 1340, 120, 120)}transform-origin:50% 50%;}
     #finale-ck{${abs(760, 930, 150, 125)}transform-origin:50% 50%;}`,
    `      <div id="finale-ok" class="finale-stk">${OCTO("finale-ok")}</div>
      <div id="finale-bx" class="finale-stk">${BOX("finale-bx")}</div>
${plate("finale-sg", 380, 1215, 340, 110, "SPANIEN", 72, `background:#fff;`, K)}
      <div id="finale-ba" class="finale-stk">${BALL("finale-ba")}</div>
      <div id="finale-ck" class="finale-stk">${CHECK()}</div>`,
    `${pop("#finale-ok", 0, 0.85, 0.3)}
${pop("#finale-bx", 0.03, 0.85, 0.3)}
${popWhole("#finale-sg", 0.1, -4, -2)}
      tl.to("#finale-ok", { rotation: 9, x: 30, duration: 0.3, ease: "power2.out" }, 0.3);
      tl.to(["#finale-ok-pl", "#finale-ok-pr"], { x: 12, y: 4, duration: 0.25, ease: "power2.out" }, 0.2);
${octoIdle("finale-ok", 0.1, f2(d - 0.2), 6)}
${lidOpen("finale-bx", 0.55, "R", 70)}
${shellUp("finale-bx", 0.68, d, 115)}
${popWhole("#finale-ck", 0.85, 10, 0)}
      tl.fromTo("#finale-ba", { x: 200, rotation: 0, opacity: 0 }, { x: 0, rotation: -300, opacity: 1, duration: 0.9, ease: "power2.out", immediateRender: true }, 0.2);
${loopKF("#finale-ba", "{ y: [0, -10, 0] }", 1.1, f2(d - 1.2), 0.5)}
${plateOut("#finale-sg", d)}`));
}

// ================= WELT: a generic gold cup trophy (two handles, plinth); sign "SPANIEN"; confetti falls; stars (c12) =================
{
  const p = "welt";
  const [s, d] = S(p);
  const RC = mulberry32(30), CC = [YEL, RED, "#3FA7FF", GREEN, "#fff", "#FF8AD8"];
  const CF = Array.from({ length: 12 }, (_, i) => [110 + i * 72 + RC() * 30, 780 + RC() * 80, CC[i % CC.length], RC()]);
  scenes.push(scene(p, "Generischer Goldpokal mit zwei Henkeln, Schild SPANIEN, Konfetti, Sterne", s, d,
    `#welt-tr{${abs(370, 790, 340, 468)}transform-origin:50% 100%;}
     #welt-sg{transform-origin:50% 50%;}
     .welt-cf{position:absolute;width:24px;height:38px;}`,
    `      <div id="welt-tr" class="welt-stk">${TROPHY()}</div>
${plate("welt-sg", 370, 1270, 340, 110, "SPANIEN", 72, `background:#fff;`, K)}
${CF.map(([x, y, c], i) => `      <div id="welt-c${i}" class="welt-cf" style="left:${f1(x)}px;top:${f1(y)}px;">${SV(24, 38, `<path d="${rr(3, 3, 18, 32, 4)}" fill="${c}" stroke="${K}" stroke-width="4"/>`)}</div>`).join("\n")}
${SPARKS(p, [[300, 860], [790, 860], [270, 1150], [820, 1160]], 52)}`,
    `${pop("#welt-tr", 0, 0.8, 0.3, 0, -24)}
${popWhole("#welt-sg", 0.15, -4, 0)}
${CF.map(([, , , r], i) => `      tl.fromTo("#welt-c${i}", { y: 0, rotation: ${Math.round(r * 90)} }, { y: ${Math.round(400 + r * 80)}, rotation: ${Math.round(r * 90 + (i % 2 ? 300 : -300))}, duration: ${f2(1.2 + r * 0.3)}, ease: "power1.in", immediateRender: true }, ${f2(0.2 + (i % 4) * 0.08)});
      tl.to("#welt-c${i}", { opacity: 0, duration: 0.15 }, ${f2(0.2 + (i % 4) * 0.08 + 1.05 + r * 0.3)});`).join("\n")}
      tl.fromTo([${[0, 1, 2, 3].map((i) => `"#welt-s${i}"`).join(", ")}], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.3);
${twinkle(p, 4, 0.3, f2(d - 0.4))}
${loopKF("#welt-tr", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.8)}
${plateOut("#welt-sg", d)}`));
}

// ================= ACHT: the tally board with 8 squares, 7 ticks; the 8th tick pops; a gold rosette (c13) =================
{
  const p = "acht";
  const [s, d] = S(p);
  const cen = tallyBox(8);
  const ROS = SV(150, 200, `<path d="M50 100 L30 196 L58 178 L72 200 L80 110 Z M100 100 L120 196 L92 178 L78 200 L70 110 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${STAR(75, 72, 68)}" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(75, 74, 30)}" fill="${GOLDL}" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "Strichliste mit 8 Feldern, der 8. Haken springt dazu, goldene Rosette", s, d,
    `#acht-tb{${abs(170, 780, 740, 560)}transform-origin:50% 50%;}
     #acht-md{${abs(770, 800, 120, 160)}transform-origin:50% 0%;}`,
    `      <div id="acht-tb" class="acht-stk">${TALLY("acht-tb", 8, true)}</div>
      <div id="acht-md" class="acht-stk">${ROS}</div>
${SPARKS(p, [[150, 820], [940, 820], [140, 1330]], 50)}`,
    `${pop("#acht-tb", 0, 0.85, 0.3, 3)}
      gsap.set("#acht-tb-k7", { svgOrigin: "${cen[7].replace(/px/g, "")}" });
      tl.fromTo("#acht-tb-k7", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0.35);
${popWhole("#acht-md", 0.55, 20, 0)}
${loopKF("#acht-md", "{ rotation: [0, 6, 0, -6, 0] }", 0.8, f2(d - 0.9), 0.9)}
      tl.fromTo(["#acht-s0", "#acht-s1", "#acht-s2"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}
${loopKF("#acht-tb", "{ scale: [1, 1.015, 1] }", 0.6, f2(d - 0.7), 0.8)}`));
}

// ================= ENGL: boxes DEUTSCHLAND / ENGLAND (text only); the octopus below opens the DEUTSCHLAND box; tick (c14) =================
{
  const p = "engl";
  const [s, d] = S(p);
  scenes.push(scene(p, "Boxen DEUTSCHLAND und ENGLAND (nur Text), Krake oeffnet DEUTSCHLAND, Haken", s, d,
    `#engl-bl{${abs(150, 790, 300, 300)}transform-origin:50% 100%;}
     #engl-br{${abs(630, 790, 300, 300)}transform-origin:50% 100%;}
     #engl-ok{${abs(420, 1190, 220, 231)}transform-origin:50% 100%;}
     #engl-ck{${abs(225, 950, 150, 125)}transform-origin:50% 50%;}
     #engl-sl{transform-origin:50% 50%;} #engl-sr{transform-origin:50% 50%;}`,
    `      <div id="engl-bl" class="engl-stk">${BOX("engl-bl")}</div>
      <div id="engl-br" class="engl-stk">${BOX("engl-br")}</div>
${plate("engl-sl", 100, 1095, 520, 110, "DEUTSCHLAND", 72, `background:#fff;`, K)}
${plate("engl-sr", 620, 1095, 350, 110, "ENGLAND", 72, `background:#fff;`, K)}
      <div id="engl-ok" class="engl-stk">${OCTO("engl-ok")}</div>
      <div id="engl-ck" class="engl-stk">${CHECK()}</div>`,
    `${pop("#engl-bl", 0, 0.85, 0.3)}
${pop("#engl-br", 0.04, 0.85, 0.3)}
${popWhole("#engl-sl", 0.05, -4, -2)}
${popWhole("#engl-sr", 0.1, 4, 2)}
${pop("#engl-ok", 0, 0.8, 0.3, 0, 30)}
      tl.to("#engl-ok", { rotation: -10, x: -20, duration: 0.3, ease: "power2.out" }, 0.3);
      tl.to(["#engl-ok-pl", "#engl-ok-pr"], { x: -12, y: -10, duration: 0.25, ease: "power2.out" }, 0.2);
${octoIdle("engl-ok", 0.1, f2(d - 0.2), 8)}
${lidOpen("engl-bl", 0.5, "L", 55)}
${shellUp("engl-bl", 0.62, d, 105)}
${popWhole("#engl-ck", 0.8, -10, 0)}
${plateOut("#engl-sl", d)}
${plateOut("#engl-sr", d)}`));
}

// ================= POINTE: an open passport (photo of the octopus, "PAUL"); a rubber stamp comes down: "GEBOREN: ENGLAND"; a jolt (c15) =================
{
  const p = "pointe";
  const [s, d] = S(p);
  const PASS = SV(860, 520, `<path d="${rr(4, 14, 852, 500, 26)}" fill="#7A2436" stroke="${K}" stroke-width="7"/>
    <path d="${rr(30, 34, 396, 456, 10)} ${rr(434, 34, 396, 456, 10)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>
    <path d="${[110, 170, 230, 290, 350, 410].map((y) => `M50 ${y} Q130 ${y - 12} 210 ${y} T400 ${y} M454 ${y} Q534 ${y - 12} 614 ${y} T810 ${y}`).join(" ")}" fill="none" stroke="#E9DCC0" stroke-width="4"/>
    <path d="M430 40 V484" stroke="#C9B48A" stroke-width="6"/>
    <path d="${rr(70, 70, 210, 236, 10)}" fill="#BFE3F5" stroke="${K}" stroke-width="5"/>
    ${nest(80, 84, 190, 200, 400, 420, OCTO("pointe-o"))}
    <path d="${rr(300, 90, 100, 16, 8)} ${rr(300, 124, 80, 16, 8)} ${rr(300, 158, 100, 16, 8)}" fill="${GREYL}"/>`);
  const TOOL = SV(200, 240, `<path d="${ell(100, 36, 44, 30)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${rr(84, 56, 32, 90, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(20, 140, 160, 56, 12)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${rr(28, 194, 144, 28, 6)}" fill="${STAMPR}" stroke="${K}" stroke-width="6"/>`);
  scenes.push(scene(p, "Offener Reisepass mit Krakenfoto und PAUL, Stempel kommt runter: GESCHLÜPFT: ENGLAND", s, d,
    `#pointe-pp{${abs(110, 840, 860, 520)}transform-origin:50% 50%;}
     #pointe-nm{transform-origin:50% 50%;}
     #pointe-st{transform-origin:50% 50%;}
     #pointe-tl{${abs(650, 740, 200, 240)}transform-origin:50% 100%;}`,
    `      <div id="pointe-pp" class="pointe-stk">${PASS}</div>
${plate("pointe-nm", 190, 1170, 210, 100, "PAUL", 72, `background:#fff;`, K)}
${plate("pointe-st", 485, 980, 470, 200, "GESCHLÜPFT:|ENGLAND", 72, `background:rgba(255,248,236,.92);border-color:${STAMPR};`, STAMPR)}
      <div id="pointe-tl" class="pointe-stk">${TOOL}</div>
${SPARKS(p, [[170, 820], [560, 1420]], 50)}`,
    `${pop("#pointe-pp", 0, 0.85, 0.3)}
${popWhole("#pointe-nm", 0.08, -4, -2)}
${octoIdle("pointe-o", 0.2, f2(d - 0.3), 5)}
      gsap.set("#pointe-st", { opacity: 0 });
      // the stamp comes down onto the right page (0.25-0.4), presses, the jolt; lifts off to the upper right and is gone by 0.75
      tl.fromTo("#pointe-tl", { y: -10, x: 60, opacity: 1 }, { y: 150, x: 0, duration: 0.15, ease: "power3.in", immediateRender: true }, 0.2);
      tl.to("#pointe-tl", { scaleY: 0.9, duration: 0.06, ease: "none" }, 0.35);
      tl.set("#pointe-st", { opacity: 1, scale: 1.04, rotation: -6 }, 0.38);
      tl.to("#pointe-st", { scale: 1, duration: 0.15, ease: "power2.out" }, 0.38);
      tl.to("#pointe-tl", { y: 0, x: 120, scaleY: 1, opacity: 0, duration: 0.3, ease: "power2.out" }, 0.45);
      tl.to("#pointe-out", { keyframes: { x: [0, -12, 11, -8, 5, 0], rotation: [0, -1.2, 1, -0.6, 0.3, 0] }, duration: 0.42, ease: "none" }, 0.36);
      tl.fromTo(["#pointe-s0", "#pointe-s1"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 0.45);
${twinkle(p, 2, 0.45, f2(d - 0.55))}
${loopKF("#pointe-st", "{ scale: [1, 1.03, 1] }", 0.8, f2(d - 1.2), 0.6)}
${plateOut("#pointe-nm", d)}
${plateOut("#pointe-st", d)}`));
}

// ================= FRAGE + loop: the octopus waves with one arm, a comment bubble, two "?"; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const BUB = SV(320, 250, `<path d="M26 12 H294 Q310 12 310 28 V164 Q310 180 294 180 H120 L64 236 L76 180 H26 Q10 180 10 164 V28 Q10 12 26 12 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M44 56 H270 M44 96 H240 M44 136 H190" stroke="${GREYL}" stroke-width="14" stroke-linecap="round"/><path d="M250 128 C250 114 270 112 272 126 C274 112 294 114 294 128 C294 144 272 154 272 160 C272 154 250 144 250 128 Z" fill="${RED}" stroke="${K}" stroke-width="5"/>`);
  const hookIds = [`#${p}-ok`, `#${p}-bl`, `#${p}-br`, `#${p}-ql`, `#${p}-qr`, `#${p}-ba`, `#${p}-s0`, `#${p}-s1`, `#${p}-s2`];
  scenes.push(scene(p, "Krake winkt mit einem Arm, Kommentarblase, Fragezeichen; Loop zum Hook-Bild", s, d, hookCss(p) + `
     #frage-wk{${abs(560, 790, 380, 399)}transform-origin:50% 100%;}
     #frage-cb{${abs(130, 820, 320, 250)}transform-origin:20% 100%;}
     #frage-q0{${abs(300, 1120, 110, 154)}transform-origin:50% 100%;}
     #frage-q1{${abs(170, 1180, 80, 112)}transform-origin:50% 100%;}`,
    hookBody(p) + `
      <div id="frage-wk" class="frage-stk">${OCTO("frage-wk")}</div>
      <div id="frage-cb" class="frage-stk">${BUB}</div>
      <div id="frage-q0" class="frage-stk">${QM()}</div>
      <div id="frage-q1" class="frage-stk">${QM("#fff")}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-wk", 0, 0.85, 0.3)}
${popWhole("#frage-cb", 0.05, -10, 0)}
${popWhole("#frage-q0", 0.3, -15, 0)}
${popWhole("#frage-q1", 0.45, 15, 0)}
${octoIdle("frage-wk", 0.1, f2(LOOP - 0.2), 5, "", [4])}
      // its outer right arm waves (up and back down) over whole periods
      gsap.set("#frage-wk-t4", { svgOrigin: "${TROOT[4]}" });
${loopKF("#frage-wk-t4", "{ rotation: [0, -34, -10, -34, 0] }", 0.25, f2(LOOP - 0.35), 1.0)}
${loopKF("#frage-wk", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(LOOP - 0.4), 1.0)}
${loopKF("#frage-q0", "{ y: [0, -12, 0] }", 0.6, f2(LOOP - 0.7), 0.7)}
${loopKF("#frage-q1", "{ y: [0, -10, 0] }", 0.7, f2(LOOP - 0.8), 0.6)}
${loopKF("#frage-cb", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
      // loop (${LOOP}): hard switch in one frame - octopus, bubble and "?" gone, hook picture in its frame-0 pose
      tl.set(["#frage-wk", "#frage-cb", "#frage-q0", "#frage-q1"], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit,
// "Februar 1637", stay together). "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption
// word (not in the 6-word limit), but its words count for the reading time.
// Fixed word gap: ONE source - every word box has GAPW/2 margins (each word is an inline-block, no text spaces between word boxes;
// "~" is a box of exactly GAPW). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
const HOOKW = ["#2010", "/", "Ein", "*KRAKE", "/", "tippt", "die", "WM?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Paul", "lebt", "in", "einem", "/", "*AQUARIUM."] },
  { id: "c03", words: ["Vor", "jedem", "Spiel:", "/", "zwei", "*BOXEN."] },
  { id: "c04", words: ["In", "jeder:", "Futter", "/", "und", "ein", "*LAND."] },
  { id: "c05", words: ["Welche", "Box", "öffnet", "/", "er", "*ZUERST?"] },
  { id: "c06", words: ["Das", "ist", "sein", "/", "*TIPP!"] },
  { id: "c07", words: ["Deutschland", "spielt", "/", "*7", "WM-Spiele."] },
  { id: "c08", words: ["Paul", "liegt", "immer", "/", "*RICHTIG!"] },
  { id: "c09", words: ["Im", "Halbfinale:", "/", "*SPANIEN!"] },
  { id: "c10", words: ["Manche", "Fans", "sind", "/", "richtig", "*SAUER."] },
  { id: "c11", words: ["Im", "Finale", "tippt", "er", "/", "*SPANIEN."] },
  { id: "c12", words: ["*SPANIEN", "/", "wird", "Weltmeister!"] },
  { id: "c13", words: ["Bei", "der", "WM:", "/", "*8~von~8!"] },
  { id: "c14", words: ["Und", "gegen", "/", "England?", "/", "*{130}DEUTSCHLAND!"] },
  { id: "c15", words: ["Dabei", "kam", "Paul", "aus", "/", "!ENGLAND!"], shake: "y" },
  { id: "c16", words: ["Wer", "tippt", "die", "/", "nächste", "*WM?"], hard: true },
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
const PT = +(process.env.PT || 192); // punchline size: the largest type in the film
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
