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
