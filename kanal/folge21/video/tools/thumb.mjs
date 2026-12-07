// Upload thumbnail (Folge 21): the frame-0 motif (a road from above, two cars in the middle of the lane change with big arrows, the H sign
// and a right-arrow sign; Klotz shocked in his toy car bottom right), rendered from the real composition at t = 0, captions hidden, "ALLE AUF / RECHTS?!" in yellow
// with a thick outline (does not repeat the title). No negative letter spacing, fixed word gap.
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
    #thumb-txt { position: absolute; left: 80px; top: 290px; width: 920px; text-align: center; z-index: 99; font-family: 'Lilita One'; color: #FFD23F;
      line-height: 1.0; letter-spacing: 0.02em; word-spacing: 0; -webkit-text-stroke: 36px #0A0F22; paint-order: stroke fill; text-shadow: 0 20px 0 #050814; }
    #thumb-txt span { display: inline-block; margin: 0 14px; }
    #thumb-a, #thumb-b { font-size: 200px; } #thumb-c { font-size: 200px; } #thumb-a, #thumb-b, #thumb-c { -webkit-text-stroke: 36px #0A0F22; }`;
  document.head.appendChild(st);
  const d = document.createElement("div"); d.id = "thumb-txt";
  d.innerHTML = '<span id="thumb-a">ALLE</span><span id="thumb-b">AUF</span><br/><span id="thumb-c">RECHTS?!</span>';
  document.querySelector("#root").appendChild(d);
});
await p.evaluate(() => document.fonts.ready);
await seek(0.05); await seek(0);
const box = await p.evaluate(() => ["#thumb-a", "#thumb-b", "#thumb-c"].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).join(","); }).join(" | "));
await p.screenshot({ path: png, type: "png" });
await b.close();
console.log("ok text", box);
