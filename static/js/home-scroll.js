/* Home: scroll-reveal per panel + light motif stagger (tablet+). No snap/blur jank. */
(function () {
  if (!document.body || !document.body.classList.contains("is-home")) return;
  var reduced = false;
  var wide = false;
  try {
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}
  try {
    wide = matchMedia("(min-width: 768px)").matches;
  } catch (e) {}
  if (reduced || !wide || !("IntersectionObserver" in window)) return;

  var panels = [].slice.call(document.querySelectorAll("[data-home-panel], .home-panel"));
  if (!panels.length) return;

  panels.forEach(function (p) {
    if (p.classList.contains("cine")) return;
    p.classList.add("home-reveal");
  });

  var pending = panels.filter(function (p) {
    return p.classList.contains("home-reveal");
  });
  if (!pending.length) return;

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        requestAnimationFrame(function () {
          el.classList.add("is-in");
          var kids = el.querySelectorAll(".home-reveal-child, .cards > .card, .saga-toc__item, .story-rail .story-card");
          kids.forEach(function (kid, i) {
            kid.style.setProperty("--reveal-i", String(Math.min(i, 8)));
            kid.classList.add("home-reveal-child");
            requestAnimationFrame(function () {
              kid.classList.add("is-in");
            });
          });
        });
        io.unobserve(el);
      });
    },
    { root: null, rootMargin: "12% 0px -8% 0px", threshold: 0.08 }
  );

  pending.forEach(function (p) {
    io.observe(p);
  });

  requestAnimationFrame(function () {
    pending.forEach(function (p) {
      var r = p.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        p.classList.add("is-in");
        io.unobserve(p);
      }
    });
  });

  /* Soft parallax on cine foreground only */
  var sfg = document.querySelector(".cine .slide.on .sfg, .cine .sfg");
  var cine = document.querySelector(".cine");
  if (sfg && cine) {
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY || 0;
          var h = cine.offsetHeight || 1;
          var t = Math.max(0, Math.min(1, y / h));
          sfg.style.transform = "translate3d(0," + (t * -12).toFixed(2) + "px,0) scale(" + (1.02 + t * 0.02).toFixed(3) + ")";
          ticking = false;
        });
      },
      { passive: true }
    );
  }
})();
