import { createRequire } from 'node:module'; import fs from 'node:fs';
const R='C:/Users/Abid .H/Documents/YouTube Content/'; const { chromium } = createRequire(R+'growkaz-stickman-studio/package.json')('playwright');
const T=R+'V09 - Buffett Fortune/thumbnails/', F=process.argv[2]+'/fonts/'; const b64=f=>fs.readFileSync(f).toString('base64');
const V=[['M','Montserrat',900,[['WHO',300,'#fff'],['GETS',540,'#fff'],['$157B?',790,'#ffe23d']],-2],['N','Anton',400,[['WHO GETS',420,'#fff'],['$157B?',700,'#ffe23d']],1],['O','BebasNeue',400,[['WHO GETS',360,'#fff'],['$157B?',780,'#ffe23d']],2],['P','ArchivoBlack',400,[['WHO',300,'#fff'],['GETS',540,'#fff'],['$157B?',790,'#ffe23d']],-2]];
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
for(const [id,fam,wt,lines,ls] of V){ const p=await b.newPage({viewport:{width:1920,height:1080}});
 await p.setContent(`<style>@font-face{font-family:X;font-weight:${wt};src:url(data:font/woff2;base64,${b64(F+fam+'.woff2')})}body{margin:0}</style><canvas width=1920 height=1080></canvas>`);
 await p.evaluate(async({src,wt,lines,ls})=>{ await document.fonts.load(`${wt} 100px X`); const im=new Image();im.src=src;await im.decode();const g=document.querySelector('canvas').getContext('2d');
  const k=Math.max(1920/im.width,1080/im.height);g.drawImage(im,(1920-im.width*k)/2,(1080-im.height*k)/2,im.width*k,im.height*k); g.textBaseline='alphabetic';
  const MAXW=600; g.font=`${wt} 100px X`; g.letterSpacing=ls+'px'; const base=Math.min(...lines.map(([t])=>100*MAXW/g.measureText(t).width));
  for(const [t,y,col] of lines){ let z=base*(t.startsWith('$')?1.0:1.0); g.font=`${wt} 100px X`;const w=g.measureText(t).width; z=100*MAXW/w; g.font=`${wt} ${z}px X`; g.letterSpacing=(ls*z/100)+'px';
   g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=z*.22;g.shadowOffsetY=z*.05;g.fillStyle='#0a3a0e';g.fillText(t,62+z*.035,y+z*.045);g.restore();g.fillStyle='#0a3a0e';g.fillText(t,62+z*.035,y+z*.045);g.fillStyle=col;g.fillText(t,62,y);}
 },{src:'data:image/webp;base64,'+b64(T+'source - cartoon Buffett (no text).webp'),wt,lines,ls});
 await p.screenshot({path:T+`V09 - Thumbnail ${id} 1920x1080.png`}); await p.close(); }
await b.close();
