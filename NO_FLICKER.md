# No flicker (user rule 2026-12-10)

The user saw flicker in Brain City clips 2-7 and said: **upcoming videos must not have any flicker; if something is too complex in 3D, make it simple or do it in 2D.**

## What causes flicker (found in Brain City)

| Cause | What it looked like | Fix |
|---|---|---|
| Two flat surfaces at the same height that overlap (z-fighting) | Light and dark wedges swapping every frame on the ground near the phone gate; dashes shimmering at road crossings | Never put two faces in one plane. Give every overlapping layer **at least 1.5 mm** of height, or put a plain patch on top (`polygonOffset`). |
| Paper puppet layers: a part's backing copy at the same depth as the next part | Hands and sleeves flicker | Card backing 0.6 mm (`Card depth`), arm parts on separate steps (`rigs/cast.js` z values), nothing at equal z. |
| Things placed inside other things with flush faces (stilt top = ground top, book fronts flush, clock hands on one plane, screen 0.3 mm above a phone body, window strip flush with a car cabin) | Small squares or edges that shimmer | Sink the hidden part 2-3 mm below, or raise the visible one 1.5-2 mm out. |
| Moving objects whose faces coincide (toy cars crossing at a junction) | Car roofs flash | Each copy slightly different: `makeToyCar` lifts and stretches every car a hair. |
| Coarse shadow maps | Jagged shadow edges that crawl when things move | 4096 shadow maps, tight shadow box, `PCFSoftShadowMap`. |
| Thin stripes and lines at 1x resolution | Stripes and edges shimmer while the camera moves | Render at 2x (`renderer.setPixelRatio(2)` + composer at 2x, see `render/stage.js`). Make lines thick and soft (no 1-3 px lines, no fine noise texture). |
| Shakes or blinks faster than about 4 Hz (`sin(t*90)`, `sin(t*20)`) | Strobing | Keep every wobble/blink/pulse at 3 Hz or slower, or remove it. |

## Simple first
- A decal, label or screen on a surface = paint it into that surface's own texture (one 2D canvas), not a second plane laid on top.
- Prefer one painted 2D card over a stack of thin 3D layers.
- If a 3D detail keeps fighting, replace it with a simpler 2D piece.

## Checks before every render (both must pass)
1. **Scene audit (before render):** `tools/zaudit.sh <clip> <world.js> <shot.js>` (Brain City folder, server on :8771). It walks the whole timeline and lists every pair of visible faces closer than 0.4 mm that overlap. Fix everything except toy cars crossing for a few frames.
2. **Video scan (after render):** `python tools/flickercheck.py "renders/<clip>.mp4" <outdir>`. It cancels camera motion with optical flow, then marks pixels that jump for one frame and come back. Remaining spikes must be intended events (a pop, a flip, a light switching on). Look at the saved crops.

The tools live in `_Studio Kit/tools/` (copies) and in `Brain City - Focus/tools/` (working versions). `zaudit.html` imports a project's `clipworld*.js` and `shots/*.js`; adjust its importmap path to the project's `lib/` folder.

## Added 2026-12-10 (Brain City clips 8-10)
- **Small puppets** (scaled down, like Neuro at 0.22): their paper layers shrink with them and end up < 0.5 mm apart. In front view, after posing, multiply `group.scale.z` by 4 (invisible head-on) so the layers stay apart.
- **Nothing drives through an overlay.** When a deck/lane/patch is laid over roads, stop the traffic on every road that passes under it (filter those roads into the `skip` list).

## Added 2026-12-10 (Brain City clips 11-15)
- **Cars never drive through each other.** Background traffic on crossing roads meets at junctions. Call a resolver once per frame after the shot places its cars (Brain City: `resolveCars(W)` in `clip11/src/shots/kit11.js`): the lower-priority car (city traffic last) shrinks smoothly and grows back, so `zaudit` can be at 0 with traffic on.
- **A shrunk model brings its own flush faces closer.** Parts that sit 2 mm proud at full size (wheel caps on a car body) are 0.4 mm apart at 20 % scale. Hide those small parts while the model is below half size.
- **Squeeze nothing.** To shorten a strip with stones/details on it, shrink only its base and hide the details past the cut; scaling the whole group pushes details into each other.
- **Props never stand in a lane.** Before traffic runs on a road, clear decor and poles within the lane width plus 1 cm of it.
