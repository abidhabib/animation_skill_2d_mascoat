
**Numbers rule (user 2026-11-21):** a trust number belongs ON THE PERSON: it must pop up as a glowing tag above their head (use the scene `tags`), not on separate cards or panels. Use cards/counters only for non-person amounts (money, years, scores).

## Character 19 cast in the SVG kit (2026-11-30)
The GrowKaz Character 19 rig (46 emotions, 43 actions, all cast ids incl. `lead_mooch` hero, `om_strategist`, mom, dad, sam, mia, kid) now works in our HyperFrames/SVG scenes.
- Bundle: `_kit/char19/char19.bundle.js` (`window.C19`), loaded before `toon.js` by `new-clip.sh`/`_base`; `scene.py` refreshes it. Rebuild after cast changes: `bash "_Studio Kit/_kit/char19/build.sh"`.
- Markup (inside the camera group): `T.c19({ id:'hero', x:760, y:900, s:2.2 })` (x,y = ground point; ~270*s tall).
- Acting: `T.c19Play(tl, 'hero', { who:'lead_mooch', outfit:'original', facing:1, t0:0, dur:6, act:[[0,'idle'],[0.6,'wave'],[2.2,'explain']], expr:[[0,'happy'],[2.2,'teasing']], talk:[[2.3,4.0]] })`.
- Lists: `C19.ACTIONS`, `C19.EMOTION_NAMES`, `Object.keys(C19.PEOPLE)`, `Object.keys(C19.OUTFITS)`. Example: `_kit/char19/example.html`, render `docs/Char19 in SVG kit - test.mp4`.

## Hero revamp: MOOCH 2.0 (2026-11-30)
New Thinkle hero, original design: curly mop with a cowlick spiral on top, big glossy eyes, thick brows, button nose, freckles, rosy cheeks, the acting curled moustache (kept as the brand), teal bomber over a mustard tee, navy jeans.
- Cast id `['lead_v2','thinkle']`. SVG kit: `T.c19Play(tl, id, { who:'lead_v2', outfit:'thinkle', ... })`. GrowKaz engine: `cast: HERO_V2` from `/engine/toon2d.js`.
- Code: `growkaz/engine/heroheads.js` (`mooch2`, via look.head), registered in `growkaz/engine/char19.js`. Sheet: `docs/HERO_V2_Mooch2.png`.
- The old `HERO` (lead_mooch, navy tee) is unchanged, so videos already in progress keep their look.

## Round-face upgrade for the whole cast (2026-11-30)
All heads now share the new round toon style (`growkaz/engine/heroheads.js`, `toonHead({hair, hairCol, lashes, glasses, aged, moustache, stubble, freckles, cowlick})`).
- Every person has an upgraded twin `<id>_v2`: kid, mom, dad, sam, mia, youngdad, niko, ines, tess, omar, mara, leon, june, ivo, alma (same skin, hair colour, build, outfit). Sheet: `docs/CAST_V2.png`.
- SVG kit: `T.c19Play(tl, id, { who:'mom_v2', outfit:'cardigan', ... })`. GrowKaz engine: `cast: up2(MOM)` (`up2` from `/engine/toon2d.js`), hero `HERO_V2`.
- Old ids are unchanged, so videos already in progress keep their look.

## Hero v3: YOUNG face, full revamp (2026-11-30, replaces Mooch 2.0 as `lead_v2`)
Early-20s hero, no facial hair: round face, big glossy eyes, tiny nose, spiky swept fringe with crown tufts, coral bomber over a white tee, blue jeans. Sheet: `docs/HERO_V2.png`.
- `['lead_v2','fresh']` (SVG kit `who:'lead_v2', outfit:'fresh'`; engine `HERO_V2`). Mooch 2.0 is kept as `['lead_mooch2','thinkle']`.
- All heads now draw the eyebrows on top of the hair, so fringes never hide the acting.
- Proportions (2026-11-30, user: "reduce characters height"): `look.squash` (rig.js hook) shortens torso + legs and keeps the head round and the same size. All `_v2` people, `lead_v2` and `lead_mooch2` use `squash: 0.78`. Numbers placed "on the head" with the old fixed offsets (ground - 300*s) sit a little high on these shorter people: use about ground - 250*s.

## Cast v2 restyle to the user's reference (2026-11-30): `docs/CAST_REFERENCE.png`
- All `_v2` people + `lead_v2`: `headScale: 1.2` (bigger head, rig hook) + `squash: 0.76`, big dark glossy eyes, toothy grins on happy faces, hair per person (spiky, mop, curls, long, bob, pixie, sidepart, fade, bun, messybun, braidbun, bald), earrings, glasses, beanie (omar), beards (omar, ivo goatee; leon full), scarves (june, alma), hero: natural tousled hair, no hood (user 2026-11-30).
- New outfits: `fresh` (hero coral hoodie), `overshirt` (sam), `vest` (niko), `tealtee` (omar).
- Side view fixed: custom heads are no longer squeezed in profile; real profile skull, nose, one eye, short moustache. Sheets: `docs/CAST_V2.png`, `docs/CAST_V2_SIDE.png`, `docs/HERO_V2.png`.
- Ageing: `greyed(cast, k)` (finfx) now also greys the new-style people (`cast.grey`, 8 cached steps, age lines from 0.75). Used by V03 Clip 21 remake.
