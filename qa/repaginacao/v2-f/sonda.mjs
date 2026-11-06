import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const br = await chromium.launch({ executablePath: 'C:/Users/camil/AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
const pg = await br.newPage({ viewport: { width: 1440, height: 900 } });
await pg.goto('http://localhost:5197/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(2000);
await pg.evaluate(() => { const r = document.getElementById('shop').getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height * .5 - innerHeight / 2); });
await pg.waitForTimeout(1500);
console.log(await pg.evaluate(() => { const g = document.querySelector('.guia2'); const c = getComputedStyle(document.querySelector('.steaser__in'));
 return { par: g.parentElement.id, cls: g.className, z: getComputedStyle(g).zIndex, inZ: c.zIndex, inPos: c.position, guia: window.__guia }; }));
await br.close();
