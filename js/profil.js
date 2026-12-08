/* ==========================================================================
   Script Halaman Profil — Institut Literasi Digidaw
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.profil-tabs .tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panels .tab-panel');

  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetKey = btn.dataset.tab;

      tabButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('is-active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });

      tabPanels.forEach((panel) => {
        const isMatch = panel.id === `panel-${targetKey}`;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });
});
