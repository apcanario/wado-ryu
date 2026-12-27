// The build: index.html, privacy.html, src/ and tools/sw.js -> dist/, the folder that the deploy sends. `npm run build`.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // the site is not at the root of its host
  publicDir: false,
  // In the script an address is as the page sees it (all addresses of the app are one page). Without this it is made with import.meta, and a phone that does not know that gets an empty page.
  experimental: { renderBuiltUrl: (file, { hostType }) => (hostType === 'js' ? { runtime: JSON.stringify(file) } : { relative: true }) },
  build: {
    rolldownOptions: { input: ['index.html', 'privacy.html'] },
    target: 'es2015', // no phone that opened the page of v75 is lost: that is what its scripts needed too
    assetsInlineLimit: 0,
    cssMinify: false, // the CSS stays as it is written, with each -webkit- line
    modulePreload: false,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 2000, // all the content is in the one script until step 4 of the refactor
  },
  oxc: { jsx: { runtime: 'classic' } }, // React.createElement, as Babel gave it
  plugins: [{
    name: 'tokens.css at its old address', // for one version: a page of v75 in the cache of a phone asks for it
    generateBundle() { this.emitFile({ type: 'asset', fileName: 'tokens.css', source: readFileSync(new URL('src/tokens.css', import.meta.url)) }); },
  }, {
    name: 'the worker, with the list of the files and what their bytes must be',
    generateBundle: { order: 'post', handler(_, bundle) {
      const sha = (how, x) => createHash(how).update(x), files = Object.values(bundle).filter(f => f.fileName !== 'tokens.css').map(f => [f.fileName === 'index.html' ? './' : f.fileName, `sha256-${sha('sha256', f.code ?? f.source).digest('base64')}`]).sort();
      const list = JSON.stringify(Object.fromEntries(files), null, 2), worker = readFileSync(new URL('tools/sw.js', import.meta.url), 'utf8');
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: worker.replace('__FILES__', () => list).replace('__VERSION__', sha('sha256', list).digest('hex').slice(0, 12)) });
    } },
  }],
});
