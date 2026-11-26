// Viet Nam in Numbers: hash router, chart drawing and working controls.
//
//   #/                overview (year explorer + GDP + population)
//   #/population      age pyramid, age groups, trends
//   #/economy         GDP (line/bars toggle), trade, sectors, growth
//   #/health          life expectancy + health facts
//   #/education       enrolment + education facts
//   #/provinces       searchable, sortable province table + regions
//   #/sources         every figure with its source and year
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { YEARS, SERIES, AGE_GROUPS_2024, PYRAMID_2024, SECTORS_2024, PROVINCES, REGIONS, valueAt, fmt } from './data.js';
import { drawLine, drawBars, drawHbars, drawPyramid } from './charts.js';
import { NAV, overview, population, economy, health, education, provinces, sources, missing } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

function navHtml(active) {
  return NAV.map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page" class="on"' : ''}>${label}</a>`).join('');
}

function drawCharts(route) {
  if (route === '#/') {
    drawLine(document.getElementById('chart-gdp'), YEARS, SERIES.gdp.values, { color: '#d42b1e' });
    drawBars(document.getElementById('chart-pop'), YEARS, SERIES.population.values, { color: '#0e7c6b' });
  } else if (route === '#/population') {
    drawPyramid(document.getElementById('chart-pyramid'), PYRAMID_2024);
    drawHbars(document.getElementById('chart-age'), AGE_GROUPS_2024.map((g) => ({ label: g.group, value: g.share })));
    drawLine(document.getElementById('chart-pop2'), YEARS, SERIES.population.values, { color: '#0e7c6b' });
    drawLine(document.getElementById('chart-fert'), YEARS, SERIES.fertility.values, { color: '#2563eb', min: 1.5 });
  } else if (route === '#/economy') {
    drawLine(document.getElementById('chart-gdp2'), YEARS, SERIES.gdp.values, { color: '#d42b1e' });
    drawBars(document.getElementById('chart-trade'), YEARS, SERIES.exports.values, { color: '#0e7c6b' });
    drawHbars(document.getElementById('chart-sectors'), SECTORS_2024.map((s) => ({ label: s.sector, value: s.share })), { labelWidth: 240 });
    drawLine(document.getElementById('chart-growth'), YEARS, SERIES.gdpGrowth.values, { color: '#e8a100', fill: 'rgba(232, 161, 0, 0.12)', min: 0 });
  } else if (route === '#/health') {
    drawLine(document.getElementById('chart-life'), YEARS, SERIES.lifeExpectancy.values, { color: '#0e7c6b', fill: 'rgba(14, 124, 107, 0.10)', min: 70 });
  } else if (route === '#/education') {
    drawHbars(document.getElementById('chart-enrol'), [
      { label: 'Lower secondary (net)', value: 95 },
      { label: 'Upper secondary (net)', value: 79 },
    ]);
  }
}

function wireOverview() {
  const slider = document.getElementById('year-slider');
  const out = document.getElementById('year-out');
  if (!slider) return;
  const formatters = {
    population: (v) => `${fmt(v, 1)} million`,
    gdp: (v) => `US$ ${Math.round(v)} bn`,
    gdpGrowth: (v) => `${fmt(v, 1)}%`,
    lifeExpectancy: (v) => `${fmt(v, 1)} years`,
  };
  slider.addEventListener('input', () => {
    const year = Number(slider.value);
    out.textContent = String(year);
    document.querySelectorAll('[data-series]').forEach((el) => {
      const key = el.getAttribute('data-series');
      el.textContent = formatters[key](valueAt(key, year));
    });
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(year); });
  });
}

function wireEconomy() {
  const btnLine = document.getElementById('btn-line');
  const btnBar = document.getElementById('btn-bar');
  const canvas = document.getElementById('chart-gdp2');
  if (!btnLine || !canvas) return;
  const show = (kind) => {
    btnLine.classList.toggle('on', kind === 'line');
    btnBar.classList.toggle('on', kind === 'bar');
    if (kind === 'line') drawLine(canvas, YEARS, SERIES.gdp.values, { color: '#d42b1e' });
    else drawBars(canvas, YEARS, SERIES.gdp.values, { color: '#d42b1e' });
  };
  btnLine.addEventListener('click', () => show('line'));
  btnBar.addEventListener('click', () => show('bar'));
}

function wireProvinces() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const tbody = document.querySelector('#prov-table tbody');
  const count = document.getElementById('prov-count');
  if (!search || !tbody) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const mode = sort.value;
    const rows = [...tbody.querySelectorAll('tr')];
    rows.sort((a, b) => {
      if (mode === 'name') return a.dataset.name.localeCompare(b.dataset.name);
      const key = mode === 'pop' ? 'pop' : mode === 'density' ? 'density' : 'area';
      return Number(b.querySelector(`[data-${key}]`).dataset[key]) - Number(a.querySelector(`[data-${key}]`).dataset[key]);
    });
    let shown = 0;
    rows.forEach((r) => {
      const hit = !q || r.dataset.name.includes(q);
      r.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
      tbody.appendChild(r);
    });
    count.textContent = shown === rows.length
      ? `Showing all ${rows.length} provinces.`
      : `Showing ${shown} of ${rows.length} provinces matching “${search.value.trim()}”.`;
  };
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
  apply();
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = NAV.some(([href]) => href === hash) ? hash : '#/missing';
  nav.innerHTML = navHtml(route === '#/missing' ? '' : route);
  const pages = {
    '#/': overview, '#/population': population, '#/economy': economy,
    '#/health': health, '#/education': education, '#/provinces': provinces, '#/sources': sources,
  };
  const titles = {
    '#/': 'Viet Nam in Numbers', '#/population': 'Population', '#/economy': 'Economy',
    '#/health': 'Health', '#/education': 'Education', '#/provinces': 'Provinces & regions',
    '#/sources': 'Sources & methods',
  };
  document.title = `${titles[route] || 'Not found'} | Viet Nam in Numbers`;
  app.innerHTML = (pages[route] || missing)();
  drawCharts(route);
  wireOverview();
  wireEconomy();
  wireProvinces();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
