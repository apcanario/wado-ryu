---
id: 10-a-second-search-from-the-drawer-shows-the-first
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: a second search from the drawer shows its own word and results
claim:
closed: 2026-12-24
---

# A second search from the drawer shows the first one

Found by the front end proof. SearchView keeps its first word (useState(query)), so on a search page a new search from the drawer changes the address and not the list. The same screen keeps an open card by its number from one kihon section or category to the next. And html lang stays "en" in Portuguese; no control leads to #/category/Sport+Kumite (21 exercises).
