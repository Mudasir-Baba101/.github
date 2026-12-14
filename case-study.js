/* Case-study helpers. Load this BEFORE project.js (see the script tags in the page). */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Show a group (heading + figures/links) only when at least one item inside it is visible */
  const refresh = () => $$('[data-group]').forEach(g => {
    g.hidden = !g.querySelector('figure.fig:not([hidden]), a[data-optional]:not([hidden])');
  });

  /* <figure class="fig" data-img="path" data-label="Text"> becomes a labelled placeholder that turns into
     a clickable image when the file exists. Add data-optional to hide the figure until the file exists. */
  $$('figure.fig').forEach(f => {
    const b = document.createElement('button');
    b.type = 'button'; b.disabled = true; b.className = 'zoom fit ph';
    f.dataset.src = f.dataset.img;   // keep the path for the optional-figure check
    f.removeAttribute('data-img');   // only the button should carry data-img
    b.dataset.img = f.dataset.src;
    b.dataset.alt = f.dataset.alt || f.dataset.label;
    const s = document.createElement('span'); s.textContent = f.dataset.label; b.append(s);
    const c = document.createElement('figcaption'); c.textContent = f.dataset.cap || f.dataset.label;
    f.prepend(b); f.append(c);
    if (f.hasAttribute('data-optional')) {
      f.hidden = true;
      const t = new Image();
      t.onload = () => { f.hidden = false; refresh(); };
      t.src = f.dataset.src;
    }
  });

  /* Links stay hidden until their href is no longer "#" */
  $$('a[data-optional]').forEach(a => { if (a.getAttribute('href') !== '#') a.hidden = false; });
  refresh();

  /* Before/after slider */
  $$('.compare').forEach(c => {
    const r = c.querySelector('input');
    r.addEventListener('input', () => c.style.setProperty('--pos', r.value + '%'));
  });

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Count-up numbers: <strong data-count="46.03" data-dec="2" data-suffix=" px"> */
  const fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  if (!calm) {
    const co = new IntersectionObserver((es, o) => es.forEach(e => {
      if (!e.isIntersecting) return;
      o.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, d = +(el.dataset.dec || 0), sfx = el.dataset.suffix || '', t0 = performance.now();
      const step = t => {
        const k = Math.min((t - t0) / 1000, 1);
        el.textContent = fmt(end * (1 - Math.pow(1 - k, 3)), d) + sfx;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    $$('[data-count]').forEach(el => { el.textContent = fmt(0, +(el.dataset.dec || 0)) + (el.dataset.suffix || ''); co.observe(el); });
  }

  /* Slider: one gentle sweep when it first scrolls into view, to show it can be dragged */
  if (!calm) $$('.compare').forEach(c => {
    const r = $('input', c);
    let stop = false;
    ['pointerdown', 'keydown', 'input'].forEach(ev => r.addEventListener(ev, () => { stop = true; }, { once: true }));
    new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const tick = t => {
        if (stop) return;
        const k = Math.min((t - t0) / 2200, 1), p = k < 1 ? 50 + 32 * Math.sin(k * Math.PI * 2) : 50;
        r.value = p; c.style.setProperty('--pos', p + '%');
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 }).observe(c);
  });

  /* Workflow players: <div data-player> with .pframe children (data-phase, data-label), .pcap, .pplay and a range input */
  $$('[data-player]').forEach(p => {
    const frames = $$('.pframe', p), cap = $('.pcap', p), btn = $('.pplay', p), rng = $('input', p);
    let i = 0, timer = null;
    const show = n => {
      i = (n + frames.length) % frames.length;
      frames.forEach((f, k) => f.classList.toggle('on', k === i));
      rng.value = i;
      const num = document.createElement('strong'); num.textContent = (i + 1) + ' / ' + frames.length;
      const ph = document.createElement('em'); ph.textContent = frames[i].dataset.phase;
      cap.replaceChildren(num, ph, frames[i].dataset.label);
    };
    const play = on => {
      clearInterval(timer);
      timer = on ? setInterval(() => show(i + 1), 2200) : null;
      btn.textContent = on ? 'Pause' : 'Play';
      btn.setAttribute('aria-pressed', on);
    };
    rng.addEventListener('input', () => { play(false); show(+rng.value); });
    btn.addEventListener('click', () => play(!timer));
    show(0);
    if (!calm) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { play(true); o.disconnect(); } }, { threshold: 0.5 }).observe(p);
  });
})();
