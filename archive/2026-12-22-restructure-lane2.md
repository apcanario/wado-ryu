# Restructure lane 2, wado-ryu, 22 Dec 2026

## Brief (from the conductor session of the restructure run)
One pull request, branch `restructure/lane2`, no merge. Part 1: `design/tokens.json` and `design/tokens-report.md` from the CSS in `index.html` with toolkit `tokens/`; semantic names only where the CSS says the role; no invented font or size; pairs declared and measured; showcase page looked at in a scratch folder; no CSS, JS or HTML change. Part 2: `design/**` in `paths-ignore` of `deploy.yml`; say what the upload publishes. The published site must not change. RULE: record everything (CHANGELOG entry and dated artifact in the same commit).

## Upload, main (2c3fe2f) against this branch
Same `tar` command as `actions/upload-pages-artifact@v3` (all but `.git` and `.github`), on a clean export of each.
- Added: `archive/2026-12-22-restructure-lane2.md`, `design/tokens-report.md`, `design/tokens.json`.
- Changed: `docs/CHANGELOG.md`, `docs/NEXT.md`.
- Removed: none. `index.html`, `images/`, `data/`: identical. No page of the app changes.

So the app does not change; the artifact does gain these files. A merge does start a deploy (the workflow and `archive/` are not ignored).

## Result
- `extract.py --check`: PASS. `contrast.py`: 43 pairs, 86 checks, 4 under 4.5:1 (see `design/tokens-report.md`).
- `showcase.py`: the page renders, dark and light, 390 px wide, no sideways scroll. It says "no font named" and "15 sizes". It also says "no type sizes, so it has no type scale": it does not read `--text-*` as type sizes, and lists those 8 under "other sizes". That is the toolkit's name rule, not this file.
- The repo has no check command (`.agent/profile.toml`: `check = ""`).

## Rulings
- Ruling: semantic = ground, text and hue accents, not `-faint` or `-glow` — the CSS names say those roles — cost if wrong: a tier rename in one file.
- Ruling: pairs picked by hand from CSS and inline styles — the CSS has no `@pairs` — cost if wrong: a pair missing or extra.
- Ruling: showcase page not committed — `archive/` is published and the page is remade by one command — cost if wrong: one rerun.
