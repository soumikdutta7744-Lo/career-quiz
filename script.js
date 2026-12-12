// =========================================================================
// GOOGLE SHEETS LIVE RESULT & FEEDBACK SAVER (CONNECTED)
// =========================================================================
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwkfjKNs6M86q07QsdS14N776XqxYqeYzS8y9r8FuOMN1iEQWfgFeZ0uD2L1uMaurW2/exec";
const QUESTIONS_PER_ROUND = 10;
const MAX_REPEATS = 3;
const HISTORY_KEY = "cp_question_repeat_counts_v4";

const deptBanks = {
  "Bengali": [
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
      "q": "Who wrote 'Borno Porichoy'?",
      "a": "Ishwar Chandra Vidyasagar",
      "o": [
        "Ishwar Chandra Vidyasagar",
        "Raja Ram Mohan Roy",
        "Michael Madhusudan Dutt",
        "Rabindranath Tagore"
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
    }
  ],
  "English": [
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
      "q": "Who is the author of 'Malgudi Days'?",
      "a": "R. K. Narayan",
      "o": [
        "R. K. Narayan",
        "Mulk Raj Anand",
        "Ruskin Bond",
        "Vikram Seth"
      ]
    }
  ],
  "Sanskrit": [
    {
      "q": "Who is the author of the Sanskrit epic 'Ramayana'?",
      "a": "Valmiki",
      "o": [
        "Valmiki",
        "Ved Vyasa",
        "Kalidasa",
        "Panini"
      ]
    },
    {
      "q": "Who wrote the famous Sanskrit play 'Abhijnanashakuntalam'?",
      "a": "Kalidasa",
      "o": [
        "Kalidasa",
        "Bhasa",
        "Banabhatta",
        "Chanakya"
      ]
    },
    {
      "q": "Who wrote the ancient Sanskrit grammar book 'Ashtadhyayi'?",
      "a": "Panini",
      "o": [
        "Panini",
        "Patanjali",
        "Kalidasa",
        "Valmiki"
      ]
    },
    {
      "q": "How many Vedas are there in ancient Indian literature?",
      "a": "4",
      "o": [
        "4",
        "3",
        "5",
        "6"
      ]
    },
    {
      "q": "Which is the oldest Veda?",
      "a": "Rigveda",
      "o": [
        "Rigveda",
        "Samaveda",
        "Yajurveda",
        "Atharvaveda"
      ]
    },
    {
      "q": "Who wrote 'Panchatantra' stories in Sanskrit?",
      "a": "Vishnu Sharma",
      "o": [
        "Vishnu Sharma",
        "Kalidasa",
        "Ved Vyasa",
        "Tulsidas"
      ]
    }
  ],
  "Political Science": [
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
      "q": "How many seats are there in the West Bengal Bidhan Sabha?",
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
    }
  ],
  "Philosophy": [
    {
      "q": "Who is famous for the quote 'I think, therefore I am'?",
      "a": "Rene Descartes",
      "o": [
        "Rene Descartes",
        "Socrates",
        "Plato",
        "Aristotle"
      ]
    },
    {
      "q": "Who was the teacher of Plato in ancient Greece?",
      "a": "Socrates",
      "o": [
        "Socrates",
        "Aristotle",
        "Kant",
        "Locke"
      ]
    },
    {
      "q": "Who founded the Yoga school of Indian philosophy?",
      "a": "Patanjali",
      "o": [
        "Patanjali",
        "Kapila",
        "Gautama",
        "Kanada"
      ]
    },
    {
      "q": "Which branch of philosophy studies right and wrong?",
      "a": "Ethics",
      "o": [
        "Ethics",
        "Logic",
        "Aesthetics",
        "Physics"
      ]
    },
    {
      "q": "Who was the famous Bengali philosopher who spoke at Chicago in 1893?",
      "a": "Swami Vivekananda",
      "o": [
        "Swami Vivekananda",
        "Raja Ram Mohan Roy",
        "Sri Aurobindo",
        "Vidyasagar"
      ]
    },
    {
      "q": "What is the study of correct reasoning called in philosophy?",
      "a": "Logic",
      "o": [
        "Logic",
        "Ethics",
        "History",
        "Botany"
      ]
    }
  ],
  "Economics": [
    {
      "q": "Who is known as the 'Father of Economics'?",
      "a": "Adam Smith",
      "o": [
        "Adam Smith",
        "Karl Marx",
        "Amartya Sen",
        "Keynes"
      ]
    },
    {
      "q": "Which Bengali economist won the Nobel Prize in Economics in 1998?",
      "a": "Amartya Sen",
      "o": [
        "Amartya Sen",
        "Abhijit Banerjee",
        "Raghuram Rajan",
        "Manmohan Singh"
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
    },
    {
      "q": "Which institution is the Central Bank of India?",
      "a": "Reserve Bank of India (RBI)",
      "o": [
        "Reserve Bank of India (RBI)",
        "SBI",
        "NABARD",
        "SEBI"
      ]
    },
    {
      "q": "What is a general rise in the prices of goods called?",
      "a": "Inflation",
      "o": [
        "Inflation",
        "Deflation",
        "Export",
        "Subsidy"
      ]
    },
    {
      "q": "Which sector includes farming and fishing?",
      "a": "Primary Sector",
      "o": [
        "Primary Sector",
        "Secondary Sector",
        "Tertiary Sector",
        "IT Sector"
      ]
    }
  ],
  "Botany": [
    {
      "q": "Which pigment gives leaves their green color?",
      "a": "Chlorophyll",
      "o": [
        "Chlorophyll",
        "Hemoglobin",
        "Melanin",
        "Carotene"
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
      "q": "Which part of the plant absorbs water from the soil?",
      "a": "Roots",
      "o": [
        "Roots",
        "Leaves",
        "Flowers",
        "Petals"
      ]
    },
    {
      "q": "Where is the Great Banyan Tree located in West Bengal?",
      "a": "Howrah (Botanical Garden)",
      "o": [
        "Howrah (Botanical Garden)",
        "Darjeeling",
        "Malda",
        "Bankura"
      ]
    },
    {
      "q": "Which Bengali scientist proved that plants have life?",
      "a": "Jagadish Chandra Bose",
      "o": [
        "Jagadish Chandra Bose",
        "Satyendra Nath Bose",
        "C. V. Raman",
        "Meghnad Saha"
      ]
    },
    {
      "q": "Which tissue carries water upward in plants?",
      "a": "Xylem",
      "o": [
        "Xylem",
        "Phloem",
        "Stomata",
        "Cortex"
      ]
    }
  ],
  "Physics": [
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
      "q": "Who discovered the law of gravity?",
      "a": "Isaac Newton",
      "o": [
        "Isaac Newton",
        "Albert Einstein",
        "Galileo",
        "Nikola Tesla"
      ]
    },
    {
      "q": "What is the SI unit of Force?",
      "a": "Newton",
      "o": [
        "Newton",
        "Joule",
        "Pascal",
        "Hertz"
      ]
    },
    {
      "q": "Which instrument measures electric current?",
      "a": "Ammeter",
      "o": [
        "Ammeter",
        "Thermometer",
        "Barometer",
        "Speedometer"
      ]
    },
    {
      "q": "What is the speed of light in vacuum (approx)?",
      "a": "3 x 10^8 m/s",
      "o": [
        "3 x 10^8 m/s",
        "3 x 10^5 m/s",
        "300 m/s",
        "1500 m/s"
      ]
    },
    {
      "q": "Which Bengali physicist gave the Bose-Einstein statistics?",
      "a": "Satyendra Nath Bose",
      "o": [
        "Satyendra Nath Bose",
        "C. V. Raman",
        "Homi Bhabha",
        "Vikram Sarabhai"
      ]
    }
  ],
  "Chemistry": [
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
      "q": "What is the chemical symbol for Gold?",
      "a": "Au",
      "o": [
        "Au",
        "Ag",
        "Fe",
        "Cu"
      ]
    },
    {
      "q": "What is the pH value of pure water?",
      "a": "7",
      "o": [
        "7",
        "1",
        "14",
        "5"
      ]
    },
    {
      "q": "Which gas is most abundant in Earth's atmosphere?",
      "a": "Nitrogen",
      "o": [
        "Nitrogen",
        "Oxygen",
        "Carbon Dioxide",
        "Argon"
      ]
    },
    {
      "q": "What is the chemical name of common table salt?",
      "a": "Sodium Chloride",
      "o": [
        "Sodium Chloride",
        "Calcium Carbonate",
        "Potassium Nitrate",
        "Sodium Oxide"
      ]
    },
    {
      "q": "Who is known as the Father of Indian Chemistry (from Bengal)?",
      "a": "Acharya Prafulla Chandra Ray",
      "o": [
        "Acharya Prafulla Chandra Ray",
        "J. C. Bose",
        "S. N. Bose",
        "Meghnad Saha"
      ]
    }
  ],
  "Journalism & Mass Communication": [
    {
      "q": "Which was the first newspaper published in India (from Kolkata in 1780)?",
      "a": "Hicky's Bengal Gazette",
      "o": [
        "Hicky's Bengal Gazette",
        "The Times of India",
        "The Hindu",
        "Anandabazar Patrika"
      ]
    },
    {
      "q": "What is the 'Fourth Pillar of Democracy'?",
      "a": "Media / Press",
      "o": [
        "Media / Press",
        "Police",
        "Banks",
        "Railways"
      ]
    },
    {
      "q": "When is World Press Freedom Day celebrated?",
      "a": "3 May",
      "o": [
        "3 May",
        "15 August",
        "10 December",
        "5 June"
      ]
    },
    {
      "q": "What does 'TRP' stand for in Television media?",
      "a": "Television Rating Point",
      "o": [
        "Television Rating Point",
        "Total Radio Power",
        "Telecast Relay Program",
        "TV Report Page"
      ]
    },
    {
      "q": "What is the main news agency of India?",
      "a": "Press Trust of India (PTI)",
      "o": [
        "Press Trust of India (PTI)",
        "BBC",
        "CNN",
        "Reuters"
      ]
    },
    {
      "q": "What is a short, catchy title at the top of a news story called?",
      "a": "Headline",
      "o": [
        "Headline",
        "Byline",
        "Footnote",
        "Index"
      ]
    }
  ],
  "History": [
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
      "q": "In which year did the Partition of Bengal take place?",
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
      "q": "Where was the capital of India before 1911?",
      "a": "Calcutta (Kolkata)",
      "o": [
        "Calcutta (Kolkata)",
        "Bombay",
        "Madras",
        "Agra"
      ]
    },
    {
      "q": "Who is known as the 'Father of Indian Renaissance'?",
      "a": "Raja Ram Mohan Roy",
      "o": [
        "Raja Ram Mohan Roy",
        "Swami Vivekananda",
        "Vidyasagar",
        "Dayananda Saraswati"
      ]
    }
  ],
  "Education": [
    {
      "q": "On whose birthday is Teachers' Day celebrated in India (5 September)?",
      "a": "Dr. Sarvepalli Radhakrishnan",
      "o": [
        "Dr. Sarvepalli Radhakrishnan",
        "Dr. A. P. J. Abdul Kalam",
        "Rabindranath Tagore",
        "Swami Vivekananda"
      ]
    },
    {
      "q": "Who founded Visva-Bharati University at Shantiniketan?",
      "a": "Rabindranath Tagore",
      "o": [
        "Rabindranath Tagore",
        "Vidyasagar",
        "Raja Ram Mohan Roy",
        "Ashutosh Mukherjee"
      ]
    },
    {
      "q": "What does 'NEP 2020' stand for in Indian education?",
      "a": "National Education Policy",
      "o": [
        "National Education Policy",
        "New Exam Pattern",
        "National Entry Plan",
        "New Education Portal"
      ]
    },
    {
      "q": "What does 'UGC' stand for?",
      "a": "University Grants Commission",
      "o": [
        "University Grants Commission",
        "United Graduate Council",
        "Universal Grading Center",
        "Union General College"
      ]
    },
    {
      "q": "Which is the oldest university in West Bengal (founded in 1857)?",
      "a": "University of Calcutta",
      "o": [
        "University of Calcutta",
        "Jadavpur University",
        "Burdwan University",
        "Gour Banga University"
      ]
    },
    {
      "q": "National Education Day (11 November) honors which leader?",
      "a": "Maulana Abul Kalam Azad",
      "o": [
        "Maulana Abul Kalam Azad",
        "Jawaharlal Nehru",
        "Dr. B. R. Ambedkar",
        "Mahatma Gandhi"
      ]
    }
  ],
  "Geography": [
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
      "q": "Which is the largest district of West Bengal by area?",
      "a": "South 24 Parganas",
      "o": [
        "South 24 Parganas",
        "Kolkata",
        "Howrah",
        "Malda"
      ]
    }
  ],
  "Zoology": [
    {
      "q": "What is the powerhouse of an animal cell?",
      "a": "Mitochondria",
      "o": [
        "Mitochondria",
        "Nucleus",
        "Ribosome",
        "Vacuole"
      ]
    },
    {
      "q": "How many chambers does a human heart have?",
      "a": "4",
      "o": [
        "4",
        "2",
        "3",
        "5"
      ]
    },
    {
      "q": "What is the state animal of West Bengal?",
      "a": "Fishing Cat",
      "o": [
        "Fishing Cat",
        "Royal Bengal Tiger",
        "Indian Elephant",
        "Spotted Deer"
      ]
    },
    {
      "q": "Which is the largest mammal on Earth?",
      "a": "Blue Whale",
      "o": [
        "Blue Whale",
        "African Elephant",
        "Giraffe",
        "Hippopotamus"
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
      "q": "Which blood cells help fight infections in our body?",
      "a": "White Blood Cells (WBC)",
      "o": [
        "White Blood Cells (WBC)",
        "Red Blood Cells",
        "Platelets",
        "Plasma"
      ]
    }
  ],
  "Computer Science": [
    {
      "q": "What does 'HTML' stand for?",
      "a": "HyperText Markup Language",
      "o": [
        "HyperText Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlink Text Mode"
      ]
    },
    {
      "q": "What does 'CPU' stand for?",
      "a": "Central Processing Unit",
      "o": [
        "Central Processing Unit",
        "Central Power Unit",
        "Computer Personal Unit",
        "Core Program Utility"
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
    }
  ],
  "Mathematics": [
    {
      "q": "What is the value of Pi (\u03c0) up to two decimal places?",
      "a": "3.14",
      "o": [
        "3.14",
        "3.41",
        "2.14",
        "3.18"
      ]
    },
    {
      "q": "What is the sum of all angles in a triangle?",
      "a": "180 degrees",
      "o": [
        "180 degrees",
        "90 degrees",
        "360 degrees",
        "270 degrees"
      ]
    },
    {
      "q": "Which is the only even prime number?",
      "a": "2",
      "o": [
        "2",
        "4",
        "6",
        "0"
      ]
    },
    {
      "q": "What is the square root of 144?",
      "a": "12",
      "o": [
        "12",
        "14",
        "11",
        "16"
      ]
    },
    {
      "q": "Who is known as the famous Indian mathematician behind number 1729?",
      "a": "Srinivasa Ramanujan",
      "o": [
        "Srinivasa Ramanujan",
        "Aryabhata",
        "Bhaskara",
        "Euclid"
      ]
    },
    {
      "q": "What is 15% of 200?",
      "a": "30",
      "o": [
        "30",
        "25",
        "35",
        "20"
      ]
    }
  ],
  "Accountancy": [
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
      "q": "Which financial year is followed in India?",
      "a": "1 April to 31 March",
      "o": [
        "1 April to 31 March",
        "1 Jan to 31 Dec",
        "1 July to 30 June",
        "1 Oct to 30 Sept"
      ]
    },
    {
      "q": "What does 'PAN' stand for?",
      "a": "Permanent Account Number",
      "o": [
        "Permanent Account Number",
        "Personal Account Name",
        "Public Access Number",
        "Primary Asset Number"
      ]
    },
    {
      "q": "Who is known as the Father of Accounting?",
      "a": "Luca Pacioli",
      "o": [
        "Luca Pacioli",
        "Adam Smith",
        "Karl Marx",
        "Warren Buffett"
      ]
    },
    {
      "q": "Which statement shows a company's Assets and Liabilities?",
      "a": "Balance Sheet",
      "o": [
        "Balance Sheet",
        "Cash Memo",
        "Invoice",
        "Receipt"
      ]
    }
  ],
  "Sociology": [
    {
      "q": "Who is known as the 'Father of Sociology'?",
      "a": "Auguste Comte",
      "o": [
        "Auguste Comte",
        "Karl Marx",
        "Max Weber",
        "Emile Durkheim"
      ]
    },
    {
      "q": "What is the smallest basic unit of society?",
      "a": "Family",
      "o": [
        "Family",
        "School",
        "City",
        "Country"
      ]
    },
    {
      "q": "What is the movement of people from villages to cities called?",
      "a": "Urbanization",
      "o": [
        "Urbanization",
        "Globalization",
        "Migration",
        "Education"
      ]
    },
    {
      "q": "Which Indian social reformer fought to abolish Sati in Bengal?",
      "a": "Raja Ram Mohan Roy",
      "o": [
        "Raja Ram Mohan Roy",
        "Bankim Chandra",
        "Subhas Bose",
        "Satyajit Ray"
      ]
    },
    {
      "q": "Who worked for Widow Remarriage in Bengal?",
      "a": "Ishwar Chandra Vidyasagar",
      "o": [
        "Ishwar Chandra Vidyasagar",
        "Kazi Nazrul Islam",
        "J. C. Bose",
        "Satyajit Ray"
      ]
    },
    {
      "q": "What does 'Culture' mainly include in sociology?",
      "a": "Language, customs & beliefs",
      "o": [
        "Language, customs & beliefs",
        "Only buildings",
        "Only weather",
        "Only machines"
      ]
    }
  ],
  "Physical Education": [
    {
      "q": "How many players are on a football (soccer) team on the field?",
      "a": "11",
      "o": [
        "11",
        "9",
        "7",
        "15"
      ]
    },
    {
      "q": "Every how many years are the Summer Olympic Games held?",
      "a": "4 years",
      "o": [
        "4 years",
        "2 years",
        "5 years",
        "3 years"
      ]
    },
    {
      "q": "When is International Yoga Day celebrated?",
      "a": "21 June",
      "o": [
        "21 June",
        "5 June",
        "15 August",
        "29 August"
      ]
    },
    {
      "q": "National Sports Day in India (29 August) honors which hockey legend?",
      "a": "Major Dhyan Chand",
      "o": [
        "Major Dhyan Chand",
        "Milkha Singh",
        "Sachin Tendulkar",
        "Kapil Dev"
      ]
    },
    {
      "q": "Which famous cricket stadium is located in Kolkata?",
      "a": "Eden Gardens",
      "o": [
        "Eden Gardens",
        "Wankhede",
        "Chepauk",
        "Chinnaswamy"
      ]
    },
    {
      "q": "What is the normal resting heart rate of a healthy adult (approx)?",
      "a": "60\u2013100 beats per minute",
      "o": [
        "60\u2013100 beats per minute",
        "20\u201340 bpm",
        "140\u2013180 bpm",
        "10\u201320 bpm"
      ]
    }
  ],
  "Food & Nutrition": [
    {
      "q": "Which vitamin do we get from sunlight?",
      "a": "Vitamin D",
      "o": [
        "Vitamin D",
        "Vitamin C",
        "Vitamin A",
        "Vitamin K"
      ]
    },
    {
      "q": "Which vitamin is rich in lemons and oranges?",
      "a": "Vitamin C",
      "o": [
        "Vitamin C",
        "Vitamin D",
        "Vitamin B12",
        "Vitamin E"
      ]
    },
    {
      "q": "Which nutrient is the main building block of muscles?",
      "a": "Protein",
      "o": [
        "Protein",
        "Sugar",
        "Water",
        "Fiber"
      ]
    },
    {
      "q": "Deficiency of Iron in the body causes which condition?",
      "a": "Anemia",
      "o": [
        "Anemia",
        "Rickets",
        "Scurvy",
        "Night Blindness"
      ]
    },
    {
      "q": "Which nutrient gives quick energy to the body?",
      "a": "Carbohydrates",
      "o": [
        "Carbohydrates",
        "Minerals",
        "Vitamins",
        "Water"
      ]
    },
    {
      "q": "Which mineral is essential for strong bones and teeth?",
      "a": "Calcium",
      "o": [
        "Calcium",
        "Sodium",
        "Zinc",
        "Iodine"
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

function getRepeatCounts() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "{}"); }
  catch (e) { return {}; }
}

function recordShownQuestions(questions) {
  try {
    const counts = getRepeatCounts();
    questions.forEach((item) => { counts[item.q] = (counts[item.q] || 0) + 1; });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(counts));
  } catch (e) {}
}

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

  const eligibleDept = shuffle(bank)
    .filter((item) => (counts[item.q] || 0) < MAX_REPEATS)
    .sort((a, b) => (counts[a.q] || 0) - (counts[b.q] || 0));

  for (let i = 0; i < 6 && i < eligibleDept.length; i++) {
    const item = eligibleDept[i];
    usedQ.add(item.q);
    picked.push({ cat: dept, q: item.q, a: item.a, o: shuffle(item.o) });
  }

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

// ==================== STUDENT PROFILE ====================
let studentProfile = { name: "Guest", age: "-", gender: "-", semester: "-", department: "General / Other" };
try {
  const saved = localStorage.getItem("cp_student_session_v1");
  if (saved) studentProfile = JSON.parse(saved);
} catch (e) {}

// ==================== QUIZ ENGINE ====================
let activeQuestions = [];
let currentIdx = 0;
let score = 0;
let userLog = [];
let quizStartTime = 0;
let timerInterval = null;
let selectedRating = "5";

const quizActive = document.getElementById("quizActive");
const quizResult = document.getElementById("quizResult");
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

const ratingRow = document.getElementById("ratingRow");
const feedbackText = document.getElementById("feedbackText");
const submitFeedbackBtn = document.getElementById("submitFeedbackBtn");
const fbStatus = document.getElementById("fbStatus");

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

  quizResult.classList.add("hidden");
  quizActive.classList.remove("hidden");
  if (fbStatus) fbStatus.classList.add("hidden");
  if (submitFeedbackBtn) submitFeedbackBtn.disabled = false;
  if (feedbackText) feedbackText.value = "";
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
  quizActive.classList.remove("q-animate");
  void quizActive.offsetWidth;
  quizActive.classList.add("q-animate");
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
  quizResult.classList.add("q-animate");
  copyToast.classList.add("hidden");

  sendToSheet({
    name: `${studentProfile.name} | Age:${studentProfile.age} | ${studentProfile.gender} | ${studentProfile.semester} | ${studentProfile.department}`,
    topCareer: `${score}/${activeQuestions.length} (${percent}%) - ${badge}`,
    timeTaken: formatTime(elapsed),
    breakdown: `Correct: ${score}, Wrong: ${activeQuestions.length - score}`,
    answersSummary: userLog.map((r, i) => `Q${i + 1}:${r.ok ? "OK" : "X"}(${r.chosen})`).join(" | ")
  });
}

function sendToSheet(payload) {
  try {
    fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (e) {}
}

// Rating & Feedback submission
if (ratingRow) {
  ratingRow.querySelectorAll(".rate-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ratingRow.querySelectorAll(".rate-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedRating = btn.dataset.rate;
    });
  });
}

if (submitFeedbackBtn) {
  submitFeedbackBtn.addEventListener("click", () => {
    const comment = (feedbackText.value || "").trim() || "(No text comment)";
    submitFeedbackBtn.disabled = true;
    sendToSheet({
      name: `[FEEDBACK] ${studentProfile.name} (${studentProfile.department})`,
      topCareer: `Rating: ${selectedRating}/5`,
      timeTaken: "-",
      breakdown: "User Feedback",
      answersSummary: comment
    });
    fbStatus.textContent = "✅ Thank you! Your feedback has been saved.";
    fbStatus.classList.remove("hidden");
  });
}

nextBtn.addEventListener("click", () => {
  if (currentIdx < activeQuestions.length - 1) { currentIdx++; renderQuestion(); }
  else showResult();
});
retakeBtn.addEventListener("click", startQuiz);
copyResultBtn.addEventListener("click", () => {
  const text = `${studentProfile.name} (${studentProfile.department}) scored ${score}/${activeQuestions.length} on BongoQuiz (Smart West Bengal & College GK)!`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.classList.remove("hidden");
      setTimeout(() => copyToast.classList.add("hidden"), 2500);
    });
  }
});

// Auto-start quiz immediately on quiz.html load
startQuiz();
