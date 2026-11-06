import { createRequire } from 'node:module'; const { chromium } = createRequire('C:/Users/camil/Desktop/Camilo Base/EKKO/site-oficial/package.json')('playwright');
const O='qa/repaginacao/v2-l/'; const b=await chromium.launch({ channel: 'chrome', headless: true }); const out={};
const SEC={hero:'#topo',agenda:'#datas',orcamento:'#orcamento','quem-sou':'#quem-sou',sessoes:'#sessoes',shop:'section[data-section="shop"]'};
for(const [w,h] of [[1440,900],[390,844]]){
 const c=await b.newContext({viewport:{width:w,height:h}}); const p=await c.newPage(); const errs=[]; p.on('console',m=>m.type()==='error'&&errs.push(m.text())); p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:5197/',{waitUntil:'load'}); await p.waitForFunction(()=>window.__loader?.done,null,{timeout:30000});
 const r={errs,hits:{},rot:{}};
 for(const [k,s] of Object.entries(SEC)){
  await p.evaluate(s=>{const e=document.querySelector(s);window.scrollTo(0,e.getBoundingClientRect().top+scrollY+(s==='#topo'?0:200));},s); await p.mouse.wheel(0,1); await p.waitForTimeout(1600);
  r.hits[k]=await p.evaluate((s)=>{const sp=document.querySelector(s+' > .espiral-fixa')||document.querySelector('.espiral-fixa.is-on');sp.style.pointerEvents='auto';sp.firstElementChild.style.pointerEvents='auto';
    const sr=sp.firstElementChild.getBoundingClientRect(); const sec=document.querySelector(s);
    // textos visíveis da seção que cruzam a caixa da espiral
    const els=[...sec.querySelectorAll('h1,h2,h3,p,a,li,span,dt,dd')].filter(e=>e.children.length===0&&e.textContent.trim()&&getComputedStyle(e).visibility!=='hidden');
    let tot=0,bad=[];for(const e of els){const r=e.getBoundingClientRect();if(r.width<2||r.bottom<0||r.top>innerHeight)continue;const x=r.x+r.width/2,y=r.y+r.height/2;if(x<sr.left||x>sr.right||y<sr.top||y>sr.bottom)continue;tot++;const hit=document.elementFromPoint(x,y);if(sp.contains(hit)){let ch=[];for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);ch.push(n.tagName+'.'+String(n.className).slice(0,20)+':'+c.position+'/'+c.zIndex+'/'+c.isolation+'/'+c.opacity)}bad.push(e.textContent.trim().slice(0,30)+' | '+document.elementsFromPoint(x,y).slice(0,4).map(n=>n.tagName+'.'+String(n.className).slice(0,25)).join(' > '));}}
    sp.style.pointerEvents='';sp.firstElementChild.style.pointerEvents='';return {textosNaFaixa:tot,cobertos:bad};},s);
  r.rot[k]=await p.evaluate(()=>getComputedStyle(document.querySelector('.espiral-fixa.is-on img')).transform);
  if(w===390&&k==='shop') await p.screenshot({path:O+'espiral-shop-390.png'}); if(w===1440&&['agenda','quem-sou','sessoes'].includes(k)) await p.screenshot({path:O+`espiral-${k}-1440.png`});
 }
 out[w]=r; await c.close();}
console.log(JSON.stringify(out)); await b.close();
