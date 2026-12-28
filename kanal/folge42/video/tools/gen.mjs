// Generator for Folge 42 "Tiere vor Gericht - die Ratten von Autun" (Staffel 5): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-41 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole and leave (>= 6 frames) before the next caption,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is visible in
// its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before.
// New in Folge 42 (all own flat drawings): cute comic rats (big eyes, pink ears, nothing gross), a judge's gavel on its block, a parchment
// summons with a plain wax seal (no coat of arms), a half-timbered little town with a church tower, a barley field whose ears vanish,
// a courtroom with an empty dock, a judge's bench and a wall clock, the lawyer as a silhouette in a robe, a map with villages,
// a town crier silhouette in front of the church tower, a path with a warning sign, grim cat silhouettes sitting on walls,
// a file folder that closes in a cloud of dust. People only as silhouettes.
// Klotz gag: his visible left hand puts a small white lawyer's wig on his head (above his brows), he raises a finger; at "KATZEN!" a mini
// rat jumps up BEHIND his back; before the loop the wig falls behind him out of the picture (never in front of his face or feet).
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
const SIL = "#262E5C", SILD = "#1A2046", SILL = "#47528A";                                   // people: silhouettes only
const RAT = "#B4AED0", RATD = "#857DA8", RATL = "#E2DDF2", EAR = "#FFA9C8", EARD = "#FF7FAE", NOSE = "#FF6FA8"; // cute comic rats
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18", PAPER = "#F6EEDC", PAPERD = "#D8CBAE";
const PARCH = "#F4E2B8", PARCHD = "#D9BE84", PARCHL = "#FFF3D6", WAX = "#D2343A", WAXD = "#8E1A22", WAXL = "#F0646A";
const BARL = "#F2C24A", BARLD = "#C8902A", BARLL = "#FFE08A", STALK = "#C9A646";                     // barley
const WALLC = "#F3E6C8", BEAM = "#6A3C1E", ROOF = "#C8553A", ROOFD = "#8E3424", STONE = "#B9A98E", STONED = "#8A7A62", STONEL = "#D8CBB0";
const SLATE = "#4A5478", SLATED = "#2E3656", WIN = "#FFD86A", WIND = "#7FB8E0";
const ROBE = "#161B3A", ROBEL = "#2E3666", BAND = "#FFFFFF";                                          // the lawyer's robe (silhouette)
const CAT = "#121630", CATL = "#3A4278", CATEYE = "#FFE04A";
const LEAF = "#3FAE5A", LEAFD = "#22783A", LEAFL = "#6FD07E";
const GREY = "#AEB6C8", GREYD = "#727C94", GOLDB = "#F2C14E", GOLDD = "#B8862A";
const GREEN = "#3FD17A", GREEND = "#22A055", BLUE = "#5BC8FF", PINK = "#FF6FA8", ORANGE = "#FF9A2E";
const PATHC = "#E6C88E", PATHD = "#B8965A", GRASS = "#5BB65A", GRASSD = "#3A8E44";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.1], ["c03", 2.3], ["c04", 2.0], ["c05", 2.7], ["c06", 2.3], ["c07", 2.3], ["c08", 2.3], ["c09", 2.3],
  ["c10", 2.7], ["c11", 2.3], ["c12", 2.7], ["c13", 1.8], ["c14", 2.4], ["c15", 2.3], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, autun: C.c02, gerste: C.c03, ankl: C.c04, ger: C.c05, anw: C.c06, nic: C.c07, vor: C.c08, alle: C.c09,
  ueb: C.c10, wie: C.c11, weg: C.c12, gef: C.c13, kat: C.c14, san: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 42, the rats of Autun) =================
const box = (id, cls, l, t, w, h, svg, org = "50% 50%") => `      <div id="${id}" class="${cls}" style="${abs(l, t, w, h)}transform-origin:${org};">${svg}</div>`;
const outl = (d, col, w, ow = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const QM = (col = YEL) => SV(100, 140, `${outl("M26 44 C26 12 76 10 76 42 C76 66 50 66 50 92", col, 20, 14)}<path d="${circ(50, 122, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const EXM = (col = YEL) => SV(60, 140, `${outl("M30 14 V86", col, 22, 14)}<path d="${circ(30, 120, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const CLOUD = (w, h, cs, fill = "#E8E2D4", shade = "#B8AE9A") => SV(w, h, `${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="12"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${fill}"/>`).join("")}${cs.map(([x, y, r]) => `<path d="${circ(x + r * 0.25, y + r * 0.3, r * 0.55)}" fill="${shade}" opacity=".45"/>`).join("")}`);
const PUFF = (w, h, seed, fill, shade) => { const R = mulberry32(seed); const n = 5; const cs = Array.from({ length: n }, (_, i) => [f1(w * (0.2 + (0.6 * i) / (n - 1))), f1(h * (0.58 + (R() - 0.5) * 0.2)), f1(Math.min(w / 5.6, h * 0.34) * (0.8 + R() * 0.4))]);
  cs.push([f1(w * 0.42), f1(h * 0.38), f1(Math.min(w / 5.5, h * 0.3))], [f1(w * 0.62), f1(h * 0.36), f1(Math.min(w / 6, h * 0.28))]); return CLOUD(w, h, cs, fill, shade); };
const BUBBLE = () => SV(300, 240, `<path d="M40 12 H260 Q290 12 290 42 V150 Q290 180 260 180 H120 L70 230 L80 180 H40 Q10 180 10 150 V42 Q10 12 40 12 Z" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <g transform="translate(116 26) scale(0.96)">${inner(QM())}</g>`);
const GLOWR = (r, col = YEL, id = "") => SV(2 * r, 2 * r, `<g${id ? ` id="${id}"` : ""}>` + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, a2 = a + 0.13; return `<path d="M${r} ${r} L${f1(r + r * Math.cos(a))} ${f1(r + r * Math.sin(a))} L${f1(r + r * Math.cos(a2))} ${f1(r + r * Math.sin(a2))} Z" fill="${col}" opacity=".5"/>`; }).join("") + "</g>");
const HALO = (r, col = YEL) => SV(2 * r, 2 * r, `<path d="${circ(r, r, r)}" fill="${col}" opacity=".22"/><path d="${circ(r, r, r * 0.72)}" fill="${col}" opacity=".3"/>`);
const ARROW = (col = RED) => SV(200, 110, `${outl("M14 55 H150", col, 26, 14)}<path d="M136 14 L194 55 L136 96 Z" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`);
const EQ = () => SV(110, 90, `<path d="${rr(6, 8, 98, 26, 13)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${rr(6, 56, 98, 26, 13)}" fill="#fff" stroke="${K}" stroke-width="7"/>`);


// ---------- a cute comic rat (big head, big eyes, pink ears, tiny tail kept out of focus); viewBox 200 x 200, feet at the bottom ----------
// o.full: puffed cheeks (full of barley, group <p>-ch); o.scared: small pupils, worried brows, small o mouth; o.look [dx, dy] for the pupils
const RATSV = (p, o = {}) => {
  const [lx, ly] = o.look || [0, 0], pr = o.scared ? 6 : 9;
  return SV(200, 200, `${outl("M150 176 Q186 178 186 148 Q186 130 172 132", EAR, 8, 10)}
  <path d="${ell(100, 150, 60, 46)}" fill="${RAT}" stroke="${K}" stroke-width="7"/><path d="${ell(100, 162, 34, 28)}" fill="${RATL}"/>
  <path d="${ell(74, 192, 19, 9)} ${ell(126, 192, 19, 9)}" fill="${EAR}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(48, 46, 30)} ${circ(152, 46, 30)}" fill="${RAT}" stroke="${K}" stroke-width="7"/><path d="${circ(49, 48, 18)} ${circ(151, 48, 18)}" fill="${EAR}"/>
  <path d="${ell(100, 92, 60, 52)}" fill="${RAT}" stroke="${K}" stroke-width="7"/>
  ${o.full ? `<g id="${p}-ch"><path d="${circ(58, 118, 27)} ${circ(142, 118, 27)}" fill="${RATL}" stroke="${K}" stroke-width="6"/><path d="${circ(52, 110, 7)} ${circ(136, 110, 7)}" fill="#fff" opacity=".6"/></g>` : `<path d="${ell(60, 114, 13, 8)} ${ell(140, 114, 13, 8)}" fill="${PINK}" opacity=".45"/>`}
  <path d="${ell(78, 86, 17, 20)} ${ell(122, 86, 17, 20)}" fill="#fff" stroke="${K}" stroke-width="5"/>
  <g id="${p}-pu"><path d="${circ(80 + lx, 90 + ly, pr)} ${circ(124 + lx, 90 + ly, pr)}" fill="#141414"/><path d="${circ(84 + lx, 84 + ly, 3.5)} ${circ(128 + lx, 84 + ly, 3.5)}" fill="#fff"/></g>
  ${o.scared ? `<path d="M62 66 L88 58 M138 66 L112 58" stroke="${K}" stroke-width="6" stroke-linecap="round"/>` : ""}
  <path d="${ell(100, 112, 11, 8)}" fill="${NOSE}" stroke="${K}" stroke-width="4"/>
  ${o.scared ? `<path d="${ell(100, 132, 7, 8)}" fill="#3A0A0A"/>` : `<path d="M88 124 Q100 134 112 124" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M95 127 H105 V136 H95 Z" fill="#fff" stroke="${K}" stroke-width="3"/>`}
  <path d="M84 116 L44 108 M84 121 L42 124 M116 116 L156 108 M116 121 L158 124" stroke="${K}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  <path d="${ell(78, 150, 12, 10)} ${ell(122, 150, 12, 10)}" fill="${EAR}" stroke="${K}" stroke-width="4"/>`);
};
// ---------- the gavel (hammer only, head left, handle to the right) and its round sound block ----------
const GAVELH = () => SV(360, 160, `${outl("M150 80 H330", WOOD, 22, 12)}<path d="${circ(338, 80, 17)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 22, 140, 116, 24)}" fill="#7A4420" stroke="${K}" stroke-width="8"/>
  <path d="M44 24 V136 M136 24 V136" stroke="${K}" stroke-width="22"/><path d="M44 26 V134 M136 26 V134" stroke="${GOLDB}" stroke-width="12"/>
  <path d="M60 42 H120" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".3"/>`);
const BLOCK = () => SV(260, 100, `<path d="M14 36 V64 A116 26 0 0 0 246 64 V36 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ell(130, 36, 116, 26)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${ell(130, 36, 70, 12)}" fill="none" stroke="${WOOD}" stroke-width="4" opacity=".6"/>`);
// ---------- the wax seal: a plain wavy disc with a simple star (no coat of arms); viewBox 120 x 120 ----------
const sealPath = (cx, cy, r) => { let d = ""; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, rr2 = r + r * 0.09 * Math.cos(12 * a); d += `${i ? "L" : "M"}${f1(cx + rr2 * Math.cos(a))} ${f1(cy + rr2 * Math.sin(a))} `; } return d + "Z"; };
const starPath = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
const SEALSV = () => SV(120, 150, `<path d="M44 70 L30 146 L46 134 L56 148 L62 76 Z M76 70 L90 146 L74 134 L64 148 L58 76 Z" fill="${WAXD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${sealPath(60, 60, 50)}" fill="${WAX}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(60, 60, 33)}" fill="none" stroke="${WAXD}" stroke-width="5"/>
  <path d="${starPath(60, 60, 19)}" fill="${WAXL}" stroke="${WAXD}" stroke-width="3" stroke-linejoin="round"/><path d="M34 40 Q44 26 60 24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
// ---------- the parchment (summons): rolled ends, lines of "writing" (no real text), optional seal; viewBox 360 x 460 ----------
const PARCHSV = (o = {}) => SV(360, 460, `<g transform="rotate(${o.tilt || 0} 180 230)">
  <path d="M46 38 Q62 230 42 422 H318 Q298 230 314 38 Z" fill="${PARCH}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M70 60 Q80 230 66 400" fill="none" stroke="${PARCHD}" stroke-width="8" opacity=".5"/>
  ${o.lines === false ? "" : Array.from({ length: o.n || 6 }, (_, i) => `<path d="M${i ? 86 : 120} ${(o.y0 || 104) + i * 34} H${i ? 274 - (i % 3) * 34 : 240}" stroke="${i ? PARCHD : WOOD}" stroke-width="${i ? 10 : 13}" stroke-linecap="round"/>`).join("")}
  <path d="${rr(18, 12, 324, 48, 24)}" fill="${PARCHD}" stroke="${K}" stroke-width="7"/><path d="M40 26 H320" stroke="${PARCHL}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(18, 400, 324, 48, 24)}" fill="${PARCHD}" stroke="${K}" stroke-width="7"/><path d="M40 414 H320" stroke="${PARCHL}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
  ${o.seal === false ? "" : nest(126, 282, 108, 135, 120, 150, SEALSV())}</g>`);
// a small rolled scroll (the summons delivered to a village); viewBox 80 x 60
const MSCROLL = () => SV(80, 60, `<path d="${rr(10, 14, 60, 34, 6)}" fill="${PARCH}" stroke="${K}" stroke-width="5"/><path d="${ell(12, 31, 8, 18)} ${ell(68, 31, 8, 18)}" fill="${PARCHD}" stroke="${K}" stroke-width="5"/>
  <path d="M30 22 V40 M40 22 V40" stroke="${WAX}" stroke-width="6"/><path d="${circ(35, 44, 8)}" fill="${WAX}" stroke="${K}" stroke-width="3"/>`);

// ---------- the little town: half-timbered houses and the church tower ----------
// a half-timbered house: cream walls, dark beams (posts, a middle beam, braces), lit windows, a steep red roof; viewBox w x h
const HOUSE = (w, h, o = {}) => {
  const rh = Math.round(w * 0.62), x0 = 12, x1 = w - 12, mid = Math.round(rh + (h - rh) * 0.48), xm = Math.round(w / 2);
  const win = (cx, cy) => `<path d="${rr(cx - 19, cy - 24, 38, 48, 5)}" fill="${o.dark ? WIND : WIN}" stroke="${K}" stroke-width="5"/><path d="M${cx} ${cy - 22} V${cy + 22} M${cx - 17} ${cy} H${cx + 17}" stroke="${BEAM}" stroke-width="4"/>`;
  return SV(w, h, `<path d="M${x0} ${rh} H${x1} V${h} H${x0} Z" fill="${WALLC}" stroke="${K}" stroke-width="7"/>
  <path d="M${x0 + 10} ${rh + 6} V${h - 4} M${xm} ${rh + 6} V${h - 4} M${x1 - 10} ${rh + 6} V${h - 4} M${x0} ${rh + 8} H${x1} M${x0} ${mid} H${x1}
    M${x0 + 10} ${mid} L${xm} ${rh + 8} M${xm} ${rh + 8} L${x1 - 10} ${mid}" stroke="${BEAM}" stroke-width="11" stroke-linecap="square"/>
  ${win(Math.round((x0 + xm) / 2), Math.round((rh + mid) / 2) + 8)}${win(Math.round((xm + x1) / 2), Math.round((rh + mid) / 2) + 8)}
  ${o.door ? `<path d="M${xm - 26} ${h - 2} V${h - 74} Q${xm} ${h - 100} ${xm + 26} ${h - 74} V${h - 2} Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/>${win(Math.round((x0 + xm) / 2) - 4, Math.round((mid + h) / 2))}` : `${win(Math.round((x0 + xm) / 2), Math.round((mid + h) / 2))}${win(Math.round((xm + x1) / 2), Math.round((mid + h) / 2))}`}
  ${o.chim ? `<path d="M${Math.round(w * 0.68)} ${Math.round(rh * 0.42)} V${Math.round(rh * 0.1)} H${Math.round(w * 0.8)} V${Math.round(rh * 0.6)} Z" fill="${ROOFD}" stroke="${K}" stroke-width="6"/>` : ""}
  <path d="M0 ${rh + 10} L${xm} 0 L${w} ${rh + 10} Z" fill="${o.roof || ROOF}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[0.35, 0.6, 0.82].map((k) => `<path d="M${f1(xm - xm * k + 8)} ${f1(rh * k)} H${f1(xm + xm * k - 8)}" stroke="${ROOFD}" stroke-width="5" opacity=".7"/>`).join("")}`);
};
// the church tower: slate spire, stone tower, belfry with a bell (<p>-bell), a plain clock face, a door; viewBox 200 x 700
const CHURCH = (p) => SV(200, 700, `<path d="M100 2 V-30" stroke="${K}" stroke-width="8"/><path d="${circ(100, -34, 10)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/>
  <path d="M100 4 L172 222 H28 Z" fill="${SLATE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M100 30 L76 214 M100 30 L124 214" stroke="${SLATED}" stroke-width="5"/>
  <path d="M36 216 H164 V700 H36 Z" fill="${STONE}" stroke="${K}" stroke-width="8"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M40 ${276 + i * 62} H160" stroke="${STONED}" stroke-width="4"/><path d="M${i % 2 ? 76 : 120} ${276 + i * 62} V${338 + i * 62}" stroke="${STONED}" stroke-width="4"/>`).join("")}
  <path d="M62 330 V258 Q100 214 138 258 V330 Z" fill="#2A1E30" stroke="${K}" stroke-width="7"/>
  <g id="${p}-bell"><path d="M100 252 V262" stroke="${K}" stroke-width="6"/><path d="M80 310 Q80 268 100 264 Q120 268 120 310 L128 318 H72 Z" fill="${GOLDB}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(100, 322, 7)}" fill="${GOLDD}" stroke="${K}" stroke-width="3"/></g>
  <path d="${circ(100, 424, 42)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/><path d="M100 424 V394 M100 424 L120 434" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="M84 584 V520 Q100 494 116 520 V584 Z" fill="${WIN}" stroke="${K}" stroke-width="6"/>
  <path d="M66 700 V636 Q100 598 134 636 V700 Z" fill="${WOODD}" stroke="${K}" stroke-width="7"/>`);
// a little sign post (the town sign hangs on it); viewBox 40 x 120
const POST = () => SV(40, 120, `<path d="M12 0 H28 V120 H12 Z" fill="${WOOD}" stroke="${K}" stroke-width="6"/>`);

// ---------- a barley stalk: the ear (<p>-e) vanishes when the rats eat it; viewBox 80 x 400 ----------
const BARLEY = (p, s = 0) => SV(80, 400, `${outl("M40 400 Q34 270 44 150", STALK, 7, 8)}
  <path d="M40 310 Q10 286 4 240 Q28 270 41 292 Z M41 250 Q70 232 78 196 Q56 222 42 236 Z" fill="#B9B04A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <g id="${p}-e">${Array.from({ length: 7 }, (_, k) => { const y = 140 - k * 15, x = k % 2 ? 52 : 37; return `<path d="M${x} ${y - 8} L${x + (k % 2 ? 12 : -12)} ${y - 74}" stroke="${BARLD}" stroke-width="3" stroke-linecap="round"/>`; }).join("")}
  ${Array.from({ length: 7 }, (_, k) => { const y = 140 - k * 15, x = k % 2 ? 52 : 37; return `<path d="${ell(x, y, 10, 13)}" fill="${k % 3 === s % 3 ? BARLL : BARL}" stroke="${K}" stroke-width="4"/>`; }).join("")}</g>`);

// ---------- the courtroom: the empty dock, the judge's bench, the judge (silhouette), the wall clock ----------
const DOCK = () => SV(400, 330, `<path d="M8 30 H392 V140 H8 Z" fill="#3A2412" opacity=".75"/>
  <path d="${rr(0, 0, 400, 32, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="${rr(26 + i * 42, 30, 18, 104, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(0, 128, 400, 28, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  <path d="M10 156 H390 V330 H10 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(32, 178, 156, 128, 12)} ${rr(212, 178, 156, 128, 12)}" fill="none" stroke="${WOODD}" stroke-width="7"/>
  <path d="M44 192 H176 M224 192 H356" stroke="${WOODL}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);
const JBENCH = () => SV(400, 460, `<path d="M14 40 H386 V460 H14 Z" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(44, 76, 312, 150, 16)} ${rr(44, 256, 312, 172, 16)}" fill="none" stroke="${WOODD}" stroke-width="8"/>
  <path d="M60 92 H340 M60 272 H340" stroke="${WOODL}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="${circ(200, 342, 30)}" fill="${GOLDB}" stroke="${K}" stroke-width="6"/><path d="${circ(200, 342, 14)}" fill="${GOLDD}"/>
  <path d="${rr(0, 0, 400, 46, 14)}" fill="${WOODL}" stroke="${K}" stroke-width="8"/><path d="M24 14 H376" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/>`);
// the judge: head and shoulders only (silhouette, no face), a round dark-red cap, white bands; viewBox 240 x 240
const JUDGE = () => SV(240, 240, `<path d="M14 240 Q22 158 120 148 Q218 158 226 240 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="6"/>
  <path d="M110 152 L106 206 H120 L120 160 Z M130 152 L134 206 H120 L120 160 Z" fill="#fff" stroke="${K}" stroke-width="4"/>
  <path d="${circ(120, 98, 50)}" fill="${SIL}" stroke="${SILL}" stroke-width="6"/>
  <path d="M70 76 Q66 26 120 22 Q174 26 170 76 Q120 62 70 76 Z" fill="#6A2234" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M70 76 Q120 62 170 76" fill="none" stroke="${GOLDB}" stroke-width="7"/>`);
// the wall clock: hour hand <p>-h, minute hand <p>-m (rotate about 100 100); viewBox 200 x 200
const CLOCK = (p) => SV(200, 200, `<path d="${circ(100, 100, 92)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="${circ(100, 100, 76)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, r0 = i % 3 ? 62 : 54; return `<path d="M${f1(100 + r0 * Math.cos(a))} ${f1(100 + r0 * Math.sin(a))} L${f1(100 + 70 * Math.cos(a))} ${f1(100 + 70 * Math.sin(a))}" stroke="${K}" stroke-width="${i % 3 ? 4 : 7}" stroke-linecap="round"/>`; }).join("")}
  <g id="${p}-h"><path d="M100 100 V62" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>
  <g id="${p}-m"><path d="M100 108 V36" stroke="${WAX}" stroke-width="7" stroke-linecap="round"/></g><path d="${circ(100, 100, 8)}" fill="${K}"/>`);

// ---------- the lawyer: a silhouette in a wide dark robe with white bands and a soft cap, no face; viewBox 300 x 600 ----------
// right arm <p>-ar (pivot 212 186) can be raised; o.finger: a raised index finger at the hand; o.book: a book under the left arm
const LAWYER = (p, o = {}) => SV(300, 600, `<path d="${ell(116, 588, 36, 12)} ${ell(184, 588, 36, 12)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>
  <path d="M150 150 Q86 160 72 240 L42 584 H258 L228 240 Q214 160 150 150 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M122 262 L104 576 M178 262 L196 576 M150 280 V578" stroke="${ROBEL}" stroke-width="6" stroke-linecap="round"/>
  <g><path d="M94 182 Q52 200 40 300 L30 384 Q52 400 76 388 L88 300 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(52, 396, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  ${o.book ? `<path d="${rr(14, 300, 74, 96, 8)}" fill="#7A3A22" stroke="${K}" stroke-width="6" transform="rotate(-8 50 348)"/><path d="M26 314 V384" stroke="${PAPER}" stroke-width="6" transform="rotate(-8 50 348)"/>` : ""}</g>
  <path d="M136 160 L130 220 H150 L150 168 Z M164 160 L170 220 H150 L150 168 Z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${circ(150, 104, 50)}" fill="${SIL}" stroke="${SILL}" stroke-width="7"/>
  <path d="M94 76 Q150 58 206 76 L200 92 Q150 78 100 92 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/><path d="M110 78 Q112 36 150 34 Q188 36 190 78 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <g id="${p}-ar"><path d="M206 182 Q248 200 260 300 L270 384 Q248 400 224 388 L212 300 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/>
    ${o.finger ? `<path d="${rr(240, 392, 18, 52, 9)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>` : ""}<path d="${circ(248, 396, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/></g>`);

// ---------- the map with the villages around Autun (village icons, roads, a river); viewBox 840 x 600 ----------
const VILLS = [[130, 150], [300, 96], [600, 110], [740, 250], [700, 470], [560, 540], [170, 500], [110, 330]];
const VCEN = [420, 290];
const vill = (x, y, big) => { const s = big ? 1.5 : 1; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 V-22 L-18 -36 L-6 -22 V0 Z M2 0 V-28 L16 -44 L30 -28 V0 Z" fill="${WALLC}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-32 -20 L-18 -38 L-4 -20 M0 -26 L16 -46 L32 -26" fill="none" stroke="${ROOF}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${big ? `<path d="M-2 0 V-40 H8 V-60 L13 -76 L18 -60 V-40" fill="${STONE}" stroke="${K}" stroke-width="3"/>` : ""}</g>`; };
const MAPSV = () => { const R = mulberry32(4242); let edge = "M10 14"; for (let x = 60; x <= 830; x += 50) edge += ` L${x} ${f1(8 + R() * 12)}`; for (let y = 60; y <= 590; y += 50) edge += ` L${f1(826 + R() * 10)} ${y}`; for (let x = 790; x >= 10; x -= 50) edge += ` L${x} ${f1(584 + R() * 12)}`; for (let y = 550; y >= 14; y -= 50) edge += ` L${f1(6 + R() * 10)} ${y}`;
  return SV(840, 600, `<path d="${edge} Z" fill="${PARCH}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(200, 240, 150, 90)} ${ell(640, 380, 170, 100)} ${ell(560, 170, 110, 60)}" fill="${LEAF}" opacity=".18"/>
  ${outl("M14 400 Q180 352 300 420 Q470 520 620 440 Q740 384 828 420", "#7CC4E8", 16, 10)}
  ${VILLS.map(([x, y]) => `<path d="M${VCEN[0]} ${VCEN[1]} Q${f1((x + VCEN[0]) / 2 + (y - VCEN[1]) * 0.15)} ${f1((y + VCEN[1]) / 2 - (x - VCEN[0]) * 0.15)} ${x} ${y}" fill="none" stroke="${PATHD}" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round"/>`).join("")}
  ${VILLS.map(([x, y]) => vill(x, y + 18, false)).join("")}${vill(VCEN[0], VCEN[1] + 26, true)}
  <g transform="translate(770 70)"><path d="${starPath(0, 0, 34)}" fill="${GOLDB}" stroke="${K}" stroke-width="4"/></g>`); };

// ---------- the town crier: silhouette with a feathered hat; his raised left hand holds a bell (separate prop); viewBox 320 x 580 ----------
const CRIER = (p) => SV(320, 580, `<path d="${rr(112, 470, 40, 96, 14)} ${rr(170, 470, 40, 96, 14)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="${ell(128, 570, 30, 10)} ${ell(196, 570, 30, 10)}" fill="${SILD}" stroke="${SILL}" stroke-width="4"/>
  <path d="M160 170 Q98 180 88 260 L76 492 H244 L232 260 Q222 180 160 170 Z" fill="${SIL}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(82, 380, 156, 22, 8)}" fill="${SILD}" stroke="${SILL}" stroke-width="4"/><path d="M106 492 L118 410 M214 492 L202 410" stroke="${SILD}" stroke-width="6"/>
  <g id="${p}-al">${outl("M100 204 Q58 160 54 70", SIL, 34, 10)}<path d="${circ(54, 64, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/></g>
  ${outl("M222 206 Q262 250 248 318", SIL, 34, 10)}<path d="${circ(246, 324, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  <path d="${circ(160, 120, 48)}" fill="${SIL}" stroke="${SILL}" stroke-width="7"/>
  <path d="M206 58 Q262 6 300 24 Q262 42 214 72 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${ell(160, 80, 76, 18)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="M110 80 Q114 34 160 32 Q206 34 210 80 Z" fill="${SILD}" stroke="${SILL}" stroke-width="5" stroke-linejoin="round"/>`);
// a hand bell (handle at the top, the hand holds it at ~45 12); viewBox 90 x 120
const HBELL = () => SV(90, 120, `<path d="${rr(36, 0, 18, 40, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/><path d="M16 104 Q14 46 45 40 Q76 46 74 104 L84 112 H6 Z" fill="${GOLDB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 60 Q34 50 44 48" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="${circ(45, 114, 8)}" fill="${GOLDD}" stroke="${K}" stroke-width="4"/>`);
// a sound wave arc ")"; viewBox 80 x 200
const WAVE = () => SV(80, 200, outl("M14 14 Q74 100 14 186", "#fff", 12, 10));

// ---------- the path from the field to the court, and the close-up road with the warning sign ----------
const ROADD = "M200 700 C230 560 520 610 480 470 C440 350 700 420 700 290";
const bez = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;
const roadPt = (t) => t < 0.5 ? [bez(t * 2, 200, 230, 520, 480), bez(t * 2, 700, 560, 610, 470)] : [bez(t * 2 - 1, 480, 440, 700, 700), bez(t * 2 - 1, 470, 350, 420, 290)];
const PATHSV = () => SV(860, 700, `<path d="M0 520 Q150 476 330 530 L310 700 H0 Z" fill="${BARL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${10 + i * 6} ${560 + i * 36} Q160 ${540 + i * 36} ${316 - i * 4} ${574 + i * 36}" fill="none" stroke="${BARLD}" stroke-width="5" opacity=".7"/>`).join("")}
  ${[[40, 520], [110, 506], [190, 506], [260, 516]].map(([x, y]) => `<path d="M${x} ${y} L${x - 8} ${y - 46} M${x} ${y} L${x + 2} ${y - 52} M${x} ${y} L${x + 12} ${y - 44}" stroke="${BARLD}" stroke-width="5" stroke-linecap="round"/><path d="${ell(x - 8, y - 50, 7, 11)} ${ell(x + 2, y - 56, 7, 11)} ${ell(x + 12, y - 48, 7, 11)}" fill="${BARLL}" stroke="${K}" stroke-width="3"/>`).join("")}
  ${outl(ROADD, PATHC, 78, 14)}<path d="${ROADD}" fill="none" stroke="${PATHD}" stroke-width="6" stroke-dasharray="18 26" stroke-linecap="round" opacity=".7"/>
  ${[[380, 600], [620, 560], [560, 330], [380, 420], [800, 380]].map(([x, y], i) => `<path d="${circ(x, y, 30 + (i % 2) * 10)} ${circ(x + 34, y + 8, 24)}" fill="${GRASSD}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M598 150 H822 V300 H598 Z" fill="${STONEL}" stroke="${K}" stroke-width="7"/>
  <path d="M580 156 L710 60 L840 156 Z" fill="${SLATE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M620 172 V300 M800 172 V300" stroke="${STONED}" stroke-width="12"/>
  <path d="M682 300 V236 Q710 204 738 236 V300 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(632, 186, 34, 46, 6)} ${rr(754, 186, 34, 46, 6)}" fill="${WIN}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(710, 118, 20)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>`);
// close-up: the road runs into the distance between two grassy banks with bushes; viewBox 860 x 420
const ROAD2 = () => SV(860, 420, `<path d="M0 60 Q430 0 860 60 V420 H0 Z" fill="${GRASS}" stroke="${K}" stroke-width="7"/>
  <path d="M380 34 H480 L700 420 H160 Z" fill="${PATHC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M430 50 V110 M430 160 V240 M430 300 V400" stroke="${PATHD}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
  ${[[70, 120, 46], [150, 90, 34], [790, 120, 46], [710, 92, 34], [60, 300, 40], [800, 300, 40]].map(([x, y, r]) => `<path d="${circ(x, y, r)} ${circ(x + r * 0.8, y + 10, r * 0.75)} ${circ(x - r * 0.8, y + 12, r * 0.7)}" fill="${GRASSD}" stroke="${K}" stroke-width="5"/>`).join("")}`);
// the warning sign: a red triangle with a drawn "!" on a wooden post; viewBox 420 x 620
const WARN = () => SV(420, 620, `<path d="${rr(194, 320, 32, 300, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="M210 22 L398 352 H22 Z" fill="${RED}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="M210 96 L334 316 H86 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(196, 150, 28, 104, 14)}" fill="${K}"/><path d="${circ(210, 284, 17)}" fill="${K}"/>`);

// ---------- the punchline: grim cat silhouettes on stone walls (they only sit there), trembling rats ----------
// a sitting cat, facing us: dark silhouette with a light rim, grim brows, glowing slit eyes (<p>-pp pupils), a slow tail (<p>-tl); viewBox 200 x 260
const CATSV = (p) => SV(200, 260, `<g id="${p}-tl">${outl("M150 238 Q204 232 196 178 Q192 150 172 144", CAT, 16, 10)}</g>
  <path d="M100 110 Q40 120 36 200 Q34 250 60 256 H140 Q166 250 164 200 Q160 120 100 110 Z" fill="${CAT}" stroke="${CATL}" stroke-width="6"/>
  <path d="M54 76 L56 18 L94 50 Z M146 76 L144 18 L106 50 Z" fill="${CAT}" stroke="${CATL}" stroke-width="6" stroke-linejoin="round"/><path d="M62 60 L63 34 L80 50 Z M138 60 L137 34 L120 50 Z" fill="#5A3A5A"/>
  <path d="${ell(100, 92, 54, 46)}" fill="${CAT}" stroke="${CATL}" stroke-width="6"/>
  <path d="M60 90 Q78 76 94 92 Q78 100 60 90 Z M140 90 Q122 76 106 92 Q122 100 140 90 Z" fill="${CATEYE}" stroke="${K}" stroke-width="3"/>
  <g id="${p}-pp"><path d="${ell(79, 90, 3, 8)} ${ell(121, 90, 3, 8)}" fill="${K}"/></g>
  <path d="M56 76 L96 86 M144 76 L104 86" stroke="${CATL}" stroke-width="8" stroke-linecap="round"/>
  <path d="M94 104 H106 L100 111 Z" fill="#B0607A"/><path d="M90 120 Q100 112 110 120" fill="none" stroke="${CATL}" stroke-width="4" stroke-linecap="round"/>
  <path d="M86 112 L50 106 M86 116 L52 120 M114 112 L150 106 M114 116 L148 120" stroke="${CATL}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="${ell(78, 252, 17, 8)} ${ell(122, 252, 17, 8)}" fill="${CAT}" stroke="${CATL}" stroke-width="5"/>`);
// a stone wall: warm irregular stones in offset rows with dark mortar and a coping row on top; viewBox w x h
const WALLSV = (w, h, seed) => { const R = mulberry32(seed); let st = ""; const rows = Math.floor((h - 30) / 40);
  for (let r = 0; r < rows; r++) { let x = r % 2 ? -30 : 0; while (x < w) { const sw = 70 + Math.round(R() * 50), c = [STONE, STONEL, "#C8B48E", "#A8967A"][Math.floor(R() * 4)];
    st += `<path d="${rr(Math.max(4, x + 4), 34 + r * 40, Math.min(sw - 8, w - 4 - Math.max(4, x + 4)), 32, 8)}" fill="${c}"/>`; x += sw; } }
  return SV(w, h, `<path d="M0 26 H${w} V${h} H0 Z" fill="#5A4E3E" stroke="${K}" stroke-width="7"/>${st}<path d="${rr(-6, 0, w + 12, 32, 10)}" fill="${STONED}" stroke="${K}" stroke-width="7"/>`); };

// ---------- the file folder (case file): back cover, papers, a front cover (<p>-cv) hinged at the left edge; viewBox 420 x 320 ----------
// spine at x 420: back cover and papers on the right half, the front cover (<p>-cv) starts opened to the left (scaleX -1 about the spine) and
// flips over the papers; viewBox 840 x 320
const AKTE = (p) => SV(840, 320, `<path d="${rr(420, 16, 420, 300, 16)}" fill="#C8923E" stroke="${K}" stroke-width="7"/>
  <path d="${rr(446, 2, 372, 290, 8)}" fill="${PAPERD}" stroke="${K}" stroke-width="5" transform="rotate(2 630 150)"/><path d="${rr(440, 8, 372, 290, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M476 ${54 + i * 38} H${750 - (i % 3) * 40}" stroke="${PAPERD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  <g id="${p}-cv"><path d="${rr(420, 18, 420, 300, 16)}" fill="#F0B85A" stroke="${K}" stroke-width="7"/><path d="M442 40 H818" stroke="#FFE0A0" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <path d="M750 18 V318" stroke="${WAX}" stroke-width="14"/></g>`);
const SANDG = (col = "#E8D29A") => SV(30, 30, `<path d="${circ(15, 15, 10)}" fill="${col}" stroke="${K}" stroke-width="4"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the gavel over its block, the summons, three cute rats with "?" =================
const HRAT = [[164, 1246], [444, 1246], [690, 1246]];
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-pa`, cls, 150, 880, 270, 345, PARCHSV({ tilt: -6 }), "50% 50%")}
${box(`${p}-gb`, cls, 560, 1066, 300, 115, BLOCK(), "50% 50%")}
${box(`${p}-gh`, cls, 500, 900, 400, 178, GAVELH(), "92% 50%")}
${HRAT.map(([x, y], i) => box(`${p}-r${i}`, cls, x, y, 158, 158, RATSV(`${p}-r${i}`, { look: [i === 0 ? 4 : i === 2 ? -4 : 0, -4] }), "50% 100%")).join("\n")}
${HRAT.map(([x, y], i) => box(`${p}-q${i}`, cls, x + (i === 1 ? 128 : i === 0 ? -46 : 4), y - 84, 56, 78, QM(), "50% 100%")).join("\n")}
${SPARKS(p, [[110, 1170], [960, 880], [520, 1200]], 46).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set(["#${p}-pa", "#${p}-gb", "#${p}-gh", "#${p}-r0", "#${p}-r1", "#${p}-r2", "#${p}-q0", "#${p}-q1", "#${p}-q2"], { rotation: 0, y: 0, scale: 1 });
`;
// the gavel knocks twice per cycle, the rats hop one after another, the "?" wobble
const hookAnim = (p, d) => `${loopKF(`#${p}-gh`, "{ rotation: [0, 0, -12, 0, -12, 0, 0] }", 0, d, 1.3)}
${[0, 1, 2].map((i) => loopKF(`#${p}-r${i}`, `{ y: [0, ${i === 1 ? -16 : 0}, ${i === 0 ? -16 : 0}, ${i === 2 ? -16 : 0}, 0] }`, 0, d, 1.3)).join("\n")}
${loopKF(`#${p}-q0, #${p}-q1, #${p}-q2`, "{ rotation: [0, 8, 0, -8, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-pa`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Richterhammer, Pergament mit Siegel, drei niedliche Ratten mit Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= AUTUN: the half-timbered little town with the church tower, a town sign "Autun" (c02) =================
{
  const p = "autun";
  const [s, d] = S(p);
  const hs = [[120, 1020, 190, 380, { door: true }], [292, 950, 180, 450, { roof: "#B84A3A", chim: true }], [612, 962, 190, 430, { door: true, roof: "#D2683E" }], [786, 1050, 184, 340, { chim: true }]];
  scenes.push(scene(p, "Fachwerkstaedtchen mit Kirchturm, Ortsschild Autun", s, d, "",
    `${box("autun-ch", "autun-stk", 452, 772, 180, 630, CHURCH("autun-ch"), "50% 100%")}
${hs.map(([l, t, w, h, o], i) => box(`autun-h${i}`, "autun-stk", l, t, w, h, HOUSE(w, h, o), "50% 100%")).join("\n")}
${box("autun-po", "autun-stk", 280, 1330, 40, 72, POST(), "50% 0%")}
${plate("autun-pl", 140, 1218, 340, 118, "Autun", 84, `background:${YEL};`)}
${SPARKS(p, [[200, 900], [880, 930]], 46)}`,
    `      gsap.set("#autun-ch-bell", { svgOrigin: "100 256" });
${pop("#autun-ch", 0, 0.85, 0.26, 0, 30)}
${hs.map((_, i) => pop(`#autun-h${i}`, f2(0.04 + i * 0.06), 0.7, 0.24, 0, 26)).join("\n")}
${loopKF("#autun-ch-bell", "{ rotation: [0, 16, 0, -16, 0] }", 0.3, f2(d - 0.4), 0.8)}
${hs.map((_, i) => loopKF(`#autun-h${i}`, `{ scaleY: [1, ${i % 2 ? 1.025 : 0.975}, 1] }`, f2(0.35 + i * 0.05), f2(d - 0.5 - i * 0.05), 0.7)).join("\n")}
${popWhole("#autun-pl, #autun-po", 0.35, -6, -2)}
${loopKF("#autun-pl", "{ rotation: [-2, 2, -2] }", 0.6, f2(d - 1.1), 0.7)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
${plateOut("#autun-pl, #autun-po", d)}`));
}

// ================= GERSTE: a barley field, the ears vanish one by one, three rats with full cheeks (c03) =================
{
  const p = "gerste";
  const [s, d] = S(p);
  const N = 9, EAT = [1, 4, 7, 2, 6, 0, 5];
  const rats = [[190, 1196], [450, 1206], [706, 1196]];
  scenes.push(scene(p, "Gerstenfeld, Aehren verschwinden, Ratten mit vollen Backen", s, d, "",
    `${Array.from({ length: N }, (_, i) => box(`gerste-b${i}`, "gerste-stk", 124 + i * 92, 980 + (i % 3) * 16, 80, 400, BARLEY(`gerste-b${i}`, i), "50% 100%")).join("\n")}
${rats.map(([x, y], i) => box(`gerste-r${i}`, "gerste-stk", x, y, 186, 186, RATSV(`gerste-r${i}`, { full: true, look: [0, -2] }), "50% 100%")).join("\n")}
${SPARKS(p, [[140, 900], [930, 940]], 46)}`,
    `${Array.from({ length: N }, (_, i) => `      gsap.set("#gerste-b${i}-e", { svgOrigin: "44 150" });`).join("\n")}
${Array.from({ length: N }, (_, i) => pop(`#gerste-b${i}`, f2(0.02 * i), 0.8, 0.22, 0, 20)).join("\n")}
${Array.from({ length: N }, (_, i) => loopKF(`#gerste-b${i}`, `{ rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, 0.25, f2(d - 0.35), 0.9)).join("\n")}
${rats.map((_, i) => `${pop(`#gerste-r${i}`, f2(0.05 + i * 0.06), 0.7, 0.24, 0, 24)}
      gsap.set("#gerste-r${i}-ch", { svgOrigin: "100 118" });
${loopKF(`#gerste-r${i}-ch`, "{ scale: [1, 1.12, 1] }", f2(0.3 + i * 0.07), f2(d - 0.45 - i * 0.07), 0.32)}
${loopKF(`#gerste-r${i}`, "{ y: [0, -8, 0] }", f2(0.3 + i * 0.07), f2(d - 0.45 - i * 0.07), 0.32)}`).join("\n")}
      // the ears vanish one after another (eaten), only scale and opacity
${EAT.map((k, j) => `      tl.to("#gerste-b${k}-e", { scale: 0, opacity: 0, duration: 0.14, ease: "power2.in" }, ${f2(0.35 + j * 0.2)});`).join("\n")}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ANKLAGE: the parchment unrolls, label "Anklage", the wax seal is pressed on (c04) =================
{
  const p = "ankl";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pergament mit Siegel, Beschriftung Anklage", s, d, "",
    `${box("ankl-pa", "ankl-stk", 320, 640, 440, 562, PARCHSV({ seal: false, y0: 210, n: 5 }), "50% 0%")}
${box("ankl-se", "ankl-stk", 474, 980, 132, 165, SEALSV(), "50% 40%")}
${plate("ankl-pl", 350, 718, 380, 138, "Anklage", 84)}
${box("ankl-ex", "ankl-stk", 820, 700, 60, 140, EXM(RED), "50% 100%")}
${box("ankl-r0", "ankl-stk", 132, 1232, 150, 150, RATSV("ankl-r0", { scared: true, look: [4, -4] }), "50% 100%")}
${box("ankl-r1", "ankl-stk", 800, 1150, 140, 140, RATSV("ankl-r1", { scared: true, look: [-4, -4] }), "50% 100%")}
${SPARKS(p, [[200, 760], [900, 1000]], 46)}`,
    `      tl.fromTo("#ankl-pa", { scaleY: 0.55 }, { scaleY: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
${popWhole("#ankl-pl", 0.25, -4, -1)}
${loopKF("#ankl-pl", "{ rotation: [-1, 2, -1] }", 0.5, f2(d - 1.0), 0.6)}
      // the seal is pressed on: big and transparent -> lands with a squash
      tl.fromTo("#ankl-se", { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.45);
      tl.to("#ankl-se", { keyframes: { scaleX: [1, 1.12, 1], scaleY: [1, 0.88, 1] }, duration: 0.2, ease: "none" }, 0.65);
${pop("#ankl-ex", 0.5, 0.4, 0.22, 10, 0)}
${loopKF("#ankl-ex", "{ rotation: [0, 8, 0, -8, 0] }", 0.75, f2(d - 0.85), 0.55)}
${pop("#ankl-r0", 0.1, 0.7, 0.22, 0, 20)}${pop("#ankl-r1", 0.16, 0.7, 0.22, 0, 20)}
${loopKF("#ankl-r0, #ankl-r1", "{ x: [0, -3, 3, -3, 0] }", 0.4, f2(d - 0.5), 0.25)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
${plateOut("#ankl-pl", d)}`));
}

// ---------- courtroom pieces used by GERICHT, NICHT and WIEDER ----------
const courtBody = (p, o) => `${box(`${p}-ju`, `${p}-stk`, o.jx, o.jy, 220, 220, JUDGE(), "50% 100%")}
${box(`${p}-jb`, `${p}-stk`, o.bx, o.by, 340, 391, JBENCH(), "50% 100%")}
${box(`${p}-gh`, `${p}-stk`, o.bx + 20, o.by - 60, 140, 62, GAVELH(), "92% 50%")}
${box(`${p}-dk`, `${p}-stk`, o.dx, o.dy, o.dw, Math.round(o.dw * 0.825), DOCK(), "50% 100%")}
${o.cl ? box(`${p}-cl`, `${p}-stk`, o.cl[0], o.cl[1], o.cl[2], o.cl[2], CLOCK(`${p}-cl`)) : ""}`;
const courtAnim = (p, d, o) => `${pop(`#${p}-jb`, 0, 0.85, 0.24, 0, 20)}${pop(`#${p}-dk`, 0.04, 0.85, 0.24, 0, 20)}
${pop(`#${p}-ju`, 0.08, 0.8, 0.24, 0, 30)}${pop(`#${p}-gh`, 0.12, 0.6, 0.22, -10, 0)}
${o.cl ? `      gsap.set("#${p}-cl-m", { svgOrigin: "100 100" }); gsap.set("#${p}-cl-h", { svgOrigin: "100 100" });
${pop(`#${p}-cl`, 0.06, 0.7, 0.22, 0, 0)}
      // the clock ticks: the minute hand jumps every 0.25 s (${o.fast ? "fast, time passes" : "steady"})
${Array.from({ length: Math.floor((d - 0.3) / 0.25) }, (_, i) => `      tl.to("#${p}-cl-m", { rotation: ${(i + 1) * (o.fast ? 30 : 6)}, duration: 0.08, ease: "back.out(3)" }, ${f2(0.2 + i * 0.25)});`).join("\n")}
      tl.to("#${p}-cl-h", { rotation: ${o.fast ? 60 : 10}, duration: ${f2(d - 0.3)}, ease: "none" }, 0.2);` : ""}
${loopKF(`#${p}-ju`, `{ rotation: [0, ${o.tilt || 4}, 0, ${-(o.tilt || 4)}, 0], y: [0, -6, 0, -6, 0] }`, 0.35, f2(d - 0.45), 1.2)}
${loopKF(`#${p}-gh`, "{ rotation: [0, 0, -14, 0, 0] }", 0.4, f2(d - 0.5), 0.9)}`;

// ================= GERICHT: the courtroom with the empty dock, the judge's bench, the judge (silhouette), a wall clock (c05) =================
{
  const p = "ger";
  const [s, d] = S(p);
  const o = { jx: 650, jy: 812, bx: 590, by: 1000, dx: 124, dy: 1068, dw: 390, cl: [170, 812, 170] };
  scenes.push(scene(p, "Gerichtssaal: leere Anklagebank, Richterpult mit Richter-Silhouette, Wanduhr", s, d, "", `${courtBody(p, o)}
${SPARKS(p, [[420, 990], [960, 870]], 44)}`, `${courtAnim(p, d, o)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= ANWALT: the lawyer (silhouette in a robe) steps in beside the empty dock (c06) =================
{
  const p = "anw";
  const [s, d] = S(p);
  scenes.push(scene(p, "Anwalts-Silhouette mit Robe tritt ein, daneben die leere Anklagebank", s, d, "",
    `${box("anw-gl", "", 120, 760, 460, 460, HALO(230, "#BFD4FF"))}
${box("anw-dk", "anw-stk", 560, 970, 350, 289, DOCK(), "50% 100%")}
${box("anw-la", "anw-stk", 196, 800, 300, 600, LAWYER("anw-la", { book: true }), "50% 100%")}
${SPARKS(p, [[150, 860], [560, 880], [930, 900]], 46)}`,
    `${pop("#anw-dk", 0, 0.85, 0.24, 0, 20)}
      // he steps in from the left (slides 90 px, small steps), visible from the cut frame
      tl.fromTo("#anw-la", { x: -90, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: true }, 0);
      tl.to("#anw-la", { keyframes: { y: [0, -12, 0, -12, 0], rotation: [0, 2, 0, 2, 0] }, duration: 0.45, ease: "none" }, 0);
      tl.fromTo("#anw-gl", { opacity: 0, scale: 0.6 }, { opacity: 0.8, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.3);
${loopKF("#anw-gl", "{ scale: [1, 1.06, 1] }", 0.65, f2(d - 0.75), 0.7)}
${loopKF("#anw-la", "{ rotation: [0, -2, 0, 2, 0] }", 0.5, f2(d - 0.6), 1.2)}
      gsap.set("#anw-la-ar", { svgOrigin: "212 186" });
${loopKF("#anw-la-ar", "{ rotation: [0, -10, 0] }", 0.6, f2(d - 0.7), 0.8)}
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= NICHT: the empty dock, a big clock ticks, "?" over the dock (c07) =================
{
  const p = "nic";
  const [s, d] = S(p);
  scenes.push(scene(p, "Leere Anklagebank, grosse Uhr tickt", s, d, "",
    `${box("nic-cl", "nic-stk", 400, 650, 280, 280, CLOCK("nic-cl"))}
${box("nic-dk", "nic-stk", 236, 1002, 470, 388, DOCK(), "50% 100%")}
${box("nic-q0", "nic-stk", 330, 900, 64, 90, QM(), "50% 100%")}
${box("nic-q1", "nic-stk", 560, 890, 64, 90, QM(), "50% 100%")}
${box("nic-pf", "", 760, 1250, 160, 100, PUFF(160, 100, 7, "#E8DCC0", "#B8A888"))}
${SPARKS(p, [[200, 760], [880, 760]], 44)}`,
    `      gsap.set("#nic-cl-m", { svgOrigin: "100 100" }); gsap.set("#nic-cl-h", { svgOrigin: "100 100" });
${pop("#nic-cl", 0, 0.8, 0.24, 0, 0)}${pop("#nic-dk", 0.04, 0.85, 0.24, 0, 20)}
${Array.from({ length: Math.floor((d - 0.3) / 0.25) }, (_, i) => `      tl.to("#nic-cl-m", { rotation: ${(i + 1) * 30}, duration: 0.08, ease: "back.out(3)" }, ${f2(0.2 + i * 0.25)});`).join("\n")}
      tl.to("#nic-cl-h", { rotation: 60, duration: ${f2(d - 0.3)}, ease: "none" }, 0.2);
${loopKF("#nic-cl", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 0.5)}
      tl.fromTo(["#nic-q0", "#nic-q1"], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.5);
${loopKF("#nic-q0, #nic-q1", "{ rotation: [0, 8, 0, -8, 0] }", 0.75, f2(d - 0.85), 0.8)}
      // a little dust drifts across the empty floor
      tl.fromTo("#nic-pf", { x: 0, opacity: 0.9, scale: 0.8 }, { x: -520, opacity: 0.9, scale: 1.1, duration: ${f2(d - 0.15)}, ease: "none", immediateRender: true }, 0);
${loopKF("#nic-dk", "{ scaleY: [1, 1.01, 1] }", 0.3, f2(d - 0.4), 0.5)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= VORL: the lawyer raises his finger, beside him the summons with its seal (c08) =================
{
  const p = "vor";
  const [s, d] = S(p);
  scenes.push(scene(p, "Anwalt hebt den Zeigefinger, daneben die Vorladung (Pergament mit Siegel)", s, d, "",
    `${box("vor-gl", "", 540, 790, 380, 380, GLOWR(190, YEL, "vor-gl-g"))}
${box("vor-pa", "vor-stk", 566, 800, 330, 422, PARCHSV({ tilt: 5 }), "50% 50%")}
${box("vor-la", "vor-stk", 170, 800, 300, 600, LAWYER("vor-la", { finger: true }), "50% 100%")}
${SPARKS(p, [[150, 860], [940, 1240]], 46)}`,
    `      gsap.set("#vor-la-ar", { svgOrigin: "212 186" }); gsap.set("#vor-gl-g", { svgOrigin: "190 190" });
${pop("#vor-la", 0, 0.85, 0.24, 0, 20)}${pop("#vor-pa", 0.06, 0.7, 0.26, 8, 0)}
      // the finger goes up (arm up to the right) and wags
      tl.fromTo("#vor-la-ar", { rotation: -40 }, { rotation: -150, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.15);
      tl.to("#vor-la-ar", { keyframes: { rotation: [-150, -140, -150, -140, -150] }, duration: 0.6, ease: "none" }, 0.5);
${loopKF("#vor-la-ar", "{ rotation: [-150, -144, -150] }", 1.1, f2(d - 1.2), 0.5)}
      tl.fromTo("#vor-gl", { opacity: 0, scale: 0.5 }, { opacity: 0.8, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.1);
      tl.fromTo("#vor-gl-g", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0.1);
${loopKF("#vor-pa", "{ y: [0, -12, 0], rotation: [0, 2, 0] }", 0.35, f2(d - 0.45), 0.9)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= ALLE: the map with many villages; only some got the summons (small scrolls), the other rats have "?" (c09) =================
{
  const p = "alle";
  const [s, d] = S(p);
  const ML = 120, MT = 690, GOT = [1, 4, 7];
  scenes.push(scene(p, "Karte mit vielen Doerfern, Ratten verstreut, nur wenige haben die Vorladung", s, d, "",
    `${box("alle-mp", "alle-stk", ML, MT, 840, 600, MAPSV(), "50% 50%")}
${VILLS.map(([x, y], i) => box(`alle-r${i}`, "alle-stk", ML + x + 22, MT + y - 64, 84, 84, RATSV(`alle-r${i}`, { look: [0, -3] }), "50% 100%")).join("\n")}
${VILLS.map(([x, y], i) => GOT.includes(i) ? box(`alle-m${i}`, "alle-stk", ML + x + 80, MT + y - 98, 62, 47, MSCROLL()) : box(`alle-q${i}`, "alle-stk", ML + x + 82, MT + y - 112, 36, 50, QM(), "50% 100%")).join("\n")}
${plate("alle-pl", 410, 1022, 260, 102, "Autun", 76)}`,
    `${pop("#alle-mp", 0, 0.9, 0.24, 0, 0)}
${popWhole("#alle-pl", 0.15, -4, -1)}
${loopKF("#alle-pl", "{ rotation: [-1, 2, -1] }", 0.4, f2(d - 0.9), 0.6)}
${VILLS.map((_, i) => pop(`#alle-r${i}`, f2(0.1 + i * 0.07), 0.3, 0.2, 0, 16)).join("\n")}
${VILLS.map((_, i) => GOT.includes(i) ? `      tl.fromTo("#alle-m${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.7 + GOT.indexOf(i) * 0.1)});`
    : `      tl.fromTo("#alle-q${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.95 + (i % 4) * 0.06)});`).join("\n")}
${loopKF(VILLS.map((_, i) => GOT.includes(i) ? "" : `#alle-q${i}`).filter(Boolean).join(", "), "{ rotation: [0, 10, 0, -10, 0] }", 1.25, f2(d - 1.35), 0.6)}
${loopKF(VILLS.map((_, i) => `#alle-r${i}`).join(", "), "{ y: [0, -6, 0] }", 0.7, f2(d - 0.8), 0.5)}
${plateOut("#alle-pl", d)}`));
}

// ================= UEBER: the town crier (silhouette) in front of the church tower reads out the summons, rings a bell, sound waves (c10) =================
{
  const p = "ueb";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ausrufer-Silhouette vor dem Kirchturm liest die Vorladung vor, Glocke, Schallwellen", s, d, "",
    `${box("ueb-ch", "ueb-stk", 690, 760, 180, 630, CHURCH("ueb-ch"), "50% 100%")}
${box("ueb-cr", "ueb-stk", 170, 820, 320, 580, CRIER("ueb-cr"), "50% 100%")}
${box("ueb-bl", "ueb-stk", 178, 868, 90, 120, HBELL(), "50% 8%")}
${box("ueb-pa", "ueb-stk", 380, 1010, 220, 281, PARCHSV({ tilt: -4 }), "30% 90%")}
${[0, 1, 2].map((i) => box(`ueb-w${i}`, "", 500 + i * 46, 880 - i * 20, 50 + i * 8, 130 + i * 40, WAVE(), "0% 50%")).join("\n")}
${SPARKS(p, [[620, 1300], [950, 720]], 44)}`,
    `      gsap.set("#ueb-ch-bell", { svgOrigin: "100 256" });
${pop("#ueb-ch", 0, 0.85, 0.24, 0, 24)}${pop("#ueb-cr", 0.03, 0.85, 0.24, 0, 20)}${pop("#ueb-bl", 0.06, 0.7, 0.2, 0, 0)}${pop("#ueb-pa", 0.08, 0.6, 0.26, -10, 0)}
${loopKF("#ueb-bl", "{ rotation: [0, 26, 0, -26, 0] }", 0.25, f2(d - 0.35), 0.5)}
${loopKF("#ueb-ch-bell", "{ rotation: [0, -18, 0, 18, 0] }", 0.25, f2(d - 0.35), 0.8)}
${loopKF("#ueb-pa", "{ rotation: [0, 2, 0, -2, 0], y: [0, -6, 0, -6, 0] }", 0.35, f2(d - 0.45), 0.8)}
${loopKF("#ueb-cr", "{ y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.5)}
${[0, 1, 2].map((i) => `      tl.fromTo("#ueb-w${i}", { opacity: 0, scale: 0.5 }, { opacity: 0.9, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, ${f2(0.2 + i * 0.08)});
${loopKF(`#ueb-w${i}`, "{ scale: [1, 1.15, 1], opacity: [0.9, 0.5, 0.9] }", f2(0.45 + i * 0.08), f2(d - 0.55 - i * 0.08), 0.45)}`).join("\n")}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= WIEDER: the empty dock again, the judge (silhouette) leans forward, puzzled "?!" (c11) =================
{
  const p = "wie";
  const [s, d] = S(p);
  const o = { jx: 650, jy: 762, bx: 590, by: 950, dx: 130, dy: 1056, dw: 380, tilt: 9 };
  scenes.push(scene(p, "Leere Anklagebank, Richter verdutzt", s, d, "", `${courtBody(p, o)}
${box("wie-q", "wie-stk", 860, 690, 70, 98, QM(), "50% 100%")}
${box("wie-x", "wie-stk", 590, 690, 40, 94, EXM(), "50% 100%")}
${box("wie-pf", "", 150, 1268, 150, 94, PUFF(150, 94, 11, "#E8DCC0", "#B8A888"))}`,
    `${courtAnim(p, d, o)}
      tl.fromTo(["#wie-q", "#wie-x"], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.45);
${loopKF("#wie-q, #wie-x", "{ rotation: [0, 10, 0, -10, 0], y: [0, -8, 0, -8, 0] }", 0.7, f2(d - 0.8), 0.7)}
      // the judge leans forward to look at the empty dock
      tl.to("#wie-jb", { keyframes: { scaleY: [1, 0.97, 1] }, duration: 0.3, ease: "none" }, 0.3);
      tl.fromTo("#wie-pf", { x: 0, opacity: 0.9 }, { x: 260, opacity: 0.9, duration: ${f2(d - 0.15)}, ease: "none", immediateRender: true }, 0);`));
}

// ================= WEG: the long path from the field to the court building, two rats at the field, paw prints along the path (c12) =================
{
  const p = "weg";
  const [s, d] = S(p);
  const PL = 110, PT = 700, NP = 9;
  const pts = Array.from({ length: NP }, (_, i) => roadPt(0.12 + (i / (NP - 1)) * 0.8));
  scenes.push(scene(p, "Weg vom Feld zum Gericht, Ratten am Feld, Pfotenspuren", s, d, "",
    `${box("weg-pt", "weg-stk", PL, PT, 860, 700, PATHSV(), "50% 50%")}
${pts.map(([x, y], i) => box(`weg-f${i}`, "", PL + x - 14, PT + y - 14, 28, 28, SV(28, 28, `<path d="${ell(14, 16, 8, 9)}" fill="${PATHD}"/><path d="${circ(6, 6, 3.5)} ${circ(14, 3, 3.5)} ${circ(22, 6, 3.5)}" fill="${PATHD}"/>`))).join("\n")}
${box("weg-r0", "weg-stk", 136, 1218, 130, 130, RATSV("weg-r0", { look: [5, -6] }), "50% 100%")}
${box("weg-r1", "weg-stk", 262, 1240, 118, 118, RATSV("weg-r1", { look: [5, -6] }), "50% 100%")}
${SPARKS(p, [[860, 720], [150, 760]], 44)}`,
    `${pop("#weg-pt", 0, 0.92, 0.24, 0, 0)}${pop("#weg-r0", 0.08, 0.6, 0.22, 0, 20)}${pop("#weg-r1", 0.14, 0.6, 0.22, 0, 20)}
${pts.map((_, i) => `      tl.fromTo("#weg-f${i}", { opacity: 0, scale: 0.3 }, { opacity: 0.9, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.16)});`).join("\n")}
${loopKF("#weg-r0, #weg-r1", "{ y: [0, -10, 0], rotation: [0, 4, 0] }", 0.4, f2(d - 0.5), 0.6)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= GEFAHR: the road close up, a red warning sign pops up beside it (held until the cut) (c13) =================
{
  const p = "gef";
  const [s, d] = S(p);
  scenes.push(scene(p, "Weg mit Warnschild", s, d, "",
    `${box("gef-rd", "gef-stk", 110, 980, 860, 420, ROAD2(), "50% 100%")}
${box("gef-sg", "gef-stk", 330, 620, 420, 620, WARN(), "50% 100%")}
${SPARKS(p, [[200, 760], [900, 800]], 48)}`,
    `${pop("#gef-rd", 0, 0.92, 0.22, 0, 0)}
      tl.fromTo("#gef-sg", { scale: 0.6, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.24, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#gef-sg", { keyframes: { rotation: [0, 6, -5, 3, 0] }, duration: 0.5, ease: "none" }, 0.24);
${loopKF("#gef-sg", "{ rotation: [0, 2, 0, -2, 0], scale: [1, 1.03, 1, 1.03, 1] }", 0.74, f2(d - 0.84), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= KATZEN: grim cat silhouettes sit on the walls (they only sit), the rats tremble (c14, punchline) =================
{
  const p = "kat";
  const [s, d] = S(p);
  const cats = [[150, 800, 200], [700, 742, 200], [446, 912, 180]];
  scenes.push(scene(p, "Grimmige Katzen-Silhouetten sitzen auf Mauern, Ratten zittern", s, d, "",
    `${box("kat-w0", "kat-stk", 112, 1040, 330, 170, WALLSV(330, 170, 11), "50% 100%")}
${box("kat-w1", "kat-stk", 640, 982, 330, 170, WALLSV(330, 170, 12), "50% 100%")}
${box("kat-w2", "kat-stk", 400, 1134, 280, 140, WALLSV(280, 140, 13), "50% 100%")}
${cats.map(([x, y, w], i) => box(`kat-c${i}`, "kat-stk", x, y, w, Math.round(w * 1.3), CATSV(`kat-c${i}`), "50% 100%")).join("\n")}
${[[214, 1250], [400, 1262], [586, 1250]].map(([x, y], i) => box(`kat-r${i}`, "kat-stk", x, y, 130, 130, RATSV(`kat-r${i}`, { scared: true, look: [0, -5] }), "50% 100%")).join("\n")}`,
    `${[0, 1, 2].map((i) => pop(`#kat-w${i}`, f2(i * 0.03), 0.9, 0.2, 0, 0)).join("\n")}
${cats.map((_, i) => `${pop(`#kat-c${i}`, f2(0.04 + i * 0.05), 0.7, 0.24, 0, 20)}
      gsap.set("#kat-c${i}-tl", { svgOrigin: "150 238" });
${loopKF(`#kat-c${i}-tl`, `{ rotation: [0, ${i % 2 ? 10 : -10}, 0] }`, 0.3, f2(d - 0.4), 1.1)}
${loopKF(`#kat-c${i}-pp`, `{ x: [0, ${i === 0 ? 5 : -5}, 0] }`, f2(0.35 + i * 0.1), f2(d - 0.45 - i * 0.1), 1.0)}`).join("\n")}
${[0, 1, 2].map((i) => `${pop(`#kat-r${i}`, f2(0.06 + i * 0.04), 0.7, 0.2, 0, 16)}
${loopKF(`#kat-r${i}`, "{ x: [0, -4, 4, -4, 0], rotation: [0, -2, 2, -2, 0] }", 0.3, f2(d - 0.4), 0.2)}`).join("\n")}`));
}

// ================= SANDE: the case file closes (cover flips over), dust puffs, a few sand grains; the gavel rests beside it (c15) =================
{
  const p = "san";
  const [s, d] = S(p);
  const puffs = [[470, 1150, 180, 110], [740, 1170, 190, 116], [600, 820, 200, 120], [810, 880, 140, 90]];
  scenes.push(scene(p, "Akte wird zugeklappt, Staubwoelkchen", s, d, "",
    `${box("san-gb", "san-stk", 130, 1290, 220, 85, BLOCK())}
${box("san-gh", "san-stk", 150, 1258, 230, 102, GAVELH(), "92% 50%")}
${box("san-fo", "san-stk", 110, 900, 860, 328, AKTE("san-fo"), "75% 50%")}
${puffs.map(([x, y, w, h], i) => box(`san-p${i}`, "", x, y, w, h, PUFF(w, h, 20 + i, "#EADBB6", "#BCA982"))).join("\n")}
${[0, 1, 2, 3, 4].map((i) => box(`san-g${i}`, "", 560 + i * 80, 1232, 24, 24, SANDG())).join("\n")}`,
    `      gsap.set("#san-fo-cv", { svgOrigin: "420 160", scaleX: -1 });
${pop("#san-fo", 0, 0.9, 0.22, 0, 0)}${pop("#san-gh", 0.05, 0.8, 0.22, 0, 0)}${pop("#san-gb", 0.05, 0.8, 0.22, 0, 0)}
      // the cover flips over the papers: closed at 0.75 s
      tl.to("#san-fo-cv", { scaleX: 1, duration: 0.4, ease: "power2.in" }, 0.35);
      tl.to("#san-fo", { keyframes: { scaleY: [1, 0.94, 1.02, 1] }, duration: 0.25, ease: "none" }, 0.75);
      tl.to("#san-gh", { keyframes: { rotation: [0, -16, 0] }, duration: 0.25, ease: "none" }, 0.8);
${puffs.map((_, i) => `      tl.fromTo("#san-p${i}", { opacity: 0, scale: 0.3 }, { opacity: 0.95, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, ${f2(0.76 + i * 0.05)});
${loopKF(`#san-p${i}`, `{ y: [0, -14, 0], x: [0, ${i % 2 ? 10 : -10}, 0] }`, f2(1.06 + i * 0.05), f2(d - 1.16 - i * 0.05), 0.8)}`).join("\n")}
${[0, 1, 2, 3, 4].map((i) => `      tl.fromTo("#san-g${i}", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.in", immediateRender: true }, ${f2(0.85 + i * 0.08)});
${loopKF(`#san-g${i}`, "{ y: [0, -6, 0] }", f2(1.15 + i * 0.08), f2(d - 1.25 - i * 0.08), 0.5)}`).join("\n")}
${loopKF("#san-fo", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 1.0, f2(d - 1.1), 0.9)}`));
}

// ================= FRAGE: the gavel with a big "?", a hopeful rat, a comment bubble; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-pa`, `#${hp}-gb`, `#${hp}-gh`, `#${hp}-r0`, `#${hp}-r1`, `#${hp}-r2`, `#${hp}-q0`, `#${hp}-q1`, `#${hp}-q2`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-bb", "#frage-q", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Richterhammer mit Fragezeichen, hoffnungsvolle Ratte, Kommentar-Blase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-gb", "frage-stk", 300, 1120, 320, 123, BLOCK())}
${box("frage-gh", "frage-stk", 250, 900, 440, 196, GAVELH(), "92% 50%")}
${box("frage-q", "frage-stk", 760, 740, 120, 168, QM(), "50% 100%")}
${box("frage-r", "frage-stk", 130, 1210, 170, 170, RATSV("frage-r", { look: [6, -6] }), "50% 100%")}
${box("frage-bb", "frage-stk", 690, 960, 260, 208, BUBBLE(), "20% 100%")}
${SPARKS(p, [[660, 1300], [200, 860]], 46)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-gb", 0, 0.8, 0.22, 0, 0)}${pop("#frage-gh", 0, 0.7, 0.25, -10, 0)}${pop("#frage-r", 0.08, 0.6, 0.24, 0, 24)}
      tl.fromTo("#frage-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.25);
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.65, f2(LOOP - 0.85), 1.0)}
${loopKF("#frage-q", "{ rotation: [0, 8, 0, -8, 0] }", 0.5, f2(LOOP - 0.6), 0.9)}
${loopKF("#frage-gh", "{ rotation: [0, 0, -12, 0, 0] }", 0.35, f2(LOOP - 0.45), 1.0)}
${loopKF("#frage-r", "{ y: [0, -12, 0] }", 0.35, f2(LOOP - 0.45), 0.55)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the bubble, the "?" and the sparkles fade with the text in the last 3 frames; gavel, block and rat stay full, the hook picture replaces them in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set(["#frage-gb", "#frage-gh", "#frage-r"], { opacity: 0 }, ${LOOP});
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
const HOOKW = ["#1500er", "/", "*RATTEN", "/", "werden", "vor", "/", "Gericht", "geladen?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Frankreich,", "/", "die", "Stadt", "*{130}AUTUN."] },
  { id: "c03", words: ["Ratten", "fressen", "/", "die", "*GERSTE", "weg."] },
  { id: "c04", words: ["Also:", "*ANKLAGE!"] },
  { id: "c05", words: ["Ratten", "sollen", "/", "vor", "*GERICHT", "/", "selbst", "erscheinen."] },
  { id: "c06", words: ["Sie", "bekommen", "/", "sogar", "einen", "/", "*ANWALT."] },
  { id: "c07", words: ["Aber", "die", "Ratten", "/", "kommen", "*NICHT."] },
  { id: "c08", words: ["Der", "Anwalt", "/", "sagt:", "Die", "/", "*{132}VORLADUNG\u00A0…"] },
  { id: "c09", words: ["…\u00A0hat", "nicht", "*ALLE", "/", "Ratten", "erreicht!"] },
  { id: "c10", words: ["Also", "wird", "/", "die", "Vorladung", "/", "*{110}ÜBERALL", "verlesen."] },
  { id: "c11", words: ["Die", "Ratten?", "/", "Wieder", "*{128}NICHT", "da!"] },
  { id: "c12", words: ["Der", "Anwalt:", "/", "Der", "Weg", "ist", "zu\u00A0…"] },
  { id: "c13", words: ["*{150}GEFÄHRLICH!"], shake: "y" },
  { id: "c14", words: ["Draußen", "lauern", "/", "!KATZEN!"], shake: "y" },
  { id: "c15", words: ["Der", "Fall", "verläuft", "/", "im", "*SANDE."] },
  { id: "c16", words: ["Würdest", "*DU", "die", "/", "Ratten", "verteidigen?"], fadeEnd: true },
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
// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// H deep blue with soft rays and stars at the very top (hook, frage, loop); T evening town (stars at the very top, dark hills and cobbles low);
// F barley field (sun in the top corner, hills, golden ground low); A desk (wine-red wall, wooden table planks low); C courtroom (high arched
// windows at the very top, wood wainscot low, plank floor); M map desk (dark teal wall, planks); P country path (sun, hills); D danger (amber,
// dark hills); N night (moon in the top corner, stars, dark ground). Floors are wooden planks or cobbles, never a checkerboard. =================
{
  const R = mulberry32(4242);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  const hills = (y, c1, c2) => `<path d="M0 ${y + 40} Q180 ${y - 60} 380 ${y + 20} Q560 ${y - 80} 760 ${y + 10} Q920 ${y - 50} 1080 ${y + 20} V1920 H0 Z" fill="${c1}"/><path d="M0 ${y + 140} Q270 ${y + 60} 540 ${y + 130} Q810 ${y + 70} 1080 ${y + 130} V1920 H0 Z" fill="${c2}"/>`;
  // wooden planks: horizontal boards with staggered joints (one warm wood tone, darker seams)
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h, off = (r % 3) * 170;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/>` + [0, 1, 2].map((k) => `<path d="M${(off + k * 400) % 1080 + 60} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/>`).join(""); }).join("");
  const cobbles = (y0, base, stone) => { const RR = mulberry32(77); let s = `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>`;
    for (let r = 0; r < 9; r++) for (let x = (r % 2) * 50 - 20; x < 1100; x += 100 + Math.round(RR() * 20)) s += `<path d="${ell(x, y0 + 30 + r * 58, 40 + RR() * 8, 22)}" fill="${stone}" opacity="${(0.7 + RR() * 0.3).toFixed(2)}"/>`; return s; };
  const arches = [190, 540, 890].map((x) => `<path d="M${x - 80} 200 V90 Q${x - 80} 20 ${x} 20 Q${x + 80} 20 ${x + 80} 90 V200 Z" fill="#8FB8DA" opacity=".4" stroke="#6A4838" stroke-width="14"/><path d="M${x} 24 V200 M${x - 80} 110 H${x + 80}" stroke="#6A4838" stroke-width="10"/>`).join("");
  const wains = `<path d="M0 1060 H1080 V1410 H0 Z" fill="#4A3228"/>` + Array.from({ length: 6 }, (_, i) => `<path d="${rr(20 + i * 180, 1090, 140, 290, 14)}" fill="none" stroke="#6A4838" stroke-width="8"/>`).join("") + `<path d="M0 1056 H1080" stroke="#7A5A44" stroke-width="12"/>`;
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}`],
    t: [`linear-gradient(180deg, #1E2A62 0%, #3A3A7A 50%, #8A5A7A 85%, #C8806A 100%)`, `${starsAt(12, 30, 230)}${hills(1260, "#4A3A6A", "#3A2E58")}${cobbles(1402, "#4A3A3A", "#6E5A50")}`],
    f: [`linear-gradient(180deg, #2E78BE 0%, #5AA2DA 55%, #9CD0EE 100%)`, `<path d="${circ(990, 110, 86)}" fill="#FFE27A" opacity=".9"/>${hills(1210, "#4E9A52", "#3E8A46")}<path d="M0 1330 Q540 1290 1080 1330 V1920 H0 Z" fill="#D8A83A"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M0 ${1380 + i * 90} Q540 ${1350 + i * 90} 1080 ${1380 + i * 90}" fill="none" stroke="#B8882A" stroke-width="8"/>`).join("")}`],
    a: [`linear-gradient(180deg, #3E2434 0%, #4E2E40 100%)`, `${planks(1390, "#8A5430", "#5E3418")}`],
    c: [`linear-gradient(180deg, #2E2026 0%, #3E2A2C 100%)`, `${arches}${wains}${planks(1410, "#7A4A28", "#4E2C14")}`],
    m: [`linear-gradient(180deg, #163A44 0%, #1E4A54 100%)`, `${planks(1360, "#8A5430", "#5E3418")}`],
    p: [`linear-gradient(180deg, #2A70B4 0%, #4E96D2 55%, #8EC6E8 100%)`, `<path d="${circ(90, 110, 80)}" fill="#FFE27A" opacity=".85"/>${hills(1220, "#4E9A52", "#3E8A46")}`],
    d: [`linear-gradient(180deg, #4A2A24 0%, #6A3A2A 55%, #8A4E30 100%)`, `${rays(0.06, 1950)}${hills(1240, "#3A2A2A", "#2A1E22")}`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 45%, #3A2A6A 0%, #2A1E52 60%, #1A143A 100%)`, `<path d="${circ(940, 130, 72)}" fill="#FFF3C8" opacity=".9"/><path d="${circ(970, 112, 60)}" fill="#2A1E52" opacity=".9"/>${starsAt(16, 30, 240)}<path d="M0 1400 H1080 V1920 H0 Z" fill="#140F2E"/>`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["t", "c02", "c03"], ["f", "c03", "c04"], ["a", "c04", "c05"], ["c", "c05", "c09"], ["m", "c09", "c10"], ["t", "c10", "c11"], ["c", "c11", "c12"],
    ["p", "c12", "c13"], ["d", "c13", "c14"], ["n", "c14", "c15"], ["a", "c15", "c16"]];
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
// ---------- Klotz gag (Folge 42): the little lawyer's wig his hand puts on, the raised finger, a mini rat behind his back ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const WIG_T = f2(C.c06[0] + 0.3);    // "einen ANWALT.": his visible left hand brings the wig up beside his head and puts it on (above his brows)
const FING_T = f2(C.c08[0] + 0.05);  // "Der Anwalt sagt:": he raises his index finger like the lawyer
const RAT_T = f2(C.c14[0] + 0.3);    // "KATZEN!": a mini rat jumps up BEHIND his back and peeks over his shoulder, trembling
const DROP_T = f2(C.c16[0] + 1.3);   // before the loop: the wig hops off and falls behind him out of the picture, the mini rat sinks behind him
const SOFT_T = f2(LOOPK - 0.5);      // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[WIG_T, f2(WIG_T + 1.25)]], R: [] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "wow"], [C.c04[0], "shock"], [C.c05[0], "curious"], [C.c06[0], "impressed"], [f2(WIG_T + 0.25), "up"], [f2(WIG_T + 1.0), "happy"],
  [C.c07[0], "worried"], [FING_T, "point"], [C.c09[0], "surprised"], [C.c10[0], "wow"], [C.c11[0], "stare"], [C.c12[0], "curious"], [C.c13[0], "worried"],
  [C.c14[0], "shock"], [C.c15[0], "happy"], [C.c16[0], "curious"], [DROP_T, "up"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the wig: viewBox 280 x 140 in body units, its box origin at body (10, -4); seated, its left curl (local 20 104 = body 30 100) is where the hand holds it
const WIGB = { l: f1(10 * U), t: f1(-4 * U), w: f1(280 * U), h: f1(140 * U) };
const HC = [30, 100], HA = [-10, -40], HB = [14, -20], HW = [-40, 110];       // hand: seated curl, raised beside his head, above his head
const off = (H) => [f1((H[0] - HC[0]) * U), f1((H[1] - HC[1]) * U)]; // wig offset (px) when the hand is at H
const WIGSV = (p) => SV(280, 140, `${[[20, 70], [20, 98], [20, 126], [260, 70], [260, 98], [260, 126]].map(([x, y]) => `<path d="${circ(x, y, 16)}" fill="#fff" stroke="#3A3F5A" stroke-width="5"/><path d="M${x - 8} ${y - 2} Q${x} ${y - 10} ${x + 8} ${y - 2}" fill="none" stroke="#C8CEDE" stroke-width="4" stroke-linecap="round"/>`).join("")}
  <path d="M36 78 Q30 14 140 8 Q250 14 244 78 Q212 50 140 50 Q68 50 36 78 Z" fill="#fff" stroke="#3A3F5A" stroke-width="6" stroke-linejoin="round"/>
  ${[[72, 36], [104, 24], [140, 20], [176, 24], [208, 36]].map(([x, y]) => `<path d="M${x - 14} ${y + 6} Q${x} ${y - 10} ${x + 14} ${y + 6}" fill="none" stroke="#C8CEDE" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M60 52 Q100 40 140 40 Q180 40 220 52" fill="none" stroke="#E2E6F0" stroke-width="6" stroke-linecap="round"/>`);
// the mini rat behind his back (peeks over his right shoulder): 96 x 96 px
const MRAT = { l: 168, t: -34, w: 96, h: 96 };
let gag = "";
{
  EXEMPT["k-wig"] = [[WIG_T, f2(DROP_T + 0.3)]];
  EXEMPT["k-wigb"] = [[DROP_T, f2(DROP_T + 1.0)]];
  EXEMPT["k-rat"] = [[RAT_T, f2(DROP_T + 1.0)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-m1", "#k-m2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-g2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const wmv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo("#k-wig", { x: ${off(A)[0]}, y: ${off(A)[1]} }, { x: ${off(B)[0]}, y: ${off(B)[1]}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const H0 = handAt("L", moodAt(WIG_T - 0.01).aL, 1), HE = handAt("L", moodAt(WIG_T + 1.3).aL, 1);
  gag += `      // (${WIG_T}) his left hand (front arm copy) comes up beside his head; the wig appears IN the hand there, goes over his head and down onto it
      tl.set("#k-armL", { opacity: 0 }, ${WIG_T}); tl.set("#k-afL2", { opacity: 1 }, ${WIG_T});
      // the wig is IN his hand from the first frame: held at its left curl (transform origin), small while the hand is low and
      // grows to full size on the way up; the hand swings out to his left (HW) so the wig never passes over his face
      tl.set("#k-wig", { opacity: 1, transformOrigin: "${f1(20 / 280 * 100)}% ${f1(104 / 140 * 100)}%", x: ${off(H0)[0]}, y: ${off(H0)[1]}, scale: 0.3, rotation: -90 }, ${WIG_T});
${mv(H0, HW, WIG_T, 0.15, "power1.in")}${wmv(H0, HW, WIG_T, 0.15, "power1.in")}${mv(HW, HA, f2(WIG_T + 0.15), 0.15, "power1.out")}${wmv(HW, HA, f2(WIG_T + 0.15), 0.15, "power1.out")}      tl.to("#k-wig", { scale: 1, duration: 0.3, ease: "power1.in" }, ${WIG_T});
      // held upright (rotated -90: it points up and out, away from his face) until the hand is above his brows, then it tips over
      tl.to("#k-wig", { rotation: 0, duration: 0.15, ease: "power1.inOut" }, ${f2(WIG_T + 0.15)});
      tl.set("#k-wig", { transformOrigin: "50% 60%" }, ${f2(WIG_T + 0.4)});
${mv(HA, HB, f2(WIG_T + 0.45), 0.22)}${wmv(HA, HB, f2(WIG_T + 0.45), 0.22)}${mv(HB, HC, f2(WIG_T + 0.67), 0.22, "power2.in")}${wmv(HB, HC, f2(WIG_T + 0.67), 0.22, "power2.in")}      tl.to("#k-wig", { keyframes: { scaleY: [1, 0.9, 1.03, 1] }, duration: 0.2, ease: "none" }, ${f2(WIG_T + 0.89)});
${mv(HC, HE, f2(WIG_T + 0.95), 0.28)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(WIG_T + 1.24)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(WIG_T + 1.3).aL} }, ${f2(WIG_T + 1.24)});
      // (${FING_T}) he raises his LEFT arm (open side of the frame, away from the edge): about 20 % longer while raised
      // (arm rect 84 -> 101 units, hand and finger move along), the index finger clearly set off (white outline), a short wag
      tl.set("#k-fing", { opacity: 1 }, ${f2(FING_T + 0.25)}); tl.set("#k-fing", { opacity: 0 }, ${f2(C.c09[0] + 0.05)});
      tl.to("#k-armLr", { attr: { height: 101 }, duration: 0.2, ease: "power2.out" }, ${f2(FING_T + 0.1)}); tl.to("#k-handL", { y: 17, duration: 0.2, ease: "power2.out" }, ${f2(FING_T + 0.1)});
      tl.to("#k-armLr", { attr: { height: 84 }, duration: 0.15, ease: "power2.in" }, ${f2(C.c09[0] + 0.02)}); tl.to("#k-handL", { y: 0, duration: 0.15, ease: "power2.in" }, ${f2(C.c09[0] + 0.02)});
      tl.to("#k-armL", { keyframes: { rotation: [135, 142, 135, 142, 135] }, duration: 0.8, ease: "none" }, ${f2(FING_T + 0.45)});
      // (${RAT_T}) KATZEN: the mini rat jumps up behind his back and peeks over his right shoulder, trembling
      tl.fromTo("#k-rat", { opacity: 0, y: 150, scale: 0.7 }, { opacity: 1, y: -24, scale: 1, duration: 0.22, ease: "power2.out", immediateRender: false }, ${RAT_T});
      tl.to("#k-rat", { y: 0, duration: 0.15, ease: "power2.in" }, ${f2(RAT_T + 0.22)});
      tl.to("#k-rat", { keyframes: { x: [0, -3, 3, -3, 3, 0] }, duration: 0.5, ease: "none", repeat: ${Math.floor((DROP_T - RAT_T - 0.5) / 0.5) - 1} }, ${f2(RAT_T + 0.4)});
      // (${DROP_T}) the wig hops off his head and falls BEHIND him (back copy in the clip box that ends at his feet line), the rat sinks behind him
      tl.to("#k-wig", { y: -24, rotation: -8, duration: 0.18, ease: "power2.out" }, ${DROP_T});
      tl.set("#k-wig", { opacity: 0 }, ${f2(DROP_T + 0.18)}); tl.set("#k-wigb", { opacity: 1, y: -24, rotation: -8 }, ${f2(DROP_T + 0.18)});
      tl.to("#k-wigb", { y: 420, x: 30, rotation: 30, duration: 0.6, ease: "power2.in" }, ${f2(DROP_T + 0.18)});
      tl.set("#k-wigb", { opacity: 0 }, ${f2(DROP_T + 0.8)});
      tl.to("#k-rat", { keyframes: { y: [0, -18, 300], x: [0, 0, -60], scale: [1, 1, 0.6] }, duration: 0.7, ease: "power1.in" }, ${f2(DROP_T + 0.1)});
      tl.set("#k-rat", { opacity: 0 }, ${f2(DROP_T + 0.85)});
`;
}
export const KLOTZ_INFO = { WIG_T, FING_T, RAT_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-wig", "#k-wigb", "#k-rat"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afL2", { opacity: 0 }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-wig", "#k-wigb"], { transformOrigin: "50% 60%" }); gsap.set("#k-rat", { transformOrigin: "50% 100%" });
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
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK}); tl.set("#k-armLr", { attr: { height: 84 } }, ${LOOPK}); tl.set("#k-handL", { y: 0 }, ${LOOPK});
      tl.set("#k-afL2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his left arm for the wig gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched);
// drawn over everything, so the hand that holds the wig stays visible (it runs beside his face, never over his eyes)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afL2"><line id="k-m1" x1="48" y1="190" x2="48" y2="270" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/><line id="k-m2" x1="48" y1="190" x2="48" y2="270" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/>
    <circle id="k-g2" cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the wig: in front of his body, seated ABOVE his brows (cap on top of his head, the curls beside his face, never over his eyes)
const wigFront = `      <div id="k-wig" class="k-prop" style="left:${WIGB.l}px;top:${WIGB.t}px;width:${WIGB.w}px;height:${WIGB.h}px;">${WIGSV("k-wigf")}</div>`;
// the back copy of the wig and the mini rat sit BEHIND his body in a clip box that ends at his feet line (body y 250): when they sink
// they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: 660, h: f1(400 + 250 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        <div id="k-wigb" class="k-prop" style="left:${f1(WIGB.l - CLIPB.l)}px;top:${f1(WIGB.t - CLIPB.t)}px;width:${WIGB.w}px;height:${WIGB.h}px;">${WIGSV("k-wigbb")}</div>
        <div id="k-rat" class="k-prop" style="left:${f1(MRAT.l - CLIPB.l)}px;top:${f1(MRAT.t - CLIPB.t)}px;width:${MRAT.w}px;height:${MRAT.h}px;">${RATSV("k-rati", { scared: true, look: [-6, 2] })}</div>
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back wig and the mini
       rat BEHIND his body, the wig on his head in front, the front arm copy (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-wig, #k-wigb, #k-rat { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${wigFront}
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
  [0.0, "pop1", 0.2], [0.15, "ratsq", 0.09], [0.3, "boing", 0.1], [0.4, "twinkle", 0.08], [0.43, "knock", 0.1], [0.87, "knock", 0.09], [1.6, "hmm", 0.08], [1.73, "knock", 0.09], [2.17, "knock", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.08, "plop", 0.1], [c("c02") + 0.2, "plop", 0.09], [c("c02") + 0.3, "ding", 0.06], [c("c02") + 0.35, "pop1", 0.1],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.3, "ratsq", 0.08], ...[0, 1, 2, 3, 4, 5, 6].map((j) => [c("c03") + 0.35 + j * 0.2, "munch", 0.08]),
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "unroll", 0.14], [c("c04") + 0.25, "pop2", 0.1], [c("c04") + 0.62, "seal", 0.16], [c("c04") + 0.75, "tremble", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.95, "knock", 0.11], [c("c05") + 2.05, "knock", 0.1], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [c("c05") + 0.2 + i * 0.25, i % 2 ? "tock" : "tick", 0.04]),
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "step", 0.12], [c("c06") + 0.15, "step", 0.11], [c("c06") + 0.3, "step", 0.1], [c("c06") + 0.32, "glow", 0.08], [WIG_T, "plop", 0.11], [WIG_T + 0.89, "wigpuff", 0.12],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.12], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [c("c07") + 0.2 + i * 0.25, i % 2 ? "tock" : "tick", 0.07]), [c("c07") + 0.5, "hmm", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop1", 0.14], [c("c08") + 0.2, "shine", 0.08], [FING_T + 0.1, "blip", 0.08], [c("c08") + 0.5, "sparkle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "unroll", 0.1], ...[0, 2, 4, 6].map((i) => [c("c09") + 0.1 + i * 0.07, "ratsq", 0.05]), [c("c09") + 0.7, "pop2", 0.09], [c("c09") + 0.8, "pop2", 0.08], [c("c09") + 0.95, "hmm", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop1", 0.12], [c("c10") + 0.25, "handbell", 0.12], [c("c10") + 0.35, "ding", 0.06], [c("c10") + 1.25, "handbell", 0.09],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.12], [c("c11") + 0.45, "boing", 0.1], [c("c11") + 0.95, "knock", 0.1], [c("c11") + 1.25, "hmm", 0.08], [c("c11") + 2.05, "knock", 0.09],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.14], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [c("c12") + 0.3 + i * 0.16, "patter", 0.07]),
  [c("c13") - 0.05, "whoosh2", 0.2], [c("c13"), "alarm", 0.1], [c("c13") + 0.24, "boing", 0.09],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.18], [c("c14") + 0.1, "grr", 0.14], [c("c14") + 0.3, "tremble", 0.09], [RAT_T, "jump", 0.08], [RAT_T + 0.2, "ratsq", 0.1],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.12], [c("c15") + 0.72, "box", 0.12], [c("c15") + 0.76, "poof", 0.12], [c("c15") + 0.85, "knock", 0.07], [c("c15") + 1.2, "sigh", 0.07],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.16], [c("c16") + 0.15, "ratsq", 0.08], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [DROP_T, "wigpuff", 0.09], [DROP_T + 0.2, "fall", 0.08],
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
