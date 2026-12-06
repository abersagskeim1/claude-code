// Label fit check (Folge 13; Folge 16: TNT crate labels are SVG <text> in a <rect> band): every name plate / sign text must sit inside its plate with at least 12 px inner padding
// (left, right, top, bottom; measured from the text's glyph ink - advance box in x, glyph bounds in y - to the inner edge of the plate border), and every
// label is at least 72 px. Plates: .plate > [id$=-t]. SVG labels: <text> inside the smallest <rect> of the same svg that holds it.
// Each scene is measured 1.2 s after its start (pop-ins finished); Klotz's poster prop at its mid-time.
// Usage: PUPPETEER_CORE=<path> node tools/platefit.mjs <preview_url>
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_CORE);
const [url] = process.argv.slice(2);
import fs from "node:fs";
const KI = JSON.parse(fs.readFileSync(new URL("./klotz.json", import.meta.url)));
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"], headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
await p.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
await p.waitForFunction(() => window.__player && window.__playerReady !== false, { timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
const hosts = await p.evaluate(() => [...document.querySelectorAll("#root > [data-composition-id]")].map((h) => ({ id: h.getAttribute("data-composition-id"), s: +h.dataset.start, d: +h.dataset.duration })).filter((h) => !["bg", "captions"].includes(h.id)));
let bad = 0, n = 0;
for (const h of hosts) {
  const times = h.id === "klotz" ? [KI.RAISE_T + 0.5, KI.LOR_ON + 0.5] : [h.s + 1.2]; // Folge 20: Klotz's prop (laurel wreath) carries no label; measured anyway
  for (const t of times) {
    await p.evaluate(async (t) => { window.__player.renderSeek(t); if (window.__hfWaitForSeekCompletion) await window.__hfWaitForSeekCompletion(); }, t);
    const res = await p.evaluate((hid) => {
      const host = document.querySelector(`#root > [data-composition-id="${hid}"]`); const out = [];
      // ink of one text run: x from the range, y from the glyph bounds (canvas measureText) on each line's baseline
      const cv = document.createElement("canvas").getContext("2d");
      const inkY = (rects, font, txt, sc) => { cv.font = font; const fm = cv.measureText("Hg"), m = cv.measureText(txt);
        let top = 1e9, bot = -1e9; for (const r of rects) { const base = r.top + fm.fontBoundingBoxAscent * sc; top = Math.min(top, base - m.actualBoundingBoxAscent * sc); bot = Math.max(bot, base + m.actualBoundingBoxDescent * sc); } return [top, bot]; };
      // Folge 17: a plate that is hidden at the measuring time (opacity < 0.03 incl. ancestors, e.g. a calendar sheet already torn off) is skipped
      const op = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden") return 0; o *= +cs.opacity; } return o; };
      host.querySelectorAll(".plate").forEach((pl) => {
        const tx = pl.querySelector('[id$="-t"]'); if (!tx || op(pl) < 0.03) return;
        const r = document.createRange(); r.selectNodeContents(tx); const g = r.getBoundingClientRect();
        const q = pl.getBoundingClientRect(), cs = getComputedStyle(pl), bw = parseFloat(cs.borderTopWidth), sc = q.width / pl.offsetWidth;
        const L = q.left + bw * sc, R = q.right - bw * sc, T = q.top + bw * sc, B = q.bottom - bw * sc;
        const tcs = getComputedStyle(tx), lines = [...r.getClientRects()].filter((x) => x.width > 4);
        const [it, ib] = inkY(lines, `${tcs.fontSize} ${tcs.fontFamily}`, tx.textContent.replace(/\s/g, ""), sc);
        out.push({ id: pl.id, txt: tx.innerHTML.replace(/<br\/?>/g, " / ").replace(/<[^>]+>/g, ""), size: parseFloat(tcs.fontSize), pad: [g.left - L, R - g.right, it - T, B - ib].map((v) => Math.round(v / sc)) });
      });
      host.querySelectorAll("svg text").forEach((tx, i) => {
        const g = tx.getBoundingClientRect(), svg = tx.ownerSVGElement, cx = (g.left + g.right) / 2, cy = (g.top + g.bottom) / 2;
        let best = null;
        svg.querySelectorAll("rect").forEach((rc) => { const q = rc.getBoundingClientRect(); if (q.left <= cx && cx <= q.right && q.top <= cy && cy <= q.bottom && (!best || q.width * q.height < best.width * best.height)) best = q; });
        const sc = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, fs = parseFloat(tx.getAttribute("font-size"));
        // glyph ink: baseline = the text's y attribute
        cv.font = `${fs}px ${tx.getAttribute("font-family")}`; const m = cv.measureText(tx.textContent);
        const base = svg.getBoundingClientRect().top + (+tx.getAttribute("y")) * sc, it = base - m.actualBoundingBoxAscent * sc, ib = base + m.actualBoundingBoxDescent * sc;
        const own = svg.closest("[id]"), hs = own.getBoundingClientRect().width / own.offsetWidth || 1;
        out.push({ id: (tx.id || own.id + ">text" + i), txt: tx.textContent, size: Math.round((fs * sc) / hs), pad: best ? [g.left - best.left, best.right - g.right, it - best.top, best.bottom - ib].map((v) => Math.round(v / hs)) : null, free: !best });
      });
      return out;
    }, h.id);
    for (const r of res) {
      n++;
      const issues = [];
      if (r.size < 72) issues.push("SMALL");
      if (r.pad && Math.min(...r.pad) < 12) issues.push("TIGHT");
      if (issues.length) bad++;
      console.log(`${h.id} @${t.toFixed(2)} ${r.id} "${r.txt}" ${r.size}px pad L/R/T/B ${r.pad ? r.pad.join("/") : "(free label)"} ${issues.join(" ")}`);
    }
  }
}
console.log(bad ? `${bad} of ${n} labels with issues` : `all ${n} labels fit (>= 72 px, >= 12 px padding)`);
await b.close();
