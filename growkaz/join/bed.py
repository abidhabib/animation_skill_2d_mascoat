# bed.py: ONE continuous music bed for a whole video, sliced per clip, so clips never fade out / restart (user 2026-12-05:
# "on end become low and then start ... be a good audio editor").  Each clip's config.json then uses
#   "music": {"enabled": true, "file": "input/music_bed.wav", "fadeOut": 0, "duckDb": -6, "duckRel": 1.2, "gainDb": -18, "tailLiftDb": 10}
# usage: python bed.py "<video folder>" <prefix e.g. v10> "mood:fromClip,mood:fromClip,..." [intensity]
#   e.g. python bed.py "V10 - Bitcoin AI Fear" v10 "mystery:1,calm:10,sad:18" 0.35
import sys, os, json, subprocess
G = "C:/Users/Abid .H/Documents/YouTube Content/growkaz-stickman-studio"; ROOT = "C:/Users/Abid .H/Documents/YouTube Content/"
sys.path[:0] = [G + "/audio", G + "/tools"]
from dsp import SR, secs, write_wav
import music as MU
vid, pfx, moods = sys.argv[1], sys.argv[2], sys.argv[3]; inten = float(sys.argv[4]) if len(sys.argv) > 4 else 0.35
PAUSE = 0.35
vo = sorted(f for f in os.listdir(ROOT + vid + "/Voice-overs Chunks") if f.startswith("Clip ") and f.endswith(" - Voice-over.mp3"))
dur = [float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ROOT + vid + "/Voice-overs Chunks/" + f], capture_output=True, text=True).stdout) for f in vo]
off = [2.0]   # 2 s pre-roll: the bed's own fade-in happens before the video starts
for d in dur[:-1]: off.append(off[-1] + d + PAUSE)
total = off[-1] + dur[-1] + 4
marks = [(m.split(":")[0], int(m.split(":")[1])) for m in moods.split(",")]
plan = []
for i, (m, c) in enumerate(marks):
    st = off[c - 1] + dur[c - 1] * 0.5 if i else 0.0           # change mood in the middle of a clip, never on a join
    en = (off[marks[i + 1][1] - 1] + dur[marks[i + 1][1] - 1] * 0.5) if i + 1 < len(marks) else total
    plan.append({"start": st, "end": en, "mood": m, "intensity": inten})
bed = MU.render_score(plan, total, 7)
import numpy as np   # level the bed: a slow 4 s loudness rider so the music never swells or sags on its own
h = secs(0.5); p2 = (bed ** 2).mean(1); cs = np.concatenate([[0], np.cumsum(p2, dtype=np.float64)]); w = secs(4); i = np.arange(len(p2)); lo = np.clip(i - w // 2, 0, len(p2)); hi = np.clip(i + w // 2, 0, len(p2)); e = np.sqrt((cs[hi] - cs[lo]) / np.maximum(1, hi - lo)) + 1e-6
tgt = np.median(e[secs(3):]); gain = np.clip(tgt / e, 0.5, 2.0); gain[:secs(2.0)] = gain[secs(2.0)]; bed = (bed * gain[:, None]).astype(np.float32)
os.makedirs(ROOT + vid + "/audio", exist_ok=True); write_wav(ROOT + vid + "/audio/music_bed.wav", bed)
for n, (o, d) in enumerate(zip(off, dur), 1):
    P = f"{G}/projects/{pfx}-clip{n:02d}"
    if not os.path.isdir(P): continue
    write_wav(P + "/input/music_bed.wav", bed[secs(o): secs(o + d + 2.5)])   # 2.5: room for a musical tail after the last word
    c = json.load(open(P + "/config.json")); c["music"] = {"enabled": True, "file": "input/music_bed.wav", "fadeOut": 0, "duckDb": -6, "duckRel": 1.2, "gainDb": -18, "tailLiftDb": 10}
    json.dump(c, open(P + "/config.json", "w"), indent=1); print("clip", n, "offset", round(o, 2))
print("bed", round(total, 1), "s", plan)
