/* Portfolio interactions: mobile menu, active link, scroll reveal, back-to-top, contact form */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  var toTop = document.getElementById('toTop');

  /* ----- Mobile menu ----- */
  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ----- Active navigation highlighting ----- */
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = links.querySelectorAll('a');
  function updateActive() {
    var y = window.scrollY + 120, current = '';
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
    navAnchors.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  /* ----- Back-to-top button ----- */
  function updateTop() { toTop.classList.toggle('show', window.scrollY > 500); }
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  window.addEventListener('scroll', function () { updateActive(); updateTop(); }, { passive: true });
  updateActive(); updateTop();

  /* ----- Scroll reveal ----- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ----- Placeholder links ([Add ... URL]) should not jump the page ----- */
  document.querySelectorAll('.link-ph, #githubLink').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.getAttribute('href') === '#') {
        e.preventDefault();
        alert('Add your real link in index.html first.');
      }
    });
  });

  /* ----- Contact form validation ----- */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  var rules = {
    name: function (v) { return v.length >= 2 ? '' : 'Enter your name (at least 2 characters).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.'; },
    subject: function (v) { return v.length >= 3 ? '' : 'Enter a subject (at least 3 characters).'; },
    message: function (v) { return v.length >= 10 ? '' : 'Enter a message (at least 10 characters).'; }
  };
  function check(field) {
    var input = form.elements[field];
    var msg = rules[field](input.value.trim());
    document.getElementById(field + 'Err').textContent = msg;
    input.closest('.field').classList.toggle('invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(function (f) {
    form.elements[f].addEventListener('blur', function () { check(f); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { status.textContent = 'Please fix the highlighted fields.'; return; }
    /* No backend here: open the visitor's email app with the message filled in.
       To get real delivery, replace this with a fetch() call to Formspree/Netlify Forms. */
    var body = 'Name: ' + form.name.value.trim() + '\nEmail: ' + form.email.value.trim() + '\n\n' + form.message.value.trim();
    window.location.href = 'mailto:abinaya282004@gmail.com?subject=' + encodeURIComponent(form.subject.value.trim()) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Opening your email app. Press send there to deliver the message.';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();