/* ═══════════════════════════════════════════════════════════════
   THALIR SHADES BEAUTY PARLOUR — script.js
   Vanilla JavaScript | No dependencies
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── Settings you may want to change ───────────────────────── */
const WHATSAPP_NUMBER = '918015480224';          // country code + number, no "+" or spaces
const BRAND_NAME      = 'Thalir Shades';

/* ─── Utility: query helpers ────────────────────────────────── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ═══════════════════════════════════════════════════════════════
   1. PRELOADER  (with a safety timer so nobody is ever stuck on it)
   ═══════════════════════════════════════════════════════════════ */
(function initPreloader() {
  const preloader = $('#preloader');
  if (!preloader) return;

  let done = false;
  const hide = () => {
    if (done) return;
    done = true;
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    setTimeout(hide, 400);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 400));
  }

  // If something is slow (weak mobile data, blocked font…), open the site anyway after 3 s
  setTimeout(hide, 3000);
})();


/* ═══════════════════════════════════════════════════════════════
   2. HERO PARTICLES  (fewer on phones, none if animations are off)
   ═══════════════════════════════════════════════════════════════ */
(function initParticles() {
  const container = $('#particles');
  if (!container || prefersReducedMotion) return;

  const count = window.innerWidth < 600 ? 10 : 22;

  for (let i = 0; i < count; i++) {
    const p    = document.createElement('div');
    const size = Math.random() * 4 + 2;           // 2–6 px
    const dur  = Math.random() * 18 + 10;         // 10–28 s

    p.classList.add('particle');
    Object.assign(p.style, {
      width:             `${size}px`,
      height:            `${size}px`,
      left:              `${Math.random() * 100}%`,
      animationDuration: `${dur}s`,
      animationDelay:    `${-Math.random() * dur}s`,
    });
    // pick a new spot each time a particle restarts
    p.addEventListener('animationiteration', () => {
      p.style.left = `${Math.random() * 100}%`;
    });
    container.appendChild(p);
  }
})();


/* ═══════════════════════════════════════════════════════════════
   3. STICKY NAVBAR, ACTIVE LINK, BACK-TO-TOP, HERO PAUSE
   ═══════════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar   = $('#navbar');
  const navLinks = $$('.nav-link');
  const sections = $$('main section[id]');
  const backBtn  = $('#backToTop');
  if (!navbar) return;

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);

    // Which section are we in?
    let current = sections.length ? sections[0].id : '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 140) current = sec.id;
    });
    // At the very bottom the short last section can never reach the top, so force it
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4 && sections.length) {
      current = sections[sections.length - 1].id;
    }

    navLinks.forEach(link => {
      const active = link.dataset.section === current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else        link.removeAttribute('aria-current');
    });

    if (backBtn) backBtn.classList.toggle('show', y > 500);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Pause the decorative hero animations when the hero is off-screen (saves phone battery)
  const hero = $('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle('offscreen', !entry.isIntersecting);
    }).observe(hero);
  }
})();


/* ═══════════════════════════════════════════════════════════════
   4. MOBILE MENU
   ═══════════════════════════════════════════════════════════════ */
(function initMobileMenu() {
  const navbar     = $('#navbar');
  const hamburger  = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  if (!navbar || !hamburger || !mobileMenu) return;

  const setOpen = (open) => {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    navbar.classList.toggle('menu-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  hamburger.addEventListener('click', () => setOpen(!mobileMenu.classList.contains('open')));

  // Close after choosing a link
  $$('.mob-link').forEach(link => link.addEventListener('click', () => setOpen(false)));

  // Close when tapping anywhere outside the header
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) setOpen(false);
  });

  // Close with the Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setOpen(false);
      hamburger.focus();
    }
  });

  // Close if the phone is rotated / window widened into the desktop layout
  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) setOpen(false);
  });
})();


/* ═══════════════════════════════════════════════════════════════
   5. SCROLL REVEAL ANIMATIONS
   ═══════════════════════════════════════════════════════════════ */
(function initReveal() {
  const revealEls = $$('.reveal-up, .reveal-left, .reveal-right');
  if (!revealEls.length) return;

  // Old browser or animations switched off → just show everything
  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════════════════
   6. ANIMATED COUNTERS  (the real number is in the HTML, so it is
      still correct if JavaScript or animation is unavailable)
   ═══════════════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = $$('.counter-num');
  if (!counters.length || prefersReducedMotion || !('IntersectionObserver' in window)) return;

  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
  const DURATION = 1800;

  counters.forEach(el => { el.textContent = '0'; });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const start  = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / DURATION, 1);
        el.textContent = Math.round(easeOutQuart(progress) * target).toLocaleString('en-IN');
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });

  counters.forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════════════════════════════════════
   7. GALLERY — FILTER + LIGHTBOX
   ═══════════════════════════════════════════════════════════════ */
(function initGallery() {
  const grid       = $('#galleryGrid');
  if (!grid) return;

  const filterBtns = $$('.filter-btn');
  const items      = $$('.gallery-item', grid);
  const status     = $('#galleryStatus');

  const lightbox = $('#lightbox');
  const lbImg    = $('#lightboxImg');
  const lbCap    = $('#lightboxCaption');
  const lbCount  = $('#lightboxCount');
  const lbClose  = $('#lightboxClose');
  const lbPrev   = $('#lightboxPrev');
  const lbNext   = $('#lightboxNext');

  const visibleItems = () => items.filter(item => !item.hidden);

  /* ── Filter ── */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      const filter = btn.dataset.filter;
      let shown = 0;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.hidden = !match;          // hidden items leave the layout AND the tab order
        item.classList.remove('pop');
        if (match) {
          void item.offsetWidth;       // restart the fade-in
          item.style.animationDelay = `${shown * 50}ms`;
          item.classList.add('pop');
          shown++;
        }
      });

      if (status) status.textContent = `Showing ${shown} ${shown === 1 ? 'photo' : 'photos'}`;
    });
  });

  /* ── Lightbox with 3D tilt view ── */
  if (!lightbox || !lbImg) return;

  const lbStage = $('#lbStage');
  const lbCard  = $('#lbCard');
  const lbHint  = $('#lightboxHint');
  const lb3d    = $('#lightbox3d');
  const canHover = window.matchMedia('(hover: hover)').matches;
  const MAX_TILT = 12;                       // degrees of tilt toward the pointer

  let list = [];
  let index = 0;
  let opener = null;
  let is3d = !prefersReducedMotion;          // 3D is ON by default (off if the visitor asked for less motion)
  let pressed = false;                       // finger / pen currently dragging
  let raf = 0;
  let lastPoint = null;

  /* --- 3D helpers --- */
  function resetTilt() {
    cancelAnimationFrame(raf);
    raf = 0;
    lbCard.classList.remove('tracking');
    lbCard.style.transform = '';
    ['--sx', '--sy', '--gx', '--gy'].forEach(p => lbCard.style.removeProperty(p));
  }

  function applyTilt() {
    raf = 0;
    if (!lastPoint) return;
    // Measure the (un-rotated) stage, so the numbers stay stable while the card is tilted
    const r = lbStage.getBoundingClientRect();
    const clamp = v => Math.max(-0.7, Math.min(0.7, v));
    const px = clamp((lastPoint.x - r.left) / r.width  - 0.5);
    const py = clamp((lastPoint.y - r.top)  / r.height - 0.5);
    const ry =  px * MAX_TILT * 2;
    const rx = -py * MAX_TILT * 2;

    lbCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.03)`;
    lbCard.style.setProperty('--sx', `${(-ry * 1.6).toFixed(1)}px`);       // shadow slides opposite the tilt
    lbCard.style.setProperty('--sy', `${(18 + rx * 1.6).toFixed(1)}px`);
    lbCard.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);  // glare follows the pointer
    lbCard.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
  }

  function onPointerMove(e) {
    if (!is3d) return;
    if (e.pointerType !== 'mouse' && !pressed) return;   // mouse: hover; touch/pen: drag
    lastPoint = { x: e.clientX, y: e.clientY };
    lbCard.classList.add('tracking');
    lbHint.classList.add('gone');
    if (!raf) raf = requestAnimationFrame(applyTilt);
  }

  function updateHint() {
    lbHint.textContent = is3d ? (canHover ? 'Move your mouse over the photo for 3D view' : 'Drag the photo to tilt it in 3D') : '';
    lbHint.classList.remove('gone');
  }

  function set3d(on) {
    is3d = on;
    lightbox.classList.toggle('is-3d', on);
    lb3d.setAttribute('aria-pressed', String(on));
    resetTilt();
    updateHint();
  }

  function playFlip(cls) {
    if (prefersReducedMotion) return;
    lbCard.classList.remove('flip-in', 'flip-next', 'flip-prev');
    void lbCard.offsetWidth;                  // restart the animation
    lbCard.classList.add(cls);
  }

  // Mouse: tilt on hover. Finger / pen: tilt while dragging the photo.
  lbStage.addEventListener('pointermove', onPointerMove);
  lbStage.addEventListener('pointerdown', e => {
    if (!is3d || e.pointerType === 'mouse') return;
    pressed = true;
    try { lbStage.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    onPointerMove(e);
  });
  const endPress = () => { pressed = false; resetTilt(); };
  lbStage.addEventListener('pointerup', endPress);
  lbStage.addEventListener('pointercancel', endPress);
  lbStage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') resetTilt(); });

  lb3d.hidden = prefersReducedMotion;         // no 3D button if the visitor turned animations off
  lightbox.classList.toggle('is-3d', is3d);
  lb3d.addEventListener('click', () => set3d(!is3d));

  /* --- Viewer logic --- */
  function render() {
    const item = list[index];
    if (!item) return;
    const img = $('img', item);
    const cap = $('.gallery-caption', item);

    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent   = cap ? cap.textContent : '';
    lbCount.textContent = `${index + 1} / ${list.length}`;

    const single = list.length < 2;
    lbPrev.hidden = single;
    lbNext.hidden = single;

    // quietly preload the neighbours so swiping feels instant
    [-1, 1].forEach(d => {
      const n = list[(index + d + list.length) % list.length];
      const nImg = n && $('img', n);
      if (nImg) new Image().src = nImg.currentSrc || nImg.src;
    });
  }

  function open(item) {
    list   = visibleItems();
    index  = Math.max(0, list.indexOf(item));
    opener = $('.gallery-open', item);
    resetTilt();
    updateHint();
    render();
    lightbox.hidden = false;
    playFlip('flip-in');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    pressed = false;
    resetTilt();
    lbImg.removeAttribute('src');
    if (opener) opener.focus();
  }

  function go(dir) {
    if (list.length < 2) return;
    index = (index + dir + list.length) % list.length;
    resetTilt();
    render();
    playFlip(dir > 0 ? 'flip-next' : 'flip-prev');
  }

  // The whole photo is the button — big, easy tap target on phones
  items.forEach(item => {
    const btn = $('.gallery-open', item);
    if (btn) btn.addEventListener('click', () => open(item));
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', () => go(-1));
  lbNext.addEventListener('click', () => go(1));

  // Tap the dark area around the photo to close
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });

  // Keyboard: Esc, arrows, and keep Tab inside the viewer
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape')     { close(); return; }
    if (e.key === 'ArrowLeft')  { go(-1); return; }
    if (e.key === 'ArrowRight') { go(1);  return; }
    if (e.key === 'Tab') {
      const focusables = [lbClose, lb3d, lbPrev, lbNext].filter(b => !b.hidden);
      const first = focusables[0];
      const last  = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe left / right to change photo. (While 3D is on, dragging ON the photo tilts it instead,
  // so swipe from the dark area around it — or use the arrows.)
  let touchX = null;
  lightbox.addEventListener('touchstart', e => {
    touchX = (is3d && e.target.closest('.lb-stage')) ? null : e.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }, { passive: true });
})();


/* ═══════════════════════════════════════════════════════════════
   8. BOOKING FORM → opens WhatsApp with the details filled in
   ═══════════════════════════════════════════════════════════════ */
(function initBookingForm() {
  const form = $('#bookingForm');
  if (!form) return;

  const nameEl    = $('#bk-name');
  const phoneEl   = $('#bk-phone');
  const serviceEl = $('#bk-service');
  const dateEl    = $('#bk-date');
  const notesEl   = $('#bk-notes');
  const status    = $('#bookingStatus');

  // Don't allow dates in the past (uses the visitor's own local date)
  const pad = n => String(n).padStart(2, '0');
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  dateEl.min = todayStr;

  // Normalise an Indian mobile number: accepts 98765 43210, +91 98765 43210, 098765 43210
  const cleanPhone = v => {
    let d = v.replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    if (d.length === 11 && d.startsWith('0'))  d = d.slice(1);
    return d;
  };

  const rules = {
    name:  { el: nameEl,  err: $('#bk-name-err'),  check: v => v.trim().length >= 2 ? '' : 'Please enter your name.' },
    phone: { el: phoneEl, err: $('#bk-phone-err'), check: v => /^[6-9]\d{9}$/.test(cleanPhone(v)) ? '' : 'Please enter a valid 10-digit mobile number.' },
    date:  { el: dateEl,  err: $('#bk-date-err'),  check: v => (!v || v >= todayStr) ? '' : 'Please choose today or a future date.' },
  };

  const validateOne = ({ el, err, check }) => {
    const msg = check(el.value);
    err.textContent = msg;
    el.classList.toggle('error', msg !== '');
    el.setAttribute('aria-invalid', String(msg !== ''));
    return msg === '';
  };

  Object.values(rules).forEach(rule => {
    rule.el.addEventListener('blur', () => validateOne(rule));
    rule.el.addEventListener('input', () => { if (rule.el.classList.contains('error')) validateOne(rule); });
  });

  // "Book this" buttons on the service cards pre-select that service
  $$('.service-book').forEach(link => {
    link.addEventListener('click', () => {
      if (link.dataset.service) serviceEl.value = link.dataset.service;
    });
  });

  const formatDate = v => {
    const d = new Date(`${v}T00:00:00`);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  form.addEventListener('submit', e => {
    e.preventDefault();

    const allValid = Object.values(rules).map(validateOne).every(Boolean);
    if (!allValid) {
      const firstBad = Object.values(rules).find(r => r.el.classList.contains('error'));
      if (firstBad) firstBad.el.focus();
      return;
    }

    const lines = [
      `Hi ${BRAND_NAME}! I'd like to book an appointment.`,
      '',
      `Name: ${nameEl.value.trim()}`,
      `Phone: ${cleanPhone(phoneEl.value)}`,
    ];
    const serviceText = serviceEl.value ? serviceEl.selectedOptions[0].text : '';
    if (serviceText)         lines.push(`Service: ${serviceText}`);
    if (dateEl.value)        lines.push(`Preferred date: ${formatDate(dateEl.value)}`);
    if (notesEl.value.trim()) lines.push(`Message: ${notesEl.value.trim()}`);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

    const win = window.open(url, '_blank');
    if (win) { try { win.opener = null; } catch (_) { /* ignore */ } }
    else     { window.location.href = url; }   // pop-up blocked → open in this tab instead

    // Friendly confirmation + manual fallback link
    status.textContent = '';
    status.append('✦ Opening WhatsApp… If it didn\u2019t open, ');
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'tap here';
    status.append(a, '.');
    status.hidden = false;
  });
})();


/* ═══════════════════════════════════════════════════════════════
   9. FOOTER YEAR
   ═══════════════════════════════════════════════════════════════ */
(function setYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ═══════════════════════════════════════════════════════════════
   10. SERVICE CARD 3D TILT (mouse devices only)
   ═══════════════════════════════════════════════════════════════ */
(function init3DTilt() {
  const cards = $$('.service-card');
  if (!cards.length) return;
  if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width  / 2)) / (rect.width  / 2);
      const dy = (e.clientY - (rect.top  + rect.height / 2)) / (rect.height / 2);
      card.style.transform = `perspective(900px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();
