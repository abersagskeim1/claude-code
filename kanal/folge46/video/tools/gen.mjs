// Generator for Folge 46 "Einsteins Kühlschrank" (Staffel 5): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-45 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole, plates and signs stay until the cut (they leave with the
// picture), Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is
// visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one is gone just before.
// New in Folge 46 (all own flat drawings): a Berlin study around 1930 with a blackboard of (unreadable) chalk formulas and "E=mc²",
// Einstein ONLY as a silhouette with wild hair, Szilárd ONLY as a silhouette with round glasses, a newspaper "Gefährliches Leck!", an old
// fridge with a friendly green comic gas cloud and a warning triangle, old gas cylinders (warning triangle, no skull), a light bulb, a
// drawing of the new fridge with tubes, a motor that gets crossed out, a cut-away fridge with flowing liquid and bubbles, a patent
// certificate with a star seal, a handshake with a purse, a factory gate (no name), a filing drawer with plans that slams shut, a new gas
// cylinder with a check mark, an open fridge with food. No person is shown as a portrait, no one is hurt, no brand.
// Klotz gag: on "Ja, DER Einstein!" his left hand reaches up and sets a small wild professor wig on his head (above the forehead, eyes
// free); from "Einstein denkt" he holds a piece of chalk in his right hand; at "NIE!" the chalk jumps out of his hand and falls behind his
// back; before the loop the wig is blown off, up and down behind him out of the picture.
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
const CD = [["c01", 2.6], ["c02", 1.8], ["c03", 2.3], ["c04", 2.0], ["c05", 2.3], ["c06", 2.3], ["c07", 2.3], ["c08", 2.4], ["c09", 1.8],
  ["c10", 2.3], ["c11", 1.8], ["c12", 2.7], ["c13", 2.3], ["c14", 2.0], ["c15", 2.4], ["c16", 2.7], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, zimmer: C.c02, zeitung: C.c03, leck: C.c04, flaschen: C.c05, idee: C.c06, szilard: C.c07, entwurf: C.c08, motor: C.c09,
  schnitt: C.c10, patent: C.c11, kauf: C.c12, fabrik: C.c13, schublade: C.c14, neugas: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 46, Einstein's fridge) =================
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
// the warning triangle (hazard sign): yellow, thick dark border, a "!" drawn as shapes (no text); viewBox 200 x 180
const WARNTRI = (stand = false) => SV(200, stand ? 250 : 180, `${stand ? `<path d="M100 160 L62 244 M100 160 L138 244" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M100 160 L62 244 M100 160 L138 244" stroke="${IRONL}" stroke-width="7" stroke-linecap="round"/>` : ""}
  <path d="M100 14 Q110 14 116 24 L190 152 Q196 166 180 168 H20 Q4 166 10 152 L84 24 Q90 14 100 14 Z" fill="${YEL}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M100 38 L172 156 H28 Z" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round" opacity=".35"/>
  <path d="${rr(89, 62, 22, 60, 11)}" fill="${K}"/><path d="${circ(100, 140, 12)}" fill="${K}"/>`);

// ---------- Einstein: ONLY a silhouette (bust, profile facing right), wild hair as one puffy outline with light strands; viewBox 300 x 440.
// o.arm: "none", "point" (arm up and forward, a finger), "chin" (hand at the chin, thinking), "shake" (arm forward). o.flip: faces left.
// Groups <p>-ar arm, <p>-hd head and hair (nod) ----------
const EINB = (p, o = {}) => { const arm = o.arm || "none";
  const hair = puffs(`${p}-h`, [[150, 190, 76], [112, 118, 46], [160, 98, 48], [206, 116, 38], [74, 160, 44], [62, 212, 36], [84, 252, 30], [120, 78, 30], [196, 80, 26], [236, 140, 24], [40, 180, 26]], SIL, SILD, null, 12);
  const ARM = { none: "",
    point: `${outl("M196 326 Q250 280 270 214", SILL, 40, 10)}<path d="M258 222 Q262 168 280 172 Q292 178 282 222 Z" fill="${SILL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(272, 218, 24)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>`,
    chin: `${outl("M176 430 Q236 370 222 280", SILL, 40, 10)}<path d="${circ(222, 272, 25)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>`,
    shake: `${outl("M190 330 Q250 320 292 330", SILL, 40, 10)}<path d="${circ(296, 330, 24)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>` }[arm];
  const inner_ = `<path d="M22 440 Q20 330 96 300 Q150 284 204 300 Q280 330 278 440 Z" fill="${SILD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M112 300 L150 372 L188 300" fill="none" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/><path d="M150 372 V440" stroke="${SILL}" stroke-width="5"/>
  <path d="${rr(128, 250, 46, 60, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd">${hair}<path d="M224 186 Q250 204 230 218 Z" fill="${SIL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M226 226 Q244 232 238 244 Q226 242 218 236 Z" fill="${SIL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${["M86 130 Q110 96 146 92", "M60 196 Q56 160 82 138", "M170 80 Q198 74 218 98", "M74 246 Q60 228 66 208"].map((d) => `<path d="${d}" fill="none" stroke="${SILL}" stroke-width="7" stroke-linecap="round"/>`).join("")}</g>
  <g id="${p}-ar">${ARM}</g>`;
  return SV(300, 440, o.flip ? `<g transform="translate(300 0) scale(-1 1)">${inner_}</g>` : inner_); };
const EINPIV = { point: "196 326", chin: "176 430", shake: "190 330" };
// ---------- Szilárd: ONLY a silhouette (bust, profile facing left), neat hair with a side parting, round glasses; viewBox 300 x 440 ----------
const SZIB = (p) => SV(300, 440, `<g transform="translate(300 0) scale(-1 1)"><path d="M26 440 Q24 334 98 304 Q150 290 202 304 Q276 334 274 440 Z" fill="${IRON}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M114 304 L150 366 L186 304" fill="none" stroke="${IRONL}" stroke-width="7" stroke-linejoin="round"/><path d="M142 330 L150 366 L158 330 Z" fill="${RED}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${rr(126, 254, 48, 60, 14)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <g id="${p}-hd"><path d="${circ(150, 196, 74)}" fill="${IRON}" stroke="${K}" stroke-width="8"/><path d="M220 190 Q244 208 224 222 Z" fill="${IRON}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M76 190 Q70 118 140 112 Q206 108 224 160 Q180 136 150 150 Q110 124 86 200 Z" fill="${IROND}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M150 150 Q130 134 104 150" fill="none" stroke="${IRONL}" stroke-width="5" stroke-linecap="round"/>
  <path d="M150 188 H176" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="${circ(196, 188, 22)}" fill="#DDEBFF" stroke="${K}" stroke-width="7"/><path d="M186 180 Q192 174 200 176" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M218 188 L226 192" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="${ell(112, 200, 12, 18)}" fill="${IROND}" stroke="${K}" stroke-width="5"/></g></g>`);

// ---------- the old fridge (around 1930): a cabinet on legs with a round cooling drum on top; viewBox 380 x 480.
// o.board: a chalkboard panel with "E=mc²" on the door; o.ajar: the door stands a little open (dark gap at the right edge) ----------
const FRIDGE1 = (p, o = {}) => SV(380, 480, `<defs><clipPath id="${p}-fc"><path d="${rr(30, 120, 320, 330, 30)}"/></clipPath></defs>
  <path d="${rr(70, 430, 30, 46, 8)}" fill="${IRON}" stroke="${K}" stroke-width="6"/><path d="${rr(280, 430, 30, 46, 8)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(96, 98, 188, 30, 8)}" fill="${CHROMED}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(118, 18, 144, 90, 36)}" fill="${CHROME}" stroke="${K}" stroke-width="8"/>${[40, 58, 76, 94].map((y) => `<path d="M128 ${y} H252" stroke="${CHROMED}" stroke-width="5"/>`).join("")}<path d="M136 30 Q160 24 180 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(30, 120, 320, 330, 30)}" fill="${FRIDGE}"/>
  <g clip-path="url(#${p}-fc)"><path d="M300 110 H360 V460 H300 Z" fill="${FRIDGED}" opacity=".7"/><path d="M40 400 H350 V460 H40 Z" fill="${FRIDGED}" opacity=".5"/></g>
  <path d="${rr(30, 120, 320, 330, 30)}" fill="none" stroke="${K}" stroke-width="8"/>
  <path d="${rr(48, 138, 284, 290, 20)}" fill="none" stroke="${FRIDGED}" stroke-width="6"/>
  ${o.ajar ? `<path d="M326 146 L350 140 V434 L326 426 Z" fill="#1A2A1E" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : ""}
  <path d="${rr(296, 230, 22, 92, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="6"/><path d="M302 240 V300" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="M62 150 Q64 142 76 140 H140" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
  ${o.board ? `<rect x="58" y="168" width="232" height="124" rx="12" fill="${BOARD}" stroke="${K}" stroke-width="6"/><path d="M70 278 Q120 272 160 280" fill="none" stroke="${CHALK}" stroke-width="3" opacity=".35"/>
  <text id="${p}-emc" x="174" y="257" text-anchor="middle" font-family="Lilita One" font-size="76" fill="${CHALK}" letter-spacing="1">E=mc²</text>` : ""}`);

// ---------- the Berlin study: blackboard with unreadable chalk formulas (squiggles, fraction bars, an integral) and "E=mc²"; viewBox 540 x 400.
// Chalk strokes <p>-q0..n are drawn in (pathLength 1, dash offset) ----------
const SQUIG = ["M60 86 Q70 60 84 86 T108 86", "M124 70 L150 100 M150 70 L124 100", "M170 86 H230", "M182 64 Q196 50 206 66 Q214 80 228 62", "M186 108 Q200 96 212 110",
  "M60 150 Q56 120 70 116 M70 116 Q62 150 66 184 Q70 200 60 196", "M90 150 Q110 136 124 152 Q134 166 150 150", "M166 152 H200 M183 136 V168", "M220 150 Q236 132 252 150 Q262 162 280 146",
  "M300 70 Q320 56 336 74 Q348 90 372 70", "M392 64 V104 M380 84 H404", "M424 86 Q440 70 456 90 T488 84", "M310 150 H460", "M322 128 Q340 114 352 132", "M390 128 L410 104 L428 132", "M330 176 Q350 166 366 178 Q380 188 400 174"];
const BLACKB = (p) => SV(540, 400, `<path d="${rr(8, 8, 524, 384, 18)}" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="${rr(30, 30, 480, 324, 8)}" fill="${BOARD}" stroke="${K}" stroke-width="6"/>
  <path d="M40 60 Q200 40 360 64" fill="none" stroke="#fff" stroke-width="10" opacity=".05"/><path d="M60 320 Q260 300 480 330" fill="none" stroke="#fff" stroke-width="14" opacity=".05"/>
  ${SQUIG.map((d, i) => `<path id="${p}-q${i}" d="${d}" pathLength="1" fill="none" stroke="${CHALK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".85" stroke-dasharray="1 1"/>`).join("")}
  <rect x="40" y="214" width="300" height="130" rx="6" fill="${BOARD}" opacity="0"/>
  <text id="${p}-emc" x="190" y="312" text-anchor="middle" font-family="Lilita One" font-size="92" fill="${CHALK}" letter-spacing="2">E=mc²</text>
  <path d="${rr(20, 352, 500, 20, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(400, 340, 46, 14, 5)}" fill="${CHALK}" stroke="${K}" stroke-width="4"/><path d="${rr(90, 340, 60, 16, 5)}" fill="#8A7A6A" stroke="${K}" stroke-width="4"/>`);
// a desk with books and a green banker's lamp; viewBox 460 x 200
const DESK = (p) => SV(460, 200, `<path d="${rr(40, 100, 30, 96, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/><path d="${rr(390, 100, 30, 96, 6)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(10, 76, 440, 34, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M24 86 H300" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/>
  <path d="${rr(40, 40, 110, 22, 4)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${rr(50, 18, 96, 22, 4)}" fill="${BLUEP}" stroke="${K}" stroke-width="5"/><path d="${rr(36, 60, 124, 18, 4)}" fill="${GREEND}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(190, 58, 110, 20, 6)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/><path d="M204 66 H284" stroke="${PAPERD}" stroke-width="3"/>
  <path d="M356 76 V34" stroke="${K}" stroke-width="10"/><path d="M356 76 V34" stroke="${BRASS}" stroke-width="4"/><path d="${ell(356, 76, 30, 6)}" fill="${BRASS}" stroke="${K}" stroke-width="5"/>
  <path d="M312 40 Q356 -6 400 40 Z" fill="${GREEN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path id="${p}-lg" d="M316 42 L290 92 H422 L396 42 Z" fill="${BULB}" opacity=".25"/>`);

// ---------- the newspaper: masthead bars (no name), the headline "Gefährliches Leck!" in a band, columns, a little picture of a fridge with a
// green puff; viewBox 780 x 640 ----------
const NEWSP = (p) => SV(780, 640, `<path d="M14 24 L758 10 L766 628 L20 616 Z" fill="${NEWS}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M40 46 H740 M40 62 H740" stroke="${K}" stroke-width="5"/><path d="${rr(250, 70, 280, 26, 6)}" fill="${NEWSD}"/><path d="M40 106 H740" stroke="${K}" stroke-width="4"/>
  <rect x="48" y="118" width="684" height="120" rx="8" fill="${NEWS}" stroke="${K}" stroke-width="5"/>
  <text id="${p}-hl" x="390" y="206" text-anchor="middle" font-family="Lilita One" font-size="80" fill="${K}" letter-spacing="1.5">Gefährliches Leck!</text>
  <path id="${p}-ul" d="M92 222 H688" stroke="${RED}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>
  <path d="${rr(48, 262, 300, 220, 8)}" fill="#DCD2BA" stroke="${K}" stroke-width="5"/>
  <path d="${rr(118, 316, 110, 150, 14)}" fill="${FRIDGE}" stroke="${K}" stroke-width="5"/><path d="${rr(140, 296, 66, 24, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="4"/><path d="M214 360 V400" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
  ${puffs(`${p}-gp`, [[260, 340, 30], [290, 318, 24], [296, 356, 22], [318, 336, 18]], GAS, GASD, GASL, 7)}
  ${Array.from({ length: 9 }, (_, i) => `<path d="M378 ${276 + i * 24} H${i % 3 === 2 ? 640 : 728}" stroke="${NEWSD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  ${Array.from({ length: 4 }, (_, i) => `<path d="M56 ${510 + i * 26} H${i === 3 ? 240 : 340}" stroke="${NEWSD}" stroke-width="10" stroke-linecap="round"/><path d="M380 ${510 + i * 26} H${i === 3 ? 580 : 728}" stroke="${NEWSD}" stroke-width="10" stroke-linecap="round"/>`).join("")}`);
// a silhouette hand gripping the paper edge (mitten with thumb); viewBox 90 x 120
const HANDG = (flip) => SV(90, 120, `<g${flip ? ` transform="translate(90 0) scale(-1 1)"` : ""}><path d="M60 10 Q86 14 84 60 Q84 106 56 112 Q24 116 18 84 L14 40 Q14 12 60 10 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M34 46 Q4 44 6 64 Q10 80 36 76" fill="${SILL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`);

// ---------- the friendly green comic gas cloud (no face, nothing scary); viewBox 360 x 300; groups <p>-g0..3 puff clusters ----------
const GASCL = (p) => SV(360, 300, [[[120, 210, 56], [170, 190, 50], [80, 240, 38], [160, 244, 40]], [[230, 150, 52], [270, 118, 40], [196, 124, 36], [266, 172, 38]],
  [[120, 110, 40], [84, 90, 30], [150, 84, 30]], [[300, 230, 36], [326, 200, 26], [270, 250, 26]]].map((cs, i) => `<g id="${p}-g${i}">${puffs(`${p}-g${i}`, cs, GAS, GASD, GASL, 10)}
  ${cs.slice(0, 2).map(([x, y, r]) => `<path d="M${f1(x - r * 0.4)} ${f1(y + r * 0.2)} Q${f1(x)} ${f1(y - r * 0.2)} ${f1(x + r * 0.4)} ${f1(y + r * 0.15)}" fill="none" stroke="${GASD}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`).join("")}</g>`).join(""));

// ---------- old gas cylinders (olive, rust, grey), each with a warning triangle label (shapes only); viewBox 170 x h ----------
const CYLINDER = (p, h, col, cd, cl) => SV(170, h, `<defs><clipPath id="${p}-cc"><path d="${rr(20, 70, 130, h - 80, 56)}"/></clipPath></defs>
  <path d="${rr(64, 22, 42, 40, 8)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="M50 30 H120" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M50 30 H120" stroke="${BRASSL}" stroke-width="7" stroke-linecap="round"/>
  <path d="${rr(72, 54, 26, 24, 4)}" fill="${BRASSD}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(20, 70, 130, h - 80, 56)}" fill="${col}"/>
  <g clip-path="url(#${p}-cc)"><path d="M112 60 H160 V${h} H112 Z" fill="${cd}" opacity=".7"/><path d="M14 ${h - 70} H160 V${h - 46} H14 Z" fill="${cd}" opacity=".8"/><path d="M40 90 Q44 160 40 ${h - 120}" fill="none" stroke="${cl}" stroke-width="12" stroke-linecap="round" opacity=".8"/></g>
  <path d="${rr(20, 70, 130, h - 80, 56)}" fill="none" stroke="${K}" stroke-width="8"/>
  <g transform="translate(43 ${f1(h * 0.42)}) scale(0.42)">${inner(WARNTRI())}</g>`);

// ---------- the light bulb with a glowing filament; viewBox 200 x 280; group <p>-fi filament, <p>-gw glass glow ----------
const BULBSVG = (p) => SV(200, 280, `<path id="${p}-gw" d="${circ(100, 96, 84)}" fill="${BULB}" opacity=".0"/>
  <path d="M100 14 Q176 14 178 92 Q178 136 140 166 Q128 178 128 196 H72 Q72 178 60 166 Q22 136 22 92 Q24 14 100 14 Z" fill="#FFF8D2" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M52 70 Q60 40 90 32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path id="${p}-fi" d="M80 190 V130 L70 110 L86 100 L100 116 L114 100 L130 110 L120 130 V190" fill="none" stroke="${BULBD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  ${[0, 1, 2].map((i) => `<path d="${rr(70, 196 + i * 22, 60, 22, 8)}" fill="${i % 2 ? STEELD : STEEL}" stroke="${K}" stroke-width="6"/>`).join("")}<path d="M86 262 H114 L106 274 H94 Z" fill="${IRON}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);

// ---------- the drawing of the new fridge on blueprint paper: cabinet, a boiler flask, coiled tubes, pipes; the lines are drawn in
// (pathLength 1); viewBox 720 x 560 ----------
const PLANL = ["M120 80 H380 V500 H120 Z", "M120 250 H380", "M160 120 H340 V220 H160 Z", "M420 470 V170 Q420 120 470 120 H540",
  "M540 120 Q600 120 600 170 V220 Q600 250 570 250 H500 Q470 250 470 280 Q470 310 500 310 H570 Q600 310 600 340 Q600 370 570 370 H500 Q470 370 470 400 Q470 430 500 430 H600",
  "M600 430 V480 H420", "M380 160 H420", "M380 420 H420", "M200 300 Q250 280 300 300 M200 340 Q250 320 300 340 M200 380 Q250 360 300 380"];
const PLAN = (p) => SV(720, 560, `<path d="${rr(12, 12, 696, 536, 14)}" fill="${BLUEP}" stroke="${K}" stroke-width="9"/>
  ${Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 54} 30 V530" stroke="${BLUEPL}" stroke-width="2" opacity=".35"/>`).join("")}${Array.from({ length: 9 }, (_, i) => `<path d="M30 ${50 + i * 56} H690" stroke="${BLUEPL}" stroke-width="2" opacity=".35"/>`).join("")}
  <path d="M26 26 H694 V534 H26 Z" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>
  ${PLANL.map((d, i) => `<path id="${p}-l${i}" d="${d}" pathLength="1" stroke-dasharray="1 1" fill="none" stroke="#fff" stroke-width="${i > 2 && i < 6 ? 12 : 8}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
  <path id="${p}-fl" d="${circ(420, 470, 46)}" fill="${BLUEPD}" stroke="#fff" stroke-width="8"/>
  ${[[414, 486, 9], [432, 462, 7], [406, 458, 6]].map(([x, y, r], i) => `<path id="${p}-b${i}" d="${circ(x, y, r)}" fill="none" stroke="#fff" stroke-width="4"/>`).join("")}`);
const PENCIL = () => SV(70, 300, `<path d="${rr(18, 10, 34, 220, 6)}" fill="${YEL}" stroke="${K}" stroke-width="7"/><path d="M26 10 V230 M44 10 V230" stroke="${BULBD}" stroke-width="4"/>
  <path d="M18 230 L35 290 L52 230 Z" fill="#F4D6A8" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M29 272 L35 290 L41 272 Z" fill="${K}"/><path d="${rr(18, 0, 34, 24, 6)}" fill="${PINK}" stroke="${K}" stroke-width="6"/>`);

// ---------- the motor (cylinder with cooling fins, a wheel that spins) and the red "no" sign; viewBox 560 x 380 ----------
const MOTORSVG = (p) => SV(560, 380, `<path d="${rr(60, 300, 380, 50, 12)}" fill="${IRON}" stroke="${K}" stroke-width="8"/><path d="M110 300 L140 250 H360 L390 300 Z" fill="${IRONL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(80, 90, 340, 190, 60)}" fill="${STEEL}" stroke="${K}" stroke-width="9"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${124 + i * 32} 102 V268" stroke="${STEELD}" stroke-width="9" stroke-linecap="round"/>`).join("")}
  <path d="M100 120 Q160 100 250 104" fill="none" stroke="${STEELL}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rr(420, 166, 60, 38, 8)}" fill="${STEELD}" stroke="${K}" stroke-width="7"/>
  <g id="${p}-wh"><path d="${circ(486, 185, 56)}" fill="${RED}" stroke="${K}" stroke-width="8"/><path d="${circ(486, 185, 20)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>${[0, 60, 120].map((a) => `<path d="M${f1(486 + 50 * Math.cos((a * Math.PI) / 180))} ${f1(185 + 50 * Math.sin((a * Math.PI) / 180))} L${f1(486 - 50 * Math.cos((a * Math.PI) / 180))} ${f1(185 - 50 * Math.sin((a * Math.PI) / 180))}" stroke="${K}" stroke-width="7"/>`).join("")}</g>
  <path d="M90 180 Q40 180 40 240 Q40 290 20 300" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M90 180 Q40 180 40 240 Q40 290 20 300" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>`);
const NOSIGN = () => SV(440, 440, `<path d="${circ(220, 220, 180)}" fill="none" stroke="${K}" stroke-width="64"/><path d="${circ(220, 220, 180)}" fill="none" stroke="${RED}" stroke-width="44"/>
  <path d="M93 93 L347 347" stroke="${K}" stroke-width="64" stroke-linecap="round"/><path d="M93 93 L347 347" stroke="${RED}" stroke-width="44" stroke-linecap="round"/><path d="M110 150 Q130 110 170 90" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`);
const BUBBLE1 = (r = 24) => SV(2 * r + 8, 2 * r + 8, `<path d="${circ(r + 4, r + 4, r)}" fill="#BFEAFF" fill-opacity=".55" stroke="${K}" stroke-width="5"/><path d="M${f1(r * 0.55)} ${f1(r * 0.9)} Q${f1(r * 0.7)} ${f1(r * 0.5)} ${f1(r * 1.1)} ${f1(r * 0.45)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

// ---------- the cut-away fridge: thick insulated walls, a cold food shelf, a boiler with bubbles, tubes with flowing liquid, a thermometer;
// viewBox 620 x 640; <p>-fw the flowing liquid (dash offset), <p>-u0..4 bubbles, <p>-tl thermometer level ----------
const XFLOW = "M470 560 V140 Q470 96 514 96 Q556 96 556 140 V220 Q556 250 526 250 Q496 250 496 280 Q496 310 526 310 Q556 310 556 340 Q556 370 526 370 Q496 370 496 400 Q496 430 526 430 Q556 430 556 460 V560 Z";
const XSEC = (p) => SV(620, 640, `<defs><clipPath id="${p}-xc"><path d="${rr(74, 74, 472, 492, 18)}"/></clipPath><clipPath id="${p}-bc"><path d="${rr(416, 380, 52, 160, 20)}"/></clipPath></defs>
  <path d="${rr(40, 40, 540, 560, 36)}" fill="${FRIDGE}" stroke="${K}" stroke-width="9"/>
  <path d="${rr(58, 58, 504, 524, 26)}" fill="#F6D98A" stroke="${K}" stroke-width="5"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${58 + i * 28} 58 l-24 24" stroke="${BULBD}" stroke-width="4" opacity=".6"/>`).join("")}
  <path d="${rr(74, 74, 472, 492, 18)}" fill="#DDEFFA" stroke="${K}" stroke-width="6"/>
  <g clip-path="url(#${p}-xc)"><path d="M74 74 H392 V566 H74 Z" fill="#C4E4FA"/>
  <path d="M90 250 H380 M90 420 H380" stroke="${CHROMED}" stroke-width="9" stroke-linecap="round"/>
  <path d="${rr(120, 160, 56, 90, 14)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="${rr(132, 140, 32, 24, 6)}" fill="${BLUE}" stroke="${K}" stroke-width="4"/>
  <path d="M216 250 L260 196 L304 250 Z" fill="${YEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(250, 232, 6)}" fill="${BULBD}"/><path d="${circ(272, 238, 4)}" fill="${BULBD}"/>
  <path d="${circ(170, 384, 34)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="M170 350 Q176 336 188 334" fill="none" stroke="${GREEND}" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(240, 340, 100, 80, 12)}" fill="${GREEN}" stroke="${K}" stroke-width="5"/><path d="M252 352 H326" stroke="#fff" stroke-width="5" opacity=".6"/>
  ${[[100, 110], [340, 130], [360, 480], [110, 500], [250, 470]].map(([x, y]) => `<path d="M${x - 14} ${y} H${x + 14} M${x} ${y - 14} V${y + 14} M${x - 10} ${y - 10} L${x + 10} ${y + 10} M${x + 10} ${y - 10} L${x - 10} ${y + 10}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>
  <path d="${XFLOW}" fill="none" stroke="${K}" stroke-width="30" stroke-linejoin="round"/><path d="${XFLOW}" fill="none" stroke="#E8F2FA" stroke-width="18" stroke-linejoin="round"/>
  <path id="${p}-fw" d="${XFLOW}" fill="none" stroke="${BLUE}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="26 18"/>
  <path d="${rr(416, 380, 52, 160, 20)}" fill="#FFE0B8" stroke="${K}" stroke-width="7"/>
  <g clip-path="url(#${p}-bc)"><path d="M416 450 H470 V540 H416 Z" fill="${ORANGE}" opacity=".6"/>${[0, 1, 2, 3, 4].map((i) => `<path id="${p}-u${i}" d="${circ(430 + (i % 3) * 12, 530, 6 + (i % 2) * 3)}" fill="#fff" stroke="${K}" stroke-width="3"/>`).join("")}</g>
  <path d="M424 556 Q442 540 460 556" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`);
const THERMO = (p) => SV(90, 340, `<path d="${rr(28, 10, 34, 260, 17)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${circ(45, 290, 36)}" fill="${BLUE}" stroke="${K}" stroke-width="7"/>
  <path id="${p}-tl" d="${rr(37, 40, 16, 240, 8)}" fill="${BLUE}"/>${[60, 100, 140, 180, 220].map((y) => `<path d="M62 ${y} H74" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <path d="M36 280 Q30 270 36 258" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);

// ---------- the patent certificate: cream paper, wavy ornamental border, a small fridge sketch, lines of writing, a signature, "1930";
// viewBox 460 x 580 ----------
const wave = (x0, y0, x1, y1, n) => { let d = `M${x0} ${y0}`; const dx = (x1 - x0) / n, dy = (y1 - y0) / n; for (let i = 0; i < n; i++) d += ` q${f1(dx / 2 + (dy ? 10 : 0))} ${f1(dy / 2 + (dx ? -10 : 0))} ${f1(dx)} ${f1(dy)}`; return d; };
const CERT46 = (p) => SV(460, 580, `<path d="${rr(14, 14, 432, 552, 10)}" fill="${PARCH}" stroke="${K}" stroke-width="9"/>
  <path d="${rr(36, 36, 388, 508, 6)}" fill="none" stroke="${INK}" stroke-width="5"/>
  <path d="${wave(50, 50, 410, 50, 12)}" fill="none" stroke="${INK}" stroke-width="4"/><path d="${wave(50, 530, 410, 530, 12)}" fill="none" stroke="${INK}" stroke-width="4"/>
  ${[[36, 36], [424, 36], [36, 544], [424, 544]].map(([x, y]) => `<path d="${circ(x, y, 14)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(170, 86, 120, 150, 14)}" fill="none" stroke="${INK}" stroke-width="6"/><path d="M170 150 H290" stroke="${INK}" stroke-width="5"/><path d="M300 110 Q330 110 330 140 V170 Q330 190 312 190 Q296 190 296 206 Q296 222 312 222 H330" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="112" y="252" width="236" height="96" rx="6" fill="${PARCH}"/>
  <text id="${p}-yr" x="230" y="328" text-anchor="middle" font-family="Lilita One" font-size="78" fill="${INK}" letter-spacing="2">1930</text>
  ${[372, 400, 428].map((y, i) => `<path d="M80 ${y} H${i === 2 ? 300 : 380}" stroke="${PARCHD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  <path d="M90 488 Q110 462 124 486 Q136 506 152 474 Q166 450 176 484 Q190 500 220 476" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
// the star seal: a gold star with a ring, two red ribbon tails; viewBox 220 x 260
const STARSEAL = () => SV(220, 260, `<path d="M84 140 L56 252 L88 232 L110 258 L114 150 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M136 140 L164 252 L132 232 L110 258 L106 150 Z" fill="${VELVD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${starPath(110, 112, 104)}" fill="${GOLDB}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="${circ(110, 116, 42)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="6"/>
  <path d="${starPath(110, 116, 26)}" fill="${GOLDD}"/><path d="M70 70 L88 52" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`);

// ---------- the handshake: two sleeves (dark suit with a white cuff / grey suit), the hands clasped in the middle; viewBox 780 x 300;
// and the purse (kiss-lock clasp) with coins; viewBox 320 x 280 ----------
const SHAKE = () => SV(780, 300, `<path d="M-4 96 L300 110 Q320 112 320 134 V190 Q320 210 300 212 L-4 226 Z" fill="${SIL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M790 92 L480 104 Q460 106 460 128 V188 Q460 208 480 210 L790 224 Z" fill="${COAT}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(296, 112, 40, 104, 12)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="${rr(446, 106, 40, 108, 12)}" fill="#EDE8DC" stroke="${K}" stroke-width="7"/>
  <path d="M330 130 Q390 96 452 124 L456 196 Q396 226 334 200 Z" fill="${SILL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M356 130 Q400 118 430 134" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M350 156 Q396 146 436 160 M352 180 Q394 172 434 184" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="M388 96 Q420 70 444 88 Q450 104 420 116" fill="${SILL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M40 130 H240 M560 126 H760" stroke="${SILL}" stroke-width="6" opacity=".5" stroke-linecap="round"/>`);
const PURSE = (p) => SV(320, 280, `<path d="M40 110 Q20 270 160 270 Q300 270 280 110 Z" fill="${LEATH}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M70 150 Q80 240 160 244" fill="none" stroke="${LEATHL}" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M60 130 Q160 150 260 130" fill="none" stroke="${LEATHD}" stroke-width="6" stroke-dasharray="12 10"/>
  <path d="M36 112 Q160 80 284 112" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M36 112 Q160 80 284 112" fill="none" stroke="${BRASS}" stroke-width="10" stroke-linecap="round"/>
  <g id="${p}-cl"><path d="${circ(146, 78, 16)}" fill="${BRASSL}" stroke="${K}" stroke-width="6"/><path d="${circ(176, 78, 16)}" fill="${BRASSL}" stroke="${K}" stroke-width="6"/></g>`);
const COIN46 = () => SV(110, 110, `<path d="${circ(55, 55, 48)}" fill="${GOLDB}" stroke="${K}" stroke-width="7"/><path d="${circ(55, 55, 32)}" fill="none" stroke="${GOLDD}" stroke-width="5"/><path d="${starPath(55, 57, 18)}" fill="${GOLDD}"/>`);

// ---------- the factory: brick hall with a saw-tooth roof, a chimney, arched windows, a big gate whose two doors swing open; no name.
// viewBox 800 x 640; <p>-dl / <p>-dr door halves (hinges at the outer edges), <p>-in the warm light inside ----------
const FACTORY = (p) => SV(800, 640, `<path d="${rr(640, 40, 70, 250, 8)}" fill="${BRICK}" stroke="${K}" stroke-width="8"/><path d="M640 80 H710 M640 110 H710" stroke="${K}" stroke-width="6"/><path d="${rr(630, 26, 90, 26, 6)}" fill="${BRICKD}" stroke="${K}" stroke-width="7"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${40 + i * 180} 260 L${40 + i * 180} 160 L${220 + i * 180} 260 Z" fill="${BRICKD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M${52 + i * 180} 250 L${52 + i * 180} 180 L${170 + i * 180} 246 Z" fill="#9AD4F0" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join("")}
  <path d="${rr(30, 250, 740, 380, 12)}" fill="${BRICK}" stroke="${K}" stroke-width="9"/>
  ${Array.from({ length: 11 }, (_, r) => `<path d="M40 ${290 + r * 30} H760" stroke="${BRICKD}" stroke-width="3" opacity=".6"/>`).join("")}${Array.from({ length: 60 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return `<path d="M${(r % 2 ? 100 : 70) + c * 120} ${262 + r * 30} v28" stroke="${BRICKD}" stroke-width="3" opacity=".5"/>`; }).join("")}
  ${[90, 190, 590, 690].map((x) => `<path d="M${x - 36} 420 V338 Q${x - 36} 300 ${x} 300 Q${x + 36} 300 ${x + 36} 338 V420 Z" fill="#FFD98A" stroke="${K}" stroke-width="7"/><path d="M${x} 302 V420 M${x - 36} 360 H${x + 36}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M250 630 V400 Q250 360 290 360 H510 Q550 360 550 400 V630 Z" fill="${IROND}" stroke="${K}" stroke-width="9"/>
  <g id="${p}-in"><path d="M262 630 V404 Q262 372 292 372 H508 Q538 372 538 404 V630 Z" fill="#FFE27A"/><path d="M330 630 L300 420 H500 L470 630 Z" fill="#FFF6C8" opacity=".8"/>${[0, 1, 2].map((i) => `<path d="M${320 + i * 60} 630 V${520 - i * 20}" stroke="#E8B84A" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>
  <g id="${p}-dl"><path d="M262 630 V404 Q262 372 292 372 H400 V630 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${[420, 480, 540, 600].map((y) => `<path d="M270 ${y} H392" stroke="${WOODD}" stroke-width="5"/>`).join("")}<path d="M272 620 L392 400" stroke="${WOODD}" stroke-width="9"/><path d="${rr(376, 490, 12, 50, 5)}" fill="${IRONL}" stroke="${K}" stroke-width="4"/></g>
  <g id="${p}-dr"><path d="M538 630 V404 Q538 372 508 372 H400 V630 Z" fill="${WOODL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${[420, 480, 540, 600].map((y) => `<path d="M408 ${y} H530" stroke="${WOOD}" stroke-width="5"/>`).join("")}<path d="M528 620 L408 400" stroke="${WOOD}" stroke-width="9"/><path d="${rr(412, 490, 12, 50, 5)}" fill="${IRONL}" stroke="${K}" stroke-width="4"/></g>`);

// ---------- the filing cabinet with the top drawer pulled out, rolled plans and sheets sticking up; viewBox 520 x 680.
// <p>-dr the top drawer front (open: y 80, scale 1.1 about 260 70), <p>-in the drawer inside + plans (squashed to the slot when it closes) ----------
const CABINET = (p) => SV(520, 680, `<path d="${rr(40, 40, 440, 630, 20)}" fill="${CAB}" stroke="${K}" stroke-width="9"/><path d="M430 50 H470 V660 H430 Z" fill="${CABD}" opacity=".6"/>
  ${[1, 2].map((i) => `<path d="${rr(70, 70 + i * 196, 380, 176, 14)}" fill="${CABL}" stroke="${K}" stroke-width="7"/><path d="${rr(210, 124 + i * 196, 100, 24, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="6"/><path d="${rr(220, 90 + i * 196, 80, 26, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="${rr(70, 70, 380, 176, 14)}" fill="#1E2434" stroke="${K}" stroke-width="7"/>
  <g id="${p}-in"><path d="M70 70 H450 L470 150 H50 Z" fill="#8A98AE" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[[110, 150, BLUEP, BLUEPL], [176, 150, "#F6EEDC", "#D8CBAE"], [250, 150, BLUEPD, BLUEP], [330, 150, "#F6EEDC", "#D8CBAE"]].map(([x, y, c, c2], i) => i % 2 ? `<path d="M${x} ${y} L${x + 6} ${y - 96} L${x + 70} ${y - 90} L${x + 66} ${y} Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M${x + 14} ${y - 70} H${x + 56} M${x + 14} ${y - 50} H${x + 50}" stroke="${c2}" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="${rr(x, y - 118, 50, 126, 25)}" fill="${c}" stroke="${K}" stroke-width="6"/><path d="${ell(x + 25, y - 110, 20, 10)}" fill="${c2}" stroke="${K}" stroke-width="4"/><path d="M${x + 12} ${y - 80} V${y - 10}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`).join("")}</g>
  <g id="${p}-dr"><path d="${rr(70, 70, 380, 176, 14)}" fill="${CABL}" stroke="${K}" stroke-width="7"/><path d="${rr(210, 124, 100, 24, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="6"/><path d="${rr(220, 90, 80, 26, 4)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/></g>`);
const DUST = (p) => SV(520, 200, puffs(`${p}-pf`, [[70, 130, 40], [140, 104, 44], [230, 124, 50], [320, 100, 44], [400, 126, 42], [460, 140, 30], [190, 150, 34], [350, 150, 34]], "#EEF0F8", "#C4CADC", "#FFFFFF", 8));

// ---------- the new gas cylinder (light blue, glossy, a snowflake emblem) and the green check mark badge ----------
const NEWCYL = () => SV(240, 620, `<defs><clipPath id="ncyl-c"><path d="${rr(24, 110, 192, 500, 80)}"/></clipPath></defs>
  <path d="${rr(92, 60, 56, 60, 10)}" fill="${CHROME}" stroke="${K}" stroke-width="7"/><path d="${rr(70, 20, 100, 46, 18)}" fill="#fff" stroke="${K}" stroke-width="7"/>
  <path d="${rr(24, 110, 192, 500, 80)}" fill="${NCYL}"/>
  <g clip-path="url(#ncyl-c)"><path d="M160 100 H230 V620 H160 Z" fill="${NCYLD}" opacity=".6"/><path d="M14 250 H230 V300 H14 Z" fill="#fff"/><path d="M56 150 Q62 330 56 540" fill="none" stroke="${NCYLL}" stroke-width="16" stroke-linecap="round"/></g>
  <path d="${rr(24, 110, 192, 500, 80)}" fill="none" stroke="${K}" stroke-width="9"/>
  <g transform="translate(120 420)">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0 -58 V58" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M-16 -44 L0 -30 L16 -44 M-16 44 L0 30 L16 44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}</g>`);
const CHECK = () => SV(220, 220, `<path d="${circ(110, 110, 96)}" fill="${GREEN}" stroke="${K}" stroke-width="10"/><path d="M60 114 L96 150 L162 76" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 114 L96 150 L162 76" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 80 Q60 48 92 36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`);
const FLAKE = (col = "#fff") => SV(100, 100, `<g transform="translate(50 50)">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0 -40 V40" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M0 -40 V40" stroke="${col}" stroke-width="8" stroke-linecap="round"/></g>`).join("")}</g>`);

// ---------- the open fridge with food: shelves with a milk bottle, a cheese wedge, an apple, carrots, a jam jar, a lemonade bottle; the
// open door with eggs and a bottle; light spilling out; viewBox 680 x 620. Food groups <p>-f0..5 ----------
const OPENFR = (p) => SV(680, 620, `<path d="${rr(20, 40, 420, 570, 34)}" fill="${FRIDGE}" stroke="${K}" stroke-width="9"/>
  <path d="${rr(46, 66, 368, 518, 20)}" fill="#FFF8DE" stroke="${K}" stroke-width="6"/><path d="${ell(230, 120, 160, 50)}" fill="#fff" opacity=".8"/>
  <path d="M60 250 H400 M60 420 H400" stroke="${CHROMED}" stroke-width="10" stroke-linecap="round"/>
  <g id="${p}-f0"><path d="M92 240 V150 Q92 130 104 122 V98 H136 V122 Q148 130 148 150 V240 Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${rr(100, 86, 40, 18, 6)}" fill="${BLUE}" stroke="${K}" stroke-width="5"/><path d="M92 180 H148" stroke="${BLUE}" stroke-width="10"/></g>
  <g id="${p}-f1"><path d="M176 240 L300 240 L300 196 L176 226 Z" fill="${YEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(230, 226, 7)}" fill="${BULBD}"/><path d="${circ(272, 218, 9)}" fill="${BULBD}"/></g>
  <g id="${p}-f2"><path d="M320 240 Q300 200 330 184 Q350 178 360 190 Q370 178 390 184 Q412 204 394 240 Z" fill="${RED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M360 188 Q362 170 374 164" fill="none" stroke="${WOODD}" stroke-width="6" stroke-linecap="round"/><path d="M372 170 Q388 160 394 172 Q382 178 372 170 Z" fill="${GREEN}" stroke="${K}" stroke-width="4"/></g>
  <g id="${p}-f3">${[0, 1].map((i) => `<path d="M${90 + i * 70} 410 L${120 + i * 70} 300 L${150 + i * 70} 410 Z" fill="${ORANGE}" stroke="${K}" stroke-width="6" stroke-linejoin="round" transform="rotate(${i ? 12 : -8} ${120 + i * 70} 410)"/><path d="M${112 + i * 70} 300 Q${120 + i * 70} 270 ${128 + i * 70} 300" fill="${GREEN}" stroke="${K}" stroke-width="5" transform="rotate(${i ? 12 : -8} ${120 + i * 70} 410)"/>`).join("")}</g>
  <g id="${p}-f4"><path d="${rr(250, 320, 80, 90, 14)}" fill="${VELV}" stroke="${K}" stroke-width="6"/><path d="M242 320 Q290 296 338 320 L330 336 H250 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${rr(266, 350, 48, 30, 6)}" fill="${PAPER}" stroke="${K}" stroke-width="4"/></g>
  <g id="${p}-f5"><path d="M350 410 V340 Q350 322 362 314 V290 H384 V314 Q396 322 396 340 V410 Z" fill="${GREEN}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M360 340 V396" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>
  <path d="${rr(90, 450, 280, 110, 18)}" fill="#E6F2FA" stroke="${K}" stroke-width="6"/><path d="M110 476 H350" stroke="#fff" stroke-width="6" opacity=".8"/>
  <path d="M440 52 L640 100 V560 L440 606 Z" fill="${FRIDGED}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M462 90 L620 124 V536 L462 574 Z" fill="${FRIDGE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M466 250 L616 262 M466 420 L616 424" stroke="${CHROMED}" stroke-width="9" stroke-linecap="round"/>
  ${[0, 1, 2].map((i) => `<path d="${ell(500 + i * 40, 234 + i * 1.5, 16, 22)}" fill="#FFF2DA" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M520 412 V348 Q520 334 530 328 V306 H550 V328 Q560 334 560 348 V412 Z" fill="${BLUE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the old fridge with "E=mc²" on its door, Einstein's silhouette beside it, a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-gl`, "", 110, 978, 440, 440, HALO(220, "#8AE0FF"))}
${box(`${p}-fr`, cls, 130, 966, 380, 480, FRIDGE1(`${p}-fr`, { board: true }), "50% 100%")}
${box(`${p}-ei`, cls, 530, 1046, 264, 387, EINB(`${p}-ei`, { flip: true }), "50% 100%")}
${box(`${p}-q0`, cls, 846, 1000, 80, 112, QM(), "50% 100%")}
${SPARKS(p, [[110, 1010], [560, 1010], [930, 1210]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["gl", "fr", "ei", "ei-hd", "q0", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
      gsap.set("#${p}-ei-hd", { svgOrigin: "150 250" });`;
// the fridge sways a little, Einstein's head tilts, the "?" wobbles; every loop ends in the frame-0 state
const hookAnim = (p, d) => `${loopKF(`#${p}-fr`, "{ rotation: [0, 1.5, 0, -1.5, 0], scaleY: [1, 1.02, 1, 1.02, 1] }", 0, d, 1.3)}
${loopKF(`#${p}-ei-hd`, "{ rotation: [0, -5, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-ei`, "{ y: [0, -8, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-q0`, "{ rotation: [0, 10, 0, -10, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-gl`, "{ scale: [1, 1.05, 1] }", 0, d, 0.85)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: alter Kuehlschrank mit E=mc2 auf der Tuer, Einstein-Silhouette, Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}
// a chalk line drawn in: pathLength 1, offset 1 -> 0
const drawIn = (sel, at, dur = 0.25) => `      tl.fromTo("${sel}", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${dur}, ease: "power1.inOut", immediateRender: true }, ${at});`;

// ================= ZIMMER: the Berlin study - blackboard with formulas and "E=mc²", a desk, Einstein's silhouette points at the board (c02) =================
{
  const p = "zimmer";
  const [s, d] = S(p);
  scenes.push(scene(p, "Berliner Arbeitszimmer: Formeltafel, Schreibtisch, Einstein-Silhouette zeigt auf die Tafel", s, d, "",
    `${box("zimmer-bb", "zimmer-stk", 100, 560, 540, 400, BLACKB("zimmer-bb"), "50% 50%")}
${box("zimmer-ei", "zimmer-stk", 600, 820, 300, 440, EINB("zimmer-ei", { arm: "point", flip: true }), "50% 100%")}
${box("zimmer-dk", "zimmer-stk", 500, 1160, 460, 200, DESK("zimmer-dk"), "50% 100%")}
${SPARKS(p, [[690, 640], [150, 1120]], 40)}`,
    `      gsap.set("#zimmer-ei-ar", { svgOrigin: "${EINPIV.point}" }); gsap.set("#zimmer-ei-hd", { svgOrigin: "150 250" });
${pop("#zimmer-bb", 0, 0.9, 0.24, 0, 20)}${pop("#zimmer-ei", 0.03, 0.85, 0.24, 0, 26)}${pop("#zimmer-dk", 0.05, 0.85, 0.24, 0, 20)}
${SQUIG.map((_, i) => drawIn(`#zimmer-bb-q${i}`, f2(0.05 + i * 0.07), 0.22)).join("\n")}
      tl.fromTo("#zimmer-bb-emc", { scale: 0.6, opacity: 0, svgOrigin: "190 280" }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.05);
${loopKF("#zimmer-ei-ar", "{ rotation: [0, -8, 0, 6, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#zimmer-ei-hd", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#zimmer-dk-lg", "{ opacity: [0.25, 0.45, 0.25] }", 0.2, f2(d - 0.3), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ZEITUNG: the newspaper "Gefährliches Leck!" held by two silhouette hands, the wild hair peeks over the top (c03) =================
{
  const p = "zeitung";
  const [s, d] = S(p);
  const hair = SV(340, 190, puffs("zeitung-hr", [[170, 150, 80], [100, 118, 50], [240, 118, 50], [150, 70, 44], [210, 72, 38], [60, 150, 34], [280, 150, 34]], SIL, SILD, null, 12) +
    ["M90 110 Q120 70 160 66", "M220 70 Q256 80 270 110"].map((dd) => `<path d="${dd}" fill="none" stroke="${SILL}" stroke-width="7" stroke-linecap="round"/>`).join(""));
  scenes.push(scene(p, "Zeitung mit Schlagzeile Gefaehrliches Leck!, Haarschopf dahinter, Haende halten sie", s, d, "",
    `${box("zeitung-hr", "zeitung-stk", 370, 650, 340, 190, hair, "50% 100%")}
${box("zeitung-np", "zeitung-stk", 150, 760, 780, 640, NEWSP("zeitung-np"), "50% 50%")}
${box("zeitung-h0", "zeitung-stk", 112, 1000, 90, 120, HANDG(false), "50% 50%")}
${box("zeitung-h1", "zeitung-stk", 880, 990, 90, 120, HANDG(true), "50% 50%")}`,
    `${pop("#zeitung-np", 0, 0.85, 0.24, -3, 24)}${pop("#zeitung-hr", 0.08, 0.7, 0.22, 0, 30)}${pop("#zeitung-h0", 0.02, 0.7, 0.2, 0, 0)}${pop("#zeitung-h1", 0.02, 0.7, 0.2, 0, 0)}
${drawIn("#zeitung-np-ul", 0.45, 0.3)}
      tl.to("#zeitung-np-hl", { keyframes: { scale: [1, 1.06, 1] }, svgOrigin: "390 180", duration: 0.35, ease: "none" }, 0.8);
${loopKF("#zeitung-np", "{ rotation: [0, 1, 0, -1, 0], y: [0, -6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#zeitung-h0", "{ rotation: [0, 1, 0, -1, 0], y: [0, -6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#zeitung-h1", "{ rotation: [0, 1, 0, -1, 0], y: [0, -6, 0, -6, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#zeitung-hr", "{ y: [0, -14, 0], rotation: [0, -3, 0] }", 0.3, f2(d - 0.4), 0.9)}`));
}

// ================= LECK: the old fridge with its door ajar, a friendly green comic gas cloud puffs out, a warning triangle on a stand (c04) =================
{
  const p = "leck";
  const [s, d] = S(p);
  scenes.push(scene(p, "Alter Kuehlschrank undicht: gruene Comic-Gaswolke, Warndreieck", s, d, "",
    `${box("leck-fr", "leck-stk", 100, 900, 380, 480, FRIDGE1("leck-fr", { ajar: true }), "50% 100%")}
${box("leck-gc", "", 400, 820, 360, 300, GASCL("leck-gc"), "0% 100%")}
${box("leck-wt", "leck-stk", 770, 1050, 200, 250, WARNTRI(true), "50% 100%")}`,
    `      gsap.set(["#leck-gc-g0", "#leck-gc-g1", "#leck-gc-g2", "#leck-gc-g3"], { svgOrigin: "80 280" });
${pop("#leck-fr", 0, 0.85, 0.24, 0, 20)}
      tl.fromTo("#leck-gc-g0", { scale: 0.35 }, { scale: 1, duration: 0.5, ease: "power2.out", immediateRender: true }, 0);
${[1, 2, 3].map((i) => `      tl.fromTo("#leck-gc-g${i}", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: true }, ${f2(0.15 + i * 0.18)});`).join("\n")}
${popWhole("#leck-wt", 0.35, -12, 0)}
      tl.to("#leck-wt", { keyframes: { rotation: [0, -6, 5, -3, 0] }, duration: 0.6, ease: "none" }, 0.62);
${loopKF("#leck-gc", "{ x: [0, 8, 0, -4, 0], y: [0, -10, 0, -6, 0] }", 0.2, f2(d - 0.3), 0.9)}
${loopKF("#leck-fr", "{ rotation: [0, -1.2, 0, 1.2, 0] }", 0.3, f2(d - 0.4), 0.55)}`));
}

// ================= FLASCHEN: three old gas cylinders with warning triangles (no skull), one wobbles and lets out a small green puff (c05) =================
{
  const p = "flaschen";
  const [s, d] = S(p);
  const puff = SV(160, 130, puffs("flaschen-pf", [[80, 76, 40], [40, 88, 26], [120, 86, 28], [84, 40, 26]], GAS, GASD, GASL, 9));
  scenes.push(scene(p, "Alte Gasflaschen mit Warndreieck, kleiner gruener Puff", s, d, "",
    `${box("flaschen-c0", "flaschen-stk", 150, 820, 170, 560, CYLINDER("flaschen-c0", 560, CYL, CYLD, CYLL), "50% 100%")}
${box("flaschen-c1", "flaschen-stk", 380, 740, 170, 640, CYLINDER("flaschen-c1", 640, BRICK, BRICKD, "#D88A6A"), "50% 100%")}
${box("flaschen-c2", "flaschen-stk", 610, 880, 170, 500, CYLINDER("flaschen-c2", 500, IRONL, IRON, "#8A94B4"), "50% 100%")}
${box("flaschen-pf", "", 612, 770, 160, 130, puff, "50% 100%")}`,
    `${pop("#flaschen-c0", 0, 0.8, 0.24, 0, 24)}${pop("#flaschen-c1", 0.05, 0.8, 0.24, 0, 24)}${pop("#flaschen-c2", 0.1, 0.8, 0.24, 0, 24)}
      tl.to("#flaschen-c1", { keyframes: { rotation: [0, -4, 3, -2, 0] }, duration: 0.6, ease: "none" }, 0.5);
      tl.fromTo("#flaschen-pf", { scale: 0.2, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.55);
${loopKF("#flaschen-pf", "{ y: [0, -14, 0], x: [0, 10, 0] }", 1.05, f2(d - 1.15), 0.6)}
${loopKF("#flaschen-c0", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#flaschen-c2", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 0.8)}`));
}

// ================= IDEE: Einstein thinks (hand at the chin), a light bulb pops up above his head and lights up (c06) =================
{
  const p = "idee";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gluehbirne ueber Einsteins Silhouette", s, d, "",
    `${box("idee-gr", "", 380, 620, 400, 400, GLOWR(200, BULB, "idee-gg"))}
${box("idee-ei", "idee-stk", 250, 930, 320, 469, EINB("idee-ei", { arm: "chin" }), "50% 100%")}
${box("idee-bu", "idee-stk", 500, 660, 160, 224, BULBSVG("idee-bu"), "50% 100%")}
${SPARKS(p, [[420, 700], [760, 760], [760, 1020]], 46)}`,
    `      gsap.set("#idee-gr", { transformOrigin: "50% 50%" }); gsap.set("#idee-gg", { svgOrigin: "200 200" }); gsap.set("#idee-ei-ar", { svgOrigin: "${EINPIV.chin}" }); gsap.set("#idee-ei-hd", { svgOrigin: "150 250" });
${pop("#idee-ei", 0, 0.85, 0.24, 0, 24)}
      tl.fromTo("#idee-bu", { scale: 0.3, opacity: 0, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.35);
      tl.fromTo("#idee-gr", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.6);
      tl.to("#idee-bu-gw", { opacity: 0.55, duration: 0.15, ease: "none" }, 0.6);
      tl.to("#idee-bu-fi", { stroke: "${ORANGE}", duration: 0.15, ease: "none" }, 0.6);
      tl.to("#idee-gg", { rotation: 30, duration: ${f2(d - 0.7)}, ease: "none" }, 0.6);
      tl.to("#idee-ei-hd", { rotation: -8, duration: 0.25, ease: "power2.out" }, 0.6);
${loopKF("#idee-bu", "{ y: [0, -10, 0], rotation: [0, 4, 0] }", 0.7, f2(d - 0.8), 0.6)}
${loopKF("#idee-ei-ar", "{ rotation: [0, 4, 0] }", 0.3, f2(d - 0.4), 0.5)}
${twinkle(p, 3, 0.6, f2(d - 0.7))}`));
}

// ================= SZILARD: Einstein (left) and his former student Szilárd with round glasses (right), the name plate "Leó Szilárd" (c07) =================
{
  const p = "szilard";
  const [s, d] = S(p);
  scenes.push(scene(p, "Einstein und Szilard als Silhouetten, Namensschild Leo Szilard", s, d, "",
    `${box("szilard-ei", "szilard-stk", 120, 870, 300, 440, EINB("szilard-ei", { arm: "shake" }), "50% 100%")}
${box("szilard-sz", "szilard-stk", 590, 860, 300, 440, SZIB("szilard-sz"), "50% 100%")}
${plate("szilard-pl", 500, 1264, 480, 116, "Leó Szilárd", 78, `background:${CREAM};`, K)}
${SPARKS(p, [[470, 860], [960, 900]], 40)}`,
    `      gsap.set(["#szilard-ei-hd", "#szilard-sz-hd"], { svgOrigin: "150 250" }); gsap.set("#szilard-ei-ar", { svgOrigin: "${EINPIV.shake}" });
${pop("#szilard-ei", 0, 0.85, 0.24, 0, 22)}
      tl.fromTo("#szilard-sz", { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.05);
${popWhole("#szilard-pl", 0.3, -5, 0)}
${loopKF("#szilard-ei-hd", "{ rotation: [0, 6, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#szilard-sz-hd", "{ rotation: [0, -5, 0] }", 0.5, f2(d - 0.6), 0.7)}
${loopKF("#szilard-ei-ar", "{ rotation: [0, -6, 0] }", 0.4, f2(d - 0.5), 0.6)}
${loopKF("#szilard-pl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.6, f2(d - 0.7), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ENTWURF: the drawing of the new fridge on blueprint paper - the lines draw themselves, a pencil follows (c08) =================
{
  const p = "entwurf";
  const [s, d] = S(p);
  scenes.push(scene(p, "Entwurf auf Blaupapier: Schrank, Roehren, Kolben - Linien zeichnen sich, Bleistift", s, d, "",
    `${box("entwurf-pl", "entwurf-stk", 160, 800, 720, 560, PLAN("entwurf-pl"), "50% 50%")}
${box("entwurf-pc", "entwurf-stk", 800, 760, 70, 300, PENCIL(), "50% 100%")}`,
    `${pop("#entwurf-pl", 0, 0.9, 0.24, -2, 20)}
${PLANL.map((_, i) => drawIn(`#entwurf-pl-l${i}`, f2(0.08 + i * 0.14), i === 4 ? 0.5 : 0.3)).join("\n")}
      tl.fromTo("#entwurf-pl-fl", { scale: 0, svgOrigin: "420 470" }, { scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.5);
${[0, 1, 2].map((i) => `      tl.fromTo("#entwurf-pl-b${i}", { y: 0, opacity: 0 }, { y: -40, opacity: 1, duration: 0.5, ease: "none", immediateRender: true }, ${f2(0.8 + i * 0.2)});`).join("\n")}
      tl.fromTo("#entwurf-pc", { x: -560, y: 40, rotation: 14 }, { x: -60, y: 260, rotation: 8, duration: 1.2, ease: "sine.inOut", immediateRender: true }, 0);
      tl.to("#entwurf-pc", { x: 0, y: 0, rotation: 0, duration: ${f2(d - 1.3)}, ease: "sine.inOut" }, 1.2);
${loopKF("#entwurf-pl", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.3, f2(d - 0.4), 1.0)}`));
}

// ================= MOTOR: a motor with a spinning wheel - the red "no" sign slams over it, bubbles rise (c09) =================
{
  const p = "motor";
  const [s, d] = S(p);
  const BUBS = [[160, 1250, 22], [300, 1300, 16], [880, 1220, 20], [840, 1330, 14], [140, 1040, 14], [920, 980, 18]];
  scenes.push(scene(p, "Motor wird durchgestrichen, Blasen steigen", s, d, "",
    `${box("motor-mo", "motor-stk", 240, 860, 560, 380, MOTORSVG("motor-mo"), "50% 100%")}
${box("motor-no", "motor-stk", 330, 690, 380, 380, NOSIGN(), "50% 50%")}
${BUBS.map(([x, y, r], i) => box(`motor-u${i}`, "", x - r - 4, y - r - 4, 2 * r + 8, 2 * r + 8, BUBBLE1(r))).join("\n")}`,
    `      gsap.set("#motor-mo-wh", { svgOrigin: "486 185" });
${pop("#motor-mo", 0, 0.85, 0.24, 0, 22)}
      tl.to("#motor-mo-wh", { rotation: 720, duration: 0.5, ease: "none" }, 0);
      tl.fromTo("#motor-no", { scale: 1.15, opacity: 0, rotation: -10 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.45);
      tl.to("#motor-no", { keyframes: { scale: [1, 0.9, 1.04, 1] }, duration: 0.25, ease: "none" }, 0.67);
      tl.to("#motor-mo-wh", { rotation: 760, duration: 0.5, ease: "power3.out" }, 0.5);
      tl.to("#motor-mo", { keyframes: { y: [0, 8, 0], scaleY: [1, 0.96, 1] }, duration: 0.25, ease: "none" }, 0.67);
${BUBS.map((_, i) => `      tl.fromTo("#motor-u${i}", { y: 0, opacity: 0, scale: 0.5 }, { y: -${160 + (i % 3) * 30}, opacity: 1, scale: 1, duration: ${f2(d - 0.3 - i * 0.05)}, ease: "sine.out", immediateRender: true }, ${f2(0.1 + i * 0.05)});`).join("\n")}
${loopKF("#motor-no", "{ rotation: [0, -3, 0, 3, 0] }", 0.95, f2(d - 1.05), 0.6)}`));
}

// ================= SCHNITT: the cut-away fridge - only the liquid flows in the tubes and bubbles rise, the thermometer falls (c10) =================
{
  const p = "schnitt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Kuehlschrank-Querschnitt: Fluessigkeit fliesst, Blasen steigen, Thermometer faellt", s, d, "",
    `${box("schnitt-xs", "schnitt-stk", 250, 760, 620, 640, XSEC("schnitt-xs"), "50% 50%")}
${box("schnitt-th", "schnitt-stk", 120, 900, 90, 340, THERMO("schnitt-th"), "50% 100%")}
${SPARKS(p, [[150, 820], [170, 1320]], 40)}`,
    `      gsap.set("#schnitt-th-tl", { svgOrigin: "45 280" });
${pop("#schnitt-xs", 0, 0.9, 0.24, 0, 20)}${pop("#schnitt-th", 0.06, 0.8, 0.22, -6, 0)}
      tl.fromTo("#schnitt-xs-fw", { strokeDashoffset: 0 }, { strokeDashoffset: -${44 * 12}, duration: ${d}, ease: "none", immediateRender: true }, 0);
${[0, 1, 2, 3, 4].map((i) => `      tl.fromTo("#schnitt-xs-u${i}", { y: 0 }, { y: -160, duration: 0.7, ease: "power1.in", repeat: ${Math.max(0, Math.floor((d - 0.2 - i * 0.14) / 0.7) - 1)}, immediateRender: true }, ${f2(0.1 + i * 0.14)});`).join("\n")}
      tl.fromTo("#schnitt-th-tl", { scaleY: 1, fill: "${RED}" }, { scaleY: 0.35, fill: "${BLUE}", duration: 1.4, ease: "power2.inOut", immediateRender: true }, 0.2);
${loopKF("#schnitt-th", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= PATENT: the certificate with a fridge sketch and "1930", the plate "Patent", the gold star seal is pressed on (c11) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde 1930 mit Stern-Siegel", s, d, "",
    `${box("patent-gr", "", 250, 700, 560, 560, GLOWR(280, GOLDL, "patent-gg"))}
${box("patent-ce", "patent-stk", 300, 700, 460, 580, CERT46("patent-ce"), "50% 50%")}
${box("patent-se", "patent-stk", 640, 1080, 200, 236, STARSEAL(), "50% 40%")}
${plate("patent-pl", 376, 586, 308, 110, "Patent", 80, `background:${YEL};`, K)}
${SPARKS(p, [[200, 800], [880, 860], [200, 1220]], 46)}`,
    `      gsap.set("#patent-gr", { transformOrigin: "50% 50%" }); gsap.set("#patent-gg", { svgOrigin: "280 280" });
${pop("#patent-ce", 0, 0.85, 0.24, 4, 20)}
${popWhole("#patent-pl", 0.1, 6, 0)}
      tl.fromTo("#patent-gr", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#patent-gg", { rotation: -30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#patent-se", { opacity: 0, scale: 1.25, rotation: -40 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.4);
      tl.to("#patent-se", { keyframes: { scale: [1, 0.86, 1.06, 1] }, duration: 0.25, ease: "none" }, 0.62);
${loopKF("#patent-ce", "{ rotation: [0, -1.2, 0, 1.2, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#patent-pl", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 0.65)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= KAUF: a handshake (two silhouette sleeves), below a purse that opens, coins hop out (c12) =================
{
  const p = "kauf";
  const [s, d] = S(p);
  const CO = [[300, 1040], [520, 990], [730, 1050]];
  scenes.push(scene(p, "Handschlag-Silhouetten und Geldbeutel mit Muenzen", s, d, "",
    `${box("kauf-hs", "kauf-stk", 150, 650, 780, 300, SHAKE(), "50% 50%")}
${box("kauf-pu", "kauf-stk", 380, 1100, 320, 280, PURSE("kauf-pu"), "50% 100%")}
${CO.map(([x, y], i) => box(`kauf-c${i}`, "kauf-stk", x - 55, y - 55, 110, 110, COIN46())).join("\n")}
${SPARKS(p, [[200, 1050], [880, 1000], [880, 1260]], 44)}`,
    `      gsap.set("#kauf-pu-cl", { svgOrigin: "161 78" });
${pop("#kauf-hs", 0, 0.85, 0.24, 0, 0)}${pop("#kauf-pu", 0.08, 0.7, 0.24, 0, 24)}
${loopKF("#kauf-hs", "{ y: [0, -22, 0, 18, 0] }", 0.2, f2(d - 0.3), 0.55)}
${CO.map((_, i) => `      tl.fromTo("#kauf-c${i}", { opacity: 0, scale: 0.4, y: 200, x: ${(1 - i) * 110} }, { opacity: 1, scale: 1, y: 0, x: 0, duration: 0.35, ease: "back.out(1.8)", immediateRender: true }, ${f2(0.45 + i * 0.15)});
${loopKF(`#kauf-c${i}`, "{ rotation: [0, 14, 0, -14, 0], y: [0, -12, 0, -12, 0] }", f2(0.8 + i * 0.15), f2(d - 0.9 - i * 0.15), 0.6)}`).join("\n")}
      tl.to("#kauf-pu-cl", { keyframes: { y: [0, -10, 0], scale: [1, 1.15, 1] }, duration: 0.3, ease: "none" }, 0.4);
${loopKF("#kauf-pu", "{ rotation: [0, -2, 0, 2, 0] }", 0.4, f2(d - 0.5), 0.7)}
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= FABRIK: the factory (no name) - its big gate opens slowly, warm light inside (c13) =================
{
  const p = "fabrik";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fabrik ohne Namen, grosses Tor oeffnet sich langsam", s, d, "",
    `${box("fabrik-fa", "fabrik-stk", 140, 760, 800, 640, FACTORY("fabrik-fa"), "50% 100%")}`,
    `      gsap.set("#fabrik-fa-dl", { svgOrigin: "262 500" }); gsap.set("#fabrik-fa-dr", { svgOrigin: "538 500" });
${pop("#fabrik-fa", 0, 0.92, 0.24, 0, 16)}
      tl.to("#fabrik-fa-dl", { scaleX: 0.3, duration: ${f2(d - 0.4)}, ease: "power1.inOut" }, 0.2);
      tl.to("#fabrik-fa-dr", { scaleX: 0.3, duration: ${f2(d - 0.4)}, ease: "power1.inOut" }, 0.2);
      tl.fromTo("#fabrik-fa-in", { opacity: 0.7 }, { opacity: 1, duration: ${f2(d - 0.4)}, ease: "none", immediateRender: true }, 0.2);`));
}

// ================= SCHUBLADE: the filing cabinet - the open drawer with the plans SLAMS shut, a dust puff, it shakes (c14, punchline) =================
{
  const p = "schublade";
  const [s, d] = S(p);
  const SLAM = 0.2;
  scenes.push(scene(p, "Aktenschrank: Schublade mit Plaenen knallt zu", s, d, "",
    `${box("schublade-ca", "schublade-stk", 280, 700, 520, 680, CABINET("schublade-ca"), "50% 100%")}
${box("schublade-du", "", 280, 690, 520, 200, DUST("schublade-du"), "50% 50%")}
${[[200, 760], [880, 800], [200, 1180], [880, 1150]].map(([x, y], i) => box(`schublade-st${i}`, "schublade-stk", x - 40, y - 40, 80, 80, STAR(i % 2 ? "#fff" : YEL))).join("\n")}`,
    `      gsap.set("#schublade-ca-dr", { svgOrigin: "260 70" }); gsap.set("#schublade-ca-in", { svgOrigin: "260 70" });
      // open at the cut (plans visible), then it slams shut
      tl.fromTo("#schublade-ca-dr", { y: 80, scale: 1.1 }, { y: 0, scale: 1, duration: 0.12, ease: "power4.in", immediateRender: true }, ${SLAM});
      tl.fromTo("#schublade-ca-in", { scaleY: 1 }, { scaleY: 0, duration: 0.12, ease: "power4.in", immediateRender: true }, ${SLAM});
      tl.fromTo("#schublade-ca", { y: 0 }, { keyframes: { y: [0, 10, -6, 3, 0], rotation: [0, -1.5, 1, -0.5, 0] }, duration: 0.4, ease: "none", immediateRender: true }, ${f2(SLAM + 0.12)});
      tl.fromTo("#schublade-du", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, ${f2(SLAM + 0.12)});
      tl.to("#schublade-du", { opacity: 0, scale: 1.08, duration: 0.3, ease: "power1.in" }, ${f2(SLAM + 0.4)});
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#schublade-st${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(SLAM + 0.14 + i * 0.06)});
${loopKF(`#schublade-st${i}`, "{ rotation: [0, 30, 0, -30, 0], scale: [1, 0.8, 1, 0.8, 1] }", f2(SLAM + 0.4 + i * 0.06), f2(d - SLAM - 0.5 - i * 0.06), 0.7)}`).join("\n")}
${loopKF("#schublade-ca", "{ scaleY: [1, 1.015, 1] }", 0.8, f2(d - 0.9), 0.6)}`));
}

// ================= NEUGAS: the new light-blue gas cylinder with a snowflake, a big green check mark, snowflakes (c15) =================
{
  const p = "neugas";
  const [s, d] = S(p);
  const FL = [[220, 860], [860, 1160], [230, 1240], [900, 880]];
  scenes.push(scene(p, "Neue Gasflasche mit Haken", s, d, "",
    `${box("neugas-gr", "", 240, 820, 560, 560, GLOWR(280, "#C8F6FF", "neugas-gg"))}
${box("neugas-cy", "neugas-stk", 400, 800, 208, 537, NEWCYL(), "50% 100%")}
${box("neugas-ck", "neugas-stk", 650, 850, 200, 200, CHECK(), "50% 50%")}
${FL.map(([x, y], i) => box(`neugas-f${i}`, "neugas-stk", x - 36, y - 36, 72, 72, FLAKE(i % 2 ? "#BFEAFF" : "#fff"))).join("\n")}`,
    `      gsap.set("#neugas-gr", { transformOrigin: "50% 50%" }); gsap.set("#neugas-gg", { svgOrigin: "280 280" });
${pop("#neugas-cy", 0, 0.8, 0.26, 0, 26)}
      tl.fromTo("#neugas-gr", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#neugas-gg", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#neugas-ck", { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.45);
${loopKF("#neugas-ck", "{ scale: [1, 1.08, 1] }", 0.8, f2(d - 0.9), 0.6)}
${loopKF("#neugas-cy", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${FL.map((_, i) => `      tl.fromTo("#neugas-f${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out", immediateRender: true }, ${f2(0.15 + i * 0.08)});
${loopKF(`#neugas-f${i}`, "{ rotation: [0, 60], y: [0, 14] }", f2(0.4 + i * 0.08), f2(d - 0.5 - i * 0.08), 0.9).replace('"sine.inOut"', '"none"')}`).join("\n")}`));
}

// ================= FRAGE: the open fridge full of food, light spills out; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-fr", "#frage-lt", "#frage-s0", "#frage-s1"];
  const light = SV(300, 560, `<path d="M0 40 L300 0 V560 L0 520 Z" fill="${BULB}" opacity=".22"/>`);
  scenes.push(scene(p, "Offener Kuehlschrank mit Essen; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-lt", "", 100, 800, 300, 560, light, "0% 50%")}
${box("frage-fr", "frage-stk", 150, 780, 680, 620, OPENFR("frage-fr"), "50% 100%")}
${SPARKS(p, [[120, 820], [930, 880]], 40)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set([0, 1, 2, 3, 4, 5].map((i) => "#frage-fr-f" + i), { transformOrigin: "50% 100%" });
${pop("#frage-fr", 0, 0.85, 0.24, 0, 22)}
      tl.fromTo("#frage-lt", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: true }, 0.1);
${[0, 1, 2, 3, 4, 5].map((i) => `      tl.fromTo("#frage-fr-f${i}", { scale: 0.5 }, { scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, ${f2(0.15 + i * 0.07)});
${loopKF(`#frage-fr-f${i}`, `{ y: [0, ${i % 2 ? -10 : -6}, 0], rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, f2(0.45 + i * 0.07), f2(LOOP - 0.55 - i * 0.07), 0.6 + i * 0.05)}`).join("\n")}
${loopKF("#frage-fr", "{ rotation: [0, 0.8, 0, -0.8, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the fridge shrinks with the text in the last 3 frames; in the loop frame the hook picture replaces it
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
const HOOKW = ["#1930", "/", "*EINSTEIN", "/", "hatte", "ein", "/", "Kühlschrank-", "/", "Patent?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Ja,", "*DER", "Einstein!"] },
  { id: "c03", words: ["Er", "liest", "in", "der", "/", "*ZEITUNG\u00A0…"] },
  { id: "c04", words: ["…\u00A0ein", "Kühlschrank", "/", "war", "*UNDICHT."] },
  { id: "c05", words: ["{80}Damals", "{80}nutzten", "{80}viele", "/", "*GIFTIGES", "Gas!"] },
  { id: "c06", words: ["{84}Einstein", "{84}denkt:", "{84}Das", "/", "geht", "*{132}SICHERER!"] },
  { id: "c07", words: ["Mit", "seinem", "/", "Ex-Studenten", "/", "*{120}LEÓ~SZILÁRD\u00A0…"] },
  { id: "c08", words: ["…\u00A0entwirft", "er", "einen", "/", "*NEUEN", "/", "*{120}KÜHLSCHRANK."] },
  { id: "c09", words: ["Ganz", "ohne", "/", "*MOTOR!"] },
  { id: "c10", words: ["Keine", "Teile,", "die", "/", "sich", "*BEWEGEN."] },
  { id: "c11", words: ["Dann:", "*PATENT!"] },
  { id: "c12", words: ["Eine", "große", "Firma", "/", "*KAUFT", "die", "Idee!"] },
  { id: "c13", words: ["Doch", "die", "*FIRMA", "/", "baut", "ihn\u00A0…"] },
  { id: "c14", words: ["!NIE!"], shake: "y" },
  { id: "c15", words: ["Bald", "kam", "ein", "/", "*SICHERERES", "/", "*KÜHLGAS."] },
  { id: "c16", words: ["Was", "ist", "in", "/", "*DEINEM", "/", "*{120}KÜHLSCHRANK?"], fadeEnd: true },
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
const PT = +(process.env.PT || 280); // punchline size: the largest type in the film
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
// ================= backgrounds (looks switched at the cuts; the upper part behind the caption block, y 280-1000, stays a plain wall or sky):
// H deep night blue with an icy glow, faint stars, a dark kitchen floor of long boards (hook, loop); Z the Berlin study (olive wallpaper with
// fine stripes, a dark wooden wainscot, warm floor boards); N warm reading-lamp glow; L a pale kitchen (mint wall, a shelf line, long
// linoleum strips); F a cellar (dark brick wall low, long concrete slabs); I violet with a warm glow (idea); S the study in blue-grey with a
// low bookshelf; E the drafting room (beige, a wooden table edge low); M teal glow; X deep blue with cold rays (cut-away); P wine red with
// golden rays (patent); G green with coin sparkles (deal); B evening sky over a factory yard; D a dim office in a spotlight (punchline);
// R fresh mint rays (new gas); O the kitchen at night (blue wall, floor boards). Floors are boards, slabs or strips, never a checkerboard. =================
{
  const R = mulberry32(4646);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900, col = "#fff") => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="${col}" opacity="${op}"/>`; }).join("");
  const SEAMS = [230, 760, 470, 910, 350, 640, 160, 580, 860];
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/><path d="M${SEAMS[r % SEAMS.length]} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/><path d="M40 ${y + h * 0.5} H${SEAMS[r % SEAMS.length] - 40}" stroke="${seam}" stroke-width="2" opacity=".35"/>`; }).join("");
  const strips = (y0, base, line) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M0 ${y0 + 30 + i * 70} H1080" stroke="${line}" stroke-width="${4 + i}"/>`).join("");
  const slabs = (y0, base, line) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: 6 }, (_, r) => `<path d="M0 ${y0 + r * 90} H1080" stroke="${line}" stroke-width="6"/><path d="M${[300, 720, 480, 860, 200, 640][r]} ${y0 + r * 90} V${y0 + r * 90 + 90}" stroke="${line}" stroke-width="6"/>`).join("");
  const wainscot = (y0, y1, base, panel, edge) => `<path d="M0 ${y0} H1080 V${y1} H0 Z" fill="${base}"/><path d="M0 ${y0} H1080" stroke="${edge}" stroke-width="14"/>` +
    Array.from({ length: 5 }, (_, i) => `<path d="${rr(30 + i * 210, y0 + 40, 180, y1 - y0 - 80, 8)}" fill="${panel}" stroke="${edge}" stroke-width="5"/>`).join("");
  const stripes = (col, op) => Array.from({ length: 18 }, (_, i) => `<path d="M${30 + i * 60} 0 V1100" stroke="${col}" stroke-width="10" opacity="${op}"/>`).join("");
  const bricks = (y0, y1, col) => Array.from({ length: Math.ceil((y1 - y0) / 50) }, (_, r) => `<path d="M0 ${y0 + r * 50} H1080" stroke="${col}" stroke-width="5"/>` + Array.from({ length: 9 }, (_, c) => `<path d="M${(r % 2 ? 60 : 0) + c * 130} ${y0 + r * 50} v50" stroke="${col}" stroke-width="5"/>`).join("")).join("");
  const shelf = (y) => `<path d="M0 ${y} H1080 V${y + 300} H0 Z" fill="#3A2A22"/>` + Array.from({ length: 24 }, (_, i) => { const w = 28 + (i * 37) % 20, h = 150 + (i * 53) % 70; return `<path d="${rr(20 + i * 44, y + 250 - h, w, h, 4)}" fill="${["#8A3A3A", "#3A5A8A", "#5A7A3A", "#8A6A3A"][i % 4]}" opacity=".8"/>`; }).join("") + `<path d="M0 ${y + 250} H1080" stroke="#22160F" stroke-width="14"/>`;
  const coins = Array.from({ length: 22 }, () => { const x = R() * 1080, y = 1000 + R() * 900; return `<path d="${circ(f1(x), f1(y), 9 + R() * 6)}" fill="#FFD23F" opacity=".35"/>`; }).join("");
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 60%, #2E5A8A 0%, #1C2E62 55%, #0E1530 100%)`, `${rays(0.05)}${starsAt(16, 30, 240)}${planks(1440, "#1A2448", "#10183A", 70)}`],
    z: [`linear-gradient(180deg, #6E7A46 0%, #5A6638 100%)`, `${stripes("#4E5A30", 0.5)}${wainscot(1100, 1400, "#4A2E1C", "#5A3A26", "#2E1A0E")}${planks(1400, "#A8703E", "#7A4A22", 66)}`],
    n: [`radial-gradient(ellipse 60% 45% at 50% 55%, #F2D49A 0%, #B07A44 60%, #5A3418 100%)`, `${rays(0.06, 1050, "#FFF2C8")}`],
    l: [`linear-gradient(180deg, #BFE3D6 0%, #A6D4C4 100%)`, `<path d="M0 1130 H1080" stroke="#7AAE9C" stroke-width="12"/>${strips(1400, "#D8B47A", "#B88E54")}`],
    f: [`linear-gradient(180deg, #4A3A46 0%, #3A2C36 100%)`, `<path d="M0 1050 H1080 V1420 H0 Z" fill="#6E3A2C"/>${bricks(1050, 1420, "#4A241A")}${slabs(1420, "#6A6C74", "#4E5058")}`],
    i: [`radial-gradient(ellipse 60% 45% at 52% 42%, #8A6A3A 0%, #4A2E6A 55%, #241A44 100%)`, `${rays(0.07, 760, "#FFE97A")}${starsAt(8, 30, 230)}`],
    s: [`linear-gradient(180deg, #5E7090 0%, #4A5A78 100%)`, `${shelf(1110)}${planks(1400, "#8A5E3A", "#5E3E22", 66)}`],
    e: [`radial-gradient(ellipse 65% 45% at 50% 55%, #F0E0C0 0%, #C8A87A 60%, #7A5A3A 100%)`, `<path d="M0 1390 H1080 V1920 H0 Z" fill="#9A6A3E"/><path d="M0 1390 H1080" stroke="#6A4420" stroke-width="14"/>`],
    m: [`radial-gradient(ellipse 70% 50% at 50% 55%, #2E8A8A 0%, #1C5A62 60%, #0E3440 100%)`, `${rays(0.06, 1050)}`],
    x: [`radial-gradient(ellipse 70% 50% at 50% 55%, #2E5AA8 0%, #1E3A7A 60%, #101E48 100%)`, `${rays(0.06, 1080, "#BFEAFF")}${starsAt(10, 30, 230)}`],
    p: [`radial-gradient(ellipse 70% 50% at 50% 50%, #8A2E4A 0%, #5E1A36 60%, #360E22 100%)`, `${rays(0.07, 980, "#FFE08A")}`],
    g: [`radial-gradient(ellipse 70% 50% at 50% 55%, #2E8A54 0%, #1C5A38 60%, #0E3420 100%)`, `${coins}`],
    b: [`linear-gradient(180deg, #3A2E7A 0%, #8A4A8A 45%, #F0905A 100%)`, `${starsAt(10, 30, 230)}<path d="M0 1390 H1080 V1920 H0 Z" fill="#4A4A5E"/><path d="M380 1920 L470 1390 H610 L700 1920 Z" fill="#5E5E74"/>`],
    d: [`radial-gradient(ellipse 45% 55% at 50% 60%, #8A9AB8 0%, #3E4A66 55%, #161C2E 100%)`, `${planks(1400, "#4A3A30", "#2E221A", 66)}<path d="M540 -20 L250 1440 H830 Z" fill="#FFF6D0" opacity=".12"/>`],
    r: [`radial-gradient(ellipse 70% 50% at 50% 55%, #3ABAA0 0%, #1E7A6E 60%, #0E3E3A 100%)`, `${rays(0.07, 1080, "#E0FFF6")}`],
    o: [`linear-gradient(180deg, #2A3E6E 0%, #22325A 100%)`, `<path d="M0 1130 H1080" stroke="#1A2A4E" stroke-width="12"/>${planks(1400, "#5A4A6A", "#3E3250", 66)}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["z", "c02", "c03"], ["n", "c03", "c04"], ["l", "c04", "c05"], ["f", "c05", "c06"], ["i", "c06", "c07"], ["s", "c07", "c08"], ["e", "c08", "c09"],
    ["m", "c09", "c10"], ["x", "c10", "c11"], ["p", "c11", "c12"], ["g", "c12", "c13"], ["b", "c13", "c14"], ["d", "c14", "c15"], ["r", "c15", "c16"], ["o", "c16", "c17"]];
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
const LOOPK = C.c17[0];
// ---------- Klotz gag (Folge 46): on "Ja, DER Einstein!" his LEFT hand holds a small wild professor wig, full size from the first frame,
// gripped at its left edge and held upright beside his head (left of his eyes); the arm reaches up (it stretches like rubber) and swings it
// over his head, the hand lowers it onto his head from above (never over his eyes) and lets go; the wig sits on top of his head, above the
// forehead, the brows and eyes stay free. From "Einstein denkt" his RIGHT hand holds a full-length piece of chalk, lifted with the arm
// (arm locked, a copy of the hand on top grips it). At "NIE!" the chalk jumps out of his hand, beside his head, and falls down BEHIND his
// back (clip box ending inside his body, above his feet). Before the loop a gust pushes the wig off his head and it sails away up and to
// the right, getting smaller and fading out (no copy behind him, so no tufts ever show beside his arms).
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const WIG_T = C.c02[0];               // "Ja, DER Einstein!": the wig is put on
const CH_T = C.c06[0];                // "Einstein denkt": the chalk appears in the right hand
const PUNCH_T0 = C.c14[0];            // "NIE!"
const DROP_T = f2(PUNCH_T0 + 0.05);   // the chalk jumps out of his hand and falls behind his back
const BLOW_T = f2(C.c16[0] + 1.2);    // the wig is blown off and falls behind him
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const AR = -30;                       // locked right arm angle while holding the chalk
const AP = 165, LP = 145, LH = 185, LA = 80; // wig: arm angle, arm length when the wig sits, arm length when it is held high, normal length
const A0 = M.shock.aL;                // the left arm angle before (frame-0 pose)
const WIG_END = f2(WIG_T + 1.2);
const W0 = -90 - A0 + AP;              // start turn of the carried wig: it stands upright (net -90 deg) beside his head
const ARMLOCK = { L: [[WIG_T, WIG_END]], R: [[CH_T, f2(DROP_T + 0.3)]] };
const moods = [
  [C.c02[0], "impressed"], [C.c03[0], "curious"], [C.c04[0], "worried"], [C.c05[0], "stare"], [C.c06[0], "nerd"], [C.c07[0], "impressed"],
  [C.c08[0], "nerd"], [C.c09[0], "wow"], [C.c10[0], "surprised"], [C.c11[0], "happy"], [C.c12[0], "wow"], [C.c13[0], "curious"],
  [C.c14[0], "shock"], [C.c15[0], "happy"], [C.c16[0], "curious"], [BLOW_T, "up"], [f2(BLOW_T + 0.6), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a, L = LA) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + L * dx), f1(py + L * dy)]; };
const HR = handAt("R", AR);
const G = handAt("L", AP, LP);         // where the hand grips the wig's left tuft when it sits on his head (body units)
// the wig in body units (sits on top of the head, y -38..52 in the middle; small tufts beside the head top, x 6-50 and 250-294)
const WIGC = [[150, 10, 40], [105, 20, 32], [195, 20, 32], [64, 30, 22], [236, 30, 22], [124, -8, 26], [176, -8, 26], [150, -14, 24], [28, 50, 22], [272, 50, 22], [40, 76, 13], [260, 76, 13]];
const WIG = (id) => `${puffs(id, WIGC, "#F2F2F6", "#C4C8D8", "#FFFFFF", 10)}${["M90 20 Q110 0 134 6", "M166 6 Q190 0 212 20", "M20 46 Q30 34 44 40", "M256 40 Q270 34 282 46", "M136 40 Q150 30 164 40"].map((d) => `<path d="${d}" fill="none" stroke="#A8AEC4" stroke-width="5" stroke-linecap="round"/>`).join("")}`;
const WIGO = [150, 20];                // rotation origin of the wig (body units)
// prop boxes in body units: [left, top, width, height]
const CHB = [262, 150, 60, 130];
const CHL = [HR[0] - CHB[0], HR[1] - CHB[1]]; // the hand in prop-local units
const CHSVG = () => `<svg viewBox="0 0 ${CHB[2]} ${CHB[3]}" width="100%" height="100%" overflow="visible">${outl(`M${CHL[0]} ${CHL[1] - 4} L${CHL[0] + 16} 24`, CHALK, 16, 8)}
  <path d="${circ(CHL[0] + 17, 20, 7)}" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M${CHL[0] + 6} ${CHL[1] - 30} L${CHL[0] + 12} 50" stroke="#D8DCD0" stroke-width="4" stroke-linecap="round"/></svg>`;
const HANDSVG = (b, h) => `<svg viewBox="0 0 ${b[2]} ${b[3]}" width="100%" height="100%" overflow="visible"><circle cx="${h[0]}" cy="${h[1]}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></svg>`;
const pbox = (id, b, svg, cls = "k-prop", dl = 0, dt = 0) => `<div id="${id}" class="${cls}" style="left:${f1(b[0] * U - dl)}px;top:${f1(b[1] * U - dt)}px;width:${f1(b[2] * U)}px;height:${f1(b[3] * U)}px;">${svg}</div>`;
const u = (v) => f1(v * U);
const WB = { x: 46, y: -23, r: 10, s: 0.8 };   // the first gust: the wig is pushed off to the right and up (body units), away from his eyes
const WE = { x: 104, y: -520, r: 35, s: 0.4 }; // where it blows to: up and to the right, far away (small), fading out; first right, then up,
                                               // so it keeps the gap to the open fridge door left of him and never passes x 1000
const A_CH0 = M.stare.aR;              // the right arm angle just before "Einstein denkt" (mood of c05)
const SHO = `${f1(((PIV.R[0] - CHB[0]) / CHB[2]) * 100)}% ${f1(((PIV.R[1] - CHB[1]) / CHB[3]) * 100)}%`; // his right shoulder in the chalk box
const CHO = `${f1((CHL[0] / CHB[2]) * 100)}% ${f1((CHL[1] / CHB[3]) * 100)}%`;                           // the hand in the chalk box
const EXEMPT = { "k-ch": [[CH_T, f2(DROP_T + 0.2)]], "k-chb": [[f2(DROP_T + 0.2), f2(DROP_T + 0.9)]] };
const ease = `ease: "power2.inOut"`;
const armTo = (t, d, a, L, e = ease) => `      tl.to(["#k-armL", "#k-carry"], { rotation: ${a}, duration: ${d}, ${e} }, ${t});
      tl.to("#k-armLr", { scaleY: ${f2(L / LA)}, duration: ${d}, ${e} }, ${t}); tl.to("#k-handL", { y: ${L - LA}, duration: ${d}, ${e} }, ${t}); tl.to("#k-carl", { y: ${L - LP}, duration: ${d}, ${e} }, ${t});`;
let gag = `      // (${WIG_T}) "Ja, DER Einstein!": from the first frame the full-size wig is in his left hand, gripped at its left edge and held up
      // upright beside his head (left of his eyes); the arm reaches up and stretches and swings it over his head (it turns about the grip
      // point in step with the arm, so it never passes his eyes; the front hand copy shows the hand over his body edge)
      tl.set("#k-carry", { opacity: 1 }, ${WIG_T});
      tl.set("#k-wigin", { opacity: 1, rotation: ${W0} }, ${WIG_T});
${armTo(WIG_T, 0.25, AP, LH, `ease: "power2.out"`)}
      tl.to("#k-wigin", { rotation: 0, duration: 0.25, ease: "power2.out" }, ${WIG_T});
      // the hand lowers it straight down onto his head
${armTo(f2(WIG_T + 0.5), 0.3, AP, LP)}
      tl.set("#k-wigin", { opacity: 0 }, ${f2(WIG_T + 0.8)}); tl.set("#k-wighd", { opacity: 1 }, ${f2(WIG_T + 0.8)});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.95, 1.02, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(WIG_T + 0.8)});
      // the hand lets go and goes back down
${armTo(f2(WIG_T + 0.9), 0.25, M.impressed.aL, LA)}
      tl.set("#k-carry", { opacity: 0 }, ${f2(WIG_T + 1.15)});
      // (${CH_T}) "Einstein denkt": the right arm goes out to ${AR} deg; at ${f2(CH_T + 0.2)} the chalk is in the hand
      // the full-length chalk is in the hand from the first frame: chalk and hand copy turn about his shoulder exactly like the arm
      tl.to("#k-armR", { rotation: ${AR}, duration: 0.2, ease: "power2.out" }, ${CH_T});
      tl.set(["#k-ch", "#k-chh"], { opacity: 1, transformOrigin: "${SHO}", rotation: ${f2(A_CH0 - AR)} }, ${CH_T});
      tl.to(["#k-ch", "#k-chh"], { rotation: 0, duration: 0.2, ease: "power2.out" }, ${CH_T});
      tl.set("#k-ch", { transformOrigin: "${CHO}" }, ${f2(CH_T + 0.2)});
      // he scribbles in the air while the plan is drawn and at the patent
${[C.c08[0], C.c11[0]].map((t) => `      tl.to("#k-ch", { keyframes: { rotation: [0, -10, 6, -8, 4, 0] }, duration: 0.8, ease: "none" }, ${f2(t + 0.2)});`).join("\n")}
      // (${DROP_T}) "NIE!": the chalk jumps out of his hand (up beside his head), the hand flinches; then it falls behind his back
      tl.set("#k-chh", { opacity: 0 }, ${DROP_T});
      tl.to("#k-armR", { rotation: -60, duration: 0.12, ease: "power2.out" }, ${DROP_T});
      tl.to("#k-ch", { x: ${u(6)}, y: ${u(-110)}, rotation: -20, duration: 0.2, ease: "power2.out" }, ${DROP_T});
      tl.set("#k-ch", { opacity: 0 }, ${f2(DROP_T + 0.2)});
      tl.set("#k-chb", { opacity: 1, x: ${u(6)}, y: ${u(-110)}, rotation: -20 }, ${f2(DROP_T + 0.2)});
      tl.to("#k-chb", { x: ${u(-70)}, y: ${u(330)}, rotation: -80, duration: 0.55, ease: "power2.in" }, ${f2(DROP_T + 0.2)});
      tl.set("#k-chb", { opacity: 0 }, ${f2(DROP_T + 0.8)});
      tl.to("#k-armR", { rotation: ${M.shock.aR}, duration: 0.2, ease: "power2.inOut" }, ${f2(DROP_T + 0.32)});
      // (${BLOW_T}) a gust pushes the wig off his head to the right and up (it shrinks a little: it is blown away from us) ...
      tl.to("#k-wighd", { x: ${WB.x}, y: ${WB.y}, rotation: ${WB.r}, scale: ${WB.s}, duration: 0.2, ease: "power2.out" }, ${BLOW_T});
      // ... then it sails away up and to the right out of sight: it gets smaller and fades out (exit by scale and opacity only)
      tl.to("#k-wighd", { x: ${WE.x}, rotation: ${WE.r}, scale: ${WE.s}, duration: 0.7, ease: "power3.out" }, ${f2(BLOW_T + 0.2)});
      tl.to("#k-wighd", { y: ${WE.y}, duration: 0.7, ease: "power1.in" }, ${f2(BLOW_T + 0.2)});
      tl.to("#k-wighd", { opacity: 0, duration: 0.3, ease: "power1.in" }, ${f2(BLOW_T + 0.6)});
`;
export const KLOTZ_INFO = { WIG_T, CH_T, DROP_T, BLOW_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-ch", "#k-chh", "#k-chb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set("#k-carry", { svgOrigin: "48 190", rotation: ${A0}, opacity: 0 }); gsap.set("#k-carl", { y: ${LA - LP} }); gsap.set("#k-armLr", { svgOrigin: "48 190", scaleY: 1 }); gsap.set("#k-handL", { y: 0 });
      gsap.set("#k-wigin", { svgOrigin: "${G[0]} ${G[1]}", opacity: 0, scale: 1 }); gsap.set("#k-wighd", { svgOrigin: "${WIGO[0]} ${WIGO[1]}", opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      gsap.set(["#k-ch", "#k-chb"], { transformOrigin: "${CHO}" }); gsap.set("#k-chh", { transformOrigin: "${SHO}" });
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
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 62)}, ease: "sine.inOut", yoyo: true, repeat: 61 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // "NIE!": a startled jump
      tl.to("#k-sq", { keyframes: { y: [0, -24, 0, -8, 0] }, duration: 0.5, ease: "none" }, ${f2(PUNCH_T0 + 0.05)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== PUNCH_T0 && t !== WIG_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-wighd", "#k-carry", "#k-wigin"], { opacity: 0 }, ${LOOPK}); tl.set("#k-armLr", { scaleY: 1 }, ${LOOPK}); tl.set("#k-handL", { y: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// the back copies sit BEHIND his body in a clip box whose bottom edge is inside his body (y 226, above his feet): when they fall behind
// him they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: f1(200 + 340 * U), h: f1(400 + 226 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pbox("k-chb", CHB, CHSVG(), "k-prop", CLIPB.l, CLIPB.t)}
      </div>`;
// the wig layer in front of his body (same box and units as the body svg): the wig on his head, and the carried wig with the front copy of
// the left hand. k-carry turns exactly like the left arm (same pivot, same tweens); k-carl moves along the arm like the stretched hand;
// inside, the wig is drawn in head units turned back by -${AP} deg, so at the arm angle ${AP} deg it lands exactly on its place on the head.
const frontWig = `      <svg id="k-front" viewBox="0 0 300 330" width="100%" height="100%" overflow="visible" style="position:absolute;left:0;top:0;">
        <g id="k-wighd">${WIG("k-wighw")}</g>
        <g id="k-carry"><g id="k-carl"><g transform="rotate(${-AP} 48 190)"><g id="k-wigin">${WIG("k-wigiw")}</g></g><circle cx="48" cy="${190 + LP}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g></g>
      </svg>`;
const frontProps = `      ${pbox("k-ch", CHB, CHSVG())}
      ${pbox("k-chh", CHB, HANDSVG(CHB, CHL), "k-hand")}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copies
       BEHIND his body, the chalk in front with a copy of the gripping hand on top; the wig layer lies over the body svg. */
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
${frontWig}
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
const PUNCH_T = c("c14");
const sfx = [
  [0.0, "pop1", 0.2], [0.12, "glow", 0.08], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.1, "hmm", 0.06], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.14], [c("c02") + 0.06, "scribble", 0.08], [WIG_T + 0.05, "squeak", 0.07], [WIG_T + 0.25, "wigpuff", 0.12], [WIG_T + 0.8, "plop", 0.1], [c("c02") + 1.35, "blip", 0.05],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "paper", 0.14], [c("c03") + 0.2, "rustle", 0.1], [c("c03") + 0.45, "slide", 0.06], [c("c03") + 0.8, "hmm", 0.07], [c("c03") + 1.5, "rustle", 0.06],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "creak", 0.08], [c("c04") + 0.05, "hiss", 0.12], [c("c04") + 0.3, "fluff", 0.1], [c("c04") + 0.38, "alarm", 0.06], [c("c04") + 0.65, "boing", 0.06],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "clank", 0.12], [c("c05") + 0.06, "clank", 0.08], [c("c05") + 0.12, "clank", 0.06], [c("c05") + 0.5, "tock", 0.08], [c("c05") + 0.55, "hiss", 0.1], [c("c05") + 1.1, "hmm", 0.06],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "pop2", 0.1], [CH_T + 0.2, "pop1", 0.08], [c("c06") + 0.35, "blip", 0.08], [c("c06") + 0.6, "ping", 0.12], [c("c06") + 0.62, "shine", 0.08], [c("c06") + 1.3, "sparkle", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "pop1", 0.12], [c("c07") + 0.05, "slide", 0.1], [c("c07") + 0.3, "pop2", 0.12], [c("c07") + 0.45, "chime", 0.07], [c("c07") + 1.2, "hmm", 0.06],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "paper", 0.12], [c("c08") + 0.1, "pencil", 0.12], [c("c08") + 0.2, "scribble", 0.06], [c("c08") + 0.7, "pencil", 0.1], [c("c08") + 0.85, "blubb", 0.06], [c("c08") + 1.4, "pencil", 0.08],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "whirr", 0.1], [c("c09") + 0.45, "whoosh1", 0.1], [c("c09") + 0.67, "impact", 0.12], [c("c09") + 0.7, "stall", 0.08], [c("c09") + 0.95, "blubb", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10") + 0.05, "burble", 0.1], [c("c10") + 0.2, "fall", 0.05], [c("c10") + 0.6, "blubb", 0.07], [c("c10") + 1.3, "blubb", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "paper", 0.12], [c("c11") + 0.1, "pop2", 0.1], [c("c11") + 0.2, "scribble", 0.05], [c("c11") + 0.62, "stamp", 0.16], [c("c11") + 0.7, "tada", 0.1],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12") + 0.15, "clap", 0.12], [c("c12") + 0.4, "latch", 0.1], ...[0, 1, 2].map((i) => [c("c12") + 0.45 + i * 0.15, "coin", 0.1]), [c("c12") + 0.7, "clap", 0.06], [c("c12") + 1.3, "coins", 0.08], [c("c12") + 1.8, "cheer", 0.06],
  [c("c13") - 0.05, "whoosh2", 0.14], [c("c13") + 0.2, "creak", 0.12], [c("c13") + 0.3, "rumble", 0.06], [c("c13") + 1.1, "hmm", 0.06],
  [c("c14") - 0.05, "whoosh1", 0.2], [c("c14") + 0.2, "slide", 0.1], [c("c14") + 0.32, "impact", 0.2], [c("c14") + 0.32, "clank", 0.14], [c("c14") + 0.35, "poof", 0.1], [DROP_T, "toss", 0.1], [DROP_T + 0.5, "fall", 0.07], [c("c14") + 1.0, "boing", 0.06], [c("c14") + 1.4, "giggle", 0.05],
  [c("c15") - 0.05, "whoosh2", 0.18], [c("c15"), "pop2", 0.12], [c("c15") + 0.3, "windchime", 0.05], [c("c15") + 0.45, "ding", 0.12], [c("c15") + 0.5, "sparkle", 0.08], [c("c15") + 1.3, "twinkle", 0.06],
  [c("c16") - 0.05, "whoosh1", 0.18], [c("c16"), "latch", 0.1], [c("c16") + 0.1, "hum", 0.06], ...[0, 1, 2].map((i) => [c("c16") + 0.15 + i * 0.14, i % 2 ? "pop2" : "pop1", 0.06]),
  [BLOW_T, "wind", 0.12], [BLOW_T + 0.05, "wigpuff", 0.1], [BLOW_T + 0.3, "whoosh2", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.12, "glow", 0.08],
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
