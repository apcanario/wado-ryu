// The promise on data and AI: privacy.html, and the mark that reserves the work against mining for text and data.
// The English words are Pedro's, approved word for word on 27 December 2026, and those on ads and on the films, in both languages, on 28 December 2026. No word here changes without his yes.
// That the foot of each page leads to it: the case "privacy" of tests/front/. dist/ is the built site: `npm test` builds it first.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { source } from "./source.mjs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const built = read("dist/privacy.html"), bare = (html) => html.replace(/<!--[\s\S]*?-->/g, "");
const WORDS = {
  en: ["Privacy", "27 December 2026",
    "What I collect", "Nothing. There is no account, and I use no ads, analytics or tracking. I will never gather your data. I will never use this site, or anything that you do on it, to train AI or large language models. This holds for everything that I publish.",
    "What the host sees", "The site is on GitHub. Like any host, GitHub gets the address of your connection when you open a page. I don't get it.", "The films are YouTube players. When you open a page with films, YouTube gets the address of your connection and may store data. I don't get it.",
    "Changes", "That promise does not change. If another part of this page changes, the new text comes to this address with a new date.",
    "Copyright", "All rights reserved. You may not use my work, or any part of it, to train, test or improve AI or machine learning models, and you may not mine it for text and data. This reserves my rights under Article 4(3) of Directive (EU) 2019/790. Parts that come with their own licence keep it."],
  pt: ["Privacidade", "27 de dezembro de 2026",
    "O que recolho", "Nada. Não há conta, e eu não uso anúncios, ferramentas de análise nem rastreio. Nunca vou recolher os teus dados. Nunca vou usar este site, nem nada do que faças nele, para treinar IA ou grandes modelos de linguagem. Isto vale para tudo o que publico.",
    "O que o alojamento vê", "O site está no GitHub. Como qualquer serviço de alojamento, o GitHub recebe o endereço da tua ligação quando abres uma página. Eu não o recebo.", "Os filmes são leitores do YouTube. Quando abres uma página com filmes, o YouTube recebe o endereço da tua ligação e pode guardar dados. Eu não os recebo.",
    "Alterações", "Essa promessa não muda. Se outra parte desta página mudar, o novo texto aparece neste endereço com uma nova data.",
    "Direitos de autor", "Todos os direitos reservados. Não podes usar o meu trabalho, nem qualquer parte dele, para treinar, testar ou melhorar modelos de IA ou de aprendizagem automática, e não podes fazer prospeção de textos e dados a partir dele. Isto reserva os meus direitos ao abrigo do artigo 4.º, n.º 3, da Diretiva (UE) 2019/790. As partes que têm licença própria mantêm-na."],
};

for (const [lang, words] of Object.entries(WORDS)) test(`the page on privacy says the promise word for word, and nothing more: ${lang}`, () => {
  const main = new RegExp(`<div class="frame" lang="${lang}">\\s*<main>([\\s\\S]*?)</main>`).exec(bare(built))?.[1];
  assert.ok(main, "the words are not in the page");
  const said = main.replace(/<a class="back"[\s\S]*?<\/a>/, "").split(/<[^>]+>/).map((s) => s.trim()).filter(Boolean);
  assert.deepEqual(said, words);
  assert.match(main, /<time datetime="2026-12-27">/);
});

test("the mark stands in the head of each page", () => {
  for (const page of ["dist/index.html", "dist/privacy.html"]) assert.equal(bare(read(page)).split("</head>")[0].match(/<meta name="tdm-reservation" content="1">/g)?.length, 1, page);
});

test("each foot has the link", () => {
  const files = source(undefined, /\.jsx$/), feet = Object.entries(files).flatMap(([f, text]) => text.split("Project created and curated by").slice(1).map((after) => [f, after.split("</div>")[0]]));
  assert.deepEqual(feet.map(([f]) => f), ["src/parts/page.jsx", ...["Category", "Glossary"].map((s) => `src/screens/${s}View.jsx`), "src/screens/Home.jsx", ...["Search", "Syllabus"].map((s) => `src/screens/${s}View.jsx`)], "a new foot, or one less");
  for (const [f, rest] of feet) assert.match(rest, /<PrivacyLink\/>/, f);
  assert.match(files["src/parts/page.jsx"], /function PrivacyLink\(\)\{return <a href="privacy\.html"/);
});

test("no page loads a part of another host but for the films, or sends one a form", () => {
  const all = { "index.html": bare(read("index.html")), "privacy.html": bare(read("privacy.html")), ...source(undefined, /\.(jsx?|css|json|txt)$/) }, found = [];
  assert.ok(Object.keys(all).length > 60, "the search is broken");
  for (const [f, text] of Object.entries(all)) for (const m of text.matchAll(/<(iframe|form|embed|object|video|audio)\b|\b(?:src|srcset|action|poster)=["'{]*https?:|url\(["']?(?:https?:)?\/\/|@import ["']https?:|\b(?:fetch|sendBeacon|WebSocket|EventSource|XMLHttpRequest)\(/g)) found.push(`${f}: ${m[0]}`);
  // The films of YouTube are frames in these two screens (Pedro, 27 December 2026: "keep all video embeds as they were").
  assert.deepEqual(found, ["Kata", "KumiteForm"].flatMap((s) => [`src/screens/${s}DetailView.jsx: <iframe`, `src/screens/${s}DetailView.jsx: src={"https:`]));
});
