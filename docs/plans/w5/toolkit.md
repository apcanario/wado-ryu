# For apcanario/toolkit, found by row W5

Read at `81103dd` (main) and `f758bbc` (the fourth train, before its merge). Nothing was changed there.

1. **`disclosure` with `data-controlled` does nothing for an app.** The listener sends `partchange` and calls `preventDefault()`; a click handler of the app does the same alone. The guide could say: with React, take a native `details` or a button with `aria-expanded`, and not this part.
2. **`choice`, one of many: a tap on the chosen item is not heard.** The filters of the handbook let go of a pill at a second tap ("All" again). The guide names these very rows as an example of one of many, and there that tap would be lost. `data-many` fits; the guide could say so.
3. **React and a listener on the document.** React hears a click on its own root first and has drawn again before the library hears it. An app that sets the state in `onClick` and also listens to `partchange` sets it two times: the second one from the new state. For `ui/docs/pages/install.md`, part React: one of the two, never both. The handbook keeps its `onClick` and takes the keys alone, so a page on which `mount` fails still works.
4. **`sheet` on a browser that knows `dialog` and not `:modal`** (about Safari 15.4 to 15.5, Chrome 37 to 104): `matches('[data-part="sheet"]:modal')` throws at each `pointerdown` on the page, with a line in the console. The table of browsers says 114 and 17.4, so it is no fault of its word; a test for `:modal` at the start would be quiet.
5. **`sheet`, `data-controlled`: `aria-haspopup` is written on the opener all the same.** The README says that the library writes nothing in a part that the app draws. The opener is not in the part, but an app would not expect it.
6. **The examples `seen` of the handbook** name `site/index.html` at `5b5b03a`. The page is in `src/` now: `src/screens/KumiteDrillsLibrary.jsx`, `src/parts/page.jsx` (`NavTile`), `src/screens/GlossaryView.jsx`.
