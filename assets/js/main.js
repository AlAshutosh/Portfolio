// Theme toggle, project filter, active nav link and reveal-on-scroll.
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme");

  function isDark() {
    var t = root.dataset.theme;
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function syncThemeButton() {
    themeBtn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
    if (!root.dataset.theme) root.dataset.theme = isDark() ? "dark" : "light";
  }
  themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    syncThemeButton();
  });
  syncThemeButton();

  document.getElementById("print").addEventListener("click", function () { window.print(); });
  document.getElementById("year").textContent = new Date().getFullYear();

  // Project filter
  var chips = document.querySelectorAll(".chip");
  var projects = document.querySelectorAll(".project");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.f;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("on", on);
        c.setAttribute("aria-pressed", on);
      });
      projects.forEach(function (p) {
        p.hidden = f !== "all" && p.dataset.tags.split(" ").indexOf(f) === -1;
        // Featured cards only span the full row when every project is shown.
        p.classList.toggle("featured", f === "all" && p.dataset.featured === "1");
      });
    });
  });
  projects.forEach(function (p) { if (p.classList.contains("featured")) p.dataset.featured = "1"; });

  // Nav: border once scrolled, highlight the section in view
  var nav = document.querySelector(".nav");
  window.addEventListener("scroll", function () { nav.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  if ("IntersectionObserver" in window) {
    var links = {};
    document.querySelectorAll(".nav-links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var a = links[e.target.id];
        if (a && e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          a.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".timeline > li, .project, .skills > div, .two-col > div").forEach(function (el) {
      el.classList.add("reveal");
      reveal.observe(el);
    });
  }
})();
