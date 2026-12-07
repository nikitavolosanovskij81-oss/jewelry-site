/* ===== Бургер-меню и кнопка «Наверх» (подключается на всех страницах) ===== */
(function () {
  /* --- Бургер-меню --- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    var header = toggle.closest('header');

    var isOpen = function () {
      return toggle.getAttribute('aria-expanded') === 'true';
    };

    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setMenu(!isOpen());
    });

    // Клик по пункту меню или в любом месте вне шапки закрывает меню
    document.addEventListener('click', function (e) {
      if (!isOpen()) return;
      if (e.target.closest('#site-nav a') || !header.contains(e.target)) {
        setMenu(false);
      }
    });

    // Esc закрывает меню и возвращает фокус на кнопку
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    // Экран стал шире 767px (например, повернули планшет) — сбрасываем меню
    var mq = window.matchMedia('(max-width: 767px)');
    mq.addEventListener('change', function (e) {
      if (!e.matches) setMenu(false);
    });
  }

  /* --- Кнопка «Наверх» --- */
  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML =
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
      '<path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  document.body.appendChild(topBtn);

  // Показываем кнопку, когда страницу прокрутили больше чем на один экран
  var ticking = false;
  var updateTopBtn = function () {
    topBtn.classList.toggle('is-visible', window.scrollY > window.innerHeight);
    ticking = false;
  };
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateTopBtn);
    }
  }, { passive: true });
  updateTopBtn();

  topBtn.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // Фокус переносим на логотип, чтобы с клавиатуры продолжить сверху
    var logo = document.querySelector('.logo');
    if (logo) logo.focus({ preventScroll: true });
  });
})();
