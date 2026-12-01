"""tighten.py: cut unnecessary pauses from finished clips and prepare one joined master (originals untouched).

  cd growkaz-stickman-studio
  python "../_Studio Kit/growkaz/tighten.py" v07 1 13 [--keep CLIP@SEC=PAUSE ...] [--res 2160p]

For each projects/<pfx>-clipNN it writes projects/<pfx>t-clipNN with the voice-over, word timings, shots, effects and music
re-timed to the shorter pauses (so the pictures stay in sync), plus projects/<pfx>t-full (the whole video's voice + shot list)
for one continuous soundtrack:  python audio/mix.py --project projects/<pfx>t-full --video <joined silent video>.
Pause rule (seconds): <0.45 untouched, 0.45-0.62 -> 0.34, 0.62-1.0 -> 0.42, >1.0 -> 0.65; --keep overrides a dramatic one."""
import copy, json, os, re, shutil, subprocess, sys
import numpy as np
sys.path.insert(0, "audio"); sys.path.insert(0, "tools")
from dsp import SR, write_wav, as_stereo
from common import load_audio

pfx, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
keep, res, i = {}, "2160p", 4
while i < len(sys.argv):
    if sys.argv[i] == "--keep": c, v = sys.argv[i + 1].split("@"); s, p = v.split("="); keep.setdefault(int(c), []).append((float(s), float(p))); i += 2
    elif sys.argv[i] == "--res": res = sys.argv[i + 1]; i += 2
    else: i += 1
FPS = 30
q = lambda t: round(t * FPS) / FPS
J = lambda p: json.load(open(p, encoding="utf-8"))
def W(p, d): json.dump(d, open(p, "w", encoding="utf-8"), indent=1)

full = {"voice": [], "shots": [], "music": [], "words": []}; offset = 0.0; saved = 0.0
for n in range(first, last + 1):
    src = f"projects/{pfx}-clip{n:02d}"; dst = f"projects/{pfx}t-clip{n:02d}"
    cfg = J(f"{src}/config.json"); story = J(f"{src}/story/shots.json"); tl = J(f"{src}/timeline/words.json")
    vo = os.path.join(src, cfg["voiceover"]); dur = story.get("duration") or story["shots"][-1]["end"]
    err = subprocess.run(["ffmpeg", "-i", vo, "-af", "silencedetect=noise=-40dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", err)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    en += [dur] * (len(st) - len(en)); cuts = []
    for s, e in zip(st, en):
        s = max(0.0, s); L = e - s
        if s < 0.03:  # clip start
            target, a = 0.08, 0.0
        elif e > dur - 0.08:  # clip end (the very last clip keeps its tail for the fade out)
            if n == last: continue
            target, a = 0.26, None
        else:
            if L < 0.45: continue
            target = 0.34 if L < 0.62 else 0.42 if L <= 1.0 else 0.65; a = None
            for ks, kp in keep.get(n, []):
                if s - 0.2 <= ks <= e + 0.2: target = kp
        rem = int((L - target) * FPS) / FPS
        if rem <= 0.03: continue
        a = 0.0 if a == 0.0 else (q(dur - rem) if e > dur - 0.08 else q(s + target * 0.55))
        cuts.append((a, a + rem))
    def T(t): return q(t - sum(max(0.0, min(t, b) - a) for a, b in cuts))
    def Tf(t): return t - sum(max(0.0, min(t, b) - a) for a, b in cuts)
    new_dur = q(dur - sum(b - a for a, b in cuts)); saved += dur - new_dur
    # voice
    x = as_stereo(load_audio(vo, SR, mono=False)); x = np.concatenate([x, np.zeros((max(0, int(round(dur * SR)) - len(x)), 2), np.float32)])
    segs, pos = [], 0
    for a, b in cuts + [(dur, dur)]:
        s0, s1 = pos, int(round(a * SR)); seg = x[s0:s1].copy(); f = min(int(0.006 * SR), len(seg) // 2)
        if f: seg[:f] *= np.linspace(0, 1, f)[:, None]; seg[-f:] *= np.linspace(1, 0, f)[:, None]
        segs.append(seg); pos = int(round(b * SR))
    y = np.concatenate(segs); N = int(round(new_dur * SR)); y = np.concatenate([y, np.zeros((max(0, N - len(y)), 2), np.float32)])[:N]
    # project copy
    shutil.rmtree(dst, ignore_errors=True)
    for d in ("scenes", "story", "timeline", "input"): shutil.copytree(f"{src}/{d}", f"{dst}/{d}")
    os.makedirs(f"{dst}/build", exist_ok=True); write_wav(f"{dst}/input/voiceover.wav", y)
    words = tl["words"] if isinstance(tl, dict) else tl
    for w in words: w["start"], w["end"] = round(Tf(w["start"]), 3), round(Tf(w["end"]), 3)
    W(f"{dst}/timeline/words.json", tl)
    shots = []
    for s in story["shots"]:
        t = copy.deepcopy(s); t["start"], t["end"] = T(s["start"]), T(s["end"])
        for c in t.get("sfx", []) or []: c["at"] = round(max(0.0, Tf(s["start"] + float(c.get("at", 0))) - t["start"]), 3)
        shots.append(t)
    shots[-1]["end"] = new_dur
    music = [{**m, "start": T(m["start"]), "end": T(m["end"])} for m in story.get("music", [])]
    W(f"{dst}/story/shots.json", {**story, "duration": new_dur, "shots": shots, "music": music})
    cfg.update(voiceover="input/voiceover.wav", resolution=res, duration=new_dur, fadeIn=0.15 if n == first else 0, fadeOut=1.2 if n == last else 0)
    if cfg.get("style") == "clean": cfg["style"] = "clean4k"
    W(f"{dst}/config.json", cfg)
    # master timeline
    full["voice"].append(y)
    for s in shots: full["shots"].append({**s, "id": f"c{n:02d}_{s['id']}", "start": round(offset + s["start"], 4), "end": round(offset + s["end"], 4)})
    for m in music:
        m = {**m, "start": round(offset + m["start"], 4), "end": round(offset + m["end"], 4)}; p = full["music"][-1] if full["music"] else None
        if p and p["mood"] == m["mood"] and abs(p["intensity"] - m["intensity"]) < 0.03: p["end"] = m["end"]
        else: full["music"].append(m)
    offset = round(offset + new_dur, 4)
    print(f"clip {n:2d}: {dur:6.2f} -> {new_dur:6.2f} s  ({len(cuts)} pauses tightened)")
F = f"projects/{pfx}t-full"; shutil.rmtree(F, ignore_errors=True)
for d in ("story", "input", "build", "out"): os.makedirs(f"{F}/{d}")
write_wav(f"{F}/input/voiceover.wav", np.concatenate(full["voice"]))
cfg = J(f"projects/{pfx}t-clip{first:02d}/config.json"); cfg.update(title=f"{pfx.upper()} full video", duration=offset); W(f"{F}/config.json", cfg)
W(f"{F}/story/shots.json", {"title": cfg["title"], "duration": offset, "shots": full["shots"], "music": full["music"], "sfx": []})
print(f"total {offset:.2f} s, removed {saved:.2f} s, {len(full['music'])} music sections")
