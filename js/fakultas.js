// JS khusus Halaman Fakultas & Program Studi — Institut Literasi Digidaw

const PRODI_LIST = [
  {
    id: 'ti-s1',
    name: 'Teknik Informatika',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fik',
    facultyName: 'Fakultas Ilmu Komputer & Literasi Digital',
    level: 'S1',
    accreditation: 'Unggul',
    degree: 'S.Kom. (Sarjana Komputer)',
    summary: 'Mempelajari rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem modern.',
    curriculum: [
      'Algoritma, Struktur Data & Pemrograman Berorientasi Objek',
      'Pengembangan Web & Aplikasi Mobile Skala Industri',
      'Kecerdasan Buatan & Pembelajaran Mesin (Machine Learning)',
      'Keamanan Siber & Komputasi Awan (Cloud Computing)'
    ],
    careers: ['Software Engineer', 'AI/ML Engineer', 'Cloud Architect', 'Tech Lead']
  },
  {
    id: 'si-s1',
    name: 'Sistem Informasi',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fik',
    facultyName: 'Fakultas Ilmu Komputer & Literasi Digital',
    level: 'S1',
    accreditation: 'Unggul',
    degree: 'S.Kom. (Sarjana Komputer)',
    summary: 'Mengintegrasikan teknologi informasi, analisis data, dan proses bisnis organisasi.',
    curriculum: [
      'Analisis & Perancangan Sistem Informasi Enterprise',
      'Manajemen Basis Data & Data Warehousing',
      'Tata Kelola TI & Manajemen Proyek Digital',
      'Business Intelligence & Analitik Data'
    ],
    careers: ['System Analyst', 'Product Manager', 'Data Analyst', 'IT Consultant']
  },
  {
    id: 'trpl-d4',
    name: 'Teknologi Rekayasa Perangkat Lunak',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fik',
    facultyName: 'Fakultas Ilmu Komputer & Literasi Digital',
    level: 'D4',
    accreditation: 'Baik Sekali',
    degree: 'S.Tr.Kom. (Sarjana Terapan)',
    summary: 'Pendidikan vokasi intensif dengan 70% praktik laboratorium dan proyek industri.',
    curriculum: [
      'Full-Stack Web & API Engineering',
      'DevOps, CI/CD & Pengujian Perangkat Lunak Otomatis',
      'UI/UX Engineering & Aksesibilitas Web',
      'Magang Industri Terstruktur 2 Semester'
    ],
    careers: ['Full-Stack Developer', 'QA Automation Engineer', 'DevOps Engineer', 'Frontend Specialist']
  },
  {
    id: 'mti-s2',
    name: 'Magister Teknologi Informasi',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fik',
    facultyName: 'Fakultas Ilmu Komputer & Literasi Digital',
    level: 'S2',
    accreditation: 'Unggul',
    degree: 'M.Kom. (Magister Komputer)',
    summary: 'Program pascasarjana riset terapan di bidang transformasi digital dan kecerdasan data.',
    curriculum: [
      'Arsitektur Sistem Terdistribusi & Big Data',
      'Etika AI & Kebijakan Transformasi Digital',
      'Metodologi Riset Ilmu Komputer Lanjut',
      'Tesis Berbasis Publikasi Jurnal Bereputasi'
    ],
    careers: ['Chief Technology Officer', 'Principal Engineer', 'Peneliti & Akademisi', 'Enterprise Architect']
  },
  {
    id: 'ik-s1',
    name: 'Ilmu Komunikasi Digital',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fkm',
    facultyName: 'Fakultas Komunikasi & Media',
    level: 'S1',
    accreditation: 'Unggul',
    degree: 'S.I.Kom. (Sarjana Ilmu Komunikasi)',
    summary: 'Menguasai strategi komunikasi publik, jurnalisme data, dan manajemen media digital.',
    curriculum: [
      'Literasi Media & Komunikasi Massa Kontemporer',
      'Jurnalisme Data & Produksi Konten Multiplatform',
      'Public Relations Digital & Manajemen Krisis',
      'Riset Khalayak & Analitik Media Sosial'
    ],
    careers: ['Digital PR Strategist', 'Data Journalist', 'Media Planner', 'Corporate Communications']
  },
  {
    id: 'pm-d4',
    name: 'Produksi Media Kreatif',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fkm',
    facultyName: 'Fakultas Komunikasi & Media',
    level: 'D4',
    accreditation: 'Baik Sekali',
    degree: 'S.Tr.Sos. (Sarjana Terapan)',
    summary: 'Fokus pada produksi audio-visual, podcasting, penyiaran digital, dan storytelling.',
    curriculum: [
      'Sinematografi & Penyutradaraan Konten Digital',
      'Produksi Audio, Podcast & Penyiaran Langsung',
      'Pascaproduksi Video & Motion Graphics',
      'Manajemen Studio & Distribusi Konten'
    ],
    careers: ['Creative Producer', 'Video Director', 'Content Strategist', 'Broadcast Specialist']
  },
  {
    id: 'mk-s2',
    name: 'Magister Kajian Media & Literasi',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fkm',
    facultyName: 'Fakultas Komunikasi & Media',
    level: 'S2',
    accreditation: 'Baik Sekali',
    degree: 'M.I.Kom. (Magister Ilmu Komunikasi)',
    summary: 'Mengkaji ekosistem informasi, kebijakan media, dan ketahanan literasi masyarakat.',
    curriculum: [
      'Ekonomi Politik Media Digital',
      'Kebijakan Informasi & Regulasi Ruang Siber',
      'Riset Etnografi Digital & Analisis Wacana',
      'Strategi Literasi Publik & Advokasi'
    ],
    careers: ['Media Policy Analyst', 'Communication Director', 'Peneliti Media', 'Konsultan Komunikasi']
  },
  {
    id: 'bd-s1',
    name: 'Bisnis Digital',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    facultyId: 'feb',
    facultyName: 'Fakultas Ekonomi & Bisnis Digital',
    level: 'S1',
    accreditation: 'Unggul',
    degree: 'S.Bns. (Sarjana Bisnis)',
    summary: 'Memadukan kewirausahaan, model bisnis platform, dan pemasaran berbasis data.',
    curriculum: [
      'Model Bisnis Digital & Ekosistem Startup',
      'Digital Marketing, SEO & Growth Hacking',
      'Manajemen Produk & Inovasi Bisnis',
      'E-Commerce & Strategi Omnichannel'
    ],
    careers: ['Business Development', 'Growth Marketer', 'Startup Founder', 'E-Commerce Manager']
  },
  {
    id: 'ak-s1',
    name: 'Akuntansi & Teknologi Keuangan',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    facultyId: 'feb',
    facultyName: 'Fakultas Ekonomi & Bisnis Digital',
    level: 'S1',
    accreditation: 'Unggul',
    degree: 'S.Ak. (Sarjana Akuntansi)',
    summary: 'Akuntansi modern dengan penguasaan audit sistem informasi dan teknologi finansial.',
    curriculum: [
      'Akuntansi Keuangan & Pelaporan Berstandar Internasional',
      'Audit Sistem Informasi & Forensik Digital',
      'Teknologi Finansial (FinTech) & Manajemen Risiko',
      'Perpajakan Digital & Analitik Keuangan'
    ],
    careers: ['Auditor TI', 'Financial Analyst', 'FinTech Specialist', 'Tax Consultant']
  },
  {
    id: 'dkv-s1',
    name: 'Desain Komunikasi Visual',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fds',
    facultyName: 'Desain & Seni Kreatif',
    level: 'S1',
    accreditation: 'Unggul',
    degree: 'S.Ds. (Sarjana Desain)',
    summary: 'Merancang identitas visual, ilustrasi, tipografi, dan pengalaman visual lintas media.',
    curriculum: [
      'Tipografi, Tata Letak & Sistem Identitas Merek',
      'Ilustrasi Digital & Visual Storytelling',
      'Desain Kemasan & Media Cetak/Digital',
      'Manajemen Studio Desain & Portofolio'
    ],
    careers: ['Brand Designer', 'Art Director', 'Illustrator', 'Visual Designer']
  },
  {
    id: 'di-d4',
    name: 'Desain Interaksi & UI/UX',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fds',
    facultyName: 'Desain & Seni Kreatif',
    level: 'D4',
    accreditation: 'Baik Sekali',
    degree: 'S.Tr.Ds. (Sarjana Terapan Desain)',
    summary: 'Merancang antarmuka digital yang inklusif, aksesibel, dan berpusat pada pengguna.',
    curriculum: [
      'Riset Pengguna (UX Research) & Arsitektur Informasi',
      'Prototyping Interaktif & Design System',
      'Aksesibilitas Digital (WCAG) & Usability Testing',
      'Kolaborasi Desain dengan Tim Engineering'
    ],
    careers: ['UI/UX Designer', 'Product Designer', 'UX Researcher', 'Design System Lead']
  },
  {
    id: 'an-s1',
    name: 'Animasi & Game Art',
    image: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=800&q=80',
    facultyId: 'fds',
    facultyName: 'Desain & Seni Kreatif',
    level: 'S1',
    accreditation: 'Baik Sekali',
    degree: 'S.Ds. (Sarjana Desain)',
    summary: 'Mengembangkan aset 2D/3D, animasi karakter, dan dunia visual untuk industri gim.',
    curriculum: [
      'Prinsip Animasi 2D & 3D Karakter',
      'Pemodelan 3D, Texturing & Lighting',
      'Concept Art & World Building untuk Gim',
      'Produksi Karya Animasi & Gim Kolaboratif'
    ],
    careers: ['3D Animator', 'Game Artist', 'Concept Artist', 'Technical Artist']
  }
];

(function initFakultasPage() {
  const grid = document.getElementById('prodi-grid');
  const emptyState = document.getElementById('empty-state');
  const resultCount = document.getElementById('result-count');
  const tabs = document.querySelectorAll('.filter-tab');
  const levelSelect = document.getElementById('filter-jenjang');
  const searchInput = document.getElementById('search-prodi');
  const resetBtn = document.getElementById('reset-filter');

  const modal = document.getElementById('prodi-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!grid) return;

  let activeFaculty = 'all';
  let activeLevel = 'all';
  let searchQuery = '';

  function renderCards() {
    const query = searchQuery.trim().toLowerCase();
    const levelOrder = { S1: 1, D4: 2, S2: 3 };
    const filtered = PRODI_LIST.filter((item) => {
      const matchFaculty = activeFaculty === 'all' || item.facultyId === activeFaculty;
      const matchLevel = activeLevel === 'all' || item.level === activeLevel;
      const matchSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.facultyName.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.careers.some((c) => c.toLowerCase().includes(query));
      return matchFaculty && matchLevel && matchSearch;
    }).sort((a, b) => (levelOrder[a.level] || 99) - (levelOrder[b.level] || 99));

    resultCount.textContent = `Menampilkan ${filtered.length} dari ${PRODI_LIST.length} program studi`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map(
        (prodi) => `
        <article class="prodi-card">
          <div>
            <div class="prodi-card-media">
              <img src="${prodi.image}" alt="Ilustrasi program studi ${prodi.name}" loading="lazy">
            </div>
            <div class="prodi-card-body">
              <div class="prodi-card-badges">
                <span class="badge-jenjang">${prodi.level}</span>
                <span class="badge-akreditasi">Akreditasi ${prodi.accreditation}</span>
              </div>
              <p class="prodi-faculty-name">${prodi.facultyName}</p>
              <h3>${prodi.name}</h3>
              <p class="prodi-card-desc">${prodi.summary}</p>
            </div>
          </div>
          <div class="prodi-card-footer">
            <span class="prodi-degree">${prodi.degree}</span>
            <button class="btn-detail" type="button" data-prodi-id="${prodi.id}">Lihat Detail</button>
          </div>
        </article>
      `
      )
      .join('');
  }

  function openModal(prodiId) {
    const prodi = PRODI_LIST.find((p) => p.id === prodiId);
    if (!prodi || !modal) return;

    document.getElementById('modal-jenjang').textContent = prodi.level;
    document.getElementById('modal-akreditasi').textContent = `Akreditasi ${prodi.accreditation}`;
    document.getElementById('modal-faculty').textContent = prodi.facultyName;
    document.getElementById('modal-title').textContent = prodi.name;
    document.getElementById('modal-degree').textContent = `Gelar Lulusan: ${prodi.degree}`;
    document.getElementById('modal-desc').textContent = prodi.summary;

    const curriculumEl = document.getElementById('modal-curriculum');
    curriculumEl.innerHTML = prodi.curriculum.map((c) => `<li>${c}</li>`).join('');

    const careersEl = document.getElementById('modal-careers');
    careersEl.innerHTML = prodi.careers.map((c) => `<span class="career-tag">${c}</span>`).join('');

    modal.showModal();
  }

  function closeModal() {
    if (modal && modal.open) {
      modal.close();
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeFaculty = tab.dataset.faculty || 'all';
      renderCards();
    });
  });

  levelSelect.addEventListener('change', (e) => {
    activeLevel = e.target.value;
    renderCards();
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCards();
  });

  resetBtn.addEventListener('click', () => {
    activeFaculty = 'all';
    activeLevel = 'all';
    searchQuery = '';
    levelSelect.value = 'all';
    searchInput.value = '';
    tabs.forEach((t) => {
      const isAll = t.dataset.faculty === 'all';
      t.classList.toggle('is-active', isAll);
      t.setAttribute('aria-selected', isAll ? 'true' : 'false');
    });
    renderCards();
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-detail');
    if (btn) {
      openModal(btn.dataset.prodiId);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  renderCards();
})();
