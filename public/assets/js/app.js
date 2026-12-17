/* =========================================================================
   KHAATA — LANDING PAGE
   Renders the subject notes, featured tutors, areas, counters, tabs,
   testimonials and FAQ. All content comes from tutors.js / config.js.
   ========================================================================= */
(function () {
  "use strict";

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* ---------- hero search ------------------------------------------------ */
  function fillSelect(select, values) {
    if (!select) return;
    values.forEach(function (value) {
      var option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
  }

  function initHeroSearch() {
    fillSelect($("#hero-level"), LEVELS);
    fillSelect($("#hero-subject"), SUBJECTS.map(function (s) { return s.name; }));
    fillSelect($("#hero-area"), AREAS);

    var form = $("#heroSearch");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var params = new URLSearchParams();
      new FormData(form).forEach(function (value, key) {
        if (String(value).trim()) params.set(key, String(value).trim());
      });
      window.location.href = "/tutors" + (params.toString() ? "?" + params.toString() : "");
    });
  }

  /* ---------- subject sticky notes -------------------------------------- */
  function subjectCard(subject) {
    var count = window.tutorCount(subject.name);
    var href = "/tutors?subject=" + encodeURIComponent(subject.name);
    return (
      '<a class="subject-card" href="' + href + '">' +
        '<span class="subject-ico"><i data-lucide="' + esc(subject.icon) + '" aria-hidden="true"></i></span>' +
        '<span class="go"><i data-lucide="arrow-up-right" aria-hidden="true"></i></span>' +
        '<span class="subject-name">' + esc(subject.name) + "</span>" +
        '<span class="subject-bangla" lang="bn">' + esc(subject.bangla) + "</span>" +
        '<span class="subject-count"><i data-lucide="users" aria-hidden="true"></i>' +
          count + " verified tutor" + (count === 1 ? "" : "s") + "</span>" +
      "</a>"
    );
  }

  function subjectFeature(subject, alt) {
    var count = window.tutorCount(subject.name);
    var href = "/tutors?subject=" + encodeURIComponent(subject.name);
    return (
      '<a class="subject-card subject-card--feature" href="' + href + '">' +
        '<img class="feature-img" src="' + esc(subject.image) + '" alt="' + esc(alt) + '" width="900" height="700" loading="lazy" decoding="async" data-fade ' +
          'onerror="this.onerror=null;this.src=\'/assets/img/fallback-subject.svg\'">' +
        '<span class="subject-ico"><i data-lucide="' + esc(subject.icon) + '" aria-hidden="true"></i></span>' +
        '<span class="go"><i data-lucide="arrow-up-right" aria-hidden="true"></i></span>' +
        '<span class="subject-name">' + esc(subject.name) + "</span>" +
        '<span class="subject-bangla" lang="bn">' + esc(subject.bangla) + "</span>" +
        '<span class="subject-count"><i data-lucide="users" aria-hidden="true"></i>' +
          count + " verified tutors · home &amp; online</span>" +
      "</a>"
    );
  }

  function initSubjects() {
    var grid = $("#subjectGrid");
    if (!grid) return;

    var byName = {};
    SUBJECTS.forEach(function (subject) { byName[subject.name] = subject; });

    var sequence = [
      { name: "Mathematics", feature: true },
      { name: "Physics" },
      { name: "Chemistry" },
      { name: "English" },
      { name: "Bangla" },
      { name: "Quran", feature: true },
      { name: "ICT" },
      { name: "IELTS" },
      { name: "Music" },
      { name: "Accounting" }
    ];

    var html = "";
    sequence.forEach(function (item) {
      var subject = byName[item.name];
      if (!subject) return;
      if (item.feature && subject.image) {
        var alt = item.name === "Mathematics"
          ? "Handwritten algebra equations on a notebook page"
          : "A Quran resting open on a wooden stand";
        html += subjectFeature(subject, alt);
      } else {
        html += subjectCard(subject);
      }
    });
    grid.innerHTML = html;

    var levelStrip = $("#levelStrip");
    if (levelStrip) {
      levelStrip.innerHTML =
        '<span class="label">Popular levels</span>' +
        LEVELS.map(function (level) {
          return '<a class="level-chip" href="/tutors?level=' + encodeURIComponent(level) + '">' + esc(level) + "</a>";
        }).join("");
    }

    if (window.Store) window.Store.initImageFade(grid);
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- featured tutors ------------------------------------------- */
  function initFeatured() {
    var grid = $("#featuredTutors");
    if (!grid) return;

    var featured = TUTORS.slice().sort(function (a, b) {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return b.ratingCount - a.ratingCount;
    }).slice(0, 4);

    grid.innerHTML = featured.map(window.tutorCardHTML).join("");
    if (window.Store) window.Store.initImageFade(grid);
    if (window.initTilt) window.initTilt(grid);
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- areas ------------------------------------------------------ */
  function initAreas() {
    var wrap = $("#areaChips");
    if (!wrap) return;

    var counts = {};
    TUTORS.forEach(function (tutor) {
      tutor.areas.forEach(function (area) { counts[area] = (counts[area] || 0) + 1; });
    });

    var areas = AREAS.slice().sort(function (a, b) {
      if ((counts[b] || 0) !== (counts[a] || 0)) return (counts[b] || 0) - (counts[a] || 0);
      return a.localeCompare(b);
    });

    wrap.innerHTML = areas.map(function (area) {
      return (
        '<a class="area-chip" href="/tutors?area=' + encodeURIComponent(area) + '">' +
          '<i data-lucide="map-pin" aria-hidden="true"></i>' + esc(area) +
          '<span class="n">' + (counts[area] || 0) + "</span>" +
        "</a>"
      );
    }).join("");
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- how-it-works tabs ----------------------------------------- */
  function initHowTabs() {
    var tabs = $$("[data-how-tab]");
    if (!tabs.length) return;

    function activate(name, focus) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("data-how-tab") === name;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        if (on && focus) tab.focus();
        var panel = document.getElementById("panel-" + tab.getAttribute("data-how-tab"));
        if (panel) panel.classList.toggle("is-active", on);
      });
      if (window.lucide) lucide.createIcons();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { activate(tab.getAttribute("data-how-tab")); });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        var next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        activate(tabs[next].getAttribute("data-how-tab"), true);
      });
    });
  }

  /* ---------- animated counters ----------------------------------------- */
  function initCounters() {
    var items = $$("[data-count]");
    if (!items.length) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function run(el) {
      var target = Number(el.getAttribute("data-count")) || 0;
      if (reduced) {
        el.textContent = target.toLocaleString("en-IN");
        return;
      }
      var start = null;
      var duration = 1300;
      function step(now) {
        if (!start) start = now;
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-IN");
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window)) {
      items.forEach(run);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- testimonials ---------------------------------------------- */
  function initTestimonials() {
    var track = $("#testiTrack");
    if (!track) return;

    track.innerHTML = TESTIMONIALS.map(function (item) {
      var initials = item.name.split(" ").map(function (part) { return part.charAt(0); }).slice(0, 2).join("");
      return (
        '<article class="testi-card">' +
          '<span class="stars" aria-label="Five out of five">' +
            '<i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>' +
          "</span>" +
          '<p class="testi-quote">“' + esc(item.quote) + '”' +
            '<span class="bangla" lang="bn" style="display:block;margin-top:10px">' + esc(item.bangla) + "</span>" +
          "</p>" +
          '<div class="testi-person">' +
            '<span class="testi-av" aria-hidden="true">' + esc(initials) + "</span>" +
            "<span><strong>" + esc(item.name) + "</strong><span>" + esc(item.meta) + "</span></span>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    function scrollByCard(direction) {
      var card = track.querySelector(".testi-card");
      var width = card ? card.getBoundingClientRect().width + 16 : 360;
      track.scrollBy({ left: direction * width, behavior: "smooth" });
    }

    var prev = $("[data-testi-prev]");
    var next = $("[data-testi-next]");
    if (prev) prev.addEventListener("click", function () { scrollByCard(-1); });
    if (next) next.addEventListener("click", function () { scrollByCard(1); });

    if (window.lucide) lucide.createIcons();
  }

  /* ---------- FAQ -------------------------------------------------------- */
  function initFaq() {
    var list = $("#faqList");
    if (!list) return;

    list.innerHTML = FAQS.map(function (item, index) {
      return (
        '<div class="faq-item" data-faq-item>' +
          '<h3 style="margin:0">' +
            '<button type="button" class="faq-q" id="faq-q-' + index + '" aria-expanded="false" aria-controls="faq-a-' + index + '">' +
              "<span>" + esc(item.q) + "</span>" +
              '<span class="chev" aria-hidden="true"><i data-lucide="chevron-down"></i></span>' +
            "</button>" +
          "</h3>" +
          '<div class="faq-a" id="faq-a-' + index + '" role="region" aria-labelledby="faq-q-' + index + '" aria-hidden="true" inert>' +
            "<div><p>" + esc(item.a) + "</p></div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    list.addEventListener("click", function (event) {
      var button = event.target.closest(".faq-q");
      if (!button) return;
      var item = button.closest("[data-faq-item]");
      var answer = item.querySelector(".faq-a");
      var isOpen = item.classList.contains("is-open");

      $$("[data-faq-item]", list).forEach(function (other) {
        other.classList.remove("is-open");
        var btn = other.querySelector(".faq-q");
        var ans = other.querySelector(".faq-a");
        if (btn) btn.setAttribute("aria-expanded", "false");
        if (ans) {
          ans.setAttribute("aria-hidden", "true");
          ans.setAttribute("inert", "");
        }
      });

      if (!isOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        answer.setAttribute("aria-hidden", "false");
        answer.removeAttribute("inert");
      }
    });

    var first = list.querySelector(".faq-q");
    if (first) first.click();
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- hero parallax --------------------------------------------- */
  function initHeroParallax() {
    var stage = $("#heroStage");
    var stack = $("#heroStack");
    if (!stage || !stack) return;
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    var frame = null;
    stage.addEventListener("pointermove", function (event) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        var rect = stage.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        stack.style.setProperty("--px", (x * 2).toFixed(3));
        stack.style.setProperty("--py", (y * 2).toFixed(3));
      });
    }, { passive: true });

    stage.addEventListener("pointerleave", function () {
      stack.style.setProperty("--px", "0");
      stack.style.setProperty("--py", "0");
    });
  }

  /* ---------- boot ------------------------------------------------------- */
  function boot() {
    initHeroSearch();
    initSubjects();
    initFeatured();
    initAreas();
    initHowTabs();
    initCounters();
    initTestimonials();
    initFaq();
    initHeroParallax();
    /* Shortlist counts change after cards render. */
    if (window.Store) {
      window.Store.syncShortlistUI();
      window.Store.initImageFade(document);
    }
    if (window.lucide) lucide.createIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
