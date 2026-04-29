/* =============================================================
   INK HUNT TATTOOS — SCRIPT.JS  (v2)
   Advanced interactions, animations, canvas ink particles,
   magnetic buttons, 3D tilt, FAQ accordion, video hero.
   ============================================================= */

(() => {
  'use strict';

  const isMobile  = window.matchMedia('(max-width: 900px)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     LOGO EMBED (base64 fallback)
     The logo is embedded as a data URI so the site works even
     without a separate logo.png file. If a real logo.png exists
     in the same folder, that will be used instead.
  ------------------------------------------------------------ */
  const LOGO_DATA_URI = 'data:image/jpeg;base64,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';

  function embedLogo() {
    const ids = ['preloaderLogo', 'navLogo', 'heroLogo', 'footLogo'];
    const test = new Image();
    test.onload  = () => ids.forEach(id => { const el = document.getElementById(id); if (el) el.src = 'logo.png'; });
    test.onerror = () => ids.forEach(id => { const el = document.getElementById(id); if (el) el.src = LOGO_DATA_URI; });
    test.src = 'logo.png';
    setTimeout(() => {
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && (!el.complete || el.naturalWidth === 0)) el.src = LOGO_DATA_URI;
      });
    }, 250);
  }
  embedLogo();

  /* ------------------------------------------------------------
     PRELOADER (with progress bar)
  ------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preBar    = document.getElementById('preBar');
  const prePct    = document.getElementById('prePct');
  const preText   = document.getElementById('preText');

  // wrap each char in a span for animation
  if (preText) {
    preText.innerHTML = preText.textContent
      .split('')
      .map((c, i) => `<span style="animation-delay:${0.05 * i}s">${c === ' ' ? '&nbsp;' : c}</span>`)
      .join('');
  }

  document.body.style.overflow = 'hidden';

  let progress = 0;
  const tickPre = setInterval(() => {
    progress += Math.random() * 8 + 4;
    if (progress > 100) progress = 100;
    if (preBar) preBar.style.width = progress + '%';
    if (prePct) prePct.innerHTML = Math.floor(progress) + '<small>%</small>';
    if (progress >= 100) clearInterval(tickPre);
  }, 100);

  function hidePreloader() {
    progress = 100;
    if (preBar) preBar.style.width = '100%';
    if (prePct) prePct.innerHTML = '100<small>%</small>';
    setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.style.overflow = 'auto';
      // Trigger first reveal pass
      window.dispatchEvent(new CustomEvent('preloaderDone'));
    }, 350);
  }

  window.addEventListener('load', () => setTimeout(hidePreloader, 1500));
  // Failsafe — never hang on preloader
  setTimeout(hidePreloader, 4000);

  /* ------------------------------------------------------------
     CUSTOM CURSOR (with state-based labels)
  ------------------------------------------------------------ */
  const cursor      = document.getElementById('cursor');
  const ring        = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  if (!isMobile && cursor && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });

    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    // Generic hover
    document.querySelectorAll('a, button, input, textarea, select, [data-cursor="hover"]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('is-hover');
        ring.classList.add('is-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hover');
        ring.classList.remove('is-hover');
      });
    });

    // "VIEW" cursor for gallery
    document.querySelectorAll('[data-cursor="view"]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('is-view');
        ring.classList.add('is-view');
        if (cursorLabel) cursorLabel.textContent = 'VIEW';
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-view');
        ring.classList.remove('is-view');
      });
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  /* ------------------------------------------------------------
     MAGNETIC BUTTONS
     Button slightly follows the cursor for a premium tactile feel.
  ------------------------------------------------------------ */
  if (!isMobile) {
    document.querySelectorAll('[data-cursor="magnetic"]').forEach(el => {
      const strength = 0.25;
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * strength;
        const dy = (e.clientY - cy) * strength;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------
     3D TILT EFFECT on cards
  ------------------------------------------------------------ */
  if (!isMobile) {
    document.querySelectorAll('[data-tilt]').forEach(el => {
      const max = 8;
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (y - 0.5) * -max;
        const ry = (x - 0.5) * max;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------
     SPLIT TEXT — wraps each word in a span for line-by-line reveal
  ------------------------------------------------------------ */
  document.querySelectorAll('.split-text').forEach(el => {
    const html = el.innerHTML;
    // Split visible text content while preserving inline tags is complex;
    // the simpler approach: wrap each whitespace-separated chunk.
    // Match runs of (HTML tag) or (non-whitespace) so we keep <span>, <em>, <br/> intact.
    const wrapped = html.replace(/(<[^>]+>|[^\s<]+)/g, (m) => {
      if (m.startsWith('<')) return m;
      return `<span class="word"><span>${m}</span></span> `;
    });
    el.innerHTML = wrapped;
  });

  /* ------------------------------------------------------------
     NAVIGATION — sticky background on scroll
  ------------------------------------------------------------ */
  const nav = document.getElementById('nav');
  const handleNavScroll = () => {
    if (window.scrollY > 60) nav.classList.add('is-scrolled');
    else                      nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ------------------------------------------------------------
     MOBILE MENU
  ------------------------------------------------------------ */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('is-open');
      navLinks.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : 'auto';
    });
    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('is-open');
        navLinks.classList.remove('is-open');
        document.body.style.overflow = 'auto';
      });
    });
  }

  /* ------------------------------------------------------------
     ANIMATED COUNTERS
  ------------------------------------------------------------ */
  const counters = document.querySelectorAll('.hero__stat-num');
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start = performance.now();
      const isLarge = target >= 1000;
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);

      function step(now) {
        const elapsed = now - start;
        const p = Math.min(elapsed / duration, 1);
        const v = Math.floor(easeOut(p) * target);
        el.textContent = isLarge ? v.toLocaleString('en-IN') + '+' : v;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = isLarge ? target.toLocaleString('en-IN') + '+' : target;
      }
      requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------
     SCROLL REVEAL
  ------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal, .split-text');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  reveals.forEach((el) => revealObs.observe(el));

  // Counters when hero stats scroll into view
  const heroBottom = document.querySelector('.hero__bottom');
  if (heroBottom) {
    const heroObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounters();
          heroObs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    heroObs.observe(heroBottom);
  }

  /* ------------------------------------------------------------
     GALLERY FILTER
  ------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.gallery__filter');
  const galItems   = document.querySelectorAll('.gal-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      galItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------
     TESTIMONIALS SLIDER
  ------------------------------------------------------------ */
  const testis  = document.querySelectorAll('.testi');
  const dots    = document.querySelectorAll('.testi-dot');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  let currentTesti = 0;
  let testiInterval;

  function showTesti(idx) {
    testis.forEach((t, i) => t.setAttribute('data-active', i === idx ? 'true' : 'false'));
    dots.forEach((d, i)   => d.classList.toggle('is-active', i === idx));
    currentTesti = idx;
  }
  function nextTesti() { showTesti((currentTesti + 1) % testis.length); }
  function prevTesti() { showTesti((currentTesti - 1 + testis.length) % testis.length); }
  function autoplay()  { clearInterval(testiInterval); testiInterval = setInterval(nextTesti, 6000); }

  prevBtn && prevBtn.addEventListener('click', () => { prevTesti(); autoplay(); });
  nextBtn && nextBtn.addEventListener('click', () => { nextTesti(); autoplay(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showTesti(i); autoplay(); }));
  autoplay();

  // Touch swipe for mobile
  const slider = document.getElementById('testiSlider');
  if (slider) {
    let touchStart = 0;
    slider.addEventListener('touchstart', (e) => { touchStart = e.changedTouches[0].screenX; }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStart;
      if (Math.abs(diff) > 50) {
        if (diff < 0) nextTesti(); else prevTesti();
        autoplay();
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------
     FAQ ACCORDION — close others when one opens
  ------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        document.querySelectorAll('.faq-item').forEach(other => {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  /* ------------------------------------------------------------
     ADMIN STORAGE — bookings saved to localStorage for the
     studio owner to view via /#admin (see admin section below).
     NOTE: localStorage is per-browser, per-device. For real
     cross-device leads, point this at Formspree/Google Sheets.
  ------------------------------------------------------------ */
  const ADMIN_PASSWORD = 'inkhunt2026';   // ← CHANGE THIS to your password
  const BOOKINGS_KEY   = 'ink_hunt_bookings';
  const ADMIN_AUTH_KEY = 'ink_hunt_admin_auth';

  function getBookings() {
    try { return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]'); }
    catch (e) { return []; }
  }
  function setBookings(list) {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
  }
  function saveBooking(data) {
    const list = getBookings();
    list.unshift({
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      ts: new Date().toISOString(),
      status: 'new',
      ...data,
    });
    setBookings(list);
    updatePendingDot();
  }

  /* ------------------------------------------------------------
     BOOKING FORM (saves to admin panel + opens WhatsApp)
  ------------------------------------------------------------ */
  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name    = document.getElementById('bName').value.trim();
      const phone   = document.getElementById('bPhone').value.trim();
      const email   = document.getElementById('bEmail').value.trim();
      const service = document.getElementById('bService').value;
      const idea    = document.getElementById('bIdea').value.trim();

      if (!name || !phone) {
        showToast('Please share your name and phone so we can get back to you.');
        return;
      }

      // Save to admin storage
      saveBooking({ name, phone, email, service, idea });

      // Build WhatsApp message
      const wa = `Hi Ink Hunt! I'd like to book a session.%0A%0A` +
                 `Name: ${encodeURIComponent(name)}%0A` +
                 `Phone: ${encodeURIComponent(phone)}%0A` +
                 (email ? `Email: ${encodeURIComponent(email)}%0A` : '') +
                 `Service: ${encodeURIComponent(service)}%0A` +
                 (idea ? `Idea: ${encodeURIComponent(idea)}` : '');
      const phoneTo = '919637392802';
      window.open(`https://wa.me/${phoneTo}?text=${wa}`, '_blank');
      showToast("Got it! Opening WhatsApp — we'll be in touch shortly ✦");
      form.reset();
    });
  }

  /* ------------------------------------------------------------
     TOAST
  ------------------------------------------------------------ */
  function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      Object.assign(toast.style, {
        position: 'fixed', bottom: '100px', left: '50%',
        transform: 'translateX(-50%) translateY(40px)',
        background: '#0a0a0a', color: '#f3ece1',
        padding: '14px 22px', border: '1px solid #d11f2f',
        borderRadius: '4px', fontFamily: "'Manrope', sans-serif",
        fontSize: '14px', letterSpacing: '.05em', zIndex: '10002',
        opacity: '0', transition: 'opacity .35s, transform .35s',
        boxShadow: '0 10px 40px rgba(209,31,47,.25)', maxWidth: '90vw'
      });
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(40px)';
    }, 3600);
  }

  /* ------------------------------------------------------------
     SMOOTH SCROLL with offset
  ------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = nav.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------
     HERO PARALLAX (subtle mouse-follow on logo)
  ------------------------------------------------------------ */
  const heroLogo = document.getElementById('heroLogo');
  const heroGlow = document.querySelector('.hero__glow');
  if (heroLogo && !isMobile) {
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      heroLogo.style.transform = `translate(${x * 14}px, ${y * 14}px)`;
      if (heroGlow) heroGlow.style.transform = `translate(calc(-50% + ${x * 30}px), calc(-50% + ${y * 30}px))`;
    });
  }

  /* ------------------------------------------------------------
     SCROLL PROGRESS BAR
  ------------------------------------------------------------ */
  const progressBar = document.createElement('div');
  Object.assign(progressBar.style, {
    position: 'fixed', top: '0', left: '0', height: '2px', width: '0%',
    background: 'linear-gradient(90deg, #d11f2f, #ff2a3a)',
    zIndex: '10000', transition: 'width .15s linear',
    boxShadow: '0 0 10px rgba(255,42,58,.6)'
  });
  document.body.appendChild(progressBar);
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (window.scrollY / docH) * 100 + '%';
  }, { passive: true });

  /* ------------------------------------------------------------
     HERO VIDEO — fade in once ready, mute toggle, pause off-screen
  ------------------------------------------------------------ */
  const heroVideo  = document.getElementById('heroVideo');
  const soundBtn   = document.getElementById('soundToggle');

  if (heroVideo) {
    // start muted (autoplay requirement); user can unmute
    heroVideo.muted = true;
    if (soundBtn) soundBtn.classList.add('is-muted');

    const onReady = () => heroVideo.classList.add('is-ready');
    if (heroVideo.readyState >= 2) onReady();
    else {
      heroVideo.addEventListener('loadeddata', onReady, { once: true });
      heroVideo.addEventListener('canplay', onReady, { once: true });
    }

    // If both sources fail, hide the video (canvas+gradient still look great)
    heroVideo.addEventListener('error', () => { heroVideo.style.display = 'none'; });

    // Pause when scrolled off-screen (saves battery)
    const heroEl = document.querySelector('.hero');
    if (heroEl) {
      const vidObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) heroVideo.play().catch(() => {});
          else                       heroVideo.pause();
        });
      }, { threshold: 0.05 });
      vidObs.observe(heroEl);
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        heroVideo.muted = !heroVideo.muted;
        soundBtn.classList.toggle('is-muted', heroVideo.muted);
        if (!heroVideo.muted) heroVideo.volume = 0.4;
      });
    }
  }

  /* ------------------------------------------------------------
     CANVAS — INK PARTICLE ANIMATION (always on, behind content)
     Simulates floating red ink/embers drifting upward.
  ------------------------------------------------------------ */
  const canvas = document.getElementById('inkCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    const PARTICLE_COUNT = isMobile ? 30 : 60;
    let mouseX = -1000, mouseY = -1000;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }

    function rand(min, max) { return Math.random() * (max - min) + min; }

    class Particle {
      constructor() { this.reset(true); }
      reset(initial) {
        this.x = rand(0, w);
        this.y = initial ? rand(0, h) : h + rand(0, 100);
        this.r = rand(1, 4);
        this.vy = rand(-0.6, -0.15);
        this.vx = rand(-0.25, 0.25);
        this.life = rand(0.4, 1);
        this.maxLife = this.life;
        // Mostly red ink, a few warm sparks
        const isRed = Math.random() < 0.85;
        this.color = isRed
          ? `209, ${Math.floor(rand(20, 80))}, ${Math.floor(rand(30, 70))}`
          : `${Math.floor(rand(220, 255))}, ${Math.floor(rand(180, 230))}, ${Math.floor(rand(140, 180))}`;
      }
      step() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= 0.0025;

        // Mouse repulsion
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 14400) { // 120px radius
          const force = (1 - dist2 / 14400) * 0.8;
          const dist = Math.sqrt(dist2) || 1;
          this.x += (dx / dist) * force;
          this.y += (dy / dist) * force;
        }

        if (this.life <= 0 || this.y < -20 || this.x < -50 || this.x > w + 50) this.reset(false);
      }
      draw() {
        const alpha = (this.life / this.maxLife) * 0.6;
        // Soft glow
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 6);
        grad.addColorStop(0, `rgba(${this.color}, ${alpha})`);
        grad.addColorStop(1, `rgba(${this.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r * 6, 0, Math.PI * 2);
        ctx.fill();
        // Hard core
        ctx.fillStyle = `rgba(${this.color}, ${alpha * 1.2})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      resize();
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      // Connections between nearby particles
      ctx.lineWidth = 0.4;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 10000) {
            const a = (1 - d2 / 10000) * 0.18;
            ctx.strokeStyle = `rgba(209, 31, 47, ${a})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        p.step(); p.draw();
      }
      requestAnimationFrame(frame);
    }

    init();
    frame();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    });

    // Mouse interaction
    if (!isMobile) {
      const heroEl = document.querySelector('.hero');
      if (heroEl) {
        heroEl.addEventListener('mousemove', (e) => {
          const rect = canvas.getBoundingClientRect();
          mouseX = e.clientX - rect.left;
          mouseY = e.clientY - rect.top;
        });
        heroEl.addEventListener('mouseleave', () => { mouseX = -1000; mouseY = -1000; });
      }
    }
  }

  /* ------------------------------------------------------------
     IMAGE FALLBACK (already handled via inline onerror, but
     this is the safety net for any img that breaks late).
  ------------------------------------------------------------ */
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      const parent = img.closest('.gal-item');
      if (parent) parent.classList.add('gal-item--fallback');
    });
  });

  /* ------------------------------------------------------------
     CONSOLE EASTER EGG
  ------------------------------------------------------------ */
  console.log('%c INK HUNT TATTOOS ', 'background:#d11f2f;color:#fff;font-size:18px;font-weight:700;padding:8px 14px;font-family:serif;');
  console.log('%c Thus Spake The Soul. ', 'color:#a8a39a;font-style:italic;font-size:13px;padding:4px 0;');
  console.log('%c Built with red ink and black coffee. ', 'color:#666;font-size:11px;');

  /* ------------------------------------------------------------
     ADMIN PANEL — accessible at yoursite.com/#admin
     Password-protected dashboard that lists every booking
     submitted on this device. Includes search, filter,
     mark-contacted, delete, and CSV export.
  ------------------------------------------------------------ */
  const adminPanel = document.getElementById('adminPanel');
  const adminLogin = document.getElementById('adminLogin');
  const adminDash  = document.getElementById('adminDash');
  const adminPwd   = document.getElementById('adminPwd');
  const adminErr   = document.getElementById('adminErr');
  const adminLoginForm = document.getElementById('adminLoginForm');
  const adminSearch = document.getElementById('adminSearch');
  const adminFilter = document.getElementById('adminFilter');
  const adminServiceFilter = document.getElementById('adminServiceFilter');
  const adminList   = document.getElementById('adminList');
  const adminEmpty  = document.getElementById('adminEmpty');
  const bookTotal   = document.getElementById('bookTotal');
  const bookNew     = document.getElementById('bookNew');

  function isAuthed() {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === '1';
  }

  function showAdmin(open) {
    if (!adminPanel) return;
    if (open) {
      adminPanel.classList.add('is-open');
      adminPanel.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (isAuthed()) {
        adminLogin.hidden = true;
        adminDash.hidden = false;
        renderBookings();
      } else {
        adminLogin.hidden = false;
        adminDash.hidden = true;
        setTimeout(() => adminPwd && adminPwd.focus(), 80);
      }
    } else {
      adminPanel.classList.remove('is-open');
      adminPanel.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = 'auto';
    }
  }

  function checkHash() {
    showAdmin(window.location.hash === '#admin');
  }
  window.addEventListener('hashchange', checkHash);
  checkHash();

  // Login
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = adminPwd.value;
      if (v === ADMIN_PASSWORD) {
        sessionStorage.setItem(ADMIN_AUTH_KEY, '1');
        adminErr.textContent = '';
        adminPwd.value = '';
        adminLogin.hidden = true;
        adminDash.hidden = false;
        renderBookings();
      } else {
        adminErr.textContent = 'Wrong password.';
        adminPwd.value = '';
        adminPwd.focus();
        // Shake animation
        adminPwd.style.animation = 'none';
        adminPwd.offsetHeight;
        adminPwd.style.animation = 'shakeX .4s';
      }
    });
  }

  // Logout
  const logoutBtn = document.getElementById('adminLogout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
      adminDash.hidden = true;
      adminLogin.hidden = false;
      setTimeout(() => adminPwd && adminPwd.focus(), 80);
    });
  }

  // Render bookings list
  function timeAgo(iso) {
    const d = new Date(iso);
    const diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60)        return 'just now';
    if (diff < 3600)      return Math.floor(diff/60) + ' min ago';
    if (diff < 86400)     return Math.floor(diff/3600) + ' hrs ago';
    if (diff < 86400 * 7) return Math.floor(diff/86400) + ' days ago';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function fullTime(iso) {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: 'numeric', minute: '2-digit', hour12: true
    });
  }
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
  const SERVICE_LABEL = {
    custom: 'Custom Tattoo', piercing: 'Body Piercing',
    cover: 'Cover-Up', touch: 'Touch-Up', other: 'Just Exploring'
  };

  function renderBookings() {
    if (!adminList) return;
    let list = getBookings();

    // Update header counts (using full list, not filtered)
    bookTotal.textContent = list.length;
    bookNew.textContent = list.filter(b => b.status === 'new').length;

    // Filter
    const q = (adminSearch.value || '').trim().toLowerCase();
    const status = adminFilter.value;
    const svc = adminServiceFilter.value;
    list = list.filter(b => {
      if (status !== 'all' && b.status !== status) return false;
      if (svc    !== 'all' && b.service !== svc)   return false;
      if (q) {
        const hay = (b.name + ' ' + b.phone + ' ' + (b.email||'') + ' ' + (b.idea||'')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (list.length === 0) {
      adminList.innerHTML = '';
      adminEmpty.hidden = false;
      return;
    }
    adminEmpty.hidden = true;

    adminList.innerHTML = list.map(b => `
      <article class="book-card" data-status="${escHtml(b.status)}" data-id="${escHtml(b.id)}">
        <div class="book-card__top">
          <div>
            <div class="book-card__time" title="${escHtml(fullTime(b.ts))}">${escHtml(timeAgo(b.ts))}</div>
            <div class="book-card__name">${escHtml(b.name)}</div>
            <div class="book-card__service">${escHtml(SERVICE_LABEL[b.service] || b.service || '—')}</div>
          </div>
          <div class="book-card__badge book-card__badge--${escHtml(b.status)}">
            ${b.status === 'new' ? 'New' : 'Done'}
          </div>
        </div>

        <div class="book-card__rows">
          <div class="book-card__row">
            <span class="book-card__row-label">Phone</span>
            <span class="book-card__row-val"><a href="tel:${escHtml(b.phone)}">${escHtml(b.phone)}</a></span>
          </div>
          ${b.email ? `
          <div class="book-card__row">
            <span class="book-card__row-label">Email</span>
            <span class="book-card__row-val"><a href="mailto:${escHtml(b.email)}">${escHtml(b.email)}</a></span>
          </div>` : ''}
        </div>

        ${b.idea ? `<div class="book-card__idea">"${escHtml(b.idea)}"</div>` : ''}

        <div class="book-card__actions">
          <a href="https://wa.me/91${escHtml((b.phone||'').replace(/\D/g,'').replace(/^91/, ''))}?text=${encodeURIComponent("Hi " + b.name + ", thanks for reaching out to Ink Hunt Tattoos! Wanted to follow up on your consultation request.")}" target="_blank" rel="noopener" class="book-card__action book-card__action--wa">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.4 5L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm5.4 14.2c-.2.6-1.2 1.1-1.7 1.2-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.4-.5-2.4-1-4-3.5-4.1-3.7-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.7.8 1.8.1.1.1.3 0 .5-.1.2-.2.3-.3.4l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1.2-.2.7-.9.9-1.2.2-.3.4-.2.7-.1.3.1 1.6.8 1.9.9.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>
            WhatsApp
          </a>
          <button class="book-card__action book-card__action--done ${b.status==='contacted'?'is-active':''}" data-act="toggle">
            ${b.status === 'contacted' ? '✓ Contacted' : 'Mark Done'}
          </button>
          <button class="book-card__action book-card__action--del" data-act="del">Delete</button>
        </div>
      </article>
    `).join('');

    // Wire up actions
    adminList.querySelectorAll('.book-card').forEach(card => {
      const id = card.dataset.id;
      card.querySelector('[data-act="toggle"]')?.addEventListener('click', () => {
        const all = getBookings();
        const idx = all.findIndex(x => x.id === id);
        if (idx > -1) {
          all[idx].status = all[idx].status === 'new' ? 'contacted' : 'new';
          setBookings(all);
          renderBookings();
          updatePendingDot();
        }
      });
      card.querySelector('[data-act="del"]')?.addEventListener('click', () => {
        if (!confirm('Delete this booking? This cannot be undone.')) return;
        const all = getBookings().filter(x => x.id !== id);
        setBookings(all);
        renderBookings();
        updatePendingDot();
      });
    });
  }

  // Search & filter listeners
  adminSearch && adminSearch.addEventListener('input', renderBookings);
  adminFilter && adminFilter.addEventListener('change', renderBookings);
  adminServiceFilter && adminServiceFilter.addEventListener('change', renderBookings);

  // Clear all
  const clearBtn = document.getElementById('adminClear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (!getBookings().length) return;
      if (confirm('Delete ALL bookings? This cannot be undone.')) {
        setBookings([]);
        renderBookings();
        updatePendingDot();
      }
    });
  }

  // Export CSV
  const exportBtn = document.getElementById('adminExport');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const list = getBookings();
      if (!list.length) { alert('No bookings to export.'); return; }
      const headers = ['Date', 'Name', 'Phone', 'Email', 'Service', 'Idea', 'Status'];
      const csv = [headers.join(',')].concat(
        list.map(b => [
          fullTime(b.ts),
          b.name || '',
          b.phone || '',
          b.email || '',
          SERVICE_LABEL[b.service] || b.service || '',
          (b.idea || '').replace(/\s+/g, ' ').trim(),
          b.status || 'new'
        ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      ).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ink-hunt-bookings-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Embed logo into admin elements too
  function setAdminLogos() {
    ['adminLogo', 'adminHeaderLogo'].forEach(id => {
      const el = document.getElementById(id);
      if (el && (!el.complete || el.naturalWidth === 0)) el.src = LOGO_DATA_URI;
    });
  }
  setTimeout(setAdminLogos, 300);

  // Pending notification dot on WhatsApp FAB
  function updatePendingDot() {
    const fab = document.querySelector('.whatsapp-fab');
    if (!fab) return;
    const newCount = getBookings().filter(b => b.status === 'new').length;
    if (newCount > 0) {
      fab.classList.add('has-pending');
      fab.setAttribute('data-count', newCount > 9 ? '9+' : newCount);
    } else {
      fab.classList.remove('has-pending');
      fab.removeAttribute('data-count');
    }
  }
  updatePendingDot();

  // Inject keyframes for shake (used on bad password)
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shakeX {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(shakeStyle);

})();
