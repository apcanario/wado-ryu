## How work runs here (router, from the vault system/pipeline/router.md)
1. Read `.agent/profile.toml`, then `docs/NEXT.md`. Pedro's `Notes:` line and carried items come first.
2. Before you start, say in one line where the task should run (`system/pipeline/places.md` in the vault). If it can run cheaper with the same quality, say so and give the line to paste there.
3. Class the request: type `code`, `text` or `data` (default: the profile's `type`); size `trivial`, `row`, `bundle` or `product`.
4. Say in one line which stages will run. The list is in the vault's `system/pipeline/manifest.toml`: the type's stages, less the ones its size drops.
5. Open a stage file (`system/pipeline/stages/<stage>.md` in the vault) only when that stage starts. Do not read them all.
6. Ask one question only when the type is unclear. Otherwise decide and write one `Ruling:` line.
7. No "done" without fresh output of the profile's commands. Agents never run `commands.full`.
8. End each session: write `docs/NEXT.md` in the hand-off shape of `stages/record.md`. Every hand-off names the next step, its place and its model.
9. All text for Pedro follows the Minto Pyramid Principle: the main point first, then at most three points that do not overlap, then the proof under each.

The process is defined in `apcanario/personal-assistant-vault`, `system/pipeline/`. This repo holds only what is special to it.

## Branch, check, board
- Work on a branch and open a pull request: the checks `gate` and `guard` run there. A merge to `main` builds `dist/` from `index.html`, `privacy.html`, `src/` and `tools/sw.js`, and deploys that folder to GitHub Pages, and nothing else.
- A new session runs `npm ci` first. `npm run dev` shows the page, `npm run build` writes `dist/`. `npm test` builds and checks; the Stop hook of the guard runs it.
- A file imports each name that it uses; `npm test` finds a lost one. Never write `typeof X!=='undefined'` before a text: with a lost import the page is then English in Portuguese, with no error.
- A text or an exercise: `src/content/`. A new content file also goes into `src/content/index.js`. A text file ends in `.txt`, not `.md`: the gate calls each `.md` a document and runs no test for it.
- The worker is `tools/sw.js`. It lives on the phones: read `docs/plans/w2/way-back.md` before you change or take away anything at the address `sw.js`.
- `npm run gate` runs it only when a changed file can break it (`.agent/gate.toml`). `sh scripts/guard/verify.sh` is what the check `gate` runs on a pull request.
- `npm run front` is the proof that the page looks and acts the same (`tests/front/`, about 10 minutes here; the gate shares it out). `--only '#/kata' --part first` for one place, `plant` for the planted faults. Plan of the refactor: `docs/plans/2026-12-23-refactor.md`.
- The pages ask no other host for anything but the films: no script, no face, no analytics of others. The YouTube frames on the kata and kumite pages stay (Pedro, 27 December 2026). The English words of `privacy.html` are Pedro's; `tests/privacy.test.mjs` holds both languages.
- `backlog/` is the queue, one file per item; `docs/BACKLOG.md` is made from it, never edited. `python3 .agent/board.py next --agent` names the item. `board.py add`, `claim`, `done <id>`, then `board.py view`.
- The guard files (`scripts/guard/`, `.claude/`, `.agent/`, `.github/`) change with the label `guard-change` on the pull request. Change them in `apcanario/toolkit`, not here.

# CLAUDE.md — Karate Handbook Build Instructions

## What This Is

A comprehensive Wado-Ryu karate training reference for AWIKP (Associação Wado Internacional Karate-do Portugal) dojos. One page: `index.html` and `src/`, built to `dist/` by Vite. First in English, later translated to Portuguese.

## The Rules That Cannot Be Broken

1. **NEVER read `src/content/both/kumite-drills.json` or `strength-mobility.json` (290 and 240 kB) in full, or all of `src/content/` (0.95 MB) at one time.** It will blow your context window. Every edit is a targeted search and replace, or a script that does it.

2. **Clean up after yourself.** Every Python script, every temporary file, every rasterized page image, every intermediate crop — delete it at the end of the script. The working directory must contain ONLY the permanent files listed below. Nothing else survives. See `WAY_OF_WORKING.md` for the cleanup pattern.

3. **When PDF content conflicts with existing HTML content, STOP.** Flag the conflict to Pedro. Do not reconcile.

4. **Keep every shipped version.** Since 24 December 2026 git holds them: the page is built from `index.html` and `src/`, so each commit of `main` gives its version again (`npm ci && npm run build`). No new copy goes into `archive/html-versions/`. Never delete from it.

5. **Keep `portfolio/` true.** A change that alters anything stated in `portfolio/` (version, counts, status, screens) updates it in the same commit; a decision worth telling goes into `portfolio/notes.md`. Its shape is `docs/CONTRACT.md` in `apcanario/portfolio`.

6. **Record everything.** Every session and every change to this repo gets a `docs/CHANGELOG.md` entry (what was done, decided, rejected and why, models that ran) in the same commit as the work, and every artifact a chat produces (spec pages, mockups, plans, reviews, prompts) is saved dated under `archive/` (`YYYY-MM-DD-<what>.<ext>`), never edited or deleted. Nothing lives only in a chat. Every session prompt written for this repo carries this rule as a RULE line right after its clone line (Pedro, 6 Dec 2026, standing for every project in the Learning Project).

---

## Directory Structure

```
index.html                                  # The page: its head, all the CSS in its order, the bar on top and the cards that come
privacy.html                                # The promise on data and AI, in both languages; needs no script to be read. Each foot leads to it (PrivacyLink in src/parts/page.jsx)
src/
  app.jsx                                   # The start: which screen an address shows
  routes.js, language.js                    # The addresses; LANG, and setLang, the one place that writes it
  back.js                                   # Where Back leads: the page of the handbook before this one, else the start page. Each pushState gives BEFORE
  screens/<Name>.jsx                        # The 30 screens, one file each
  parts/                                    # What the screens share: page.jsx (bar, drawer, frame), link.jsx (each tile or button that leads to an address: use Go, no button), library.jsx (filters, cards), ...
  lib/                                      # Keys and focus from ui/lib of apcanario/toolkit, by copy, with lock.json. Never edit; `python3 <toolkit>/ui/take.py --into src/lib` takes it again
  content/en, content/pt, content/both      # The content, one file for each part; both/: entries that hold the two languages, or none. index.js gives them their names
  pictures.js, pictures/<group>/<key>.jpg   # The 167 pictures, and the size of each one; a new picture needs both (tests/pictures.test.mjs)
  tokens.css                                # Built from design/tokens.json by `npm run tokens`; never edit by hand
  fonts/                                    # The faces, the two style sheets, icons.txt (the icons that the icon face holds)
vite.config.mjs                             # The build: dist/ (not in git), all that the deploy sends (tests/deploy.test.mjs has the list)
tools/faces.py                              # Takes the outlines that the page never asks for out of three faces: tests/front/outside/ -> src/fonts/
tools/sw.js, tools/way-back.js              # The worker for a visit with no network, and the one that takes it away
CLAUDE.md                                   # This file
design/                                     # tokens.json (the one source of CSS custom properties) and its report
tools/tokens.mjs, tests/, package.json      # Token build and check, undefined-name check; `npm ci`, then `npm test`
tests/front/, tools/archive_check.mjs       # The proof of the page (`npm run front`) with its record; are archive/ and sources/ the same as on the branch archive-2026-12-23
package-lock.json                           # The development packages of the tests
README.md                                   # Repo homepage
backlog/                                    # The queue, one file per item (docs/BACKLOG.md is made from it)
scripts/guard/, .agent/, .github/           # The shared pipeline of apcanario/toolkit
marketing/, docs/decisions/, design/README.md, .copier-answers.yml, .gitleaks.toml   # From the toolkit template
.gitignore

data/                                       # JSON libraries as imported; src/content/ holds newer texts (only karate-warmup.json is equal)
docs/                                       # Plans, prompts, blueprints
  PLAN.md                                   # Build plan with phase status
  PROMPTS.md                                # Prompts for remaining phases
  WAY_OF_WORKING.md                         # Workflow reference
  CHANGELOG.md                              # Every session and change, newest first (rule 6)
  start-here.html                           # Build tracker
  karate-app-blueprint-v3.html              # Sport Kumite drill/session data source

sources/                                    # Source materials — never modified. The three PDFs of others are not here: they are kept privately
  kept-privately.txt                        # What each of the three is, its edition and its sha256. Never put one back: the repo is public
  logo_peito_-_pa_ssaro.svg                 # AWIKP bird logo (black body + #FF1943 red)

images/                                     # Extracted source images (55 of the 72 are in the page)
  kata/                                     # Kata photos & diagrams
  kumite/                                   # Sanbon, Ohyo, Kihon Kumite photos
  weapons/                                  # Tanto Dori, Idori, Tachi Dori, Nage-Waza photos

portfolio/                                  # This project's case study, fetched daily by apcanario/portfolio (not part of the app)
  case.toml, case.md, notes.md, diagrams/, shots/

archive/                                    # Historical / legacy files
  html-versions/                            # Shipped handbook versions (karate-handbook-v{N}.html)
    prototypes/                             # Earliest HTML prototypes
  data/                                     # Old JSON exports, UI concepts
  misc/                                     # Old diagrams, tracker, duplicate assets
```

**Cleanup rule still applies:** After every prompt, no temporary files (scripts, rasterized pages, crops, `__pycache__/`) should remain in the root. Between a Phase A (image extraction) and Phase B (integration) prompt, named JPEGs may stay temporarily in the root — Phase B moves them to `src/pictures/`.

---

## File Roles

| File | Use For | Images? |
|------|---------|---------|
| `sources/WIKFhandboek.PDF` | Rasterize with `pdftoppm` for image extraction | ✅ Yes — the ONLY image source. Kept privately |
| `sources/WIKFhandboek__1_-english-translation.PDF` | Read for technique descriptions and text | ❌ No — plain text despite .PDF extension. NEVER rasterize. Kept privately |
| `design/tokens.json` | Every CSS custom property. Edit here, then `npm run tokens` and commit `src/tokens.css` with it | N/A |
| `index.html`, `src/` | The page. Surgical edits only. Prior versions: git, and `archive/html-versions/` up to v73 | N/A |
| `src/pictures/`, `src/pictures.js` | Each picture of the page as a file, and its width and height | ✅ Yes, as the page shows them |
| `sources/logo_peito_-_pa_ssaro.svg` | Inline SVG logo. Bird fill switches by theme; red circle #FF1943 constant | N/A |
| `docs/karate-app-blueprint-v3.html` | Sport Kumite drills (30) and sessions (3) data source | N/A |
| `sources/WKF_2026_Kumite_Competition_Rules.pdf` | WKF 2026 kumite rules — gesture illustrations pp.50-55 | ✅ Images. Kept privately |

## Content Authority

The three PDFs below are not in this repo. They are kept privately; `sources/kept-privately.txt` says what each one is, its edition and its sha256. A task that needs one stops and asks Pedro for it. Never commit one.

- **Primary source**: The existing content of the page (`src/content/`, and the labels in `src/screens/`)
- **History source of truth**: AWIKP website (wadoryu-portugal.com). WIKF founded 1989 (not 1991).
- **WKF Rules source**: `sources/WKF_2026_Kumite_Competition_Rules.pdf` (Version 2026.01)
- **Image source**: `sources/WIKFhandboek.PDF` only
- **Text enrichment**: `sources/WIKFhandboek__1_-english-translation.PDF`

## Lineage — Non-Negotiable

- Hironori Ōtsuka (Founder) → Tatsuo Suzuki (8th Dan Hanshi, WIKF Founder) → Jon Wicks (World Chief Instructor) AND Joaquim Gonçalves (7th Dan, AWIKP Technical Director)
- Wicks and Gonçalves are BOTH direct students of Suzuki. **Peers, not sequential.**
- Wicks is World Chief Instructor. That's the story. Nothing more about how that came to be.

## Language Rules

- Clean, technically accurate English for karate students
- Japanese terminology preserved with English translations
- No machine-translated Dutch or Portuguese in the output
- Proper nouns as-is (AWIKP, Associação, diacritics)

---

## Prerequisites

- `poppler-utils` (provides `pdftoppm`)
- Python 3 with `Pillow` (`pip install Pillow`)
- For work with a source PDF: the file itself, from Pedro (`sources/kept-privately.txt`)
- `npm ci`; `index.html` and `src/` (always the latest version)

## How Phases Work

1. **Prompt A — Image Extraction**: Rasterize → crop → optimize → save named JPEGs → delete rasterized pages and script.
2. **Prompt B — Integration**: put the JPEGs in `src/pictures/<group>/` and their sizes in `src/pictures.js` → patch the data → extract text from English PDF → bump version → delete the script.

Text-only phases (4C, 5) use a single prompt.

---

## Image Processing Rules

- Source: `sources/WIKFhandboek.PDF` only
- Rasterize: `pdftoppm` at 200 DPI
- Crop with Python/Pillow
- Optimize: max 750px wide, JPEG quality 72
- Put the file in `src/pictures/<group>/<key>.jpg` and its width and height in `src/pictures.js`; no picture as text
- Credit: WIKF Belgium Handbook
- **Delete all intermediate images when done**

---

## Design System — Phase 7 Updates

### Key Design Changes (Phase 7)
- **BORDER RADIUS: ZERO everywhere** — brutalist rectangular design, no rounded corners
- **Max content width: 1200px** — replaces old 700px cap
- **Animated topo background** — truly dynamic moving contour lines (requestAnimationFrame or multi-layer CSS at different speeds), 0.03-0.05 opacity. Living, breathing, not just a static SVG that drifts
- **Giant bird logo watermark** — bird SVG at **full viewport height (100vh)**, right-aligned, only right portion visible, 3-4% opacity, fixed position. Massive, immersive.
- **Hero logo 50% bigger** — commanding presence on homepage
- **Navbar**: Logo + "WADO RYU HANDBOOK" = home link. No home emoji.
- **← Back link** on every subpage below title/subtitle
- **Entry animations**: fadeSlideUp (200ms), staggered card reveals
- **Card hover**: translateY(-2px) + border-color shift
- **Site name**: WADO RYU HANDBOOK (was "Karate Handbook")

## Design System

### Fonts
- Body: `'DM Sans', system-ui, sans-serif`
- Mono: `'Space Mono', monospace`
- Base: 16px

### Colors — Backgrounds
| Token | Hex |
|-------|-----|
| Page bg | `#0a0a0c` |
| Card/surface | `#131316` |
| Card border | `#1e1e24` |
| Border active | `#2a2a32` |
| Code block bg | `#111114` |
| Table header bg | `#111114` |
| Selection | `rgba(255,107,107,0.25)` |

### Colors — Text
| Token | Hex |
|-------|-----|
| Primary | `#f0eeeb` |
| Secondary | `#c0bfbb` |
| Muted | `#b0aead` |
| Dim | `#666666` |
| Ghost | `#555555` |
| Subtle | `#44444d` |
| Faint | `#3a3a42` |
| Floor | `#33333b` |

### Colors — Accents
| Name | Hex |
|------|-----|
| Red (primary) | `#ff6b6b` |
| Orange | `#f4a261` |
| Teal | `#2a9d8f` |
| Blue | `#457b9d` |
| Purple | `#9b5de5` |
| Gold | `#e9c46a` |

### Belt Colors (AWIKP)
| Grade | Belt | Hex |
|-------|------|-----|
| 8th Kyu | Yellow | `#e9c46a` |
| 7th Kyu | Orange | `#f4a261` |
| 6th Kyu | Green | `#2a9d8f` |
| 5th Kyu | Blue | `#457b9d` |
| 4th Kyu | Red | `#ff6b6b` |
| 3rd–1st Kyu | Brown | `#a0522d` |
| Dan | White/Black | `#f0eeeb` |

### Design Rules
1. This palette and these fonts only. No Inter, Roboto, Arial, or system-only stacks.
2. Dark theme by default.
3. Red is default primary accent. Pick contextually from the six.
4. Monospace = Space Mono.
5. Min touch target: 44px. Mobile-first. Max content width: 700px.
6. Cards: `#131316` bg, `#1e1e24` border, 12–14px radius, 4px left accent border.
7. Top bars: sticky, frosted glass (`#0e0e10ee` + `backdrop-filter: blur(12px)`).
8. No grey/graphite as dominant accent.

---

## App Architecture (v12)

### Navigation
- Sticky navbar: ☰ hamburger + 🏠 home + "KARATE HANDBOOK"
- Slide-in left drawer
- Swipe-from-left-edge = browser back (`useSwipeBack` hook)
- No in-app back button
- Back (`src/back.js`): the word Back and the swipe go one page of the handbook back; with none before it (a new tab, a link, a bookmark) they go to `#/`. The back button of the browser is the browser's own; `hashchange` shows the page. A new `pushState` must give `BEFORE`, or Back goes to the start page from there

### Three-Tier Home
1. **Main Training** (red) — Sport Kumite, Wado-Ryu Drills + WIKF Syllabus + Exam Syllabus
2. **Strength & Mobility** (teal) — Coordination, Flexibility, Speed/Agility, Pillar Prep, Calisthenics, Strength & Power
3. **Supporting Exercises** (purple) — Kihon & Fundamentals, Keri Waza, Playful Kumite & Games, Programmes & Assessment

### Key JS Data Structures
- `EX` — 47 exercises in 2 categories (Sport Kumite, Wado-Ryū Drills); `KUMITE_DRILLS` 88, `STRENGTH_MOBILITY` 39 + 30, `WARMUP_DATA` 29 options
- `KATA` / `KATA_IMAGES` — Kata list + its pictures (`src/pictures.js`, as all the `..._IMAGES`)
- `KUMITE_FORMS` — `.sanbon`, `.ohyo`, `.kihon` sub-objects
- `WEAPONS_DATA` — Tanto Dori, Idori, Tachi Dori, Nage-Waza arrays
- `KIHON_SECTIONS` / `KIHON_IMAGES` — Kihon reference
- `HISTORY_PAGES` / `PRINCIPLES_PAGES` — Content page metadata
- `KYU_EXAMS` / `DAN_EXAMS` — Exam syllabus

To modify: find the declaration by string search, then inject/replace entries. Never reconstruct full structures.

---

## Phase Status Summary

| Phase | Status | Version |
|-------|--------|---------|
| 0 Architecture | ✅ | v9 |
| 1A Kihon Reference | ✅ | v10 |
| 1B Kata: Pinan Series | ✅ | v11 |
| 1C Kata: Advanced Batch 1 | ✅ | v12 |
| 1D Kata: Advanced Batch 2 | ✅ | v13 |
| 2A Sanbon Kumite | ✅ | v14 |
| P0 Browser back-button fix | ✅ | v15 |
| 2B Ohyo Kumite | ✅ | v16 |
| 2C Kihon Kumite 1–5 | ✅ | v17 |
| 2D Kihon Kumite 6–10 | ✅ | v18 |
| 2C/2D Kihon-5 & 10 images | ✅ | v19 |
| 3A Tanto Dori 1–10 | ✅ | v20 |
| 3B Idori & Tachi Dori | ✅ | v21 |
| 3C Nage-Waza | ✅ | v22 |
| 4A History & Lineage | ✅ | v23 |
| 4B Principles & Philosophy | ✅ | v24 |
| 4C Japanese Glossary | ✅ | v25 |
| 5 Polish | ✅ | v26 |
| 6 Visual Redesign | ✅ | v27-v31 |
| 7A Design Foundation + Content | 🔲 | v32 |
| 7B Layout Overhaul + Exam Polish | 🔲 | v33 |
| 7C WKF Competition Rules | 🔲 | v34 |
| 7D Global Polish | 🔲 | v35 |
| 8A Language Toggle + Design Polish | 🔲 | v37 |
| 8B Translate Exercises | 🔲 | v38 |
| 8C Translate Reference + Knowledge | 🔲 | v39 |
| 8D Translate Syllabus + WKF + Audit | ✅ | v39 |
| 9 Kata + Kumite Video Embeds | ✅ | v41 |
| 12 CSS Consolidation + WCAG | ✅ | v58-v60 |
| Blank search and category pages (`CM`) | ✅ | v74 |
| Cards with contraindications emptied the page | ✅ | v75 |
| TBD PWA + Android | 🔲 | TBD |

Full details in `PLAN.md`. Prompts in `PROMPTS.md`.

> **⚠️ Before starting 8D:** read the "⚠️ BEFORE 8D — State of the App After 8C" preamble at the top of the PROMPT 8D section in `PROMPTS.md`. It documents the translation framework (`tL()`/`LABELS_PT`, `_PT` data pattern, PT-as-default, EN/PT text toggle), the existing `_PT` constants, and four gotchas that will silently break the app if ignored (LANG in `useMemo` deps, no stray `)` on inline `const C` ternaries, silent in-browser Babel failures, never translate lookup/key fields).

## Added with the standard set (22 Dec 2026)

`AGENTS.md`, `.agent/`, `.claude/` and `docs/NEXT.md` are permanent files too: the cleanup rule and the directory structure above do not remove them. `CLAUDE.md` now only imports this file.
