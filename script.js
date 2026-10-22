/* =========================================================
   Mastery Journal — interactions
   ========================================================= */
(function () {
  "use strict";

  /* Current year in the footer */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Nav: background on scroll + "over hero" state ---- */
  var nav = document.getElementById("nav");
  var hero = document.querySelector(".hero");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y > 30) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");

    var heroH = hero ? hero.offsetHeight - 90 : 0;
    if (y < heroH) nav.classList.add("hero-over");
    else nav.classList.remove("hero-over");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
      toggle.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
      });
    });
  }

  /* ---- Accordion: journal entries ---- */
  var summaries = document.querySelectorAll(".entry-summary");
  summaries.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var detail = btn.parentElement.querySelector(".entry-detail");
      var open = btn.getAttribute("aria-expanded") === "true";
      if (open) {
        detail.style.maxHeight = null;
        btn.setAttribute("aria-expanded", "false");
      } else {
        detail.style.maxHeight = detail.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  /* Keep an open panel sized correctly on resize */
  window.addEventListener("resize", function () {
    document.querySelectorAll('.entry-summary[aria-expanded="true"]').forEach(function (btn) {
      var detail = btn.parentElement.querySelector(".entry-detail");
      detail.style.maxHeight = detail.scrollHeight + "px";
    });
  });

  /* ---- Degree tabs ---- */
  var tabs = document.querySelectorAll(".deg-tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
      document.querySelectorAll(".deg-panel").forEach(function (p) { p.classList.remove("active"); });
      t.classList.add("active"); t.setAttribute("aria-selected", "true");
      var panel = document.getElementById("panel-" + t.getAttribute("data-tab"));
      if (panel) panel.classList.add("active");
    });
  });

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Program progress bar (only if the band is present) ---- */
  var COMPLETED = 7, TOTAL = 11;
  var fill = document.getElementById("progressFill");
  var band = document.getElementById("progress");
  var fired = false;
  function fillBar() {
    if (fired || !fill) return;
    fired = true;
    fill.style.width = (COMPLETED / TOTAL * 100).toFixed(1) + "%";
  }
  if (band && "IntersectionObserver" in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { fillBar(); io2.disconnect(); } });
    }, { threshold: 0.4 });
    io2.observe(band);
  } else {
    fillBar();
  }

  /* ---- Active nav link by section ---- */
  var sections = ["about", "degrees", "journal", "work", "skills", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navAnchors = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    var h = a.getAttribute("href");
    if (h && h.charAt(0) === "#") navAnchors[h.slice(1)] = a;
  });
  if ("IntersectionObserver" in window && sections.length) {
    var io3 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(navAnchors).forEach(function (k) { navAnchors[k].classList.remove("active"); });
          var id = e.target.id;
          if (navAnchors[id]) navAnchors[id].classList.add("active");
        }
      });
    }, { threshold: 0.55 });
    sections.forEach(function (s) { io3.observe(s); });
  }
})();
