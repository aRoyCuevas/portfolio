(function () {
  var params = new URLSearchParams(location.search);
  if (params.get('lang') !== 'es') return;
  try { localStorage.setItem('pf-lang', 'es'); } catch (e) {}
  params.delete('lang');
  var rest = params.toString();
  history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
})();
