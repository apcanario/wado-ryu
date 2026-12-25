// Where the word Back and the swipe lead: to the page of the handbook before this one, and with none before it (a new tab, a link, a bookmark) to the start page.
// history.length does not tell: it also counts pages of other sites. So each step in the history says of itself if a page of the handbook is before it.
// The browser keeps that with the step, also over a reload.
export const BEFORE = { before: true };
const mark = state => { if (!window.history.state) window.history.replaceState(state, ''); };
mark({ before: false }); // the step that the tab begins with
window.addEventListener('hashchange', () => mark(BEFORE)); // an address that a person typed over the one of the page
// A new address, and not the view alone: the page then goes there as to any other, in its language, with one step in the history.
export function goBack() { if (window.history.state?.before) window.history.back(); else window.location.hash = '#/'; }
