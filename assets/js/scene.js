/* ==========================================================================
   Background scene for the homepage
   1. Colour orbs drift across the screen and shift balance as you scroll
   2. A dot grid moves at a slower speed than the page (parallax depth)
   3. A constellation of points drifts, links up when close, reacts to the
      cursor and scrolls at its own speed. It fades in after the hero.
   Respects reduced motion (everything stays still) and pauses when the tab
   is hidden. Fewer points on small screens.
   ========================================================================== */
(function () {
  "use strict";
  var scene = document.querySelector(".scene");
  if (!scene) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var orbs = scene.querySelectorAll(".scene__orb");
  var grid = scene.querySelector(".scene__grid");
  var canvas = document.getElementById("scene-canvas");
  if (reduced) return;

  /* ---- 1 + 2: scroll-linked orbs and grid (GSAP scrub) ---------------- */
  function scrollLinked() {
    var gsap = window.gsap;
    if (!gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);
    var st = { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 1.1 };
    // Each orb follows its own path down the page
    gsap.timeline({ scrollTrigger: st, defaults: { ease: "none" } })
      .to(orbs[0], { xPercent: -120, yPercent: 70, scale: 1.4, opacity: 0.7, duration: 1 }, 0)
      .to(orbs[0], { xPercent: -5, yPercent: 120, scale: 0.9, opacity: 1, duration: 1 }, 1)
      .to(orbs[1], { xPercent: 130, yPercent: -30, scale: 1.3, duration: 1 }, 0)
      .to(orbs[1], { xPercent: 50, yPercent: 40, scale: 1.5, opacity: 0.75, duration: 1 }, 1)
      .to(orbs[2], { xPercent: 60, yPercent: -105, scale: 1.45, duration: 1 }, 0)
      .to(orbs[2], { xPercent: -90, yPercent: -65, scale: 1.05, duration: 1 }, 1);
    gsap.to(grid, { yPercent: -48, ease: "none", scrollTrigger: st });
  }
  if (window.gsap) scrollLinked(); else window.addEventListener("load", scrollLinked);

  /* ---- 3: constellation canvas ---------------------------------------- */
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  var W = 0, H = 0, pts = [], stars = [], mouse = { x: -9999, y: -9999 };
  var LINK = 190;

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var count = W < 700 ? 65 : Math.min(210, Math.round((W * H) / 7000));
    pts = [];
    for (var i = 0; i < count; i++) {
      pts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        depth: 0.25 + Math.random() * 0.75,          // nearer points move more with scroll
        r: 0.9 + Math.random() * 1.9
      });
    }
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });

  var lastScroll = window.scrollY;
  function colour(x, a) {
    // cyan on the left, blue in the middle, violet on the right
    var t = x / W, r, g, b;
    if (t < 0.5) { var k = t / 0.5; r = 46 + (79 - 46) * k; g = 233 + (134 - 233) * k; b = 255; }
    else { var k2 = (t - 0.5) / 0.5; r = 79 + (176 - 79) * k2; g = 134 + (108 - 134) * k2; b = 255; }
    return "rgba(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + "," + a.toFixed(3) + ")";
  }

  var running = true;
  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    var sy = window.scrollY, dy = sy - lastScroll; lastScroll = sy;

    // Fade in once you've scrolled past most of the hero
    var fade = Math.min(Math.max((sy - H * 0.2) / (H * 0.6), 0), 1); // crossfades with the hero waves
    canvas.style.opacity = fade.toFixed(3);
    if (fade <= 0) return;

    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      p.x += p.vx; p.y += p.vy - dy * 0.75 * p.depth;   // drift + scroll parallax
      if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
      // gentle pull towards the cursor
      var mx = mouse.x - p.x, my = mouse.y - p.y, md = mx * mx + my * my;
      if (md < 52000) { p.x += mx * 0.008; p.y += my * 0.008; }
    }
    for (var a = 0; a < pts.length; a++) {
      var A = pts[a];
      for (var b = a + 1; b < pts.length; b++) {
        var B = pts[b], dx = A.x - B.x, dyy = A.y - B.y, d2 = dx * dx + dyy * dyy;
        if (d2 < LINK * LINK) {
          var near = (mouse.x - A.x) * (mouse.x - A.x) + (mouse.y - A.y) * (mouse.y - A.y) < 70000;
          var alpha = (1 - Math.sqrt(d2) / LINK) * (near ? 1 : 0.55) * fade;
          ctx.strokeStyle = colour((A.x + B.x) / 2, alpha);
          ctx.lineWidth = near ? 1.3 : 0.9;
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        }
      }
    }
    // Shooting stars
    if (Math.random() < 0.02 && stars.length < 4) {
      stars.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.5, life: 0, speed: 9 + Math.random() * 6 });
    }
    for (var s = stars.length - 1; s >= 0; s--) {
      var st = stars[s]; st.life++;
      var tx = st.x + st.life * st.speed, ty = st.y + st.life * st.speed * 0.45;
      var g = ctx.createLinearGradient(tx - 140, ty - 63, tx, ty);
      var a2 = Math.max(0, 1 - st.life / 60) * fade;
      g.addColorStop(0, "rgba(127,240,255,0)"); g.addColorStop(1, "rgba(220,245,255," + a2.toFixed(3) + ")");
      ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tx - 140, ty - 63); ctx.lineTo(tx, ty); ctx.stroke();
      if (st.life > 60) stars.splice(s, 1);
    }
    for (var j = 0; j < pts.length; j++) {
      var q = pts[j];
      ctx.fillStyle = colour(q.x, (0.5 + q.depth * 0.5) * fade);
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (0.7 + q.depth * 0.6), 0, 6.283); ctx.fill();
    }
  }
  requestAnimationFrame(frame);
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    if (running) { lastScroll = window.scrollY; requestAnimationFrame(frame); }
  });
})();
