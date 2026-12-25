/* ==========================================================================
   HAPPITUDE LOGIN & GUEST MODE CONTROLLER v2.0
   - Preserves exact Firebase schema: states, regions/<state>, result/<id>/info
   - Fixes legacy bugs: selectedClass validation, #help-school clearing,
     always updates localStorage class on re-login, awaits db.set before nav
   - Adds private Guest / Offline Mode + graceful fallback state list
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.9.2/firebase-app.js";
import * as db from "https://www.gstatic.com/firebasejs/9.9.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDRHTl7hx5umlfi2HFnXt2kCDbNZPCw4iI",
  authDomain: "happiness-f3909.firebaseapp.com",
  projectId: "happiness-f3909",
  storageBucket: "happiness-f3909.appspot.com",
  messagingSenderId: "833703649555",
  appId: "1:833703649555:web:c56123255b7bb49e023ae6",
  databaseURL: "https://happiness-f3909-default-rtdb.firebaseio.com/"
};

const FALLBACK_STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Gujarat', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
];

let app = null;
let database = null;
let regionsRef = null;
let firebaseReady = false;

try {
  app = initializeApp(firebaseConfig);
  database = db.getDatabase(app);
  regionsRef = db.ref(database, 'regions');
  firebaseReady = true;
} catch {
  firebaseReady = false;
}

function getLang() {
  return window.HappitudeI18n ? window.HappitudeI18n.getLang() : 'en';
}

function setStates(list) {
  const sel = document.getElementById('select-state');
  if (!sel) return;
  const placeholder = getLang() === 'hi' ? 'अपना राज्य चुनें' : 'Select your state';
  sel.innerHTML = `<option value="" data-default="true">${placeholder}</option>`;
  list.forEach((st) => {
    const opt = document.createElement('option');
    opt.value = st;
    opt.textContent = st;
    sel.appendChild(opt);
  });
}

async function initStates() {
  if (firebaseReady) {
    try {
      const snap = await Promise.race([
        db.get(db.ref(database, 'states')),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500))
      ]);
      const val = snap && snap.val();
      const states = Array.isArray(val) ? val.filter(Boolean) : (val ? Object.values(val).filter(Boolean) : []);
      if (states.length) {
        setStates(states);
        return;
      }
    } catch { /* fall back gracefully */ }
  }
  setStates(FALLBACK_STATES);
}

async function loadDistricts(state) {
  const box = document.getElementById('district-box');
  const sel = document.getElementById('select-district');
  if (!box || !sel) return;
  const placeholder = getLang() === 'hi' ? 'ज़िला चुनें' : 'Select district';
  sel.innerHTML = `<option value="" data-default="true">${placeholder}</option>`;

  if (firebaseReady) {
    try {
      const snap = await Promise.race([
        db.get(db.child(regionsRef, state)),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
      ]);
      const val = snap && snap.val();
      const districts = Array.isArray(val) ? val.filter(Boolean) : (val ? Object.values(val).filter(Boolean) : []);
      if (districts.length) {
        districts.forEach((d) => {
          const opt = document.createElement('option');
          opt.value = d;
          opt.textContent = d;
          sel.appendChild(opt);
        });
        box.classList.remove('is-hidden');
        return;
      }
    } catch { /* fallback below */ }
  }
  const opt = document.createElement('option');
  opt.value = 'General';
  opt.textContent = 'General / Other';
  sel.appendChild(opt);
  sel.value = 'General';
  box.classList.remove('is-hidden');
}

function showErr(id, show) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('is-visible', !!show);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.addEventListener('DOMContentLoaded', () => {
  initStates();

  const inputName = document.getElementById('input-name');
  const inputEmail = document.getElementById('input-email');
  const inputSchool = document.getElementById('input-school');
  const selectClass = document.getElementById('select-class');
  const selectState = document.getElementById('select-state');
  const selectDistrict = document.getElementById('select-district');
  const submitBtn = document.getElementById('login-button');
  const guestBtn = document.getElementById('guest-button');
  const audio = document.getElementById('login-audio');
  const musicBtn = document.getElementById('toggle-calm-music');

  inputName?.addEventListener('input', () => showErr('help-name', false));
  inputEmail?.addEventListener('input', () => showErr('help-email', false));
  inputSchool?.addEventListener('input', () => showErr('help-school', false));
  selectClass?.addEventListener('change', () => showErr('help-class', false));
  selectDistrict?.addEventListener('change', () => showErr('help-district', false));
  selectState?.addEventListener('change', () => {
    showErr('help-state', false);
    if (!selectState.value) {
      document.getElementById('district-box')?.classList.add('is-hidden');
      return;
    }
    loadDistricts(selectState.value);
  });

  // Optional calm music toggle (no forced autoplay!)
  musicBtn?.addEventListener('click', async () => {
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        musicBtn.setAttribute('aria-pressed', 'true');
        musicBtn.innerHTML = `🔇 <span>${window.HappitudeI18n.t('login.audioOn')}</span>`;
      } catch {
        window.HappitudeCore?.toast(getLang() === 'hi' ? 'संगीत चलाने में समस्या हुई।' : 'Could not start audio playback.', 'warning');
      }
    } else {
      audio.pause();
      musicBtn.setAttribute('aria-pressed', 'false');
      musicBtn.innerHTML = `🎵 <span>${window.HappitudeI18n.t('login.audioOff')}</span>`;
    }
  });

  // Private Guest Mode
  guestBtn?.addEventListener('click', () => {
    const classChoice = selectClass.value || '5-8';
    localStorage.setItem('id', 'guest_' + Date.now());
    localStorage.setItem('class', classChoice);
    localStorage.setItem('happitude_guest', 'true');
    window.location.href = 'mentalHealth.html';
  });

  // Form submit
  document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (inputName.value || '').trim();
    const email = (inputEmail.value || '').trim();
    const school = (inputSchool.value || '').trim();
    const classChoice = selectClass.value;
    const state = selectState.value;
    const district = selectDistrict.value || 'General';

    let hasErr = false;
    if (!name) { showErr('help-name', true); hasErr = true; }
    if (!isValidEmail(email)) { showErr('help-email', true); hasErr = true; }
    if (!school) { showErr('help-school', true); hasErr = true; }
    if (!classChoice) { showErr('help-class', true); hasErr = true; }
    if (!state) { showErr('help-state', true); hasErr = true; }
    const distBoxVisible = !document.getElementById('district-box')?.classList.contains('is-hidden');
    if (distBoxVisible && !selectDistrict.value) { showErr('help-district', true); hasErr = true; }
    if (hasErr) {
      window.HappitudeCore?.toast(getLang() === 'hi' ? 'कृपया सभी आवश्यक जानकारी भरें।' : 'Please fill in all required fields.', 'warning');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>${getLang() === 'hi' ? 'सहेजा जा रहा है...' : 'Starting...'}</span>`;

    const payload = { name, email, school, state, district, class: classChoice };
    let id = localStorage.getItem('id');
    if (!id || id.startsWith('guest_')) id = null;

    localStorage.setItem('happitude_guest', 'false');
    localStorage.setItem('class', classChoice);
    localStorage.setItem('happitude_profile', JSON.stringify({ state, school, classChoice }));

    if (firebaseReady) {
      try {
        let resultRef;
        if (!id) {
          resultRef = db.push(db.ref(database, 'result'));
          id = resultRef.key;
        } else {
          resultRef = db.ref(database, 'result/' + id);
        }
        localStorage.setItem('id', id);
        await Promise.race([
          db.set(resultRef, { info: payload }),
          new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500))
        ]);
      } catch {
        // Proceed seamlessly in local mode if Firebase rejects/offline
        if (!id) {
          id = 'local_' + Date.now();
          localStorage.setItem('id', id);
        }
        localStorage.setItem('happitude_guest', 'true');
      }
    } else {
      localStorage.setItem('id', id || ('local_' + Date.now()));
      localStorage.setItem('happitude_guest', 'true');
    }

    window.location.href = 'mentalHealth.html';
  });
});
