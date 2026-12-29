(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const en = root.lang.startsWith('en');
  const header = document.querySelector('.site-header');
  const heroImg = document.querySelector('.hero-image-frame img, .gallery-hero-visual img');
  const onScroll = () => {
    header?.classList.toggle('scrolled', scrollY > 20);
    if (!still && heroImg) heroImg.style.setProperty('--py', `${Math.min(scrollY * .05, 14)}px`);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!still) {
    root.classList.add('mo');
    // Titre révélé mot par mot
    const h1 = document.querySelector('.hero h1, .gallery-hero h1');
    if (h1 && !h1.children.length) {
      const text = h1.textContent.trim();
      h1.setAttribute('aria-label', text.replace(/\s+/g, ' '));
      let i = 0;
      h1.innerHTML = '';
      text.split(/([ \n]+)/).forEach(part => {
        if (/^[ \n]+$/.test(part)) return h1.append(part);
        const w = document.createElement('span'), inner = document.createElement('i');
        w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        inner.textContent = part; inner.style.setProperty('--i', i++);
        w.append(inner); h1.append(w);
      });
    }
    // Chiffres clés qui défilent
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const node = e.target.firstChild, final = node.textContent;
      const target = +final.replace(/\D/g, ''), sep = final.trim().match(/\d(\D)\d/)?.[1] || '';
      const t0 = performance.now();
      const tick = t => {
        const k = Math.min((t - t0) / 1600, 1);
        node.textContent = k === 1 ? final : String(Math.round(target * (1 - (1 - k) ** 3))).replace(/\B(?=(\d{3})+$)/g, sep);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: .6 });
    document.querySelectorAll('.proof-item strong').forEach(el => io.observe(el));
  }

  // ---- Galerie ----
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.gallery-card')];
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });

  const bar = el('div', 'view-switch');
  const wrap = el('div', 'book-wrap'), stage = el('div', 'book-stage'), book = el('div', 'book');
  const nav = el('div', 'book-nav'), prev = el('button', '', '‹'), next = el('button', '', '›'), status = el('span');
  prev.type = next.type = 'button';
  prev.setAttribute('aria-label', en ? 'Previous page' : 'Page précédente');
  next.setAttribute('aria-label', en ? 'Next page' : 'Page suivante');
  status.setAttribute('aria-live', 'polite');
  stage.append(book); nav.append(prev, status, next); wrap.append(stage, nav);
  grid.before(bar, wrap);
  const section = grid.parentElement;

  const setView = view => {
    section.classList.toggle('view-book', view === 'book');
    [...bar.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
  };
  [['book', en ? 'Flip catalogue' : 'Catalogue à feuilleter'], ['grid', en ? 'Grid' : 'Grille']].forEach(([v, label]) => {
    const b = el('button', '', label);
    b.type = 'button'; b.dataset.view = v; b.onclick = () => setView(v);
    bar.append(b);
  });

  let leaves = [], pos = 0;
  const single = matchMedia('(max-width:700px)');
  const cover = (title, sub) => {
    const p = el('div', 'page cover');
    p.append(el('strong', '', title), el('span', '', sub));
    return p;
  };
  const photo = (card, n) => {
    const p = el('div', 'page'), btn = el('button'), img = card.querySelector('img').cloneNode();
    img.loading = 'eager';
    const title = card.querySelector('strong').textContent;
    btn.type = 'button'; btn.setAttribute('aria-label', (en ? 'Enlarge: ' : 'Agrandir : ') + title);
    btn.onclick = () => card.click();
    btn.append(img);
    p.append(btn, el('h3', '', title), el('p', '', card.querySelector('.gallery-card-caption').textContent), el('small', '', n));
    return p;
  };
  const show = () => {
    const n = leaves.length;
    leaves.forEach((leaf, i) => {
      const turned = i < pos;
      leaf.classList.toggle('turned', turned);
      leaf.style.zIndex = turned ? i + 1 : n - i;
      // Seules les pages visibles restent accessibles au clavier
      leaf.children[0].inert = i !== pos;
      if (leaf.children[1]) leaf.children[1].inert = i !== pos - 1;
    });
    book.classList.toggle('at-start', pos === 0);
    const last = single.matches ? n - 1 : n;
    book.classList.toggle('at-end', !single.matches && pos === n);
    prev.disabled = pos === 0;
    next.disabled = pos >= last;
    status.textContent = `${pos + 1} / ${last + 1}`;
  };
  const build = () => {
    const list = cards.filter(c => !c.hidden);
    const pages = [cover(en ? 'Field journal' : 'Album photo', 'TANEF'), ...list.map((c, i) => photo(c, i + 1)), cover('TANEF', 'Tata Nnenna')];
    const per = single.matches ? 1 : 2;
    if (pages.length % per) pages.splice(-1, 0, cover('TANEF', ''));
    book.innerHTML = ''; leaves = []; pos = 0;
    for (let i = 0; i < pages.length; i += per) {
      const leaf = el('div', 'leaf');
      leaf.append(pages[i]);
      if (per === 2 && pages[i + 1]) { pages[i + 1].classList.add('back'); leaf.append(pages[i + 1]); }
      book.append(leaf); leaves.push(leaf);
    }
    show();
  };
  const turn = d => {
    const to = Math.max(0, Math.min(pos + d, single.matches ? leaves.length - 1 : leaves.length));
    if (to === pos) return;
    const moving = leaves[d > 0 ? pos : to];
    pos = to; show();
    moving.style.zIndex = 999;
    setTimeout(show, still ? 0 : 950);
  };
  prev.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  addEventListener('keydown', e => {
    const box = document.getElementById('lightbox');
    if (!box.hidden || !section.classList.contains('view-book') || e.target.matches('input')) return;
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });
  const swipe = (target, go) => {
    let x = null;
    target.addEventListener('pointerdown', e => x = e.clientX);
    target.addEventListener('pointerup', e => {
      if (x !== null && Math.abs(e.clientX - x) > 45) go(e.clientX < x ? 1 : -1);
      x = null;
    });
  };
  swipe(book, turn);
  const box = document.getElementById('lightbox'), big = document.getElementById('lightbox-image');
  swipe(box, d => box.querySelector(d > 0 ? '.lightbox-next' : '.lightbox-prev').click());
  big.addEventListener('load', () => { big.classList.remove('zoom'); void big.offsetWidth; big.classList.add('zoom'); });
  single.addEventListener('change', build);

  // Réorganisation animée de la grille (mesure avant le filtre, animation après)
  const filtered = () => {
    const before = new Map(cards.filter(c => !c.hidden).map(c => [c, c.getBoundingClientRect()]));
    setTimeout(() => {
      build();
      if (still || section.classList.contains('view-book')) return;
      cards.filter(c => !c.hidden).forEach(c => {
        const a = before.get(c), b = c.getBoundingClientRect();
        c.classList.add('in');
        c.animate(a ? [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }]
          : [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }],
          { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    });
  };
  document.addEventListener('click', e => { if (e.target.closest('[data-filter]')) filtered(); }, true);
  document.addEventListener('input', e => { if (e.target.id === 'gallery-search') filtered(); }, true);

  setView('book');
  build();
})();
