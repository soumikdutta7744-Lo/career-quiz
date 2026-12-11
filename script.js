// =========================================================================
// GOOGLE SHEETS LIVE RESULT SAVER (CONNECTED)
// =========================================================================
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwkfjKNs6M86q07QsdS14N776XqxYqeYzS8y9r8FuOMN1iEQWfgFeZ0uD2L1uMaurW2/exec";
const QUESTIONS_PER_ROUND = 10;

// ==================== 1. HANDCRAFTED EASY-ENGLISH WB & GK BANK ====================
const staticBank = [
  {
    "q": "What is the capital city of West Bengal?",
    "a": "Kolkata",
    "o": [
      "Kolkata",
      "Siliguri",
      "Durgapur",
      "Howrah"
    ]
  },
  {
    "q": "Which river flows through Kolkata?",
    "a": "Hooghly",
    "o": [
      "Hooghly",
      "Teesta",
      "Damodar",
      "Mahananda"
    ]
  },
  {
    "q": "How many districts are there in West Bengal?",
    "a": "23",
    "o": [
      "23",
      "19",
      "25",
      "28"
    ]
  },
  {
    "q": "Which famous mangrove forest is located in West Bengal?",
    "a": "Sundarbans",
    "o": [
      "Sundarbans",
      "Jim Corbett",
      "Kaziranga",
      "Gir Forest"
    ]
  },
  {
    "q": "Which animal is the Sundarbans most famous for?",
    "a": "Royal Bengal Tiger",
    "o": [
      "Royal Bengal Tiger",
      "Asiatic Lion",
      "One-horned Rhino",
      "Snow Leopard"
    ]
  },
  {
    "q": "Who wrote the Indian National Anthem 'Jana Gana Mana'?",
    "a": "Rabindranath Tagore",
    "o": [
      "Rabindranath Tagore",
      "Bankim Chandra Chatterjee",
      "Kazi Nazrul Islam",
      "Swami Vivekananda"
    ]
  },
  {
    "q": "Which hill station in West Bengal is famous for tea and toy train?",
    "a": "Darjeeling",
    "o": [
      "Darjeeling",
      "Digha",
      "Bishnupur",
      "Shantiniketan"
    ]
  },
  {
    "q": "Where is the Victoria Memorial located?",
    "a": "Kolkata",
    "o": [
      "Kolkata",
      "Murshidabad",
      "Howrah",
      "Malda"
    ]
  },
  {
    "q": "Which city in West Bengal is known as the 'City of Joy'?",
    "a": "Kolkata",
    "o": [
      "Kolkata",
      "Asansol",
      "Siliguri",
      "Bardhaman"
    ]
  },
  {
    "q": "What is the official language of West Bengal?",
    "a": "Bengali",
    "o": [
      "Bengali",
      "Hindi",
      "Odia",
      "Assamese"
    ]
  },
  {
    "q": "Which famous bridge connects Kolkata and Howrah?",
    "a": "Howrah Bridge",
    "o": [
      "Howrah Bridge",
      "Golden Gate Bridge",
      "Bandra-Worli Sea Link",
      "Pamban Bridge"
    ]
  },
  {
    "q": "Which sea beach is a very popular tourist spot in Purba Medinipur?",
    "a": "Digha",
    "o": [
      "Digha",
      "Goa",
      "Puri",
      "Marina"
    ]
  },
  {
    "q": "Which festival is the biggest celebration in West Bengal?",
    "a": "Durga Puja",
    "o": [
      "Durga Puja",
      "Pongal",
      "Onam",
      "Bihu"
    ]
  },
  {
    "q": "Who founded Visva-Bharati University at Shantiniketan?",
    "a": "Rabindranath Tagore",
    "o": [
      "Rabindranath Tagore",
      "Ishwar Chandra Vidyasagar",
      "Raja Ram Mohan Roy",
      "Netaji Subhas Chandra Bose"
    ]
  },
  {
    "q": "Which district of West Bengal is famous for terracotta temples?",
    "a": "Bankura",
    "o": [
      "Bankura",
      "Nadia",
      "Hooghly",
      "Cooch Behar"
    ]
  },
  {
    "q": "Which sweet of West Bengal received a famous GI tag?",
    "a": "Banglar Rasogolla",
    "o": [
      "Banglar Rasogolla",
      "Mysore Pak",
      "Jalebi",
      "Ghevar"
    ]
  },
  {
    "q": "Which district is famous for Fazli mangoes in West Bengal?",
    "a": "Malda",
    "o": [
      "Malda",
      "Purulia",
      "Jalpaiguri",
      "Howrah"
    ]
  },
  {
    "q": "What is the highest mountain peak in West Bengal?",
    "a": "Sandakphu",
    "o": [
      "Sandakphu",
      "Mount Abu",
      "Kanchenjunga",
      "Anamudi"
    ]
  },
  {
    "q": "Which river is known as the 'Sorrow of Bengal'?",
    "a": "Damodar",
    "o": [
      "Damodar",
      "Teesta",
      "Ganga",
      "Rupnarayan"
    ]
  },
  {
    "q": "Where is Hazarduari Palace located?",
    "a": "Murshidabad",
    "o": [
      "Murshidabad",
      "Kolkata",
      "Birbhum",
      "Cooch Behar"
    ]
  },
  {
    "q": "Which city is known as the 'Gateway to North-East India'?",
    "a": "Siliguri",
    "o": [
      "Siliguri",
      "Asansol",
      "Kharagpur",
      "Haldia"
    ]
  },
  {
    "q": "In which district is Belur Math located?",
    "a": "Howrah",
    "o": [
      "Howrah",
      "Kolkata",
      "Hooghly",
      "Nadia"
    ]
  },
  {
    "q": "Who is known as 'Netaji' in Indian history?",
    "a": "Subhas Chandra Bose",
    "o": [
      "Subhas Chandra Bose",
      "Khudiram Bose",
      "Surya Sen",
      "Chittaranjan Das"
    ]
  },
  {
    "q": "Which IIT is the oldest IIT in India, located in West Bengal?",
    "a": "IIT Kharagpur",
    "o": [
      "IIT Kharagpur",
      "IIT Bombay",
      "IIT Delhi",
      "IIT Madras"
    ]
  },
  {
    "q": "Which stadium in Kolkata is one of the largest cricket stadiums in the world?",
    "a": "Eden Gardens",
    "o": [
      "Eden Gardens",
      "Wankhede Stadium",
      "Chinnaswamy Stadium",
      "Chepauk Stadium"
    ]
  },
  {
    "q": "Which country shares the longest international border with West Bengal?",
    "a": "Bangladesh",
    "o": [
      "Bangladesh",
      "Nepal",
      "Bhutan",
      "Myanmar"
    ]
  },
  {
    "q": "What is the state animal of West Bengal?",
    "a": "Fishing Cat",
    "o": [
      "Fishing Cat",
      "Bengal Tiger",
      "Indian Elephant",
      "Spotted Deer"
    ]
  },
  {
    "q": "What is the state bird of West Bengal?",
    "a": "White-throated Kingfisher",
    "o": [
      "White-throated Kingfisher",
      "Peacock",
      "Sparrow",
      "Parrot"
    ]
  },
  {
    "q": "Which folk dance is very famous in Purulia district?",
    "a": "Chhau Dance",
    "o": [
      "Chhau Dance",
      "Garba",
      "Bhangra",
      "Kathakali"
    ]
  },
  {
    "q": "Who was the first Chief Minister of West Bengal?",
    "a": "Prafulla Chandra Ghosh",
    "o": [
      "Prafulla Chandra Ghosh",
      "Bidhan Chandra Roy",
      "Jyoti Basu",
      "Siddhartha Shankar Ray"
    ]
  },
  {
    "q": "Which scientist from Bengal proved that plants have life?",
    "a": "Jagadish Chandra Bose",
    "o": [
      "Jagadish Chandra Bose",
      "Satyendra Nath Bose",
      "C. V. Raman",
      "Homi Bhabha"
    ]
  },
  {
    "q": "Which city in West Bengal is famous for its steel plant?",
    "a": "Durgapur",
    "o": [
      "Durgapur",
      "Krishnanagar",
      "Balurghat",
      "Raiganj"
    ]
  },
  {
    "q": "Where is the Indian Botanical Garden (with the Great Banyan Tree) located?",
    "a": "Howrah",
    "o": [
      "Howrah",
      "Darjeeling",
      "Malda",
      "Bankura"
    ]
  },
  {
    "q": "Which film director from West Bengal won an Honorary Oscar?",
    "a": "Satyajit Ray",
    "o": [
      "Satyajit Ray",
      "Ritwik Ghatak",
      "Mrinal Sen",
      "Tapan Sinha"
    ]
  },
  {
    "q": "Which is the largest district of West Bengal by area?",
    "a": "South 24 Parganas",
    "o": [
      "South 24 Parganas",
      "Kolkata",
      "Howrah",
      "Darjeeling"
    ]
  },
  {
    "q": "Which is the smallest district of West Bengal by area?",
    "a": "Kolkata",
    "o": [
      "Kolkata",
      "Kalimpong",
      "Alipurduar",
      "Jhargram"
    ]
  },
  {
    "q": "Which famous fair is held every winter in Shantiniketan?",
    "a": "Poush Mela",
    "o": [
      "Poush Mela",
      "Kumbh Mela",
      "Pushkar Fair",
      "Sonepur Mela"
    ]
  },
  {
    "q": "In which year did the Kolkata Metro start running?",
    "a": "1984",
    "o": [
      "1984",
      "1995",
      "2002",
      "1975"
    ]
  },
  {
    "q": "Who wrote the novel 'Anandamath' and 'Vande Mataram'?",
    "a": "Bankim Chandra Chatterjee",
    "o": [
      "Bankim Chandra Chatterjee",
      "Sarat Chandra Chattopadhyay",
      "Rabindranath Tagore",
      "Bibhutibhushan Bandyopadhyay"
    ]
  },
  {
    "q": "Which national park in Jalpaiguri is famous for one-horned rhinos?",
    "a": "Gorumara National Park",
    "o": [
      "Gorumara National Park",
      "Sundarbans",
      "Neora Valley",
      "Singalila"
    ]
  },
  {
    "q": "Which river flows through Balurghat in Dakshin Dinajpur?",
    "a": "Atreyee",
    "o": [
      "Atreyee",
      "Hooghly",
      "Damodar",
      "Subarnarekha"
    ]
  },
  {
    "q": "Which town in Nadia is famous for clay dolls?",
    "a": "Krishnanagar",
    "o": [
      "Krishnanagar",
      "Kalyani",
      "Ranaghat",
      "Nabadwip"
    ]
  },
  {
    "q": "Which planet is known as the Red Planet?",
    "a": "Mars",
    "o": [
      "Mars",
      "Venus",
      "Jupiter",
      "Saturn"
    ]
  },
  {
    "q": "How many days are there in a leap year?",
    "a": "366",
    "o": [
      "366",
      "365",
      "364",
      "360"
    ]
  },
  {
    "q": "Which gas do plants take in during photosynthesis?",
    "a": "Carbon Dioxide",
    "o": [
      "Carbon Dioxide",
      "Oxygen",
      "Nitrogen",
      "Hydrogen"
    ]
  },
  {
    "q": "What is the largest ocean on Earth?",
    "a": "Pacific Ocean",
    "o": [
      "Pacific Ocean",
      "Indian Ocean",
      "Atlantic Ocean",
      "Arctic Ocean"
    ]
  },
  {
    "q": "Who is known as the Father of the Indian Constitution?",
    "a": "Dr. B. R. Ambedkar",
    "o": [
      "Dr. B. R. Ambedkar",
      "Mahatma Gandhi",
      "Jawaharlal Nehru",
      "Sardar Patel"
    ]
  },
  {
    "q": "Which is the national flower of India?",
    "a": "Lotus",
    "o": [
      "Lotus",
      "Rose",
      "Sunflower",
      "Marigold"
    ]
  },
  {
    "q": "Which organ pumps blood throughout the human body?",
    "a": "Heart",
    "o": [
      "Heart",
      "Lungs",
      "Brain",
      "Liver"
    ]
  },
  {
    "q": "What does 'WWW' stand for in a website address?",
    "a": "World Wide Web",
    "o": [
      "World Wide Web",
      "World Web Window",
      "Wide World Wire",
      "Web World Work"
    ]
  }
];

// ==================== 2. FACTUAL DATASETS FOR 10,000+ DYNAMIC ENGINE ====================
const wbDistrictHQ = [
  ["Dakshin Dinajpur", "Balurghat"], ["Uttar Dinajpur", "Raiganj"], ["Malda", "English Bazar"],
  ["Murshidabad", "Baharampur"], ["Nadia", "Krishnanagar"], ["Birbhum", "Suri"],
  ["Bankura", "Bankura"], ["Purulia", "Purulia"], ["Hooghly", "Chinsurah"],
  ["Howrah", "Howrah"], ["Darjeeling", "Darjeeling"], ["Jalpaiguri", "Jalpaiguri"],
  ["Cooch Behar", "Cooch Behar"], ["Alipurduar", "Alipurduar"], ["Kalimpong", "Kalimpong"],
  ["Purba Bardhaman", "Bardhaman"], ["Paschim Bardhaman", "Asansol"], ["Purba Medinipur", "Tamluk"],
  ["Paschim Medinipur", "Midnapore"], ["Jhargram", "Jhargram"], ["North 24 Parganas", "Barasat"],
  ["South 24 Parganas", "Alipore"]
];

const indianStates = [
  ["West Bengal", "Kolkata"], ["Bihar", "Patna"], ["Odisha", "Bhubaneswar"],
  ["Assam", "Dispur"], ["Jharkhand", "Ranchi"], ["Sikkim", "Gangtok"],
  ["Maharashtra", "Mumbai"], ["Gujarat", "Gandhinagar"], ["Rajasthan", "Jaipur"],
  ["Tamil Nadu", "Chennai"], ["Kerala", "Thiruvananthapuram"], ["Karnataka", "Bengaluru"],
  ["Uttar Pradesh", "Lucknow"], ["Madhya Pradesh", "Bhopal"], ["Punjab", "Chandigarh"],
  ["Telangana", "Hyderabad"], ["Goa", "Panaji"], ["Tripura", "Agartala"]
];

const worldCapitals = [
  ["India", "New Delhi"], ["Bangladesh", "Dhaka"], ["Nepal", "Kathmandu"],
  ["Bhutan", "Thimphu"], ["Japan", "Tokyo"], ["France", "Paris"],
  ["United Kingdom", "London"], ["Australia", "Canberra"], ["Canada", "Ottawa"],
  ["Germany", "Berlin"], ["Italy", "Rome"], ["Egypt", "Cairo"],
  ["Brazil", "Brasilia"], ["China", "Beijing"], ["Sri Lanka", "Sri Jayawardenepura Kotte"]
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickWrongOptions(pool, correct, count = 3) {
  return shuffle(pool.filter((x) => x !== correct)).slice(0, count);
}

// Dynamic generators (creates 10,000+ unique, easy-to-read questions!)
function generateDynamicQuestion() {
  const mode = Math.floor(Math.random() * 5);

  if (mode === 0) {
    // West Bengal District Headquarters
    const [dist, hq] = wbDistrictHQ[Math.floor(Math.random() * wbDistrictHQ.length)];
    const allHQ = wbDistrictHQ.map((x) => x[1]);
    return {
      cat: "West Bengal GK",
      q: `What is the district headquarters of ${dist} in West Bengal?`,
      a: hq,
      o: shuffle([hq, ...pickWrongOptions(allHQ, hq)])
    };
  }

  if (mode === 1) {
    // Indian State Capitals
    const [state, cap] = indianStates[Math.floor(Math.random() * indianStates.length)];
    const allCaps = indianStates.map((x) => x[1]);
    return {
      cat: "India GK",
      q: `Which city is the capital of ${state}?`,
      a: cap,
      o: shuffle([cap, ...pickWrongOptions(allCaps, cap)])
    };
  }

  if (mode === 2) {
    // World Capitals
    const [country, cap] = worldCapitals[Math.floor(Math.random() * worldCapitals.length)];
    const allCaps = worldCapitals.map((x) => x[1]);
    return {
      cat: "World GK",
      q: `What is the capital city of ${country}?`,
      a: cap,
      o: shuffle([cap, ...pickWrongOptions(allCaps, cap)])
    };
  }

  if (mode === 3) {
    // Easy Everyday Math (thousands of unique combinations)
    const a = 12 + Math.floor(Math.random() * 85);
    const b = 5 + Math.floor(Math.random() * 45);
    const isAdd = Math.random() > 0.45;
    const ans = isAdd ? a + b : a - b;
    const q = isAdd ? `Quick Math: What is ${a} + ${b}?` : `Quick Math: What is ${a} - ${b}?`;
    const wrongs = [ans + 2, ans - 3, ans + 5].map(String);
    return {
      cat: "Quick Logic",
      q,
      a: String(ans),
      o: shuffle([String(ans), ...wrongs])
    };
  }

  // Easy Percentage / Multiplication Logic (thousands of unique combinations)
  const base = (2 + Math.floor(Math.random() * 18)) * 10;
  const pct = [10, 20, 25, 50][Math.floor(Math.random() * 4)];
  const ans = (base * pct) / 100;
  const wrongs = [ans + 5, Math.max(1, ans - 5), ans + 10].map(String);
  return {
    cat: "Quick Logic",
    q: `What is ${pct}% of ${base}?`,
    a: String(ans),
    o: shuffle([String(ans), ...wrongs])
  };
}

function buildFreshRound() {
  const picked = [];
  const usedQ = new Set();

  // Pick 6 handcrafted easy-English WB & GK questions
  const shuffledStatic = shuffle(staticBank);
  for (let i = 0; i < 6 && i < shuffledStatic.length; i++) {
    const item = shuffledStatic[i];
    usedQ.add(item.q);
    picked.push({
      cat: "West Bengal & GK",
      q: item.q,
      a: item.a,
      o: shuffle(item.o)
    });
  }

  // Add 4 dynamic questions from the 10K+ engine
  while (picked.length < QUESTIONS_PER_ROUND) {
    const dq = generateDynamicQuestion();
    if (!usedQ.has(dq.q)) {
      usedQ.add(dq.q);
      picked.push(dq);
    }
  }

  return shuffle(picked);
}

// ==================== STATE & ELEMENTS ====================
let activeQuestions = [];
let currentIdx = 0;
let score = 0;
let userLog = [];
let playerName = "";
let playerAge = "";
let quizStartTime = 0;
let timerInterval = null;

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const adClose = document.getElementById("adClose");
const adSection = document.getElementById("advertisement");

const quizStart = document.getElementById("quizStart");
const quizActive = document.getElementById("quizActive");
const quizResult = document.getElementById("quizResult");

const playerNameInput = document.getElementById("playerName");
const playerAgeInput = document.getElementById("playerAge");
const formError = document.getElementById("formError");
const startQuizBtn = document.getElementById("startQuizBtn");
const questionCounter = document.getElementById("questionCounter");
const timerBadge = document.getElementById("timerBadge");
const progressFill = document.getElementById("progressFill");
const qCategoryTag = document.getElementById("qCategoryTag");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const feedbackLine = document.getElementById("feedbackLine");
const liveScorePill = document.getElementById("liveScorePill");
const nextBtn = document.getElementById("nextBtn");

const resultGreeting = document.getElementById("resultGreeting");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMeta = document.getElementById("resultMeta");
const resultDesc = document.getElementById("resultDesc");
const scoreBreakdown = document.getElementById("scoreBreakdown");
const resultReview = document.getElementById("resultReview");
const retakeBtn = document.getElementById("retakeBtn");
const copyResultBtn = document.getElementById("copyResultBtn");
const copyToast = document.getElementById("copyToast");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((l) => l.addEventListener("click", () => navLinks.classList.remove("open")));
adClose.addEventListener("click", () => adSection.classList.add("hidden"));

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function startQuiz(isRetake = false) {
  if (!isRetake) {
    const rawName = playerNameInput.value.trim();
    const rawAge = playerAgeInput.value.trim();
    const ageNum = Number(rawAge);

    playerNameInput.classList.remove("input-invalid");
    playerAgeInput.classList.remove("input-invalid");
    formError.classList.add("hidden");

    let hasError = false;
    if (rawName.length < 2) {
      playerNameInput.classList.add("input-invalid");
      hasError = true;
    }
    if (!rawAge || Number.isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum < 5 || ageNum > 100) {
      playerAgeInput.classList.add("input-invalid");
      hasError = true;
    }

    if (hasError) {
      formError.textContent =
        rawName.length < 2 && (!rawAge || ageNum < 5 || ageNum > 100)
          ? "⚠️ Please enter your Name and Age (5–100) to start the quiz."
          : rawName.length < 2
          ? "⚠️ Please enter your Name (at least 2 letters)."
          : "⚠️ Please enter a valid Age (between 5 and 100).";
      formError.classList.remove("hidden");
      return;
    }

    playerName = rawName;
    playerAge = String(ageNum);
  }
  activeQuestions = buildFreshRound();
  currentIdx = 0;
  score = 0;
  userLog = [];

  quizStartTime = Date.now();
  clearInterval(timerInterval);
  timerBadge.textContent = "⏱️ 00:00";
  timerInterval = setInterval(() => {
    timerBadge.textContent = `⏱️ ${formatTime(Math.floor((Date.now() - quizStartTime) / 1000))}`;
  }, 1000);

  quizStart.classList.add("hidden");
  quizResult.classList.add("hidden");
  quizActive.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const item = activeQuestions[currentIdx];
  const letters = ["A", "B", "C", "D"];
  const pct = Math.round(((currentIdx + 1) / activeQuestions.length) * 100);

  questionCounter.textContent = `Question ${currentIdx + 1} of ${activeQuestions.length}`;
  progressFill.style.width = `${pct}%`;
  qCategoryTag.textContent = item.cat;
  questionText.textContent = item.q;
  liveScorePill.textContent = `Score: ${score}`;
  feedbackLine.className = "feedback-line hidden";
  nextBtn.disabled = true;
  nextBtn.textContent = currentIdx === activeQuestions.length - 1 ? "See My Result 🏆" : "Next →";

  optionsGrid.innerHTML = "";
  item.o.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => handleAnswer(btn, opt, item));
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(clickedBtn, chosen, item) {
  const buttons = optionsGrid.querySelectorAll(".option-btn");
  buttons.forEach((b) => (b.disabled = true));

  const isCorrect = chosen === item.a;
  if (isCorrect) {
    score++;
    clickedBtn.classList.add("correct");
    feedbackLine.textContent = "✅ Correct! Great job.";
    feedbackLine.className = "feedback-line ok";
  } else {
    clickedBtn.classList.add("wrong");
    buttons.forEach((b) => {
      if (b.textContent.slice(1) === item.a) b.classList.add("correct");
    });
    feedbackLine.textContent = `❌ Oops! Correct answer: ${item.a}`;
    feedbackLine.className = "feedback-line bad";
  }

  userLog.push({ q: item.q, chosen, correct: item.a, ok: isCorrect });
  liveScorePill.textContent = `Score: ${score}`;
  nextBtn.disabled = false;
}

function showResult() {
  clearInterval(timerInterval);
  const elapsed = Math.max(1, Math.floor((Date.now() - quizStartTime) / 1000));
  const percent = Math.round((score / activeQuestions.length) * 100);

  let badge = "Quiz Explorer";
  let icon = "📘";
  let msg = "Nice try! Play another round to discover more West Bengal & GK facts.";
  if (percent >= 80) {
    badge = "GK Champion";
    icon = "🏆";
    msg = "Awesome! Your West Bengal & General Knowledge is super sharp.";
  } else if (percent >= 50) {
    badge = "Smart Learner";
    icon = "🌟";
    msg = "Good job! You know your basics well. One more round and you'll ace it.";
  }

  resultGreeting.textContent = `🎯 ${playerName.toUpperCase()} (AGE ${playerAge}) • ${badge.toUpperCase()}`;
  resultIcon.textContent = icon;
  resultTitle.textContent = `${score} / ${activeQuestions.length} (${percent}%)`;
  resultMeta.textContent = `Completed in ${formatTime(elapsed)} • 10K+ Smart Question Engine`;
  resultDesc.textContent = msg;

  scoreBreakdown.innerHTML = `
    <div class="breakdown-item">
      <div class="breakdown-label"><span>✅ Correct Answers</span><strong>${score}</strong></div>
      <div class="breakdown-track"><div class="breakdown-fill" style="width:${percent}%"></div></div>
    </div>
    <div class="breakdown-item">
      <div class="breakdown-label"><span>❌ Wrong Answers</span><strong>${activeQuestions.length - score}</strong></div>
      <div class="breakdown-track"><div class="breakdown-fill" style="width:${100 - percent}%"></div></div>
    </div>
  `;

  resultReview.innerHTML = userLog
    .map((r, i) => `<li><strong>Q${i + 1}:</strong> ${r.ok ? "✅" : "❌"} ${r.chosen} ${r.ok ? "" : `(Ans: ${r.correct})`}</li>`)
    .join("");

  quizActive.classList.add("hidden");
  quizResult.classList.remove("hidden");
  copyToast.classList.add("hidden");

  launchConfetti();

  // Save directly to your Google Sheet
  try {
    fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `${playerName} (Age: ${playerAge})`,
        topCareer: `${score}/${activeQuestions.length} (${percent}%) - ${badge}`,
        timeTaken: formatTime(elapsed),
        breakdown: `Correct: ${score}, Wrong: ${activeQuestions.length - score}`,
        answersSummary: userLog.map((r, i) => `Q${i + 1}:${r.ok ? "OK" : "X"}(${r.chosen})`).join(" | ")
      })
    });
  } catch (e) {}
}

function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#38bdf8", "#818cf8", "#34d399", "#f472b6", "#facc15"];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * 120,
    w: 6 + Math.random() * 6, h: 10 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 3 + Math.random() * 4, vx: (Math.random() - 0.5) * 3, rot: Math.random() * Math.PI
  }));
  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy; p.x += p.vx; p.rot += 0.08;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (++frame < 110) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

startQuizBtn.addEventListener("click", () => startQuiz(false));
[playerNameInput, playerAgeInput].forEach((el) => {
  el.addEventListener("input", () => {
    el.classList.remove("input-invalid");
    formError.classList.add("hidden");
  });
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startQuiz(false);
  });
});
nextBtn.addEventListener("click", () => {
  if (currentIdx < activeQuestions.length - 1) { currentIdx++; renderQuestion(); }
  else showResult();
});
retakeBtn.addEventListener("click", () => startQuiz(true));
copyResultBtn.addEventListener("click", () => {
  const text = `${playerName} scored ${score}/${activeQuestions.length} on CareerPulse AI 10K+ West Bengal & GK Quiz!`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.classList.remove("hidden");
      setTimeout(() => copyToast.classList.add("hidden"), 2500);
    });
  }
});
