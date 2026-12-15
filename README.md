# Termite BD — উইপোকা

Offline bilingual (English / বাংলা) guide to termites in Bangladesh, built as
Muse Project Factory run **#645** (2026-12-15, 16:00 Asia/Dhaka slot).

**Live site:** https://fahad3235.github.io/termite-bd/
**Repository:** https://github.com/fahad3235/termite-bd

## Problem

Termites (উইপোকা) quietly damage wooden furniture, door frames, books and
tea bushes across Bangladesh, yet most people only notice them when winged
swarmers appear after rain. This app explains what termites are, which
species are recorded in Bangladesh tea gardens, how a colony is organised,
and how urgent the signs in your home look — in English and Bangla, fully
offline.

## Features

1. **Guide** — 6 source-labelled fact cards (world species estimate, the
   Bangladesh tea list, castes, size, colony size, queen lifespan).
2. **Species** — 8 species (4 live-wood + 3 scavenging from the Bangladesh
   tea list, Ahmed 2005, plus the urban *Coptotermes gestroi* reported in
   Dhaka) with English/Bangla search, group filter and favourites.
3. **Colony & Risk** — the 4 colony roles (workers, soldiers, alates,
   king & queen) and a home risk checker: tick 7 observable signs
   (mud tubes, shed wings, hollow wood, frass, indoor swarm, damp,
   eaten paper) for a weighted score out of 16 with LOW/MEDIUM/HIGH guidance.
4. **My Log** — sighting log (place, date, sign, count) stored only in
   `localStorage`, with JSON export, strict-validated import and erase-all.
5. **Quiz** — 8 questions drawn only from the verified facts above, with a
   persisted best score.
6. **EN/বাংলা toggle** — persisted, with Bengali digits in Bangla mode.
   Zero network requests; works from `file://`.

## Stack

Vanilla HTML/CSS/JavaScript. No dependencies, no build step, no backend.
Pure logic lives in `js/core.js` (shared by the browser and Node tests);
DOM wiring lives in `js/app.js`.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/termite-bd.git
cd termite-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # unit tests for js/core.js
node tests/smoke.mjs      # headless-Chrome smoke at 1280px and 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

GitHub Pages from the `main` branch root (static files only).

## Limitations

- The species list is the Bangladesh **tea-garden** list (Ahmed, 2005) plus
  one urban species reported in Dhaka — it is **not** a complete national
  checklist, and species identification from this app alone is not reliable.
- The risk checker is an urgency guide based on visible signs, **not** a
  diagnosis. For treatment, consult a licensed pest-control professional.
- No pesticide recommendations are made.
- Your log never leaves your browser; clearing site data erases it
  (export JSON first if you want a backup).

## Sources

- Journal of Tea Science Research — termites of Bangladesh tea
  (Ahmed, 2005): 4 live-wood + 3 scavenging species.
- PMC7564584 — ~3,105 termite species worldwide; ~80 subterranean pests,
  38 of them *Coptotermes*.
- Britannica, "Termite" — caste system and colony formation.
- Pervez, *Termite Biology and Social Behaviour* — worker/soldier size
  6–8 mm, pale cream, wingless.
- ExterMetro termite life-cycle guide — swarm timing after warm rain,
  colony sizes, queen lifespan over a decade in some species.

## Status

PUBLISHED_AND_VERIFIED — see `TEST_RESULTS.md` and the factory ledger.
