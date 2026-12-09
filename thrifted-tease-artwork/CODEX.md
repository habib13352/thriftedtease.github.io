# Codex implementation brief — artwork integration

Read the existing repository, AGENTS.md, active branch, Stream page files, homepage animation, and prior stream-redesign-kit if present. Report existing architecture and current working-tree state. Preserve user changes.

## Non-negotiable UX
The homepage door introduces the world. Stream opens inside that world. The room itself is the interface. If the visitor stops scrolling, the environment remains at that position and can be explored. Native vertical scroll moves toward the CRT, enters its screen, reveals existing Live Off the Floor video content, exits the TV, traverses the room/passage, approaches the stereo, and reveals existing Spotify/Apple Music content. Reverse scroll reverses the journey. Clicking TV or listening equipment/doorway uses the same scroll anchors and camera system. No extra persistent Room/Watch/Listen menu, separate modes, forced scroll, or automatic audio. Keep the global nav and unobtrusive accessible direct media access. Do not change the homepage.

## First pass only
1. Review contact sheets and manifest; select a cohesive small subset. Default suggestions are in PLACEMENT.md; choose alternatives if they fit existing geometry better and report selections.
2. Use existing functional prototype and scene structure. Do not rewrite media integrations or animation systems unnecessarily.
3. Place optimized WebP objects over compatible clean room surfaces. For a baked room image, use it as a complete scene with aligned hotspots, or prepare a clean plate before adding duplicate objects. Never place duplicate TVs over baked TVs.
4. Establish a shared scene coordinate system. Define normalized object bounds, screen polygon, camera focus points and scroll anchors per breakpoint. Camera transforms and overlays must share the same coordinate space. Keep video controls outside transformed layers where practical.
5. Implement subtle hover/focus cues, click/touch/keyboard activation and native scroll transitions. No decorative interaction should block media playback. If leaving a video, pause it where provider APIs support that; otherwise preserve explicit control and avoid surprise audio.
6. Integrate selected imagery and test desktop, portrait and landscape mobile, reduced motion, keyboard, browser navigation, and existing video/streaming controls. Use standard provider embeds; no fake volume/EQ controls. Lazy-load media and below-fold imagery; preload only the chosen opening background. Use CSS for lighting/grain when possible.
7. Report modified files, chosen/rejected assets, screenshots, tests, limitations, and next steps. Leave changes uncommitted; no push, merge or deployment. Stop for review.

## Acceptance
- Visual continuity with existing album world, minimal UI, coherent perspective and lighting.
- Both scrolling and object clicks arrive at the same content anchors; no scroll trapping.
- TV screen transition aligns with actual screen, not cabinet center.
- Audio station remains recognizable; Spotify/Apple Music accessible and functional.
- No duplicated furniture, broken transparency, cropped critical equipment, or unrelated page changes.
- Reduced-motion mode exposes content without cinematic transforms.
- Only selected optimized artwork ships; original masters and unused alternatives excluded from production.
