/* ═══════════════════════════════════════════
   BUREAU AT STEPS — main.js
   Ultra-modern Architectural Agency
═══════════════════════════════════════════ */

/* ── LOADER ── */
(function initLoader() {
  const loader = document.getElementById('loader');
  const num = loader?.querySelector('.loader-num');
  if (!loader) return;
  let count = 0;
  const tick = setInterval(() => {
    count = Math.min(count + Math.floor(Math.random() * 12) + 3, 100);
    if (num) num.textContent = count + '%';
    if (count >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        loader.classList.add('done');
        setTimeout(() => loader.remove(), 900);
      }, 400);
    }
  }, 40);
})();

/* ── CUSTOM CURSOR ── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!cursor) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });

  // smooth ring follow
  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // hover detection
  document.addEventListener('mouseover', e => {
    if (e.target.matches('a, button, [data-hover]')) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.matches('a, button, [data-hover]')) {
      document.body.classList.remove('cursor-hover');
    }
  });
})();

/* ── NAVIGATION ── */
(function initNav() {
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 60);
  });

  // hamburger
  const burger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
  });
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger?.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();

/* ── PAGE ROUTING ── */
const pages = {
  accueil: document.getElementById('page-accueil'),
  projets: document.getElementById('page-projets'),
  blog: document.getElementById('page-blog'),
  contact: document.getElementById('page-contact'),
};
let currentPage = 'accueil';

function navigateTo(pageId) {
  if (pageId === currentPage) return;
  const leaving = pages[currentPage];
  const arriving = pages[pageId];
  if (!arriving) return;

  leaving?.classList.add('exit');
  setTimeout(() => {
    leaving?.classList.remove('active', 'exit');
    arriving.classList.add('active');
    currentPage = pageId;
    window.scrollTo({ top: 0 });
    updateNavActive(pageId);
    initReveal();
    if (pageId === 'projets') initFilters();
    setTimeout(() => {
      arriving.style.opacity = '';
      arriving.style.transform = '';
    }, 50);
  }, 380);
}

function updateNavActive(pageId) {
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });
}

// Bind nav links
document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(el.dataset.page);
  });
});

// Init first page
setTimeout(() => {
  pages.accueil?.classList.add('active');
  initReveal();
}, 100);

/* ── SCROLL REVEAL ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));

  // Process steps line animation
  const steps = document.querySelectorAll('.process-step');
  const stepObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.3 });
  steps.forEach(s => stepObserver.observe(s));
}

/* ── COUNT-UP ── */
function initCountUp() {
  const stats = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      let start = 0; const dur = 1800;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const prog = Math.min((timestamp - start) / dur, 1);
        const val = Math.floor(easeOut(prog) * end);
        el.textContent = val + suffix;
        if (prog < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  stats.forEach(s => observer.observe(s));
}
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

/* ── PORTFOLIO FILTERS ── */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.style.opacity = show ? '1' : '0.2';
        card.style.pointerEvents = show ? 'auto' : 'none';
      });
    });
  });
}

/* ── CONTACT FORM ── */
(function initForm() {
  document.addEventListener('submit', e => {
    if (e.target.id === 'contact-form') {
      e.preventDefault();
      const form = e.target;
      const btn = form.querySelector('.btn-submit');
      const success = document.querySelector('.form-success');
      btn.innerHTML = '<span>Envoi en cours...</span>';
      btn.disabled = true;
      setTimeout(() => {
        form.style.display = 'none';
        success?.classList.add('show');
      }, 1600);
    }
  });
})();

/* ── PARALLAX ── */
(function initParallax() {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        document.querySelectorAll('[data-parallax]').forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.3;
          el.style.transform = `translateY(${scrolled * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* ── HERO NUMBER ANIMATION ── */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initCountUp, 1800);
  // stagger hero elements
  const heroItems = document.querySelectorAll('.hero-tag, .hero-title, .hero-sub, .hero-actions');
  heroItems.forEach((el, i) => {
    el.style.animationDelay = (0.3 + i * 0.2) + 's';
  });
});

/* ── SMOOTH NUMBER TICKER for hero stats ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const nums = document.querySelectorAll('.stat-num[data-count]');
    nums.forEach(el => {
      const end = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      let start = null; const dur = 2000;
      const step = ts => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        el.textContent = Math.floor(easeOut(p) * end) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, 1400);
});

/* ── TILTING CARDS (subtle) ── */
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.service-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    card.style.transform = `perspective(600px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg)`;
  });
});
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
