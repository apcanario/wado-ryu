---
id: 22-one-kata-has-two-names-and-some-grades-differ
type: data
size: S
state: inbox
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when:
claim:
---

# One kata has two names, and some grades differ

Found 1 January 2027. The page of the kata says "Pinan Yondan" (`src/content/both/kata.json`, `syllabus.txt`); the exams and the kihon page say "Pinan Yodan" (`exams.json`, `kihon.json`, both languages).

The grades differ too: `exams.json` asks again at a later grade for some kata that `kata.json` gives one grade (Pinan Sandan: 6th and 5th Kyu; Pinan Yondan: 5th and 4th; Kūshankū: 3rd and 2nd). Bassai, Rōhai and Wanshū have a dan grade in `kata.json` and are not named in `exams.json`.

Question for Pedro, or his sensei: which file is right? Rule 3 of `AGENTS.md`: do not reconcile without him.
