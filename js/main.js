/* ==========================================================================
   ANNETTE — interactions
   - sticky header background on scroll
   - inline search toggle in header
   - intersection-observer scroll reveals
   - newsletter form non-blocking
   ========================================================================== */

(function () {
  'use strict';

  // ----- Sticky header background swap -----
  const header = document.querySelector('.c-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 60) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ----- Header search expand -----
  const searchToggle = document.querySelector('[data-search-toggle]');
  const searchBox = document.querySelector('[data-search-box]');
  const searchInput = searchBox ? searchBox.querySelector('input') : null;

  if (searchToggle && searchBox) {
    searchToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = searchBox.classList.toggle('is-open');
      if (isOpen && searchInput) {
        setTimeout(() => searchInput.focus(), 100);
      }
    });

    document.addEventListener('click', (e) => {
      if (!searchBox.contains(e.target) && e.target !== searchToggle) {
        searchBox.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') searchBox.classList.remove('is-open');
    });
  }

  // ----- Scroll-reveal -----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ----- Catalog filter chips (visual only) -----
  const chips = document.querySelectorAll('[data-filter-chip]');
  if (chips.length) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
      });
    });
  }

  // ----- Newsletter form -----
  const form = document.querySelector('[data-newsletter-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button[type="submit"]');
      if (!input || !btn) return;
      if (!input.value || !input.value.includes('@')) {
        input.focus();
        return;
      }
      btn.textContent = 'Готово ✓';
      btn.disabled = true;
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Подписаться';
        btn.disabled = false;
      }, 2400);
    });
  }
})();
