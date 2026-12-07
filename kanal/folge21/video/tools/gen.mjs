// Generator for Folge 21 "Dagen H - ein Land wechselt die Straßenseite" (Auftakt Staffel 3): writes index.html and compositions/*.html
// Usage: node tools/gen.mjs <project_dir>
// Technique from Folge 1-20 (scene helper, Klotz rig, captions with fixed word gap, id checks, exit before the cut,
// Lilita One embedded as a data URI so the check scripts measure the real font).
// Improvements kept: pop-ins without overshoot past the end size (scale with power3.out, springs only in y),
// a dot inside numbers is its own element, digits with a 16 px outline, plates for platefit, counters/plates appear as a whole,
// Klotz's bob ends at the loop exactly in the frame-0 pose, all props reset at the loop (lane, horn waves, sweat),
// every new scene is visible in its first frame, number and unit stay together (protected space).
// New in Folge 21: roads seen from above (asphalt, edge lines and dashed centre lines as smooth paths), own round cartoon cars
// (no real models, no brands), an own "H" sign (yellow disc, double ring, an arc arrow over the H), blue direction signs, a red
// double-decker as a symbol for left-hand traffic, a simplified map without flags (neighbours with right arrows), a ballot box with
// falling ballots, a bar chart (> 80 % NEIN), a pile of ballots and a swinging stamp TROTZDEM, an alarm clock at ten to five with a
// moon, traffic lights that turn red and cars that brake, the lane change, a glowing H sign, a plate HÖGERTRAFIK, a crossing with
// question marks, an accident bar that sinks and slowly rises again (hourglass), a fork in the road with two direction signs.
// Klotz gag: Klotz sits in a toy car seen from behind (it drives away from us like the cars seen from above, so left = left in the picture)
// and has turned round to us. Until the switch he drives in the left lane; after the switch he stays there by mistake, honks confused, and
// at "Und das Chaos?" he hops over to the right lane (>= 40 px from the centre line). At the loop he is back in the frame-0 lane and pose.
// Scene graphics stay in x 110-970 and above y 1425 (Klotz box with car and horn: x 268-628 resp. 604-964 after the hop, y 1470-1840).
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
const MINT = "#4FE0B0", PINK = "#FF6FB5", SEA = "#5BB8E8", BLUE = "#2F6FD6", LILAC = "#8F86E8";
const GOLD = "#FFC93C", BROWN = "#A0622D", PAPER = "#FFF6E3", INK = "#C9CFE6";
const ASPH = "#454B66", ASPHD = "#373C55", GLASS = "#BFE6FF", TYRE = "#1E2233", POLE = "#A7B0D3", MAPN = "#7C86B8";

// ================= timing: one row per caption; cuts on whole tenths =================
const CD = [["c01", 2.6], ["c02", 2.0], ["c03", 1.8], ["c04", 2.4], ["c05", 2.4], ["c06", 2.4], ["c07", 2.4], ["c08", 2.3], ["c09", 2.0],
  ["c10", 2.2], ["c11", 2.4], ["c12", 2.4], ["c13", 1.6], ["c14", 2.4], ["c15", 2.2], ["c16", 2.8], ["c17", 0.6]];
const C = {};
{ let t = 0; for (const [id, d] of CD) { C[id] = [f2(t), f2(t + d)]; t += d; } }
export const DUR = C.c17[1];
const LAST = f2(DUR - 1 / 30);
const T = {
  hook: C.c01, links: C.c02, england: C.c03, nachbarn: C.c04, urne: C.c05, balken: C.c06, trotzdem: C.c07, uhr: C.c08, stopp: C.c09,
  wechsel: C.c10, dagenh: C.c11, hoeger: C.c12, chaos: C.c13, sanken: C.c14, weile: C.c15, frage: [C.c16[0], DUR],
};
const S = (k) => [T[k][0], f2(T[k][1] - T[k][0])];
const scenes = [];

// ================= drawing helpers =================
const SV = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible"${extra}>${inner}</svg>`;
const SPARK = (col = YEL) => SV(100, 100, `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
const circ = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)} A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)} Z`;
const abs = (l, t, w, h) => `position:absolute;left:${l}px;top:${t}px;width:${w}px;${h != null ? `height:${h}px;` : ""}`;

// ---------- a road seen from above (w x h): asphalt, solid edge lines, dashed centre line (all smooth paths) ----------
const ROADG = (w, h, o = {}) => `<path d="${rr(0, 0, w, h, 34)}" fill="${ASPH}" stroke="${K}" stroke-width="8"/>
  ${o.tintL ? `<path d="${rr(18, 14, w / 2 - 24, h - 28, 22)}" fill="${YEL}" opacity=".22"/>` : ""}${o.tintR ? `<path d="${rr(w / 2 + 6, 14, w / 2 - 24, h - 28, 22)}" fill="${YEL}" opacity=".22"/>` : ""}
  <path d="M26 30 V${h - 30} M${w - 26} 30 V${h - 30}" fill="none" stroke="#E8EAF4" stroke-width="8" stroke-linecap="round"/>
  <path d="M${w / 2} 40 V${h - 40}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="44 40"/>`;
const ROAD = (w, h, o) => SV(w, h, ROADG(w, h, o));
// a painted lane arrow (white, pointing up) for a lane, 80 x 150
const LANEARROW = SV(80, 150, `<path d="M40 146 V52" stroke="#fff" stroke-width="20" stroke-linecap="round" fill="none" opacity=".85"/><path d="M10 64 L40 10 L70 64 Z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round" opacity=".85"/>`);

// ---------- own cartoon car seen from above (120 x 200, nose up): round body, glass, roof, lights; brake lights with id ----------
const CAR = (p, col) => SV(120, 200, `${[[4, 34], [96, 34], [4, 126], [96, 126]].map(([x, y]) => `<path d="${rr(x, y, 20, 44, 9)}" fill="${TYRE}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(12, 4, 96, 192, 40)}" fill="${col}" stroke="${K}" stroke-width="7"/>
  <path d="M38 26 Q60 18 82 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>
  <path d="M28 70 Q60 54 92 70 L88 96 Q60 88 32 96 Z" fill="${GLASS}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(32, 102, 56, 44, 14)}" fill="#fff" opacity=".22"/>
  <path d="M32 152 Q60 160 88 152 L86 170 Q60 176 34 170 Z" fill="${GLASS}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${circ(34, 17, 8)}" fill="#FFF3B0" stroke="${K}" stroke-width="4"/><path d="${circ(86, 17, 8)}" fill="#FFF3B0" stroke="${K}" stroke-width="4"/>
  <path d="${rr(24, 182, 22, 10, 5)}" fill="#A8323C" stroke="${K}" stroke-width="3"/><path d="${rr(74, 182, 22, 10, 5)}" fill="#A8323C" stroke="${K}" stroke-width="3"/>
  <g id="${p}-bl" opacity="0"><path d="${circ(35, 187, 17)}" fill="${RED}" opacity=".45"/><path d="${circ(85, 187, 17)}" fill="${RED}" opacity=".45"/><path d="${rr(24, 182, 22, 10, 5)}" fill="#FF5A5A"/><path d="${rr(74, 182, 22, 10, 5)}" fill="#FF5A5A"/></g>`);
const CARW = 96, CARH = 160; // car div size (scale 0.8)

// ---------- curved arrow from the left lane (bottom left) to the right lane (top right), 300 x 300 ----------
const ARROWC = (col = YEL) => SV(300, 300, `<path d="M70 286 C70 170 220 170 222 84" fill="none" stroke="${K}" stroke-width="48" stroke-linecap="round"/>
  <path d="M70 286 C70 170 220 170 222 84" fill="none" stroke="${col}" stroke-width="30" stroke-linecap="round"/>
  <path d="M170 96 L222 16 L274 96 Q222 80 170 96 Z" fill="${col}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`);

// ---------- own "H" sign: yellow disc, a double ring, a Lilita H (rendered size <= 140 px, smaller than the punchline) ----------
const HSIGN = (fsz = 110) => SV(200, 200, `<path d="${circ(100, 100, 94)}" fill="${YEL}" stroke="${K}" stroke-width="10"/>
  <path d="${circ(100, 100, 78)}" fill="none" stroke="${K}" stroke-width="5"/>
  <text x="100" y="${f1(100 + fsz * 0.42)}" text-anchor="middle" font-family="Lilita One" font-size="${fsz}" fill="${K}" letter-spacing="0">H</text>`);
// ---------- round blue direction sign with a white arrow (dir 1 = right, -1 = left), 200 x 200 ----------
const DIRSIGN = (dir = 1) => SV(200, 200, `<path d="${circ(100, 100, 94)}" fill="${BLUE}" stroke="${K}" stroke-width="10"/><path d="${circ(100, 100, 80)}" fill="none" stroke="#fff" stroke-width="6"/>
  <g transform="${dir < 0 ? "translate(200 0) scale(-1 1)" : ""}"><path d="M48 100 H136" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/><path d="M112 62 L152 100 L112 138" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/></g>`);
const POLECSS = `background:${POLE};border:6px solid ${K};border-radius:14px;`;
const EXCL = (col = RED) => SV(60, 120, `<path d="${rr(18, 6, 24, 74, 12)}" fill="${col}" stroke="${K}" stroke-width="6"/><path d="${circ(30, 102, 13)}" fill="${col}" stroke="${K}" stroke-width="6"/>`);
const QBADGE = SV(130, 130, `<path d="${circ(65, 65, 58)}" fill="${YEL}" stroke="${K}" stroke-width="8"/><path d="M42 50 C42 22 90 20 90 48 C90 66 66 66 66 84" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="${circ(66, 106, 9)}" fill="${K}"/>`);
const SPARKS = (p, pts, size = 56) => pts.map(([x, y], i) => `      <div id="${p}-s${i}" class="spk" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;">${SPARK(i % 2 ? "#fff" : YEL)}</div>`).join("\n");
// a traffic light (front view, 110 x 270), lit red / yellow overlays with ids
const TLIGHT = (p) => SV(110, 270, `<path d="${rr(6, 6, 98, 258, 30)}" fill="#2A2F45" stroke="${K}" stroke-width="8"/>
  <path d="${circ(55, 56, 32)}" fill="#5A2A30" stroke="${K}" stroke-width="5"/><path d="${circ(55, 135, 32)}" fill="#5A4E2A" stroke="${K}" stroke-width="5"/><path d="${circ(55, 214, 32)}" fill="#2A4A30" stroke="${K}" stroke-width="5"/>
  <g id="${p}-r" opacity="0"><path d="${circ(55, 56, 29)}" fill="${RED}"/><path d="M42 44 Q50 36 60 38" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>
  <g id="${p}-y"><path d="${circ(55, 135, 29)}" fill="${YEL}"/><path d="M42 123 Q50 115 60 117" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>`);
// ballot paper with a cross (140 x 100)
const BALLOT = (rot = 0) => SV(140, 100, `<g transform="rotate(${rot} 70 50)"><path d="${rr(6, 6, 128, 88, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="6"/>
  <path d="M24 30 H70 M24 52 H62 M24 72 H74" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="${rr(86, 26, 34, 34, 6)}" fill="#fff" stroke="${K}" stroke-width="5"/>
  <path d="M92 32 L114 54 M114 32 L92 54" stroke="${RED}" stroke-width="7" stroke-linecap="round"/></g>`);

// ---------- plates ----------
const STK = `filter: drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 14px 0 rgba(0,0,0,.35));`;
const LILITA64 = fs.readFileSync(path.join(OUT, "assets", "fonts", "LilitaOne-latin.woff2")).toString("base64");
const FONTFACE = `@font-face{font-family:'Lilita One';src:url('data:font/woff2;base64,${LILITA64}') format('woff2'),url('assets/fonts/LilitaOne-latin.woff2') format('woff2');font-weight:400;font-style:normal;font-display:block;}`;
const LBL = (size, col = K) => `font-family:'Lilita One';font-size:${size}px;line-height:1;color:${col};white-space:nowrap;text-align:center;letter-spacing:0.02em;word-spacing:0;`;
// the dot inside a number is its own element; gap in em (plates 0.08 em, captions 0.02 em)
const NUMDOT = (t, g = 0.08) => t.replace(/(\d)\.(\d)/g, `$1<span class="nd" style="display:inline-block;margin:0 ${g}em;">.</span>$2`);
// white text gets a dark outline: 16 px when the label holds digits, else 10 px
const plate = (id, l, t, w, h, txt, size = 80, bg = `background:${CREAM};`, col = K, extra = "") => {
  const rows = txt.split("|"), lh = Math.round(size * 1.02), top = Math.round((h - 14 - lh * rows.length) / 2) + 4;
  const sw = /\d/.test(txt.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")) ? 16 : 10;
  return `      <div id="${id}" class="plate" style="${abs(l, t, w, h)}${bg}">${extra}<div id="${id}-t" style="position:absolute;left:0;top:${top}px;width:100%;${LBL(size, col)}line-height:${lh}px;${col === "#fff" ? `-webkit-text-stroke:${sw}px ${K};paint-order:stroke fill;` : ""}">${rows.map((r) => NUMDOT(r)).join("<br/>")}</div></div>`;
};
// pop-in without overshoot: scale grows to exactly 1 (power3.out); an optional spring is only in y
const pop = (sel, at, from = 0.7, d = 0.3, rot = 0, dy = 0) => `      tl.fromTo("${sel}", { scale: ${from}, rotation: ${rot} }, { scale: 1, rotation: 0, duration: ${d}, ease: "power3.out", immediateRender: true }, ${at});` +
  (dy ? `\n      tl.fromTo("${sel}", { y: ${dy} }, { y: 0, duration: ${d}, ease: "back.out(2.2)", immediateRender: true }, ${at});` : "");
// a whole plate (or counter) appears as one piece: scale + opacity together
const popWhole = (sel, at, rot = 0, rotTo = 0) => `      tl.fromTo("${sel}", { scale: 0.6, opacity: 0, rotation: ${rot} }, { scale: 1, opacity: 1, rotation: ${rotTo}, duration: 0.25, ease: "power3.out", immediateRender: true }, ${at});`;
// endless idle loop: keyframes over whole periods inside [t0, t0 + d]
const loopKF = (sel, kf, t0, d, per0, extra = "") => { const n = Math.max(1, Math.round(d / per0)), per = f2(d / n);
  return `      tl.to("${sel}", { keyframes: ${kf}, duration: ${per}, ease: "sine.inOut", repeat: ${n - 1}${extra} }, ${t0});`; };
const twinkle = (p, n, t0, d, extra = "") => Array.from({ length: n }, (_, i) => `      gsap.set("#${p}-s${i}", { transformOrigin: "50% 50%" });
${loopKF(`#${p}-s${i}`, "{ scale: [1, 0.6, 1], rotation: [0, 45, 90] }", t0, d, 0.7 + i * 0.12, extra)}`).join("\n");
const carDiv = (id, cx, cy, col, extra = "") => `      <div id="${id}" class="car" style="${abs(f1(cx - CARW / 2), f1(cy - CARH / 2), CARW, CARH)}${extra}">${CAR(id, col)}</div>`;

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
    .car { position: absolute; transform-origin: 50% 50%; }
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

// ================= HOOK picture (frame 0 = thumbnail motif): a road from above, two cars in the middle of the lane change with big arrows,
// the H sign on the left, a blue right-arrow sign on the right =================
const HOOKSTARS = [[250, 1100], [830, 1100], [130, 1360]];
const RD = [300, 790, 480, 616]; // road box used by several scenes
const hookCss = (p) => `
   #${p}-rd{${abs(...RD)}}
   #${p}-hs{${abs(110, 800, 180, 180)}transform-origin:50% 100%;}
   #${p}-hp{${abs(185, 968, 30, 300)}${POLECSS}}
   #${p}-ds{${abs(790, 800, 180, 180)}transform-origin:50% 100%;}
   #${p}-dp{${abs(865, 968, 30, 300)}${POLECSS}}
   #${p}-a0{${abs(330, 1110, 230, 230)}transform-origin:50% 50%;}
   #${p}-a1{${abs(330, 820, 230, 230)}transform-origin:50% 50%;}`;
const HOOKCARS = [[660, 1210, RED], [665, 920, MINT]];
const hookBody = (p) => `      <div id="${p}-rd">${ROAD(RD[2], RD[3])}</div>
      <div id="${p}-hp"></div><div id="${p}-hs" class="${p}-stk">${HSIGN()}</div>
      <div id="${p}-dp"></div><div id="${p}-ds" class="${p}-stk">${DIRSIGN(1)}</div>
      <div id="${p}-a0">${ARROWC()}</div>
      <div id="${p}-a1">${ARROWC()}</div>
${HOOKCARS.map(([x, y, c], i) => carDiv(`${p}-c${i}`, x - 70, y, c, "")).join("\n")}
${SPARKS(p, HOOKSTARS, 50)}`;
// idle motion of the hook picture from t0 for d seconds (frame 0 and the loop piece start with the same values)
const hookSet = (p) => HOOKCARS.map((_, i) => `      gsap.set("#${p}-c${i}", { rotation: 24 });`).join("\n");
const hookIdle = (p, t0, d) => { const ex = t0 === 0 ? "" : ", immediateRender: false";
  return `${HOOKCARS.map((_, i) => loopKF(`#${p}-c${i}`, "{ x: [0, 14, 0], y: [0, -10, 0] }", t0, d, 0.9 + i * 0.2, ex)).join("\n")}
${loopKF(`#${p}-a0`, "{ scale: [1, 1.06, 1] }", t0, d, 0.8, ex)}
${loopKF(`#${p}-a1`, "{ scale: [1, 1.06, 1] }", t0, d, 0.8, ex)}
${loopKF(`#${p}-hs`, "{ rotation: [0, -3, 0, 3, 0] }", t0, d, 1.4, ex)}
${loopKF(`#${p}-ds`, "{ rotation: [0, 3, 0, -3, 0] }", t0, d, 1.4, ex)}
${twinkle(p, HOOKSTARS.length, t0, d, ex)}`; };
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Strasse von oben, Autos im Spurwechsel, Pfeile, H-Schild", s, d, hookCss(p), hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookIdle(p, 0, d)}`, { kb: false }));
}

// ================= LINKS: the road, the left lane glows, cars drive up on the left, one comes down on the right (c02) =================
{
  const p = "links";
  const [s, d] = S(p);
  scenes.push(scene(p, "Linksverkehr: Autos auf der linken Spur", s, d,
    `#links-rd{${abs(...RD)}}
     #links-cp{${abs(RD[0] + 8, RD[1] + 8, RD[2] - 16, RD[3] - 16)}overflow:hidden;border-radius:28px;}
     #links-la{${abs(80, 440, 80, 150)}}
     #links-lb{${abs(80, 60, 80, 150)}}`,
    `      <div id="links-rd" class="links-stk">${ROAD(RD[2], RD[3], { tintL: true })}</div>
      <div id="links-cp">
        <div id="links-la">${LANEARROW}</div><div id="links-lb">${LANEARROW}</div>
${carDiv("links-c0", 112, 330, YEL)}
${carDiv("links-c1", 112, 690, SEA)}
${carDiv("links-c2", 352, 200, PINK)}
      </div>
${SPARKS(p, [[220, 900], [860, 1250]], 50)}`,
    `${pop("#links-rd", 0, 0.92, 0.25)}
      gsap.set("#links-c2", { rotation: 180 });
      // the left lane drives up, the oncoming car drives down on the right
      tl.fromTo("#links-c0", { y: 0 }, { y: -520, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#links-c1", { y: 0 }, { y: -520, duration: ${d}, ease: "none", immediateRender: true }, 0);
      tl.fromTo("#links-c2", { y: 0 }, { y: 520, duration: ${d}, ease: "none", immediateRender: true }, 0);
${loopKF("#links-la", "{ opacity: [1, 0.5, 1] }", 0.2, f2(d - 0.3), 0.6)}
${loopKF("#links-lb", "{ opacity: [1, 0.5, 1] }", 0.2, f2(d - 0.3), 0.6)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= ENGLAND: a red double-decker (own shape) rolls to the left, a round blue sign with a left arrow (c03) =================
{
  const p = "england";
  const [s, d] = S(p);
  const BUS = SV(560, 380, `<path d="${rr(20, 20, 520, 300, 40)}" fill="${RED}" stroke="${K}" stroke-width="9"/>
    <path d="M40 170 H520" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".9"/>
    ${[0, 1, 2, 3].map((i) => `<path d="${rr(70 + i * 112, 50, 88, 80, 16)}" fill="${GLASS}" stroke="${K}" stroke-width="6"/>`).join("")}
    ${[0, 1, 2].map((i) => `<path d="${rr(170 + i * 112, 196, 88, 70, 16)}" fill="${GLASS}" stroke="${K}" stroke-width="6"/>`).join("")}
    <path d="${rr(48, 196, 82, 116, 14)}" fill="#C92A2A" stroke="${K}" stroke-width="6"/><path d="M89 204 V304" stroke="${K}" stroke-width="5"/>
    <path d="${circ(42, 290, 12)}" fill="#FFF3B0" stroke="${K}" stroke-width="5"/>
    <path d="M70 34 H300" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>
    ${[130, 430].map((x) => `<path d="${circ(x, 322, 46)}" fill="${TYRE}" stroke="${K}" stroke-width="8"/><path d="${circ(x, 322, 18)}" fill="${POLE}" stroke="${K}" stroke-width="5"/>`).join("")}`);
  scenes.push(scene(p, "Roter Doppeldecker, Schild mit Pfeil links", s, d,
    `#england-bu{${abs(150, 990, 560, 380)}transform-origin:50% 100%;}
     #england-sg{${abs(730, 810, 210, 210)}transform-origin:50% 100%;}
     #england-sp{${abs(820, 1005, 30, 400)}${POLECSS}}
     #england-rd{${abs(130, 1378, 600, 26)}background:${ASPH};border:5px solid ${K};border-radius:13px;}`,
    `      <div id="england-rd"></div>
      <div id="england-sp"></div><div id="england-sg" class="england-stk">${DIRSIGN(-1)}</div>
      <div id="england-bu" class="england-stk">${BUS}</div>
${SPARKS(p, [[250, 880], [640, 900]], 50)}`,
    `${pop("#england-bu", 0, 0.85, 0.3, 0, 24)}
${pop("#england-sg", 0, 0.7, 0.3, -10)}
${pop("#england-rd", 0, 0.9, 0.25)}
      // the bus rolls a little to the left and bounces
      tl.to("#england-bu", { x: -30, duration: ${f2(d - 0.2)}, ease: "sine.inOut" }, 0.1);
${loopKF("#england-bu", "{ scaleY: [1, 0.98, 1] }", 0.35, f2(d - 0.45), 0.35)}
${loopKF("#england-sg", "{ rotation: [0, -4, 0, 4, 0] }", 0.35, f2(d - 0.45), 1.2)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= NACHBARN: a simplified map without flags (no labels): the middle country glows yellow with a left arrow,
// its neighbours get right arrows (c04) =================
{
  const p = "nachbarn";
  const [s, d] = S(p);
  const MW = 740, MH = 640, SC = 0.85, ML = 225, MT = 800;
  const NOR = "M70 600 C60 520 90 440 130 370 C170 300 200 220 250 140 C290 80 340 40 400 20 C380 70 330 120 300 180 C270 240 250 300 240 370 C230 440 200 520 150 590 C120 615 90 620 70 600 Z";
  const SWE = "M240 370 C250 300 270 240 300 180 C330 120 380 70 400 20 C430 40 440 90 430 140 C420 200 440 250 430 320 C420 400 400 470 360 530 C330 580 290 610 260 600 C240 560 236 440 240 370 Z";
  const FIN = "M470 110 C520 90 570 100 600 150 C640 210 660 290 650 370 C640 440 600 490 540 510 C500 520 470 490 470 440 C470 370 450 310 455 250 C460 190 450 140 470 110 Z";
  const DEN = "M160 632 C170 606 220 600 244 616 C262 632 252 652 228 656 C200 660 166 656 160 632 Z";
  const MAP = SV(MW, MH, `<path d="${rr(-10, -10, MW + 20, MH + 40, 44)}" fill="#2D5C96" stroke="${K}" stroke-width="8"/>
    <path d="M520 560 C560 548 600 572 640 560 M40 120 C80 108 120 132 160 120 M560 40 C600 28 640 52 680 40" fill="none" stroke="#5C8BC8" stroke-width="7" stroke-linecap="round"/>
    <path d="${NOR}" fill="${MAPN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${FIN}" fill="${MAPN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${DEN}" fill="${MAPN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M110 520 C130 460 160 400 200 330 M520 160 C560 220 590 300 590 380" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".25"/>`);
  const SWEM = SV(MW, MH, `<path d="${SWE}" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M290 220 C320 160 360 110 395 60" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`);
  const BADGE = (dir, col) => SV(120, 120, `<path d="${circ(60, 60, 54)}" fill="${col}" stroke="${K}" stroke-width="8"/><g transform="${dir < 0 ? "translate(120 0) scale(-1 1)" : ""}"><path d="M30 60 H84" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M68 36 L92 60 L68 84" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  const B = [[150, 430, 1, "nachbarn-b0"], [560, 310, 1, "nachbarn-b1"], [300, 560, 1, "nachbarn-b2"], [350, 320, -1, "nachbarn-bs"]];
  scenes.push(scene(p, "Vereinfachte Karte, Nachbarn mit Pfeil rechts", s, d,
    `#nachbarn-mp{${abs(ML, MT, f1(MW * SC), f1(MH * SC))}}
     #nachbarn-sw{${abs(ML, MT, f1(MW * SC), f1(MH * SC))}transform-origin:${f1(340 * SC)}px ${f1(330 * SC)}px;}
     ${B.map(([x, y, , id], i) => `#${id}{${abs(f1(ML + x * SC - (i === 2 ? 40 : 52)), f1(MT + y * SC - (i === 2 ? 40 : 52)), i === 2 ? 80 : 104, i === 2 ? 80 : 104)}transform-origin:50% 50%;}`).join("\n     ")}`,
    `      <div id="nachbarn-mp" class="nachbarn-stk">${MAP}</div>
      <div id="nachbarn-sw" class="nachbarn-stk">${SWEM}</div>
${B.map(([, , dir, id]) => `      <div id="${id}" class="nachbarn-stk">${BADGE(dir, dir < 0 ? RED : MINT)}</div>`).join("\n")}`,
    `${pop("#nachbarn-mp", 0, 0.9, 0.3)}
${pop("#nachbarn-sw", 0, 0.9, 0.3)}
      // the middle country keeps its left arrow, then the neighbours light up one after the other with right arrows
${popWhole("#nachbarn-bs", 0.05)}
${popWhole("#nachbarn-b0", 0.4)}
${popWhole("#nachbarn-b1", 0.6)}
${popWhole("#nachbarn-b2", 0.8)}
${loopKF("#nachbarn-sw", "{ scale: [1, 1.03, 1] }", 0.4, f2(d - 0.5), 0.6)}
${[0, 1, 2].map((i) => loopKF(`#nachbarn-b${i}`, "{ x: [0, 12, 0] }", f2(0.7 + i * 0.2), f2(d - 0.8 - i * 0.2), 0.5)).join("\n")}`));
}

// ================= URNE: a ballot box, three ballots drop into the slot (c05, the date badge 1955 is in the caption) =================
{
  const p = "urne";
  const [s, d] = S(p);
  const BOX = SV(440, 400, `<path d="M40 110 H400 L378 390 H62 Z" fill="${LILAC}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M70 130 L86 370" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".3"/>
    <path d="${rr(130, 190, 180, 130, 22)}" fill="${CREAM}" stroke="${K}" stroke-width="7"/>
    <path d="M166 290 C166 250 214 250 214 214" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M196 222 L214 196 L232 222 Z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M274 290 C274 250 226 250 226 226" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round" opacity="0"/>
    <path d="${rr(16, 40, 408, 78, 24)}" fill="#ECEFFA" stroke="${K}" stroke-width="9"/><path d="${rr(140, 64, 160, 26, 13)}" fill="${K}"/>`);
  scenes.push(scene(p, "Wahlurne, Stimmzettel fallen hinein", s, d,
    `#urne-bx{${abs(320, 990, 440, 400)}transform-origin:50% 100%;}
     #urne-cp{${abs(380, 780, 320, 286)}overflow:hidden;}
     ${[0, 1, 2].map((i) => `#urne-p${i}{${abs(90, -110, 140, 100)}transform-origin:50% 50%;}`).join("\n     ")}`,
    `      <div id="urne-bx" class="urne-stk">${BOX}</div>
      <div id="urne-cp">
${[0, 1, 2].map((i) => `        <div id="urne-p${i}">${BALLOT([-8, 6, -3][i])}</div>`).join("\n")}
      </div>
${SPARKS(p, [[230, 1100], [850, 1120], [210, 1350]], 50)}`,
    `${pop("#urne-bx", 0, 0.85, 0.3, 0, 26)}
      // ballot 0 is already in sight at the cut; all three fall into the slot one after the other (clipped at the slot)
${[0, 1, 2].map((i) => `      tl.fromTo("#urne-p${i}", { y: ${i === 0 ? 150 : 0}, rotation: ${[-10, 8, -4][i]} }, { y: 420, rotation: 0, duration: 0.55, ease: "power2.in", immediateRender: true }, ${f2(i * 0.45)});`).join("\n")}
${[0, 1, 2].map((i) => `      tl.to("#urne-bx", { keyframes: { scaleY: [1, 0.96, 1], scaleX: [1, 1.02, 1] }, duration: 0.2, ease: "none" }, ${f2(i * 0.45 + 0.5)});`).join("\n")}
${twinkle(p, 3, 0.1, f2(d - 0.2))}`));
}

// ================= BALKEN: a bar chart - a tall red NEIN bar with the plate "> 80 % NEIN", a small JA bar (c06) =================
{
  const p = "balken";
  const [s, d] = S(p);
  scenes.push(scene(p, "Balken: > 80 % NEIN", s, d,
    `#balken-ax{${abs(160, 1382, 760, 22)}background:${CREAM};border:6px solid ${K};border-radius:11px;}
     #balken-b0{${abs(250, 960, 230, 430)}background:${RED};border:8px solid ${K};border-radius:20px 20px 6px 6px;transform-origin:50% 100%;}
     #balken-b1{${abs(620, 1290, 230, 100)}background:${MINT};border:8px solid ${K};border-radius:20px 20px 6px 6px;transform-origin:50% 100%;}
     #balken-h0{${abs(24, 20, 30, 360)}border-radius:15px;background:#fff;opacity:.3;}
     #balken-pl{transform-origin:50% 100%;}
     #balken-pj{transform-origin:50% 100%;}`,
    `      <div id="balken-ax" class="balken-stk"></div>
      <div id="balken-b0" class="balken-stk"><div id="balken-h0"></div></div>
      <div id="balken-b1" class="balken-stk"></div>
${plate("balken-pl", 150, 806, 520, 120, "&gt;&nbsp;80&nbsp;%&nbsp;NEIN", 76, `background:${CREAM};`).replace(";NEIN", `;<span style="color:${RED};">NEIN</span>`)}
${plate("balken-pj", 655, 1146, 160, 112, "JA", 76, `background:${CREAM};`)}`,
    `${pop("#balken-ax", 0, 0.95, 0.2)}
      // both bars are in sight at the cut and grow; the plates appear as a whole
      tl.fromTo("#balken-b0", { scaleY: 0.55 }, { scaleY: 1, duration: 0.6, ease: "power3.out", immediateRender: true }, 0);
      tl.fromTo("#balken-b1", { scaleY: 0.55 }, { scaleY: 1, duration: 0.5, ease: "power3.out", immediateRender: true }, 0.05);
${popWhole("#balken-pl", 0.45)}
${popWhole("#balken-pj", 0.45)}
${loopKF("#balken-pl", "{ y: [0, -8, 0] }", 0.8, f2(d - 0.9), 0.7)}
${loopKF("#balken-b0", "{ scaleY: [1, 0.985, 1] }", 0.7, f2(d - 0.8), 0.6)}`));
}

// ================= TROTZDEM: a pile of NEIN ballots; a stamp swings in from the top right and leaves TROTZDEM (c07) =================
{
  const p = "trotzdem";
  const [s, d] = S(p);
  const HIT = 0.42;
  const STAMP = SV(200, 300, `<path d="${circ(100, 46, 40)}" fill="${BROWN}" stroke="${K}" stroke-width="8"/><path d="M84 40 Q96 28 112 32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
    <path d="M80 82 H120 L126 196 H74 Z" fill="${BROWN}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${rr(20, 192, 160, 64, 18)}" fill="#5A5F7A" stroke="${K}" stroke-width="8"/><path d="${rr(28, 252, 144, 30, 10)}" fill="${RED}" stroke="${K}" stroke-width="7"/>`);
  scenes.push(scene(p, "Stapel NEIN-Stimmzettel, Stempel TROTZDEM", s, d,
    `#trotzdem-sh{position:absolute;inset:0;}
     ${[[200, 1090], [300, 1040], [180, 990], [310, 940], [240, 890]].map(([x, y], i) => `#trotzdem-p${i}{${abs(x + 40, y, 420, 300)}}`).join("\n     ")}
     #trotzdem-im{transform-origin:50% 50%;}
     #trotzdem-st{${abs(440, 790, 200, 300)}transform-origin:50% 90%;}`,
    `      <div id="trotzdem-sh">
${[-6, 4, -2, 7, -4].map((r, i) => `      <div id="trotzdem-p${i}" class="trotzdem-stk">${SV(420, 300, `<g transform="rotate(${r} 210 150)"><path d="${rr(10, 10, 400, 280, 16)}" fill="${PAPER}" stroke="${K}" stroke-width="8"/><path d="M50 70 H220 M50 130 H190 M50 190 H230" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="${rr(270, 80, 90, 90, 12)}" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M286 96 L344 154 M344 96 L286 154" stroke="${RED}" stroke-width="12" stroke-linecap="round"/></g>`)}</div>`).join("\n")}
${plate("trotzdem-im", 250, 1080, 560, 132, "TROTZDEM", 92, `background:rgba(255,59,59,.12);border-color:${RED};border-width:10px;`, RED)}
      </div>
      <div id="trotzdem-st" class="trotzdem-stk">${STAMP}</div>`,
    `${[0, 1, 2, 3, 4].map((i) => pop(`#trotzdem-p${i}`, f2(i * 0.03), 0.9, 0.25, 0, 20)).join("\n")}
      // the stamp swings in on an arc from the top right and slams onto the pile
      tl.fromTo("#trotzdem-st", { x: 170, y: 20, rotation: 30 }, { keyframes: { x: [170, 110, 30, 0], y: [20, -10, 50, 100], rotation: [30, 24, 8, 0] }, duration: ${HIT}, ease: "power1.in", immediateRender: true }, 0);
      tl.to("#trotzdem-st", { keyframes: { scaleY: [1, 0.86, 1.02, 1], scaleX: [1, 1.06, 0.99, 1] }, duration: 0.22, ease: "none" }, ${HIT});
      // the imprint is there as a whole the moment the stamp lifts off it
      gsap.set("#trotzdem-im", { rotation: -7, opacity: 0 });
      tl.to("#trotzdem-st", { x: 170, y: 0, rotation: 14, duration: 0.35, ease: "power2.out" }, ${f2(HIT + 0.22)});
      tl.set("#trotzdem-im", { opacity: 1 }, ${f2(HIT + 0.22)});
      tl.fromTo("#trotzdem-im", { scale: 1.12 }, { scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, ${f2(HIT + 0.22)});
      tl.to("#trotzdem-sh", { keyframes: { x: [0, -12, 9, -5, 2, 0], y: [0, 7, -4, 2, 0, 0] }, duration: 0.4, ease: "sine.inOut" }, ${HIT});
${loopKF("#trotzdem-st", "{ y: [0, -10, 0] }", f2(HIT + 0.6), f2(d - HIT - 0.7), 0.5)}`));
}

// ================= UHR: an alarm clock at ten to five (minute hand creeps from 4:48 to 4:50), a moon and stars (c08) =================
{
  const p = "uhr";
  const [s, d] = S(p);
  const CX = 240, CY = 290;
  const TICKS = Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180, big = i % 3 === 0, r0 = big ? 140 : 152, r1 = 176;
    return `<path d="M${f1(CX + r0 * Math.sin(a))} ${f1(CY - r0 * Math.cos(a))} L${f1(CX + r1 * Math.sin(a))} ${f1(CY - r1 * Math.cos(a))}" stroke="${K}" stroke-width="${big ? 14 : 8}" stroke-linecap="round"/>`; }).join("");
  const CLOCK = SV(480, 520, `<path d="M150 470 L120 510 M330 470 L360 510" stroke="${K}" stroke-width="18" stroke-linecap="round"/>
    <g id="uhr-bl"><path d="M70 120 A62 62 0 0 1 170 48 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>
    <g id="uhr-br"><path d="M410 120 A62 62 0 0 0 310 48 Z" fill="${GOLD}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>
    <path d="${circ(CX, CY, 200)}" fill="${RED}" stroke="${K}" stroke-width="10"/>
    <path d="${circ(CX, CY, 182)}" fill="${CREAM}" stroke="${K}" stroke-width="7"/>
    <path d="M110 180 A160 160 0 0 1 200 126" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
    ${TICKS}
    <g id="uhr-hh"><path d="M${CX} ${CY + 18} V${CY - 105}" stroke="${K}" stroke-width="22" stroke-linecap="round"/></g>
    <g id="uhr-mh"><path d="M${CX} ${CY + 24} V${CY - 150}" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M${CX} ${CY + 18} V${CY - 140}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>
    <path d="${circ(CX, CY, 18)}" fill="${GOLD}" stroke="${K}" stroke-width="6"/>`);
  const MOON = SV(140, 140, `<path d="M96 12 A62 62 0 1 0 128 104 A50 50 0 1 1 96 12 Z" fill="#FFF3B0" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Wecker kurz vor fuenf, Mond", s, d,
    `#uhr-ck{${abs(330, 800, 440, 477)}transform-origin:50% 60%;}
     #uhr-mo{${abs(140, 830, 140, 140)}transform-origin:50% 50%;}`,
    `      <div id="uhr-mo" class="uhr-stk">${MOON}</div>
      <div id="uhr-ck" class="uhr-stk">${CLOCK}</div>
${SPARKS(p, [[200, 1080], [880, 900], [860, 1250], [180, 1320]], 46)}`,
    `      gsap.set("#uhr-hh", { svgOrigin: "${CX} ${CY}", rotation: 144 }); gsap.set("#uhr-mh", { svgOrigin: "${CX} ${CY}", rotation: 288 });
      gsap.set("#uhr-bl", { svgOrigin: "120 90" }); gsap.set("#uhr-br", { svgOrigin: "360 90" });
${pop("#uhr-ck", 0, 0.85, 0.3, -6, 24)}
${pop("#uhr-mo", 0, 0.7, 0.3, -20)}
      // 4:48 -> 4:50 in two ticks (hour hand 144 -> 145 deg), the bells rattle
      tl.to("#uhr-mh", { rotation: 294, duration: 0.12, ease: "back.out(3)" }, 0.6);
      tl.to("#uhr-mh", { rotation: 300, duration: 0.12, ease: "back.out(3)" }, 1.2);
      tl.to("#uhr-hh", { rotation: 145, duration: 0.8, ease: "none" }, 0.6);
      tl.to("#uhr-bl", { keyframes: { rotation: [0, -8, 8, -8, 8, 0] }, duration: 0.4, ease: "none" }, 1.35);
      tl.to("#uhr-br", { keyframes: { rotation: [0, 8, -8, 8, -8, 0] }, duration: 0.4, ease: "none" }, 1.35);
      tl.to("#uhr-ck", { keyframes: { rotation: [0, -2, 2, -2, 2, 0] }, duration: 0.4, ease: "none" }, 1.35);
${loopKF("#uhr-mo", "{ rotation: [0, 6, 0] }", 0.35, f2(d - 0.45), 1.0)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= STOPP: traffic lights turn red, all cars brake and stand still, brake lights glow (c09) =================
{
  const p = "stopp";
  const [s, d] = S(p);
  const CS = [["stopp-c0", 112, 520, YEL, 0, -260], ["stopp-c1", 112, 210, SEA, 0, -220], ["stopp-c2", 352, 140, PINK, 180, 230], ["stopp-c3", 352, 470, MINT, 180, 200]];
  scenes.push(scene(p, "Ampeln rot, alle Autos halten an", s, d,
    `#stopp-rd{${abs(...RD)}}
     #stopp-cp{${abs(RD[0] + 8, RD[1] + 8, RD[2] - 16, RD[3] - 16)}overflow:hidden;border-radius:28px;}
     #stopp-l0{${abs(140, 820, 110, 270)}} #stopp-p0{${abs(180, 1080, 30, 330)}${POLECSS}}
     #stopp-l1{${abs(830, 820, 110, 270)}} #stopp-p1{${abs(870, 1080, 30, 330)}${POLECSS}}`,
    `      <div id="stopp-rd" class="stopp-stk">${ROAD(RD[2], RD[3])}</div>
      <div id="stopp-cp">
${CS.map(([id, x, y, c]) => carDiv(id, x, y, c)).join("\n")}
      </div>
      <div id="stopp-p0"></div><div id="stopp-l0" class="stopp-stk">${TLIGHT("stopp-l0")}</div>
      <div id="stopp-p1"></div><div id="stopp-l1" class="stopp-stk">${TLIGHT("stopp-l1")}</div>`,
    `${pop("#stopp-rd", 0, 0.92, 0.25)}
${pop("#stopp-l0", 0, 0.8, 0.25)}
${pop("#stopp-l1", 0, 0.8, 0.25)}
${CS.map(([id, , , , r, dy]) => `      gsap.set("#${id}", { rotation: ${r} });
      tl.fromTo("#${id}", { y: ${-dy} }, { y: 0, duration: 0.9, ease: "power2.out", immediateRender: true }, 0);
      tl.to("#${id}-bl", { opacity: 1, duration: 0.1, ease: "none" }, 0.45);`).join("\n")}
      // yellow, then red; the stopped cars rock once
      tl.set(["#stopp-l0-y", "#stopp-l1-y"], { opacity: 0 }, 0.35);
      tl.set(["#stopp-l0-r", "#stopp-l1-r"], { opacity: 1 }, 0.35);
${CS.map(([id]) => `      tl.to("#${id}", { keyframes: { scaleY: [1, 0.96, 1] }, duration: 0.25, ease: "sine.inOut" }, 0.9);`).join("\n")}
${loopKF("#stopp-l0-r", "{ opacity: [1, 0.7, 1] }", 0.5, f2(d - 0.6), 0.5)}
${loopKF("#stopp-l1-r", "{ opacity: [1, 0.7, 1] }", 0.5, f2(d - 0.6), 0.5)}`));
}

// ================= WECHSEL: the cars change sides - they move from the left to the right lane, one big yellow arrow left -> right (c10) =================
{
  const p = "wechsel";
  const [s, d] = S(p);
  const CS = [["wechsel-c0", 112, 470, YEL, 0, 1], ["wechsel-c1", 112, 170, SEA, 0, 1]];
  const ARH = SV(440, 160, `<path d="M36 80 H300" fill="none" stroke="${K}" stroke-width="64" stroke-linecap="round"/><path d="M36 80 H300" fill="none" stroke="${YEL}" stroke-width="42" stroke-linecap="round"/><path d="M286 14 L420 80 L286 146 Q306 80 286 14 Z" fill="${YEL}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Autos wechseln die Spur", s, d,
    `#wechsel-rd{${abs(...RD)}}
     #wechsel-cp{${abs(RD[0] + 8, RD[1] + 8, RD[2] - 16, RD[3] - 16)}overflow:hidden;border-radius:28px;}
     #wechsel-a0{${abs(320, 1020, 440, 160)}transform-origin:0% 50%;}`,
    `      <div id="wechsel-rd" class="wechsel-stk">${ROAD(RD[2], RD[3])}</div>
      <div id="wechsel-cp">
${CS.map(([id, x, y, c]) => carDiv(id, x, y, c)).join("\n")}
      </div>
      <div id="wechsel-a0">${ARH}</div>
${SPARKS(p, [[200, 900], [880, 1300]], 50)}`,
    `${pop("#wechsel-rd", 0, 0.92, 0.25)}
${popWhole("#wechsel-a0", 0.1)}
${CS.map(([id, , , , r, dir], i) => `      gsap.set("#${id}", { rotation: ${r} });
      tl.to("#${id}", { keyframes: { x: [0, ${dir * 120}, ${dir * 240}], rotation: [${r}, ${r + dir * 24}, ${r}] }, duration: 0.9, ease: "sine.inOut" }, ${f2(0.2 + i * 0.12)});
      tl.fromTo("#${id}", { y: 0 }, { y: ${r ? 160 : -160}, duration: ${d}, ease: "none", immediateRender: true }, 0);`).join("\n")}
${loopKF("#wechsel-a0", "{ x: [0, 16, 0] }", 0.4, f2(d - 0.5), 0.5)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= DAGEN H: the big H sign (H rendered at 132 px) lights up - glow rings run outwards, sparkles (c11) =================
{
  const p = "dagenh";
  const [s, d] = S(p);
  scenes.push(scene(p, "H-Schild leuchtet", s, d,
    `#dagenh-sg{${abs(340, 800, 400, 400)}transform-origin:50% 50%;}
     #dagenh-gl{${abs(340, 800, 400, 400)}border-radius:50%;background:radial-gradient(circle, rgba(255,240,160,.9) 0%, rgba(255,210,63,.45) 45%, rgba(255,210,63,0) 70%);transform-origin:50% 50%;}
     #dagenh-po{${abs(522, 1180, 36, 226)}${POLECSS}}
     ${[0, 1, 2].map((i) => `#dagenh-r${i}{${abs(350, 810, 380, 380)}border-radius:50%;border:12px solid ${YEL};opacity:0;transform-origin:50% 50%;}`).join("\n     ")}`,
    `      <div id="dagenh-po" class="dagenh-stk"></div>
${[0, 1, 2].map((i) => `      <div id="dagenh-r${i}"></div>`).join("\n")}
      <div id="dagenh-gl"></div>
      <div id="dagenh-sg" class="dagenh-stk">${HSIGN(66)}</div>
${SPARKS(p, [[220, 900], [860, 900], [200, 1250], [880, 1250]], 54)}`,
    `${pop("#dagenh-sg", 0, 0.8, 0.3, -8, 0)}
      gsap.set("#dagenh-gl", { opacity: 0.4, scale: 1 });
      // the sign lights up: the glow swells, rings run outwards (each ring: one pass per period, faded out at both ends)
      tl.to("#dagenh-gl", { opacity: 1, scale: 1.25, duration: 0.3, ease: "power2.out" }, 0.2);
${loopKF("#dagenh-gl", "{ scale: [1.25, 1.15, 1.25] }", 0.5, f2(d - 0.6), 0.6)}
${[0, 1, 2].map((i) => `      tl.fromTo("#dagenh-r${i}", { scale: 1, opacity: 0 }, { keyframes: { scale: [1, 1.2, 1.4], opacity: [0, 0.8, 0] }, duration: 0.9, ease: "none", immediateRender: true }, ${f2(0.2 + i * 0.4)});`).join("\n")}
${loopKF("#dagenh-sg", "{ rotation: [0, -3, 0, 3, 0] }", 0.35, f2(d - 0.45), 1.0)}
${twinkle(p, 4, 0.1, f2(d - 0.2))}`));
}

// ================= HOEGER: a blue plate HÖGERTRAFIK, below a road with a car in the right lane and a right-arrow sign (c12) =================
{
  const p = "hoeger";
  const [s, d] = S(p);
  scenes.push(scene(p, "Schild HOEGERTRAFIK, Auto rechts", s, d,
    `#hoeger-rd{${abs(420, 1010, 300, 396)}}
     #hoeger-cp{${abs(428, 1018, 284, 380)}overflow:hidden;border-radius:28px;}
     #hoeger-la{${abs(178, 220, 80, 150)}}
     #hoeger-sg{${abs(160, 1040, 190, 190)}transform-origin:50% 100%;}
     #hoeger-sp{${abs(240, 1220, 30, 186)}${POLECSS}}
     #hoeger-pl{transform-origin:50% 50%;}`,
    `${plate("hoeger-pl", 170, 806, 740, 156, "HÖGERTRAFIK", 100, `background:${BLUE};`, "#fff", `<div id="hoeger-in" style="position:absolute;left:10px;top:10px;right:10px;bottom:10px;border:6px solid #fff;border-radius:10px;"></div>`)}
      <div id="hoeger-rd" class="hoeger-stk">${ROAD(300, 396, { tintR: true })}</div>
      <div id="hoeger-cp">
        <div id="hoeger-la">${LANEARROW}</div>
${carDiv("hoeger-c0", 214, 260, MINT)}
      </div>
      <div id="hoeger-sp"></div><div id="hoeger-sg" class="hoeger-stk">${DIRSIGN(1)}</div>
${SPARKS(p, [[860, 1100], [820, 1330]], 50)}`,
    `${popWhole("#hoeger-pl", 0)}
${pop("#hoeger-rd", 0, 0.9, 0.25)}
${pop("#hoeger-sg", 0.05, 0.7, 0.3, 10)}
      tl.fromTo("#hoeger-c0", { y: 220 }, { y: -160, duration: ${d}, ease: "none", immediateRender: true }, 0);
${loopKF("#hoeger-la", "{ opacity: [1, 0.5, 1] }", 0.2, f2(d - 0.3), 0.6)}
${loopKF("#hoeger-pl", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 0.3, f2(d - 0.4), 1.2)}
${loopKF("#hoeger-sg", "{ x: [0, 10, 0] }", 0.4, f2(d - 0.5), 0.5)}
${twinkle(p, 2, 0.1, f2(d - 0.2))}`));
}

// ================= CHAOS: a crossing from above, cars at odd angles, question badges pop above them, a warning triangle wobbles (c13) =================
{
  const p = "chaos";
  const [s, d] = S(p);
  const CW = 740, CH = 560;
  const CROSS = SV(CW, CH, `<path d="M0 200 H${CW} V400 H0 Z M280 0 H460 V${CH} H280 Z" fill="${ASPH}"/>
    <path d="${rr(4, 200, CW - 8, 200, 30)}" fill="${ASPH}" stroke="${K}" stroke-width="8"/><path d="${rr(280, 4, 180, CH - 8, 30)}" fill="${ASPH}" stroke="${K}" stroke-width="8"/>
    <path d="${rr(284, 204, 172, 192, 10)}" fill="${ASPH}"/>
    <path d="M30 300 H250 M490 300 H${CW - 30} M370 30 V170 M370 430 V${CH - 30}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="36 30"/>`);
  const TRI = SV(180, 160, `<path d="M78 12 Q90 -4 102 12 L172 134 Q180 154 160 154 H20 Q0 154 8 134 Z" fill="${YEL}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
    <path d="${rr(82, 48, 16, 60, 8)}" fill="${K}"/><path d="${circ(90, 128, 10)}" fill="${K}"/>`);
  const CS = [["chaos-c0", 170, 1080, RED, 70], ["chaos-c1", 520, 930, SEA, 200], ["chaos-c2", 660, 1180, YEL, -40]];
  scenes.push(scene(p, "Kreuzung, Fragezeichen, Warndreieck", s, d,
    `#chaos-cr{${abs(170, 790, CW, CH)}}
     #chaos-tr{${abs(720, 800, 180, 160)}transform-origin:50% 100%;}
     ${CS.map(([id, x, y], i) => `#chaos-q${i}{${abs(x + [40, 30, 50][i], y - [150, 150, 170][i], 100, 100)}transform-origin:50% 100%;}`).join("\n     ")}`,
    `      <div id="chaos-cr" class="chaos-stk">${CROSS}</div>
${CS.map(([id, x, y, c]) => carDiv(id, x + 60, y, c)).join("\n")}
      <div id="chaos-tr" class="chaos-stk">${TRI}</div>
${CS.map((_, i) => `      <div id="chaos-q${i}" class="chaos-stk">${QBADGE}</div>`).join("\n")}`,
    `${pop("#chaos-cr", 0, 0.92, 0.25)}
${CS.map(([id, , , , r]) => `      gsap.set("#${id}", { rotation: ${r} });
${loopKF(`#${id}`, `{ rotation: [${r}, ${r + 8}, ${r}, ${r - 8}, ${r}] }`, 0, f2(d - 0.1), 0.7)}`).join("\n")}
${pop("#chaos-tr", 0, 0.7, 0.25, -10)}
${CS.map((_, i) => popWhole(`#chaos-q${i}`, f2(0.15 + i * 0.15))).join("\n")}
${loopKF("#chaos-tr", "{ rotation: [0, -6, 0, 6, 0] }", 0.3, f2(d - 0.4), 0.6)}`));
}

// ================= SANKEN: the accident bar sinks, the crash icon on top rides down, a big green arrow points down (c14, punchline) =================
const BARH = 470, BART = 920, BARL = 270;
const CRASH = (p) => `<div id="${p}-cx" style="${abs(BARL - 40, BART - 120, 280, 110)}">
        <div id="${p}-k0" class="car" style="${abs(34, -38, 76, 126)}">${CAR(p + "-k0", RED)}</div>
        <div id="${p}-k1" class="car" style="${abs(170, -38, 76, 126)}">${CAR(p + "-k1", SEA)}</div>
        <div id="${p}-kx" class="spk" style="${abs(100, -6, 80, 80)}">${SPARK(YEL)}</div>
      </div>`;
const crashSet = (p) => `      gsap.set("#${p}-k0", { rotation: 90 }); gsap.set("#${p}-k1", { rotation: -90 }); gsap.set("#${p}-kx", { transformOrigin: "50% 50%" });`;
const barCss = (p) => `#${p}-ax{${abs(160, 1382, 680, 22)}background:${CREAM};border:6px solid ${K};border-radius:11px;}
     #${p}-bar{${abs(BARL, BART, 200, BARH)}background:${RED};border:8px solid ${K};border-radius:20px 20px 6px 6px;transform-origin:50% 100%;}
     #${p}-bh{${abs(22, 20, 28, BARH - 60)}border-radius:14px;background:#fff;opacity:.3;}`;
{
  const p = "sanken";
  const [s, d] = S(p);
  const HIT = 0.32, LOW = 0.42;
  const ARD = SV(200, 460, `<path d="M100 20 V330" stroke="${K}" stroke-width="70" stroke-linecap="round"/><path d="M100 20 V330" stroke="${MINT}" stroke-width="46" stroke-linecap="round"/>
    <path d="M22 300 L100 440 L178 300 Q100 330 22 300 Z" fill="${MINT}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`);
  scenes.push(scene(p, "Unfall-Balken sinkt, gruener Pfeil nach unten", s, d,
    `#sanken-sh{position:absolute;inset:0;}
     ${barCss(p)}
     #sanken-ar{${abs(640, 860, 200, 460)}transform-origin:50% 0%;}`,
    `      <div id="sanken-sh">
      <div id="sanken-ax" class="sanken-stk"></div>
      <div id="sanken-bar" class="sanken-stk"><div id="sanken-bh"></div></div>
      ${CRASH(p)}
      <div id="sanken-ar" class="sanken-stk">${ARD}</div>
      </div>`,
    `${crashSet(p)}
${pop("#sanken-ax", 0, 0.95, 0.2)}
${pop("#sanken-ar", 0, 0.8, 0.25)}
      // the bar sinks (in sight at the cut at full height), the crash icon rides down on its top
      tl.fromTo("#sanken-bar", { scaleY: 1 }, { scaleY: ${LOW}, duration: 0.5, ease: "power3.in", immediateRender: true }, 0.05);
      tl.fromTo("#sanken-cx", { y: 0 }, { y: ${f1(BARH * (1 - LOW))}, duration: 0.5, ease: "power3.in", immediateRender: true }, 0.05);
      tl.to("#sanken-sh", { keyframes: { y: [0, 10, -6, 3, 0] }, duration: 0.4, ease: "none" }, ${f2(HIT + 0.23)});
      tl.fromTo("#sanken-ar", { scaleY: 0.7 }, { keyframes: { scaleY: [0.7, 1.08, 1] }, duration: 0.5, ease: "power2.out", immediateRender: true }, 0.05);
${loopKF("#sanken-ar", "{ y: [0, 14, 0] }", 0.7, f2(d - 0.8), 0.55)}
${loopKF("#sanken-kx", "{ scale: [1, 0.7, 1], rotation: [0, 45, 90] }", 0.7, f2(d - 0.8), 0.6)}`));
}

// ================= WEILE: the same bar slowly rises again, an hourglass runs (c15) =================
{
  const p = "weile";
  const [s, d] = S(p);
  const LOW = 0.42, HI = 0.86;
  const HG = SV(200, 300, `<path d="${rr(20, 6, 160, 28, 12)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/><path d="${rr(20, 266, 160, 28, 12)}" fill="${BROWN}" stroke="${K}" stroke-width="7"/>
    <path d="M44 34 H156 C156 110 112 128 112 150 C112 172 156 190 156 266 H44 C44 190 88 172 88 150 C88 128 44 110 44 34 Z" fill="#DDEFFF" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
    <g id="weile-st"><path d="M58 60 H142 C138 100 108 118 100 140 C92 118 62 100 58 60 Z" fill="${GOLD}"/></g>
    <g id="weile-sb"><path d="M100 196 C120 210 146 236 150 260 H50 C54 236 80 210 100 196 Z" fill="${GOLD}"/></g>
    <path d="M100 140 V258" stroke="${GOLD}" stroke-width="5" stroke-dasharray="8 8"/>`);
  scenes.push(scene(p, "Balken steigt langsam wieder, Sanduhr", s, d,
    `${barCss(p)}
     #weile-hg{${abs(650, 880, 200, 300)}transform-origin:50% 50%;}
     #weile-au{${abs(560, 1220, 280, 120)}}`,
    `      <div id="weile-ax" class="weile-stk"></div>
      <div id="weile-bar" class="weile-stk"><div id="weile-bh"></div></div>
      ${CRASH(p)}
      <div id="weile-hg" class="weile-stk">${HG}</div>`,
    `${crashSet(p)}
      gsap.set("#weile-st", { svgOrigin: "100 140" }); gsap.set("#weile-sb", { svgOrigin: "100 260" });
${pop("#weile-ax", 0, 0.95, 0.2)}
${pop("#weile-hg", 0, 0.7, 0.3, 180)}
      // the bar starts where it sank to and slowly climbs back, the crash icon rides along
      tl.fromTo("#weile-bar", { scaleY: ${LOW} }, { scaleY: ${HI}, duration: ${f2(d - 0.2)}, ease: "sine.inOut", immediateRender: true }, 0.05);
      tl.fromTo("#weile-cx", { y: ${f1(BARH * (1 - LOW))} }, { y: ${f1(BARH * (1 - HI))}, duration: ${f2(d - 0.2)}, ease: "sine.inOut", immediateRender: true }, 0.05);
      tl.fromTo("#weile-st", { scaleY: 1 }, { scaleY: 0.25, duration: ${f2(d - 0.4)}, ease: "none", immediateRender: true }, 0.3);
      tl.fromTo("#weile-sb", { scaleY: 0.2 }, { scaleY: 1, duration: ${f2(d - 0.4)}, ease: "none", immediateRender: true }, 0.3);
${loopKF("#weile-kx", "{ scale: [1, 0.7, 1], rotation: [0, 45, 90] }", 0.2, f2(d - 0.3), 0.6)}`));
}

// ================= FRAGE + loop: a fork in the road with a left and a right sign, a question badge, a little car that cannot decide;
// then the hook picture again (c16 + c17) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const FW = 760, FH = 560;
  const FP = "M380 468 V370 C380 280 230 230 180 90 M380 370 C380 280 530 230 580 90";
  const FORK = SV(FW, FH, `<path d="${FP}" fill="none" stroke="${K}" stroke-width="176" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${FP}" fill="none" stroke="${ASPH}" stroke-width="160" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${FP}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="34 30"/>`);
  const hookIds = [`#${p}-rd`, `#${p}-hs`, `#${p}-hp`, `#${p}-ds`, `#${p}-dp`, `#${p}-a0`, `#${p}-a1`, ...HOOKCARS.map((_, i) => `#${p}-c${i}`), ...HOOKSTARS.map((_, i) => `#${p}-s${i}`)];
  const own = ["#frage-fk", "#frage-l", "#frage-lp", "#frage-r", "#frage-rp", "#frage-qb", "#frage-cc"];
  scenes.push(scene(p, "Weggabelung mit zwei Schildern, Frage, Loop", s, d, hookCss(p) + `
     #frage-fk{${abs(160, 790, FW, FH)}}
     #frage-l{${abs(130, 1110, 170, 170)}transform-origin:50% 100%;} #frage-lp{${abs(200, 1268, 30, 150)}${POLECSS}}
     #frage-r{${abs(780, 1110, 170, 170)}transform-origin:50% 100%;} #frage-rp{${abs(850, 1268, 30, 150)}${POLECSS}}
     #frage-qb{${abs(475, 860, 130, 130)}transform-origin:50% 50%;}`,
    hookBody(p) + `
      <div id="frage-fk" class="frage-stk">${FORK}</div>
      <div id="frage-lp"></div><div id="frage-l" class="frage-stk">${DIRSIGN(-1)}</div>
      <div id="frage-rp"></div><div id="frage-r" class="frage-stk">${DIRSIGN(1)}</div>
      <div id="frage-qb" class="frage-stk">${QBADGE}</div>
${carDiv("frage-cc", 540, 1200, MINT)}`,
    `${hookSet(p)}
      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${pop("#frage-fk", 0, 0.92, 0.25)}
${pop("#frage-l", 0, 0.7, 0.3, -10)}
${pop("#frage-r", 0, 0.7, 0.3, 10)}
${pop("#frage-cc", 0, 0.85, 0.25)}
      tl.fromTo("#frage-qb", { scale: 0.3, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.3, ease: "power3.out", immediateRender: true }, 0.3);
${loopKF("#frage-qb", "{ y: [0, 12, 0] }", 0.6, f2(LOOP - 0.65), 0.6)}
      // the little car cannot decide: it turns left, right, left ...
${loopKF("#frage-cc", "{ rotation: [0, -20, 0, 20, 0] }", 0.3, f2(LOOP - 0.35), 1.1)}
${loopKF("#frage-l", "{ rotation: [0, -4, 0] }", 0.4, f2(LOOP - 0.45), 0.9)}
${loopKF("#frage-r", "{ rotation: [0, 4, 0] }", 0.4, f2(LOOP - 0.45), 0.9)}
      // loop (${LOOP}): hard switch in one frame - fork, signs and car gone, hook picture in its frame-0 pose
      tl.set([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0 }, ${LOOP});
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});
${hookIdle(p, LOOP, f2(d - LOOP))}`,
    { exit: false, kb: false }));
}

// ================= background: night blue with faint stars that twinkle in whole periods (loop-seamless); at the bottom Klotz's own
// little two-lane road (front view, smooth edge and lane lines) =================
{
  const RS = mulberry32(21);
  const ST = Array.from({ length: 26 }, () => ({ x: 20 + Math.floor(RS() * 1040), y: 40 + Math.floor(RS() * 1100), r: 2 + Math.floor(RS() * 4), a: 0.25 + RS() * 0.4 }));
  const TW = ST.slice(0, 10);
  const P = LAST + 1 / 30;
  fs.writeFileSync(path.join(OUT, "compositions", "bg.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #0E1530; }
    #bg-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #0B1128 0%, #16204A 55%, #263066 82%, #2E3A72 100%); }
    #bg-st, #bg-gr { position: absolute; left: 0; top: 0; }
  </style>
  <div id="root" data-composition-id="bg" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="bg-sky"></div>
    <svg id="bg-st" width="1080" height="1920" viewBox="0 0 1080 1920">
${ST.map((q, i) => `      <path id="bg-t${i}" d="${circ(q.x, q.y, q.r)}" fill="#fff" opacity="${f2(q.a)}"/>`).join("\n")}
    </svg>
    <svg id="bg-gr" width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M0 1590 H1080 V1920 H0 Z" fill="#2B3152"/>
      <path d="M0 1590 H1080" stroke="#7F88B8" stroke-width="6"/>
      <path d="M352 1600 C340 1720 328 1820 318 1920 M984 1600 C988 1720 992 1820 996 1920" fill="none" stroke="#C9CEE8" stroke-width="8" stroke-linecap="round" opacity=".7"/>
      <path d="M660 1606 C660 1720 660 1820 660 1920" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="40 36" opacity=".85"/>
      <path d="M30 1700 C120 1690 200 1716 280 1706" fill="none" stroke="#3C4472" stroke-width="7" stroke-linecap="round"/>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // ten stars twinkle: whole periods over the film, so the last frame leads straight back into frame 0
${TW.map((q, i) => `      tl.fromTo("#bg-t${i}", { opacity: ${f2(q.a)} }, { opacity: 0.05, duration: ${(P / (2 * (3 + (i % 4)))).toFixed(5)}, ease: "sine.inOut", yoyo: true, repeat: ${2 * (3 + (i % 4)) - 1} }, 0);`).join("\n")}
      window.__timelines["bg"] = tl;
    })();
  </script>
</template>
`);
}

// ================= captions =================
// "*" keyword (yellow Lilita, 140 px), "!" punchline (largest Lilita, PT px). "/" line break. "~" protected space (number and unit stay together).
// "#" date badge (red pill, 80 px Lilita, white digits with a 16 px outline): a dateline, not a caption word (not in the 6-word limit),
// but its words count for the reading time.
// Fixed word gap: every word has 11 px margins. No negative letter spacing anywhere. Body 88 px + 1.5 % letter spacing.
// Against orphans, over-wide lines (> 920 px) and > 6 words (each change keeps the meaning):
// "Aber die / Nachbarn / fahren rechts." (3 lines: "Aber die Nachbarn" is 920+ px), "1955: Volksabstimmung." -> badge 1955 + "Das Volk / stimmt ab."
// ("Volksabstimmung." alone would be an orphan), "Über 80 % / stimmen: NEIN." ("stimmen DAGEGEN." is 1100 px, "DAGEGEN." alone an orphan;
// NEIN = dagegen), "TROTZDEM: / Die Regierung / macht es." ("macht es trotzdem." is 960 px), "3. September 1967, früh morgens." -> badge
// "3. September 1967" + "Früh morgens.", "Das Land heißt den Tag: Dagen H." (7 words) -> "Der Tag heißt: / DAGEN H.",
// "H wie Högertrafik: Rechtsverkehr." -> "H wie Högertrafik: / RECHTS fahren." ("Rechtsverkehr." alone would be an orphan),
// "Würdest DU die / Seite wechseln?" (keyword on the viewer), "Und das Chaos?" plain (keyword line would be 980 px).
// Punchline "SANKEN" at PT px: the largest type in the film (keywords 140, H sign 128, badges 80); "SANKEN sogar." must stay <= 920 px.
const HOOKW = ["#1967", "/", "Ein", "ganzes", "*LAND", "/", "fährt", "rüber."];
const caps = [
  { id: "c01", words: HOOKW, still: true },
  { id: "c02", words: ["Schweden", "fuhr", "/", "damals", "*LINKS."] },
  { id: "c03", words: ["Wie", "in", "England."] },
  { id: "c04", words: ["Aber", "die", "/", "Nachbarn", "/", "fahren", "rechts."] },
  { id: "c05", words: ["#1955", "/", "Das", "Volk", "/", "stimmt", "ab."] },
  { id: "c06", words: ["Über", "80~%", "/", "stimmen:", "*NEIN."], shake: true },
  { id: "c07", words: ["*TROTZDEM:", "/", "Die", "Regierung", "/", "macht", "es."] },
  { id: "c08", words: ["#3.~September~1967", "/", "Früh", "morgens."] },
  { id: "c09", words: ["Alle", "Autos", "/", "halten", "an."] },
  { id: "c10", words: ["Und", "wechseln", "/", "die", "*SEITE."] },
  { id: "c11", words: ["Der", "Tag", "heißt:", "/", "*DAGEN", "*H."] },
  { id: "c12", words: ["H", "wie", "Högertrafik:", "/", "*RECHTS", "fahren."] },
  { id: "c13", words: ["Und", "das", "Chaos?"] },
  { id: "c14", words: ["Die", "Unfälle", "/", "!SANKEN", "sogar."], shake: "y" },
  { id: "c15", words: ["Zumindest", "für", "/", "eine", "Weile."] },
  { id: "c16", words: ["Würdest", "*DU", "die", "/", "Seite", "wechseln?"], hard: true },
  { id: "c17", words: HOOKW, loop: true },
].map((c) => ({ ...c, s: C[c.id][0], e: C[c.id][1] }));
const STG = 0.055, PD = 0.2, KD = 0.22, EXIT = 0.12;
let capHtml = "", capJs = "";
const report = [];
for (const c of caps) {
  const d = f2(c.e - c.s);
  const track = caps.indexOf(c) % 2;
  const kind = (w) => (w === "/" ? "br" : "*!#".includes(w[0]) && w.length > 1 ? w[0] : "");
  const spans = c.words.map((w, i) => {
    const k = kind(w);
    if (k === "br") return `<br/>`;
    const txt = NUMDOT((k ? w.slice(1) : w).replace(/</g, "&lt;"), 0.02).replace(/~/g, "&nbsp;");
    if (k === "#") return `<span id="${c.id}-yr" class="yr">${txt}</span>`;
    const cls = { "*": "w kw", "!": "w pt", "": "w" }[k];
    return `<span id="${c.id}-o${i}" class="${cls}"><span id="${c.id}-w${i}" class="g">${txt}</span></span>`;
  });
  const inner = spans.join(" ").replace(/ <br\/> /g, "<br/>");
  capHtml += `      <div id="${c.id}" class="cap clip" data-start="${c.s}" data-duration="${d}" data-track-index="${track}" data-layout-allow-overlap>${inner}</div>\n`;
  capJs += `      // ${c.id}\n`;
  let full = c.s, n = 0, wc = 0, bw = 0;
  c.words.forEach((w, i) => {
    const k = kind(w);
    if (k === "br") return;
    if (k === "#") { // the date badge appears as a whole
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
    const at = f2(c.s + 0.02 + n * STG);
    n++;
    if (k) {
      capJs += `      tl.fromTo("#${c.id}-w${i}", { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: ${KD}, ease: "power3.out" }, ${at});\n`;
      capJs += `      tl.fromTo("#${c.id}-o${i}", { y: 22 }, { y: 0, duration: ${KD}, ease: "back.out(2.6)" }, ${at});\n`;
      // the punchline only jumps (y), no sideways shake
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
const PT = +(process.env.PT || 150); // punchline size: the largest type in the film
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

// ================= Klotz (rig from Folge 1-20; new: he sits in a toy car, front view; gag: wrong lane, honk, hop) =================
const M = {
  shock:      { eye: 1.12, ps: 0.6, px: 0, py: 0, bL: -18, bR: -18, tL: -6, tR: -6, mx: 1, my: 1.1, g: 0, aR: -45, aL: 45 },
  surprised:  { eye: 1.08, ps: 0.8, px: 0, py: 6, bL: -16, bR: -16, tL: 0, tR: 0, mx: 0.55, my: 0.6, g: 0, aR: -40, aL: 30 },
  curious:    { eye: 1.05, ps: 1.1, px: -14, py: -10, bL: -18, bR: -4, tL: 0, tR: 0, mx: 0.5, my: 0.35, g: 0, aR: -40, aL: 10 },
  look:       { eye: 1.06, ps: 1.0, px: -14, py: -12, bL: -14, bR: -14, tL: -4, tR: -4, mx: 0.5, my: 0.5, g: 0, aR: -30, aL: 20 },
  impressed:  { eye: 1.05, ps: 0.9, px: -6, py: -4, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0.45, my: 0.45, g: 0, aR: -40, aL: 40 },
  nervous:    { eye: 1.1, ps: 0.7, px: 10, py: 4, bL: -8, bR: -22, tL: 8, tR: -6, mx: 0.6, my: 0.35, g: 0, aR: -40, aL: 15 },
  // confused after the switch: pupils to the side (the other cars), brows uneven
  confused:   { eye: 1.1, ps: 0.75, px: -16, py: 0, bL: -22, bR: -6, tL: -8, tR: 10, mx: 0.5, my: 0.4, g: 0, aR: -40, aL: 45 },
  happy:      { eye: 1.04, ps: 1, px: 0, py: 0, bL: -10, bR: -10, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.8, aR: -35, aL: 35 },
  eager:      { eye: 1.08, ps: 1.05, px: -10, py: -6, bL: -16, bR: -16, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.75, aR: -40, aL: 60 },
  proud:      { eye: 1.04, ps: 1, px: -16, py: 2, bL: -12, bR: -12, tL: -4, tR: -4, mx: 0, my: 0, g: 1, gs: 0.9, aR: -50, aL: 75 },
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
// the toy car seen from BEHIND (250 x 130; it drives away from us like the cars seen from above, so left of the driver = left in the
// picture): open little car, rear body with two red tail lights, a bumper, a little exhaust pipe, wheels. Klotz sits in it and has
// turned round to us over his shoulder (his face stays visible).
const KCAR = `<svg viewBox="0 0 250 130" width="100%" height="100%" overflow="visible">
  <path d="${rr(4, 70, 46, 60, 16)}" fill="${TYRE}" stroke="${K}" stroke-width="7"/><path d="${rr(200, 70, 46, 60, 16)}" fill="${TYRE}" stroke="${K}" stroke-width="7"/>
  <path d="M8 30 C8 14 24 8 44 8 H206 C226 8 242 14 242 30 V92 C242 106 232 112 218 112 H32 C18 112 8 106 8 92 Z" fill="${SEA}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 22 H160" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
  <path d="${rr(22, 40, 48, 26, 12)}" fill="${RED}" stroke="${K}" stroke-width="6"/><path d="${rr(180, 40, 48, 26, 12)}" fill="${RED}" stroke="${K}" stroke-width="6"/>
  <path d="M32 48 H50 M190 48 H208" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="${rr(96, 44, 58, 26, 10)}" fill="#3F7FB8" stroke="${K}" stroke-width="5"/>
  <path d="${rr(20, 96, 210, 22, 11)}" fill="${POLE}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(52, 112, 30, 16, 8)}" fill="#7A8098" stroke="${K}" stroke-width="5"/>
</svg>`;
// the bulb horn: a red rubber ball, a short tube and a brass funnel that opens to the left (an oval mouth)
const KHORN = `<svg viewBox="0 0 80 50" width="100%" height="100%" overflow="visible">
  <path d="M34 22 H46 V30 H34 Z" fill="${GOLD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M36 21 C28 18 20 10 12 6 V46 C20 42 28 34 36 31 Z" fill="${GOLD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M12 6 C2 10 2 42 12 46 C17 42 17 10 12 6 Z" fill="#B07A10" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <g id="k-bulb"><path d="M46 26 C46 10 76 8 76 26 C76 44 46 42 46 26 Z" fill="${RED}" stroke="${K}" stroke-width="5"/><path d="M54 16 Q60 12 67 14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>
</svg>`;
const KWAVES = `<svg viewBox="0 0 100 100" width="100%" height="100%" overflow="visible">
  ${[0, 1, 2].map((i) => `<path id="k-hw${i}" d="M${82 - i * 26} ${28 - i * 12} Q${64 - i * 30} 50 ${82 - i * 26} ${72 + i * 12}" fill="none" stroke="${YEL}" stroke-width="10" stroke-linecap="round" opacity="0"/>`).join("")}
</svg>`;
// exhaust puffs behind the car (towards us): they loop in whole periods over the whole film
const KPUFF = `<svg viewBox="0 0 60 60" width="100%" height="100%" overflow="visible"><path d="${circ(30, 30, 22)}" fill="#C9CEE8" opacity=".7"/></svg>`;
let kJs = "";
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
      tl.to("#k-armR", { rotation: ${p.aR}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
      tl.to("#k-armL", { rotation: ${p.aL}, duration: ${f2(dur * 1.3)}, ease: "power3.out" }, ${f2(t + 0.08)});
`;
};
// the same pose set instantly (tl.set) at t: used for the loop frame, so face and arms equal frame 0 in that very frame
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
const HONK1 = f2(C.c10[0] + 0.95), HONK2 = f2(C.c10[0] + 1.5), HONK3 = f2(C.c12[0] + 0.6); // he stays in the old lane by mistake and honks
const HOP_T = f2(C.c13[0] + 0.3);             // "Und das Chaos?" - the hop over to the right-hand-traffic lane
const LANE = 336;                             // his right-hand lane (screen right; the car keeps >= 40 px from the centre line at x 660)
const moods = [
  [C.c02[0], "curious"], [C.c03[0], "look"], [C.c04[0], "surprised"], [C.c05[0], "curious"], [C.c06[0], "surprised"], [C.c07[0], "nervous"],
  [C.c08[0], "look"], [C.c09[0], "surprised"], [C.c10[0], "happy"], [f2(HONK1 - 0.1), "confused"], [C.c11[0], "impressed"], [C.c12[0], "curious"],
  [f2(HONK3 - 0.1), "confused"], [C.c13[0], "eager"], [f2(HOP_T + 0.5), "proud"], [C.c14[0], "impressed"], [C.c15[0], "nervous"], [C.c16[0], "eager"], [LOOPK, "shock"],
];
export const KLOTZ_INFO = { HONK1, HONK2, HONK3, HOP_T, LOOPK, LANE, EXEMPT: {} };

const p0 = M.shock;
kJs += `      gsap.set("#k-armL", { svgOrigin: "48 190" }); gsap.set("#k-armR", { svgOrigin: "252 190" });
      gsap.set(["#k-eyeL"], { svgOrigin: "108 140" }); gsap.set(["#k-eyeR"], { svgOrigin: "192 140" });
      gsap.set("#k-pupL", { svgOrigin: "108 142" }); gsap.set("#k-pupR", { svgOrigin: "192 142" });
      gsap.set("#k-lidL", { svgOrigin: "108 90" }); gsap.set("#k-lidR", { svgOrigin: "192 90" });
      gsap.set("#k-browL", { svgOrigin: "109 81" }); gsap.set("#k-browR", { svgOrigin: "191 81" });
      gsap.set("#k-mouth", { svgOrigin: "150 228" }); gsap.set("#k-grin", { svgOrigin: "150 230" });
      gsap.set(["#k-chkL", "#k-chkR"], { svgOrigin: "150 198", opacity: 0.4 });
      gsap.set("#k-sweat", { svgOrigin: "262 92", opacity: 0, scale: 0 });
      gsap.set("#k-bulb", { svgOrigin: "62 30" });
      gsap.set(["#k-hw0", "#k-hw1", "#k-hw2"], { opacity: 0 });
      gsap.set(["#k-eyeL", "#k-eyeR"], { scale: ${p0.eye} });
      gsap.set(["#k-pupL", "#k-pupR"], { x: 0, y: 0, scale: ${p0.ps} });
      gsap.set(["#k-lidL", "#k-lidR"], { scaleY: 0 });
      gsap.set("#k-browL", { y: ${p0.bL}, rotation: ${p0.tL} }); gsap.set("#k-browR", { y: ${p0.bR}, rotation: ${-p0.tR} });
      gsap.set("#k-mouth", { scaleX: ${p0.mx}, scaleY: ${p0.my}, y: 0, opacity: 1 }); gsap.set("#k-grin", { scale: 0.2, opacity: 0 });
      gsap.set("#k-armL", { rotation: ${p0.aL} }); gsap.set("#k-armR", { rotation: ${p0.aR} });
      gsap.set("#k-wrap", { x: 0, y: 0, rotation: 0, scale: 1 }); gsap.set("#k-sq", { scaleX: 1, scaleY: 1 });
      // idle bob (Klotz and car bump along): an even number of half-cycles over the whole film, so the last frame runs straight into frame 0 (y 0)
      tl.fromTo("#k-bob", { y: 0 }, { y: -8, duration: ${f2(DUR / 70)}, ease: "sine.inOut", yoyo: true, repeat: 69 }, 0);
      // exhaust puffs drift towards us and fade (whole periods over the whole film: the last frame leads into frame 0)
${[0, 1].map((i) => loopKF(`#k-puff${i}`, `{ opacity: [0, 0.9, 0], scale: [0.6, 1.1, 1.5], x: [0, ${i ? -14 : -6}, ${i ? -24 : -12}], y: [0, 4, 8] }`, 0, DUR, 0.7 + i * 0.15)).join("\n")}
      // hook: shocked jump in his seat, a sweat drop
      tl.to("#k-sq", { keyframes: { y: [0, -18, 0, -8, 0] }, duration: 0.6, ease: "none" }, 0.3);
      tl.to("#k-sweat", { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, 0.2);
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, 1.2);
`;
for (const [t, m] of moods) {
  kJs += `      // ${m} @ ${f2(t)}\n`;
  if (t < LOOPK) kJs += `      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.93, 1.04, 1], scaleX: [1, 1.02, 0.99, 1] }, duration: 0.3, ease: "none" }, ${f2(t - 0.05)});\n`;
  kJs += t >= LOOPK ? setMoodNow(m, LOOPK) : setMood(m, f2(t + 0.03), 0.22);
}
const honk = (t) => `      tl.to("#k-bulb", { keyframes: { scaleX: [1, 0.7, 1], scaleY: [1, 1.2, 1] }, duration: 0.25, ease: "none" }, ${t});
${[0, 1, 2].map((i) => `      tl.fromTo("#k-hw${i}", { opacity: 0 }, { keyframes: { opacity: [0, 1, 1, 0] }, duration: 0.45, ease: "none", immediateRender: false }, ${f2(t + i * 0.06)});`).join("\n")}
      tl.to("#k-car", { keyframes: { y: [0, -6, 0] }, duration: 0.2, ease: "none" }, ${t});`;
kJs += `      // GAG 1 (${HONK1}, ${HONK2}, ${HONK3}): after the switch he stays in the old lane by mistake and honks, confused; a sweat drop
${honk(HONK1)}
${honk(HONK2)}
${honk(HONK3)}
      tl.fromTo("#k-sweat", { opacity: 0, scale: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out", immediateRender: false }, ${f2(HONK1 + 0.2)});
      tl.to("#k-sweat", { keyframes: { y: [0, 30], opacity: [1, 0] }, duration: 0.6, ease: "power1.in" }, ${f2(HONK1 + 1.0)});
      // GAG 2 (${HOP_T}): "Und das Chaos?" - one hop over to the right-hand lane (screen right: his car drives away from us), squash on landing
      tl.to("#k-wrap", { keyframes: { x: [0, ${LANE / 2}, ${LANE}], y: [0, -50, 0] }, duration: 0.5, ease: "none" }, ${HOP_T});
      tl.to("#k-wrap", { keyframes: { rotation: [0, 8, 0] }, duration: 0.5, ease: "sine.inOut" }, ${HOP_T});
      tl.to("#k-sq", { keyframes: { scaleY: [1, 0.88, 1.05, 1], scaleX: [1, 1.06, 0.98, 1] }, duration: 0.3, ease: "none" }, ${f2(HOP_T + 0.5)});
      // loop (${LOOPK}): back in the frame-0 lane, frame-0 shock pose - all in this very frame
      tl.set("#k-wrap", { x: 0, y: 0, rotation: 0 }, ${LOOPK});
      tl.set(["#k-hw0", "#k-hw1", "#k-hw2"], { opacity: 0 }, ${LOOPK});
      tl.set("#k-bulb", { scaleX: 1, scaleY: 1 }, ${LOOPK}); tl.set("#k-car", { y: 0 }, ${LOOPK});
      tl.set(["#k-chkL", "#k-chkR"], { opacity: 0.4, scale: 1 }, ${LOOPK});
      tl.set("#k-sweat", { opacity: 0, scale: 0, y: 0 }, ${LOOPK});
      tl.set("#k-sq", { scaleX: 1, scaleY: 1, y: 0 }, ${LOOPK});
`;
fs.writeFileSync(path.join(OUT, "compositions", "klotz.html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* Klotz in his toy car (seen from behind), horn and honk waves: the wrap box holds all of them. Frame 0: left lane, wrap x 268-628
       (Klotz 363-623, car 368-618); after the hop (+336) wrap 604-964 (Klotz 699-959, car 704-954). The centre line of his road is x 660. */
    #k-wrap { position: absolute; left: 268px; top: 1470px; width: 360px; height: 370px; transform-origin: 225px 100%; }
    #k-shadow { position: absolute; left: 100px; top: 345px; width: 250px; height: 30px; border-radius: 50%; background: rgba(0,0,0,.3); }
    #k-bob { position: absolute; inset: 0; transform-origin: 225px 100%; }
    #k-sq { position: absolute; left: 95px; top: 10px; width: 260px; height: 286px; transform-origin: 50% 100%; }
    #k-body { position: absolute; inset: 0; }
    #k-car { position: absolute; left: 100px; top: 240px; width: 250px; height: 130px; }
    #k-horn { position: absolute; left: 66px; top: 214px; width: 64px; height: 40px; }
    #k-waves { position: absolute; left: 0px; top: 184px; width: 80px; height: 80px; }
    #k-puff0 { position: absolute; left: 112px; top: 326px; width: 30px; height: 30px; opacity: 0; }
    #k-puff1 { position: absolute; left: 92px; top: 316px; width: 26px; height: 26px; opacity: 0; }
  </style>
  <div id="root" data-composition-id="klotz" data-width="1080" data-height="1920" data-layout-allow-overflow>
    <div id="k-wrap">
      <div id="k-shadow"></div>
      <div id="k-bob">
        <div id="k-sq"><div id="k-body">
${klotzSvg}
        </div></div>
        <div id="k-car">${KCAR}</div>
        <div id="k-horn">${KHORN}</div>
        <div id="k-waves">${KWAVES}</div>
        <div id="k-puff0">${KPUFF}</div><div id="k-puff1">${KPUFF}</div>
      </div>
    </div>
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
  [0.0, "impact", 0.3], [0.0, "skid", 0.35], [0.05, "honk", 0.25], [0.3, "boing", 0.2], [0.1, "twinkle", 0.2],
  [c("c02"), "whoosh1", 0.3], [c("c02") + 0.05, "drive", 0.3], [c("c02") + 0.9, "drive", 0.2],
  [c("c03"), "pop2", 0.3], [c("c03") + 0.1, "bus", 0.3], [c("c03") + 0.6, "ding", 0.2],
  [c("c04"), "pop1", 0.3], [c("c04") + 0.05, "pop2", 0.2], [c("c04") + 0.4, "blip", 0.3], [c("c04") + 0.6, "blip", 0.3], [c("c04") + 0.8, "blip", 0.3],
  [c("c05"), "whoosh2", 0.3], [c("c05") + 0.5, "paper", 0.3], [c("c05") + 0.95, "paper", 0.3], [c("c05") + 1.4, "paper", 0.3],
  [c("c06"), "rise", 0.3], [c("c06") + 0.45, "pop1", 0.3], [c("c06") + 0.3, "buzz", 0.3],
  [c("c07"), "whoosh1", 0.3], [c("c07") + 0.42, "stamp", 0.55], [c("c07") + 0.64, "whoosh2", 0.2],
  [c("c08"), "pop2", 0.3], [c("c08") + 0.6, "tick", 0.35], [c("c08") + 1.2, "tick", 0.35], [c("c08") + 1.35, "alarm", 0.3],
  [c("c09"), "brake", 0.35], [c("c09") + 0.35, "ding", 0.2],
  [c("c10"), "whoosh1", 0.3], [c("c10") + 0.2, "drive", 0.3], [c("c10") + 0.35, "drive", 0.2], [HONK1, "honk", 0.4], [HONK2, "honk", 0.35],
  [c("c11"), "shine", 0.3], [c("c11") + 0.2, "glow", 0.35], [c("c11") + 0.4, "sparkle", 0.2],
  [c("c12"), "pop1", 0.3], [c("c12") + 0.1, "drive", 0.25], [HONK3, "honk", 0.3],
  [c("c13"), "pop2", 0.3], [c("c13") + 0.15, "blip", 0.25], [c("c13") + 0.3, "blip", 0.25], [HOP_T, "jump", 0.35], [HOP_T + 0.5, "boing", 0.3],
  [PUNCH_T, "fall", 0.35], [PUNCH_T + 0.55, "impact", 0.4], [PUNCH_T + 0.55, "gong", 0.35],
  [c("c15"), "pop1", 0.3], [c("c15") + 0.2, "rise", 0.2], [c("c15") + 0.3, "sand", 0.25],
  [c("c16"), "pop1", 0.3], [c("c16") + 0.3, "pop2", 0.25], [c("c16") + 0.8, "drive", 0.15],
  [LOOPK - 0.15, "whoosh2", 0.3], [LOOPK, "impact", 0.25], [LOOPK, "skid", 0.25],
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
      <audio id="music-road" class="clip" src="assets/sfx/music.wav" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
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
