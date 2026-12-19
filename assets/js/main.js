(function () {
  "use strict";

  // Mobile nav toggle
  var body = document.body;
  var toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll("#nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll-spy: highlight the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll("#nav a:not(.nav-cta)"));
  var sections = links
    .map(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          sections.forEach(function (s) {
            var on = s.el === en.target;
            s.link.style.background = on ? "var(--cream)" : "";
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) { obs.observe(s.el); });
  }

  // Lightbox for the photo gallery
  var lb = document.getElementById("lightbox");
  if (lb && typeof lb.showModal === "function") {
    var lbImg = lb.querySelector("img");
    var closeBtn = lb.querySelector(".lb-close");
    document.querySelectorAll(".gallery .shot").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var img = a.querySelector("img");
        if (!img) return;
        ev.preventDefault();
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lb.showModal();
      });
    });
    closeBtn.addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) lb.close();
    });
  }
})();
