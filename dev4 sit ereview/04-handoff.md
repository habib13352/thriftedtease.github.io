---
published: false
---
# 04 · Next work sessions

[Review index](README.md) · Proposed queue as of `0602763`. All items open. This review authorizes documentation only.

## Pick up safely

Start with `git status --short`, `git log -5 --oneline` and `git diff --stat 0602763 HEAD`. Check uncommitted diffs separately. If the tree moved, update your understanding before applying these observations. Root HTML is the site. The kit and door tests are references. Shared styles are in [styles.css](../css/styles.css) and [identity.css](../css/identity.css). Use page-specific styles for local changes. Retain static HTML, relative links and the six existing routes.

The earlier plan assumed 1–3 hours a week. Treat each item as a separate reviewable change. Start the outside dependencies now so the visual experiment can proceed while replies come in. Names below reflect the [earlier handoff](../docs/dev2-band-readiness-checklist.md) and need reconfirmation.

| Order | Work and likely files | Evidence to close |
| --- | --- | --- |
| In parallel | Hamza checks shirt availability, Square and inbox owners. Spencer checks original art. Everyone picks photos and verifies dates. Use [the session sheet](03-band-session.md). | Named owner and status for each missing input. Sales stay open until verified or explicitly removed from launch scope. |
| 1 | Shared menu across all six root HTML files, `css/styles.css`, `js/main.js`. Start with accessible links. Collapse only when the toggle is functional. | With scripts blocked at 320 px, all six links reachable on every route. With scripts on, closed links stay out of Tab order, Escape returns focus and expanded state matches visibility. Check short landscape height. |
| 2 | Reorder `contact.html`. Inspect `css/door-hero.css`, `css/identity.css`, `js/home-album.js` and old hash handling in `js/door-hero.js`. | Both email links visible early on a phone. Confirm direct fragments, album controls and old links. Confirm inboxes separately with their owners. |
| 3 | Media pilot in `media.html` and `css/media-archive.css`. Inspect `js/media-archive.js` before touching group order or caption behavior. | Compare same-size before/after phone frames. First face visible, seven jump targets, no duplicated lead, full-image link without JS, correct focus after close. Get a band decision before extending the treatment. |
| 4 | Shows in `shows.html` and `css/shows.css`. Confirm four listed past dates and whether new shows exist. | Review empty, upcoming, sold-out and cancelled layouts using local test data only. Check dates against organizer details, archive links against actual events. Assign someone to retire old ticket links. |
| 5 | Merch in `merch.html` and `css/merch.css`. Follow [Square checklist](../docs/square-integration-checklist.md) when products arrive. | Match photo, price, currency, variants and fulfillment to hosted item. Test available and unavailable sizes on phone and desktop. Record authorized order verification privately. No payment secrets in the repository. |
| 6 | Refine portrait placement and room artwork in `stream.html` and `css/stream.css`. Inspect `js/stream.js` for preview, tab, history and player state. | A newcomer can choose all four targets on first tap. Swapping the artwork doesn't move the clickable region off the object. No lingering playback on exit. |

Pull Merch forward once the band has approved inventory and links. Copy changes alone will not close the Dev 2 sales requirement. Keep Home animation tuning out of unrelated changes.

## Regression routes

Use a local HTTP preview from the repository root for future QA, then verify the built Pages artifact under its real base path. The existing [door](../scripts/verify-door.py) and [identity](../scripts/verify-identity.py) checks are starting points. Inspect their assertions and artifact paths first. They may write screenshots. Neither was run as part of this documents-only review.

| Journey | Try | Expected |
| --- | --- | --- |
| Home → Stream | Native scroll, direct link, reverse, Back, refresh, reduced motion, missing layer | Direct entry always usable. No automatic bounce back after browser Back. No blank stage. |
| Old shared URLs | Open `index.html#contact` and `index.html#listen` with JS | Currently forward to matching Contact fragments. Preserve that behavior unless a migration is explicitly agreed. New album links should use `stream.html#listen`. |
| Room → Watch | Open `#watch` directly, select each of three performances, play, exit, Back and Forward | Correct title and YouTube target for each selection. No surprise audio. Focus returns to a sensible object. |
| Room → Listen | Open `#listen`, use tab keys and arrow keys, change provider, return to `#room` | Spotify and Apple Music controls reachable. Direct platform and YouTube playlist links survive blocked embeds. |
| Mirror → Media | Jump to last group, open, previous/next, Escape, original link, Back | Correct group and position, visible focus, no covered close button. Test with one broken photo. |
| Shoes → Shows | Find the next date or its absence. Follow the update and booking paths. | No past show advertised as upcoming. Verify actual destination before release. |
| Direct Merch and Contact | Start from a shared URL with third parties blocked | Accurate status and readable email addresses. Purchase links only when verified. |

Run at 1440×900, 390×844, 320×700 and 844×390. Include a real phone, keyboard only, increased text size, reduced motion, disabled JavaScript and blocked third parties. Compare first frames and settled states. Check local assets against [deployment exclusions](../_config.yml), including case and responsive variants. Record transferred image sizes before and after. Keep full photos out of the initial thumbnail load and avoid downloading both room orientations on first paint.

## When to call it ready

- [ ] Band confirms current shows, links, social accounts, monitored addresses, public copy, photo permissions and credits.
- [ ] Square purchase flow verified against real inventory, or the band records a change to launch scope. A real charge or external message needs separate authorization.
- [ ] Core journeys pass on the production-like build. Record any failure, owner and retest result. Check that working documents and source assets stay out of the published output.
- [ ] Band sees the mobile and desktop candidate and agrees to release. Record the reviewed revision and last known working revision. Publishing remains a separate action.

For each check, log revision, route and starting state, device/browser, viewport, input, expected result, observed result, evidence location, owner and retest. Mark unrun checks as untested. If a design comparison fails, keep the working version and record what confused people.

## Prompt for a later authorized implementation session

> Read the Dev 4 review in `dev4 sit ereview` and compare the working tree with `0602763`. Take only the first open ticket I authorize. State the visitor task, inspect its current markup and dependencies, and reproduce the problem. Keep the Home entrance, room choices, deep links and static fallbacks intact. Use existing approved art and factual copy. Test the affected path on desktop and mobile including the failure mode. Report changes, evidence, any untested conditions and the next unresolved decision. Keep unrelated edits, publication and external transactions out of scope.
