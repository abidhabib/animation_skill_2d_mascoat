# Channel profile: THINKLE SHOW (set 2026-11-26)
Trigger words from the user: "Thinkle", "Thinkle Show". Folder tag for videos so far: V02, V04, V05.

## What it is
Cartoon "what if" stories about everyday life: one clear rule, a cost, an emotional payoff, a real ending. Warm, playful, cinematic.

## Cast
- Hero: `HERO` = Character 19 lead with the **MOOCH** meme face. Side people: DAD, MOM, SAM, MIA, ROOMMATE, STRANGER, SHOPPER, others in `cast19/cast.js`.
- Calm arms, mouths follow the dialogue edit (`cine.speaker`).

## Voices (Fish, user approved the V05 sound)
| Role | Voice | id |
|---|---|---|
| MAIN NARRATOR + main character (user 2026-11-26) | facty! fact attack adventures (narration without tags; short [directions] only on spoken character lines) | f8fb3d11726f44849b9ebc07f499abe6 |
| Middle age / Dad | WrestleAddictX | 1428515a637f4915872df4a9d7101498 |
| Teen female (only if asked; named after a game character, rights risk) | Tails | 39749e8bafd840b18ccf9af8c37549d4 |
Short [directions] on character lines are fine. Pipeline: `example-v05-short1`.

The earlier narrator (Narrative Storytelling Voice, ea236949cd944d4f817eaf17410b2427) is retired; V05 still uses it.

## World and objects
- Places: `places.js` (street, classroom, busNight, supermarket, rooftop; looks noon, mint, snow, rain, neon, sunset), 3D bedroom/kitchen/park/train, `props3d.js`, `props2d.js`.
- Build new everyday places freely; each video changes places and palette (`LOOKS.md`).

## Taste
- Bright, saturated, tactile, a little funny. Rounded shapes, thick ink line.
- Pop-ups (`popups.js`), pick up to 3: sticker, jar, tag, tape, burst, note, chalk, neon, stamp.
- Captions: `punch` (energetic) or `strip` (calm story); `serif` for an emotional video.
- Music: playful / wonder / hopeful; quiet effects tied to visible actions.

## Format and packaging
- Shorts/reels 9:16, 38-55 s, complete story (rule said first, last line closes it); long videos 16:9.
- Titles: "What If ..." style, unique (search first). Thumbnails: Mooch face, one number or object, 0-2 words.
- Thumbnail look the user picked (2026-11-30): gold vs purple split, two big lit faces, white divider with a round badge, two-word labels; code in `growkaz/example-v06-thumbnail/scenes/shots/08_dpro.js` and `09_trust.js`.
- Brand art (YELLOW identity, 2026-11-27): `Channel Branding/Thinkle/Thinkle Show Logo (yellow) 800x800.png` and `... Banner (yellow) 2560x1440.png`; drawn by `engine/thinkle.js` (`badge`) + `growkaz/example-thinkle-brand`. Use the yellow end card for Short call-to-actions. The older navy art is kept but replaced.

## Shorts
Follow `../SHORTS_PLAYBOOK.md` and run `growkaz/shortcheck.py`.
