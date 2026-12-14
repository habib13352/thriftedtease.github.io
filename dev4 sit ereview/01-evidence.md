---
published: false
---
# 01 · What changed and what still shows

[Review index](README.md) · 14 December 2026 · `0602763`

## The useful parts of the old plans

| Source | Keep | Where the tree has moved on |
| --- | --- | --- |
| [V2 voice](../docs/v2-brand-and-voice.md) and [secondary pages](../docs/v2-secondary-pages-brief.md) | “Thrift-store glamour with live-room credibility.” Use that to choose photos and words. | The doorway and listening room now give us a specific place to put those ideas. Start from the working interactions. |
| [Dev 2 launch](../docs/dev2-launch-plan.md) and [band checklist](../docs/dev2-band-readiness-checklist.md) | Small sessions, named contributors, real merchandise, confirmed contact routes. | Four-page assumptions and hour estimates predate the room. The [root README](../README.md) lists five pages and mentions SoundCloud. There are six root HTML routes and no SoundCloud link in current Stream markup. Confirm intent before restoring anything. |
| [Dev 3](../plan-for-dev-3.md), `37ec76c` | It explicitly describes seven generated decorations. Keep its responsive sizing, empty alt text for decoration and failure tests. | Stream has outgrown the proposed pair of cutouts. Media, Shows and Merch retain the object-beside-introduction approach. The source note establishes provenance for those decorations only. |
| [Stream prototype acceptance](../stream-redesign-kit/ACCEPTANCE.md) | Preserve playback, visible labels, keyboard access and motion alternatives. | The prototype's scroll journey through Watch and Listen conflicts with today's selectable room. Use the live route model in [stream.js](../js/stream.js) for regression work. |
| [Door notes](../docs/door-entrance.md) and [identity notes](../docs/identity-and-streaming.md) | Asset preparation history and fallback intent. | [Home](../index.html) now ends at the entrance. The album and contact sections live on [Contact](../contact.html). |

## What the diffs say

Compare the parent of `5989238` (Stream redesign starts) with `0602763`. The largest changes are in `css/stream.css` (852 lines touched), `js/stream.js` (453) and `stream.html` (211). From `6a2222c` through `fea345d` the work shifts to a no-scroll room, mobile adaptation, an animated player and more object interactions. `8f554d6` adds Contact. `0602763` changes only doorway CSS, including smaller mobile prompts and less framing around the title.

**The only HTML edits to Media, Shows and Merch in that comparison are Contact URLs.** Their dedicated stylesheets didn't change in that range. The gap is visible even with perfect assets. On Stream, an object answers a question when you use it. On the next page, a similarly prominent object often has no job. The near-identical kicker, italic heading, subtitle, prop and rule make three different fan tasks feel interchangeable.

Reproduce from the repository root. These commands only read Git history.

```sh
git diff --stat "5989238^" 0602763 -- "*.html" css js
git diff "5989238^" 0602763 -- media.html shows.html merch.html
git show 8f554d6 -- index.html contact.html js/door-hero.js
git show 0602763 -- css/door-hero.css
```

## Local browser observations

Headless Edge, local files, external requests blocked, fresh page loads. Measured document widths and heights at 1440×900, 390×844 and 844×390 with scripts, plus 320×700 without scripts. Reviewed initial desktop frames and selected phone frames. Timings reflect a short initial load, with a longer phone recheck. No horizontal document overflow in these 24 samples. This is a layout sample, not a full interaction test.

| Observation | Why it matters |
| --- | --- |
| Home measured 2,700 px tall on desktop and 1,688 px on the phone. Stream fit one viewport on each. | A deliberate change of pace already exists. Keep scroll for the approach and direct choices in the room. |
| At 390×844, Watch and Listen sat below their devices. Upcoming Shows appeared over the door area. The shoes link begins at y=392, just above the stereo link at y=413. | Test the association on portrait art. A visitor may read the door itself as the target. Check that both the label and the intended object respond. |
| Media measured 13,406 px high at 390 wide. The first face comes after the introduction and Cameron House heading. | Preserve the seven gallery jumps and viewer return position. Reducing the introduction wins more than adding a transition. |
| Contact's email section began at y=920 on desktop and y=1,165 on the phone. The blocked player occupied prominent space above it. | A booker entering through the main menu sees an album first. Merch's direct #contact link already avoids that detour. |
| At 320×700 with scripts disabled, all six menus had computed visibility hidden. The hamburger depends on [main.js](../js/main.js) for its name, state and click handler. Stream itself expanded to 2,411 px. | The individual fallback content helps, but the mobile menu provides no route out. Fix the shared navigation first. |

A separate local file check found targets for all 234 double-quoted relative href, src and srcset references sampled in the six root pages, counting repetitions and stripping fragments. This does not validate anchor IDs, CSS URLs, filename case on Linux, deployment exclusions or external destinations.

**Still unverified** — live Pages output, real touch hardware, audio and video playback, full animation timing, focus paths, inbox delivery, current show schedule, permissions and checkout. Blocked external requests were intentional. A missing remote thumbnail in this test says nothing about live availability.
