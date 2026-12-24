The deploy sends the app only (row W1, step 1 of the refactor): DONE
Ran in: C-cloud (model not named, by a rule of this run)
Did: `index.html` and `tokens.css` are in `site/`; `deploy.yml` sends that folder only; tests, tools and documents follow; the page has the same bytes (v75).
Evidence: docs/CHANGELOG.md, 24 Dec 2026; the check `gate` of the pull request.
Not verified: the live site, until the merge. Then: `git switch main && git pull && npm ci && node tests/front/front.mjs live files` (two files answer 200, all else 404).
Unsteady: the part `live` of the gate can be red with no fault in the page (docs/CHANGELOG.md, 24 Dec 2026). Read what it says before a second run.
Rulings: in the pull request.
For Pedro: (1) the label `guard-change` for `deploy.yml`, and the merge. (2) Yes or no to one line in `.agent/gate.toml` and one in `.agent/profile.toml`; the text is in the pull request. (3) Say yes or no, by name, to `archive/html-versions/` leaving `main` (docs/plans/2026-12-23-refactor.md, part 3). (4) `portfolio/case.toml` and `case.md` still say 74: pull request 10.
NEXT: step 2 of docs/plans/2026-12-23-refactor.md, after the live check is green
Where: C-cloud | Model: one that can hold a build, a service worker and a deploy in one session
Paste:
  Read AGENTS.md and docs/plans/2026-12-23-refactor.md. Run `npm ci`, then `npm run front`. Do step 2, one pull request.
Notes:
