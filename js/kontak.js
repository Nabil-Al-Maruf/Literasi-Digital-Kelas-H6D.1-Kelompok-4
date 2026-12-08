/* ==========================================================================
   Script Halaman Kontak — Institut Literasi Digidaw
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Access Key Web3Forms (pesan otomatis masuk ke email terdaftar)
  const WEB3FORMS_ACCESS_KEY = '545e893f-3f3c-4238-832e-395169d6ee76';

  // 1. Validasi & Pengiriman Formulir Kontak Langsung ke Email (Web3Forms)
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    const submitBtn = form.querySelector('.btn-submit');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const nama = form.nama.value.trim();
      const email = form.email.value.trim();
      const telepon = form.telepon.value.trim() || '-';
      const topik = form.topik.value;
      const topikLabel = form.topik.options[form.topik.selectedIndex]?.text || topik;
      const pesan = form.pesan.value.trim();

      if (!nama || !email || !topik || !pesan) {
        feedback.textContent = 'Mohon lengkapi seluruh kolom yang bertanda wajib (*).';
        feedback.className = 'form-feedback is-error';
        feedback.hidden = false;
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        feedback.textContent = 'Format alamat email belum valid. Silakan periksa kembali.';
        feedback.className = 'form-feedback is-error';
        feedback.hidden = false;
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim...';
      }

      try {
        const formData = new FormData();
        formData.append('access_key', WEB3FORMS_ACCESS_KEY);
        formData.append('subject', `[Kontak Website ILD] ${topikLabel} - ${nama}`);
        formData.append('from_name', 'Portal Institut Literasi Digidaw');
        formData.append('Nama', nama);
        formData.append('Email', email);
        formData.append('Telepon / WhatsApp', telepon);
        formData.append('Topik', topikLabel);
        formData.append('Pesan', pesan);

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Gagal mengirim pesan.');
        }

        feedback.textContent = `Terima kasih, ${nama}. Pesan Anda berhasil dikirim ke tim layanan ILD.`;
        feedback.className = 'form-feedback is-success';
        feedback.hidden = false;
        form.reset();
      } catch (error) {
        feedback.textContent = 'Maaf, terjadi kendala saat mengirim pesan. Silakan coba lagi beberapa saat.';
        feedback.className = 'form-feedback is-error';
        feedback.hidden = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Kirim Pesan Sekarang';
        }
      }
    });
  }

  // 2. Accordion FAQ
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
