# Codex task — implement Stream prototype

Read README.md, DESIGN.md, ACCEPTANCE.md, prototype.html and references/storyboard.png in this kit. The HTML prototype is a visual/interaction reference, not a drop-in replacement. The user approved the simple mockup composition and the interactive-room UX. Follow DESIGN.md over any earlier brief.

First inspect git status/current branch, applicable AGENTS.md, project conventions, stream.html and relevant CSS/JS/assets, plus the homepage intro implementation. Identify existing media IDs and integration logic. Preserve unrelated user changes. Do not switch branches or overwrite dirty work without permission.

Implement a low-fidelity working prototype in the existing Stream page. Reuse existing assets and homepage animation patterns when appropriate. Use simple SVG/CSS placeholders for missing room art. Keep assets replaceable and define explicit scene anchors (TV screen bounds, passage, stereo). Use one native-scroll coordinate system for camera state and object shortcuts. Do not trap wheel/touch events. Keep global navigation and existing media content. No additional persistent secondary navigation or separate modes. Keep source selection minimal. Do not introduce a framework, WebGL or external dependency unless absolutely required and approved.

Implementation order: (1) preserve existing media and fallback; (2) compose room and listening area; (3) add native-scroll camera path and direct object links; (4) connect real video/audio controls; (5) mobile, reduced motion, keyboard and performance checks. Use the approved palette and existing typography. Final photoreal artwork and fancy effects are out of scope. Do not fetch random external assets.

Run available checks and, if browser tooling is available, test at desktop and mobile sizes; capture screenshots of room, Watch, passage and Listen. Verify reverse scrolling, clicking objects, focus, media playback and homepage regression. State what was not actually tested. Report changed files, implementation choices, blockers and next artwork requirements. Leave changes uncommitted; do not push, merge or deploy. Stop for visual review.
