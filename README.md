# Project 90 — website, logo and beta pitch

## Current version: website v1.8.1 · 5 Dec 2026
The marketing website for Project 90, the Android app that pauses the apps you lose time to and turns the time you get back into habits, 90 days at a time. The app itself lives in [1995radharshr/Project90](https://github.com/1995radharshr/Project90).

### Latest updates
- **One unbroken story:** hero, night, "Tomorrow never comes.", how it works in 3 steps, Day 23, 90 days, Day 63, then "Why a pause works" right before sign-up. Pricing, privacy and questions follow in daylight.
- **New hero motion:** faint notifications drift behind the hero and stop when the phone pauses; one calm 14-second loop; the headline rises word by word.
- **Real app screens:** a 10-second clip of the real pause screen and screens from the app (`site/media/`), plus "Make the pause yours" with the app's real pause rules.
- **Clearer answers:** permissions, switching it off, Digital Wellbeing, the trial ("cancel during the trial and it ends right away"), and an iPhone waitlist option.
- **Feels native on phones:** hover only with a mouse, no tap flash or delay, swipe rows that don't trigger "back", notch-safe layout, 44 px tap targets.
- **Fonts on the site itself** (`site/fonts/`, SIL Open Font License) and a sharing image (`site/og-image.png`).

## Live site
https://1995radharshr.github.io/project90-website/ — published automatically from `site/` on every push to `main` (`.github/workflows/pages.yml`).

## What's here
| Folder | What it is |
| --- | --- |
| `site/` | The website: plain HTML, CSS and JavaScript, no build step. Open `site/index.html`, or host the folder as is. Also `terms.html` and `privacy.html`. |
| `brand/` | Logo files: `logo-app-icon.svg` (blue tile), `logo-mark-blue.svg` and `logo-mark-light.svg` (grid only), `logo-animated.svg` (animated, loops every 6 s, still when Reduce motion is on) and `logo-animated.html` (animated logo with the name). |
| `deck/` | Source of the beta pitch deck (12 slides): `deck.json` (order and fonts), `deck.css` (shared styles and the logo animation) and `slides/`. Live, editable deck: [Project 90 · Beta pitch](https://claude.ai/artifact/LdDrRcjnNbn4xphNf1HFTV). |

## Before the site goes live
- Fill the placeholders: support email, grievance email, legal owner.
- Connect the beta form to a form service or the Google Play test link.
- Choose the address (project90.app looked free on 4 Dec 2026), then make the sharing image link absolute and add `og:url`.
- Replace the bracketed About text, and turn on the beta quotes (`.voices` in `site/index.html`) once you have real ones, used with permission.
- In the deck, fill the bracketed items (tester count, beta length, start date, feedback channel, website and email).

Version history: [HISTORY.md](HISTORY.md).
