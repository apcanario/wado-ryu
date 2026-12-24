# State of row W3, 24 December 2026, 22:20 UTC

For the one who goes on. Newest state of each point; the story is in `docs/CHANGELOG.md`.

- **Merged and live:** pull requests 22 (pictures, step 3), 23 (content and screens, step 4, six texts), 24 (belt and drill colours, item 11), 25 (items 09 and 10). `main` is `ed75c00`.
- **Done on this branch:** board item 12, the white belt, seven stronger colours, the line `[outcome].next` of the case. One pull request, the conductor merges, with a merge commit.
- **Waits for a yes of Pedro:** board item 14, two texts in light mode.

## How the proof works here
- `npm test` is seconds. `npm run front` is 15 minutes on 4 cores. Run it on a copy (`git worktree add`), so that the folder stays free; link `node_modules`, and put the name `node_modules` into `.git/info/exclude`, or `git add -A` takes the link.
- The record names a commit (`app` in `tests/front/record/looks.json`): `write <commit>` makes it again, `--part press-pt,press-en` or `cases` alone only from the same commit. Before a new record: compare old and new value by value, and say what changed.
- A change of `index.html`, `src/` or `tools/sw.js` can break a planted fault: each one must still fit its place.
- The case that hangs for ever (`offline: a second version`) had a real cause, repaired in `tools/sw.js`. If one hangs again, it is a finding.
- The secret scan takes `"key":"..."` with a long name for a key. The gate calls each `.md` a document, also in `src/`.
- The cases `contrast` take a picture without the letters and measure what is behind them. The start page has clouds that move: `calm()` ends each motion, so the case puts the clouds at 28 moments by style. If it says "the clouds stand still", the measure is not valid.
