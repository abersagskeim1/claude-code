// ================= own drawings (Folge 42, the rats of Autun) =================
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


// ---------- a cute comic rat (big head, big eyes, pink ears, tiny tail kept out of focus); viewBox 200 x 200, feet at the bottom ----------
// o.full: puffed cheeks (full of barley, group <p>-ch); o.scared: small pupils, worried brows, small o mouth; o.look [dx, dy] for the pupils
const RATSV = (p, o = {}) => {
  const [lx, ly] = o.look || [0, 0], pr = o.scared ? 6 : 9;
  return SV(200, 200, `${outl("M150 176 Q186 178 186 148 Q186 130 172 132", EAR, 8, 10)}
  <path d="${ell(100, 150, 60, 46)}" fill="${RAT}" stroke="${K}" stroke-width="7"/><path d="${ell(100, 162, 34, 28)}" fill="${RATL}"/>
  <path d="${ell(74, 192, 19, 9)} ${ell(126, 192, 19, 9)}" fill="${EAR}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(48, 46, 30)} ${circ(152, 46, 30)}" fill="${RAT}" stroke="${K}" stroke-width="7"/><path d="${circ(49, 48, 18)} ${circ(151, 48, 18)}" fill="${EAR}"/>
  <path d="${ell(100, 92, 60, 52)}" fill="${RAT}" stroke="${K}" stroke-width="7"/>
  ${o.full ? `<g id="${p}-ch"><path d="${circ(58, 118, 27)} ${circ(142, 118, 27)}" fill="${RATL}" stroke="${K}" stroke-width="6"/><path d="${circ(52, 110, 7)} ${circ(136, 110, 7)}" fill="#fff" opacity=".6"/></g>` : `<path d="${ell(60, 114, 13, 8)} ${ell(140, 114, 13, 8)}" fill="${PINK}" opacity=".45"/>`}
  <path d="${ell(78, 86, 17, 20)} ${ell(122, 86, 17, 20)}" fill="#fff" stroke="${K}" stroke-width="5"/>
  <g id="${p}-pu"><path d="${circ(80 + lx, 90 + ly, pr)} ${circ(124 + lx, 90 + ly, pr)}" fill="#141414"/><path d="${circ(84 + lx, 84 + ly, 3.5)} ${circ(128 + lx, 84 + ly, 3.5)}" fill="#fff"/></g>
  ${o.scared ? `<path d="M62 66 L88 58 M138 66 L112 58" stroke="${K}" stroke-width="6" stroke-linecap="round"/>` : ""}
  <path d="${ell(100, 112, 11, 8)}" fill="${NOSE}" stroke="${K}" stroke-width="4"/>
  ${o.scared ? `<path d="${ell(100, 132, 7, 8)}" fill="#3A0A0A"/>` : `<path d="M88 124 Q100 134 112 124" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M95 127 H105 V136 H95 Z" fill="#fff" stroke="${K}" stroke-width="3"/>`}
  <path d="M84 116 L44 108 M84 121 L42 124 M116 116 L156 108 M116 121 L158 124" stroke="${K}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  <path d="${ell(78, 150, 12, 10)} ${ell(122, 150, 12, 10)}" fill="${EAR}" stroke="${K}" stroke-width="4"/>`);
};
// ---------- the gavel (hammer only, head left, handle to the right) and its round sound block ----------
const GAVELH = () => SV(360, 160, `${outl("M150 80 H330", WOOD, 22, 12)}<path d="${circ(338, 80, 17)}" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(20, 22, 140, 116, 24)}" fill="#7A4420" stroke="${K}" stroke-width="8"/>
  <path d="M44 24 V136 M136 24 V136" stroke="${K}" stroke-width="22"/><path d="M44 26 V134 M136 26 V134" stroke="${GOLDB}" stroke-width="12"/>
  <path d="M60 42 H120" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".3"/>`);
const BLOCK = () => SV(260, 100, `<path d="M14 36 V64 A116 26 0 0 0 246 64 V36 Z" fill="${WOOD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${ell(130, 36, 116, 26)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/><path d="${ell(130, 36, 70, 12)}" fill="none" stroke="${WOOD}" stroke-width="4" opacity=".6"/>`);
// ---------- the wax seal: a plain wavy disc with a simple star (no coat of arms); viewBox 120 x 120 ----------
const sealPath = (cx, cy, r) => { let d = ""; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, rr2 = r + r * 0.09 * Math.cos(12 * a); d += `${i ? "L" : "M"}${f1(cx + rr2 * Math.cos(a))} ${f1(cy + rr2 * Math.sin(a))} `; } return d + "Z"; };
const starPath = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"}${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))} `; } return d + "Z"; };
const SEALSV = () => SV(120, 150, `<path d="M44 70 L30 146 L46 134 L56 148 L62 76 Z M76 70 L90 146 L74 134 L64 148 L58 76 Z" fill="${WAXD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${sealPath(60, 60, 50)}" fill="${WAX}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${circ(60, 60, 33)}" fill="none" stroke="${WAXD}" stroke-width="5"/>
  <path d="${starPath(60, 60, 19)}" fill="${WAXL}" stroke="${WAXD}" stroke-width="3" stroke-linejoin="round"/><path d="M34 40 Q44 26 60 24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
// ---------- the parchment (summons): rolled ends, lines of "writing" (no real text), optional seal; viewBox 360 x 460 ----------
const PARCHSV = (o = {}) => SV(360, 460, `<g transform="rotate(${o.tilt || 0} 180 230)">
  <path d="M46 38 Q62 230 42 422 H318 Q298 230 314 38 Z" fill="${PARCH}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M70 60 Q80 230 66 400" fill="none" stroke="${PARCHD}" stroke-width="8" opacity=".5"/>
  ${o.lines === false ? "" : Array.from({ length: o.n || 6 }, (_, i) => `<path d="M${i ? 86 : 120} ${(o.y0 || 104) + i * 34} H${i ? 274 - (i % 3) * 34 : 240}" stroke="${i ? PARCHD : WOOD}" stroke-width="${i ? 10 : 13}" stroke-linecap="round"/>`).join("")}
  <path d="${rr(18, 12, 324, 48, 24)}" fill="${PARCHD}" stroke="${K}" stroke-width="7"/><path d="M40 26 H320" stroke="${PARCHL}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
  <path d="${rr(18, 400, 324, 48, 24)}" fill="${PARCHD}" stroke="${K}" stroke-width="7"/><path d="M40 414 H320" stroke="${PARCHL}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
  ${o.seal === false ? "" : nest(126, 282, 108, 135, 120, 150, SEALSV())}</g>`);
// a small rolled scroll (the summons delivered to a village); viewBox 80 x 60
const MSCROLL = () => SV(80, 60, `<path d="${rr(10, 14, 60, 34, 6)}" fill="${PARCH}" stroke="${K}" stroke-width="5"/><path d="${ell(12, 31, 8, 18)} ${ell(68, 31, 8, 18)}" fill="${PARCHD}" stroke="${K}" stroke-width="5"/>
  <path d="M30 22 V40 M40 22 V40" stroke="${WAX}" stroke-width="6"/><path d="${circ(35, 44, 8)}" fill="${WAX}" stroke="${K}" stroke-width="3"/>`);

// ---------- the little town: half-timbered houses and the church tower ----------
// a half-timbered house: cream walls, dark beams (posts, a middle beam, braces), lit windows, a steep red roof; viewBox w x h
const HOUSE = (w, h, o = {}) => {
  const rh = Math.round(w * 0.62), x0 = 12, x1 = w - 12, mid = Math.round(rh + (h - rh) * 0.48), xm = Math.round(w / 2);
  const win = (cx, cy) => `<path d="${rr(cx - 19, cy - 24, 38, 48, 5)}" fill="${o.dark ? WIND : WIN}" stroke="${K}" stroke-width="5"/><path d="M${cx} ${cy - 22} V${cy + 22} M${cx - 17} ${cy} H${cx + 17}" stroke="${BEAM}" stroke-width="4"/>`;
  return SV(w, h, `<path d="M${x0} ${rh} H${x1} V${h} H${x0} Z" fill="${WALLC}" stroke="${K}" stroke-width="7"/>
  <path d="M${x0 + 10} ${rh + 6} V${h - 4} M${xm} ${rh + 6} V${h - 4} M${x1 - 10} ${rh + 6} V${h - 4} M${x0} ${rh + 8} H${x1} M${x0} ${mid} H${x1}
    M${x0 + 10} ${mid} L${xm} ${rh + 8} M${xm} ${rh + 8} L${x1 - 10} ${mid}" stroke="${BEAM}" stroke-width="11" stroke-linecap="square"/>
  ${win(Math.round((x0 + xm) / 2), Math.round((rh + mid) / 2) + 8)}${win(Math.round((xm + x1) / 2), Math.round((rh + mid) / 2) + 8)}
  ${o.door ? `<path d="M${xm - 26} ${h - 2} V${h - 74} Q${xm} ${h - 100} ${xm + 26} ${h - 74} V${h - 2} Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/>${win(Math.round((x0 + xm) / 2) - 4, Math.round((mid + h) / 2))}` : `${win(Math.round((x0 + xm) / 2), Math.round((mid + h) / 2))}${win(Math.round((xm + x1) / 2), Math.round((mid + h) / 2))}`}
  ${o.chim ? `<path d="M${Math.round(w * 0.68)} ${Math.round(rh * 0.42)} V${Math.round(rh * 0.1)} H${Math.round(w * 0.8)} V${Math.round(rh * 0.6)} Z" fill="${ROOFD}" stroke="${K}" stroke-width="6"/>` : ""}
  <path d="M0 ${rh + 10} L${xm} 0 L${w} ${rh + 10} Z" fill="${o.roof || ROOF}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  ${[0.35, 0.6, 0.82].map((k) => `<path d="M${f1(xm - xm * k + 8)} ${f1(rh * k)} H${f1(xm + xm * k - 8)}" stroke="${ROOFD}" stroke-width="5" opacity=".7"/>`).join("")}`);
};
// the church tower: slate spire, stone tower, belfry with a bell (<p>-bell), a plain clock face, a door; viewBox 200 x 700
const CHURCH = (p) => SV(200, 700, `<path d="M100 2 V-30" stroke="${K}" stroke-width="8"/><path d="${circ(100, -34, 10)}" fill="${GOLDB}" stroke="${K}" stroke-width="5"/>
  <path d="M100 4 L172 222 H28 Z" fill="${SLATE}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M100 30 L76 214 M100 30 L124 214" stroke="${SLATED}" stroke-width="5"/>
  <path d="M36 216 H164 V700 H36 Z" fill="${STONE}" stroke="${K}" stroke-width="8"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M40 ${276 + i * 62} H160" stroke="${STONED}" stroke-width="4"/><path d="M${i % 2 ? 76 : 120} ${276 + i * 62} V${338 + i * 62}" stroke="${STONED}" stroke-width="4"/>`).join("")}
  <path d="M62 330 V258 Q100 214 138 258 V330 Z" fill="#2A1E30" stroke="${K}" stroke-width="7"/>
  <g id="${p}-bell"><path d="M100 252 V262" stroke="${K}" stroke-width="6"/><path d="M80 310 Q80 268 100 264 Q120 268 120 310 L128 318 H72 Z" fill="${GOLDB}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${circ(100, 322, 7)}" fill="${GOLDD}" stroke="${K}" stroke-width="3"/></g>
  <path d="${circ(100, 424, 42)}" fill="${PAPER}" stroke="${K}" stroke-width="7"/><path d="M100 424 V394 M100 424 L120 434" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="M84 584 V520 Q100 494 116 520 V584 Z" fill="${WIN}" stroke="${K}" stroke-width="6"/>
  <path d="M66 700 V636 Q100 598 134 636 V700 Z" fill="${WOODD}" stroke="${K}" stroke-width="7"/>`);
// a little sign post (the town sign hangs on it); viewBox 40 x 120
const POST = () => SV(40, 120, `<path d="M12 0 H28 V120 H12 Z" fill="${WOOD}" stroke="${K}" stroke-width="6"/>`);

// ---------- a barley stalk: the ear (<p>-e) vanishes when the rats eat it; viewBox 80 x 400 ----------
const BARLEY = (p, s = 0) => SV(80, 400, `${outl("M40 400 Q34 270 44 150", STALK, 7, 8)}
  <path d="M40 310 Q10 286 4 240 Q28 270 41 292 Z M41 250 Q70 232 78 196 Q56 222 42 236 Z" fill="#B9B04A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <g id="${p}-e">${Array.from({ length: 7 }, (_, k) => { const y = 140 - k * 15, x = k % 2 ? 52 : 37; return `<path d="M${x} ${y - 8} L${x + (k % 2 ? 12 : -12)} ${y - 74}" stroke="${BARLD}" stroke-width="3" stroke-linecap="round"/>`; }).join("")}
  ${Array.from({ length: 7 }, (_, k) => { const y = 140 - k * 15, x = k % 2 ? 52 : 37; return `<path d="${ell(x, y, 10, 13)}" fill="${k % 3 === s % 3 ? BARLL : BARL}" stroke="${K}" stroke-width="4"/>`; }).join("")}</g>`);

// ---------- the courtroom: the empty dock, the judge's bench, the judge (silhouette), the wall clock ----------
const DOCK = () => SV(400, 330, `<path d="M8 30 H392 V140 H8 Z" fill="#3A2412" opacity=".75"/>
  <path d="${rr(0, 0, 400, 32, 12)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="${rr(26 + i * 42, 30, 18, 104, 6)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="${rr(0, 128, 400, 28, 10)}" fill="${WOODL}" stroke="${K}" stroke-width="7"/>
  <path d="M10 156 H390 V330 H10 Z" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="${rr(32, 178, 156, 128, 12)} ${rr(212, 178, 156, 128, 12)}" fill="none" stroke="${WOODD}" stroke-width="7"/>
  <path d="M44 192 H176 M224 192 H356" stroke="${WOODL}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`);
const JBENCH = () => SV(400, 460, `<path d="M14 40 H386 V460 H14 Z" fill="${WOOD}" stroke="${K}" stroke-width="8"/>
  <path d="${rr(44, 76, 312, 150, 16)} ${rr(44, 256, 312, 172, 16)}" fill="none" stroke="${WOODD}" stroke-width="8"/>
  <path d="M60 92 H340 M60 272 H340" stroke="${WOODL}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="${circ(200, 342, 30)}" fill="${GOLDB}" stroke="${K}" stroke-width="6"/><path d="${circ(200, 342, 14)}" fill="${GOLDD}"/>
  <path d="${rr(0, 0, 400, 46, 14)}" fill="${WOODL}" stroke="${K}" stroke-width="8"/><path d="M24 14 H376" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/>`);
// the judge: head and shoulders only (silhouette, no face), a round dark-red cap, white bands; viewBox 240 x 240
const JUDGE = () => SV(240, 240, `<path d="M14 240 Q22 158 120 148 Q218 158 226 240 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="6"/>
  <path d="M110 152 L106 206 H120 L120 160 Z M130 152 L134 206 H120 L120 160 Z" fill="#fff" stroke="${K}" stroke-width="4"/>
  <path d="${circ(120, 98, 50)}" fill="${SIL}" stroke="${SILL}" stroke-width="6"/>
  <path d="M70 76 Q66 26 120 22 Q174 26 170 76 Q120 62 70 76 Z" fill="#6A2234" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M70 76 Q120 62 170 76" fill="none" stroke="${GOLDB}" stroke-width="7"/>`);
// the wall clock: hour hand <p>-h, minute hand <p>-m (rotate about 100 100); viewBox 200 x 200
const CLOCK = (p) => SV(200, 200, `<path d="${circ(100, 100, 92)}" fill="${WOODD}" stroke="${K}" stroke-width="8"/><path d="${circ(100, 100, 76)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, r0 = i % 3 ? 62 : 54; return `<path d="M${f1(100 + r0 * Math.cos(a))} ${f1(100 + r0 * Math.sin(a))} L${f1(100 + 70 * Math.cos(a))} ${f1(100 + 70 * Math.sin(a))}" stroke="${K}" stroke-width="${i % 3 ? 4 : 7}" stroke-linecap="round"/>`; }).join("")}
  <g id="${p}-h"><path d="M100 100 V62" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>
  <g id="${p}-m"><path d="M100 108 V36" stroke="${WAX}" stroke-width="7" stroke-linecap="round"/></g><path d="${circ(100, 100, 8)}" fill="${K}"/>`);

// ---------- the lawyer: a silhouette in a wide dark robe with white bands and a soft cap, no face; viewBox 300 x 600 ----------
// right arm <p>-ar (pivot 212 186) can be raised; o.finger: a raised index finger at the hand; o.book: a book under the left arm
const LAWYER = (p, o = {}) => SV(300, 600, `<path d="${ell(116, 588, 36, 12)} ${ell(184, 588, 36, 12)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/>
  <path d="M150 150 Q86 160 72 240 L42 584 H258 L228 240 Q214 160 150 150 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M122 262 L104 576 M178 262 L196 576 M150 280 V578" stroke="${ROBEL}" stroke-width="6" stroke-linecap="round"/>
  <g><path d="M94 182 Q52 200 40 300 L30 384 Q52 400 76 388 L88 300 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/><path d="${circ(52, 396, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  ${o.book ? `<path d="${rr(14, 300, 74, 96, 8)}" fill="#7A3A22" stroke="${K}" stroke-width="6" transform="rotate(-8 50 348)"/><path d="M26 314 V384" stroke="${PAPER}" stroke-width="6" transform="rotate(-8 50 348)"/>` : ""}</g>
  <path d="M136 160 L130 220 H150 L150 168 Z M164 160 L170 220 H150 L150 168 Z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${circ(150, 104, 50)}" fill="${SIL}" stroke="${SILL}" stroke-width="7"/>
  <path d="M94 76 Q150 58 206 76 L200 92 Q150 78 100 92 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/><path d="M110 78 Q112 36 150 34 Q188 36 190 78 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="6" stroke-linejoin="round"/>
  <g id="${p}-ar"><path d="M206 182 Q248 200 260 300 L270 384 Q248 400 224 388 L212 300 Z" fill="${ROBE}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/>
    ${o.finger ? `<path d="${rr(240, 392, 18, 52, 9)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>` : ""}<path d="${circ(248, 396, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/></g>`);

// ---------- the map with the villages around Autun (village icons, roads, a river); viewBox 840 x 600 ----------
const VILLS = [[130, 150], [300, 96], [600, 110], [740, 250], [700, 470], [560, 540], [170, 500], [110, 330]];
const VCEN = [420, 290];
const vill = (x, y, big) => { const s = big ? 1.5 : 1; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 V-22 L-18 -36 L-6 -22 V0 Z M2 0 V-28 L16 -44 L30 -28 V0 Z" fill="${WALLC}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-32 -20 L-18 -38 L-4 -20 M0 -26 L16 -46 L32 -26" fill="none" stroke="${ROOF}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${big ? `<path d="M-2 0 V-40 H8 V-60 L13 -76 L18 -60 V-40" fill="${STONE}" stroke="${K}" stroke-width="3"/>` : ""}</g>`; };
const MAPSV = () => { const R = mulberry32(4242); let edge = "M10 14"; for (let x = 60; x <= 830; x += 50) edge += ` L${x} ${f1(8 + R() * 12)}`; for (let y = 60; y <= 590; y += 50) edge += ` L${f1(826 + R() * 10)} ${y}`; for (let x = 790; x >= 10; x -= 50) edge += ` L${x} ${f1(584 + R() * 12)}`; for (let y = 550; y >= 14; y -= 50) edge += ` L${f1(6 + R() * 10)} ${y}`;
  return SV(840, 600, `<path d="${edge} Z" fill="${PARCH}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${ell(200, 240, 150, 90)} ${ell(640, 380, 170, 100)} ${ell(560, 170, 110, 60)}" fill="${LEAF}" opacity=".18"/>
  ${outl("M14 400 Q180 352 300 420 Q470 520 620 440 Q740 384 828 420", "#7CC4E8", 16, 10)}
  ${VILLS.map(([x, y]) => `<path d="M${VCEN[0]} ${VCEN[1]} Q${f1((x + VCEN[0]) / 2 + (y - VCEN[1]) * 0.15)} ${f1((y + VCEN[1]) / 2 - (x - VCEN[0]) * 0.15)} ${x} ${y}" fill="none" stroke="${PATHD}" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round"/>`).join("")}
  ${VILLS.map(([x, y]) => vill(x, y + 18, false)).join("")}${vill(VCEN[0], VCEN[1] + 26, true)}
  <g transform="translate(770 70)"><path d="${starPath(0, 0, 34)}" fill="${GOLDB}" stroke="${K}" stroke-width="4"/></g>`); };

// ---------- the town crier: silhouette with a feathered hat; his raised left hand holds a bell (separate prop); viewBox 320 x 580 ----------
const CRIER = (p) => SV(320, 580, `<path d="${rr(112, 470, 40, 96, 14)} ${rr(170, 470, 40, 96, 14)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="${ell(128, 570, 30, 10)} ${ell(196, 570, 30, 10)}" fill="${SILD}" stroke="${SILL}" stroke-width="4"/>
  <path d="M160 170 Q98 180 88 260 L76 492 H244 L232 260 Q222 180 160 170 Z" fill="${SIL}" stroke="${SILL}" stroke-width="7" stroke-linejoin="round"/>
  <path d="${rr(82, 380, 156, 22, 8)}" fill="${SILD}" stroke="${SILL}" stroke-width="4"/><path d="M106 492 L118 410 M214 492 L202 410" stroke="${SILD}" stroke-width="6"/>
  <g id="${p}-al">${outl("M100 204 Q58 160 54 70", SIL, 34, 10)}<path d="${circ(54, 64, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/></g>
  ${outl("M222 206 Q262 250 248 318", SIL, 34, 10)}<path d="${circ(246, 324, 19)}" fill="${SIL}" stroke="${SILL}" stroke-width="5"/>
  <path d="${circ(160, 120, 48)}" fill="${SIL}" stroke="${SILL}" stroke-width="7"/>
  <path d="M206 58 Q262 6 300 24 Q262 42 214 72 Z" fill="${RED}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${ell(160, 80, 76, 18)}" fill="${SILD}" stroke="${SILL}" stroke-width="5"/><path d="M110 80 Q114 34 160 32 Q206 34 210 80 Z" fill="${SILD}" stroke="${SILL}" stroke-width="5" stroke-linejoin="round"/>`);
// a hand bell (handle at the top, the hand holds it at ~45 12); viewBox 90 x 120
const HBELL = () => SV(90, 120, `<path d="${rr(36, 0, 18, 40, 8)}" fill="${WOOD}" stroke="${K}" stroke-width="5"/><path d="M16 104 Q14 46 45 40 Q76 46 74 104 L84 112 H6 Z" fill="${GOLDB}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M30 60 Q34 50 44 48" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="${circ(45, 114, 8)}" fill="${GOLDD}" stroke="${K}" stroke-width="4"/>`);
// a sound wave arc ")"; viewBox 80 x 200
const WAVE = () => SV(80, 200, outl("M14 14 Q74 100 14 186", "#fff", 12, 10));

// ---------- the path from the field to the court, and the close-up road with the warning sign ----------
const ROADD = "M200 700 C230 560 520 610 480 470 C440 350 700 420 700 290";
const bez = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;
const roadPt = (t) => t < 0.5 ? [bez(t * 2, 200, 230, 520, 480), bez(t * 2, 700, 560, 610, 470)] : [bez(t * 2 - 1, 480, 440, 700, 700), bez(t * 2 - 1, 470, 350, 420, 290)];
const PATHSV = () => SV(860, 700, `<path d="M0 520 Q150 476 330 530 L310 700 H0 Z" fill="${BARL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${10 + i * 6} ${560 + i * 36} Q160 ${540 + i * 36} ${316 - i * 4} ${574 + i * 36}" fill="none" stroke="${BARLD}" stroke-width="5" opacity=".7"/>`).join("")}
  ${[[40, 520], [110, 506], [190, 506], [260, 516]].map(([x, y]) => `<path d="M${x} ${y} L${x - 8} ${y - 46} M${x} ${y} L${x + 2} ${y - 52} M${x} ${y} L${x + 12} ${y - 44}" stroke="${BARLD}" stroke-width="5" stroke-linecap="round"/><path d="${ell(x - 8, y - 50, 7, 11)} ${ell(x + 2, y - 56, 7, 11)} ${ell(x + 12, y - 48, 7, 11)}" fill="${BARLL}" stroke="${K}" stroke-width="3"/>`).join("")}
  ${outl(ROADD, PATHC, 78, 14)}<path d="${ROADD}" fill="none" stroke="${PATHD}" stroke-width="6" stroke-dasharray="18 26" stroke-linecap="round" opacity=".7"/>
  ${[[380, 600], [620, 560], [560, 330], [380, 420], [800, 380]].map(([x, y], i) => `<path d="${circ(x, y, 30 + (i % 2) * 10)} ${circ(x + 34, y + 8, 24)}" fill="${GRASSD}" stroke="${K}" stroke-width="5"/>`).join("")}
  <path d="M598 150 H822 V300 H598 Z" fill="${STONEL}" stroke="${K}" stroke-width="7"/>
  <path d="M580 156 L710 60 L840 156 Z" fill="${SLATE}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M620 172 V300 M800 172 V300" stroke="${STONED}" stroke-width="12"/>
  <path d="M682 300 V236 Q710 204 738 236 V300 Z" fill="${WOODD}" stroke="${K}" stroke-width="6"/>
  <path d="${rr(632, 186, 34, 46, 6)} ${rr(754, 186, 34, 46, 6)}" fill="${WIN}" stroke="${K}" stroke-width="5"/>
  <path d="${circ(710, 118, 20)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>`);
// close-up: the road runs into the distance between two grassy banks with bushes; viewBox 860 x 420
const ROAD2 = () => SV(860, 420, `<path d="M0 60 Q430 0 860 60 V420 H0 Z" fill="${GRASS}" stroke="${K}" stroke-width="7"/>
  <path d="M380 34 H480 L700 420 H160 Z" fill="${PATHC}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M430 50 V110 M430 160 V240 M430 300 V400" stroke="${PATHD}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
  ${[[70, 120, 46], [150, 90, 34], [790, 120, 46], [710, 92, 34], [60, 300, 40], [800, 300, 40]].map(([x, y, r]) => `<path d="${circ(x, y, r)} ${circ(x + r * 0.8, y + 10, r * 0.75)} ${circ(x - r * 0.8, y + 12, r * 0.7)}" fill="${GRASSD}" stroke="${K}" stroke-width="5"/>`).join("")}`);
// the warning sign: a red triangle with a drawn "!" on a wooden post; viewBox 420 x 620
const WARN = () => SV(420, 620, `<path d="${rr(194, 320, 32, 300, 10)}" fill="${WOOD}" stroke="${K}" stroke-width="7"/>
  <path d="M210 22 L398 352 H22 Z" fill="${RED}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="M210 96 L334 316 H86 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${rr(196, 150, 28, 104, 14)}" fill="${K}"/><path d="${circ(210, 284, 17)}" fill="${K}"/>`);

// ---------- the punchline: grim cat silhouettes on stone walls (they only sit there), trembling rats ----------
// a sitting cat, facing us: dark silhouette with a light rim, grim brows, glowing slit eyes (<p>-pp pupils), a slow tail (<p>-tl); viewBox 200 x 260
const CATSV = (p) => SV(200, 260, `<g id="${p}-tl">${outl("M150 238 Q204 232 196 178 Q192 150 172 144", CAT, 16, 10)}</g>
  <path d="M100 110 Q40 120 36 200 Q34 250 60 256 H140 Q166 250 164 200 Q160 120 100 110 Z" fill="${CAT}" stroke="${CATL}" stroke-width="6"/>
  <path d="M54 76 L56 18 L94 50 Z M146 76 L144 18 L106 50 Z" fill="${CAT}" stroke="${CATL}" stroke-width="6" stroke-linejoin="round"/><path d="M62 60 L63 34 L80 50 Z M138 60 L137 34 L120 50 Z" fill="#5A3A5A"/>
  <path d="${ell(100, 92, 54, 46)}" fill="${CAT}" stroke="${CATL}" stroke-width="6"/>
  <path d="M60 90 Q78 76 94 92 Q78 100 60 90 Z M140 90 Q122 76 106 92 Q122 100 140 90 Z" fill="${CATEYE}" stroke="${K}" stroke-width="3"/>
  <g id="${p}-pp"><path d="${ell(79, 90, 3, 8)} ${ell(121, 90, 3, 8)}" fill="${K}"/></g>
  <path d="M56 76 L96 86 M144 76 L104 86" stroke="${CATL}" stroke-width="8" stroke-linecap="round"/>
  <path d="M94 104 H106 L100 111 Z" fill="#B0607A"/><path d="M90 120 Q100 112 110 120" fill="none" stroke="${CATL}" stroke-width="4" stroke-linecap="round"/>
  <path d="M86 112 L50 106 M86 116 L52 120 M114 112 L150 106 M114 116 L148 120" stroke="${CATL}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="${ell(78, 252, 17, 8)} ${ell(122, 252, 17, 8)}" fill="${CAT}" stroke="${CATL}" stroke-width="5"/>`);
// a stone wall: warm irregular stones in offset rows with dark mortar and a coping row on top; viewBox w x h
const WALLSV = (w, h, seed) => { const R = mulberry32(seed); let st = ""; const rows = Math.floor((h - 30) / 40);
  for (let r = 0; r < rows; r++) { let x = r % 2 ? -30 : 0; while (x < w) { const sw = 70 + Math.round(R() * 50), c = [STONE, STONEL, "#C8B48E", "#A8967A"][Math.floor(R() * 4)];
    st += `<path d="${rr(Math.max(4, x + 4), 34 + r * 40, Math.min(sw - 8, w - 4 - Math.max(4, x + 4)), 32, 8)}" fill="${c}"/>`; x += sw; } }
  return SV(w, h, `<path d="M0 26 H${w} V${h} H0 Z" fill="#5A4E3E" stroke="${K}" stroke-width="7"/>${st}<path d="${rr(-6, 0, w + 12, 32, 10)}" fill="${STONED}" stroke="${K}" stroke-width="7"/>`); };

// ---------- the file folder (case file): back cover, papers, a front cover (<p>-cv) hinged at the left edge; viewBox 420 x 320 ----------
// spine at x 420: back cover and papers on the right half, the front cover (<p>-cv) starts opened to the left (scaleX -1 about the spine) and
// flips over the papers; viewBox 840 x 320
const AKTE = (p) => SV(840, 320, `<path d="${rr(420, 16, 420, 300, 16)}" fill="#C8923E" stroke="${K}" stroke-width="7"/>
  <path d="${rr(446, 2, 372, 290, 8)}" fill="${PAPERD}" stroke="${K}" stroke-width="5" transform="rotate(2 630 150)"/><path d="${rr(440, 8, 372, 290, 8)}" fill="${PAPER}" stroke="${K}" stroke-width="5"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M476 ${54 + i * 38} H${750 - (i % 3) * 40}" stroke="${PAPERD}" stroke-width="10" stroke-linecap="round"/>`).join("")}
  <g id="${p}-cv"><path d="${rr(420, 18, 420, 300, 16)}" fill="#F0B85A" stroke="${K}" stroke-width="7"/><path d="M442 40 H818" stroke="#FFE0A0" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <path d="M750 18 V318" stroke="${WAX}" stroke-width="14"/></g>`);
const SANDG = (col = "#E8D29A") => SV(30, 30, `<path d="${circ(15, 15, 10)}" fill="${col}" stroke="${K}" stroke-width="4"/>`);

// ================= HOOK picture (frame 0 = thumbnail motif): the gavel over its block, the summons, three cute rats with "?" =================
const HRAT = [[164, 1246], [444, 1246], [690, 1246]];
const hookBody = (p, cls = `${p}-stk`) => `${box(`${p}-pa`, cls, 150, 880, 270, 345, PARCHSV({ tilt: -6 }), "50% 50%")}
${box(`${p}-gb`, cls, 560, 1066, 300, 115, BLOCK(), "50% 50%")}
${box(`${p}-gh`, cls, 500, 900, 400, 178, GAVELH(), "92% 50%")}
${HRAT.map(([x, y], i) => box(`${p}-r${i}`, cls, x, y, 158, 158, RATSV(`${p}-r${i}`, { look: [i === 0 ? 4 : i === 2 ? -4 : 0, -4] }), "50% 100%")).join("\n")}
${HRAT.map(([x, y], i) => box(`${p}-q${i}`, cls, x + (i === 1 ? 128 : i === 0 ? -46 : 4), y - 84, 56, 78, QM(), "50% 100%")).join("\n")}
${SPARKS(p, [[110, 1170], [960, 880], [520, 1200]], 46).replace(new RegExp(`${p}-stk`, "g"), cls)}`;
const hookSet = (p) => `      gsap.set(["#${p}-pa", "#${p}-gb", "#${p}-gh", "#${p}-r0", "#${p}-r1", "#${p}-r2", "#${p}-q0", "#${p}-q1", "#${p}-q2"], { rotation: 0, y: 0, scale: 1 });
`;
// the gavel knocks twice per cycle, the rats hop one after another, the "?" wobble
const hookAnim = (p, d) => `${loopKF(`#${p}-gh`, "{ rotation: [0, 0, -12, 0, -12, 0, 0] }", 0, d, 1.3)}
${[0, 1, 2].map((i) => loopKF(`#${p}-r${i}`, `{ y: [0, ${i === 1 ? -16 : 0}, ${i === 0 ? -16 : 0}, ${i === 2 ? -16 : 0}, 0] }`, 0, d, 1.3)).join("\n")}
${loopKF(`#${p}-q0, #${p}-q1, #${p}-q2`, "{ rotation: [0, 8, 0, -8, 0] }", 0, d, 1.3)}
${loopKF(`#${p}-pa`, "{ rotation: [0, -2, 0, 2, 0] }", 0, d, 1.3)}
${twinkle(p, 3, 0, d)}`;
{
  const p = "hook";
  const [s, d] = S(p);
  scenes.push(scene(p, "Hook: Richterhammer, Pergament mit Siegel, drei niedliche Ratten mit Fragezeichen", s, d, "", hookBody(p),
    `      // frame 0 already shows the full motif (thumbnail picture)
${hookSet(p)}
${hookAnim(p, d)}`, { kb: false }));
}

// ================= AUTUN: the half-timbered little town with the church tower, a town sign "Autun" (c02) =================
{
  const p = "autun";
  const [s, d] = S(p);
  const hs = [[120, 1020, 190, 380, { door: true }], [292, 950, 180, 450, { roof: "#B84A3A", chim: true }], [612, 962, 190, 430, { door: true, roof: "#D2683E" }], [786, 1050, 184, 340, { chim: true }]];
  scenes.push(scene(p, "Fachwerkstaedtchen mit Kirchturm, Ortsschild Autun", s, d, "",
    `${box("autun-ch", "autun-stk", 452, 772, 180, 630, CHURCH("autun-ch"), "50% 100%")}
${hs.map(([l, t, w, h, o], i) => box(`autun-h${i}`, "autun-stk", l, t, w, h, HOUSE(w, h, o), "50% 100%")).join("\n")}
${box("autun-po", "autun-stk", 280, 1330, 40, 72, POST(), "50% 0%")}
${plate("autun-pl", 140, 1218, 340, 118, "Autun", 84, `background:${YEL};`)}
${SPARKS(p, [[200, 900], [880, 930]], 46)}`,
    `      gsap.set("#autun-ch-bell", { svgOrigin: "100 256" });
${pop("#autun-ch", 0, 0.85, 0.26, 0, 30)}
${hs.map((_, i) => pop(`#autun-h${i}`, f2(0.04 + i * 0.06), 0.7, 0.24, 0, 26)).join("\n")}
${loopKF("#autun-ch-bell", "{ rotation: [0, 16, 0, -16, 0] }", 0.3, f2(d - 0.4), 0.8)}
${hs.map((_, i) => loopKF(`#autun-h${i}`, `{ scaleY: [1, ${i % 2 ? 1.025 : 0.975}, 1] }`, f2(0.35 + i * 0.05), f2(d - 0.5 - i * 0.05), 0.7)).join("\n")}
${popWhole("#autun-pl, #autun-po", 0.35, -6, -2)}
${loopKF("#autun-pl", "{ rotation: [-2, 2, -2] }", 0.6, f2(d - 1.1), 0.7)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
${plateOut("#autun-pl, #autun-po", d)}`));
}

// ================= GERSTE: a barley field, the ears vanish one by one, three rats with full cheeks (c03) =================
{
  const p = "gerste";
  const [s, d] = S(p);
  const N = 9, EAT = [1, 4, 7, 2, 6, 0, 5];
  const rats = [[190, 1196], [450, 1206], [706, 1196]];
  scenes.push(scene(p, "Gerstenfeld, Aehren verschwinden, Ratten mit vollen Backen", s, d, "",
    `${Array.from({ length: N }, (_, i) => box(`gerste-b${i}`, "gerste-stk", 124 + i * 92, 980 + (i % 3) * 16, 80, 400, BARLEY(`gerste-b${i}`, i), "50% 100%")).join("\n")}
${rats.map(([x, y], i) => box(`gerste-r${i}`, "gerste-stk", x, y, 186, 186, RATSV(`gerste-r${i}`, { full: true, look: [0, -2] }), "50% 100%")).join("\n")}
${SPARKS(p, [[140, 900], [930, 940]], 46)}`,
    `${Array.from({ length: N }, (_, i) => `      gsap.set("#gerste-b${i}-e", { svgOrigin: "44 150" });`).join("\n")}
${Array.from({ length: N }, (_, i) => pop(`#gerste-b${i}`, f2(0.02 * i), 0.8, 0.22, 0, 20)).join("\n")}
${Array.from({ length: N }, (_, i) => loopKF(`#gerste-b${i}`, `{ rotation: [0, ${i % 2 ? 3 : -3}, 0] }`, 0.25, f2(d - 0.35), 0.9)).join("\n")}
${rats.map((_, i) => `${pop(`#gerste-r${i}`, f2(0.05 + i * 0.06), 0.7, 0.24, 0, 24)}
      gsap.set("#gerste-r${i}-ch", { svgOrigin: "100 118" });
${loopKF(`#gerste-r${i}-ch`, "{ scale: [1, 1.12, 1] }", f2(0.3 + i * 0.07), f2(d - 0.45 - i * 0.07), 0.32)}
${loopKF(`#gerste-r${i}`, "{ y: [0, -8, 0] }", f2(0.3 + i * 0.07), f2(d - 0.45 - i * 0.07), 0.32)}`).join("\n")}
      // the ears vanish one after another (eaten), only scale and opacity
${EAT.map((k, j) => `      tl.to("#gerste-b${k}-e", { scale: 0, opacity: 0, duration: 0.14, ease: "power2.in" }, ${f2(0.35 + j * 0.2)});`).join("\n")}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= ANKLAGE: the parchment unrolls, label "Anklage", the wax seal is pressed on (c04) =================
{
  const p = "ankl";
  const [s, d] = S(p);
  scenes.push(scene(p, "Pergament mit Siegel, Beschriftung Anklage", s, d, "",
    `${box("ankl-pa", "ankl-stk", 320, 640, 440, 562, PARCHSV({ seal: false, y0: 210, n: 5 }), "50% 0%")}
${box("ankl-se", "ankl-stk", 474, 980, 132, 165, SEALSV(), "50% 40%")}
${plate("ankl-pl", 350, 718, 380, 138, "Anklage", 84)}
${box("ankl-ex", "ankl-stk", 820, 700, 60, 140, EXM(RED), "50% 100%")}
${box("ankl-r0", "ankl-stk", 132, 1232, 150, 150, RATSV("ankl-r0", { scared: true, look: [4, -4] }), "50% 100%")}
${box("ankl-r1", "ankl-stk", 800, 1150, 140, 140, RATSV("ankl-r1", { scared: true, look: [-4, -4] }), "50% 100%")}
${SPARKS(p, [[200, 760], [900, 1000]], 46)}`,
    `      tl.fromTo("#ankl-pa", { scaleY: 0.55 }, { scaleY: 1, duration: 0.3, ease: "power3.out", immediateRender: true }, 0);
${popWhole("#ankl-pl", 0.25, -4, -1)}
${loopKF("#ankl-pl", "{ rotation: [-1, 2, -1] }", 0.5, f2(d - 1.0), 0.6)}
      // the seal is pressed on: big and transparent -> lands with a squash
      tl.fromTo("#ankl-se", { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.in", immediateRender: true }, 0.45);
      tl.to("#ankl-se", { keyframes: { scaleX: [1, 1.12, 1], scaleY: [1, 0.88, 1] }, duration: 0.2, ease: "none" }, 0.65);
${pop("#ankl-ex", 0.5, 0.4, 0.22, 10, 0)}
${loopKF("#ankl-ex", "{ rotation: [0, 8, 0, -8, 0] }", 0.75, f2(d - 0.85), 0.55)}
${pop("#ankl-r0", 0.1, 0.7, 0.22, 0, 20)}${pop("#ankl-r1", 0.16, 0.7, 0.22, 0, 20)}
${loopKF("#ankl-r0, #ankl-r1", "{ x: [0, -3, 3, -3, 0] }", 0.4, f2(d - 0.5), 0.25)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}
${plateOut("#ankl-pl", d)}`));
}

// ---------- courtroom pieces used by GERICHT, NICHT and WIEDER ----------
const courtBody = (p, o) => `${box(`${p}-ju`, `${p}-stk`, o.jx, o.jy, 220, 220, JUDGE(), "50% 100%")}
${box(`${p}-jb`, `${p}-stk`, o.bx, o.by, 340, 391, JBENCH(), "50% 100%")}
${box(`${p}-gh`, `${p}-stk`, o.bx + 20, o.by - 60, 140, 62, GAVELH(), "92% 50%")}
${box(`${p}-dk`, `${p}-stk`, o.dx, o.dy, o.dw, Math.round(o.dw * 0.825), DOCK(), "50% 100%")}
${o.cl ? box(`${p}-cl`, `${p}-stk`, o.cl[0], o.cl[1], o.cl[2], o.cl[2], CLOCK(`${p}-cl`)) : ""}`;
const courtAnim = (p, d, o) => `${pop(`#${p}-jb`, 0, 0.85, 0.24, 0, 20)}${pop(`#${p}-dk`, 0.04, 0.85, 0.24, 0, 20)}
${pop(`#${p}-ju`, 0.08, 0.8, 0.24, 0, 30)}${pop(`#${p}-gh`, 0.12, 0.6, 0.22, -10, 0)}
${o.cl ? `      gsap.set("#${p}-cl-m", { svgOrigin: "100 100" }); gsap.set("#${p}-cl-h", { svgOrigin: "100 100" });
${pop(`#${p}-cl`, 0.06, 0.7, 0.22, 0, 0)}
      // the clock ticks: the minute hand jumps every 0.25 s (${o.fast ? "fast, time passes" : "steady"})
${Array.from({ length: Math.floor((d - 0.3) / 0.25) }, (_, i) => `      tl.to("#${p}-cl-m", { rotation: ${(i + 1) * (o.fast ? 30 : 6)}, duration: 0.08, ease: "back.out(3)" }, ${f2(0.2 + i * 0.25)});`).join("\n")}
      tl.to("#${p}-cl-h", { rotation: ${o.fast ? 60 : 10}, duration: ${f2(d - 0.3)}, ease: "none" }, 0.2);` : ""}
${loopKF(`#${p}-ju`, `{ rotation: [0, ${o.tilt || 4}, 0, ${-(o.tilt || 4)}, 0], y: [0, -6, 0, -6, 0] }`, 0.35, f2(d - 0.45), 1.2)}
${loopKF(`#${p}-gh`, "{ rotation: [0, 0, -14, 0, 0] }", 0.4, f2(d - 0.5), 0.9)}`;

// ================= GERICHT: the courtroom with the empty dock, the judge's bench, the judge (silhouette), a wall clock (c05) =================
{
  const p = "ger";
  const [s, d] = S(p);
  const o = { jx: 650, jy: 812, bx: 590, by: 1000, dx: 124, dy: 1068, dw: 390, cl: [170, 812, 170] };
  scenes.push(scene(p, "Gerichtssaal: leere Anklagebank, Richterpult mit Richter-Silhouette, Wanduhr", s, d, "", `${courtBody(p, o)}
${SPARKS(p, [[420, 990], [960, 870]], 44)}`, `${courtAnim(p, d, o)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= ANWALT: the lawyer (silhouette in a robe) steps in beside the empty dock (c06) =================
{
  const p = "anw";
  const [s, d] = S(p);
  scenes.push(scene(p, "Anwalts-Silhouette mit Robe tritt ein, daneben die leere Anklagebank", s, d, "",
    `${box("anw-gl", "", 120, 760, 460, 460, HALO(230, "#BFD4FF"))}
${box("anw-dk", "anw-stk", 560, 970, 350, 289, DOCK(), "50% 100%")}
${box("anw-la", "anw-stk", 196, 800, 300, 600, LAWYER("anw-la", { book: true }), "50% 100%")}
${SPARKS(p, [[150, 860], [560, 880], [930, 900]], 46)}`,
    `${pop("#anw-dk", 0, 0.85, 0.24, 0, 20)}
      // he steps in from the left (slides 90 px, small steps), visible from the cut frame
      tl.fromTo("#anw-la", { x: -90, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out", immediateRender: true }, 0);
      tl.to("#anw-la", { keyframes: { y: [0, -12, 0, -12, 0], rotation: [0, 2, 0, 2, 0] }, duration: 0.45, ease: "none" }, 0);
      tl.fromTo("#anw-gl", { opacity: 0, scale: 0.6 }, { opacity: 0.8, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: true }, 0.3);
${loopKF("#anw-gl", "{ scale: [1, 1.06, 1] }", 0.65, f2(d - 0.75), 0.7)}
${loopKF("#anw-la", "{ rotation: [0, -2, 0, 2, 0] }", 0.5, f2(d - 0.6), 1.2)}
      gsap.set("#anw-la-ar", { svgOrigin: "212 186" });
${loopKF("#anw-la-ar", "{ rotation: [0, -10, 0] }", 0.6, f2(d - 0.7), 0.8)}
${twinkle(p, 3, 0.3, f2(d - 0.4))}`));
}

// ================= NICHT: the empty dock, a big clock ticks, "?" over the dock (c07) =================
{
  const p = "nic";
  const [s, d] = S(p);
  scenes.push(scene(p, "Leere Anklagebank, grosse Uhr tickt", s, d, "",
    `${box("nic-cl", "nic-stk", 400, 650, 280, 280, CLOCK("nic-cl"))}
${box("nic-dk", "nic-stk", 236, 1002, 470, 388, DOCK(), "50% 100%")}
${box("nic-q0", "nic-stk", 330, 900, 64, 90, QM(), "50% 100%")}
${box("nic-q1", "nic-stk", 560, 890, 64, 90, QM(), "50% 100%")}
${box("nic-pf", "", 760, 1250, 160, 100, PUFF(160, 100, 7, "#E8DCC0", "#B8A888"))}
${SPARKS(p, [[200, 760], [880, 760]], 44)}`,
    `      gsap.set("#nic-cl-m", { svgOrigin: "100 100" }); gsap.set("#nic-cl-h", { svgOrigin: "100 100" });
${pop("#nic-cl", 0, 0.8, 0.24, 0, 0)}${pop("#nic-dk", 0.04, 0.85, 0.24, 0, 20)}
${Array.from({ length: Math.floor((d - 0.3) / 0.25) }, (_, i) => `      tl.to("#nic-cl-m", { rotation: ${(i + 1) * 30}, duration: 0.08, ease: "back.out(3)" }, ${f2(0.2 + i * 0.25)});`).join("\n")}
      tl.to("#nic-cl-h", { rotation: 60, duration: ${f2(d - 0.3)}, ease: "none" }, 0.2);
${loopKF("#nic-cl", "{ rotation: [0, 3, 0, -3, 0] }", 0.3, f2(d - 0.4), 0.5)}
      tl.fromTo(["#nic-q0", "#nic-q1"], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.5);
${loopKF("#nic-q0, #nic-q1", "{ rotation: [0, 8, 0, -8, 0] }", 0.75, f2(d - 0.85), 0.8)}
      // a little dust drifts across the empty floor
      tl.fromTo("#nic-pf", { x: 0, opacity: 0.9, scale: 0.8 }, { x: -520, opacity: 0.9, scale: 1.1, duration: ${f2(d - 0.15)}, ease: "none", immediateRender: true }, 0);
${loopKF("#nic-dk", "{ scaleY: [1, 1.01, 1] }", 0.3, f2(d - 0.4), 0.5)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= VORL: the lawyer raises his finger, beside him the summons with its seal (c08) =================
{
  const p = "vor";
  const [s, d] = S(p);
  scenes.push(scene(p, "Anwalt hebt den Zeigefinger, daneben die Vorladung (Pergament mit Siegel)", s, d, "",
    `${box("vor-gl", "", 540, 790, 380, 380, GLOWR(190, YEL, "vor-gl-g"))}
${box("vor-pa", "vor-stk", 566, 800, 330, 422, PARCHSV({ tilt: 5 }), "50% 50%")}
${box("vor-la", "vor-stk", 170, 800, 300, 600, LAWYER("vor-la", { finger: true }), "50% 100%")}
${SPARKS(p, [[150, 860], [940, 1240]], 46)}`,
    `      gsap.set("#vor-la-ar", { svgOrigin: "212 186" }); gsap.set("#vor-gl-g", { svgOrigin: "190 190" });
${pop("#vor-la", 0, 0.85, 0.24, 0, 20)}${pop("#vor-pa", 0.06, 0.7, 0.26, 8, 0)}
      // the finger goes up (arm up to the right) and wags
      tl.fromTo("#vor-la-ar", { rotation: -40 }, { rotation: -150, duration: 0.3, ease: "back.out(1.6)", immediateRender: true }, 0.15);
      tl.to("#vor-la-ar", { keyframes: { rotation: [-150, -140, -150, -140, -150] }, duration: 0.6, ease: "none" }, 0.5);
${loopKF("#vor-la-ar", "{ rotation: [-150, -144, -150] }", 1.1, f2(d - 1.2), 0.5)}
      tl.fromTo("#vor-gl", { opacity: 0, scale: 0.5 }, { opacity: 0.8, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.1);
      tl.fromTo("#vor-gl-g", { rotation: 0 }, { rotation: 40, duration: ${f2(d - 0.1)}, ease: "none", immediateRender: true }, 0.1);
${loopKF("#vor-pa", "{ y: [0, -12, 0], rotation: [0, 2, 0] }", 0.35, f2(d - 0.45), 0.9)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= ALLE: the map with many villages; only some got the summons (small scrolls), the other rats have "?" (c09) =================
{
  const p = "alle";
  const [s, d] = S(p);
  const ML = 120, MT = 690, GOT = [1, 4, 7];
  scenes.push(scene(p, "Karte mit vielen Doerfern, Ratten verstreut, nur wenige haben die Vorladung", s, d, "",
    `${box("alle-mp", "alle-stk", ML, MT, 840, 600, MAPSV(), "50% 50%")}
${VILLS.map(([x, y], i) => box(`alle-r${i}`, "alle-stk", ML + x + 22, MT + y - 64, 84, 84, RATSV(`alle-r${i}`, { look: [0, -3] }), "50% 100%")).join("\n")}
${VILLS.map(([x, y], i) => GOT.includes(i) ? box(`alle-m${i}`, "alle-stk", ML + x + 80, MT + y - 98, 62, 47, MSCROLL()) : box(`alle-q${i}`, "alle-stk", ML + x + 82, MT + y - 112, 36, 50, QM(), "50% 100%")).join("\n")}
${plate("alle-pl", 410, 1022, 260, 102, "Autun", 76)}`,
    `${pop("#alle-mp", 0, 0.9, 0.24, 0, 0)}
${popWhole("#alle-pl", 0.15, -4, -1)}
${loopKF("#alle-pl", "{ rotation: [-1, 2, -1] }", 0.4, f2(d - 0.9), 0.6)}
${VILLS.map((_, i) => pop(`#alle-r${i}`, f2(0.1 + i * 0.07), 0.3, 0.2, 0, 16)).join("\n")}
${VILLS.map((_, i) => GOT.includes(i) ? `      tl.fromTo("#alle-m${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.7 + GOT.indexOf(i) * 0.1)});`
    : `      tl.fromTo("#alle-q${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: true }, ${f2(0.95 + (i % 4) * 0.06)});`).join("\n")}
${loopKF(VILLS.map((_, i) => GOT.includes(i) ? "" : `#alle-q${i}`).filter(Boolean).join(", "), "{ rotation: [0, 10, 0, -10, 0] }", 1.25, f2(d - 1.35), 0.6)}
${loopKF(VILLS.map((_, i) => `#alle-r${i}`).join(", "), "{ y: [0, -6, 0] }", 0.7, f2(d - 0.8), 0.5)}
${plateOut("#alle-pl", d)}`));
}

// ================= UEBER: the town crier (silhouette) in front of the church tower reads out the summons, rings a bell, sound waves (c10) =================
{
  const p = "ueb";
  const [s, d] = S(p);
  scenes.push(scene(p, "Ausrufer-Silhouette vor dem Kirchturm liest die Vorladung vor, Glocke, Schallwellen", s, d, "",
    `${box("ueb-ch", "ueb-stk", 690, 760, 180, 630, CHURCH("ueb-ch"), "50% 100%")}
${box("ueb-cr", "ueb-stk", 170, 820, 320, 580, CRIER("ueb-cr"), "50% 100%")}
${box("ueb-bl", "ueb-stk", 178, 868, 90, 120, HBELL(), "50% 8%")}
${box("ueb-pa", "ueb-stk", 380, 1010, 220, 281, PARCHSV({ tilt: -4 }), "30% 90%")}
${[0, 1, 2].map((i) => box(`ueb-w${i}`, "", 500 + i * 46, 880 - i * 20, 50 + i * 8, 130 + i * 40, WAVE(), "0% 50%")).join("\n")}
${SPARKS(p, [[620, 1300], [950, 720]], 44)}`,
    `      gsap.set("#ueb-ch-bell", { svgOrigin: "100 256" });
${pop("#ueb-ch", 0, 0.85, 0.24, 0, 24)}${pop("#ueb-cr", 0.03, 0.85, 0.24, 0, 20)}${pop("#ueb-bl", 0.06, 0.7, 0.2, 0, 0)}${pop("#ueb-pa", 0.08, 0.6, 0.26, -10, 0)}
${loopKF("#ueb-bl", "{ rotation: [0, 26, 0, -26, 0] }", 0.25, f2(d - 0.35), 0.5)}
${loopKF("#ueb-ch-bell", "{ rotation: [0, -18, 0, 18, 0] }", 0.25, f2(d - 0.35), 0.8)}
${loopKF("#ueb-pa", "{ rotation: [0, 2, 0, -2, 0], y: [0, -6, 0, -6, 0] }", 0.35, f2(d - 0.45), 0.8)}
${loopKF("#ueb-cr", "{ y: [0, -6, 0] }", 0.3, f2(d - 0.4), 0.5)}
${[0, 1, 2].map((i) => `      tl.fromTo("#ueb-w${i}", { opacity: 0, scale: 0.5 }, { opacity: 0.9, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: true }, ${f2(0.2 + i * 0.08)});
${loopKF(`#ueb-w${i}`, "{ scale: [1, 1.15, 1], opacity: [0.9, 0.5, 0.9] }", f2(0.45 + i * 0.08), f2(d - 0.55 - i * 0.08), 0.45)}`).join("\n")}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= WIEDER: the empty dock again, the judge (silhouette) leans forward, puzzled "?!" (c11) =================
{
  const p = "wie";
  const [s, d] = S(p);
  const o = { jx: 650, jy: 762, bx: 590, by: 950, dx: 130, dy: 1056, dw: 380, tilt: 9 };
  scenes.push(scene(p, "Leere Anklagebank, Richter verdutzt", s, d, "", `${courtBody(p, o)}
${box("wie-q", "wie-stk", 860, 690, 70, 98, QM(), "50% 100%")}
${box("wie-x", "wie-stk", 590, 690, 40, 94, EXM(), "50% 100%")}
${box("wie-pf", "", 150, 1268, 150, 94, PUFF(150, 94, 11, "#E8DCC0", "#B8A888"))}`,
    `${courtAnim(p, d, o)}
      tl.fromTo(["#wie-q", "#wie-x"], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.45);
${loopKF("#wie-q, #wie-x", "{ rotation: [0, 10, 0, -10, 0], y: [0, -8, 0, -8, 0] }", 0.7, f2(d - 0.8), 0.7)}
      // the judge leans forward to look at the empty dock
      tl.to("#wie-jb", { keyframes: { scaleY: [1, 0.97, 1] }, duration: 0.3, ease: "none" }, 0.3);
      tl.fromTo("#wie-pf", { x: 0, opacity: 0.9 }, { x: 260, opacity: 0.9, duration: ${f2(d - 0.15)}, ease: "none", immediateRender: true }, 0);`));
}

// ================= WEG: the long path from the field to the court building, two rats at the field, paw prints along the path (c12) =================
{
  const p = "weg";
  const [s, d] = S(p);
  const PL = 110, PT = 700, NP = 9;
  const pts = Array.from({ length: NP }, (_, i) => roadPt(0.12 + (i / (NP - 1)) * 0.8));
  scenes.push(scene(p, "Weg vom Feld zum Gericht, Ratten am Feld, Pfotenspuren", s, d, "",
    `${box("weg-pt", "weg-stk", PL, PT, 860, 700, PATHSV(), "50% 50%")}
${pts.map(([x, y], i) => box(`weg-f${i}`, "", PL + x - 14, PT + y - 14, 28, 28, SV(28, 28, `<path d="${ell(14, 16, 8, 9)}" fill="${PATHD}"/><path d="${circ(6, 6, 3.5)} ${circ(14, 3, 3.5)} ${circ(22, 6, 3.5)}" fill="${PATHD}"/>`))).join("\n")}
${box("weg-r0", "weg-stk", 136, 1218, 130, 130, RATSV("weg-r0", { look: [5, -6] }), "50% 100%")}
${box("weg-r1", "weg-stk", 262, 1240, 118, 118, RATSV("weg-r1", { look: [5, -6] }), "50% 100%")}
${SPARKS(p, [[860, 720], [150, 760]], 44)}`,
    `${pop("#weg-pt", 0, 0.92, 0.24, 0, 0)}${pop("#weg-r0", 0.08, 0.6, 0.22, 0, 20)}${pop("#weg-r1", 0.14, 0.6, 0.22, 0, 20)}
${pts.map((_, i) => `      tl.fromTo("#weg-f${i}", { opacity: 0, scale: 0.3 }, { opacity: 0.9, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: true }, ${f2(0.3 + i * 0.16)});`).join("\n")}
${loopKF("#weg-r0, #weg-r1", "{ y: [0, -10, 0], rotation: [0, 4, 0] }", 0.4, f2(d - 0.5), 0.6)}
${twinkle(p, 2, 0.3, f2(d - 0.4))}`));
}

// ================= GEFAHR: the road close up, a red warning sign pops up beside it (held until the cut) (c13) =================
{
  const p = "gef";
  const [s, d] = S(p);
  scenes.push(scene(p, "Weg mit Warnschild", s, d, "",
    `${box("gef-rd", "gef-stk", 110, 980, 860, 420, ROAD2(), "50% 100%")}
${box("gef-sg", "gef-stk", 330, 620, 420, 620, WARN(), "50% 100%")}
${SPARKS(p, [[200, 760], [900, 800]], 48)}`,
    `${pop("#gef-rd", 0, 0.92, 0.22, 0, 0)}
      tl.fromTo("#gef-sg", { scale: 0.6, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.24, ease: "power3.out", immediateRender: true }, 0);
      tl.to("#gef-sg", { keyframes: { rotation: [0, 6, -5, 3, 0] }, duration: 0.5, ease: "none" }, 0.24);
${loopKF("#gef-sg", "{ rotation: [0, 2, 0, -2, 0], scale: [1, 1.03, 1, 1.03, 1] }", 0.74, f2(d - 0.84), 0.5)}
${twinkle(p, 2, 0.2, f2(d - 0.3))}`));
}

// ================= KATZEN: grim cat silhouettes sit on the walls (they only sit), the rats tremble (c14, punchline) =================
{
  const p = "kat";
  const [s, d] = S(p);
  const cats = [[150, 800, 200], [700, 742, 200], [446, 912, 180]];
  scenes.push(scene(p, "Grimmige Katzen-Silhouetten sitzen auf Mauern, Ratten zittern", s, d, "",
    `${box("kat-w0", "kat-stk", 112, 1040, 330, 170, WALLSV(330, 170, 11), "50% 100%")}
${box("kat-w1", "kat-stk", 640, 982, 330, 170, WALLSV(330, 170, 12), "50% 100%")}
${box("kat-w2", "kat-stk", 400, 1134, 280, 140, WALLSV(280, 140, 13), "50% 100%")}
${cats.map(([x, y, w], i) => box(`kat-c${i}`, "kat-stk", x, y, w, Math.round(w * 1.3), CATSV(`kat-c${i}`), "50% 100%")).join("\n")}
${[[214, 1250], [400, 1262], [586, 1250]].map(([x, y], i) => box(`kat-r${i}`, "kat-stk", x, y, 130, 130, RATSV(`kat-r${i}`, { scared: true, look: [0, -5] }), "50% 100%")).join("\n")}`,
    `${[0, 1, 2].map((i) => pop(`#kat-w${i}`, f2(i * 0.03), 0.9, 0.2, 0, 0)).join("\n")}
${cats.map((_, i) => `${pop(`#kat-c${i}`, f2(0.04 + i * 0.05), 0.7, 0.24, 0, 20)}
      gsap.set("#kat-c${i}-tl", { svgOrigin: "150 238" });
${loopKF(`#kat-c${i}-tl`, `{ rotation: [0, ${i % 2 ? 10 : -10}, 0] }`, 0.3, f2(d - 0.4), 1.1)}
${loopKF(`#kat-c${i}-pp`, `{ x: [0, ${i === 0 ? 5 : -5}, 0] }`, f2(0.35 + i * 0.1), f2(d - 0.45 - i * 0.1), 1.0)}`).join("\n")}
${[0, 1, 2].map((i) => `${pop(`#kat-r${i}`, f2(0.06 + i * 0.04), 0.7, 0.2, 0, 16)}
${loopKF(`#kat-r${i}`, "{ x: [0, -4, 4, -4, 0], rotation: [0, -2, 2, -2, 0] }", 0.3, f2(d - 0.4), 0.2)}`).join("\n")}`));
}

// ================= SANDE: the case file closes (cover flips over), dust puffs, a few sand grains; the gavel rests beside it (c15) =================
{
  const p = "san";
  const [s, d] = S(p);
  const puffs = [[470, 1150, 180, 110], [740, 1170, 190, 116], [600, 820, 200, 120], [810, 880, 140, 90]];
  scenes.push(scene(p, "Akte wird zugeklappt, Staubwoelkchen", s, d, "",
    `${box("san-gb", "san-stk", 130, 1290, 220, 85, BLOCK())}
${box("san-gh", "san-stk", 150, 1258, 230, 102, GAVELH(), "92% 50%")}
${box("san-fo", "san-stk", 110, 900, 860, 328, AKTE("san-fo"), "75% 50%")}
${puffs.map(([x, y, w, h], i) => box(`san-p${i}`, "", x, y, w, h, PUFF(w, h, 20 + i, "#EADBB6", "#BCA982"))).join("\n")}
${[0, 1, 2, 3, 4].map((i) => box(`san-g${i}`, "", 560 + i * 80, 1232, 24, 24, SANDG())).join("\n")}`,
    `      gsap.set("#san-fo-cv", { svgOrigin: "420 160", scaleX: -1 });
${pop("#san-fo", 0, 0.9, 0.22, 0, 0)}${pop("#san-gh", 0.05, 0.8, 0.22, 0, 0)}${pop("#san-gb", 0.05, 0.8, 0.22, 0, 0)}
      // the cover flips over the papers: closed at 0.75 s
      tl.to("#san-fo-cv", { scaleX: 1, duration: 0.4, ease: "power2.in" }, 0.35);
      tl.to("#san-fo", { keyframes: { scaleY: [1, 0.94, 1.02, 1] }, duration: 0.25, ease: "none" }, 0.75);
      tl.to("#san-gh", { keyframes: { rotation: [0, -16, 0] }, duration: 0.25, ease: "none" }, 0.8);
${puffs.map((_, i) => `      tl.fromTo("#san-p${i}", { opacity: 0, scale: 0.3 }, { opacity: 0.95, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, ${f2(0.76 + i * 0.05)});
${loopKF(`#san-p${i}`, `{ y: [0, -14, 0], x: [0, ${i % 2 ? 10 : -10}, 0] }`, f2(1.06 + i * 0.05), f2(d - 1.16 - i * 0.05), 0.8)}`).join("\n")}
${[0, 1, 2, 3, 4].map((i) => `      tl.fromTo("#san-g${i}", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.in", immediateRender: true }, ${f2(0.85 + i * 0.08)});
${loopKF(`#san-g${i}`, "{ y: [0, -6, 0] }", f2(1.15 + i * 0.08), f2(d - 1.25 - i * 0.08), 0.5)}`).join("\n")}
${loopKF("#san-fo", "{ rotation: [0, 1.5, 0, -1.5, 0] }", 1.0, f2(d - 1.1), 0.9)}`));
}

// ================= FRAGE: the gavel with a big "?", a hopeful rat, a comment bubble; at the end the hook picture comes back (loop) =================
{
  const p = "frage";
  const [s, d] = S(p);
  const LOOP = f2(C.c17[0] - s);
  const hp = "frageh";
  const hookIds = [`#${hp}-pa`, `#${hp}-gb`, `#${hp}-gh`, `#${hp}-r0`, `#${hp}-r1`, `#${hp}-r2`, `#${hp}-q0`, `#${hp}-q1`, `#${hp}-q2`, `#${hp}-s0`, `#${hp}-s1`, `#${hp}-s2`];
  const own = ["#frage-bb", "#frage-q", "#frage-s0", "#frage-s1"];
  scenes.push(scene(p, "Richterhammer mit Fragezeichen, hoffnungsvolle Ratte, Kommentar-Blase; Loop zum Hook-Bild", s, d, "",
    `${hookBody(hp, `${p}-stk`)}
${box("frage-gb", "frage-stk", 300, 1120, 320, 123, BLOCK())}
${box("frage-gh", "frage-stk", 250, 900, 440, 196, GAVELH(), "92% 50%")}
${box("frage-q", "frage-stk", 760, 740, 120, 168, QM(), "50% 100%")}
${box("frage-r", "frage-stk", 130, 1210, 170, 170, RATSV("frage-r", { look: [6, -6] }), "50% 100%")}
${box("frage-bb", "frage-stk", 690, 960, 260, 208, BUBBLE(), "20% 100%")}
${SPARKS(p, [[660, 1300], [200, 860]], 46)}`,
    `      gsap.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 0 });
${hookSet(hp)}
      gsap.set("#${hp}-s0, #${hp}-s1, #${hp}-s2", { scale: 1, rotation: 0 });
${pop("#frage-gb", 0, 0.8, 0.22, 0, 0)}${pop("#frage-gh", 0, 0.7, 0.25, -10, 0)}${pop("#frage-r", 0.08, 0.6, 0.24, 0, 24)}
      tl.fromTo("#frage-q", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0.25);
      tl.fromTo("#frage-bb", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: true }, 0.4);
${loopKF("#frage-bb", "{ rotation: [0, -4, 0, 4, 0], y: [0, -10, 0, -10, 0] }", 0.65, f2(LOOP - 0.85), 1.0)}
${loopKF("#frage-q", "{ rotation: [0, 8, 0, -8, 0] }", 0.5, f2(LOOP - 0.6), 0.9)}
${loopKF("#frage-gh", "{ rotation: [0, 0, -12, 0, 0] }", 0.35, f2(LOOP - 0.45), 1.0)}
${loopKF("#frage-r", "{ y: [0, -12, 0] }", 0.35, f2(LOOP - 0.45), 0.55)}
${twinkle(p, 2, 0.2, f2(LOOP - 0.3))}
      // the bubble, the "?" and the sparkles fade with the text in the last 3 frames; gavel, block and rat stay full, the hook picture replaces them in the loop frame
      tl.to([${own.map((x) => `"${x}"`).join(", ")}], { opacity: 0, scale: 0.85, duration: 0.1, ease: "none" }, ${f2(LOOP - 0.1)});
      tl.set(["#frage-gb", "#frage-gh", "#frage-r"], { opacity: 0 }, ${LOOP});
      // loop (${LOOP}): one-frame switch to the hook picture in its frame-0 state
      tl.set([${hookIds.map((x) => `"${x}"`).join(", ")}], { opacity: 1 }, ${LOOP});`,
    { exit: false, kb: false }));
}
