// Upload thumbnail (Folge 43): the frame-0 motif (a potato on a velvet cushion on its pedestal behind a velvet rope, a guard silhouette
// beside it, "?"; Klotz amazed bottom right), rendered from the real composition at t = 0, captions hidden, "KÖNIGLICHE / KNOLLE?!"
// (yellow, thick outline; 2 yellow words) in two lines, one size fitted so each line is <= 860 px wide. It does not repeat the title
// ("Ließ dieser KÖNIG Kartoffeln bewachen?!"; neither KARTOFFEL nor KÖNIG alone) and does not reveal the punchline (the grave).
// No negative letter spacing.
// Usage: PUPPETEER_CORE=<path> node tools/thumb.mjs <preview_url> <out_png>
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_CORE);
const [url, png] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"], headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
await p.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
await p.waitForFunction(() => window.__player && window.__playerReady !== false, { timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
const seek = (t) => p.evaluate(async (t) => { window.__player.renderSeek(t); if (window.__hfWaitForSeekCompletion) await window.__hfWaitForSeekCompletion(); }, t);
await p.evaluate(() => {
  const st = document.createElement("style");
  st.textContent = `[data-composition-id="captions"] { opacity: 0 !important; }
    #thumb-txt { position: absolute; left: 80px; top: 300px; width: 920px; text-align: center; z-index: 99; font-family: 'Lilita One'; color: #FFD23F;
      line-height: 1.02; letter-spacing: 0.02em; word-spacing: 0; white-space: nowrap; }
    .thumb-l { display: inline-block; font-size: 210px; -webkit-text-stroke: 34px #0A0F22; paint-order: stroke fill; text-shadow: 0 20px 0 #050814; }
    .thumb-gap { display: inline-block; width: 40px; }`;
  document.head.appendChild(st);
  const d = document.createElement("div"); d.id = "thumb-txt";
  d.innerHTML = '<span id="thumb-a" class="thumb-l">KÖNIGLICHE</span><br/><span id="thumb-b" class="thumb-l">KNOLLE?!</span>';
  document.querySelector("#root").appendChild(d);
});
await p.evaluate(() => document.fonts.ready);
await p.evaluate(() => { const ls = [...document.querySelectorAll(".thumb-l")]; let fs = 210;
  while (ls.some((a) => a.getBoundingClientRect().width > 860) && fs > 60) { fs -= 2; ls.forEach((a) => (a.style.fontSize = fs + "px")); }
  document.querySelector("#thumb-txt").dataset.fs = fs; });
await seek(0.05); await seek(0);
const box = await p.evaluate(() => { const t = document.querySelector("#thumb-txt"); return t.dataset.fs + "px " + [...document.querySelectorAll(".thumb-l")].map((a) => { const r = a.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).join(","); }).join(" | "); });
await p.screenshot({ path: png, type: "png" });
await b.close();
console.log("ok text", box);
