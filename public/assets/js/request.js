/* =========================================================================
   KHAATA — REQUESTS
   Guardian request + tutor application → validated form → reference ID →
   WhatsApp handoff → success screen → local history. No server.
   ========================================================================= */
(function () {
  "use strict";

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  var params = new URLSearchParams(window.location.search);
  var requestedTutor = window.TUTORS.filter(function (t) { return t.id === params.get("tutor"); })[0] || null;
  var guardianForm = $("#guardianForm");
  var joinForm = $("#joinForm");
  var submitted = false;

  var sets = {
    guardianSubjects: new Set(),
    joinSubjects: new Set(),
    joinLevels: new Set(),
    joinAreas: new Set()
  };

  /* ---------- helpers ---------------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function num(id) {
    return Number(val(id)) || 0;
  }

  function checkedRadio(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }

  function checkedValues(name) {
    return $$('input[name="' + name + '"]:checked').map(function (input) { return input.value; });
  }

  function mediumLabel(value) {
    if (value === "English" || value === "English Version") return "English version";
    if (value === "Madrasah") return "Madrasah medium";
    return "Bangla medium";
  }

  function modeLine(value) {
    if (value === "Online") return "💻 Online tuition";
    if (value === "Either") return "🏠 Home or 💻 online";
    return "🏠 Home tuition";
  }

  function initials(name) {
    return name.split(" ").filter(Boolean).map(function (part) { return part.charAt(0); }).slice(0, 2).join("");
  }

  function fillSelect(id, values) {
    var select = document.getElementById(id);
    if (!select) return;
    var current = select.value;
    values.forEach(function (value) {
      if (!select.querySelector('option[value="' + value.replace(/"/g, '\\"') + '"]')) {
        var option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        select.appendChild(option);
      }
    });
    if (current) select.value = current;
  }

  /* ---------- multichips ------------------------------------------------- */
  function renderChips(containerId, values, set, limit, label) {
    var container = document.getElementById(containerId);
    if (!container) return;
    container.setAttribute("data-limit", limit);
    container.innerHTML = values.map(function (value) {
      var on = set.has(value);
      return '<button type="button" data-value="' + esc(value) + '" aria-pressed="' + (on ? "true" : "false") + '"' +
        (on ? ' class="is-active"' : "") + ">" + esc(value) + "</button>";
    }).join("");
    container.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-value]");
      if (!button) return;
      var value = button.getAttribute("data-value");
      if (set.has(value)) {
        set.delete(value);
      } else {
        if (limit && set.size >= limit) {
          if (window.Store) window.Store.toast("Choose up to " + limit + " " + label + ".");
          return;
        }
        set.add(value);
      }
      button.classList.toggle("is-active", set.has(value));
      button.setAttribute("aria-pressed", set.has(value) ? "true" : "false");
      saveDraftsSoon();
      renderShortlistSummary();
    });
  }

  function syncChips(containerId, set) {
    var container = document.getElementById(containerId);
    if (!container) return;
    $$("button[data-value]", container).forEach(function (button) {
      var on = set.has(button.getAttribute("data-value"));
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ---------- choices visuals ------------------------------------------- */
  function syncChoices(scope) {
    $$(".choice input", scope || document).forEach(function (input) {
      var label = input.closest(".choice");
      if (label) label.classList.toggle("is-checked", input.checked);
    });
  }

  /* ---------- saved guardians ------------------------------------------- */
  function renderSavedGuardians() {
    var wrap = $("#savedGuardiansWrap");
    var box = $("#savedGuardians");
    if (!wrap || !box || !window.Store) return;
    var list = window.Store.guardians();
    wrap.hidden = list.length === 0;
    box.innerHTML = list.map(function (guardian, index) {
      return '<div class="pick-card">' +
        '<button type="button" data-use-guardian="' + index + '">' +
          "<strong>" + esc(guardian.name) + "</strong>" +
          "<span>" + esc(guardian.phone) + "</span>" +
          "<span>" + esc([guardian.area, guardian.studentClass].filter(Boolean).join(" · ")) + "</span>" +
        "</button>" +
        '<button type="button" class="pick-x" data-drop-guardian="' + index + '" aria-label="Remove saved guardian ' + esc(guardian.name) + '">' +
          '<i data-lucide="x"></i></button>' +
      "</div>";
    }).join("");
    if (window.lucide) lucide.createIcons();
  }

  function fillGuardian(data) {
    if (!data) return;
    [["g-name", "name"], ["g-phone", "phone"], ["g-address", "address"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && data[pair[1]] != null) el.value = data[pair[1]];
    });
    [["g-area", "area"], ["g-class", "studentClass"], ["g-medium", "medium"],
     ["g-days", "days"], ["g-time", "time"], ["g-min", "salaryMin"], ["g-max", "salaryMax"],
     ["g-gender", "genderPreference"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && data[pair[1]] != null && data[pair[1]] !== "") el.value = data[pair[1]];
    });

    if (data.mode) {
      $$('input[name="g-mode"]').forEach(function (input) { input.checked = input.value === data.mode; });
    }
    if (Array.isArray(data.subjects)) {
      sets.guardianSubjects = new Set(data.subjects.filter(function (s) {
        return SUBJECTS.some(function (subject) { return subject.name === s; });
      }));
      syncChips("g-subjects", sets.guardianSubjects);
    }
    syncChoices(guardianForm);
  }

  /* ---------- shortlist summary ----------------------------------------- */
  function requestEntries() {
    var entries = window.Store ? window.Store.entries() : [];
    if (requestedTutor && !entries.some(function (t) { return t.id === requestedTutor.id; })) {
      entries = [requestedTutor].concat(entries);
    }
    return entries;
  }

  function renderShortlistSummary() {
    var summary = $("#shortlistSummary");
    if (!summary) return;
    var entries = requestEntries();

    if (!entries.length) {
      summary.innerHTML =
        '<i data-lucide="heart" aria-hidden="true"></i>' +
        "<span>No tutors shortlisted yet — we will match from your request.</span>" +
        '<a href="/tutors">Browse profiles</a>';
    } else {
      summary.innerHTML =
        '<i data-lucide="heart" aria-hidden="true"></i>' +
        "<span><strong>" + entries.length + "</strong> tutor" + (entries.length === 1 ? "" : "s") + " will be included:</span>" +
        entries.slice(0, 4).map(function (tutor) {
          return '<span class="mini-tutor"><img src="' + esc(tutor.photo) + '" alt="" width="16" height="16" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-person.svg\'">' +
            esc(tutor.name) + (requestedTutor && tutor.id === requestedTutor.id ? " · requested" : "") + "</span>";
        }).join("") +
        (entries.length > 4 ? '<span class="mini-tutor">+' + (entries.length - 4) + " more</span>" : "") +
        (window.Store && window.Store.count() ? '<button type="button" data-open-drawer class="link-btn" style="font-size:10.5px;margin-left:auto">Review</button>' : "");
    }
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- history ---------------------------------------------------- */
  function renderHistory() {
    var wrap = $("#historyWrap");
    var list = $("#historyList");
    if (!wrap || !list || !window.Store) return;
    var entries = window.Store.history().slice(0, 5);
    if (!entries.length) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    list.innerHTML = entries.map(function (entry) {
      var date = "";
      try {
        date = new Date(entry.at).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
      } catch (err) { date = ""; }
      return '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px dashed rgb(var(--border))">' +
        "<div><strong style=\"display:block;font-size:10.5px;color:rgb(var(--primary))\">" + esc(entry.ref) + "</strong>" +
          '<span style="display:block;font-size:10px;color:rgb(var(--muted));line-height:1.4">' + esc(entry.type) + " · " + esc(entry.name || "") + "</span></div>" +
        '<span style="font-size:9.5px;color:rgb(var(--muted));white-space:nowrap">' + esc(date) + "</span>" +
      "</div>";
    }).join("");
  }

  /* ---------- tabs ------------------------------------------------------- */
  function setTab(name, updateURL) {
    var buttons = $$(".request-tab");
    buttons.forEach(function (button) {
      var on = button.getAttribute("data-tab") === name;
      button.setAttribute("aria-selected", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
      var panel = document.getElementById("panel-" + button.getAttribute("data-tab"));
      if (panel) panel.classList.toggle("is-active", on);
    });
    if (updateURL) {
      try {
        var next = new URLSearchParams(window.location.search);
        if (name === "join") next.set("tab", "join");
        else next.delete("tab");
        var query = next.toString();
        window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
      } catch (err) {}
    }
    if (name === "join" && window.lucide) lucide.createIcons();
  }

  /* ---------- validation ------------------------------------------------- */
  function clearError(form, box) {
    if (box) {
      box.classList.remove("is-shown");
      box.innerHTML = "";
    }
    $$("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });
  }

  function showError(form, box, field, message) {
    if (!box) { if (window.Store) window.Store.toast(message, "error"); return; }
    box.innerHTML = '<i data-lucide="alert-circle" aria-hidden="true"></i><span>' + esc(message) + "</span>";
    box.classList.add("is-shown");
    if (field) {
      field.setAttribute("aria-invalid", "true");
      if (typeof field.focus === "function") field.focus({ preventScroll: true });
    }
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    if (window.lucide) lucide.createIcons();
  }

  function isBDPhone(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
    if (digits.indexOf("880") === 0) digits = "0" + digits.slice(3);
    return /^01[3-9]\d{8}$/.test(digits);
  }

  function salaryValid(minId, maxId) {
    return num(minId) > 0 && num(maxId) > 0 && num(minId) <= num(maxId);
  }

  /* ---------- guardian submit ------------------------------------------- */
  function guardianSnapshot() {
    return {
      name: val("g-name"),
      phone: val("g-phone"),
      area: val("g-area"),
      address: val("g-address"),
      mode: checkedRadio("g-mode") || "Home",
      studentClass: val("g-class"),
      medium: val("g-medium"),
      subjects: Array.from(sets.guardianSubjects),
      days: num("g-days"),
      time: val("g-time"),
      salaryMin: num("g-min"),
      salaryMax: num("g-max"),
      genderPreference: val("g-gender") || "No preference"
    };
  }

  function submitGuardian(event) {
    event.preventDefault();
    if (!guardianForm) return;
    var box = $("#guardianError");
    clearError(guardianForm, box);

    var data = guardianSnapshot();
    if (data.name.length < 2) return showError(guardianForm, box, $("#g-name"), "Please add the guardian's name.");
    if (!isBDPhone(data.phone)) return showError(guardianForm, box, $("#g-phone"), "Please add a valid Bangladeshi number, for example 01712345678.");
    if (!data.area) return showError(guardianForm, box, $("#g-area"), "Please choose your area.");
    if (!data.studentClass) return showError(guardianForm, box, $("#g-class"), "Please choose the student's class or level.");
    if (!data.medium) return showError(guardianForm, box, $("#g-medium"), "Please choose the medium.");
    if (!data.subjects.length) return showError(guardianForm, box, $("#g-subjects"), "Please choose at least one subject.");
    if (!salaryValid("g-min", "g-max")) return showError(guardianForm, box, $("#g-max"), "The maximum budget should be the same as, or higher than, the minimum.");

    var ref = window.Store.refId();
    var entries = requestEntries();

    var lines = [
      "📚 TUTOR REQUEST — Ref: " + ref,
      "👤 Guardian: " + data.name + " · 📞 " + data.phone,
      "🎓 Student: " + data.studentClass + ", " + mediumLabel(data.medium),
      "📖 Subjects: " + data.subjects.join(", "),
      "📍 Area: " + data.area + " · " + modeLine(data.mode),
      "📅 " + data.days + " days/week, " + data.time.toLowerCase(),
      "💰 Budget: " + window.formatMoney(data.salaryMin) + "–" + window.formatMoney(data.salaryMax) +
        " · 🙋 Prefer: " + data.genderPreference
    ];
    if (entries.length) {
      lines.push("⭐ Shortlisted: " + entries.map(function (tutor) {
        return tutor.name + " [ID: " + tutor.id + "]" + (requestedTutor && tutor.id === requestedTutor.id ? " (requested)" : "");
      }).join(", "));
    }
    if (data.address) lines.push("🏫 Landmark: " + data.address);
    lines.push("Time: " + window.Store.stamp());

    var message = lines.join("\n");
    if (message.length > 1800) message = message.slice(0, 1780) + "\n…";

    var url = window.Store.waLink(message);
    var win = null;
    try { win = window.open(url, "_blank"); } catch (err) {}
    try { if (win) win.opener = null; } catch (err) {}

    if ($("#g-save") && $("#g-save").checked) {
      window.Store.saveGuardian(data);
      renderSavedGuardians();
    }

    window.Store.clearDraft("guardian");
    window.Store.pushHistory({
      ref: ref,
      type: "Guardian request",
      name: data.name,
      summary: data.studentClass + " · " + data.subjects.join(", ") + " · " + data.area,
      at: new Date().toISOString()
    });

    showSuccess({
      ref: ref,
      url: url,
      title: "Your tutor request is ready in WhatsApp",
      text: "Press send there and we will take it from here. The message already includes your reference, subjects, area and budget.",
      summary: "Guardian request · " + data.studentClass + " · " + data.subjects.join(", ") + " · " + data.area,
      win: win
    });
  }

  /* ---------- join submit ----------------------------------------------- */
  function joinSnapshot() {
    return {
      name: val("j-name"),
      phone: val("j-phone"),
      institution: val("j-institution"),
      department: val("j-department"),
      year: val("j-year"),
      subjects: Array.from(sets.joinSubjects),
      levels: Array.from(sets.joinLevels),
      areas: Array.from(sets.joinAreas),
      modes: checkedValues("j-mode"),
      documents: checkedValues("j-docs"),
      salaryMin: num("j-min"),
      salaryMax: num("j-max"),
      about: val("j-about")
    };
  }

  function submitJoin(event) {
    event.preventDefault();
    if (!joinForm) return;
    var box = $("#joinError");
    clearError(joinForm, box);

    var data = joinSnapshot();
    if (data.name.length < 2) return showError(joinForm, box, $("#j-name"), "Please add your full name.");
    if (!isBDPhone(data.phone)) return showError(joinForm, box, $("#j-phone"), "Please add a valid Bangladeshi WhatsApp number.");
    if (data.institution.length < 2) return showError(joinForm, box, $("#j-institution"), "Please add your institution.");
    if (data.department.length < 2) return showError(joinForm, box, $("#j-department"), "Please add your department or subject.");
    if (!data.year) return showError(joinForm, box, $("#j-year"), "Please choose your year or status.");
    if (!data.subjects.length) return showError(joinForm, box, $("#j-subjects"), "Please choose at least one subject you teach.");
    if (!data.levels.length) return showError(joinForm, box, $("#j-levels"), "Please choose at least one level.");
    if (!data.areas.length) return showError(joinForm, box, $("#j-areas"), "Please choose at least one area.");
    if (!data.modes.length) return showError(joinForm, box, null, "Please choose at least one teaching mode.");
    if (!data.documents.length) return showError(joinForm, box, null, "Please tick at least one document you will send.");
    if (!salaryValid("j-min", "j-max")) return showError(joinForm, box, $("#j-max"), "The maximum expected salary should be the same as, or higher than, the minimum.");

    var ref = window.Store.refId();
    var lines = [
      "🧑‍🏫 TUTOR APPLICATION — Ref: " + ref,
      "👤 Name: " + data.name + " · 📞 " + data.phone,
      "🎓 Institution: " + data.institution + " · " + data.department + " · " + data.year,
      "📖 Subjects: " + data.subjects.join(", "),
      "🏫 Levels: " + data.levels.join(", "),
      "📍 Areas: " + data.areas.join(", ") + " · " + data.modes.join(" & "),
      "💰 Expected salary: " + window.formatMoney(data.salaryMin) + "–" + window.formatMoney(data.salaryMax) + " / month",
      "📄 Documents I will send: " + data.documents.join(", ")
    ];
    if (data.about) lines.push("📝 About: " + data.about.slice(0, 320));
    lines.push("Time: " + window.Store.stamp());

    var message = lines.join("\n");
    if (message.length > 1800) message = message.slice(0, 1780) + "\n…";

    var url = window.Store.waLink(message);
    var win = null;
    try { win = window.open(url, "_blank"); } catch (err) {}
    try { if (win) win.opener = null; } catch (err) {}

    window.Store.clearDraft("join");
    window.Store.pushHistory({
      ref: ref,
      type: "Tutor application",
      name: data.name,
      summary: data.institution + " · " + data.subjects.join(", "),
      at: new Date().toISOString()
    });

    showSuccess({
      ref: ref,
      url: url,
      title: "Your tutor application is ready in WhatsApp",
      text: "Press send there and we will reply with the verification steps. Keep your student ID, NID and certificates ready to photograph.",
      summary: "Tutor application · " + data.institution + " · " + data.subjects.join(", "),
      win: win
    });
  }

  /* ---------- success ---------------------------------------------------- */
  function showSuccess(options) {
    var area = $("#requestArea");
    var screen = $("#successScreen");
    if (!area || !screen) return;

    submitted = true;
    clearTimeout(draftTimer);
    area.hidden = true;
    screen.classList.add("is-active");

    $("#successRef").textContent = options.ref;
    $("#successTitle").textContent = options.title;
    $("#successText").textContent = options.text;
    $("#successSummary").textContent = options.summary;
    var link = $("#successWa");
    link.setAttribute("href", options.url);

    document.title = "Request sent — " + (window.CONFIG ? window.CONFIG.brandName : "Khaata");
    renderHistory();

    if (!options.win && window.Store) {
      window.Store.toast("WhatsApp was blocked. Tap “Open WhatsApp again”.", "error");
    } else if (window.Store) {
      window.Store.toast("Request " + options.ref + " ready");
    }

    var heading = $("#successTitle");
    screen.scrollIntoView({ behavior: "smooth", block: "start" });
    if (heading) setTimeout(function () { heading.focus({ preventScroll: true }); }, 450);
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- drafts ----------------------------------------------------- */
  var draftTimer = null;
  function saveDraftsSoon() {
    if (submitted) return;
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      if (!window.Store) return;
      if (guardianForm) {
        var g = guardianSnapshot();
        if (g.name || g.phone || g.area || g.subjects.length) window.Store.saveDraft("guardian", g);
      }
      if (joinForm) {
        var j = joinSnapshot();
        if (j.name || j.phone || j.institution || j.subjects.length) window.Store.saveDraft("join", j);
      }
    }, 900);
  }

  function restoreDrafts() {
    if (!window.Store) return false;
    var g = window.Store.getDraft("guardian");
    var restored = false;
    if (g && (g.name || g.phone || g.subjects)) {
      fillGuardian(g);
      restored = true;
    }
    var j = window.Store.getDraft("join");
    if (j && (j.name || j.phone || j.institution || (j.subjects && j.subjects.length))) {
      [["j-name", "name"], ["j-phone", "phone"], ["j-institution", "institution"],
       ["j-department", "department"], ["j-year", "year"], ["j-min", "salaryMin"],
       ["j-max", "salaryMax"], ["j-about", "about"]].forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el && j[pair[1]] != null && j[pair[1]] !== "") el.value = j[pair[1]];
      });
      if (Array.isArray(j.subjects)) sets.joinSubjects = new Set(j.subjects);
      if (Array.isArray(j.levels)) sets.joinLevels = new Set(j.levels);
      if (Array.isArray(j.areas)) sets.joinAreas = new Set(j.areas);
      syncChips("j-subjects", sets.joinSubjects);
      syncChips("j-levels", sets.joinLevels);
      syncChips("j-areas", sets.joinAreas);
      if (Array.isArray(j.modes)) {
        $$('input[name="j-mode"]').forEach(function (input) { input.checked = j.modes.indexOf(input.value) !== -1; });
      }
      if (Array.isArray(j.documents)) {
        $$('input[name="j-docs"]').forEach(function (input) { input.checked = j.documents.indexOf(input.value) !== -1; });
      }
      syncChoices(joinForm);
      restored = true;
    }
    return restored;
  }

  /* ---------- URL prefill ------------------------------------------------ */
  function applyURLPrefill() {
    if (!requestedTutor || !guardianForm) return;
    var subject = params.get("subject") || requestedTutor.subjects[0];
    if (SUBJECTS.some(function (s) { return s.name === subject; })) {
      sets.guardianSubjects = new Set([subject]);
      syncChips("g-subjects", sets.guardianSubjects);
    }
    var level = requestedTutor.levels.filter(function (l) { return LEVELS.indexOf(l) !== -1; })[0];
    if (level) $("#g-class").value = level;
    if (requestedTutor.areas[0]) $("#g-area").value = requestedTutor.areas[0];
    if (requestedTutor.medium[0]) {
      var medium = requestedTutor.medium.indexOf("English") !== -1 ? "English" : requestedTutor.medium[0];
      if (MEDIUMS.indexOf(medium) !== -1) $("#g-medium").value = medium;
    }
    if (requestedTutor.mode[0]) {
      $$('input[name="g-mode"]').forEach(function (input) {
        input.checked = input.value === requestedTutor.mode[0];
      });
    }
    if (window.Store) window.Store.toast("Requesting " + requestedTutor.name + " — add the student details.");
  }

  /* ---------- boot ------------------------------------------------------- */
  function boot() {
    fillSelect("g-area", AREAS);
    fillSelect("g-class", LEVELS);
    fillSelect("g-medium", MEDIUMS);

    renderChips("g-subjects", SUBJECTS.map(function (s) { return s.name; }), sets.guardianSubjects, 5, "subjects");
    renderChips("j-subjects", SUBJECTS.map(function (s) { return s.name; }), sets.joinSubjects, 4, "subjects");
    renderChips("j-levels", LEVELS, sets.joinLevels, 4, "levels");
    renderChips("j-areas", AREAS, sets.joinAreas, 4, "areas");

    renderSavedGuardians();
    renderShortlistSummary();
    renderHistory();

    var restored = restoreDrafts();
    if (!restored && !requestedTutor && window.Store) {
      var latestGuardian = window.Store.guardians()[0];
      if (latestGuardian) fillGuardian(latestGuardian);
    }
    applyURLPrefill();
    syncChoices(document);

    var initialTab = (params.get("tab") === "join" || window.location.hash === "#join") ? "join" : "guardian";
    setTab(initialTab, false);

    if (guardianForm) guardianForm.addEventListener("submit", submitGuardian);
    if (joinForm) joinForm.addEventListener("submit", submitJoin);

    document.addEventListener("input", function (event) {
      if (event.target.closest("#guardianForm, #joinForm")) saveDraftsSoon();
    });
    document.addEventListener("change", function (event) {
      if (event.target.matches(".choice input")) syncChoices(document);
      if (event.target.closest("#guardianForm, #joinForm")) saveDraftsSoon();
    });

    $$(".request-tab").forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        setTab(tab.getAttribute("data-tab"), true);
      });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        var tabs = $$(".request-tab");
        var next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        setTab(tabs[next].getAttribute("data-tab"), true);
        tabs[next].focus();
      });
    });

    var savedBox = $("#savedGuardians");
    if (savedBox) {
      savedBox.addEventListener("click", function (event) {
        var use = event.target.closest("[data-use-guardian]");
        if (use) {
          var list = window.Store.guardians();
          var picked = list[Number(use.getAttribute("data-use-guardian"))];
          if (picked) {
            fillGuardian(picked);
            window.Store.toast("Saved guardian details filled");
          }
          return;
        }
        var drop = event.target.closest("[data-drop-guardian]");
        if (drop) {
          window.Store.removeGuardian(Number(drop.getAttribute("data-drop-guardian")));
          renderSavedGuardians();
          window.Store.toast("Saved guardian removed");
        }
      });
    }

    var clearSaved = $("#clearSaved");
    if (clearSaved) {
      clearSaved.addEventListener("click", function () {
        window.Store.clearGuardians();
        renderSavedGuardians();
        window.Store.toast("Saved details cleared from this browser");
      });
    }

    if (window.Store) {
      window.Store.onChange(renderShortlistSummary);
      window.Store.syncShortlistUI();
    }

    if (restored && window.Store) window.Store.toast("Draft restored from this browser");
    if (window.lucide) lucide.createIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* keep form draft on tab close */
  window.addEventListener("pagehide", function () {
    if (!window.Store || submitted) return;
    if (guardianForm) {
      var g = guardianSnapshot();
      if (g.name || g.phone || g.area || g.subjects.length) window.Store.saveDraft("guardian", g);
    }
    if (joinForm) {
      var j = joinSnapshot();
      if (j.name || j.phone || j.institution || j.subjects.length) window.Store.saveDraft("join", j);
    }
  });
})();
