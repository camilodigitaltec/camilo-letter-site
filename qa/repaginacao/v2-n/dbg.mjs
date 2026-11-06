import { createRequire } from 'node:module';
const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const br = await chromium.launch({ channel: 'chrome', headless: true });
const c = await br.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true }); const p = await c.newPage();
await p.goto('http://localhost:5197/',{waitUntil:'networkidle'}); await p.waitForTimeout(4500);
await p.evaluate(()=>scrollTo(0,1690)); await p.waitForTimeout(1300);
console.log(await p.evaluate(()=>{ const st=document.createElement('style');st.textContent='.espiral-fixa,.espiral-fixa *{pointer-events:auto!important}';document.head.appendChild(st);
 const e=[...document.querySelectorAll('.row__city')].find(x=>x.textContent.includes('Amster')); const r=e.getBoundingClientRect(); const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
 const chain=[];for(let n=e;n;n=n.parentElement){const cs=getComputedStyle(n);chain.push(n.tagName+'.'+n.className+' '+cs.position+'/'+cs.zIndex+' iso='+cs.isolation+' tf='+cs.transform.slice(0,20)+' op='+cs.opacity+' wc='+cs.willChange)}
 return {t:t.parentElement.parentElement.id, chain}; }));
await br.close();
