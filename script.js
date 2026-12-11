// =========================================================================
// GOOGLE SHEETS LIVE RESULT SAVER (CONNECTED)
// =========================================================================
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwkfjKNs6M86q07QsdS14N776XqxYqeYzS8y9r8FuOMN1iEQWfgFeZ0uD2L1uMaurW2/exec";
const QUESTIONS_PER_ROUND = 10;
const MAX_REPEATS = 3;
const HISTORY_KEY = "cp_question_repeat_counts_v3";

// ==================== 1. DEPARTMENT-WISE GK BANKS ====================
const deptBanks = {
  "B.A. English": [
    {
      "q": "Who wrote the famous play 'Romeo and Juliet'?",
      "a": "William Shakespeare",
      "o": [
        "William Shakespeare",
        "Charles Dickens",
        "John Keats",
        "William Wordsworth"
      ]
    },
    {
      "q": "Which poet is known as the 'Bard of Avon'?",
      "a": "William Shakespeare",
      "o": [
        "William Shakespeare",
        "Robert Frost",
        "John Milton",
        "P. B. Shelley"
      ]
    },
    {
      "q": "Who won the Nobel Prize in Literature in 1913 for 'Gitanjali'?",
      "a": "Rabindranath Tagore",
      "o": [
        "Rabindranath Tagore",
        "R. K. Narayan",
        "Sarojini Naidu",
        "Bankim Chandra"
      ]
    },
    {
      "q": "What is the synonym of the word 'Happy'?",
      "a": "Joyful",
      "o": [
        "Joyful",
        "Angry",
        "Tired",
        "Silent"
      ]
    },
    {
      "q": "Who wrote the novel 'Pride and Prejudice'?",
      "a": "Jane Austen",
      "o": [
        "Jane Austen",
        "Emily Bronte",
        "George Orwell",
        "Mary Shelley"
      ]
    },
    {
      "q": "Which figure of speech compares two things using 'like' or 'as'?",
      "a": "Simile",
      "o": [
        "Simile",
        "Metaphor",
        "Irony",
        "Pun"
      ]
    },
    {
      "q": "Who is the author of 'Malgudi Days'?",
      "a": "R. K. Narayan",
      "o": [
        "R. K. Narayan",
        "Mulk Raj Anand",
        "Ruskin Bond",
        "Vikram Seth"
      ]
    },
    {
      "q": "What is the opposite (antonym) of 'Ancient'?",
      "a": "Modern",
      "o": [
        "Modern",
        "Old",
        "Historic",
        "Classic"
      ]
    },
    {
      "q": "How many lines are there in a standard sonnet?",
      "a": "14",
      "o": [
        "14",
        "10",
        "12",
        "16"
      ]
    },
    {
      "q": "Who wrote the famous poem 'Daffodils'?",
      "a": "William Wordsworth",
      "o": [
        "William Wordsworth",
        "John Keats",
        "T. S. Eliot",
        "W. B. Yeats"
      ]
    }
  ],
  "B.A. Bengali": [
    {
      "q": "Who is called the 'Rebel Poet' (Bidrohi Kobi) of Bengal?",
      "a": "Kazi Nazrul Islam",
      "o": [
        "Kazi Nazrul Islam",
        "Rabindranath Tagore",
        "Jibanananda Das",
        "Sukanta Bhattacharya"
      ]
    },
    {
      "q": "Who wrote the famous Bengali novel 'Pather Panchali'?",
      "a": "Bibhutibhushan Bandyopadhyay",
      "o": [
        "Bibhutibhushan Bandyopadhyay",
        "Sarat Chandra",
        "Bankim Chandra",
        "Sunil Gangopadhyay"
      ]
    },
    {
      "q": "Who created the famous detective character 'Feluda'?",
      "a": "Satyajit Ray",
      "o": [
        "Satyajit Ray",
        "Sharadindu Bandyopadhyay",
        "Hemendra Kumar Roy",
        "Shirshendu Mukhopadhyay"
      ]
    },
    {
      "q": "Who created the Bengali detective 'Byomkesh Bakshi'?",
      "a": "Sharadindu Bandyopadhyay",
      "o": [
        "Sharadindu Bandyopadhyay",
        "Satyajit Ray",
        "Sarat Chandra",
        "Nihar Ranjan Gupta"
      ]
    },
    {
      "q": "Who wrote 'Devdas' and 'Srikanta'?",
      "a": "Sarat Chandra Chattopadhyay",
      "o": [
        "Sarat Chandra Chattopadhyay",
        "Bankim Chandra",
        "Rabindranath Tagore",
        "Tarashankar"
      ]
    },
    {
      "q": "Who wrote the Bengali primer 'Borno Porichoy'?",
      "a": "Ishwar Chandra Vidyasagar",
      "o": [
        "Ishwar Chandra Vidyasagar",
        "Raja Ram Mohan Roy",
        "Michael Madhusudan Dutt",
        "Rabindranath Tagore"
      ]
    },
    {
      "q": "Which poet wrote 'Banalata Sen'?",
      "a": "Jibanananda Das",
      "o": [
        "Jibanananda Das",
        "Kazi Nazrul Islam",
        "Sukumar Ray",
        "Shakti Chattopadhyay"
      ]
    },
    {
      "q": "Who wrote the humorous book 'Abol Tabol'?",
      "a": "Sukumar Ray",
      "o": [
        "Sukumar Ray",
        "Upendrakishore Ray",
        "Satyajit Ray",
        "Abanindranath Tagore"
      ]
    },
    {
      "q": "Which epic poem was written by Michael Madhusudan Dutt?",
      "a": "Meghnad Badh Kavya",
      "o": [
        "Meghnad Badh Kavya",
        "Gitanjali",
        "Anandamath",
        "Chandalika"
      ]
    },
    {
      "q": "International Mother Language Day is celebrated on which date?",
      "a": "21 February",
      "o": [
        "21 February",
        "15 August",
        "26 January",
        "23 January"
      ]
    }
  ],
  "B.A. History": [
    {
      "q": "In which year was the Battle of Plassey fought in Bengal?",
      "a": "1757",
      "o": [
        "1757",
        "1764",
        "1857",
        "1905"
      ]
    },
    {
      "q": "Who was the last independent Nawab of Bengal?",
      "a": "Siraj-ud-Daulah",
      "o": [
        "Siraj-ud-Daulah",
        "Mir Jafar",
        "Murshid Quli Khan",
        "Alivardi Khan"
      ]
    },
    {
      "q": "In which year did the Partition of Bengal (Bangabhanga) take place?",
      "a": "1905",
      "o": [
        "1905",
        "1911",
        "1947",
        "1885"
      ]
    },
    {
      "q": "Who founded the Indian National Army (Azad Hind Fauj)?",
      "a": "Subhas Chandra Bose",
      "o": [
        "Subhas Chandra Bose",
        "Bhagat Singh",
        "Mahatma Gandhi",
        "Lala Lajpat Rai"
      ]
    },
    {
      "q": "Where was the capital of India before it moved to Delhi in 1911?",
      "a": "Calcutta (Kolkata)",
      "o": [
        "Calcutta (Kolkata)",
        "Bombay",
        "Madras",
        "Agra"
      ]
    },
    {
      "q": "Who was known as the 'Father of Indian Renaissance'?",
      "a": "Raja Ram Mohan Roy",
      "o": [
        "Raja Ram Mohan Roy",
        "Swami Vivekananda",
        "Vidyasagar",
        "Dayananda Saraswati"
      ]
    },
    {
      "q": "In which year did India get independence?",
      "a": "1947",
      "o": [
        "1947",
        "1950",
        "1942",
        "1930"
      ]
    },
    {
      "q": "Which dynasty built the famous terracotta temples of Bishnupur?",
      "a": "Malla Dynasty",
      "o": [
        "Malla Dynasty",
        "Pala Dynasty",
        "Sena Dynasty",
        "Gupta Dynasty"
      ]
    },
    {
      "q": "Who founded the Pala Empire in Bengal?",
      "a": "Gopala",
      "o": [
        "Gopala",
        "Dharmapala",
        "Devapala",
        "Shashanka"
      ]
    },
    {
      "q": "Who led the Chittagong Armoury Raid in 1930?",
      "a": "Masterda Surya Sen",
      "o": [
        "Masterda Surya Sen",
        "Khudiram Bose",
        "Bagha Jatin",
        "Rash Behari Bose"
      ]
    }
  ],
  "B.A. Political Science": [
    {
      "q": "Who is known as the Father of the Indian Constitution?",
      "a": "Dr. B. R. Ambedkar",
      "o": [
        "Dr. B. R. Ambedkar",
        "Dr. Rajendra Prasad",
        "Jawaharlal Nehru",
        "Sardar Patel"
      ]
    },
    {
      "q": "How many Lok Sabha seats does West Bengal have?",
      "a": "42",
      "o": [
        "42",
        "36",
        "48",
        "28"
      ]
    },
    {
      "q": "What is the minimum age to vote in India?",
      "a": "18 years",
      "o": [
        "18 years",
        "21 years",
        "16 years",
        "25 years"
      ]
    },
    {
      "q": "Who is the constitutional head of an Indian state?",
      "a": "Governor",
      "o": [
        "Governor",
        "Chief Minister",
        "Mayor",
        "Speaker"
      ]
    },
    {
      "q": "When did the Constitution of India come into effect?",
      "a": "26 January 1950",
      "o": [
        "26 January 1950",
        "15 August 1947",
        "26 November 1949",
        "2 October 1950"
      ]
    },
    {
      "q": "Which house of the Indian Parliament is called the Upper House?",
      "a": "Rajya Sabha",
      "o": [
        "Rajya Sabha",
        "Lok Sabha",
        "Vidhan Sabha",
        "Gram Sabha"
      ]
    },
    {
      "q": "How many seats are there in the West Bengal Legislative Assembly (Bidhan Sabha)?",
      "a": "294",
      "o": [
        "294",
        "250",
        "310",
        "180"
      ]
    },
    {
      "q": "Where is the headquarters of the United Nations (UN)?",
      "a": "New York",
      "o": [
        "New York",
        "Geneva",
        "London",
        "Paris"
      ]
    },
    {
      "q": "Which Article of the Indian Constitution guarantees Right to Equality?",
      "a": "Article 14",
      "o": [
        "Article 14",
        "Article 21",
        "Article 32",
        "Article 370"
      ]
    },
    {
      "q": "Who appoints the Chief Justice of India?",
      "a": "President of India",
      "o": [
        "President of India",
        "Prime Minister",
        "Parliament",
        "Governor"
      ]
    }
  ],
  "B.A. Geography": [
    {
      "q": "Which is the highest mountain peak in West Bengal?",
      "a": "Sandakphu",
      "o": [
        "Sandakphu",
        "Tiger Hill",
        "Falut",
        "Susunia"
      ]
    },
    {
      "q": "Which river is known as the 'Sorrow of Bengal'?",
      "a": "Damodar",
      "o": [
        "Damodar",
        "Teesta",
        "Hooghly",
        "Atreyee"
      ]
    },
    {
      "q": "Which is the largest mangrove forest in the world?",
      "a": "Sundarbans",
      "o": [
        "Sundarbans",
        "Amazon",
        "Pichavaram",
        "Bhitarkanika"
      ]
    },
    {
      "q": "Which line passes through West Bengal (Nadia, Purulia, Bankura)?",
      "a": "Tropic of Cancer",
      "o": [
        "Tropic of Cancer",
        "Equator",
        "Tropic of Capricorn",
        "Prime Meridian"
      ]
    },
    {
      "q": "Which is the longest river in India?",
      "a": "Ganga",
      "o": [
        "Ganga",
        "Yamuna",
        "Godavari",
        "Narmada"
      ]
    },
    {
      "q": "Which district of West Bengal is the largest by area?",
      "a": "South 24 Parganas",
      "o": [
        "South 24 Parganas",
        "Kolkata",
        "Howrah",
        "Malda"
      ]
    },
    {
      "q": "Which ocean is the largest on Earth?",
      "a": "Pacific Ocean",
      "o": [
        "Pacific Ocean",
        "Indian Ocean",
        "Atlantic Ocean",
        "Arctic Ocean"
      ]
    },
    {
      "q": "Which plateau region covers Purulia and Bankura?",
      "a": "Chota Nagpur Plateau",
      "o": [
        "Chota Nagpur Plateau",
        "Deccan Plateau",
        "Malwa Plateau",
        "Tibetan Plateau"
      ]
    },
    {
      "q": "Which river flows through Balurghat in Dakshin Dinajpur?",
      "a": "Atreyee",
      "o": [
        "Atreyee",
        "Damodar",
        "Subarnarekha",
        "Rupnarayan"
      ]
    },
    {
      "q": "Which country borders West Bengal to the east?",
      "a": "Bangladesh",
      "o": [
        "Bangladesh",
        "Nepal",
        "Bhutan",
        "China"
      ]
    }
  ],
  "B.Sc. Science": [
    {
      "q": "What is the chemical formula of water?",
      "a": "H2O",
      "o": [
        "H2O",
        "CO2",
        "O2",
        "NaCl"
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
      "q": "Which gas do plants absorb during photosynthesis?",
      "a": "Carbon Dioxide",
      "o": [
        "Carbon Dioxide",
        "Oxygen",
        "Nitrogen",
        "Hydrogen"
      ]
    },
    {
      "q": "What is the powerhouse of the cell?",
      "a": "Mitochondria",
      "o": [
        "Mitochondria",
        "Nucleus",
        "Ribosome",
        "Chloroplast"
      ]
    },
    {
      "q": "Which Bengali scientist proved that plants have life?",
      "a": "Jagadish Chandra Bose",
      "o": [
        "Jagadish Chandra Bose",
        "C. V. Raman",
        "Homi Bhabha",
        "A. P. J. Abdul Kalam"
      ]
    },
    {
      "q": "What is the SI unit of electric current?",
      "a": "Ampere",
      "o": [
        "Ampere",
        "Volt",
        "Watt",
        "Ohm"
      ]
    },
    {
      "q": "How many bones are there in an adult human body?",
      "a": "206",
      "o": [
        "206",
        "198",
        "212",
        "250"
      ]
    },
    {
      "q": "Which vitamin do we get from sunlight?",
      "a": "Vitamin D",
      "o": [
        "Vitamin D",
        "Vitamin C",
        "Vitamin A",
        "Vitamin B12"
      ]
    },
    {
      "q": "What is the boiling point of water at sea level?",
      "a": "100\u00b0C",
      "o": [
        "100\u00b0C",
        "90\u00b0C",
        "80\u00b0C",
        "120\u00b0C"
      ]
    },
    {
      "q": "Which blood group is known as the universal donor?",
      "a": "O Negative",
      "o": [
        "O Negative",
        "AB Positive",
        "A Positive",
        "B Negative"
      ]
    }
  ],
  "B.Sc. Computer Science": [
    {
      "q": "What does 'HTML' stand for?",
      "a": "HyperText Markup Language",
      "o": [
        "HyperText Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlink Text Mode Language"
      ]
    },
    {
      "q": "What does 'CPU' stand for in a computer?",
      "a": "Central Processing Unit",
      "o": [
        "Central Processing Unit",
        "Central Power Unit",
        "Computer Personal Unit",
        "Core Program Utility"
      ]
    },
    {
      "q": "Which language is mainly used to style web pages?",
      "a": "CSS",
      "o": [
        "CSS",
        "SQL",
        "Python",
        "C++"
      ]
    },
    {
      "q": "What does 'URL' stand for?",
      "a": "Uniform Resource Locator",
      "o": [
        "Uniform Resource Locator",
        "Universal Reference Link",
        "User Routing Line",
        "Unified Resource List"
      ]
    },
    {
      "q": "Which data structure works on LIFO (Last In, First Out)?",
      "a": "Stack",
      "o": [
        "Stack",
        "Queue",
        "Array",
        "Linked List"
      ]
    },
    {
      "q": "How many bits make 1 Byte?",
      "a": "8 bits",
      "o": [
        "8 bits",
        "4 bits",
        "16 bits",
        "32 bits"
      ]
    },
    {
      "q": "What does 'AI' stand for?",
      "a": "Artificial Intelligence",
      "o": [
        "Artificial Intelligence",
        "Automated Internet",
        "Advanced Interface",
        "Analog Input"
      ]
    },
    {
      "q": "Which protocol makes a website connection secure?",
      "a": "HTTPS",
      "o": [
        "HTTPS",
        "HTTP",
        "FTP",
        "SMTP"
      ]
    },
    {
      "q": "Which company created the Android operating system (now owns it)?",
      "a": "Google",
      "o": [
        "Google",
        "Apple",
        "Microsoft",
        "Meta"
      ]
    },
    {
      "q": "What is GitHub mainly used for?",
      "a": "Storing and sharing code",
      "o": [
        "Storing and sharing code",
        "Editing photos",
        "Playing music",
        "Sending SMS"
      ]
    }
  ],
  "B.Com. Commerce": [
    {
      "q": "Which bank is the Central Bank of India?",
      "a": "Reserve Bank of India (RBI)",
      "o": [
        "Reserve Bank of India (RBI)",
        "State Bank of India",
        "HDFC Bank",
        "ICICI Bank"
      ]
    },
    {
      "q": "What does 'GST' stand for in India?",
      "a": "Goods and Services Tax",
      "o": [
        "Goods and Services Tax",
        "General Sales Tax",
        "Government Service Tariff",
        "Gross State Tax"
      ]
    },
    {
      "q": "What does 'ATM' stand for?",
      "a": "Automated Teller Machine",
      "o": [
        "Automated Teller Machine",
        "Any Time Money",
        "Auto Transfer Mode",
        "Account Transaction Machine"
      ]
    },
    {
      "q": "In accounting, Assets = Liabilities + ?",
      "a": "Capital (Equity)",
      "o": [
        "Capital (Equity)",
        "Profit",
        "Loss",
        "Tax"
      ]
    },
    {
      "q": "What is the currency of Japan?",
      "a": "Yen",
      "o": [
        "Yen",
        "Won",
        "Yuan",
        "Dollar"
      ]
    },
    {
      "q": "What does 'UPI' stand for in Indian digital payments?",
      "a": "Unified Payments Interface",
      "o": [
        "Unified Payments Interface",
        "Universal Pay India",
        "United Payment Index",
        "User Payment ID"
      ]
    },
    {
      "q": "Where is the headquarters of the Reserve Bank of India (RBI)?",
      "a": "Mumbai",
      "o": [
        "Mumbai",
        "New Delhi",
        "Kolkata",
        "Chennai"
      ]
    },
    {
      "q": "What does 'PAN' stand for in PAN Card?",
      "a": "Permanent Account Number",
      "o": [
        "Permanent Account Number",
        "Personal Account Name",
        "Public Access Number",
        "Primary Asset Number"
      ]
    },
    {
      "q": "Which financial year period is followed in India?",
      "a": "1 April to 31 March",
      "o": [
        "1 April to 31 March",
        "1 Jan to 31 Dec",
        "1 July to 30 June",
        "1 Oct to 30 Sept"
      ]
    },
    {
      "q": "What does 'GDP' stand for?",
      "a": "Gross Domestic Product",
      "o": [
        "Gross Domestic Product",
        "Global Development Plan",
        "General Data Process",
        "Gross Demand Price"
      ]
    }
  ],
  "General / Other": [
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
      "q": "Which animal is the state animal of West Bengal?",
      "a": "Fishing Cat",
      "o": [
        "Fishing Cat",
        "Bengal Tiger",
        "Elephant",
        "Deer"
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
      "q": "Which city is known as the 'City of Joy'?",
      "a": "Kolkata",
      "o": [
        "Kolkata",
        "Asansol",
        "Siliguri",
        "Bardhaman"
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
      "q": "Which organ pumps blood in the human body?",
      "a": "Heart",
      "o": [
        "Heart",
        "Lungs",
        "Brain",
        "Liver"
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
      "q": "In which year did the Kolkata Metro start?",
      "a": "1984",
      "o": [
        "1984",
        "1995",
        "2002",
        "1975"
      ]
    }
  ]
};

// ==================== 2. SHARED WB & INDIA DATASETS (10K+ DYNAMIC ENGINE) ====================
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
  ["Uttar Pradesh", "Lucknow"], ["Madhya Pradesh", "Bhopal"], ["Punjab", "Chandigarh"]
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickWrong(pool, correct, count = 3) {
  return shuffle(pool.filter((x) => x !== correct)).slice(0, count);
}

// ==================== ANTI-REPEAT MEMORY (MAX 3 REPEATS) ====================
function getRepeatCounts() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "{}");
  } catch (e) {
    return {};
  }
}

function recordShownQuestions(questions) {
  try {
    const counts = getRepeatCounts();
    questions.forEach((item) => {
      counts[item.q] = (counts[item.q] || 0) + 1;
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(counts));
  } catch (e) {}
}

// Dynamic generators for 10,000+ fresh questions
function generateDynamicQuestion(dept) {
  const mode = Math.floor(Math.random() * 4);
  if (mode === 0) {
    const [dist, hq] = wbDistrictHQ[Math.floor(Math.random() * wbDistrictHQ.length)];
    return {
      cat: "West Bengal GK",
      q: `What is the district headquarters of ${dist} in West Bengal?`,
      a: hq,
      o: shuffle([hq, ...pickWrong(wbDistrictHQ.map((x) => x[1]), hq)])
    };
  }
  if (mode === 1) {
    const [st, cap] = indianStates[Math.floor(Math.random() * indianStates.length)];
    return {
      cat: "India GK",
      q: `Which city is the capital of ${st}?`,
      a: cap,
      o: shuffle([cap, ...pickWrong(indianStates.map((x) => x[1]), cap)])
    };
  }
  if (mode === 2) {
    const a = 15 + Math.floor(Math.random() * 80);
    const b = 6 + Math.floor(Math.random() * 40);
    const isAdd = Math.random() > 0.45;
    const ans = isAdd ? a + b : a - b;
    return {
      cat: `${dept} • Logic`,
      q: isAdd ? `Quick Math: What is ${a} + ${b}?` : `Quick Math: What is ${a} - ${b}?`,
      a: String(ans),
      o: shuffle([String(ans), String(ans + 2), String(ans - 3), String(ans + 5)])
    };
  }
  const base = (2 + Math.floor(Math.random() * 18)) * 10;
  const pct = [10, 20, 25, 50][Math.floor(Math.random() * 4)];
  const ans = (base * pct) / 100;
  return {
    cat: `${dept} • Logic`,
    q: `What is ${pct}% of ${base}?`,
    a: String(ans),
    o: shuffle([String(ans), String(ans + 5), String(Math.max(1, ans - 5)), String(ans + 10)])
  };
}

function buildFreshRound(dept) {
  const counts = getRepeatCounts();
  const bank = deptBanks[dept] || deptBanks["General / Other"];
  const picked = [];
  const usedQ = new Set();

  // Prioritize department questions shown < MAX_REPEATS (3), sorted by least-shown first
  const eligibleDept = shuffle(bank)
    .filter((item) => (counts[item.q] || 0) < MAX_REPEATS)
    .sort((a, b) => (counts[a.q] || 0) - (counts[b.q] || 0));

  for (let i = 0; i < 6 && i < eligibleDept.length; i++) {
    const item = eligibleDept[i];
    usedQ.add(item.q);
    picked.push({ cat: dept, q: item.q, a: item.a, o: shuffle(item.o) });
  }

  // Fill remaining slots with fresh dynamic 10K+ questions (also respecting < MAX_REPEATS)
  let safety = 0;
  while (picked.length < QUESTIONS_PER_ROUND && safety < 80) {
    safety++;
    const dq = generateDynamicQuestion(dept);
    if (!usedQ.has(dq.q) && (counts[dq.q] || 0) < MAX_REPEATS) {
      usedQ.add(dq.q);
      picked.push(dq);
    }
  }

  recordShownQuestions(picked);
  return shuffle(picked);
}

// ==================== STUDENT PROFILE (ONLY DEPARTMENT EDITABLE) ====================
let studentProfile = { name: "Guest", age: "-", gender: "-", semester: "-", department: "General / Other" };
try {
  const saved = sessionStorage.getItem("cp_student_profile");
  if (saved) studentProfile = JSON.parse(saved);
} catch (e) {}

const studentBadgeInfo = document.getElementById("studentBadgeInfo");
const deptSwitcher = document.getElementById("deptSwitcher");

function updateBadgeUI() {
  if (studentBadgeInfo) {
    studentBadgeInfo.innerHTML =
      `<strong>👤 ${studentProfile.name}</strong> (${studentProfile.age} yrs, ${studentProfile.gender})<br>` +
      `<span style="color:#94a3b8;">🎓 ${studentProfile.semester} • ${studentProfile.department}</span>`;
  }
}

if (deptSwitcher) {
  deptSwitcher.value = studentProfile.department;
  deptSwitcher.addEventListener("change", () => {
    studentProfile.department = deptSwitcher.value;
    try {
      sessionStorage.setItem("cp_student_profile", JSON.stringify(studentProfile));
    } catch (e) {}
    updateBadgeUI();
  });
}
updateBadgeUI();

// ==================== QUIZ STATE & ELEMENTS ====================
let activeQuestions = [];
let currentIdx = 0;
let score = 0;
let userLog = [];
let quizStartTime = 0;
let timerInterval = null;

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const adClose = document.getElementById("adClose");
const adSection = document.getElementById("advertisement");

const quizStart = document.getElementById("quizStart");
const quizActive = document.getElementById("quizActive");
const quizResult = document.getElementById("quizResult");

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

function startQuiz() {
  activeQuestions = buildFreshRound(studentProfile.department);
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
  let msg = "Nice try! Play another round to discover more fresh questions.";
  if (percent >= 80) {
    badge = "GK Champion";
    icon = "🏆";
    msg = "Awesome! Your department & West Bengal knowledge is super sharp.";
  } else if (percent >= 50) {
    badge = "Smart Learner";
    icon = "🌟";
    msg = "Good job! You know your basics well. Try another round to score even higher.";
  }

  resultGreeting.textContent = `🎯 ${studentProfile.name.toUpperCase()} (${studentProfile.department}) • ${badge.toUpperCase()}`;
  resultIcon.textContent = icon;
  resultTitle.textContent = `${score} / ${activeQuestions.length} (${percent}%)`;
  resultMeta.textContent = `Completed in ${formatTime(elapsed)} • ${studentProfile.semester} • Anti-Repeat Active`;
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

  try {
    fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `${studentProfile.name} | Age:${studentProfile.age} | ${studentProfile.gender} | ${studentProfile.semester} | ${studentProfile.department}`,
        topCareer: `${score}/${activeQuestions.length} (${percent}%) - ${badge}`,
        timeTaken: formatTime(elapsed),
        breakdown: `Correct: ${score}, Wrong: ${activeQuestions.length - score}`,
        answersSummary: userLog.map((r, i) => `Q${i + 1}:${r.ok ? "OK" : "X"}(${r.chosen})`).join(" | ")
      })
    });
  } catch (e) {}
}

startQuizBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", () => {
  if (currentIdx < activeQuestions.length - 1) { currentIdx++; renderQuestion(); }
  else showResult();
});
retakeBtn.addEventListener("click", startQuiz);
copyResultBtn.addEventListener("click", () => {
  const text = `${studentProfile.name} (${studentProfile.department}) scored ${score}/${activeQuestions.length} on CareerPulse AI GK Quiz!`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.classList.remove("hidden");
      setTimeout(() => copyToast.classList.add("hidden"), 2500);
    });
  }
});
