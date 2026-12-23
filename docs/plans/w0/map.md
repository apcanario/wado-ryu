# The map of the page (v74, 2026-12-23)

Made by `node tests/front/map.mjs`. Lines are lines of `index.html`. Each address is in `tests/front/addresses.txt`, each picture in `pictures.txt` beside this file.

## Addresses: 150, and 10 that lead nowhere
`viewToHash` (4393) writes them, `hashToView` (4429) reads them, `App` (4457) shows one.

| kind | addresses | the first one | screen (line) | controls that lead on | controls that change the page |
|---|---|---|---|---|---|
| home | 1 | `#/` | Home (2879) | 11 | 3 |
| exams | 1 | `#/exams` | ExamListView (4173) | 15 | 3 |
| exam | 13 | `#/exam/8th+Kyu` | ExamDetailView (4205) | 157 | 4 |
| syllabus | 1 | `#/syllabus` | SyllabusView (4160) | 7 | 3 |
| kata | 1 | `#/kata` | KataListView (3712) | 16 | 3 |
| kataDetail | 15 | `#/kata/pinan-nidan` | KataDetailView (3780) | 1 | 17 |
| kihon | 1 | `#/kihon` | KihonView (3814) | 11 | 3 |
| kihonSection | 10 | `#/kihon/stances` | KihonSectionView (3835) | 1 | 148 |
| kumiteForms | 1 | `#/kumite-forms` | KumiteFormsView (3866) | 31 | 3 |
| kumiteFormDetail | 30 | `#/kumite-forms/sanbon/chudan-uchi-uke` | KumiteFormDetailView (3882) | 1 | 32 |
| weapons | 1 | `#/weapons` | WeaponsView (3895) | 30 | 3 |
| weaponDetail | 29 | `#/weapons/tanto-dori/tanto-1` | WeaponDetailView (3910) | 1 | 31 |
| history | 1 | `#/history` | HistoryView (3921) | 8 | 3 |
| historyDetail | 7 | `#/history/karate-origins` | HistoryDetailView (3967) | 1 | 9 |
| principles | 1 | `#/principles` | PrinciplesView (3996) | 12 | 3 |
| principleDetail | 11 | `#/principles/what-is-karate` | PrincipleDetailView (4023) | 1 | 13 |
| sportKumite | 1 | `#/sport-kumite` | SportKumiteHub (3631) | 5 | 3 |
| sportKumiteSessions | 1 | `#/sport-kumite/sessions` | SportKumiteSessionsView (3660) | 1 | 9 |
| kumiteDrills | 1 | `#/sport-kumite/drills` | KumiteDrillsLibrary (3278) | 1 | 104 |
| strengthMobility | 1 | `#/strength-mobility` | StrengthMobilityPage (2924) | 5 | 3 |
| strengthLibrary | 1 | `#/strength-mobility/strength` | StrengthLibrary (3396) | 1 | 62 |
| mobilityLibrary | 1 | `#/strength-mobility/mobility` | MobilityLibrary (3480) | 1 | 51 |
| warmupLibrary | 1 | `#/strength-mobility/warmup` | WarmupLibrary (3577) | 1 | 32 |
| category | 2 | `#/category/Sport+Kumite` | CategoryView (4132) | 1 | 66 |
| wkfRules | 1 | `#/wkf-rules` | WkfRulesView (4302) | 12 | 3 |
| wkfRuleDetail | 9 | `#/wkf-rules/art5` | WkfRuleDetailView (4331) | 2 | 10 |
| wkfGestures | 1 | `#/wkf-gestures` | WkfGesturesView (4371) | 1 | 3 |
| glossary | 1 | `#/glossary` | GlossaryView (4110) | 1 | 19 |
| credits | 1 | `#/credits` | CreditsView (4070) | 1 | 3 |
| search | 3 | `#/search/` | SearchView (4148) | 1 | 32 |
| old | 1 | `#/library` | - | 5 | 3 |

- The counts are for Portuguese, each word of a control one time for each address. The four of the top bar are counted on the first address of a kind; the word Back is not counted (it goes one step back in the history).
- No press leads there: `#/category/Sport+Kumite`, `#/search/`, `#/search/kick`, `#/search/p%C3%A9`, `#/library`.

## What each control does
The result of every control on every address, in both languages, is in `tests/front/record/press.txt.gz` (2070 lines). Here: the first address of each kind.

**`#/`** 
- Menu -> the page changes
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- school Programa de Exames Requisitos de graduação Kyu e Dan — AWIKP /  -> #/exams
- accountbalance História Ōtsuka · Suzuki · WIKF · AWIKP -> #/history
- contrast Princípios Dojo Kun · San Mi-Ittai · Shu Ha Ri -> #/principles
- sportsmartialarts Kihon Posições, golpes, pontapés, defesas -> #/kihon
- drycleaning Kata Os 15 kata do programa -> #/kata
- sportsmartialarts Formas de Kumite Sanbon · Ohyo 1–8 · Kihon Kumite  -> #/kumite-forms
- swords Armas e Defesa Tanto Dori · Idori · Tachi Dori · Nage-Waza -> #/weapons
- sportsmma KUMITE DESPORTIVO Treino de competição WKF · exercícios, se -> #/sport-kumite
- fitnesscenter Força & Mobilidade Força · Mobilidade · Exercícios espe -> #/strength-mobility
- translate Glossário 202 termos japoneses -> #/glossary
- librarybooks Créditos Fontes e agradecimentos -> #/credits

**`#/exams`** (18 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- 8.º Kyu › Amarelo cinto De Branco (9.º Kyu) Kihon · Renraku Waza · Def -> #/exam/8th+Kyu
- 7.º Kyu › Laranja cinto De Amarelo (8.º Kyu) Kihon · Renraku Waza · Sa -> #/exam/7th+Kyu
- 6.º Kyu › Verde cinto De Laranja (7.º Kyu) Kihon · Renraku Waza · Sanb -> #/exam/6th+Kyu
- 5.º Kyu › Azul cinto De Verde (6.º Kyu) Kihon · Renraku Waza · Sanbon  -> #/exam/5th+Kyu
- 4.º Kyu › Vermelho cinto De Azul (5.º Kyu) Kihon · Renraku Waza · Sanb -> #/exam/4th+Kyu
- 3.º Kyu › Castanho I cinto De Vermelho (4.º Kyu) Kihon · Renraku Waza  -> #/exam/3rd+Kyu
- Godan › 5.º Dan cinto 5 anos como Yondan Kihon Tsuki & Keri · Renraku  -> #/exam/Godan
- description View Complete WIKF Syllabus Full grading reference text —  -> #/syllabus

**`#/exam/8th+Kyu`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- Junzuki › Soco avancado com passo — mao e pe do mesmo lado avancam jun -> #/kihon/punches
- Gyakuzuki › Soco invertido — a mao de tras soca a partir de uma posica -> #/kihon/punches
- Maegeri › Pontape frontal seco — a base dos dedos golpeia a frente com -> #/kihon/kicks
- Surikomi Maegeri › Pontape frontal deslizante — entrada em deslize fec -> #/kihon/kicks
- Sokuto Fumikomi › Pontape lateral de pisao — o gume do pe crava para b -> #/kihon/kicks

**`#/syllabus`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- drycleaning Kata -> #/kata
- sportsmartialarts Kihon -> #/kihon
- sportsmartialarts Formas de Kumite -> #/kumite-forms
- swords Armas -> #/weapons
- accountbalance História -> #/history
- contrast Princípios -> #/principles

**`#/kata`** (19 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- 1 Pinan Nidan 平安二段 7.º Kyu -> #/kata/pinan-nidan
- 2 Pinan Shodan 平安初段 6.º Kyu -> #/kata/pinan-shodan
- 3 Pinan Sandan 平安三段 6.º Kyu -> #/kata/pinan-sandan
- 4 Pinan Yondan 平安四段 5.º Kyu -> #/kata/pinan-yondan
- 5 Pinan Godan 平安五段 4.º Kyu -> #/kata/pinan-godan
- 6 Kūshankū 公相君 3.º Kyu -> #/kata/kushanku
- 14 Rōhai 鷺牌 Nidan -> #/kata/rohai
- 15 Wanshū 腕秀 Sandan -> #/kata/wanshu

**`#/kata/pinan-nidan`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/kihon`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- footprint Shisei — Posicoes 20 técnicas › -> #/kihon/stances
- sportsmartialarts Tsuki — Socos 18 técnicas › -> #/kihon/punches
- pantool Uchi — Golpes 9 técnicas › -> #/kihon/strikes
- sprint Geri — Pontapes 10 técnicas › -> #/kihon/kicks
- shield Uke — Defesas 22 técnicas › -> #/kihon/blocks
- backhand Superficies de Impacto 26 técnicas › -> #/kihon/surfaces
- target Kyūsho — Pontos Vitais 25 técnicas › -> #/kihon/kyusho
- fitnesscenter Junbi Undō — Preparação 5 técnicas › -> #/kihon/junbi-undo
- mylocation Zonas e Posicoes do Corpo 3 técnicas › -> #/kihon/body-zones
- directionswalk Unsoku — Trabalho de Pes 5 técnicas › -> #/kihon/movements

**`#/kihon/stances`** (24 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- 1 Heisoku-dachi Posicao de pes juntos › -> the page changes
- 2 Musubi-dachi (Fudo-Tai) Posicao do no / corpo imovel › -> the page changes
- 3 Hachiji-dachi (Shizentai / Yoi) Posicao natural / de prontidao › -> the page changes
- 4 Zenkutsu-dachi (Junzuki-dachi) Posicao avancada › -> the page changes
- 5 Kokutsu-dachi (Gyakuzuki-dachi) Posicao recuada › -> the page changes
- 6 Neko-ashi-dachi Posicao do gato › -> the page changes
- 19 Mahanmi-gamae Postura completa de meio corpo › -> the page changes
- 20 Hidari gamae / Migi gamae Guarda esquerda / Guarda direita › -> the page changes

**`#/kumite-forms`** (34 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- Chudan Uchi Uke -> #/kumite-forms/sanbon/chudan-uchi-uke
- Chudan Soto Uke -> #/kumite-forms/sanbon/chudan-soto-uke
- Maegeri Uke Ipponme -> #/kumite-forms/sanbon/maegeri-uke-1
- Maegeri Uke Nihonme -> #/kumite-forms/sanbon/maegeri-uke-2
- Maegeri Uke Sanbonme -> #/kumite-forms/sanbon/maegeri-uke-3
- Maegeri Uke Yonhonme -> #/kumite-forms/sanbon/maegeri-uke-4
- 9 Kihon Kumite Kyūhonme -> #/kumite-forms/kihon/kihon-9
- 10 Kihon Kumite Jipponme -> #/kumite-forms/kihon/kihon-10

**`#/kumite-forms/sanbon/chudan-uchi-uke`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/weapons`** (33 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- 1 Tanto Dori Ipponme Defesa de forma basica contra uma facada com a ma -> #/weapons/tanto-dori/tanto-1
- 2 Tanto Dori Nihonme Defesa contra uma estocada direta de faca — taisa -> #/weapons/tanto-dori/tanto-2
- 3 Tanto Dori Sanbonme Defesa de grande taisabaki — uchi uke esquerdo,  -> #/weapons/tanto-dori/tanto-3
- 4 Tanto Dori Yonhonme Defesa com hikimi e defesa de mao aberta direita -> #/weapons/tanto-dori/tanto-4
- 5 Tanto Dori Gohonme Evasao nagashi contra uma estocada gyaku — agarre -> #/weapons/tanto-dori/tanto-5
- 6 Tanto Dori Ropponme Defesa contra um golpe circular de faca — cai so -> #/weapons/tanto-dori/tanto-6
- 8 Ude Wa Anel de Braco -> #/weapons/nage-waza/nage-8
- 9 Gyaku Tsuchi Marreta Invertida -> #/weapons/nage-waza/nage-9

**`#/weapons/tanto-dori/tanto-1`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/history`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- public Origens do Karate Pankration → China → Okinawa Como o karate ev -> #/history/karate-origins
- hub Karate no Japão Escolas · Sumo · Jujitsu As quatro escolas, a cron -> #/history/karate-schools-japan
- accountbalance Hironori Ōtsuka 1892–1982 Fundador do Wado-Ryū. Fundiu -> #/history/otsuka
- public Tatsuo Suzuki 1928–2011 8.º Dan Hanshi. Difundiu o Wado-Ryū pel -> #/history/suzuki
- domain WIKF Organization Est. 1989 Wado Kokusai Karate-Dō Renmei — pre -> #/history/wikf
- person Joaquim Gonçalves 7.º Dan · Diretor Técnico AWIKP Aluno direto  -> #/history/joaquim
- flag AWIKP Est. 1996 · Braga, Portugal Associação Wado Internacional K -> #/history/awikp

**`#/history/karate-origins`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/principles`** (15 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- selfimprovement O Que é o Karate? Suzuki, 1967 — sobre o Zen, a mente -> #/principles/what-is-karate
- foundation Fundamentos do Karate Suzuki, 1967 — como treinar os fundam -> #/principles/kihon-foundations
- assignment Dojo Kun As quatro regras do dojo. -> #/principles/dojo-kun
- looks3 Three Basic Principles Mudana no Chikara, Ugoki, Waza — sem fo -> #/principles/three-principles
- contrast San Mi-Ittai Unidade dos três corpos: Ten-i, Ten-tai, Ten-gi. -> #/principles/san-mi-ittai
- air Taisabaki Cinco métodos de evasão do corpo: Sokushin, Kaishin, Chi -> #/principles/taisabaki
- sportsmma Kumite no Gogensoku Cinco princípios do combate na tradição -> #/principles/kumite-principles
- templebuddhist Japanese Budō Principles Junanshin, Zanshin, Kiai, Kim -> #/principles/budo-principles

**`#/principles/what-is-karate`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/sport-kumite`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- sportsmma Exercícios de Kumite 88 exercícios · 5 categorias · 3 nívei -> #/sport-kumite/drills
- assignment Sessões 5 sessões de 60 min + 30 exercícios -> #/sport-kumite/sessions
- menubook Regras WKF Pontuação, penalizações, decisões (2026.01) -> #/wkf-rules
- flag Sinais de Árbitro 64 gestos e sinais de bandeira -> #/wkf-gestures

**`#/sport-kumite/sessions`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- Cadetes em Meio da Época — Contra-Ataque e Reação ⌄ Cadete (12–17) 60  -> the page changes
- Pico Elite — Pressão Ofensiva ⌄ Elite 60 min Ofensivo Velocidade + Tát -> the page changes
- Iniciantes — Base Polivalente ⌄ Iniciante (adulto principiante) 60 min -> the page changes
- Condicionamento Anaeróbico — Técnica Sob Fadiga ⌄ Todos os níveis 60 m -> the page changes
- Antecipação e Destruição — Progressão Reativa ⌄ Todos os níveis 60 min -> the page changes
- + VER BIBLIOTECA COMPLETA (30) -> the page changes

**`#/sport-kumite/drills`** (105 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-theme=light
- tune Filtros ⌄ -> the page changes
- Todos 88 (#root/1/0/1/2 is over it) -> the page changes
- Ataque (Sen) 21 (#root/1/0/1/2 is over it) -> the page changes
- Defesa (Uke) 15 (#root/1/0/1/2 is over it) -> the page changes
- Contra-Ataque (Go no Sen) 17 (#root/1/0/1/2 is over it) -> the page changes
- Antecipação (Sen no Sen) 17 (#root/1/0/1/2 is over it) -> the page changes
- Recuperação Pontuável numa Situação de Impasse de Agarre 掴み離脱得点 ⌄ Agar -> the page changes
- Finta Estática e Reação — Pulsar e Pontuar フェイント反応 ⌄ Finta Reação Puls -> the page changes

**`#/strength-mobility`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- fitnesscenter Força 39 exercícios · 13 padrões · 3 níveis -> #/strength-mobility/strength
- selfimprovement Mobilidade 30 exercícios · 10 zonas corporais · 3 nív -> #/strength-mobility/mobility
- exercise Exercícios Específicos 26 exercícios específicos Wado-Ryū -> #/category/Wado-Ry%C5%AB+Drills
- localfiredepartment Aquecimento Protocolo RAMP · 10 slots · 30 opçõe -> #/strength-mobility/warmup

**`#/strength-mobility/strength`** (63 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- tune Filtros ⌄ -> the page changes
- Todos 39 (#root/1/0/1/2/0 is over it) -> the page changes
- Fundação 13 (#root/1/0/1/2 is over it) -> the page changes
- Desempenho 13 (#root/1/0/1/2 is over it) -> the page changes
- Competição 13 (#root/1/0/1/2 is over it) -> the page changes
- Todos (#root/1/0/1/2/0 is over it) -> the page changes
- Equilíbrio Unipodal em Pad de Espuma + Apanhar Bola ⌄ Desempenho 3 × 3 -> the page changes
- Aterragem Unipodal e Fixação / Salto Lateral e Fixação ⌄ Competição 3  -> the page changes

**`#/strength-mobility/mobility`** (52 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- tune Filtros ⌄ -> the page changes
- Todos 30 (#root/1/0/1/2/0 is over it) -> the page changes
- Fundação 10 (#root/1/0/1/2 is over it) -> the page changes
- Desempenho 10 (#root/1/0/1/2 is over it) -> the page changes
- Competição 10 (#root/1/0/1/2 is over it) -> the page changes
- Todos (#root/1/0/1/2/0 is over it) -> the page changes
- Extensões de Punho no Chão (Ajoelhado) ⌄ Desempenho 3 × 10 rocks + 20s -> the page changes
- Rolo de Pulso com Carga / Treino de Extensão dos Dedos ⌄ Competição Ro -> the page changes

**`#/strength-mobility/warmup`** (33 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- Corrida Leve à Volta do Dojo 60–90 segundos ⌄ -> the page changes
- Circuito de Deslocamentos em Kamae 60–90 segundos ⌄ -> the page changes
- Jogo de Apanhada — Onigokko no Dojo 60–90 segundos ⌄ -> the page changes
- Elevação de Joelhos com Guarda 60–90 segundos ⌄ -> the page changes
- Deslize e Troca em Kamae 60–90 segundos ⌄ -> the page changes
- Saltar com Elevação Progressiva de Joelhos 60–90 segundos ⌄ -> the page changes
- Entradas Explosivas — Tsugi-Ashi + Kizami 30–45 segundos ⌄ -> the page changes
- Salto e Troca de Posição — 3 × 3 30–45 segundos ⌄ -> the page changes

**`#/category/Sport+Kumite`** (32 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- tune -> the page changes
- All -> the page changes
- Trabalho de Pés -> the page changes
- Braços -> the page changes
- Pernas -> the page changes
- Fundamentos e Defesa -> the page changes
- Regras do Karaté — O Que É o Kumite (Comité Olímpico) ▼ -> the page changes
- Regras do Karaté — Sistema de Pontuação do Kumite (WKF) ▼ -> the page changes

**`#/wkf-rules`** (15 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- Artigo 5 — Duração do Combate Quanto dura um combate e como corre o cr -> #/wkf-rules/art5
- Artigo 7 — Início, Suspensão e Fim As ordens que conduzem o combate e  -> #/wkf-rules/art7
- Artigo 8 — Pontuação O que pontua, os seis critérios e os limites de c -> #/wkf-rules/art8
- Artigo 9 — Comportamento Proibido As duas categorias de faltas -> #/wkf-rules/art9
- Artigo 10 — Avisos e Penalizações Desde chamadas informais até à desqu -> #/wkf-rules/art10
- Artigo 11 — Lesões Tempo médico, a regra dos 10 segundos e vencer por  -> #/wkf-rules/art11
- Sinais de Árbitro Apêndice 2 — 64 ilustrações de gestos e sinais de ba -> #/wkf-gestures
- Many of these terms also appear in the Japanese Glossary → -> #/glossary

**`#/wkf-rules/art5`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/wkf-gestures`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/glossary`** (20 controls, the first 10 and the last 2)
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- tune -> the page changes
- All -> the page changes
- Posicoes (Dachi) -> the page changes
- Socos e Estocadas (Tsuki) -> the page changes
- Golpes (Uchi) -> the page changes
- Pontapes (Geri) -> the page changes
- Cores dos Cintos -> the page changes
- Budo e Conceitos Gerais -> the page changes

**`#/credits`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light

**`#/search/`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- Pesquisar… -> the page changes

**`#/library`** 
- Menu -> the page changes
- Home -> #/
- Switch language / Mudar idioma -> the page changes stored wrh-lang=en
- Toggle light or dark theme -> the page changes stored wrh-lang=pt wrh-theme=light
- fitnesscenter Força 39 exercícios · 13 padrões · 3 níveis -> #/strength-mobility/strength
- selfimprovement Mobilidade 30 exercícios · 10 zonas corporais · 3 nív -> #/strength-mobility/mobility
- exercise Exercícios Específicos 26 exercícios específicos Wado-Ryū -> #/category/Wado-Ry%C5%AB+Drills
- localfiredepartment Aquecimento Protocolo RAMP · 10 slots · 30 opçõe -> #/strength-mobility/warmup

## Files and hosts
- Beside the page: `tokens.css`, no other file. No picture file, no manifest, no worker.
- https://fonts.googleapis.com/css2?family=DM
- https://fonts.googleapis.com/css2?family=Material
- https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js
- https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js
- https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.9/babel.min.js
- https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.1/marked.min.js
- https://www.youtube.com/embed/

## What the page stores
- `localStorage["wrh-theme"]`
- `localStorage["wrh-lang"]`
- Nothing else: no cookie, no session storage, no cache of its own. In the memory of the page, gone at a reload: filters, open cards, the words in the search fields, the drawer.
