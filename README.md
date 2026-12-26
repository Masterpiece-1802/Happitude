# 🌈 Happitude — Bilingual Student Mental Well-Being Platform

[🌐 Live on Cloudflare Pages](https://happitude.pages.dev) | [🐙 GitHub Repository](https://github.com/Masterpiece-1802/happitude) | [📜 MIT License](LICENSE)

**Happitude** is a free, ad-free, bilingual (**English / हिंदी**) mental well-being companion built for children, school students, teachers, and parents across India. Originally created for the **Smart India Hackathon (SIH)** by **Team Captivators** (*Amrutvahini College of Engineering, Sangamner, Maharashtra*), it now spans **24 static HTML pages** with **zero build step**, deployed directly on **Cloudflare Pages** from GitHub.

---

## ✨ Key Features

- **🎨 Luminous 3D & Personalized UI**: Custom zero-dependency 3D perspective canvas (`script/scene3d.js`), interactive tilt cards with specular glare, cursor aurora spotlight, tactile button ripples, scrolling affirmation marquee, **Starlight Dark Mode**, and **4 switchable accent themes** (Sky, Mint, Sunset, Lavender).
- **🌐 Full English / हिंदी Bilingual Toggle**: One-click `EN | हिं` switcher (`script/i18n.js`) with `?lang=hi` / `?lang=en` URL parameter support, `localStorage` persistence, `<html lang>` + `og:locale` updates, and Devanagari typography (`Noto Sans Devanagari`).
- **♿ Inclusive Accessibility Drawer (`♿`)**: Text scaling (`A-` to `A++`), High Contrast mode, Easy-Read font (`Atkinson Hyperlegible`), Reduced Motion toggle (gracefully wraps marquee & disables 3D canvas), skip-to-content links, keyboard navigation, and **Read Page Aloud** (`en-IN` / `hi-IN` Web Speech API).
- **🏆 My Wellness Passport**: Click the trophy pill in the navbar to view your XP level, daily streak, last assessment score, mood blooms, journal notes, 30-day quest count, saved quotes, and 6 unlockable achievement badges — all stored locally in your browser.
- **🔍 Global Quick Search (`⌘K` / `Ctrl+K` / `/`)**: Instant bilingual search across all 22+ pages & tools (also supports `/?q=...` URL queries matching `WebSite` `SearchAction` schema).
- **🚀 Complete SEO, Rich Schema & PWA**: Google Search Console verification, canonical URLs, `hreflang` (`en`, `hi`, `x-default`), Open Graph & Twitter cards on every page, 1200×630 `og-cover.png`, square PNG PWA/Apple icons, `sitemap.xml` with `<lastmod>` & `hreflang`, `robots.txt`, `manifest.webmanifest`, Cloudflare `_headers` with HSTS & short revalidation, and rich JSON-LD structured data (`WebSite`, `EducationalOrganization`, `WebApplication`, `FAQPage`, `Dataset`, `Quiz`, `HowTo`, `Article`, `MedicalWebPage`, `AboutPage`, `CollectionPage`, `BreadcrumbList`).

---

## 🗺️ Site Map (24 Pages)

| Area | Pages |
|---|---|
| **Core & Assessment** | `index.html` (Home + Quick Mood Check + Live Stats + Marquee + FAQ), `login.html` (Registration & Private Guest Mode), `mentalHealth.html` (Weighted Happiness Quiz + SVG Score Gauge), `schoolSurvey.html` (5-Star School Environment Survey), `insights.html` (Chart.js v4 Analytics, Leaderboard & PNG/CSV Export) |
| **Emotional Growth** | `emotions-wheel.html` (Interactive 24-Feeling Wheel + Body Clues), `mood-tracker.html` (Daily Check-In, KPIs, 7-Day Trend & Emotion Garden), `journal.html` (100% Browser-Only Private Gratitude Journal), `challenges.html` (30-Day Quest Calendar & Printable Certificate) |
| **Wellness Hub** | `activities.html` (Hub + Curated Break Games), `games.html` (6 Built-In Calm Games: Bubble Pop, 3D Emotion Match, Focus Flow, Word Scramble, Symmetric Mandala Art & Firefly Meadow), `meditation.html` (3D Breathing Orb Studio: Box, 4-7-8, Balance & Kids Bubble), `yoga.html` (10 Kids Yoga Poses + 30s Timer + Videos), `exam-calm.html` (Pomodoro Timer, Rain Toggle & Study Science) |
| **Audio & Inspiration** | `music.html` (7-Layer Web Audio Ambient Mixer + Auto-Melody + Xylophone/Piano/Guitar/Drums), `podcast.html` (10 Narrated Bilingual Audio Stories), `sleep-stories.html` (Sleep Sanctuary, 5-Step Body Scan & Auto-Stop Timer), `motivation.html` (Daily Kindness Challenges, Affirmations & Badges), `quotes.html` (24 Bilingual Quotes, Favorites, Surprise Me & PNG Postcard Download), `tips.html` (Habit Trackers, Sleep Calculator, Rainbow Food & Drawing Canvas) |
| **Guidance, Safety & Meta** | `resources.html` (Parents & Teachers Guide + 12-Card Conversation Deck + FAQ), `support.html` (5-4-3-2-1 Grounding, Worry Box & 24/7 India Helplines: **Tele-MANAS 14416**, **CHILDLINE 1098**, **NCERT Manodarpan 8448440632**, **KIRAN 1800-599-0019**), `about.html` (Story, Timeline, Methodology & Privacy), `404.html` |

---

## 🛠️ Tech Stack & Local Preview

- **Frontend**: Pure HTML5, CSS3 Custom Properties, ES6+ JavaScript, Web Audio API, Web Speech API, HTML5 Canvas, SVG, Chart.js v4
- **Backend (optional/live)**: Firebase Realtime Database (`states`, `regions`, `happinessTestTemp`, `schoolSurvey`, `result`, `average/state`, `average/school`). All personal wellness tools (Mood Tracker, Journal, Passport, Water/Sleep/Habits, 30-Day Challenge, Drawing Canvas) remain **100% browser-only**.
- **Hosting**: Cloudflare Pages (zero build command, publish root `/`)

Run locally with any static server:

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

---

## 🔒 Privacy & Disclaimer

- Zero ads, zero tracking pixels, zero third-party analytics cookies.
- **Guest Mode** lets anyone complete the Happiness Assessment without entering a name, school, or email.
- Happitude is an educational self-reflection tool, **not** a clinical or medical diagnosis. For urgent or ongoing support in India, call **Tele-MANAS (`14416`)**, **CHILDLINE (`1098`)**, **NCERT Manodarpan (`8448440632`)**, or **KIRAN (`1800-599-0019`)** toll-free.

---

## 👥 Team & License

Built by **Team Captivators** — *Amrutvahini College of Engineering, Sangamner, Maharashtra, India* (Smart India Hackathon).

Licensed under the **MIT License** — © 2023–2026 Team Captivators. See [LICENSE](LICENSE) for details.
