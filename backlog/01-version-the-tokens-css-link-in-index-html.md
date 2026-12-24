---
id: 01-version-the-tokens-css-link-in-index-html
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: index.html links tokens.css with ?v= and npm test passes, with the test still failing on a missing link
claim:
closed: 2026-12-24
---

# Version the tokens.css link in index.html

The link has no version, so an old cached `tokens.css` can meet a new page. Add `?v=`. `tests/page.test.mjs` (the `LINK` pattern, line 9) must allow it. An `index.html` change: archive the old version first (AGENTS.md rule 4).
