/* Case-study helpers. Load this BEFORE project.js (see the script tags in the page). */
(() => {
  'use strict';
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
    b.dataset.img = f.dataset.img;
    b.dataset.alt = f.dataset.alt || f.dataset.label;
    const s = document.createElement('span'); s.textContent = f.dataset.label; b.append(s);
    const c = document.createElement('figcaption'); c.textContent = f.dataset.cap || f.dataset.label;
    f.prepend(b); f.append(c);
    if (f.hasAttribute('data-optional')) {
      f.hidden = true;
      const t = new Image();
      t.onload = () => { f.hidden = false; refresh(); };
      t.src = f.dataset.img;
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
})();
