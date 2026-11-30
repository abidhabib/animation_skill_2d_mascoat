
**Numbers rule (user 2026-11-21):** a trust number belongs ON THE PERSON: it must pop up as a glowing tag above their head (use the scene `tags`), not on separate cards or panels. Use cards/counters only for non-person amounts (money, years, scores).

## Character 19 cast in the SVG kit (2026-11-30)
The GrowKaz Character 19 rig (46 emotions, 43 actions, all cast ids incl. `lead_mooch` hero, `om_strategist`, mom, dad, sam, mia, kid) now works in our HyperFrames/SVG scenes.
- Bundle: `_kit/char19/char19.bundle.js` (`window.C19`), loaded before `toon.js` by `new-clip.sh`/`_base`; `scene.py` refreshes it. Rebuild after cast changes: `bash "_Studio Kit/_kit/char19/build.sh"`.
- Markup (inside the camera group): `T.c19({ id:'hero', x:760, y:900, s:2.2 })` (x,y = ground point; ~270*s tall).
- Acting: `T.c19Play(tl, 'hero', { who:'lead_mooch', outfit:'original', facing:1, t0:0, dur:6, act:[[0,'idle'],[0.6,'wave'],[2.2,'explain']], expr:[[0,'happy'],[2.2,'teasing']], talk:[[2.3,4.0]] })`.
- Lists: `C19.ACTIONS`, `C19.EMOTION_NAMES`, `Object.keys(C19.PEOPLE)`, `Object.keys(C19.OUTFITS)`. Example: `_kit/char19/example.html`, render `docs/Char19 in SVG kit - test.mp4`.
