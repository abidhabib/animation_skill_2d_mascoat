# full.py: one continuous soundtrack + frame lists for the joined video (pauses shortened the same way in voice and picture)
import sys,os,json,subprocess,re,numpy as np
G="C:/Users/Abid .H/Documents/YouTube Content/growkaz-stickman-studio"; os.chdir(G); sys.path[:0]=[G+"/audio",G+"/tools"]
from dsp import SR,secs,db,rms_db,place,write_wav,lp
from common import load_audio
import sfx as SFX, music as MU
from mix import envelope
S=os.path.dirname(os.path.abspath(__file__)); V="C:/Users/Abid .H/Documents/YouTube Content/V09 - Buffett Fortune/"
KEEP=0.34; TAIL=0.24   # seconds of quiet left inside a clip / at the end of each clip (next clip adds 0.15)
FPS=30; plan=[]; voices=[]; hits=[]; t0=0.0; starts=[]
for n in range(1,15):
    P=f"projects/v09-clip{n:02d}-mix/"; st=json.load(open(P+"story/shots.json",encoding="utf-8")); f=V+f"Final Clips/Clip {n:02d}.mp4"
    fr=int(subprocess.run(["ffprobe","-v","error","-count_packets","-select_streams","v","-show_entries","stream=nb_read_packets","-of","csv=p=0",f],capture_output=True,text=True).stdout.strip().strip(","))
    vf=P+"input/voiceover.mp3"; v=load_audio(vf,SR,mono=False); D=len(v)/SR
    e=subprocess.run(["ffmpeg","-hide_banner","-i",vf,"-af","silencedetect=n=-38dB:d=0.12","-f","null","-"],capture_output=True,text=True).stderr
    sil=list(zip([float(x) for x in re.findall(r"silence_start: ([\d.-]+)",e)],[float(x) for x in re.findall(r"silence_end: ([\d.-]+)",e)]))
    last=sil[-1] if sil[-1][1]>D-0.1 else (D,D)
    endF=min(fr,int(round((last[0]+TAIL)*FPS)))             # tail of the clip
    cuts=[]
    for a,b in sil:
        if a<=0.01 or b>=D-0.1 or b-a<=0.42: continue
        k=int(round((b-a-KEEP)*FPS))
        if k>0: cuts.append(((a+b)/2,k))                     # (middle of the pause, frames to remove)
    drop=set()
    for m,k in cuts:                                         # picture: spread the dropped frames over ~1.8 s around the pause, so no visible jump
        w=1.8; i0=max(2,int((m-w/2)*FPS)); span=int(w*FPS); span=min(span,endF-4-i0)
        for q in range(k): drop.add(i0+int((q+.5)*span/k))
    out=[];pos=0
    for m,k in cuts:
        a=secs(m-k/FPS/2); b=a+int(round(k*SR/FPS)); seg=v[pos:a].copy(); x=secs(.02); seg[-x:]*=np.linspace(1,0,x)[:,None]; out.append(seg); pos=b
    out.append(v[pos:]); vv=np.concatenate(out); N=endF-len(drop); L=int(round(N*SR/FPS))
    vv=np.concatenate([vv,np.zeros((max(0,L-len(vv)),2),np.float32)])[:L]; x=secs(.03); vv[-x:]*=np.linspace(1,0,x)[:,None]
    sp=np.abs(vv).mean(1)>db(-40); vv=vv*db(-20-rms_db(vv[sp])); voices.append(vv); starts.append(t0)
    def mp(t): return t-sum(k/FPS for m,k in cuts if m<t)
    for h in st["shots"]:
        for c in h.get("sfx") or []: hits.append((t0+mp(h["start"]+c.get("at",0)),c))
    plan.append(dict(n=n,end=endF,drop=sorted(drop),frames=N)); print(n,fr,"->",N,"pauses cut",len(cuts),round((fr-N)/FPS,2),"s"); t0+=N/FPS
T=t0; nS=secs(T); voice=np.concatenate(voices)[:nS]; voice=np.concatenate([voice,np.zeros((max(0,nS-len(voice)),2),np.float32)])
print("total",round(T,2),starts)
json.dump(dict(plan=plan,total=T,starts=starts),open(S+"/full.json","w"))
# one score for the whole video: same key, long overlaps, never restarts at a clip
for k in ("calm","mystery","wonder","sad"): print(k,MU.MOODS[k]["key"],MU.MOODS[k]["minor"],MU.MOODS[k]["bpm"])
b=lambda c:starts[c-1]
sec=[("mystery",0,b(3)),("calm",b(3),b(4)),("sad",b(4),b(5)+20),("calm",b(5)+20,b(6)),("wonder",b(6),b(7)),("mystery",b(7),b(9)),("calm",b(9),b(10)+20),("wonder",b(10)+20,b(11)),("calm",b(11),b(12)),("wonder",b(12),b(13)),("calm",b(13),b(14)),("wonder",b(14),T)]
XF=9.0; mus=np.zeros((nS+secs(XF+8),2),np.float32); key=lambda m:"A" if MU.MOODS[m]["minor"] else "C"
for i,(m,a,z) in enumerate(sec):
    y=MU.render_section(m,0.16,z-a+XF,7+i*101,key(m)); y=y*db(-20-rms_db(y[secs(3):-secs(4)])); y=y[:secs(z-a+XF)].copy(); fi=secs(XF if i else 2.5); fo=secs(XF)
    y[:fi]*=(np.sin(np.linspace(0,np.pi/2,fi)))[:,None]
    if i<len(sec)-1: y[-fo:]*=(np.cos(np.linspace(0,np.pi/2,fo)))[:,None]
    place(mus,y,secs(max(0,a-XF/2 if i else 0)))
mus=mus[:nS]; k=secs(4); mus[-k:]*=np.linspace(1,0,k)[:,None]
env=envelope(voice,0.12,1.4)[:nS]; env=np.pad(env,(0,nS-len(env)))          # slow ducking: music does not jump up in every gap
mus*=db(-20-18-rms_db(mus))*db(-7*env)[:,None]
# one soft room bed under everything
base=SFX.make("roomtone",dur=12.0,seed=3); base=np.stack([base,base],1) if base.ndim==1 else base; xf=secs(2); bed=np.zeros((nS+len(base),2),np.float32); p=0
w=np.ones(len(base)); w[:xf]=np.sin(np.linspace(0,np.pi/2,xf)); w[-xf:]=np.cos(np.linspace(0,np.pi/2,xf))
while p<nS: bed[p:p+len(base)]+=base*w[:,None]; p+=len(base)-xf
bed=bed[:nS]*db(-60-rms_db(bed[:nS]))
fx=np.zeros((nS,2),np.float32)
for t,c in hits:
    try: place(fx,SFX.make(c["name"],dur=c.get("dur"),seed=c.get("seed"),pitch=c.get("pitch")),secs(t),db(c["gain"]-6-2))
    except Exception as ex: print("sfx",c["name"],ex)
mix=voice+mus+bed+fx; mix=mix-lp(mix,25); write_wav(S+"/full_raw.wav",mix*0.9)
subprocess.run(["ffmpeg","-v","error","-y","-i",S+"/full_raw.wav","-af","volume=0dB","-ar","48000",S+"/full_48.wav"],check=True)
r=subprocess.run(["ffmpeg","-hide_banner","-i",S+"/full_48.wav","-af","ebur128","-f","null","-"],capture_output=True,text=True).stderr; I=float(re.findall(r"I:\s+(-[\d.]+) LUFS",r)[-1])
subprocess.run(["ffmpeg","-v","error","-y","-i",S+"/full_48.wav","-af",f"volume={-15-I:.2f}dB,alimiter=limit=0.74:level=false:attack=4:release=80","-ar","48000",S+"/full_mix.wav"],check=True); print("raw I",I)
