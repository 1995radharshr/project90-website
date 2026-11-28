/* Project 90 website · v1 prototype
   Small, dependency-free scripts for the scroll story. Everything works without them:
   with JavaScript off (or "reduce motion" on) the page shows every scene in its final state. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* Nav: transparent over the opening scene, frosted once you scroll */
  const nav = document.querySelector('.nav');
  const onNav = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onNav(); window.addEventListener('scroll', onNav, { passive: true });

  /* Reveal sections as they come into view */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.18 });
  document.querySelectorAll('.reveal, .moment').forEach((el) => io.observe(el));

  /* Lock screen: notifications keep piling up (the "one thing" never ends) */
  const notifs = document.querySelector('.notifs');
  const count = document.querySelector('.lock-count');
  const pool = [
    // v1.3: app types instead of brand names
    ['#8296FF', 'Social media', 'Priya shared a reel with you'],
    ['#F0A033', 'Video', 'Up next in 5 seconds'],
    ['#4CC38A', 'Messages', '47 new messages in Family'],
    ['#8C92A8', 'News', 'Trending in India'],
    ['#8296FF', 'Social media', '3 new reels from accounts you follow'],
    ['#F0A033', 'Video', 'A creator you watch went live'],
    ['#4CC38A', 'Messages', 'Rahul: did you see this?'],
  ];
  // v1.4: a simple glyph on each notification icon, so they read as apps rather than coloured squares
  const G = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const GLYPH = {
    'Social media': G('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5.5 5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'),
    'Video': G('<path d="M8 5.5v13l10-6.5z" fill="#fff"/>'),
    'Messages': G('<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>'),
    'News': G('<path d="M5 5h11v14H6a1 1 0 0 1-1-1z"/><path d="M16 9h3v9a1 1 0 0 1-1 1h-2"/><path d="M8 9h5M8 13h5"/>'),
  };
  let n = 0, shown = 0;
  function push() {
    const [c, app, text] = pool[n % pool.length]; n++; shown++;
    const el = document.createElement('div');
    el.className = 'notif';
    el.innerHTML = `<span class="ic" style="background:${c}">${GLYPH[app] || ''}</span><span class="tx"><b>${app}</b><span>${text}</span></span><time>now</time>`;
    notifs.prepend(el);
    while (notifs.children.length > 5) notifs.lastElementChild.remove();
    if (count) count.textContent = `${shown + 11} NOTIFICATIONS`;
    return el;
  }
  if (notifs) { for (let i = 0; i < 3; i++) setTimeout(push, 700 + i * 450); if (!reduce) setInterval(push, 2600); }
  /* v1.4: hero loop. Notifications pile up for a few seconds, then a paused app is opened and the pause screen
     slides up over the lock screen, holds, and slides away again. Reduced motion: the lock screen stays. */
  /* v1.4: scale the hero phone to the screen height on wide screens, so it always fits beside the text */
  const heroPhone = document.querySelector('.lock-phone');
  const fitPhone = () => { if (!heroPhone) return;
    const z = window.innerWidth >= 900 ? Math.min(1, Math.max(.55, (window.innerHeight - 150) / 642)) : Math.min(1, (window.innerWidth - 48) / 322);
    heroPhone.style.setProperty('--hz', z.toFixed(3)); };
  fitPhone(); window.addEventListener('resize', fitPhone);
  const lockScr = document.querySelector('.lock');
  if (lockScr && !reduce) {
    // a social media notification arrives, is tapped, and the pause screen appears instead of the app
    const cycle = () => {
      let soc = null;
      setTimeout(() => { n = 0; soc = push(); }, 2200);                            // pool[0] is the social media one
      setTimeout(() => { const f = soc; if (!f || !f.isConnected) return; f.classList.add('tapped');
        const d = document.createElement('i'); d.className = 'tap-dot'; f.appendChild(d); }, 3300);
      setTimeout(() => lockScr.classList.add('paused'), 3800);
      setTimeout(() => { lockScr.classList.remove('paused'); notifs.querySelectorAll('.tapped').forEach((e) => e.classList.remove('tapped')); }, 8800);
    };
    cycle(); setInterval(cycle, 10000);
  }

  /* The night: while this section is pinned, the clock runs and tonight's plans fade */
  const night = document.querySelector('.night');
  const clock = document.querySelector('.big-clock');
  const line = document.querySelector('.night-line');
  const sub = document.querySelector('.night-sub');
  const plans = [...document.querySelectorAll('.plan')];
  const planCount = document.querySelector('.plan-count');
  const fill = document.querySelector('.ruler-fill');
  const beats = [
    { t: '11:58', l: 'Just one more minute.', s: 'The plan was to stop at midnight.' },
    { t: '12:32', l: 'One more reel.', s: 'The feed has no bottom. It was built that way.' },
    { t: '1:18', l: 'One more video.', s: 'Autoplay decided for you.' },
    { t: '1:56', l: 'Tomorrow, then.', s: 'You meant all three. Nothing asked you to stop.' },
  ];
  let beatNow = -1;
  /* If you stop scrolling here for 3 seconds, the night carries on without you:
     the clock keeps moving, one beat every 2.2 seconds, until 1:56. */
  let autoBeat = -1, lastScroll = Date.now(), lastAuto = 0, scrollBeat = 0, scrollP = 0;
  /* v1.5.2: auto-scroll happens in ONE place only: the pause button (no text) glides on to the next section
     1 s after the visitor stops. Nothing else on the page scrolls or advances by itself.
     v1.5.1: no automatic scrolling on screens with words. The only auto-scroll is from the wordless pause button
     to the next section, 1 s after the visitor stops. (v1.5 played the whole story by itself; too fast to read.)
     Our own smooth scrolling doesn't count as the visitor scrolling; any wheel, touch or key press stops it
     at once and hands control back. */
  const readMs = (text) => Math.max(3500, 2000 + text.split(/\s+/).length * 450);   // v1.5.1: slow reading pace, so every word can be read
  let autoScrolling = false, autoAnim = 0;
  const stopAuto = () => { if (autoScrolling) { cancelAnimationFrame(autoAnim); autoScrolling = false; } lastScroll = Date.now(); };
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((ev) => window.addEventListener(ev, stopAuto, { passive: true }));
  let lastY = window.scrollY, scrollingDown = true;   // v1.5.2: auto-scroll only follows a downward scroll
  window.addEventListener('scroll', () => { if (!autoScrolling) { lastScroll = Date.now(); scrollingDown = window.scrollY >= lastY; } lastY = window.scrollY; }, { passive: true });
  function autoScrollTo(y, ms = 1400) {
    if (reduce) return;
    const from = window.scrollY, d = y - from, t0 = performance.now();
    if (Math.abs(d) < 4) return;
    autoScrolling = true;
    const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      if (!autoScrolling) return;
      const t = Math.min(1, (now - t0) / ms);
      window.scrollTo(0, from + d * ease(t));
      if (t < 1) autoAnim = requestAnimationFrame(step); else { autoScrolling = false; lastScroll = Date.now() - 100000; }
    };
    autoAnim = requestAnimationFrame(step);
  }
  function setBeat(i) {
    if (i === beatNow) return; beatNow = i;
    [clock, line, sub].forEach((el) => el.classList.add('out'));
    setTimeout(() => {
      clock.textContent = beats[i].t; line.textContent = beats[i].l; sub.textContent = beats[i].s;
      [clock, line, sub].forEach((el) => el.classList.remove('out'));
    }, reduce ? 0 : 180);
    plans.forEach((p, k) => p.classList.toggle('lost', k < i));
    if (planCount) planCount.classList.toggle('on', i >= plans.length);   // v1.4: "0 of 3 done" once the night is gone
  }
  function onNight() {
    if (!night) return;
    const r = night.getBoundingClientRect();
    const total = night.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    if (r.top > 0) autoBeat = -1;                     // scrolled back above: the night starts over
    scrollP = p;
    scrollBeat = Math.min(beats.length - 1, Math.floor(p * beats.length));
    showNight();
  }
  function showNight() {
    const b = Math.max(scrollBeat, autoBeat);
    setBeat(b);
    if (fill) fill.style.width = `${Math.max(scrollP, autoBeat >= 0 ? (autoBeat + 1) / beats.length : 0) * 100}%`;
  }
  function nightIdle() {
    if (!night) return;
    const r = night.getBoundingClientRect();
    const pinned = r.top <= 0 && r.bottom >= window.innerHeight;
    const now = Date.now();
    if (!pinned || autoScrolling || now - lastScroll < 3000) return;
    const cur = Math.max(scrollBeat, autoBeat);
    const hold = cur >= 0 ? readMs(beats[cur].l + ' ' + beats[cur].s) : 0;   // v1.5: paced by what's on screen
    if (now - lastAuto < hold) return;
    if (cur >= beats.length - 1) return;   // v1.5.1: the night never scrolls on by itself; the visitor moves on when ready
    autoBeat = cur + 1; lastAuto = now; showNight();
  }

  /* The pause: the bars grow in as you reach it */
  const bars = document.querySelector('.pause-bars');
  function onPause() {
    if (!bars) return;
    const r = bars.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.7)));
    bars.style.setProperty('--s', (0.6 + p * 0.4).toFixed(3));
    bars.style.setProperty('--o', p.toFixed(3));
  }

  /* Ninety days: squares fill and the counter climbs as you scroll through */
  const grid = document.querySelector('.grid90');
  const counter = document.querySelector('.day-counter');
  let cells = [];
  if (grid) { for (let i = 0; i < 90; i++) grid.appendChild(document.createElement('i')); cells = [...grid.children]; }
  function onGrid() {
    if (!grid) return;
    const r = grid.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)));
    const days = Math.round(p * 90);
    cells.forEach((c, i) => c.classList.toggle('on', i < days));
    if (counter) counter.textContent = `Day ${String(Math.max(days, 1)).padStart(2, '0')}`;
  }

  /* Day 23: one moment at a time on big screens (the stage is pinned while you scroll through it) */
  const stage = document.querySelector('.stage');
  const moments = stage ? [...stage.querySelectorAll('.moment')] : [];
  const index = stage ? [...stage.querySelectorAll('.stage-index button')] : [];
  const bigScreen = window.matchMedia('(min-width: 900px) and (min-height: 600px)');
  let momentNow = -1;
  function onStage() {
    if (!stage) return;
    if (!bigScreen.matches) { moments.forEach((m) => m.classList.remove('active', 'past')); momentNow = -1; return; }
    stage.style.setProperty('--pz', Math.min(1, (window.innerHeight - 180) / 620).toFixed(3));  // the phone fits the screen
    const r = stage.getBoundingClientRect();
    const p = Math.min(0.999, Math.max(0, -r.top / (stage.offsetHeight - window.innerHeight)));
    const i = Math.floor(p * moments.length);
    if (i === momentNow) return; momentNow = i;
    moments.forEach((m, k) => { m.classList.toggle('active', k === i); m.classList.toggle('past', k < i); });
    index.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  }
  index.forEach((b, k) => b.addEventListener('click', () => {
    const top = stage.getBoundingClientRect().top + window.scrollY;
    const span = stage.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * (k + 0.5) / moments.length, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* v1.5: "Tomorrow never comes." While the section is pinned, scrolling moves it from the words (phase 1)
     to the pause button (phase 2). If you stop scrolling on the words for 2.5 s, it moves on by itself. */
  const never = document.querySelector('.never');
  let neverAuto = false, neverSince = 0;
  function onNever() {
    if (!never) return;
    const r = never.getBoundingClientRect();
    const total = never.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    if (r.top > window.innerHeight * 0.4) { neverAuto = false; neverSince = 0; neverMoved = 0; }   // above it again: start over
    const phase = r.top > window.innerHeight * 0.4 ? 0 : (p >= .55 || neverAuto) ? 2 : 1;
    if (phase === 1 && !neverSince) neverSince = Date.now();
    never.classList.toggle('p1', phase >= 1);
    never.classList.toggle('p2', phase === 2);
    if (phase === 2 && !neverMoved && scrollingDown && r.bottom >= window.innerHeight - 1) neverMoved = Date.now();   // arm only when arriving downward
    if (r.bottom < window.innerHeight - 1) neverMoved = 0;   // scrolled past it: disarm
  }
  let neverMoved = 0;
  function neverIdle() {
    if (!never || autoScrolling || !never.classList.contains('p1')) return;
    const now = Date.now();
    if (now - lastScroll < 1000) return;
    if (!never.classList.contains('p2')) return;   // v1.5.1: the words stay until the visitor scrolls; nothing is auto-advanced
    const pauseSec = document.querySelector('.pause');                       // pause button (no text): after 1 s, move on
    const r = never.getBoundingClientRect();
    const onScreen = r.top <= 1 && r.bottom >= window.innerHeight - 1;        // v1.5.2: the pause screen is what you're looking at
    if (!pauseSec || !neverMoved || !onScreen || !scrollingDown) return;      // never when you're elsewhere or scrolling up
    if (now - neverMoved > 1000) {
      neverMoved = 0;
      const target = pauseSec.getBoundingClientRect().top + window.scrollY - 72;
      if (target > window.scrollY) autoScrollTo(target, 2200);               // only ever downward: a slow, calm glide
    }
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onNight(); onNever(); onPause(); onGrid(); onStage(); ticking = false; });
  }
  if (reduce) {
    cells.forEach((c) => c.classList.add('on'));
    if (counter) counter.textContent = 'Day 90';
    setBeat(beats.length - 1);
    onStage(); window.addEventListener('scroll', () => requestAnimationFrame(onStage), { passive: true });
  } else {
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', () => { momentNow = -1; onScroll(); });
    // v1.5.1: the night's words no longer change by themselves (nightIdle off); the visitor scrolls through at their own pace
    setInterval(neverIdle, 300);
  }

  /* Pricing: monthly · 90 days · yearly */
  const prices = { m: ['₹99', '₹199', 'a month'], q: ['₹249', '₹499', 'every 90 days'], y: ['₹749', '₹1,499', 'a year'] };
  document.querySelectorAll('.period button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.period button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const [build, transform, per] = prices[b.dataset.period];
    document.querySelector('[data-price="build"]').textContent = build;
    document.querySelector('[data-price="transform"]').textContent = transform;
    document.querySelectorAll('[data-per]').forEach((el) => { el.textContent = per; });
  }));

  /* Beta form: no backend yet. Replace this with your form service (see README). */
  const form = document.querySelector('#beta-form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = document.querySelector('.form-note');
    note.textContent = 'Thanks. Sign-ups aren’t connected yet in this prototype.';
  });
})();
