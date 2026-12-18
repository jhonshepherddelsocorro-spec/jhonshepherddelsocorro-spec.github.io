/* =========================================================
   Jhon Shepherd Del Socorro — Portfolio
   Vanilla JavaScript, no libraries.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------------------------------------------------------
     1. Dark mode toggle (the choice is saved in localStorage)
     --------------------------------------------------------- */
  var themeBtn = $('#theme-toggle');
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
    var meta = $$('meta[name="theme-color"]');
    meta.forEach(function (m) { m.setAttribute('content', theme === 'dark' ? '#111214' : '#f5f2ec'); });
  }
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode: still works for this visit */ }
    });
  }
  // Follow the system setting until the visitor picks a theme themselves.
  systemDark.addEventListener('change', function (e) {
    var s = savedTheme();
    if (s !== 'light' && s !== 'dark') applyTheme(e.matches ? 'dark' : 'light');
  });

  /* ---------------------------------------------------------
     2. Navigation: border on scroll, progress bar, back-to-top,
        mobile menu, and the link of the section in view
     --------------------------------------------------------- */
  var nav = $('#nav');
  var progress = $('#progress');
  var toTop = $('#to-top');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle('scrolled', y > 8);
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (toTop) toTop.classList.toggle('show', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      var brand = $('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  // Mobile menu
  var menuBtn = $('#menu-toggle');
  var menu = $('#mobile-menu');
  function setMenu(open) {
    if (!menuBtn || !menu) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !e.target.closest('#nav')) setMenu(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) setMenu(false); });
  }

  // Highlight the nav link of the section currently on screen
  var navLinks = $$('.nav-links a, .mobile-menu a');
  var sections = $$('main section[id]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      // the first section (top to bottom) that is in the middle band of the screen wins
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { current = sections[i].id; break; }
      }
      navLinks.forEach(function (a) {
        var on = current && a.getAttribute('href') === '#' + current;
        a.classList.toggle('active', !!on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------------------------------------------------
     3. Lightbox for screenshots and certificates
     --------------------------------------------------------- */
  var box = $('#lightbox');
  var lastFocus = null;

  function openLightbox(src, title, caption, alt) {
    if (!box) return;
    var img = $('img', box);
    img.src = src;
    img.alt = alt || title || '';
    $('.lb-caption b', box).textContent = title || '';
    $('.lb-caption span', box).textContent = caption || '';
    lastFocus = document.activeElement;
    if (typeof box.showModal === 'function') box.showModal();
    else box.setAttribute('open', '');
  }
  if (box) {
    $('.close', box).addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('close', function () {
      $('img', box).removeAttribute('src');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
  }
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-zoom]');
    if (!trigger) return;
    openLightbox(trigger.dataset.zoom, trigger.dataset.title, trigger.dataset.caption);
  });

  /* ---------------------------------------------------------
     4. Hideout screenshot tabs (click or arrow keys)
     --------------------------------------------------------- */
  var shots = [
    { src: 'hideout-desktop.webp', url: 'hideoutpickleballcourt.online', title: 'The front door',
      text: 'A welcoming homepage with a quick-book panel, so players can check availability without hunting through menus.' },
    { src: 'hideout-bookings.webp', url: 'staff / bookings', title: 'Bookings & open play',
      text: 'Court availability, reservations, booking status and session timing, plus an open-play queue that keeps the court schedule organized.' },
    { src: 'hideout-pos.webp', url: 'staff / point-of-sale', title: 'Payments at the counter',
      text: 'Cash and GCash workflows, payment review, and a point-of-sale screen for walk-in purchases and rentals.' },
    { src: 'hideout-inventory.webp', url: 'admin / inventory', title: 'Stock & rental gear',
      text: 'Inventory, stock movements, and equipment issue and return, all linked to the counter and the sales reports.' },
    { src: 'hideout-dashboard.webp', url: 'admin / dashboard', title: 'The owner’s view',
      text: 'Reports, staff attendance, activity logs and backups support the day-to-day operation. Shown with synthetic sample data, no customer records.' }
  ];
  var tabs = $$('.tab');
  var shotImg = $('#shot-img');
  var panel = $('#hideout-panel');

  // Warm the cache so switching tabs is instant
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(function () { shots.forEach(function (s) { new Image().src = 'assets/img/' + s.src; }); });
  }

  function selectTab(tab, focus) {
    var s = shots[Number(tab.dataset.shot)];
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (panel) panel.setAttribute('aria-labelledby', tab.id);
    shotImg.classList.add('swapping');
    var next = new Image();
    next.onload = next.onerror = function () {
      shotImg.src = 'assets/img/' + s.src;
      shotImg.alt = 'Hideout Pickleball Court: ' + s.title;
      shotImg.classList.remove('swapping');
    };
    next.src = 'assets/img/' + s.src;
    $('#shot-url').textContent = s.url;
    $('#shot-title').textContent = s.title;
    $('#shot-text').textContent = s.text;
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var to = null;
      if (e.key === 'ArrowRight') to = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') to = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') to = tabs[0];
      else if (e.key === 'End') to = tabs[tabs.length - 1];
      if (to) { e.preventDefault(); selectTab(to, true); }
    });
  });
  var shotOpen = $('#shot-open');
  if (shotOpen) {
    shotOpen.addEventListener('click', function () {
      openLightbox(shotImg.src, $('#shot-title').textContent, $('#shot-text').textContent, shotImg.alt);
    });
  }

  /* ---------------------------------------------------------
     5. Filters (certificates; any [data-filter-group] works)
     --------------------------------------------------------- */
  $$('[data-filter-group]').forEach(function (group) {
    var buttons = $$('[data-filter]', group);
    var grid = group.closest('.wrap').querySelector('.grid, .cert-grid');
    var items = $$('[data-cat]', grid);

    // Show how many items each filter has
    buttons.forEach(function (b) {
      var n = b.dataset.filter === 'all' ? items.length
        : items.filter(function (it) { return it.dataset.cat === b.dataset.filter; }).length;
      var count = document.createElement('span');
      count.className = 'count';
      count.textContent = n;
      count.setAttribute('aria-hidden', 'true');
      b.appendChild(count);
    });

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filter;
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        items.forEach(function (it) {
          it.hidden = f !== 'all' && it.dataset.cat !== f;
          it.classList.add('in'); // already revealed, no need to wait for scrolling
        });
      });
    });
  });

  /* ---------------------------------------------------------
     6. Fade elements in as they scroll into view
     --------------------------------------------------------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    // Cards in a grid come in one after another
    reveals.forEach(function (el) {
      var parent = el.parentElement;
      if (parent && (parent.classList.contains('grid') || parent.classList.contains('cert-grid'))) {
        var index = Array.prototype.indexOf.call(parent.children, el) % 3;
        el.style.transitionDelay = (index * 90) + 'ms';
      }
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------------------------------------------------
     7. GitHub repositories, fetched live from the GitHub API
     --------------------------------------------------------- */
  var ghSection = $('#github');
  var ghUser = ghSection && ghSection.dataset.githubUser;
  var repoGrid = $('#repo-grid');
  var ghNote = $('#gh-note');
  var LANG_COLORS = {
    PHP: '#4F5D95', JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#663399',
    Python: '#3572A5', Java: '#b07219', GDScript: '#355570', 'C#': '#178600', 'C++': '#f34b7d',
    Shell: '#89e051', Vue: '#41b883', Dart: '#00B4AB', Kotlin: '#A97BFF'
  };
  var CACHE_KEY = 'gh-cache-v1';
  var CACHE_MS = 10 * 60 * 1000; // the API allows 60 requests an hour per visitor, so cache for 10 minutes

  function svgIcon(paths) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    paths.forEach(function (d) {
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text; // textContent: API data is never parsed as HTML
    return node;
  }
  function timeAgo(iso) {
    // never "in 5 minutes": a visitor's clock can run a little behind GitHub's
    var diff = Math.min(0, (new Date(iso).getTime() - Date.now()) / 1000);
    if (diff > -60) return 'just now';
    var units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat('en', { numeric: 'auto' }) : null;
    for (var i = 0; i < units.length; i++) {
      if (Math.abs(diff) >= units[i][1] || units[i][0] === 'minute') {
        var v = Math.round(diff / units[i][1]);
        return rtf ? rtf.format(v, units[i][0]) : Math.abs(v) + ' ' + units[i][0] + 's ago';
      }
    }
    return '';
  }

  function renderProfile(user) {
    var box = $('#gh-profile');
    if (!box || !user) return;
    box.replaceChildren();
    var avatar = el('img');
    avatar.src = user.avatar_url + (user.avatar_url.indexOf('?') > -1 ? '&' : '?') + 's=112';
    avatar.alt = '';
    avatar.width = 56; avatar.height = 56;
    var who = el('div', 'who');
    // GitHub has no display name set? Fall back to the name written on the section.
    who.appendChild(el('b', null, user.name || (ghSection && ghSection.dataset.githubName) || user.login));
    who.appendChild(el('span', null, '@' + user.login));
    var stats = el('div', 'gh-stats');
    [['public_repos', 'Repositories'], ['followers', 'Followers'], ['following', 'Following']].forEach(function (s) {
      var d = el('div');
      d.appendChild(el('b', null, String(user[s[0]] || 0)));
      d.appendChild(el('span', null, s[1]));
      stats.appendChild(d);
    });
    box.appendChild(avatar);
    box.appendChild(who);
    box.appendChild(stats);
    box.hidden = false;
    box.classList.add('in');
  }

  function renderRepos(repos) {
    repoGrid.replaceChildren();
    repoGrid.setAttribute('aria-busy', 'false');
    var list = repos.filter(function (r) { return !r.fork && !r.archived; });
    if (!list.length) {
      repoGrid.appendChild(el('p', 'gh-message', 'No public repositories yet. New ones will show up here automatically.'));
      return;
    }
    list.slice(0, 6).forEach(function (r) {
      var card = el('a', 'repo');
      card.href = r.html_url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      var h = el('h3');
      h.appendChild(svgIcon(['M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z', 'M6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5']));
      h.appendChild(document.createTextNode(r.name));
      card.appendChild(h);
      card.appendChild(el('p', null, r.description || 'No description yet.'));
      if (r.topics && r.topics.length) {
        var topics = el('div', 'topics');
        r.topics.slice(0, 4).forEach(function (t) { topics.appendChild(el('span', null, t)); });
        card.appendChild(topics);
      }
      var meta = el('div', 'repo-meta');
      if (r.language) {
        var lang = el('span');
        var dot = el('i', 'lang-dot');
        dot.style.background = LANG_COLORS[r.language] || 'var(--muted)';
        lang.appendChild(dot);
        lang.appendChild(document.createTextNode(r.language));
        meta.appendChild(lang);
      }
      var stars = el('span');
      stars.appendChild(svgIcon(['m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z']));
      stars.appendChild(document.createTextNode(String(r.stargazers_count)));
      stars.title = 'Stars';
      meta.appendChild(stars);
      meta.appendChild(el('span', null, 'Updated ' + timeAgo(r.pushed_at || r.updated_at)));
      card.appendChild(meta);
      repoGrid.appendChild(card);
    });
  }

  function showGithubError(message) {
    repoGrid.replaceChildren();
    repoGrid.setAttribute('aria-busy', 'false');
    var p = el('p', 'gh-message', message + ' ');
    var a = el('a', null, 'See my repositories on GitHub ↗');
    a.href = 'https://github.com/' + encodeURIComponent(ghUser);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    p.appendChild(a);
    repoGrid.appendChild(p);
    if (ghNote) ghNote.textContent = '';
  }

  function showCached(cached, note) {
    renderProfile(cached.profile);
    renderRepos(cached.repos);
    if (ghNote) ghNote.textContent = note + ' ' + timeAgo(new Date(cached.at).toISOString());
  }

  function loadGithub() {
    if (!repoGrid || !ghUser) return;
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
    if (cached && cached.user !== ghUser) cached = null;
    if (cached && Date.now() - cached.at < CACHE_MS) {
      showCached(cached, 'Live from the GitHub API · fetched');
      return;
    }
    var base = 'https://api.github.com/users/' + encodeURIComponent(ghUser);
    var opts = { headers: { Accept: 'application/vnd.github+json' } };
    Promise.all([
      fetch(base, opts),
      fetch(base + '/repos?sort=pushed&per_page=30&type=owner', opts)
    ]).then(function (res) {
      if (res[0].status === 403 || res[1].status === 403) throw new Error('rate');
      if (!res[0].ok || !res[1].ok) throw new Error('http');
      return Promise.all([res[0].json(), res[1].json()]);
    }).then(function (data) {
      renderProfile(data[0]);
      renderRepos(data[1]);
      if (ghNote) ghNote.textContent = 'Live from the GitHub API · just now';
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ user: ghUser, at: Date.now(), profile: data[0], repos: data[1] })); } catch (e) {}
    }).catch(function (err) {
      // GitHub unreachable or over its limit: an older copy is better than nothing
      if (cached) { showCached(cached, 'Saved copy from the GitHub API · fetched'); return; }
      showGithubError(err && err.message === 'rate'
        ? 'GitHub’s hourly limit for this network was reached, so the list can’t load right now.'
        : 'The repositories couldn’t be loaded right now.');
    });
  }

  // Only call the API once the section is close to the screen
  if (ghSection && 'IntersectionObserver' in window) {
    var ghObserver = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { ghObserver.disconnect(); loadGithub(); }
    }, { rootMargin: '600px 0px' });
    ghObserver.observe(ghSection);
  } else {
    loadGithub();
  }

  /* ---------------------------------------------------------
     8. Contact form: checks the fields, then shows a success alert
        (no email is sent, as the challenge asks)
     --------------------------------------------------------- */
  var form = $('#contact-form');
  if (form) {
    var fields = {
      name: $('#cf-name'),
      email: $('#cf-email'),
      message: $('#cf-message')
    };
    var counter = $('#cf-count');
    var success = $('#form-success');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function check(name) {
      var input = fields[name];
      var v = input.value.trim();
      var msg = '';
      if (name === 'name') {
        if (!v) msg = 'Please enter your name.';
        else if (v.length < 2) msg = 'Your name looks too short.';
      } else if (name === 'email') {
        if (!v) msg = 'Please enter your email address.';
        else if (!EMAIL_RE.test(v)) msg = 'That email address doesn’t look right. Example: name@example.com';
      } else if (name === 'message') {
        if (!v) msg = 'Please write a message.';
        else if (v.length < 10) msg = 'Please write at least 10 characters.';
      }
      $('#' + input.id + '-error').textContent = msg;
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg;
    }

    Object.keys(fields).forEach(function (name) {
      var input = fields[name];
      // check a field when the visitor leaves it, then live once it has shown an error
      input.addEventListener('blur', function () { if (input.value.trim()) check(name); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') check(name);
      });
    });
    fields.message.addEventListener('input', function () {
      counter.textContent = fields.message.value.length + ' / 2000';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = ['name', 'email', 'message'].map(check);
      var firstBad = ['name', 'email', 'message'].filter(function (n, i) { return !ok[i]; })[0];
      if (firstBad) { fields[firstBad].focus(); return; }

      var first = fields.name.value.trim().split(/\s+/)[0];
      $('#success-text').textContent = 'Thanks, ' + first + '! This is a demo form for the Skills Showcase Challenge, so nothing was emailed. For a real reply, write to delsocorrobusiness@gmail.com.';
      success.hidden = false;
      success.focus();
      form.reset();
      counter.textContent = '0 / 2000';
      Object.keys(fields).forEach(function (n) { fields[n].removeAttribute('aria-invalid'); });
    });

    $('.alert-close', success).addEventListener('click', function () {
      success.hidden = true;
      fields.name.focus();
    });
  }

  /* ---------------------------------------------------------
     9. Footer year
     --------------------------------------------------------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
