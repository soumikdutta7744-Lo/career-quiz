// =========================================================================
// BONGOQUIZ SCOPED AI ASSISTANT (WEBSITE + WB GK + INDIA GK + STRICT FILTER)
// =========================================================================
(function () {
  const widgetHTML = `
    <div class="ai-fab-wrapper" id="aiFabWrapper">
      <div class="ai-beckon-bubble" id="aiBeckonBubble">Ask AI <span class="ai-wave-hand">👋</span></div>
      <button type="button" class="ai-fab ai-orb-fab" id="aiFab" aria-label="Open BongoQuiz-Gk AI">
        <span class="ai-orb-ring" aria-hidden="true"></span>
        <span class="ai-orb-core" aria-hidden="true">
          <svg viewBox="0 0 24 24" class="ai-orb-star" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.4 9.2L21.5 11.5L14.4 13.8L12 21L9.6 13.8L2.5 11.5L9.6 9.2L12 2Z" fill="currentColor"/>
          </svg>
        </span>
        <span class="ai-orb-tag">AI</span>
      </button>
    </div>

    <section class="ai-panel hidden" id="aiPanel" role="dialog" aria-label="BongoQuiz-Gk AI Assistant">
      <div class="ai-header">
        <div class="ai-title-wrap">
          <span class="ai-dot"></span>
          <div>
            <h4>BongoQuiz-Gk AI</h4>
            <p>Website, West Bengal &amp; India GK Only</p>
          </div>
        </div>
        <button type="button" class="ai-close" id="aiClose" aria-label="Close AI">✕</button>
      </div>

      <div class="ai-messages" id="aiMessages">
        <div class="ai-msg bot">
          Hi! I am <strong>BongoQuiz-Gk AI</strong>. Ask me anything about this website, <strong>20+ College Departments</strong>, <strong>West Bengal GK</strong>, or <strong>India GK</strong>.<br>
          <span style="font-size:0.78rem;color:#5C6660;">(Note: Off-topic questions outside GK &amp; this website will be marked Not Valid.)</span>
        </div>
      </div>

      <div class="ai-chips" id="aiChips">
        <button type="button" class="ai-chip" data-q="India GK facts">India GK</button>
        <button type="button" class="ai-chip" data-q="West Bengal GK facts">WB GK</button>
        <button type="button" class="ai-chip" data-q="How does 24 hour session work?">24h Session</button>
        <button type="button" class="ai-chip" data-q="List all departments">20+ Depts</button>
      </div>

      <form class="ai-input-row" id="aiForm">
        <input
          type="text"
          id="aiInput"
          placeholder="Ask about BongoQuiz-Gk, WB or India GK..."
          maxlength="180"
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
  const aiFabWrapper = document.getElementById("aiFabWrapper");
  const aiMessages = document.getElementById("aiMessages");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiChips = document.getElementById("aiChips");

  const KB = [
    {
      keys: ["bongoquiz", "website", "about", "what is this", "purpose", "built for", "site"],
      ans: "<strong>BongoQuiz-Gk</strong> is a Smart West Bengal &amp; College GK platform built for college students. It offers 20+ college departments, a 10,000+ question engine with anti-repeat logic (max 3 repeats), a 24-hour smart session, and instant results."
    },
    {
      keys: ["session", "24 hour", "24h", "expire", "load", "stay logged"],
      ans: "<strong>24-Hour Smart Session:</strong> Once you log in, your session stays active for <strong>24 hours</strong> (with a live countdown on the dashboard). You won't need to log in repeatedly, which keeps the website fast and reduces load."
    },
    {
      keys: ["department", "subject", "major", "list", "20", "course", "stream"],
      ans: "We cover <strong>20+ College Departments</strong>: Bengali, English, Sanskrit, Political Science, Philosophy, Economics, Botany, Physics, Chemistry, Journalism &amp; Mass Communication, History, Education, Geography, Zoology, Computer Science, Mathematics, Accountancy, Sociology, Physical Education, Food &amp; Nutrition, and General."
    },
    {
      keys: ["change department", "switch department", "edit profile", "edit name", "locked"],
      ans: "After login, your <strong>Name, Age, Gender, and Semester are locked</strong>. Only your <strong>Department</strong> can be switched anytime from the Student Dashboard on the Home page."
    },
    {
      keys: ["login", "lockout", "10 min", "10 minute", "3 times", "attempt", "minimum", "3 letter"],
      ans: "Login requires 5 fields: Full Name (min 3 letters), Age (10–80), Gender, Semester, and Department. More than <strong>3 logins in 10 minutes</strong> from the same device triggers a <strong>10-minute lockout</strong>."
    },
    {
      keys: ["logout", "log out", "sign out"],
      ans: "Tap the <strong>🚪 Logout</strong> button in the top menu (☰) or below 'Open Quiz Arena' on the Home page to end your 24-hour session immediately."
    },
    {
      keys: ["repeat", "anti-repeat", "fresh", "10k", "10000", "how many question", "quiz rule", "score", "timer"],
      ans: "Each quiz round gives <strong>10 fresh questions</strong> (6 from your department + 4 from WB/India GK &amp; Logic). No question repeats more than <strong>3 times</strong>."
    },
    {
      keys: ["feedback", "rating", "suggestion", "copyright", "claim"],
      ans: "After any quiz round, use the <strong>Feedback Box</strong> (1–5 rating + comment). For copyright queries, tap 'Copyright &amp; Content Claim Policy' in the footer."
    },
    {
      keys: ["india", "indian", "bharat", "national", "capital of india", "new delhi", "states", "28"],
      ans: "<strong>India GK Highlights:</strong> Capital: <strong>New Delhi</strong> | Total <strong>28 States &amp; 8 Union Territories</strong> | Independence: <strong>15 August 1947</strong> | Republic Day: <strong>26 January 1950</strong> | National Animal: <strong>Royal Bengal Tiger</strong> | National Bird: <strong>Peacock</strong> | National Flower: <strong>Lotus</strong> | National Anthem: <em>Jana Gana Mana</em> (Rabindranath Tagore)."
    },
    {
      keys: ["prime minister", "president", "parliament", "lok sabha", "rajya sabha", "constitution", "ambedkar", "article", "vote", "democracy"],
      ans: "<strong>Indian Polity &amp; Constitution:</strong> Father of Indian Constitution: <strong>Dr. B. R. Ambedkar</strong> | Effective: <strong>26 Jan 1950</strong> | Parliament has <strong>Lok Sabha</strong> &amp; <strong>Rajya Sabha</strong> | Minimum voting age: <strong>18 years</strong> | West Bengal has <strong>42 Lok Sabha</strong> &amp; <strong>294 Bidhan Sabha</strong> seats."
    },
    {
      keys: ["ganga", "yamuna", "brahmaputra", "godavari", "himalaya", "kanchenjunga", "thar", "deccan", "indian river", "longest river"],
      ans: "<strong>India Geography GK:</strong> Longest river in India: <strong>Ganga</strong> (2,525 km) | Longest river in South India: <strong>Godavari</strong> | Highest peak in India: <strong>Kanchenjunga</strong> | Largest desert: <strong>Thar Desert</strong> | Largest state: <strong>Rajasthan</strong> | Smallest state: <strong>Goa</strong>."
    },
    {
      keys: ["isro", "chandrayaan", "space", "kalam", "cv raman", "nobel", "scientist"],
      ans: "<strong>Indian Science &amp; Space GK:</strong> <strong>ISRO</strong> (HQ: Bengaluru) launched <strong>Chandrayaan-3</strong> (first to land near Moon's South Pole in 2023). <strong>Dr. A. P. J. Abdul Kalam</strong> is the 'Missile Man of India'. <strong>C. V. Raman</strong> won the 1930 Nobel Prize in Physics."
    },
    {
      keys: ["freedom", "gandhi", "nehru", "subhas", "bhagat singh", "1947", "1857", "plassey", "1757", "history", "mughal", "maurya", "ashoka"],
      ans: "<strong>Indian &amp; Bengal History GK:</strong> Battle of Plassey: <strong>1757</strong> | First War of Independence: <strong>1857</strong> | Partition of Bengal: <strong>1905</strong> | Calcutta was India's capital until <strong>1911</strong> | Netaji Subhas Chandra Bose led the <strong>Azad Hind Fauj</strong> | Independence: <strong>15 August 1947</strong>."
    },
    {
      keys: ["west bengal", "wb gk", "bengal", "kolkata", "district", "23", "state animal", "metro"],
      ans: "<strong>West Bengal GK:</strong> Capital: <strong>Kolkata</strong> | Districts: <strong>23</strong> | State Animal: <strong>Fishing Cat</strong> | Highest Peak: <strong>Sandakphu</strong> | Largest District: <strong>South 24 Parganas</strong> | Kolkata Metro started in <strong>1984</strong>."
    },
    {
      keys: ["nature", "sundarban", "darjeeling", "sandakphu", "river", "damodar", "atreyee", "balurghat", "teesta", "hooghly"],
      ans: "<strong>West Bengal Nature:</strong> Home to the <strong>Sundarbans</strong> (world's largest mangrove forest), <strong>Darjeeling</strong> tea gardens, <strong>Sandakphu</strong> peak, and rivers like Hooghly, Damodar (Sorrow of Bengal), Teesta, and Atreyee (Balurghat, Dakshin Dinajpur)."
    },
    {
      keys: ["culture", "heritage", "durga puja", "victoria", "shantiniketan", "bishnupur", "chhau", "rasogolla", "festival"],
      ans: "<strong>Bengal Culture &amp; Heritage:</strong> Famous for <strong>Durga Puja</strong> (UNESCO Heritage), <strong>Victoria Memorial</strong> (Kolkata), <strong>Bishnupur Terracotta Temples</strong>, <strong>Shantiniketan Poush Mela</strong>, Purulia's <strong>Chhau Dance</strong>, and GI-tagged <strong>Banglar Rasogolla</strong>."
    },
    {
      keys: ["bengali", "nazrul", "tagore", "feluda", "byomkesh", "pather panchali", "vidyasagar", "sukumar"],
      ans: "<strong>Bengali Dept GK:</strong> Rabindranath Tagore won the 1913 Nobel Prize for <em>Gitanjali</em>; Kazi Nazrul Islam is the Rebel Poet; Satyajit Ray created <em>Feluda</em>; Sharadindu Bandyopadhyay created <em>Byomkesh Bakshi</em>; Vidyasagar wrote <em>Borno Porichoy</em>."
    },
    {
      keys: ["english", "shakespeare", "sonnet", "simile", "austen", "narayan", "literature"],
      ans: "<strong>English Dept GK:</strong> William Shakespeare is the 'Bard of Avon'; a standard sonnet has <strong>14 lines</strong>; Simile compares using 'like' or 'as'; Jane Austen wrote <em>Pride and Prejudice</em>; R. K. Narayan wrote <em>Malgudi Days</em>."
    },
    {
      keys: ["sanskrit", "veda", "ramayana", "kalidasa", "panini", "panchatantra"],
      ans: "<strong>Sanskrit Dept GK:</strong> There are <strong>4 Vedas</strong> (oldest: Rigveda); Valmiki wrote <em>Ramayana</em>; Kalidasa wrote <em>Abhijnanashakuntalam</em>; Panini wrote <em>Ashtadhyayi</em>; Vishnu Sharma wrote <em>Panchatantra</em>."
    },
    {
      keys: ["philosophy", "socrates", "plato", "descartes", "vivekananda", "ethics", "logic"],
      ans: "<strong>Philosophy GK:</strong> Rene Descartes said 'I think, therefore I am'; Socrates taught Plato; Patanjali founded Yoga philosophy; Swami Vivekananda spoke at Chicago in 1893."
    },
    {
      keys: ["economics", "commerce", "accountancy", "gdp", "gst", "rbi", "upi", "pan", "amartya sen", "balance sheet"],
      ans: "<strong>Economics &amp; Accountancy GK:</strong> Adam Smith is the Father of Economics; Amartya Sen won the 1998 Nobel Prize; <strong>RBI</strong> is India's Central Bank (HQ: Mumbai); <strong>GST</strong> = Goods and Services Tax; <strong>Assets = Liabilities + Capital</strong>."
    },
    {
      keys: ["physics", "chemistry", "botany", "zoology", "science", "water", "h2o", "mitochondria", "chlorophyll", "newton", "bose"],
      ans: "<strong>Pure Science GK:</strong> Water is <strong>H2O</strong> (pH 7); SI unit of Current is <strong>Ampere</strong> &amp; Force is <strong>Newton</strong>; <strong>Chlorophyll</strong> makes leaves green; <strong>Mitochondria</strong> is the cell powerhouse; Adult human body has <strong>206 bones</strong>."
    },
    {
      keys: ["computer", "tech", "html", "css", "cpu", "byte", "stack", "https", "ai", "github"],
      ans: "<strong>Computer Science &amp; Tech GK:</strong> <strong>HTML</strong> = HyperText Markup Language; <strong>CPU</strong> = Central Processing Unit; <strong>1 Byte = 8 bits</strong>; <strong>Stack</strong> follows LIFO; <strong>HTTPS</strong> secures web connections."
    },
    {
      keys: ["math", "mathematics", "pi", "triangle", "prime", "ramanujan"],
      ans: "<strong>Mathematics GK:</strong> Pi (π) ≈ <strong>3.14</strong>; Sum of angles in a triangle = <strong>180°</strong>; <strong>2</strong> is the only even prime number; √144 = <strong>12</strong>; 1729 is the Ramanujan number."
    },
    {
      keys: ["journalism", "media", "newspaper", "trp", "pti", "education", "ugc", "nep", "sociology", "physical", "sports", "food", "nutrition", "vitamin"],
      ans: "<strong>Media, Education &amp; Applied GK:</strong> India's first newspaper: <em>Hicky's Bengal Gazette</em> (1780); <strong>UGC</strong> = University Grants Commission; International Yoga Day: <strong>21 June</strong>; Sunlight gives <strong>Vitamin D</strong>; Iron deficiency causes <strong>Anemia</strong>."
    },
    {
      keys: ["hi", "hello", "hey", "namaskar", "nomoskar", "help"],
      ans: "Hello! 👋 Ask me anything about <strong>BongoQuiz-Gk</strong>, <strong>West Bengal GK</strong>, <strong>India GK</strong>, or our <strong>20+ College Departments</strong>. (Off-topic questions are not allowed.)"
    }
  ];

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

  const INDIAN_CAPITALS = {
    "west bengal": "Kolkata", "bihar": "Patna", "odisha": "Bhubaneswar",
    "assam": "Dispur", "jharkhand": "Ranchi", "sikkim": "Gangtok",
    "maharashtra": "Mumbai", "gujarat": "Gandhinagar", "rajasthan": "Jaipur",
    "tamil nadu": "Chennai", "kerala": "Thiruvananthapuram", "karnataka": "Bengaluru",
    "uttar pradesh": "Lucknow", "madhya pradesh": "Bhopal", "punjab": "Chandigarh",
    "haryana": "Chandigarh", "goa": "Panaji", "telangana": "Hyderabad",
    "andhra pradesh": "Amaravati", "himachal pradesh": "Shimla", "uttarakhand": "Dehradun",
    "tripura": "Agartala", "meghalaya": "Shillong", "manipur": "Imphal",
    "mizoram": "Aizawl", "nagaland": "Kohima", "arunachal pradesh": "Itanagar",
    "chhattisgarh": "Raipur"
  };

  function getOfflineScopedReply(raw) {
    const q = raw.toLowerCase().trim();
    if (!q) return null;

    for (const [dist, hq] of Object.entries(DISTRICT_HQ)) {
      if (q.includes(dist)) {
        return `The district headquarters of <strong>${dist.replace(/\b\w/g, c => c.toUpperCase())}</strong> in West Bengal is <strong>${hq}</strong>.`;
      }
    }

    for (const [state, cap] of Object.entries(INDIAN_CAPITALS)) {
      if (q.includes(state) && (q.includes("capital") || q.includes("rajdhani") || q.length < 25)) {
        return `The capital of <strong>${state.replace(/\b\w/g, c => c.toUpperCase())}</strong> is <strong>${cap}</strong>.`;
      }
    }

    let bestMatch = null;
    let bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) {
        if (q.includes(k)) score += k.length > 4 ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && bestScore > 0) return bestMatch.ans;

    return `⚠️ <strong>Not Valid Question:</strong> I am <strong>BongoQuiz-Gk AI</strong>. I can only answer questions related to this website, West Bengal GK, India GK, and our 20+ college departments. Outside topics are not allowed.`;
  }

  function addMessage(html, type) {
    const div = document.createElement("div");
    div.className = `ai-msg ${type}`;
    div.innerHTML = html;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return div;
  }

  let lastAskTimestamp = 0;
  async function handleQuery(text) {
    const clean = text.trim().slice(0, 260);
    if (!clean) return;

    const now = Date.now();
    if (now - lastAskTimestamp < 2500) {
      addMessage("⏳ Please wait 2–3 seconds before sending the next question.", "bot");
      return;
    }
    lastAskTimestamp = now;

    const safeUser = clean.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    addMessage(safeUser, "user");

    const thinkingEl = addMessage("<em>Thinking...</em>", "bot");

    // Try Live Vercel Gemini API (/api/ask) first if configured; otherwise seamlessly use built-in GK engine
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean })
      });
      if (res.status === 429) {
        const rlData = await res.json().catch(() => ({}));
        thinkingEl.innerHTML = "⏳ <strong>Rate Limit:</strong> " + (rlData.error || "Please wait a moment before asking again.");
        aiMessages.scrollTop = aiMessages.scrollHeight;
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (data && data.answer) {
          thinkingEl.innerHTML = data.answer;
          aiMessages.scrollTop = aiMessages.scrollHeight;
          return;
        }
      }
    } catch (e) {}

    thinkingEl.innerHTML = getOfflineScopedReply(clean);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  aiFab.addEventListener("click", () => {
    if (aiFabWrapper) aiFabWrapper.classList.toggle("panel-open", aiPanel.classList.contains("hidden"));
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
