/* ==========================================================================
   HAPPITUDE BILINGUAL ENGINE (English / हिंदी) v2.0
   Supports ?lang=hi / ?lang=en URL param, localStorage persistence,
   smooth DOM translation, dynamic <html lang>, title & meta sync.
   ========================================================================== */

(function () {
  'use strict';

  const DICT = {
    en: {
      'brand.name': 'Happitude',
      'common.skip': 'Skip to main content',
      'common.home': 'Home',
      'common.start': 'Get Started',
      'common.learnMore': 'Learn More',
      'common.playNow': 'Play Now',
      'common.watchNow': 'Watch Video',
      'common.listen': 'Listen',
      'common.close': 'Close',
      'common.save': 'Save',
      'common.clear': 'Clear',
      'common.reset': 'Reset',
      'common.back': 'Back',
      'common.next': 'Next',
      'common.prev': 'Previous',
      'common.submit': 'Submit',
      'common.all': 'All',
      'common.search': 'Search',
      'common.copied': 'Copied to clipboard!',
      'common.copy': 'Copy',
      'common.share': 'Share',
      'common.download': 'Download',
      'common.minutes': 'mins',

      'nav.home': 'Home',
      'nav.insights': 'Insights',
      'nav.activities': 'Activities',
      'nav.quotes': 'Quotes',
      'nav.tips': 'Tips',
      'nav.explore': 'Explore',
      'nav.takeTest': 'Take Test ✨',
      'nav.mood': 'Mood Tracker',
      'nav.moodDesc': 'Daily check-in & emotion garden',
      'nav.journal': 'Gratitude Journal',
      'nav.journalDesc': '100% private local diary',
      'nav.games': 'Mini-Games Arcade',
      'nav.gamesDesc': 'Play 4 mindful games here',
      'nav.gamesShort': 'Games',
      'nav.resources': 'Parents & Teachers',
      'nav.resourcesDesc': 'Guides, routines & FAQ',
      'nav.support': 'Helplines & Calm',
      'nav.supportDesc': '24/7 support & grounding',
      'nav.about': 'About Happitude',
      'nav.aboutDesc': 'Story, team & privacy',
      'nav.wheel': 'Emotions Wheel',
      'nav.wheelDesc': 'Explore 24 feelings in depth',
      'nav.exam': 'Exam Calm Hub',
      'nav.examDesc': 'Pomodoro timer & study reset',
      'nav.challenges': '30-Day Challenge',
      'nav.challengesDesc': 'Daily joyful quests & certificate',
      'nav.sleep': 'Sleep Sanctuary',
      'nav.sleepDesc': 'Body scan, tales & sleep timer',
      'nav.hub': 'Hub',
      'nav.meditation': 'Meditation',
      'nav.yoga': 'Yoga',
      'nav.motivation': 'Motivation',
      'nav.music': 'Sound Studio',
      'nav.podcast': 'Stories',
      'nav.survey': 'School Survey',
      'nav.groupMain': 'Main',

      'a11y.title': 'Accessibility',
      'a11y.textSize': 'Text Size',
      'a11y.contrast': 'High Contrast',
      'a11y.dyslexia': 'Easy-Read Font',
      'a11y.motion': 'Reduced Motion',
      'a11y.readAloud': 'Read Page Aloud',
      'a11y.off': 'Off',
      'a11y.on': 'On',
      'a11y.reset': 'Reset All',

      'footer.tagline': 'A joyful, inclusive mental well-being companion built for children, students, teachers & parents across India.',
      'footer.assess': 'Assessment',
      'footer.wellness': 'Wellness Hub',
      'footer.community': 'Community & Safety',
      'footer.credit': 'Made with ❤️ by Team Captivators · Amrutvahini College of Engineering, Sangamner, Maharashtra (SIH)',

      // Home
      'home.badge': 'Safe · Free · Bilingual (EN / हिं) · Built for India',
      'home.h1a': 'How Happy Are',
      'home.h1b': 'You Today?',
      'home.lead': 'A playful, science-inspired mental well-being space where students check in with their feelings, explore 3D breathing & games, journal privately, and discover real happiness insights.',
      'home.ctaTest': 'Take Happiness Test',
      'home.ctaMood': 'Quick Mood Check',
      'home.trust1': 'Free & Student-Safe',
      'home.trust2': 'Grades 1–12 & Staff',
      'home.trust3': 'Private Local Tools',
      'home.checkTitle': 'How are you feeling right now?',
      'home.checkSub': 'Tap an emotion for a gentle instant tip!',
      'home.streakLabel': 'Your Happiness XP',
      'home.statsEyebrow': 'Community Pulse',
      'home.statsTitle': 'Real Well-Being Momentum Across Schools',
      'home.statsLead': 'Live anonymized trends powered by student & educator check-ins, helping schools nurture kinder classrooms.',
      'home.stat1Label': 'Self-Check Assessments',
      'home.stat2Label': 'States Represented',
      'home.stat3Label': 'Avg. Happiness Score',
      'home.stat4Label': 'Interactive Tools',
      'home.bentoEyebrow': 'Explore Your Toolkit',
      'home.bentoTitle': 'Everything You Need to Feel Grounded & Bright',
      'home.bentoLead': 'Designed with empathy, vivid 3D craft, keyboard accessibility, and instant English/Hindi switching.',
      'home.c1Title': 'Happiness Self-Test',
      'home.c1Desc': 'Weighted emotion-based quiz for Grades 1–4, 5–8, 9–12 & Staff with instant strengths dashboard.',
      'home.c2Title': '3D Breathing & Calm',
      'home.c2Desc': 'Follow the luminous 3D orb through Box Breathing, 4-7-8 Sleep Calm, and singing bowl cues.',
      'home.c3Title': 'Mood Tracker & Garden',
      'home.c3Desc': 'Log daily feelings and watch your private Emotion Garden bloom with every check-in.',
      'home.c4Title': 'Mindful Mini-Games',
      'home.c4Desc': 'Play Bubble Pop Calm, Emotion Match, Focus Flow & Word Scramble right in your browser.',
      'home.c5Title': 'Sound Studio Mixer',
      'home.c5Desc': 'Blend rain, ocean waves, forest breeze & play piano, guitar, xylophone or drums live.',
      'home.c6Title': 'Private Journal',
      'home.c6Desc': 'Write gratitude & big feelings with guided prompts. 100% browser-only — never uploaded.',
      'home.c7Title': 'Regional Insights',
      'home.c7Desc': 'Interactive Chart.js analytics across states & schools with CSV & PNG export.',
      'home.c8Title': 'Parents & Teachers',
      'home.c8Desc': 'Age-wise emotional milestones, classroom 5-minute routines & expert conversation starters.',
      'home.c9Title': 'Support & Helplines',
      'home.c9Desc': '5-4-3-2-1 grounding, Worry Box & 24/7 verified Indian helplines (Tele-MANAS 14416, Childline 1098).',
      'home.howEyebrow': 'Simple 3-Step Journey',
      'home.howTitle': 'Start Feeling Lighter in Under 3 Minutes',
      'home.step1Title': 'Check In Safely',
      'home.step1Desc': 'Choose your class (or Guest Mode) and answer gentle emotion-based questions — no grades, no judgment.',
      'home.step2Title': 'See Your Snapshot',
      'home.step2Desc': 'Receive a personalized score gauge, strengths summary, and optional School Environment Survey.',
      'home.step3Title': 'Play & Grow Daily',
      'home.step3Desc': 'Pick a 3-minute calm breath, mindful game, yoga stretch, ambient rain mix, or gratitude note.',
      'home.faqEyebrow': 'Questions & Answers',
      'home.faqTitle': 'Frequently Asked Questions',
      'home.faq1Q': 'Is Happitude free and safe for school students?',
      'home.faq1A': 'Yes! Happitude is completely free, open-source (MIT), and ad-free. Your Mood Tracker, Gratitude Journal, Water Tracker, and Drawing Canvas stay 100% inside your own browser — never uploaded to any server.',
      'home.faq2Q': 'Can I use Happitude in both English and Hindi?',
      'home.faq2A': 'Absolutely! Click the EN / हिं toggle in the top bar anytime to switch the entire interface, quiz guidance, breathing instructions, games, journal prompts, and Read-Aloud voice between English and Hindi.',
      'home.faq3Q': 'Is the Happiness Test a medical diagnosis?',
      'home.faq3A': 'No. Happitude is a friendly educational self-reflection tool, not a clinical diagnosis. If you or a child is experiencing persistent distress, please speak to a trusted adult or call Tele-MANAS (14416) or CHILDLINE (1098) 24/7 toll-free.',
      'home.faq4Q': 'Can I take the quiz without creating an account?',
      'home.faq4A': 'Yes! On the registration page, you can use Guest / Offline Mode to take the complete bilingual happiness assessment instantly without sharing your name or email.',
      'home.helpTitle': 'Need someone kind to talk to right now?',
      'home.helpSub': 'Free, confidential 24/7 support across India — you are never alone.',
      'home.ctaBannerTitle': 'Ready to brighten your day?',
      'home.ctaBannerSub': 'Take the 2-minute Happiness Check-In or jump straight into a calming activity.',

      // Login
      'login.title': 'Start Your Happiness Check-In',
      'login.sub': 'Choose your group to get age-friendly questions, or try private Guest Mode with zero sign-up.',
      'login.name': 'Full Name',
      'login.email': 'Email Address',
      'login.school': 'School / Institution Name',
      'login.class': 'Class / Group',
      'login.state': 'State / UT',
      'login.district': 'District',
      'login.continue': 'Continue to Assessment',
      'login.guest': 'Try Private Guest Mode (No Info Stored)',
      'login.audioOn': 'Calm Music: On',
      'login.audioOff': 'Calm Music: Off',
      'login.privacy': 'Your responses are used only for anonymized educational insights. Use Guest Mode for 100% local privacy.',

      // Quiz
      'quiz.title': 'Happiness Self-Assessment',
      'quiz.sub': 'There are no right or wrong answers — pick the face that feels closest to your week.',
      'quiz.keyboard': 'Tip: Press keys 1–5 on your keyboard to pick a mood, Enter for Next.',
      'quiz.schoolLink': 'Take School Survey',
      'quiz.insightsLink': 'Explore Insights',
      'quiz.retake': 'Take Again',

      // Survey
      'survey.title': 'School Environment Survey',
      'survey.sub': 'Share how safe, supported, and happy you feel at school using 1 to 5 stars.',

      // Insights
      'insights.eyebrow': 'Open Well-Being Analytics',
      'insights.title': 'Happiness Data Insights',
      'insights.sub': 'Explore regional well-being scores, participation totals, and school comparisons with interactive charts.',
      'insights.dataType': 'Metric',
      'insights.chartType': 'Chart Style',
      'insights.theme': 'Color Palette',
      'insights.exportPng': 'Download PNG',
      'insights.exportCsv': 'Export CSV',
      'insights.searchPlaceholder': 'Search state or school...',

      // Activities
      'act.eyebrow': 'Play · Breathe · Move · Create',
      'act.title': 'Wellness Activities Hub',
      'act.sub': 'Pick what fits your mood right now — play mindful games, breathe in 3D, stretch with yoga, mix calming sounds, or listen to uplifting stories.',

      // Support
      'sup.eyebrow': 'You Matter · You Are Not Alone',
      'sup.title': 'Support, Grounding & Helplines',
      'sup.sub': 'Take a gentle pause with our interactive 5-4-3-2-1 grounding tool, let a worry float away, or call a trusted free 24/7 helpline in India.'
    },

    hi: {
      'brand.name': 'हैप्पीट्यूड',
      'common.skip': 'मुख्य सामग्री पर जाएँ',
      'common.home': 'होम',
      'common.start': 'शुरू करें',
      'common.learnMore': 'और जानें',
      'common.playNow': 'अभी खेलें',
      'common.watchNow': 'वीडियो देखें',
      'common.listen': 'सुनें',
      'common.close': 'बंद करें',
      'common.save': 'सहेजें',
      'common.clear': 'साफ़ करें',
      'common.reset': 'रीसेट करें',
      'common.back': 'पीछे',
      'common.next': 'आगे',
      'common.prev': 'पिछला',
      'common.submit': 'जमा करें',
      'common.all': 'सभी',
      'common.search': 'खोजें',
      'common.copied': 'क्लिपबोर्ड पर कॉपी हो गया!',
      'common.copy': 'कॉपी करें',
      'common.share': 'शेयर करें',
      'common.download': 'डाउनलोड करें',
      'common.minutes': 'मिनट',

      'nav.home': 'होम',
      'nav.insights': 'इनसाइट्स',
      'nav.activities': 'गतिविधियाँ',
      'nav.quotes': 'उद्धरण',
      'nav.tips': 'सुझाव',
      'nav.explore': 'खोजें',
      'nav.takeTest': 'परीक्षण लें ✨',
      'nav.mood': 'मूड ट्रैकर',
      'nav.moodDesc': 'दैनिक चेक-इन व भावनाओं का बगीचा',
      'nav.journal': 'आभार डायरी',
      'nav.journalDesc': '100% निजी लोकल डायरी',
      'nav.games': 'मिनी-गेम्स आर्केड',
      'nav.gamesDesc': 'यहीं 4 शांत खेल खेलें',
      'nav.gamesShort': 'खेल',
      'nav.resources': 'अभिभावक व शिक्षक',
      'nav.resourcesDesc': 'मार्गदर्शिका, रूटीन व प्रश्नोत्तर',
      'nav.support': 'हेल्पलाइन व शांति',
      'nav.supportDesc': '24/7 सहायता व ग्राउंडिंग',
      'nav.about': 'हमारे बारे में',
      'nav.aboutDesc': 'कहानी, टीम और गोपनीयता',
      'nav.wheel': 'भावनाओं का चक्र',
      'nav.wheelDesc': '24 भावनाओं को गहराई से समझें',
      'nav.exam': 'परीक्षा शांति केंद्र',
      'nav.examDesc': 'पोमोडोरो टाइमर व पढ़ाई सुझाव',
      'nav.challenges': '30-दिन की चुनौती',
      'nav.challengesDesc': 'दैनिक मिशन और प्रमाणपत्र',
      'nav.sleep': 'नींद आश्रय',
      'nav.sleepDesc': 'बॉडी स्कैन, कहानियाँ व स्लीप टाइमर',
      'nav.hub': 'हब',
      'nav.meditation': 'ध्यान',
      'nav.yoga': 'योग',
      'nav.motivation': 'प्रेरणा',
      'nav.music': 'ध्वनि स्टूडियो',
      'nav.podcast': 'कहानियाँ',
      'nav.survey': 'स्कूल सर्वेक्षण',
      'nav.groupMain': 'मुख्य',

      'a11y.title': 'सुगम्यता',
      'a11y.textSize': 'फ़ॉन्ट आकार',
      'a11y.contrast': 'हाई कॉन्ट्रास्ट',
      'a11y.dyslexia': 'आसान पढ़ाई फ़ॉन्ट',
      'a11y.motion': 'कम एनीमेशन',
      'a11y.readAloud': 'पेज पढ़कर सुनाएँ',
      'a11y.off': 'बंद',
      'a11y.on': 'चालू',
      'a11y.reset': 'सभी रीसेट करें',

      'footer.tagline': 'भारत के बच्चों, विद्यार्थियों, शिक्षकों और अभिभावकों के लिए एक आनंदमय और समावेशी मानसिक स्वास्थ्य साथी।',
      'footer.assess': 'मूल्यांकन',
      'footer.wellness': 'कल्याण केंद्र',
      'footer.community': 'समुदाय व सुरक्षा',
      'footer.credit': 'टीम कैप्टिवेटर्स द्वारा ❤️ से निर्मित · अमृतवाहिनी कॉलेज ऑफ इंजीनियरिंग, संगमनेर, महाराष्ट्र (SIH)',

      'home.badge': 'सुरक्षित · निःशुल्क · द्विभाषी (EN / हिं) · भारत के लिए निर्मित',
      'home.h1a': 'आज आप कितने',
      'home.h1b': 'खुश हैं?',
      'home.lead': 'विद्यार्थियों के लिए एक आनंदमय और विज्ञान-आधारित मानसिक स्वास्थ्य मंच — जहाँ आप अपनी भावनाओं को समझ सकते हैं, 3D श्वास व खेल खेल सकते हैं, निजी डायरी लिख सकते हैं और खुशी के आंकड़े देख सकते हैं।',
      'home.ctaTest': 'खुशी परीक्षण लें',
      'home.ctaMood': 'त्वरित मूड जांच',
      'home.trust1': 'निःशुल्क व सुरक्षित',
      'home.trust2': 'कक्षा 1–12 व शिक्षक',
      'home.trust3': 'निजी ब्राउज़र टूल्स',
      'home.checkTitle': 'अभी आप कैसा महसूस कर रहे हैं?',
      'home.checkSub': 'तुरंत एक प्यारा सुझाव पाने के लिए कोई भावना चुनें!',
      'home.streakLabel': 'आपके खुशी अंक (XP)',
      'home.statsEyebrow': 'सामुदायिक झलक',
      'home.statsTitle': 'स्कूलों में खुशी की वास्तविक तस्वीर',
      'home.statsLead': 'छात्रों और शिक्षकों के गुमनाम चेक-इन से तैयार रुझान, जो स्कूलों को और अधिक संवेदनशील बनाते हैं।',
      'home.stat1Label': 'आत्म-मूल्यांकन',
      'home.stat2Label': 'शामिल राज्य',
      'home.stat3Label': 'औसत खुशी स्कोर',
      'home.stat4Label': 'इंटरएक्टिव टूल्स',
      'home.bentoEyebrow': 'आपका वेलनेस टूलकिट',
      'home.bentoTitle': 'शांत, खुश और आत्मविश्वासी बनने के सभी साधन',
      'home.bentoLead': 'सहानुभूति, आकर्षक 3D डिज़ाइन, कीबोर्ड सुगम्यता और तुरंत हिंदी/अंग्रेज़ी बदलाव के साथ।',
      'home.c1Title': 'खुशी आत्म-परीक्षण',
      'home.c1Desc': 'कक्षा 1–4, 5–8, 9–12 और स्टाफ़ के लिए भावनाओं पर आधारित क्विज़ और तुरंत स्कोर डैशबोर्ड।',
      'home.c2Title': '3D श्वास व ध्यान',
      'home.c2Desc': 'चमकते 3D ऑर्ब के साथ बॉक्स ब्रीदिंग, 4-7-8 नींद श्वास और शांत घंटी की ध्वनि का अभ्यास।',
      'home.c3Title': 'मूड ट्रैकर और बगीचा',
      'home.c3Desc': 'हर दिन अपना मूड दर्ज करें और अपने निजी भावना-बगीचे में नए फूल खिलते देखें।',
      'home.c4Title': 'माइंडफुल मिनी-गेम्स',
      'home.c4Desc': 'ब्राउज़र में ही खेलें: बबल पॉप, इमोशन मैच, फ़ोकस फ़्लो और सकारात्मक शब्द पहेली।',
      'home.c5Title': 'ध्वनि स्टूडियो मिक्सर',
      'home.c5Desc': 'बारिश, समुद्र की लहरें, जंगल की हवा मिलाएँ और पियानो, गिटार, ज़ाइलोफोन व ड्रम बजाएँ।',
      'home.c6Title': 'निजी आभार डायरी',
      'home.c6Desc': 'आभार और मन की बातें लिखें। 100% आपके ब्राउज़र में सुरक्षित — कहीं अपलोड नहीं होती।',
      'home.c7Title': 'क्षेत्रीय इनसाइट्स',
      'home.c7Desc': 'राज्यों और स्कूलों के लाइव Chart.js ग्राफ़ और CSV/PNG डाउनलोड सुविधा।',
      'home.c8Title': 'अभिभावक व शिक्षक',
      'home.c8Desc': 'आयु के अनुसार भावनात्मक विकास, कक्षा के 5-मिनट अभ्यास और बातचीत के तरीके।',
      'home.c9Title': 'सहायता व हेल्पलाइन',
      'home.c9Desc': '5-4-3-2-1 ग्राउंडिंग, चिंता बॉक्स और 24/7 निःशुल्क भारतीय हेल्पलाइन (14416, 1098)।',
      'home.howEyebrow': 'आसान 3 चरण',
      'home.howTitle': 'सिर्फ़ 3 मिनट में हल्का और बेहतर महसूस करें',
      'home.step1Title': 'सुरक्षित चेक-इन करें',
      'home.step1Desc': 'अपनी कक्षा (या गेस्ट मोड) चुनें और आसान भावनात्मक सवालों के जवाब दें — कोई नंबर या जजमेंट नहीं।',
      'home.step2Title': 'अपना स्कोर देखें',
      'home.step2Desc': 'तुरंत अपना खुशी मीटर, सकारात्मक सुझाव और वैकल्पिक स्कूल वातावरण सर्वेक्षण पाएँ।',
      'home.step3Title': 'रोज़ खेलें व बढ़ें',
      'home.step3Desc': '3-मिनट की शांत श्वास, कोई खेल, योग, बारिश की ध्वनि या आभार नोट चुनें।',
      'home.faqEyebrow': 'सामान्य प्रश्न',
      'home.faqTitle': 'अक्सर पूछे जाने वाले प्रश्न',
      'home.faq1Q': 'क्या हैप्पीट्यूड छात्रों के लिए निःशुल्क और सुरक्षित है?',
      'home.faq1A': 'हाँ! हैप्पीट्यूड पूरी तरह निःशुल्क, ओपन-सोर्स और विज्ञापन-मुक्त है। आपका मूड ट्रैकर, डायरी, पानी ट्रैकर और ड्रॉइंग केवल आपके ब्राउज़र में रहते हैं।',
      'home.faq2Q': 'क्या मैं इसे हिंदी और अंग्रेज़ी दोनों में उपयोग कर सकता/सकती हूँ?',
      'home.faq2A': 'बिल्कुल! ऊपर दिए गए EN / हिं बटन को दबाकर कभी भी पूरी वेबसाइट, क्विज़, ध्यान निर्देश, खेल और आवाज़ को हिंदी या अंग्रेज़ी में बदलें।',
      'home.faq3Q': 'क्या खुशी परीक्षण कोई चिकित्सकीय निदान है?',
      'home.faq3A': 'नहीं। यह एक सरल शैक्षिक आत्म-चिंतन उपकरण है। यदि आप या कोई बच्चा लगातार तनाव में है, तो किसी भरोसेमंद बड़े से बात करें या Tele-MANAS (14416) अथवा CHILDLINE (1098) पर निःशुल्क कॉल करें।',
      'home.faq4Q': 'क्या मैं बिना नाम या ईमेल डाले परीक्षण ले सकता/सकती हूँ?',
      'home.faq4A': 'हाँ! पंजीकरण पेज पर "निजी गेस्ट मोड" चुनें और बिना कोई जानकारी साझा किए तुरंत पूरा परीक्षण दें।',
      'home.helpTitle': 'क्या अभी किसी से दिल की बात करनी है?',
      'home.helpSub': 'पूरे भारत में निःशुल्क, गोपनीय 24/7 सहायता — आप कभी अकेले नहीं हैं।',
      'home.ctaBannerTitle': 'अपना दिन रोशन करने के लिए तैयार हैं?',
      'home.ctaBannerSub': '2 मिनट का खुशी परीक्षण लें या सीधे किसी शांत गतिविधि में शामिल हों।',

      'login.title': 'अपना खुशी चेक-इन शुरू करें',
      'login.sub': 'उम्र के अनुसार प्रश्न पाने के लिए अपनी कक्षा चुनें, या बिना साइन-अप के निजी गेस्ट मोड आज़माएँ।',
      'login.name': 'पूरा नाम',
      'login.email': 'ईमेल पता',
      'login.school': 'स्कूल / संस्थान का नाम',
      'login.class': 'कक्षा / समूह',
      'login.state': 'राज्य / केंद्र शासित प्रदेश',
      'login.district': 'ज़िला',
      'login.continue': 'परीक्षण शुरू करें',
      'login.guest': 'निजी गेस्ट मोड आज़माएँ (डेटा सेव नहीं होगा)',
      'login.audioOn': 'शांत संगीत: चालू',
      'login.audioOff': 'शांत संगीत: बंद',
      'login.privacy': 'आपके उत्तर केवल गुमनाम शैक्षिक विश्लेषण में उपयोग होते हैं। 100% निजी अनुभव के लिए गेस्ट मोड चुनें।',

      'quiz.title': 'खुशी आत्म-मूल्यांकन',
      'quiz.sub': 'कोई सही या गलत उत्तर नहीं है — बस वह चेहरा चुनें जो आपके सप्ताह से सबसे ज़्यादा मेल खाता हो।',
      'quiz.keyboard': 'सुझाव: मूड चुनने के लिए कीबोर्ड की 1–5 कुंजियाँ और आगे बढ़ने के लिए Enter दबाएँ।',
      'quiz.schoolLink': 'स्कूल सर्वेक्षण दें',
      'quiz.insightsLink': 'इनसाइट्स देखें',
      'quiz.retake': 'फिर से परीक्षण दें',

      'survey.title': 'स्कूल वातावरण सर्वेक्षण',
      'survey.sub': '1 से 5 सितारों से बताएँ कि आप स्कूल में कितना सुरक्षित, सहयोगी और खुश महसूस करते हैं।',

      'insights.eyebrow': 'खुला मानसिक स्वास्थ्य विश्लेषण',
      'insights.title': 'खुशी डेटा इनसाइट्स',
      'insights.sub': 'इंटरएक्टिव ग्राफ़ के माध्यम से राज्यों के स्कोर, प्रतिभागी संख्या और स्कूलों की तुलना देखें।',
      'insights.dataType': 'डेटा प्रकार',
      'insights.chartType': 'चार्ट प्रकार',
      'insights.theme': 'रंग थीम',
      'insights.exportPng': 'PNG डाउनलोड करें',
      'insights.exportCsv': 'CSV निर्यात करें',
      'insights.searchPlaceholder': 'राज्य या स्कूल खोजें...',

      'act.eyebrow': 'खेलें · साँस लें · हिलें · बनाएँ',
      'act.title': 'वेलनेस गतिविधियाँ केंद्र',
      'act.sub': 'अभी अपने मूड के अनुसार चुनें — शांत खेल, 3D श्वास, योग, बारिश की आवाज़ें या प्यारी ऑडियो कहानियाँ।',

      'sup.eyebrow': 'आप अनमोल हैं · आप अकेले नहीं हैं',
      'sup.title': 'सहायता, ग्राउंडिंग और हेल्पलाइन',
      'sup.sub': '5-4-3-2-1 ग्राउंडिंग के साथ एक शांत विराम लें, चिंता को आसमान में उड़ाएँ, या भारत की 24/7 निःशुल्क हेल्पलाइन पर कॉल करें।'
    }
  };

  let currentLang = detectInitialLang();

  function detectInitialLang() {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'hi' || p === 'en') {
        localStorage.setItem('happitude_lang', p);
        return p;
      }
      const saved = localStorage.getItem('happitude_lang');
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {}
    return 'en';
  }

  function t(key, fallback) {
    return (DICT[currentLang] && DICT[currentLang][key]) ||
           (DICT.en && DICT.en[key]) ||
           fallback || key;
  }

  function pick(enText, hiText) {
    return currentLang === 'hi' ? (hiText || enText) : enText;
  }

  function applyTranslations() {
    document.documentElement.setAttribute('lang', currentLang);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', currentLang === 'hi' ? 'hi_IN' : 'en_IN');

    // Sync toggle button visual
    document.querySelectorAll('[data-lang-opt]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.langOpt === currentLang);
    });

    // Data-i18n attributes (dictionary keys)
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = DICT[currentLang] && DICT[currentLang][key];
      if (val) el.textContent = val;
    });

    // Inline bilingual attributes (super clean for rich page content!)
    document.querySelectorAll('[data-en][data-hi]').forEach((el) => {
      const next = currentLang === 'hi' ? el.getAttribute('data-hi') : el.getAttribute('data-en');
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = next;
      else el.textContent = next;
    });

    // Placeholders
    document.querySelectorAll('[data-ph-en][data-ph-hi]').forEach((el) => {
      el.setAttribute('placeholder', currentLang === 'hi' ? el.getAttribute('data-ph-hi') : el.getAttribute('data-ph-en'));
    });

    // Aria labels
    document.querySelectorAll('[data-aria-en][data-aria-hi]').forEach((el) => {
      el.setAttribute('aria-label', currentLang === 'hi' ? el.getAttribute('data-aria-hi') : el.getAttribute('data-aria-en'));
    });

    // Dynamic page title if provided
    const body = document.body;
    if (body && body.dataset.titleEn && body.dataset.titleHi) {
      document.title = currentLang === 'hi' ? body.dataset.titleHi : body.dataset.titleEn;
    }

    document.dispatchEvent(new CustomEvent('happitude:langchange', { detail: { lang: currentLang } }));
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'hi') return;
    currentLang = lang;
    try { localStorage.setItem('happitude_lang', lang); } catch {}
    applyTranslations();
    if (window.HappitudeCore && window.HappitudeCore.toast) {
      window.HappitudeCore.toast(lang === 'hi' ? 'भाषा हिंदी में बदल दी गई।' : 'Language switched to English.', 'info', 2000);
    }
  }

  function toggleLang() {
    setLang(currentLang === 'en' ? 'hi' : 'en');
  }

  window.HappitudeI18n = {
    getLang: () => currentLang,
    setLang,
    toggleLang,
    t,
    pick,
    applyTranslations,
    DICT
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }
})();
