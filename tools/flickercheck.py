"""Find flicker in a rendered clip: pixels that jump one frame and come back the next
(z-fighting, shadow acne, shimmering thin stripes). Usage: python flickercheck.py clip.mp4 [outdir]
Prints the worst moments and saves a crop of each (red = flickering pixels)."""
import sys, subprocess, os, json
import numpy as np, cv2
from PIL import Image
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else None
W, H = 960, 540
info = json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=r_frame_rate','-of','json',src],capture_output=True,text=True).stdout)
n, d = info['streams'][0]['r_frame_rate'].split('/'); fps = float(n) / float(d)
p = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',f'scale={W}:{H}','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE)
fr = []; scores = []; i = 0; keep = {}
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H: break
    fr.append(np.frombuffer(b, np.uint8).astype(np.int16)); fr = fr[-3:]
    if len(fr) == 3:
        f0, f1, f2 = [x.reshape(H, W).astype(np.uint8) for x in fr]
        # cancel camera/object motion: warp the neighbours onto the middle frame first
        gx, gy = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
        def warp(src):
            fl = cv2.calcOpticalFlowFarneback(f1, src, None, 0.5, 4, 21, 3, 5, 1.1, 0)
            return cv2.remap(src, gx + fl[..., 0], gy + fl[..., 1], cv2.INTER_LINEAR).astype(np.int16)
        w0, w2, m1 = warp(f0), warp(f2), f1.astype(np.int16)
        a = m1 - w0; c = m1 - w2
        m = (np.sign(a) == np.sign(c)) & (np.minimum(abs(a), abs(c)) > 22) & (abs(w2 - w0) < 8)
        m = cv2.erode(m.astype(np.uint8), np.ones((2, 2), np.uint8)).astype(bool)
        m = m.reshape(H, W)
        # ignore lone pixels: need 3+ flicker pixels in a 4x4 block
        bl = m[:H//4*4, :W//4*4].reshape(H//4, 4, W//4, 4).sum((1, 3)) >= 3
        s = int(bl.sum()); scores.append((s, i - 1))
        if s > 6: keep[i - 1] = (f1, bl)
    i += 1
scores.sort(reverse=True)
total = sum(s for s, _ in scores)
print(f'{os.path.basename(src)}: frames {i}, flicker blocks total {total}, frames with >6 blocks: {sum(1 for s,_ in scores if s>6)}')
shown = []
for s, k in scores:
    if s <= 6 or len(shown) >= 6: break
    if any(abs(k - j) < 15 for j in shown): continue
    shown.append(k); print(f'  t={k/fps:6.2f}s frame {k}: {s} blocks')
    if out and k in keep:
        g, bl = keep[k]; im = np.stack([g]*3, -1)
        big = np.kron(bl, np.ones((4, 4), bool)); im[:big.shape[0], :big.shape[1]][big] = [255, 0, 0]
        os.makedirs(out, exist_ok=True); Image.fromarray(im).save(os.path.join(out, f'{os.path.splitext(os.path.basename(src))[0]}_{k:04d}.png'))
