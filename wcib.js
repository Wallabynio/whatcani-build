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
