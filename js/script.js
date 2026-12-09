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

  // 4. Scroll Reveal (One-shot IntersectionObserver: ringan tanpa beban per-frame saat scroll)
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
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
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );

      revealEls.forEach((el, index) => {
        el.classList.add('reveal-fallback');
        el.style.transitionDelay = `${(index % 3) * 50}ms`;
        revealObserver.observe(el);
      });
    }
  }
})();
