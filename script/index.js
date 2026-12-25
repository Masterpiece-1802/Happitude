/* ==========================================================================
   HAPPITUDE HOME PAGE CONTROLLER v2.0
   - Fixes legacy #navbar null crash
   - Interactive 3D Quick Mood Check with instant tips & Web Audio chimes
   - Live Firebase Community Pulse stats (read-only) with graceful fallback
   - Bilingual Daily Quote carousel with Copy & Read-Aloud
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-app.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-database.js";

const MOOD_TIPS = {
  joy: {
    face: '😄', freq: 659,
    en: 'Awesome energy! Share a kind word or save this happy moment in your Gratitude Journal.',
    hi: 'वाह, शानदार ऊर्जा! किसी को अच्छा शब्द कहें या इस खुशी को अपनी आभार डायरी में लिखें।',
    link: 'journal.html', btnEn: 'Write Gratitude →', btnHi: 'आभार लिखें →'
  },
  calm: {
    face: '😌', freq: 528,
    en: 'Peace looks great on you. Keep that flow with soothing rain & ocean sounds.',
    hi: 'शांति आप पर बहुत अच्छी लग रही है। बारिश और समुद्र की ध्वनियों के साथ इसे बनाए रखें।',
    link: 'music.html', btnEn: 'Open Sound Studio →', btnHi: 'ध्वनि स्टूडियो खोलें →'
  },
  okay: {
    face: '😐', freq: 440,
    en: 'An okay day is a steady start! Try a quick 60-second playful game or stretch.',
    hi: 'सामान्य दिन भी अच्छी शुरुआत है! एक हल्का खेल या स्ट्रेच आज़माएँ।',
    link: 'games.html', btnEn: 'Play Mini-Games →', btnHi: 'खेल खेलें →'
  },
  worried: {
    face: '😟', freq: 396,
    en: 'Take one slow breath with me. Inhale 4… hold 4… exhale 4. Try our 3D breathing orb.',
    hi: 'मेरे साथ एक गहरी साँस लें। 4 तक अंदर… 4 रोकें… 4 छोड़ें। 3D श्वास ऑर्ब आज़माएँ।',
    link: 'meditation.html', btnEn: 'Start 3D Breathing →', btnHi: '3D श्वास शुरू करें →'
  },
  tired: {
    face: '😴', freq: 352,
    en: 'Rest is a superpower. Drink a glass of water, stretch gently, and pause for 2 minutes.',
    hi: 'आराम करना भी एक महाशक्ति है। एक गिलास पानी पिएँ और हल्का योग स्ट्रेच करें।',
    link: 'tips.html', btnEn: 'Healthy Energy Tips →', btnHi: 'ऊर्जा के सुझाव →'
  },
  sad: {
    face: '🥺', freq: 417,
    en: 'It is okay to feel low. You matter so much. Try our gentle grounding tool or talk to someone kind.',
    hi: 'उदास महसूस करना सामान्य है। आप बहुत अनमोल हैं। हमारा ग्राउंडिंग अभ्यास या हेल्पलाइन देखें।',
    link: 'support.html', btnEn: 'Gentle Support →', btnHi: 'सहायता पाएँ →'
  }
};

const DAILY_QUOTES = [
  {
    en: 'There is some kind of sweet innocence in being human, in not having to be just happy or just sad — being able to be both at the same time.',
    hi: 'इंसान होने की यही सुंदरता है — हमें हर समय सिर्फ़ खुश या सिर्फ़ उदास होने की ज़रूरत नहीं, हम दोनों भावनाओं को समझ सकते हैं।',
    authorEn: 'Happitude Collection', authorHi: 'हैप्पीट्यूड संग्रह'
  },
  {
    en: 'You are braver than you believe, stronger than you seem, and smarter than you think.',
    hi: 'आप जितना सोचते हैं उससे कहीं अधिक बहादुर, मजबूत और समझदार हैं।',
    authorEn: 'A.A. Milne', authorHi: 'ए.ए. मिल्ने'
  },
  {
    en: 'Happiness is a habit we can practice a little bit every single day — starting with kindness to ourselves.',
    hi: 'खुशी एक ऐसी आदत है जिसका अभ्यास हम रोज़ थोड़ा-थोड़ा कर सकते हैं — खुद के प्रति दयालु होकर।',
    authorEn: 'Happitude Mindful Guide', authorHi: 'हैप्पीट्यूड माइंडफुल गाइड'
  },
  {
    en: 'Small steps forward still move mountains over time. Celebrate your effort today!',
    hi: 'छोटे-छोटे कदम भी एक दिन बड़े बदलाव लाते हैं। आज अपनी कोशिश का जश्न मनाएँ!',
    authorEn: 'Student Wellness Motto', authorHi: 'विद्यार्थी कल्याण मंत्र'
  },
  {
    en: 'Be so happy that when others look at you, they become happy too.',
    hi: 'इतने खुश रहें कि जब दूसरे आपको देखें, तो वे भी मुस्कुरा उठें।',
    authorEn: 'Harbhajan Singh Yogi', authorHi: 'हरभजन सिंह योगी'
  }
];

let selectedMood = null;
let quoteIdx = 0;

function getLang() {
  return window.HappitudeI18n ? window.HappitudeI18n.getLang() : 'en';
}

function updateXP() {
  const el = document.getElementById('home-xp-val');
  if (el && window.HappitudeCore) {
    el.textContent = window.HappitudeCore.getXP().points;
  }
}

function renderMoodTip(key) {
  const info = MOOD_TIPS[key];
  if (!info) return;
  const lang = getLang();
  const face = document.getElementById('home-mood-face');
  const tip = document.getElementById('home-mood-tip');
  const action = document.getElementById('home-mood-action');
  if (face) {
    face.textContent = info.face;
    face.parentElement.style.transform = 'scale(1.14) rotate(6deg)';
    setTimeout(() => { face.parentElement.style.transform = ''; }, 360);
  }
  if (tip) tip.textContent = lang === 'hi' ? info.hi : info.en;
  if (action) {
    action.innerHTML = `<a class="hp-btn hp-btn-primary hp-btn-sm" href="${info.link}">${lang === 'hi' ? info.btnHi : info.btnEn}</a>`;
  }
}

function renderQuote() {
  const q = DAILY_QUOTES[quoteIdx];
  const lang = getLang();
  const qt = document.getElementById('home-daily-quote');
  const qa = document.getElementById('home-daily-author');
  if (qt) qt.textContent = `"${lang === 'hi' ? q.hi : q.en}"`;
  if (qa) qa.textContent = `— ${lang === 'hi' ? q.authorHi : q.authorEn}`;
}

function animateNum(el, target, suffix = '') {
  if (!el) return;
  const start = performance.now();
  const dur = 1100;
  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = target * eased;
    el.textContent = (Number.isInteger(target) ? Math.round(val).toLocaleString() : val.toFixed(1)) + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

async function loadCommunityStats() {
  const elUsers = document.getElementById('stat-users');
  const elStates = document.getElementById('stat-states');
  const elAvg = document.getElementById('stat-avg');
  const elNote = document.getElementById('stat-source-note');
  const lang = getLang();

  const firebaseConfig = {
    apiKey: "AIzaSyDRHTl7hx5umlfi2HFnXt2kCDbNZPCw4iI",
    authDomain: "happiness-f3909.firebaseapp.com",
    projectId: "happiness-f3909",
    storageBucket: "happiness-f3909.appspot.com",
    messagingSenderId: "833703649555",
    appId: "1:833703649555:web:c56123255b7bb49e023ae6",
    databaseURL: "https://happiness-f3909-default-rtdb.firebaseio.com/"
  };

  try {
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);
    const snap = await Promise.race([
      get(ref(db, 'average/state')),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500))
    ]);
    const val = snap && snap.val();
    if (val && typeof val === 'object') {
      const entries = Object.values(val).filter(Boolean);
      const totalUsers = entries.reduce((sum, x) => sum + (Number(x.totalUsers) || 0), 0);
      const validScores = entries.filter((x) => Number(x.averageScore) > 0);
      const avgScore = validScores.length
        ? validScores.reduce((s, x) => s + Number(x.averageScore), 0) / validScores.length
        : 0;
      animateNum(elUsers, totalUsers, '+');
      animateNum(elStates, entries.length, '');
      animateNum(elAvg, Math.round(avgScore), '%');
      if (elNote) {
        elNote.textContent = lang === 'hi'
          ? 'स्रोत: लाइव गुमनाम समुदाय डेटा (Firebase)'
          : 'Source: Live anonymized community data (Firebase)';
      }
      return;
    }
  } catch {
    // Graceful fallback if offline / Firebase unreachable
  }
  animateNum(elUsers, 120, '+');
  animateNum(elStates, 8, '');
  animateNum(elAvg, 74, '%');
  if (elNote) {
    elNote.textContent = lang === 'hi'
      ? 'ऑफ़लाइन पूर्वावलोकन — लाइव डेटा के लिए इनसाइट्स खोलें'
      : 'Offline preview snapshot — open Insights for live Firebase charts';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateXP();
  renderQuote();
  loadCommunityStats();

  // Quick Mood Selector
  document.querySelectorAll('.home-mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mood;
      selectedMood = key;
      document.querySelectorAll('.home-mood-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderMoodTip(key);
      if (window.HappitudeAudio) window.HappitudeAudio.playChime(MOOD_TIPS[key].freq, 0.9, 0.12);
      if (window.HappitudeCore) {
        window.HappitudeCore.addXP(5, 'Checked in with your mood!', 'अपना मूड साझा करने के लिए!');
        updateXP();
      }
      if (key === 'joy' && window.Happitude3D) {
        const r = btn.getBoundingClientRect();
        window.Happitude3D.burstConfetti({ count: 28, x: r.left + r.width / 2, y: r.top });
      }
    });
  });

  // Daily Quote buttons
  document.getElementById('home-next-quote')?.addEventListener('click', () => {
    quoteIdx = (quoteIdx + 1) % DAILY_QUOTES.length;
    renderQuote();
    if (window.HappitudeAudio) window.HappitudeAudio.playChime(587, 0.6, 0.09);
  });
  document.getElementById('home-speak-quote')?.addEventListener('click', () => {
    const q = DAILY_QUOTES[quoteIdx];
    const lang = getLang();
    if (window.HappitudeCore) window.HappitudeCore.speak(lang === 'hi' ? q.hi : q.en, lang);
  });
  document.getElementById('home-copy-quote')?.addEventListener('click', async () => {
    const q = DAILY_QUOTES[quoteIdx];
    const lang = getLang();
    const text = `"${lang === 'hi' ? q.hi : q.en}" — ${lang === 'hi' ? q.authorHi : q.authorEn}`;
    try {
      await navigator.clipboard.writeText(text);
      window.HappitudeCore?.toast(lang === 'hi' ? 'उद्धरण कॉपी हो गया!' : 'Quote copied!', 'success');
    } catch {
      window.HappitudeCore?.toast(text, 'info');
    }
  });

  document.addEventListener('happitude:langchange', () => {
    renderQuote();
    if (selectedMood) renderMoodTip(selectedMood);
  });
});
