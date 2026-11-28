# Project 90 — website, logo and beta pitch

## Current version: website v1.5.1 · 28 Nov 2026
The marketing website for Project 90, the Android app that pauses the apps you lose time to and turns the time you get back into habits, 90 days at a time. The app itself lives in [1995radharshr/Project90](https://github.com/1995radharshr/Project90).

### Latest updates
- **Tomorrow never comes:** a full-screen line that turns into the pause button. Text screens move only when the visitor scrolls; the wordless pause button glides on to the next section after 1 second.
- **Hero:** the story opening refined, a live phone that shows the pause, and a layout that fits the first screen on every device.
- **Unfinished plans:** tonight's plans are left undone, not crossed out.
- **Pitch deck fixes:** the pause-screen phone fits its content, and the beta slide's cards are readable.
- **New logo:** a 3 × 3 grid of days (five done, today outlined, three to come), in the menu, footer and browser tab.
- **App and website match:** the app's colours (#3350F0 / #8296FF), Geist for text, the real pause screen and "Your day" sheet, the same plan lists.
- **No brand names:** the story says "social media"; lock-screen notifications are labelled Social media, Video, Messages and News.
- **Animated logo** and the **beta pitch deck** added.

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
- Choose hosting and an address; add a 1200 × 630 sharing image and the address to the sharing tags.
- Host the fonts on the site itself instead of loading them from Google.
- In the deck, fill the bracketed items (tester count, beta length, start date, feedback channel, website and email).

Version history: [HISTORY.md](HISTORY.md).
