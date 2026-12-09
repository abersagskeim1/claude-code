// Generator for Folge 23 "Der Creeper war ein Fehler" (2009; Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-22 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside or after numbers is its own element, plates for platefit, counters/plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop,
// every new scene is visible in its first frame, number and unit stay together (protected space),
// the first word of every caption comes ~2 frames before its cut, no dimming at a scene exit.
// New in Folge 23 (all own drawings; NO game graphics, no logo, no face on the creature): an abstract green block tower with a "?"
// instead of a face (own generic leaf texture), a pink cuboid pig (round snout, curly tail), a developer screen with fantasy code
// (coloured bars, no real code), a hoodie silhouette from behind and from the front (no face, no name), a CSS-3D pig model turning
// over a glowing 3D grid with an axis gizmo, a blueprint with dimension arrows and the plates HÖHE / LÄNGE that swap, two crossing
// double arrows, the pig that tips up (legs stay below), the tower assembling, a trash bin with a hesitating cursor, a leaf paint
// roller, a soft comic explosion cloud (no white, no flicker), a name tag "CREEPER" (text only), a speech bubble, a golden picture
// frame with an error badge and quote marks, crown + trophy + spotlights, a light bulb and a comment input bar.
// Klotz gag: he grabs a wrench and "rebuilds" himself - poof - and stands on his head, grinning (33.4 s ff). At the loop wrench and
// cloud are gone and he is upright in the frame-0 shock pose again. Klotz stays at his usual place (x 700-960, y 1480-1766).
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
const SEA = "#5BB8E8", BLUE = "#2F6FD6", CYAN = "#4FD8FF";
const GOLD = "#FFC93C", GOLDD = "#C98A14", PAPER = "#FFF6E3", INK = "#C9CFE6";
const PINK = "#FF8FB4", PINKD = "#D9628C", PINKL = "#FFC4D8";
const LG = "#3DAA4E", LGD = "#23803A", LGL = "#8EE07A", LGS = "#17562A";
const WOOD = "#B06A34", WOODD = "#7A4520", HOOD = "#3A4580", HOODD = "#28305E", SCREEN = "#101B38";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.0], ["c03", 2.4], ["c04", 2.0], ["c05", 2.3], ["c06", 2.0], ["c07", 2.7], ["c08", 2.0], ["c09", 1.9],
  ["c10", 2.0], ["c11", 2.4], ["c12", 2.0], ["c13", 1.9], ["c14", 2.6], ["c15", 2.7], ["c16", 2.7], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, spiel: C.c02, dev: C.c03, modell: C.c04, mass: C.c05, kreuz: C.c06, hoch: C.c07, wesen: C.c08, loeschen: C.c09,
  gruen: C.c10, boom: C.c11, name: C.c12, sagt: C.c13, zitat: C.c14, ruhm: C.c15, frage: [C.c16[0], DUR],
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
// a cuboid in pseudo-3D: front rect (x, y, w, h), the depth goes up-right by (dx, dy); faces: top, side, front
const CUB = (x, y, w, h, dx, dy, cf, cs, ct, sw = 6) => `<path d="M${x} ${y} L${x + dx} ${y - dy} H${x + w + dx} L${x + w} ${y} Z" fill="${ct}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>
  <path d="M${x + w} ${y} L${x + w + dx} ${y - dy} V${y + h - dy} L${x + w} ${y + h} Z" fill="${cs}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>
  <path d="M${x} ${y} H${x + w} V${y + h} H${x} Z" fill="${cf}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>`;
// own generic leaf texture (rounded leaves with a vein, no pixels): base colour + light and dark leaves
const LEAFPAT = (id, base, a, b) => `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse">
  <rect width="64" height="64" fill="${base}"/>
  <path d="${ell(18, 18, 14, 7)}" transform="rotate(35 18 18)" fill="${a}"/><path d="M8 11 L28 25" stroke="${b}" stroke-width="2.5" stroke-linecap="round"/>
  <path d="${ell(46, 46, 14, 7)}" transform="rotate(-30 46 46)" fill="${b}"/><path d="M34 53 L58 39" stroke="${a}" stroke-width="2.5" stroke-linecap="round"/>
  <path d="${ell(50, 14, 9, 5)}" transform="rotate(-50 50 14)" fill="${a}" opacity=".7"/><path d="${ell(14, 50, 9, 5)}" transform="rotate(60 14 50)" fill="${b}" opacity=".7"/></pattern>`;
const LEAFDEFS = (p) => LEAFPAT(`${p}-lf`, LG, LGL, LGD) + LEAFPAT(`${p}-lfs`, LGD, LG, LGS) + LEAFPAT(`${p}-lft`, "#5CC662", "#A8EE90", LG);
// the "?" instead of a face (drawn, not a font character; ~125 px tall at tower scale, smaller than the punchline letters)
const QMARK = (id, cx = 155, cy = 156, s = 1) => `<g id="${id}"><g transform="translate(${cx} ${cy}) scale(${s})">
  <path d="M-36 -26 C-36 -62 38 -64 38 -28 C38 -2 2 0 2 28" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/>
  <path d="${circ(2, 58, 14)}" fill="${K}"/></g></g>`;
// the abstract block tower (viewBox 340 x 680): four leg stubs, a tall body block, a head block with a "?"; mode pink | green | wipe
const TOWERPARTS = (p, cf, cs, ct) => ({
  // three stacked cubes, slightly staggered (a playful block tower, no legs): bottom (lg), middle (bd), top with the "?" (hd)
  lg: CUB(18, 456, 270, 206, 36, 28, cf, cs, ct),
  bd: CUB(52, 268, 236, 190, 36, 28, cf, cs, ct),
  hd: CUB(24, 44, 262, 226, 36, 28, cf, cs, ct),
});
const TOWER = (p, mode = "green", qs = 1) => {
  const pk = TOWERPARTS(p, PINK, PINKD, PINKL), gr = TOWERPARTS(p, `url(#${p}-lf)`, `url(#${p}-lfs)`, `url(#${p}-lft)`);
  const use = mode === "pink" ? pk : gr;
  const shine = `<path d="M44 70 V130" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>`;
  if (mode !== "wipe") return SV(340, 680, `<defs>${LEAFDEFS(p)}</defs>
  <g id="${p}-lg">${use.lg}</g><g id="${p}-bd">${use.bd}</g><g id="${p}-hd">${use.hd}${shine}</g>${QMARK(`${p}-q`, 155, 156, qs)}`);
  return SV(340, 680, `<defs>${LEAFDEFS(p)}<clipPath id="${p}-wc"><rect id="${p}-wr" x="-20" y="-20" width="380" height="720"/></clipPath></defs>
  <g id="${p}-lg">${pk.lg}</g><g id="${p}-bd">${pk.bd}</g><g id="${p}-hd">${pk.hd}</g>
  <g id="${p}-gl" clip-path="url(#${p}-wc)">${gr.lg}${gr.bd}${gr.hd}</g>${shine}${QMARK(`${p}-q`)}`);
};
const TW = 300, TH = 600; // tower size on screen (bottom <= 1420 when top = 820)
// the pink cuboid pig (side view, viewBox 300 x 200): body block, four legs, head block with a ROUND snout, ear, curly tail
const PIG = (p) => SV(300, 200, `<path id="${p}-tl" d="M30 92 q-22 -4 -18 -20 q4 -14 16 -6 q8 8 -4 14" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  ${CUB(70, 168, 30, 26, 12, 9, PINKD, PINKD, PINKL, 5)}${CUB(170, 168, 30, 26, 12, 9, PINKD, PINKD, PINKL, 5)}
  ${CUB(30, 74, 180, 98, 24, 18, PINK, PINKD, PINKL)}
  ${CUB(46, 168, 30, 28, 12, 9, PINK, PINKD, PINKL, 5)}${CUB(150, 168, 30, 28, 12, 9, PINK, PINKD, PINKL, 5)}
  ${CUB(190, 52, 84, 92, 14, 11, PINK, PINKD, PINKL)}
  <path d="M206 42 L222 14 L238 41 Z" fill="${PINKD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${ell(274, 104, 20, 24)}" fill="${PINKD}" stroke="${K}" stroke-width="6"/><path d="${ell(268, 96, 4, 6)}" fill="${K}"/><path d="${ell(278, 112, 4, 6)}" fill="${K}"/>
  <path d="${circ(238, 84, 7)}" fill="${K}"/><path d="${circ(240, 82, 2.4)}" fill="#fff"/>`);

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`)
  .replace(/(\d)\.(?!\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 0 0 ${g}em;">.</span>`);
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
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

// ================= HOOK picture (frame 0 = thumbnail motif): the tall green block tower with "?" and the small pink pig model =================
const HOOKSTARS = [[125, 900], [930, 930], [900, 1190]];
const hookCss = (p) => `
   #${p}-tw{${abs(180, 832, 390, 780)}transform-origin:50% 100%;}
   #${p}-pg{${abs(610, 1296, 195, 130)}transform-origin:50% 100%;}`;
const hookBody = (p) => `      <div id="${p}-tw" class="${p}-stk">${TOWER(p, "green", 0.74)}</div>
      <div id="${p}-pg" class="${p}-stk">${PIG(p + "-pig")}</div>
${SPARKS(p, HOOKSTARS, 50)}`;
const hookSet = (p) => `      gsap.set("#${p}-q", { svgOrigin: "155 156" }); gsap.set("#${p}-pig-tl", { svgOrigin: "30 92" });`;
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${loopKF(`#${p}-q`, "{ y: [0, -6, 0, 6, 0], rotation: [0, -6, 0, 6, 0] }", t0, d, 1.3, ex)}
${loopKF(`#${p}-tw`, "{ scaleY: [1, 0.985, 1] }", t0, d, 0.9, ex)}
${loopKF(`#${p}-pg`, "{ y: [0, -10, 0] }", t0, d, 0.65, ex)}
${loopKF(`#${p}-pig-tl`, "{ rotation: [0, 20, 0, -20, 0] }", t0, d, 0.5, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: gruener Block-Turm mit Fragezeichen, kleines rosa Schweine-Modell", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= SPIEL: the plain-text plate MINECRAFT (no logo) and plain toy blocks that drop and stack (c02) =================
const TOY = (c1, c2, c3) => SV(150, 150, CUB(8, 46, 100, 96, 34, 34, c1, c2, c3, 7) + `<path d="M22 60 V110" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/>`);
{
  const p = "spiel";
  const [s, d] = S(p);
  const BL = [ // x, y, colours (bottom row first)
    [220, 1270, [YEL, GOLDD, "#FFE98A"]], [330, 1270, [SEA, BLUE, "#A6DBF5"]], [440, 1270, [PINK, PINKD, PINKL]], [550, 1270, ["#B58CFF", "#7E55D6", "#D5C2FF"]],
    [275, 1170, [RED, "#B82424", "#FF8A8A"]], [385, 1170, [YEL, GOLDD, "#FFE98A"]], [495, 1170, [SEA, BLUE, "#A6DBF5"]],
    [330, 1070, ["#B58CFF", "#7E55D6", "#D5C2FF"]], [440, 1070, [PINK, PINKD, PINKL]], [385, 970, [RED, "#B82424", "#FF8A8A"]]];
  scenes.push(scene(p, "Schild MINECRAFT (nur Schrift), Spielzeug-Bloecke stapeln sich", s, d,
    BL.map(([x, y], i) => `#spiel-b${i}{${abs(x, y, 150, 150)}transform-origin:50% 100%;}`).join("\n     ") + `
     #spiel-pl{transform-origin:50% 50%;}`,
    `${plate("spiel-pl", 190, 640, 700, 150, "MINECRAFT", 100, `background:${CREAM};`)}
${BL.map(([, , c], i) => `      <div id="spiel-b${i}" class="spiel-stk">${TOY(...c)}</div>`).join("\n")}
${SPARKS(p, [[860, 1000], [880, 1300]], 52)}`,
    `${popWhole("#spiel-pl", 0)}
${BL.map((_, i) => i < 4 ? pop(`#spiel-b${i}`, 0, 0.8, 0.25) :
    `      tl.fromTo("#spiel-b${i}", { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power2.in", immediateRender: true }, ${f2(0.15 + (i - 4) * 0.13)});
      tl.to("#spiel-b${i}", { keyframes: { scaleY: [1, 0.9, 1], scaleX: [1, 1.05, 1] }, duration: 0.18, ease: "none" }, ${f2(0.37 + (i - 4) * 0.13)});`).join("\n")}
${loopKF("#spiel-pl", "{ y: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= DEV: the developer from behind (hoodie silhouette, no face) at a screen with fantasy code and the pink pig (c03) =================
const CODE = [[0, 120, PINK], [0, 220, CYAN], [30, 160, YEL], [30, 90, "#fff"], [60, 200, CYAN], [30, 140, PINK], [0, 80, YEL], [0, 180, "#B58CFF"]];
{
  const p = "dev";
  const [s, d] = S(p);
  const MON = SV(780, 600, `<path d="M330 520 H450 L470 580 H310 Z" fill="#4A5280" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${rr(240, 570, 300, 26, 13)}" fill="#5A6290" stroke="${K}" stroke-width="7"/>
    <path d="${rr(6, 6, 768, 520, 34)}" fill="#2B3150" stroke="${K}" stroke-width="9"/>
    <path d="${rr(34, 34, 712, 464, 16)}" fill="${SCREEN}"/>
    <path d="M34 50 Q34 34 50 34 H730 Q746 34 746 50 V84 H34 Z" fill="#26325C"/>
    ${[0, 1, 2].map((i) => `<path d="${circ(66 + i * 34, 59, 10)}" fill="${[RED, YEL, "#5BD08A"][i]}"/>`).join("")}
    <path d="M396 84 V498" stroke="#26325C" stroke-width="6"/>
    ${CODE.map(([ind, w, c], i) => `<g id="${p}-c${i}"><path d="M${70 + ind} ${118 + i * 46} H${70 + ind + w}" stroke="${c}" stroke-width="18" stroke-linecap="round" opacity=".9"/></g>`).join("")}
    <path id="${p}-cur" d="M${70 + 30 + 160 + 34} ${118 + 2 * 46 - 16} V${118 + 2 * 46 + 16}" stroke="#fff" stroke-width="7"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${420 + i * 60} 300 V490 M420 ${300 + i * 38} H720" stroke="${CYAN}" stroke-width="2" opacity=".25"/>`).join("")}
    <svg x="440" y="150" width="270" height="180" viewBox="0 0 300 200" overflow="visible"><g id="${p}-sp">${PIG(p + "-pig").replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</g></svg>`);
  const HOODIE = SV(380, 440, `<path d="M10 440 Q14 250 120 222 L260 222 Q366 250 370 440 Z" fill="${HOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M190 236 V440" stroke="${HOODD}" stroke-width="8"/>
    <path d="M96 236 Q60 120 112 50 Q150 6 190 6 Q230 6 268 50 Q320 120 284 236 Q190 262 96 236 Z" fill="${HOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M190 14 Q178 120 190 250" fill="none" stroke="${HOODD}" stroke-width="7"/>
    <path d="M120 70 Q150 30 186 24" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".22"/>`);
  const DESK = SV(840, 70, `<path d="${rr(0, 0, 840, 44, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="M40 60 V70 M800 60 V70" stroke="${K}" stroke-width="10"/><path d="M30 14 H800" stroke="#D08A4E" stroke-width="6" stroke-linecap="round" opacity=".7"/>`);
  scenes.push(scene(p, "Hoodie-Silhouette von hinten am Bildschirm mit Fantasie-Code und rosa Schwein", s, d,
    `#dev-mn{${abs(190, 700, 700, 538)}transform-origin:50% 100%;}
     #dev-dk{${abs(120, 1256, 840, 70)}}
     #dev-hd{${abs(150, 1000, 380, 440)}transform-origin:50% 100%;}`,
    `      <div id="dev-mn" class="dev-stk">${MON}</div>
      <div id="dev-dk" class="dev-stk">${DESK}</div>
      <div id="dev-hd">${HOODIE}</div>`,
    `${pop("#dev-mn", 0, 0.9, 0.3)}
${pop("#dev-hd", 0, 0.85, 0.3, 0, 30)}
      // typing: the code bars grow line by line, the cursor blinks in whole periods, the pig on the screen turns a little
${CODE.map((c, i) => `      gsap.set("#dev-c${i}", { svgOrigin: "${70 + c[0]} ${118 + i * 46}" });
      tl.fromTo("#dev-c${i}", { scaleX: ${i < 3 ? 1 : 0} }, { scaleX: 1, duration: 0.2, ease: "power1.out", immediateRender: true }, ${f2(0.1 + i * 0.2)});`).join("\n")}
${loopKF("#dev-cur", "{ opacity: [1, 1, 0, 0, 1] }", 0, f2(d - 0.1), 0.5)}
      gsap.set("#dev-sp", { svgOrigin: "150 196" });
${loopKF("#dev-sp", "{ rotation: [0, -4, 0, 4, 0], y: [0, -6, 0, -6, 0] }", 0.2, f2(d - 0.3), 1.0)}
${loopKF("#dev-hd", "{ rotation: [0, -1.5, 0, 1.5, 0], y: [0, 3, 0, 3, 0] }", 0.35, f2(d - 0.45), 0.5)}`));
}

// ================= MODELL: a CSS-3D pink cuboid pig turns over a glowing 3D grid, axis gizmo (c04) =================
{
  const p = "modell";
  const [s, d] = S(p);
  // one cuboid made of six faces: w x h x d, centre at (x, y, z) relative to the model's centre
  const BOX = (id, w, h, dp, x, y, z, cols, inner = "") => {
    const [fr, sd, tp] = cols;
    const face = (n, fw, fh, tf, bg, ch = "") => `<div id="${id}-${n}" class="m-fc" style="width:${fw}px;height:${fh}px;left:${-fw / 2}px;top:${-fh / 2}px;background:${bg};transform:${tf};">${ch}</div>`;
    return `<div id="${id}" class="m-bx" style="transform:translate3d(${x}px,${y}px,${z}px);">
          ${face("f", w, h, `translateZ(${dp / 2}px)`, fr)}${face("b", w, h, `rotateY(180deg) translateZ(${dp / 2}px)`, sd)}
          ${face("r", dp, h, `rotateY(90deg) translateZ(${w / 2}px)`, inner ? fr : sd, inner)}${face("l", dp, h, `rotateY(-90deg) translateZ(${w / 2}px)`, sd)}
          ${face("t", w, dp, `rotateX(90deg) translateZ(${h / 2}px)`, tp)}${face("u", w, dp, `rotateX(-90deg) translateZ(${h / 2}px)`, PINKD)}</div>`;
  };
  const snout = `<div id="${p}-sn" style="position:absolute;left:38px;top:58px;width:74px;height:62px;border-radius:50%;background:${PINKD};border:6px solid ${K};">
            <div id="${p}-n0" style="position:absolute;left:14px;top:16px;width:12px;height:18px;border-radius:50%;background:${K};"></div><div id="${p}-n1" style="position:absolute;left:36px;top:16px;width:12px;height:18px;border-radius:50%;background:${K};"></div></div>
            <div id="${p}-e0" style="position:absolute;left:24px;top:22px;width:18px;height:18px;border-radius:50%;background:${K};"></div><div id="${p}-e1" style="position:absolute;left:108px;top:22px;width:18px;height:18px;border-radius:50%;background:${K};"></div>`;
  const cols = [PINK, PINKD, PINKL];
  const PIG3 = `${BOX(`${p}-bd`, 220, 130, 150, -20, 0, 0, cols)}
        ${BOX(`${p}-hd`, 150, 140, 150, 140, -30, 0, cols, snout)}
        ${[[-100, 55], [40, 55], [-100, -55], [40, -55]].map(([x, z], i) => BOX(`${p}-l${i}`, 42, 70, 42, x, 95, z, cols)).join("\n        ")}`;
  // the glowing perspective grid (clipped to its own box x 110-970)
  const rows = [0, 28, 62, 104, 156, 220, 290], cols2 = Array.from({ length: 17 }, (_, i) => i - 8);
  const GRID = `<svg viewBox="110 1130 860 280" width="100%" height="100%"><defs><linearGradient id="${p}-gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CYAN}" stop-opacity=".15"/><stop offset="1" stop-color="${CYAN}" stop-opacity=".75"/></linearGradient></defs>
      <path d="M110 1130 H970 V1410 H110 Z" fill="#14224A"/>
      <path d="${rows.map((y) => `M110 ${1134 + y} H970`).join(" ")} ${cols2.map((i) => `M${540 + i * 46} 1134 L${540 + i * 150} 1430`).join(" ")}" stroke="url(#${p}-gg)" stroke-width="4"/></svg>`;
  const GIZMO = SV(170, 170, `<path d="M40 130 H150" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M40 130 H150" stroke="${RED}" stroke-width="8" stroke-linecap="round"/><path d="M150 116 L168 130 L150 144 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 130 V22" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M40 130 V22" stroke="#5BD08A" stroke-width="8" stroke-linecap="round"/><path d="M26 22 L40 4 L54 22 Z" fill="#5BD08A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 130 L96 78" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M40 130 L96 78" stroke="${SEA}" stroke-width="8" stroke-linecap="round"/><path d="${circ(40, 130, 12)}" fill="#fff" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "3D-Modell: rosa Quader-Schwein dreht sich ueber leuchtendem Gitter", s, d,
    `#modell-gr{${abs(110, 1130, 860, 280)}border-radius:30px;overflow:hidden;border:7px solid ${K};}
     #modell-st{position:absolute;left:540px;top:1080px;width:0;height:0;perspective:1600px;perspective-origin:0 -500px;}
     #modell-pig{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;}
     .m-bx{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;}
     .m-fc{position:absolute;box-sizing:border-box;border:6px solid ${K};backface-visibility:hidden;}
     #modell-sh{${abs(330, 1210, 420, 80)}border-radius:50%;background:rgba(5,8,20,.45);}
     #modell-gz{${abs(150, 640, 170, 170)}transform-origin:24% 76%;}`,
    `      <div id="modell-gr">${GRID}</div>
      <div id="modell-sh"></div>
      <div id="modell-st"><div id="modell-pig">
        ${PIG3}
      </div></div>
      <div id="modell-gz">${GIZMO}</div>`,
    `      tl.fromTo("#modell-pig", { rotationX: 0, rotationY: -35, scale: 1.25 }, { rotationX: 0, rotationY: 145, scale: 1.4, duration: ${d}, ease: "none", immediateRender: true }, 0);
${pop("#modell-gr", 0, 0.92, 0.3)}
${pop("#modell-gz", 0, 0.7, 0.3, -20)}
${loopKF("#modell-gz", "{ rotation: [0, -6, 0, 6, 0] }", 0.35, f2(d - 0.45), 1.0)}
${loopKF("#modell-sh", "{ scaleX: [1, 0.92, 1] }", 0, f2(d - 0.1), 0.95)}`));
}

// ================= MASS: a blueprint with the pig in side view, dimension arrows and the plates HÖHE / LÄNGE that swap places (c05) =================
const DIMH = (len) => SV(len, 60, `<path d="M8 30 H${len - 8} M8 8 V52 M${len - 8} 8 V52" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M8 30 L34 16 V44 Z M${len - 8} 30 L${len - 34} 16 V44 Z" fill="#fff"/>`);
const DIMV = (len) => SV(60, len, `<path d="M30 8 V${len - 8} M8 8 H52 M8 ${len - 8} H52" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M30 8 L16 34 H44 Z M30 ${len - 8} L16 ${len - 34} H44 Z" fill="#fff"/>`);
{
  const p = "mass";
  const [s, d] = S(p);
  const A = [40, 60], B = [290, 566]; // plate spots inside the panel: next to the height arrow / under the length arrow
  scenes.push(scene(p, "Bauplan mit Masspfeilen, Schilder HOEHE und LAENGE tauschen", s, d,
    `#mass-pn{${abs(120, 690, 840, 730)}border:8px solid ${K};border-radius:40px;background-color:#1E4F9A;
       background-image:linear-gradient(rgba(255,255,255,.14) 3px, transparent 3px),linear-gradient(90deg, rgba(255,255,255,.14) 3px, transparent 3px);background-size:56px 56px;}
     #mass-pg{${abs(230, 250, 420, 280)}}
     #mass-dh{${abs(230, 520, 420, 60)}} #mass-dv{${abs(140, 250, 60, 280)}}
     #mass-ph, #mass-pl{z-index:3;}`,
    `      <div id="mass-pn" class="mass-stk">
        <div id="mass-pg">${PIG("mass-pig")}</div>
        <div id="mass-dh">${DIMH(420)}</div><div id="mass-dv">${DIMV(280)}</div>
  ${plate("mass-ph", A[0], A[1], 310, 136, "HÖHE", 80, `background:${YEL};`)}
  ${plate("mass-pl", B[0], B[1], 310, 136, "LÄNGE", 80, `background:${SEA};`)}
      </div>`,
    `${pop("#mass-pn", 0, 0.92, 0.3)}
      gsap.set("#mass-pig-tl", { svgOrigin: "30 92" });
${loopKF("#mass-pig-tl", "{ rotation: [0, 20, 0, -20, 0] }", 0, f2(d - 0.1), 0.5)}
      // the two plates swap places on curved paths (as a whole, no scaling): the numbers are mixed up
      tl.to("#mass-ph", { keyframes: { x: [0, 200, ${B[0] - A[0]}], y: [0, 140, ${B[1] - A[1]}], rotation: [0, 10, 0] }, duration: 0.6, ease: "power1.inOut" }, 0.7);
      tl.to("#mass-pl", { keyframes: { x: [0, -220, ${A[0] - B[0]}], y: [0, -380, ${A[1] - B[1]}], rotation: [0, -10, 0] }, duration: 0.6, ease: "power1.inOut" }, 0.7);
      tl.to(["#mass-dh", "#mass-dv"], { keyframes: { opacity: [1, 0.35, 1] }, duration: 0.6, ease: "sine.inOut" }, 0.7);
      tl.to("#mass-pg", { keyframes: { rotation: [0, -3, 3, 0] }, duration: 0.4, ease: "none" }, 1.35);`));
}

// ================= KREUZ: two big double arrows (height / length) rotate and cross into each other's place, a swap icon (c06) =================
const DARROW = (len, col) => SV(len, 100, `<path d="M70 32 H${len - 70} V68 H70 Z" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M6 50 L80 6 V94 Z M${len - 6} 50 L${len - 80} 6 V94 Z" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M78 42 H${len - 78}" stroke="#fff" stroke-width="6" opacity=".4"/>`);
{
  const p = "kreuz";
  const [s, d] = S(p);
  const SWAP = SV(240, 240, `<path d="${circ(120, 120, 112)}" fill="${PAPER}" stroke="${K}" stroke-width="9"/>
    <g id="${p}-sa"><path d="M58 104 A64 64 0 0 1 172 82" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M58 104 A64 64 0 0 1 172 82" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
    <path d="M150 58 L196 70 L176 112 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M182 136 A64 64 0 0 1 68 158" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M182 136 A64 64 0 0 1 68 158" fill="none" stroke="${BLUE}" stroke-width="11" stroke-linecap="round"/>
    <path d="M90 182 L44 170 L64 128 Z" fill="${BLUE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`);
  scenes.push(scene(p, "Zwei Doppelpfeile kreuzen sich und tauschen", s, d,
    `#kreuz-a, #kreuz-b{${abs(260, 1000, 560, 100)}transform-origin:50% 50%;}
     #kreuz-sw{${abs(660, 720, 240, 240)}transform-origin:50% 50%;}`,
    `      <div id="kreuz-a" class="kreuz-stk">${DARROW(560, YEL)}</div>
      <div id="kreuz-b" class="kreuz-stk">${DARROW(560, SEA)}</div>
      <div id="kreuz-sw" class="kreuz-stk">${SWAP}</div>`,
    `      // a: vertical (height) at the left -> horizontal at the bottom; b: horizontal (length) at the bottom -> vertical at the left
      tl.fromTo("#kreuz-a", { x: -240, y: -10, rotation: 90, scale: 0.8 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#kreuz-b", { x: 0, y: 280, rotation: 0, scale: 0.8 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#kreuz-a", { keyframes: { x: [-240, -120, 0], y: [-10, 135, 280], rotation: [90, 135, 180] }, duration: 1.0, ease: "power1.inOut" }, 0.3);
      tl.to("#kreuz-b", { keyframes: { x: [0, -120, -240], y: [280, 135, -10], rotation: [0, 45, 90] }, duration: 1.0, ease: "power1.inOut" }, 0.3);
${popWhole("#kreuz-sw", 0.2, -40)}
      gsap.set("#kreuz-sa", { svgOrigin: "120 120" });
      tl.fromTo("#kreuz-sa", { rotation: 0 }, { rotation: 360, duration: ${f2(d - 0.35)}, ease: "none", immediateRender: true }, 0.25);
      tl.to(["#kreuz-a", "#kreuz-b"], { keyframes: { scale: [1, 1.06, 1] }, duration: 0.3, ease: "none" }, 1.3);`));
}

// ================= HOCH: the lying pink pig tips up into the vertical; the four legs stay below and then shuffle under it (c07) =================
{
  const p = "hoch";
  const [s, d] = S(p);
  const PX = 420, PY = 1320; // pivot: bottom-left corner of the body
  const LEGX = [450, 520, 690, 760], LEGS2 = [256, 294, 332, 370];
  const VB = [130, 712, 840, 708];
  const ART = `<svg viewBox="${VB.join(" ")}" width="100%" height="100%" overflow="visible">
    <path d="${ell(560, 1408, 330, 10)}" fill="rgba(5,8,20,.45)"/>
    <path d="M150 1410 H930" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".5"/>
    ${LEGX.map((x, i) => `<g id="${p}-l${i}">${CUB(x, 1320, 40, 86, 12, 9, i % 2 ? PINKD : PINK, PINKD, PINKL, 6)}</g>`).join("")}
    <g id="${p}-pg">
      ${CUB(PX, 1150, 380, 170, 26, 20, PINK, PINKD, PINKL)}
      <path d="M440 1176 H560" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>
      <path d="M420 1210 q-24 -6 -20 -24 q4 -14 18 -6 q8 8 -4 14" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
      ${CUB(800, 1110, 120, 130, 18, 14, PINK, PINKD, PINKL)}
      <path d="M818 1100 L836 1064 L854 1100 Z" fill="${PINKD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
      <path d="${ell(922, 1176, 24, 30)}" fill="${PINKD}" stroke="${K}" stroke-width="6"/><path d="${ell(916, 1166, 4.5, 7)}" fill="${K}"/><path d="${ell(928, 1186, 4.5, 7)}" fill="${K}"/>
      <path d="${circ(866, 1150, 8)}" fill="${K}"/>
    </g>
    <g id="${p}-ar"><path id="${p}-arc" d="M880 1020 Q860 820 640 800" fill="none" stroke="${YEL}" stroke-width="16" stroke-linecap="round" stroke-dasharray="380" stroke-dashoffset="380"/>
      <path id="${p}-ah" d="M650 770 L600 800 L652 832 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round" opacity="0"/></g>
  </svg>`;
  scenes.push(scene(p, "Das rosa Schwein kippt in die Senkrechte, Beine bleiben unten", s, d,
    `#hoch-art{${abs(...VB)}}`,
    `      <div id="hoch-art" class="hoch-stk">${ART}</div>`,
    `${pop("#hoch-art", 0, 0.92, 0.25)}
      gsap.set("#hoch-pg", { svgOrigin: "${PX} ${PY}" });
      // the arrow shows the turn, then the body (with the head) tips up around its bottom-left corner
      tl.to("#hoch-arc", { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, 0.15);
      tl.set("#hoch-ah", { opacity: 1 }, 0.42);
      tl.to("#hoch-pg", { keyframes: { rotation: [0, -60, -94, -88, -90] }, duration: 0.75, ease: "power1.inOut" }, 0.5);
      tl.to("#hoch-ar", { opacity: 0, duration: 0.2, ease: "power1.out" }, 1.25);
      // the legs stay down and shuffle under the standing body
${LEGX.map((x, i) => `      tl.to("#hoch-l${i}", { keyframes: { x: [0, ${f1((LEGS2[i] - x) * 0.5)}, ${LEGS2[i] - x}], y: [0, -14, 0] }, duration: 0.45, ease: "power1.inOut" }, ${f2(1.35 + i * 0.07)});`).join("\n")}
      tl.to("#hoch-pg", { keyframes: { y: [0, -18, 0] }, duration: 0.3, ease: "sine.inOut" }, 1.95);
${loopKF("#hoch-pg", "{ rotation: [-90, -88, -90, -92, -90] }", 2.25, f2(d - 2.35), 0.35)}`));
}

// ================= WESEN: the tall pink thing assembles block by block, a "?" pops up instead of a face (c08) =================
{
  const p = "wesen";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ein komisches Wesen entsteht: hoher rosa Block-Turm mit Fragezeichen", s, d,
    `#wesen-tw{${abs(380, 820, TW, TH)}transform-origin:50% 100%;}
     #wesen-dt{${abs(200, 1300, 200, 120)}}`,
    `      <div id="wesen-tw" class="wesen-stk">${TOWER(p, "pink")}</div>
      <div id="wesen-dt">${SV(200, 120, [[40, 80, 34], [100, 60, 44], [160, 84, 30]].map(([x, y, r], i) => `<path id="wesen-pf${i}" d="${circ(x, y, r)}" fill="${INK}" stroke="${K}" stroke-width="6"/>`).join(""))}</div>
${SPARKS(p, [[200, 900], [880, 860], [890, 1250]], 52)}`,
    `      gsap.set("#wesen-bd", { svgOrigin: "170 458" }); gsap.set("#wesen-hd", { svgOrigin: "155 270" }); gsap.set("#wesen-q", { svgOrigin: "155 156" });
      // block by block: legs are there at the cut, the body lands, the head lands, then the "?" pops
      tl.fromTo("#wesen-lg", { scale: 0.85 }, { scale: 1, duration: 0.2, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#wesen-bd", { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power2.in", immediateRender: true }, 0.12);
      tl.to("#wesen-bd", { keyframes: { scaleY: [1, 0.92, 1] }, duration: 0.2, ease: "none" }, 0.34);
      tl.fromTo("#wesen-hd", { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power2.in", immediateRender: true }, 0.4);
      tl.to("#wesen-hd", { keyframes: { scaleY: [1, 0.9, 1] }, duration: 0.2, ease: "none" }, 0.62);
      tl.fromTo("#wesen-q", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.75);
${loopKF("#wesen-q", "{ rotation: [0, -10, 0, 10, 0] }", 1.0, f2(d - 1.1), 0.8)}
${[0, 1, 2].map((i) => `      gsap.set("#wesen-pf${i}", { svgOrigin: "${[40, 100, 160][i]} ${[80, 60, 84][i]}" });
      tl.fromTo("#wesen-pf${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 0.9, 0], scale: [0.4, 1, 1.2] }, duration: 0.5, ease: "none", immediateRender: true }, ${f2(0.3 + i * 0.1)});`).join("\n")}
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= LOESCHEN: the tower next to a trash bin; the cursor drags towards the bin, the lid lifts - and he hesitates (c09) =================
{
  const p = "loeschen";
  const [s, d] = S(p);
  const BIN = SV(260, 360, `<path d="M28 96 H232 L212 350 H48 Z" fill="#A9B8DA" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M86 130 L94 314 M130 130 V314 M174 130 L166 314" stroke="#6E7FAA" stroke-width="12" stroke-linecap="round"/>
    <path d="M52 120 L64 330" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/>
    <g id="${p}-lid"><path d="${rr(10, 62, 240, 34, 12)}" fill="#C7D3EE" stroke="${K}" stroke-width="9"/><path d="${rr(96, 34, 68, 32, 12)}" fill="none" stroke="${K}" stroke-width="10"/></g>`);
  const CURSOR = SV(96, 132, `<path d="M8 6 L8 104 L32 82 L52 124 L72 115 L52 74 L86 74 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Papierkorb, Cursor zoegert", s, d,
    `#loeschen-tw{${abs(150, 860, 260, 520)}transform-origin:50% 100%;}
     #loeschen-bn{${abs(640, 980, 260, 360)}transform-origin:50% 100%;}
     #loeschen-cu{${abs(330, 1000, 96, 132)}}`,
    `      <div id="loeschen-tw" class="loeschen-stk">${TOWER(p, "pink")}</div>
      <div id="loeschen-bn" class="loeschen-stk">${BIN}</div>
      <div id="loeschen-cu">${CURSOR}</div>`,
    `${pop("#loeschen-tw", 0, 0.85, 0.3)}
${pop("#loeschen-bn", 0, 0.85, 0.3, 0, 20)}
      gsap.set("#loeschen-lid", { svgOrigin: "232 96" });
      // the cursor moves from the tower to the bin, the lid opens - stop - small wiggle (hesitation) - and back
      tl.fromTo("#loeschen-cu", { x: 0, y: 0 }, { keyframes: { x: [0, 200, 320, 320, 330, 310, 320, 120], y: [0, -40, -60, -60, -60, -60, -60, 10] }, duration: ${f2(d - 0.15)}, ease: "sine.inOut", immediateRender: true }, 0.05);
      tl.to("#loeschen-lid", { keyframes: { rotation: [0, 28, 28, 0] }, duration: 1.0, ease: "power1.inOut" }, 0.45);
      tl.to("#loeschen-tw", { keyframes: { rotation: [0, -3, 3, -2, 0] }, duration: 0.5, ease: "none" }, 0.8);
${loopKF("#loeschen-bn", "{ scaleY: [1, 0.98, 1] }", 1.4, f2(d - 1.5), 0.4)}`));
}

// ================= GRUEN: a leaf paint roller rolls down the pink tower, the generic leaf texture covers it (c10) =================
{
  const p = "gruen";
  const [s, d] = S(p);
  const ROLLER = SV(400, 230, `<defs>${LEAFPAT(`${p}-rl`, LG, LGL, LGD)}</defs>
    <path d="M384 187 L384 100 L290 44" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M384 187 L384 100 L290 44" fill="none" stroke="#C9CFE6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M290 44 L236 12" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M290 44 L236 12" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>
    <path d="${rr(0, 150, 384, 74, 37)}" fill="url(#${p}-rl)" stroke="${K}" stroke-width="8"/><path d="M30 170 H340" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/>`);
  const LEAF = (i) => SV(60, 40, `<path d="${ell(30, 20, 26, 12)}" fill="${i % 2 ? LGL : LG}" stroke="${K}" stroke-width="5"/><path d="M8 20 H52" stroke="${LGD}" stroke-width="4"/>`);
  const LV = [[220, 900, -40, 60], [840, 1000, 50, 80], [230, 1200, -35, 50], [850, 1260, 40, 70]];
  scenes.push(scene(p, "Blaetter-Farbrolle macht den Turm gruen", s, d,
    `#gruen-tw{${abs(380, 820, TW, TH)}transform-origin:50% 100%;}
     #gruen-ro{${abs(330, 650, 400, 230)}}
     ${LV.map(([x, y], i) => `#gruen-v${i}{${abs(x - 30, y - 20, 60, 40)}}`).join(" ")}`,
    `      <div id="gruen-tw" class="gruen-stk">${TOWER(p, "wipe")}</div>
      <div id="gruen-ro" class="gruen-stk">${ROLLER}</div>
${LV.map((_, i) => `      <div id="gruen-v${i}">${LEAF(i)}</div>`).join("\n")}`,
    `${pop("#gruen-tw", 0, 0.9, 0.25)}
${pop("#gruen-ro", 0, 0.8, 0.25)}
      // the clip of the green layer grows from the top down exactly with the roller (roller centre = edge of the green)
      gsap.set("#gruen-wr", { svgOrigin: "0 -20" });
      tl.fromTo("#gruen-wr", { scaleY: 0.02 }, { scaleY: 1, duration: 1.0, ease: "power1.inOut", immediateRender: true }, 0.2);
      tl.fromTo("#gruen-ro", { y: 0 }, { y: 540, duration: 1.0, ease: "power1.inOut", immediateRender: true }, 0.2);
      tl.to("#gruen-ro", { keyframes: { y: [540, 480], opacity: [1, 0] }, duration: 0.3, ease: "power1.in" }, 1.3);
${LV.map(([, , dx, dy], i) => `      tl.fromTo("#gruen-v${i}", { opacity: 0, x: 0, y: 0, rotation: 0 }, { keyframes: { opacity: [0, 1, 1, 0], x: [0, ${dx * 0.4}, ${dx * 0.8}, ${dx}], y: [0, ${-dy}, ${-dy * 0.4}, ${dy * 0.3}], rotation: [0, 90, 180, 270] }, duration: 1.0, ease: "none", immediateRender: true }, ${f2(0.5 + i * 0.15)});`).join("\n")}
${loopKF("#gruen-q", "{ rotation: [0, -8, 0, 8, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= BOOM: the green tower swells three times, then a SOFT comic explosion cloud (warm colours, no white, no flicker) (c11) =================
{
  const p = "boom";
  const [s, d] = S(p);
  const STAR = (n, r0, r1, rot = 0) => { let d = ""; for (let i = 0; i < 2 * n; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, r = i % 2 ? r1 : r0; d += `${i ? "L" : "M"}${f1(400 + r * Math.cos(a))} ${f1(370 + r * Math.sin(a))} `; } return d + "Z"; };
  const RAYS = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 + 8) * Math.PI / 180, b = 0.07; return `M${f1(400 + 150 * Math.cos(a - b))} ${f1(370 + 150 * Math.sin(a - b))} L${f1(400 + 345 * Math.cos(a))} ${f1(370 + 345 * Math.sin(a))} L${f1(400 + 150 * Math.cos(a + b))} ${f1(370 + 150 * Math.sin(a + b))} Z`; }).join(" ");
  const SPK = [[110, 120], [690, 110], [90, 560], [700, 600], [400, 20], [400, 715]];
  const CLOUD = SV(800, 720, `<g id="${p}-c0"><path d="${RAYS}" fill="#FFC24A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
      <path d="${STAR(14, 300, 205)}" fill="#FF8A3D" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
      ${SPK.map(([x, y]) => `<path d="M${x} ${y - 22} L${x + 10} ${y} L${x} ${y + 22} L${x - 10} ${y} Z" fill="#FFD86B" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}</g>
    <g id="${p}-c1"><path d="${STAR(12, 200, 135, 15)}" fill="#FFB347" stroke="#E07A2E" stroke-width="6" stroke-linejoin="round"/></g>
    <g id="${p}-c2"><path d="${STAR(9, 115, 70, 5)}" fill="#FFD86B"/></g>`);
  const SMOKE = SV(800, 400, [[140, 250, 70], [280, 200, 90], [430, 230, 80], [580, 200, 90], [690, 260, 60]].map(([x, y, r], i) => `<path id="${p}-m${i}" d="${circ(x, y, r)}" fill="#7C84A8" stroke="${K}" stroke-width="7"/>`).join(""));
  scenes.push(scene(p, "Comic-Explosion (weich, ohne Weiss)", s, d,
    `#boom-tw{${abs(380, 820, TW, TH)}transform-origin:50% 100%;}
     #boom-cl{${abs(180, 740, 720, 648)}transform-origin:50% 55%;}
     #boom-sm{${abs(140, 1000, 800, 400)}}`,
    `      <div id="boom-tw" class="boom-stk">${TOWER(p)}</div>
      <div id="boom-sm">${SMOKE}</div>
      <div id="boom-cl">${CLOUD}</div>`,
    `${pop("#boom-tw", 0, 0.9, 0.25)}
      gsap.set("#boom-sm", { opacity: 0 });
      // three swells (slow sine, no blinking colours)
      tl.to("#boom-tw", { keyframes: { scaleX: [1, 1.07, 1, 1.09, 1, 1.12], scaleY: [1, 1.03, 1, 1.04, 1, 1.05] }, duration: 0.75, ease: "sine.inOut" }, 0.2);
      // the cloud blooms softly (opacity over 0.18 s, scale over 0.4 s) and covers the tower
      tl.fromTo("#boom-cl", { opacity: 0, scale: 0.25 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.95);
      tl.set("#boom-tw", { opacity: 0 }, 1.15);
      tl.to("#boom-cl", { keyframes: { rotation: [0, -2, 0, 2, 0], scale: [1, 1.03, 1, 1.03, 1] }, duration: 0.6, ease: "sine.inOut" }, 1.35);
      // it thins out into grey smoke that drifts up a little
      tl.to("#boom-cl", { opacity: 0, scale: 1, duration: 0.35, ease: "sine.in" }, 1.95);
      tl.to("#boom-sm", { opacity: 1, duration: 0.25, ease: "sine.out" }, 1.85);
      tl.fromTo("#boom-sm", { y: 30 }, { y: -40, duration: 0.55, ease: "sine.out", immediateRender: false }, 1.85);`));
}

// ================= NAME: the green tower in a spotlight, a name tag "CREEPER" (text only) on a string (c12) =================
{
  const p = "name";
  const [s, d] = S(p);
  const BEAM = SV(560, 720, `<defs><linearGradient id="${p}-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${YEL}" stop-opacity=".05"/><stop offset="1" stop-color="${YEL}" stop-opacity=".3"/></linearGradient></defs>
    <path d="M200 0 H360 L560 720 H0 Z" fill="url(#${p}-bg)"/>`);
  scenes.push(scene(p, "Gruener Turm im Spot, Namensschild CREEPER (nur Text)", s, d,
    `#name-bm{${abs(120, 680, 560, 720)}}
     #name-tw{${abs(240, 820, TW, TH)}transform-origin:50% 100%;}
     #name-st{${abs(520, 870, 240, 92)}}
     #name-tg{transform-origin:50% 0%;}`,
    `      <div id="name-bm">${BEAM}</div>
      <div id="name-tw" class="name-stk">${TOWER(p)}</div>
      <div id="name-st">${SV(240, 92, `<path d="M16 30 Q120 4 220 52" fill="none" stroke="${CREAM}" stroke-width="7" stroke-linecap="round"/><path d="M220 76 V92" stroke="${CREAM}" stroke-width="7"/><path d="${circ(220, 64, 12)}" fill="none" stroke="${K}" stroke-width="12"/><path d="${circ(220, 64, 12)}" fill="none" stroke="${CREAM}" stroke-width="6"/>`)}</div>
${plate("name-tg", 540, 960, 400, 130, "CREEPER", 86, `background:${YEL};`)}
${SPARKS(p, [[860, 860], [900, 1260], [580, 1320]], 50)}`,
    `${pop("#name-tw", 0, 0.9, 0.25)}
${loopKF("#name-bm", "{ opacity: [1, 0.75, 1] }", 0, f2(d - 0.1), 1.0)}
      gsap.set("#name-st", { opacity: 0 });
      tl.to("#name-st", { opacity: 1, duration: 0.15, ease: "none" }, 0.25);
${popWhole("#name-tg", 0.3, -10, -4)}
${loopKF("#name-tg", "{ rotation: [-4, 3, -4] }", 0.6, f2(d - 0.7), 0.9)}
${loopKF("#name-q", "{ y: [0, -5, 0] }", 0.3, f2(d - 0.4), 0.6)}
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= SAGT: the developer from the front (hood with a dark, faceless opening) and an empty speech bubble with dots (c13) =================
{
  const p = "sagt";
  const [s, d] = S(p);
  const FRONT = SV(400, 470, `<path d="M8 470 Q12 270 120 236 L280 236 Q388 270 392 470 Z" fill="${HOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${rr(120, 380, 160, 70, 24)}" fill="${HOODD}" stroke="${K}" stroke-width="6"/>
    <path d="M96 250 Q56 130 110 56 Q150 8 200 8 Q250 8 290 56 Q344 130 304 250 Q200 280 96 250 Z" fill="${HOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M200 64 Q124 70 122 160 Q122 236 200 242 Q278 236 278 160 Q276 70 200 64 Z" fill="#0B1026" stroke="${K}" stroke-width="6"/>
    <path d="M176 258 V330 M224 258 V330" stroke="#E7EBFF" stroke-width="7" stroke-linecap="round"/><path d="${circ(176, 336, 8)}" fill="#E7EBFF"/><path d="${circ(224, 336, 8)}" fill="#E7EBFF"/>
    <path d="M120 80 Q150 36 190 26" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".22"/>`);
  const BUB = SV(470, 330, `<path d="M90 244 L40 320 L170 250" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="${rr(8, 8, 454, 250, 70)}" fill="#fff" stroke="${K}" stroke-width="9"/><path d="M96 246 H164" stroke="#fff" stroke-width="12"/>
    ${[0, 1, 2].map((i) => `<path id="${p}-d${i}" d="${circ(150 + i * 85, 133, 26)}" fill="${INK}" stroke="${K}" stroke-width="7"/>`).join("")}`);
  scenes.push(scene(p, "Hoodie-Silhouette von vorn (ohne Gesicht), leere Sprechblase", s, d,
    `#sagt-hd{${abs(140, 960, 400, 470)}transform-origin:50% 100%;}
     #sagt-bb{${abs(470, 640, 470, 330)}transform-origin:10% 95%;}`,
    `      <div id="sagt-hd" class="sagt-stk">${FRONT}</div>
      <div id="sagt-bb" class="sagt-stk">${BUB}</div>`,
    `${pop("#sagt-hd", 0, 0.85, 0.3, 0, 30)}
${popWhole("#sagt-bb", 0.15)}
${[0, 1, 2].map((i) => `      gsap.set("#sagt-d${i}", { svgOrigin: "${150 + i * 85} 133" });
${loopKF(`#sagt-d${i}`, "{ y: [0, -16, 0, 0], opacity: [0.5, 1, 0.5, 0.5] }", f2(0.3 + i * 0.12), f2(d - 0.4 - i * 0.12), 0.6)}`).join("\n")}
${loopKF("#sagt-hd", "{ rotation: [0, 2, 0, -2, 0] }", 0.35, f2(d - 0.45), 0.8)}`));
}

// ================= ZITAT (punchline): a golden picture frame with the tower as a portrait, quote marks, an error badge slams on (c14) =================
{
  const p = "zitat";
  const [s, d] = S(p);
  const FRAME = SV(600, 600, `<defs>${LEAFDEFS(p)}<clipPath id="${p}-in"><path d="M70 70 H530 V530 H70 Z"/></clipPath></defs>
    <path d="${rr(6, 6, 588, 588, 28)}" fill="${GOLD}" stroke="${K}" stroke-width="9"/>
    <path d="${rr(30, 30, 540, 540, 16)}" fill="none" stroke="${GOLDD}" stroke-width="8"/>
    ${[[40, 40], [560, 40], [40, 560], [560, 560]].map(([x, y]) => `<path d="${circ(x, y, 22)}" fill="#FFE07A" stroke="${K}" stroke-width="6"/>`).join("")}
    <path d="M70 70 H530 V530 H70 Z" fill="#CFE4FF" stroke="${K}" stroke-width="8"/>
    <g clip-path="url(#${p}-in)"><path d="M70 420 Q300 380 530 430 V530 H70 Z" fill="#9BD17A"/>
      <g transform="translate(205 120) scale(0.56)">${TOWERPARTS(p, `url(#${p}-lf)`, `url(#${p}-lfs)`, `url(#${p}-lft)`).lg}${TOWERPARTS(p, `url(#${p}-lf)`, `url(#${p}-lfs)`, `url(#${p}-lft)`).bd}${TOWERPARTS(p, `url(#${p}-lf)`, `url(#${p}-lfs)`, `url(#${p}-lft)`).hd}${QMARK(`${p}-q`)}</g></g>
    <path d="M70 70 H530 V530 H70 Z" fill="none" stroke="${K}" stroke-width="8"/>`);
  const QUOTE = (flip) => SV(120, 110, `<g${flip ? ` transform="rotate(180 60 55)"` : ""}><path d="M10 70 Q10 24 50 10 L56 26 Q34 36 34 56 H52 V100 H10 Z M66 70 Q66 24 106 10 L112 26 Q90 36 90 56 H108 V100 H66 Z" fill="${GOLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`);
  const BADGE = SV(150, 150, `<path d="${circ(75, 75, 68)}" fill="${RED}" stroke="${K}" stroke-width="9"/><path d="M48 48 L102 102 M102 48 L48 102" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M48 48 L102 102 M102 48 L48 102" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`);
  const HALO = SV(800, 800, [0, 1, 2].map((i) => `<path id="${p}-h${i}" d="${circ(400, 400, 250 + i * 70)}" fill="none" stroke="${YEL}" stroke-width="22" opacity=".25"/>`).join(""));
  scenes.push(scene(p, "Goldener Bilderrahmen mit Turm-Portrait, Fehler-Stempel", s, d,
    `#zitat-ha{${abs(230, 790, 620, 620)}overflow:hidden;border-radius:50%;}
     #zitat-fr{${abs(250, 820, 580, 580)}transform-origin:50% 0%;}
     #zitat-q0{${abs(125, 830, 120, 110)}} #zitat-q1{${abs(836, 1200, 120, 110)}}
     #zitat-bd{${abs(735, 810, 150, 150)}transform-origin:50% 50%;}`,
    `      <div id="zitat-ha">${HALO}</div>
      <div id="zitat-fr" class="zitat-stk">${FRAME}</div>
      <div id="zitat-q0" class="zitat-stk">${QUOTE(false)}</div><div id="zitat-q1" class="zitat-stk">${QUOTE(true)}</div>
      <div id="zitat-bd" class="zitat-stk">${BADGE}</div>`,
    `${pop("#zitat-fr", 0, 0.85, 0.3, 0, -40)}
${pop("#zitat-q0", 0, 0.7, 0.25, -20)}
${pop("#zitat-q1", 0, 0.7, 0.25, 20)}
${[0, 1, 2].map((i) => `      gsap.set("#zitat-h${i}", { svgOrigin: "400 400" });
${loopKF(`#zitat-h${i}`, "{ scale: [1, 1.06, 1], opacity: [0.25, 0.45, 0.25] }", f2(0.1 + i * 0.1), f2(d - 0.2 - i * 0.1), 0.8)}`).join("\n")}
      // the error badge slams on as a whole, the frame wobbles (punchline)
      tl.fromTo("#zitat-bd", { scale: 1.6, opacity: 0, rotation: -30 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.25, ease: "power3.in", immediateRender: true }, 0.45);
      tl.to("#zitat-fr", { keyframes: { rotation: [0, -3, 3, -2, 1, 0] }, duration: 0.5, ease: "none" }, 0.7);
${loopKF("#zitat-bd", "{ scale: [1, 1.06, 1] }", 1.2, f2(d - 1.3), 0.6)}
${loopKF("#zitat-fr", "{ y: [0, -6, 0] }", 1.25, f2(d - 1.35), 0.7)}`));
}

// ================= RUHM: the green tower with a golden crown, a trophy and two spotlights; stars twinkle (c15) =================
{
  const p = "ruhm";
  const [s, d] = S(p);
  const CROWN = SV(240, 150, `<path d="M14 140 L4 30 L66 82 L120 6 L174 82 L236 30 L226 140 Z" fill="${GOLD}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M18 112 H222" stroke="${GOLDD}" stroke-width="8"/>${[[66, 82], [120, 16], [174, 82]].map(([x, y], i) => `<path d="${circ(x, y + (i === 1 ? 6 : -8), 13)}" fill="${[RED, SEA, RED][i]}" stroke="${K}" stroke-width="5"/>`).join("")}
    <path d="M40 60 L46 102" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>`);
  const CUP = SV(220, 320, `<path d="M40 40 Q-6 40 6 100 Q16 150 70 150 M180 40 Q226 40 214 100 Q204 150 150 150" fill="none" stroke="${K}" stroke-width="22"/>
    <path d="M40 40 Q-6 40 6 100 Q16 150 70 150 M180 40 Q226 40 214 100 Q204 150 150 150" fill="none" stroke="${GOLD}" stroke-width="10"/>
    <path d="M30 20 H190 Q190 170 110 196 Q30 170 30 20 Z" fill="${GOLD}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M96 196 H124 V250 H96 Z" fill="${GOLDD}" stroke="${K}" stroke-width="7"/><path d="${rr(46, 248, 128, 64, 14)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
    <path d="M60 40 Q58 120 96 160" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>`);
  const BEAM = (flip) => SV(330, 680, `<defs><linearGradient id="${p}-g${flip ? 1 : 0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="${YEL}" stop-opacity=".28"/></linearGradient></defs>
    <path d="${flip ? "M250 0 H330 L170 680 H0 Z" : "M0 0 H80 L330 680 H160 Z"}" fill="url(#${p}-g${flip ? 1 : 0})"/>`);
  scenes.push(scene(p, "Gruener Turm mit Krone, Pokal, Spotlights", s, d,
    `#ruhm-b0{${abs(160, 720, 330, 680)}} #ruhm-b1{${abs(600, 720, 330, 680)}}
     #ruhm-tw{${abs(440, 820, 300, 600)}transform-origin:50% 100%;}
     #ruhm-cr{${abs(478, 708, 240, 150)}transform-origin:50% 100%;}
     #ruhm-cp{${abs(150, 1090, 220, 320)}transform-origin:50% 100%;}`,
    `      <div id="ruhm-b0">${BEAM(false)}</div><div id="ruhm-b1">${BEAM(true)}</div>
      <div id="ruhm-tw" class="ruhm-stk">${TOWER(p)}</div>
      <div id="ruhm-cr" class="ruhm-stk">${CROWN}</div>
      <div id="ruhm-cp" class="ruhm-stk">${CUP}</div>
${SPARKS(p, [[200, 860], [380, 960], [900, 900], [150, 1000], [930, 1180]], 52)}`,
    `${pop("#ruhm-tw", 0, 0.9, 0.25)}
${pop("#ruhm-cp", 0, 0.8, 0.3, 0, 24)}
      // the crown lands on the head as a whole
      tl.fromTo("#ruhm-cr", { y: -40, opacity: 0, rotation: -12 }, { y: 0, opacity: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.2);
      tl.to("#ruhm-tw", { keyframes: { scaleY: [1, 0.96, 1] }, duration: 0.2, ease: "none" }, 0.5);
${loopKF("#ruhm-b0", "{ rotation: [0, 4, 0] }", 0, f2(d - 0.1), 1.2, ", transformOrigin: '12% 0%'")}
${loopKF("#ruhm-b1", "{ rotation: [0, -4, 0] }", 0, f2(d - 0.1), 1.2, ", transformOrigin: '88% 0%'")}
${loopKF("#ruhm-cr", "{ rotation: [0, -3, 0, 3, 0] }", 0.55, f2(d - 0.65), 1.0)}
${loopKF("#ruhm-cp", "{ rotation: [0, 3, 0, -3, 0] }", 0.35, f2(d - 0.45), 0.9)}
${twinkle(p, 5, 0.1, f2(d - 0.2))}`));
}

// ================= FRAGE + loop: a light bulb and a comment input bar with a blinking cursor; then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const BULB = SV(300, 420, `<g id="${p}-ry">${Array.from({ length: 7 }, (_, i) => { const a = (-180 + i * 30) * Math.PI / 180; return `<path d="M${f1(150 + 128 * Math.cos(a))} ${f1(150 + 128 * Math.sin(a))} L${f1(150 + 150 * Math.cos(a))} ${f1(150 + 150 * Math.sin(a))}" stroke="${YEL}" stroke-width="14" stroke-linecap="round"/>`; }).join("")}</g>
    <path d="M150 46 C82 46 50 98 52 146 C54 196 96 220 102 262 H198 C204 220 246 196 248 146 C250 98 218 46 150 46 Z" fill="#FFE98A" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M124 252 V206 M176 252 V206" stroke="#B0B8D0" stroke-width="6" stroke-linecap="round"/><path d="M124 210 C124 176 176 176 176 210" fill="none" stroke="#E0A020" stroke-width="7" stroke-linecap="round"/><path d="${circ(150, 172, 10)}" fill="none" stroke="#E0A020" stroke-width="6"/>
    <path d="M86 120 Q96 84 130 74" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>
    <path d="${rr(100, 262, 100, 76, 14)}" fill="#A9B8DA" stroke="${K}" stroke-width="8"/><path d="M102 286 H198 M102 312 H198" stroke="#6E7FAA" stroke-width="7"/>
    <path d="M124 338 H176 L164 362 H136 Z" fill="#6E7FAA" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  const BAR = SV(800, 150, `<path d="${rr(8, 8, 784, 134, 67)}" fill="#fff" stroke="${K}" stroke-width="9"/>
    <path d="M70 75 H330 M360 75 H500" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
    <path id="${p}-cur" d="M530 44 V106" stroke="${K}" stroke-width="7"/>
    <path d="${circ(720, 75, 52)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><path d="M692 54 L756 75 L692 98 L702 75 Z" fill="${K}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
  const hookIds = [`#${p}-tw`, `#${p}-pg`, ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-bl", "#frage-br"];
  scenes.push(scene(p, "Gluehbirne und Kommentar-Leiste, Loop", s, d, hookCss(p) + `
     #frage-bl{${abs(390, 720, 300, 420)}transform-origin:50% 90%;}
     #frage-br{${abs(140, 1200, 800, 150)}transform-origin:50% 50%;}`,
    hookBody(p) + `
      <div id="frage-bl" class="frage-stk">${BULB}</div>
      <div id="frage-br" class="frage-stk">${BAR}</div>`,
    `${hookSet(p)}
      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frage-ry", { svgOrigin: "150 150" });
${pop("#frage-bl", 0, 0.8, 0.3, 0, 24)}
${pop("#frage-br", 0, 0.85, 0.3)}
${loopKF("#frage-ry", "{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }", 0.3, f2(LOOP - 0.35), 0.7)}
${loopKF("#frage-bl", "{ rotation: [0, -3, 0, 3, 0] }", 0.35, f2(LOOP - 0.4), 1.1)}
${loopKF("#frage-cur", "{ opacity: [1, 1, 0, 0, 1] }", 0.1, f2(LOOP - 0.15), 0.6)}
      // loop (${LOOP}): hard switch in one frame - bulb and bar gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night blue with a faint isometric cube grid (a few cells glow in whole periods, loop-seamless) and a dark floor =================
{
  const RS = mulberry32(23);
  const CELLS = [];
  for (let r = 0; r < 16; r++) for (let c = 0; c < 8; c++) CELLS.push([c * 150 + (r % 2 ? 75 : 0), 40 + r * 100]);
  const TWC = CELLS.filter(([, y]) => y < 1500).filter(() => RS() < 0.1).slice(0, 8);
  const P = LAST + 1 / 30;
  const cube = (x, y, s = 1) => `M${x} ${y - 40 * s} L${x + 50 * s} ${y - 15 * s} L${x} ${y + 10 * s} L${x - 50 * s} ${y - 15 * s} Z M${x - 50 * s} ${y - 15 * s} V${y + 40 * s} L${x} ${y + 65 * s} L${x + 50 * s} ${y + 40 * s} V${y - 15 * s} M${x} ${y + 10 * s} V${y + 65 * s}`;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-wall { position: absolute; inset: 0; background: linear-gradient(180deg, #0C1330 0%, #141E48 60%, #1D2860 100%); }
    #bg-pt, #bg-fl { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-wall"></div>
    <svg id="bg-pt" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="${CELLS.map(([x, y]) => cube(x, y, 0.55)).join(" ")}" fill="none" stroke="#25306A" stroke-width="3" opacity=".75"/>
${TWC.map(([x, y], i) => `      <path id="bg-t${i}" d="M${x} ${y - 22} L${x + 27.5} ${y - 8.25} L${x} ${y + 5.5} L${x - 27.5} ${y - 8.25} Z" fill="#3B4A92" opacity=".5"/>`).join("\n")}
    </svg>
    <svg id="bg-fl" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1572 H1080 V1920 H0 Z" fill="#16204A"/>
      <path d="M0 1572 H1080" stroke="#3A4A92" stroke-width="5"/>
      <path d="M0 1640 H1080 M0 1730 H1080 M0 1840 H1080 ${[-6, -4, -2, 0, 2, 4, 6].map((i) => `M${540 + i * 110} 1572 L${540 + i * 260} 1920`).join(" ")}" stroke="#26336E" stroke-width="4"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // a few cube tops glow softly: whole periods over the film, so the last frame leads straight back into frame 0
${TWC.map((_, i) => `      tl.fromTo("#bg-t${i}", { opacity: 0.5 }, { opacity: 0.1, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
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
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// Against orphans, over-wide lines (> 920 px) and > 6 words (each change keeps the meaning):
// "Es geht / um Minecraft.", "Doch er / vertauscht / zwei Zahlen.", "HÖHE / und LÄNGE.", "Das Schwein / wird HOCH / statt lang.",
// "macht er / es GRÜN." ("GRÜN." alone would be an orphan), "Und es / soll explodieren." ("explodieren." alone would be an orphan),
// quote kept word for word: "„Die Creeper / waren / ein FEHLER.“" ("FEHLER.“" alone would be an orphan, "waren ein FEHLER" > 920 px),
// "Heute einer der berühmtesten Gegner." -> "Heute ist er / weltberühmt / als Gegner." ("berühmtesten Gegner." is > 920 px, "Gegner." alone
// would be an orphan), "Welcher Fehler / wurde bei / dir GENIAL?".
// Punchline "FEHLER.“" at PT px: the largest type in the film (keywords 140, plates <= 100, badge 80).
const HOOKW = ["#2009", "/", "Dieses", "*MONSTER", "/", "war", "ein", "Versehen."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Es", "geht", "/", "um", "Minecraft."] },
  { id: "c03", words: ["Der", "Entwickler", "/", "baut", "/", "ein", "*SCHWEIN."] },
  { id: "c04", words: ["Ein", "Modell", "/", "aus", "Blöcken."] },
  { id: "c05", words: ["Doch", "er", "/", "vertauscht", "/", "zwei", "Zahlen."] },
  { id: "c06", words: ["*HÖHE", "/", "und", "*LÄNGE."] },
  { id: "c07", words: ["Das", "Schwein", "/", "wird", "*HOCH", "/", "statt", "lang."], shake: true },
  { id: "c08", words: ["Ein", "komisches", "/", "Wesen", "entsteht."] },
  { id: "c09", words: ["Statt", "es", "/", "zu", "löschen …"] },
  { id: "c10", words: ["macht", "er", "/", "es", "*GRÜN."] },
  { id: "c11", words: ["Und", "es", "/", "soll", "explodieren."] },
  { id: "c12", words: ["So", "entstand", "/", "der", "*CREEPER."] },
  { id: "c13", words: ["Der", "Entwickler", "/", "sagt", "später:"] },
  { id: "c14", words: ["„Die", "Creeper", "/", "waren", "/", "ein", "!FEHLER.“"], shake: "y" },
  { id: "c15", words: ["Heute", "ist", "er", "/", "weltberühmt", "/", "als", "Gegner."] },
  { id: "c16", words: ["Welcher", "Fehler", "/", "wurde", "bei", "/", "dir", "*GENIAL?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
// the first word of every caption starts ~2 frames before its cut (0.067 s), so no cut shows a moment entirely without text
const LEAD = 0.067;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#^".includes(w[0]) && w.length > 1 ? w[0] : "");
  const esc = (t) => NUMDOT(t.replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    if (k === "#") return `<span id="${c.id}-yr" class="yr">${esc(w.slice(1))}</span>`;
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
    const at = f2(c.s - LEAD + 0.02 + n * STG);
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
  const ex = c.hard ? c.e : f2(c.e - EXIT - 0.01);
  if (!c.hard) capJs += `      tl.to("#${c.id} .g, #${c.id} .yr", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * (wc + bw));
  report.push(`${c.id} ${wc}w${bw ? "+" + bw + " badge" : ""} ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
const PT = +(process.env.PT || 175); // punchline size: the largest type in the film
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

// ================= Klotz (rig from Folge 1-22 at his usual place; gag: rebuilds himself with a wrench - poof - upside down, grinning) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40, aL: 15 },
  lean:       { eye: 1.1, ps: 1.1, px: -10, py: -6, bL: -20, bR: -20, tL: 0, tR: 0, mx: 0.4, my: 0.4, g: 0, aR: -25, aL: 25 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  // covers his ears (explosion): both hands at the sides of his head
  ears:       { eye: 1.12, ps: 0.65, px: 0, py: 0, bL: -20, bR: -20, tL: 6, tR: 6, mx: 0.7, my: 0.5, g: 0, aR: -160, aL: 160 },
  // holds the wrench up in his left hand (screen left)
  build:      { eye: 1.06, ps: 1.0, px: -14, py: -8, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.7, aR: -30, aL: 130 },
  // upside down and happy: big grin, arms out
  upside:     { eye: 1.08, ps: 1.0, px: 0, py: 0, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.95, aR: -55, aL: 55 },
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
// the props: a wrench (held in his raised left hand) and a soft dust cloud (the "rebuild")
const KWRENCH = SV(130, 70, `<path d="M12 35 H96" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M12 35 H96" stroke="#C9CFE6" stroke-width="10" stroke-linecap="round"/>
  <path d="M125.3 20.1 A26 26 0 1 0 125.3 49.9 L112 45 L112 39 L105 35 L112 31 L112 25 Z" fill="#C9CFE6" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 35 H72" stroke="#8A93B8" stroke-width="4" stroke-linecap="round"/>`);
const KPOOF = SV(300, 320, [[150, 170, 110], [70, 200, 70], [230, 200, 70], [90, 100, 64], [210, 100, 64], [150, 60, 60], [150, 270, 70], [60, 280, 46], [240, 280, 46]].map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="#DCD3C2" stroke="${K}" stroke-width="7"/>`).join("") +
  [[120, 150, 40], [190, 200, 34], [150, 90, 30]].map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="#F3EEE4"/>`).join(""));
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
const LOOPK = C.c17[0];
const WRENCH_T = f2(C.c16[0] + 0.15);       // the wrench appears in his raised hand
const TAP_T = f2(C.c16[0] + 0.5);           // he taps himself with it three times
const POOF_T = f2(C.c16[0] + 1.15);         // dust cloud covers him
const FLIP_T = f2(POOF_T + 0.25);           // behind the cloud: upside down, grinning
const POOF_END = f2(POOF_T + 0.9);
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "impressed"], [C.c05[0], "lean"], [C.c06[0], "nervous"], [C.c07[0], "surprised"],
  [C.c08[0], "curious"], [C.c09[0], "nervous"], [C.c10[0], "happy"], [f2(C.c11[0] + 0.8), "ears"], [C.c12[0], "impressed"], [C.c13[0], "look"],
  [C.c14[0], "shock"], [C.c15[0], "happy"], [C.c16[0], "build"], [FLIP_T, "upside"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { WRENCH_T, POOF_T, FLIP_T, LOOPK, PLATE_TIMES: [f2(WRENCH_T + 0.5), f2(POOF_T + 0.3)], EXEMPT: { "k-wrench": [[WRENCH_T, POOF_END]], "k-poof": [[POOF_T, POOF_END]] } };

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
      gsap.set("#k-flip", { rotation: 0, transformOrigin: "50% 50%" });
      gsap.set(["#k-wrench", "#k-poof"], { opacity: 0 });
      gsap.set("#k-wrb", { transformOrigin: "92% 50%" }); gsap.set("#k-poof", { transformOrigin: "50% 55%" });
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
  if (t < LOOPK && m !== "upside") kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : m === "upside" ? setMoodNow(m, t) : setMood(m, f2(t + 0.03), 0.22);
  prevAR = M[m].aR;
}
kJs += `      // explosion (c11): he shivers a little while covering his ears
      tl.to("#k-sq", { keyframes: { x: [0, -4, 4, -3, 2, 0] }, duration: 0.5, ease: "none" }, ${f2(C.c11[0] + 1.0)});
      // GAG (${WRENCH_T}): a wrench in his raised hand, three taps on his own head, POOF (${POOF_T}) - and he stands on his head (${FLIP_T}), grinning
      tl.fromTo("#k-wrench", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, ${WRENCH_T});
      tl.to("#k-wrb", { keyframes: { rotation: [0, -35, 0, -35, 0, -35, 0] }, duration: 0.6, ease: "none" }, ${TAP_T});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.95, 1, 0.95, 1, 0.95, 1] }, duration: 0.6, ease: "none" }, ${TAP_T});
      tl.fromTo("#k-poof", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out", immediateRender: false }, ${POOF_T});
      tl.set("#k-wrench", { opacity: 0 }, ${FLIP_T});
      tl.set("#k-flip", { rotation: 180 }, ${FLIP_T});
      // the grin is turned too, so upside down it still reads as a big smile
      tl.set("#k-grin", { rotation: 180 }, ${FLIP_T});
      tl.set(["#k-browL", "#k-browR"], { opacity: 0 }, ${FLIP_T});
      tl.to("#k-poof", { opacity: 0, scale: 1, duration: 0.45, ease: "sine.in" }, ${f2(POOF_END - 0.45)});
      // upside down he is happy: a little wiggle on his head (whole periods until the loop)
      tl.to("#k-flip", { keyframes: { rotation: [180, 184, 180, 176, 180] }, duration: ${f2((LOOPK - POOF_END) / 2)}, ease: "sine.inOut", repeat: 1 }, ${POOF_END});
      // loop (${LOOPK}): no wrench, no cloud, upright, frame-0 shock pose - all in this very frame
      tl.set(["#k-wrench", "#k-poof"], { opacity: 0 }, ${LOOPK});
      tl.set("#k-flip", { rotation: 0 }, ${LOOPK});
      tl.set("#k-grin", { rotation: 0 }, ${LOOPK});
      tl.set(["#k-browL", "#k-browR"], { opacity: 1 }, ${LOOPK});
      tl.set("#k-wrb", { rotation: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. Wrench in his raised left hand x 575-705 / y 1565-1635; dust cloud x 680-980 / y 1460-1780. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body, #k-flip { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; }
    #k-wrench { left: 575px; top: 1565px; width: 130px; height: 70px; }
    #k-wrb { position: absolute; inset: 0; }
    #k-poof { left: 680px; top: 1460px; width: 300px; height: 320px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq"><div id="k-body"><div id="k-flip">
${klotzSvg}
    </div></div></div></div></div>
    <div id="k-wrench" class="k-prop"><div id="k-wrb">${KWRENCH}</div></div>
    <div id="k-poof" class="k-prop">${KPOOF}</div>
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
const BOOM_T = f2(c("c11") + 0.95);
const sfx = [
  [0.0, "impact", 0.3], [0.3, "boing", 0.2], [0.1, "twinkle", 0.2], [0.05, "hmm", 0.2],
  [c("c02"), "whoosh1", 0.25], [c("c02"), "pop1", 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => [c("c02") + 0.37 + i * 0.13, "clack", 0.3]),
  [c("c03"), "pop2", 0.3], [c("c03") + 0.1, "keys", 0.3], [c("c03") + 0.3, "blip", 0.15],
  [c("c04"), "whoosh2", 0.3], [c("c04") + 0.05, "spin", 0.3], [c("c04") + 0.2, "glow", 0.2],
  [c("c05"), "pop1", 0.3], [c("c05") + 0.7, "swap", 0.35], [c("c05") + 1.3, "clack", 0.25],
  [c("c06"), "pop2", 0.3], [c("c06") + 0.3, "swap", 0.3], [c("c06") + 0.2, "pop1", 0.25], [c("c06") + 1.3, "ding", 0.2],
  [c("c07"), "pop1", 0.3], [c("c07") + 0.5, "creak", 0.35], [c("c07") + 1.25, "thump", 0.4], [c("c07") + 1.35, "steps", 0.3], [c("c07") + 1.95, "boing", 0.2],
  [c("c08"), "clack", 0.3], [c("c08") + 0.34, "thump", 0.35], [c("c08") + 0.62, "thump", 0.3], [c("c08") + 0.75, "hmm", 0.35], [c("c08") + 0.3, "poofs", 0.2],
  [c("c09"), "pop1", 0.3], [c("c09") + 0.1, "click", 0.35], [c("c09") + 0.45, "lid", 0.35], [c("c09") + 0.8, "hmm", 0.3], [c("c09") + 1.3, "lid", 0.25],
  [c("c10"), "pop2", 0.3], [c("c10") + 0.2, "paint", 0.35], [c("c10") + 0.5, "leaves", 0.3], [c("c10") + 1.2, "sparkle", 0.2],
  [c("c11"), "pop1", 0.25], [c("c11") + 0.2, "fuse", 0.2], [c("c11") + 0.2, "swell", 0.3], [BOOM_T, "boom", 0.55],
  [c("c12"), "whoosh2", 0.25], [c("c12") + 0.3, "tada", 0.3], [c("c12") + 0.3, "pop2", 0.25],
  [c("c13"), "pop1", 0.3], [c("c13") + 0.15, "pop2", 0.25], [c("c13") + 0.3, "blip", 0.15], [c("c13") + 0.42, "blip", 0.15], [c("c13") + 0.54, "blip", 0.15],
  [PUNCH_T - 0.05, "whoosh1", 0.3], [PUNCH_T + 0.05, "impact", 0.35], [PUNCH_T + 0.45, "stamp", 0.45], [PUNCH_T + 0.5, "gong", 0.3], [PUNCH_T + 0.7, "sparkle", 0.2],
  [c("c15"), "fanfare", 0.3], [c("c15") + 0.2, "ding", 0.25], [c("c15") + 0.5, "cheer", 0.2], [c("c15") + 0.3, "twinkle", 0.2],
  [c("c16"), "pop1", 0.3], [c("c16") + 0.1, "glow", 0.2], [WRENCH_T, "pop2", 0.25], [TAP_T, "tink", 0.35], [TAP_T + 0.2, "tink", 0.35], [TAP_T + 0.4, "tink", 0.35],
  [POOF_T, "poof", 0.4], [FLIP_T, "boing", 0.3], [FLIP_T + 0.3, "ding", 0.2],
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
fs.writeFileSync(path.join(OUT, "tools", "klotz.json"), JSON.stringify({ ...KLOTZ_INFO, PUNCH_T, BOOM_T, DUR }));
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", PUNCH_T, JSON.stringify(KLOTZ_INFO));
