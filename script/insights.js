/* ==========================================================================
   HAPPITUDE ANALYTICS & INSIGHTS CONTROLLER v2.0 (Chart.js v4)
   - Reads live anonymized Firebase average/state & average/school
   - Graceful offline sample fallback clearly badged
   - 5 chart styles, 4 palettes, dark-mode reactive, searchable/sortable table
   - PNG download & CSV export
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-app.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDRHTl7hx5umlfi2HFnXt2kCDbNZPCw4iI",
  authDomain: "happiness-f3909.firebaseapp.com",
  projectId: "happiness-f3909",
  storageBucket: "happiness-f3909.appspot.com",
  messagingSenderId: "833703649555",
  appId: "1:833703649555:web:c56123255b7bb49e023ae6",
  databaseURL: "https://happiness-f3909-default-rtdb.firebaseio.com/"
};

const PALETTES = {
  aurora: ['#0ea5e9', '#10b981', '#7c3aed', '#f59e0b', '#f43f5e', '#06b6d4', '#8b5cf6', '#ec4899', '#34d399', '#fbbf24'],
  pastel: ['#7dd3fc', '#6ee7b7', '#c4b5fd', '#fde68a', '#fda4af', '#67e8f9', '#a5b4fc', '#f9a8d4', '#bef264', '#fed7aa'],
  ocean: ['#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#06b6d4', '#0891b2', '#0d9488', '#14b8a6', '#2dd4bf', '#67e8f9'],
  sunset: ['#f43f5e', '#fb7185', '#f97316', '#fb923c', '#f59e0b', '#fbbf24', '#ec4899', '#a855f7', '#e11d48', '#ea580c']
};

const SAMPLE_STATE = {
  Maharashtra: { averageScore: 78.4, totalUsers: 42 },
  Karnataka: { averageScore: 76.2, totalUsers: 28 },
  Kerala: { averageScore: 81.5, totalUsers: 19 },
  Gujarat: { averageScore: 74.8, totalUsers: 23 },
  Delhi: { averageScore: 71.3, totalUsers: 25 },
  Rajasthan: { averageScore: 73.1, totalUsers: 16 },
  'Tamil Nadu': { averageScore: 77.6, totalUsers: 22 }
};
const SAMPLE_SCHOOL = {
  'AVCOE Sangamner': { averageScore: 82.0, totalUsers: 18 },
  'Green Valley Public': { averageScore: 76.5, totalUsers: 14 },
  'Sahyadri Vidyalaya': { averageScore: 79.2, totalUsers: 12 },
  'Sunrise Academy': { averageScore: 73.8, totalUsers: 10 },
  'Lotus International': { averageScore: 80.1, totalUsers: 15 }
};

let stateCache = null;
let schoolCache = null;
let isLive = false;
let chart = null;
let currentRows = [];
let sortBy = 'value';
let sortDir = -1;

const getLang = () => (window.HappitudeI18n ? window.HappitudeI18n.getLang() : 'en');

async function loadAllData() {
  const badge = document.getElementById('ins-source-badge');
  try {
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);
    const [sSnap, scSnap] = await Promise.race([
      Promise.all([get(ref(db, 'average/state')), get(ref(db, 'average/school'))]),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))
    ]);
    const st = sSnap && sSnap.val();
    const sc = scSnap && scSnap.val();
    if (st && typeof st === 'object' && Object.keys(st).length) {
      stateCache = st;
      schoolCache = (sc && typeof sc === 'object' && Object.keys(sc).length) ? sc : SAMPLE_SCHOOL;
      isLive = true;
      updateSourceBadge();
      renderView();
      return;
    }
  } catch { /* fallback below */ }
  stateCache = SAMPLE_STATE;
  schoolCache = SAMPLE_SCHOOL;
  isLive = false;
  updateSourceBadge();
  renderView();
}

function updateSourceBadge() {
  const badge = document.getElementById('ins-source-badge');
  if (!badge) return;
  const lang = getLang();
  if (isLive) {
    badge.className = 'hp-badge hp-badge-mint';
    badge.textContent = lang === 'hi' ? '● लाइव Firebase डेटा' : '● Live Firebase Data';
  } else {
    badge.className = 'hp-badge hp-badge-sun';
    badge.textContent = lang === 'hi' ? 'ऑफ़लाइन सैंपल डेटा (पूर्वावलोकन)' : 'Offline Sample Preview';
  }
}

function buildRows(metric) {
  const src = metric === 'school' ? schoolCache : stateCache;
  if (!src) return [];
  return Object.entries(src)
    .filter(([, v]) => v && typeof v === 'object')
    .map(([label, v]) => ({
      label,
      value: Number(metric === 'users' ? v.totalUsers : v.averageScore) || 0
    }))
    .filter((r) => !isNaN(r.value));
}

function renderChart(rows, type, paletteKey) {
  const canvas = document.getElementById('myChart');
  if (!canvas || typeof Chart === 'undefined') return;
  if (chart) chart.destroy();

  const colors = PALETTES[paletteKey] || PALETTES.aurora;
  const bg = rows.map((_, i) => colors[i % colors.length] + (type === 'line' ? '33' : 'DD'));
  const border = rows.map((_, i) => colors[i % colors.length]);
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const tickCol = dark ? '#cbd5e1' : '#334155';
  const gridCol = dark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)';
  const isRadial = ['doughnut', 'polarArea', 'radar'].includes(type);
  const lang = getLang();
  const metric = document.getElementById('select-data').value;
  const labelName = metric === 'users'
    ? (lang === 'hi' ? 'प्रतिभागी' : 'Participants')
    : (lang === 'hi' ? 'औसत खुशी स्कोर' : 'Avg Happiness Score');

  chart = new Chart(canvas, {
    type,
    data: {
      labels: rows.map((r) => r.label),
      datasets: [{
        label: labelName,
        data: rows.map((r) => Number(r.value.toFixed(2))),
        backgroundColor: type === 'line' ? colors[0] + '26' : bg,
        borderColor: type === 'line' ? colors[0] : (type === 'radar' ? colors[0] : border),
        borderWidth: type === 'line' || type === 'radar' ? 3 : 1.5,
        fill: type === 'line' || type === 'radar',
        tension: 0.38,
        borderRadius: type === 'bar' ? 10 : 0,
        pointRadius: type === 'line' ? 5 : 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: isRadial,
          labels: { color: tickCol, font: { family: 'Plus Jakarta Sans, Noto Sans Devanagari, sans-serif', weight: '600' } }
        },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          padding: 12,
          cornerRadius: 10
        }
      },
      scales: isRadial ? (type === 'radar' || type === 'polarArea' ? {
        r: {
          ticks: { color: tickCol, backdropColor: 'transparent' },
          grid: { color: gridCol },
          pointLabels: { color: tickCol }
        }
      } : {}) : {
        y: { beginAtZero: true, ticks: { color: tickCol }, grid: { color: gridCol } },
        x: { ticks: { color: tickCol }, grid: { display: false } }
      },
      animation: { duration: 700, easing: 'easeOutQuart' }
    }
  });
}

function renderKPIs(rows) {
  const vals = rows.map((r) => r.value);
  const count = vals.length;
  const high = count ? Math.max(...vals) : 0;
  const low = count ? Math.min(...vals) : 0;
  const avg = count ? vals.reduce((a, b) => a + b, 0) / count : 0;
  document.getElementById('kpi-count').textContent = String(count);
  document.getElementById('kpi-high').textContent = high.toFixed(1);
  document.getElementById('kpi-low').textContent = low.toFixed(1);
  document.getElementById('kpi-avg').textContent = avg.toFixed(1);
}

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderTable() {
  const q = (document.getElementById('ins-search')?.value || '').trim().toLowerCase();
  const tbody = document.getElementById('ins-tbody');
  if (!tbody) return;
  const filtered = currentRows
    .filter((r) => r.label.toLowerCase().includes(q))
    .sort((a, b) => sortBy === 'label' ? a.label.localeCompare(b.label) * sortDir : (a.value - b.value) * sortDir);
  const maxVal = Math.max(...currentRows.map((r) => r.value), 1);

  tbody.innerHTML = filtered.map((r, i) => `
    <tr>
      <td><strong>${i + 1}</strong></td>
      <td>${esc(r.label)}</td>
      <td>
        <strong>${r.value.toFixed(1)}</strong>
        <span class="ins-bar-bg"><span class="ins-bar-fill" style="width:${Math.round((r.value / maxVal) * 100)}%"></span></span>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="3" class="text-center">${getLang() === 'hi' ? 'कोई परिणाम नहीं मिला' : 'No matching entries'}</td></tr>`;
}

function renderView() {
  if (!stateCache) return;
  const metric = document.getElementById('select-data').value;
  const chartType = document.getElementById('select-chart').value;
  const palette = document.getElementById('select-theme').value;
  currentRows = buildRows(metric);
  renderKPIs(currentRows);
  renderChart(currentRows, chartType, palette);
  renderTable();
}

document.addEventListener('DOMContentLoaded', () => {
  loadAllData();
  ['select-data', 'select-chart', 'select-theme'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', renderView);
  });
  document.getElementById('ins-search')?.addEventListener('input', renderTable);
  document.getElementById('sort-name')?.addEventListener('click', () => {
    sortDir = sortBy === 'label' ? -sortDir : 1; sortBy = 'label'; renderTable();
  });
  document.getElementById('sort-val')?.addEventListener('click', () => {
    sortDir = sortBy === 'value' ? -sortDir : -1; sortBy = 'value'; renderTable();
  });
  document.getElementById('download-chart')?.addEventListener('click', () => {
    if (!chart) return;
    const a = document.createElement('a');
    a.href = chart.toBase64Image();
    a.download = 'happitude-insights.png';
    a.click();
    window.HappitudeCore?.toast(getLang() === 'hi' ? 'चार्ट PNG डाउनलोड हो गया!' : 'Chart PNG downloaded!', 'success');
  });
  document.getElementById('export-csv')?.addEventListener('click', () => {
    const csv = 'RegionOrSchool,Value\n' + currentRows.map((r) => `"${r.label.replace(/"/g, '""')}",${r.value.toFixed(2)}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'happitude-insights.csv'; a.click();
    URL.revokeObjectURL(url);
    window.HappitudeCore?.toast(getLang() === 'hi' ? 'CSV निर्यात हो गया!' : 'CSV exported!', 'success');
  });
  document.addEventListener('happitude:themechange', renderView);
  document.addEventListener('happitude:langchange', () => {
    updateSourceBadge();
    renderView();
  });
});
