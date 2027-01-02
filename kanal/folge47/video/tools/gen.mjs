// Generator for Folge 47 "Die erste Ampel - für Kutschen" (Staffel 5): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-46 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole, plates and signs stay until the cut (they leave with the
// picture), Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is
// visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one is gone just before.
// New in Folge 47 (all own flat drawings): London 1868 with cobblestones (brown and grey stones with dark joints, never a checkerboard),
// a generic parliament silhouette with a clock tower, cute comic horses with carriages, a rider, pedestrians with top hats (silhouettes),
// flying hats, the engineer ONLY as a silhouette with a top hat and the name plate "John Peake Knight", a railway signal, the tall mast
// with two semaphore arms (horizontal = stop, slanted = caution) and a turning gas lantern (red / green), a night scene, a policeman
// silhouette with a helmet at the lever, calendar sheets, an old car silhouette (no brand), a generic modern traffic light with a waiting bar.
// The accident is neither shown nor named. No brand, no coat of arms, no one is hurt: the "chaos" is comic (carriages crosswise, hats fly).
// Klotz gag: from "CHAOS!" on his right hand holds a small traffic paddle (Kelle) like a policeman, full size from its first frame, and
// flips it red / green; at the punchline ("18 JAHRE") it jumps out of his hand in amazement and falls behind his back; gone before the loop.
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
const SIL = "#262E5C", SILD = "#1A2046", SILL = "#4A5590", COAT = "#5A6AA8", COATL = "#7A8AC4";   // people: silhouettes only
const HATC = "#E4E8F6", HATD = "#B8BEDA", MIRR = "#E8F0FA", MIRRD = "#9AAAC4";
const PINK = "#FF8CC6", PINKD = "#E2559C", PINKL = "#FFC4E2", PINKS = "#F070B0";                 // the sugar cloud
const TOOTH = "#FFFFFF", TOOTHS = "#CFE2FA", TOOTHD = "#9DB8E0", CHEEK = "#FF9AB4", MOUTH = "#3A0A0A", TONG = "#FF5A7E";
const WOODL = "#C98A4E", WOOD = "#9A5E2E", WOODD = "#6A3C18", PAPER = "#F6EEDC", PAPERD = "#D8CBAE";
const PARCH = "#F7E7C2", PARCHD = "#D9BE84", INK = "#2A4A8A", WAX = "#D2343A", WAXD = "#8E1A22", WAXL = "#F0646A";
const BRASS = "#D9A63A", BRASSD = "#A8761E", BRASSL = "#F2CC6A", IRON = "#3A4058", IROND = "#262A3C", IRONL = "#5A6280";
const STEEL = "#A9BCD2", STEELD = "#6E84A2", STEELL = "#D8E4F0", VELV = "#C8323C", VELVD = "#8E1E28", VELVL = "#E8585E";
const HEAT = "#FF8A2A", HEATL = "#FFC84A", GOLDB = "#F2C14E", GOLDD = "#B8862A", GOLDL = "#FFE08A";
const GREEN = "#3FD17A", GREEND = "#22A055", BLUE = "#5BC8FF", BLUED = "#2E8AC8", TEAL = "#3ABAB0", TEALD = "#24807A", ORANGE = "#FF9A2E", PURP = "#9A6AE0", PURPD = "#6E48B0";
const CAKE = "#FFE6B8", CAKED = "#E0B878", CHERRY = "#E8283C";
const GAS = "#7BE05A", GASD = "#3FAE3A", GASL = "#C4F5A0";                                          // the friendly comic gas cloud
const FRIDGE = "#F2F0E6", FRIDGED = "#C9C4B2", FRIDGEL = "#FFFFFF", CHROME = "#C8D4E2", CHROMED = "#8A9AB0";
const BOARD = "#2E4A3C", BOARDD = "#1E3428", CHALK = "#F4F6EE", NEWS = "#EFE8D6", NEWSD = "#C8BEA4", BLUEP = "#2F5FA8", BLUEPD = "#1E4282", BLUEPL = "#8FB8EE";
const CYL = "#8C9A4E", CYLD = "#5E6A2E", CYLL = "#B4C274", NCYL = "#6ACBF2", NCYLD = "#2E92C2", NCYLL = "#B8ECFF", BULB = "#FFE97A", BULBD = "#E0B21E";
const BRICK = "#B0573A", BRICKD = "#7E3722", LEATH = "#8A4E2A", LEATHD = "#5A2E12", LEATHL = "#B2744A", CAB = "#6E7E94", CABD = "#4A5870", CABL = "#93A3B8";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.1], ["c03", 2.0], ["c04", 2.0], ["c05", 2.7], ["c06", 2.3], ["c07", 2.7], ["c08", 1.9], ["c09", 1.9],
  ["c10", 1.9], ["c11", 1.9], ["c12", 2.4], ["c13", 2.3], ["c14", 1.7], ["c15", 2.3], ["c16", 2.5], ["c17", 3.0], ["c18", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c18[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, parlament: C.c02, chaos: C.c03, gewusel: C.c04, ingenieur: C.c05, bahn: C.c06, mast: C.c07, stopp: C.c08, vorsicht: C.c09,
  nacht: C.c10, rotgruen: C.c11, polizist: C.c12, lange: C.c13, verrueckt: C.c14, warten: C.c15, auto: C.c16, frage: [C.c17[0], DUR],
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

// ================= shared small helpers =================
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
// ================= own drawings (Folge 47, the first traffic light, London 1868) =================
// a union of circles with ONE outline (outline circles under a clipped fill), a darker underside and light highlights
const puffs = (id, cs, col, cd, cl, ow = 12) => {
  const x0 = Math.min(...cs.map(([x, , r]) => x - r)), x1 = Math.max(...cs.map(([x, , r]) => x + r));
  const y0 = Math.min(...cs.map(([, y, r]) => y - r)), y1 = Math.max(...cs.map(([, y, r]) => y + r));
  const w = x1 - x0, h = y1 - y0;
  return `<defs><clipPath id="${id}-pc">${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}"/>`).join("")}</clipPath></defs>
  ${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="${ow}"/>`).join("")}
  <g clip-path="url(#${id}-pc)"><path d="M${f1(x0 - 10)} ${f1(y0 - 10)} H${f1(x1 + 10)} V${f1(y1 + 10)} H${f1(x0 - 10)} Z" fill="${col}"/>
  <path d="${ell(x0 + w * 0.55, y1 + h * 0.08, w * 0.6, h * 0.36)}" fill="${cd}" opacity=".7"/>
  ${cl ? cs.map(([x, y, r]) => `<path d="${circ(x - r * 0.3, y - r * 0.34, r * 0.34)}" fill="${cl}" opacity=".75"/>`).join("") : ""}</g>`;
};
const HORSES = [["#C27A42", "#8E5228", "#E3A672", "#5A3418"], ["#F2E6D2", "#C8B89A", "#FFFFFF", "#8A7A66"], ["#6E4A34", "#4A2E1E", "#9A6E50", "#2E1A10"]];
const CARRS = [["#2E4E8A", "#1E3566", "#4E74B8"], ["#8E2A34", "#641A22", "#B8464E"], ["#2E6A4A", "#1C4A32", "#4E926A"]];
const MANE3 = "#2E1A10";
const MASTC = "#2E5A4A", MASTD = "#1C3A2E", MASTL = "#4E8A72";
const PARLC = "#4A3E6E", PARLD = "#342A52", PARLL = "#6A5E92", WIN = "#FFD98A";
const LAMPR = "#FF4A3A", LAMPRL = "#FFB09A", LAMPG = "#3FE07A", LAMPGL = "#B4FFD0", AMBER = "#FFB22E";

// ---------- a cute comic horse (side view, facing right); viewBox 300 x 300. Groups: <p>-hd head + neck (nods about the withers 190 120),
// <p>-lf / <p>-lb front / back legs (trot: they swing about the shoulder / hip), <p>-tl tail, <p>-pu pupil, <p>-ew eye white ----------
const HORSE = (p, o = {}) => { const [c, cd, cl, mn] = HORSES[o.v || 0];
  const leg = (x, y) => `<path d="${rr(x, y, 26, 96, 12)}" fill="${c}" stroke="${K}" stroke-width="7"/><path d="${rr(x - 2, y + 80, 30, 22, 7)}" fill="${MANE3}" stroke="${K}" stroke-width="6"/>`;
  return `<g id="${p}-tl"><path d="M64 128 Q18 116 20 172 Q22 206 46 222 Q36 186 52 164 Q60 152 70 148 Z" fill="${mn}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>
  <g id="${p}-lb">${leg(68, 166)}${leg(104, 172)}</g><g id="${p}-lf">${leg(168, 170)}${leg(202, 166)}</g>
  <path d="${ell(136, 148, 90, 56)}" fill="${c}" stroke="${K}" stroke-width="8"/><path d="${ell(146, 172, 60, 20)}" fill="${cl}" opacity=".45"/>
  <path d="M60 118 Q70 102 96 98" fill="none" stroke="${cl}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <g id="${p}-hd"><path d="M176 122 Q192 62 220 42 L254 70 Q228 98 226 150 Z" fill="${c}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${puffs(`${p}-mn`, [[214, 32, 14], [204, 52, 14], [196, 74, 14], [190, 96, 13], [186, 116, 11]], mn, MANE3, null, 8)}
  <path d="M222 30 L222 2 L242 24 Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M226 22 L226 10 L234 20 Z" fill="${cd}"/>
  <path d="M212 30 Q240 12 266 30 L292 70 Q302 94 280 102 Q260 108 246 94 L214 62 Q202 44 212 30 Z" fill="${c}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(278, 86, 22, 17)}" fill="${cl}" stroke="${K}" stroke-width="5"/><path d="${ell(286, 82, 4, 3)}" fill="${K}"/>
  <path d="M272 98 Q280 102 288 98" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
  <path d="${ell(256, 72, 9, 5)}" fill="#FF8AA0" opacity=".6"/>
  <g id="${p}-ew"><path d="${circ(238, 46, 14)}" fill="#fff" stroke="${K}" stroke-width="5"/><g id="${p}-pu"><path d="${circ(242, 47, 7.5)}" fill="${K}"/><path d="${circ(245, 43, 2.6)}" fill="#fff"/></g></g>
  <path d="M184 104 Q206 124 232 112" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/><path d="${circ(206, 116, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="3"/></g>`; };
const HORSESV = (p, o) => SV(300, 300, HORSE(p, o));
// ---------- a spoked carriage wheel; group id spins about its centre ----------
const WHEEL = (id, cx, cy, r, col) => `<g id="${id}"><path d="${circ(cx, cy, r)}" fill="none" stroke="${K}" stroke-width="${f1(r * 0.3)}"/><path d="${circ(cx, cy, r)}" fill="none" stroke="${col}" stroke-width="${f1(r * 0.16)}"/>
  ${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<path d="M${cx} ${cy} L${f1(cx + r * 0.9 * Math.cos(a))} ${f1(cy + r * 0.9 * Math.sin(a))}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`; }).join("")}
  <path d="${circ(cx, cy, r * 0.22)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>`;
// ---------- a person: ONLY a silhouette; viewBox 120 x 320; o.hat "top" (top hat), "bonnet" (lady with a bonnet and a long dress),
// "bowler"; groups <p>-ht hat, <p>-l0 / <p>-l1 legs (walk: swing about the hip 60 240) ----------
const PERSON = (p, o = {}) => { const hat = o.hat || "top", col = o.col || SIL, cl = o.cl || SILL;
  const HAT = { top: `<path d="${rr(38, 2, 44, 52, 4)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M40 40 H80" stroke="${RED}" stroke-width="6"/><path d="${rr(24, 50, 72, 11, 5)}" fill="${col}" stroke="${K}" stroke-width="6"/>`,
    bowler: `<path d="M34 58 Q34 20 60 20 Q86 20 86 58 Z" fill="${col}" stroke="${K}" stroke-width="6"/><path d="${rr(24, 52, 72, 10, 5)}" fill="${col}" stroke="${K}" stroke-width="6"/>`,
    bonnet: `<path d="M30 92 Q26 44 60 40 Q96 44 92 88 Q80 62 60 62 Q40 62 30 92 Z" fill="${cl}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 78 Q60 96 88 78" fill="none" stroke="${PINK}" stroke-width="6" stroke-linecap="round"/>` }[hat];
  const body = hat === "bonnet" ? `<path d="M40 112 Q60 104 80 112 L88 170 L112 300 H8 L32 170 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M34 196 H86" stroke="${cl}" stroke-width="6"/>`
    : `<g id="${p}-l0"><path d="${rr(36, 236, 20, 74, 9)}" fill="${col}" stroke="${K}" stroke-width="6"/></g><g id="${p}-l1"><path d="${rr(64, 236, 20, 74, 9)}" fill="${col}" stroke="${K}" stroke-width="6"/></g>
  <path d="M30 118 Q60 104 90 118 L100 252 H20 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M60 118 V250" stroke="${cl}" stroke-width="5"/>`;
  return SV(120, 320, `${body}<path d="${circ(60, 88, 25)}" fill="${col}" stroke="${K}" stroke-width="6"/><g id="${p}-ht">${HAT}</g>${o.cane ? `<path d="M100 150 L110 304" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` : ""}`); };
// a flying top hat (viewBox 100 x 90)
const FHAT = (col = SIL) => SV(100, 90, `<path d="${rr(28, 6, 44, 56, 5)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M30 46 H70" stroke="${RED}" stroke-width="7"/><path d="${rr(12, 58, 76, 13, 6)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M36 14 V40" stroke="${SILL}" stroke-width="5" stroke-linecap="round"/>`);
// ---------- a carriage with a coachman silhouette (top hat) and a cute horse in front; viewBox 600 x 320.
// Groups <p>-c0 / <p>-c1 wheels, <p>-cm coachman, horse groups <p>-h-* ----------
const HCART = (p, o = {}) => { const [b, bd, bl] = CARRS[o.c || 0];
  const cart = `<path d="M246 196 L330 178" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M246 196 L330 178" stroke="${WOODL}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-cm"><path d="M222 96 Q226 58 246 54 Q266 58 270 96 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${circ(246, 44, 16)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(232, 0, 28, 34, 3)}" fill="${SIL}" stroke="${K}" stroke-width="5"/><path d="${rr(222, 30, 48, 8, 4)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="M262 80 Q290 60 300 40" stroke="${K}" stroke-width="4" fill="none"/></g>
  <path d="${rr(216, 92, 64, 18, 6)}" fill="${bd}" stroke="${K}" stroke-width="6"/>
  <path d="M34 100 H226 Q246 100 246 120 V204 Q246 222 228 222 H44 Q26 222 26 204 V114 Q26 100 34 100 Z" fill="${b}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(16, 78, 222, 28, 12)}" fill="${bd}" stroke="${K}" stroke-width="7"/><path d="M40 86 H214" stroke="${bl}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(50, 120, 74, 56, 10)}" fill="#FFE8B0" stroke="${K}" stroke-width="6"/><path d="M87 120 V176" stroke="${K}" stroke-width="4"/>
  <path d="${rr(140, 116, 88, 92, 10)}" fill="none" stroke="${bl}" stroke-width="6"/><path d="${circ(150, 164, 5)}" fill="${BRASS}"/>
  <path d="M34 196 H238" stroke="${BRASS}" stroke-width="6"/>
  ${WHEEL(`${p}-c0`, 74, 246, 56, WOODL)}${WHEEL(`${p}-c1`, 212, 258, 44, WOODL)}`;
  return SV(600, 320, `${cart}${nest(300, 14, 300, 300, 300, 300, HORSESV(`${p}-h`, { v: o.v || 0 }))}`); };
const HC = { w0: "74 246", w1: "212 258" }; // wheel centres (cart units)
// horse pivots inside HCART (horse units shifted by 300 14)
const HPIV = { hd: "190 120", lf: "190 176", lb: "98 172", tl: "66 140" };

// ---------- the parliament: a long generic neo-gothic hall with pinnacles and rows of lit windows, a square central tower and a tall clock
// tower with a lit clock face (no real details, no coat of arms); viewBox 920 x 560; groups <p>-hh / <p>-hm clock hands (origin 800 214) ----------
const PARL = (p) => { let pin = "", win = "";
  for (let x = 20; x <= 680; x += 44) pin += `<path d="M${x - 9} 312 L${x} 262 L${x + 9} 312 Z" fill="${PARLC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let r = 0; r < 3; r++) for (let x = 36; x < 690; x += 44) if (!(x > 140 && x < 250)) win += `<path d="M${x - 8} ${372 + r * 60} V${352 + r * 60} Q${x} ${340 + r * 60} ${x + 8} ${352 + r * 60} V${372 + r * 60} Z" fill="${WIN}" opacity="${[0.95, 0.7, 0.85][(x / 44 + r) % 3 | 0]}"/>`;
  return SV(920, 560, `<path d="M0 312 H700 V560 H0 Z" fill="${PARLC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${pin}${win}
  <path d="M0 540 H700" stroke="${PARLD}" stroke-width="14"/>
  <path d="M150 312 V140 H240 V312 Z" fill="${PARLD}" stroke="${K}" stroke-width="7"/><path d="M144 140 L150 96 H240 L246 140 Z" fill="${PARLC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[160, 195, 230].map((x) => `<path d="M${x - 8} 96 L${x} 66 L${x + 8} 96 Z" fill="${PARLC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}
  ${[0, 1, 2].map((r) => `<path d="${rr(172, 170 + r * 46, 14, 28, 7)}" fill="${WIN}"/><path d="${rr(204, 170 + r * 46, 14, 28, 7)}" fill="${WIN}"/>`).join("")}
  <path d="M752 560 V280 H848 V560 Z" fill="${PARLD}" stroke="${K}" stroke-width="8"/>
  ${[0, 1, 2, 3, 4].map((r) => `<path d="${rr(770, 300 + r * 50, 16, 30, 8)}" fill="${WIN}" opacity=".8"/><path d="${rr(814, 300 + r * 50, 16, 30, 8)}" fill="${WIN}" opacity=".8"/>`).join("")}
  <path d="${rr(738, 150, 124, 134, 8)}" fill="${PARLC}" stroke="${K}" stroke-width="8"/>
  <path d="${circ(800, 214, 50)}" fill="${CREAM}" stroke="${K}" stroke-width="8"/><path d="${circ(800, 214, 40)}" fill="none" stroke="${PARLL}" stroke-width="3"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<path d="M${f1(800 + 36 * Math.cos(a))} ${f1(214 + 36 * Math.sin(a))} L${f1(800 + 42 * Math.cos(a))} ${f1(214 + 42 * Math.sin(a))}" stroke="${K}" stroke-width="4"/>`; }).join("")}
  <g id="${p}-hh"><path d="M800 214 V184" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g><g id="${p}-hm"><path d="M800 214 V178" stroke="${K}" stroke-width="5" stroke-linecap="round" transform="rotate(120 800 214)"/></g>
  <path d="${circ(800, 214, 6)}" fill="${K}"/>
  <path d="M732 150 L756 112 H844 L868 150 Z" fill="${PARLD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(758, 76, 84, 40, 6)}" fill="${PARLC}" stroke="${K}" stroke-width="6"/>${[772, 800, 828].map((x) => `<path d="${rr(x - 6, 84, 12, 24, 6)}" fill="${WIN}"/>`).join("")}
  <path d="M752 78 L800 4 L848 78 Z" fill="${PARLC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M800 4 V-14" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  ${[744, 856].map((x) => `<path d="M${x - 8} 150 L${x} 118 L${x + 8} 150 Z" fill="${PARLC}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}`); };
const CLOUD = (col = "#FFF6EC", cd = "#E8D2C8") => SV(300, 140, puffs("cl" + col.slice(1) + cd.slice(1), [[80, 90, 46], [150, 70, 58], [220, 88, 46], [120, 100, 36], [190, 104, 36]], col, cd, "#FFFFFF", 10));
const BIRD = () => SV(80, 40, `<path d="M4 24 Q22 4 40 22 Q58 4 76 24" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);

// ---------- the engineer: ONLY a silhouette bust (facing right) with a top hat, mutton-chop whiskers, a high collar and a bow tie, one hand at
// the chin (thinking); viewBox 320 x 460; groups <p>-hd head and hat (nods about 160 300), <p>-ar arm (about 110 450) ----------
const ENG = (p) => SV(320, 460, `<path d="M24 460 Q22 352 98 320 Q160 302 222 320 Q298 352 296 460 Z" fill="${SILD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M120 320 L160 396 L200 320" fill="none" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/><path d="M160 396 V460" stroke="${SILL}" stroke-width="5"/>
  <path d="M136 318 L160 342 L184 318 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M142 334 L160 344 L142 354 Z M178 334 L160 344 L178 354 Z" fill="${RED}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${rr(138, 266, 46, 60, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="M112 204 Q110 120 166 118 Q226 120 228 200 Q228 262 176 282 Q122 280 112 204 Z" fill="${SIL}" stroke="${K}" stroke-width="7"/>
  <path d="M226 190 Q252 204 232 222 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${puffs(`${p}-wh`, [[128, 236, 22], [140, 262, 20], [120, 212, 16], [158, 276, 16]], SILD, SILD, null, 8)}
  <path d="${rr(114, 18, 104, 104, 8)}" fill="${SILD}" stroke="${K}" stroke-width="7"/><path d="M118 92 H214" stroke="${RED}" stroke-width="10"/>
  <path d="${rr(86, 112, 160, 18, 9)}" fill="${SILD}" stroke="${K}" stroke-width="7"/><path d="M134 30 V84" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/></g>
  <g id="${p}-ar">${outl("M110 450 Q196 410 236 300", SILL, 42, 10)}<path d="${circ(238, 292, 26)}" fill="${SILL}" stroke="${K}" stroke-width="6"/></g>`);
// ---------- the idea bulb (a comic symbol): glass, filament, screw base, rays; viewBox 220 x 300; <p>-gw glow, <p>-ry rays ----------
const BULB2 = (p) => SV(220, 300, `<g id="${p}-ry">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.95 + i * 0.1375); return `<path d="M${f1(110 + 104 * Math.cos(a))} ${f1(104 + 104 * Math.sin(a))} L${f1(110 + 136 * Math.cos(a))} ${f1(104 + 136 * Math.sin(a))}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M${f1(110 + 104 * Math.cos(a))} ${f1(104 + 104 * Math.sin(a))} L${f1(110 + 136 * Math.cos(a))} ${f1(104 + 136 * Math.sin(a))}" stroke="${YEL}" stroke-width="8" stroke-linecap="round"/>`; }).join("")}</g>
  <path id="${p}-gw" d="${circ(110, 104, 92)}" fill="${BULB}" opacity=".35"/>
  <path d="M110 24 Q176 24 180 100 Q180 142 146 170 V196 H74 V170 Q40 142 40 100 Q44 24 110 24 Z" fill="${BULB}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M70 70 Q80 48 104 42" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
  <path d="M86 170 L94 120 Q110 100 126 120 L134 170" fill="none" stroke="${HEAT}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${rr(70, 194, 80, 60, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="8"/><path d="M72 214 H148 M72 234 H148" stroke="${STEELD}" stroke-width="6"/>
  <path d="M90 254 H130 L122 276 H98 Z" fill="${IRON}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

// ---------- a railway semaphore signal: lattice post, a red arm with a white stripe on a pivot (group <p>-arm, origin 196 150), the
// spectacle with red and green glasses, a lamp, a small ladder; viewBox 380 x 760 ----------
const RAILSIG = (p) => SV(380, 760, `<path d="M150 740 L168 110 H208 L226 740 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${Array.from({ length: 12 }, (_, i) => `<path d="M${170 - i * 1.2} ${150 + i * 50} L${206 + i * 1.2} ${175 + i * 50} M${206 + i * 1.2} ${150 + i * 50} L${170 - i * 1.2} ${175 + i * 50}" stroke="${IRONL}" stroke-width="5"/>`).join("")}
  <path d="M120 760 L130 716 H246 L256 760 Z" fill="${CABD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M232 250 V700 M262 250 V700" stroke="${K}" stroke-width="7"/>${Array.from({ length: 10 }, (_, i) => `<path d="M232 ${270 + i * 45} H262" stroke="${K}" stroke-width="6"/>`).join("")}
  <path d="${rr(150, 236, 76, 64, 10)}" fill="${IROND}" stroke="${K}" stroke-width="7"/><path id="${p}-lm" d="${circ(188, 268, 20)}" fill="${YEL}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(188, 96, 20)}" fill="${IRONL}" stroke="${K}" stroke-width="6"/><path d="M188 76 V56" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <g id="${p}-arm"><path d="${rr(196, 130, 180, 40, 8)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="M324 134 V166 M342 134 V166" stroke="#fff" stroke-width="12"/>
  <path d="M120 130 H186 V196 Q150 204 120 180 Z" fill="${IROND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${circ(140, 152, 13)}" fill="${LAMPR}" stroke="${K}" stroke-width="4"/><path d="${circ(162, 178, 11)}" fill="${LAMPG}" stroke="${K}" stroke-width="4"/>
  <path d="${circ(196, 150, 12)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>`);
// ---------- a small cute steam locomotive (facing right); viewBox 380 x 250; groups <p>-w0..2 wheels ----------
const LOCO = (p) => SV(380, 250, `<path d="${rr(20, 40, 110, 140, 12)}" fill="${CARRS[2][0]}" stroke="${K}" stroke-width="8"/><path d="${rr(8, 24, 134, 26, 10)}" fill="${CARRS[2][1]}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(40, 66, 70, 52, 8)}" fill="#FFE8B0" stroke="${K}" stroke-width="6"/>
  <path d="${rr(120, 86, 220, 96, 46)}" fill="${CARRS[2][0]}" stroke="${K}" stroke-width="8"/><path d="M160 92 V178 M220 90 V180 M280 92 V178" stroke="${BRASS}" stroke-width="7"/>
  <path d="M286 86 L282 30 H322 L318 86 Z" fill="${IRON}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(274, 20, 56, 16, 6)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(200, 78, 16)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="M340 160 L370 196 H330 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M20 184 H350" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
  ${WHEEL(`${p}-w0`, 78, 204, 38, RED)}${WHEEL(`${p}-w1`, 190, 210, 32, RED)}${WHEEL(`${p}-w2`, 280, 210, 32, RED)}
  <path d="M78 204 H280" stroke="${STEEL}" stroke-width="8" stroke-linecap="round"/>`);
const TRACK = () => SV(880, 100, `<path d="M0 64 H880" stroke="${K}" stroke-width="10"/>${Array.from({ length: 16 }, (_, i) => `<path d="${rr(10 + i * 55, 44, 34, 46, 5)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M0 40 H880" stroke="${K}" stroke-width="16"/><path d="M0 38 H880" stroke="${STEELL}" stroke-width="7"/>`);
const STEAM = (p, n = 4) => SV(300, 300, puffs(p, [[150, 250, 40], [120, 190, 48], [170, 140, 52], [130, 70, 56]].slice(0, n), "#F4F6FA", "#C8CEDC", "#FFFFFF", 10));

// ---------- the first traffic light: a tall cast-iron mast (dark green with gold rings), a lantern on top with a glass that shows red or green
// (groups <p>-lr red glass, <p>-lg green glass, <p>-lt the turning glass drum, <p>-gw glow), two semaphore arms on pivots (<p>-al left, origin
// 244 213; <p>-ar right, origin 276 213; 0 = horizontal = stop, +-45 = slanted = caution, +-90 = hanging down), optional lever at the base
// (<p>-lv, origin 330 800); viewBox 520 x 860 ----------
const MPIV = { al: "244 213", ar: "276 213", lv: "330 800", lt: "260 126" };
const MAST = (p, o = {}) => SV(520, 860, `<g id="${p}-gw"><path d="${circ(260, 126, 130)}" fill="${o.glow || LAMPR}" opacity=".18"/><path d="${circ(260, 126, 88)}" fill="${o.glow || LAMPR}" opacity=".25"/></g>
  <path d="M196 850 L206 790 H314 L324 850 Z" fill="${MASTD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${rr(212, 730, 96, 70, 10)}" fill="${MASTC}" stroke="${K}" stroke-width="8"/>
  <path d="M226 250 H294 L304 736 H216 Z" fill="${MASTC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M240 262 L236 724" stroke="${MASTL}" stroke-width="8" stroke-linecap="round"/>
  ${[330, 480, 630].map((y) => `<path d="${rr(214, y, 92, 18, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/>`).join("")}
  ${o.lever ? `<g id="${p}-lv"><path d="M330 800 L398 700" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M330 800 L398 700" stroke="${STEEL}" stroke-width="8" stroke-linecap="round"/><path d="${circ(400, 697, 15)}" fill="${RED}" stroke="${K}" stroke-width="6"/></g>
  <path d="${rr(300, 780, 44, 40, 8)}" fill="${MASTD}" stroke="${K}" stroke-width="6"/><path d="${circ(330, 800, 9)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>` : ""}
  <path d="${rr(206, 196, 108, 60, 12)}" fill="${BRASS}" stroke="${K}" stroke-width="8"/><path d="M216 214 H304" stroke="${BRASSL}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-al"><path d="${rr(44, 196, 204, 34, 10)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="${rr(70, 206, 140, 14, 7)}" fill="#fff"/><path d="${circ(244, 213, 13)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>
  <g id="${p}-ar"><path d="${rr(272, 196, 204, 34, 10)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="${rr(310, 206, 140, 14, 7)}" fill="#fff"/><path d="${circ(276, 213, 13)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/></g>
  <path d="${rr(212, 168, 96, 30, 8)}" fill="${MASTD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(214, 72, 92, 100, 14)}" fill="${MASTD}" stroke="${K}" stroke-width="8"/>
  <g id="${p}-lt"><path id="${p}-lg" d="${rr(230, 86, 60, 74, 10)}" fill="${LAMPG}" stroke="${K}" stroke-width="5"/><path id="${p}-lr" d="${rr(230, 86, 60, 74, 10)}" fill="${o.off ? "#7A4A4A" : LAMPR}" stroke="${K}" stroke-width="5"/>
  <path d="M240 98 Q244 92 252 92" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></g>
  <path d="M206 76 Q260 18 314 76 Z" fill="${MASTC}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(260, 24, 11)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/>`);

// ---------- the policeman: ONLY a silhouette (facing right) with the tall domed helmet (no badge), a belted tunic; one arm reaches forward to
// the lever (group <p>-ar, origin 120 150); viewBox 220 x 460 ----------
const COP = (p) => SV(220, 460, `<path d="${rr(64, 330, 34, 124, 12)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${rr(112, 330, 34, 124, 12)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="M60 146 Q104 130 150 146 L162 344 H50 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M54 272 H158" stroke="${K}" stroke-width="12"/><path d="${rr(96, 262, 22, 20, 4)}" fill="${STEEL}" stroke="${K}" stroke-width="4"/>
  ${[176, 208, 240].map((y) => `<path d="${circ(106, y, 5)}" fill="${STEEL}"/>`).join("")}
  <path d="${circ(106, 112, 30)}" fill="${SIL}" stroke="${K}" stroke-width="7"/><path d="M134 110 Q146 118 134 128 Z" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="M70 96 Q70 24 106 20 Q142 24 142 96 Z" fill="${SILD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(62, 90, 88, 14, 7)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(106, 16, 8)}" fill="${SILD}" stroke="${K}" stroke-width="5"/><path d="M86 40 Q92 30 102 28" fill="none" stroke="${SILL}" stroke-width="6" stroke-linecap="round"/>
  <g id="${p}-ar">${outl("M120 160 Q176 220 204 250", SILL, 36, 10)}<path d="${circ(206, 252, 20)}" fill="${SILL}" stroke="${K}" stroke-width="6"/></g>`);

// ---------- the wall calendar: red binding with rings, a stack of sheets (grids of day boxes, no words); viewBox 380 x 440.
// The header carries the plate "1868" (HTML plate over the binding) ----------
const CALSHEET = (p, n = 0) => SV(320, 330, `<path d="${rr(6, 6, 308, 318, 14)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M6 60 H314" stroke="${PAPERD}" stroke-width="5"/>
  <path d="${rr(40, 18, 240, 28, 10)}" fill="${[SILL, TEAL, PURP][n % 3]}" opacity=".6"/>
  ${Array.from({ length: 30 }, (_, i) => `<path d="${rr(24 + (i % 6) * 46, 78 + Math.floor(i / 6) * 46, 36, 36, 6)}" fill="${i % 6 === 5 ? "#FFD6D0" : "#EEF0F6"}" stroke="${PAPERD}" stroke-width="3"/>`).join("")}
  <path d="${circ(24 + ((n * 4 + 2) % 6) * 46 + 18, 78 + ((n + 2) % 5) * 46 + 18, 24)}" fill="none" stroke="${RED}" stroke-width="6"/>`);
const CALBACK = () => SV(380, 440, `<path d="${rr(20, 60, 340, 370, 18)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="${rr(10, 14, 360, 92, 18)}" fill="${RED}" stroke="${K}" stroke-width="8"/>
  ${[80, 190, 300].map((x) => `<path d="${rr(x - 10, 0, 20, 40, 10)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/>`).join("")}`);

// ---------- the hourglass: wooden frame, glass, sand on top (<p>-st, shrinks) and below (<p>-sb, grows), a thin stream; viewBox 220 x 340 ----------
const HOURG = (p) => SV(220, 340, `<path d="M52 40 Q52 150 104 170 Q52 190 52 300 H168 Q168 190 116 170 Q168 150 168 40 Z" fill="#E6F4FF" stroke="${K}" stroke-width="8" stroke-linejoin="round" opacity=".95"/>
  <g id="${p}-st"><path d="M64 70 Q70 140 110 164 Q150 140 156 70 Z" fill="${GOLDB}" stroke="${GOLDD}" stroke-width="4"/></g>
  <path id="${p}-sr" d="M110 166 V292" stroke="${GOLDB}" stroke-width="5"/>
  <g id="${p}-sb"><path d="M62 296 Q110 224 158 296 Z" fill="${GOLDB}" stroke="${GOLDD}" stroke-width="4"/></g>
  <path d="M70 60 Q72 100 92 130" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(20, 14, 180, 30, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(20, 296, 180, 30, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
  <path d="M38 44 V296 M182 44 V296" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M38 44 V296 M182 44 V296" stroke="${WOODL}" stroke-width="8" stroke-linecap="round"/>`);

// ---------- the horse close-up (bust facing right): big eye (<p>-ew white, <p>-pu pupil), ears (<p>-er), mane, a bridle; viewBox 400 x 460 ----------
const HBUST = (p, o = {}) => { const [c, cd, cl, mn] = HORSES[o.v || 0];
  return SV(400, 460, `<path d="M20 460 Q30 300 110 230 L200 200 Q250 300 250 460 Z" fill="${c}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M70 420 Q90 320 140 270" fill="none" stroke="${cl}" stroke-width="12" stroke-linecap="round" opacity=".6"/>
  ${puffs(`${p}-mn`, [[120, 110, 30], [104, 160, 32], [92, 212, 32], [84, 266, 30], [80, 318, 28], [78, 368, 24]], mn, MANE3, null, 10)}
  <g id="${p}-er"><path d="M150 100 L140 20 L196 80 Z" fill="${c}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M154 82 L150 44 L178 76 Z" fill="${cd}"/></g>
  <path d="M130 100 Q196 60 254 100 L356 220 Q384 262 352 290 Q316 316 276 286 L150 212 Q106 170 130 100 Z" fill="${c}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="${ell(336, 256, 50, 38)}" fill="${cl}" stroke="${K}" stroke-width="7"/><path d="${ell(352, 244, 9, 6)}" fill="${K}"/><path d="M316 280 Q336 292 356 282" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  <path d="${ell(282, 190, 16, 9)}" fill="#FF8AA0" opacity=".6"/>
  <path d="M166 96 Q160 160 184 222 L292 212" fill="none" stroke="#5A3418" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${circ(184, 222, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="4"/>
  <g id="${p}-ew"><path d="${circ(212, 140, 30)}" fill="#fff" stroke="${K}" stroke-width="7"/><g id="${p}-pu"><path d="${circ(218, 142, 15)}" fill="${K}"/><path d="${circ(224, 134, 5)}" fill="#fff"/></g></g>
  <path id="${p}-br" d="M184 104 Q210 92 238 104" fill="none" stroke="${MANE3}" stroke-width="9" stroke-linecap="round"/>`); };

// ---------- an old motor car around 1886 (generic, NO brand): big spoked wheels, a carriage-like body with a tufted bench, a tiller,
// a brass lamp, a driver silhouette with a cap and goggles; o.ghost: a dashed white outline only; viewBox 560 x 360; wheels <p>-w0 / <p>-w1 ----------
const CAR = (p, o = {}) => { const g = !!o.ghost;
  const F = (c) => (g ? "none" : c), S = g ? `stroke="#fff" stroke-dasharray="18 14"` : `stroke="${K}"`;
  const wheel = (id, cx, cy, r) => g ? `<path d="${circ(cx, cy, r)}" fill="none" ${S} stroke-width="10"/>` : WHEEL(id, cx, cy, r, IRONL);
  return SV(560, 360, `${g ? "" : `<g id="${p}-dr"><path d="M196 150 Q200 100 232 96 Q264 100 268 150 Z" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${circ(232, 80, 22)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M208 70 Q232 50 256 70 L262 78 H204 Z" fill="${SILD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${rr(226, 76, 32, 14, 7)}" fill="${STEEL}" stroke="${K}" stroke-width="4"/>
  <path d="M262 124 Q300 112 322 122" fill="none" stroke="${SILL}" stroke-width="16" stroke-linecap="round"/></g>`}
  <path d="M322 124 L352 214" ${S} stroke-width="9" stroke-linecap="round"/><path d="M306 120 H338" ${S} stroke-width="9" stroke-linecap="round"/>
  <path d="M150 100 Q150 80 170 80 H196 Q212 80 212 100 V170 H150 Z" fill="${F(VELV)}" ${S} stroke-width="7" stroke-linejoin="round"/>
  ${g ? "" : `<path d="M160 100 H204 M160 130 H204" stroke="${VELVD}" stroke-width="5"/>`}
  <path d="M70 170 H420 Q470 170 476 216 L480 240 H60 Q48 204 70 170 Z" fill="${F(CARRS[1][0])}" ${S} stroke-width="8" stroke-linejoin="round"/>
  ${g ? "" : `<path d="M84 190 H460" stroke="${BRASS}" stroke-width="6"/><path d="${rr(100, 196, 120, 30, 8)}" fill="none" stroke="${CARRS[1][2]}" stroke-width="5"/>`}
  <path d="M420 170 Q440 120 470 118" fill="none" ${S} stroke-width="8" stroke-linecap="round"/>
  <g id="${p}-lp"><path d="${rr(440, 132, 44, 38, 8)}" fill="${F(BRASS)}" ${S} stroke-width="6"/><path d="${circ(486, 151, 12)}" fill="${F(BULB)}" ${S} stroke-width="5"/></g>
  <path d="M40 250 H500" ${S} stroke-width="12" stroke-linecap="round"/>
  ${wheel(`${p}-w0`, 130, 276, 74)}${wheel(`${p}-w1`, 420, 292, 58)}
  ${g ? "" : `<path d="${rr(20, 236, 30, 14, 5)}" fill="${IRON}" stroke="${K}" stroke-width="5"/>`}`); };
const CARPIV = { w0: "130 276", w1: "420 292" };

// ---------- the modern traffic light (generic, no brand): housing with visors, red lit (<p>-r), amber (<p>-y), green (<p>-g) dim; a pole;
// viewBox 240 x 780 ----------
const TLIGHT = (p) => SV(240, 780, `<path d="${rr(100, 400, 40, 380, 12)}" fill="${IRONL}" stroke="${K}" stroke-width="8"/><path d="M112 410 V770" stroke="${CABL}" stroke-width="6"/>
  <path d="${rr(34, 14, 172, 400, 30)}" fill="#2A2E3A" stroke="${K}" stroke-width="9"/><path d="M54 30 V396" stroke="#3E4456" stroke-width="8" stroke-linecap="round"/>
  ${[[90, "r", RED, "#6A2A2A"], [212, "y", AMBER, "#6A5020"], [334, "g", GREEN, "#1E5A36"]].map(([y, k, on, off]) => `<path d="${circ(120, y, 48)}" fill="#14161E" stroke="${K}" stroke-width="6"/>
  <path id="${p}-${k}0" d="${circ(120, y, 40)}" fill="${off}"/><path id="${p}-${k}" d="${circ(120, y, 40)}" fill="${on}" opacity="${k === "r" ? 1 : 0}"/>
  <path d="M74 ${y - 30} Q120 ${y - 70} 166 ${y - 30} L176 ${y - 48} Q120 ${y - 92} 64 ${y - 48} Z" fill="#20242E" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}
  <path d="M96 66 Q104 56 116 56" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`);
// the waiting display: a dark box with 8 segments that light up one after another (<p>-b0..7) and a small hourglass icon; viewBox 460 x 170
const WAITBOX = (p) => SV(460, 170, `<path d="${rr(8, 8, 444, 154, 24)}" fill="#2A2E3A" stroke="${K}" stroke-width="9"/>
  <path d="M40 46 H80 L62 84 L80 122 H40 L58 84 Z" fill="none" stroke="${YEL}" stroke-width="7" stroke-linejoin="round"/>
  ${Array.from({ length: 8 }, (_, i) => `<path d="${rr(104 + i * 41, 50, 32, 70, 8)}" fill="#3E4456"/><path id="${p}-b${i}" d="${rr(104 + i * 41, 50, 32, 70, 8)}" fill="${YEL}" opacity="0"/>`).join("")}`);
const EXCL = (col = YEL) => SV(60, 140, `<path d="M18 10 H42 L36 92 H24 Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(30, 118, 13)}" fill="${col}" stroke="${K}" stroke-width="7"/>`);
const MOON = () => SV(200, 200, `<path d="${circ(100, 100, 70)}" fill="#FFF3C4" stroke="${K}" stroke-width="8"/><path d="${circ(76, 80, 14)}" fill="#EAD9A0"/><path d="${circ(118, 124, 18)}" fill="#EAD9A0"/><path d="${circ(124, 70, 8)}" fill="#EAD9A0"/>`);

// ---------- small extra drawings for the scenes ----------
const flipSV = (svg, w) => svg.replace(/^(<svg[^>]*>)/, `$1<g transform="translate(${w} 0) scale(-1 1)">`).replace(/<\/svg>$/, "</g></svg>");
// a rider: ONLY a silhouette with a top hat on a cute horse; viewBox 300 x 380; horse groups <p>-h-*, rider <p>-rd (bobs)
const RIDER = (p) => SV(300, 380, `${nest(0, 80, 300, 300, 300, 300, HORSESV(`${p}-h`, { v: 2 }))}
  <g id="${p}-rd"><path d="M104 196 Q100 150 128 122 Q150 112 166 124 Q178 152 170 200 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M120 196 Q130 250 116 268" stroke="${K}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M120 196 Q130 250 116 268" stroke="${SIL}" stroke-width="14" stroke-linecap="round" fill="none"/>
  <path d="${circ(146, 98, 22)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${rr(126, 34, 40, 50, 4)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${rr(114, 78, 64, 10, 5)}" fill="${SILD}" stroke="${K}" stroke-width="5"/>
  <path d="M130 70 H162" stroke="${RED}" stroke-width="6"/>${outl("M160 140 Q196 160 222 150", SILL, 20, 8)}<path d="M222 150 L246 140" stroke="${K}" stroke-width="4"/></g>`);
// a thought bubble (cloud) with a dashed "ghost" car inside and a "?"; viewBox 500 x 340
const THINK = (p) => SV(500, 340, `${puffs(`${p}-cl`, [[110, 150, 80], [200, 110, 92], [310, 110, 92], [400, 150, 80], [260, 200, 96], [150, 210, 70], [370, 210, 70]], "#FFFFFF", "#DCE4F2", null, 10)}
  <path d="${circ(60, 300, 22)}" fill="#fff" stroke="${K}" stroke-width="8"/><path d="${circ(24, 330, 12)}" fill="#fff" stroke="${K}" stroke-width="6"/>
  <g id="${p}-gc">${nest(100, 70, 280, 180, 560, 360, CAR(`${p}-gcar`, { ghost: true }).replace(/#fff/g, SIL).replace(/stroke-width="(\d+)"/g, (m, w) => `stroke-width="${+w + 6}"`))}</g>
  <g id="${p}-q">${nest(388, 60, 70, 98, 100, 140, QM())}</g>`);
const cartSet = (p) => `      gsap.set("#${p}-c0", { svgOrigin: "${HC.w0}" }); gsap.set("#${p}-c1", { svgOrigin: "${HC.w1}" });
${horseSet(`${p}-h`)}`;
const horseSet = (hp) => `      gsap.set("#${hp}-hd", { svgOrigin: "${HPIV.hd}" }); gsap.set("#${hp}-lf", { svgOrigin: "${HPIV.lf}" }); gsap.set("#${hp}-lb", { svgOrigin: "${HPIV.lb}" }); gsap.set("#${hp}-tl", { svgOrigin: "${HPIV.tl}" });`;
// a cheerful trot in place: legs swing, head nods, tail swishes (every loop over whole periods, ends in the start pose)
const horseLoop = (hp, t0, d, per = 0.5, a = 1) => `${loopKF(`#${hp}-lf`, `{ rotation: [0, ${9 * a}, 0, ${-9 * a}, 0] }`, t0, d, per)}
${loopKF(`#${hp}-lb`, `{ rotation: [0, ${-9 * a}, 0, ${9 * a}, 0] }`, t0, d, per)}
${loopKF(`#${hp}-hd`, `{ rotation: [0, ${-5 * a}, 0] }`, t0, d, per / 2)}
${loopKF(`#${hp}-tl`, "{ rotation: [0, 12, 0, -8, 0] }", t0, d, per * 1.4)}`;
const spin = (sel, t0, d, turns) => `      tl.fromTo("${sel}", { rotation: 0 }, { rotation: ${turns * 360}, duration: ${d}, ease: "none", immediateRender: true }, ${t0});`;
const cartLoop = (p, t0, d, turns = 1, per = 0.5, a = 1) => `${spin(`#${p}-c0`, t0, d, turns)}
${spin(`#${p}-c1`, t0, d, f2(turns * 1.27))}
${horseLoop(`${p}-h`, t0, d, per, a)}`;

// ================= HOOK picture (frame 0 = thumbnail motif): the mast with its arms out and the red gas lantern, a cute horse with a
// carriage in front of it, a "?" over the horse =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-ms`, cls, 100, 790, 410, 678, MAST(`${p}-ms`), "50% 100%")}
${box(`${p}-ca`, cls, 370, 1080, 610, 325, HCART(`${p}-ca`, { c: 1, v: 0 }), "50% 100%")}
${box(`${p}-q0`, cls, 860, 930, 90, 126, QM(), "50% 100%")}
${SPARKS(p, [[580, 900], [130, 1040], [800, 980]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["ms", "ms-gw", "ca", "ca-h-hd", "ca-h-lf", "ca-h-lb", "ca-h-tl", "q0", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
${cartSet(`${p}-ca`)}
      gsap.set("#${p}-ms-gw", { svgOrigin: "${MPIV.lt}" });`;
// the horse nods, swishes its tail and lifts a hoof, the "?" wobbles, the lantern glows; every loop ends in the frame-0 state
const hookAnim = (p, d) => `${loopKF(`#${p}-ca-h-hd`, "{ rotation: [0, -6, 0] }", 0, d, 0.65)}
${loopKF(`#${p}-ca-h-tl`, "{ rotation: [0, 14, 0, -8, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-ca-h-lf`, "{ rotation: [0, 10, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-q0`, "{ rotation: [0, 10, 0, -10, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-ms-gw`, "{ scale: [1, 1.12, 1] }", 0, d, 0.65)}
${loopKF(`#${p}-ca`, "{ y: [0, -4, 0] }", 0, d, 0.65)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Ampelmast mit roter Gaslaterne, Pferd mit Kutsche, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= PARLAMENT: London at sunset - the parliament silhouette with the clock tower, clouds drift, birds, a small carriage (c02) =================
{
  const p = "parlament";
  const [s, d] = S(p);
  scenes.push(scene(p, "London: Parlaments-Silhouette mit Uhrturm, Wolken, kleine Kutsche", s, d, "",
    `${box("parlament-k0", "parlament-stk", 140, 640, 240, 112, CLOUD())}
${box("parlament-k1", "parlament-stk", 520, 680, 200, 93, CLOUD("#FFE9DA", "#E8C4B8"))}
${box("parlament-pa", "parlament-stk", 110, 730, 860, 523, PARL("parlament-pa"), "50% 100%")}
${box("parlament-b0", "", 420, 800, 70, 35, BIRD())}${box("parlament-b1", "", 500, 760, 56, 28, BIRD())}
${box("parlament-ca", "parlament-stk", 140, 1266, 300, 160, HCART("parlament-ca", { c: 0, v: 1 }), "50% 100%")}`,
    `      gsap.set("#parlament-pa-hh", { svgOrigin: "800 214" }); gsap.set("#parlament-pa-hm", { svgOrigin: "800 214" });
${cartSet("parlament-ca")}
${pop("#parlament-pa", 0, 0.9, 0.24, 0, 20)}${pop("#parlament-ca", 0.05, 0.85, 0.24, 0, 16)}
      tl.to("#parlament-pa-hm", { rotation: 360, duration: ${f2(d - 0.1)}, ease: "none" }, 0); tl.to("#parlament-pa-hh", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#parlament-k0", { x: 0 }, { x: 40, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#parlament-k1", { x: 0 }, { x: -36, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#parlament-ca", { x: 0 }, { x: 150, duration: ${d}, ease: "none", immediateRender: true }, 0);
${cartLoop("parlament-ca", 0, d, 2, 0.45)}
${[0, 1].map((i) => `      tl.fromTo("#parlament-b${i}", { x: 0, y: 0 }, { x: ${i ? 90 : 120}, y: ${i ? -20 : -30}, duration: ${d}, ease: "none", immediateRender: true }, 0);
${loopKF(`#parlament-b${i}`, "{ scaleY: [1, 0.5, 1] }", 0, d, 0.3 + i * 0.05)}`).join("\n")}`));
}

// ================= CHAOS: two carriages crosswise, the horses neigh ("!"), pedestrians hop aside, top hats fly (c03) =================
{
  const p = "chaos";
  const [s, d] = S(p);
  const HATS = [[230, 980, -30], [470, 930, 25], [800, 880, -20]];
  scenes.push(scene(p, "Chaos: Kutschen kreuz und quer, Huete fliegen, Pferde wiehern", s, d, "",
    `${box("chaos-a", "chaos-stk", 120, 700, 440, 235, HCART("chaos-a", { c: 0, v: 0 }), "50% 50%")}
${box("chaos-b", "chaos-stk", 500, 1040, 460, 245, flipSV(HCART("chaos-b", { c: 2, v: 1 }), 600), "50% 50%")}
${box("chaos-p0", "chaos-stk", 150, 1110, 100, 267, PERSON("chaos-p0", { hat: "top" }), "50% 100%")}
${box("chaos-p1", "chaos-stk", 300, 1150, 96, 256, PERSON("chaos-p1", { hat: "bonnet", col: "#5A3A6E", cl: "#8A6AA8" }), "50% 100%")}
${HATS.map(([x, y], i) => box(`chaos-h${i}`, "chaos-stk", x - 40, y - 36, 80, 72, FHAT(i === 1 ? "#4A2E1E" : SIL))).join("\n")}
${box("chaos-e0", "chaos-stk", 560, 700, 44, 102, EXCL())}${box("chaos-e1", "chaos-stk", 470, 1060, 44, 102, EXCL("#fff"))}`,
    `      gsap.set("#chaos-a", { rotation: -14 }); gsap.set("#chaos-b", { rotation: 12 });
${cartSet("chaos-a")}
${cartSet("chaos-b")}
      tl.fromTo("#chaos-a", { scale: 0.88 }, { scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#chaos-b", { scale: 0.88 }, { scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, 0.03);
${loopKF("#chaos-a", "{ rotation: [-14, -11, -14, -17, -14] }", 0.25, f2(d - 0.35), 0.5)}
${loopKF("#chaos-b", "{ rotation: [12, 15, 12, 9, 12] }", 0.25, f2(d - 0.35), 0.55)}
${loopKF("#chaos-a-h-hd", "{ rotation: [0, -14, 0] }", 0.1, f2(d - 0.2), 0.45)}
${loopKF("#chaos-b-h-hd", "{ rotation: [0, -12, 0] }", 0.15, f2(d - 0.25), 0.5)}
${horseLoop("chaos-a-h", 0.1, f2(d - 0.2), 0.3, 1.4)}
${horseLoop("chaos-b-h", 0.1, f2(d - 0.2), 0.34, 1.4)}
${[0, 1].map((i) => `${loopKF(`#chaos-p${i}`, `{ y: [0, ${i ? -26 : -34}, 0], rotation: [0, ${i ? 6 : -6}, 0] }`, f2(0.05 + i * 0.1), f2(d - 0.2 - i * 0.1), 0.42)}`).join("\n")}
${HATS.map(([, , r], i) => `      tl.fromTo("#chaos-h${i}", { y: 40, rotation: 0 }, { y: -70, rotation: ${r * 8}, duration: 0.7, ease: "power2.out", immediateRender: true }, ${f2(0.05 + i * 0.12)});
      tl.to("#chaos-h${i}", { y: 20, rotation: ${r * 14}, duration: ${f2(d - 0.9 - i * 0.12)}, ease: "sine.inOut" }, ${f2(0.75 + i * 0.12)});`).join("\n")}
${[0, 1].map((i) => `      tl.fromTo("#chaos-e${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.2 + i * 0.25)});
${loopKF(`#chaos-e${i}`, "{ rotation: [0, 12, 0, -12, 0] }", f2(0.45 + i * 0.25), f2(d - 0.55 - i * 0.25), 0.4)}`).join("\n")}`));
}

// ================= GEWUSEL: a busy row - pedestrians with top hats behind, a carriage and a rider in front, all bustling (c04) =================
{
  const p = "gewusel";
  const [s, d] = S(p);
  const PP = [[150, 820, "top", SIL], [330, 840, "bonnet", "#5A3A6E"], [560, 820, "bowler", "#3A2E4E"], [780, 830, "top", "#2E3A5E"]];
  scenes.push(scene(p, "Gewusel: Kutsche, Reiter, Fussgaenger mit Zylinder", s, d, "",
    `${PP.map(([x, y, h, c], i) => box(`gewusel-p${i}`, "gewusel-stk", x, y, 84, 224, PERSON(`gewusel-p${i}`, { hat: h, col: c, cl: h === "bonnet" ? "#8A6AA8" : SILL, cane: i === 3 }), "50% 100%")).join("\n")}
${box("gewusel-ca", "gewusel-stk", 100, 1110, 520, 277, HCART("gewusel-ca", { c: 1, v: 2 }), "50% 100%")}
${box("gewusel-rd", "gewusel-stk", 650, 1030, 292, 370, RIDER("gewusel-rd"), "50% 100%")}`,
    `${cartSet("gewusel-ca")}
${horseSet("gewusel-rd-h")}
${pop("#gewusel-ca", 0, 0.88, 0.22, 0, 18)}${pop("#gewusel-rd", 0.03, 0.88, 0.22, 0, 18)}
${PP.map((_, i) => `${pop(`#gewusel-p${i}`, f2(0.02 * i), 0.85, 0.22, 0, 14)}
${loopKF(`#gewusel-p${i}`, "{ y: [0, -10, 0] }", 0.25, f2(d - 0.35), 0.32 + i * 0.03)}
${PP[i][2] === "bonnet" ? loopKF(`#gewusel-p${i}`, "{ rotation: [0, 3, 0, -3, 0] }", 0.25, f2(d - 0.35), 0.64) : `      gsap.set(["#gewusel-p${i}-l0", "#gewusel-p${i}-l1"], { svgOrigin: "60 240" });
${loopKF(`#gewusel-p${i}-l0`, "{ rotation: [0, 14, 0, -14, 0] }", 0.25, f2(d - 0.35), 0.64 + i * 0.06)}
${loopKF(`#gewusel-p${i}-l1`, "{ rotation: [0, -14, 0, 14, 0] }", 0.25, f2(d - 0.35), 0.64 + i * 0.06)}`}
      tl.fromTo("#gewusel-p${i}", { x: 0 }, { x: ${[24, -20, 26, -18][i]}, duration: ${d}, ease: "none", immediateRender: true }, 0);`).join("\n")}
${cartLoop("gewusel-ca", 0.2, f2(d - 0.3), 2, 0.4)}
${horseLoop("gewusel-rd-h", 0.2, f2(d - 0.3), 0.36)}
${loopKF("#gewusel-rd-rd", "{ y: [0, -8, 0] }", 0.2, f2(d - 0.3), 0.36)}
${loopKF("#gewusel-ca", "{ y: [0, -5, 0] }", 0.2, f2(d - 0.3), 0.4)}`));
}

// ================= INGENIEUR: the railway engineer (silhouette with a top hat) thinks, an idea bulb lights up, name plate (c05) =================
{
  const p = "ingenieur";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ingenieur-Silhouette mit Zylinder, Gluehbirne, Namensschild John Peake Knight", s, d, "",
    `${box("ingenieur-en", "ingenieur-stk", 250, 790, 340, 489, ENG("ingenieur-en"), "50% 100%")}
${box("ingenieur-bu", "ingenieur-stk", 620, 770, 190, 259, BULB2("ingenieur-bu"), "50% 100%")}
${plate("ingenieur-pl", 190, 1288, 700, 112, "John Peake Knight", 76, `background:${CREAM};`, K)}
${SPARKS(p, [[180, 880], [900, 1120]], 40)}`,
    `      gsap.set("#ingenieur-en-hd", { svgOrigin: "160 300" }); gsap.set("#ingenieur-en-ar", { svgOrigin: "110 450" }); gsap.set("#ingenieur-bu-ry", { svgOrigin: "110 104" }); gsap.set("#ingenieur-bu-gw", { svgOrigin: "110 104" });
${pop("#ingenieur-en", 0, 0.88, 0.24, 0, 22)}
${popWhole("#ingenieur-bu", 0.3, -10, 0)}
      tl.fromTo("#ingenieur-bu-ry", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.5);
${loopKF("#ingenieur-bu-ry", "{ scale: [1, 1.1, 1] }", 0.75, f2(d - 0.85), 0.5)}
${loopKF("#ingenieur-bu-gw", "{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }", 0.75, f2(d - 0.85), 0.5)}
${loopKF("#ingenieur-bu", "{ y: [0, -10, 0] }", 0.6, f2(d - 0.7), 0.7)}
${popWhole("#ingenieur-pl", 0.2, -4, 0)}
${loopKF("#ingenieur-en-hd", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#ingenieur-en-ar", "{ rotation: [0, -4, 0] }", 0.3, f2(d - 0.4), 0.4)}
${loopKF("#ingenieur-pl", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0.5, f2(d - 0.6), 0.9)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= BAHN: a railway signal whose arm goes up and down, a little steam engine puffs on the track (c06) =================
{
  const p = "bahn";
  const [s, d] = S(p);
  scenes.push(scene(p, "Bahnsignal mit Arm, kleine Dampflok auf Gleis", s, d, "",
    `${box("bahn-st0", "bahn-stk", 330, 930, 150, 150, STEAM("bahn-st0p", 3), "50% 100%")}
${box("bahn-st1", "bahn-stk", 250, 760, 190, 190, STEAM("bahn-st1p", 4), "50% 100%")}
${box("bahn-sg", "bahn-stk", 600, 645, 300, 600, RAILSIG("bahn-sg"), "50% 100%")}
${box("bahn-tr", "bahn-stk", 100, 1300, 880, 100, TRACK())}
${box("bahn-lo", "bahn-stk", 110, 1090, 380, 250, LOCO("bahn-lo"), "50% 100%")}`,
    `      gsap.set("#bahn-sg-arm", { svgOrigin: "196 150" }); ["w0", "w1", "w2"].forEach((w, i) => gsap.set("#bahn-lo-" + w, { svgOrigin: ["78 204", "190 210", "280 210"][i] }));
${pop("#bahn-sg", 0, 0.9, 0.24, 0, 20)}${pop("#bahn-lo", 0.04, 0.88, 0.24, 0, 16)}
      tl.fromTo("#bahn-sg-arm", { rotation: 0 }, { keyframes: { rotation: [0, -40, -40, 0, 0, -40] }, duration: ${f2(d - 0.4)}, ease: "power2.inOut", immediateRender: true }, 0.25);
${["w0", "w1", "w2"].map((w, i) => spin(`#bahn-lo-${w}`, 0, d, i ? 2.4 : 2)).join("\n")}
${loopKF("#bahn-lo", "{ y: [0, -5, 0], scaleY: [1, 0.98, 1] }", 0.2, f2(d - 0.3), 0.3)}
${[0, 1].map((i) => `      tl.fromTo("#bahn-st${i}", { y: 40, scale: 0.6, opacity: 0.4 }, { y: -60, scale: 1.05, opacity: 1, duration: ${f2(d * 0.7)}, ease: "sine.out", immediateRender: true }, ${f2(i * 0.3)});`).join("\n")}
${loopKF("#bahn-sg-lm", "{ opacity: [1, 0.6, 1] }", 0.3, f2(d - 0.4), 0.5)}`));
}

// ================= MAST: the tall mast - its two arms fold out from the mast (c07) =================
{
  const p = "mast";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hoher Mast, zwei Arme klappen aus", s, d, "",
    `${box("mast-ms", "mast-stk", 300, 620, 480, 794, MAST("mast-ms", { off: true }), "50% 100%")}
${SPARKS(p, [[330, 870], [750, 870], [180, 1200], [900, 1250]], 44)}`,
    `      gsap.set("#mast-ms-al", { svgOrigin: "${MPIV.al}" }); gsap.set("#mast-ms-ar", { svgOrigin: "${MPIV.ar}" }); gsap.set("#mast-ms-gw", { opacity: 0 });
${pop("#mast-ms", 0, 0.92, 0.24, 0, 20)}
      tl.fromTo("#mast-ms-al", { rotation: -90 }, { rotation: 0, duration: 0.4, ease: "back.out(1.8)", immediateRender: true }, 0.45);
      tl.fromTo("#mast-ms-ar", { rotation: 90 }, { rotation: 0, duration: 0.4, ease: "back.out(1.8)", immediateRender: true }, 0.6);
${loopKF("#mast-ms-al", "{ rotation: [0, -5, 0] }", 1.1, f2(d - 1.2), 0.5)}
${loopKF("#mast-ms-ar", "{ rotation: [0, 5, 0] }", 1.15, f2(d - 1.25), 0.5)}
${loopKF("#mast-ms", "{ scaleY: [1, 1.01, 1] }", 0.3, f2(d - 0.4), 0.7)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#mast-s${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(i < 2 ? 0.85 + i * 0.15 : 0.2 + i * 0.1)});
${loopKF(`#mast-s${i}`, "{ rotation: [0, 45, 90], scale: [1, 0.6, 1] }", f2(1.2 + i * 0.05), f2(d - 1.3 - i * 0.05), 0.7)}`).join("\n")}`));
}

// ================= STOPP: arms out (horizontal) - the carriage rolls up and stops in front of the mast (c08) =================
const mastSet = (m) => `      gsap.set("#${m}-al", { svgOrigin: "${MPIV.al}" }); gsap.set("#${m}-ar", { svgOrigin: "${MPIV.ar}" }); gsap.set("#${m}-gw", { svgOrigin: "${MPIV.lt}" }); gsap.set("#${m}-lt", { svgOrigin: "${MPIV.lt}" });`;
{
  const p = "stopp";
  const [s, d] = S(p);
  scenes.push(scene(p, "Arme waagerecht: Kutsche haelt", s, d, "",
    `${box("stopp-ms", "stopp-stk", 470, 640, 440, 728, MAST("stopp-ms", { off: true }), "50% 100%")}
${box("stopp-ca", "stopp-stk", 100, 1130, 500, 267, HCART("stopp-ca", { c: 2, v: 0 }), "50% 100%")}
${box("stopp-e0", "stopp-stk", 520, 1000, 44, 102, EXCL("#fff"))}
${SPARKS(p, [[500, 820], [880, 820]], 44)}`,
    `${mastSet("stopp-ms")}
${cartSet("stopp-ca")}
      gsap.set("#stopp-ms-gw", { opacity: 0 });
${pop("#stopp-ms", 0, 0.92, 0.22, 0, 16)}
      tl.fromTo("#stopp-ms-al", { rotation: -20 }, { rotation: 0, duration: 0.25, ease: "back.out(2.5)", immediateRender: true }, 0);
      tl.fromTo("#stopp-ms-ar", { rotation: 20 }, { rotation: 0, duration: 0.25, ease: "back.out(2.5)", immediateRender: true }, 0);
      // the carriage rolls in and stops dead, the horse leans back, then everybody waits
      tl.fromTo("#stopp-ca", { x: -20 }, { x: 60, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#stopp-ca-c0", { rotation: 0 }, { rotation: 160, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#stopp-ca-c1", { rotation: 0 }, { rotation: 200, duration: 0.5, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#stopp-ca", { keyframes: { rotation: [0, -3, 1.5, 0] }, duration: 0.4, ease: "none" }, 0.5);
      tl.to("#stopp-ca-h-hd", { keyframes: { rotation: [0, 10, -4, 0] }, duration: 0.5, ease: "none" }, 0.5);
      tl.to("#stopp-ca-h-lf", { keyframes: { rotation: [0, -14, 0] }, duration: 0.4, ease: "none" }, 0.5);
      tl.fromTo("#stopp-e0", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, 0.55);
${loopKF("#stopp-e0", "{ rotation: [0, 10, 0, -10, 0] }", 0.8, f2(d - 0.9), 0.5)}
${loopKF("#stopp-ca-h-tl", "{ rotation: [0, 12, 0, -8, 0] }", 0.9, f2(d - 1.0), 0.6)}
${loopKF("#stopp-ca-h-hd", "{ rotation: [0, -4, 0] }", 1.0, f2(d - 1.1), 0.45)}
${loopKF("#stopp-ms-al", "{ rotation: [0, -3, 0] }", 0.3, f2(d - 0.4), 0.4)}
${loopKF("#stopp-ms-ar", "{ rotation: [0, 3, 0] }", 0.3, f2(d - 0.4), 0.4)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= VORSICHT: arms slanted - the carriage rolls past slowly, the horse on tiptoes (c09) =================
{
  const p = "vorsicht";
  const [s, d] = S(p);
  scenes.push(scene(p, "Arme schraeg: Kutsche faehrt langsam", s, d, "",
    `${box("vorsicht-ms", "vorsicht-stk", 110, 640, 440, 728, MAST("vorsicht-ms", { off: true }), "50% 100%")}
${box("vorsicht-ca", "vorsicht-stk", 420, 1140, 480, 256, HCART("vorsicht-ca", { c: 0, v: 1 }), "50% 100%")}
${SPARKS(p, [[600, 760], [930, 980]], 40)}`,
    `${mastSet("vorsicht-ms")}
${cartSet("vorsicht-ca")}
      gsap.set("#vorsicht-ms-gw", { opacity: 0 });
${pop("#vorsicht-ms", 0, 0.92, 0.22, 0, 16)}${pop("#vorsicht-ca", 0.03, 0.9, 0.22, 0, 14)}
      tl.fromTo("#vorsicht-ms-al", { rotation: 0 }, { rotation: -45, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.05);
      tl.fromTo("#vorsicht-ms-ar", { rotation: 0 }, { rotation: 45, duration: 0.35, ease: "back.out(1.6)", immediateRender: true }, 0.05);
      tl.fromTo("#vorsicht-ca", { x: 0 }, { x: 68, duration: ${d}, ease: "none", immediateRender: true }, 0);
${cartLoop("vorsicht-ca", 0, d, 0.5, 0.9, 0.6)}
${loopKF("#vorsicht-ca", "{ y: [0, -4, 0] }", 0, d, 0.9)}
${loopKF("#vorsicht-ms-al", "{ rotation: [-45, -49, -45] }", 0.5, f2(d - 0.6), 0.6)}
${loopKF("#vorsicht-ms-ar", "{ rotation: [45, 49, 45] }", 0.5, f2(d - 0.6), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= NACHT: night - the gas lantern on the mast lights up, the moon, stars (c10) =================
{
  const p = "nacht";
  const [s, d] = S(p);
  scenes.push(scene(p, "Nacht: Gaslaterne am Mast leuchtet, Mond", s, d, "",
    `${box("nacht-mo", "nacht-stk", 780, 660, 160, 160, MOON())}
${box("nacht-ms", "nacht-stk", 170, 640, 480, 794, MAST("nacht-ms", { glow: HEATL }), "50% 100%")}
${SPARKS(p, [[720, 900], [880, 1060], [140, 1100]], 40)}`,
    `${mastSet("nacht-ms")}
${pop("#nacht-ms", 0, 0.92, 0.22, 0, 16)}${pop("#nacht-mo", 0.05, 0.85, 0.22, 0, 12)}
      // the lantern is dark at the cut, then the gas flame comes on and it glows
      tl.fromTo("#nacht-ms-gw", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.3);
      tl.fromTo("#nacht-ms-lr", { opacity: 0.35 }, { opacity: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, 0.3);
${loopKF("#nacht-ms-gw", "{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }", 0.65, f2(d - 0.75), 0.4)}
${loopKF("#nacht-mo", "{ rotation: [0, 6, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#nacht-ms-al", "{ rotation: [0, -2, 0] }", 0.3, f2(d - 0.4), 0.6)}
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= ROTGRUEN: the lantern close up - its glass drum turns: red, green, red, green (c11) =================
{
  const p = "rotgruen";
  const [s, d] = S(p);
  const SW = [[0.45, "g"], [0.95, "r"], [1.4, "g"]];
  scenes.push(scene(p, "Laterne dreht sich: rot und gruen", s, d, "",
    `${box("rotgruen-ms", "rotgruen-stk", 268, 530, 543, 898, MAST("rotgruen-ms"), "50% 100%")}
${SPARKS(p, [[200, 700], [880, 700], [160, 1000], [920, 1000]], 48)}`,
    `${mastSet("rotgruen-ms")}
${pop("#rotgruen-ms", 0, 0.92, 0.22, 0, 0)}
      gsap.set("#rotgruen-ms-lg", { opacity: 1 }); gsap.set("#rotgruen-ms-lr", { opacity: 1 });
${SW.map(([t, c]) => `      tl.to("#rotgruen-ms-lt", { keyframes: { scaleX: [1, 0.05, 1] }, duration: 0.16, ease: "none" }, ${f2(t - 0.08)});
      tl.set("#rotgruen-ms-lr", { opacity: ${c === "r" ? 1 : 0} }, ${t}); tl.set("#rotgruen-ms-gw path", { fill: "${c === "r" ? LAMPR : LAMPG}" }, ${t});
      tl.fromTo("#rotgruen-ms-gw", { scale: 0.85 }, { scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, ${t});`).join("\n")}
      tl.set("#rotgruen-ms-gw path", { fill: "${LAMPR}" }, 0);
${loopKF("#rotgruen-ms", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.25, f2(d - 0.35), 0.9)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`, { kb: false }));
}

// ================= POLIZIST: the policeman (silhouette with the helmet) pulls the lever at the mast's base, the arms move (c12) =================
{
  const p = "polizist";
  const [s, d] = S(p);
  const PULL = [0.35, 1.25];
  scenes.push(scene(p, "Polizisten-Silhouette mit Helm am Hebel", s, d, "",
    `${box("polizist-ms", "polizist-stk", 300, 610, 440, 728, MAST("polizist-ms", { lever: true }), "50% 100%")}
${box("polizist-co", "polizist-stk", 624, 948, 220, 460, flipSV(COP("polizist-co"), 220), "50% 100%")}
${SPARKS(p, [[170, 900], [880, 820]], 40)}`,
    `${mastSet("polizist-ms")}
      gsap.set("#polizist-ms-lv", { svgOrigin: "${MPIV.lv}" }); gsap.set("#polizist-co-ar", { svgOrigin: "120 160" });
${pop("#polizist-ms", 0, 0.92, 0.22, 0, 16)}${pop("#polizist-co", 0.03, 0.9, 0.22, 0, 16)}
${PULL.map((t, i) => `      tl.to("#polizist-ms-lv", { keyframes: { rotation: [0, 28, 28, 0] }, duration: 0.7, ease: "power1.inOut" }, ${t});
      tl.to("#polizist-co-ar", { keyframes: { rotation: [0, 12, 12, 0] }, duration: 0.7, ease: "power1.inOut" }, ${t});
      tl.to("#polizist-co", { keyframes: { rotation: [0, -2, -2, 0] }, duration: 0.7, ease: "power1.inOut" }, ${t});
      tl.to("#polizist-ms-al", { keyframes: { rotation: [0, -45, -45, 0] }, duration: 0.7, ease: "power1.inOut" }, ${f2(t + 0.08)});
      tl.to("#polizist-ms-ar", { keyframes: { rotation: [0, 45, 45, 0] }, duration: 0.7, ease: "power1.inOut" }, ${f2(t + 0.08)});`).join("\n")}
${loopKF("#polizist-ms-gw", "{ scale: [1, 1.08, 1] }", 0.2, f2(d - 0.3), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= LANGE: the mast fades, calendar sheets fly off one after another (the calendar says "1868") (c13) =================
{
  const p = "lange";
  const [s, d] = S(p);
  const SH = [0.3, 0.75, 1.2];
  scenes.push(scene(p, "Kalenderblaetter fliegen, Mast verblasst", s, d, "",
    `${box("lange-ms", "lange-stk", 120, 640, 400, 662, MAST("lange-ms", { off: true }), "50% 100%")}
${box("lange-cb", "lange-stk", 560, 660, 380, 440, CALBACK())}
${box("lange-k3", "", 600, 776, 300, 309, CALSHEET("lange-k3p", 3))}
${[2, 1, 0].map((i) => box(`lange-k${i}`, "", 600, 776, 300, 309, CALSHEET(`lange-k${i}p`, i), "0% 100%")).join("\n")}
${plate("lange-pl", 640, 664, 220, 106, "1868", 76, `background:${RED};`, "#fff")}`,
    `${mastSet("lange-ms")}
      gsap.set("#lange-ms-gw", { opacity: 0 });
${pop("#lange-ms", 0, 0.92, 0.22, 0, 16)}${pop("#lange-cb", 0.03, 0.9, 0.22, 0, 14)}
      tl.fromTo("#lange-ms", { opacity: 1 }, { opacity: 0.45, duration: ${f2(d - 0.3)}, ease: "power1.in", immediateRender: true }, 0.2);
${SH.map((t, i) => `      tl.to("#lange-k${i}", { x: -260, y: 300, rotation: -50, opacity: 0, scale: 0.8, duration: 0.55, ease: "power1.in" }, ${t});`).join("\n")}
      tl.set(["#lange-k0", "#lange-k1", "#lange-k2"], { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 }, 0);
${loopKF("#lange-cb", "{ rotation: [0, 1, 0, -1, 0] }", 0.3, f2(d - 0.4), 0.8)}
${loopKF("#lange-ms-al", "{ rotation: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= VERRUECKT: a big "?" bounces over the carriage (c14) =================
{
  const p = "verrueckt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fragezeichen ueber Kutsche", s, d, "",
    `${box("verrueckt-ca", "verrueckt-stk", 180, 1070, 660, 352, HCART("verrueckt-ca", { c: 1, v: 1 }), "50% 100%")}
${box("verrueckt-q0", "verrueckt-stk", 470, 690, 140, 196, QM(), "50% 100%")}
${box("verrueckt-q1", "verrueckt-stk", 280, 790, 70, 98, QM("#fff"), "50% 100%")}
${box("verrueckt-q2", "verrueckt-stk", 760, 760, 70, 98, QM("#fff"), "50% 100%")}`,
    `${cartSet("verrueckt-ca")}
${pop("#verrueckt-ca", 0, 0.88, 0.22, 0, 16)}
      tl.fromTo("#verrueckt-q0", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.1);
${[1, 2].map((i) => `      tl.fromTo("#verrueckt-q${i}", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.25 + i * 0.12)});
${loopKF(`#verrueckt-q${i}`, `{ rotation: [0, ${i === 1 ? -14 : 14}, 0], y: [0, -12, 0] }`, f2(0.5 + i * 0.12), f2(d - 0.6 - i * 0.12), 0.45)}`).join("\n")}
${loopKF("#verrueckt-q0", "{ y: [0, -30, 0], scaleY: [1, 1.06, 1] }", 0.35, f2(d - 0.45), 0.42)}
      gsap.set("#verrueckt-ca-h-pu", { x: 0, y: 0 });
      tl.to("#verrueckt-ca-h-pu", { x: -2, y: -4, duration: 0.2, ease: "power2.out" }, 0.2);
${loopKF("#verrueckt-ca-h-hd", "{ rotation: [0, -8, 0] }", 0.3, f2(d - 0.4), 0.42)}
${loopKF("#verrueckt-ca-h-tl", "{ rotation: [0, 14, 0, -10, 0] }", 0.2, f2(d - 0.3), 0.7)}
${loopKF("#verrueckt-ca", "{ rotation: [0, 1, 0, -1, 0] }", 0.3, f2(d - 0.4), 0.84)}`));
}

// ================= WARTEN: the horse waits next to an hourglass and dreams of a car ("?") (c15) =================
{
  const p = "warten";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pferd wartet, Sanduhr, Gedankenblase mit Auto-Umriss", s, d, "",
    `${box("warten-hb", "warten-stk", 110, 880, 420, 483, HBUST("warten-hb", { v: 0 }), "50% 100%")}
${box("warten-th", "warten-stk", 470, 760, 500, 340, THINK("warten-th"), "10% 100%")}
${box("warten-hg", "warten-stk", 640, 1100, 170, 263, HOURG("warten-hg"), "50% 50%")}`,
    `      gsap.set("#warten-hg-st", { svgOrigin: "110 164" }); gsap.set("#warten-hg-sb", { svgOrigin: "110 296" }); gsap.set("#warten-hb-pu", { x: 0, y: 0 }); gsap.set("#warten-hb-er", { svgOrigin: "160 100" });
${pop("#warten-hb", 0, 0.9, 0.22, 0, 18)}${pop("#warten-hg", 0.04, 0.85, 0.22, 0, 14)}
${popWhole("#warten-th", 0.25, -6, 0)}
      tl.fromTo("#warten-hg-st", { scale: 1 }, { scale: 0.35, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);
      tl.fromTo("#warten-hg-sb", { scale: 0.4 }, { scale: 1, duration: ${f2(d - 0.2)}, ease: "none", immediateRender: true }, 0.1);
${loopKF("#warten-hg", "{ rotation: [0, 4, 0, -4, 0] }", 0.3, f2(d - 0.4), 0.9)}
      tl.to("#warten-hb-pu", { x: 6, y: -8, duration: 0.25, ease: "power2.out" }, 0.3);
${loopKF("#warten-hb-er", "{ rotation: [0, -10, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#warten-th-gc", "{ opacity: [1, 0.45, 1] }", 0.5, f2(d - 0.6), 0.5)}
${loopKF("#warten-th", "{ y: [0, -8, 0] }", 0.5, f2(d - 0.6), 0.8)}
${loopKF("#warten-hb", "{ rotation: [0, 1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= AUTO: the first car rolls up from the distance, the horse is amazed (eyes wide, "!") (c16, punchline) =================
{
  const p = "auto";
  const [s, d] = S(p);
  scenes.push(scene(p, "Oldtimer faehrt ins Bild, Pferd staunt", s, d, "",
    `${box("auto-hb", "auto-stk", 112, 900, 370, 425, HBUST("auto-hb", { v: 1 }), "50% 100%")}
${box("auto-car", "auto-stk", 450, 1040, 520, 334, CAR("auto-car"), "50% 100%")}
${box("auto-e0", "auto-stk", 380, 770, 48, 112, EXCL())}${box("auto-e1", "auto-stk", 460, 750, 48, 112, EXCL())}`,
    `      gsap.set("#auto-car-w0", { svgOrigin: "${CARPIV.w0}" }); gsap.set("#auto-car-w1", { svgOrigin: "${CARPIV.w1}" }); gsap.set("#auto-hb-pu", { x: 0, y: 0 });
      gsap.set("#auto-hb-ew", { svgOrigin: "212 140" }); gsap.set("#auto-hb-er", { svgOrigin: "160 100" });
${pop("#auto-hb", 0, 0.9, 0.22, 0, 18)}
      // the car comes from the distance: small and higher up, it rolls forward to full size (no growth from zero)
      tl.fromTo("#auto-car", { scale: 0.45, y: -180 }, { scale: 1, y: 0, duration: 0.55, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#auto-car-w0", { rotation: 0 }, { rotation: 900, duration: ${d}, ease: "power2.out", immediateRender: true }, 0);
      tl.fromTo("#auto-car-w1", { rotation: 0 }, { rotation: 1150, duration: ${d}, ease: "power2.out", immediateRender: true }, 0);
${loopKF("#auto-car", "{ y: [0, -6, 0], rotation: [0, -0.8, 0] }", 0.6, f2(d - 0.7), 0.2)}
      // the horse is amazed: the eye opens wide, the pupil jumps to the car, the ears go up
      tl.to("#auto-hb-ew", { scale: 1.3, duration: 0.2, ease: "back.out(2.5)" }, 0.3);
      tl.to("#auto-hb-pu", { x: 8, y: 4, scale: 0.8, duration: 0.2, ease: "power2.out" }, 0.3);
      tl.to("#auto-hb-er", { rotation: -14, duration: 0.2, ease: "back.out(2)" }, 0.3);
      tl.to("#auto-hb", { keyframes: { y: [0, -24, 0], rotation: [0, -3, 0] }, duration: 0.4, ease: "none" }, 0.3);
${[0, 1].map((i) => `      tl.fromTo("#auto-e${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.4 + i * 0.1)});
${loopKF(`#auto-e${i}`, `{ rotation: [0, ${i ? 12 : -12}, 0], y: [0, -8, 0] }`, f2(0.65 + i * 0.1), f2(d - 0.75 - i * 0.1), 0.4)}`).join("\n")}
`));
}

// ================= FRAGE: today's traffic light (red) with a waiting bar that fills; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c18[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-tl", "#frage-wb", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Heutige Ampel mit Wartebalken; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-tl", "frage-stk", 180, 650, 220, 715, TLIGHT("frage-tl"), "50% 100%")}
${box("frage-wb", "frage-stk", 450, 880, 480, 177, WAITBOX("frage-wb"), "50% 50%")}
${SPARKS(p, [[470, 1160], [920, 1200]], 40)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
${pop("#frage-tl", 0, 0.9, 0.22, 0, 18)}${pop("#frage-wb", 0.05, 0.85, 0.22, 0, 14)}
${Array.from({ length: 8 }, (_, i) => `      tl.fromTo("#frage-wb-b${i}", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
${loopKF("#frage-tl-r", "{ opacity: [1, 0.75, 1] }", 0.2, f2(LOOP - 0.3), 0.6)}
${loopKF("#frage-wb", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
${loopKF("#frage-tl", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.3, f2(LOOP - 0.4), 1.1)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the light and the bar shrink with the text in the last 3 frames; in the loop frame the hook picture replaces them
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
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
const HOOKW = ["#1868", "/", "{80}Die", "{80}erste", "*{130}AMPEL\u00A0–", "/", "{80}für", "*{126}KUTSCHEN?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["London,", "vor", "dem", "/", "*PARLAMENT."] },
  { id: "c03", words: ["Auf", "den", "Straßen:", "/", "*CHAOS!"] },
  { id: "c04", words: ["Kutschen,", "Reiter,", "/", "*{126}FUSSGÄNGER\u00A0…"] },
  { id: "c05", words: ["Ein", "Eisenbahn-", "/", "Ingenieur", "hat", "eine", "/", "*IDEE."] },
  { id: "c06", words: ["Signale", "wie", "bei", "der", "/", "*EISENBAHN!"] },
  { id: "c07", words: ["Ein", "hoher", "Mast", "/", "mit", "zwei", "*{128}ARMEN."] },
  { id: "c08", words: ["Arme", "raus:", "/", "*STOPP!"] },
  { id: "c09", words: ["Arme", "schräg:", "/", "*VORSICHT!"] },
  { id: "c10", words: ["Und", "nachts?", "/", "*GASLICHT!"] },
  { id: "c11", words: ["*ROT", "und", "*GRÜN!"] },
  { id: "c12", words: ["Bedient", "per", "Hebel", "/", "vom", "*{114}POLIZISTEN."] },
  { id: "c13", words: ["Sie", "hielt", "aber", "/", "nicht", "*LANGE."] },
  { id: "c14", words: ["Und", "das", "/", "*VERRÜCKTE?"] },
  { id: "c15", words: ["Das", "erste", "*AUTO?", "/", "Kam", "erst\u00A0…"] },
  { id: "c16", words: ["!18~JAHRE", "/", "*SPÄTER!"], shake: "y" },
  { id: "c17", words: ["Wie", "lange", "wartest", "/", "*DU", "an", "Ampeln?"], fadeEnd: true },
  { id: "c18", words: HOOKW, loop: true },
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
const PT = +(process.env.PT || 214); // punchline size: the largest type in the film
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
// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays a plain sky or wall):
// H London at dusk (deep blue to a warm glow, a faint skyline of roofs and chimneys, brown cobbles); P sunset over the river (orange sky, the
// river, a grey stone embankment); C a foggy day street (pale sky, a row of brick house fronts low, brown cobbles); G a terrace of yellow
// houses low, grey cobbles; I a study (dark teal wallpaper with a diamond pattern, a wooden floor); B the countryside by the railway (light
// sky, green hills, gravel); M/S/V the street by day (teal sky, grey cobbles; S with red rays, V with amber rays); N night (navy, stars,
// dark cobbles); R night close-up (deep violet, stars); O foggy night (blue-grey fog, a warm lamp glow, cobbles); L time passes (grey-blue
// rays, cobbles); Q violet rays; W ochre glow (waiting); A bright yellow rays (punchline); F today's city at dusk (modern blocks, asphalt
// with a zebra crossing). Cobblestones are rows of rounded stones in brown or grey shades with dark joints - never a checkerboard. =================
{
  const R = mulberry32(4747);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900, col = "#fff") => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="${col}" opacity="${op}"/>`; }).join("");
  // cobblestones: rows get taller towards the viewer, every row shifted by half a stone, each stone a rounded shape in one of 3 shades with
  // a light top edge, on a dark joint ground
  const cobbles = (y0, shades, joint, hi) => { let o = `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${joint}"/>`; let y = y0, r = 0;
    while (y < 1920) { const h = Math.round(26 + r * 7), w = Math.round(h * 1.7); const off = r % 2 ? -w / 2 : 0;
      for (let x = off; x < 1080; x += w) { const c = shades[Math.floor(R() * shades.length)], j = 3 + r * 0.6;
        o += `<path d="${rr(f1(x + j), f1(y + j), f1(w - 2 * j), f1(h - 2 * j), f1(Math.min(h, w) * 0.36))}" fill="${c}"/><path d="M${f1(x + w * 0.25)} ${f1(y + j + 4)} H${f1(x + w * 0.7)}" stroke="${hi}" stroke-width="${f1(2 + r * 0.5)}" stroke-linecap="round" opacity=".45"/>`; }
      y += h; r++; }
    return o; };
  const BROWN = [["#8A6A4E", "#7A5C42", "#9A7A5A"], "#3E2C20", "#C8A480"], GREY = [["#7E8290", "#6E7280", "#8E92A0"], "#34363F", "#B8BCC8"];
  const DARKC = [["#3E4460", "#343A54", "#4A506C"], "#1A1E30", "#6A7090"];
  const cob = (y0, k) => cobbles(y0, k[0], k[1], k[2]);
  const skyline = (y, col) => { let d = `M0 1400 V${y}`; let x = 0; const RR = mulberry32(147);
    while (x < 1080) { const w = 60 + RR() * 90, h = 40 + RR() * 110; d += ` H${f1(x)} V${f1(y - h)} H${f1(x + w * 0.2)} V${f1(y - h - 30)} H${f1(x + w * 0.32)} V${f1(y - h)} H${f1(x + w)}`; x += w; }
    return `<path d="${d} V1400 Z" fill="${col}"/>`; };
  const houses = (y0, y1, cols, win) => Array.from({ length: 7 }, (_, i) => { const x = i * 160 - 20, c = cols[i % cols.length], top = y0 + (i % 3) * 30;
    return `<path d="M${x} ${y1} V${top} L${x + 80} ${top - 50} L${x + 160} ${top} V${y1} Z" fill="${c}" stroke="#2A1E1A" stroke-width="6" stroke-linejoin="round"/><path d="${rr(x + 112, top - 90, 22, 46, 3)}" fill="${c}" stroke="#2A1E1A" stroke-width="5"/>` +
      [0, 1].map((k) => `<path d="${rr(x + 30 + k * 62, top + 40, 38, 56, 6)}" fill="${win}" stroke="#2A1E1A" stroke-width="4"/>`).join("") + `<path d="${rr(x + 60, y1 - 90, 40, 90, 8)}" fill="#4A2E22" stroke="#2A1E1A" stroke-width="4"/>`; }).join("");
  const bricks = (y0, y1, col) => Array.from({ length: Math.ceil((y1 - y0) / 44) }, (_, r) => `<path d="M0 ${y0 + r * 44} H1080" stroke="${col}" stroke-width="4" opacity=".5"/>`).join("");
  const diamonds = (col, op) => Array.from({ length: 12 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<path d="M${c * 120 + (r % 2) * 60} ${r * 100} l20 30 l-20 30 l-20 -30 Z" fill="${col}" opacity="${op}"/>`).join("")).join("");
  const hills = `<path d="M0 1240 Q200 1120 420 1210 Q640 1090 860 1200 Q980 1150 1080 1190 V1920 H0 Z" fill="#6AA85A"/><path d="M0 1300 Q260 1220 540 1290 Q800 1230 1080 1290 V1920 H0 Z" fill="#4E8A46"/>`;
  const gravel = (y0) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="#8A7E6E"/>` + Array.from({ length: 120 }, () => `<path d="${circ(R() * 1080, y0 + 20 + R() * 500, 3 + R() * 5)}" fill="${R() > 0.5 ? "#6E6456" : "#A89C8A"}"/>`).join("");
  const fog = (y, op) => `<path d="M0 ${y} Q270 ${y - 40} 540 ${y} Q810 ${y + 40} 1080 ${y} V${y + 160} H0 Z" fill="#fff" opacity="${op}"/>`;
  const modern = `${Array.from({ length: 8 }, (_, i) => { const x = i * 140 - 20, h = 260 + ((i * 97) % 200); return `<path d="M${x} 1320 V${1320 - h} H${x + 120} V1320 Z" fill="#2A3056"/>` + Array.from({ length: Math.floor(h / 60) }, (_, r) => `<path d="M${x + 20} ${1320 - h + 30 + r * 60} H${x + 100}" stroke="#FFD98A" stroke-width="14" stroke-dasharray="16 14" opacity=".55"/>`).join(""); }).join("")}
    <path d="M0 1320 H1080 V1920 H0 Z" fill="#3A3E4A"/><path d="M0 1324 H1080" stroke="#8A90A0" stroke-width="10"/>${Array.from({ length: 7 }, (_, i) => `<path d="${rr(60 + i * 140, 1380, 90, 240, 8)}" fill="#E8E8EE" opacity=".85"/>`).join("")}<path d="M0 1700 H1080" stroke="#FFD23F" stroke-width="12" stroke-dasharray="70 50"/>`;
  const looks = {
    h: [`linear-gradient(180deg, #1C2050 0%, #3A2E6A 40%, #8A4A7A 70%, #E0885A 100%)`, `${starsAt(14, 30, 260)}${skyline(1330, "#2A2246")}${cob(1330, BROWN)}`],
    p: [`linear-gradient(180deg, #6A3A7A 0%, #D86A5A 45%, #F6B46A 75%, #FFD98A 100%)`, `${skyline(1250, "#5A3A62").replace(/fill="#5A3A62"/, 'fill="#5A3A62" opacity=".55"')}<path d="M0 1250 H1080 V1400 H0 Z" fill="#3E6AA0"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${80 + i * 170} ${1290 + (i % 2) * 40} h90" stroke="#9AD0FF" stroke-width="8" stroke-linecap="round" opacity=".7"/>`).join("")}<path d="M0 1400 H1080" stroke="#4A4A56" stroke-width="16"/>${cob(1408, GREY)}`],
    c: [`linear-gradient(180deg, #C8D8E8 0%, #E8E0D0 100%)`, `${houses(1060, 1330, ["#B0573A", "#9A4A3A", "#C0684A"], "#FFE8B0")}${fog(1200, 0.25)}${cob(1330, BROWN)}`],
    g: [`linear-gradient(180deg, #D8E8F0 0%, #F4E8D0 100%)`, `${houses(1080, 1330, ["#E0B85A", "#D0A84A", "#C8C090"], "#8AB0D8")}${cob(1330, GREY)}`],
    i: [`linear-gradient(180deg, #1E4A4E 0%, #163A3E 100%)`, `${diamonds("#2E6A6E", 0.5)}<path d="M0 1360 H1080 V1920 H0 Z" fill="#7A4E2E"/>${Array.from({ length: 8 }, (_, r) => `<path d="M0 ${1360 + r * 70} H1080" stroke="#5A3418" stroke-width="6"/><path d="M${[200, 640, 420, 860, 300, 720, 150, 560][r]} ${1360 + r * 70} v70" stroke="#5A3418" stroke-width="5"/>`).join("")}<path d="M0 1360 H1080" stroke="#3A2210" stroke-width="16"/>`],
    b: [`linear-gradient(180deg, #8ACBEF 0%, #CDEBF6 100%)`, `${hills}${gravel(1340)}`],
    m: [`linear-gradient(180deg, #7ABCC8 0%, #CBE6E4 100%)`, `${houses(1140, 1340, ["#9A8A7A", "#8A7A6E"], "#FFE8B0").replace(/<path d="M(-?\d+) 1340 V/g, '<path opacity=".55" d="M$1 1340 V')}${cob(1340, GREY)}`],
    s: [`radial-gradient(ellipse 70% 50% at 60% 45%, #F08A7A 0%, #C8505A 55%, #7A2A3A 100%)`, `${rays(0.08, 900, "#FFE0D8")}${cob(1340, GREY)}`],
    v: [`radial-gradient(ellipse 70% 50% at 35% 45%, #FFD28A 0%, #E8A04A 55%, #9A5A22 100%)`, `${rays(0.08, 900, "#FFF2C8")}${cob(1340, BROWN)}`],
    n: [`linear-gradient(180deg, #0A1030 0%, #1A2458 100%)`, `${starsAt(40, 30, 1250)}${skyline(1340, "#0E1430")}${cob(1340, DARKC)}`],
    r: [`radial-gradient(ellipse 70% 50% at 50% 35%, #3A2A6E 0%, #1E1646 60%, #0C0A24 100%)`, `${starsAt(36, 30, 1380)}${skyline(1390, "#120E30")}${cob(1390, DARKC)}`],
    o: [`linear-gradient(180deg, #2A3A5E 0%, #4A5A7A 100%)`, `<path d="${circ(520, 760, 260)}" fill="#FFD98A" opacity=".12"/>${fog(1100, 0.12)}${fog(1240, 0.16)}${cob(1330, DARKC)}`],
    l: [`radial-gradient(ellipse 70% 50% at 50% 50%, #9AAAC8 0%, #6A7A9A 60%, #3E4A6A 100%)`, `${rays(0.07, 950, "#FFFFFF")}${cob(1310, GREY)}`],
    q: [`radial-gradient(ellipse 70% 50% at 50% 45%, #9A6AD8 0%, #5E3A9A 60%, #2E1A5A 100%)`, `${rays(0.07, 850, "#E8D8FF")}${cob(1400, BROWN)}`],
    w: [`radial-gradient(ellipse 70% 50% at 50% 50%, #F2C878 0%, #C8904A 60%, #7A5226 100%)`, `${rays(0.06, 1000, "#FFF2C8")}${cob(1370, BROWN)}`],
    a: [`radial-gradient(ellipse 70% 50% at 55% 55%, #FFF0A0 0%, #FFC83A 55%, #E0862A 100%)`, `${rays(0.12, 1100, "#FFFFFF")}${cob(1360, GREY)}`],
    f: [`linear-gradient(180deg, #2A2A6A 0%, #5A4A9A 50%, #E08A8A 100%)`, `${starsAt(10, 30, 250)}${modern}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["p", "c02", "c03"], ["c", "c03", "c04"], ["g", "c04", "c05"], ["i", "c05", "c06"], ["b", "c06", "c07"], ["m", "c07", "c08"], ["s", "c08", "c09"],
    ["v", "c09", "c10"], ["n", "c10", "c11"], ["r", "c11", "c12"], ["o", "c12", "c13"], ["l", "c13", "c14"], ["q", "c14", "c15"], ["w", "c15", "c16"], ["a", "c16", "c17"], ["f", "c17", "c18"]];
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
  // licks his lips at the cotton candy in his left hand (pupils on it, grin)
  yum:        { eye: 1.06, ps: 1.0, px: -16, py: -8, bL: -14, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 40 },
  // caught with the toothbrush: eyes wide, pupils to the side, brows up, a small o mouth
  caught:     { eye: 1.14, ps: 0.66, px: 12, py: -2, bL: -22, bR: -22, tL: 8, tR: 8, mx: 0.32, my: 0.28, g: 0, aR: -30, aL: 40 },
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
const LOOPK = C.c18[0];
// ---------- Klotz gag (Folge 47): from "CHAOS!" on he directs the traffic with a small traffic paddle (Kelle) in his RIGHT hand. He pulls it
// out from behind his back: the arm swings up BEHIND his body (via his left side and over his head, never out to the right) with the paddle
// rigidly in the hand (a back copy, drawn behind the body, so it is hidden by his body and only shows above his head); as soon as the hand
// comes out beside his head, a front copy with a copy of the gripping hand takes over (full size from its first visible frame, never growing
// in the hand, never floating). The disc is red on one side and green on the other; he flips it (squash about the disc centre, colour swap at
// the thinnest moment). At the punchline ("18 JAHRE") it jumps out of his hand in amazement and falls down BEHIND his back, cut off at the
// lower edge of his body (the back clip box ends inside his body, above his feet): never in front of his face or his feet, never between them.
// The arm then swings back down behind his body (again via his left side). Gone long before the loop.
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const KE_T = C.c03[0];                // "CHAOS!": he pulls the paddle out
const PUNCH_T0 = C.c16[0];            // "18 JAHRE später!"
const DROP_T = f2(PUNCH_T0 + 0.05);   // the paddle jumps out of his hand and falls behind his back
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const AR = 205;                       // held: arm up and a little to the right (= -155 deg), the hand beside his head
const AMID = 120;                     // the arm angle where the (hidden) back copy is switched on: hand and disc inside his body outline
const RAISE1 = 0.16, RAISE2 = 0.2;
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, L = 80) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + L * dx), f1(py + L * dy)]; };
const HR = handAt("R", AR);           // the hand while he holds the paddle (body units)
// the paddle box in body units: handle from the hand straight up, disc above it (right of his head, above the body top, x <= 316)
const KB = [250, 0, 72, 130];
const KL = [HR[0] - KB[0], HR[1] - KB[1]]; // the hand in prop-local units
const DC = [KL[0], 36];                    // disc centre (prop-local)
const KSVG = (pre) => `<svg viewBox="0 0 ${KB[2]} ${KB[3]}" width="100%" height="100%" overflow="visible">${outl(`M${KL[0]} ${KL[1] + 6} V${DC[1] + 24}`, "#F4F4F8", 12, 8)}
  <g id="${pre}d"><path d="${circ(DC[0], DC[1], 29)}" fill="#fff" stroke="${K}" stroke-width="6"/><path id="${pre}g" d="${circ(DC[0], DC[1], 21)}" fill="${GREEN}"/><path id="${pre}r" d="${circ(DC[0], DC[1], 21)}" fill="${RED}"/>
  <path d="M${DC[0] - 12} ${DC[1] - 10} Q${DC[0] - 6} ${DC[1] - 17} ${DC[0] + 2} ${DC[1] - 17}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g></svg>`;
const HANDSVG = (b, h) => `<svg viewBox="0 0 ${b[2]} ${b[3]}" width="100%" height="100%" overflow="visible"><circle cx="${h[0]}" cy="${h[1]}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></svg>`;
const pbox = (id, b, svg, cls = "k-prop", dl = 0, dt = 0) => `<div id="${id}" class="${cls}" style="left:${f1(b[0] * U - dl)}px;top:${f1(b[1] * U - dt)}px;width:${f1(b[2] * U)}px;height:${f1(b[3] * U)}px;">${svg}</div>`;
const u = (v) => f1(v * U);
const SHO = `${f1(((PIV.R[0] - KB[0]) / KB[2]) * 100)}% ${f1(((PIV.R[1] - KB[1]) / KB[3]) * 100)}%`; // his right shoulder in the paddle box
const KHO = `${f1((KL[0] / KB[2]) * 100)}% ${f1((KL[1] / KB[3]) * 100)}%`;                           // the hand in the paddle box
// flips: [time, colour after the flip]
const FLIPS = [[f2(C.c04[0] + 0.3), "g"], [f2(C.c06[0] + 0.3), "r"], [f2(C.c09[0] + 0.25), "g"], [f2(C.c10[0] + 0.35), "r"], [f2(C.c11[0] + 0.45), "g"],
  [f2(C.c11[0] + 0.95), "r"], [f2(C.c11[0] + 1.4), "g"], [f2(C.c12[0] + 0.5), "r"], [f2(C.c14[0] + 0.3), "g"], [f2(C.c15[0] + 0.4), "r"]];
const colAt = (t) => { let c = "r"; for (const [ft, fc] of FLIPS) if (ft <= t) c = fc; return c; };
const HOLD0 = f2(KE_T + RAISE1 + RAISE2);
const EXEMPT = { "k-ke": [[HOLD0, f2(DROP_T + 0.2)]], "k-keb": [[f2(KE_T + RAISE1), f2(HOLD0 + 0.01)], [f2(DROP_T + 0.2), f2(DROP_T + 0.9)]] };
const ARMLOCK = { L: [], R: [[KE_T, f2(DROP_T + 0.8)]] };
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "worried"], [C.c04[0], "look"], [C.c05[0], "curious"], [C.c06[0], "impressed"], [C.c07[0], "wow"],
  [C.c08[0], "stop"], [C.c09[0], "look"], [C.c10[0], "wow"], [C.c11[0], "happy"], [C.c12[0], "impressed"], [C.c13[0], "worried"],
  [C.c14[0], "curious"], [C.c15[0], "stare"], [C.c16[0], "shock"], [C.c17[0], "happy"], [f2(C.c17[0] + 1.4), "curious"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const A_PRE = M.impressed.aR;          // the right arm angle just before "CHAOS!" (mood of c02)
const ease = `ease: "power2.inOut"`;
let gag = `      // (${KE_T}) "CHAOS!": the right arm swings up behind his body (via his left side, over his head); the paddle is rigidly in the hand
      tl.to("#k-armR", { rotation: ${AMID}, duration: ${RAISE1}, ease: "power1.in" }, ${KE_T});
      tl.to("#k-armR", { rotation: ${AR}, duration: ${RAISE2}, ease: "power2.out" }, ${f2(KE_T + RAISE1)});
      tl.set("#k-keb", { opacity: 1, transformOrigin: "${SHO}", rotation: ${AMID - AR}, x: 0, y: 0 }, ${f2(KE_T + RAISE1)});
      tl.to("#k-keb", { rotation: 0, duration: ${RAISE2}, ease: "power2.out" }, ${f2(KE_T + RAISE1)});
      // the hand is out beside his head: the front copy with the gripping hand takes over
      tl.set("#k-keb", { opacity: 0 }, ${HOLD0}); tl.set(["#k-ke", "#k-keh"], { opacity: 1 }, ${HOLD0}); tl.set("#k-keb", { transformOrigin: "${KHO}", rotation: 0 }, ${HOLD0});
      // he waves it like a policeman while the carriages bustle and while the policeman pulls the lever
${[[f2(HOLD0 + 0.1), f2(C.c04[0] + 0.15)], [f2(C.c04[0] + 0.55), f2(C.c05[0] - 0.1)], [f2(C.c12[0] + 0.75), f2(C.c13[0] - 0.1)]].map(([a, b]) => loopKF("#k-ke", "{ rotation: [0, -6, 0, 6, 0] }", a, f2(b - a), 0.5)).join("\n")}
${FLIPS.map(([t, c]) => `      tl.to("#k-ked", { keyframes: { scaleX: [1, 0.06, 1] }, duration: 0.16, ease: "none" }, ${f2(t - 0.08)}); tl.set("#k-ker", { opacity: ${c === "r" ? 1 : 0} }, ${t});`).join("\n")}
      // (${DROP_T}) "18 JAHRE": the paddle jumps out of his hand (up beside his head), the hand flinches; then it falls behind his back
      tl.set("#k-keh", { opacity: 0 }, ${DROP_T});
      tl.to("#k-ke", { y: ${u(-46)}, rotation: -25, duration: 0.2, ease: "power2.out" }, ${DROP_T});
      tl.set("#k-ke", { opacity: 0 }, ${f2(DROP_T + 0.2)});
      tl.set("#k-keb", { opacity: 1, x: 0, y: ${u(-46)}, rotation: -25 }, ${f2(DROP_T + 0.2)}); tl.set("#k-kebr", { opacity: ${colAt(DROP_T) === "r" ? 1 : 0} }, ${f2(DROP_T + 0.2)});
      tl.to("#k-keb", { x: ${u(-110)}, y: ${u(330)}, rotation: -110, duration: 0.55, ease: "power2.in" }, ${f2(DROP_T + 0.2)});
      tl.set("#k-keb", { opacity: 0 }, ${f2(DROP_T + 0.8)});
      // the arm goes back down behind his body (via his left side, never out to the right)
      tl.to("#k-armR", { rotation: ${AR + 15}, duration: 0.12, ease: "power2.out" }, ${DROP_T});
      tl.to("#k-armR", { rotation: ${M.shock.aR}, duration: 0.5, ease: "power2.inOut" }, ${f2(DROP_T + 0.25)});
`;
export const KLOTZ_INFO = { KE_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-ke", "#k-keh", "#k-keb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-ke", "#k-keb"], { transformOrigin: "${KHO}" }); gsap.set("#k-keh", { transformOrigin: "${SHO}" });
      gsap.set(["#k-ked", "#k-kebd"], { svgOrigin: "${DC[0]} ${DC[1]}", scaleX: 1 }); gsap.set(["#k-ker", "#k-kebr"], { opacity: 1 });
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
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 64)}, ease: "sine.inOut", yoyo: true, repeat: 63 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // punchline: a startled jump
      tl.to("#k-sq", { keyframes: { y: [0, -24, 0, -8, 0] }, duration: 0.5, ease: "none" }, ${f2(PUNCH_T0 + 0.05)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== PUNCH_T0) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// the back copy sits BEHIND his body in a clip box whose bottom edge is inside his body (y 226, above his feet): when it falls behind
// him it never shows below or in front of his feet
const CLIPB = { l: -200, t: -400, w: f1(200 + 340 * U), h: f1(400 + 226 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pbox("k-keb", KB, KSVG("k-keb"), "k-prop", CLIPB.l, CLIPB.t)}
      </div>`;
const frontProps = `      ${pbox("k-ke", KB, KSVG("k-ke"))}
      ${pbox("k-keh", KB, HANDSVG(KB, KL), "k-hand")}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copy
       BEHIND his body, the paddle in front with a copy of the gripping hand on top. */
    #k-shadow { position: absolute; left: 715px; top: 1742px; width: 230px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq, #k-body { position: absolute; inset: 0; transform-origin: 50% 100%; }
    .k-prop { position: absolute; filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 0 rgba(0,0,0,.3)); }
    .k-hand { position: absolute; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-shadow"></div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
${backProps}
      <div id="k-body">
${klotzSvg}
      </div>
${frontProps}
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
const PUNCH_T = c("c16");
const sfx = [
  [0.0, "pop1", 0.2], [0.05, "neigh", 0.1], [0.12, "glow", 0.07], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.0, "hoof", 0.08], [1.3, "snort", 0.07], [1.95, "sparkle", 0.06], [2.3, "hoof", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.12], [c("c02") + 0.15, "clock", 0.14], [c("c02") + 0.1, "trot", 0.08], [c("c02") + 1.3, "trot", 0.07],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "neigh", 0.14], [c("c03") + 0.05, "toss", 0.1], [c("c03") + 0.17, "toss", 0.08], [c("c03") + 0.29, "toss", 0.08], [c("c03") + 0.45, "neigh", 0.1],
  [KE_T + 0.1, "slide", 0.08], [HOLD0, "pop1", 0.08], [c("c03") + 0.3, "trot", 0.1], [c("c03") + 0.9, "boing", 0.06], [c("c03") + 1.2, "trot", 0.08],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "trot", 0.12], [c("c04") + 0.1, "step", 0.08], [c("c04") + 0.42, "step", 0.07], [c("c04") + 0.74, "step", 0.07], [c("c04") + 1.2, "trot", 0.1], [c("c04") + 1.5, "snort", 0.07],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop2", 0.1], [c("c05") + 0.2, "pop1", 0.08], [c("c05") + 0.3, "ping", 0.12], [c("c05") + 0.5, "shine", 0.08], [c("c05") + 1.1, "hmm", 0.07], [c("c05") + 1.9, "sparkle", 0.05],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "chug", 0.12], [c("c06") + 0.25, "clank", 0.08], [c("c06") + 0.9, "chug", 0.1], [c("c06") + 1.0, "steam", 0.06], [c("c06") + 1.5, "clank", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop2", 0.1], [c("c07") + 0.45, "creak", 0.12], [c("c07") + 0.55, "clank", 0.1], [c("c07") + 0.7, "clank", 0.1], [c("c07") + 0.9, "sparkle", 0.07], [c("c07") + 1.6, "tada", 0.06],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "trot", 0.12], [c("c08") + 0.45, "stall", 0.08], [c("c08") + 0.5, "snort", 0.1], [c("c08") + 0.55, "ding", 0.08], [c("c08") + 1.0, "neigh", 0.06],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09") + 0.05, "creak", 0.1], [c("c09") + 0.1, "hoof", 0.08], [c("c09") + 0.55, "hoof", 0.07], [c("c09") + 1.0, "hoof", 0.07], [c("c09") + 1.45, "hoof", 0.06],
  [c("c10") - 0.05, "whoosh1", 0.16], [c("c10") + 0.3, "gaslit", 0.14], [c("c10") + 0.35, "glow", 0.08], [c("c10") + 0.9, "owl", 0.05], [c("c10") + 1.2, "twinkle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.16], [c("c11"), "pop1", 0.1], [c("c11") + 0.45, "blip", 0.08], [c("c11") + 0.95, "blip", 0.08], [c("c11") + 1.4, "blip", 0.08],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "pop2", 0.1], [c("c12") + 0.35, "lever", 0.12], [c("c12") + 0.5, "creak", 0.08], [c("c12") + 1.25, "lever", 0.1], [c("c12") + 1.4, "creak", 0.07], [c("c12") + 2.0, "hmm", 0.05],
  [c("c13") - 0.05, "whoosh2", 0.18], [c("c13") + 0.3, "flap", 0.12], [c("c13") + 0.75, "flap", 0.1], [c("c13") + 1.2, "flap", 0.1], [c("c13") + 1.6, "fall", 0.05],
  [c("c14") - 0.05, "whoosh1", 0.18], [c("c14") + 0.1, "boing", 0.1], [c("c14") + 0.35, "pop2", 0.06], [c("c14") + 0.6, "hmm", 0.08],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15") + 0.1, "tick", 0.07], [c("c15") + 0.25, "pop1", 0.08], [c("c15") + 0.6, "tick", 0.06], [c("c15") + 1.1, "tick", 0.06], [c("c15") + 1.6, "tick", 0.06], [c("c15") + 1.2, "snort", 0.06],
  [c("c16") - 0.05, "whoosh1", 0.2], [c("c16"), "putt", 0.16], [c("c16") + 0.05, "impact", 0.14], [c("c16") + 0.3, "neigh", 0.12], [DROP_T, "toss", 0.1], [DROP_T + 0.5, "fall", 0.07], [c("c16") + 1.1, "putt", 0.12], [c("c16") + 1.6, "giggle", 0.05],
  [c("c17") - 0.05, "whoosh2", 0.18], [c("c17"), "pop1", 0.1], [c("c17") + 0.1, "beep", 0.06], ...Array.from({ length: 8 }, (_, i) => [c("c17") + 0.3 + i * 0.3, "tick", 0.05]), [c("c17") + 2.0, "hmm", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.05, "neigh", 0.08], [LOOPK + 0.12, "glow", 0.07],
  ...FLIPS.map(([t]) => [f2(t - 0.06), "flip", 0.07]),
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
