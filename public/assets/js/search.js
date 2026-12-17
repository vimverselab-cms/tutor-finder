/* =========================================================================
   KHAATA — TUTOR SEARCH
   Filters live in the URL, combine with AND across groups and OR inside a
   group, and drive a "show more" result list. No server, no JSON fetch.
   ========================================================================= */
(function () {
  "use strict";

  var PAGE_SIZE = 9;
  var GROUPS = ["subject", "level", "medium", "mode", "area", "gender"];
  /* URL/filter keys are singular; tutor data fields are plural for a few. */
  var FIELD = {
    subject: "subjects",
    level: "levels",
    medium: "medium",
    mode: "mode",
    area: "areas",
    gender: "gender"
  };
  var SORT_VALUES = ["recommended", "rating", "salary-low", "salary-high", "experience", "name"];
  var SALARY_VALUES = SALARY_BANDS.map(function (band) { return band.id; });

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  var state = {
    q: "",
    subject: [],
    level: [],
    medium: [],
    mode: [],
    area: [],
    gender: [],
    salary: "any",
    sort: "recommended",
    page: 1
  };

  var facets = {};
  GROUPS.forEach(function (group) {
    facets[group] = {};
    TUTORS.forEach(function (tutor) {
      [].concat(tutor[FIELD[group]] || []).forEach(function (value) {
        facets[group][value] = (facets[group][value] || 0) + 1;
      });
    });
  });

  /* ---------- URL → state ------------------------------------------------ */
  function readURL() {
    var params = new URLSearchParams(window.location.search);
    state.q = (params.get("q") || "").trim();

    GROUPS.forEach(function (group) {
      var allowed = group === "subject" ? SUBJECTS.map(function (s) { return s.name; })
        : group === "level" ? LEVELS
        : group === "medium" ? MEDIUMS
        : group === "mode" ? MODES
        : group === "area" ? AREAS
        : GENDERS;
      var raw = params.getAll(group).join(",").split(",");
      var clean = [];
      raw.forEach(function (value) {
        var trimmed = value.trim();
        if (trimmed && allowed.indexOf(trimmed) !== -1 && clean.indexOf(trimmed) === -1) clean.push(trimmed);
      });
      state[group] = clean;
    });

    var salary = params.get("salary");
    state.salary = SALARY_VALUES.indexOf(salary) !== -1 ? salary : "any";
    var sort = params.get("sort");
    state.sort = SORT_VALUES.indexOf(sort) !== -1 ? sort : "recommended";
  }

  function writeURL() {
    var params = new URLSearchParams();
    if (state.q) params.set("q", state.q);
    GROUPS.forEach(function (group) {
      if (state[group].length) params.set(group, state[group].join(","));
    });
    if (state.salary !== "any") params.set("salary", state.salary);
    if (state.sort !== "recommended") params.set("sort", state.sort);

    var query = params.toString();
    var url = window.location.pathname + (query ? "?" + query : "") + window.location.hash;
    try { window.history.replaceState(null, "", url); } catch (err) { /* file:// in some browsers */ }
  }

  /* ---------- filtering -------------------------------------------------- */
  function groupMatch(tutor, group) {
    var chosen = state[group];
    if (!chosen.length) return true;
    var values = [].concat(tutor[FIELD[group]] || []);
    return chosen.some(function (value) { return values.indexOf(value) !== -1; });
  }

  function salaryMatch(tutor) {
    var band = SALARY_BANDS.filter(function (b) { return b.id === state.salary; })[0];
    if (!band || band.id === "any") return true;
    return tutor.salaryMin <= band.max && tutor.salaryMax >= band.min;
  }

  function queryMatch(tutor) {
    if (!state.q) return true;
    var haystack = [
      tutor.name, tutor.institution, tutor.department, tutor.headline,
      tutor.about, tutor.subjects.join(" "), tutor.levels.join(" "),
      tutor.areas.join(" "), tutor.medium.join(" "), tutor.mode.join(" ")
    ].join(" ").toLowerCase();
    return state.q.toLowerCase().split(/\s+/).every(function (word) {
      return haystack.indexOf(word) !== -1;
    });
  }

  function filtered() {
    var list = TUTORS.filter(function (tutor) {
      return queryMatch(tutor) &&
        GROUPS.every(function (group) { return groupMatch(tutor, group); }) &&
        salaryMatch(tutor);
    });

    return list.sort(function (a, b) {
      switch (state.sort) {
        case "rating": return b.rating - a.rating || b.ratingCount - a.ratingCount;
        case "salary-low": return a.salaryMin - b.salaryMin || b.rating - a.rating;
        case "salary-high": return b.salaryMin - a.salaryMin || b.rating - a.rating;
        case "experience": return b.experience - a.experience || b.rating - a.rating;
        case "name": return a.name.localeCompare(b.name);
        default: return (b.rating * 100 + b.ratingCount) - (a.rating * 100 + a.ratingCount);
      }
    });
  }

  /* ---------- filter markup --------------------------------------------- */
  function optionRow(group, value, checked) {
    var count = facets[group] ? facets[group][value] || 0 : 0;
    return (
      '<label class="filter-opt' + (checked ? " is-checked" : "") + '">' +
        '<input type="checkbox" data-filter="' + group + '" value="' + escAttr(value) + '"' + (checked ? " checked" : "") + ">" +
        "<span>" + esc(value) + "</span>" +
        '<span class="n">' + count + "</span>" +
      "</label>"
    );
  }

  function groupBox(title, group, values) {
    return (
      '<div class="filter-group">' +
        '<p class="filter-title">' + title + "</p>" +
        '<div class="filter-list">' +
          values.map(function (value) {
            return optionRow(group, value, state[group].indexOf(value) !== -1);
          }).join("") +
        "</div>" +
      "</div>"
    );
  }

  function controlsHTML(scope) {
    return (
      '<div class="filter-group">' +
        '<p class="filter-title">Keyword</p>' +
        '<div class="filter-search">' +
          '<i data-lucide="search" aria-hidden="true"></i>' +
          '<input type="search" class="input" data-filter="q" value="' + escAttr(state.q) + '" placeholder="Name, subject, area…" aria-label="Search tutors by keyword" autocomplete="off">' +
        "</div>" +
      "</div>" +
      groupBox("Subject", "subject", SUBJECTS.map(function (s) { return s.name; })) +
      groupBox("Class / level", "level", LEVELS) +
      groupBox("Medium", "medium", MEDIUMS) +
      groupBox("Mode", "mode", MODES) +
      groupBox("Area", "area", AREAS) +
      groupBox("Tutor gender", "gender", GENDERS) +
      '<div class="filter-group">' +
        '<p class="filter-title">Monthly budget</p>' +
        '<div class="filter-list">' +
          SALARY_BANDS.map(function (band) {
            return (
              '<label class="filter-opt' + (state.salary === band.id ? " is-checked" : "") + '">' +
                '<input type="radio" name="salary-filter-' + scope + '" data-filter="salary" value="' + band.id + '"' +
                  (state.salary === band.id ? " checked" : "") + ">" +
                "<span>" + esc(band.label) + "</span>" +
              "</label>"
            );
          }).join("") +
        "</div>" +
      "</div>"
    );
  }

  function renderControls() {
    var desktop = $("#filterFields");
    var sheet = $("#sheetFields");
    if (desktop) desktop.innerHTML = controlsHTML("desktop");
    if (sheet) sheet.innerHTML = controlsHTML("sheet");
    if (window.Store) window.Store.initImageFade(document);
    if (window.lucide) lucide.createIcons();
  }

  function syncControls() {
    $$("[data-filter]").forEach(function (input) {
      var key = input.getAttribute("data-filter");
      var value = input.value;
      if (key === "q") {
        if (input !== document.activeElement) input.value = state.q;
        return;
      }
      if (key === "salary") {
        input.checked = value === state.salary;
      } else {
        input.checked = state[key].indexOf(value) !== -1;
      }
      var label = input.closest(".filter-opt");
      if (label) label.classList.toggle("is-checked", input.checked);
    });
  }

  /* ---------- active chips ---------------------------------------------- */
  function activeCount() {
    var count = state.q ? 1 : 0;
    GROUPS.forEach(function (group) { if (state[group].length) count += 1; });
    if (state.salary !== "any") count += 1;
    return count;
  }

  function renderChips() {
    var wrap = $("#activeChips");
    if (!wrap) return;
    var chips = [];

    if (state.q) {
      chips.push('<button type="button" class="chip chip--x" data-clear="q">Search: “' + esc(state.q) + '”<span class="x"><i data-lucide="x"></i></span></button>');
    }
    GROUPS.forEach(function (group) {
      state[group].forEach(function (value) {
        var label = group === "gender" ? "Gender" : group.charAt(0).toUpperCase() + group.slice(1);
        chips.push('<button type="button" class="chip chip--x" data-clear="' + group + '" data-value="' + escAttr(value) + '">' +
          label + ": " + esc(value) + '<span class="x"><i data-lucide="x"></i></span></button>');
      });
    });
    if (state.salary !== "any") {
      var band = SALARY_BANDS.filter(function (b) { return b.id === state.salary; })[0];
      if (band) {
        chips.push('<button type="button" class="chip chip--x" data-clear="salary">Budget: ' + esc(band.label) +
          '<span class="x"><i data-lucide="x"></i></span></button>');
      }
    }

    if (chips.length) {
      wrap.innerHTML = chips.join("") + '<button type="button" class="clear-all" data-clear-all>Clear all</button>';
    } else {
      wrap.innerHTML = "";
    }

    var badge = $("#filterCount");
    if (badge) {
      badge.textContent = activeCount();
      badge.style.display = activeCount() ? "inline-flex" : "none";
    }
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- results ---------------------------------------------------- */
  function emptyHTML() {
    return (
      '<div class="empty-state">' +
        '<span class="ring" aria-hidden="true"><i data-lucide="search-x"></i></span>' +
        "<h3>No tutor matches every filter</h3>" +
        "<p>We would rather show nothing than send a tutor who cannot teach the class or reach the area. Try removing one filter, or tell us what you need.</p>" +
        '<div class="empty-actions">' +
          '<button type="button" class="btn btn-primary" data-clear-all>Clear all filters</button>' +
          '<a class="btn btn-wa" data-wa-link data-wa-message="Hi, I could not find a tutor with my filters" href="' + esc(window.waLink("Hi, I could not find a tutor with my filters")) + '" target="_blank" rel="noopener">' +
            '<i data-lucide="message-circle"></i> Ask on WhatsApp</a>' +
        "</div>" +
      "</div>"
    );
  }

  function renderResults() {
    var grid = $("#resultsGrid");
    if (!grid) return;

    var list = filtered();
    var shown = list.slice(0, state.page * PAGE_SIZE);

    grid.innerHTML = shown.length ? shown.map(window.tutorCardHTML).join("") : emptyHTML();

    var resultCount = $("#resultCount");
    var totalCount = $("#totalCount");
    if (resultCount) resultCount.textContent = shown.length;
    if (totalCount) totalCount.textContent = list.length;

    $$("[data-result-count]").forEach(function (el) { el.textContent = list.length; });
    var sheetCount = $("#sheetCount");
    if (sheetCount) sheetCount.textContent = list.length + " tutor" + (list.length === 1 ? "" : "s") + " available";

    var pagination = $("#pagination");
    if (pagination) {
      var remaining = list.length - shown.length;
      if (remaining > 0) {
        pagination.innerHTML =
          '<div style="width:100%">' +
            '<p class="progress-note">Showing ' + shown.length + " of " + list.length + " matching tutors</p>" +
            '<div style="display:flex;justify-content:center">' +
              '<button type="button" class="btn btn-ghost btn-lg" data-show-more>Show ' + Math.min(PAGE_SIZE, remaining) + " more <i data-lucide=\"chevron-down\"></i></button>" +
            "</div>" +
          "</div>";
      } else if (list.length > PAGE_SIZE) {
        pagination.innerHTML = '<p class="progress-note">All ' + list.length + " matching tutors are shown.</p>";
      } else {
        pagination.innerHTML = "";
      }
    }

    syncControls();
    renderChips();
    if (window.Store) window.Store.initImageFade(grid);
    if (window.initTilt) window.initTilt(grid);
    if (window.lucide) lucide.createIcons();
  }

  function updateAll() {
    calc();
    renderResults();
    writeURL();
  }

  function calc() {
    /* Kept as a hook: result maths happen in renderResults. */
  }

  /* ---------- filter sheet ----------------------------------------------- */
  var sheet = null;
  var sheetTrigger = null;

  function openSheet(trigger) {
    sheet = $("#filterSheet");
    if (!sheet) return;
    sheetTrigger = trigger || document.activeElement;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    document.querySelectorAll("[data-open-filters]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "true");
    });
    if (window.Store) window.Store.syncScrollLock();
    var close = sheet.querySelector("[data-close-filters]");
    if (close) setTimeout(function () { close.focus({ preventScroll: true }); }, 80);
  }

  function closeSheet(restoreFocus) {
    if (!sheet) return;
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    document.querySelectorAll("[data-open-filters]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    if (window.Store) window.Store.syncScrollLock();
    if (restoreFocus !== false && sheetTrigger && typeof sheetTrigger.focus === "function") {
      sheetTrigger.focus({ preventScroll: true });
    }
  }

  /* ---------- events ----------------------------------------------------- */
  function bind() {
    var sortSelect = $("#sortSelect");
    if (sortSelect) {
      sortSelect.value = state.sort;
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        state.page = 1;
        updateAll();
      });
    }

    document.addEventListener("change", function (event) {
      var input = event.target.closest("[data-filter]");
      if (!input || input.getAttribute("data-filter") === "q") return;
      var key = input.getAttribute("data-filter");

      if (key === "salary") {
        state.salary = input.value;
      } else if (state[key].indexOf(input.value) !== -1) {
        if (!input.checked) state[key] = state[key].filter(function (v) { return v !== input.value; });
      } else if (input.checked) {
        state[key].push(input.value);
      }

      state.page = 1;
      updateAll();
    });

    var queryTimer = null;
    document.addEventListener("input", function (event) {
      var input = event.target.closest('[data-filter="q"]');
      if (!input) return;
      state.q = input.value.trim();
      $$('[data-filter="q"]').forEach(function (other) {
        if (other !== input) other.value = input.value;
      });
      clearTimeout(queryTimer);
      queryTimer = setTimeout(function () {
        state.page = 1;
        renderResults();
        writeURL();
      }, 260);
    });

    document.addEventListener("click", function (event) {
      var clear = event.target.closest("[data-clear]");
      if (clear) {
        var key = clear.getAttribute("data-clear");
        if (key === "q") state.q = "";
        else if (key === "salary") state.salary = "any";
        else if (state[key]) state[key] = state[key].filter(function (v) { return v !== clear.getAttribute("data-value"); });
        state.page = 1;
        syncControls();
        updateAll();
        return;
      }

      if (event.target.closest("[data-clear-all]")) {
        state.q = "";
        GROUPS.forEach(function (group) { state[group] = []; });
        state.salary = "any";
        state.page = 1;
        renderControls();
        updateAll();
        if (window.Store) window.Store.toast("Filters cleared");
        return;
      }

      if (event.target.closest("[data-show-more]")) {
        state.page += 1;
        renderResults();
        return;
      }

      if (event.target.closest("[data-reset-filters]")) {
        state.q = "";
        GROUPS.forEach(function (group) { state[group] = []; });
        state.salary = "any";
        state.sort = "recommended";
        state.page = 1;
        if (sortSelect) sortSelect.value = "recommended";
        renderControls();
        updateAll();
        if (window.Store) window.Store.toast("Filters reset");
        return;
      }

      if (event.target.closest("[data-apply-filters]")) {
        closeSheet();
        var results = $(".results");
        if (results) results.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      var open = event.target.closest("[data-open-filters]");
      if (open) {
        openSheet(open);
        return;
      }

      if (event.target.closest("[data-close-filters]")) {
        closeSheet();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!sheet || !sheet.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet();
        return;
      }
      if (window.Store) window.Store.trapFocus(sheet, event);
    });
  }

  /* ---------- helpers ---------------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function escAttr(value) { return esc(value); }

  /* ---------- boot ------------------------------------------------------- */
  function boot() {
    readURL();
    renderControls();
    bind();
    renderResults();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
