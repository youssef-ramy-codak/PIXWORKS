/**
 * PixWorx Legal Pages — Shared JS
 * Handles: theme toggle, language toggle, mobile menu,
 * page transitions, back-to-top, scroll progress
 */
(function () {
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme toggle */
  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
      localStorage.setItem('pixworx-theme', isDark ? 'light' : 'dark');
      if (PixI18n) {
        themeBtn.setAttribute('aria-label',
          PixI18n.t(isDark ? 'theme.toggle.light' : 'theme.toggle.dark'));
      }
    });
  }

  /* Language toggle */
  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var current = PixI18n ? PixI18n.getLang() : 'en';
      PixI18n.setLanguage(current === 'en' ? 'ar' : 'en');
    });
  }

  /* Mobile menu */
  var menuBtn = document.getElementById('mobile-menu-btn');
  var nav = document.querySelector('.nav-links');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* Page entrance animation */
  if (!reducedMotion) {
    document.body.classList.add('page-loaded');
  }

  /* Back to top button + scroll progress */
  var backToTop = document.getElementById('back-to-top');
  var progressRing = document.getElementById('progress-ring');
  var circumference = 2 * Math.PI * 26;
  if (progressRing) progressRing.style.strokeDasharray = circumference;

  window.addEventListener('scroll', function () {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var progress = docHeight > 0 ? scrollY / docHeight : 0;

    if (backToTop) {
      if (scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
    if (progressRing) {
      progressRing.style.strokeDashoffset = circumference - (progress * circumference);
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* Page transition for internal links */
  var transition = document.getElementById('page-transition');
  document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#')) return;
      e.preventDefault();
      if (!transition || reducedMotion) {
        window.location.href = href;
        return;
      }
      transition.classList.add('active');
      setTimeout(function () {
        window.location.href = href;
      }, 400);
    });
  });

  /* Lock scroll to top */
  window.scrollTo(0, 0);
})();