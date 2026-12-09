# Suggested asset placement

Use `manifest.json` for exact relative paths and alpha metadata. Review contact sheets before selecting. These are suggestions, not a requirement to use every image.

| Zone | Preferred assets (IDs) | Use |
|---|---|---|
| Arrival | 05-midnight-transmission or 02-desert-lounge | Full composition reference or initial flat scene; choose only one |
| Watch | crt-02 or crt-01 | Hero interactive television, screen-centered zoom |
| Passage | 04-tunnel-lounge or 03-midnight-room | Architecture reference; crossfade only if geometry cannot align |
| Listen | audio-console-01 or -02; turntable-01 or -02; speakers-01 or -02 | Grouped equipment, main music destination |
| Ambient | mirror-01/-02, lamp-01/-02, chair-hat-case-01/-02 | Sparse foreground/wall props and optional parallax |
| Door | door-01/-02 | Desert portal motif; possible listening shortcut if spatially appropriate |
| Wall art | warped-clock, double-clock, cosmic-clock, melting-clock | Frame one or two; time motif relates to album title |
| Optional discoveries | timekeeper, radio-wall, radio-closeup, crt-dark, crt-orange, crt-stool | Gallery, hidden framed art, or alternative transition scene; not mandatory |

## Implementation notes
- Use one palette: charcoal, walnut, amber, burnt orange, cream, occasional sky blue. Preserve photo texture; avoid excessive glow.
- Full-room renders are opaque compositions, not interchangeable camera angles. Do not simulate physically exact 3D by simply panning between mismatched renders. Start with flat layered 2.5D or a restrained crossfade.
- CRT assets have screen art baked in. For a live preview, define a precise CSS/SVG mask or overlay; keep an accessible real player at the destination. Prepare a transparent screen cutout if necessary.
- Floating vinyl, tonearm and radio controls are not separate images. Animate whole assets subtly for now, or isolate components later. Speakers and chair/hat/case may be grouped.
- For an interactive lamp, use a separate CSS light overlay; baked highlights cannot be turned off accurately. Avoid implying fake functional controls.
- Mobile: reframe or stack scene layers, keep equipment tappable; retain normal scrolling and direct media access. Avoid forcing a landscape composition into a narrow viewport.
- Use clock artwork as optional decoration or easter eggs, not a new navigation system. Keep the homepage unchanged; other pages may reuse art only after approval.
