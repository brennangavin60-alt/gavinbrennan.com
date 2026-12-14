/* ==========================================================================
   gavinbrennan.com — interactions
   1 Helpers · 2 Render press + posts · 3 Nav · 4 Phone reveal
   5 Cursor glow, magnetic, card highlight · 6 Smooth scroll (Lenis)
   7 Scroll animations (GSAP + ScrollTrigger)

   Content lives in data.js. Everything here still works if the animation
   libraries fail to load: the page just shows without motion.
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Helpers ------------------------------------------------------------ */
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var ROOT = document.body.getAttribute("data-root") || ""; // "" on the homepage, "../" in /blog/
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // "2026-04-10" -> "10 Apr 2026", "2026-05" -> "May 2026", "" -> ""
  function niceDate(d) {
    if (!d) return "";
    var p = d.split("-");
    var m = MONTHS[parseInt(p[1], 10) - 1] || "";
    return p[2] ? parseInt(p[2], 10) + " " + m + " " + p[0] : (m + " " + p[0]).trim();
  }

  /* 2. Render press + posts from data.js ---------------------------------- */
  var pressEl = $("#press-grid");
  function pressCard(a) {
    // Photo if there is one; otherwise a colour tile with the outlet's logo (or name)
    var thumb = a.image
      ? '<div class="press-card__thumb"><img src="' + esc(ROOT + a.image) + '" alt="" loading="lazy" decoding="async"></div>'
      : '<div class="press-card__thumb press-card__thumb--tile">' +
        (a.logo ? '<span class="press-card__tile-logo"><img src="' + esc(ROOT + a.logo) + '" alt="" loading="lazy" decoding="async"></span>'
                : '<span class="press-card__tile-name">' + esc(a.outlet) + "</span>") +
        "</div>";
    return (
      "<li>" +
      '<a class="press-card glass spot" href="' + esc(a.url) + '" target="_blank" rel="noopener">' +
      thumb +
      '<div class="press-card__body">' +
      (a.logo && a.image ? '<span class="press-card__logo"><img src="' + esc(ROOT + a.logo) + '" alt="' + esc(a.outlet) + ' logo" loading="lazy" decoding="async"></span>' : "") +
      '<div class="press-card__meta"><span class="press-card__outlet">' + esc(a.outlet) + '</span><span class="press-card__date">' + esc(niceDate(a.date)) + "</span></div>" +
      '<h3 class="press-card__title">' + esc(a.headline) + "</h3>" +
      '<span class="press-card__read">' + (/instagram/i.test(a.url) ? "View post" : "Read article") + '<span class="sr-only"> (opens in a new tab)</span></span>' +
      "</div></a></li>"
    );
  }
  // Sort orders: "rank" = most significant first, "date" = newest first, "words" = longest first
  // Sort / filter keys come from the "Sort by" dropdown (#press-sort)
  var TYPE_ORDER = { national: 0, social: 1, local: 2, official: 3 };
  function sortPress(key) {
    // near-copies of a more reputable article sink to the bottom
    var byRank = function (a, b) { return (a.copy ? 1 : 0) - (b.copy ? 1 : 0) || (a.rank || 99) - (b.rank || 99); };
    var list = window.PRESS.slice();
    if (key.indexOf("only:") === 0) {
      var t = key.slice(5);
      return list.filter(function (p) { return p.type === t; }).sort(byRank);
    }
    return list.sort(function (a, b) {
      if (key === "date") return (b.date || "0").localeCompare(a.date || "0");
      if (key === "dateAsc") return (a.date || "9").localeCompare(b.date || "9");
      if (key === "words") return (b.words || 0) - (a.words || 0);
      if (key === "outlet") return a.outlet.replace(/^(The|@)\s*/i, "").localeCompare(b.outlet.replace(/^(The|@)\s*/i, "")) || byRank(a, b);
      if (key === "type") return (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || byRank(a, b);
      return byRank(a, b);
    });
  }
  // Shows the first PRESS_LIMIT cards until "Show all" is pressed
  var PRESS_LIMIT = 8, pressAll = false, pressKey = "rank";
  var moreBtn = document.getElementById("press-more");
  function renderPress(key) {
    pressKey = key;
    var list = sortPress(key);
    pressEl.innerHTML = (pressAll ? list : list.slice(0, PRESS_LIMIT)).map(pressCard).join("");
    if (moreBtn) {
      moreBtn.hidden = list.length <= PRESS_LIMIT;
      moreBtn.textContent = pressAll ? "Show fewer" : "Show all " + list.length + " articles";
      moreBtn.setAttribute("aria-expanded", String(pressAll));
    }
  }
  if (moreBtn) moreBtn.addEventListener("click", function () {
    var before = pressEl.children.length;
    pressAll = !pressAll;
    renderPress(pressKey);
    if (pressAll && window.gsap && !REDUCED) {
      window.gsap.from(Array.prototype.slice.call(pressEl.children, before), { opacity: 0, y: 30, filter: "blur(8px)", duration: 0.9, stagger: 0.06, ease: "power3.out", clearProps: "all" });
    }
    if (!pressAll) document.getElementById("press").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
  });
  if (pressEl && window.PRESS) {
    renderPress("rank");
    var sortSel = document.getElementById("press-sort");
    if (sortSel) sortSel.addEventListener("change", function () {
      var key = sortSel.value;
      if (!window.gsap || REDUCED) { renderPress(key); return; }
      window.gsap.to(pressEl.children, {
        opacity: 0, y: 14, filter: "blur(6px)", duration: 0.35, stagger: 0.03, ease: "power2.in",
        onComplete: function () {
          renderPress(key);
          window.gsap.from(pressEl.children, { opacity: 0, y: 24, filter: "blur(8px)", duration: 0.9, stagger: 0.07, ease: "power3.out", clearProps: "all" });
        }
      });
    });
  }

  function postCard(p) {
    return (
      "<li>" +
      '<a class="post-card glass spot" href="' + esc(ROOT + "blog/" + p.file) + '">' +
      '<div class="post-card__meta">' + esc(niceDate(p.date)) + "</div>" +
      '<h3 class="post-card__title">' + esc(p.title) + "</h3>" +
      '<p class="post-card__excerpt">' + esc(p.excerpt) + "</p>" +
      "</a></li>"
    );
  }
  /* Writing feed: LinkedIn posts/reposts + blog posts, newest first -------- */
  var feedEl = $("#feed");
  if (feedEl) {
    var LI_LOGO = '<svg class="lpost__in" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#0a66c2"/><path fill="#fff" d="M7.1 5.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4ZM5.6 9.8h3v8.8h-3zM10.5 9.8h2.9v1.2c.4-.7 1.4-1.4 2.8-1.4 3 0 3.6 1.9 3.6 4.5v4.5h-3v-4c0-1-.1-2.2-1.4-2.2-1.4 0-1.6 1-1.6 2.1v4.1h-3z"/></svg>';
    var RE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>';
    var REACTS = '<span class="lpost__reacts" aria-hidden="true">' +
      '<i class="r-like"><svg viewBox="0 0 16 16"><path fill="#fff" d="M4 7h1.6l2.1-3.6c.3-.5.9-.6 1.3-.3.4.2.5.7.4 1.1L9 6.5h3c.8 0 1.4.8 1.2 1.6l-.9 3.8c-.2.7-.8 1.1-1.5 1.1H4z"/><rect x="2" y="7" width="1.6" height="6" rx=".5" fill="#fff"/></svg></i>' +
      '<i class="r-clap"><svg viewBox="0 0 16 16"><path fill="#fff" d="M8 2.5l1.3 3.2 3.4.3-2.6 2.2.8 3.3L8 9.8l-2.9 1.7.8-3.3L3.3 6l3.4-.3z"/></svg></i>' +
      '<i class="r-love"><svg viewBox="0 0 16 16"><path fill="#fff" d="M8 13.2 3.3 8.7a2.8 2.8 0 0 1 4-3.9l.7.7.7-.7a2.8 2.8 0 0 1 4 3.9z"/></svg></i></span>';
    function initials(n) { return n.replace(/[^A-Za-zÀ-ž ]/g, "").split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase(); }
    function monthYear(d) { var p = d.split("-"); return (MONTHS[parseInt(p[1], 10) - 1] || "") + " " + p[0]; }
    var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    var liTexts = [];
    function liCard(p) {
      var me = p.author === "Gavin Brennan";
      var src = function (u) { return /^https?:/.test(u) ? u : ROOT + u; };
      var imgs = p.images || [], n = imgs.length, id = liTexts.push(p.text) - 1;
      var media = n
        ? '<div class="lpost__media" data-i="0" data-n="' + n + '"><div class="lpost__track">' +
            imgs.map(function (u, k) { return '<img src="' + esc(src(u)) + '" alt="' + (k ? "" : "Photo from the post") + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" draggable="false">'; }).join("") +
          "</div>" +
          (n > 1
            ? '<button type="button" class="lpost__nav lpost__nav--prev" aria-label="Previous photo" disabled>' + CHEV + "</button>" +
              '<button type="button" class="lpost__nav lpost__nav--next" aria-label="Next photo">' + CHEV + "</button>" +
              '<span class="lpost__count" aria-live="polite">1 / ' + n + "</span>" +
              '<span class="lpost__dots" aria-hidden="true">' + imgs.map(function (u, k) { return "<i" + (k ? "" : ' class="is-on"') + "></i>"; }).join("") + "</span>"
            : "") +
          "</div>"
        : "";
      return '<li class="feed__item"><article class="lpost glass spot' + (n ? "" : " lpost--text") + '">' +
        '<a class="lpost__link" href="' + esc(p.url) + '" target="_blank" rel="noopener" draggable="false" aria-label="' + esc((p.kind === "repost" ? "Repost of " : "Post by ") + p.author + " on LinkedIn (opens in a new tab)") + '"></a>' +
        (p.kind === "repost" ? '<span class="lpost__rp">' + RE_ICON + "Gavin Brennan reposted this</span>" : "") +
        '<span class="lpost__head"><span class="lpost__avatar' + (me ? " lpost__avatar--me" : "") + '">' + esc(initials(p.author)) +
          (p.avatar ? '<img src="' + esc(src(p.avatar)) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">' : "") + "</span>" +
          '<span class="lpost__who"><b>' + esc(p.author) + "</b><small>" + esc(p.headline) + "</small><small>" + esc(monthYear(p.date)) + " · LinkedIn</small></span>" + LI_LOGO + "</span>" +
        '<span class="lpost__text" data-t="' + id + '">' + esc(p.text.replace(/\n{2,}/g, "\n")) + "</span>" +
        '<button type="button" class="lpost__see" aria-expanded="false">…see more</button>' +
        media +
        '<span class="lpost__foot"><span class="lpost__stats">' + (p.reactions ? REACTS + "<span>" + p.reactions + "</span>" : "") +
          (p.comments ? '<span class="lpost__dot">·</span><span>' + p.comments + " comment" + (p.comments === 1 ? "" : "s") + "</span>" : "") + "</span>" +
          '<span class="lpost__go">View on LinkedIn</span></span>' +
        "</article></li>";
    }
    // Hide "see more" on posts that already fit
    function checkSeeMore() {
      $$(".lpost__text", feedEl).forEach(function (t) {
        var b = t.nextElementSibling;
        if (b && !t.parentNode.classList.contains("is-open")) b.hidden = t.scrollHeight <= t.clientHeight + 2;
      });
    }
    // Cards in the same row as an open card keep their own height
    function relaxRow() {
      var open = $$(".lpost.is-open", feedEl).map(function (c) { return c.parentNode.offsetTop; });
      Array.prototype.forEach.call(feedEl.children, function (li) { li.classList.toggle("is-relaxed", open.indexOf(li.offsetTop) > -1 && !li.querySelector(".is-open")); });
    }
    function toggleText(card) {
      var t = card.querySelector(".lpost__text"), b = card.querySelector(".lpost__see");
      var h0 = t.offsetHeight, open = !card.classList.contains("is-open");
      card.classList.toggle("is-open", open);
      t.textContent = open ? liTexts[+t.getAttribute("data-t")] : liTexts[+t.getAttribute("data-t")].replace(/\n{2,}/g, "\n");
      b.textContent = open ? "see less" : "…see more"; b.setAttribute("aria-expanded", String(open));
      relaxRow();
      var h1 = t.offsetHeight;
      if (!REDUCED && t.animate) t.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
      if (window.ScrollTrigger) setTimeout(function () { window.ScrollTrigger.refresh(); }, 460);
    }
    function goPhoto(media, to) {
      var n = +media.getAttribute("data-n"), i = Math.max(0, Math.min(n - 1, to));
      media.setAttribute("data-i", i);
      var imgs = media.querySelectorAll(".lpost__track img");
      if (imgs[i]) imgs[i].loading = "eager";
      if (imgs[i + 1]) imgs[i + 1].loading = "eager";
      media.querySelector(".lpost__track").style.transform = "translateX(" + (-100 * i) + "%)";
      var c = media.querySelector(".lpost__count"); if (c) c.textContent = (i + 1) + " / " + n;
      Array.prototype.forEach.call(media.querySelectorAll(".lpost__dots i"), function (d, k) { d.classList.toggle("is-on", k === i); });
      var pv = media.querySelector(".lpost__nav--prev"), nx = media.querySelector(".lpost__nav--next");
      if (pv) pv.disabled = i === 0; if (nx) nx.disabled = i === n - 1;
    }
    feedEl.addEventListener("click", function (e) {
      var see = e.target.closest(".lpost__see");
      if (see) { e.preventDefault(); toggleText(see.closest(".lpost")); return; }
      var nav = e.target.closest(".lpost__nav");
      if (nav) { e.preventDefault(); var md = nav.closest(".lpost__media"); goPhoto(md, +md.getAttribute("data-i") + (nav.classList.contains("lpost__nav--next") ? 1 : -1)); }
    });
    // Swipe photos on touch screens (and drag with a mouse); a swipe doesn't open the post
    var sw = null, swiped = false;
    feedEl.addEventListener("pointerdown", function (e) {
      var card = e.target.closest(".lpost"); if (!card) return;
      var md = card.querySelector(".lpost__media[data-n]"); if (!md || +md.getAttribute("data-n") < 2) return;
      var r = md.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      sw = { x: e.clientX, y: e.clientY, md: md };
    });
    window.addEventListener("pointerup", function (e) {
      if (!sw) return;
      var dx = e.clientX - sw.x, dy = e.clientY - sw.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; goPhoto(sw.md, +sw.md.getAttribute("data-i") + (dx < 0 ? 1 : -1)); }
      sw = null;
    });
    feedEl.addEventListener("click", function (e) { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
    // A photo that fails to load is dropped; a post with none left becomes text-only
    feedEl.addEventListener("error", function (e) {
      var img = e.target; if (!img.closest || !img.closest(".lpost__track")) return;
      var md = img.closest(".lpost__media"), card = img.closest(".lpost"); img.remove();
      var left = md.querySelectorAll(".lpost__track img").length;
      if (!left) { md.remove(); card.classList.add("lpost--text"); return; }
      md.setAttribute("data-n", left);
      var dots = md.querySelectorAll(".lpost__dots i"); if (dots.length > left) dots[dots.length - 1].remove();
      if (left < 2) $$(".lpost__nav, .lpost__count, .lpost__dots", md).forEach(function (x) { x.remove(); });
      goPhoto(md, Math.min(+md.getAttribute("data-i"), left - 1));
    }, true);
    function blogCard(p) {
      return '<li class="feed__item"><a class="fcard fcard--blog glass spot" href="' + esc(ROOT + "blog/" + p.file) + '">' +
        '<div class="fcard__head"><span class="fcard__tag">Blog</span><small class="fcard__date">' + esc(niceDate(p.date)) + "</small></div>" +
        '<h3 class="fcard__title">' + esc(p.title) + "</h3>" +
        '<p class="fcard__text">' + esc(p.excerpt) + "</p>" +
        '<div class="fcard__foot"><span></span><span class="fcard__go">Read post</span></div>' +
        "</a></li>";
    }
    var feedItems = []
      .concat((window.LINKEDIN || []).map(function (p) { return { src: "linkedin", date: p.date, order: p.order || 0, html: liCard(p) }; }))
      .concat((window.POSTS || []).map(function (p) { return { src: "blog", date: p.date, order: -1, html: blogCard(p) }; }))
      .sort(function (a, b) { return b.date.slice(0, 7).localeCompare(a.date.slice(0, 7)) || a.order - b.order; });

    var FEED_LIMIT = 6, feedAll = false, feedFilter = "all", feedMore = document.getElementById("feed-more");
    function renderFeed() {
      var list = feedItems.filter(function (x) { return feedFilter === "all" || x.src === feedFilter; });
      feedEl.innerHTML = (feedAll ? list : list.slice(0, FEED_LIMIT)).map(function (x) { return x.html; }).join("");
      requestAnimationFrame(checkSeeMore);
      if (feedMore) {
        feedMore.hidden = list.length <= FEED_LIMIT;
        feedMore.textContent = feedAll ? "Show fewer" : "Show all " + list.length;
      }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
    renderFeed();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkSeeMore);
    window.addEventListener("resize", function () { checkSeeMore(); relaxRow(); });
    if (feedMore) feedMore.addEventListener("click", function () {
      var before = feedEl.children.length; feedAll = !feedAll; renderFeed();
      if (feedAll && window.gsap && !REDUCED) window.gsap.from(Array.prototype.slice.call(feedEl.children, before), { opacity: 0, y: 30, filter: "blur(8px)", duration: 0.9, stagger: 0.06, ease: "power3.out", clearProps: "opacity,transform,filter" });
      if (!feedAll) document.getElementById("writing").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
    });
    $$(".seg__btn").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.classList.contains("is-active")) return;
        $$(".seg__btn").forEach(function (x) { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        feedFilter = b.getAttribute("data-feed"); feedAll = false;
        if (!window.gsap || REDUCED) { renderFeed(); return; }
        window.gsap.to(feedEl.children, { opacity: 0, y: 14, filter: "blur(6px)", duration: 0.3, stagger: 0.03, ease: "power2.in", onComplete: function () {
          renderFeed(); window.gsap.from(feedEl.children, { opacity: 0, y: 24, filter: "blur(8px)", duration: 0.8, stagger: 0.06, ease: "power3.out", clearProps: "opacity,transform,filter" });
        } });
      });
    });
  }
  var blogListEl = $("#blog-list"); // /blog/ index: everything
  if (blogListEl && window.POSTS) blogListEl.innerHTML = window.POSTS.map(postCard).join("");

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* 3. Nav ---------------------------------------------------------------- */
  var nav = $(".nav");
  var toggle = $(".nav__toggle");
  // The nav's blue fades in from the top of the page to the About section.
  // On pages without About (the blog), it fades in over the first 300px.
  var aboutEl = $("#about");
  function onScroll() {
    if (!nav) return;
    var y = window.scrollY;
    var end = aboutEl ? Math.max(aboutEl.offsetTop - 120, 200) : 300;
    var p = Math.min(Math.max(y / end, 0), 1);
    nav.style.setProperty("--navp", p.toFixed(3));
    nav.classList.toggle("is-stuck", p > 0.5);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    nav.style.setProperty("--scrollp", max > 0 ? Math.min(y / max, 1).toFixed(4) : "0");
    spy();
  }
  // Highlight the link for the section in view; the pill slides to it
  var pill = $(".nav__pill");
  var spyLinks = $$('.nav__links a[href^="#"]').filter(function (a) { return a.getAttribute("href").length > 1; });
  var spyCur = null;
  function movePill(a) {
    if (!pill) return;
    if (!a || window.innerWidth <= 860) { pill.classList.remove("is-on"); return; }
    if (a.classList.contains("nav__cta")) { pill.classList.remove("is-on"); return; }
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = "translateX(" + a.offsetLeft + "px)";
    pill.classList.add("is-on");
  }
  function spy() {
    var line = window.innerHeight * 0.35, cur = null;
    spyLinks.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute("href"));
      if (sec && sec.getBoundingClientRect().top <= line) cur = a;
    });
    if (cur === spyCur) return;
    spyCur = cur;
    spyLinks.forEach(function (a) { a.classList.toggle("is-active", a === cur); });
    movePill(cur);
  }
  window.addEventListener("resize", function () { movePill(spyCur); });
  window.addEventListener("resize", onScroll);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  /* 4. Phone: click to reveal --------------------------------------------- */
  // The number is stored reversed + base64 in data.js, and only decoded on click.
  window.encodePhone = function (number) {
    var b = btoa(number.split("").reverse().join(""));
    var half = Math.ceil(b.length / 8) * 4;
    return JSON.stringify([b.slice(0, half), b.slice(half)]);
  };
  var phoneBtn = $("#phone-reveal");
  if (phoneBtn && window.PHONE_PARTS) {
    phoneBtn.addEventListener("click", function () {
      var number = atob(window.PHONE_PARTS.join("")).split("").reverse().join("");
      var a = document.createElement("a");
      a.className = phoneBtn.className;
      a.href = "tel:" + number.replace(/[^+\d]/g, "");
      a.innerHTML = phoneBtn.innerHTML;
      a.querySelector(".ctile__value").textContent = number;
      a.querySelector(".ctile__hint").textContent = "Tap to call";
      phoneBtn.parentNode.replaceChild(a, phoneBtn);
      a.focus();
    });
  }

  /* 4a. Location chip: use Apple Maps on Apple devices --------------------- */
  var placeLink = $("#place-link");
  if (placeLink && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) {
    placeLink.href = "https://maps.apple.com/?q=Ballina%2C%20Co.%20Mayo%2C%20Ireland";
  }

  /* 4c. "Happy to help with" rotator --------------------------------------- */
  var hw = $(".helpwith");
  if (hw && !REDUCED) {
    var items = hw.getAttribute("data-items").split("|"), DUR = 2380, cur = -1, timer = 0;
    var stage = document.createElement("div"); stage.className = "helpwith__stage"; stage.setAttribute("aria-hidden", "true");
    var bars = document.createElement("div"); bars.className = "helpwith__bars";
    items.forEach(function (t, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "helpwith__bar";
      b.setAttribute("aria-label", "Show: " + t); b.innerHTML = "<span></span>";
      b.addEventListener("click", function () { show(i); });
      bars.appendChild(b);
    });
    // Row: [prev arrow] [phrase] [next arrow]
    var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    var row = document.createElement("div"); row.className = "helpwith__row";
    var prevBtn = document.createElement("button"); prevBtn.type = "button"; prevBtn.className = "helpwith__arrow helpwith__arrow--prev"; prevBtn.setAttribute("aria-label", "Previous"); prevBtn.innerHTML = CHEV;
    var nextBtn = document.createElement("button"); nextBtn.type = "button"; nextBtn.className = "helpwith__arrow helpwith__arrow--next"; nextBtn.setAttribute("aria-label", "Next"); nextBtn.innerHTML = CHEV;
    prevBtn.addEventListener("click", function () { show((cur - 1 + items.length) % items.length); });
    nextBtn.addEventListener("click", function () { show((cur + 1) % items.length); });
    row.appendChild(prevBtn); row.appendChild(stage); row.appendChild(nextBtn);
    hw.insertBefore(row, hw.querySelector(".helpwith__fallback")); hw.appendChild(bars);
    // Fix the phrase area to the widest phrase so the arrows never jump around
    function fitStage() {
      stage.style.fontSize = "";
      var probe = document.createElement("span"); probe.className = "helpwith__phrase"; probe.style.visibility = "hidden";
      stage.appendChild(probe); var w = 0;
      items.forEach(function (t) { probe.textContent = t; w = Math.max(w, probe.scrollWidth); });
      probe.remove();
      // shrink the type if the widest phrase plus both arrows won't fit the row
      var gap = parseFloat(getComputedStyle(row).columnGap) || 12;
      var stacked = window.matchMedia("(max-width: 560px)").matches; // phones: arrows sit below the phrase
      var avail = stacked ? row.clientWidth - 4 : row.clientWidth - prevBtn.offsetWidth - nextBtn.offsetWidth - gap * 2 - 4;
      if (w > avail) { stage.style.fontSize = (parseFloat(getComputedStyle(stage).fontSize) * avail / w) + "px"; w = avail; }
      stage.style.width = Math.ceil(w + 4) + "px";
    }
    fitStage(); window.addEventListener("resize", fitStage);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStage);
    hw.classList.add("is-live");
    hw.style.setProperty("--dur", DUR + "ms");
    function phraseEl(text) {
      var p = document.createElement("span"); p.className = "helpwith__phrase";
      // colour runs white -> cyan -> lilac across the phrase
      var stops = [[255, 255, 255], [143, 239, 255], [200, 168, 255]], n = Math.max(1, text.length - 1);
      p.innerHTML = text.split("").map(function (ch, i) {
        var t = i / n, s = t < 0.5 ? 0 : 1, f = t < 0.5 ? t / 0.5 : (t - 0.5) / 0.5, A = stops[s], B = stops[s + 1];
        var col = "rgb(" + [0, 1, 2].map(function (k) { return Math.round(A[k] + (B[k] - A[k]) * f); }).join(",") + ")";
        return '<span class="helpwith__ch" style="--i:' + i + ";--c:" + col + '">' + esc(ch) + "</span>";
      }).join("");
      return p;
    }
    function show(i) {
      clearTimeout(timer);
      // fade out the visible phrase; drop any that never got to show (e.g. tab was hidden)
      Array.prototype.forEach.call(stage.querySelectorAll(".helpwith__phrase:not(.is-out)"), function (old) {
        if (!old.classList.contains("is-in")) { old.remove(); return; }
        old.classList.remove("is-in"); old.classList.add("is-out"); setTimeout(function () { old.remove(); }, 900);
      });
      var p = phraseEl(items[i]); stage.appendChild(p);
      requestAnimationFrame(function () { requestAnimationFrame(function () { p.classList.add("is-in"); }); });
      cur = i;
      Array.prototype.forEach.call(bars.children, function (b, k) {
        b.classList.toggle("is-done", k < i);
        b.classList.remove("is-active"); void b.offsetWidth;
        if (k === i) b.classList.add("is-active");
      });
      timer = document.hidden ? 0 : setTimeout(next, DUR);
    }
    function next() { show((cur + 1) % items.length); }
    // pause while the tab is in the background, pick up again on return
    document.addEventListener("visibilitychange", function () {
      if (cur < 0) return;
      if (document.hidden) clearTimeout(timer); else show(cur);
    });
    // start when the contact section comes into view
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); show(0); } }, { threshold: 0.4 });
      io.observe(hw);
    } else show(0);
  }

  /* 4b. Photo captions: "Photo info" button that rolls the caption out ---- */
  $$(".shot__cap").forEach(function (cap, n) {
    var text = cap.textContent.trim();
    var id = "photo-info-" + n;
    cap.classList.add("is-collapsible");
    cap.innerHTML =
      '<button class="shot__btn" type="button" aria-expanded="false" aria-controls="' + id + '">' +
      '<span class="shot__view">' +
      '<span class="shot__label">View photo info</span>' +
      '<span class="shot__text" id="' + id + '">' + esc(text) + "</span>" +
      "</span>" +
      '<span class="shot__icon" aria-hidden="true"></span>' +
      "</button>";
    var btn = cap.querySelector(".shot__btn");
    var view = cap.querySelector(".shot__view");
    var label = cap.querySelector(".shot__label");
    var body = cap.querySelector(".shot__text");

    // Work out the open and closed sizes of the caption window
    function sizes() {
      var figure = cap.parentNode;
      var room = figure.clientWidth - 24 - 56 - 30; // figure padding, badge, icon, gaps
      body.style.width = "auto"; body.style.whiteSpace = "nowrap";
      var natural = Math.ceil(body.scrollWidth) + 1;
      var openW = Math.max(Math.min(natural, room), 80);
      body.style.whiteSpace = ""; body.style.width = openW + "px";
      return {
        closedW: Math.ceil(label.scrollWidth) + 1, closedH: label.offsetHeight,
        openW: openW, openH: body.offsetHeight, multi: natural > room
      };
    }
    function apply() {
      var s = sizes(), open = cap.classList.contains("is-open");
      cap.classList.toggle("is-multi", s.multi);
      view.style.width = (open ? s.openW : s.closedW) + "px";
      view.style.height = (open ? s.openH : s.closedH) + "px";
    }
    btn.addEventListener("click", function () {
      var open = !cap.classList.contains("is-open");
      cap.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      label.setAttribute("aria-hidden", String(open));
      apply();
    });
    apply();
    window.addEventListener("resize", apply);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply);
  });

  /* 5. Cursor glow, magnetic buttons, card highlight ----------------------- */
  if (FINE_POINTER && !REDUCED) {
    // Glow that trails the cursor
    var glow = $(".cursor-glow");
    if (glow) {
      var gx = window.innerWidth / 2, gy = window.innerHeight / 2, tx = gx, ty = gy, glowRaf = 0;
      var tick = function () {
        gx += (tx - gx) * 0.14; gy += (ty - gy) * 0.14;
        glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)";
        glowRaf = Math.abs(tx - gx) + Math.abs(ty - gy) > 0.3 ? requestAnimationFrame(tick) : 0;
      };
      window.addEventListener("pointermove", function (e) {
        tx = e.clientX; ty = e.clientY;
        glow.classList.add("is-on");
        if (!glowRaf) glowRaf = requestAnimationFrame(tick);
      }, { passive: true });
      document.addEventListener("pointerleave", function () { glow.classList.remove("is-on"); });
    }

    // Magnetic: anything with data-magnetic leans toward the cursor
    $$("[data-magnetic]").forEach(function (el) {
      var strength = parseFloat(el.getAttribute("data-magnetic")) || 0.3;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * strength;
        var y = (e.clientY - (r.top + r.height / 2)) * strength;
        if (window.gsap) window.gsap.to(el, { x: x, y: y, duration: 0.35, ease: "power3.out", overwrite: "auto" });
        else el.style.transform = "translate(" + x + "px," + y + "px)";
      });
      el.addEventListener("pointerleave", function () {
        if (window.gsap) window.gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
        else el.style.transform = "";
      });
    });

    // Highlight that follows the pointer across glass cards
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest ? e.target.closest(".spot") : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  /* 6. Smooth scroll (Lenis) ---------------------------------------------- */
  var lenis = null;
  if (window.Lenis && !REDUCED) {
    lenis = new window.Lenis({ lerp: 0.075, wheelMultiplier: 1.05, autoRaf: false });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var loop = function (t) { lenis.raf(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }

  // In-page links
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      var targetEl = id.length > 1 ? $(id) : document.body;
      if (!targetEl) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(id.length > 1 ? targetEl : 0, { offset: -72, duration: 1.2 });
      else targetEl.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", id.length > 1 ? id : location.pathname);
    });
  });

  /* 7. Scroll animations (GSAP + ScrollTrigger) ---------------------------- */
  var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger || REDUCED) { document.documentElement.classList.add("no-motion"); return; } // content is already visible without motion
  gsap.registerPlugin(ScrollTrigger);

  // Split a heading into words (and optionally letters) for masked reveals.
  function split(el, letters) {
    var text = el.textContent.replace(/\s+/g, " ").trim();
    el.setAttribute("data-text", text);
    if (!el.closest("[aria-label]")) el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map(function (w) {
      var inner = letters
        ? w.split("").map(function (c) { return '<span class="sc">' + esc(c) + "</span>"; }).join("")
        : esc(w);
      return '<span class="sw" aria-hidden="true"><span class="swi">' + inner + "</span></span>";
    }).join(" ");
    el.classList.add("is-split");
    return $$(letters ? ".sc" : ".swi", el);
  }

  // Hero: one orchestrated load sequence
  var heroLines = $$(".hero__line");
  if (heroLines.length) {
    var letters = [];
    heroLines.forEach(function (l) { letters = letters.concat(split(l, true)); });
    // Landing sequence. Times are in seconds from page load; raise the
    // durations to make it slower, lower them to make it snappier.
    gsap.timeline({
      defaults: { ease: "power3.out" },
      // When the name has landed, swap the letters back to plain text so the
      // light sweep can run across each whole line.
      onComplete: function () {
        heroLines.forEach(function (l) { l.textContent = l.textContent; l.classList.add("is-shimmer"); });
        // fade the name's glow in now that it's plain text (avoids a pop)
        requestAnimationFrame(function () { var hn = $(".hero__name"); if (hn) hn.classList.add("is-glow"); });
      }
    })
      // 1. Background first
      .fromTo(".hero__canvas", { opacity: 0 }, { opacity: 1, duration: 2.6, ease: "power1.inOut", clearProps: "opacity" }, 0)
      .from([".hero__aura", ".hero__fallback"], { opacity: 0, duration: 2.6, ease: "power1.inOut" }, 0)
      // 2. Name
      .from(letters, { yPercent: 110, opacity: 0, filter: "blur(12px)", duration: 2.4, stagger: 0.085, ease: "expo.out" }, 1.6)
      .from(".nav__bar", { opacity: 0, y: -20, duration: 1.8 }, 2.0)
      // 3. Subtitle
      .from(".hero__tagline", { opacity: 0, y: 30, filter: "blur(6px)", duration: 2 }, 2.9)
      // 4. Photo
      .from(".hero__frame", { opacity: 0, y: 60, scale: 0.96, filter: "blur(10px)", duration: 3, ease: "power2.out", clearProps: "filter" }, 3.5)
      // 5. Buttons
      .from(".hero__actions > *", { opacity: 0, y: 26, duration: 1.8, stagger: 0.2 }, 4.3)
      // 6. Location chip last, then the map draws and the pin drops
      .from(".hero__place", { opacity: 0, y: 18, duration: 1.6, ease: "power3.out" }, 5.2)
      .fromTo(".hero__map-land", { strokeDasharray: 100, strokeDashoffset: 100, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 1, duration: 2.4, ease: "power2.inOut", autoRound: false }, 5.4)
      .to(".hero__map", { "--mapglow": 1, duration: 1.8, ease: "power1.inOut" }, 6.2)
      .from(".hero__pin", { opacity: 0, y: -18, duration: 1, ease: "back.out(2)" }, 7.0)
      .from(".hero__scroll", { opacity: 0, y: -10, duration: 1.6 }, 6.2)
      .timeScale(1.325); // overall landing speed: lower = slower (1 = normal)

    // Hero glow layers fade with the waves as you scroll into About
    gsap.to(".hero__bg", {
      opacity: 0, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Hero content drifts up and fades as you scroll away
    gsap.to(".hero__content", {
      yPercent: -14, opacity: 0.15, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  // About photo: fades in with the scroll, fully visible once the middle of
  // the About section reaches the middle of the screen.
  var aboutPhoto = $(".about__frame");
  if (aboutPhoto) {
    gsap.fromTo(aboutPhoto,
      { opacity: 0, y: 60, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, ease: "none",
        scrollTrigger: { trigger: "#about", start: "top 85%", end: "center center", scrub: 0.6 } });
  }

  // Section headings: words rise out of a mask
  $$("[data-split]").forEach(function (el) {
    gsap.from(split(el, false), {
      yPercent: 115, opacity: 0, filter: "blur(8px)", duration: 1.5, ease: "expo.out", stagger: 0.09,
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
      // Once revealed, go back to plain text so a light can sweep across it
      onComplete: function () {
        el.textContent = el.getAttribute("data-text");
        el.classList.remove("is-split");
        el.classList.add("is-shimmer-title");
      }
    });
  });

  // Single elements
  $$("[data-reveal]").forEach(function (el) {
    gsap.from(el, {
      opacity: 0, y: 40, filter: "blur(8px)", duration: 1.5, ease: "power3.out", clearProps: "transform,opacity,filter",
      scrollTrigger: { trigger: el, start: "top 86%", once: true }
    });
  });

  // Groups: direct children come in one after another
  $$("[data-stagger]").forEach(function (group) {
    gsap.from(group.children, {
      opacity: 0, y: 40, filter: "blur(6px)", duration: 1.3, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity,filter",
      scrollTrigger: { trigger: group, start: "top 84%", once: true }
    });
  });

  // Parallax depth on photos
  $$("[data-parallax]").forEach(function (img) {
    var amount = parseFloat(img.getAttribute("data-parallax")) || 5;
    gsap.fromTo(img, { yPercent: -amount, scale: 1.12 }, {
      yPercent: amount, scale: 1.12, ease: "none",
      scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  // Counters: <b data-count="30000" data-suffix="+">30,000+</b>
  // Optional: data-from, data-prefix, data-suffix, data-decimals
  $$("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count"));
    var from = parseFloat(el.getAttribute("data-from") || "0");
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var state = { v: from };
    var write = function () {
      var n = decimals
        ? state.v.toFixed(decimals)
        : Math.round(state.v).toLocaleString("en-IE");
      el.textContent = prefix + n + suffix;
    };
    write();
    gsap.to(state, {
      v: end, duration: 2, ease: "power3.out", onUpdate: write,
      scrollTrigger: { trigger: el, start: "top 90%", once: true }
    });
  });

  // Achievements: zoom. A mosaic of 30,000 squares (one per student) that
  // the camera zooms into while the counter falls from 100% to 0.01%,
  // ending on one glowing square. Counter and zoom share one timeline.
  var zf = $(".zoomfield"), pctEl = document.getElementById("top-pct");
  if (zf && pctEl) {
    var zc = zf.getContext("2d"), ZDPR = Math.min(window.devicePixelRatio || 1, 2);
    var COLS = 200, ROWS = 150, N = COLS * ROWS;
    var TX = 131, TY = 52;                           // the chosen square
    var rnd = new Float32Array(N);
    for (var q = 0; q < N; q++) rnd[q] = Math.random();
    var zw = 0, zh = 0, z = { p: 0 }, pulse = 0, zRunning = false;
    var zLogo = new Image(); zLogo.src = ROOT + "assets/img/logo-grademate.png";
    zLogo.onload = function () { zDraw(); };

    function zSize() {
      zw = zf.clientWidth; zh = zf.clientHeight;
      zf.width = zw * ZDPR; zf.height = zh * ZDPR; zc.setTransform(ZDPR, 0, 0, ZDPR, 0, 0);
    }
    function smooth(t) { return t * t * (3 - 2 * t); }
    function zDraw() {
      var p = z.p, e = smooth(p);
      zc.clearRect(0, 0, zw, zh);
      var s0 = Math.max(zw / COLS, zh / ROWS) * 1.02, // cover the whole tile (no empty bands)
          s1 = Math.min(zw, zh) * 0.2;
      var sc = s0 * Math.pow(s1 / s0, p);                        // exponential zoom
      var p0x = zw / 2 + (TX + 0.5 - COLS / 2) * s0, p0y = zh / 2 + (TY + 0.5 - ROWS / 2) * s0;
      var narrow = zw < 500;
      var ax = zw * (narrow ? 0.5 : 0.68), ay = zh * (narrow ? 0.17 : 0.3); // where the square ends up
      var tx = p0x + (ax - p0x) * e, ty = p0y + (ay - p0y) * e;  // chosen square's screen position
      var c0 = Math.max(0, Math.floor(TX - tx / sc) - 1), c1 = Math.min(COLS - 1, Math.ceil(TX + (zw - tx) / sc) + 1);
      var r0 = Math.max(0, Math.floor(TY - ty / sc) - 1), r1 = Math.min(ROWS - 1, Math.ceil(TY + (zh - ty) / sc) + 1);
      var size = Math.max(1, sc * 0.64), rad = size > 6 ? size * 0.22 : 0, dim = 1 - 0.72 * e;
      for (var r = r0; r <= r1; r++) {
        for (var c = c0; c <= c1; c++) {
          if (c === TX && r === TY) continue;
          var k = r * COLS + c, x = tx + (c - TX) * sc - size / 2 + sc * 0.5 - sc * 0.5, y = ty + (r - TY) * sc - size / 2;
          var t = c / COLS, a = (0.18 + rnd[k] * 0.5) * dim;
          zc.fillStyle = "rgba(" + (46 + 130 * t | 0) + "," + (200 - 90 * t | 0) + ",255," + a.toFixed(3) + ")";
          if (rad) { zc.beginPath(); zc.roundRect(x, y, size, size, rad); zc.fill(); }
          else zc.fillRect(x, y, size, size);
        }
      }
      // the chosen square
      var glow = e * (0.75 + 0.25 * Math.sin(pulse));
      var R = size * 3.2 + 30 * e;
      var g = zc.createRadialGradient(tx, ty, 0, tx, ty, R);
      g.addColorStop(0, "rgba(46,233,255," + (0.55 * glow).toFixed(3) + ")");
      g.addColorStop(0.45, "rgba(79,134,255," + (0.22 * glow).toFixed(3) + ")");
      g.addColorStop(1, "rgba(79,134,255,0)");
      zc.fillStyle = g; zc.beginPath(); zc.arc(tx, ty, R, 0, 6.283); zc.fill();
      zc.globalAlpha = 0.35 + 0.65 * e;
      zc.beginPath(); zc.roundRect ? zc.roundRect(tx - size / 2, ty - size / 2, size, size, rad) : zc.rect(tx - size / 2, ty - size / 2, size, size);
      if (zLogo.complete && zLogo.naturalWidth) {
        // the chosen square is the GradeMate logo
        zc.save(); zc.clip(); zc.drawImage(zLogo, tx - size / 2, ty - size / 2, size, size); zc.restore();
      } else {
        var lg = zc.createLinearGradient(tx - size / 2, ty - size / 2, tx + size / 2, ty + size / 2);
        lg.addColorStop(0, "#9ff6ff"); lg.addColorStop(0.5, "#4f9bff"); lg.addColorStop(1, "#b583ff");
        zc.fillStyle = lg; zc.fill();
      }
      if (e > 0.6) { // thin white rim + tag
        var f = (e - 0.6) / 0.4;
        zc.globalAlpha = f; zc.strokeStyle = "rgba(255,255,255,0.85)"; zc.lineWidth = 1.5;
        zc.beginPath(); zc.roundRect ? zc.roundRect(tx - size / 2, ty - size / 2, size, size, rad) : zc.rect(tx - size / 2, ty - size / 2, size, size); zc.stroke();
        zc.font = "600 13px Inter, system-ui, sans-serif"; var label = "Our team", lw = zc.measureText(label).width;
        var lx = tx + size / 2 + 14, ly = ty - 13;
        if (lx + lw + 22 > zw - 10) lx = tx - size / 2 - 14 - (lw + 22); // flip left if it would be cut off
        zc.fillStyle = "rgba(12,20,48,0.85)"; zc.strokeStyle = "rgba(127,240,255,0.6)"; zc.lineWidth = 1;
        zc.beginPath(); zc.roundRect ? zc.roundRect(lx, ly, lw + 22, 26, 13) : zc.rect(lx, ly, lw + 22, 26); zc.fill(); zc.stroke();
        zc.fillStyle = "#fff"; zc.fillText(label, lx + 11, ly + 17.5);
      }
      zc.globalAlpha = 1;
      // the counter: exponential, so it falls in step with the zoom
      pctEl.textContent = "Top " + (100 * Math.pow(1e-4, p)).toFixed(2) + "%";
    }
    function zLoop() { if (!zRunning) return; pulse += 0.045; if (z.p >= 1) zDraw(); requestAnimationFrame(zLoop); }
    zSize(); zDraw();
    window.addEventListener("resize", function () { zSize(); zDraw(); });
    gsap.to(z, {
      p: 1, duration: 6, ease: "power2.inOut", onUpdate: zDraw,
      scrollTrigger: { trigger: ".tile--hero", start: "top 55%", once: true }
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
      zRunning = en[0].isIntersecting; if (zRunning) requestAnimationFrame(zLoop);
    }).observe(zf);
  }

  // Recalculate positions once images and fonts have loaded
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
