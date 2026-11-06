import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const b=await chromium.launch({ channel: 'chrome', headless: true }); const p=await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.addInitScript(()=>{const o=CSSStyleDeclaration.prototype;});
await p.goto('http://localhost:5197/'); await p.waitForFunction(()=>window.__loader?.done,null,{timeout:30000});
console.log(await p.evaluate(()=>[...document.querySelectorAll('#app main > *, #app > footer')].map(s=>{const c=getComputedStyle(s);return [s.className.split(' ')[0],s.getAttribute('style'),c.position,c.zIndex,c.isolation,c.opacity,c.transform,c.willChange,c.overflow]})));
await b.close();
