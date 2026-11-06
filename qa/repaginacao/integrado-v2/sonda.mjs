import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const br = await chromium.launch({ channel: 'chrome', headless: true });
const pg = await (await br.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await pg.goto('http://localhost:5197/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(3500);
console.log(JSON.stringify(await pg.evaluate(() => ({
 kids: [...document.querySelector('#app').children].map(e=>e.tagName+'#'+e.id+'.'+e.className),
 main: [...document.querySelector('main').children].map(e=>e.tagName+'#'+e.id+'.'+e.className+' h='+Math.round(e.getBoundingClientRect().height)+' ds='+e.dataset.section),
 loader: !!document.querySelector('.loader'), tn: !!document.getElementById('temet-nosce'),
 anel: [...document.querySelectorAll('.anel')].map(a=>a.parentElement.className),
 guia: !!document.querySelector('[data-guia]'), g2: !!document.querySelector('.guia2')
})),null,1));
await br.close();
