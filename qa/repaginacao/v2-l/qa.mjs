import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const O='qa/repaginacao/v2-l/', U='http://localhost:5197/';
const b=await chromium.launch({ channel: 'chrome', headless: true }); const out={};
async function run(name,w,h,opt={}){
  const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:opt.rm?'reduce':'no-preference'});
  if(opt.en) await c.addInitScript(()=>{try{localStorage.setItem('lang','en');localStorage.setItem('cl-lang','en')}catch{}});
  const p=await c.newPage(); const errs=[]; p.on('console',m=>m.type()==='error'&&errs.push(m.text())); p.on('pageerror',e=>errs.push(e.message));
  await p.goto(U+(opt.en?'?lang=en':''),{waitUntil:'load'}); await p.waitForFunction(()=>window.__loader?.done,null,{timeout:30000}); await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{const q=s=>document.querySelector(s);const hit=s=>{const e=q(s);if(!e)return'NA';const r=e.getBoundingClientRect();const x=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e.contains(x)||x===e?'ok':(x?.className||x?.tagName)};
    const cta=q('.hero__cta').getBoundingClientRect();
    return {hscroll:document.documentElement.scrollWidth>innerWidth, ctaBottom:Math.round(cta.bottom), vh:innerHeight,
      hits:Object.fromEntries(['.hero__sub','.hero__kicker','.hero__dc','.hero__cta','.hero__all','.hero__h1 .hero__t'].map(s=>[s,hit(s)])), anelW:Math.round(q('.hero__anel').getBoundingClientRect().width)}});
  if(opt.shot) await p.screenshot({path:O+`hero-${w}${opt.rm?'-rm':''}.png`});
  if(opt.rot){ r.rot=[]; for(const y of [0,3500,1500]){ await p.evaluate(y=>window.scrollTo(0,y),y); await p.mouse.wheel(0,1); await p.waitForTimeout(1500); r.rot.push([y,await p.evaluate(()=>getComputedStyle(document.querySelector('.espiral-fixa img')).transform)]);} await p.screenshot({path:O+`meio-${w}.png`});
    // fps
    r.fps=await p.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now();const s=()=>{window.scrollBy(0,6);n++;if(performance.now()-t0<3000)requestAnimationFrame(s);else res(Math.round(n/((performance.now()-t0)/1000)))};requestAnimationFrame(s)}));}
  out[name]={...r,errs}; await c.close();}
await run('1440',1440,900,{shot:1,rot:1}); await run('1366',1366,768); await run('390',390,844,{shot:1,rot:1}); await run('rm',1440,900,{rm:1,shot:1}); await run('en',1440,900,{en:1});
console.log(JSON.stringify(out,null,1)); await b.close();
