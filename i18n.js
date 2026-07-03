// ============================================================
//  i18n.js — Centralized Multilingual Support for Career Advisor
//  Languages: English (en), Telugu (te), Hindi (hi), Kannada (kn), Tamil (ta)
// ============================================================

const translations = {

  // ─────────────────────────────────────────────
  // ENGLISH
  // ─────────────────────────────────────────────
  en: {
    // NAV
    navHome: "Home",
    navColleges: "Colleges",
    navFeatures: "Features",
    navSignIn: "Sign In",
    navSignUp: "Sign Up",

    // HOME / HERO
    heroTitle: "Your Personalized Career & College Guide",
    heroDesc: "Discover your path with AI-powered quizzes, career maps & nearby college suggestions.",
    heroStart: "Start Your Quiz →",
    heroLearn: "▶ Learn How It Works",
    statStudents: "Students Guided",
    statCareers: "Career Paths",
    statColleges: "Colleges Listed",

    // FEATURE MENU
    featureMenuTitle: "Select Feature",
    featureContact: "Contact",
    featureFeedback: "Feedback",
    featureQuiz: "Quiz",
    featureCareer: "Career",
    goHome: "Go Home",

    // CONTACT SECTION
    contactTitle: "Contact Team",
    backToFeatures: "Back to Features",

    // FEEDBACK SECTION
    feedbackTitle: "Feedback",
    feedbackNamePlaceholder: "Your Name",
    feedbackEmailPlaceholder: "Your Email",
    feedbackMsgPlaceholder: "Your Feedback",
    feedbackSubmit: "Submit Feedback",

    // QUIZ FEATURE SECTION
    quizSectionTitle: "Quiz",
    quizSectionDesc: "Take our quiz to find personalized career paths and suitable colleges.",
    startQuiz: "Start Quiz",

    // LOGIN PAGE
    loginTitle: "Welcome Back 👋",
    loginSubtitle: "Login to continue your career journey",
    loginEmail: "Email",
    loginPassword: "Password",
    loginBtn: "Login",
    loginSwitch: "Don't have an account?",
    loginRegisterLink: "Register",
    loginError: "❌ Server error. Try again.",

    // REGISTER PAGE
    registerTitle: "Create Account 🚀",
    registerSubtitle: "Start your career journey today",
    registerName: "Full Name",
    registerEmail: "Email",
    registerPassword: "Password",
    registerConfirm: "Confirm Password",
    registerBtn: "Register",
    registerSwitch: "Already have an account?",
    registerLoginLink: "Login",
    registerPasswordMismatch: "❌ Passwords do not match!",
    registerError: "❌ Something went wrong. Try again.",

    // QUIZ PAGE
    quizCareerExplorer: "Career Explorer",
    quizNext: "Next →",
    quizBackHome: "🏠 Back to Home",
    quizResultLabel: "Your Career Match",
    quizSuggestedCareers: "Suggested Careers",
    quizRetake: "🔄 Retake Quiz",
    quizGoHome: "🏠 Back to Home",

    // QUIZ QUESTIONS
    quizQ1: "What do you enjoy more?",
    quizQ1A: "Coding", quizQ1B: "Design", quizQ1C: "Helping People", quizQ1D: "Business",
    quizQ2: "Which subject do you like?",
    quizQ2A: "Math", quizQ2B: "Art", quizQ2C: "Biology", quizQ2D: "Economics",
    quizQ3: "Your strength?",
    quizQ3A: "Logic", quizQ3B: "Creativity", quizQ3C: "Empathy", quizQ3D: "Leadership",
    quizQ4: "Preferred work style?",
    quizQ4A: "Computer", quizQ4B: "Creative tools", quizQ4C: "People interaction", quizQ4D: "Management",
    quizQ5: "What excites you?",
    quizQ5A: "Building apps", quizQ5B: "Designing", quizQ5C: "Helping patients", quizQ5D: "Running business",

    // CAREER RESULTS
    careerTech: "Technology",
    careerDesign: "Design",
    careerMedical: "Medical",
    careerBusiness: "Business",

    // NEW.HTML — CAREER GUIDANCE
    careerPageTitle: "Career Guidance 🚀",
    selectStageTitle: "Select Your Stage 🎯",
    stageAfter10: "After 10th",
    stageAfter12: "After 12th",
    stageTopExams: "Top Competitive Exams (After 12th)",
    stageMsgPrefix: "✅ Selected: After ",
    careerTitlePrefix: "Career Guidance: After ",
    btnCourses: "Courses",
    btnExams: "Exams",
    btnColleges: "Colleges",
    careerOptions: "Career Options",
    backHomeBtn: "🏠 Back to Home",
    chatPlaceholder: "Ask something...",
    chatHeader: "Career Assistant 🤖",
    notePlaceholder: "Write your career note here...",
    noteSave: "Save",

    // Career options labels (10th)
    optDiploma: "Diploma",
    optInter: "Intermediate",
    optITI: "ITI",
    optVocational: "Vocational",
    optSports: "Sports",
    optFineArts: "Fine Arts",

    // Career options labels (12th)
    optEngineering: "Engineering",
    optMedical: "Medical",
    optCommerce: "Commerce",
    optArts: "Arts",
    optDefence: "Defence",
    optManagement: "Management",

    // Info texts (10th)
    info10Diploma: "Engineering diplomas in CS, Civil, Mechanical.",
    info10Inter: "Intermediate MPC, BiPC, MEC, CEC.",
    info10ITI: "ITI jobs like electrician, fitter.",
    info10Vocational: "Skill-based job courses.",
    info10Sports: "Sports careers & training.",
    info10FineArts: "Music, Dance, Painting.",

    // Info texts (12th)
    info12Engineering: "B.Tech, BE courses.",
    info12Medical: "MBBS, BDS, Nursing.",
    info12Commerce: "B.Com, CA, BBA.",
    info12Arts: "BA, UPSC, Humanities.",
    info12Defence: "Army, Navy, NDA.",
    info12Management: "BBA, MBA careers.",

    // COLLEGES PAGE
    collegesPageTitle: "🎓 Recommended Colleges",
    collegeRating: "⭐ Rating:",
    collegeFee: "💰 Fee:",
    collegeLocation: "📍 Location:",
    collegeCourses: "📚 Courses:",
    collegeHighlight: "✨",
    collegeBackHome: "🏠 Back to Home",

    // FLOWCHART PAGE
    flowTitle: "Career Guidance Flow 🚀",
    flowStart: "Start",
    flowLogin: "Login / Register",
    flowQuiz: "Take Quiz 🧠",
    flowResult: "Career Result",
    flowTech: "Tech 💻",
    flowDesign: "Design 🎨",
    flowMedical: "Medical 🏥",
    flowColleges: "Colleges",
    flowCourses: "Courses",
    flowExams: "Exams",
    flowChatbot: "Chatbot Guidance 🤖",
  },

  // ─────────────────────────────────────────────
  // TELUGU
  // ─────────────────────────────────────────────
  te: {
    navHome: "హోమ్",
    navColleges: "కాలేజీలు",
    navFeatures: "ఫీచర్లు",
    navSignIn: "సైన్ ఇన్",
    navSignUp: "సైన్ అప్",

    heroTitle: "మీ వ్యక్తిగత కెరీర్ & కాలేజ్ గైడ్",
    heroDesc: "AI క్విజ్‌లతో మీ మార్గాన్ని కనుగొనండి.",
    heroStart: "మీ క్విజ్ ప్రారంభించండి →",
    heroLearn: "▶ ఇది ఎలా పనిచేస్తుంది",
    statStudents: "విద్యార్థులకు మార్గనిర్దేశం",
    statCareers: "కెరీర్ మార్గాలు",
    statColleges: "కాలేజీలు జాబితాలో",

    featureMenuTitle: "ఫీచర్ ఎంచుకోండి",
    featureContact: "సంప్రదించండి",
    featureFeedback: "ఫీడ్‌బ్యాక్",
    featureQuiz: "క్విజ్",
    featureCareer: "కెరీర్",
    goHome: "హోమ్‌కు వెళ్ళు",

    contactTitle: "జట్టుతో సంప్రదించండి",
    backToFeatures: "ఫీచర్లకు తిరిగి వెళ్ళు",

    feedbackTitle: "ఫీడ్‌బ్యాక్",
    feedbackNamePlaceholder: "మీ పేరు",
    feedbackEmailPlaceholder: "మీ ఇమెయిల్",
    feedbackMsgPlaceholder: "మీ ఫీడ్‌బ్యాక్",
    feedbackSubmit: "ఫీడ్‌బ్యాక్ సమర్పించండి",

    quizSectionTitle: "క్విజ్",
    quizSectionDesc: "వ్యక్తిగత కెరీర్ మార్గాలు కనుగొనడానికి మా క్విజ్ తీసుకోండి.",
    startQuiz: "క్విజ్ ప్రారంభించండి",

    loginTitle: "తిరిగి స్వాగతం 👋",
    loginSubtitle: "మీ కెరీర్ ప్రయాణాన్ని కొనసాగించడానికి లాగిన్ అవ్వండి",
    loginEmail: "ఇమెయిల్",
    loginPassword: "పాస్‌వర్డ్",
    loginBtn: "లాగిన్",
    loginSwitch: "ఖాతా లేదా?",
    loginRegisterLink: "నమోదు చేయండి",
    loginError: "❌ సర్వర్ లోపం. మళ్ళీ ప్రయత్నించండి.",

    registerTitle: "ఖాతా సృష్టించండి 🚀",
    registerSubtitle: "నేడే మీ కెరీర్ ప్రయాణం ప్రారంభించండి",
    registerName: "పూర్తి పేరు",
    registerEmail: "ఇమెయిల్",
    registerPassword: "పాస్‌వర్డ్",
    registerConfirm: "పాస్‌వర్డ్ నిర్ధారించండి",
    registerBtn: "నమోదు",
    registerSwitch: "ఇప్పటికే ఖాతా ఉందా?",
    registerLoginLink: "లాగిన్",
    registerPasswordMismatch: "❌ పాస్‌వర్డ్‌లు సరిపోలడం లేదు!",
    registerError: "❌ ఏదో తప్పు జరిగింది. మళ్ళీ ప్రయత్నించండి.",

    quizCareerExplorer: "కెరీర్ అన్వేషకుడు",
    quizNext: "తదుపరి →",
    quizBackHome: "🏠 హోమ్‌కు తిరిగి",
    quizResultLabel: "మీ కెరీర్ మ్యాచ్",
    quizSuggestedCareers: "సూచించిన కెరీర్లు",
    quizRetake: "🔄 క్విజ్ మళ్ళీ తీసుకోండి",
    quizGoHome: "🏠 హోమ్‌కు తిరిగి",

    quizQ1: "మీకు ఏది ఎక్కువ నచ్చుతుంది?",
    quizQ1A: "కోడింగ్", quizQ1B: "డిజైన్", quizQ1C: "ప్రజలకు సహాయం", quizQ1D: "వ్యాపారం",
    quizQ2: "మీకు ఏ విషయం నచ్చుతుంది?",
    quizQ2A: "గణితం", quizQ2B: "కళ", quizQ2C: "జీవశాస్త్రం", quizQ2D: "ఆర్థికశాస్త్రం",
    quizQ3: "మీ బలం ఏమిటి?",
    quizQ3A: "తర్కం", quizQ3B: "సృజనాత్మకత", quizQ3C: "సానుభూతి", quizQ3D: "నాయకత్వం",
    quizQ4: "ఇష్టమైన పని శైలి?",
    quizQ4A: "కంప్యూటర్", quizQ4B: "సృజనాత్మక సాధనాలు", quizQ4C: "ప్రజల సంభాషణ", quizQ4D: "నిర్వహణ",
    quizQ5: "మీకు ఏది ఉత్సాహం కలిగిస్తుంది?",
    quizQ5A: "యాప్‌లు నిర్మించడం", quizQ5B: "డిజైన్", quizQ5C: "రోగులకు సహాయం", quizQ5D: "వ్యాపారం నడపడం",

    careerTech: "సాంకేతికత",
    careerDesign: "డిజైన్",
    careerMedical: "వైద్యం",
    careerBusiness: "వ్యాపారం",

    careerPageTitle: "కెరీర్ మార్గదర్శకత్వం 🚀",
    selectStageTitle: "మీ దశ ఎంచుకోండి 🎯",
    stageAfter10: "10వ తరగతి తర్వాత",
    stageAfter12: "12వ తరగతి తర్వాత",
    stageTopExams: "టాప్ పోటీ పరీక్షలు (12వ తర్వాత)",
    stageMsgPrefix: "✅ ఎంచుకున్నది: తర్వాత ",
    careerTitlePrefix: "కెరీర్ మార్గదర్శకత్వం: తర్వాత ",
    btnCourses: "కోర్సులు",
    btnExams: "పరీక్షలు",
    btnColleges: "కాలేజీలు",
    careerOptions: "కెరీర్ ఎంపికలు",
    backHomeBtn: "🏠 హోమ్‌కు తిరిగి",
    chatPlaceholder: "ఏదైనా అడగండి...",
    chatHeader: "కెరీర్ అసిస్టెంట్ 🤖",
    notePlaceholder: "మీ కెరీర్ నోట్ ఇక్కడ రాయండి...",
    noteSave: "సేవ్ చేయి",

    optDiploma: "డిప్లొమా", optInter: "ఇంటర్మీడియట్", optITI: "ఐటిఐ",
    optVocational: "వృత్తి విద్య", optSports: "క్రీడలు", optFineArts: "లలిత కళలు",
    optEngineering: "ఇంజనీరింగ్", optMedical: "వైద్యం", optCommerce: "వాణిజ్యం",
    optArts: "కళలు", optDefence: "రక్షణ", optManagement: "నిర్వహణ",

    info10Diploma: "CS, సివిల్, మెకానికల్‌లో ఇంజనీరింగ్ డిప్లొమా.",
    info10Inter: "ఇంటర్మీడియట్ MPC, BiPC, MEC, CEC.",
    info10ITI: "ఎలక్ట్రీషియన్, ఫిట్టర్ వంటి ITI ఉద్యోగాలు.",
    info10Vocational: "నైపుణ్య ఆధారిత వృత్తి కోర్సులు.",
    info10Sports: "క్రీడా వృత్తులు & శిక్షణ.",
    info10FineArts: "సంగీతం, నృత్యం, చిత్రలేఖనం.",
    info12Engineering: "B.Tech, BE కోర్సులు.",
    info12Medical: "MBBS, BDS, నర్సింగ్.",
    info12Commerce: "B.Com, CA, BBA.",
    info12Arts: "BA, UPSC, మానవీయ శాస్త్రాలు.",
    info12Defence: "ఆర్మీ, నేవీ, NDA.",
    info12Management: "BBA, MBA కెరీర్లు.",

    collegesPageTitle: "🎓 సిఫారసు చేయబడిన కాలేజీలు",
    collegeRating: "⭐ రేటింగ్:",
    collegeFee: "💰 రుసుము:",
    collegeLocation: "📍 స్థానం:",
    collegeCourses: "📚 కోర్సులు:",
    collegeHighlight: "✨",
    collegeBackHome: "🏠 హోమ్‌కు తిరిగి",

    flowTitle: "కెరీర్ మార్గదర్శకత్వం 🚀",
    flowStart: "ప్రారంభం",
    flowLogin: "లాగిన్ / నమోదు",
    flowQuiz: "క్విజ్ తీసుకోండి 🧠",
    flowResult: "కెరీర్ ఫలితం",
    flowTech: "సాంకేతికత 💻",
    flowDesign: "డిజైన్ 🎨",
    flowMedical: "వైద్యం 🏥",
    flowColleges: "కాలేజీలు",
    flowCourses: "కోర్సులు",
    flowExams: "పరీక్షలు",
    flowChatbot: "చాట్‌బాట్ మార్గదర్శకత్వం 🤖",
  },

  // ─────────────────────────────────────────────
  // HINDI
  // ─────────────────────────────────────────────
  hi: {
    navHome: "होम",
    navColleges: "कॉलेज",
    navFeatures: "फ़ीचर",
    navSignIn: "साइन इन",
    navSignUp: "साइन अप",

    heroTitle: "आपका करियर और कॉलेज गाइड",
    heroDesc: "AI क्विज़ के साथ अपना रास्ता खोजें।",
    heroStart: "क्विज़ शुरू करें →",
    heroLearn: "▶ यह कैसे काम करता है",
    statStudents: "छात्रों को मार्गदर्शन",
    statCareers: "करियर पथ",
    statColleges: "कॉलेज सूचीबद्ध",

    featureMenuTitle: "फ़ीचर चुनें",
    featureContact: "संपर्क",
    featureFeedback: "फीडबैक",
    featureQuiz: "क्विज़",
    featureCareer: "करियर",
    goHome: "होम जाएं",

    contactTitle: "टीम से संपर्क करें",
    backToFeatures: "फ़ीचर पर वापस जाएं",

    feedbackTitle: "फीडबैक",
    feedbackNamePlaceholder: "आपका नाम",
    feedbackEmailPlaceholder: "आपका ईमेल",
    feedbackMsgPlaceholder: "आपका फीडबैक",
    feedbackSubmit: "फीडबैक सबमिट करें",

    quizSectionTitle: "क्विज़",
    quizSectionDesc: "व्यक्तिगत करियर पथ खोजने के लिए हमारा क्विज़ लें।",
    startQuiz: "क्विज़ शुरू करें",

    loginTitle: "वापस स्वागत है 👋",
    loginSubtitle: "अपनी करियर यात्रा जारी रखने के लिए लॉगिन करें",
    loginEmail: "ईमेल",
    loginPassword: "पासवर्ड",
    loginBtn: "लॉगिन",
    loginSwitch: "खाता नहीं है?",
    loginRegisterLink: "रजिस्टर करें",
    loginError: "❌ सर्वर त्रुटि। फिर से प्रयास करें।",

    registerTitle: "खाता बनाएं 🚀",
    registerSubtitle: "आज अपनी करियर यात्रा शुरू करें",
    registerName: "पूरा नाम",
    registerEmail: "ईमेल",
    registerPassword: "पासवर्ड",
    registerConfirm: "पासवर्ड की पुष्टि करें",
    registerBtn: "रजिस्टर",
    registerSwitch: "पहले से खाता है?",
    registerLoginLink: "लॉगिन",
    registerPasswordMismatch: "❌ पासवर्ड मेल नहीं खाते!",
    registerError: "❌ कुछ गलत हुआ। फिर से प्रयास करें।",

    quizCareerExplorer: "करियर खोजकर्ता",
    quizNext: "अगला →",
    quizBackHome: "🏠 होम पर वापस",
    quizResultLabel: "आपका करियर मिलान",
    quizSuggestedCareers: "सुझाए गए करियर",
    quizRetake: "🔄 क्विज़ फिर लें",
    quizGoHome: "🏠 होम पर वापस",

    quizQ1: "आपको क्या ज़्यादा पसंद है?",
    quizQ1A: "कोडिंग", quizQ1B: "डिज़ाइन", quizQ1C: "लोगों की मदद", quizQ1D: "व्यापार",
    quizQ2: "आपको कौन सा विषय पसंद है?",
    quizQ2A: "गणित", quizQ2B: "कला", quizQ2C: "जीव विज्ञान", quizQ2D: "अर्थशास्त्र",
    quizQ3: "आपकी ताकत क्या है?",
    quizQ3A: "तर्क", quizQ3B: "रचनात्मकता", quizQ3C: "सहानुभूति", quizQ3D: "नेतृत्व",
    quizQ4: "पसंदीदा काम का तरीका?",
    quizQ4A: "कंप्यूटर", quizQ4B: "रचनात्मक उपकरण", quizQ4C: "लोगों से बातचीत", quizQ4D: "प्रबंधन",
    quizQ5: "आपको क्या उत्साहित करता है?",
    quizQ5A: "ऐप्स बनाना", quizQ5B: "डिज़ाइन करना", quizQ5C: "मरीजों की मदद", quizQ5D: "व्यापार चलाना",

    careerTech: "प्रौद्योगिकी",
    careerDesign: "डिज़ाइन",
    careerMedical: "चिकित्सा",
    careerBusiness: "व्यापार",

    careerPageTitle: "करियर मार्गदर्शन 🚀",
    selectStageTitle: "अपना चरण चुनें 🎯",
    stageAfter10: "10वीं के बाद",
    stageAfter12: "12वीं के बाद",
    stageTopExams: "शीर्ष प्रतियोगी परीक्षाएं (12वीं के बाद)",
    stageMsgPrefix: "✅ चुना गया: बाद में ",
    careerTitlePrefix: "करियर मार्गदर्शन: बाद में ",
    btnCourses: "कोर्स",
    btnExams: "परीक्षाएं",
    btnColleges: "कॉलेज",
    careerOptions: "करियर विकल्प",
    backHomeBtn: "🏠 होम पर वापस",
    chatPlaceholder: "कुछ पूछें...",
    chatHeader: "करियर सहायक 🤖",
    notePlaceholder: "अपना करियर नोट यहां लिखें...",
    noteSave: "सेव करें",

    optDiploma: "डिप्लोमा", optInter: "इंटरमीडिएट", optITI: "आईटीआई",
    optVocational: "व्यावसायिक", optSports: "खेल", optFineArts: "ललित कला",
    optEngineering: "इंजीनियरिंग", optMedical: "चिकित्सा", optCommerce: "वाणिज्य",
    optArts: "कला", optDefence: "रक्षा", optManagement: "प्रबंधन",

    info10Diploma: "CS, सिविल, मैकेनिकल में इंजीनियरिंग डिप्लोमा।",
    info10Inter: "इंटरमीडिएट MPC, BiPC, MEC, CEC।",
    info10ITI: "इलेक्ट्रीशियन, फिटर जैसी ITI नौकरियां।",
    info10Vocational: "कौशल-आधारित व्यावसायिक कोर्स।",
    info10Sports: "खेल करियर और प्रशिक्षण।",
    info10FineArts: "संगीत, नृत्य, चित्रकला।",
    info12Engineering: "B.Tech, BE कोर्स।",
    info12Medical: "MBBS, BDS, नर्सिंग।",
    info12Commerce: "B.Com, CA, BBA।",
    info12Arts: "BA, UPSC, मानविकी।",
    info12Defence: "सेना, नौसेना, NDA।",
    info12Management: "BBA, MBA करियर।",

    collegesPageTitle: "🎓 अनुशंसित कॉलेज",
    collegeRating: "⭐ रेटिंग:",
    collegeFee: "💰 शुल्क:",
    collegeLocation: "📍 स्थान:",
    collegeCourses: "📚 कोर्स:",
    collegeHighlight: "✨",
    collegeBackHome: "🏠 होम पर वापस",

    flowTitle: "करियर मार्गदर्शन प्रवाह 🚀",
    flowStart: "शुरुआत",
    flowLogin: "लॉगिन / रजिस्टर",
    flowQuiz: "क्विज़ लें 🧠",
    flowResult: "करियर परिणाम",
    flowTech: "प्रौद्योगिकी 💻",
    flowDesign: "डिज़ाइन 🎨",
    flowMedical: "चिकित्सा 🏥",
    flowColleges: "कॉलेज",
    flowCourses: "कोर्स",
    flowExams: "परीक्षाएं",
    flowChatbot: "चैटबॉट मार्गदर्शन 🤖",
  },

  // ─────────────────────────────────────────────
  // KANNADA
  // ─────────────────────────────────────────────
  kn: {
    navHome: "ಮನೆ",
    navColleges: "ಕಾಲೇಜುಗಳು",
    navFeatures: "ವೈಶಿಷ್ಟ್ಯಗಳು",
    navSignIn: "ಸೈನ್ ಇನ್",
    navSignUp: "ಸೈನ್ ಅಪ್",

    heroTitle: "ನಿಮ್ಮ ವೃತ್ತಿ ಮತ್ತು ಕಾಲೇಜು ಮಾರ್ಗದರ್ಶಿ",
    heroDesc: "AI ಕ್ವಿಜ್ ಮೂಲಕ ನಿಮ್ಮ ಮಾರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
    heroStart: "ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಿ →",
    heroLearn: "▶ ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    statStudents: "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾರ್ಗದರ್ಶನ",
    statCareers: "ವೃತ್ತಿ ಮಾರ್ಗಗಳು",
    statColleges: "ಕಾಲೇಜುಗಳ ಪಟ್ಟಿ",

    featureMenuTitle: "ವೈಶಿಷ್ಟ್ಯ ಆಯ್ಕೆಮಾಡಿ",
    featureContact: "ಸಂಪರ್ಕ",
    featureFeedback: "ಪ್ರತಿಕ್ರಿಯೆ",
    featureQuiz: "ಕ್ವಿಜ್",
    featureCareer: "ವೃತ್ತಿ",
    goHome: "ಮನೆಗೆ ಹೋಗಿ",

    contactTitle: "ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ",
    backToFeatures: "ವೈಶಿಷ್ಟ್ಯಗಳಿಗೆ ಹಿಂತಿರುಗಿ",

    feedbackTitle: "ಪ್ರತಿಕ್ರಿಯೆ",
    feedbackNamePlaceholder: "ನಿಮ್ಮ ಹೆಸರು",
    feedbackEmailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್",
    feedbackMsgPlaceholder: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ",
    feedbackSubmit: "ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಿ",

    quizSectionTitle: "ಕ್ವಿಜ್",
    quizSectionDesc: "ವ್ಯಕ್ತಿಗತ ವೃತ್ತಿ ಮಾರ್ಗಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ಕ್ವಿಜ್ ತೆಗೆದುಕೊಳ್ಳಿ.",
    startQuiz: "ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಿ",

    loginTitle: "ಮತ್ತೆ ಸ್ವಾಗತ 👋",
    loginSubtitle: "ನಿಮ್ಮ ವೃತ್ತಿ ಪ್ರಯಾಣ ಮುಂದುವರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ",
    loginEmail: "ಇಮೇಲ್",
    loginPassword: "ಪಾಸ್‌ವರ್ಡ್",
    loginBtn: "ಲಾಗಿನ್",
    loginSwitch: "ಖಾತೆ ಇಲ್ಲವೇ?",
    loginRegisterLink: "ನೋಂದಾಯಿಸಿ",
    loginError: "❌ ಸರ್ವರ್ ದೋಷ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

    registerTitle: "ಖಾತೆ ರಚಿಸಿ 🚀",
    registerSubtitle: "ಇಂದೇ ನಿಮ್ಮ ವೃತ್ತಿ ಪ್ರಯಾಣ ಪ್ರಾರಂಭಿಸಿ",
    registerName: "ಪೂರ್ಣ ಹೆಸರು",
    registerEmail: "ಇಮೇಲ್",
    registerPassword: "ಪಾಸ್‌ವರ್ಡ್",
    registerConfirm: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    registerBtn: "ನೋಂದಾಯಿಸಿ",
    registerSwitch: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    registerLoginLink: "ಲಾಗಿನ್",
    registerPasswordMismatch: "❌ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ!",
    registerError: "❌ ಏನೋ ತಪ್ಪಾಯಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

    quizCareerExplorer: "ವೃತ್ತಿ ಅನ್ವೇಷಕ",
    quizNext: "ಮುಂದೆ →",
    quizBackHome: "🏠 ಮನೆಗೆ ಹಿಂತಿರುಗಿ",
    quizResultLabel: "ನಿಮ್ಮ ವೃತ್ತಿ ಹೊಂದಾಣಿಕೆ",
    quizSuggestedCareers: "ಸೂಚಿಸಲಾದ ವೃತ್ತಿಗಳು",
    quizRetake: "🔄 ಕ್ವಿಜ್ ಮತ್ತೆ ತೆಗೆದುಕೊಳ್ಳಿ",
    quizGoHome: "🏠 ಮನೆಗೆ ಹಿಂತಿರುಗಿ",

    quizQ1: "ನಿಮಗೆ ಏನು ಹೆಚ್ಚು ಇಷ್ಟ?",
    quizQ1A: "ಕೋಡಿಂಗ್", quizQ1B: "ವಿನ್ಯಾಸ", quizQ1C: "ಜನರಿಗೆ ಸಹಾಯ", quizQ1D: "ವ್ಯಾಪಾರ",
    quizQ2: "ನಿಮಗೆ ಯಾವ ವಿಷಯ ಇಷ್ಟ?",
    quizQ2A: "ಗಣಿತ", quizQ2B: "ಕಲೆ", quizQ2C: "ಜೀವಶಾಸ್ತ್ರ", quizQ2D: "ಅರ್ಥಶಾಸ್ತ್ರ",
    quizQ3: "ನಿಮ್ಮ ಶಕ್ತಿ ಏನು?",
    quizQ3A: "ತರ್ಕ", quizQ3B: "ಸೃಜನಶೀಲತೆ", quizQ3C: "ಸಹಾನುಭೂತಿ", quizQ3D: "ನಾಯಕತ್ವ",
    quizQ4: "ನಿಮ್ಮ ಇಷ್ಟದ ಕೆಲಸದ ಶೈಲಿ?",
    quizQ4A: "ಕಂಪ್ಯೂಟರ್", quizQ4B: "ಸೃಜನಾತ್ಮಕ ಉಪಕರಣಗಳು", quizQ4C: "ಜನರ ಸಂಭಾಷಣೆ", quizQ4D: "ನಿರ್ವಹಣೆ",
    quizQ5: "ನಿಮ್ಮನ್ನು ಏನು ಉತ್ಸಾಹಿಸುತ್ತದೆ?",
    quizQ5A: "ಅಪ್ಲಿಕೇಶನ್ ಮಾಡುವುದು", quizQ5B: "ವಿನ್ಯಾಸ", quizQ5C: "ರೋಗಿಗಳಿಗೆ ಸಹಾಯ", quizQ5D: "ವ್ಯಾಪಾರ ನಡೆಸುವುದು",

    careerTech: "ತಂತ್ರಜ್ಞಾನ",
    careerDesign: "ವಿನ್ಯಾಸ",
    careerMedical: "ವೈದ್ಯಕೀಯ",
    careerBusiness: "ವ್ಯಾಪಾರ",

    careerPageTitle: "ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ 🚀",
    selectStageTitle: "ನಿಮ್ಮ ಹಂತ ಆಯ್ಕೆಮಾಡಿ 🎯",
    stageAfter10: "10ನೇ ತರಗತಿ ನಂತರ",
    stageAfter12: "12ನೇ ತರಗತಿ ನಂತರ",
    stageTopExams: "ಪ್ರಮುಖ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳು (12ನೇ ನಂತರ)",
    stageMsgPrefix: "✅ ಆಯ್ಕೆ: ನಂತರ ",
    careerTitlePrefix: "ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ: ನಂತರ ",
    btnCourses: "ಕೋರ್ಸ್‌ಗಳು",
    btnExams: "ಪರೀಕ್ಷೆಗಳು",
    btnColleges: "ಕಾಲೇಜುಗಳು",
    careerOptions: "ವೃತ್ತಿ ಆಯ್ಕೆಗಳು",
    backHomeBtn: "🏠 ಮನೆಗೆ ಹಿಂತಿರುಗಿ",
    chatPlaceholder: "ಏನಾದರೂ ಕೇಳಿ...",
    chatHeader: "ವೃತ್ತಿ ಸಹಾಯಕ 🤖",
    notePlaceholder: "ನಿಮ್ಮ ವೃತ್ತಿ ಟಿಪ್ಪಣಿ ಇಲ್ಲಿ ಬರೆಯಿರಿ...",
    noteSave: "ಉಳಿಸಿ",

    optDiploma: "ಡಿಪ್ಲೊಮಾ", optInter: "ಇಂಟರ್ಮೀಡಿಯೇಟ್", optITI: "ಐಟಿಐ",
    optVocational: "ವೃತ್ತಿಪರ", optSports: "ಕ್ರೀಡೆ", optFineArts: "ಲಲಿತ ಕಲೆಗಳು",
    optEngineering: "ಎಂಜಿನಿಯರಿಂಗ್", optMedical: "ವೈದ್ಯಕೀಯ", optCommerce: "ವಾಣಿಜ್ಯ",
    optArts: "ಕಲೆ", optDefence: "ರಕ್ಷಣೆ", optManagement: "ನಿರ್ವಹಣೆ",

    info10Diploma: "CS, ಸಿವಿಲ್, ಮೆಕ್ಯಾನಿಕಲ್‌ನಲ್ಲಿ ಡಿಪ್ಲೊಮಾ.",
    info10Inter: "ಇಂಟರ್ಮೀಡಿಯೇಟ್ MPC, BiPC, MEC, CEC.",
    info10ITI: "ಎಲೆಕ್ಟ್ರೀಷಿಯನ್, ಫಿಟ್ಟರ್ ಮುಂತಾದ ITI ಉದ್ಯೋಗಗಳು.",
    info10Vocational: "ಕೌಶಲ್ಯ ಆಧಾರಿತ ವೃತ್ತಿ ಕೋರ್ಸ್‌ಗಳು.",
    info10Sports: "ಕ್ರೀಡಾ ವೃತ್ತಿಗಳು ಮತ್ತು ತರಬೇತಿ.",
    info10FineArts: "ಸಂಗೀತ, ನೃತ್ಯ, ಚಿತ್ರಕಲೆ.",
    info12Engineering: "B.Tech, BE ಕೋರ್ಸ್‌ಗಳು.",
    info12Medical: "MBBS, BDS, ನರ್ಸಿಂಗ್.",
    info12Commerce: "B.Com, CA, BBA.",
    info12Arts: "BA, UPSC, ಮಾನವಿಕ.",
    info12Defence: "ಸೇನೆ, ನೌಕಾಪಡೆ, NDA.",
    info12Management: "BBA, MBA ವೃತ್ತಿಗಳು.",

    collegesPageTitle: "🎓 ಶಿಫಾರಸು ಮಾಡಲಾದ ಕಾಲೇಜುಗಳು",
    collegeRating: "⭐ ರೇಟಿಂಗ್:",
    collegeFee: "💰 ಶುಲ್ಕ:",
    collegeLocation: "📍 ಸ್ಥಳ:",
    collegeCourses: "📚 ಕೋರ್ಸ್‌ಗಳು:",
    collegeHighlight: "✨",
    collegeBackHome: "🏠 ಮನೆಗೆ ಹಿಂತಿರುಗಿ",

    flowTitle: "ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ ಹರಿವು 🚀",
    flowStart: "ಪ್ರಾರಂಭ",
    flowLogin: "ಲಾಗಿನ್ / ನೋಂದಣಿ",
    flowQuiz: "ಕ್ವಿಜ್ ತೆಗೆದುಕೊಳ್ಳಿ 🧠",
    flowResult: "ವೃತ್ತಿ ಫಲಿತಾಂಶ",
    flowTech: "ತಂತ್ರಜ್ಞಾನ 💻",
    flowDesign: "ವಿನ್ಯಾಸ 🎨",
    flowMedical: "ವೈದ್ಯಕೀಯ 🏥",
    flowColleges: "ಕಾಲೇಜುಗಳು",
    flowCourses: "ಕೋರ್ಸ್‌ಗಳು",
    flowExams: "ಪರೀಕ್ಷೆಗಳು",
    flowChatbot: "ಚಾಟ್‌ಬಾಟ್ ಮಾರ್ಗದರ್ಶನ 🤖",
  },

  // ─────────────────────────────────────────────
  // TAMIL
  // ─────────────────────────────────────────────
  ta: {
    navHome: "முகப்பு",
    navColleges: "கல்லூரிகள்",
    navFeatures: "அம்சங்கள்",
    navSignIn: "உள்நுழை",
    navSignUp: "பதிவு செய்",

    heroTitle: "உங்கள் தொழில் மற்றும் கல்லூரி வழிகாட்டி",
    heroDesc: "AI வினாடி வினா மூலம் உங்கள் பாதையை கண்டறியுங்கள்.",
    heroStart: "வினாடி வினா தொடங்கு →",
    heroLearn: "▶ இது எப்படி வேலை செய்கிறது",
    statStudents: "மாணவர்களுக்கு வழிகாட்டல்",
    statCareers: "தொழில் பாதைகள்",
    statColleges: "கல்லூரிகள் பட்டியல்",

    featureMenuTitle: "அம்சத்தை தேர்வு செய்யவும்",
    featureContact: "தொடர்பு",
    featureFeedback: "கருத்து",
    featureQuiz: "வினாடி வினா",
    featureCareer: "தொழில்",
    goHome: "முகப்புக்கு செல்",

    contactTitle: "குழுவை தொடர்பு கொள்ளுங்கள்",
    backToFeatures: "அம்சங்களுக்கு திரும்பு",

    feedbackTitle: "கருத்து",
    feedbackNamePlaceholder: "உங்கள் பெயர்",
    feedbackEmailPlaceholder: "உங்கள் மின்னஞ்சல்",
    feedbackMsgPlaceholder: "உங்கள் கருத்து",
    feedbackSubmit: "கருத்தை சமர்ப்பிக்கவும்",

    quizSectionTitle: "வினாடி வினா",
    quizSectionDesc: "தனிப்பட்ட தொழில் பாதைகளை கண்டறிய வினாடி வினா எடுங்கள்.",
    startQuiz: "வினாடி வினா தொடங்கு",

    loginTitle: "மீண்டும் வரவேற்கிறோம் 👋",
    loginSubtitle: "உங்கள் தொழில் பயணத்தை தொடர உள்நுழையவும்",
    loginEmail: "மின்னஞ்சல்",
    loginPassword: "கடவுச்சொல்",
    loginBtn: "உள்நுழை",
    loginSwitch: "கணக்கு இல்லையா?",
    loginRegisterLink: "பதிவு செய்க",
    loginError: "❌ சர்வர் பிழை. மீண்டும் முயற்சிக்கவும்.",

    registerTitle: "கணக்கை உருவாக்கு 🚀",
    registerSubtitle: "இன்றே உங்கள் தொழில் பயணத்தை தொடங்கவும்",
    registerName: "முழு பெயர்",
    registerEmail: "மின்னஞ்சல்",
    registerPassword: "கடவுச்சொல்",
    registerConfirm: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    registerBtn: "பதிவு செய்க",
    registerSwitch: "ஏற்கனவே கணக்கு உள்ளதா?",
    registerLoginLink: "உள்நுழை",
    registerPasswordMismatch: "❌ கடவுச்சொற்கள் பொருந்தவில்லை!",
    registerError: "❌ ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",

    quizCareerExplorer: "தொழில் ஆராய்ச்சியாளர்",
    quizNext: "அடுத்து →",
    quizBackHome: "🏠 முகப்புக்கு திரும்பு",
    quizResultLabel: "உங்கள் தொழில் பொருத்தம்",
    quizSuggestedCareers: "பரிந்துரைக்கப்பட்ட தொழில்கள்",
    quizRetake: "🔄 வினாடி வினா மீண்டும் எடு",
    quizGoHome: "🏠 முகப்புக்கு திரும்பு",

    quizQ1: "நீங்கள் என்ன அதிகமாக விரும்புகிறீர்கள்?",
    quizQ1A: "குறியீடு", quizQ1B: "வடிவமைப்பு", quizQ1C: "மக்களுக்கு உதவுதல்", quizQ1D: "வணிகம்",
    quizQ2: "உங்களுக்கு எந்த பாடம் பிடிக்கும்?",
    quizQ2A: "கணிதம்", quizQ2B: "கலை", quizQ2C: "உயிரியல்", quizQ2D: "பொருளியல்",
    quizQ3: "உங்கள் பலம் என்ன?",
    quizQ3A: "தர்க்கம்", quizQ3B: "படைப்பாற்றல்", quizQ3C: "அனுதாபம்", quizQ3D: "தலைமை",
    quizQ4: "விருப்பமான பணி பாணி?",
    quizQ4A: "கணினி", quizQ4B: "படைப்பு கருவிகள்", quizQ4C: "மக்கள் தொடர்பு", quizQ4D: "மேலாண்மை",
    quizQ5: "உங்களை என்ன உற்சாகப்படுத்துகிறது?",
    quizQ5A: "செயலி உருவாக்குதல்", quizQ5B: "வடிவமைப்பு", quizQ5C: "நோயாளிகளுக்கு உதவுதல்", quizQ5D: "வணிகம் நடத்துதல்",

    careerTech: "தொழில்நுட்பம்",
    careerDesign: "வடிவமைப்பு",
    careerMedical: "மருத்துவம்",
    careerBusiness: "வணிகம்",

    careerPageTitle: "தொழில் வழிகாட்டல் 🚀",
    selectStageTitle: "உங்கள் நிலையை தேர்வு செய்க 🎯",
    stageAfter10: "10ம் வகுப்பு பிறகு",
    stageAfter12: "12ம் வகுப்பு பிறகு",
    stageTopExams: "சிறந்த போட்டி தேர்வுகள் (12க்கு பிறகு)",
    stageMsgPrefix: "✅ தேர்ந்தெடுக்கப்பட்டது: பிறகு ",
    careerTitlePrefix: "தொழில் வழிகாட்டல்: பிறகு ",
    btnCourses: "படிப்புகள்",
    btnExams: "தேர்வுகள்",
    btnColleges: "கல்லூரிகள்",
    careerOptions: "தொழில் விருப்பங்கள்",
    backHomeBtn: "🏠 முகப்புக்கு திரும்பு",
    chatPlaceholder: "ஏதாவது கேளுங்கள்...",
    chatHeader: "தொழில் உதவியாளர் 🤖",
    notePlaceholder: "உங்கள் தொழில் குறிப்பை இங்கே எழுதுங்கள்...",
    noteSave: "சேமி",

    optDiploma: "டிப்ளோமா", optInter: "இடைநிலை", optITI: "ஐடிஐ",
    optVocational: "தொழிற்கல்வி", optSports: "விளையாட்டு", optFineArts: "நுண்கலை",
    optEngineering: "பொறியியல்", optMedical: "மருத்துவம்", optCommerce: "வணிகம்",
    optArts: "கலை", optDefence: "தேசிய பாதுகாப்பு", optManagement: "மேலாண்மை",

    info10Diploma: "CS, சிவில், மெக்கானிக்கல் டிப்ளோமா.",
    info10Inter: "இடைநிலை MPC, BiPC, MEC, CEC.",
    info10ITI: "மின்சார தொழிலாளர், ஃபிட்டர் போன்ற ITI வேலைகள்.",
    info10Vocational: "திறன் அடிப்படையிலான தொழிற்கல்வி படிப்புகள்.",
    info10Sports: "விளையாட்டு வாழ்க்கை மற்றும் பயிற்சி.",
    info10FineArts: "இசை, நடனம், ஓவியம்.",
    info12Engineering: "B.Tech, BE படிப்புகள்.",
    info12Medical: "MBBS, BDS, நர்சிங்.",
    info12Commerce: "B.Com, CA, BBA.",
    info12Arts: "BA, UPSC, மனிதவியல்.",
    info12Defence: "ராணுவம், கடற்படை, NDA.",
    info12Management: "BBA, MBA தொழில்கள்.",

    collegesPageTitle: "🎓 பரிந்துரைக்கப்பட்ட கல்லூரிகள்",
    collegeRating: "⭐ மதிப்பீடு:",
    collegeFee: "💰 கட்டணம்:",
    collegeLocation: "📍 இடம்:",
    collegeCourses: "📚 படிப்புகள்:",
    collegeHighlight: "✨",
    collegeBackHome: "🏠 முகப்புக்கு திரும்பு",

    flowTitle: "தொழில் வழிகாட்டல் ஓட்டம் 🚀",
    flowStart: "தொடக்கம்",
    flowLogin: "உள்நுழை / பதிவு",
    flowQuiz: "வினாடி வினா எடு 🧠",
    flowResult: "தொழில் முடிவு",
    flowTech: "தொழில்நுட்பம் 💻",
    flowDesign: "வடிவமைப்பு 🎨",
    flowMedical: "மருத்துவம் 🏥",
    flowColleges: "கல்லூரிகள்",
    flowCourses: "படிப்புகள்",
    flowExams: "தேர்வுகள்",
    flowChatbot: "சாட்போட் வழிகாட்டல் 🤖",
  }
};

// ============================================================
//  CORE FUNCTIONS
// ============================================================

function getLang() {
  return localStorage.getItem("lang") || "en";
}

function t(key) {
  const lang = getLang();
  return (translations[lang] && translations[lang][key]) ||
         (translations["en"] && translations["en"][key]) || key;
}

function applyLanguage(lang) {
  if (lang) localStorage.setItem("lang", lang);
  const currentLang = getLang();

  // Sync all language dropdowns on the page
  document.querySelectorAll(".langSelect, #langSelect").forEach(sel => {
    sel.value = currentLang;
  });

  const page = detectPage();

  if (page === "index")      applyIndex();
  if (page === "login")      applyLogin();
  if (page === "register")   applyRegister();
  if (page === "quiz")       applyQuiz();
  if (page === "new")        applyNew();
  if (page === "colleges")   applyColleges();
  if (page === "flowchart")  applyFlowchart();
}

function changeLanguage(selectEl) {
  const lang = selectEl ? selectEl.value : document.querySelector(".langSelect, #langSelect").value;
  applyLanguage(lang);
}

function detectPage() {
  const path = window.location.pathname;
  if (path.includes("login"))      return "login";
  if (path.includes("register"))   return "register";
  if (path.includes("quiz"))       return "quiz";
  if (path.includes("new"))        return "new";
  if (path.includes("colleges"))   return "colleges";
  if (path.includes("flowchart"))  return "flowchart";
  return "index";
}

// ============================================================
//  PAGE-SPECIFIC APPLY FUNCTIONS
// ============================================================

function applyIndex() {
  setIf(".hero h1", "heroTitle");
  setIf(".hero > p", "heroDesc");
  setIf(".primary-btn", "heroStart");
  setIf(".secondary-btn", "heroLearn");

  const stats = document.querySelectorAll(".stats div p");
  if (stats[0]) stats[0].innerText = t("statStudents");
  if (stats[1]) stats[1].innerText = t("statCareers");
  if (stats[2]) stats[2].innerText = t("statColleges");

  setIf("#featureMenu h2", "featureMenuTitle");
  const links = document.querySelectorAll("#featureMenu ul li a");
  if (links[0]) links[0].innerText = t("featureContact");
  if (links[1]) links[1].innerText = t("featureFeedback");
  if (links[2]) links[2].innerText = t("featureQuiz");
  if (links[3]) links[3].innerText = t("featureCareer");

  const goHomeBtn = document.querySelector("#featureMenu .primary-btn");
  if (goHomeBtn) goHomeBtn.innerText = t("goHome");

  setIf("#contactSection h2", "contactTitle");
  setIf("#contactSection .primary-btn", "backToFeatures");

  setIf("#feedbackSection h2", "feedbackTitle");
  setAttr("#fbName", "placeholder", "feedbackNamePlaceholder");
  setAttr("#fbEmail", "placeholder", "feedbackEmailPlaceholder");
  setAttr("#fbMessage", "placeholder", "feedbackMsgPlaceholder");
  setIf("#feedbackForm button[type='submit']", "feedbackSubmit");
  setIf("#feedbackSection .primary-btn", "backToFeatures");

  setIf("#quizFeatureSection h2", "quizSectionTitle");
  setIf("#quizFeatureSection p", "quizSectionDesc");
  setIf("#quizFeatureSection a.primary-btn", "startQuiz");
  setIf("#quizFeatureSection .primary-btn:last-child", "backToFeatures");

  // Navbar
  applyNavbar();
}

function applyLogin() {
  setIf(".auth-container h2", "loginTitle");
  setIf(".auth-container > p", "loginSubtitle");
  setAttr("#loginEmail", "placeholder", "loginEmail");
  setAttr("#loginPassword", "placeholder", "loginPassword");
  setIf("#loginForm button[type='submit']", "loginBtn");

  const switchP = document.querySelector(".switch");
  if (switchP) {
    const a = switchP.querySelector("a");
    // preserve the <a> tag
    switchP.childNodes.forEach(node => {
      if (node.nodeType === 3) node.textContent = t("loginSwitch") + " ";
    });
    if (a) a.innerText = t("loginRegisterLink");
  }
}

function applyRegister() {
  setIf(".auth-container h2", "registerTitle");
  setIf(".auth-container > p", "registerSubtitle");
  setAttr("#name", "placeholder", "registerName");
  setAttr("#email", "placeholder", "registerEmail");
  setAttr("#password", "placeholder", "registerPassword");
  setAttr("#confirmPassword", "placeholder", "registerConfirm");
  setIf("#registerForm button[type='submit']", "registerBtn");

  const switchP = document.querySelector(".switch");
  if (switchP) {
    const a = switchP.querySelector("a");
    switchP.childNodes.forEach(node => {
      if (node.nodeType === 3) node.textContent = t("registerSwitch") + " ";
    });
    if (a) a.innerText = t("registerLoginLink");
  }
}

function applyQuiz() {
  setIf(".profile-tag", "quizCareerExplorer");
  setIf("#nextBtn", "quizNext");
  setIf("#homeBtn", "quizBackHome");
}

function applyNew() {
  setIf("#mainTitle", "careerPageTitle");
  setIf(".stage-select h3", "selectStageTitle");

  const stageBtns = document.querySelectorAll(".stage-select button");
  if (stageBtns[0]) stageBtns[0].innerText = t("stageAfter10");
  if (stageBtns[1]) stageBtns[1].innerText = t("stageAfter12");
  if (stageBtns[2]) stageBtns[2].innerText = t("stageTopExams");

  const topBtns = document.querySelectorAll(".top-buttons button");
  if (topBtns[0]) topBtns[0].innerText = t("btnCourses");
  if (topBtns[1]) topBtns[1].innerText = t("btnExams");
  if (topBtns[2]) topBtns[2].innerText = t("btnColleges");

  setIf("#coursesSection h3", "careerOptions");
  setIf(".home-btn", "backHomeBtn");
  setAttr("#chatInput", "placeholder", "chatPlaceholder");
  setIf(".chat-header", "chatHeader");
  setAttr("#careerNote", "placeholder", "notePlaceholder");
  setIf("#saveNoteBtn", "noteSave");

  // Re-render options if stage is already set
  if (typeof loadOptions === "function") loadOptions();

  // Update stage message if already selected
  const stage = localStorage.getItem("stage");
  if (stage) {
    const stageMsg = document.getElementById("stageMsg");
    if (stageMsg && stageMsg.innerText) {
      stageMsg.innerText = t("stageMsgPrefix") + stage;
    }
    const mainTitle = document.getElementById("mainTitle");
    if (mainTitle && mainTitle.innerText !== t("careerPageTitle")) {
      mainTitle.innerText = t("careerTitlePrefix") + stage + " 🚀";
    }
  }
}

function applyColleges() {
  setIf("h1", "collegesPageTitle");
}

function applyFlowchart() {
  setIf(".title", "flowTitle");
  const boxes = document.querySelectorAll(".box");
  const texts = ["flowStart","flowLogin","flowQuiz","flowResult","flowTech","flowDesign","flowMedical","flowColleges","flowCourses","flowExams","flowChatbot"];
  boxes.forEach((box, i) => {
    if (texts[i]) box.innerText = t(texts[i]);
  });
}

function applyNavbar() {
  const navLinks = document.querySelectorAll(".nav-links li a");
  const keys = ["navHome","navColleges","navFeatures","navSignIn","navSignUp"];
  navLinks.forEach((a, i) => {
    if (keys[i]) a.innerText = t(keys[i]);
  });
}

// ─── Helpers ───
function setIf(selector, key) {
  const el = document.querySelector(selector);
  if (el) el.innerText = t(key);
}

function setAttr(selector, attr, key) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, t(key));
}

// ============================================================
//  LANG SELECTOR BUILDER  — inject a language selector on pages
//  that don't have one (login, register, quiz, etc.)
// ============================================================
function buildLangSelector() {
  // Don't inject if one already exists
  if (document.querySelector(".langSelect, #langSelect")) return;

  const sel = document.createElement("select");
  sel.className = "langSelect";
  sel.setAttribute("onchange", "changeLanguage(this)");
  sel.innerHTML = `
    <option value="en">English</option>
    <option value="te">Telugu</option>
    <option value="hi">Hindi</option>
    <option value="kn">Kannada</option>
    <option value="ta">Tamil</option>
  `;
  sel.value = getLang();
  sel.style.cssText = `
    position: fixed; top: 16px; left: 16px; z-index: 9999;
    background: rgba(15,23,42,0.9); color: #22d3ee;
    border: 1px solid rgba(34,211,238,0.4); border-radius: 8px;
    padding: 6px 10px; font-size: 13px; cursor: pointer;
    backdrop-filter: blur(8px);
  `;
  document.body.appendChild(sel);
}

// ============================================================
//  BOOT — runs on every page
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  buildLangSelector();
  applyLanguage();
});
