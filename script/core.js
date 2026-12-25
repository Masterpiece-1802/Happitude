/* ==========================================================================
   HAPPITUDE CORE SHELL v2.0
   Unified Header/Navbar, Footer, EN/HI Toggle, Dark/Light Theme,
   Accessibility Drawer (Font Scale, High Contrast, Reduced Motion, Dyslexia,
   Read-Aloud TTS), Global Quick Search (Cmd+K / /), Toast System,
   Scroll Reveal, Activity Sub-Nav, Local XP/Streak & Safe Storage Utilities
   ========================================================================== */

(function () {
  'use strict';

  const SEARCH_INDEX = [
    { url: 'index.html', icon: '🏠', en: 'Home', hi: 'होम', descEn: 'Welcome to Happitude & quick mood check', descHi: 'हैप्पीट्यूड होम और त्वरित मूड जांच', tags: 'home start welcome happiness' },
    { url: 'login.html', icon: '✨', en: 'Take Happiness Test', hi: 'खुशी परीक्षण लें', descEn: 'Register or guest mode for self-assessment', descHi: 'पंजीकरण या गेस्ट मोड में आत्म-मूल्यांकन', tags: 'quiz test assessment register login' },
    { url: 'schoolSurvey.html', icon: '🏫', en: 'School Environment Survey', hi: 'स्कूल वातावरण सर्वेक्षण', descEn: 'Rate safety, support & belonging at school', descHi: 'स्कूल की सुरक्षा और सहयोग को रेट करें', tags: 'school survey rating stars' },
    { url: 'insights.html', icon: '📊', en: 'Live Insights & Analytics', hi: 'लाइव इनसाइट्स व विश्लेषण', descEn: 'State & school happiness charts & export', descHi: 'राज्य और स्कूल खुशी चार्ट और रिपोर्ट', tags: 'insights charts analytics data state school' },
    { url: 'mood-tracker.html', icon: '🌱', en: 'Mood Tracker & Garden', hi: 'मूड ट्रैकर और बगीचा', descEn: 'Daily check-ins, trends & growing flower garden', descHi: 'दैनिक मूड चेक-इन, ट्रेंड और फूलों का बगीचा', tags: 'mood tracker garden streak emotion' },
    { url: 'journal.html', icon: '📔', en: 'Private Gratitude Journal', hi: 'निजी आभार डायरी', descEn: '100% browser-only safe journaling prompts', descHi: 'ब्राउज़र में सुरक्षित आभार और भावना डायरी', tags: 'journal diary gratitude writing prompts' },
    { url: 'activities.html', icon: '🎯', en: 'Wellness Activities Hub', hi: 'गतिविधियाँ केंद्र', descEn: 'Games, calm tools & interactive fun', descHi: 'खेल, शांत अभ्यास और मज़ेदार गतिविधियाँ', tags: 'activities hub games fun wellness' },
    { url: 'games.html', icon: '🎮', en: 'Mindful Mini-Games Arcade', hi: 'माइंडफुल मिनी-गेम्स', descEn: 'Bubble Pop, Emotion Match, Focus Flow, Word Puzzle', descHi: 'बबल पॉप, इमोशन मैच, फ़ोकस फ़्लो, शब्द पहेली', tags: 'games play arcade memory bubble puzzle stroop' },
    { url: 'meditation.html', icon: '🧘', en: 'Guided Meditation & Breathing', hi: 'ध्यान और श्वास अभ्यास', descEn: '3D breathing orb, Box & 4-7-8 calm patterns', descHi: '3D श्वास ऑर्ब, बॉक्स और 4-7-8 तकनीक', tags: 'meditation breathing calm relax sleep' },
    { url: 'yoga.html', icon: '🤸', en: 'Kids Yoga Adventures', hi: 'बच्चों का योगासन', descEn: 'Guided pose timer, SVG guides & videos', descHi: 'आसन टाइमर, चित्र मार्गदर्शन और वीडियो', tags: 'yoga poses stretch fitness tree bridge' },
    { url: 'music.html', icon: '🎵', en: 'Sound Studio & Ambient Mixer', hi: 'संगीत व शांत ध्वनि स्टूडियो', descEn: 'Mix Rain, Ocean, Forest & play instruments', descHi: 'बारिश, समुद्र, जंगल और वाद्य यंत्र बजाएँ', tags: 'music sound rain ocean piano guitar drums xylophone' },
    { url: 'podcast.html', icon: '🎙️', en: 'Audio Stories & Podcasts', hi: 'ऑडियो कहानियाँ और पॉडकास्ट', descEn: 'Narrated English/Hindi mindfulness stories', descHi: 'हिंदी/अंग्रेज़ी में सुखद कहानियाँ सुनें', tags: 'podcast audio story listen bedtime science' },
    { url: 'motivation.html', icon: '🚀', en: 'Motivation Station & Badges', hi: 'प्रेरणा स्टेशन और बैज', descEn: 'Daily challenges, affirmations & XP badges', descHi: 'दैनिक चुनौतियाँ, सकारात्मक वाक्य और बैज', tags: 'motivation badges challenges affirmations' },
    { url: 'quotes.html', icon: '💬', en: 'Sparkly Quotes Gallery', hi: 'प्रेरक उद्धरण गैलरी', descEn: 'Search, favorite, copy & share quotes', descHi: 'उद्धरण खोजें, सेव करें, कॉपी और शेयर करें', tags: 'quotes inspiration favorite happy' },
    { url: 'tips.html', icon: '💎', en: 'Daily Tips & Healthy Habits', hi: 'दैनिक सुझाव व अच्छी आदतें', descEn: 'Water, sleep, rainbow snacks, drawing canvas', descHi: 'पानी, नींद, स्वस्थ नाश्ता और ड्रॉइंग कैनवास', tags: 'tips habits water sleep food drawing healthy' },
    { url: 'resources.html', icon: '📚', en: 'Parents & Teachers Guide', hi: 'अभिभावक व शिक्षक मार्गदर्शिका', descEn: 'Age-wise tips, classroom routines & FAQ', descHi: 'आयु-अनुसार मार्गदर्शन, कक्षा रूटीन व प्रश्नोत्तर', tags: 'parents teachers educators guide faq classroom' },
    { url: 'support.html', icon: '💚', en: 'Support, Grounding & Helplines', hi: 'सहायता, ग्राउंडिंग और हेल्पलाइन', descEn: '5-4-3-2-1 grounding, Worry Box & Tele-MANAS 14416', descHi: '5-4-3-2-1 अभ्यास, चिंता बॉक्स और 14416/1098', tags: 'help helpline crisis tele-manas childline 1098 14416 manodarpan kiran' },
    { url: 'about.html', icon: '🌈', en: 'About Happitude & Methodology', hi: 'हैप्पीट्यूड के बारे में', descEn: 'SIH story, Team Captivators, scoring & privacy', descHi: 'SIH कहानी, टीम कैप्टिवेटर्स, गोपनीयता व पद्धति', tags: 'about team captivators avcoe sih privacy license' }
  ];

  const ACTIVITY_TABS = [
    { href: 'activities.html', icon: '🎯', en: 'Hub', hi: 'हब' },
    { href: 'games.html', icon: '🎮', en: 'Play Games', hi: 'खेल खेलें' },
    { href: 'meditation.html', icon: '🧘', en: 'Meditation', hi: 'ध्यान' },
    { href: 'yoga.html', icon: '🤸', en: 'Yoga', hi: 'योग' },
    { href: 'motivation.html', icon: '🚀', en: 'Motivation', hi: 'प्रेरणा' },
    { href: 'music.html', icon: '🎵', en: 'Sound Studio', hi: 'ध्वनि स्टूडियो' },
    { href: 'podcast.html', icon: '🎙️', en: 'Stories', hi: 'कहानियाँ' }
  ];

  /* Safe storage helpers */
  function readStore(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  }
  function writeStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function currentPageFile() {
    const path = window.location.pathname;
    const file = path.split('/').pop() || 'index.html';
    return file === '' ? 'index.html' : file;
  }

  function getLang() {
    if (window.HappitudeI18n && typeof window.HappitudeI18n.getLang === 'function') {
      return window.HappitudeI18n.getLang();
    }
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'hi' || urlLang === 'en') return urlLang;
      return localStorage.getItem('happitude_lang') || 'en';
    } catch { return 'en'; }
  }

  /* Toast Notification System */
  let toastStack = null;
  function showToast(message, type = 'info', duration = 3400) {
    if (!toastStack) {
      toastStack = document.createElement('div');
      toastStack.className = 'hp-toast-stack';
      toastStack.setAttribute('role', 'status');
      toastStack.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastStack);
    }
    const icons = { success: '✅', warning: '⚠️', error: '❌', info: '✨' };
    const t = document.createElement('div');
    t.className = `hp-toast is-${type}`;
    t.innerHTML = `<span aria-hidden="true">${icons[type] || '✨'}</span><span></span>`;
    t.lastChild.textContent = message;
    toastStack.appendChild(t);
    setTimeout(() => {
      t.classList.add('is-leaving');
      setTimeout(() => t.remove(), 260);
    }, duration);
  }

  /* XP / Wellness Progress System */
  function addXP(amount, reasonEn, reasonHi) {
    const state = readStore('happitude_xp', { points: 0, streak: 1, lastDay: '' });
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastDay !== today) {
      const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      state.streak = state.lastDay === y ? state.streak + 1 : 1;
      state.lastDay = today;
    }
    state.points += amount;
    writeStore('happitude_xp', state);
    if (reasonEn) {
      const msg = getLang() === 'hi'
        ? `+${amount} खुशी अंक! ${reasonHi || reasonEn}`
        : `+${amount} Happiness XP! ${reasonEn}`;
      showToast(msg, 'success');
    }
    return state;
  }

  /* Apply persisted accessibility & theme preferences immediately */
  function applySavedPrefs() {
    const root = document.documentElement;
    const theme = localStorage.getItem('happitude_theme') ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'light');
    root.setAttribute('data-theme', theme);
    const contrast = localStorage.getItem('happitude_contrast') || 'normal';
    root.setAttribute('data-contrast', contrast);
    const font = localStorage.getItem('happitude_font') || 'default';
    root.setAttribute('data-font', font);
    const motion = localStorage.getItem('happitude_motion') || 'full';
    root.setAttribute('data-motion', motion);
    const scale = localStorage.getItem('happitude_scale') || '1';
    root.style.setProperty('--font-scale', scale);
  }
  applySavedPrefs();

  /* Read Aloud (Web Speech API) */
  let speaking = false;
  function toggleReadAloud() {
    if (!('speechSynthesis' in window)) {
      showToast(getLang() === 'hi' ? 'इस ब्राउज़र में पढ़कर सुनाने की सुविधा उपलब्ध नहीं है।' : 'Read aloud is not supported in this browser.', 'warning');
      return;
    }
    if (speaking || window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      updateReadBtn();
      return;
    }
    const main = document.querySelector('main') || document.body;
    const text = (main.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 1200);
    if (!text) return;
    const utt = new SpeechSynthesisUtterance(text);
    const lang = getLang();
    utt.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utt.rate = 0.96;
    utt.onend = () => { speaking = false; updateReadBtn(); };
    utt.onerror = () => { speaking = false; updateReadBtn(); };
    speaking = true;
    updateReadBtn();
    window.speechSynthesis.speak(utt);
  }

  function speakText(text, langOverride) {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis unavailable in this browser.', 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    const lang = langOverride || getLang();
    utt.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utt.rate = 0.94;
    window.speechSynthesis.speak(utt);
  }

  function updateReadBtn() {
    const btn = document.getElementById('hp-read-btn');
    if (!btn) return;
    const lang = getLang();
    btn.setAttribute('aria-pressed', speaking ? 'true' : 'false');
    btn.classList.toggle('is-active', speaking);
    btn.textContent = speaking
      ? (lang === 'hi' ? 'रोकें ⏹' : 'Stop ⏹')
      : (lang === 'hi' ? 'सुनें 🔊' : 'Listen 🔊');
  }

  /* Render Skip Link + Scroll Progress + Navbar */
  function mountNavbar() {
    const host = document.getElementById('hp-navbar-mount');
    if (!host) return;
    const page = currentPageFile();
    const isAct = ['activities.html', 'games.html', 'meditation.html', 'yoga.html', 'motivation.html', 'music.html', 'podcast.html'].includes(page);
    const isExplore = ['mood-tracker.html', 'journal.html', 'resources.html', 'support.html', 'about.html', 'schoolSurvey.html'].includes(page);

    if (!document.querySelector('.skip-link')) {
      const skip = document.createElement('a');
      skip.href = '#main-content';
      skip.className = 'skip-link';
      skip.setAttribute('data-i18n', 'common.skip');
      skip.textContent = 'Skip to main content';
      document.body.prepend(skip);
    }

    if (!document.querySelector('.hp-scroll-progress')) {
      const bar = document.createElement('div');
      bar.className = 'hp-scroll-progress';
      bar.id = 'hp-scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
    }

    host.innerHTML = `
      <header class="hp-navbar" id="hp-navbar" role="banner">
        <nav class="hp-nav-inner" aria-label="Main navigation">
          <a class="hp-brand" href="index.html">
            <span class="hp-brand-mark"><img src="images/logo.png" alt="Happitude logo" width="32" height="32" /></span>
            <span class="hp-brand-text" data-i18n="brand.name">Happitude</span>
          </a>

          <ul class="hp-nav-links" role="menubar">
            <li><a class="hp-nav-link ${page === 'index.html' ? 'is-active' : ''}" href="index.html" data-i18n="nav.home">Home</a></li>
            <li><a class="hp-nav-link ${page === 'insights.html' ? 'is-active' : ''}" href="insights.html" data-i18n="nav.insights">Insights</a></li>
            <li><a class="hp-nav-link ${isAct ? 'is-active' : ''}" href="activities.html" data-i18n="nav.activities">Activities</a></li>
            <li><a class="hp-nav-link ${page === 'quotes.html' ? 'is-active' : ''}" href="quotes.html" data-i18n="nav.quotes">Quotes</a></li>
            <li><a class="hp-nav-link ${page === 'tips.html' ? 'is-active' : ''}" href="tips.html" data-i18n="nav.tips">Tips</a></li>
            <li class="hp-dropdown" id="hp-explore-dd">
              <button type="button" class="hp-nav-link ${isExplore ? 'is-active' : ''}" aria-expanded="false" aria-haspopup="true" id="hp-explore-btn">
                <span data-i18n="nav.explore">Explore</span> <span aria-hidden="true" style="font-size:0.75em">▾</span>
              </button>
              <div class="hp-dropdown-menu" role="menu">
                <a class="hp-dropdown-item" href="mood-tracker.html" role="menuitem">
                  <span class="hp-dropdown-icon">🌱</span>
                  <span><span class="hp-dropdown-title" data-i18n="nav.mood">Mood Tracker</span><span class="hp-dropdown-desc" data-i18n="nav.moodDesc">Daily check-in & emotion garden</span></span>
                </a>
                <a class="hp-dropdown-item" href="journal.html" role="menuitem">
                  <span class="hp-dropdown-icon">📔</span>
                  <span><span class="hp-dropdown-title" data-i18n="nav.journal">Gratitude Journal</span><span class="hp-dropdown-desc" data-i18n="nav.journalDesc">100% private local diary</span></span>
                </a>
                <a class="hp-dropdown-item" href="games.html" role="menuitem">
                  <span class="hp-dropdown-icon">🎮</span>
                  <span><span class="hp-dropdown-title" data-i18n="nav.games">Mini-Games Arcade</span><span class="hp-dropdown-desc" data-i18n="nav.gamesDesc">Play 4 mindful games here</span></span>
                </a>
                <a class="hp-dropdown-item" href="resources.html" role="menuitem">
                  <span class="hp-dropdown-icon">📚</span>
                  <span><span class="hp-dropdown-title" data-i18n="nav.resources">Parents & Teachers</span><span class="hp-dropdown-desc" data-i18n="nav.resourcesDesc">Guides, routines & FAQ</span></span>
                </a>
                <a class="hp-dropdown-item" href="support.html" role="menuitem">
                  <span class="hp-dropdown-icon">💚</span>
                  <span><span class="hp-dropdown-title" data-i18n="nav.support">Helplines & Calm</span><span class="hp-dropdown-desc" data-i18n="nav.supportDesc">24/7 support & grounding</span></span>
                </a>
                <a class="hp-dropdown-item" href="about.html" role="menuitem">
                  <span class="hp-dropdown-icon">🌈</span>
                  <span><span class="hp-dropdown-title" data-i18n="nav.about">About Happitude</span><span class="hp-dropdown-desc" data-i18n="nav.aboutDesc">Story, team & privacy</span></span>
                </a>
              </div>
            </li>
          </ul>

          <div class="hp-nav-actions">
            <button type="button" class="hp-lang-toggle" id="hp-lang-toggle" aria-label="Switch language between English and Hindi" title="English / हिंदी">
              <span class="hp-lang-opt is-active" data-lang-opt="en">EN</span>
              <span class="hp-lang-opt" data-lang-opt="hi">हिं</span>
            </button>
            <button type="button" class="hp-nav-icon-btn hp-hide-xs" id="hp-search-trigger" aria-label="Search (Ctrl+K)" title="Search (⌘K / Ctrl+K)">
              <span aria-hidden="true">🔍</span>
            </button>
            <button type="button" class="hp-nav-icon-btn" id="hp-theme-toggle" aria-label="Toggle dark mode" title="Theme">
              <span id="hp-theme-icon" aria-hidden="true">🌙</span>
            </button>
            <a class="hp-btn hp-btn-primary hp-btn-sm hp-nav-cta" href="login.html" data-i18n="nav.takeTest">Take Test ✨</a>
            <button type="button" class="hp-burger" id="hp-burger" aria-label="Open menu" aria-expanded="false" aria-controls="hp-mobile-drawer">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </header>

      <div class="hp-mobile-drawer" id="hp-mobile-drawer" aria-hidden="true">
        <div class="flex-between mb-2">
          <a class="hp-btn hp-btn-primary" style="flex:1" href="login.html" data-i18n="nav.takeTest">Take Test ✨</a>
          <button type="button" class="hp-btn hp-btn-secondary hp-btn-icon" id="hp-mobile-search" aria-label="Search">🔍</button>
        </div>
        <div class="hp-mobile-group-title" data-i18n="nav.groupMain">Main</div>
        <div class="hp-mobile-grid">
          <a class="hp-mobile-link ${page === 'index.html' ? 'is-active' : ''}" href="index.html">🏠 <span data-i18n="nav.home">Home</span></a>
          <a class="hp-mobile-link ${page === 'insights.html' ? 'is-active' : ''}" href="insights.html">📊 <span data-i18n="nav.insights">Insights</span></a>
          <a class="hp-mobile-link ${page === 'quotes.html' ? 'is-active' : ''}" href="quotes.html">💬 <span data-i18n="nav.quotes">Quotes</span></a>
          <a class="hp-mobile-link ${page === 'tips.html' ? 'is-active' : ''}" href="tips.html">💎 <span data-i18n="nav.tips">Tips</span></a>
        </div>
        <div class="hp-mobile-group-title" data-i18n="nav.activities">Activities</div>
        <div class="hp-mobile-grid">
          <a class="hp-mobile-link" href="activities.html">🎯 <span data-i18n="nav.hub">Hub</span></a>
          <a class="hp-mobile-link" href="games.html">🎮 <span data-i18n="nav.gamesShort">Games</span></a>
          <a class="hp-mobile-link" href="meditation.html">🧘 <span data-i18n="nav.meditation">Meditation</span></a>
          <a class="hp-mobile-link" href="yoga.html">🤸 <span data-i18n="nav.yoga">Yoga</span></a>
          <a class="hp-mobile-link" href="motivation.html">🚀 <span data-i18n="nav.motivation">Motivation</span></a>
          <a class="hp-mobile-link" href="music.html">🎵 <span data-i18n="nav.music">Sound Studio</span></a>
          <a class="hp-mobile-link" href="podcast.html">🎙️ <span data-i18n="nav.podcast">Stories</span></a>
          <a class="hp-mobile-link" href="schoolSurvey.html">🏫 <span data-i18n="nav.survey">Survey</span></a>
        </div>
        <div class="hp-mobile-group-title" data-i18n="nav.explore">Explore</div>
        <div class="hp-mobile-grid">
          <a class="hp-mobile-link" href="mood-tracker.html">🌱 <span data-i18n="nav.mood">Mood Tracker</span></a>
          <a class="hp-mobile-link" href="journal.html">📔 <span data-i18n="nav.journal">Journal</span></a>
          <a class="hp-mobile-link" href="resources.html">📚 <span data-i18n="nav.resources">Parents & Teachers</span></a>
          <a class="hp-mobile-link" href="support.html">💚 <span data-i18n="nav.support">Helplines</span></a>
          <a class="hp-mobile-link" href="about.html">🌈 <span data-i18n="nav.about">About</span></a>
        </div>
      </div>
    `;

    // Dropdown toggle
    const dd = document.getElementById('hp-explore-dd');
    const ddBtn = document.getElementById('hp-explore-btn');
    if (dd && ddBtn) {
      ddBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = dd.classList.toggle('is-open');
        ddBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('is-open');
          ddBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Mobile drawer
    const burger = document.getElementById('hp-burger');
    const drawer = document.getElementById('hp-mobile-drawer');
    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        burger.classList.toggle('is-active', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        document.body.style.overflow = open ? 'hidden' : '';
      });
    }

    // Language toggle
    const langBtn = document.getElementById('hp-lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        if (window.HappitudeI18n) {
          window.HappitudeI18n.toggleLang();
        }
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById('hp-theme-toggle');
    const syncThemeIcon = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const icon = document.getElementById('hp-theme-icon');
      if (icon) icon.textContent = dark ? '☀️' : '🌙';
    };
    syncThemeIcon();
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('happitude_theme', next);
        syncThemeIcon();
        document.dispatchEvent(new CustomEvent('happitude:themechange', { detail: { theme: next } }));
      });
    }

    // Search triggers
    const s1 = document.getElementById('hp-search-trigger');
    const s2 = document.getElementById('hp-mobile-search');
    if (s1) s1.addEventListener('click', openSearch);
    if (s2) s2.addEventListener('click', () => {
      if (drawer) {
        drawer.classList.remove('is-open');
        burger.classList.remove('is-active');
        document.body.style.overflow = '';
      }
      openSearch();
    });
  }

  /* Mount Activity Sub-Nav Pills */
  function mountActivitySubnav() {
    const host = document.getElementById('hp-subnav-mount');
    if (!host) return;
    const page = currentPageFile();
    host.innerHTML = `<nav class="hp-subnav" aria-label="Activities navigation">
      ${ACTIVITY_TABS.map((t) => `
        <a href="${t.href}" class="${page === t.href ? 'is-active' : ''}" data-i18n-tab="${t.href}">
          <span aria-hidden="true">${t.icon}</span>
          <span class="hp-tab-label">${getLang() === 'hi' ? t.hi : t.en}</span>
        </a>
      `).join('')}
    </nav>`;
  }

  /* Render Footer */
  function mountFooter() {
    const host = document.getElementById('hp-footer-mount');
    if (!host) return;
    host.innerHTML = `
      <footer class="hp-footer" role="contentinfo">
        <div class="hp-container">
          <div class="hp-footer-grid">
            <div>
              <div class="hp-brand" style="margin-bottom:0.8rem">
                <span class="hp-brand-mark"><img src="images/logo.png" alt="Happitude logo" width="32" height="32" /></span>
                <span style="color:#fff;font-size:1.35rem" data-i18n="brand.name">Happitude</span>
              </div>
              <p style="max-width:300px;font-size:0.9rem" data-i18n="footer.tagline">
                A joyful, inclusive mental well-being companion built for children, students, teachers & parents across India.
              </p>
              <p style="font-size:0.84rem;margin-top:0.8rem">
                <strong>Tele-MANAS:</strong> <a href="tel:14416">14416</a> &nbsp;|&nbsp;
                <strong>CHILDLINE:</strong> <a href="tel:1098">1098</a>
              </p>
            </div>
            <div class="hp-footer-col">
              <h4 data-i18n="footer.assess">Assessment</h4>
              <ul>
                <li><a href="login.html" data-i18n="nav.takeTest">Take Test</a></li>
                <li><a href="schoolSurvey.html" data-i18n="nav.survey">School Survey</a></li>
                <li><a href="insights.html" data-i18n="nav.insights">Live Insights</a></li>
                <li><a href="mood-tracker.html" data-i18n="nav.mood">Mood Tracker</a></li>
                <li><a href="journal.html" data-i18n="nav.journal">Gratitude Journal</a></li>
              </ul>
            </div>
            <div class="hp-footer-col">
              <h4 data-i18n="footer.wellness">Wellness Hub</h4>
              <ul>
                <li><a href="games.html" data-i18n="nav.games">Mini-Games Arcade</a></li>
                <li><a href="meditation.html" data-i18n="nav.meditation">Meditation</a></li>
                <li><a href="yoga.html" data-i18n="nav.yoga">Yoga</a></li>
                <li><a href="music.html" data-i18n="nav.music">Sound Studio</a></li>
                <li><a href="podcast.html" data-i18n="nav.podcast">Audio Stories</a></li>
                <li><a href="tips.html" data-i18n="nav.tips">Daily Tips</a></li>
              </ul>
            </div>
            <div class="hp-footer-col">
              <h4 data-i18n="footer.community">Community & Safety</h4>
              <ul>
                <li><a href="quotes.html" data-i18n="nav.quotes">Quotes</a></li>
                <li><a href="motivation.html" data-i18n="nav.motivation">Motivation</a></li>
                <li><a href="resources.html" data-i18n="nav.resources">Parents & Teachers</a></li>
                <li><a href="support.html" data-i18n="nav.support">Helplines & Calm</a></li>
                <li><a href="about.html" data-i18n="nav.about">About & Privacy</a></li>
              </ul>
            </div>
          </div>
          <div class="hp-footer-bottom">
            <span data-i18n="footer.credit">Made with ❤️ by Team Captivators · Amrutvahini College of Engineering, Sangamner, Maharashtra (SIH)</span>
            <span><a href="https://github.com/Masterpiece-1802/happitude" target="_blank" rel="noopener">GitHub (MIT)</a></span>
          </div>
        </div>
      </footer>
    `;
  }

  /* Accessibility Controls + Back to Top */
  function mountA11yWidget() {
    if (document.getElementById('hp-a11y-fab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'hp-a11y-fab';
    fab.className = 'hp-a11y-fab hp-no-print';
    fab.setAttribute('aria-label', 'Accessibility settings');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'hp-a11y-panel');
    fab.innerHTML = '<span aria-hidden="true">♿</span>';

    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.id = 'hp-top-btn';
    topBtn.className = 'hp-top-btn hp-no-print';
    topBtn.setAttribute('aria-label', 'Scroll to top');
    topBtn.innerHTML = '<span aria-hidden="true">↑</span>';

    const panel = document.createElement('div');
    panel.id = 'hp-a11y-panel';
    panel.className = 'hp-a11y-panel hp-no-print';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Accessibility settings');
    panel.innerHTML = `
      <div class="hp-a11y-head">
        <h3 data-i18n="a11y.title">Accessibility</h3>
        <button type="button" class="hp-btn hp-btn-ghost hp-btn-sm" id="hp-a11y-close" aria-label="Close">✕</button>
      </div>
      <div class="hp-a11y-row">
        <span data-i18n="a11y.textSize">Text Size</span>
        <div class="hp-a11y-scale">
          <button type="button" class="hp-a11y-chip" data-scale="0.92">A-</button>
          <button type="button" class="hp-a11y-chip" data-scale="1">A</button>
          <button type="button" class="hp-a11y-chip" data-scale="1.15">A+</button>
          <button type="button" class="hp-a11y-chip" data-scale="1.28">A++</button>
        </div>
      </div>
      <div class="hp-a11y-row">
        <span data-i18n="a11y.contrast">High Contrast</span>
        <button type="button" class="hp-a11y-chip" id="hp-toggle-contrast" aria-pressed="false" data-i18n="a11y.off">Off</button>
      </div>
      <div class="hp-a11y-row">
        <span data-i18n="a11y.dyslexia">Easy-Read Font</span>
        <button type="button" class="hp-a11y-chip" id="hp-toggle-font" aria-pressed="false" data-i18n="a11y.off">Off</button>
      </div>
      <div class="hp-a11y-row">
        <span data-i18n="a11y.motion">Reduced Motion</span>
        <button type="button" class="hp-a11y-chip" id="hp-toggle-motion" aria-pressed="false" data-i18n="a11y.off">Off</button>
      </div>
      <div class="hp-a11y-row">
        <span data-i18n="a11y.readAloud">Read Page Aloud</span>
        <button type="button" class="hp-a11y-chip" id="hp-read-btn" aria-pressed="false">Listen 🔊</button>
      </div>
      <div class="hp-a11y-row" style="justify-content:center;padding-bottom:0">
        <button type="button" class="hp-btn hp-btn-ghost hp-btn-sm" id="hp-a11y-reset" data-i18n="a11y.reset">Reset All</button>
      </div>
    `;

    document.body.append(topBtn, fab, panel);

    const syncUI = () => {
      const root = document.documentElement;
      const scale = localStorage.getItem('happitude_scale') || '1';
      panel.querySelectorAll('[data-scale]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.scale === scale);
      });
      const lang = getLang();
      const onTxt = lang === 'hi' ? 'चालू' : 'On';
      const offTxt = lang === 'hi' ? 'बंद' : 'Off';

      const setToggle = (id, isOn) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        el.classList.toggle('is-active', isOn);
        el.textContent = isOn ? onTxt : offTxt;
      };
      setToggle('hp-toggle-contrast', root.getAttribute('data-contrast') === 'high');
      setToggle('hp-toggle-font', root.getAttribute('data-font') === 'dyslexia');
      setToggle('hp-toggle-motion', root.getAttribute('data-motion') === 'reduced');
      updateReadBtn();
    };
    syncUI();

    fab.addEventListener('click', () => {
      const open = panel.classList.toggle('is-open');
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.getElementById('hp-a11y-close').addEventListener('click', () => {
      panel.classList.remove('is-open');
      fab.setAttribute('aria-expanded', 'false');
    });
    panel.querySelectorAll('[data-scale]').forEach((b) => {
      b.addEventListener('click', () => {
        document.documentElement.style.setProperty('--font-scale', b.dataset.scale);
        localStorage.setItem('happitude_scale', b.dataset.scale);
        syncUI();
      });
    });
    document.getElementById('hp-toggle-contrast').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-contrast') === 'high' ? 'normal' : 'high';
      document.documentElement.setAttribute('data-contrast', next);
      localStorage.setItem('happitude_contrast', next);
      syncUI();
    });
    document.getElementById('hp-toggle-font').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-font') === 'dyslexia' ? 'default' : 'dyslexia';
      document.documentElement.setAttribute('data-font', next);
      localStorage.setItem('happitude_font', next);
      syncUI();
    });
    document.getElementById('hp-toggle-motion').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-motion') === 'reduced' ? 'full' : 'reduced';
      document.documentElement.setAttribute('data-motion', next);
      localStorage.setItem('happitude_motion', next);
      if (next === 'full' && window.Happitude3D) window.Happitude3D.initScene();
      syncUI();
    });
    document.getElementById('hp-read-btn').addEventListener('click', toggleReadAloud);
    document.getElementById('hp-a11y-reset').addEventListener('click', () => {
      ['happitude_scale', 'happitude_contrast', 'happitude_font', 'happitude_motion'].forEach((k) => localStorage.removeItem(k));
      document.documentElement.style.setProperty('--font-scale', '1');
      document.documentElement.setAttribute('data-contrast', 'normal');
      document.documentElement.setAttribute('data-font', 'default');
      document.documentElement.setAttribute('data-motion', 'full');
      if (window.Happitude3D) window.Happitude3D.initScene();
      syncUI();
      showToast(getLang() === 'hi' ? 'सुगम्यता सेटिंग्स रीसेट हो गईं।' : 'Accessibility settings reset.', 'info');
    });

    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.addEventListener('happitude:langchange', syncUI);
  }

  /* Global Search Modal (Cmd+K / Ctrl+K) */
  let searchBackdrop = null;
  function buildSearchModal() {
    if (searchBackdrop) return;
    searchBackdrop = document.createElement('div');
    searchBackdrop.className = 'hp-modal-backdrop';
    searchBackdrop.id = 'hp-search-modal';
    searchBackdrop.setAttribute('role', 'dialog');
    searchBackdrop.setAttribute('aria-modal', 'true');
    searchBackdrop.setAttribute('aria-label', 'Search Happitude');
    searchBackdrop.innerHTML = `
      <div class="hp-search-dialog">
        <div class="hp-search-input-wrap">
          <span aria-hidden="true">🔍</span>
          <input type="search" id="hp-search-input" autocomplete="off" placeholder="Search pages, games, breathing, helplines..." />
          <button type="button" class="hp-btn hp-btn-ghost hp-btn-sm" id="hp-search-close">ESC</button>
        </div>
        <div class="hp-search-results" id="hp-search-results"></div>
        <div class="hp-search-footer">
          <span id="hp-search-hint">Tip: Press Ctrl+K or / anywhere to search</span>
          <span><span class="hp-kbd">ESC</span></span>
        </div>
      </div>
    `;
    document.body.appendChild(searchBackdrop);

    const input = document.getElementById('hp-search-input');
    const results = document.getElementById('hp-search-results');

    const render = (q) => {
      const lang = getLang();
      const query = (q || '').trim().toLowerCase();
      const matches = SEARCH_INDEX.filter((item) => {
        if (!query) return true;
        return (
          item.en.toLowerCase().includes(query) ||
          item.hi.toLowerCase().includes(query) ||
          item.descEn.toLowerCase().includes(query) ||
          item.descHi.toLowerCase().includes(query) ||
          item.tags.includes(query)
        );
      });
      if (!matches.length) {
        results.innerHTML = `<div class="text-center" style="padding:2rem;color:var(--text-muted)">${lang === 'hi' ? 'कोई परिणाम नहीं मिला।' : 'No matching pages found.'}</div>`;
        return;
      }
      results.innerHTML = matches.map((item) => `
        <a class="hp-search-item" href="${item.url}">
          <span class="hp-search-item-icon" aria-hidden="true">${item.icon}</span>
          <span>
            <strong style="display:block">${lang === 'hi' ? item.hi : item.en}</strong>
            <span style="font-size:0.82rem;color:var(--text-muted)">${lang === 'hi' ? item.descHi : item.descEn}</span>
          </span>
        </a>
      `).join('');
    };

    input.addEventListener('input', () => render(input.value));
    searchBackdrop.addEventListener('click', (e) => {
      if (e.target === searchBackdrop) closeSearch();
    });
    document.getElementById('hp-search-close').addEventListener('click', closeSearch);
    render('');
  }

  function openSearch() {
    buildSearchModal();
    const lang = getLang();
    const input = document.getElementById('hp-search-input');
    input.placeholder = lang === 'hi'
      ? 'पेज, खेल, ध्यान, हेल्पलाइन खोजें...'
      : 'Search pages, games, breathing, helplines...';
    document.getElementById('hp-search-hint').textContent = lang === 'hi'
      ? 'सुझाव: कहीं भी खोजने के लिए Ctrl+K या / दबाएँ'
      : 'Tip: Press Ctrl+K or / anywhere to search';
    searchBackdrop.classList.add('is-open');
    setTimeout(() => { input.focus(); input.dispatchEvent(new Event('input')); }, 60);
  }

  function closeSearch() {
    if (searchBackdrop) searchBackdrop.classList.remove('is-open');
  }

  /* Scroll Progress, Sticky Nav & Reveal Animations */
  function initScrollEffects() {
    const bar = document.getElementById('hp-scroll-progress');
    const nav = document.getElementById('hp-navbar');
    const topBtn = document.getElementById('hp-top-btn');

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && docH > 0) bar.style.width = `${Math.min(100, (y / docH) * 100)}%`;
      if (nav) nav.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 380);
    }, { passive: true });

    const revealEls = document.querySelectorAll('.hp-reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* Global Keyboard Shortcuts */
  function initShortcuts() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === '/' && !isInput) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        closeSearch();
        document.querySelectorAll('.hp-modal-backdrop.is-open').forEach((m) => {
          m.classList.remove('is-open');
          const iframe = m.querySelector('iframe');
          if (iframe) iframe.src = '';
        });
        document.body.style.overflow = '';
      }
    });
  }

  /* Keep Activity Sub-Nav translated on lang toggle */
  document.addEventListener('happitude:langchange', (e) => {
    const lang = (e.detail && e.detail.lang) || getLang();
    document.querySelectorAll('[data-i18n-tab]').forEach((a) => {
      const found = ACTIVITY_TABS.find((t) => t.href === a.dataset.i18nTab);
      if (found) {
        const lbl = a.querySelector('.hp-tab-label');
        if (lbl) lbl.textContent = lang === 'hi' ? found.hi : found.en;
      }
    });
  });

  window.HappitudeCore = {
    toast: showToast,
    addXP,
    getXP: () => readStore('happitude_xp', { points: 0, streak: 1, lastDay: '' }),
    readStore,
    writeStore,
    speak: speakText,
    openSearch,
    getLang,
    currentPageFile
  };

  function boot() {
    mountNavbar();
    mountActivitySubnav();
    mountFooter();
    mountA11yWidget();
    initScrollEffects();
    initShortcuts();
    if (window.HappitudeI18n && typeof window.HappitudeI18n.applyTranslations === 'function') {
      window.HappitudeI18n.applyTranslations();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
