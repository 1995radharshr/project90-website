# Project 90 website — version history

Newest first.

## v1.8.1 · 5 Dec 2026 — Wording matches the app
- `site/index.html`: theme price reads "₹89 each, or ₹67 on Transform" (was "from ₹89"), matching the app. Checked against app v0.2.12: trial cancel rule, Verified sources, squads, pause timings, data location and prices now say the same thing in both. Proofread: no spelling errors found.

## v1.8 · 5 Dec 2026 — one unbroken story, accurate claims, native feel on phones
- `site/index.html`: the story runs unbroken from the hero to sign-up; "Why a pause works" moved right before sign-up; "Make the pause yours" and the use cases moved to the daylight details; "Also in the app" folded into one line under pricing (squads: joining free, creating needs a plan; themes from ₹89).
- Content: sign-up no longer promises a Google Play invite; photo check-ins removed from the plan list, questions, privacy list and Day 23 (not ready to sell); trial line reads "Cancel during the trial and it ends right away; you're never charged"; the two "does it lock" questions merged; repeated lines trimmed; beta-quote placeholders hidden until there are real quotes.
- `site/styles.css`: hover effects only with a mouse; no tap flash or tap delay; press feedback; swipe rows don't trigger "back"; notch-safe padding; fades removed from the reference sections; the small pause preview and Day 23's ring sit still; the night caption keeps two lines of room on phones.

## v1.7 · 4 Dec 2026 — what similar sites do that we didn't
- How it works in 3 steps with real app screens and a 10-second clip of the real pause (`site/media/`, from the app's design prototype, brand names replaced).
- "Make the pause yours" (the app's real pause rules), "Pause what costs you, when it costs you" (4 use cases), "Why a pause works" (PNAS 2023 study, clearly marked as testing another app).
- Pricing shows the trial next to each price; three new questions (permissions, switching it off, Digital Wellbeing); iPhone waitlist checkbox; About and Need help section.

## v1.6.1 · 4 Dec 2026 — calm pass
- One soft motion style everywhere; calmer hero (slower feed, 14-second loop, no blinking cursor); feature cards 2 × 2 with larger text; line lengths capped; more space between the lower sections; the phone menu fixed to one row.

## v1.6 · 4 Dec 2026 — new hero and design-audit fixes
- Hero: notifications drift behind the hero and stop when the phone pauses; a ring spreads from the phone; one smooth loop on one clock; the phone leans toward the mouse.
- Sign-up buttons part-way down the page; shorter night and Day 23; one "Join the free beta" button style; readable 14 px labels instead of all-caps code text; numbers only on real sequences; 12-hour times; savings on the pricing toggle; 44 px tap targets; Reduce motion lays everything out still.
- Fonts hosted with the site (`site/fonts/`), sharing image (`site/og-image.png`).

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
