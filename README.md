# Zul Iflah Al Juhaeda — Portfolio

[![A bank on a rainy street. Its sign says 92%, its reflection in the puddle says 57%.](public/img/share.jpg)](https://aljuhaeda.com)

Personal portfolio at **[aljuhaeda.com](https://aljuhaeda.com)**: a walk down a rainy
street in Bogor. Each building is one of eight machine-learning and software projects.
The sign shows the number that was claimed, the puddle shows the number I found when I
checked. Visitors can walk by themselves, take the guided walk, or read it all on `/work`.

## Getting started

Requires Node.js 22.18+ (the tests import a TypeScript file).

```bash
git clone https://github.com/aljuhaeda/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

Verify a change:

```bash
npm run build      # next build (Turbopack)
npm run lint       # eslint, server code only
npm test           # figures, pictures, local files and old addresses
```

## Where things live

| What | Where |
|---|---|
| Every text and figure, as `[English, Indonesian]` | `public/site/data.js` |
| Pages, menu, language, night, weather, sound, umbrella, bill | `public/site/site.js` |
| The walk, guided walk, signs, puddles (WebGL), sky, rain | `public/site/street.js` |
| First screen, and the passers-by | `public/site/hero.js`, `public/site/life.js` |
| Drawings, rebuilt by `python tools/art.py` | `public/site/art.js` |
| Risk score per test company, rebuilt by `python tools/umbrella.py` | `public/site/umbrella.js` |
| Link previews, rebuilt by `python tools/share.py` while `npm start` runs | `public/img/share*.jpg` |
| The HTML of each address: title, preview, text for search engines | `src/app/[[...path]]/route.ts` |
| Weather in Bogor, from [Open-Meteo](https://open-meteo.com/) | `src/app/weather/route.ts` |
| Addresses of the previous design | `next.config.ts` |

Changing a project's sign, puddle or drawing: edit `data.js`, then run `tools/share.py`.

## How it works

- **Next.js 16** sends one small static HTML page per address; the rest is plain
  JavaScript, SVG, canvas and WebGL. No React, no libraries in the browser.
- The first screen appears first; the street and the last stop are built after it.
- `beat()` in `street.js` watches frame times. Two slow seconds step the quality down:
  fewer people, less rain, coarser canvases, then still water and 30 frames a second.
  To look at a level, run `lighter(1)` or `lighter(2)` in the console.
- Without scripts, or in a browser too old for them, the same page shows as plain text
  after four seconds.
- Motion settings are respected: with reduced motion nothing moves by itself.
- Deployed on Vercel (push to `main` ships).

## History

The site was originally scaffolded from Once UI's [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio)
template (CC BY-NC 4.0 — see [LICENSE](LICENSE)). It was rebuilt from scratch in
2026 — the template and its 129-component library were removed entirely; all
content, layout, and styling are original. The "Recompiled" design (serif display type,
an odometer stat) ran from 2026-08-30 to 2026-12-31; the rain street replaced it. Its
code is in the history, up to commit `6d74057`.
