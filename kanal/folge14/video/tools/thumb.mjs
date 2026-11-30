// Upload thumbnail (Folge 14): the frame-0 motif (particle light streak from the starry sky into a retro TV, the figure flies up, ringed planet; Klotz shocked with his tin-foil hat
// bottom right), rendered from the real composition at t = 0, captions hidden,
// "1.000 $?!" in yellow with a thick outline (the dot is its own element with 0.08 em space). No negative letter spacing.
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
    #thumb-txt { position: absolute; left: 80px; top: 360px; width: 920px; text-align: center; z-index: 99; font-family: 'Lilita One'; color: #FFD23F;
      line-height: 1.0; letter-spacing: 0.02em; -webkit-text-stroke: 40px #0A0F22; paint-order: stroke fill; text-shadow: 0 22px 0 #050814; }
    #thumb-txt span { display: inline-block; font-size: 200px; }`;
  document.head.appendChild(st);
  const d = document.createElement("div"); d.id = "thumb-txt"; d.innerHTML = '<span id="thumb-a">1<span id="thumb-d" style="display:inline-block;margin:0 0.08em;">.</span>000 $?!</span>';
  document.querySelector("#root").appendChild(d);
});
await p.evaluate(() => document.fonts.ready);
await seek(0.05); await seek(0);
const box = await p.evaluate(() => ["#thumb-a"].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).join(","); }).join(" | "));
await p.screenshot({ path: png, type: "png" });
await b.close();
console.log("ok text", box);
