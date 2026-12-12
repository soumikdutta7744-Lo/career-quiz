// =========================================================================
// BONGOQUIZ SCOPED AI ASSISTANT (STRICT WEBSITE-ONLY GUARDRAIL)
// =========================================================================
(function () {
  // Inject Floating Button & Chat Panel
  const widgetHTML = `
    <button type="button" class="ai-fab" id="aiFab" aria-label="Open BongoQuiz AI">
      <span class="ai-fab-icon">✨</span>
      <span class="ai-fab-label">BongoQuiz AI</span>
    </button>

    <section class="ai-panel hidden" id="aiPanel" role="dialog" aria-label="BongoQuiz AI Assistant">
      <div class="ai-header">
        <div class="ai-title-wrap">
          <span class="ai-dot"></span>
          <div>
            <h4>BongoQuiz AI</h4>
            <p>Website &amp; WB College GK Only</p>
          </div>
        </div>
        <button type="button" class="ai-close" id="aiClose" aria-label="Close AI">✕</button>
      </div>

      <div class="ai-messages" id="aiMessages">
        <div class="ai-msg bot">
          Hi! I am <strong>BongoQuiz AI</strong>. Ask me anything about this website, our <strong>20+ college departments</strong>, or <strong>West Bengal GK</strong>.<br>
          <span style="font-size:0.78rem;color:#5C6660;">(Note: Questions outside this website's topics will be marked Not Valid.)</span>
        </div>
      </div>

      <div class="ai-chips" id="aiChips">
        <button type="button" class="ai-chip" data-q="What is BongoQuiz?">About BongoQuiz</button>
        <button type="button" class="ai-chip" data-q="List all departments">20+ Departments</button>
        <button type="button" class="ai-chip" data-q="West Bengal GK facts">WB GK Facts</button>
        <button type="button" class="ai-chip" data-q="How to change department?">Change Dept</button>
      </div>

      <form class="ai-input-row" id="aiForm">
        <input
          type="text"
          id="aiInput"
          placeholder="Ask about BongoQuiz or WB GK..."
          maxlength="160"
          autocomplete="off"
          required
        />
        <button type="submit" class="ai-send-btn">Send</button>
      </form>
    </section>
  `;

  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const aiFab = document.getElementById("aiFab");
  const aiPanel = document.getElementById("aiPanel");
  const aiClose = document.getElementById("aiClose");
  const aiMessages = document.getElementById("aiMessages");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiChips = document.getElementById("aiChips");

  // Strict Website-Only Knowledge Base
  const KB = [
    {
      keys: ["bongoquiz", "website", "about", "what is this", "purpose", "built for", "site"],
      ans: "<strong>BongoQuiz</strong> is a Smart West Bengal & College GK Quiz platform built for college students to improve General Knowledge. It features 20+ college departments, a 10,000+ question engine with anti-repeat logic (max 3 repeats), and instant results."
    },
    {
      keys: ["department", "subject", "major", "list", "20", "course", "stream"],
      ans: "We cover <strong>20+ College Departments</strong>: Bengali, English, Sanskrit, Political Science, Philosophy, Economics, Botany, Physics, Chemistry, Journalism & Mass Communication, History, Education, Geography, Zoology, Computer Science, Mathematics, Accountancy, Sociology, Physical Education, Food & Nutrition, and General."
    },
    {
      keys: ["change department", "switch department", "edit profile", "edit name", "locked", "lock"],
      ans: "After login, your <strong>Name, Age, Gender, and Semester are locked</strong> for fairness. Only your <strong>Department</strong> can be switched anytime from the Student Dashboard on the Home page."
    },
    {
      keys: ["login", "lockout", "10 min", "10 minute", "3 times", "attempt", "minimum", "3 letter"],
      ans: "Login requires 5 mandatory fields: Full Name (min 3 letters), Age (10–80), Gender, College Semester, and Department. To prevent spam, logging in more than <strong>3 times in 10 minutes</strong> from the same device triggers a <strong>10-minute lockout</strong>."
    },
    {
      keys: ["logout", "log out", "sign out", "exit"],
      ans: "You can logout anytime by tapping the <strong>🚪 Logout</strong> button in the top menu (☰) or right below the 'Open Quiz Arena' button on the Home page."
    },
    {
      keys: ["repeat", "anti-repeat", "fresh", "10k", "10000", "how many question", "quiz rule", "score", "timer"],
      ans: "Each quiz round gives you <strong>10 fresh questions</strong> (6 from your selected department + 4 from West Bengal/India GK & Logic). Our Anti-Repeat Engine ensures no question repeats more than <strong>3 times</strong>."
    },
    {
      keys: ["feedback", "rating", "suggestion", "copyright", "claim"],
      ans: "After finishing any quiz round on the Quiz Arena page, you can rate the quiz (1–5) and submit your suggestion in the <strong>Feedback Box</strong>. For copyright queries, tap 'Copyright & Content Claim Policy' in the footer."
    },
    {
      keys: ["west bengal", "wb gk", "bengal", "kolkata", "district", "23", "capital", "state animal"],
      ans: "<strong>West Bengal GK Highlights:</strong> Capital is <strong>Kolkata</strong>, total <strong>23 districts</strong>, State Animal is <strong>Fishing Cat</strong>, highest peak is <strong>Sandakphu</strong>, largest district is <strong>South 24 Parganas</strong>, and Kolkata Metro started in <strong>1984</strong>."
    },
    {
      keys: ["nature", "sundarban", "darjeeling", "sandakphu", "river", "damodar", "atreyee", "balurghat", "teesta", "hooghly"],
      ans: "<strong>West Bengal Nature:</strong> Home to the <strong>Sundarbans</strong> (world's largest mangrove forest), <strong>Darjeeling</strong> tea gardens, <strong>Sandakphu</strong> peak, and major rivers like Hooghly, Damodar (Sorrow of Bengal), Teesta, and Atreyee (flows through Balurghat, Dakshin Dinajpur)."
    },
    {
      keys: ["culture", "heritage", "durga puja", "victoria", "shantiniketan", "bishnupur", "chhau", "rasogolla", "festival"],
      ans: "<strong>Bengal Culture & Heritage:</strong> Famous for <strong>Durga Puja</strong> (UNESCO Heritage), <strong>Victoria Memorial</strong> (Kolkata), <strong>Bishnupur Terracotta Temples</strong> (Malla Dynasty), <strong>Shantiniketan Poush Mela</strong>, Purulia's <strong>Chhau Dance</strong>, and GI-tagged <strong>Banglar Rasogolla</strong>."
    },
    {
      keys: ["bengali", "nazrul", "tagore", "feluda", "byomkesh", "pather panchali", "vidyasagar", "sukumar"],
      ans: "<strong>Bengali Dept GK:</strong> Rabindranath Tagore won the 1913 Nobel Prize for <em>Gitanjali</em>; Kazi Nazrul Islam is the Rebel Poet; Satyajit Ray created <em>Feluda</em>; Sharadindu Bandyopadhyay created <em>Byomkesh Bakshi</em>; Vidyasagar wrote <em>Borno Porichoy</em>."
    },
    {
      keys: ["english", "shakespeare", "sonnet", "simile", "austen", "narayan", "literature"],
      ans: "<strong>English Dept GK:</strong> William Shakespeare is the 'Bard of Avon' (<em>Romeo and Juliet</em>); a standard sonnet has <strong>14 lines</strong>; Simile compares using 'like' or 'as'; Jane Austen wrote <em>Pride and Prejudice</em>; R. K. Narayan wrote <em>Malgudi Days</em>."
    },
    {
      keys: ["sanskrit", "veda", "ramayana", "kalidasa", "panini", "panchatantra"],
      ans: "<strong>Sanskrit Dept GK:</strong> There are <strong>4 Vedas</strong> (oldest: Rigveda); Valmiki wrote <em>Ramayana</em>; Kalidasa wrote <em>Abhijnanashakuntalam</em>; Panini wrote <em>Ashtadhyayi</em>; Vishnu Sharma wrote <em>Panchatantra</em>."
    },
    {
      keys: ["history", "plassey", "1757", "siraj", "1905", "subhas", "ram mohan"],
      ans: "<strong>History Dept GK:</strong> Battle of Plassey was fought in <strong>1757</strong> (Siraj-ud-Daulah); Partition of Bengal took place in <strong>1905</strong>; Calcutta was India's capital until <strong>1911</strong>; Netaji Subhas Chandra Bose led the Azad Hind Fauj."
    },
    {
      keys: ["political", "constitution", "ambedkar", "lok sabha", "bidhan sabha", "vote", "un"],
      ans: "<strong>Political Science GK:</strong> Dr. B. R. Ambedkar is the Father of the Indian Constitution (effective 26 Jan 1950). West Bengal has <strong>42 Lok Sabha</strong> seats and <strong>294 Bidhan Sabha</strong> seats. Minimum voting age in India is <strong>18 years</strong>."
    },
    {
      keys: ["philosophy", "socrates", "plato", "descartes", "vivekananda", "ethics", "logic"],
      ans: "<strong>Philosophy GK:</strong> Rene Descartes said 'I think, therefore I am'; Socrates taught Plato; Patanjali founded Yoga philosophy; Swami Vivekananda spoke at Chicago in 1893; Ethics studies right & wrong, and Logic studies reasoning."
    },
    {
      keys: ["economics", "commerce", "accountancy", "gdp", "gst", "rbi", "upi", "pan", "amartya sen", "balance sheet"],
      ans: "<strong>Economics & Accountancy GK:</strong> Adam Smith is the Father of Economics; Amartya Sen won the 1998 Nobel Prize; <strong>RBI</strong> is India's Central Bank (HQ: Mumbai); <strong>GST</strong> = Goods and Services Tax; Accounting equation: <strong>Assets = Liabilities + Capital</strong>."
    },
    {
      keys: ["physics", "chemistry", "botany", "zoology", "science", "water", "h2o", "mitochondria", "chlorophyll", "newton", "bose"],
      ans: "<strong>Pure Science GK:</strong> Water is <strong>H2O</strong> (pH 7); SI unit of Current is <strong>Ampere</strong> & Force is <strong>Newton</strong>; <strong>Chlorophyll</strong> makes leaves green; <strong>Mitochondria</strong> is the cell powerhouse; Adult human body has <strong>206 bones</strong>; J. C. Bose proved plants have life."
    },
    {
      keys: ["computer", "tech", "html", "css", "cpu", "byte", "stack", "https", "ai", "github"],
      ans: "<strong>Computer Science & Tech GK:</strong> <strong>HTML</strong> = HyperText Markup Language; <strong>CPU</strong> = Central Processing Unit; <strong>1 Byte = 8 bits</strong>; <strong>Stack</strong> follows LIFO; <strong>HTTPS</strong> secures web connections; GitHub stores and shares code."
    },
    {
      keys: ["math", "mathematics", "pi", "triangle", "prime", "ramanujan"],
      ans: "<strong>Mathematics GK:</strong> Value of Pi (π) ≈ <strong>3.14</strong>; Sum of angles in a triangle = <strong>180°</strong>; <strong>2</strong> is the only even prime number; Square root of 144 is <strong>12</strong>; 1729 is the famous Ramanujan number."
    },
    {
      keys: ["journalism", "media", "newspaper", "trp", "pti", "education", "ugc", "nep", "sociology", "physical", "sports", "food", "nutrition", "vitamin"],
      ans: "<strong>Media, Education & Applied GK:</strong> India's first newspaper was <em>Hicky's Bengal Gazette</em> (Kolkata, 1780); <strong>UGC</strong> = University Grants Commission; International Yoga Day is <strong>21 June</strong>; Sunlight gives <strong>Vitamin D</strong>; Iron deficiency causes <strong>Anemia</strong>."
    },
    {
      keys: ["hi", "hello", "hey", "namaskar", "nomoskar", "help"],
      ans: "Hello! 👋 Ask me anything about <strong>BongoQuiz</strong>, our <strong>20+ College Departments</strong>, or <strong>West Bengal GK</strong>. (Off-topic questions are not allowed.)"
    }
  ];

  // District HQ exact lookup
  const DISTRICT_HQ = {
    "dakshin dinajpur": "Balurghat", "uttar dinajpur": "Raiganj", "malda": "English Bazar",
    "murshidabad": "Baharampur", "nadia": "Krishnanagar", "birbhum": "Suri",
    "bankura": "Bankura", "purulia": "Purulia", "hooghly": "Chinsurah",
    "howrah": "Howrah", "darjeeling": "Darjeeling", "jalpaiguri": "Jalpaiguri",
    "cooch behar": "Cooch Behar", "alipurduar": "Alipurduar", "kalimpong": "Kalimpong",
    "purba bardhaman": "Bardhaman", "paschim bardhaman": "Asansol", "purba medinipur": "Tamluk",
    "paschim medinipur": "Midnapore", "jhargram": "Jhargram", "north 24 parganas": "Barasat",
    "south 24 parganas": "Alipore"
  };

  function getScopedReply(raw) {
    const q = raw.toLowerCase().trim();
    if (!q) return null;

    // 1. Check WB District HQ lookup
    for (const [dist, hq] of Object.entries(DISTRICT_HQ)) {
      if (q.includes(dist)) {
        return `The district headquarters of <strong>${dist.replace(/\b\w/g, c => c.toUpperCase())}</strong> in West Bengal is <strong>${hq}</strong>.`;
      }
    }

    // 2. Score against website-only Knowledge Base
    let bestMatch = null;
    let bestScore = 0;

    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) {
        if (q.includes(k)) {
          score += k.length > 4 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && bestScore > 0) {
      return bestMatch.ans;
    }

    // 3. STRICT GUARDRAIL: Reject any outside / off-topic question
    return `⚠️ <strong>Not Valid Question:</strong> I am <strong>BongoQuiz AI</strong>. I can only answer questions related to this website, West Bengal GK, and our 20+ college departments. Outside topics are not allowed.`;
  }

  function addMessage(html, type) {
    const div = document.createElement("div");
    div.className = `ai-msg ${type}`;
    div.innerHTML = html;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function handleQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    const safeUser = clean.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    addMessage(safeUser, "user");

    setTimeout(() => {
      const reply = getScopedReply(clean);
      addMessage(reply, "bot");
    }, 220);
  }

  aiFab.addEventListener("click", () => {
    aiPanel.classList.toggle("hidden");
    if (!aiPanel.classList.contains("hidden")) aiInput.focus();
  });
  aiClose.addEventListener("click", () => aiPanel.classList.add("hidden"));

  aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = aiInput.value;
    aiInput.value = "";
    handleQuery(val);
  });

  aiChips.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleQuery(chip.dataset.q));
  });
})();
