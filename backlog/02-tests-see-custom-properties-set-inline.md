---
id: 02-tests-see-custom-properties-set-inline
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: a planted inline style property and a planted setProperty each make npm test fail
claim:
closed: 2026-12-25
---

# Tests see custom properties set inline

`tests/page.test.mjs` reads only `<style>` blocks. A custom property that an inline `style` attribute or `style.setProperty` sets passes unseen.
