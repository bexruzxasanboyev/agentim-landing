/* Bochka funnel — umumiy yordamchi (pixel, taymer, forma, loto, ism saqlash) */
(function (w, d) {
  var cfg = (d.currentScript && d.currentScript.dataset) || {};
  var PIXEL = cfg.id || "";
  var TG = cfg.tg || "";
  var VARIANT = cfg.variant || "root";
  var API = cfg.api || "https://agentim-34b33180.base44.app/functions/serixLeadApi";
  var END = cfg.end || "2026-12-23T17:00:00+05:00";

  /* pixel */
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
  w.BK = {
    tg: TG, variant: VARIANT, api: API,
    track: function (name, extra) {
      if (!w.fbq) return;
      try { w.fbq('track', name, extra || {}); } catch (e) {}
    },
    /* countdown */
    timer: function (el) {
      if (!el) return;
      var end = Date.parse(el.dataset.end || END);
      var cells = el.querySelectorAll('b');
      (function tick() {
        var left = Math.max(0, end - Date.now());
        var v = [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24,
                 Math.floor(left / 6e4) % 60, Math.floor(left / 1000) % 60];
        for (var i = 0; i < cells.length && i < 4; i++) cells[i].textContent = String(v[i]).padStart(2, '0');
        if (left > 0) setTimeout(tick, 1000 - Date.now() % 1000);
      })();
    },
    /* phone helpers */
    digits: function (v) {
      var t = v.replace(/\D/g, '');
      if (t.length > 9 && t.indexOf('998') === 0) t = t.slice(3);
      if (t.length === 10 && t.charAt(0) === '8') t = t.slice(1);
      return t.slice(0, 9);
    },
    fmt: function (t) {
      return [t.slice(0, 2), t.slice(2, 5), t.slice(5, 7), t.slice(7, 9)].filter(Boolean).join(' ');
    },
    /* lead yuborish */
    send: function (data) {
      var qs = new URLSearchParams(location.search);
      var payload = {
        slug: 'serix-bochka', name: data.name, phone: '998' + data.phone,
        variant: VARIANT, page: location.pathname,
        session_id: (function () {
          var v = sessionStorage.getItem('sid');
          if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem('sid', v); }
          return v;
        })(),
        utm_source: qs.get('utm_source') || '', utm_medium: qs.get('utm_medium') || '',
        utm_campaign: qs.get('utm_campaign') || '', utm_content: qs.get('utm_content') || ''
      };
      try { localStorage.setItem('bk_name', data.name); } catch (e) {}
      return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); })
        .then(function (j) { return !!(j && j.ok); })
        .catch(function () { return false; });
    }
  };
})(window, document);
