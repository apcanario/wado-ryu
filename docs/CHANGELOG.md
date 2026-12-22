# Changelog

Every session and every change to this repo, newest first: date, what was done, decided, rejected and why, models that ran (CLAUDE.md rule 6). History before 6 Dec 2026 is in the git log and docs/PLAN.md.

## 22 Dec 2026 · The case study read against the record (portfolio row PF2)

Asked by the conductor session of Pedro's restructure run, on his word of 22 Dec 2026 ("All of this using the new text process"). Models: not named here, by a rule of this run (one session; fresh agents for the check and the reading).

- Done: `portfolio/ledger.jsonl`, the record of this repo as evidence rows, and `last_read` in `portfolio/case.toml`; private rows left out.
- Done: `portfolio/proposed/2026-12-22.md`, one numbered proposal for each text that the record contradicts, that is out of date or that breaks a voice rule; `portfolio/proposed/facts-allow.txt`. No text of the page changed; `why` and `use` have no proposal.
- Found: the exercise list went from 468 in 12 categories (version 42) to 449 (version 45), 368 (version 51) and 47 in 2 categories (version 53). The prompts of versions 51 and 53 order the last two cuts; the first has no reason on record. See `archive/2026-12-22-pf2.md`.
- Found: the archive holds 37 different versions, not each one.
- Found: README.md credits the sport kumite drills and the conditioning content to a coach, and the case gave all of the content to Pedro.
- Decided: the pull request stays open until Pedro answers, because the portfolio's build would judge the old text by the new ledger.
- Rejected: a repair of README.md, which still says 468 exercises (this row only proposes).
- Not changed: `index.html`, `tokens.css`, the version (v74).

## 22 Dec 2026 · The shared pipeline (restructure step P12)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run (one session, no agents).

- Done: `apcanario/toolkit` 0.26.1 through `template/adopt.py`: guard, `gate` and `guard` workflows, gate file, template files; actions of the deploy workflow pinned by commit; its checkout keeps no token (the first `gate` run failed on that, zizmor `artipacked`).
- Done: the board in `backlog/` (8 items: 2 ready, 6 inbox); `docs/PLAN.md` kept whole, with one line that points to the board; AGENTS.md says branch and pull request, `npm ci`, board commands.
- Decided: `archive/`, `data/`, `images/`, `sources/` run no test; no nightly run; a Markdown change still deploys (`[on_purpose]`). The upload stays the whole folder.
- Rejected: a list of files to publish (all of the folder has public addresses today, and no list proves that none is used). Items for phase 7C, 8 and 9: the page holds their data.
- Not changed: `index.html`, `tokens.css`, the version (v74), `portfolio/`. See `archive/2026-12-22-restructure-p12.md`.

## 22 Dec 2026 · Blank search and category pages repaired (v74)

Asked by the conductor session of Pedro's restructure run, with a fresh review of pull request 7 in the same session. Models: not named here, by a rule of this run (one session; one forked agent for the review).

- Done: `const CM` is back in `index.html` with the two categories that `EX` holds (Sport Kumite, Wado-Ryū Drills), icon and colour from the tiles that open them; the selected filter pill takes the `-faint` token; footer v74.
- Done: `tests/names.test.mjs` fails on any name the page's scripts use and do not define; `typescript` as the one development package, `package-lock.json`; the deploy workflow runs `npm ci`, the tests, then removes `node_modules` before the upload.
- Done: the page before the repair archived as `archive/html-versions/karate-handbook-v73-tokens.html` (the name `v73` was taken by the page before the token change).
- Found: `CM` went in commit `9da30e6` (22 May 2026, v51) as "now-dead" while two views still read it; every version from v51 to v73 had the blank pages. No other undefined name.
- Rejected: a copy of the old `CM` (12 categories, ten without data now, emoji, dark-only hex, red for a tile that is blue today); a browser test in CI (no browser step, CDN libraries).
- Proof: `npm test` red before (two uses of `CM`), green after; browser sweep 292 views with 8 blank before, 288 with 0 after. See `archive/2026-12-22-blank-pages.md`.
- Comes after pull request 7 (branch from its head). Not verified: a phone, the live site, the workflow in GitHub Actions.

## 22 Dec 2026 · Restructure G4: the CSS custom properties come from design/tokens.json

Asked by the conductor session of Pedro's restructure run. Models: Claude Sonnet (one worker session, no agents). Toolkit commit 5ca5644.

- Done: `tokens.css`, built by `tools/tokens.mjs`, loaded by `index.html`; the custom properties are out of the page; literals equal to a token in every theme they paint in now use the token.
- Done: `package.json`, `tests/page.test.mjs` (the link and no local custom property), `npm test` in the deploy workflow before the upload.
- Done: page before the change archived as `archive/html-versions/karate-handbook-v73.html`; README, AGENTS, profile, portfolio updated, because the app is now two files.
- Decided: no version bump (nothing on screen changes). Rejected: renaming tokens; contrast repair; changing inline literals that only equal a dark value.
- Proof: computed styles equal in 132 captures; exact pixel result with the animated background off. See `archive/2026-12-22-restructure-g4.md`.
- Found, not fixed: the search page and the category page are blank (`CM is not defined`), on main before this change.

## 22 Dec 2026 · Restructure lane 2: token file and deploy filter, one pull request

Asked by the conductor session of Pedro's restructure run. Models: Claude Sonnet (one worker session, no agents).

### Part 1 · token file

- Done: `design/tokens.json` and `design/tokens-report.md`, made with toolkit `tokens/extract.py` from the CSS in `index.html` (line numbers kept). `extract.py --check` passes. 43 text and ground pairs declared; 4 of 86 checks are under 4.5:1 (listed in the report).
- Decided: semantic only for ground, text and accent colours, as the CSS names them. No font token: no custom property names a font.
- Rejected: changing CSS to fix the contrast or to name the fonts (the lane changes no CSS, JS or HTML); committing the showcase page (checked in a scratch folder; `archive/` is published with the site).
- Seen, not changed: `var(--text-floor)` is used and never defined.

### Part 2 · deploy filter

- Done: `design/**` added to `paths-ignore` in `.github/workflows/deploy.yml`.
- Seen: the upload takes the whole repo but `.git` and `.github` (log of run 50949670192), so `design/` is published with the site at `/design/`. The app reads nothing from it and it holds no private data, the repo being public.
- Rejected: an exclude in the upload (the action has none; it needs a build step, outside this lane).
- Not verified: that a design-only push starts no run.
- Report: `archive/2026-12-22-restructure-lane2.md`.

## 22 Dec 2026 · Restructure lane: deploy filter (B6) and standard set (D3), one pull request

Asked by the conductor session of Pedro's restructure run. Models: Claude Sonnet (one worker session, no agents).

### B6 · deploy filter

- Done: `.github/workflows/deploy.yml` ignores `docs/**`, `portfolio/**`, `.agent/**`, `.agents/**`, `.claude/**`, `AGENTS.md`, `CLAUDE.md` on push to main. `workflow_dispatch` was already there.
- Decided: the app (`index.html`) reads none of these (no reference in the file), so none is a site input.
- Rejected: `**/*.md` (the toolkit's text excludes it for this repo); `README.md` in the filter (not asked for).

### D3 · standard set

- Done: `AGENTS.md` (router text copied from rdr, the process line, then the whole old `CLAUDE.md` unchanged); `CLAUDE.md` is `@AGENTS.md`; `.agent/profile.toml`, `.agent/skills.lock` (no skills), `.agent/check_skills_lock.py`; `.claude/settings.json` with the SessionStart hook `.claude/hooks/print-next.sh`; `docs/NEXT.md`; "Close of a row: write docs/NEXT.md." in `docs/WAY_OF_WORKING.md`.
- Decided: nothing removed from `WAY_OF_WORKING.md` (edit and cleanup patterns, none of it in the shared process). A short note in `AGENTS.md` marks the new files as permanent, so the cleanup rule does not delete them. Profile `type = "code"`; `check` is empty because the repo has no tests.
- Rejected: a CI job for the lock check (not asked); leaving the new files out of the Pages upload (the upload action has no exclude input, so it needs a build step; the files hold no private data).
- No outside-process rule found in the rule files or docs, so part 2 ran. No page, data or image changed; `index.html` not touched, no version bump.
- Report: `archive/2026-12-22-lane-b6-d3.md`.

## 12 Dec 2026 · One field of the portfolio folder (portfolio row S1)

- From Pedro, 12 Dec 2026, in the Personal Assistant chat: review and fine-tune every case study of the portfolio. Here one field changed: `portfolio/case.toml` `[role].me` is "Everything but the code: the plan, the structure, the content, the look, and the testing on my phone." It was a list of six job titles ("Product owner, strategist, information architect, designer, content curator and QA."), the one line of the case that did not read as he talks. `updated` is 12 Dec.
- Decided: nothing else changes; the rest of the folder reads true and to the portfolio's tone. `why` and `[outcome].use` untouched.
- Checks: portfolio `tools/check.py` on the folder, 0 errors, 0 warnings. `index.html` not touched, no version bump.
- Models: Fable 5.2 (one chat, no agents).

## 11 Dec 2026 · Portfolio folder rewritten to the new shape (portfolio row T3e)

- From Pedro, 11 Dec 2026: "Let's do the rest of the projects before going back and reviewing". `portfolio/` rewritten to the portfolio's new shape and tone (its `docs/CONTRACT.md` and `docs/TONE.md` at b1034be): `why` unchanged (the passage); `[outcome].use` is Pedro's line, dictated that day, cleaned of voice-to-text noise and approved by him; four calls (three key), three changes of course, result, learned, next; `case.md` 119 words; six shots (no new capture, cropped 1 px to 720 x 1600).
- Decided: a new key call, "One source, checked with the people who teach it", from Pedro's words of 11 Dec (quoted in `portfolio/notes.md`); `[[checks]]` and `[shows]` kept (the portfolio's habit I and its home tiles read them).
- Rejected: keeping the nine decisions with verdicts, "Where it went wrong" and the four other diagrams (no place in the new shape; all in `archive/2026-12-11-portfolio-before-t3e/`). Rereading PLAN.md and PROMPTS.md for new figures (the app has not changed since June).
- Report: `archive/2026-12-11-t3e-portfolio-rewrite.md`. Checks: portfolio `tools/check.py` on the folder, 0 errors, 0 warnings. `index.html` not touched, no version bump. No temporary file left.
- Models: Fable 5.2 (one design chat in the Learning Project, no agents).

## 6 Dec 2026 · Record rule

- Added rule 6, "Record everything", to CLAUDE.md at Pedro's request, standing for every project in the Learning Project: a changelog entry for every session and change in the same commit, every chat artifact saved dated under archive/, a RULE line after the clone line of every session prompt. This file created for it.
- Models: Claude Opus 5.5 (the ram design chat, which applied the rule across the repos with no session running).
