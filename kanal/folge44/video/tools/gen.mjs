// Generator for Folge 44 "Ein Hund und der Klettverschluss" (Staffel 5): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-43 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole, name plates stay until the cut (they leave with the picture),
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is visible in
// its first frame, the first word of every caption comes ~2 frames before its cut, the old one is gone just before.
// New in Folge 44 (all own flat drawings): Swiss mountains with fir forest, a hiking trail, a shaggy friendly cartoon dog, burdock bushes
// and round burrs with tiny hooks, the inventor ONLY as a silhouette with a hat and a hiking stick (no portrait), a trouser leg with burrs,
// a microscope with a zoom circle on hooks and loops, a workshop with fabric lengths and flying calendar sheets (blank, no numbers), a nylon
// roll with hook and loop tape, a patent certificate with a star seal (no coat of arms), a burr that turns into hook-and-loop tape and a
// shoe with a hook-and-loop strap (no brand, no logo). The dog is never in danger: burrs are only in its fur and are plucked off gently.
// Klotz gag: at "KLETTEN!" a burr flies onto the side of his head (above where an ear would be, never over his eyes) and sticks; he plucks
// it off with his visible hand and flicks it behind him; at the punchline he holds two hook-and-loop strips in his hands and claps them
// together above his head; before the loop the strips fall behind him out of the picture (never in front of his face or feet).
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
const SIL = "#262E5C", SILD = "#1A2046", SILL = "#4A5590";                                   // the inventor: silhouette only
const FUR = "#E2B878", FURD = "#B88A4E", FURL = "#F6DCA8", EAR = "#8A5A30", EARD = "#6A4022", NOSE = "#2A1A14", TONG = "#FF7A9A"; // the dog
const BUR = "#9C8A36", BURD = "#6A5A20", BURL = "#E0C870", BURH = "#4A3E14", BURP = "#B06AC8";                // burrs (purple tuft)
const LEAF = "#4FA84E", LEAFD = "#2E7A34", LEAFL = "#7ACB6A", FIR = "#2E6A48", FIRD = "#1E4E34", FIRL = "#4A8A5E";
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18", PAPER = "#F6EEDC", PAPERD = "#D8CBAE";
const PARCH = "#F4E2B8", PARCHD = "#D9BE84", PARCHL = "#FFF3D6", WAX = "#D2343A", WAXD = "#8E1A22", WAXL = "#F0646A";
const BRASS = "#D9A63A", BRASSD = "#A8761E", BRASSL = "#F2CC6A", IRON = "#3A4058", IROND = "#262A3C", IRONL = "#5A6280";
const TROU = "#3E4A6E", TROUD = "#2A3352", BOOT = "#7A4A26", BOOTD = "#54301A";
const HOOKC = "#3FA86A", HOOKD = "#25784A", LOOPC = "#E8E4F0", LOOPD = "#B8B2CC", TAPEB = "#4A7AD0", TAPEBD = "#2E56A0";
const GREY = "#AEB6C8", GREYD = "#727C94", GOLDB = "#F2C14E", GOLDD = "#B8862A", GOLDL = "#FFE08A";
const GREEN = "#3FD17A", GREEND = "#22A055", BLUE = "#5BC8FF", PINK = "#FF6FA8", ORANGE = "#FF9A2E", TEAL = "#3ABAB0";
const SHOE = "#F4F6FA", SHOED = "#C8CEDC", SOLE = "#E8574A", SOLED = "#B0362C";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.7], ["c02", 2.3], ["c03", 2.7], ["c04", 2.3], ["c05", 2.3], ["c06", 2.7], ["c07", 2.0], ["c08", 2.0], ["c09", 2.7],
  ["c10", 2.7], ["c11", 1.8], ["c12", 2.7], ["c13", 1.7], ["c14", 2.8], ["c15", 2.0], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, mestral: C.c02, wandern: C.c03, kletten: C.c04, hose: C.c05, warum: C.c06, mikro: C.c07, haken: C.c08, schlaufe: C.c09,
  idee: C.c10, werk: C.c11, nylon: C.c12, patent: C.c13, klett: C.c14, hund: C.c15, frage: [C.c16[0], DUR],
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
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit,
// "Februar 1637", stay together). "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption
// word (not in the 6-word limit), but its words count for the reading time.
// Fixed word gap: ONE source - every word box has GAPW/2 margins (each word is an inline-block, no text spaces between word boxes;
// "~" is a box of exactly GAPW). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// "[X]" inside a word: only X is a yellow keyword (Lilita 140 px), the rest of the word stays body text ("[RADAR]-Geräte.").
const NB = "\u00A0"; // a no-break space inside ONE word box (punctuation that belongs to the word)
const NN = "\u202F"; // a narrow no-break space between a number and its unit (one word box)
const HOOKW = ["#1941", "/", "Ein", "*HUND", "/", "brachte", "uns", "den", "/", "*{92}KLETTVERSCHLUSS?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["{84}Schweizer", "{84}Ingenieur", "/", "*{92}GEORGE~DE~MESTRAL."] },
  { id: "c03", words: ["Er", "geht", "mit", "/", "seinem", "Hund", "/", "*WANDERN."] },
  { id: "c04", words: ["Danach:", "Das", "Fell", "/", "voller", "*KLETTEN!"] },
  { id: "c05", words: ["Und", "an", "der", "Hose", "/", "*AUCH!"] },
  { id: "c06", words: ["Er", "fragt:", "/", "*WARUM", "halten", "/", "die", "so?"] },
  { id: "c07", words: ["Er", "schaut", "unters", "/", "*{128}MIKROSKOP\u00A0…"] },
  { id: "c08", words: ["…\u00A0winzige", "/", "*HAKEN!"], at: [0, 0.4] },
  { id: "c09", words: ["Die", "haken", "sich", "in", "/", "*{130}SCHLAUFEN", "ein."] },
  { id: "c10", words: ["Seine", "Idee:", "/", "Das", "kann", "man", "/", "*NACHBAUEN!"] },
  { id: "c11", words: ["Er", "tüftelt", "/", "*JAHRELANG."] },
  { id: "c12", words: ["Am", "besten", "/", "klappt", "es", "mit", "/", "*NYLON."] },
  { id: "c13", words: ["Dann:", "*PATENT!"] },
  { id: "c14", words: ["Darum", "heißt", "das", "/", "!KLETT-", "/", "verschluss!"], shake: "y" },
  { id: "c15", words: ["Alles", "dank", "eines", "/", "*HUNDES!"] },
  { id: "c16", words: ["Was", "klebt", "nach", "/", "Spaziergängen", "/", "an", "*DIR?"], fadeEnd: true },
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
    const at = f2(c.s - LEAD + (c.at ? c.at[n] : n * STG));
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
const PT = +(process.env.PT || 150); // punchline size: the largest type in the film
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
// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain sky or wall):
// H deep night blue with soft rays, faint stars at the very top, distant blue mountains low and a dark meadow (hook, loop); A Swiss mountains by
// day (sun in the top corner, snowy peaks from y 1000 on, fir forest, meadow); W the same with a winding hiking trail; B a warm late-summer
// meadow under the mountains; L lab (dark teal wall, wooden desk planks low); Z purple glow; I deep blue with rays; S workshop (warm wood wall
// boards, plank floor); N teal glow; P burgundy glow; Q magenta glow (punchline); D sunny meadow; F evening trail. Floors are meadow, trail
// or planks, never a checkerboard. =================
{
  const R = mulberry32(4444);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  // a mountain range: peaks [x, top y] joined by valleys; snow caps on the high ones
  const range = (peaks, base, col, snow, shade) => { let d = `M-20 ${base}`; peaks.forEach(([x, y], i) => { const nx = peaks[i + 1] ? peaks[i + 1][0] : 1100; d += ` L${x} ${y} L${f1((x + nx) / 2)} ${f1(Math.max(y, peaks[i + 1] ? peaks[i + 1][1] : y) + 90)}`; }); d += ` L1100 ${base} Z`;
    const caps = snow ? peaks.filter(([, y]) => y < base - 150).map(([x, y]) => `<path d="M${x} ${y} L${x + 46} ${y + 62} L${x + 22} ${y + 54} L${x} ${y + 72} L${x - 20} ${y + 52} L${x - 44} ${y + 60} Z" fill="${snow}"/>`).join("") : "";
    const sh = shade ? peaks.map(([x, y]) => `<path d="M${x} ${y} L${x + 70} ${base} L${x + 10} ${base} Z" fill="${shade}" opacity=".35"/>`).join("") : "";
    return `<path d="${d}" fill="${col}"/>${sh}${caps}`; };
  const forest = (y, col, n = 22, h = 70) => Array.from({ length: n }, (_, i) => { const x = -20 + i * (1120 / (n - 1)) + (R() - 0.5) * 20, hh = h * (0.8 + R() * 0.4);
    return `<path d="M${f1(x)} ${f1(y - hh)} L${f1(x + hh * 0.38)} ${y + 6} L${f1(x - hh * 0.38)} ${y + 6} Z" fill="${col}"/>`; }).join("") + `<path d="M0 ${y} H1080 V${y + 40} H0 Z" fill="${col}"/>`;
  const meadow = (y0, c1, c2) => `<path d="M0 ${y0} Q540 ${y0 - 40} 1080 ${y0} V1920 H0 Z" fill="${c1}"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${y0 + 70 + i * 90} Q540 ${y0 + 36 + i * 90} 1080 ${y0 + 70 + i * 90}" fill="none" stroke="${c2}" stroke-width="10" opacity=".55"/>`).join("") +
    Array.from({ length: 26 }, () => { const x = 30 + R() * 1020, y = y0 + 60 + R() * (1900 - y0 - 80); return `<path d="M${f1(x)} ${f1(y)} l-6 -16 M${f1(x)} ${f1(y)} l0 -20 M${f1(x)} ${f1(y)} l6 -16" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>`; }).join("");
  const trail = (y0, col, edge) => `<path d="M520 ${y0} Q470 ${y0 + 120} 560 ${y0 + 240} Q660 ${y0 + 380} 420 1920 H860 Q900 ${y0 + 380} 680 ${y0 + 240} Q600 ${y0 + 120} 600 ${y0} Z" fill="${col}" stroke="${edge}" stroke-width="8"/>`;
  const boards = (base, seam) => `<path d="M0 0 H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${60 + i * 120} 0 V1920" stroke="${seam}" stroke-width="6"/>`).join("");
  // long floor boards: one seam per row at an irregular place (no brick or checkerboard pattern)
  const SEAMS = [180, 760, 430, 920, 300, 640, 120, 520, 860];
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/><path d="M${SEAMS[r % SEAMS.length]} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/><path d="M40 ${y + h * 0.5} H${SEAMS[r % SEAMS.length] - 40}" stroke="${seam}" stroke-width="2" opacity=".35"/>`; }).join("");
  const PK1 = [[60, 1030], [250, 1000], [430, 1060], [640, 1000], [850, 1040], [1040, 1010]], PK2 = [[150, 1130], [380, 1110], [600, 1150], [800, 1100], [1000, 1140]];
  const alps = (snow, c1, c2, sh) => `${range(PK1, 1300, c1, snow, sh)}${range(PK2, 1300, c2, snow, sh)}`;
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}${range(PK1.map(([x, y]) => [x, y + 80]), 1420, "#222A60", "#3A4488")}<path d="M0 1400 Q540 1370 1080 1400 V1920 H0 Z" fill="#16203E"/>`],
    a: [`linear-gradient(180deg, #2E7CC4 0%, #5AA6DE 55%, #A4D6F2 100%)`, `<path d="${circ(990, 110, 86)}" fill="#FFE27A" opacity=".9"/>${alps("#FFFFFF", "#7A8CB8", "#5E72A4", "#3E4E80")}${forest(1270, "#2E6A48", 24, 90)}${meadow(1320, "#5BB65A", "#3A8E44")}`],
    w: [`linear-gradient(180deg, #2E7CC4 0%, #5AA6DE 55%, #A4D6F2 100%)`, `<path d="${circ(110, 120, 80)}" fill="#FFE27A" opacity=".9"/>${alps("#FFFFFF", "#7A8CB8", "#5E72A4", "#3E4E80")}${forest(1260, "#2E6A48", 24, 80)}${meadow(1300, "#5BB65A", "#3A8E44")}${trail(1300, "#E6CFA0", "#C8AA74")}`],
    b: [`linear-gradient(180deg, #3A7AB8 0%, #7AB0D8 50%, #F2D49A 100%)`, `<path d="${circ(960, 120, 80)}" fill="#FFD86A" opacity=".9"/>${alps("#FFF6E8", "#8A88B0", "#6E6E9A", "#4A4A78")}${forest(1270, "#3A6A40", 24, 80)}${meadow(1310, "#8AB850", "#6A9A3A")}`],
    l: [`linear-gradient(180deg, #1E3A40 0%, #244448 100%)`, `${planks(1380, "#8A5430", "#5E3418")}`],
    z: [`radial-gradient(ellipse 70% 50% at 50% 50%, #5A2E7A 0%, #3A1E5A 60%, #22123A 100%)`, `${rays(0.05, 1000)}`],
    i: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2A3A8A 0%, #1E2A66 60%, #121A44 100%)`, `${rays(0.05)}${starsAt(10, 30, 220)}`],
    s: [`linear-gradient(180deg, #6A3E22 0%, #7A4A28 100%)`, `${boards("#6E4224", "#5A321A")}${planks(1400, "#A86A3A", "#6A4020", 70)}`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 50%, #1E6A6E 0%, #164E54 60%, #0E3036 100%)`, `${rays(0.06)}`],
    p: [`radial-gradient(ellipse 70% 50% at 50% 50%, #7A2A3A 0%, #5A1A2A 60%, #3A0E1A 100%)`, `${rays(0.05)}`],
    q: [`radial-gradient(ellipse 70% 50% at 50% 55%, #8A2A7A 0%, #5E1A5A 60%, #36103A 100%)`, `${rays(0.07, 1100)}`],
    d: [`linear-gradient(180deg, #3A8AD0 0%, #6AB4E6 55%, #B0DEF4 100%)`, `<path d="${circ(980, 120, 80)}" fill="#FFE27A" opacity=".9"/>${range(PK2, 1280, "#8AA0C8", "#FFFFFF", "#5A6E9E")}${meadow(1250, "#5BB65A", "#4A9E4A")}`],
    f: [`linear-gradient(180deg, #4A4A9A 0%, #9A6AA8 50%, #F0A870 100%)`, `${starsAt(6, 30, 200)}${alps("#F8E4E8", "#6A5A8E", "#54487A", "#3A3060")}${forest(1270, "#2E4A44", 24, 80)}${meadow(1300, "#4E8A50", "#3E7444")}${trail(1300, "#D8B890", "#B08A64")}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["a", "c02", "c03"], ["w", "c03", "c04"], ["b", "c04", "c06"], ["a", "c06", "c07"], ["l", "c07", "c08"], ["z", "c08", "c10"], ["i", "c10", "c11"],
    ["s", "c11", "c12"], ["n", "c12", "c13"], ["p", "c13", "c14"], ["q", "c14", "c15"], ["d", "c15", "c16"], ["f", "c16", "c17"]];
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
${Object.entries(looks).map(([k, [g]]) => `    #bg-${k} { background: ${g}; }`).join("\n")}
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
${Object.entries(looks).map(([k, [, svg]]) => `    <div id="bg-${k}" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${svg}</svg></div>`).join("\n")}
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; H is the base layer, the others cover it in their scenes; frame 0 and the loop show H
      gsap.set([${[...new Set(sw.map(([k]) => k))].map((k) => `"#bg-${k}"`).join(", ")}], { opacity: 0 });
${sw.map(([k, a, b]) => `      tl.set("#bg-${k}", { opacity: 1 }, ${C[a][0]}); tl.set("#bg-${k}", { opacity: 0 }, ${C[b][0]});`).join("\n")}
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
  // with the glasses on: calm, focused, a small o mouth
  nerd:       { eye: 1.0, ps: 0.95, px: -4, py: 6, bL: -10, bR: -10, tL: 0, tR: 0, mx: 0.35, my: 0.3, g: 0, aR: -30, aL: 30 },
  // looks up at the fly on his head
  up:         { eye: 1.06, ps: 0.95, px: 8, py: -18, bL: -16, bR: -18, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -35, aL: 30 },
  attn:       { eye: 1.04, ps: 0.85, px: 0, py: -2, bL: -6, bR: -6, tL: 6, tR: 6, mx: 0.32, my: 0.14, g: 0, aR: 0, aL: 0 },
  capup:      { eye: 1.0, ps: 0.8, px: 0, py: -16, bL: 0, bR: 0, tL: -4, tR: -4, mx: 0.5, my: 0.55, g: 0, aR: -45, aL: 40 },
  peel:       { eye: 1.04, ps: 0.95, px: -16, py: 6, bL: -12, bR: -14, tL: 0, tR: 0, mx: 0.4, my: 0.35, g: 0, aR: -30, aL: 30 },
  down:       { eye: 1.08, ps: 0.85, px: -14, py: 16, bL: -16, bR: -16, tL: -6, tR: -6, mx: 0.5, my: 0.55, g: 0, aR: -40, aL: 30 },
  // raises his index finger (right arm up to the side, the finger shows)
  point:      { eye: 1.04, ps: 0.9, px: -8, py: -6, bL: -16, bR: -8, tL: 0, tR: 4, mx: 0.4, my: 0.35, g: 0, aR: -40, aL: 135 },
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
const LOOPK = C.c17[0];
const KLOTZ_EXTRA = {};
// ---------- Klotz gag (Folge 44): a burr flies onto the side of his head and sticks there (above where an ear would be, never over his eyes);
// he plucks it off with his visible right hand and flicks it behind him; at the punchline he holds two hook-and-loop strips in his hands and
// claps them together above his head; before the loop the strips fall behind him out of the picture.
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const BURR_T = f2(C.c04[0] + 0.45);   // "KLETTEN!": the burr hits the side of his head and sticks
const PLUCK_T = f2(C.c05[0] + 0.35);  // "AUCH!": his right hand plucks it off, shows it, flicks it behind him
const CLAP_T = f2(C.c14[0] + 0.3);    // punchline: a strip in each hand, hands up, he claps them together above his head
const DROP_T = f2(C.c16[0] + 1.2);    // before the loop: he lets go, the strips fall behind him
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[CLAP_T, f2(DROP_T + 0.45)]], R: [[PLUCK_T, f2(PLUCK_T + 1.6)], [CLAP_T, f2(DROP_T + 0.45)]] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "happy"], [C.c04[0], "surprised"], [BURR_T, "up"], [C.c05[0], "up"], [f2(PLUCK_T + 1.05), "surprised"], [C.c06[0], "curious"],
  [C.c07[0], "look"], [C.c08[0], "wow"], [C.c09[0], "impressed"], [C.c10[0], "happy"], [C.c11[0], "curious"], [C.c12[0], "impressed"], [C.c13[0], "wow"],
  [C.c14[0], "happy"], [C.c15[0], "happy"], [C.c16[0], "curious"], [DROP_T, "down"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + 80 * dx), f1(py + 80 * dy)]; };
const mid = (A, B) => [f1((A[0] + B[0]) / 2), f1((A[1] + B[1]) / 2)];
const EXEMPT = {};
// props (body units): the burr 64 x 64, home = stuck on his head at BH; the strips 30 x 64, home = in his hands when closed above his head
const BW = 64, BH = [264, 80], SW = 48, SHH = 100;
const HCL = { L: [112, -20], R: [188, -20] }, HOP = { L: [56, -6], R: [244, -6] }, EL = { L: [-6, 124], R: [306, 124] };
const SOFF = { L: [14, -54], R: [-14, -54] }; // strip centre relative to the hand
const stripHome = (s) => [HCL[s][0] + SOFF[s][0], HCL[s][1] + SOFF[s][1]];
const offB = (P) => [f1((P[0] - BH[0]) * U), f1((P[1] - BH[1]) * U)];
const offS = (s, H) => { const h = stripHome(s); return [f1((H[0] + SOFF[s][0] - h[0]) * U), f1((H[1] + SOFF[s][1] - h[1]) * U)]; };
const offSP = (s, P) => { const h = stripHome(s); return [f1((P[0] - h[0]) * U), f1((P[1] - h[1]) * U)]; };
let gag = "";
{
  // arm copy with an elbow: upper arm pivot -> E, forearm E -> H, hand circle at H (lines and circle move by their attributes)
  const arm = (s, E0, H0, E1, H1, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-u${s}1", "#k-u${s}2"], { attr: { x2: ${E0[0]}, y2: ${E0[1]} } }, { attr: { x2: ${E1[0]}, y2: ${E1[1]} }, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo(["#k-f${s}1", "#k-f${s}2"], { attr: { x1: ${E0[0]}, y1: ${E0[1]}, x2: ${H0[0]}, y2: ${H0[1]} } }, { attr: { x1: ${E1[0]}, y1: ${E1[1]}, x2: ${H1[0]}, y2: ${H1[1]} }, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-h${s}", { attr: { cx: ${H0[0]}, cy: ${H0[1]} } }, { attr: { cx: ${H1[0]}, cy: ${H1[1]} }, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const straight = (s, H0, H1, t0, dd, ease) => arm(s, mid(PIV[s], H0), H0, mid(PIV[s], H1), H1, t0, dd, ease);
  const pmv = (sel, A, B, t0, dd, ease = "power2.inOut", extra = "") => `      tl.fromTo("${sel}", { x: ${A[0]}, y: ${A[1]} }, { x: ${B[0]}, y: ${B[1]}, ${extra}duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  // ---- the burr
  const START = [305, -150], G = [282, 112], G2 = [296, 40], GB = [232, 14], FALL = [160, 300];
  const bOf = (H) => [H[0] + BH[0] - G[0], H[1] + BH[1] - G[1]]; // burr centre while it is in his hand at H
  const HR0 = handAt("R", moodAt(PLUCK_T - 0.01).aR), HR1 = handAt("R", moodAt(PLUCK_T + 1.6).aR);
  EXEMPT["k-bur"] = [[f2(BURR_T - 0.35), f2(PLUCK_T + 1.0)]];
  EXEMPT["k-burb"] = [[f2(PLUCK_T + 0.9), f2(PLUCK_T + 1.4)]];
  gag += `      // (${BURR_T}) KLETTEN!: a burr flies in from above-right (never over his eyes) and sticks to the side of his head
      tl.set("#k-bur", { opacity: 1, x: ${offB(START)[0]}, y: ${offB(START)[1]}, scale: 0.6, rotation: 0 }, ${f2(BURR_T - 0.3)});
${pmv("#k-bur", offB(START), [0, 0], f2(BURR_T - 0.3), 0.3, "power2.in", "scale: 1, rotation: 540, ")}      tl.set("#k-bur", { rotation: 0 }, ${BURR_T});
      tl.to("#k-bur", { keyframes: { scaleX: [1, 1.25, 0.9, 1], scaleY: [1, 0.8, 1.08, 1] }, duration: 0.25, ease: "none" }, ${BURR_T});
      tl.to("#k-bur", { keyframes: { rotation: [0, 8, 0, -6, 0] }, duration: 0.8, ease: "none" }, ${f2(BURR_T + 0.3)});
      // (${PLUCK_T}) his right hand (front arm copy) reaches up beside his face to the burr, grabs it and pulls it off
      tl.set("#k-armR", { opacity: 0 }, ${PLUCK_T}); tl.set("#k-afR2", { opacity: 1 }, ${PLUCK_T});
${straight("R", HR0, HR0, PLUCK_T, 0.01, "none")}${straight("R", HR0, G, f2(PLUCK_T + 0.01), 0.3, "power2.out")}      tl.to("#k-bur", { keyframes: { scale: [1, 0.9, 1] }, duration: 0.12, ease: "none" }, ${f2(PLUCK_T + 0.3)});
${straight("R", G, G2, f2(PLUCK_T + 0.38), 0.25, "back.out(1.6)")}${pmv("#k-bur", [0, 0], offB(bOf(G2)), f2(PLUCK_T + 0.38), 0.25, "back.out(1.6)")}      tl.to("#k-bur", { keyframes: { rotation: [0, 15, 0, -15, 0] }, duration: 0.3, ease: "none" }, ${f2(PLUCK_T + 0.65)});
      // (${f2(PLUCK_T + 0.8)}) his hand carries it (still holding it) to the top of his head; at ${f2(PLUCK_T + 0.95)} he lets go and it drops
      // straight down BEHIND his body (back copy in the clip box, which ends inside the body above his feet), gone by ${f2(PLUCK_T + 1.3)}
${straight("R", G2, GB, f2(PLUCK_T + 0.8), 0.15, "power2.inOut")}${pmv("#k-bur", offB(bOf(G2)), offB(bOf(GB)), f2(PLUCK_T + 0.8), 0.15, "power2.inOut")}      tl.set("#k-bur", { opacity: 0 }, ${f2(PLUCK_T + 0.95)}); tl.set("#k-burb", { opacity: 1, x: ${offB(bOf(GB))[0]}, y: ${offB(bOf(GB))[1]}, rotation: 0 }, ${f2(PLUCK_T + 0.95)});
${pmv("#k-burb", offB(bOf(GB)), offB(FALL), f2(PLUCK_T + 0.95), 0.32, "power2.in", "rotation: 160, ")}      tl.set("#k-burb", { opacity: 0 }, ${f2(PLUCK_T + 1.3)});
${straight("R", GB, HR1, f2(PLUCK_T + 1.0), 0.3)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(PLUCK_T + 1.3)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(PLUCK_T + 1.6).aR} }, ${f2(PLUCK_T + 1.3)});
`;
  // ---- the strips
  const HL0 = handAt("L", moodAt(CLAP_T - 0.01).aL), HR2 = handAt("R", moodAt(CLAP_T - 0.01).aR);
  const HLE = handAt("L", moodAt(DROP_T + 0.45).aL), HRE = handAt("R", moodAt(DROP_T + 0.45).aR);
  EXEMPT["k-sh"] = [[CLAP_T, f2(DROP_T + 0.05)]]; EXEMPT["k-sl"] = [[CLAP_T, f2(DROP_T + 0.05)]];
  EXEMPT["k-shb"] = [[DROP_T, f2(DROP_T + 0.8)]]; EXEMPT["k-slb"] = [[DROP_T, f2(DROP_T + 0.8)]];
  const both = (fn) => fn("L", "#k-sh") + fn("R", "#k-sl");
  const NCL = 3, CY = 0.36, C0 = f2(CLAP_T + 0.32);
  let claps = "";
  const clapAt = (t, dOpen = 0.18) => both((s, sel) => `${arm(s, EL[s], HOP[s], EL[s], HCL[s], t, 0.1, "power2.in")}${pmv(sel, offS(s, HOP[s]), [0, 0], t, 0.1, "power2.in")}${arm(s, EL[s], HCL[s], EL[s], HOP[s], f2(t + 0.16), dOpen, "power2.out")}${pmv(sel, [0, 0], offS(s, HOP[s]), f2(t + 0.16), dOpen, "power2.out")}`);
  for (let i = 0; i < NCL; i++) claps += clapAt(f2(C0 + i * CY));
  const CEND = f2(C0 + NCL * CY);                  // hands open after the last clap; they close and hold the strips together
  const AGAIN = f2(C.c15[0] + 0.8);                // one more clap at "HUNDES!" (pulled open and pressed together: "ratsch")
  gag += `      // (${CLAP_T}) punchline: both arms switch to the front copies with an elbow; a strip grows in each hand from its first frame
      tl.set(["#k-armL", "#k-armR"], { opacity: 0 }, ${CLAP_T}); tl.set(["#k-afL2", "#k-afR2"], { opacity: 1 }, ${CLAP_T});
      tl.set("#k-sh", { opacity: 1, x: ${offS("L", HL0)[0]}, y: ${offS("L", HL0)[1]}, scale: 0.4, rotation: 0 }, ${CLAP_T});
      tl.set("#k-sl", { opacity: 1, x: ${offS("R", HR2)[0]}, y: ${offS("R", HR2)[1]}, scale: 0.4, rotation: 0 }, ${CLAP_T});
${arm("L", mid(PIV.L, HL0), HL0, EL.L, HOP.L, CLAP_T, 0.3, "power2.out")}${arm("R", mid(PIV.R, HR2), HR2, EL.R, HOP.R, CLAP_T, 0.3, "power2.out")}${pmv("#k-sh", offS("L", HL0), offS("L", HOP.L), CLAP_T, 0.3, "power2.out", "scale: 1, ")}${pmv("#k-sl", offS("R", HR2), offS("R", HOP.R), CLAP_T, 0.3, "power2.out", "scale: 1, ")}      // ${NCL} claps above his head (hands never over his eyes: the forearms come from the elbows outside his head)
${claps}${both((s, sel) => `${arm(s, EL[s], HOP[s], EL[s], HCL[s], CEND, 0.12, "power2.in")}${pmv(sel, offS(s, HOP[s]), [0, 0], CEND, 0.12, "power2.in")}`)}      tl.to(["#k-sh", "#k-sl"], { keyframes: { rotation: [0, -6, 0, 6, 0] }, duration: 0.8, ease: "none", repeat: ${Math.floor((AGAIN - CEND - 0.3) / 0.8) - 1} }, ${f2(CEND + 0.2)});
${both((s, sel) => `${arm(s, EL[s], HCL[s], EL[s], HOP[s], AGAIN, 0.18, "power2.out")}${pmv(sel, [0, 0], offS(s, HOP[s]), AGAIN, 0.18, "power2.out")}${arm(s, EL[s], HOP[s], EL[s], HCL[s], f2(AGAIN + 0.3), 0.1, "power2.in")}${pmv(sel, offS(s, HOP[s]), [0, 0], f2(AGAIN + 0.3), 0.1, "power2.in")}`)}      tl.to(["#k-sh", "#k-sl"], { keyframes: { y: [0, -6, 0] }, duration: 0.5, ease: "none", repeat: ${Math.floor((DROP_T - AGAIN - 0.5) / 0.5) - 1} }, ${f2(AGAIN + 0.45)});
      // (${DROP_T}) he lets go: the strips fall BEHIND him (back copies in the clip box), the hands go back down
      tl.set(["#k-sh", "#k-sl"], { opacity: 0 }, ${DROP_T}); tl.set("#k-shb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T}); tl.set("#k-slb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T});
${pmv("#k-shb", [0, 0], offSP("L", [140, 400]), DROP_T, 0.55, "power2.in", "rotation: -40, ")}${pmv("#k-slb", [0, 0], offSP("R", [160, 400]), DROP_T, 0.55, "power2.in", "rotation: 40, ")}      tl.set(["#k-shb", "#k-slb"], { opacity: 0 }, ${f2(DROP_T + 0.6)});
${arm("L", EL.L, HCL.L, EL.L, HOP.L, DROP_T, 0.14, "power2.out")}${arm("R", EL.R, HCL.R, EL.R, HOP.R, DROP_T, 0.14, "power2.out")}${arm("L", EL.L, HOP.L, mid(PIV.L, HLE), HLE, f2(DROP_T + 0.14), 0.28)}${arm("R", EL.R, HOP.R, mid(PIV.R, HRE), HRE, f2(DROP_T + 0.14), 0.28)}      tl.set(["#k-afL2", "#k-afR2"], { opacity: 0 }, ${f2(DROP_T + 0.44)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(DROP_T + 0.45).aL} }, ${f2(DROP_T + 0.44)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(DROP_T + 0.45).aR} }, ${f2(DROP_T + 0.44)});
`;
  gag += `      // claps: ${Array.from({ length: NCL }, (_, i) => f2(C0 + i * CY + 0.1)).join(", ")}, again ${f2(AGAIN + 0.4)}\n`;
  KLOTZ_EXTRA.CLAPS = [...Array.from({ length: NCL }, (_, i) => f2(C0 + i * CY + 0.1)), f2(CEND + 0.12), f2(AGAIN + 0.4)];
  KLOTZ_EXTRA.RIPS = [f2(PLUCK_T + 0.38), f2(AGAIN)];
}
export const KLOTZ_INFO = { BURR_T, PLUCK_T, CLAP_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-bur", "#k-burb", "#k-sh", "#k-sl", "#k-shb", "#k-slb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set(["#k-afL2", "#k-afR2"], { opacity: 0 }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set([${PROPIDS}], { transformOrigin: "50% 50%" });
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
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // the burr hits: a little squash
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.05, 1], scaleX: [1, 1.05, 0.98, 1] }, duration: 0.3, ease: "none" }, ${BURR_T});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && Math.abs(t - BURR_T) > 0.2) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-afL2", "#k-afR2"], { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copies of both arms: upper arm (pivot -> elbow) and forearm (elbow -> hand) as lines, the hand a round circle (never stretched);
// drawn over everything, so the hands that hold the burr or the strips stay visible (beside his face or above his head, never over his eyes)
const armCopy = (s, P) => `<g id="k-af${s}2"><line id="k-u${s}1" x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${P[1] + 40}" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/><line id="k-f${s}1" x1="${P[0]}" y1="${P[1] + 40}" x2="${P[0]}" y2="${P[1] + 80}" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/>
    <line id="k-u${s}2" x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${P[1] + 40}" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/><line id="k-f${s}2" x1="${P[0]}" y1="${P[1] + 40}" x2="${P[0]}" y2="${P[1] + 80}" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/>
    <circle id="k-h${s}" cx="${P[0]}" cy="${P[1] + 80}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>`;
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  ${armCopy("L", PIV.L)}${armCopy("R", PIV.R)}</svg>`;
const STRIP = (kind) => SV(40, 84, `<path d="${rr(3, 3, 34, 78, 10)}" fill="${kind === "hook" ? HOOKC : LOOPC}" stroke="${K}" stroke-width="5"/>` + (kind === "hook"
  ? [18, 36, 54, 72].map((y, i) => `<path d="M${i % 2 ? 22 : 13} ${y + 5} V${y - 5} Q${i % 2 ? 22 : 13} ${y - 10} ${i % 2 ? 27 : 18} ${y - 10} Q${i % 2 ? 32 : 23} ${y - 10} ${i % 2 ? 32 : 23} ${y - 5}" fill="none" stroke="${HOOKD}" stroke-width="3.5" stroke-linecap="round"/>`).join("")
  : [16, 32, 48, 64].map((y, i) => `<path d="${ell(i % 2 ? 25 : 15, y, 6, 6.5)}" fill="none" stroke="${LOOPD}" stroke-width="3.5"/>`).join("")));
const pdiv = (id, c, w, h, svg, dl = 0, dt = 0) => `<div id="${id}" class="k-prop" style="left:${f1((c[0] - w / 2) * U - dl)}px;top:${f1((c[1] - h / 2) * U - dt)}px;width:${f1(w * U)}px;height:${f1(h * U)}px;">${svg}</div>`;
// the back copies sit BEHIND his body in a clip box whose bottom is his feet line (body y 324) and whose right edge is inside his right foot
// (body x 228): when they fall behind him they never show below or in front of his feet and never come out on his right side
const CLIPB = { l: -200, t: -400, w: f1(200 + 250 * U), h: f1(400 + 226 * U) }; // right/bottom edges inside the body (x 250, y 226): nothing shows between or in front of his feet
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pdiv("k-burb", BH, BW, BW, BURR(77), CLIPB.l, CLIPB.t)}
        ${pdiv("k-shb", stripHome("L"), SW, SHH, STRIP("hook"), CLIPB.l, CLIPB.t)}${pdiv("k-slb", stripHome("R"), SW, SHH, STRIP("loop"), CLIPB.l, CLIPB.t)}
      </div>`;
const frontProps = `      ${pdiv("k-bur", BH, BW, BW, BURR(77))}
      ${pdiv("k-sh", stripHome("L"), SW, SHH, STRIP("hook"))}${pdiv("k-sl", stripHome("R"), SW, SHH, STRIP("loop"))}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copies
       BEHIND his body, the burr and the strips in front, the front arm copies (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${frontProps}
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
const PUNCH_T = c("c14");
const sfx = [
  [0.0, "pop1", 0.2], [0.15, "woof", 0.14], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.3, "pant", 0.07], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.05, "cowbell", 0.08], [c("c02") + 0.25, "ding", 0.06], [c("c02") + 0.3, "pop1", 0.1], [c("c02") + 1.2, "chirp", 0.05],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.12], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [c("c03") + 0.1 + i * 0.25, i % 2 ? "patter" : "step", i % 2 ? 0.07 : 0.06]), [c("c03") + 0.6, "woof", 0.1], [c("c03") + 1.5, "chirp", 0.05],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "rustle", 0.1], ...Array.from({ length: 9 }, (_, i) => [c("c04") + 0.12 + i * 0.12, "tack", 0.06 + (i % 2) * 0.02]),
  [BURR_T - 0.3, "whoosh2", 0.12], [BURR_T, "tack", 0.16], [BURR_T + 0.02, "boing", 0.1], [c("c04") + 1.3, "pant", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop2", 0.12], ...Array.from({ length: 7 }, (_, i) => [c("c05") + 0.1 + i * 0.1, "tack", 0.06]), [PLUCK_T + 0.38, "ratsch", 0.09], [PLUCK_T + 0.95, "flick", 0.08], [PLUCK_T + 1.25, "plop", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop1", 0.12], [c("c06") + 0.3, "hmm", 0.09], [c("c06") + 0.5, "blip", 0.07], [c("c06") + 1.4, "hmm", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "click", 0.1], [c("c07") + 0.1, "zoom", 0.1], [c("c07") + 0.6, "ratchet", 0.07],
  [c("c08") - 0.05, "whoosh1", 0.16], [c("c08"), "zoom", 0.1], [c("c08") + 0.32, "grow", 0.08], [c("c08") + 0.35, "sparkle", 0.07], [c("c08") + 0.6, "twinkle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.16], [c("c09") + 0.1, "slide", 0.08], [c("c09") + 0.6, "tack", 0.12], [c("c09") + 0.62, "ratsch", 0.05], [c("c09") + 1.2, "ding", 0.06],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop2", 0.12], [c("c10") + 0.4, "ping", 0.12], [c("c10") + 0.5, "shine", 0.08], [c("c10") + 1.2, "sparkle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "knock", 0.08], ...[0, 1, 2, 3].map((i) => [c("c11") + 0.25 + i * 0.32, "flick", 0.07]), ...[0, 1, 2].map((i) => [c("c11") + 0.3 + i * 0.4, "stitch", 0.05]),
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "unroll", 0.12], [c("c12") + 0.15, "pop1", 0.1], [c("c12") + 0.85, "tack", 0.12], [c("c12") + 1.3, "ratsch", 0.1], [c("c12") + 1.6, "tack", 0.1],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13"), "paper", 0.1], [c("c13") + 0.1, "pop2", 0.1], [c("c13") + 0.62, "stamp", 0.16], [c("c13") + 0.7, "tada", 0.1],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.14], [c("c14") + 0.45, "zap", 0.06], [c("c14") + 0.5, "shine", 0.1], [c("c14") + 0.75, "pop1", 0.1],
  ...KLOTZ_EXTRA.CLAPS.map((t, i) => [t, "clap", i < 3 ? 0.14 : 0.1]), [KLOTZ_EXTRA.RIPS[1], "ratsch", 0.1], [PUNCH_T + 1.0, "sparkle", 0.07],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "woof", 0.14], [c("c15") + 0.15, "twinkle", 0.08], [c("c15") + 0.4, "pant", 0.07], [c("c15") + 1.2, "woof", 0.1],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.14], [c("c16") + 0.1, "rustle", 0.07], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07], [c("c16") + 1.5, "chirp", 0.05],
  [DROP_T + 0.05, "fall", 0.07], [DROP_T + 0.5, "plop", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.15, "woof", 0.1],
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
const used = [...new Set(["music", ...sfx.map(([, n]) => n)])].sort();
fs.writeFileSync(path.join(OUT, "tools", "cuts.txt"), scenes.slice(1).map((s) => s.start).join(","));
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, PUNCH_T, DUR }));
fs.writeFileSync(path.join(OUT, "tools", "sfx-used.txt"), used.join("\n") + "\n");
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx (", used.length, "wavs), lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", PUNCH_T, JSON.stringify(KLOTZ_INFO));
