// Preset único ZK: Archivo (una sola familia), blanco + un solo rojo. 3 tamaños: normal, fuerte, gigante (detrás del personaje).
const {chromium}=require('playwright');const fs=require('fs');const O=__dirname+'/out/';
const b64=p=>fs.readFileSync(p).toString('base64');
const css=`@font-face{font-family:Z;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${b64('/home/user/oscar-1-editor/video-editor/public/fonts/archivo-variable.woff2')})}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Z}img{position:absolute;inset:0;width:1080px;height:1920px}
.t{position:absolute;left:0;width:100%;text-align:center;color:#fff;font-weight:800;font-stretch:100%;letter-spacing:-.025em;word-spacing:.07em;line-height:1.02;text-shadow:0 2px 6px #0008,0 4px 34px #000a}
.r{color:#FF1E2B;text-shadow:0 2px 5px #000a,0 0 38px #ff1e2b66,0 6px 40px #000b}
.n{font-size:84px;top:330px}.f{font-size:78px;top:300px}.f .r{display:block;font-size:172px;font-weight:900;letter-spacing:-.05em;line-height:.95;margin-top:6px}
.g{white-space:nowrap;font-weight:900;font-stretch:62%;letter-spacing:-.02em;color:#E8101E;line-height:.8;text-shadow:0 0 70px #ff1a1a77}`;
const im=n=>`<img src="data:image/png;base64,${b64(O+n)}">`;
const g=(s,w,bot,max,pre,pt)=>im(`fg_${s}.png`)+`<div class="t g" data-bot="${bot}" data-max="${max}"><span>${w}</span></div>`+im(`cut_${s}.png`)+`<div class="t n" style="top:${pt}px">${pre}</div>`;
const V={
 a1:im('fg_destructor.png')+`<div class="t n">Lo llama el <span class="r">destructor</span></div>`,
 a2:im('fg_destructor.png')+`<div class="t f">Lo llama el<span class="r">destructor</span></div>`,
 a3:g('destructor','DESTRUCTOR',752,520,'Lo llama el',330),
 b1:im('fg_angel.png')+`<div class="t n">Bajó un solo <span class="r">ángel</span></div>`,
 b2:g('angel','ÁNGEL',752,400,'Bajó un solo',235),
 b3:g('mar','ABRIÓ',1130,520,'Y el mar se',330)};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k in V){await p.setContent(`<style>${css}</style>${V[k]}`);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>{for(const e of document.querySelectorAll('.g')){const c=document.createElement('canvas').getContext('2d');const q=e.firstChild;e.style.fontSize='200px';const w=q.getBoundingClientRect().width;const f=Math.min(+e.dataset.max,200*980/w);e.style.fontSize=f+'px';e.style.top='0px';const r=document.createElement('span');r.style.cssText='display:inline-block;width:0;height:0';e.appendChild(r);const base=r.getBoundingClientRect().bottom;e.style.top=(+e.dataset.bot-base)+'px';}});await p.waitForTimeout(250);await p.screenshot({path:O+'pz_'+k+'.png'});}await b.close();})();
