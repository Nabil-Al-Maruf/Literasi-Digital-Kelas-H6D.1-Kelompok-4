// JS Khusus Beranda — Institut Literasi Digidaw
// Fitur: Pencarian Program Studi interaktif + Progress bar scroll di atas layar

(() => {
  'use strict';

  // 1. Scroll Progress Bar (Compositor-only scaleX)
  const progressBar = document.querySelector('.scroll-progress');
  if (progressBar) {
    let ticking = false;

    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // 2. Live Course Finder (Cari Program Studi)
  const programs = [
    {
      name: 'S1 Literasi Digital & Humaniora',
      faculty: 'Fakultas Literasi & Komunikasi Digital',
      level: 'Sarjana (S1)',
      keywords: 'literasi digital komunikasi humaniora media',
    },
    {
      name: 'S1 Teknik Informatika & Kecerdasan Buatan',
      faculty: 'Fakultas Sains Data & Teknologi',
      level: 'Sarjana (S1)',
      keywords: 'informatika ai kecerdasan buatan coding komputer teknologi',
    },
    {
      name: 'S1 Sains Data & Analitika',
      faculty: 'Fakultas Sains Data & Teknologi',
      level: 'Sarjana (S1)',
      keywords: 'data science statistik analitika matematika',
    },
    {
      name: 'S1 Desain Komunikasi Visual & UI/UX',
      faculty: 'Fakultas Seni & Media Kreatif',
      level: 'Sarjana (S1)',
      keywords: 'desain dkv ui ux grafis kreatif multimedia',
    },
    {
      name: 'S1 Manajemen Bisnis Digital',
      faculty: 'Fakultas Ekonomi & Bisnis Digital',
      level: 'Sarjana (S1)',
      keywords: 'bisnis manajemen ekonomi startup marketing',
    },
    {
      name: 'S1 Hukum Siber & Etika Teknologi',
      faculty: 'Fakultas Hukum & Tata Kelola Digital',
      level: 'Sarjana (S1)',
      keywords: 'hukum siber cyber regulasi etika',
    },
    {
      name: 'S1 Jurnalistik & Penyiaran Digital',
      faculty: 'Fakultas Literasi & Komunikasi Digital',
      level: 'Sarjana (S1)',
      keywords: 'jurnalistik berita media massa komunikasi',
    },
    {
      name: 'S2 Magister Inovasi Pendidikan Digital',
      faculty: 'Sekolah Pascasarjana ILD',
      level: 'Pascasarjana (S2)',
      keywords: 'magister pendidikan s2 riset teknologi pembelajaran',
    },
    {
      name: 'S2 Magister Keamanan Siber',
      faculty: 'Sekolah Pascasarjana ILD',
      level: 'Pascasarjana (S2)',
      keywords: 'keamanan siber cybersecurity s2 jaringan',
    },
    {
      name: 'D4 Teknologi Rekayasa Multimedia',
      faculty: 'Fakultas Vokasi Terapan',
      level: 'Vokasi (D4)',
      keywords: 'vokasi d4 multimedia animasi produksi',
    },
  ];

  const searchForm = document.querySelector('.course-search-form');
  const searchInput = document.getElementById('course-search-input');
  const resultsBox = document.getElementById('course-search-results');

  if (searchForm && searchInput && resultsBox) {
    const renderResults = (query) => {
      const cleaned = query.trim().toLowerCase();
      if (!cleaned) {
        resultsBox.hidden = true;
        resultsBox.innerHTML = '';
        return;
      }

      const matches = programs.filter(
        (item) =>
          item.name.toLowerCase().includes(cleaned) ||
          item.faculty.toLowerCase().includes(cleaned) ||
          item.level.toLowerCase().includes(cleaned) ||
          item.keywords.includes(cleaned)
      );

      if (matches.length === 0) {
        resultsBox.innerHTML = `
          <div class="search-result-empty">
            Program studi untuk "<strong></strong>" belum ditemukan. Coba kata kunci lain atau lihat daftar lengkap di halaman Fakultas.
          </div>`;
        resultsBox.querySelector('strong').textContent = query.trim();
        resultsBox.hidden = false;
        return;
      }

      resultsBox.innerHTML = matches
        .slice(0, 6)
        .map(
          (item) => `
          <a class="search-result-item" href="fakultas.html">
            <div>
              <span class="search-result-title">${item.name}</span>
              <span class="search-result-faculty">${item.faculty}</span>
            </div>
            <span class="search-result-level">${item.level}</span>
          </a>`
        )
        .join('');

      resultsBox.hidden = false;
    };

    searchInput.addEventListener('input', (event) => {
      renderResults(event.target.value);
    });

    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim()) {
        renderResults(searchInput.value);
      }
    });

    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      renderResults(searchInput.value || 'S1');
      searchInput.focus();
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.finder-search-wrap')) {
        resultsBox.hidden = true;
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        resultsBox.hidden = true;
      }
    });
  }
})();
