/* Sayfa davranışları: mobil menü, menü gölgesi, e-posta adresini kopyalama. İçerik build.mjs ile statik üretilir. */
(function () {
  'use strict';

  const isEn = document.documentElement.lang === 'en';

  /** Telefonda menü: düğmeyle açılır, bağlantıya tıklayınca ya da Esc ile kapanır. */
  function setupMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;
    const labels = isEn ? ['Close menu', 'Open menu'] : ['Menüyü kapat', 'Menüyü aç'];
    const setOpen = (isOpen) => {
      nav.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? labels[0] : labels[1]);
    };
    setOpen(false);
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupNavShadow() {
    const wrap = document.querySelector('.nav');
    if (!wrap) return;
    const onScroll = () => wrap.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /** Posta istemcisi olmayanlar için: adresi panoya kopyalar, düğme kısa süre "Kopyalandı" der. */
  function setupCopy() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      const original = btn.textContent;
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          btn.textContent = btn.dataset.copied;
        } catch {
          window.prompt('', btn.dataset.copy);
          return;
        }
        setTimeout(() => { btn.textContent = original; }, 1800);
      });
    });
  }

  setupMobileMenu();
  setupNavShadow();
  setupCopy();
})();
