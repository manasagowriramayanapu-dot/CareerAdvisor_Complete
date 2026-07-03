document.addEventListener("DOMContentLoaded", () => {

  // ⭐ STARS
  function createStars(containerClass) {
    const container = document.querySelector(containerClass);
    if (!container) return;

    for (let i = 0; i < 25; i++) {
      let star = document.createElement("span");
      star.style.left = Math.random() * 100 + "%";
      star.style.animationDuration = (Math.random() * 10 + 8) + "s";
      star.style.animationDelay = Math.random() * 5 + "s";
      container.appendChild(star);
    }
  }


  createStars(".left");
  createStars(".right");

  // 👤 USER
  const userEl = document.querySelector(".user");
  const username = localStorage.getItem("username");

  if (userEl) {
  const currentUser = localStorage.getItem("username");
  if (currentUser) {
    userEl.innerText = "👤 " + currentUser;
  }
}

  // 🔐 PROTECT QUIZ PAGE
  if (window.location.pathname.endsWith("quiz.html")) { 
    if (!username) {
      window.location.href = "login.html";
      return;
    }
  }

  // ================= LOGIN =================
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.querySelector("input[type='email']").value;
      const password = document.querySelector("input[type='password']").value;

      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      alert(data.message);

     if (res.ok) {
  localStorage.setItem("username", data.name);

  setTimeout(() => {
    window.location.href = "quiz.html";
  }, 100);
}
    });
  }

  // ================= REGISTER =================
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.querySelector("input[type='text']").value;
      const email = document.querySelector("input[type='email']").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (password !== confirmPassword) {
        alert("Passwords do not match ❌");
        return;
      }
      
      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        window.location.href = "login.html";
      }
    });
  }
  // 👁️ PASSWORD TOGGLE (LOGIN + REGISTER)
const passwordFields = document.querySelectorAll("input[type='password']");

passwordFields.forEach(field => {
  const wrapper = document.createElement("div");
  wrapper.style.position = "relative";

  field.parentNode.insertBefore(wrapper, field);
  wrapper.appendChild(field);

  const eye = document.createElement("span");
  eye.innerText = "👁️";
  eye.style.position = "absolute";
  eye.style.right = "10px";
  eye.style.top = "50%";
  eye.style.transform = "translateY(-50%)";
  eye.style.cursor = "pointer";
  eye.style.fontSize = "16px";

  wrapper.appendChild(eye);

  eye.onclick = () => {
    field.type = field.type === "password" ? "text" : "password";
  };
});

  // ================= QUIZ =================
  const tFn = (typeof t === "function") ? t : (k => k);
  const questions = [
    { question: tFn("quizQ1"), options: [tFn("quizQ1A"), tFn("quizQ1B"), tFn("quizQ1C"), tFn("quizQ1D")], answer: "" },
    { question: tFn("quizQ2"), options: [tFn("quizQ2A"), tFn("quizQ2B"), tFn("quizQ2C"), tFn("quizQ2D")], answer: "" },
    { question: tFn("quizQ3"), options: [tFn("quizQ3A"), tFn("quizQ3B"), tFn("quizQ3C"), tFn("quizQ3D")], answer: "" },
    { question: tFn("quizQ4"), options: [tFn("quizQ4A"), tFn("quizQ4B"), tFn("quizQ4C"), tFn("quizQ4D")], answer: "" },
    { question: tFn("quizQ5"), options: [tFn("quizQ5A"), tFn("quizQ5B"), tFn("quizQ5C"), tFn("quizQ5D")], answer: "" }
  ];

  const careerMap = {
    tech: ["Software Developer", "Web Developer", "Data Analyst"],
    design: ["UI/UX Designer", "Graphic Designer", "Animator"],
    medical: ["Doctor", "Nurse", "Pharmacist"],
    business: ["Entrepreneur", "Manager", "Marketing Specialist"]
  };

  let currentQ = 0;

  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("nextBtn");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  function loadQuestion() {
    if (!questionEl) return;

    const q = questions[currentQ];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
      const btn = document.createElement("button");
      btn.innerText = option;
      btn.onclick = () => {
        q.answer = option;
        document.querySelectorAll(".options button").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        updateProgress();
      };
      optionsEl.appendChild(btn);
    });

    updateProgress();
  }

  function updateProgress() {
    const percent = ((currentQ + 1) / questions.length) * 100;
    if (progressFill) progressFill.style.width = percent + "%";
    if (progressText) progressText.innerText = `${currentQ + 1} / ${questions.length}`;
  }

  if (nextBtn) {
    nextBtn.onclick = () => {
      if (!questions[currentQ].answer) {
        alert("Select option ⚠️");
        return;
      }

      currentQ++;

      if (currentQ < questions.length) {
        loadQuestion();
      } else {
        showResult();
      }
    };
  }
async function showResult() {
  const answers = questions.map(q => q.answer);

  const res = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ answers })
  });

  const data = await res.json();

  const rFn = (typeof t === "function") ? t : (k => k);
  document.querySelector(".quiz-container").innerHTML = `
    <div class="result-box">
      <h2>${rFn("quizResultLabel")}</h2>
      <h1>${data.career.toUpperCase()} 🚀</h1>
      <p>${rFn("quizSuggestedCareers")}</p>
    </div>
  `;

  // Save userData for chatbot/profile
  localStorage.setItem("userData", JSON.stringify({ result: data.career }));
  updateProfileTag();

  // Create Back to Home button dynamically
  const homeBtn = document.createElement("button");
  homeBtn.textContent = rFn("quizBackHome");
  homeBtn.className = "home-btn";
  homeBtn.onclick = () => { window.location.href = "index.html"; };

  document.querySelector(".quiz-container").appendChild(homeBtn);

  // Hide quiz header after completion (optional)
  const quizHeader = document.getElementById("quizHeader");
  if (quizHeader) quizHeader.style.display = "none";
}
  // Load first question
  if (questionEl) {
    loadQuestion();
  }
});

// 🚀 START QUIZ
function startQuiz() {
  const user = localStorage.getItem("username");
  if (user) {
    localStorage.removeItem("userData");
    window.location.href = "quiz.html";
  } else {
    window.location.href = "login.html";
  }
}

// 🏠 HOME BUTTON
function goHome() {
  window.location.href = "index.html";
}

// 🎓 COLLEGES BUTTON
function openColleges() {
  const data = JSON.parse(localStorage.getItem("userData"));
  if (!data) {
    alert("Complete quiz first 🧠");
    window.location.href = "quiz.html";
    return;
  }
  window.location.href = "colleges.html";
}

// ===== SHOW/HIDE SECTIONS =====
function showHome() {
  hideAllSections();
  document.getElementById('homeSection').style.display = 'block';
}

function showFeatureMenu() {
  hideAllSections();
  document.getElementById('featureMenu').style.display = 'flex';
}

function showContact() {
  hideAllSections();
  document.getElementById('contactSection').style.display = 'block';
  loadContacts();
}

function showFeedback() {
  hideAllSections();
  document.getElementById('feedbackSection').style.display = 'block';
}

function showQuizFeature() {
  hideAllSections();
  document.getElementById('quizFeatureSection').style.display = 'block';
}

function hideAllSections() {
  const ids = [
    'homeSection',
    'featureMenu',
    'contactSection',
    'feedbackSection',
    'quizFeatureSection'
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
}

// ===== CONTACT DATA (localStorage-backed) =====
const DEFAULT_CONTACTS = [
  {name: "Dr. Poornima Mam", phone: "+91 9848653210", role: "Career Counselor", img: "Profile1.png"},
  {name: "Veda Mam",         phone: "+91 984818250",  role: "Academic Advisor",  img: "Profile1.png"},
  {name: "Sukrutha",         phone: "+91 7730873385", role: "Student Mentor",    img: "Profile2.jpeg"},
  {name: "Manasa",           phone: "+91 984818250",  role: "Career Advisor",    img: "Profile3.jpeg"}
];

function getContacts() {
  const stored = localStorage.getItem("ca_contacts");
  return stored ? JSON.parse(stored) : DEFAULT_CONTACTS;
}

function saveContacts(arr) {
  localStorage.setItem("ca_contacts", JSON.stringify(arr));
}

function loadContacts() {
  const container = document.getElementById('contactContainer');
  container.innerHTML = '';

  // Add Contact button
  const addBtn = document.createElement('div');
  addBtn.className = 'contact-card add-contact-card';
  addBtn.innerHTML = `
    <div class="add-contact-icon">＋</div>
    <p style="color:#22d3ee;margin:8px 0 0;font-weight:600">Add Contact</p>
  `;
  addBtn.onclick = () => openContactModal();
  container.appendChild(addBtn);

  const contacts = getContacts();
  contacts.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    const imgSrc = c.img && c.img.startsWith('data:') ? c.img : c.img;
    card.innerHTML = `
      <div class="contact-img-wrap">
        <img src="${imgSrc}" alt="${c.name}" class="contact-img"
          onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'80\\' height=\\'80\\'><circle cx=\\'40\\' cy=\\'40\\' r=\\'40\\' fill=\\'%2322d3ee\\'/><text x=\\'50%\\' y=\\'54%\\' text-anchor=\\'middle\\' fill=\\'white\\' font-size=\\'32\\' font-family=\\'Arial\\'>${c.name.charAt(0).toUpperCase()}</text></svg>'">
        <button class="img-edit-btn" title="Change Photo" onclick="changeContactPhoto(${i}, event)">📷</button>
      </div>
      <div class="contact-info">
        <h4>${c.name}</h4>
        ${c.role ? `<p class="contact-role">${c.role}</p>` : ''}
        <p>${c.phone}</p>
      </div>
      <div class="contact-actions">
        <button class="contact-edit-btn" onclick="editContact(${i}, event)">✏️ Edit</button>
        <button class="contact-del-btn"  onclick="deleteContact(${i}, event)">🗑️</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// ---- Change just the photo of an existing contact ----
function changeContactPhoto(index, e) {
  e.stopPropagation();
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const contacts = getContacts();
      contacts[index].img = ev.target.result;
      saveContacts(contacts);
      loadContacts();
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

// ---- Delete a contact ----
function deleteContact(index, e) {
  e.stopPropagation();
  if (!confirm('Remove this contact?')) return;
  const contacts = getContacts();
  contacts.splice(index, 1);
  saveContacts(contacts);
  loadContacts();
}

// ---- Edit an existing contact ----
function editContact(index, e) {
  e.stopPropagation();
  const contacts = getContacts();
  openContactModal(contacts[index], index);
}

// ---- Modal: Add or Edit contact ----
function openContactModal(existing = null, editIndex = null) {
  // Remove any old modal
  const old = document.getElementById('contactModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'contactModal';
  modal.style.cssText = `
    position:fixed;top:0;left:0;width:100%;height:100%;
    background:rgba(0,0,0,0.7);z-index:9999;
    display:flex;align-items:center;justify-content:center;
  `;

  const previewSrc = existing && existing.img
    ? existing.img
    : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='90' height='90'><circle cx='45' cy='45' r='45' fill='%2322d3ee'/><text x='50%' y='56%' text-anchor='middle' fill='white' font-size='36' font-family='Arial'>?</text></svg>";

  modal.innerHTML = `
    <div style="background:#0f172a;border:2px solid #22d3ee;border-radius:16px;padding:30px;width:340px;max-width:95vw;position:relative">
      <button onclick="document.getElementById('contactModal').remove()"
        style="position:absolute;top:12px;right:14px;background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer">✖</button>
      <h3 style="margin:0 0 20px;color:#22d3ee;text-align:center">${editIndex !== null ? '✏️ Edit Contact' : '➕ Add Contact'}</h3>

      <div style="text-align:center;margin-bottom:18px">
        <div style="position:relative;display:inline-block">
          <img id="modalPreview" src="${previewSrc}" style="width:90px;height:90px;border-radius:50%;border:2px solid #22d3ee;object-fit:cover">
          <label for="modalPhotoInput" style="position:absolute;bottom:0;right:0;background:#ec4899;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px" title="Upload Photo">📷</label>
        </div>
        <input id="modalPhotoInput" type="file" accept="image/*" style="display:none">
        <p style="color:#94a3b8;font-size:12px;margin:6px 0 0">Click 📷 to upload photo</p>
      </div>

      <input id="modalName"  type="text"  placeholder="Full Name *"   value="${existing ? existing.name : ''}"
        style="width:100%;padding:10px;margin-bottom:10px;border-radius:8px;border:1px solid #22d3ee;background:rgba(255,255,255,0.06);color:white;outline:none;box-sizing:border-box">
      <input id="modalPhone" type="text"  placeholder="Phone Number *" value="${existing ? existing.phone : ''}"
        style="width:100%;padding:10px;margin-bottom:10px;border-radius:8px;border:1px solid #22d3ee;background:rgba(255,255,255,0.06);color:white;outline:none;box-sizing:border-box">
      <input id="modalRole"  type="text"  placeholder="Role (e.g. Career Counselor)" value="${existing ? existing.role || '' : ''}"
        style="width:100%;padding:10px;margin-bottom:18px;border-radius:8px;border:1px solid #22d3ee;background:rgba(255,255,255,0.06);color:white;outline:none;box-sizing:border-box">

      <button onclick="saveContactFromModal(${editIndex})"
        style="width:100%;padding:11px;border:none;border-radius:8px;background:linear-gradient(45deg,#22d3ee,#ec4899);color:white;font-weight:700;font-size:15px;cursor:pointer">
        ${editIndex !== null ? 'Save Changes' : 'Add Contact'}
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  // Live photo preview
  let selectedPhotoData = null;
  document.getElementById('modalPhotoInput').addEventListener('change', function() {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      selectedPhotoData = ev.target.result;
      document.getElementById('modalPreview').src = selectedPhotoData;
    };
    reader.readAsDataURL(file);
  });

  // Store selected photo on window so saveContactFromModal can access it
  window._selectedContactPhoto = null;
  document.getElementById('modalPhotoInput').addEventListener('change', function() {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      window._selectedContactPhoto = ev.target.result;
      document.getElementById('modalPreview').src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function saveContactFromModal(editIndex) {
  const name  = document.getElementById('modalName').value.trim();
  const phone = document.getElementById('modalPhone').value.trim();
  const role  = document.getElementById('modalRole').value.trim();

  if (!name || !phone) { alert('Name and Phone are required!'); return; }

  const contacts = getContacts();
  const photoData = window._selectedContactPhoto;

  if (editIndex !== null) {
    contacts[editIndex].name  = name;
    contacts[editIndex].phone = phone;
    contacts[editIndex].role  = role;
    if (photoData) contacts[editIndex].img = photoData;
  } else {
    contacts.push({
      name,
      phone,
      role,
      img: photoData || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><circle cx='40' cy='40' r='40' fill='%2322d3ee'/><text x='50%' y='54%' text-anchor='middle' fill='white' font-size='32' font-family='Arial'>" + name.charAt(0).toUpperCase() + "</text></svg>"
    });
  }

  saveContacts(contacts);
  window._selectedContactPhoto = null;
  document.getElementById('contactModal').remove();
  loadContacts();
}

// ===== FEEDBACK FORM =====
const feedbackForm = document.getElementById('feedbackForm');
const feedbackList = document.getElementById('feedbackList');

if(feedbackForm){
  feedbackForm.addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('fbName').value;
  const email = document.getElementById('fbEmail').value;
  const message = document.getElementById('fbMessage').value;

  const res = await fetch("http://127.0.0.1:5000/submit-feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, message })
  });

  const data = await res.json();
  alert(data.message || "Feedback sent!");

  feedbackForm.reset();
});

  displayFeedbacks();
}

function displayFeedbacks() {
  const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
  if(feedbackList){
    feedbackList.innerHTML = feedbacks.map(f => `
      <div class="feedback-item">
        <h4>${f.name} (${f.email})</h4>
        <p>${f.message}</p>
      </div>
    `).join('');
  }
}

// ===== INITIALIZE =====
if (document.getElementById('homeSection')) {
  showHome();
}
// ===== CHATBOT =====

function toggleChatbot() {
  const box = document.getElementById("chatbotBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

async function sendMessage() {
  const input = document.getElementById("chatInput");
  const chatBody = document.getElementById("chatBody");

  const msg = input.value;
  if (!msg) return;

  chatBody.innerHTML += `<div class="user-msg">${msg}</div>`;

  const res = await fetch("http://127.0.0.1:5000/chat", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ message: msg })
  });

  const data = await res.json();

  chatBody.innerHTML += `<div class="bot-msg">${data.reply}</div>`;
  input.value = "";
}

// ===== BOT LOGIC =====

function getBotReply(msg) {
  msg = msg.toLowerCase().trim();

  const userData = JSON.parse(localStorage.getItem("userData"));
  const username = localStorage.getItem("username");

  // ===== GREETING =====
  if (msg.includes("hi") || msg.includes("hello")) {
    return `Hi ${username || "there"} 👋 How can I help you today?`;
  }

  // ===== ABOUT USER =====
  if (msg.includes("about me") || msg.includes("who am i")) {
    if (userData) {
      return `👤 Name: ${username}\n🎯 Career Path: ${userData.result.toUpperCase()} 🚀`;
    }
    return username 
      ? `You are ${username} 😊 Take the quiz to know your career path!`
      : "Please login and take quiz to know about yourself!";
  }

  // ===== NAME =====
  if (msg.includes("name")) {
    return username 
      ? `Your name is ${username} 😊`
      : "Please login so I can know your name!";
  }

  // ===== CAREERS =====
  if (
    msg.includes("career") ||
    msg.includes("careers") ||
    msg.includes("recommend") ||
    msg.includes("suggest")
  ) {
    return "Top career paths: 💻 Tech, 🎨 Design, 🏥 Medical, 💼 Business";
  }

  // ===== SKILLS =====
  if (msg === "skills" || msg.includes("my skills")) {
    if (userData) {
      return `Based on your quiz, your strength is in ${userData.result.toUpperCase()} 🚀`;
    }
    return "Tell me your interest (tech/design/medical/business) or take quiz 🧠";
  }

  // ===== TECH FIELD =====
  if (
    msg.includes("tech") ||
    msg.includes("coding") ||
    msg.includes("developer")
  ) {
    return "💻 Tech careers:\n- Software Developer\n- Web Developer\n- AI Engineer\n- Data Analyst";
  }

  // ===== DESIGN =====
  if (msg.includes("design")) {
    return "🎨 Design careers:\n- UI/UX Designer\n- Graphic Designer\n- Animator";
  }

  // ===== MEDICAL =====
  if (msg.includes("medical") || msg.includes("doctor")) {
    return "🏥 Medical careers:\n- Doctor\n- Nurse\n- Pharmacist";
  }

  // ===== BUSINESS =====
  if (msg.includes("business") || msg.includes("mba")) {
    return "💼 Business careers:\n- Entrepreneur\n- Manager\n- Marketing Specialist";
  }

  // ===== FOLLOW-UP (IN THAT / MORE) 🔥
  if (msg.includes("in that") || msg.includes("more") || msg.includes("details")) {
    return "You can explore roles like Software Developer, Data Analyst, UI Designer depending on your interest 🚀";
  }

  // ===== COLLEGES =====
  if (msg.includes("college")) {
    if (userData) {
      return `🎓 Based on your profile (${userData.result.toUpperCase()}), go to Colleges section for best options!`;
    }
    return "Take the quiz first 🧠 then I can suggest colleges!";
  }

  // ===== PERSONAL CAREER =====
  if (userData && msg.includes("my career")) {
    return `Your best suited field is ${userData.result.toUpperCase()} 🚀`;
  }

  // ===== SHORT INPUT FIX =====
  if (msg.length < 4) {
    return "Please type a bit more so I can understand 😊";
  }
  // ===== POLITE CONVERSATION =====
if (msg.includes("thank") || msg.includes("thanks")) {
  return "You're welcome 😊 Happy to help!";
}

if (msg.includes("ok") || msg.includes("okay")) {
  return "👍 Great! Let me know if you need anything else.";
}

if (msg.includes("bye")) {
  return "Goodbye 👋 All the best for your career 🚀";
}

if (msg.includes("how are you")) {
  return "I'm doing great 🤖 Ready to guide you!";
}
  // ===== DEFAULT =====
  return "Ask me about careers, your skills, or colleges 🎯";
} 

let selectedOption = "";

/* SECTION SWITCH */
function showSection(type) {
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");

  if (type === "courses") {
    document.getElementById("coursesSection").classList.remove("hidden");
  }

  if (type === "exams") {
    showExams();
  }

  if (type === "colleges") {
    showColleges();
  }
   if (type === "topExams") {
    showTopExams(); // 🔥 NEW FUNCTION
  }
}
function showTopExams() {
  const section = document.getElementById("examsSection");
  section.classList.remove("hidden");

  section.innerHTML = `
    <h3>🎯 Top Competitive Exams After 12th</h3>

    <div class="exam-block">
      <h4>🏗️ Architecture</h4>
      <p>JEE Advanced AAT, COMEDK UGET, DASA, JEE Main Paper II, NATA</p>
    </div>

    <div class="exam-block">
      <h4>🌾 Agriculture</h4>
      <p>ICAR Exam, State Level Exams</p>
    </div>

    <div class="exam-block">
      <h4>🎨 Design</h4>
      <p>CEPT, FDDI, NID, NIFT, NATA</p>
    </div>

    <div class="exam-block">
      <h4>🪖 Defense</h4>
      <p>CDS (UPSC), NDA, Navy B.Tech Entry, TES, IMU CET</p>
    </div>

    <div class="exam-block">
      <h4>💻 Engineering</h4>
      <p>BITSAT, IISc Bangalore, JEE Advanced, JEE Main, State Exams</p>
    </div>
  `;
}

/* COURSE INFO */
function selectOption(type) {
  selectedOption = type;

  const info = {
    diploma: "Engineering diplomas in CSE,ECE,EEE,Civil, Mechanical.",
    inter: "Intermediate MPC, BiPC, MEC, CEC.",
    iti: "ITI jobs like electrician, fitter.",
    vocational: "Skill-based job courses.",
    sports: "Athlete & coaching careers.",
    commerce: "CA, Business, Finance.",
    arts: "Humanities & UPSC careers.",
    defence: "Army, Navy, NDA exams.",
    agriculture: "Farming & agri science.",
    finearts: "Music, Dance, Painting."
  };

  document.getElementById("infoBox").innerText = info[type];
}

/* EXAMS */
function showExams() {
  const exams = {
    diploma: "POLYCET",
    inter: "EAMCET, NEET, JEE,EAPCET",
    iti: "ITI Entrance",
    commerce: "CA Foundation,CUET,CSEET,CMA,IPMAT",
    defence: "NDA Exam"
  };

  document.getElementById("examsSection").classList.remove("hidden");
  document.getElementById("examsSection").innerHTML =
    `<h3>Exams</h3><p>${exams[selectedOption] || "Select course first"}</p>`;
}

/* COLLEGES */
function showColleges() {
  const data = JSON.parse(localStorage.getItem("userData"));

  document.getElementById("collegesSection").classList.remove("hidden");

  if (!data) {
    document.getElementById("collegesSection").innerHTML =
      "<p>Complete quiz first 🧠</p>";
    return;
  }

  const map = {
    tech: ["IIIT Hyderabad", "JNTU", "CBIT","MGIT","VNRVJIET"],
    design: ["NIFT Hyderabad","MIT Institute"],
    medical: ["Osmania Medical College","RIMS","AIIMS"],
    business: ["ICFAI Business School,SCALAR scholl of technology"]
  };

  const colleges = map[data.result];

  document.getElementById("collegesSection").innerHTML =
    `<h3>Recommended Colleges</h3>
     ${colleges.map(c => `<p>🎓 ${c}</p>`).join("")}`;
}

/* CHATBOT */
function toggleChat() {
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function handleChat(e) {
  if (e.key !== "Enter") return;

  const input = document.getElementById("chatInput");
  const msg = input.value.toLowerCase();
  input.value = "";

  let reply = "";

  if (msg.includes("course")) {
    reply = "Choose Diploma, Inter, ITI based on your interest 🎯";
  }
  else if (msg.includes("college")) {
    reply = "Go to Colleges section 🎓";
  }
  else if (msg.includes("skill")) {
    const data = JSON.parse(localStorage.getItem("userData"));
    reply = data ? `You are strong in ${data.result} 🚀` : "Take quiz first";
  }
  else if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hi 👋 Ask me about courses, exams or colleges!";
  }
  else {
    reply = "Ask about courses, exams or colleges 😊";
  }

  const chatBody = document.getElementById("chatBody");
  chatBody.innerHTML += `<p><b>You:</b> ${msg}</p>`;
  chatBody.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
}
// 🌍 LANGUAGE DATA
// 🌍 Language handled by i18n.js
// 🎯 SAVE STAGE
function selectStage(stage) {
  localStorage.setItem("stage", stage);

  document.getElementById("stageMsg").innerText =
    "✅ Selected: After " + stage;

  // Reset previous selection
  selectedOption = "";
}