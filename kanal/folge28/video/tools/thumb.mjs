// Upload thumbnail (Folge 28): the frame-0 motif (the brass balance: a red-white flamed tulip against a stepped-gable canal house, level;
// Klotz amazed bottom right), rendered from the real composition at t = 0, captions hidden, "5.000 GULDEN?!" (number + 1 word, yellow,
// thick outline) in ONE line (number and unit stay together, protected space; the dot inside the number is its own element), one size
// fitted so the line is <= 900 px wide. It does not repeat the title ("Eine TULPE so teuer wie ein Haus?!") and does not reveal the
// punchline (myth / no bankruptcies). No negative letter spacing.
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
    #thumb-txt { position: absolute; left: 80px; top: 560px; width: 920px; text-align: center; z-index: 99; font-family: 'Lilita One'; color: #FFD23F;
      line-height: 1.0; letter-spacing: 0.02em; word-spacing: 0; white-space: nowrap; paint-order: stroke fill; text-shadow: 0 20px 0 #050814; }
    #thumb-a { display: inline-block; font-size: 200px; -webkit-text-stroke: 34px #0A0F22; paint-order: stroke fill; }
    #thumb-a .nd { display: inline-block; margin: 0 0.06em; }`;
  document.head.appendChild(st);
  const d = document.createElement("div"); d.id = "thumb-txt";
  d.innerHTML = '<span id="thumb-a">5<span class="nd">.</span>000&nbsp;GULDEN?!</span>';
  document.querySelector("#root").appendChild(d);
});
await p.evaluate(() => document.fonts.ready);
await p.evaluate(() => { const a = document.querySelector("#thumb-a"); let fs = 200; while (a.getBoundingClientRect().width > 900 && fs > 60) { fs -= 2; a.style.fontSize = fs + "px"; } a.dataset.fs = fs; });
await seek(0.05); await seek(0);
const box = await p.evaluate(() => { const a = document.querySelector("#thumb-a"), r = a.getBoundingClientRect(); return a.dataset.fs + "px " + [r.left, r.top, r.right, r.bottom].map(Math.round).join(","); });
await p.screenshot({ path: png, type: "png" });
await b.close();
console.log("ok text", box);
