// Generator for Folge 24 "Der große Mond-Schwindel" (1835; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-23 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font; EB Garamond Bold (OFL) as a data URI for the newspaper).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside or after numbers is its own element, plates for platefit, counters/plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop,
// every new scene is visible in its first frame, number and unit / date ("25. August") stay together (protected space),
// the first word of every caption comes ~2 frames before its cut, no dimming at a scene exit.
// New in Folge 24 (all own drawings, no copied engravings): an old yellowed newspaper with the plain black serif masthead "THE SUN" and
// "NEW YORK · 1835" (no red box, no logo; all other print is blind lines / own hatching), a pale blue-grey moon with craters (no cheese,
// no pizza), a brass telescope on a tripod, the astronomer only as a top hat (no face, no name), a telescope-circle zoom, friendly
// comic moon creatures (a brown bat-person with a face and tan wings - no emblem, no cape, no fangs; a blue goat-like unicorn with a beard
// and ONE horn; an upright beaver with a flat paddle tail), cartoon hands passing papers on, creatures crumbling into paper scraps,
// quill + inkwell (the reporter, no face, no name), a red stamp "ERFUNDEN", a banner "Der große Mond-Schwindel", a speech bubble.
// Klotz gag: he believes it all, cuts himself cardboard wings and tries to flutter to the moon; at the punchline the wings drop off;
// at the end he reads the paper upside down. At the loop wings and paper are gone, frame-0 shock pose. Klotz stays at x 700-960, y 1480-1766.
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
const PAPER = "#EAD8A8", PAPERD = "#C9AE72", PAPERL = "#F5E9C6", PINK_ = "#B7432E", PRINT = "#6E5A3A", PRINTD = "#3B2F1E";
const MOONL = "#F2F4FA", MOONM = "#D3D9E8", MOOND = "#A9B2CB", CRAT = "#BCC4D8", CRATD = "#9AA4C0";
const BRASS = "#D9A632", BRASSD = "#9C6E1A", BRASSL = "#F4D27A", WOOD = "#8A5530", WOODD = "#5E3519";
const BATF = "#8C5A3A", BATFL = "#C9976C", BATW = "#C08758", BATWD = "#8A5A36", PINKE = "#F3A0A8";
const UNI = "#5B8FE8", UNID = "#3A66BE", UNIL = "#9CBDF5", HORN = "#FFC93C", HORND = "#C98A14", BEARD = "#F1F4FF";
const BEAV = "#9A5E2E", BEAVD = "#6A3C18", BEAVL = "#CF9660", TAIL = "#4C3020", TAILL = "#6E4A32";
const CARD = "#D19A5C", CARDD = "#A16E36", CARDL = "#E8BE86", HAT = "#2C3150", HATD = "#1A1E36", HATB = "#8E2F3E";
const SKY = "#101A3C", GLOVE = "#FFF6EA", INKC = "#C9CFE6";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.7], ["c03", 2.7], ["c04", 2.7], ["c05", 2.0], ["c06", 2.3], ["c07", 2.4], ["c08", 1.7], ["c09", 2.7],
  ["c10", 2.0], ["c11", 2.3], ["c12", 2.3], ["c13", 2.7], ["c14", 2.7], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, zeitung: C.c02, artikel: C.c03, astronom: C.c04, riesig: C.c05, blick: C.c06, fleder: C.c07, einhorn: C.c08, biber: C.c09,
  haende: C.c10, zerfall: C.c11, ahnung: C.c12, erfunden: C.c13, banner: C.c14, frage: [C.c15[0], DUR],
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
const SERIF64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "EBGaramond-700.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
// the newspaper serif: EB Garamond Bold (OFL), registered as weight 400 under its own name so canvas measuring finds it
const SERIFFACE = `@font-face{font-family:'Zeitung';src:url('data:font/woff2;base64,${SERIF64}') format('woff2'),url('assets/fonts/EBGaramond-700.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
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
    ${opts.serif ? SERIFFACE : ""}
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
// the moon: pale blue-grey (no yellow, so it never reads as cheese), soft gradient, craters with a light lower rim, a faint halo
const CRATERS = [[0.31, 0.29, 0.095], [0.63, 0.23, 0.06], [0.69, 0.53, 0.115], [0.39, 0.63, 0.075], [0.56, 0.79, 0.07], [0.22, 0.54, 0.05], [0.81, 0.34, 0.045], [0.48, 0.43, 0.04], [0.29, 0.8, 0.045]];
const crater = (x, y, r) => `<path d="${ell(x, y, r, r * 0.86)}" fill="${CRAT}" stroke="${CRATD}" stroke-width="${f1(Math.max(2, r * 0.09))}"/><path d="${ell(x + r * 0.12, y + r * 0.1, r * 0.7, r * 0.58)}" fill="${CRATD}" opacity=".45"/><path d="M${f1(x - r * 0.72)} ${f1(y + r * 0.32)} Q${f1(x)} ${f1(y + r * 0.98)} ${f1(x + r * 0.72)} ${f1(y + r * 0.32)}" fill="none" stroke="${MOONL}" stroke-width="${f1(Math.max(2, r * 0.11))}" stroke-linecap="round" opacity=".85"/>`;
const MOON = (p, S, halo = true) => SV(S, S, `<defs><radialGradient id="${p}-mg" cx="38%" cy="34%" r="72%"><stop offset="0" stop-color="${MOONL}"/><stop offset=".62" stop-color="${MOONM}"/><stop offset="1" stop-color="${MOOND}"/></radialGradient><clipPath id="${p}-mc"><path d="${circ(S / 2, S / 2, S / 2 - 6)}"/></clipPath></defs>
  ${halo ? `<path id="${p}-hl" d="${circ(S / 2, S / 2, S / 2 + S * 0.08)}" fill="#BFD0FF" opacity=".14"/><path d="${circ(S / 2, S / 2, S / 2 + S * 0.04)}" fill="#BFD0FF" opacity=".14"/>` : ""}
  <path d="${circ(S / 2, S / 2, S / 2 - 6)}" fill="url(#${p}-mg)"/>
  <g clip-path="url(#${p}-mc)">${CRATERS.map(([x, y, r]) => crater(x * S, y * S, r * S)).join("")}</g>
  <path d="${circ(S / 2, S / 2, S / 2 - 6)}" fill="none" stroke="${K}" stroke-width="${f1(Math.max(6, S * 0.016))}"/>`);
// the bat-PERSON (viewBox 440 x 420): an upright friendly comic creature - round head with big eyes, a smile, pink ears and cheeks, a furry
// body with a light belly, two legs with feet, two arms stretched out sideways with little hands, and between arm and hip a tan scalloped
// wing membrane (no black silhouette, no emblem shape, no cape, no mask, no fangs); each arm+wing rotates at its shoulder
const BATWING = `<path d="M178 204 Q120 150 50 114 C36 146 40 176 58 200 C78 194 94 206 98 228 C118 222 136 236 140 258 C156 254 170 266 178 292 Z" fill="${BATW}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 128 L96 224 M112 166 L138 254" fill="none" stroke="${BATWD}" stroke-width="6" stroke-linecap="round"/>
    <path d="M180 210 Q122 160 56 118" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M180 210 Q122 160 56 118" fill="none" stroke="${BATF}" stroke-width="20" stroke-linecap="round"/>
    <path d="${circ(48, 112, 17)}" fill="${BATF}" stroke="${K}" stroke-width="6"/><path d="M36 100 L28 90 M46 96 L44 84 M56 98 L60 87" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
const BAT = (p) => SV(440, 420, `<g id="${p}-wl">${BATWING}</g><g id="${p}-wr"><g transform="matrix(-1 0 0 1 440 0)">${BATWING}</g></g>
  <path d="M200 320 V370 M240 320 V370" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M200 320 V370 M240 320 V370" stroke="${BATF}" stroke-width="20" stroke-linecap="round"/>
  <path d="${ell(190, 382, 24, 12)}" fill="${BATF}" stroke="${K}" stroke-width="6"/><path d="${ell(250, 382, 24, 12)}" fill="${BATF}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(220, 262, 62, 78)}" fill="${BATF}" stroke="${K}" stroke-width="7"/><path d="${ell(220, 278, 38, 54)}" fill="${BATFL}"/>
  <path d="M182 96 L158 22 Q196 38 210 72 Z" fill="${BATF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M182 86 L168 40 Q190 52 200 72 Z" fill="${PINKE}"/>
  <path d="M258 96 L282 22 Q244 38 230 72 Z" fill="${BATF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M258 86 L272 40 Q250 52 240 72 Z" fill="${PINKE}"/>
  <path d="${circ(220, 132, 64)}" fill="${BATF}" stroke="${K}" stroke-width="7"/><path d="${ell(220, 146, 44, 36)}" fill="${BATFL}"/>
  <path d="${ell(199, 124, 17, 20)}" fill="#fff" stroke="${K}" stroke-width="4"/><path d="${ell(241, 124, 17, 20)}" fill="#fff" stroke="${K}" stroke-width="4"/>
  <path d="${circ(201, 128, 9)}" fill="${K}"/><path d="${circ(243, 128, 9)}" fill="${K}"/><path d="${circ(204, 124, 3.2)}" fill="#fff"/><path d="${circ(246, 124, 3.2)}" fill="#fff"/>
  <path d="${ell(220, 148, 8, 6)}" fill="#5A2A1E"/><path d="M202 160 Q220 177 238 160" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <path d="${ell(183, 152, 10, 6)}" fill="${PINKE}" opacity=".9"/><path d="${ell(257, 152, 10, 6)}" fill="${PINKE}" opacity=".9"/>`);
const batSet = (p) => `      gsap.set("#${p}-wl", { svgOrigin: "180 210" }); gsap.set("#${p}-wr", { svgOrigin: "260 210" });`;
const batFlap = (p, t0, d, per = 0.36, ex = "") => `${loopKF(`#${p}-wl`, "{ rotation: [0, -16, 0, 14, 0] }", t0, d, per, ex)}
${loopKF(`#${p}-wr`, "{ rotation: [0, 16, 0, -14, 0] }", t0, d, per, ex)}`;
// the unicorn (viewBox 430 x 380, facing right): a blue goat - thin legs with hooves, a goatee beard, a floppy ear and ONE golden horn
const UNICORN = (p) => SV(430, 380, `<g id="${p}-tl"><path d="M86 160 C58 152 44 128 50 100 C66 118 82 124 98 130 Z" fill="${UNID}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${[[100, UNID, 0], [248, UNID, 1], [132, UNI, 2], [280, UNI, 3]].map(([x, c, i]) => `<g id="${p}-l${i}"><path d="${rr(x, 206, 26, 98, 12)}" fill="${c}" stroke="${K}" stroke-width="6"/><path d="${rr(x - 4, 290, 34, 22, 7)}" fill="#2A2F4A" stroke="${K}" stroke-width="5"/></g>`).join("")}
  <path d="${ell(190, 190, 118, 64)}" fill="${UNI}" stroke="${K}" stroke-width="7"/><path d="M110 216 Q190 250 270 216" fill="none" stroke="${UNIL}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
  <path d="M250 172 C262 132 276 100 300 82 L338 112 C314 130 300 160 296 200 Z" fill="${UNI}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <g id="${p}-hd">
    <path d="M318 66 L352 4 L338 72 Z" fill="${HORN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M326 52 L344 46 M331 37 L348 31 M337 22 L350 17" stroke="${HORND}" stroke-width="4" stroke-linecap="round"/>
    <path d="M312 78 C292 62 274 66 262 82 C282 88 298 90 316 90 Z" fill="${UNID}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${ell(334, 96, 52, 36)}" transform="rotate(18 334 96)" fill="${UNI}" stroke="${K}" stroke-width="7"/>
    <path d="M342 128 Q366 132 368 146 Q372 160 362 170 Q360 182 350 190 Q346 178 338 172 Q330 158 336 146 Q334 136 342 128 Z" fill="${BEARD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M346 146 L348 172 M356 148 L356 170" stroke="#B8C3E6" stroke-width="3" stroke-linecap="round"/>
    <path d="${ell(376, 118, 27, 22)}" fill="${UNIL}" stroke="${K}" stroke-width="6"/><path d="${ell(388, 112, 4, 6)}" fill="${K}"/><path d="M370 132 Q381 138 392 130" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <path d="${circ(334, 90, 8.5)}" fill="${K}"/><path d="${circ(337, 87, 3)}" fill="#fff"/></g>`);
// the beaver (viewBox 320 x 450): upright, big flat paddle tail with a cross-hatch, two white front teeth, round ears, webbed feet
const BEAVER = (p) => SV(320, 450, `<defs><clipPath id="${p}-tc"><path d="${ell(70, 360, 44, 86)}" transform="rotate(-38 70 360)"/></clipPath></defs>
  <g id="${p}-tl"><path d="${ell(70, 360, 44, 86)}" transform="rotate(-38 70 360)" fill="${TAIL}"/>
    <g clip-path="url(#${p}-tc)"><path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `M${-40 + i * 24} 260 L${60 + i * 24} 460 M${160 - i * 24} 260 L${60 - i * 24} 460`).join(" ")}" stroke="${TAILL}" stroke-width="5"/></g>
    <path d="${ell(70, 360, 44, 86)}" transform="rotate(-38 70 360)" fill="none" stroke="${K}" stroke-width="7"/></g>
  <g id="${p}-lL"><path d="M128 350 V402" stroke="${BEAVD}" stroke-width="28" stroke-linecap="round"/><path d="${ell(120, 412, 32, 14)}" fill="${BEAVD}" stroke="${K}" stroke-width="5"/><path d="M104 412 L98 424 M120 414 V427 M136 412 L142 424" stroke="${K}" stroke-width="3"/></g>
  <g id="${p}-lR"><path d="M192 350 V402" stroke="${BEAVD}" stroke-width="28" stroke-linecap="round"/><path d="${ell(200, 412, 32, 14)}" fill="${BEAVD}" stroke="${K}" stroke-width="5"/><path d="M184 412 L178 424 M200 414 V427 M216 412 L222 424" stroke="${K}" stroke-width="3"/></g>
  <path d="M160 140 C96 140 78 240 86 310 C94 382 226 382 234 310 C242 240 224 140 160 140 Z" fill="${BEAV}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(160, 290, 52, 68)}" fill="${BEAVL}"/>
  <path d="M104 228 Q84 262 110 284" fill="none" stroke="${BEAVD}" stroke-width="20" stroke-linecap="round"/><path d="M216 228 Q236 262 210 284" fill="none" stroke="${BEAVD}" stroke-width="20" stroke-linecap="round"/>
  <path d="${circ(104, 72, 18)}" fill="${BEAVD}" stroke="${K}" stroke-width="5"/><path d="${circ(216, 72, 18)}" fill="${BEAVD}" stroke="${K}" stroke-width="5"/>
  <path d="${ell(160, 118, 74, 64)}" fill="${BEAV}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(160, 146, 44, 30)}" fill="${BEAVL}" stroke="${K}" stroke-width="5"/>
  <path d="M146 168 H174 V196 Q160 201 146 196 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M160 170 V197" stroke="${K}" stroke-width="4"/>
  <path d="${ell(160, 130, 17, 12)}" fill="#2A1A10"/>
  <path d="M118 146 L90 140 M118 155 L90 160 M202 146 L230 140 M202 155 L230 160" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
  <path d="${circ(130, 102, 10)}" fill="${K}"/><path d="${circ(133, 99, 3.5)}" fill="#fff"/><path d="${circ(190, 102, 10)}" fill="${K}"/><path d="${circ(193, 99, 3.5)}" fill="#fff"/>`);
// the astronomer: only a top hat (no face, no name)
const TOPHAT = () => SV(300, 260, `<path d="${ell(150, 220, 138, 26)}" fill="${HATD}" stroke="${K}" stroke-width="8"/>
  <path d="M78 32 Q150 20 222 32 L212 216 Q150 226 88 216 Z" fill="${HAT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M85 168 Q150 176 215 168 L213 204 Q150 212 87 204 Z" fill="${HATB}" stroke="${K}" stroke-width="5"/>
  <path d="${ell(150, 31, 72, 12)}" fill="#3E4570" stroke="${K}" stroke-width="6"/>
  <path d="M104 52 Q108 110 104 156" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".25"/>`);
// the brass telescope on a wooden tripod (viewBox 760 x 620); segments t2 / t3 slide out of the main tube
const TELE = (p) => SV(760, 620, `<path d="M330 330 L190 600 M330 330 L330 610 M330 330 L470 600" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M330 330 L190 600 M330 330 L330 610 M330 330 L470 600" stroke="${WOOD}" stroke-width="10" stroke-linecap="round"/>
  <g transform="rotate(-30 330 322)">
    <g id="${p}-t3"><path d="${rr(560, 298, 150, 48, 8)}" fill="${BRASSL}" stroke="${K}" stroke-width="7"/><path d="${ell(710, 322, 13, 25)}" fill="#A9DDFF" stroke="${K}" stroke-width="6"/></g>
    <g id="${p}-t2"><path d="${rr(470, 288, 150, 68, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="7"/><path d="M600 290 V354" stroke="${BRASSD}" stroke-width="10"/></g>
    <path d="${rr(120, 272, 380, 100, 16)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/>
    <path d="M170 276 V368 M300 276 V368 M460 276 V368" stroke="${BRASSD}" stroke-width="14"/>
    <path d="M150 292 H480" stroke="${BRASSL}" stroke-width="9" stroke-linecap="round" opacity=".9"/>
    <path d="${rr(68, 302, 60, 40, 8)}" fill="${BRASSD}" stroke="${K}" stroke-width="6"/></g>
  <path d="${circ(330, 330, 22)}" fill="${BRASSD}" stroke="${K}" stroke-width="6"/>`);
// an old yellowed newspaper page (own drawing): stains, plain black serif masthead (only the allowed texts), double rule, blind lines in
// columns, an optional own hatched engraving (moon over hills). The paper is a <rect> so platefit measures the masthead padding against it.
const NEWS = (p, w, h, o = {}) => {
  const R = mulberry32(o.seed || 7), m = o.margin || 30;
  let y = m, s = `<defs><pattern id="${p}-ht" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0 V10" stroke="${PRINTD}" stroke-width="3"/></pattern></defs>
  <rect id="${p}-pa" x="5" y="5" width="${w - 10}" height="${h - 10}" rx="8" fill="${o.tint || PAPER}" stroke="${K}" stroke-width="8"/>
  ${[[0.18, 0.72, 0.11], [0.82, 0.22, 0.08], [0.62, 0.88, 0.07]].map(([a, b, c]) => `<path d="${ell(a * w, b * h, c * w, c * w * 0.7)}" fill="${PAPERD}" opacity=".3"/>`).join("")}
  <path d="M${w - 5} ${h - 60} L${w - 60} ${h - 5} H${w - 13} Q${w - 5} ${h - 5} ${w - 5} ${h - 13} Z" fill="${PAPERD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
  if (o.mast) { y += o.mastSize * 0.8; s += `<text id="${p}-mt" x="${w / 2}" y="${f1(y)}" font-family="Zeitung" font-size="${o.mastSize}" text-anchor="middle" fill="#15110A" letter-spacing="${f1(o.mastSize * 0.04)}">${o.mast}</text>`; y += o.mastSize * 0.18; }
  else { y += 10; s += `<path d="M${w * 0.22} ${y + 8} H${w * 0.78}" stroke="#15110A" stroke-width="${o.barW || 22}" stroke-linecap="round"/>`; y += 26; }
  s += `<path d="M${m} ${f1(y)} H${w - m}" stroke="#15110A" stroke-width="5"/><path d="M${m} ${f1(y + 9)} H${w - m}" stroke="#15110A" stroke-width="2.5"/>`; y += 14;
  if (o.sub) { y += o.subSize * 0.82; s += `<text id="${p}-sb" x="${w / 2}" y="${f1(y)}" font-family="Zeitung" font-size="${o.subSize}" text-anchor="middle" fill="#15110A" letter-spacing="${f1(o.subSize * 0.03)}">${o.sub}</text>`; y += o.subSize * 0.2;
    s += `<path d="M${m} ${f1(y)} H${w - m}" stroke="#15110A" stroke-width="3"/>`; y += 8; }
  y += o.gapTop ?? 16;
  const cols = o.cols || 3, g = 22, cw = (w - 2 * m - (cols - 1) * g) / cols, lh = o.lh || 22, lw = o.lw || 7;
  for (let c = 0; c < cols; c++) {
    const x0 = m + c * (cw + g);
    let yy = y;
    if (o.pic && o.pic.col === c) { // own engraving: hatched sky, a moon with craters, hills
      const ph = o.pic.h, px = x0, pw = (o.pic.span || 1) * cw + ((o.pic.span || 1) - 1) * g;
      s += `<path d="M${f1(px)} ${f1(yy)} h${f1(pw)} v${ph} h${f1(-pw)} Z" fill="url(#${p}-ht)" stroke="${PRINTD}" stroke-width="4"/>
      <path d="${circ(px + pw * 0.5, yy + ph * 0.42, ph * 0.28)}" fill="${PAPERL}" stroke="${PRINTD}" stroke-width="4"/>
      <path d="${circ(px + pw * 0.44, yy + ph * 0.36, ph * 0.06)} ${circ(px + pw * 0.58, yy + ph * 0.5, ph * 0.08)} ${circ(px + pw * 0.52, yy + ph * 0.3, ph * 0.035)}" fill="none" stroke="${PRINTD}" stroke-width="3"/>
      <path d="M${f1(px)} ${f1(yy + ph * 0.86)} Q${f1(px + pw * 0.3)} ${f1(yy + ph * 0.7)} ${f1(px + pw * 0.55)} ${f1(yy + ph * 0.84)} T${f1(px + pw)} ${f1(yy + ph * 0.78)} V${f1(yy + ph)} H${f1(px)} Z" fill="${PAPERL}" stroke="${PRINTD}" stroke-width="4"/>`;
      if (c + (o.pic.span || 1) - 1 >= c) yy += ph + 16;
    }
    const skip = o.pic && o.pic.span === 2 && o.pic.col === c - 1 ? o.pic.h + 16 : 0;
    yy += skip;
    let d = "";
    while (yy < h - m - 6) { const len = R() < 0.15 ? cw * (0.3 + 0.3 * R()) : cw * (0.82 + 0.18 * R()); d += `M${f1(x0 + lw / 2)} ${f1(yy)} H${f1(x0 + len - lw / 2)} `; yy += R() < 0.12 ? lh * 1.8 : lh; }
    s += `<path d="${d}" stroke="${PRINT}" stroke-width="${lw}" stroke-linecap="round" opacity=".75"/>`;
  }
  return SV(w, h, s);
};
// a little blind newspaper (no text): a masthead bar, a rule and blind lines
const MININEWS = (p, w, h, seed = 3, tint = PAPER) => NEWS(p, w, h, { seed, tint, cols: 2, lh: 18, lw: 6, margin: 20, barW: 16, gapTop: 10 });
// ground strip of the moon (own): a wavy crest with craters
const GROUND = (p, w = 880, h = 150, seed = 5) => { const R = mulberry32(seed);
  const cr = Array.from({ length: 6 }, (_, i) => [60 + i * (w - 120) / 5 + (R() - 0.5) * 50, 70 + R() * 40, 18 + R() * 22]);
  return SV(w, h, `<path d="M8 40 Q${w * 0.2} 14 ${w * 0.4} 34 T${w * 0.8} 30 T${w - 8} 36 V${h - 8} Q${w - 8} ${h - 8} ${w - 30} ${h - 8} H30 Q8 ${h - 8} 8 ${h - 30} Z" fill="${MOONM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 52 Q${w * 0.2} 30 ${w * 0.4} 48" fill="none" stroke="${MOONL}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
  ${cr.map(([x, y, r]) => crater(x, y, r)).join("")}`); };
// a drawn question mark (yellow with a dark outline); ~110 px tall at 80 x 112, smaller than the punchline letters
const QM = () => SV(100, 140, `<path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M24 40 C24 6 80 4 80 38 C80 62 50 64 50 90" fill="none" stroke="${YEL}" stroke-width="15" stroke-linecap="round"/>
  <path d="${circ(50, 122, 15)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
// paper scrap (for the crumbling creatures)
const SCRAP = (c) => SV(40, 30, `<path d="M3 6 L36 2 L38 25 L5 28 Z" fill="${PAPERL}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M9 12 H30 M9 19 H24" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`);
// a cartoon glove hand, raised, palm to the viewer, with a cuff and a coloured sleeve (viewBox 220 x 300)
const HAND = (sleeve) => SV(220, 300, `<path d="${rr(48, 240, 124, 60, 12)}" fill="${sleeve}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(58, 206, 104, 42, 12)}" fill="#E7DCC8" stroke="${K}" stroke-width="7"/>
  ${[[56, 62], [86, 40], [116, 46], [146, 70]].map(([x, y]) => `<path d="${rr(x, y, 30, 140, 15)}" fill="${GLOVE}" stroke="${K}" stroke-width="7"/>`).join("")}
  <path d="M60 150 C28 132 12 110 22 96 C34 84 56 104 74 124 Z" fill="${GLOVE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(50, 120, 130, 98, 40)}" fill="${GLOVE}" stroke="${K}" stroke-width="7"/>
  <path d="M84 150 V186 M110 150 V190 M136 150 V186" stroke="#D8CBB4" stroke-width="6" stroke-linecap="round"/>`);
const HEART = (c = RED) => SV(80, 74, `<path d="M40 70 C14 50 4 36 4 22 C4 8 16 2 26 2 C34 2 38 8 40 14 C42 8 46 2 54 2 C64 2 76 8 76 22 C76 36 66 50 40 70 Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M20 18 Q22 12 28 11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): big moon, a small friendly bat-person in front, a tilted newspaper =================
const HOOKSTARS = [[110, 790], [948, 775], [950, 1240]];
const hookCss = (p) => `
   #${p}-mn{${abs(480, 740, 440, 440)}transform-origin:50% 50%;}
   #${p}-bt{${abs(150, 745, 420, 400)}transform-origin:50% 100%;}
   #${p}-np{${abs(180, 1148, 680, 280)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-mn">${MOON(p + "-mo", 460)}</div>
      <div id="${p}-np" class="${p}-stk">${NEWS(p + "-nw", 680, 280, { mast: "THE SUN", mastSize: 90, sub: "NEW YORK · 1835", subSize: 72, seed: 11, cols: 3, margin: 24, gapTop: 14 })}</div>
      <div id="${p}-bt" class="${p}-stk">${BAT(p + "-ba")}</div>
${SPARKS(p, HOOKSTARS, 50)}`;
const hookSet = (p) => `${batSet(p + "-ba")}
      gsap.set("#${p}-bt", { rotation: -3 }); gsap.set("#${p}-np", { rotation: -1.5 });`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${batFlap(p + "-ba", t0, d, 0.4, ex)}
${loopKF(`#${p}-bt`, "{ y: [0, -10, 0], x: [0, 6, 0] }", t0, d, 0.8, ex)}
${loopKF(`#${p}-mn`, "{ rotation: [0, 2, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-np`, "{ y: [0, -6, 0] }", t0, d, 1.0, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosser Mond, kleiner freundlicher Fledermausmensch, schraege Zeitung", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookIdle(p, 0, d)}`, { kb: false, serif: true }));
}

// ================= ZEITUNG: the newspaper page "THE SUN / NEW YORK · 1835" flies in (stays inside x 80-1000) (c02) =================
{
  const p = "zeitung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zeitungsblatt THE SUN / NEW YORK 1835 fliegt herein", s, d,
    `#zeitung-np{${abs(150, 595, 780, 820)}transform-origin:50% 50%;}`,
    `      <div id="zeitung-np" class="zeitung-stk">${NEWS("zeitung-nw", 780, 820, { mast: "THE SUN", mastSize: 128, sub: "NEW YORK · 1835", subSize: 76, seed: 24, cols: 3, pic: { col: 1, h: 230 }, margin: 34 })}</div>
${SPARKS(p, [[120, 640], [955, 1180]], 48)}`,
    `      tl.fromTo("#zeitung-np", { x: 80, y: -30, rotation: 12, scale: 0.74 }, { x: 0, y: 0, rotation: -2, scale: 1, duration: 0.42, ease: "power3.out", immediateRender: true }, 0);
${loopKF("#zeitung-np", "{ rotation: [-2, 0, -2], y: [0, -6, 0] }", 0.45, f2(d - 0.55), 1.1)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`, { serif: true }));
}

// ================= ARTIKEL: six newspaper sheets fan out like cards, a calendar sheet "25. AUGUST" (c03) =================
{
  const p = "artikel";
  const [s, d] = S(p);
  const ANG = [-32, -19.2, -6.4, 6.4, 19.2, 32], TINT = [PAPER, PAPERL, PAPER, "#EFDDB0", PAPERL, PAPER];
  const RINGS = SV(340, 60, [70, 170, 270].map((x) => `<path d="${rr(x - 12, 0, 24, 44, 12)}" fill="#C9CFE6" stroke="${K}" stroke-width="6"/>`).join(""));
  scenes.push(scene(p, "Sechs Zeitungsblaetter faechern auf, Kalenderblatt 25. AUGUST", s, d,
    ANG.map((_, i) => `#artikel-n${i}{${abs(260, 920, 260, 340)}transform-origin:50% 100%;}`).join("\n     ") + `
     #artikel-cal{${abs(600, 600, 365, 360)}transform-origin:50% 0%;}
     #artikel-rg{${abs(12, 0, 340, 60)}z-index:2;}`,
    `${ANG.map((_, i) => `      <div id="artikel-n${i}" class="artikel-stk">${MININEWS(`artikel-m${i}`, 260, 340, 30 + i, TINT[i])}</div>`).join("\n")}
      <div id="artikel-cal">
  ${plate("artikel-cm", 0, 30, 365, 112, "AUGUST", 72, `background:${RED};`, "#fff")}
  ${plate("artikel-cd", 0, 134, 365, 216, "25.", 130, `background:#fff;`)}
        <div id="artikel-rg">${RINGS}</div>
      </div>`,
    `${ANG.map((a, i) => `      tl.fromTo("#artikel-n${i}", { rotation: ${f1(a * 0.12)}, x: ${i * 3}, y: ${-i * 3} }, { rotation: ${a}, x: 0, y: 0, duration: 0.32, ease: "power3.out", immediateRender: true }, ${f2(0.12 + i * 0.09)});`).join("\n")}
${popWhole("#artikel-cal", 0.2, -6, 0)}
${loopKF("#artikel-cal", "{ y: [0, -6, 0, 6, 0] }", 0.5, f2(d - 0.6), 1.1)}
${ANG.map((_, i) => loopKF(`#artikel-n${i}`, "{ y: [0, -8, 0] }", f2(0.75 + i * 0.04), f2(d - 0.85 - i * 0.04), 0.9)).join("\n")}`, { serif: true }));
}

// ================= ASTRONOM: a top hat (the astronomer, no face) at the eyepiece of a brass telescope, a small moon (c04) =================
{
  const p = "astronom";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zylinder-Hut am Okular eines Messing-Teleskops, kleiner Mond", s, d,
    `#astronom-te{${abs(140, 720, 800, 653)}transform-origin:45% 95%;}
     #astronom-ht{${abs(120, 960, 210, 182)}transform-origin:50% 100%;}
     #astronom-mn{${abs(830, 690, 140, 140)}transform-origin:50% 50%;}`,
    `      <div id="astronom-mn">${MOON("astronom-mo", 140, false)}</div>
      <div id="astronom-te" class="astronom-stk">${TELE("astronom-tl")}</div>
      <div id="astronom-ht" class="astronom-stk">${TOPHAT()}</div>
${SPARKS(p, [[130, 760], [560, 720], [950, 1060]], 46)}`,
    `      gsap.set("#astronom-tl-t2", { x: -90 }); gsap.set("#astronom-tl-t3", { x: -170 });
${pop("#astronom-te", 0, 0.85, 0.3)}
${pop("#astronom-mn", 0, 0.7, 0.3)}
      tl.fromTo("#astronom-ht", { y: -50, rotation: -12 }, { y: 0, rotation: 8, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.05);
      tl.to("#astronom-tl-t2", { x: 0, duration: 0.3, ease: "power2.out" }, 0.9);
      tl.to("#astronom-tl-t3", { x: 0, duration: 0.3, ease: "power2.out" }, 1.1);
${loopKF("#astronom-ht", "{ rotation: [8, 12, 8], y: [0, -4, 0] }", 0.45, f2(d - 0.55), 0.8)}
${loopKF("#astronom-mn", "{ scale: [1, 1.06, 1] }", 0.35, f2(d - 0.45), 0.9)}
${twinkle(p, 3, 0.05, f2(d - 0.15))}`));
}

// ================= RIESIG: the telescope grows - the segments slide out, the tiny hat looks up at it (c05) =================
{
  const p = "riesig";
  const [s, d] = S(p);
  scenes.push(scene(p, "Teleskop waechst riesig, winziger Hut daneben", s, d,
    `#riesig-te{${abs(110, 640, 860, 701)}transform-origin:22% 90%;}
     #riesig-ht{${abs(145, 1160, 104, 90)}transform-origin:50% 100%;}
     #riesig-ln{${abs(820, 640, 150, 130)}}`,
    `      <div id="riesig-te" class="riesig-stk">${TELE("riesig-tl")}</div>
      <div id="riesig-ht" class="riesig-stk">${TOPHAT()}</div>
      <div id="riesig-ln">${SV(150, 130, `<path id="riesig-l0" d="M20 120 L60 80 M60 120 L110 70 M100 124 L140 90" stroke="${YEL}" stroke-width="12" stroke-linecap="round"/>`)}</div>`,
    `      tl.fromTo("#riesig-te", { scale: 0.72 }, { scale: 1, duration: 1.0, ease: "power2.inOut", immediateRender: true }, 0);
      tl.fromTo("#riesig-tl-t2", { x: -110 }, { x: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.35);
      tl.fromTo("#riesig-tl-t3", { x: -190 }, { x: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.7);
      tl.fromTo("#riesig-ln", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 1.0);
      tl.to("#riesig-te", { keyframes: { rotation: [0, -1.5, 1, 0] }, duration: 0.4, ease: "none" }, 1.0);
      tl.fromTo("#riesig-ht", { rotation: 0 }, { rotation: -22, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.4);
${loopKF("#riesig-ht", "{ y: [0, -10, 0] }", 0.85, f2(d - 0.95), 0.5)}
${loopKF("#riesig-ln", "{ opacity: [1, 0.4, 1] }", 1.2, f2(d - 1.3), 0.35)}`));
}

// ================= BLICK: the view through the telescope - a brass ring, the moon zooms in until the craters fill the circle (c06) =================
{
  const p = "blick";
  const [s, d] = S(p);
  const RS = mulberry32(6);
  const stars = Array.from({ length: 26 }, () => [60 + RS() * 660, 60 + RS() * 660, 1.5 + RS() * 3]);
  const RING = SV(780, 780, `<defs><clipPath id="${p}-cl"><path d="${circ(390, 390, 372)}"/></clipPath></defs>
    <path d="${circ(390, 390, 372)}" fill="#0B1230"/>
    <g clip-path="url(#${p}-cl)">
      <path d="${stars.map(([x, y, r]) => circ(x, y, r)).join(" ")}" fill="#fff" opacity=".8"/>
      <g id="${p}-mz">${nest(90, 90, 600, 600, 600, 600, MOON(p + "-mo", 600, false))}</g>
      <g id="${p}-qs">${[[250, 420], [520, 300], [430, 560]].map(([x, y], i) => `<g id="${p}-q${i}">${nest(x - 28, y - 39, 56, 78, 100, 140, QM())}</g>`).join("")}</g>
      <path d="M390 18 V762 M18 390 H762" stroke="#fff" stroke-width="3" opacity=".35"/>
      <path d="${circ(390, 390, 360)}" fill="none" stroke="#000" stroke-width="40" opacity=".35"/></g>
    <path d="${circ(390, 390, 376)}" fill="none" stroke="${K}" stroke-width="40"/>
    <path d="${circ(390, 390, 376)}" fill="none" stroke="${BRASS}" stroke-width="24"/>
    <path d="M150 120 A330 330 0 0 1 300 46" fill="none" stroke="${BRASSL}" stroke-width="10" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Blick durchs Teleskop: Messing-Ring, Mond zoomt heran", s, d,
    `#blick-ri{${abs(150, 625, 780, 780)}}`,
    `      <div id="blick-ri" class="blick-stk">${RING}</div>`,
    `      gsap.set("#blick-mz", { svgOrigin: "330 300" });
${[0, 1, 2].map((i) => `      gsap.set("#blick-q${i}", { svgOrigin: "${[[250, 420], [520, 300], [430, 560]][i].join(" ")}" });`).join("\n")}
      tl.fromTo("#blick-mz", { scale: 0.55 }, { scale: 2.3, duration: 1.4, ease: "power2.inOut", immediateRender: true }, 0);
${[0, 1, 2].map((i) => `      tl.fromTo("#blick-q${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(1.3 + i * 0.15)});
${loopKF(`#blick-q${i}`, "{ rotation: [0, -10, 0, 10, 0] }", f2(1.6 + i * 0.15), f2(d - 1.7 - i * 0.15), 0.8)}`).join("\n")}
${pop("#blick-ri", 0, 0.88, 0.3)}`));
}

// ================= FLEDER: the bat-person flutters over the moon ground (Klotz cuts himself cardboard wings) (c07) =================
{
  const p = "fleder";
  const [s, d] = S(p);
  scenes.push(scene(p, "Comic-Fledermausmensch flattert ueber Mondboden", s, d,
    `#fleder-gr{${abs(125, 1185, 830, 150)}}
     #fleder-bt{${abs(260, 760, 440, 420)}transform-origin:50% 50%;}`,
    `      <div id="fleder-gr" class="fleder-stk">${GROUND("fleder-g", 830, 150, 7)}</div>
      <div id="fleder-bt" class="fleder-stk">${BAT("fleder-ba")}</div>
${SPARKS(p, [[140, 780], [900, 800], [880, 1080]], 46)}`,
    `${batSet("fleder-ba")}
${pop("#fleder-bt", 0, 0.75, 0.3, -8, 30)}
${pop("#fleder-gr", 0, 0.95, 0.25)}
${batFlap("fleder-ba", 0.05, f2(d - 0.15), 0.32)}
${loopKF("#fleder-bt", "{ y: [0, -22, 0], rotation: [-4, 4, -4] }", 0.3, f2(d - 0.4), 0.64)}
${twinkle(p, 3, 0.05, f2(d - 0.15))}`));
}

// ================= EINHORN: the blue goat-unicorn (beard, ONE horn) hops over the craters (c08) =================
{
  const p = "einhorn";
  const [s, d] = S(p);
  scenes.push(scene(p, "Blaues Ziegen-Einhorn mit Bart und einem Horn huepft ueber Krater", s, d,
    `#einhorn-gr{${abs(125, 1185, 830, 150)}}
     #einhorn-un{${abs(150, 830, 430, 380)}transform-origin:50% 100%;}`,
    `      <div id="einhorn-gr" class="einhorn-stk">${GROUND("einhorn-g", 830, 150, 12)}</div>
      <div id="einhorn-un" class="einhorn-stk">${UNICORN("einhorn-uc")}</div>
${SPARKS(p, [[160, 600], [920, 640], [940, 980]], 46)}`,
    `      gsap.set("#einhorn-uc-hd", { svgOrigin: "300 110" }); gsap.set("#einhorn-uc-tl", { svgOrigin: "96 132" });
${[0, 1, 2, 3].map((i) => `      gsap.set("#einhorn-uc-l${i}", { svgOrigin: "${[113, 261, 145, 293][i]} 210" });`).join("\n")}
${pop("#einhorn-un", 0, 0.85, 0.25)}
      // two hops to the right (up and down in y, never past x 1000)
      tl.to("#einhorn-un", { keyframes: { x: [0, 50, 100, 150, 200], y: [0, -150, 0, -150, 0], rotation: [0, -8, 0, -8, 0] }, duration: 1.3, ease: "none" }, 0.1);
${[0, 1, 2, 3].map((i) => `      tl.to("#einhorn-uc-l${i}", { keyframes: { rotation: [0, ${i < 2 ? 25 : -25}, 0, ${i < 2 ? 25 : -25}, 0] }, duration: 1.3, ease: "none" }, 0.1);`).join("\n")}
${loopKF("#einhorn-uc-hd", "{ rotation: [0, -6, 0] }", 0.1, f2(d - 0.2), 0.52)}
${loopKF("#einhorn-uc-tl", "{ rotation: [0, 18, 0] }", 0.1, f2(d - 0.2), 0.3)}
${twinkle(p, 3, 0.05, f2(d - 0.15))}`));
}

// ================= BIBER: the beaver walks upright, paddle tail swinging (c09) =================
{
  const p = "biber";
  const [s, d] = S(p);
  scenes.push(scene(p, "Biber laeuft aufrecht auf zwei Beinen", s, d,
    `#biber-gr{${abs(125, 1185, 830, 150)}}
     #biber-bv{${abs(170, 760, 320, 450)}transform-origin:50% 100%;}`,
    `      <div id="biber-gr" class="biber-stk">${GROUND("biber-g", 830, 150, 21)}</div>
      <div id="biber-bv" class="biber-stk">${BEAVER("biber-bb")}</div>
${SPARKS(p, [[900, 760], [140, 760]], 46)}`,
    `      gsap.set("#biber-bb-lL", { svgOrigin: "128 352" }); gsap.set("#biber-bb-lR", { svgOrigin: "192 352" }); gsap.set("#biber-bb-tl", { svgOrigin: "100 330" });
${pop("#biber-bv", 0, 0.85, 0.25)}
      tl.to("#biber-bv", { x: 270, duration: ${f2(d - 0.2)}, ease: "none" }, 0.05);
${loopKF("#biber-bb-lL", "{ rotation: [0, 18, 0, -18, 0] }", 0.05, f2(d - 0.15), 0.6)}
${loopKF("#biber-bb-lR", "{ rotation: [0, -18, 0, 18, 0] }", 0.05, f2(d - 0.15), 0.6)}
${loopKF("#biber-bv", "{ y: [0, -10, 0], rotation: [-3, 3, -3] }", 0.05, f2(d - 0.15), 0.6)}
${loopKF("#biber-bb-tl", "{ rotation: [0, 8, 0, -8, 0] }", 0.05, f2(d - 0.15), 0.6)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`));
}

// ================= HAENDE: newspapers go from hand to hand (three cartoon glove hands), little hearts (c10) =================
{
  const p = "haende";
  const [s, d] = S(p);
  const H = [[110, 1000, RED], [410, 880, UNI], [700, 1000, "#3DAA4E"]];
  // paper positions above each hand (top-left of a 200 x 150 paper)
  const P = [[140, 845], [440, 725], [730, 845]];
  scenes.push(scene(p, "Zeitungen gehen von Hand zu Hand", s, d,
    H.map(([x, y], i) => `#haende-h${i}{${abs(x, y, 220, 300)}transform-origin:50% 100%;}`).join("\n     ") + `
     #haende-p0, #haende-p1{${abs(0, 0, 200, 150)}transform-origin:50% 50%;}
     ${[0, 1, 2].map((i) => `#haende-he${i}{${abs([330, 640, 880][i], [700, 660, 760][i], 70, 64)}transform-origin:50% 100%;}`).join(" ")}`,
    `${H.map(([, , c], i) => `      <div id="haende-h${i}" class="haende-stk">${HAND(c)}</div>`).join("\n")}
      <div id="haende-p0" class="haende-stk">${MININEWS("haende-m0", 200, 150, 41)}</div>
      <div id="haende-p1" class="haende-stk">${MININEWS("haende-m1", 200, 150, 42, PAPERL)}</div>
${[0, 1, 2].map((i) => `      <div id="haende-he${i}" class="haende-stk">${HEART(i === 1 ? YEL : RED)}</div>`).join("\n")}`,
    `${H.map((_, i) => pop(`#haende-h${i}`, 0, 0.85, 0.25, 0, 30)).join("\n")}
      gsap.set("#haende-p0", { x: ${P[0][0]}, y: ${P[0][1]}, rotation: -6 }); gsap.set("#haende-p1", { x: ${P[0][0]}, y: ${P[0][1]}, rotation: -6, opacity: 0 });
      // paper 1: hand 1 -> hand 2 -> hand 3 (arcs); paper 2 appears in hand 1 and goes to hand 2
      tl.to("#haende-p0", { keyframes: { x: [${P[0][0]}, 290, ${P[1][0]}], y: [${P[0][1]}, 690, ${P[1][1]}], rotation: [-6, 10, 4] }, duration: 0.45, ease: "power1.inOut" }, 0.25);
      tl.to("#haende-p0", { keyframes: { x: [${P[1][0]}, 590, ${P[2][0]}], y: [${P[1][1]}, 690, ${P[2][1]}], rotation: [4, 14, 6] }, duration: 0.45, ease: "power1.inOut" }, 0.95);
      tl.fromTo("#haende-p1", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, 0.85);
      tl.to("#haende-p1", { keyframes: { x: [${P[0][0]}, 290, ${P[1][0]}], y: [${P[0][1]}, 690, ${P[1][1]}], rotation: [-6, 10, -3] }, duration: 0.45, ease: "power1.inOut" }, 1.25);
${[[1, 0.68], [2, 1.38], [1, 1.68]].map(([h, t]) => `      tl.to("#haende-h${h}", { keyframes: { y: [0, 14, 0] }, duration: 0.25, ease: "none" }, ${t});`).join("\n")}
${H.map((_, i) => loopKF(`#haende-h${i}`, "{ rotation: [0, -4, 0, 4, 0] }", f2(0.3 + i * 0.05), f2(d - 0.4 - i * 0.05), 0.9)).join("\n")}
${[0, 1, 2].map((i) => `      tl.fromTo("#haende-he${i}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, ${f2(0.5 + i * 0.35)});
${loopKF(`#haende-he${i}`, "{ y: [0, -10, 0], scale: [1, 1.08, 1] }", f2(0.75 + i * 0.35), f2(d - 0.85 - i * 0.35), 0.5)}`).join("\n")}`));
}

// ================= ZERFALL: the three moon creatures crumble into paper scraps that flutter down (c11) =================
{
  const p = "zerfall";
  const [s, d] = S(p);
  const CR = [ // id, box [l, t, w, h], crumble time, scrap tint
    ["bt", [110, 690, 300, 286], 0.55, BATW], ["un", [560, 660, 360, 318], 0.8, UNI], ["bv", [400, 900, 230, 323], 1.05, BEAV]];
  const RS = mulberry32(11);
  const SC = [];
  CR.forEach(([id, [l, t, w, h], at, c], k) => { for (let i = 0; i < 12; i++) {
    const x0 = l + w * (0.15 + 0.7 * RS()), y0 = t + h * (0.15 + 0.7 * RS());
    const x1 = Math.min(940, Math.max(120, x0 + (RS() - 0.5) * 220)), y1 = 1240 + RS() * 60;
    SC.push({ id: `${p}-c${k}${String(i).padStart(2, "0")}`, x0, y0, x1, y1, at: f2(at + RS() * 0.12), r: f1((RS() - 0.5) * 720), c }); } });
  scenes.push(scene(p, "Mond-Wesen zerfallen in Papierschnipsel", s, d,
    `#zerfall-gr{${abs(125, 1215, 830, 110)}}
     ${CR.map(([id, [l, t, w, h]]) => `#zerfall-${id}{${abs(l, t, w, h)}transform-origin:50% 50%;}`).join("\n     ")}
     .zerfall-sc{position:absolute;left:0;top:0;width:40px;height:30px;}`,
    `      <div id="zerfall-gr" class="zerfall-stk">${GROUND("zerfall-g", 830, 110, 33)}</div>
      <div id="zerfall-bt" class="zerfall-stk">${BAT("zerfall-ba")}</div>
      <div id="zerfall-un" class="zerfall-stk">${UNICORN("zerfall-uc")}</div>
      <div id="zerfall-bv" class="zerfall-stk">${BEAVER("zerfall-bb")}</div>
${SC.map((q) => `      <div id="${q.id}" class="zerfall-sc">${SCRAP(q.c)}</div>`).join("\n")}`,
    `${batSet("zerfall-ba")}
${batFlap("zerfall-ba", 0, 0.5, 0.25)}
${CR.map(([id, , at]) => `${pop(`#zerfall-${id}`, 0, 0.9, 0.25)}
      tl.to("#zerfall-${id}", { keyframes: { x: [0, -6, 6, -4, 0] }, duration: 0.3, ease: "none" }, ${f2(at - 0.3)});
      tl.to("#zerfall-${id}", { opacity: 0, scale: 1.08, duration: 0.14, ease: "power1.in" }, ${at});`).join("\n")}
${SC.map((q) => `      gsap.set("#${q.id}", { x: ${f1(q.x0 - 20)}, y: ${f1(q.y0 - 15)}, opacity: 0 });
      tl.set("#${q.id}", { opacity: 1 }, ${q.at});
      tl.to("#${q.id}", { keyframes: { x: [${f1(q.x0 - 20)}, ${f1((q.x0 + q.x1) / 2 - 20)}, ${f1(q.x1 - 20)}], y: [${f1(q.y0 - 15)}, ${f1(q.y0 - 55)}, ${f1(q.y1 - 15)}], rotation: [0, ${f1(q.r / 2)}, ${q.r}] }, duration: 0.9, ease: "power1.in" }, ${q.at});`).join("\n")}`));
}

// ================= AHNUNG: the top hat with a big "?" - the astronomer knew nothing (c12) =================
{
  const p = "ahnung";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zylinder-Hut mit Fragezeichen, Teleskop daneben", s, d,
    `#ahnung-ht{${abs(250, 960, 340, 295)}transform-origin:50% 100%;}
     #ahnung-q0{${abs(380, 760, 80, 112)}transform-origin:50% 100%;}
     #ahnung-q1{${abs(240, 820, 56, 78)}transform-origin:50% 100%;} #ahnung-q2{${abs(560, 830, 56, 78)}transform-origin:50% 100%;}
     #ahnung-te{${abs(630, 880, 340, 277)}transform-origin:50% 100%;}`,
    `      <div id="ahnung-te" class="ahnung-stk">${TELE("ahnung-tl")}</div>
      <div id="ahnung-ht" class="ahnung-stk">${TOPHAT()}</div>
      <div id="ahnung-q0">${QM()}</div><div id="ahnung-q1">${QM()}</div><div id="ahnung-q2">${QM()}</div>`,
    `${pop("#ahnung-ht", 0, 0.85, 0.3, 0, 30)}
${pop("#ahnung-te", 0, 0.85, 0.3)}
      tl.fromTo("#ahnung-q0", { scale: 0.4, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.1);
      tl.fromTo(["#ahnung-q1", "#ahnung-q2"], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true, stagger: 0.15 }, 0.45);
${loopKF("#ahnung-ht", "{ rotation: [0, -7, 0, 7, 0] }", 0.4, f2(d - 0.5), 1.0)}
${loopKF("#ahnung-q0", "{ y: [0, -10, 0], rotation: [0, 8, 0] }", 0.45, f2(d - 0.55), 0.7)}
${loopKF("#ahnung-q1", "{ rotation: [0, -12, 0] }", 0.75, f2(d - 0.85), 0.6)}
${loopKF("#ahnung-q2", "{ rotation: [0, 12, 0] }", 0.9, f2(d - 1.0), 0.6)}`));
}

// ================= ERFUNDEN (punchline): quill + inkwell write on a sheet, a red stamp "ERFUNDEN" slams on (c13) =================
{
  const p = "erfunden";
  const [s, d] = S(p);
  const SHEET = SV(640, 500, `<rect x="5" y="5" width="630" height="490" rx="10" fill="${PAPERL}" stroke="${K}" stroke-width="8"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path id="${p}-w${i}" d="M50 ${70 + i * 66} q20 -22 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t30 0" fill="none" stroke="${PRINTD}" stroke-width="7" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="${i < 3 ? 0 : 700}"/>`).join("")}`);
  const INKWELL = SV(170, 160, `<path d="M20 60 Q20 40 40 40 H130 Q150 40 150 60 V140 Q150 152 138 152 H32 Q20 152 20 140 Z" fill="#33406E" stroke="${K}" stroke-width="7"/>
    <path d="${rr(50, 12, 70, 34, 8)}" fill="#22294A" stroke="${K}" stroke-width="6"/><path d="M36 64 V128" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".25"/>
    <path d="M60 46 Q85 56 110 46" fill="none" stroke="#5A6AA8" stroke-width="6" stroke-linecap="round"/>`);
  const QUILL = SV(200, 400, `<path d="M40 388 L60 300" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M40 388 L60 300" stroke="#C9CFE6" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 310 C30 220 60 90 180 10 C170 120 150 230 70 318 Z" fill="#FFFDF5" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M64 306 C90 220 130 120 176 16" fill="none" stroke="#C9CFE6" stroke-width="6" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${84 + i * 18} ${240 - i * 44} L${120 + i * 14} ${226 - i * 46}" stroke="#C9CFE6" stroke-width="4" stroke-linecap="round"/>`).join("")}`);
  const STAMP = SV(300, 260, `<path d="${circ(150, 46, 40)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(128, 70, 44, 110, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(40, 170, 220, 50, 10)}" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="${rr(50, 218, 200, 30, 6)}" fill="${RED}" stroke="${K}" stroke-width="6"/>
    <path d="M134 30 Q142 18 156 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/>`);
  scenes.push(scene(p, "Feder und Tintenfass, Stempel ERFUNDEN", s, d,
    `#erfunden-pp{${abs(200, 790, 640, 500)}transform-origin:50% 50%;}
     #erfunden-iw{${abs(110, 1180, 170, 160)}transform-origin:50% 100%;}
     #erfunden-qu{${abs(760, 760, 200, 400)}transform-origin:20% 97%;}
     #erfunden-st{${abs(370, 790, 300, 260)}transform-origin:50% 100%;}
     #erfunden-im{transform-origin:50% 50%;}`,
    `      <div id="erfunden-pp" class="erfunden-stk">${SHEET}</div>
      <div id="erfunden-iw" class="erfunden-stk">${INKWELL}</div>
${plate("erfunden-im", 230, 1015, 580, 150, "ERFUNDEN", 96, `background:rgba(255,255,255,0);border-color:${RED};border-width:9px;filter:none;`, RED)}
      <div id="erfunden-qu" class="erfunden-stk">${QUILL}</div>
      <div id="erfunden-st" class="erfunden-stk">${STAMP}</div>`,
    `${pop("#erfunden-pp", 0, 0.9, 0.3, -3)}
${pop("#erfunden-iw", 0, 0.8, 0.25)}
${pop("#erfunden-qu", 0, 0.8, 0.25, 10)}
      // the quill writes three more lines, then moves aside
${[3, 4, 5].map((i, k) => `      tl.to("#erfunden-w${i}", { attr: { "stroke-dashoffset": 0 }, duration: 0.14, ease: "none" }, ${f2(0.05 + k * 0.14)});`).join("\n")}
      tl.to("#erfunden-qu", { keyframes: { x: [0, -60, -10, -70, -20, -80, 0], y: [0, 70, 70, 130, 130, 200, 0], rotation: [0, -4, 4, -4, 4, -4, 0] }, duration: 0.5, ease: "none" }, 0.02);
      gsap.set("#erfunden-im", { rotation: -8, opacity: 0 }); gsap.set("#erfunden-st", { opacity: 0 });
      // the stamp drops and slams (0.55), the red imprint is there as a whole, the stamp lifts away
      tl.fromTo("#erfunden-st", { y: -25, scale: 1.08, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.25, ease: "power3.in", immediateRender: false }, 0.3);
      tl.set("#erfunden-im", { opacity: 1 }, 0.55);
      tl.fromTo("#erfunden-im", { scale: 1.06 }, { scale: 1, duration: 0.15, ease: "power2.out", immediateRender: false }, 0.55);
      tl.to("#erfunden-pp", { keyframes: { scale: [1, 0.97, 1] }, duration: 0.2, ease: "none" }, 0.55);
      tl.to("#erfunden-st", { y: -40, opacity: 0, duration: 0.3, ease: "power2.out" }, 0.8);
${loopKF("#erfunden-im", "{ scale: [1, 1.04, 1] }", 1.15, f2(d - 1.25), 0.6)}
${loopKF("#erfunden-qu", "{ rotation: [0, -5, 0] }", 0.6, f2(d - 0.7), 0.8)}`));
}

// ================= BANNER: a newspaper page with the title banner "Der große Mond-Schwindel" (c14) =================
{
  const p = "banner";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zeitungsseite mit Titel-Banner Der grosse Mond-Schwindel", s, d,
    `#banner-np{${abs(130, 700, 820, 640)}transform-origin:50% 50%;}
     #banner-bn{transform-origin:50% 50%;}`,
    `      <div id="banner-np" class="banner-stk">${NEWS("banner-nw", 820, 640, { mast: "THE SUN", mastSize: 100, sub: "NEW YORK · 1835", subSize: 72, seed: 77, cols: 3, pic: { col: 0, h: 100 }, margin: 32, gapTop: 256 })}</div>
${plate("banner-bn", 165, 942, 750, 230, "Der große|Mond-Schwindel", 84, `background:${YEL};border-radius:10px;`, K, "", "'Zeitung'")}
${SPARKS(p, [[150, 680], [935, 1380]], 46)}`,
    `${pop("#banner-np", 0, 0.85, 0.3, 4)}
${popWhole("#banner-bn", 0.2, -4, -2)}
${loopKF("#banner-bn", "{ scale: [1, 1.025, 1] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#banner-np", "{ y: [0, -6, 0] }", 0.35, f2(d - 0.45), 1.0)}
${twinkle(p, 2, 0.05, f2(d - 0.15))}`, { serif: true }));
}

// ================= FRAGE + loop: a speech bubble with a mini newspaper, a "?" and typing dots; then the hook picture again (c15 + c16) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const BUB = SV(640, 480, `<path d="M60 20 H580 Q620 20 620 60 V330 Q620 370 580 370 H470 L520 460 L390 370 H60 Q20 370 20 330 V60 Q20 20 60 20 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    ${nest(60, 60, 240, 180, 200, 150, MININEWS(p + "-mn", 200, 150, 9))}
    <g id="${p}-qq">${nest(360, 56, 100, 140, 100, 140, QM())}</g>
    ${[0, 1, 2].map((i) => `<path id="${p}-d${i}" d="${circ(110 + i * 56, 300, 18)}" fill="${INKC}"/>`).join("")}
    <path d="M300 300 H560" stroke="${INKC}" stroke-width="20" stroke-linecap="round" opacity=".6"/>`);
  const hookIds = [`#${p}-mn`, `#${p}-bt`, `#${p}-np`, ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-bb"];
  scenes.push(scene(p, "Sprechblase mit Mini-Zeitung und Fragezeichen, Loop", s, d, hookCss(p) + `
     #frage-bb{${abs(130, 735, 640, 480)}transform-origin:50% 90%;}`,
    hookBody(p) + `
      <div id="frage-bb" class="frage-stk">${BUB}</div>`,
    `${hookSet(p)}
      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frage-qq", { svgOrigin: "410 196" });
${pop("#frage-bb", 0, 0.8, 0.3, 0, 24)}
${loopKF("#frage-qq", "{ rotation: [0, -10, 0, 10, 0] }", 0.3, f2(LOOP - 0.35), 1.0)}
${[0, 1, 2].map((i) => loopKF(`#frage-d${i}`, "{ opacity: [1, 0.25, 1] }", f2(0.2 + i * 0.12), f2(LOOP - 0.3 - i * 0.12), 0.6)).join("\n")}
${loopKF("#frage-bb", "{ y: [0, -8, 0] }", 0.35, f2(LOOP - 0.4), 1.0)}
      // loop (${LOOP}): hard switch in one frame - bubble gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false, serif: true }));
}

// ================= background: night sky with stars (a few twinkle in whole periods, loop-seamless) and a dark moon-dust floor =================
{
  const RS = mulberry32(24);
  // no stars behind the caption block (x 40-1040, y 250-730): no dots between the words
  const ST = Array.from({ length: 90 }, () => [RS() * 1080, 40 + RS() * 1480, 1.5 + RS() * 3.2, 0.35 + RS() * 0.55]).filter(([x, y]) => !(y > 250 && y < 730 && x > 40 && x < 1040));
  const TWC = ST.filter((_, i) => i % 11 === 0).slice(0, 8);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: ${SKY}; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0A1130 0%, #121C46 55%, #1C2A62 100%); }
    #bg-st, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-st" width="1080" height="1920" viewBox="0 0 1080 1920">
${ST.map(([x, y, r, o], i) => `      <path d="${circ(x, y, r)}" fill="${i % 7 === 0 ? "#FFE9A8" : "#fff"}" opacity="${f2(o)}"/>`).join("\n")}
${TWC.map(([x, y], i) => `      <path id="bg-t${i}" d="M${f1(x)} ${f1(y - 14)} Q${f1(x + 2)} ${f1(y - 2)} ${f1(x + 14)} ${f1(y)} Q${f1(x + 2)} ${f1(y + 2)} ${f1(x)} ${f1(y + 14)} Q${f1(x - 2)} ${f1(y + 2)} ${f1(x - 14)} ${f1(y)} Q${f1(x - 2)} ${f1(y - 2)} ${f1(x)} ${f1(y - 14)} Z" fill="#fff" opacity=".7"/>`).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1590 Q200 1560 420 1582 T820 1574 T1080 1586 V1920 H0 Z" fill="#1A2350"/>
      <path d="M0 1590 Q200 1560 420 1582 T820 1574 T1080 1586" fill="none" stroke="#3A4A8E" stroke-width="5"/>
      <path d="${ell(160, 1700, 70, 16)} ${ell(520, 1820, 110, 22)} ${ell(980, 1860, 80, 18)} ${ell(330, 1880, 60, 12)}" fill="#141B40"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // a few stars twinkle: whole periods over the film, so the last frame leads straight back into frame 0
${TWC.map((_, i) => `      gsap.set("#bg-t${i}", { transformOrigin: "50% 50%" });
      tl.fromTo("#bg-t${i}", { opacity: 0.7, scale: 1 }, { opacity: 0.15, scale: 0.5, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}
// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption word (not in the 6-word limit),
// but its words count for the reading time. A no-break space inside a word ("löschen …") keeps the ellipsis with its word.
// Fixed word gap: every word has 11 px margins (each word is an inline-block, so a word - also "FLEDERMAUS-" or "FAKE-NEWS" - never breaks
// inside). No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// Against orphans, over-wide lines (> 920 px) and > 6 words (each change keeps the meaning):
// hook "Auf dem MOND / Leben entdeckt?!" ("MOND entdeckt?!" is 925 px wide, every other split leaves "entdeckt?!" alone),
// "Sechs Artikel. Ab / dem 25. August." ("Ab dem 25. August." > 920 px; "25. August." stays together), "Ein berühmter / Astronom habe /
// es gesehen.", "Mit einem RIESIGEN Teleskop." -> "Sein Teleskop / war RIESIG." (every split of the original leaves one word alone or
// is > 920 px), "Und was / gab es da?", "Menschen mit / FLEDERMAUS- / Flügeln dran!" (keyword kept whole, the break is after its hyphen;
// "Flügeln!" alone would be an orphan), "Blaue Einhörner!" (one line), "BIBER, die / auf zwei / Beinen laufen!", "Der Astronom / ahnte
// nichts." ("wusste von nichts." is too wide), "Ein Reporter hatte alles ERFUNDEN." -> "ERFUNDEN / hatte alles / ein Reporter!" ("ERFUNDEN." alone would be an orphan,
// "alles ERFUNDEN" > 920 px), "Heute heißt es „Der große Mond-Schwindel“." -> "„Der große / Mond-Schwindel“ / heißt es heute.",
// "Welche / FAKE-NEWS / hast du geglaubt?".
// Punchline "ERFUNDEN" at PT px: the largest type in the film (keywords 140, calendar 130, newspaper masthead <= 128, stamp 100, badge 80).
const HOOKW = ["#1835", "/", "Auf", "dem", "*MOND", "/", "Leben", "entdeckt?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["So", "stand", "es", "/", "in", "der", "Zeitung."] },
  { id: "c03", words: ["Sechs", "Artikel.", "/", "Ab", "dem", "#25.~August"] },
  { id: "c04", words: ["Ein", "berühmter", "/", "Astronom", "sah", "/", "es", "angeblich."] },
  { id: "c05", words: ["Sein", "Teleskop", "/", "war", "*RIESIG."], shake: true },
  { id: "c06", words: ["Und", "was", "/", "gab", "es", "da?"] },
  { id: "c07", words: ["Menschen,", "die", "/", "*FLEDERMAUS-", "/", "*FLÜGELN", "hatten!"] },
  { id: "c08", words: ["Blaue", "Einhörner!"] },
  { id: "c09", words: ["*BIBER,", "die", "/", "auf", "zwei", "/", "Beinen", "laufen!"] },
  { id: "c10", words: ["Die", "Leute", "/", "waren", "begeistert."] },
  { id: "c11", words: ["Doch", "nichts", "/", "davon", "war", "echt."] },
  { id: "c12", words: ["Der", "Astronom", "/", "ahnte", "nichts."] },
  { id: "c13", words: ["Alles", "/", "!ERFUNDEN", "–", "/", "vom", "Reporter!"], shake: "y" },
  { id: "c14", words: ["„Der", "große", "/", "Mond-Schwindel“", "/", "heißt", "es", "heute."] },
  { id: "c15", words: ["Welche", "/", "*FAKE-NEWS", "/", "hast", "du", "geglaubt?"], hard: true },
  { id: "c16", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut (0.067 s), so no cut shows a moment entirely without text
// KANN 12: the clip and its first word start 0.1 s before the cut (visible from 2 frames before it); the old caption's exit ends 0.07 s
// before its cut, so the frame where the new word starts shows only the fading old one and the next frame only the new one.
const LEAD = 0.1;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#^".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr"${i ? ' style="margin:0 11px 12px"' : ""}>${esc(w.slice(1))}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    // a lone dash next to the punchline sits at its middle height, not on the baseline
    return `<span id="${c.id}-o${i}" class="${cls}"${w === "–" ? ' style="vertical-align:42px"' : ""}><span id="${c.id}-w${i}" class="g">${esc(k ? w.slice(1) : w)}</span></span>`;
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
      if (!c.still && !c.loop) { capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${f2(c.s + 0.02)});\n`; full = Math.max(full, c.s + 0.02 + KD); n++; }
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
const PT = +(process.env.PT || 165); // punchline size: the largest type in the film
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

// ================= Klotz (rig from Folge 1-23 at his usual place; gag: cardboard wings - they drop off at the punchline - and the paper upside down) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40, aL: 15 },
  lean:       { eye: 1.1, ps: 1.1, px: -10, py: -6, bL: -20, bR: -20, tL: 0, tR: 0, mx: 0.4, my: 0.4, g: 0, aR: -25, aL: 25 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // holds the cardboard up in his raised left hand (screen left)
  build:      { eye: 1.06, ps: 1.0, px: -14, py: -8, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.7, aR: -30, aL: 130 },
  // flaps: arms raised high (hands stay left of x 1000), big grin, looks up (to the moon)
  flap:       { eye: 1.06, ps: 1.0, px: 0, py: -12, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -130, aL: 130 },
  // looks down-left at the fallen wings
  down:       { eye: 1.1, ps: 0.8, px: -14, py: 12, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.5, g: 0, aR: -40, aL: 15 },
  // reads the paper: hands at its sides, pupils down
  read:       { eye: 1.05, ps: 1.0, px: 0, py: 12, bL: -10, bR: -16, tL: 8, tR: -4, mx: 0.35, my: 0.3, g: 0, aR: -48, aL: 48 },
};
const klotzSvg = `<svg viewBox="0 0 300 330" width="100%" height="100%" overflow="visible">
  <defs>
    <clipPath id="k-clipL"><ellipse cx="108" cy="140" rx="40" ry="46"/></clipPath>
    <clipPath id="k-clipR"><ellipse cx="192" cy="140" rx="40" ry="46"/></clipPath>
  </defs>
  <g id="k-armR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-armL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <ellipse cx="105" cy="304" rx="36" ry="17" fill="#D95F0A" stroke="#7A2E00" stroke-width="6"/>
  <ellipse cx="195" cy="304" rx="36" ry="17" fill="#D95F0A" stroke="#7A2E00" stroke-width="6"/>
  <rect x="40" y="48" width="220" height="250" rx="72" fill="#FF7A1A" stroke="#7A2E00" stroke-width="8"/>
  <path d="M48 220 Q60 290 150 292 Q240 290 252 220 L252 236 Q246 294 150 294 Q54 294 48 236 Z" fill="#E8650C"/>
  <ellipse cx="92" cy="86" rx="38" ry="18" fill="#fff" opacity=".28" transform="rotate(-24 92 86)"/>
  <ellipse id="k-chkL" cx="72" cy="198" rx="20" ry="12" fill="#FF5A6E" opacity=".4"/><ellipse id="k-chkR" cx="228" cy="198" rx="20" ry="12" fill="#FF5A6E" opacity=".4"/>
  <g id="k-eyes">
    <g id="k-eyeL"><ellipse cx="108" cy="140" rx="40" ry="46" fill="#fff" stroke="#3A1400" stroke-width="5"/>
      <g clip-path="url(#k-clipL)"><g id="k-pupL"><circle cx="108" cy="142" r="18" fill="#141414"/><circle cx="114" cy="135" r="6" fill="#fff"/></g>
      <rect id="k-lidL" x="64" y="90" width="88" height="100" fill="#FF7A1A"/></g></g>
    <g id="k-eyeR"><ellipse cx="192" cy="140" rx="40" ry="46" fill="#fff" stroke="#3A1400" stroke-width="5"/>
      <g clip-path="url(#k-clipR)"><g id="k-pupR"><circle cx="192" cy="142" r="18" fill="#141414"/><circle cx="198" cy="135" r="6" fill="#fff"/></g>
      <rect id="k-lidR" x="148" y="90" width="88" height="100" fill="#FF7A1A"/></g></g>
  </g>
  <rect id="k-browL" x="80" y="74" width="58" height="15" rx="7.5" fill="#5A2200"/>
  <rect id="k-browR" x="162" y="74" width="58" height="15" rx="7.5" fill="#5A2200"/>
  <g id="k-mouth"><ellipse cx="150" cy="228" rx="26" ry="28" fill="#3A0A0A" stroke="#2A0505" stroke-width="4"/><ellipse cx="150" cy="244" rx="15" ry="8" fill="#FF5A6E"/></g>
  <g id="k-grin"><path d="M98 212 Q150 278 202 212 Q150 226 98 212 Z" fill="#3A0A0A" stroke="#2A0505" stroke-width="4" stroke-linejoin="round"/><path d="M128 246 Q150 256 172 246 Q150 238 128 246 Z" fill="#FF5A6E"/></g>
  <g id="k-sweat"><path d="M262 92 Q276 112 270 124 Q262 132 254 124 Q248 112 262 92 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/></g>
</svg>`;
// the props: a cardboard sheet with a dashed wing outline, two cardboard wings (corrugation lines, a strip of tape at the root),
// and the newspaper he reads upside down (no text on it: masthead bar and a little top hat picture, both upside down)
const WINGP = "M170 100 C150 40 90 6 22 10 C6 12 2 28 16 32 C4 42 8 58 26 58 C16 70 26 84 44 80 C40 96 56 104 72 98 C96 106 132 110 170 100 Z";
const KWING = (id, flip) => SV(180, 120, `<defs><clipPath id="${id}-c"><path d="${WINGP}"/></clipPath></defs><g${flip ? ` transform="matrix(-1 0 0 1 180 0)"` : ""}>
  <path d="${WINGP}" fill="${CARD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <g clip-path="url(#${id}-c)"><path d="${Array.from({ length: 10 }, (_, i) => `M${-20 + i * 20} 0 L${20 + i * 20} 120`).join(" ")}" stroke="${CARDD}" stroke-width="3" opacity=".5"/></g>
  <path d="M26 36 C60 34 110 52 150 88 M30 58 C70 60 110 76 140 94 M50 80 C80 86 110 94 132 100" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
  <path d="M40 18 C80 18 120 38 150 70" stroke="${CARDL}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>
  <path d="M138 76 L172 70 L176 96 L142 102 Z" fill="#EFE3A8" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`);
const KCARD = SV(100, 90, `<path d="${rr(4, 4, 92, 82, 6)}" fill="${CARD}" stroke="${K}" stroke-width="5"/>
  <path d="M14 20 H86 M14 34 H86 M14 48 H86 M14 62 H86" stroke="${CARDD}" stroke-width="3" opacity=".5"/>
  <path d="M22 74 Q30 30 74 16 Q62 50 78 74 Z" fill="none" stroke="${K}" stroke-width="3.5" stroke-dasharray="7 6"/>`);
// Klotz's newspaper for the end gag (680 x 250, x 310-990 / y 1650-1900 on screen): "THE SUN" (96 px) and "NEW YORK · 1835" (72 px) in the
// plain black serif, the whole page upside down (rotated 180 degrees), so "he reads it upside down" is obvious at once; his two thumbs on its top edge
const KPAPER = SV(680, 250, `<rect id="k-pp-pa" x="5" y="5" width="670" height="240" rx="8" fill="${PAPERL}" stroke="${K}" stroke-width="7"/>
  <g transform="rotate(180 340 125)">
    <text id="k-pp-mt" x="340" y="102" font-family="Zeitung" font-size="96" text-anchor="middle" fill="#15110A" letter-spacing="3.8">THE SUN</text>
    <path d="M34 120 H646" stroke="#15110A" stroke-width="5"/><path d="M34 129 H646" stroke="#15110A" stroke-width="2.5"/>
    <text id="k-pp-sb" x="340" y="200" font-family="Zeitung" font-size="72" text-anchor="middle" fill="#15110A" letter-spacing="2.2">NEW YORK · 1835</text>
    <path d="M34 218 H646" stroke="#15110A" stroke-width="3"/></g>
  <path d="${ell(405, 14, 16, 12)}" fill="#FF7A1A" stroke="#7A2E00" stroke-width="4"/><path d="${ell(660, 14, 16, 12)}" fill="#FF7A1A" stroke="#7A2E00" stroke-width="4"/>`);
let kJs = "";
let prevAR = null;
const setMood = (m, t, dur) => {
  const p = { ...M[m] };
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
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
      tl.set("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g ? 0 : 1} }, ${t});
      tl.set("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g} }, ${t});
      tl.set("#k-armL", { rotation: ${p.aL} }, ${t});
      tl.set("#k-armR", { rotation: ${p.aR} }, ${t});
`;
};

// eyes always open: no mood closes the lids.
const LOOPK = C.c16[0];
const CARD_T = f2(C.c07[0] + 0.08);         // the cardboard appears in his raised hand
const SNIP_T = f2(C.c07[0] + 0.3);          // snip, snip
const WING_T = f2(C.c07[0] + 0.75);         // cardboard gone, wings on his back
const FLAP0 = f2(WING_T + 0.3), FLAP1 = f2(C.c11[0] - 0.05); // he flaps and hops (c07-c10)
const HOP_N = Math.max(1, Math.round((FLAP1 - FLAP0) / 0.72)), HOP_P = f2((FLAP1 - FLAP0) / HOP_N);
const FALL_T = f2(C.c13[0] + 0.55);         // punchline stamp: the wings drop off
const FALL_END = f2(FALL_T + 0.6);
const NEWS_T = f2(C.c15[0] + 0.2);          // he reads the paper - upside down
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "surprised"], [C.c06[0], "lean"], [C.c07[0], "build"],
  [WING_T, "flap"], [C.c11[0], "nervous"], [C.c12[0], "look"], [C.c13[0], "shock"], [f2(FALL_T + 0.15), "down"], [C.c14[0], "nervous"],
  [C.c15[0], "read"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { CARD_T, WING_T, FALL_T, FALL_END, NEWS_T, LOOPK,
  PLATE_TIMES: [f2(CARD_T + 0.3), f2(WING_T + 0.6), f2(FALL_END + 0.3), f2(NEWS_T + 0.6)],
  EXEMPT: { "k-card": [[CARD_T, f2(WING_T + 0.15)]], "k-wingL": [[WING_T, FALL_END]], "k-wingR": [[WING_T, FALL_END]], "k-paper": [[NEWS_T, LOOPK]] } };
const HOPS = Array.from({ length: HOP_N }, (_, i) => f2(FLAP0 + i * HOP_P));

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 }); gsap.set("#k-body", { scale: 1 });
      gsap.set(["#k-card", "#k-wingL", "#k-wingR", "#k-paper"], { opacity: 0 });
      // wings: roots behind his upper body; the right one is drawn smaller and tilted up (seen a little from the side), so its tip stays left of x 1000
      gsap.set("#k-wingL", { transformOrigin: "94.4% 83.3%" }); gsap.set("#k-wingR", { transformOrigin: "5.6% 83.3%", rotation: -30, scale: 0.55 });
      gsap.set("#k-card", { transformOrigin: "100% 60%" }); gsap.set("#k-paper", { transformOrigin: "50% 50%" });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 68)}, ease: "sine.inOut", yoyo: true, repeat: 67 }, 0);
      // hook: shocked jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
prevAR = M.shock.aR;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
  prevAR = M[m].aR;
}
kJs += `      // GAG (${CARD_T}): a cardboard sheet in his raised hand, snip snip, then (${WING_T}) cardboard wings on his back
      tl.fromTo("#k-card", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${CARD_T});
      tl.to("#k-card", { keyframes: { rotation: [0, -8, 4, -8, 0] }, duration: 0.35, ease: "none" }, ${SNIP_T});
      tl.to("#k-card", { scale: 0.2, opacity: 0, duration: 0.12, ease: "power2.in" }, ${f2(WING_T - 0.05)});
      tl.fromTo("#k-wingL", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${WING_T});
      tl.fromTo("#k-wingR", { opacity: 0, scale: 0.12 }, { opacity: 1, scale: 0.55, duration: 0.25, ease: "power3.out", immediateRender: false }, ${WING_T});
      // he flaps (wings fold in, never further out than at rest) and hops: whole periods until ${FLAP1}
      tl.to("#k-wingL", { keyframes: { rotation: [0, 22, 0] }, duration: ${f2(HOP_P / 2)}, ease: "sine.inOut", repeat: ${HOP_N * 2 - 1} }, ${FLAP0});
      tl.to("#k-wingR", { keyframes: { rotation: [-30, -48, -30] }, duration: ${f2(HOP_P / 2)}, ease: "sine.inOut", repeat: ${HOP_N * 2 - 1} }, ${FLAP0});
      tl.to("#k-armL", { keyframes: { rotation: [130, 155, 130] }, duration: ${f2(HOP_P / 2)}, ease: "sine.inOut", repeat: ${HOP_N * 2 - 1} }, ${FLAP0});
      tl.to("#k-armR", { keyframes: { rotation: [-130, -155, -130] }, duration: ${f2(HOP_P / 2)}, ease: "sine.inOut", repeat: ${HOP_N * 2 - 1} }, ${FLAP0});
      tl.to("#k-sq", { keyframes: { y: [0, -26, 0] }, duration: ${HOP_P}, ease: "sine.inOut", repeat: ${HOP_N - 1} }, ${FLAP0});
      // punchline (${FALL_T}): the wings drop off and fall out of the bottom of the picture (gone at FALL_END)
      tl.to("#k-wingL", { keyframes: { x: [0, -50, -110], y: [0, 30, 520], rotation: [0, -30, -120] }, duration: 0.5, ease: "power2.in" }, ${FALL_T});
      tl.to("#k-wingR", { keyframes: { x: [0, -60, -120], y: [0, -20, 520], rotation: [-30, -10, 60] }, duration: 0.55, ease: "power2.in" }, ${FALL_T});
      tl.set(["#k-wingL", "#k-wingR"], { opacity: 0 }, ${FALL_END});
      // the newspaper (${NEWS_T}), upside down
      tl.fromTo("#k-paper", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${NEWS_T});
      tl.to("#k-paper", { keyframes: { rotation: [0, -1.2, 0, 1.2, 0] }, duration: ${f2((LOOPK - NEWS_T - 0.3) / 2)}, ease: "sine.inOut", repeat: 1 }, ${f2(NEWS_T + 0.3)});
      // loop (${LOOPK}): no cardboard, no wings, no paper; frame-0 shock pose - all in this very frame
      tl.set(["#k-card", "#k-wingL", "#k-wingR", "#k-paper"], { opacity: 0 }, ${LOOPK});
      tl.set("#k-wingL", { x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-wingR", { x: 0, y: 0, rotation: -30, scale: 0.55 }, ${LOOPK});
      tl.set("#k-paper", { rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-card", { rotation: 0, scale: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props are inside his squash layer (they move with him):
       cardboard x 600-690 / y 1550-1631, wings behind his back (tips up to y ~1420), paper in his hands x 310-990 / y 1650-1900. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-wingL { left: -100px; top: 6px; width: 170px; height: 113px; }
    #k-wingR { left: 190px; top: 6px; width: 170px; height: 113px; }
    #k-card { left: -100px; top: 70px; width: 90px; height: 81px; }
    #k-paper { left: -390px; top: 170px; width: 680px; height: 250px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-wingL" class="k-prop">${KWING("k-wl", false)}</div>
      <div id="k-wingR" class="k-prop">${KWING("k-wr", true)}</div>
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-card" class="k-prop">${KCARD}</div>
      <div id="k-paper" class="k-prop">${KPAPER}</div>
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
  [0.0, "impact", 0.25], [0.05, "twinkle", 0.2], [0.3, "boing", 0.15], [0.1, "flutter", 0.18], [0.05, "hmm", 0.2],
  [c("c02") - 0.05, "whoosh1", 0.25], [c("c02"), "paper", 0.4], [c("c02") + 0.45, "rustle", 0.25],
  ...[0, 1, 2, 3, 4, 5].map((i) => [c("c03") + 0.12 + i * 0.09, "flick", 0.3]), [c("c03") + 0.2, "pop1", 0.3], [c("c03") + 0.3, "ding", 0.15],
  [c("c04"), "pop2", 0.3], [c("c04") + 0.1, "hop", 0.25], [c("c04") + 0.4, "twinkle", 0.15], [c("c04") + 0.9, "ratchet", 0.3], [c("c04") + 1.1, "ratchet", 0.25],
  [c("c05"), "rise", 0.3], [c("c05") + 0.35, "ratchet", 0.35], [c("c05") + 0.7, "ratchet", 0.35], [c("c05") + 1.0, "tada", 0.25], [c("c05") + 1.0, "thump", 0.3],
  [c("c06"), "pop1", 0.25], [c("c06") + 0.05, "zoom", 0.35], [c("c06") + 1.3, "blip", 0.2], [c("c06") + 1.45, "blip", 0.2], [c("c06") + 1.6, "blip", 0.2],
  [c("c07"), "pop2", 0.3], [c("c07") + 0.05, "flutter", 0.3], [CARD_T, "pop1", 0.25], [SNIP_T, "snip", 0.35], [SNIP_T + 0.17, "snip", 0.35], [WING_T, "sparkle", 0.2],
  ...HOPS.map((t) => [t + 0.05, "flap", 0.22]),
  [c("c08"), "pop1", 0.25], [c("c08") + 0.1, "hop", 0.3], [c("c08") + 0.75, "hop", 0.3], [c("c08") + 0.4, "twinkle", 0.15],
  [c("c09"), "pop2", 0.25], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [c("c09") + 0.1 + i * 0.3, "step", 0.25]),
  [c("c10"), "pop1", 0.25], [c("c10") + 0.25, "paper", 0.3], [c("c10") + 0.95, "paper", 0.3], [c("c10") + 1.25, "paper", 0.25], [c("c10") + 0.5, "cheer", 0.25],
  [c("c10") + 0.5, "pop2", 0.2], [c("c10") + 0.85, "pop2", 0.2], [c("c10") + 1.2, "pop2", 0.2],
  [c("c11"), "pop1", 0.25], [c("c11") + 0.55, "plop", 0.35], [c("c11") + 0.8, "plop", 0.35], [c("c11") + 1.05, "plop", 0.35], [c("c11") + 0.6, "scraps", 0.3],
  [c("c12"), "pop2", 0.25], [c("c12") + 0.1, "hmm", 0.3], [c("c12") + 0.45, "blip", 0.15], [c("c12") + 0.6, "blip", 0.15],
  [PUNCH_T - 0.05, "whoosh1", 0.25], [PUNCH_T + 0.02, "scribble", 0.3], [PUNCH_T + 0.55, "stamp", 0.5], [PUNCH_T + 0.6, "gong", 0.22],
  [FALL_T + 0.05, "fall", 0.25],
  [c("c14"), "paper", 0.35], [c("c14") + 0.2, "fanfare", 0.25], [c("c14") + 0.2, "pop1", 0.25],
  [c("c15"), "pop2", 0.3], [NEWS_T, "rustle", 0.3], [c("c15") + 0.5, "blip", 0.12], [c("c15") + 1.1, "blip", 0.12], [c("c15") + 1.3, "hmm", 0.25],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.2],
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
