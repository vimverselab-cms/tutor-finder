/* =========================================================================
   KHAATA — SHARED STORE & SHELL
   One module for:
   · shortlist (instead of a bag)          · saved guardian details
   · theme (light / dark)                  · shortlist drawer + badges
   · mobile menu, drawers, focus trapping  · toasts
   · WhatsApp bubble, back-to-top          · reveal + image fade
   Exposes window.Store for every page script.
   ========================================================================= */
(function () {
  "use strict";

  var CONFIG = window.CONFIG;
  var KEYS = CONFIG.storageKeys;
  var listeners = [];

  /* ---------- tiny helpers --------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function money(amount) {
    if (typeof window.formatMoney === "function") return window.formatMoney(amount);
    return CONFIG.currency + Number(amount || 0).toLocaleString("en-IN");
  }

  function catalogue() {
    return Array.isArray(window.TUTORS) ? window.TUTORS : [];
  }

  function findTutor(id) {
    var list = catalogue();
    for (var i = 0; i < list.length; i += 1) if (list[i].id === id) return list[i];
    return null;
  }

  function icons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
  }

  function refId() {
    var now = new Date();
    var y = String(now.getFullYear()).slice(-2);
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var tail = "";
    for (var i = 0; i < 4; i += 1) tail += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    return CONFIG.refPrefix + "-" + y + m + d + "-" + tail;
  }

  function stamp() {
    return new Date().toLocaleString("en-GB", {
      day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true
    });
  }

  /* ---------- shortlist ------------------------------------------------- */
  var shortlist = [];

  (function loadShortlist() {
    var raw = readJSON(KEYS.shortlist, []);
    if (!Array.isArray(raw)) raw = [];
    raw.forEach(function (id) {
      if (typeof id === "string" && findTutor(id) && shortlist.indexOf(id) === -1) shortlist.push(id);
    });
  })();

  function persistShortlist() {
    writeJSON(KEYS.shortlist, shortlist);
  }

  function shortlistEntries() {
    return shortlist.map(findTutor).filter(Boolean);
  }

  function has(id) {
    return shortlist.indexOf(id) !== -1;
  }

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(); } catch (err) {}
    });
  }

  function toggleShortlist(id) {
    var tutor = findTutor(id);
    if (!tutor) return false;
    var added;
    if (has(id)) {
      shortlist = shortlist.filter(function (x) { return x !== id; });
      added = false;
    } else {
      shortlist.push(id);
      added = true;
    }
    persistShortlist();
    syncShortlistUI();
    notify();
    toast(added ? tutor.name + " added to shortlist" : tutor.name + " removed from shortlist");
    return added;
  }

  function removeShortlist(id) {
    if (!has(id)) return;
    shortlist = shortlist.filter(function (x) { return x !== id; });
    persistShortlist();
    syncShortlistUI();
    notify();
  }

  function clearShortlist() {
    shortlist = [];
    persistShortlist();
    syncShortlistUI();
    notify();
  }

  function syncShortlistUI() {
    var total = shortlist.length;

    document.querySelectorAll("[data-shortlist-badge]").forEach(function (badge) {
      badge.textContent = total;
      badge.classList.toggle("is-empty", total === 0);
    });

    document.querySelectorAll("[data-shortlist]").forEach(function (btn) {
      var pressed = has(btn.getAttribute("data-shortlist"));
      btn.setAttribute("aria-pressed", pressed ? "true" : "false");
      btn.setAttribute("aria-label", pressed ? "Remove from shortlist" : "Add to shortlist");
    });

    var countLabel = document.querySelectorAll("[data-shortlist-count]");
    countLabel.forEach(function (el) { el.textContent = total; });

    renderDrawer();
  }

  function bumpBadge() {
    document.querySelectorAll("[data-shortlist-badge]").forEach(function (badge) {
      badge.classList.remove("pop");
      void badge.offsetWidth;
      badge.classList.add("pop");
    });
  }

  /* ---------- drawer ---------------------------------------------------- */
  var drawer = null;
  var drawerScrim = null;
  var lastFocus = null;

  function drawerRow(tutor) {
    var chips = (tutor.subjects || []).slice(0, 2).map(function (s) {
      return '<span class="chip">' + esc(s) + "</span>";
    }).join("");
    return (
      '<div class="drawer-item" data-drawer-item="' + esc(tutor.id) + '">' +
        '<img src="' + esc(tutor.photo) + '" alt="' + esc(tutor.name) + '" width="70" height="76" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-person.svg\'">' +
        '<div class="drawer-item-main">' +
          '<p class="drawer-item-title">' +
            '<a href="/tutor?id=' + encodeURIComponent(tutor.id) + '">' + esc(tutor.name) + "</a>" +
            '<i data-lucide="badge-check" aria-hidden="true"></i>' +
          "</p>" +
          '<p class="drawer-item-meta">' + esc(tutor.institution) + " · " + esc(tutor.areas.join(", ")) + "</p>" +
          '<div class="drawer-item-chips">' + chips +
            '<span class="chip">' + esc(tutor.mode.join(" / ")) + "</span>" +
          "</div>" +
          '<div class="drawer-item-foot">' +
            '<span class="drawer-item-price">' + money(tutor.salaryMin) + "–" + money(tutor.salaryMax) + "</span>" +
            '<button type="button" class="remove-btn" data-remove-shortlist="' + esc(tutor.id) + '" aria-label="Remove ' + esc(tutor.name) + ' from shortlist">' +
              '<i data-lucide="x" aria-hidden="true"></i>' +
            "</button>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderDrawer() {
    var body = document.getElementById("shortlist-body");
    var foot = document.getElementById("shortlist-foot");
    if (!body || !foot) return;
    var items = shortlistEntries();

    if (!items.length) {
      body.innerHTML =
        '<div class="drawer-empty">' +
          '<span class="ring" aria-hidden="true"><i data-lucide="heart"></i></span>' +
          "<h3>Your shortlist is empty</h3>" +
          "<p>Save tutors you like and they will wait here — even after you close the browser.</p>" +
          '<a class="btn btn-primary btn-sm" href="/tutors">Browse tutors <i data-lucide="arrow-right"></i></a>' +
        "</div>";
      foot.innerHTML =
        '<p class="drawer-note"><i data-lucide="shield-check" aria-hidden="true"></i>' +
        "Shortlisting is free. Nothing is charged until you and a tutor agree.</p>" +
        '<a class="btn btn-ghost btn-block" href="/policy#booking">Read the booking policy</a>';
    } else {
      body.innerHTML = items.map(drawerRow).join("");
      foot.innerHTML =
        '<p class="drawer-note"><i data-lucide="sparkles" aria-hidden="true"></i>' +
        "We will include these " + items.length + " tutor" + (items.length === 1 ? "" : "s") +
        " in your request and confirm availability on WhatsApp.</p>" +
        '<a class="btn btn-primary btn-block" href="/request">Request these tutors <i data-lucide="arrow-right"></i></a>' +
        '<button type="button" class="link-btn" data-clear-shortlist style="display:block;margin:8px auto 0;font-size:11px;color:rgb(var(--muted));background:none;border:0;text-decoration:underline;">Clear shortlist</button>';
    }
    icons();
  }

  function openDrawer() {
    if (!drawer) return;
    closeMobileMenu(false);
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.querySelectorAll("[data-open-drawer]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "true");
    });
    if (drawerScrim) {
      drawerScrim.classList.add("is-open");
      drawerScrim.removeAttribute("aria-hidden");
    }
    syncScrollLock();
    renderDrawer();
    var closeBtn = drawer.querySelector("[data-close-drawer]");
    if (closeBtn) setTimeout(function () { closeBtn.focus({ preventScroll: true }); }, 60);
  }

  function closeDrawer(restoreFocus) {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.querySelectorAll("[data-open-drawer]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    if (drawerScrim) {
      drawerScrim.classList.remove("is-open");
      drawerScrim.setAttribute("aria-hidden", "true");
    }
    syncScrollLock();
    if (restoreFocus !== false && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ---------- mobile menu ----------------------------------------------- */
  function openMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    if (!menu) return;
    closeDrawer(false);
    lastFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.querySelectorAll("[data-nav-open]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "true");
    });
    syncScrollLock();
    var closeBtn = menu.querySelector("[data-nav-close]");
    if (closeBtn) setTimeout(function () { closeBtn.focus({ preventScroll: true }); }, 60);
  }

  function closeMobileMenu(restoreFocus) {
    var menu = document.getElementById("mobile-menu");
    if (!menu) return;
    var wasOpen = menu.classList.contains("is-open");
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.querySelectorAll("[data-nav-open]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    syncScrollLock();
    if (wasOpen && restoreFocus !== false && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ---------- scroll lock + focus trap ---------------------------------- */
  function syncScrollLock() {
    var open = document.querySelector(
      ".drawer.is-open, .mobile-menu.is-open, .sheet.is-open, .scrim.is-open"
    );
    document.body.classList.toggle("no-scroll", !!open);
  }

  function trapFocus(container, event) {
    if (event.key !== "Tab" || !container) return;
    var nodes = container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    var visible = Array.prototype.filter.call(nodes, function (node) {
      return node.offsetParent !== null || node === document.activeElement;
    });
    if (!visible.length) return;
    var first = visible[0];
    var last = visible[visible.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- toast ----------------------------------------------------- */
  function toast(message, type) {
    var stack = document.getElementById("toast-stack");
    if (!stack) return;
    var el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " toast--error" : "");
    el.setAttribute("role", "status");
    el.innerHTML =
      '<i data-lucide="' + (type === "error" ? "alert-circle" : "check-circle-2") + '" aria-hidden="true"></i>' +
      "<span>" + esc(message) + "</span>";
    stack.appendChild(el);
    icons();
    setTimeout(function () {
      el.classList.add("is-out");
      setTimeout(function () { el.remove(); }, 280);
    }, 2800);
  }

  /* ---------- theme ----------------------------------------------------- */
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var THEME_COLORS = { light: "#FFFDF7", dark: "#100D26" };

  function currentTheme() {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }

  function savedTheme() {
    try { return localStorage.getItem(KEYS.theme); } catch (err) { return null; }
  }

  function applyTheme(theme, animate) {
    var root = document.documentElement;
    var isDark = theme === "dark";
    if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-fading");
      setTimeout(function () { root.classList.remove("theme-fading"); }, 320);
    }
    root.classList.toggle("dark", isDark);
    root.dataset.theme = theme;
    var meta = document.getElementById("theme-color");
    if (meta) meta.setAttribute("content", isDark ? THEME_COLORS.dark : THEME_COLORS.light);
    syncThemeButtons();
  }

  function syncThemeButtons() {
    var theme = currentTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", theme === "dark" ? "Light theme" : "Dark theme");
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  }

  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEYS.theme, next); } catch (err) {}
    applyTheme(next, true);
  }

  /* ---------- saved guardian profiles ----------------------------------- */
  function guardians() {
    var raw = readJSON(KEYS.guardian, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (g) {
      return g && typeof g === "object" && typeof g.name === "string" && typeof g.phone === "string";
    }).slice(0, 6);
  }

  function saveGuardian(profile) {
    if (!profile || !profile.name || !profile.phone) return;
    var list = guardians();
    var phone = String(profile.phone).replace(/\s+/g, "");
    var record = {
      name: profile.name,
      phone: profile.phone,
      area: profile.area || "",
      studentClass: profile.studentClass || "",
      medium: profile.medium || "",
      at: new Date().toISOString()
    };
    list = list.filter(function (g) { return String(g.phone).replace(/\s+/g, "") !== phone; });
    list.unshift(record);
    writeJSON(KEYS.guardian, list.slice(0, 6));
  }

  function removeGuardian(index) {
    var list = guardians();
    list.splice(index, 1);
    writeJSON(KEYS.guardian, list);
  }

  function clearGuardians() {
    try { localStorage.removeItem(KEYS.guardian); } catch (err) {}
  }

  /* ---------- request draft + local history ----------------------------- */
  function saveDraft(name, data) {
    var all = readJSON(KEYS.draft, {});
    if (!all || typeof all !== "object") all = {};
    all[name] = { data: data, at: Date.now() };
    writeJSON(KEYS.draft, all);
  }

  function getDraft(name) {
    var all = readJSON(KEYS.draft, {});
    if (!all || typeof all !== "object" || !all[name]) return null;
    var age = Date.now() - (all[name].at || 0);
    if (age > 1000 * 60 * 60 * 24 * 3) return null;
    return all[name].data || null;
  }

  function clearDraft(name) {
    var all = readJSON(KEYS.draft, {});
    if (!all || typeof all !== "object") return;
    delete all[name];
    writeJSON(KEYS.draft, all);
  }

  function pushHistory(entry) {
    var list = readJSON(KEYS.history, []);
    if (!Array.isArray(list)) list = [];
    list.unshift(entry);
    writeJSON(KEYS.history, list.slice(0, 20));
  }

  function history() {
    var list = readJSON(KEYS.history, []);
    return Array.isArray(list) ? list : [];
  }

  function pushRecent(id) {
    if (!findTutor(id)) return;
    var list = readJSON(KEYS.recent, []);
    if (!Array.isArray(list)) list = [];
    list = list.filter(function (x) { return x !== id; });
    list.unshift(id);
    writeJSON(KEYS.recent, list.slice(0, 8));
  }

  function recent() {
    var list = readJSON(KEYS.recent, []);
    if (!Array.isArray(list)) return [];
    return list.map(findTutor).filter(Boolean);
  }

  /* ---------- shell markup ---------------------------------------------- */
  var WA_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.25c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.09.81.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.16-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.17-8.16 8.17Zm4.47-6.11c-.24-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.11-.22-.17-.46-.29Z"/></svg>';

  function injectShell() {
    var shell = document.createElement("div");
    shell.innerHTML =
      '<div id="drawer-scrim" class="scrim" data-close-drawer aria-hidden="true"></div>' +

      '<aside id="shortlist-drawer" class="drawer" role="dialog" aria-modal="true" aria-labelledby="shortlist-title" aria-hidden="true">' +
        '<div class="drawer-head">' +
          "<div>" +
            '<h2 id="shortlist-title"><i data-lucide="heart" aria-hidden="true"></i> Your shortlist <span class="badge badge--violet" data-shortlist-count>0</span></h2>' +
            "<p>Save a few tutors, then send one request.</p>" +
          "</div>" +
          '<button type="button" class="icon-btn" data-close-drawer aria-label="Close shortlist"><i data-lucide="x" aria-hidden="true"></i></button>' +
        "</div>" +
        '<div class="drawer-body" id="shortlist-body"></div>' +
        '<div class="drawer-foot" id="shortlist-foot"></div>' +
      "</aside>" +

      '<div class="toast-stack" id="toast-stack" aria-live="polite" aria-atomic="false"></div>' +

      '<a class="wa-float" id="wa-float" href="' + esc(window.waLink("Hi, I am looking for a tutor")) + '" target="_blank" rel="noopener" aria-label="Need a tutor? Chat on WhatsApp">' +
        '<span class="wa-tip">Need a tutor?</span>' + WA_ICON +
      "</a>" +

      '<button type="button" class="to-top" id="to-top" aria-label="Back to top"><i data-lucide="chevron-up" aria-hidden="true"></i></button>';

    while (shell.firstChild) document.body.appendChild(shell.firstChild);

    drawer = document.getElementById("shortlist-drawer");
    drawerScrim = document.getElementById("drawer-scrim");
  }

  /* ---------- global events --------------------------------------------- */
  function bindEvents() {
    document.addEventListener("click", function (event) {
      var shortlistBtn = event.target.closest("[data-shortlist]");
      if (shortlistBtn) {
        event.preventDefault();
        var id = shortlistBtn.getAttribute("data-shortlist");
        if (toggleShortlist(id)) bumpBadge();
        return;
      }

      var removeBtn = event.target.closest("[data-remove-shortlist]");
      if (removeBtn) {
        removeShortlist(removeBtn.getAttribute("data-remove-shortlist"));
        toast("Removed from shortlist");
        return;
      }

      if (event.target.closest("[data-clear-shortlist]")) {
        clearShortlist();
        toast("Shortlist cleared");
        return;
      }

      if (event.target.closest("[data-open-drawer]")) {
        event.preventDefault();
        openDrawer();
        return;
      }

      if (event.target.closest("[data-close-drawer]")) {
        closeDrawer();
        return;
      }

      if (event.target.closest("[data-theme-toggle]")) {
        event.preventDefault();
        toggleTheme();
        return;
      }

      if (event.target.closest("[data-nav-open]")) {
        event.preventDefault();
        openMobileMenu();
        return;
      }

      if (event.target.closest("[data-nav-close]")) {
        event.preventDefault();
        closeMobileMenu();
        return;
      }

      if (event.target.closest("[data-to-top]")) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (document.querySelector(".sheet.is-open")) return; /* page handles it */
        if (drawer && drawer.classList.contains("is-open")) { closeDrawer(); return; }
        var menu = document.getElementById("mobile-menu");
        if (menu && menu.classList.contains("is-open")) closeMobileMenu();
        return;
      }
      if (drawer && drawer.classList.contains("is-open")) trapFocus(drawer, event);
      var menu = document.getElementById("mobile-menu");
      if (menu && menu.classList.contains("is-open")) trapFocus(menu, event);
    });

    window.addEventListener("scroll", onScroll, { passive: true });

    if (mq) {
      var onScheme = function () {
        if (!savedTheme()) applyTheme(mq.matches ? "dark" : "light", false);
      };
      if (typeof mq.addEventListener === "function") mq.addEventListener("change", onScheme);
      else if (typeof mq.addListener === "function") mq.addListener(onScheme);
    }
  }

  var scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(function () {
      scrollQueued = false;
      var header = document.querySelector(".site-header");
      if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
      var top = document.getElementById("to-top");
      if (top) top.classList.toggle("is-visible", window.scrollY > 620);
    });
  }

  /* ---------- reveal + image fade + year -------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  function initImageFade(root) {
    (root || document).querySelectorAll("img[data-fade]").forEach(function (img) {
      if (img.dataset.fadeBound === "1") return;
      img.dataset.fadeBound = "1";
      var show = function () { img.classList.add("is-loaded"); };
      if (img.complete) show();
      else {
        img.addEventListener("load", show, { once: true });
        img.addEventListener("error", show, { once: true });
      }
    });
  }

  function initMisc() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    var bubble = document.getElementById("wa-float");
    if (bubble) {
      var tipSeen = null;
      try { tipSeen = sessionStorage.getItem(KEYS.tip); } catch (err) {}
      if (!tipSeen) {
        setTimeout(function () {
          bubble.classList.add("show-tip");
          try { sessionStorage.setItem(KEYS.tip, "1"); } catch (err) {}
          setTimeout(function () { bubble.classList.remove("show-tip"); }, 5200);
        }, 4000);
      }
    }

    syncThemeButtons();
    applyTheme(currentTheme(), false);
    syncShortlistUI();
    onScroll();
    initReveal();
    initImageFade();
    icons();
  }

  /* ---------- owner config hydration ------------------------------------ */
  function configValue(path) {
    return path.split(".").reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : "";
    }, CONFIG);
  }

  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach(function (el) {
      var value = configValue(el.getAttribute("data-config"));
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      var message = el.getAttribute("data-wa-message") || "Hi, I am looking for a tutor";
      el.setAttribute("href", window.waLink(message));
      if (!el.hasAttribute("target")) el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });

    document.querySelectorAll("[data-tel]").forEach(function (el) {
      el.setAttribute("href", "tel:" + String(CONFIG.contact.phone).replace(/\s+/g, ""));
    });

    document.querySelectorAll("[data-mail]").forEach(function (el) {
      el.setAttribute("href", "mailto:" + CONFIG.contact.email);
    });

    document.querySelectorAll("[data-social]").forEach(function (el) {
      var key = el.getAttribute("data-social");
      if (CONFIG.socials[key]) el.setAttribute("href", CONFIG.socials[key]);
    });

    document.querySelectorAll("[data-media-fee]").forEach(function (el) {
      el.textContent = CONFIG.mediaFeeNote;
    });

    document.querySelectorAll("[data-tutor-total]").forEach(function (el) {
      el.textContent = catalogue().length;
    });

    if (CONFIG.brandName && CONFIG.brandName !== "Khaata") {
      document.title = document.title.split("Khaata").join(CONFIG.brandName);
      document.querySelectorAll('meta[property="og:site_name"], meta[property="og:title"], meta[name="twitter:title"]').forEach(function (el) {
        el.setAttribute("content", el.getAttribute("content").split("Khaata").join(CONFIG.brandName));
      });
    }
  }

  /* ---------- boot ------------------------------------------------------ */
  function boot() {
    hydrateConfig();
    injectShell();
    bindEvents();
    initMisc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* ---------- public API ------------------------------------------------- */
  window.Store = {
    /* shortlist */
    has: has,
    toggle: toggleShortlist,
    remove: removeShortlist,
    clear: clearShortlist,
    entries: function () { return shortlistEntries(); },
    count: function () { return shortlist.length; },
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    syncShortlistUI: syncShortlistUI,
    /* guardian */
    guardians: guardians,
    saveGuardian: saveGuardian,
    removeGuardian: removeGuardian,
    clearGuardians: clearGuardians,
    /* drafts + history */
    saveDraft: saveDraft,
    getDraft: getDraft,
    clearDraft: clearDraft,
    pushHistory: pushHistory,
    history: history,
    pushRecent: pushRecent,
    recent: recent,
    /* helpers */
    toast: toast,
    esc: esc,
    money: money,
    refId: refId,
    stamp: stamp,
    waLink: window.waLink,
    lucide: icons,
    onChange: function (fn) { if (typeof fn === "function") listeners.push(fn); },
    syncScrollLock: syncScrollLock,
    trapFocus: trapFocus,
    initImageFade: function (root) { initImageFade(root); icons(); },
    scroll: onScroll
  };
})();
