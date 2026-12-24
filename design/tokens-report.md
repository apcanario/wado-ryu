# Token report: index.html

Made before 22 Dec 2026 (G4). Line numbers are those of `archive/html-versions/karate-handbook-v73.html`; the custom properties now live in `tokens.css`.

Made by toolkit `tokens/extract.py` from the two `<style>` blocks of `index.html` (lines 14-311 and 315-419), in a scratch copy with every other line blank, so the line numbers below are the lines of `index.html`. No CSS, JS or HTML changed. Notes added by hand are in the last section.

## Themes

`:root` is the set `dark`: a data-theme block of the page overrides it with light.

## Defined values

Every token starts as primitive. Accept or refuse each proposed semantic name by hand.

| Name | Set | Type | Value | Proposed semantic name |
|---|---|---|---|---|
| `--bg` | dark | color | `#0a0d0e` | color.background.bg |
| `--bg-card` | dark | color | `#121618` | color.background.bg-card |
| `--bg-card-hover` | dark | color | `#181c20` | - |
| `--border` | dark | color | `#1c2125` | color.border.border |
| `--border-active` | dark | color | `#282d32` | color.border.border-active |
| `--bg-code` | dark | color | `#0e1214` | color.background.bg-code |
| `--bg-glass` | dark | color | `rgba(10,13,14,0.92)` | - |
| `--text-primary` | dark | color | `#f0eeeb` | color.text.text-primary |
| `--text-secondary` | dark | color | `#b8b5b0` | color.text.text-secondary |
| `--text-muted` | dark | color | `#8a9097` | color.text.text-muted |
| `--text-dim` | dark | color | `#82888f` | - |
| `--text-ghost` | dark | color | `#7b818a` | - |
| `--accent-red` | dark | color | `#FF1943` | color.text.accent-red |
| `--accent-aqua` | dark | color | `#00d4e8` | - |
| `--accent-orange` | dark | color | `#f4a261` | color.text.accent-orange |
| `--accent-teal` | dark | color | `#2a9d8f` | color.text.accent-teal |
| `--accent-blue` | dark | color | `#4d83a5` | - |
| `--accent-purple` | dark | color | `#9b5de5` | - |
| `--accent-gold` | dark | color | `#e9c46a` | - |
| `--logo-body` | dark | color | `#f0eeeb` | color.text.logo-body |
| `--selection` | dark | color | `rgba(255,25,67,0.25)` | color.background.selection |
| `--accent-red-faint` | dark | color | `rgba(255,25,67,0.10)` | - |
| `--accent-orange-faint` | dark | color | `rgba(244,162,97,0.12)` | - |
| `--accent-teal-faint` | dark | color | `rgba(42,157,143,0.12)` | - |
| `--accent-blue-faint` | dark | color | `rgba(69,123,157,0.12)` | - |
| `--accent-purple-faint` | dark | color | `rgba(155,93,229,0.12)` | - |
| `--accent-gold-faint` | dark | color | `rgba(233,196,106,0.12)` | - |
| `--accent-aqua-faint` | dark | color | `rgba(0,212,232,0.12)` | - |
| `--accent-red-glow` | dark | color | `rgba(255,25,67,0.22)` | - |
| `--accent-orange-glow` | dark | color | `rgba(244,162,97,0.22)` | - |
| `--accent-teal-glow` | dark | color | `rgba(42,157,143,0.22)` | - |
| `--accent-gold-glow` | dark | color | `rgba(233,196,106,0.20)` | - |
| `--accent-blue-glow` | dark | color | `rgba(69,123,157,0.22)` | - |
| `--accent-purple-glow` | dark | color | `rgba(155,93,229,0.22)` | - |
| `--accent-aqua-glow` | dark | color | `rgba(0,212,232,0.22)` | - |
| `--text-xs` | dark | dimension | `0.65rem` | dimension.font.text-xs |
| `--text-sm` | dark | dimension | `0.75rem` | - |
| `--text-base` | dark | dimension | `0.85rem` | dimension.font.text-base |
| `--text-md` | dark | dimension | `0.95rem` | - |
| `--text-lg` | dark | dimension | `1.1rem` | dimension.font.text-lg |
| `--text-xl` | dark | dimension | `1.3rem` | - |
| `--text-2xl` | dark | dimension | `2rem` | dimension.font.text-2xl |
| `--text-3xl` | dark | dimension | `3rem` | - |
| `--sp-1` | dark | dimension | `0.15rem` | - |
| `--sp-2` | dark | dimension | `0.3rem` | - |
| `--sp-3` | dark | dimension | `0.5rem` | - |
| `--sp-4` | dark | dimension | `0.75rem` | - |
| `--sp-5` | dark | dimension | `1rem` | - |
| `--sp-6` | dark | dimension | `1.5rem` | - |
| `--sp-7` | dark | dimension | `2rem` | - |
| `--surface-bg` | dark | color | `#131316` | color.background.surface-bg |
| `--surface-shadow` | dark | string | `0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)` | string.box-shadow.surface-shadow |
| `--surface-border` | dark | string | `1px solid var(--border)` | string.border.surface-border |
| `--accent-brown` | dark | color | `#b76944` | - |
| `--accent-brown-faint` | dark | color | `rgba(183,105,68,0.12)` | - |
| `--belt-red` | dark | color | `#ff6b6b` | - |
| `--belt-blue` | dark | color | `#457b9d` | - |
| `--belt-brown` | dark | color | `#a0522d` | - |
| `--code-bg` | dark | color | `#111114` | - |
| `--neutral-gray` | dark | color | `#8a8a96` | - |
| `--accent` | dark | color | `#FF1943` | color.background.accent |
| `--accent-ink` | dark | color | `#ff4d6b` | color.border.accent-ink |
| `--bg` | light | color | `#f7f5f0` | color.background.bg |
| `--bg-card` | light | color | `#ffffff` | color.background.bg-card |
| `--bg-card-hover` | light | color | `#f0ede7` | - |
| `--border` | light | color | `#e6e2db` | color.border.border |
| `--border-active` | light | color | `#d4d0c8` | color.border.border-active |
| `--bg-code` | light | color | `#f0ede7` | color.background.bg-code |
| `--bg-glass` | light | color | `rgba(247,245,240,0.92)` | - |
| `--text-primary` | light | color | `#1a1a1a` | color.text.text-primary |
| `--text-secondary` | light | color | `#4a4a4a` | color.text.text-secondary |
| `--text-muted` | light | color | `#696560` | color.text.text-muted |
| `--text-dim` | light | color | `#706b66` | - |
| `--text-ghost` | light | color | `#706b66` | - |
| `--accent-red` | light | color | `#c41230` | color.text.accent-red |
| `--accent-aqua` | light | color | `#0b7580` | - |
| `--accent-orange` | light | color | `#a65f1c` | color.text.accent-orange |
| `--accent-teal` | light | color | `#1e7a6f` | color.text.accent-teal |
| `--accent-blue` | light | color | `#356280` | - |
| `--accent-purple` | light | color | `#7b42c0` | - |
| `--accent-gold` | light | color | `#876d1f` | - |
| `--logo-body` | light | color | `#1a1a1a` | color.text.logo-body |
| `--selection` | light | color | `rgba(196,18,48,0.20)` | color.background.selection |
| `--accent-red-faint` | light | color | `rgba(196,18,48,0.08)` | - |
| `--accent-orange-faint` | light | color | `rgba(196,125,58,0.10)` | - |
| `--accent-teal-faint` | light | color | `rgba(30,122,111,0.10)` | - |
| `--accent-blue-faint` | light | color | `rgba(53,98,128,0.10)` | - |
| `--accent-purple-faint` | light | color | `rgba(123,66,192,0.10)` | - |
| `--accent-gold-faint` | light | color | `rgba(165,139,61,0.10)` | - |
| `--accent-aqua-faint` | light | color | `rgba(11,117,128,0.10)` | - |
| `--accent-red-glow` | light | color | `rgba(196,18,48,0.14)` | - |
| `--accent-orange-glow` | light | color | `rgba(196,125,58,0.16)` | - |
| `--accent-teal-glow` | light | color | `rgba(30,122,111,0.16)` | - |
| `--accent-gold-glow` | light | color | `rgba(165,139,61,0.14)` | - |
| `--accent-blue-glow` | light | color | `rgba(53,98,128,0.16)` | - |
| `--accent-purple-glow` | light | color | `rgba(123,66,192,0.14)` | - |
| `--accent-aqua-glow` | light | color | `rgba(11,117,128,0.16)` | - |
| `--surface-bg` | light | color | `#fafaf8` | color.background.surface-bg |
| `--surface-shadow` | light | string | `0 2px 12px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.5)` | string.box-shadow.surface-shadow |
| `--accent-brown` | light | color | `#7a4428` | - |
| `--accent-brown-faint` | light | color | `rgba(122,68,40,0.10)` | - |
| `--accent` | light | color | `#c41230` | color.background.accent |
| `--accent-ink` | light | color | `#c41230` | color.border.accent-ink |
| `--accent` | html-data-accent-teal | color | `#2a9d8f` | color.background.accent |
| `--accent-ink` | html-data-accent-teal | color | `#3fb8a8` | color.border.accent-ink |
| `--accent` | html-data-accent-gold | color | `#e9c46a` | color.background.accent |
| `--accent-ink` | html-data-accent-gold | color | `#e9c46a` | color.border.accent-ink |
| `--accent` | light-2 | color | `#1e7a6f` | color.background.accent |
| `--accent-ink` | light-2 | color | `#1e7a6f` | color.border.accent-ink |
| `--accent` | light-3 | color | `#876d1f` | color.background.accent |
| `--accent-ink` | light-3 | color | `#876d1f` | color.border.accent-ink |

## Hard-coded values that match no token

162 distinct values.

| Type | Value | Count | Properties | Lines |
|---|---|---|---|---|
| color | `rgba(0,212,232,0.08)` | 3 | background | 128, 133, 136 |
| color | `rgba(233,196,106,0.08)` | 3 | background | 129, 135, 137 |
| color | `rgba(255,25,67,0.08)` | 3 | background | 127, 132, 134 |
| color | `rgba(0,0,0,0.06)` | 2 | border-color | 216, 220 |
| color | `rgba(0,0,0,0.3)` | 2 | box-shadow | 167, 343 |
| color | `rgba(0,212,232,0.06)` | 2 | background | 132, 137 |
| color | `rgba(11,117,128,0.14)` | 2 | background | 226, 229 |
| color | `rgba(135,109,31,0.10)` | 2 | background | 227, 229 |
| color | `rgba(135,109,31,0.14)` | 2 | background | 228, 230 |
| color | `rgba(196,18,48,0.03)` | 2 | background | 215, 219 |
| color | `rgba(196,18,48,0.10)` | 2 | background | 226, 228 |
| color | `rgba(233,196,106,0.06)` | 2 | background | 134, 136 |
| color | `rgba(255,25,67,.35)` | 2 | border-color | 287, 395 |
| color | `rgba(255,25,67,0.03)` | 2 | background | 173, 183 |
| color | `rgba(255,25,67,0.06)` | 2 | background | 133, 135 |
| color | `rgba(255,255,255,.08)` | 2 | background | 285, 393 |
| color | `rgba(255,255,255,0.04)` | 2 | border | 174, 184 |
| color | `rgba(255,255,255,0.05)` | 2 | box-shadow | 167, 343 |
| color | `#3a3a3a` | 1 | background | 74 |
| color | `#dddcd8` | 1 | color | 329 |
| color | `#f5f3ee` | 1 | background | 70 |
| color | `rgba(0,0,0,0.10)` | 1 | border-color | 71 |
| color | `rgba(0,0,0,0.2)` | 1 | box-shadow | 341 |
| color | `rgba(100,100,100,0.12)` | 1 | background | 231 |
| color | `rgba(110,60,35,0.03)` | 1 | background | 237 |
| color | `rgba(135,109,31,0.16)` | 1 | background | 224 |
| color | `rgba(140,80,50,0.05)` | 1 | background | 146 |
| color | `rgba(140,80,50,0.14)` | 1 | background | 237 |
| color | `rgba(150,120,20,0.03)` | 1 | background | 232 |
| color | `rgba(150,15,35,0.03)` | 1 | background | 236 |
| color | `rgba(170,100,40,0.03)` | 1 | background | 233 |
| color | `rgba(180,150,40,0.14)` | 1 | background | 232 |
| color | `rgba(180,20,50,0.05)` | 1 | background | 145 |
| color | `rgba(196,18,48,0.12)` | 1 | background | 70 |
| color | `rgba(196,18,48,0.16)` | 1 | background | 222 |
| color | `rgba(196,18,48,0.34)` | 1 | background | 320 |
| color | `rgba(20,90,75,0.03)` | 1 | background | 234 |
| color | `rgba(200,130,60,0.14)` | 1 | background | 233 |
| color | `rgba(200,160,60,0.05)` | 1 | background | 141 |
| color | `rgba(200,198,195,0.04)` | 1 | background | 140 |
| color | `rgba(200,200,200,0.04)` | 1 | background | 238 |
| color | `rgba(210,130,60,0.05)` | 1 | background | 142 |
| color | `rgba(240,238,235,0.08)` | 1 | background | 147 |
| color | `rgba(240,238,235,0.10)` | 1 | background | 140 |
| color | `rgba(255,25,67,.09)` | 1 | background | 386 |
| color | `rgba(255,25,67,0.3)` | 1 | filter | 338 |
| color | `rgba(255,25,67,0.32)` | 1 | background | 320 |
| color | `rgba(255,25,67,0.6)` | 1 | filter | 338 |
| color | `rgba(255,255,255,0.03)` | 1 | box-shadow | 341 |
| color | `rgba(30,120,100,0.05)` | 1 | background | 143 |
| color | `rgba(30,120,100,0.14)` | 1 | background | 234 |
| color | `rgba(30,122,111,0.30)` | 1 | background | 320 |
| color | `rgba(30,30,35,0.10)` | 1 | background | 147 |
| color | `rgba(35,70,100,0.03)` | 1 | background | 235 |
| color | `rgba(40,40,45,0.12)` | 1 | background | 238 |
| color | `rgba(42,157,143,0.26)` | 1 | background | 320 |
| color | `rgba(50,95,130,0.05)` | 1 | background | 144 |
| color | `rgba(50,95,130,0.14)` | 1 | background | 235 |
| color | `rgba(60,60,60,0.03)` | 1 | background | 231 |
| dimension | `1px` | 14 | border-top, border-bottom, border, box-shadow, background-size | 102, 110, 113, 115, 151, 167, 174, 184 … |
| dimension | `14px` | 9 | border-radius, transform, backdrop-filter, -webkit-backdrop-filter, height | 152, 175, 185, 300, 320, 320, 329, 341 … |
| dimension | `0.4rem` | 5 | margin, padding, gap | 103, 105, 106, 114, 160 |
| dimension | `0.6rem` | 5 | margin, gap | 101, 102, 105, 329, 371 |
| dimension | `0.8rem` | 5 | margin, gap | 104, 106, 111, 115, 169 |
| dimension | `12px` | 5 | gap, padding, box-shadow, transform | 117, 315, 341, 365, 403 |
| dimension | `2px` | 5 | border-bottom, outline, outline-offset, box-shadow, padding | 112, 311, 311, 341, 357 |
| dimension | `-2px` | 4 | transform | 167, 321, 343, 349 |
| dimension | `1.4rem` | 4 | padding-top, margin, margin-top, padding | 102, 110, 166, 168 |
| dimension | `20px` | 4 | box-shadow, filter, font-size | 167, 338, 343, 361 |
| dimension | `16px` | 3 | font-size, padding, border-radius | 97, 316, 320 |
| dimension | `32px` | 3 | width, height, padding | 208, 209, 318 |
| dimension | `3px` | 3 | border-radius, height, gap | 99, 297, 329 |
| dimension | `4px` | 3 | box-shadow, border-radius | 167, 311, 343 |
| dimension | `-3px` | 2 | transform | 287, 395 |
| dimension | `0.35rem` | 2 | gap | 250, 330 |
| dimension | `0.7rem` | 2 | padding | 112, 113 |
| dimension | `1.2rem` | 2 | margin | 103, 106 |
| dimension | `1.6rem` | 2 | font-size | 101, 205 |
| dimension | `18px` | 2 | height, font-size | 329, 360 |
| dimension | `24px` | 2 | padding, font-size | 317, 362 |
| dimension | `480px` | 2 | background | 386, 388 |
| dimension | `52px` | 2 | width, height | 203, 204 |
| dimension | `54px` | 2 | width, height | 193, 194 |
| dimension | `6px` | 2 | transform, border-radius | 306, 357 |
| dimension | `900px` | 2 | background | 386, 388 |
| dimension | `-4px` | 1 | box-shadow | 403 |
| dimension | `-6px` | 1 | transform | 307 |
| dimension | `.1rem` | 1 | right | 408 |
| dimension | `.4rem` | 1 | right | 262 |
| dimension | `.55rem` | 1 | padding | 371 |
| dimension | `0.18rem` | 1 | padding | 329 |
| dimension | `0.25rem` | 1 | margin | 107 |
| dimension | `0.2rem` | 1 | margin | 329 |
| dimension | `0.45rem` | 1 | padding | 113 |
| dimension | `0.58rem` | 1 | font-size | 329 |
| dimension | `0.66rem` | 1 | font-size | 329 |
| dimension | `0.9rem` | 1 | font-size | 114 |
| dimension | `1.25rem` | 1 | padding | 155 |
| dimension | `1.7rem` | 1 | font-size | 200 |
| dimension | `1.8rem` | 1 | margin | 101 |
| dimension | `10px` | 1 | border-radius | 195 |
| dimension | `1400px` | 1 | max-width | 318 |
| dimension | `2.5rem` | 1 | font-size | 242 |
| dimension | `3.5rem` | 1 | font-size | 242 |
| dimension | `340px` | 1 | grid-template-columns | 117 |
| dimension | `34px` | 1 | width | 329 |
| dimension | `40px` | 1 | filter | 338 |
| dimension | `44px` | 1 | min-height | 371 |
| dimension | `4rem` | 1 | font-size | 265 |
| dimension | `50px` | 1 | filter | 320 |
| dimension | `5px` | 1 | width | 98 |
| dimension | `5rem` | 1 | font-size | 408 |
| dimension | `600px` | 1 | max-width | 243 |
| dimension | `680px` | 1 | max-height | 120 |
| dimension | `7.5rem` | 1 | font-size | 265 |
| dimension | `800px` | 1 | max-width | 319 |
| dimension | `8px` | 1 | padding | 357 |
| dimension | `960px` | 1 | max-width | 317 |
| duration | `0.15s` | 14 | transition | 118, 154, 154, 177, 187, 246, 325, 325 … |
| duration | `.3s` | 5 | transition | 284, 284, 371, 392, 392 |
| duration | `0.2s` | 5 | transition, animation | 97, 97, 341, 366, 367 |
| duration | `.45s` | 3 | transition | 284, 289, 392 |
| duration | `0.18s` | 3 | animation, animation-delay | 337, 340, 369 |
| duration | `0.28s` | 3 | animation | 325, 328, 368 |
| duration | `.15s` | 2 | transition | 321, 321 |
| duration | `.7s` | 2 | transition | 285, 393 |
| duration | `9s` | 2 | animation | 85, 242 |
| duration | `.18s` | 1 | animation | 304 |
| duration | `.26s` | 1 | animation | 305 |
| duration | `.2s` | 1 | transition | 119 |
| duration | `.4s` | 1 | transition | 297 |
| duration | `.5s` | 1 | transition | 301 |
| duration | `.65s` | 1 | transition | 301 |
| duration | `.8s` | 1 | transition | 386 |
| duration | `.9s` | 1 | animation | 266 |
| duration | `0.02s` | 1 | animation-delay | 369 |
| duration | `0.04s` | 1 | animation-delay | 369 |
| duration | `0.06s` | 1 | animation-delay | 369 |
| duration | `0.08s` | 1 | animation-delay | 369 |
| duration | `0.10s` | 1 | animation-delay | 369 |
| duration | `0.12s` | 1 | animation-delay | 369 |
| duration | `0.14s` | 1 | animation-delay | 369 |
| duration | `0.16s` | 1 | animation-delay | 369 |
| duration | `0.20s` | 1 | animation-delay | 369 |
| duration | `18s` | 1 | animation | 375 |
| duration | `22s` | 1 | animation | 320 |
| duration | `25s` | 1 | animation | 376 |
| duration | `28s` | 1 | animation | 320 |
| fontFamily | `'Space Mono',monospace` | 10 | font-family | 101, 102, 112, 114, 244, 329, 352, 355 … |
| fontFamily | `'DM Sans',sans-serif` | 5 | font-family | 242, 243, 351, 353, 354 |
| fontFamily | `'DM Sans', sans-serif` | 1 | font-family | 121 |
| fontFamily | `'DM Sans',system-ui,sans-serif` | 1 | font-family | 97 |
| fontFamily | `'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP','Noto Serif CJK JP',serif` | 1 | font-family | 264 |
| fontFamily | `'Material Symbols Rounded'` | 1 | font-family | 359 |
| fontWeight | `700` | 9 | font-weight | 101, 102, 103, 104, 352, 353, 355, 357 … |
| fontWeight | `800` | 2 | font-weight | 242, 351 |
| fontWeight | `400` | 1 | font-weight | 354 |
| fontWeight | `500` | 1 | font-weight | 329 |
| shadow | `0 4px 20px rgba(0,0,0,0.3)` | 2 | box-shadow | 167, 343 |
| shadow | `inset 0 1px 0 rgba(255,255,255,0.05)` | 2 | box-shadow | 167, 343 |
| shadow | `0 2px 12px rgba(0,0,0,0.2)` | 1 | box-shadow | 341 |
| shadow | `inset 0 1px 0 rgba(255,255,255,0.03)` | 1 | box-shadow | 341 |

## By hand

### Tiers
`semantic`: the colours whose CSS name says ground (`--bg*`, `--surface-bg`, `--code-bg`), text (`--text-primary` to `--text-ghost`) or accent (`--accent*`, without `-faint` and `-glow`). All the others stay `primitive`, the sizes `--text-xs` to `--text-3xl` included.

### Fonts and sizes
- **No custom property names a font.** DM Sans and Space Mono are written straight into the rules and the JSX, so the file names no font. None was invented.
- Sizes named: `--text-xs` to `--text-3xl` (type) and `--sp-1` to `--sp-7` (space). No radius.

### Contrast (`contrast.py`: 43 pairs, 86 checks, 4 under 4.5:1)
| Theme | Pair | Ratio | Where |
|---|---|---|---|
| light | `--text-primary` on `--accent-red` | 2.88 | active tag chip, line 3389 |
| dark | `--text-primary` on `--accent-red` | 3.31 | the same chip |
| light | `--accent-orange` on `--bg-code` | 4.20 | `.syl code`, line 114 |
| dark | `--accent-purple` on `--surface-bg` | 4.49 | pair declared for cards; no single line checked |

Repaired 24 Dec 2026: the chip has `--bg` for its text (5.08 dark, 5.54 light), light `--accent-orange` is `#9f5b1b` (4.51), dark `--accent-purple` is `#9b5ee5` (4.53). `tests/contrast.test.mjs` holds all pairs now.
The same day, approved by Pedro from a picture: texts in belt and drill colours take the readable colour of the same hue (`ink()` and `gradeColor()` in `src/parts/grade.js`). New: `--belt-red-ink`, `#ff6b6b` dark and `#c41230` light. One small step: light `--accent-teal` `#1d776d` and `--accent-gold` `#856b1f`, dark `--accent-blue` `#4e85a7` and `--accent-brown` `#b96a45`. The stripes of the belts keep `--belt-red`, `--belt-blue`, `--belt-brown`. The front proof measures each text that is drawn; board item 12 has the four states that are left.

Later the same day, also approved by Pedro (board item 12): the proof measures the real pixels behind each text too, so the glow of a tile counts. Light: `--text-muted` and `--neutral-gray` `#696560`, `--text-dim` and `--text-ghost` `#706b66`, `--accent-gold` `#7a621d`, `--accent-orange` `#945519`, `--accent-teal` `#1b6e65`. Dark: `--accent-blue` `#5189ad`, `--accent-brown` `#bc6c46`. New: `--belt-white`, `--accent-blue-chosen`. Board item 14, approved the same day: light `--accent-ink` of the set `light-3` is `#7a621d` (`--accent` stays `#876d1f`), and the line under the title of the start page takes `--text-primary` in light mode.

The pairs were picked by hand from `color` and `background` in the CSS and the inline styles. Gradients, `-faint` tints and literal colours are not measured.
`contrast.py` does not check the teal and gold accent sets. `--accent-ink` on `--bg` and `--surface-bg`, computed apart, is 4.5:1 or more in all four.

### Seen on the way, not changed
- `var(--text-floor)` is used and never defined.

### Not read
- The `<style>` element inside the JSX (line 2734, one keyframe) and all inline styles: they define no custom property.
