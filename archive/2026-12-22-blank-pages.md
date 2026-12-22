# Blank search and category pages: repair (22 Dec 2026)

Branch `restructure/blank-pages`, from the head of pull request 7 (`e93685f`). It comes after pull request 7.

## The fault
- `#/search/<text>` with one result or more, and every `#/category/<name>`, drew a blank page: `ReferenceError: CM is not defined`. React has no error boundary here, so the whole app unmounts.
- Reached by: Enter in the search field of the menu; the tile "Karate Specific" on the Strength & Mobility page.
- Since: commit `9da30e6`, 22 May 2026, v51 ("Restructure home and replace Exercise Library with Strength & Mobility page"). Its message says it drops "the now-dead CM constant". `CM` was not dead: `CategoryView` and `SearchView` still read it. `getCatMeta` and `LibraryView` went in the same commit and had no other user.
- Archive: v47 is the last copy with `const CM=`; v57 is the first copy without it. So every version from v51 to v73 had the fault.

## Other names used and not defined
None. The new test (`tests/names.test.mjs`) reads all five inline scripts of the page as one program and reports two uses of `CM` (lines 4132 and 4153 before the repair) and nothing else. The browser sweep agrees: 292 views opened, 8 blank, all eight with `CM is not defined`.

## The repair (v74)
- `const CM` is back, above `CategoryView`, with the two categories that `EX` holds today. The values are those of the tiles that open them, not those of the old constant:

| Category | Icon | Colour | Source today | Old `CM` (v47) |
|---|---|---|---|---|
| Sport Kumite | `sports_mma` | `var(--accent-red)` | home tile "SPORT KUMITE" | 🥋, `#ff6b6b` |
| Wado-Ryū Drills | `exercise` | `var(--accent-blue)` | tile "Karate Specific" | 🔴, `#ff6b6b` |

- The old constant had 12 categories with emoji and dark-only hex colours; ten of them have no data now, and the red of "Wado-Ryū Drills" contradicts the blue tile. So no copy of it.
- The selected filter pill had `color+"18"` (hex with alpha) as its ground. With a `var()` colour that is not valid CSS, so it now takes the `-faint` token of the same accent (`--accent-blue-faint`, `--accent-red-faint`). Both exist in `tokens.css`, in both themes.
- Footer: v73 to v74 (6 places).
- Changed lines in `index.html`: 10 added, 8 removed. No token, no CSS rule, no data changed.

## Rulings
- Version 74: the screen changes (two pages draw again). Cost if wrong: none.
- The archive copy of the page before this repair is `archive/html-versions/karate-handbook-v73-tokens.html`, because `karate-handbook-v73.html` already holds the page before the token change (G4 kept the number) and the archive is never overwritten. Cost: two v73 files; the names say which.
- Icons are the Material Symbols names of the tiles, drawn with `MI`, as on every other page; no emoji. Cost if wrong: one line.
- The test uses TypeScript as the checker (one development package, no other package comes with it). It knows the scopes of JSX; a hand-made scan of names does not. Cost: `npm ci` before `npm test`, and the workflow removes `node_modules` before the upload, because the upload takes the whole folder.
- The test reads the code; it does not open a browser. CI has no browser step and the libraries come from a CDN. The browser sweep is in the archive and ran here by hand.

## Proof
`npm test`, before the repair (exit 1):
```
ok 1 - index.html: the scripts parse
not ok 2 - index.html: every name the scripts use is defined
    index.html: used and not defined: line 4132: CM; line 4153: CM
ok 3 - the root has a page and tokens.css
ok 4 - index.html links tokens.css in the head, before its own styles
ok 5 - index.html defines no custom property of its own
# pass 4
# fail 1
```
After the repair (exit 0): `# pass 5`, `# fail 0`, `tokens ok: tokens.css is design/tokens.json`.

Control of the test: a copy of the page with `<Nope/>`, `notThere(1)` and `{shortHand}` put into `SearchView` gives all three names with their line.

Browser sweep (`archive/2026-12-22-blank-pages-sweep.mjs`, Chromium, 375 px, EN and PT):
```
before detail routes found: 120
before views opened: 292 with an error or blank: 8
   en and pt: #/search/geri, #/category/Sport Kumite, #/category/Wado-Ryū Drills, #/category/Unknown
after detail routes found: 118
after views opened: 288 with an error or blank: 0
```
The count of detail routes comes from clicks on the list views and moved by two between the runs; the 26 fixed routes are the same in both.

Computed, `#/category/Wado-Ryū Drills`: title `rgb(77, 131, 165)` dark and `rgb(53, 98, 128)` light; selected pill ground `rgba(69, 123, 157, 0.12)` dark and `rgba(53, 98, 128, 0.1)` light.

Screenshots (375 px, 2x): `2026-12-22-blank-pages-before-search.jpg`, `-before-category.jpg` (both blank), `-after-search.jpg`, `-after-category-dark.jpg`, `-after-category-light.jpg`.

## Not verified
- A real phone, the live site, and the changed workflow in GitHub Actions.
- The fonts: Google Fonts and cdnjs are not reachable from the sandbox. The libraries came from npm at the same versions; the screenshots show the icon names as text and a fallback font.
- "Sport Kumite" as a category page has no tile; only a typed address reaches it.

## Seen, not changed
- An unknown category name (`#/category/Unknown`) draws an empty page with a red title, not an error.
- `archive/html-versions/karate-handbook-v73-tokens.html` links `tokens.css` beside it, and the archive folder has none: opened from the archive it has no colours. The same will be true of every later archive copy.
- The exercise counts on the tiles are text, not counted from `EX`.
