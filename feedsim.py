"""feedsim.py: private "how will my thumbnail look in a feed" mock-up page.
  python3 "_Studio Kit/feedsim.py" "<video folder>" videos.json "Our title" [duration] [best thumbnail letter]
videos.json = [[videoId, views, age, duration], ...] collected from search results. Titles and channel names come from the public
oEmbed endpoint; thumbnails are loaded live from i.ytimg.com when the page opens (nothing of theirs is saved here).
Writes <video folder>/thumbnails/preview/feed.html. Local preview only: do not publish or share it."""
import glob, json, os, sys, urllib.parse, urllib.request

folder, data, title = sys.argv[1], sys.argv[2], sys.argv[3]
dur = sys.argv[4] if len(sys.argv) > 4 else "10:12"
best = (sys.argv[5] if len(sys.argv) > 5 else "") + " "   # shown first (default) in the page
items = []
for vid, views, age, d in json.load(open(data, encoding="utf-8")):
    try:
        u = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(f"https://www.youtube.com/watch?v={vid}", safe="")
        j = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "feed-preview"}), timeout=20))
    except Exception as e:
        print("skip", vid, e); continue
    items.append({"id": vid, "t": j["title"], "c": j["author_name"], "v": views, "a": age, "d": d})
T = os.path.join(folder, "thumbnails")
ours = []
for f in sorted(glob.glob(os.path.join(T, "* 1280x720.jpg"))):
    n = os.path.basename(f).split("Thumbnail ", 1)[1].replace(" 1280x720.jpg", "")
    ours.append({"n": n, "src": "../" + urllib.parse.quote(os.path.basename(f))})
ours.sort(key=lambda o: (not (o["n"] + " ").startswith(best), o["n"]))
if best.strip() and ours: ours[0]["n"] += "  [BEST]"
logo = "../../../" + urllib.parse.quote("Channel Branding/Thinkle/Thinkle Show Logo (yellow) 800x800.png")
html = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Feed preview (mock-up)</title>
<style>
:root{--bg:#0f0f0f;--fg:#f1f1f1;--sub:#aaa;--bar:#181818}
body.light{--bg:#fff;--fg:#0f0f0f;--sub:#606060;--bar:#f2f2f2}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:14px Roboto,Segoe UI,Arial,sans-serif}
header{position:sticky;top:0;z-index:2;background:var(--bar);padding:10px 16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
select,button,label.f{background:var(--bg);color:var(--fg);border:1px solid #8886;border-radius:18px;padding:7px 12px;cursor:pointer;font:inherit}
input[type=file]{display:none}b.h{margin-right:auto}
#grid{display:grid;grid-template-columns:repeat(4,1fr);gap:28px 14px;padding:20px 24px}
body.phone #grid{grid-template-columns:1fr;max-width:400px;margin:auto;padding:0;gap:18px}
.th{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#333}body.phone .th{border-radius:0}
.th img{width:100%;height:100%;object-fit:cover;display:block}
.th span{position:absolute;right:6px;bottom:6px;background:#000c;color:#fff;font-size:12px;font-weight:600;padding:1px 5px;border-radius:4px}
.m{display:flex;gap:12px;padding-top:10px}body.phone .m{padding:10px 12px 0}
.av{width:36px;height:36px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:700;color:#fff;overflow:hidden}.av img{width:100%}
h3{margin:0 0 4px;font-size:15px;line-height:20px;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
p{margin:0;color:var(--sub);font-size:13px;line-height:18px}
.mine.mark .th{outline:3px solid #ffcf00;outline-offset:3px}
body.squint .th img{filter:blur(2.5px)}
</style>
<header><b class="h">Feed preview &middot; private mock-up</b>
<select id="pick"></select><label class="f">Add my image<input type="file" id="file" accept="image/*"></label>
<button id="move">Shuffle</button><button id="theme">Light / dark</button><button id="phone">Phone / desktop</button><button id="mark">Show mine</button><button id="squint">Squint test</button></header>
<main id="grid"></main>
<script>
const V=__ITEMS__, O=__OURS__, TITLE=__TITLE__, DUR=__DUR__, LOGO=__LOGO__;
const q=new URLSearchParams(location.search);let at=+(q.get('at')??5), cur=0, order=V.slice();
const $=s=>document.querySelector(s), el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const pick=$('#pick');const fill=()=>{pick.innerHTML='';O.forEach((o,i)=>pick.add(new Option(o.n,i)));pick.value=cur};
if(q.get('pick')){const i=O.findIndex(o=>o.n.startsWith(q.get('pick')+' '));if(i>=0)cur=i}
if(q.get('theme')==='light')document.body.classList.add('light');if(q.get('view')==='phone')document.body.classList.add('phone');
function card(v,mine){const c=el('div',mine?'mine':''),th=el('div','th'),im=el('img');
 if(mine)im.src=O[cur].src;else{im.src=`https://i.ytimg.com/vi/${v.id}/hq720.jpg`;im.onerror=()=>{im.onerror=null;im.src=`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}}
 const d=el('span');d.textContent=mine?DUR:v.d;th.append(im,d);const m=el('div','m'),av=el('div','av'),x=el('div'),h=el('h3'),p=el('p'),p2=el('p');
 const name=mine?'Thinkle Show':v.c;if(mine){const l=el('img');l.src=LOGO;av.append(l)}else{av.textContent=name.trim()[0]||'?';av.style.background=`hsl(${[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%360} 45% 45%)`}
 h.textContent=mine?TITLE:v.t;p.textContent=name;p2.textContent=mine?'New':`${v.v} views \\u00b7 ${v.a}`;x.append(h,p,p2);m.append(av,x);c.append(th,m);return c}
function draw(){const g=$('#grid');g.innerHTML='';const list=order.map(v=>card(v));list.splice(Math.min(at,list.length),0,card(null,true));list.forEach(c=>g.append(c));if(marked)g.querySelector('.mine').classList.add('mark')}
let marked=false;fill();draw();
pick.onchange=()=>{cur=+pick.value;draw()};
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;O.push({n:'My upload: '+f.name,src:URL.createObjectURL(f)});cur=O.length-1;fill();draw()};
$('#move').onclick=()=>{order.sort(()=>Math.random()-.5);at=Math.floor(Math.random()*8);draw()};
$('#theme').onclick=()=>document.body.classList.toggle('light');$('#phone').onclick=()=>document.body.classList.toggle('phone');
$('#mark').onclick=()=>{marked=!marked;draw()};$('#squint').onclick=()=>document.body.classList.toggle('squint');
</script>"""
J = lambda x: json.dumps(x, ensure_ascii=False).replace("</", "<\\/")
for k, v in (("__ITEMS__", items), ("__OURS__", ours), ("__TITLE__", title), ("__DUR__", dur), ("__LOGO__", logo)): html = html.replace(k, J(v))
os.makedirs(os.path.join(T, "preview"), exist_ok=True)
out = os.path.join(T, "preview", "feed.html"); open(out, "w", encoding="utf-8").write(html)
print("wrote", out, "|", len(items), "other videos,", len(ours), "of ours")
