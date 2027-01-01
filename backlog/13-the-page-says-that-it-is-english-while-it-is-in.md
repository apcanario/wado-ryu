---
id: 13-the-page-says-that-it-is-english-while-it-is-in
type: code
size: S
state: inbox
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: a control leads to #/category/Sport+Kumite, in the place and with the words that Pedro chose
claim:
---

# The page says that it is English while it is in Portuguese

Left of item 10. The attribute lang of the page stays en in Portuguese, so a screen reader reads Portuguese with an English voice (WCAG 3.1.1). No control leads to #/category/Sport+Kumite (21 exercises): only the search shows them. The first one can change the face of the Japanese signs in a browser: look before and after.

## State on 25 December 2026 (row W7)

The first half is done: the attribute lang is pt or en, as the page is shown, and the Japanese signs have the same pixels before and after. Left: a control that leads to #/category/Sport+Kumite. That is new on the page, so Pedro decides where it stands and what it says.

1 January 2027: still so: `src/screens/SportKumiteHub.jsx` has four tiles, and none leads there. Recommendation: a fifth tile, "More exercises".
