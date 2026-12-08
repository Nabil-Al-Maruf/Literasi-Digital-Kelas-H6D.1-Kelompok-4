// JS Khusus Beranda — Institut Literasi Digidaw
// Fitur: slideshow hero, counter angka, efek sorotan kartu, dan pencarian program studi.

(() => {
  'use strict';

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0. Preloader Intro Logo (Ringan & Support Mobile)
  const preloader = document.getElementById('page-preloader');
  if (preloader) {
    if (reduceMotion) {
      preloader.remove();
    } else {
      const video = document.getElementById('preloader-video');
      const skipBtn = document.getElementById('preloader-skip');
      let pageLoaded = document.readyState === 'complete';
      let minTimeDone = false;
      let closed = false;

      const closePreloader = () => {
        if (closed) return;
        closed = true;
        preloader.classList.add('is-done');
        setTimeout(() => preloader.remove(), 500);
      };

      const tryClose = () => {
        if (pageLoaded && minTimeDone) closePreloader();
      };

      if (video) {
        video.playbackRate = 2.2;
        video.play().catch(() => {});
        video.addEventListener('ended', () => {
          minTimeDone = true;
          tryClose();
        });
        video.addEventListener('error', () => {
          minTimeDone = true;
          tryClose();
        });
      }

      window.addEventListener(
        'load',
        () => {
          pageLoaded = true;
          tryClose();
        },
        { once: true }
      );

      // Pastikan animasi logo tampil cukup, tapi tidak menahan user terlalu lama di HP
      setTimeout(() => {
        minTimeDone = true;
        tryClose();
      }, 4500);

      // Batas maksimal jika jaringan lambat agar halaman tidak macet
      setTimeout(closePreloader, 5800);

      skipBtn?.addEventListener('click', closePreloader);
    }
  }

  // 1. Slideshow hero
  const hero = document.querySelector('.hero');
  if (hero) {
    const slides = [...hero.querySelectorAll('.hero-slide')];
    const dots = [...hero.querySelectorAll('.hero-dot')];
    const pauseBtn = hero.querySelector('.hero-pause');
    const DURATION = 6000;
    let current = 0;
    let timer = null;
    let userPaused = reduceMotion; // reduce motion = tidak autoplay
    let hoverPaused = false;

    hero.style.setProperty('--slide-duration', `${DURATION}ms`);

    const restartBar = () => {
      const bar = dots[current]?.querySelector('span');
      if (!bar) return;
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    };

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        if (active) slide.querySelector('img')?.removeAttribute('loading');
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      restartBar();
    };

    const stop = () => {
      clearInterval(timer);
      timer = null;
    };

    const start = () => {
      stop();
      if (userPaused || hoverPaused) return;
      restartBar();
      timer = setInterval(() => goTo(current + 1), DURATION);
    };

    const syncState = () => {
      const paused = userPaused || hoverPaused;
      hero.classList.toggle('is-autoplay', !userPaused);
      hero.classList.toggle('is-paused', paused);
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', String(userPaused));
        pauseBtn.setAttribute('aria-label', userPaused ? 'Putar slideshow' : 'Jeda slideshow');
      }
    };

    dots.forEach((dot, i) =>
      dot.addEventListener('click', () => {
        goTo(i);
        start();
      })
    );

    pauseBtn?.addEventListener('click', () => {
      userPaused = !userPaused;
      syncState();
      if (userPaused) stop();
      else {
        goTo(current);
        start();
      }
    });

    hero.addEventListener('mouseenter', () => {
      hoverPaused = true;
      syncState();
      stop();
    });

    hero.addEventListener('mouseleave', () => {
      hoverPaused = false;
      syncState();
      start();
    });

    hero.addEventListener('focusin', () => {
      hoverPaused = true;
      syncState();
      stop();
    });

    hero.addEventListener('focusout', (event) => {
      if (!hero.contains(event.relatedTarget)) {
        hoverPaused = false;
        syncState();
        start();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    syncState();
    start();
  }

  // 3. Counter angka naik saat terlihat
  const counters = document.querySelectorAll('.stat-num[data-count]');
  const formatNum = (n) => n.toLocaleString('id-ID');

  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNum(Math.round(target * eased)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    counters.forEach((el) => {
      el.textContent = '0' + (el.dataset.suffix || '');
      counterObserver.observe(el);
    });
  }

  // 4. Efek sorotan kartu mengikuti kursor (hanya mouse)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.fac-card, .why-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  // 5. Pencarian Program Studi (data sama dengan halaman Fakultas)
  const programs = [
    { name: 'Teknik Informatika', faculty: 'Fakultas Ilmu Komputer & Literasi Digital', level: 'S1' },
    { name: 'Sistem Informasi', faculty: 'Fakultas Ilmu Komputer & Literasi Digital', level: 'S1' },
    { name: 'Teknologi Rekayasa Perangkat Lunak', faculty: 'Fakultas Ilmu Komputer & Literasi Digital', level: 'D4' },
    { name: 'Magister Teknologi Informasi', faculty: 'Fakultas Ilmu Komputer & Literasi Digital', level: 'S2' },
    { name: 'Ilmu Komunikasi Digital', faculty: 'Fakultas Komunikasi & Media', level: 'S1' },
    { name: 'Produksi Media Kreatif', faculty: 'Fakultas Komunikasi & Media', level: 'D4' },
    { name: 'Magister Kajian Media & Literasi', faculty: 'Fakultas Komunikasi & Media', level: 'S2' },
    { name: 'Bisnis Digital', faculty: 'Fakultas Ekonomi & Bisnis Digital', level: 'S1' },
    { name: 'Akuntansi & Teknologi Keuangan', faculty: 'Fakultas Ekonomi & Bisnis Digital', level: 'S1' },
    { name: 'Desain Komunikasi Visual', faculty: 'Fakultas Desain & Seni Kreatif', level: 'S1' },
    { name: 'Desain Interaksi & UI/UX', faculty: 'Fakultas Desain & Seni Kreatif', level: 'D4' },
    { name: 'Animasi & Game Art', faculty: 'Fakultas Desain & Seni Kreatif', level: 'S1' },
  ];

  const searchForm = document.querySelector('.course-search-form');
  const searchInput = document.getElementById('course-search-input');
  const resultsBox = document.getElementById('course-search-results');

  if (searchForm && searchInput && resultsBox) {
    const render = (query) => {
      const q = query.trim().toLowerCase();
      resultsBox.replaceChildren();

      if (!q) {
        resultsBox.hidden = true;
        return;
      }

      const matches = programs.filter((p) =>
        `${p.name} ${p.faculty} ${p.level}`.toLowerCase().includes(q)
      );

      if (!matches.length) {
        const empty = document.createElement('div');
        empty.className = 'search-result-empty';
        empty.textContent = `Prodi "${query.trim()}" belum ditemukan. Coba kata kunci lain.`;
        resultsBox.append(empty);
      } else {
        matches.slice(0, 6).forEach((p) => {
          const link = document.createElement('a');
          link.className = 'search-result-item';
          link.href = 'fakultas.html';

          const text = document.createElement('div');
          const title = document.createElement('span');
          title.className = 'search-result-title';
          title.textContent = p.name;
          const faculty = document.createElement('span');
          faculty.className = 'search-result-faculty';
          faculty.textContent = p.faculty;
          text.append(title, faculty);

          const level = document.createElement('span');
          level.className = 'search-result-level';
          level.textContent = p.level;

          link.append(text, level);
          resultsBox.append(link);
        });
      }
      resultsBox.hidden = false;
    };

    searchInput.addEventListener('input', (e) => render(e.target.value));
    searchInput.addEventListener('focus', () => searchInput.value.trim() && render(searchInput.value));

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (searchInput.value.trim()) render(searchInput.value);
      else window.location.href = 'fakultas.html';
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.finder-search-wrap')) resultsBox.hidden = true;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') resultsBox.hidden = true;
    });
  }
})();
