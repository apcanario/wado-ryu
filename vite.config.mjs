// The build: index.html and src/ -> dist/, the folder that the deploy sends. `npm run build`.
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // the site is not at the root of its host
  publicDir: false,
  build: {
    target: 'es2015', // no phone that opened the page of v75 is lost: that is what its scripts needed too
    assetsInlineLimit: 0,
    cssMinify: false, // the CSS stays as it is written, with each -webkit- line
    modulePreload: false,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 20000, // the pictures are text in src/data.js until step 3 of the refactor
  },
  oxc: { jsx: { runtime: 'classic' } }, // React.createElement, as Babel gave it
  plugins: [{
    name: 'tokens.css at its old address', // for one version: a page of v75 in the cache of a phone asks for it
    generateBundle() { this.emitFile({ type: 'asset', fileName: 'tokens.css', source: readFileSync(new URL('src/tokens.css', import.meta.url)) }); },
  }],
});
