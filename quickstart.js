(function () {
  var root = document.getElementById("qs-carousel");
  if (!root) return;

  var track = root.querySelector(".qs-track");
  var slides = Array.prototype.slice.call(root.querySelectorAll(".qs-slide"));
  var dots = Array.prototype.slice.call(root.querySelectorAll(".qs-dot"));
  var nodes = Array.prototype.slice.call(root.querySelectorAll(".qs-node"));
  var backBtn = root.querySelector(".qs-back");
  var nextBtn = root.querySelector(".qs-next");
  var live = document.getElementById("qs-live");
  var path = root.querySelector(".qs-path-line");
  var pathBase = root.querySelector(".qs-path-base");
  var viewport = root.querySelector(".qs-viewport");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var index = 0;
  var startX = 0;
  var startY = 0;
  var tracking = false;
  var heightReady = false;

  function announce() {
    if (!live) return;
    var title = slides[index].querySelector("h3");
    live.textContent =
      "Step " + (index + 1) + " of " + slides.length + (title ? ": " + title.textContent : "");
  }

  function drawPath() {
    if (!path) return;
    var nodes = Array.prototype.slice.call(root.querySelectorAll(".qs-node"));
    if (nodes.length < 2) return;
    var svg = path.ownerSVGElement;
    var box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    var points = nodes.map(function (node) {
      var rect = node.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - box.left,
        y: rect.top + rect.height / 2 - box.top,
      };
    });
    var start = { x: Math.max(8, points[0].x - 18), y: points[0].y };
    var end = { x: Math.min(box.width - 10, points[points.length - 1].x + 22), y: points[points.length - 1].y };
    var route = [start].concat(points).concat([end]);
    var d = "M" + route[0].x.toFixed(1) + " " + route[0].y.toFixed(1);
    for (var i = 1; i < route.length; i += 1) {
      var prev = route[i - 1];
      var curr = route[i];
      var midX = (prev.x + curr.x) / 2;
      var lift = i % 2 === 0 ? 18 : -18;
      d +=
        " C" +
        midX.toFixed(1) +
        " " +
        (prev.y + lift).toFixed(1) +
        ", " +
        midX.toFixed(1) +
        " " +
        (curr.y - lift).toFixed(1) +
        ", " +
        curr.x.toFixed(1) +
        " " +
        curr.y.toFixed(1);
    }
    path.setAttribute("d", d);
    if (pathBase) pathBase.setAttribute("d", d);
    var tip = root.querySelector(".qs-path-arrow");
    if (tip) {
      tip.setAttribute("transform", "translate(" + end.x.toFixed(1) + " " + end.y.toFixed(1) + ")");
      tip.style.opacity = index === slides.length - 1 ? "1" : "0.35";
    }
    var length = path.getTotalLength ? path.getTotalLength() : 0;
    if (length) {
      var target = length;
      if (index < slides.length - 1) {
        target = lengthAtPoint(path, points[index], length);
      }
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(Math.max(0, length - target));
    }
  }

  function lengthAtPoint(pathEl, point, length) {
    var best = 0;
    var bestDist = Infinity;
    var steps = Math.max(40, Math.round(length / 4));
    for (var i = 0; i <= steps; i += 1) {
      var at = (length * i) / steps;
      var sample = pathEl.getPointAtLength(at);
      var dist = Math.hypot(sample.x - point.x, sample.y - point.y);
      if (dist < bestDist) {
        bestDist = dist;
        best = at;
      }
    }
    return best;
  }

  function syncHeight() {
    if (!viewport || !slides[index]) return;
    var height = slides[index].offsetHeight;
    if (!height) return;
    if (!heightReady) {
      viewport.style.transition = "none";
      viewport.style.height = height + "px";
      void viewport.offsetHeight;
      viewport.style.transition = "";
      heightReady = true;
      return;
    }
    viewport.style.height = height + "px";
  }

  function typingTarget(node) {
    if (!node || node === document.body) return false;
    if (node.closest && node.closest("input, textarea, select, [contenteditable='true'], .qs-code")) {
      return true;
    }
    return false;
  }

  function setIndex(next, focusSlide) {
    var clamped = Math.max(0, Math.min(slides.length - 1, next));
    index = clamped;
    track.style.transform = "translateX(" + -index * 100 + "%)";
    if (viewport) viewport.scrollLeft = 0;
    slides.forEach(function (slide, i) {
      var active = i === index;
      slide.setAttribute("aria-hidden", active ? "false" : "true");
      slide.toggleAttribute("inert", !active);
    });
    dots.forEach(function (dot, i) {
      var active = i === index;
      dot.setAttribute("aria-current", active ? "step" : "false");
      dot.classList.toggle("is-active", active);
    });
    nodes.forEach(function (node, i) {
      var active = i === index;
      node.classList.toggle("is-active", active);
      node.classList.toggle("is-done", i < index);
      if (active) node.setAttribute("aria-current", "step");
      else node.removeAttribute("aria-current");
    });
    if (backBtn) backBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === slides.length - 1;
    root.classList.toggle("qs-reduce", reduce.matches);
    root.setAttribute("data-step", String(index + 1));
    announce();
    syncHeight();
    drawPath();
    window.requestAnimationFrame(function () {
      syncHeight();
      drawPath();
    });
    if (focusSlide) {
      var heading = slides[index].querySelector("h3");
      if (heading) heading.focus({ preventScroll: true });
    }
    if (viewport) viewport.scrollLeft = 0;
  }

  function go(delta, focusSlide) {
    setIndex(index + delta, focusSlide);
  }

  if (backBtn) {
    backBtn.addEventListener("click", function () {
      go(-1, false);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      go(1, false);
    });
  }
  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      setIndex(i, false);
    });
  });
  nodes.forEach(function (node, i) {
    node.addEventListener("click", function () {
      setIndex(i, false);
    });
  });

  root.addEventListener("keydown", function (event) {
    if (event.repeat || event.defaultPrevented) return;
    if (typingTarget(event.target) || typingTarget(document.activeElement)) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      setIndex(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      setIndex(slides.length - 1, true);
    }
  });

  root.addEventListener(
    "touchstart",
    function (event) {
      if (!event.changedTouches.length) return;
      tracking = true;
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  root.addEventListener(
    "touchend",
    function (event) {
      if (!tracking || !event.changedTouches.length) return;
      tracking = false;
      var dx = event.changedTouches[0].clientX - startX;
      var dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) go(1, false);
      else go(-1, false);
    },
    { passive: true }
  );

  root.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy") || "";
      var done = function () {
        button.classList.add("is-copied");
        button.setAttribute("aria-label", "Copied");
        window.setTimeout(function () {
          button.classList.remove("is-copied");
          button.setAttribute("aria-label", button.getAttribute("data-copy-label") || "Copy");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(fallback);
      } else {
        fallback();
      }

      function fallback() {
        var area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          done();
        } catch (err) {}
        document.body.removeChild(area);
      }
    });
  });

  if (reduce.addEventListener) {
    reduce.addEventListener("change", function () {
      root.classList.toggle("qs-reduce", reduce.matches);
    });
  }

  if (typeof ResizeObserver !== "undefined") {
    var slideObserver = new ResizeObserver(function () {
      syncHeight();
    });
    slides.forEach(function (slide) {
      slideObserver.observe(slide);
    });
  }

  window.addEventListener("resize", function () {
    syncHeight();
    drawPath();
  });
  setIndex(0, false);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      syncHeight();
      drawPath();
    });
  }
})();
