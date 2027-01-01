# Changelog

Every session and every change to this repo, newest first: date, what was done, decided, rejected and why, models that ran (CLAUDE.md rule 6). History before 6 Dec 2026 is in the git log and docs/PLAN.md.

## 1 Jan 2027 · The records brought up to the truth

Order: Pedro, 1 January 2027: close or join the items that are built, double or overtaken, by a pull request. One agent, records only: no page, text, picture or test changed.

- Closed as built, each read in the code: items 03, 04 and 06. Put right: 05, 07, 08 and 13. New: item 22, one kata with two names and grades that differ.
- The phase table of `AGENTS.md` and the two lists "What's Pending" of `docs/PLAN.md` say what is built. `docs/NEXT.md` no longer asks for a merge that is done.
- Out of the questions in `docs/NEXT.md`: the line "A phone, in my hand" of `portfolio/case.toml`. No page of the portfolio shows it since 31 December 2026; the file is as it was.
- Found, not changed: `AGENTS.md` orders zero border radius, and the page has rounded cards (item 05).
- Not checked: a browser, a phone, the tests.

## 30 Dec 2026 · The Minto Pyramid Principle (row MP-1)

MP-1 · 2026-12-30 · 13:36 to 13:41 UTC · 5 min

`AGENTS.md` has one rule more: all text for Pedro follows the Minto Pyramid Principle.

## 28 Dec 2026 · The README gives no right to fork, and the privacy page names the YouTube players (row PV-10.2, board item 21)

Asked by the conductor session. The question was: `privacy.html` says "All rights reserved" and the README said "forkable by anyone in the community"; which one holds? Pedro's answer, 28 December 2026: the reservation holds, and the line goes out. Models: not named here, by a rule of this run.

- Point 4 of "Why it exists" is out of `README.md`: "Stays editable and forkable by anyone in the community — no proprietary CMS, no database, no server." It was the last point, so no other number changed.
- The part "Use and licence" of the README is as it was.
- Board item 21 is closed. It went from the inbox to ready by Pedro's answer, then to done.
- This row stands on the branch of row PV-10 and holds all of it. Its pull request replaces the one of PV-10.

- **Found:** each sentence of the privacy page, both languages, was read against the site with its 60 YouTube frames. One was not true: it said of the whole site that there are no ads, analytics or tracking, and the frames are players of www.youtube.com. On three kata pages at 390 px the browser asked YouTube when the page opened, with no scroll and no tap. What YouTube stores was not measured: it was not reachable from the test.
- **New words in `privacy.html`,** Pedro's yes to exactly these, 28 December 2026:
  - "There is no account, and I use no ads, analytics or tracking." / "Não há conta, e eu não uso anúncios, ferramentas de análise nem rastreio." They replace the sentence that was not true.
  - A new paragraph at the end of "What the host sees" / "O que o alojamento vê": "The films are YouTube players. When you open a page with films, YouTube gets the address of your connection and may store data. I don't get it." / "Os filmes são leitores do YouTube. Quando abres uma página com filmes, o YouTube recebe o endereço da tua ligação e pode guardar dados. Eu não os recebo."
- No other word of the page, no player and no look changed. The date on the page stays 27 December 2026. `tests/privacy.test.mjs` holds the new words. Pictures: `archive/2026-12-28-privacy-*.jpg`.
- No sentence more was found untrue. The promises for the future, and what GitHub and YouTube do, cannot be proved from the code.

PV-10.2 · 2026-12-28 · 08:19 to 08:41 UTC · 22 min (8 min of work, a wait for Pedro's words between)

## 27 Dec 2026 · The promise on data and AI (row PV-10)

Asked by the conductor session. Pedro, 27 December 2026: "add the privacy promise to the sites too". Models: not named here, by a rule of this run.

- New page `privacy.html`, in the look of the site, in both languages and both modes. The English words are Pedro's, word for word. The Portuguese words were a draft; Pedro said yes to them as they stand (28 December 2026, UTC).
- The foot of each page has one line more that leads there. Six files hold a foot, not two: a test found the other four.
- `<meta name="tdm-reservation" content="1">` stands in the head of both pages.
- **Found: 60 YouTube frames** (30 on the kata pages, 30 on the kumite forms). They are the only thing that the pages ask of another host, and only when a person gets near one.
- **The frames stay as they were.** The first version of this row made them links. Pedro, 27 December 2026: "Fix it and keep all video embeds as they were". His promise is that he as the developer does not track; a film that a person plays may. The two screens are byte for byte those of before.
- Rejected by Pedro: links in place of the frames (picture: `archive/2026-12-27-privacy-films-390.jpg`). A frame that loads after a tap was begun and dropped for the same reason.
- Found nothing else: no account, no form, no analytics, no script or face of another host. The host is GitHub Pages. The page keeps the language and the mode on the phone and sends them nowhere.
- The worker keeps `privacy.html` too and gives it when there is no network. It asks the network first, and waits four seconds at most. A new version never takes the page from the store of the old one: a fresh reader found that the first try did, and an old date would have stayed on phones.
- A page that the browser kept for the way back loads again when the language or the mode changed on `privacy.html`. The same reader found it. Proved one time in the full Chromium; the small browser of the tests keeps no page, so the case there sends the event itself.
- Tests: `tests/privacy.test.mjs` (the words, the mark, each foot, no part of another host), five new cases and seven planted faults in `tests/front/`. The test of the deploy is as before.
- Changed in the proof, with reason: the presses write down a link that leaves the page and do not follow it; the new cases go there. The case of the tiles counts the links to an address of the handbook. The store of the worker has 12 files and not 11.
- The title of `privacy.html` is flat in light mode, with no red run of colour as on the other pages: Pedro asked for flat.
- The case of the 30 drills under the sessions pressed the last control of the page. That is the link in the foot now, so the case leaves it out; its 30 drills are read as before.
- The record of the proof is made again: all 960 looks changed, because each page has the new line. In the texts of the 320 addresses only the line differs. The same 167 pictures.
- The version stays v75: no other text changed.
- Board item 21 is new: README and "All rights reserved" do not say the same about the use of the work.

PV-10 · 2026-12-27 · 20:57 to 22:33 UTC · 96 min

## 25 Dec 2026 · The three PDFs of others are kept privately (row WADO-PDF)

Asked by the conductor session of Pedro's restructure run. Pedro's answer to "Do other people's karate PDFs stay in your public code?": "Move them to a private place". Models: not named here, by a rule of this run.

- Done: the handbook of WIKF Belgium, its English translation and the WKF kumite rules are out of `sources/` (36.9 MB). They were copied to a private place first; the conductor compared each sha256 after the copy.
- `sources/kept-privately.txt` says what each file is, its maker, its edition and its sha256. `AGENTS.md`, `README.md`, `docs/PLAN.md`, `docs/PROMPTS.md` and `docs/WAY_OF_WORKING.md` point to it.
- `tools/archive_check.mjs` names the three as moved and stays SAFE. It takes a file as moved only when the sha256 of the list is the one of the file on the archive branch; any other lost file is still NOT SAFE.
- The site did not change: `dist/` has the same bytes before and after. The version stays v75.
- **What git still holds:** the history of `main`, the branch `archive-2026-12-23` and the old work branches keep all three files, so they can still be downloaded from this public repo. No history was changed.
- Not moved, two questions for Pedro: the 72 pictures of `images/` (board item 19), and two old pages with the exercises of another coach (board item 20).
- The site still shows pictures and some text from these sources, with credits.

## 25 Dec 2026 · Back leads to the start page when no page of the handbook is before it (row WADO-BACK, board item 18)

Asked by the conductor session of Pedro's restructure run. Pedro's answer to item 18: "home". Models: not named here, by a rule of this run.

- In a tab that begins at an address (a new tab, a link, a bookmark) the word Back leads to the start page, in the language of the page. The swipe from the left edge does the same; it goes through the same code now (`src/back.js`). These two are the only Back controls of the page.
- With a page of the handbook before it, Back is as it was, also after a reload.
- **One thing more is different:** a person who comes from another site in the same tab went back to that site with the word Back. Now it leads to the start page, because no page of the handbook is before it. The back button of the browser still goes to the other site.
- How: each step in the history says if a page of the handbook is before it. Rejected: `history.length`, which counts pages of other sites too.
- The way to the start page is one more step in the history, so the back button of the browser returns to the page.
- Proof: a new case in Portuguese and English (a new tab, a swipe, a reload, another site before it, a tile, a typed address) and four planted faults. The case was red with the old code. These four, and two old ones beside them, were found; the other planted faults were not run again. The looks of all addresses are equal to the record. In the record only the new case and the commit are new.
- One old planted fault named the line that changed; its text follows.
- No text and no look of the handbook changed, so the version stays v75.

Not tested: a real phone, Safari, Firefox.

## 25 Dec 2026 · Tiles are links, the page says its language, the tests see inline properties (row W7, board items 02, 16 and a part of 13)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

**Item 02.** `npm test` read the custom properties of `<style>` blocks alone. Now it reads each script, style sheet and text of the page too: a style of a part, `setProperty`, `registerProperty`, `cssText`, a `style` attribute, a name that is put together. 22 forms are in the test. Four faults planted in the real files, one at a time: `npm test` was green with each before, and is red with each now. No such property was in the page.

**Item 16.** The 153 tiles and buttons in the page that lead to another address are links with that address (`src/parts/link.jsx`).
- What a person can do now: open one in a new tab or window (middle button, Ctrl, Cmd or Shift and a click), and get the menu of the browser for a link. A screen reader says link.
- What stays: a plain click, a finger and Enter change the view in the page, with one step in the history, and back goes on as before.
- **One thing is different on a keyboard:** Space opens a button, but no link. On a tile it moves the page down now, as on each link of the web. Enter opens it.
- The look: 1,920 looks of all 160 addresses beside the old page, value by value (`tests/front/named.mjs`, list in `docs/plans/w7/named.json`). Five kinds of difference, each with a name, and none is a place, a size, a colour or a word.
- Not links, on purpose: the rows of the exams (165; as links their text could not be marked), the bar on top, the word Back and the drawer. The item counted the 153 without them.
- Two new cases. One presses each of the 153 and compares the place with the address of the link. One opens new tabs, the menu, and goes back. The browser of the tests loses about 1 of 20 new tabs, also on an empty page with one plain link (7 of 144), so the case makes a click again when the page let it through.

**Item 13, its first half.** The page says `lang="pt"` or `lang="en"`, as it is shown: from the first drawing, and with each change of the language. Looked at before and after, as the item asks, with a Japanese face on the machine: six pages with Japanese signs, the same pixels. Left: a control that leads to the 21 exercises of `#/category/Sport+Kumite`. That is a new control, so it is not done here.

The record of the proof is made again. Eleven new planted faults; 155 of 155 found.

The check on GitHub with the two halves, three runs in a row: the slowest part 199, 218 and 176 s, the whole check 238, 258 and 225 s. That is what board item 17 asked for (under 5 minutes, three times), with no old case and no planted fault taken away, so it is closed.

A fresh reader looked at it before the pull request. Repaired after that:
- A hand that slid 6 px while it clicked dragged the link away, and nothing opened. A link of ours cannot be dragged now, so such a click opens the tile as before. A case and a planted fault hold it.
- One rule of the light mode was written in a way (`:is()`) that an older browser drops as a whole: cards would be black there. It is plain now.
- Five more forms of a custom property, and three false alarms.
- With the forced colours of a system (high contrast) the words of a tile have the colour that the system gives to links. Seen, and left: it is right for a link.
- Not done, a new board item (18): the word Back does nothing in a tab that begins at an address. It was so for each link in a message; now a tile in a new tab meets it too.

Not tested: a long press on a real phone (the browser of the tests has no menu for it), Safari, Firefox, a person with a screen reader.

## 25 Dec 2026 · Three colour names in one group

Models: not named here, by a rule of this run.

- `design/tokens.json`: `belt-white`, `belt-red-ink` and `neutral-gray` stood in "primitive" in the dark set and in "semantic" in the light set. The token tools of the toolkit refuse that, so the portfolio lost its page of this design system. They stand in "primitive" in both now.
- No colour changes: `src/tokens.css` has the same blocks, names and values, three lines stand higher. A new test finds a name in two groups; it is red on the old file.

## 25 Dec 2026 · The part `cases` of the check in two halves (board item 17)

Pedro said yes to these lines. Models: not named here, by a rule of this run.

- `.agent/gate.toml`: `cases-page` and `cases-net` in place of `cases`, with their seconds. The same 69 cases, each in one half.
- Not measured on GitHub yet: a change of this file alone starts no test. The next pull request that changes the site shows the minutes; item 17 stays open until three are under 5.

## 25 Dec 2026 · The check of a pull request in less time, and a lighter first visit (row W6, board item 17)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- The part `cases` on GitHub, set-up and all: 425 s before (355 to 455 over some days); now 248, 321, 283 and 351 s in four runs. The machines there differ by a third and more. So the limit of 5 minutes is met in two of four: item 17 stays open. On one quiet machine here: 343 s before, 248 s now.
- What closes it is a split in two halves, 124 and 125 s here: two lines in `.agent/gate.toml`, a guarded file. They are in item 17, tried in a copy, not applied.
- 142 of 142 planted faults found, and two new ones.
- The same 69 cases, the same record, less work for the machine. Each version of the site is built one time in a run; the cases built it again and again, and each build stopped all else.
- A long case runs in shares, side by side. The longest begin first.
- The cases of contrast and lines go through all addresses with one page, as the looks do, and not with a new visitor for each address.
- A picture for a measurement is packed for speed; its pixels are the same. 9,846 texts measured in the old way and in the new one: all but two have the same contrast to the last digit, those two differ by 0.1 at most and are over 5:1.
- Cases that look at colours, names, keys and filters run in a browser with no worker, so nothing fetches 167 pictures beside them. All others have it, but "pictures: the place", which never had.
- In the case that opens each address with the network cut, the page for a comparison has no worker: each of its files comes from the network, so a wrong byte in the store can not be on both sides. It is one page for each pair of language and mode, where it was one for each address.
- The cases that wait for the worker run six at a time and not three: they wait, the machine does not work. No wait and no limit is shorter.
- A fresh reader found one thing that this had made weaker: a press that empties a shared page left nothing to measure on the addresses after it, and the case said "none". Now it stops with the address. Two new planted faults.
- The second run on GitHub was red, and right: the case of the picture that a person waits for had half a second of room between its fixed waits. The server holds that picture now until the case lets it go. And a line that four shares wrote, each with another past, is written by one.
- The cases can run as two halves, `cases-page` (46) and `cases-net` (23): `tests/front/front.mjs` knows the names. The gate does not use them yet.
- Tried and left: fewer cases at one time (249 s against 235 s).

**A lighter first visit.** Measured with `tests/front`'s browser on a line of 1.6 Mbit/s with 150 ms, processor four times slower, seven visits, two rounds, before and after in turns.
- The icon face held the outlines of each form and weight, and the page asks for one. DM Sans held the weights under 400, and the page asks for none. `tools/faces.py` takes those out: 132.6 kB become 51.3 kB. The start page goes from 662 to 567 kB in all; the signs are there after 3.1 s in place of 3.8 s, all letters after 3.3 s in place of 3.8 s. On the library of drills: 662 to 581 kB, signs after 3.5 s in place of 4.05 s. The first words come at the same time as before (2.6 s and 3.0 s).
- Not one pixel is another one: the looks are equal to the old record, and 2,527 outlines are the same numbers. Two ways to do it were not exact and are left: the instancer of fontTools rounds what it keeps (113 looks with 1 to 74 other pixels), and a box that is calculated again moves a letter (33 looks).
- Tried and left: a preload of the faces. All is there 0.5 s earlier, and the first words come 0.7 s later.
- What is largest now: the script, 416 kB packed, with both languages in it. One language alone would save about 120 kB; that is a step of its own (`docs/plans/2026-12-23-refactor.md`, trap 4).

## 25 Dec 2026 · The new drawer is the drawer of all (row W5, the last step)

Asked by the conductor session of Pedro's restructure run. The plan: `docs/plans/w5/README.md`. Models: not named here, by a rule of this run.

- Pedro tried it on his phone at `?try=drawer` and said "Yes, all good, advance" on 25 December 2026. The switch is gone.
- Escape and the back button of Android close the drawer, Tab stays in it, the focus comes back to Menu, and the page behind is quiet for a screen reader. The picture is the same.
- A browser with no modal dialog keeps the drawer of before. A case takes the dialog away from the browser and runs all that the old drawer did.
- Repaired, a fault of the trial: after a search with the Enter key the drawer could open again by itself. It shut while the key was still down, the focus went back to Menu, and the rest of the same press met Menu. An old case found it when the switch went; the new case ran with less motion, where it does not happen.
- Five planted faults.
- Repaired in the proof: a case that stopped in the same way on the page of the record was forgiven, so a browser that died was green. It is red now.
- The record of the proof is made again: no look at rest, no text and no picture changed; the open drawer did, in the 64 presses of Menu. Two old cases say what the drawer does now with Escape and Tab.
- Not tested: a person with a screen reader, a real phone, Safari, Firefox.

## 25 Dec 2026 · Row W5, slice 6: names for a screen reader, the ring of the fields, two fading lines

Asked by the conductor session of Pedro's restructure run. The plan: `docs/plans/w5/README.md`. Models: not named here, by a rule of this run.

- Pedro said yes to all of it on 24 December 2026, to the words one by one (`docs/plans/w5/README.md`, part 6).
- Done, seen: a search field has the ring of the buttons while a person is in it, also after a tap. In Portuguese the glossary says "Pesquisar em japonês ou português…" and a category "Filtrar…"; both were English. In light mode two lines that fade out are no longer dark.
- Done, heard: names in the language of the page for the signs that open those two fields, for the two rows of pills with no words over them, for each small ✕, for the button of the mode, and "Início" for the name of the site. The names of the icons are quiet.
- A new case reads the browser's own tree of names on one address of each kind, in both languages: no icon by its name, no control with no name. Four planted faults.
- Found and closed: slice 3 had taken the place of one planted fault away, so it tested nothing. It fits again, and `tests/plants.test.mjs` looks in 0.3 seconds if each of the 141 fits.
- The record of the proof is made again: all 960 looks changed, because each page has icons that are quiet now. In the texts only the words of the plan changed. No picture changed.
- Not tested: a person with a screen reader, a real phone, Safari, Firefox.

## 25 Dec 2026 · Row W5, slice 5: a new drawer to try, switched off for all

Asked by the conductor session of Pedro's restructure run. The plan: `docs/plans/w5/README.md`. Models: not named here, by a rule of this run.

- Done: the drawer on the part `sheet` of the library, on a native `dialog`. Escape and the back button of Android close it, Tab stays in it, the focus comes back to Menu, the page behind is quiet for a screen reader, and it has the name "Menu". It draws the same picture, but for the line of the scroll, which lies under it.
- It comes only at the address `?try=drawer`. Pedro said yes to its points B, C and G on 24 December 2026, and he tries it on his phone before he decides about all.
- Decided: a browser with no modal dialog keeps the drawer of today. The panel takes the focus, not the search field: else a phone would open its keyboard.
- `src/lib` holds one more file of the library, `sheet.js`, at the same commit.
- A new case and four planted faults; one of them is that the new drawer comes to all. Not in any test: the back button of Android.
- The record of the proof is made again: one case more, and no look, text, picture or old case changed.
- Not tested: a person with a screen reader, a real phone, Safari, Firefox.

## 25 Dec 2026 · Row W5, slices 3 and 4: a key reaches the cards and the rows of the exams

Asked by the conductor session of Pedro's restructure run. The plan: `docs/plans/w5/README.md`. Models: not named here, by a rule of this run.

- Done: the 222 cards that fold can be reached with Tab and opened with Enter and Space, and so can the 165 rows of the exams that lead on. No key reached any of them until today.
- The sign ⌄ of a card is a native button that looks as the sign did (`src/parts/fold.jsx`), named by the title of its card. It has no click of its own: the card keeps its tap. A row stays a `div` with the role of a button, so that its text can still be marked.
- Pedro said yes on 24 December 2026 to the ring round the sign and round a row, in the colour of the page, with the Tab key alone.
- Done, light mode: the pink corner of all cards has the paler red (`--accent-red-faint`, 8 % in place of 12 %). Small texts of an open session card stood at 4.40 to 4.48. Pedro said yes on 25 December 2026, from a picture.
- Decided: no `details`. As one the card was black in light mode, and a tap on the open text of a session drill no longer closed it.
- Two new cases, four planted faults. Three old cases pressed "the first button of a card" for a tag; that is the sign now, so they ask for a button that can be on or off. Their lines are as before.
- The record of the proof is made again: 155 of 960 looks changed, by those attributes and the paler corner. No text and no picture; the box of the injuries has its own words a second time, as the name of its button.
- Not tested: a person with a screen reader, a real phone, Safari, Firefox.

## 25 Dec 2026 · Row W5, slice 2: what folds says if it is open, a tag says if it is on

Asked by the conductor session of Pedro's restructure run. The plan: `docs/plans/w5/README.md`. Models: not named here, by a rule of this run.

- Done: `aria-expanded` on the buttons that fold: 145 techniques of the kihon, 47 exercises of a category, each result of a search, the sign of the search in the glossary and in a category. `aria-pressed` on the 434 tags of the drills. A screen reader hears it; nothing else changes.
- Decided: native attributes. The part `disclosure` of the library would only pass the tap on.
- Decided: "see all drills" gets no such word, because its text changes and says it.
- A new case presses one control of each kind and compares what is said with what the page does. Two planted faults.
- The record of the proof is made again: 106 of 960 looks changed, by those attributes, and the search page in light mode by its paler corner. No text and no picture.
- Not tested: a person with a screen reader, a real phone, Safari, Firefox.
- Repaired in the proof: the case `keys` was red one time on the machine of GitHub, with nothing wrong in the page. With other pages beside it the browser of the tests can lose the scroll of a key for good: an empty page does it too, in 1 run of 4 with ten pages at a time. Alone it did it in 0 of 28 runs on a busy machine. The case runs alone now, and it waits until the page has moved and stands still, not for 400 ms. What it expects is the same.

## 25 Dec 2026 · A short waiting word on a wide screen

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- Corrected: the entry about the search fields of 24 December says "4.5 or more". It was measured on a phone. On a wide screen the short word "Filter..." of a category stood at 4.45 on the pink corner of the light field.
- Done: that corner has the paler red of the page (`--accent-red-faint`, 8 % in place of 12 %), in the four fields and in light mode alone. The lowest value is 4.75 now, measured on three screens in both languages.
- Done: the cases `contrast: the fields` look at a wide screen too, in English.
- Found, not changed, because one sees it: in light mode 4 to 9 small texts of an open session card stand at 4.40 to 4.48 on the same corner. Of 3,935 texts on 12 pages with things open, only those. Pedro said yes to the same paler corner for all cards (`docs/plans/w5/2026-12-25-corner-of-the-cards.png`); it comes with the next slice.

## 24 Dec 2026 · Two leftovers of dark mode (board item 15)

Asked by the conductor session of Pedro's restructure run. Pedro said yes to both points on 24 December 2026. Models: not named here, by a rule of this run.

- Done, dark mode: the words that wait in the four search fields have the muted text colour (`#8a9097`). They had the grey of the browser, 4.0 to 4.1 to 1; now 4.5 or more. No text of the page is under the limit now by the measure of the proof, the fields too.
- Done, light mode: three thin lines are no longer nearly black. The edge of the filter button and the edge of the small words for muscles have `--border-active`; the line in an open card of the warm-up and in the box of the injuries has `--border`.
- Dark mode keeps its lines: their colours there are not those of the two names, so the change is for light mode alone.
- Done: a new case, `lines: none is nearly black in light mode`, red on the page before. Three planted faults.
- Found, not changed: two lines that fade out keep `#2a2a32` too, the one in an open card of the libraries and the one beside a heading of the start page. Pedro said yes to them later the same evening; they come with slice 6 of row W5.
- The record of the proof is made again, for these colours alone: 24 of 960 looks.

## 24 Dec 2026 · The plan for the shared parts, and the first one: the filters (row W5, slice 1)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run; one fresh reader attacked the plan.

- Done: the plan, `docs/plans/w5/README.md`: each control of the page, how often it is there, and what the library `ui/lib` of apcanario/toolkit gives it. Two pieces move onto the library: the rows of pills and the drawer. Four are repaired with native means. The rest stays, because nothing is won. Six slices, and a list of seven points for Pedro.
- Done, slice 1: `src/lib` holds two files of the library, by copy, with a lock (`81103dd`). The arrow keys, Home and End go along a row of pills (75 pills in 10 rows). A screen reader hears which pill is on, in the three libraries the words that stand over the row, and if the filter panel is open.
- Done: the Tab key goes past a closed filter panel. It went through 46 pills that nobody sees.
- Not changed: what one sees, what a finger does, any text. The library gets no tap: each pill keeps its own click, so a page on which the library does not start has all its filters. A case holds that.
- Decided: pressed buttons and no radios, because a second tap on a pill lets go of it. The style sheet of the library is not linked.
- Decided, after the fresh reader: `disclosure` stays out. In a page that draws its own state it only passes the tap on. The first version of the plan sent each tap through the library, which was its one risk; that is gone.
- Done: `tests/front/named.mjs` draws two commits side by side and wants a name for each kind of difference (`docs/plans/w5/slice-1.json`). `tests/library.test.mjs` holds the lock. Two new cases, four planted faults.
- Measured: 1.9 kB more on the wire (413.6 kB). A change of filter over 88 cards, six times slower: 191 ms before, 183 ms now.
- For the toolkit: six notes in `docs/plans/w5/toolkit.md`.
- The record of the proof is made again, for the named attributes alone.
- Not tested: a person with a screen reader, a real phone, Safari, Firefox.

## 24 Dec 2026 · The search fields in light mode

Reported by Pedro from his phone, with a picture, on 24 December 2026: the search field in the drawer was nearly black in light mode. Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- Done: the four search fields (the drawer, the search page, the glossary, a category) have the light ground of a card in light mode, and the words that wait in them have the muted text colour. Before: 1.0 to 1.9 to 1; now 4.5 or more. Dark mode did not change.
- The cause: a style in the page has the ground of dark mode, and one rule of the CSS replaces it in light mode. The rule named `div` and `button`, not `input`. It is old: the page of 23 May 2026 has it already, and the copies v58 to v73. The colours of the same day (pull request 26) did not bring it.
- Looked for in light mode on one address of each kind, at rest, with things opened, and with the drawer: no other ground has the fault. Also looked at: a phone in dark mode with the page in light, and a change of the mode while the drawer is open.
- Why the proof was green: it reads the text of the page, and what stands in a field is no text of the page. The flat measure does not see a gradient. The drawer and two of the fields come only after a press.
- Done: four new cases, `contrast: the fields`, look into each field, empty and with words, on the real pixels. On the page before this repair they are red. Two planted faults.
- Found by them, not changed, because dark mode stays as it is: the words that wait in a field are 4.0 to 4.1 in dark mode. The record says so in words. With three kinds of dark lines in light mode this is board item 15, for Pedro.
- The record of the proof is made again, for the ground of the fields and their waiting words in light mode alone. 8 of 960 looks changed. Two old cases, `contrast: dark`, name the waiting words of the search page now; they said "none" before, because they did not look into a field.
- Picture: `docs/plans/w5/2026-12-24-fields-before-after.png`.

## 24 Dec 2026 · The last weak texts, and a white belt that is white (board item 12)

Asked by the conductor session of Pedro's restructure run. Pedro said yes to all three points on 24 December 2026. Models: not named here, by a rule of this run.

- Done: four texts and signs can be read, each with a colour that the page has already. The number on the filter button has the ground colour of the page (5.08 dark, 5.54 light; 3.31 and 2.88 before). The grey of the warm-up is the muted text colour in light (4.56; 3.13). The chosen filter of the Wado-Ryū drills keeps its blue on the ground of a card in dark (4.55; 4.39). The signs of the syllabus take the text colour; they had none, so the browser made them black.
- Done: seven colours one small step stronger, everywhere, with a yes of Pedro on the same day. The flat grounds were at 4.5 before, but the coloured glow of a tile or a card was not measured: 586 of 20,084 texts stood at 3.9 to 4.5 on it. Light: `#746f6a` to `#696560`, `#726d67` to `#706b66`, `#856b1f` to `#7a621d`, `#9f5b1b` to `#945519`, `#1d776d` to `#1b6e65`. Dark: `#4e85a7` to `#5189ad`, `#b96a45` to `#bc6c46`. The ratios of the first point are those before this step.
- Done: the proof measures the contrast on the real pixels too, in six new cases: both modes, phone and wide screen, and the start page while its coloured clouds move.
- Done, found by them, with a yes of Pedro on the same day (board item 14), light mode only: the back link on the pages of the history and the principles is `#7a621d`, not `#876d1f` (4.42 before). The line under the title of the start page is `#1a1a1a`, not `#4a4a4a` (down to 4.10 on a wide screen and 4.16 on a phone before, while the clouds move; 8.06 or more now). The other pages with that gold back link get it too, because the link has one colour (weapons, among others). The gold of the titles, the glow and the scroll bar stays `#876d1f`; the line under the link and the ring of the focus follow the link.
- By the measure of the proof no text is under the limit now, in dark and in light.
- Done: the white belt on the page of the exams is white in light mode, with a thin edge. It was black there.
- Done: the list of known weak texts in the proof is empty and gone, so each text under the limit is red now.
- Done: `[outcome].next` of `portfolio/case.toml`, in words that Pedro approved.
- Rejected: the picture of the page at rest as the measure for the start page; on a phone it hid the fault.
- Not measured: a hover, the letters of a title that are filled with a gradient, a real screen, Safari, Firefox.
- The record of the proof is made again from the commit of the colours: 456 of 960 looks changed, compared value by value with the live page, in these colours alone. No text, no size, no picture changed. Two new planted faults.

## 24 Dec 2026 · A second search shows its own results (board item 10)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- Done: a second search from the drawer shows its own word and results. So does the word of the address again, after another word was typed in the page. Before, the address changed and nothing else.
- Done, the same cause: a card that is open in one section of the kihon, or in one category, is no longer open in the next one, and a chosen filter does not stay.
- The cause: three screens hold something of their own and get an address too (`SearchView`, `CategoryView`, `KihonSectionView`). `src/app.jsx` gives each visit a number, and these screens take it as their key.
- Found in the proof, and repaired for these cases: a line that is not as in the record was forgiven when the page of the record says the same, so an old fault could never be red. Cases with no measured look do not get that excuse.
- Board item 09 (a card that empties the page) is closed since v75. The question was if the same cause is in other screens: 897 cards were opened in both languages, none empties the page and none gives an error. One field of the content has two forms, the items of the exams, and its screen shows both.
- Left of item 10, now board item 13: the page says that it is English while it is in Portuguese; no control leads to one category.
- No text and no look changed; the record of the looks is as it was. Three new planted faults, each one found.

## 24 Dec 2026 · Belt and drill colours that can be read (board item 11)

Asked by the conductor session of Pedro's restructure run. Pedro approved the colours from a picture, old beside new ("Handbook colors approved", 24 December 2026). Models: not named here, by a rule of this run.

- Done: numbers, grades, levels and headings in a belt or drill colour take the readable colour of the same hue that the page has already. Light: red `#c41230`, orange `#9f5b1b`, green `#1d776d`, blue `#356280`, purple `#7b42c0`. Dark: blue `#4e85a7`, brown `#b96a45`. It was 1.9 to 4.2 to 1; it is 4.5 or more.
- Done: the words beside the belts can be read in light mode (1.3 before).
- The brown grade in light mode is darker too (`#7a4428`, it was readable before): the kata list of the picture shows it, the table of the picture does not name it.
- Four colours of the page moved one small step for this, everywhere: green and gold in light, blue and brown in dark. The stripes of the belts did not change, but for the green and the gold one.
- Done: the front proof measures the contrast of each text on each look and after each pressed control: 4.5:1, and 3:1 for large text, icons and arrows. A text under it is red.
- Found, not changed, because Pedro approved exact colours: four states are still under the limit (board item 12; named one by one in `KNOWN` in `tests/front/page.js`). The number on the filter button (3.31 dark, 2.88 light); the grey of the warm-up on the page of the sessions, light (3.13); a chosen filter of the Wado-Ryū drills, dark (4.39); a black sign on one button of the syllabus, dark (1.08).
- Found, not changed: in light mode the page draws the white belt black. Pedro has not decided.
- Not measured: a gradient behind a text or in its letters, a hover, a real screen.
- The record of the proof is made again: 272 of 960 looks changed, compared value by value, in these colours alone. No text, no size, no picture changed.

## 24 Dec 2026 · The content and the screens are files (step 4 of the refactor)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- Done: `src/data.js` and the texts of `src/app.jsx` are 52 files in `src/content/` (`en/`, `pt/`, `both/`). A script took each one out by the syntax tree and compared its value with the old one. Seven texts that stood inside the screens are files too.
- Done: `src/app.jsx` holds the start of the page alone (8 kB, 380 kB before). 30 screens are one file each, one commit each, with the proof of its addresses after each one. What they share is in `src/parts/`, `src/language.js` and `src/routes.js`.
- Done: 33 tests `typeof X!=='undefined'` are gone. With a lost import they made the page quietly English. `npm test` finds a lost import, and forbids a new test of this kind.
- Done: six parts that nothing used are gone (`accentFaint`, `accentGlow`, `PlaceholderBadge`, `SKSessionCard`, `SKBlock`, `BIRD_BODY`), and the constant `T`. The type checker found them, not a search for the name.
- Done: the tests take the list of the source files from the folder (`tests/source.mjs`), so a new file is looked at by itself.
- Decided: `src/content/both/` for constants that hold the two languages in each entry. Texts end in `.txt`, because the gate runs no test for a change of a `.md`. Both languages are loaded at the start, as before.
- Decided: the field `key` of a referee sign is `picture` now. The secret scan took two names of signs for keys (the known false alarm, in a new file), and the ignore list is a guarded file.
- Proof: all six parts `EQUAL` with the old record: 960 looks, 2,070 controls, 47 cases. Each of the 92 parts of the old file is in one new file, byte for byte. 15 planted faults follow the new files, and each one is found.
- Done after that, in commits of their own, with words that Pedro approved (24 December 2026): the credits page says that part of the sport-kumite drills comes from multiple coaches, thanks "six people", and has "à sua paixão"; 47 words of its Portuguese have their accents again, and no other letter changed (a second reader compared all 532 words). Three sentences of `portfolio/case.toml` are true again. The record of the proof is made again for these texts alone.
- Measured: the script is 412 kB on the wire, 407 kB before.
- Not changed: the pictures, the worker, `portfolio/case.md`. The version stays v75: the footer is a text that nobody asked to change.

## 24 Dec 2026 · The pictures are files (step 3 of the refactor, row W3)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run; one fresh reader tried to break the first visit, the update and the visit with no network.

- Done: a script took the 167 pictures out of `src/data.js` and `src/app.jsx` into `src/pictures/<group>/<key>.jpg`, by the list of step 0 (`docs/plans/w0/pictures.txt`): the same bytes. `tests/pictures.test.mjs` holds that, and the size of each one.
- Done: `src/pictures.js` gives each picture its address, width and height; the page keeps the place free, so nothing moves when it comes. Each picture has a `key`: without it the page showed the picture of the last kata until the next one came.
- Done: the worker takes the pictures after it is at work, four at a time, with a low priority. They have one store for all versions. One that fails does not stop the others; a full phone, an answer 429, a hotel page and twelve failures in a row do, until the next visit. A new version may take their room, and the pictures of the version before stay for a tab that is still open.
- Done: README says that the sport-kumite drills are a collection from multiple coaches (Pedro's words, 24 December 2026). The credit of the named coach stays.
- Found by the proof, and repaired: with a picture in its place at once, cards below it came with a motion that they never had (39 looks on a phone, 56 on wide screens). A new picture counts as nothing there when the page decides that.
- Found by the fresh reader, and repaired, each with a case or a test: a word in the worker that is newer than ES2019 (an older phone would keep the worker of step 2, and its old site, for ever); a picture that broke off stayed broken after the network was back, and the worker did not go on; the worker took the line from the picture that a person waits for (9.9 s in place of 2.1 s on a slow line); a stalled question of the worker held the same picture of the page for 20 seconds; an open tab lost the pictures that a new version does not have; one picture with wrong bytes stopped the others.
- Found by the proof, explained and repaired: a visit that never gets its page. It is the hang that step 2 could not explain, and step 2 has it live. Chromium can leave a new worker waiting although the one before is done; the next visit then goes to the old worker, and Chromium ends that one in the middle of its answer. Now the new worker says `skipWaiting` again some times, and the old one leaves each request to the browser while a new one waits. Measured on a busy machine: a fast second load after an update hung 6 times in 138 before, 0 times in 180 after; a new worker stayed in the waiting state 7 times in about 280 changes before, 0 times in 660 after. The first update, from the worker of step 2, has the first half of the repair alone.
- Done, on the word of Pedro that the conductor gave: four pairs of colours under 4.5:1 are repaired, in a commit of their own. The text of the chip of a tag is `--bg` (5.08 dark, 5.54 light; it was 3.31 and 2.88), light orange is `#9f5b1b` (4.51; 4.20), dark purple is `#9b5ee5` (4.53; 4.49). `tests/contrast.test.mjs` holds all pairs, and finds a pair that a style names and the list does not.
- The record of the looks is made again, for these colours alone. Before that the whole proof was `EQUAL` with the old record. Then each look was compared value by value: 134 of 960 changed, and in them only the two colours, from their old value to the new one.
- Found, not repaired: as the browser draws the page, texts in the literal colours of the belts and drills, and some on a tint, are under 4.5:1, most of them in light (board item 11). No pair of the list names them.
- The proof: `width`, `height` and the form that the browser takes from them are left out of the look, on an `<img>` alone; the record of the looks did not change. New cases: `pictures: the place`, and five about the pictures and the network. New lines, by plan, in the cases of the network. Seven planted faults of the pictures are written new, eighteen more came.
- Decided: the version stays v75, because no text of the site changes, and two shades and one chip are no new version. The credits page of the site still says that the drills are of one coach: a text of the site is a row of its own.
- Rejected: a store for the pictures of each version (each update would copy 7.4 MB); the pictures in the install of the worker (a person who closes the page in the first minute would have no page with no network); an address made with `import.meta` (an older phone gets an empty page).
- Measured (gzip): what the first visit needs is 0.63 MB, 7.7 MB before. The pictures, 7.4 MB, come after it. The script is 1.4 MB, 11.2 MB before; on the wire 0.41 MB, 7.5 MB before.
- Not changed: `archive/`, `sources/`, `images/`, `data/`, the branch `archive-2026-12-23`, `portfolio/case.toml` and `case.md`.

## 24 Dec 2026 · The approved texts of the case study (row WADO-CASE)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- Done: `portfolio/case.toml` and `portfolio/case.md` are the files of `docs/plans/pf9b/wado-ryu/` in `apcanario/portfolio` (row PF9b), byte for byte, with five corrections that Pedro approved on 24 December 2026: `[role].stack`, `[outcome].next`, the call "One page, and nothing to run.", the check "Rules that cannot be broken", and one word of `case.md` ("is" to "was").
- Done: `portfolio/proposed/facts-allow.txt`, the lines that the fact gate needs when this folder gets its ledger. `portfolio/facts-allow.txt` is Pedro's own list and is not written.
- Done: item 07 of the board and `docs/NEXT.md` no longer send the reader to old words of the case.
- Checked: the portfolio's `tools/check.py` on a copy of the folder: 0 errors, 2 warnings (`[outcome].learned` has 51 words for a limit of 50; there is no ledger). With the ledger of the branch `restructure/PF2` and the proposed lines: 0 errors. The portfolio site builds with the folder. The live site opens again after a reload with no network (Chromium).
- Found, not changed, because the texts are Pedro's: the check "Contrast" says WCAG AA in dark and light; `design/tokens-report.md` has 4 of 86 colour checks under 4.5:1, and version 72 was about the light theme only. The check "A phone, in my hand" says that every phase was tested on a phone; no document shows each test, and the search and category pages were blank from version 51 to version 73.
- Rejected: the ledger of pull request 10 in this change. It was made before the build existed and before these texts.

## 24 Dec 2026 · The page is built, and opens with no network (step 2 of the refactor, row W2)

Asked by the conductor session of Pedro's restructure run. Pedro said yes to the build step in `deploy.yml` on 24 December 2026. Models: not named here, by a rule of this run; one fresh reader tried to break the update path.

- Done: Vite 8.4.5 builds `index.html`, `src/app.jsx` and `src/data.js` to `dist/`. No line of the content or of the screens changed; they got imports and exports. The CSS stays in the page, in its order. React 18.2.0 and marked 12.0.1 come from npm; Babel is gone from the page.
- Done: the faces are files of the site, with the style sheets of Google as they were. The icon face holds 43 icons (77 kB, 5.4 MB before). No request leaves the site but the films.
- Done: `tools/sw.js`, a worker that keeps the page and its files. The page comes from the network first. A version takes over only when its store can open the page, and each file is checked against its hash.
- Done: the way back, `tools/way-back.js` with `docs/plans/w2/way-back.md`. Its commands ran on a clone with a merge; its effect is a case of the proof.
- Done: `deploy.yml` builds the site and sends `dist`. `tokens.css` stays at its address for one more version.
- Done: tests for a name that is not imported, a `typeof X` that is false by accident, the list of the icons, the bytes of the faces, the `-webkit-` lines, the files of `dist/`, the list of the worker. The proof has 14 new cases (`tests/front/offline.mjs`, and `faces`) and 24 new planted faults; one old plant broke the syntax in place of a word, and is repaired.
- Found by the proof: a reload in the middle of a page stayed at its place with the build; with v75 it goes to the top. The old behaviour is kept, by one line in the head.
- Found by the fresh reader, and repaired, each with a case: an empty page when the new page came and its script did not; a page that never answers held the visit; a face that never ends held the worker and the way back; a version that was taken back could come again; a full phone kept half a version; the answers 403 and 429 came in place of the page; a store that fails emptied the page; a page or a script that broke off or stood still in the middle gave an empty page.
- Found by the gate in the first run of this pull request, and repaired: a download that stood still in the worker held the same script for the page, also when the network was good again; and the page tried again one time only, not one time for each visit.
- Found: the new cases of the proof were unsteady while 8 of them ran at one time, and one run of the gate hung. They run after the others now, three at a time, and a case with no end in five minutes is red with its name. Eight rounds after that: equal. The step that hung is not proved.
- The secret scan of `gate` takes two names of referee gestures in `src/app.jsx` for keys, because their line is in a new file. One line in `.gitleaksignore` names that finding, on Pedro's yes. `.agent/gate.toml` knows `src/` and the build file; two lines of `.agent/profile.toml` say what is true now.
- Not repaired: another site on the same host can delete the stores; the next visit with a network fills them again.
- Record: 960 looks, 2,070 presses and 24 of the 27 old cases have the same lines. Three cases of the network have new lines, by plan; the pull request has each one.
- Decided: the version stays v75, because no text of the site changes. No copy goes to `archive/html-versions/`; rule 4 of `AGENTS.md` says now that git holds the versions. The worker waits 4 seconds for the page when it has a stored one.
- Rejected: the worker of the template (network first for each file, one failure stops all, and it deletes the stores `shell-` of other sites on the same host); CSS as a file of its own (Vite changes its order); a smaller CSS (it can drop `-webkit-` lines).
- Measured (gzip): the first visit is 7.7 MB, 13.7 MB before. A second visit asks for the page and gets the answer "not changed".
- Not changed: `archive/`, `sources/`, `images/`, `data/`, the branch `archive-2026-12-23`, `portfolio/case.toml` and `case.md`.

## 24 Dec 2026 · The deploy sends the app only (step 1 of the refactor, row W1)

Asked by the conductor session of Pedro's restructure run; Pedro said yes to a deploy of the site folder only. Models: not named here, by a rule of this run.

- Done: `index.html` and `tokens.css` are in `site/`, moved with `git mv`, not one byte changed (v75 stays). `deploy.yml` sends `site` in place of the whole folder: 2 files, 11.2 MB, where it sent 217 files, 383 MB.
- Done: the tools and tests follow the move: `package.json` (the two token commands name `site/tokens.css`), `tests/front/`, `tests/page.test.mjs`, `tests/names.test.mjs`, `tools/archive_check.mjs`; README, AGENTS and `docs/WAY_OF_WORKING.md` name the new place.
- Done: `tests/names.test.mjs` has a case that says there is a page: with none it had no case, and passed. New: `tests/deploy.test.mjs` (the workflow sends `site`, `site/` holds these two files and no other, each own file that the page asks for is there).
- Done: `node tests/front/front.mjs live files` asks the live site for each file of the repo: the files of `site/` must answer 200, each other one 404. `live site` does it too, and now fails on a wrong answer; before, it only wrote the list.
- Decided: `tools/tokens.mjs` is a file of the guard and is not changed; it takes the two paths as arguments. No other line of `deploy.yml` changed, so its step "Remove the test tools (the upload takes the whole folder)" stays, and its name is no longer true.
- Decided: no new copy in `archive/html-versions/` (rule 4 of `AGENTS.md`): the page did not change, and v75 is in git as `index.html` at `5445898`. `archive/`, `sources/`, `images/` and `data/` stay on `main`; they only leave the deploy.
- Gone from the web, by plan: the old copies, the PDF files, `docs/start-here.html` and all other files of the repo answer 404 after the deploy. No page of the app links to them; they are on GitHub.
- Proof: the upload, packed with the command of the deploy action and served alone, against the record: `EQUAL`, six parts: 960 looks, 2,070 controls pressed, 27 cases, 167 pictures, none broken. `main` before the change: `EQUAL` too.
- Found, not repaired: the part `live` of the gate is unsteady. In the first run of this pull request the text on 3 of 32 addresses was a small part of a pixel narrower with the real hosts (0.05 px at most in the lines that the log shows); in the second run these three were equal and two others got no answer in time. The page had the same bytes each time. Run 51477616107 of row W0b, before this change, failed the same way on 4 addresses. The cause is not proved.
- Not changed: the page, the record of the proof, `archive/`, the branch `archive-2026-12-23`, `portfolio/case.toml` and `case.md`.

## 23 Dec 2026 · Five cards that emptied the page repaired (v75), and the records (row W0b)

Asked by the conductor session of Pedro's restructure run; Pedro approved the repair on 23 December. Models: not named here, by a rule of this run.

- Done: `smNote` in `index.html` draws a list as a list (`smList`, the form of the cues) and a text as before. `contraindications` is a list of texts in both languages, and React stopped on it: the whole page went empty until a reload. It was there since v50 (22 May 2026). The cards: Plyometric Push-Up, Single-Leg Landing-and-Stick / Lateral Hop-and-Stick (Strength); Pigeon Stretch, Modified Cross-Body Stretch + Band Shoulder Dislocates, Eccentric Calf Drop (Mobility). No text is missing in Portuguese.
- Done: no other place gives a list where the page expects one text: each control on each address was pressed in both languages, and only these five cards emptied the page.
- Done: footer v75. The page before the repair, v74, is `index.html` at `9ac063a`, on `main` and on the branch `archive-2026-12-23`. No second copy goes into `archive/html-versions/` this time (rule 4 of `AGENTS.md`): the secret scan takes the names of the referee gestures in it for keys, and step 1 of the refactor takes the copies out of `main`.
- Done: the proof has the case `cards with a warning` and closes 12 blind places that a fresh reader proved (the 30 drills under the sessions, a second press, the word Back on each screen, light mode with a card open, two more widths, each address on a desk, and others); 14 more planted faults.
- Proof: a copy with the repair and the old footer, against the record of v74: only these five cards differ, in two languages. Then the record was made again from the commit of v75: 960 looks, 320 of 320 texts equal but for the footer, the same 167 pictures.
- Done: the part `live` compares the real hosts with the stand-ins on the same machine and names each value that differs. One run had said "another look" for 4 of 32 addresses and not what; four rounds after the change: 128 of 128 equal. The cause of that one run is not proved (tried: late faces, a motion that still runs, the choice of a fallback face).
- Corrected: README and AGENTS said 468 exercises (47 and the libraries), about 250 terms (202), `esm.sh` (cdnjs), 64 versions, "fully offline", no rounded corners, and `data/` as the source of the texts.
- Not changed: `portfolio/case.toml` still says version 74, and `case.md` 74 versions: pull request 10 holds the case and waits for Pedro.

## 23 Dec 2026 · Guard v0.27.0, v0.28.0, v0.28.1 and the project template (pull requests 11, 13, 14, 15)

- Done: the guard files (`scripts/guard/`, `.agent/gate.py`, `.agent/guard.lock`, `gate.yml`) from `apcanario/toolkit` at v0.27.0, v0.28.0 and v0.28.1, and `.copier-answers.yml` at the newest template. No change to the app; none of the four started a deploy. This entry was written after them, in row W0b.

## 23 Dec 2026 · The proof before the refactor (step 0, row W0)

Asked by the conductor session of Pedro's restructure run. Models: not named here, by a rule of this run.

- Done: `tests/front/` and `npm run front`: each of 160 addresses opened in both languages and both modes, 128 looks on a tablet and a desk, 2,070 presses, 23 cases of behaviour, against a record of 9ac063a (`tests/front/record/`, hashes and text). In the gate, in seven parts.
- Done: `tools/archive_check.mjs` and `docs/plans/w0/`: the map of the page, the 167 pictures, the archive, the files of the live site. The plan for steps 1 to 4: `docs/plans/2026-12-23-refactor.md`.
- Decided: the outside files of the page (React, Babel, marked, the faces) are stand-ins from the lock file and from `tests/front/outside/`; the part `live` compares them with the real hosts. The record is hashes; the words of a difference come from the page of the record, drawn again from its commit.
- Decided: `docs/plans/w0/` holds the reports, not `archive/` (rule 6): this row changes nothing in `archive/`.
- Found, not repaired: five cards of Strength and Mobility empty the whole page (board item 09); a second search from the drawer shows the first one (item 10).
- Not changed: `index.html`, `tokens.css`, the version (v74), `portfolio/`, `archive/`, `sources/`, the deploy.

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
