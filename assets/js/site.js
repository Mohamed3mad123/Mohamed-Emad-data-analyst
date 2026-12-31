(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        nav.classList.remove("is-open");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        nav.classList.remove("is-open");
      }
    });
  }

  // Automatically rotate project images while keeping each image accessible.
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".auto-slideshow").forEach(function (group) {
    var slides = Array.from(group.querySelectorAll(":scope > img"));
    if (slides.length < 2) return;
    var current = slides.findIndex(function (slide) { return slide.classList.contains("is-active"); });
    if (current < 0) current = 0;
    slides.forEach(function (slide, index) {
      slide.classList.toggle("is-active", index === current);
      slide.setAttribute("aria-hidden", index === current ? "false" : "true");
    });
    if (reducedMotion) return;
    var interval = Math.max(2500, Number(group.getAttribute("data-interval")) || 4500);
    var paused = false;
    group.addEventListener("mouseenter", function () { paused = true; });
    group.addEventListener("mouseleave", function () { paused = false; });
    group.addEventListener("focusin", function () { paused = true; });
    group.addEventListener("focusout", function () { paused = false; });
    window.setInterval(function () {
      if (paused || document.hidden) return;
      slides[current].classList.remove("is-active");
      slides[current].setAttribute("aria-hidden", "true");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
      slides[current].setAttribute("aria-hidden", "false");
    }, interval);
  });
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
})();