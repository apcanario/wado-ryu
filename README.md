# Wado-Ryū Handbook

A comprehensive Wado-Ryū karate training reference, built as a single web page for the students and instructors of **AWIKP** — Associação Wado Internacional Karate-do Portugal.

**Live site:** https://apcanario.github.io/wado-ryu/

> *"This is a labour of love. For the art of Wado Ryu. And for the people who helped nurture that love from day 1 until now."*

---

## What it is

A bilingual (English / Portuguese) field manual for the AWIKP curriculum and a wider Wado-Ryū knowledge base. It bundles, in one page:

- **47 exercises** in two groups (21 Sport Kumite, 26 Wado-Ryū drills). The search of the menu looks in these. The larger libraries are below.
- **Kata library** — Pinan series and the advanced kata (Naihanchi, Kushanku, Seishan, Chinto, Bassai, Jion, Jitte, Niseishi, Rohai, Wanshu), each with embedded photo sequences and embusen diagrams.
- **Kumite forms** — Sanbon Kumite, Ohyo Kumite, and Kihon Kumite 1–10 with full photo breakdowns.
- **Weapons defence** — Tanto Dori, Idori, Tachi Dori, and Funakoshi's nine Nage-Waza throws.
- **Sport Kumite** — 88 drills, 5 sessions, footwork / arms / kicks / tactics, all WKF-aligned.
- **WKF Kumite Competition Rules** — 2026 edition summaries (Articles 5, 7–12) with referee gesture illustrations.
- **Strength & Mobility** — 13 movement patterns × 3 exercises each, 10 body zones × 3 mobility exercises each, plus the RAMP-framework warmup library.
- **Japanese glossary** — 202 terms organised by domain (stances, tsuki, uchi, geri, uke, kumite, etiquette, counting, ranks).
- **History & lineage** — Ōtsuka, Suzuki, Wicks, Gonçalves, and the WIKF / AWIKP story.
- **AWIKP exam syllabus** — full Kyu (8th → 1st) and Dan grade requirements.

Everything is bilingual. Switch language at any time with the in-app toggle; all content, labels, and metadata flip.

---

## Why it exists

AWIKP students and instructors needed one trustworthy reference that pulls together what's normally scattered across PDFs, DVDs, websites, dojo notes, and oral tradition. The goal was a single document that:

1. Respects the lineage and doesn't sanitise the chain of teachers.
2. Works on any phone, in any dojo, with no install. After the first visit it opens with no data connection (see below).
3. Lives in two languages from the start, so Portuguese students aren't reading machine-translated English.
4. Stays editable and forkable by anyone in the community — no proprietary CMS, no database, no server.

---

## Lineage

> **Hironori Ōtsuka** (Founder of Wado-Ryū)
> → **Tatsuo Suzuki** (8th Dan Hanshi, WIKF Founder — *"our grandfather in karate"*)
> → **Jon Wicks** (WIKF World Chief Instructor) **and** **Joaquim Gonçalves** (7th Dan, AWIKP Technical Director)

Wicks and Gonçalves are both direct students of Suzuki — peers, not sequential. Suzuki spread Wado-Ryū across Europe from 1963 and founded the WIKF in 1989 to protect Master Ōtsuka's authentic teachings.

---

## How it was built

The handbook was developed iteratively in numbered versions (v7 → v75 today), pair-programmed between **Pedro Canário** (project owner, AWIKP karateka) and **Claude** (Anthropic), one phase at a time. Each phase landed a concrete chunk — a kata batch, a kumite form, a redesign, a translation pass — and then the version bumped. The full plan and the prompts that drove it live in [`docs/PLAN.md`](docs/PLAN.md) and [`docs/PROMPTS.md`](docs/PROMPTS.md).

### Tech, in one breath

- **One page, built by [Vite](https://vite.dev)** in a second: `index.html` (with all the CSS), `src/` (one file for each screen, one for each part of the content) go to `dist/`. No server, no backend. A second small page, `privacy.html`, holds the promise on data and AI; the foot of each page leads to it.
- **No other host is asked for anything but the films.** They are frames of YouTube on the kata and kumite pages.
- **Design values** come from [`design/tokens.json`](design/tokens.json). Edit it, run `npm run tokens`, commit it with `src/tokens.css`. `npm test` builds the site and fails on drift, on a name that a script uses and does not define or import, and on an icon that is not in the icon face (`npm ci` first); it runs before each deploy.
- **React 18.2.0** and **marked 12.0.1** from npm, in the one script of the page. Until 24 December 2026 they came from cdnjs, and Babel compiled the page on each visit, on the phone.
- **Faces** are files of the site: DM Sans and Space Mono (SIL Open Font License 1.1), and Material Symbols Rounded (Apache License 2.0) with only the icons of `src/fonts/icons.txt`. A new icon: put its name in that list, get the face again from Google Fonts with `icon_names=` and the list, put it in `tests/front/outside/`, and run `tools/faces.py`: it takes out the outlines that the page never asks for and puts the faces in `src/fonts/`. `npm test` fails while the list and `src/` differ.
- **Works with no network** after the first visit: a service worker (`tools/sw.js`) keeps the page and its files. It asks the network first for the page, so a new version comes at the next visit. The films need the network. To take the worker away: [`docs/plans/w2/way-back.md`](docs/plans/w2/way-back.md).
- **167 pictures as files** in `src/pictures/<group>/<key>.jpg`; `src/pictures.js` gives each one its address and its size, so nothing moves when it comes. The page shows a picture when a person gets near it. After the page is open, the worker gets all the others in the background, four at a time, for a visit with no network.
- **Hash-based router** with browser back-button support, swipe-from-edge back gesture, and `popstate` plumbing so every navigation path is reversible.
- **Bilingual at runtime** — a single `LANG` flag toggles between English and Portuguese; every component reads `EX_PT`, `LABELS_PT`, `_PT`-suffixed data when active.
- **Brutalist dark design** — rounded cards, animated contour-line background, AWIKP bird logo, DM Sans + Space Mono. Mobile-first, 44px minimum touch targets.
- **Hosted on GitHub Pages** — a merge to `main` builds `dist/`, and that folder is all that is deployed.

### How edits actually work

The two largest libraries in `src/content/both/` have 240 and 290 kB, so editors never read them in full. Every change is a targeted, scripted string search/replace against named anchors (e.g. find `const KUMITE_FORMS = ` → splice in new entry → bump version footer). The workflow rules are written down in [`docs/WAY_OF_WORKING.md`](docs/WAY_OF_WORKING.md) and [`CLAUDE.md`](CLAUDE.md).

---

## Repository layout

```
.
├── index.html                 The page: its head, all the CSS, the bar on top
├── privacy.html              The promise on data and AI, in both languages
├── src/
│   ├── app.jsx                The start: which screen an address shows
│   ├── routes.js, language.js The addresses; the language and its switch
│   ├── screens/               The 30 screens, one file each
│   ├── parts/                 What the screens share: the bar, the drawer, the cards, the filters
│   ├── content/               The content: en/, pt/, and both/ (entries that hold the two languages, or none)
│   ├── pictures.js            The address and the size of each picture
│   ├── pictures/              The 167 pictures, one folder for each group
│   ├── tokens.css             The design values, built from design/tokens.json
│   └── fonts/                 The faces, their style sheets, the list of the icons
├── tools/sw.js                The worker that keeps the page for a visit with no network (way-back.js takes it away)
├── vite.config.mjs            The build: dist/, the one folder that GitHub Pages serves (not in git)
│
├── CLAUDE.md                  Build instructions for AI-assisted editing
├── README.md                  You are here
├── .gitignore
│
├── data/                      JSON libraries as they were imported; src/content/ holds newer texts (only the warm-up file is equal)
│   ├── karate-warmup.json                          RAMP warmup framework
│   ├── kumite-drills-library-bilingual.json        Sport kumite drills (v1)
│   ├── kumite-drills-library-v1.2-bilingual.json   Sport kumite drills (v1.2, 88 drills)
│   ├── sport-kumite-sessions-v2.json               5 sport kumite sessions
│   └── strength-mobility-library-bilingual.json    Strength + mobility libraries
│
├── docs/                      Plans, prompts, blueprints, build tracker
│   ├── PLAN.md                Phase-by-phase build plan with status
│   ├── PROMPTS.md             The prompts used to build each phase
│   ├── WAY_OF_WORKING.md      Workflow rules (cleanup, no-full-reads, etc.)
│   ├── start-here.html        Visual build tracker
│   └── karate-app-blueprint-v3.html
│
├── sources/                   Primary source materials — never modified
│   ├── kept-privately.txt                           The three PDFs of others, kept privately: what each is, edition, sha256
│   └── logo_peito_-_pa_ssaro.svg                    AWIKP bird logo
│
├── images/                    Extracted source photos (55 of the 72 are in the page, byte for byte)
│   ├── kata/                  Pinan + advanced kata diagrams
│   ├── kumite/                Sanbon, Ohyo, Kihon Kumite sequences
│   └── weapons/               Tanto Dori, Idori, Tachi Dori, Nage-Waza
│
└── archive/                   Historical / legacy files
    ├── html-versions/         Old handbook versions v7–v73 (not each number)
    │   └── prototypes/        Earliest concept HTML
    ├── data/                  Old JSON exports and UI concepts
    └── misc/                  Old diagrams, trackers, duplicate assets
```

The app is `index.html` and `src/`. Everything else exists either to source content into it (`data/`, `sources/`, `images/`) or to preserve the project's history and reasoning (`docs/`, `archive/`).

---

## Running it locally

Node 22 or newer. Once: `npm ci`. Then:

```bash
npm run dev                  # the page while you change it, on http://localhost:5173
npm run build                # dist/, as the deploy sends it
npm run preview              # serves dist/ on http://localhost:4173, with the worker
npm test                     # the build and the fast checks, some seconds
npm run front                # the proof that the page looks and acts the same, minutes
```

`npm run dev` has no worker. `dist/index.html` does not open from the disk: a browser takes scripts of this kind from a server only.

---

## Acknowledgements

This project stands on the work of many. The full credits page is inside the app (`#/credits`), but the heart of it:

**Cornerstones** — *Joaquim Gonçalves · Elisabete Silva · Pedro Roby · Vicente Quintas.*
Stalwarts of what Wado-Ryū is, was, and will continue to be — as a martial art and as a way of creating better human beings.

**Training partners** — *Rodrigo Pereira · Vasco Teixeira · Guilherme Gonçalves · Leonor Gonçalves.*
Karatekas who every day try to improve themselves and their passion for the art. Their passion deeply influenced this project.

**Sport kumite & strength** — *Pedro Gomes*, Performance Coach and founder of **NKS (Núcleo Karate Sangalhos)**, 3rd Dan AWIKP, Grau 1 Treinador de Desporto, Coordinator of the Sunlive Karate Academy, author of *O Treinador de Competição — Desafios e Leis* (FNKP). The session design and the strength & conditioning content are his. The sport-kumite drills are a collection that Pedro Canário gathered from multiple coaches, Pedro Gomes and himself included.

**Content sources**

| Source | Used for |
|---|---|
| **WIKF Belgium Handbook** — Stan Weckx, 2020 | Technique descriptions and most illustrations: kihon, kumite forms, weapons-defence sequences |
| **wadokarate.hu** — Rostas Bros. Pictures | Pinan series and advanced kata photo sequences |
| **Gichin Funakoshi — *Karate-dō Kyōhan*** | Historical illustrations of the nine Nage-Waza, the Lost Throws of Funakoshi |
| **AWIKP** | Association history, syllabus, lineage |
| **WIKF Dan Grade Syllabus** 2024–2026 | Dan-grade examination requirements |
| **WKF Kumite Competition Rules** v2026.01 | Articles 5 + 7–12 summaries, referee gestures and flag signals |
| **Charlie Fairhead** — WIKF European & World Kata Champion | Kata demonstrations |
| **Tatsuo Suzuki Sensei** — *Budo Attitude* DVD | Kumite form and kata demonstrations |
| **Hiroji Fukazawa Sensei** | Jion kata demonstration |

**About AWIKP**
Associação Wado Internacional Karate-do Portugal — founded on **15 February 1996 in Braga** by Sensei Ricardo Sobral, Sensei João Silva, Sensei Pedro Roby, Sensei Vicente Quintas, Sensei Elisabete Silva, Manuel Gonçalves, Eurico Vasques, Maria do Sameiro Nogueira, and Sensei Joaquim Gonçalves. Over thirty years, the association's mission has extended beyond producing karate practitioners — it aims to develop people of character, guided by the values of their Masters: respect, courtesy, honour, humility, self-control, courage, perseverance, and loyalty.

AWIKP operates across three pillars: traditional karate (Wado-Ryū, Shotokan, Gojū-Ryū, Shūkōkai, Shitō-Ryū), competition, and recreational practice. Website: [wadoryu-portugal.com](https://wadoryu-portugal.com).

**Project**
Created and curated by **Pedro Canário**, built collaboratively with **Claude** (Anthropic) across 75 numbered versions.

---

## Use and licence

This handbook is reproduced for **educational, non-commercial use by AWIKP dojo students and the wider Wado-Ryū community**, with thanks to the original authors, photographers, and instructors named above. If you are one of the source rightsholders and would like a credit corrected or content removed, please open an issue.

Contributions, corrections, and translations from fellow karatekas are very welcome.

*Osu.*
