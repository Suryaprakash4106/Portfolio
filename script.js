/* =============================================
   SURYAPRAKASH K — PORTFOLIO SCRIPT (UPDATED)
   Fixed: Education Section Number Animation
   Corrected: CGPA 7.4 | Hackathons 3+ | Team Lead 4
============================================= */

// ── CANVAS BACKGROUND ──────────────────────
(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts;
  const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    makePts();
  }

  function makePts() {
    const n = Math.min(Math.floor(W * H / 13000), 90);
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
      r: Math.random() * 1.5 + .4, a: Math.random() * .4 + .08
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const rgb = isDark() ? '0,210,255' : '79,70,229';
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${rgb},${.07 * (1 - d / 130)})`;
          ctx.lineWidth = .5;
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
      const p = pts[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb},${p.a})`;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();

// ── THEME ──────────────────────────────────
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(t) {
  htmlEl.setAttribute('data-theme', t);
  localStorage.setItem('sp-theme', t);
  if (themeIcon) themeIcon.className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}
applyTheme(localStorage.getItem('sp-theme') || 'dark');
themeBtn?.addEventListener('click', () => applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

// ── NAV HAMBURGER ──────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  navLinks?.classList.remove('active');
  hamburger?.classList.remove('active');
}));

const mediaPreviewTriggers = [...document.querySelectorAll('.cert-preview-trigger, .pub-preview-trigger')];
const closeMediaPreviews = except => mediaPreviewTriggers.forEach(button => {
  if (button !== except) {
    button.classList.remove('is-preview-open');
    button.setAttribute('aria-expanded', 'false');
  }
});
const toggleMediaPreview = button => {
  const open = !button.classList.contains('is-preview-open');
  closeMediaPreviews(button);
  button.classList.toggle('is-preview-open', open);
  button.setAttribute('aria-expanded', String(open));
};
mediaPreviewTriggers.forEach(button => {
  button.addEventListener('click', () => {
    if (window.matchMedia('(hover: none)').matches) toggleMediaPreview(button);
  });
  button.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && button.matches('.pub-preview-trigger')) {
      event.preventDefault();
      toggleMediaPreview(button);
    }
  });
});
document.addEventListener('click', event => {
  if (!event.target.closest('.cert-preview-trigger, .pub-preview-trigger')) closeMediaPreviews();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMediaPreviews();
});

document.addEventListener('click', e => {
  if (!hamburger?.contains(e.target) && !navLinks?.contains(e.target)) {
    navLinks?.classList.remove('active');
    hamburger?.classList.remove('active');
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) cur = s.id; });
  navAnchors.forEach(a => a.classList.toggle('active-link', a.getAttribute('href') === `#${cur}`));
}, { passive: true });

// ── ROTATING PROFESSIONS ───────────────────
// ── ABOUT PHOTO 3D TILT (auto-roll + mouse-tracked hover tilt) ──
const professions = ['Full-Stack Developer', 'IoT & Automation Engineer', 'React.js Developer', 'Software Tester', 'AI App Builder'];
let profIndex = 0;
const rotEl = document.getElementById('rotatingProf');

function typeWord(word, el, done) {
  el.textContent = '';
  let i = 0;
  const t = setInterval(() => {
    if (i < word.length) el.textContent += word[i++];
    else { clearInterval(t); setTimeout(done, 1800); }
  }, 80);
}
function deleteWord(el, done) {
  const t = setInterval(() => {
    if (el.textContent.length > 0) el.textContent = el.textContent.slice(0, -1);
    else { clearInterval(t); done(); }
  }, 40);
}
function rotateProfessions() {
  typeWord(professions[profIndex % professions.length], rotEl, () => {
    deleteWord(rotEl, () => { profIndex++; rotateProfessions(); });
  });
}
if (rotEl) rotateProfessions();

// ── IMAGE POPUP ────────────────────────────
function openPopup(src) {
  const popup = document.getElementById('imagePopup');
  const img = document.getElementById('popupImage');
  if (!src || !popup || !img) return;
  img.src = src;
  popup.classList.add('active');
  document.body.style.overflow = 'hidden';
  popup.querySelector('.close-popup')?.focus();
}
function closePopup() {
  document.getElementById('imagePopup')?.classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('imagePopup')?.addEventListener('click', e => { if (e.target === e.currentTarget) closePopup(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

function swapImg(id, src) {
  const el = document.getElementById(id);
  if (!el || !src) return;
  el.style.opacity = '0';
  el.style.transition = 'opacity 0.15s ease';
  setTimeout(() => { el.src = src; el.style.opacity = '1'; }, 150);
}

// Project screenshots open in the in-page popup; thumbnails also update the card preview.
document.querySelectorAll('.project-card .proj-img-wrap img, .project-card .card-thumbs img').forEach(img => {
  const isThumbnail = Boolean(img.closest('.card-thumbs'));
  const swapMatch = img.getAttribute('onclick')?.match(/swapImg\('([^']+)'/);
  img.removeAttribute('onclick');
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', `View ${img.alt || 'project'} image larger`);

  const showImage = () => {
    if (isThumbnail && swapMatch) swapImg(swapMatch[1], img.src);
    openPopup(img.src);
  };
  img.addEventListener('click', showImage);
  img.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showImage();
    }
  });
});

// ── PROJECT CAROUSEL ───────────────────────
(function () {
  const track = document.getElementById('carTrack');
  const prevBtn = document.getElementById('carPrev');
  const nextBtn = document.getElementById('carNext');
  const dotsWrap = document.getElementById('carDots');
  if (!track) return;

  const allCards = Array.from(track.querySelectorAll('.project-card'));
  let visibleCards = [...allCards];
  let cur = 0;
  let startX = 0;

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = getMaxIndex() + 1;
    for (let i = 0; i <= Math.max(0, allCards.length - getVisible()); i++) {
      const d = document.createElement('div');
      d.className = 'car-dot' + (i === cur ? ' active' : '');
      const idx = i;
      d.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(d);
    }
  }

  function getVisible() {
    const viewport = track.parentElement;
    if (!viewport) return 1;
    const style = window.getComputedStyle(viewport);
    const innerWidth = viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (innerWidth >= 1068) return 3;
    if (innerWidth >= 680) return 2;
    return 1;
  }

  function getMaxIndex() {
    const vis = getVisible();
    const shown = visibleCards.length;
    return Math.max(0, shown - vis);
  }

  function goTo(idx) {
    const vis = getVisible();
    cur = Math.max(0, Math.min(idx, getMaxIndex()));
    const gap = 24;
    const cardEl = visibleCards.find(c => c.style.display !== 'none');
    const cardW = (cardEl?.offsetWidth || 340) + gap;
    const viewport = track.parentElement;
    const viewportStyle = viewport ? window.getComputedStyle(viewport) : null;
    const innerWidth = viewport && viewportStyle
      ? viewport.clientWidth - parseFloat(viewportStyle.paddingLeft) - parseFloat(viewportStyle.paddingRight)
      : window.innerWidth;
    if (visibleCards.length <= vis) {
      track.style.width = '100%';
      track.style.justifyContent = 'center';
      track.style.paddingLeft = '';
      track.style.transform = 'translateX(0)';
    } else {
      track.style.width = '';
      track.style.justifyContent = 'flex-start';
      track.style.paddingLeft = vis === 1 ? `${Math.max(2, (innerWidth - (cardEl?.offsetWidth || 340)) / 2)}px` : '';
      track.style.transform = `translateX(-${cur * cardW}px)`;
    }

    visibleCards.forEach((c, i) => {
      const center = cur + Math.floor(vis / 2);
      c.classList.toggle('active-card', i === (vis === 1 ? cur : center));
    });

    dotsWrap?.querySelectorAll('.car-dot').forEach((d, i) => d.classList.toggle('active', i === cur));
  }

  prevBtn?.addEventListener('click', () => goTo(cur - 1));
  nextBtn?.addEventListener('click', () => goTo(cur + 1));

  track.addEventListener('mousedown', e => { startX = e.pageX; });
  window.addEventListener('mouseup', e => {
    const diff = e.pageX - startX;
    if (Math.abs(diff) > 50 && startX !== 0) {
      goTo(diff < 0 ? cur + 1 : cur - 1);
      startX = 0;
    }
  });
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) goTo(diff < 0 ? cur + 1 : cur - 1);
    startX = 0;
  });

  let autoTimer = setInterval(() => goTo(cur + 1 > getMaxIndex() ? 0 : cur + 1), 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => goTo(cur + 1 > getMaxIndex() ? 0 : cur + 1), 5000);
  });

  window.addEventListener('resize', () => {
    buildDots();
    goTo(0);
  });

  buildDots();
  setTimeout(() => goTo(0), 100);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');

      allCards.forEach(c => {
        const cats = c.getAttribute('data-category') || '';
        const show = f === 'all' || cats.includes(f);
        c.style.display = show ? '' : 'none';
      });

      visibleCards = allCards.filter(c => c.style.display !== 'none');
      cur = 0;
      buildDots();
      setTimeout(() => goTo(0), 50);
    });
  });
})();

// ── SKILL TABS + BAR ANIMATION ─────────────
const skTabs = document.querySelectorAll('.sk-tab');
const skCards = document.querySelectorAll('.sk-card');
let barsAnimated = false;

function animateBars() {
  if (barsAnimated) return;
  barsAnimated = true;
  skCards.forEach(card => {
    const bar = card.querySelector('.sk-bar');
    if (!bar) return;
    const pct = bar.dataset.pct || '70';
    setTimeout(() => { bar.style.width = pct + '%'; }, 100);
  });
}

skTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    skTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const sk = tab.dataset.sk;
    skCards.forEach(c => {
      const cat = c.dataset.skCat || '';
      c.classList.toggle('hidden', sk !== 'all' && cat !== sk);
    });
    setTimeout(animateBars, 50);
  });
});

const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) animateBars(); });
}, { threshold: 0.2 });
const skillSec = document.getElementById('skills');
if (skillSec) skillObs.observe(skillSec);

// ── NUMBER COUNTER FOR ABOUT STATS ─────────
function animateCount(el, target, duration = 1400) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const countObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
      animateCount(el, +el.dataset.target);
    });
    countObs.unobserve(entry.target);
  });
}, { threshold: 0.4 });
const statStrip = document.querySelector('.about-stats');
if (statStrip) countObs.observe(statStrip);

// ============================================
// EDUCATION SECTION NUMBER ANIMATION
// Reads the exact number + suffix straight from the HTML
// (7.4, 85%+, 3+, 4, 82%, 79%) and preserves the suffix exactly
// as written — no more guessing / dropped "+" on combined
// suffixes like "85%+".
// ============================================

function animateStatNumber(element, originalText, index) {
  // Split into a leading numeric part and whatever suffix follows it
  // (handles "85%+", "82%", "3+", "7.4", "4", etc. generically).
  const match = originalText.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return; // not a number we know how to animate — leave as-is

  const target = parseFloat(match[1]);
  const suffix = match[2]; // e.g. "%+", "%", "+", ""
  const isDecimal = match[1].includes('.');
  const decimals = isDecimal ? match[1].split('.')[1].length : 0;

  const duration = 1400;
  const steps = 60;
  let step = 0;
  let current = 0;

  element.textContent = (isDecimal ? (0).toFixed(decimals) : '0') + suffix;

  setTimeout(() => {
    const timer = setInterval(() => {
      step++;
      current = (target / steps) * step;

      if (step >= steps) {
        element.textContent = (isDecimal ? target.toFixed(decimals) : Math.round(target)) + suffix;
        clearInterval(timer);
      } else {
        element.textContent = (isDecimal ? current.toFixed(decimals) : Math.floor(current)) + suffix;
      }
    }, duration / steps);
  }, index * 80);
}

// Main observer for education section
const educationMainObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.hasAttribute('data-edu-animated')) {
      entry.target.setAttribute('data-edu-animated', 'true');

      // Find all number elements in education section
      const allNumbers = entry.target.querySelectorAll('.ts-n');

      allNumbers.forEach((numElement, index) => {
        const originalText = numElement.textContent.trim();
        animateStatNumber(numElement, originalText, index);
      });
    }
  });
}, { threshold: 0.2 });

// Observe the education section
const educationSection = document.getElementById('education');
if (educationSection) {
  educationMainObserver.observe(educationSection);
}

// (Removed duplicate per-timeline-item observer — it re-animated the same
// .ts-n numbers as the main education observer above, causing it to read a
// mid-animation value as the new "target" and freeze on wrong numbers like
// 10%/6% instead of 82%/79%. The main observer already covers every number
// in the section, so only one observer should touch these elements.)

// ── SKILL PERCENTAGE ANIMATION ─────────────
function animateSkillPercentages() {
  const skillPercentages = document.querySelectorAll('.sk-pct');
  skillPercentages.forEach((pct, idx) => {
    const bar = pct.closest('.sk-card')?.querySelector('.sk-bar');
    let target = 70;
    if (bar && bar.getAttribute('data-pct')) {
      target = parseInt(bar.getAttribute('data-pct'));
    }
    
    let current = 0;
    const duration = 1200;
    const steps = target;
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      current++;
      if (current >= target) {
        pct.textContent = target + '%';
        clearInterval(timer);
      } else {
        pct.textContent = current + '%';
      }
    }, duration / steps);
  });
}

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.hasAttribute('data-skill-animated')) {
      entry.target.setAttribute('data-skill-animated', 'true');
      setTimeout(animateSkillPercentages, 300);
    }
  });
}, { threshold: 0.2 });

const skillsSectionEl = document.getElementById('skills');
if (skillsSectionEl) {
  skillsObserver.observe(skillsSectionEl);
}

// ── SCROLL REVEAL ──────────────────────────
const revObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 50);
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

document.querySelectorAll([
  '.timeline-item',
  '.sk-card',
  '.pub-card',
  '.cert-item',
  '.contact-card',
  '.about-content > *'
].join(',')).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${i * 0.03}s`;
  revObs.observe(el);
});

// ── CONTACT FORM ───────────────────────────
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('userName')?.value?.trim();
    const email = document.getElementById('userEmail')?.value?.trim();
    const subject = document.getElementById('userSubject')?.value?.trim() || 'Portfolio Contact';
    const msg = document.getElementById('userMsg')?.value?.trim();

    if (!name || !email || !msg) {
      formStatus.textContent = '⚠️ Please fill all required fields.';
      formStatus.style.color = '#ef4444';
      return;
    }

    const submitBtn = contactForm.querySelector('.submit-btn');
    const submitTxt = document.getElementById('submitTxt');
    const submitIco = document.getElementById('submitIco');

    submitBtn.disabled = true;
    if (submitTxt) submitTxt.textContent = 'Sending...';
    if (submitIco) submitIco.className = 'fas fa-spinner fa-spin';
    formStatus.textContent = '';

    const mailtoLink = `mailto:prakashkt2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`)}`;
    window.location.href = mailtoLink;

    setTimeout(() => {
      formStatus.textContent = '✅ Email client opened! Message ready to send.';
      formStatus.style.color = '#10b981';
      contactForm.reset();
      submitBtn.disabled = false;
      if (submitTxt) submitTxt.textContent = 'Send Message';
      if (submitIco) submitIco.className = 'fas fa-paper-plane';
      setTimeout(() => { formStatus.textContent = ''; }, 6000);
    }, 800);
  });
}

// ── BACK TO TOP ────────────────────────────
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (backToTop) backToTop.style.display = window.scrollY > 400 ? 'flex' : 'none';
}, { passive: true });
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── SMOOTH SCROLL ──────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const offset = target.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// ── FOOTER YEAR ────────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── PAGE FADE IN ───────────────────────────
document.body.style.opacity = '0';
window.addEventListener('load', () => {
  document.body.style.transition = 'opacity 0.5s ease';
  document.body.style.opacity = '1';
});
