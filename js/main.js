/* ============================================
   Le Méridien Merveilleux — Dark Cinematic JS
   ============================================ */

(function () {
  'use strict';

  // =============================================
  // CUSTOM CURSOR
  // =============================================
  const cursor = document.getElementById('cursor');

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.body.classList.add('cursor-ready');

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Section background detection for cursor color
    let cursorOnLight = false;
    let sectionCheckCounter = 0;

    function checkCursorSection() {
      // Throttle: check every 4 frames (~15fps) for performance
      sectionCheckCounter++;
      if (sectionCheckCounter % 4 !== 0) return;

      const el = document.elementFromPoint(mouseX, mouseY);
      if (!el) return;

      const section = el.closest('.light-section, .section, .footer, .navbar');
      const isLight = section && section.classList.contains('light-section');

      if (isLight !== cursorOnLight) {
        cursorOnLight = isLight;
        document.body.classList.toggle('cursor-on-light', isLight);
      }
    }

    function updateCursor() {
      // Dot follows immediately
      dotX = mouseX;
      dotY = mouseY;
      // Ring follows with lerp
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      dot.style.left = dotX + 'px';
      dot.style.top = dotY + 'px';
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';

      checkCursorSection();

      requestAnimationFrame(updateCursor);
    }
    requestAnimationFrame(updateCursor);

    // Hover detection for interactive elements
    const hoverTargets = 'a, button, input, textarea, [role="button"], .service-card, .benefit-item, .dot';

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        document.body.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        document.body.classList.remove('cursor-hover');
      }
    });

    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));
  }

  // =============================================
  // SCROLL PROGRESS BAR
  // =============================================
  const scrollProgress = document.getElementById('scroll-progress');

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  }

  // =============================================
  // NAVBAR SCROLL BEHAVIOR
  // =============================================
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Combined scroll handler (throttled via rAF)
  let scrollTicking = false;

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        updateNavbar();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  // =============================================
  // HERO MOUSE GRADIENT TRACKING
  // =============================================
  const heroBg = document.querySelector('.hero-bg');

  if (heroBg) {
    let heroMouseX = 70, heroMouseY = 50;
    let targetX = 70, targetY = 50;

    document.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    });

    function updateHeroBg() {
      heroMouseX += (targetX - heroMouseX) * 0.02;
      heroMouseY += (targetY - heroMouseY) * 0.02;

      heroBg.style.background = `radial-gradient(
        ellipse 80% 60% at ${heroMouseX}% ${heroMouseY}%,
        rgba(196, 149, 106, 0.07) 0%,
        transparent 70%
      )`;

      requestAnimationFrame(updateHeroBg);
    }
    requestAnimationFrame(updateHeroBg);
  }

  // =============================================
  // HERO CINEMATIC ENTRANCE
  // =============================================
  function initHeroAnimation() {
    const heroTitle = document.querySelector('.hero-title[data-split]');
    const heroEyebrow = document.querySelector('.hero-eyebrow');
    const heroText = document.querySelector('.hero-text');
    const heroCta = document.querySelector('.hero-content .btn');
    const heroImage = document.querySelector('.hero-image');
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');

    if (!heroTitle) return;

    // Split title into individual characters
    const html = heroTitle.innerHTML;
    const lines = html.split('<br>');
    let charIndex = 0;

    heroTitle.innerHTML = lines.map(line => {
      const chars = line.trim().split('').map(char => {
        if (char === ' ') {
          return '<span class="char-space"> </span>';
        }
        const span = `<span class="char" style="transition-delay:${0.5 + charIndex * 0.04}s">${char}</span>`;
        charIndex++;
        return span;
      }).join('');
      return '<span class="title-line">' + chars + '</span>';
    }).join('');

    // Sequenced animation timeline
    setTimeout(() => {
      // 1. Eyebrow fade in
      heroEyebrow.style.transition = 'opacity 0.6s var(--ease)';
      heroEyebrow.style.opacity = '1';

      // 2. Title chars reveal
      setTimeout(() => {
        heroTitle.querySelectorAll('.char').forEach(char => {
          char.classList.add('visible');
        });
      }, 200);

      // 3. Text fade in
      setTimeout(() => {
        heroText.style.transition = 'opacity 0.7s var(--ease), transform 0.7s var(--ease)';
        heroText.style.opacity = '1';
        heroText.style.transform = 'translateY(0)';
      }, 800);

      // 4. CTA button
      setTimeout(() => {
        heroCta.style.transition = 'opacity 0.6s var(--ease), transform 0.6s var(--ease)';
        heroCta.style.opacity = '1';
        heroCta.style.transform = 'translateY(0) scale(1)';
      }, 1100);

      // 5. Hero image circle reveal
      setTimeout(() => {
        if (heroImage) heroImage.classList.add('revealed');
      }, 600);


      // 7. Scroll indicator
      setTimeout(() => {
        if (scrollIndicator) {
          scrollIndicator.style.transition = 'opacity 0.8s var(--ease)';
          scrollIndicator.style.opacity = '1';
        }
      }, 2000);

    }, 500); // Initial suspense delay
  }

  // =============================================
  // =============================================
  // WORD-BY-WORD REVEAL (Introduction)
  // =============================================
  function initWordReveal() {
    const quoteEl = document.querySelector('[data-word-reveal]');
    if (!quoteEl) return;

    const text = quoteEl.textContent.trim();
    const words = text.split(/\s+/);

    quoteEl.innerHTML = words.map((word, i) => {
      return `<span class="word" style="transition-delay:${i * 0.05}s">${word}</span>`;
    }).join(' ');

    const divider = document.querySelector('.intro-divider');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          quoteEl.querySelectorAll('.word').forEach(w => w.classList.add('visible'));
          setTimeout(() => {
            if (divider) divider.classList.add('visible');
          }, words.length * 50 + 200);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(quoteEl);
  }

  // =============================================
  // SCROLL REVEAL (Generic)
  // =============================================
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  }

  // =============================================
  // TIMELINE LINE DRAW
  // =============================================
  function initTimeline() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;

    const line = timeline.querySelector('.timeline-line');
    const items = timeline.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          line.classList.add('drawn');
          items.forEach(item => item.classList.add('visible'));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(timeline);
  }

  // =============================================
  // BENEFITS STAGGER ANIMATION
  // =============================================
  function initBenefits() {
    const benefits = document.querySelectorAll('.benefit-item');
    if (!benefits.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    benefits.forEach(el => observer.observe(el));
  }

  // =============================================
  // COUNTER ANIMATION (Le Shiatsu Stats)
  // =============================================
  function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
  }

  function animateCounter(el, target) {
    const duration = 2500;
    const startTime = performance.now();

    el.classList.add('counting');
    setTimeout(() => el.classList.remove('counting'), 300);

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  // =============================================
  // SMOOTH SCROLL NAVIGATION
  // =============================================
  function initSmoothScroll() {
    const allNavLinks = document.querySelectorAll('.nav-link, .nav-cta, .hero-content .btn[href="#contact"]');

    allNavLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        e.preventDefault();
        const targetEl = document.querySelector(href);
        if (targetEl) {
          const offset = 80;
          const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
        closeMobileMenu();
      });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('.section[id]');

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + id || (id === 'intro' && href === '#hero')) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

    sections.forEach(s => sectionObserver.observe(s));
  }

  // =============================================
  // HAMBURGER MENU
  // =============================================
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
  }

  function initMobileMenu() {
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('active');
      if (isOpen) {
        closeMobileMenu();
      } else {
        hamburger.classList.add('active');
        mobileMenu.classList.add('active');
        document.body.classList.add('menu-open');
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetEl = document.querySelector(href);
          closeMobileMenu();
          if (targetEl) {
            setTimeout(() => {
              const offset = 80;
              const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
              window.scrollTo({ top, behavior: 'smooth' });
            }, 350);
          }
        } else {
          closeMobileMenu();
        }
      });
    });
  }

  // =============================================
  // TESTIMONIAL CAROUSEL
  // =============================================
  function initCarousel() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    if (!cards.length) return;

    let current = 0;
    let interval;
    let paused = false;

    function show(index) {
      cards.forEach(c => {
        c.classList.remove('active');
        c.style.transform = 'translateX(40px)';
      });
      dots.forEach(d => d.classList.remove('active'));

      cards[index].classList.add('active');
      cards[index].style.transform = 'translateX(0)';
      dots[index].classList.add('active');
      current = index;
    }

    function next() {
      if (!paused) show((current + 1) % cards.length);
    }

    function startInterval() {
      interval = setInterval(next, 6000);
    }

    function resetInterval() {
      clearInterval(interval);
      startInterval();
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        show(parseInt(dot.dataset.index));
        resetInterval();
      });
    });

    // Pause on hover
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => { paused = true; });
      carousel.addEventListener('mouseleave', () => { paused = false; });
    }

    // Swipe
    let touchStartX = 0;
    if (carousel) {
      carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      carousel.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            show((current + 1) % cards.length);
          } else {
            show((current - 1 + cards.length) % cards.length);
          }
          resetInterval();
        }
      }, { passive: true });
    }

    startInterval();
  }

  // =============================================
  // CONTACT FORM
  // =============================================
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const status = document.getElementById('form-status');
      const btnText = btn.querySelector('.btn-text');

      const name = form.querySelector('#name').value.trim();
      const phone = form.querySelector('#phone').value.trim();
      const email = form.querySelector('#email').value.trim();

      if (!name || !phone || !email) {
        status.textContent = 'Veuillez remplir tous les champs obligatoires.';
        status.className = 'form-status error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Veuillez entrer une adresse e-mail valide.';
        status.className = 'form-status error';
        return;
      }

      btn.disabled = true;
      btnText.textContent = 'Envoi en cours...';

      try {
        if (typeof emailjs !== 'undefined') {
          await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form);
        }
        status.textContent = 'Message envoyé avec succès !';
        status.className = 'form-status success';
        form.reset();
      } catch (err) {
        status.textContent = 'Erreur. Veuillez réessayer.';
        status.className = 'form-status error';
      }

      btn.disabled = false;
      btnText.textContent = 'Envoyer';
    });
  }

  // =============================================
  // INIT ALL
  // =============================================
  function init() {
    initHeroAnimation();
    initWordReveal();
    initScrollReveal();
    initTimeline();
    initBenefits();
    initCounters();
    initSmoothScroll();
    initMobileMenu();
    initCarousel();
    initContactForm();
    updateNavbar();
    updateScrollProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
