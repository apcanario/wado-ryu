# Plan: the handbook on the shared parts (row W5)

**Done, 25 December 2026**, all six slices, with every point of part 6. The drawer is live for all; Pedro tried it on his phone first. How each step went is in `docs/CHANGELOG.md`. Left for later: board items 16 (tiles as links) and 17 (the time of the check), the films (part 3), and the six notes for the toolkit (`toolkit.md`).

24 December 2026. The library is `ui/lib` of apcanario/toolkit. Only its **behaviour** comes in: keys, focus, what a screen reader hears. Its looks stay out, and `look/` is never taken.
Counted in the built page, Portuguese, dark, phone: the 149 real addresses of `tests/front/addresses.txt`, each page at rest. A fresh reader attacked the first version and changed it in nine places (part 7).

## 1. What moves onto the library: two pieces
| Piece | Where | How many | Part | What changes for a person |
|---|---|---|---|---|
| Filter pills | the three libraries, a category, the glossary | 75 in 10 rows | `choice`, `data-many`, `data-controlled` | Keys: arrows, Home and End go along a row. Screen reader: which pill is on, and the name of the row that stands over it. Eye, finger: nothing |
| The drawer | `NavDrawer`, on every address | 1 | `sheet`, on a native `dialog` | Keys: Escape closes it, Tab stays in it, the focus comes back to Menu; today none of the three. Screen reader: the page behind is quiet. Finger: the back button of Android closes it; today it changes the page behind and the drawer stays |

## 2. What is repaired in its place, with native means
The library has a part for some of these, and it would add nothing: in an app that draws its own state, `disclosure` only passes the tap on.

| Piece | How many | Repair | What changes for a person |
|---|---|---|---|
| Closed filter panel | 3 | `inert` while it is closed | Keys: today Tab goes through 46 pills that nobody sees. After: past them |
| Buttons that fold: kihon 145, a category 47, filters 3, the sign of the search 2, each search result. Not "see all drills": its words change, and they say it | 197 and the results | `aria-expanded` | Screen reader: open or closed |
| Tags in the head of a drill card | 434 | `aria-pressed` | Screen reader: which tag is on |
| **Cards that fold, a `div` with a click**: drills 88, strength 39, mobility 30 and its box of injuries, warm-up 29, sessions 5 and their 30 drills | 222 | The sign ⌄ is a native button with `aria-expanded`, named by the title of the card. The `div` and its tap stay | **Keys: they can be opened at all; today they cannot.** Eye: the ring of the buttons, with Tab alone. Finger: nothing |
| **Rows of an exam that lead on, a `div` with a click** | 165 | `role="button"`, `tabindex`, Enter and Space. The `div` stays, so its text can still be marked | **Keys: they can be reached; today they cannot.** Eye: the ring, with Tab alone |

## 3. What does not move, because nothing is won
- **Tiles and other buttons that lead on** (153): native buttons; `card`, `row` and `link` have no code. As real links they would open in a new tab, and a long press would show the menu of the browser. That is a change of the page and no matter of the library: a board item.
- **The bar on top and the word Back**: native buttons with 44 px. `switch` fits the mode only with other words. The instrument `language` weighs 15 kB and sets the language of the page for a screen reader; board item 13 does that in one line.
- **The four search fields**: `search` has a visible label and a button to empty it. The handbook has neither, so Escape alone would be left of the part. A screen reader takes the waiting words as their name; two of them are English in Portuguese (D).
- **"Clear all", the small ✕, the chosen tag with its ✕**: native buttons. A ✕ has no name of use: part 6.
- **Pictures** (167), **films** (60 frames), **swipe from the edge**, **line of the scroll**, **cards that come**: no part, or no gain. `film` shows a still picture until a tap and asks nothing of YouTube before it. That is a gain (45 pages) and it is seen: later, with a picture for Pedro.
- **Slider, tabs, toast, pager, form**: the page has none.
- `glossary`, `facets`, `filter-rail`, `picture-dictionary`, `ladder`: they write their own rows and need their own layout, 11 to 19 kB each. A new page, not a move.

## 4. How the build takes the parts
- `python3 <toolkit>/ui/take.py choice --into src/lib`, from a clone, at a commit of its `main`. `src/lib/lock.json` has the commit and a sha256 for each file. No package, no host, no step in the build. `tests/library.test.mjs` compares each file with the lock.
- `src/app.jsx` calls `mount(document)` one time, in a `try`, after the first drawing.
- **A tap never goes through the library.** Each pill keeps its own `onClick`; the library moves the focus alone. So a phone on which `mount` fails has the page of today.
- `lib.css` is not linked: its rules are for things that the page does not have, or would be seen (it stops the scroll behind a sheet, so on a desk the bar of the scroll goes).
- **Weight**, built as the page is (ES2015, small), after gzip: `core` and `choice` 2.7 kB, with `sheet` 3.7 kB. The script is 412 kB now: 0.9 % more at most. Slice 1 as built: 1.9 kB more, 413.6 kB. No new file and no new request: the worker and the visit with no network stay as they are.
- **Speed.** `mount` watches the page. A change of filter over 88 cards, six times slower, 40 times each, half of them under: 191 ms before slice 1, 183 ms with it; the page is there after 2.29 and 2.32 s. No difference that one can call one.

## 5. The slices, one pull request each
| | What | Named differences | Needs Pedro |
|---|---|---|---|
| 1 | The library comes in: `choice` on the rows of pills. The filter button says open or closed, the closed panel is `inert` | attributes. Keys: an arrow on a pill moves the focus and not the page; Tab goes past a closed panel | no: no look and no word |
| 2 | `aria-expanded` on the other buttons that fold, `aria-pressed` on the tags | attributes | no |
| 3 | The sign ⌄ of the 222 cards is a button | `span` to `button`; the ring with Tab | **A** |
| 4 | The 165 rows of the exams | attributes; the ring with Tab | **A** |
| 5 | The drawer on `sheet`, first at the address `?try=drawer` alone, until Pedro has tried it on his phone | `div` to `dialog`; keys, focus, back button | **B, C, G** |
| 6 | Names for fields, signs and rows; the ring of the fields | words, and one look | **D, E, F** |

Slices 3 and 4 go out in one pull request: one yes, one set of cases.

**The proof.** The record is one hash for each look, so one new attribute makes it red. `tests/front/named.mjs` comes with slice 1: it draws the old commit and the new one, compares value by value, and each difference that is not in a short list of the slice is red. Only then the record is made again. New cases press the keys and read the states; planted faults take them away.

**Traps, from the reader.** `inert={true}` does nothing in React 18: write `inert=""`. In a `dialog` the browser gives the focus to the first field, and a phone opens its keyboard: the dialog itself takes it, with the attribute `autofocus`. `::backdrop` adds 10 % black: transparent. React must not draw `open`; `showModal()` and `close()` in a layout effect. A second Escape cannot be refused, so the app hears `close`. `:modal` is younger than `dialog`: with one of the two missing, the drawer of today stays. Three cases look for `div` in the drawer and in the lists.

**Why `data-many` for the pills.** In the three libraries a tap on the pill that is on lets go of it. A radio cannot do that. Pressed buttons are what the page has, so what a screen reader says is true. The glossary and the category have no such second tap; they get the same kind, so all pills are heard alike. The two rows with no words over them (glossary, category) get no name before D.

## 6. The list for Pedro
Nothing of this is done before his yes. **Pedro said yes to all of it, A to G, on 24 December 2026.** He tries the drawer on his phone before it comes to all.
- **A.** What one reaches with the Tab key has the ring that each button has, in the colour of the page (red, teal or gold): round the sign ⌄ of a card, and round a whole exam row. A finger never sees it. Picture: `2026-12-24-ring-point-a.png`; it shows one ring in the wrong colour, the one of the card in dark mode (blue, and the page has teal). `2026-12-24-ring-point-a-true-colours.png` is right.
- **B.** The drawer has the name "Menu" for a screen reader, the word that its button has.
- **C.** On Android the back button closes an open drawer and stays on the page.
- **D.** Words, each one a proposal. The first two are seen, the others are only heard.

| Where | Today, in both languages | English | Portuguese |
|---|---|---|---|
| Glossary, the field | Search Japanese or English... | stays | Pesquisar em japonês ou português… |
| A category, the field | Filter... | stays | Filtrar… |
| Glossary, the sign that opens the field | tune (the name of the icon) | Search the glossary | Pesquisar no glossário |
| A category, the same sign | tune | Filter the exercises | Filtrar os exercícios |
| The small ✕ at a filter that is on | ✕ | Remove filter: Attack | Retirar filtro: Ataque |
| The chosen tag with its ✕ | Entry ✕ | Remove tag: Entry | Retirar etiqueta: Entrada |
| The row of pills of the glossary | nothing | Groups of words | Grupos de palavras |
| The row of pills of a category | nothing | Groups of exercises | Grupos de exercícios |
| The button of the mode | Toggle light or dark theme | stays | Mudar entre modo claro e escuro |
| The name of the site on top | Home | stays | Início |

- **E.** The names of the icons are heard today ("home Início", "tune Filtros"). They would be quiet.
- **F.** A field shows no ring when a person is in it. A ring there is seen by all, also after a tap. Picture: `2026-12-24-ring-point-f.png`.
- **G.** The thin red line of the scroll lies over the open drawer today. It would lie under it.

## 7. What the fresh reader changed
`disclosure` is out. A tap does not go through the library any more: that was the one risk of the first version, and the plan had made it. Cards keep their `div`: as `details` they were black in light mode, and a tap on the open text of a session drill did not close it. Exam rows keep theirs, for the marking of text. The traps of `inert` and `dialog`. The line of the scroll. The head of the drawer and the chosen tag were missing. Slice 3 was two. A tool for the named differences.

## 8. The one risk
The drawer (slice 5). It is on every address, and a `dialog` changes focus, keyboard and the back button on real phones, which no test here has. So it is the last slice with code, it keeps the drawer of today as the way back for an older browser, and Pedro tries it on his phone first.
