# The way back from the built site

Since step 2 of the refactor a worker (`sw.js`) lives on each phone that opened the site. It keeps the page for a visit with no network.
A revert of the merge is not enough. The phone gets the old page while it has a network, but the worker stays, and with no network it shows the new site again.
So the way back is the old site **and** a worker that takes itself away, at the same address.

## Do it
In a clone of the repo. `M` is the merge commit of the pull request of step 2 (`git log --merges --oneline main`).

```bash
git switch main && git pull && git switch -c way-back
git revert -m 1 M                                  # the site of v75 is back in site/
git show M:tools/way-back.js > site/sw.js          # the worker that takes itself away
sed -i 's/\["index.html", "tokens.css"\]/["index.html", "sw.js", "tokens.css"]/' tests/deploy.test.mjs
npm ci && npm test
git add -A && git commit -m "The way back: v75, and the worker goes"
```

Then push, open a pull request, set the label `guard-change` (the revert changes `deploy.yml` back), merge. The deploy takes about a minute.
Is there a later merge that touched the same files? Then revert that one first.

Since step 3 the pictures are files in a store of their own, `wado-ryu-pictures`. `tools/way-back.js` takes it away too: its name begins with `wado-ryu-`.
**To go back from step 3 to step 2 alone, a revert of the merge of step 3 is enough.** The worker of step 2 comes with it, deletes the store of the pictures and works as before (the case `offline: the pictures and the next versions`). A tab that is open at that moment shows no new picture until it is loaded again: the site has the files no more.

## What a person sees
1. The next visit with a network shows the old page at once: the worker asks the network first for the page.
2. In the same visit the browser asks for `sw.js`, gets the new one, and that one deletes the stores `wado-ryu-...` and itself. No tab is reloaded.
3. After that the phone is as before step 2: with no network the page does not open.

A phone that has no network goes on with the new site until its next visit with one.

## Rules
- **`site/sw.js` stays for at least a year.** A phone can come back after months. An answer 404 at `sw.js` does not take a worker away.
- A later version with a worker puts its own `sw.js` at the same address. It needs nothing else.
- The stores of the other sites on `apcanario.github.io` are not touched: the file deletes only names that begin with `wado-ryu-`.

## Tried
- In Chromium, in each run of the gate: the case `offline: the way back` of `tests/front/offline.mjs`. The site with its worker and two tabs; then a revert alone (the worker stays, and shows the new site when the network is cut); then the way back: the old site, no worker, no store, and the store of another site is still there; then the new site again.
- Not tried: a real phone, and Safari.
