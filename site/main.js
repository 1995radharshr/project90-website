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
  let n = 0, shown = 0;
  function push() {
    const [c, app, text] = pool[n % pool.length]; n++; shown++;
    const el = document.createElement('div');
    el.className = 'notif';
    el.innerHTML = `<span class="ic" style="background:${c}"></span><span class="tx"><b>${app}</b><span>${text}</span></span><time>now</time>`;
    notifs.prepend(el);
    while (notifs.children.length > 5) notifs.lastElementChild.remove();
    if (count) count.textContent = `${shown + 11} NOTIFICATIONS`;
  }
  if (notifs) { for (let i = 0; i < 3; i++) setTimeout(push, 700 + i * 450); if (!reduce) setInterval(push, 2600); }

  /* The night: while this section is pinned, the clock runs and tonight's plans fade */
  const night = document.querySelector('.night');
  const clock = document.querySelector('.big-clock');
  const line = document.querySelector('.night-line');
  const sub = document.querySelector('.night-sub');
  const plans = [...document.querySelectorAll('.plan')];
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
  window.addEventListener('scroll', () => { lastScroll = Date.now(); }, { passive: true });
  function setBeat(i) {
    if (i === beatNow) return; beatNow = i;
    [clock, line, sub].forEach((el) => el.classList.add('out'));
    setTimeout(() => {
      clock.textContent = beats[i].t; line.textContent = beats[i].l; sub.textContent = beats[i].s;
      [clock, line, sub].forEach((el) => el.classList.remove('out'));
    }, reduce ? 0 : 180);
    plans.forEach((p, k) => p.classList.toggle('lost', k < i));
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
    if (!pinned || now - lastScroll < 3000 || now - lastAuto < 2200) return;
    const cur = Math.max(scrollBeat, autoBeat);
    if (cur >= beats.length - 1) return;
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

  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onNight(); onPause(); onGrid(); onStage(); ticking = false; });
  }
  if (reduce) {
    cells.forEach((c) => c.classList.add('on'));
    if (counter) counter.textContent = 'Day 90';
    setBeat(beats.length - 1);
    onStage(); window.addEventListener('scroll', () => requestAnimationFrame(onStage), { passive: true });
  } else {
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', () => { momentNow = -1; onScroll(); });
    setInterval(nightIdle, 400);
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
