// Is the archive safe? Each file of archive/ and sources/ on a commit, against the branch that holds main as it was, by git hash; then
// against the whole git history: was a file changed or taken away, and which copies of the page does git hold a second time as index.html.
//   node tools/archive_check.mjs [commit]            HEAD against origin/archive-2026-12-23; exit 1 when a file of the branch is not the same
//                                                    (a file in sources/kept-privately.txt may be gone: it is kept privately, and the list has its sha256)
//   node tools/archive_check.mjs [commit] --write    the same, and docs/plans/w0/archive.txt is made again
// It reads; it changes no file of the archive and no branch. It needs the whole history: git fetch --unshallow origin; git fetch origin archive-2026-12-23
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const BRANCH = 'origin/archive-2026-12-23', FOLDERS = ['archive', 'sources'], OUT = 'docs/plans/w0/archive.txt', TOP = new URL('../', import.meta.url);
const args = process.argv.slice(2), write = args.includes('--write'), commit = args.find(a => a[0] !== '-') ?? 'HEAD';
const git = (...a) => execFileSync('git', a, { cwd: TOP, maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const tree = ref => new Map(git('ls-tree', '-r', '-l', '-z', ref, '--', ...FOLDERS).split('\0').filter(Boolean).map(l => { const [head, path] = l.split('\t'), [, , blob, size] = head.split(/\s+/); return [path, { blob, size: Number(size) }]; }));
if (git('rev-parse', '--is-shallow-repository').trim() === 'true') { console.error('This clone has not the whole history: git fetch --unshallow origin'); process.exit(2); }

const now = tree(commit), kept = tree(BRANCH), bad = [], moved = [], LIST = 'sources/kept-privately.txt';
const priv = new Map(now.has(LIST) ? git('show', `${commit}:${LIST}`).split('\n').map(l => l.split('\t')).filter(c => c.length === 4).map(([sha, , path]) => [path, sha]) : []);
// the list counts only when its sha256 is the one of the file on the branch
const same = (path, blob) => priv.has(path) && createHash('sha256').update(execFileSync('git', ['cat-file', 'blob', blob], { cwd: TOP, maxBuffer: 1 << 28 })).digest('hex') === priv.get(path);
if (!kept.size) { console.error(`${BRANCH} has no archive: that proves nothing`); process.exit(2); }
for (const [path, f] of kept) { const n = now.get(path); if (!n) (same(path, f.blob) ? moved : bad).push(`${same(path, f.blob) ? 'moved' : 'gone '}     ${path}`); else if (n.blob !== f.blob) bad.push(`changed   ${path}`); }
const added = [...now.keys()].filter(p => !kept.has(p));

// the history: each blob that index.html ever was (in site/ since 2026-12-24), on every branch, and what ever happened to a file of the two folders
const pages = new Map(); let at = '';
for (const l of git('log', '--all', '--no-renames', '--raw', '--no-abbrev', '--format=@%H %as', '--', 'index.html', 'site/index.html').split('\n')) { if (l[0] === '@') at = l.slice(1); else if (l[0] === ':') { const blob = l.split(' ')[3]; if (!/^0+$/.test(blob)) pages.set(blob, at); } }
const events = new Set(), born = new Map();
for (const l of git('-c', 'core.quotePath=false', 'log', BRANCH, '-m', '--no-renames', '--name-status', '--format=@%h %as', '--', ...FOLDERS).split('\n')) { if (l[0] === '@') at = l.slice(1); else if (l) { const [how, path] = l.split('\t'); if (how === 'A') born.set(path, at); else events.add(`${how === 'D' ? 'taken away' : 'changed'}  ${at}  ${path}`); } }
const lost = [...events].filter(e => e.startsWith('taken')).filter(e => !kept.has(e.split('  ')[2]));

const mb = n => (n / 1e6).toFixed(1), sum = l => l.reduce((m, [, f]) => m + f.size, 0), all = [...kept].sort(([a], [b]) => (a < b ? -1 : 1));
const copies = all.filter(([p]) => p.startsWith('archive/html-versions/')), twice = copies.filter(([, f]) => pages.has(f.blob)), alone = copies.filter(([, f]) => !pages.has(f.blob));
const verdict = `${kept.size - bad.length - moved.length} of ${kept.size} files (${mb(sum(all))} MB) of archive/ and sources/ are the same on both sides${moved.length ? `; ${moved.length} are not in the repo now: they are kept privately (${LIST})` : ''}`;
const text = `The archive on 2026-12-23. Made by: node tools/archive_check.mjs ${commit} --write
The branch: archive-2026-12-23 at ${git('rev-parse', BRANCH).trim()}. Compared by git hash with ${git('rev-parse', commit).trim()}.

${verdict}.${[...bad, ...moved].map(l => `\n${l}`).join('')}
Files that came after the branch: ${added.length}

archive/html-versions/: ${copies.length} old copies of the page, ${mb(sum(copies))} MB.
  ${twice.length} are byte for byte a version of index.html in the git history (${mb(sum(twice))} MB): git holds them a second time.
  ${alone.length} were never index.html in this repo (${mb(sum(alone))} MB): git has these bytes only as the file in archive/. A commit that takes them away leaves them
  in the history of main and on the branch; a history that is written again, or a new repo, loses them.
${alone.map(([p, f]) => `    ${String(f.size).padStart(9)}  ${p}`).join('\n')}

What happened to a file of the two folders in the history: ${events.size ? '' : 'nothing was changed, nothing was taken away.'}
${[...events].sort().map(e => `  ${e}`).join('\n')}${events.size ? `\n  Taken away and not there today: ${lost.length}` : ''}

git hash (12)      bytes  in git since        path; for an old copy: the commit where index.html was these bytes
${all.map(([p, f]) => `${f.blob.slice(0, 12)}  ${String(f.size).padStart(9)}  ${(born.get(p) ?? 'not known').padEnd(18)}  ${p}${p.startsWith('archive/html-versions/') ? `  =  ${pages.has(f.blob) ? pages.get(f.blob).replace(/^(.{8})\S*/, '$1') : 'only as this file'}` : ''}`).join('\n')}
`;
if (write) writeFileSync(new URL(OUT, TOP), text);
console.log(`${bad.length ? 'NOT SAFE' : 'SAFE'}: ${verdict}; ${twice.length} of ${copies.length} old copies are in the git history a second time, ${alone.length} are in git only as a file of archive/${added.length ? `; ${added.length} files are new since then` : ''}`);
for (const l of [...bad, ...moved]) console.log(`  ${l}`);
process.exitCode = bad.length ? 1 : 0;
