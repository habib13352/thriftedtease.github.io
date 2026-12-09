# Approved design — the room behind the door

## Intent
The homepage is the entrance into the Two Weeks Notice world. Stream is already inside that world. Do not add another mandatory introduction or portal. On arrival the visitor is in a surreal room, not looking at an object floating in black space.

## Art direction
Midnight Transmission + The Other Side: dark 1960s–70s vintage interior, walnut, worn surfaces, amber practical lights, impossible architecture, checkerboard floor, bright desert/blue sky seen through openings. Listening area connected through a visible passage. Slightly eerie, dreamlike photographic collage consistent with the album; not neon synthwave or cartoon in the final art. Daylight can shift toward dusk near the stereo (optional polish).

Palette: charcoal #171412; walnut #543725; amber #D7A15A; desert #C74C26; sky #269CCD; cream #E5D9C2. Keep existing site typography and branding.

## Core UX (locked)
- One continuous world. Two complementary inputs: ordinary scrolling and clicking/tapping objects. No separate modes.
- No automatic camera travel. When the visitor stops scrolling, the scene stays in place and objects remain available where visible.
- Scroll path: room → approach TV → enter screen → watch → pull back into room → move through passage → approach stereo → listen.
- Reverse scroll reverses the path. Click TV or passage/stereo to travel to the corresponding content using the same scroll coordinate system.
- Keep existing global navigation; no persistent secondary navigation bar, mode switch, large overlay buttons or mandatory extra menus. A small scroll cue and discreet accessible object labels are enough.
- In Watch/Listen, normal playback controls and content are primary. Do not cover embeds with animation layers. No autoplay audio. No fake volume/EQ or playback state.
- Existing real video titles, IDs, music embeds and outbound links must be preserved. A compact channel treatment or input selector is optional, only if it simplifies existing controls.

## Composition
Opening: TV left/center, vintage lamp and mirror, desert opening behind, visible passage right with a glimpse of the stereo. Listening station: receiver with illuminated dial, tube radio/amplifier, turntable, record, speakers. Keep objects separate from room architecture for future asset replacement. Do not bake interactive objects into backgrounds.

## Camera beats
1. Wide room, still unless user scrolls; TV and passage clickable.
2. Push toward CRT screen center, not cabinet center. Optional brief tuning/static.
3. Match screen to actual video panel; no forced motion while idle.
4. On deliberate continued scroll, pull back; travel through the passage with parallax.
5. Approach stereo; reveal existing album streaming UI. Dusk lighting optional.

Use simple transforms and layers, not a full 3D engine. Mobile may use shorter paths and alternate framing. Reduced motion and no-JS fallback must expose real media directly. Do not require users to wait through lengthy animations.
