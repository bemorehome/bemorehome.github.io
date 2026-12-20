(function () {
  "use strict";

  var rootEl = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------ Intro screen
  // The first screen on every language page is the stay's one-line identity.
  // A click/tap anywhere (or Enter/Space, or the Enter button) fades it out and
  // reveals the main page. Language links inside the intro navigate directly;
  // the link for the current language enters this page instead.
  var intro = document.getElementById("intro");
  function enterSite() {
    if (!intro || intro.classList.contains("is-leaving")) return;
    intro.classList.add("is-leaving");
    rootEl.classList.remove("intro-lock");
    rootEl.classList.add("intro-entered");
    var dismissMs = reduceMotion ? 0 : 1050;
    window.setTimeout(function () {
      if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      intro = null;
    }, dismissMs);
  }
  if (intro) {
    intro.addEventListener("click", function (ev) {
      var a = ev.target.closest ? ev.target.closest("a") : null;
      if (a) {
        if (a.getAttribute("aria-current") === "true") {
          ev.preventDefault();
          enterSite();
        }
        return;
      }
      enterSite();
    });
    document.addEventListener("keydown", function (ev) {
      if (!intro) return;
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var t = ev.target;
      if (t && t.closest && (t.closest("a") || t.closest("button"))) return;
      ev.preventDefault();
      enterSite();
    });
    var enterBtn = document.getElementById("introEnter");
    if (enterBtn) {
      try { enterBtn.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  // ------------------------------------------------------------ Mobile nav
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

  // ------------------------------------------------------------ Scroll-spy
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

  // ------------------------------------------------------------ Scroll reveal
  // Elements only become hidden once JS has taken over (and never for
  // prefers-reduced-motion), so a failed script leaves the page fully visible.
  function initReveal() {
    if (!("IntersectionObserver" in window) || reduceMotion) return;
    var selector = [
      ".section .kicker", ".section h2", ".section .lead",
      ".stats li", ".subhead", ".rooms-hint", ".room-card", ".room-tour",
      ".amen-group", ".know-card", ".rules-list", ".safety-card",
      ".area-map-card", ".here-grid", ".walk-table-wrap",
      ".guide-cat", ".faq-item", ".channel", ".book-note"
    ].join(",");
    var nodes = Array.prototype.slice.call(document.querySelectorAll(selector)).filter(function (el) {
      return !el.closest(".intro");
    });
    nodes.forEach(function (el) {
      el.classList.add("will-reveal");
      var parent = el.parentElement;
      var sibs = parent ? Array.prototype.filter.call(parent.children, function (c) {
        return c.classList.contains("will-reveal");
      }) : [el];
      var idx = sibs.indexOf(el);
      el.style.setProperty("--reveal-delay", Math.min(idx, 6) * 70 + "ms");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in-view");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    nodes.forEach(function (el) { io.observe(el); });
  }
  initReveal();

  // ------------------------------------------------------------ Approximate area map
  // Approximate area map (Leaflet, self-hosted in assets/vendor/leaflet).
  // Tiles: OpenStreetMap standard tiles (free, no API key). Only a translucent
  // circle is drawn around an offset centre — never a pin or the exact location.
  // The map starts locked so page scrolling on a phone always scrolls the page;
  // the first click or tap unlocks it.
  function initAreaMap() {
    var el = document.getElementById("area-map");
    if (!el || typeof window.L === "undefined") return;
    var lat = parseFloat(el.getAttribute("data-lat"));
    var lng = parseFloat(el.getAttribute("data-lng"));
    var radius = parseFloat(el.getAttribute("data-radius")) || 650;
    var zoom = parseInt(el.getAttribute("data-zoom"), 10) || 15;
    if (!isFinite(lat) || !isFinite(lng)) return;
    var fb = el.querySelector(".area-map-fallback");
    if (fb && fb.parentNode) fb.parentNode.removeChild(fb);
    var map = L.map(el, {
      center: [lat, lng],
      zoom: zoom,
      minZoom: 13,
      maxZoom: 17,
      zoomSnap: 0.5,
      scrollWheelZoom: false,
      dragging: false,
      touchZoom: false,
      boxZoom: false,
      doubleClickZoom: false,
      zoomControl: true,
      attributionControl: true
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      minZoom: 13,
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);
    var circle = L.circle([lat, lng], {
      radius: radius,
      color: "#653d29",
      weight: 2,
      opacity: 0.9,
      fillColor: "#653d29",
      fillOpacity: 0.16,
      interactive: false
    }).addTo(map);
    map.fitBounds(circle.getBounds(), { padding: [22, 22] });

    el.classList.add("is-locked");
    var unlocked = false;
    var unlockBtn = document.createElement("button");
    unlockBtn.type = "button";
    unlockBtn.className = "area-map-unlock";
    unlockBtn.textContent = el.getAttribute("data-hint") || "Click or tap the map to pan and zoom";
    el.appendChild(unlockBtn);

    function unlock() {
      if (unlocked) return;
      unlocked = true;
      el.classList.remove("is-locked");
      map.dragging.enable();
      map.touchZoom.enable();
      map.doubleClickZoom.enable();
      map.scrollWheelZoom.enable();
      if (unlockBtn.parentNode) unlockBtn.parentNode.removeChild(unlockBtn);
    }
    unlockBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      unlock();
    });
    el.addEventListener("click", function () { unlock(); });
    el.addEventListener("mouseleave", function () {
      if (unlocked) map.scrollWheelZoom.disable();
    });
    el.addEventListener("mouseenter", function () {
      if (unlocked) map.scrollWheelZoom.enable();
    });
  }
  initAreaMap();

  // ------------------------------------------------------------ Space photo viewer
  // Clicking one of the 8 space cards opens a full-screen viewer with every photo
  // of that space: arrows, keyboard ←/→, swipe, dots and thumbnails.
  function initSpaceViewer() {
    var dlg = document.getElementById("spaceViewer");
    if (!dlg || typeof dlg.showModal !== "function") return;
    var base = dlg.getAttribute("data-base") || "assets/img/";
    var titleEl = dlg.querySelector(".sv-title");
    var curEl = dlg.querySelector(".sv-cur");
    var totalEl = dlg.querySelector(".sv-total");
    var imgEl = dlg.querySelector(".sv-img");
    var prevBtn = dlg.querySelector(".sv-prev");
    var nextBtn = dlg.querySelector(".sv-next");
    var closeBtn = dlg.querySelector(".sv-close");
    var dotsEl = dlg.querySelector(".sv-dots");
    var thumbsEl = dlg.querySelector(".sv-thumbs");
    var stage = dlg.querySelector(".sv-stage");

    var photos = [];
    var spaceName = "";
    var index = 0;
    var lastFocus = null;
    var activeThumb = null;
    var cache = {};

    function srcOf(i) { return base + photos[i]; }
    function preload(i) {
      if (i < 0 || i >= photos.length) return;
      if (cache[i]) return;
      var p = new Image();
      p.src = srcOf(i);
      cache[i] = p;
    }

    function renderThumbs() {
      thumbsEl.innerHTML = "";
      dotsEl.innerHTML = "";
      photos.forEach(function (f, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "sv-thumb";
        b.setAttribute("aria-label", (i + 1) + " / " + photos.length);
        var im = document.createElement("img");
        im.alt = "";
        im.decoding = "async";
        im.src = srcOf(i);
        b.appendChild(im);
        b.addEventListener("click", function () { go(i); });
        thumbsEl.appendChild(b);
        var d = document.createElement("span");
        d.className = "sv-dot";
        dotsEl.appendChild(d);
      });
    }

    function paint(dir) {
      imgEl.classList.remove("is-in", "from-left", "from-right");
      imgEl.src = srcOf(index);
      imgEl.alt = spaceName + " — BeMoreHome";
      void imgEl.offsetWidth;
      if (dir === -1) imgEl.classList.add("from-left");
      else if (dir === 1) imgEl.classList.add("from-right");
      imgEl.classList.add("is-in");
      curEl.textContent = String(index + 1);
      totalEl.textContent = String(photos.length);
      Array.prototype.forEach.call(thumbsEl.children, function (t, i) {
        var on = i === index;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-current", on ? "true" : "false");
        if (on) activeThumb = t;
      });
      Array.prototype.forEach.call(dotsEl.children, function (d, i) {
        d.classList.toggle("is-active", i === index);
      });
      if (activeThumb && activeThumb.scrollIntoView) {
        try { activeThumb.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" }); } catch (e) {}
      }
      preload(index + 1);
      preload(index - 1);
    }

    function go(i) {
      var n = photos.length;
      if (!n) return;
      var next = ((i % n) + n) % n;
      if (next === index) return;
      var dir;
      if (next === index + 1 || (index === n - 1 && next === 0)) dir = 1;
      else dir = -1;
      index = next;
      paint(dir);
    }
    function prev() { go(index - 1); }
    function next() { go(index + 1); }

    function open(card) {
      spaceName = card.getAttribute("data-name") || "";
      photos = (card.getAttribute("data-photos") || "").split("|").filter(Boolean);
      if (!photos.length) return;
      index = 0;
      cache = {};
      lastFocus = document.activeElement;
      titleEl.textContent = spaceName;
      renderThumbs();
      paint(0);
      dlg.showModal();
      body.classList.add("viewer-open");
      closeBtn.focus();
    }

    dlg.addEventListener("close", function () {
      body.classList.remove("viewer-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    dlg.addEventListener("cancel", function (ev) {
      // Escape closes the viewer (native dialog behaviour) — keep body unlock handled by close.
      ev.preventDefault();
      dlg.close();
    });
    dlg.addEventListener("click", function (ev) {
      if (ev.target === dlg) dlg.close();
    });
    closeBtn.addEventListener("click", function () { dlg.close(); });
    prevBtn.addEventListener("click", function (ev) { ev.stopPropagation(); prev(); });
    nextBtn.addEventListener("click", function (ev) { ev.stopPropagation(); next(); });
    dlg.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") { ev.preventDefault(); prev(); }
      else if (ev.key === "ArrowRight") { ev.preventDefault(); next(); }
      else if (ev.key === "Home") { ev.preventDefault(); go(0); }
      else if (ev.key === "End") { ev.preventDefault(); go(photos.length - 1); }
    });

    // Touch swipe
    var sx = null, sy = null, swiped = false;
    stage.addEventListener("touchstart", function (ev) {
      if (ev.touches.length !== 1) return;
      sx = ev.touches[0].clientX;
      sy = ev.touches[0].clientY;
      swiped = false;
    }, { passive: true });
    stage.addEventListener("touchend", function (ev) {
      if (sx === null) return;
      var dx = ev.changedTouches[0].clientX - sx;
      var dy = ev.changedTouches[0].clientY - sy;
      sx = null; sy = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        swiped = true;
        if (dx < 0) next(); else prev();
        window.setTimeout(function () { swiped = false; }, 350);
      }
    }, { passive: true });

    // Clicking the empty dark area around the photo closes the viewer
    stage.addEventListener("click", function (ev) {
      if (swiped) return;
      if (ev.target === stage || ev.target.classList.contains("sv-figure")) dlg.close();
    });

    document.querySelectorAll(".room-card[data-photos]").forEach(function (card) {
      card.addEventListener("click", function () { open(card); });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open(card);
        }
      });
    });
  }
  initSpaceViewer();
})();
