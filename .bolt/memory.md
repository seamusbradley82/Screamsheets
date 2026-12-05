# Project memory

## Product intent & audience

- Fake in-universe news site ("screamsheets") for a cyberpunk tabletop campaign.
- Articles written by hacker-activist persona **@_Sync**, signature monogram `[@_@]` that randomly glitches to variants `[@_~]`, `[0_@]`, `[@_o]`.
- Separate scrolling ticker tape of headlines — distinct from article content.
- Pregenerated characters section: linked from top nav (not on main page); index with stat readouts + detail dossiers.
- Audience: campaign players/GM; content authored by user via markdown files.
- Hosting: GitHub Pages; user adds stories by dropping markdown into a content folder — Astro content collections chosen for this.

## Brand personality & voice

- Underground pirate-broadcast / hacker zine energy; activist, subversive, in-universe diegetic tone.
- @_Sync is anonymous, playful, glitchy — signature variants convey mischief.

## Visual design & UX direction

- CRT green-phosphor terminal aesthetic, deep-dark mode: very deep almost-black green screen background (deepened per user request — site previously felt too bright/light), dark vignette edges falling to black.
- Main text is a calmer, dimmer phosphor green (not bright mint); accents deepened to match: red (ticker label), amber (signatures, stats), cyan (links, roles), magenta (tags).
- Glows dialed back (headlines, links, signature, panels) — heavy glow made it feel light-themed; panels have darker fill + subtle inner glow.
- Character stats styled as phosphor bars (`########..`).
- Signature randomizes base variant per page and glitches periodically.

## Decisions, constraints & rationale

- Astro, static output, 8 pages (index, story detail, characters index, character detail) + ticker; front page shows teasers; `draft: true` hides stories.
- Content collections; frontmatter: title, date, location, tags, summary, draft flag; filenames become URLs.
- Ticker headlines in separate JSON file, decoupled from articles.
- README documents copy-paste templates for stories/characters.
- Sample content: 3 screamsheets + 3 pregens (Vex the netrunner, Deacon Hale the solo, Patch the techie) as format examples to be replaced.
- GitHub Pages deployment: GitHub Actions workflow (`.github/workflows/deploy.yml`, official Astro action, builds on push to `main`); Pages source must be set to "GitHub Actions" in repo settings.
- Repo name `Screamsheets` → Astro `base` set to `/Screamsheets`; all internal links (nav, story/character links, back-links, favicon) built via a helper on the base path. Live URL: `https://USERNAME.github.io/Screamsheets/`. User must push existing project to the new empty repo (git init/add/commit/remote/push).
- Base path must exactly match repo name casing — if repo ends up lowercase (`screamsheets`), the base path needs adjusting.

## Open questions & assumptions

- Dimmed body text may be too dark for comfortable reading — offered to nudge body brightness up one step; awaiting user feedback.
- CRT effect intensity (scanlines, glitch) not visually verified; user may want adjustments.
- Campaign system/settings for pregen stats unknown; sample stat display is placeholder.
- Deployment workflow untested until first push; repo name casing (and thus base path) unconfirmed.