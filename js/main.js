/* ═══════════════════════════════════════════════════════════════
   TUNISIA POLICY CIRCLE — Main JavaScript
   ═══════════════════════════════════════════════════════════════ */

/* ── DATA ── */
const ALBUMS = [
  {
    id: 'a1',
    title: 'Policy Circle Launch Conference',
    titleFr: 'Conférence de Lancement',
    titleAr: 'مؤتمر الإطلاق',
    year: '2023',
    category: 'conference',
    tags: ['conference', 'launch', 'policy'],
    cover: './img for media content/a1/cover.JPG',
    images: [
      './img for media content/a1/1.JPG',
      './img for media content/a1/2.JPG',
      './img for media content/a1/3.JPG',
      './img for media content/a1/4.JPG',
      './img for media content/a1/5.JPG',
      './img for media content/a1/6.JPG',
      './img for media content/a1/7.JPG',
      './img for media content/a1/8.jpg',
      './img for media content/a1/9.jpg',
    ],
    pdf: './Docs for media content/a1.pdf',
  },
  {
    id: 'a2',
    title: 'Women Leadership Workshop',
    titleFr: 'Atelier Leadership Féminin',
    titleAr: 'ورشة قيادة المرأة',
    year: '2023',
    category: 'workshop',
    tags: ['workshop', 'women', 'leadership'],
    cover: './img for media content/a2/cover.jpg',
    images: [
      './img for media content/a2/2.jpg',
      './img for media content/a2/3.jpg',
      './img for media content/a2/4.jpg',
      './img for media content/a2/5.jpg',
      './img for media content/a2/6.jpg',
      './img for media content/a2/7.png',
      './img for media content/a2/8.jpg',
    ],
    pdf: './Docs for media content/a2.pdf',
  },
  {
    id: 'a3',
    title: 'Policy Roundtable Discussion',
    titleFr: 'Table Ronde Politique',
    titleAr: 'طاولة مستديرة للسياسات',
    year: '2023',
    category: 'roundtable',
    tags: ['policy', 'discussion', 'roundtable'],
    cover: './img for media content/a3/cover.jpg',
    images: [
      './img for media content/a3/1.jpg',
      './img for media content/a3/2.jpg',
    ],
    pdf: './Docs for media content/a3.pdf',
  },
  {
    id: 'a4',
    title: 'Community Engagement Event',
    titleFr: 'Événement Communautaire',
    titleAr: 'فعالية مجتمعية',
    year: '2024',
    category: 'community',
    tags: ['community', 'engagement'],
    cover: './img for media content/a4/cover.jpg',
    images: ['./img for media content/a4/1.jpg'],
    pdf: null,
  },
  {
    id: 'a5',
    title: 'Innovation & Policy Hackathon',
    titleFr: 'Hackathon Innovation & Politique',
    titleAr: 'هاكاثون الابتكار والسياسات',
    year: '2024',
    category: 'hackathon',
    tags: ['hackathon', 'innovation', 'youth'],
    cover: './img for media content/a5/cover.JPG',
    images: [
      './img for media content/a5/1.JPG',
      './img for media content/a5/2.JPG',
      './img for media content/a5/3.JPG',
    ],
    pdf: null,
  },
  {
    id: 'a6',
    title: 'Leadership Development Summit',
    titleFr: 'Sommet de Développement Leadership',
    titleAr: 'قمة تطوير القيادة',
    year: '2024',
    category: 'conference',
    tags: ['leadership', 'summit', 'development'],
    cover: './img for media content/a6/cover.jpg',
    images: [
      './img for media content/a6/1.jpg',
      './img for media content/a6/2.jpg',
      './img for media content/a6/3.jpg',
      './img for media content/a6/4.jpg',
      './img for media content/a6/5.jpeg',
    ],
    pdf: null,
  },
  {
    id: 'a7',
    title: 'International Policy Forum',
    titleFr: 'Forum International de Politique',
    titleAr: 'منتدى السياسات الدولي',
    year: '2024',
    category: 'conference',
    tags: ['international', 'forum', 'policy'],
    cover: './img for media content/a7/cover.jpeg',
    images: [
      './img for media content/a7/1.jpeg',
      './img for media content/a7/2.jpeg',
      './img for media content/a7/3.jpeg',
      './img for media content/a7/4.jpeg',
      './img for media content/a7/5.jpeg',
    ],
    pdf: null,
  },
];

const MENTORS = [
  {
    id: 'm1',
    name: 'Mme. Azza Béjaoui',
    title: 'Professor of Accounting & Finance',
    institution: 'Higher School of Commerce of Tunis, University of Manouba',
    domain: 'finance',
    bio: 'Specialist in sustainable finance, financial risk management, and financial markets. Brings extensive academic and research experience with impactful contributions to policy-oriented financial research.',
    tags: ['Sustainable Finance', 'Risk Management', 'Financial Markets'],
    photo: './img for mentor section/mentors/mentor1.jpg',
    photoHover: './img for mentor section/mentors/mentorr1.jpg',
  },
  {
    id: 'm2',
    name: 'Dr. Teheni El Chak',
    title: 'Associate Professor of Economics',
    institution: 'Higher Institute of Management (ISG), Tunisia',
    domain: 'economics',
    bio: 'Expert in economic growth, productivity analysis, and financial development with strong research contributions in economic performance, policy evaluation, and institutional frameworks.',
    tags: ['Economic Growth', 'Productivity Analysis', 'Policy Evaluation'],
    photo: './img for mentor section/mentors/mentor2.png',
    photoHover: './img for mentor section/mentors/mentorr2.png',
  },
];

/* ── i18n ── */
const TRANSLATIONS = {
  en: {
    nav_about: 'About Us', nav_team: 'Our Team', nav_media: 'Media & Events',
    nav_mentors: 'Mentorship', nav_blog: 'Blog', nav_sponsors: 'Partners',
    hero_badge: "Tunisia's Policy Voice",
    hero_line1: 'Every voice', hero_line2: 'shapes our future.',
    hero_subtitle: 'Empowering women leaders across Tunisia and Africa through evidence-based policy, mentorship, and community-driven change.',
    hero_learn: 'Learn More', hero_contact: 'Contact Us',
    stat_members: 'Members', stat_events: 'Events', stat_mentors: 'Mentors',
    scroll_down: 'Scroll',
    about_label: 'About Us',
    about_title: 'Tunisia Policy Circle',
    about_lead: 'We are the first international representation of the American NGO <strong>The Policy Circle</strong>, established in Tunisia and across Africa.',
    about_body: 'This initiative brings together women leaders committed to finding solutions for their communities — grounded in policies that encourage creativity and initiative. Our primary goal is to promote the role of women in socio-economic life.',
    pillar_1: "Women's Leadership Promotion", pillar_2: 'Education & Awareness',
    pillar_3: 'Network & Opportunities', pillar_4: 'Advocacy for Inclusion',
    media_label: 'Media & Events', media_title: 'Our Story in Pictures',
    media_subtitle: 'Explore conferences, workshops, and community events that define who we are.',
    search_events: 'Search events...',
    filter_all: 'All', filter_conf: 'Conference', filter_ws: 'Workshop',
    filter_hack: 'Hackathon', filter_comm: 'Community',
    mentors_label: 'Mentorship Program', mentors_title: 'Meet Our Mentors',
    mentors_subtitle: 'Discover experienced national and international mentors creating academic and professional impact.',
    apply_btn: 'Apply as Mentor',
    blog_label: 'Our Blog', blog_title: 'Insights & Analysis',
    blog_subtitle: 'Policy perspectives, research insights, and community stories — coming soon.',
    sponsors_label: 'Our Partners', sponsors_title: 'Trusted By',
    footer_nav: 'Navigation', footer_contact: 'Contact',
    form_title: 'Formulaire de Candidature', form_subtitle: 'Join our mentorship network',
    form_name: 'Full Name', form_email: 'Email Address',
    form_phone: 'Phone Number', form_domain: 'Domain / Specialization',
    form_motivation: 'Short Motivation / Specialty',
    form_cv: 'CV Upload', form_cancel: 'Cancel', form_submit: 'Submit Application',
  },
  fr: {
    nav_about: 'À Propos', nav_team: 'Notre Équipe', nav_media: 'Médias & Événements',
    nav_mentors: 'Mentorat', nav_blog: 'Blog', nav_sponsors: 'Partenaires',
    hero_badge: 'La Voix Politique de Tunisie',
    hero_line1: 'Chaque voix', hero_line2: 'façonne notre avenir.',
    hero_subtitle: "Autonomiser les femmes leaders à travers la Tunisie et l'Afrique grâce à des politiques fondées sur des preuves, du mentorat et un changement communautaire.",
    hero_learn: 'En savoir plus', hero_contact: 'Nous Contacter',
    stat_members: 'Membres', stat_events: 'Événements', stat_mentors: 'Mentors',
    scroll_down: 'Défiler',
    about_label: 'À Propos',
    about_title: 'Tunisia Policy Circle',
    about_lead: 'Nous sommes la première représentation internationale de l\'ONG américaine <strong>The Policy Circle</strong>, établie en Tunisie et en Afrique.',
    about_body: "Cette initiative rassemble des femmes leaders engagées à trouver des solutions pour leurs communautés, fondées sur des politiques favorisant la créativité et l'initiative.",
    pillar_1: 'Leadership Féminin', pillar_2: 'Éducation & Sensibilisation',
    pillar_3: 'Réseau & Opportunités', pillar_4: "Plaidoyer pour l'Inclusion",
    media_label: 'Médias & Événements', media_title: 'Notre Histoire en Images',
    media_subtitle: 'Explorez conférences, ateliers et événements communautaires qui nous définissent.',
    search_events: 'Rechercher des événements...',
    filter_all: 'Tous', filter_conf: 'Conférence', filter_ws: 'Atelier',
    filter_hack: 'Hackathon', filter_comm: 'Communauté',
    mentors_label: 'Programme de Mentorat', mentors_title: 'Nos Mentors',
    mentors_subtitle: 'Découvrez des mentors nationaux et internationaux expérimentés créant un impact académique et professionnel.',
    apply_btn: 'Postuler comme Mentor',
    blog_label: 'Notre Blog', blog_title: 'Analyses & Perspectives',
    blog_subtitle: 'Perspectives politiques, analyses de recherche et histoires communautaires — bientôt disponible.',
    sponsors_label: 'Nos Partenaires', sponsors_title: 'Ils nous font confiance',
    footer_nav: 'Navigation', footer_contact: 'Contact',
    form_title: 'Formulaire de Candidature', form_subtitle: 'Rejoignez notre réseau',
    form_name: 'Nom Complet', form_email: 'Adresse Email',
    form_phone: 'Numéro de Téléphone', form_domain: 'Domaine / Spécialisation',
    form_motivation: 'Courte Motivation / Spécialité',
    form_cv: 'Télécharger CV', form_cancel: 'Annuler', form_submit: 'Soumettre la Candidature',
  },
  ar: {
    nav_about: 'من نحن', nav_team: 'فريقنا', nav_media: 'الإعلام والفعاليات',
    nav_mentors: 'الإرشاد', nav_blog: 'المدونة', nav_sponsors: 'الشركاء',
    hero_badge: 'صوت السياسات التونسية',
    hero_line1: 'كل صوت', hero_line2: 'يصنع مستقبلنا.',
    hero_subtitle: 'تمكين النساء القياديات في تونس وأفريقيا من خلال السياسات المبنية على الأدلة والإرشاد والتغيير المجتمعي.',
    hero_learn: 'اعرف المزيد', hero_contact: 'اتصل بنا',
    stat_members: 'الأعضاء', stat_events: 'الفعاليات', stat_mentors: 'الموجهون',
    scroll_down: 'انزل',
    about_label: 'من نحن',
    about_title: 'دائرة السياسات التونسية',
    about_lead: 'نحن أول تمثيل دولي للمنظمة الأمريكية غير الربحية <strong>The Policy Circle</strong>، تأسست في تونس وعبر أفريقيا.',
    about_body: 'تجمع هذه المبادرة النساء القياديات الملتزمات بإيجاد حلول لمجتمعاتهن، مبنية على سياسات تشجع الإبداع والمبادرة.',
    pillar_1: 'تعزيز القيادة النسائية', pillar_2: 'التعليم والتوعية',
    pillar_3: 'الشبكة والفرص', pillar_4: 'المناصرة للشمول',
    media_label: 'الإعلام والفعاليات', media_title: 'قصتنا بالصور',
    media_subtitle: 'استكشف المؤتمرات وورش العمل والفعاليات المجتمعية التي تعرّفنا.',
    search_events: 'البحث عن الفعاليات...',
    filter_all: 'الكل', filter_conf: 'مؤتمر', filter_ws: 'ورشة عمل',
    filter_hack: 'هاكاثون', filter_comm: 'مجتمعي',
    mentors_label: 'برنامج الإرشاد', mentors_title: 'تعرف على موجهينا',
    mentors_subtitle: 'اكتشف موجهين وطنيين ودوليين ذوي خبرة يصنعون أثراً أكاديمياً ومهنياً.',
    apply_btn: 'تقدم كموجه',
    blog_label: 'مدونتنا', blog_title: 'رؤى وتحليلات',
    blog_subtitle: 'وجهات نظر سياساتية ورؤى بحثية وقصص مجتمعية — قريباً.',
    sponsors_label: 'شركاؤنا', sponsors_title: 'يثقون بنا',
    footer_nav: 'التنقل', footer_contact: 'التواصل',
    form_title: 'استمارة الترشح', form_subtitle: 'انضم إلى شبكة الإرشاد',
    form_name: 'الاسم الكامل', form_email: 'البريد الإلكتروني',
    form_phone: 'رقم الهاتف', form_domain: 'المجال / التخصص',
    form_motivation: 'الدافع أو التخصص المختصر',
    form_cv: 'تحميل السيرة الذاتية', form_cancel: 'إلغاء', form_submit: 'إرسال الطلب',
  },
};

/* ── STATE ── */
let currentLang = 'en';
let activeAlbumFilter = 'all';
let albumSearchQuery = '';
let activeMentorDomain = 'all';
let mentorSearchQuery = '';
let galleryState = { albumIndex: 0, imgIndex: 0 };

/* ══════════════════════ INIT ══════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initLangSelector();
  renderAlbums();
  renderMentors();
  initMediaControls();
  initMentorControls();
  initGalleryModal();
  initApplyModal();
  initScrollReveal();
  initScrollSpy();
  initFileUpload();
  applyTranslations('en');
});

/* ══════════════════════ NAVIGATION ══════════════════════ */
function initNav() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const backdrop = document.getElementById('navBackdrop');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  const closeMenu = () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  if (backdrop) backdrop.addEventListener('click', closeMenu);
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
}

/* ══════════════════════ LANGUAGE SELECTOR ══════════════════════ */
function initLangSelector() {
  const langSelector = document.querySelector('.lang-selector');
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const currentLangEl = document.getElementById('currentLang');

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langSelector.classList.toggle('open');
  });

  langDropdown.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const lang = opt.dataset.lang;
      langDropdown.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      currentLangEl.textContent = lang.toUpperCase();
      currentLang = lang;
      langSelector.classList.remove('open');
      applyTranslations(lang);
      if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
      } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', lang);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!langSelector.contains(e.target)) langSelector.classList.remove('open');
  });
}

function applyTranslations(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
  });
  renderAlbums();
  renderMentors();
}

/* ══════════════════════ ALBUMS / MEDIA ══════════════════════ */
function getAlbumTitle(album) {
  if (currentLang === 'fr' && album.titleFr) return album.titleFr;
  if (currentLang === 'ar' && album.titleAr) return album.titleAr;
  return album.title;
}

function renderAlbums() {
  const grid = document.getElementById('albumsGrid');
  if (!grid) return;

  const filtered = ALBUMS.filter(a => {
    const matchFilter = activeAlbumFilter === 'all' || a.category === activeAlbumFilter;
    const q = albumSearchQuery.toLowerCase();
    const matchSearch = !q || getAlbumTitle(a).toLowerCase().includes(q) ||
      a.year.includes(q) || a.tags.some(t => t.toLowerCase().includes(q));
    return matchFilter && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><p>No events found</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((album, i) => `
    <div class="album-card reveal" style="animation-delay:${i * 0.07}s" data-album-id="${album.id}" role="button" tabindex="0" aria-label="Open ${getAlbumTitle(album)}">
      <div class="album-cover">
        <img src="${album.cover}" alt="${getAlbumTitle(album)}" loading="lazy" decoding="async" fetchpriority="low" />
        <div class="album-category-badge">${album.category}</div>
        ${album.pdf ? '<div class="album-pdf-badge">PDF</div>' : ''}
        <div class="album-overlay">
          <div class="album-overlay-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            View Gallery
          </div>
        </div>
      </div>
      <div class="album-info">
        <div class="album-title">${getAlbumTitle(album)}</div>
        <div class="album-meta">
          <span class="album-year">${album.year}</span>
          <span class="album-count">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            ${album.images.length} photos
          </span>
        </div>
        <div class="album-tags">${album.tags.map(t => `<span class="album-tag">${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.album-card').forEach(card => {
    card.addEventListener('click', () => openGallery(card.dataset.albumId));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openGallery(card.dataset.albumId); });
  });

  initRevealForNew(grid);
}

function initMediaControls() {
  document.getElementById('mediaSearch').addEventListener('input', (e) => {
    albumSearchQuery = e.target.value;
    renderAlbums();
  });
  document.getElementById('mediaFilters').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('#mediaFilters .pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeAlbumFilter = pill.dataset.filter;
    renderAlbums();
  });
}

/* ══════════════════════ GALLERY MODAL ══════════════════════ */
function initGalleryModal() {
  const modal = document.getElementById('galleryModal');
  document.getElementById('galleryClose').addEventListener('click', closeGallery);
  document.getElementById('galleryPrev').addEventListener('click', () => navigateGallery(-1));
  document.getElementById('galleryNext').addEventListener('click', () => navigateGallery(1));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeGallery(); });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') navigateGallery(-1);
    if (e.key === 'ArrowRight') navigateGallery(1);
  });
}

function openGallery(albumId) {
  const album = ALBUMS.find(a => a.id === albumId);
  if (!album) return;
  galleryState.album = album;
  galleryState.imgIndex = 0;

  document.getElementById('galleryTitle').textContent = getAlbumTitle(album);

  const pdfBtn = document.getElementById('galleryPdfBtn');
  if (album.pdf) {
    pdfBtn.href = album.pdf;
    pdfBtn.style.display = 'inline-flex';
  } else {
    pdfBtn.style.display = 'none';
  }

  renderGalleryImage();
  renderGalleryThumbs(album);

  document.getElementById('galleryModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  document.getElementById('galleryModal').classList.remove('open');
  document.body.style.overflow = '';
}

function navigateGallery(dir) {
  const { album } = galleryState;
  if (!album) return;
  galleryState.imgIndex = (galleryState.imgIndex + dir + album.images.length) % album.images.length;
  renderGalleryImage();
  updateGalleryThumbs();
}

function renderGalleryImage() {
  const { album, imgIndex } = galleryState;
  const imgEl = document.getElementById('galleryImg');
  imgEl.style.opacity = '0';
  imgEl.src = album.images[imgIndex];
  imgEl.onload = () => { imgEl.style.opacity = '1'; imgEl.style.transition = 'opacity 0.3s ease'; };
  document.getElementById('galleryCounter').textContent = `${imgIndex + 1} / ${album.images.length}`;
}

function renderGalleryThumbs(album) {
  const thumbs = document.getElementById('galleryThumbs');
  thumbs.innerHTML = album.images.map((src, i) => `
    <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
      <img src="${src}" alt="Thumbnail ${i + 1}" loading="lazy" />
    </div>
  `).join('');
  thumbs.querySelectorAll('.gallery-thumb').forEach(th => {
    th.addEventListener('click', () => {
      galleryState.imgIndex = parseInt(th.dataset.idx);
      renderGalleryImage();
      updateGalleryThumbs();
    });
  });
}

function updateGalleryThumbs() {
  document.querySelectorAll('.gallery-thumb').forEach((th, i) => {
    th.classList.toggle('active', i === galleryState.imgIndex);
  });
  const active = document.querySelector('.gallery-thumb.active');
  if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

/* ══════════════════════ MENTORS ══════════════════════ */
function renderMentors() {
  const grid = document.getElementById('mentorsGrid');
  if (!grid) return;

  const filtered = MENTORS.filter(m => {
    const matchDomain = activeMentorDomain === 'all' || m.domain === activeMentorDomain;
    const q = mentorSearchQuery.toLowerCase();
    const matchSearch = !q || m.name.toLowerCase().includes(q) ||
      m.domain.toLowerCase().includes(q) || m.bio.toLowerCase().includes(q) ||
      m.tags.some(t => t.toLowerCase().includes(q));
    return matchDomain && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg><p>No mentors found</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((mentor, i) => `
    <div class="mentor-card reveal" style="animation-delay:${i * 0.1}s">
      <div class="mentor-card-header">
        <div class="mentor-avatar">
          <img src="${mentor.photo}" alt="${mentor.name}"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
            loading="lazy"
            onmouseover="this.src='${mentor.photoHover}'"
            onmouseout="this.src='${mentor.photo}'"
          />
          <div class="mentor-avatar-fallback" style="display:none">
            ${mentor.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
          </div>
        </div>
        <div class="mentor-meta">
          <div class="mentor-name">${mentor.name}</div>
          <div class="mentor-title">${mentor.title}</div>
          <div class="mentor-institution">${mentor.institution}</div>
        </div>
        <span class="mentor-domain-badge">${mentor.domain}</span>
      </div>
      <div class="mentor-card-body">
        <p class="mentor-bio">${mentor.bio}</p>
        <div class="mentor-tags">
          ${mentor.tags.map(t => `<span class="mentor-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="mentor-card-footer">
        <a href="mailto:contact@tunisiapolicycircle.org?subject=Contact ${encodeURIComponent(mentor.name)}" class="mentor-btn mentor-btn-contact">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Contact
        </a>
        <button class="mentor-btn mentor-btn-learn" onclick="showMentorDetails('${mentor.id}')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Learn More
        </button>
      </div>
    </div>
  `).join('');

  initRevealForNew(grid);
}

function showMentorDetails(id) {
  const m = MENTORS.find(x => x.id === id);
  if (!m) return;
  showToast(`${m.name} — ${m.title}. Institution: ${m.institution}`);
}

function initMentorControls() {
  document.getElementById('mentorSearch').addEventListener('input', (e) => {
    mentorSearchQuery = e.target.value;
    renderMentors();
  });
  document.getElementById('mentorFilters').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('#mentorFilters .pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeMentorDomain = pill.dataset.domain;
    renderMentors();
  });
}

/* ══════════════════════ EMAILJS CONFIG ══════════════════════ */
// Replace these 3 values with your EmailJS credentials (see setup instructions)
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

/* ══════════════════════ APPLY MODAL ══════════════════════ */
function initApplyModal() {
  emailjs.init(EMAILJS_PUBLIC_KEY);

  const modal = document.getElementById('applyModal');
  document.getElementById('openApplyBtn').addEventListener('click', () => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('applyClose').addEventListener('click', () => closeApply());
  document.getElementById('cancelApply').addEventListener('click', () => closeApply());
  modal.addEventListener('click', (e) => { if (e.target === modal) closeApply(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeApply();
  });

  document.getElementById('applyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const name       = form.fullName.value.trim();
    const email      = form.email.value.trim();
    const phone      = form.phone.value.trim();
    const domain     = form.domain.value;
    const motivation = form.motivation.value.trim();

    if (!name || !email || !domain || !motivation) {
      showToast('Please fill in all required fields.', true);
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Sending…`;

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        applicant_name:       name,
        applicant_email:      email,
        applicant_phone:      phone || 'Not provided',
        applicant_domain:     domain,
        applicant_motivation: motivation,
        reply_to:             email,
      });

      closeApply();
      form.reset();
      document.getElementById('fileLabel').textContent = 'Click or drag to upload';
      setTimeout(() => showToast('Application submitted! We will be in touch soon.'), 300);
    } catch (err) {
      console.error('EmailJS error:', err);
      showToast('Failed to send. Please email us directly at tunisiapolicycircle@gmail.com', true);
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });
}

function closeApply() {
  document.getElementById('applyModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ══════════════════════ FILE UPLOAD ══════════════════════ */
function initFileUpload() {
  const area = document.getElementById('fileUploadArea');
  const input = document.getElementById('applyCV');
  const label = document.getElementById('fileLabel');

  input.addEventListener('change', () => {
    const f = input.files[0];
    label.textContent = f ? f.name : 'Click or drag to upload';
  });

  ['dragover', 'dragleave', 'drop'].forEach(evt => {
    area.addEventListener(evt, (e) => {
      e.preventDefault();
      if (evt === 'dragover') area.classList.add('drag');
      else area.classList.remove('drag');
      if (evt === 'drop' && e.dataTransfer.files[0]) {
        input.files = e.dataTransfer.files;
        label.textContent = e.dataTransfer.files[0].name;
      }
    });
  });
}

/* ══════════════════════ SCROLL REVEAL ══════════════════════ */
function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function initRevealForNew(parent) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.05 });
  parent.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ══════════════════════ TOAST ══════════════════════ */
let toastTimer = null;
function showToast(msg, isError = false) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.borderLeftColor = isError ? '#e05555' : 'var(--gold)';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3800);
}

/* ══════════════════════ SMOOTH SCROLL ══════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
