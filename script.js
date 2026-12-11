// =========================================================================
// GOOGLE SHEETS LIVE RESULT SAVER (OPTIONAL — 100% FREE)
// Paste your Google Apps Script Web App URL below to receive every player's
// Name, Career Result, Time Taken, and Answers directly in your Google Sheet!
// =========================================================================
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwkfjKNs6M86q07QsdS14N776XqxYqeYzS8y9r8FuOMN1iEQWfgFeZ0uD2L1uMaurW2/exec";

const QUESTIONS_PER_ROUND = 8;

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
      "Deploy live projects on Vercel/Netlify to showcase in your portfolio."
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

// ==================== 100 UNIQUE QUESTIONS BANK ====================
const questionBank = [
  {
    "q": "When you open a new app, what catches your attention first?",
    "options": [
      {
        "text": "How smart or automated its AI features are",
        "type": "ai"
      },
      {
        "text": "How fast and smoothly the buttons and pages respond",
        "type": "web"
      },
      {
        "text": "The colors, fonts, and overall visual cleanliness",
        "type": "design"
      },
      {
        "text": "What permissions and privacy settings it asks for",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which college project sounds the most exciting to you?",
    "options": [
      {
        "text": "Building a custom GPT study assistant",
        "type": "ai"
      },
      {
        "text": "Coding a live interactive website from scratch",
        "type": "web"
      },
      {
        "text": "Analyzing a dataset to predict exam or market trends",
        "type": "data"
      },
      {
        "text": "Designing a sleek mobile app prototype in Figma",
        "type": "design"
      }
    ]
  },
  {
    "q": "How do you usually solve a tricky problem?",
    "options": [
      {
        "text": "Break it into logical steps and test solutions",
        "type": "web"
      },
      {
        "text": "Look for numbers, facts, and hidden patterns",
        "type": "data"
      },
      {
        "text": "Use AI tools and smart prompts to brainstorm",
        "type": "ai"
      },
      {
        "text": "Check every fine detail for risks or loopholes",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which daily task would you enjoy the most?",
    "options": [
      {
        "text": "Crafting creative layouts, icons, and user journeys",
        "type": "design"
      },
      {
        "text": "Writing code that powers interactive web features",
        "type": "web"
      },
      {
        "text": "Turning messy spreadsheets into clear visual charts",
        "type": "data"
      },
      {
        "text": "Testing systems to find bugs and lock down security",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "What kind of YouTube video are you most likely to click?",
    "options": [
      {
        "text": "'10 Crazy Ways to Automate Your Life with AI'",
        "type": "ai"
      },
      {
        "text": "'Build a Modern Portfolio Website in 30 Minutes'",
        "type": "web"
      },
      {
        "text": "'How Hackers Find Weaknesses (And How to Stop Them)'",
        "type": "cyber"
      },
      {
        "text": "'Data Reveals the Surprising Truth Behind Tech Trends'",
        "type": "data"
      }
    ]
  },
  {
    "q": "If you joined a startup team, which role would you pick?",
    "options": [
      {
        "text": "The Builder \u2014 coding the product and shipping features",
        "type": "web"
      },
      {
        "text": "The Designer \u2014 making the product beautiful and intuitive",
        "type": "design"
      },
      {
        "text": "The Strategist \u2014 guiding decisions with data & metrics",
        "type": "data"
      },
      {
        "text": "The Innovator \u2014 integrating AI to automate workflows",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which skill feels most rewarding to master?",
    "options": [
      {
        "text": "Securing networks, servers, and user privacy",
        "type": "cyber"
      },
      {
        "text": "Designing interfaces that millions love using",
        "type": "design"
      },
      {
        "text": "Prompting and building AI-powered applications",
        "type": "ai"
      },
      {
        "text": "Predicting outcomes using statistics and charts",
        "type": "data"
      }
    ]
  },
  {
    "q": "What matters most to you in your future tech career?",
    "options": [
      {
        "text": "Staying on the cutting edge of AI & automation",
        "type": "ai"
      },
      {
        "text": "Creating real websites & apps people use every day",
        "type": "web"
      },
      {
        "text": "Protecting digital systems and solving security puzzles",
        "type": "cyber"
      },
      {
        "text": "Blending creativity with modern technology",
        "type": "design"
      }
    ]
  },
  {
    "q": "You notice a website looks broken on your phone. What is your first thought?",
    "options": [
      {
        "text": "The developer forgot responsive CSS media queries!",
        "type": "web"
      },
      {
        "text": "The spacing and font hierarchy look terrible here.",
        "type": "design"
      },
      {
        "text": "I wonder if this site has security flaws too.",
        "type": "cyber"
      },
      {
        "text": "AI could probably redesign this page in 10 seconds.",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which of these superpowers would you choose for work?",
    "options": [
      {
        "text": "Instantly spot patterns in millions of rows of data",
        "type": "data"
      },
      {
        "text": "Detect any scam, virus, or hidden tracker instantly",
        "type": "cyber"
      },
      {
        "text": "Turn any rough sketch into a stunning UI automatically",
        "type": "design"
      },
      {
        "text": "Deploy a bug-free website with a snap of your fingers",
        "type": "web"
      }
    ]
  },
  {
    "q": "When shopping online, how do you make your final decision?",
    "options": [
      {
        "text": "Compare ratings, price history, and review stats",
        "type": "data"
      },
      {
        "text": "Check if the website is legit and uses HTTPS",
        "type": "cyber"
      },
      {
        "text": "Ask an AI assistant to summarize the pros and cons",
        "type": "ai"
      },
      {
        "text": "Pick the product with the best design and aesthetics",
        "type": "design"
      }
    ]
  },
  {
    "q": "What kind of mobile games do you enjoy most?",
    "options": [
      {
        "text": "Strategy games where numbers and stats win matches",
        "type": "data"
      },
      {
        "text": "Detective, mystery, or stealth games",
        "type": "cyber"
      },
      {
        "text": "Sandbox or creative building games",
        "type": "design"
      },
      {
        "text": "Fast-paced games with complex mechanics and mods",
        "type": "web"
      }
    ]
  },
  {
    "q": "A friend asks for help setting up a new phone. What do you do first?",
    "options": [
      {
        "text": "Turn off ad tracking, set private DNS, and lock privacy",
        "type": "cyber"
      },
      {
        "text": "Customize the wallpaper, icons, and clean home screen",
        "type": "design"
      },
      {
        "text": "Install helpful AI apps and shortcuts to save time",
        "type": "ai"
      },
      {
        "text": "Check the hardware specs and optimize performance",
        "type": "web"
      }
    ]
  },
  {
    "q": "Which school or college subject did you relate to most?",
    "options": [
      {
        "text": "Mathematics & Statistics",
        "type": "data"
      },
      {
        "text": "Computer Science & Coding",
        "type": "web"
      },
      {
        "text": "Art, Drawing, or Media Studies",
        "type": "design"
      },
      {
        "text": "Logic, Puzzles, or Debate",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "If you had to explain a complex topic to a friend, how would you do it?",
    "options": [
      {
        "text": "Draw a neat visual diagram or flowchart",
        "type": "design"
      },
      {
        "text": "Show real numbers, graphs, and comparisons",
        "type": "data"
      },
      {
        "text": "Build a quick interactive demo or example",
        "type": "web"
      },
      {
        "text": "Use an AI analogy to simplify it step-by-step",
        "type": "ai"
      }
    ]
  },
  {
    "q": "What frustrates you the most about bad software?",
    "options": [
      {
        "text": "Cluttered screens and confusing navigation",
        "type": "design"
      },
      {
        "text": "Slow loading times and broken buttons",
        "type": "web"
      },
      {
        "text": "Pop-ups, trackers, and sketchy data collection",
        "type": "cyber"
      },
      {
        "text": "Doing repetitive manual work that should be automated",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which weekend hackathon challenge would you enter?",
    "options": [
      {
        "text": "Build an AI agent that summarizes college lectures",
        "type": "ai"
      },
      {
        "text": "Find and patch 10 hidden vulnerabilities in a server",
        "type": "cyber"
      },
      {
        "text": "Create a live weather & traffic dashboard from raw data",
        "type": "data"
      },
      {
        "text": "Redesign a government portal to be super user-friendly",
        "type": "design"
      }
    ]
  },
  {
    "q": "How do you organize your personal files and notes?",
    "options": [
      {
        "text": "Color-coded, minimal, and visually pleasing folders",
        "type": "design"
      },
      {
        "text": "Structured spreadsheets or tables with clear tags",
        "type": "data"
      },
      {
        "text": "Encrypted, backed up, and strictly private",
        "type": "cyber"
      },
      {
        "text": "Automated with templates and AI summaries",
        "type": "ai"
      }
    ]
  },
  {
    "q": "When you hear the word 'Future of Tech', what excites you most?",
    "options": [
      {
        "text": "Autonomous AI assistants that work alongside humans",
        "type": "ai"
      },
      {
        "text": "Next-gen web apps that run like desktop software",
        "type": "web"
      },
      {
        "text": "Quantum encryption and unbreakable digital security",
        "type": "cyber"
      },
      {
        "text": "Predicting climate and health trends with big data",
        "type": "data"
      }
    ]
  },
  {
    "q": "Which compliment would make you happiest after a project?",
    "options": [
      {
        "text": "'This looks so clean and professional!'",
        "type": "design"
      },
      {
        "text": "'Wow, everything works so smoothly without a single bug!'",
        "type": "web"
      },
      {
        "text": "'Your insights and numbers really proved the point!'",
        "type": "data"
      },
      {
        "text": "'This AI automation just saved us hours of work!'",
        "type": "ai"
      }
    ]
  },
  {
    "q": "If you were given a messy 5,000-row Excel sheet, how would you react?",
    "options": [
      {
        "text": "Excited! I'll clean it and find hidden trends",
        "type": "data"
      },
      {
        "text": "I'll write a quick script or AI prompt to process it",
        "type": "ai"
      },
      {
        "text": "I'll turn it into a clean searchable web table",
        "type": "web"
      },
      {
        "text": "I'll check if any sensitive personal data is exposed",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "What kind of workspace setup do you dream of?",
    "options": [
      {
        "text": "Minimalist desk with aesthetic lighting and color harmony",
        "type": "design"
      },
      {
        "text": "Dual monitors full of code editors and live previews",
        "type": "web"
      },
      {
        "text": "A Linux terminal setup with network monitors",
        "type": "cyber"
      },
      {
        "text": "Charts, dashboards, and analytics screens everywhere",
        "type": "data"
      }
    ]
  },
  {
    "q": "When a new social media app goes viral, what do you wonder?",
    "options": [
      {
        "text": "How does their recommendation algorithm actually work?",
        "type": "data"
      },
      {
        "text": "What tech stack handles millions of users at once?",
        "type": "web"
      },
      {
        "text": "Are they selling user data behind the scenes?",
        "type": "cyber"
      },
      {
        "text": "Why does their UI feel so addictive and smooth?",
        "type": "design"
      }
    ]
  },
  {
    "q": "How do you feel about writing code?",
    "options": [
      {
        "text": "I love building things directly with code!",
        "type": "web"
      },
      {
        "text": "I like using AI to help me write and speed up code",
        "type": "ai"
      },
      {
        "text": "I prefer coding for data analysis and graphs",
        "type": "data"
      },
      {
        "text": "I prefer visual tools over heavy coding",
        "type": "design"
      }
    ]
  },
  {
    "q": "Which tech job title sounds coolest to you?",
    "options": [
      {
        "text": "AI Solutions Architect",
        "type": "ai"
      },
      {
        "text": "Ethical Hacker / Penetration Tester",
        "type": "cyber"
      },
      {
        "text": "Creative Product Designer",
        "type": "design"
      },
      {
        "text": "Full-Stack Software Engineer",
        "type": "web"
      }
    ]
  },
  {
    "q": "You get a suspicious email claiming you won a prize. What do you do?",
    "options": [
      {
        "text": "Inspect the sender header and hover over the phishing link",
        "type": "cyber"
      },
      {
        "text": "Laugh at how ugly the email layout and fonts are",
        "type": "design"
      },
      {
        "text": "Think about how spam filters classify emails using ML",
        "type": "data"
      },
      {
        "text": "Wonder if an AI bot generated the scam text",
        "type": "ai"
      }
    ]
  },
  {
    "q": "When working in a group presentation, what part do you volunteer for?",
    "options": [
      {
        "text": "Designing the slides so they look modern and sharp",
        "type": "design"
      },
      {
        "text": "Researching facts, charts, and statistics",
        "type": "data"
      },
      {
        "text": "Building the live demo or interactive prototype",
        "type": "web"
      },
      {
        "text": "Using GPT to structure the script and polish the content",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which tool would you love to learn first?",
    "options": [
      {
        "text": "Figma & Adobe XD",
        "type": "design"
      },
      {
        "text": "VS Code, React & GitHub",
        "type": "web"
      },
      {
        "text": "Kali Linux & Wireshark",
        "type": "cyber"
      },
      {
        "text": "Python, SQL & Power BI",
        "type": "data"
      }
    ]
  },
  {
    "q": "What is your favorite part of using AI tools like ChatGPT or Gemini?",
    "options": [
      {
        "text": "Crafting clever prompts to get exact, high-level results",
        "type": "ai"
      },
      {
        "text": "Generating boilerplate code to build websites faster",
        "type": "web"
      },
      {
        "text": "Summarizing long reports and extracting key numbers",
        "type": "data"
      },
      {
        "text": "Brainstorming visual concepts and color palettes",
        "type": "design"
      }
    ]
  },
  {
    "q": "If you built your own startup, what would it focus on?",
    "options": [
      {
        "text": "An AI tutor that adapts to every student's pace",
        "type": "ai"
      },
      {
        "text": "A privacy-first browser that blocks all trackers",
        "type": "cyber"
      },
      {
        "text": "A super-fast web platform for local businesses",
        "type": "web"
      },
      {
        "text": "A financial tracker that visualizes spending habits",
        "type": "data"
      }
    ]
  },
  {
    "q": "Which type of puzzle do you enjoy solving most?",
    "options": [
      {
        "text": "Sudoku, number sequences, and probability riddles",
        "type": "data"
      },
      {
        "text": "Escape rooms, ciphers, and secret codes",
        "type": "cyber"
      },
      {
        "text": "Visual pattern matching and spatial puzzles",
        "type": "design"
      },
      {
        "text": "Logic gates and step-by-step algorithmic puzzles",
        "type": "web"
      }
    ]
  },
  {
    "q": "When reading a news article about a big tech company, what grabs you?",
    "options": [
      {
        "text": "A massive data breach and how hackers got in",
        "type": "cyber"
      },
      {
        "text": "A brand-new AI model beating human benchmarks",
        "type": "ai"
      },
      {
        "text": "A controversial app redesign that users are debating",
        "type": "design"
      },
      {
        "text": "Quarterly revenue charts and user growth numbers",
        "type": "data"
      }
    ]
  },
  {
    "q": "How do you learn a new skill best?",
    "options": [
      {
        "text": "Building a real project and debugging errors as I go",
        "type": "web"
      },
      {
        "text": "Experimenting with prompts and interactive AI guides",
        "type": "ai"
      },
      {
        "text": "Watching visual tutorials and recreating designs",
        "type": "design"
      },
      {
        "text": "Reading documentation carefully and testing edge cases",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "If a friend's Instagram account gets hacked, what do you think?",
    "options": [
      {
        "text": "Let's check 2FA, login activity, and recovery steps!",
        "type": "cyber"
      },
      {
        "text": "Their security UX should make recovery much simpler.",
        "type": "design"
      },
      {
        "text": "I wonder what percentage of accounts lack 2FA.",
        "type": "data"
      },
      {
        "text": "AI could detect abnormal login behavior automatically.",
        "type": "ai"
      }
    ]
  },
  {
    "q": "What kind of movie or series genre do you lean toward?",
    "options": [
      {
        "text": "Sci-fi about futuristic AI and smart worlds",
        "type": "ai"
      },
      {
        "text": "Cyber-thrillers like Mr. Robot or heist movies",
        "type": "cyber"
      },
      {
        "text": "Visually stunning cinematography and animation",
        "type": "design"
      },
      {
        "text": "Documentaries that uncover hidden truths with evidence",
        "type": "data"
      }
    ]
  },
  {
    "q": "Which feature makes a website feel truly 'next-level' to you?",
    "options": [
      {
        "text": "Micro-animations, dark mode, and buttery-smooth UI",
        "type": "design"
      },
      {
        "text": "Instant loading speed and zero page reloads",
        "type": "web"
      },
      {
        "text": "An intelligent AI search or chat assistant built in",
        "type": "ai"
      },
      {
        "text": "Interactive graphs that filter live data in real time",
        "type": "data"
      }
    ]
  },
  {
    "q": "When you see a billboard or poster on the street, what do you notice?",
    "options": [
      {
        "text": "The font pairing, alignment, and color contrast",
        "type": "design"
      },
      {
        "text": "Whether the QR code looks safe or could be tampered with",
        "type": "cyber"
      },
      {
        "text": "How many people actually look at it (conversion rate!)",
        "type": "data"
      },
      {
        "text": "Whether the artwork was generated using AI",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which of these side hustles sounds most appealing in college?",
    "options": [
      {
        "text": "Building websites for local shops and creators",
        "type": "web"
      },
      {
        "text": "Designing logos, thumbnails, and app UIs",
        "type": "design"
      },
      {
        "text": "Offering AI prompt & workflow automation setups",
        "type": "ai"
      },
      {
        "text": "Freelance data cleaning and dashboard creation",
        "type": "data"
      }
    ]
  },
  {
    "q": "How do you handle a repetitive task on your phone or laptop?",
    "options": [
      {
        "text": "Find an AI tool or shortcut to automate it",
        "type": "ai"
      },
      {
        "text": "Write a small script so I never do it manually again",
        "type": "web"
      },
      {
        "text": "Organize it into a neat spreadsheet template",
        "type": "data"
      },
      {
        "text": "Check if any third-party app I use is safe first",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "What is your biggest strength among friends?",
    "options": [
      {
        "text": "Spotting tiny mistakes and verifying facts before acting",
        "type": "cyber"
      },
      {
        "text": "Having great taste in visuals, style, and presentation",
        "type": "design"
      },
      {
        "text": "Explaining logical, step-by-step solutions clearly",
        "type": "web"
      },
      {
        "text": "Knowing the latest AI tricks and smart hacks",
        "type": "ai"
      }
    ]
  },
  {
    "q": "If you could attend one tech conference for free, which one?",
    "options": [
      {
        "text": "OpenAI / Global AI Summit",
        "type": "ai"
      },
      {
        "text": "DEF CON (World's Biggest Hacking & Security Event)",
        "type": "cyber"
      },
      {
        "text": "Figma Config (Design & Creativity Conference)",
        "type": "design"
      },
      {
        "text": "React / Web Developers World Conference",
        "type": "web"
      }
    ]
  },
  {
    "q": "When tracking your monthly pocket money, how do you prefer to do it?",
    "options": [
      {
        "text": "Categorized percentages and spending charts",
        "type": "data"
      },
      {
        "text": "A clean, aesthetic budget app with simple visuals",
        "type": "design"
      },
      {
        "text": "A custom web tracker I built myself",
        "type": "web"
      },
      {
        "text": "An offline or privacy-focused tool with no data sharing",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "What excites you more: creating something from scratch or improving something existing?",
    "options": [
      {
        "text": "Building a brand-new working app from zero",
        "type": "web"
      },
      {
        "text": "Redesigning an ugly interface into a masterpiece",
        "type": "design"
      },
      {
        "text": "Auditing an existing system to make it unbreakable",
        "type": "cyber"
      },
      {
        "text": "Supercharging an old workflow with AI",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which of these bugs would you actually enjoy fixing?",
    "options": [
      {
        "text": "A button that refuses to align or respond on mobile",
        "type": "web"
      },
      {
        "text": "A security flaw that leaks user session tokens",
        "type": "cyber"
      },
      {
        "text": "A chart showing wrong averages due to dirty data",
        "type": "data"
      },
      {
        "text": "An AI prompt that keeps hallucinating wrong answers",
        "type": "ai"
      }
    ]
  },
  {
    "q": "In a video game, what role do you usually play?",
    "options": [
      {
        "text": "Defender / Tactical Scout \u2014 watching the flanks",
        "type": "cyber"
      },
      {
        "text": "Strategist \u2014 calculating damage stats and builds",
        "type": "data"
      },
      {
        "text": "Architect / Crafter \u2014 customizing gear and bases",
        "type": "design"
      },
      {
        "text": "Tech Specialist \u2014 using gadgets and automated drones",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which Chrome extension would you install first?",
    "options": [
      {
        "text": "An ad-blocker and tracker shield",
        "type": "cyber"
      },
      {
        "text": "A color picker and font inspector",
        "type": "design"
      },
      {
        "text": "An AI page summarizer and writing assistant",
        "type": "ai"
      },
      {
        "text": "A developer inspect & JSON formatter tool",
        "type": "web"
      }
    ]
  },
  {
    "q": "What kind of data fascinates you the most?",
    "options": [
      {
        "text": "Sports, gaming, or stock market statistics",
        "type": "data"
      },
      {
        "text": "Network packets and server access logs",
        "type": "cyber"
      },
      {
        "text": "User heatmaps showing where people click on a page",
        "type": "design"
      },
      {
        "text": "Training datasets that teach AI how to reason",
        "type": "ai"
      }
    ]
  },
  {
    "q": "If you had to teach a 1-hour workshop at college, what would the topic be?",
    "options": [
      {
        "text": "How to Build & Host Your First Website for Free",
        "type": "web"
      },
      {
        "text": "Prompt Engineering: Getting 10x Better Results from GPT",
        "type": "ai"
      },
      {
        "text": "Stay Safe Online: Privacy & Cybersecurity Essentials",
        "type": "cyber"
      },
      {
        "text": "UI Design Secrets: Making Apps Look Professional",
        "type": "design"
      }
    ]
  },
  {
    "q": "How do you react when a website asks you to accept 'All Cookies'?",
    "options": [
      {
        "text": "Reject all non-essential cookies immediately!",
        "type": "cyber"
      },
      {
        "text": "Notice how annoying the cookie banner UI design is",
        "type": "design"
      },
      {
        "text": "Wonder how they use that tracking data for analytics",
        "type": "data"
      },
      {
        "text": "Just click through to test the site's features",
        "type": "web"
      }
    ]
  },
  {
    "q": "Which statement describes your thinking style best?",
    "options": [
      {
        "text": "Visual, empathetic, and focused on user experience",
        "type": "design"
      },
      {
        "text": "Logical, structured, and focused on building solutions",
        "type": "web"
      },
      {
        "text": "Analytical, evidence-based, and numbers-driven",
        "type": "data"
      },
      {
        "text": "Cautious, investigative, and detail-obsessed",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "You want to launch a personal blog. What part excites you most?",
    "options": [
      {
        "text": "Coding the custom theme and deploying it live",
        "type": "web"
      },
      {
        "text": "Choosing the typography, layout, and brand identity",
        "type": "design"
      },
      {
        "text": "Tracking which posts get the most views and read time",
        "type": "data"
      },
      {
        "text": "Using AI to brainstorm topics and optimize SEO",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which of these headlines would you read first?",
    "options": [
      {
        "text": "'New AI Model Solves Complex Math & Coding in Seconds'",
        "type": "ai"
      },
      {
        "text": "'Top 5 JavaScript Frameworks Dominating 2026'",
        "type": "web"
      },
      {
        "text": "'Zero-Day Vulnerability Found in Popular Router Firmware'",
        "type": "cyber"
      },
      {
        "text": "'How Data Science Helped Predict Global Weather Shifts'",
        "type": "data"
      }
    ]
  },
  {
    "q": "When taking photos on your phone, what do you care about most?",
    "options": [
      {
        "text": "Framing, lighting, and color grading",
        "type": "design"
      },
      {
        "text": "Removing GPS location metadata before sharing online",
        "type": "cyber"
      },
      {
        "text": "Using AI magic eraser and smart enhancements",
        "type": "ai"
      },
      {
        "text": "Comparing camera sensor specs and pixel numbers",
        "type": "data"
      }
    ]
  },
  {
    "q": "If a website takes 6 seconds to load, what do you suspect?",
    "options": [
      {
        "text": "Unoptimized images and heavy JavaScript bundles",
        "type": "web"
      },
      {
        "text": "Too many third-party tracking scripts slowing it down",
        "type": "cyber"
      },
      {
        "text": "They need a loading skeleton so the UX feels faster",
        "type": "design"
      },
      {
        "text": "They'll lose 50% of their visitors according to bounce stats",
        "type": "data"
      }
    ]
  },
  {
    "q": "Which type of freelance client would you prefer working with?",
    "options": [
      {
        "text": "A brand needing a complete website & app makeover",
        "type": "design"
      },
      {
        "text": "A business wanting a custom e-commerce web app",
        "type": "web"
      },
      {
        "text": "A company wanting to automate support with AI chatbots",
        "type": "ai"
      },
      {
        "text": "A startup wanting a security audit before launch",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "What sounds more fun on a rainy Sunday afternoon?",
    "options": [
      {
        "text": "Testing cool new AI tools and image/text generators",
        "type": "ai"
      },
      {
        "text": "Designing a concept app screen just for fun",
        "type": "design"
      },
      {
        "text": "Building a mini web game or calculator in JavaScript",
        "type": "web"
      },
      {
        "text": "Solving Capture-The-Flag (CTF) security challenges",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "How do you feel about statistics and graphs?",
    "options": [
      {
        "text": "Love them \u2014 numbers tell the real story",
        "type": "data"
      },
      {
        "text": "Only if they are designed beautifully and easy to read",
        "type": "design"
      },
      {
        "text": "I like coding interactive charts on web pages",
        "type": "web"
      },
      {
        "text": "I'd rather ask an AI to interpret the chart for me",
        "type": "ai"
      }
    ]
  },
  {
    "q": "If you were a teacher, how would you grade students?",
    "options": [
      {
        "text": "Track progress metrics and improvement curves over time",
        "type": "data"
      },
      {
        "text": "Reward creativity, clarity, and presentation quality",
        "type": "design"
      },
      {
        "text": "Give practical hands-on building assignments",
        "type": "web"
      },
      {
        "text": "Use smart AI feedback tools to give instant tips",
        "type": "ai"
      }
    ]
  },
  {
    "q": "What is your first reaction when a new tech gadget launches?",
    "options": [
      {
        "text": "Check the industrial design, display, and UI feel",
        "type": "design"
      },
      {
        "text": "See what new on-device AI features it introduces",
        "type": "ai"
      },
      {
        "text": "Look up benchmark scores and battery-life charts",
        "type": "data"
      },
      {
        "text": "Check its security updates and privacy guarantees",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which quote resonates with you the most?",
    "options": [
      {
        "text": "'Good design is as little design as possible.'",
        "type": "design"
      },
      {
        "text": "'In God we trust; all others must bring data.'",
        "type": "data"
      },
      {
        "text": "'Talk is cheap. Show me the code.'",
        "type": "web"
      },
      {
        "text": "'Trust, but verify \u2014 especially on the internet.'",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "You're building a quiz website. Which part would you spend the most time on?",
    "options": [
      {
        "text": "Making the cards, animations, and mobile layout gorgeous",
        "type": "design"
      },
      {
        "text": "Writing the JavaScript logic for scoring and randomization",
        "type": "web"
      },
      {
        "text": "Analyzing which answers users pick most often",
        "type": "data"
      },
      {
        "text": "Using AI to generate smart, personalized feedback",
        "type": "ai"
      }
    ]
  },
  {
    "q": "What kind of problem gives you the biggest rush when you solve it?",
    "options": [
      {
        "text": "Cracking a tough security vulnerability or hidden bug",
        "type": "cyber"
      },
      {
        "text": "Getting a stubborn piece of code to finally run",
        "type": "web"
      },
      {
        "text": "Discovering a surprising correlation in raw data",
        "type": "data"
      },
      {
        "text": "Nailing the exact prompt that produces a mind-blowing output",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which browser tab is almost always open on your device?",
    "options": [
      {
        "text": "ChatGPT / Gemini / Claude",
        "type": "ai"
      },
      {
        "text": "GitHub / CodePen / VS Code",
        "type": "web"
      },
      {
        "text": "Pinterest / Dribbble / Behance",
        "type": "design"
      },
      {
        "text": "Google Sheets / Kaggle / Analytics",
        "type": "data"
      }
    ]
  },
  {
    "q": "If your college Wi-Fi feels weird or slow, what do you do?",
    "options": [
      {
        "text": "Turn on VPN or check DNS settings to stay safe",
        "type": "cyber"
      },
      {
        "text": "Run a speed test and compare ping/latency numbers",
        "type": "data"
      },
      {
        "text": "Switch to mobile data so my web app deploys cleanly",
        "type": "web"
      },
      {
        "text": "Use offline AI/notes until the connection stabilizes",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which of these apps would you love to help build?",
    "options": [
      {
        "text": "An AI voice translator for regional languages",
        "type": "ai"
      },
      {
        "text": "A sleek music streaming app with custom visuals",
        "type": "design"
      },
      {
        "text": "A super-secure password manager",
        "type": "cyber"
      },
      {
        "text": "A real-time collaborative notes web app",
        "type": "web"
      }
    ]
  },
  {
    "q": "How do you decide if an online course is worth taking?",
    "options": [
      {
        "text": "Check the syllabus for real-world coding projects",
        "type": "web"
      },
      {
        "text": "Compare completion rates, reviews, and job stats",
        "type": "data"
      },
      {
        "text": "See if it covers modern AI tools and workflows",
        "type": "ai"
      },
      {
        "text": "Check if the platform is verified and trustworthy",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "When you see a dark-mode website with neon accents, what do you think?",
    "options": [
      {
        "text": "Awesome contrast and modern visual hierarchy!",
        "type": "design"
      },
      {
        "text": "Cool CSS gradients and backdrop-filter effects!",
        "type": "web"
      },
      {
        "text": "Gives off serious hacker / cybersecurity vibes!",
        "type": "cyber"
      },
      {
        "text": "Looks like a futuristic AI product landing page!",
        "type": "ai"
      }
    ]
  },
  {
    "q": "What kind of internship would you pick if all paid the same?",
    "options": [
      {
        "text": "AI Prompt & Automation Intern",
        "type": "ai"
      },
      {
        "text": "Frontend / Web Development Intern",
        "type": "web"
      },
      {
        "text": "Data Analytics & BI Intern",
        "type": "data"
      },
      {
        "text": "Cybersecurity Analyst Intern",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "If you had to audit a friend's new website, what would you check first?",
    "options": [
      {
        "text": "Mobile responsiveness, broken links, and console errors",
        "type": "web"
      },
      {
        "text": "Alignment, readability, and button placement",
        "type": "design"
      },
      {
        "text": "HTTPS, form validation, and exposed API keys",
        "type": "cyber"
      },
      {
        "text": "Analytics setup to track visitor behavior",
        "type": "data"
      }
    ]
  },
  {
    "q": "Which skill do you think will be most valuable in 2030?",
    "options": [
      {
        "text": "Orchestrating AI agents and LLMs",
        "type": "ai"
      },
      {
        "text": "Defending against AI-powered cyberattacks",
        "type": "cyber"
      },
      {
        "text": "Turning massive data streams into human decisions",
        "type": "data"
      },
      {
        "text": "Human-centered design that feels warm and intuitive",
        "type": "design"
      }
    ]
  },
  {
    "q": "How do you feel about reading Terms of Service or Privacy Policies?",
    "options": [
      {
        "text": "I actually skim them to see what data they log!",
        "type": "cyber"
      },
      {
        "text": "I paste them into AI to summarize the red flags",
        "type": "ai"
      },
      {
        "text": "I wish they were designed as simple visual icons",
        "type": "design"
      },
      {
        "text": "I just scroll down and get back to building",
        "type": "web"
      }
    ]
  },
  {
    "q": "Which part of an e-commerce site like Amazon interests you most?",
    "options": [
      {
        "text": "The 'Recommended for You' machine learning engine",
        "type": "data"
      },
      {
        "text": "The fast checkout flow and shopping cart code",
        "type": "web"
      },
      {
        "text": "How payment details are encrypted and protected",
        "type": "cyber"
      },
      {
        "text": "How product pages guide your eyes to the Buy button",
        "type": "design"
      }
    ]
  },
  {
    "q": "You have 1 hour to impress a recruiter. What do you show them?",
    "options": [
      {
        "text": "A live deployed website with working interactive features",
        "type": "web"
      },
      {
        "text": "A polished Figma prototype with smooth transitions",
        "type": "design"
      },
      {
        "text": "A data dashboard revealing insights from a real dataset",
        "type": "data"
      },
      {
        "text": "A custom AI workflow that solves a real business problem",
        "type": "ai"
      }
    ]
  },
  {
    "q": "What kind of books or blogs do you prefer reading?",
    "options": [
      {
        "text": "Psychology, design thinking, and creativity",
        "type": "design"
      },
      {
        "text": "Data-driven economics, trends, and case studies",
        "type": "data"
      },
      {
        "text": "Tech tutorials, coding guides, and dev logs",
        "type": "web"
      },
      {
        "text": "Privacy, digital freedom, and security deep-dives",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "When a software update arrives on your phone, what do you do?",
    "options": [
      {
        "text": "Install it right away for the latest security patches",
        "type": "cyber"
      },
      {
        "text": "Check the changelog for new UI animations and icons",
        "type": "design"
      },
      {
        "text": "Test out the new AI features immediately",
        "type": "ai"
      },
      {
        "text": "Check if it improves performance and fixes bugs",
        "type": "web"
      }
    ]
  },
  {
    "q": "If you could automate one thing in college, what would it be?",
    "options": [
      {
        "text": "An AI that turns handwritten notes into study quizzes",
        "type": "ai"
      },
      {
        "text": "A web portal where attendance and marks update live",
        "type": "web"
      },
      {
        "text": "A dashboard showing which subjects need more focus",
        "type": "data"
      },
      {
        "text": "A secure digital ID system that can't be faked",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which visual element do you notice first on a mobile app?",
    "options": [
      {
        "text": "Icon style, spacing, and color palette",
        "type": "design"
      },
      {
        "text": "How fast the screen transitions when I tap",
        "type": "web"
      },
      {
        "text": "Charts, progress bars, and stats",
        "type": "data"
      },
      {
        "text": "The padlock or verified security badge",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "How do you approach a big exam with limited time?",
    "options": [
      {
        "text": "Analyze past 5 years' papers to find high-weightage topics",
        "type": "data"
      },
      {
        "text": "Use AI to generate concise summaries and practice Q&As",
        "type": "ai"
      },
      {
        "text": "Make neat visual mind-maps and highlighted notes",
        "type": "design"
      },
      {
        "text": "Follow a strict, logical checklist step by step",
        "type": "web"
      }
    ]
  },
  {
    "q": "What kind of tech channel would you start on YouTube?",
    "options": [
      {
        "text": "AI Tools & Prompt Hacks for Students",
        "type": "ai"
      },
      {
        "text": "Web Dev Projects from Scratch (Mobile & PC)",
        "type": "web"
      },
      {
        "text": "UI/UX Redesigns of Popular Apps",
        "type": "design"
      },
      {
        "text": "Cybersecurity & Digital Privacy Explained Simply",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "When you hear 'API', what comes to your mind first?",
    "options": [
      {
        "text": "Connecting my website to live data and services",
        "type": "web"
      },
      {
        "text": "Calling GPT or Gemini models inside custom apps",
        "type": "ai"
      },
      {
        "text": "Pulling large datasets for analysis",
        "type": "data"
      },
      {
        "text": "API keys, rate limits, and authentication security",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which of these sounds like the coolest final-year project?",
    "options": [
      {
        "text": "AI-powered Career & Resume Analyzer",
        "type": "ai"
      },
      {
        "text": "Full-Stack Local Store Ordering Platform",
        "type": "web"
      },
      {
        "text": "Phishing Link Detector & Privacy Scanner",
        "type": "cyber"
      },
      {
        "text": "Student Performance & Trend Prediction Dashboard",
        "type": "data"
      }
    ]
  },
  {
    "q": "If a friend asks 'Why is my phone battery draining fast?', how do you help?",
    "options": [
      {
        "text": "Check the battery usage graph and screen-on-time stats",
        "type": "data"
      },
      {
        "text": "Audit background apps for suspicious permissions",
        "type": "cyber"
      },
      {
        "text": "Suggest dark mode and cleaner display settings",
        "type": "design"
      },
      {
        "text": "Troubleshoot system processes step by step",
        "type": "web"
      }
    ]
  },
  {
    "q": "What motivates you more when learning tech?",
    "options": [
      {
        "text": "Seeing something I coded go live on the internet",
        "type": "web"
      },
      {
        "text": "Seeing people smile at how easy and pretty my design is",
        "type": "design"
      },
      {
        "text": "Uncovering facts nobody else noticed in the data",
        "type": "data"
      },
      {
        "text": "Feeling in control of futuristic AI capabilities",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which of these icons feels most like 'you'?",
    "options": [
      {
        "text": "\ud83e\udd16 Robot / Sparkle (Smart & futuristic)",
        "type": "ai"
      },
      {
        "text": "\ud83d\udcbb Laptop / Code (Builder & maker)",
        "type": "web"
      },
      {
        "text": "\ud83c\udfa8 Palette / Pen (Creative & visual)",
        "type": "design"
      },
      {
        "text": "\ud83d\udee1\ufe0f Shield / Lock (Sharp & protective)",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "How do you feel about working with spreadsheets?",
    "options": [
      {
        "text": "Great! Formulas and pivot tables are super powerful",
        "type": "data"
      },
      {
        "text": "Useful, especially when connected to a web form",
        "type": "web"
      },
      {
        "text": "I prefer asking AI to analyze them for me",
        "type": "ai"
      },
      {
        "text": "They look boring unless turned into clean visual cards",
        "type": "design"
      }
    ]
  },
  {
    "q": "If you found a loophole in a website's discount system, what would you do?",
    "options": [
      {
        "text": "Report it responsibly as a bug bounty!",
        "type": "cyber"
      },
      {
        "text": "Think about how the backend code missed that validation",
        "type": "web"
      },
      {
        "text": "Calculate how much revenue they'd lose if exploited",
        "type": "data"
      },
      {
        "text": "Wonder how AI fraud detection could catch it",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which part of building a mobile app sounds most fun?",
    "options": [
      {
        "text": "Designing the onboarding screens and smooth gestures",
        "type": "design"
      },
      {
        "text": "Writing the interactive logic and database sync",
        "type": "web"
      },
      {
        "text": "Adding an AI chat or smart recommendation feature",
        "type": "ai"
      },
      {
        "text": "Ensuring user logins and data are 100% encrypted",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "When you watch a tech product keynote (like Apple or Google), what do you love?",
    "options": [
      {
        "text": "The slick animations, typography, and design language",
        "type": "design"
      },
      {
        "text": "The mind-blowing live AI demos",
        "type": "ai"
      },
      {
        "text": "The performance comparison charts (2x faster!)",
        "type": "data"
      },
      {
        "text": "The new developer tools and web capabilities",
        "type": "web"
      }
    ]
  },
  {
    "q": "What kind of feedback do you appreciate most?",
    "options": [
      {
        "text": "Clear metrics and measurable results",
        "type": "data"
      },
      {
        "text": "Honest critique on visual polish and usability",
        "type": "design"
      },
      {
        "text": "Code reviews that help me write cleaner logic",
        "type": "web"
      },
      {
        "text": "Security checklists that catch hidden risks",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "If you could build a tool for your own daily use, what would it be?",
    "options": [
      {
        "text": "A personal AI assistant tailored to my routine",
        "type": "ai"
      },
      {
        "text": "A custom web dashboard with my timer, tasks, and links",
        "type": "web"
      },
      {
        "text": "A tracker that graphs my study hours and habits",
        "type": "data"
      },
      {
        "text": "A secure vault for my important notes and docs",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which word best describes your ideal work environment?",
    "options": [
      {
        "text": "Creative & expressive",
        "type": "design"
      },
      {
        "text": "Innovative & experimental",
        "type": "ai"
      },
      {
        "text": "Analytical & strategic",
        "type": "data"
      },
      {
        "text": "Structured & hands-on",
        "type": "web"
      }
    ]
  },
  {
    "q": "When someone shares a viral 'fact' on WhatsApp, what do you do?",
    "options": [
      {
        "text": "Verify the source and check if it's a scam or fake link",
        "type": "cyber"
      },
      {
        "text": "Look up the actual statistics and data behind it",
        "type": "data"
      },
      {
        "text": "Ask an AI to fact-check it quickly",
        "type": "ai"
      },
      {
        "text": "Cringe at the terrible graphic design of the forward",
        "type": "design"
      }
    ]
  },
  {
    "q": "Which of these coding languages or tools sounds most interesting?",
    "options": [
      {
        "text": "JavaScript & React (for interactive web apps)",
        "type": "web"
      },
      {
        "text": "Python & SQL (for data and machine learning)",
        "type": "data"
      },
      {
        "text": "Linux Bash & Networking tools (for security)",
        "type": "cyber"
      },
      {
        "text": "CSS Animations & Figma (for visual craft)",
        "type": "design"
      }
    ]
  },
  {
    "q": "What makes a digital product unforgettable to you?",
    "options": [
      {
        "text": "It feels effortless, beautiful, and enjoyable to tap",
        "type": "design"
      },
      {
        "text": "It feels magical because of how smart its AI is",
        "type": "ai"
      },
      {
        "text": "It never crashes and works on every device",
        "type": "web"
      },
      {
        "text": "It respects my privacy and never spams me",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "If you had to analyze a cricket or football match, what would you focus on?",
    "options": [
      {
        "text": "Player strike rates, win probabilities, and heatmaps",
        "type": "data"
      },
      {
        "text": "The broadcast graphics and scoreboard UI",
        "type": "design"
      },
      {
        "text": "How live score websites update in milliseconds",
        "type": "web"
      },
      {
        "text": "How AI predicts the next move or ball trajectory",
        "type": "ai"
      }
    ]
  },
  {
    "q": "Which challenge sounds more exciting to take on?",
    "options": [
      {
        "text": "Make a slow website load in under 1 second",
        "type": "web"
      },
      {
        "text": "Protect a company from a simulated cyberattack",
        "type": "cyber"
      },
      {
        "text": "Turn a confusing app into a 5-star user experience",
        "type": "design"
      },
      {
        "text": "Train or prompt an AI to solve customer queries accurately",
        "type": "ai"
      }
    ]
  },
  {
    "q": "How do you usually pick a password for a new account?",
    "options": [
      {
        "text": "Long, unique, random characters stored safely",
        "type": "cyber"
      },
      {
        "text": "A structured pattern I can logically remember",
        "type": "web"
      },
      {
        "text": "I let my browser's smart generator handle it",
        "type": "ai"
      },
      {
        "text": "Whatever gets me into the app fastest",
        "type": "design"
      }
    ]
  },
  {
    "q": "When you finish a creative or technical project, what do you do first?",
    "options": [
      {
        "text": "Share the live link with friends to test it!",
        "type": "web"
      },
      {
        "text": "Take clean screenshots to showcase the design",
        "type": "design"
      },
      {
        "text": "Check the analytics to see how people interact with it",
        "type": "data"
      },
      {
        "text": "Test if anyone can break it with weird inputs",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Which of these future trends do you want to be a part of?",
    "options": [
      {
        "text": "Generative AI & Autonomous Agents",
        "type": "ai"
      },
      {
        "text": "Next-Gen Web & Mobile Applications",
        "type": "web"
      },
      {
        "text": "Big Data & Predictive Intelligence",
        "type": "data"
      },
      {
        "text": "Zero-Trust Cybersecurity & Digital Privacy",
        "type": "cyber"
      }
    ]
  },
  {
    "q": "Final check: What kind of impact do you want your work to have?",
    "options": [
      {
        "text": "Make life smarter and faster through AI",
        "type": "ai"
      },
      {
        "text": "Build useful tools that anyone with a browser can use",
        "type": "web"
      },
      {
        "text": "Make technology more beautiful and human-friendly",
        "type": "design"
      },
      {
        "text": "Keep people's digital lives safe and private",
        "type": "cyber"
      }
    ]
  }
];

// ==================== STATE & ELEMENTS ====================
let activeQuestions = [];
let currentIdx = 0;
let answers = [];
let playerName = "Guest";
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
const startQuizBtn = document.getElementById("startQuizBtn");
const questionCounter = document.getElementById("questionCounter");
const timerBadge = document.getElementById("timerBadge");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const resultGreeting = document.getElementById("resultGreeting");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMeta = document.getElementById("resultMeta");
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

// ==================== SHUFFLE HELPER (FISHER-YATES) ====================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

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
  const entered = playerNameInput.value.trim();
  playerName = entered || "Guest";

  // Pick 8 fresh random questions from 100 & shuffle their options
  activeQuestions = shuffleArray(questionBank)
    .slice(0, QUESTIONS_PER_ROUND)
    .map((item) => ({
      q: item.q,
      options: shuffleArray(item.options)
    }));

  currentIdx = 0;
  answers = new Array(activeQuestions.length).fill(null);

  quizStartTime = Date.now();
  clearInterval(timerInterval);
  timerBadge.textContent = "⏱️ 00:00";
  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - quizStartTime) / 1000);
    timerBadge.textContent = `⏱️ ${formatTime(elapsed)}`;
  }, 1000);

  quizStart.classList.add("hidden");
  quizResult.classList.add("hidden");
  quizActive.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const item = activeQuestions[currentIdx];
  const pct = Math.round(((currentIdx + 1) / activeQuestions.length) * 100);
  const letters = ["A", "B", "C", "D"];

  questionCounter.textContent = `Question ${currentIdx + 1} of ${activeQuestions.length}`;
  progressFill.style.width = `${pct}%`;
  questionText.textContent = item.q;

  optionsGrid.innerHTML = "";
  item.options.forEach((opt, idx) => {
    const isSelected = answers[currentIdx] && answers[currentIdx].text === opt.text;
    const btn = document.createElement("button");
    btn.className = "option-btn" + (isSelected ? " selected" : "");
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => {
      answers[currentIdx] = { question: item.q, text: opt.text, type: opt.type };
      renderQuestion();
    });
    optionsGrid.appendChild(btn);
  });

  prevBtn.disabled = currentIdx === 0;
  nextBtn.disabled = answers[currentIdx] === null;
  nextBtn.textContent = currentIdx === activeQuestions.length - 1 ? "See My Result 🎯" : "Next →";
}

function showResult() {
  clearInterval(timerInterval);
  const elapsedSec = Math.max(1, Math.floor((Date.now() - quizStartTime) / 1000));

  const scores = { ai: 0, web: 0, data: 0, design: 0, cyber: 0 };
  answers.forEach((ans) => {
    if (ans && scores[ans.type] !== undefined) scores[ans.type] += 1;
  });

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topKey = sorted[0][0];
  const topCareer = careers[topKey];

  resultGreeting.textContent = `🎯 ${playerName.toUpperCase()}'S TOP CAREER MATCH`;
  resultIcon.textContent = topCareer.icon;
  resultTitle.textContent = topCareer.title;
  resultMeta.textContent = `Completed in ${formatTime(elapsedSec)} • 8 Random Questions from 100-Q Bank`;
  resultDesc.textContent = topCareer.description;

  // Breakdown bars
  scoreBreakdown.innerHTML = sorted
    .map(([key, val]) => {
      const percent = Math.round((val / activeQuestions.length) * 100);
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

  // Trigger Celebration Confetti
  launchConfetti();

  // Send result to Google Sheets if configured
  sendResultToGoogleSheet({
    name: playerName,
    topCareer: topCareer.title,
    timeTaken: formatTime(elapsedSec),
    breakdown: sorted.map(([k, v]) => `${k.toUpperCase()}:${Math.round((v / activeQuestions.length) * 100)}%`).join(", "),
    answersSummary: answers.map((a, i) => `Q${i + 1}: ${a.text}`).join(" | ")
  });
}

// ==================== SEND TO GOOGLE SHEETS ====================
function sendResultToGoogleSheet(payload) {
  if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL === "YOUR_GOOGLE_SCRIPT_URL") return;
  try {
    fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.warn("Sheet sync skipped:", e);
  }
}

// ==================== CONFETTI EFFECT ====================
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#38bdf8", "#818cf8", "#34d399", "#f472b6", "#facc15"];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 3 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 3,
    rot: Math.random() * Math.PI
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += 0.08;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 110) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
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
  if (currentIdx < activeQuestions.length - 1) {
    currentIdx++;
    renderQuestion();
  } else {
    showResult();
  }
});

retakeBtn.addEventListener("click", startQuiz);

copyResultBtn.addEventListener("click", () => {
  const text = `${playerName}'s CareerPulse AI Result: ${resultTitle.textContent}! Take the 100-question smart career quiz to find yours.`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.classList.remove("hidden");
      setTimeout(() => copyToast.classList.add("hidden"), 2500);
    });
  }
});

// Initialize career cards on page load
renderCareerPaths();
