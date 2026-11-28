/* ============================================================
   HYD DIGITAL SOLUTIONS — MAIN SCRIPT
   ============================================================ */

(function () {
  'use strict';

  /* ==========================================================
     CONFIGURATION — EDIT THESE VALUES
     ========================================================== */
  const CONFIG = {
    // WhatsApp number in international format WITHOUT + or spaces
    // Example: Pakistan 0300 1234567 → 923001234567
    whatsappNumber: '03166563864',

    // Display format (shown in UI)
    whatsappDisplay: '+92 316 6563 864',

    // Business email
    email: 'hello@hyddigitalsolutions.com',

    // Social links (replace # with real URLs)
    social: {
      linkedin: '#',
      facebook: '#',
      instagram: '#',
      github: '#'
    }
  };

  /* ==========================================================
     UTILITIES
     ========================================================== */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================
     INJECT CONFIG INTO DOM
     ========================================================== */
  function applyConfig() {
    $$('[data-wa-link]').forEach(a => {
      a.href = `https://wa.me/${CONFIG.whatsappNumber}`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    $$('[data-wa-text]').forEach(el => (el.textContent = CONFIG.whatsappDisplay));

    $$('[data-email-link]').forEach(a => {
      a.href = `mailto:${CONFIG.email}`;
    });
    $$('[data-email-text]').forEach(el => (el.textContent = CONFIG.email));

    $$('[data-social]').forEach(a => {
      const key = a.dataset.social;
      if (CONFIG.social[key]) a.href = CONFIG.social[key];
    });

    $$('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));
  }

  /* ==========================================================
     STICKY HEADER
     ========================================================== */
  function initStickyHeader() {
    const header = $('#siteHeader');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ==========================================================
     MOBILE MENU
     ========================================================== */
  function initMobileMenu() {
    const toggle = $('#navToggle');
    const links = $('#navLinks');
    if (!toggle || !links) return;

    const close = () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    $$('.nav-link, .nav-cta', links).forEach(a => {
      a.addEventListener('click', close);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
    });
  }

  /* ==========================================================
     ACTIVE NAV LINK ON SCROLL
     ========================================================== */
  function initActiveNav() {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-link');
    if (!sections.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(s => observer.observe(s));
  }

  /* ==========================================================
     SCROLL REVEAL
     ========================================================== */
  function initScrollReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (prefersReduced) {
      items.forEach(el => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    items.forEach(el => observer.observe(el));
  }

  /* ==========================================================
     FAQ ACCORDION
     ========================================================== */
  function initFAQ() {
    const items = $$('.faq-item');
    items.forEach(item => {
      const btn = $('.faq-q', item);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // close all
        items.forEach(i => {
          i.classList.remove('open');
          $('.faq-q', i)?.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ==========================================================
     BACK TO TOP
     ========================================================== */
  function initBackToTop() {
    const btn = $('#backToTop');
    if (!btn) return;

    const onScroll = () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ==========================================================
     HERO PARALLAX (desktop only)
     ========================================================== */
  function initParallax() {
    if (prefersReduced) return;
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.innerWidth < 960) return;

    const visual = $('#heroVisual');
    if (!visual) return;

    let raf = null;
    const onMove = e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = visual.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width;
        const dy = (e.clientY - cy) / rect.height;
        visual.style.transform = `translate(${dx * 18}px, ${dy * 18}px)`;
        $$('.fc-wrap', visual).forEach((card, i) => {
          const factor = (i + 1) * 0.6;
          card.style.transform = `translate(${dx * factor * 22}px, ${dy * factor * 22}px)`;
        });
        raf = null;
      });
    };

    const onLeave = () => {
      visual.style.transform = '';
      $$('.fc-wrap', visual).forEach(c => (c.style.transform = ''));
    };

    document.addEventListener('mousemove', onMove);
    visual.addEventListener('mouseleave', onLeave);
  }

  /* ==========================================================
     PARTICLES CANVAS
     ========================================================== */
  function initParticles() {
    if (prefersReduced) return;
    const canvas = $('#particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;
    let mouse = { x: -9999, y: -9999 };

    const COUNT_DENSITY = 1 / 18000; // particles per px^2
    const MAX_COUNT = 70;

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_COUNT, Math.floor(width * height * COUNT_DENSITY));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      // draw links
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const MAX = 130 * 130;
          if (d2 < MAX) {
            const alpha = 1 - d2 / MAX;
            ctx.strokeStyle = `rgba(57,123,255,${alpha * 0.22})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // slight attraction to mouse
        if (mouse.x > -100) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 180 && d > 1) {
            p.vx += (dx / d) * 0.003;
            p.vy += (dy / d) * 0.003;
          }
        }

        // dampen velocity
        p.vx *= 0.995;
        p.vy *= 0.995;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(0,212,255,0.65)';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(step);
    }

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', () => {
      mouse.x = -9999; mouse.y = -9999;
    });

    window.addEventListener('resize', resize);
    resize();
    step();

    // pause when tab hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(step);
      }
    });
  }

  /* ==========================================================
     CONTACT FORM → WHATSAPP
     ========================================================== */
  function initForm() {
    const form = $('#inquiryForm');
    if (!form) return;

    const status = $('#formStatus');

    const setError = (name, msg) => {
      const input = form.elements[name];
      if (!input) return;
      const field = input.closest('.field');
      const errEl = $(`[data-error-for="${name}"]`, form);
      if (field) field.classList.toggle('invalid', !!msg);
      if (errEl) errEl.textContent = msg || '';
    };

    const clearErrors = () => {
      ['name', 'email', 'phone', 'service', 'details'].forEach(n => setError(n, ''));
      status.textContent = '';
      status.className = 'form-status';
    };

    const validate = () => {
      let ok = true;
      const v = n => (form.elements[n]?.value || '').trim();

      if (!v('name')) { setError('name', 'Please enter your full name.'); ok = false; }
      if (!v('email')) { setError('email', 'Please enter your email address.'); ok = false; }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) {
        setError('email', 'Please enter a valid email address.'); ok = false;
      }
      if (!v('phone')) { setError('phone', 'Please enter your phone or WhatsApp number.'); ok = false; }
      else if (v('phone').replace(/\D/g, '').length < 8) {
        setError('phone', 'Please enter a valid phone number.'); ok = false;
      }
      if (!v('service')) { setError('service', 'Please select a service.'); ok = false; }
      if (!v('details')) { setError('details', 'Please describe your project.'); ok = false; }
      else if (v('details').length < 10) {
        setError('details', 'Please provide a bit more detail.'); ok = false;
      }
      return ok;
    };

    // Clear error on input
    form.addEventListener('input', e => {
      const t = e.target;
      if (t.name) setError(t.name, '');
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      clearErrors();

      if (!validate()) {
        status.textContent = 'Please fix the highlighted fields.';
        status.className = 'form-status err';
        const firstInvalid = $('.field.invalid input, .field.invalid select, .field.invalid textarea', form);
        firstInvalid?.focus();
        return;
      }

      const data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        business: form.elements.business.value.trim(),
        service: form.elements.service.value,
        details: form.elements.details.value.trim()
      };

      const lines = [
        '*New Inquiry — Hyd Digital Solutions*',
        '',
        `*Name:* ${data.name}`,
        `*Email:* ${data.email}`,
        `*Phone:* ${data.phone}`,
        data.business ? `*Business:* ${data.business}` : null,
        `*Service:* ${data.service}`,
        '',
        '*Project Details:*',
        data.details
      ].filter(Boolean).join('\n');

      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines)}`;

      status.textContent = 'Opening WhatsApp…';
      status.className = 'form-status ok';

      const win = window.open(url, '_blank', 'noopener');
      if (!win) {
        status.textContent = 'Popup blocked. Please allow popups or use the WhatsApp button.';
        status.className = 'form-status err';
      } else {
        setTimeout(() => {
          status.textContent = 'WhatsApp opened. If it did not, tap the WhatsApp button.';
        }, 800);
      }
    });
  }

  /* ==========================================================
     SMOOTH SCROLL FOR HASH LINKS (fallback)
     ========================================================== */
  function initSmoothScroll() {
    if (prefersReduced) return;
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', href);
    });
  }

  /* ==========================================================
     INIT ALL
     ========================================================== */
  function init() {
    applyConfig();
    initStickyHeader();
    initMobileMenu();
    initActiveNav();
    initScrollReveal();
    initFAQ();
    initBackToTop();
    initParallax();
    initParticles();
    initForm();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
