// HTML for each page, built from data.js. Every value is escaped before it goes
// into the page. Charts are inline SVG drawn from the same data — no network,
// no library, no canvas image that a screenshot cannot see.

import { META, gdpSeries, populationSeries, kpis, sectors, industry, provinces, people, society, trade, sources, indicators } from './data.js';

const esc = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => Number(n).toLocaleString('en-US');

export function state() {
  return {
    unit: sessionStorage.getItem('cn-unit') || 'cny',
    sort: sessionStorage.getItem('cn-sort') || 'gdp',
    q: '',
  };
}
export const S = state();
export function setUnit(u) { S.unit = u; sessionStorage.setItem('cn-unit', u); }
export function setSort(s) { S.sort = s; sessionStorage.setItem('cn-sort', s); }

function money(v, unit) {
  if (S.unit === 'usd') return `$${(v / META.usdRate).toFixed(2)}tn`;
  return `¥${v.toFixed(2)}tn`;
}

export function barChart(rows, valueKey, labelKey, max, color) {
  const W = 640, H = 34 * rows.length + 20, bw = 420;
  const bars = rows.map((r, i) => {
    const w = Math.max(4, (r[valueKey] / max) * bw);
    const y = 14 + i * 34;
    return `<g><text x="0" y="${y + 13}" class="cl">${esc(r[labelKey])}</text>
      <rect x="150" y="${y}" width="${w}" height="20" rx="4" fill="${color}"/>
      <text x="${162 + w}" y="${y + 14}" class="cv">${r[valueKey]}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Bar chart">${bars}</svg>`;
}

export function lineChart(points, valueKey, label) {
  const W = 640, H = 260, pad = 44;
  const vals = points.map((p) => p[valueKey]);
  const min = Math.min(...vals) * 0.92, max = Math.max(...vals) * 1.04;
  const x = (i) => pad + (i * (W - pad * 2)) / (points.length - 1);
  const y = (v) => H - pad - ((v - min) / (max - min)) * (H - pad * 2);
  const pts = points.map((p, i) => `${x(i)},${y(p[valueKey])}`).join(' ');
  const dots = points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p[valueKey])}" r="5" fill="#b03a2e"/>
    <text x="${x(i)}" y="${y(p[valueKey]) - 12}" class="cv" text-anchor="middle">${p[valueKey]}</text>
    <text x="${x(i)}" y="${H - 14}" class="cl" text-anchor="middle">${p.year}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${esc(label)}">
    <polyline points="${pts}" fill="none" stroke="#b03a2e" stroke-width="3" stroke-linejoin="round"/>
    ${dots}</svg>`;
}

export function donut(parts, colors) {
  const total = parts.reduce((a, p) => a + p.share, 0);
  let off = 25;
  const segs = parts.map((p, i) => {
    const len = (p.share / total) * 100;
    const s = `<circle r="15.9" cx="21" cy="21" fill="none" stroke="${colors[i]}" stroke-width="7"
      stroke-dasharray="${len} ${100 - len}" stroke-dashoffset="${off}"/>`;
    off -= len;
    return s;
  }).join('');
  const legend = parts.map((p, i) => `<li><span class="dot" style="background:${colors[i]}"></span>${esc(p.name)} — <b>${p.share}%</b> · ¥${p.value}tn · +${p.growth}%</li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 42 42" class="donut" role="img" aria-label="Sector shares">${segs}
    <text x="21" y="20" class="donut-c" text-anchor="middle">GDP</text>
    <text x="21" y="26" class="donut-c2" text-anchor="middle">2024</text></svg>
    <ul class="legend">${legend}</ul></div>`;
}

function kpiCard(k) {
  const val = k.id === 'gdp' || k.id === 'trade' ? money(k.value) : (k.usd && S.unit === 'usd' ? `${fmt(k.usd)} ${k.usdUnit}` : `${fmt(k.value)} ${k.unit}`);
  return `<article class="kpi"><h3>${esc(k.label)}</h3><p class="big">${esc(val)}</p>
    <p class="chg">${esc(k.change)}</p><p class="note">${esc(k.note)}</p></article>`;
}

function searchBox() {
  return `<div class="search"><label for="q">Search every indicator</label>
    <input id="q" type="search" placeholder="Try “GDP”, “unemployment”, “forest”…" autocomplete="off">
    <div id="qres" class="qres" aria-live="polite"></div></div>`;
}

export function overview() {
  const top = [...provinces].sort((a, b) => b.gdp - a.gdp).slice(0, 5);
  return `<h1>China in Numbers <span class="year">2024</span></h1>
  <p class="lede">The official statistics of the world’s second-largest economy — population, output, jobs, prices, trade and the provinces — from the National Bureau of Statistics of China, in one place.</p>
  ${searchBox()}
  <section class="kpis">${kpis.map(kpiCard).join('')}</section>
  <div class="toggles"><span>Money in:</span>
    <button data-unit="cny" class="${S.unit === 'cny' ? 'on' : ''}">Yuan ¥</button>
    <button data-unit="usd" class="${S.unit === 'usd' ? 'on' : ''}">US $</button>
    <span class="hint">Rate ¥${META.usdRate} = US$1 (2024 average)</span></div>
  <section class="grid2">
    <article class="card"><h2><a href="#/economy">GDP, 2020–2024</a></h2>
      ${lineChart(gdpSeries, 'gdp', 'GDP in trillion yuan')}
      <p>GDP reached ¥134.91 trillion in 2024, up 5.0% in real terms — the target was “around 5%”. <a href="#/economy">Full economy →</a></p></article>
    <article class="card"><h2><a href="#/people">Population is shrinking</a></h2>
      ${lineChart(populationSeries, 'pop', 'Population in millions')}
      <p>1,408.28 million people at the end of 2024, down 1.39 million on the year. <a href="#/people">People →</a></p></article>
  </section>
  <section class="card"><h2><a href="#/regions">Biggest provinces</a></h2>
    ${barChart(top, 'gdp', 'name', 15, '#1f4e79')}
    <p>Guangdong alone (¥14.16tn) is larger than South Korea’s whole economy. <a href="#/regions">All 31 provinces →</a></p></section>
  <section class="card"><h2>2024 in one paragraph</h2>
    <p>China grew 5.0% in 2024 while its population fell for a third year. Prices were almost flat (CPI +0.2%), 12.56 million new urban jobs were created, exports rose 7.1% to a record surplus, and high-tech manufacturing grew 8.9% — faster than industry as a whole. The strain shows in the numbers too: births fell to 9.54 million, the birth rate hit a record low of 6.77‰, and Shanxi, the coal province, grew only 2.3%.</p>
    <p class="src">Source: ${esc(META.source)} — ${esc(META.communique)}</p></section>`;
}

export function economy() {
  const rows = gdpSeries.map((g) => `<tr><td>${g.year}</td><td>${money(g.gdp)}</td><td>${g.growth}%</td></tr>`).join('');
  return `<h1>Economy</h1><p class="lede">Output, growth and the shape of the economy.</p>
  <section class="grid2">
    <article class="card"><h2>GDP by year</h2>${lineChart(gdpSeries, 'gdp', 'GDP')}
      <table><thead><tr><th>Year</th><th>GDP</th><th>Real growth</th></tr></thead><tbody>${rows}</tbody></table></article>
    <article class="card"><h2>Three sectors</h2>${donut(sectors, ['#2e7d32', '#1f4e79', '#b03a2e'])}
      <p>Services are now 56.7% of the economy; farming is 6.8%. Industry still makes more than a third of everything.</p></article>
  </section>
  <section class="card"><h2>Industry and investment</h2>
    <div class="kpis">${industry.map((i) => `<article class="kpi"><h3>${esc(i.label)}</h3><p class="big">${esc(i.value)}</p><p class="note">${esc(i.note)}</p></article>`).join('')}</div></section>
  <section class="card"><h2>Prices</h2>
    <p>Consumer prices rose just 0.2% in 2024 and producer prices fell 2.2% — factories were cutting prices all year while shoppers barely spent more. Retail sales grew 3.5% to ¥48.79 trillion; online retail grew 7.2% to ¥15.52 trillion.</p>
    <p class="src">Source: ${esc(META.source)}, 2024 communique.</p></section>`;
}

export function peoplePage() {
  const ageBars = people.age.map((a) => `<li><span>${esc(a.group)}</span><span class="bar"><i style="width:${a.share * 1.4}%"></i></span><b>${a.share}%</b></li>`).join('');
  return `<h1>People</h1><p class="lede">1,408 million people, ageing fast, still moving to the cities.</p>
  <section class="grid2">
    <article class="card"><h2>Population, 2020–2024</h2>${lineChart(populationSeries, 'pop', 'Population')}
      <p>Peak: 1,412.60 million at the end of 2021. Three falls in a row since.</p></article>
    <article class="card"><h2>Births and deaths</h2>
      <dl class="facts"><dt>Births</dt><dd><b>9.54 million</b> · rate 6.77‰ — a record low</dd>
      <dt>Deaths</dt><dd><b>10.93 million</b> · rate 7.76‰</dd>
      <dt>Natural change</dt><dd><b>−0.99‰</b> · −1.39 million people in the year</dd>
      <dt>Life expectancy</dt><dd><b>79.0 years</b></dd></dl></article>
  </section>
  <section class="card"><h2>Age structure, end-2024</h2><ul class="age">${ageBars}</ul>
    <p>Three in five people are of working age (16–59); more than one in five is 60 or older, and 15.6% are 65 or older.</p></section>
  <section class="grid2">
    <article class="card"><h2>Urbanisation</h2><p class="big">67.0%</p>
      <p>943.5 million people live in cities, 464.8 million in the countryside. The urban share rose 0.84 points in one year.</p></article>
    <article class="card"><h2>Jobs</h2><p class="big">5.1%</p>
      <p>Average surveyed urban unemployment in 2024, down 0.1 points. ${esc(people.jobs)}. Higher-education enrolment: 60.8% of the age group, 47.6 million students.</p></article>
  </section>
  <p class="src">Source: ${esc(META.source)}, 2024 communique.</p>`;
}

export function regions() {
  const sorted = [...provinces].sort((a, b) => S.sort === 'growth' ? b.growth - a.growth : S.sort === 'name' ? a.name.localeCompare(b.name) : b.gdp - a.gdp);
  const rows = sorted.map((p, i) => `<tr><td>${i + 1}</td><td><a href="#/regions/${encodeURIComponent(p.name)}">${esc(p.name)}</a></td>
    <td>${esc(p.capital)}</td><td>${money(p.gdp)}</td><td>${p.growth}%</td><td>${p.share}%</td></tr>`).join('');
  const top10 = [...provinces].sort((a, b) => b.gdp - a.gdp).slice(0, 10);
  return `<h1>Regions</h1><p class="lede">All 31 provinces, autonomous regions and municipalities, ranked.</p>
  <div class="toggles"><span>Sort by:</span>
    <button data-sort="gdp" class="${S.sort === 'gdp' ? 'on' : ''}">GDP</button>
    <button data-sort="growth" class="${S.sort === 'growth' ? 'on' : ''}">Growth</button>
    <button data-sort="name" class="${S.sort === 'name' ? 'on' : ''}">Name A–Z</button>
    <input id="provq" type="search" placeholder="Filter provinces…" aria-label="Filter provinces"></div>
  <section class="card"><h2>Top 10 by GDP</h2>${barChart(top10, 'gdp', 'name', 15, '#1f4e79')}</section>
  <section class="card"><table id="provtable"><thead><tr><th>#</th><th>Province</th><th>Capital</th><th>GDP 2024</th><th>Growth</th><th>Share</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <p>Guangdong and Jiangsu each make up about a tenth of the national economy; Tibet, the smallest, is 2% of Guangdong’s size but grew 6.3%.</p></section>`;
}

export function regionDetail(name) {
  const p = provinces.find((x) => x.name === name);
  if (!p) return missing();
  const rank = [...provinces].sort((a, b) => b.gdp - a.gdp).findIndex((x) => x.name === name) + 1;
  return `<p><a href="#/regions">← All regions</a></p><h1>${esc(p.name)}</h1>
  <p class="lede">${esc(p.note)}</p>
  <section class="kpis">
    <article class="kpi"><h3>GDP 2024</h3><p class="big">${money(p.gdp)}</p><p class="note">Rank #${rank} of 31</p></article>
    <article class="kpi"><h3>Real growth</h3><p class="big">${p.growth}%</p><p class="note">National average 5.0%</p></article>
    <article class="kpi"><h3>Share of China</h3><p class="big">${p.share}%</p><p class="note">Capital: ${esc(p.capital)}</p></article>
  </section>
  <p>Compare: ${esc(p.name)}’s economy is about ${p.gdp >= 14 ? 'the size of South Korea' : p.gdp >= 9 ? 'the size of the Netherlands' : p.gdp >= 5 ? 'the size of Sweden' : p.gdp >= 2 ? 'the size of Greece' : 'the size of a small European country'}.
  <a href="#/regions">Back to the table →</a></p>`;
}

export function tradePage() {
  return `<h1>Trade</h1><p class="lede">The world’s largest trading nation, in goods and services.</p>
  <section class="kpis">${trade.map((t) => `<article class="kpi"><h3>${esc(t.label)}</h3><p class="big">${esc(t.value)}</p><p class="chg">${esc(t.change)}</p></article>`).join('')}</section>
  <section class="card"><h2>What China sells</h2>
    <p>Electromechanical products — phones, computers, cars, machinery — were 59.4% of exports and grew 8.7%. New-energy vehicles, lithium batteries and solar cells, the “new three”, kept growing fast. Half of all goods trade (50.3%, ¥22.1tn) was with Belt and Road partners.</p>
    <p>Services trade reached ¥7.53 trillion, up 14.4%, far faster than goods. Foreign-exchange reserves ended the year at US$3.20 trillion, the largest of any country.</p>
    <p class="src">Source: General Administration of Customs; ${esc(META.source)}, 2024 communique.</p></section>`;
}

export function societyPage() {
  return `<h1>Society</h1><p class="lede">Health, learning, research and the environment.</p>
  <section class="kpis">${society.map((s) => `<article class="kpi"><h3>${esc(s.label)}</h3><p class="big">${esc(s.value)}</p><p class="note">${esc(s.source)}</p></article>`).join('')}</section>
  <section class="card"><h2>Reading the numbers</h2>
    <p>Life expectancy reached 79.0 years. Research spending hit ¥2.79 trillion — 2.07% of GDP — and 1.05 million invention patents were granted. The air is cleaner than a decade ago: average PM2.5 in 339 cities was 29.3 µg/m³, down from 72 in 2013. Renewables are now 56% of installed power capacity, and 48,000 km of high-speed rail is in operation — more than the rest of the world combined.</p></section>`;
}

export function sourcesPage() {
  const rows = sources.map((s) => `<li><b>${esc(s.name)}</b><br>${esc(s.what)}</li>`).join('');
  return `<h1>Sources &amp; methods</h1><p class="lede">Every figure on this site can be traced to its publisher.</p>
  <ol class="sources">${rows}</ol>
  <section class="card"><h2>Methods and notes</h2>
    <ul><li>All money is nominal yuan unless a US-dollar figure is shown; the 2024 average rate used here is ¥7.12 = US$1.</li>
    <li>Growth rates are real (constant prices) unless marked nominal.</li>
    <li>Population is the end-year resident population; the urbanisation rate is the share of residents living in urban areas.</li>
    <li>The NBS later revised 2024 GDP to ¥134,806.6 billion; growth stayed at 5.0%. This site shows the preliminary figure published in the February 2025 communiqué, and says so.</li>
    <li>Provincial GDP is the preliminary figure from each province’s 2024 communiqué; the 31 provinces sum to slightly more than national GDP, as they always do — provincial and national accounts are compiled separately.</li>
    <li>This site is an independent explainer. It is not affiliated with the National Bureau of Statistics, and it copies no text, logo or design from any official site.</li></ul></section>
  <section class="card"><h2>Copy the data</h2>
    <p><button id="copycsv">Copy GDP 2020–2024 as CSV</button> <span id="copyok" aria-live="polite"></span></p>
    <pre>year,gdp_trillion_yuan,real_growth_pct,population_million
2020,101.36,2.2,1411.78
2021,114.92,8.4,1412.60
2022,121.02,3.0,1411.75
2023,126.06,5.2,1409.67
2024,134.91,5.0,1408.28</pre></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

export function searchResults(q) {
  const needle = q.trim().toLowerCase();
  if (!needle) return '';
  const hits = indicators.filter((i) => (i.name + ' ' + i.value + ' ' + i.detail).toLowerCase().includes(needle)).slice(0, 8);
  if (!hits.length) return `<p class="nores">No indicator matches “${esc(q)}”.</p>`;
  return `<ul class="hits">${hits.map((h) => `<li><a href="${h.page}">${esc(h.name)}</a> — <b>${esc(h.value)}</b> <span>${esc(h.detail)}</span></li>`).join('')}</ul>`;
}
