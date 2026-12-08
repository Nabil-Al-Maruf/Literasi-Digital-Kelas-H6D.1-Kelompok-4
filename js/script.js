// JS Global — Institut Literasi Digidaw
// Dipakai bersama di semua halaman: Popover fallback, Navbar responsif, Cursor animasi, Scroll reveal, Back-to-top

(() => {
  'use strict';

  // 1. Conditional Popover API polyfill (Modern Web Guidance)
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    const polyfill = document.createElement('script');
    polyfill.src = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
    polyfill.defer = true;
    document.head.appendChild(polyfill);
  }

  // 2. Responsive Navbar Controller (ResizeObserver + Popover sync)
  const header = document.querySelector('.site-header');
  const headerInner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  const menuButton = header?.querySelector('.menu-button');

  if (header && headerInner && menu && menuButton) {
    let lastHeaderWidth = header.getBoundingClientRect().width;

    const updateNavLayout = () => {
      const wasOpen = menu.matches(':popover-open');
      const isCurrentlyWide = header.classList.contains('is-wide');
      const currentWidth = header.getBoundingClientRect().width;

      // Hindari thrashing saat collapsed dan ukuran mengecil
      if (!isCurrentlyWide && currentWidth < lastHeaderWidth) {
        lastHeaderWidth = currentWidth;
        return;
      }
      lastHeaderWidth = currentWidth;

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Abaikan bila polyfill belum selesai memuat
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    if ('ResizeObserver' in window) {
      const navObserver = new ResizeObserver(() => {
        updateNavLayout();
      });
      navObserver.observe(header);
      navObserver.observe(menu);
    } else {
      window.addEventListener('resize', updateNavLayout, { passive: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateNavLayout);
    }

    updateNavLayout();
  }

  // 3. Global Scroll Progress Bar, Header Scroll State & Back-to-Top Button
  const progressBar = document.querySelector('.scroll-progress');
  const backToTopBtn = document.querySelector('.back-to-top');
  let scrollTicking = false;

  const handleGlobalScroll = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    if (progressBar) {
      const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 420);
    }
    scrollTicking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(handleGlobalScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  handleGlobalScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    });
  }

  // 4. Custom Cursor Animation (Hanya untuk perangkat mouse presisi & tidak reduced-motion)
  const canCustomCursor =
    matchMedia('(hover: hover) and (pointer: fine)').matches &&
    matchMedia('(prefers-reduced-motion: no-preference)').matches;

  if (canCustomCursor) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    document.body.append(dot, ring);
    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
        rafId = requestAnimationFrame(animateRing);
      } else {
        rafId = null;
      }
    };

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') return;
        targetX = event.clientX;
        targetY = event.clientY;
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        document.body.classList.add('is-cursor-visible');
        if (!rafId) {
          rafId = requestAnimationFrame(animateRing);
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerdown', () => {
      document.body.classList.add('is-cursor-down');
    });

    document.addEventListener('pointerup', () => {
      document.body.classList.remove('is-cursor-down');
    });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('is-cursor-visible', 'is-cursor-hover', 'is-cursor-down');
    });

    const interactiveSelector = 'a, button, input, select, textarea, [role="button"], .card, .link-row';
    document.addEventListener('pointerover', (event) => {
      if (event.target instanceof Element && event.target.closest(interactiveSelector)) {
        document.body.classList.add('is-cursor-hover');
      }
    });

    document.addEventListener('pointerout', (event) => {
      if (event.target instanceof Element && event.target.closest(interactiveSelector)) {
        document.body.classList.remove('is-cursor-hover');
      }
    });
  }

  // 5. Scroll Reveal IntersectionObserver Fallback
  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

  if (!supportsScrollTimeline && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length > 0 && 'IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      revealEls.forEach((el, index) => {
        el.classList.add('reveal-fallback');
        el.style.transitionDelay = `${(index % 3) * 70}ms`;
        revealObserver.observe(el);
      });
    }
  }
})();
