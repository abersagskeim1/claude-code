// Per-frame check: does any visible graphic come closer than GAP px to visible caption text or to Klotz?
// Folge 5: Klotz (#k-wrap, with bob/squash/lean transforms) is an obstacle for every scene graphic too.
// Folge 7: Klotz's props (.k-prop: bucket helmet, scroll on the easel, stamp) are obstacles for scene graphics as well.
// Folge 16: the one grey blob in Klotz's layer (#k-blob) must keep the gap to Klotz too, except in its own window
// [BLOB_T, LOOPK) from tools/klotz.json (it flies onto his head and sits there until the loop).
// Folge 17: the blocks in Klotz's layer (.k-blk: tower, head blocks, trophy handles) keep the gap to Klotz too, except in the
// window [FALL_T, LOOPK) from tools/klotz.json (two blocks fall on his head, hop over to the trophy, all gone at the loop).
// Folge 18: every Klotz prop (.k-prop: hill, flag, coin, certificate) keeps the gap to Klotz too. The stamp (.k-stamp) also keeps it to
// his other props, except in its window [STAMP_T, LOOPK) from tools/klotz.json (it falls onto his certificate and hovers above it).
// Folge 19: every Klotz prop keeps the gap to Klotz, except in its own window from tools/klotz.json EXEMPT
// (k-fd: the field he pushes away, [FIELD_T, GONE_T); k-dia: the diadem he tries on, [DIA_T, LOOPK)). Props always keep the gap to captions.
// Folge 20: the one exempt prop is the laurel wreath k-lor [LOR_T, LOOPK): the horse tosses it from its head onto Klotz's head, so in that
// window it is exempt from Klotz AND from the scene graphics (the horse it leaves); it still keeps the gap to the captions. Every other
// graphic keeps 40 px to Klotz and to the captions in every frame.
// Folge 21: no exempt prop (EXEMPT is empty). Klotz's toy car, bulb horn and honk waves are part of Klotz (inside #k-wrap, whose box holds
// Klotz and the car and moves with the lane change), so every scene graphic keeps 40 px to that box and to the captions in every frame.
// Folge 22: Klotz's props are the flower pot (k-pot), the ONE noodle (k-noodle) and the watering can with its drops (k-can).
// EXEMPT in tools/klotz.json holds a LIST of windows per prop: the noodle [POT_T, PLANT_END) while he holds and plants it and
// [EAT_T, LOOPK) while he eats it; the can [WATER_T, WATER_END) while he holds it. Only in those windows a prop may come closer than
// GAP to Klotz. Props are always obstacles for every scene graphic and always keep the gap to the captions; the pot never needs an exemption.
// Folge 33: k-cb (the cube in his hand) and k-md (the medal) have EXEMPT windows; hits are confirmed by a second, cold seek.
// Folge 46: EXEMPT windows for the chalk (k-ch while held, k-chb while it falls behind his back). The wig (on his head, carried, and blown
// away before the loop) and the front hand copy are part of Klotz (svg #k-front inside his body box).
// Folge 47: EXEMPT windows for the traffic paddle (k-ke while held beside his head, k-keb while it is pulled out from behind his back and
// while it falls behind his back). The hand copy (k-keh, class k-hand) is part of Klotz.
// Usage: node tools/overlap.mjs <preview_url> <gap_px> [t0 t1]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_CORE);
const [url, gapS, t0s, t1s] = process.argv.slice(2);
const GAP = +gapS;
import fs from "node:fs";
const KI = JSON.parse(fs.readFileSync(new URL("./klotz.json", import.meta.url)));
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"], headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
await p.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
await p.waitForFunction(() => window.__player && window.__playerReady !== false, { timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
const dur = await p.evaluate(() => window.__player.getDuration());
const T0 = t0s ? +t0s : 0, T1 = t1s ? +t1s : dur;
const hits = {};
for (let f = Math.round(T0 * 30); f < Math.round(T1 * 30); f++) {
  const t = f / 30;
  const seekTo = (t) => p.evaluate(async (t) => { window.__player.renderSeek(t); if (window.__hfWaitForSeekCompletion) await window.__hfWaitForSeekCompletion(); }, t);
  await seekTo(t);
  const measure = () => p.evaluate(([GAP, T, EX]) => {
    const op = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden") return 0; o *= +cs.opacity; } return o; };
    const clip = (el, r) => { let { left, top, right, bottom } = r; for (let e = el.parentElement; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.overflow === "hidden" || cs.overflowX === "hidden") { const q = e.getBoundingClientRect(); left = Math.max(left, q.left); top = Math.max(top, q.top); right = Math.min(right, q.right); bottom = Math.min(bottom, q.bottom); } } return { left, top, right, bottom }; };
    const capRoot = document.querySelector('[data-composition-id="captions"]');
    const texts = [];
    capRoot.querySelectorAll(".g, .yr").forEach((g) => { if (op(g) < 0.03) return; const r = g.getBoundingClientRect(); if (r.width < 2) return; texts.push({ id: g.id, l: r.left - 8, t: r.top - 8, r: r.right + 8, b: r.bottom + 8 }); });
    const kw = document.querySelector("#k-wrap");
    const klotzBoxes = [(() => { const r = kw.getBoundingClientRect(); return { id: "KLOTZ", l: r.left, t: r.top, r: r.right, b: r.bottom }; })()];
    document.querySelectorAll(".k-prop").forEach((e) => { if (op(e) < 0.03) return; const r = e.getBoundingClientRect(); if (r.width < 2) return; klotzBoxes.push({ id: "KLOTZ:" + e.id, l: r.left, t: r.top, r: r.right, b: r.bottom }); });
    const out = [];
    const hosts = [...document.querySelectorAll('#root > [data-composition-id]')].filter((h) => !["captions", "bg"].includes(h.getAttribute("data-composition-id")));
    for (const h of hosts) {
      h.querySelectorAll("*").forEach((el) => {
        if (el.closest("defs") || el.closest("symbol")) return;
        const tag = el.tagName.toLowerCase();
        let isG = false;
        if (tag === "svg") { const r = el.getBoundingClientRect(); isG = r.width > 4 && r.height > 4 && !el.parentElement.closest("svg"); }
        else if (el.namespaceURI === "http://www.w3.org/1999/xhtml") {
          if (el.querySelector("*")) { const cs = getComputedStyle(el); isG = (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0) && !el.id.endsWith("-out") && !el.id.endsWith("-kb"); }
          else { const cs = getComputedStyle(el); isG = cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0 || (el.textContent || "").trim().length > 0; }
        }
        if (!isG) return;
        if (el.id === "k-shadow") return;
        const o = op(el); if (o < 0.03) return;
        const c = clip(el, el.getBoundingClientRect());
        if (c.right - c.left < 2 || c.bottom - c.top < 2) return;
        const isKlotz = h.getAttribute("data-composition-id") === "klotz";
        const prop = isKlotz ? el.closest(".k-prop") : null;
        const inWin = (w) => !!(w && w.some(([a, b]) => T >= a && T < b));
        const exempt = prop ? inWin(EX[prop.id]) : false;
        let obst;
        if (!isKlotz) obst = texts.concat(klotzBoxes);
        else if (!prop) obst = texts; // Klotz himself
        else obst = texts.concat(exempt ? [] : klotzBoxes.filter((b) => b.id === "KLOTZ"));
        for (const tx of obst) {
          const dx = Math.max(tx.l - c.right, c.left - tx.r, 0), dy = Math.max(tx.t - c.bottom, c.top - tx.b, 0);
          const d = Math.max(dx, dy) > 0 ? Math.hypot(dx, dy) : 0;
          if (d <= GAP) out.push([h.getAttribute("data-composition-id") + ":" + (el.id || ((el.parentElement && el.parentElement.id) || "?") + ">" + tag), tx.id.replace(/-w\d+$/, ""), Math.round(d)]);
        }
      });
    }
    return out;
  }, [GAP, t, KI.EXEMPT]);
  let res = await measure();
  // Folge 33: the preview player now and then paints one sub-timeline at a stale time for a single sequential seek (not reproducible,
  // never in the render). A hit only counts when it is still there after the same frame is sought again (cold: via t = 0).
  if (res.length) { await seekTo(0); await seekTo(t); res = await measure(); }
  for (const [g, c, d] of res) { const k = g + " ~ " + c; if (!hits[k]) hits[k] = { from: t, to: t, min: d }; hits[k].to = t; hits[k].min = Math.min(hits[k].min, d); }
}
const rows = Object.entries(hits).sort((a, b) => a[1].from - b[1].from);
for (const [k, v] of rows) console.log(`${v.from.toFixed(2)}-${v.to.toFixed(2)}s  min ${v.min}px  ${k}`);
console.log(rows.length ? `${rows.length} problems` : "no problems");
await b.close();
