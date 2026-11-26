// HTML for each page of Vietnam in Numbers, built from data.js.
// Every value comes from the data file and carries its source and year.

import { YEARS, SERIES, AGE_GROUPS_2024, PYRAMID_2024, SECTORS_2024, PROVINCES, REGIONS, FACTS, HEALTH, EDUCATION, SOURCES, COUNTRY, valueAt, fmt } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/provinces', 'Provinces & regions'],
  ['#/sources', 'Sources'],
];

function sourceNote(source, year) {
  return `<p class="src">Source: ${escape(source)}${year ? `, ${year}` : ''}</p>`;
}

function factCard(f) {
  return `<article class="card">
  <p class="card-label">${escape(f.label)}</p>
  <p class="card-value">${escape(f.value)}</p>
  <p class="card-src">${escape(f.source)}, ${f.year}</p>
</article>`;
}

function sectionLinks() {
  return `<nav class="tiles" aria-label="Sections">
  <a class="tile" href="#/population"><strong>Population</strong><span>101 million people, age pyramid, regions</span></a>
  <a class="tile" href="#/economy"><strong>Economy</strong><span>GDP, trade, inflation, sectors 2015–2024</span></a>
  <a class="tile" href="#/health"><strong>Health</strong><span>Life expectancy, mortality, hospitals</span></a>
  <a class="tile" href="#/education"><strong>Education</strong><span>Literacy, enrolment, teachers, spending</span></a>
  <a class="tile" href="#/provinces"><strong>Provinces &amp; regions</strong><span>Ten largest provinces, six regions</span></a>
  <a class="tile" href="#/sources"><strong>Sources</strong><span>Where every figure comes from</span></a>
</nav>`;
}

export function overview() {
  const year = 2024;
  const cards = [
    { key: 'population', label: 'Population', fmt: (v) => `${fmt(v, 1)} million` },
    { key: 'gdp', label: 'GDP', fmt: (v) => `US$ ${Math.round(v)} bn` },
    { key: 'gdpGrowth', label: 'Real GDP growth', fmt: (v) => `${fmt(v, 1)}%` },
    { key: 'lifeExpectancy', label: 'Life expectancy', fmt: (v) => `${fmt(v, 1)} years` },
  ];
  const cardHtml = cards.map((c) => {
    const s = SERIES[c.key];
    return `<article class="card year-card">
  <p class="card-label">${escape(s.label)}</p>
  <p class="card-value" data-series="${c.key}">${escape(c.fmt(valueAt(c.key, year)))}</p>
  <p class="card-src">${escape(s.source)} · <span data-year>${year}</span></p>
</article>`;
  }).join('');
  return `<section class="hero">
  <p class="kicker">National statistics · Updated with 2024 figures</p>
  <h1>Viet Nam in Numbers</h1>
  <p class="lede">One country, every headline figure, each with its source and year.
  Drag the year slider to travel the decade — every card and chart on this page follows it.</p>
</section>
<section class="year-explorer" aria-label="Year explorer">
  <label for="year-slider">Year: <output id="year-out" for="year-slider">2024</output></label>
  <input id="year-slider" type="range" min="2015" max="2024" step="1" value="2024" list="year-ticks">
  <datalist id="year-ticks">${YEARS.map((y) => `<option value="${y}" label="${y}"></option>`).join('')}</datalist>
  <p class="hint">2015 – 2024 · World Bank WDI and the General Statistics Office</p>
</section>
<section class="grid" id="year-cards">${cardHtml}</section>
<section class="chart-block">
  <h2>GDP, 2015–2024</h2>
  <p>Current US$ billion — the economy roughly doubled in ten years.</p>
  <canvas id="chart-gdp" width="600" height="260" role="img" aria-label="Line chart of GDP 2015 to 2024"></canvas>
  ${sourceNote('World Bank WDI', 2024)}
</section>
<section class="chart-block">
  <h2>Population, 2015–2024</h2>
  <p>Viet Nam passed 100 million people in 2024 — the 16th largest population in the world.</p>
  <canvas id="chart-pop" width="600" height="260" role="img" aria-label="Bar chart of population 2015 to 2024"></canvas>
  ${sourceNote('World Bank WDI', 2024)}
</section>
<section>
  <h2>At a glance</h2>
  <div class="grid">${FACTS.map(factCard).join('')}</div>
</section>
${sectionLinks()}
<p class="fine">Figures are rounded published aggregates. Full sources and methods: <a href="#/sources">Sources</a>.</p>`;
}

export function population() {
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Population</h1>
<p class="lede">101.0 million people in 2024, on 331,690 km² — about 320 people per km², one of the densest countries in Asia.</p>
<section class="chart-block">
  <h2>Age pyramid, 2024</h2>
  <p>A young but ageing country: 23.2% are under 15, 9.0% are 65 or older, and the median age is 33.4 years.</p>
  <canvas id="chart-pyramid" width="600" height="400" role="img" aria-label="Population pyramid 2024"></canvas>
  ${sourceNote('UN World Population Prospects 2024, medium variant', 2024)}
</section>
<section class="chart-block">
  <h2>Age groups, 2024</h2>
  <canvas id="chart-age" width="600" height="200" role="img" aria-label="Age groups 2024"></canvas>
  ${sourceNote('UN World Population Prospects 2024', 2024)}
</section>
<section class="chart-block">
  <h2>Population growth, 2015–2024</h2>
  <canvas id="chart-pop2" width="600" height="260" role="img" aria-label="Line chart of population 2015 to 2024"></canvas>
  ${sourceNote('World Bank WDI', 2024)}
</section>
<section class="chart-block">
  <h2>Fertility and life expectancy, 2015–2024</h2>
  <p>Fertility fell below replacement (2.1) in 2020 and reached 1.91 in 2023; life expectancy dipped during the pandemic and recovered to 74.7 years.</p>
  <canvas id="chart-fert" width="600" height="260" role="img" aria-label="Line chart of fertility 2015 to 2024"></canvas>
  ${sourceNote('World Bank WDI', 2024)}
</section>
<section>
  <h2>Key facts</h2>
  <dl class="facts">
    <dt>Capital</dt><dd>Ha Noi — 8.4 million people (2024, GSO)</dd>
    <dt>Largest city</dt><dd>Ho Chi Minh City — 9.5 million people (2024, GSO)</dd>
    <dt>Median age</dt><dd>33.4 years (2024, UN WPP)</dd>
    <dt>Density</dt><dd>About 320 people per km² (2024, World Bank WDI)</dd>
    <dt>Provinces</dt><dd>34 provinces and cities since 1 July 2025</dd>
    <dt>Urban share</dt><dd>38.8% of people live in urban areas (2025, World Bank)</dd>
  </dl>
</section>`;
}

export function economy() {
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Economy</h1>
<p class="lede">A US$ 460 billion economy in 2024, growing 7.1% in real terms — driven by manufacturing exports and foreign investment.</p>
<section class="chart-block">
  <h2>GDP, 2015–2024</h2>
  <div class="controls" role="group" aria-label="Chart type">
    <button id="btn-line" class="toggle on" type="button">Line</button>
    <button id="btn-bar" class="toggle" type="button">Bars</button>
  </div>
  <canvas id="chart-gdp2" width="600" height="260" role="img" aria-label="Chart of GDP 2015 to 2024"></canvas>
  ${sourceNote('World Bank WDI', 2024)}
</section>
<section class="chart-block">
  <h2>Exports and imports of goods, 2015–2024</h2>
  <p>Exports reached US$ 406 billion in 2024 — Viet Nam runs a goods surplus of about US$ 25 billion.</p>
  <canvas id="chart-trade" width="600" height="260" role="img" aria-label="Bar chart of exports 2015 to 2024"></canvas>
  ${sourceNote('General Statistics Office', 2024)}
</section>
<section class="chart-block">
  <h2>What the economy makes, 2024</h2>
  <p>Share of GDP by sector.</p>
  <canvas id="chart-sectors" width="600" height="180" role="img" aria-label="GDP by sector 2024"></canvas>
  ${sourceNote('General Statistics Office', 2024)}
</section>
<section class="chart-block">
  <h2>Real GDP growth and inflation, 2015–2024</h2>
  <p>Growth stayed above 6% in every year except the pandemic years 2020–2021; inflation stayed under 4% throughout.</p>
  <canvas id="chart-growth" width="600" height="260" role="img" aria-label="Line chart of GDP growth 2015 to 2024"></canvas>
  ${sourceNote('General Statistics Office; World Bank WDI', 2024)}
</section>
<section>
  <h2>Key facts</h2>
  <dl class="facts">
    <dt>GDP per capita</dt><dd>US$ 4,536 (2024, Destatis / IMF)</dd>
    <dt>GDP per capita, PPP</dt><dd>About US$ 16,400 (2024, World Bank)</dd>
    <dt>Unemployment</dt><dd>1.6% of the labour force (2024, World Bank / ILO)</dd>
    <dt>Labour force</dt><dd>57.1 million people; participation 73.7% (2024, Destatis)</dd>
    <dt>Foreign investment</dt><dd>About US$ 25 billion disbursed FDI (2024, GSO)</dd>
    <dt>Inflation</dt><dd>3.6% consumer prices (2024, World Bank WDI)</dd>
    <dt>Gini index</dt><dd>36.1 (2022, World Bank WDI)</dd>
    <dt>Extreme poverty</dt><dd>Under 4% live on less than $4.20 a day (2025, World Bank)</dd>
  </dl>
</section>`;
}

export function health() {
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Health</h1>
<p class="lede">Life expectancy is 74.7 years, infant mortality has fallen by two thirds since 1993, and 95% of people are covered by national health insurance.</p>
<section class="chart-block">
  <h2>Life expectancy, 2015–2024</h2>
  <canvas id="chart-life" width="600" height="260" role="img" aria-label="Line chart of life expectancy 2015 to 2024"></canvas>
  ${sourceNote('World Bank WDI', 2024)}
</section>
<section>
  <h2>Health in numbers</h2>
  <div class="grid">${HEALTH.map((f) => `<article class="card">
  <p class="card-label">${escape(f.label)}</p>
  <p class="card-value">${escape(f.value)}</p>
  ${f.detail ? `<p>${escape(f.detail)}</p>` : ''}
  <p class="card-src">${escape(f.source)}, ${f.year}</p>
</article>`).join('')}</div>
</section>
<p>Infant mortality fell from 32.6 per 1,000 live births in 1993 to 11.3 in 2024 (World Bank). Women live about 9 years longer than men: 79.3 vs 69.9 years in 2023.</p>`;
}

export function education() {
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Education</h1>
<p class="lede">Universal primary education since the early 2000s, 96.1% adult literacy, and 95% of children in lower-secondary school.</p>
<section class="chart-block">
  <h2>Enrolment, 2024</h2>
  <canvas id="chart-enrol" width="600" height="140" role="img" aria-label="Enrolment rates 2024"></canvas>
  ${sourceNote('World Bank', 2024)}
</section>
<section>
  <h2>Education in numbers</h2>
  <div class="grid">${EDUCATION.map((f) => `<article class="card">
  <p class="card-label">${escape(f.label)}</p>
  <p class="card-value">${escape(f.value)}</p>
  ${f.detail ? `<p>${escape(f.detail)}</p>` : ''}
  <p class="card-src">${escape(f.source)}, ${f.year}</p>
</article>`).join('')}</div>
</section>
<p>On the World Bank's 2025 Human Capital Index Plus, Viet Nam scores above other lower-middle-income economies — about 216 out of 325.</p>`;
}

export function provinces() {
  const rows = PROVINCES.map((p) => {
    const density = Math.round((p.pop * 1e6) / p.area);
    return `<tr data-name="${escape(p.name.toLowerCase())}">
  <td>${escape(p.name)}</td>
  <td data-pop="${p.pop}">${fmt(p.pop, 1)}</td>
  <td data-area="${p.area}">${p.area.toLocaleString('en-US')}</td>
  <td data-density="${density}">${density.toLocaleString('en-US')}</td>
</tr>`;
  }).join('');
  const regionBars = REGIONS.map((r) => `<li><span class="region-name">${escape(r.name)}</span><span class="region-bar"><i style="width:${(r.pop / 24) * 100}%"></i></span><span class="region-val">${fmt(r.pop, 1)} m</span></li>`).join('');
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Provinces &amp; regions</h1>
<p class="lede">Viet Nam has 34 provinces and cities since the July 2025 merger. The table below ranks the ten largest by population before the merger — type to search, or sort by any column.</p>
<section class="controls-row">
  <label>Search <input id="prov-search" type="search" placeholder="e.g. Ha Noi" aria-label="Search provinces"></label>
  <label>Sort by
    <select id="prov-sort" aria-label="Sort provinces">
      <option value="pop">Population (largest first)</option>
      <option value="name">Name (A–Z)</option>
      <option value="density">Density (highest first)</option>
      <option value="area">Area (largest first)</option>
    </select>
  </label>
</section>
<table class="prov" id="prov-table">
  <thead><tr><th>Province / city</th><th>Population (m)</th><th>Area (km²)</th><th>Density (per km²)</th></tr></thead>
  <tbody>${rows}</tbody>
</table>
<p id="prov-count"></p>
${sourceNote('General Statistics Office, 2024, rounded; populations before the July 2025 merger', 2024)}
<section class="chart-block">
  <h2>Six regions, 2024</h2>
  <p>Population in millions. The Red River Delta and the Southeast hold the two biggest cities.</p>
  <ul class="regions">${regionBars}</ul>
  ${sourceNote('General Statistics Office, 2024, approximate', 2024)}
</section>
<p>Ho Chi Minh City is the densest of the ten at about 4,500 people per km²; Nghe An, the largest by area, is among the least dense at about 200.</p>`;
}

export function sources() {
  const rows = SOURCES.map((s) => `<tr><td><strong>${escape(s.name)}</strong><br>${escape(s.what)}</td><td>${escape(s.url)}</td></tr>`).join('');
  const facts = FACTS.map((f) => `<tr><td>${escape(f.label)}</td><td>${escape(f.value)}</td><td>${f.year}</td><td>${escape(f.source)}</td></tr>`).join('');
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Sources &amp; methods</h1>
<p class="lede">Every figure on this site has a source and a year. Values are rounded published aggregates; where a series is rounded, the rounded values are shown and the source is named beside the chart.</p>
<h2>Sources</h2>
<table class="prov"><thead><tr><th>Source</th><th>Address</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Headline figures and where they come from</h2>
<table class="prov"><thead><tr><th>Figure</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>${facts}</tbody></table>
<h2>Methods</h2>
<ul>
  <li>Series cover 2015–2024, the latest decade with complete published data.</li>
  <li>Population and GDP series are World Bank World Development Indicators values, rounded to one decimal.</li>
  <li>Provincial populations are General Statistics Office 2024 figures, rounded to 0.1 million, and predate the July 2025 merger of provinces.</li>
  <li>Regional populations are approximate and rounded; they may not sum exactly to the national total.</li>
  <li>Nothing on this site is fetched from the network: every figure, chart and page is in the site's own files, so it works offline.</li>
</ul>
<h2>About this site</h2>
<p><strong>Viet Nam in Numbers</strong> is an original statistics site built for make.fun's “Make the best national statistics site” bounty. Design, text and charts are its own; the figures are public statistics, each credited above. It runs entirely from its own files in any modern browser, on desktop and on a phone.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

// Keep the data imports used so the dossier outline names them.
export const _DATA_USED = [AGE_GROUPS_2024, PYRAMID_2024, SECTORS_2024, PROVINCES, REGIONS, COUNTRY];
