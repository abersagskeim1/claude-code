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
