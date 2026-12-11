// ==================== CAREER DATA ====================
const careers = {
  ai: {
    title: "AI & Prompt Engineer",
    icon: "🤖",
    description:
      "You love experimenting with smart tools, automating boring tasks, and turning ideas into intelligent workflows using GPT and modern AI models.",
    skills: ["Prompt Engineering", "Python", "LLM APIs", "AI Automation", "Critical Thinking"],
    roadmap: [
      "Master structured prompting and AI workflows (GPT, Gemini, Claude).",
      "Learn basic Python and how REST APIs connect to AI models.",
      "Build 2–3 mini AI apps (like a study assistant or resume reviewer)."
    ]
  },
  web: {
    title: "Full-Stack Web Developer",
    icon: "💻",
    description:
      "You enjoy building interactive websites and apps from scratch, seeing instant visual results, and solving logical problems through clean code.",
    skills: ["HTML5 & CSS3", "JavaScript", "React / Next.js", "Node.js", "Git & Hosting"],
    roadmap: [
      "Build responsive websites using HTML, CSS, and vanilla JavaScript.",
      "Learn a modern frontend framework like React and version control (GitHub).",
      "Deploy live projects on Netlify/Vercel to showcase in your portfolio."
    ]
  },
  data: {
    title: "Data Scientist & Analyst",
    icon: "📊",
    description:
      "You are naturally analytical and curious about patterns, numbers, and hidden insights that help businesses make smarter decisions.",
    skills: ["Excel & SQL", "Python (Pandas)", "Data Visualization", "Statistics", "Power BI"],
    roadmap: [
      "Start with Excel/Google Sheets formulas and SQL database queries.",
      "Learn Python with Pandas and Matplotlib to clean and analyze datasets.",
      "Create interactive dashboards and publish case studies online."
    ]
  },
  design: {
    title: "UI/UX & Product Designer",
    icon: "🎨",
    description:
      "You have a sharp eye for aesthetics, colors, layouts, and user psychology — making digital products look clean and feel effortless to use.",
    skills: ["Figma", "Wireframing", "Color & Typography", "User Research", "Prototyping"],
    roadmap: [
      "Learn design fundamentals: spacing, contrast, hierarchy, and typography.",
      "Practice redesigning popular mobile apps and websites in Figma.",
      "Build a visual portfolio on Behance or Dribbble with 3 case studies."
    ]
  },
  cyber: {
    title: "Cybersecurity Specialist",
    icon: "🛡️",
    description:
      "You care deeply about digital privacy, system rules, and protecting networks from vulnerabilities — thinking like a detective and defender.",
    skills: ["Networking Basics", "Linux", "Web Security", "Ethical Hacking", "Privacy Auditing"],
    roadmap: [
      "Understand how the internet works: DNS, HTTP/HTTPS, IP, and Linux basics.",
      "Practice legal security challenges on TryHackMe or Hack The Box.",
      "Learn OWASP Top 10 web vulnerabilities and security best practices."
    ]
  }
};

// ==================== QUIZ QUESTIONS ====================
const questions = [
  {
    q: "When you get a new app or website, what catches your attention first?",
    options: [
      { text: "How smart or automated its AI features are", type: "ai" },
      { text: "How smooth, fast, and interactive the interface feels", type: "web" },
      { text: "The visual layout, colors, and clean typography", type: "design" },
      { text: "Its privacy settings, permissions, and data security", type: "cyber" }
    ]
  },
  {
    q: "Which college project sounds the most exciting to you?",
    options: [
      { text: "Building a custom GPT chatbot or AI study helper", type: "ai" },
      { text: "Coding a live website or web app from scratch", type: "web" },
      { text: "Analyzing a big dataset to predict trends with charts", type: "data" },
      { text: "Designing a sleek mobile app prototype in Figma", type: "design" }
    ]
  },
  {
    q: "How do you usually solve a tricky problem?",
    options: [
      { text: "Break it into logical steps and test different solutions", type: "web" },
      { text: "Look for numbers, facts, and patterns before deciding", type: "data" },
      { text: "Use smart tools and prompts to brainstorm faster", type: "ai" },
      { text: "Check every fine detail for loopholes or risks", type: "cyber" }
    ]
  },
  {
    q: "Which of these daily tasks would you enjoy most?",
    options: [
      { text: "Crafting creative layouts, icons, and user journeys", type: "design" },
      { text: "Writing code that powers buttons, forms, and live pages", type: "web" },
      { text: "Turning messy spreadsheets into clear visual reports", type: "data" },
      { text: "Testing systems to find bugs and lock down security", type: "cyber" }
    ]
  },
  {
    q: "What kind of YouTube video are you most likely to click?",
    options: [
      { text: "'10 Crazy Ways to Use AI & GPT to Save Hours'", type: "ai" },
      { text: "'Build a Modern Website in 30 Minutes'", type: "web" },
      { text: "'How Hackers Find Weaknesses (And How to Stop Them)'", type: "cyber" },
      { text: "'Data Reveals the Surprising Truth Behind Tech Trends'", type: "data" }
    ]
  },
  {
    q: "If you joined a startup team, which role would you pick?",
    options: [
      { text: "The Builder — coding the product and shipping features", type: "web" },
      { text: "The Designer — making the product beautiful and intuitive", type: "design" },
      { text: "The Strategist — guiding decisions with data & metrics", type: "data" },
      { text: "The Innovator — integrating AI to automate everything", type: "ai" }
    ]
  },
  {
    q: "Which skill feels most rewarding to master?",
    options: [
      { text: "Securing networks, servers, and user privacy", type: "cyber" },
      { text: "Designing interfaces that millions love using", type: "design" },
      { text: "Prompting and building AI-powered applications", type: "ai" },
      { text: "Predicting outcomes using statistics and charts", type: "data" }
    ]
  },
  {
    q: "What matters most to you in your future tech career?",
    options: [
      { text: "Staying on the cutting edge of AI & automation", type: "ai" },
      { text: "Creating real websites & apps people use every day", type: "web" },
      { text: "Protecting digital systems and solving security puzzles", type: "cyber" },
      { text: "Blending creativity with technology", type: "design" }
    ]
  }
];

// ==================== STATE & ELEMENTS ====================
let currentIdx = 0;
let answers = new Array(questions.length).fill(null);

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const adClose = document.getElementById("adClose");
const adSection = document.getElementById("advertisement");

const quizStart = document.getElementById("quizStart");
const quizActive = document.getElementById("quizActive");
const quizResult = document.getElementById("quizResult");

const startQuizBtn = document.getElementById("startQuizBtn");
const questionCounter = document.getElementById("questionCounter");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultDesc = document.getElementById("resultDesc");
const scoreBreakdown = document.getElementById("scoreBreakdown");
const resultSkills = document.getElementById("resultSkills");
const resultRoadmap = document.getElementById("resultRoadmap");
const retakeBtn = document.getElementById("retakeBtn");
const copyResultBtn = document.getElementById("copyResultBtn");
const copyToast = document.getElementById("copyToast");
const pathsGrid = document.getElementById("pathsGrid");

// ==================== NAVBAR & AD INTERACTIONS ====================
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

adClose.addEventListener("click", () => {
  adSection.classList.add("hidden");
});

// ==================== RENDER CAREER PATH CARDS ====================
function renderCareerPaths() {
  pathsGrid.innerHTML = Object.values(careers)
    .map(
      (c) => `
      <article class="path-card">
        <div class="path-icon">${c.icon}</div>
        <h3>${c.title}</h3>
        <p>${c.description}</p>
        <div class="skills-tags">
          ${c.skills.slice(0, 3).map((s) => `<span class="skill-tag">${s}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

// ==================== QUIZ FUNCTIONS ====================
function startQuiz() {
  currentIdx = 0;
  answers = new Array(questions.length).fill(null);
  quizStart.classList.add("hidden");
  quizResult.classList.add("hidden");
  quizActive.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const item = questions[currentIdx];
  const pct = Math.round(((currentIdx + 1) / questions.length) * 100);
  const letters = ["A", "B", "C", "D"];

  questionCounter.textContent = `Question ${currentIdx + 1} of ${questions.length}`;
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
  questionText.textContent = item.q;

  optionsGrid.innerHTML = "";
  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn" + (answers[currentIdx] === opt.type ? " selected" : "");
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => {
      answers[currentIdx] = opt.type;
      renderQuestion();
    });
    optionsGrid.appendChild(btn);
  });

  prevBtn.disabled = currentIdx === 0;
  nextBtn.disabled = answers[currentIdx] === null;
  nextBtn.textContent = currentIdx === questions.length - 1 ? "See My Result 🎯" : "Next →";
}

function showResult() {
  const scores = { ai: 0, web: 0, data: 0, design: 0, cyber: 0 };
  answers.forEach((type) => {
    if (type && scores[type] !== undefined) scores[type] += 1;
  });

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topKey = sorted[0][0];
  const topCareer = careers[topKey];

  resultIcon.textContent = topCareer.icon;
  resultTitle.textContent = topCareer.title;
  resultDesc.textContent = topCareer.description;

  // Breakdown bars
  scoreBreakdown.innerHTML = sorted
    .map(([key, val]) => {
      const percent = Math.round((val / questions.length) * 100);
      return `
        <div class="breakdown-item">
          <div class="breakdown-label">
            <span>${careers[key].icon} ${careers[key].title}</span>
            <strong>${percent}%</strong>
          </div>
          <div class="breakdown-track">
            <div class="breakdown-fill" style="width: ${Math.max(percent, 6)}%"></div>
          </div>
        </div>
      `;
    })
    .join("");

  // Skills & Roadmap
  resultSkills.innerHTML = topCareer.skills
    .map((s) => `<span class="skill-tag">${s}</span>`)
    .join("");

  resultRoadmap.innerHTML = topCareer.roadmap
    .map((step) => `<li>${step}</li>`)
    .join("");

  quizActive.classList.add("hidden");
  quizResult.classList.remove("hidden");
  copyToast.classList.add("hidden");
}

// ==================== EVENT LISTENERS ====================
startQuizBtn.addEventListener("click", startQuiz);

prevBtn.addEventListener("click", () => {
  if (currentIdx > 0) {
    currentIdx--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIdx < questions.length - 1) {
    currentIdx++;
    renderQuestion();
  } else {
    showResult();
  }
});

retakeBtn.addEventListener("click", startQuiz);

copyResultBtn.addEventListener("click", () => {
  const text = `My CareerPulse AI Result: ${resultTitle.textContent}! Take the interactive tech career quiz to discover yours.`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.classList.remove("hidden");
      setTimeout(() => copyToast.classList.add("hidden"), 2500);
    });
  }
});

// Initialize career cards on page load
renderCareerPaths();
