// ============ Mobile nav toggle ============
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('menu-open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => siteNav.classList.remove('menu-open'));
});

// ============ Dark mode toggle ============
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) body.setAttribute('data-theme', savedTheme);
else if (window.matchMedia('(prefers-color-scheme: dark)').matches) body.setAttribute('data-theme', 'dark');

themeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

// ============ Scroll reveal ============
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ============ Animated stat counters ============
const statEls = document.querySelectorAll('.stat .value[data-count]');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const end = parseInt(target.getAttribute('data-count'), 10);
    const numEl = target.querySelector('.num');
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      numEl.textContent = Math.round(eased * end);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    statObserver.unobserve(target);
  });
}, { threshold: 0.4 });
statEls.forEach(el => statObserver.observe(el));

// ============ Overall percentage ring ============
const ring = document.querySelector('.overall-ring .fg-ring');
if (ring) {
  const ringObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const offset = ring.getAttribute('data-offset');
      requestAnimationFrame(() => {
        ring.style.strokeDashoffset = offset;
      });
      ringObserver.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  ringObserver.observe(ring);
}

// ============ Skill bars ============
const skillBars = document.querySelectorAll('.skill-bar > span');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const span = entry.target;
    const width = span.getAttribute('data-width');
    requestAnimationFrame(() => { span.style.width = width + '%'; });
    skillObserver.unobserve(span);
  });
}, { threshold: 0.3 });
skillBars.forEach(el => skillObserver.observe(el));

// ============ Certificate lightbox ============
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.cert-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.getAttribute('data-full');
    lightboxImg.alt = item.querySelector('img').alt;
    lightbox.classList.add('open');
  });
});
function closeLightbox() { lightbox.classList.remove('open'); lightboxImg.src = ''; }
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ============ Blog read more toggles ============
document.querySelectorAll('.read-more').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.blog-card');
    card.classList.toggle('open');
    btn.firstChild.textContent = card.classList.contains('open') ? 'Show less ' : 'Read more ';
  });
});

// ============ Video placeholder ============
const videoCard = document.getElementById('videoCard');
function triggerVideo() {
  videoCard.querySelector('.video-caption').textContent =
    'This is a placeholder — replace with an embedded video (e.g. YouTube) or upload an MP4 in WordPress.';
}
videoCard.addEventListener('click', triggerVideo);
videoCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerVideo(); } });

// ============ Contact form (demo only) ============
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.textContent = 'Thanks! This demo form does not send data yet — connect a form plugin (e.g. WPForms or Contact Form 7) when this site is published on WordPress.';
  contactForm.reset();
});
