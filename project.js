(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Images: show the real file if it exists, otherwise keep the labelled placeholder */
  $$('[data-img]').forEach(box => {
    const img = new Image();
    img.alt = box.dataset.alt || '';
    img.onload = () => {
      $('span', box)?.remove();
      box.append(img);
      box.classList.add('has-img');
      if (box.matches('.zoom')) { box.disabled = false; box.setAttribute('aria-label', 'View larger: ' + img.alt); }
    };
    img.src = box.dataset.img;
  });

  /* Video: replace the placeholder once the file loads */
  $$('[data-video]').forEach(box => {
    const v = document.createElement('video');
    v.controls = true; v.preload = 'metadata'; v.playsInline = true;
    v.setAttribute('aria-label', box.dataset.alt || 'Video');
    if (box.dataset.poster) v.poster = box.dataset.poster;
    v.onloadedmetadata = () => { $('span', box)?.remove(); box.append(v); box.classList.add('has-img'); };
    v.src = box.dataset.video;
  });

  /* Lightbox */
  const lb = $('#lb');
  document.addEventListener('click', e => {
    const b = e.target.closest('.zoom.has-img');
    if (!b) return;
    const i = $('img', b);
    $('img', lb).src = i.src; $('img', lb).alt = i.alt;
    lb.showModal();
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });

  /* Blocks that appear only once you add <li> entries (team list, contribution) */
  $$('[data-fill]').forEach(b => { if ($('li', b)) b.hidden = false; });

  /* Optional links (e.g. repository) appear only once the href is no longer "#" */
  $$('[data-optional]').forEach(a => { if (a.getAttribute('href') !== '#') a.hidden = false; });

  /* Scroll reveal */
  const io = new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.reveal').forEach(el => io.observe(el));

  $('#year').textContent = new Date().getFullYear();
})();
