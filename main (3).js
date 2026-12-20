(function () {
  var doc = document.documentElement;
  var STORE = 'in-lang';

  /* ---------- language ---------- */
  function applyLang(lang) {
    var isAr = lang === 'ar';
    doc.setAttribute('lang', isAr ? 'ar' : 'en');
    doc.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.title = isAr
      ? 'إسلام ناصف — مطوّر ويب شامل سينيور (Laravel / PHP)'
      : 'Islam Nasef — Senior Full-Stack Developer (Laravel / PHP)';
    document.querySelectorAll('[data-en][data-ar]').forEach(function (el) {
      var v = el.getAttribute(isAr ? 'data-ar' : 'data-en');
      if (v != null) el.innerHTML = v;
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }
  var saved = 'en';
  try { saved = localStorage.getItem(STORE) || 'en'; } catch (e) {}
  applyLang(saved);
  var toggle = document.getElementById('langToggle');
  if (toggle) toggle.addEventListener('click', function () {
    applyLang(doc.getAttribute('lang') === 'ar' ? 'en' : 'ar');
  });

  /* ---------- device class for store buttons ---------- */
  var ua = navigator.userAgent || '';
  if (/android/i.test(ua)) doc.classList.add('dev-android');
  else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) doc.classList.add('dev-ios');

  /* ---------- nav + progress ---------- */
  var nav = document.getElementById('nav');
  var bar = document.getElementById('progress');
  function onScroll() {
    var y = window.scrollY || doc.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 30);
    if (bar) {
      var h = doc.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal ---------- */
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          var sibs = [].slice.call(el.parentNode.children).filter(function (n) { return n.classList.contains('reveal'); });
          var i = Math.max(0, sibs.indexOf(el));
          el.style.transitionDelay = Math.min(i * 70, 280) + 'ms';
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- counters ---------- */
  var counters = [].slice.call(document.querySelectorAll('[data-count]'));
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- subtle tilt on project cards ---------- */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -3.2;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 3.2;
        card.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-6px)';
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
