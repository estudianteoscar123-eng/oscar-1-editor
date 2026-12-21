// Preset ZK definitivo: tipografía y brillo EXACTOS de SL (Inter 800/900, #F4F3F6, #D00A0E). Casi todo blanco; rojo solo en lo más importante.
const {chromium}=require('playwright');const fs=require('fs');const O=__dirname+'/out/',P='/home/user/oscar-1-editor/video-editor/public/fonts/';
const b64=p=>fs.readFileSync(p).toString('base64');const ff=(w)=>`@font-face{font-family:I;font-weight:${w};src:url(data:font/woff2;base64,${b64(P+`inter-latin-${w}-normal.woff2`)})}`;
const GLOW='0 0 6px rgba(220,12,18,1),0 0 60px rgba(220,12,18,.35),0 0 220px rgba(220,12,18,.5)';
const css=ff(800)+ff(900)+`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:I;background:#000}
.im{position:absolute;inset:0;width:1080px;height:1920px;transform-origin:0 0}
.t{position:absolute;left:0;width:100%;text-align:center;white-space:pre-line;color:#F4F3F6;font-weight:800;font-size:86px;letter-spacing:-.05em;word-spacing:.08em;line-height:1.06;text-shadow:0 0 42px rgba(0,0,0,.45)}
.r{font-weight:900;color:#D00A0E;letter-spacing:-.06em;text-shadow:${GLOW}}.t .r{font-size:1.3em}
.g{white-space:nowrap;line-height:.8}`;
const im=(n,z=1,x=0,y=0)=>`<img class="im" style="transform:translate(${x}px,${y}px) scale(${z})" src="data:image/png;base64,${b64(O+n)}">`;
const t=(top,h)=>`<div class="t" style="top:${top}px">${h}</div>`, g=(w,bot,max)=>`<div class="t r g" data-bot="${bot}" data-max="${max}"><span>${w}</span></div>`;
const D='fg_destructor.png';
const V={
 k1:im(D)+t(320,'Lo llama el <span class="r">destructor</span>'), k2:im(D)+g('destructor',742,420)+im('cut_destructor.png')+t(330,'Lo llama el'),
 q1:im(D,1.5,-40,-440)+t(290,'Esa noche'), q2:im(D,1.22,-120,-170)+t(270,'nadie en Egipto\ndurmió'), q3:im(D,1.45,-484,-340)+t(270,'porque algo pasó\ncasa por casa'),
 q4:im(D)+g('destructor',742,420)+im('cut_destructor.png')+t(330,'La Biblia lo llama el'), q5:im(D,1.3,-200,-190)+t(280,'Y solo una cosa\nlo detenía'), q6:im(D,2.1,-1186,-1690)+t(520,'<span class="r" style="font-size:200px;line-height:1">la sangre</span>'),
 w1:im('fg_mar.png')+g('abrió',1120,420)+im('cut_mar.png')+t(330,'Y el mar se'), w2:im('fg_angel.png')+t(330,'Esa noche bajó\nun solo ángel')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k in V){await p.setContent(`<style>${css}</style>${V[k]}`);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>{for(const e of document.querySelectorAll('.g')){const q=e.firstChild;e.style.fontSize='200px';const f=Math.min(+e.dataset.max,200*970/q.getBoundingClientRect().width);e.style.fontSize=f+'px';e.style.top='0px';const r=document.createElement('span');r.style.cssText='display:inline-block;width:0;height:0';e.appendChild(r);e.style.top=(+e.dataset.bot-r.getBoundingClientRect().bottom)+'px';}});await p.waitForTimeout(200);await p.screenshot({path:O+'ps_'+k+'.png'});}await b.close();})();
