/* Mantém a origem da campanha ao escolher ou trocar de unidade. */
(() => {
  'use strict';
  const query = new URLSearchParams(location.search);
  const attribution = new URLSearchParams();
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(key => {
    const value = query.get(key);
    if (value) attribution.set(key, value.replace(/[<>\n\r\x00-\x1F]/g, '').slice(0, 100));
  });
  if (!attribution.size) return;
  document.querySelectorAll('a[href="/"], a[href="/caji/"], a[href="/simoes-filho/"]').forEach(link => {
    link.href = link.getAttribute('href') + '?' + attribution.toString();
  });
})();
