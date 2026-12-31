document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Quote inquiry form handler (generates reference ID locally)
  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');

  if (quoteForm && formFeedback) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const refId = 'MMTR-' + Math.floor(100000 + Math.random() * 900000);
      const name = document.getElementById('name').value.trim();

      formFeedback.textContent =
        `Thank you, ${name}. Your valuation request has been logged (Ref: ${refId}). Our team will contact you within 24 hours.`;
      quoteForm.reset();
    });
  }
});
