---
id: 17-the-check-of-a-pull-request-takes-7-to-9-minutes
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: the slowest part of the check of a pull request is under 5 minutes on GitHub, three times in a row, with the same cases and planted faults
claim:
closed: 2026-12-25
---

# The check of a pull request takes 7 to 9 minutes, and the limit is 5

Pedro's limit for each app is 5 minutes (25 December 2026). It begins after the next train of the toolkit; until then do not make it longer.

Measured on GitHub, pull requests 26 to 30, seconds for each part, set-up and all: cases 355 to 455; wide and live 160 to 208; press-en 138 to 194; press-pt 119 to 148; again 65 to 90; first and unit 53 to 72. So one part alone is over the limit, and the whole check takes as long as it does.

What is known about cases (tests/front/cases.mjs, offline.mjs, feel() in front.mjs): there are 64. Those of the worker and the pictures wait for real seconds, so they come last, three at a time. The case keys runs alone, about 25 s, because the browser loses the scroll of a key with other pages beside it (docs/CHANGELOG.md, 25 December 2026).

First idea: the same cases as two parts, the worker and the pictures in one, all others in the other. The list of parts is in .agent/gate.toml, a guarded file, so the change needs the label. Not measured yet: the seconds of each case; measure that first. Do not take a case away and do not shorten a wait that waits for the page.

## State on 25 December 2026 (row W6)

`cases` on GitHub takes 248, 321, 283 and 351 s now, in four runs (425 before). On a slow machine there it is still over the limit. The halves `cases-page` and `cases-net` exist in `tests/front/front.mjs` and take 124 and 125 s on a quiet machine. What is left is the guarded file `.agent/gate.toml`, with the label `guard-change`:

    [smoke]
    parts = ["first", "again", "wide", "press-pt", "press-en", "cases-page", "cases-net", "live"]
    [split.seconds]   # in place of the line cases = 150
    cases-page = 170
    cases-net = 130

Tried in a copy: `gate.py split` gives seven machines in place of six, each half on its own. The slowest part is then press-en (121 to 201 s) or a half.

The lines are in `.agent/gate.toml` since 25 December 2026, on Pedro's yes. A change of that file alone starts no test, so the minutes on GitHub are not measured yet: read them in the next pull request that changes the site.

Measured on GitHub, pull request 38 (row W7), the first with the two halves and with two more cases; seconds of each part, set-up and all:

| Run | cases-page | press-pt | press-en | wide and live | cases-net | first and unit | again | the whole check |
|---|---|---|---|---|---|---|---|---|
| 857cefa | 199 | 180 | 168 | 151 | 146 | 70 | 68 | 238 |
| 82191d6 | 218 | 135 | 193 | 176 | 124 | 73 | 69 | 258 |
| ab75420 | 176 | 115 | 140 | 166 | 135 | 70 | 75 | 225 |

Three in a row: the slowest part 199, 218 and 176 s. No old case and no planted fault was taken away; two cases and eleven faults came. Done.
