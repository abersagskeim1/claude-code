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
