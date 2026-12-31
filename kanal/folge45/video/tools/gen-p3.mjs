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
