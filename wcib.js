/* whatcani.build: small shared enhancements (January 2027). Every page works without this file. */
(function () {
  // The menu drawing glides into the next page's title. Where the browser does this itself
  // (cross-page view transitions), this stays out of the way; elsewhere it plays the same move.
  var KEY = 'wcib-glide', calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function put(v) { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch (e) {} }
  function take() { try { var v = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); return v && JSON.parse(v); } catch (e) { return null; } }
  document.querySelectorAll('.menu-row').forEach(function (a) {
    a.addEventListener('click', function () {
      var i = a.querySelector('.menu-row__art'); if (!i) return;
      var r = i.getBoundingClientRect();
      put(JSON.stringify({ p: a.pathname, x: r.left, y: r.top, w: r.width, t: Date.now() }));
    });
  });
  var from = take(), art = document.querySelector('.page-art');
  if (from && art && !calm && from.p === location.pathname && Date.now() - from.t < 6000 && art.animate) {
    var go = function () {
      var r = art.getBoundingClientRect(); if (!r.width || window.scrollY > 4) return;
      art.style.transformOrigin = '0 0';
      art.animate([{ transform: 'translate(' + (from.x - r.left) + 'px,' + (from.y - r.top) + 'px) scale(' + from.w / r.width + ')' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
    };
    var done = false, start = function () { if (done) return; done = true; if (window.wcibReveal) return; if (art.complete) go(); else art.addEventListener('load', go, { once: true }); };
    if ('onpagereveal' in window && window.wcibReveal === null) { addEventListener('wcib-reveal', start, { once: true }); setTimeout(start, 400); } else start();
  }
})();
(function () {
  // The section bar: one component for every page that has <nav class="section-bar">. It marks the section in view.
  var root = document.documentElement, head = document.getElementById('site-header'), bar = document.querySelector('.section-bar');
  function size() { if (head) root.style.setProperty('--hdr', head.offsetHeight + 'px'); }
  size(); addEventListener('resize', size);
  if (!bar) return;
  var list = bar.querySelector('.section-bar__list'), calm = matchMedia('(prefers-reduced-motion: reduce)'), last = null, busy = false;
  var items = [].map.call(list.querySelectorAll('a'), function (a) { return [a, document.getElementById(a.getAttribute('href').slice(1))]; }).filter(function (x) { return x[1]; });
  function mark() {
    busy = false;
    var line = bar.offsetHeight + (head ? head.offsetHeight : 0) + 40, cur = items[0];
    items.forEach(function (x) { if (x[1].getBoundingClientRect().top <= line) cur = x; });
    if (innerHeight + scrollY >= root.scrollHeight - 2) cur = items[items.length - 1];
    if (!cur || cur[0] === last) return;
    if (last) last.removeAttribute('aria-current');
    last = cur[0]; last.setAttribute('aria-current', 'true');
    // on a phone the bar swipes: keep the current item in the middle
    if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: last.offsetLeft - list.offsetLeft - (list.clientWidth - last.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener('resize', mark); mark();
})();
