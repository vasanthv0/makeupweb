/* ═══════════════════════════════════════════════════════════════
   VELVET TOUCH BY THALIR — script.js
   Vanilla JavaScript | No dependencies
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── Utility: query helpers ────────────────────────────────── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];


/* ═══════════════════════════════════════════════════════════════
   1. PRELOADER
   ═══════════════════════════════════════════════════════════════ */
(function initPreloader() {
  const preloader = $('#preloader');
  if (!preloader) return;

  const hide = () => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  };

  // Block scroll while loading
  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    setTimeout(hide, 600);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 600));
  }
})();


/* ═══════════════════════════════════════════════════════════════
   2. HERO PARTICLE SYSTEM
   ═══════════════════════════════════════════════════════════════ */
(function initParticles() {
  const container = $('#particles');
  if (!container) return;

  const NUM_PARTICLES = 22;

  for (let i = 0; i < NUM_PARTICLES; i++) {
    createParticle(container, true);
  }

  function createParticle(parent, initialDelay) {
    const p   = document.createElement('div');
    const size = Math.random() * 4 + 2;          // 2–6 px
    const x    = Math.random() * 100;            // % across width
    const dur  = Math.random() * 18 + 10;        // 10–28 s
    const del  = initialDelay
      ? Math.random() * dur * -1                 // stagger on load
      : 0;

    p.classList.add('particle');
    Object.assign(p.style, {
      width:           `${size}px`,
      height:          `${size}px`,
      left:            `${x}%`,
      animationDuration:  `${dur}s`,
      animationDelay:     `${del}s`,
    });

    parent.appendChild(p);

    // Recycle particle when animation ends
    p.addEventListener('animationiteration', () => {
      p.style.left = `${Math.random() * 100}%`;
    });
  }
})();


/* ═══════════════════════════════════════════════════════════════
   3. STICKY NAVBAR & ACTIVE SECTION HIGHLIGHT
   ═══════════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar   = $('#navbar');
  const navLinks = $$('.nav-link');
  const sections = $$('section[id]');

  if (!navbar) return;

  // Scroll-triggered sticky class
  const onScroll = () => {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);

    // Active nav link based on scroll position
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });

    // Back-to-top visibility
    const btn = $('#backToTop');
    if (btn) btn.classList.toggle('show', window.scrollY > 400);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ═══════════════════════════════════════════════════════════════
   4. HAMBURGER / MOBILE MENU
   ═══════════════════════════════════════════════════════════════ */
(function initMobileMenu() {
  const hamburger  = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  const mobLinks   = $$('.mob-link');

  if (!hamburger || !mobileMenu) return;

  const toggle = (forceClose = false) => {
    const isOpen = !forceClose && !mobileMenu.classList.contains('open');
    hamburger.classList.toggle('open', isOpen);
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  };

  hamburger.addEventListener('click', () => toggle());

  // Close on link click
  mobLinks.forEach(link => link.addEventListener('click', () => toggle(true)));

  // Close on outside click
  document.addEventListener('click', e => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      toggle(true);
    }
  });
})();


/* ═══════════════════════════════════════════════════════════════
   5. TYPING TEXT ANIMATION (HERO)
   ═══════════════════════════════════════════════════════════════ */
(function initTyping() {
  const el = $('#typingText');
  if (!el) return;

  const phrases = [
    'Professional Freelance Makeup Artist',
    'Bridal & Beauty Specialist',
    'Transforming Faces, Creating Memories',
    'HD Makeup | Hair Styling | Saree Draping',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let pauseTick = 0;
  const PAUSE   = 60; // ticks to pause at full phrase

  function tick() {
    const phrase = phrases[phraseIdx];

    if (!deleting) {
      charIdx++;
      el.textContent = phrase.slice(0, charIdx);
      if (charIdx === phrase.length) {
        if (pauseTick < PAUSE) { pauseTick++; }
        else { deleting = true; pauseTick = 0; }
        setTimeout(tick, 80);
      } else {
        setTimeout(tick, 65);
      }
    } else {
      charIdx--;
      el.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting   = false;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
      } else {
        setTimeout(tick, 35);
      }
    }
  }

  // Start after preloader
  setTimeout(tick, 1200);
})();


/* ═══════════════════════════════════════════════════════════════
   6. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
   ═══════════════════════════════════════════════════════════════ */
(function initReveal() {
  const revealEls = $$('.reveal-up, .reveal-left, .reveal-right');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.12,
    rootMargin: '0px 0px -60px 0px',
  });

  revealEls.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════════════════
   7. ANIMATED COUNTERS
   ═══════════════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = $$('.counter-num');
  if (!counters.length) return;

  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
  const DURATION = 2000; // ms

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const start  = performance.now();

      const step = (now) => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / DURATION, 1);
        const value    = Math.round(easeOutQuart(progress) * target);
        el.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });

  counters.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════════════════
   8. HERO PARALLAX ON SCROLL
   ═══════════════════════════════════════════════════════════════ */
(function initParallax() {
  const heroBg = $('.hero-bg');
  if (!heroBg) return;

  // Only enable on non-reduced-motion devices with decent viewport
  const mq = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 820px)');
  if (!mq.matches) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      heroBg.style.transform = `translateY(${y * 0.28}px)`;
      ticking = false;
    });
    ticking = true;
  }, { passive: true });
})();


/* ═══════════════════════════════════════════════════════════════
   9. GALLERY — FILTER + LIGHTBOX
   ═══════════════════════════════════════════════════════════════ */
(function initGallery() {
  const filterBtns = $$('.filter-btn');
  const items      = $$('.gallery-item');
  const lightbox   = $('#lightbox');
  const lbContent  = $('#lightboxContent');
  const lbClose    = $('#lightboxClose');
  const lbPrev     = $('#lightboxPrev');
  const lbNext     = $('#lightboxNext');

  /* ── Filter ── */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hide', !match);
      });
    });
  });

  /* ── Lightbox data ── */
  // Build a label array from gallery items for lightbox display
  const galleryLabels = items.map(item => {
    const btn = item.querySelector('.gallery-zoom');
    return btn ? btn.getAttribute('aria-label').replace('View ', '').replace(' fullscreen', '') : 'Makeup Look';
  });

  let currentIndex = 0;
  let visibleItems = [];

  function getVisibleItems() {
    return items.filter(item => !item.classList.contains('hide'));
  }

  function openLightbox(index) {
    visibleItems = getVisibleItems();
    currentIndex = index;
    renderLightboxContent();
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function renderLightboxContent() {
    const item      = visibleItems[currentIndex];
    const ph        = item ? item.querySelector('.gallery-placeholder') : null;
    const labelSpan = ph ? ph.querySelector('span') : null;
    const label     = labelSpan ? labelSpan.textContent : 'Makeup Look';

    // If user has replaced placeholder with actual <img>, clone it
    const img = item ? item.querySelector('img') : null;

    lbContent.innerHTML = '';

    if (img) {
      const clone = img.cloneNode();
      clone.style.cssText = 'max-width:80vw;max-height:80vh;object-fit:contain;border-radius:14px;';
      lbContent.appendChild(clone);
    } else {
      // Show a styled placeholder in lightbox
      const wrap = document.createElement('div');
      wrap.className = 'lightbox-placeholder-wrap';
      wrap.innerHTML = `
        <svg viewBox="0 0 80 80" width="60" height="60" style="margin:0 auto 0.5rem">
          <ellipse cx="40" cy="28" rx="18" ry="20" fill="rgba(201,149,108,0.3)" stroke="rgba(201,149,108,0.7)" stroke-width="1"/>
          <ellipse cx="40" cy="68" rx="30" ry="24" fill="rgba(201,149,108,0.2)" stroke="rgba(201,149,108,0.5)" stroke-width="1"/>
        </svg>
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#211a12;font-style:italic">${label}</p>
        <p style="font-size:0.7rem;letter-spacing:0.2em;text-transform:uppercase;color:rgba(33,26,18,0.5);margin-top:0.3rem">Replace with your photo</p>`;
      lbContent.appendChild(wrap);
    }
  }

  function navigate(dir) {
    visibleItems = getVisibleItems();
    currentIndex = (currentIndex + dir + visibleItems.length) % visibleItems.length;
    renderLightboxContent();
  }

  // Attach zoom button listeners
  items.forEach((item, i) => {
    const btn = item.querySelector('.gallery-zoom');
    if (btn) {
      btn.addEventListener('click', () => {
        visibleItems = getVisibleItems();
        const visibleIndex = visibleItems.indexOf(item);
        openLightbox(visibleIndex >= 0 ? visibleIndex : 0);
      });
    }
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click', () => navigate(-1));
  if (lbNext)  lbNext.addEventListener('click', () => navigate(1));

  // Close on backdrop click
  lightbox && lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   navigate(-1);
    if (e.key === 'ArrowRight')  navigate(1);
  });
})();


/* ═══════════════════════════════════════════════════════════════
   10. TESTIMONIALS AUTO-SLIDER
   ═══════════════════════════════════════════════════════════════ */
(function initTestimonials() {
  const track    = $('#testimonialsTrack');
  const prevBtn  = $('#sliderPrev');
  const nextBtn  = $('#sliderNext');
  const dotsWrap = $('#sliderDots');

  if (!track) return;

  const cards     = $$('.testimonial-card', track);
  const total     = cards.length;
  let current     = 0;
  let autoTimer   = null;
  let cardsPerView = 3;

  // Determine cards per view based on viewport
  const updateCardsPerView = () => {
    if (window.innerWidth <= 560)  cardsPerView = 1;
    else if (window.innerWidth <= 820) cardsPerView = 2;
    else cardsPerView = 3;
    goTo(current); // re-render
  };

  // Create dots
  const numDots = Math.ceil(total / cardsPerView);
  const buildDots = () => {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < Math.ceil(total / cardsPerView); i++) {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.setAttribute('role', 'listitem');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  };

  buildDots();

  function goTo(index) {
    const maxIndex   = Math.max(0, Math.ceil(total / cardsPerView) - 1);
    current          = Math.max(0, Math.min(index, maxIndex));

    // Calculate offset
    const cardWidth  = cards[0] ? cards[0].offsetWidth : 0;
    const gapSize    = 24; // 1.5rem gap in CSS
    const offset     = current * (cardWidth + gapSize) * cardsPerView;
    track.style.transform = `translateX(-${offset}px)`;

    // Update dots
    $$('.dot', dotsWrap).forEach((dot, i) => dot.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1 < Math.ceil(total / cardsPerView) ? current + 1 : 0); }
  function prev() { goTo(current - 1 >= 0 ? current - 1 : Math.ceil(total / cardsPerView) - 1); }

  if (nextBtn) nextBtn.addEventListener('click', () => { clearAutoplay(); next(); startAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { clearAutoplay(); prev(); startAutoplay(); });

  // Touch / swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) {
      clearAutoplay();
      dx > 0 ? next() : prev();
      startAutoplay();
    }
  }, { passive: true });

  function startAutoplay() {
    autoTimer = setInterval(next, 5000);
  }
  function clearAutoplay() {
    clearInterval(autoTimer);
  }

  // Pause on hover
  track.addEventListener('mouseenter', clearAutoplay);
  track.addEventListener('mouseleave', startAutoplay);

  // Respond to resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots();
      updateCardsPerView();
    }, 200);
  });

  startAutoplay();
  updateCardsPerView();
})();


/* ═══════════════════════════════════════════════════════════════
   11. CONTACT FORM VALIDATION
   ═══════════════════════════════════════════════════════════════ */
(function initContactForm() {
  const form       = $('#contactForm');
  if (!form) return;

  const fields = {
    name:    { el: $('#name'),    err: $('#nameError'),    validate: v => v.trim().length >= 2   ? '' : 'Please enter your full name.' },
    phone:   { el: $('#phone'),   err: $('#phoneError'),   validate: v => /^[\d\s\+\-\(\)]{7,}$/.test(v.trim()) ? '' : 'Please enter a valid phone number.' },
    email:   { el: $('#email'),   err: $('#emailError'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.' },
    message: { el: $('#message'), err: $('#messageError'), validate: v => v.trim().length >= 10  ? '' : 'Please enter a message (at least 10 characters).' },
  };

  const successMsg = $('#formSuccess');

  // Live validation on blur
  Object.values(fields).forEach(({ el, err, validate }) => {
    if (!el) return;
    el.addEventListener('blur', () => {
      const msg = validate(el.value);
      err.textContent = msg;
      el.classList.toggle('error', msg !== '');
    });
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const msg = validate(el.value);
        err.textContent = msg;
        el.classList.toggle('error', msg !== '');
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    Object.values(fields).forEach(({ el, err, validate }) => {
      if (!el) return;
      const msg = validate(el.value);
      err.textContent = msg;
      el.classList.toggle('error', msg !== '');
      if (msg) valid = false;
    });

    if (valid) {
      // Show success message (replace with real submission logic if needed)
      successMsg.removeAttribute('hidden');
      form.reset();
      Object.values(fields).forEach(({ el }) => el && el.classList.remove('error'));
      setTimeout(() => successMsg.setAttribute('hidden', ''), 6000);
    }
  });
})();


/* ═══════════════════════════════════════════════════════════════
   12. BACK TO TOP BUTTON
   ═══════════════════════════════════════════════════════════════ */
(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   13. SMOOTH SCROLL FOR ANCHOR LINKS
   ═══════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // navbar height compensation
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   14. FOOTER YEAR
   ═══════════════════════════════════════════════════════════════ */
(function setYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ═══════════════════════════════════════════════════════════════
   15. LAZY IMAGE LOADING (native + observer fallback)
   ═══════════════════════════════════════════════════════════════ */
(function initLazyImages() {
  // When you add real <img> tags with data-src, this will handle them
  const lazyImgs = $$('img[data-src]');
  if (!lazyImgs.length) return;

  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading
    lazyImgs.forEach(img => {
      img.src     = img.dataset.src;
      img.loading = 'lazy';
    });
  } else {
    // IntersectionObserver fallback
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img  = entry.target;
          img.src    = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    lazyImgs.forEach(img => obs.observe(img));
  }
})();


/* ═══════════════════════════════════════════════════════════════
   16. NAVBAR BACKGROUND GRADIENT ANIMATION
       (subtle animated gradient on the hero section)
   ═══════════════════════════════════════════════════════════════ */
(function initGradientShift() {
  const hero = $('.hero');
  if (!hero) return;

  let tick = 0;
  const speed = 0.004;

  function loop() {
    tick += speed;
    // Very subtle hue shift on the floating gold elements
    const hue  = Math.sin(tick) * 8;
    const elems = $$('.float-circle-1, .float-circle-2, .float-diamond', hero);
    elems.forEach(el => {
      el.style.filter = `hue-rotate(${hue}deg) brightness(${1 + Math.sin(tick * 0.7) * 0.08})`;
    });
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();


/* ═══════════════════════════════════════════════════════════════
   17. SERVICE CARD 3D TILT EFFECT (subtle)
   ═══════════════════════════════════════════════════════════════ */
(function init3DTilt() {
  const cards = $$('.service-card');
  if (!cards.length) return;

  // Disable on touch devices and reduced motion
  if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotX   = -dy * 6;
      const rotY   =  dx * 6;
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   18. GALLERY ITEM — STAGGERED REVEAL ON FILTER CHANGE
   ═══════════════════════════════════════════════════════════════ */
(function initGalleryReveal() {
  // Re-trigger reveal when filter buttons are clicked (re-animate visible items)
  const filterBtns = $$('.filter-btn');
  const items      = $$('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      let delay    = 0;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        if (match) {
          // Brief pop-in animation
          item.style.animation = 'none';
          void item.offsetWidth; // reflow
          item.style.animation = `revealPop 0.45s ${delay}ms both cubic-bezier(0.16,1,0.3,1)`;
          delay += 60;
        }
      });
    });
  });

  // Define the keyframe once via JS
  if (!document.getElementById('revealPopKF')) {
    const style = document.createElement('style');
    style.id = 'revealPopKF';
    style.textContent = `
      @keyframes revealPop {
        from { opacity: 0; transform: scale(0.93) translateY(12px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
})();
