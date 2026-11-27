// Arunika — router and control wiring. Hash routes only, no network:
// every page is rendered from the data in data.js. Controls re-render
// real content: metric toggles swap charts, the year selector rebuilds
// the data table, the province search/sort/filter rebuilds the table,
// and the CSV button downloads the full 2015–2024 series.

import { YEARS, SERIES } from './data.js';
import { regionState, provinceTableHtml, dataTableHtml, buildCsv,
  renderHome, renderPopulation, renderEconomy, renderPricesWork, renderPeople,
  renderRegions, renderData, renderAbout } from './views.js';
import { barChart, lineChart } from './charts.js';

const ROUTES = {
  '': { title: 'Beranda', render: renderHome, nav: 'Beranda' },
  '/penduduk': { title: 'Penduduk', render: renderPopulation, nav: 'Penduduk' },
  '/ekonomi': { title: 'Ekonomi', render: renderEconomy, nav: 'Ekonomi' },
  '/harga-kerja': { title: 'Harga & Kerja', render: renderPricesWork, nav: 'Harga & Kerja' },
  '/manusia': { title: 'Kesehatan & Pendidikan', render: renderPeople, nav: 'Manusia' },
  '/daerah': { title: 'Daerah — 38 Provinsi', render: renderRegions, nav: 'Daerah' },
  '/data': { title: 'Jelajahi Data', render: renderData, nav: 'Jelajahi Data' },
  '/tentang': { title: 'Tentang & Sumber', render: renderAbout, nav: 'Tentang & Sumber' },
};

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.main-nav a')];

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const page = ROUTES[route];
  view.innerHTML = page.render();
  document.title = `${page.title} — Arunika · Atlas Statistik Indonesia`;
  navLinks.forEach((a) => {
    const href = a.getAttribute('href').replace(/^#/, '');
    a.classList.toggle('active', href === route || (href === '' && route === ''));
    if (href === route || (href === '' && route === '')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wireControls(route);
  window.scrollTo(0, 0);
}

function wireControls(route) {
  // Population metric toggle: total bars <-> growth line.
  view.querySelectorAll('[data-pop-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      view.querySelectorAll('[data-pop-metric]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const metric = btn.dataset.popMetric;
      const chart = document.getElementById('pop-chart');
      const note = document.getElementById('pop-note');
      const title = document.getElementById('pop-chart-title');
      if (metric === 'growth') {
        title.textContent = 'Pertumbuhan penduduk, 2015–2024';
        chart.innerHTML = lineChart({ values: SERIES.popGrowth.values, labels: YEARS, height: 250, decimals: 2, color: '#b3402a' });
        note.textContent = 'Sumber: World Bank, World Development Indicators (SP.POP.GROW), 2015–2024.';
      } else {
        title.textContent = 'Jumlah penduduk, 2015–2024';
        chart.innerHTML = barChart({ values: SERIES.population.values, labels: YEARS, height: 250, highlight: 9 });
        note.textContent = 'Sumber: World Bank, World Development Indicators (SP.POP.TOTL), 2015–2024.';
      }
    });
  });

  // GDP metric toggle: total bars <-> per-capita bars.
  view.querySelectorAll('[data-gdp-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      view.querySelectorAll('[data-gdp-metric]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const metric = btn.dataset.gdpMetric;
      const chart = document.getElementById('gdp-chart');
      const note = document.getElementById('gdp-note');
      const title = document.getElementById('gdp-chart-title');
      if (metric === 'percapita') {
        title.textContent = 'PDB per kapita, 2015–2024 (US$)';
        chart.innerHTML = barChart({ values: SERIES.gdpPerCapita.values, labels: YEARS, height: 250, highlight: 9, decimals: 0 });
        note.textContent = 'Sumber: World Bank WDI (NY.GDP.PCAP.CD), 2015–2024. Naik 50% dalam satu dekade: $3.288 → $4.925.';
      } else {
        title.textContent = 'PDB, 2015–2024 (US$ triliun)';
        chart.innerHTML = barChart({ values: SERIES.gdp.values, labels: YEARS, height: 250, highlight: 9, decimals: 2 });
        note.textContent = 'Sumber: World Bank WDI (NY.GDP.MKTP.CD), 2015–2024. PDB 2020 turun ke $1,06 triliun saat pandemi, lalu pulih.';
      }
    });
  });

  // Regions page: search, island filter (chips, select, map), sorting.
  if (route === '/daerah') {
    const refresh = () => {
      document.getElementById('prov-table-wrap').innerHTML = provinceTableHtml();
      const shown = document.querySelectorAll('#prov-table-wrap tbody tr').length;
      const count = document.getElementById('prov-count');
      count.textContent = regionState.island === 'Semua' && !regionState.query.trim()
        ? 'Menampilkan 38 provinsi — klik judul kolom untuk mengurutkan.'
        : `Menampilkan ${shown} provinsi yang cocok (pulau: ${regionState.island}${regionState.query.trim() ? `, cari: “${regionState.query.trim()}”` : ''}).`;
      wireTableButtons();
    };
    const wireTableButtons = () => {
      view.querySelectorAll('[data-sort]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.sort;
          if (regionState.sortKey === key) regionState.sortDir *= -1;
          else { regionState.sortKey = key; regionState.sortDir = key === 'pop' ? -1 : 1; }
          refresh();
        });
      });
    };
    wireTableButtons();
    refresh();

    const search = document.getElementById('prov-search');
    search.addEventListener('input', () => { regionState.query = search.value; refresh(); });

    const applyIsland = (name) => {
      regionState.island = name;
      const sel = document.getElementById('prov-island');
      if (sel) sel.value = name;
      view.querySelectorAll('#prov-chips .chip').forEach((c) =>
        c.classList.toggle('active', c.dataset.island === name));
      refresh();
    };
    document.getElementById('prov-island').addEventListener('change', (e) => applyIsland(e.target.value));
    view.querySelectorAll('#prov-chips .chip').forEach((c) =>
      c.addEventListener('click', () => applyIsland(c.dataset.island)));
    view.querySelectorAll('.map-group').forEach((g) => {
      const go = () => applyIsland(g.dataset.island);
      g.addEventListener('click', go);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }

  // Data explorer: year selector + CSV download.
  if (route === '/data') {
    document.getElementById('year-select').addEventListener('change', (e) => {
      document.getElementById('data-table-wrap').innerHTML = dataTableHtml(Number(e.target.value));
    });
    document.getElementById('csv-btn').addEventListener('click', () => {
      const blob = new Blob([buildCsv()], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'arunika-indonesia-2015-2024.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }
}

// Mobile menu toggle.
document.getElementById('menu-btn').addEventListener('click', () => {
  document.getElementById('main-nav').classList.toggle('open');
});

window.addEventListener('hashchange', render);
render();
