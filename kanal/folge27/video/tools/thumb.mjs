// Upload thumbnail (Folge 27): the frame-0 motif (the huge bicorne hat over the tiny measuring stick, the "?"; Klotz amazed bottom right),
// rendered from the real composition at t = 0, captions hidden, "WIE GROSS WIRKLICH?!" (3 yellow words, thick outline) in two lines
// ("WIE GROSS" / "WIRKLICH?!"; GROSS with SS: Lilita One has no capital sharp s), one common size fitted so each line is <= 900 px wide.
// It does not repeat the title ("War NAPOLEON wirklich so klein?!") and does not reveal the punchline (normal height). No negative letter spacing.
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
    #thumb-txt { position: absolute; left: 80px; top: 400px; width: 920px; text-align: center; z-index: 99; font-family: 'Lilita One'; color: #FFD23F;
      line-height: 1.0; letter-spacing: 0.02em; word-spacing: 0; white-space: nowrap; paint-order: stroke fill; text-shadow: 0 20px 0 #050814; }
    #thumb-a, #thumb-b { display: inline-block; font-size: 200px; -webkit-text-stroke: 34px #0A0F22; paint-order: stroke fill; }`;
  document.head.appendChild(st);
  const d = document.createElement("div"); d.id = "thumb-txt";
  d.innerHTML = '<span id="thumb-a">WIE GROSS</span><br/><span id="thumb-b">WIRKLICH?!</span>';
  document.querySelector("#root").appendChild(d);
});
await p.evaluate(() => document.fonts.ready);
await p.evaluate(() => { const a = document.querySelector("#thumb-a"), b = document.querySelector("#thumb-b"); let fs = 200; while (Math.max(a.getBoundingClientRect().width, b.getBoundingClientRect().width) > 900 && fs > 60) { fs -= 2; a.style.fontSize = b.style.fontSize = fs + "px"; } a.dataset.fs = fs; });
await seek(0.05); await seek(0);
const box = await p.evaluate(() => { const a = document.querySelector("#thumb-a"), r = a.getBoundingClientRect(), q = document.querySelector("#thumb-b").getBoundingClientRect(); return a.dataset.fs + "px " + [Math.min(r.left, q.left), r.top, Math.max(r.right, q.right), q.bottom].map(Math.round).join(","); });
await p.screenshot({ path: png, type: "png" });
await b.close();
console.log("ok text", box);
