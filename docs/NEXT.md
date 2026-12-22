Restructure G4 (tokens.css from design/tokens.json): DONE_WITH_CONCERNS
Ran in: C-cloud, Sonnet
Did: tokens.css, npm test before the deploy; one pull request, not merged. No visible change.
Evidence: docs/CHANGELOG.md, 22 Dec 2026; archive/2026-12-22-restructure-g4.md.
Not verified: a real phone; the live site; the new workflow step in GitHub Actions.
Rulings: in archive/2026-12-22-restructure-g4.md.
For Pedro: index.html alone no longer has its styles (needs tokens.css). Search and category pages are blank on main (CM is not defined).
NEXT: merge the pull request. Then fix the blank search and category pages.
Where: C-cloud | Model: Sonnet
Paste:
  Read AGENTS.md. Fix "CM is not defined" in SearchView and CategoryView.
Notes:
