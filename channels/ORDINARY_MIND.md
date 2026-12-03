# Channel profile: ORDINARY MIND (set 2026-11-26)
Trigger words from the user: "Ordinary Mind". Videos so far: V03 (Nvidia vs Cisco).

## What it is
Finance / tech news / business explainers: a real question, checked facts, one everyday analogy per hard idea, the fair other side, a calm conclusion. Smart and editorial, never hype.

## Cast
- One narrator voice, no side-character voices.
- On screen: "you" plus supporting people and crowds. Never a lone hero on a gradient.
- Hero (user picked 2026-11-26): `OM_HERO` from `/engine/toon2d.js` = **THE STRATEGIST** (`engine/newheads.js`): narrow V jaw, brown side-swept wave, thin half-rim glasses, light stubble, green eyes, sly smirk, dark jacket over yellow tee. A completely different face from Thinkle Show; never use `HERO` (Mooch) here. Picture: `docs/OM_HERO.png`. Other options only on request: om_closer, om_boss, om_specs.

## Voice (user 2026-11-26: Abid's Fav is retired, never use it)
Narrator **facty! fact attack adventures** `f8fb3d11726f44849b9ebc07f499abe6`, 1.0x (adjust only after listening), NO tags, one speaker only, 1st (older) generation.

## World and objects
- Places: `sets3d/office2000.js`, `dataCenter3d.js`, `lifeRoad3d.js`, `verdict3d.js`; `finprops.js` (candles, terminals, newspaper, statement, report, vault, bank, contract, GPU, router, heatmap, sheet, chain...), `finfx.js`.
- Add new ones as needed: newsroom, trading floor, chip fab, boardroom, port/shipping, city skyline at night. Add them once to the kit.
- Real objects, not icons. Layered scenes: foreground prop, people, background set. Max one giant-face shot per clip.

## Taste
- Editorial and premium: deep navy / graphite / warm paper, ONE accent per video; green and red only for up and down.
- Modern UI (glass panels, real number formats, live charts); no cartoon sparkles.
- Pop-ups (`popups.js`), pick up to 3: flap, odometer, receipt, dial, stamp, tape, note. Avoid burst, jar, sticker.
- Captions: `serif` or `strip`. Never `punch` unless asked.
- Music: tension / calm / dark / wonder, low; effects: ticks, paper, soft hits.
- Camera: purposeful orbit, dolly, crane, parallax; text never leaves its container (run `--overflow`).

## Facts and safety
- Verify every number at a primary source; keep a fact table in the evidence folder.
- No buy/sell calls or price targets; not-financial-advice line. Invented numbers get a small "illustrative" tag. No sources card on screen (user decision).
- No brand logos unless asked. Follow `YOUTUBE_SAFETY.md`.

## Format and packaging
- Titles are plain finance titles, never "What If": subject names first, hard fact + question, under about 60 characters.
- Thumbnails: the two subjects or one object, a 2-word text, editorial look.
- Brand art: not made yet.

## Shorts
Follow `../SHORTS_PLAYBOOK.md` and run `growkaz/shortcheck.py`.

- **Ordinary Mind look (user approved 2026-12-03): MIXED style** = real graded photos + calm drawn places with moving objects that carry the meaning; no cartoon people. Copy `growkaz/examples/mixed-style-v09-clip08.js`.

- **No still photos (user 2026-12-03):** a photo is never alone with a slow zoom; something must happen on or around it the whole shot. Camera slightly faster, never stops (built into doc2d `reg`).

- **Mixed style engine:** import from `engine/mixed2d.js` (out/room/desk/town places, plaque/strip labels, walker, bar, coin, cert, house, school...). Examples: `growkaz/examples/mixed-style-v09-clipNN.js`.
