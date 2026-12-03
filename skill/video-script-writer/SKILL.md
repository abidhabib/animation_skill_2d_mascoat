---
name: video-script-writer
description: Write titles, a retention-engineered script (default 11-13 minutes), thumbnail concept and chunked voice-over files for the user's cartoon YouTube channel, or a standalone/companion Short. Use when the user asks for a video idea, title, script, hook or retention plan, or runs /video-script-writer.
---

# Video script writer: HOW to write (method only)

This guide is a method. It holds no stories, premises, titles, lines, numbers or twists to reuse.

## Rule zero: every script is new
- Start ONLY from the user's brief in this conversation. If there is no premise, ask for one or propose 3 NEW ones built with the method below.
- Never reuse a premise, character arc, twist, number, line, title or scene from earlier scripts, other video folders (`Script - *.md`, `Short - *.md`), backlog/idea lists, or examples in any guide. Do not open old scripts as templates; use `_Studio Kit/SCRIPT_TEMPLATE.md` (blank structure) instead.
- Before delivering, compare the draft's premise, twist and key lines against existing `Script - *.md` / `Short - *.md` titles in `YouTube Content/`. If it overlaps one, change it, unless the user asked for a sequel.
- Do NOT write a script until the user says to (they sometimes only want advice). Never generate voice audio in this skill.

## Files to read (rules only)
In `YouTube Content/_Studio Kit/` (the shared kit):
- `PACKAGING_PLAYBOOK.md`: title, thumbnail and retention RULES and measured patterns. Its reference data shows what kinds of premises perform; it is never a source of story content.
- `SCRIPT_TEMPLATE.md`: the timed beat table to fill.
- `VOICES.md`: who voices what and the hard voice rules (current main voice, speed, no tags, cast for side roles).
Do NOT read `IDEAS_BACKLOG.md`, old scripts or old Shorts unless the user names one.

## Inputs (ask only for what is missing, in one short question)
Premise or topic, format (long 11-13 min by default / Short / both), anything to avoid. The hero is "you"; the channel is not tech or news unless the user says so.

## How to build a premise (when the user wants ideas)
1. Pick something viewers compare themselves on or fear losing: time, money, family, love, survival, status.
2. Turn it into one visible rule about "you" (a power, a number you can see, a daily change, a limit).
3. Add a catch the rule creates, and a cost that grows.
4. Check: can a 12-year-old say the premise from the title alone? Is it advertiser-safe (see the playbook's cautions)?
Offer 3 different premises; never just reword a past one.

## How to write the long script
1. **Titles**: 10 options, mostly "What If You Could ...", under ~60 characters, with rule + catch + number. Pick one and say why in one line. Thumbnail TEXT: a 2-word result or reaction, not the title's words. The user makes the thumbnail art.
2. **Loop map** (write it before the script): list each open loop (what is promised, where it opens, where it pays off) so one is always active at every minute; midpoint twist near 50%; title promise paid at 70-80%; a bigger final twist and a sequel hook.
3. **Beats**: fill `SCRIPT_TEMPLATE.md` row by row.
   - Join beats with "therefore" or "but", never "and then".
   - Re-hook every 90-120 s (teaser line, new number card, location or sound change).
   - Give every beat a number, stake or measurable test.
   - Tie every twist to time, money, family, love, survival or status.
   - Put a question to the viewer about every 2 minutes.
   - Mark `[SILENCE 1-2s]` before each big emotional line.
   - Cut filler: replace slow narration with a new test, a person affected, or a harder consequence.
   - Length: about 1,200-1,500 narrated words for 11-13 min (the user narrates at ~100 wpm with pauses).
4. **Side characters**: a touch only. Format `NAME (emotion): "line"`, 8 words or fewer, at turning points, at most ~10% of words. Cast them from `VOICES.md`; if a role needs a voice the cast lacks, say so or avoid the role.
5. **Voice text rules**: follow `VOICES.md` "HARD RULES" (currently: no tags in the text; pacing with commas and full stops only).
6. **Checklist**: score the draft 0-5 on each of these and fix anything below 5:
   - one-second clarity
   - an open loop at every minute
   - two distinct emotions
   - a share-worthy line
   - an ending question with no single right answer

## How to write a Short
- 40-60 s, 9:16, about 100-150 words (about 2.5 words per second).
- Hook in the first second: a visual or number, no intro.
- One idea, and at most one character line of 8 words or fewer.
- Last frame loops back to the first.
- Burned-in captions of 1-3 words at a time.
- Title = the premise + `#shorts`.
- **Companion Short** (for a long video): same premise, but the open loop closes only in the long video; end with "Full story on my channel"; link the long video in Studio.
- **Standalone Short**: a complete mini-story with setup, twist and payoff, ending on a question.
- **Multi-part Short** (for example 2 x 30 s): each part gets its own hook and ends on a cliffhanger or a payoff, and the parts have balanced word counts. State each part's word count.

## Save and hand off
- Long script: `<video folder>/Script - <short title>.md`, with timestamps, beat names and [bracket] notes.
- Short: `<video folder>/Short - <short title>.md`.
- Only after the user approves the script, split the narration into ~30 s chunks at `Transcript Chunks/VO_01.txt ...`. Strip brackets and tags, one file per voice-over clip, so `new-clip.sh N` can pair them with recordings.
- Show the user the title pick, the loop map and a short summary. Give the full script in chat only if asked, or if it is a Short.

## Reminders
- Claims about views or the algorithm are patterns to test, not promises.
- Never copy other creators' stories, characters, likenesses or brands.
- Keep answers short and simple.
