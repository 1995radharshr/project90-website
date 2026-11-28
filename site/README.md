# Project 90 website (v1 prototype)

A static website: plain HTML, CSS and a little JavaScript. There's no build step, framework or server code. It works on any static host.

| File | What it is |
| --- | --- |
| `index.html` | The home page: the night-to-day story, then product, pricing, data and FAQ |
| `styles.css` | All styles. Colours, fonts and sizes are the variables at the top |
| `main.js` | Scroll story (pinned clock, pause, 90-day grid), notifications, pricing switch, form |
| `terms.html`, `privacy.html` | Terms & Conditions and Privacy Policy, generated from the same text as the app |

## The story (top to bottom)

1. **11:47 PM:** you picked up your phone to check one thing. The lock screen keeps filling with notifications.
2. **The night:** this section stays on screen while you scroll. The clock runs 11:58 → 1:56 and tonight's plans fade. If you stop scrolling here for 3 seconds, the clock keeps going on its own.
3. **The pause:** everything stops. "What if your phone asked first?" Then what Project 90 does.
4. **Day 23:** the same phone on a different day: 07:05, 12:40, 18:12, 21:30. The background moves from night through day to sunset. On big screens the four moments appear one at a time with a time index on the left (click a time to jump to it). On phones and portrait tablets, each moment fills the screen on its own.
5. **Ninety days:** the grid fills and the counter climbs as you scroll.
6. **11:47 PM again, day 63:** phone down, page 112. Then the beta sign-up.

Without JavaScript, or with "reduce motion" switched on, every scene shows in its final state and nothing moves.

## Before it goes live

- [ ] Replace the placeholders: `[support email]`, `[grievance email]`, `[Legal owner: your name or company]` (in all three pages).
- [ ] Connect the beta form. The simplest option is a free form service (e.g. Formspree or Google Forms). In `index.html`, set the form's `action` to the service's address, then delete the "Beta form" block at the end of `main.js`. Once the Google Play closed test exists, you can instead link the button straight to its opt-in URL.
- [ ] Replace the drawn app screens in the "Day 23" section with real screenshots from the app.
- [ ] After a lawyer's review, regenerate `terms.html` / `privacy.html` from the same source as the app.

## Putting it online

- **GitHub Pages (free):** put these files in a repo (or a `/docs` folder of the app repo), then go to Settings → Pages → choose the branch and folder. Your Privacy Policy will then be at `https://<user>.github.io/<repo>/privacy.html`. That's the address Google Play asks for.
- **Netlify or Cloudflare Pages (free):** drag the folder onto their dashboard.
- **Your own domain:** both of the above let you add one later.

Fonts load from Google Fonts: Big Shoulders Display, Figtree and IBM Plex Mono.
