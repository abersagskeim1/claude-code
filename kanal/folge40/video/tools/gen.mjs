// Generator for Folge 40 "Der Hauptmann von Koepenick" (Staffelfinale Staffel 4): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-39 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole and leave (>= 6 frames) before the next caption,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is visible in
// its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before.
// New in Folge 40 (all own flat drawings, Berlin 1906): cobblestones, gas lanterns, a cobbler's workshop, a junk shop with a uniform on
// the rail, soldier silhouettes with spiked helmets marching (rifles only as plain strokes over the shoulder, never aimed), a generic red
// brick town hall with a tower, the mayor as a silhouette with a chain of office, the town cash box, "EXTRABLATT" newspapers, a crown
// over a sealed document. Wilhelm Voigt and the emperor ONLY as silhouettes (no portrait, no photo rebuild); no flags, no national
// emblems, no real badges (the uniform and the cap carry no insignia).
// Klotz gag: his visible hand puts on a much too big uniform cap and salutes; at "GEHORCHEN!" he stands to attention; at "UNIFORM!"
// the cap slides down to his brows (his eyes stay free); before the loop the cap hops off and falls behind him out of the picture.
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
const SIL = "#262E5C", SILD = "#1A2046", SILL = "#47528A";                                   // Voigt / soldiers / people: silhouettes only
const UNI = "#33406E", UNID = "#232D55", UNIL = "#4C5C94", GOLD = "#F2C14E", GOLDD = "#B8862A"; // the uniform (no insignia)
const CAPR = "#D8443A", CAPRD = "#9E2A24";                                                     // the cap band
const BRICK = "#C9503E", BRICKD = "#8F2E24", BRICKL = "#E4775E", ROOF = "#4A3A5E", ROOFD = "#33264A";
const STONE = "#C8BFAE", STONED = "#9A9080", WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18";
const LEATHER = "#8A4A26", LEATHERD = "#5E2E14", PAPER = "#F6EEDC", PAPERD = "#D8CBAE", GLASS = "#FFF3B8";
const COIN = "#FFD23F", COIND = "#C8961E", IRON = "#5E6A86", IROND = "#3C465E", GREEN = "#3FD17A", BLUE = "#5BC8FF", PINK = "#FF6FA8";
const LAMP = "#2C3350", FLAMEC = "#FFE27A";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.0], ["c03", 2.7], ["c04", 2.7], ["c05", 2.7], ["c06", 2.7], ["c07", 2.0], ["c08", 2.0], ["c09", 2.3],
  ["c10", 2.3], ["c11", 2.3], ["c12", 2.0], ["c13", 2.2], ["c14", 2.0], ["c15", 2.7], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, voigt: C.c02, pleite: C.c03, troedel: C.c04, hauptmann: C.c05, soldaten: C.c06, befehl: C.c07, folgen: C.c08, koepenick: C.c09,
  meister: C.c10, kasse: C.c11, warum: C.c12, pointe: C.c13, lacht: C.c14, kaiser: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 40, Berlin 1906) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const CLOUD = (w, h, cs, fill = "#E8E2D4", shade = "#B8AE9A") => SV(w, h, `${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="12"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${fill}"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x + r * 0.25, y + r * 0.3, r * 0.55)}" fill="${shade}" opacity=".45"/>`).join("")}`);
const PUFF = (w, h, seed, fill, shade) => { const R = mulberry32(seed); const n = 5; const cs = Array.from({ length: n }, (_, i) => [f1(w * (0.2 + (0.6 * i) / (n - 1))), f1(h * (0.58 + (R() - 0.5) * 0.2)), f1(Math.min(w / 5.6, h * 0.34) * (0.8 + R() * 0.4))]);
  cs.push([f1(w * 0.42), f1(h * 0.38), f1(Math.min(w / 5.5, h * 0.3))], [f1(w * 0.62), f1(h * 0.36), f1(Math.min(w / 6, h * 0.28))]); return CLOUD(w, h, cs, fill, shade); };
const BUBBLE = (sym = "?") => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  ${sym === "?" ? `<g transform="translate(116 26) scale(0.96)">${inner(QM())}</g>` : `<g transform="translate(92 24) scale(0.98)">${inner(EXM(RED))}</g><g transform="translate(152 24) scale(0.98)">${inner(EXM(RED))}</g>`}`);

// ---------- people: ONLY silhouettes (no face, no portrait, no photo rebuild) ----------
// viewBox 240 x 620, feet at y ~600. Arms <p>-aR (shoulder 170 172) / <p>-aL (shoulder 70 172), legs <p>-lL / <p>-lR (hips 100 / 140, 410).
// kind: civil (jacket, flat cap) | uni (long coat, belt, peaked cap; plain buttons, NO insignia) | soldier (tunic, spiked helmet WITHOUT any
// plate or emblem; o.rifle: a plain stroke over the shoulder, pointing up, never aimed) | mayor (round coat, gold chain of office, plain medallion)
const ARMD = { R: "M170 172 Q186 260 178 350", L: "M70 172 Q54 260 62 350" };
const PERSON = (p, o = {}) => {
  const kind = o.kind || "civil";
  const col = kind === "uni" ? UNI : kind === "soldier" ? "#2C3656" : SIL, dk = kind === "uni" ? UNID : SILD, lt = kind === "uni" ? UNIL : SILL;
  const legTop = kind === "uni" ? 470 : 410;
  const leg = (side, x) => `<g id="${p}-l${side}">${outl(`M${x} ${legTop} V584`, dk, 36, 10)}<path d="${side === "L" ? "M76 576 H116 Q130 588 118 602 H76 Q66 590 76 576 Z" : "M124 576 H164 Q174 590 164 602 H122 Q110 588 124 576 Z"}" fill="#10142A" stroke="${K}" stroke-width="6"/></g>`;
  const body = {
    civil: `<path d="M66 168 Q120 146 174 168 L188 422 H52 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M120 168 V420 M96 162 L120 220 L144 162" fill="none" stroke="${lt}" stroke-width="6" stroke-linejoin="round"/>
      ${o.pockets ? `<path d="M52 300 Q30 312 36 344 Q58 350 70 326 Z M188 300 Q210 312 204 344 Q182 350 170 326 Z" fill="#F4F0E6" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` : `<path d="M70 320 H100 M140 320 H170" stroke="${lt}" stroke-width="6" stroke-linecap="round"/>`}`,
    uni: `<path d="M64 166 Q120 144 176 166 L198 478 H42 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M120 170 V476" stroke="${dk}" stroke-width="6"/><path d="${rr(56, 292, 128, 20, 6)}" fill="${dk}" stroke="${K}" stroke-width="5"/>
      ${[196, 236, 272, 340, 384].map((y) => `<path d="${circ(130, y, 6)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`).join("")}
      <path d="M92 154 H148 L144 178 H96 Z" fill="${dk}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
    soldier: `<path d="M68 168 Q120 148 172 168 L182 422 H58 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="${rr(62, 300, 116, 18, 6)}" fill="#1C2440" stroke="${K}" stroke-width="5"/><path d="M120 172 V420" stroke="#1C2440" stroke-width="6"/>`,
    mayor: `<path d="M62 168 Q120 146 178 168 Q220 300 186 430 H54 Q20 300 62 168 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      ${outl("M84 176 Q120 268 156 176", GOLD, 9, 8)}${[0.2, 0.4, 0.6, 0.8].map((u) => { const x = (1 - u) * (1 - u) * 84 + 2 * u * (1 - u) * 120 + u * u * 156, y = (1 - u) * (1 - u) * 176 + 2 * u * (1 - u) * 268 + u * u * 176; return `<path d="${circ(x, y, 7)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`; }).join("")}
      <path d="${circ(120, 252, 21)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(120, 252, 10)}" fill="${GOLDD}"/>`,
  }[kind];
  const head = `<path d="M104 128 H136 V170 H104 Z" fill="${dk}"/><path d="${circ(120, 100, 44)}" fill="${col}" stroke="${K}" stroke-width="7"/>`;
  const hat = {
    civil: `<path d="M74 96 Q72 54 120 52 Q168 54 166 92 Z" fill="${dk}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M70 90 H174 Q192 96 176 104 H70 Q62 96 70 90 Z" fill="${dk}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`,
    uni: `<path d="M66 82 Q58 50 120 44 Q182 50 174 82 Z" fill="${UNI}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(72, 76, 96, 18, 5)}" fill="${CAPR}" stroke="${K}" stroke-width="5"/>
      <path d="M78 92 Q120 110 162 92 L160 102 Q120 120 80 102 Z" fill="#10142A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
    soldier: `<path d="M76 100 Q74 54 120 52 Q166 54 164 100 Z" fill="#1A1E30" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M112 56 L120 14 L128 56 Z" fill="#8A90A8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M78 98 Q120 112 162 98 L162 106 Q120 120 78 106 Z" fill="#10142A" stroke="${K}" stroke-width="5"/><path d="M92 70 Q100 60 112 58" fill="none" stroke="#4A5070" stroke-width="5" stroke-linecap="round"/>`,
    mayor: `<path d="M80 80 Q90 56 120 56 Q150 56 160 80 Q140 68 120 70 Q100 68 80 80 Z" fill="${dk}"/>`,
  }[kind];
  const hatX = o.hatless ? `<path d="M80 84 Q86 58 120 58 Q154 58 160 84 Q140 72 120 74 Q100 72 80 84 Z" fill="${dk}"/>` : hat;
  const headX = o.bow ? `<g transform="translate(0 10) rotate(0)">${head}${hatX}</g>` : head + hatX;
  const rifle = o.rifle ? outl("M184 344 L214 40", "#3A2E22", 9, 8) : "";
  return SV(240, 620, `${leg("L", 100)}${leg("R", 140)}${body}${rifle}${headX}
    <g id="${p}-aL">${outl(o.aL || ARMD.L, col, 30, 12)}${o.handL || ""}</g>
    <g id="${p}-aR">${outl(o.aR || ARMD.R, col, 30, 12)}${o.handR || ""}</g>`);
};
const armSet = (p) => `      gsap.set("#${p}-aR", { svgOrigin: "170 172" }); gsap.set("#${p}-aL", { svgOrigin: "70 172" }); gsap.set("#${p}-lL", { svgOrigin: "100 420" }); gsap.set("#${p}-lR", { svgOrigin: "140 420" });`;
// marching: legs swing in turn, the body bobs (whole periods inside [t0, t0 + d])
const march = (p, t0, d, per = 0.5, ph = 0) => `${loopKF(`#${p}-lL`, `{ rotation: [0, ${ph ? -14 : 14}, 0, ${ph ? 14 : -14}, 0] }`, t0, d, per)}
${loopKF(`#${p}-lR`, `{ rotation: [0, ${ph ? 14 : -14}, 0, ${ph ? -14 : 14}, 0] }`, t0, d, per)}`;
const FINGER = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${outl("M0 0 H34", SIL, 12, 10)}</g>`;
const HANDCAP = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-30 6 Q-32 -24 4 -26 Q36 -24 36 4 Z" fill="${SILD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-36 4 H44 Q54 10 42 14 H-36 Z" fill="${SILD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`;
const HAMMER = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${outl("M0 0 V-70", WOODL, 12, 10)}<path d="${rr(-30, -96, 60, 30, 8)}" fill="#8A90A8" stroke="${K}" stroke-width="6"/></g>`;

// ---------- the town hall: OWN generic red brick building with a tower (no real building copied, no flag) ----------
// viewBox 520 x 620; clock hands <p>-hm / <p>-hh (centre 260 150)
const RATHAUS = (p) => SV(520, 620, `<path d="M230 0 L260 -18 L290 0 Z" fill="${ROOF}"/>
  <path d="M222 70 L260 -14 L298 70 Z" fill="${ROOF}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M206 70 H314 V320 H206 Z" fill="${BRICK}" stroke="${K}" stroke-width="7"/>
  ${[100, 130, 200, 230, 260, 290].map((y) => `<path d="M210 ${y} H310" stroke="${BRICKD}" stroke-width="3" opacity=".55"/>`).join("")}
  <path d="${circ(260, 150, 40)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/>${[0, 90, 180, 270].map((a) => { const [x, y] = pp(a, 31, 0); return `<path d="${circ(260 + x, 150 + y, 4)}" fill="${K}"/>`; }).join("")}
  <g id="${p}-hm">${outl("M260 150 V122", K, 5, 0)}</g><g id="${p}-hh">${outl("M260 150 H280", K, 6, 0)}</g>
  <path d="M236 232 Q236 210 260 210 Q284 210 284 232 V262 H236 Z" fill="#2A3460" stroke="${K}" stroke-width="5"/>
  <path d="M10 300 L70 226 H450 L510 300 Z" fill="${ROOF}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M90 236 H430" stroke="${ROOFD}" stroke-width="6"/>
  <path d="M20 300 H500 V610 H20 Z" fill="${BRICK}" stroke="${K}" stroke-width="7"/>
  ${[340, 380, 420, 460, 500, 540, 580].map((y, i) => `<path d="M24 ${y} H496" stroke="${BRICKD}" stroke-width="3" opacity=".5"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M${50 + k * 70 + (i % 2) * 35} ${y - 40} V${y}" stroke="${BRICKD}" stroke-width="3" opacity=".35"/>`).join("")}`).join("")}
  <path d="M20 300 H500 V322 H20 Z" fill="${BRICKL}" stroke="${K}" stroke-width="5"/>
  ${[60, 150, 330, 420].map((x) => `<path d="M${x} 400 Q${x} 360 ${x + 20} 360 Q${x + 40} 360 ${x + 40} 400 V460 H${x} Z" fill="${GLASS}" stroke="${K}" stroke-width="6"/><path d="M${x + 20} 362 V458 M${x} 412 H${x + 40}" stroke="${K}" stroke-width="4"/>`).join("")}
  ${[60, 150, 330, 420].map((x) => `<path d="M${x} 540 Q${x} 500 ${x + 20} 500 Q${x + 40} 500 ${x + 40} 540 V590 H${x} Z" fill="#2A3460" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="M215 610 V480 Q215 420 260 420 Q305 420 305 480 V610 Z" fill="${WOODD}" stroke="${K}" stroke-width="7"/><path d="M260 424 V608" stroke="${K}" stroke-width="5"/>
  <path d="M200 610 H320 V626 H200 Z" fill="${STONE}" stroke="${K}" stroke-width="5"/>`);

// ---------- the cobbler's boot (lace-up, own shape), the peaked uniform cap (front view, plain: NO cockade, NO badge) ----------
const BOOT = () => SV(220, 260, `<path d="M60 10 H140 V170 Q200 178 210 222 Q212 246 190 248 H40 Q24 246 26 224 L40 170 Z" fill="${LEATHER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M40 222 H210" stroke="${LEATHERD}" stroke-width="10"/><path d="M26 236 Q120 252 208 236" fill="none" stroke="${K}" stroke-width="6"/>
  ${[40, 70, 100, 130].map((y) => `<path d="M80 ${y} L120 ${y + 14} M120 ${y} L80 ${y + 14}" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M60 10 H140 V30 H60 Z" fill="${LEATHERD}" stroke="${K}" stroke-width="6"/><path d="M150 186 Q176 190 190 206" fill="none" stroke="#C07848" stroke-width="7" stroke-linecap="round" opacity=".7"/>`);
// viewBox 340 x 160: crown y 8-96, band 92-138, visor bottom ~158 (centre)
const CAPIN = `<path d="M24 96 Q6 34 92 16 Q170 2 248 16 Q334 34 316 96 Z" fill="${UNI}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M60 40 Q120 22 190 22" fill="none" stroke="${UNIL}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(36, 92, 268, 46, 10)}" fill="${CAPR}" stroke="${K}" stroke-width="7"/><path d="M44 104 H296" stroke="${CAPRD}" stroke-width="5" opacity=".6"/>
  <path d="M64 132 Q170 160 276 132 L272 142 Q170 176 68 142 Z" fill="#10142A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
const CAPSV = () => SV(340, 160, CAPIN);

// ---------- street things ----------
const LANTERN = () => SV(120, 520, `<path d="M52 120 H68 V500 H52 Z" fill="${LAMP}" stroke="${K}" stroke-width="6"/><path d="M36 500 H84 V516 H36 Z" fill="${LAMP}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(60, 74, 58)}" fill="${FLAMEC}" opacity=".25"/>
  <path d="M30 40 H90 L80 116 H40 Z" fill="${FLAMEC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M60 40 V116" stroke="${K}" stroke-width="4"/>
  <path d="M22 40 L60 10 L98 40 Z" fill="${LAMP}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 116 H86 V126 H34 Z" fill="${LAMP}" stroke="${K}" stroke-width="5"/>`);
const BENCH = (o = {}) => SV(300, 220, `<path d="M10 60 H290 V90 H10 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M30 90 V214 M270 90 V214" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M30 90 V214 M270 90 V214" stroke="${WOODD}" stroke-width="12" stroke-linecap="round"/>
  <path d="M30 170 H270" stroke="${WOODD}" stroke-width="10"/>
  ${o.last ? `<path d="M150 60 V30 M120 30 H180" stroke="#8A90A8" stroke-width="10" stroke-linecap="round"/><path d="M100 30 Q100 -20 150 -24 Q200 -20 210 20 Q212 30 200 32 H100 Z" fill="${LEATHER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` : ""}
  ${o.shoe ? `<path d="M40 60 Q40 26 70 24 H90 Q130 30 140 52 Q142 60 132 60 Z" fill="${LEATHER}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` : ""}
  ${o.tools ? `<g transform="translate(220 40) rotate(-20)">${outl("M0 0 H50", WOODL, 9, 8)}<path d="${rr(44, -12, 20, 24, 4)}" fill="#8A90A8" stroke="${K}" stroke-width="5"/></g>` : ""}`);
const COBWEB = () => SV(160, 160, `<path d="M0 0 L150 30 M0 0 L120 120 M0 0 L30 150 M40 8 Q36 36 8 40 M80 16 Q72 70 16 80 M120 24 Q104 100 24 118" fill="none" stroke="#E8E2D4" stroke-width="4" opacity=".75"/>`);
const MOTH = (p) => SV(90, 70, `<g id="${p}-wg"><path d="M45 36 Q10 0 4 30 Q4 54 45 40 Z M45 36 Q80 0 86 30 Q86 54 45 40 Z" fill="#C8C0B0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><path d="${ell(45, 40, 7, 16)}" fill="#7A7060" stroke="${K}" stroke-width="4"/>
  <path d="M42 26 Q36 12 30 10 M48 26 Q54 12 60 10" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`);
// clothes rail with hangers: an old brown coat, the uniform (centre, plain buttons, NO insignia), a grey coat; viewBox 540 x 650
const HANGER = (x) => `<path d="M${x} 44 Q${x} 26 ${x + 12} 30" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 70} 92 L${x} 50 L${x + 70} 92" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`;
const COAT = (x, col, dk, o = {}) => `<path d="M${x - 66} 92 Q${x} 74 ${x + 66} 92 L${x + 84} ${o.long ? 470 : 380} H${x - 84} Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x - 66} 96 L${x - 104} 300 L${x - 80} 306 L${x - 58} 150 M${x + 66} 96 L${x + 104} 300 L${x + 80} 306 L${x + 58} 150" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x} 90 V${o.long ? 468 : 378}" stroke="${dk}" stroke-width="6"/>
  ${o.uni ? `<path d="${rr(x - 72, 230, 144, 20, 6)}" fill="${dk}" stroke="${K}" stroke-width="5"/>${[120, 160, 200, 280, 330, 380].map((y) => `<path d="${circ(x + 12, y, 7)}" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`).join("")}<path d="M${x - 30} 84 H${x + 30} L${x + 26} 110 H${x - 26} Z" fill="${dk}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
    : `<path d="M${x - 50} 300 H${x - 20} M${x + 20} 300 H${x + 50}" stroke="${dk}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 40} 200 Q${x - 30} 214 ${x - 20} 204" fill="none" stroke="${dk}" stroke-width="5"/>`}`;
const RAIL = (p) => SV(540, 650, `<path d="M30 30 H510" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M30 30 H510" stroke="#9A9EAE" stroke-width="12" stroke-linecap="round"/>
  <path d="M30 30 V630 M510 30 V630" stroke="${K}" stroke-width="20"/><path d="M30 30 V630 M510 30 V630" stroke="#9A9EAE" stroke-width="10"/><path d="M0 634 H70 M470 634 H540" stroke="${K}" stroke-width="16" stroke-linecap="round"/>
  <g id="${p}-c0">${HANGER(118)}${COAT(118, "#8A5A34", "#5E3A1E")}</g>
  <g id="${p}-c2">${HANGER(430)}${COAT(430, "#7A808E", "#545A68")}</g>
  <g id="${p}-c1">${HANGER(272)}${COAT(272, UNI, UNID, { uni: true, long: true })}</g>`);
// wall mirror (oval, wooden frame) with the reflection of the uniformed silhouette (head and shoulders); viewBox 300 x 440
const MIRROR = () => SV(300, 440, `<path d="${ell(150, 220, 140, 210)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><defs><clipPath id="mir-cl"><path d="${ell(150, 220, 112, 182)}"/></clipPath></defs>
  <path d="${ell(150, 220, 112, 182)}" fill="#BFE4F4" stroke="${K}" stroke-width="6"/>
  <g clip-path="url(#mir-cl)"><g transform="translate(30 150) scale(1)">${inner(PERSON("", { kind: "uni" })).replace(/ id="-[a-zA-Z]+"/g, "")}</g>
  <path d="M70 120 L150 40 M90 170 L190 70" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".55"/></g>
  <path d="M150 0 L150 14" stroke="${K}" stroke-width="6"/>`);
// the road to the town hall: cobbles in perspective, widening towards the bottom left; viewBox 480 x 200
const ROAD = () => { let s = `<path d="M300 0 H380 L480 200 H0 Z" fill="${STONE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
  for (let r = 0; r < 6; r++) { const y = 14 + r * 32, u = y / 200; const xl = 300 * (1 - u), xr = 380 + 100 * u, n = 3 + r;
    for (let k = 0; k < n; k++) { const w = (xr - xl) / n; s += `<path d="${rr(f1(xl + k * w + 3), y, f1(w - 6), 22, 7)}" fill="${STONED}" opacity=".55"/>`; } }
  return SV(480, 200, s); };
const DESK = () => SV(360, 200, `<path d="M0 30 H360 V60 H0 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M20 60 H340 V196 H20 Z" fill="${WOODD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(40, 80, 130, 96, 6)} ${rr(190, 80, 130, 96, 6)}" fill="none" stroke="${WOOD}" stroke-width="6"/><path d="M95 128 H115 M245 128 H265" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M40 30 L60 6 H150 L130 30 Z" fill="${PAPER}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M250 30 V-2 M240 -2 H262" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`);
// the town cash box: own iron chest with rivets; lid <p>-lid (hinge at the back left 20 70); viewBox 420 x 330
const COINSV = (r = 30) => SV(2 * r + 12, 2 * r + 12, `<path d="${circ(r + 6, r + 6, r)}" fill="${COIN}" stroke="${K}" stroke-width="6"/><path d="${circ(r + 6, r + 6, r * 0.62)}" fill="none" stroke="${COIND}" stroke-width="5"/>`);
const NOTE = () => SV(150, 84, `<path d="${rr(4, 4, 142, 76, 8)}" fill="#8FD39A" stroke="${K}" stroke-width="6"/><path d="${ell(75, 42, 22, 22)}" fill="none" stroke="#3E8A4E" stroke-width="5"/><path d="M18 20 H44 M106 64 H132" stroke="#3E8A4E" stroke-width="5" stroke-linecap="round"/>`);
const CHEST = (p) => SV(420, 330, `<path d="M40 120 H380 V100 Q380 90 370 90 H50 Q40 90 40 100 Z" fill="#7A6A44"/>
  <path d="M150 104 L190 66 L300 78 L262 116 Z" fill="#8FB89A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M70 110 L96 74 L190 86 L170 118 Z" fill="#8FB89A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${[[110, 100], [220, 96], [300, 92], [350, 102]].map(([x, y]) => `<path d="${circ(x, y, 24)}" fill="#BFA25A" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M20 110 H400 V310 Q400 324 386 324 H34 Q20 324 20 310 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M20 170 H400 M20 270 H400" stroke="${IROND}" stroke-width="10"/>${[40, 380].map((x) => [140, 200, 240, 300].map((y) => `<path d="${circ(x, y, 6)}" fill="#8A96B4" stroke="${K}" stroke-width="3"/>`).join("")).join("")}
  <path d="${rr(170, 180, 80, 80, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/><path d="${circ(210, 210, 11)} M206 216 H214 V242 H206 Z" fill="${K}"/>
  <g id="${p}-lid"><path d="M14 110 V70 Q14 30 60 30 H360 Q406 30 406 70 V110 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M30 70 H390" stroke="${IROND}" stroke-width="10"/><path d="M60 46 H200" stroke="#8A96B4" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`);
const GLOWR = (r, col = YEL, id = "") => SV(2 * r, 2 * r, `<g${id ? ` id="${id}"` : ""}>` + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, a2 = a + 0.13; return `<path d="M${r} ${r} L${f1(r + r * Math.cos(a))} ${f1(r + r * Math.sin(a))} L${f1(r + r * Math.cos(a2))} ${f1(r + r * Math.sin(a2))} Z" fill="${col}" opacity=".5"/>`; }).join("") + "</g>");
// spotlight cone, tailor's dummy with the uniform and the cap (no head, no insignia)
const SPOT = () => SV(560, 600, `<path d="M230 0 H330 L560 600 H0 Z" fill="${FLAMEC}" opacity=".28"/><path d="M255 0 H305 L430 600 H130 Z" fill="#fff" opacity=".12"/><path d="${ell(280, 590, 270, 26)}" fill="${FLAMEC}" opacity=".35"/>`);
const DUMMY = (p) => SV(280, 520, `<path d="M140 380 V500 M90 506 H190" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M140 380 V500 M90 506 H190" stroke="${WOOD}" stroke-width="12" stroke-linecap="round"/>
  <path d="M124 96 H156 V120 H124 Z" fill="${WOOD}" stroke="${K}" stroke-width="5"/>
  <g transform="translate(-132 10)">${COAT(272, UNI, UNID, { uni: true })}</g>
  <g transform="translate(40 2) scale(0.6)">${CAPIN}</g>`);
// newspapers: plain text bars (only the big one carries the plate "EXTRABLATT", drawn as a plate div on top); viewBox 520 x 520
const PAPERSV = (big = true) => SV(520, 520, `<path d="M10 10 H510 V510 H10 Z" fill="${PAPER}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M490 14 V506" stroke="${PAPERD}" stroke-width="10"/>
  ${big ? `<path d="${rr(40, 170, 200, 170, 8)}" fill="#D8E4F0" stroke="${K}" stroke-width="5"/><g transform="translate(58 214) scale(0.48)">${CAPIN}</g>` : ""}
  ${Array.from({ length: big ? 8 : 10 }, (_, i) => { const y = (big ? 180 : 50) + i * 36; return `<path d="M${big && y < 350 ? 266 : 40} ${y} H${460 - (i % 3) * 30}" stroke="#9A9282" stroke-width="12" stroke-linecap="round"/>`; }).join("")}
  ${big ? `<path d="M40 470 H300 M40 440 H460" stroke="#9A9282" stroke-width="12" stroke-linecap="round"/>` : ""}`);
const LAUGH = (p) => SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="7"/><path d="M30 52 Q40 38 50 52 M80 52 Q90 38 100 52" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="M32 72 H98 Q96 108 65 110 Q34 108 32 72 Z" fill="#3A0A0A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M46 96 Q65 88 84 96 Q76 106 65 106 Q54 106 46 96 Z" fill="#FF5A6E"/>
  <g id="${p}-tr"><path d="M18 58 Q8 74 14 82 Q22 88 26 76 Q26 68 18 58 Z M112 58 Q122 74 116 82 Q108 88 104 76 Q104 68 112 58 Z" fill="${BLUE}" stroke="${K}" stroke-width="4"/></g>`);
// a generic crown (gold, red velvet, round jewels; no cross, no national symbol); viewBox 260 x 200
const CROWN = () => SV(260, 200, `<path d="M40 120 Q130 60 220 120 V150 H40 Z" fill="#C8303A" stroke="${K}" stroke-width="6"/>
  <path d="M24 150 L14 50 L74 100 L130 22 L186 100 L246 50 L236 150 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[[14, 50], [130, 22], [246, 50]].map(([x, y]) => `<path d="${circ(x, y, 13)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="${rr(18, 146, 224, 42, 12)}" fill="${GOLD}" stroke="${K}" stroke-width="7"/>
  ${[[60, 167, RED], [130, 167, BLUE], [200, 167, GREEN]].map(([x, y, c]) => `<path d="${circ(x, y, 11)}" fill="${c}" stroke="${K}" stroke-width="4"/>`).join("")}<path d="${circ(130, 108, 12)}" fill="${RED}" stroke="${K}" stroke-width="4"/>
  <path d="M44 120 L40 80" stroke="#FFE9A0" stroke-width="7" stroke-linecap="round" opacity=".8"/>`);
// the pardon document: a scroll with text bars and a plain red wax seal (<p>-sl, centre 330 286); viewBox 420 x 360
const SCROLL = (p) => SV(420, 360, `<path d="M40 30 H380 V320 H40 Z" fill="${PAPER}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(20, 10, 380, 36, 18)} ${rr(20, 306, 380, 36, 18)}" fill="${PAPERD}" stroke="${K}" stroke-width="7"/>
  ${[80, 116, 152, 188, 224].map((y, i) => `<path d="M80 ${y} H${340 - (i % 2) * 50}" stroke="#9A9282" stroke-width="11" stroke-linecap="round"/>`).join("")}
  <path d="M80 270 Q110 250 130 272 Q150 290 180 262" fill="none" stroke="#4A4A6A" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-sl"><path d="M300 300 L290 344 L312 330 L330 350 L338 306 Z" fill="${CAPRD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, r = i % 2 ? 34 : 40; return `${i ? "L" : "M"}${f1(330 + r * Math.cos(a))} ${f1(286 + r * Math.sin(a))}`; }).join(" ")} Z" fill="${CAPR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(330, 286, 20)}" fill="none" stroke="${CAPRD}" stroke-width="5"/></g>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the town hall with its tower, in front a cobbler's boot and the uniform cap, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-rh`, cls, 338, 920, 403, 480, RATHAUS(p), "50% 100%")}
${box(`${p}-bt`, cls, 110, 1150, 230, 272, BOOT(), "50% 100%")}
${box(`${p}-cp`, cls, 560, 1262, 300, 141, CAPSV(), "50% 100%")}
${box(`${p}-qm`, cls, 830, 935, 110, 154, QM(), "50% 100%")}
${SPARKS(p, [[220, 1040], [880, 1110], [470, 1310]], 50).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set("#${p}-hm", { svgOrigin: "260 150", rotation: 0 }); gsap.set("#${p}-hh", { svgOrigin: "260 150", rotation: 0 });
      gsap.set(["#${p}-bt", "#${p}-cp", "#${p}-qm", "#${p}-rh"], { rotation: 0, y: 0, scale: 1 });`;
const hookAnim = (p, d) => `${loopKF(`#${p}-qm`, "{ rotation: [0, 8, 0, -8, 0], y: [0, -10, 0, -10, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-bt`, "{ rotation: [0, -3, 0, 3, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-cp`, "{ rotation: [0, 3, 0, -3, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-hm`, "{ rotation: [0, 180, 360] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: rotes Backstein-Rathaus mit Turm, davor Schusterstiefel und Uniformmuetze, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= VOIGT: the cobbler (silhouette) with his hammer, a sign "Schuster", a workbench with a shoe on the last (c02) =================
{
  const p = "voigt";
  const [s, d] = S(p);
  const v = PERSON("voigt-v", { aR: "M170 172 Q226 176 230 124", handR: HAMMER(230, 124, 24) });
  scenes.push(scene(p, "Schuster-Silhouette mit Hammer, Schild Schuster, Werkbank mit Schuh auf dem Leisten", s, d, "",
    `${box("voigt-v", "voigt-stk", 390, 790, 264, 682, v, "50% 100%")}
${box("voigt-bn", "voigt-stk", 680, 1170, 280, 220, BENCH({ last: true, tools: true }), "50% 100%")}
${plate("voigt-nm", 102, 830, 350, 120, "Schuster", 76)}`,
    `${armSet("voigt-v")}
${pop("#voigt-v", 0, 0.9, 0.26, 0, 26)}
${pop("#voigt-bn", 0.05, 0.85, 0.24)}
${loopKF("#voigt-v-aR", "{ rotation: [0, 22, 0] }", 0.25, f2(d - 0.35), 0.36)}
${popWhole("#voigt-nm", 0.25, -5, -2)}
${loopKF("#voigt-nm", "{ rotation: [-2, 1, -2] }", 0.5, f2(d - 1.0), 0.8)}
${plateOut("#voigt-nm", d)}`));
}

// ================= PLEITE: Voigt (silhouette) shrugs with his pockets turned out, a moth flies out, the bench is dusty, a cobweb (c03) =================
{
  const p = "pleite";
  const [s, d] = S(p);
  const v = PERSON("pleite-v", { pockets: true, aR: "M170 172 Q222 214 236 172", aL: "M70 172 Q18 214 4 172" });
  scenes.push(scene(p, "Silhouette mit leeren, herausgestuelpten Taschen zuckt mit den Schultern, Motte fliegt heraus, staubige Werkbank", s, d, "",
    `${box("pleite-bn", "pleite-stk", 102, 1170, 280, 206, BENCH({ shoe: true }), "50% 100%")}
${box("pleite-cw", "pleite-stk", 124, 720, 150, 150, COBWEB())}
${box("pleite-v", "pleite-stk", 400, 740, 264, 682, v, "50% 100%")}
${[0, 1, 2].map((i) => box(`pleite-d${i}`, "pleite-stk", [150, 240, 310][i], [1110, 1090, 1120][i], 110, 80, PUFF(110, 80, 40 + i, "#D8CFC0", "#A89E8A"))).join("\n")}
${box("pleite-mo", "pleite-stk", 600, 1080, 90, 70, MOTH("pleite-mo"))}`,
    `${armSet("pleite-v")}
${pop("#pleite-v", 0, 0.9, 0.26, 0, 26)}
${pop("#pleite-bn", 0, 0.9, 0.22)}
${loopKF("#pleite-v", "{ y: [0, -14, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#pleite-v-aR", "{ rotation: [0, -10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#pleite-v-aL", "{ rotation: [0, 10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${[0, 1, 2].map((i) => `      tl.fromTo("#pleite-d${i}", { opacity: 0, scale: 0.4, y: 10 }, { keyframes: { opacity: [0, 1, 1, 0.7], scale: [0.4, 1, 1.1, 1.2], y: [10, -10, -30, -44] }, duration: ${f2(d - 0.5 - i * 0.2)}, ease: "none", immediateRender: true }, ${f2(0.2 + i * 0.2)});`).join("\n")}
      gsap.set("#pleite-mo-wg", { svgOrigin: "45 38" });
      tl.fromTo("#pleite-mo", { opacity: 0, x: 0, y: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.15, ease: "none", immediateRender: true }, 0.55);
      tl.fromTo("#pleite-mo", { x: 0, y: 0 }, { keyframes: { x: [0, 40, 10, 70, 120], y: [0, -90, -170, -230, -290] }, duration: ${f2(d - 0.75)}, ease: "none", immediateRender: false }, 0.55);
${loopKF("#pleite-mo-wg", "{ scaleY: [1, 0.4, 1] }", 0.55, f2(d - 0.65), 0.16)}`));
}

// ================= TROEDEL: the junk shop rail with the uniform in the middle (glow), Voigt (silhouette) points at it (c04) =================
{
  const p = "troedel";
  const [s, d] = S(p);
  const v = PERSON("troedel-v", { aR: "M170 172 Q226 150 258 110", handR: FINGER(258, 110, -38) });
  scenes.push(scene(p, "Troedelladen: Kleiderstange mit altem Mantel, Hauptmannsuniform in der Mitte leuchtet, Silhouette zeigt darauf", s, d, "",
    `${box("troedel-gl", "troedel-stk", 552, 800, 300, 300, GLOWR(150, YEL, "troedel-gl-g"), "50% 50%")}
${box("troedel-rl", "troedel-stk", 420, 740, 540, 650, RAIL(p), "50% 100%")}
${box("troedel-v", "troedel-stk", 102, 790, 252, 651, v, "50% 100%")}
${SPARKS(p, [[600, 1220], [820, 1180], [700, 860]], 50)}`,
    `${armSet("troedel-v")}
${pop("#troedel-rl", 0, 0.92, 0.24)}
${pop("#troedel-v", 0, 0.9, 0.26, 0, 26)}
      gsap.set("#troedel-c1", { svgOrigin: "272 44" }); gsap.set("#troedel-c0", { svgOrigin: "118 44" }); gsap.set("#troedel-c2", { svgOrigin: "430 44" });
${loopKF("#troedel-c0", "{ rotation: [0, 2, 0, -2, 0] }", 0.2, f2(d - 0.3), 1.2)}
${loopKF("#troedel-c2", "{ rotation: [0, -2, 0, 2, 0] }", 0.2, f2(d - 0.3), 1.1)}
${loopKF("#troedel-c1", "{ rotation: [0, 3, 0, -3, 0] }", 0.5, f2(d - 0.6), 0.9)}
      gsap.set("#troedel-gl-g", { svgOrigin: "150 150" }); tl.fromTo("#troedel-gl-g", { rotation: 0 }, { rotation: 20, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#troedel-gl", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.45);
      tl.to("#troedel-gl-g", { rotation: 60, duration: ${f2(d - 0.85)}, ease: "none" }, 0.85);
${loopKF("#troedel-v-aR", "{ rotation: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.6)}
      tl.fromTo(["#troedel-s0", "#troedel-s1", "#troedel-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.6);
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= HAUPTMANN: Voigt (silhouette) now in the uniform with the peaked cap, proud; a wall mirror shows the uniform (c05) =================
{
  const p = "hauptmann";
  const [s, d] = S(p);
  const v = PERSON("hauptmann-v", { kind: "uni", aR: "M170 172 Q214 240 186 296", aL: "M70 172 Q26 240 54 296" });
  scenes.push(scene(p, "Silhouette jetzt in Uniform mit Schirmmuetze, stolz, Hand an der Huefte; Wandspiegel zeigt die Uniform", s, d, "",
    `${box("hauptmann-mr", "hauptmann-stk", 640, 740, 270, 396, MIRROR(), "50% 0%")}
${box("hauptmann-v", "hauptmann-stk", 250, 765, 276, 713, v, "50% 100%")}
${SPARKS(p, [[200, 900], [580, 840], [560, 1200]], 52)}`,
    `${armSet("hauptmann-v")}
${pop("#hauptmann-v", 0, 0.86, 0.28, -4, 30)}
${pop("#hauptmann-mr", 0.05, 0.9, 0.24)}
${loopKF("#hauptmann-v", "{ scaleY: [1, 1.03, 1], y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#hauptmann-mr", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.2)}
      tl.fromTo(["#hauptmann-s0", "#hauptmann-s1", "#hauptmann-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.4);
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= SOLDATEN: a cobbled street, Voigt (uniform) waves, three soldiers (silhouettes, spiked helmets, rifles as strokes) march in (c06) =================
const SOLD = (id) => PERSON(id, { kind: "soldier", rifle: true, aR: "M170 172 Q194 260 186 340", aL: "M70 172 Q50 250 60 330" });
{
  const p = "soldaten";
  const [s, d] = S(p);
  const v = PERSON("soldaten-v", { kind: "uni", aR: "M170 172 Q214 120 222 70" });
  const X = [420, 580, 740];
  scenes.push(scene(p, "Kopfsteinpflaster, Hauptmann-Silhouette winkt, drei Soldaten-Silhouetten mit Pickelhaube marschieren im Gleichschritt heran", s, d, "",
    `${box("soldaten-v", "soldaten-stk", 102, 790, 240, 620, v, "50% 100%")}
      <div id="soldaten-row" style="${abs(0, 0, 1080, 1920)}">
${X.map((x, i) => box(`soldaten-s${i}`, "soldaten-stk", x, 800, 187, 484, SOLD(`soldaten-s${i}`), "50% 100%")).join("\n")}
      </div>`,
    `${armSet("soldaten-v")}${X.map((_, i) => armSet(`soldaten-s${i}`)).join("")}
${pop("#soldaten-v", 0, 0.9, 0.26, 0, 26)}
      tl.fromTo("#soldaten-row", { x: 40 }, { x: -30, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${X.map((_, i) => `${march(`soldaten-s${i}`, 0, f2(d - 0.1), 0.5)}
${loopKF(`#soldaten-s${i}`, "{ y: [0, -8, 0] }", 0, f2(d - 0.1), 0.25)}`).join("\n")}
${loopKF("#soldaten-v-aR", "{ rotation: [0, 16, 0] }", 0.3, f2(d - 0.4), 0.45)}`));
}

// ================= BEFEHL: Voigt (uniform) points ahead, a speech bubble "!!", the soldiers listen (c07) =================
{
  const p = "befehl";
  const [s, d] = S(p);
  const v = PERSON("befehl-v", { kind: "uni", aR: "M170 172 Q236 176 296 150", handR: FINGER(296, 150, -20) });
  const X = [540, 670, 800];
  scenes.push(scene(p, "Hauptmann-Silhouette zeigt mit dem Zeigefinger nach vorn, Sprechblase mit Ausrufezeichen, drei Soldaten hoeren zu", s, d, "",
    `${box("befehl-v", "befehl-stk", 120, 720, 288, 744, v, "50% 100%")}
${box("befehl-bb", "befehl-stk", 560, 720, 330, 264, BUBBLE("!"), "20% 100%")}
${X.map((x, i) => box(`befehl-s${i}`, "befehl-stk", x, 955, 132, 341, SOLD(`befehl-s${i}`), "50% 100%")).join("\n")}
${[0, 1, 2].map((i) => box(`befehl-m${i}`, "befehl-stk", 500, 870 + i * 40, 50, 20, SV(50, 20, outl("M4 10 H46", "#fff", 8, 8)))).join("\n")}`,
    `${armSet("befehl-v")}
${pop("#befehl-v", 0, 0.9, 0.24, 0, 24)}
${X.map((_, i) => pop(`#befehl-s${i}`, f2(0.05 + i * 0.05), 0.85, 0.22)).join("\n")}
      tl.fromTo("#befehl-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.15);
${loopKF("#befehl-bb", "{ rotation: [0, -3, 0, 3, 0], scale: [1, 1.04, 1, 1.04, 1] }", 0.4, f2(d - 0.5), 0.7)}
      tl.to("#befehl-v-aR", { keyframes: { rotation: [0, -6, 0, -6, 0] }, duration: 0.6, ease: "none" }, 0.2);
${[0, 1, 2].map((i) => `      tl.fromTo("#befehl-m${i}", { opacity: 0, x: -20 }, { keyframes: { opacity: [0, 1, 1, 0], x: [-20, 0, 10, 20] }, duration: 0.6, ease: "none", immediateRender: true }, ${f2(0.2 + i * 0.08)});
      tl.fromTo("#befehl-m${i}", { opacity: 0, x: -20 }, { keyframes: { opacity: [0, 1, 1, 0], x: [-20, 0, 10, 20] }, duration: 0.6, ease: "none", immediateRender: false }, ${f2(0.9 + i * 0.08)});`).join("\n")}
${X.map((_, i) => loopKF(`#befehl-s${i}`, "{ y: [0, -6, 0] }", f2(0.3 + i * 0.05), f2(d - 0.45 - i * 0.05), 0.5)).join("\n")}`));
}

// ================= FOLGEN: Voigt (uniform) marches ahead, the soldiers follow in a row (c08) =================
{
  const p = "folgen";
  const [s, d] = S(p);
  const v = PERSON("folgen-v", { kind: "uni", aL: "M70 172 Q24 132 14 84" });
  const X = [360, 520, 680];
  scenes.push(scene(p, "Hauptmann-Silhouette marschiert voran, drei Soldaten folgen in einer Reihe im Gleichschritt", s, d, "",
    `      <div id="folgen-row" style="${abs(0, 0, 1080, 1920)}">
${box("folgen-v", "folgen-stk", 125, 800, 228, 589, v, "50% 100%")}
${X.map((x, i) => box(`folgen-s${i}`, "folgen-stk", x, 850, 173, 446, SOLD(`folgen-s${i}`), "50% 100%")).join("\n")}
      </div>
${[0, 1, 2].map((i) => box(`folgen-p${i}`, "folgen-stk", [430, 590, 750][i], 1240, 90, 60, PUFF(90, 60, 80 + i, "#D8CFC0", "#A89E8A"))).join("\n")}`,
    `${armSet("folgen-v")}${X.map((_, i) => armSet(`folgen-s${i}`)).join("")}
      tl.fromTo("#folgen-row", { x: 30 }, { x: -20, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${march("folgen-v", 0, f2(d - 0.1), 0.5, 1)}
${loopKF("#folgen-v", "{ y: [0, -8, 0] }", 0, f2(d - 0.1), 0.25)}
${loopKF("#folgen-v-aL", "{ rotation: [0, 8, 0] }", 0, f2(d - 0.1), 0.5)}
${X.map((_, i) => `${march(`folgen-s${i}`, 0, f2(d - 0.1), 0.5, 1)}
${loopKF(`#folgen-s${i}`, "{ y: [0, -8, 0] }", 0, f2(d - 0.1), 0.25)}`).join("\n")}
${[0, 1, 2].map((i) => `      tl.fromTo("#folgen-p${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 0.9, 0], scale: [0.4, 1, 1.2] }, duration: 0.5, ease: "none", immediateRender: true }, ${f2(0.15 + i * 0.12)});
      tl.fromTo("#folgen-p${i}", { opacity: 0, scale: 0.4 }, { keyframes: { opacity: [0, 0.9, 0], scale: [0.4, 1, 1.2] }, duration: 0.5, ease: "none", immediateRender: false }, ${f2(0.9 + i * 0.12)});`).join("\n")}`));
}

// ================= KOEPENICK: the town hall with its tower, a cobbled road leads to the door, a tiny column marches there (c09) =================
{
  const p = "koepenick";
  const [s, d] = S(p);
  const TINY = (i) => PERSON(`koepenick-t${i}`, { kind: i ? "soldier" : "uni", rifle: !!i });
  scenes.push(scene(p, "Rathaus mit Turm, Kopfsteinstrasse fuehrt zur Tuer, kleine Kolonne marschiert hin, Gaslaterne", s, d, "",
    `${box("koepenick-ln", "koepenick-stk", 100, 900, 110, 476, LANTERN(), "50% 100%")}
${box("koepenick-rh", "koepenick-stk", 300, 724, 480, 572, RATHAUS(p), "50% 100%")}
${box("koepenick-rd", "koepenick-stk", 170, 1290, 432, 180, ROAD(), "50% 0%")}
${[0, 1, 2, 3].map((i) => box(`koepenick-t${i}`, "koepenick-stk", 300 - i * 70, 1250 + i * 34, 72, 186, TINY(i), "50% 100%")).join("\n")}`,
    `      gsap.set("#koepenick-hm", { svgOrigin: "260 150" });
${pop("#koepenick-rh", 0, 0.9, 0.26, 0, 20)}
${pop("#koepenick-rd", 0, 0.9, 0.2)}
${pop("#koepenick-ln", 0.05, 0.85, 0.24)}
      tl.to("#koepenick-hm", { rotation: 360, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#koepenick-t${i}", { x: 0, y: 0, scale: 1 }, { x: ${150 + i * 20}, y: ${-70 - i * 20}, scale: 0.75, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
${loopKF(`#koepenick-t${i}`, "{ rotation: [0, 5, 0, -5, 0] }", 0, f2(d - 0.1), 0.5)}`).join("\n")}`));
}

// ================= MEISTER: the mayor (silhouette, gold chain of office) is startled (arms down, one hand at his cheek), Voigt (uniform)
// points diagonally down to the soldier beside him: he gives the order, nobody is touched (c10) =================
{
  const p = "meister";
  const [s, d] = S(p);
  const v = PERSON("meister-v", { kind: "uni", aR: "M170 172 Q222 232 262 292", handR: FINGER(262, 292, 46) });
  const m = PERSON("meister-m", { kind: "mayor", aR: "M170 172 Q198 260 186 340", aL: "M70 172 Q30 168 80 124" });
  scenes.push(scene(p, "Hauptmann-Silhouette zeigt schraeg nach unten zum Soldaten neben ihm, Buergermeister-Silhouette mit Amtskette erschrickt (Arme unten, Hand an der Wange)", s, d, "",
    `${box("meister-v", "meister-stk", 102, 800, 228, 589, v, "50% 100%")}
${box("meister-so", "meister-stk", 400, 850, 173, 446, SOLD("meister-so"), "50% 100%")}
${box("meister-m", "meister-stk", 690, 770, 204, 527, m, "50% 100%")}
${[0, 1].map((i) => box(`meister-x${i}`, "meister-stk", [716, 842][i], 670, 46, 108, EXM(), "50% 100%")).join("\n")}
${[0, 1].map((i) => box(`meister-sw${i}`, "meister-stk", [700, 878][i], 820, 30, 44, SV(30, 44, `<path d="M15 2 Q28 24 24 34 Q15 44 6 34 Q2 24 15 2 Z" fill="${BLUE}" stroke="${K}" stroke-width="4"/>`))).join("\n")}`,
    `${armSet("meister-v")}${armSet("meister-m")}${armSet("meister-so")}
${pop("#meister-v", 0, 0.9, 0.24, 0, 24)}
${pop("#meister-so", 0.05, 0.9, 0.24, 0, 24)}
      tl.fromTo("#meister-m", { scaleY: 1, y: 0 }, { keyframes: { scaleY: [1, 0.9, 1.05, 1], y: [0, 0, -20, 0] }, duration: 0.45, ease: "none", immediateRender: true }, 0.12);
${[0, 1].map((i) => `      tl.fromTo("#meister-x${i}", { opacity: 0, scale: 0.3, rotation: ${i ? 14 : -14} }, { opacity: 1, scale: 1, rotation: ${i ? 8 : -8}, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.2 + i * 0.08)});
${loopKF(`#meister-x${i}`, `{ rotation: [${i ? 8 : -8}, ${i ? -2 : 2}, ${i ? 8 : -8}] }`, f2(0.45 + i * 0.08), f2(d - 0.6 - i * 0.08), 0.4)}`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#meister-sw${i}", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 10, 30, 50] }, duration: 0.9, ease: "none", immediateRender: true }, ${f2(0.4 + i * 0.45)});`).join("\n")}
${loopKF("#meister-m", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.6, f2(d - 0.7), 0.5)}
${loopKF("#meister-so", "{ y: [0, -5, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#meister-v-aR", "{ rotation: [0, 5, 0] }", 0.3, f2(d - 0.4), 0.6)}`));
}

// ================= KASSE: the iron town cash box opens, coins and notes lie inside (no glow, no sparkle, nothing flies);
// Voigt (uniform) reaches for it - shown plainly, not glorified (c11) =================
{
  const p = "kasse";
  const [s, d] = S(p);
  const v = PERSON("kasse-v", { kind: "uni", aR: "M170 172 Q226 228 268 246", aL: "M70 172 Q150 250 200 262" });
  scenes.push(scene(p, "Eiserne Stadtkasse oeffnet sich, darin Muenzen und Scheine (nuechtern, ohne Glanz), Hauptmann-Silhouette greift zu", s, d, "",
    `${box("kasse-ch", "kasse-stk", 340, 960, 410, 322, CHEST(p), "50% 100%")}
${box("kasse-v", "kasse-stk", 102, 800, 228, 589, v, "50% 100%")}`,
    `${armSet("kasse-v")}
${pop("#kasse-ch", 0, 0.9, 0.22)}
${pop("#kasse-v", 0, 0.9, 0.24, 0, 24)}
      gsap.set("#kasse-lid", { svgOrigin: "20 110" });
      tl.fromTo("#kasse-lid", { rotation: 0, y: 0 }, { rotation: -24, y: -40, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.3);
      tl.fromTo("#kasse-v", { x: 0 }, { x: 24, duration: 0.5, ease: "power2.inOut", immediateRender: true }, 0.6);
${loopKF("#kasse-v-aR", "{ rotation: [0, -6, 0] }", 1.1, f2(d - 1.2), 0.5)}
${loopKF("#kasse-ch", "{ rotation: [0, -0.8, 0, 0.8, 0] }", 0.6, f2(d - 0.7), 0.8)}`));
}

// ================= WARUM: a clerk, the mayor and two soldiers (silhouettes) stand in a row, a "?" pops up over each head (c12) =================
{
  const p = "warum";
  const [s, d] = S(p);
  const F = [
    ["warum-a", { kind: "civil" }, 110, 800, 0.8],
    ["warum-b", { kind: "mayor" }, 320, 800, 0.8],
    ["warum-c", { kind: "soldier", rifle: true }, 550, 820, 0.77],
    ["warum-d", { kind: "soldier", rifle: true }, 770, 850, 0.72],
  ];
  scenes.push(scene(p, "Schreiber, Buergermeister und zwei Soldaten als Silhouetten in einer Reihe, ueber jedem Kopf ein Fragezeichen", s, d, "",
    `${F.map(([id, o, l, t, k]) => box(id, `${p}-stk`, l, t, f1(240 * k), f1(620 * k), PERSON(id, o), "50% 100%")).join("\n")}
${F.map(([id, , l, t, k], i) => box(`warum-q${i}`, `${p}-stk`, f1(l + 120 * k - 34), f1(t + 40 * k - 112), 68, 95, QM(), "50% 100%")).join("\n")}`,
    `${F.map(([id], i) => `${armSet(id)}
${pop(`#${id}`, f2(i * 0.04), 0.9, 0.22)}
      tl.fromTo("#warum-q${i}", { opacity: 0, scale: 0.3, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.2 + i * 0.12)});
${loopKF(`#warum-q${i}`, `{ rotation: [0, ${i % 2 ? 10 : -10}, 0, ${i % 2 ? -10 : 10}, 0] }`, f2(0.45 + i * 0.12), f2(d - 0.6 - i * 0.12), 0.8)}
${loopKF(`#${id}`, "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 0.8 + i * 0.1)}`).join("\n")}`));
}

// ================= POINTE: the uniform on a tailor's dummy in the spotlight, rays turn behind it (c13) =================
{
  const p = "pointe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Uniform mit Muetze auf einer Schneiderpuppe im Rampenlicht, Strahlen drehen sich, Funkeln", s, d, "",
    `${box("pointe-sp", "pointe-sp0", 260, 690, 560, 600, SPOT(), "50% 0%")}
${box("pointe-ry", "pointe-stk", 290, 720, 500, 500, GLOWR(250, YEL, "pointe-ry-g"), "50% 50%")}
${box("pointe-dm", "pointe-stk", 400, 760, 280, 520, DUMMY(p), "50% 100%")}
${SPARKS(p, [[300, 860], [790, 900], [330, 1200], [760, 1180]], 56)}`,
    `${pop("#pointe-dm", 0, 0.8, 0.3, -6, 30)}
      tl.fromTo("#pointe-sp", { opacity: 0.3, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 0);
      gsap.set("#pointe-ry-g", { svgOrigin: "250 250" }); tl.fromTo("#pointe-ry-g", { rotation: 0 }, { rotation: 20, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#pointe-ry", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.05);
      tl.to("#pointe-ry-g", { rotation: 80, duration: ${f2(d - 0.45)}, ease: "none" }, 0.35);
${loopKF("#pointe-dm", "{ scale: [1, 1.04, 1] }", 0.35, f2(d - 0.45), 0.45)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= LACHT: newspapers "EXTRABLATT" fly in, laughing faces bounce (c14) =================
{
  const p = "lacht";
  const [s, d] = S(p);
  const SM = [[135, 770, 190, -12], [760, 790, 190, 12], [140, 1110, 180, 10]];
  const LF = [[130, 1270], [480, 1260], [810, 1120]];
  scenes.push(scene(p, "Zeitungen EXTRABLATT fliegen herein, lachende Gesichter huepfen", s, d, "",
    `${SM.map(([l, t, w], i) => box(`lacht-p${i}`, "lacht-stk", l, t, w, w, PAPERSV(false))).join("\n")}
      <div id="lacht-np" style="${abs(250, 720, 520, 520)}transform-origin:50% 50%;">
${box("lacht-big", "lacht-stk", 0, 0, 520, 520, PAPERSV(true))}
${plate("lacht-ex", 30, 40, 460, 112, "EXTRABLATT", 72, `background:${PAPER};`)}
      </div>
${LF.map(([l, t], i) => box(`lacht-f${i}`, "lacht-stk", l, t, 130, 130, LAUGH(`lacht-f${i}`), "50% 100%")).join("\n")}`,
    `      tl.fromTo("#lacht-np", { rotation: -30, scale: 0.5 }, { rotation: -5, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
${loopKF("#lacht-np", "{ rotation: [-5, -2, -5], y: [0, -10, 0] }", 0.3, f2(d - 0.4), 0.7)}
${SM.map(([, , , r], i) => `      tl.fromTo("#lacht-p${i}", { scale: 0.3, rotation: ${r * 4}, opacity: 1 }, { scale: 1, rotation: ${r}, duration: 0.35, ease: "power2.out", immediateRender: true }, ${f2(0.05 + i * 0.08)});
${loopKF(`#lacht-p${i}`, `{ rotation: [${r}, ${-r / 2}, ${r}], y: [0, 16, 0] }`, f2(0.4 + i * 0.08), f2(d - 0.55 - i * 0.08), 0.8)}`).join("\n")}
${LF.map((_, i) => `      tl.fromTo("#lacht-f${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.25 + i * 0.08)});
${loopKF(`#lacht-f${i}`, "{ y: [0, -26, 0], rotation: [0, 8, 0, -8, 0] }", f2(0.45 + i * 0.08), f2(d - 0.6 - i * 0.08), 0.36)}`).join("\n")}`));
}

// ================= KAISER: a crown over a document with a red wax seal; Voigt (silhouette, own clothes again) stands calmly, head a little lowered, his cap in his hand (c15) =================
{
  const p = "kaiser";
  const [s, d] = S(p);
  const v = PERSON("kaiser-v", { hatless: true, bow: true, aR: "M170 172 Q196 252 180 316", handR: HANDCAP(184, 330) });
  scenes.push(scene(p, "Krone ueber einer Urkunde mit rotem Siegel, Silhouette von Voigt steht ruhig mit leicht gesenktem Kopf, die Muetze in der Hand", s, d, "",
    `${box("kaiser-gl", "kaiser-stk", 390, 730, 300, 300, GLOWR(150, GOLD, "kaiser-gl-g"), "50% 50%")}
${box("kaiser-cr", "kaiser-stk", 410, 740, 260, 200, CROWN(), "50% 100%")}
${box("kaiser-sc", "kaiser-stk", 340, 935, 410, 351, SCROLL(p), "50% 0%")}
${box("kaiser-v", "kaiser-stk", 128, 820, 228, 589, v, "50% 100%")}
${SPARKS(p, [[360, 790], [720, 800], [800, 1020]], 50)}`,
    `${armSet("kaiser-v")}
${pop("#kaiser-sc", 0, 0.86, 0.26)}
${pop("#kaiser-v", 0, 0.9, 0.24, 0, 24)}
      tl.fromTo("#kaiser-cr", { y: -60, opacity: 1, rotation: -8 }, { y: 0, rotation: 0, duration: 0.35, ease: "back.out(1.8)", immediateRender: true }, 0);
${loopKF("#kaiser-cr", "{ y: [0, -12, 0], rotation: [0, 3, 0, -3, 0] }", 0.35, f2(d - 0.45), 1.0)}
      gsap.set("#kaiser-gl-g", { svgOrigin: "150 150" }); tl.fromTo("#kaiser-gl-g", { rotation: 0 }, { rotation: 15, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#kaiser-gl", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.1);
      tl.to("#kaiser-gl-g", { rotation: 60, duration: ${f2(d - 0.5)}, ease: "none" }, 0.4);
      gsap.set("#kaiser-sl", { svgOrigin: "330 286" });
      tl.fromTo("#kaiser-sl", { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.7);
      tl.to("#kaiser-sc", { keyframes: { scaleY: [1, 0.96, 1] }, duration: 0.2, ease: "none" }, 0.9);
${loopKF("#kaiser-v", "{ scaleY: [1, 1.012, 1] }", 0.3, f2(d - 0.4), 1.1)}
      tl.fromTo(["#kaiser-s0", "#kaiser-s1", "#kaiser-s2"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0.8);
${twinkle(p, 3, 0.8, f2(d - 0.9))}`));
}

// ================= FRAGE: the big uniform cap with a "?", a comment bubble "?"; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-rh`, `#${hp}-bt`, `#${hp}-cp`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-bb", "#frage-qm", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Grosse Uniformmuetze mit Fragezeichen, Kommentar-Blase mit Fragezeichen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-cp", "frage-stk", 270, 960, 480, 226, CAPSV(), "50% 100%")}
${box("frage-qm", "frage-stk", 484, 740, 112, 157, QM(), "50% 100%")}
${box("frage-bb", "frage-stk", 700, 770, 260, 208, BUBBLE(), "20% 100%")}
${SPARKS(p, [[220, 940], [800, 1150]], 50)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-cp", 0, 0.85, 0.25, -4, 20)}
      tl.fromTo("#frage-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.2);
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.35);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.6, f2(LOOP - 0.8), 1.0)}
${loopKF("#frage-qm", "{ rotation: [0, 8, 0, -8, 0] }", 0.45, f2(LOOP - 0.6), 0.9)}
${loopKF("#frage-cp", "{ rotation: [0, -3, 0, 3, 0], y: [0, -10, 0, -10, 0] }", 0.3, f2(LOOP - 0.5), 1.1)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // only the bubble, the "?" and the sparkles fade with the text in the last 3 frames; the cap stays full, the hook picture replaces it in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set("#frage-cp", { opacity: 0 }, ${LOOP});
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
const HOOKW = ["#1906", "/", "Ein", "*SCHUSTER", "/", "erobert", "ein", "/", "*{120}RATHAUS?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Er", "heißt", "/", "*WILHELM", "*VOIGT."] },
  { id: "c03", words: ["Er", "hat", "kein", "Geld,", "/", "keine", "*ARBEIT."] },
  { id: "c04", words: ["Beim", "Trödler", "/", "kauft", "er:", "/", "eine", "*UNIFORM!"] },
  { id: "c05", words: ["Er", "sieht", "aus", "/", "wie", "ein", "/", "*HAUPTMANN."] },
  { id: "c06", words: ["Auf", "der", "Straße", "/", "trifft", "er", "/", "*SOLDATEN."] },
  { id: "c07", words: ["Er", "befiehlt:", "/", "„Mir", "*NACH!“"] },
  { id: "c08", words: ["Und", "die", "Soldaten", "/", "*GEHORCHEN!"] },
  { id: "c09", words: ["Ab", "nach", "/", "*KÖPENICK", "/", "ins", "Rathaus!"] },
  { id: "c10", words: ["Er", "verhaftet", "den", "/", "*{112}BÜRGERMEISTER!"] },
  { id: "c11", words: ["Und", "nimmt", "die", "/", "*{118}STADTKASSE", "mit."] },
  { id: "c12", words: ["Keiner", "fragt", "nach.", "/", "*WARUM?"] },
  { id: "c13", words: ["Wegen", "der", "/", "!UNIFORM!"], shake: "y" },
  { id: "c14", words: ["Ganz", "Deutschland", "/", "*LACHT", "darüber."] },
  { id: "c15", words: ["Und", "später", "/", "begnadigt", "ihn", "/", "der", "*KAISER."] },
  { id: "c16", words: ["Wem", "würdest", "/", "*DU", "gehorchen?"], fadeEnd: true },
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
// ================= backgrounds (eight looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// N a dusk street (stars only at the very top, roofs and chimneys low, two gas lanterns at the far edges, cobbles) (hook, frage, loop);
// W the cobbler's workshop (plank wainscot from y 1040, a shelf with shoes at the very top, floor boards); T the junk shop (shelf with
// junk at the very top, wainscot, floor); S a street in the afternoon (house fronts only low at the sides, cobbles from y 1250);
// R the town hall office (panels, tiled floor); P a stage (dark, curtains at the sides, low); Z deep blue with soft rays low;
// K royal purple with a gold band and a red carpet =================
{
  const R = mulberry32(4040);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const cobbles = (y0, base, dk) => { let s = `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>`, y = y0 + 8, h = 20, row = 0;
    while (y < 1920) { const w = h * 2.3, off = (row % 2) * (w / 2 + 3); for (let x = -off; x < 1080; x += w + 7) s += `<path d="${rr(f1(x), f1(y), f1(w), f1(h), f1(h * 0.42))}" fill="${dk}" opacity=".55"/>`; y += h + 7; h *= 1.13; row++; }
    return s; };
  const boards = (y0, base, line, n = 8) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: n }, (_, i) => `<path d="M0 ${f1(y0 + 30 + i * (i + 4) * 9)} H1080" stroke="${line}" stroke-width="5"/>`).join("");
  const planks = (y0, y1, base, line) => `<path d="M0 ${y0} H1080 V${y1} H0 Z" fill="${base}"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${i * 100 + 40} ${y0} V${y1}" stroke="${line}" stroke-width="5"/>`).join("") + `<path d="M0 ${y0} H1080" stroke="${line}" stroke-width="12"/>`;
  const panels = (y0, y1, base, frame) => `<path d="M0 ${y0} H1080 V${y1} H0 Z" fill="${base}"/><path d="M0 ${y0} H1080" stroke="${frame}" stroke-width="14"/>` + Array.from({ length: 5 }, (_, i) => `<path d="${rr(30 + i * 210, y0 + 40, 180, y1 - y0 - 80, 10)}" fill="none" stroke="${frame}" stroke-width="7"/>`).join("");
  const lamp = (x, y) => nest(x, y, 110, 476, 120, 520, LANTERN());
  const roofs = `<path d="M0 1320 V1210 L60 1160 L120 1210 V1180 H200 L260 1120 L320 1180 V1200 H400 V1150 L470 1100 L540 1150 V1190 H620 L680 1140 L740 1190 V1170 H820 L880 1120 L940 1170 V1200 H1000 L1040 1160 L1080 1190 V1320 Z" fill="#1A2046"/>
        <path d="M150 1180 V1130 H176 V1180 Z M500 1120 V1080 H524 V1120 Z M860 1130 V1092 H884 V1130 Z" fill="#1A2046"/>
        ${[[90, 1230], [300, 1220], [520, 1210], [700, 1225], [900, 1215]].map(([x, y]) => `<path d="${rr(x, y, 34, 44, 6)}" fill="${FLAMEC}" opacity=".55"/>`).join("")}`;
  const shoesShelf = `<path d="M0 230 H1080 V252 H0 Z" fill="#8A5A3A" stroke="#2A160A" stroke-width="5"/>${[90, 260, 780, 950].map((x) => `<path d="M${x} 230 Q${x} 186 ${x + 36} 182 H${x + 60} Q${x + 110} 192 ${x + 116} 222 Q${x + 118} 230 ${x + 108} 230 Z" fill="#6A3A1E" stroke="#2A160A" stroke-width="5"/>`).join("")}`;
  const junkShelf = `<path d="M0 230 H1080 V252 H0 Z" fill="#5A4A3A" stroke="#1A120A" stroke-width="5"/>
        <path d="M90 230 Q70 190 100 150 H140 Q170 190 150 230 Z" fill="#8A6AA8" stroke="#1A120A" stroke-width="5"/>
        <path d="${circ(280, 180, 46)}" fill="#C8B07A" stroke="#1A120A" stroke-width="5"/><path d="M280 180 V150 M280 180 H302" stroke="#1A120A" stroke-width="5"/><path d="M250 226 H310 V230 H250 Z" fill="#1A120A"/>
        <path d="M780 230 Q770 180 820 176 Q870 180 860 230 Z M860 196 Q890 196 884 214" fill="#7A9A8A" stroke="#1A120A" stroke-width="5"/>
        <path d="M940 230 V170 H1000 V230 Z" fill="#9A6A4A" stroke="#1A120A" stroke-width="5"/>`;
  const houses = (side) => { const x0 = side ? 960 : 0; return `<path d="M${x0} 760 H${x0 + 120} V1300 H${x0} Z" fill="#B07A5E"/><path d="M${x0} 760 H${x0 + 120}" stroke="#6A4434" stroke-width="10"/>` +
    [820, 960, 1100].map((y) => `<path d="${rr(x0 + (side ? 26 : 30), y, 64, 96, 6)}" fill="#3A4C7A" stroke="#6A4434" stroke-width="6"/>`).join(""); };
  const curtain = (side) => { const x0 = side ? 1080 : 0, sg = side ? -1 : 1; return `<path d="M${x0} 0 H${x0 + sg * 50} Q${x0 + sg * 40} 700 ${x0 + sg * 60} 1000 Q${x0 + sg * 150} 1150 ${x0 + sg * 130} 1300 H${x0} Z" fill="#8E1E2E"/>` +
    `<path d="M${x0 + sg * 20} 0 Q${x0 + sg * 16} 700 ${x0 + sg * 30} 1000 Q${x0 + sg * 80} 1160 ${x0 + sg * 70} 1300" fill="none" stroke="#5E1020" stroke-width="10"/>`; };
  const rays = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 1900 L${f1(540 + 1400 * Math.cos(a))} ${f1(1900 + 1400 * Math.sin(a))} L${f1(540 + 1400 * Math.cos(a + 0.05))} ${f1(1900 + 1400 * Math.sin(a + 0.05))} Z" fill="#fff" opacity=".06"/>`; }).join("");
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    .bgl { position: absolute; inset: 0; }
    #bg-n { background: radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%); }
    #bg-w { background: linear-gradient(180deg, #3E2A22 0%, #4E3428 100%); }
    #bg-t { background: linear-gradient(180deg, #2C403C 0%, #34504A 100%); }
    #bg-s { background: linear-gradient(180deg, #2E4A80 0%, #4E6CA4 45%, #8A8CB8 75%, #C89A86 100%); }
    #bg-r { background: linear-gradient(180deg, #4E2630 0%, #5E2E36 100%); }
    #bg-p { background: radial-gradient(ellipse 60% 45% at 50% 50%, #2A2044 0%, #170F2A 70%, #0E0A1C 100%); }
    #bg-z { background: linear-gradient(180deg, #17305E 0%, #1E3C74 60%, #26498A 100%); }
    #bg-k { background: radial-gradient(ellipse 70% 50% at 50% 45%, #5A2E84 0%, #42206A 60%, #2E164E 100%); }
    .bgs { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-n" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${starsAt(16, 30, 240)}${roofs}${cobbles(1300, "#3A3A5A", "#55557A")}${lamp(-10, 880)}${lamp(980, 880)}</svg></div>
    <div id="bg-w" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${shoesShelf}${planks(1040, 1300, "#5E3E2C", "#4A2E1E")}${boards(1300, "#3A2418", "#2A1810")}</svg></div>
    <div id="bg-t" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${junkShelf}${panels(1040, 1300, "#22342F", "#3E5A52")}${boards(1300, "#3E2C22", "#2A1C14")}</svg></div>
    <div id="bg-s" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${houses(0)}${houses(1)}${cobbles(1250, "#8A8296", "#A8A0B2")}</svg></div>
    <div id="bg-r" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${panels(1040, 1250, "#3E1E1A", "#6A3A2E")}<path d="M0 1250 H1080 V1920 H0 Z" fill="#3A2A2E"/>${Array.from({ length: 70 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); return (c + r) % 2 ? `<path d="M${c * 108} ${1250 + r * 96} h108 v96 h-108 Z" fill="#4E3A3E"/>` : ""; }).join("")}</svg></div>
    <div id="bg-p" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${curtain(0)}${curtain(1)}${boards(1250, "#2A1E30", "#1C1222")}</svg></div>
    <div id="bg-z" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920">${rays}${starsAt(10, 30, 240)}</svg></div>
    <div id="bg-k" class="bgl"><svg class="bgs" width="1080" height="1920" viewBox="0 0 1080 1920"><path d="M0 1300 H1080 V1330 H0 Z" fill="${GOLD}"/><path d="M0 1330 H1080 V1920 H0 Z" fill="#7A1E2E"/><path d="M300 1330 L180 1920 H900 L780 1330 Z" fill="#9A2A3A"/></svg></div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // the look switches exactly at the scene cuts; N (dusk street) is the base layer, the others cover it in their scenes; frame 0 and the loop show N
      gsap.set(["#bg-w", "#bg-t", "#bg-s", "#bg-r", "#bg-p", "#bg-z", "#bg-k"], { opacity: 0 });
      tl.set("#bg-w", { opacity: 1 }, ${C.c02[0]}); tl.set("#bg-w", { opacity: 0 }, ${C.c04[0]});
      tl.set("#bg-t", { opacity: 1 }, ${C.c04[0]}); tl.set("#bg-t", { opacity: 0 }, ${C.c06[0]});
      tl.set("#bg-s", { opacity: 1 }, ${C.c06[0]}); tl.set("#bg-s", { opacity: 0 }, ${C.c10[0]});
      tl.set("#bg-r", { opacity: 1 }, ${C.c10[0]}); tl.set("#bg-r", { opacity: 0 }, ${C.c13[0]});
      tl.set("#bg-p", { opacity: 1 }, ${C.c13[0]}); tl.set("#bg-p", { opacity: 0 }, ${C.c14[0]});
      tl.set("#bg-z", { opacity: 1 }, ${C.c14[0]}); tl.set("#bg-z", { opacity: 0 }, ${C.c15[0]});
      tl.set("#bg-k", { opacity: 1 }, ${C.c15[0]}); tl.set("#bg-k", { opacity: 0 }, ${C.c16[0]});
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
// ---------- Klotz gag (Folge 40): the much too big uniform cap ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const CAP_T = f2(C.c05[0] + 0.25);   // "Er sieht aus wie ein HAUPTMANN.": his visible hand puts on a much too big cap, then he salutes
const ATTN_T = f2(C.c08[0] + 0.1);   // "GEHORCHEN!": he stands to attention (arms straight down, body stretched)
const SLIDE_T = f2(C.c13[0] + 0.25); // "UNIFORM!": the cap slides down to his brows, never over his eyes
const PUSH_T = f2(C.c15[0] + 0.35);  // "KAISER.": his hand pushes the cap back up
const FALL_T = f2(C.c16[0] + 1.25);  // before the loop: the cap hops off and falls BEHIND him out of the picture
const SOFT_T = f2(LOOPK - 0.5);      // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [], R: [[CAP_T, f2(CAP_T + 1.95)], [PUSH_T, f2(PUSH_T + 1.0)]] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "worried"], [C.c04[0], "wow"], [C.c05[0], "impressed"], [f2(CAP_T + 0.95), "happy"], [C.c06[0], "surprised"],
  [C.c07[0], "look"], [ATTN_T, "attn"], [C.c09[0], "happy"], [C.c10[0], "wow"], [C.c11[0], "impressed"], [C.c12[0], "curious"],
  [C.c13[0], "wow"], [SLIDE_T, "capup"], [C.c14[0], "happy"], [C.c15[0], "impressed"], [f2(PUSH_T + 0.7), "wow"], [C.c16[0], "curious"],
  [FALL_T, "up"], [f2(FALL_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the cap: viewBox 340 x 160 at body (-20, -98): band bottom at body y 40, visor bottom ~y 60 (his eyes start at y ~88)
const CAPB = { l: f1(-20 * U), t: f1(-98 * U), w: f1(340 * U), h: f1(160 * U) };
const OU = (x, y) => `x: ${f1(x * U)}, y: ${f1(y * U)}`;
// hand points (body units): H1 beside his head top right holding the cap at its band, H2 the cap set on, H3 the salute at the visor's right end
const H1 = [300, -36], H2 = [290, 18], H3 = [276, 46], HP1 = [292, 38], HP2 = [292, 18];
let gag = "";
{
  for (const id of ["k-cap", "k-capB"]) EXEMPT[id] = [[CAP_T, f2(FALL_T + 1.0)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-l1", "#k-l2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-h2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const CAPS = `["#k-cap", "#k-capB"]`;
  const H0 = handAt("R", moodAt(CAP_T - 0.01).aR, 1), HE = handAt("R", moodAt(CAP_T + 2.0).aR, 1);
  const P0 = handAt("R", moodAt(PUSH_T - 0.01).aR, 1), PE = handAt("R", moodAt(PUSH_T + 1.05).aR, 1);
  gag += `      // (${CAP_T}) his right hand (front arm copy) comes up beside his head, the cap appears IN the hand, he sets it on, then salutes
      tl.set("#k-armR", { opacity: 0 }, ${CAP_T}); tl.set("#k-afR2", { opacity: 1 }, ${CAP_T});
${mv(H0, H1, CAP_T, 0.3)}      tl.set("#k-cap", { opacity: 1 }, ${f2(CAP_T + 0.3)});
      tl.fromTo(${CAPS}, { ${OU(10, -56)}, scale: 0.6, transformOrigin: "89% 72%" }, { ${OU(10, -56)}, scale: 1, transformOrigin: "89% 72%", duration: 0.12, ease: "power2.out", immediateRender: false }, ${f2(CAP_T + 0.3)});
      tl.set(${CAPS}, { transformOrigin: "50% 100%" }, ${f2(CAP_T + 0.45)});
      // the hand holds the cap still for 5 frames (${f2(CAP_T + 0.44)}-${f2(CAP_T + 0.61)}), then puts it on
${mv(H1, H2, f2(CAP_T + 0.61), 0.3)}      tl.fromTo(${CAPS}, { ${OU(10, -56)} }, { x: 0, y: 0, duration: 0.3, ease: "power2.inOut", immediateRender: false }, ${f2(CAP_T + 0.61)});
      tl.to("#k-cap", { keyframes: { scaleY: [1, 0.92, 1.03, 1] }, duration: 0.2, ease: "none" }, ${f2(CAP_T + 0.91)});
${mv(H2, H3, f2(CAP_T + 0.95), 0.15, "power2.out")}      // salute held ${f2(CAP_T + 1.1)}-${f2(CAP_T + 1.6)}
${mv(H3, HE, f2(CAP_T + 1.6), 0.32)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(CAP_T + 1.93)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(CAP_T + 2.0).aR} }, ${f2(CAP_T + 1.93)});
      // (${ATTN_T}) attention: the whole figure (cap included) stretches a little and stays so until the next cut
      tl.to("#k-att", { scaleY: 1.06, scaleX: 0.97, duration: 0.15, ease: "power2.out" }, ${ATTN_T});
      tl.to("#k-att", { scaleY: 1, scaleX: 1, duration: 0.15, ease: "power2.inOut" }, ${f2(C.c09[0] - 0.05)});
      // (${SLIDE_T}) UNIFORM: the cap slides down to just above his brows (visor bottom at body y ~72, brows from 74, eyes from ~94) and wobbles
      tl.to(${CAPS}, { keyframes: { y: [0, ${f1(14 * U)}, ${f1(9 * U)}, ${f1(13 * U)}, ${f1(11 * U)}, ${f1(12 * U)}], rotation: [0, -5, 4, -3, 2, 0] }, duration: 0.6, ease: "none" }, ${SLIDE_T});
      // (${PUSH_T}) his hand pushes it back up
      tl.set("#k-armR", { opacity: 0 }, ${PUSH_T}); tl.set("#k-afR2", { opacity: 1 }, ${PUSH_T});
${mv(P0, HP1, PUSH_T, 0.3)}${mv(HP1, HP2, f2(PUSH_T + 0.32), 0.22)}      tl.to(${CAPS}, { y: 0, duration: 0.22, ease: "power2.inOut" }, ${f2(PUSH_T + 0.32)});
${mv(HP2, PE, f2(PUSH_T + 0.6), 0.32)}      tl.set("#k-afR2", { opacity: 0 }, ${f2(PUSH_T + 0.93)}); tl.set("#k-armR", { opacity: 1, rotation: ${moodAt(PUSH_T + 1.05).aR} }, ${f2(PUSH_T + 0.93)});
      // (${FALL_T}) the cap hops up off his head, then (fully above his head) the copy BEHIND his body takes over and falls down out of the picture
      tl.to(${CAPS}, { ${OU(-10, -50)}, rotation: -10, duration: 0.22, ease: "power2.out" }, ${FALL_T});
      tl.set("#k-cap", { opacity: 0 }, ${f2(FALL_T + 0.22)}); tl.set("#k-capB", { opacity: 1 }, ${f2(FALL_T + 0.22)});
      tl.to(${CAPS}, { ${OU(0, 520)}, rotation: 0, scale: 0.5, duration: 0.6, ease: "power2.in" }, ${f2(FALL_T + 0.22)});
      tl.set("#k-capB", { opacity: 0 }, ${f2(FALL_T + 0.84)});
`;
}
export const KLOTZ_INFO = { CAP_T, ATTN_T, SLIDE_T, PUSH_T, FALL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-cap", "#k-capB"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afR2", { opacity: 0 });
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-att", { scaleX: 1, scaleY: 1 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 66)}, ease: "sine.inOut", yoyo: true, repeat: 65 }, 0);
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-att", { scaleX: 1, scaleY: 1 }, ${LOOPK});
      tl.set("#k-afR2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his right arm for the cap gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afR2"><line id="k-l1" x1="252" y1="190" x2="252" y2="270" stroke="#7A2E00" stroke-width="46" stroke-linecap="round"/><line id="k-l2" x1="252" y1="190" x2="252" y2="270" stroke="#F06A0C" stroke-width="34" stroke-linecap="round"/>
    <circle id="k-h2" cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the cap: a front copy (over his body, for wearing; it never reaches his eyes) and a back copy (BEHIND his body, only for the fall)
const cbox = `left:${CAPB.l}px;top:${CAPB.t}px;width:${CAPB.w}px;height:${CAPB.h}px;transform-origin:50% 100%;`;
const capFront = `      <div id="k-cap" class="k-prop" style="${cbox}">${CAPSV()}</div>`;
// the back copy sits in a clip box that ends at his feet line (body y 250, above the gap between his feet): while it falls behind him it never shows below or in front of his feet
const CLIPB = { l: -200, t: -400, w: 660, h: f1(400 + 250 * U) };
const capBack = `      <div id="k-capclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        <div id="k-capB" class="k-prop" style="left:${f1(CAPB.l - CLIPB.l)}px;top:${f1(CAPB.t - CLIPB.t)}px;width:${CAPB.w}px;height:${CAPB.h}px;transform-origin:50% 100%;">${CAPSV()}</div>
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The cap is inside his squash layer (it moves with him): a front copy for wearing (it never reaches his eyes) and a back copy
       BEHIND his body for the fall; the front arm copy (#k-arms) is drawn over everything, so the hand that holds the cap stays visible. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    .plate { border-radius: 18px; border: 7px solid ${K}; ${STK} }
    #k-att { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-cap, #k-capB { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq"><div id="k-att">
${capBack}
      <div id="k-body">
${klotzSvg}
      </div>
${capFront}
      ${ARMS}
    </div></div></div></div>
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.7, "drum", 0.08], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.3, "knock", 0.1], [c("c02") + 0.66, "knock", 0.09], [c("c02") + 1.02, "knock", 0.09], [c("c02") + 1.38, "knock", 0.08],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.3, "sigh", 0.1], [c("c03") + 0.55, "flutter", 0.1], [c("c03") + 1.2, "paper", 0.1],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "slide", 0.1], [c("c04") + 0.45, "glow", 0.08], [c("c04") + 0.6, "twinkle", 0.08], [c("c04") + 1.5, "sparkle", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.4, "shine", 0.08],
  [CAP_T + 0.05, "slide", 0.08], [CAP_T + 0.3, "pop2", 0.12], [CAP_T + 0.91, "plop", 0.12], [CAP_T + 0.95, "salute", 0.14], [CAP_T + 1.05, "fanfare2", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "boots", 0.16], [c("c06") + 1.0, "boots", 0.14], [c("c06") + 0.1, "drum", 0.08], [c("c06") + 2.0, "boots", 0.12],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.14], [c("c07") + 0.15, "boing", 0.1], [c("c07") + 0.3, "stomp", 0.14],
  [c("c08") - 0.05, "whoosh1", 0.16], [c("c08"), "boots", 0.16], [ATTN_T + 0.05, "stomp", 0.18], [c("c08") + 1.0, "boots", 0.14], [c("c08") + 0.2, "drum", 0.09],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "pop1", 0.14], [c("c09") + 0.1, "boots", 0.1], [c("c09") + 1.1, "boots", 0.09], [c("c09") + 0.5, "gong", 0.06],
  [c("c10") - 0.05, "whoosh1", 0.2], [c("c10") + 0.12, "boing", 0.12], [c("c10") + 0.2, "impact", 0.08], [c("c10") + 0.25, "pop2", 0.12], [c("c10") + 0.6, "hmm", 0.08], [c("c10") + 1.2, "stomp", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.3, "creak", 0.1], [c("c11") + 0.4, "register", 0.16], [c("c11") + 0.5, "coins", 0.12],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12") + 0.2, "blip", 0.1], [c("c12") + 0.32, "blip", 0.09], [c("c12") + 0.44, "blip", 0.09], [c("c12") + 0.56, "blip", 0.08], [c("c12") + 1.0, "hmm", 0.08],
  [c("c13") - 0.05, "whoosh2", 0.2], [c("c13") + 0.02, "impact", 0.18], [c("c13") + 0.05, "tada", 0.12], [c("c13") + 0.15, "drum", 0.12], [c("c13") + 0.3, "sparkle", 0.1], [SLIDE_T, "slide", 0.1], [SLIDE_T + 0.3, "boing", 0.08],
  [c("c14") - 0.05, "whoosh1", 0.18], [c("c14"), "news", 0.16], [c("c14") + 0.25, "chuckle", 0.14], [c("c14") + 0.5, "news", 0.12], [c("c14") + 0.9, "giggle", 0.08],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15"), "royal", 0.14], [c("c15") + 0.7, "seal", 0.16], [c("c15") + 0.9, "chime", 0.06], [PUSH_T + 0.32, "slide", 0.08], [PUSH_T + 0.55, "pop2", 0.08],
  [c("c16") - 0.05, "whoosh1", 0.18], [c("c16"), "pop2", 0.16], [c("c16") + 0.35, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [FALL_T, "boing", 0.1], [FALL_T + 0.3, "fall", 0.07],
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
