# Restructure G4: CSS custom properties from design/tokens.json (22 Dec 2026)

Toolkit: apcanario/toolkit at commit 5ca5644 (v0.23.0), `tokens/README.md`, "Adopt step 2".

## The recipe, line by line
| Line | Done here |
|---|---|
| 1 copy check.mjs | `tools/tokens.mjs`, byte copy |
| 2 package.json | new file: `tokens`, `test` |
| 3 build tokens.css | at the root, beside the page |
| 4 remove from old CSS, load before it | `<link href="tokens.css">` before the first `<style>` |
| 5 service worker, Android, package lists | the repo has none of them |
| 6 JS that reads a property | no JS reads one (`getPropertyValue`, `setProperty`: 0 hits) |
| 7 commit tokens.json with tokens.css | rule written in `docs/WAY_OF_WORKING.md` |
| 8 proof | below |

## Rulings
- Names: the leaf names and the tiers already in `design/tokens.json` stay. The dotted names in the report cannot be written in this file format, and a new leaf name changes the CSS name. Cost if wrong: a rename later.
- A value becomes a token only if it equals that token in every theme it can paint in. So dark-only literals in inline styles (`#131316`, `#f0eeeb`, the colours in the drill data) stay: they also paint in light, or the code appends an alpha suffix to them. Cost if wrong: they do not follow a token edit.
- Sizes: `text-*` for font size, `sp-*` for gap, margin and padding. A value that equals a token of the other family stays. Cost: a few more literals.
- `1px solid var(--border)` is `--surface-border`, also on dividers. Cost: a change of the card border moves the dividers too.
- No version bump: nothing on screen changes. The page before this change is `archive/html-versions/karate-handbook-v73.html`. Cost: two different files both say v73.
- `design/**` stays in `paths-ignore` (added by lane 2). The new test step reads `design/tokens.json`, but a change of it needs a new `tokens.css` to reach the site, and that starts a deploy. The site still publishes `/design/`, and now also `/tools/`, `/tests/` and `package.json`, because the upload takes the whole repo.

## Proof
`tokens/capture.mjs`, 33 states x dark and light = 66, at 375 and 1280 px = 132 captures per build. No checkbox, disabled control, dialog or offline page exists in the app.

For the capture only: the CDN libraries came from npm at the same versions (cdnjs is not reachable here), fonts from npm packages, the JSX was compiled once with the same Babel (equal for both builds), and Chromium rasterised in software.

Pass 1, the page as it is:
```
main / main   DIFFERENT, 45 of 264 files: 43 png (no channel more than 8 of 255 apart),
              2 txt (animation-duration 0.2s / 0s, the view transition class)
main / branch DIFFERENT, 50 of 264 files: 50 png (no channel more than 7 of 255 apart), 0 txt
              computed styles: 132 of 132 equal
main / --mut  132 of 132 txt and 132 of 132 png differ
              1 BODY: background-color:rgb(10, 13, 14) -> background-color:rgb(0, 0, 1)
```
Pass 2, animated background and blurs off in every build (the source of the pixel noise):
```
== diff qa qb      (main / main)
EQUAL, 264 files
== diff qa qnew    (main / branch)
DIFFERENT, 1 of 264 files
  375-light-hover.png: pixels differ
== diff qnew qmut  (branch / --mut control)
DIFFERENT, 264 of 264 files
  1280-dark-credits.txt: 1 BODY: background-color:rgb(10, 13, 14) -> background-color:rgb(0, 0, 1)
  ...
light-hover again, 3 runs of main and 3 of branch: all six png and txt byte-equal.
```

## Update of the published site
No service worker and no manifest, so there is no installed app. HTTP cache with `max-age=600`, as GitHub Pages sends:

| Step | User sees | Requests |
|---|---|---|
| old version, cold | normal | index.html |
| new deployed, open within 10 min, online or offline | the old page, normal | none |
| new deployed, reload | the new page, the same picture | index.html, tokens.css |
| new version warm, offline | normal | none |
| rolled back, open within 10 min | the new page from cache, normal | none |
| rolled back, reload | the old page, normal; it ignores tokens.css | index.html |
| new page, tokens.css does not load | **broken: no colours, no sizes; the title is unreadable** | 404 |

A copy of `index.html` alone (saved or sent as a file) now looks like the last row. Before this change one file was enough.

## Faults found, not changed
- **The search page and the category page are blank on `main` too:** `ReferenceError: CM is not defined` in `SearchView` and `CategoryView`. Enter in the menu search reaches the first one.
- `var(--text-floor)` is used and never defined.
- The search fields keep the dark gradient in the light theme.

## Values that stay hard-coded
The CSS blocks also have the list with line numbers in `design/tokens-report.md` (lines from before this change). Equal to a token and kept on purpose: `#131316`, `#f0eeeb`, `rgba(255,25,67,0.10)` and `rgba(255,25,67,0.25)` in inline styles, the colours in the drill data, `1rem` as a font size, and `1.1rem` / `1.3rem` / `0.85rem` as space. Counts below include the data colours.

### style blocks

Colours: `rgba(255,25,67,0.08)` ×3, `rgba(0,212,232,0.08)` ×3, `rgba(233,196,106,0.08)` ×3, `rgba(0,212,232,0.06)` ×2, `rgba(255,25,67,0.06)` ×2, `rgba(233,196,106,0.06)` ×2, `rgba(0,0,0,0.3)` ×2, `rgba(255,255,255,0.05)` ×2, `rgba(255,25,67,0.03)` ×2, `rgba(255,255,255,0.04)` ×2, `rgba(196,18,48,0.03)` ×2, `rgba(0,0,0,0.06)` ×2, `rgba(11,117,128,0.14)` ×2, `rgba(196,18,48,0.10)` ×2, `rgba(135,109,31,0.10)` ×2, `rgba(135,109,31,0.14)` ×2, `rgba(255,255,255,.08)` ×2, `rgba(255,25,67,.35)` ×2, `rgba(196,18,48,0.12)` ×1, `#f5f3ee` ×1, `rgba(0,0,0,0.10)` ×1, `#3a3a3a` ×1, `rgba(240,238,235,0.10)` ×1, `rgba(200,198,195,0.04)` ×1, `rgba(200,160,60,0.05)` ×1, `rgba(210,130,60,0.05)` ×1, `rgba(30,120,100,0.05)` ×1, `rgba(50,95,130,0.05)` ×1, `rgba(180,20,50,0.05)` ×1, `rgba(140,80,50,0.05)` ×1, `rgba(240,238,235,0.08)` ×1, `rgba(30,30,35,0.10)` ×1, `rgba(196,18,48,0.16)` ×1, `rgba(135,109,31,0.16)` ×1, `rgba(100,100,100,0.12)` ×1, `rgba(60,60,60,0.03)` ×1, `rgba(180,150,40,0.14)` ×1, `rgba(150,120,20,0.03)` ×1, `rgba(200,130,60,0.14)` ×1, `rgba(170,100,40,0.03)` ×1, `rgba(30,120,100,0.14)` ×1, `rgba(20,90,75,0.03)` ×1, `rgba(50,95,130,0.14)` ×1, `rgba(35,70,100,0.03)` ×1, `rgba(150,15,35,0.03)` ×1, `rgba(140,80,50,0.14)` ×1, `rgba(110,60,35,0.03)` ×1, `rgba(40,40,45,0.12)` ×1, `rgba(200,200,200,0.04)` ×1, `rgba(255,25,67,0.32)` ×1, `rgba(42,157,143,0.26)` ×1, `rgba(196,18,48,0.34)` ×1, `rgba(30,122,111,0.30)` ×1, `#dddcd8` ×1, `rgba(255,25,67,0.3)` ×1, `rgba(255,25,67,0.6)` ×1, `rgba(0,0,0,0.2)` ×1, `rgba(255,255,255,0.03)` ×1, `rgba(255,25,67,.09)` ×1

Sizes and times: `0.15s` ×14, `14px` ×9, `1px` ×7, `0.2s` ×5, `0.6rem` ×5, `0.4rem` ×5, `0.8rem` ×5, `2px` ×5, `12px` ×5, `.3s` ×5, `768px` ×5, `1.4rem` ×4, `1rem` ×4, `20px` ×4, `-2px` ×4, `16px` ×3, `3px` ×3, `4px` ×3, `32px` ×3, `600px` ×3, `.45s` ×3, `480px` ×3, `0.28s` ×3, `900px` ×3, `0.18s` ×3, `9s` ×2, `1.6rem` ×2, `1.2rem` ×2, `0.7rem` ×2, `54px` ×2, `52px` ×2, `0.35rem` ×2, `.7s` ×2, `-3px` ×2, `6px` ×2, `24px` ×2, `1024px` ×2, `.15s` ×2, `560px` ×2, `639px` ×2, `18px` ×2, `5px` ×1, `1.8rem` ×1, `0.25rem` ×1, `0.45rem` ×1, `0.9rem` ×1, `340px` ×1, `.2s` ×1, `680px` ×1, `1.25rem` ×1, `10px` ×1, `1.7rem` ×1, `3rem` ×1, `2.5rem` ×1, `3.5rem` ×1, `599px` ×1, `.4rem` ×1, `4rem` ×1, `7.5rem` ×1, `.9s` ×1, `.4s` ×1, `.5s` ×1, `.65s` ×1, `.18s` ×1, `.26s` ×1, `-6px` ×1, `960px` ×1, `1400px` ×1, `800px` ×1, `50px` ×1, `22s` ×1, `28s` ×1, `1100px` ×1, `980px` ×1, `0.2rem` ×1, `0.58rem` ×1, `0.18rem` ×1, `34px` ×1, `0.66rem` ×1, `640px` ×1, `40px` ×1, `8px` ×1, `0.02s` ×1, `0.04s` ×1, `0.06s` ×1, `0.08s` ×1, `0.10s` ×1, `0.12s` ×1, `0.14s` ×1, `0.16s` ×1, `0.20s` ×1, `.55rem` ×1, `44px` ×1, `18s` ×1, `25s` ×1, `.8s` ×1, `-4px` ×1, `5rem` ×1, `.1rem` ×1

### JSX

Colours: `rgba(0,0,0,0.7)` ×1

Sizes and times: `16px` ×2, `4px` ×1, `0.2s` ×1

### data scripts

Colours: `#ff6b6b` ×2, `#457b9d` ×2, `#2a9d8f` ×2, `#f4a261` ×1, `#9b5de5` ×1


