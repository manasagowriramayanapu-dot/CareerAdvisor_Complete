let selectedOption = "";

/* ========== ROADMAP DATA ========== */
const ROADMAP = {

  "10th": {

    diploma: {
      title: "Diploma (Polytechnic)",
      emoji: "🔧",
      steps: [
        { icon: "📋", label: "Entrance Exam", detail: "POLYCET (TS/AP) — State-level entrance for polytechnic admissions" },
        { icon: "📚", label: "Duration", detail: "3 years (6 semesters)" },
        { icon: "🎓", label: "Specializations", detail: "Civil, Mechanical, Electrical, Electronics, Computer Science, Chemical, Mining" },
        { icon: "🏫", label: "Top Colleges", detail: "Government Polytechnic Hyderabad, SBTET colleges, JNTUH Polytechnic, State Polytechnic Vijayawada" },
        { icon: "💼", label: "After Diploma", detail: "Join B.Tech (lateral entry 2nd year) OR get job as Junior Engineer / Technician" }
      ],
      exams: [
        { name: "POLYCET", full: "Polytechnic Common Entrance Test", body: "SBTET, Telangana / AP", note: "Main entrance for all Govt & Pvt polytechnics in TS and AP" },
        { name: "DTET Entrance", full: "Directorate of Technical Education Test", body: "State-level", note: "Some other states conduct their own polytechnic entrance" }
      ]
    },

    inter: {
      title: "Intermediate (11th & 12th)",
      emoji: "📖",
      steps: [
        { icon: "📋", label: "Admission", detail: "No entrance needed — direct admission based on 10th marks" },
        { icon: "📚", label: "Duration", detail: "2 years (MPC / BiPC / CEC / MEC / HEC streams)" },
        { icon: "🎓", label: "Streams Available", detail: "MPC (Maths, Physics, Chemistry) → Engineering | BiPC (Biology) → Medical | CEC/MEC → Commerce | HEC → Arts" },
        { icon: "🏫", label: "Top Junior Colleges", detail: "Narayana, Sri Chaitanya, Bhashyam, Vijaya, Tirumala Junior Colleges" },
        { icon: "💼", label: "After Intermediate", detail: "Appear for JEE / NEET / EAMCET / CA Foundation / CLAT based on your stream" }
      ],
      exams: [
        { name: "IPE", full: "Intermediate Public Examination", body: "BIE Telangana / AP", note: "Board exam at end of 2 years — mandatory for all students" },
        { name: "No entrance for admission", full: "Direct admission based on 10th percentage — no separate entrance needed" }
      ]
    },

    iti: {
      title: "ITI (Industrial Training Institute)",
      emoji: "⚙️",
      steps: [
        { icon: "📋", label: "Admission", detail: "Merit-based on 10th marks. Some states have a separate ITI entrance exam." },
        { icon: "📚", label: "Duration", detail: "1–2 years depending on trade chosen" },
        { icon: "🎓", label: "Popular Trades", detail: "Electrician, Fitter, Welder, Turner, Machinist, Plumber, COPA (Computer), Draughtsman, Stenography" },
        { icon: "🏫", label: "Top Institutes", detail: "Govt ITI Hyderabad, Govt ITI Secunderabad, NSTI Chennai, NSTI Mumbai, Govt ITI Warangal" },
        { icon: "💼", label: "After ITI", detail: "Apprenticeship under BHEL, ONGC, Indian Railways OR private job as Technician / Operator" }
      ],
      exams: [
        { name: "NCVT MIS Exam", full: "National Council for Vocational Training", body: "Ministry of Skill Development, Govt of India", note: "National certification exam after completing ITI — held every 6 months" },
        { name: "NAPS Apprenticeship", full: "National Apprenticeship Promotion Scheme", body: "Govt of India", note: "Get placed in companies (BHEL, Railways, ONGC) for on-the-job training after ITI" }
      ]
    },

    vocational: {
      title: "Vocational Courses",
      emoji: "🛠️",
      steps: [
        { icon: "📋", label: "Admission", detail: "Direct admission based on 10th marks — no separate entrance exam required" },
        { icon: "📚", label: "Duration", detail: "6 months to 2 years depending on course" },
        { icon: "🎓", label: "Course Options", detail: "Agriculture, Healthcare Technician, Retail Management, Tourism & Hospitality, Beauty & Wellness, Auto Repair, Food Production" },
        { icon: "🏫", label: "Institutes", detail: "Govt Vocational Junior Colleges, NIELIT Centers, Pradhan Mantri Kaushal Kendra (PMKK), NSDC partner institutes" },
        { icon: "💼", label: "Career Options", detail: "Self-employment / small business OR skilled worker in relevant industry" }
      ],
      exams: [
        { name: "PMKVY Assessment", full: "Pradhan Mantri Kaushal Vikas Yojana Certification", body: "NSDC (National Skill Development Corporation)", note: "Free skill certification by Govt of India — recognized by employers nationwide" },
        { name: "NIELIT CCC / O-Level", full: "Course on Computer Concepts / O-Level IT", body: "NIELIT", note: "For computer-related vocational courses — nationally recognized IT certification" }
      ]
    },

    sports: {
      title: "Sports / Physical Education",
      emoji: "🏆",
      steps: [
        { icon: "📋", label: "Path", detail: "Join state-level sports academy OR appear for sports quota in colleges after 10th" },
        { icon: "📚", label: "Options", detail: "SAI Training Centers | SGFI competitions | NIS Diploma in Coaching | Sports Science courses" },
        { icon: "🎓", label: "Sports Available", detail: "Cricket, Football, Badminton, Athletics, Swimming, Kabaddi, Boxing, Wrestling, Archery, Shooting" },
        { icon: "🏫", label: "Top Academies", detail: "SAI (Sports Authority of India) centers, NIS Patiala, Tata Football Academy, Inspire Institute of Sport Bellary" },
        { icon: "💼", label: "Career Options", detail: "Professional Athlete | Sports Coach | Physical Education Teacher | Sports Management after degree" }
      ],
      exams: [
        { name: "SAI Admission Test", full: "Sports Authority of India Training Center Admission", body: "Sports Authority of India (SAI)", note: "Entrance for free residential training at national-level sports academies" },
        { name: "NIS Diploma Entrance", full: "National Institute of Sports Coaching Diploma Exam", body: "NIS Patiala", note: "For becoming a certified sports coach — requires age 18+ and sports background" }
      ]
    },

    finearts: {
      title: "Fine Arts / Creative Arts",
      emoji: "🎨",
      steps: [
        { icon: "📋", label: "Admission", detail: "Portfolio submission + drawing/creative entrance test for most colleges" },
        { icon: "📚", label: "Duration", detail: "3–4 years (Diploma or BFA Degree)" },
        { icon: "🎓", label: "Specializations", detail: "Drawing & Painting, Sculpture, Applied Arts, Graphic Design, Photography, Ceramic Arts, Art History" },
        { icon: "🏫", label: "Top Colleges", detail: "Sir J.J. School of Art Mumbai, Visva-Bharati Santiniketan, College of Fine Arts Hyderabad, MSU Baroda Faculty of Fine Arts" },
        { icon: "💼", label: "Career Options", detail: "Graphic Designer | Animator | Illustrator | Art Teacher | UX/UI Designer | Photographer | Gallery Curator" }
      ],
      exams: [
        { name: "BFA Entrance", full: "Bachelor of Fine Arts Entrance Test", body: "Individual colleges / Universities", note: "Drawing test + portfolio evaluation held by each college separately" },
        { name: "NATA", full: "National Aptitude Test in Architecture", body: "Council of Architecture", note: "If interested in Architecture along with Fine Arts — conducted twice a year" }
      ]
    }

  }, // end 10th

  "12th": {

    engineering: {
      title: "Engineering (B.Tech / BE)",
      emoji: "🏗️",
      steps: [
        { icon: "📋", label: "Entrance Exams", detail: "JEE Main (national) + JEE Advanced (for IITs) + EAMCET/TGEAMCET (TS/AP state) + BITSAT (BITS Pilani)" },
        { icon: "📚", label: "Duration", detail: "4 years B.Tech | 5 years B.Tech + M.Tech integrated" },
        { icon: "🎓", label: "Popular Branches", detail: "CSE, AI/ML, Data Science, Mechanical, Civil, Electrical, ECE, Chemical, Aerospace, Biotech" },
        { icon: "🏫", label: "Top Colleges", detail: "IIT Bombay, IIT Delhi, IIT Madras | NIT Warangal, NIT Trichy | BITS Pilani | IIIT Hyderabad | VIT Vellore" },
        { icon: "💼", label: "After B.Tech", detail: "Campus placement at MNCs (Google, TCS, Infosys) OR M.Tech via GATE OR MBA OR PSU jobs via GATE" }
      ],
      exams: [
        { name: "JEE Main", full: "Joint Entrance Examination Main", body: "NTA (National Testing Agency)", note: "Conducted twice a year (Jan & Apr) — for admission to NITs, IIITs, GFTIs" },
        { name: "JEE Advanced", full: "Joint Entrance Examination Advanced", body: "IITs (rotating responsibility)", note: "Only top 2.5 lakh JEE Main qualifiers can appear — for IIT admission only" },
        { name: "TGEAMCET / APEAMCET", full: "Engineering Agriculture Medical Common Entrance Test", body: "TSCHE (TS) / APSCHE (AP)", note: "State-level exam for engineering in Telangana & AP colleges" },
        { name: "BITSAT", full: "BITS Admission Test", body: "BITS Pilani", note: "Online exam for all BITS campuses (Pilani, Goa, Hyderabad)" },
        { name: "COMEDK UGET", full: "Consortium of Medical, Engineering and Dental Colleges of Karnataka", body: "COMEDK", note: "For engineering colleges in Karnataka" }
      ]
    },

    medical: {
      title: "Medical (MBBS / BDS / BAMS)",
      emoji: "🩺",
      steps: [
        { icon: "📋", label: "Entrance Exam", detail: "NEET-UG is the only national exam — mandatory for MBBS, BDS, BAMS, BHMS, BUMS" },
        { icon: "📚", label: "Duration", detail: "MBBS: 5.5 years (incl. 1-year internship) | BDS: 5 years | BAMS/BHMS: 5.5 years" },
        { icon: "🎓", label: "Courses Available", detail: "MBBS (Allopathy) | BDS (Dental) | BAMS (Ayurveda) | BHMS (Homeopathy) | BUMS (Unani) | B.Sc Nursing | BMLT" },
        { icon: "🏫", label: "Top Colleges", detail: "AIIMS Delhi, AIIMS Hyderabad, JIPMER Puducherry, CMC Vellore, AFMC Pune, Osmania Medical College, Gandhi Medical College" },
        { icon: "💼", label: "After MBBS", detail: "MD/MS (Postgraduate specialization) via NEET-PG OR Government Doctor OR Private Practice" }
      ],
      exams: [
        { name: "NEET-UG", full: "National Eligibility cum Entrance Test (Undergraduate)", body: "NTA (National Testing Agency)", note: "Single mandatory exam for ALL medical colleges in India — held once a year" },
        { name: "NEET-PG", full: "Postgraduate Medical Entrance", body: "National Board of Examinations (NBE)", note: "After completing MBBS — for MD/MS specialization in govt and private medical colleges" }
      ]
    },

    commerce: {
      title: "Commerce (B.Com / CA / BBA)",
      emoji: "💼",
      steps: [
        { icon: "📋", label: "Paths Available", detail: "B.Com (3 yr) | BBA (3 yr) | CA (Foundation → Intermediate → Final) | CS | CMA" },
        { icon: "📚", label: "Duration", detail: "B.Com: 3 years | CA: 4–5 years | BBA: 3 years | MBA: 2 years after any graduation" },
        { icon: "🎓", label: "Specializations", detail: "Accounting, Finance, Banking, Investment, Business Management, Marketing, HR, International Trade" },
        { icon: "🏫", label: "Top Colleges", detail: "SRCC Delhi, LSR Delhi, Christ University Bangalore, Loyola Chennai, NM College Mumbai, St. Xavier's Mumbai" },
        { icon: "💼", label: "Career Options", detail: "CA / CMA (high salary) | MBA from IIM | Finance Analyst | Bank PO | Entrepreneur | Stock Broker" }
      ],
      exams: [
        { name: "CA Foundation", full: "Chartered Accountancy Foundation Exam", body: "ICAI (Institute of Chartered Accountants of India)", note: "Can register after 10+2 — first step to becoming a CA" },
        { name: "CUET", full: "Common University Entrance Test", body: "NTA", note: "For B.Com / BBA in Central Universities (Delhi University, BHU, JNU etc.)" },
        { name: "IPMAT", full: "Integrated Programme in Management Aptitude Test", body: "IIM Indore / IIM Rohtak / IIM Ranchi", note: "5-year integrated MBA directly from 12th — very competitive, top management entry" },
        { name: "SET (Symbiosis)", full: "Symbiosis Entrance Test", body: "Symbiosis International University", note: "For BBA / BBA-CA at Symbiosis Pune" },
        { name: "NPAT", full: "NMIMS Programs After Twelth", body: "SVKM's NMIMS", note: "For BBA / B.Com at NMIMS Mumbai" }
      ]
    },

    arts: {
      title: "Arts / Humanities (BA / Law / Journalism)",
      emoji: "📜",
      steps: [
        { icon: "📋", label: "Paths Available", detail: "BA (3 yr) | BA LLB (5 yr Integrated Law) | BA Journalism | BA Psychology | BA Political Science | Social Work" },
        { icon: "📚", label: "Duration", detail: "BA: 3 years | BA LLB: 5 years | MA: 2 years after BA | UPSC preparation: 1–3 years after graduation" },
        { icon: "🎓", label: "Specializations", detail: "History, Political Science, Sociology, Psychology, Economics, English Literature, Journalism, Social Work, Fine Arts" },
        { icon: "🏫", label: "Top Colleges", detail: "St. Stephen's Delhi, Miranda House Delhi, LSR Delhi, Jadavpur University, Loyola College Chennai, TISS Mumbai" },
        { icon: "💼", label: "Career Options", detail: "IAS/IPS (UPSC) | Lawyer | Journalist | Psychologist | Teacher/Professor | NGO / Social Work | Content Writer | Diplomat" }
      ],
      exams: [
        { name: "CUET", full: "Common University Entrance Test", body: "NTA", note: "For BA in Central Universities — mandatory for Delhi University, BHU, JNU etc." },
        { name: "CLAT", full: "Common Law Admission Test", body: "CLAT Consortium", note: "For BA LLB at National Law Universities (NLUs) — most competitive law entrance" },
        { name: "AILET", full: "All India Law Entrance Test", body: "NLU Delhi", note: "Separate test only for NLU Delhi (considered most prestigious NLU)" },
        { name: "UPSC CSE", full: "Civil Services Examination", body: "UPSC (Union Public Service Commission)", note: "After graduation — for IAS, IPS, IFS and 20+ other central government services" },
        { name: "IPU CET / DUET", full: "IP University CET / Delhi University Entrance Test", body: "IPU / DU", note: "For Journalism, Mass Communication, Psychology programs at Delhi universities" }
      ]
    },

    defence: {
      title: "Defence Services (Army / Navy / Air Force)",
      emoji: "🪖",
      steps: [
        { icon: "📋", label: "Entry After 12th", detail: "NDA exam (Army, Navy, Air Force) | Naval Academy (INAC) — only routes directly after 12th" },
        { icon: "📚", label: "Duration", detail: "NDA: 3 years at NDA Khadakwasla + 1 year service training = 4 years total before commissioning" },
        { icon: "🎓", label: "Entry Routes", detail: "NDA → All 3 services as Officer | Navy SSR / AA → Sailor entry | Air Force X/Y Group → Airmen entry" },
        { icon: "🏫", label: "Training Institutes", detail: "NDA Khadakwasla (Pune), INA Ezhimala (Kerala), Air Force Academy Dundigal (Hyderabad), OTA Chennai" },
        { icon: "💼", label: "Career Path", detail: "Commissioned Officer → rank progression (Lieutenant → Captain → Major → Colonel → Brigadier → General) over career" }
      ],
      exams: [
        { name: "NDA Exam", full: "National Defence Academy Examination", body: "UPSC (Union Public Service Commission)", note: "Conducted twice a year — for Army, Navy & Air Force officer entry after 12th. Age: 16.5–19.5 yrs" },
        { name: "Navy SSR", full: "Senior Secondary Recruit", body: "Indian Navy", note: "Sailor entry in Indian Navy — requires 12th with PCM + English, age 17–20 years" },
        { name: "Air Force Agniveer (X/Y Group)", full: "Airmen Recruitment under Agnipath Scheme", body: "Indian Air Force", note: "Group X (Technical) needs PCM; Group Y (Non-Tech) needs PCM/Arts/Commerce" },
        { name: "CDS", full: "Combined Defence Services Examination", body: "UPSC", note: "After graduation — for Officer entry into Army, Navy, Air Force through written exam + SSB interview" }
      ]
    },

    management: {
      title: "Management / Business (BBA / MBA)",
      emoji: "📊",
      steps: [
        { icon: "📋", label: "Entry After 12th", detail: "BBA / BMS (3 yr) directly after 12th OR IPMAT for 5-year integrated MBA at IIMs" },
        { icon: "📚", label: "Duration", detail: "BBA: 3 years | Integrated MBA (IPMAT route): 5 years | MBA after graduation: 2 years" },
        { icon: "🎓", label: "Specializations", detail: "Marketing, Finance, HR, Operations, International Business, Entrepreneurship, Supply Chain, Digital Marketing" },
        { icon: "🏫", label: "Top Colleges (BBA / Integrated MBA)", detail: "IIM Indore (IPM), Shaheed Sukhdev College DU, Christ University Bangalore, Symbiosis Pune, NMIMS Mumbai, Amity" },
        { icon: "💼", label: "Career Options", detail: "Brand Manager | Business Analyst | Investment Banker | Marketing Manager | Entrepreneur | HR Manager | Consultant" }
      ],
      exams: [
        { name: "IPMAT", full: "Integrated Programme in Management Aptitude Test", body: "IIM Indore / IIM Rohtak / IIM Ranchi", note: "5-year integrated MBA directly from 12th — top national management entry route" },
        { name: "SET (Symbiosis)", full: "Symbiosis Entrance Test", body: "Symbiosis International University Pune", note: "For BBA / BBA-CA / BBA-IT at Symbiosis Pune" },
        { name: "NPAT", full: "NMIMS Programs After Twelth", body: "SVKM's NMIMS", note: "For BBA / B.Com (Hons) at NMIMS Mumbai, Bengaluru, Hyderabad" },
        { name: "CUET", full: "Common University Entrance Test", body: "NTA", note: "For BBA / BMS at Central Universities including Delhi University" },
        { name: "CAT / XAT / MAT", full: "Management entrance for MBA", body: "IIMs / XLRI / AIMA", note: "After graduation — CAT for IIMs, XAT for XLRI, MAT for other MBA colleges" }
      ]
    }

  } // end 12th
};

/* ========== ROADMAP RENDERER ========== */
function selectOption(type) {
  const stage = localStorage.getItem("stage");
  if (!stage) { alert("Please select your stage first 🎯"); return; }

  selectedOption = type;
  const data = ROADMAP[stage][type];
  if (!data) { document.getElementById("infoBox").innerHTML = "Select a valid option."; return; }

  document.getElementById("coursesSection").classList.remove("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");

  const stepsHtml = data.steps.map((s, i) => `
    <div class="roadmap-step">
      <div class="step-circle">${i + 1}</div>
      <div class="step-content">
        <span class="step-icon-label">${s.icon} <strong>${s.label}</strong></span>
        <p>${s.detail}</p>
      </div>
    </div>
    ${i < data.steps.length - 1 ? '<div class="step-line"></div>' : ''}
  `).join("");

  document.getElementById("infoBox").innerHTML = `
    <div class="roadmap-header">
      <span style="font-size:2rem">${data.emoji}</span>
      <h3 style="margin:0 0 0 10px">${data.title} — Roadmap</h3>
    </div>
    <div class="roadmap-container">${stepsHtml}</div>
    <div style="margin-top:16px;text-align:center">
      <button class="rm-btn" onclick="showRelatedExams('${type}')">📝 View Entrance Exams</button>
    </div>
  `;
}

/* ========== SHOW RELATED EXAMS ========== */
function showRelatedExams(type) {
  const stage = localStorage.getItem("stage");
  const data = ROADMAP[stage] && ROADMAP[stage][type];
  if (!data) return;

  selectedOption = type;
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.remove("hidden");

  const examsHtml = data.exams.map(e => `
    <div class="exam-block">
      <h4>${e.name}</h4>
      <p><b>Full Name:</b> ${e.full}</p>
      ${e.body ? `<p><b>Conducting Body:</b> ${e.body}</p>` : ""}
      ${e.note ? `<p style="color:#86efac">💡 ${e.note}</p>` : ""}
    </div>
  `).join("");

  document.getElementById("examsSection").innerHTML = `
    <h3>${data.emoji} Entrance Exams — ${data.title}</h3>
    ${examsHtml}
    <div style="text-align:center;margin-top:16px">
      <button class="rm-btn" onclick="selectOption('${type}')">⬅ Back to Roadmap</button>
    </div>
  `;
}

/* ========== SHOW EXAMS (top nav) ========== */
function showExams() {
  const stage = localStorage.getItem("stage");
  if (!stage) { alert("Select your stage first 🎯"); return; }

  if (selectedOption && ROADMAP[stage] && ROADMAP[stage][selectedOption]) {
    showRelatedExams(selectedOption);
    return;
  }

  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.remove("hidden");

  const stageData = ROADMAP[stage];
  let html = `<h3>📝 All Entrance Exams — After ${stage}</h3>`;
  for (const [key, val] of Object.entries(stageData)) {
    html += `<div style="margin-bottom:8px"><div class="exam-block" style="border-color:#ec4899"><b>${val.emoji} ${val.title}</b><br>`;
    html += val.exams.map(e => `<span style="color:#22d3ee">• ${e.name}</span> — ${e.full}`).join("<br>");
    html += `</div></div>`;
  }
  document.getElementById("examsSection").innerHTML = html;
}

/* ========== SHOW COLLEGES (top nav) ========== */
function showColleges() {
  const stage = localStorage.getItem("stage");
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.remove("hidden");

  if (!stage) {
    document.getElementById("collegesSection").innerHTML = "<p>Select stage first 🎯</p>";
    return;
  }

  let html = `<h3>🏫 Recommended Colleges — After ${stage}</h3>`;

  // If a specific option is selected, show its colleges first
  if (selectedOption && ROADMAP[stage] && ROADMAP[stage][selectedOption]) {
    const d = ROADMAP[stage][selectedOption];
    const c = d.steps.find(s => s.label === "Top Colleges");
    if (c) {
      html += `<div class="exam-block" style="border-color:#ec4899">
        <h4>${d.emoji} ${d.title}</h4>
        <p>${c.detail}</p>
      </div>`;
    }
  }

  // Then show all colleges by category
  const colleges = {
    "10th": {
      "🔧 Diploma / Polytechnic": ["Govt Polytechnic Hyderabad", "Govt Polytechnic Vijayawada", "JNTUH Polytechnic", "Govt Polytechnic Karimnagar", "All SBTET-affiliated polytechnics"],
      "⚙️ ITI": ["Govt ITI Hyderabad", "Govt ITI Secunderabad", "Govt ITI Warangal", "NSTI Chennai", "NSTI Mumbai"],
      "📖 Intermediate / Junior Colleges": ["Narayana Junior College", "Sri Chaitanya", "Bhashyam", "Vijaya Junior College", "Tirumala Junior College"]
    },
    "12th": {
      "🏗️ Engineering": ["IIT Bombay", "IIT Delhi", "IIT Madras", "NIT Warangal", "NIT Trichy", "BITS Pilani", "IIIT Hyderabad", "VIT Vellore"],
      "🩺 Medical": ["AIIMS Delhi", "AIIMS Hyderabad", "JIPMER Puducherry", "CMC Vellore", "Osmania Medical College", "Gandhi Medical College Hyderabad"],
      "💼 Commerce / Management": ["SRCC Delhi", "Christ University Bangalore", "Loyola Chennai", "IIM Indore (IPM)", "Symbiosis Pune", "NMIMS Mumbai"],
      "📜 Arts / Law": ["St. Stephen's Delhi", "Miranda House", "NALSAR Hyderabad", "NLU Delhi", "Jadavpur University", "TISS Mumbai"],
      "🪖 Defence": ["NDA Khadakwasla Pune", "AFA Dundigal Hyderabad", "INA Ezhimala Kerala", "OTA Chennai"]
    }
  };

  for (const [cat, list] of Object.entries(colleges[stage])) {
    html += `<div class="exam-block"><h4>${cat}</h4>${list.map(c => `<p>🎓 ${c}</p>`).join("")}</div>`;
  }

  document.getElementById("collegesSection").innerHTML = html;
}

/* ========== TOP COMPETITIVE EXAMS BUTTON ========== */
function showTopExams() {
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");
  const section = document.getElementById("examsSection");
  section.classList.remove("hidden");

  section.innerHTML = `
    <h3>🎯 Top Competitive Exams After 12th</h3>
    <div class="exam-block"><h4>🏗️ Engineering</h4><p><b>JEE Main</b> — NITs, IIITs (NTA) &nbsp;|&nbsp; <b>JEE Advanced</b> — IITs &nbsp;|&nbsp; <b>BITSAT</b> — BITS Pilani &nbsp;|&nbsp; <b>TGEAMCET</b> — TS/AP state colleges</p></div>
    <div class="exam-block"><h4>🩺 Medical</h4><p><b>NEET-UG</b> — Only exam for MBBS, BDS, BAMS, BHMS across India (NTA) &nbsp;|&nbsp; <b>NEET-PG</b> — After MBBS for MD/MS</p></div>
    <div class="exam-block"><h4>💼 Commerce / Management</h4><p><b>CA Foundation</b> — ICAI &nbsp;|&nbsp; <b>IPMAT</b> — 5-yr MBA at IIMs &nbsp;|&nbsp; <b>CUET</b> — B.Com at Central Universities &nbsp;|&nbsp; <b>NPAT/SET</b> — NMIMS/Symbiosis BBA</p></div>
    <div class="exam-block"><h4>📜 Arts / Law</h4><p><b>CLAT</b> — National Law Universities (NLUs) &nbsp;|&nbsp; <b>AILET</b> — NLU Delhi &nbsp;|&nbsp; <b>CUET</b> — BA at Central Universities</p></div>
    <div class="exam-block"><h4>🪖 Defence</h4><p><b>NDA</b> — Army, Navy, Air Force (UPSC) &nbsp;|&nbsp; <b>Navy SSR</b> — Sailor entry &nbsp;|&nbsp; <b>Air Force Agniveer X/Y Group</b> — Airmen</p></div>
    <div class="exam-block"><h4>🏗️ Architecture</h4><p><b>NATA</b> — Council of Architecture &nbsp;|&nbsp; <b>JEE Main Paper 2</b> — NIT Architecture programs</p></div>
    <div class="exam-block"><h4>🎨 Design</h4><p><b>NID Entrance</b> — National Institute of Design &nbsp;|&nbsp; <b>NIFT Entrance</b> — Fashion Institute of Technology &nbsp;|&nbsp; <b>UCEED</b> — IIT Design programs</p></div>
  `;
}

/* ========== STAGE SELECT ========== */
function selectStage(stage) {
  localStorage.setItem("stage", stage);
  selectedOption = "";

  const tFn = (typeof t === "function") ? t : (k => k);
  document.getElementById("stageMsg").innerText = tFn("stageMsgPrefix") + stage;
  document.getElementById("mainTitle").innerText = tFn("careerTitlePrefix") + stage + " 🚀";

  loadOptions();

  document.getElementById("infoBox").innerHTML = `
    <p style="color:#94a3b8;text-align:center;padding:10px 0">👆 Click any option above to see its full roadmap</p>
  `;
  document.getElementById("coursesSection").classList.remove("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");
}

/* ========== LOAD OPTIONS ========== */
function loadOptions() {
  const stage = localStorage.getItem("stage");
  const container = document.getElementById("optionsContainer");
  if (!container) return;

  let options = [];
  if (stage === "10th") {
    options = [
      { key: "diploma",    label: "🔧 Diploma (Polytechnic)" },
      { key: "inter",      label: "📖 Intermediate (11th–12th)" },
      { key: "iti",        label: "⚙️ ITI" },
      { key: "vocational", label: "🛠️ Vocational Courses" },
      { key: "sports",     label: "🏆 Sports Academy" },
      { key: "finearts",   label: "🎨 Fine Arts" }
    ];
  }
  if (stage === "12th") {
    options = [
      { key: "engineering", label: "🏗️ Engineering (B.Tech)" },
      { key: "medical",     label: "🩺 Medical (MBBS/BDS)" },
      { key: "commerce",    label: "💼 Commerce (B.Com/CA)" },
      { key: "arts",        label: "📜 Arts & Humanities" },
      { key: "defence",     label: "🪖 Defence Services" },
      { key: "management",  label: "📊 Management (BBA/MBA)" }
    ];
  }

  container.innerHTML = options.map(opt =>
    `<button onclick="selectOption('${opt.key}')">${opt.label}</button>`
  ).join("");
}

/* ========== SECTION SWITCH ========== */
function showSection(type) {
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");

  if (type === "courses") document.getElementById("coursesSection").classList.remove("hidden");
  if (type === "exams") showExams();
  if (type === "colleges") showColleges();
}

/* ========== CHATBOT ========== */
function toggleChat() {
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function handleChat(e) {
  if (e.key !== "Enter") return;
  const input = document.getElementById("chatInput");
  const msg = input.value.toLowerCase().trim();
  input.value = "";
  const stage = localStorage.getItem("stage") || "";

  let detectedField = "";
  if (msg.includes("engineering")) detectedField = "engineering";
  else if (msg.includes("medical") || msg.includes("neet") || msg.includes("mbbs")) detectedField = "medical";
  else if (msg.includes("commerce") || msg.includes("ca ")) detectedField = "commerce";
  else if (msg.includes("arts") || msg.includes("law")) detectedField = "arts";
  else if (msg.includes("defence") || msg.includes("army") || msg.includes("nda")) detectedField = "defence";
  else if (msg.includes("management") || msg.includes("bba") || msg.includes("mba")) detectedField = "management";
  else if (msg.includes("diploma") || msg.includes("polytechnic")) detectedField = "diploma";
  else if (msg.includes("intermediate") || msg.includes("inter")) detectedField = "inter";
  else if (msg.includes("iti")) detectedField = "iti";
  else if (msg.includes("vocational")) detectedField = "vocational";
  else if (msg.includes("sports")) detectedField = "sports";
  else if (msg.includes("fine arts") || msg.includes("finearts")) detectedField = "finearts";

  let reply = "";
  if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hi 👋 Ask me about courses, exams, or colleges after 10th/12th!";
  } else if (msg.includes("exam")) {
    const s = msg.includes("10th") ? "10th" : msg.includes("12th") ? "12th" : stage;
    if (detectedField && s && ROADMAP[s] && ROADMAP[s][detectedField]) {
      reply = `📝 Exams for ${ROADMAP[s][detectedField].title}: ` + ROADMAP[s][detectedField].exams.map(ex => ex.name).join(", ");
    } else {
      reply = stage === "10th" ? "After 10th: POLYCET (Diploma), No exam for Intermediate, ITI state merit" : "After 12th: JEE Main/Advanced (Engineering), NEET (Medical), CLAT (Law), NDA (Defence), CA Foundation (Commerce), IPMAT (Management)";
    }
  } else if (msg.includes("course")) {
    reply = stage === "10th"
      ? "After 10th: 🔧 Diploma, 📖 Intermediate, ⚙️ ITI, 🛠️ Vocational, 🏆 Sports, 🎨 Fine Arts"
      : "After 12th: 🏗️ Engineering, 🩺 Medical, 💼 Commerce, 📜 Arts/Law, 🪖 Defence, 📊 Management";
  } else if (msg.includes("college")) {
    const s = msg.includes("10th") ? "10th" : msg.includes("12th") ? "12th" : stage;
    if (detectedField && s && ROADMAP[s] && ROADMAP[s][detectedField]) {
      const c = ROADMAP[s][detectedField].steps.find(st => st.label === "Top Colleges");
      reply = c ? `🏫 ${c.detail}` : "Check the Colleges tab for details";
    } else reply = "Click the 'Colleges' button or ask like 'colleges for engineering'";
  } else if (detectedField) {
    const s = msg.includes("10th") ? "10th" : msg.includes("12th") ? "12th" : stage;
    if (s && ROADMAP[s] && ROADMAP[s][detectedField]) {
      const d = ROADMAP[s][detectedField];
      reply = `${d.emoji} ${d.title}: Exams — ${d.exams.map(ex => ex.name).join(", ")}. Click the option on screen for full roadmap!`;
    }
  } else {
    reply = "Ask about courses, exams, or colleges after 10th/12th 😊 Try: 'exams for engineering' or 'colleges for medical'";
  }

  const chatBody = document.getElementById("chatBody");
  chatBody.innerHTML += `<p><b>You:</b> ${msg}</p><p><b>Bot:</b> ${reply}</p>`;
  chatBody.scrollTop = chatBody.scrollHeight;
}

/* ========== HOME ========== */
function goHome() { window.location.href = "index.html"; }

/* ========== INIT ========== */
window.addEventListener("DOMContentLoaded", () => {
  const stage = localStorage.getItem("stage");
  if (stage) {
    loadOptions();
    document.getElementById("stageMsg").innerText = "Selected: " + stage;
    document.getElementById("mainTitle").innerText = "Career Guidance After " + stage + " 🚀";
    document.getElementById("infoBox").innerHTML = `
      <p style="color:#94a3b8;text-align:center;padding:10px 0">👆 Click any option above to see its full roadmap</p>
    `;
  }
});

/* ========== CAREER NOTES ========== */
const noteToggle = document.querySelector('.note-toggle');
const saveBtn = document.getElementById("saveNoteBtn");
const noteTextarea = document.getElementById("careerNote");
let notesVisible = false;

if (noteToggle) {
  noteToggle.addEventListener('click', () => {
    notesVisible = !notesVisible;
    if (noteTextarea) noteTextarea.style.display = notesVisible ? 'block' : 'none';
    if (saveBtn) saveBtn.style.display = notesVisible ? 'block' : 'none';
  });
}

if (saveBtn) {
  saveBtn.addEventListener('click', () => {
    const note = noteTextarea.value.trim();
    if (!note) return alert("Please write something!");
    const loggedInUser = localStorage.getItem("username");
    if (!loggedInUser) return alert("Please log in first!");
    const datetime = new Date().toLocaleString();
    fetch("http://127.0.0.1:5000/save-notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: loggedInUser, note, datetime })
    })
    .then(res => res.json())
    .then(data => { alert(data.message || "✅ Note saved!"); noteTextarea.value = ""; })
    .catch(() => alert("❌ Failed to save note. Check console."));
  });
}
