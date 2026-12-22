# Restructure step P12: the shared pipeline

Source: `apcanario/toolkit` main at 7fe836b (0.26.1), `template/adopt.py`.

## Rulings (what, why, cost if wrong)
- Upload stays `path: .`. Every file is a public address today; a publish list could break a link. Cost: process files (backlog/, marketing/, scripts/) are readable on the site. The repo holds them anyway.
- `deploy:md` on purpose: README.md and other Markdown are public addresses. Cost: a deploy that changes nothing a user sees.
- No nightly run: `npm test` is every check and takes 2 s. Cost: none until a slow check exists.
- `archive/`, `data/`, `images/`, `sources/` in `gate.docs`: no test reads them. Cost: a broken archived page passes.
- Board: open phases of docs/PLAN.md are `inbox` items, because the plan is older than the page and Pedro set the project closed. 7C (WKF rules), 8A to 8D (translation), 9 (videos) get no item: their data is in the page. Not checked on screen. Cost: a missed leftover, still written in PLAN.md.

## Board
Before: no board, docs/BACKLOG.md did not exist. After: 8 items (2 ready, 6 inbox). No line of docs/PLAN.md removed.

## Proof
Command output is in the pull request's `gate` run and in the session report.
