// China in Numbers — hash routes. window.__shotReady is false while a page
// renders and true once it is on screen, so a screenshot script knows when to
// capture.
//
//   #/                 overview
//   #/economy          economy
//   #/people           people
//   #/regions          regions (table + top 10)
//   #/regions/<name>   one province
//   #/trade            trade
//   #/society          society
//   #/sources          sources & methods

import { overview, economy, peoplePage, regions, regionDetail, tradePage, societyPage, sourcesPage, missing, searchResults, S, setUnit, setSort } from './views.js';

const app = document.getElementById('app');

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  let html, title;
  if (parts[0] === '' || parts[0] === undefined) { html = overview(); title = 'China in Numbers — 2024'; }
  else if (parts[0] === 'economy') { html = economy(); title = 'Economy | China in Numbers'; }
  else if (parts[0] === 'people') { html = peoplePage(); title = 'People | China in Numbers'; }
  else if (parts[0] === 'regions' && parts[1]) { html = regionDetail(decodeURIComponent(parts[1])); title = `${decodeURIComponent(parts[1])} | China in Numbers`; }
  else if (parts[0] === 'regions') { html = regions(); title = 'Regions | China in Numbers'; }
  else if (parts[0] === 'trade') { html = tradePage(); title = 'Trade | China in Numbers'; }
  else if (parts[0] === 'society') { html = societyPage(); title = 'Society | China in Numbers'; }
  else if (parts[0] === 'sources') { html = sourcesPage(); title = 'Sources & methods | China in Numbers'; }
  else { html = missing(); title = 'Not found | China in Numbers'; }
  document.title = title;
  app.innerHTML = html;

  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === hash || (href === '#/' && hash === '#/') || (href !== '#/' && hash.startsWith(href)));
  });

  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => { document.getElementById('qres').innerHTML = searchResults(q.value); });
  }
  document.querySelectorAll('[data-unit]').forEach((b) => b.addEventListener('click', () => { setUnit(b.dataset.unit); render(); }));
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => { setSort(b.dataset.sort); render(); }));
  const pq = document.getElementById('provq');
  if (pq) {
    pq.addEventListener('input', () => {
      const needle = pq.value.trim().toLowerCase();
      document.querySelectorAll('#provtable tbody tr').forEach((tr) => {
        tr.style.display = tr.textContent.toLowerCase().includes(needle) ? '' : 'none';
      });
    });
  }
  const copy = document.getElementById('copycsv');
  if (copy) {
    copy.addEventListener('click', async () => {
      const csv = `year,gdp_trillion_yuan,real_growth_pct,population_million\n2020,101.36,2.2,1411.78\n2021,114.92,8.4,1412.60\n2022,121.02,3.0,1411.75\n2023,126.06,5.2,1409.67\n2024,134.91,5.0,1408.28`;
      try { await navigator.clipboard.writeText(csv); document.getElementById('copyok').textContent = 'Copied.'; }
      catch { document.getElementById('copyok').textContent = 'Copy failed — select the table below instead.'; }
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
