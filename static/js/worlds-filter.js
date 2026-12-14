/* Home: consent-gated hideCultures prefs — filter cine pills, world slider, explore cards. */
(function () {
  if (!document.body || !document.body.classList.contains("is-home")) return;
  var H = window.haoma;
  if (!H) return;

  function hideList() {
    var P = H.getPrefs() || {};
    var list = P.hideCultures;
    return Array.isArray(list) ? list.map(String) : [];
  }

  function setHideList(arr) {
    var P = H.getPrefs() || {};
    P.hideCultures = arr;
    H.setPrefs(P);
  }

  function isHidden(cult) {
    if (!cult || cult === "base") return false;
    return hideList().indexOf(cult) >= 0;
  }

  function applyFilters() {
    document.querySelectorAll(".cine .pills [data-pick]").forEach(function (btn) {
      var c = btn.getAttribute("data-pick");
      if (c === "base") return;
      btn.hidden = isHidden(c);
      if (btn.hidden && btn.getAttribute("aria-pressed") === "true") {
        var all = document.querySelector('.cine .pills [data-pick="base"]');
        if (all) all.click();
      }
    });

    document.querySelectorAll(".world-slide[data-culture], .world-dot").forEach(function (el) {
      var c = el.getAttribute("data-culture");
      if (!c && el.hasAttribute("data-world-go")) {
        var track = document.querySelector("[data-world-track]");
        if (track) {
          var slides = track.querySelectorAll(".world-slide[data-culture]");
          var i = +el.getAttribute("data-world-go");
          if (slides[i]) c = slides[i].getAttribute("data-culture");
        }
      }
      if (!c) return;
      el.hidden = isHidden(c);
      if (el.tagName === "LI" && el.hidden) el.setAttribute("inert", "");
      else if (el.tagName === "LI") el.removeAttribute("inert");
    });

    document.querySelectorAll("[data-home-cards] .card[data-culture]").forEach(function (card) {
      card.hidden = isHidden(card.getAttribute("data-culture"));
    });

    document.querySelectorAll(".story-rail .story-card[data-culture], .story-rail [data-culture]").forEach(function (el) {
      var c = el.getAttribute("data-culture");
      if (c) el.hidden = isHidden(c);
    });
  }

  function paintPanel(root) {
    if (!root) return;
    var hides = hideList();
    root.querySelectorAll("[data-world-toggle]").forEach(function (inp) {
      var c = inp.getAttribute("data-world-toggle");
      inp.checked = hides.indexOf(c) < 0;
    });
  }

  function wirePanel() {
    var panel = document.querySelector("[data-worlds-filter]");
    if (!panel) return;
    var openBtn = panel.querySelector("[data-worlds-filter-open]");
    var dialog = panel.querySelector("[data-worlds-filter-dialog]");
    var applyBtn = panel.querySelector("[data-worlds-filter-apply]");
    var closeBtn = panel.querySelector("[data-worlds-filter-close]");

    function open() {
      if (!H.allowed()) {
        var cookieBtn = document.querySelector("[data-cookie-settings]");
        if (cookieBtn) cookieBtn.click();
        return;
      }
      if (dialog) {
        dialog.hidden = false;
        paintPanel(dialog);
        var first = dialog.querySelector("input, button");
        if (first) first.focus();
      }
    }
    function close() {
      if (dialog) dialog.hidden = true;
      if (openBtn) openBtn.focus();
    }
    function apply() {
      if (!dialog) return;
      var next = [];
      dialog.querySelectorAll("[data-world-toggle]").forEach(function (inp) {
        if (!inp.checked) next.push(inp.getAttribute("data-world-toggle"));
      });
      setHideList(next);
      applyFilters();
      close();
    }

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (applyBtn) applyBtn.addEventListener("click", apply);
    if (dialog) {
      dialog.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          e.preventDefault();
          close();
        }
      });
    }
  }

  applyFilters();
  wirePanel();
})();
