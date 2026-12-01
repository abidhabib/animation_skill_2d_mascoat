"""thumbwarm.py <picture> <out.png> [zoom] [fx] [fy]: recolour a plain off-white thumbnail background to a warm gradient
(multiply blend, so ink edges stay clean) and crop in (zoom around fx, fy as 0..1)."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

src, out = sys.argv[1], sys.argv[2]
zoom, fx, fy = (float(sys.argv[i]) if len(sys.argv) > i else d for i, d in ((3, 1.07), (4, 0.55), (5, 0.4)))
im = np.asarray(Image.open(src).convert("RGB")).astype(float); h, w = im.shape[:2]
bg = np.median(im[5:h // 4, 5:w // 4].reshape(-1, 3), axis=0)
near = np.sqrt(((im - bg) ** 2).sum(axis=2)) < 14
lab, _ = ndimage.label(near)
edge = np.unique(np.concatenate([lab[0], lab[:, 0], lab[:int(h * 0.7), -1]])); edge = edge[edge > 0]
mask = np.isin(lab, edge)
grow = ndimage.binary_dilation(mask, iterations=3)
soft = ndimage.gaussian_filter(grow.astype(float), 0.8)[..., None]
yy, xx = np.mgrid[0:h, 0:w]
d = np.clip(np.hypot((xx - w * 0.5) / (w * 0.75), (yy - h * 0.45) / (h * 0.85)), 0, 1)[..., None]
new = np.array([255, 221, 82]) * (1 - d) + np.array([255, 170, 24]) * d
res = im * (1 - soft) + np.clip(im * new / bg, 0, 255) * soft
res = Image.fromarray(res.round().astype(np.uint8))
cw, ch = w / zoom, h / zoom; x0 = (w - cw) * fx; y0 = (h - ch) * fy
res.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch))).resize((1920, 1080), Image.LANCZOS).save(out)
print("background px %.0f%%" % (mask.mean() * 100), "->", out)
