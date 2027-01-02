(function () {
  var stage = document.getElementById("gallery-stage");
  if (!stage) return;

  var main = document.getElementById("gallery-main");
  var caption = document.getElementById("gallery-caption");
  var urlBar = document.getElementById("gallery-url");
  var count = document.getElementById("gallery-count");
  var prev = document.getElementById("gallery-prev");
  var next = document.getElementById("gallery-next");
  var live = document.getElementById("gallery-live");
  var thumbs = Array.prototype.slice.call(stage.querySelectorAll(".gallery-thumb"));
  if (!main || !caption || thumbs.length === 0) return;

  var slides = [
    {
      src: "/assets/screenshots/01-console-home.webp",
      url: "console.examplecorp.com",
      alt: "GateDock Web Console home with the sidebar listing Admin pages and Docked Apps such as Network, IP Addresses, and Kubernetes Clusters",
      caption: "The Web Console is the shared home for every Docked App.",
    },
    {
      src: "/assets/screenshots/02-iam-admin.webp",
      url: "console.examplecorp.com/apps/iam/",
      alt: "IAM Admin Manage Grants dialog for the Network Operator role, listing networking Docked App permission paths",
      caption: "IAM Admin assigns roles and path grants to users and groups.",
    },
    {
      src: "/assets/screenshots/03-app-inventory.webp",
      url: "console.examplecorp.com/apps/inventory/",
      alt: "App Inventory listing healthy Docked Apps including the calculator and the example apps",
      caption: "App Inventory docks each app from its URL and metadata.",
    },
    {
      src: "/assets/screenshots/04-audit-log.webp",
      url: "console.examplecorp.com/apps/audit/",
      alt: "Audit Log Viewer showing recent requests from several users, including a denied 403",
      caption: "The Audit Log Viewer records allows and denies in one place.",
    },
    {
      src: "/assets/screenshots/05-ip-addresses.webp",
      url: "console.examplecorp.com/apps/ipam/",
      alt: "The IP Addresses Docked App open inside the GateDock Web Console, showing network usage bars",
      caption: "A Docked App such as IP Addresses runs inside the Web Console after SSO.",
    },
  ];

  var index = 0;
  var timer = 0;
  var paused = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var intervalMs = 6500;

  function announce() {
    if (!live) return;
    live.textContent = slides[index].caption;
  }

  function setIndex(next, focusThumb) {
    index = (next + slides.length) % slides.length;
    var slide = slides[index];
    main.src = slide.src;
    main.alt = slide.alt;
    caption.textContent = slide.caption;
    if (urlBar) urlBar.textContent = slide.url;
    if (count) count.textContent = index + 1 + " / " + slides.length;
    thumbs.forEach(function (thumb, i) {
      var active = i === index;
      thumb.classList.toggle("is-active", active);
      thumb.setAttribute("aria-selected", active ? "true" : "false");
      thumb.tabIndex = active ? 0 : -1;
    });
    announce();
    if (focusThumb) thumbs[index].focus();
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
  }

  function start() {
    stop();
    if (reduce.matches || paused) return;
    timer = window.setInterval(function () {
      setIndex(index + 1, false);
    }, intervalMs);
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener("click", function () {
      setIndex(i, false);
      start();
    });
  });

  stage.addEventListener("keydown", function (event) {
    var current = thumbs.indexOf(document.activeElement);
    if (current < 0) return;
    var next = current;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (current + 1) % thumbs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (current - 1 + thumbs.length) % thumbs.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = thumbs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setIndex(next, true);
    start();
  });

  function pause() {
    paused = true;
    stop();
  }

  function resume() {
    paused = false;
    start();
  }

  if (prev) {
    prev.addEventListener("click", function () {
      setIndex(index - 1, false);
      start();
    });
  }
  if (next) {
    next.addEventListener("click", function () {
      setIndex(index + 1, false);
      start();
    });
  }

  stage.addEventListener("mouseenter", pause);
  stage.addEventListener("mouseleave", resume);
  stage.addEventListener("focusin", pause);
  stage.addEventListener("focusout", function (event) {
    if (!stage.contains(event.relatedTarget)) resume();
  });

  if (reduce.addEventListener) {
    reduce.addEventListener("change", start);
  }

  setIndex(0, false);
  start();
})();
