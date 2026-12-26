/* ==========================================================================
   HAPPITUDE SCHOOL ENVIRONMENT SURVEY v2.0
   - Preserves Firebase schoolSurvey/ and result/<id>/survey schema
   - Fixes localStorage.clear() bug (now ONLY clears id & score!)
   - Fixes leading-slash /login.html redirect bug
   - Adds bilingual fallback questions + glowing 3D star rating buttons
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-app.js";
import { getDatabase, ref, get, update } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDRHTl7hx5umlfi2HFnXt2kCDbNZPCw4iI",
  authDomain: "happiness-f3909.firebaseapp.com",
  projectId: "happiness-f3909",
  storageBucket: "happiness-f3909.appspot.com",
  messagingSenderId: "833703649555",
  appId: "1:833703649555:web:c56123255b7bb49e023ae6",
  databaseURL: "https://happiness-f3909-default-rtdb.firebaseio.com/"
};

const FALLBACK_SURVEY = {
  s1: { question: 'How safe, respected, and welcome do you feel at your school?', hi: 'आप अपने स्कूल में कितना सुरक्षित, सम्मानित और अपना महसूस करते हैं?' },
  s2: { question: 'How approachable and supportive are teachers when you need help?', hi: 'मदद की ज़रूरत होने पर शिक्षक कितने सहयोगी और सरलता से उपलब्ध होते हैं?' },
  s3: { question: 'How joyful and encouraging is the playground, sports & activity space?', hi: 'खेल का मैदान और गतिविधियाँ कितनी आनंदमय और उत्साहजनक हैं?' },
  s4: { question: 'How well does your school celebrate effort, kindness, and creativity?', hi: 'आपका स्कूल मेहनत, दयालुता और रचनात्मकता को कितना प्रोत्साहित करता है?' },
  s5: { question: 'Overall, how happy are you to be part of your school community?', hi: 'कुल मिलाकर, अपने स्कूल समुदाय का हिस्सा बनकर आप कितने खुश हैं?' }
};

const CAPTIONS = [
  { en: '1 / 5 — Needs a lot of care', hi: '1 / 5 — बहुत सुधार की आवश्यकता' },
  { en: '2 / 5 — Could be better', hi: '2 / 5 — थोड़ा बेहतर हो सकता है' },
  { en: '3 / 5 — Fair & steady', hi: '3 / 5 — ठीक-ठाक' },
  { en: '4 / 5 — Supportive & good', hi: '4 / 5 — सहयोगी और अच्छा' },
  { en: '5 / 5 — Truly awesome!', hi: '5 / 5 — सचमुच शानदार!' }
];

const id = localStorage.getItem('id') || '';
const isGuest = !id || localStorage.getItem('happitude_guest') === 'true' || id.startsWith('guest_') || id.startsWith('local_');
const rawScoreStr = localStorage.getItem('score');
const happinessScore = (rawScoreStr === null || rawScoreStr === '' || isNaN(Number(rawScoreStr)))
  ? null
  : Math.round(Number(rawScoreStr) * 100);

let database = null;
let resultRef = null;
try {
  const app = initializeApp(firebaseConfig);
  database = getDatabase(app);
  if (id) resultRef = ref(database, 'result/' + id);
} catch {}

let questions = null;
let qIds = [];
const selections = {};
let idx = 0;
let done = false;

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const getLang = () => (window.HappitudeI18n ? window.HappitudeI18n.getLang() : 'en');
const qText = (q) => esc(getLang() === 'hi' && q.hi ? q.hi : q.question);

async function init() {
  const badge = document.getElementById('survey-mode-badge');
  if (database && !isGuest) {
    try {
      const snap = await Promise.race([
        get(ref(database, 'schoolSurvey/')),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500))
      ]);
      const data = snap && snap.val();
      if (data && typeof data === 'object' && Object.keys(data).length > 0) {
        questions = data;
        qIds = Object.keys(data);
        if (badge) { badge.className = 'hp-badge hp-badge-mint'; badge.textContent = getLang() === 'hi' ? '● लाइव सर्वेक्षण' : '● Live Survey'; }
        render();
        return;
      }
    } catch {}
  }
  questions = FALLBACK_SURVEY;
  qIds = Object.keys(FALLBACK_SURVEY);
  if (badge) { badge.className = 'hp-badge hp-badge-iris'; badge.textContent = getLang() === 'hi' ? '🔒 निजी मोड' : '🔒 Private Mode'; }
  render();
}

function render() {
  if (done || !qIds.length) return;
  const lang = getLang();
  const qid = qIds[idx];
  const selected = selections[qid];
  const pct = Math.round((idx / qIds.length) * 100);

  document.getElementById('survey-counter').textContent = lang === 'hi'
    ? `प्रश्न ${idx + 1} / ${qIds.length}`
    : `Question ${idx + 1} of ${qIds.length}`;
  document.getElementById('survey-progress-fill').style.width = `${pct}%`;

  const host = document.getElementById('quiz');
  host.innerHTML = `
    <div class="text-center">
      <span class="hp-badge mb-1">${lang === 'hi' ? `प्रश्न #${idx + 1}` : `Question #${idx + 1}`}</span>
      <h2 class="survey-q">${qText(questions[qid])}</h2>
      <div class="star-row" role="radiogroup" aria-label="Star rating 1 to 5">
        ${[0, 1, 2, 3, 4].map((v) => `
          <button type="button" class="star-btn ${selected !== undefined && v <= selected ? 'is-lit' : ''}" data-star="${v}" aria-label="${v + 1} stars" aria-pressed="${selected === v}">⭐</button>
        `).join('')}
      </div>
      <div class="star-caption" id="star-caption">${selected !== undefined ? (lang === 'hi' ? CAPTIONS[selected].hi : CAPTIONS[selected].en) : (lang === 'hi' ? 'रेट करने के लिए कोई सितारा चुनें' : 'Tap a star to rate')}</div>
    </div>
  `;

  host.querySelectorAll('.star-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.star);
      selections[qid] = val;
      host.querySelectorAll('.star-btn').forEach((b) => {
        const bv = Number(b.dataset.star);
        b.classList.toggle('is-lit', bv <= val);
        b.setAttribute('aria-pressed', bv === val ? 'true' : 'false');
      });
      document.getElementById('star-caption').textContent = lang === 'hi' ? CAPTIONS[val].hi : CAPTIONS[val].en;
      if (window.HappitudeAudio) window.HappitudeAudio.playChime(440 + val * 85, 0.35, 0.09);
    });
  });

  document.getElementById('prev').style.display = idx > 0 ? 'inline-flex' : 'none';
  document.getElementById('next').style.display = idx < qIds.length - 1 ? 'inline-flex' : 'none';
  document.getElementById('submit').style.display = idx === qIds.length - 1 ? 'inline-flex' : 'none';
}

function finish() {
  done = true;
  if (database && resultRef && !isGuest) {
    try { update(resultRef, { survey: selections }).catch(() => {}); } catch {}
  }
  // Safe targeted cleanup — NEVER call localStorage.clear()!
  localStorage.removeItem('id');
  localStorage.removeItem('score');
  localStorage.removeItem('happitude_guest');

  const lang = getLang();
  const values = Object.values(selections);
  const avgStars = values.length ? (values.reduce((a, b) => a + b + 1, 0) / values.length).toFixed(1) : '—';

  document.getElementById('survey-progress-fill').style.width = '100%';
  document.getElementById('survey-controls').style.display = 'none';
  document.getElementById('survey-counter').textContent = lang === 'hi' ? 'धन्यवाद!' : 'Thank you!';
  document.getElementById('quiz').innerHTML = `
    <div class="text-center" style="padding:1rem 0">
      <div style="font-size:3.6rem;margin-bottom:0.5rem">🎉</div>
      <h2>${lang === 'hi' ? 'आपकी राय हमारे लिए अनमोल है!' : 'Thank You for Sharing Your Voice!'}</h2>
      <p style="max-width:520px;margin:0.6rem auto 1.4rem">
        ${lang === 'hi'
          ? `स्कूल रेटिंग औसत: <strong>${avgStars} / 5 ⭐</strong>${happinessScore !== null ? ` · खुशी स्कोर: <strong>${happinessScore}/100</strong>` : ''}`
          : `School rating average: <strong>${avgStars} / 5 ⭐</strong>${happinessScore !== null ? ` · Happiness score: <strong>${happinessScore}/100</strong>` : ''}`}
      </p>
      <div class="flex-center">
        <a class="hp-btn hp-btn-primary" href="insights.html">📊 ${lang === 'hi' ? 'इनसाइट्स देखें' : 'View Live Insights'}</a>
        <a class="hp-btn hp-btn-secondary" href="mood-tracker.html">🌱 ${lang === 'hi' ? 'मूड बगीचा' : 'Mood Garden'}</a>
        <a class="hp-btn hp-btn-ghost" href="activities.html">🎯 ${lang === 'hi' ? 'गतिविधियाँ' : 'Explore Activities'}</a>
      </div>
    </div>
  `;

  window.HappitudeCore?.addXP(20, 'Completed School Environment Survey!', 'स्कूल सर्वेक्षण पूरा करने के लिए!');
  window.Happitude3D?.burstConfetti({ count: 60 });
  window.HappitudeAudio?.playBowl(330, 2.5, 0.12);
}

document.addEventListener('DOMContentLoaded', () => {
  init();
  document.getElementById('next')?.addEventListener('click', () => {
    if (selections[qIds[idx]] === undefined) {
      window.HappitudeCore?.toast(getLang() === 'hi' ? 'कृपया पहले एक सितारा चुनें!' : 'Please tap a star rating first!', 'warning');
      return;
    }
    idx = Math.min(qIds.length - 1, idx + 1);
    render();
  });
  document.getElementById('prev')?.addEventListener('click', () => {
    idx = Math.max(0, idx - 1);
    render();
  });
  document.getElementById('submit')?.addEventListener('click', () => {
    if (selections[qIds[idx]] === undefined) {
      window.HappitudeCore?.toast(getLang() === 'hi' ? 'कृपया पहले एक सितारा चुनें!' : 'Please tap a star rating first!', 'warning');
      return;
    }
    finish();
  });
  document.addEventListener('happitude:langchange', () => { if (!done && questions) render(); });
});
