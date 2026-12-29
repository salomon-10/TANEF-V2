(() => {
  const bar = document.getElementById('bar');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateProgress = () => {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        menu.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        menu.focus();
      }
    });
  }

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.section-pad h2, .service-card, .program-card, .field-card, .news-grid article, .partner-logos > div, .founder-photo, .resources-image').forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
document.querySelectorAll('.contact-form').forEach(f => {
  const getBody = d => [...f.querySelectorAll('label')].map(l => {
    const labelText = l.querySelector('span')?.textContent.replace(/\*$/, '').trim() || l.firstChild.textContent.trim();
    return `${labelText}: ${d.get(l.lastElementChild.name) || ''}`;
  }).join('\n');

  f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f);
    const body = getBody(d);
    f.querySelector('[role=status]').textContent = f.dataset.note;
    location.href = `mailto:tatannenna@gmail.com?subject=${encodeURIComponent(d.get('s'))}&body=${encodeURIComponent(body)}`;
  });

  f.querySelector('.button-whatsapp')?.addEventListener('click', () => {
    if (!f.reportValidity()) return;
    const d = new FormData(f);
    const body = getBody(d);
    f.querySelector('[role=status]').textContent = document.documentElement.lang === 'en'
      ? 'WhatsApp will open with your request ready to send.'
      : 'WhatsApp va s’ouvrir avec votre demande prête à envoyer.';
    window.open(`https://wa.me/22891574486?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
  });
});
document.querySelectorAll('.news-filters button').forEach(b => b.addEventListener('click', () => {
  b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('[data-cat]').forEach(a => {
    a.hidden = b.dataset.f !== '0' && a.dataset.cat !== b.dataset.f;
    a.classList.add('in');
  });
}));
document.querySelectorAll('.doc-grid, .news-grid').forEach(g => [...g.children].forEach((c, i) => c.style.transitionDelay = `${(i % 3) * 90}ms`));
