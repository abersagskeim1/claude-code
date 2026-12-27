// Generator for Folge 41 "Alle Bananen sind Klone" (Staffel 5, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-40 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole and leave (>= 6 frames) before the next caption,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is visible in
// its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before.
// New in Folge 41 (all own flat drawings): a supermarket fruit shelf with banana bunches (no brands, no stickers), a name tag on a banana,
// a magnifying glass over a banana slice with tiny black dots, a flower pot where nothing sprouts, a banana mother plant with a sucker
// growing from the same root, a copier that spits out identical plants, a fishing hook, a green comic cloud (the fungus, only symbolic)
// over plants that wilt at the same time, a 1950s fruit stand with a striped awning, a grandma silhouette with a fruit basket,
// the old (Gros Michel) and the new (Cavendish) banana side by side, a green check mark.
// Klotz gag: his visible left hand holds a banana and peels it; at "KOPIE." two identical mini bananas with Klotz eyes pop up BEHIND him
// (left and right); before the loop the banana with its peel and the mini bananas fall out of the picture (never in front of his face or feet).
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
const BAN = "#FFDD4A", BAND = "#E0A31E", BANL = "#FFF0A0", BANT = "#5A3A1A";                // the (new) banana: peel, shade, light, tip
const OLDB = "#F2D85A", OLDD = "#C8A436", OLDL = "#FFF2B0";                                  // the old banana (Gros Michel): a little paler, plumper
const FLESH = "#FFF4CF", FLESHD = "#EAD9A0", DOT = "#2A1E14";                                // banana slice
const LEAF = "#3FAE5A", LEAFD = "#22783A", LEAFL = "#6FD07E", STEM = "#7FA24A", STEMD = "#56732E";
const WILT = "#A8A048", WILTD = "#7A7030";                                                    // wilted leaves (olive, not brown-gross)
const SOIL = "#6A4428", SOILD = "#4A2C16", POT = "#D2693E", POTD = "#9A4426";
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18", PAPER = "#F6EEDC", PAPERD = "#D8CBAE";
const METAL = "#C9D2E2", METALD = "#8A96AE", GREY = "#AEB6C8", GREYD = "#727C94", GLASS = "#BFE8FF";
const GREEN = "#3FD17A", GREEND = "#22A055", BLUE = "#5BC8FF", PINK = "#FF6FA8", APPLE = "#E8463C", APPLED = "#A82A22", ORANGE = "#FF9A2E", ORANGED = "#C86A10";
const SPORE = "#8FE06A", SPORED = "#5AAE3E";                                                  // the fungus cloud: light comic green

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.5], ["c02", 2.3], ["c03", 2.3], ["c04", 2.0], ["c05", 1.8], ["c06", 2.0], ["c07", 2.0], ["c08", 2.3], ["c09", 2.1],
  ["c10", 2.1], ["c11", 2.3], ["c12", 2.7], ["c13", 2.7], ["c14", 2.2], ["c15", 2.0], ["c16", 2.6], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, markt: C.c02, sorte: C.c03, name: C.c04, kerne: C.c05, punkte: C.c06, nichts: C.c07, ableger: C.c08, kopie: C.c09,
  haken: C.c10, pilz: C.c11, vorg: C.c12, oma: C.c13, pointe: C.c14, stimmt: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 41, bananas) =================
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

const GOLDB = "#F2C14E", GOLDD = "#B8862A";
// ---------- the banana: own flat shape, lying like a smile (stem left, dark tip right); viewBox 320 x 160 ----------
// o.old: the old variety (Gros Michel): plumper, a little paler, a blunter tip. o.col: another peel colour (the "new variety" in the last scene)
const BANANA = (o = {}) => {
  const col = o.col || (o.old ? OLDB : BAN), dk = o.dk || (o.old ? OLDD : BAND), lt = o.lt || (o.old ? OLDL : BANL);
  const body = o.old || o.fat ? "M38 40 Q160 104 294 44 Q314 40 314 58 Q168 238 34 62 Z" : "M40 44 Q160 120 300 46 L308 54 Q166 210 36 58 Z";
  const ridge = o.old || o.fat ? "M66 84 Q170 186 292 64" : "M66 80 Q170 170 288 60";
  const hl = o.old || o.fat ? "M72 64 Q165 128 276 60" : "M70 66 Q165 136 270 64";
  return SV(320, 160, `${o.fat ? `<path d="M2 36 L36 16 L54 52 L20 72 Z" fill="#6E8A2E" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M2 36 L12 30 L28 66 L20 72 Z" fill="${STEMD}"/>` : `<path d="M16 38 L38 28 L48 52 L26 62 Z" fill="${STEMD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`}
  <path d="${body}" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ridge}" fill="none" stroke="${dk}" stroke-width="6" stroke-linecap="round" opacity=".55"/>
  <path d="${hl}" fill="none" stroke="${lt}" stroke-width="9" stroke-linecap="round" opacity=".85"/>
  <path d="${o.old || o.fat ? circ(309, 50, 9) : circ(304, 50, 7)}" fill="${BANT}"/>`);
};
// upright banana (stem at the bottom, tip at the top, bulge to the right): viewBox 160 x 320
const BANUP = (o = {}) => SV(160, 320, `<g transform="rotate(${o.tilt || 0} 80 160)"><g transform="translate(0 320) rotate(-90)">${inner(BANANA(o))}</g></g>`);
// a hand ("Staude" on the shelf) of four bananas from one crown at the left; viewBox 300 x 200
const BUNCH = (o = {}) => SV(300, 200, [0, 1, 2, 3].map((i) => `<g transform="translate(${14 + i * 6} ${8 + i * 30}) scale(0.84) rotate(${-10 + i * 7} 40 50)">${inner(BANANA(o))}</g>`).join("") +
  `<path d="M8 40 Q30 30 44 60 Q48 100 40 150 Q26 156 20 140 Q30 100 24 70 Q16 56 8 52 Z" fill="${o.old ? OLDD : "#9AA24A"}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

// ---------- a banana plant (pseudo-stem, big leaves, optional hanging fruit); viewBox 300 x 500, foot at the bottom centre ----------
// leaves <p>-l<i> rotate about their base (wilting); each leaf holds a wilted copy <p>-w<i> (olive, opacity 0 until it wilts)
const LEAFA = [-22, -52, -78, -102, -128, -158];
const leafPath = (L, w) => `M0 0 Q${f1(L * 0.4)} ${-w} ${L} 0 Q${f1(L * 0.4)} ${w} 0 0 Z`;
const PLANT = (p, o = {}) => SV(300, 500, `${o.fruit ? `<g transform="translate(160 262)">${[0, 1, 2].map((i) => `<path d="M${-6 + i * 10} 0 Q${-30 + i * 22} 40 ${-10 + i * 16} 78" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M${-6 + i * 10} 0 Q${-30 + i * 22} 40 ${-10 + i * 16} 78" fill="none" stroke="#8FC24A" stroke-width="12" stroke-linecap="round"/>`).join("")}</g>` : ""}
  <path d="M126 500 Q120 360 136 232 H164 Q180 360 174 500 Z" fill="${STEM}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M144 262 Q138 380 142 490 M158 300 Q162 400 158 488" fill="none" stroke="${STEMD}" stroke-width="5" stroke-linecap="round"/>
  ${LEAFA.map((a, i) => { const L = i === 2 || i === 3 ? 140 : 150, w = 58;
    return `<g transform="translate(150 236) rotate(${a})"><g id="${p}-l${i}"><path d="${leafPath(L, w)}" fill="${LEAF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M6 0 H${L - 12}" stroke="${LEAFD}" stroke-width="5" stroke-linecap="round"/><path d="M${f1(L * 0.3)} -8 L${f1(L * 0.42)} -24 M${f1(L * 0.55)} -6 L${f1(L * 0.66)} -20 M${f1(L * 0.3)} 8 L${f1(L * 0.42)} 24 M${f1(L * 0.55)} 6 L${f1(L * 0.66)} 20" stroke="${LEAFL}" stroke-width="4" stroke-linecap="round"/>
      <g id="${p}-w${i}" opacity="0"><path d="${leafPath(L, w)}" fill="${WILT}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M6 0 H${L - 12}" stroke="${WILTD}" stroke-width="5" stroke-linecap="round"/></g></g></g>`; }).join("")}
  <path d="${circ(150, 236, 14)}" fill="${STEMD}" stroke="${K}" stroke-width="5"/>`);
const plantSet = (p) => LEAFA.map((a, i) => `gsap.set("#${p}-l${i}", { transformOrigin: "0% 50%" });`).join(" ");
// wilt: every leaf droops (right leaves down, left leaves down on their side) and turns olive, all at the same moment
const wilt = (p, at, d = 0.5) => LEAFA.map((a, i) => `      tl.to("#${p}-l${i}", { rotation: ${a > -90 ? 48 - i * 4 : -48 + (5 - i) * 4}, scaleX: 0.92, duration: ${d}, ease: "power2.inOut" }, ${at});
      tl.to("#${p}-w${i}", { opacity: 1, duration: ${d}, ease: "none" }, ${at});`).join("\n");

// ---------- the supermarket shelf (own design: wooden frame, crates, apples and oranges; NO brands, NO stickers, NO price tags); viewBox 860 x 590 ----------
const APPLES = (x, y, n, col, dk) => Array.from({ length: n }, (_, i) => { const cx = x + 34 + (i % 4) * 56 + (Math.floor(i / 4) % 2) * 28, cy = y - 18 - Math.floor(i / 4) * 34;
  return `<path d="${circ(cx, cy, 28)}" fill="${col}" stroke="${K}" stroke-width="5"/><path d="${circ(cx - 9, cy - 9, 8)}" fill="#fff" opacity=".35"/>${col === APPLE ? `<path d="M${cx} ${cy - 26} q4 -12 12 -14" fill="none" stroke="${WOODD}" stroke-width="5" stroke-linecap="round"/>` : `<path d="${circ(cx, cy - 24, 4)}" fill="${LEAFD}"/>`}`; }).join("");
const CRATE = (x, y, w, h) => `<path d="${rr(x, y, w, h, 8)}" fill="${WOODL}" stroke="${K}" stroke-width="6"/><path d="M${x + 6} ${y + h / 2} H${x + w - 6}" stroke="${WOOD}" stroke-width="6"/><path d="M${x + 20} ${y + 8} V${y + h - 8} M${x + w - 20} ${y + 8} V${y + h - 8}" stroke="${WOOD}" stroke-width="5"/>`;
const SHELF = () => SV(860, 590, `<path d="M20 0 H840 V580 H20 Z" fill="#E4EEE6" stroke="${K}" stroke-width="7"/>
  <path d="M10 0 H44 V590 H10 Z M816 0 H850 V590 H816 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="M10 270 H850 V298 H10 Z M10 552 H850 V586 H10 Z" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  ${CRATE(70, 432, 240, 120)}${APPLES(70, 432, 8, APPLE, APPLED)}
  ${CRATE(340, 432, 240, 120)}${APPLES(340, 432, 8, ORANGE, ORANGED)}
  ${CRATE(610, 432, 190, 120)}<g transform="translate(600 300) scale(0.7)">${inner(BUNCH())}</g>`);

// ---------- name tag string, slice, magnifier, the "does not sprout" sign ----------
const SLICE = (p, r = 170, dots = true) => SV(2 * r + 20, 2 * r + 20, `<path d="${circ(r + 10, r + 10, r)}" fill="${FLESHD}" stroke="${K}" stroke-width="8"/><path d="${circ(r + 10, r + 10, r * 0.88)}" fill="${FLESH}"/>
  <path d="M${r + 10} ${r + 10} L${f1(r + 10)} ${f1(r + 10 - r * 0.42)} M${r + 10} ${r + 10} L${f1(r + 10 + r * 0.36)} ${f1(r + 10 + r * 0.22)} M${r + 10} ${r + 10} L${f1(r + 10 - r * 0.36)} ${f1(r + 10 + r * 0.22)}" stroke="${FLESHD}" stroke-width="${f1(r * 0.05)}" stroke-linecap="round"/>
  ${dots ? Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 + 0.3; return `<path d="${ell(r + 10 + r * 0.24 * Math.cos(a), r + 10 + r * 0.24 * Math.sin(a), r * 0.025, r * 0.035)}" fill="${DOT}"/>`; }).join("") : ""}`);
// the magnifier: lens centre (130, 130), radius 110; handle to the bottom right; viewBox 360 x 360
const MAGNI = () => SV(360, 360, `${outl("M212 212 L330 330", WOODD, 34, 14)}<path d="M206 206 L236 236" stroke="${METALD}" stroke-width="40" stroke-linecap="round"/>
  <path d="${circ(130, 130, 110)}" fill="${GLASS}" opacity=".35"/><path d="${circ(130, 130, 110)}" fill="none" stroke="${K}" stroke-width="30"/><path d="${circ(130, 130, 110)}" fill="none" stroke="${METAL}" stroke-width="16"/>
  <path d="M70 90 Q90 60 124 52" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`);
// the big lens close-up of the slice centre: tiny black dots <p>-d<i>; viewBox 600 x 600
const DOTPOS = [[300, 236], [362, 262], [376, 326], [334, 378], [266, 378], [224, 326], [238, 262], [300, 306]];
const LENSBIG = (p) => SV(600, 600, `<defs><clipPath id="${p}-cl"><path d="${circ(300, 300, 262)}"/></clipPath></defs>
  <g clip-path="url(#${p}-cl)"><path d="M0 0 H600 V600 H0 Z" fill="${FLESH}"/>
    <path d="M300 300 L300 60 M300 300 L510 420 M300 300 L90 420" stroke="${FLESHD}" stroke-width="22" stroke-linecap="round"/>
    <path d="${circ(300, 300, 120)}" fill="none" stroke="${FLESHD}" stroke-width="8" opacity=".6"/></g>
  ${DOTPOS.map(([x, y], i) => `<path id="${p}-d${i}" d="${ell(x, y, 15, 21)}" fill="${DOT}" stroke="${K}" stroke-width="3"/>`).join("")}
  <path d="${circ(300, 300, 262)}" fill="none" stroke="${K}" stroke-width="46"/><path d="${circ(300, 300, 262)}" fill="none" stroke="${METAL}" stroke-width="28"/>
  <path d="M150 170 Q190 110 260 92" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".7"/>`);
// "keimt nicht": a tiny seed with a sprout, crossed out by a red ring with a slash; viewBox 200 x 200
const NOSPROUT = () => SV(200, 200, `<path d="${circ(100, 100, 92)}" fill="#fff"/>
  <path d="M100 150 Q98 110 104 80" fill="none" stroke="${LEAFD}" stroke-width="9" stroke-linecap="round"/><path d="M103 92 Q70 70 60 86 Q76 106 103 96 Z M104 84 Q132 56 144 72 Q130 94 104 90 Z" fill="${LEAF}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${ell(100, 158, 22, 13)}" fill="${DOT}"/>
  <path d="${circ(100, 100, 82)}" fill="none" stroke="${K}" stroke-width="30"/><path d="${circ(100, 100, 82)}" fill="none" stroke="${RED}" stroke-width="18"/>
  <path d="M44 44 L156 156" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M44 44 L156 156" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`);
// flower pot with soil and three black dots on the soil (nothing grows); viewBox 340 x 340
const POTSV = () => SV(340, 340, `<path d="M46 120 H294 L264 330 H76 Z" fill="${POT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M60 150 H280" stroke="${POTD}" stroke-width="8"/><path d="${rr(24, 92, 292, 48, 12)}" fill="${POTD}" stroke="${K}" stroke-width="8"/>
  <path d="${ell(170, 104, 128, 20)}" fill="${SOIL}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(132, 102, 7, 5)} ${ell(176, 108, 7, 5)} ${ell(214, 100, 7, 5)}" fill="${DOT}"/>`);
// watering can (green, own design); spout at the top left (tip ~ 18, 40); viewBox 300 x 200
const CAN = () => SV(300, 200, `${outl("M110 110 L22 44", GREEN, 18, 12)}<path d="${rr(6, 26, 34, 24, 8)}" fill="${GREEND}" stroke="${K}" stroke-width="6" transform="rotate(36 22 38)"/>
  <path d="M100 70 H250 V190 H100 Z" fill="${GREEN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M250 90 Q300 100 290 150 Q284 176 250 170" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M250 90 Q300 100 290 150 Q284 176 250 170" fill="none" stroke="${GREEND}" stroke-width="10" stroke-linecap="round"/>
  <path d="M120 60 Q175 0 230 60" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M120 60 Q175 0 230 60" fill="none" stroke="${GREEND}" stroke-width="10" stroke-linecap="round"/>
  <path d="M112 100 H238" stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"/>`);
const DROP = () => SV(30, 44, `<path d="M15 2 Q28 22 26 30 Q22 42 15 42 Q8 42 4 30 Q2 22 15 2 Z" fill="${BLUE}" stroke="${K}" stroke-width="4"/>`);

// ---------- the ground cross-section with the root (rhizome) linking the mother plant and its sucker; viewBox 880 x 170 ----------
const GROUND = (p) => SV(880, 170, `<path d="M0 22 H880 V170 H0 Z" fill="${SOIL}" stroke="${K}" stroke-width="7"/>
  <path d="M0 22 Q40 4 80 22 Q120 4 160 22 Q200 4 240 22 Q280 4 320 22 Q360 4 400 22 Q440 4 480 22 Q520 4 560 22 Q600 4 640 22 Q680 4 720 22 Q760 4 800 22 Q840 4 880 22 V36 H0 Z" fill="${LEAF}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[[60, 120], [180, 150], [420, 140], [760, 120], [840, 150]].map(([x, y]) => `<path d="${ell(x, y, 16, 9)}" fill="${SOILD}"/>`).join("")}
  <path id="${p}-rz" d="M150 60 Q160 40 200 46 Q330 70 470 64 Q520 60 560 70 Q590 90 560 104 Q470 116 330 104 Q200 100 160 92 Q140 80 150 60 Z" fill="#B07A4A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M200 100 Q190 130 170 150 M300 104 Q300 136 286 160 M420 108 Q430 136 450 152 M540 104 Q560 130 590 140" fill="none" stroke="#8A5A30" stroke-width="6" stroke-linecap="round"/>`);

// ---------- the copier (own design: grey box, open lid behind, a light bar under the glass, buttons without text, output slot right) ----------
// viewBox 420 x 340; light bar <p>-lb (x 40 .. 300 along the glass)
const COPIER = (p) => SV(420, 340, `<path d="M40 92 L74 12 H336 L306 92 Z" fill="${GREYD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M84 22 H322 L300 80 H62 Z" fill="${GREY}" opacity=".6"/>
  <path d="${rr(20, 90, 320, 240, 20)}" fill="${GREY}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(34, 84, 292, 20, 6)}" fill="${GLASS}" stroke="${K}" stroke-width="6"/>
  <rect id="${p}-lb" x="40" y="88" width="26" height="12" rx="4" fill="#fff"/>
  <path d="${rr(44, 128, 150, 64, 12)}" fill="${GREYD}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(80, 160, 13)}" fill="${GREEN}" stroke="${K}" stroke-width="5"/><path d="${circ(120, 160, 13)}" fill="${BLUE}" stroke="${K}" stroke-width="5"/><path d="${circ(160, 160, 13)}" fill="${YEL}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(230, 214, 110, 22, 8)}" fill="${K}"/><path d="M336 238 H414 V254 H336 Z" fill="${METAL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M44 270 H300" stroke="${GREYD}" stroke-width="8" stroke-linecap="round"/>
  <path d="M40 330 H86 V340 H40 Z M274 330 H320 V340 H274 Z" fill="${K}"/>`);

// ---------- the fishing hook (symbol): a bobber on the line, the eye, a J-shaped hook with a barb; viewBox 260 x 480 ----------
const HOOK = () => SV(260, 480, `<path d="M130 0 V96" stroke="${K}" stroke-width="10"/><path d="M130 0 V96" stroke="#fff" stroke-width="4"/>
  <path d="${ell(130, 52, 30, 38)}" fill="${RED}" stroke="${K}" stroke-width="7"/><path d="M100 52 H160 V60 Q160 90 130 90 Q100 90 100 60 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${outl("M130 112 V320 Q130 430 64 420 Q14 410 22 330", METAL, 26, 14)}
  <path d="M10 318 L22 330 L52 300 L44 352 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${circ(130, 112, 20)}" fill="none" stroke="${K}" stroke-width="24"/><path d="${circ(130, 112, 20)}" fill="none" stroke="${METAL}" stroke-width="12"/>
  <path d="M138 140 V300" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <g transform="translate(-24 392) rotate(-6) scale(0.62)">${inner(BANANA())}</g>
  ${outl("M40 414 Q14 400 22 330", METAL, 26, 14)}<path d="M10 318 L22 330 L52 300 L44 352 Z" fill="${METAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);

// ---------- the 1950s fruit stand (own design: red-cream striped awning with scallops, wooden posts and counter, crates); viewBox 460 x 700 ----------
const STAND = () => SV(460, 700, `<path d="M28 110 H52 V690 H28 Z M408 110 H432 V690 H408 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="M52 140 H408 V440 H52 Z" fill="#F4E6C8" stroke="${K}" stroke-width="6"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 46} 0 H${i * 46 + 46} V110 H${i * 46} Z" fill="${i % 2 ? CREAM : "#E0443C"}"/>`).join("")}
  <path d="M0 0 H460 V110 H0 Z" fill="none" stroke="${K}" stroke-width="7"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 46} 110 A23 23 0 0 0 ${i * 46 + 46} 110 Z" fill="${i % 2 ? CREAM : "#E0443C"}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`).join("")}
  <path d="${rr(0, 440, 460, 80, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  <path d="M10 520 H450 V690 H10 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  ${CRATE(70, 360, 120, 80)}${APPLES(46, 372, 3, APPLE, APPLED)}
  ${CRATE(270, 360, 120, 80)}${APPLES(246, 372, 3, ORANGE, ORANGED)}`);

// ---------- people: ONLY silhouettes (no face). Grandma: hair bun, dress, cardigan, her right arm bent to the basket handle; viewBox 300 x 700 ----------
const OMA = (p) => SV(300, 700, `<path d="M108 640 L104 690 H136 L140 640 Z M162 640 L166 690 H198 L194 640 Z" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="M96 170 Q150 150 206 170 Q236 300 236 420 Q258 560 252 650 H50 Q42 560 66 420 Q66 300 96 170 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M96 170 Q150 196 206 170 L196 330 Q150 350 106 330 Z" fill="${SILL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M98 190 Q60 290 76 400" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M98 190 Q60 290 76 400" fill="none" stroke="${SIL}" stroke-width="28" stroke-linecap="round"/>
  <g id="${p}-ar"><path d="M204 190 Q250 270 236 330 Q268 330 296 312" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="M204 190 Q250 270 236 330 Q268 330 296 312" fill="none" stroke="${SIL}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path d="M134 148 H166 V172 H134 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(150, 98, 56)}" fill="${SIL}" stroke="${K}" stroke-width="7"/>
  <path d="${circ(150, 34, 30)}" fill="${SILD}" stroke="${K}" stroke-width="7"/><path d="M98 84 Q150 40 202 84" fill="none" stroke="${SILD}" stroke-width="14" stroke-linecap="round"/>`);
// wicker basket with old bananas, an apple and an orange; handle top centre (160, 10); viewBox 320 x 260
const BASKET = () => SV(320, 260, `<path d="M40 130 Q160 -50 280 130" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M40 130 Q160 -50 280 130" fill="none" stroke="${WOODL}" stroke-width="14" stroke-linecap="round"/>
  <g transform="translate(40 40) scale(0.72)">${inner(BUNCH({ old: true }))}</g>
  <path d="${circ(228, 112, 34)}" fill="${APPLE}" stroke="${K}" stroke-width="6"/><path d="${circ(266, 124, 28)}" fill="${ORANGE}" stroke="${K}" stroke-width="6"/>
  <path d="M14 126 H306 L276 254 H44 Z" fill="${WOODL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M24 160 H296 M32 196 H288 M40 230 H280" stroke="${WOOD}" stroke-width="7"/>${[70, 120, 170, 220, 260].map((x) => `<path d="M${x} 130 L${x - 6} 250" stroke="${WOOD}" stroke-width="5"/>`).join("")}`);
// the green check mark in a circle; viewBox 400 x 400
const CHECK = () => SV(400, 400, `<path d="${circ(200, 200, 180)}" fill="${GREEN}" stroke="${K}" stroke-width="12"/><path d="${circ(200, 200, 150)}" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/>
  ${outl("M108 206 L174 272 L296 134", "#fff", 46, 18)}`);
// a mini banana with Klotz-like eyes (for Klotz's gag): upright, stem at the top; eyes <p>-e; viewBox 110 x 220
const MINIB = (p) => SV(110, 220, `<path d="M44 14 L56 6 L62 20 Q106 110 54 208 Q46 216 38 208 Q18 110 30 26 Z" fill="${BAN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M44 14 L56 6 L62 20 Z" fill="${STEMD}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M62 40 Q86 110 60 186" fill="none" stroke="${BAND}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="${circ(46, 210, 5)}" fill="${BANT}"/>
  <g id="${p}-e"><path d="${ell(42, 84, 13, 15)} ${ell(68, 84, 13, 15)}" fill="#fff" stroke="#3A1400" stroke-width="3"/><path d="${circ(43, 86, 6)} ${circ(69, 86, 6)}" fill="#141414"/><path d="${circ(45, 83, 2)} ${circ(71, 83, 2)}" fill="#fff"/></g>
  <path d="M33 66 L50 64 M60 64 L77 66" stroke="#5A2200" stroke-width="5" stroke-linecap="round"/><path d="${ell(55, 114, 6, 7)}" fill="#3A0A0A"/>`);
// the banana Klotz holds: stem at the top, peel strips (<p>-f0 left, <p>-f1 right, <p>-f2 front) start folded up (scaleY -1 about y 112) and flip down;
// <p>-cv covers the flesh until he peels; viewBox 100 x 220 (the hand holds it at the bottom, ~ 50, 200)
const HELDB = (p) => SV(100, 220, `<path d="M24 112 Q16 170 40 210 Q50 220 60 210 Q84 170 76 112 Z" fill="${BAN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 116 Q24 60 44 24 Q52 14 60 24 Q78 60 70 116 Z" fill="${FLESH}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <g id="${p}-f0"><path d="M24 112 Q6 150 16 188 Q24 194 30 184 Q32 150 42 114 Z" fill="${BAN}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <g id="${p}-f1"><path d="M76 112 Q94 150 84 188 Q76 194 70 184 Q68 150 58 114 Z" fill="${BAN}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>
  <g id="${p}-f2"><path d="M38 114 Q34 160 50 196 Q66 160 62 114 Z" fill="${BANL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M45 190 L50 206 L55 190 Z" fill="${STEMD}" stroke="${K}" stroke-width="3"/></g>
  <g id="${p}-cv"><path d="M24 114 Q18 50 46 16 L50 4 L56 16 Q84 50 76 114 Z" fill="${BAN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M56 30 Q70 70 66 108" fill="none" stroke="${BANL}" stroke-width="6" stroke-linecap="round"/><path d="M45 2 H55 V16 H45 Z" fill="${STEMD}" stroke="${K}" stroke-width="3"/></g>`);

// ================= HOOK picture (frame 0 = thumbnail motif): three identical bananas with "=" between them, a "?" =================
const HOOKB = [[150, 930], [465, 930], [780, 930]];
const hookBody = (p, cls = `${p}-stk`) => `${HOOKB.map(([x, y], i) => box(`${p}-b${i}`, cls, x, y, 160, 320, BANUP({ fat: true, col: BAN, dk: BAND, lt: BANL, tilt: 12 }), "50% 100%")).join("\n")}
${box(`${p}-e0`, cls, 333, 1060, 110, 90, EQ())}
${box(`${p}-e1`, cls, 648, 1060, 110, 90, EQ())}
${box(`${p}-qm`, cls, 860, 795, 100, 140, QM(), "50% 100%")}
${SPARKS(p, [[130, 900], [960, 1150], [540, 1310]], 50).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set(["#${p}-b0", "#${p}-b1", "#${p}-b2", "#${p}-e0", "#${p}-e1", "#${p}-qm"], { rotation: 0, y: 0, scale: 1 });`;
// the three clones move in perfect sync (same keyframes)
const hookAnim = (p, d) => `${loopKF(`#${p}-qm`, "{ rotation: [0, 8, 0, -8, 0], y: [0, -10, 0, -10, 0] }", 0, d, 1.25)}
${loopKF(`#${p}-b0, #${p}-b1, #${p}-b2`, "{ rotation: [0, -4, 0, 4, 0], y: [0, -14, 0, -14, 0] }", 0, d, 1.25)}
${loopKF(`#${p}-e0, #${p}-e1`, "{ scale: [1, 1.1, 1, 1.1, 1] }", 0, d, 1.25)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: drei identische Bananen mit Gleichheitszeichen, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= MARKT: the supermarket fruit shelf, three banana bunches on the upper board (c02) =================
{
  const p = "markt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Supermarkt-Obstregal: oben drei Bananenstauden, unten Kisten mit Aepfeln, Orangen, Bananen", s, d, "",
    `${box("markt-sh", "markt-stk", 110, 790, 860, 590, SHELF(), "50% 100%")}
${[0, 1, 2].map((i) => box(`markt-n${i}`, "markt-stk", 150 + i * 270, 900, 240, 160, BUNCH(), "50% 100%")).join("\n")}
${SPARKS(p, [[300, 880], [840, 890]], 50)}`,
    `${pop("#markt-sh", 0, 0.92, 0.24)}
${[0, 1, 2].map((i) => `${pop(`#markt-n${i}`, f2(0.05 + i * 0.08), 0.6, 0.25, -6, 30)}
${loopKF(`#markt-n${i}`, "{ rotation: [0, -3, 0, 3, 0] }", f2(0.4 + i * 0.08), f2(d - 0.5 - i * 0.08), 1.0)}`).join("\n")}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= SORTE: six bunches on a display, all light up the same at the same moment, a sign "1 Sorte" (c03) =================
{
  const p = "sorte";
  const [s, d] = S(p);
  const pos = [[130, 790], [410, 790], [690, 790], [130, 1000], [410, 1000], [690, 1000]];
  scenes.push(scene(p, "Sechs gleiche Bananenstauden leuchten gleichzeitig auf, Schild 1 Sorte", s, d, "",
    `${box("sorte-tb", "sorte-stk", 110, 920, 860, 280, SV(860, 280, `<path d="M40 0 H820 L860 200 H0 Z" fill="#3E9A6A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M0 200 H860 V270 H0 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>`), "50% 100%")}
${pos.map(([x, y], i) => box(`sorte-g${i}`, "", x - 10, y - 50, 280, 280, HALO(140))).join("\n")}
${pos.map(([x, y], i) => box(`sorte-n${i}`, "sorte-stk", x, y, 260, 173, BUNCH(), "50% 100%")).join("\n")}
${plate("sorte-pl", 330, 1240, 420, 130, "1 Sorte", 88)}`,
    `${pos.map((_, i) => pop(`#sorte-n${i}`, f2(0.03 * i), 0.7, 0.24, 0, 24)).join("\n")}
      // all six light up at the SAME moment (one sort)
      tl.fromTo([${pos.map((_, i) => `"#sorte-g${i}"`).join(", ")}], { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.4);
      tl.to([${pos.map((_, i) => `"#sorte-n${i}"`).join(", ")}], { keyframes: { scale: [1, 1.08, 1] }, duration: 0.3, ease: "none" }, 0.4);
${loopKF(pos.map((_, i) => `#sorte-g${i}`).join(", "), "{ scale: [1, 1.08, 1] }", 0.7, f2(d - 0.8), 0.5)}
${popWhole("#sorte-pl", 0.6, -5, -2)}
${loopKF("#sorte-pl", "{ rotation: [-2, 1, -2] }", 0.85, f2(d - 1.4), 0.6)}
${plateOut("#sorte-pl", d)}`));
}

// ================= NAME: one big banana with a name tag "Cavendish" on a string from its stem (c04) =================
{
  const p = "name";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosse Banane mit Namensschild Cavendish an einer Schnur am Stiel", s, d, "",
    `${box("name-gl", "", 290, 760, 500, 500, GLOWR(250, YEL, "name-gl-g"))}
${box("name-st", "", 220, 880, 340, 360, SV(340, 360, `<path d="M40 40 Q60 200 290 330" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M40 40 Q60 200 290 330" fill="none" stroke="${PAPERD}" stroke-width="4" stroke-linecap="round"/>`))}
${box("name-bn", "name-stk", 200, 840, 680, 340, BANANA(), "50% 50%")}
${plate("name-pl", 330, 1200, 420, 124, "Cavendish", 80)}
${SPARKS(p, [[860, 900], [180, 1120]], 50)}`,
    `      gsap.set("#name-bn", { rotation: -6 });
${pop("#name-bn", 0, 0.8, 0.26, -14, 0)}
      tl.fromTo("#name-st", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: true }, 0.18);
${popWhole("#name-pl", 0.2, -6, -2)}
${loopKF("#name-pl", "{ rotation: [-2, 2, -2] }", 0.45, f2(d - 0.9), 0.7)}
${loopKF("#name-bn", "{ y: [0, -10, 0] }", 0.3, f2(d - 0.4), 0.8)}
      gsap.set("#name-gl-g", { svgOrigin: "250 250" }); tl.fromTo("#name-gl", { opacity: 0, scale: 0.5 }, { opacity: 0.8, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.1);
      tl.fromTo("#name-gl-g", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0.1);
${twinkle(p, 2, 0.3, f2(d - 0.4))}
${plateOut("#name-pl", d)}`));
}

// ================= KERNE: a banana slice on a cutting board, a magnifying glass slides over it (c05) =================
{
  const p = "kerne";
  const [s, d] = S(p);
  scenes.push(scene(p, "Bananenscheibe auf einem Brett, eine Lupe schiebt sich darueber", s, d, "",
    `${box("kerne-bd", "kerne-stk", 150, 1150, 780, 230, SV(780, 230, `<path d="${ell(390, 115, 380, 100)}" fill="${WOODL}" stroke="${K}" stroke-width="8"/><path d="${ell(390, 105, 340, 70)}" fill="none" stroke="${WOOD}" stroke-width="5" opacity=".6"/>`), "50% 50%")}
${box("kerne-s0", "kerne-stk", 330, 920, 360, 360, SLICE("kerne-s0"), "50% 50%")}
${box("kerne-s1", "kerne-stk", 190, 1180, 140, 140, SLICE("kerne-s1", 60, false), "50% 50%")}
${box("kerne-s2", "kerne-stk", 760, 1200, 120, 120, SLICE("kerne-s2", 50, false), "50% 50%")}
${box("kerne-mg", "kerne-stk", 560, 860, 360, 360, MAGNI(), "36% 36%")}
${box("kerne-qm", "kerne-stk", 150, 860, 100, 140, QM(), "50% 100%")}`,
    `${pop("#kerne-bd", 0, 0.9, 0.22)}
${pop("#kerne-s0", 0, 0.7, 0.26)}
${pop("#kerne-s1", 0.05, 0.6, 0.24)}${pop("#kerne-s2", 0.08, 0.6, 0.24)}
      tl.fromTo("#kerne-mg", { x: 40, y: 60, rotation: 4 }, { x: -50, y: 80, rotation: 0, duration: 0.6, ease: "power2.out", immediateRender: true }, 0);
${loopKF("#kerne-mg", "{ x: [-50, -30, -50], y: [80, 64, 80] }", 0.6, f2(d - 0.7), 0.55)}
      tl.fromTo("#kerne-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.3);
${loopKF("#kerne-qm", "{ rotation: [0, 8, 0, -8, 0] }", 0.55, f2(d - 0.65), 0.6)}`));
}

// ================= PUNKTE: the big lens over the slice centre, tiny black dots pop up, a "does not sprout" sign (c06) =================
{
  const p = "punkte";
  const [s, d] = S(p);
  scenes.push(scene(p, "Grosse Lupe: winzige schwarze Puenktchen in der Bananenscheibe, Symbol keimt nicht", s, d, "",
    `${box("punkte-ln", "punkte-stk", 140, 790, 560, 560, LENSBIG("punkte-ln"), "50% 50%")}
${box("punkte-hd", "punkte-stk", 610, 1240, 160, 140, SV(160, 140, `${outl("M10 10 L130 120", WOODD, 40, 14)}`), "0% 0%")}
${box("punkte-ns", "punkte-stk", 760, 1040, 200, 200, NOSPROUT(), "50% 50%")}`,
    `${pop("#punkte-ln", 0, 0.75, 0.26)}${pop("#punkte-hd", 0, 0.75, 0.26)}
${DOTPOS.map((_, i) => `      gsap.set("#punkte-ln-d${i}", { transformOrigin: "50% 50%" }); tl.fromTo("#punkte-ln-d${i}", { scale: 0 }, { scale: 1, duration: 0.16, ease: "back.out(3)", immediateRender: true }, ${f2(0.25 + i * 0.06)});`).join("\n")}
${loopKF(DOTPOS.map((_, i) => `#punkte-ln-d${i}`).join(", "), "{ scale: [1, 1.2, 1] }", 0.85, f2(d - 0.95), 0.4)}
      tl.fromTo("#punkte-ns", { opacity: 0, scale: 0.4, rotation: -20 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.8);
${loopKF("#punkte-ns", "{ rotation: [0, -6, 0, 6, 0] }", 1.05, f2(d - 1.15), 0.4)}
${loopKF("#punkte-ln", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= NICHTS: a pot with soil and the tiny dots, the watering can pours, nothing sprouts, a "?" (c07) =================
{
  const p = "nichts";
  const [s, d] = S(p);
  scenes.push(scene(p, "Blumentopf mit Erde und Puenktchen, Giesskanne giesst, nichts spriesst, Fragezeichen", s, d, "",
    `${box("nichts-pt", "nichts-stk", 340, 1040, 340, 340, POTSV(), "50% 100%")}
${box("nichts-cn", "nichts-stk", 150, 820, 300, 200, CAN(), "90% 60%")}
${[0, 1, 2].map((i) => box(`nichts-d${i}`, "nichts-stk", [396, 420, 444][i], 960, 30, 44, DROP())).join("\n")}
${box("nichts-qm", "nichts-stk", 730, 900, 110, 154, QM(), "50% 100%")}`,
    `${pop("#nichts-pt", 0, 0.8, 0.24, 0, 20)}
${pop("#nichts-cn", 0, 0.8, 0.22)}
      tl.to("#nichts-cn", { rotation: -22, duration: 0.25, ease: "power2.out" }, 0.22);
${loopKF("#nichts-cn", "{ rotation: [-22, -28, -22] }", 0.45, f2(d - 0.55), 0.5)}
${[0, 1, 2].map((i) => `      tl.fromTo("#nichts-d${i}", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 40, 100, 130] }, duration: 0.5, ease: "none", repeat: ${Math.max(0, Math.floor((d - 0.6 - i * 0.15) / 0.5) - 1)}, immediateRender: true }, ${f2(0.35 + i * 0.15)});`).join("\n")}
      tl.fromTo("#nichts-qm", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.7);
${loopKF("#nichts-qm", "{ rotation: [0, 8, 0, -8, 0], y: [0, -10, 0, -10, 0] }", 0.95, f2(d - 1.05), 0.5)}
${loopKF("#nichts-pt", "{ scaleY: [1, 0.97, 1] }", 0.3, f2(d - 0.4), 0.55)}`));
}

// ================= ABLEGER: the mother plant, the root under the ground, a sucker grows beside it from the same root (c08) =================
{
  const p = "ableger";
  const [s, d] = S(p);
  scenes.push(scene(p, "Bananen-Mutterpflanze, Wurzelstock im Boden, daneben waechst ein Ableger", s, d, "",
    `${box("ableger-gr", "ableger-stk", 115, 1224, 850, 164, GROUND("ableger-gr"), "50% 50%")}
${box("ableger-m", "ableger-stk", 140, 740, 300, 500, PLANT("ableger-m", { fruit: true }), "50% 100%")}
${box("ableger-k", "ableger-stk", 570, 1000, 150, 250, PLANT("ableger-k"), "50% 100%")}
${box("ableger-ar", "ableger-stk", 450, 1140, 120, 66, ARROW(YEL), "0% 50%")}
${SPARKS(p, [[760, 990], [560, 1060]], 46)}`,
    `${pop("#ableger-gr", 0, 0.95, 0.2)}
${pop("#ableger-m", 0, 0.85, 0.26, 0, 20)}
      ${plantSet("ableger-m")} ${plantSet("ableger-k")}
      tl.fromTo("#ableger-k", { scale: 0.1 }, { scale: 1, duration: 0.8, ease: "power2.out", immediateRender: true }, 0.35);
      tl.fromTo("#ableger-ar", { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.3);
      tl.fromTo("#ableger-gr-rz", { opacity: 0.4 }, { keyframes: { opacity: [0.4, 1, 0.8, 1] }, duration: 0.8, ease: "none", immediateRender: true }, 0.2);
${loopKF("#ableger-m", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#ableger-k", "{ rotation: [0, 2, 0, -2, 0] }", 1.15, f2(d - 1.25), 0.5)}
${loopKF("#ableger-ar", "{ x: [0, 8, 0] }", 0.6, f2(d - 0.7), 0.4)}
      tl.fromTo(["#ableger-s0", "#ableger-s1"], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 1.0);
${twinkle(p, 2, 1.0, f2(d - 1.1))}`));
}

// ================= KOPIE: the copier with a small plant on its glass spits out identical plants (c09) =================
{
  const p = "kopie";
  const [s, d] = S(p);
  const CP = [[560, 1130], [700, 1130], [840, 1130]];
  scenes.push(scene(p, "Kopierer mit Pflanze auf dem Glas spuckt identische Bananenpflanzen aus", s, d, "",
    `${box("kopie-or", "kopie-stk", 230, 924, 120, 200, PLANT("kopie-or"), "50% 100%")}
${box("kopie-cp", "kopie-stk", 110, 1036, 420, 340, COPIER("kopie-cp"), "50% 100%")}
${CP.map(([x, y], i) => box(`kopie-c${i}`, "kopie-stk", x, y, 120, 200, PLANT(`kopie-c${i}`), "50% 100%")).join("\n")}
${box("kopie-fl", "", 120, 1080, 300, 60, SV(300, 60, `<path d="${ell(150, 30, 150, 30)}" fill="#fff" opacity=".7"/>`))}`,
    `${pop("#kopie-cp", 0, 0.9, 0.22)}
${pop("#kopie-or", 0, 0.8, 0.24)}
      tl.fromTo("#kopie-cp-lb", { attr: { x: 40 } }, { attr: { x: 290 }, duration: 0.35, ease: "none", repeat: 3, yoyo: true, immediateRender: true }, 0.15);
      tl.fromTo("#kopie-fl", { opacity: 0 }, { keyframes: { opacity: [0, 0.9, 0, 0.9, 0, 0.9, 0] }, duration: 1.2, ease: "none", immediateRender: true }, 0.2);
${loopKF("#kopie-cp", "{ x: [0, 2, -2, 0], y: [0, -2, 0, 0] }", 0.15, 1.4, 0.14)}
${CP.map(([x], i) => { const at = f2(0.35 + i * 0.38); return `      tl.fromTo("#kopie-c${i}", { opacity: 0, x: ${430 - x}, y: 40, scale: 0.3 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.32, ease: "power2.out", immediateRender: true }, ${at});
      tl.to("#kopie-c${i}", { keyframes: { y: [0, -18, 0] }, duration: 0.3, ease: "none" }, ${f2(at + 0.32)});`; }).join("\n")}
${loopKF("#kopie-c0, #kopie-c1, #kopie-c2, #kopie-or", "{ rotation: [0, -2, 0, 2, 0] }", 1.5, f2(d - 1.6), 0.5)}`));
}

// ================= HAKEN: a fishing hook on a line with a bobber, swinging over water, a red "!" (c10) =================
{
  const p = "haken";
  const [s, d] = S(p);
  scenes.push(scene(p, "Angelhaken-Symbol an der Schnur mit Pose, rotes Ausrufezeichen", s, d, "",
    `${box("haken-hk", "haken-stk", 400, 780, 260, 480, HOOK(), "50% 0%")}
${box("haken-ex", "haken-stk", 740, 900, 70, 163, EXM(RED), "50% 100%")}
${box("haken-ex2", "haken-stk", 250, 960, 60, 140, EXM(RED), "50% 100%")}
${SPARKS(p, [[470, 1180], [640, 1000]], 46)}`,
    `      tl.fromTo("#haken-hk", { y: -40 }, { y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0);
${loopKF("#haken-hk", "{ rotation: [0, 6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.2)}
      ${pop("#haken-ex", 0, 0.6, 0.24)}
      ${pop("#haken-ex2", 0.05, 0.6, 0.24)}
${loopKF("#haken-ex, #haken-ex2", "{ rotation: [0, -8, 0, 8, 0] }", 0.35, f2(d - 0.45), 0.6)}
${twinkle(p, 2, 0.4, f2(d - 0.5))}`));
}

// ================= PILZ: a green comic cloud (the fungus, only symbolic) floats over three plants, all wilt at the same moment (c11) =================
{
  const p = "pilz";
  const [s, d] = S(p);
  const PX = [110, 410, 710];
  scenes.push(scene(p, "Gruenes Comic-Woelkchen ueber drei Bananenpflanzen, alle welken gleichzeitig", s, d, "",
    `${PX.map((x, i) => box(`pilz-p${i}`, "pilz-stk", x, 900, 260, 433, PLANT(`pilz-p${i}`), "50% 100%")).join("\n")}
${box("pilz-cl", "pilz-stk", 220, 680, 640, 180, PUFF(640, 180, 41, SPORE, SPORED), "50% 50%")}
${Array.from({ length: 6 }, (_, i) => box(`pilz-sp${i}`, "", 270 + i * 100, 840, 26, 26, SV(26, 26, `<path d="${circ(13, 13, 10)}" fill="${SPORE}" stroke="${K}" stroke-width="4"/>`))).join("\n")}`,
    `${PX.map((_, i) => pop(`#pilz-p${i}`, f2(i * 0.03), 0.85, 0.24, 0, 20)).join("\n")}
      ${PX.map((_, i) => plantSet(`pilz-p${i}`)).join(" ")}
      tl.fromTo("#pilz-cl", { opacity: 0, x: -120, scale: 0.7 }, { opacity: 1, x: 0, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.05);
${loopKF("#pilz-cl", "{ x: [0, 14, 0, -14, 0], y: [0, -8, 0, -8, 0] }", 0.45, f2(d - 0.55), 1.0)}
${Array.from({ length: 6 }, (_, i) => `      tl.fromTo("#pilz-sp${i}", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 60, 120, 160] }, duration: 0.7, ease: "none", repeat: 1, immediateRender: true }, ${f2(0.45 + (i % 3) * 0.1)});`).join("\n")}
      // all three wilt at the SAME moment
${PX.map((_, i) => wilt(`pilz-p${i}`, 0.95)).join("\n")}
      tl.to([${PX.map((_, i) => `"#pilz-p${i}"`).join(", ")}], { scaleY: 0.94, duration: 0.5, ease: "power2.inOut" }, 0.95);`));
}

// ================= VORG: the 1950s fruit stand with the old variety (sign "Gros Michel"); the green fungus cloud over it, the old bunch and the
// old plants next to the stand wilt (only symbolic). The new banana (Cavendish) appears only at the punchline (c12) =================
{
  const p = "vorg";
  const [s, d] = S(p);
  scenes.push(scene(p, "Retro-Obststand 1950er mit alten Bananen (Schild Gros Michel), gruenes Pilz-Woelkchen darueber, die alten Stauden welken", s, d, "",
    `${box("vorg-st", "vorg-stk", 105, 800, 450, 685, STAND(), "50% 100%")}
${box("vorg-ob", "vorg-stk", 210, 936, 240, 160, BUNCH({ old: true }), "50% 0%")}
${plate("vorg-gm", 105, 1345, 450, 120, "Gros Michel", 72)}
${box("vorg-p0", "vorg-stk", 590, 900, 230, 383, PLANT("vorg-p0", { fruit: true }), "50% 100%")}
${box("vorg-p1", "vorg-stk", 760, 960, 200, 333, PLANT("vorg-p1"), "50% 100%")}
${box("vorg-cl", "vorg-stk", 190, 722, 720, 170, PUFF(720, 170, 43, SPORE, SPORED), "50% 50%")}
${Array.from({ length: 6 }, (_, i) => box(`vorg-sp${i}`, "", 250 + i * 110, 872, 26, 26, SV(26, 26, `<path d="${circ(13, 13, 10)}" fill="${SPORE}" stroke="${K}" stroke-width="4"/>`))).join("\n")}`,
    `${pop("#vorg-st", 0, 0.92, 0.24)}
${pop("#vorg-ob", 0.05, 0.8, 0.24)}
${pop("#vorg-p0", 0, 0.85, 0.24, 0, 20)}${pop("#vorg-p1", 0.04, 0.85, 0.24, 0, 20)}
${popWhole("#vorg-gm", 0.15, -4, -2)}
      ${plantSet("vorg-p0")} ${plantSet("vorg-p1")}
      tl.fromTo("#vorg-cl", { opacity: 0, x: -100, scale: 0.75 }, { opacity: 1, x: 0, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: true }, 0.1);
${loopKF("#vorg-cl", "{ x: [0, 14, 0, -14, 0], y: [0, -8, 0, -8, 0] }", 0.5, f2(d - 0.6), 1.1)}
${Array.from({ length: 6 }, (_, i) => `      tl.fromTo("#vorg-sp${i}", { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 1, 1, 0], y: [0, 60, 120, 160] }, duration: 0.7, ease: "none", repeat: 2, immediateRender: true }, ${f2(0.5 + (i % 3) * 0.1)});`).join("\n")}
      // the old bunch and the old plants wilt at the same moment: the bunch droops and pales, the leaves hang and turn olive
${wilt("vorg-p0", 1.0)}
${wilt("vorg-p1", 1.0)}
      tl.to(["#vorg-p0", "#vorg-p1"], { scaleY: 0.94, duration: 0.5, ease: "power2.inOut" }, 1.0);
      tl.to("#vorg-ob", { rotation: 14, scaleY: 0.92, opacity: 0.55, duration: 0.6, ease: "power2.inOut" }, 1.0);
${loopKF("#vorg-st", "{ scaleY: [1, 0.99, 1] }", 0.3, f2(d - 0.4), 0.9)}
${plateOut("#vorg-gm", d)}`));
}

// ================= OMA: a grandma silhouette with a fruit basket (old bananas) on her arm (c13) =================
{
  const p = "oma";
  const [s, d] = S(p);
  scenes.push(scene(p, "Oma-Silhouette (ohne Gesicht) mit Obstkorb voller alter Bananen", s, d, "",
    `${box("oma-o", "oma-stk", 250, 700, 300, 700, OMA("oma-o"), "50% 100%")}
${box("oma-bk", "oma-stk", 500, 1050, 320, 260, BASKET(), "50% 0%")}
${SPARKS(p, [[200, 900], [860, 1010], [450, 1340]], 46)}`,
    `${pop("#oma-o", 0, 0.9, 0.26, 0, 24)}
${pop("#oma-bk", 0.05, 0.8, 0.24)}
${loopKF("#oma-o", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 1.2)}
${loopKF("#oma-bk", "{ rotation: [0, 4, 0, -4, 0] }", 0.3, f2(d - 0.4), 1.2)}
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= POINTE: the old banana (Gros Michel) and the new one (Cavendish) side by side, an arrow (c14) =================
{
  const p = "pointe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Alte Banane Gros Michel neben neuer Banane Cavendish, Pfeil dazwischen", s, d, "",
    `${box("pointe-g0", "", 110, 640, 420, 420, GLOWR(210, YEL, "pointe-g0g"))}
${box("pointe-g1", "", 560, 640, 420, 420, GLOWR(210, "#fff", "pointe-g1g"))}
${box("pointe-ob", "pointe-stk", 205, 640, 220, 440, BANUP({ old: true }), "50% 100%")}
${box("pointe-nb", "pointe-stk", 675, 670, 190, 380, BANUP(), "50% 100%")}
${box("pointe-ar", "pointe-stk", 445, 810, 170, 94, ARROW(RED), "0% 50%")}
${plate("pointe-gm", 100, 1120, 450, 120, "Gros Michel", 72)}
${plate("pointe-cv", 592, 1120, 380, 120, "Cavendish", 72)}`,
    `${pop("#pointe-ob", 0, 0.6, 0.26, -8, 30)}
${pop("#pointe-nb", 0.08, 0.6, 0.26, 8, 30)}
      tl.fromTo("#pointe-ar", { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.22, ease: "power2.out", immediateRender: true }, 0.2);
${popWhole("#pointe-gm", 0.25, -4, -2)}${popWhole("#pointe-cv", 0.3, 4, 2)}
      gsap.set(["#pointe-g0g", "#pointe-g1g"], { svgOrigin: "210 210" });
      tl.fromTo(["#pointe-g0", "#pointe-g1"], { opacity: 0, scale: 0.4 }, { opacity: 0.9, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo(["#pointe-g0g", "#pointe-g1g"], { rotation: 0 }, { rotation: 45, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0.05);
      tl.to(["#pointe-ob", "#pointe-nb"], { keyframes: { rotation: [0, -6, 5, -3, 0] }, duration: 0.5, ease: "none" }, 0.3);
${loopKF("#pointe-ob, #pointe-nb", "{ y: [0, -10, 0] }", 0.85, f2(d - 0.95), 0.6)}
${loopKF("#pointe-ar", "{ x: [0, 10, 0] }", 0.45, f2(d - 0.55), 0.45)}
${plateOut("#pointe-gm", d)}${plateOut("#pointe-cv", d)}`));
}

// ================= STIMMT ("FAST WAHR!"): a balance that tips almost fully to the check-mark side (c15) =================
// viewBox 600 x 520: post and foot, beam <p>-bm (pivot 300 120), pans hang from the beam ends: <p>-pl (check side, left) and <p>-pr (red cross)
const BALANCE = (p) => SV(600, 520, `<path d="M220 500 H380 V470 Q300 440 220 470 Z" fill="${GOLDB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M286 130 H314 V475 H286 Z" fill="${GOLDB}" stroke="${K}" stroke-width="8"/>
  <g id="${p}-bm"><path d="${rr(50, 108, 500, 26, 13)}" fill="${GOLDB}" stroke="${K}" stroke-width="8"/></g>
  <path d="${circ(300, 120, 20)}" fill="${GOLDD}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-pl"><path d="M70 122 L30 250 M70 122 L110 250" stroke="${K}" stroke-width="6"/><path d="M10 250 H130 Q120 290 70 290 Q20 290 10 250 Z" fill="${GOLDB}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <g transform="translate(20 140) scale(0.27)">${inner(CHECK())}</g></g>
  <g id="${p}-pr"><path d="M530 122 L490 250 M530 122 L570 250" stroke="${K}" stroke-width="6"/><path d="M470 250 H590 Q580 290 530 290 Q480 290 470 250 Z" fill="${GOLDB}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="${circ(530, 210, 34)}" fill="${RED}" stroke="${K}" stroke-width="7"/><path d="M514 194 L546 226 M546 194 L514 226" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`);
{
  const p = "stimmt";
  const [s, d] = S(p);
  const TILT = 16, BL = 230, dy = f1(BL * Math.sin((TILT * Math.PI) / 180)), dx = f1(BL - BL * Math.cos((TILT * Math.PI) / 180));
  scenes.push(scene(p, "Waage: fast ganz auf der Seite des gruenen Hakens, auf der anderen Seite ein kleines rotes Kreuz", s, d, "",
    `${box("stimmt-gl", "", 290, 700, 500, 500, GLOWR(250, "#fff", "stimmt-glg"))}
${box("stimmt-ba", "stimmt-stk", 240, 760, 600, 520, BALANCE("stimmt-ba"), "50% 100%")}
${SPARKS(p, [[200, 820], [880, 830], [180, 1150]], 50)}`,
    `      gsap.set("#stimmt-ba-bm", { svgOrigin: "300 121" });
${pop("#stimmt-ba", 0, 0.8, 0.24)}
      gsap.set("#stimmt-glg", { svgOrigin: "250 250" });
      tl.fromTo("#stimmt-gl", { opacity: 0.4, scale: 0.8 }, { opacity: 0.7, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.05);
      tl.fromTo("#stimmt-glg", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0.05);
      // the beam tips ALMOST fully to the check side (left down), wobbles, stays a little short of the end
      tl.fromTo("#stimmt-ba-bm", { rotation: 0 }, { keyframes: { rotation: [0, ${-TILT - 4}, ${-TILT + 3}, ${-TILT - 1}, ${-TILT}] }, duration: 0.8, ease: "none", immediateRender: true }, 0.2);
      tl.fromTo("#stimmt-ba-pl", { x: 0, y: 0 }, { keyframes: { x: [0, ${dx}, ${dx}, ${dx}, ${dx}], y: [0, ${f1(dy * 1.25)}, ${f1(dy * 0.82)}, ${f1(dy * 1.06)}, ${dy}] }, duration: 0.8, ease: "none", immediateRender: true }, 0.2);
      tl.fromTo("#stimmt-ba-pr", { x: 0, y: 0 }, { keyframes: { x: [0, ${-dx}, ${-dx}, ${-dx}, ${-dx}], y: [0, ${f1(-dy * 1.25)}, ${f1(-dy * 0.82)}, ${f1(-dy * 1.06)}, ${-dy}] }, duration: 0.8, ease: "none", immediateRender: true }, 0.2);
${loopKF("#stimmt-ba-bm", `{ rotation: [${-TILT}, ${-TILT + 1.5}, ${-TILT}] }`, 1.0, f2(d - 1.1), 0.45)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= FRAGE: two bananas (the known one and a new variety) with "?", a comment bubble; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-b0`, `#${hp}-b1`, `#${hp}-b2`, `#${hp}-e0`, `#${hp}-e1`, `#${hp}-qm`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-bb", "#frage-q0", "#frage-q1", "#frage-s0", "#frage-s1", "#frage-b0", "#frage-b1"];
  scenes.push(scene(p, "Zwei Bananen (bekannte und neue Sorte) mit Fragezeichen, Kommentar-Blase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-b0", "frage-stk", 170, 930, 170, 340, BANUP(), "50% 100%")}
${box("frage-b1", "frage-stk", 420, 930, 170, 340, BANUP({ tilt: 8 }), "50% 100%")}
${box("frage-q0", "frage-stk", 205, 785, 100, 140, QM(), "50% 100%")}
${box("frage-q1", "frage-stk", 455, 785, 100, 140, QM(), "50% 100%")}
${box("frage-bb", "frage-stk", 680, 900, 260, 208, BUBBLE(), "20% 100%")}
${SPARKS(p, [[140, 1310], [640, 1290]], 50)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-b0", 0, 0.7, 0.25, -6, 24)}${pop("#frage-b1", 0.08, 0.7, 0.25, 6, 24)}
      tl.fromTo(["#frage-q0", "#frage-q1"], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.25);
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.65, f2(LOOP - 0.85), 1.0)}
${loopKF("#frage-q0, #frage-q1", "{ rotation: [0, 8, 0, -8, 0] }", 0.5, f2(LOOP - 0.6), 0.9)}
${loopKF("#frage-b0, #frage-b1", "{ rotation: [0, -3, 0, 3, 0], y: [0, -10, 0, -10, 0] }", 0.35, f2(LOOP - 0.45), 1.1)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the bubble, the "?" and the sparkles fade with the text in the last 3 frames; the bananas stay full, the hook picture replaces them in the loop frame
      tl.to([${own.filter((x) => !x.includes("-b0") && !x.includes("-b1")).map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set(["#frage-b0", "#frage-b1"], { opacity: 0 }, ${LOOP});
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
const HOOKW = ["#MYTHOS-CHECK", "/", "Alle", "Bananen", "/", "sind", "*KLONE?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Schau", "mal", "/", "in", "den", "/", "*SUPERMARKT."] },
  { id: "c03", words: ["Fast", "alle", "sind", "/", "*EINE", "*SORTE."] },
  { id: "c04", words: ["Ihr", "Name:", "/", "*CAVENDISH."] },
  { id: "c05", words: ["Und", "die", "Kerne?"] },
  { id: "c06", words: ["Nur", "winzige", "/", "*PÜNKTCHEN."] },
  { id: "c07", words: ["Daraus", "wächst", "/", "*NICHTS."] },
  { id: "c08", words: ["Also:", "neue", "/", "Pflanzen", "aus", "/", "*ABLEGERN."] },
  { id: "c09", words: ["Jede", "ist", "eine", "/", "*KOPIE."] },
  { id: "c10", words: ["Das", "hat", "einen", "/", "*HAKEN."] },
  { id: "c11", words: ["Ein", "Pilz", "erwischt", "/", "*ALLE", "gleich."] },
  { id: "c12", words: ["So", "ging", "es", "/", "schon", "ihrer", "/", "*{122}VORGÄNGERIN!"] },
  { id: "c13", words: ["Die", "Banane", "/", "deiner", "Oma", "/", "war", "eine\u00A0…"] },
  { id: "c14", words: ["!ANDERE!"], shake: "y" },
  { id: "c15", words: ["Mythos?", "/", "*FAST", "*WAHR!"] },
  { id: "c16", words: ["Würdest", "*DU", "eine", "/", "neue", "Sorte", "/", "*PROBIEREN?"], fadeEnd: true },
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
// ================= backgrounds (eleven looks, switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// H deep blue with soft rays and a few stars at the very top (hook, frage, loop); M supermarket (ceiling lamps at the very top, tiled floor
// from y 1420); L kitchen (wall tiles low, counter); G windowsill (window frame at the very top, table); P plantation (sun in the top corner,
// hills and ground low); O office (baseboard, floor); W water (waves low); Q gloomy plantation (grey-green); R 1950s (diamond border at the
// very top, red-cream checker floor); Z purple rays (punchline); K green rays (check mark) =================
{
  const R = mulberry32(4141);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  const checker = (y0, a, b, s = 90) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${a}"/>` + Array.from({ length: Math.ceil(1080 / s) * Math.ceil((1920 - y0) / s) }, (_, i) => { const c = i % Math.ceil(1080 / s), r = Math.floor(i / Math.ceil(1080 / s)); return (c + r) % 2 ? `<path d="M${c * s} ${y0 + r * s} h${s} v${s} h-${s} Z" fill="${b}"/>` : ""; }).join("");
  const lamps = [140, 540, 940].map((x) => `<path d="M${x - 110} 0 H${x + 110} V40 Q${x} 70 ${x - 110} 40 Z" fill="#DDEFEA" opacity=".55"/><path d="M${x - 90} 40 H${x + 90}" stroke="#fff" stroke-width="10" opacity=".5"/>`).join("");
  const tiles = (y0, y1, line) => Array.from({ length: Math.floor((y1 - y0) / 80) + 1 }, (_, i) => `<path d="M0 ${y0 + i * 80} H1080" stroke="${line}" stroke-width="4"/>`).join("") + Array.from({ length: 14 }, (_, i) => `<path d="M${i * 80} ${y0} V${y1}" stroke="${line}" stroke-width="4"/>`).join("");
  const hills = (y, c1, c2) => `<path d="M0 ${y + 40} Q180 ${y - 60} 380 ${y + 20} Q560 ${y - 80} 760 ${y + 10} Q920 ${y - 50} 1080 ${y + 20} V1920 H0 Z" fill="${c1}"/><path d="M0 ${y + 140} Q270 ${y + 60} 540 ${y + 130} Q810 ${y + 70} 1080 ${y + 130} V1920 H0 Z" fill="${c2}"/>`;
  const waves = (y0) => Array.from({ length: 6 }, (_, i) => { const y = y0 + i * 110; let d = `M0 ${y}`; for (let x = 0; x < 1080; x += 120) d += ` Q${x + 30} ${y - 22} ${x + 60} ${y} Q${x + 90} ${y + 22} ${x + 120} ${y}`; return `<path d="${d}" fill="none" stroke="#9FD8FF" stroke-width="6" opacity="${(0.32 - i * 0.04).toFixed(2)}"/>`; }).join("");
  const diamonds = Array.from({ length: 12 }, (_, i) => `<path d="M${i * 96 + 48} 150 L${i * 96 + 96} 200 L${i * 96 + 48} 250 L${i * 96} 200 Z" fill="${CREAM}" opacity=".3"/>`).join("");
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}`],
    m: [`linear-gradient(180deg, #1E4E54 0%, #24606A 60%, #2C6E76 100%)`, `${lamps}<path d="M0 1414 H1080 V1428 H0 Z" fill="#163C42"/>${checker(1428, "#EADFC4", "#2E8A8E")}`],
    l: [`linear-gradient(180deg, #23384E 0%, #2A4660 100%)`, `${tiles(1080, 1400, "#34587A")}<path d="M0 1400 H1080 V1440 H0 Z" fill="#C8A47A"/><path d="M0 1440 H1080 V1920 H0 Z" fill="#7A5A3E"/>`],
    g: [`linear-gradient(180deg, #4A3A30 0%, #5A463A 100%)`, `<path d="M120 0 V230 H960 V0" fill="#7FB2D8" opacity=".5"/><path d="M120 0 V230 H960 V0 M540 0 V230" fill="none" stroke="#E8DCC8" stroke-width="18" opacity=".7"/><path d="M0 1400 H1080 V1440 H0 Z" fill="${WOODL}"/><path d="M0 1440 H1080 V1920 H0 Z" fill="${WOOD}"/>`],
    p: [`linear-gradient(180deg, #2A6AAE 0%, #4A8ACA 55%, #8AC0E0 100%)`, `<path d="${circ(1000, 110, 90)}" fill="#FFE27A" opacity=".85"/>${hills(1200, "#3E8E4A", "#2E7A3C")}`],
    o: [`linear-gradient(180deg, #34385A 0%, #3E4468 100%)`, `<path d="M0 1380 H1080 V1410 H0 Z" fill="#5A6088"/><path d="M0 1410 H1080 V1920 H0 Z" fill="#262A44"/>`],
    w: [`linear-gradient(180deg, #123A66 0%, #1A4E80 55%, #22689A 100%)`, `${waves(1300)}`],
    q: [`linear-gradient(180deg, #3A4A48 0%, #4A5C56 60%, #5A6A5E 100%)`, `${hills(1240, "#3E5A40", "#2E4832")}`],
    r: [`linear-gradient(180deg, #1E5A5E 0%, #246A6C 100%)`, `${diamonds}${checker(1400, "#E8DCC0", "#C8453C", 96)}`],
    z: [`radial-gradient(ellipse 70% 50% at 50% 45%, #5A2E84 0%, #42206A 60%, #2E164E 100%)`, `${rays(0.07, 1950)}`],
    k: [`radial-gradient(ellipse 70% 50% at 50% 45%, #1E7A4A 0%, #16603A 60%, #0E4428 100%)`, `${rays(0.07, 1950)}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["m", "c02", "c05"], ["l", "c05", "c07"], ["g", "c07", "c08"], ["p", "c08", "c09"], ["o", "c09", "c10"], ["w", "c10", "c11"], ["q", "c11", "c12"],
    ["r", "c12", "c14"], ["z", "c14", "c15"], ["k", "c15", "c16"]];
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
      gsap.set([${sw.map(([k]) => `"#bg-${k}"`).join(", ")}], { opacity: 0 });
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
// ---------- Klotz gag (Folge 41): the banana he peels, two clone mini bananas behind him ----------
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const PEEL_T = f2(C.c08[0] + 0.3);   // "neue Pflanzen aus ABLEGERN": his visible left hand brings a banana up beside him and peels it
const MINI_T = f2(C.c09[0] + 0.35);  // "Jede ist eine KOPIE.": two identical mini bananas with Klotz eyes pop up BEHIND him (left and right)
const DROP_T = f2(C.c16[0] + 1.25);  // before the loop: the banana with its peel drops out of the picture (left of his feet), the minis sink behind him
const SOFT_T = f2(LOOPK - 0.5);      // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[PEEL_T, f2(DROP_T + 0.5)]], R: [] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "wow"], [C.c04[0], "impressed"], [C.c05[0], "curious"], [C.c06[0], "stare"], [C.c07[0], "worried"],
  [C.c08[0], "impressed"], [f2(PEEL_T + 0.55), "peel"], [f2(PEEL_T + 1.3), "happy"], [C.c09[0], "wow"], [f2(MINI_T + 0.35), "happy"], [C.c10[0], "worried"],
  [C.c11[0], "shock"], [C.c12[0], "surprised"], [C.c13[0], "happy"], [C.c14[0], "peel"], [f2(C.c14[0] + 0.9), "wow"], [C.c15[0], "happy"], [C.c16[0], "curious"],
  [DROP_T, "down"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the held banana: viewBox 100 x 220 drawn at 0.8 (80 x 176 px); the hand holds it at its bottom (viewBox 50, 200 = box px 40, 160)
const HB = [-50, 172], HB2 = [-50, 162];
const BANB = { w: 80, h: 176 }; BANB.l = f1(HB[0] * U - 40); BANB.t = f1(HB[1] * U - 160);
// the minis: viewBox 110 x 220 drawn at 0.6 (66 x 132 px), behind his top corners (eyes above his head line)
const MINB = { w: 66, h: 132, t: -62, lL: -12, lR: 196 };
let gag = "";
{
  EXEMPT["k-ban"] = [[PEEL_T, f2(DROP_T + 1.0)]];
  for (const id of ["k-mL", "k-mR"]) EXEMPT[id] = [[MINI_T, f2(DROP_T + 1.0)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-m1", "#k-m2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-g2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const H0 = handAt("L", moodAt(PEEL_T - 0.01).aL, 1), HE = handAt("L", moodAt(DROP_T + 0.6).aL, 1);
  const flip = (i, t) => `      tl.fromTo("#k-ban-f${i}", { scaleY: -1 }, { scaleY: 1, duration: 0.16, ease: "power2.in", immediateRender: false }, ${t});
${mv(HB, HB2, f2(t - 0.06), 0.08, "power2.out")}${mv(HB2, HB, f2(t + 0.02), 0.12)}      tl.to("#k-ban", { keyframes: { y: [0, ${f1((HB2[1] - HB[1]) * U)}, 0], rotation: [0, ${i === 1 ? 6 : -6}, 0] }, duration: 0.2, ease: "none" }, ${f2(t - 0.06)});
`;
  gag += `      // (${PEEL_T}) his left hand (front arm copy) comes out beside him, the banana appears IN the hand and he peels it strip by strip
      tl.set("#k-armL", { opacity: 0 }, ${PEEL_T}); tl.set("#k-afL2", { opacity: 1 }, ${PEEL_T});
${mv(H0, HB, PEEL_T, 0.3)}      tl.set("#k-ban", { opacity: 1 }, ${f2(PEEL_T + 0.3)});
      tl.fromTo("#k-ban", { scale: 0.6 }, { scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, ${f2(PEEL_T + 0.3)});
      tl.set("#k-ban-cv", { opacity: 0 }, ${f2(PEEL_T + 0.6)});
${flip(0, f2(PEEL_T + 0.6))}${flip(1, f2(PEEL_T + 0.85))}${flip(2, f2(PEEL_T + 1.1))}      // (${MINI_T}) KOPIE: two identical mini bananas pop up behind his head, left and right
      tl.fromTo("#k-mL", { opacity: 0, y: 60, scale: 0.5 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(1.8)", immediateRender: false }, ${MINI_T});
      tl.fromTo("#k-mR", { opacity: 0, y: 60, scale: 0.5 }, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(1.8)", immediateRender: false }, ${f2(MINI_T + 0.12)});
      tl.to(["#k-mL", "#k-mR"], { keyframes: { rotation: [0, -6, 0, 6, 0] }, duration: 1.2, ease: "sine.inOut", repeat: ${Math.floor((DROP_T - MINI_T - 0.5) / 1.2) - 1} }, ${f2(MINI_T + 0.4)});
      // (${DROP_T}) the hand lets go: the banana with its peel drops straight down out of the picture (left of his feet, never in front of them)
      tl.to("#k-ban", { y: 620, rotation: -25, duration: 0.55, ease: "power2.in" }, ${DROP_T});
      tl.set("#k-ban", { opacity: 0 }, ${f2(DROP_T + 0.56)});
${mv(HB, HE, f2(DROP_T + 0.1), 0.3)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(DROP_T + 0.42)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(DROP_T + 0.6).aL} }, ${f2(DROP_T + 0.42)});
      // the minis hop and then sink BEHIND him (towards his middle, smaller; clipped at his feet line)
      tl.to("#k-mL", { keyframes: { y: [0, -24, 330], x: [0, 0, 100], scale: [1, 1, 0.5] }, duration: 0.75, ease: "power1.in" }, ${f2(DROP_T + 0.15)});
      tl.to("#k-mR", { keyframes: { y: [0, -24, 330], x: [0, 0, -100], scale: [1, 1, 0.5] }, duration: 0.75, ease: "power1.in" }, ${f2(DROP_T + 0.25)});
      tl.set(["#k-mL", "#k-mR"], { opacity: 0 }, ${f2(DROP_T + 1.0)});
`;
}
export const KLOTZ_INFO = { PEEL_T, MINI_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-ban", "#k-mL", "#k-mR"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afL2", { opacity: 0 });
      gsap.set(["#k-ban-f0", "#k-ban-f1", "#k-ban-f2"], { svgOrigin: "50 112", scaleY: -1 }); gsap.set("#k-ban-cv", { opacity: 1 }); gsap.set("#k-ban", { transformOrigin: "50% 91%" }); gsap.set(["#k-mL", "#k-mR"], { transformOrigin: "50% 100%" });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set(["#k-ban-f0", "#k-ban-f1", "#k-ban-f2"], { scaleY: -1 }, ${LOOPK}); tl.set("#k-ban-cv", { opacity: 1 }, ${LOOPK});
      tl.set("#k-afL2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his left arm for the banana gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched);
// drawn over everything, so the hand that holds the banana stays visible
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afL2"><line id="k-m1" x1="48" y1="190" x2="48" y2="270" stroke="#7A2E00" stroke-width="46" stroke-linecap="round"/><line id="k-m2" x1="48" y1="190" x2="48" y2="270" stroke="#F06A0C" stroke-width="34" stroke-linecap="round"/>
    <circle id="k-g2" cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the banana: in front of him but only BESIDE him (left of his body, beside his head; never in front of his face); the hand is drawn over it
const banFront = `      <div id="k-ban" class="k-prop" style="left:${BANB.l}px;top:${BANB.t}px;width:${BANB.w}px;height:${BANB.h}px;">${HELDB("k-ban")}</div>`;
// the minis sit BEHIND his body in a clip box that ends at his feet line (body y 250): when they sink they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: 660, h: f1(400 + 250 * U) };
const miniBack = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
${["L", "R"].map((s) => `        <div id="k-m${s}" class="k-prop" style="left:${f1(MINB["l" + s] - CLIPB.l)}px;top:${f1(MINB.t - CLIPB.t)}px;width:${MINB.w}px;height:${MINB.h}px;">${MINIB("k-m" + s + "i")}</div>`).join("\n")}
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the minis BEHIND his body,
       the banana beside him on the left, the front arm copy (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-ban, #k-mL, #k-mR { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${miniBack}
      <div id="k-body">
${klotzSvg}
      </div>
${banFront}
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
  [0.0, "pop1", 0.2], [0.3, "boing", 0.12], [0.4, "twinkle", 0.08], [0.7, "clone", 0.1], [1.6, "hmm", 0.08],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "plop", 0.1], [c("c02") + 0.2, "plop", 0.09], [c("c02") + 0.5, "shine", 0.07],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [c("c03") + 0.4, "glow", 0.12], [c("c03") + 0.6, "pop2", 0.12],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "pop2", 0.14], [c("c04") + 0.2, "swing", 0.1], [c("c04") + 0.4, "sparkle", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.05, "slide", 0.1], [c("c05") + 0.3, "hmm", 0.09],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.14], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [c("c06") + 0.25 + i * 0.06, "tick", 0.05]), [c("c06") + 0.8, "nope", 0.12],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.14], [c("c07") + 0.4, "drip", 0.1], [c("c07") + 0.9, "drip", 0.09], [c("c07") + 1.4, "drip", 0.08], [c("c07") + 0.7, "hmm", 0.08],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "pop2", 0.14], [c("c08") + 0.35, "grow", 0.1], [PEEL_T + 0.3, "pop1", 0.1], [PEEL_T + 0.6, "peelb", 0.12], [PEEL_T + 0.85, "peelb", 0.11], [PEEL_T + 1.1, "peelb", 0.11],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09") + 0.1, "copier", 0.12], [c("c09") + 0.35, "pop2", 0.1], [c("c09") + 0.73, "pop2", 0.1], [c("c09") + 1.11, "pop2", 0.1], [MINI_T, "clone", 0.12], [MINI_T + 0.12, "boing", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "reel", 0.12], [c("c10") + 0.45, "alarm", 0.06], [c("c10") + 0.6, "pop2", 0.1],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11") + 0.05, "poof", 0.12], [c("c11") + 0.95, "wilt", 0.12], [c("c11") + 1.2, "sigh", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.14], [c("c12") + 0.1, "poof", 0.11], [c("c12") + 1.0, "wilt", 0.11], [c("c12") + 1.3, "sigh", 0.07],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13"), "pop2", 0.14], [c("c13") + 0.3, "windchime", 0.08], [c("c13") + 1.4, "giggle", 0.06],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.18], [c("c14") + 0.05, "tada", 0.12], [c("c14") + 0.3, "boing", 0.1], [c("c14") + 0.4, "sparkle", 0.08],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "ding", 0.14], [c("c15") + 0.1, "chime", 0.07], [c("c15") + 0.2, "slide", 0.1], [c("c15") + 0.45, "boing", 0.07], [c("c15") + 0.9, "tick", 0.06],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.16], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [DROP_T, "fall", 0.08], [DROP_T + 0.2, "boing", 0.08],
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
