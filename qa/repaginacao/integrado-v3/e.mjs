import { createRequire } from 'node:module';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const br = await chromium.launch({ channel: 'chrome', headless: true });
for (const [w,h,y,n,m] of [[1440,900,6840,'cobertura-espiral-1440-sessoes',false],[390,844,1690,'cobertura-espiral-390-agenda',true]]) { const c = await br.newContext({ viewport:{width:w,height:h}, isMobile:m, hasTouch:m }); const p = await c.newPage(); await p.goto('http://localhost:5197/',{waitUntil:'networkidle'}); await p.waitForTimeout(4500);
 for (let s=0;s<=y;s+=300){await p.evaluate(s=>scrollTo(0,s),s);await p.waitForTimeout(100);} await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(1500); await p.screenshot({path:`qa/repaginacao/integrado-v3/${n}.png`}); await c.close(); }
await br.close();
