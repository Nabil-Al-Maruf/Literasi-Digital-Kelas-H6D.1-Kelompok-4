/* ==========================================================================
   Script Halaman Info PMB & Berita Kampus — Institut Literasi Digidaw
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar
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

  // 2. Filter Jalur Seleksi & Program Beasiswa
  const pathwayButtons = document.querySelectorAll('.filter-btn');
  const pathwayCards = document.querySelectorAll('#pathway-grid .pathway-card');

  pathwayButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;

      pathwayButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });

      pathwayCards.forEach((card) => {
        const match = selected === 'semua' || card.dataset.category === selected;
        card.hidden = !match;
      });
    });
  });

  // 3. Simulasi Biaya Kuliah & Beasiswa
  const prodiSelect = document.getElementById('calc-prodi');
  const beasiswaSelect = document.getElementById('calc-beasiswa');
  const outPangkal = document.getElementById('out-pangkal');
  const outUkt = document.getElementById('out-ukt');
  const outDiskon = document.getElementById('out-diskon');
  const outTotal = document.getElementById('out-total');

  const baseTuition = { pangkal: 30000000, ukt: 12500000 };

  const tuitionTable = {
    literasi: baseTuition,
    informatika: baseTuition,
    sainsdata: baseTuition,
    dkv: baseTuition,
    bisnis: baseTuition,
    hukum: baseTuition,
    vokasi: baseTuition,
    s2: baseTuition,
  };

  const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount);

  const updateTuitionCalc = () => {
    if (!prodiSelect || !beasiswaSelect || !outPangkal || !outUkt || !outDiskon || !outTotal) {
      return;
    }

    const base = tuitionTable[prodiSelect.value] || tuitionTable.literasi;
    const discountRate = Number.parseFloat(beasiswaSelect.value) || 0;

    // Potongan 100% mencakup pangkal & UKT; potongan lainnya memotong UKT & pangkal sesuai proporsi skema
    const discountAmount = Math.round((base.pangkal + base.ukt) * discountRate);
    const totalDue = Math.max(0, base.pangkal + base.ukt - discountAmount);

    outPangkal.textContent = formatRupiah(base.pangkal);
    outUkt.textContent = formatRupiah(base.ukt);
    outDiskon.textContent = `- ${formatRupiah(discountAmount)}`;
    outTotal.textContent = formatRupiah(totalDue);
  };

  if (prodiSelect && beasiswaSelect) {
    prodiSelect.addEventListener('change', updateTuitionCalc);
    beasiswaSelect.addEventListener('change', updateTuitionCalc);
    updateTuitionCalc();
  }

  // 4. Validasi & Konfirmasi Formulir Prapendaftaran PMB
  const pmbForm = document.getElementById('pmb-form');
  const pmbFeedback = document.getElementById('pmb-feedback');

  if (pmbForm && pmbFeedback) {
    const showFeedbackError = (message) => {
      pmbFeedback.textContent = message;
      pmbFeedback.className = 'pmb-feedback is-error';
      pmbFeedback.hidden = false;
    };

    pmbForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const nama = pmbForm.nama.value.trim();
      const email = pmbForm.email.value.trim();
      const whatsapp = pmbForm.whatsapp.value.trim();
      const asal = pmbForm.asal.value.trim();
      const prodi = pmbForm.prodi.value;
      const jalur = pmbForm.jalur.value;
      const setuju = document.getElementById('pmb-setuju')?.checked;

      if (!nama || !email || !whatsapp || !asal || !prodi || !jalur) {
        showFeedbackError('Mohon lengkapi seluruh kolom bertanda wajib (*) sebelum mengirim prapendaftaran.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedbackError('Format alamat email belum valid. Silakan periksa kembali.');
        return;
      }

      const digitsOnly = whatsapp.replace(/\D/g, '');
      if (digitsOnly.length < 9 || digitsOnly.length > 15) {
        showFeedbackError('Nomor WhatsApp harus terdiri dari 9 hingga 15 digit angka.');
        return;
      }

      if (!setuju) {
        showFeedbackError('Mohon centang pernyataan persetujuan data terlebih dahulu.');
        return;
      }

      const regCode = `ILD-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const submitBtn = pmbForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim...';
      }

      try {
        if (typeof emailjs !== 'undefined') {
          await emailjs.send(
            'service_ojv0lri',
            'template_tepg9br',
            {
              email,
              to_name: nama,
              kode_ref: regCode,
              prodi,
              jalur,
              portal_link: window.location.href,
              deadline_date: '31 Maret 2026',
              contact_number: '(021) 555-0123 / WA +62 811-2233-4455',
              website_url: window.location.origin
            },
            { publicKey: 'hzR84_t8ZWGpR977x' }
          );
        }
      } catch (err) {
        showFeedbackError('Gagal mengirim email panduan unggah berkas. Silakan coba lagi beberapa saat.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Kirim Prapendaftaran PMB';
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Kirim Prapendaftaran PMB';
      }

      pmbFeedback.replaceChildren();
      const title = document.createElement('strong');
      title.textContent = `Prapendaftaran atas nama ${nama} berhasil dicatat!`;

      const codeLine = document.createElement('div');
      const codeLabel = document.createTextNode('Kode Referensi Sementara: ');
      const codeSpan = document.createElement('span');
      codeSpan.className = 'pmb-reg-code';
      codeSpan.textContent = regCode;
      codeLine.append(codeLabel, codeSpan);

      const summary = document.createElement('p');
      summary.style.margin = '0.35rem 0 0';
      summary.textContent = `Program Studi: ${prodi} • Jalur: ${jalur}. Panduan unggah berkas dikirimkan ke ${email}.`;

      pmbFeedback.append(title, codeLine, summary);
      pmbFeedback.className = 'pmb-feedback is-success';
      pmbFeedback.hidden = false;
      pmbForm.reset();
    });
  }

  // 5. Filter Berita & Agenda + Toggle Ringkasan Detail
  const newsButtons = document.querySelectorAll('.news-filter-btn');
  const newsCards = document.querySelectorAll('#news-grid .news-card');

  newsButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.news;

      newsButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });

      newsCards.forEach((card) => {
        const match = selected === 'semua' || card.dataset.newsType === selected;
        card.hidden = !match;
      });
    });
  });

  const newsToggles = document.querySelectorAll('.news-detail-toggle');
  newsToggles.forEach((toggleBtn) => {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const extraBox = toggleBtn.nextElementSibling;

      toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
      toggleBtn.textContent = isExpanded ? 'Baca ringkasan lengkap \u2192' : 'Tutup ringkasan \u2191';
      if (extraBox) {
        extraBox.hidden = isExpanded;
      }
    });
  });

  // 6. Accordion FAQ PMB
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) answer.hidden = isExpanded;
      if (icon) icon.textContent = isExpanded ? '+' : '−';
    });
  });
});
