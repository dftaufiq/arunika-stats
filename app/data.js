// Arunika — data for the Atlas Statistik Indonesia.
// Every national figure below was verified live against the World Bank
// Open Data API (api.worldbank.org, WDI indicators) on 2026-11-27 and
// 2026-11-28. Province figures are BPS (Badan Pusat Statistik) mid-2025
// estimates, read from the BPS-sourced table in "Provinces of Indonesia"
// (Wikipedia, citing BPS Jakarta 2026). Island-group totals are the same
// BPS mid-2025 table. Nothing here is guessed: where the World Bank has
// no value for a year, the series stops at the last verified year and the
// page says so.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Each series is indexed by YEARS (2015..2024) unless noted otherwise.
// The `code` is the WDI indicator code, shown next to the figures on the
// site so any visitor can re-check the number at data.worldbank.org.
export const SERIES = {
  population: { label: 'Penduduk', unit: 'juta jiwa', code: 'SP.POP.TOTL',
    values: [261.8, 264.6, 267.3, 270.0, 272.5, 274.8, 276.8, 278.8, 281.2, 283.5] },
  popGrowth: { label: 'Pertumbuhan penduduk', unit: '% per tahun', code: 'SP.POP.GROW',
    values: [1.12, 1.07, 1.02, 0.97, 0.94, 0.85, 0.70, 0.75, 0.84, 0.81] },
  urban: { label: 'Penduduk perkotaan', unit: '% dari total', code: 'SP.URB.TOTL.IN.ZS',
    values: [53.2, 53.8, 54.5, 55.1, 55.7, 56.3, 56.9, 57.5, 58.1, 58.8] },
  rural: { label: 'Penduduk perdesaan', unit: '% dari total', code: 'SP.RUR.TOTL.ZS',
    values: [46.8, 46.2, 45.5, 44.9, 44.3, 43.7, 43.1, 42.5, 41.9, 41.2] },
  density: { label: 'Kepadatan penduduk', unit: 'jiwa per km²', code: 'EN.POP.DNST',
    values: [139.4, 140.9, 142.4, 143.8, 145.1, 146.4, 146.2, 147.3, 148.6, 149.8] },
  fertility: { label: 'Angka kelahiran (TFR)', unit: 'anak per perempuan', code: 'SP.DYN.TFRT.IN',
    values: [2.35, 2.31, 2.25, 2.22, 2.21, 2.19, 2.17, 2.15, 2.13, 2.12] },
  ageYoung: { label: 'Usia 0–14 tahun', unit: '% penduduk', code: 'SP.POP.0014.TO.ZS',
    values: [27.0, 26.8, 26.6, 26.3, 26.1, 25.8, 25.6, 25.3, 24.9, 24.6] },
  ageWork: { label: 'Usia 15–64 tahun', unit: '% penduduk', code: 'SP.POP.1564.TO.ZS',
    values: [66.9, 67.1, 67.2, 67.3, 67.4, 67.6, 67.7, 67.9, 68.0, 68.1] },
  ageOld: { label: 'Usia 65+ tahun', unit: '% penduduk', code: 'SP.POP.65UP.TO.ZS',
    values: [6.1, 6.1, 6.2, 6.4, 6.5, 6.6, 6.7, 6.8, 7.0, 7.3] },
  gdp: { label: 'PDB', unit: 'US$ triliun', code: 'NY.GDP.MKTP.CD',
    values: [0.861, 0.932, 1.016, 1.042, 1.119, 1.059, 1.187, 1.319, 1.371, 1.396] },
  gdpPerCapita: { label: 'PDB per kapita', unit: 'US$', code: 'NY.GDP.PCAP.CD',
    values: [3288, 3521, 3799, 3861, 4107, 3854, 4287, 4731, 4876, 4925] },
  gdpGrowth: { label: 'Pertumbuhan PDB', unit: '% per tahun', code: 'NY.GDP.MKTP.KD.ZG',
    values: [4.9, 5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.0, 5.0] },
  gniPerCapita: { label: 'PNB per kapita (Atlas)', unit: 'US$', code: 'NY.GNP.PCAP.CD',
    values: [3390, 3370, 3490, 3810, 4020, 3850, 4130, 4520, 4810, 4920] },
  exports: { label: 'Ekspor barang & jasa', unit: '% PDB', code: 'NE.EXP.GNFS.ZS',
    values: [21.2, 19.1, 20.2, 21.0, 18.6, 17.3, 21.4, 24.5, 21.8, 22.3] },
  imports: { label: 'Impor barang & jasa', unit: '% PDB', code: 'NE.IMP.GNFS.ZS',
    values: [20.8, 18.3, 19.2, 22.1, 19.0, 15.6, 18.8, 21.0, 19.7, 20.5] },
  cpi: { label: 'Inflasi (IHK)', unit: '% per tahun', code: 'FP.CPI.TOTL.ZG',
    values: [6.4, 3.5, 3.8, 3.2, 3.0, 1.9, 1.6, 4.2, 3.7, 2.2] },
  unemployment: { label: 'Pengangguran', unit: '% angkatan kerja', code: 'SL.UEM.TOTL.ZS',
    values: [4.5, 4.3, 3.8, 4.4, 3.6, 4.3, 3.8, 3.5, 3.3, 3.3] },
  poverty: { label: 'Kemiskinan $3,00/hari', unit: '% penduduk', code: 'SI.POV.DDAY',
    values: [21.6, 18.0, 14.8, 12.5, 10.9, 9.8, 8.6, 7.9, 6.7, 5.4] },
  gini: { label: 'Indeks Gini', unit: '0–100', code: 'SI.POV.GINI',
    values: [38.2, 36.9, 36.4, 36.3, 35.4, 35.3, 35.5, 35.5, 36.1, 34.9] },
  internet: { label: 'Pengguna internet', unit: '% penduduk', code: 'IT.NET.USER.ZS',
    values: [22.1, 25.4, 32.3, 39.9, 47.7, 53.7, 62.1, 66.5, 69.2, 72.8] },
  lifeExpectancy: { label: 'Harapan hidup', unit: 'tahun', code: 'SP.DYN.LE00.IN',
    values: [69.5, 69.7, 70.0, 70.1, 70.3, 68.8, 67.5, 70.9, 71.1, 71.3] },
  primaryEnrolment: { label: 'Partisipasi SD (bruto)', unit: '%', code: 'SE.PRM.ENRR',
    values: [108.0, 105.9, 104.4, 103.3, 101.3, 101.0, 100.3, 98.7, 98.2, 100.0] },
  electricity: { label: 'Akses listrik', unit: '% penduduk', code: 'EG.ELC.ACCS.ZS',
    values: [97.5, 97.6, 98.1, 98.5, 98.8, 97.0, 99.2, 100.0, 99.4, 99.9] },
};

// Current health expenditure (% of GDP), WDI SH.XPD.CHEX.GD.ZS.
// The World Bank has no 2024 value yet: the series runs 2015–2023.
export const HEALTH_SPEND = {
  label: 'Belanja kesehatan', unit: '% PDB', code: 'SH.XPD.CHEX.GD.ZS',
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
  values: [2.9, 3.0, 2.9, 2.9, 2.9, 3.4, 3.7, 2.7, 2.7],
};

// GDP by sector, 2024 (% of GDP). WDI NV.AGR.TOTL.ZS / NV.IND.TOTL.ZS /
// NV.SRV.TOTL.ZS. The three shares sum to 95.7%; the remaining 4.3% is net
// taxes on products, which WDI does not attribute to a sector.
export const SECTORS_2024 = [
  { label: 'Jasa', value: 43.8 },
  { label: 'Industri (termasuk konstruksi)', value: 39.3 },
  { label: 'Pertanian, kehutanan & perikanan', value: 12.6 },
  { label: 'Pajak bersih atas produk', value: 4.3 },
];

// Age structure, 2024 (% of total population). WDI SP.POP.0014.TO.ZS /
// SP.POP.65UP.TO.ZS; the 15–64 share is the remainder.
export const AGE_2024 = [
  { label: '0–14 tahun', value: 24.6 },
  { label: '15–64 tahun', value: 68.1 },
  { label: '65+ tahun', value: 7.3 },
];

// All 38 provinces, population in millions, BPS mid-2025 estimates.
// `island` groups them for the map and the filter on the Regions page.
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 50.8, capital: 'Bandung' },
  { name: 'Jawa Timur', island: 'Jawa', pop: 42.1, capital: 'Surabaya' },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 38.2, capital: 'Semarang' },
  { name: 'Sumatera Utara', island: 'Sumatra', pop: 15.8, capital: 'Medan' },
  { name: 'Banten', island: 'Jawa', pop: 12.5, capital: 'Serang' },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.7, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.6, capital: 'Makassar' },
  { name: 'Lampung', island: 'Sumatra', pop: 9.5, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', island: 'Sumatra', pop: 8.9, capital: 'Palembang' },
  { name: 'Riau', island: 'Sumatra', pop: 6.8, capital: 'Pekanbaru' },
  { name: 'Sumatera Barat', island: 'Sumatra', pop: 5.9, capital: 'Padang' },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.8, capital: 'Pontianak' },
  { name: 'Nusa Tenggara Timur', island: 'Nusa Tenggara', pop: 5.7, capital: 'Kupang' },
  { name: 'Nusa Tenggara Barat', island: 'Nusa Tenggara', pop: 5.7, capital: 'Mataram' },
  { name: 'Aceh', island: 'Sumatra', pop: 5.6, capital: 'Banda Aceh' },
  { name: 'Bali', island: 'Nusa Tenggara', pop: 4.5, capital: 'Denpasar' },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.3, capital: 'Banjarbaru' },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4.3, capital: 'Samarinda' },
  { name: 'Jambi', island: 'Sumatra', pop: 3.8, capital: 'Jambi' },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.8, capital: 'Yogyakarta' },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.2, capital: 'Palu' },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.8, capital: 'Kendari' },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.8, capital: 'Palangka Raya' },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.7, capital: 'Manado' },
  { name: 'Kepulauan Riau', island: 'Sumatra', pop: 2.2, capital: 'Tanjung Pinang' },
  { name: 'Bengkulu', island: 'Sumatra', pop: 2.1, capital: 'Bengkulu' },
  { name: 'Maluku', island: 'Maluku', pop: 2.0, capital: 'Ambon' },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatra', pop: 1.6, capital: 'Pangkal Pinang' },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.5, capital: 'Mamuju' },
  { name: 'Papua Tengah', island: 'Papua', pop: 1.5, capital: 'Nabire' },
  { name: 'Papua Pegunungan', island: 'Papua', pop: 1.5, capital: 'Jayawijaya' },
  { name: 'Maluku Utara', island: 'Maluku', pop: 1.4, capital: 'Sofifi' },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.2, capital: 'Gorontalo' },
  { name: 'Papua', island: 'Papua', pop: 1.1, capital: 'Jayapura' },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.7, capital: 'Tanjung Selor' },
  { name: 'Papua Barat Daya', island: 'Papua', pop: 0.6, capital: 'Sorong' },
  { name: 'Papua Barat', island: 'Papua', pop: 0.6, capital: 'Manokwari' },
  { name: 'Papua Selatan', island: 'Papua', pop: 0.5, capital: 'Merauke' },
];

// Population by island group, BPS mid-2025 (millions). Shares are computed
// on the page from these values; the total is 284.4 million.
export const ISLANDS = [
  { name: 'Jawa', pop: 158.1 },
  { name: 'Sumatra', pop: 62.3 },
  { name: 'Sulawesi', pop: 21.0 },
  { name: 'Kalimantan', pop: 18.0 },
  { name: 'Nusa Tenggara', pop: 15.9 },
  { name: 'Papua', pop: 5.8 },
  { name: 'Maluku', pop: 3.3 },
];

export const COUNT_LINE = '38 provinsi · 24 indikator · 10 tahun (2015–2024) · 8 halaman';
