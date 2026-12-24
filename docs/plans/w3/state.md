# State of row W3, 24 December 2026, 20:50 UTC

For the one who goes on. Newest state of each point; the story is in `docs/CHANGELOG.md`.

- **Merged:** pull requests 22 (pictures, step 3), 23 (content and screens, step 4, six texts), 24 (belt and drill colours, item 11). `main` is `bbd5412`.
- **The deploy of `bbd5412` failed** two times: GitHub Pages said "try again later", and a re-run can never work (two artifacts in one run). A new run is needed: "Run workflow" on `deploy.yml`, branch `main`. The conductor has this. After it: `node tests/front/front.mjs live files`.
- **Now, on this branch:** board items 09 (closed since v75; the question is if the same cause is in other screens) and 10 (a second search from the drawer). The red case first, then the repair, each in its own commit. No text, no look changes. One pull request, the conductor merges, with a merge commit.
- **Waits for a yes of Pedro:** board item 12 (four weak texts, the white belt in light mode). It comes into the same pull request if the yes is there before it opens. The new line for `[outcome].next` of `portfolio/case.toml`.

## How the proof works here
- `npm test` is seconds. `npm run front` is 15 minutes on 4 cores. Run it on a copy (`git worktree add`), so that the folder stays free; link `node_modules`, and put the name `node_modules` into `.git/info/exclude`, or `git add -A` takes the link.
- The record names a commit (`app` in `tests/front/record/looks.json`): `write <commit>` makes it again, `--part press-pt,press-en` or `cases` alone only from the same commit. Before a new record: compare old and new value by value, and say what changed.
- A change of `index.html`, `src/` or `tools/sw.js` can break a planted fault: each one must still fit its place.
- The case that hangs for ever (`offline: a second version`) had a real cause, repaired in `tools/sw.js`. If one hangs again, it is a finding.
- The secret scan takes `"key":"..."` with a long name for a key. The gate calls each `.md` a document, also in `src/`.
