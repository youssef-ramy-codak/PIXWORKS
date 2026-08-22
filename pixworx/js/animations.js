/** PixWorx Animations — Premium */
const PixAnimations = (() => {
  function init() {
    /* Intersection Observer for all reveal types */
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    document
      .querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children",
      )
      .forEach(function (el) {
        observer.observe(el);
      });

    /* Stagger animation for individual elements (only if reduced motion not preferred) */
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-stagger]").forEach(function (el, i) {
        el.style.animationDelay = i * 0.12 + "s";
        el.classList.add("stagger-in");
      });
    }
  }

  function showToast(msg, type) {
    var d = document.createElement("div");
    d.className = "toast toast-" + (type || "info");
    d.textContent = msg;
    var c =
      document.getElementById("toast-container") ||
      (function () {
        var n = document.createElement("div");
        n.id = "toast-container";
        document.body.appendChild(n);
        return n;
      })();
    c.appendChild(d);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        d.classList.add("show");
      });
    });
    setTimeout(function () {
      d.classList.remove("show");
      setTimeout(function () {
        d.remove();
      }, 400);
    }, 3500);
  }

  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme");
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("pixworx-theme", next);
      /* Rotate the icon */
      var svg = btn.querySelector('svg:not([style*="display: none"])');
      if (svg) {
        svg.style.transform = "rotate(360deg) scale(0.5)";
        setTimeout(function () {
          svg.style.transform = "";
        }, 400);
      }
      /* Update aria-label */
      if (typeof PixI18n !== "undefined") {
        var label =
          next === "dark"
            ? PixI18n.t("theme.toggle.dark")
            : PixI18n.t("theme.toggle.light");
        btn.setAttribute("aria-label", label);
      }
    });
  }

  function initLangToggle() {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var cur = PixI18n.getLang();
      PixI18n.setLanguage(cur === "ar" ? "en" : "ar");
    });
  }

  return {
    init: init,
    showToast: showToast,
    initThemeToggle: initThemeToggle,
    initLangToggle: initLangToggle,
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  PixI18n.init();
  PixAnimations.initThemeToggle();
  PixAnimations.initLangToggle();
  PixAnimations.init();
});
