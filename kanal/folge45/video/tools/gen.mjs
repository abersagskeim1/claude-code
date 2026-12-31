// Generator for Folge 45 "Der Zahnarzt und die Zuckerwatte" (Staffel 5): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>   (gen.mjs is built from gen-p1..p4.mjs: `cat tools/gen-p*.mjs > tools/gen.mjs`)
// Technique from Folge 1-44 (scene helper, Klotz rig, captions with ONE fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font, body text +1.5 % letter spacing).
// Kept: pop-ins without overshoot past the end size, plates appear as a whole, plates and signs stay until the cut (they leave with the
// picture), Klotz's bob ends at the loop exactly in the frame-0 pose, all props leave the picture before the loop, every new scene is
// visible in its first frame, the first word of every caption comes ~2 frames before its cut, the old one is gone just before.
// New in Folge 45 (all own flat drawings): a dental practice around 1900 with a treatment chair (red seat, iron foot, spittoon - no drill),
// a friendly tooth figure, the dentist ONLY as a silhouette in a long coat with a head mirror, a confectioner silhouette with a chef's hat,
// a workshop, a sugar-spinning machine (bowl, spinning head, motor with a wheel), sugar pouring in, heat waves, flying threads, a pink
// sugar cloud, a patent certificate with a star seal, a world's fair pavilion with fantasy flags and a crowd of silhouettes, a striped box
// labelled "Fairy Floss", coins, an admission ticket cut in half, growing towers of boxes with a counter, a sweets selection.
// Klotz gag: from "ZUCKERFÄDEN!" he holds a cotton candy on a stick in his visible left hand (it grows with the machine's cloud); at the
// punchline his right hand gets a tiny toothbrush and he looks caught; before the loop both fly behind him out of the picture.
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

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.7], ["c02", 2.3], ["c03", 2.7], ["c04", 2.3], ["c05", 1.9], ["c06", 1.9], ["c07", 2.1], ["c08", 1.8], ["c09", 2.3],
  ["c10", 2.3], ["c11", 2.3], ["c12", 2.7], ["c13", 2.3], ["c14", 2.7], ["c15", 2.3], ["c16", 2.7], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, praxis: C.c02, konditor: C.c03, bau: C.c04, hitze: C.c05, schleuder: C.c06, faeden: C.c07, patent: C.c08, expo: C.c09,
  fairy: C.c10, cent: C.c11, ticket: C.c12, tuerme: C.c13, erfunden: C.c14, pointe: C.c15, frage: [C.c16[0], DUR],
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

// ================= own drawings (Folge 45, the dentist and the cotton candy machine) =================
// a pink sugar cloud: a union of circles with ONE outline (outline circles under a clipped fill), a darker underside, light puffs and swirls
const fluff = (id, cs, o = {}) => {
  const ow = o.ow ?? 14, col = o.col || PINK, cd = o.cd || PINKS, cl = o.cl || PINKL;
  const x0 = Math.min(...cs.map(([x, , r]) => x - r)), x1 = Math.max(...cs.map(([x, , r]) => x + r));
  const y0 = Math.min(...cs.map(([, y, r]) => y - r)), y1 = Math.max(...cs.map(([, y, r]) => y + r));
  const w = x1 - x0, h = y1 - y0;
  return `<defs><clipPath id="${id}-fc">${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}"/>`).join("")}</clipPath></defs>
  ${cs.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${K}" stroke="${K}" stroke-width="${ow}"/>`).join("")}
  <g clip-path="url(#${id}-fc)"><path d="M${f1(x0 - 10)} ${f1(y0 - 10)} H${f1(x1 + 10)} V${f1(y1 + 10)} H${f1(x0 - 10)} Z" fill="${col}"/>
  <path d="${ell(x0 + w * 0.56, y1 + h * 0.1, w * 0.62, h * 0.4)}" fill="${cd}" opacity=".75"/>
  ${cs.map(([x, y, r]) => `<path d="${circ(x - r * 0.3, y - r * 0.32, r * 0.4)}" fill="${cl}" opacity=".8"/>`).join("")}
  ${cs.filter((_, i) => i % 2 === 0).map(([x, y, r]) => `<path d="M${f1(x - r * 0.45)} ${f1(y + r * 0.2)} Q${f1(x)} ${f1(y - r * 0.25)} ${f1(x + r * 0.42)} ${f1(y + r * 0.12)}" fill="none" stroke="${cd}" stroke-width="${f1(Math.max(3, r * 0.07))}" stroke-linecap="round" opacity=".7"/>`).join("")}</g>`;
};
const CANDYC = [[200, 104, 92], [112, 166, 82], [288, 166, 82], [150, 250, 84], [252, 250, 84], [200, 196, 104], [76, 236, 56], [324, 236, 56], [200, 296, 58]];
// ---------- cotton candy on a striped paper cone; viewBox 400 x 540. Group <p>-cl: the cloud (grows from the cone top) ----------
const CANDY = (p) => SV(400, 540, `<defs><clipPath id="${p}-cc"><path d="M138 316 L262 316 L206 528 Q200 538 194 528 Z"/></clipPath></defs>
  <path d="M138 316 L262 316 L206 528 Q200 538 194 528 Z" fill="#FFF6EA" stroke="${K}" stroke-width="16" stroke-linejoin="round"/>
  <g clip-path="url(#${p}-cc)">${[0, 1, 2, 3, 4].map((i) => `<path d="M${100 + i * 56} 300 L${136 + i * 56} 300 L${76 + i * 56} 560 L${40 + i * 56} 560 Z" fill="#FF5A7E"/>`).join("")}</g>
  <path d="M138 316 L262 316 L206 528 Q200 538 194 528 Z" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <g id="${p}-cl">${fluff(p, CANDYC)}</g>`);

// ---------- the friendly tooth: a molar with a face and two little arms; viewBox 300 x 340.
// Groups <p>-ey0 / <p>-ey1 eyes (wink: scaleY), <p>-aL / <p>-aR arms, <p>-mo mouth ----------
const TOOTHP = "M60 64 Q58 20 102 20 Q130 20 150 40 Q170 20 198 20 Q242 20 240 64 L240 170 Q240 212 220 242 L206 318 Q200 336 184 324 L166 254 Q150 242 134 254 L116 324 Q100 336 94 318 L80 242 Q60 212 60 170 Z";
const TOOTHF = (p) => SV(300, 340, `<defs><clipPath id="${p}-tc"><path d="${TOOTHP}"/></clipPath></defs>
  <g id="${p}-aL">${outl("M66 176 Q36 164 26 128", "#fff", 18, 12)}<path d="${circ(26, 120, 16)}" fill="#fff" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-aR">${outl("M234 176 Q262 190 270 218", "#fff", 18, 12)}<path d="${circ(272, 226, 16)}" fill="#fff" stroke="${K}" stroke-width="6"/></g>
  <path d="${TOOTHP}" fill="${TOOTH}" stroke="${K}" stroke-width="16" stroke-linejoin="round"/>
  <g clip-path="url(#${p}-tc)"><path d="${ell(262, 190, 70, 190)}" fill="${TOOTHS}"/><path d="${ell(150, 330, 120, 40)}" fill="${TOOTHS}"/></g>
  <path d="${TOOTHP}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 64 Q86 40 110 36" fill="none" stroke="${TOOTHS}" stroke-width="9" stroke-linecap="round"/>
  <path d="${ell(90, 168, 17, 10)}" fill="${CHEEK}" opacity=".85"/><path d="${ell(210, 168, 17, 10)}" fill="${CHEEK}" opacity=".85"/>
  <g id="${p}-ey0"><path d="${ell(118, 126, 15, 21)}" fill="${K}"/><path d="${circ(123, 117, 6)}" fill="#fff"/></g>
  <g id="${p}-ey1"><path d="${ell(182, 126, 15, 21)}" fill="${K}"/><path d="${circ(187, 117, 6)}" fill="#fff"/></g>
  <g id="${p}-mo"><path d="M110 166 Q150 218 190 166 Q150 182 110 166 Z" fill="${MOUTH}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M132 190 Q150 202 168 190 Q150 183 132 190 Z" fill="${TONG}"/></g>`);
const toothSet = (p) => `      gsap.set("#${p}-ey0", { svgOrigin: "118 126" }); gsap.set("#${p}-ey1", { svgOrigin: "182 126" }); gsap.set("#${p}-aL", { svgOrigin: "66 176" }); gsap.set("#${p}-aR", { svgOrigin: "234 176" }); gsap.set("#${p}-mo", { svgOrigin: "150 176" });\n`;

// ---------- the dentist: ONLY a silhouette, side view facing right, long coat (lighter), head mirror on the forehead; viewBox 240 x 620.
// o.arm: "down", "shake" (hand forward), "tool" (holds a wrench), "cheer" (arm up). Groups <p>-ar front arm (shoulder 162 158), <p>-lg0/1 legs ----------
const DENT = (p, o = {}) => { const arm = o.arm || "down";
  const ARM = { down: `<path d="${rr(148, 150, 30, 196, 15)}" fill="${COAT}" stroke="${K}" stroke-width="6"/><path d="${circ(163, 352, 16)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>`,
    shake: `${outl("M162 160 Q198 226 232 266", COAT, 30, 10)}<path d="${circ(238, 272, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>`,
    tool: `${outl("M162 160 Q206 214 232 190", COAT, 30, 10)}<path d="M236 186 L246 104" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M236 186 L246 104" stroke="${STEEL}" stroke-width="9" stroke-linecap="round"/><path d="M234 108 Q236 84 252 86 Q266 92 258 112 L250 104 Z" fill="${STEEL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(236, 188, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>`,
    cheer: `${outl("M162 156 Q186 96 194 44", COAT, 30, 10)}<path d="${circ(196, 36, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>` }[arm];
  return SV(240, 620, `<g id="${p}-lg0"><path d="${rr(92, 420, 34, 182, 14)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${ell(120, 604, 30, 13)}" fill="${IROND}" stroke="${K}" stroke-width="5"/></g>
  <g id="${p}-lg1"><path d="${rr(126, 420, 34, 182, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${ell(154, 604, 30, 13)}" fill="${IROND}" stroke="${K}" stroke-width="5"/></g>
  <path d="${rr(72, 150, 30, 190, 15)}" fill="${SILL}" stroke="${K}" stroke-width="6"/>
  <path d="M80 136 Q122 116 172 136 L196 300 L206 440 Q140 458 68 440 L76 300 Z" fill="${COAT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M118 130 L138 206 L158 132" fill="none" stroke="${COATL}" stroke-width="6" stroke-linejoin="round"/>
  ${[232, 272, 312].map((y) => `<path d="${circ(150, y, 5)}" fill="${COATL}"/>`).join("")}<path d="M166 338 H196" stroke="${COATL}" stroke-width="6" stroke-linecap="round"/>
  <path d="${rr(110, 104, 26, 34, 8)}" fill="${SIL}"/>
  <path d="${circ(124, 74, 46)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="M166 66 Q182 78 168 90 Z" fill="${SIL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M82 60 Q124 30 162 46" fill="none" stroke="${SILL}" stroke-width="9" stroke-linecap="round"/>
  <path d="${circ(164, 44, 20)}" fill="${MIRR}" stroke="${K}" stroke-width="5"/><path d="${circ(164, 44, 7)}" fill="${MIRRD}"/>
  <g id="${p}-ar">${ARM}</g>`); };
const dentSet = (p) => `      gsap.set("#${p}-ar", { svgOrigin: "162 158" });\n`;

// ---------- the dentist seen from the back / from the front (symmetric silhouette, for the turn-around); viewBox 260 x 640.
// Groups <p>-bk (back: no mirror, plain coat) and <p>-fr (front: head mirror in the middle, lapels, buttons) ----------
const DENTF = (p) => { const base = (front) => `<path d="${rr(80, 440, 40, 180, 16)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${rr(140, 440, 40, 180, 16)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(98, 622, 32, 13)}" fill="${IROND}" stroke="${K}" stroke-width="5"/><path d="${ell(162, 622, 32, 13)}" fill="${IROND}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(28, 150, 34, 210, 17)}" fill="${COAT}" stroke="${K}" stroke-width="6"/><path d="${rr(198, 150, 34, 210, 17)}" fill="${COAT}" stroke="${K}" stroke-width="6"/>
  <path d="${circ(45, 366, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/><path d="${circ(215, 366, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>
  <path d="M60 140 Q130 118 200 140 L216 300 L222 456 Q130 474 38 456 L44 300 Z" fill="${COAT}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${front ? `<path d="M106 136 L130 230 L154 136" fill="none" stroke="${COATL}" stroke-width="6" stroke-linejoin="round"/>${[262, 302, 342].map((y) => `<path d="${circ(130, y, 5)}" fill="${COATL}"/>`).join("")}<path d="M164 360 H200" stroke="${COATL}" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="M130 150 V450" stroke="${COATL}" stroke-width="5" opacity=".6"/><path d="M84 300 H176" stroke="${COATL}" stroke-width="6" stroke-linecap="round"/>`}
  <path d="${rr(116, 104, 28, 40, 8)}" fill="${SIL}"/><path d="${circ(130, 74, 48)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="M84 62 Q130 34 176 62" fill="none" stroke="${SILL}" stroke-width="9" stroke-linecap="round"/>
  ${front ? `<path d="${circ(130, 46, 22)}" fill="${MIRR}" stroke="${K}" stroke-width="5"/><path d="${circ(130, 46, 8)}" fill="${MIRRD}"/>` : ""}`;
  return SV(260, 640, `<g id="${p}-bk">${base(false)}</g><g id="${p}-fr">${base(true)}</g>`); };

// ---------- the confectioner: ONLY a silhouette with a tall chef's hat and an apron, facing right (o.flip: facing left); viewBox 240 x 660.
// o.arm: "down", "shake", "tool" (a whisk), "cheer" ----------
const CONF = (p, o = {}) => { const arm = o.arm || "down";
  const ARM = { down: `<path d="${rr(148, 228, 30, 190, 15)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="${circ(163, 424, 16)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>`,
    shake: `${outl("M162 238 Q198 304 232 334", SIL, 30, 10)}<path d="${circ(238, 340, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>`,
    tool: `${outl("M162 238 Q206 292 230 262", SIL, 30, 10)}<path d="M232 258 L240 196" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M232 258 L240 196" stroke="${STEELD}" stroke-width="6" stroke-linecap="round"/>
      <path d="M240 200 Q216 160 236 128 Q256 120 262 150 Q262 180 240 200 Z M240 200 Q232 160 244 130" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M240 200 Q216 160 236 128 Q256 120 262 150 Q262 180 240 200 Z M240 200 Q232 160 244 130" fill="none" stroke="${STEELL}" stroke-width="4" stroke-linejoin="round"/><path d="${circ(232, 260, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>`,
    cheer: `${outl("M162 234 Q186 174 194 122", SIL, 30, 10)}<path d="${circ(196, 114, 17)}" fill="${SIL}" stroke="${K}" stroke-width="5"/>` }[arm];
  const g = `<path d="${rr(94, 470, 34, 170, 14)}" fill="${SILD}" stroke="${K}" stroke-width="6"/><path d="${rr(128, 470, 34, 170, 14)}" fill="${SIL}" stroke="${K}" stroke-width="6"/>
  <path d="${ell(122, 642, 30, 13)}" fill="${IROND}" stroke="${K}" stroke-width="5"/><path d="${ell(156, 642, 30, 13)}" fill="${IROND}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(72, 228, 30, 186, 15)}" fill="${SILD}" stroke="${K}" stroke-width="6"/>
  <path d="M84 222 Q128 204 172 222 L188 472 Q128 486 68 472 Z" fill="${SIL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M98 282 H164 L176 466 Q128 476 84 466 Z" fill="${HATC}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M98 282 Q80 262 90 240 M164 282 Q178 262 168 240" fill="none" stroke="${HATD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M100 330 H162" stroke="${HATD}" stroke-width="6"/>
  <path d="${rr(114, 196, 28, 34, 8)}" fill="${SIL}"/><path d="${circ(128, 164, 44)}" fill="${SIL}" stroke="${K}" stroke-width="6"/><path d="M168 156 Q182 168 168 178 Z" fill="${SIL}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <g id="${p}-ht"><path d="M86 128 L82 70 Q60 62 66 40 Q74 18 100 26 Q108 4 132 6 Q156 6 162 28 Q186 24 190 48 Q192 68 174 72 L170 128 Z" fill="${HATC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M104 66 Q108 92 106 118 M134 60 Q136 90 134 118 M156 68 Q156 94 154 118" fill="none" stroke="${HATD}" stroke-width="5" stroke-linecap="round"/><path d="${rr(80, 110, 96, 26, 8)}" fill="${HATD}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-ar">${ARM}</g>`;
  return SV(240, 660, o.flip ? `<g transform="translate(240 0) scale(-1 1)">${g}</g>` : g); };

// ---------- the treatment chair around 1900 (side view, facing right): iron foot, brass column, red velvet seat with buttons, headrest,
// armrest, footrest, a small tray with a dental mirror on its own stand (no drill); viewBox 420 x 440 ----------
const CHAIR = () => SV(420, 440, `<path d="M372 388 V198" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M372 388 V198" stroke="${IRONL}" stroke-width="8" stroke-linecap="round"/><path d="${ell(372, 428, 32, 11)}" fill="${IRON}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(326, 186, 88, 16, 6)}" fill="${STEEL}" stroke="${K}" stroke-width="6"/><path d="M340 178 H378" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M340 178 H378" stroke="${STEELD}" stroke-width="4" stroke-linecap="round"/><path d="${circ(388, 176, 9)}" fill="${MIRR}" stroke="${K}" stroke-width="4"/>
  <path d="M86 432 Q86 392 150 388 H290 Q352 392 352 432 Z" fill="${IRON}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(196, 300, 48, 92, 10)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><path d="${rr(184, 294, 72, 16, 6)}" fill="${BRASSD}" stroke="${K}" stroke-width="5"/><path d="M208 314 V384" stroke="${BRASSL}" stroke-width="6" stroke-linecap="round"/>
  <path d="M330 290 L380 368" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M330 290 L380 368" stroke="${IRONL}" stroke-width="10" stroke-linecap="round"/><path d="${rr(348, 362, 66, 22, 10)}" fill="${VELV}" stroke="${K}" stroke-width="6"/>
  <path d="M122 262 L72 72 Q66 46 94 44 L130 44 Q150 46 154 72 L174 252 Z" fill="${VELV}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M100 72 L130 230" stroke="${VELVL}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
  ${[[112, 104], [124, 152], [136, 200]].map(([x, y]) => `<path d="${circ(x, y, 6)}" fill="${VELVD}"/>`).join("")}
  <path d="M96 46 L88 22" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M96 46 L88 22" stroke="${IRONL}" stroke-width="6" stroke-linecap="round"/><path d="${rr(54, 0, 72, 30, 14)}" fill="${VELV}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(108, 250, 234, 58, 24)}" fill="${VELV}" stroke="${K}" stroke-width="7"/><path d="M130 266 H316" stroke="${VELVL}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
  <path d="M168 238 Q258 210 318 232" stroke="${K}" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M168 238 Q258 210 318 232" stroke="${IRONL}" stroke-width="10" stroke-linecap="round" fill="none"/>
  <path d="${rr(248, 208, 84, 24, 10)}" fill="${VELVD}" stroke="${K}" stroke-width="6"/>`);
// ---------- a framed picture on the wall: a small tooth with a sparkle (no text); viewBox 140 x 160 ----------
const FRAME = (p) => SV(140, 160, `<path d="${rr(6, 6, 128, 148, 12)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="${rr(22, 22, 96, 116, 6)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/>
  <g transform="translate(36 36) scale(0.23)"><path d="${TOOTHP}" fill="#fff" stroke="${K}" stroke-width="24" stroke-linejoin="round"/></g><g transform="translate(84 30) scale(0.3)">${inner(SPARK(YEL))}</g>`);
// ---------- a layer cake on a stand (the confectioner's work); viewBox 240 x 240 ----------
const CAKEV = () => SV(240, 240, `<path d="M96 234 L108 206 H132 L144 234 Z" fill="${STEEL}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${ell(120, 206, 104, 14)}" fill="${STEELL}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(36, 120, 168, 86, 12)}" fill="${CAKE}" stroke="${K}" stroke-width="7"/><path d="M36 150 H204" stroke="${PINKD}" stroke-width="9"/>
  <path d="${rr(68, 66, 104, 60, 10)}" fill="${CAKE}" stroke="${K}" stroke-width="7"/><path d="M68 92 H172" stroke="${PINKD}" stroke-width="8"/>
  <path d="M66 70 Q66 58 80 58 H160 Q174 58 174 70 Q166 86 156 72 Q146 88 134 72 Q122 88 110 72 Q98 88 86 72 Q76 86 66 70 Z" fill="${PINKL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M34 124 Q34 112 48 112 H192 Q206 112 206 124 Q196 142 184 126 Q172 144 158 126 Q146 144 132 126 Q120 144 106 126 Q94 144 80 126 Q68 144 56 126 Q46 142 34 124 Z" fill="${PINKL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${circ(120, 44, 16)}" fill="${CHERRY}" stroke="${K}" stroke-width="5"/><path d="M120 30 Q126 12 140 8" fill="none" stroke="${K}" stroke-width="4"/><path d="${circ(114, 40, 4)}" fill="#fff" opacity=".8"/>`);

// ---------- the machine (wide shot): iron legs <p>-lg, a steel bowl <p>-bw, a red spinning head with a brass funnel <p>-hd (holes <p>-hh
// slide = it spins), a heat glow <p>-gw, a motor with a wheel <p>-mo / <p>-wh and a belt; viewBox 460 x 520 ----------
const MACHINE = (p) => SV(460, 520, `<defs><clipPath id="${p}-dc"><path d="${rr(180, 130, 100, 64, 14)}"/></clipPath></defs>
  <g id="${p}-lg"><path d="M112 362 L82 506 M348 362 L378 506 M156 362 L146 506 M304 362 L314 506" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M112 362 L82 506 M348 362 L378 506 M156 362 L146 506 M304 362 L314 506" stroke="${IRONL}" stroke-width="10" stroke-linecap="round"/>
    <path d="M98 452 H362" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M98 452 H362" stroke="${IRON}" stroke-width="8" stroke-linecap="round"/><path d="${rr(88, 348, 284, 24, 8)}" fill="${IRON}" stroke="${K}" stroke-width="6"/></g>
  <g id="${p}-mo"><path d="M412 380 L246 360 M412 424 L246 372" stroke="${K}" stroke-width="5"/><path d="${rr(372, 418, 82, 62, 10)}" fill="${TEALD}" stroke="${K}" stroke-width="6"/><path d="M372 446 H454" stroke="${BRASS}" stroke-width="7"/>
    <path d="${circ(412, 400, 30)}" fill="${BRASS}" stroke="${K}" stroke-width="6"/><g id="${p}-wh">${[0, 60, 120].map((a) => `<path d="M${f1(412 + 24 * Math.cos((a * Math.PI) / 180))} ${f1(400 + 24 * Math.sin((a * Math.PI) / 180))} L${f1(412 - 24 * Math.cos((a * Math.PI) / 180))} ${f1(400 - 24 * Math.sin((a * Math.PI) / 180))}" stroke="${BRASSD}" stroke-width="6" stroke-linecap="round"/>`).join("")}</g><path d="${circ(412, 400, 7)}" fill="${IROND}"/></g>
  <g id="${p}-bw"><path d="M30 210 Q40 362 230 364 Q420 362 430 210 Z" fill="${STEEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M330 226 Q330 330 250 352 Q380 344 414 226 Z" fill="${STEELD}" opacity=".6"/><path d="M70 240 Q90 320 150 340" fill="none" stroke="${STEELL}" stroke-width="9" stroke-linecap="round"/>
    <path d="${ell(230, 210, 202, 36)}" fill="${STEELL}" stroke="${K}" stroke-width="8"/><path d="${ell(230, 214, 178, 24)}" fill="${STEELD}"/></g>
  <path id="${p}-gw" d="${ell(230, 170, 92, 52)}" fill="${HEAT}" opacity="0"/>
  <g id="${p}-hd"><path d="${rr(212, 186, 36, 30, 6)}" fill="${BRASSD}" stroke="${K}" stroke-width="6"/><path d="${rr(180, 130, 100, 64, 14)}" fill="${RED}" stroke="${K}" stroke-width="7"/>
    <g clip-path="url(#${p}-dc)"><g id="${p}-hh">${Array.from({ length: 8 }, (_, i) => `<path d="${circ(168 + i * 20, 162, 5.5)}" fill="${WAXD}"/>`).join("")}</g><path d="M180 140 H280" stroke="#FF7A7A" stroke-width="6"/></g>
    <path d="M170 132 L290 132 L264 94 L196 94 Z" fill="${BRASS}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${ell(230, 94, 34, 8)}" fill="${IROND}" stroke="${K}" stroke-width="5"/></g>`);
const machSet = (p) => `      gsap.set("#${p}-wh", { svgOrigin: "412 400" }); gsap.set("#${p}-hh", { x: 0 });\n`;
const machSpin = (p, t0, d, per = 0.16) => `${loopKF(`#${p}-hh`, "{ x: [0, 20] }", t0, d, per).replace('"sine.inOut"', '"none"')}
${loopKF(`#${p}-wh`, "{ rotation: [0, 120] }", t0, d, per * 2).replace('"sine.inOut"', '"none"')}`;

// ---------- the spinning head close-up: inside of the bowl, the head with holes <p>-hh, funnel, heat glow <p>-gw, heat waves <p>-hw0..3,
// pink threads <p>-t0..9 (drawn out by their dash offset) and the front lip of the bowl; viewBox 520 x 400 ----------
const HWP = "M0 0 q12 -16 0 -32 q-12 -16 0 -32 q12 -16 0 -32";
const HW = [[124, 240], [396, 240], [214, 66], [306, 66]];
const THR = ["M174 206 Q110 150 60 214 Q40 250 20 240", "M346 206 Q410 150 460 214 Q480 250 500 240", "M176 224 Q140 230 90 292", "M344 224 Q380 230 430 292", "M176 214 Q120 196 96 236 Q84 268 46 262", "M172 236 Q130 250 116 290", "M182 252 Q160 292 186 318", "M344 214 Q400 196 424 236 Q436 268 474 262",
  "M348 236 Q390 250 404 290", "M338 252 Q360 292 334 318", "M210 254 Q214 300 244 314", "M310 254 Q306 300 276 314", "M176 196 Q132 160 82 196", "M344 196 Q388 160 438 196"];
const SPIN = (p, o = {}) => SV(520, 400, `<defs><clipPath id="${p}-dc"><path d="${rr(170, 150, 180, 104, 24)}"/></clipPath></defs>
  <path d="${ell(260, 252, 252, 62)}" fill="${STEELD}" stroke="${K}" stroke-width="8"/><path d="${ell(260, 262, 226, 46)}" fill="${IROND}" opacity=".45"/>
  <path d="${rr(234, 244, 52, 70, 8)}" fill="${BRASSD}" stroke="${K}" stroke-width="7"/>
  <path id="${p}-gw" d="${ell(260, 200, 170, 100)}" fill="${HEAT}" opacity="0"/>
  ${o.threads ? THR.map((d, i) => `<g id="${p}-t${i}"><path d="${d}" fill="none" stroke="${PINKD}" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="${d}" fill="none" stroke="#FFD6EC" stroke-width="3.5" stroke-linecap="round"/></g>`).join("") : ""}
  <path d="${rr(170, 150, 180, 104, 24)}" fill="${RED}" stroke="${K}" stroke-width="8"/>
  <g clip-path="url(#${p}-dc)"><g id="${p}-hh">${[176, 222].map((y) => Array.from({ length: 11 }, (_, i) => `<path d="${circ(150 + i * 26 + (y > 200 ? 13 : 0), y, 7)}" fill="${WAXD}"/>`).join("")).join("")}</g>
    <path d="M170 160 H350" stroke="#FF7A7A" stroke-width="8"/><path d="${rr(170, 150, 180, 104, 24)}" fill="none" stroke="${IROND}" stroke-width="10" opacity=".25"/></g>
  <path d="M152 152 L368 152 L324 82 L196 82 Z" fill="${BRASS}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M210 140 L230 92" stroke="${BRASSL}" stroke-width="8" stroke-linecap="round"/>
  <path d="${ell(260, 82, 62, 14)}" fill="${IROND}" stroke="${K}" stroke-width="6"/>
  ${o.waves ? HW.map(([x, y], i) => `<g id="${p}-hw${i}" transform="translate(${x} ${y})">${outl(HWP, i < 2 ? HEAT : HEATL, 8, 7)}</g>`).join("") : ""}
  <path d="M8 252 Q24 398 260 400 Q496 398 512 252 Q500 314 260 316 Q20 314 8 252 Z" fill="${STEEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M50 300 Q120 366 220 376" fill="none" stroke="${STEELL}" stroke-width="10" stroke-linecap="round"/>`);
const spinSet = (p) => `      gsap.set("#${p}-hh", { x: 0 });\n`;

// ---------- a metal scoop full of sugar, tilted to pour on its right end; viewBox 260 x 180 ----------
const SCOOP = () => SV(260, 180, `<path d="M20 40 L96 70" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M20 40 L96 70" stroke="${WOODL}" stroke-width="16" stroke-linecap="round"/>
  <path d="M92 56 Q160 40 238 128 L210 156 Q140 150 84 98 Z" fill="${STEEL}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M110 70 Q160 62 220 128 Q160 120 110 92 Z" fill="#FFFFFF" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  ${[[140, 84], [168, 96], [190, 112], [152, 100], [204, 124]].map(([x, y]) => `<path d="${rr(x, y, 9, 9, 2)}" fill="#E6EEF8"/>`).join("")}
  <path d="M100 74 Q130 120 196 150" fill="none" stroke="${STEELL}" stroke-width="7" stroke-linecap="round"/>`);
// ---------- falling sugar grains: two staggered groups that slide down in a loop inside a clipped strip; viewBox 60 x 130 ----------
const GRAINS = (p) => { const R = mulberry32(450); const g = (k) => `<g id="${p}-g${k}">${Array.from({ length: 10 }, (_, i) => { const x = 14 + R() * 30, y = k * 130 + i * 13 + R() * 6, s = 7 + R() * 4;
  return `<path d="${rr(f1(x), f1(y), f1(s), f1(s), 2)}" fill="#fff" stroke="${K}" stroke-width="2.5" transform="rotate(${Math.round(R() * 40)} ${f1(x + s / 2)} ${f1(y + s / 2)})"/>`; }).join("")}</g>`;
  return `<svg viewBox="0 0 60 130" width="100%" height="100%" overflow="hidden">${g(0)}${g(-1)}</svg>`; };

// ---------- the patent certificate: parchment with a folded corner, an ink border, a little sketch of the machine and lines of writing
// (no real text); viewBox 420 x 540. The gold star seal with blue ribbons; viewBox 200 x 240 ----------
const CERT = () => SV(420, 540, `<path d="M20 20 H346 L400 74 V520 H20 Z" fill="${PARCH}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M346 20 V74 H400 Z" fill="${PARCHD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M44 44 H330 M376 92 V496 H44 V44" fill="none" stroke="${INK}" stroke-width="4"/><path d="M56 56 H318 M364 100 V484 H56 V56" fill="none" stroke="${INK}" stroke-width="2" opacity=".6"/>
  <path d="M120 96 H300" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M150 124 H270" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="M110 250 Q120 312 210 314 Q300 312 310 250 Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="${ell(210, 250, 100, 16)}" fill="none" stroke="${INK}" stroke-width="5"/>
  <path d="${rr(186, 204, 48, 34, 8)}" fill="none" stroke="${INK}" stroke-width="5"/><path d="M178 204 L242 204 L230 186 L190 186 Z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M150 196 Q138 160 172 156 Q178 132 206 140 Q230 128 244 152 Q276 150 270 184" fill="none" stroke="${PINKD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M150 314 L138 350 M270 314 L282 350" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  ${[384, 410, 436, 462].map((y, i) => `<path d="M86 ${y} H${[330, 300, 320, 200][i]}" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`).join("")}`);
const SEAL = () => SV(200, 240, `<path d="M74 120 L48 230 L80 210 L102 236 L106 128 Z" fill="${BLUE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M126 120 L152 230 L120 210 L98 236 L94 128 Z" fill="${BLUED}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${sealPath(100, 100, 82, 16)}" fill="${GOLDB}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(100, 100, 56)}" fill="${GOLDL}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(100, 100, 46)}" fill="none" stroke="${GOLDD}" stroke-width="4" stroke-dasharray="6 7"/><path d="${starPath(100, 102, 36)}" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`);

// ---------- the world's fair pavilion: columns, pediment, a copper dome, side wings, a bunting garland and fantasy flags (no real flags:
// swallowtails with a star, a circle, a diamond) <p>-f0..2; viewBox 700 x 520 (flags reach above it) ----------
const FLAG = (p, i, x, y, col, mark) => `<path d="M${x} ${y + 76} V${y}" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y + 76} V${y}" stroke="${GOLDB}" stroke-width="4"/>
  <g id="${p}-f${i}"><path d="M${x + 2} ${y + 4} L${x + 74} ${y + 12} L${x + 54} ${y + 26} L${x + 74} ${y + 40} L${x + 2} ${y + 44} Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${mark(x + 30, y + 24)}</g>`;
const PAVILION = (p) => SV(700, 520, `<path d="${rr(56, 476, 588, 26, 4)}" fill="${CREAMD}" stroke="${K}" stroke-width="6"/><path d="${rr(86, 454, 528, 26, 4)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="M10 322 H122 V456 H10 Z M578 322 H690 V456 H578 Z" fill="#FFF0D6" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M0 326 L66 268 L132 326 Z M568 326 L634 268 L700 326 Z" fill="${PINKD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${[[40, 350], [92, 350], [608, 350], [660, 350]].map(([x, y]) => `<path d="M${x - 14} ${y + 80} V${y + 18} Q${x - 14} ${y} ${x} ${y} Q${x + 14} ${y} ${x + 14} ${y + 18} V${y + 80} Z" fill="${BLUED}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M118 264 H582 V456 H118 Z" fill="#FFF6E6" stroke="${K}" stroke-width="7"/>
  ${[150, 220, 290, 410, 480, 550].map((x) => `<path d="${rr(x - 14, 292, 28, 162, 4)}" fill="#fff" stroke="${K}" stroke-width="5"/><path d="${rr(x - 20, 284, 40, 14, 3)}" fill="${CREAMD}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="M316 456 V352 Q316 318 350 318 Q384 318 384 352 V456 Z" fill="${PURPD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(102, 240, 496, 30, 4)}" fill="${CREAMD}" stroke="${K}" stroke-width="6"/>
  <path d="M98 242 L350 172 L602 242 Z" fill="#FFF0D6" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(350, 214, 16)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/>
  <path d="${rr(270, 120, 160, 60, 6)}" fill="${CREAM}" stroke="${K}" stroke-width="6"/>${[292, 324, 356, 388, 410].map((x) => `<path d="M${x} 130 V172" stroke="${CREAMD}" stroke-width="6"/>`).join("")}
  <path d="M262 124 Q262 32 350 28 Q438 32 438 124 Z" fill="${TEAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M306 120 Q300 60 350 30 M394 120 Q400 60 350 30 M350 30 V122" fill="none" stroke="${TEALD}" stroke-width="5"/>
  <path d="${rr(336, 8, 28, 24, 4)}" fill="${CREAM}" stroke="${K}" stroke-width="5"/>
  ${FLAG(p, 0, 350, -68, PINK, (x, y) => `<path d="${starPath(x, y, 11)}" fill="#fff" stroke="${K}" stroke-width="3"/>`)}
  ${FLAG(p, 1, 66, 192, YEL, (x, y) => `<path d="${circ(x, y, 9)}" fill="${RED}" stroke="${K}" stroke-width="3"/>`)}
  ${FLAG(p, 2, 634, 192, GREEN, (x, y) => `<path d="M${x} ${y - 11} L${x + 10} ${y} L${x} ${y + 11} L${x - 10} ${y} Z" fill="#fff" stroke="${K}" stroke-width="3"/>`)}
  <path d="M122 300 Q235 334 350 300 Q465 334 578 300" fill="none" stroke="${K}" stroke-width="4"/>
  ${Array.from({ length: 12 }, (_, i) => { const x = 140 + i * 38 + (i >= 6 ? 8 : 0), t = (x - (x < 350 ? 122 : 350)) / 228, y = 300 + 4 * 17 * t * (1 - t) * 2; return `<path d="M${f1(x - 11)} ${f1(y)} L${f1(x + 11)} ${f1(y)} L${f1(x)} ${f1(y + 24)} Z" fill="${[PINK, YEL, BLUE, GREEN][i % 4]}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`; }).join("")}`);
const pavSet = (p) => `      gsap.set("#${p}-f0", { svgOrigin: "352 -46" }); gsap.set("#${p}-f1", { svgOrigin: "68 214" }); gsap.set("#${p}-f2", { svgOrigin: "636 214" });\n`;
// ---------- a crowd of silhouettes (heads and shoulders, hats of the time: bowler, boater, bonnet, top hat), <p>-m0..10 bob; viewBox 880 x 150 ----------
const HATS = [
  (x, y) => `<path d="M${x - 30} ${y - 18} H${x + 30}" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M${x - 20} ${y - 18} Q${x - 20} ${y - 50} ${x} ${y - 50} Q${x + 20} ${y - 50} ${x + 20} ${y - 18} Z" fill="${IROND}" stroke="${K}" stroke-width="4"/>`,
  (x, y) => `<path d="${rr(x - 34, y - 26, 68, 10, 4)}" fill="${GOLDD}" stroke="${K}" stroke-width="4"/><path d="${rr(x - 20, y - 44, 40, 20, 3)}" fill="${GOLDB}" stroke="${K}" stroke-width="4"/><path d="M${x - 20} ${y - 32} H${x + 20}" stroke="${RED}" stroke-width="5"/>`,
  (x, y) => `<path d="M${x - 32} ${y + 4} Q${x - 34} ${y - 46} ${x} ${y - 46} Q${x + 34} ${y - 46} ${x + 32} ${y + 4} Q${x} ${y - 30} ${x - 32} ${y + 4} Z" fill="${PURP}" stroke="${K}" stroke-width="4"/>`,
  (x, y) => `<path d="M${x - 28} ${y - 20} H${x + 28}" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="${rr(x - 17, y - 66, 34, 48, 3)}" fill="${IROND}" stroke="${K}" stroke-width="4"/>`,
];
const CROWD = (p) => { const R = mulberry32(904); return SV(880, 150, Array.from({ length: 11 }, (_, i) => { const x = 40 + i * 80 + (R() - 0.5) * 16, y = 56 + R() * 18, col = [SIL, SILD, IRON][i % 3], wave = i === 2 || i === 7;
  return `<g id="${p}-m${i}">${wave ? `${outl(`M${f1(x + 26)} ${f1(y + 50)} Q${f1(x + 44)} ${f1(y + 10)} ${f1(x + 40)} ${f1(y - 30)}`, col, 18, 8)}` : ""}<path d="M${f1(x - 44)} 160 Q${f1(x - 44)} ${f1(y + 40)} ${f1(x)} ${f1(y + 36)} Q${f1(x + 44)} ${f1(y + 40)} ${f1(x + 44)} 160 Z" fill="${col}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(x, y, 26)}" fill="${col}" stroke="${K}" stroke-width="5"/>${HATS[(i * 3) % 4](f1(x), f1(y))}</g>`; }).join("")); };

// ---------- a tousled, stringy floss dome (no round balls): a jagged wisp outline over the rim (base line y = by, x from xa to xb,
// height h), filled pink, with fine pale strands inside and a few loose curls sticking out; deterministic (seed) ----------
const floss = (xa, xb, by, h, seed, ow = 12) => {
  const R = mulberry32(seed), n = 22, cx = (xa + xb) / 2, rx = (xb - xa) / 2;
  const pt = (a, k) => [cx - Math.cos(a) * rx * k, by - Math.sin(a) * h * k];
  let d = `M${f1(xa)} ${f1(by)}`;
  for (let i = 1; i <= n; i++) { const a0 = Math.PI * (i - 0.5) / n, a1 = Math.PI * i / n;
    const [tx, ty] = pt(a0, 1.1 + R() * 0.16), [ex, ey] = i === n ? [xb, by] : pt(a1, 0.9 + R() * 0.08);
    d += ` Q${f1(tx)} ${f1(ty)} ${f1(ex)} ${f1(ey)}`; }
  d += " Z";
  const strands = Array.from({ length: 16 }, () => { const a = 0.25 + R() * (Math.PI - 0.5), k = 0.25 + R() * 0.55, [x, y] = pt(a, k), L = rx * (0.18 + R() * 0.22), dir = R() > 0.5 ? 1 : -1;
    return `M${f1(x - L)} ${f1(y + 6)} Q${f1(x)} ${f1(y - 16 * dir)} ${f1(x + L)} ${f1(y + 4)}`; });
  const curls = Array.from({ length: 6 }, (_, i) => { const a = 0.35 + i * (Math.PI - 0.7) / 5, [x, y] = pt(a, 1.02), [x2, y2] = pt(a + 0.08, 1.24), [x3, y3] = pt(a - 0.05, 1.32);
    return `M${f1(x)} ${f1(y)} Q${f1(x2)} ${f1(y2)} ${f1(x3)} ${f1(y3)}`; });
  return `${curls.map((c) => `<path d="${c}" fill="none" stroke="${PINKD}" stroke-width="${ow * 0.7}" stroke-linecap="round"/>`).join("")}
  <path d="${d}" fill="${K}" stroke="${K}" stroke-width="${ow}" stroke-linejoin="round"/>
  ${curls.map((c) => `<path d="${c}" fill="none" stroke="${PINK}" stroke-width="${ow * 0.35}" stroke-linecap="round"/>`).join("")}
  <path d="${d}" fill="${PINK}"/>
  <path d="M${f1(xa + rx * 0.2)} ${f1(by)} Q${f1(cx)} ${f1(by - h * 0.55)} ${f1(xb - rx * 0.1)} ${f1(by)} Z" fill="${PINKS}" opacity=".45"/>
  ${strands.map((c, i) => `<path d="${c}" fill="none" stroke="${i % 3 ? PINKL : PINKD}" stroke-width="${f1(ow * (i % 3 ? 0.32 : 0.26))}" stroke-linecap="round" opacity="${i % 3 ? 0.95 : 0.6}"/>`).join("")}`;
};
// ---------- a cardboard box with pink and white stripes, a white rim and cotton candy on top; viewBox 400 x 420.
// o.emblem: a star badge on the front (without a label); the "Fairy Floss" label is a plate on top of it in the scene ----------
const BOXF = (p, o = {}) => SV(400, 420, `
  <path d="M40 172 L4 118 L176 108 L200 172 Z" fill="#F3C9DD" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M360 172 L396 118 L224 108 L200 172 Z" fill="#F3C9DD" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <g id="${p}-cl">${floss(34, 366, 176, 120, 4501, 9)}</g>
  <path d="${rr(40, 166, 320, 244, 10)}" fill="#FFF1E2" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>
  <path d="M46 196 H354" stroke="${PINKD}" stroke-width="10"/><path d="M46 380 H354" stroke="${PINKD}" stroke-width="10"/>
  ${Array.from({ length: 7 }, (_, i) => `<path d="${starPath(76 + i * 41, 222, 9)}" fill="${PINK}"/><path d="${starPath(76 + i * 41, 356, 9)}" fill="${PINK}"/>`).join("")}
  <path d="M56 186 V396" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="M40 300 H360 V410 H40 Z" fill="${IROND}" opacity=".08"/>
  ${o.emblem ? `<path d="${circ(200, 290, 54)}" fill="${YEL}" stroke="${K}" stroke-width="7"/><path d="${starPath(200, 294, 34)}" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` : ""}`);
// ---------- a small box for the towers (the same carton, flaps open, floss on top); viewBox 120 x 110 ----------
const MINIBOX = (p) => SV(120, 110, `<path d="M14 42 L2 26 L52 24 L60 42 Z" fill="#F3C9DD" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 42 L118 26 L68 24 L60 42 Z" fill="#F3C9DD" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>
  ${floss(14, 106, 44, 26, 4502, 4)}
  <path d="${rr(14, 40, 92, 66, 4)}" fill="#FFF1E2" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M17 50 H103 M17 96 H103" stroke="${PINKD}" stroke-width="4"/>
  ${[0, 1, 2].map((i) => `<path d="${starPath(36 + i * 24, 73, 6)}" fill="${PINK}"/>`).join("")}`);
// ---------- coins (no real coin design: a ring and a star); viewBox 120 x 120. A stack of coins; viewBox 200 x 200 ----------
const COIN = () => SV(120, 120, `<path d="${circ(60, 60, 54)}" fill="${GOLDB}" stroke="${K}" stroke-width="7"/><path d="${circ(60, 60, 40)}" fill="none" stroke="${GOLDD}" stroke-width="5"/>
  <path d="${starPath(60, 62, 22)}" fill="${GOLDL}" stroke="${GOLDD}" stroke-width="4" stroke-linejoin="round"/><path d="M28 40 Q36 26 50 20" fill="none" stroke="${GOLDL}" stroke-width="6" stroke-linecap="round"/>`);
const STACK = () => SV(200, 200, Array.from({ length: 6 }, (_, i) => { const y = 176 - i * 24; return `<path d="M20 ${y} V${y - 18} H180 V${y} Q100 ${y + 28} 20 ${y} Z" fill="${GOLDD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${ell(100, y - 18, 80, 18)}" fill="${GOLDB}" stroke="${K}" stroke-width="6"/>`; }).join("") +
  `<path d="${ell(100, 38, 50, 10)}" fill="none" stroke="${GOLDL}" stroke-width="5"/>`);
// ---------- the admission ticket in two halves (left: a big star, right: a little dome); viewBox 320 x 300 each; the cut is at x 310 / x 10 ----------
const TICKETL = () => SV(320, 300, `<path d="M20 30 Q20 20 30 20 H310 V280 H30 Q20 280 20 270 V182 A32 32 0 0 0 20 118 Z" fill="${CREAM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(44, 40, 248, 40, 8)}" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="${starPath(170, 176, 62)}" fill="${YEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${[64, 104, 236, 276].map((x) => `<path d="${starPath(x, 254, 9)}" fill="${RED}"/>`).join("")}<path d="M306 24 V276" stroke="${K}" stroke-width="4" stroke-dasharray="12 10"/>`);
const TICKETR = () => SV(320, 300, `<path d="M10 20 H290 Q300 20 300 30 V118 A32 32 0 0 0 300 182 V270 Q300 280 290 280 H10 Z" fill="${CREAM}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${rr(28, 40, 248, 40, 8)}" fill="${RED}" stroke="${K}" stroke-width="5"/>
  <path d="M96 222 Q96 130 152 126 Q208 130 208 222 Z" fill="${TEAL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="${rr(84, 218, 136, 20, 4)}" fill="${CREAMD}" stroke="${K}" stroke-width="5"/><path d="M152 126 V100" stroke="${K}" stroke-width="6"/><path d="M154 100 L182 108 L154 116 Z" fill="${PINK}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  ${[44, 84, 220, 260].map((x) => `<path d="${starPath(x, 254, 9)}" fill="${RED}"/>`).join("")}<path d="M14 24 V276" stroke="${K}" stroke-width="4" stroke-dasharray="12 10"/>`);
// ---------- scissors pointing up (blades <p>-ba / <p>-bb turn around the screw at 100 130); viewBox 200 x 260 ----------
const SCISS = (p) => { const half = (s) => `<path d="${circ(100 - 38 * s, 212, 28)}" fill="none" stroke="${K}" stroke-width="22"/><path d="${circ(100 - 38 * s, 212, 28)}" fill="none" stroke="${RED}" stroke-width="12"/>
  ${outl(`M${100 - 26 * s} 188 L100 132`, RED, 14, 10)}<path d="M${100 - 7 * s} 128 L${100 + 6 * s} 134 L${100 + 22 * s} 14 Q${100 + 14 * s} 4 ${100 + 8 * s} 16 Z" fill="${STEELL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  return SV(200, 260, `<g id="${p}-ba">${half(1)}</g><g id="${p}-bb">${half(-1)}</g><path d="${circ(100, 130, 9)}" fill="${IRON}" stroke="${K}" stroke-width="4"/>`); };
// ---------- sweets for the last question: a lollipop with a swirl; an ice cream cone; a wrapped bonbon ----------
const LOLLI = (p) => { let d = ""; for (let i = 0; i <= 90; i++) { const a = i * 0.24, r = 6 + i * 0.86; d += `${i ? "L" : "M"}${f1(100 + r * Math.cos(a))} ${f1(100 + r * Math.sin(a))} `; }
  return SV(200, 400, `<path d="${rr(92, 176, 16, 220, 8)}" fill="#fff" stroke="${K}" stroke-width="6"/><path d="${circ(100, 100, 88)}" fill="${TEAL}" stroke="${K}" stroke-width="14"/>
  <path d="${d}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="${circ(100, 100, 88)}" fill="none" stroke="${K}" stroke-width="7"/><path d="M44 62 Q56 40 80 30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`); };
const ICE = (p) => SV(220, 400, `<defs><clipPath id="${p}-ic"><path d="M46 196 L174 196 L110 392 Z"/></clipPath></defs>
  <path d="M46 196 L174 196 L110 392 Z" fill="${WOODL}" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>
  <g clip-path="url(#${p}-ic)">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${10 + i * 40} 180 L${110 + i * 40} 400 M${210 - i * 40} 180 L${110 - i * 40} 400" stroke="${WOOD}" stroke-width="5"/>`).join("")}</g>
  <path d="M46 196 L174 196 L110 392 Z" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M36 194 Q30 120 110 116 Q190 120 184 194 Q170 214 156 196 Q142 218 126 198 Q110 220 94 198 Q78 218 64 198 Q50 214 36 194 Z" fill="#9AE6C4" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M58 124 Q52 56 110 52 Q168 56 162 124 Q148 140 134 126 Q120 142 106 126 Q92 142 78 126 Q66 138 58 124 Z" fill="#9A6040" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M80 80 Q90 66 106 64" fill="none" stroke="#C08A66" stroke-width="7" stroke-linecap="round"/><path d="M62 150 Q72 136 88 134" fill="none" stroke="#D2F6E6" stroke-width="7" stroke-linecap="round"/>
  <path d="${circ(116, 40, 17)}" fill="${CHERRY}" stroke="${K}" stroke-width="5"/><path d="M116 24 Q122 8 138 4" fill="none" stroke="${K}" stroke-width="4"/>`);
const BONBON = (col, cd) => SV(200, 110, `<path d="M58 55 L10 18 Q4 55 10 92 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M142 55 L190 18 Q196 55 190 92 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${ell(100, 55, 52, 40)}" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M70 30 Q90 55 70 80 M100 16 Q120 55 100 94 M130 30 Q150 55 130 80" fill="none" stroke="${cd}" stroke-width="7" stroke-linecap="round"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): a big pink cotton candy, a grinning tooth beside it with a "?" =================
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-gl`, "", 100, 980, 420, 420, HALO(210, PINK))}
${box(`${p}-cd`, cls, 130, 964, 362, 489, CANDY(`${p}-cd`), "50% 100%")}
${box(`${p}-to`, cls, 566, 1030, 290, 329, TOOTHF(`${p}-to`), "50% 100%")}
${box(`${p}-q0`, cls, 872, 1010, 80, 112, QM(), "50% 100%")}
${SPARKS(p, [[566, 1000], [950, 1330], [150, 960]], 44).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const HOOKIDS = (p) => ["gl", "cd", "to", "q0", "s0", "s1", "s2"].map((x) => `#${p}-${x}`);
const hookSet = (p) => `      gsap.set([${HOOKIDS(p).map((x) => `"${x}"`).join(", ")}], { rotation: 0, y: 0, scale: 1 });
      gsap.set("#${p}-cd-cl", { svgOrigin: "200 330", scale: 1 });
${toothSet(`${p}-to`)}`;
// the candy sways, its cloud breathes, the tooth hops and waves, the "?" wobbles; every loop ends in the frame-0 state
const hookAnim = (p, d) => `${loopKF(`#${p}-cd`, "{ rotation: [0, 2, 0, -2, 0] }", 0, d, 1.2)}
${loopKF(`#${p}-cd-cl`, "{ scale: [1, 1.04, 1] }", 0, d, 0.85)}
${loopKF(`#${p}-to`, "{ y: [0, -14, 0], scaleY: [1, 1.03, 1] }", 0, d, 0.85)}
${loopKF(`#${p}-to-aL`, "{ rotation: [0, -22, 0, 14, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-q0`, "{ rotation: [0, 10, 0, -10, 0] }", 0, d, 0.85)}
${loopKF(`#${p}-gl`, "{ scale: [1, 1.05, 1] }", 0, d, 0.85)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: grosse rosa Zuckerwatte, grinsender Zahn mit Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= PRAXIS: the practice around 1900 - the treatment chair, the dentist as a silhouette with coat and head mirror (c02) =================
{
  const p = "praxis";
  const [s, d] = S(p);
  scenes.push(scene(p, "Praxis um 1900: Behandlungsstuhl, Zahnarzt-Silhouette im Kittel", s, d, "",
    `${box("praxis-fr", "praxis-stk", 836, 810, 130, 149, FRAME("praxis-fr"), "50% 0%")}
${box("praxis-ch", "praxis-stk", 112, 944, 420, 440, CHAIR(), "50% 100%")}
${box("praxis-dn", "praxis-stk", 566, 790, 230, 594, DENT("praxis-dn", { arm: "down" }), "50% 100%")}
${SPARKS(p, [[150, 900], [830, 1020]], 40)}`,
    `${dentSet("praxis-dn")}
${pop("#praxis-ch", 0, 0.85, 0.24, 0, 24)}${pop("#praxis-dn", 0.03, 0.85, 0.24, 0, 26)}${pop("#praxis-fr", 0.06, 0.8, 0.22, -6, 0)}
      tl.to("#praxis-dn-ar", { rotation: -28, duration: 0.3, ease: "power2.inOut" }, 0.5); tl.to("#praxis-dn-ar", { rotation: 0, duration: 0.3, ease: "power2.inOut" }, 1.4);
${loopKF("#praxis-dn", "{ rotation: [0, 1.5, 0, -1.5, 0], y: [0, -4, 0, -4, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#praxis-ch", "{ rotation: [0, -1, 0] }", 0.3, f2(d - 0.4), 1.0)}
${loopKF("#praxis-fr", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= KONDITOR: the dentist and the confectioner (chef's hat) shake hands, a cake on its stand (c03) =================
{
  const p = "konditor";
  const [s, d] = S(p);
  scenes.push(scene(p, "Zahnarzt-Silhouette und Konditor-Silhouette mit Kochmuetze beim Handschlag, Torte", s, d, "",
    `${box("konditor-ck", "konditor-stk", 730, 1150, 230, 230, CAKEV(), "50% 100%")}
${box("konditor-dn", "konditor-stk", 230, 800, 230, 594, DENT("konditor-dn", { arm: "shake" }), "50% 100%")}
${box("konditor-cf", "konditor-stk", 480, 736, 230, 632, CONF("konditor-cf", { arm: "shake", flip: true }), "50% 100%")}
${SPARKS(p, [[400, 990], [560, 980], [880, 1100]], 42)}`,
    `${dentSet("konditor-dn")}
${pop("#konditor-dn", 0, 0.85, 0.24, 0, 24)}${pop("#konditor-cf", 0.03, 0.85, 0.24, 0, 24)}${pop("#konditor-ck", 0.06, 0.7, 0.24, 0, 20)}
      // the handshake: both shake up and down together
      tl.to(["#konditor-dn", "#konditor-cf"], { keyframes: { y: [0, -10, 0, -10, 0, -10, 0] }, duration: 0.9, ease: "none" }, 0.45);
${loopKF("#konditor-dn", "{ rotation: [0, 1.2, 0] }", 1.4, f2(d - 1.5), 0.7)}
${loopKF("#konditor-cf", "{ rotation: [0, -1.2, 0] }", 1.4, f2(d - 1.5), 0.7)}
${loopKF("#konditor-ck", "{ rotation: [0, 2, 0, -2, 0] }", 0.3, f2(d - 0.4), 1.0)}
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= BAU: the workshop - the machine is built part by part, the two silhouettes work at it (c04) =================
{
  const p = "bau";
  const [s, d] = S(p);
  const m = "bau-mc";
  scenes.push(scene(p, "Werkstatt: die Maschine entsteht, Zahnarzt und Konditor bauen", s, d, "",
    `${box(m, "bau-stk", 300, 836, 480, 542, MACHINE(m), "50% 100%")}
${box("bau-dn", "bau-stk", 106, 950, 170, 439, DENT("bau-dn", { arm: "tool" }), "50% 100%")}
${box("bau-cf", "bau-stk", 822, 930, 150, 412, CONF("bau-cf", { arm: "tool", flip: true }), "50% 100%")}
${SPARKS(p, [[290, 960], [800, 900], [560, 820]], 40)}`,
    `${machSet(m)}${dentSet("bau-dn")}
${pop(`#${m}`, 0, 0.9, 0.22, 0, 16)}${pop("#bau-dn", 0.02, 0.85, 0.22, 0, 20)}${pop("#bau-cf", 0.04, 0.85, 0.22, 0, 20)}
      // legs and bowl are there from the cut; the head and the motor are put on one after the other
      tl.fromTo("#${m}-hd", { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.in", immediateRender: true }, 0.35);
      tl.fromTo("#${m}-hd", { scaleY: 1 }, { keyframes: { scaleY: [1, 0.9, 1.04, 1] }, duration: 0.22, ease: "none", immediateRender: false }, 0.6);
      tl.fromTo("#${m}-mo", { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: "back.out(1.6)", immediateRender: true }, 0.8);
      gsap.set("#${m}-hd", { svgOrigin: "230 216" });
${machSpin(m, 1.2, f2(d - 1.3), 0.32)}
${loopKF("#bau-dn-ar", "{ rotation: [0, -16, 0] }", 0.3, f2(d - 0.4), 0.38)}
${loopKF("#bau-cf", "{ rotation: [0, -3, 0] }", 0.3, f2(d - 0.4), 0.38)}
${loopKF("#bau-dn", "{ y: [0, -4, 0] }", 0.3, f2(d - 0.4), 0.38)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= HITZE: close-up - sugar pours from a scoop into the funnel, the head glows, heat waves rise (c05) =================
{
  const p = "hitze";
  const [s, d] = S(p);
  const m = "hitze-sp";
  scenes.push(scene(p, "Nahaufnahme: Zucker rieselt in den Spinnkopf, Waermewellen", s, d, "",
    `${box(m, "hitze-stk", 140, 846, 640, 492, SPIN(m, { waves: true }), "50% 60%")}
${box("hitze-sc", "hitze-stk", 214, 690, 260, 180, SCOOP(), "20% 20%")}
${box("hitze-gr", "", 424, 852, 60, 110, GRAINS("hitze-gr"))}
${SPARKS(p, [[150, 860], [870, 880]], 40)}`,
    `${spinSet(m)}      gsap.set("#hitze-sc", { rotation: -8 });
${pop(`#${m}`, 0, 0.9, 0.22, 0, 16)}${pop("#hitze-sc", 0.03, 0.85, 0.22, -8, 0).replace("rotation: 0,", "rotation: -8,")}
      tl.to("#hitze-sc", { rotation: 4, duration: 0.3, ease: "power2.inOut" }, 0.26);
${loopKF("#hitze-gr-g0, #hitze-gr-g1", "{ y: [0, 130] }", 0, f2(d - 0.1), 0.45).replace('"sine.inOut"', '"none"')}
${loopKF("#hitze-sc", "{ rotation: [4, 8, 4] }", 0.5, f2(d - 0.6), 0.45)}
      // ERHITZEN: the head glows and heat waves rise
      tl.fromTo("#${m}-gw", { opacity: 0 }, { opacity: 0.9, duration: 0.6, ease: "power1.in", immediateRender: true }, 0.2);
${HW.map((_, i) => `      tl.fromTo("#${m}-hw${i}", { y: 0, opacity: 0 }, { keyframes: { y: [0, -18, -36], opacity: [0, 1, 0] }, duration: 0.6, ease: "none", repeat: ${Math.floor((d - 0.5 - i * 0.12) / 0.6) - 1}, immediateRender: true }, ${f2(0.3 + i * 0.12)});`).join("\n")}
${loopKF(`#${m}-gw`, "{ scale: [1, 1.06, 1] }", 0.8, f2(d - 0.9), 0.35)}
      gsap.set("#${m}-gw", { svgOrigin: "260 200" });
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= SCHLEUDER: the head spins fast, pink threads shoot out of it, little bits of thread fly to the rim (c06) =================
const BITS = [[-1, -0.5], [1, -0.5], [-1, 0.25], [1, 0.25], [-0.6, -0.9], [0.6, -0.9]];
{
  const p = "schleuder";
  const [s, d] = S(p);
  const m = "schleuder-sp";
  const BIT = SV(60, 40, `<path d="M6 30 Q16 6 30 20 Q42 32 54 10" fill="none" stroke="${PINKD}" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M6 30 Q16 6 30 20 Q42 32 54 10" fill="none" stroke="#FFD6EC" stroke-width="3.5" stroke-linecap="round"/>`);
  scenes.push(scene(p, "Spinnkopf dreht sich schnell, rosa Faeden fliegen", s, d, "",
    `${box("schleuder-gl", "", 260, 820, 400, 400, HALO(200, PINKL))}
${box(m, "schleuder-stk", 130, 830, 660, 508, SPIN(m, { threads: true }), "50% 60%")}
${BITS.map((_, i) => box(`schleuder-b${i}`, "schleuder-stk", 430, 1050, 60, 40, BIT)).join("\n")}
${SPARKS(p, [[160, 900], [860, 900]], 40)}`,
    `${spinSet(m)}      gsap.set("#schleuder-gl", { transformOrigin: "50% 50%" });
${pop(`#${m}`, 0, 0.92, 0.2, 0, 12)}
      gsap.set("#${m}-gw", { opacity: 0.45 });
${loopKF(`#${m}-hh`, "{ x: [0, 26] }", 0, f2(d - 0.1), 0.1).replace('"sine.inOut"', '"none"')}
${THR.map((_, i) => `      gsap.set("#${m}-t${i} path", { strokeDasharray: 340, strokeDashoffset: 340 });
      tl.to("#${m}-t${i} path", { strokeDashoffset: 0, duration: 0.35, ease: "power2.out" }, ${f2(0.05 + (i % 7) * 0.06)});`).join("\n")}
${BITS.map(([dx, dy], i) => `      tl.fromTo("#schleuder-b${i}", { x: 0, y: 0, scale: 0.4, opacity: 0, rotation: 0 }, { keyframes: { x: [0, ${f1(dx * 200)}, ${f1(dx * 330)}], y: [0, ${f1(dy * 140)}, ${f1(dy * 230 + 40)}], opacity: [1, 1, 0], scale: [0.6, 1, 1] }, rotation: ${dx > 0 ? 260 : -260}, duration: 0.55, ease: "none", repeat: ${Math.floor((d - 0.5 - (i % 3) * 0.15) / 0.55) - 1}, immediateRender: true }, ${f2(0.25 + (i % 3) * 0.15)});`).join("\n")}
${loopKF(`#${m}`, "{ x: [0, -3, 3, 0] }", 0.2, f2(d - 0.3), 0.12)}
${loopKF("#schleuder-gl", "{ scale: [1, 1.08, 1], rotation: [0, 20, 40] }", 0, f2(d - 0.1), 0.6)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= FAEDEN: the wide machine again - the pink cloud grows out of the bowl (Klotz's cotton candy grows with it) (c07) =================
{
  const p = "faeden";
  const [s, d] = S(p);
  const m = "faeden-mc";
  scenes.push(scene(p, "Maschine, rosa Zuckerwolke waechst aus der Schuessel", s, d, "",
    `${box(m, "faeden-stk", 290, 870, 470, 531, MACHINE(m), "50% 100%")}
${box("faeden-cl", "faeden-stk", 250, 716, 560, 400, SV(560, 400, fluff("faeden-cl", [[280, 140, 120], [160, 210, 104], [400, 210, 104], [90, 290, 74], [470, 290, 74], [220, 300, 96], [340, 300, 96], [280, 230, 120]])), "50% 92%")}
${SPARKS(p, [[200, 820], [880, 840], [880, 1180]], 44)}`,
    `${machSet(m)}
${pop(`#${m}`, 0, 0.9, 0.22, 0, 14)}
      gsap.set("#${m}-gw", { opacity: 0.5 });
${machSpin(m, 0, f2(d - 0.1), 0.12)}
      // the cloud is already a small puff at the cut and grows up out of the bowl
      tl.fromTo("#faeden-cl", { scale: 0.28 }, { scale: 1, duration: 1.3, ease: "power2.out", immediateRender: true }, 0);
${loopKF("#faeden-cl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 1.3, f2(d - 1.4), 0.8)}
${twinkle(p, 3, 0.4, f2(d - 0.5))}`));
}

// ================= PATENT: the certificate with a machine sketch, label "Patent", the gold star seal is pressed on (c08) =================
{
  const p = "patent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Patent-Urkunde mit Maschinen-Skizze und Stern-Siegel", s, d, "",
    `${box("patent-gr", "", 266, 720, 500, 500, GLOWR(250, GOLDL, "patent-gg"))}
${box("patent-ce", "patent-stk", 296, 690, 440, 566, CERT(), "50% 50%")}
${box("patent-se", "patent-stk", 590, 1080, 180, 216, SEAL(), "50% 40%")}
${plate("patent-pl", 352, 604, 328, 112, "Patent", 80, `background:${RED};`, "#fff")}
${SPARKS(p, [[230, 760], [830, 880], [230, 1180]], 46)}`,
    `      gsap.set("#patent-gr", { transformOrigin: "50% 50%" }); gsap.set("#patent-gg", { svgOrigin: "250 250" });
${pop("#patent-ce", 0, 0.85, 0.24, -4, 20)}
${popWhole("#patent-pl", 0.12, -6, 0)}
      tl.fromTo("#patent-gr", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#patent-gg", { rotation: 30, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      tl.fromTo("#patent-se", { opacity: 0, scale: 1.4, rotation: 30 }, { opacity: 1, scale: 1, rotation: 6, duration: 0.22, ease: "power3.in", immediateRender: true }, 0.4);
      tl.to("#patent-se", { keyframes: { scale: [1, 0.88, 1.05, 1] }, duration: 0.25, ease: "none" }, 0.62);
${loopKF("#patent-ce", "{ rotation: [0, 1.2, 0, -1.2, 0] }", 0.3, f2(d - 0.4), 0.7)}
${loopKF("#patent-pl", "{ rotation: [0, 2, 0, -2, 0] }", 0.4, f2(d - 0.5), 0.65)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= EXPO: the world's fair 1904 - pavilion with a dome, fantasy flags wave, a crowd of silhouettes in front (c09) =================
{
  const p = "expo";
  const [s, d] = S(p);
  scenes.push(scene(p, "Weltausstellung: Pavillon, Fantasie-Fahnen, Menschenmenge als Silhouetten", s, d, "",
    `${box("expo-pv", "expo-stk", 180, 862, 720, 535, PAVILION("expo-pv"), "50% 100%")}
${box("expo-cr", "expo-stk", 118, 1272, 850, 145, CROWD("expo-cr"), "50% 100%")}
${SPARKS(p, [[150, 900], [930, 960]], 42)}`,
    `${pavSet("expo-pv")}
${pop("#expo-pv", 0, 0.9, 0.24, 0, 18)}${pop("#expo-cr", 0.04, 0.9, 0.22, 0, 0)}
${[0, 1, 2].map((i) => loopKF(`#expo-pv-f${i}`, "{ scaleX: [1, 0.82, 1], skewY: [0, 8, 0] }", 0, f2(d - 0.1), 0.4 + i * 0.05)).join("\n")}
${Array.from({ length: 11 }, (_, i) => loopKF(`#expo-cr-m${i}`, `{ y: [0, ${i % 2 ? -10 : -6}, 0] }`, f2(0.1 + (i % 4) * 0.06), f2(d - 0.3 - (i % 4) * 0.06), 0.36 + (i % 3) * 0.06)).join("\n")}
${loopKF("#expo-pv", "{ scale: [1, 1.01, 1] }", 0.3, f2(d - 0.4), 1.0)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= FAIRY: the striped box with the label "Fairy Floss", cotton candy on top, sparkles like fairy dust (c10) =================
{
  const p = "fairy";
  const [s, d] = S(p);
  scenes.push(scene(p, "Gestreifte Schachtel mit Aufschrift Fairy Floss, Feenstaub", s, d, "",
    `${box("fairy-gl", "", 310, 744, 460, 460, HALO(230, "#D8C8FF"))}
${box("fairy-bx", "fairy-stk", 260, 728, 560, 588, BOXF("fairy-bx"), "50% 100%")}
${plate("fairy-pl", 296, 1080, 488, 142, "Fairy Floss", 78, `background:#fff;`, K)}
${[[170, 820], [900, 800], [170, 1190], [910, 1170]].map(([x, y], i) => box(`fairy-st${i}`, "fairy-stk", x - 34, y - 34, 68, 68, STAR(i % 2 ? "#fff" : YEL))).join("\n")}
${SPARKS(p, [[560, 760], [240, 1000], [860, 1000]], 40)}`,
    `      gsap.set("#fairy-gl", { transformOrigin: "50% 50%" }); gsap.set("#fairy-bx-cl", { svgOrigin: "200 176" });
${pop("#fairy-bx", 0, 0.85, 0.24, 0, 24)}
${pop("#fairy-pl", 0, 0.85, 0.24, -4, 0)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#fairy-st${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.15 + i * 0.1)});
${loopKF(`#fairy-st${i}`, "{ rotation: [0, 25, 0, -25, 0], y: [0, -12, 0, -12, 0] }", f2(0.4 + i * 0.1), f2(d - 0.5 - i * 0.1), 0.8)}`).join("\n")}
${loopKF("#fairy-bx-cl", "{ scale: [1, 1.05, 1] }", 0.3, f2(d - 0.4), 0.6)}
${loopKF("#fairy-bx", "{ rotation: [0, -1.5, 0, 1.5, 0] }", 0.3, f2(d - 0.4), 0.9)}
${loopKF("#fairy-pl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.4, f2(d - 0.5), 0.9)}
${loopKF("#fairy-gl", "{ scale: [1, 1.05, 1] }", 0, f2(d - 0.1), 0.8)}
${twinkle(p, 3, 0.2, f2(d - 0.3))}`));
}

// ================= CENT: a small box with a price tag "25 Cent", coins flip, a stack of coins (c11) =================
{
  const p = "cent";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schachtel mit Preisschild 25 Cent, Muenzen", s, d, "",
    `${box("cent-bx", "cent-stk", 120, 800, 310, 326, BOXF("cent-bx", { emblem: true }), "50% 100%")}
${box("cent-sg", "", 400, 880, 130, 60, SV(130, 60, `<path d="M6 54 Q60 0 124 22" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 10"/>`))}
${plate("cent-pl", 520, 846, 340, 120, "25 Cent", 80, `background:${YEL};`, K)}
${box("cent-k0", "cent-stk", 540, 1040, 170, 170, COIN(), "50% 50%")}${box("cent-k1", "cent-stk", 770, 1110, 150, 150, COIN(), "50% 50%")}
${box("cent-st", "cent-stk", 190, 1180, 220, 220, STACK(), "50% 100%")}
${SPARKS(p, [[480, 1260], [900, 1010]], 40)}`,
    `${pop("#cent-bx", 0, 0.85, 0.24, 0, 20)}${pop("#cent-st", 0.04, 0.85, 0.22, 0, 16)}
${popWhole("#cent-pl", 0.1, 8, 0)}
      tl.fromTo("#cent-sg", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: true }, 0.1);
      tl.fromTo("#cent-k0", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "bounce.out", immediateRender: true }, 0.2);
      tl.fromTo("#cent-k1", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "bounce.out", immediateRender: true }, 0.38);
${loopKF("#cent-k0", "{ scaleX: [1, 0.12, 1] }", 0.6, f2(d - 0.7), 0.55)}
${loopKF("#cent-k1", "{ scaleX: [1, 0.12, 1] }", 0.75, f2(d - 0.85), 0.6)}
${loopKF("#cent-pl", "{ rotation: [0, 4, 0, -4, 0] }", 0.4, f2(d - 0.5), 0.9)}
${loopKF("#cent-bx", "{ rotation: [0, -1.5, 0] }", 0.3, f2(d - 0.4), 0.8)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= TICKET: the admission ticket - scissors snip it in two halves, the halves part (c12) =================
{
  const p = "ticket";
  const [s, d] = S(p);
  scenes.push(scene(p, "Eintrittskarte wird halb durchgeschnitten", s, d, "",
    `${box("ticket-tl", "ticket-stk", 150, 830, 400, 375, TICKETL(), "100% 50%")}
${box("ticket-tr", "ticket-stk", 525, 830, 400, 375, TICKETR(), "0% 50%")}
${box("ticket-sc", "ticket-stk", 450, 1150, 180, 234, SCISS("ticket-sc"), "50% 50%")}
${SPARKS(p, [[150, 1290], [930, 1290]], 44)}`,
    `      gsap.set(["#ticket-sc-ba", "#ticket-sc-bb"], { svgOrigin: "100 130" });
${pop("#ticket-tl", 0, 0.88, 0.22, 0, 16)}${pop("#ticket-tr", 0, 0.88, 0.22, 0, 16)}${pop("#ticket-sc", 0.05, 0.7, 0.22, 0, 20)}
      // three snips up into the perforation (the scissors move up a little with each)
${[0, 1, 2].map((i) => `      tl.to("#ticket-sc-ba", { keyframes: { rotation: [0, -14, 0] }, duration: 0.24, ease: "none" }, ${f2(0.3 + i * 0.26)}); tl.to("#ticket-sc-bb", { keyframes: { rotation: [0, 14, 0] }, duration: 0.24, ease: "none" }, ${f2(0.3 + i * 0.26)});
      tl.to("#ticket-sc", { y: ${-(i + 1) * 14}, duration: 0.2, ease: "power2.out" }, ${f2(0.32 + i * 0.26)});`).join("\n")}
      // cut through: the halves part, the scissors leave (scale and opacity, no dimming of the picture)
      tl.to("#ticket-tl", { x: -26, rotation: -6, duration: 0.3, ease: "back.out(2)" }, 1.12); tl.to("#ticket-tr", { x: 26, rotation: 6, duration: 0.3, ease: "back.out(2)" }, 1.12);
      tl.to("#ticket-sc", { scale: 0.5, opacity: 0, duration: 0.25, ease: "power2.in" }, 1.2);
${loopKF("#ticket-tl", "{ y: [0, -10, 0] }", 1.45, f2(d - 1.55), 0.7)}
${loopKF("#ticket-tr", "{ y: [0, -10, 0] }", 1.5, f2(d - 1.6), 0.7)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= TUERME: towers of boxes grow, a counter runs up to 68.000, both silhouettes cheer (c13) =================
const TOW = [[132, 5], [272, 6], [412, 4]];
const COUNT = ["0", "6.000", "14.000", "23.000", "31.000", "40.000", "48.000", "55.000", "61.000", "65.000", "68.000"];
{
  const p = "tuerme";
  const [s, d] = S(p);
  let bodyB = "", jsB = "", k = 0;
  TOW.forEach(([x, n], ti) => { for (let i = 0; i < n; i++) { const id = `tuerme-b${ti}${i}`; bodyB += box(id, "tuerme-stk", x, 1400 - 119 - i * 98, 130, 119, MINIBOX(id), "50% 100%") + "\n";
    // the bottom box of each tower is there from the cut (no empty picture), the others pop on top one by one
    jsB += i === 0 ? pop(`#${id}`, 0, 0.8, 0.2, 0, 0) + "\n" : `      tl.fromTo("#${id}", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${f2(0.12 + (i - 1) * 0.2 + ti * 0.07)});\n`; k++; } });
  const lh = 92, ctop = Math.round((132 - 14 - lh) / 2) + 4;
  const counter = `      <div id="tuerme-ct" class="plate" style="${abs(584, 776, 380, 132)}background:#fff;"><div id="tuerme-ct-t" style="position:absolute;left:0;top:${ctop}px;width:100%;height:${lh}px;${LBL(90, K)}line-height:${lh}px;">${COUNT.map((c, i) => `<span id="tuerme-n${i}" style="position:absolute;left:50%;top:0;transform:translateX(-50%);white-space:nowrap;">${NUMDOT(c)}</span>`).join("")}</div></div>`;
  scenes.push(scene(p, "Schachtel-Tuerme wachsen, Zaehler bis 68.000, beide Silhouetten jubeln", s, d, "",
    `${bodyB}${counter}
${box("tuerme-dn", "tuerme-stk", 604, 966, 150, 388, DENT("tuerme-dn", { arm: "cheer" }), "50% 100%")}
${box("tuerme-cf", "tuerme-stk", 800, 954, 150, 412, CONF("tuerme-cf", { arm: "cheer", flip: true }), "50% 100%")}
${SPARKS(p, [[560, 1000], [960, 990]], 36)}`,
    `${dentSet("tuerme-dn")}${jsB}${pop("#tuerme-ct", 0, 0.8, 0.22, -4, 0)}
      gsap.set([${COUNT.map((_, i) => `"#tuerme-n${i}"`).join(", ")}], { opacity: 0 }); gsap.set("#tuerme-n0", { opacity: 1 });
${COUNT.slice(1).map((_, i) => `      tl.set("#tuerme-n${i}", { opacity: 0 }, ${f2(0.15 + i * 0.12)}); tl.set("#tuerme-n${i + 1}", { opacity: 1 }, ${f2(0.15 + i * 0.12)});`).join("\n")}
      tl.to("#tuerme-ct", { keyframes: { scale: [1, 1.05, 1] }, duration: 0.3, ease: "none" }, ${f2(0.15 + (COUNT.length - 2) * 0.12)});
${pop("#tuerme-dn", 0, 0.85, 0.22, 0, 20)}${pop("#tuerme-cf", 0.03, 0.85, 0.22, 0, 20)}
${loopKF("#tuerme-dn", "{ y: [0, -22, 0] }", 0.3, f2(d - 0.4), 0.42)}
${loopKF("#tuerme-cf", "{ y: [0, -22, 0] }", 0.5, f2(d - 0.6), 0.42)}
${loopKF("#tuerme-dn-ar", "{ rotation: [0, 14, 0] }", 0.3, f2(d - 0.4), 0.42)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ERFUNDEN: the practice in a spotlight - the coat silhouette (from the back) turns around, the head mirror flashes (c14) =================
{
  const p = "erfunden";
  const [s, d] = S(p);
  scenes.push(scene(p, "Praxis im Spotlicht: Silhouette im Kittel dreht sich um", s, d, "",
    `${box("erfunden-ch", "erfunden-stk", 110, 1004, 360, 377, CHAIR(), "50% 100%")}
${box("erfunden-dn", "erfunden-stk", 548, 774, 250, 615, DENTF("erfunden-dn"), "50% 100%")}
${box("erfunden-fl", "", 626, 770, 100, 100, SPARK("#fff"), "50% 50%")}`,
    `      gsap.set("#erfunden-dn-fr", { opacity: 0 }); gsap.set("#erfunden-fl", { opacity: 0, scale: 0.2 });
${pop("#erfunden-ch", 0, 0.9, 0.22, 0, 14)}${pop("#erfunden-dn", 0.02, 0.9, 0.22, 0, 16)}
${loopKF("#erfunden-dn", "{ y: [0, -4, 0] }", 0.25, 0.5, 0.5)}
      // the turn: he squeezes to a line, switches from back to front and opens up again
      tl.to("#erfunden-dn", { scaleX: 0.04, duration: 0.14, ease: "power2.in" }, 0.75);
      tl.set("#erfunden-dn-bk", { opacity: 0 }, 0.89); tl.set("#erfunden-dn-fr", { opacity: 1 }, 0.89);
      tl.to("#erfunden-dn", { scaleX: 1, duration: 0.16, ease: "back.out(2)" }, 0.89);
      tl.fromTo("#erfunden-fl", { opacity: 0, scale: 0.2, rotation: 0 }, { keyframes: { opacity: [0, 1, 1, 0.8], scale: [0.2, 1.2, 0.9, 1] }, rotation: 90, duration: 0.4, ease: "none", immediateRender: false }, 1.05);
${loopKF("#erfunden-fl", "{ scale: [1, 0.8, 1], rotation: [90, 135, 180] }", 1.45, f2(d - 1.55), 0.2)}
${loopKF("#erfunden-ch", "{ rotation: [0, -1, 0] }", 0.3, f2(d - 0.4), 0.6)}`));
}

// ================= POINTE: the big friendly tooth winks, golden rays, stars (c15) =================
{
  const p = "pointe";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pointe: grosse Zahn-Figur zwinkert, Strahlen, Sterne", s, d, "",
    `${box("pointe-gr", "", 230, 660, 620, 620, GLOWR(310, YEL, "pointe-gg"))}
${box("pointe-to", "pointe-stk", 320, 730, 440, 499, TOOTHF("pointe-to"), "50% 100%")}
${[[200, 790], [880, 830], [880, 1230], [200, 1220]].map(([x, y], i) => box(`pointe-st${i}`, "pointe-stk", x - 40, y - 40, 80, 80, STAR(i % 2 ? "#fff" : YEL))).join("\n")}`,
    `      gsap.set("#pointe-gr", { transformOrigin: "50% 50%" }); gsap.set("#pointe-gg", { svgOrigin: "310 310" });
${toothSet("pointe-to")}
${pop("#pointe-to", 0, 0.75, 0.26, 0, 30)}
      tl.fromTo("#pointe-gr", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#pointe-gg", { rotation: 45, duration: ${f2(d - 0.1)}, ease: "none" }, 0);
      // the wink (one eye only) and a wave
      tl.to("#pointe-to-ey1", { keyframes: { scaleY: [1, 0.08, 0.08, 1] }, duration: 0.45, ease: "none" }, 0.5);
      tl.to("#pointe-to-mo", { keyframes: { scaleX: [1, 1.12, 1] }, duration: 0.45, ease: "none" }, 0.5);
${loopKF("#pointe-to-aL", "{ rotation: [0, -26, 0, 16, 0] }", 0.3, f2(d - 0.4), 0.6)}
${loopKF("#pointe-to", "{ y: [0, -16, 0] }", 0.3, f2(d - 0.4), 0.55)}
${[0, 1, 2, 3].map((i) => `      tl.fromTo("#pointe-st${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, ${f2(0.1 + i * 0.1)});
${loopKF(`#pointe-st${i}`, "{ rotation: [0, 30, 0, -30, 0], scale: [1, 0.8, 1, 0.8, 1] }", f2(0.35 + i * 0.1), f2(d - 0.45 - i * 0.1), 0.7)}`).join("\n")}`));
}

// ================= FRAGE: a sweets selection (cotton candy, lollipop, ice cream, bonbons); at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = HOOKIDS(hp);
  const own = ["#frage-cd", "#frage-lo", "#frage-ic", "#frage-b0", "#frage-b1", "#frage-b2", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Nasch-Auswahl: Zuckerwatte, Lolli, Eis, Bonbons; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-cd", "frage-stk", 116, 824, 250, 338, CANDY("frage-cd"), "50% 100%")}
${box("frage-lo", "frage-stk", 406, 806, 180, 360, LOLLI("frage-lo"), "50% 100%")}
${box("frage-ic", "frage-stk", 628, 800, 210, 382, ICE("frage-ic"), "50% 100%")}
${box("frage-b0", "frage-stk", 160, 1230, 200, 110, BONBON(YEL, ORANGE), "50% 50%")}
${box("frage-b1", "frage-stk", 420, 1236, 190, 105, BONBON(PURP, PURPD), "50% 50%")}
${box("frage-b2", "frage-stk", 640, 1200, 180, 99, BONBON(GREEN, GREEND), "50% 50%")}
${SPARKS(p, [[600, 760], [940, 1100]], 40)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
${pop("#frage-cd", 0, 0.8, 0.24, 0, 24)}${pop("#frage-lo", 0.04, 0.8, 0.24, 0, 24)}${pop("#frage-ic", 0.08, 0.8, 0.24, 0, 24)}
${[0, 1, 2].map((i) => pop(`#frage-b${i}`, f2(0.15 + i * 0.07), 0.5, 0.24, i % 2 ? 30 : -30, 0)).join("")}
${loopKF("#frage-cd", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
${loopKF("#frage-lo", "{ rotation: [0, -4, 0, 4, 0] }", 0.3, f2(LOOP - 0.4), 0.9)}
${loopKF("#frage-ic", "{ y: [0, -12, 0] }", 0.3, f2(LOOP - 0.4), 0.6)}
${[0, 1, 2].map((i) => loopKF(`#frage-b${i}`, `{ rotation: [0, ${i % 2 ? 10 : -10}, 0] }`, 0.4, f2(LOOP - 0.5), 0.7 + i * 0.08)).join("\n")}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the sweets shrink with the text in the last 3 frames; in the loop frame the hook picture replaces them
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
const HOOKW = ["#1897", "/", "Ein", "*ZAHNARZT", "/", "baute", "die", "/", "Zuckerwatte-", "/", "Maschine?!"];
// "at": optional start offsets (s) of the words after the caption's first-word time
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["USA,", "Nashville.", "/", "Zahnarzt", "/", "*{88}WILLIAM~MORRISON."] },
  { id: "c03", words: ["Er", "verbündet", "sich", "/", "mit", "einem", "/", "*KONDITOR."] },
  { id: "c04", words: ["Gemeinsam", "/", "bauen", "sie", "eine", "/", "*MASCHINE."] },
  { id: "c05", words: ["Zucker", "rein,", "/", "*ERHITZEN\u00A0…"] },
  { id: "c06", words: ["…\u00A0und", "schnell", "/", "*SCHLEUDERN!"] },
  { id: "c07", words: ["Heraus", "kommen", "feine", "/", "*{120}ZUCKERFÄDEN!"] },
  { id: "c08", words: ["Dann:", "*PATENT!"] },
  { id: "c09", words: ["#1904", "/", "Weltausstellung", "in", "/", "*ST.~LOUIS."] },
  { id: "c10", words: ["Name:", "/", "*{126}„FAIRY~FLOSS“", "/", "–", "Feen-Faden!"] },
  { id: "c11", words: ["Eine", "Schachtel", "/", "kostet", "*25~CENT."] },
  { id: "c12", words: ["Das", "ist", "die", "Hälfte", "/", "vom", "*EINTRITT!"] },
  { id: "c13", words: ["Trotzdem", "/", "verkaufen", "sie", "/", "über", "*68.000!"] },
  { id: "c14", words: ["{72}Und", "{72}das", "{72}alles", "{72}dank", "/", "{72}ausgerechnet", "{72}einem\u00A0…"] },
  { id: "c15", words: ["!ZAHNARZT!"], shake: "y" },
  { id: "c16", words: ["Was", "naschst", "*DU", "/", "am", "liebsten?"], fadeEnd: true },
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
const PT = +(process.env.PT || 176); // punchline size: the largest type in the film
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
// H deep night blue with a soft pink glow, faint stars, soft candy-coloured hills low (hook, loop); P the practice (mint wall, wooden
// wainscot from y 1090, long floor boards); K the confectioner's shop (rose wall, a shop counter low, floor boards); W the workshop (dark
// teal wall, tools hanging low on the wall, floor boards); M warm orange glow (heat); F violet glow (threads); Z the workshop with a pink
// glow; A navy with golden rays (patent); E the fair (blue sky, sun, clouds, sandy paths and lawns); B lilac glow; C green glow; T deep
// teal; V fair at dusk with a string of lights; D the practice in a spotlight; Q magenta rays (punchline); N sweet plum with confetti.
// Floors are boards, sand or lawn, never a checkerboard. =================
{
  const R = mulberry32(4545);
  const starsAt = (n, y0, y1) => Array.from({ length: n }, () => { const x = 30 + R() * 1020, y = y0 + R() * (y1 - y0), r = 2 + R() * 3; return `<path d="${circ(x, y, r)}" fill="#fff" opacity="${(0.35 + R() * 0.5).toFixed(2)}"/>`; }).join("");
  const rays = (op, cy = 1900, col = "#fff") => Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return `<path d="M540 ${cy} L${f1(540 + 1500 * Math.cos(a))} ${f1(cy + 1500 * Math.sin(a))} L${f1(540 + 1500 * Math.cos(a + 0.05))} ${f1(cy + 1500 * Math.sin(a + 0.05))} Z" fill="${col}" opacity="${op}"/>`; }).join("");
  const SEAMS = [210, 780, 450, 940, 330, 660, 140, 560, 880];
  const planks = (y0, base, seam, h = 64) => `<path d="M0 ${y0} H1080 V1920 H0 Z" fill="${base}"/>` + Array.from({ length: Math.ceil((1920 - y0) / h) }, (_, r) => { const y = y0 + r * h;
    return `<path d="M0 ${y} H1080" stroke="${seam}" stroke-width="6"/><path d="M${SEAMS[r % SEAMS.length]} ${y} V${y + h}" stroke="${seam}" stroke-width="5"/><path d="M40 ${y + h * 0.5} H${SEAMS[r % SEAMS.length] - 40}" stroke="${seam}" stroke-width="2" opacity=".35"/>`; }).join("");
  const wainscot = (y0, y1, base, panel, edge) => `<path d="M0 ${y0} H1080 V${y1} H0 Z" fill="${base}"/><path d="M0 ${y0} H1080" stroke="${edge}" stroke-width="14"/>` +
    Array.from({ length: 5 }, (_, i) => `<path d="${rr(30 + i * 210, y0 + 40, 180, y1 - y0 - 80, 8)}" fill="${panel}" stroke="${edge}" stroke-width="5"/>`).join("");
  const hills = `<path d="M0 1450 Q270 1390 540 1440 Q810 1490 1080 1420 V1920 H0 Z" fill="#3A2A6A"/><path d="M0 1560 Q300 1500 600 1560 Q850 1610 1080 1540 V1920 H0 Z" fill="#2A1E52"/>`;
  const cloudsky = (x, y, s) => `<path d="M${x} ${y} q${20 * s} ${-34 * s} ${50 * s} ${-18 * s} q${24 * s} ${-36 * s} ${62 * s} ${-10 * s} q${40 * s} ${-6 * s} ${36 * s} ${28 * s} Z" fill="#fff" opacity=".85"/>`;
  const tool = (x, y, kind, col) => kind === "saw" ? `<path d="M${x} ${y} H${x + 130} L${x + 120} ${y + 46} H${x + 10} Z M${x - 40} ${y + 6} H${x} V${y + 34} H${x - 40} Z" fill="${col}"/>`
    : kind === "ham" ? `<path d="M${x} ${y} H${x + 70} V${y + 30} H${x} Z M${x + 28} ${y + 30} H${x + 42} V${y + 150} H${x + 28} Z" fill="${col}"/>`
    : `<path d="M${x + 14} ${y} H${x + 30} V${y + 130} H${x + 14} Z M${x} ${y - 30} Q${x + 22} ${y - 60} ${x + 44} ${y - 30} L${x + 34} ${y} H${x + 10} Z" fill="${col}"/>`;
  const lights = (y) => `<path d="M-10 ${y} Q270 ${y + 70} 540 ${y} Q810 ${y + 70} 1090 ${y}" fill="none" stroke="#2A2050" stroke-width="5"/>` + Array.from({ length: 13 }, (_, i) => { const x = 20 + i * 80, t = (x % 540) / 540, yy = y + 4 * 35 * t * (1 - t) * 1; return `<path d="${circ(x, yy + 12, 11)}" fill="${["#FFE27A", "#FF9AC8", "#9AE6FF"][i % 3]}"/>`; }).join("");
  const confetti = Array.from({ length: 40 }, () => { const x = R() * 1080, y = 1000 + R() * 900; return `<path d="${rr(f1(x), f1(y), 14, 8, 3)}" fill="${["#FFD23F", "#FF8CC6", "#5BC8FF", "#3FD17A"][Math.floor(R() * 4)]}" opacity=".55" transform="rotate(${Math.round(R() * 180)} ${f1(x)} ${f1(y)})"/>`; }).join("");
  const looks = {
    h: [`radial-gradient(ellipse 70% 50% at 50% 60%, #4A2E7A 0%, #241E58 55%, #0E1530 100%)`, `${rays(0.05)}${starsAt(16, 30, 240)}${hills}`],
    p: [`linear-gradient(180deg, #CDEBDD 0%, #B4DCC8 100%)`, `${wainscot(1090, 1400, "#8A5A3A", "#9E6A46", "#5E3A20")}${planks(1400, "#C98E5A", "#9A6236", 66)}`],
    k: [`linear-gradient(180deg, #F6C2D6 0%, #EFA6C2 100%)`, `<path d="M0 1240 H1080 V1400 H0 Z" fill="#E8D2B0"/><path d="M0 1240 H1080" stroke="#B8946A" stroke-width="12"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${90 + i * 180} 1270 V1380" stroke="#C8A880" stroke-width="6"/>`).join("")}${planks(1400, "#B5654A", "#86432E", 66)}`],
    w: [`linear-gradient(180deg, #2E5A5C 0%, #22464A 100%)`, `${tool(110, 1080, "saw", "#1A3436")}${tool(880, 1060, "ham", "#1A3436")}${tool(960, 1100, "scr", "#1A3436")}${planks(1400, "#8A6440", "#5E4024", 66)}`],
    m: [`radial-gradient(ellipse 70% 50% at 50% 58%, #9A4A26 0%, #5E2A16 60%, #32140C 100%)`, `${rays(0.06, 1100, "#FFC84A")}`],
    f: [`radial-gradient(ellipse 70% 50% at 50% 58%, #7A3A9A 0%, #4E2470 60%, #2A1444 100%)`, `${rays(0.06, 1100)}`],
    z: [`radial-gradient(ellipse 60% 34% at 50% 52%, #7A5A8A 0%, #3A5A66 60%, #22464A 100%)`, `${tool(110, 1080, "saw", "#1A3436")}${tool(880, 1060, "ham", "#1A3436")}${planks(1400, "#8A6440", "#5E4024", 66)}`],
    a: [`radial-gradient(ellipse 70% 50% at 50% 50%, #2E3E8A 0%, #1E2A66 60%, #121A44 100%)`, `${rays(0.07, 950, "#FFE08A")}`],
    e: [`linear-gradient(180deg, #3E9AE0 0%, #6AB8EC 55%, #B4E0F6 100%)`, `<path d="${circ(980, 140, 80)}" fill="#FFE27A" opacity=".9"/>${cloudsky(80, 1000, 1.6)}${cloudsky(860, 1040, 1.2)}<path d="M0 1380 H1080 V1920 H0 Z" fill="#7CC46A"/><path d="M0 1400 Q540 1360 1080 1400 V1920 H0 Z" fill="#E8D2A0"/><path d="M380 1920 L470 1420 H610 L700 1920 Z" fill="#D8BE88"/>`],
    b: [`radial-gradient(ellipse 70% 50% at 50% 55%, #7A5AC0 0%, #4E3A8E 60%, #2A1E5A 100%)`, `${rays(0.05, 1000)}${starsAt(10, 30, 230)}`],
    c: [`radial-gradient(ellipse 70% 50% at 50% 55%, #2E8A60 0%, #1C5A40 60%, #0E3424 100%)`, `${rays(0.06, 1000, "#FFE08A")}`],
    t: [`radial-gradient(ellipse 70% 50% at 50% 55%, #1E6E8E 0%, #144A66 60%, #0A2A3E 100%)`, `${rays(0.05, 1000)}`],
    v: [`linear-gradient(180deg, #3A3A8A 0%, #8A5AA0 50%, #F0A070 100%)`, `${starsAt(8, 30, 220)}${lights(730)}<path d="M0 1400 Q540 1370 1080 1400 V1920 H0 Z" fill="#D8B888"/>`],
    d: [`radial-gradient(ellipse 45% 55% at 62% 62%, #CDEBDD 0%, #6A8A7E 55%, #1E2A2A 100%)`, `${wainscot(1090, 1400, "#4A3020", "#5A3A26", "#2E1A0E")}${planks(1400, "#6A4A30", "#40281A", 66)}<path d="M640 -20 L360 1460 H930 Z" fill="#FFF6D0" opacity=".14"/>`],
    q: [`radial-gradient(ellipse 70% 50% at 50% 55%, #9A2A7A 0%, #641A5A 60%, #3A103A 100%)`, `${rays(0.08, 1000)}`],
    n: [`radial-gradient(ellipse 70% 50% at 50% 55%, #8A3A7A 0%, #5A2458 60%, #34143A 100%)`, `${confetti}`],
  };
  // the look of each scene (by first caption): the base layer is H
  const sw = [["p", "c02", "c03"], ["k", "c03", "c04"], ["w", "c04", "c05"], ["m", "c05", "c06"], ["f", "c06", "c07"], ["z", "c07", "c08"], ["a", "c08", "c09"],
    ["e", "c09", "c10"], ["b", "c10", "c11"], ["c", "c11", "c12"], ["t", "c12", "c13"], ["v", "c13", "c14"], ["d", "c14", "c15"], ["q", "c15", "c16"], ["n", "c16", "c17"]];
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
// ---------- Klotz gag (Folge 45): from "ZUCKERFÄDEN!" he holds a cotton candy on a stick in his LEFT hand (beside his body, never over
// his eyes; it grows with the machine's cloud); at the punchline his RIGHT hand gets a tiny toothbrush and he looks caught; before the
// loop both fly up behind his head and fall down BEHIND his body out of the picture (clip box ending inside his body, above his feet).
// While a prop is in a hand that arm is locked at one angle, and the prop is drawn with a copy of that hand on top (the hand grips it).
const U = 260 / 300; // body svg units -> px inside his 260 x 286 box
const PIV = { R: [252, 190], L: [48, 190] };
const CC_T = C.c07[0];                // "ZUCKERFÄDEN!": the left arm goes up/out, the cotton candy appears in the hand
const BR_T = C.c15[0];                // punchline: the right arm goes out, a tiny toothbrush appears in the hand
const DROP_T = f2(C.c16[0] + 1.3);    // before the loop: both hop up beside him and fall behind his body
const SOFT_T = f2(LOOPK - 0.5);       // his face eases into the frame-0 amazed look
const AL = 40, AR = -30;              // locked arm angles while holding
const ARMLOCK = { L: [[CC_T, f2(DROP_T + 0.3)]], R: [[BR_T, f2(DROP_T + 0.3)]] };
const moods = [
  [C.c02[0], "look"], [C.c03[0], "happy"], [C.c04[0], "impressed"], [C.c05[0], "curious"], [C.c06[0], "wow"], [C.c07[0], "yum"], [C.c08[0], "wow"],
  [C.c09[0], "impressed"], [C.c10[0], "happy"], [C.c11[0], "surprised"], [C.c12[0], "worried"], [C.c13[0], "wow"], [C.c14[0], "curious"],
  [C.c15[0], "caught"], [C.c16[0], "curious"], [DROP_T, "down"], [f2(DROP_T + 0.5), "surprised"], [SOFT_T, "shock"], [LOOPK, "shock"],
];
const dirOf = (a) => { const r = (a * Math.PI) / 180; return [-Math.sin(r), Math.cos(r)]; };
const handAt = (side, a) => { const [px, py] = PIV[side], [dx, dy] = dirOf(a); return [f1(px + 80 * dx), f1(py + 80 * dy)]; };
const HL = handAt("L", AL), HR = handAt("R", AR);
// prop boxes in body units: [left, top, width, height]
const CCB = [-86, 24, 132, 256], TBB = [262, 96, 60, 190];
const EXEMPT = { "k-cc": [[f2(CC_T + 0.2), DROP_T]], "k-ccb": [[DROP_T, f2(DROP_T + 0.9)]], "k-tb": [[f2(BR_T + 0.2), DROP_T]], "k-tbb": [[DROP_T, f2(DROP_T + 0.9)]] };
const CCL = [HL[0] - CCB[0], HL[1] - CCB[1]], TBL = [HR[0] - TBB[0], HR[1] - TBB[1]]; // the hand in prop-local units
const STICKTOP = [CCL[0] - 9, 118];
const CCSVG = (id) => `<svg viewBox="0 0 ${CCB[2]} ${CCB[3]}" width="100%" height="100%" overflow="visible">${outl(`M${CCL[0]} ${CCL[1] + 14} L${STICKTOP[0]} ${STICKTOP[1]}`, "#F4F0E6", 9, 6)}
  <g id="${id}-c">${fluff(id, [[66, 64, 40], [38, 86, 30], [96, 86, 30], [66, 102, 34], [50, 46, 22], [84, 44, 22]], { ow: 9 })}</g></svg>`;
const TBSVG = () => `<svg viewBox="0 0 ${TBB[2]} ${TBB[3]}" width="100%" height="100%" overflow="visible"><path d="${rr(TBL[0] - 7, 44, 14, TBL[1] - 30, 7)}" fill="${BLUE}" stroke="${K}" stroke-width="4"/>
  <path d="${rr(TBL[0] - 8, 10, 16, 44, 7)}" fill="${BLUE}" stroke="${K}" stroke-width="4"/><path d="${rr(TBL[0] - 26, 12, 20, 38, 4)}" fill="#fff" stroke="${K}" stroke-width="3"/>
  <path d="M${TBL[0] - 24} 22 H${TBL[0] - 8} M${TBL[0] - 24} 31 H${TBL[0] - 8} M${TBL[0] - 24} 40 H${TBL[0] - 8}" stroke="${BLUE}" stroke-width="3"/><path d="M${TBL[0] - 2} 70 V${TBL[1] - 30}" stroke="#9AE0FF" stroke-width="4" stroke-linecap="round"/></svg>`;
const HANDSVG = (b, h) => `<svg viewBox="0 0 ${b[2]} ${b[3]}" width="100%" height="100%" overflow="visible"><circle cx="${h[0]}" cy="${h[1]}" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></svg>`;
const pbox = (id, b, svg, cls = "k-prop", dl = 0, dt = 0) => `<div id="${id}" class="${cls}" style="left:${f1(b[0] * U - dl)}px;top:${f1(b[1] * U - dt)}px;width:${f1(b[2] * U)}px;height:${f1(b[3] * U)}px;">${svg}</div>`;
// flight paths of the prop centres (offsets in body units -> px): a short hop up beside him, then down along his sides behind his body (cut at its bottom edge)
const px2 = ([x, y]) => [f1(x * U), f1(y * U)];
const CCP = [[0, 0], [34, -80], [62, 420]], TBP = [[0, 0], [-24, -100], [-44, 380]];
let gag = `      // (${CC_T}) ZUCKERFÄDEN!: the left arm goes up/out to ${AL} deg; at ${f2(CC_T + 0.2)} the cotton candy is in the hand (hand copy on the stick)
      tl.to("#k-armL", { rotation: ${AL}, duration: 0.2, ease: "power2.out" }, ${CC_T});
      tl.set(["#k-cc", "#k-cch"], { opacity: 1 }, ${f2(CC_T + 0.2)});
      tl.fromTo("#k-cc-c", { scale: 0.3 }, { scale: 0.55, duration: 0.2, ease: "back.out(2)", immediateRender: false }, ${f2(CC_T + 0.2)});
      // it grows with the machine's cloud
      tl.to("#k-cc-c", { scale: 1, duration: 1.1, ease: "power2.out" }, ${f2(CC_T + 0.4)});
      tl.to("#k-cc", { keyframes: { rotation: [0, -4, 0, 4, 0] }, duration: 1.2, ease: "none", repeat: ${Math.floor((DROP_T - CC_T - 1.7) / 1.2) - 1} }, ${f2(CC_T + 1.5)});
      // (${BR_T}) punchline: the right arm goes out to ${AR} deg; at ${f2(BR_T + 0.2)} the toothbrush is in the hand
      tl.to("#k-armR", { rotation: ${AR}, duration: 0.2, ease: "power2.out" }, ${BR_T});
      tl.set(["#k-tb", "#k-tbh"], { opacity: 1 }, ${f2(BR_T + 0.2)});
      tl.fromTo("#k-tb", { scale: 0.4 }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, ${f2(BR_T + 0.2)});
      tl.to("#k-tb", { keyframes: { rotation: [0, -8, 0, 8, 0] }, duration: 0.5, ease: "none", repeat: 1 }, ${f2(BR_T + 0.5)});
      // (${DROP_T}) he flings both away: the back copies (behind his body, in the clip box) hop up beside him and drop behind his body
      tl.set(["#k-cc", "#k-cch", "#k-tb", "#k-tbh"], { opacity: 0 }, ${DROP_T});
      tl.set("#k-ccb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T}); tl.set("#k-tbb", { opacity: 1, x: 0, y: 0, rotation: 0 }, ${DROP_T});
${[["k-ccb", CCP, -12], ["k-tbb", TBP, 10]].map(([id, P, r]) => `      tl.to("#${id}", { x: ${px2(P[1])[0]}, y: ${px2(P[1])[1]}, rotation: ${r / 2}, duration: 0.24, ease: "power2.out" }, ${DROP_T});
      tl.to("#${id}", { x: ${px2(P[2])[0]}, y: ${px2(P[2])[1]}, rotation: ${r}, duration: 0.56, ease: "power2.in" }, ${f2(DROP_T + 0.24)});`).join("\n")}
      tl.set(["#k-ccb", "#k-tbb"], { opacity: 0 }, ${f2(DROP_T + 0.82)});
      tl.to("#k-armL", { rotation: 75, duration: 0.15, ease: "power2.out" }, ${DROP_T}); tl.to("#k-armR", { rotation: -50, duration: 0.15, ease: "power2.out" }, ${DROP_T});
`;
export const KLOTZ_INFO = { CC_T, BR_T, DROP_T, SOFT_T, LOOPK, PLATE_TIMES: [], EXEMPT };
const p0 = M.shock;
const PROPIDS = `"#k-cc", "#k-cch", "#k-ccb", "#k-tb", "#k-tbh", "#k-tbb"`;
let kJs = `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" }); gsap.set("#k-fing", { opacity: 0 });
      gsap.set(["#k-cc", "#k-ccb"], { transformOrigin: "${f1((CCL[0] / CCB[2]) * 100)}% ${f1((CCL[1] / CCB[3]) * 100)}%" });
      gsap.set(["#k-tb", "#k-tbb"], { transformOrigin: "${f1((TBL[0] / TBB[2]) * 100)}% ${f1((TBL[1] / TBB[3]) * 100)}%" });
      gsap.set("#k-cc-c", { svgOrigin: "${STICKTOP[0]} ${STICKTOP[1]}" }); gsap.set("#k-ccb-c", { svgOrigin: "${STICKTOP[0]} ${STICKTOP[1]}" });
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
      gsap.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-cc-c", { scale: 0.3 });
      // idle bob: an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 62)}, ease: "sine.inOut", yoyo: true, repeat: 61 }, 0);
      // hook: amazed jump, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -22, 0, -10, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
      tl.set("#k-sweat", { y: 0, scale: 0 }, 1.85);
      // caught with the toothbrush: a little jump
      tl.to("#k-sq", { keyframes: { y: [0, -18, 0, -6, 0] }, duration: 0.5, ease: "none" }, ${f2(BR_T + 0.2)});
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK && t !== BR_T) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), m === "shock" && t === SOFT_T ? 0.3 : 0.22);
}
kJs += gag + `      // loop (${LOOPK}): no props, frame-0 amazed pose (the face already eased there from ${SOFT_T}); this frame only pins it
      tl.set([${PROPIDS}], { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, ${LOOPK}); tl.set("#k-fing", { opacity: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, x: 0, y: 0, rotation: 0 }, ${LOOPK}); tl.set("#k-body", { scale: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }, ${LOOPK});
`;
const klotzSvg = fs.readFileSync(new URL("./klotz-body.svg", import.meta.url), "utf8");
// the back copies sit BEHIND his body in a clip box whose bottom edge is inside his body (y 226, above his feet): when they fall behind
// him they never show below or in front of his feet
const CLIPB = { l: -200, t: -400, w: f1(200 + 340 * U), h: f1(400 + 226 * U) };
const backProps = `      <div id="k-mclip" style="position:absolute;left:${CLIPB.l}px;top:${CLIPB.t}px;width:${CLIPB.w}px;height:${CLIPB.h}px;overflow:hidden;">
        ${pbox("k-ccb", CCB, CCSVG("k-ccb"), "k-prop", CLIPB.l, CLIPB.t)}${pbox("k-tbb", TBB, TBSVG(), "k-prop", CLIPB.l, CLIPB.t)}
      </div>`;
const frontProps = `      ${pbox("k-cc", CCB, CCSVG("k-cc"))}${pbox("k-tb", TBB, TBSVG())}
      ${pbox("k-cch", CCB, HANDSVG(CCB, CCL), "k-hand")}${pbox("k-tbh", TBB, HANDSVG(TBB, TBL), "k-hand")}`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz at his usual place: x 700-960, y 1480-1766. The props are inside his squash layer (they move with him): the back copies
       BEHIND his body, the cotton candy and the toothbrush in front with a copy of the gripping hand on top. */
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
const PUNCH_T = c("c15");
const sfx = [
  [0.0, "pop1", 0.2], [0.12, "fluff", 0.12], [0.3, "boing", 0.1], [0.7, "twinkle", 0.07], [1.1, "giggle", 0.06], [1.95, "sparkle", 0.06],
  [c("c02") - 0.05, "whoosh1", 0.2], [c("c02"), "pop2", 0.16], [c("c02") + 0.1, "step", 0.08], [c("c02") + 0.3, "ding", 0.06], [c("c02") + 0.55, "hmm", 0.07], [c("c02") + 1.3, "blip", 0.06],
  [c("c03") - 0.05, "whoosh2", 0.18], [c("c03"), "pop1", 0.12], [c("c03") + 0.45, "clap", 0.12], [c("c03") + 0.6, "clap", 0.06], [c("c03") + 0.75, "clap", 0.05], [c("c03") + 0.5, "chime", 0.06], [c("c03") + 1.3, "sparkle", 0.05],
  [c("c04") - 0.05, "whoosh1", 0.18], [c("c04"), "clank", 0.1], [c("c04") + 0.38, "fall", 0.06], [c("c04") + 0.6, "clank", 0.12], [c("c04") + 0.8, "slide", 0.08], [c("c04") + 1.05, "knock", 0.1], [c("c04") + 1.2, "hum", 0.08], [c("c04") + 1.4, "knock", 0.08], [c("c04") + 1.78, "knock", 0.08],
  [c("c05") - 0.05, "whoosh2", 0.18], [c("c05"), "pop2", 0.1], [c("c05") + 0.1, "pour", 0.1], [c("c05") + 0.25, "sizzle", 0.1], [c("c05") + 0.5, "rise", 0.06], [c("c05") + 1.0, "sizzle", 0.08],
  [c("c06") - 0.05, "whoosh1", 0.18], [c("c06"), "whirr", 0.14], [c("c06") + 0.1, "zap", 0.05], [c("c06") + 0.3, "whoosh2", 0.08], [c("c06") + 0.8, "whoosh1", 0.06], [c("c06") + 1.3, "whoosh2", 0.06],
  [c("c07") - 0.05, "whoosh2", 0.18], [c("c07"), "whirr", 0.08], [c("c07") + 0.1, "fluff", 0.14], [c("c07") + 0.3, "grow", 0.08], [c("c07") + 0.5, "fluff", 0.1], [c("c07") + 1.0, "sparkle", 0.07], [c("c07") + 1.4, "fluff", 0.07],
  [c("c08") - 0.05, "whoosh1", 0.18], [c("c08"), "paper", 0.12], [c("c08") + 0.12, "pop2", 0.1], [c("c08") + 0.62, "stamp", 0.16], [c("c08") + 0.7, "tada", 0.1],
  [c("c09") - 0.05, "whoosh2", 0.18], [c("c09"), "fanfare", 0.1], [c("c09") + 0.1, "cheer", 0.14], [c("c09") + 0.9, "grumble", 0.08], [c("c09") + 1.5, "cheer", 0.08],
  [c("c10") - 0.05, "whoosh1", 0.18], [c("c10"), "pop1", 0.12], [c("c10") + 0.12, "box", 0.1], [c("c10") + 0.2, "chime", 0.08], [c("c10") + 0.6, "twinkle", 0.07], [c("c10") + 1.2, "sparkle", 0.06],
  [c("c11") - 0.05, "whoosh2", 0.18], [c("c11"), "pop2", 0.12], [c("c11") + 0.15, "pop1", 0.08], [c("c11") + 0.42, "coin", 0.12], [c("c11") + 0.6, "coin", 0.1], [c("c11") + 1.1, "coins", 0.1],
  [c("c12") - 0.05, "whoosh1", 0.18], [c("c12"), "paper", 0.1], ...[0, 1, 2].map((i) => [c("c12") + 0.3 + i * 0.26, "snip", 0.14]), [c("c12") + 1.12, "paper", 0.12], [c("c12") + 1.15, "boing", 0.07], [c("c12") + 1.8, "hmm", 0.07],
  [c("c13") - 0.05, "whoosh2", 0.18], ...Array.from({ length: 10 }, (_, i) => [c("c13") + 0.15 + i * 0.12, i % 2 ? "blip" : "pop2", 0.06]), [c("c13") + 1.35, "ding", 0.1], [c("c13") + 1.4, "cheer", 0.12],
  [c("c14") - 0.05, "whoosh1", 0.14], [c("c14") + 0.1, "hmm", 0.08], [c("c14") + 0.75, "whoosh2", 0.08], [c("c14") + 1.05, "shine", 0.1],
  [c("c15") - 0.05, "whoosh2", 0.2], [c("c15") + 0.02, "impact", 0.14], [c("c15") + 0.1, "tada", 0.1], [BR_T + 0.2, "boing", 0.1], [c("c15") + 0.55, "twinkle", 0.1], [BR_T + 0.6, "brushy", 0.08], [c("c15") + 1.3, "giggle", 0.06],
  [c("c16") - 0.05, "whoosh1", 0.18], [c("c16"), "pop2", 0.14], [c("c16") + 0.15, "pop1", 0.08], [c("c16") + 0.4, "blip", 0.08], [c("c16") + 0.9, "hmm", 0.06],
  [DROP_T, "whoosh2", 0.12], [DROP_T + 0.3, "fall", 0.07], [DROP_T + 0.72, "plop", 0.06],
  [LOOPK - 0.15, "whoosh2", 0.2], [LOOPK, "pop1", 0.18], [LOOPK + 0.12, "fluff", 0.1],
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
