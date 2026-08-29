(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (mainNav) mainNav.classList.remove('open');
    });
  });

  const searchToggle = document.getElementById('searchToggle');
  const searchClose = document.getElementById('searchClose');
  const searchPanel = document.getElementById('searchPanel');
  const siteSearch = document.getElementById('siteSearch');
  const searchResults = document.getElementById('searchResults');
  const sampleStories = [
    'Zepto quick commerce',
    'Tiger Global funding',
    'SEBI startup policy',
    'Ola Electric profitability',
    'IIT Madras deep-tech',
    'IIT Bombay robotics',
    'Micro-VC funding landscape',
    'Operator angels',
    'UPI global payments'
  ];

  const openSearch = () => {
    if (!searchPanel) return;
    searchPanel.hidden = false;
    if (searchToggle) searchToggle.setAttribute('aria-expanded', 'true');
    if (siteSearch) setTimeout(() => siteSearch.focus(), 0);
  };
  const closeSearch = () => {
    if (!searchPanel) return;
    searchPanel.hidden = true;
    if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
  };
  if (searchToggle) searchToggle.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (siteSearch && searchResults) {
    siteSearch.addEventListener('input', () => {
      const query = siteSearch.value.trim().toLowerCase();
      if (!query) {
        searchResults.textContent = 'Try “IIT”, “funding”, “Zepto” or “SEBI”.';
        return;
      }
      const matches = sampleStories.filter((story) => story.toLowerCase().includes(query));
      searchResults.textContent = matches.length ? matches.join(' · ') : 'No matching prototype stories.';
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  if (newsletterForm && newsletterEmail && newsletterMessage) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      if (!email || !newsletterEmail.validity.valid) {
        newsletterMessage.textContent = 'Please enter a valid email address.';
        return;
      }
      newsletterMessage.textContent = `Thanks — ${email} is captured in this prototype. The WordPress version will connect to your newsletter provider.`;
      newsletterForm.reset();
    });
  }

  const modalButtons = document.querySelectorAll('[data-modal]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const closeModal = (modal) => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };
  modalButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const modal = document.getElementById(button.dataset.modal);
      if (!modal) return;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  closeButtons.forEach((button) => {
    button.addEventListener('click', () => closeModal(button.closest('.modal')));
  });
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
      if (searchPanel && !searchPanel.hidden) closeSearch();
    }
  });
})();
