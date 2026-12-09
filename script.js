const API_BASE_URL = "http://localhost:8080/api";

const examPhotos = {
  "nda": "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=900&q=80",
  "jee-main": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
  "neet": "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80",
  "cuet": "assets/cuet-ug.jpg",
  "ssc-chsl": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
  "clat": "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&w=900&q=80",
  "upsc-cse": "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80",
  "ssc-cgl": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
  "sbi-po": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
  "rbi-grade-b": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80",
  "gate": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
  "ibps-po": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
};

const fallbackExamData = [
  { id:"nda", title:"National Defence Academy (NDA)", level:"12TH", sector:"GOVERNMENT", edu:"10+2 with Physics & Math for Navy/Air Force", age:"16.5 - 19.5 years", salary:"₹56,100 - ₹1,77,500/month", body:"UPSC", intro:"Admission to the Army, Navy and Air Force wings of the National Defence Academy.", pattern:"Written examination, SSB interview and medical examination.", prep:"Revise NCERT Mathematics and General Ability subjects; practise current affairs and mock tests.", url:"https://upsc.gov.in" },
  { id:"jee-main", title:"JEE Main", level:"12TH", sector:"PRIVATE", edu:"10+2 with Physics, Chemistry and Mathematics", age:"No general age limit", salary:"₹8 - ₹24 LPA average package", body:"National Testing Agency", intro:"National entrance examination for NITs, IIITs and other centrally funded engineering institutes.", pattern:"Computer-based test followed by JoSAA counselling and institute allotment.", prep:"Strengthen NCERT concepts, solve chapter-wise questions and complete timed mock tests.", url:"https://jeemain.nta.nic.in" },
  { id:"neet", title:"NEET-UG", level:"12TH", sector:"PRIVATE", edu:"10+2 with Physics, Chemistry and Biology", age:"Minimum 17 years", salary:"₹65,000 - ₹1,60,000/month", body:"National Testing Agency", intro:"National entrance exam for MBBS, BDS, BAMS and other undergraduate medical programmes.", pattern:"Offline objective examination followed by MCC or state-level counselling.", prep:"Study NCERT Biology line by line, revise Chemistry and practise timed Physics problems.", url:"https://neet.nta.nic.in" },
  { id:"cuet", title:"CUET-UG", level:"12TH", sector:"PRIVATE", edu:"Passed or appearing in Class 12", age:"No general age limit", salary:"Varies by selected course", body:"National Testing Agency", intro:"Common entrance test for undergraduate admission to participating central and state universities.", pattern:"Domain subjects and general test conducted through a computer-based format.", prep:"Follow the latest university subject combinations and practise previous question patterns.", url:"https://cuet.nta.nic.in" },
  { id:"ssc-chsl", title:"SSC CHSL", level:"12TH", sector:"GOVERNMENT", edu:"10+2 or equivalent", age:"18 - 27 years", salary:"₹25,500 - ₹81,100/month", body:"Staff Selection Commission", intro:"Recruitment for clerical and non-technical posts in central government ministries and departments.", pattern:"Tier I, Tier II and a skill or typing test depending on the post.", prep:"Build speed in mathematics and reasoning, and revise English grammar and vocabulary.", url:"https://ssc.gov.in" },
  { id:"clat", title:"CLAT", level:"12TH", sector:"PRIVATE", edu:"Passed or appearing in Class 12", age:"No upper age limit", salary:"Varies by employer and role", body:"Consortium of NLUs", intro:"National entrance test for integrated undergraduate and postgraduate law programmes.", pattern:"Computer-based test covering language, legal reasoning, logical reasoning and current affairs.", prep:"Read editorials daily and practise comprehension, reasoning and legal passages.", url:"https://consortiumofnlus.ac.in" },
  { id:"upsc-cse", title:"UPSC Civil Services", level:"GRADUATION", sector:"GOVERNMENT", edu:"Bachelor's degree in any discipline", age:"21 - 32 years*", salary:"₹56,100 - ₹2,50,000/month", body:"Union Public Service Commission", intro:"Premier examination for IAS, IPS, IFS and other Central Services.", pattern:"Preliminary exam, written main examination and personality test.", prep:"Read standard NCERTs, newspapers, government reports and practise answer writing consistently.", url:"https://upsc.gov.in" },
  { id:"ssc-cgl", title:"SSC CGL", level:"GRADUATION", sector:"GOVERNMENT", edu:"Bachelor's degree from a recognised university", age:"18 - 32 years*", salary:"₹44,900 - ₹1,42,400/month", body:"Staff Selection Commission", intro:"Recruitment for Group B and Group C posts across central government organisations.", pattern:"Two or more computer-based tiers, with post-specific skill or document stages.", prep:"Practise speed mathematics, reasoning sets, English and general awareness.", url:"https://ssc.gov.in" },
  { id:"sbi-po", title:"SBI Probationary Officer", level:"GRADUATION", sector:"GOVERNMENT", edu:"Graduation in any discipline", age:"21 - 30 years*", salary:"₹52,000 - ₹65,000/month", body:"State Bank of India", intro:"Recruitment for management roles across India's largest public sector bank.", pattern:"Preliminary exam, mains examination, psychometric test and interview.", prep:"Improve data interpretation, reasoning, banking awareness and descriptive writing.", url:"https://sbi.co.in/careers" },
  { id:"rbi-grade-b", title:"RBI Grade B", level:"GRADUATION", sector:"GOVERNMENT", edu:"Graduation with minimum required aggregate", age:"21 - 30 years*", salary:"₹75,000 - ₹1,00,000/month", body:"Reserve Bank of India", intro:"Officer-level recruitment for policy, supervision and economic research roles.", pattern:"Preliminary exam, mains examination and interview.", prep:"Build economics and finance foundations; revise current affairs and write structured answers.", url:"https://opportunities.rbi.org.in" },
  { id:"gate", title:"GATE", level:"GRADUATION", sector:"GOVERNMENT", edu:"Engineering, technology or science qualification", age:"No general age limit", salary:"Varies: PSU and MTech opportunities", body:"IIT organising institute", intro:"Examination for postgraduate study and PSU recruitment in engineering and science disciplines.", pattern:"Computer-based subject test with general aptitude and technical sections.", prep:"Create a subject-wise revision calendar and solve at least five years of papers.", url:"https://gate2026.iitr.ac.in" },
  { id:"ibps-po", title:"IBPS PO", level:"GRADUATION", sector:"GOVERNMENT", edu:"Graduation in any discipline", age:"20 - 30 years*", salary:"₹48,000 - ₹60,000/month", body:"Institute of Banking Personnel Selection", intro:"Recruitment of probationary officers in participating public sector banks.", pattern:"Preliminary exam, mains examination, interview and final allotment.", prep:"Practise data interpretation, puzzles, English comprehension and banking awareness.", url:"https://www.ibps.in" }
];

let activeExams = [];
let savedIds = [];
try { savedIds = JSON.parse(localStorage.getItem("careerpath_bookmarks")) || []; } catch (_) { savedIds = []; }
let showingSavedOnly = false;
let currentFilters = { query:"", level:"ALL", sector:"ALL" };

async function fetchExams() {
  const grid = document.getElementById("examsGrid");
  grid.innerHTML = '<div class="empty-state"><p>Loading opportunities...</p></div>';
  try {
    const params = new URLSearchParams();
    if (currentFilters.level !== "ALL") params.append("level", currentFilters.level);
    if (currentFilters.sector !== "ALL") params.append("sector", currentFilters.sector);
    if (currentFilters.query) params.append("query", currentFilters.query);
    const response = await fetch(`${API_BASE_URL}/exams?${params}`);
    if (!response.ok) throw new Error("API unavailable");
    activeExams = await response.json();
  } catch (_) {
    const query = currentFilters.query.toLowerCase();
    activeExams = fallbackExamData.filter(exam =>
      (!query || [exam.title, exam.intro, exam.body].join(" ").toLowerCase().includes(query)) &&
      (currentFilters.level === "ALL" || exam.level === currentFilters.level) &&
      (currentFilters.sector === "ALL" || exam.sector.includes(currentFilters.sector))
    );
  }
  if (showingSavedOnly) activeExams = activeExams.filter(exam => savedIds.includes(exam.id));
  renderExamCards(activeExams);
}

function renderExamCards(exams) {
  const grid = document.getElementById("examsGrid");
  const summary = document.getElementById("resultsSummary");
  if (!grid) return;
  summary.textContent = `${exams.length} ${exams.length === 1 ? "opportunity" : "opportunities"} found`;
  if (!exams.length) {
    grid.innerHTML = `<div class="empty-state"><h3>${showingSavedOnly ? "No saved exams yet" : "No matching opportunities"}</h3><p>${showingSavedOnly ? "Use the heart button on a career card to save it." : "Try a different keyword or clear the filters."}</p><button type="button" class="btn-primary" onclick="resetFilters()">Reset filters</button></div>`;
    return;
  }
  grid.innerHTML = exams.map(exam => {
    const saved = savedIds.includes(exam.id);
    const level = exam.level === "12TH" ? "After 12th" : "After graduation";
    const badgeClass = exam.level === "12TH" ? "" : "grad";
    const photo = exam.photo || examPhotos[exam.id] || "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80";
    return `<article class="exam-card">
      <div class="exam-card-photo">
        <img src="${photo}" alt="${exam.title}" loading="lazy" onerror="this.style.display='none'">
      </div>
      <div class="card-top">
        <span class="badge ${badgeClass}">${level}</span>
        <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" onclick="toggleBookmark('${exam.id}', event)" aria-label="${saved ? "Remove" : "Save"} ${exam.title}" title="${saved ? "Remove from saved" : "Save exam"}">${saved ? "♥" : "♡"}</button>
      </div>
      <h3>${exam.title}</h3>
      <p>${exam.intro}</p>
      <div class="exam-meta">
        <div><span>Qualification</span><strong>${exam.edu}</strong></div>
        <div><span>Age limit</span><strong>${exam.age}</strong></div>
        <div><span>Indicative range</span><strong class="salary">${exam.salary}</strong></div>
      </div>
      <button type="button" class="btn-primary card-action" onclick="openExamDetails('${exam.id}')">View complete details</button>
    </article>`;
  }).join("");
  document.getElementById("savedCount").textContent = savedIds.length;
}

function filterExams() {
  showingSavedOnly = false;
  currentFilters.query = document.getElementById("searchInput").value.trim();
  currentFilters.level = document.getElementById("qualificationFilter").value;
  updatePillState(currentFilters.level);
  fetchExams();
  document.getElementById("options").scrollIntoView({ behavior:"smooth", block:"start" });
}

function setCategory(level) {
  showingSavedOnly = false;
  currentFilters.level = level;
  currentFilters.sector = "ALL";
  document.getElementById("qualificationFilter").value = level;
  updatePillState(level);
  fetchExams();
  document.getElementById("options").scrollIntoView({ behavior:"smooth", block:"start" });
}

function setType(sector) {
  showingSavedOnly = false;
  currentFilters.sector = sector;
  updatePillState(sector);
  fetchExams();
  document.getElementById("options").scrollIntoView({ behavior:"smooth", block:"start" });
}

function resetFilters() {
  showingSavedOnly = false;
  currentFilters = { query:"", level:"ALL", sector:"ALL" };
  document.getElementById("searchInput").value = "";
  document.getElementById("qualificationFilter").value = "ALL";
  updatePillState("ALL");
  fetchExams();
}

function updatePillState(filter) {
  document.querySelectorAll(".pill-btn").forEach(button => button.classList.toggle("active", button.dataset.filter === filter));
}

function toggleBookmark(examId, event) {
  if (event) event.stopPropagation();
  const index = savedIds.indexOf(examId);
  if (index >= 0) {
    savedIds.splice(index, 1);
    showToast("Exam removed from saved opportunities");
  } else {
    savedIds.push(examId);
    showToast("Exam added to your saved opportunities");
  }
  localStorage.setItem("careerpath_bookmarks", JSON.stringify(savedIds));
  renderExamCards(showingSavedOnly ? activeExams.filter(exam => savedIds.includes(exam.id)) : activeExams);
}

async function openExamDetails(examId) {
  let exam = activeExams.find(item => item.id === examId) || fallbackExamData.find(item => item.id === examId);
  try {
    const response = await fetch(`${API_BASE_URL}/exams/${examId}`);
    if (response.ok) exam = await response.json();
  } catch (_) {}
  if (!exam) return;
  document.getElementById("modalTitle").textContent = exam.title;
  document.getElementById("modalLevelBadge").textContent = exam.level === "12TH" ? "After 12th" : "After graduation";
  document.getElementById("modalLevelBadge").className = `badge ${exam.level === "12TH" ? "" : "grad"}`;
  document.getElementById("modalCategory").textContent = `${exam.body} · ${exam.sector === "GOVERNMENT" ? "Government" : "Entrance"}`;
  document.getElementById("modalIntro").textContent = exam.intro;
  document.getElementById("modalEdu").textContent = exam.edu;
  document.getElementById("modalAge").textContent = exam.age;
  document.getElementById("modalSalary").textContent = exam.salary;
  document.getElementById("modalBody").textContent = exam.body;
  document.getElementById("modalPattern").textContent = exam.pattern;
  document.getElementById("modalPrep").textContent = exam.prep;
  document.getElementById("modalOfficialLink").href = exam.url;
  openModal("examModal");
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.classList.add("modal-open");
}
function closeModal() {
  document.getElementById("examModal").classList.add("hidden");
  document.body.classList.remove("modal-open");
}
function openAuthModal(type) {
  const register = type === "register";
  document.getElementById("authTitle").textContent = register ? "Create your account" : "Welcome back";
  document.getElementById("authEyebrow").textContent = register ? "Join CareerPath India" : "Student account";
  document.getElementById("authSubmit").textContent = register ? "Create account" : "Log in";
  document.getElementById("nameFieldContainer").hidden = !register;
  document.getElementById("authName").required = register;
  openModal("authModal");
}
function closeAuthModal() {
  document.getElementById("authModal").classList.add("hidden");
  document.body.classList.remove("modal-open");
  document.getElementById("authForm").reset();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("savedButton").addEventListener("click", () => {
  showingSavedOnly = true;
  const savedExams = activeExams.filter(exam => savedIds.includes(exam.id));
  if (!savedExams.length) {
    const allSavedExams = fallbackExamData.filter(exam => savedIds.includes(exam.id));
    renderExamCards(allSavedExams);
  } else {
    renderExamCards(savedExams);
  }
  document.getElementById("options").scrollIntoView({ behavior:"smooth" });
});

document.getElementById("menuToggle").addEventListener("click", event => {
  const open = document.getElementById("navLinks").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".faq-question").forEach(button => button.addEventListener("click", () => {
  const item = button.closest(".faq-item");
  const open = item.classList.toggle("open");
  button.setAttribute("aria-expanded", String(open));
}));

document.getElementById("searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") filterExams();
});
document.getElementById("authForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Demo account flow completed successfully");
  closeAuthModal();
});
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.reset();
  showToast("Thank you for subscribing");
});

function handleContactSubmit(event) {
  event.preventDefault();
  event.currentTarget.reset();
  showToast("Your enquiry has been received");
}
document.getElementById("contactForm").onsubmit = handleContactSubmit;

document.querySelectorAll(".modal-overlay").forEach(modal => modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
  }
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closeAuthModal();
  }
});
window.addEventListener("scroll", () => document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 10));

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("savedCount").textContent = savedIds.length;
fetchExams();
