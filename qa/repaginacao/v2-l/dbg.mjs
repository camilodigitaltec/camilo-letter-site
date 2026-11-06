import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const b=await chromium.launch({ channel: 'chrome', headless: true }); const p=await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.goto('http://localhost:5197/'); await p.waitForFunction(()=>window.__loader?.done,null,{timeout:30000});
await p.evaluate(()=>window.scrollTo(0,document.querySelector('#datas').offsetTop+200)); await p.mouse.wheel(0,1); await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{const s=document.querySelector('.espiral-fixa');const r=s.getBoundingClientRect();s.style.pointerEvents='auto';s.firstElementChild.style.pointerEvents='auto';const h=document.elementFromPoint(r.x+r.width*0.7,r.y+r.height/2);const st=document.elementsFromPoint(r.x+r.width*0.7,r.y+r.height/2).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+':'+getComputedStyle(e).zIndex);return {st,op:getComputedStyle(s).opacity,r:[r.x,r.y,r.width,r.height],parent:s.parentElement.id,hit:h.tagName+'.'+h.className, z:getComputedStyle(s).zIndex}}));
await b.close();
