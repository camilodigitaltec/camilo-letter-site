const { chromium } = require('module').createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  for (const [w,h,rm] of [[1440,900,false],[390,844,false],[1440,900,true]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, reducedMotion: rm?'reduce':'no-preference' });
    const errs=[]; p.on('console',m=>m.type()==='error'&&errs.push(m.text())); p.on('pageerror',e=>errs.push(e.message));
    await p.goto('http://localhost:5197/',{waitUntil:'networkidle'}); await p.waitForFunction(()=>{const l=document.querySelector('.loader');return !l||getComputedStyle(l).display==='none'||+getComputedStyle(l).opacity===0||!l.isConnected},null,{timeout:30000}).catch(()=>console.log('loader persiste'));await p.waitForTimeout(800);
    const ov = await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const tag = `${w}${rm?'-reduzido':''}`;
    for (const id of ['datas','quem-sou','sessoes']) {
      await p.evaluate(i=>{const e=document.getElementById(i);window.scrollTo(0,e.getBoundingClientRect().top+scrollY+(i==='datas'?e.offsetHeight*0.3:0));},id);
      await p.waitForTimeout(1200);
      if(!rm) await p.screenshot({path:`qa/repaginacao/v2-m/${id}-${w}.png`});
    }
    const fps = rm?null:await p.evaluate(()=>new Promise(r=>{let n=0,t0=performance.now();const f=()=>{n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(n/2)};requestAnimationFrame(f);}));
    console.log(tag,'overflow',ov,'erros',errs.length,errs.slice(0,3),'fps',fps);
    await p.close();
  }
  await b.close();
})();
