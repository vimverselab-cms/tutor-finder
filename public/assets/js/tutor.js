/* =========================================================================
   KHAATA — TUTOR PROFILE
   Reads tutor.html?id=KT-101, renders the full profile, related tutors and
   the recently-viewed strip. Updates title / Open Graph for sharing.
   ========================================================================= */
(function () {
  "use strict";

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var root = $("#profileContent");
  if (!root) return;

  var params = new URLSearchParams(window.location.search);
  var tutor = window.TUTORS.filter(function (t) { return t.id === params.get("id"); })[0];

  var WEEK = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function money(value) {
    return window.formatMoney ? window.formatMoney(value) : "৳" + Number(value || 0).toLocaleString("en-IN");
  }

  function starRow(rating) {
    var full = Math.round(rating);
    var html = "";
    for (var i = 1; i <= 5; i += 1) {
      html += '<i data-lucide="star" class="' + (i <= full ? "" : "off") + '" aria-hidden="true"></i>';
    }
    return '<span class="stars" aria-label="' + rating.toFixed(1) + ' out of 5">' + html + "</span>";
  }

  function reviewHTML(review) {
    var initial = review.name.charAt(0).toUpperCase();
    return (
      '<article class="review">' +
        '<div class="review-head">' +
          '<span class="review-av" aria-hidden="true">' + initial + "</span>" +
          "<div><strong>" + esc(review.name) + "</strong>" +
            '<span><i data-lucide="calendar" aria-hidden="true"></i>' + esc(review.date) + " · verified placement</span></div>" +
          starRow(review.rating) +
        "</div>" +
        "<p>" + esc(review.text) + "</p>" +
        '<span class="review-tag"><i data-lucide="badge-check" aria-hidden="true"></i>Guardian confirmed this review</span>' +
      "</article>"
    );
  }

  function notFound() {
    document.title = "Tutor not found — Khaata";
    root.innerHTML =
      '<div class="shell"><div class="notfound">' +
        '<span class="ring" aria-hidden="true"><i data-lucide="user-x"></i></span>' +
        "<h1>That tutor profile is not here</h1>" +
        "<p>The link may be incomplete, or the profile has been moved. Every live tutor is listed in the search page.</p>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px">' +
          '<a class="btn btn-primary" href="/tutors">Browse all tutors <i data-lucide="arrow-right"></i></a>' +
          '<a class="btn btn-ghost" href="/request">Send a request <i data-lucide="send"></i></a>' +
        "</div>" +
      "</div></div>";
    if (window.lucide) lucide.createIcons();
  }

  if (!tutor) {
    notFound();
    return;
  }

  var shortlisted = window.Store ? window.Store.has(tutor.id) : false;
  var requestLink = "/request?tutor=" + encodeURIComponent(tutor.id) +
    "&subject=" + encodeURIComponent(tutor.subjects[0]);
  var askLink = (window.Store ? window.Store.waLink(
    "Hi, I would like to know more about " + tutor.name + " (" + tutor.id + ") for " +
    tutor.subjects[0] + " classes in " + tutor.areas[0] + "."
  ) : "#");

  var facts = [
    { icon: "wallet", label: "Expected salary", value: money(tutor.salaryMin) + "–" + money(tutor.salaryMax) },
    { icon: "calendar-days", label: "Availability", value: tutor.days + " days a week" },
    { icon: "clock", label: "Experience", value: tutor.experience + " years" },
    { icon: "sun-medium", label: "Preferred time", value: tutor.slot }
  ];

  var selectedReviews = tutor.reviews.slice(0, 2);

  root.innerHTML =
    '<section class="profile-hero">' +
      '<div class="shell">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
          '<a href="/">Home</a><i data-lucide="chevron-right" aria-hidden="true"></i>' +
          '<a href="/tutors">Find tutors</a><i data-lucide="chevron-right" aria-hidden="true"></i>' +
          '<span class="current" aria-current="page">' + esc(tutor.name) + "</span>" +
        "</nav>" +

        '<div class="profile-top">' +
          '<div class="profile-photo-wrap">' +
            '<span class="photo-tape" aria-hidden="true"></span>' +
            '<div class="profile-photo">' +
              '<img src="' + esc(tutor.photo) + '" alt="' + esc(tutor.name) + ', ' + esc(tutor.subjects.join(" and ")) + ' tutor in ' + esc(tutor.areas[0]) + '" width="520" height="620" loading="lazy" data-fade ' +
                'onerror="this.onerror=null;this.src=\'/assets/img/fallback-person.svg\'">' +
              '<span class="p-mark verified-pill"><i data-lucide="badge-check" aria-hidden="true"></i>Verified</span>' +
              '<span class="p-caption"><i data-lucide="shield-check" aria-hidden="true"></i>ID &amp; transcript checked</span>' +
            "</div>" +
          "</div>" +

          '<div class="profile-info">' +
            '<div class="profile-badges">' +
              '<span class="badge badge--mint"><i data-lucide="badge-check" aria-hidden="true"></i>Khaata verified</span>' +
              tutor.mode.map(function (mode) {
                return '<span class="badge badge--violet"><i data-lucide="' + (mode === "Home" ? "house" : "laptop") + '" aria-hidden="true"></i>' + mode + "</span>";
              }).join("") +
              '<span class="badge"><i data-lucide="user-round" aria-hidden="true"></i>' + tutor.gender + " tutor</span>" +
              (tutor.rating >= 4.9 ? '<span class="badge badge--sun"><i data-lucide="award" aria-hidden="true"></i>Top rated</span>' : "") +
            "</div>" +
            '<h1 class="profile-title">' + esc(tutor.name) + "</h1>" +
            '<p class="profile-headline">' + esc(tutor.headline) + "</p>" +
            '<div class="profile-meta">' +
              '<span><i data-lucide="building-2" aria-hidden="true"></i>' + esc(tutor.institution) + "</span>" +
              '<span><i data-lucide="graduation-cap" aria-hidden="true"></i>' + esc(tutor.department) + " · " + esc(tutor.year) + "</span>" +
              '<span><i data-lucide="map-pin" aria-hidden="true"></i>' + esc(tutor.areas.join(" · ")) + "</span>" +
              '<span class="rating"><i data-lucide="star" aria-hidden="true"></i>' + tutor.rating.toFixed(1) +
                ' <span class="r-count">(' + tutor.ratingCount + " reviews)</span></span>" +
            "</div>" +

            '<div class="profile-facts">' +
              facts.map(function (fact) {
                return '<div class="pfact"><span><i data-lucide="' + fact.icon + '" aria-hidden="true"></i>' + fact.label + "</span>" +
                  "<strong>" + esc(fact.value) + "</strong></div>";
              }).join("") +
            "</div>" +

            '<div class="profile-actions">' +
              '<a class="btn btn-primary" href="' + requestLink + '">Request this tutor <i data-lucide="arrow-right" aria-hidden="true"></i></a>' +
              '<button type="button" class="btn btn-ghost" data-shortlist="' + esc(tutor.id) + '" aria-pressed="' + (shortlisted ? "true" : "false") + '">' +
                '<i data-lucide="heart" aria-hidden="true"></i><span data-shortlist-label>' + (shortlisted ? "Shortlisted" : "Shortlist") + "</span></button>" +
              '<a class="btn btn-wa" href="' + esc(askLink) + '" target="_blank" rel="noopener"><i data-lucide="message-circle" aria-hidden="true"></i>Ask about this tutor</a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>" +

    '<section class="shell">' +
      '<div class="profile-layout">' +
        '<div class="profile-main">' +

          '<section class="panel">' +
            '<h2><i data-lucide="user-round" aria-hidden="true"></i>About ' + esc(tutor.name.split(" ")[0]) + "</h2>" +
            '<p class="panel-sub">' + esc(tutor.subjects.join(" & ")) + " · " + esc(tutor.levels.join(", ")) + "</p>" +
            '<div class="panel-body prose"><p>' + esc(tutor.about) + "</p></div>" +
            '<div class="policy-callout"><strong>Preferred arrangement</strong>' +
              tutor.days + " days a week, " + tutor.slot.toLowerCase() + " · " + esc(tutor.mode.join(" or ")) +
              " · " + esc(tutor.medium.join(" / ")) + " medium. Confirmed with you after the trial class.</div>" +
          "</section>" +

          '<section class="panel">' +
            '<h2><i data-lucide="book-open" aria-hidden="true"></i>Subjects &amp; levels</h2>' +
            '<div class="panel-body" style="display:grid;gap:14px">' +
              '<div><p class="field-label">Subjects taught</p><div class="fact-chips" style="margin-top:7px">' +
                tutor.subjects.map(function (s) { return '<span class="chip is-active">' + esc(s) + "</span>"; }).join("") +
              "</div></div>" +
              '<div><p class="field-label">Levels</p><div class="fact-chips" style="margin-top:7px">' +
                tutor.levels.map(function (l) { return '<span class="chip">' + esc(l) + "</span>"; }).join("") +
              "</div></div>" +
              '<div><p class="field-label">Medium &amp; mode</p><div class="fact-chips" style="margin-top:7px">' +
                tutor.medium.map(function (m) { return '<span class="chip">' + esc(m) + " medium</span>"; }).join("") +
                tutor.mode.map(function (m) { return '<span class="chip">' + esc(m) + " tuition</span>"; }).join("") +
              "</div></div>" +
            "</div>" +
          "</section>" +

          '<section class="panel">' +
            '<h2><i data-lucide="graduation-cap" aria-hidden="true"></i>Education &amp; checks</h2>' +
            '<div class="panel-body education-list">' +
              '<div class="edu-item"><span class="edu-ico"><i data-lucide="school" aria-hidden="true"></i></span>' +
                "<div><strong>" + esc(tutor.institution) + "</strong><span>" + esc(tutor.department) + " · " + esc(tutor.year) + "</span></div>" +
                '<span class="edu-year">Verified</span></div>' +
              '<div class="edu-item"><span class="edu-ico"><i data-lucide="id-card" aria-hidden="true"></i></span>' +
                "<div><strong>Student ID / NID</strong><span>Checked against the institution before listing.</span></div>" +
                '<span class="edu-year">On file</span></div>' +
              '<div class="edu-item"><span class="edu-ico"><i data-lucide="file-check-2" aria-hidden="true"></i></span>' +
                "<div><strong>Transcript &amp; reference</strong><span>Academic reference confirmed by a phone call.</span></div>" +
                '<span class="edu-year">On file</span></div>' +
            "</div>" +
          "</section>" +

          '<section class="panel">' +
            '<h2><i data-lucide="calendar-days" aria-hidden="true"></i>Availability</h2>' +
            '<p class="panel-sub">Usual weekly slots — the final schedule is agreed with you.</p>' +
            '<div class="panel-body">' +
              '<div class="availability">' +
                WEEK.map(function (day) {
                  var on = tutor.availableDays.indexOf(day) !== -1;
                  return '<div class="day-cell' + (on ? " is-on" : "") + '"><b>' + day + "</b><span>" + (on ? tutor.slot : "—") + "</span></div>";
                }).join("") +
              "</div>" +
              '<p class="availability-note"><i data-lucide="info" aria-hidden="true"></i>Friday is kept free. ' +
                esc(tutor.areas.join(", ")) + " · " + tutor.mode.join(" / ") + ".</p>" +
            "</div>" +
          "</section>" +

          '<section class="panel">' +
            '<h2><i data-lucide="star" aria-hidden="true"></i>Guardian reviews ' +
              '<span class="badge badge--sun" style="margin-left:6px">' + tutor.rating.toFixed(1) + " / 5</span></h2>" +
            '<p class="panel-sub">' + tutor.ratingCount + " reviews · showing a selection · we call guardians after the first month.</p>" +
            '<div class="panel-body review-list" id="reviewList">' +
              selectedReviews.map(reviewHTML).join("") +
            "</div>" +
            (tutor.reviews.length > 2
              ? '<div class="load-more-wrap"><button type="button" class="btn btn-ghost btn-sm" id="showReviews">Show ' +
                (tutor.reviews.length - 2) + " more review" + (tutor.reviews.length - 2 === 1 ? "" : "s") + "</button></div>"
              : "") +
          "</section>" +
        "</div>" +

        '<aside class="profile-side" aria-label="Request this tutor">' +
          '<div class="side-card side-card--violet">' +
            '<p class="side-price-label">Expected salary</p>' +
            '<p class="side-price">' + money(tutor.salaryMin) + "–" + money(tutor.salaryMax) + ' <small>/ month</small></p>' +
            '<div class="side-facts">' +
              '<div><i data-lucide="calendar-days" aria-hidden="true"></i>' + tutor.days + " days a week</div>" +
              '<div><i data-lucide="clock" aria-hidden="true"></i>' + esc(tutor.slot) + " slots</div>" +
              '<div><i data-lucide="map-pin" aria-hidden="true"></i>' + esc(tutor.areas.join(", ")) + "</div>" +
              '<div><i data-lucide="laptop" aria-hidden="true"></i>' + esc(tutor.mode.join(" & ")) + " tuition</div>" +
            "</div>" +
            '<div class="side-actions">' +
              '<a class="btn btn-primary btn-block" href="' + requestLink + '">Request this tutor <i data-lucide="arrow-right" aria-hidden="true"></i></a>' +
              '<button type="button" class="btn btn-ghost btn-block" data-shortlist="' + esc(tutor.id) + '" aria-pressed="' + (shortlisted ? "true" : "false") + '">' +
                '<i data-lucide="heart" aria-hidden="true"></i><span data-shortlist-label>' + (shortlisted ? "Shortlisted" : "Shortlist") + "</span></button>" +
              '<a class="btn btn-wa btn-block" href="' + esc(askLink) + '" target="_blank" rel="noopener"><i data-lucide="message-circle" aria-hidden="true"></i>Ask on WhatsApp</a>' +
            "</div>" +
            '<p class="side-note">Free trial class. No advance payment to Khaata.</p>' +
          "</div>" +

          '<div class="side-card side-card--extra">' +
            '<h3><i data-lucide="shield-check" aria-hidden="true"></i>Verified by Khaata</h3>' +
            '<div class="side-facts">' +
              '<div><i data-lucide="check" aria-hidden="true"></i>Student ID or NID checked</div>' +
              '<div><i data-lucide="check" aria-hidden="true"></i>Transcript or institutional email</div>' +
              '<div><i data-lucide="check" aria-hidden="true"></i>Subject interview completed</div>' +
              '<div><i data-lucide="check" aria-hidden="true"></i>One academic reference</div>' +
            "</div>" +
          "</div>" +

          '<div class="side-card side-card--extra">' +
            '<h3><i data-lucide="info" aria-hidden="true"></i>Before you book</h3>' +
            '<p style="font-size:11px;color:rgb(var(--muted));line-height:1.65;margin-top:8px">' +
              "Salary is paid directly to the tutor after classes begin. Khaata never asks a guardian for advance payment or a deposit.</p>" +
            '<a class="link-more" href="/policy#booking" style="font-size:11px;margin-top:10px;display:inline-flex">Booking &amp; safety policy <i data-lucide="arrow-right"></i></a>' +
          "</div>" +
        "</aside>" +
      "</div>" +

      '<div id="relatedWrap"></div>' +
      '<div id="recentWrap"></div>' +
    "</section>" +

    '<div class="sticky-bar" role="group" aria-label="Tutor actions">' +
      '<button type="button" class="icon-btn" data-shortlist="' + esc(tutor.id) + '" aria-pressed="' + (shortlisted ? "true" : "false") + '" aria-label="Shortlist ' + esc(tutor.name) + '">' +
        '<i data-lucide="heart" aria-hidden="true"></i></button>' +
      '<a class="btn btn-primary" href="' + requestLink + '">Request this tutor <i data-lucide="arrow-right" aria-hidden="true"></i></a>' +
    "</div>";

  document.body.classList.add("has-sticky-bar");

  /* ---------- related tutors --------------------------------------------- */
  function renderRelated() {
    var same = window.TUTORS.filter(function (other) {
      return other.id !== tutor.id && other.subjects.some(function (subject) {
        return tutor.subjects.indexOf(subject) !== -1;
      });
    }).sort(function (a, b) { return b.rating - a.rating || b.ratingCount - a.ratingCount; });

    if (same.length < 3) {
      window.TUTORS.forEach(function (other) {
        if (other.id !== tutor.id && same.indexOf(other) === -1) same.push(other);
      });
    }
    var list = same.slice(0, 3);
    var wrap = $("#relatedWrap");
    if (!wrap || !list.length) return;

    wrap.innerHTML =
      '<div class="related">' +
        '<div class="section-head">' +
          "<div><span class=\"eyebrow\"><i data-lucide=\"users\" aria-hidden=\"true\"></i>More like this</span>" +
            '<h2 class="section-title" style="font-size:clamp(23px,3vw,32px);margin-top:12px">Other tutors for ' + esc(tutor.subjects[0]) + "</h2></div>" +
          '<a class="link-more" href="/tutors?subject=' + encodeURIComponent(tutor.subjects[0]) + '">See all <i data-lucide="arrow-right"></i></a>' +
        "</div>" +
        '<div class="tutor-grid">' + list.map(window.tutorCardHTML).join("") + "</div>" +
      "</div>";
  }

  /* ---------- recently viewed -------------------------------------------- */
  function renderRecent() {
    if (!window.Store) return;
    window.Store.pushRecent(tutor.id);
    var recent = window.Store.recent().filter(function (item) { return item.id !== tutor.id; }).slice(0, 5);
    var wrap = $("#recentWrap");
    if (!wrap || !recent.length) return;

    wrap.innerHTML =
      '<div class="recent-strip">' +
        '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:12px">' +
          "<div><span class=\"eyebrow\"><i data-lucide=\"history\" aria-hidden=\"true\"></i>Recently viewed</span>" +
          '<h2 style="font-size:18px;margin-top:10px">Pick up where you left off</h2></div>' +
          '<a class="link-more" href="/tutors" style="font-size:12px">All tutors <i data-lucide="arrow-right"></i></a>' +
        "</div>" +
        '<div class="recent-row">' +
          recent.map(function (item) {
            return '<a class="recent-card" href="/tutor?id=' + encodeURIComponent(item.id) + '">' +
              '<img src="' + esc(item.photo) + '" alt="" width="44" height="48" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-person.svg\'">' +
              "<span><strong>" + esc(item.name) + "</strong><span>" + esc(item.subjects[0]) + " · " + esc(item.areas[0]) + "</span></span>" +
            "</a>";
          }).join("") +
        "</div>" +
      "</div>";
  }

  /* ---------- meta + structured data ------------------------------------ */
  function updateMeta() {
    var brand = window.CONFIG ? window.CONFIG.brandName : "Khaata";
    var title = tutor.name + " — " + tutor.subjects.join(" & ") + " tutor in " + tutor.areas[0] + " | " + brand;
    var description = tutor.name + " is a verified " + tutor.subjects.join(" and ") + " tutor for " +
      tutor.levels.join(", ") + " in " + tutor.areas.join(", ") + ". " + tutor.experience +
      " years' experience, " + money(tutor.salaryMin) + "–" + money(tutor.salaryMax) +
      " per month. Free trial class.";
    var socialImage = tutor.photo.replace(/w=\d+/, "w=1200").replace(/h=\d+/, "h=630");
    document.title = title;

    var map = {
      'meta[name="description"]': description,
      'meta[property="og:title"]': title,
      'meta[property="og:description"]': description,
      'meta[property="og:image"]': socialImage,
      'meta[name="twitter:title"]': title,
      'meta[name="twitter:description"]': description,
      'meta[name="twitter:image"]': socialImage
    };
    Object.keys(map).forEach(function (selector) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute("content", map[selector]);
    });

    var ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": tutor.name,
      "jobTitle": "Tutor",
      "image": tutor.photo,
      "description": tutor.headline,
      "knowsAbout": tutor.subjects,
      "address": { "@type": "PostalAddress", "addressLocality": tutor.areas[0], "addressRegion": "Dhaka", "addressCountry": "BD" },
      "worksFor": { "@type": "EducationalOrganization", "name": brand },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": tutor.rating,
        "reviewCount": tutor.ratingCount,
        "bestRating": "5"
      }
    };
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  /* ---------- interactions ---------------------------------------------- */
  var showReviews = $("#showReviews");
  if (showReviews) {
    showReviews.addEventListener("click", function () {
      var list = $("#reviewList");
      list.innerHTML = tutor.reviews.map(reviewHTML).join("");
      showReviews.parentElement.remove();
      if (window.lucide) lucide.createIcons();
    });
  }

  if (window.Store) {
    window.Store.onChange(function () {
      var saved = window.Store.has(tutor.id);
      document.querySelectorAll("[data-shortlist-label]").forEach(function (el) {
        el.textContent = saved ? "Shortlisted" : "Shortlist";
      });
    });
    window.Store.syncShortlistUI();
  }

  renderRelated();
  renderRecent();
  updateMeta();
  if (window.Store) window.Store.initImageFade(document);
  if (window.initTilt) window.initTilt(document);
  if (window.lucide) lucide.createIcons();
})();
