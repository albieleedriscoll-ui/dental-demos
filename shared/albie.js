/*
 * Shared add-on for every concept demo:
 *   1. a small "made by Albie" contact bar
 *   2. privacy-friendly visit counting (GoatCounter: no cookies, no personal data)
 * Edit the settings below once and every demo picks them up.
 */
(function () {
  var SETTINGS = {
    name: 'Albie Driscoll',
    email: '',            // e.g. 'hello@albiedriscoll.co.uk'  (empty = button hidden)
    phone: '',            // e.g. '07700 900123'               (empty = button hidden)
    price: 'from £500',
    portfolio: '../',     // link on the name: the portfolio page
    goatcounter: ''       // GoatCounter site code, e.g. 'albiedemos' (empty = no tracking)
  };

  // Folder name of this demo, the same on github.io and on the custom domain.
  var parts = location.pathname.replace(/^\/dental-demos(?=\/)/, '').split('/').filter(Boolean);
  var slug = parts[0] || 'home';
  if (/\.html?$/.test(slug)) slug = 'home';
  var trackedPath = '/' + (slug === 'home' ? '' : slug + '/');
  var isLocal = /^(localhost|127\.|0\.0\.0\.0|$)/.test(location.hostname) || location.protocol === 'file:';

  function count(event) {
    if (!SETTINGS.goatcounter || isLocal || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: event + '/' + slug, title: event + ': ' + slug, event: true });
  }

  // ---- Visit counting -------------------------------------------------------
  if (SETTINGS.goatcounter && !isLocal) {
    window.goatcounter = { path: function () { return trackedPath; } };
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://' + SETTINGS.goatcounter + '.goatcounter.com/count');
    document.head.appendChild(gc);
  }

  // ---- Portfolio page: fill in contact links from SETTINGS -------------------
  function fillContacts() {
    var nodes = document.querySelectorAll('[data-albie]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], kind = el.getAttribute('data-albie'), v = SETTINGS[kind];
      if (!v) { el.style.display = 'none'; continue; }
      if (kind === 'email') el.href = 'mailto:' + v;
      if (kind === 'phone') el.href = 'tel:' + v.replace(/[^\d+]/g, '');
      var label = el.querySelector('[data-albie-value]');
      if (label) label.textContent = v;
      el.addEventListener('click', function (k) { return function () { count(k === 'phone' ? 'call' : k); }; }(kind));
    }
  }
  if (slug === 'home') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fillContacts); else fillContacts();
  }

  // ---- Contact bar (demos only, not the portfolio page) ---------------------
  if (slug === 'home' || document.querySelector('[data-no-albie-bar]')) return;
  try { if (sessionStorage.getItem('albie-bar-closed')) return; } catch (e) {}

  var css = '' +
    '#albie-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;' +
    'display:flex;align-items:center;gap:14px;max-width:calc(100% - 24px);box-sizing:border-box;' +
    'padding:9px 10px 9px 18px;border-radius:999px;background:rgba(17,17,17,.92);color:#fff;' +
    '-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 8px 30px rgba(0,0,0,.28);' +
    'font:500 13.5px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;letter-spacing:0;text-align:left}' +
    '#albie-bar *{box-sizing:border-box;font:inherit;letter-spacing:inherit}' +
    '#albie-bar .ab-t{opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#albie-bar .ab-t a{color:#fff;text-decoration:underline;text-underline-offset:2px}' +
    '#albie-bar .ab-p{opacity:.65}' +
    '#albie-bar .ab-b{display:inline-flex;align-items:center;height:32px;padding:0 14px;border-radius:999px;' +
    'background:#fff;color:#111;text-decoration:none;white-space:nowrap;font-weight:600}' +
    '#albie-bar .ab-b.ab-o{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.45)}' +
    '#albie-bar .ab-x{all:unset;cursor:pointer;width:28px;height:28px;border-radius:50%;text-align:center;' +
    'line-height:28px;font-size:17px;color:rgba(255,255,255,.7)}' +
    '#albie-bar .ab-x:hover,#albie-bar .ab-x:focus-visible{color:#fff;background:rgba(255,255,255,.12)}' +
    '#albie-bar .ab-btns{display:flex;gap:6px;flex-shrink:0}' +
    '@media (max-width:640px){#albie-bar{gap:8px;padding:8px 8px 8px 14px;font-size:12.5px}' +
    '#albie-bar .ab-p,#albie-bar .ab-long{display:none}#albie-bar .ab-b{padding:0 11px;height:30px}}' +
    '@media print{#albie-bar{display:none}}';

  var subject = encodeURIComponent('Website concept: ' + document.title);
  var buttons = '';
  if (SETTINGS.email) buttons += '<a class="ab-b" data-ab="email" href="mailto:' + SETTINGS.email + '?subject=' + subject + '">Email<span class="ab-long">&nbsp;Albie</span></a>';
  if (SETTINGS.phone) buttons += '<a class="ab-b ab-o" data-ab="call" href="tel:' + SETTINGS.phone.replace(/[^\d+]/g, '') + '">Call</a>';

  function mount() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var bar = document.createElement('aside');
    bar.id = 'albie-bar';
    bar.setAttribute('aria-label', 'About this concept');
    bar.innerHTML =
      '<span class="ab-t">Concept by <a href="' + SETTINGS.portfolio + '" data-ab="portfolio">' + SETTINGS.name + '</a>' +
      '<span class="ab-p"> · yours ' + SETTINGS.price + '</span></span>' +
      (buttons ? '<span class="ab-btns">' + buttons + '</span>' : '') +
      '<button class="ab-x" type="button" aria-label="Hide this bar">&times;</button>';
    document.body.appendChild(bar);
    bar.addEventListener('click', function (e) {
      var a = e.target.closest('[data-ab]');
      if (a) count(a.getAttribute('data-ab'));
      if (e.target.closest('.ab-x')) {
        bar.remove();
        try { sessionStorage.setItem('albie-bar-closed', '1'); } catch (err) {}
      }
    });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
