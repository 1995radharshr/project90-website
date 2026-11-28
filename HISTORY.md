# Project 90 website — version history

Newest first.

## v1.5.2 · 28 Nov 2026 — auto-scroll only on the pause screen, only downward
- `site/main.js`: fixed the page being pulled back to the pause section while reading Pricing or anything below. The one auto-scroll now fires only while the pause button is on screen, only when the visitor arrived scrolling down, and only ever moves down. Arriving from below, or scrolling up, never triggers it.
- `site/index.html`, `terms.html`, `privacy.html`: version numbers on the style and script links, so browsers load the new files right away instead of a cached copy.

## v1.5.1 · 28 Nov 2026 — no auto-scroll on screens with words
- `site/main.js`: screens with text never move on by themselves, so every word can be read: the night scene's beats and "Tomorrow never comes." change only when the visitor scrolls. The one automatic step left is on the wordless pause button: 1 second after the visitor stops, the page glides slowly (2.2 s) to the next section. Any scroll, swipe, click or key press stops it.

## v1.5 · 28 Nov 2026 — "Tomorrow never comes.", the story plays itself
- `site/index.html`, `site/styles.css`, `site/main.js`: a full-screen moment after the night scene: "Tomorrow never comes." appears word by word, then turns into the pause button. The pause section no longer has its own pause bars, so the button appears once.
- `site/main.js`: when a visitor stops scrolling, the story plays itself: each night beat holds for its reading time, then the page glides to "Tomorrow never comes.", the pause button, and the pause section. Any scroll, swipe, click or key press stops it at once. Off when Reduce motion is on.

## v1.4 · 28 Nov 2026 — hero, unfinished plans, every screen size
- Hero: the story opening ("You picked up your phone to check one thing.") with tighter spacing, a clearer Project 90 card, "Join the free beta", and "Free for 14 days on Android 8 or newer. Nothing is ever locked."
- Hero phone: app symbols on notifications, a screen glow; every 10 seconds a social media notification is tapped and the pause screen slides up.
- The hero fits the first screen on every device tested (320 px phones to Full HD, tablets, phones held sideways); the menu stays on one line on small phones; pricing cards fit 320 px screens.
- "Tonight you were going to": plans are left undone (dimmed, dashed circle, "Not started", "Missed", "Too late now", then "0 of 3 done") instead of crossed out.

## v1.3.2 · 28 Nov 2026 — published on GitHub Pages
- `.github/workflows/pages.yml` (new): publishes `site/` to https://1995radharshr.github.io/project90-website/ on every push to `main`.

## v1.3.1 · 28 Nov 2026 — pitch deck fixes
- `deck/deck.css`: the pause-screen phone is wider and tighter so its last line no longer spills out of the phone; cards on the blue beta slide use dark text (they were near-white on white).
- `deck/slides/pause.html`: "18 of 30 min today" (shorter line).

## v1.3 · 28 Nov 2026 — logo, brand names, deck
- `site/index.html`, `terms.html`, `privacy.html`: day-grid logo in the menu, footer and browser tab.
- `site/index.html`, `site/main.js`: "social media" instead of a named app; notifications labelled by app type.
- `brand/`: static and animated logo files. `deck/`: beta pitch deck source.

## v1.2 · 28 Nov 2026 — website matches the app (design audit)
- App colours, the app icon as logo, Geist and Geist Mono, the real pause screen and "Your day" sheet, plan lists matching the app, the Terms line naming the focus timer, sharing tags, screen readers no longer hear every clock tick.
- Audit: [Project 90 Website — Design Audit](https://claude.ai/artifact/Xy9fgorANnzZ1rHzdGjx7b).

## v1.1 · 28 Nov 2026 — layout and motion
- Side margins on tablets and phones fixed; card grids without orphans; Day 23 shown one moment at a time on large screens; the night scene plays on by itself after 3 seconds idle; the 90-day grid fills as you scroll.

## v1.0 · 28 Nov 2026 — first build
- Story-led landing page (a late night lost to the phone → the pause → a different day → 90 days), pricing, privacy, FAQ, beta form, Terms and Privacy pages.
