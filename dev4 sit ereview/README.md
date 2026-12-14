---
published: false
---
# Thrifted Tease · Dev 4 site review

14 December 2026 · Local snapshot `0602763` · Design and planning only

**Keep the door. Let the room introduce the band.** The moment worth extending is the one where you come through the desert door and can look back out at the desert from inside. You know where you are because you recognize something from the other side. Give the rest of the site that same small pleasure.

The strongest next move is already in the archive. Open the mirror and land on Spencer at Cameron House, warm orange light across his face. Follow the shoes and find the actual Handlebar poster. Turn the briefcase into a place to show a shirt someone in the band has worn. A visitor should come away remembering a face, a song or a night in Toronto.

## Where to start

| If you're here to… | Open | Come away with |
| --- | --- | --- |
| Understand what changed | [01 · Evidence and history](01-evidence.md) | What shipped in the tree, outdated briefs, measured issues |
| Design the next page | [02 · Walk through the site](02-page-direction.md) | Composition, interaction, phone behavior and fallbacks for all six routes |
| Make it sound and look like us | [03 · Band session](03-band-session.md) | A short shoot, copy edits, interview questions and a credit record |
| Pick up implementation later | [04 · Work queue and QA](04-handoff.md) | Ordered tickets, regression checks and a prompt for the next session |

## Three decisions to take to rehearsal

1. **Try Media first as the creative proof.** Compare the current phone view with a version that leads with a real photograph. Decide whether one small reflection from the room is enough. Hold off on commissioning four new interiors.
2. **Pick a photograph and its story.** Have the person who was there choose the frame, tell the story and approve the line. Confirm who shot it. Without a story, use the venue and a credit.
3. **Confirm what counts as launch.** [Dev 2](../docs/dev2-launch-plan.md) records working shirt sales through Square as required. The current page takes enquiries. Keep the requirement open until sales work or the band explicitly changes scope. The design work can proceed in parallel.

For the next engineering session, fix mobile navigation without scripts and put email first on Contact. Those improvements can land independently of art direction. All proposed designs, wording and assignments here are drafts.

## Scope and publication

This index and four companion files are the entire review. No existing files were changed, no purchases were made, and nothing was published. The folder name is intentional. The root [Pages configuration](../_config.yml) excludes `docs` but does not list this new folder. Each review file requests `published: false` for Jekyll. Check the actual deployment artifact before pushing if these notes should stay off the site. This flag cannot make a repository private. Keep private contact details, unreleased stories and order records elsewhere.
