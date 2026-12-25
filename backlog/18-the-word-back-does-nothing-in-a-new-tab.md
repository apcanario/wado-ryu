---
id: 18-the-word-back-does-nothing-in-a-new-tab
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: in a tab that begins at an address, the word Back leads to a page of the handbook
claim:
closed: 2026-12-25
---

# The word Back does nothing in a new tab

Found 25 December 2026 by the fresh reader of row W7. The word Back does nothing when the tab has no page before it (BackLink in src/parts/page.jsx looks at history.length). A link in a message always had this; since the tiles are links, each tile that is opened in a new tab has it too. First idea: go to the list that the page belongs to, or to the start. It changes what a person meets, so Pedro decides.
