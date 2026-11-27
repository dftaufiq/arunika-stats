// Arunika — hand-drawn SVG charts. No chart library: every chart is a
// small function that turns a number series into labelled SVG, so the
// first load stays tiny and every value on the page is readable in the
// markup itself. Colours come from the site palette (ink, terracotta,
// deep green, gold).

const INK = '#1d2733';
const MUTED = '#6f6a5e';
const GRID = '#ddd5c3';
const TERRA = '#b3402a';
const GREEN = '#1f6f5c';
const GOLD = '#c98a1b';
const TEAL = '#2e7d6b';
const BLUE = '#2f5d8a';

export const PALETTE = [GREEN, TERRA, GOLD, BLUE, '#7a5c9e', '#a05a2c'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function fmt(v, digits = 1) {
  return Number(v).toLocaleString('id-ID', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
}

// Vertical bars with a value label over each bar and a light grid.
// `labels` are the x labels (years by default); `highlight` is the index
// of the bar drawn in terracotta, the rest in deep green.
export function barChart({ values, labels, width = 560, height = 250, highlight = -1, decimals = 1, unit = '', labelMode = 'all' }) {
  const padL = 44, padB = 26, padT = 26;
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const iw = width - padL - 12;
  const ih = height - padT - padB;
  const bw = Math.min(34, (iw / values.length) * 0.62);
  const step = iw / values.length;
  let g = '';
  // Gridlines at 0 and half-max only: the top gridline's label would sit
  // next to the first bar's value label and read as part of the series.
  for (const f of [0, 0.5]) {
    const v = min + span * f;
    const y = padT + ih - ((v - min) / span) * ih;
    g += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - 6}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, decimals)}</text>`;
  }
  const topY = padT;
  g += `<line x1="${padL}" y1="${topY}" x2="${width - 6}" y2="${topY}" stroke="${GRID}" stroke-width="1"/>`;
  values.forEach((v, i) => {
    const x = padL + i * step + (step - bw) / 2;
    const h = ((v - min) / span) * ih;
    const y = padT + ih - h;
    const col = i === highlight ? TERRA : GREEN;
    g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="2" fill="${col}"/>`;
    // 'ends' labels only the first and last bars: on a narrow (phone)
    // render the full set of labels collides into one unreadable row.
    if (labelMode === 'all' || i === 0 || i === values.length - 1) {
      g += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(v, decimals)}</text>`;
    }
    g += `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang${unit ? ' ' + esc(unit) : ''}" style="width:100%;height:auto;display:block">${g}</svg>`;
}

// Line chart with dots, value labels and an optional zero line (for
// series that cross zero, like GDP growth in 2020).
export function lineChart({ values, labels, width = 560, height = 250, decimals = 1, color = TERRA, unit = '' }) {
  const padL = 44, padB = 26, padT = 26;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = (max - min) || 1;
  const iw = width - padL - 12;
  const ih = height - padT - padB;
  const x = (i) => padL + (i / (values.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  let g = '';
  // Gridlines at 0, half and max — but only the middle one gets a label:
  // every point already carries its value, and a min/max label would sit
  // next to the first point's identical value label and read as a duplicate.
  for (const f of [0, 0.5, 1]) {
    const v = min + span * f;
    g += `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${width - 6}" y2="${y(v).toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    if (f === 0.5) {
      g += `<text x="${padL - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, decimals)}</text>`;
    }
  }
  if (min < 0 && max > 0) {
    g += `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${width - 6}" y2="${y(0).toFixed(1)}" stroke="${INK}" stroke-width="1" stroke-dasharray="4 3"/>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  g += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    // First/last labels anchor inward so they never collide with the
    // y-axis gridline labels at the left edge.
    const anchor = i === 0 ? 'start' : (i === values.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? x(i) + 5 : (i === values.length - 1 ? x(i) - 5 : x(i));
    g += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#f6f1e7" stroke="${color}" stroke-width="2"/>` +
      `<text x="${lx.toFixed(1)}" y="${(y(v) - 9).toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="${INK}">${fmt(v, decimals)}</text>` +
      `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis${unit ? ' ' + esc(unit) : ''}" style="width:100%;height:auto;display:block">${g}</svg>`;
}

// Donut with a centre total and a legend underneath. `parts` is an array
// of { label, value }.
export function donutChart({ parts, width = 300, height = 300, centre = '' }) {
  const cx = width / 2, cy = 128, r = 92, hole = 58;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let a0 = -Math.PI / 2;
  let g = '';
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + hole * Math.cos(a1), yi1 = cy + hole * Math.sin(a1);
    const xi0 = cx + hole * Math.cos(a0), yi0 = cy + hole * Math.sin(a0);
    g += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${hole} ${hole} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
    a0 = a1;
  });
  g += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" font-family="Georgia, serif" fill="${INK}">${esc(centre)}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${MUTED}">total 100%</text>`;
  let legend = '';
  parts.forEach((p, i) => {
    legend += `<div class="legend-row"><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span><span>${esc(p.label)}</span><strong>${fmt(p.value, 1)}%</strong></div>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${width} 240" role="img" aria-label="Diagram lingkaran" style="width:100%;max-width:280px;height:auto;display:block;margin:0 auto">${g}</svg><div class="legend">${legend}</div></div>`;
}

// Horizontal bars for ranked lists (island shares, top provinces).
export function hbars({ rows, width = 560, maxLabel = 0 }) {
  const barMax = Math.max(...rows.map((r) => r.value));
  let g = '';
  rows.forEach((r) => {
    const w = (r.value / barMax) * 100;
    g += `<div class="hbar-row"><span class="hbar-label">${esc(r.label)}</span>` +
      `<span class="hbar-track"><span class="hbar-fill" style="width:${w.toFixed(1)}%;background:${r.color || GREEN}"></span></span>` +
      `<strong class="hbar-value">${esc(r.text)}</strong></div>`;
  });
  return `<div class="hbars">${g}</div>`;
}

// Schematic map of the Indonesian archipelago: seven island groups as
// simplified shapes, sized and shaded by population share. The shapes are
// deliberately schematic (the caption says so) — a recognisable atlas
// sketch, not a surveyed coastline. Clicking a group filters the province
// table on the Regions page; the handler is wired in views.js.
export function archipelagoMap(islands) {
  const total = islands.reduce((a, i) => a + i.pop, 0);
  // Rough geographic layout on a 560x260 canvas (west to east). Labels
  // sit INSIDE the three big shapes and OUTSIDE (below/above) the small
  // ones, so no label ever overlaps a shape edge.
  const shapes = {
    Sumatra: 'M40,70 L70,35 L105,30 L120,60 L105,120 L85,190 L62,165 L45,110 Z',
    Jawa: 'M140,222 L330,208 L340,222 L325,234 L145,238 Z',
    Kalimantan: 'M200,58 L265,46 L305,73 L300,133 L255,158 L205,133 L190,93 Z',
    Sulawesi: 'M335,68 L358,52 L372,70 L358,90 L352,104 L368,134 L352,150 L336,130 L330,104 L322,86 Z',
    'Nusa Tenggara': 'M348,222 L362,214 L374,222 L360,230 Z M382,220 L396,212 L408,220 L394,228 Z M414,218 L430,210 L442,218 L426,226 Z',
    Maluku: 'M412,150 L424,140 L436,150 L424,160 Z M440,128 L450,120 L460,128 L450,136 Z',
    Papua: 'M458,82 L530,60 L556,78 L546,120 L496,132 L460,114 Z',
  };
  const labels = {
    Sumatra: [80, 108, 'middle'], Jawa: [238, 200, 'middle'],
    Kalimantan: [248, 100, 'middle'], Sulawesi: [350, 172, 'middle'],
    'Nusa Tenggara': [395, 248, 'middle'], Maluku: [436, 182, 'middle'],
    Papua: [505, 100, 'middle'],
  };
  let g = '';
  islands.forEach((isl, i) => {
    const share = isl.pop / total;
    const col = PALETTE[i % PALETTE.length];
    const opacity = 0.55 + share * 1.2;
    g += `<g class="map-group" data-island="${esc(isl.name)}" tabindex="0" role="button" aria-label="Pulau ${esc(isl.name)}, ${fmt(share * 100, 1)} persen penduduk">` +
      `<path d="${shapes[isl.name]}" fill="${col}" fill-opacity="${Math.min(opacity, 1).toFixed(2)}" stroke="#f6f1e7" stroke-width="2"/>` +
      `<text x="${labels[isl.name][0]}" y="${labels[isl.name][1]}" text-anchor="${labels[isl.name][2]}" font-size="12" font-weight="700" fill="${INK}">${esc(isl.name)}</text>` +
      `<text x="${labels[isl.name][0]}" y="${labels[isl.name][1] + 14}" text-anchor="${labels[isl.name][2]}" font-size="11" fill="${MUTED}">${fmt(share * 100, 1)}%</text></g>`;
  });
  return `<svg viewBox="0 0 560 250" role="img" aria-label="Peta skematik kepulauan Indonesia" style="width:100%;height:auto;display:block">${g}</svg>` +
    `<p class="fig-note">Peta skematik — bentuk pulau disederhanakan, luas tidak sebanding. Klik sebuah pulau untuk menyaring tabel provinsi di bawah. Pangsa penduduk: BPS, pertengahan 2025.</p>`;
}
