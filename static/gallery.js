(() => {
  const incomingPhotos = [
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.30 (2).jpeg',
      category: 'Programmes',
      title: {fr: 'Lancement de Fille Forte', en: 'Fille Forte launch'},
      caption: {fr: 'Nnenna Pedanou et des intervenants réunis autour des cartes d’affirmation.', en: 'Nnenna Pedanou and speakers gathered around the affirmation cards.'},
      alt: {fr: 'Les intervenants du lancement de Fille Forte sur scène', en: 'Speakers at the Fille Forte launch on stage'},
      keywords: 'cartes affirmations lancement fille forte affirmation cards launch'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.31.jpeg',
      category: 'Programmes',
      title: {fr: 'Une rencontre autour de Fille Forte', en: 'A Fille Forte gathering'},
      caption: {fr: 'Nnenna Pedanou échange avec les intervenants lors de la rencontre.', en: 'Nnenna Pedanou joins the speakers during the gathering.'},
      alt: {fr: 'Nnenna Pedanou assise sur scène avec deux intervenants', en: 'Nnenna Pedanou seated on stage with two speakers'},
      keywords: 'fille forte échange scène intervenants programme'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.31 (1).jpeg',
      category: 'Programmes',
      title: {fr: 'Prise de parole d’une intervenante', en: 'A speaker takes the stage'},
      caption: {fr: 'Une intervention lors de la présentation des cartes Fille Forte.', en: 'A talk during the presentation of the Fille Forte cards.'},
      alt: {fr: 'Nnenna Pedanou s’exprime au pupitre devant le visuel Fille Forte', en: 'Nnenna Pedanou speaks at a lectern in front of a Fille Forte display'},
      keywords: 'fille forte présentation pupitre cartes affirmations'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.31 (2).jpeg',
      category: 'Programmes',
      title: {fr: 'La parole aux jeunes filles', en: 'Young women share their voices'},
      caption: {fr: 'Une participante prend la parole pendant la rencontre Fille Forte.', en: 'A participant speaks during the Fille Forte gathering.'},
      alt: {fr: 'Une jeune participante parle au micro devant le visuel Fille Forte', en: 'A young participant speaks into a microphone in front of a Fille Forte display'},
      keywords: 'fille forte participante jeunes filles micro témoignage'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.31 (3).jpeg',
      category: 'Terrain',
      title: {fr: 'Une jeune intervenante au micro', en: 'A young speaker at the microphone'},
      caption: {fr: 'Une participante s’exprime au micro pendant une rencontre.', en: 'A participant speaks into a microphone during a gathering.'},
      alt: {fr: 'Une jeune femme s’exprime au micro lors d’une rencontre en plein air', en: 'A young woman speaks into a microphone at an outdoor gathering'},
      keywords: 'participante micro rencontre jeunesse prise parole'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.32 (2).jpeg',
      category: 'Programmes',
      title: {fr: 'Rencontre entre participantes', en: 'A gathering of participants'},
      caption: {fr: 'Des participantes réunies lors d’un temps de partage.', en: 'Participants come together for a time of sharing.'},
      alt: {fr: 'Quatre participantes réunies lors d’une rencontre', en: 'Four participants gathered at an event'},
      keywords: 'précieuses ses yeux partage programme participantes'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.32 (3).jpeg',
      category: 'Programmes',
      title: {fr: 'Précieuses à Ses yeux', en: 'Precious in His Sight'},
      caption: {fr: 'Les participantes réunies autour du programme Précieuses à Ses yeux.', en: 'Participants gather around the Precious in His Sight programme.'},
      alt: {fr: 'Un groupe de participantes tient des cartes devant le panneau Précieuses à Ses yeux', en: 'Participants hold cards beside a Precious in His Sight sign'},
      keywords: 'précieuses à ses yeux programme cartes femmes'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.34.jpeg',
      category: 'Programmes',
      title: {fr: 'Les participantes de Précieuses à Ses yeux', en: 'Participants in Precious in His Sight'},
      caption: {fr: 'Les participantes réunies avec leurs cartes autour du panneau Précieuses à Ses yeux.', en: 'Participants gather with their cards around the Precious in His Sight sign.'},
      alt: {fr: 'Un groupe de participantes tient des cartes autour d’un panneau Précieuses à Ses yeux', en: 'A group of participants hold cards around a Precious in His Sight sign'},
      keywords: 'précieuses à ses yeux programme participantes cartes groupe femmes'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.34 (1).jpeg',
      category: 'Portrait',
      title: {fr: 'Portrait de Nnenna Pedanou', en: 'Portrait of Nnenna Pedanou'},
      caption: {fr: 'Nnenna Pedanou lors d’une rencontre avec des jeunes.', en: 'Nnenna Pedanou at a gathering with young people.'},
      alt: {fr: 'Portrait de Nnenna Pedanou vêtue de noir', en: 'Portrait of Nnenna Pedanou dressed in black'},
      keywords: 'tata nnenna portrait nnenna pedanou'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.34 (2).jpeg',
      category: 'Terrain',
      title: {fr: 'Rencontre avec des jeunes', en: 'Gathering with young people'},
      caption: {fr: 'Un temps collectif d’échange et de partage.', en: 'A group session for discussion and sharing.'},
      alt: {fr: 'Des jeunes réunis pour une rencontre dans une salle', en: 'Young people gathered for an event in a hall'},
      keywords: 'jeunes rencontre échange partage groupe'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.34 (3).jpeg',
      category: 'Terrain',
      title: {fr: 'Programme Nehemiah Education : échange avec les jeunes', en: 'Nehemiah Education Programme: discussion with young people'},
      caption: {fr: 'Une intervention organisée à l’occasion du Programme Nehemiah Education de Compassion Togo.', en: 'A session held as part of Compassion Togo’s Nehemiah Education Programme.'},
      alt: {fr: 'Nnenna Pedanou s’adresse à un groupe de jeunes en gilets de sécurité', en: 'Nnenna Pedanou speaks to a group of young people wearing safety vests'},
      keywords: 'nehemiah education compassion togo formation jeunes intervention séance'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.34 (4).jpeg',
      category: 'Terrain',
      title: {fr: 'Programme Nehemiah Education : séance avec les participants', en: 'Nehemiah Education Programme: session with participants'},
      caption: {fr: 'Une rencontre organisée à l’occasion du Programme Nehemiah Education de Compassion Togo.', en: 'A gathering held as part of Compassion Togo’s Nehemiah Education Programme.'},
      alt: {fr: 'Une intervenante échange avec un groupe de jeunes en salle', en: 'A speaker talks with a group of young people in a hall'},
      keywords: 'nehemiah education compassion togo jeunes participants intervention échange rencontre'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.35.jpeg',
      category: 'Actualités',
      title: {fr: 'Entretien dans l’émission NEK’TAR', en: 'Interview on NEK’TAR'},
      caption: {fr: 'Nnenna Pedanou échange avec un présentateur dans l’émission de la TVT.', en: 'Nnenna Pedanou speaks with a host on the TVT programme.'},
      alt: {fr: 'Nnenna Pedanou invitée sur le plateau de l’émission NEK’TAR à la TVT', en: 'Nnenna Pedanou appearing on the NEK’TAR set at TVT'},
      keywords: 'interview nek’tar tvt émission télévision plateau'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.35 (1).jpeg',
      category: 'Actualités',
      title: {fr: 'NEK’TAR : échange sur le plateau de la TVT', en: 'NEK’TAR: conversation on the TVT set'},
      caption: {fr: 'Nnenna Pedanou participe à un échange dans l’émission NEK’TAR.', en: 'Nnenna Pedanou joins a discussion on NEK’TAR.'},
      alt: {fr: 'Nnenna Pedanou et les animateurs réunis sur le plateau de NEK’TAR à la TVT', en: 'Nnenna Pedanou and the hosts on the set of NEK’TAR at TVT'},
      keywords: 'interview nek’tar tvt émission télévision plateau'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.35 (2).jpeg',
      category: 'Terrain',
      title: {fr: 'Sensibilisation scolaire autour de Fille Forte', en: 'Fille Forte school outreach'},
      caption: {fr: 'Une rencontre avec des élèves autour des messages du programme.', en: 'A gathering with students around the programme’s messages.'},
      alt: {fr: 'Des élèves posent avec une intervenante devant une affiche Fille Forte', en: 'Students pose with a speaker beside a Fille Forte banner'},
      keywords: 'école élèves fille forte sensibilisation programme'
    },
    {
      file: 'WhatsApp Image 2026-12-27 at 13.55.35 (3).jpeg',
      category: 'Ressources',
      title: {fr: 'Cartes d’affirmation Fille Forte', en: 'Fille Forte affirmation cards'},
      caption: {fr: 'Présentation des supports consacrés à l’estime de soi et à la confiance.', en: 'Introducing resources focused on self-esteem and confidence.'},
      alt: {fr: 'Nnenna Pedanou présente plusieurs jeux de cartes Fille Forte', en: 'Nnenna Pedanou presents several Fille Forte card sets'},
      keywords: 'cartes affirmations fille forte ressources estime de soi confiance'
    },
    {
      file: 'promo_cep_sarment.jpeg',
      category: 'Programmes',
      title: {fr: 'Première promotion de CEP et Sarments', en: 'First CEP et Sarments cohort'},
      caption: {fr: 'La première promotion de CEP et Sarments réunie en extérieur.', en: 'The first CEP et Sarments cohort gathered outdoors.'},
      alt: {fr: 'Les membres de la première promotion de CEP et Sarments réunis en tee-shirts bleus', en: 'Members of the first CEP et Sarments cohort gathered in blue T-shirts'},
      keywords: 'cep sarments première promotion cohorte first cohort'
    }
  ];
  const galleryGrid = document.getElementById('gallery-grid');
  const firstImage = galleryGrid?.querySelector('.gallery-card img');
  const language = document.documentElement.lang === 'en' ? 'en' : 'fr';
  const categoryLabels = {
    Programmes: {fr: 'Programmes', en: 'Programmes'},
    Terrain: {fr: 'Terrain', en: 'Fieldwork'},
    Actualités: {fr: 'Actualités', en: 'Stories'},
    Ressources: {fr: 'Ressources', en: 'Resources'},
    Portrait: {fr: 'Portrait', en: 'Portrait'}
  };
  if (galleryGrid && firstImage) {
    const fragment = document.createDocumentFragment();
    incomingPhotos.forEach((photo, index) => {
      const title = photo.title[language];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gallery-card';
      card.dataset.category = photo.category;
      card.dataset.search = `${title} ${photo.caption[language]} ${photo.keywords}`.toLocaleLowerCase();
      card.dataset.index = String(galleryGrid.querySelectorAll('.gallery-card').length + index);
      card.setAttribute('aria-label', `${language === 'en' ? 'Open' : 'Ouvrir'}: ${title}`);

      const media = document.createElement('span');
      media.className = 'gallery-card-media';
      const image = document.createElement('img');
      image.src = new URL(photo.file, firstImage.src).href;
      image.alt = photo.alt[language];
      image.loading = 'lazy';
      const openIcon = document.createElement('span');
      openIcon.className = 'gallery-open';
      openIcon.setAttribute('aria-hidden', 'true');
      openIcon.textContent = '↗';
      media.append(image, openIcon);

      const meta = document.createElement('span');
      meta.className = 'gallery-card-meta';
      const category = document.createElement('span');
      category.className = 'gallery-category';
      category.textContent = categoryLabels[photo.category][language];
      const heading = document.createElement('strong');
      heading.textContent = title;
      const caption = document.createElement('span');
      caption.className = 'gallery-card-caption';
      caption.textContent = photo.caption[language];
      meta.append(category, heading, caption);
      card.append(media, meta);
      fragment.append(card);
    });
    galleryGrid.append(fragment);
  }

  const cards = [...document.querySelectorAll('.gallery-card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.getElementById('gallery-search');
  const count = document.getElementById('gallery-count');
  const empty = document.getElementById('gallery-empty');
  const lightbox = document.getElementById('lightbox');
  if (!cards.length || !lightbox) return;

  const image = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const category = document.getElementById('lightbox-category');
  const counter = document.getElementById('lightbox-counter');
  const closeButton = lightbox.querySelector('.lightbox-close');
  const previousButton = lightbox.querySelector('.lightbox-prev');
  const nextButton = lightbox.querySelector('.lightbox-next');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeFilter = 'all';
  let activeIndex = 0;
  let lastFocused = null;

  const visibleCards = () => cards.filter(card => !card.hidden);
  const applyFilters = () => {
    const term = (search?.value || '').trim().toLocaleLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const matchesSearch = !term || card.dataset.search.includes(term);
      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) shown++;
    });
    count.textContent = shown;
    empty.hidden = shown !== 0;
  };

  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    applyFilters();
  }));
  search?.addEventListener('input', applyFilters);

  const openAt = index => {
    const visible = visibleCards();
    if (!visible.length) return;
    activeIndex = Math.max(0, Math.min(index, visible.length - 1));
    const card = visible[activeIndex];
    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-card-meta strong');
    const cat = card.querySelector('.gallery-category');
    image.src = img.src;
    image.alt = img.alt;
    caption.textContent = title.textContent;
    category.textContent = cat.textContent;
    counter.textContent = `${activeIndex + 1} / ${visible.length}`;
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    lastFocused = document.activeElement;
    closeButton.focus();
  };
  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    image.removeAttribute('src');
    lastFocused?.focus();
  };
  const move = delta => openAt((activeIndex + delta + visibleCards().length) % visibleCards().length);

  cards.forEach(card => card.addEventListener('click', () => {
    const visible = visibleCards();
    openAt(visible.indexOf(card));
  }));
  closeButton.addEventListener('click', close);
  previousButton.addEventListener('click', () => move(-1));
  nextButton.addEventListener('click', () => move(1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'Tab') {
      const focusable = [closeButton, previousButton, nextButton];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    }), {threshold: .08});
    cards.forEach(card => { card.classList.add('reveal'); observer.observe(card); });
  }
  applyFilters();
})();