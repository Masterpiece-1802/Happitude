/* ==========================================================================
   HAPPITUDE ASSESSMENT CONTROLLER v2.0
   - Preserves Firebase happinessTestTemp/<class> weighted scoring formula
   - Fixes null crash on first user in updateAverage & updateAverageSchool
   - Saves localStorage "score" for schoolSurvey, activities & meditation
   - Adds curated bilingual fallback questions for Guest/Offline mode
   - Keyboard shortcuts (1–5 + Enter), Read Aloud, animated 3D score gauge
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

const FALLBACK_QUESTIONS = {
  q1: { question: 'How happy and cheerful did you feel this past week?', hi: 'पिछले सप्ताह आप कितने खुश और प्रसन्न महसूस कर रहे थे?', weight: 2, invert: false },
  q2: { question: 'How excited were you to learn new things or go to school?', hi: 'नई चीज़ें सीखने या स्कूल जाने के लिए आप कितने उत्साहित थे?', weight: 1.5, invert: false },
  q3: { question: 'How supported and understood do you feel by friends or family?', hi: 'दोस्तों या परिवार से आपको कितना सहयोग और अपनापन महसूस होता है?', weight: 2, invert: false },
  q4: { question: 'How often did you feel overwhelmed, worried, or stressed lately?', hi: 'हाल ही में आप कितनी बार तनाव या चिंता महसूस कर रहे थे?', weight: 1.5, invert: true },
  q5: { question: 'How well did you sleep and feel rested in the morning?', hi: 'आपकी नींद कैसी रही और सुबह आप कितने तरोताज़ा उठे?', weight: 1.5, invert: false },
  q6: { question: 'How confident do you feel about handling challenges ahead?', hi: 'आने वाली चुनौतियों का सामना करने में आप कितने आत्मविश्वासी महसूस करते हैं?', weight: 1.5, invert: false },
  q7: { question: 'How often did you take time to play, relax, or do something you love?', hi: 'आपने खेलने, आराम करने या अपनी पसंद का काम करने के लिए कितना समय निकाला?', weight: 1, invert: false },
  q8: { question: 'Overall, how proud are you of the effort you put in this week?', hi: 'कुल मिलाकर, इस सप्ताह अपनी मेहनत पर आपको कितना गर्व है?', weight: 1, invert: false }
};

const EMOJI_OPTIONS = [
  { emoji: '☹️', en: 'Very Low', hi: 'बहुत कम' },
  { emoji: '🙁', en: 'Low', hi: 'कम' },
  { emoji: '😐', en: 'Neutral', hi: 'सामान्य' },
  { emoji: '😊', en: 'Good', hi: 'अच्छा' },
  { emoji: '😄', en: 'Great', hi: 'बहुत बढ़िया' }
];

const id = localStorage.getItem('id') || ('guest_' + Date.now());
if (!localStorage.getItem('id')) localStorage.setItem('id', id);
const classChoice = localStorage.getItem('class') || '5-8';
const isGuest = localStorage.getItem('happitude_guest') === 'true' || id.startsWith('guest_') || id.startsWith('local_');

let database = null;
let resultRef = null;
let infoRef = null;
try {
  const app = initializeApp(firebaseConfig);
  database = getDatabase(app);
  resultRef = ref(database, 'result/' + id);
  infoRef = ref(database, 'result/' + id + '/info');
} catch { /* offline mode */ }

let questions = null;
let questionIds = [];
const selections = {};
const maxScore = 5;
let currentIndex = 0;
let finished = false;

function getLang() {
  return window.HappitudeI18n ? window.HappitudeI18n.getLang() : 'en';
}

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function safeFbKey(s) {
  return String(s || '').replace(/[.#$\[\]/]/g, ' ').trim();
}

function getQText(q) {
  return (getLang() === 'hi' && q.hi) ? q.hi : q.question;
}

function setModeBadge(live) {
  const badge = document.getElementById('quiz-mode-badge');
  if (!badge) return;
  const lang = getLang();
  if (live) {
    badge.className = 'hp-badge hp-badge-mint';
    badge.textContent = lang === 'hi' ? `● लाइव (${classChoice})` : `● Live (${classChoice})`;
  } else {
    badge.className = 'hp-badge hp-badge-iris';
    badge.textContent = lang === 'hi' ? `🔒 निजी मोड (${classChoice})` : `🔒 Private Mode (${classChoice})`;
  }
}

async function loadQuestions() {
  if (database && !isGuest) {
    try {
      const snap = await Promise.race([
        get(ref(database, 'happinessTestTemp/' + classChoice)),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500))
      ]);
      const data = snap && snap.val();
      if (data && typeof data === 'object' && Object.keys(data).length > 0) {
        questions = data;
        questionIds = Object.keys(data);
        setModeBadge(true);
        displayQuestion();
        return;
      }
    } catch { /* fallback below */ }
  }
  questions = FALLBACK_QUESTIONS;
  questionIds = Object.keys(FALLBACK_QUESTIONS);
  setModeBadge(false);
  displayQuestion();
}

function getSelectedValue() {
  const checked = document.querySelector('input[name="answer"]:checked');
  return checked ? Number(checked.value) : NaN;
}

function displayQuestion() {
  if (finished || !questionIds.length) return;
  const lang = getLang();
  const qId = questionIds[currentIndex];
  const q = questions[qId];
  const pct = Math.round((currentIndex / questionIds.length) * 100);

  document.getElementById('quiz-counter').textContent = lang === 'hi'
    ? `प्रश्न ${currentIndex + 1} / ${questionIds.length}`
    : `Question ${currentIndex + 1} of ${questionIds.length}`;
  document.getElementById('quiz-progress-fill').style.width = `${pct}%`;
  document.getElementById('quiz-progress-bar').setAttribute('aria-valuenow', String(pct));

  const quizEl = document.getElementById('quiz');
  quizEl.innerHTML = `
    <div>
      <span class="hp-badge mb-1">${lang === 'hi' ? `प्रश्न #${currentIndex + 1}` : `Question #${currentIndex + 1}`}</span>
      <h2 class="quiz-question-text">${esc(getQText(q))}</h2>
      <div class="quiz-options" role="radiogroup" aria-label="Mood rating">
        ${EMOJI_OPTIONS.map((opt, idx) => `
          <label class="quiz-opt">
            <input type="radio" name="answer" value="${idx}" ${selections[qId] === idx ? 'checked' : ''} />
            <span class="quiz-opt-face">
              <span class="emoji" aria-hidden="true">${opt.emoji}</span>
              <span class="lbl">${lang === 'hi' ? opt.hi : opt.en}</span>
            </span>
          </label>
        `).join('')}
      </div>
    </div>
  `;

  quizEl.querySelectorAll('input[name="answer"]').forEach((inp) => {
    inp.addEventListener('change', () => {
      selections[qId] = Number(inp.value);
      if (window.HappitudeAudio) window.HappitudeAudio.playChime(380 + Number(inp.value) * 75, 0.35, 0.08);
    });
  });

  document.getElementById('prev').style.display = currentIndex > 0 ? 'inline-flex' : 'none';
  document.getElementById('next').style.display = currentIndex < questionIds.length - 1 ? 'inline-flex' : 'none';
  document.getElementById('submit').style.display = currentIndex === questionIds.length - 1 ? 'inline-flex' : 'none';
}

function saveToFirebase(weightedMean) {
  if (!database || isGuest) return;
  try {
    update(resultRef, { question: selections }).catch(() => {});
    update(infoRef, { score: Math.round(weightedMean * 100) }).catch(() => {});
    get(infoRef).then((snap) => {
      const info = snap && snap.val();
      if (!info) return;
      const stateKey = safeFbKey(info.state);
      const schoolKey = safeFbKey(info.school);
      if (stateKey) updateAverage(ref(database, 'average/state/' + stateKey), weightedMean);
      if (schoolKey) updateAverage(ref(database, 'average/school/' + schoolKey), weightedMean);
    }).catch(() => {});
  } catch {}
}

function updateAverage(averageRef, score) {
  get(averageRef).then((snap) => {
    const cur = (snap && snap.val()) || {};
    const users = Number(cur.totalUsers) || 0;
    const avg = Number(cur.averageScore) || 0;
    const newTotal = users + 1;
    const newAvg = Number(((avg * users + score * 100) / newTotal).toFixed(2));
    update(averageRef, { totalUsers: newTotal, averageScore: newAvg });
  }).catch(() => {});
}

function displayResult(weightedMean) {
  finished = true;
  const score100 = Math.round(weightedMean * 100);
  localStorage.setItem('score', String(weightedMean));
  localStorage.setItem('happitude_last_score', String(score100));

  document.getElementById('quiz-progress-fill').style.width = '100%';
  document.getElementById('quiz-progress-bar').setAttribute('aria-valuenow', '100');
  document.getElementById('quiz-controls').style.display = 'none';

  const lang = getLang();
  const r = 78;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score100 / 100) * circ;

  let tierEn, tierHi, msgEn, msgHi, color;
  if (score100 >= 75) {
    tierEn = 'Thriving & Bright! 🌟'; tierHi = 'शानदार और प्रसन्न! 🌟';
    msgEn = 'You are carrying wonderful energy this week. Keep nurturing your joy, celebrate small wins, and spread kindness to friends!';
    msgHi = 'इस सप्ताह आपकी ऊर्जा अद्भुत है। अपनी खुशी को सहेजें और दोस्तों के साथ मुस्कान बाँटें!';
    color = '#10b981';
  } else if (score100 >= 50) {
    tierEn = 'Steady & Growing 🌱'; tierHi = 'संतुलित और प्रगतिशील 🌱';
    msgEn = 'You are navigating life thoughtfully. A short breathing break, fun mini-game, or gratitude note can give your week an extra lift!';
    msgHi = 'आप अच्छी तरह आगे बढ़ रहे हैं। थोड़ी गहरी श्वास, खेल या आभार डायरी से आपका दिन और बेहतर बनेगा!';
    color = '#0ea5e9';
  } else {
    tierEn = 'Be Extra Gentle Today 💚'; tierHi = 'आज खुद के प्रति दयालु रहें 💚';
    msgEn = 'Thank you for checking in honestly — that takes real courage. Please pause for a calm breath, talk to someone you trust, or call Tele-MANAS (14416) / CHILDLINE (1098).';
    msgHi = 'ईमानदारी से चेक-इन करने के लिए धन्यवाद। कृपया एक शांत विराम लें, किसी भरोसेमंद से बात करें, या 14416 / 1098 पर निःशुल्क कॉल करें।';
    color = '#f59e0b';
  }

  document.getElementById('quiz-counter').textContent = lang === 'hi' ? 'पूर्ण!' : 'Complete!';
  document.getElementById('quiz').innerHTML = `
    <div class="text-center">
      <div class="hp-gauge">
        <svg viewBox="0 0 180 180" aria-hidden="true">
          <circle class="hp-gauge-bg" cx="90" cy="90" r="${r}"></circle>
          <circle class="hp-gauge-arc" id="result-arc" cx="90" cy="90" r="${r}" stroke="${color}" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"></circle>
        </svg>
        <div class="hp-gauge-center">
          <span class="hp-gauge-score" style="color:${color}">${score100}</span>
          <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted)">/ 100</span>
        </div>
      </div>

      <h2 style="font-size:1.7rem;margin-bottom:0.5rem">${lang === 'hi' ? tierHi : tierEn}</h2>
      <p style="max-width:560px;margin:0 auto 1.3rem">${lang === 'hi' ? msgHi : msgEn}</p>

      <div class="flex-center mb-3">
        <a class="hp-btn hp-btn-primary" href="schoolSurvey.html">🏫 ${lang === 'hi' ? 'स्कूल सर्वेक्षण दें' : 'Take School Survey'}</a>
        <a class="hp-btn hp-btn-secondary" href="insights.html">📊 ${lang === 'hi' ? 'इनसाइट्स देखें' : 'Explore Insights'}</a>
        <button type="button" class="hp-btn hp-btn-ghost" onclick="window.print()">🖨️ ${lang === 'hi' ? 'प्रिंट करें' : 'Print Summary'}</button>
        <a class="hp-btn hp-btn-ghost" href="login.html">🔄 ${lang === 'hi' ? 'फिर से दें' : 'Retake'}</a>
      </div>

      <div class="quiz-rec-grid">
        <a class="quiz-rec-card" href="meditation.html"><strong>🧘 ${lang === 'hi' ? '3D श्वास अभ्यास' : '3D Breathing'}</strong><p style="margin:4px 0 0;font-size:0.83rem">${lang === 'hi' ? '2 मिनट में मन शांत करें' : 'Calm your mind in 2 mins'}</p></a>
        <a class="quiz-rec-card" href="games.html"><strong>🎮 ${lang === 'hi' ? 'मिनी-गेम्स' : 'Mini-Games'}</strong><p style="margin:4px 0 0;font-size:0.83rem">${lang === 'hi' ? 'मज़ेदार शांत खेल खेलें' : 'Play joyful calm games'}</p></a>
        <a class="quiz-rec-card" href="support.html"><strong>💚 ${lang === 'hi' ? 'सहायता व हेल्पलाइन' : 'Support & Helplines'}</strong><p style="margin:4px 0 0;font-size:0.83rem">${lang === 'hi' ? '14416 · 1098 · ग्राउंडिंग' : '14416 · 1098 · Grounding'}</p></a>
      </div>
    </div>
  `;

  requestAnimationFrame(() => {
    setTimeout(() => {
      const arc = document.getElementById('result-arc');
      if (arc) arc.style.strokeDashoffset = String(offset);
    }, 80);
  });

  if (window.HappitudeCore) {
    window.HappitudeCore.addXP(25, 'Completed your Happiness Assessment!', 'खुशी परीक्षण पूरा करने के लिए!');
  }
  if (score100 >= 50 && window.Happitude3D) {
    window.Happitude3D.burstConfetti({ count: 65 });
  }
  if (window.HappitudeAudio) window.HappitudeAudio.playBowl(264, 3.0, 0.13);
}

function handleSubmit() {
  const qId = questionIds[currentIndex];
  const val = getSelectedValue();
  if (!isNaN(val)) selections[qId] = val;
  if (isNaN(selections[qId])) {
    window.HappitudeCore?.toast(getLang() === 'hi' ? 'कृपया एक उत्तर चुनें!' : 'Please select an emotion first!', 'warning');
    return;
  }
  let sumWeight = 0;
  let weightedTotal = 0;
  questionIds.forEach((qid) => {
    const item = questions[qid];
    const w = Number(item.weight) || 1;
    const sel = Number(selections[qid]) || 0;
    sumWeight += w;
    weightedTotal += ((item.invert ? maxScore - sel : sel + 1) / 5) * w;
  });
  const weightedMean = sumWeight > 0 ? Number((weightedTotal / sumWeight).toFixed(2)) : 0.5;
  saveToFirebase(weightedMean);
  displayResult(weightedMean);
}

document.addEventListener('DOMContentLoaded', () => {
  loadQuestions();

  document.getElementById('next')?.addEventListener('click', () => {
    const qId = questionIds[currentIndex];
    const val = getSelectedValue();
    if (!isNaN(val)) selections[qId] = val;
    if (isNaN(selections[qId])) {
      window.HappitudeCore?.toast(getLang() === 'hi' ? 'कृपया आगे बढ़ने से पहले एक विकल्प चुनें!' : 'Please pick an emotion before continuing!', 'warning');
      return;
    }
    currentIndex = Math.min(questionIds.length - 1, currentIndex + 1);
    displayQuestion();
  });

  document.getElementById('prev')?.addEventListener('click', () => {
    const qId = questionIds[currentIndex];
    const val = getSelectedValue();
    if (!isNaN(val)) selections[qId] = val;
    currentIndex = Math.max(0, currentIndex - 1);
    displayQuestion();
  });

  document.getElementById('submit')?.addEventListener('click', handleSubmit);

  document.getElementById('speak-question')?.addEventListener('click', () => {
    const q = questions && questions[questionIds[currentIndex]];
    if (q && window.HappitudeCore) window.HappitudeCore.speak(getQText(q), getLang());
  });

  // Keyboard shortcuts 1–5 + Enter
  document.addEventListener('keydown', (e) => {
    if (finished || !questionIds.length) return;
    if (['1', '2', '3', '4', '5'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const inp = document.querySelector(`input[name="answer"][value="${idx}"]`);
      if (inp) {
        inp.checked = true;
        inp.dispatchEvent(new Event('change'));
      }
    } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
      if (currentIndex < questionIds.length - 1) document.getElementById('next')?.click();
      else document.getElementById('submit')?.click();
    }
  });

  document.addEventListener('happitude:langchange', () => {
    if (!finished && questions) {
      setModeBadge(!isGuest && database !== null && questions !== FALLBACK_QUESTIONS);
      displayQuestion();
    }
  });
});
