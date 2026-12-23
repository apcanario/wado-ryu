---
id: 09-five-cards-of-strength-and-mobility-empty-the-wh
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: each card with contraindications opens in both languages, and the press record says so
claim:
closed: 2026-12-23
---

# Five cards of Strength and Mobility empty the whole page

Found by the front end proof (step 0 of the refactor), on the live page. `contraindications` is a list in STRENGTH_MOBILITY; `smL(e.contraindications)` (index.html lines 3471 and 3568) gives React a list of objects, React stops and the page stays empty until a reload. Five cards, both languages: two in Strength, three in Mobility, exactly those with a warning about injuries.
