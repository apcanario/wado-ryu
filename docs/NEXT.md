The shared pipeline (restructure step P12): DONE_WITH_CONCERNS
Ran in: C-cloud (model not named, by a rule of this run)
Did: guard, gate, board and template of apcanario/toolkit 0.26.1; one pull request from restructure/P12.
Evidence: docs/CHANGELOG.md, 22 Dec 2026; archive/2026-12-22-restructure-p12.md.
Not verified: the check `guard` on GitHub (it reports after the ruleset script); the deploy run after the merge; the live site.
Rulings: in archive/2026-12-22-restructure-p12.md.
For Pedro: (1) read the pull request, set its label `guard-change`, merge it. (2) On the laptop, once, from a clone of apcanario/toolkit: `sh guard/ruleset.sh --apply wado-ryu`.
NEXT: python3 .agent/board.py next --agent
Where: C-cloud | Model: the cheapest that can edit index.html with a script
Paste:
  Read AGENTS.md. Run `npm ci`, then `python3 .agent/board.py next --agent` and work that item.
Notes:
