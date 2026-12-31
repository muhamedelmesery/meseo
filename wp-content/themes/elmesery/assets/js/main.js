(function () {
  var root = document.documentElement;

  // قائمة الجوال
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
})();

/* ===== الصفحة الرئيسية ===== */
(function () {
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };

  // عدّاد الإحصائيات
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, end = parseInt(el.getAttribute('data-count'), 10) || 0, t0 = null;
        (function step(t) {
          if (t0 === null) t0 = t;
          var p = Math.min((t - t0) / 1200, 1);
          el.textContent = ar(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { c.textContent = ar(0); io.observe(c); });
  }

  // الأسئلة الشائعة: فتح سؤال واحد في كل مرة
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, open = !item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item.open').forEach(function (o) {
        o.classList.remove('open'); o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
  });

  // سلايدر قصص النجاح
  var slider = document.querySelector('.slider');
  if (slider) {
    var slides = slider.querySelectorAll('.slide'), dots = slider.querySelectorAll('.dots i');
    var count = document.querySelector('.sl-count b'), cur = 0, timer;
    var go = function (i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === cur); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === cur); });
      if (count) count.textContent = ar(cur + 1);
    };
    var auto = function () { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 6000); };
    document.querySelector('.sl-next').addEventListener('click', function () { go(cur + 1); auto(); });
    document.querySelector('.sl-prev').addEventListener('click', function () { go(cur - 1); auto(); });
    dots.forEach(function (d, k) { d.style.cursor = 'pointer'; d.addEventListener('click', function () { go(k); auto(); }); });
    auto();
  }
})();

/* ===== المقال الداخلي ===== */
(function () {
  // فهرس المقال: تمييز القسم الحالي أثناء التمرير
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('on'); });
        if (map[e.target.id]) map[e.target.id].classList.add('on');
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    Object.keys(map).forEach(function (id) { var h = document.getElementById(id); if (h) io.observe(h); });
  }

  // المشاركة ونسخ الرابط
  var flash = function (btn) { btn.classList.add('done'); setTimeout(function () { btn.classList.remove('done'); }, 1600); };
  var copy = function (text, btn) {
    var ok = function () { flash(btn); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, ok);
    else { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove(); ok(); }
  };
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () { copy(b.getAttribute('data-url'), b); });
  });
  document.querySelectorAll('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var data = { title: b.getAttribute('data-title'), url: b.getAttribute('data-url') };
      if (navigator.share) navigator.share(data).catch(function () {});
      else copy(data.url, b);
    });
  });
})();


/* ===== نسخ البريد الإلكتروني ===== */
(function () {
  var copy = function (text, btn) {
    var ok = function () { btn.classList.add('done'); setTimeout(function () { btn.classList.remove('done'); }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, ok);
    else { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove(); ok(); }
  };
  document.querySelectorAll('[data-copy-text]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); copy(b.getAttribute('data-copy-text'), b); });
  });
})();


/* ===== تبديل الثيم (إن كان الزر مفعّلاً) ===== */
(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var root = document.documentElement;
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    var m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', next === 'light' ? '#FAFCFB' : '#0E1A15');
    try { localStorage.setItem('elm-theme', next); } catch (e) {}
  });
})();
