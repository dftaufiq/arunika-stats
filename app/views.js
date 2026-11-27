// Arunika — the pages. One function per route; the router in app.js
// swaps #view's content and calls the matching renderer. Every figure
// shown carries its source and year next to it (criterion 2), every
// control re-renders something real (criterion 1).

import { YEARS, SERIES, HEALTH_SPEND, SECTORS_2024, AGE_2024, PROVINCES, ISLANDS, COUNT_LINE } from './data.js';
import { barChart, lineChart, donutChart, hbars, archipelagoMap } from './charts.js';

const YEARS_SHORT = YEARS.map((y) => "'" + String(y).slice(2));

function idNum(v, digits = 1) {
  return Number(v).toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function srcLine(series) {
  return `Sumber: World Bank, World Development Indicators (${series.code}), 2015–2024.`;
}

function kpi(value, label) {
  return `<div class="kpi"><b>${value}</b><span>${label}</span></div>`;
}

function topicCard(route, title, text) {
  return `<a class="topic" href="#/${route}"><h3>${title}</h3><p>${text}</p><span class="go">Buka halaman →</span></a>`;
}

// ---------------------------------------------------------------- home
export function renderHome() {
  const s = SERIES;
  const last = (key) => s[key].values[s[key].values.length - 1];
  return `
  <section class="hero">
    <div>
      <p class="kicker">Atlas Statistik Nasional · Indonesia</p>
      <h1 class="hero-big">283,5<span> juta jiwa</span></h1>
      <p>Penduduk Indonesia pada 2024 — negara terpadat ke-4 di dunia.
      Satu dekade terakhir menambah 21,7 juta jiwa.</p>
      <p class="source-line">Sumber: World Bank WDI (SP.POP.TOTL), 2024.</p>
      <div class="hero-actions">
        <a class="btn" href="#/penduduk">Lihat penduduk →</a>
        <a class="btn btn-ghost" href="#/data">Jelajahi semua data</a>
      </div>
    </div>
    <div class="hero-chart">
      <p class="hero-chart-title">Penduduk 2015–2024 · juta jiwa</p>
      ${barChart({ values: s.population.values, labels: YEARS_SHORT, height: 170, highlight: 9, decimals: 1, labelMode: 'ends' })}
      <p class="fig-note">261,8 jt (2015) → 283,5 jt (2024). Sumber: World Bank WDI, 2015–2024.</p>
    </div>
  </section>

  <section class="kpis" aria-label="Angka kunci">
    ${kpi('283,5 jt', 'Penduduk · 2024 · WDI')}
    ${kpi('$1,40 trln', 'PDB · 2024 · WDI')}
    ${kpi('$4.925', 'PDB per kapita · 2024')}
    ${kpi('5,0%', 'Pertumbuhan PDB · 2024')}
    ${kpi('3,3%', 'Pengangguran · 2024')}
    ${kpi('72,8%', 'Pengguna internet · 2024')}
  </section>

  <div class="grid-2">
    <article class="card">
      <h2>Penduduk 2015–2024</h2>
      <p class="source-line">Juta jiwa · World Bank WDI (SP.POP.TOTL), 2015–2024.</p>
      ${barChart({ values: s.population.values, labels: YEARS, height: 180, highlight: 9 })}
      <p class="fig-note">Pertumbuhan melambat dari 1,12% (2015) menjadi 0,81% (2024).</p>
    </article>
    <article class="card">
      <h2>Sekilas: satu dekade Indonesia</h2>
      <p>Dalam sepuluh tahun, Indonesia menambah <b>21,7 juta jiwa</b> dan
      ekonominya tumbuh rata-rata <b>5,0% per tahun</b> di luar 2020 — tahun
      kontraksi −2,1% saat pandemi. Kota kini menampung <b>58,8%</b> penduduk,
      dan <b>72,8%</b> penduduk memakai internet, naik dari 22,1% pada 2015.</p>
      <p>Kemiskinan turun tajam: dari 21,6% (2015) menjadi 5,4% (2024) pada
      garis $3,00/hari, dan Indeks Gini menyempit ke 34,9 — titik terendah
      satu dekade. Namun penduduk menua: kelompok 65+ naik dari 6,1%
      menjadi 7,3%.</p>
      <p class="fig-note">Semua angka: World Bank WDI, 2015–2024 (kode indikator
      tercantum di tiap halaman).</p>
      <p><a href="#/tentang">Metodologi &amp; daftar sumber →</a></p>
    </article>
  </div>

  <div class="grid-2">
    <article class="card">
      <h2>PDB menurut sektor, 2024</h2>
      <p class="source-line">Pangsa PDB · World Bank WDI (NV.AGR/IND/SRV.TOTL.ZS), 2024.</p>
      ${donutChart({ parts: SECTORS_2024, centre: '$1,40t' })}
      <p class="fig-note">Sisa 4,3% adalah pajak bersih atas produk, yang tidak
      dimasukkan WDI ke sektor mana pun.</p>
    </article>
    <article class="card">
      <h2>Di mana orang tinggal</h2>
      <p class="source-line">Pangsa penduduk per gugus pulau · BPS, pertengahan 2025.</p>
      ${hbars({ rows: ISLANDS.map((isl, i) => ({
        label: isl.name, value: isl.pop,
        text: `${idNum(isl.pop)} jt · ${idNum((isl.pop / 284.4) * 100)}%`,
        color: ['#1f6f5c', '#b3402a', '#c98a1b', '#2f5d8a', '#7a5c9e', '#a05a2c', '#2e7d6b'][i],
      })) })}
      <p class="fig-note">Jawa menampung 55,6% penduduk di 6,9% luas daratan.
      Kepadatan DKI Jakarta 16.155 jiwa/km² — tertinggi di Indonesia
      (BPS, 2025). <a href="#/daerah">Lihat 38 provinsi →</a></p>
    </article>
  </div>

  <section class="section">
    <h2 style="font-family:Georgia,serif;font-size:24px;margin:0 0 4px">Jelajahi topik</h2>
    <p class="source-line" style="margin:0">${COUNT_LINE}. Setiap angka disertai sumber dan tahun.</p>
    <div class="topic-cards">
      ${topicCard('penduduk', 'Penduduk', '283,5 juta jiwa, pertumbuhan, struktur usia, kota vs desa, dan kepadatan.')}
      ${topicCard('ekonomi', 'Ekonomi', 'PDB $1,40 triliun, pertumbuhan 5,0%, sektor, ekspor–impor.')}
      ${topicCard('harga-kerja', 'Harga & Kerja', 'Inflasi 2,2%, pengangguran 3,3%, kemiskinan 5,4%, Gini 34,9.')}
      ${topicCard('manusia', 'Manusia', 'Harapan hidup 71,3 tahun, internet 72,8%, sekolah, listrik 99,9%.')}
      ${topicCard('daerah', 'Daerah', '38 provinsi dari Aceh sampai Papua Selatan — cari, urutkan, saring per pulau.')}
      ${topicCard('data', 'Jelajahi Data', 'Semua 24 indikator untuk tahun pilihanmu, 2015–2024, unduh CSV.')}
    </div>
  </section>`;
}

// ------------------------------------------------------------ population
export function renderPopulation() {
  const s = SERIES;
  return `
  <p class="kicker">Penduduk</p>
  <h1>Penduduk Indonesia</h1>
  <p class="lede">283,5 juta jiwa pada 2024 — negara terpadat ke-4 di dunia, setelah
  India, Tiongkok, dan Amerika Serikat. Pertumbuhan melambat, kota membesar,
  dan penduduk perlahan menua.</p>

  <section class="kpis" aria-label="Angka kunci penduduk">
    ${kpi('283,5 jt', 'Penduduk · 2024 · WDI SP.POP.TOTL')}
    ${kpi('0,81%', 'Pertumbuhan · 2024 · WDI SP.POP.GROW')}
    ${kpi('58,8%', 'Tinggal di kota · 2024 · WDI SP.URB.TOTL.IN.ZS')}
    ${kpi('149,8', 'Jiwa per km² · 2024 · WDI EN.POP.DNST')}
  </section>

  <div class="grid-2">
    <article class="card">
      <h2 id="pop-chart-title">Jumlah penduduk, 2015–2024</h2>
      <div class="toggle-row" role="group" aria-label="Pilih metrik">
        <button class="toggle active" data-pop-metric="total">Jumlah (juta jiwa)</button>
        <button class="toggle" data-pop-metric="growth">Pertumbuhan (%/thn)</button>
      </div>
      <div id="pop-chart">${barChart({ values: s.population.values, labels: YEARS, height: 250, highlight: 9 })}</div>
      <p class="fig-note" id="pop-note">${srcLine(s.population)}</p>
    </article>
    <article class="card">
      <h2>Struktur usia, 2024</h2>
      <p class="source-line">Pangsa penduduk · World Bank WDI (SP.POP.0014/65UP.TO.ZS), 2024.</p>
      ${donutChart({ parts: AGE_2024, centre: '283,5 jt' })}
      <p class="fig-note">Kelompok usia kerja (15–64) mencapai 68,1% — jendela bonus
      demografi. Kelompok 65+ naik dari 6,1% (2015) menjadi 7,3% (2024).</p>
    </article>
  </div>

  <div class="grid-2">
    <article class="card">
      <h2>Kota vs desa</h2>
      <p class="source-line">% penduduk · World Bank WDI, 2015–2024.</p>
      ${lineChart({ values: s.urban.values, labels: YEARS, height: 220, color: '#1f6f5c' })}
      <p class="fig-note">Perkotaan 53,2% (2015) → 58,8% (2024); perdesaan 46,8% →
      41,2% pada periode yang sama (SP.URB.TOTL.IN.ZS / SP.RUR.TOTL.ZS).</p>
    </article>
    <article class="card">
      <h2>Kelahiran &amp; kepadatan</h2>
      <ul class="stat-list">
        <li><span>Angka kelahiran (TFR), 2024</span><strong>2,12 anak</strong></li>
        <li><span>Angka kelahiran (TFR), 2015</span><strong>2,35 anak</strong></li>
        <li><span>Kepadatan, 2024</span><strong>149,8 jiwa/km²</strong></li>
        <li><span>Kepadatan, 2015</span><strong>139,4 jiwa/km²</strong></li>
        <li><span>Tambahan penduduk 2015–2024</span><strong>+21,7 juta jiwa</strong></li>
        <li><span>Provinsi terpadat (jiwa)</span><strong>Jawa Barat, 50,8 jt</strong></li>
      </ul>
      <p class="fig-note">Sumber: World Bank WDI (SP.DYN.TFRT.IN, EN.POP.DNST,
      SP.POP.TOTL), 2015–2024; provinsi: BPS, pertengahan 2025.</p>
      <p><a href="#/daerah">Lihat semua provinsi →</a></p>
    </article>
  </div>`;
}

// --------------------------------------------------------------- economy
export function renderEconomy() {
  const s = SERIES;
  return `
  <p class="kicker">Ekonomi</p>
  <h1>Ekonomi Indonesia</h1>
  <p class="lede">PDB $1,40 triliun pada 2024 dengan pertumbuhan 5,0% — ekonomi terbesar
  di Asia Tenggara. Jasa menyumbang 43,8% PDB, industri 39,3%, dan pertanian
  12,6%.</p>

  <section class="kpis" aria-label="Angka kunci ekonomi">
    ${kpi('$1,40 trln', 'PDB · 2024 · WDI NY.GDP.MKTP.CD')}
    ${kpi('$4.925', 'PDB per kapita · 2024 · WDI NY.GDP.PCAP.CD')}
    ${kpi('5,0%', 'Pertumbuhan · 2024 · WDI NY.GDP.MKTP.KD.ZG')}
    ${kpi('$4.920', 'PNB per kapita (Atlas) · 2024 · WDI NY.GNP.PCAP.CD')}
  </section>

  <div class="grid-2">
    <article class="card">
      <h2 id="gdp-chart-title">PDB, 2015–2024 (US$ triliun)</h2>
      <div class="toggle-row" role="group" aria-label="Pilih metrik PDB">
        <button class="toggle active" data-gdp-metric="total">PDB total</button>
        <button class="toggle" data-gdp-metric="percapita">PDB per kapita (US$)</button>
      </div>
      <div id="gdp-chart">${barChart({ values: s.gdp.values, labels: YEARS, height: 250, highlight: 9, decimals: 2 })}</div>
      <p class="fig-note" id="gdp-note">Sumber: World Bank WDI (NY.GDP.MKTP.CD), 2015–2024.
      PDB 2020 turun ke $1,06 triliun saat pandemi, lalu pulih.</p>
    </article>
    <article class="card">
      <h2>Pertumbuhan PDB, 2015–2024 (%/thn)</h2>
      <p class="source-line">${srcLine(s.gdpGrowth)}</p>
      ${lineChart({ values: s.gdpGrowth.values, labels: YEARS, height: 250, decimals: 1 })}
      <p class="fig-note">Satu-satunya kontraksi dalam satu dekade: −2,1% pada 2020.
      Selebihnya pertumbuhan stabil di 3,7–5,3% per tahun.</p>
    </article>
  </div>

  <div class="grid-2">
    <article class="card">
      <h2>PDB menurut sektor, 2024</h2>
      <p class="source-line">Pangsa PDB · World Bank WDI (NV.AGR/IND/SRV.TOTL.ZS), 2024.</p>
      ${donutChart({ parts: SECTORS_2024, centre: '$1,40t' })}
      <p class="fig-note">Sisa 4,3% adalah pajak bersih atas produk.</p>
    </article>
    <article class="card">
      <h2>Perdagangan luar negeri</h2>
      <p class="source-line">% PDB · World Bank WDI, 2015–2024.</p>
      ${lineChart({ values: s.exports.values, labels: YEARS, height: 220, color: '#1f6f5c' })}
      <p class="fig-note">Ekspor 22,3% PDB dan impor 20,5% PDB pada 2024 — neraca
      perdagangan barang &amp; jasa surplus. Puncak ekspor 24,5% PDB pada 2022
      (NE.EXP.GNFS.ZS / NE.IMP.GNFS.ZS).</p>
      <ul class="stat-list">
        <li><span>Ekspor, 2024</span><strong>22,3% PDB</strong></li>
        <li><span>Impor, 2024</span><strong>20,5% PDB</strong></li>
        <li><span>PDB per kapita, 2015 → 2024</span><strong>$3.288 → $4.925</strong></li>
      </ul>
    </article>
  </div>`;
}

// ---------------------------------------------------------- prices & work
export function renderPricesWork() {
  const s = SERIES;
  return `
  <p class="kicker">Harga &amp; Kerja</p>
  <h1>Harga &amp; Kerja</h1>
  <p class="lede">Inflasi 2,2% pada 2024, pengangguran 3,3%, dan kemiskinan 5,4% pada
  garis $3,00/hari — turun dari 21,6% pada 2015. Ketimpangan berada di titik
  terendah satu dekade.</p>

  <section class="kpis" aria-label="Angka kunci harga dan kerja">
    ${kpi('2,2%', 'Inflasi · 2024 · WDI FP.CPI.TOTL.ZG')}
    ${kpi('3,3%', 'Pengangguran · 2024 · World Bank / ILO')}
    ${kpi('5,4%', 'Kemiskinan $3/hari · 2024 · WDI SI.POV.DDAY')}
    ${kpi('34,9', 'Indeks Gini · 2024 · WDI SI.POV.GINI')}
  </section>

  <div class="grid-2">
    <article class="card">
      <h2>Kemiskinan $3,00/hari, 2015–2024</h2>
      <p class="source-line">% penduduk · ${srcLine(s.poverty)}</p>
      ${lineChart({ values: s.poverty.values, labels: YEARS, height: 230, color: '#1f6f5c' })}
      <p class="fig-note">Garis kemiskinan $3,00/hari (PPP 2021). Turun hampir
      16 poin dalam satu dekade — penurunan tercepat di antara indikator di
      situs ini.</p>
    </article>
    <article class="card">
      <h2>Inflasi (IHK), 2015–2024</h2>
      <p class="source-line">% per tahun · ${srcLine(s.cpi)}</p>
      ${lineChart({ values: s.cpi.values, labels: YEARS, height: 230, color: '#b3402a' })}
      <p class="fig-note">Tertinggi 6,4% (2015), terendah 1,6% (2021). Kenaikan
      4,2% pada 2022 mengikuti penyesuaian harga BBM bersubsidi.</p>
    </article>
  </div>

  <div class="grid-2">
    <article class="card">
      <h2>Pengangguran, 2015–2024</h2>
      <p class="source-line">% angkatan kerja, estimasi model ILO · ${srcLine(s.unemployment)}</p>
      ${lineChart({ values: s.unemployment.values, labels: YEARS, height: 230, color: '#2f5d8a' })}
      <p class="fig-note">Berkisar 3,3–4,5% sepanjang dekade; 4,3% pada 2020 saat
      pandemi, kembali ke 3,3% pada 2023–2024.</p>
    </article>
    <article class="card">
      <h2>Indeks Gini, 2015–2024</h2>
      <p class="source-line">0–100 (0 = merata sempurna) · ${srcLine(s.gini)}</p>
      ${lineChart({ values: s.gini.values, labels: YEARS, height: 230, color: '#c98a1b' })}
      <p class="fig-note">Dari 38,2 (2015) menjadi 34,9 (2024) — titik terendah
      satu dekade. Ketimpangan menyempit perlahan tapi konsisten.</p>
    </article>
  </div>`;
}

// ----------------------------------------------------------------- people
export function renderPeople() {
  const s = SERIES;
  return `
  <p class="kicker">Kesehatan &amp; Pendidikan</p>
  <h1>Manusia Indonesia</h1>
  <p class="lede">Harapan hidup 71,3 tahun pada 2024 — pulih penuh dari penurunan
  pandemi (67,5 tahun pada 2021). Internet menjangkau 72,8% penduduk, dan
  akses listrik hampir universal di 99,9%.</p>

  <section class="kpis" aria-label="Angka kunci manusia">
    ${kpi('71,3 thn', 'Harapan hidup · 2024 · WDI SP.DYN.LE00.IN')}
    ${kpi('72,8%', 'Pengguna internet · 2024 · WDI IT.NET.USER.ZS')}
    ${kpi('100,0%', 'Partisipasi SD · 2024 · WDI SE.PRM.ENRR')}
    ${kpi('99,9%', 'Akses listrik · 2024 · WDI EG.ELC.ACCS.ZS')}
  </section>

  <div class="grid-2">
    <article class="card">
      <h2>Harapan hidup, 2015–2024</h2>
      <p class="source-line">Tahun · ${srcLine(s.lifeExpectancy)}</p>
      ${lineChart({ values: s.lifeExpectancy.values, labels: YEARS, height: 230, color: '#1f6f5c' })}
      <p class="fig-note">Turun tajam saat pandemi — 70,3 (2019) → 67,5 (2021) —
      lalu pulih ke 71,3 pada 2024, tertinggi dalam satu dekade.</p>
    </article>
    <article class="card">
      <h2>Pengguna internet, 2015–2024</h2>
      <p class="source-line">% penduduk · ${srcLine(s.internet)}</p>
      ${lineChart({ values: s.internet.values, labels: YEARS, height: 230, color: '#b3402a' })}
      <p class="fig-note">Dari 22,1% menjadi 72,8% — lebih dari tiga kali lipat
      dalam satu dekade. Kenaikan terbesar terjadi 2019–2021.</p>
    </article>
  </div>

  <div class="grid-2">
    <article class="card">
      <h2>Partisipasi sekolah dasar, 2015–2024</h2>
      <p class="source-line">% bruto · ${srcLine(s.primaryEnrolment)}</p>
      ${lineChart({ values: s.primaryEnrolment.values, labels: YEARS, height: 230, color: '#2f5d8a' })}
      <p class="fig-note">Angka bruto di atas 100% pada 2015–2016 berarti ada siswa
      di luar usia resmi SD yang bersekolah. Pada 2024: 100,0%.</p>
    </article>
    <article class="card">
      <h2>Belanja kesehatan &amp; listrik</h2>
      <p class="source-line">Belanja kesehatan: % PDB · WDI SH.XPD.CHEX.GD.ZS, 2015–2023
      (belum ada angka 2024).</p>
      ${lineChart({ values: HEALTH_SPEND.values, labels: HEALTH_SPEND.years, height: 200, color: '#1f6f5c' })}
      <ul class="stat-list">
        <li><span>Belanja kesehatan, 2023</span><strong>2,7% PDB</strong></li>
        <li><span>Akses listrik, 2024</span><strong>99,9% penduduk</strong></li>
        <li><span>Akses listrik, 2015</span><strong>97,5% penduduk</strong></li>
      </ul>
      <p class="fig-note">Sumber: World Bank WDI (EG.ELC.ACCS.ZS), 2015–2024.</p>
    </article>
  </div>`;
}

// --------------------------------------------------------------- regions
export const regionState = { query: '', island: 'Semua', sortKey: 'pop', sortDir: -1 };

export function renderRegions() {
  return `
  <p class="kicker">Daerah</p>
  <h1>38 Provinsi</h1>
  <p class="lede">Dari Aceh (5,6 juta jiwa) sampai Papua Selatan (0,5 juta). Jawa Barat
  sendiri menampung 50,8 juta jiwa — lebih banyak dari 28 provinsi terkecil
  digabung. Klik pulau di peta, atau cari dan urutkan tabelnya.</p>

  <div class="grid-2">
    <article class="card">
      <h2>Peta gugus pulau</h2>
      ${archipelagoMap(ISLANDS)}
    </article>
    <article class="card">
      <h2>Penduduk per gugus pulau, 2025</h2>
      <p class="source-line">Juta jiwa · BPS, pertengahan 2025. Total 284,4 juta jiwa.</p>
      ${hbars({ rows: ISLANDS.map((isl, i) => ({
        label: isl.name, value: isl.pop,
        text: `${idNum(isl.pop)} jt · ${idNum((isl.pop / 284.4) * 100)}%`,
        color: ['#1f6f5c', '#b3402a', '#c98a1b', '#2f5d8a', '#7a5c9e', '#a05a2c', '#2e7d6b'][i],
      })) })}
      <p class="fig-note">Jawa: 158,1 jt (55,6%) di 6,9% luas daratan. Papua:
      5,8 jt (2,0%) di 21,8% luas daratan — kepadatan terendah.</p>
    </article>
  </div>

  <section class="card section">
    <h2>Tabel provinsi</h2>
    <p class="source-line">Penduduk pertengahan 2025 · BPS (Badan Pusat Statistik).
    Ibu kota menurut Wikipedia, "Provinces of Indonesia".</p>
    <div class="toolbar">
      <input type="search" id="prov-search" placeholder="Cari provinsi atau ibu kota…" aria-label="Cari provinsi" value="${regionState.query}">
      <select id="prov-island" aria-label="Saring per pulau">
        ${['Semua', ...ISLANDS.map((i) => i.name)].map((n) =>
          `<option value="${n}"${regionState.island === n ? ' selected' : ''}>${n === 'Semua' ? 'Semua pulau' : 'Pulau ' + n}</option>`).join('')}
      </select>
    </div>
    <div class="chip-row" id="prov-chips">
      ${['Semua', ...ISLANDS.map((i) => i.name)].map((n) =>
        `<button class="chip${regionState.island === n ? ' active' : ''}" data-island="${n}">${n}</button>`).join('')}
    </div>
    <div id="prov-table-wrap">${provinceTableHtml()}</div>
    <p class="fig-note" id="prov-count"></p>
  </section>`;
}

export function provinceTableHtml() {
  const st = regionState;
  let rows = PROVINCES.filter((p) => {
    const q = st.query.trim().toLowerCase();
    // Match name, capital AND island, so both "Sumatera" and the English
    // spelling "Sumatra" find the island's provinces.
    const okQ = !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.island.toLowerCase().includes(q);
    const okI = st.island === 'Semua' || p.island === st.island;
    return okQ && okI;
  });
  const key = st.sortKey;
  rows = [...rows].sort((a, b) => {
    if (key === 'name') return st.sortDir * a.name.localeCompare(b.name, 'id');
    if (key === 'island') return st.sortDir * a.island.localeCompare(b.island, 'id');
    return st.sortDir * (a.pop - b.pop);
  });
  const total = rows.reduce((a, p) => a + p.pop, 0);
  const arrow = (k) => (st.sortKey === k ? (st.sortDir === 1 ? ' ▲' : ' ▼') : '');
  const body = rows.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td><td class="num">${idNum(p.pop)} jt</td><td class="num">${idNum((p.pop / 284.4) * 100)}%</td></tr>`).join('');
  return `<table class="data-table">
    <thead><tr>
      <th><button data-sort="name">Provinsi${arrow('name')}</button></th>
      <th><button data-sort="capital">Ibu kota${arrow('capital')}</button></th>
      <th><button data-sort="island">Pulau${arrow('island')}</button></th>
      <th class="num"><button data-sort="pop">Penduduk${arrow('pop')}</button></th>
      <th class="num">Pangsa</th>
    </tr></thead>
    <tbody>${body || '<tr><td colspan="5" class="empty-note">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>'}</tbody>
    <tfoot><tr><td colspan="3"><strong>${rows.length} provinsi ditampilkan</strong></td><td class="num"><strong>${idNum(total)} jt</strong></td><td class="num"><strong>${idNum((total / 284.4) * 100)}%</strong></td></tr></tfoot>
  </table>`;
}

// ------------------------------------------------------------------ data
export function renderData() {
  const keys = Object.keys(SERIES);
  const options = YEARS.map((y) => `<option value="${y}"${y === 2024 ? ' selected' : ''}>${y}</option>`).join('');
  return `
  <p class="kicker">Jelajahi Data</p>
  <h1>Jelajahi Data</h1>
  <p class="lede">Semua 24 indikator nasional untuk satu tahun pilihanmu. Pilih tahun,
  bandingkan angkanya, lalu unduh sebagai CSV untuk diolah sendiri.</p>

  <section class="card">
    <div class="toolbar">
      <label for="year-select"><strong>Tahun:</strong></label>
      <select id="year-select">${options}</select>
      <button class="btn" id="csv-btn" type="button">Unduh CSV (2015–2024)</button>
    </div>
    <div id="data-table-wrap">${dataTableHtml(2024)}</div>
    <p class="fig-note">Sumber: World Bank, World Development Indicators, 2015–2024.
    Belanja kesehatan hanya sampai 2023 — Bank Dunia belum merilis angka 2024.
    Kode indikator tercantum agar setiap angka bisa dicek ulang.</p>
  </section>`;
}

export function dataTableHtml(year) {
  const idx = YEARS.indexOf(year);
  const rows = Object.values(SERIES).map((s) => {
    const v = s.values[idx];
    return `<tr><td>${s.label}</td><td class="num"><strong>${idNum(v, s.unit === 'US$' ? 0 : 1)} ${s.unit}</strong></td><td>${s.code}</td></tr>`;
  }).join('');
  const hIdx = HEALTH_SPEND.years.indexOf(year);
  const healthRow = hIdx >= 0
    ? `<tr><td>${HEALTH_SPEND.label}</td><td class="num"><strong>${idNum(HEALTH_SPEND.values[hIdx])} ${HEALTH_SPEND.unit}</strong></td><td>${HEALTH_SPEND.code}</td></tr>`
    : `<tr><td>${HEALTH_SPEND.label}</td><td class="num"><strong>belum dirilis</strong></td><td>${HEALTH_SPEND.code}</td></tr>`;
  return `<table class="data-table">
    <thead><tr><th>Indikator — ${year}</th><th class="num">Nilai</th><th>Kode WDI</th></tr></thead>
    <tbody>${rows}${healthRow}</tbody>
  </table>`;
}

export function buildCsv() {
  const header = ['Indikator', 'Kode WDI', 'Satuan', ...YEARS].join(',');
  const lines = Object.values(SERIES).map((s) =>
    [`"${s.label}"`, s.code, `"${s.unit}"`, ...s.values].join(','));
  lines.push([`"Belanja kesehatan"`, HEALTH_SPEND.code, `"% PDB"`,
    ...YEARS.map((y) => {
      const i = HEALTH_SPEND.years.indexOf(y);
      return i >= 0 ? HEALTH_SPEND.values[i] : '';
    })].join(','));
  return `${header}\n${lines.join('\n')}\n`;
}

// ------------------------------------------------------------------ about
export function renderAbout() {
  return `
  <p class="kicker">Tentang &amp; Sumber</p>
  <h1>Tentang Arunika</h1>
  <p class="lede">Arunika adalah atlas statistik Indonesia yang independen — bukan situs
  resmi pemerintah. Namanya dari bahasa Sanskerta: cahaya matahari pagi.
  Situs ini dibuat untuk orang yang mencari angka Indonesia yang benar,
  lengkap, dan bisa dicek ulang.</p>

  <div class="grid-2">
    <article class="card">
      <h2>Metodologi</h2>
      <p>Semua angka nasional diambil dari <b>World Bank World Development
      Indicators (WDI)</b> dan diverifikasi langsung lewat API Bank Dunia
      pada 27–28 November 2026. Setiap halaman mencantumkan kode indikator
      WDI di samping angkanya, supaya siapa pun bisa memeriksa ulang.</p>
      <p>Angka provinsi adalah estimasi pertengahan 2025 dari <b>BPS (Badan
      Pusat Statistik)</b>. Angka 2024 dipakai sebagai tahun rujukan utama
      karena itu tahun terakhir yang lengkap di WDI saat situs ini dibuat.</p>
      <p>Di mana Bank Dunia belum merilis angka 2024 (belanja kesehatan),
      deretnya berhenti di 2023 dan halaman mengatakannya — tidak ada angka
      yang ditebak atau diisi.</p>
    </article>
    <article class="card">
      <h2>Yang situs ini sajikan</h2>
      <ul class="stat-list">
        <li><span>Indikator nasional</span><strong>24 indikator</strong></li>
        <li><span>Rentang tahun</span><strong>2015–2024</strong></li>
        <li><span>Provinsi</span><strong>38 provinsi</strong></li>
        <li><span>Gugus pulau</span><strong>7 gugus</strong></li>
        <li><span>Halaman</span><strong>8 halaman</strong></li>
      </ul>
      <p class="fig-note">Semua grafik digambar dari data yang sama dengan
      tabelnya — tidak ada grafik hiasan tanpa angka di belakangnya.</p>
    </article>
  </div>

  <section class="card section">
    <h2>Daftar sumber</h2>
    <ul class="stat-list">
      <li><span>World Bank — World Development Indicators</span><strong>24 indikator · 2015–2024</strong></li>
      <li><span>BPS — Estimasi penduduk pertengahan 2025</span><strong>38 provinsi · 7 gugus pulau</strong></li>
      <li><span>Wikipedia — "Provinces of Indonesia" (mengutip BPS)</span><strong>ibu kota provinsi</strong></li>
    </ul>
    <p class="fig-note">Situs ini tidak berafiliasi dengan World Bank, BPS, atau
    pemerintah Indonesia. Angka-angka di sini adalah kutipan dari sumber di
    atas, dengan tahun dan kode indikator tercantum di tiap halaman.</p>
  </section>`;
}
