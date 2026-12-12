/* Bochka — jahon uslubidagi yagona skript.
   Har sahifa faqat <script src> ga data atributlar beradi:
   data-id="<pixel>" data-tg="<telegram havola>" data-event="Lead" data-buy="Purchase" */
(function (w, d, f) {
  var cfg = (f && f.dataset) || {};
  var PIXEL = cfg.id || "";
  var TG = cfg.tg || "";
  var EVT = cfg.event || "Lead";
  var BUY = cfg.buy || "Purchase";

  /* ---------- Meta pixel ---------- */
  if (PIXEL) {
    !function (b, e, v, n, t, s) {
      if (b.fbq) return; n = b.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
      };
      if (!b._fbq) b._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = e.createElement(v); t.async = !0; t.src = "https://connect.facebook.net/en_US/fbevents.js";
      s = e.getElementsByTagName(v)[0]; s.parentNode.insertBefore(t, s)
    }(w, d, 'script');
    w.fbq('init', PIXEL);
    w.fbq('track', 'PageView');
  }

  /* ---------- countdown (data-end, haqiqiy sana) ---------- */
  var cd = d.getElementById('cd');
  if (cd && cd.dataset.end) {
    var end = Date.parse(cd.dataset.end);
    var cells = cd.querySelectorAll('b');
    (function tick() {
      var left = Math.max(0, end - Date.now());
      var v = [
        Math.floor(left / 86400000),
        Math.floor(left / 3600000) % 24,
        Math.floor(left / 60000) % 60,
        Math.floor(left / 1000) % 60
      ];
      for (var i = 0; i < cells.length && i < 4; i++) {
        cells[i].textContent = String(v[i]).padStart(2, '0');
      }
      if (left > 0) setTimeout(tick, 1000 - Date.now() % 1000);
    })();
  }

  /* ---------- CTA: event + Telegram ---------- */
  var clicked = 0;
  var btns = d.querySelectorAll('.registerBtn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function (e) {
      if (w.fbq && !clicked) {
        clicked = 1;
        if (BUY) w.fbq('track', BUY);
        if (EVT) w.fbq('track', EVT);
      }
      if (!TG) return;
      e.preventDefault();
      setTimeout(function () { w.location.href = TG; }, clicked ? 220 : 0);
    });
  }
})(window, document, document.currentScript);
