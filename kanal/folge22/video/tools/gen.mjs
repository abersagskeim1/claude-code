// Generator for Folge 22 "Die Spaghetti-Ernte" (BBC Panorama, 1. April 1957; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-21 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside or after numbers is its own element, digits with a 16 px outline, plates for platefit, counters/plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop (pot, noodle, can, sweat),
// every new scene is visible in its first frame, number and unit stay together (protected space).
// New in Folge 22: an own 1950s TV (wooden cabinet, rabbit-ear antennas, rounded screen; black-and-white picture with a warm rim),
// spaghetti trees, soft TV noise when the set switches on (two slow cross-fading noise layers, no flicker), an old ribbon microphone
// with the plain-text plate BBC PANORAMA, alpine hills with faceless silhouettes carrying baskets, a hand silhouette plucking strands
// off a branch, sun + thermometer (no numbers) + an overflowing basket, a friendly weevil crossed out, a faceless suit silhouette at a
// desk microphone, a plate "≈ 8 Mio." with many little TVs, ringing desk telephones, speech bubbles with a tree symbol, a magnifier over
// the TV, a calendar sheet "1. APRIL", an unbranded tomato can, a noodle that drops into the open can, a comment bubble.
// Klotz gag: Klotz plants ONE noodle in a flower pot (9.95 s), waters it with a little watering can (31.8 s) - nothing grows; he
// shrugs and eats the noodle (35.1 s). At the loop pot, noodle and can are gone and he is in the frame-0 shock pose again.
// Klotz stays at his usual place (x 700-960, y 1480-1766). Scene graphics stay in x 110-970 and above y 1432.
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
const MINT = "#4FE0B0", SEA = "#5BB8E8", BLUE = "#2F6FD6";
const GOLD = "#FFC93C", BROWN = "#A0622D", PAPER = "#FFF6E3", INK = "#C9CFE6";
const WOOD = "#B06A34", WOODD = "#7A4520", WOODL = "#D08A4E", CHROME = "#C9CFE6", CHROMED = "#8A93B8";
const GREEN = "#55C26E", GREEND = "#2F8A4C", NOODLE = "#FFE08A", TOMATO = "#E8432E", SKYB = "#9AD8FF", SIL = "#1A2142", TERRA = "#D9653B";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.4], ["c03", 2.4], ["c04", 2.4], ["c05", 2.0], ["c06", 2.0], ["c07", 2.4], ["c08", 2.4], ["c09", 2.4],
  ["c10", 2.0], ["c11", 2.4], ["c12", 2.0], ["c13", 2.2], ["c14", 2.0], ["c15", 2.4], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, tvan: C.c02, studio: C.c03, alpen: C.c04, zupfen: C.c05, ernte: C.c06, kaefer: C.c07, sprecher: C.c08, zuschauer: C.c09,
  telefon: C.c10, fragen: C.c11, datum: C.c12, april: C.c13, dose: C.c14, nudel: C.c15, frage: [C.c16[0], DUR],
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
// a wavy strand (spaghetti) from (x, y) downwards, length len: smooth S-curves
const strandD = (x, y, len, amp = 7, seg = 22) => { let d = `M${f1(x)} ${f1(y)}`; const n = Math.max(2, Math.round(len / seg)), s = len / n;
  for (let i = 0; i < n; i++) d += ` Q${f1(x + (i % 2 ? -amp : amp))} ${f1(y + s * (i + 0.5))} ${f1(x)} ${f1(y + s * (i + 1))}`; return d; };
const STRAND = (d, col = NOODLE, w = 9, ow = 15) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${ow}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;

// ---------- the black-and-white TV picture: a spaghetti tree with hanging strands and a harvest basket (screen coords x 50-450, y 150-510) ----------
// spaghetti hang long, wavy and cream-yellow from the two branches of a leafy tree: [x, y, length]
const TVSTR = [[160, 274, 112], [190, 280, 132], [220, 286, 104], [282, 284, 122], [312, 278, 136], [342, 270, 106]];
const CROWN = [[250, 178, 56], [198, 200, 40], [302, 200, 40], [218, 148, 36], [282, 148, 36], [250, 128, 34], [166, 222, 26], [334, 222, 26]];
// a leafy tree (colour): leaf clusters with lighter tufts and darker spots, brown trunk with two branches
const TREEG = (p, strands = true) => `<path d="M236 476 L242 262 Q252 254 262 262 L268 476 Z" fill="${BROWN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M248 300 Q200 292 150 268 M256 296 Q306 286 352 262 M196 284 Q186 266 176 252 M308 284 Q320 266 328 252" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/>
  <path d="M248 300 Q200 292 150 268 M256 296 Q306 286 352 262 M196 284 Q186 266 176 252 M308 284 Q320 266 328 252" fill="none" stroke="${BROWN}" stroke-width="9" stroke-linecap="round"/>
  ${CROWN.map(([x, y, r]) => `<path d="${circ(x, y, r + 5)}" fill="${K}"/>`).join("")}
  ${CROWN.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${GREEN}"/>`).join("")}
  ${[[230, 196, 12], [276, 210, 11], [204, 222, 9], [300, 176, 10], [250, 156, 9], [176, 230, 7], [326, 228, 7]].map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${GREEND}"/>`).join("")}
  ${[[214, 160, 14, 8, -30], [262, 140, 13, 7, -20], [286, 172, 12, 7, -40], [228, 176, 10, 6, -30], [192, 196, 10, 6, -35], [312, 198, 10, 6, -25], [244, 112, 11, 6, -15]].map(([x, y, rx, ry, r]) => `<path d="${ell(x, y, rx, ry)}" transform="rotate(${r} ${x} ${y})" fill="#8EE09E"/>`).join("")}
  ${strands ? TVSTR.map(([x, y, l], i) => `<g id="${p}-n${i}">${STRAND(strandD(x, y, l, 6, 18), NOODLE, 6, 11)}</g>`).join("") : ""}`;
const TVPIC = (p) => `<path d="M50 150 H450 V510 H50 Z" fill="#BFE3F2"/><path d="M50 150 H450 V300 H50 Z" fill="#E4F4FA" opacity=".6"/>
  <path d="M50 404 Q140 340 232 386 Q330 330 450 380 V510 H50 Z" fill="#8CCB6E"/>
  <path d="M50 458 Q240 426 450 462 V510 H50 Z" fill="#5FA04E"/>
  <g transform="translate(36 78) scale(0.85)">${TREEG(p)}</g>
  <path d="M332 444 H432 L420 500 H344 Z" fill="${WOODL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M336 462 H428 M340 480 H424 M362 446 L360 498 M386 446 V498 M410 446 L408 498" stroke="${WOOD}" stroke-width="4"/>
  <path d="M340 446 Q352 424 368 440 Q382 420 398 440 Q414 422 426 446 Z" fill="${NOODLE}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M352 436 q6 -8 12 0 t12 0 M384 434 q6 -8 12 0 t12 0" fill="none" stroke="#E0B24A" stroke-width="3" stroke-linecap="round"/>`;
// the tree sits in the screen at translate(36 78) scale(0.85): the sway origins in the svg's own coordinates
const TVSTRSET = (p) => TVSTR.map(([x, y], i) => `      gsap.set("#${p}-n${i}", { svgOrigin: "${f1(36 + 0.85 * x)} ${f1(78 + 0.85 * y)}" });`).join("\n");
// the TV itself (640 x 700): antennas, wooden cabinet, rounded screen with warm rim and scan lines, knobs, speaker grille, splayed legs
const TV = (p, screen, o = {}) => SV(640, 700, `<defs><clipPath id="${p}-clip"><path d="${rr(50, 150, 400, 360, 64)}"/></clipPath>
    <radialGradient id="${p}-rim" cx="50%" cy="50%" r="64%"><stop offset="58%" stop-color="#FFB547" stop-opacity="0"/><stop offset="100%" stop-color="#FFB547" stop-opacity=".7"/></radialGradient></defs>
  <g id="${p}-ant"><path d="M320 122 L196 22 M320 122 L462 14" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M320 122 L196 22 M320 122 L462 14" stroke="${CHROME}" stroke-width="8" stroke-linecap="round"/>
  <path d="${circ(196, 22, 15)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="${circ(462, 14, 15)}" fill="${RED}" stroke="${K}" stroke-width="6"/></g>
  <path d="M258 126 Q320 80 382 126 Z" fill="${WOODD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M132 560 L100 686 M508 560 L540 686" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M132 560 L100 686 M508 560 L540 686" stroke="${WOODD}" stroke-width="15" stroke-linecap="round"/>
  <path d="${rr(10, 116, 620, 466, 66)}" fill="${WOOD}" stroke="${K}" stroke-width="9"/>
  <path d="M70 138 H420" stroke="${WOODL}" stroke-width="9" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(34, 134, 432, 392, 80)}" fill="#3A2414" stroke="${K}" stroke-width="6"/>
  <path d="${rr(50, 150, 400, 360, 64)}" fill="#1B1B1B"/>
  <g clip-path="url(#${p}-clip)">${screen}
    <path d="M50 150 ${Array.from({ length: 45 }, (_, i) => `M50 ${154 + i * 8} H450`).join(" ")}" stroke="#000" stroke-width="2" opacity=".08"/>
    <path id="${p}-rimg" d="${rr(50, 150, 400, 360, 64)}" fill="url(#${p}-rim)"/></g>
  <path d="${rr(50, 150, 400, 360, 64)}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="M90 206 Q108 176 166 168" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>
  <g id="${p}-k0"><path d="${circ(546, 226, 38)}" fill="#EADCC0" stroke="${K}" stroke-width="7"/><path d="M546 226 V196" stroke="${K}" stroke-width="9" stroke-linecap="round"/></g>
  <g id="${p}-k1"><path d="${circ(546, 330, 38)}" fill="#EADCC0" stroke="${K}" stroke-width="7"/><path d="M546 330 L568 310" stroke="${K}" stroke-width="9" stroke-linecap="round"/></g>
  <path d="${circ(510, 166, 9)}" fill="#5A2A20" stroke="${K}" stroke-width="4"/><path id="${p}-lamp" d="${circ(510, 166, 7)}" fill="#FF5A3A" opacity="${o.lampOff ? 0 : 1}"/>
  <path d="${rr(490, 404, 112, 128, 20)}" fill="#5A3A22" stroke="${K}" stroke-width="6"/>
  <path d="${[0, 1, 2, 3, 4].map((i) => `M508 ${426 + i * 21} H584`).join(" ")}" stroke="#2A1A10" stroke-width="7" stroke-linecap="round"/>`);
const TVBOX = [236, 760, 608, 665]; // TV div (scale 0.9) used by hook, tvan, datum, frage
const SPARKS = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");
const QBADGE = SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><path d="M42 50 C42 22 90 20 90 48 C90 66 66 66 66 84" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="${circ(66, 106, 9)}" fill="${K}"/>`);
// a little spaghetti tree in colour (symbol), 200 x 220
const MINITREE = (p) => SV(200, 220, `<path d="${rr(86, 110, 28, 104, 10)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
  ${[[100, 78, 60], [52, 100, 42], [148, 100, 42], [74, 50, 40], [128, 50, 40]].map(([x, y, r]) => `<path d="${circ(x, y, r + 4)}" fill="${K}"/>`).join("")}
  ${[[100, 78, 60], [52, 100, 42], [148, 100, 42], [74, 50, 40], [128, 50, 40]].map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${GREEN}"/>`).join("")}
  <path d="M58 46 Q76 30 98 34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>
  <g id="${p}">${[[44, 124, 56], [70, 132, 70], [128, 132, 66], [154, 122, 54]].map(([x, y, l]) => STRAND(strandD(x, y, l, 5, 16), NOODLE, 6, 11)).join("")}</g>`);
// a woven basket (front), w x h: rim, body with weave lines
const BASKET = (w, h) => SV(w, h, `<path d="M${w * 0.04} ${h * 0.18} H${w * 0.96} L${w * 0.86} ${h * 0.97} H${w * 0.14} Z" fill="${WOODL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${[0.36, 0.54, 0.72].map((k) => `M${f1(w * (0.06 + k * 0.08))} ${f1(h * k + h * 0.05)} H${f1(w * (0.94 - k * 0.08))}`).join(" ")}" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/>
  <path d="${[0.25, 0.4, 0.55, 0.7].map((k) => `M${f1(w * k + (k - 0.5) * w * 0.02)} ${f1(h * 0.24)} L${f1(w * (0.5 + (k - 0.5) * 0.8))} ${f1(h * 0.92)}`).join(" ")}" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(0, h * 0.1, w, h * 0.14, h * 0.07)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>`);

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
// the dot inside a number AND the dot right after a number ("1.") is its own element; gap in em (plates 0.08 em, captions 0.02 em)
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`)
  .replace(/(\d)\.(?!\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 0 0 ${g}em;">.</span>`);
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or counter, bubble) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");
const sway = (p, t0, d, extra = "") => TVSTR.map((_, i) => loopKF(`#${p}-n${i}`, `{ rotation: [0, ${i % 2 ? 7 : -7}, 0, ${i % 2 ? -7 : 7}, 0] }`, t0, d, 1.1 + (i % 3) * 0.15, extra)).join("\n");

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

// ================= HOOK picture (frame 0 = thumbnail motif): the 1950s TV shows the black-and-white spaghetti tree with a harvest basket =================
const HOOKSTARS = [[175, 880], [905, 900], [170, 1300]];
const hookCss = (p) => `
   #${p}-tv{${abs(...TVBOX)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-tv" class="${p}-stk">${TV(p, TVPIC(p))}</div>
${SPARKS(p, HOOKSTARS, 50)}`;
const hookSet = (p) => `${TVSTRSET(p)}
      gsap.set("#${p}-ant", { svgOrigin: "320 122" });`;
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${sway(p, t0, d, ex)}
${loopKF(`#${p}-ant`, "{ rotation: [0, -3, 0, 3, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-rimg`, "{ opacity: [1, 0.6, 1] }", t0, d, 0.9, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Retro-TV zeigt Spaghetti-Baum mit Erntekorb", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= TV AN: the same TV is dark, the knob turns, a line opens, soft noise (two slow cross-fading layers), then the picture (c02) =================
{
  const p = "tvan";
  const [s, d] = S(p);
  const NZ = (i, seed) => `<filter id="${p}-f${i}" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="${seed}"/>
      <feColorMatrix type="matrix" values="0.45 0.45 0.45 0 -0.12  0.45 0.45 0.45 0 -0.12  0.45 0.45 0.45 0 -0.12  0 0 0 0 1"/></filter>
    <rect id="${p}-z${i}" x="50" y="120" width="400" height="430" filter="url(#${p}-f${i})" opacity="0"/>`;
  const screen = `<g id="${p}-pic" opacity="0">${TVPIC(p)}</g>${NZ(0, 4)}${NZ(1, 11)}
    <rect id="${p}-ln" x="50" y="324" width="400" height="12" fill="#F2F2F2" opacity="0"/>`;
  scenes.push(scene(p, "TV schaltet sich ein, weiches Rauschen, dann das Bild", s, d,
    `#tvan-tv{${abs(...TVBOX)}transform-origin:50% 100%;}`,
    `      <div id="tvan-tv" class="tvan-stk">${TV(p, screen, { lampOff: true })}</div>
${SPARKS(p, [[175, 880], [905, 1300]], 50)}`,
    `${TVSTRSET(p)}
      gsap.set("#tvan-k0", { svgOrigin: "546 226" }); gsap.set("#tvan-ln", { svgOrigin: "250 330" }); gsap.set("#tvan-ant", { svgOrigin: "320 122" });
${pop("#tvan-tv", 0, 0.94, 0.25)}
      // the knob turns, the lamp lights, a bright line opens softly into grey noise
      tl.to("#tvan-k0", { rotation: 90, duration: 0.2, ease: "power2.out" }, 0.08);
      tl.set("#tvan-lamp", { opacity: 1 }, 0.18);
      tl.fromTo("#tvan-ln", { opacity: 0, scaleX: 0.05 }, { opacity: 0.9, scaleX: 1, duration: 0.18, ease: "power2.out", immediateRender: true }, 0.22);
      tl.to("#tvan-ln", { scaleY: 30, opacity: 0, duration: 0.35, ease: "power1.inOut" }, 0.4);
      // soft noise: two still layers cross-fade slowly (no flicker) and drift a little
      tl.fromTo("#tvan-z0", { opacity: 0 }, { opacity: 0.75, duration: 0.35, ease: "sine.inOut", immediateRender: true }, 0.4);
      tl.fromTo("#tvan-z1", { opacity: 0 }, { keyframes: { opacity: [0, 0.6, 0.2, 0.5, 0] }, duration: 1.2, ease: "none", immediateRender: true }, 0.5);
      tl.fromTo(["#tvan-z0", "#tvan-z1"], { y: 0 }, { y: -40, duration: 1.4, ease: "none", immediateRender: true }, 0.4);
      tl.to("#tvan-z0", { opacity: 0, duration: 0.6, ease: "sine.inOut" }, 1.15);
      tl.to("#tvan-pic", { opacity: 1, duration: 0.6, ease: "sine.inOut" }, 1.0);
${sway(p, 1.2, f2(d - 1.3))}
${loopKF("#tvan-ant", "{ rotation: [0, -3, 0, 3, 0] }", 0.3, f2(d - 0.4), 1.3)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= STUDIO: an old ribbon microphone on a stand, sound arcs, the plain-text plate BBC PANORAMA (c03) =================
{
  const p = "studio";
  const [s, d] = S(p);
  const MIC = SV(260, 620, `<path d="${ell(130, 588, 112, 26)}" fill="#5A5F7A" stroke="${K}" stroke-width="8"/><path d="M60 580 Q130 566 200 580" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/>
    <path d="${rr(118, 300, 24, 282, 10)}" fill="${CHROMED}" stroke="${K}" stroke-width="7"/>
    <path d="M38 170 Q38 302 130 302 Q222 302 222 170" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M38 170 Q38 302 130 302 Q222 302 222 170" fill="none" stroke="${CHROMED}" stroke-width="9" stroke-linecap="round"/>
    <path d="${rr(52, 20, 156, 270, 78)}" fill="${CHROME}" stroke="${K}" stroke-width="9"/>
    <path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `M${i < 2 || i > 8 ? 84 : 72} ${56 + i * 20} H${i < 2 || i > 8 ? 176 : 188}`).join(" ")}" stroke="#7A82A8" stroke-width="7" stroke-linecap="round"/>
    <path d="${rr(52, 140, 156, 30, 10)}" fill="${CHROMED}" stroke="${K}" stroke-width="6"/>
    <path d="M78 60 Q92 34 120 30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <path d="${circ(40, 170, 13)}" fill="${CHROMED}" stroke="${K}" stroke-width="6"/><path d="${circ(220, 170, 13)}" fill="${CHROMED}" stroke="${K}" stroke-width="6"/>`);
  const WAVES = (side) => SV(150, 260, [0, 1, 2].map((i) => `<path id="${p}-w${side}${i}" d="M${120 - i * 38} ${60 - i * 22} Q${70 - i * 44} 130 ${120 - i * 38} ${200 + i * 22}" fill="none" stroke="${YEL}" stroke-width="12" stroke-linecap="round"/>`).join(""),
    side === "r" ? ` style="transform:scaleX(-1)"` : "");
  scenes.push(scene(p, "Altes Mikrofon, Schild BBC PANORAMA (nur Text)", s, d,
    `#studio-mc{${abs(410, 790, 260, 620)}transform-origin:50% 100%;}
     #studio-wl{${abs(240, 860, 150, 260)}} #studio-wr{${abs(690, 860, 150, 260)}}`,
    `${plate("studio-pl", 160, 640, 760, 126, "BBC&nbsp;PANORAMA", 86, `background:${CREAM};`)}
      <div id="studio-wl">${WAVES("l")}</div><div id="studio-wr">${WAVES("r")}</div>
      <div id="studio-mc" class="studio-stk">${MIC}</div>
${SPARKS(p, [[170, 1250], [910, 1250]], 50)}`,
    `${pop("#studio-mc", 0, 0.85, 0.3, 0, 24)}
${popWhole("#studio-pl", 0.15)}
      // sound arcs run outwards on both sides, one after the other (whole periods)
${["l", "r"].map((sd) => [0, 1, 2].map((i) => loopKF(`#studio-w${sd}${i}`, "{ opacity: [0.15, 1, 0.15] }", f2(0.1 + i * 0.12), f2(d - 0.3 - i * 0.12), 0.6)).join("\n")).join("\n")}
${loopKF("#studio-mc", "{ rotation: [0, -2, 0, 2, 0] }", 0.35, f2(d - 0.45), 1.0)}
${loopKF("#studio-pl", "{ y: [0, -8, 0] }", 0.45, f2(d - 0.55), 0.8)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= ALPEN: alpine hills in a card - snowy peaks, green hills, little spaghetti trees, two faceless silhouettes carry baskets (c04) =================
const MTREE = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${rr(86, 110, 28, 104, 10)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
  ${[[100, 78, 60], [52, 100, 42], [148, 100, 42], [74, 50, 40], [128, 50, 40]].map(([cx, cy, r]) => `<path d="${circ(cx, cy, r + 4)}" fill="${K}"/>`).join("")}
  ${[[100, 78, 60], [52, 100, 42], [148, 100, 42], [74, 50, 40], [128, 50, 40]].map(([cx, cy, r]) => `<path d="${circ(cx, cy, r)}" fill="${GREEN}"/>`).join("")}
  <g id="${id}">${[[44, 124, 56], [70, 132, 70], [128, 132, 66], [154, 122, 54]].map(([sx, sy, l]) => STRAND(strandD(sx, sy, l, 5, 16), NOODLE, 6, 11)).join("")}</g></g>`;
// faceless walking silhouette with a basket on the back (120 x 200): head, body, legs (ids for the step), basket with strands
const FIG = (id) => SV(130, 200, `<path d="${rr(76, 52, 46, 70, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="M80 76 H118 M80 98 H118" stroke="${WOOD}" stroke-width="5"/>
  ${STRAND(strandD(88, 40, 18, 4, 9), NOODLE, 5, 9)}${STRAND(strandD(106, 36, 22, 4, 9), NOODLE, 5, 9)}
  <g id="${id}-l0"><path d="${rr(34, 120, 18, 72, 9)}" fill="${SIL}"/></g><g id="${id}-l1"><path d="${rr(56, 120, 18, 72, 9)}" fill="${SIL}"/></g>
  <path d="M26 66 Q52 50 80 66 L84 132 H22 Z" fill="${SIL}"/><path d="${circ(53, 32, 24)}" fill="${SIL}"/>
  <path d="M74 70 L96 60" stroke="${SIL}" stroke-width="12" stroke-linecap="round"/>`);
{
  const p = "alpen";
  const [s, d] = S(p);
  const LAND = SV(860, 650, `<defs><linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC8FF"/><stop offset="1" stop-color="#E2F4FF"/></linearGradient></defs>
    <path d="M0 0 H860 V650 H0 Z" fill="url(#${p}-sky)"/>
    <path d="M-20 430 L150 170 L260 300 L390 100 L530 290 L650 170 L880 430 Z" fill="#8C9AD0" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    ${[[150, 170, 0.66, 1.18], [390, 100, 0.69, 0.95], [650, 170, 0.83, 1.13]].map(([x, y, a, b]) => `<path d="M${x} ${y} L${f1(x - 60 * a)} ${f1(y + 60)} Q${f1(x - 20)} ${y + 44} ${x} ${y + 60} Q${f1(x + 20)} ${y + 44} ${f1(x + 60 * b)} ${f1(y + 60)} Z" fill="#F4F7FF" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`).join("")}
    <path d="M-20 520 Q200 360 460 470 Q660 400 880 480 V680 H-20 Z" fill="${GREEN}" stroke="${K}" stroke-width="8"/>
    ${MTREE(`${p}-tr0`, 120, 300, 0.62)}${MTREE(`${p}-tr1`, 400, 330, 0.56)}${MTREE(`${p}-tr2`, 640, 310, 0.6)}
    <path d="M-20 590 Q300 500 880 580 V680 H-20 Z" fill="#3FA85C" stroke="${K}" stroke-width="8"/>`);
  const CLOUD = SV(200, 90, `<path d="M30 80 Q0 80 8 56 Q14 34 44 40 Q52 8 92 14 Q120 0 140 26 Q180 20 186 52 Q198 80 166 80 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Alpen-Huegel, Silhouetten mit Koerben", s, d,
    `#alpen-pn{${abs(110, 760, 860, 650)}overflow:hidden;border-radius:44px;border:8px solid ${K};}
     #alpen-ld{position:absolute;left:-8px;top:-8px;width:860px;height:650px;}
     #alpen-c0{${abs(90, 30, 200, 90)}} #alpen-c1{${abs(560, 70, 170, 77)}}
     #alpen-f0{${abs(150, 380, 130, 200)}} #alpen-f1{${abs(520, 410, 117, 180)}}`,
    `      <div id="alpen-pn" class="alpen-stk">
        <div id="alpen-ld">${LAND}</div>
        <div id="alpen-c0">${CLOUD}</div><div id="alpen-c1">${CLOUD}</div>
        <div id="alpen-f0">${FIG("alpen-f0")}</div><div id="alpen-f1">${FIG("alpen-f1")}</div>
      </div>`,
    `${pop("#alpen-pn", 0, 0.92, 0.3)}
${["alpen-f0", "alpen-f1"].map((id) => `      gsap.set("#${id}-l0", { svgOrigin: "43 124" }); gsap.set("#${id}-l1", { svgOrigin: "65 124" });`).join("\n")}
      // the two silhouettes walk to the right with their baskets, legs swing, the strands on the trees sway
${["alpen-f0", "alpen-f1"].map((id, i) => `      tl.fromTo("#${id}", { x: 0 }, { x: ${i ? 90 : 120}, duration: ${d}, ease: "none", immediateRender: true }, 0);
${loopKF(`#${id}-l0`, "{ rotation: [0, 16, 0, -16, 0] }", 0, f2(d - 0.1), 0.6)}
${loopKF(`#${id}-l1`, "{ rotation: [0, -16, 0, 16, 0] }", 0, f2(d - 0.1), 0.6)}
${loopKF(`#${id}`, "{ y: [0, -6, 0] }", 0, f2(d - 0.1), 0.3)}`).join("\n")}
      tl.fromTo("#alpen-c0", { x: 0 }, { x: 60, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#alpen-c1", { x: 0 }, { x: -50, duration: ${d}, ease: "none", immediateRender: true }, 0);
${[0, 1, 2].map((i) => loopKF(`#alpen-tr${i}`, "{ y: [0, 4, 0] }", 0.1, f2(d - 0.2), 0.8 + i * 0.1)).join("\n")}`));
}

// ================= ZUPFEN: a branch full of hanging strands; a hand silhouette from below plucks two strands and pulls them down (c05) =================
{
  const p = "zupfen";
  const [s, d] = S(p);
  const SX = [150, 260, 370, 480, 590, 700], SL = [230, 270, 220, 290, 240, 260];
  const sy = (x) => f1(118 - x * 0.05);
  const BR = SV(860, 650, `<defs><linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD99A"/><stop offset="1" stop-color="#FFF3DC"/></linearGradient></defs>
    <path d="M0 0 H860 V650 H0 Z" fill="url(#${p}-sky)"/>
    <path d="M-20 560 Q300 500 880 570 V680 H-20 Z" fill="#9BD17A" stroke="${K}" stroke-width="8"/>
    ${SX.map((x, i) => `<g id="${p}-n${i}">${STRAND(strandD(x, sy(x) - 6, SL[i], 8, 24), NOODLE, 10, 17)}</g>`).join("")}
    <path d="M-30 128 Q300 92 600 90 Q760 88 890 60" fill="none" stroke="${K}" stroke-width="48" stroke-linecap="round"/>
    <path d="M-30 128 Q300 92 600 90 Q760 88 890 60" fill="none" stroke="${BROWN}" stroke-width="32" stroke-linecap="round"/>
    <path d="M40 112 Q260 84 520 82" fill="none" stroke="#C98A50" stroke-width="8" stroke-linecap="round"/>
    ${[[90, 90, -30], [320, 70, 20], [430, 66, -20], [650, 62, 25], [800, 44, -15]].map(([x, y, r]) => `<path d="${ell(x, y, 40, 18)}" transform="rotate(${r} ${x} ${y})" fill="${GREEN}" stroke="${K}" stroke-width="6"/>`).join("")}`);
  const HAND = SV(160, 700, `<path d="${rr(42, 220, 76, 500, 28)}" fill="#2E3970" stroke="${K}" stroke-width="6"/><path d="${rr(36, 196, 88, 40, 16)}" fill="#4A579A" stroke="${K}" stroke-width="6"/>
    <path d="${rr(40, 98, 80, 112, 34)}" fill="${SIL}"/>
    ${[[40, 44], [61, 32], [82, 34], [103, 50]].map(([x, y]) => `<path d="${rr(x, y, 17, 110 - y + 20, 8.5)}" fill="${SIL}"/>`).join("")}
    <path d="M46 168 L14 128" stroke="${SIL}" stroke-width="22" stroke-linecap="round"/>`);
  const hx = (i) => f1(SX[i] - 80), hy = (i) => f1(sy(SX[i]) + SL[i] - 85);
  scenes.push(scene(p, "Hand-Silhouette zupft Spaghetti vom Ast", s, d,
    `#zupfen-pn{${abs(110, 760, 860, 650)}overflow:hidden;border-radius:44px;border:8px solid ${K};}
     #zupfen-br{position:absolute;left:-8px;top:-8px;width:860px;height:650px;}
     #zupfen-hd{${abs(hx(2), 520, 160, 700)}}`,
    `      <div id="zupfen-pn" class="zupfen-stk">
        <div id="zupfen-br">${BR}</div>
        <div id="zupfen-hd">${HAND}</div>
      </div>`,
    `${pop("#zupfen-pn", 0, 0.92, 0.3)}
${SX.map((x, i) => `      gsap.set("#zupfen-n${i}", { svgOrigin: "${x} ${sy(x)}" });`).join("\n")}
${[0, 1, 3, 5].map((i) => loopKF(`#zupfen-n${i}`, `{ rotation: [0, ${i % 2 ? 4 : -4}, 0, ${i % 2 ? -4 : 4}, 0] }`, 0, f2(d - 0.1), 1.0 + i * 0.05)).join("\n")}
      // pluck 1: the hand rises to strand 2, grips and pulls it down out of the picture (absolute values: seek-safe)
      tl.to("#zupfen-hd", { y: ${f1(hy(2) - 520)}, duration: 0.35, ease: "power2.out" }, 0.1);
      tl.to("#zupfen-hd", { y: ${f1(hy(2) - 520 + 560)}, duration: 0.45, ease: "power2.in" }, 0.55);
      tl.fromTo("#zupfen-n2", { y: 0 }, { y: 560, duration: 0.45, ease: "power2.in", immediateRender: false }, 0.55);
      // pluck 2: over to strand 4, up, down
      tl.to("#zupfen-hd", { x: ${f1(hx(4) - hx(2))}, duration: 0.3, ease: "sine.inOut" }, 1.0);
      tl.to("#zupfen-hd", { y: ${f1(hy(4) - 520)}, duration: 0.3, ease: "power2.out" }, 1.15);
      tl.to("#zupfen-hd", { y: ${f1(hy(4) - 520 + 560)}, duration: 0.4, ease: "power2.in" }, 1.48);
      tl.fromTo("#zupfen-n4", { y: 0 }, { y: 560, duration: 0.4, ease: "power2.in", immediateRender: false }, 1.48);`));
}

// ================= ERNTE: sun with turning rays, a thermometer climbs (no numbers), the basket fills up and runs over (c06) =================
{
  const p = "ernte";
  const [s, d] = S(p);
  const SUN = SV(230, 230, `<g id="${p}-ry">${Array.from({ length: 10 }, (_, i) => `<path d="${rr(105, 2, 20, 46, 10)}" transform="rotate(${i * 36} 115 115)" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`).join("")}</g>
    <path d="${circ(115, 115, 64)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><path d="M78 96 Q90 70 118 66" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`);
  const THERMO = SV(120, 520, `<path d="${rr(34, 8, 52, 430, 26)}" fill="#fff" stroke="${K}" stroke-width="8"/>
    <path d="${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${i % 2 ? 14 : 6} ${70 + i * 44} H30`).join(" ")}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
    <g id="${p}-col"><path d="${rr(48, 40, 24, 410, 12)}" fill="${RED}"/></g>
    <path d="${circ(60, 458, 50)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="M40 446 Q46 430 60 426" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`);
  const HEAP = SV(440, 220, `${[[40, 210, 70], [110, 190, 90], [200, 180, 100], [290, 190, 90], [370, 210, 70]].map(([x, y, r]) => `<path d="${ell(x, y, r, r * 0.8)}" fill="${NOODLE}" stroke="${K}" stroke-width="7"/>`).join("")}
    <path d="M80 170 q20 -24 40 0 t40 0 M180 150 q20 -24 40 0 t40 0 M260 166 q20 -24 40 0 t40 0 M140 196 q18 -20 36 0 t36 0" fill="none" stroke="#E0B24A" stroke-width="6" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Sonne, Thermometer, Korb laeuft ueber", s, d,
    `#ernte-sn{${abs(130, 770, 230, 230)}transform-origin:50% 50%;}
     #ernte-th{${abs(830, 780, 120, 520)}}
     #ernte-hp{${abs(320, 920, 440, 220)}transform-origin:50% 100%;}
     #ernte-bk{${abs(290, 1060, 500, 340)}transform-origin:50% 100%;}
     #ernte-o0{${abs(318, 1090, 40, 150)}} #ernte-o1{${abs(722, 1090, 40, 150)}}`,
    `      <div id="ernte-sn" class="ernte-stk">${SUN}</div>
      <div id="ernte-th" class="ernte-stk">${THERMO}</div>
      <div id="ernte-hp" class="ernte-stk">${HEAP}</div>
      <div id="ernte-o0">${SV(40, 150, STRAND(strandD(20, 4, 140, 6, 20)))}</div><div id="ernte-o1">${SV(40, 150, STRAND(strandD(20, 4, 140, 6, 20)))}</div>
      <div id="ernte-bk" class="ernte-stk">${BASKET(500, 340)}</div>`,
    `      gsap.set("#ernte-ry", { svgOrigin: "115 115" }); gsap.set("#ernte-col", { svgOrigin: "60 450" });
${pop("#ernte-bk", 0, 0.85, 0.3, 0, 20)}
${pop("#ernte-sn", 0, 0.7, 0.3, -30)}
${pop("#ernte-th", 0, 0.8, 0.3)}
      tl.fromTo("#ernte-ry", { rotation: 0 }, { rotation: 90, duration: ${d}, ease: "none", immediateRender: true }, 0);
      // warm: the column climbs; the heap grows over the rim, two strands slide down outside the basket
      tl.fromTo("#ernte-col", { scaleY: 0.3 }, { scaleY: 0.85, duration: 1.0, ease: "power2.out", immediateRender: true }, 0.15);
      tl.fromTo("#ernte-hp", { scaleY: 0.45, y: 60 }, { scaleY: 1, y: 0, duration: 0.9, ease: "power2.out", immediateRender: true }, 0.2);
      tl.fromTo(["#ernte-o0", "#ernte-o1"], { y: -60, opacity: 0 }, { y: 60, opacity: 1, duration: 0.7, ease: "power1.in", immediateRender: true }, 0.8);
      tl.to("#ernte-bk", { keyframes: { scaleY: [1, 0.96, 1], scaleX: [1, 1.02, 1] }, duration: 0.25, ease: "none" }, 1.05);
${loopKF("#ernte-sn", "{ scale: [1, 1.05, 1] }", 0.35, f2(d - 0.45), 0.8)}`));
}

// ================= KAEFER: a friendly weevil (long snout, a strand in it) walks in place inside a red ring; the slash is drawn across (c07) =================
{
  const p = "kaefer";
  const [s, d] = S(p);
  const LEGS = [200, 260, 330];
  const SIGN = SV(560, 560, `<path d="${circ(280, 280, 272)}" fill="${PAPER}" stroke="${K}" stroke-width="10"/>
    <g id="${p}-bt">
      ${LEGS.map((x, i) => `<g id="${p}-lg${i}"><path d="M${x} 330 L${x - 16} 378 L${x + 6} 386" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}
      <path d="M150 334 Q150 196 280 196 Q392 196 398 334 Z" fill="#4C7BD9" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
      <path d="M276 202 Q264 270 274 332" fill="none" stroke="${K}" stroke-width="6"/>
      <path d="M190 252 Q214 222 246 216" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/>
      ${[[214, 290, 14], [320, 250, 12], [346, 300, 13]].map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="#7FA6F0"/>`).join("")}
      <path d="M430 300 Q480 300 494 344" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M430 300 Q480 300 494 344" fill="none" stroke="#3A5FB0" stroke-width="12" stroke-linecap="round"/>
      <path d="M462 304 Q468 270 490 260" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="${circ(490, 260, 8)}" fill="${K}"/>
      <path d="${circ(404, 300, 40)}" fill="#3A5FB0" stroke="${K}" stroke-width="8"/>
      <path d="${circ(412, 288, 15)}" fill="#fff" stroke="${K}" stroke-width="4"/><path d="${circ(416, 289, 7)}" fill="${K}"/><path d="${circ(418, 286, 2.5)}" fill="#fff"/>
      <path d="M392 318 Q404 328 418 318" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
      ${STRAND(strandD(494, 350, 70, 6, 16), NOODLE, 7, 13)}
    </g>
    <path d="${circ(280, 280, 228)}" fill="none" stroke="${K}" stroke-width="56"/><path d="${circ(280, 280, 228)}" fill="none" stroke="${RED}" stroke-width="38"/>
    <path id="${p}-sl0" d="M119 119 L441 441" fill="none" stroke="${K}" stroke-width="56" stroke-dasharray="456" stroke-dashoffset="456"/>
    <path id="${p}-sl1" d="M119 119 L441 441" fill="none" stroke="${RED}" stroke-width="38" stroke-dasharray="456" stroke-dashoffset="456"/>`);
  scenes.push(scene(p, "Freundlicher Ruesselkaefer, durchgestrichen", s, d,
    `#kaefer-sg{${abs(260, 790, 560, 560)}transform-origin:50% 50%;}`,
    `      <div id="kaefer-sg" class="kaefer-stk">${SIGN}</div>
${SPARKS(p, [[170, 900], [910, 1280]], 50)}`,
    `${pop("#kaefer-sg", 0, 0.85, 0.3, -8)}
${LEGS.map((x, i) => `      gsap.set("#kaefer-lg${i}", { svgOrigin: "${x} 330" });
${loopKF(`#kaefer-lg${i}`, `{ rotation: [0, ${i % 2 ? 16 : -16}, 0, ${i % 2 ? -16 : 16}, 0] }`, 0, 0.9, 0.3)}`).join("\n")}
${loopKF("#kaefer-bt", "{ y: [0, -5, 0] }", 0, 0.9, 0.15)}
      // the slash is drawn across in one stroke; the weevil stops walking
      tl.to(["#kaefer-sl0", "#kaefer-sl1"], { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, 0.55);
      tl.to("#kaefer-sg", { keyframes: { rotation: [0, -3, 3, -2, 0] }, duration: 0.35, ease: "none" }, 0.85);
${loopKF("#kaefer-sg", "{ scale: [1, 1.03, 1] }", 1.3, f2(d - 1.4), 0.5)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= SPRECHER: a faceless suit silhouette behind a desk microphone in front of a light studio wall, papers, sound arcs (c08) =================
{
  const p = "sprecher";
  const [s, d] = S(p);
  const HEAD = SV(180, 220, `<path d="${rr(66, 150, 48, 70, 16)}" fill="${SIL}"/><path d="${ell(90, 100, 74, 92)}" fill="${SIL}"/><path d="${ell(18, 108, 14, 24)}" fill="${SIL}"/><path d="${ell(162, 108, 14, 24)}" fill="${SIL}"/>`);
  const TORSO = SV(480, 300, `<path d="M16 300 Q24 74 240 66 Q456 74 464 300 Z" fill="#26305C" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M196 70 L240 190 L284 70 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M230 92 L250 92 L262 214 L240 238 L218 214 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M196 70 L170 160 L226 150 M284 70 L310 160 L254 150" fill="none" stroke="#3E4A80" stroke-width="10" stroke-linejoin="round"/>`);
  const DESK = SV(780, 200, `<path d="${rr(30, 36, 720, 164, 16)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="M80 80 H700 M80 130 H700" stroke="${WOODD}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    <path d="${rr(0, 0, 780, 48, 18)}" fill="${WOODL}" stroke="${K}" stroke-width="8"/>`);
  const DMIC = SV(140, 200, `<path d="${ell(70, 186, 52, 14)}" fill="#5A5F7A" stroke="${K}" stroke-width="6"/><path d="${rr(62, 90, 16, 96, 6)}" fill="${CHROMED}" stroke="${K}" stroke-width="5"/>
    <path d="${rr(36, 6, 68, 100, 34)}" fill="${CHROME}" stroke="${K}" stroke-width="7"/><path d="M52 30 H88 M50 50 H90 M50 70 H90 M54 88 H86" stroke="#7A82A8" stroke-width="5" stroke-linecap="round"/>`);
  const PAPERS = SV(220, 70, `<path d="M10 40 L180 18 L196 54 L24 66 Z" fill="${PAPER}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M30 20 L200 8 L208 44 L36 52 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M56 26 H160 M58 36 H140" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
  const ARC = (id, flip) => SV(90, 160, [0, 1].map((i) => `<path id="${id}${i}" d="M${70 - i * 30} ${30 - i * 14} Q${30 - i * 34} 80 ${70 - i * 30} ${130 + i * 14}" fill="none" stroke="${YEL}" stroke-width="10" stroke-linecap="round"/>`).join(""), flip ? ` style="transform:scaleX(-1)"` : "");
  scenes.push(scene(p, "Anzug-Silhouette ohne Gesicht am Tischmikrofon", s, d,
    `#sprecher-wl{${abs(150, 760, 780, 540)}background:#D7DDF4;border:8px solid ${K};border-radius:40px;}
     #sprecher-hd{${abs(450, 800, 180, 220)}transform-origin:50% 95%;}
     #sprecher-to{${abs(300, 950, 480, 300)}}
     #sprecher-dk{${abs(150, 1210, 780, 200)}}
     #sprecher-mi{${abs(470, 1030, 140, 200)}transform-origin:50% 100%;}
     #sprecher-pp{${abs(210, 1150, 220, 70)}transform-origin:50% 100%;}
     #sprecher-a0{${abs(370, 1020, 90, 160)}} #sprecher-a1{${abs(620, 1020, 90, 160)}}`,
    `      <div id="sprecher-wl" class="sprecher-stk"></div>
      <div id="sprecher-to">${TORSO}</div>
      <div id="sprecher-hd">${HEAD}</div>
      <div id="sprecher-dk" class="sprecher-stk">${DESK}</div>
      <div id="sprecher-pp">${PAPERS}</div>
      <div id="sprecher-a0">${ARC("sprecher-al", false)}</div><div id="sprecher-a1">${ARC("sprecher-ar", true)}</div>
      <div id="sprecher-mi">${DMIC}</div>`,
    `${pop("#sprecher-wl", 0, 0.94, 0.25)}
${pop("#sprecher-hd", 0, 0.85, 0.3, 0, 20)}
${pop("#sprecher-mi", 0, 0.8, 0.3)}
      // he speaks calmly: small nods, the arcs at the microphone pulse, the papers shift once
${loopKF("#sprecher-hd", "{ rotation: [0, 3, 0, -2, 0], y: [0, 3, 0, 2, 0] }", 0.3, f2(d - 0.4), 0.9)}
${["al", "ar"].map((sd) => [0, 1].map((i) => loopKF(`#sprecher-${sd}${i}`, "{ opacity: [0.15, 1, 0.15] }", f2(0.15 + i * 0.12), f2(d - 0.3 - i * 0.12), 0.5)).join("\n")).join("\n")}
      tl.to("#sprecher-pp", { keyframes: { rotation: [0, -4, 0], x: [0, 10, 0] }, duration: 0.5, ease: "sine.inOut" }, 1.1);`));
}

// ================= ZUSCHAUER: the plate "≈ 8 Mio." (appears whole) above six little TVs that show the tree (c09) =================
{
  const p = "zuschauer";
  const [s, d] = S(p);
  const MINITV = (id) => SV(230, 210, `<path d="M115 34 L80 6 M115 34 L156 2" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
    <path d="${rr(6, 30, 218, 170, 30)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(22, 46, 140, 136, 28)}" fill="#CFCFCF" stroke="${K}" stroke-width="6"/>
    <defs><clipPath id="${id}-cl"><path d="${rr(22, 46, 140, 136, 28)}"/></clipPath></defs>
    <g id="${id}-sc" clip-path="url(#${id}-cl)"><path d="${rr(22, 46, 140, 136, 28)}" fill="#BFE3F2"/><path d="M22 150 Q92 136 162 152 V182 H22 Z" fill="#8CCB6E"/>
    <g transform="translate(92 128) scale(0.36) translate(-252 -300)">${TREEG(id + "-tr", false)}${TVSTR.map(([x, y, l]) => STRAND(strandD(x, y, l, 7, 22), NOODLE, 9, 17)).join("")}</g></g>
    <path d="${rr(22, 46, 140, 136, 28)}" fill="none" stroke="#FFB547" stroke-width="5" opacity=".7"/>
    <path d="${circ(192, 86, 14)}" fill="#EADCC0" stroke="${K}" stroke-width="5"/><path d="${circ(192, 136, 14)}" fill="#EADCC0" stroke="${K}" stroke-width="5"/>`);
  const POS = [[150, 840], [425, 840], [700, 840], [150, 1110], [425, 1110], [700, 1110]];
  scenes.push(scene(p, "Schild ca. 8 Mio., viele kleine Fernseher", s, d,
    POS.map(([x, y], i) => `#zuschauer-t${i}{${abs(x, y, 230, 210)}transform-origin:50% 100%;}`).join("\n     ") + `
     #zuschauer-pl{transform-origin:50% 50%;}`,
    `${plate("zuschauer-pl", 290, 640, 500, 150, "≈&nbsp;8&nbsp;Mio.", 110, `background:${BLUE};`, "#fff")}
${POS.map((_, i) => `      <div id="zuschauer-t${i}" class="zuschauer-stk">${MINITV(`zuschauer-t${i}`)}</div>`).join("\n")}`,
    `${pop("#zuschauer-t0", 0, 0.8, 0.25)}
${pop("#zuschauer-t1", 0, 0.8, 0.25)}
${popWhole("#zuschauer-pl", 0.1)}
${[2, 3, 4, 5].map((i) => popWhole(`#zuschauer-t${i}`, f2(0.15 + (i - 2) * 0.12))).join("\n")}
${POS.map((_, i) => loopKF(`#zuschauer-t${i}`, "{ y: [0, -6, 0] }", f2(0.7 + (i % 3) * 0.08), f2(d - 0.8 - (i % 3) * 0.08), 0.5)).join("\n")}
${loopKF("#zuschauer-pl", "{ scale: [1, 1.04, 1] }", 0.5, f2(d - 0.6), 0.7)}`));
}

// ================= TELEFON: three old desk telephones ring - the handsets jump, the bodies shake, ring arcs pulse (c10) =================
{
  const p = "telefon";
  const [s, d] = S(p);
  const PHONE = (id, col) => SV(300, 260, `<path d="M40 244 L66 124 Q150 98 234 124 L260 244 Z" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M80 136 Q150 118 220 136" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
    <path d="${circ(150, 186, 46)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = (-200 + i * 30) * Math.PI / 180; return `<path d="${circ(150 + 30 * Math.cos(a), 186 + 30 * Math.sin(a), 7)}" fill="${K}"/>`; }).join("")}
    <path d="${circ(150, 186, 11)}" fill="${col}" stroke="${K}" stroke-width="4"/>
    <path d="M90 118 V96 M210 118 V96" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
    <path d="M44 236 a10 10 0 1 1 -6 -14 a10 10 0 1 1 -2 -16 a10 10 0 1 1 0 -16 a10 10 0 1 1 2 -16 a10 10 0 1 1 4 -16 a10 10 0 1 1 6 -14" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <g id="${id}-hs"><path d="${rr(64, 62, 172, 28, 14)}" fill="${col}" stroke="${K}" stroke-width="7"/>
      <path d="${ell(64, 90, 36, 22)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="${ell(236, 90, 36, 22)}" fill="${col}" stroke="${K}" stroke-width="7"/></g>
    <g id="${id}-r"><path d="M22 60 Q6 90 22 120 M268 50 Q284 80 268 110 M6 46 Q-14 90 6 134 M284 36 Q304 80 284 124" fill="none" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/></g>`);
  const PH = [["telefon-p0", 360, 840, 360, 312, RED], ["telefon-p1", 140, 1110, 260, 225, MINT], ["telefon-p2", 680, 1110, 260, 225, SEA]];
  scenes.push(scene(p, "Alte Telefone klingeln", s, d,
    PH.map(([id, x, y, w, h]) => `#${id}{${abs(x, y, w, h)}transform-origin:50% 100%;}`).join("\n     "),
    PH.map(([id, , , , , c]) => `      <div id="${id}" class="telefon-stk">${PHONE(id, c)}</div>`).join("\n"),
    `${pop("#telefon-p0", 0, 0.8, 0.3, 0, 20)}
${pop("#telefon-p1", 0, 0.8, 0.3)}
${pop("#telefon-p2", 0, 0.8, 0.3)}
${PH.map(([id], i) => `      gsap.set("#${id}-r", { opacity: 0 });
${loopKF(`#${id}-hs`, "{ y: [0, -22, 0, -14, 0] }", f2(0.15 + i * 0.12), f2(d - 0.3 - i * 0.12), 0.36)}
${loopKF(`#${id}`, "{ rotation: [0, -3, 0, 3, 0] }", f2(0.15 + i * 0.12), f2(d - 0.3 - i * 0.12), 0.36)}
${loopKF(`#${id}-r`, "{ opacity: [0.2, 1, 0.2] }", f2(0.15 + i * 0.12), f2(d - 0.3 - i * 0.12), 0.36)}`).join("\n")}`));
}

// ================= FRAGEN: three speech bubbles, each with a little spaghetti tree and a question badge (c11) =================
{
  const p = "fragen";
  const [s, d] = S(p);
  const BUB = (id, flip) => SV(340, 290, `<path d="${flip ? "M260 212 L282 276 L212 214" : "M80 212 L58 276 L128 214"}" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${rr(8, 8, 324, 210, 64)}" fill="#fff" stroke="${K}" stroke-width="8"/><path d="${flip ? "M214 206 H258" : "M82 206 H126"}" stroke="#fff" stroke-width="10"/>
    <svg x="34" y="24" width="150" height="180" viewBox="0 0 200 220">${MINITREE(`${id}-st`).slice(MINITREE(`${id}-st`).indexOf(">") + 1, -6)}</svg>
    <svg x="200" y="52" width="110" height="110" viewBox="0 0 130 130">${QBADGE.slice(QBADGE.indexOf(">") + 1, -6)}</svg>`);
  const BP = [["fragen-b0", 120, 770, false], ["fragen-b1", 620, 830, true], ["fragen-b2", 370, 1100, false]];
  scenes.push(scene(p, "Sprechblasen mit Baum-Symbol", s, d,
    BP.map(([id, x, y, f]) => `#${id}{${abs(x, y, 340, 290)}transform-origin:${f ? "80%" : "20%"} 95%;}`).join("\n     "),
    BP.map(([id, , , f]) => `      <div id="${id}" class="fragen-stk">${BUB(id, f)}</div>`).join("\n"),
    `${pop("#fragen-b0", 0, 0.8, 0.3, 0, 20)}
${popWhole("#fragen-b1", 0.3)}
${popWhole("#fragen-b2", 0.6)}
${BP.map(([id], i) => loopKF(`#${id}`, "{ y: [0, -10, 0] }", f2(0.35 + i * 0.3), f2(d - 0.45 - i * 0.3), 0.6)).join("\n")}`));
}

// ================= DATUM: the TV again, a magnifier sweeps over the picture, a question badge bounces (c12) =================
{
  const p = "datum";
  const [s, d] = S(p);
  const LUPE = SV(230, 230, `<path d="M150 150 L208 208" stroke="${K}" stroke-width="36" stroke-linecap="round"/><path d="M150 150 L208 208" stroke="${WOODD}" stroke-width="22" stroke-linecap="round"/>
    <path d="${circ(92, 92, 72)}" fill="#DDF0FF" fill-opacity=".35" stroke="${K}" stroke-width="14"/><path d="${circ(92, 92, 72)}" fill="none" stroke="${CHROME}" stroke-width="6"/>
    <path d="M52 70 Q64 44 92 40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`);
  scenes.push(scene(p, "TV mit Lupe und Fragezeichen", s, d,
    `${hookCss(p)}
     #datum-lp{${abs(290, 930, 230, 230)}transform-origin:40% 40%;}
     #datum-qb{${abs(760, 780, 130, 130)}transform-origin:50% 50%;}`,
    `      <div id="datum-tv" class="datum-stk">${TV(p, TVPIC(p))}</div>
      <div id="datum-lp">${LUPE}</div>
      <div id="datum-qb" class="datum-stk">${QBADGE}</div>`,
    `${hookSet(p)}
${pop("#datum-tv", 0, 0.94, 0.25)}
${pop("#datum-lp", 0, 0.7, 0.3, -20)}
      tl.fromTo("#datum-lp", { x: 0, y: 0 }, { keyframes: { x: [0, 160, 260, 120, 0], y: [0, -40, 40, 70, 0] }, duration: ${f2(d - 0.15)}, ease: "sine.inOut", immediateRender: true }, 0.05);
${popWhole("#datum-qb", 0.3, -30)}
${loopKF("#datum-qb", "{ y: [0, 12, 0] }", 0.6, f2(d - 0.7), 0.6)}
${sway(p, 0.1, f2(d - 0.2))}`));
}

// ================= APRIL (punchline): a calendar sheet "1. APRIL" slams in on turning rays, wobbles, sparkles (c13) =================
{
  const p = "april";
  const [s, d] = S(p);
  const RAYS = SV(780, 780, `<defs><clipPath id="${p}-rc"><path d="${circ(390, 390, 388)}"/></clipPath></defs>
    <g clip-path="url(#${p}-rc)"><g id="${p}-ry">${Array.from({ length: 12 }, (_, i) => `<path d="M390 390 L${f1(390 + 600 * Math.cos((i * 30 - 6) * Math.PI / 180))} ${f1(390 + 600 * Math.sin((i * 30 - 6) * Math.PI / 180))} L${f1(390 + 600 * Math.cos((i * 30 + 6) * Math.PI / 180))} ${f1(390 + 600 * Math.sin((i * 30 + 6) * Math.PI / 180))} Z" fill="${YEL}" opacity=".22"/>`).join("")}</g></g>`);
  const RINGS = SV(420, 60, [70, 210, 350].map((x) => `<path d="${rr(x - 14, 4, 28, 56, 14)}" fill="${CHROME}" stroke="${K}" stroke-width="7"/>`).join(""));
  scenes.push(scene(p, "Kalenderblatt 1. APRIL", s, d,
    `#april-rs{${abs(150, 620, 780, 780)}}
     #april-cal{${abs(290, 650, 500, 530)}transform-origin:50% 0%;}
     #april-sz{transform-origin:50% 50%;}
     #april-rg{${abs(40, 0, 420, 60)}z-index:2;}`,
    `      <div id="april-rs">${RAYS}</div>
      <div id="april-cal">
${plate("april-bd", 0, 172, 500, 350, "1.", 170, `background:${PAPER};`)}
${plate("april-hd", 0, 30, 500, 150, "APRIL", 104, `background:${RED};`, "#fff")}
        <div id="april-rg">${RINGS}</div>
      </div>
${plate("april-sz", 220, 1210, 640, 120, "APRILSCHERZ!", 80, `background:${YEL};`)}
${SPARKS(p, [[200, 760], [880, 800], [190, 1300], [890, 1320]], 56)}`,
    `      gsap.set("#april-ry", { svgOrigin: "390 390" });
      tl.fromTo("#april-ry", { rotation: 0 }, { rotation: 40, duration: ${d}, ease: "none", immediateRender: true }, 0);
${pop("#april-cal", 0, 0.85, 0.3, 0, -60)}
      // the wobble of the punchline
      tl.to("#april-cal", { keyframes: { rotation: [0, -4, 4, -3, 2, 0] }, duration: 0.5, ease: "none" }, 0.35);
${loopKF("#april-cal", "{ y: [0, -8, 0] }", 0.9, f2(d - 1.0), 0.6)}
      // the sticker APRILSCHERZ! appears as a whole under the sheet
${popWhole("#april-sz", 0.35, -6)}
${loopKF("#april-sz", "{ scale: [1, 1.04, 1] }", 0.85, f2(d - 0.95), 0.6)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= DOSE: an unbranded tomato can (only a tomato on the label) wobbles, two tomatoes roll in (c14) =================
const CANLABEL = `<path d="M20 140 V320 A150 34 0 0 0 320 320 V140 A150 34 0 0 1 20 140 Z" fill="${TOMATO}" stroke="${K}" stroke-width="6"/>
    <path d="${circ(170, 248, 58)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/><path d="${circ(170, 254, 40)}" fill="${TOMATO}" stroke="${K}" stroke-width="6"/>
    <path d="M150 214 L170 226 L190 214 L182 232 L170 228 L158 232 Z" fill="${GREEN}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M150 244 Q156 232 168 230" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
const TOM = SV(120, 120, `<path d="${circ(60, 66, 50)}" fill="${TOMATO}" stroke="${K}" stroke-width="7"/><path d="M38 46 Q46 32 62 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>
  <path d="M40 18 L60 30 L80 18 L72 38 L60 34 L48 38 Z" fill="${GREEN}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
{
  const p = "dose";
  const [s, d] = S(p);
  const CAN = SV(340, 460, `<path d="M20 50 V410 A150 34 0 0 0 320 410 V50 Z" fill="${CHROME}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M20 90 A150 34 0 0 0 320 90 M20 380 A150 34 0 0 0 320 380" fill="none" stroke="${CHROMED}" stroke-width="6"/>
    ${CANLABEL}
    <path d="${ell(170, 50, 150, 34)}" fill="${CHROME}" stroke="${K}" stroke-width="8"/><path d="${ell(170, 50, 124, 24)}" fill="none" stroke="${CHROMED}" stroke-width="6"/>
    <path d="M40 120 V360" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".4"/>`);
  scenes.push(scene(p, "Dose Tomatensosse ohne Marke", s, d,
    `#dose-cn{${abs(370, 820, 340, 460)}transform-origin:50% 100%;}
     #dose-t0{${abs(190, 1190, 120, 120)}transform-origin:50% 55%;} #dose-t1{${abs(770, 1200, 110, 110)}transform-origin:50% 55%;}`,
    `      <div id="dose-cn" class="dose-stk">${CAN}</div>
      <div id="dose-t0" class="dose-stk">${TOM}</div><div id="dose-t1" class="dose-stk">${TOM}</div>
${SPARKS(p, [[200, 880], [880, 900]], 50)}`,
    `${pop("#dose-cn", 0, 0.85, 0.3, 0, 26)}
      tl.fromTo("#dose-t0", { x: -40, rotation: -120 }, { x: 0, rotation: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#dose-t1", { x: 40, rotation: 120 }, { x: 0, rotation: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.1);
${loopKF("#dose-cn", "{ rotation: [0, -3, 0, 3, 0] }", 0.4, f2(d - 0.5), 0.8)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= NUDEL: the can is open (lid bent back, red sauce); ONE noodle drops in, a splash, then hopeful sparkles (c15) =================
{
  const p = "nudel";
  const [s, d] = S(p);
  const BACK = SV(340, 460, `<g transform="rotate(-28 70 40)"><path d="${ell(150, -10, 130, 30)}" fill="${CHROME}" stroke="${K}" stroke-width="7"/><path d="${ell(150, -10, 104, 20)}" fill="none" stroke="${CHROMED}" stroke-width="5"/></g>
    <path d="${ell(170, 50, 150, 34)}" fill="${CHROMED}" stroke="${K}" stroke-width="8"/><path d="${ell(170, 56, 134, 26)}" fill="${TOMATO}"/><path d="M92 52 Q120 40 150 42" fill="none" stroke="#FF8A70" stroke-width="7" stroke-linecap="round"/>`);
  const FRONT = SV(340, 460, `<path d="M20 50 A150 34 0 0 0 320 50 V410 A150 34 0 0 1 20 410 Z" fill="${CHROME}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M20 380 A150 34 0 0 0 320 380" fill="none" stroke="${CHROMED}" stroke-width="6"/>${CANLABEL}
    <path d="M40 120 V360" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".4"/>`);
  const DROPS = [[-110, -90], [-50, -130], [20, -150], [80, -120], [130, -80]];
  scenes.push(scene(p, "Eine Nudel faellt in die offene Dose", s, d,
    `#nudel-bk, #nudel-fr{${abs(370, 940, 340, 460)}transform-origin:50% 100%;}
     #nudel-nd{${abs(505, 690, 70, 230)}}
     ${DROPS.map((_, i) => `#nudel-d${i}{${abs(526, 966, 28, 28)}}`).join("\n     ")}`,
    `      <div id="nudel-bk" class="nudel-stk">${BACK}</div>
      <div id="nudel-nd">${SV(70, 230, STRAND(strandD(35, 6, 216, 9, 26), NOODLE, 11, 18))}</div>
      <div id="nudel-fr" class="nudel-stk">${FRONT}</div>
${DROPS.map((_, i) => `      <div id="nudel-d${i}">${SV(28, 28, `<path d="${circ(14, 14, 11)}" fill="${TOMATO}" stroke="${K}" stroke-width="5"/>`)}</div>`).join("\n")}
${SPARKS(p, [[210, 1000], [870, 960], [200, 1300], [880, 1310]], 54)}`,
    `${pop("#nudel-bk", 0, 0.85, 0.3, 0, 24)}
${pop("#nudel-fr", 0, 0.85, 0.3, 0, 24)}
      // the noodle is in sight at the cut and drops into the sauce (hidden behind the front of the can)
      tl.fromTo("#nudel-nd", { y: 0, rotation: -8 }, { y: 380, rotation: 0, duration: 0.6, ease: "power2.in", immediateRender: true }, 0.1);
${DROPS.map(([x, y], i) => `      tl.fromTo("#nudel-d${i}", { x: 0, y: 0, opacity: 0, scale: 0.5 }, { keyframes: { x: [0, ${x * 0.6}, ${x}], y: [0, ${y}, ${y + 120}], opacity: [1, 1, 0], scale: [0.6, 1, 0.8] }, duration: 0.5, ease: "none", immediateRender: true }, 0.68);`).join("\n")}
      tl.to(["#nudel-bk", "#nudel-fr"], { keyframes: { scaleY: [1, 0.95, 1], scaleX: [1, 1.03, 1] }, duration: 0.25, ease: "none" }, 0.68);
      // ... and hope: sparkles appear one after the other and twinkle
${[0, 1, 2, 3].map((i) => popWhole(`#nudel-s${i}`, f2(0.95 + i * 0.12))).join("\n")}
${[0, 1, 2, 3].map((i) => loopKF(`#nudel-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", f2(1.25 + i * 0.12), f2(d - 1.35 - i * 0.12), 0.6)).join("\n")}`));
}

// ================= FRAGE + loop: a big comment bubble with a question mark and typing dots; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const BUBBLE = SV(700, 480, `<path d="M140 380 L104 466 L236 384" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="${rr(10, 10, 680, 380, 80)}" fill="#fff" stroke="${K}" stroke-width="9"/><path d="M146 378 H230" stroke="#fff" stroke-width="12"/>
    <g id="${p}-qm"><path d="M290 150 C290 70 410 66 410 140 C410 190 350 196 350 246" fill="none" stroke="${K}" stroke-width="58" stroke-linecap="round"/>
    <path d="M290 150 C290 70 410 66 410 140 C410 190 350 196 350 246" fill="none" stroke="${YEL}" stroke-width="34" stroke-linecap="round"/>
    <path d="${circ(350, 318, 30)}" fill="${YEL}" stroke="${K}" stroke-width="10"/></g>`);
  const DOTS = SV(200, 60, [0, 1, 2].map((i) => `<path id="${p}-d${i}" d="${circ(30 + i * 70, 30, 20)}" fill="${INK}" stroke="${K}" stroke-width="6"/>`).join(""));
  const hookIds = [`#${p}-tv`, ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-bb", "#frage-dt"];
  scenes.push(scene(p, "Kommentar-Blase mit Fragezeichen, Loop", s, d, hookCss(p) + `
     #frage-bb{${abs(190, 790, 700, 480)}transform-origin:30% 100%;}
     #frage-dt{${abs(650, 1080, 200, 60)}}`,
    hookBody(p) + `
      <div id="frage-bb" class="frage-stk">${BUBBLE}</div>
      <div id="frage-dt">${DOTS}</div>`,
    `${hookSet(p)}
      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frage-qm", { svgOrigin: "350 200" });
${pop("#frage-bb", 0, 0.85, 0.3, 0, 24)}
${loopKF("#frage-qm", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(LOOP - 0.35), 1.2)}
${[0, 1, 2].map((i) => `      gsap.set("#frage-d${i}", { svgOrigin: "${30 + i * 70} 30" });
${loopKF(`#frage-d${i}`, "{ y: [0, -14, 0, 0], opacity: [0.5, 1, 0.5, 0.5] }", f2(0.2 + i * 0.12), f2(LOOP - 0.25 - i * 0.12), 0.7)}`).join("\n")}
      // loop (${LOOP}): hard switch in one frame - bubble gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night-blue living-room wall with a faint 1950s diamond wallpaper (a few diamonds glow in whole periods,
// loop-seamless) and a wooden floor where Klotz stands =================
{
  const RS = mulberry32(22);
  const DI = [];
  for (let r = 0; r < 12; r++) for (let c = 0; c < 8; c++) DI.push([c * 150 + (r % 2 ? 75 : 0), 60 + r * 130]);
  const TW = DI.filter(() => RS() < 0.12).slice(0, 8);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-wall { position: absolute; inset: 0; background: linear-gradient(180deg, #0D1430 0%, #17204A 60%, #222C62 100%); }
    #bg-pt, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-wall"></div>
    <svg id="bg-pt" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="${DI.map(([x, y]) => `M${x} ${y - 22} L${x + 16} ${y} L${x} ${y + 22} L${x - 16} ${y} Z`).join(" ")}" fill="none" stroke="#2A3672" stroke-width="3" opacity=".7"/>
${TW.map(([x, y], i) => `      <path id="bg-t${i}" d="M${x} ${y - 14} L${x + 10} ${y} L${x} ${y + 14} L${x - 10} ${y} Z" fill="#3B4A92" opacity=".5"/>`).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1572 H1080 V1600 H0 Z" fill="#3A2A22"/><path d="M0 1600 H1080 V1920 H0 Z" fill="#5A3A26"/>
      <path d="M0 1572 H1080" stroke="#7A5236" stroke-width="5"/>
      <path d="M0 1680 H1080 M0 1770 H1080 M0 1860 H1080" stroke="#45291A" stroke-width="5"/>
      <path d="M220 1600 V1680 M640 1600 V1680 M420 1680 V1770 M900 1680 V1770 M140 1770 V1860 M580 1770 V1860 M340 1860 V1920 M820 1860 V1920" stroke="#45291A" stroke-width="5"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // a few wallpaper diamonds glow softly: whole periods over the film, so the last frame leads straight back into frame 0
${TW.map((_, i) => `      tl.fromTo("#bg-t${i}", { opacity: 0.5 }, { opacity: 0.1, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// "^a|B" one word with a plain part a and a keyword part B (a compound like "Spaghetti-KÄFER" stays one unbroken word).
// "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption word (not in the 6-word limit),
// but its words count for the reading time.
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// Against orphans, over-wide lines (> 920 px) and > 6 words (each change keeps the meaning):
// "So zeigte es / das Fernsehen.", "Die BBC, in einer Nachrichtensendung." -> "Gezeigt hat es / eine BBC-Sendung." ("Nachrichtensendung." alone is
// > 920 px and an orphan; "In einer / BBC-Sendung." would leave "BBC-Sendung." alone in the last line), "Eine Familie / in der Schweiz …", "erntet Spaghetti / von Bäumen.", "Dank mildem Winter: eine Rekordernte." ->
// "Milder Winter, / also Rekordernte." ("Dank mildem Winter:" is > 920 px), "Und kein Spaghetti-KÄFER mehr." -> "Und der / Spaghetti-KÄFER /
// ist weg." (the compound stays whole; "mehr." alone would be an orphan), "Gesprochen von einem seriösen Reporter." -> "Ein seriöser /
// Reporter spricht." ("Gesprochen von einem" is > 920 px), "Rund 8 Millionen / sehen zu.", "Danach klingeln / die TELEFONE.",
// "Leute fragen: Wo kriege ich so einen Baum?" (8 words) -> "Wo gibt’s so / einen BAUM?", "Das Datum / der Sendung?", "Der 1. APRIL." (one line),
// "Angeblich riet / die BBC:", "Nudel in Tomatensoße – und hoffen." -> "Nudel in / Tomatensoße. / Und hoffen.",
// "Wärst du drauf reingefallen?" -> "Hättest DU / das geglaubt?" ("reingefallen?" alone would be an orphan, "drauf reingefallen?" > 920 px).
// Punchline "APRIL." at PT px: the largest type in the film (keywords 140, calendar "1." 170, badge 80); "Der 1. APRIL." stays <= 920 px.
const HOOKW = ["#1957", "/", "Spaghetti", "wachsen", "/", "auf", "*BÄUMEN?!"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["So", "zeigte", "es", "/", "das", "Fernsehen."] },
  { id: "c03", words: ["Gezeigt", "hat", "es", "/", "eine", "BBC-Sendung."] },
  { id: "c04", words: ["Eine", "Familie", "/", "in", "der", "Schweiz …"] },
  { id: "c05", words: ["erntet", "Spaghetti", "/", "von", "Bäumen."] },
  { id: "c06", words: ["Milder", "Winter,", "/", "also", "Rekordernte."] },
  { id: "c07", words: ["Und", "der", "/", "^Spaghetti-|KÄFER", "/", "ist", "weg."], shake: true },
  { id: "c08", words: ["Ein", "seriöser", "/", "Reporter", "spricht."] },
  { id: "c09", words: ["Rund", "8", "Millionen", "/", "sehen", "zu."] },
  { id: "c10", words: ["Danach", "klingeln", "/", "die", "*TELEFONE."], shake: true },
  { id: "c11", words: ["Wo", "gibt’s", "so", "/", "einen", "*BAUM?"] },
  { id: "c12", words: ["Das", "Datum", "/", "der", "Sendung?"] },
  { id: "c13", words: ["Der", "1.", "!APRIL."], shake: "y" },
  { id: "c14", words: ["Angeblich", "riet", "/", "die", "BBC:"] },
  { id: "c15", words: ["Nudel", "in", "/", "Tomatensoße.", "/", "Und", "hoffen."] },
  { id: "c16", words: ["Hättest", "*DU", "/", "das", "geglaubt?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut (0.067 s), so no cut shows a moment entirely without text
const LEAD = 0.067;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#^".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr">${esc(w.slice(1))}</span>`;
    if (k === "^") { const [a, b] = w.slice(1).split("|"); return `<span id="${c.id}-o${i}" class="w"><span id="${c.id}-w${i}" class="g">${esc(a)}<span class="kwi">${esc(b)}</span></span></span>`; }
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${esc(k ? w.slice(1) : w)}</span></span>`;
  });
  const inner = spans.join(" ").replace(/ <br\/> /g, "<br/>");
  const cs = c.still || c.loop ? c.s : f2(c.s - LEAD), cd = f2(c.e - cs);
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${cs}" data-duration="${cd}" data-track-index="${track}" data-layout-allow-overlap>${inner}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") { // the date badge appears as a whole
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
    const at = f2(c.s - LEAD + 0.02 + n * STG);
    n++;
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      // the punchline only jumps (y), no sideways shake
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
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.01);
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 180); // punchline size: the largest type in the film
const BODY = +(process.env.BODY || 88);
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: ${BODY}px; line-height: 1.12; color: #fff; letter-spacing: 0.015em; word-spacing: 0; }
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .g { display: inline-block; }
    .kw, .kwi { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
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

// ================= Klotz (rig from Folge 1-21 at his usual place; gag: a noodle in a flower pot, watered, nothing grows, eaten) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40, aL: 15 },
  lean:       { eye: 1.1, ps: 1.1, px: -10, py: -6, bL: -20, bR: -20, tL: 0, tR: 0, mx: 0.4, my: 0.4, g: 0, aR: -25, aL: 25 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // holds the noodle up in his left hand (screen left, towards the pot)
  hold:       { eye: 1.08, ps: 1.05, px: -14, py: 6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aR: -30, aL: 130 },
  // holds the watering can over the pot
  water:      { eye: 1.06, ps: 1.0, px: -16, py: 10, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.7, aR: -30, aL: 150 },
  // looks into the pot: nothing grows
  lookpot:    { eye: 1.08, ps: 0.9, px: -16, py: 12, bL: -10, bR: -18, tL: 0, tR: 0, mx: 0.4, my: 0.3, g: 0, aR: -30, aL: 20 },
  // shrugs: both hands up and out, brows up
  shrug:      { eye: 1.06, ps: 0.9, px: 0, py: -4, bL: -24, bR: -24, tL: 6, tR: 6, mx: 0.45, my: 0.2, g: 0, aR: -50, aL: 50 },
  // grabs the noodle, mouth open
  grab:       { eye: 1.1, ps: 1.0, px: -12, py: 8, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0.8, my: 0.9, g: 0, aR: -30, aL: 125 },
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
// the props: a terracotta flower pot (soil inside the rim, a dirt puff), ONE noodle, a little green watering can with falling drops
const KPOT = `<svg viewBox="0 0 140 125" width="100%" height="100%" overflow="visible">
  <path d="M16 30 H124 L110 120 H30 Z" fill="${TERRA}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M30 44 L38 108" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>
  <path d="${rr(4, 2, 132, 32, 12)}" fill="${TERRA}" stroke="${K}" stroke-width="7"/>
  <path d="${ell(70, 12, 54, 8)}" fill="#5A3420"/>
  <g id="k-dirt" opacity="0">${[[34, -6, 6], [52, -16, 5], [88, -14, 6], [106, -4, 5]].map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="#7A4A2A" stroke="${K}" stroke-width="3"/>`).join("")}</g>
</svg>`;
const KNOODLE = SV(60, 130, STRAND(strandD(30, 8, 116, 6, 22), "#FFD23F", 13, 21));
const KCAN = SV(190, 115, `<path d="M98 44 Q122 0 152 44" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M98 44 Q122 0 152 44" fill="none" stroke="${GREEND}" stroke-width="6" stroke-linecap="round"/>
  <path d="M86 92 L26 52" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M86 92 L26 52" stroke="${GREEN}" stroke-width="10" stroke-linecap="round"/>
  <path d="${ell(20, 48, 12, 17)}" transform="rotate(-34 20 48)" fill="${GREEND}" stroke="${K}" stroke-width="5"/>
  <path d="M82 40 H166 L158 110 H90 Z" fill="${GREEN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M96 52 L100 98" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/>`);
const KDROP = SV(18, 24, `<path d="M9 1 Q17 13 15 17 Q12 23 9 23 Q6 23 3 17 Q1 13 9 1 Z" fill="${SEA}" stroke="${K}" stroke-width="3"/>`);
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

// eyes always open: no mood closes the lids.
const LOOPK = C.c17[0];
const POT_T = f2(C.c05[0] + 0.15);           // the pot appears, Klotz holds up ONE noodle
const PLANT_T = f2(C.c05[0] + 0.8);          // he plants it
const PLANT_END = f2(PLANT_T + 0.5);
const WATER_T = f2(C.c15[0] + 0.2);          // he waters it with a little can
const WATER_END = f2(C.c15[0] + 2.35);
const EAT_T = f2(C.c16[0] + 1.1);            // nothing grew: shrug, then he eats the noodle
const SHRUG_T = f2(C.c16[0] + 0.5);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "hold"], [C.c06[0], "happy"], [C.c07[0], "surprised"],
  [C.c08[0], "look"], [C.c09[0], "impressed"], [C.c10[0], "nervous"], [C.c11[0], "curious"], [C.c12[0], "lean"], [C.c13[0], "shock"],
  [C.c14[0], "look"], [C.c15[0], "water"], [C.c16[0], "lookpot"], [SHRUG_T, "shrug"], [EAT_T, "grab"], [f2(EAT_T + 0.85), "happy"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { POT_T, PLANT_T, WATER_T, EAT_T, LOOPK, EXEMPT: { "k-noodle": [[POT_T, PLANT_END], [EAT_T, LOOPK]], "k-can": [[WATER_T, WATER_END]] } };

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
      gsap.set(["#k-pot", "#k-noodle", "#k-can"], { opacity: 0 });
      gsap.set("#k-noodle", { transformOrigin: "50% 0%" }); gsap.set("#k-pot", { transformOrigin: "50% 100%" }); gsap.set("#k-canb", { transformOrigin: "75% 35%" });
      gsap.set("#k-dirt", { svgOrigin: "70 10" });
      gsap.set(["#k-dr0", "#k-dr1", "#k-dr2", "#k-dr3"], { opacity: 0 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 70)}, ease: "sine.inOut", yoyo: true, repeat: 69 }, 0);
      // hook: shocked jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
}
kJs += `      // GAG 1 (${POT_T}): a flower pot appears next to him, he holds up ONE noodle and plants it (${PLANT_T})
      tl.fromTo("#k-pot", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${POT_T});
      tl.set("#k-noodle", { x: 85, y: 25, rotation: 20 }, ${POT_T});
      tl.fromTo("#k-noodle", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${POT_T});
      tl.to("#k-noodle", { keyframes: { x: [85, 45, 0], y: [25, -30, 0], rotation: [20, 8, 0] }, duration: 0.45, ease: "none" }, ${PLANT_T});
      tl.to("#k-pot", { keyframes: { scaleY: [1, 0.92, 1], scaleX: [1, 1.05, 1] }, duration: 0.25, ease: "none" }, ${f2(PLANT_T + 0.45)});
      tl.fromTo("#k-dirt", { opacity: 0, y: 0 }, { keyframes: { opacity: [1, 1, 0], y: [0, -14, 0] }, duration: 0.4, ease: "none", immediateRender: false }, ${f2(PLANT_T + 0.45)});
      // GAG 2 (${WATER_T}): he waters it - the can tilts, drops fall in whole periods, the can goes away again
      tl.fromTo("#k-can", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${WATER_T});
      tl.to("#k-canb", { rotation: -24, duration: 0.25, ease: "power2.inOut" }, ${f2(WATER_T + 0.3)});
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#k-dr${i}", { y: 0, opacity: 0 }, { keyframes: { y: [0, 60, 120], opacity: [1, 1, 0] }, duration: 0.36, ease: "none", repeat: 2, immediateRender: false }, ${f2(WATER_T + 0.5 + i * 0.09)});`).join("\n")}
      tl.to("#k-canb", { rotation: 0, duration: 0.2, ease: "power2.inOut" }, ${f2(WATER_T + 1.65)});
      tl.to("#k-can", { opacity: 0, scale: 0.6, duration: 0.2, ease: "power2.in" }, ${f2(WATER_END - 0.25)});
      // GAG 3 (${EAT_T}): nothing grew - he shrugs (${SHRUG_T}), pulls the noodle out, holds it to his mouth and slurps it up
      // the shrug: arms out to the sides (the right hand stays inside x 1000, so it never rises past 60 deg) and two shoulder pumps
      tl.to("#k-sq", { keyframes: { y: [0, -14, 0, -14, 0] }, duration: 0.5, ease: "sine.inOut" }, ${f2(SHRUG_T + 0.05)});
      tl.to("#k-noodle", { y: -50, duration: 0.25, ease: "power2.out" }, ${EAT_T});
      tl.to("#k-noodle", { keyframes: { x: [0, 120, 235], y: [-50, -30, 115], rotation: [0, -10, 0] }, duration: 0.3, ease: "none" }, ${f2(EAT_T + 0.25)});
      tl.to("#k-noodle", { scaleY: 0.05, duration: 0.3, ease: "power1.in" }, ${f2(EAT_T + 0.55)});
      tl.set("#k-noodle", { opacity: 0 }, ${f2(EAT_T + 0.85)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 1.05, 0.97, 1] }, duration: 0.3, ease: "none" }, ${f2(EAT_T + 0.85)});
      // lean forward ("Das Datum der Sendung?") and back for the punchline
      tl.to("#k-body", { scale: 1.05, y: 4, duration: 0.3, ease: "power2.out" }, ${f2(C.c12[0] + 0.1)});
      tl.to("#k-body", { scale: 1, y: 0, duration: 0.15, ease: "power2.out" }, ${f2(C.c13[0] - 0.05)});
      tl.to("#k-sq", { keyframes: { y: [0, -24, 0] }, duration: 0.4, ease: "none" }, ${f2(C.c13[0] + 0.3)});
      // loop (${LOOPK}): no pot, no noodle, no can, frame-0 shock pose - all in this very frame
      tl.set(["#k-pot", "#k-noodle", "#k-can", "#k-dirt"], { opacity: 0 }, ${LOOPK});
      tl.set("#k-noodle", { x: 0, y: 0, rotation: 0, scaleY: 1, scale: 1 }, ${LOOPK});
      tl.set("#k-canb", { rotation: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Props to his left: pot x 515-655 / y 1650-1775, noodle x 565-625 / y 1575-1705,
       watering can x 520-710 / y 1495-1610 (held in his raised left hand). */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-noodle { left: 565px; top: 1575px; width: 60px; height: 130px; }
    #k-pot { left: 515px; top: 1650px; width: 140px; height: 125px; }
    #k-can { left: 520px; top: 1495px; width: 190px; height: 115px; }
    #k-canb { position: absolute; inset: 0; }
    ${[0, 1, 2, 3].map((i) => `#k-dr${i} { position: absolute; left: ${2 + (i % 2) * 14}px; top: ${52 + i * 4}px; width: 18px; height: 24px; }`).join("\n    ")}
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq"><div id="k-body">
${klotzSvg}
    </div></div></div></div>
    <div id="k-noodle" class="k-prop">${KNOODLE}</div>
    <div id="k-pot" class="k-prop">${KPOT}</div>
    <div id="k-can" class="k-prop"><div id="k-canb">${KCAN}</div>${[0, 1, 2, 3].map((i) => `<div id="k-dr${i}">${KDROP}</div>`).join("")}</div>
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
  [0.0, "impact", 0.3], [0.0, "tvhum", 0.25], [0.3, "boing", 0.2], [0.1, "twinkle", 0.2],
  [c("c02"), "whoosh1", 0.25], [c("c02") + 0.08, "click", 0.4], [c("c02") + 0.22, "tvon", 0.3], [c("c02") + 0.4, "static", 0.22], [c("c02") + 1.1, "shine", 0.2],
  [c("c03"), "pop2", 0.3], [c("c03") + 0.05, "tap", 0.35], [c("c03") + 0.15, "pop1", 0.25], [c("c03") + 0.4, "fanfare", 0.25],
  [c("c04"), "whoosh2", 0.3], [c("c04") + 0.05, "wind", 0.25], [c("c04") + 0.3, "cowbell", 0.22], [c("c04") + 1.2, "cowbell", 0.15],
  [c("c05"), "pop1", 0.3], [c("c05") + 0.55, "pluck", 0.4], [c("c05") + 1.48, "pluck", 0.4], [POT_T, "pop2", 0.3], [PLANT_T + 0.45, "dirt", 0.4],
  [c("c06"), "rise", 0.3], [c("c06") + 0.2, "glow", 0.25], [c("c06") + 0.8, "plops", 0.3],
  [c("c07"), "pop2", 0.3], [c("c07") + 0.05, "bug", 0.3], [c("c07") + 0.55, "swish", 0.4], [c("c07") + 0.85, "buzz", 0.3],
  [c("c08"), "pop1", 0.3], [c("c08") + 0.2, "murmur", 0.3], [c("c08") + 1.1, "paper", 0.3],
  [c("c09"), "pop1", 0.3], [c("c09") + 0.15, "blip", 0.25], [c("c09") + 0.27, "blip", 0.25], [c("c09") + 0.39, "blip", 0.25], [c("c09") + 0.51, "blip", 0.25], [c("c09") + 0.1, "ding", 0.25],
  [c("c10"), "ring", 0.3], [c("c10") + 0.9, "ring", 0.25],
  [c("c11"), "pop1", 0.3], [c("c11") + 0.3, "pop2", 0.3], [c("c11") + 0.6, "pop1", 0.3],
  [c("c12"), "whoosh2", 0.25], [c("c12") + 0.3, "hmm", 0.35], [c("c12") + 0.3, "pop2", 0.25],
  [PUNCH_T - 0.05, "whoosh1", 0.3], [PUNCH_T + 0.05, "impact", 0.4], [PUNCH_T + 0.05, "gong", 0.35], [PUNCH_T + 0.35, "sparkle", 0.25],
  [c("c14"), "clank", 0.35], [c("c14") + 0.05, "roll", 0.3],
  [c("c15") + 0.1, "fall", 0.25], [c("c15") + 0.68, "plop", 0.45], [WATER_T, "pop2", 0.25], [WATER_T + 0.5, "pour", 0.3], [c("c15") + 0.95, "twinkle", 0.25],
  [c("c16"), "pop1", 0.3], [SHRUG_T, "shrug", 0.35], [EAT_T + 0.55, "slurp", 0.4], [EAT_T + 0.9, "ding", 0.2],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.25],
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
      <audio id="music-swing" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
