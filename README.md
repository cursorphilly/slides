# Proof Meetup Philadelphia Slides

Slide decks from Proof Meetup Philadelphia, the Philadelphia community for builders and business owners. Each deck is a single HTML page with its own images and fonts, so it runs in any browser with no build step.

## What's here

| Folder | Event | Live deck |
|---|---|---|
| `2026-11-17/` | November meetup at Indy Hall: welcome, sponsors, science fair recap, Think Pair Share breakouts, share back, and thank you (19 slides) | |
| `2026-12-17/` | Proof Meetup Philadelphia at Indy Hall: opening and housekeeping slides, a placeholder for the first talk (slide 11), the "Write the rules. Build the system." talk, and a final thank-you slide (36 slides) | [proofphilly.com/slides](https://proofphilly.com/slides/) |

## Preview locally

```bash
cd 2026-12-17
python3 -m http.server
```

Then open http://localhost:8000 in your browser. Use the same steps inside `2026-11-17/` for the November deck. Opening the HTML file directly also works for most slides, but a local server is more reliable for fonts, images, and data files.

Slide controls: Right arrow, Down arrow, Page Down, Space, or click to go forward. Left arrow, Up arrow, or Page Up to go back. Home and End jump to the first and last slide.

## How to update a deck

To add talk slides to `2026-12-17/index.html`, replace the placeholder on slide 8 (marked with the comment `Opening 7. ... presentation (placeholder)`) with the talk's `<section class="slide ...">` blocks, or add them right after it.

1. Edit the HTML (and add any images under that deck's `img/` or `assets/` folder).
2. Preview locally with the steps above and check every changed slide.
3. Push a branch and open a pull request, or push directly if you have write access.

Nothing in this repo deploys automatically. The live site is published separately by the organizers after changes are reviewed.

## Copy rules for Proof slides

- No em dashes. Use a comma, colon, or period instead.
- Never use the word "free".
- Whenever a slide shows a QR code, also show its URL as readable text next to it.
- No text orphans: avoid a lone last word on its own line. Balance or pretty-wrap headings.
- In written copy, spell the brand "Proof". The lowercase "proof." is the visual wordmark only.
- Keep personal names out of slides and screenshots. Use neutral placeholders.
