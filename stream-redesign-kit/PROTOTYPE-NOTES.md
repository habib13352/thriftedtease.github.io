# Prototype validation

Browser: headless Chromium, HTML loaded directly via Playwright set_content (local file navigation blocked by container policy).

- 1200×700: TV click → Watch: True; return link: True; passage click → Listen: True; reverse to room: True; horizontal overflow: False; JS errors: [].
- 390×844: TV click → Watch: True; return link: True; passage click → Listen: True; reverse to room: True; horizontal overflow: False; JS errors: [].

Desktop storyboard captures all six scene anchors. This is a schematic, not production UI. Mobile keeps the wide composition in view; Codex should improve portrait framing and test touch and accessibility. Real media playback, no-JS fallback, complete keyboard navigation, reduced motion, and integration with the repository are not validated here. The prototype uses placeholder media and simplified camera interpolation; Codex must implement a polished screen-to-player match and preserve real media.
