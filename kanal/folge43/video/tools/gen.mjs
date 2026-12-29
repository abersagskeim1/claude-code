// Generator for Folge 43 "Der Kartoffel-Trick des Alten Fritz" (Staffel 5, Mythos-Check): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-42 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole and leave (>= 6 frames) before the next caption,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is visible in
// its first frame, the first word of every caption comes ~2 frames before its cut, the old one (and every plate) is gone just before.
// New in Folge 43 (all own flat drawings): Prussian farmland with a post windmill, a potato field with white-lilac blossoms, the king ONLY as
// a silhouette (tricorn, cane; no portrait, no copy of any painting), a parchment decree "Befehl" with a plain wax seal (potato blossom, no
// coat of arms), sceptical farmer silhouettes (arms crossed, a pitchfork only as a tool), guard silhouettes with tricorns (hands behind their
// backs, no weapons), a potato shining like a gem, a moonlit night with a sneaking figure and a sack, an empty file with a magnifying glass,
// a split ECHT/LEGENDE picture, a palace garden, a plain friendly grave slab with potatoes and flowers (no crosses, no skulls), a balance,
// chips, mash and a jacket potato. No flags, no eagles, no coats of arms. People only as silhouettes.
// Klotz gag: he juggles a potato in his visible left hand; at "LEGENDE" it falls behind his back; at the punchline he holds a potato up like a
// trophy; before the loop it rolls behind him out of the picture (never in front of his face or feet).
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
const SIL = "#262E5C", SILD = "#1A2046", SILL = "#4A5590";                                   // people: silhouettes only
const POT = "#D9A35B", POTD = "#A8723A", POTL = "#F4CF94", POTE = "#8A5A2A";                        // potatoes
const LEAF = "#3FAE5A", LEAFD = "#22783A", LEAFL = "#6FD07E", BLOS = "#F6F0FF", BLOSD = "#C8B4F0", BLOSC = "#FFD23F"; // plants, blossoms
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18", PAPER = "#F6EEDC", PAPERD = "#D8CBAE";
const PARCH = "#F4E2B8", PARCHD = "#D9BE84", PARCHL = "#FFF3D6", WAX = "#D2343A", WAXD = "#8E1A22", WAXL = "#F0646A";
const SOIL = "#8A5A34", SOILD = "#6A4224", SOILL = "#A87048";
const VEL = "#8E2A5E", VELD = "#5E1A3E", VELL = "#B8467E", GOLDB = "#F2C14E", GOLDD = "#B8862A", GOLDL = "#FFE08A";
const STONE = "#B9B2A4", STONED = "#8A8476", STONEL = "#D9D3C6";
const WALLY = "#F2D27A", WALLYD = "#C8A24E", DOME = "#5FAE8E", DOMED = "#3E8A6C", WINW = "#FFFFFF";
const GREY = "#AEB6C8", GREYD = "#727C94", SACK = "#C9A46A", SACKD = "#9A7844";
const GREEN = "#3FD17A", GREEND = "#22A055", BLUE = "#5BC8FF", PINK = "#FF6FA8", ORANGE = "#FF9A2E";
const GRASS = "#5BB65A", GRASSD = "#3A8E44", HEDGE = "#2E8A4A", HEDGED = "#1E6A36", GRAVEL = "#E6D3A8", GRAVELD = "#C8B07E";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.7], ["c02", 2.1], ["c03", 2.4], ["c04", 2.7], ["c05", 2.3], ["c06", 2.7], ["c07", 2.3], ["c08", 2.3], ["c09", 2.3],
  ["c10", 1.9], ["c11", 2.1], ["c12", 2.7], ["c13", 1.6], ["c14", 2.4], ["c15", 2.1], ["c16", 2.8], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, fritz: C.c02, regen: C.c03, befehl: C.c04, bauern: C.c05, trick: C.c06, wache: C.c07, wert: C.c08, nacht: C.c09,
  genial: C.c10, akte: C.c11, split: C.c12, garten: C.c13, grab: C.c14, waage: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 43, the potato trick of Old Fritz) =================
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


const sealPath = (cx, cy, r) => { let d = ""; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, rr2 = r + r * 0.09 * Math.cos(12 * a); d += `${i ? "L" : "M"}${f1(cx + rr2 * Math.cos(a))} ${f1(cy + rr2 * Math.sin(a))} `; } return d + "Z"; };
const starPath = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
// ---------- potatoes: a soft lumpy blob with eyes and a highlight; viewBox 120 x 90. o.gold: shining like a gem (facets, white glints) ----------
const blob = (cx, cy, rx, ry, seed, amp = 0.08, n = 10) => { const R = mulberry32(seed); const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, k = 1 + (R() - 0.5) * 2 * amp; return [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]; });
  let d = `M${f1((pts[0][0] + pts[n - 1][0]) / 2)} ${f1((pts[0][1] + pts[n - 1][1]) / 2)}`;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; d += ` Q${f1(p[0])} ${f1(p[1])} ${f1((p[0] + q[0]) / 2)} ${f1((p[1] + q[1]) / 2)}`; } return d + " Z"; };
const POTATO = (seed = 1, o = {}) => SV(120, 90, `<path d="${blob(60, 45, 52, 36, seed)}" fill="${o.gold ? GOLDB : POT}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${blob(68, 55, 34, 18, seed + 7, 0.05)}" fill="${o.gold ? GOLDD : POTD}" opacity=".35"/>
  ${o.gold ? `<path d="M60 45 L22 34 M60 45 L44 14 M60 45 L84 14 M60 45 L104 38 M60 45 L96 70 M60 45 L56 80 M60 45 L20 62" stroke="${GOLDL}" stroke-width="3" opacity=".9"/>
  <path d="${starPath(36, 28, 9)}" fill="#fff"/><path d="${starPath(88, 58, 6)}" fill="#fff"/>` : `<path d="M38 52 q5 -4 10 0 M72 32 q5 -4 10 0 M80 62 q4 -3 8 0" fill="none" stroke="${POTE}" stroke-width="4" stroke-linecap="round"/>`}
  <path d="M28 32 Q40 18 58 17" stroke="${o.gold ? "#fff" : POTL}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`);
// ---------- a potato plant: leaves, white-lilac blossoms (group <p>-bl) on a soil mound; viewBox 160 x 200 ----------
const leaf = (x, y, ang, len, col = LEAF) => `<path d="M0 0 Q${len / 2} ${-len * 0.36} ${len} 0 Q${len / 2} ${len * 0.36} 0 0 Z" transform="translate(${x} ${y}) rotate(${ang})" fill="${col}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M4 0 H${len - 8}" transform="translate(${x} ${y}) rotate(${ang})" stroke="${LEAFD}" stroke-width="3"/>`;
const flower = (x, y, r, col = BLOS) => Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `<path d="${circ(x + r * 0.9 * Math.cos(a), y + r * 0.9 * Math.sin(a), r * 0.62)}" fill="${col}" stroke="${K}" stroke-width="3"/>`; }).join("") + `<path d="${circ(x, y, r * 0.42)}" fill="${BLOSC}" stroke="${K}" stroke-width="2.5"/>`;
const PLANT = (p, o = {}) => SV(160, 200, `<path d="${ell(80, 190, 74, 16)}" fill="${o.night ? "#3A2A44" : SOILL}" stroke="${K}" stroke-width="5"/>
  ${outl("M80 188 Q76 140 60 96 M80 188 Q86 130 108 88 M80 188 Q80 120 82 62", o.night ? "#2E5A44" : LEAFD, 5, 6)}
  ${[[60, 150, 200, 54], [96, 140, -20, 54], [50, 112, 220, 50], [104, 104, -40, 50], [70, 78, 240, 46], [92, 70, -60, 46], [36, 132, 180, 40], [122, 126, 0, 40]].map(([x, y, a, l], i) => leaf(x, y, a, l, o.night ? (i % 2 ? "#2E6A4A" : "#3A7A58") : (i % 3 === 0 ? LEAFL : LEAF))).join("")}
  <g id="${p}-bl">${o.flowers === false ? "" : [[60, 58, 13], [84, 40, 14], [108, 62, 12], [124, 92, 10]].map(([x, y, r], i) => flower(x, y, r, o.night ? "#B8B0D8" : (i % 2 ? BLOSD : BLOS))).join("")}</g>`);
// ---------- people (silhouettes only, small cartoon eyes where a face needs a look) ----------
// the king: ONLY a silhouette facing right, tricorn hat, a long coat, riding boots, a crook-handled cane; viewBox 300 x 600, feet at the bottom
const KINGSV = (p) => SV(300, 600, `<g id="${p}-cn">${outl("M236 338 Q232 304 256 304 Q280 306 274 332", WOODD, 10, 8)}${outl("M268 334 L280 594", WOODD, 10, 8)}</g>
  <path d="${rr(106, 430, 42, 160, 14)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="M96 594 Q98 572 130 572 Q150 574 152 594 Z" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>
  <path d="${rr(150, 430, 42, 160, 14)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/><path d="M146 594 Q148 572 182 572 Q206 576 208 594 Z" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  <path d="M88 300 Q60 380 54 450 Q80 466 108 458 Z" fill="${SILD}" stroke="${SILL}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M118 170 Q160 150 200 176 Q222 236 214 300 Q238 372 244 452 Q196 470 150 462 Q110 470 70 452 Q76 372 100 300 Q90 234 118 170 Z" fill="${SIL}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M206 190 Q194 300 204 452" fill="none" stroke="${SILL}" stroke-width="5"/>${[226, 262, 298, 334].map((y) => `<path d="${circ(200, y, 5)}" fill="${SILL}"/>`).join("")}
  ${outl("M184 196 Q206 262 238 326", SIL, 30, 10)}<path d="${circ(240, 330, 17)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  <path d="M120 140 Q110 164 104 176" stroke="${SILL}" stroke-width="10" stroke-linecap="round"/><path d="M98 168 l-12 -10 l2 22 z M98 168 l-14 10 l14 6 z" fill="${SILD}" stroke="${SILL}" stroke-width="3"/>
  <path d="M124 128 Q122 92 160 90 Q192 92 194 120 L204 132 L194 138 Q196 160 172 166 Q130 168 124 128 Z" fill="${SIL}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M100 104 Q110 62 160 62 Q208 62 220 102 Q190 92 160 94 Q128 92 100 104 Z" fill="${SILD}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M74 110 Q92 84 124 92 Q160 80 196 90 Q230 84 250 110 Q218 116 160 114 Q104 116 74 110 Z" fill="${SIL}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M82 108 Q160 98 242 108" fill="none" stroke="${GOLDD}" stroke-width="4" opacity=".7"/>`);
// a guard: tricorn, coat, cross belts, hands behind his back (NO weapon); eyes look o.look; viewBox 220 x 560
const GUARDSV = (p, o = {}) => { const [lx, ly] = o.look || [0, 0];
  return SV(220, 560, `<path d="${rr(70, 400, 34, 140, 10)} ${rr(116, 400, 34, 140, 10)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>
  <path d="${ell(84, 548, 30, 10)} ${ell(136, 548, 30, 10)}" fill="${SILD}" stroke="${SILL}" stroke-width="4"/>
  ${outl("M58 196 Q42 266 68 318", SILD, 26, 10)}${outl("M162 196 Q178 266 152 318", SILD, 26, 10)}
  <path d="M60 176 Q110 156 160 176 Q174 300 182 424 Q150 436 110 430 Q70 436 38 424 Q46 300 60 176 Z" fill="${SIL}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M110 178 V428" stroke="${SILL}" stroke-width="4"/><path d="M66 182 L150 330 M154 182 L70 330" stroke="${SILL}" stroke-width="9" opacity=".8"/>
  <path d="${circ(110, 128, 34)}" fill="${SIL}" stroke="${SILL}" stroke-width="6"/>
  <path d="${ell(97, 128, 10, 12)} ${ell(123, 128, 10, 12)}" fill="#fff" stroke="${K}" stroke-width="3"/>
  <g id="${p}-pu"><path d="${circ(98 + lx, 130 + ly, 5)} ${circ(124 + lx, 130 + ly, 5)}" fill="#141414"/></g>
  <path d="M86 112 L106 116 M134 112 L114 116" stroke="${SILL}" stroke-width="5" stroke-linecap="round"/>
  <path d="M26 104 Q110 22 194 104 Q154 92 110 122 Q66 92 26 104 Z" fill="${SILD}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M34 102 Q66 94 110 118 Q154 94 186 102" fill="none" stroke="${GOLDD}" stroke-width="4" opacity=".7"/>`); };
// a farmer: arms crossed, a hat (or a headscarf), sceptical brows; viewBox 220 x 520
const FARMER = (p, o = {}) => { const [lx, ly] = o.look || [0, 0];
  return SV(220, 520, `<path d="${rr(76, 380, 30, 120, 10)} ${rr(114, 380, 30, 120, 10)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>
  <path d="${ell(88, 506, 28, 10)} ${ell(132, 506, 28, 10)}" fill="${SILD}" stroke="${SILL}" stroke-width="4"/>
  <path d="M62 158 Q110 140 158 158 Q176 270 ${o.scarf ? "188 470 Q110 486 32 470" : "176 398 Q110 410 44 398"} Q44 270 62 158 Z" fill="${SIL}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  ${o.scarf ? `<path d="M80 250 H140 L150 450 Q110 462 70 450 Z" fill="${SILL}" opacity=".55"/>` : `<path d="M110 160 V398" stroke="${SILL}" stroke-width="4"/>`}
  <path d="${rr(46, 222, 128, 44, 22)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="${circ(60, 236, 16)} ${circ(160, 252, 16)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  <path d="${circ(110, 106, 34)}" fill="${SIL}" stroke="${SILL}" stroke-width="6"/>
  <path d="${ell(97, 108, 10, 11)} ${ell(123, 108, 10, 11)}" fill="#fff" stroke="${K}" stroke-width="3"/>
  <g id="${p}-pu"><path d="${circ(98 + lx, 110 + ly, 5)} ${circ(124 + lx, 110 + ly, 5)}" fill="#141414"/></g>
  <path d="M84 92 L108 ${o.flip ? 92 : 98} M136 ${o.flip ? 86 : 92} L114 ${o.flip ? 96 : 92}" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M100 130 Q110 126 120 130" fill="none" stroke="${SILL}" stroke-width="4" stroke-linecap="round"/>
  ${o.scarf ? `<path d="M70 100 Q70 54 110 52 Q150 54 150 100 Q140 76 110 74 Q80 76 70 100 Z M70 100 Q60 130 78 142 L84 118 Z M150 100 Q160 130 142 142 L136 118 Z" fill="${SILD}" stroke="${SILL}" stroke-width="5" stroke-linejoin="round"/>`
    : `<path d="${ell(110, 80, 74, 14)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="M72 80 Q76 36 110 36 Q144 36 148 80 Z" fill="${SILD}" stroke="${SILL}" stroke-width="5" stroke-linejoin="round"/>`}`); };
// a pitchfork standing upright (only a tool, tines up); viewBox 80 x 560
const FORK = () => SV(80, 560, `${outl("M40 140 V556", WOOD, 12, 8)}${outl("M14 22 V100 Q14 124 40 124 Q66 124 66 100 V22 M40 20 V124", GREY, 7, 8)}`);
// the sneaking figure: side view, on tiptoe, a full sack over the shoulder (a potato peeks out); viewBox 360 x 420
const SNEAK = (p) => SV(360, 420, `${outl("M150 288 Q130 340 108 396", SILD, 26, 10)}${outl("M196 286 Q232 320 248 372 L262 386", SIL, 26, 10)}
  <path d="M100 400 Q104 384 120 392 L118 404 Z M250 392 Q262 376 274 390 L268 400 Z" fill="${SILD}" stroke="${SILL}" stroke-width="4"/>
  <g id="${p}-sk"><path d="M150 96 Q60 70 44 150 Q34 230 110 236 Q184 236 178 150 Q174 116 150 96 Z" fill="${SACK}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M70 140 Q90 120 112 132 M80 190 Q104 176 126 190" fill="none" stroke="${SACKD}" stroke-width="5" stroke-linecap="round"/>
    ${nest(118, 62, 60, 45, 120, 90, POTATO(5))}<path d="M140 100 Q158 92 168 106" stroke="${SACKD}" stroke-width="9" stroke-linecap="round" fill="none"/></g>
  <path d="${ell(180, 220, 56, 84)}" transform="rotate(28 180 220)" fill="${SIL}" stroke="${SILL}" stroke-width="6"/>
  ${outl("M204 170 Q190 130 168 108", SIL, 24, 10)}<path d="${circ(166, 106, 14)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  <path d="${circ(238, 132, 30)}" fill="${SIL}" stroke="${SILL}" stroke-width="6"/><path d="M206 120 Q214 92 246 94 Q270 98 272 116 L292 118 Q286 106 270 100" fill="${SILD}" stroke="${SILL}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${ell(250, 132, 9, 10)}" fill="#fff" stroke="${K}" stroke-width="3"/><g id="${p}-pu"><path d="${circ(255, 133, 4.5)}" fill="#141414"/></g>`);
// ---------- the post windmill (Bockwindmuehle): trestle, wooden body, four lattice sails (<p>-sl turns round 155 200); viewBox 300 x 560 ----------
const MILL = (p) => SV(300, 560, `<path d="M150 420 L84 556 M150 420 L216 556 M150 400 V556 M104 512 H196" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M150 420 L84 556 M150 420 L216 556 M150 400 V556 M104 512 H196" stroke="${WOODD}" stroke-width="10" stroke-linecap="round"/>
  ${outl("M232 380 L290 552", WOODD, 10, 8)}${outl("M92 396 L34 552 M108 396 L50 552", WOOD, 6, 6)}${[0, 1, 2, 3].map((i) => outl(`M${f1(84 - i * 14)} ${f1(432 + i * 38)} H${f1(100 - i * 14)}`, WOOD, 5, 5)).join("")}
  <path d="${rr(80, 150, 150, 262, 6)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>${[110, 140, 170, 200].map((x) => `<path d="M${x} 158 V406" stroke="${WOOD}" stroke-width="4"/>`).join("")}
  <path d="M70 158 L155 90 L240 158 Z" fill="${WOODD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(126, 300, 40, 100, 4)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/><path d="${rr(186, 250, 26, 30, 4)}" fill="#FFD86A" stroke="${K}" stroke-width="4"/>
  <g id="${p}-sl">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 155 200)"><path d="M155 200 V58" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M155 200 V58" stroke="${WOODD}" stroke-width="7" stroke-linecap="round"/>
    <path d="${rr(159, 60, 30, 112, 3)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/><path d="M174 62 V170 M161 88 H187 M161 116 H187 M161 144 H187" stroke="${PAPERD}" stroke-width="3"/></g>`).join("")}
    <path d="${circ(155, 200, 15)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/></g>`);
// ---------- the decree: a sheet with wavy edges, curled corner, lines of "writing" (no real text), a signature swirl; viewBox 420 x 520 ----------
const DECREE = () => SV(420, 520, `<path d="M30 20 Q120 8 210 18 Q300 8 390 20 Q404 260 392 500 Q300 512 210 502 Q120 512 28 500 Q16 260 30 20 Z" fill="${PARCH}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M52 40 Q40 260 50 480" fill="none" stroke="${PARCHD}" stroke-width="8" opacity=".5"/>
  ${Array.from({ length: 6 }, (_, i) => `<path d="M70 ${190 + i * 36} H${350 - (i % 3) * 40}" stroke="${PARCHD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  <path d="M230 448 Q250 420 270 446 Q286 466 304 438 Q318 420 340 444" fill="none" stroke="${WOODD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M392 440 Q360 452 352 500 Q382 490 392 440 Z" fill="${PARCHL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);
// the wax seal: a wavy red disc with a potato blossom pressed in (no coat of arms), two ribbon ends; viewBox 120 x 150
const SEAL = () => SV(120, 150, `<path d="M44 70 L30 146 L46 134 L56 148 L62 76 Z M76 70 L90 146 L74 134 L64 148 L58 76 Z" fill="${WAXD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${sealPath(60, 60, 50)}" fill="${WAX}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(60, 60, 34)}" fill="none" stroke="${WAXD}" stroke-width="5"/>
  ${Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `<path d="${circ(60 + 13 * Math.cos(a), 60 + 13 * Math.sin(a), 9)}" fill="${WAXL}" stroke="${WAXD}" stroke-width="3"/>`; }).join("")}<path d="${circ(60, 60, 6)}" fill="${WAXD}"/>
  <path d="M30 40 Q42 24 60 22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
// a quill (feather pen) and an ink pot; viewBox 120 x 300 / 140 x 120
const QUILL = () => SV(120, 300, `<path d="M30 296 Q40 200 70 120 Q96 50 112 6 Q120 60 104 130 Q88 200 40 290 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M36 290 Q70 170 110 12" fill="none" stroke="${GREY}" stroke-width="4"/>${[60, 100, 140, 180].map((y, i) => `<path d="M${f1(76 + i * -6 - (y - 60) * 0.2)} ${y} l${i % 2 ? 18 : -16} ${-18}" stroke="${GREY}" stroke-width="3"/>`).join("")}
  <path d="M30 296 L22 300 L28 286 Z" fill="${K}"/>`);
const INK = () => SV(140, 120, `<path d="M20 50 Q14 112 70 114 Q126 112 120 50 Z" fill="#2A3460" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(44, 26, 52, 28, 6)}" fill="#3A4678" stroke="${K}" stroke-width="6"/>
  <path d="M34 66 Q40 92 60 100" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>`);
// ---------- a light bulb (an idea): glass, filament, screw base; viewBox 140 x 210 ----------
const BULB = () => SV(140, 210, `<path d="M70 8 C20 8 6 58 24 96 C36 120 46 128 48 150 H92 C94 128 104 120 116 96 C134 58 120 8 70 8 Z" fill="#FFF3A0" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M54 148 V112 Q54 92 70 92 Q86 92 86 112 V148" fill="none" stroke="${ORANGE}" stroke-width="5"/><path d="M58 108 q6 -10 12 0 q6 10 12 0" fill="none" stroke="${ORANGE}" stroke-width="5"/>
  <path d="M36 54 Q44 28 66 24" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(44, 148, 52, 40, 8)}" fill="${GREY}" stroke="${K}" stroke-width="6"/><path d="M46 160 H94 M46 174 H94" stroke="${GREYD}" stroke-width="4"/><path d="M58 188 Q70 204 82 188 Z" fill="${GREYD}" stroke="${K}" stroke-width="5"/>`);
// ---------- a thumbs-up hand (emoji style, yellow, not a person); viewBox 280 x 320 ----------
const THUMB = () => SV(280, 320, `<path d="${rr(34, 224, 160, 90, 14)}" fill="${BLUE}" stroke="${K}" stroke-width="7"/><path d="M50 246 H178" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/>
  <path d="M84 150 Q60 70 94 30 Q118 6 132 36 Q144 72 130 128 H222 Q252 130 246 160 Q262 172 248 194 Q258 214 236 228 H86 Q60 228 60 196 V170 Q60 150 84 150 Z" fill="#FFC83D" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M150 162 H238 M146 192 H240" fill="none" stroke="#D89A1E" stroke-width="6" stroke-linecap="round"/><path d="M98 44 Q108 30 118 40" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`);
// ---------- the empty file: open folder (cover open to the left), blank sheets; a magnifying glass; viewBox 760 x 440 / 240 x 240 ----------
const FOLDER = () => SV(760, 440, `<path d="${rr(380, 24, 360, 400, 16)}" fill="#C8923E" stroke="${K}" stroke-width="7"/>
  <path d="M20 60 Q20 40 40 40 H150 L170 20 H260 Q280 20 280 40 H370 V424 H40 Q20 424 20 404 Z" fill="#F0B85A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M44 70 H350" stroke="#FFE0A0" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <path d="${rr(412, 50, 300, 350, 8)}" fill="${PAPERD}" stroke="${K}" stroke-width="5" transform="rotate(3 562 225)"/><path d="${rr(404, 44, 300, 350, 8)}" fill="#fff" stroke="${K}" stroke-width="5"/>
  <path d="M404 380 H704" stroke="${PAPERD}" stroke-width="4" opacity=".6"/>`);
const MAG = () => SV(240, 240, `${outl("M140 140 L222 222", WOODD, 26, 12)}<path d="${circ(92, 92, 72)}" fill="#BFE6FF" fill-opacity=".45" stroke="${K}" stroke-width="22"/><path d="${circ(92, 92, 72)}" fill="none" stroke="${GREY}" stroke-width="10"/>
  <path d="M52 70 Q62 46 88 40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`);
const CHECK = (col = GREEN) => SV(160, 140, outl("M20 76 L62 116 L140 22", col, 26, 14));
// ---------- the palace garden: a long one-storey palace with a green dome on terraces with glass niches; viewBox 880 x 520 ----------
const PALACE = () => SV(880, 520, `${[[40, 360, 800, 52], [80, 412, 720, 50], [120, 462, 640, 50]].map(([x, y, w, h]) => `<path d="${rr(x, y, w, h, 6)}" fill="${HEDGE}" stroke="${K}" stroke-width="6"/>${Array.from({ length: Math.floor(w / 64) }, (_, i) => `<path d="M${x + 22 + i * 64} ${y + h - 6} V${y + 18} Q${x + 42 + i * 64} ${y + 4} ${x + 62 + i * 64} ${y + 18} V${y + h - 6} Z" fill="#9ED4F0" stroke="${K}" stroke-width="4"/>`).join("")}`).join("")}
  <path d="M400 360 H480 L500 512 H380 Z" fill="${GRAVEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${[392, 424, 456, 488].map((y, i) => `<path d="M${f1(398 - i * 3)} ${y} H${f1(482 + i * 3)}" stroke="${GRAVELD}" stroke-width="4"/>`).join("")}
  <path d="${rr(110, 200, 660, 160, 6)}" fill="${WALLY}" stroke="${K}" stroke-width="7"/><path d="${rr(96, 186, 688, 26, 6)}" fill="#E8E2D4" stroke="${K}" stroke-width="6"/>
  ${[150, 214, 278, 556, 620, 684].map((x) => `<path d="M${x} 352 V262 Q${x + 22} 236 ${x + 44} 262 V352 Z" fill="#9ED4F0" stroke="${K}" stroke-width="5"/><path d="M${x + 22} 252 V352" stroke="#fff" stroke-width="4"/>`).join("")}
  <path d="M350 360 V180 Q440 150 530 180 V360 Z" fill="${WALLY}" stroke="${K}" stroke-width="7"/><path d="M412 360 V276 Q440 248 468 276 V360 Z" fill="#9ED4F0" stroke="${K}" stroke-width="5"/>
  <path d="M340 184 Q440 40 540 184 Z" fill="${DOME}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M380 172 Q440 80 500 172 M440 70 V178" fill="none" stroke="${DOMED}" stroke-width="5"/>
  <path d="${rr(426, 50, 28, 30, 6)}" fill="${WALLY}" stroke="${K}" stroke-width="5"/><path d="${circ(440, 40, 12)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/>`);
const CONE = (h = 260) => SV(100, h, `<path d="${rr(42, h - 50, 16, 48, 4)}" fill="${WOODD}" stroke="${K}" stroke-width="5"/><path d="M50 6 Q90 ${h * 0.5} 86 ${h - 46} Q50 ${h - 34} 14 ${h - 46} Q10 ${h * 0.5} 50 6 Z" fill="${HEDGE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M40 40 Q30 ${h * 0.4} 32 ${h * 0.7}" fill="none" stroke="${LEAFL}" stroke-width="6" stroke-linecap="round" opacity=".5"/>`);
const FOUNT = (p) => SV(300, 260, `<g id="${p}-jet">${outl("M150 160 Q150 40 150 20", "#BFE6FF", 14, 8)}${outl("M150 40 Q100 60 84 150 M150 40 Q200 60 216 150", "#BFE6FF", 8, 8)}</g>
  <path d="${ell(150, 200, 140, 40)}" fill="${STONEL}" stroke="${K}" stroke-width="7"/><path d="${ell(150, 194, 116, 26)}" fill="#7FC8F0" stroke="${K}" stroke-width="5"/><path d="M60 196 Q150 220 240 196" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>
  <path d="M10 200 V218 Q150 270 290 218 V200" fill="${STONE}" stroke="${K}" stroke-width="7"/>`);
// ---------- the grave slab: a plain lying stone (no crosses, no skulls); viewBox 680 x 280 ----------
const SLAB = () => SV(680, 280, `<path d="M70 40 H610 L660 210 H20 Z" fill="${STONEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M20 210 H660 V256 H20 Z" fill="${STONED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M100 58 H580 L620 196 H60 Z" fill="none" stroke="${STONE}" stroke-width="6"/>${[[150, 90], [520, 170], [300, 180], [560, 80]].map(([x, y]) => `<path d="${circ(x, y, 5)}" fill="${STONE}"/>`).join("")}`);
// a little bunch of flowers (tulips and daisies, all cheerful); viewBox 200 x 220
const FLOWERS = (seed = 1) => SV(200, 220, `${outl("M100 216 Q90 150 60 100 M100 216 Q100 140 100 70 M100 216 Q112 150 144 96 M100 216 Q76 170 30 150 M100 216 Q126 172 170 156", LEAFD, 6, 6)}
  ${leaf(84, 190, 220, 44)}${leaf(116, 190, -40, 44)}
  ${[[60, 92, seed % 2 ? RED : PINK], [144, 88, YEL], [100, 60, seed % 2 ? ORANGE : RED]].map(([x, y, c]) => `<path d="M${x - 22} ${y - 18} L${x - 12} ${y - 34} L${x} ${y - 20} L${x + 12} ${y - 34} L${x + 22} ${y - 18} Q${x + 24} ${y + 14} ${x} ${y + 16} Q${x - 24} ${y + 14} ${x - 22} ${y - 18} Z" fill="${c}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join("")}
  ${flower(30, 146, 14)}${flower(170, 150, 14)}`);
// ---------- the balance: post, beam (<p>-bm turns round 280 138), pans hang separately; viewBox 560 x 520 / pan 200 x 220 ----------
const SCALEP = (p) => SV(560, 520, `<path d="M180 510 Q190 470 280 466 Q370 470 380 510 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(266, 130, 28, 344, 8)}" fill="${GOLDB}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-bm"><path d="${rr(50, 128, 460, 20, 10)}" fill="${GOLDB}" stroke="${K}" stroke-width="6"/><path d="${circ(60, 138, 12)} ${circ(500, 138, 12)}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/></g>
  <path d="${circ(280, 124, 24)}" fill="${GOLDB}" stroke="${K}" stroke-width="6"/><path d="${circ(280, 124, 9)}" fill="${GOLDD}"/>`);
const PAN = (inner) => SV(200, 240, `<path d="M100 4 L22 164 M100 4 L178 164" stroke="${K}" stroke-width="5"/><path d="M14 164 Q100 236 186 164 Z" fill="${GOLDB}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M30 172 Q100 210 170 172" fill="none" stroke="${GOLDL}" stroke-width="6" opacity=".8"/>${inner}`);
// ---------- food: chips in a red box, mash with a butter pat, a jacket potato with butter and steam ----------
const FRIES = () => SV(220, 280, `${[[44, -14], [70, -6], [96, 4], [122, -4], [148, 8], [172, -10], [58, 6], [110, -14], [160, 2]].map(([x, a], i) => `<path d="${rr(x - 9, 16 + (i % 3) * 14, 18, 130, 4)}" transform="rotate(${a} ${x} 140)" fill="${i % 2 ? "#FFD86A" : "#F8C846"}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="M24 110 H196 L174 272 H46 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M34 140 H186" stroke="#fff" stroke-width="8" opacity=".5"/><path d="${circ(110, 204, 22)}" fill="#fff" opacity=".85"/><path d="${circ(110, 204, 10)}" fill="${RED}"/>`);
const MASH = () => SV(280, 200, `<path d="M40 96 Q54 34 140 28 Q226 34 240 96 Z" fill="#FFF1C8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M84 80 Q110 56 140 70 Q170 84 196 66" fill="none" stroke="#E8D29A" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(118, 18, 46, 28, 6)}" fill="${YEL}" stroke="${K}" stroke-width="5" transform="rotate(-8 140 32)"/><path d="M150 44 Q154 60 146 66" fill="none" stroke="${YEL}" stroke-width="7" stroke-linecap="round"/>
  <path d="M14 92 H266 Q256 190 140 194 Q24 190 14 92 Z" fill="${BLUE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M36 120 Q140 150 244 120" fill="none" stroke="#fff" stroke-width="7" opacity=".5"/>`);
const JACKET = (p) => SV(280, 220, `<g id="${p}-st">${[96, 140, 184].map((x) => outl(`M${x} 70 Q${x - 14} 50 ${x} 32 Q${x + 14} 14 ${x} -4`, "#fff", 7, 0)).join("")}</g>
  <path d="${ell(140, 180, 132, 34)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${ell(140, 176, 100, 20)}" fill="none" stroke="${GREY}" stroke-width="4"/>
  <path d="${blob(140, 132, 96, 52, 9, 0.05)}" fill="${POT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M96 120 Q140 92 184 120 Q140 150 96 120 Z" fill="#FFF1C8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${rr(124, 104, 32, 22, 5)}" fill="${YEL}" stroke="${K}" stroke-width="4"/>
  <path d="M70 140 q5 -4 10 0 M196 146 q5 -4 10 0" fill="none" stroke="${POTE}" stroke-width="4" stroke-linecap="round"/>`);
// ---------- the hook props: a velvet cushion with gold tassels, a stone pedestal, rope posts with a velvet rope ----------
const CUSHION = () => SV(360, 170, `<path d="M36 74 Q24 34 66 36 Q180 24 294 36 Q336 34 324 74 Q336 120 294 128 Q180 140 66 128 Q24 120 36 74 Z" fill="${VEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M70 56 Q180 44 290 56" fill="none" stroke="${VELL}" stroke-width="8" stroke-linecap="round" opacity=".8"/><path d="M70 112 Q180 122 290 112" fill="none" stroke="${VELD}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  ${[[40, 40], [320, 40], [40, 124], [320, 124]].map(([x, y]) => `<path d="${circ(x, y, 10)}" fill="${GOLDB}" stroke="${K}" stroke-width="4"/><path d="M${x - 9} ${y + 6} L${x - 14} ${y + 36} H${x + 14} L${x + 9} ${y + 6} Z" fill="${GOLDB}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join("")}`);
const PEDESTAL = () => SV(260, 260, `<path d="${rr(10, 6, 240, 36, 8)}" fill="${STONEL}" stroke="${K}" stroke-width="7"/><path d="${rr(46, 40, 168, 180, 4)}" fill="${STONE}" stroke="${K}" stroke-width="7"/>
  ${[86, 130, 174].map((x) => `<path d="M${x} 48 V212" stroke="${STONED}" stroke-width="6"/>`).join("")}<path d="${rr(20, 216, 220, 40, 8)}" fill="${STONEL}" stroke="${K}" stroke-width="7"/>`);
const RPOST = () => SV(60, 240, `<path d="${circ(30, 22, 16)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/><path d="${rr(22, 34, 16, 180, 6)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/><path d="${ell(30, 222, 28, 12)}" fill="${GOLDD}" stroke="${K}" stroke-width="5"/>`);
const ROPE = (w) => SV(w, 80, outl(`M6 10 Q${w / 2} 90 ${w - 6} 10`, VEL, 14, 10));

// ================= HOOK picture (frame 0 = thumbnail motif): a potato on a velvet cushion on a pedestal behind a velvet rope, a guard beside it, "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-gl`, "", 180, 940, 400, 400, HALO(200, "#BFD4FF"))}
${box(`${p}-pe`, cls, 250, 1176, 260, 250, PEDESTAL())}
${box(`${p}-cu`, cls, 200, 1080, 360, 170, CUSHION(), "50% 80%")}
${box(`${p}-po`, cls, 262, 958, 236, 177, POTATO(3), "50% 100%")}
${box(`${p}-ga`, cls, 640, 922, 196, 500, GUARDSV(`${p}-ga`, { look: [-4, 0] }), "50% 100%")}
${box(`${p}-rp0`, cls, 110, 1210, 48, 192, RPOST())}${box(`${p}-rp1`, cls, 566, 1210, 48, 192, RPOST())}
${box(`${p}-ro`, cls, 132, 1222, 458, 70, ROPE(458), "50% 0%")}
${box(`${p}-q0`, cls, 548, 950, 56, 78, QM(), "50% 100%")}${box(`${p}-q1`, cls, 860, 930, 50, 70, QM(), "50% 100%")}
${SPARKS(p, [[230, 990], [520, 1000], [380, 940]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["gl", "pe", "cu", "po", "ga", "rp0", "rp1", "ro", "q0", "q1", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
`;
// the potato bobs on its cushion, the guard glances to it and back (pupils), the "?" wobble; all loops end in the frame-0 state
const hookAnim = (p, d) => `${loopKF(`#${p}-po`, "{ y: [0, -14, 0], rotation: [0, -3, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-cu`, "{ scaleY: [1, 0.96, 1] }", 0, d, 1.3)}
${loopKF(`#${p}-ga-pu`, "{ x: [0, -5, 0, 5, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-ga`, "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-q0, #${p}-q1`, "{ rotation: [0, 8, 0, -8, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-ro`, "{ scaleY: [1, 1.08, 1] }", 0, d, 1.3)}
${loopKF(`#${p}-gl`, "{ scale: [1, 1.06, 1] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Kartoffel auf Samtkissen hinter Kordel, Wachposten-Silhouette daneben, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
      gsap.set("#hook-ro", { transformOrigin: "50% 0%" });
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= FRITZ: the king as a silhouette (tricorn, cane) on Prussian farmland, a post windmill turns, name plate (c02) =================
{
  const p = "fritz";
  const [s, d] = S(p);
  scenes.push(scene(p, "Koenigs-Silhouette mit Dreispitz und Krueckstock, Bockwindmuehle, Namensschild Friedrich II.", s, d, "",
    `${box("fritz-mi", "fritz-stk", 640, 880, 260, 485, MILL("fritz-mi"), "50% 100%")}
${box("fritz-ki", "fritz-stk", 220, 824, 300, 600, KINGSV("fritz-ki"), "50% 100%")}
${plate("fritz-pl", 210, 676, 520, 118, "Friedrich II.", 80, `background:${YEL};`)}
${SPARKS(p, [[150, 900], [580, 860]], 44)}`,
    `      gsap.set("#fritz-mi-sl", { svgOrigin: "155 200" });
${pop("#fritz-mi", 0, 0.85, 0.26, 0, 30)}${pop("#fritz-ki", 0.04, 0.8, 0.26, 0, 36)}
      tl.to("#fritz-mi-sl", { rotation: 140, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${loopKF("#fritz-ki", "{ rotation: [0, 2, 0], y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.7)}
${popWhole("#fritz-pl", 0.3, -4, -1)}
${loopKF("#fritz-pl", "{ rotation: [-1, 1.5, -1] }", 0.55, f2(d - 1.05), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
      // the name plate stays until the cut (it leaves with the picture)`));
}

// ================= REGEN: potatoes rain onto a potato field with blossoms (c03) =================
{
  const p = "regen";
  const [s, d] = S(p);
  const PL = [[110, 1040], [300, 1030], [490, 1040], [680, 1030], [190, 1180], [385, 1184], [575, 1176]];
  const DROP = [[170, 0.15, 1150], [560, 0.3, 1150], [370, 0.45, 1140], [760, 0.55, 1140], [270, 0.75, 1300], [470, 0.9, 1296], [650, 1.05, 1290], [150, 1.2, 1150]];
  scenes.push(scene(p, "Kartoffelfeld mit Blueten, Kartoffeln regnen herab", s, d, "",
    `${PL.map(([x, y], i) => box(`regen-pl${i}`, "regen-stk", x, y, 170, 212, PLANT(`regen-pl${i}`), "50% 100%")).join("\n")}
${DROP.map(([x, , y], i) => box(`regen-k${i}`, "regen-stk", x, y - 60, 100, 75, POTATO(10 + i), "50% 100%")).join("\n")}
${SPARKS(p, [[140, 980], [900, 990]], 44)}`,
    `${PL.map((_, i) => `      gsap.set("#regen-pl${i}-bl", { transformOrigin: "50% 50%" });
${pop(`#regen-pl${i}`, f2(0.02 * i), 0.8, 0.22, 0, 20)}
${loopKF(`#regen-pl${i}`, `{ rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, 0.25, f2(d - 0.35), 0.8)}`).join("\n")}
      // the potatoes fall from just below the caption and land with a squash (they stay on the field)
${DROP.map(([, t0, y], i) => `      tl.fromTo("#regen-k${i}", { opacity: 0, y: ${660 - y + 60}, rotation: ${i % 2 ? -40 : 40} }, { opacity: 1, y: ${f1((660 - y + 60) * 0.85)}, duration: 0.06, ease: "none", immediateRender: true }, ${t0});
      tl.to("#regen-k${i}", { y: 0, rotation: 0, duration: 0.34, ease: "power2.in" }, ${f2(t0 + 0.06)});
      tl.to("#regen-k${i}", { keyframes: { scaleY: [1, 0.8, 1.06, 1], scaleX: [1, 1.12, 0.97, 1] }, duration: 0.22, ease: "none" }, ${f2(t0 + 0.4)});`).join("\n")}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= BEFEHL: the decree on a desk, label "Befehl", the seal is pressed on, the quill signs (c04; badge 1756) =================
{
  const p = "befehl";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pergament Befehl mit Siegel, Federkiel und Tintenfass", s, d, "",
    `${box("befehl-pa", "befehl-stk", 330, 790, 440, 545, DECREE(), "50% 0%")}
${plate("befehl-pl", 400, 830, 300, 118, "Befehl", 84)}
${box("befehl-se", "befehl-stk", 600, 1180, 120, 150, SEAL(), "50% 40%")}
${box("befehl-ik", "befehl-stk", 130, 1240, 140, 120, INK())}
${box("befehl-qu", "befehl-stk", 150, 990, 110, 275, QUILL(), "20% 100%")}
${SPARKS(p, [[230, 880], [880, 960]], 44)}`,
    `      tl.fromTo("#befehl-pa", { scaleY: 0.6 }, { scaleY: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
${pop("#befehl-ik", 0.05, 0.7, 0.22, 0, 20)}${pop("#befehl-qu", 0.08, 0.7, 0.22, -10, 0)}
${popWhole("#befehl-pl", 0.25, -4, -1)}
${loopKF("#befehl-pl", "{ rotation: [-1, 1.5, -1] }", 0.5, f2(d - 1.0), 0.6)}
      // the seal is pressed on: big and transparent -> lands with a squash
      tl.fromTo("#befehl-se", { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.55);
      tl.to("#befehl-se", { keyframes: { scaleX: [1, 1.12, 1], scaleY: [1, 0.88, 1] }, duration: 0.2, ease: "none" }, 0.75);
${loopKF("#befehl-qu", "{ rotation: [0, 8, -4, 8, 0], x: [0, 6, 12, 6, 0] }", 0.35, f2(d - 0.45), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
${plateOut("#befehl-pl", d)}`));
}

// ================= BAUERN: three sceptical farmer silhouettes, arms crossed, one pitchfork standing upright as a tool, "?" (c05) =================
{
  const p = "bauern";
  const [s, d] = S(p);
  const F = [[110, 900, { scarf: true, look: [4, 0] }], [370, 880, { look: [0, -2], flip: true }], [620, 900, { look: [-4, 0] }]];
  scenes.push(scene(p, "Skeptische Bauern-Silhouetten mit verschraenkten Armen, Heugabel als Werkzeug, Fragezeichen", s, d, "",
    `${box("bauern-fk", "bauern-stk", 840, 860, 64, 448, FORK(), "50% 100%")}
${F.map(([x, y, o], i) => box(`bauern-f${i}`, "bauern-stk", x, y, 210, 496, FARMER(`bauern-f${i}`, o), "50% 100%")).join("\n")}
${F.map(([x, y], i) => box(`bauern-q${i}`, "bauern-stk", x + (i === 1 ? 168 : i === 0 ? 150 : 150), y - 10, 52, 72, QM(), "50% 100%")).join("\n")}
${SPARKS(p, [[140, 1420], [560, 1400]], 40)}`,
    `${F.map((_, i) => `${pop(`#bauern-f${i}`, f2(0.03 * i), 0.8, 0.24, 0, 26)}
${loopKF(`#bauern-f${i}`, `{ rotation: [0, ${i % 2 ? 2 : -2}, 0], scaleY: [1, 0.985, 1] }`, 0.3, f2(d - 0.4), 0.7)}
${loopKF(`#bauern-f${i}-pu`, "{ x: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 0.9)}
      tl.fromTo("#bauern-q${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.35 + i * 0.15)});
${loopKF(`#bauern-q${i}`, "{ rotation: [0, 10, 0, -10, 0] }", f2(0.55 + i * 0.15), f2(d - 0.65 - i * 0.15), 0.6)}`).join("\n")}
${pop("#bauern-fk", 0.06, 0.8, 0.22, 0, 20)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= TRICK: a light bulb pops on above the king's silhouette (c06) =================
{
  const p = "trick";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gluehbirne ueber der Koenigs-Silhouette", s, d, "",
    `${box("trick-gr", "", 316, 680, 200, 200, GLOWR(100, YEL))}
${box("trick-ki", "trick-stk", 260, 840, 300, 600, KINGSV("trick-ki"), "50% 100%")}
${box("trick-bu", "trick-stk", 356, 680, 120, 180, BULB(), "50% 100%")}
${SPARKS(p, [[300, 700], [700, 720], [760, 1000]], 44)}`,
    `      gsap.set("#trick-gr", { transformOrigin: "50% 50%" });
${pop("#trick-ki", 0, 0.8, 0.26, 0, 30)}
${loopKF("#trick-ki", "{ rotation: [0, 2, 0, -1, 0], y: [0, -8, 0, -4, 0] }", 0.3, f2(d - 0.4), 1.2)}
      tl.fromTo("#trick-bu", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, 0.3);
      tl.fromTo("#trick-gr", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.4);
      tl.to("#trick-gr", { rotation: 30, duration: ${f2(d - 0.5)}, ease: "none" }, 0.4);
${loopKF("#trick-bu", "{ y: [0, -10, 0], rotation: [0, 4, 0] }", 0.55, f2(d - 0.65), 0.6)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= WACHE: guards (tricorn, hands behind their backs, no weapons) at the potato field behind a little fence (c07) =================
{
  const p = "wache";
  const [s, d] = S(p);
  const PL = [[250, 1040], [410, 1030], [330, 1170], [490, 1180]];
  const FENCE = () => SV(560, 140, `${[20, 150, 280, 410, 540].map((x) => `<path d="${rr(x - 12, 10, 24, 126, 6)}" fill="${WOODL}" stroke="${K}" stroke-width="5"/>`).join("")}<path d="${rr(6, 40, 548, 20, 6)} ${rr(6, 90, 548, 20, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>`);
  scenes.push(scene(p, "Wachposten-Silhouetten am Kartoffelfeld mit Zaun, ohne Waffe", s, d, "",
    `${PL.map(([x, y], i) => box(`wache-pl${i}`, "wache-stk", x, y, 170, 212, PLANT(`wache-pl${i}`), "50% 100%")).join("\n")}
${box("wache-fe", "wache-stk", 200, 1276, 480, 120, FENCE())}
${box("wache-g0", "wache-stk", 112, 904, 196, 500, GUARDSV("wache-g0", { look: [4, 0] }), "50% 100%")}
${box("wache-g1", "wache-stk", 690, 904, 196, 500, GUARDSV("wache-g1", { look: [-4, 0] }), "50% 100%")}
${SPARKS(p, [[540, 990], [160, 860]], 44)}`,
    `${PL.map((_, i) => `${pop(`#wache-pl${i}`, f2(0.02 * i), 0.8, 0.22, 0, 20)}
${loopKF(`#wache-pl${i}`, `{ rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, 0.25, f2(d - 0.35), 0.8)}`).join("\n")}
${pop("#wache-fe", 0.04, 0.85, 0.22, 0, 16)}${pop("#wache-g0", 0.06, 0.8, 0.24, 0, 30)}${pop("#wache-g1", 0.1, 0.8, 0.24, 0, 30)}
      // the guards march on the spot (a small step bob) and look left and right
${loopKF("#wache-g0, #wache-g1", "{ y: [0, -10, 0, -10, 0], rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#wache-g0-pu, #wache-g1-pu", "{ x: [0, -7, 0, 7, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= WERT: the potato shines like a gem on its pedestal, rays turn, two farmers stare in awe (c08) =================
{
  const p = "wert";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kartoffel glaenzt wie ein Edelstein auf einem Sockel, Strahlen, staunende Bauern", s, d, "",
    `${box("wert-gr", "", 290, 790, 500, 500, GLOWR(250, YEL))}
${box("wert-pe", "wert-stk", 410, 1140, 260, 250, PEDESTAL())}
${box("wert-po", "wert-stk", 350, 890, 380, 285, POTATO(21, { gold: true }), "50% 100%")}
${box("wert-f0", "wert-stk", 100, 1010, 170, 402, FARMER("wert-f0", { look: [5, -3] }), "50% 100%")}
${box("wert-f1", "wert-stk", 780, 1010, 170, 402, FARMER("wert-f1", { scarf: true, look: [-5, -3] }), "50% 100%")}
${box("wert-x0", "wert-stk", 232, 940, 40, 92, EXM(), "50% 100%")}${box("wert-x1", "wert-stk", 744, 940, 40, 92, EXM(), "50% 100%")}
${SPARKS(p, [[330, 900], [760, 880], [540, 860], [680, 1160]], 50)}`,
    `      gsap.set("#wert-gr", { transformOrigin: "50% 50%" });
      tl.fromTo("#wert-gr", { opacity: 0.4, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#wert-gr", { rotation: 50, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
${pop("#wert-pe", 0, 0.85, 0.22, 0, 16)}${pop("#wert-po", 0.04, 0.6, 0.3, -8, 30)}
${loopKF("#wert-po", "{ y: [0, -14, 0], rotation: [0, 3, 0] }", 0.4, f2(d - 0.5), 0.8)}
${pop("#wert-f0", 0.08, 0.8, 0.24, 0, 24)}${pop("#wert-f1", 0.1, 0.8, 0.24, 0, 24)}
${loopKF("#wert-f0, #wert-f1", "{ y: [0, -12, 0] }", 0.35, f2(d - 0.45), 0.5)}
      tl.fromTo("#wert-x0, #wert-x1", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, 0.45);
${loopKF("#wert-x0, #wert-x1", "{ rotation: [0, 8, 0, -8, 0] }", 0.65, f2(d - 0.75), 0.5)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= NACHT: moonlit night, a farmer silhouette tiptoes past the field with a full sack; a guard looks the other way (c09) =================
{
  const p = "nacht";
  const [s, d] = S(p);
  const PL = [[120, 1210], [290, 1220], [455, 1200]];
  scenes.push(scene(p, "Mondnacht: Silhouette mit Sack schleicht am Feld vorbei, Wache schaut weg", s, d, "",
    `${PL.map(([x, y], i) => box(`nacht-pl${i}`, "nacht-stk", x, y, 150, 188, PLANT(`nacht-pl${i}`, { night: true }), "50% 100%")).join("\n")}
${box("nacht-ga", "nacht-stk", 724, 900, 190, 485, GUARDSV("nacht-ga", { look: [5, -2] }), "50% 100%")}
${box("nacht-sn", "nacht-stk", 96, 926, 340, 397, SNEAK("nacht-sn"), "50% 100%")}
${SPARKS(p, [[600, 880], [200, 860]], 40)}`,
    `${PL.map((_, i) => pop(`#nacht-pl${i}`, f2(0.02 * i), 0.85, 0.2, 0, 16)).join("\n")}
${pop("#nacht-ga", 0.04, 0.85, 0.24, 0, 24)}${pop("#nacht-sn", 0, 0.8, 0.24, 0, 20)}
      // tiptoe: he moves right in small hops, the sack bounces
      tl.to("#nacht-sn", { x: 170, duration: ${f2(d - 0.2)}, ease: "none" }, 0.1);
${loopKF("#nacht-sn", "{ y: [0, -16, 0], rotation: [0, -3, 0] }", 0.1, f2(d - 0.2), 0.36)}
${loopKF("#nacht-sn-sk", "{ y: [0, 4, 0] }", 0.1, f2(d - 0.2), 0.36)}
${loopKF("#nacht-ga", "{ rotation: [0, 1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= GENIAL: a big thumbs-up; at "Aber ..." it stops dead, wobbles and tips sideways, a "?" (c10) =================
{
  const p = "genial";
  const [s, d] = S(p);
  const STOP = 0.45;
  scenes.push(scene(p, "Daumen hoch, dann stockt das Bild: der Daumen kippt, Fragezeichen", s, d, "",
    `${box("genial-gr", "", 290, 760, 500, 500, GLOWR(250, YEL))}
${box("genial-th", "genial-stk", 370, 830, 340, 389, THUMB(), "50% 80%")}
${box("genial-k0", "genial-stk", 140, 1180, 160, 120, POTATO(41), "50% 100%")}${box("genial-k1", "genial-stk", 770, 1190, 150, 112, POTATO(42), "50% 100%")}
${box("genial-q", "genial-stk", 720, 830, 80, 112, QM(RED), "50% 100%")}
${SPARKS(p, [[300, 860], [780, 1180], [260, 1200]], 46)}`,
    `      gsap.set("#genial-gr", { transformOrigin: "50% 50%" });
${pop("#genial-th", 0, 0.8, 0.22, -8, 20)}${pop("#genial-k0", 0, 0.8, 0.2, 0, 16)}${pop("#genial-k1", 0.03, 0.8, 0.2, 0, 16)}
      tl.to("#genial-k0, #genial-k1", { keyframes: { y: [0, -30, 0] }, duration: ${f2(STOP / 2)}, ease: "none", repeat: 1 }, 0);
      tl.to("#genial-k0", { rotation: -20, duration: 0.3, ease: "back.out(2)" }, ${f2(STOP + 0.3)}); tl.to("#genial-k1", { rotation: 20, duration: 0.3, ease: "back.out(2)" }, ${f2(STOP + 0.3)});
      tl.fromTo("#genial-gr", { opacity: 1, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#genial-gr", { rotation: 20, duration: ${STOP}, ease: "none" }, 0);
      // "Aber ...": everything stops dead (rays stand still, dim), the thumb wobbles and tips to the side
      tl.to("#genial-gr", { opacity: 0.35, duration: 0.15, ease: "power2.out" }, ${STOP});
      tl.to("#genial-th", { keyframes: { x: [0, -8, 8, -6, 6, 0] }, duration: 0.3, ease: "none" }, ${STOP});
      tl.to("#genial-th", { rotation: -70, y: 40, duration: 0.5, ease: "back.out(1.6)" }, ${f2(STOP + 0.3)});
${loopKF("#genial-th", "{ scale: [1, 0.97, 1] }", f2(STOP + 0.8), f2(d - STOP - 0.9), 0.5)}
      tl.fromTo("#genial-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(STOP + 0.35)});
${loopKF("#genial-q", "{ rotation: [0, 10, 0, -10, 0] }", f2(STOP + 0.55), f2(d - STOP - 0.65), 0.5)}
${twinkle(p, 3, 0.05, f2(STOP - 0.05))}
      tl.to(["#genial-s0", "#genial-s1", "#genial-s2"], { opacity: 0, scale: 0.4, duration: 0.15, ease: "power2.in" }, ${STOP});`));
}

// ================= AKTE: the empty file, a magnifying glass searches the blank sheets, a little dust puff (c11) =================
{
  const p = "akte";
  const [s, d] = S(p);
  scenes.push(scene(p, "Leere Akte, Lupe sucht, Staubwoelkchen", s, d, "",
    `${box("akte-fo", "akte-stk", 150, 920, 760, 440, FOLDER(), "50% 100%")}
${box("akte-pf", "akte-stk", 600, 1180, 180, 120, PUFF(180, 120, 43, "#E8E2D4", "#B8AE9A"))}
${box("akte-mg", "akte-stk", 540, 960, 220, 220, MAG(), "40% 40%")}
${box("akte-q", "akte-stk", 270, 1060, 80, 112, QM(), "50% 100%")}
${SPARKS(p, [[150, 860], [880, 880]], 40)}`,
    `${pop("#akte-fo", 0, 0.85, 0.24, 0, 20)}${pop("#akte-mg", 0.06, 0.6, 0.24, -20, 0)}
      // the magnifying glass sweeps over the blank sheets (left and right) and finds nothing
${loopKF("#akte-mg", "{ x: [0, 120, 0, -40, 0], y: [0, 50, 110, 50, 0], rotation: [0, 6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.6)}
      tl.fromTo("#akte-pf", { opacity: 0, scale: 0.4 }, { opacity: 0.9, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.5);
      tl.to("#akte-pf", { opacity: 0, scale: 1.3, y: -30, duration: 0.5, ease: "power1.in" }, 0.85);
      tl.fromTo("#akte-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, 0.7);
${loopKF("#akte-q", "{ rotation: [0, 10, 0, -10, 0] }", 0.9, f2(d - 1.0), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= SPLIT: two cards - the decree with a green check (real) | a guard with a big "?" (legend) (c12) =================
{
  const p = "split";
  const [s, d] = S(p);
  const LEG = 0.85; // the second half of the caption ("Trick: LEGENDE.") and its card's "?" come together
  scenes.push(scene(p, "Zweigeteiltes Bild: Pergament mit Haken | Wachposten mit Fragezeichen", s, d, `#split-cl, #split-cr { border-radius: 26px; border: 8px solid ${K}; }
    #split-cl { background: #2E7A58; } #split-cr { background: #8E2E44; }`,
    `      <div id="split-cl" class="split-stk" style="${abs(110, 830, 410, 540)}transform-origin:50% 100%;"></div>
      <div id="split-cr" class="split-stk" style="${abs(560, 830, 410, 540)}transform-origin:50% 100%;"></div>
${box("split-pa", "split-stk", 180, 900, 270, 334, DECREE(), "50% 50%")}
${box("split-ck", "split-stk", 230, 1170, 170, 149, CHECK(), "30% 80%")}
${box("split-ga", "split-stk", 610, 880, 180, 460, GUARDSV("split-ga", { look: [4, -3] }), "50% 100%")}
${box("split-q", "split-stk", 810, 950, 110, 154, QM(), "50% 100%")}
${SPARKS(p, [[300, 880], [760, 1340]], 40)}`,
    `${pop("#split-cl", 0, 0.9, 0.22, 0, 16)}${pop("#split-cr", 0.03, 0.9, 0.22, 0, 16)}
${pop("#split-pa", 0.05, 0.7, 0.24, -6, 0)}${pop("#split-ga", 0.08, 0.8, 0.24, 0, 24)}
      tl.fromTo("#split-ck", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.2);
${loopKF("#split-ck", "{ scale: [1, 1.08, 1] }", 0.45, f2(d - 0.55), 0.6)}
${loopKF("#split-pa", "{ rotation: [0, -2, 0, 2, 0] }", 0.3, f2(d - 0.4), 1.0)}
      tl.fromTo("#split-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${LEG});
${loopKF("#split-q", "{ rotation: [0, 10, 0, -10, 0] }", f2(LEG + 0.25), f2(d - LEG - 0.35), 0.6)}
${loopKF("#split-ga", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#split-ga-pu", "{ x: [0, -7, 0, 7, 0] }", 0.3, f2(d - 0.4), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= GARTEN: the palace garden - palace with a green dome on terraces, hedge cones, a fountain (c13) =================
{
  const p = "garten";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schlossgarten: Schloss mit Kuppel auf Terrassen, Hecken, Brunnen", s, d, "",
    `${box("garten-pa", "garten-stk", 100, 760, 880, 520, PALACE(), "50% 100%")}
${box("garten-c0", "garten-stk", 112, 1080, 90, 260, CONE(260), "50% 100%")}${box("garten-c1", "garten-stk", 876, 1080, 90, 260, CONE(260), "50% 100%")}
${box("garten-fo", "garten-stk", 360, 1180, 300, 260, FOUNT("garten-fo"), "50% 100%")}
${SPARKS(p, [[200, 700], [880, 700]], 40)}`,
    `      gsap.set("#garten-fo-jet", { svgOrigin: "150 160" });
${pop("#garten-pa", 0, 0.9, 0.26, 0, 20)}${pop("#garten-c0", 0.05, 0.7, 0.22, 0, 20)}${pop("#garten-c1", 0.08, 0.7, 0.22, 0, 20)}${pop("#garten-fo", 0.1, 0.7, 0.22, 0, 20)}
${loopKF("#garten-fo-jet", "{ scaleY: [1, 1.12, 1], scaleX: [1, 0.94, 1] }", 0.3, f2(d - 0.4), 0.4)}
${loopKF("#garten-c0, #garten-c1", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= GRAB: the plain grave slab "Friedrich II." with potatoes and flowers on it (friendly, nothing gloomy) (c14, punchline) =================
{
  const p = "grab";
  const [s, d] = S(p);
  const KP = [[190, 1074], [752, 1070], [196, 1170], [334, 1176], [472, 1180], [610, 1176], [744, 1168]];
  scenes.push(scene(p, "Schlichte Grabplatte Friedrich II. mit Kartoffeln und Blumen", s, d, "",
    `${box("grab-h0", "grab-stk", 96, 880, 90, 230, CONE(230), "50% 100%")}${box("grab-h1", "grab-stk", 894, 880, 90, 230, CONE(230), "50% 100%")}
${box("grab-sl", "grab-stk", 120, 1000, 760, 313, SLAB(), "50% 100%")}
${plate("grab-pl", 300, 1052, 440, 104, "Friedrich II.", 74, `background:${PAPER};`)}
${KP.map(([x, y], i) => box(`grab-k${i}`, "grab-stk", x, y, 92, 69, POTATO(30 + i), "50% 100%")).join("\n")}
${box("grab-fl0", "grab-stk", 104, 1130, 170, 187, FLOWERS(1), "50% 100%")}${box("grab-fl1", "grab-stk", 780, 1140, 150, 165, FLOWERS(2), "50% 100%")}
${SPARKS(p, [[150, 960], [540, 980], [880, 1000]], 44)}`,
    `${pop("#grab-sl", 0, 0.9, 0.24, 0, 16)}${pop("#grab-h0", 0.03, 0.8, 0.22, 0, 16)}${pop("#grab-h1", 0.05, 0.8, 0.22, 0, 16)}
${popWhole("#grab-pl", 0.05)}
${KP.map((_, i) => `      tl.fromTo("#grab-k${i}", { opacity: 0, y: -60, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.26, ease: "back.out(1.8)", immediateRender: true }, ${f2(0.1 + i * 0.07)});
${loopKF(`#grab-k${i}`, `{ y: [0, ${i % 2 ? -8 : -5}, 0] }`, f2(0.45 + i * 0.07), f2(d - 0.55 - i * 0.07), 0.7)}`).join("\n")}
${pop("#grab-fl0", 0.12, 0.6, 0.24, 0, 16)}${pop("#grab-fl1", 0.16, 0.6, 0.24, 0, 16)}
${loopKF("#grab-fl0, #grab-fl1", "{ rotation: [0, 4, 0, -4, 0] }", 0.4, f2(d - 0.5), 1.0)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}
      // the name plate stays until the cut (it leaves with the picture)`));
}

// ================= WAAGE: a balance - one pan a green check, the other a "?" - it wobbles and settles level (half true) (c15) =================
{
  const p = "waage";
  const [s, d] = S(p);
  const L = 220, ANG = [0, -9, 7, -4, 2, 0];
  const dy = (a, side) => f1(side * L * Math.sin((a * Math.PI) / 180));
  scenes.push(scene(p, "Waage: halb Haken, halb Fragezeichen", s, d, "",
    `${box("waage-sc", "waage-stk", 260, 820, 560, 520, SCALEP("waage-sc"), "50% 100%")}
${box("waage-pl", "waage-stk", 220, 958, 200, 240, PAN(nest(40, 96, 120, 105, 160, 140, CHECK())), "50% 0%")}
${box("waage-pr", "waage-stk", 660, 958, 200, 240, PAN(nest(66, 66, 68, 95, 100, 140, QM())), "50% 0%")}
${SPARKS(p, [[200, 880], [880, 900]], 40)}`,
    `      gsap.set("#waage-sc-bm", { svgOrigin: "280 138" });
${pop("#waage-sc", 0, 0.85, 0.24, 0, 20)}${pop("#waage-pl", 0.04, 0.8, 0.22, 0, 0)}${pop("#waage-pr", 0.04, 0.8, 0.22, 0, 0)}
      tl.to("#waage-sc-bm", { keyframes: { rotation: [${ANG.join(", ")}] }, duration: 1.4, ease: "none" }, 0.25);
      tl.to("#waage-pl", { keyframes: { y: [${ANG.map((a) => dy(a, -1)).join(", ")}] }, duration: 1.4, ease: "none" }, 0.25);
      tl.to("#waage-pr", { keyframes: { y: [${ANG.map((a) => dy(a, 1)).join(", ")}] }, duration: 1.4, ease: "none" }, 0.25);
${loopKF("#waage-pl, #waage-pr", "{ rotation: [0, 2, 0, -2, 0] }", 1.7, f2(d - 1.8), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= FRAGE: chips, mash and a jacket potato, a comment bubble; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-bb", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Pommes, Pueree, Pellkartoffel, Kommentar-Blase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-fr", "frage-stk", 110, 1000, 220, 280, FRIES(), "50% 100%")}
${box("frage-ma", "frage-stk", 380, 1090, 280, 200, MASH(), "50% 100%")}
${box("frage-ja", "frage-stk", 690, 1040, 280, 220, JACKET("frage-ja"), "50% 100%")}
${box("frage-bb", "frage-stk", 420, 760, 260, 208, BUBBLE(), "20% 100%")}
${SPARKS(p, [[200, 900], [860, 920]], 44)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
      gsap.set("#frageh-ro", { transformOrigin: "50% 0%" });
${hookSet(hp)}
      gsap.set("#frage-ja-st", { svgOrigin: "140 70" });
${pop("#frage-fr", 0, 0.6, 0.24, -8, 24)}${pop("#frage-ma", 0.06, 0.6, 0.24, 0, 24)}${pop("#frage-ja", 0.12, 0.6, 0.24, 8, 24)}
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.65, f2(LOOP - 0.85), 1.0)}
${loopKF("#frage-fr", "{ rotation: [0, 3, 0, -3, 0] }", 0.35, f2(LOOP - 0.45), 0.8)}
${loopKF("#frage-ma", "{ scaleY: [1, 1.04, 1] }", 0.35, f2(LOOP - 0.45), 0.6)}
${loopKF("#frage-ja-st", "{ y: [0, -10, 0], opacity: [1, 0.5, 1] }", 0.35, f2(LOOP - 0.45), 0.7)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the bubble and the sparkles fade with the text in the last 3 frames; the dishes stay full, the hook picture replaces them in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set(["#frage-fr", "#frage-ma", "#frage-ja"], { opacity: 0 }, ${LOOP});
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
const HOOKW = ["#MYTHOS-CHECK~1756", "/", "Ein", "König", "ließ", "/", "*KARTOFFELN", "/", "*BEWACHEN?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Preußen,", "König", "/", "*FRIEDRICH\u00A0II."] },
  { id: "c03", words: ["Er", "will", "Felder", "voller", "/", "*KARTOFFELN!"] },
  { id: "c04", words: ["#1756", "/", "Er", "erlässt", "sogar", "/", "einen", "*BEFEHL."] },
  { id: "c05", words: ["Aber", "viele", "Bauern", "/", "sind", "*{126}SKEPTISCH."] },
  { id: "c06", words: ["Legende:", "Der", "König", "/", "hat", "einen", "*TRICK."] },
  { id: "c07", words: ["Er", "lässt", "das", "Feld", "/", "*BEWACHEN."] },
  { id: "c08", words: ["Was", "bewacht", "wird,", "/", "ist", "*WERTVOLL!"] },
  { id: "c09", words: ["Bauern", "holen", "sich", "/", "*{112}HEIMLICH", "welche."] },
  { id: "c10", words: ["Klingt", "/", "*GENIAL.", "Aber\u00A0…"], at: [0, 0.055, 0.45] },
  { id: "c11", words: ["Beweise", "dafür?", "/", "*KEINE."], at: [0, 0.055, 0.455] },
  { id: "c12", words: ["Befehl:", "*ECHT.", "/", "Trick:", "*LEGENDE."], at: [0, 0.055, 0.85, 0.905] },
  { id: "c13", words: ["Und", "heute?"] },
  { id: "c14", words: ["Auf", "Friedrichs", "/", "Grab", "liegen", "/", "!KARTOFFELN!"], shake: "y" },
  { id: "c15", words: ["Mythos?", "/", "*HALB\u00A0WAHR!"] },
  { id: "c16", words: ["Wie", "isst", "*DU", "/", "Kartoffeln", "/", "am", "liebsten?"], fadeEnd: true },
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
// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays plain):
// H deep blue with soft rays, stars at the very top and a dark furrowed ground (hook, loop); K Prussian farmland by day (sun in the top corner,
// hills, brown furrows low); E the same field in the evening; D desk (dark green wall, wooden planks low); P purple glow; N moonlit night;
// T teal glow; S slate; G palace garden (sky, lawn, gravel path); V the garden in warm evening light; W deep blue; F kitchen (warm wall,
// wooden table low). Floors are furrows, lawn, gravel or planks, never a checkerboard. =================
{
  const R = mulberry32(4343);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="#fff" opacity="${op}"/>`; }).join("");
  const hills = (y, c1, c2) => `<path d="M0 ${y + 40} Q180 ${y - 60} 380 ${y + 20} Q560 ${y - 80} 760 ${y + 10} Q920 ${y - 50} 1080 ${y + 20} V1920 H0 Z" fill="${c1}"/><path d="M0 ${y + 140} Q270 ${y + 60} 540 ${y + 130} Q810 ${y + 70} 1080 ${y + 130} V1920 H0 Z" fill="${c2}"/>`;
  // furrowed field: curved furrow lines that widen towards the viewer (perspective), one soil tone, darker furrows
  const furrows = (y0, base, line) => `<path d="M0 ${y0} Q540 ${y0 - 30} 1080 ${y0} V1920 H0 Z" fill="${base}"/>` + Array.from({ length: 9 }, (_, i) => { const y = y0 + 24 + i * (22 + i * 9); return `<path d="M0 ${y} Q540 ${y - 30 + i * 2} 1080 ${y}" fill="none" stroke="${line}" stroke-width="${5 + i}"/>`; }).join("");
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h, off = (r % 3) * 170;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/>` + [0, 1, 2].map((k) => `<path d="M${(off + k * 400) % 1080 + 60} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/>`).join(""); }).join("");
  const lawn = (y0, c1, c2, path) => `<path d="M0 ${y0} Q540 ${y0 - 40} 1080 ${y0} V1920 H0 Z" fill="${c1}"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M0 ${y0 + 60 + i * 80} Q540 ${y0 + 30 + i * 80} 1080 ${y0 + 60 + i * 80}" fill="none" stroke="${c2}" stroke-width="10" opacity=".6"/>`).join("") +
    (path ? `<path d="M470 ${y0 - 20} Q430 ${y0 + 200} 300 1920 H780 Q650 ${y0 + 200} 610 ${y0 - 20} Z" fill="${path}"/>` : "");
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3474 0%, #1A2150 60%, #0E1530 100%)`, `${rays(0.05)}${starsAt(14, 30, 240)}${furrows(1420, "#18204A", "#24306A")}`],
    k: [`linear-gradient(180deg, #2E78BE 0%, #5AA2DA 55%, #9CD0EE 100%)`, `<path d="${circ(990, 110, 86)}" fill="#FFE27A" opacity=".9"/>${hills(1210, "#5AA64E", "#4A9246")}${furrows(1340, "#8A5A34", "#6A4224")}`],
    e: [`linear-gradient(180deg, #3A3A86 0%, #8A5A9A 50%, #E89A6A 88%, #F2B878 100%)`, `<path d="${circ(96, 120, 76)}" fill="#FFD86A" opacity=".85"/>${hills(1210, "#5A6A4A", "#4A5A40")}${furrows(1340, "#7A4E30", "#5A3820")}`],
    d: [`linear-gradient(180deg, #1E3A34 0%, #24443C 100%)`, `${planks(1380, "#8A5430", "#5E3418")}`],
    p: [`radial-gradient(ellipse 70% 50% at 50% 50%, #5A2E7A 0%, #3A1E5A 60%, #22123A 100%)`, `${rays(0.05)}<path d="M0 1430 Q540 1400 1080 1430 V1920 H0 Z" fill="#1E1034"/>`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 45%, #2E2A6A 0%, #1E1A4E 60%, #120F30 100%)`, `<path d="${circ(940, 130, 72)}" fill="#FFF3C8" opacity=".92"/>${starsAt(18, 30, 240)}${hills(1250, "#1A1A40", "#151434")}${furrows(1380, "#141230", "#201C44")}`],
    t: [`radial-gradient(ellipse 70% 50% at 50% 50%, #1E6A6E 0%, #164E54 60%, #0E3036 100%)`, `${rays(0.06)}`],
    s: [`linear-gradient(180deg, #2A3048 0%, #333A56 100%)`, `<path d="M0 1450 H1080 V1920 H0 Z" fill="#232840"/>`],
    g: [`linear-gradient(180deg, #3A86CA 0%, #6AB0E2 55%, #A8D8F0 100%)`, `<path d="${circ(980, 120, 80)}" fill="#FFE27A" opacity=".9"/>${lawn(1270, "#5BB65A", "#4A9E4A", "#E6D3A8")}`],
    v: [`linear-gradient(180deg, #4A4A9A 0%, #9A6AA8 50%, #F0A870 100%)`, `${starsAt(6, 30, 200)}${lawn(1300, "#4E9A50", "#3E8444", "")}`],
    w: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2A3A8A 0%, #1E2A66 60%, #121A44 100%)`, `${rays(0.05)}${starsAt(10, 30, 220)}`],
    f: [`linear-gradient(180deg, #8A3A2A 0%, #A24A30 60%, #B85A36 100%)`, `${planks(1250, "#B8763E", "#7A4A22", 70)}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["k", "c02", "c04"], ["d", "c04", "c05"], ["k", "c05", "c06"], ["p", "c06", "c07"], ["e", "c07", "c08"], ["p", "c08", "c09"], ["n", "c09", "c10"],
    ["t", "c10", "c11"], ["d", "c11", "c12"], ["s", "c12", "c13"], ["g", "c13", "c14"], ["v", "c14", "c15"], ["w", "c15", "c16"], ["f", "c16", "c17"]];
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
// ---------- Klotz gag (Folge 43): he juggles a potato in his visible left hand, it falls behind his back at LEGENDE, he holds one up like a trophy
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const JUG_T = f2(C.c03[0] + 0.3);     // "KARTOFFELN!": a potato appears in his left hand (front arm copy), he juggles it
const DROP_T = f2(C.c12[0] + 0.9);    // "Trick: LEGENDE.": one throw too high, it falls behind his back
const TROPHY_T = f2(C.c14[0] + 0.25); // punchline: he holds a potato up like a trophy
const ROLL_T = f2(C.c16[0] + 1.3);    // before the loop: it drops off his hand and rolls behind him out of the picture
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const ARMLOCK = { L: [[JUG_T, f2(DROP_T + 0.75)], [TROPHY_T, f2(ROLL_T + 0.45)]], R: [] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "happy"], [f2(JUG_T + 0.3), "look"], [C.c04[0], "impressed"], [C.c05[0], "worried"], [C.c06[0], "curious"], [C.c07[0], "surprised"],
  [C.c08[0], "wow"], [C.c09[0], "look"], [C.c10[0], "happy"], [f2(C.c10[0] + 0.45), "stare"], [C.c11[0], "worried"], [C.c12[0], "curious"], [DROP_T, "up"],
  [f2(DROP_T + 0.5), "surprised"], [C.c13[0], "curious"], [C.c14[0], "happy"], [C.c15[0], "impressed"], [C.c16[0], "curious"], [ROLL_T, "down"],
  [f2(ROLL_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const moodAt = (t) => { let m = "shock"; for (const [mt, mm] of moods) if (mt <= t) m = mm; return M[m]; };
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, s, off = 0) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [px + (80 * s + off) * dx, py + (80 * s + off) * dy]; };
const EXEMPT = {};
// the potato (front copy, held in his hand; back copy, behind his body in a clip box): 100 x 75 body units, centre 54.5 units above the hand
const PW = 100, PH = 75, HJ = [-24, 150], HT = [-30, 40];
const pc = (H) => [H[0], H[1] - 54.5];                                    // potato centre when the hand is at H
const PB = { l: f1((pc(HJ)[0] - PW / 2) * U), t: f1((pc(HJ)[1] - PH / 2) * U), w: f1(PW * U), h: f1(PH * U) };
const off = (P) => [f1((P[0] - pc(HJ)[0]) * U), f1((P[1] - pc(HJ)[1]) * U)]; // potato offset (px) for a potato centre P (body units)
const offH = (H) => off(pc(H));
let gag = "";
{
  EXEMPT["k-pot"] = [[JUG_T, f2(DROP_T + 0.3)], [TROPHY_T, f2(ROLL_T + 0.55)]];
  EXEMPT["k-potb"] = [[f2(DROP_T + 0.2), f2(DROP_T + 0.8)], [f2(ROLL_T + 0.35), f2(ROLL_T + 1.1)]];
  const at = (H) => `{ attr: { x2: ${f1(H[0])}, y2: ${f1(H[1])} } }`, atc = (H) => `{ attr: { cx: ${f1(H[0])}, cy: ${f1(H[1])} } }`;
  const mv = (A, B, t0, dd, ease = "power2.inOut") => `      tl.fromTo(["#k-m1", "#k-m2"], ${at(A)}, { ...${at(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
      tl.fromTo("#k-g2", ${atc(A)}, { ...${atc(B)}, duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const pmv = (A, B, t0, dd, ease = "power2.inOut", sel = "#k-pot", extra = "") => `      tl.fromTo("${sel}", { x: ${A[0]}, y: ${A[1]} }, { x: ${B[0]}, y: ${B[1]}, ${extra}duration: ${dd}, ease: "${ease}", immediateRender: false }, ${t0});
`;
  const H0 = handAt("L", moodAt(JUG_T - 0.01).aL, 1), HE1 = handAt("L", moodAt(DROP_T + 0.75).aL, 1);
  const JS = f2(JUG_T + 0.3), NJ = Math.floor((DROP_T - 0.15 - JS) / 0.6), CYC = 0.6;
  const T0 = handAt("L", moodAt(TROPHY_T - 0.01).aL, 1), HE2 = handAt("L", moodAt(ROLL_T + 0.45).aL, 1);
  const GROUND = [-30, 286], APEX = [30, 10], FALL = [120, 350], ROLLTO = [286, 286];
  gag += `      // (${JUG_T}) his left hand (front arm copy) comes up to his side; the potato is IN his hand from its first frame (it grows there)
      tl.set("#k-armL", { opacity: 0 }, ${JUG_T}); tl.set("#k-afL2", { opacity: 1, y: 0 }, ${JUG_T});
      tl.set("#k-pot", { opacity: 1, x: ${offH(H0)[0]}, y: ${offH(H0)[1]}, scale: 0.4, rotation: 0 }, ${JUG_T});
${mv(H0, HJ, JUG_T, 0.25, "power2.out")}${pmv(offH(H0), [0, 0], JUG_T, 0.25, "power2.out", "#k-pot", "scale: 1, ")}      // juggling: ${NJ} small tosses (0.6 s each) just above his palm, the hand dips, throws and catches; the potato turns once per toss
      tl.to("#k-afL2", { keyframes: { y: [0, 8, -10, -4, 0, 3, 0] }, duration: ${CYC}, ease: "none", repeat: ${NJ - 1} }, ${JS});
      tl.to("#k-pot", { keyframes: { y: [0, ${f1(8 * U)}, ${f1(-14 * U)}, ${f1(-50 * U)}, ${f1(-54 * U)}, ${f1(-22 * U)}, 0], rotation: [0, 0, 40, 150, 250, 330, 360] }, duration: ${CYC}, ease: "none", repeat: ${NJ - 1} }, ${JS});
      tl.set("#k-pot", { rotation: 0 }, ${f2(JS + NJ * CYC)});
      // (${DROP_T}) LEGENDE: one throw too high - up over his head, then it falls BEHIND his back (back copy in the clip box that ends at his feet line)
      tl.to("#k-afL2", { keyframes: { y: [0, 10, -16, -8] }, duration: 0.25, ease: "none" }, ${f2(DROP_T - 0.05)});
${pmv([0, 0], off(APEX), f2(DROP_T + 0.05), 0.22, "power2.out", "#k-pot", "rotation: 160, ")}      tl.set("#k-pot", { opacity: 0 }, ${f2(DROP_T + 0.27)}); tl.set("#k-potb", { opacity: 1, x: ${off(APEX)[0]}, y: ${off(APEX)[1]}, rotation: 160 }, ${f2(DROP_T + 0.27)});
${pmv(off(APEX), off(FALL), f2(DROP_T + 0.27), 0.42, "power2.in", "#k-potb", "rotation: 340, ")}      tl.set("#k-potb", { opacity: 0 }, ${f2(DROP_T + 0.72)});
      tl.to("#k-afL2", { y: 0, duration: 0.2, ease: "power2.out" }, ${f2(DROP_T + 0.2)});
${mv(HJ, HE1, f2(DROP_T + 0.45), 0.28)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(DROP_T + 0.74)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(DROP_T + 0.75).aL} }, ${f2(DROP_T + 0.74)});
      // (${TROPHY_T}) punchline: his hand comes up with a potato (in the hand from the first frame) and holds it high like a trophy
      tl.set("#k-armL", { opacity: 0 }, ${TROPHY_T}); tl.set("#k-afL2", { opacity: 1, y: 0 }, ${TROPHY_T});
      tl.set("#k-pot", { opacity: 1, x: ${offH(T0)[0]}, y: ${offH(T0)[1]}, scale: 0.4, rotation: 0 }, ${TROPHY_T});
${mv(T0, HT, TROPHY_T, 0.3, "power2.out")}${pmv(offH(T0), offH(HT), TROPHY_T, 0.3, "power2.out", "#k-pot", "scale: 1, ")}      tl.to("#k-pot", { keyframes: { rotation: [0, -10, 0, 10, 0], scale: [1, 1.08, 1, 1.08, 1] }, duration: 0.8, ease: "none", repeat: ${Math.floor((ROLL_T - TROPHY_T - 0.45) / 0.8) - 1} }, ${f2(TROPHY_T + 0.35)});
      // (${ROLL_T}) it drops off his hand beside him (left of his body, never in front of his face or feet), then rolls BEHIND him and is gone
${pmv(offH(HT), off(GROUND), ROLL_T, 0.35, "power2.in", "#k-pot", "rotation: 0, ")}      tl.to("#k-pot", { keyframes: { scaleY: [1, 0.85, 1], scaleX: [1, 1.1, 1] }, duration: 0.12, ease: "none" }, ${f2(ROLL_T + 0.35)});
      tl.set("#k-pot", { opacity: 0 }, ${f2(ROLL_T + 0.47)}); tl.set("#k-potb", { opacity: 1, x: ${off(GROUND)[0]}, y: ${off(GROUND)[1]}, rotation: 0, scale: 1 }, ${f2(ROLL_T + 0.47)});
${pmv(off(GROUND), off(ROLLTO), f2(ROLL_T + 0.47), 0.55, "power1.in", "#k-potb", "rotation: 360, ")}      tl.set("#k-potb", { opacity: 0 }, ${f2(ROLL_T + 1.05)});
${mv(HT, HE2, f2(ROLL_T + 0.1), 0.3)}      tl.set("#k-afL2", { opacity: 0 }, ${f2(ROLL_T + 0.44)}); tl.set("#k-armL", { opacity: 1, rotation: ${moodAt(ROLL_T + 0.45).aL} }, ${f2(ROLL_T + 0.44)});
`;
}
export const KLOTZ_INFO = { JUG_T, DROP_T, TROPHY_T, ROLL_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-pot", "#k-potb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-afL2", { opacity: 0 }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-pot", "#k-potb"], { transformOrigin: "50% 50%" });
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
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK}); tl.set("#k-afL2", { y: 0 }, ${LOOPK});
      tl.set("#k-afL2", { opacity: 0 }, ${LOOPK}); tl.set(["#k-armR", "#k-armL"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// front copy of his left arm for the potato gag: an arm drawn as a line (its end follows the hand), the hand a round circle (never stretched);
// drawn over everything, so the hand that holds the potato stays visible (it stays beside his body, never over his eyes)
const ARMS = `<svg id="k-arms" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
  <g id="k-afL2"><line id="k-m1" x1="48" y1="190" x2="48" y2="270" stroke="#7A2E00" stroke-width="44" stroke-linecap="round"/><line id="k-m2" x1="48" y1="190" x2="48" y2="270" stroke="#F06A0C" stroke-width="32" stroke-linecap="round"/>
    <circle id="k-g2" cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></svg>`;
// the potato in his hand: in front of his body (it stays left of his body, beside his face, never over his eyes)
const potFront = `      <div id="k-pot" class="k-prop" style="left:${PB.l}px;top:${PB.t}px;width:${PB.w}px;height:${PB.h}px;">${POTATO(7)}</div>`;
// the back copy sits BEHIND his body in a clip box whose bottom is his feet line (body y 324) and whose right edge is inside his right foot
// (body x 228): when it falls or rolls behind him it never shows below or in front of his feet and never comes out on his right side
const CLIPB = { l: -200, t: -400, w: f1(200 + 228 * U), h: f1(400 + 324 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        <div id="k-potb" class="k-prop" style="left:${f1(PB.l - CLIPB.l)}px;top:${f1(PB.t - CLIPB.t)}px;width:${PB.w}px;height:${PB.h}px;">${POTATO(7).replace(/<svg /, '<svg ')}</div>
      </div>`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back potato
       BEHIND his body, the potato in his hand in front, the front arm copy (#k-arms) over everything. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; transform-origin: 50% 50%; }
    #k-pot, #k-potb { filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${potFront}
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
const JUGS = []; { const JS = f2(JUG_T + 0.3), NJ = Math.floor((DROP_T - 0.15 - JS) / 0.6); for (let i = 0; i < NJ; i++) JUGS.push([JS + i * 0.6 + 0.2, "toss", 0.03], [JS + i * 0.6 + 0.58, "plop", 0.025]); }
const sfx = [
  [0.0, "pop1", 0.2], [0.15, "twinkle", 0.08], [0.3, "boing", 0.1], [0.65, "step", 0.07], [1.3, "hmm", 0.08], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.05, "mill", 0.12], [c("c02") + 0.3, "ding", 0.06], [c("c02") + 0.35, "pop1", 0.1], [c("c02") + 0.7, "knock", 0.07], [c("c02") + 1.4, "knock", 0.06],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.14], [JUG_T, "plop", 0.1], ...[0.15, 0.3, 0.45, 0.55, 0.75, 0.9, 1.05, 1.2].map((t0, i) => [c("c03") + t0 + 0.4, "potland", 0.09 - (i % 2) * 0.02]),
  ...JUGS,
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "unroll", 0.14], [c("c04") + 0.25, "pop2", 0.1], [c("c04") + 0.35, "quill", 0.07], [c("c04") + 0.72, "seal", 0.16],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop1", 0.14], [c("c05") + 0.3, "grumble", 0.06], ...[0, 1, 2].map((i) => [c("c05") + 0.35 + i * 0.15, "pop2", 0.07]), [c("c05") + 1.0, "hmm", 0.08],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.12], [c("c06") + 0.3, "ping", 0.12], [c("c06") + 0.45, "shine", 0.08], [c("c06") + 1.0, "sparkle", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.12], ...[0.3, 0.7, 1.1, 1.5, 1.9].map((t0) => [c("c07") + t0, "step", 0.09]),
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "shine", 0.12], [c("c08") + 0.05, "glow", 0.08], [c("c08") + 0.45, "boing", 0.08], [c("c08") + 0.6, "twinkle", 0.07], [c("c08") + 1.2, "sparkle", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.16], [c("c09") + 0.05, "owl", 0.1], ...Array.from({ length: 6 }, (_, i) => [c("c09") + 0.12 + i * 0.36, "tiptoe", 0.08]), [c("c09") + 0.5, "rustle", 0.06], [c("c09") + 1.2, "chirp", 0.05],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "ding", 0.08], [c("c10") + 0.1, "sparkle", 0.07], [c("c10") + 0.45, "stall", 0.14], [c("c10") + 0.8, "pop2", 0.09], [c("c10") + 0.85, "boing", 0.07],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "paper", 0.1], [c("c11") + 0.3, "slide", 0.08], [c("c11") + 0.5, "poof", 0.1], [c("c11") + 0.75, "pop2", 0.07], [c("c11") + 1.1, "hmm", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop1", 0.12], [c("c12") + 0.2, "ding", 0.08], [c("c12") + 0.85, "boing", 0.09], [DROP_T + 0.05, "toss", 0.08], [DROP_T + 0.3, "fall", 0.08], [DROP_T + 0.7, "potland", 0.06],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13"), "burble", 0.1], [c("c13") + 0.1, "windchime", 0.06], [c("c13") + 0.5, "twinkle", 0.06],
  [c("c14") - 0.05, "whoosh2", 0.2], [c("c14") + 0.02, "impact", 0.16], ...[0, 1, 2, 3, 4, 5].map((i) => [c("c14") + 0.3 + i * 0.07, "potland", 0.05]), [TROPHY_T + 0.1, "tada", 0.12], [TROPHY_T + 0.4, "sparkle", 0.07],
  [c("c15") - 0.05, "whoosh1", 0.18], [c("c15"), "pop2", 0.12], [c("c15") + 0.3, "clink", 0.08], [c("c15") + 0.8, "clink", 0.06], [c("c15") + 1.6, "ding", 0.08],
  [c("c16") - 0.05, "whoosh2", 0.18], [c("c16"), "pop2", 0.14], [c("c16") + 0.05, "sizzle", 0.08], [c("c16") + 0.15, "plop", 0.08], [c("c16") + 0.4, "blip", 0.1], [c("c16") + 0.9, "hmm", 0.07],
  [ROLL_T + 0.35, "potland", 0.07], [ROLL_T + 0.47, "roll", 0.08],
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
