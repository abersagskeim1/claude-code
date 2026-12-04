// Generator for Folge 18 "Der Mann, der den Mond verkauft" (Staffel 2): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-17 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digits with a 16 px outline, plates for platefit,
// counters/plates appear as a whole, Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop,
// every new scene is visible in its first frame.
// New in Folge 18: space look - a big cartoon moon (craters as smooth circles, a parcel grid of elliptic meridians and
// straight parallels, parcels with arc sides), a hanging sign ZU VERKAUFEN, the seller only as a symbol (cowboy hat over a
// briefcase, no face, no figure), a road sign USA, a scroll 1967, abstract flags struck out on a moon horizon, a magnifier over
// an empty line, an envelope "UNO" (text only, no logo) flying away, an empty mailbox with a cobweb and a spider, parcels that
// light up + a price tag "≈ 20 $ / PRO ACRE", a slice of moon on a dish with flying coins, a money sack in a coin rain that
// stays below the text, a gavel on a sound block, a certificate with a question mark, a stamp SCHERZ-/ARTIKEL, a shopping
// cart filling with little moons, a comment card.
// Klotz gag: he buys a mini parcel (a coin flies onto a little moon hill), plants his flag KLOTZ - it tips over; at the end
// he holds his own certificate and a stamp falls on it: SCHERZ-/ARTIKEL. At the loop everything is gone again.
// All scene graphics stay in x 110-970 (Ken Burns 1.03 keeps them inside 80-1000), below the captions, above y 1400
// (Klotz stands at x 700-960, y 1480-1766; his flag/hill and certificate sit at x 240-660 from y 1430).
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
const MINT = "#4FE0B0", PINK = "#FF6FB5", LILAC = "#A98BFF", PEACH = "#FFAE7A", TEAL = "#17A99B", METAL = "#9AA3C0";
const MOON = "#E4E3F0", MOONSH = "#B9B8D4", CRATER = "#A9A7C8", GOLD = "#FFC93C", GOLDD = "#E0A800", GREEN = "#1E9E5A";
const BROWN = "#A0622D", LEATHER = "#7A4A2A", PAPER = "#FFF6E3", INK = "#C9CFE6";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.4], ["c02", 2.0], ["c03", 1.8], ["c04", 2.8], ["c05", 2.4], ["c06", 2.4], ["c07", 2.4], ["c08", 2.0], ["c09", 2.4],
  ["c10", 2.8], ["c11", 2.0], ["c12", 2.4], ["c13", 2.4], ["c14", 2.6], ["c15", 2.0], ["c16", 3.0], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, name: C.c02, usa: C.c03, vertrag: C.c04, staat: C.c05, lupe: C.c06, uno: C.c07, kasten: C.c08, verkauf: C.c09,
  dollar: C.c10, mio: C.c11, jura: C.c12, eigen: C.c13, scherz: C.c14, korb: C.c15, frage: [C.c16[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SVC = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// a circle as one smooth path (two arcs)
const circ = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)} Z`;
const ell = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;

// ---------- the moon (viewBox 600, centre 300, radius 285): smooth craters, a parcel grid, highlightable parcels ----------
const MR = 285, MCX = 300;
const MER = [-0.7, -0.35, 0, 0.35, 0.7]; // meridians as signed x factors
const PAR = [-0.62, -0.31, 0, 0.31, 0.62]; // parallels as y factors
const mx = (s, y) => MCX + s * MR * Math.sqrt(Math.max(0, 1 - ((y - MCX) / MR) ** 2));
const side = (s, y1, y2) => s === 0 ? `L${f1(mx(s, y2))} ${f1(y2)}` : `A${f1(Math.abs(s) * MR)} ${MR} 0 0 ${(y2 > y1) === (s > 0) ? 1 : 0} ${f1(mx(s, y2))} ${f1(y2)}`;
// parcel between meridians a, a+1 and parallels b, b+1 (sides follow the meridian ellipses)
const parcel = (a, b) => { const sa = MER[a], sb = MER[a + 1], y1 = MCX + PAR[b] * MR, y2 = MCX + PAR[b + 1] * MR;
  return `M${f1(mx(sa, y1))} ${f1(y1)} L${f1(mx(sb, y1))} ${f1(y1)} ${side(sb, y1, y2)} L${f1(mx(sa, y2))} ${f1(y2)} ${side(sa, y2, y1)} Z`; };
const PARCELS = [[1, 0], [2, 1], [0, 2], [3, 2], [1, 3], [2, 3], [3, 1], [1, 1]];
const CRATERS = [[185, 175, 44], [395, 140, 28], [415, 370, 56], [160, 395, 34], [300, 470, 24], [480, 245, 20], [250, 280, 18]];
const crater = (x, y, r) => `<path d="${circ(x, y, r)}" fill="${CRATER}" stroke="#8C89B0" stroke-width="4"/><path d="${circ(x + r * 0.16, y + r * 0.16, r * 0.72)}" fill="#BDBBD8"/>`;
const MOONSV = (p, lit = []) => SV(600, 600, `<defs><clipPath id="${p}-mc"><path d="${circ(MCX, MCX, MR)}"/></clipPath></defs>
  <path d="${circ(MCX, MCX, MR)}" fill="${MOONSH}"/>
  <g clip-path="url(#${p}-mc)">
    <path d="${circ(MCX - 34, MCX - 34, MR * 0.98)}" fill="${MOON}"/>
    ${CRATERS.map(([x, y, r]) => crater(x, y, r)).join("")}
    ${PARCELS.map(([a, b], i) => `<path id="${p}-pz${i}" d="${parcel(a, b)}" fill="${YEL}" opacity="${lit.includes(i) ? 0.75 : 0}"/>`).join("")}
    ${MER.map((s) => `<path d="M${MCX} ${MCX - MR} ${side(s, MCX - MR, MCX + MR)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="16 11" opacity=".75"/>`).join("")}
    ${PAR.map((q) => `<path d="M0 ${f1(MCX + q * MR)} H600" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="16 11" opacity=".75"/>`).join("")}
  </g>
  <path d="${circ(MCX, MCX, MR)}" fill="none" stroke="${K}" stroke-width="10"/>
  <path d="M86 190 A230 230 0 0 1 190 70" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>`);
// a coin (smooth circles, an embossed ring and bar, no digits)
const COIN = SV(80, 80, `<path d="${circ(40, 40, 35)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(40, 40, 24)}" fill="none" stroke="${GOLDD}" stroke-width="5"/><path d="M40 27 V53" stroke="${GOLDD}" stroke-width="7" stroke-linecap="round"/><path d="M24 22 A22 22 0 0 1 40 15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`);
// a mini moon ball
const MINIMOON = (p) => SV(80, 80, `<path d="${circ(40, 40, 35)}" fill="${MOON}" stroke="${K}" stroke-width="6"/><path d="${circ(30, 32, 9)}" fill="${CRATER}"/><path d="${circ(52, 50, 7)}" fill="${CRATER}"/><path d="${circ(36, 56, 5)}" fill="${CRATER}"/>`);
// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
const NUMDOT = (t) => t.replace(/(\d)\.(\d)/g, '$1<span class="nd" style="display:inline-block;margin:0 0.08em;">.</span>$2');
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map(NUMDOT).join("<br/>")}</div></div>`;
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
    .fclip { position: absolute; overflow: hidden; border-radius: 22px; }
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
function burst(p, n, cx, cy, size, rad, seed, cols = [YEL, "#fff"], ry = 1) {
  const RS = mulberry32(seed);
  const items = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + RS() * 0.5; const r = rad * (0.75 + RS() * 0.25); return { x: Math.round(Math.cos(a) * r), y: Math.round(Math.sin(a) * r * ry), s: Math.round(size * (0.7 + RS() * 0.6)) }; });
  const html = items.map((it, i) => `<div id="${p}-${i}" class="spk" style="left:${cx - it.s / 2}px;top:${cy - it.s / 2}px;width:${it.s}px;height:${it.s}px;">${SPARK(cols[i % cols.length])}</div>`).join("");
  const js = (at) => items.map((it, i) => `      tl.fromTo("#${p}-${i}", { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 }, { keyframes: { x: [0, ${it.x}], y: [0, ${it.y}], scale: [0, 1, 0], rotation: [0, 120] }, duration: 0.6, ease: "power1.out", immediateRender: true }, ${at});`).join("\n");
  return { html, js };
}
// a flight along a parabola: x linear, y from y0 over a top to y1
const arcKF = (x0, y0, x1, y1, top, N = 10) => { const xs = [], ys = []; const cy = 2 * top - (y0 + y1) / 2;
  for (let i = 0; i <= N; i++) { const u = i / N; xs.push(f1(x0 + (x1 - x0) * u)); ys.push(f1((1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1)); }
  return { xs, ys }; };

// falling items in a clipped box: y runs over a cycle of M (modifiers wrap it, seek-safe).
const fallJs = (sel, M, dist, ph, t0, d, ease) => {
  return `      tl.fromTo("${sel}", { y: 0 }, { y: ${dist}, duration: ${d}, ease: "${ease}", immediateRender: true, modifiers: { y: gsap.utils.unitize((v) => (((parseFloat(v) + ${ph}) % ${M}) + ${M}) % ${M}) } }, ${t0});`; };

const AP = `<span class="ap" style="font-family:'Inter',sans-serif;font-weight:900;">≈</span>`;
const sparkDivs = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");

// ================= HOOK picture (frame 0 = thumbnail motif): the big moon with its parcel grid, a hanging sign ZU VERKAUFEN, stars =================
const HOOKSTARS = [[170, 850], [905, 880], [150, 1290], [925, 1240]];
const hookCss = (p) => `
   #${p}-mn{${abs(240, 795, 600, 600)}}
   #${p}-sw{${abs(230, 1000, 620, 270)}}
   #${p}-st{${abs(40, 0, 540, 170)}}`;
const hookBody = (p) => `      <div id="${p}-mn" class="${p}-stk">${MOONSV(p, [1, 4])}</div>
      <div id="${p}-sw">
        <div id="${p}-st">${SV(540, 170, `<path d="M270 22 L30 156 M270 22 L510 156" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M270 22 L30 156 M270 22 L510 156" stroke="${METAL}" stroke-width="5" stroke-linecap="round"/><path d="${circ(270, 22, 14)}" fill="${METAL}" stroke="${K}" stroke-width="6"/>`)}</div>
${plate(`${p}-sg`, 0, 150, 620, 116, "ZU VERKAUFEN", 80, `background:${RED};`, "#fff")}
      </div>
${sparkDivs(p, HOOKSTARS)}`;
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `      gsap.set("#${p}-sw", { transformOrigin: "310px 22px" });
${loopKF(`#${p}-mn`, "{ y: [0, -8, 0] }", t0, d, 1.2, ex)}
${loopKF(`#${p}-sw`, "{ rotation: [0, -2, 0, 2, 0] }", t0, d, 1.6, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Mond mit Parzellen, Schild ZU VERKAUFEN", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= NAME: the seller only as a symbol - a cowboy hat floating over a briefcase, a name plate (c02) =================
const HAT = SV(380, 190, `<path d="M112 140 C100 84 118 30 152 30 C172 30 180 50 190 50 C200 50 208 30 228 30 C262 30 280 84 268 140 Z" fill="${BROWN}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M112 118 C160 128 220 128 268 118 L270 140 C220 150 160 150 110 140 Z" fill="${K}" opacity=".85"/>
  <path d="M14 140 C56 112 116 134 190 134 C264 134 324 112 366 140 C346 172 262 182 190 182 C118 182 34 172 14 140 Z" fill="${BROWN}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M140 52 C134 70 132 92 134 110" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/>`);
const CASE = SV(290, 210, `<path d="M100 52 V28 C100 16 108 10 120 10 H170 C182 10 190 16 190 28 V52" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M100 52 V28 C100 16 108 10 120 10 H170 C182 10 190 16 190 28 V52" fill="none" stroke="${LEATHER}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(8, 48, 274, 154, 24)}" fill="${LEATHER}" stroke="${K}" stroke-width="9"/>
  <path d="M10 104 H280" stroke="${K}" stroke-width="7"/><path d="${rr(60, 92, 34, 28, 6)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/><path d="${rr(196, 92, 34, 28, 6)}" fill="${GOLD}" stroke="${K}" stroke-width="5"/>
  <path d="M30 70 H120" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".22"/>`);
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Symbol: Hut ueber Koffer, Namensschild", s, d,
    `#name-ht{${abs(350, 790, 380, 190)}transform-origin:50% 100%;}
     #name-bc{${abs(395, 1170, 290, 210)}transform-origin:50% 0%;}`,
    stk(`      <div id="name-ht" class="STKC">${HAT}</div>
      <div id="name-bc" class="STKC">${CASE}</div>
${plate("name-pl", 260, 1010, 560, 116, "DENNIS HOPE", 80, `background:${TEAL};`, "#fff")}
${sparkDivs(p, [[250, 900], [830, 1250]], 50)}`, p),
    `${pop("#name-ht", 0, 0.8, 0.3, 0, -20)}
${pop("#name-bc", 0, 0.85, 0.25)}
      // the name plate appears as a whole
${pop("#name-pl", 0.05, 0.8, 0.25)}
      tl.to("#name-ht", { keyframes: { rotation: [0, -9, 0], y: [0, -26, 0] }, duration: 0.55, ease: "sine.inOut" }, 0.45);
${loopKF("#name-ht", "{ y: [0, -8, 0] }", 1.0, f2(d - 1.1), 0.8)}
${loopKF("#name-bc", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 1.2)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= USA: a green road sign USA on two posts, a road, stars (c03) =================
{
  const p = "usa";
  const [s, d] = S(p);
  const ROAD = SV(780, 110, `<path d="M300 4 H480 L776 106 H4 Z" fill="#3B4470" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M390 14 V30 M390 46 V66 M390 82 V102" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Strassenschild USA", s, d,
    `#usa-rd{${abs(150, 1290, 780, 110)}}
     #usa-p0{${abs(410, 1030, 36, 330)}border:7px solid ${K};border-radius:10px;background:${METAL};}
     #usa-p1{${abs(634, 1030, 36, 330)}border:7px solid ${K};border-radius:10px;background:${METAL};}
     #usa-sg{transform-origin:50% 100%;}`,
    stk(`      <div id="usa-rd" class="STKC">${ROAD}</div>
      <div id="usa-p0" class="STKC"></div><div id="usa-p1" class="STKC"></div>
${plate("usa-sg", 300, 820, 480, 220, "USA", 130, `background:${GREEN};`, "#fff", `<div id="usa-in" style="position:absolute;left:8px;top:8px;right:8px;bottom:8px;border:5px solid #fff;border-radius:10px;"></div>`)}
${sparkDivs(p, [[220, 870], [860, 880], [880, 1160]], 60)}`, p),
    `${pop("#usa-rd", 0, 0.9, 0.25)}
${pop("#usa-p0", 0, 0.9, 0.2)}
${pop("#usa-p1", 0, 0.9, 0.2)}
      // the sign appears as a whole (visible from the cut frame), then sways
${pop("#usa-sg", 0, 0.8, 0.3, -5)}
      tl.to("#usa-sg", { keyframes: { rotation: [0, 2, -1.5, 0] }, duration: 0.8, ease: "sine.inOut" }, 0.4);
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= VERTRAG: a scroll unrolls, the year plate 1967, a mini moon and a seal on it (c04) =================
{
  const p = "vertrag";
  const [s, d] = S(p);
  const ROLL = SV(540, 64, `<path d="${rr(4, 4, 532, 56, 28)}" fill="${PEACH}" stroke="${K}" stroke-width="8"/><path d="M40 20 H300" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/><path d="${ell(26, 32, 14, 24)}" fill="#E8935F" stroke="${K}" stroke-width="5"/><path d="${ell(514, 32, 14, 24)}" fill="#E8935F" stroke="${K}" stroke-width="5"/>`);
  const SEAL = SV(110, 110, `${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="${circ(55 + 38 * Math.cos(a), 55 + 38 * Math.sin(a), 14)}" fill="${RED}" stroke="${K}" stroke-width="4"/>`; }).join("")}<path d="${circ(55, 55, 40)}" fill="${RED}"/><path d="${circ(55, 55, 26)}" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`);
  const LINES = [[70, 230, 340], [70, 280, 300], [70, 330, 340], [70, 380, 220]];
  scenes.push(scene(p, "Vertragsrolle 1967", s, d,
    `#vertrag-r0{${abs(270, 720, 540, 64)}}
     #vertrag-r1{${abs(270, 720, 540, 64)}}
     #vertrag-pp{${abs(300, 752, 480, 580)}background:${PAPER};border:7px solid ${K};border-radius:8px;}
     ${LINES.map(([x, y, w], i) => `#vertrag-l${i}{${abs(x, y, w, 26)}border-radius:13px;background:${INK};}`).join("\n     ")}
     #vertrag-mi{${abs(330, 420, 100, 100)}}
     #vertrag-se{${abs(50, 420, 110, 110)}}`,
    stk(`      <div id="vertrag-pp" class="STKC">
${plate("vertrag-yr", 80, 40, 306, 150, "1967", 110, `background:${LILAC};`, "#fff")}
${LINES.map((_, i) => `        <div id="vertrag-l${i}"></div>`).join("\n")}
        <div id="vertrag-mi">${MINIMOON(p)}</div>
        <div id="vertrag-se">${SEAL}</div>
      </div>
      <div id="vertrag-r0" class="STKC">${ROLL}</div>
      <div id="vertrag-r1" class="STKC">${ROLL}</div>`, p),
    `${pop("#vertrag-r0", 0, 0.9, 0.2)}
      // the scroll unrolls: the lower roller runs down, the paper is revealed with it
      tl.fromTo("#vertrag-pp", { clipPath: "inset(0% 0% 94% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#vertrag-r1", { y: 32 }, { y: 578, duration: 0.55, ease: "power2.out", immediateRender: true }, 0.05);
      // the year plate is there as a whole once the paper is open
${popWhole("#vertrag-yr", 0.55)}
${loopKF("#vertrag-yr", "{ scale: [1, 1.04, 1] }", 0.9, f2(d - 1.0), 0.8)}
      gsap.set("#vertrag-se", { transformOrigin: "50% 50%" });
      tl.fromTo("#vertrag-se", { rotation: 0 }, { rotation: 60, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);`));
}

// ================= STAAT: three abstract flags on a moon horizon, a red slash strikes each one out (c05) =================
{
  const p = "staat";
  const [s, d] = S(p);
  const HZ = SV(840, 230, `<path d="M4 226 V110 C180 20 660 20 836 110 V226 Z" fill="${MOON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${ell(170, 120, 46, 14)}" fill="${CRATER}"/><path d="${ell(560, 90, 60, 16)}" fill="${CRATER}"/><path d="${ell(700, 160, 36, 11)}" fill="${CRATER}"/><path d="${ell(380, 170, 28, 9)}" fill="${CRATER}"/>
    <path d="M60 96 C200 40 380 30 520 34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`);
  const CL = "M14 20 C70 4 130 36 190 20 V130 C130 146 70 114 14 130 Z";
  const pats = [
    `<path d="M0 0 H200 V75 H0 Z" fill="${MINT}"/><path d="M0 75 H200 V160 H0 Z" fill="${LILAC}"/>`,
    `<path d="M0 0 H200 V160 H0 Z" fill="${PINK}"/><path d="${circ(102, 75, 30)}" fill="#fff"/>`,
    `<path d="M0 0 H200 V160 H0 Z" fill="${PEACH}"/><path d="M0 120 L150 0 H200 V20 L40 160 H0 Z" fill="${TEAL}"/>`];
  const FLAG = (i) => SV(200, 300, `<defs><clipPath id="staat-fc${i}"><path d="${CL}"/></clipPath></defs>
    <path d="${rr(2, 10, 14, 290, 7)}" fill="${METAL}" stroke="${K}" stroke-width="6"/><path d="${circ(9, 10, 11)}" fill="${YEL}" stroke="${K}" stroke-width="5"/>
    <g clip-path="url(#staat-fc${i})">${pats[i]}</g><path d="${CL}" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`);
  const FX = [[210, 1265], [450, 1232], [690, 1240]];
  const SLASH = SV(220, 180, `<path d="M20 160 L200 20" stroke="${K}" stroke-width="36" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"/><path d="M20 160 L200 20" stroke="${RED}" stroke-width="22" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1"/>`);
  scenes.push(scene(p, "Abstrakte Flaggen durchgestrichen", s, d,
    `#staat-hz{${abs(120, 1180, 840, 230)}}
     ${FX.map(([x, y], i) => `#staat-f${i}{${abs(x, y - 290, 200, 300)}transform-origin:9px 290px;}
     #staat-x${i}{${abs(x + 2, y - 290 + 10, 220, 180)}}`).join("\n     ")}`,
    stk(`${FX.map((_, i) => `      <div id="staat-f${i}" class="STKC">${FLAG(i)}</div>`).join("\n")}
      <div id="staat-hz" class="STKC">${HZ}</div>
${FX.map((_, i) => `      <div id="staat-x${i}">${SLASH}</div>`).join("\n")}`, p),
    `${pop("#staat-hz", 0, 0.92, 0.25)}
${FX.map((_, i) => `${pop(`#staat-f${i}`, f2(i * 0.05), 0.8, 0.3, 0, 24)}
${loopKF(`#staat-f${i}`, `{ rotation: [0, ${i % 2 ? 2 : -2}, 0] }`, f2(0.35 + i * 0.05), f2(0.45 + i * 0.2 - 0.35 - i * 0.05 + 0.1), 0.3)}
      tl.to("#staat-x${i} path", { attr: { "stroke-dashoffset": 0 }, duration: 0.16, ease: "power2.out" }, ${f2(0.55 + i * 0.22)});
      tl.to("#staat-f${i}", { keyframes: { x: [0, -8, 7, -4, 0] }, duration: 0.3, ease: "none" }, ${f2(0.7 + i * 0.22)});`).join("\n")}`));
}

// ================= LUPE: a contract page, a magnifier scans it and stops at an empty line, a question mark (c06) =================
{
  const p = "lupe";
  const [s, d] = S(p);
  const ROWS = [[60, 400], [120, 360], [180, 410], [240, 330], [360, 390], [420, 300], [480, 380]];
  const LENS = SV(300, 300, `<path d="M176 176 L276 276" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M176 176 L276 276" stroke="${LEATHER}" stroke-width="24" stroke-linecap="round"/>
    <path d="${circ(110, 110, 92)}" fill="rgba(190,230,255,.3)" stroke="${K}" stroke-width="16"/><path d="${circ(110, 110, 92)}" fill="none" stroke="${METAL}" stroke-width="7"/>
    <path d="M62 84 A56 56 0 0 1 104 52" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`);
  const Q = SV(130, 170, `<text x="65" y="148" text-anchor="middle" font-family="Lilita One" font-size="150" fill="${YEL}" stroke="${K}" stroke-width="14" paint-order="stroke fill" letter-spacing="3">?</text>`);
  scenes.push(scene(p, "Lupe ueber leerer Zeile", s, d,
    `#lupe-pp{${abs(200, 790, 540, 580)}background:${PAPER};border:7px solid ${K};border-radius:14px;}
     ${ROWS.map(([y, w], i) => `#lupe-r${i}{${abs(60, y, w, 26)}border-radius:13px;background:${INK};}`).join("\n     ")}
     #lupe-gp{${abs(56, 290, 420, 44)}border:5px dashed #E0A800;border-radius:12px;background:rgba(255,210,63,.18);}
     #lupe-lg{${abs(560, 800, 300, 300)}transform-origin:110px 110px;}
     #lupe-q{${abs(770, 1080, 130, 170)}transform-origin:50% 100%;}`,
    stk(`      <div id="lupe-pp" class="STKC">
${ROWS.map((_, i) => `        <div id="lupe-r${i}"></div>`).join("\n")}
        <div id="lupe-gp"></div>
      </div>
      <div id="lupe-lg" class="STKC">${LENS}</div>
      <div id="lupe-q">${Q}</div>`, p),
    `${pop("#lupe-pp", 0, 0.9, 0.25)}
${pop("#lupe-lg", 0, 0.8, 0.25)}
      // the lens scans the lines and stops over the empty one
      tl.to("#lupe-lg", { keyframes: { x: [0, -260, -60, -200], y: [0, 60, 120, 182] }, duration: 0.8, ease: "sine.inOut" }, 0.2);
      tl.to("#lupe-lg", { keyframes: { scale: [1, 1.08, 1] }, duration: 0.35, ease: "sine.inOut" }, 1.0);
      tl.to("#lupe-gp", { keyframes: { opacity: [1, 0.4, 1, 0.4, 1] }, duration: 0.8, ease: "none" }, 1.0);
${popWhole("#lupe-q", 1.05, -12, 0)}
${loopKF("#lupe-q", "{ rotation: [0, 6, 0, -6, 0] }", 1.3, f2(d - 1.4), 0.6)}`));
}

// ================= UNO: an envelope with the text UNO (no logo) wiggles and flies away, a dashed trail (c07) =================
{
  const p = "uno";
  const [s, d] = S(p);
  const ENV = SV(440, 280, `<path d="${rr(6, 6, 428, 268, 22)}" fill="${PAPER}" stroke="${K}" stroke-width="8"/>
    <path d="M18 262 L178 138 M422 262 L262 138" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M16 22 L220 158 L424 22" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${rr(330, 34, 78, 92, 8)}" fill="${PINK}" stroke="${K}" stroke-width="5"/><path d="${rr(338, 42, 62, 76, 5)}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6"/><path d="${circ(369, 80, 18)}" fill="${MOON}" stroke="${K}" stroke-width="4"/>`);
  const TRAIL = SV(380, 360, `<path d="M40 330 C120 230 210 120 330 30" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="20 16" stroke-linecap="round" opacity=".7"/>`);
  scenes.push(scene(p, "Umschlag UNO fliegt weg", s, d,
    `#uno-tr{${abs(500, 770, 380, 360)}}
     #uno-ev{${abs(320, 960, 440, 280)}transform-origin:50% 50%;}
     #uno-env{position:absolute;left:0;top:0;width:440px;height:280px;}
     #uno-sp0{${abs(880, 730, 60, 60)}transform-origin:50% 50%;}`,
    stk(`      <div id="uno-tr">${TRAIL}</div>
      <div id="uno-ev"><div id="uno-env" class="STKC">${ENV}</div>
${plate("uno-pl", 40, 140, 260, 112, "UNO", 90, `background:${CREAM};`)}
      </div>
      <div id="uno-sp0" class="spk">${SPARK(YEL)}</div>`, p),
    `${pop("#uno-ev", 0, 0.75, 0.3, -6)}
      tl.to("#uno-ev", { keyframes: { rotation: [0, -4, 4, -3, 0] }, duration: 0.6, ease: "sine.inOut" }, 0.35);
      // the trail draws itself while the envelope flies up and away (it stays inside the frame)
      tl.fromTo("#uno-tr", { clipPath: "inset(0% 100% 0% 0%)", opacity: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power1.inOut", immediateRender: true }, 1.15);
      tl.to("#uno-ev", { keyframes: { x: [0, 90, 200, 290], y: [0, -120, -230, -300], scale: [1, 0.75, 0.48, 0.28], rotation: [0, 6, 10, 14] }, duration: 0.65, ease: "power1.in" }, 1.15);
      tl.fromTo("#uno-sp0", { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1, 0.5, 1, 0.7], rotation: [0, 90] }, duration: 0.5, ease: "sine.inOut", immediateRender: true }, 1.8);`));
}

// ================= KASTEN: an empty mailbox, the door falls open: a cobweb and a spider, dust (c08) =================
{
  const p = "kasten";
  const [s, d] = S(p);
  const FRONT = "M20 290 V130 A120 100 0 0 1 260 130 V290 Z";
  const INNER = "M44 280 V134 A96 80 0 0 1 236 134 V280 Z";
  const BOX = SV(480, 320, `<path d="M260 290 L460 250 V90 A120 100 0 0 0 340 -10 L140 30 A120 100 0 0 1 260 130 Z" fill="#5B6AA8" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M300 30 C350 18 400 20 430 40" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".25"/>
    <path d="${FRONT}" fill="#7484C4" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="${INNER}" fill="#141A33" stroke="${K}" stroke-width="5"/>
    <g opacity=".85" fill="none" stroke="#E8ECFF" stroke-width="3">
      <path d="M48 140 L140 280 M48 140 L210 230 M48 140 L232 150 M48 140 L150 84"/>
      <path d="M74 182 C92 170 104 160 110 146 M88 204 C120 192 142 180 156 160 M104 228 C146 214 176 200 198 176 M118 252 C170 236 206 218 226 196"/>
    </g>
    <g id="kasten-sp"><path d="M170 52 V120" stroke="#E8ECFF" stroke-width="3"/><path d="M152 118 C146 112 140 116 136 126 M152 126 C144 124 138 130 136 138 M188 118 C194 112 200 116 204 126 M188 126 C196 124 202 130 204 138" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="${circ(170, 130, 18)}" fill="${K}" stroke="#E8ECFF" stroke-width="3"/><path d="${circ(164, 126, 4)}" fill="#fff"/><path d="${circ(176, 126, 4)}" fill="#fff"/></g>
    <path id="kasten-door" d="${FRONT}" fill="#8C9BDA" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`, ` id="kasten-svg"`).replace('viewBox="0 0 480 320"', 'viewBox="0 -20 480 320"');
  const PUFF = SV(70, 60, `<path d="M14 44 C2 44 2 26 16 26 C16 10 40 6 46 20 C60 14 70 30 60 40 C60 50 22 52 14 44 Z" fill="#E8ECFF" stroke="${K}" stroke-width="5" stroke-linejoin="round" opacity=".9"/>`);
  scenes.push(scene(p, "Leerer Briefkasten mit Spinnweben", s, d,
    `#kasten-po{${abs(395, 1160, 56, 230)}border:7px solid ${K};border-radius:10px;background:${LEATHER};}
     #kasten-bx{${abs(300, 860, 480, 320)}}
     ${[0, 1, 2].map((i) => `#kasten-d${i}{${abs(300 + i * 40, 1040 - i * 30, 70, 60)}opacity:0;}`).join("\n     ")}`,
    stk(`      <div id="kasten-po" class="STKC"></div>
      <div id="kasten-bx" class="STKC">${BOX}</div>
${[0, 1, 2].map((i) => `      <div id="kasten-d${i}">${PUFF}</div>`).join("\n")}`, p),
    `${pop("#kasten-po", 0, 0.9, 0.2)}
${pop("#kasten-bx", 0, 0.85, 0.25)}
      // the door falls open on its bottom hinge: the box is empty, only a cobweb and a spider
      gsap.set("#kasten-door", { svgOrigin: "140 290" });
      tl.fromTo("#kasten-door", { scaleY: 1 }, { scaleY: -0.22, duration: 0.3, ease: "power2.in", immediateRender: true }, 0.3);
      tl.to("#kasten-bx", { keyframes: { y: [0, 6, -3, 0] }, duration: 0.3, ease: "none" }, 0.6);
      gsap.set("#kasten-sp", { svgOrigin: "170 52" });
      tl.fromTo("#kasten-sp", { y: -60 }, { y: 0, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.55);
${loopKF("#kasten-sp", "{ y: [0, 14, 0], rotation: [0, 4, 0] }", 0.9, f2(d - 1.0), 0.7)}
${[0, 1, 2].map((i) => `      tl.fromTo("#kasten-d${i}", { opacity: 0, x: 0, y: 0, scale: 0.4 }, { keyframes: { opacity: [0, 1, 1, 0], x: [0, ${-40 - i * 20}], y: [0, ${-50 - i * 25}], scale: [0.4, 1.1] }, duration: 0.9, ease: "power1.out", immediateRender: true }, ${f2(0.62 + i * 0.12)});`).join("\n")}`));
}

// ================= VERKAUF: the moon, its parcels light up one after another, a price tag "≈ 20 $ / PRO ACRE" (c09) =================
{
  const p = "verkauf";
  const [s, d] = S(p);
  const STR = SV(120, 170, `<path d="M96 14 C70 60 30 90 26 156" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M96 14 C70 60 30 90 26 156" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/><path d="${circ(26, 156, 11)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "Parzellen leuchten, Preisschild", s, d,
    `#verkauf-mn{${abs(140, 790, 560, 560)}}
     #verkauf-tc{${abs(540, 930, 440, 380)}transform-origin:100px 20px;}
     #verkauf-sr{${abs(20, 10, 120, 170)}}
     #verkauf-tg{transform-origin:30px 20px;}`,
    stk(`      <div id="verkauf-mn" class="STKC">${MOONSV(p)}</div>
      <div id="verkauf-tc">
        <div id="verkauf-sr">${STR}</div>
${plate("verkauf-tg", 20, 150, 400, 200, `${AP} 20 $|PRO ACRE`, 76, `background:${RED};`, "#fff")}
      </div>`, p),
    `${pop("#verkauf-mn", 0, 0.9, 0.25)}
      // the parcels light up one after another
${PARCELS.map((_, i) => `      tl.fromTo("#verkauf-pz${i}", { opacity: 0 }, { keyframes: { opacity: [0, 1, 0.75] }, duration: 0.25, ease: "none", immediateRender: true }, ${f2(0.12 + i * 0.16)});`).join("\n")}
      // the price tag appears as a whole and swings
${pop("#verkauf-tc", 0.25, 0.7, 0.3, -12)}
      gsap.set("#verkauf-tg", { rotation: 5 });
${loopKF("#verkauf-tg", "{ rotation: [5, 9, 5, 1, 5] }", 0.6, f2(d - 0.7), 1.0)}`));
}

// ================= DOLLAR: a slice of moon on a dish, coins fly onto a little pile (c10; Klotz buys his parcel) =================
{
  const p = "dollar";
  const [s, d] = S(p);
  const SLICE = SV(440, 440, `<path d="${ell(220, 400, 200, 30)}" fill="${METAL}" stroke="${K}" stroke-width="8"/><path d="${ell(220, 394, 160, 18)}" fill="#B8BED8"/>
    <path d="M60 380 L117 55 A330 330 0 0 1 370 267 Z" transform="translate(0 26)" fill="${MOONSH}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M60 380 L117 55 A330 330 0 0 1 370 267 Z" fill="${MOON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M117 55 A330 330 0 0 1 370 267" fill="none" stroke="${MOONSH}" stroke-width="16"/><path d="M117 55 A330 330 0 0 1 370 267" fill="none" stroke="${K}" stroke-width="8"/>
    <path d="${circ(150, 220, 26)}" fill="${CRATER}"/><path d="${circ(230, 150, 18)}" fill="${CRATER}"/><path d="${circ(250, 270, 14)}" fill="${CRATER}"/><path d="${circ(140, 320, 12)}" fill="${CRATER}"/>
    <path d="M108 110 L84 270" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`);
  const PILE = [[180, 1310], [244, 1310], [212, 1268], [150, 1268], [276, 1268], [228, 1226]];
  scenes.push(scene(p, "Stueck Mond auf Teller, Muenzen fliegen", s, d,
    `#dollar-sl{${abs(300, 760, 440, 440)}transform-origin:50% 100%;}
     ${PILE.map(([x, y], i) => `#dollar-c${i}{${abs(x - 32, y - 32, 64, 64)}transform-origin:50% 50%;}`).join("\n     ")}`,
    stk(`      <div id="dollar-sl" class="STKC">${SLICE}</div>
${PILE.map((_, i) => `      <div id="dollar-c${i}" class="pc">${COIN}</div>`).join("\n")}
${sparkDivs(p, [[760, 820], [640, 1000]], 54)}`, p),
    `${pop("#dollar-sl", 0, 0.85, 0.3, 0, 20)}
      // coins fly in on arcs from the left and stack up
${PILE.map(([x, y], i) => { const a = arcKF(f1(140 - x), f1(900 - y), 0, 0, f1(860 - y - i * 8)); return `      tl.fromTo("#dollar-c${i}", { x: ${a.xs[0]}, y: ${a.ys[0]}, rotation: 0, scale: ${i ? 0 : 1} }, { keyframes: { x: [${a.xs.join(", ")}], y: [${a.ys.join(", ")}], rotation: [0, 540], scale: [${i ? 0 : 1}, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] }, duration: 0.42, ease: "none", immediateRender: true }, ${f2(0.05 + i * 0.22)});`; }).join("\n")}
${loopKF("#dollar-sl", "{ y: [0, -8, 0] }", 0.4, f2(d - 0.5), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= MIO: a money sack bounces, a coin rain falls behind it (clipped below the text) (c11) =================
{
  const p = "mio";
  const [s, d] = S(p);
  const RS = mulberry32(1980);
  const RAIN = Array.from({ length: 14 }, (_, i) => ({ x: 20 + i * 58 + Math.floor(RS() * 24), ph: Math.floor(RS() * 860), r: Math.floor(RS() * 360) }));
  const SACK = SV(400, 460, `<path d="M128 118 C44 170 10 300 40 386 C62 446 338 446 360 386 C390 300 356 170 272 118 Z" fill="#C9A46A" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M146 112 C122 44 172 30 200 64 C228 30 278 44 254 112 Z" fill="#C9A46A" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M128 118 C170 100 230 100 272 118" fill="none" stroke="${LEATHER}" stroke-width="20" stroke-linecap="round"/><path d="M128 118 C170 100 230 100 272 118" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" opacity=".5"/>
    <path d="M70 250 C64 300 72 350 96 384" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".3"/>
    <path d="${circ(200, 292, 74)}" fill="${YEL}" stroke="${K}" stroke-width="8"/>
    <text x="200" y="334" text-anchor="middle" font-family="Lilita One" font-size="120" fill="#fff" stroke="${K}" stroke-width="12" paint-order="stroke fill" letter-spacing="2">$</text>`);
  const b = burst("mio-bs", 8, 540, 1130, 50, 300, 9, [YEL, "#fff", GOLD]);
  scenes.push(scene(p, "Geldsack und Muenzregen", s, d,
    `#mio-rn{${abs(110, 620, 860, 780)}overflow:hidden;}
     ${RAIN.map((q, i) => `#mio-r${i}{${abs(q.x, -80, 64, 64)}}`).join("\n     ")}
     #mio-sk{${abs(340, 900, 400, 460)}transform-origin:50% 100%;}`,
    stk(`      <div id="mio-rn">
${RAIN.map((_, i) => `        <div id="mio-r${i}" class="pc">${COIN}</div>`).join("\n")}
      </div>
      <div id="mio-sk" class="STKC">${SACK}</div>
${b.html}`, p),
    `${pop("#mio-sk", 0, 0.8, 0.3, 0, 30)}
      // the coin rain falls behind the sack and stays inside its box below the text
${RAIN.map((q, i) => `      gsap.set("#mio-r${i}", { rotation: ${q.r} });
${fallJs(`#mio-r${i}`, 860, f1(860 * 1.6), q.ph, 0, d, "none")}`).join("\n")}
      tl.to("#mio-sk", { keyframes: { scaleY: [1, 0.9, 1.04, 1], scaleX: [1, 1.06, 0.98, 1] }, duration: 0.35, ease: "none" }, 0.3);
${loopKF("#mio-sk", "{ rotation: [0, 3, 0, -3, 0] }", 0.7, f2(d - 0.8), 0.6)}
${b.js(0.25)}`));
}

// ================= JURA: a gavel knocks on its sound block, law books (c12) =================
{
  const p = "jura";
  const [s, d] = S(p);
  const GAVEL = SV(420, 200, `<path d="${rr(200, 80, 214, 30, 15)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(20, 35, 200, 120, 40)}" fill="${BROWN}" stroke="${K}" stroke-width="8"/>
    <path d="${rr(48, 35, 26, 120, 6)}" fill="${LEATHER}" stroke="${K}" stroke-width="5"/><path d="${rr(166, 35, 26, 120, 6)}" fill="${LEATHER}" stroke="${K}" stroke-width="5"/>
    <path d="M90 52 H150" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"/>`);
  const BLOCK = SV(300, 110, `<path d="M10 30 V82 A140 24 0 0 0 290 82 V30 Z" fill="${LEATHER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${ell(150, 30, 140, 24)}" fill="${BROWN}" stroke="${K}" stroke-width="8"/>`);
  const BOOKS = SV(180, 230, `<path d="${rr(10, 150, 160, 70, 10)}" fill="${TEAL}" stroke="${K}" stroke-width="7"/><path d="M30 172 H150 M30 198 H150" stroke="#fff" stroke-width="5" opacity=".5"/>
    <path d="${rr(20, 84, 150, 66, 10)}" fill="${RED}" stroke="${K}" stroke-width="7"/><path d="M40 106 H150 M40 128 H150" stroke="#fff" stroke-width="5" opacity=".5"/>
    <path d="${rr(6, 20, 156, 64, 10)}" fill="${LILAC}" stroke="${K}" stroke-width="7"/><path d="M26 42 H142 M26 62 H142" stroke="#fff" stroke-width="5" opacity=".5"/>`);
  const IMP = SV(200, 120, `<path d="M40 70 L6 52 M60 40 L40 6 M140 40 L160 6 M160 70 L194 52" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M40 70 L6 52 M60 40 L40 6 M140 40 L160 6 M160 70 L194 52" stroke="${YEL}" stroke-width="7" stroke-linecap="round"/>`);
  const KN = [0.4, 1.0, 1.6];
  scenes.push(scene(p, "Richterhammer", s, d,
    `#jura-bl{${abs(330, 1270, 300, 110)}transform-origin:50% 100%;}
     #jura-gv{${abs(360, 945, 420, 200)}transform-origin:400px 95px;}
     #jura-bk{${abs(780, 1150, 180, 230)}}
     #jura-im{${abs(362, 1150, 200, 120)}opacity:0;transform-origin:50% 100%;}`,
    stk(`      <div id="jura-bk" class="STKC">${BOOKS}</div>
      <div id="jura-bl" class="STKC">${BLOCK}</div>
      <div id="jura-gv" class="STKC">${GAVEL}</div>
      <div id="jura-im">${IMP}</div>`, p),
    `${pop("#jura-bl", 0, 0.9, 0.2)}
${pop("#jura-bk", 0, 0.9, 0.25)}
      tl.fromTo("#jura-gv", { rotation: 12, scale: 0.85 }, { rotation: 12, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
      // three knocks: the head swings down onto the block, the block squashes, impact lines flash
${KN.map((k) => `      tl.to("#jura-gv", { rotation: -30, duration: 0.12, ease: "power2.in" }, ${f2(k - 0.12)});
      tl.to("#jura-gv", { rotation: 12, duration: 0.3, ease: "power2.out" }, ${f2(k + 0.05)});
      tl.to("#jura-bl", { keyframes: { scaleY: [1, 0.88, 1.03, 1], scaleX: [1, 1.05, 0.99, 1] }, duration: 0.25, ease: "none" }, ${k});
      tl.fromTo("#jura-im", { opacity: 1, scale: 0.6 }, { opacity: 0, scale: 1.15, duration: 0.25, ease: "power1.out", immediateRender: false }, ${k});`).join("\n")}`));
}

// ================= EIGEN: a certificate URKUNDE with a seal, a big question mark (c13) =================
const URKUNDE = (p, w, h, kids) => `      <div id="${p}-uk" class="${p}-stk" style="${abs(0, 0, w, h)}background:${PAPER};border:8px solid ${K};border-radius:16px;">
        <div id="${p}-ub" style="position:absolute;left:14px;top:14px;right:14px;bottom:14px;border:5px solid ${GOLDD};border-radius:10px;"></div>
${kids}
      </div>`;
const ROSETTE = SV(140, 150, `<path d="M44 90 L30 146 L56 132 L70 150 L76 96 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M96 90 L110 146 L84 132 L70 150 L64 96 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="${circ(70 + 40 * Math.cos(a), 64 + 40 * Math.sin(a), 14)}" fill="${GOLD}" stroke="${K}" stroke-width="4"/>`; }).join("")}<path d="${circ(70, 64, 42)}" fill="${GOLD}"/><path d="${circ(70, 64, 26)}" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`);
{
  const p = "eigen";
  const [s, d] = S(p);
  const Q = SV(140, 190, `<text x="70" y="160" text-anchor="middle" font-family="Lilita One" font-size="150" fill="${YEL}" stroke="${K}" stroke-width="14" paint-order="stroke fill" letter-spacing="3">?</text>`);
  scenes.push(scene(p, "Urkunde mit Fragezeichen", s, d,
    `#eigen-wr{${abs(180, 790, 560, 460)}transform-origin:50% 100%;}
     ${[[70, 190, 400], [70, 240, 300], [70, 290, 230]].map(([x, y, w], i) => `#eigen-l${i}{${abs(x, y, w, 24)}border-radius:12px;background:${INK};}`).join("\n     ")}
     #eigen-mi{${abs(320, 300, 100, 100)}}
     #eigen-se{${abs(400, 284, 140, 150)}}
     #eigen-q{${abs(790, 860, 140, 190)}transform-origin:50% 100%;}`,
    `      <div id="eigen-wr">
${URKUNDE(p, 560, 460, `${plate("eigen-tt", 70, 40, 420, 116, "URKUNDE", 80, `background:${YEL};`)}
${[0, 1, 2].map((i) => `        <div id="eigen-l${i}"></div>`).join("\n")}
        <div id="eigen-mi">${MINIMOON(p)}</div>
        <div id="eigen-se">${ROSETTE}</div>`)}
      </div>
      <div id="eigen-q">${Q}</div>`,
    `${pop("#eigen-wr", 0, 0.85, 0.3, -4)}
${popWhole("#eigen-q", 0.35, -20, 0)}
${loopKF("#eigen-q", "{ rotation: [0, 8, 0, -8, 0], y: [0, -12, 0, -12, 0] }", 0.65, f2(d - 0.75), 0.9)}
      gsap.set("#eigen-se", { transformOrigin: "70px 64px" });
      tl.fromTo("#eigen-se", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);`));
}

// ================= SCHERZ: a stamp swings over from the right and slams SCHERZ-/ARTIKEL onto a certificate (c14, the punchline) =================
{
  const p = "scherz";
  const [s, d] = S(p);
  const STAMP = SV(220, 250, `<path d="${circ(110, 42, 36)}" fill="${BROWN}" stroke="${K}" stroke-width="8"/><path d="${rr(92, 72, 36, 60, 10)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
    <path d="${rr(30, 126, 160, 72, 18)}" fill="${LEATHER}" stroke="${K}" stroke-width="8"/><path d="${rr(16, 196, 188, 46, 10)}" fill="${RED}" stroke="${K}" stroke-width="8"/>
    <path d="M96 26 A20 20 0 0 1 116 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/><path d="M50 146 H120" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".25"/>`);
  const HIT = 0.35;
  scenes.push(scene(p, "Stempel SCHERZARTIKEL", s, d,
    `#scherz-sh{position:absolute;inset:0;}
     #scherz-wr{${abs(170, 1020, 560, 380)}}
     #scherz-l0{${abs(60, 40, 300, 24)}border-radius:12px;background:${INK};}
     #scherz-l1{${abs(60, 84, 220, 24)}border-radius:12px;background:${INK};}
     #scherz-mi{${abs(430, 30, 90, 90)}}
     #scherz-im{transform-origin:50% 50%;}
     #scherz-st{${abs(690, 1005, 220, 250)}transform-origin:50% 100%;}`,
    `      <div id="scherz-sh">
      <div id="scherz-wr">
${URKUNDE(p, 560, 380, `        <div id="scherz-l0"></div><div id="scherz-l1"></div>
        <div id="scherz-mi">${MINIMOON(p)}</div>
${plate("scherz-im", 50, 125, 440, 236, "SCHERZ-|ARTIKEL", 92, `background:rgba(255,59,59,.08);border-color:${RED};`, RED)}`)}
      </div>
      <div id="scherz-st" class="scherz-stk">${STAMP}</div>
      </div>`,
    `${pop("#scherz-wr", 0, 0.9, 0.25)}
${pop("#scherz-st", 0, 0.85, 0.2)}
      // the stamp swings over (its top stays below the text) and slams down
      tl.to("#scherz-st", { keyframes: { x: [0, -180, -365], y: [0, -10, 20] }, duration: 0.2, ease: "power2.in" }, ${f2(HIT - 0.2)});
      tl.to("#scherz-st", { keyframes: { scaleY: [1, 0.86, 1.02, 1], scaleX: [1, 1.06, 0.99, 1] }, duration: 0.22, ease: "none" }, ${HIT});
      // the imprint is there as a whole the moment the stamp hits
      gsap.set("#scherz-im", { rotation: -6, opacity: 0 });
      tl.set("#scherz-im", { opacity: 1 }, ${HIT});
      tl.fromTo("#scherz-im", { scale: 1.12 }, { scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, ${HIT});
      tl.to("#scherz-sh", { keyframes: { x: [0, -10, 8, -5, 2, 0], y: [0, 6, -4, 2, 0, 0] }, duration: 0.4, ease: "sine.inOut" }, ${HIT});
      tl.to("#scherz-st", { keyframes: { x: [-365, -200, 0], y: [20, -6, 0], rotation: [0, 8, 10] }, duration: 0.35, ease: "power2.out" }, ${f2(HIT + 0.3)});
${loopKF("#scherz-st", "{ y: [0, 8, 0] }", f2(HIT + 0.7), f2(d - HIT - 0.8), 0.7)}
      tl.to("#scherz-im", { keyframes: { scale: [1, 1.04, 1] }, duration: 0.5, ease: "sine.inOut" }, ${f2(HIT + 0.8)});`));
}

// ================= KORB: a shopping cart, little moons drop in one after another (c15) =================
{
  const p = "korb";
  const [s, d] = S(p);
  const CART = SV(520, 350, `<path d="M8 40 H70 L120 250 H450" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 40 H70 L120 250 H450" fill="none" stroke="${METAL}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M80 70 H500 L452 220 H118 Z" fill="#2E3A66" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M90 120 H484 M102 170 H468 M180 74 L192 216 M280 74 L284 216 M380 74 L376 216" stroke="${METAL}" stroke-width="6" opacity=".8"/>
    <path d="${circ(160, 300, 32)}" fill="${K}"/><path d="${circ(160, 300, 14)}" fill="${METAL}"/><path d="${circ(410, 300, 32)}" fill="${K}"/><path d="${circ(410, 300, 14)}" fill="${METAL}"/>`);
  const LAND = [[350, 1050], [440, 1058], [530, 1050], [395, 1004], [485, 1004], [440, 958]];
  scenes.push(scene(p, "Warenkorb fuellt sich mit Mini-Monden", s, d,
    `#korb-ct{${abs(240, 1030, 520, 350)}transform-origin:50% 100%;}
     ${LAND.map(([x, y], i) => `#korb-m${i}{${abs(x, y, 80, 80)}transform-origin:50% 50%;}`).join("\n     ")}`,
    stk(`${LAND.map((_, i) => `      <div id="korb-m${i}" class="pc">${MINIMOON(p)}</div>`).join("\n")}
      <div id="korb-ct" class="STKC">${CART}</div>
${sparkDivs(p, [[200, 900], [850, 960]], 54)}`, p),
    `${pop("#korb-ct", 0, 0.85, 0.3, 0, 20)}
      // the little moons drop in from above (from below the text), one after another
${LAND.map(([, y], i) => { const at = f2(0.15 + i * 0.24); return `      gsap.set("#korb-m${i}", { opacity: 0 });
      tl.set("#korb-m${i}", { opacity: 1 }, ${at});
      tl.fromTo("#korb-m${i}", { y: ${770 - y}, rotation: ${-40 + i * 15} }, { y: 0, rotation: 0, duration: 0.25, ease: "power2.in", immediateRender: false }, ${at});
      tl.to("#korb-ct", { keyframes: { scaleY: [1, 0.95, 1.01, 1] }, duration: 0.2, ease: "none" }, ${f2(at + 0.25)});`; }).join("\n")}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= FRAGE + loop: a comment card with a mini moon and typing bars, a question badge; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const CARD = SV(680, 360, `<path d="M40 10 H640 C662 10 670 18 670 40 V250 C670 272 662 280 640 280 H190 L110 344 L126 280 H40 C18 280 10 272 10 250 V40 C10 18 18 10 40 10 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`);
  const QB = SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><text x="65" y="98" text-anchor="middle" font-family="Lilita One" font-size="90" fill="${K}" stroke="#fff" stroke-width="6" paint-order="stroke fill" letter-spacing="2">?</text>`);
  const hookIds = [`#${p}-mn`, `#${p}-sw`, ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-cd", "#frage-mi", "#frage-l0", "#frage-l1", "#frage-l2", "#frage-qb"];
  scenes.push(scene(p, "Kommentar-Frage und Loop", s, d, hookCss(p) + `
     #frage-cd{${abs(140, 715, 680, 360)}transform-origin:20% 100%;}
     #frage-mi{${abs(180, 755, 140, 140)}}
     ${[[360, 775, 380], [360, 835, 300], [180, 925, 560]].map(([x, y, w], i) => `#frage-l${i}{${abs(x, y, w, 30)}border-radius:15px;background:${INK};transform-origin:0% 50%;}`).join("\n     ")}
     #frage-qb{${abs(830, 730, 130, 130)}transform-origin:50% 50%;}`,
    hookBody(p) + `
      <div id="frage-cd" class="frage-stk">${CARD}</div>
      <div id="frage-mi">${MINIMOON(p)}</div>
${[0, 1, 2].map((i) => `      <div id="frage-l${i}"></div>`).join("\n")}
      <div id="frage-qb" class="frage-stk">${QB}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-cd", 0, 0.7, 0.3)}
${pop("#frage-mi", 0.05, 0.6, 0.25)}
${[0, 1, 2].map((i) => `      tl.fromTo("#frage-l${i}", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
      tl.fromTo("#frage-qb", { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#frage-qb", "{ y: [0, 10, 0] }", 1.1, f2(LOOP - 1.15), 0.6)}
${loopKF("#frage-cd", "{ y: [0, -6, 0] }", 0.4, f2(LOOP - 0.45), 0.9)}
${loopKF("#frage-mi", "{ rotation: [0, 10, 0, -10, 0] }", 0.4, f2(LOOP - 0.45), 1.2)}
      // loop (${LOOP}): hard switch in one frame - card gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night sky, faint stars that twinkle in whole periods (loop-seamless), a moon-dust floor =================
{
  const RS = mulberry32(1967);
  const ST = Array.from({ length: 34 }, () => ({ x: 20 + Math.floor(RS() * 1040), y: 40 + Math.floor(RS() * 1650), r: 2 + Math.floor(RS() * 4), a: 0.25 + RS() * 0.4 }));
  const TW = ST.slice(0, 10);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1128 0%, #141D45 55%, #1E2A5E 100%); }
    #bg-st, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-st" width="1080" height="1920" viewBox="0 0 1080 1920">
${ST.map((q, i) => `      <path id="bg-t${i}" d="${circ(q.x, q.y, q.r)}" fill="#fff" opacity="${f2(q.a)}"/>`).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1740 C300 1726 780 1726 1080 1740 L1080 1920 L0 1920 Z" fill="#2A3360"/>
      <path d="M0 1740 C300 1726 780 1726 1080 1740" fill="none" stroke="#4A5590" stroke-width="6"/>
      <path d="${ell(170, 1830, 70, 16)}" fill="#222A52"/><path d="${ell(560, 1870, 90, 18)}" fill="#222A52"/><path d="${ell(940, 1820, 54, 12)}" fill="#222A52"/>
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
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest, 205 px Lilita; "|" breaks it inside the word: SCHERZ- / ARTIKEL).
// "/" line break. "+" glues a word to the one before (no gap): counted as one word.
// "#" a date badge (the year in a red pill, 130 px Lilita, white digits with a 16 px outline; a dateline, not a caption word).
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Against orphans, over-wide lines and > 6 words (each change keeps the meaning): "Er liest einen / VERTRAG / zum Weltraum.", "Ein Stück / Mond für / WENIGE Dollar.",
// "Kein STAAT darf / ihn besitzen.", "Von Privat- / leuten steht / da NICHTS.", "Laut ihm: / KEINE Antwort.", "Und er startet / den VERKAUF.", "Trotzdem kaufen / Leute WEITER." ("Gekauft wird / trotzdem WEITER." passt nicht in 920 px),
// "Damit verdient / er MILLIONEN.", "Und was sagen / die JURISTEN?", "Das ist KEIN / echtes Eigentum.",
// "Sondern ein / SCHERZ-/ARTIKEL / zum Verschenken." (novelty gift), "Würdest du / ein Stück / MOND kaufen?".
const HOOKW = ["Er", "verkauft", "/", "den", "*MOND.", "/", "#Seit 1980"];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Sein", "Name:", "/", "Dennis", "*HOPE."] },
  { id: "c03", words: ["Aus", "den", "*USA."] },
  { id: "c04", words: ["Er", "liest", "einen", "/", "*VERTRAG", "/", "zum", "Weltraum."] },
  { id: "c05", words: ["Kein", "*STAAT", "darf", "/", "ihn", "besitzen."], shake: true },
  { id: "c06", words: ["Von", "Privat-", "/", "+leuten", "steht", "/", "da", "*NICHTS."] },
  { id: "c07", words: ["Also", "schreibt", "er", "/", "der", "*UNO."] },
  { id: "c08", words: ["Laut", "ihm:", "/", "*KEINE", "Antwort."] },
  { id: "c09", words: ["Und", "er", "startet", "/", "den", "*VERKAUF."] },
  { id: "c10", words: ["Ein", "Stück", "/", "Mond", "für", "/", "*WENIGE", "Dollar."] },
  { id: "c11", words: ["Damit", "verdient", "/", "er", "*MILLIONEN."] },
  { id: "c12", words: ["Und", "was", "sagen", "/", "die", "*JURISTEN?"] },
  { id: "c13", words: ["Das", "ist", "*KEIN", "/", "echtes", "Eigentum."] },
  { id: "c14", words: ["Sondern", "ein", "/", "!SCHERZ-|ARTIKEL", "/", "zum", "Verschenken."], shake: true },
  { id: "c15", words: ["Trotzdem", "kaufen", "/", "Leute", "*WEITER."] },
  { id: "c16", words: ["Würdest", "du", "/", "ein", "Stück", "/", "*MOND", "kaufen?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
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
    const txt = NUMDOT((k ? core(w).slice(1) : core(w)).replace(/</g, "&lt;")).replace(/\|/g, "<br/>");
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
    if (k === "br" || k === "#") return;
    if (!glue(w)) wc++;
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
      if (c.shake && !glue(w)) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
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
const PT = 205; // punchline size: the largest type in the film
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: 92px; line-height: 1.12; color: #fff; letter-spacing: 0; word-spacing: 0; }
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .w.gl { margin-left: 0; } .w.gr { margin-right: 0; }
    .g { display: inline-block; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.01em; }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: ${PT}px; line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 12px 0 #050814; }
    .yr { display: inline-block; margin: 14px 0 0; padding: 8px 34px 10px; border: 7px solid ${K}; border-radius: 24px; background: ${RED};
      font-family: 'Lilita One'; font-weight: 400; font-size: 130px; line-height: 1.0; letter-spacing: 0.02em; color: #fff;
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
  stack:      { eye: 1.06, ps: 1.0, px: -18, py: 4, bL: -16, bR: -10, tL: -2, tR: 4, mx: 0.35, my: 0.3, g: 0, aR: -20, aL: 70 },
  bonk:       { eye: 1.16, ps: 0.5, px: 0, py: -10, bL: -22, bR: -22, tL: 6, tR: 6, mx: 0.9, my: 1.3, jy: 8, g: 0, aR: -40, aL: 50 },
  proud:      { eye: 1.04, ps: 1, px: -16, py: 2, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -50, aL: 75 },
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

// ================= Klotz (rig from Folge 1-17; new gag: a mini parcel with his flag that tips over, a certificate stamped SCHERZARTIKEL) =================
// eyes always open: no mood closes the lids.
M.jawhold = { ...M.jawdrop, aL: 75 };
const LOOPK = C.c17[0];
const HILL_T = f2(C.c10[0] + 0.1);   // the mini parcel (a little moon hill) pops up beside him
const COIN_T = f2(C.c10[0] + 0.45);  // he pays: a coin flies onto the hill
const PLANT_T = f2(C.c10[0] + 1.0);  // his flag KLOTZ is planted
const TIP_T = f2(C.c10[0] + 1.85);   // ... and tips over
const GONE_T = C.c12[0];             // hill and flag gone at the cut to c12
const CERT_T = f2(C.c16[0] + 0.15);  // he holds up his certificate
const STAMP_T = f2(C.c16[0] + 0.95); // a stamp falls onto it
const HIT_T = f2(STAMP_T + 0.25);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "surprised"], [C.c06[0], "eager"], [C.c07[0], "happy"],
  [C.c08[0], "nervous"], [C.c09[0], "jawdrop"], [C.c10[0], "eager"], [f2(PLANT_T + 0.2), "proud"], [f2(TIP_T + 0.15), "jawdrop"],
  [C.c11[0], "impressed"], [C.c12[0], "curious"], [C.c13[0], "surprised"], [C.c14[0], "shock"], [C.c15[0], "impressed"],
  [C.c16[0], "proud"], [f2(HIT_T + 0.05), "jawhold"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { HILL_T, COIN_T, PLANT_T, TIP_T, GONE_T, CERT_T, STAMP_T, HIT_T, LOOPK };

const HILL = SV(300, 115, `<path d="M6 112 C14 40 80 8 150 8 C220 8 286 40 294 112 Z" fill="${MOON}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ell(96, 70, 26, 10)}" fill="${CRATER}"/><path d="${ell(196, 52, 18, 7)}" fill="${CRATER}"/><path d="${ell(160, 92, 14, 6)}" fill="${CRATER}"/>
  <path d="M60 48 C100 26 140 20 180 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>
  <path d="M40 104 C60 60 240 60 262 104" fill="none" stroke="${YEL}" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>`);
const KSTAMP = SV(220, 250, `<path d="${circ(110, 42, 36)}" fill="${BROWN}" stroke="${K}" stroke-width="8"/><path d="${rr(92, 72, 36, 60, 10)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(30, 126, 160, 72, 18)}" fill="${LEATHER}" stroke="${K}" stroke-width="8"/><path d="${rr(16, 196, 188, 46, 10)}" fill="${RED}" stroke="${K}" stroke-width="8"/>
  <path d="M96 26 A20 20 0 0 1 116 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>`);
const KPL = (s) => s.replace(/class="plate"/g, 'class="plate kplate"');

const p0 = M.shock;
const allProps = ["#k-hl", "#k-cn", "#k-fl", "#k-hs", "#k-uk", "#k-st"];
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set([${allProps.map((x) => `"${x}"`).join(", ")}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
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
{
  // the coin: from just left of his hand (a gap to his body) on an arc onto the hill
  const a = arcKF(0, 0, -150, 10, -120);
  kJs += `      // GAG 1 (${HILL_T}): "Ein Stueck Mond fuer wenige Dollar" - a mini parcel pops up, he pays with a coin, plants his flag KLOTZ ...
      tl.set("#k-hl", { opacity: 1 }, ${HILL_T});
      tl.fromTo("#k-hl", { scale: 0.3 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${HILL_T});
      tl.set("#k-cn", { opacity: 1 }, ${COIN_T});
      tl.fromTo("#k-cn", { x: 0, y: 0, rotation: 0 }, { keyframes: { x: [${a.xs.join(", ")}], y: [${a.ys.join(", ")}], rotation: [0, 720] }, duration: 0.4, ease: "none", immediateRender: false }, ${COIN_T});
      tl.set("#k-cn", { opacity: 0 }, ${f2(COIN_T + 0.4)});
      tl.set("#k-hs", { opacity: 1 }, ${f2(COIN_T + 0.4)});
      tl.fromTo("#k-hs", { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1, 0], rotation: [0, 90] }, duration: 0.4, ease: "sine.inOut", immediateRender: false }, ${f2(COIN_T + 0.4)});
      tl.set("#k-hs", { opacity: 0 }, ${f2(COIN_T + 0.8)});
      tl.set("#k-fl", { opacity: 1 }, ${PLANT_T});
      tl.fromTo("#k-fl", { y: -60 }, { y: 0, duration: 0.18, ease: "power2.in", immediateRender: false }, ${PLANT_T});
      tl.to("#k-hl", { keyframes: { scaleY: [1, 0.9, 1.03, 1], scaleX: [1, 1.04, 0.99, 1] }, duration: 0.25, ease: "none" }, ${f2(PLANT_T + 0.18)});
      tl.to("#k-fl", { keyframes: { rotation: [0, 4, -3, 2, 0] }, duration: 0.6, ease: "sine.inOut" }, ${f2(PLANT_T + 0.2)});
      // ... and the flag tips over (bounce.out never passes its end angle)
      tl.to("#k-fl", { rotation: -50, duration: 0.55, ease: "bounce.out" }, ${TIP_T});
      tl.set(["#k-hl", "#k-fl"], { opacity: 0 }, ${GONE_T});
      // GAG 2 (${CERT_T}): he proudly holds up his certificate - a stamp falls onto it: SCHERZ-/ARTIKEL
      tl.set("#k-uk", { opacity: 1 }, ${CERT_T});
      tl.fromTo("#k-uk", { scale: 0.6 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${CERT_T});
      tl.to("#k-uk", { keyframes: { rotation: [0, -1.5, 0, 1.5, 0] }, duration: 0.7, ease: "sine.inOut" }, ${f2(CERT_T + 0.25)});
      tl.set("#k-st", { opacity: 1 }, ${STAMP_T});
      tl.fromTo("#k-st", { y: -290 }, { y: 0, duration: 0.25, ease: "power2.in", immediateRender: false }, ${STAMP_T});
      tl.to("#k-st", { keyframes: { scaleY: [1, 0.86, 1.02, 1], scaleX: [1, 1.06, 0.99, 1] }, duration: 0.22, ease: "none" }, ${HIT_T});
      tl.set("#k-im", { opacity: 1 }, ${HIT_T});
      tl.fromTo("#k-im", { scale: 1.12 }, { scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, ${HIT_T});
      tl.to("#k-uk", { keyframes: { y: [0, 10, -3, 0] }, duration: 0.25, ease: "none" }, ${HIT_T});
      tl.to("#k-st", { y: -260, rotation: -14, duration: 0.35, ease: "power2.out" }, ${f2(HIT_T + 0.3)});
${loopKF("#k-st", "{ y: [-260, -272, -260] }", f2(HIT_T + 0.7), f2(LOOPK - HIT_T - 0.75), 0.7, ", immediateRender: false")}
      // loop (${LOOPK}): all props gone, frame-0 shock pose - all in this very frame
      tl.set([${allProps.map((x) => `"${x}"`).join(", ")}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK});
      tl.set("#k-im", { opacity: 0, scale: 1, rotation: -6 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, x: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK});
`;
}
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-body { position: absolute; inset: 0; }
    .k-prop { position: absolute; }
    .plate { border-radius: 16px; border: 7px solid ${K}; ${STK} }
    #k-hl { left: 350px; top: 1655px; width: 300px; height: 115px; transform-origin: 50% 100%; }
    #k-hs { left: 450px; top: 1600px; width: 60px; height: 60px; transform-origin: 50% 50%; }
    #k-cn { left: 597px; top: 1627px; width: 46px; height: 46px; transform-origin: 50% 50%; }
    #k-fl { left: 330px; top: 1440px; width: 290px; height: 250px; transform-origin: 275px 250px; }
    #k-fl-p { position: absolute; left: 268px; top: 0; width: 14px; height: 250px; border: 5px solid ${K}; border-radius: 7px; background: ${METAL}; }
    #k-uk { left: 222px; top: 1430px; width: 420px; height: 322px; transform-origin: 50% 100%; background: ${PAPER}; border: 8px solid ${K}; border-radius: 14px; ${STK} }
    #k-ub { position: absolute; left: 10px; top: 10px; right: 10px; bottom: 10px; border: 4px solid ${GOLDD}; border-radius: 8px; }
    #k-st { left: 360px; top: 1445px; width: 180px; height: 205px; transform-origin: 50% 100%; ${STK} }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-hl" class="k-prop">${HILL}</div>
    <div id="k-hs" class="k-prop">${TSPARK}</div>
    <div id="k-fl" class="k-prop"><div id="k-fl-p"></div>
${KPL(plate("k-fl-c", 0, 6, 272, 100, "KLOTZ", 72, `background:${MINT};`, "#fff"))}
    </div>
    <div id="k-cn" class="k-prop">${COIN}</div>
    <div id="k-uk" class="k-prop"><div id="k-ub"></div>
${KPL(plate("k-nm", 72, 12, 260, 104, "KLOTZ", 72, `background:${YEL};`))}
${KPL(plate("k-im", 32, 124, 340, 176, "SCHERZ-|ARTIKEL", 72, `background:rgba(255,59,59,.08);border-color:${RED};`, RED))}
    </div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-body">
${klotzSvg}
      </div>
    </div></div></div>
    <div id="k-st" class="k-prop k-stamp">${KSTAMP}</div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      gsap.set("#k-im", { rotation: -6, opacity: 0, scale: 1 });
${kJs}      window.__timelines["klotz"] = tl;
    })();
  </script>
</template>
`);

// ================= index.html + sound =================
const c = (id) => C[id][0];
const PUNCH_T = c("c14");
const sfx = [
  [0.0, "impact", 0.3], [0.0, "twinkle", 0.3], [0.3, "boing", 0.25],
  [c("c02"), "whoosh1", 0.3], [c("c02") + 0.05, "pop1", 0.35], [c("c02") + 0.2, "sparkle", 0.2], [c("c02") + 0.45, "jump", 0.25],
  [c("c03"), "pop2", 0.35], [c("c03") + 0.05, "ding", 0.25], [c("c03") + 0.4, "whoosh2", 0.2],
  [c("c04"), "pop1", 0.3], [c("c04") + 0.05, "unroll", 0.45], [c("c04") + 0.55, "pop2", 0.3],
  [c("c05"), "pop1", 0.3], ...[0, 1, 2].map((i) => [c("c05") + 0.55 + i * 0.22, "strike", 0.4]),
  [c("c06"), "pop2", 0.3], [c("c06") + 0.2, "magnify", 0.3], [c("c06") + 1.05, "ding", 0.25],
  [c("c07"), "pop1", 0.3], [c("c07") + 0.35, "flutter", 0.35], [c("c07") + 1.15, "whoosh1", 0.35], [c("c07") + 1.8, "sparkle", 0.3],
  [c("c08"), "pop2", 0.25], [c("c08") + 0.3, "creak", 0.4], [c("c08") + 0.6, "drop", 0.35], [c("c08") + 0.6, "spider", 0.3],
  [c("c09"), "pop1", 0.3], [c("c09") + 0.12, "twinkle", 0.3], [c("c09") + 0.25, "pop2", 0.3], [c("c09") + 1.4, "kaching", 0.35],
  [c("c10"), "whoosh2", 0.25], ...[0, 1, 2, 3, 4, 5].map((i) => [c("c10") + 0.05 + i * 0.22 + 0.42, "coin", 0.25]),
  [KLOTZ_INFO.HILL_T, "pop2", 0.3], [KLOTZ_INFO.COIN_T + 0.4, "coin", 0.35], [KLOTZ_INFO.PLANT_T + 0.18, "plant", 0.45], [KLOTZ_INFO.TIP_T, "flop", 0.45],
  [c("c11"), "kaching", 0.4], [c("c11") + 0.1, "coins", 0.35], [c("c11") + 0.25, "sparkle", 0.3],
  ...[0.4, 1.0, 1.6].map((k) => [c("c12") + k, "gavel", 0.5]),
  [c("c13"), "pop1", 0.3], [c("c13") + 0.35, "boing", 0.3],
  [PUNCH_T + 0.15, "whoosh2", 0.3], [PUNCH_T + 0.35, "stamp", 0.6], [PUNCH_T + 0.35, "impact", 0.35],
  [c("c15"), "pop1", 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => [c("c15") + 0.15 + i * 0.24 + 0.25, "drop", 0.3]), [c("c15") + 0.4, "cart", 0.3],
  [c("c16"), "pop1", 0.3], [KLOTZ_INFO.CERT_T, "pop2", 0.3], [KLOTZ_INFO.STAMP_T, "whoosh1", 0.3], [KLOTZ_INFO.HIT_T, "stamp", 0.55], [KLOTZ_INFO.HIT_T + 0.1, "boing", 0.3],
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
      <audio id="music-moon" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
