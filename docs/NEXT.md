The pictures are files (row W3, step 3 of the refactor): DONE
Ran in: C-cloud (model not named, by a rule of this run)
Did: 167 pictures in `src/pictures/`, the same bytes; `src/pictures.js` has their sizes; the worker keeps them after the page is open. The site says v75 still, and no text changed. Four pairs of colours reach 4.5:1.
Evidence: docs/CHANGELOG.md, 24 Dec 2026; the check `gate` of the pull request.
Not verified: the live site, a real phone, Safari. After the merge: `git switch main && git pull && npm ci && node tests/front/front.mjs live files`. Then one look at a phone: open the site, wait one minute, flight mode, reload, open three kata.
Rulings: in the pull request.
For Pedro: (1) the merge. (2) Yes or no: the credits page of the site says that the sport-kumite drills are of one coach; the README is corrected, the page is not. (3) Say yes or no, by name, to `archive/html-versions/` leaving `main` (docs/plans/2026-12-23-refactor.md, part 3). (4) From row WADO-CASE: two checks of the case say more than the record shows, "Contrast" and "A phone, in my hand" (docs/CHANGELOG.md, 24 Dec 2026). (5) Texts in belt and drill colours are under WCAG AA, most in light mode (board item 11): the check "Contrast" of the case is true for the pairs of the design file, not for each text. (6) Three sentences of the case are not true any more (`portfolio/notes.md`, last lines).
To go back: a revert of the merge is enough (docs/plans/w2/way-back.md).
NEXT: step 4 of docs/plans/2026-12-23-refactor.md (content and screens in files), after the live check is green
Where: C-cloud | Model: one that can hold a build and its proof in one session
Paste:
  Read AGENTS.md and docs/plans/2026-12-23-refactor.md. Run `npm ci`, then `npm run front`. Do step 4, one pull request, one commit for each screen.
Notes:
