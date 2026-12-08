/* ==========================================================================
   Script Halaman Kontak — Institut Literasi Digidaw
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Validasi & Simulasi Pengiriman Formulir Kontak
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nama = form.nama.value.trim();
      const email = form.email.value.trim();
      const topik = form.topik.value;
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

      feedback.textContent = `Terima kasih, ${nama}. Pesan Anda telah kami terima dan akan segera ditindaklanjuti oleh tim layanan ILD.`;
      feedback.className = 'form-feedback is-success';
      feedback.hidden = false;
      form.reset();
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
