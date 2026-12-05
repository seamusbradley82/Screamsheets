# SCREAMSHEET // [@_@]

A fake in-universe news site for a cyberpunk campaign. Underground "screamsheets" filed by the hacker activist **@_Sync**, who signs everything `[@_@]` — a monogram that occasionally glitches into `[@_~]`, `[0_@]`, or `[@_o]`.

Green-phosphor CRT terminal aesthetic: scanlines, flicker, glitch text, and a scrolling headline ticker.

## Adding a new screamsheet (news story)

Drop a markdown file into `src/content/news/`. Filename becomes the URL. Example:

```markdown
---
title: 'SOMETHING HAPPENED SOMEWHERE AND NOBODY IS TALKING ABOUT IT'
date: 2026-12-05
location: Sector 9
tags: [corpo, coverup]
summary: One or two sentences shown on the front page teaser.
---

Body of the story in plain markdown. Sign off in-character with [@_@].
```

Set `draft: true` in the frontmatter to hide a story without deleting it.

## Adding a pre-generated character

Drop a markdown file into `src/content/characters/`:

```markdown
---
name: 'VEX'
role: 'Netrunner — Ice Breaker'
tagline: 'A one-line hook.'
stats:
  - { label: 'TECH', value: 8 }
  - { label: 'COOL', value: 9 }
tags: ['netrunner', 'stealth']
---

## Dossier
Backstory, signature moves, gear, and GM hooks in markdown.
```

## Ticker headlines

Edit `src/data/ticker.json` — one string per headline. These are separate from the news stories and only appear in the scrolling bar.

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm run dev`     | Local dev server at `localhost:4321`      |
| `npm run build`   | Build the static site to `./dist/`        |
| `npm run preview` | Preview the built site locally            |

## Deploying to GitHub Pages

The site is fully static. Build with `npm run build` and publish the `dist/` folder (e.g. via the standard Astro GitHub Pages workflow with `withastro/action`).
