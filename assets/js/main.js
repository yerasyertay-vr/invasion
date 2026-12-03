/* INVASION: Beyond the Walls — site interactions. No tracking, no third-party code. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Header state */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

  /* Active section in nav */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Card glow follows pointer */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* Trailer player: cover image, no autoplay. Playback starts only on user click. */
  var player = document.querySelector("[data-player]");
  var video = player.querySelector("video");
  var cover = player.querySelector(".player__cover");
  function playTrailer() {
    player.classList.add("is-playing");
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* user can press play in the native controls */ });
    video.focus({ preventScroll: true });
  }
  cover.addEventListener("click", playTrailer);
  video.addEventListener("play", function () { player.classList.add("is-playing"); });
  document.querySelectorAll("[data-play-trailer]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      document.getElementById("trailer").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      playTrailer();
    });
  });

  /* Lightbox gallery */
  var shots = [
    { src: "assets/img/shot-1.webp", alt: "Creatures emerging from two portals in a real living room", cap: "Portal invasion — creatures pour into a real living room" },
    { src: "assets/img/shot-2.webp", alt: "Energy Blade raised against an orange octopus creature, with the wrist HUD visible", cap: "Energy Blade and the wrist HUD" },
    { src: "assets/img/shot-3.webp", alt: "Boss battle with The Phantom and its winged illusions", cap: "Boss battle — The Phantom" },
    { src: "assets/img/shot-4.webp", alt: "A swarm of small creatures pouring from a glowing floor rift", cap: "A swarm breaks through a floor rift" },
    { src: "assets/img/shot-5.webp", alt: "Boss battle with The Hive Queen in front of a wall portal", cap: "Boss battle — The Hive Queen" }
  ];
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector(".lightbox__img");
  var lbCap = lb.querySelector(".lightbox__caption");
  var lbClose = lb.querySelector(".lightbox__close");
  var current = 0, lastFocus = null;

  function show(i) {
    current = (i + shots.length) % shots.length;
    lbImg.src = shots[current].src;
    lbImg.alt = shots[current].alt;
    lbCap.textContent = shots[current].cap + "  ·  " + (current + 1) + " / " + shots.length;
    var n = new Image(); n.src = shots[(current + 1) % shots.length].src;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    lbClose.focus();
  }
  function close() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () { lb.hidden = true; }, 250);
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll("[data-lightbox]").forEach(function (b) {
    b.addEventListener("click", function () { open(parseInt(b.getAttribute("data-lightbox"), 10)); });
  });
  lbClose.addEventListener("click", close);
  lb.querySelector(".lightbox__nav--prev").addEventListener("click", function () { show(current - 1); });
  lb.querySelector(".lightbox__nav--next").addEventListener("click", function () { show(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox__figure")) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
    else if (e.key === "Tab") { /* keep focus inside the dialog */
      var f = lb.querySelectorAll("button");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  /* Footer year */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(Math.max(2026, new Date().getFullYear()));
})();
