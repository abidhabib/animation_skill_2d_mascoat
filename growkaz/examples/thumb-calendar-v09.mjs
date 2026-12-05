import { createRequire } from 'node:module'; import fs from 'node:fs';
const R='C:/Users/Abid .H/Documents/YouTube Content/'; const { chromium } = createRequire(R+'growkaz-stickman-studio/package.json')('playwright');
const S=process.argv[2], uri=f=>'data:image/'+f.split('.').pop()+';base64,'+fs.readFileSync(f).toString('base64');
const photo=uri(R+'growkaz-stickman-studio/projects/v09-clip01-mix/media/buffett_2015.jpg'), cut=uri(S+'/bfcut.png');
const rings=Array.from({length:15},(_,i)=>`<i style="left:${34+i*58}px"></i>`).join('');
const noise=`url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/><feColorMatrix values='0 0 0 0 .4 0 0 0 0 .35 0 0 0 0 .25 0 0 0 .16 0'/></filter><rect width='400' height='400' filter='url(%23n)'/></svg>")`;
const html=`<style>*{box-sizing:border-box}body{margin:0;width:1920px;height:1080px;overflow:hidden;background:radial-gradient(1100px 900px at 1330px 400px,#17664b 0,#0a3a2b 45%,#04170f 100%);font-family:Bahnschrift,Arial}
.bk{position:absolute;border-radius:50%;filter:blur(26px)}
.man{position:absolute;left:590px;top:-20px;width:${1281*1.31}px;height:${1090*1.31}px}
.man canvas{position:absolute;inset:0;width:100%;height:100%}
.desk{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(#2a1b10,#0d0805);box-shadow:0 -30px 90px rgba(0,0,0,.6)}
.scene{position:absolute;left:40px;top:60px;width:940px;height:960px;perspective:2200px}
.cal{position:absolute;left:30px;top:74px;width:880px;height:835px;transform-origin:50% 100%;transform:rotateY(15deg) rotateX(5deg) rotateZ(-1.6deg);transform-style:preserve-3d}
.sh{position:absolute;left:10px;right:-70px;bottom:-34px;height:90px;background:radial-gradient(closest-side,rgba(0,0,0,.85),rgba(0,0,0,0));filter:blur(12px)}
.pg{position:absolute;inset:0;border-radius:8px;background:${noise},linear-gradient(105deg,#fffdf6 0%,#f6efdf 55%,#d8ccb2 100%);box-shadow:2px 2px 0 #cfc4ab,5px 5px 0 #e9dfc8,8px 8px 0 #c4b99f,12px 12px 0 #ded3ba,16px 16px 0 #b5aa91,30px 50px 70px rgba(0,0,0,.65)}
.hd{position:absolute;left:0;right:0;top:0;height:222px;border-radius:8px 8px 0 0;background:${noise},linear-gradient(100deg,#d3261f,#b3160f 60%,#7d0b07);color:#fff;font:700 165px Bahnschrift;letter-spacing:8px;white-space:nowrap;text-align:center;padding-top:62px;line-height:150px;text-shadow:0 3px 6px rgba(0,0,0,.35)}
.yr{position:absolute;left:0;right:0;top:238px;text-align:center;font:400 375px Impact;line-height:560px;color:#16120e;letter-spacing:-2px}
svg{position:absolute;left:-20px;top:232px;width:920px;height:580px;overflow:visible}
.rg{position:absolute;left:0;right:0;top:-34px;height:80px}.rg i{position:absolute;top:0;width:22px;height:74px;border-radius:12px;background:linear-gradient(90deg,#3c4046,#f4f6f8 35%,#8c939b 60%,#2a2d31);box-shadow:3px 5px 6px rgba(0,0,0,.45)}.rg i:after{content:'';position:absolute;left:-4px;top:54px;width:30px;height:22px;border-radius:50%;background:rgba(40,5,3,.75);z-index:-1}
.gl{position:absolute;inset:0;border-radius:8px;background:linear-gradient(118deg,rgba(255,255,255,.34) 0,rgba(255,255,255,0) 34%,rgba(0,0,0,0) 62%,rgba(0,0,0,.24) 100%)}
.vg{position:absolute;inset:0;background:radial-gradient(1250px 780px at 50% 46%,rgba(0,0,0,0) 55%,rgba(0,0,0,.38) 100%)}</style>
<div class=bk style="left:1000px;top:90px;width:120px;height:120px;background:rgba(255,200,90,.18)"></div><div class=bk style="left:1740px;top:260px;width:170px;height:170px;background:rgba(255,200,90,.16)"></div><div class=bk style="left:1120px;top:420px;width:80px;height:80px;background:rgba(90,230,170,.2)"></div><div class=bk style="left:60px;top:40px;width:200px;height:200px;background:rgba(90,230,170,.12)"></div>
<div class=desk></div><div class=man><canvas id=m width=1678 height=1428></canvas></div>
<div class=scene><div class=cal><div class=sh></div><div class=pg></div><div class=hd>DEC 31</div><div class=yr>2034</div>
<svg viewBox="0 0 920 580"><path d="M150 120 C330 10 720 10 850 190 C930 330 800 520 470 540 C170 556 10 430 50 270 C80 160 210 70 420 52" fill="none" stroke="#d7161a" stroke-width="20" stroke-linecap="round" opacity=".93"/><path d="M150 120 C330 10 720 10 850 190 C930 330 800 520 470 540" fill="none" stroke="#ff5a4d" stroke-width="5" stroke-linecap="round" opacity=".5"/></svg><div class=gl></div><div class=rg>${rings}</div></div></div><div class=vg></div>`;
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}); const p=await b.newPage({viewport:{width:1920,height:1080}}); await p.setContent(html);
await p.evaluate(async({photo,cut})=>{ const load=async s=>{const i=new Image();i.src=s;await i.decode();return i}; const ph=await load(photo),im=await load(cut),c=document.getElementById('m'),g=c.getContext('2d'),W=1678,H=1428; const off=()=>{const k=document.createElement('canvas');k.width=W;k.height=H;return [k,k.getContext('2d')]};
 const [mc,m]=off(); m.filter='blur(8px)'; m.drawImage(im,0,0,W,H); m.drawImage(im,0,0,W,H);
 g.filter='brightness(1.36) contrast(1.16) saturate(.9)'; g.drawImage(ph,0,0,W,H); g.filter='none'; 
 const sharp=off(); sharp[1].filter='brightness(1.36) contrast(1.16) saturate(.9) blur(5px)'; sharp[1].drawImage(ph,0,0,W,H);
 // local contrast
 const A=g.getImageData(0,0,W,H),B=sharp[1].getImageData(0,0,W,H); for(let i=0;i<A.data.length;i+=4)for(let k=0;k<3;k++){A.data[i+k]=A.data[i+k]+(A.data[i+k]-B.data[i+k])*.55} g.putImageData(A,0,0);
 // side light: warm from the left, dark to the right
 g.globalCompositeOperation='multiply'; let q=g.createLinearGradient(760,0,1330,0); q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.55,'rgba(205,205,205,1)');q.addColorStop(1,'rgba(120,136,130,1)'); g.fillStyle=q; g.fillRect(0,0,W,H);
 g.globalCompositeOperation='soft-light'; q=g.createRadialGradient(780,420,0,780,420,520); q.addColorStop(0,'rgba(255,205,130,.75)');q.addColorStop(1,'rgba(255,205,130,0)'); g.fillStyle=q; g.fillRect(0,0,W,H);
 // green edge light on the far side
 g.globalCompositeOperation='screen'; q=g.createRadialGradient(1380,360,40,1380,360,300); q.addColorStop(0,'rgba(40,190,130,.5)');q.addColorStop(1,'rgba(40,190,130,0)'); g.fillStyle=q; g.fillRect(0,0,W,H);
 g.globalCompositeOperation='destination-in'; g.drawImage(mc,0,0);
},{photo,cut});
await p.waitForTimeout(400); await p.screenshot({path:R+'V09 - Buffett Fortune/thumbnails/V09 - Thumbnail I 1920x1080.png'}); await b.close();
