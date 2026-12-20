(function () {
  "use strict";

  // First-visit language gate — Korean root page only (localStorage key: bmh_lang_chosen)
  var LANG_KEY = "bmh_lang_chosen";
  var rootEl = document.documentElement;
  if (typeof window.__bmhGateFallback !== "undefined") {
    clearTimeout(window.__bmhGateFallback);
  }
  function storedLang() {
    try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }
  function closeLangGate(gate) {
    document.body.classList.remove("bmh-lang-open");
    gate.classList.add("is-leaving");
    setTimeout(function () {
      if (gate.parentNode) gate.parentNode.removeChild(gate);
    }, 190);
  }
  function showLangGate() {
    var gate = document.createElement("div");
    gate.className = "lang-gate";
    gate.id = "langGate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "langGateTitle");
    gate.setAttribute("aria-describedby", "langGateNote");
    gate.innerHTML =
      '<div class="lang-gate-card">' +
        '<div class="lang-gate-brand"><span class="brand-mark" aria-hidden="true">B</span><span class="brand-text">BeMoreHome</span></div>' +
        '<h2 class="lang-gate-title" id="langGateTitle">언어를 선택해 주세요</h2>' +
        '<p class="lang-gate-sub">Choose your language · 言語 · 语言</p>' +
        '<div class="lang-gate-options">' +
          '<button type="button" class="lang-option" data-lang="ko" lang="ko"><span class="lang-flag" aria-hidden="true"><svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="9" fill="#cd2e3a"/><path d="M21 20a9 9 0 0 0 18 0 4.5 4.5 0 0 0-9 0 4.5 4.5 0 0 1-9 0Z" fill="#0047a0"/><g stroke="#1d1d1b" stroke-width="2" fill="none"><path d="M8 7h9M8 11h9M8 15h9"/><path d="M43 7h3.5M48.5 7h3.5M43 11h3.5M48.5 11h3.5M43 15h3.5M48.5 15h3.5"/><path d="M8 25h3.5M13.5 25h3.5M8 29h3.5M13.5 29h3.5M8 33h3.5M13.5 33h3.5"/><path d="M43 25h9M43 29h9M43 33h9"/></g></svg></span><span class="lang-name">한국어</span><span class="lang-sub">Korean</span></button>' +
          '<button type="button" class="lang-option" data-lang="en" lang="en"><span class="lang-flag" aria-hidden="true"><svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#fff"/><g fill="#b22234"><rect width="60" height="3.1"/><rect y="6.2" width="60" height="3.1"/><rect y="12.3" width="60" height="3.1"/><rect y="18.5" width="60" height="3.1"/><rect y="24.6" width="60" height="3.1"/><rect y="30.8" width="60" height="3.1"/><rect y="36.9" width="60" height="3.1"/></g><rect width="26" height="21.5" fill="#3c3b6e"/><g fill="#fff"><circle cx="4" cy="4" r="0.9"/><circle cx="9" cy="4" r="0.9"/><circle cx="14" cy="4" r="0.9"/><circle cx="19" cy="4" r="0.9"/><circle cx="24" cy="4" r="0.9"/><circle cx="6.5" cy="8" r="0.9"/><circle cx="11.5" cy="8" r="0.9"/><circle cx="16.5" cy="8" r="0.9"/><circle cx="21.5" cy="8" r="0.9"/><circle cx="4" cy="12" r="0.9"/><circle cx="9" cy="12" r="0.9"/><circle cx="14" cy="12" r="0.9"/><circle cx="19" cy="12" r="0.9"/><circle cx="24" cy="12" r="0.9"/><circle cx="6.5" cy="16" r="0.9"/><circle cx="11.5" cy="16" r="0.9"/><circle cx="16.5" cy="16" r="0.9"/><circle cx="21.5" cy="16" r="0.9"/></g></svg></span><span class="lang-name">English</span><span class="lang-sub">&nbsp;</span></button>' +
          '<button type="button" class="lang-option" data-lang="ja" lang="ja"><span class="lang-flag" aria-hidden="true"><svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="10.5" fill="#bc002d"/></svg></span><span class="lang-name">日本語</span><span class="lang-sub">Japanese</span></button>' +
          '<button type="button" class="lang-option" data-lang="zh" lang="zh-CN"><span class="lang-flag" aria-hidden="true"><svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#de2910"/><polygon points="11.0,5.3 12.2,8.9 15.9,8.9 12.9,11.1 14.1,14.7 11.0,12.5 7.9,14.7 9.1,11.1 6.1,8.9 9.8,8.9" fill="#ffde00"/><polygon points="23.1,2.9 23.0,4.1 24.2,4.6 23.0,4.9 23.0,6.1 22.3,5.1 21.1,5.5 21.9,4.5 21.2,3.5 22.3,3.9" fill="#ffde00"/><polygon points="26.4,7.4 27.2,8.4 28.3,8.0 27.6,9.0 28.4,10.0 27.2,9.6 26.5,10.6 26.5,9.4 25.3,9.1 26.5,8.6" fill="#ffde00"/><polygon points="25.9,14.2 27.0,14.9 27.9,14.1 27.6,15.3 28.6,15.9 27.4,16.0 27.1,17.2 26.7,16.1 25.4,16.1 26.4,15.3" fill="#ffde00"/><polygon points="22.2,18.3 22.8,19.4 24.0,19.2 23.1,20.1 23.7,21.2 22.6,20.6 21.8,21.5 21.9,20.3 20.8,19.8 22.0,19.5" fill="#ffde00"/></svg></span><span class="lang-name">中文</span><span class="lang-sub">Chinese</span></button>' +
        '</div>' +
        '<p class="lang-gate-note" id="langGateNote">선택하신 언어는 이 기기에 저장됩니다. 언제든 위쪽의 KR / EN / JA / ZH 버튼으로 바꿀 수 있어요.</p>' +
      '</div>';
    document.body.appendChild(gate);
    rootEl.classList.remove("bmh-lang-pending");
    document.body.classList.add("bmh-lang-open");
    var options = Array.prototype.slice.call(gate.querySelectorAll(".lang-option"));
    function choose(lang) {
      storeLang(lang);
      if (lang === "ko") {
        closeLangGate(gate);
        return;
      }
      window.location.href = lang + "/";
    }
    options.forEach(function (btn) {
      btn.addEventListener("click", function () {
        choose(btn.getAttribute("data-lang"));
      });
    });
    gate.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        choose("ko");
        return;
      }
      if (ev.key !== "Tab" || !options.length) return;
      var first = options[0];
      var last = options[options.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    });
    options[0].focus();
  }
  if (rootEl.lang === "ko" && !storedLang()) {
    showLangGate();
  } else {
    rootEl.classList.remove("bmh-lang-pending");
  }
  // Remember a language picked from the header switcher too, so the gate never reappears for it
  document.querySelectorAll(".lang-switch a").forEach(function (a) {
    a.addEventListener("click", function () {
      var hl = (a.getAttribute("hreflang") || "").toLowerCase();
      var code = hl.indexOf("zh") === 0 ? "zh" : hl;
      if (["ko", "en", "ja", "zh"].indexOf(code) !== -1) storeLang(code);
    });
  });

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

  // Approximate area map (Leaflet, self-hosted in assets/vendor/leaflet).
  // Tiles: OpenStreetMap standard tiles (free, no API key). CARTO's basemap now shows an
  // "API KEY REQUIRED" watermark without a key, so the official OSM tile server is used.
  // Only a translucent circle is drawn around an offset centre — never a pin or the exact
  // location. The map starts locked (dragging / wheel / touch zoom off) so scrolling the page
  // over the map on a phone always scrolls the page; the first click or tap unlocks it.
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
    // Hand mouse-wheel back to the page as soon as the pointer leaves the map.
    el.addEventListener("mouseleave", function () {
      if (unlocked) map.scrollWheelZoom.disable();
    });
    el.addEventListener("mouseenter", function () {
      if (unlocked) map.scrollWheelZoom.enable();
    });
  }
  initAreaMap();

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
