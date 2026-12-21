// Subtítulos ZK aprobados (letra y brillo de SL). Entra JSON de frases, salen PNG transparentes: uno por palabra acumulada. node subs.cjs frases.json DIR
const {chromium}=require('playwright');const fs=require('fs');const P='/home/user/oscar-1-editor/video-editor/public/fonts/';const [,,J,O]=process.argv;
const ff=w=>`@font-face{font-family:I;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(P+`inter-latin-${w}-normal.woff2`).toString('base64')})}`;
const css=ff(800)+ff(900)+`*{margin:0;box-sizing:border-box}html,body{background:transparent}body{width:1080px;height:640px;position:relative;overflow:hidden;font-family:I}
.t{position:absolute;left:40px;width:1000px;top:200px;text-align:center;white-space:pre-line;color:#F4F3F6;font-weight:800;font-size:86px;letter-spacing:-.05em;word-spacing:.08em;line-height:1.06;text-shadow:0 0 42px rgba(0,0,0,.45),0 2px 10px rgba(0,0,0,.25)}
.r{font-weight:900;color:#D00A0E;letter-spacing:-.06em;font-size:1.16em;text-shadow:0 0 6px rgba(220,12,18,1),0 0 60px rgba(220,12,18,.35),0 0 220px rgba(220,12,18,.5)}
.g{position:absolute;left:0;width:1080px;top:130px;text-align:center;white-space:nowrap;font-weight:900;color:#D00A0E;letter-spacing:-.06em;line-height:1}`;
(async()=>{const F=JSON.parse(fs.readFileSync(J));const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:640}});await p.setContent(`<style>${css}</style><div id=x></div>`);await p.evaluate(()=>document.fonts.load('800 80px I').then(()=>document.fonts.load('900 80px I')));const M=[];
for(const f of F){ if(f.gig){await p.evaluate(w=>{document.getElementById('x').innerHTML=`<div class=g><span>${w}</span></div>`;const e=document.querySelector('.g'),q=e.firstChild;e.style.fontSize='200px';e.style.fontSize=Math.min(430,200*972/q.getBoundingClientRect().width)+'px'},f.gig);await p.screenshot({path:`${O}/g${f.id}.png`,omitBackground:true})}
 if(!f.lineas.length)continue; const h=f.lineas.map(l=>l.map(w=>`<span class="w ${w.r?'r':''}">${w.w}</span>`).join(' ')).join('\n');await p.evaluate(h=>{document.getElementById('x').innerHTML=`<div class=t>${h}</div>`},h);
 const n=f.lineas.flat().length;for(let k=1;k<=n;k++){await p.evaluate(k=>{document.querySelectorAll('.w').forEach((e,i)=>e.style.visibility=i<k?'visible':'hidden')},k);await p.screenshot({path:`${O}/s${f.id}_${k}.png`,omitBackground:true})}}
await b.close()})();
