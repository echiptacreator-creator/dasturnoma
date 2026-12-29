/* YANGI YIL BEZAGI — andijonfk.uz (2026-12-29).
   Sahifa qobig'idagi yuklovchi (webapp/sayt.py `_bayram_skript`) bu faylni faqat
   bayram kunlari chaqiradi. Sahifa HTML'i o'zgarmaydi: kun tugasa bezak o'zi yo'qoladi.
   Element faqat bezak: bosishni to'smaydi, ekran o'qigichga ko'rinmaydi. */
(function () {
  'use strict';
  if (window.__bayram) return;
  window.__bayram = 1;
  var D = document, B = D.body, telefon = innerWidth < 700;
  // qayg'uli sahifada bezak bo'lmaydi
  var h1 = D.querySelector('h1');
  var matn = (D.title + ' ' + (h1 ? h1.textContent : '')).toLowerCase();
  if (/vafot|ta.?ziya|marhum|motam|janoza|соболезн|скончал|condolence|passed away/.test(matn)) return;

  var ASOS = (function () {                       // rasm shu fayl yonida turadi
    var s = D.querySelector('script[data-bayram]');
    return s ? s.src.replace(/[^/]*$/, '') : '/sayt/';
  })();
  var ARCHA = window.__bayramRasm || ASOS + 'gerb-archa.webp';
  function yasa(sinf, ota) {
    var e = D.createElement('i');
    e.className = sinf;
    e.setAttribute('aria-hidden', 'true');
    if (ota) ota.appendChild(e);
    return e;
  }
  function svg(w, h, ich) {
    return 'url("data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + ich + '</svg>') + '")';
  }
  // karta qirrasiga qo'ngan qor: yuqorisi yorug', osti ko'kimtir soyali uyum
  var yol = 'M0 0H360V9C346 7 338 17 322 15C308 13 303 7 288 9C270 11 268 23 250 22C234 21 232 9 214 9C200 9 196 15 182 14C166 13 164 7 148 8C130 9 130 19 112 19C96 19 94 10 78 10C62 10 60 17 44 15C28 13 18 10 0 9Z';
  var QOR = svg(360, 26, '<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#F2F6FD"/><stop offset="1" stop-color="#B9C9E8"/></linearGradient></defs>' +
    '<path d="' + yol + '" transform="translate(0 2)" fill="#021B53" opacity=".35"/><path d="' + yol + '" fill="url(#g)"/>');
  // chiroqlar shodasi: ikki qatlam navbat bilan yonadi
  function shoda(juft) {
    var c = '', x, y, i;
    for (i = 0; i < 6; i++) {
      x = 15 + i * 30; y = 3 + 9 * Math.sin((x / 180) * Math.PI);
      if (i % 2 === juft) c += '<circle cx="' + x + '" cy="' + (y + 3) + '" r="8" fill="#E2BA75" opacity=".28"/><circle cx="' + x + '" cy="' + (y + 3) + '" r="3.2" fill="#FFF3D6"/>';
    }
    return svg(180, 24, (juft ? '' : '<path d="M0 3Q90 21 180 3" fill="none" stroke="#E2BA75" stroke-opacity=".55" stroke-width="1.2"/>') + c);
  }
  var st = D.createElement('style');
  st.textContent =
    '.by-q,.by-s,.by-s2,.by-a,.by-k{position:absolute;pointer-events:none;display:block}' +
    '.by-q{left:0;right:0;top:0;height:26px;z-index:4;background:' + QOR + ' 0 0/360px 26px repeat-x}' +
    '.by-q.oz{height:15px;background-size:208px 15px}.hp>.by-q{top:-9px;left:3px;right:3px}.tasma{padding-top:12px}' +
    '.by-s,.by-s2{left:0;right:0;top:100%;height:24px;background:' + shoda(0) + ' 50% 0/180px 24px repeat-x}' +
    '.by-s2{background-image:' + shoda(1) + '}' +
    '.by-s{animation:byy 2.6s ease-in-out infinite}.by-s2{animation:byy 2.6s ease-in-out -1.3s infinite}' +
    '@keyframes byy{0%,100%{opacity:1}50%{opacity:.5}}' +
    '.by-k{position:fixed;inset:0;width:100%;height:100%;z-index:8}' +
    '.by-a{z-index:5;background:url("' + ARCHA + '") 50% 100%/contain no-repeat;filter:drop-shadow(0 10px 18px rgba(0,8,30,.55))}' +
    'header .logo img.by-l{height:60px;width:56px;object-fit:contain;margin:-8px -4px -8px -10px}' +
    '@media(max-width:700px){header .logo img.by-l{height:52px;width:48px}}' +
    '@media(prefers-reduced-motion:reduce){.by-s,.by-s2{animation:none}}' +
    '@media print{.by-q,.by-s,.by-s2,.by-a,.by-k{display:none}}';
  D.head.appendChild(st);

  // ---------- menyu: gerb o'rnida gerb-archa, ostida chiroqlar ----------
  var bosh = D.querySelector('header'), logo = bosh && bosh.querySelector('.logo img');
  if (bosh) { yasa('by-s', bosh); yasa('by-s2', bosh); }
  if (logo) {
    var im = new Image();
    im.onload = function () { logo.src = ARCHA; logo.classList.add('by-l'); };
    im.src = ARCHA;
  }

  // ---------- kartalarga qor ----------
  [].forEach.call(D.querySelectorAll('.kar,.hp,.fq,.mb-k,.oy,.bs-tab,.bs-ts,.vk,.md-ak'), function (k, i) {
    if (getComputedStyle(k).position === 'static') k.style.position = 'relative';
    yasa(k.classList.contains('kar') ? 'by-q' : 'by-q oz', k).style.backgroundPositionX = (i * 137) % 360 + 'px';
  });

  // ---------- yangiliklar: gerb-archa birinchi qator kartasi ustida turadi ----------
  var sarl = D.querySelector('h1.sarl'), bir = D.querySelector('.kar');
  if (sarl && bir && /yangiliklar|novosti|news/.test(location.pathname + '|' + D.title.toLowerCase())) {
    var tur = bir.parentElement, archa = yasa('by-a', tur);
    if (getComputedStyle(tur).position === 'static') tur.style.position = 'relative';
    if (!telefon) sarl.style.marginTop = '64px';
    var joyla = function () {
      var o = tur.getBoundingClientRect(), y = bir.getBoundingClientRect(), eng = y;
      [].forEach.call(tur.querySelectorAll('.kar'), function (k) {
        var r = k.getBoundingClientRect();
        if (Math.abs(r.top - y.top) < 30 && r.right > eng.right) eng = r;
      });
      var h = telefon ? 112 : 178, w = h * 0.933;
      archa.style.cssText = 'height:' + h + 'px;width:' + w + 'px;left:' + (eng.right - o.left - w - (telefon ? 6 : 34)) +
        'px;top:' + (eng.top - o.top - h + (telefon ? 8 : 14)) + 'px';
    };
    joyla();
    addEventListener('resize', joyla);
    addEventListener('load', joyla);
  }

  // ---------- yog'ayotgan qor ----------
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var c = D.createElement('canvas'), g = c.getContext('2d'), P = [], W, H, oldin = 0;
  c.className = 'by-k'; c.setAttribute('aria-hidden', 'true');
  B.appendChild(c);
  function olch() { W = c.width = innerWidth; H = c.height = innerHeight; }
  olch(); addEventListener('resize', olch);
  for (var i = 0; i < (telefon ? 26 : 60); i++) {
    var u = Math.random();
    P.push({ x: Math.random(), y: Math.random() * H, r: 0.9 + u * u * 3.1, t: 14 + u * 30, f: Math.random() * 6.3 });
  }
  function kadr(t) {
    requestAnimationFrame(kadr);
    if (D.hidden || t - oldin < 32) return;       // sekundiga ~30 kadr yetarli
    var dt = Math.min(0.1, (t - oldin) / 1000); oldin = t;
    g.clearRect(0, 0, W, H); g.fillStyle = '#fff';
    P.forEach(function (p) {
      p.y += p.t * dt; if (p.y > H + 5) { p.y = -5; p.x = Math.random(); }
      g.globalAlpha = 0.3 + p.r * 0.11;
      g.beginPath(); g.arc(p.x * W + Math.sin(t / 1700 + p.f) * 14, p.y, p.r, 0, 6.3); g.fill();
    });
  }
  requestAnimationFrame(kadr);
})();
