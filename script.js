/* ==========================================================================
   TRMNL Plugin Portfolio — Script
   Loads data/recipes.json + data/recipe-notes.json, renders shelves and cards,
   handles the theme toggle. No filters: shelves are hand-curated.
   ========================================================================== */

(function () {
  'use strict';

  const DATA_URL = 'data/recipes.json';
  const NOTES_URL = 'data/recipe-notes.json';

  // DOM refs
  const heroStats = document.getElementById('heroStats');
  const shelvesRoot = document.getElementById('shelves');
  const themeToggle = document.getElementById('themeToggle');

  // ---- Theme ----

  function getPreferredTheme() {
    const stored = localStorage.getItem('theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  applyTheme(getPreferredTheme());

  themeToggle.addEventListener('click', function () {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
    themeToggle.classList.remove('is-spinning');
    void themeToggle.offsetWidth; // restart animation
    themeToggle.classList.add('is-spinning');
  });

  themeToggle.addEventListener('animationend', function () {
    themeToggle.classList.remove('is-spinning');
  });

  // Listen for system changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ---- Helpers ----

  /** Strip HTML tags for plain text display */
  function stripHtml(html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  /** Escape HTML entities to prevent injection when building innerHTML strings */
  function escapeHtml(str) {
    var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(str || '').replace(/[&<>"']/g, function (c) { return map[c]; });
  }

  /** Format date to "Mon YYYY"; returns empty string on invalid input */
  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  /** Format large counts as "1.2k" for readability */
  function formatCount(n) {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  /**
   * Collapse to a single readable sentence, without cutting a word or a
   * surrogate pair. Falls back to the API description when a recipe has no
   * curated summary.
   */
  function toSummary(text, name) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';

    // Drop a leading echo of the plugin's own name: "Kung Fu Panda Quotes brings…"
    if (name) {
      var escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      clean = clean.replace(new RegExp('^' + escaped + '\\s*(brings|displays|shows|is|lets you see)?\\s*', 'i'), '');
      clean = clean.charAt(0).toUpperCase() + clean.slice(1);
    }

    // First sentence only (no lookbehind: keeps older Safari working)
    var match = clean.match(/^[\s\S]*?[.!?](?=\s|$)/);
    var sentence = match ? match[0] : clean;
    var chars = Array.from(sentence);
    if (chars.length <= 120) return sentence;

    // Word-safe cut: never split a word or an emoji
    var clipped = chars.slice(0, 120).join('');
    var lastSpace = clipped.lastIndexOf(' ');
    return (lastSpace > 60 ? clipped.slice(0, lastSpace) : clipped).replace(/[,;:\s]+$/, '') + '…';
  }

  /** Build the TRMNL recipe install URL */
  function recipeUrl(id) {
    return 'https://trmnl.com/recipes/' + id;
  }

  // ---- SVG icons (inline, avoids external dependencies) ----

  var ICONS = {
    download: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    fork: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/></svg>'
  };

  // ---- Render ----

  function renderStats(plugins) {
    var totalInstalls = 0;
    var totalForks = 0;
    plugins.forEach(function (p) {
      totalInstalls += (p.stats && p.stats.installs) || 0;
      totalForks += (p.stats && p.stats.forks) || 0;
    });

    heroStats.innerHTML =
      '<div class="stat"><span class="stat__number" data-target="' + plugins.length + '">0</span><span class="stat__label">plugins</span></div>' +
      '<div class="stat"><span class="stat__number" data-target="' + totalInstalls + '">0</span><span class="stat__label">installs</span></div>' +
      '<div class="stat"><span class="stat__number" data-target="' + totalForks + '">0</span><span class="stat__label">forks</span></div>';

    // Animate counters after hero entrance (skip if reduced motion)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroStats.querySelectorAll('.stat__number[data-target]').forEach(function (el) {
        el.textContent = el.getAttribute('data-target');
      });
    } else {
      setTimeout(animateStatCounters, 200);
    }
  }

  function animateStatCounters() {
    heroStats.querySelectorAll('.stat__number[data-target]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var duration = 600;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }

  function renderCard(plugin, note) {
    var bio = plugin.author_bio || {};
    var n = note || {};
    var summary = n.summary || toSummary(stripHtml(bio.description || ''), plugin.name);
    var installs = (plugin.stats && plugin.stats.installs) || 0;
    var forks = (plugin.stats && plugin.stats.forks) || 0;

    // Plate caption: only the facts the recipe listing actually states
    var facts = [n.refresh, n.setup].filter(Boolean);
    var captionHtml = facts.length
      ? '<p class="plugin-card__caption">' + escapeHtml(facts.join(' · ')) + '</p>'
      : '';

    var actionsHtml =
      '<a class="card-action card-action--install" href="' + recipeUrl(plugin.id) + '" target="_blank" rel="noopener noreferrer">Install</a>';
    if (bio.github_url) {
      actionsHtml += '<a class="card-action card-action--quiet" href="' + bio.github_url + '" target="_blank" rel="noopener noreferrer">GitHub</a>';
    }
    if (bio.learn_more_url) {
      actionsHtml += '<a class="card-action card-action--quiet" href="' + bio.learn_more_url + '" target="_blank" rel="noopener noreferrer">Docs</a>';
    }

    var card = document.createElement('article');
    card.className = 'plugin-card';

    card.innerHTML =
      '<div class="plugin-card__plate">' +
        (plugin.screenshot_url
          ? '<img class="plugin-card__screenshot" src="' + escapeHtml(plugin.screenshot_url) + '" alt="Screenshot of ' + escapeHtml(plugin.name) + ' plugin" loading="lazy" decoding="async">'
          : '') +
        '<div class="plugin-card__fallback" hidden>' +
          (plugin.icon_url
            ? '<img class="plugin-card__fallback-icon" src="' + escapeHtml(plugin.icon_url) + '" alt="" loading="lazy">'
            : '') +
          '<span class="plugin-card__fallback-name">' + escapeHtml(plugin.name) + '</span>' +
        '</div>' +
      '</div>' +
      captionHtml +
      '<div class="plugin-card__body">' +
        '<div class="plugin-card__header">' +
          (plugin.icon_url
            ? '<img class="plugin-card__icon" src="' + escapeHtml(plugin.icon_url) + '" alt="" width="28" height="28" loading="lazy">'
            : '') +
          '<h2 class="plugin-card__name">' + escapeHtml(plugin.name) + '</h2>' +
        '</div>' +
        (summary ? '<p class="plugin-card__desc">' + escapeHtml(summary) + '</p>' : '') +
        '<div class="plugin-card__meta">' +
          (installs > 0
            ? '<span class="plugin-card__stat" title="Installs">' + ICONS.download + ' <span class="sr-only">Installs: </span>' + formatCount(installs) + '</span>'
            : '') +
          '<span class="plugin-card__stat" title="Forks">' + ICONS.fork + ' <span class="sr-only">Forks: </span>' + formatCount(forks) + '</span>' +
          (plugin.published_at ? '<span class="plugin-card__date">' + formatDate(plugin.published_at) + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="plugin-card__actions">' + actionsHtml + '</div>';

    return card;
  }

  function renderSkeleton() {
    var html = '<div class="shelf"><div class="plugin-grid">';
    for (var i = 0; i < 6; i++) {
      html +=
        '<div class="plugin-card plugin-card--skeleton" aria-hidden="true">' +
          '<div class="plugin-card__plate"></div>' +
          '<div class="plugin-card__body">' +
            '<div class="plugin-card__header">' +
              '<div class="skeleton-shimmer skeleton-shimmer--icon"></div>' +
              '<div class="skeleton-shimmer skeleton-shimmer--title"></div>' +
            '</div>' +
            '<div class="skeleton-shimmer skeleton-shimmer--text"></div>' +
            '<div class="skeleton-shimmer skeleton-shimmer--text-md"></div>' +
          '</div>' +
          '<div class="plugin-card__actions">' +
            '<div class="skeleton-shimmer skeleton-shimmer--action"></div>' +
          '</div>' +
        '</div>';
    }
    html += '</div></div>';
    shelvesRoot.innerHTML = html;
  }

  /**
   * Group plugins into the curated shelves. Anything the shelves do not name
   * (a brand-new recipe, before its notes are written) lands in a trailing
   * "More" shelf so it is never silently dropped.
   */
  function buildShelves(plugins, curated) {
    var byId = {};
    plugins.forEach(function (p) { byId[String(p.id)] = p; });

    var used = {};
    var shelves = [];

    (curated.shelves || []).forEach(function (shelf) {
      var items = (shelf.ids || [])
        .map(function (id) { return byId[String(id)]; })
        .filter(Boolean)
        .sort(function (a, b) {
          return ((b.stats && b.stats.installs) || 0) - ((a.stats && a.stats.installs) || 0);
        });
      if (!items.length) return;
      items.forEach(function (p) { used[String(p.id)] = true; });
      shelves.push({ label: shelf.label, note: shelf.note, items: items });
    });

    var rest = plugins.filter(function (p) { return !used[String(p.id)]; });
    if (rest.length) {
      shelves.push({ label: 'More recipes', note: 'Newly published, not yet shelved.', items: rest });
    }

    return shelves;
  }

  function renderShelves(shelves, curated) {
    shelvesRoot.innerHTML = '';

    shelves.forEach(function (shelf) {
      var section = document.createElement('section');
      section.className = 'shelf';

      var head = document.createElement('div');
      head.className = 'shelf__head';
      head.innerHTML =
        '<h2 class="shelf__label">' + escapeHtml(shelf.label) + '</h2>' +
        (shelf.note ? '<p class="shelf__note">' + escapeHtml(shelf.note) + '</p>' : '');
      section.appendChild(head);

      var grid = document.createElement('div');
      grid.className = 'plugin-grid';
      shelf.items.forEach(function (plugin) {
        grid.appendChild(renderCard(plugin, curated.notes && curated.notes[String(plugin.id)]));
      });
      section.appendChild(grid);

      shelvesRoot.appendChild(section);
    });

    observeCards();
  }

  // ---- Broken images become a designed plate, never a blank rectangle ----
  // Delegated so no inline handlers are needed (CSP-friendly).

  shelvesRoot.addEventListener('error', function (event) {
    var img = event.target;
    if (!img || img.tagName !== 'IMG') return;
    var plate = img.closest('.plugin-card__plate');
    if (!plate) return;
    var fallback = plate.querySelector('.plugin-card__fallback');
    if (fallback) {
      fallback.hidden = false;
      img.hidden = true;
    } else {
      img.hidden = true;
    }
  }, true);

  // ---- Intersection Observer for entrance animations ----
  // Cards are visible by default; the observer only adds the entrance.

  function observeCards() {
    var cards = shelvesRoot.querySelectorAll('.plugin-card');

    if (!('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(function (card) { observer.observe(card); });
  }

  // ---- Service Worker (image cache) ----

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
  }

  // ---- Console easter egg ----

  console.log(
    '%c\u2B1B TRMNL Plugins',
    'font-size: 14px; font-weight: bold; color: #F8654B;'
  );
  console.log(
    '%cPure HTML, CSS & JS \u2014 no frameworks.\nhttps://github.com/hossain-khan/trmnl.hossainkhan.com',
    'font-size: 11px; color: #75716d;'
  );

  // ---- Init ----

  renderSkeleton();

  Promise.all([
    fetch(DATA_URL).then(function (res) {
      if (!res.ok) throw new Error('Failed to load plugin data');
      return res.json();
    }),
    // Curated notes are optional: the page must still render without them.
    fetch(NOTES_URL)
      .then(function (res) { return res.ok ? res.json() : { shelves: [], notes: {} }; })
      .catch(function () { return { shelves: [], notes: {} }; })
  ])
    .then(function (results) {
      var plugins = (results[0] && results[0].data) || [];
      var curated = results[1] || { shelves: [], notes: {} };

      plugins.sort(function (a, b) {
        return new Date(b.published_at) - new Date(a.published_at);
      });

      renderStats(plugins);
      renderShelves(buildShelves(plugins, curated), curated);
    })
    .catch(function (err) {
      console.error('Error loading plugins:', err);
      shelvesRoot.innerHTML =
        '<p class="shelves-empty">Unable to load plugins right now. ' +
        'Try refreshing the page, or browse the source on ' +
        '<a href="https://github.com/hossain-khan" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>';
    });

})();
