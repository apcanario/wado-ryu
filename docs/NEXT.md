The page is built and opens with no network (row W2, step 2 of the refactor): DONE
Ran in: C-cloud (model not named, by a rule of this run)
Did: Vite builds `index.html` and `src/` to `dist/`; the faces are files of the site; `tools/sw.js` keeps all for a visit with no network; `tools/way-back.js` takes it away. The site says v75 still, and no text changed.
Evidence: docs/CHANGELOG.md, 24 Dec 2026; the check `gate` of the pull request.
Not verified: the live site, a real phone, Safari. After the merge: `git switch main && git pull && npm ci && node tests/front/front.mjs live files`. Then one look at a phone: open the site, wait ten seconds, flight mode, reload.
Rulings: in the pull request.
For Pedro: (1) yes to the build in `deploy.yml` and to seven lines in `.gitleaks.toml` (the text is in the pull request: the secret scan takes two names of referee gestures for keys, and `gate` is red until then); the label `guard-change`, and the merge. (2) Yes or no to the two lines for `.agent/gate.toml` and `.agent/profile.toml` in the pull request. (3) Say yes or no, by name, to `archive/html-versions/` leaving `main` (docs/plans/2026-12-23-refactor.md, part 3). (4) `portfolio/case.toml` and `case.md`: pull request 10.
If the worker must go from the phones: docs/plans/w2/way-back.md. A revert alone is not enough.
NEXT: step 3 of docs/plans/2026-12-23-refactor.md (the pictures are files), after the live check is green
Where: C-cloud | Model: one that can hold a build and its proof in one session
Paste:
  Read AGENTS.md and docs/plans/2026-12-23-refactor.md. Run `npm ci`, then `npm run front`. Do step 3, one pull request.
Notes:
