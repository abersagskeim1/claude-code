// Generator for Folge 19 "Bir Tawil - das Land, das keiner will" (Staffel 2): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-18 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digits with a 16 px outline, plates for platefit,
// counters/plates appear as a whole, Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop
// (the diadem is gone again), every new scene is visible in its first frame.
// New in Folge 19: desert look (sand ochre, smooth dunes and rocks), a schematic map with a straight line 1899 and a jagged
// line 1902, a big triangle (both want it) and a small field (nobody wants it), two map foils sliding onto each other,
// a road sign BIR TAWIL with a rolling tumbleweed, an area counter "≈ 2.060 km²" over a filling tile grid, a triangle that
// changes colour softly (cross-fade, no flicker), a tug-of-war rope through the triangle, a balance that tips, arrows that
// point away from the field, the father only as a symbol (a hat floating over a backpack) walking over dunes with footprints,
// an OWN fantasy flag (a pink field with a star; not the real flag), a diadem (the daughter only as this symbol: no name,
// no face), a stamp NICHT / ANERKANNT dropping onto a sheet, a comment card. Egypt and Sudan appear only as text labels.
// Klotz gag: he does not want the field either - a little field pops up beside him and he pushes it away with both hands;
// at the end he tries the diadem on. At the loop everything is gone again.
// Scene graphics stay in x 110-970 (Ken Burns 1.03 keeps them inside 80-1000), below the captions, above y 1420
// (Klotz stands at x 700-960, y 1480-1766; his field slides at x 120-656 from y 1640, the diadem sits on his head).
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
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", ORANGE = "#FF7A1A";
const MINT = "#4FE0B0", PINK = "#FF6FB5", LILAC = "#A98BFF", TEAL = "#17A99B", METAL = "#9AA3C0";
const GOLD = "#FFC93C", GOLDD = "#E0A800", BROWN = "#A0622D", LEATHER = "#7A4A2A", PAPER = "#FFF6E3", INK = "#C9CFE6";
const SAND = "#E8B865", SANDD = "#C98F3E", SANDL = "#F6D99C", ROCK = "#9C6B3F", SEA = "#5BB8E8";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.4], ["c02", 2.0], ["c03", 2.4], ["c04", 2.8], ["c05", 2.2], ["c06", 2.8], ["c07", 2.8], ["c08", 2.0], ["c09", 2.8],
  ["c10", 2.2], ["c11", 2.8], ["c12", 2.0], ["c13", 2.6], ["c14", 2.4], ["c15", 3.0], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, schild: C.c02, karte: C.c03, flaeche: C.c04, folien: C.c05, dreieck: C.c06, farbe: C.c07, tau: C.c08, waage: C.c09,
  keiner: C.c10, vater: C.c11, fahne: C.c12, diadem: C.c13, stempel: C.c14, frage: [C.c15[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
const circ = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)} Z`;
const ell = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
// a five-pointed star as one path
const star = (cx, cy, R, r) => "M" + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R; return `${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))}`; }).join(" L") + " Z";
// a fat arrow pointing right (or left)
const ARROW = (col = RED, left = false) => SV(170, 110, `<g${left ? ` transform="translate(170 0) scale(-1 1)"` : ""}><path d="M162 55 L104 6 V32 H10 V78 H104 V104 Z" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M22 44 H96" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/></g>`);
// the small field (Bir Tawil) and the big triangle as stand-alone icons
const FIELDP = "M14 28 L70 8 L118 18 L186 6 L178 62 L192 100 L104 94 L40 104 L8 70 Z";
const FIELD = (w = 200, h = 110) => SV(w, h, `<path d="${FIELDP}" transform="scale(${f2(w / 200)} ${f2(h / 110)})" fill="${SAND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${FIELDP}" transform="translate(${f1(w * 0.07)} ${f1(h * 0.1)}) scale(${f2((w / 200) * 0.86)} ${f2((h / 110) * 0.8)})" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".8"/>
  <path d="${ell(w * 0.32, h * 0.62, w * 0.06, h * 0.07)}" fill="${ROCK}"/><path d="${ell(w * 0.68, h * 0.42, w * 0.05, h * 0.06)}" fill="${ROCK}"/>`);
const TRI = (fill = YEL, w = 200, h = 170, id = "") => SV(w, h, `<path${id ? ` id="${id}"` : ""} d="M${f1(w * 0.06)} ${f1(h * 0.94)} L${f1(w * 0.94)} ${f1(h * 0.94)} L${f1(w * 0.8)} ${f1(h * 0.06)} Z" fill="${fill}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${f1(w * 0.26)} ${f1(h * 0.78)} L${f1(w * 0.7)} ${f1(h * 0.3)}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/>`);
// a diadem (the daughter only as this symbol)
// a flat tiara (curved scallops, one low centre peak; not a five-pointed crown)
const DIADEM = (p) => SV(580, 330, `<path d="M58 258 C96 232 120 214 150 214 C176 214 186 186 212 178 C236 170 256 140 290 96 C324 140 344 170 368 178 C394 186 404 214 430 214 C460 214 484 232 522 258 C400 280 180 280 58 258 Z" fill="${GOLD}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M40 302 C180 332 400 332 540 302 L522 256 C400 278 180 278 58 256 Z" fill="${GOLDD}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>
  <path d="${circ(290, 176, 30)}" fill="none" stroke="${K}" stroke-width="16"/><path d="${circ(290, 176, 30)}" fill="none" stroke="${GOLDD}" stroke-width="7"/>
  <path d="${circ(188, 226, 16)}" fill="none" stroke="${K}" stroke-width="12"/><path d="${circ(392, 226, 16)}" fill="none" stroke="${K}" stroke-width="12"/>
  <path d="${circ(290, 92, 24)}" fill="${PINK}" stroke="${K}" stroke-width="7"/><path d="${circ(150, 206, 15)}" fill="${MINT}" stroke="${K}" stroke-width="6"/><path d="${circ(430, 206, 15)}" fill="${MINT}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(290, 288, 38, 22)}" fill="${LILAC}" stroke="${K}" stroke-width="7"/><path d="${ell(170, 288, 16, 12)}" fill="${PINK}" stroke="${K}" stroke-width="5"/><path d="${ell(410, 288, 16, 12)}" fill="${PINK}" stroke="${K}" stroke-width="5"/>
  <path d="M120 238 C150 226 180 222 200 214" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/><path d="${circ(282, 84, 7)}" fill="#fff" opacity=".7"/>`);
// the OWN fantasy flag: a pink field with a yellow star (not the real flag of anyone)
const FLAGP = "M16 18 C80 2 150 34 228 18 V160 C150 176 80 144 16 160 Z";
const FANTASY = (p) => SV(240, 180, `<defs><clipPath id="${p}-fc"><path d="${FLAGP}"/></clipPath></defs><g clip-path="url(#${p}-fc)"><path d="M0 0 H240 V180 H0 Z" fill="${PINK}"/><path d="${star(122, 88, 52, 22)}" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g><path d="${FLAGP}" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`);

// ---------- the schematic map (viewBox 760 x 520): straight line 1899, jagged line 1902, the field (south) and the triangle (north) ----------
const MAPF = "M150 260 L170 332 L250 352 L332 338 L352 260 Z";
const MAPT = "M450 260 L492 226 L520 234 L556 182 L588 190 L646 112 L646 260 Z";
const L99 = "M24 260 H646";
const L02 = "M24 268 H150 L170 340 L250 360 L332 346 L352 268 H450 L492 234 L520 242 L556 190 L588 198 L646 120";
const MAPSV = (p, o = {}) => SV(760, 520, `<path d="${rr(6, 6, 748, 508, 28)}" fill="${SANDL}" stroke="${K}" stroke-width="8"/>
  <path d="M60 120 C140 96 220 100 300 124 M90 440 C170 416 250 420 330 444 M420 420 C480 404 540 406 590 422" fill="none" stroke="${SANDD}" stroke-width="6" stroke-linecap="round" opacity=".55"/>
  <path d="M646 14 C664 120 636 250 656 380 C664 450 650 500 654 514 H726 C746 514 754 504 754 484 V36 C754 18 744 14 726 14 Z" fill="${SEA}"/>
  <path d="M680 90 C690 84 700 96 710 90 M688 300 C698 294 708 306 718 300 M676 440 C686 434 696 446 706 440" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(6, 6, 748, 508, 28)}" fill="none" stroke="${K}" stroke-width="8"/>
  <path id="${p}-fd" d="${MAPF}" fill="${o.fieldFill || SAND}" stroke="${K}" stroke-width="5" stroke-linejoin="round" opacity="${o.field === false ? 0 : 1}"/>
  ${o.tri === false ? "" : `<path id="${p}-tri" d="${MAPT}" fill="${o.triFill || SAND}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}
  ${o.tri2 ? `<path id="${p}-tri2" d="${MAPT}" fill="${o.tri2}" stroke="${K}" stroke-width="5" stroke-linejoin="round" opacity="0"/>` : ""}
  ${o.l99 === false ? "" : `<path d="${L99}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path id="${p}-l99" d="${L99}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`}
  ${o.l02 === false ? "" : `<path d="${L02}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path id="${p}-l02" d="${L02}" fill="none" stroke="${PINK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`}`);

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
// the dot inside a number is its own element; gap in em (plates 0.08 em, captions tighter: 0.02 em, like on the sign)
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`);
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
const stk = (s, p) => s.replace(/STKC/g, p + "-stk");
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or counter) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };

const EXD = 0.1; // exit: shrink + dim over the last 3 frames, gone exactly at the cut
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
    .pc { position: absolute; }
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
      tl.to("#${id}-out", { keyframes: { opacity: [1, 1, 0.5], scale: [1, 0.95, 0.88] }, duration: ${EXD}, ease: "none" }, ${f2(dur - EXD)});` : ""}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
  fs.writeFileSync(path.join(OUT, "compositions", `${id}.html`), html);
  return { id, title, start, dur };
}
const shake = (sel, at, a = 10, d = 0.4) => `      tl.to("${sel}", { keyframes: { x: [0, ${-a}, ${f2(a * 0.7)}, ${f2(-a * 0.4)}, 0], y: [0, ${f2(a * 0.3)}, ${f2(-a * 0.2)}, 0, 0] }, duration: ${d}, ease: "sine.inOut" }, ${at});`;
const sparkDivs = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");
const PUFF = SV(80, 64, `<path d="M16 48 C2 48 2 28 18 28 C18 10 44 6 50 22 C66 14 78 32 66 44 C66 54 26 56 16 48 Z" fill="${SANDL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
const puffs = (p, pts) => pts.map(([x, y], i) => `      <div id="${p}-d${i}" style="${abs(x - 40, y - 32, 80, 64)}opacity:0;">${PUFF}</div>`).join("\n");
const puffJs = (p, pts, at) => pts.map(([x], i) => `      tl.fromTo("#${p}-d${i}", { opacity: 0, x: 0, y: 0, scale: 0.4 }, { keyframes: { opacity: [0, 1, 1, 0], x: [0, ${x < 540 ? -40 : 40}], y: [0, -40], scale: [0.4, 1.1] }, duration: 0.7, ease: "power1.out", immediateRender: true }, ${f2(at + i * 0.04)});`).join("\n");

// ================= HOOK picture (frame 0 = thumbnail motif): a desert patch with its outline, a big question mark, two arrows pointing away =================
const HOOKSTARS = [[300, 790], [790, 800], [200, 1330], [880, 1330]];
const PATCHP = "M40 120 L180 40 L330 62 L520 30 L498 250 L528 420 L300 398 L120 430 L30 300 Z";
const PATCH = SV(560, 460, `<path d="${PATCHP}" fill="${SAND}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>
  <path d="${PATCHP}" transform="translate(40 34) scale(0.86)" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="18 12" opacity=".85"/>
  <path d="M90 330 C150 300 220 300 280 330 M300 150 C360 124 420 126 470 150" fill="none" stroke="${SANDD}" stroke-width="8" stroke-linecap="round"/>
  <path d="${ell(150, 200, 30, 18)}" fill="${ROCK}" stroke="${K}" stroke-width="5"/><path d="${ell(430, 340, 24, 15)}" fill="${ROCK}" stroke="${K}" stroke-width="5"/>`);
// the question mark stays smaller than the punchline (150 px < PRINZESSIN 156 px)
const BIGQ = SV(220, 300, `<text x="110" y="226" text-anchor="middle" font-family="Lilita One" font-size="150" fill="${YEL}" stroke="${K}" stroke-width="16" paint-order="stroke fill" letter-spacing="4">?</text>`);
const hookCss = (p) => `
   #${p}-pt{${abs(260, 820, 560, 460)}}
   #${p}-q{${abs(430, 880, 220, 300)}transform-origin:50% 100%;}
   #${p}-al{${abs(130, 1000, 140, 92)}}
   #${p}-ar{${abs(810, 1000, 140, 92)}}`;
const hookBody = (p) => `      <div id="${p}-pt" class="${p}-stk">${PATCH}</div>
      <div id="${p}-q">${BIGQ}</div>
      <div id="${p}-al" class="${p}-stk">${ARROW(RED, true)}</div>
      <div id="${p}-ar" class="${p}-stk">${ARROW(RED)}</div>
${sparkDivs(p, HOOKSTARS)}`;
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${loopKF(`#${p}-q`, "{ rotation: [0, -5, 0, 5, 0], y: [0, -10, 0, -10, 0] }", t0, d, 1.6, ex)}
${loopKF(`#${p}-al`, "{ x: [0, -12, 0] }", t0, d, 0.8, ex)}
${loopKF(`#${p}-ar`, "{ x: [0, 12, 0] }", t0, d, 0.8, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Wuestenfeld mit Fragezeichen, Pfeile zeigen weg", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= SCHILD: a yellow place-name sign BIR TAWIL on two posts in the dunes, a tumbleweed rolls by (c02) =================
const DUNE = (w, h) => SV(w, h, `<path d="M4 ${h - 4} V${f1(h * 0.55)} C${f1(w * 0.2)} ${f1(h * 0.1)} ${f1(w * 0.38)} ${f1(h * 0.12)} ${f1(w * 0.55)} ${f1(h * 0.45)} C${f1(w * 0.7)} ${f1(h * 0.2)} ${f1(w * 0.86)} ${f1(h * 0.22)} ${w - 4} ${f1(h * 0.5)} V${h - 4} Z" fill="${SAND}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${f1(w * 0.12)} ${f1(h * 0.5)} C${f1(w * 0.22)} ${f1(h * 0.3)} ${f1(w * 0.32)} ${f1(h * 0.3)} ${f1(w * 0.42)} ${f1(h * 0.4)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
  <path d="M${f1(w * 0.6)} ${f1(h * 0.75)} C${f1(w * 0.7)} ${f1(h * 0.62)} ${f1(w * 0.8)} ${f1(h * 0.62)} ${f1(w * 0.9)} ${f1(h * 0.72)}" fill="none" stroke="${SANDD}" stroke-width="7" stroke-linecap="round"/>`);
const WEED = SV(110, 110, `<path d="${circ(55, 55, 48)}" fill="none" stroke="${K}" stroke-width="12"/><path d="${circ(55, 55, 48)}" fill="none" stroke="${BROWN}" stroke-width="6"/>
  <path d="M18 40 C40 70 70 30 92 60 M30 86 C50 50 70 90 88 30 M20 64 C50 20 80 84 96 48 M40 14 C60 50 40 70 60 100" fill="none" stroke="${BROWN}" stroke-width="6" stroke-linecap="round"/>`);
{
  const p = "schild";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ortsschild BIR TAWIL in den Duenen, Steppenlaeufer", s, d,
    `#schild-du{${abs(130, 1240, 820, 180)}}
     #schild-p0{${abs(370, 1040, 34, 260)}border:7px solid ${K};border-radius:10px;background:${METAL};}
     #schild-p1{${abs(676, 1040, 34, 260)}border:7px solid ${K};border-radius:10px;background:${METAL};}
     #schild-sg{transform-origin:50% 100%;}
     #schild-wd{${abs(140, 1210, 110, 110)}transform-origin:50% 50%;}`,
    stk(`      <div id="schild-p0" class="STKC"></div><div id="schild-p1" class="STKC"></div>
${plate("schild-sg", 210, 830, 660, 230, "BIR TAWIL", 118, `background:${YEL};`, K, `<div id="schild-in" style="position:absolute;left:10px;top:10px;right:10px;bottom:10px;border:6px solid ${K};border-radius:10px;"></div>`)}
      <div id="schild-du" class="STKC">${DUNE(820, 180)}</div>
      <div id="schild-wd">${WEED}</div>
${sparkDivs(p, [[160, 860], [920, 880]], 56)}`, p),
    `${pop("#schild-du", 0, 0.92, 0.25)}
${pop("#schild-p0", 0, 0.9, 0.2)}
${pop("#schild-p1", 0, 0.9, 0.2)}
      // the sign appears as a whole (visible from the cut frame), then sways
${pop("#schild-sg", 0, 0.8, 0.3, -5)}
      tl.to("#schild-sg", { keyframes: { rotation: [0, 2, -1.5, 0] }, duration: 0.8, ease: "sine.inOut" }, 0.35);
      // a tumbleweed rolls along the dune from left to right
      tl.fromTo("#schild-wd", { x: 0, y: 0, rotation: 0 }, { keyframes: { x: [0, 180, 360, 540, 700], y: [0, -40, 0, -30, 0], rotation: [0, 360] }, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0);
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= KARTE: the map with two text labels (no flags), the field in the middle is marked with a pin (c03) =================
const PIN = SV(80, 110, `<path d="M40 104 C30 80 6 62 6 38 A34 34 0 0 1 74 38 C74 62 50 80 40 104 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(40, 38, 13)}" fill="#fff" stroke="${K}" stroke-width="5"/>`);
{
  const p = "karte";
  const [s, d] = S(p);
  scenes.push(scene(p, "Karte mit zwei Laender-Labels, Feld mit Pin", s, d,
    `#karte-mp{${abs(160, 800, 760, 520)}}
     #karte-pn{${abs(370, 1000, 80, 110)}transform-origin:50% 100%;}`,
    `      <div id="karte-mp" class="karte-stk">${MAPSV(p, { l02: false, tri: false })}
${plate("karte-eg", 70, 44, 380, 132, "ÄGYPTEN", 76, `background:${CREAM};`)}
${plate("karte-sd", 410, 370, 300, 112, "SUDAN", 76, `background:${CREAM};`)}
      </div>
      <div id="karte-pn">${PIN}</div>`,
    `${pop("#karte-mp", 0, 0.9, 0.25)}
      // both labels appear as a whole, at the same time (neutral)
${popWhole("#karte-eg", 0.15)}
${popWhole("#karte-sd", 0.15)}
      // the field between them glows, the pin drops onto it
      tl.to("#karte-fd", { keyframes: { fill: ["${SAND}", "${YEL}", "${SAND}", "${YEL}"] }, duration: 1.4, ease: "sine.inOut" }, 0.4);
      tl.fromTo("#karte-pn", { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.in", immediateRender: true }, 0.35);
      tl.to("#karte-pn", { keyframes: { scaleY: [1, 0.85, 1.04, 1] }, duration: 0.25, ease: "none" }, 0.65);
${loopKF("#karte-pn", "{ y: [0, -10, 0] }", 0.95, f2(d - 1.05), 0.7)}`));
}

// ================= FLAECHE: a big field fills with sand tiles, the counter "≈ 2.060 km²" appears as a whole (c04) =================
const AP = `<span class="ap" style="font-family:'Inter',sans-serif;font-weight:900;">≈</span>`;
{
  const p = "flaeche";
  const [s, d] = S(p);
  const GX = 6, GY = 4, TW = 110, TH = 92;
  const tiles = [];
  for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) tiles.push([x, y]);
  const order = tiles.map((q, i) => ({ q, k: q[0] + q[1] * 0.7 })).sort((a, b) => a.k - b.k).map((o) => o.q);
  const BIG = SV(740, 440, `<defs><clipPath id="flaeche-cp"><path d="${FIELDP}" transform="scale(3.7 4)"/></clipPath></defs>
    <path d="${FIELDP}" transform="scale(3.7 4)" fill="${SANDL}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>
    <g clip-path="url(#flaeche-cp)">${order.map(([x, y], i) => `<path id="flaeche-t${i}" d="${rr(10 + x * (TW + 10), 10 + y * (TH + 10), TW, TH, 14)}" fill="${(x + y) % 2 ? SAND : "#EFC77A"}" opacity="0"/>`).join("")}</g>
    <path d="${FIELDP}" transform="scale(3.7 4)" fill="none" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>`);
  const ORDER_IDX = order.map((_, i) => i);
  scenes.push(scene(p, "Flaeche fuellt sich, Zaehler 2.060 km2", s, d,
    `#flaeche-fd{${abs(170, 800, 740, 440)}}
     #flaeche-pl{transform-origin:50% 50%;}`,
    `      <div id="flaeche-fd" class="flaeche-stk">${BIG}</div>
${plate("flaeche-pl", 230, 945, 620, 150, `${AP} 2.060&nbsp;km²`, 96, `background:${RED};`, "#fff")}
${sparkDivs(p, [[200, 1300], [890, 1290]], 54)}`,
    `${pop("#flaeche-fd", 0, 0.9, 0.25)}
      // the tiles fill the field from the left (the area grows), all done after 1 s
${ORDER_IDX.map((i) => `      tl.fromTo("#flaeche-t${i}", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: true }, ${f2(0.1 + i * 0.035)});`).join("\n")}
      // the counter appears as a whole (no counting through other numbers)
${popWhole("#flaeche-pl", 0.3, -4, 0)}
${loopKF("#flaeche-pl", "{ scale: [1, 1.04, 1] }", 0.7, f2(d - 0.8), 0.8)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= FOLIEN: two transparent map foils slide onto each other - straight line 1899, jagged line 1902 (c05) =================
{
  const p = "folien";
  const [s, d] = S(p);
  const FOIL = (inner) => SV(760, 440, `<path d="${rr(6, 6, 748, 428, 26)}" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="6" stroke-dasharray="20 12"/>${inner}`);
  const A = FOIL(`<path d="M30 230 H730" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path id="folien-la" d="M30 230 H730" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"/>`);
  const JAG = "M30 238 H170 L194 318 L290 340 L384 324 L406 238 H520 L560 200 L590 210 L630 150 L664 160 L730 80";
  const B = FOIL(`<path d="${JAG}" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path id="folien-lb" d="${JAG}" fill="none" stroke="${PINK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"/>`);
  scenes.push(scene(p, "Zwei Kartenfolien: Linie 1899 gerade, Linie 1902 gezackt", s, d,
    `#folien-bg{${abs(160, 840, 760, 440)}border-radius:26px;background:${SANDL};border:8px solid ${K};}
     #folien-a{${abs(160, 840, 760, 440)}transform-origin:50% 50%;}
     #folien-b{${abs(160, 840, 760, 440)}transform-origin:50% 50%;}`,
    `      <div id="folien-bg" class="folien-stk"></div>
      <div id="folien-a"><div id="folien-ai" style="position:absolute;inset:0;">${A}</div>
${plate("folien-ya", 40, 34, 270, 130, "1899", 96, `background:#fff;`)}
      </div>
      <div id="folien-b"><div id="folien-bi" style="position:absolute;inset:0;">${B}</div>
${plate("folien-yb", 450, 276, 270, 130, "1902", 96, `background:${PINK};`, "#fff")}
      </div>`,
    `${pop("#folien-bg", 0, 0.92, 0.25)}
      // foil A (1899) is there from the cut, tilted; it settles while its straight line draws
      tl.fromTo("#folien-a", { x: -40, y: -50, rotation: -5 }, { x: 0, y: 0, rotation: 0, duration: 0.45, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#folien-la", { attr: { "stroke-dashoffset": 0 }, duration: 0.45, ease: "power2.out" }, 0.15);
      // foil B (1902) slides in from the other side onto foil A, its jagged line draws
      tl.fromTo("#folien-b", { x: 40, y: 50, rotation: 5, opacity: 0.0 }, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.45, ease: "power3.out", immediateRender: true }, 0.55);
      tl.to("#folien-lb", { attr: { "stroke-dashoffset": 0 }, duration: 0.55, ease: "power2.out" }, 0.7);
${loopKF("#folien-ya", "{ rotation: [0, -3, 0] }", 0.6, f2(d - 0.7), 0.8)}
${loopKF("#folien-yb", "{ rotation: [0, 3, 0] }", 1.2, f2(d - 1.3), 0.8)}`));
}

// ================= DREIECK: the map with both lines, the triangle glows, two arrows point at it (c06) =================
{
  const p = "dreieck";
  const [s, d] = S(p);
  scenes.push(scene(p, "Dreieck leuchtet, beide Pfeile zeigen hin", s, d,
    `#dreieck-mp{${abs(160, 800, 760, 520)}}
     #dreieck-a0{${abs(330, 840, 140, 92)}transform-origin:50% 50%;}
     #dreieck-a1{${abs(470, 1200, 140, 92)}transform-origin:50% 50%;}
     #dreieck-sp{${abs(740, 940, 70, 70)}}`,
    `      <div id="dreieck-mp" class="dreieck-stk">${MAPSV(p, {})}</div>
      <div id="dreieck-a0" class="dreieck-stk">${ARROW(YEL)}</div>
      <div id="dreieck-a1" class="dreieck-stk">${ARROW(YEL)}</div>
      <div id="dreieck-sp" class="spk">${SPARK("#fff")}</div>`,
    `${pop("#dreieck-mp", 0, 0.9, 0.25)}
      // the triangle lights up and keeps glowing softly
      tl.to("#dreieck-tri", { keyframes: { fill: ["${SAND}", "${YEL}"] }, duration: 0.3, ease: "power2.out" }, 0.25);
      tl.to("#dreieck-tri", { keyframes: { opacity: [1, 0.75, 1] }, duration: 0.8, ease: "sine.inOut", repeat: ${Math.max(0, Math.round((d - 0.7) / 0.8) - 1)} }, 0.55);
      // both arrows point at the triangle (rotated towards it) and nudge forward
      gsap.set("#dreieck-a0", { rotation: 18 }); gsap.set("#dreieck-a1", { rotation: -40 });
${popWhole("#dreieck-a0", 0.3, 18, 18)}
${popWhole("#dreieck-a1", 0.3, -40, -40)}
${loopKF("#dreieck-a0", "{ x: [0, 14, 0], y: [0, 5, 0] }", 0.6, f2(d - 0.7), 0.6)}
${loopKF("#dreieck-a1", "{ x: [0, 11, 0], y: [0, -9, 0] }", 0.6, f2(d - 0.7), 0.6)}
      tl.fromTo("#dreieck-sp", { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1, 0.6, 1, 0.7], rotation: [0, 90] }, duration: 0.8, ease: "sine.inOut", immediateRender: true }, 0.4);`));
}

// ================= FARBE: the triangle changes its colour softly between the two label colours (a slow cross-fade, no flicker) (c07) =================
{
  const p = "farbe";
  const [s, d] = S(p);
  const PER = 1.2; // one full colour swing: 0.6 s there, 0.6 s back
  const n = Math.max(1, Math.floor((d - 0.5) / PER));
  scenes.push(scene(p, "Dreieck wechselt weich die Farbe, zwei Text-Labels", s, d,
    `#farbe-mp{${abs(160, 800, 760, 520)}}`,
    `      <div id="farbe-mp" class="farbe-stk">${MAPSV(p, { triFill: LILAC, tri2: TEAL })}
${plate("farbe-eg", 70, 44, 380, 132, "ÄGYPTEN", 76, `background:${LILAC};`, "#fff")}
${plate("farbe-sd", 410, 370, 300, 112, "SUDAN", 76, `background:${TEAL};`, "#fff")}
      </div>`,
    `${pop("#farbe-mp", 0, 0.9, 0.25)}
${popWhole("#farbe-eg", 0.1)}
${popWhole("#farbe-sd", 0.1)}
      // soft cross-fade of the second colour over the first: sine ease, ${PER} s per swing, never a hard switch
      tl.fromTo("#farbe-tri2", { opacity: 0 }, { opacity: 1, duration: ${PER / 2}, ease: "sine.inOut", yoyo: true, repeat: ${2 * n - 1}, immediateRender: true }, 0.35);
      tl.to("#farbe-eg", { keyframes: { scale: [1, 1.05, 1] }, duration: ${PER}, ease: "sine.inOut", repeat: ${n - 1} }, 0.35);
      tl.to("#farbe-sd", { keyframes: { scale: [1, 1.05, 1] }, duration: ${PER}, ease: "sine.inOut", repeat: ${n - 1} }, ${f2(0.35 + PER / 2)});`));
}

// ================= TAU: a tug-of-war rope through the triangle, both ends pull (c08) =================
{
  const p = "tau";
  const [s, d] = S(p);
  const ROPE = SV(820, 60, `<path d="M10 30 C120 22 230 38 410 30 C590 22 700 38 810 30" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M10 30 C120 22 230 38 410 30 C590 22 700 38 810 30" fill="none" stroke="#D9A066" stroke-width="13" stroke-linecap="round"/>
    <path d="M60 24 L74 36 M110 24 L124 36 M160 25 L174 37 M210 26 L224 38 M590 24 L604 36 M640 25 L654 37 M690 26 L704 38 M740 26 L754 38" stroke="${LEATHER}" stroke-width="4" stroke-linecap="round"/>
    <path d="${ell(410, 30, 26, 22)}" fill="#D9A066" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Tauziehen am Dreieck", s, d,
    `#tau-tr{${abs(380, 820, 320, 272)}transform-origin:50% 100%;}
     #tau-gl{${abs(130, 1050, 820, 140)}}
     #tau-al{${abs(130, 1180, 170, 110)}}
     #tau-ar{${abs(780, 1180, 170, 110)}}
     #tau-du{${abs(160, 1290, 760, 120)}}`,
    stk(`      <div id="tau-du" class="STKC">${DUNE(760, 120)}</div>
      <div id="tau-tr" class="STKC">${TRI(YEL, 320, 272)}</div>
      <div id="tau-gl">
      <div id="tau-rp" style="position:absolute;left:0;top:40px;width:820px;height:60px;" class="STKC">${ROPE}</div>
      </div>
      <div id="tau-al" class="STKC">${ARROW(LILAC, true)}</div>
      <div id="tau-ar" class="STKC">${ARROW(TEAL)}</div>`, p),
    `${pop("#tau-tr", 0, 0.85, 0.3, 0, 20)}
${pop("#tau-gl", 0, 0.9, 0.25)}
${pop("#tau-al", 0.05, 0.8, 0.25)}
${pop("#tau-ar", 0.05, 0.8, 0.25)}
      // tug of war: rope and triangle swing left and right, the arrows pull in turn
${loopKF("#tau-gl", "{ x: [0, -26, 0, 26, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#tau-tr", "{ x: [0, -18, 0, 18, 0], rotation: [0, -4, 0, 4, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#tau-al", "{ x: [0, -14, 0, 0, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#tau-ar", "{ x: [0, 0, 0, 14, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= WAAGE: a balance - the field on one pan, the triangle on the other; it tips (c09) =================
{
  const p = "waage";
  const [s, d] = S(p);
  const BEAM = SV(680, 40, `<path d="${rr(6, 8, 668, 24, 12)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/><path d="${circ(340, 20, 16)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(30, 20, 9)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/><path d="${circ(650, 20, 9)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`);
  const PAN = SV(220, 210, `<path d="M110 6 L18 172 M110 6 L202 172" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M10 170 C40 208 180 208 210 170 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  const GHOST = SV(128, 106, `<path d="M8 100 L120 100 L102 6 Z" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8" stroke-linejoin="round" opacity=".85"/>`);
  const LAND = 0.55, SLIP = 0.75;
  scenes.push(scene(p, "Waage: Bir Tawil kommt drauf, das Dreieck rutscht weg", s, d,
    `#waage-ps{${abs(522, 1000, 36, 320)}border:7px solid ${K};border-radius:10px;background:${BROWN};}
     #waage-bs{${abs(400, 1310, 280, 54)}border:7px solid ${K};border-radius:18px;background:${LEATHER};}
     #waage-bm{${abs(200, 970, 680, 40)}transform-origin:50% 50%;}
     #waage-pl{${abs(120, 990, 220, 210)}}
     #waage-pr{${abs(740, 990, 220, 210)}}
     #waage-fd{${abs(40, 102, 140, 78)}}
     #waage-tr{${abs(46, 74, 128, 106)}transform-origin:50% 100%;}
     #waage-gh{${abs(46, 74, 128, 106)}opacity:0;}`,
    stk(`      <div id="waage-ps" class="STKC"></div><div id="waage-bs" class="STKC"></div>
      <div id="waage-pl"><div id="waage-pli" style="position:absolute;inset:0;" class="STKC">${PAN}</div><div id="waage-fd">${FIELD(140, 78)}</div></div>
      <div id="waage-pr"><div id="waage-pri" style="position:absolute;inset:0;" class="STKC">${PAN}</div><div id="waage-gh">${GHOST}</div><div id="waage-tr">${TRI(YEL, 128, 106)}</div></div>
      <div id="waage-bm" class="STKC">${BEAM}</div>`, p),
    `${pop("#waage-ps", 0, 0.9, 0.2)}
${pop("#waage-bs", 0, 0.9, 0.2)}
${pop("#waage-bm", 0, 0.9, 0.25)}
${pop("#waage-pl", 0, 0.9, 0.25)}
${pop("#waage-pr", 0, 0.9, 0.25)}
      // Bir Tawil is loaded onto the left pan (it drops in from above); the beam stays level - it is not heavier
      gsap.set("#waage-fd", { opacity: 0 });
      tl.set("#waage-fd", { opacity: 1 }, 0.3);
      tl.fromTo("#waage-fd", { y: -130 }, { y: 0, duration: ${f2(LAND - 0.3)}, ease: "power2.in", immediateRender: false }, 0.3);
      tl.to("#waage-pl", { keyframes: { y: [0, 8, -3, 0] }, duration: 0.3, ease: "none" }, ${LAND});
      tl.to("#waage-pr", { keyframes: { y: [0, 8, -3, 0] }, duration: 0.3, ease: "none" }, ${LAND});
      // the very moment it lands, the triangle on the other pan tips and slides off; only a dashed outline stays
      tl.to("#waage-tr", { keyframes: { rotation: [0, 14, 24], x: [0, 16, 30], y: [0, 14, 130], opacity: [1, 1, 0] }, duration: 0.6, ease: "power2.in" }, ${SLIP});
      tl.to("#waage-gh", { opacity: 1, duration: 0.2, ease: "none" }, ${f2(SLIP + 0.2)});
${loopKF("#waage-gh", "{ opacity: [1, 0.45, 1] }", f2(SLIP + 0.45), f2(d - SLIP - 0.55), 0.7)}
${loopKF("#waage-fd", "{ rotation: [0, -2, 0, 2, 0] }", f2(LAND + 0.35), f2(d - LAND - 0.45), 1.0)}`));
}

// ================= KEINER: the field alone, two red arrows point away from it, a dust devil passes (c10; Klotz pushes his own field away) =================
{
  const p = "keiner";
  const [s, d] = S(p);
  const SWIRL = SV(90, 150, `<path d="M10 20 C40 4 70 8 82 22 C60 30 30 30 14 44 C34 54 62 52 72 64 C52 72 30 72 22 84 C36 94 54 92 60 104 C46 112 36 116 40 140" fill="none" stroke="${SANDL}" stroke-width="10" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Feld allein, Pfeile zeigen weg", s, d,
    `#keiner-fd{${abs(330, 910, 420, 250)}transform-origin:50% 100%;}
     #keiner-al{${abs(130, 990, 170, 110)}}
     #keiner-ar{${abs(780, 990, 170, 110)}}
     #keiner-sw{${abs(170, 1220, 90, 150)}transform-origin:50% 100%;}`,
    stk(`      <div id="keiner-fd" class="STKC">${FIELD(420, 250)}</div>
      <div id="keiner-al" class="STKC">${ARROW(RED, true)}</div>
      <div id="keiner-ar" class="STKC">${ARROW(RED)}</div>
      <div id="keiner-sw">${SWIRL}</div>`, p),
    `${pop("#keiner-fd", 0, 0.85, 0.3, 0, 16)}
${pop("#keiner-al", 0.05, 0.8, 0.25)}
${pop("#keiner-ar", 0.05, 0.8, 0.25)}
${loopKF("#keiner-al", "{ x: [0, -14, 0] }", 0.3, f2(d - 0.4), 0.6)}
${loopKF("#keiner-ar", "{ x: [0, 14, 0] }", 0.3, f2(d - 0.4), 0.6)}
      // a lonely dust devil drifts across under the field
      tl.fromTo("#keiner-sw", { x: 0, scaleX: 1 }, { keyframes: { x: [0, 160, 320, 440], scaleX: [1, -1, 1, -1] }, duration: ${f2(d - 0.3)}, ease: "none", immediateRender: true }, 0.1);
${loopKF("#keiner-fd", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.4, f2(d - 0.5), 1.6)}`));
}

// ================= VATER: the father only as a symbol - a hat floating over a backpack - walks over the dunes, footprints (c11) =================
const HAT = SV(200, 100, `<path d="M58 74 C52 40 62 12 82 12 C92 12 96 24 100 24 C104 24 108 12 118 12 C138 12 148 40 142 74 Z" fill="${BROWN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M58 62 C86 68 114 68 142 62 L144 74 C114 80 86 80 56 74 Z" fill="${K}" opacity=".8"/>
  <path d="M8 74 C30 60 62 70 100 70 C138 70 170 60 192 74 C180 92 140 96 100 96 C60 96 20 92 8 74 Z" fill="${BROWN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
const PACK = SV(160, 180, `<path d="M54 30 C54 10 106 10 106 30" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M54 30 C54 10 106 10 106 30" fill="none" stroke="${TEAL}" stroke-width="7" stroke-linecap="round"/>
  <path d="${rr(14, 26, 132, 148, 34)}" fill="${TEAL}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(34, 96, 92, 62, 16)}" fill="#128A7E" stroke="${K}" stroke-width="6"/><path d="M34 118 H126" stroke="${K}" stroke-width="5"/>
  <path d="M40 46 C40 40 50 38 60 40" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/>`);
{
  const p = "vater";
  const [s, d] = S(p);
  const STEPS = [0, 1, 2, 3, 4, 5].map((i) => [190 + i * 76, 1330 + (i % 2) * 18]);
  const SUN = SV(150, 150, `${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${f1(75 + 52 * Math.cos(a))} ${f1(75 + 52 * Math.sin(a))} L${f1(75 + 70 * Math.cos(a))} ${f1(75 + 70 * Math.sin(a))}" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/>`; }).join("")}<path d="${circ(75, 75, 42)}" fill="${YEL}" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Symbol-Figur: Hut ueber Rucksack laeuft durch die Wueste", s, d,
    `#vater-du{${abs(120, 1230, 840, 180)}}
     #vater-sn{${abs(780, 790, 150, 150)}transform-origin:50% 50%;}
     #vater-wk{${abs(150, 960, 170, 300)}}
     #vater-ht{${abs(-15, 0, 200, 100)}transform-origin:50% 100%;}
     #vater-pk{${abs(5, 116, 160, 180)}transform-origin:50% 100%;}
     ${STEPS.map(([x, y], i) => `#vater-f${i}{${abs(x, y, 40, 22)}border-radius:50%;background:${SANDD};opacity:0;}`).join("\n     ")}`,
    stk(`      <div id="vater-sn">${SUN}</div>
      <div id="vater-du" class="STKC">${DUNE(840, 180)}</div>
${STEPS.map((_, i) => `      <div id="vater-f${i}"></div>`).join("\n")}
      <div id="vater-wk">
        <div id="vater-pk" class="STKC">${PACK}</div>
        <div id="vater-ht" class="STKC">${HAT}</div>
      </div>`, p),
    `${pop("#vater-du", 0, 0.92, 0.25)}
${pop("#vater-wk", 0, 0.85, 0.25)}
${pop("#vater-sn", 0, 0.8, 0.25)}
      tl.to("#vater-sn", { rotation: 36, duration: ${f2(d - 0.35)}, ease: "none" }, 0.25);
      // the symbol walks to the right in little hops, the hat floats above the backpack
      tl.fromTo("#vater-wk", { x: 0 }, { x: 420, duration: ${f2(d - 0.4)}, ease: "none", immediateRender: true }, 0.2);
${loopKF("#vater-pk", "{ y: [0, -14, 0], rotation: [0, 4, 0] }", 0.2, f2(d - 0.4), 0.38)}
${loopKF("#vater-ht", "{ y: [0, -20, 0], rotation: [0, -5, 0] }", 0.2, f2(d - 0.4), 0.38)}
      // footprints appear behind him
${STEPS.map((_, i) => `      tl.fromTo("#vater-f${i}", { opacity: 0, scale: 0.5 }, { opacity: 0.85, scale: 1, duration: 0.15, ease: "power2.out", immediateRender: true }, ${f2(0.45 + i * 0.33)});`).join("\n")}`));
}

// ================= FAHNE: an own fantasy flag (pink field, a star) is planted into a sand hill, sand puffs, it waves (c12) =================
{
  const p = "fahne";
  const [s, d] = S(p);
  const HILL = SV(600, 190, `<path d="M6 186 C40 80 180 22 300 22 C420 22 560 80 594 186 Z" fill="${SAND}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M110 90 C170 56 240 44 300 44" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/><path d="${ell(420, 120, 30, 14)}" fill="${ROCK}"/>`);
  const PUFFS = [[400, 1225], [520, 1210], [640, 1225]];
  scenes.push(scene(p, "Eigene Fantasie-Fahne wird gesteckt", s, d,
    `#fahne-hl{${abs(240, 1200, 600, 190)}}
     #fahne-fg{${abs(500, 800, 270, 440)}transform-origin:20px 440px;}
     #fahne-po{${abs(10, 0, 22, 440)}border:6px solid ${K};border-radius:11px;background:${METAL};}
     #fahne-kn{${abs(4, -16, 34, 34)}border:6px solid ${K};border-radius:50%;background:${YEL};}
     #fahne-cl{${abs(26, 14, 240, 180)}transform-origin:0% 50%;}`,
    stk(`      <div id="fahne-fg" class="STKC"><div id="fahne-po"></div><div id="fahne-kn"></div><div id="fahne-cl">${FANTASY(p)}</div></div>
      <div id="fahne-hl" class="STKC">${HILL}</div>
${puffs(p, PUFFS)}`, p),
    `${pop("#fahne-hl", 0, 0.92, 0.25)}
      // the flag is visible from the cut frame, high up; it rams into the hill
      tl.fromTo("#fahne-fg", { y: -60, rotation: -8 }, { y: 0, rotation: 0, duration: 0.35, ease: "power2.in", immediateRender: true }, 0);
      tl.to("#fahne-hl", { keyframes: { scaleY: [1, 0.92, 1.03, 1] }, duration: 0.25, ease: "none" }, 0.35);
${puffJs(p, PUFFS, 0.35)}
      tl.to("#fahne-fg", { keyframes: { rotation: [0, 4, -3, 1.5, 0] }, duration: 0.6, ease: "sine.inOut" }, 0.4);
      // the cloth waves (skew + a slight squash, whole periods)
${loopKF("#fahne-cl", "{ skewY: [0, 4, 0, -4, 0], scaleX: [1, 0.96, 1, 0.96, 1] }", 0.4, f2(d - 0.5), 0.9)}`));
}

// ================= DIADEM: the diadem sparkles (the daughter only as this symbol), rays turn behind it (c13, the punchline) =================
{
  const p = "diadem";
  const [s, d] = S(p);
  // the rays turn inside their own fixed svg box (a <g> rotates, the box does not grow)
  const RAYS = SV(420, 420, `<g id="diadem-rg">` + Array.from({ length: 12 }, (_, i) => { const a0 = (i / 12) * Math.PI * 2, a1 = a0 + Math.PI / 24; return `<path d="M210 210 L${f1(210 + 210 * Math.cos(a0))} ${f1(210 + 210 * Math.sin(a0))} L${f1(210 + 210 * Math.cos(a1))} ${f1(210 + 210 * Math.sin(a1))} Z" fill="${YEL}" opacity=".22"/>`; }).join("") + `</g>`);
  const SP = [[230, 1000], [860, 1010], [210, 1290], [880, 1300], [540, 990]];
  scenes.push(scene(p, "Diadem funkelt", s, d,
    `#diadem-ry{${abs(330, 945, 420, 420)}transform-origin:50% 50%;}
     #diadem-dm{${abs(275, 1000, 530, 302)}transform-origin:50% 100%;}`,
    `      <div id="diadem-ry">${RAYS}</div>
      <div id="diadem-dm" class="diadem-stk">${DIADEM(p)}</div>
${sparkDivs(p, SP, 60)}`,
    `${pop("#diadem-dm", 0, 0.75, 0.3, 0, 26)}
${pop("#diadem-ry", 0, 0.6, 0.35)}
      gsap.set("#diadem-rg", { svgOrigin: "210 210" });
      tl.fromTo("#diadem-rg", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);
${loopKF("#diadem-dm", "{ y: [0, -10, 0] }", 0.4, f2(d - 0.5), 1.0)}
${twinkle(p, SP.length, 0.1, f2(d - 0.2))}`));
}

// ================= STEMPEL: a sheet with the fantasy flag and the diadem; a big round stamp drops from above: NICHT / ANERKANNT (c14) =================
{
  const p = "stempel";
  const [s, d] = S(p);
  const STAMP = SV(240, 230, `<path d="${ell(120, 52, 54, 44)}" fill="${BROWN}" stroke="${K}" stroke-width="8"/><path d="${rr(100, 88, 40, 60, 10)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(16, 142, 208, 82, 30)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="M96 32 A30 26 0 0 1 128 18" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/><path d="M40 170 H130" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>`);
  const HIT = 0.5;
  scenes.push(scene(p, "Stempel NICHT ANERKANNT faellt auf ein Blatt", s, d,
    `#stempel-sh{position:absolute;inset:0;}
     #stempel-pp{${abs(200, 820, 640, 520)}background:${PAPER};border:8px solid ${K};border-radius:16px;}
     #stempel-fl{${abs(40, 30, 160, 120)}}
     #stempel-dm{${abs(440, 40, 150, 86)}}
     ${[[40, 180, 330], [40, 226, 250]].map(([x, y, w], i) => `#stempel-l${i}{${abs(x, y, w, 24)}border-radius:12px;background:${INK};}`).join("\n     ")}
     #stempel-st{${abs(420, 720, 240, 230)}transform-origin:50% 100%;}
     #stempel-ow{${abs(480, 1310, 120, 26)}border-radius:50%;background:rgba(0,0,0,.25);transform-origin:50% 50%;}`,
    `      <div id="stempel-sh">
      <div id="stempel-pp" class="stempel-stk">
        <div id="stempel-fl">${FANTASY(p)}</div>
        <div id="stempel-dm">${DIADEM(p + "-m")}</div>
        <div id="stempel-l0"></div><div id="stempel-l1"></div>
${plate("stempel-im", 30, 262, 570, 220, "NICHT|ANERKANNT", 84, `background:rgba(255,59,59,.08);border-color:${RED};`, RED)}
      </div>
      </div>
      <div id="stempel-st" class="stempel-stk">${STAMP}</div>`,
    `${pop("#stempel-pp", 0, 0.9, 0.25)}
${pop("#stempel-st", 0, 0.85, 0.2)}
      // the stamp hovers, then drops straight down onto the sheet
      tl.to("#stempel-st", { keyframes: { y: [0, -16, 0] }, duration: 0.25, ease: "sine.inOut" }, 0.05);
      tl.to("#stempel-st", { y: 250, duration: 0.2, ease: "power2.in" }, ${f2(HIT - 0.2)});
      tl.to("#stempel-st", { keyframes: { scaleY: [1, 0.86, 1.02, 1], scaleX: [1, 1.06, 0.99, 1] }, duration: 0.22, ease: "none" }, ${HIT});
      // the imprint is there as a whole the moment the stamp lifts off it
      gsap.set("#stempel-im", { rotation: -6, opacity: 0 });
      tl.to("#stempel-st", { y: -10, x: 230, rotation: 14, duration: 0.35, ease: "power2.out" }, ${f2(HIT + 0.22)});
      tl.set("#stempel-im", { opacity: 1 }, ${f2(HIT + 0.22)});
      tl.fromTo("#stempel-im", { scale: 1.12 }, { scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, ${f2(HIT + 0.22)});
      tl.to("#stempel-sh", { keyframes: { x: [0, -10, 8, -5, 2, 0], y: [0, 6, -4, 2, 0, 0] }, duration: 0.4, ease: "sine.inOut" }, ${HIT});
${loopKF("#stempel-st", "{ y: [-10, -2, -10] }", f2(HIT + 0.6), f2(d - HIT - 0.7), 0.7)}
      tl.to("#stempel-im", { keyframes: { scale: [1, 1.04, 1] }, duration: 0.5, ease: "sine.inOut" }, ${f2(HIT + 0.8)});`));
}

// ================= FRAGE + loop: a comment card with a mini diadem and typing bars, a question badge; then the hook picture again (c15 + c16) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const CARD = SV(680, 360, `<path d="M40 10 H640 C662 10 670 18 670 40 V250 C670 272 662 280 640 280 H190 L110 344 L126 280 H40 C18 280 10 272 10 250 V40 C10 18 18 10 40 10 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`);
  const QB = SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><text x="65" y="98" text-anchor="middle" font-family="Lilita One" font-size="90" fill="${K}" stroke="#fff" stroke-width="6" paint-order="stroke fill" letter-spacing="2">?</text>`);
  const hookIds = [`#${p}-pt`, `#${p}-q`, `#${p}-al`, `#${p}-ar`, ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-cd", "#frage-mi", "#frage-l0", "#frage-l1", "#frage-l2", "#frage-qb"];
  scenes.push(scene(p, "Kommentar-Frage und Loop", s, d, hookCss(p) + `
     #frage-cd{${abs(140, 755, 680, 360)}transform-origin:20% 100%;}
     #frage-mi{${abs(170, 800, 160, 92)}}
     ${[[360, 815, 380], [360, 875, 300], [180, 965, 560]].map(([x, y, w], i) => `#frage-l${i}{${abs(x, y, w, 30)}border-radius:15px;background:${INK};transform-origin:0% 50%;}`).join("\n     ")}
     #frage-qb{${abs(830, 770, 130, 130)}transform-origin:50% 50%;}`,
    hookBody(p) + `
      <div id="frage-cd" class="frage-stk">${CARD}</div>
      <div id="frage-mi">${DIADEM(p + "-m")}</div>
${[0, 1, 2].map((i) => `      <div id="frage-l${i}"></div>`).join("\n")}
      <div id="frage-qb" class="frage-stk">${QB}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-cd", 0, 0.7, 0.3)}
${pop("#frage-mi", 0.05, 0.6, 0.25)}
${[0, 1, 2].map((i) => `      tl.fromTo("#frage-l${i}", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
      tl.fromTo("#frage-qb", { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#frage-qb", "{ y: [0, 10, 0] }", 1.1, f2(LOOP - 1.15), 0.6)}
${loopKF("#frage-cd", "{ y: [0, -6, 0] }", 0.4, f2(LOOP - 0.45), 0.9)}
${loopKF("#frage-mi", "{ rotation: [0, 8, 0, -8, 0] }", 0.4, f2(LOOP - 0.45), 1.2)}
      // loop (${LOOP}): hard switch in one frame - card gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: dusk sky over the desert, faint stars that twinkle in whole periods (loop-seamless), dunes =================
{
  const RS = mulberry32(2014);
  const ST = Array.from({ length: 28 }, () => ({ x: 20 + Math.floor(RS() * 1040), y: 40 + Math.floor(RS() * 1100), r: 2 + Math.floor(RS() * 4), a: 0.25 + RS() * 0.4 }));
  const TW = ST.slice(0, 10);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1128 0%, #1A2150 50%, #3A2E5E 78%, #6A4A5E 100%); }
    #bg-st, #bg-du { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-st" width="1080" height="1920" viewBox="0 0 1080 1920">
${ST.map((q, i) => `      <path id="bg-t${i}" d="${circ(q.x, q.y, q.r)}" fill="#fff" opacity="${f2(q.a)}"/>`).join("\n")}
    </svg>
    <svg id="bg-du" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1560 C180 1500 360 1520 520 1580 C700 1520 880 1500 1080 1560 L1080 1920 L0 1920 Z" fill="#7A5236" opacity=".55"/>
      <path d="M0 1736 C300 1716 780 1716 1080 1736 L1080 1920 L0 1920 Z" fill="#C98F3E"/>
      <path d="M0 1736 C300 1716 780 1716 1080 1736" fill="none" stroke="#E8B865" stroke-width="6"/>
      <path d="M120 1830 C200 1810 280 1812 340 1830 M600 1870 C680 1852 760 1854 830 1872" fill="none" stroke="#B07A30" stroke-width="7" stroke-linecap="round"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // ten stars twinkle: whole periods over the film, so the last frame leads straight back into frame 0
${TW.map((q, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(q.a)} }, { opacity: 0.05, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita; "|" breaks it inside the word: PRIN- / ZESSIN).
// "/" line break. "+" glues a word to the one before (no gap): counted as one word.
// "#" a date badge (the year in a red pill, 130 px Lilita, white digits with a 16 px outline; a dateline, not a caption word).
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Against orphans, over-wide lines and > 6 words (each change keeps the meaning):
// Hook "Diese 2.060 km² / will NIEMAND." ("NIEMAND haben." is wider than 960 px; protected space), "Nur WÜSTE. / Kein Mensch / lebt dort." (unbewohnt), "Je nach / Karte gehört / ein DREIECK ..." + "... entweder zu / Ägypten oder / zum Sudan.",
// "Also will / es KEINER.", "Würdest du / dir ein / LAND nehmen?", "Das schwächt / den Anspruch / aufs DREIECK." (as in the fact check: claiming Bir Tawil weakens the claim on the triangle),
// "[2014] kommt / ein VATER / aus den USA.", "Damit seine / Tochter wird: / PRINZESSIN!" (the punchline is never split; one line, 156 px (165 px would be 980 px wide)), "Anerkannt hat / das KEIN Land."
// "~" is a protected space (the number and its unit stay together)
const HOOKW = ["Diese", "2.060~km²", "/", "will", "*NIEMAND."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Es", "heißt", "/", "*BIR", "*TAWIL."] },
  { id: "c03", words: ["Zwischen", "Ägypten", "/", "und", "dem", "Sudan."] },
  { id: "c04", words: ["Nur", "*WÜSTE.", "/", "Kein", "Mensch", "/", "lebt", "dort."] },
  { id: "c05", words: ["Das", "Problem:", "/", "zwei", "*GRENZEN."] },
  { id: "c06", words: ["Je", "nach", "/", "Karte", "gehört", "/", "ein", "*DREIECK..."] },
  { id: "c07", words: ["...entweder", "zu", "/", "Ägypten", "oder", "/", "zum", "Sudan."] },
  { id: "c08", words: ["Beide", "wollen", "/", "das", "*DREIECK."] },
  { id: "c09", words: ["Das", "schwächt", "/", "den", "Anspruch", "/", "aufs", "*DREIECK."] },
  { id: "c10", words: ["Also", "will", "/", "es", "*KEINER."], shake: true },
  { id: "c11", words: ["#2014", "kommt", "/", "ein", "*VATER", "/", "aus", "den", "USA."] },
  { id: "c12", words: ["Er", "pflanzt", "/", "eine", "*FAHNE."] },
  { id: "c13", words: ["Damit", "seine", "/", "Tochter", "wird:", "/", "!PRINZESSIN!"], shake: "y" },
  { id: "c14", words: ["Anerkannt", "hat", "/", "das", "*KEIN", "Land."] },
  { id: "c15", words: ["Würdest", "du", "/", "dir", "ein", "/", "*LAND", "nehmen?"], hard: true },
  { id: "c16", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const glue = (w) => w[0] === "+";
  const core = (w) => (glue(w) ? w.slice(1) : w);
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(core(w)[0]) && core(w).length > 1 ? core(w)[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? core(w).slice(1) : core(w)).replace(/</g, "&lt;"), 0.02).replace(/\|/g, "<br/>").replace(/~/g, "&nbsp;");
    if (k === "#") return `<span id="${c.id}-yr" class="yr">${txt}</span>`;
    const nx = c.words[i + 1] === "/" ? c.words[i + 2] : c.words[i + 1];
    const prev = c.words[i - 1];
    const pk = glue(w) && prev && kind(prev) !== "br" ? kind(prev) : "";
    const kk = k || pk;
    const gl = [glue(w) ? "gl" : "", nx && glue(nx) ? "gr" : ""].filter(Boolean).join(" ");
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[kk] + (gl ? " " + gl : "");
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  let inner = "";
  spans.forEach((sp, i) => { inner += (i && !glue(c.words[i]) ? " " : "") + sp; });
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner.replace(/ <br\/> /g, "<br/>").replace(/ <br\/>/g, "<br/>").replace(/<br\/> /g, "<br/>")}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, lastAt = c.s;
  c.words.forEach((w, i) => {
    let k = kind(w);
    if (k === "br") return;
    if (k === "#") { // the date badge pops in as a whole with the first word
      capJs += `      tl.fromTo("#${c.id}-yr", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: ${KD}, ease: "power3.out" }, ${f2(c.s + 0.02)});\n`;
      full = Math.max(full, c.s + 0.02 + KD);
      return;
    }
    if (!glue(w)) wc += core(w).split("~").length;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = glue(w) ? lastAt : f2(c.s + 0.02 + n * STG);
    lastAt = at;
    if (!glue(w)) n++;
    if (!k && glue(w) && c.words[i - 1] && kind(c.words[i - 1]) && kind(c.words[i - 1]) !== "br") k = kind(c.words[i - 1]);
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      // the punchline fills the width: it only jumps (y), no sideways shake
      if (c.shake === "y" && !glue(w)) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { y: [0, -14, 8, -4, 0] }, duration: 0.4, ease: "none" }, ${f2(at + 0.28)});\n`;
      else if (c.shake && !glue(w)) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
      full = Math.max(full, at + KD);
    } else {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: ${PD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 26 }, { y: 0, duration: ${PD}, ease: "back.out(1.6)" }, ${at});\n`;
      full = Math.max(full, at + PD);
    }
  });
  if (wc > 6) throw new Error(c.id + " has more than 6 words");
  if (c.loop) { report.push(`${c.id} loop copy of c01, complete @${full.toFixed(2)} (end ${c.e})`); if (full > DUR - 0.1) throw new Error("loop caption not complete before the end"); continue; }
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.01);
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * wc);
  report.push(`${c.id} ${wc}w ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 156); // punchline size: the largest type in the film
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: 92px; line-height: 1.12; color: #fff; letter-spacing: 0; word-spacing: 0; }
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .w.gl { margin-left: 0; } .w.gr { margin-right: 0; }
    .g { display: inline-block; }
    .pt .g { text-align: center; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: ${PT}px; line-height: 1.0; letter-spacing: 0.01em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 12px 0 #050814; }
    .yr { display: inline-block; margin: 0 11px; padding: 8px 30px 10px; border: 7px solid ${K}; border-radius: 24px; background: ${RED}; vertical-align: middle;
      font-family: 'Lilita One'; font-weight: 400; font-size: 120px; line-height: 1.0; letter-spacing: 0.02em; color: #fff;
      -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; box-shadow: 0 12px 0 rgba(5,8,20,.55); }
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
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  jawdrop:    { eye: 1.18, ps: 0.55, px: -6, py: -8, bL: -22, bR: -22, tL: -4, tR: -4, mx: 1.1, my: 1.7, jy: 14, g: 0, aR: -45, aL: 45 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40, aL: 15 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  eager:      { eye: 1.08, ps: 1.05, px: -10, py: -6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aR: -40, aL: 60 },
  proud:      { eye: 1.04, ps: 1, px: -16, py: 2, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -50, aL: 75 },
  // pushing the field away to his left: left arm stretched out, the front arm (k-armP) crosses his belly, eyes on the field
  push:       { eye: 1.1, ps: 0.8, px: -16, py: 4, bL: -6, bR: -20, tL: 10, tR: -4, mx: 0.7, my: 0.4, g: 0, aR: -20, aL: 80 },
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
  <g id="k-armP" opacity="0"><rect x="22" y="250" width="200" height="32" rx="16" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="22" cy="266" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-sweat"><path d="M262 92 Q276 112 270 124 Q262 132 254 124 Q248 112 262 92 Z" fill="#9FD3FF" stroke="#2A4A7A" stroke-width="4"/></g>
</svg>`;
const TSPARK = SV(80, 80, `<path d="M40 2 Q45 35 78 40 Q45 45 40 78 Q35 45 2 40 Q35 35 40 2 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
let kJs = "";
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
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
};
// the same pose set instantly (tl.set) at t: used for the loop frame, so face and arms equal frame 0 in that very frame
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

// ================= Klotz (rig from Folge 1-18; new gag: he pushes a little field away with both hands, then tries the diadem on) =================
// eyes always open: no mood closes the lids.
const LOOPK = C.c16[0];
const FIELD_T = f2(C.c10[0] + 0.15);  // a little field pops up beside him
const PUSH_T = f2(C.c10[0] + 0.45);   // he pushes it away with both hands
const GONE_T = C.c11[0];              // the field is gone at the cut to c11
const DIA_T = f2(C.c15[0] + 0.9);     // the diadem appears above his head ...
const DIA_ON = f2(DIA_T + 0.3);       // ... and drops onto it
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "surprised"], [C.c06[0], "eager"], [C.c07[0], "nervous"],
  [C.c08[0], "jawdrop"], [C.c09[0], "look"], [C.c10[0], "nervous"], [PUSH_T, "push"], [C.c11[0], "curious"], [C.c12[0], "impressed"],
  [C.c13[0], "jawdrop"], [C.c14[0], "surprised"], [C.c15[0], "eager"], [f2(DIA_ON + 0.05), "proud"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { FIELD_T, PUSH_T, GONE_T, DIA_T, DIA_ON, LOOPK, EXEMPT: { "k-fd": [FIELD_T, GONE_T], "k-dia": [DIA_T, LOOPK] } };

const p0 = M.shock;
const allProps = ["#k-fd", "#k-dia"];
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set("#k-armP", { svgOrigin: "222 266", opacity: 0, scaleX: 1 });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set([${allProps.map((x) => `"${x}"`).join(", ")}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set(["#k-dsp0", "#k-dsp1"], { scale: 0, rotation: 0, transformOrigin: "50% 50%" });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -10, duration: ${f2(DUR / 60)}, ease: "sine.inOut", yoyo: true, repeat: 59 }, 0);
      // hook: shocked jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.92, 1.05, 1], scaleX: [1, 1.04, 0.98, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
}
kJs += `      // GAG 1 (${FIELD_T}): "Also will es KEINER" - a little field pops up beside him, he pushes it away with both hands
      tl.set("#k-fd", { opacity: 1 }, ${FIELD_T});
      tl.fromTo("#k-fd", { scale: 0.4 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${FIELD_T});
      tl.to("#k-armP", { opacity: 1, duration: 0.1, ease: "none" }, ${f2(PUSH_T + 0.03)});
      tl.fromTo("#k-armP", { scaleX: 0.5 }, { scaleX: 1, duration: 0.22, ease: "power3.out", immediateRender: false }, ${f2(PUSH_T + 0.03)});
      tl.to("#k-wrap", { rotation: -6, x: -8, duration: 0.25, ease: "power2.out" }, ${PUSH_T});
      tl.to("#k-fd", { x: -340, duration: 1.15, ease: "power2.inOut" }, ${f2(PUSH_T + 0.15)});
      tl.to("#k-fd", { keyframes: { rotation: [0, -3, 2, -2, 0] }, duration: 1.15, ease: "none" }, ${f2(PUSH_T + 0.15)});
      tl.to("#k-wrap", { keyframes: { x: [-8, -14, -8, -14, -8] }, duration: 1.15, ease: "sine.inOut" }, ${f2(PUSH_T + 0.15)});
      tl.set("#k-fd", { opacity: 0, x: 0, rotation: 0 }, ${GONE_T});
      tl.to("#k-armP", { opacity: 0, duration: 0.1, ease: "none" }, ${GONE_T});
      tl.to("#k-wrap", { rotation: 0, x: 0, duration: 0.25, ease: "power2.out" }, ${GONE_T});
      // GAG 2 (${DIA_T}): he tries the diadem on - it appears above his head and drops onto it, two sparkles
      tl.set("#k-dia", { opacity: 1 }, ${DIA_T});
      tl.set("#k-dia", { y: -150 }, ${DIA_T});
      tl.fromTo("#k-dia", { scale: 0.6 }, { scale: 1, duration: 0.1, ease: "power3.out", immediateRender: false }, ${DIA_T});
      tl.to("#k-dia", { y: 0, duration: 0.2, ease: "power2.in" }, ${f2(DIA_T + 0.1)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.04, 1], scaleX: [1, 1.05, 0.98, 1] }, duration: 0.3, ease: "none" }, ${DIA_ON});
      tl.to("#k-dia", { keyframes: { y: [0, 8, -3, 0] }, duration: 0.3, ease: "none" }, ${DIA_ON});
${[0, 1].map((i) => `      tl.to("#k-dsp${i}", { keyframes: { scale: [0, 1, 0.5, 1, 0], rotation: [0, 180] }, duration: 0.9, ease: "sine.inOut", repeat: 1 }, ${f2(DIA_ON + 0.1 + i * 0.3)});`).join("\n")}
      // loop (${LOOPK}): all props gone, frame-0 shock pose - all in this very frame
      tl.set([${allProps.map((x) => `"${x}"`).join(", ")}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set(["#k-dsp0", "#k-dsp1"], { scale: 0, rotation: 0 }, ${LOOPK});
      tl.set("#k-armP", { opacity: 0, scaleX: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, x: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-body { position: absolute; inset: 0; }
    .k-prop { position: absolute; }
    #k-fd { left: 460px; top: 1636px; width: 196px; height: 108px; transform-origin: 50% 100%; ${STK} }
    #k-dia { left: 0; top: -40px; width: 160px; height: 91px; transform-origin: 50% 100%; ${STK} }
    #k-dia-s { position: absolute; inset: 0; }
    #k-dsp0 { position: absolute; left: -30px; top: -20px; width: 44px; height: 44px; }
    #k-dsp1 { position: absolute; left: 150px; top: 10px; width: 36px; height: 36px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-fd" class="k-prop">${FIELD(196, 108)}</div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
      <div id="k-dpos" style="position:absolute;left:50px;top:0;width:160px;height:91px;">
        <div id="k-dia" class="k-prop"><div id="k-dia-s">${DIADEM("k-dia")}</div><div id="k-dsp0">${TSPARK}</div><div id="k-dsp1">${TSPARK}</div></div>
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
const PUNCH_T = c("c13");
const sfx = [
  [0.0, "impact", 0.3], [0.0, "twinkle", 0.3], [0.3, "boing", 0.25],
  [c("c02"), "whoosh1", 0.3], [c("c02") + 0.05, "pop1", 0.35], [c("c02") + 0.1, "sand", 0.25], [c("c02") + 0.4, "ding", 0.2],
  [c("c03"), "pop2", 0.3], [c("c03") + 0.15, "pop1", 0.3], [c("c03") + 0.35, "whoosh2", 0.2], [c("c03") + 0.65, "drop", 0.35],
  [c("c04"), "pop1", 0.3], [c("c04") + 0.1, "tiles", 0.35], [c("c04") + 0.3, "kaching", 0.3],
  [c("c05"), "slide", 0.35], [c("c05") + 0.15, "draw", 0.3], [c("c05") + 0.55, "slide", 0.35], [c("c05") + 0.7, "draw", 0.3],
  [c("c06"), "pop2", 0.3], [c("c06") + 0.25, "shine", 0.35], [c("c06") + 0.3, "pop1", 0.3], [c("c06") + 0.4, "sparkle", 0.25],
  [c("c07"), "pop1", 0.3], [c("c07") + 0.35, "morph", 0.3],
  [c("c08"), "pop2", 0.3], [c("c08") + 0.3, "rope", 0.35], [c("c08") + 1.3, "rope", 0.3],
  [c("c09"), "pop1", 0.3], [c("c09") + 0.6, "creak", 0.4], [c("c09") + 0.75, "drop", 0.3], [c("c09") + 1.35, "boing", 0.25],
  [c("c10"), "pop2", 0.3], [KLOTZ_INFO.FIELD_T, "pop1", 0.3], [KLOTZ_INFO.PUSH_T + 0.15, "slide", 0.45], [c("c10") + 0.3, "wind", 0.25],
  [c("c11"), "whoosh1", 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => [c("c11") + 0.45 + i * 0.33, "step", 0.3]),
  [c("c12"), "whoosh2", 0.3], [c("c12") + 0.35, "plant", 0.5], [c("c12") + 0.36, "sand", 0.3], [c("c12") + 0.45, "flutter", 0.3],
  [PUNCH_T, "fanfare", 0.4], [PUNCH_T + 0.05, "sparkle", 0.35], [PUNCH_T + 0.3, "impact", 0.3],
  [c("c14"), "pop1", 0.3], [c("c14") + 0.3, "whoosh2", 0.3], [c("c14") + 0.5, "stamp", 0.6],
  [c("c15"), "pop1", 0.3], [c("c15") + 0.8, "pop2", 0.25], [KLOTZ_INFO.DIA_T, "whoosh1", 0.25], [KLOTZ_INFO.DIA_ON, "ding", 0.35], [KLOTZ_INFO.DIA_ON + 0.1, "shine", 0.3],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.25], [LOOPK, "twinkle", 0.2],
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
      <audio id="music-desert" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
