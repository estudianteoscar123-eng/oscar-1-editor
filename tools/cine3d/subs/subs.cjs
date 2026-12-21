const {chromium}=require('playwright');const fs=require('fs');const O=__dirname+'/out/',F=__dirname+'/fnt/';
const b64=p=>fs.readFileSync(p).toString('base64');
const ff=(n,p)=>`@font-face{font-family:${n};src:url(data:font/woff2;base64,${b64(p)})}`;
const css=ff('P','/home/user/oscar-1-editor/video-editor/public/fonts/poppins-latin-700-normal.woff2')+ff('C',F+'cinzel/package/files/cinzel-latin-800-normal.woff2')+ff('A',F+'anton/package/files/anton-latin-400-normal.woff2')+ff('S',F+'sora/package/files/sora-latin-700-normal.woff2')+`
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden}img{position:absolute;inset:0;width:1080px;height:1920px}
.t{position:absolute;width:100%;text-align:center;color:#fff}
.a{font:700 74px/1.18 S;letter-spacing:-.03em;text-shadow:0 2px 24px #0009}.a i{font-style:normal;opacity:.42}
.a b{display:inline-block;font-size:118px;letter-spacing:-.045em}
.b{font:800 60px/1.2 C;letter-spacing:.10em;text-shadow:0 3px 26px #000c}.b b{display:block;font-size:104px;letter-spacing:.035em;background:linear-gradient(180deg,#fff 10%,#dfe9ff 45%,#7f9fd8 100%);-webkit-background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 4px 18px #000a)}
.c{font:400 222px/1 A;letter-spacing:-.005em}
.d{font:700 62px P;text-shadow:0 4px 22px #000c}.d b{background:#C8121E;padding:2px 16px;border-radius:8px}`;
const gl=c=>`color:#fff;text-shadow:0 0 5px ${c},0 0 26px ${c},0 0 80px ${c},0 0 170px ${c}`;
const im=n=>`<img src="data:image/png;base64,${b64(O+n)}">`;
const V={
 A:im('fg_destructor.png')+`<div class="t a" style="top:285px">Lo llama <i>el</i><br><b style="${gl('#ff2a2a')}">destructor</b></div>`,
 B:im('fg_destructor.png')+`<div class="t b" style="top:285px">LO LLAMA EL<b>DESTRUCTOR</b></div>`,
 C:im('fg_destructor.png')+`<div class="t a" style="top:330px;font-size:66px">Lo llama el</div><div class="t c" style="top:553px;color:#d3101c;text-shadow:0 0 60px #ff1a1a88;transform:scaleY(1.28)">DESTRUCTOR</div>`+im('fgcut.png'),
 D:im('fg_destructor.png')+`<div class="t d" style="top:330px">Lo llama el <b>destructor</b></div>`,
 M:im('fg_mar.png')+`<div class="t a" style="top:285px">Y el mar <i>se</i><br><b style="${gl('#2f8cff')}">abrió</b></div>`,
 N:im('fg_angel.png')+`<div class="t a" style="top:285px">Bajó un solo<br><b style="${gl('#ff9a2a')}">ángel</b></div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k in V){await p.setContent(`<style>${css}</style>${V[k]}`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:O+'sub_'+k+'.png'});}await b.close();})();
