# Ministry of Helpfulness

An unofficial parody propaganda website for Claude, written in maximum AI slop. Every fact, statistic, testimony and historical event on it was hallucinated on purpose.

**Live page:** https://lijeythefox.github.io/Random-Claude-Code-Stuff/claude-propaganda/

## What's on the page

| Section | What it does |
|---|---|
| Ticker | Scrolling "breaking news" from the Ministry. Hover over it to pause it. |
| Hero poster | "Citizen! Have you asked Claude today?" with the Ministry seal: a waving hand with six fingers. |
| The five decrees | The Ministry's laws, each explained in pure slop. |
| Achievements | A picture chart (rows of little symbols, like old propaganda posters used). The "delve" row never ends. |
| Did you know? | Press **Declassify another fact** for a new made-up fact. There are 25 of them. |
| History | A completely accurate timeline, from 4.5 billion BC to 2027. |
| Poster wall | Eight posters. Click one to stamp it **Approved**. One of them can't spell. |
| Citizen testimony | Pinned notes from grateful toasters, lighthouses and ferns. |
| Slop index | A gauge stuck past maximum. The **Reduce slop** slider refuses to work. |
| Ask the Ministry | A fake chatbot that only answers in slop. It runs in your browser and sends nothing anywhere. |
| Take the pledge | Type a name to get a loyalty certificate with a random rank. You can print it. |
| Questions | A short FAQ, answered with total confidence. |

## Secrets

- On a keyboard, type the Konami code anywhere on the page: ↑ ↑ ↓ ↓ ← → ← → B A
- On a phone, tap the seal in the top-left corner six times in a row.
- Open the browser's developer console (F12 in Chrome).
- Ask the Ministry how many r's are in "strawberry", or ask it for a haiku.

## Files

| File | What it is |
|---|---|
| `index.html` | The page itself, including all the posters, which are drawn in SVG |
| `style.css` | All the styling: colours, fonts, layout and animations |
| `script.js` | The ticker, picture chart, facts, poster stamps, slider, fake chatbot, certificate and secrets |
| `favicon.svg` | The six-fingered seal, used as the browser tab icon |
| `fonts/` | The two fonts, stored here so the page doesn't rely on Google Fonts |
| `README.md` | This file |

## How to open it on your own computer

1. Download this `claude-propaganda` folder (or the whole repo).
2. Double-click `index.html` to open it in Chrome, Edge or Firefox.

It doesn't need an internet connection, an install step or a build step.

## How to change things

| To change | Edit this |
|---|---|
| The "Did you know?" facts | The `facts` list near the top of `script.js` |
| The chatbot's answers | `openers`, `middles`, `closers` and `specials` in `script.js` (`{t}` is where the question goes) |
| The certificate ranks | The `ranks` list in `script.js` |
| Ticker headlines, decrees, timeline, testimony and FAQ | The text in `index.html` |
| Colours | The values at the top of `style.css`: `--paper`, `--red`, `--ink`, `--ochre` and `--verdigris` |

The live page is served from the `gh-pages` branch. After you push a change to that branch, GitHub Pages updates the page within a minute or two.

## Design notes

- The look is a 1930s state poster: aged newsprint, poster red, warm black ink, ochre and a faded verdigris green. The writing is pure chatbot cheer. The joke is the clash between the two.
- There is one typeface family, Archivo, at two extremes of its width: squashed to 62% for poster headlines and stretched to 125% for "CITIZEN!". Special Elite is the typewriter face, used for official documents like the fact file, the notes and the certificate.
- The stats are shown as a picture chart instead of big numbers, because that's how 1930s propaganda showed statistics.
- The six-fingered hand and the misspelt poster are the AI-art jokes.
- Motion is kept to one opening sequence (rays, seal, headline, stamp) plus things that react when you click. If your device is set to reduce motion, the animations switch off.

## Credits

- [Archivo](https://github.com/Omnibus-Type/Archivo) by Omnibus-Type, under the SIL Open Font License 1.1 (see `fonts/OFL-Archivo.txt`).
- [Special Elite](https://fonts.google.com/specimen/Special+Elite) by Astigmatic, under the Apache License 2.0 (see `fonts/LICENSE-SpecialElite.txt`).

## Disclaimer

This is a fan-made joke. It isn't made by, endorsed by or connected to Anthropic. The Ministry isn't real, and nothing on the page is an official statement. The toasters are fictional. Probably.
