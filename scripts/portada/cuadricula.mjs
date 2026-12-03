/*
 * Cuadrícula de materias de la portada (Erwin, 2-dic-2026): foto a 1280, 375 y 320
 * con medidas (ancho, alto, líneas del título) y desborde horizontal.
 *   node scripts/portada/cuadricula.mjs http://localhost:8099 prefijo [hover]
 */
import { createRequire } from "node:module";
const require = createRequire("/home/user/aprendefae/package.json");
const { chromium } = require("playwright");
const [,, url, pref, hover] = process.argv;
const b = await chromium.launch();
for (const [w,h] of [[1280,900],[375,812],[320,700]]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:2 });
  const p = await ctx.newPage();
  await p.route("**/*", r => r.request().url().includes("fake.supabase") ? r.fulfill({status:200,contentType:"application/json",body:"[]"}) : r.request().url().startsWith(url)? r.continue() : r.abort());
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(url); await p.waitForTimeout(1800);
  const grid = p.locator("button.fae-materia").first().locator("xpath=ancestor::div[contains(@style,'grid') or contains(@class,'materias')][1]");
  const info = await p.$$eval("button.fae-materia", bs => bs.map(b => { const r=b.getBoundingClientRect(); const t=b.querySelector(".fae-tema__titulo"); return `${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} lineas=${Math.round(t.getBoundingClientRect().height/parseFloat(getComputedStyle(t).lineHeight))}`; }));
  const over = await p.evaluate(()=>document.documentElement.scrollWidth - innerWidth);
  console.log(w, "desborde", over, info.join(" | "));
  const first = p.locator("button.fae-materia").first(); await first.scrollIntoViewIfNeeded();
  const boxes = await p.$$eval("button.fae-materia", bs => bs.map(b=>b.getBoundingClientRect()).map(r=>({x:r.x+scrollX,y:r.y+scrollY,r:r.right+scrollX,b:r.bottom+scrollY})));
  const x=Math.max(0,Math.min(...boxes.map(b=>b.x))-24), y=Math.min(...boxes.map(b=>b.y))-24;
  const clip={x, y, width:Math.min(w, Math.max(...boxes.map(b=>b.r))+24)-x, height:Math.max(...boxes.map(b=>b.b))+24-y};
  if (hover) await p.locator("button.fae-materia").nth(1).hover(), await p.waitForTimeout(400);
  await p.screenshot({ path:`${pref}-${w}.png`, clip, fullPage:true });
  await ctx.close();
}
await b.close();
