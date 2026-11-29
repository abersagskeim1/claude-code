// Generator for Folge 13 "Ein Hund als Buergermeister" (Staffel 2): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-12 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Folge-12 improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element with 0.08 em space, digit keywords with a 16 px outline.
// New in Folge 13: small river town. Own vector drawings: wooden veranda of a general store, four own cute flat dogs
// (mixed breed "Goofy", border collie "Lucy Lou", French bulldog "Wilbur", a pit bull on a poster) with sashes,
// three portrait frames with paws, river with a store and a town sign RABBIT HASH, town hall with a banner KEINE STADT,
// ballot box with paw posters, coin falling into the slot, coins flying to the house of the HISTORISCHER VEREIN,
// winner podium, flip counter UEBER 13.000 with ballots raining under it, Klotz poster with a counter "1" and a
// tumbleweed, big ballot with one tick, empty podium with a sash and a "?".
// Klotz gag: he runs for mayor himself (own poster KLOTZ), gets exactly one vote (his own), points at himself and at the
// end salutes the dog. Always on his usual spot; every prop is gone again at the loop, as in frame 0.
// All scene graphics stay in x 100-980 (Ken Burns 1.03 keeps them inside 80-1000) and in y 790-1370 (under the captions, above Klotz).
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

const K = "#0A0F22";
const YEL = "#FFD23F", RED = "#FF3B3B", CREAM = "#FFF1D6", ORANGE = "#FF7A1A", PINK = "#FF6F91";
const WOOD = "#B07A45", WOOD_D = "#6E4524", WOOD_L = "#D9A46A", GOLD = "#F2B705", METAL = "#9AA3C0", SKY = "#5BB2F0";
const GREEN = "#3E9E52", GREEN_D = "#28703A", WATER = "#2F86D6", WATER_L = "#8FD0FF", PAPER = "#FFF8E8", GLASS = "#BFE6FF";
const SASH = "#E0344A";

// ================= timing: one row per caption; cuts on whole tenths =================
// a caption with n words needs n x 0.35 s (min 1.1 s) fully readable + the word pop-in + the exit
const CD = [["c01", 2.2], ["c02", 2.8], ["c03", 2.8], ["c04", 2.4], ["c05", 2.4], ["c06", 2.4], ["c07", 2.8], ["c08", 2.0], ["c09", 2.4],
  ["c10", 2.8], ["c11", 2.0], ["c12", 2.4], ["c13", 1.6], ["c14", 2.4], ["c15", 2.8], ["c16", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c16[1];
const LAST = f2(DUR - 1 / 30);
// one scene per caption, except Lucy Lou: c09 + c10 are one picture (same scene, the sash starts to glitter)
const T = {
  hook: C.c01, gal: C.c02, ort: C.c03, stadt: C.c04, wahl: C.c05, muenze: C.c06, verein: C.c07, goofy: C.c08, lucy: [C.c09[0], C.c10[1]],
  wilbur: C.c11, zaehler: C.c12, plakat: C.c13, eine: C.c14, frage: [C.c15[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawings (own designs, flat vector) =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
// same, but the svg viewport clips (for waves that slide sideways)
const SVC = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%">${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const STAR = (cx, cy, r, fill = GOLD, sw = 4) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + f2(cx + Math.cos(a) * rr) + " " + f2(cy + Math.sin(a) * rr) + " "; } return `<path d="${d}Z" fill="${fill}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>`; };
// smooth wave: alternating crests/troughs joined by cubic curves with horizontal tangents (no corners)
const waveD = (x0, x1, y, A, L, close = 0) => {
  let d = `M${x0} ${f2(y - A)}`, cy = y - A, k = 0;
  for (let x = x0; x < x1 - 1e-6; x += L / 2, k++) { const ny = k % 2 ? y - A : y + A; d += ` C${f2(x + L / 4)} ${f2(cy)} ${f2(x + L / 4)} ${f2(ny)} ${f2(x + L / 2)} ${f2(ny)}`; cy = ny; }
  return close ? d + ` V${close} H${x0} Z` : d;
};
// a paw print (pad + four toes), centre (cx, cy), size s
const PAW = (cx, cy, s, fill = K) => `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M0 4 C-26 4 -34 30 -20 40 C-10 47 10 47 20 40 C34 30 26 4 0 4 Z" fill="${fill}"/><ellipse cx="-27" cy="-14" rx="9" ry="12" fill="${fill}" transform="rotate(-20 -27 -14)"/><ellipse cx="-10" cy="-27" rx="9" ry="12" fill="${fill}"/><ellipse cx="10" cy="-27" rx="9" ry="12" fill="${fill}"/><ellipse cx="27" cy="-14" rx="9" ry="12" fill="${fill}" transform="rotate(20 27 -14)"/></g>`;

// ---------- the four dogs (viewBox 300 x 360, sitting, front view): own cute flat figures ----------
// mutt "Goofy": brown with an eye patch, one floppy and one half-up ear, curly tail, hair tuft
// border collie "Lucy Lou": black with a white blaze, white muzzle and a scalloped white ruff, semi-erect ears, feathered tail
// French bulldog "Wilbur": fawn, huge rounded bat ears, flat dark mask, forehead wrinkles, stocky, stub tail
// pit bull (poster only): blue-grey, broad head, small rose ears, white stripe, wide smile
const DOGC = {
  mutt: { body: "#C8874A", dark: "#7A4A22", muz: "#F3D9B1", chest: "#F3D9B1" },
  collie: { body: "#2A2C36", dark: "#15161C", muz: "#FFFFFF", chest: "#FFFFFF" },
  frenchie: { body: "#E9C79B", dark: "#9A7352", muz: "#F7E3C4", chest: "#F7E3C4" },
  pit: { body: "#8C97AE", dark: "#5E6880", muz: "#F2F2F6", chest: "#F2F2F6" },
};
const ST = `stroke="${K}" stroke-width="7" stroke-linejoin="round"`;
const dogHead = (kind, p, o = {}) => {
  const c = DOGC[kind];
  const head = { mutt: `<ellipse cx="150" cy="134" rx="96" ry="84" fill="${c.body}" ${ST}/>`, collie: `<ellipse cx="150" cy="134" rx="90" ry="84" fill="${c.body}" ${ST}/>`,
    frenchie: `<ellipse cx="150" cy="140" rx="106" ry="86" fill="${c.body}" ${ST}/>`, pit: `<path d="M48 140 C48 70 100 46 150 46 C200 46 252 70 252 140 C252 196 210 224 150 224 C90 224 48 196 48 140 Z" fill="${c.body}" ${ST}/>` }[kind];
  const backEars = {
    mutt: `<path d="M210 78 C226 30 262 28 264 58 C266 82 250 98 236 104 Z" fill="${c.body}" ${ST}/><path d="M244 40 C258 44 266 58 262 72 C250 66 242 54 244 40 Z" fill="${c.dark}"/>`,
    collie: `<path d="M72 90 C56 50 70 22 94 28 C112 34 114 62 110 80 Z" fill="${c.body}" ${ST}/><path d="M228 90 C244 50 230 22 206 28 C188 34 186 62 190 80 Z" fill="${c.body}" ${ST}/><path d="M80 44 C86 30 100 28 106 40 C96 42 88 44 80 44 Z M220 44 C214 30 200 28 194 40 C204 42 212 44 220 44 Z" fill="#4A4D5C"/>`,
    frenchie: `<path d="M80 92 C40 66 30 14 58 4 C92 -8 122 40 124 70 Z" fill="${c.body}" ${ST}/><path d="M220 92 C260 66 270 14 242 4 C208 -8 178 40 176 70 Z" fill="${c.body}" ${ST}/><path d="M86 78 C60 60 54 26 66 20 C84 14 104 44 108 64 Z M214 78 C240 60 246 26 234 20 C216 14 196 44 192 64 Z" fill="#F4A6A6"/>`,
    pit: "",
  }[kind];
  const marks = {
    mutt: `<ellipse cx="190" cy="124" rx="34" ry="30" fill="${c.dark}"/><path d="M130 56 Q138 30 150 50 Q160 28 170 54" fill="none" stroke="${c.dark}" stroke-width="9" stroke-linecap="round"/>`,
    collie: `<path d="M136 54 Q150 46 164 54 C166 90 172 120 176 150 Q150 164 124 150 C128 120 134 90 136 54 Z" fill="#fff"/>`,
    frenchie: `<path d="M124 82 Q150 72 176 82 M132 98 Q150 90 168 98" fill="none" stroke="${c.dark}" stroke-width="5" stroke-linecap="round"/>`,
    pit: `<path d="M140 50 Q150 46 160 50 C162 80 164 110 166 140 Q150 148 134 140 C136 110 138 80 140 50 Z" fill="#fff"/>`,
  }[kind];
  const frontEars = {
    mutt: `<path d="M66 92 C30 96 24 168 50 196 C64 208 82 192 82 170 C84 140 88 108 66 92 Z" fill="${c.dark}" ${ST}/>`,
    collie: "", frenchie: "",
    pit: `<path d="M70 74 C54 56 72 36 96 46 C106 52 102 68 90 76 Z" fill="${c.dark}" ${ST}/><path d="M230 74 C246 56 228 36 204 46 C194 52 198 68 210 76 Z" fill="${c.dark}" ${ST}/>`,
  }[kind];
  const ex = kind === "frenchie" ? [108, 192, 20, 23] : [112, 188, 16, 19];
  const eyes = [ex[0], ex[1]].map((x) => `<ellipse cx="${x}" cy="128" rx="${ex[2]}" ry="${ex[3]}" fill="${K}"/><circle cx="${x + 5}" cy="${128 - ex[3] * 0.38}" r="${Math.round(ex[2] * 0.38)}" fill="#fff"/>`).join("");
  const muz = kind === "frenchie" ? `<ellipse cx="150" cy="180" rx="56" ry="36" fill="${c.muz}" ${ST}/><ellipse cx="150" cy="168" rx="38" ry="22" fill="#7A5A44"/>`
    : `<ellipse cx="150" cy="178" rx="${kind === "collie" ? 46 : 54}" ry="38" fill="${c.muz}" ${ST}/>`;
  const nose = `<path d="M130 158 Q150 148 170 158 Q168 176 150 180 Q132 176 130 158 Z" fill="${K}"/><ellipse cx="143" cy="158" rx="6" ry="3.5" fill="#fff" opacity=".7"/>`;
  const mouth = `<path d="M150 180 V190 M124 188 Q137 204 150 190 Q163 204 176 188" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
  const tongue = kind === "frenchie" ? "" : `<path d="M141 196 Q141 220 150 220 Q159 220 159 196 Z" fill="${PINK}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  const blush = `<ellipse cx="90" cy="170" rx="14" ry="8" fill="#FF8FA3" opacity=".55"/><ellipse cx="210" cy="170" rx="14" ry="8" fill="#FF8FA3" opacity=".55"/>`;
  const hat = o.hat ? `<g id="${p}-hat"><g transform="rotate(-10 150 50)"><path d="M114 56 V8 Q114 -2 124 -2 H176 Q186 -2 186 8 V56 Z" fill="#23252E" ${ST}/><rect x="114" y="34" width="72" height="14" fill="${SASH}"/><ellipse cx="150" cy="58" rx="62" ry="11" fill="#23252E" ${ST}/></g></g>` : "";
  return `<g id="${p}-hd">${backEars}${head}${marks}${frontEars}${eyes}${muz}${tongue}${nose}${mouth}${blush}${hat}</g>`;
};
const DOG = (kind, p, o = {}) => {
  const c = DOGC[kind];
  const tail = {
    mutt: `<path d="M212 304 C262 300 272 242 246 228 C232 222 222 236 234 244" fill="none" stroke="${K}" stroke-width="32" stroke-linecap="round"/><path d="M212 304 C262 300 272 242 246 228 C232 222 222 236 234 244" fill="none" stroke="${c.body}" stroke-width="18" stroke-linecap="round"/>`,
    collie: `<path d="M208 322 C270 322 286 264 262 234" fill="none" stroke="${K}" stroke-width="36" stroke-linecap="round"/><path d="M208 322 C270 322 286 264 262 234" fill="none" stroke="${c.body}" stroke-width="22" stroke-linecap="round"/><circle cx="263" cy="238" r="11" fill="#fff"/>`,
    frenchie: `<ellipse cx="226" cy="324" rx="18" ry="13" fill="${c.body}" ${ST}/>`,
    pit: `<path d="M210 324 C250 320 268 298 272 270" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M210 324 C250 320 268 298 272 270" fill="none" stroke="${c.body}" stroke-width="10" stroke-linecap="round"/>`,
  }[kind];
  const body = kind === "frenchie" ? `<path d="M68 352 C56 276 80 210 150 204 C220 210 244 276 232 352 Z" fill="${c.body}" ${ST}/>`
    : `<path d="M78 352 C66 280 84 212 150 206 C216 212 234 280 222 352 Z" fill="${c.body}" ${ST}/>`;
  const chest = kind === "collie" ? `<ellipse cx="150" cy="282" rx="46" ry="56" fill="#fff"/>` : `<ellipse cx="150" cy="282" rx="${kind === "pit" ? 30 : 40}" ry="50" fill="${c.chest}"/>`;
  const ruff = kind === "collie" ? `<path d="M88 206 Q100 252 120 230 Q134 266 150 238 Q166 266 180 230 Q200 252 212 206 Z" fill="#fff" ${ST}/>` : "";
  const legs = [110, 156].map((x) => `<rect x="${x}" y="284" width="34" height="68" rx="17" fill="${c.body}" ${ST}/><ellipse cx="${x + 17}" cy="348" rx="23" ry="12" fill="${c.muz}" ${ST}/>`).join("");
  const sash = o.sash ? `<g id="${p}-sa"><path d="M84 242 L106 216 L236 330 L212 354 Z" fill="${SASH}" ${ST}/><path d="M96 230 L224 342" stroke="${GOLD}" stroke-width="5"/><circle cx="162" cy="292" r="21" fill="${GOLD}" stroke="${K}" stroke-width="5"/>${STAR(162, 292, 13, YEL, 3)}</g>` : "";
  return SV(300, 360, `<g id="${p}-tl">${tail}</g>${body}${chest}${legs}${sash}${ruff}${dogHead(kind, p, o)}`);
};
// dog idle: tail wag + head tilt over d seconds from t0 (whole periods)
const dogIdle = (p, t0, d, tailOrigin, per0 = 0.5) => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      gsap.set("#${p}-tl", { svgOrigin: "${tailOrigin}" }); gsap.set("#${p}-hd", { svgOrigin: "150 214" });
      tl.fromTo("#${p}-tl", { rotation: 0 }, { keyframes: { rotation: [0, 12, 0, -10, 0] }, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}, immediateRender: false }, ${t0});
      tl.fromTo("#${p}-hd", { rotation: 0 }, { keyframes: { rotation: [0, 4, 0, -3, 0] }, duration: ${f2(per * 2)}, ease: "sine.inOut", repeat: ${Math.max(0, Math.round(n / 2) - 1)}, immediateRender: false }, ${t0});`; };
const TAILO = { mutt: "212 304", collie: "208 322", frenchie: "214 324", pit: "210 324" };

// ---------- scenery ----------
// general store veranda for the hook (viewBox 880 x 580): plank wall, shop window with jars, scalloped awning, posts, floor
const VERANDA = () => {
  let sc = "M0 40 H880 V96"; for (let i = 0; i < 11; i++) { const x = 880 - i * 80; sc += ` Q${x - 40} 150 ${x - 80} 96`; } sc += " Z";
  const jars = [[606, 280, RED], [660, 280, YEL], [714, 280, GREEN], [768, 280, SKY], [620, 372, ORANGE], [684, 372, "#C77DFF"], [748, 372, RED]];
  return SV(880, 580, `<rect x="10" y="80" width="860" height="420" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
  ${[140, 200, 260, 320, 380, 440].map((y) => `<path d="M14 ${y} H866" stroke="${WOOD_D}" stroke-width="5" opacity=".55"/>`).join("")}
  <rect x="580" y="190" width="230" height="250" rx="10" fill="${GLASS}" stroke="${K}" stroke-width="8"/><path d="M584 330 H806" stroke="${WOOD_D}" stroke-width="8"/>
  ${jars.map(([x, y, col]) => `<rect x="${x}" y="${y}" width="40" height="48" rx="10" fill="${col}" stroke="${K}" stroke-width="5"/><rect x="${x + 4}" y="${y - 8}" width="32" height="12" rx="4" fill="${METAL}" stroke="${K}" stroke-width="4"/>`).join("")}
  <path d="M600 210 L640 250 M740 210 L790 260" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/>
  <rect x="60" y="210" width="150" height="230" rx="10" fill="${WOOD_D}" stroke="${K}" stroke-width="8"/><circle cx="190" cy="330" r="9" fill="${GOLD}" stroke="${K}" stroke-width="4"/><rect x="82" y="232" width="106" height="80" rx="8" fill="${GLASS}" stroke="${K}" stroke-width="6"/>
  <path d="${sc}" fill="${RED}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[0, 2, 4, 6, 8, 10].map((i) => `<path d="M${880 - i * 80 - 80} 96 Q${880 - i * 80 - 40} 150 ${880 - i * 80} 96 V40 H${880 - i * 80 - 80} Z" fill="#fff" opacity=".9"/>`).join("")}
  <path d="${sc}" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <rect x="20" y="96" width="30" height="404" rx="6" fill="${WOOD_L}" stroke="${K}" stroke-width="7"/><rect x="830" y="96" width="30" height="404" rx="6" fill="${WOOD_L}" stroke="${K}" stroke-width="7"/>
  <path d="M0 492 H880 L866 572 H14 Z" fill="${WOOD_L}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[150, 300, 440, 580, 730].map((x) => `<path d="M${x} 496 L${x + (x - 440) * 0.06} 568" stroke="${WOOD}" stroke-width="5"/>`).join("")}`);
};
const BARREL = () => SV(150, 190, `<path d="M20 20 Q75 4 130 20 Q146 95 130 170 Q75 186 20 170 Q4 95 20 20 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M12 62 Q75 50 138 62 M10 130 Q75 142 140 130" fill="none" stroke="${METAL}" stroke-width="10"/><path d="M12 62 Q75 50 138 62 M10 130 Q75 142 140 130" fill="none" stroke="${K}" stroke-width="3"/>`);
// bunting with smooth sagging string (viewBox 880 x 90)
const BUNTING = () => { const pts = Array.from({ length: 9 }, (_, i) => { const x = 60 + i * 95, y = 16 + 36 * Math.sin((Math.PI * (x - 20)) / 840); return [x, y]; });
  return SV(880, 90, `<path d="M20 14 Q440 96 860 14" fill="none" stroke="${K}" stroke-width="5"/>${pts.map(([x, y], i) => `<path d="M${f2(x - 26)} ${f2(y - 4)} L${f2(x + 26)} ${f2(y - 4)} L${f2(x)} ${f2(y + 40)} Z" fill="${[RED, YEL, SKY, "#fff"][i % 4]}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join("")}`); };
// tear-off calendar (viewBox 520 x 560)
const CAL_BACK = () => SV(520, 560, `<rect x="20" y="40" width="480" height="500" rx="26" fill="#E6E9F5" stroke="${K}" stroke-width="10"/><rect x="20" y="40" width="480" height="120" rx="26" fill="${RED}" stroke="${K}" stroke-width="10"/><rect x="24" y="120" width="472" height="40" fill="${RED}"/>
  ${[110, 210, 310, 410].map((x) => `<rect x="${x - 12}" y="6" width="24" height="70" rx="12" fill="${METAL}" stroke="${K}" stroke-width="6"/>`).join("")}`);
const CAL_SHEET = (txt, lines = false) => SV(480, 380, `<rect x="0" y="0" width="480" height="380" fill="${PAPER}" stroke="${K}" stroke-width="8"/>${lines ? [90, 160, 230, 300].map((y) => `<rect x="70" y="${y}" width="340" height="18" rx="9" fill="#E3D7BE"/>`).join("") : ""}
  ${txt ? `<text x="240" y="250" text-anchor="middle" font-family="'Lilita One'" font-size="170" fill="${K}" letter-spacing="3">${txt}</text>` : ""}`);
// river (svg clips): water body with a smooth wavy top edge, light wave lines; group p-wv slides by one wavelength
const RIVER = (p, w, h, L = 160) => SVC(w, h, `<g id="${p}-wv"><path d="${waveD(0, w + L, 26, 10, L, h)}" fill="${WATER}"/><path d="${waveD(0, w + L, 26, 10, L)}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="${waveD(40, w + L, 70, 6, L)}" fill="none" stroke="${WATER_L}" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="${waveD(0, w + L, 110, 6, L)}" fill="none" stroke="${WATER_L}" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>`);
const riverMove = (p, d, L = 160, per = 1.2) => { const n = Math.max(1, Math.round(d / per)), pp = f2(d / n); return `      tl.fromTo("#${p}-wv", { x: 0 }, { x: ${-L}, duration: ${pp}, ease: "none", repeat: ${n - 1} }, 0);`; };
// small general store (viewBox 420 x 330)
const STORE = () => SV(420, 330, `<path d="M40 70 H120 Q130 30 160 30 H260 Q290 30 300 70 H380 V300 H40 Z" fill="${WOOD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[150, 200, 250].map((y) => `<path d="M44 ${y} H376" stroke="${WOOD_D}" stroke-width="5" opacity=".55"/>`).join("")}
  <rect x="150" y="44" width="120" height="40" rx="10" fill="${CREAM}" stroke="${K}" stroke-width="6"/>
  <path d="M28 104 H392 L374 140 H46 Z" fill="${RED}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${[80, 160, 240, 320].map((x) => `<path d="M${x} 106 L${x - 6} 138" stroke="#fff" stroke-width="18"/>`).join("")}<path d="M28 104 H392 L374 140 H46 Z" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <rect x="180" y="180" width="62" height="120" rx="6" fill="${WOOD_D}" stroke="${K}" stroke-width="6"/><circle cx="230" cy="244" r="6" fill="${GOLD}"/>
  <rect x="70" y="172" width="80" height="70" rx="6" fill="${GLASS}" stroke="${K}" stroke-width="6"/><rect x="272" y="172" width="80" height="70" rx="6" fill="${GLASS}" stroke="${K}" stroke-width="6"/>
  <path d="M110 172 V242 M70 207 H150 M312 172 V242 M272 207 H352" stroke="${K}" stroke-width="4"/>
  <rect x="44" y="140" width="14" height="160" fill="${WOOD_L}" stroke="${K}" stroke-width="5"/><rect x="362" y="140" width="14" height="160" fill="${WOOD_L}" stroke="${K}" stroke-width="5"/>
  <rect x="10" y="296" width="400" height="26" rx="6" fill="${WOOD_L}" stroke="${K}" stroke-width="7"/>`);
const TREE = () => SV(200, 300, `<rect x="88" y="170" width="26" height="126" rx="8" fill="${WOOD_D}" stroke="${K}" stroke-width="7"/><path d="M100 8 C150 8 190 50 186 100 C200 150 160 196 100 192 C40 196 0 150 14 100 C10 50 50 8 100 8 Z" fill="${GREEN}" stroke="${K}" stroke-width="8"/><path d="M60 70 C76 56 96 52 112 58" fill="none" stroke="#7AD36B" stroke-width="10" stroke-linecap="round"/>`);
const BANK = () => SV(880, 120, `<path d="M0 120 V44 C200 20 420 30 600 40 C720 46 800 36 880 30 V120 Z" fill="${GREEN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M80 80 C120 70 160 70 200 78 M500 76 C560 66 620 68 680 78" fill="none" stroke="${GREEN_D}" stroke-width="7" stroke-linecap="round"/>`);
// town hall (viewBox 600 x 450): dome (arc), flag, gable, columns, steps
const HALL = () => SV(600, 450, `<path d="M300 22 V-30" stroke="${K}" stroke-width="6"/><path d="M300 -30 Q330 -38 352 -26 Q330 -12 300 -18 Z" fill="${SKY}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M200 120 A100 100 0 0 1 400 120 Z" fill="#D7DCEE" stroke="${K}" stroke-width="8"/><rect x="186" y="116" width="228" height="28" rx="6" fill="#E6E9F5" stroke="${K}" stroke-width="7"/>
  <path d="M60 210 L300 140 L540 210 Z" fill="#E6E9F5" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><circle cx="300" cy="186" r="18" fill="${GOLD}" stroke="${K}" stroke-width="5"/>
  <rect x="70" y="208" width="460" height="24" fill="#C9CEE4" stroke="${K}" stroke-width="7"/>
  ${[100, 190, 280, 370, 460].map((x) => `<rect x="${x}" y="232" width="40" height="150" fill="#F4F5FB" stroke="${K}" stroke-width="6"/><path d="M${x + 13} 240 V374 M${x + 27} 240 V374" stroke="#C9CEE4" stroke-width="4"/>`).join("")}
  <rect x="60" y="380" width="480" height="24" fill="#C9CEE4" stroke="${K}" stroke-width="7"/><rect x="36" y="402" width="528" height="28" rx="4" fill="#AEB4D0" stroke="${K}" stroke-width="7"/>`);
// ballot box (viewBox 320 x 330): wooden box, lid with a slot, paw on the front
const BOX = () => SV(320, 330, `<path d="M14 92 L54 52 H306 L266 92 Z" fill="${WOOD_L}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M110 74 H222" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
  <path d="M266 92 L306 52 V270 L266 312 Z" fill="${WOOD_D}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <rect x="14" y="92" width="252" height="220" rx="8" fill="${WOOD}" stroke="${K}" stroke-width="7"/><path d="M18 160 H262 M18 240 H262" stroke="${WOOD_D}" stroke-width="5" opacity=".6"/>
  <circle cx="140" cy="206" r="60" fill="${CREAM}" stroke="${K}" stroke-width="6"/>${PAW(140, 210, 1.05, SASH)}`);
const BALLOT = (tick = true) => SV(120, 150, `<rect x="6" y="6" width="108" height="138" rx="8" fill="#fff" stroke="${K}" stroke-width="6"/><rect x="22" y="28" width="28" height="28" rx="4" fill="none" stroke="${K}" stroke-width="5"/><rect x="62" y="36" width="38" height="10" rx="5" fill="#C9CEE4"/>
  <rect x="22" y="80" width="28" height="28" rx="4" fill="none" stroke="${K}" stroke-width="5"/><rect x="62" y="88" width="38" height="10" rx="5" fill="#C9CEE4"/>${tick ? `<path d="M26 42 L34 52 L50 26" fill="none" stroke="${SASH}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`);
// election poster on a stake (viewBox 260 x 380): portrait (pit bull head) or a big paw
const POSTER = (inner, bg) => SV(260, 380, `<rect x="118" y="230" width="24" height="146" rx="6" fill="${WOOD_D}" stroke="${K}" stroke-width="6"/><rect x="10" y="10" width="240" height="250" rx="18" fill="${bg}" stroke="${K}" stroke-width="8"/><rect x="26" y="26" width="208" height="218" rx="12" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/>${inner}`);
const COIN = (p) => SV(240, 240, `<circle cx="120" cy="120" r="112" fill="${GOLD}" stroke="${K}" stroke-width="9"/><circle cx="120" cy="120" r="88" fill="none" stroke="#C98F00" stroke-width="7"/>
  <text id="${p}-s" x="120" y="172" text-anchor="middle" font-family="'Lilita One'" font-size="150" fill="#fff" stroke="${K}" stroke-width="10" paint-order="stroke fill">$</text><path d="M60 70 Q78 46 106 40" fill="none" stroke="#FFF3B0" stroke-width="10" stroke-linecap="round"/>`);
const SMALLCOIN = () => SV(70, 70, `<circle cx="35" cy="35" r="30" fill="${GOLD}" stroke="${K}" stroke-width="6"/><circle cx="35" cy="35" r="19" fill="none" stroke="#C98F00" stroke-width="5"/><path d="M20 26 Q26 16 36 14" fill="none" stroke="#FFF3B0" stroke-width="5" stroke-linecap="round"/>`);
// close-up of the ballot box top (viewBox 700 x 290): back of the lid with the slot (layer 1), front face (layer 2)
const BOXTOP = () => SV(700, 120, `<path d="M20 110 L110 10 H690 L600 110 Z" fill="${WOOD_L}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M230 62 H470" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M236 58 H464" stroke="#3A2210" stroke-width="10" stroke-linecap="round"/>`);
const BOXFRONT = () => SV(700, 200, `<path d="M600 0 L690 -100 V90 L600 190 Z" fill="${WOOD_D}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><rect x="20" y="0" width="580" height="190" rx="8" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="M24 64 H596 M24 128 H596" stroke="${WOOD_D}" stroke-width="6" opacity=".6"/>${PAW(310, 104, 1.1, SASH)}`);
// coin jar (viewBox 220 x 260)
const JAR = () => SV(220, 260, `<rect x="44" y="8" width="132" height="34" rx="10" fill="${METAL}" stroke="${K}" stroke-width="7"/><path d="M40 44 H180 Q206 44 206 80 V220 Q206 252 172 252 H48 Q14 252 14 220 V80 Q14 44 40 44 Z" fill="${GLASS}" fill-opacity=".55" stroke="${K}" stroke-width="8"/>
  ${[[60, 210], [100, 214], [140, 210], [170, 214], [78, 180], [120, 184], [158, 182], [96, 152], [138, 156]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="12" fill="${GOLD}" stroke="${K}" stroke-width="5"/>`).join("")}<path d="M36 90 V200" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>`);
// wooden house of the local history society (viewBox 520 x 470): gable roof, plank front, window, door
const HOUSE = () => SV(520, 470, `<path d="M10 180 L260 20 L510 180 Z" fill="${SASH}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M60 160 L260 36 L460 160" fill="none" stroke="#B8263A" stroke-width="8"/>
  <rect x="40" y="176" width="440" height="284" fill="${WOOD}" stroke="${K}" stroke-width="9"/>${[230, 290, 350, 410].map((y) => `<path d="M44 ${y} H476" stroke="${WOOD_D}" stroke-width="5" opacity=".55"/>`).join("")}
  <circle cx="260" cy="110" r="34" fill="${GLASS}" stroke="${K}" stroke-width="7"/><path d="M260 76 V144 M226 110 H294" stroke="${K}" stroke-width="5"/>
  <rect x="300" y="330" width="90" height="130" rx="8" fill="${WOOD_D}" stroke="${K}" stroke-width="7"/><circle cx="374" cy="398" r="7" fill="${GOLD}"/>
  <rect x="100" y="340" width="120" height="90" rx="8" fill="${GLASS}" stroke="${K}" stroke-width="7"/><path d="M160 340 V430 M100 385 H220" stroke="${K}" stroke-width="5"/>`);
// winner podium / pedestal (viewBox 420 x 200)
const PODIUM = (star = true) => SV(420, 200, `<rect x="10" y="10" width="400" height="40" rx="10" fill="${GOLD}" stroke="${K}" stroke-width="8"/><rect x="34" y="48" width="352" height="146" rx="6" fill="#F4C53A" stroke="${K}" stroke-width="8"/>${star ? STAR(210, 122, 46, "#fff", 6) : ""}`);
const RUG = () => SV(700, 120, `<path d="M40 20 H660 L700 110 H0 Z" fill="${SASH}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M60 40 H640 M30 92 H670" stroke="${GOLD}" stroke-width="6"/>`);
const ROSETTE = () => SV(160, 230, `<path d="M56 120 L30 220 L62 196 L80 226 L92 128 Z M104 120 L130 220 L98 196 L80 226 L68 128 Z" fill="${SKY}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, a2 = ((i + 0.5) / 16) * Math.PI * 2; return `${i ? "" : "M" + f2(80 + Math.cos(a) * 66) + " " + f2(80 + Math.sin(a) * 66)} Q${f2(80 + Math.cos(a2) * 84)} ${f2(80 + Math.sin(a2) * 84)} ${f2(80 + Math.cos(a + Math.PI / 8) * 66)} ${f2(80 + Math.sin(a + Math.PI / 8) * 66)}`; }).join(" ")} Z" fill="${GOLD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="80" cy="80" r="46" fill="${YEL}" stroke="${K}" stroke-width="6"/>${STAR(80, 80, 28, "#fff", 4)}`);
const RAYS = (p) => SVC(760, 560, `<g id="${p}-rg">${Array.from({ length: 12 }, (_, i) => { const a0 = (i / 12) * Math.PI * 2, a1 = a0 + Math.PI / 14; return `<path d="M380 300 L${f2(380 + Math.cos(a0) * 620)} ${f2(300 + Math.sin(a0) * 620)} L${f2(380 + Math.cos(a1) * 620)} ${f2(300 + Math.sin(a1) * 620)} Z" fill="#FFE070" opacity=".45"/>`; }).join("")}</g>`);
// split-flap counter board (viewBox 740 x 260): frame, "ÜBER" row is html text, six flap cells
const BOARD = () => SV(740, 260, `<rect x="8" y="8" width="724" height="244" rx="24" fill="#23252E" stroke="${K}" stroke-width="10"/><rect x="26" y="26" width="688" height="208" rx="16" fill="#30334A"/>`);
// Klotz poster in the scene (viewBox 500 x 520): board on two stakes, Klotz face drawn simply
const KPOSTER = () => SV(500, 520, `<rect x="90" y="380" width="26" height="136" rx="6" fill="${WOOD_D}" stroke="${K}" stroke-width="6"/><rect x="384" y="380" width="26" height="136" rx="6" fill="${WOOD_D}" stroke="${K}" stroke-width="6"/>
  <rect x="10" y="10" width="480" height="390" rx="22" fill="${SKY}" stroke="${K}" stroke-width="9"/><rect x="28" y="28" width="444" height="354" rx="14" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 12"/>
  <rect x="160" y="50" width="180" height="190" rx="54" fill="${ORANGE}" stroke="#7A2E00" stroke-width="8"/><ellipse cx="216" cy="132" rx="26" ry="30" fill="#fff" stroke="#3A1400" stroke-width="4"/><ellipse cx="284" cy="132" rx="26" ry="30" fill="#fff" stroke="#3A1400" stroke-width="4"/>
  <circle cx="220" cy="136" r="12" fill="#141414"/><circle cx="288" cy="136" r="12" fill="#141414"/><path d="M220 196 Q250 222 280 196" fill="none" stroke="#3A0A0A" stroke-width="8" stroke-linecap="round"/>`);
const COUNTER1 = () => SV(220, 250, `<rect x="8" y="8" width="204" height="234" rx="20" fill="#23252E" stroke="${K}" stroke-width="9"/><rect x="28" y="28" width="164" height="194" rx="10" fill="#30334A"/><path d="M28 125 H192" stroke="${K}" stroke-width="6"/>`);
// tumbleweed: loops of smooth curves (viewBox 140 x 140)
const TUMBLE = () => SV(140, 140, `<circle cx="70" cy="70" r="60" fill="#C8A060" fill-opacity=".35" stroke="#8A6A3A" stroke-width="6"/><path d="M20 60 C40 10 110 20 118 64 C126 110 60 130 34 100 C14 76 50 40 82 50 C110 60 100 98 70 96 C48 94 52 70 70 70" fill="none" stroke="#7A5A2E" stroke-width="7" stroke-linecap="round"/><path d="M30 92 C60 112 100 100 112 80 M40 34 C70 20 96 30 106 44" fill="none" stroke="#9A7A44" stroke-width="5" stroke-linecap="round"/>`);
// big ballot (viewBox 640 x 560): three rows (paw, bone, Klotz face) with boxes; tick for Klotz drawn by dasharray
const BIGBALLOT = () => SV(640, 560, `<rect x="10" y="10" width="620" height="540" rx="22" fill="#fff" stroke="${K}" stroke-width="10"/><rect x="40" y="40" width="560" height="60" rx="12" fill="#E6E9F5"/>
  ${[150, 290, 430].map((y) => `<rect x="60" y="${y}" width="96" height="96" rx="14" fill="#fff" stroke="${K}" stroke-width="8"/><rect x="330" y="${y + 36}" width="250" height="24" rx="12" fill="#D7DCEE"/>`).join("")}
  ${PAW(244, 204, 0.95, "#8C97AE")}<path d="M206 330 H282 M206 330 C190 314 196 300 210 306 M206 330 C190 346 196 360 210 354 M282 330 C298 314 292 300 278 306 M282 330 C298 346 292 360 278 354" fill="none" stroke="#B48A5E" stroke-width="16" stroke-linecap="round"/>
  <rect x="196" y="430" width="96" height="96" rx="28" fill="${ORANGE}" stroke="#7A2E00" stroke-width="6"/><circle cx="226" cy="470" r="13" fill="#fff" stroke="#3A1400" stroke-width="3"/><circle cx="262" cy="470" r="13" fill="#fff" stroke="#3A1400" stroke-width="3"/><circle cx="228" cy="472" r="6" fill="#141414"/><circle cx="264" cy="472" r="6" fill="#141414"/>
  <path id="eine-tk0" d="M78 474 L104 504 L148 432" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path id="eine-tk1" d="M78 474 L104 504 L148 432" fill="none" stroke="${SASH}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
const CRICKET = () => SV(120, 80, `<ellipse cx="60" cy="46" rx="40" ry="18" fill="#5BAA4A" stroke="${K}" stroke-width="5"/><circle cx="24" cy="40" r="13" fill="#5BAA4A" stroke="${K}" stroke-width="5"/><circle cx="20" cy="36" r="4" fill="${K}"/><path d="M18 28 Q2 4 -8 10 M26 28 Q20 2 10 0" fill="none" stroke="${K}" stroke-width="3"/><path d="M70 50 L104 22 L114 70" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`);
const SPOT = (p) => SV(520, 600, `<defs><linearGradient id="${p}-cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".8"/><stop offset="1" stop-color="#FFF6C8" stop-opacity=".08"/></linearGradient></defs><path d="M210 0 H310 L520 600 H0 Z" fill="url(#${p}-cg)"/>`);
// loose sash lying on the podium (viewBox 360 x 120)
const LOOSESASH = () => SV(360, 120, `<path d="M10 70 C80 20 160 20 200 50 C240 80 300 84 350 50 L350 90 C300 120 240 116 200 88 C160 60 80 62 10 110 Z" fill="${SASH}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M14 90 C80 44 160 42 200 70 C240 98 300 100 348 70" fill="none" stroke="${GOLD}" stroke-width="5"/>`);

// ---------- common CSS ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
// the font is embedded as a data URI too (the sandboxed preview page has an opaque origin and cannot fetch font files), the file stays as fallback
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;`;
// a dot between digits ("13.000") gets its own element with 0.08 em space on both sides (no negative letter spacing)
const NUMDOT = (t) => t.replace(/(\d)\.(\d)/g, '$1<span class="nd" style="display:inline-block;margin:0 0.08em;">.</span>$2');
// plate with a label (one or two lines, "|" breaks); white labels get a dark outline for contrast
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K) => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}"><div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:10px ${K};paint-order:stroke fill;` : ""}">${rows.map(NUMDOT).join("<br/>")}</div></div>`;
};
const stk = (s, p) => s.replace(/STKC/g, p + "-stk");
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out" }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)" }, ${at});` : "");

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
// sparkle burst: n stars from (cx, cy) outwards to radius rad (peak size = rest size, no overshoot)
function burst(p, n, cx, cy, size, rad, seed, cols = [YEL, "#fff"], ry = 1) {
  const RS = mulberry32(seed);
  const items = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + RS() * 0.5; const rr = rad * (0.75 + RS() * 0.25); return { x: Math.round(Math.cos(a) * rr), y: Math.round(Math.sin(a) * rr * ry), s: Math.round(size * (0.7 + RS() * 0.6)) }; });
  const html = items.map((it, i) => `<div id="${p}-${i}" class="spk" style="left:${cx - it.s / 2}px;top:${cy - it.s / 2}px;width:${it.s}px;height:${it.s}px;">${SPARK(cols[i % cols.length])}</div>`).join("");
  const js = (at) => items.map((it, i) => `      tl.fromTo("#${p}-${i}", { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 }, { keyframes: { x: [0, ${it.x}], y: [0, ${it.y}], scale: [0, 1, 0], rotation: [0, 120] }, duration: 0.6, ease: "power1.out", immediateRender: true }, ${at});`).join("\n");
  return { html, js };
}
// endless fall inside a clipped box: element starts at y0 and moves down at speed v (px/s); on leaving the box (y > H) it
// re-enters from -size. Deterministic: only finite tweens.
const fall = (sel, y0, H, size, v, d, rot = 0, t0 = 0) => {
  let s = "", t = 0, y = y0;
  const r = (dy) => (rot ? `, rotation: "+=${f2((rot * dy) / v)}"` : "");
  while (t < d - 1e-6) { const dt = Math.min(f2((H - y) / v), f2(d - t)); s += `      tl.fromTo("${sel}", { y: ${f2(y)} }, { y: ${f2(y + dt * v)}${r(dt * v)}, duration: ${dt}, ease: "none", immediateRender: ${t === 0 && t0 === 0} }, ${f2(t0 + t)});\n`; t = f2(t + dt); y = -size; }
  return s;
};

// ================= HOOK picture (frame 0 = thumbnail motif): the mixed-breed dog (as in 1998, Goofy; no name plate) with sash and mini top hat on the store veranda, confetti =================
const CONF = (() => { const RS = mulberry32(1998); return Array.from({ length: 22 }, (_, i) => ({ x: Math.round(10 + ((i * 41) % 840) + RS() * 20), y0: Math.round(-30 + RS() * 560), w: Math.round(14 + RS() * 10), h: Math.round(22 + RS() * 12), v: Math.round(160 + RS() * 120), r: Math.round(RS() * 360), c: [YEL, RED, SKY, "#fff", "#7AD36B", PINK][i % 6] })); })();
const hookCss = (p) => `
   #${p}-ve{${abs(100, 840, 880, 580)}}
   #${p}-bt{${abs(130, 880, 820, 84)}}
   #${p}-ba{${abs(150, 1160, 150, 190)}transform-origin:50% 100%;}
   #${p}-dg{${abs(356, 950, 370, 444)}transform-origin:50% 100%;}
   #${p}-cf{${abs(100, 850, 880, 570)}overflow:hidden;}
   .${p}-c{position:absolute;top:0;border:3px solid ${K};border-radius:4px;}`;
const hookBody = (p) => stk(`      <div id="${p}-ve" class="STKC">${VERANDA()}</div>
      <div id="${p}-bt">${BUNTING()}</div>
      <div id="${p}-ba" class="STKC">${BARREL()}</div>
      <div id="${p}-dg" class="STKC">${DOG("mutt", p + "-w", { sash: true, hat: true })}</div>
      <div id="${p}-cf">${CONF.map((c, i) => `<div id="${p}-c${i}" class="${p}-c" style="left:${c.x}px;width:${c.w}px;height:${c.h}px;background:${c.c};"></div>`).join("")}</div>`, p);
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop frame use the same start values)
const hookIdle = (p, t0, d) => `${dogIdle(p + "-w", t0, d, TAILO.mutt, 0.45)}
${CONF.map((c, i) => `      gsap.set("#${p}-c${i}", { rotation: ${c.r} });`).join("\n")}
      gsap.set("#${p}-w-hat", { svgOrigin: "150 56" });
      tl.fromTo("#${p}-w-hat", { rotation: 0, y: 0 }, { keyframes: { rotation: [0, -6, 0], y: [0, -6, 0] }, duration: ${f2(d / Math.max(1, Math.round(d / 0.9)))}, ease: "sine.inOut", repeat: ${Math.max(1, Math.round(d / 0.9)) - 1}, immediateRender: false }, ${t0});
      tl.fromTo("#${p}-bt", { y: 0 }, { keyframes: { y: [0, 6, 0] }, duration: ${f2(d / Math.max(1, Math.round(d / 1.2)))}, ease: "sine.inOut", repeat: ${Math.max(1, Math.round(d / 1.2)) - 1}, immediateRender: false }, ${t0});
${CONF.map((c, i) => fall(`#${p}-c${i}`, c.y0, 570, c.h + 10, c.v, d, 0, t0)).join("")}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Hund mit Schaerpe und Hut auf der Veranda", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= GALERIE: "Und es blieb nicht bei einem": three gold portrait frames (paw prints, no names) pop in one after another (c02) =================
const PFRAME = (bg, paw) => SV(260, 330, `<path d="M130 6 L60 70 M130 6 L200 70" stroke="${K}" stroke-width="5"/><circle cx="130" cy="8" r="8" fill="${METAL}" stroke="${K}" stroke-width="4"/>
  <rect x="10" y="64" width="240" height="256" rx="22" fill="${GOLD}" stroke="${K}" stroke-width="8"/><rect x="34" y="88" width="192" height="208" rx="12" fill="${bg}" stroke="${K}" stroke-width="6"/>${PAW(130, 196, 1.45, paw)}`);
{
  const p = "gal";
  const [s, d] = S(p);
  const fr = [[130, 900, "#BFE6FF", "#C8874A", -5], [410, 860, "#FFE3EC", "#2A2C36", 0], [690, 900, "#E3F5D8", "#B48A5E", 5]];
  const b = burst("gal-sp", 8, 540, 1080, 46, 360, 3, [YEL, "#fff"], 0.6);
  scenes.push(scene(p, "Drei Bilderrahmen mit Pfoten", s, d,
    `.gal-f{position:absolute;width:260px;height:330px;transform-origin:50% 2%;}
     #gal-sh{${abs(120, 1250, 840, 40)}border-radius:12px;background:${WOOD};border:7px solid ${K};}`,
    stk(`      <div id="gal-sh" class="STKC"></div>
${fr.map(([x, y, bg, pw], i) => `      <div id="gal-f${i}" class="gal-f STKC" style="left:${x}px;top:${y}px;">${PFRAME(bg, pw)}</div>`).join("\n")}
${b.html}`, p),
    `${fr.map(([, , , , r], i) => `      tl.fromTo("#gal-f${i}", { scale: 0.5, rotation: ${r * 3}, opacity: 1 }, { scale: 1, rotation: ${r}, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, ${f2(i * 0.4)});
      tl.to("#gal-f${i}", { keyframes: { rotation: [${r}, ${-r || 3}, ${r}] }, duration: 1.0, ease: "sine.inOut", repeat: 1 }, ${f2(0.4 + i * 0.4)});`).join("\n")}
${b.js(1.0)}`));
}

// ================= ORT: river, small general store on the bank, tree, town sign RABBIT HASH (c03) =================
{
  const p = "ort";
  const [s, d] = S(p);
  scenes.push(scene(p, "Fluss, Laden und Ortsschild", s, d,
    `#ort-bk{${abs(112, 1140, 856, 120)}}
     #ort-st{${abs(120, 870, 420, 330)}transform-origin:50% 100%;}
     #ort-tr{${abs(560, 930, 200, 300)}transform-origin:50% 100%;}
     #ort-po{${abs(826, 1090, 22, 150)}background:${METAL};border:5px solid ${K};border-radius:8px;}
     #ort-pl{transform-origin:50% 100%;}
     #ort-rv{${abs(112, 1230, 856, 140)}}
     #ort-bo{${abs(640, 1236, 170, 70)}}`,
    stk(`      <div id="ort-bk" class="STKC">${BANK()}</div>
      <div id="ort-tr" class="STKC">${TREE()}</div>
      <div id="ort-st" class="STKC">${STORE()}</div>
      <div id="ort-po" class="STKC"></div>
${plate("ort-pl", 598, 840, 370, 250, "RABBIT|HASH", 92, `background:#2E8B4E;`, "#fff")}
      <div id="ort-rv">${RIVER("ort", 856, 140)}</div>
      <div id="ort-bo">${SV(170, 70, `<path d="M6 20 H164 Q150 64 110 64 H60 Q20 64 6 20 Z" fill="${WOOD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M14 30 H156" stroke="${WOOD_D}" stroke-width="5"/>`)}</div>`, p),
    `${pop("#ort-pl", 0, 0.75, 0.3, -5, 20)}
${pop("#ort-st", 0.05, 0.9, 0.3, 0, 16)}
${pop("#ort-tr", 0.1, 0.85, 0.3)}
${riverMove("ort", d)}
      tl.fromTo("#ort-bo", { x: -380, y: 0, rotation: 0 }, { x: 60, duration: ${d}, ease: "none" }, 0);
      tl.to("#ort-bo", { keyframes: { y: [0, 6, 0], rotation: [0, 3, 0] }, duration: 0.7, ease: "sine.inOut", repeat: 3 }, 0);
      tl.to("#ort-pl", { keyframes: { rotation: [0, -1.5, 1.5, 0] }, duration: 1.4, ease: "sine.inOut" }, 0.6);
      tl.to("#ort-tr", { keyframes: { rotation: [0, 2, 0, -2, 0] }, duration: 2.0, ease: "sine.inOut" }, 0.4);`));
}

// ================= STADT: town hall, red banner KEINE STADT slides across (c04) =================
{
  const p = "stadt";
  const [s, d] = S(p);
  scenes.push(scene(p, "Rathaus mit Banner KEINE STADT", s, d,
    `#stadt-ha{${abs(240, 870, 600, 450)}transform-origin:50% 100%;}
     #stadt-bn{transform-origin:50% 50%;}
     .stadt-q{position:absolute;width:56px;height:56px;}`,
    stk(`      <div id="stadt-ha" class="STKC">${HALL()}</div>
${plate("stadt-bn", 170, 1030, 740, 150, "KEINE STADT", 96, `background:${SASH};`, "#fff")}`, p),
    `${pop("#stadt-ha", 0, 0.88, 0.3, 0, 18)}
      tl.fromTo("#stadt-bn", { rotation: -16, scale: 0.5, opacity: 0 }, { rotation: -8, scale: 1, opacity: 1, duration: 0.25, ease: "power3.out", immediateRender: true }, 0.4);
      tl.to("#stadt-ha", { keyframes: { opacity: [1, 0.55], scale: [1, 0.96] }, duration: 0.3, ease: "power2.out" }, 0.6);
${shake("#stadt-bn", 0.7, 10, 0.35)}
      tl.to("#stadt-bn", { keyframes: { rotation: [-8, -6, -8] }, duration: 0.6, ease: "sine.inOut", repeat: 1 }, 1.1);`));
}

// ================= WAHL: ballot box, two election posters (pit bull portrait, paw), a ballot slides into the slot (c05) =================
{
  const p = "wahl";
  const [s, d] = S(p);
  const pitHead = `<g transform="translate(30 6) scale(0.67)">${dogHead("pit", "wahl-pt").replace(/<g id="wahl-pt-hd">/, '<g id="wahl-pt-hd">')}</g>`;
  scenes.push(scene(p, "Wahlurne und Pfoten-Plakate", s, d,
    `#wahl-p0{${abs(110, 830, 260, 380)}transform-origin:50% 100%;}
     #wahl-p1{${abs(710, 830, 260, 380)}transform-origin:50% 100%;}
     #wahl-bx{${abs(380, 1030, 320, 330)}transform-origin:50% 100%;}
     #wahl-bc{${abs(380, 820, 320, 266)}overflow:hidden;}
     #wahl-bl{${abs(126, 40, 84, 105)}}`,
    stk(`      <div id="wahl-p0" class="STKC">${POSTER(pitHead, YEL)}</div>
      <div id="wahl-p1" class="STKC">${POSTER(PAW(130, 140, 1.7, SASH), SKY)}</div>
      <div id="wahl-bc"><div id="wahl-bl">${BALLOT()}</div></div>
      <div id="wahl-bx" class="STKC">${BOX()}</div>`, p),
    `${pop("#wahl-bx", 0, 0.85, 0.3, 0, 20)}
${pop("#wahl-p0", 0.05, 0.8, 0.3, -6)}
${pop("#wahl-p1", 0.12, 0.8, 0.3, 6)}
      tl.fromTo("#wahl-bl", { y: -40, rotation: -10 }, { keyframes: { y: [-40, 30, 30, 200], rotation: [-10, 0, 0, 0] }, duration: 1.1, ease: "power1.inOut", immediateRender: true }, 0.3);
      tl.to("#wahl-p0", { keyframes: { rotation: [0, -3, 3, 0] }, duration: 1.2, ease: "sine.inOut" }, 0.4);
      tl.to("#wahl-p1", { keyframes: { rotation: [0, 3, -3, 0] }, duration: 1.2, ease: "sine.inOut" }, 0.5);
${shake("#wahl-bx", 1.45, 6, 0.3)}
      gsap.set("#wahl-pt-hd", { svgOrigin: "150 214" });
      tl.fromTo("#wahl-pt-hd", { rotation: 0 }, { keyframes: { rotation: [0, 5, 0, -4, 0] }, duration: 1.2, ease: "sine.inOut", repeat: 1 }, 0);`));
}

// ================= MUENZE: big coin ($) spins and drops into the slot of the ballot box top (c06) =================
{
  const p = "muenze";
  const [s, d] = S(p);
  const b = burst("muenze-sp", 8, 540, 1150, 46, 330, 1, [YEL, "#fff"], 0.4);
  scenes.push(scene(p, "Dollar-Muenze faellt in die Urne", s, d,
    `#muenze-tp{${abs(190, 1050, 700, 120)}}
     #muenze-cl{${abs(190, 790, 700, 322)}overflow:hidden;}
     #muenze-c0{${abs(230, 10, 240, 240)}transform-origin:50% 50%;}
     #muenze-c1{${abs(80, -260, 150, 150)}transform-origin:50% 50%;}
     #muenze-fr{${abs(190, 1168, 700, 200)}}`,
    stk(`      <div id="muenze-tp" class="STKC">${BOXTOP()}</div>
      <div id="muenze-cl"><div id="muenze-c0">${COIN("muenze-c0")}</div><div id="muenze-c1">${SMALLCOIN()}</div></div>
      <div id="muenze-fr" class="STKC">${BOXFRONT()}</div>
${b.html}`, p),
    `${pop("#muenze-fr", 0, 0.9, 0.3, 0, 16)}
      tl.fromTo("#muenze-c0", { y: 0, scaleX: 1, rotation: 0 }, { keyframes: { scaleX: [1, 0.15, 1, 0.15, 1], rotation: [0, 0, 0, 0, 0] }, duration: 0.8, ease: "sine.inOut", immediateRender: true }, 0);
      tl.to("#muenze-c0", { keyframes: { y: [0, 40, 330] }, duration: 0.55, ease: "power2.in" }, 0.8);
      tl.fromTo("#muenze-c1", { y: 0, rotation: 0 }, { y: 600, rotation: 200, duration: 0.6, ease: "power2.in", immediateRender: true }, 1.4);
${b.js(1.33)}
${shake("#muenze-fr", 1.33, 8, 0.3)}`));
}

// ================= VEREIN: coins fly from a jar in arcs into the house of the HISTORISCHER VEREIN (c07) =================
{
  const p = "verein";
  const [s, d] = S(p);
  const n = 6;
  scenes.push(scene(p, "Muenzen fliegen zum Historischen Verein", s, d,
    `#verein-ja{${abs(120, 1100, 220, 260)}transform-origin:50% 100%;}
     #verein-ho{${abs(435, 870, 520, 470)}transform-origin:50% 100%;}
     #verein-pl{transform-origin:50% 50%;}
     .verein-m{position:absolute;left:195px;top:1110px;width:70px;height:70px;}`,
    stk(`      <div id="verein-ja" class="STKC">${JAR()}</div>
      <div id="verein-ho" class="STKC">${HOUSE()}</div>
${plate("verein-pl", 410, 1056, 570, 170, "HISTORISCHER|VEREIN", 72, `background:${CREAM};`)}
${Array.from({ length: n }, (_, i) => `      <div id="verein-m${i}" class="verein-m">${SMALLCOIN()}</div>`).join("\n")}`, p),
    `${pop("#verein-ho", 0, 0.9, 0.3, 0, 16)}
${pop("#verein-pl", 0.1, 0.7, 0.3, -4)}
${pop("#verein-ja", 0.05, 0.85, 0.3)}
${Array.from({ length: n }, (_, i) => `      tl.fromTo("#verein-m${i}", { x: 0, y: 0, scale: 0.6, rotation: 0, opacity: 1 }, { keyframes: { x: [0, 160, 300, 400], y: [0, -250, -280, -150], scale: [0.6, 1, 1, 0.5], rotation: [0, 180, 300, 360], opacity: [1, 1, 1, 0] }, duration: 0.7, ease: "none", immediateRender: true }, ${f2(0.3 + i * 0.3)});`).join("\n")}
${[0, 1, 2, 3, 4, 5].map((i) => `      tl.to("#verein-pl", { keyframes: { scale: [1, 1.0, 1], y: [0, -8, 0] }, duration: 0.2, ease: "sine.inOut" }, ${f2(1.0 + i * 0.3)});`).join("\n")}
      tl.to("#verein-ja", { keyframes: { rotation: [0, -4, 4, 0] }, duration: 0.6, ease: "sine.inOut", repeat: 2 }, 0.3);`));
}

// ================= GOOFY: mixed-breed dog with sash on a hay bale, bunting, nameplate GOOFY (c08) =================
{
  const p = "goofy";
  const [s, d] = S(p);
  const b = burst("goofy-sp", 8, 540, 1000, 46, 330, 8, [YEL, "#fff"], 0.6);
  scenes.push(scene(p, "Mischling Goofy mit Schaerpe", s, d,
    `#goofy-bt{${abs(100, 800, 880, 90)}}
     #goofy-hb{${abs(330, 1130, 420, 120)}}
     #goofy-dg{${abs(370, 850, 340, 408)}transform-origin:50% 100%;}
     #goofy-pl{transform-origin:50% 50%;}`,
    stk(`      <div id="goofy-bt">${BUNTING()}</div>
      <div id="goofy-hb" class="STKC">${SV(420, 120, `<rect x="6" y="10" width="408" height="104" rx="22" fill="#F2C94C" stroke="${K}" stroke-width="8"/><path d="M30 44 H390 M30 80 H390" stroke="#C99A1E" stroke-width="7" stroke-linecap="round"/><path d="M120 12 V112 M300 12 V112" stroke="${SASH}" stroke-width="9"/>`)}</div>
      <div id="goofy-dg" class="STKC">${DOG("mutt", "goofy-d", { sash: true })}</div>
${plate("goofy-pl", 360, 1250, 360, 120, "GOOFY", 92, `background:${YEL};`)}
${b.html}`, p),
    `${pop("#goofy-dg", 0, 0.85, 0.3, 0, 24)}
${pop("#goofy-pl", 0.12, 0.7, 0.28, -5)}
${b.js(0.35)}
${dogIdle("goofy-d", 0, d, TAILO.mutt, 0.44)}
      tl.to("#goofy-bt", { keyframes: { y: [0, 6, 0] }, duration: 1.1, ease: "sine.inOut", repeat: 1 }, 0);`));
}

// ================= LUCY: border collie with sash on a red carpet, rosette, nameplate LUCY LOU; from c10 on the sash glitters (c09 + c10) =================
{
  const p = "lucy";
  const [s, d] = S(p);
  const T10 = f2(C.c10[0] - s);
  const gl = [[420, 1100], [500, 1150], [580, 1200], [460, 1170]];
  scenes.push(scene(p, "Border Collie Lucy Lou, Schaerpe glitzert", s, d,
    `#lucy-rg{${abs(190, 1250, 700, 120)}}
     #lucy-dg{${abs(340, 830, 360, 432)}transform-origin:50% 100%;}
     #lucy-ro{${abs(130, 880, 160, 230)}transform-origin:50% 0%;}
     #lucy-pl{transform-origin:50% 50%;}
     .lucy-g{position:absolute;width:54px;height:54px;}`,
    stk(`      <div id="lucy-rg" class="STKC">${RUG()}</div>
      <div id="lucy-ro" class="STKC">${ROSETTE()}</div>
      <div id="lucy-dg" class="STKC">${DOG("collie", "lucy-d", { sash: true })}</div>
${plate("lucy-pl", 718, 955, 262, 204, "LUCY|LOU", 84, `background:${CREAM};`)}
${gl.map(([x, y], i) => `      <div id="lucy-g${i}" class="lucy-g" style="left:${x}px;top:${y}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n")}`, p),
    `${pop("#lucy-dg", 0, 0.85, 0.3, 0, 24)}
${pop("#lucy-pl", 0.12, 0.7, 0.28, 5)}
${pop("#lucy-ro", 0.2, 0.6, 0.3, -10)}
${dogIdle("lucy-d", 0, d, TAILO.collie, 0.52)}
      tl.to("#lucy-ro", { keyframes: { rotation: [0, 6, -4, 0] }, duration: 1.2, ease: "sine.inOut", repeat: 1 }, 0.6);
      // c10 (${T10}): same picture, the sash starts to glitter, the dog sits up proudly, the name plate bounces
${gl.map((_, i) => `      tl.fromTo("#lucy-g${i}", { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1, 0], rotation: [0, 90] }, duration: 0.55, ease: "power1.inOut", repeat: 3, repeatDelay: 0.15, immediateRender: true }, ${f2(T10 + 0.1 + i * 0.17)});`).join("\n")}
      tl.to("#lucy-dg", { keyframes: { y: [0, -14, 0] }, duration: 0.5, ease: "sine.inOut" }, ${f2(T10)});
      tl.to("#lucy-pl", { keyframes: { y: [0, -16, 0], rotation: [0, 3, 0] }, duration: 0.5, ease: "sine.inOut", repeat: 1 }, ${f2(T10 + 0.3)});`));
}

// ================= WILBUR: French bulldog with sash on a winner podium, rays, nameplate WILBUR (c11) =================
{
  const p = "wilbur";
  const [s, d] = S(p);
  const b = burst("wilbur-sp", 10, 540, 1040, 50, 360, 2020, [YEL, "#fff", PINK], 0.6);
  scenes.push(scene(p, "Bulldogge Wilbur auf dem Podest", s, d,
    `#wilbur-ry{${abs(205, 800, 760, 560)}transform-origin:50% 53.6%;}
     #wilbur-po{${abs(425, 1160, 420, 200)}}
     #wilbur-dg{${abs(470, 800, 330, 396)}transform-origin:50% 100%;}
     #wilbur-pl{transform-origin:50% 50%;}`,
    stk(`      <div id="wilbur-ry">${RAYS("wilbur")}</div>
      <div id="wilbur-po" class="STKC">${PODIUM()}</div>
      <div id="wilbur-dg" class="STKC">${DOG("frenchie", "wilbur-d", { sash: true })}</div>
${plate("wilbur-pl", 100, 930, 350, 124, "WILBUR", 80, `background:${YEL};`)}
${b.html}`, p),
    `${pop("#wilbur-dg", 0, 0.85, 0.3, 0, 24)}
${pop("#wilbur-po", 0, 0.9, 0.3)}
${pop("#wilbur-pl", 0.12, 0.7, 0.28, -6)}
      gsap.set("#wilbur-rg", { svgOrigin: "380 300" });
      tl.fromTo("#wilbur-rg", { rotation: 0 }, { rotation: 20, duration: ${d}, ease: "none" }, 0);
${b.js(0.3)}
${dogIdle("wilbur-d", 0, d, TAILO.frenchie, 0.36)}
      tl.to("#wilbur-pl", { keyframes: { y: [0, -12, 0] }, duration: 0.55, ease: "sine.inOut", repeat: 2 }, 0.5);`));
}

// ================= ZAEHLER: split-flap board UEBER 13.000 (flaps turn from blank to the digits), ballots rain under it (c12) =================
{
  const p = "zaehler";
  const [s, d] = S(p);
  const RS = mulberry32(13000);
  const H = 300, items = Array.from({ length: 12 }, (_, i) => ({ x: Math.round(10 + ((i * 73) % 790) + RS() * 20), y0: Math.round(-90 + RS() * (H + 60)), sz: Math.round(62 + RS() * 24), v: Math.round(260 + RS() * 140), r: i % 2 ? 50 : -50 }));
  const cells = ["1", "3", ".", "0", "0", "0"];
  let cx = 0; const cellX = cells.map((c) => { const w = c === "." ? 60 : 96; const x = cx; cx += w + 10; return [x, w]; });
  const off = Math.round((740 - (cx - 10)) / 2);
  scenes.push(scene(p, "Zaehler UEBER 13.000, Stimmzettel regnen", s, d,
    `#zaehler-bd{${abs(170, 800, 740, 260)}transform-origin:50% 50%;}
     #zaehler-ub{${abs(170, 820, 740, 80)}${LBL(76, YEL)}}
     .zaehler-f{position:absolute;top:910px;height:130px;border-radius:12px;background:#454A66;border:5px solid ${K};}
     .zaehler-d{position:absolute;left:0;top:10px;width:100%;${LBL(110, "#fff")}}
     #zaehler-rn{${abs(100, 1090, 880, H)}overflow:hidden;}
     .zaehler-r{position:absolute;top:0;}`,
    stk(`      <div id="zaehler-rn">
${items.map((it, i) => `        <div id="zaehler-r${i}" class="zaehler-r" style="left:${it.x}px;width:${Math.round(it.sz * 0.8)}px;height:${it.sz}px;">${BALLOT(i % 2 === 0)}</div>`).join("\n")}
      </div>
      <div id="zaehler-bd" class="STKC">${BOARD()}</div>
      <div id="zaehler-ub">ÜBER</div>
${cells.map((c, i) => c === "." ? `      <div id="zaehler-f${i}" style="position:absolute;left:${170 + off + cellX[i][0]}px;top:920px;width:${cellX[i][1]}px;${LBL(110, "#fff")}">.</div>`
      : `      <div id="zaehler-f${i}" class="zaehler-f" style="left:${170 + off + cellX[i][0]}px;width:${cellX[i][1]}px;"><div id="zaehler-d${i}" class="zaehler-d">${c}</div></div>`).join("\n")}`, p),
    `${pop("#zaehler-bd", 0, 0.88, 0.3, 0, 18)}
${cells.map((c, i) => c === "." ? `      tl.fromTo("#zaehler-f${i}", { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", immediateRender: true }, ${f2(0.25 + i * 0.12)});`
      : `      tl.fromTo("#zaehler-d${i}", { scaleY: 0, opacity: 0 }, { keyframes: { scaleY: [0, 1], opacity: [1, 1] }, duration: 0.14, ease: "power2.out", immediateRender: true }, ${f2(0.25 + i * 0.12)});`).join("\n")}
      tl.to("#zaehler-bd", { keyframes: { scale: [1, 1.0, 1], y: [0, -10, 0] }, duration: 0.4, ease: "sine.inOut" }, 1.05);
${items.map((it, i) => fall(`#zaehler-r${i}`, it.y0, H, it.sz, it.v, d, it.r)).join("")}`));
}

// ================= PLAKAT: Klotz's own poster, counter shows "1", a tumbleweed rolls by, a cricket (c13) =================
{
  const p = "plakat";
  const [s, d] = S(p);
  scenes.push(scene(p, "Klotz-Plakat, Zaehler 0, Steppenlaeufer", s, d,
    `#plakat-ps{${abs(130, 800, 500, 520)}transform-origin:50% 100%;}
     #plakat-nm{${abs(150, 1040, 460, 100)}${LBL(96, "#fff")}-webkit-text-stroke:12px ${K};paint-order:stroke fill;}
     #plakat-ct{${abs(700, 880, 220, 250)}transform-origin:50% 50%;}
     #plakat-n{${abs(700, 928, 220, 150)}${LBL(140, YEL)}-webkit-text-stroke:16px ${K};paint-order:stroke fill;}
     #plakat-tw{${abs(100, 1230, 140, 140)}transform-origin:50% 50%;}
     #plakat-ck{${abs(760, 1200, 120, 80)}}`,
    stk(`      <div id="plakat-ps" class="STKC">${KPOSTER()}</div>
      <div id="plakat-nm">KLOTZ</div>
      <div id="plakat-ct" class="STKC">${COUNTER1()}</div>
      <div id="plakat-n">0</div>
      <div id="plakat-ck">${CRICKET()}</div>
      <div id="plakat-tw">${TUMBLE()}</div>`, p),
    `${pop("#plakat-ps", 0, 0.88, 0.3, 0, 18)}
${pop("#plakat-ct", 0.1, 0.8, 0.25)}
      // the counter shows 0 from the cut on; it jumps to 1 only at the cut to EINE (next scene)
      tl.to("#plakat-n", { keyframes: { y: [0, -8, 0] }, duration: 0.5, ease: "sine.inOut" }, 0.6);
      tl.fromTo("#plakat-tw", { x: 0, rotation: 0, y: 0 }, { x: 690, rotation: 540, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0);
      tl.to("#plakat-tw", { keyframes: { y: [0, -30, 0, -16, 0] }, duration: 0.75, ease: "sine.inOut", repeat: 1 }, 0);
      tl.to("#plakat-ck", { keyframes: { y: [0, -8, 0] }, duration: 0.25, ease: "sine.inOut", repeat: 5 }, 0);
      tl.to("#plakat-ps", { keyframes: { rotation: [0, -2, 2, 0] }, duration: 1.2, ease: "sine.inOut" }, 0.3);`));
}

// ================= EINE (punchline): big ballot, only Klotz's row gets the tick, spotlight, shake (c14) =================
{
  const p = "eine";
  const [s, d] = S(p);
  const b = burst("eine-sp", 10, 830, 1030, 46, 150, 1, [YEL, "#fff", ORANGE], 1);
  scenes.push(scene(p, "Stimmzettel mit einem Kreuz, Zaehler 1", s, d,
    `#eine-co{${abs(130, 790, 520, 580)}transform-origin:50% 0%;}
     #eine-bb{${abs(130, 830, 520, 455)}transform-origin:50% 50%;}
     #eine-ct{${abs(720, 900, 220, 250)}transform-origin:50% 50%;}
     #eine-n{${abs(720, 948, 220, 150)}${LBL(140, YEL)}-webkit-text-stroke:16px ${K};paint-order:stroke fill;transform-origin:50% 50%;}`,
    stk(`      <div id="eine-co">${SPOT("eine")}</div>
      <div id="eine-bb" class="STKC">${BIGBALLOT()}</div>
      <div id="eine-ct" class="STKC">${COUNTER1()}</div>
      <div id="eine-n">1</div>
${b.html}`, p),
    `      tl.fromTo("#eine-co", { opacity: 0.3, scaleX: 0.8 }, { keyframes: { opacity: [0.3, 1, 0.6, 1], scaleX: [0.8, 1, 1, 1] }, duration: 0.4, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#eine-bb", { scale: 0.85, rotation: -6 }, { scale: 1, rotation: -3, duration: 0.3, ease: "power3.out" }, 0);
      tl.fromTo("#eine-bb", { y: 30 }, { y: 0, duration: 0.3, ease: "back.out(2.2)" }, 0);
      tl.fromTo(["#eine-tk0", "#eine-tk1"], { attr: { "stroke-dasharray": "0 300" } }, { attr: { "stroke-dasharray": "200 300" }, duration: 0.25, ease: "power2.out", immediateRender: true }, 0.35);
${shake("#eine-bb", 0.6, 12, 0.4)}
      // the counter jumps from 0 (Klotz poster scene) to 1 exactly at the cut
      tl.fromTo("#eine-n", { scale: 0.6 }, { scale: 1, duration: 0.2, ease: "power3.out" }, 0);
${shake("#eine-ct", 0.6, 8, 0.4)}
${b.js(0.6)}
      tl.to("#eine-bb", { keyframes: { rotation: [-3, -1, -3] }, duration: 0.6, ease: "sine.inOut", repeat: 1 }, 1.1);`));
}

// ================= FRAGE + loop: empty podium with a loose sash and a "?", Wilbur sits next to it (Klotz salutes him), then the hook picture again (c15 + c16) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c16[0] - s);
  const hookIds = ["#frage-ve", "#frage-bt", "#frage-ba", "#frage-dg", "#frage-cf"];
  const own = ["#frage-co", "#frage-po", "#frage-ss", "#frage-q", "#frage-wd"];
  scenes.push(scene(p, "Frage und Loop", s, d, hookCss(p) + `
     #frage-co{${abs(350, 790, 520, 580)}transform-origin:50% 0%;}
     #frage-po{${abs(440, 1170, 420, 200)}transform-origin:50% 100%;}
     #frage-ss{${abs(470, 1110, 360, 120)}}
     #frage-q{${abs(540, 860, 220, 220)}${LBL(170, YEL)}-webkit-text-stroke:16px ${K};paint-order:stroke fill;transform-origin:50% 90%;}
     #frage-wd{${abs(140, 1000, 280, 336)}transform-origin:50% 100%;}`,
    hookBody(p) + `
      <div id="frage-co">${SPOT("frage")}</div>
      <div id="frage-po" class="frage-stk">${PODIUM(false)}</div>
      <div id="frage-ss" class="frage-stk">${LOOSESASH()}</div>
      <div id="frage-q">?</div>
      <div id="frage-wd" class="frage-stk">${DOG("frenchie", "frage-x", { sash: false })}</div>`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-po", 0, 0.88, 0.3, 0, 18)}
${pop("#frage-wd", 0.05, 0.85, 0.3, 0, 20)}
      tl.fromTo("#frage-q", { scale: 0.6, rotation: 20 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out" }, 0.2);
      tl.to("#frage-q", { keyframes: { rotation: [0, -8, 6, -4, 0] }, duration: 0.9, ease: "sine.inOut", repeat: 1 }, 0.5);
      tl.fromTo("#frage-co", { opacity: 0.4 }, { keyframes: { opacity: [0.4, 1, 0.7, 1] }, duration: 0.5, ease: "none", immediateRender: true }, 0);
      tl.to("#frage-ss", { keyframes: { y: [0, -6, 0] }, duration: 0.7, ease: "sine.inOut", repeat: 2 }, 0.3);
${dogIdle("frage-x", 0, LOOP, TAILO.frenchie, 0.55)}
      // loop (${LOOP}): hard switch in one frame - question picture gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: river town at dusk - sky gradient, stars, moon, far hills with tiny houses, river band, bank (loop-seamless) =================
{
  const RS = mulberry32(1300);
  const stars = Array.from({ length: 24 }, (_, i) => ({ x: Math.round(40 + RS() * 1000), y: Math.round(30 + RS() * 230), r: +(2 + RS() * 2.5).toFixed(1), g: i % 3 }));
  const far = "M0 1380 C160 1330 300 1320 440 1350 C600 1384 760 1320 900 1312 C980 1308 1040 1320 1080 1330 L1080 1920 L0 1920 Z";
  const near = "M0 1480 C180 1440 360 1430 520 1456 C700 1486 880 1440 1080 1450 L1080 1920 L0 1920 Z";
  const hut = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 V-40 L0 -64 L30 -40 V0 Z" fill="#1A2E4E"/><rect x="-10" y="-30" width="14" height="14" fill="#FFD66B" opacity=".8"/></g>`;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0E1530 0%, #15204A 30%, #233A72 52%, #3A62A0 64%, #6FA0D0 70%, #2C4A7A 70.5%, #1E3A5E 100%); }
    #bg-ld { position: absolute; left: 0; top: 0; }
    .bg-st { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
${[0, 1, 2].map((g) => `    <svg id="bg-st${g}" class="bg-st" width="1080" height="1920">${stars.filter((s) => s.g === g).map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#fff" opacity=".7"/>`).join("")}</svg>`).join("\n")}
    <svg id="bg-ld" width="1080" height="1920" viewBox="0 0 1080 1920"><path d="${far}" fill="#2A4E7E"/>${hut(80, 1352, 0.9)}${hut(150, 1342, 0.7)}${hut(980, 1320, 0.8)}<path d="${near}" fill="#1F5A4E"/>
      <path d="M0 1590 C220 1576 420 1584 600 1594 C800 1606 960 1588 1080 1592 V1680 H0 Z" fill="#2A6FB0"/><path d="M60 1622 C120 1614 180 1614 240 1622 M420 1636 C480 1628 540 1628 600 1636 M780 1624 C840 1616 900 1616 960 1624" fill="none" stroke="#8FD0FF" stroke-width="6" stroke-linecap="round" opacity=".6"/>
      <path d="M0 1672 C220 1660 420 1668 600 1676 C800 1686 960 1668 1080 1672 L1080 1920 L0 1920 Z" fill="#17463A"/></svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // twinkle: whole periods over the film, so the last frame leads straight back into frame 0
${[0, 1, 2].map((g) => `      tl.fromTo("#bg-st${g}", { opacity: 1 }, { keyframes: { opacity: [1, ${[0.35, 0.5, 0.4][g]}, 1] }, duration: ${(LAST / (6 + g * 2)).toFixed(5)}, ease: "sine.inOut", repeat: ${5 + g * 2} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest, 200 px). "/" line break.
// "+" glues a word to the one before (no gap): counted as one word.
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere.
// Against orphans / over-wide lines (each change keeps the meaning): hook "1998: Ein HUND / wird Bürgermeister." (86 px so the second line
// stays under 920 px), "Und es blieb nicht / bei einem.", "Der Ort: / Rabbit Hash / in Kentucky.",
// "Jede Stimme / kostet / einen DOLLAR.", "Erster / Bürgermeister: / Mischling Goofy.", "Die ERSTE / Bürgermeisterin / kam später.",
// "2020 dann: / Bulldogge Wilbur.", "Genau EINE / Stimme. / Seine eigene.", "Wen würdest du / Bürgermeister / werden lassen?".
const HOOKW = ["1998:", "Ein", "*HUND", "/", "wird", "Bürgermeister."];
const caps = [
  { id: "c01", words: HOOKW, still: true, cls: "s86" },
  { id: "c02", words: ["Und", "es", "blieb", "nicht", "/", "bei", "einem."] },
  { id: "c03", words: ["Der", "Ort:", "/", "Rabbit", "Hash", "/", "in", "Kentucky."] },
  { id: "c04", words: ["Offiziell", "nicht", "/", "mal", "eine", "Stadt."] },
  { id: "c05", words: ["Also", "wählen", "sie", "/", "einfach", "selbst."] },
  { id: "c06", words: ["Jede", "Stimme", "/", "kostet", "/", "einen", "*DOLLAR."], shake: true },
  { id: "c07", words: ["Das", "Geld", "geht", "/", "an", "den", "Ort."] },
  { id: "c08", words: ["Erster", "/", "Bürgermeister:", "/", "Mischling", "Goofy."] },
  { id: "c09", words: ["Die", "*ERSTE", "/", "Bürgermeisterin", "/", "kam", "später."] },
  { id: "c10", words: ["Ein", "Border", "Collie", "/", "namens", "Lucy", "Lou."] },
  { id: "c11", words: ["*2020", "dann:", "/", "Bulldogge", "Wilbur."] },
  { id: "c12", words: ["Über", "*13.000", "/", "Stimmen", "für", "ihn."], shake: true },
  { id: "c13", words: ["Und", "Klotz?"] },
  { id: "c14", words: ["Genau", "!EINE", "/", "Stimme.", "/", "Seine", "eigene."], shake: true },
  { id: "c15", words: ["Wen", "würdest", "du", "/", "Bürgermeister", "/", "werden", "lassen?"], hard: true },
  { id: "c16", words: HOOKW, loop: true, cls: "s86" },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const glue = (w) => w[0] === "+";
  const core = (w) => (glue(w) ? w.slice(1) : w);
  const kind = (w) => (w === "/" ? "br" : "*!".includes(core(w)[0]) && core(w).length > 1 ? core(w)[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? core(w).slice(1) : core(w)).replace(/</g, "&lt;"));
    const nx = c.words[i + 1] === "/" ? c.words[i + 2] : c.words[i + 1];
    const gl = [glue(w) ? "gl" : "", nx && glue(nx) ? "gr" : ""].filter(Boolean).join(" ");
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k] + (gl ? " " + gl : "");
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  let inner = "";
  spans.forEach((sp, i) => { inner += (i && !glue(c.words[i]) ? " " : "") + sp; });
  capHtml += `      <div id="${c.id}" class="cap clip${c.cls ? " " + c.cls : ""}" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner.replace(/ <br\/> /g, "<br/>").replace(/ <br\/>/g, "<br/>").replace(/<br\/> /g, "<br/>")}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (!glue(w)) wc++;
    if (c.still) { // frame 0: the whole hook line is already readable
      if (k) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { scale: [1, 0.95, 1], y: [0, -8, 0] }, duration: 0.4, ease: "power1.inOut" }, 0.3);\n`;
      return;
    }
    if (c.loop) { full = c.s; return; }
    const at = f2(c.s + 0.02 + n * STG);
    if (!glue(w)) n++;
    if (k) {
      // no scale overshoot: the ink of the keyword never gets wider than in its rest pose (x 80-1000 in every frame)
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: ${c.wide ? 0 : -6} }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      if (c.shake) capJs += `      tl.to("#${c.id}-w${i}", { keyframes: { x: [0, -10, 10, -6, 4, 0], rotation: [0, -3, 3, -2, 0, 0] }, duration: 0.36, ease: "none" }, ${f2(at + 0.28)});\n`;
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
  if (!c.hard) capJs += `      tl.to("#${c.id} .g", { opacity: 0, scale: 0.85, duration: ${EXIT}, ease: "power2.in" }, ${ex});\n`;
  const readable = f2(ex - full), need = Math.max(1.1, 0.35 * wc);
  report.push(`${c.id} ${wc}w ${c.s}-${c.e} full@${full.toFixed(2)} readable ${readable}s need ${need.toFixed(2)}s ${readable >= need - 1e-6 ? "ok" : "TOO SHORT"}`);
  if (readable < need - 1e-6) throw new Error(c.id + " too short");
  if (c.still && full > 1.0) throw new Error("hook not readable by 1.0 s");
}
fs.writeFileSync(path.join(OUT, "compositions", "captions.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; }
    .cap { position: absolute; left: 60px; top: 300px; width: 960px; text-align: center; font-family: 'Inter', sans-serif; font-weight: 900;
      font-size: 92px; line-height: 1.12; color: #fff; letter-spacing: 0; word-spacing: 0; }
    .w { display: inline-block; margin: 0 11px; -webkit-text-stroke: 16px ${K}; paint-order: stroke fill; text-shadow: 0 9px 0 #050814; }
    .cap.s86 { font-size: 86px; } /* hook: the ink of "wird Bürgermeister." stays inside x 80-1000 and under 920 px without a smaller word gap */
    .w.gl { margin-left: 0; } .w.gr { margin-right: 0; }
    .g { display: inline-block; }
    .kw { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 140px; line-height: 1.0; text-transform: uppercase; letter-spacing: 0.02em; }
    .pt { font-family: 'Lilita One'; font-weight: 400; color: ${YEL}; font-size: 200px; line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 16px ${K}; text-shadow: 0 14px 0 #050814; }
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

// ================= Klotz (rig from Folge 1-12; new gag: he runs for mayor - own poster, points at himself, salutes the dog) =================
// eyes always open: no mood closes the lids, no wink. The right arm never points outward to the right.
// While he holds the poster the left arm stays at 40 deg (hand on the stake). While pointing (front arm prop) the right arm
// is hidden, while saluting (front arm prop) the left arm is hidden.
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aL: 70, aR: -45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aL: 55, aR: -45 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aL: 40, aR: -40 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aL: 40, aR: -40 },
  down:       { eye: 1.14, ps: 0.75, px: -10, py: 16, bL: -20, bR: -20, tL: -4, tR: -4, mx: 0.8, my: 0.9, g: 0, aL: 55, aR: -45 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aL: 40, aR: -40 },
  jawdrop:    { eye: 1.18, ps: 0.55, px: -6, py: -8, bL: -22, bR: -22, tL: -4, tR: -4, mx: 1.1, my: 1.7, jy: 14, g: 0, aL: 60, aR: -45 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aL: 40, aR: -40 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aL: 35, aR: -35 },
  proud:      { eye: 1.04, ps: 1, px: -10, py: -10, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aL: 40, aR: -35 },
  eager:      { eye: 1.08, ps: 1.05, px: -10, py: -6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aL: 40, aR: -40 },
};
const LOOPK = C.c16[0];
const POS_ON = f2(C.c11[0] + 0.35), POS_OFF = f2(C.c14[0] + 0.05), PT_ON = f2(C.c14[0] + 0.3), PT_OFF = f2(C.c15[0] + 0.05), SAL_ON = f2(C.c15[0] + 0.45);
const moods = [
  [C.c02[0], "surprised"], [C.c03[0], "look"], [C.c04[0], "curious"], [C.c05[0], "eager"], [C.c06[0], "surprised"], [C.c07[0], "happy"],
  [C.c08[0], "impressed"], [C.c09[0], "surprised"], [C.c10[0], "happy"], [C.c11[0], "eager"], [C.c12[0], "jawdrop"], [C.c13[0], "nervous"],
  [C.c14[0], "proud"], [C.c15[0], "happy"], [f2(LOOPK + 0.03), "shock"],
];
const armL = (t, def) => (t >= POS_ON - 0.2 && t < POS_OFF ? 40 : def);

const klotzSvg = `<svg viewBox="0 0 300 330" width="100%" height="100%" overflow="visible">
  <defs>
    <clipPath id="k-clipL"><ellipse cx="108" cy="140" rx="40" ry="46"/></clipPath>
    <clipPath id="k-clipR"><ellipse cx="192" cy="140" rx="40" ry="46"/></clipPath>
  </defs>
  <g id="k-armL"><rect x="31" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="48" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
  <g id="k-armR"><rect x="235" y="186" width="34" height="84" rx="17" fill="#F06A0C" stroke="#7A2E00" stroke-width="6"/><circle cx="252" cy="270" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/></g>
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
// Klotz props: his own poster on a stake (left hand), a front arm pointing at himself, a front arm saluting, sparkles
const KPROP_POSTER = () => SV(250, 300, `<rect x="222" y="150" width="18" height="150" rx="6" fill="${WOOD_D}" stroke="${K}" stroke-width="5"/><rect x="6" y="6" width="238" height="196" rx="16" fill="${SKY}" stroke="${K}" stroke-width="7"/>
  <rect x="88" y="18" width="74" height="78" rx="24" fill="${ORANGE}" stroke="#7A2E00" stroke-width="5"/><circle cx="111" cy="52" r="11" fill="#fff"/><circle cx="139" cy="52" r="11" fill="#fff"/><circle cx="112" cy="54" r="5" fill="#141414"/><circle cx="140" cy="54" r="5" fill="#141414"/><path d="M110 76 Q125 88 140 76" fill="none" stroke="#3A0A0A" stroke-width="5" stroke-linecap="round"/>
  <text x="125" y="176" text-anchor="middle" font-family="'Lilita One'" font-size="72" fill="#fff" stroke="${K}" stroke-width="9" paint-order="stroke fill" letter-spacing="1.4">KLOTZ</text>`);
const KPROP_POINT = () => SV(150, 90, `<path d="M138 70 L56 46" stroke="#7A2E00" stroke-width="40" stroke-linecap="round"/><path d="M138 70 L56 46" stroke="#F06A0C" stroke-width="28" stroke-linecap="round"/>
  <path d="M40 36 L10 26" stroke="#7A2E00" stroke-width="20" stroke-linecap="round"/><path d="M40 36 L10 26" stroke="#FF7A1A" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="44" r="21" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6"/>`);
const KPROP_SALUTE = () => SV(130, 190, `<path d="M40 176 L66 86" stroke="#7A2E00" stroke-width="40" stroke-linecap="round"/><path d="M40 176 L66 86" stroke="#F06A0C" stroke-width="28" stroke-linecap="round"/>
  <path d="M60 60 C70 34 100 30 116 44 C122 56 110 74 92 78 C78 80 62 76 60 60 Z" fill="#FF7A1A" stroke="#7A2E00" stroke-width="6" stroke-linejoin="round"/>`);
let kJs = "";
const setMood = (m, t, dur) => {
  const p = { ...M[m] };
  p.aL = armL(t, p.aL);
  // expressions settle without overshoot (power3.out)
  const o = `duration: ${dur}, ease: "power3.out"`;
  return `      tl.to(["#k-eyeL", "#k-eyeR"], { scale: ${p.eye}, ${o} }, ${t});
      tl.to(["#k-pupL", "#k-pupR"], { x: ${p.px}, y: ${p.py}, scale: ${p.ps}, ${o} }, ${t});
      tl.to(["#k-lidL", "#k-lidR"], { scaleY: 0, duration: ${dur}, ease: "power2.out" }, ${t});
      tl.to("#k-browL", { y: ${p.bL}, rotation: ${p.tL}, ${o} }, ${t});
      tl.to("#k-browR", { y: ${p.bR}, rotation: ${-p.tR}, ${o} }, ${t});
      tl.to("#k-mouth", { scaleX: ${p.mx || 0.001}, scaleY: ${p.my || 0.001}, y: ${p.jy || 0}, opacity: ${p.g ? 0 : 1}, ${o} }, ${t});
      tl.to("#k-grin", { scale: ${p.g ? (p.gs || 1) : 0.2}, opacity: ${p.g}, ${o} }, ${t});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.04)});
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
};
const p0 = M.shock;
const PROPS = ["#k-poster", "#k-point", "#k-salute", "#k-ts0", "#k-ts1", "#k-ts2"];
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set([${PROPS.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0, x: 0, y: 0, rotation: 0 });
      gsap.set("#k-poster", { transformOrigin: "92% 76%" }); gsap.set("#k-point", { transformOrigin: "92% 78%" }); gsap.set("#k-salute", { transformOrigin: "30% 92%" });
      gsap.set(["#k-armL", "#k-armR"], { opacity: 1 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob: whole half-cycles over the film, ends where it starts
      tl.fromTo("#k-bob", { y: 0 }, { y: -12, duration: ${(LAST / 80).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: 79 }, 0);
      // hook: shocked jump
      tl.to("#k-wrap", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.9, 1.06, 1], scaleX: [1, 1.07, 0.97, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMood(m, LOOPK, 0.01) : setMood(m, f2(t + 0.03), 0.22); // at the loop the frame-0 face is there in the same frame
}
kJs += `      // GAG 1 (${POS_ON}): he runs for mayor himself - holds up his own poster KLOTZ
      tl.to("#k-poster", { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out" }, ${POS_ON});
      tl.fromTo("#k-poster", { y: 20 }, { y: 0, duration: 0.25, ease: "back.out(2)", immediateRender: false }, ${POS_ON});
      tl.to("#k-poster", { keyframes: { rotation: [0, -5, 4, 0] }, duration: 0.8, ease: "sine.inOut", repeat: 1 }, ${f2(POS_ON + 0.35)});
      tl.to("#k-poster", { keyframes: { rotation: [0, -4, 0] }, duration: 0.6, ease: "sine.inOut", repeat: 1 }, ${f2(C.c12[0] + 0.4)});
      // c13 "Und Klotz?": nervous sweat drop
      tl.to("#k-sweat", { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: "power3.out" }, ${f2(C.c13[0] + 0.15)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.5, ease: "power1.in" }, ${f2(C.c13[0] + 1.0)});
      tl.to("#k-poster", { keyframes: { opacity: [1, 0], scale: [1, 0.4], rotation: [0, -30], y: [0, 40] }, duration: 0.25, ease: "power2.in" }, ${POS_OFF});
      // GAG 2 (${PT_ON}): "genau EINE Stimme - seine eigene": he points at himself (front arm), little sparkles
      tl.set("#k-armR", { opacity: 0 }, ${PT_ON});
      tl.to("#k-point", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, ${PT_ON});
      tl.to("#k-point", { keyframes: { x: [0, -10, 0, -10, 0] }, duration: 0.8, ease: "sine.inOut", repeat: 1 }, ${f2(PT_ON + 0.25)});
${[0, 1, 2].map((i) => `      tl.fromTo("#k-ts${i}", { scale: 0, opacity: 1, rotation: 0 }, { opacity: 1, keyframes: { scale: [0, 1, 0], rotation: [0, 120] }, duration: 0.6, ease: "power1.inOut", repeat: 1, repeatDelay: 0.3, immediateRender: false }, ${f2(PT_ON + 0.2 + i * 0.2)});`).join("\n")}
      tl.to("#k-point", { opacity: 0, scale: 0.4, duration: 0.15, ease: "power2.in" }, ${f2(PT_OFF - 0.15)});
      tl.set("#k-armR", { opacity: 1 }, ${PT_OFF});
      // GAG 3 (${SAL_ON}): he salutes the dog (front arm, hand at the brow; the eyes stay open)
      tl.set("#k-armL", { opacity: 0 }, ${SAL_ON});
      tl.to("#k-salute", { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out" }, ${SAL_ON});
      tl.to("#k-wrap", { keyframes: { y: [0, -10, 0] }, duration: 0.3, ease: "sine.inOut" }, ${SAL_ON});
      tl.to("#k-salute", { keyframes: { rotation: [0, -4, 0] }, duration: 0.6, ease: "sine.inOut", repeat: 2 }, ${f2(SAL_ON + 0.3)});
      // loop (${LOOPK}): every prop off, both arms back, cheeks normal, frame-0 shock pose with the jump (frame 0 has no prop and no sweat drop)
      tl.set([${PROPS.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0, x: 0, y: 0, rotation: 0 }, ${LOOPK});
      tl.set(["#k-armL", "#k-armR"], { opacity: 1 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-wrap", { rotation: 0, y: 0 }, ${LOOPK}); tl.set("#k-sq", { scaleX: 1, scaleY: 1 }, ${LOOPK});
      tl.to("#k-wrap", { keyframes: { y: [0, -16, 0] }, duration: 0.3, ease: "none" }, ${f2(LOOPK + 0.05)});
`;
// soapbox under Klotz (viewBox 360 x 140): a wooden crate he stands on like a candidate
const SOAPBOX = SV(360, 140, `<rect x="40" y="36" width="280" height="100" rx="10" fill="${WOOD}" stroke="${K}" stroke-width="8"/><path d="M44 70 H316 M44 104 H316" stroke="${WOOD_D}" stroke-width="6"/><path d="M70 40 L120 132 M290 40 L240 132" stroke="${WOOD_D}" stroke-width="8" stroke-linecap="round"/><rect x="30" y="26" width="300" height="20" rx="6" fill="${WOOD_L}" stroke="${K}" stroke-width="7"/>`);
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    ${FONTFACE}
    #root { position: absolute; inset: 0; pointer-events: none; }
    #k-pod { position: absolute; left: 640px; top: 1730px; width: 360px; height: 140px; }
    #k-wrap { position: absolute; left: 700px; top: 1480px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-bob, #k-sq { position: absolute; inset: 0; transform-origin: 50% 100%; }
    #k-poster { position: absolute; left: -270px; top: -10px; width: 250px; height: 300px; }
    #k-point { position: absolute; left: 116px; top: 186px; width: 150px; height: 90px; }
    #k-salute { position: absolute; left: -6px; top: 6px; width: 130px; height: 190px; }
    .k-ts { position: absolute; width: 44px; height: 44px; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-pod">${SOAPBOX}</div>
    <div id="k-wrap"><div id="k-bob"><div id="k-sq">
      <div id="k-poster" class="k-prop">${KPROP_POSTER()}</div>
${klotzSvg}
      <div id="k-point" class="k-prop">${KPROP_POINT()}</div>
      <div id="k-salute" class="k-prop">${KPROP_SALUTE()}</div>
${[[-60, -30], [30, -44], [200, -20]].map(([x, y], i) => `      <div id="k-ts${i}" class="k-ts k-prop" style="left:${x}px;top:${y}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n")}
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
const sfx = [
  [0.0, "impact", 0.35], [0.0, "cheer", 0.3], [0.05, "bark", 0.4], [0.3, "boing", 0.3], [0.9, "party", 0.3], [1.6, "bark", 0.3],
  [c("c02"), "pop1", 0.4], [c("c02") + 0.4, "pop2", 0.4], [c("c02") + 0.8, "pop1", 0.4], [c("c02") + 1.0, "sparkle", 0.3], [c("c02") + 1.2, "bark2", 0.3],
  [c("c03"), "pop1", 0.4], [c("c03"), "river", 0.35], [c("c03") + 0.1, "bird", 0.3], [c("c03") + 1.3, "bird", 0.25],
  [c("c04"), "pop2", 0.35], [c("c04") + 0.4, "whoosh2", 0.35], [c("c04") + 0.65, "stamp", 0.5], [c("c04") + 0.8, "error", 0.3],
  [c("c05"), "pop1", 0.4], [c("c05") + 0.12, "pop2", 0.3], [c("c05") + 0.4, "paper", 0.35], [c("c05") + 1.1, "clunk", 0.45], [c("c05") + 1.45, "thud", 0.25],
  [c("c06"), "spin", 0.35], [c("c06") + 0.8, "whoosh2", 0.3], [c("c06") + 1.3, "coin", 0.5], [c("c06") + 1.33, "clunk", 0.4], [c("c06") + 1.5, "sparkle", 0.3], [c("c06") + 1.75, "coin", 0.35],
  [c("c07"), "pop1", 0.4], ...Array.from({ length: 6 }, (_, i) => [c("c07") + 0.3 + i * 0.3, "jingle", 0.3]), ...Array.from({ length: 6 }, (_, i) => [c("c07") + 0.95 + i * 0.3, "coin", 0.25]),
  [c("c08"), "pop2", 0.4], [c("c08") + 0.1, "bark", 0.4], [c("c08") + 0.35, "sparkle", 0.3], [c("c08") + 0.5, "fanfare", 0.3],
  [c("c09"), "pop1", 0.4], [c("c09") + 0.2, "ding", 0.3], [c("c09") + 0.6, "bark2", 0.35], [c("c10"), "shine", 0.4], [c("c10") + 0.3, "sparkle", 0.3], [c("c10") + 1.2, "shine", 0.3],
  [c("c11"), "pop2", 0.4], [c("c11") + 0.05, "fanfare", 0.35], [c("c11") + 0.3, "sparkle", 0.3], [c("c11") + 0.35, "pop1", 0.3], [c("c11") + 0.4, "bark3", 0.4],
  [c("c12"), "pop1", 0.35], ...Array.from({ length: 6 }, (_, i) => [c("c12") + 0.25 + i * 0.12, "flap", 0.35]), [c("c12") + 1.05, "cheer", 0.35], [c("c12") + 0.2, "paper", 0.25],
  [c("c13"), "cricket", 0.4], [c("c13") + 0.1, "wind", 0.35], [c("c13") + 0.3, "flap", 0.35], [c("c13") + 0.15, "hmm", 0.3],
  [c("c14") - 0.05, "impact", 0.45], [c("c14") + 0.35, "brush", 0.4], [c("c14") + 0.6, "boing", 0.35], [c("c14") + 0.6, "womp", 0.35], [c("c14") + 0.6, "sparkle", 0.3],
  [c("c15"), "pop1", 0.4], [c("c15") + 0.05, "pop2", 0.3], [c("c15") + 0.2, "hmm", 0.3], [SAL_ON, "salute", 0.35], [c("c15") + 1.3, "bark", 0.3],
  [LOOPK - 0.15, "whoosh2", 0.4], [LOOPK, "impact", 0.3], [LOOPK + 0.05, "cheer", 0.25],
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
      <audio id="music-town" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
console.log(report.join("\n"));
console.log("written", scenes.length, "scenes,", sfx.length, "sfx, lanes", lanes.length, "DUR", DUR, "cuts", scenes.slice(1).map((s) => s.start).join(","), "punch", c("c14"), "musicgap", f2(c("c14") - 0.3));
