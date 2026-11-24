(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var DATA = window.PORTFOLIO_DATA;
  var EMAIL = DATA.personal.email;

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    $('#toastMsg').textContent = msg;
    var t = $('#toast'); t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }


  /* ---------- Render content from js/data.js ---------- */
  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  function renderExperience() {
    var host = $('#timeline');
    if (!host) return;
    host.innerHTML = DATA.experience.map(function (item, index) {
      return '<article class="t-item ' + (index === 0 ? 'open ' : '') + 'reveal">' +
        '<button class="t-head glass" aria-expanded="' + (index === 0 ? 'true' : 'false') + '">' +
          '<div><div class="t-role">' + escapeHTML(item.role) + '</div>' +
          '<div class="t-org">' + escapeHTML(item.organization) + '</div>' +
          '<div class="t-meta">' + escapeHTML(item.mode) + ' · ' + escapeHTML(item.period) + '</div></div>' +
          '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' +
        '</button><div class="t-body"><div><div class="t-inner glass" style="box-shadow:none">' +
          '<p class="t-desc">' + escapeHTML(item.description) + '</p>' +
          '<ul class="bullets">' + item.bullets.map(function (bullet) { return '<li>' + escapeHTML(bullet) + '</li>'; }).join('') + '</ul>' +
          '<div class="tags">' + item.tags.map(function (tag) { return '<span class="tag">' + escapeHTML(tag) + '</span>'; }).join('') + '</div>' +
        '</div></div></div></article>';
    }).join('');
    $$('.t-item').forEach(function (item) {
      var btn = $('.t-head', item);
      btn.addEventListener('click', function () {
        var open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  function renderEducationAndCertifications() {
    var educationHost = $('#educationCards');
    if (educationHost) {
      educationHost.innerHTML = DATA.education.map(function (item) {
        return '<div class="card glass reveal"><span class="badge ' + (item.statusType === 'completed' ? 'neutral' : '') + '">' + escapeHTML(item.status) + '</span>' +
          '<h3>' + escapeHTML(item.qualification) + '</h3><p class="sub">' + escapeHTML(item.institution) + '</p>' +
          '<p class="muted">' + escapeHTML(item.details) + '</p><div class="score"><b class="grad">' + escapeHTML(item.score) + '</b><span>' + escapeHTML(item.scoreLabel) + '</span></div></div>';
      }).join('');
    }
    var certHost = $('#certificationCards');
    if (certHost) {
      certHost.innerHTML = DATA.certifications.map(function (cert) {
        return '<div class="card glass cert reveal"><div class="cert-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg></div>' +
          '<div><span class="badge">' + escapeHTML(cert.type) + '</span><h3>' + escapeHTML(cert.name) + '</h3><p class="sub">' + escapeHTML(cert.provider) + '</p><p class="muted">' + escapeHTML(cert.date) + '</p>' +
          (cert.url ? '<a class="link" href="' + escapeHTML(cert.url) + '" target="_blank" rel="noopener">View certificate ↗</a>' : '') +
          '</div></div>';
      }).join('');
    }
  }

  function renderSkills() {
    var host = $('#skillCards');
    if (!host) return;
    var groups = [
      ['Programming Languages', DATA.skills.languages],
      ['Frameworks & Libraries', DATA.skills.frameworks],
      ['Databases', DATA.skills.databases],
      ['IoT & Embedded Systems', DATA.skills.iot],
      ['Developer Tools', DATA.skills.tools]
    ];
    host.innerHTML = groups.map(function (group) {
      return '<article class="card glass reveal skill-card"><h3>' + escapeHTML(group[0]) + '</h3><div class="tags">' +
        group[1].map(function (skill) { return '<span class="tag">' + escapeHTML(skill) + '</span>'; }).join('') +
        '</div></article>';
    }).join('');
  }

  function renderResume() {
    var doc = $('#resumeDoc');
    if (!doc) return;
    var p = DATA.personal;
    var experience = DATA.experience.map(function (item) {
      return '<div class="item"><div class="row"><span>' + escapeHTML(item.role) + ' — ' + escapeHTML(item.organization) +
        '</span><span>' + escapeHTML(item.period) + '</span></div><div class="it">' + escapeHTML(item.mode) + '</div><ul>' +
        item.bullets.map(function (b) { return '<li>' + escapeHTML(b) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    var projects = DATA.projects.map(function (project) {
      return '<div class="item"><div class="row"><span>' + escapeHTML(project.title) + '</span><span>' +
        escapeHTML(project.stack.join(' · ')) + '</span></div><ul><li>' + escapeHTML(project.blurb) +
        '</li></ul></div>';
    }).join('');
    var education = DATA.education.map(function (item) {
      return '<div class="item"><div class="row"><span>' + escapeHTML(item.qualification) + ' — ' +
        escapeHTML(item.institution) + '</span><span>' + escapeHTML(item.status) + '</span></div><div class="it">' +
        escapeHTML(item.details) + ' · ' + escapeHTML(item.score) + ' ' + escapeHTML(item.scoreLabel) + '</div></div>';
    }).join('');
    var skillGroups = [
      ['Languages', DATA.skills.languages],
      ['Frameworks & Libraries', DATA.skills.frameworks],
      ['Databases', DATA.skills.databases],
      ['IoT & Embedded', DATA.skills.iot],
      ['Tools', DATA.skills.tools]
    ].map(function (group) {
      return '<p><strong>' + escapeHTML(group[0]) + ':</strong> ' +
        group[1].map(escapeHTML).join(', ') + '</p>';
    }).join('');
    var certifications = DATA.certifications.map(function (cert) {
      return '<li>' + escapeHTML(cert.name) + ' — ' + escapeHTML(cert.provider) + ' (' +
        escapeHTML(cert.date) + ')</li>';
    }).join('');
    doc.innerHTML =
      '<h1>' + escapeHTML(p.name.toUpperCase()) + '</h1>' +
      '<p class="contact">' + escapeHTML(p.email) + ' · ' + escapeHTML(p.phone) +
      ' · ' + escapeHTML(p.links.linkedin.replace(/^https?:\/\//, '')) +
      ' · ' + escapeHTML(p.links.github.replace(/^https?:\/\//, '')) +
      ' · ' + escapeHTML(p.links.leetcode.replace(/^https?:\/\//, '')) + '</p>' +
      '<h2>Summary</h2><p>' + escapeHTML(p.summary) + '</p>' +
      '<h2>Experience</h2>' + experience +
      '<h2>Projects</h2>' + projects +
      '<h2>Education</h2>' + education +
      '<h2>Technical Skills</h2>' + skillGroups +
      '<h2>Certifications</h2><ul>' + certifications + '</ul>';
  }

  function applyPersonalData() {
    var p = DATA.personal;
    var emailText = $('#emailText');
    if (emailText) emailText.textContent = p.email;
    var phoneLink = $('a[href^="tel:"]');
    if (phoneLink) { phoneLink.href = 'tel:' + p.phoneLink; phoneLink.lastChild.textContent = p.phone; }
    var linkedinLink = $('a[href*="linkedin.com"]');
    var githubLink = $('a[href*="github.com"]');
    var leetcodeLink = $('a[href*="leetcode.com"]');
    if (linkedinLink) linkedinLink.href = p.links.linkedin;
    if (githubLink) githubLink.href = p.links.github;
    if (leetcodeLink) leetcodeLink.href = p.links.leetcode;
    var copyEmail = $('#copyEmail');
    if (copyEmail) copyEmail.setAttribute('aria-label', 'Copy ' + p.email);
    var footerEmail = $('footer .foot-inner > div');
    if (footerEmail) footerEmail.innerHTML = '© <span id="year"></span> <strong style="color:var(--text)">' + escapeHTML(p.name.toUpperCase()) + '</strong> · ' + escapeHTML(p.email);
    var heroName = $('.hero h1');
    if (heroName) heroName.innerHTML = 'Hi, I\'m <span class="grad">' + escapeHTML(p.name) + '</span>';
    var headline = $('.hero .headline');
    if (headline) headline.textContent = p.headline;
    var bio = $('.hero .bio');
    if (bio) bio.textContent = p.summary;
    var status = $('.hero .status');
    if (status) status.lastChild.textContent = ' ' + p.availability;
    var metricHost = $('.metrics');
    if (metricHost && p.metrics) {
      metricHost.innerHTML = p.metrics.map(function (m) {
        return '<div class="metric"><b class="grad" data-count="' + Number(m.value) + '" data-decimals="' + (m.decimals || 0) + '">0</b><small>' + escapeHTML(m.label) + '</small></div>';
      }).join('');
    }
  }

  applyPersonalData();
  renderExperience();
  renderEducationAndCertifications();
  renderSkills();
  renderResume();

  /* ---------- Theme (persisted + follows OS until user chooses) ---------- */
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: light)');
  function setTheme(t, persist) {
    root.setAttribute('data-theme', t);
    if (persist) { try { localStorage.setItem('vp-theme', t); } catch (e) {} }
  }
  $('#themeToggle').addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });
  var onSys = function (e) {
    var saved = null; try { saved = localStorage.getItem('vp-theme'); } catch (err) {}
    if (!saved) setTheme(e.matches ? 'light' : 'dark', false);
  };
  if (mq.addEventListener) mq.addEventListener('change', onSys); else if (mq.addListener) mq.addListener(onSys);

  /* ---------- Mobile nav + active link ---------- */
  var navLinks = $('#navLinks'), burger = $('#burger');
  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', navLinks).forEach(function (a) { a.addEventListener('click', function () { navLinks.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  var sections = $$('main section[id]');
  var linkMap = {}; $$('a', navLinks).forEach(function (a) { linkMap[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        $$('a', navLinks).forEach(function (a) { a.classList.remove('active'); });
        if (linkMap[e.target.id]) linkMap[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(function (s) { spy.observe(s); });

  /* ---------- Reveal on scroll ---------- */
  var rev = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(function (el) { rev.observe(el); });

  /* ---------- Counters ---------- */
  var cnt = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimals || '0', 10);
      var start = null, dur = 1200;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(dec) + (el.dataset.suffix || '');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      cnt.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (el) { cnt.observe(el); });

  /* ---------- Terminal typing ---------- */
  var term = $('#termBody');
  var script = [
    { t: 'cmd', v: 'whoami' },
    { t: 'out', v: 'vaishnavi-p · full-stack developer' },
    { t: 'cmd', v: 'cat stack.json' },
    { t: 'out', v: '{\n  <span class="t-key">"backend"</span>:   <span class="t-val">["Laravel", "Node.js", "Express"]</span>,\n  <span class="t-key">"frontend"</span>:  <span class="t-val">["React.js", "Flutter"]</span>,\n  <span class="t-key">"databases"</span>: <span class="t-val">["MySQL", "MongoDB"]</span>,\n  <span class="t-key">"iot"</span>:       <span class="t-val">["ESP32", "ESP8266", "MQTT", "WebSocket"]</span>,\n  <span class="t-key">"languages"</span>: <span class="t-val">["Java", "Python", "PHP", "JS", "Dart", "SQL"]</span>\n}' },
    { t: 'cmd', v: 'status --now' },
    { t: 'out', v: '<span class="t-ok">●</span> open to internships &amp; full-time roles' }
  ];
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function renderStatic() {
    term.innerHTML = script.map(function (l) {
      return l.t === 'cmd' ? '<span class="t-prompt">$</span> <span class="t-cmd">' + esc(l.v) + '</span>' : l.v;
    }).join('\n') + '\n<span class="t-prompt">$</span> <span class="caret"></span>';
  }
  function runTerminal() {
    var html = '', i = 0;
    (function nextLine() {
      if (i >= script.length) { term.innerHTML = html + '<span class="t-prompt">$</span> <span class="caret"></span>'; return; }
      var l = script[i++];
      if (l.t === 'out') { html += l.v + '\n'; term.innerHTML = html + '<span class="caret"></span>'; setTimeout(nextLine, 350); return; }
      var c = 0;
      (function typeChar() {
        term.innerHTML = html + '<span class="t-prompt">$</span> <span class="t-cmd">' + esc(l.v.slice(0, c)) + '</span><span class="caret"></span>';
        if (c++ < l.v.length) setTimeout(typeChar, 45);
        else { html += '<span class="t-prompt">$</span> <span class="t-cmd">' + esc(l.v) + '</span>\n'; setTimeout(nextLine, 300); }
      })();
    })();
  }
  if (reduce) renderStatic(); else runTerminal();

  /* ---------- Projects ---------- */
  var projects = DATA.projects;

  var bento = $('#bento');
  bento.innerHTML = projects.map(function (p) {
    return '<article class="p-card glass' + (p.wide ? ' wide' : '') + '" data-cats="' + p.cats.join(' ') + '">' +
      '<div class="p-top"><span class="p-cat">' + p.label + '</span></div>' +
      '<h3>' + p.title + '</h3><p>' + p.blurb + '</p>' +
      '<div class="tags">' + p.stack.map(function (s) { return '<span class="tag">' + s + '</span>'; }).join('') + '</div>' +
      '<div class="p-links">' +
      '<button class="link" data-project="' + p.id + '">Architecture &amp; Details →</button>' +
      (p.github ? '<a class="link" href="' + p.github + '" target="_blank" rel="noopener">GitHub ↗</a>' : '') +
      (p.live ? '<a class="link" href="' + p.live + '" target="_blank" rel="noopener">Live ↗</a>' : '') +
      '</div></article>';
  }).join('');

  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.filter').forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
      var f = btn.dataset.filter;
      $$('.p-card').forEach(function (card) {
        var show = f === 'all' || card.dataset.cats.split(' ').indexOf(f) > -1;
        card.classList.toggle('hide', !show);
      });
    });
  });

  /* ---------- Modals (project + resume) ---------- */
  var lastFocus = null;
  function openOverlay(el) { lastFocus = document.activeElement; el.classList.add('show'); document.body.classList.add('no-scroll'); var c = $('[data-close]', el); if (c) c.focus(); }
  function closeOverlay(el) { el.classList.remove('show'); document.body.classList.remove('no-scroll'); if (lastFocus) lastFocus.focus(); }
  $$('.overlay').forEach(function (ov) {
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-close]')) closeOverlay(ov); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.overlay.show').forEach(closeOverlay);
  });

  var pOverlay = $('#projectOverlay');
  bento.addEventListener('click', function (e) {
    var b = e.target.closest('[data-project]'); if (!b) return;
    var p = projects.filter(function (x) { return x.id === b.dataset.project; })[0];
    $('#pmCat').textContent = p.label;
    $('#pmTitle').textContent = p.title;
    $('#pmBody').innerHTML =
      '<h4>Overview</h4><p>' + p.blurb + '</p>' +
      '<h4>System flow</h4>' +
      (Array.isArray(p.flow)
        ? '<div class="flow">' + p.flow.map(function (n, i) { return (i ? '<span class="arrow">→</span>' : '') + '<span class="node">' + escapeHTML(n) + '</span>'; }).join('') + '</div>'
        : '<p>' + escapeHTML(p.flow || 'Details not provided.') + '</p>') +
      '<h4>At a glance</h4><div class="facts">' + p.facts.map(function (f) {
        return Array.isArray(f)
          ? '<div class="fact"><b class="grad">' + escapeHTML(f[0]) + '</b><small>' + escapeHTML(f[1]) + '</small></div>'
          : '<div class="fact"><small>' + escapeHTML(f) + '</small></div>';
      }).join('') + '</div>' +
      '<h4>System design</h4><p>' + p.design + '</p>' +
      '<h4>Engineering challenges solved</h4><ul class="bullets">' + p.challenges.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
      '<div class="tags">' + p.stack.map(function (s) { return '<span class="tag">' + s + '</span>'; }).join('') + '</div>' +
      '<div class="p-links" style="margin-top:1.4rem">' + (p.github ? '<a class="link" href="' + p.github + '" target="_blank" rel="noopener">View source on GitHub ↗</a>' : '') + '</div>';
    openOverlay(pOverlay);
  });

  var rOverlay = $('#resumeOverlay');
  $$('[data-open-resume]').forEach(function (b) { b.addEventListener('click', function () { openOverlay(rOverlay); }); });
  $('#printResume').addEventListener('click', function () {
    toast('Choose “Save as PDF” in the print dialog');
    setTimeout(function () { window.print(); }, 250);
  });

  /* ---------- Contact: copy email ---------- */
  $('#copyEmail').addEventListener('click', function () {
    function ok() { toast('Email address copied to clipboard'); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = EMAIL; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { toast('Copy failed — ' + EMAIL); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(EMAIL).then(ok, fallback); else fallback();
  });

  /* ---------- Contact form: validation + draft autosave + mailto ---------- */
  var form = $('#contactForm'), DRAFT_KEY = 'vp-contact-draft', draftEl = $('#draftStatus'), msgCount = $('#msgCount');
  var rules = {
    name: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    message: function (v) { return v.trim().length >= 15; }
  };
  function validateField(name, showValid) {
    var wrap = $('[data-field="' + name + '"]'), input = form.elements[name];
    var ok = rules[name](input.value);
    wrap.classList.toggle('invalid', !ok);
    wrap.classList.toggle('valid', ok && showValid !== false);
    return ok;
  }
  Object.keys(rules).forEach(function (n) {
    var el = form.elements[n];
    el.addEventListener('input', function () { if (el.value || $('[data-field="' + n + '"]').classList.contains('invalid')) validateField(n); });
    el.addEventListener('blur', function () { if (el.value) validateField(n); });
  });

  var saveTimer;
  function saveDraft() {
    var data = { name: form.name.value, email: form.email.value, company: form.company.value, type: form.type.value, message: form.message.value };
    try {
      if (!data.name && !data.email && !data.company && !data.message) { localStorage.removeItem(DRAFT_KEY); draftEl.textContent = ''; return; }
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      draftEl.textContent = '✓ Draft saved'; draftEl.classList.add('saved');
      setTimeout(function () { draftEl.classList.remove('saved'); draftEl.textContent = 'Draft saved locally'; }, 1500);
    } catch (e) {}
  }
  form.addEventListener('input', function () {
    msgCount.textContent = form.message.value.length + ' / 1000';
    draftEl.textContent = 'Saving…'; clearTimeout(saveTimer); saveTimer = setTimeout(saveDraft, 500);
  });
  (function restore() {
    try {
      var d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); if (!d) return;
      form.name.value = d.name || ''; form.email.value = d.email || ''; form.company.value = d.company || ''; form.message.value = d.message || '';
      if (d.type) { var r = $('input[name="type"][value="' + d.type + '"]', form); if (r) r.checked = true; }
      msgCount.textContent = form.message.value.length + ' / 1000';
      draftEl.textContent = 'Draft restored from your last visit';
    } catch (e) {}
  })();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var results = Object.keys(rules).map(function (n) { return validateField(n); });
    if (results.indexOf(false) > -1) {
      var first = $('.field.invalid input, .field.invalid textarea', form); if (first) first.focus();
      toast('Please fix the highlighted fields'); return;
    }
    var type = form.type.value, company = form.company.value.trim();
    var subject = '[' + type + '] Opportunity for Vaishnavi P' + (company ? ' — ' + company : '');
    var body = 'Hi Vaishnavi,\n\n' + form.message.value.trim() + '\n\n— Details —\nName: ' + form.name.value.trim() +
      '\nEmail: ' + form.email.value.trim() + (company ? '\nCompany: ' + company : '') + '\nOpportunity type: ' + type;
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    toast('Opening your email client…');
    /* Draft is kept in case no mail client opens; clear it once you've sent. */
    draftEl.textContent = 'Draft kept until you clear the form';
  });

  $('#year').textContent = new Date().getFullYear();
})();
