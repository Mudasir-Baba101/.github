(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Images: any element with data-img shows the real file if it exists, otherwise keeps its placeholder.
     No broken-image icons. Just drop the file at the path written in data-img (see index.html). */
  $$('[data-img]').forEach(box => {
    const img = new Image();
    img.alt = box.dataset.alt || '';
    img.onload = () => {
      $('span', box)?.remove();
      box.append(img);
      box.classList.add('has-img');
      if (box.matches('.cert')) {            // certificate thumbnails become clickable
        box.disabled = false;
        box.setAttribute('aria-label', 'View larger: ' + img.alt);
      }
    };
    img.src = box.dataset.img;
  });

  /* Lightbox for certificates */
  const lb = $('#lb');
  document.addEventListener('click', e => {
    const b = e.target.closest('.cert.has-img');
    if (!b) return;
    const i = $('img', b);
    $('img', lb).src = i.src;
    $('img', lb).alt = i.alt;
    lb.showModal();
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });

  /* Mobile menu */
  const menu = $('#menu'), toggle = $('.toggle');
  const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* Active nav link follows the visible section */
  const links = $$('a', menu);
  const setActive = id => links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    a.classList.toggle('active', on);
    on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
  const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => spy.observe($(a.getAttribute('href'))));

  /* Scroll reveal */
  const reveal = new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.reveal').forEach(el => reveal.observe(el));

  /* Project filters */
  const cards = $$('.project'), fbtns = $$('.filters button');
  fbtns.forEach(b => b.addEventListener('click', () => {
    fbtns.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    const f = b.dataset.filter;
    cards.forEach(c => {
      clearTimeout(c._t);
      if (f === 'all' || c.dataset.cat.split(' ').includes(f)) {
        c.hidden = false;
        c._t = setTimeout(() => c.classList.remove('fade'), 20);
      } else {
        c.classList.add('fade');
        c._t = setTimeout(() => { c.hidden = true; }, 200);
      }
    });
  }));

  /* Project "More details" panels */
  $$('.more-btn').forEach(b => b.addEventListener('click', () => {
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    const open = panel.hidden;
    panel.hidden = !open;
    b.setAttribute('aria-expanded', open);
    b.textContent = open ? 'Hide details' : 'More details';
  }));

  /* Back to top + last section active at the page bottom */
  const top = $('#top');
  const onScroll = () => {
    const show = scrollY > 600;
    top.hidden = false;
    top.classList.toggle('show', show);
    top.tabIndex = show ? 0 : -1;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive('contact');
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0 }));

  /* GitHub / LinkedIn links that still point to "#" should not jump the page */
  $$('a[data-placeholder]').forEach(a => a.addEventListener('click', e => {
    if (a.getAttribute('href') === '#') e.preventDefault();
  }));

  /* CV button: shown only if assets/Mohammad-Mudasir-Baba-CV.pdf exists (needs http, not file://) */
  const cv = $('.cv-link');
  fetch(cv.getAttribute('href'), { method: 'HEAD' })
    .then(r => { if (r.ok) cv.hidden = false; })
    .catch(() => {});

  /* "Other Olympiad Achievements" appears once you add <li> entries to its list in index.html */
  $$('.other-list').forEach(l => { if (l.children.length) l.closest('[hidden]').hidden = false; });

  $('#year').textContent = new Date().getFullYear();
})();
