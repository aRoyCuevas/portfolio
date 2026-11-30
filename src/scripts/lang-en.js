(function () {
  var KEY = 'pf-lang';
  var ANCHORS = /^#(projects|story|now|experience|contact)$/;
  var store = null;
  try { store = window.localStorage; } catch (e) {}
  var params = new URLSearchParams(location.search);
  if (params.get('lang') === 'en') {
    try { if (store) store.setItem(KEY, 'en'); } catch (e) {}
    params.delete('lang');
    var rest = params.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    return;
  }
  if (document.referrer.indexOf(location.origin + '/portfolio/') === 0) return;
  var saved = null;
  try { saved = store ? store.getItem(KEY) : null; } catch (e) {}
  if (saved !== 'en' && saved !== 'es') saved = null;
  if (saved === 'en') return;
  var first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  if (saved === 'es' || (!saved && /^es(-|$)/i.test(first))) {
    var target = /\/projects\/(index\.html)?$/.test(location.pathname) ? '/portfolio/es/projects/' : '/portfolio/es/';
    try { sessionStorage.setItem('pf-nav0', String(performance.timeOrigin)); } catch (e) {}
    location.replace(target + (ANCHORS.test(location.hash) ? location.hash : ''));
  }
})();
