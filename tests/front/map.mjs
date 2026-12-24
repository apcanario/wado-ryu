// The map of the page on the day of the record: docs/plans/w0/map.md and docs/plans/w0/pictures.txt. For the person who takes the page apart.
//   node tests/front/map.mjs     reads the page of the record (one file, v75), addresses.txt and record/. It is no part of the check.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { HERE, ROOT, site } from './app.mjs';

const OUT = join(ROOT, 'docs/plans/w0'), read = f => readFileSync(f, 'utf8'), sha = b => createHash('sha256').update(b).digest('hex').slice(0, 16);
const page = site(`git:${JSON.parse(read(join(HERE, 'record/looks.json'))).app}`).get('index.html').toString().split('\n'), slim = page.map(l => l.replace(/;base64,[A-Za-z0-9+/=]+/g, ';base64,'));
const line = re => { const i = slim.findIndex(l => re.test(l)); return i < 0 ? '-' : i + 1; };
const list = read(join(HERE, 'addresses.txt')).split('\n').filter(l => l && !/^# /.test(l)).map(l => l.split('\t'));
const shown = new Map(read(join(HERE, 'record/pictures.txt')).split('\n').filter(l => l && l[0] !== '#').map(l => { const [k, v] = l.split('\t'); return [k.split(' ')[0], { size: k.split(' ')[2], on: v.split(' ') }]; }));

// ---- pictures: where each one sits in the page, and which file of images/ has the same bytes ----
const files = new Map(readdirSync(join(ROOT, 'images'), { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => { const p = join(f.parentPath, f.name); return [sha(readFileSync(p)), p.slice(ROOT.length + 1)]; }));
const pictures = []; let name = '';
page.forEach((l, i) => { name = /^const (\w+)/.exec(l)?.[1] ?? name; for (const m of l.matchAll(/(?:"?([\w-]+)"?\s*:\s*)?"data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"/g)) { const b = Buffer.from(m[2], 'base64'), k = sha(b); pictures.push({ k, bytes: b.length, at: m[1] ? `${name}["${m[1]}"]` : name, line: i + 1, file: files.get(k), ...shown.get(k) }); } });
const same = pictures.filter(p => p.file), dark = pictures.filter(p => !p.on);
writeFileSync(join(OUT, 'pictures.txt'), `The ${pictures.length} pictures in index.html (${pictures.reduce((m, p) => m + p.bytes, 0)} bytes as files). ${same.length} have a twin in images/, byte for byte. ${dark.length} are shown on no address.
sha256 (16)  bytes  width x height  where in index.html (line)  the same file  the addresses that show it
${pictures.map(p => [p.k, p.bytes, p.size ?? '-', `${p.at} (${p.line})`, p.file ?? '-', p.on?.join(' ') ?? 'none'].join('  ')).join('\n')}\n`);

// ---- routes, controls ----
const press = Object.fromEntries(gunzipSync(readFileSync(join(HERE, 'record/press.txt.gz'))).toString().trim().split(/\n(?=## )/).map(b => { const [h, ...l] = b.split('\n'); return [h.slice(3), l]; }));
const kinds = [...new Set(list.map(([k]) => k))], view = k => slim.map((l, i) => [l, i]).find(([l]) => l.includes(`view.type==="${k}"&&<`)), comp = k => /<(\w+)/.exec(view(k)?.[0] ?? '')?.[1];
const go = l => l.replace(/ -> (#\S+ )?.*$/, (_, h) => ` -> ${h?.trim() ?? 'the page changes'}`) + (/ stored (.*)$/.exec(l)?.[0] ?? '');
const row = k => { const a = list.filter(([x]) => x === k), c = comp(k), n = a.flatMap(([, h]) => press[`pt ${h}`] ?? []), to = n.filter(l => / -> #/.test(l)).length; return `| ${k} | ${a.length} | \`${a[0][1]}\` | ${c ? `${c} (${line(new RegExp(`^function ${c}\\(`))})` : '-'} | ${to} | ${n.length - to} |`; };
const reached = new Set(Object.values(press).flat().map(l => / -> (#\S+)/.exec(l)?.[1]).filter(Boolean)), never = list.filter(([k, h]) => k !== 'unknown' && !reached.has(h)).map(([, h]) => h);
const sample = kinds.filter(k => k !== 'unknown').map(k => { const h = list.find(([x]) => x === k)[1], l = press[`pt ${h}`] ?? []; return `**\`${h}\`** ${l.length > 14 ? `(${l.length} controls, the first 10 and the last 2)` : ''}\n${(l.length > 14 ? [...l.slice(0, 10), ...l.slice(-2)] : l).map(x => `- ${go(x).replace(/[|*_]/g, '')}`).join('\n')}`; });
const hosts = [...new Set([...slim.join('\n').matchAll(/(?:src|href)=["{]+["']?(https:\/\/[^"'+}\s]+)/g)].map(m => m[1]))];
const kept = [...new Set([...slim.join('\n').matchAll(/(?:local|session)Storage\.\w+\('([^']+)'/g)].map(m => m[1]))];

writeFileSync(join(OUT, 'map.md'), `# The map of the page (v74, 2026-12-23)

Made by \`node tests/front/map.mjs\`. Lines are lines of \`index.html\`. Each address is in \`tests/front/addresses.txt\`, each picture in \`pictures.txt\` beside this file.

## Addresses: ${list.length - list.filter(([k]) => k === 'unknown').length}, and ${list.filter(([k]) => k === 'unknown').length} that lead nowhere
\`viewToHash\` (${line(/^function viewToHash/)}) writes them, \`hashToView\` (${line(/^function hashToView/)}) reads them, \`App\` (${line(/^function App\(/)}) shows one.

| kind | addresses | the first one | screen (line) | controls that lead on | controls that change the page |
|---|---|---|---|---|---|
${kinds.filter(k => k !== 'unknown').map(row).join('\n')}

- The counts are for Portuguese, each word of a control one time for each address. The four of the top bar are counted on the first address of a kind; the word Back is not counted (it goes one step back in the history).
- No press leads there: ${never.map(h => `\`${h}\``).join(', ')}.

## What each control does
The result of every control on every address, in both languages, is in \`tests/front/record/press.txt.gz\` (${Object.values(press).flat().length} lines). Here: the first address of each kind.

${sample.join('\n\n')}

## Files and hosts
- Beside the page: \`tokens.css\`, no other file. No picture file, no manifest, no worker.
${hosts.map(h => `- ${h}`).join('\n')}

## What the page stores
${kept.map(k => `- \`localStorage["${k}"]\``).join('\n')}
- Nothing else: no cookie, no session storage, no cache of its own. In the memory of the page, gone at a reload: filters, open cards, the words in the search fields, the drawer.
`);
console.log(`${list.length} addresses, ${pictures.length} pictures (${same.length} also in images/, ${dark.length} shown nowhere), ${Object.values(press).flat().length} controls`);
