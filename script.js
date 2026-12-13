// =========================================================================
// BONGOQUIZ 1,00,000+ (1 LAKH+) SMART QUESTION ENGINE
// Difficulty Split: 50% Easy (5) | 30% Medium (3) | 20% Hard (2)
// Scope: Department-First + West Bengal GK + India GK + World GK
// =========================================================================
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwkfjKNs6M86q07QsdS14N776XqxYqeYzS8y9r8FuOMN1iEQWfgFeZ0uD2L1uMaurW2/exec";
const QUESTIONS_PER_ROUND = 10;
const MAX_REPEATS = 3;
const HISTORY_KEY = "cp_question_repeat_counts_v8_1lakh";

const deptBanks = {
  "Bengali": {
    "easy": [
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
    "medium": [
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
        "q": "Which poet wrote the famous poem 'Banalata Sen'?",
        "a": "Jibanananda Das",
        "o": [
          "Jibanananda Das",
          "Kazi Nazrul Islam",
          "Sukumar Ray",
          "Shakti Chattopadhyay"
        ]
      },
      {
        "q": "Who wrote the novel 'Anandamath' containing 'Vande Mataram'?",
        "a": "Bankim Chandra Chattopadhyay",
        "o": [
          "Bankim Chandra Chattopadhyay",
          "Sarat Chandra",
          "Rabindranath Tagore",
          "Tarashankar"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which epic poem in Bengali blank verse was written by Michael Madhusudan Dutt?",
        "a": "Meghnad Badh Kavya",
        "o": [
          "Meghnad Badh Kavya",
          "Gitanjali",
          "Chandalika",
          "Padmabati"
        ]
      },
      {
        "q": "What is the oldest known specimen of Bengali literature (8th\u201312th century)?",
        "a": "Charyapada",
        "o": [
          "Charyapada",
          "Mangalkavya",
          "Srikrishna Kirtan",
          "Vaishnava Padavali"
        ]
      }
    ]
  },
  "English": {
    "easy": [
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
    "medium": [
      {
        "q": "Which figure of speech compares two things using 'like' or 'as'?",
        "a": "Simile",
        "o": [
          "Simile",
          "Metaphor",
          "Irony",
          "Hyperbole"
        ]
      },
      {
        "q": "Who wrote the classic novel 'Pride and Prejudice'?",
        "a": "Jane Austen",
        "o": [
          "Jane Austen",
          "Emily Bronte",
          "George Orwell",
          "Mary Shelley"
        ]
      },
      {
        "q": "Who wrote the dystopian novel '1984'?",
        "a": "George Orwell",
        "o": [
          "George Orwell",
          "Aldous Huxley",
          "H. G. Wells",
          "Charles Dickens"
        ]
      }
    ],
    "hard": [
      {
        "q": "In poetry, what is the meter of 'iambic pentameter'?",
        "a": "Five iambs (10 syllables) per line",
        "o": [
          "Five iambs (10 syllables) per line",
          "Four trochees per line",
          "Six spondees per line",
          "Twelve syllables per line"
        ]
      },
      {
        "q": "Who wrote the modernist poem 'The Waste Land' (1922)?",
        "a": "T. S. Eliot",
        "o": [
          "T. S. Eliot",
          "W. B. Yeats",
          "Robert Frost",
          "W. H. Auden"
        ]
      }
    ]
  },
  "Sanskrit": {
    "easy": [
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
      },
      {
        "q": "Who composed the epic 'Mahabharata'?",
        "a": "Ved Vyasa",
        "o": [
          "Ved Vyasa",
          "Valmiki",
          "Bhasa",
          "Banabhatta"
        ]
      }
    ],
    "medium": [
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
        "q": "Which Sanskrit treatise on statecraft was written by Kautilya?",
        "a": "Arthashastra",
        "o": [
          "Arthashastra",
          "Manusmriti",
          "Natyashastra",
          "Kamasutra"
        ]
      }
    ],
    "hard": [
      {
        "q": "Who authored the 'Natyashastra', the foundational text on Indian performing arts?",
        "a": "Bharata Muni",
        "o": [
          "Bharata Muni",
          "Patanjali",
          "Bhavabhuti",
          "Shudraka"
        ]
      },
      {
        "q": "Which Sanskrit play by Shudraka translates to 'The Little Clay Cart'?",
        "a": "Mrichchhakatika",
        "o": [
          "Mrichchhakatika",
          "Mudrarakshasa",
          "Meghaduta",
          "Malavikagnimitram"
        ]
      }
    ]
  },
  "Political Science": {
    "easy": [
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
        "q": "Which house of the Indian Parliament is called the Upper House?",
        "a": "Rajya Sabha",
        "o": [
          "Rajya Sabha",
          "Lok Sabha",
          "Vidhan Sabha",
          "Gram Sabha"
        ]
      }
    ],
    "medium": [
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
        "q": "Which Article of the Indian Constitution guarantees Right to Equality?",
        "a": "Article 14",
        "o": [
          "Article 14",
          "Article 21",
          "Article 32",
          "Article 19"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which Constitutional Amendment is known as the 'Mini-Constitution' of India?",
        "a": "42nd Amendment (1976)",
        "o": [
          "42nd Amendment (1976)",
          "44th Amendment (1978)",
          "73rd Amendment (1992)",
          "86th Amendment (2002)"
        ]
      },
      {
        "q": "Which Article did Dr. B. R. Ambedkar call the 'Heart and Soul of the Constitution'?",
        "a": "Article 32",
        "o": [
          "Article 32",
          "Article 14",
          "Article 21",
          "Article 356"
        ]
      }
    ]
  },
  "Philosophy": {
    "easy": [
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
        "q": "Which branch of philosophy studies right and wrong?",
        "a": "Ethics",
        "o": [
          "Ethics",
          "Logic",
          "Aesthetics",
          "Metaphysics"
        ]
      },
      {
        "q": "What is the study of correct reasoning called in philosophy?",
        "a": "Logic",
        "o": [
          "Logic",
          "Ethics",
          "History",
          "Aesthetics"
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
        "q": "Who spoke on Indian philosophy at the World Parliament of Religions in Chicago (1893)?",
        "a": "Swami Vivekananda",
        "o": [
          "Swami Vivekananda",
          "Raja Ram Mohan Roy",
          "Sri Aurobindo",
          "Vidyasagar"
        ]
      }
    ],
    "medium": [
      {
        "q": "Who is famous for the quote 'I think, therefore I am' (Cogito, ergo sum)?",
        "a": "Rene Descartes",
        "o": [
          "Rene Descartes",
          "Socrates",
          "Plato",
          "Aristotle"
        ]
      },
      {
        "q": "Which branch of philosophy deals with the nature of knowledge?",
        "a": "Epistemology",
        "o": [
          "Epistemology",
          "Ontology",
          "Ethics",
          "Aesthetics"
        ]
      },
      {
        "q": "Who is the main proponent of Advaita Vedanta in Indian philosophy?",
        "a": "Adi Shankaracharya",
        "o": [
          "Adi Shankaracharya",
          "Ramanuja",
          "Madhvacharya",
          "Nagarjuna"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which German philosopher authored 'Critique of Pure Reason'?",
        "a": "Immanuel Kant",
        "o": [
          "Immanuel Kant",
          "Friedrich Nietzsche",
          "Georg Hegel",
          "Arthur Schopenhauer"
        ]
      },
      {
        "q": "Which school of Indian philosophy is purely materialistic (Lokayata)?",
        "a": "Charvaka",
        "o": [
          "Charvaka",
          "Nyaya",
          "Vaisheshika",
          "Samkhya"
        ]
      }
    ]
  },
  "Economics": {
    "easy": [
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
    "medium": [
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
        "q": "Where is the headquarters of the World Bank located?",
        "a": "Washington, D.C.",
        "o": [
          "Washington, D.C.",
          "Geneva",
          "London",
          "Paris"
        ]
      },
      {
        "q": "What is the market structure with only a single seller called?",
        "a": "Monopoly",
        "o": [
          "Monopoly",
          "Oligopoly",
          "Duopoly",
          "Perfect Competition"
        ]
      }
    ],
    "hard": [
      {
        "q": "What does the 'Gini Coefficient' measure in economics?",
        "a": "Income inequality",
        "o": [
          "Income inequality",
          "Inflation rate",
          "Trade deficit",
          "Unemployment rate"
        ]
      },
      {
        "q": "What is 'Stagflation' in macroeconomics?",
        "a": "High inflation with stagnant growth",
        "o": [
          "High inflation with stagnant growth",
          "Low inflation with high growth",
          "Zero tax economy",
          "Currency appreciation"
        ]
      }
    ]
  },
  "Botany": {
    "easy": [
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
      }
    ],
    "medium": [
      {
        "q": "Which tissue carries water upward in plants?",
        "a": "Xylem",
        "o": [
          "Xylem",
          "Phloem",
          "Stomata",
          "Cortex"
        ]
      },
      {
        "q": "Which tissue transports food (sugars) in plants?",
        "a": "Phloem",
        "o": [
          "Phloem",
          "Xylem",
          "Epidermis",
          "Cambium"
        ]
      },
      {
        "q": "Tiny pores on the surface of leaves used for gas exchange are called?",
        "a": "Stomata",
        "o": [
          "Stomata",
          "Lenticels",
          "Cuticle",
          "Petiole"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which plant hormone is primarily responsible for fruit ripening?",
        "a": "Ethylene",
        "o": [
          "Ethylene",
          "Auxin",
          "Gibberellin",
          "Cytokinin"
        ]
      },
      {
        "q": "What is the scientific study of fungi called?",
        "a": "Mycology",
        "o": [
          "Mycology",
          "Phycology",
          "Bryology",
          "Pteridology"
        ]
      }
    ]
  },
  "Physics": {
    "easy": [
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
        "q": "What is the SI unit of Power?",
        "a": "Watt",
        "o": [
          "Watt",
          "Joule",
          "Newton",
          "Coulomb"
        ]
      }
    ],
    "medium": [
      {
        "q": "What is the approximate speed of light in vacuum?",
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
      },
      {
        "q": "Which law states that V = I \u00d7 R?",
        "a": "Ohm's Law",
        "o": [
          "Ohm's Law",
          "Boyle's Law",
          "Faraday's Law",
          "Hooke's Law"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which phenomenon explains why the sky appears blue?",
        "a": "Rayleigh Scattering",
        "o": [
          "Rayleigh Scattering",
          "Total Internal Reflection",
          "Doppler Effect",
          "Photoelectric Effect"
        ]
      },
      {
        "q": "What is the escape velocity from Earth's surface (approx)?",
        "a": "11.2 km/s",
        "o": [
          "11.2 km/s",
          "7.9 km/s",
          "9.8 km/s",
          "15.4 km/s"
        ]
      }
    ]
  },
  "Chemistry": {
    "easy": [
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
      }
    ],
    "medium": [
      {
        "q": "Who is known as the Father of Indian Chemistry (from Bengal)?",
        "a": "Acharya Prafulla Chandra Ray",
        "o": [
          "Acharya Prafulla Chandra Ray",
          "J. C. Bose",
          "S. N. Bose",
          "Meghnad Saha"
        ]
      },
      {
        "q": "Which metal is liquid at room temperature?",
        "a": "Mercury",
        "o": [
          "Mercury",
          "Iron",
          "Aluminum",
          "Zinc"
        ]
      },
      {
        "q": "What is the hardest naturally occurring substance on Earth?",
        "a": "Diamond",
        "o": [
          "Diamond",
          "Quartz",
          "Graphite",
          "Titanium"
        ]
      }
    ],
    "hard": [
      {
        "q": "What is Avogadro's number (approx)?",
        "a": "6.022 \u00d7 10^23",
        "o": [
          "6.022 \u00d7 10^23",
          "3.14 \u00d7 10^23",
          "9.81 \u00d7 10^22",
          "1.60 \u00d7 10^19"
        ]
      },
      {
        "q": "Which acid is present in vinegar?",
        "a": "Acetic Acid",
        "o": [
          "Acetic Acid",
          "Citric Acid",
          "Formic Acid",
          "Lactic Acid"
        ]
      }
    ]
  },
  "Journalism & Mass Communication": {
    "easy": [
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
        "q": "What is a short, catchy title at the top of a news story called?",
        "a": "Headline",
        "o": [
          "Headline",
          "Byline",
          "Footnote",
          "Index"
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
        "q": "Which line in a newspaper article gives the author's name?",
        "a": "Byline",
        "o": [
          "Byline",
          "Headline",
          "Dateline",
          "Masthead"
        ]
      }
    ],
    "medium": [
      {
        "q": "Which was the first newspaper published in India (Kolkata, 1780)?",
        "a": "Hicky's Bengal Gazette",
        "o": [
          "Hicky's Bengal Gazette",
          "The Times of India",
          "The Hindu",
          "Anandabazar Patrika"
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
        "q": "What is 'Yellow Journalism'?",
        "a": "Sensationalized or exaggerated news",
        "o": [
          "Sensationalized or exaggerated news",
          "Environmental reporting",
          "Sports journalism",
          "Financial news"
        ]
      }
    ],
    "hard": [
      {
        "q": "Who coined the famous media phrase 'The medium is the message'?",
        "a": "Marshall McLuhan",
        "o": [
          "Marshall McLuhan",
          "Noam Chomsky",
          "Joseph Pulitzer",
          "Walter Lippmann"
        ]
      },
      {
        "q": "In which year was the Press Council of India established?",
        "a": "1966",
        "o": [
          "1966",
          "1950",
          "1975",
          "1982"
        ]
      }
    ]
  },
  "History": {
    "easy": [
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
    "medium": [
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
        "q": "In which year did World War II end?",
        "a": "1945",
        "o": [
          "1945",
          "1939",
          "1918",
          "1950"
        ]
      }
    ],
    "hard": [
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
        "q": "Who led the Chittagong Armoury Raid in 1930?",
        "a": "Masterda Surya Sen",
        "o": [
          "Masterda Surya Sen",
          "Khudiram Bose",
          "Bagha Jatin",
          "Rash Behari Bose"
        ]
      }
    ]
  },
  "Education": {
    "easy": [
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
      }
    ],
    "medium": [
      {
        "q": "National Education Day (11 November) honors which leader?",
        "a": "Maulana Abul Kalam Azad",
        "o": [
          "Maulana Abul Kalam Azad",
          "Jawaharlal Nehru",
          "Dr. B. R. Ambedkar",
          "Mahatma Gandhi"
        ]
      },
      {
        "q": "What is the new school curricular structure under NEP 2020?",
        "a": "5+3+3+4",
        "o": [
          "5+3+3+4",
          "10+2",
          "6+4+2",
          "4+4+4"
        ]
      },
      {
        "q": "Who introduced the Montessori method of education?",
        "a": "Maria Montessori",
        "o": [
          "Maria Montessori",
          "John Dewey",
          "Jean Piaget",
          "Froebel"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which psychologist proposed the four stages of cognitive development?",
        "a": "Jean Piaget",
        "o": [
          "Jean Piaget",
          "Sigmund Freud",
          "B. F. Skinner",
          "Ivan Pavlov"
        ]
      },
      {
        "q": "Which commission of 1964\u201366 recommended the 10+2+3 system in India?",
        "a": "Kothari Commission",
        "o": [
          "Kothari Commission",
          "Hunter Commission",
          "Mudaliar Commission",
          "Radhakrishnan Commission"
        ]
      }
    ]
  },
  "Geography": {
    "easy": [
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
    "medium": [
      {
        "q": "Which latitude line passes through West Bengal (Nadia, Purulia, Bankura)?",
        "a": "Tropic of Cancer",
        "o": [
          "Tropic of Cancer",
          "Equator",
          "Tropic of Capricorn",
          "Arctic Circle"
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
        "q": "Which is the longest river in the world (commonly recognized)?",
        "a": "Nile",
        "o": [
          "Nile",
          "Mississippi",
          "Yangtze",
          "Danube"
        ]
      }
    ],
    "hard": [
      {
        "q": "What is the deepest known point in Earth's oceans?",
        "a": "Mariana Trench",
        "o": [
          "Mariana Trench",
          "Java Trench",
          "Puerto Rico Trench",
          "Tonga Trench"
        ]
      },
      {
        "q": "Which plateau region covers Purulia and Bankura districts of West Bengal?",
        "a": "Chota Nagpur Plateau",
        "o": [
          "Chota Nagpur Plateau",
          "Deccan Plateau",
          "Malwa Plateau",
          "Shillong Plateau"
        ]
      }
    ]
  },
  "Zoology": {
    "easy": [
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
      }
    ],
    "medium": [
      {
        "q": "Which blood cells help fight infections in our body?",
        "a": "White Blood Cells (WBC)",
        "o": [
          "White Blood Cells (WBC)",
          "Red Blood Cells",
          "Platelets",
          "Plasma"
        ]
      },
      {
        "q": "Which is the fastest land animal in the world?",
        "a": "Cheetah",
        "o": [
          "Cheetah",
          "Lion",
          "Tiger",
          "Leopard"
        ]
      },
      {
        "q": "What is the study of birds called?",
        "a": "Ornithology",
        "o": [
          "Ornithology",
          "Entomology",
          "Ichthyology",
          "Herpetology"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which phylum do earthworms belong to?",
        "a": "Annelida",
        "o": [
          "Annelida",
          "Arthropoda",
          "Mollusca",
          "Nematoda"
        ]
      },
      {
        "q": "Which gland is known as the 'Master Gland' of the human endocrine system?",
        "a": "Pituitary Gland",
        "o": [
          "Pituitary Gland",
          "Thyroid Gland",
          "Adrenal Gland",
          "Pancreas"
        ]
      }
    ]
  },
  "Computer Science": {
    "easy": [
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
    "medium": [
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
        "q": "What does 'SQL' stand for in databases?",
        "a": "Structured Query Language",
        "o": [
          "Structured Query Language",
          "Simple Queue Logic",
          "System Quality Link",
          "Standard Query List"
        ]
      },
      {
        "q": "Which data structure works on FIFO (First In, First Out)?",
        "a": "Queue",
        "o": [
          "Queue",
          "Stack",
          "Tree",
          "Graph"
        ]
      }
    ],
    "hard": [
      {
        "q": "What is the average time complexity of Binary Search?",
        "a": "O(log n)",
        "o": [
          "O(log n)",
          "O(n)",
          "O(n^2)",
          "O(1)"
        ]
      },
      {
        "q": "Which layer of the OSI model handles IP routing?",
        "a": "Network Layer (Layer 3)",
        "o": [
          "Network Layer (Layer 3)",
          "Transport Layer (Layer 4)",
          "Data Link Layer (Layer 2)",
          "Session Layer (Layer 5)"
        ]
      }
    ]
  },
  "Mathematics": {
    "easy": [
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
    "medium": [
      {
        "q": "Who is the famous Indian mathematician behind the Hardy-Ramanujan number 1729?",
        "a": "Srinivasa Ramanujan",
        "o": [
          "Srinivasa Ramanujan",
          "Aryabhata",
          "Bhaskara",
          "Euclid"
        ]
      },
      {
        "q": "What is the sum of interior angles of a quadrilateral?",
        "a": "360 degrees",
        "o": [
          "360 degrees",
          "180 degrees",
          "540 degrees",
          "270 degrees"
        ]
      },
      {
        "q": "What is the value of 2^5 (2 to the power 5)?",
        "a": "32",
        "o": [
          "32",
          "16",
          "64",
          "25"
        ]
      }
    ],
    "hard": [
      {
        "q": "What is the derivative of sin(x) with respect to x?",
        "a": "cos(x)",
        "o": [
          "cos(x)",
          "-cos(x)",
          "tan(x)",
          "-sin(x)"
        ]
      },
      {
        "q": "In a right triangle, what is sin\u00b2(\u03b8) + cos\u00b2(\u03b8) always equal to?",
        "a": "1",
        "o": [
          "1",
          "0",
          "2",
          "tan(\u03b8)"
        ]
      }
    ]
  },
  "Accountancy": {
    "easy": [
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
    "medium": [
      {
        "q": "Who is known as the Father of Modern Accounting?",
        "a": "Luca Pacioli",
        "o": [
          "Luca Pacioli",
          "Adam Smith",
          "Karl Marx",
          "Warren Buffett"
        ]
      },
      {
        "q": "What is the gradual decrease in the value of a fixed asset called?",
        "a": "Depreciation",
        "o": [
          "Depreciation",
          "Appreciation",
          "Inflation",
          "Dividend"
        ]
      },
      {
        "q": "Under double-entry bookkeeping, every transaction affects at least how many accounts?",
        "a": "2",
        "o": [
          "2",
          "1",
          "3",
          "4"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which accounting principle requires recording expenses in the same period as related revenues?",
        "a": "Matching Principle",
        "o": [
          "Matching Principle",
          "Conservatism Principle",
          "Cost Principle",
          "Going Concern"
        ]
      },
      {
        "q": "What is 'Current Ratio' equal to?",
        "a": "Current Assets / Current Liabilities",
        "o": [
          "Current Assets / Current Liabilities",
          "Net Profit / Sales",
          "Total Debt / Equity",
          "Fixed Assets / Capital"
        ]
      }
    ]
  },
  "Sociology": {
    "easy": [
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
      }
    ],
    "medium": [
      {
        "q": "What does 'Culture' mainly include in sociology?",
        "a": "Language, customs & beliefs",
        "o": [
          "Language, customs & beliefs",
          "Only buildings",
          "Only weather",
          "Only machines"
        ]
      },
      {
        "q": "Who wrote the famous sociological work 'Das Kapital'?",
        "a": "Karl Marx",
        "o": [
          "Karl Marx",
          "Max Weber",
          "Herbert Spencer",
          "Talcott Parsons"
        ]
      },
      {
        "q": "What is the lifelong process of learning social norms called?",
        "a": "Socialization",
        "o": [
          "Socialization",
          "Stratification",
          "Assimilation",
          "Secularization"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which sociologist introduced the concept of 'Anomie' (normlessness)?",
        "a": "Emile Durkheim",
        "o": [
          "Emile Durkheim",
          "Max Weber",
          "Georg Simmel",
          "C. Wright Mills"
        ]
      },
      {
        "q": "Who coined the term 'Sanskritization' in Indian sociology?",
        "a": "M. N. Srinivas",
        "o": [
          "M. N. Srinivas",
          "G. S. Ghurye",
          "Andre Beteille",
          "A. R. Desai"
        ]
      }
    ]
  },
  "Physical Education": {
    "easy": [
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
      }
    ],
    "medium": [
      {
        "q": "What is the normal resting heart rate of a healthy adult?",
        "a": "60\u2013100 beats per minute",
        "o": [
          "60\u2013100 beats per minute",
          "20\u201340 bpm",
          "140\u2013180 bpm",
          "10\u201320 bpm"
        ]
      },
      {
        "q": "What is the standard distance of a full Marathon race?",
        "a": "42.195 km",
        "o": [
          "42.195 km",
          "21.1 km",
          "50 km",
          "30 km"
        ]
      },
      {
        "q": "How many rings are there on the Olympic flag?",
        "a": "5",
        "o": [
          "5",
          "4",
          "6",
          "7"
        ]
      }
    ],
    "hard": [
      {
        "q": "What does 'VO2 Max' measure in sports science?",
        "a": "Maximum oxygen uptake during exercise",
        "o": [
          "Maximum oxygen uptake during exercise",
          "Maximum running speed",
          "Bone density",
          "Blood sugar level"
        ]
      },
      {
        "q": "Which Indian athlete won Gold in Javelin Throw at the Tokyo 2020 Olympics?",
        "a": "Neeraj Chopra",
        "o": [
          "Neeraj Chopra",
          "Abhinav Bindra",
          "P. V. Sindhu",
          "Bajrang Punia"
        ]
      }
    ]
  },
  "Food & Nutrition": {
    "easy": [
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
    "medium": [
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
        "q": "Deficiency of Vitamin A primarily causes?",
        "a": "Night Blindness",
        "o": [
          "Night Blindness",
          "Scurvy",
          "Beriberi",
          "Goitre"
        ]
      },
      {
        "q": "How many kilocalories (kcal) does 1 gram of Fat provide?",
        "a": "9 kcal",
        "o": [
          "9 kcal",
          "4 kcal",
          "2 kcal",
          "12 kcal"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which water-soluble vitamin is also known as Cobalamin?",
        "a": "Vitamin B12",
        "o": [
          "Vitamin B12",
          "Vitamin B1",
          "Vitamin B6",
          "Vitamin C"
        ]
      },
      {
        "q": "What does 'BMI' stand for in nutritional assessment?",
        "a": "Body Mass Index",
        "o": [
          "Body Mass Index",
          "Basal Metabolic Indicator",
          "Body Muscle Index",
          "Blood Mineral Index"
        ]
      }
    ]
  },
  "General / Other": {
    "easy": [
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
    ],
    "medium": [
      {
        "q": "Which country is known as the 'Land of the Rising Sun'?",
        "a": "Japan",
        "o": [
          "Japan",
          "China",
          "South Korea",
          "Thailand"
        ]
      },
      {
        "q": "Where is the headquarters of ISRO located?",
        "a": "Bengaluru",
        "o": [
          "Bengaluru",
          "Mumbai",
          "Hyderabad",
          "New Delhi"
        ]
      },
      {
        "q": "Which planet is the largest in our Solar System?",
        "a": "Jupiter",
        "o": [
          "Jupiter",
          "Saturn",
          "Neptune",
          "Earth"
        ]
      }
    ],
    "hard": [
      {
        "q": "Which international body awards the Nobel Peace Prize?",
        "a": "Norwegian Nobel Committee",
        "o": [
          "Norwegian Nobel Committee",
          "United Nations",
          "Swedish Academy",
          "UNESCO"
        ]
      },
      {
        "q": "Which was the first country in the world to grant women the right to vote (1893)?",
        "a": "New Zealand",
        "o": [
          "New Zealand",
          "United Kingdom",
          "United States",
          "France"
        ]
      }
    ]
  }
};

// ==================== WEST BENGAL, INDIA & WORLD DATASETS ====================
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
  ["Goa", "Panaji"], ["Telangana", "Hyderabad"], ["Himachal Pradesh", "Shimla"],
  ["Uttarakhand", "Dehradun"], ["Tripura", "Agartala"], ["Meghalaya", "Shillong"]
];

const worldCountries = [
  ["Japan", "Tokyo", "Yen"], ["France", "Paris", "Euro"], ["Germany", "Berlin", "Euro"],
  ["United Kingdom", "London", "Pound Sterling"], ["USA", "Washington, D.C.", "US Dollar"],
  ["Australia", "Canberra", "Australian Dollar"], ["Canada", "Ottawa", "Canadian Dollar"],
  ["Brazil", "Brasilia", "Real"], ["Russia", "Moscow", "Ruble"], ["China", "Beijing", "Yuan"],
  ["Bangladesh", "Dhaka", "Taka"], ["Nepal", "Kathmandu", "Nepalese Rupee"],
  ["Bhutan", "Thimphu", "Ngultrum"], ["Sri Lanka", "Sri Jayawardenepura Kotte", "Sri Lankan Rupee"],
  ["Italy", "Rome", "Euro"], ["Egypt", "Cairo", "Egyptian Pound"], ["South Korea", "Seoul", "Won"],
  ["Switzerland", "Bern", "Swiss Franc"], ["Thailand", "Bangkok", "Baht"], ["Singapore", "Singapore", "Singapore Dollar"]
];

const worldHardFacts = [
  { q: "Where is the headquarters of the International Court of Justice (ICJ)?", a: "The Hague (Netherlands)", o: ["The Hague (Netherlands)", "Geneva", "New York", "Vienna"] },
  { q: "Which country has the longest coastline in the world?", a: "Canada", o: ["Canada", "Russia", "Indonesia", "Australia"] },
  { q: "Which strait separates Europe from Africa?", a: "Strait of Gibraltar", o: ["Strait of Gibraltar", "Bering Strait", "Malacca Strait", "Palk Strait"] },
  { q: "In which year was the United Nations (UN) officially founded?", a: "1945", o: ["1945", "1919", "1950", "1939"] },
  { q: "Which desert is the driest non-polar desert in the world?", a: "Atacama Desert", o: ["Atacama Desert", "Sahara Desert", "Gobi Desert", "Kalahari Desert"] }
];

const indiaHardFacts = [
  { q: "Which Indian National Park is famous for the One-Horned Rhinoceros?", a: "Kaziranga National Park", o: ["Kaziranga National Park", "Gir National Park", "Jim Corbett", "Bandipur"] },
  { q: "Who was the first Indian woman to win an Olympic medal?", a: "Karnam Malleswari", o: ["Karnam Malleswari", "P. T. Usha", "Mary Kom", "Saina Nehwal"] },
  { q: "Which Indian city is known as the 'Silicon Valley of India'?", a: "Bengaluru", o: ["Bengaluru", "Hyderabad", "Pune", "Chennai"] },
  { q: "In which year was the Reserve Bank of India (RBI) established?", a: "1935", o: ["1935", "1947", "1950", "1921"] }
];

const elementsList = [
  ["Hydrogen", "H", 1], ["Carbon", "C", 6], ["Nitrogen", "N", 7], ["Oxygen", "O", 8],
  ["Sodium", "Na", 11], ["Magnesium", "Mg", 12], ["Iron", "Fe", 26], ["Copper", "Cu", 29],
  ["Silver", "Ag", 47], ["Gold", "Au", 79], ["Mercury", "Hg", 80], ["Potassium", "K", 19]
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

// ==================== DEPARTMENT-SPECIFIC DYNAMIC GENERATORS (1 LAKH+ POOL) ====================
function generateDeptDynamic(dept, diff) {
  // Mathematics / Physics / Computer Science / Accountancy / Economics / Chemistry get tailored numeric/concept generators
  if (dept === "Mathematics") {
    if (diff === "easy") {
      const a = 12 + Math.floor(Math.random() * 88);
      const b = 7 + Math.floor(Math.random() * 45);
      const ans = a + b;
      return { cat: dept, diff, q: `Calculate: ${a} + ${b} = ?`, a: String(ans), o: shuffle([String(ans), String(ans + 2), String(ans - 3), String(ans + 5)]) };
    }
    if (diff === "medium") {
      const base = (3 + Math.floor(Math.random() * 25)) * 10;
      const pct = [10, 15, 20, 25, 40][Math.floor(Math.random() * 5)];
      const ans = (base * pct) / 100;
      return { cat: dept, diff, q: `What is ${pct}% of ${base}?`, a: String(ans), o: shuffle([String(ans), String(ans + 5), String(Math.max(1, ans - 5)), String(ans + 10)]) };
    }
    const x = 3 + Math.floor(Math.random() * 14);
    const m = 2 + Math.floor(Math.random() * 6);
    const c = 4 + Math.floor(Math.random() * 15);
    const rhs = m * x + c;
    return { cat: dept, diff, q: `Solve for x: ${m}x + ${c} = ${rhs}`, a: String(x), o: shuffle([String(x), String(x + 1), String(Math.max(1, x - 1)), String(x + 2)]) };
  }

  if (dept === "Physics") {
    if (diff === "easy") {
      const s = 10 + Math.floor(Math.random() * 40);
      const t = 2 + Math.floor(Math.random() * 6);
      const d = s * t;
      return { cat: dept, diff, q: `If speed is ${s} m/s for ${t} seconds, what is the distance covered?`, a: `${d} m`, o: shuffle([`${d} m`, `${d + 10} m`, `${Math.max(5, d - 10)} m`, `${d + 20} m`]) };
    }
    if (diff === "medium") {
      const m = 2 + Math.floor(Math.random() * 15);
      const a = 2 + Math.floor(Math.random() * 9);
      const f = m * a;
      return { cat: dept, diff, q: `A mass of ${m} kg accelerates at ${a} m/s². Find Force (F = ma).`, a: `${f} N`, o: shuffle([`${f} N`, `${f + 4} N`, `${Math.max(2, f - 4)} N`, `${f + 8} N`]) };
    }
    const i = 2 + Math.floor(Math.random() * 10);
    const r = 3 + Math.floor(Math.random() * 15);
    const v = i * r;
    return { cat: dept, diff, q: `By Ohm's Law (V = IR), find Voltage for Current ${i} A and Resistance ${r} Ω.`, a: `${v} V`, o: shuffle([`${v} V`, `${v + 5} V`, `${Math.max(2, v - 3)} V`, `${v + 10} V`]) };
  }

  if (dept === "Chemistry") {
    const [el, sym, num] = elementsList[Math.floor(Math.random() * elementsList.length)];
    if (diff === "easy") {
      return { cat: dept, diff, q: `What is the chemical symbol of ${el}?`, a: sym, o: shuffle([sym, ...pickWrong(elementsList.map(x => x[1]), sym)]) };
    }
    return { cat: dept, diff, q: `What is the atomic number of ${el} (${sym})?`, a: String(num), o: shuffle([String(num), String(num + 1), String(Math.max(1, num - 1)), String(num + 2)]) };
  }

  if (dept === "Computer Science") {
    if (diff === "easy") {
      const bytes = 2 + Math.floor(Math.random() * 15);
      const bits = bytes * 8;
      return { cat: dept, diff, q: `How many bits are there in ${bytes} Bytes?`, a: `${bits} bits`, o: shuffle([`${bits} bits`, `${bits + 8} bits`, `${bits - 4} bits`, `${bytes * 4} bits`]) };
    }
    const dec = 5 + Math.floor(Math.random() * 26);
    const bin = dec.toString(2);
    return { cat: dept, diff, q: `What is the binary representation of decimal number ${dec}?`, a: bin, o: shuffle([bin, (dec + 1).toString(2), Math.max(1, dec - 1).toString(2), (dec + 2).toString(2)]) };
  }

  if (dept === "Accountancy" || dept === "Economics") {
    const liab = (5 + Math.floor(Math.random() * 40)) * 1000;
    const cap = (10 + Math.floor(Math.random() * 50)) * 1000;
    const assets = liab + cap;
    return {
      cat: dept,
      diff,
      q: `If Liabilities = ₹${liab.toLocaleString()} and Capital = ₹${cap.toLocaleString()}, what are Total Assets?`,
      a: `₹${assets.toLocaleString()}`,
      o: shuffle([`₹${assets.toLocaleString()}`, `₹${(assets + 5000).toLocaleString()}`, `₹${(assets - 5000).toLocaleString()}`, `₹${(cap - liab + 20000).toLocaleString()}`])
    };
  }

  // General WB / India / World GK generator tailored by difficulty
  return generateGlobalGK(diff);
}

function generateGlobalGK(diff) {
  if (diff === "easy") {
    const pick = Math.random();
    if (pick < 0.5) {
      const [dist, hq] = wbDistrictHQ[Math.floor(Math.random() * wbDistrictHQ.length)];
      return { cat: "West Bengal GK", diff, q: `What is the district headquarters of ${dist} in West Bengal?`, a: hq, o: shuffle([hq, ...pickWrong(wbDistrictHQ.map(x => x[1]), hq)]) };
    } else {
      const [st, cap] = indianStates[Math.floor(Math.random() * indianStates.length)];
      return { cat: "India GK", diff, q: `Which city is the capital of ${st}?`, a: cap, o: shuffle([cap, ...pickWrong(indianStates.map(x => x[1]), cap)]) };
    }
  }
  if (diff === "medium") {
    const [country, cap, curr] = worldCountries[Math.floor(Math.random() * worldCountries.length)];
    if (Math.random() < 0.55) {
      return { cat: "World GK", diff, q: `What is the capital city of ${country}?`, a: cap, o: shuffle([cap, ...pickWrong(worldCountries.map(x => x[1]), cap)]) };
    }
    return { cat: "World GK", diff, q: `What is the official currency of ${country}?`, a: curr, o: shuffle([curr, ...pickWrong(worldCountries.map(x => x[2]), curr)]) };
  }
  // Hard global GK
  const pool = Math.random() < 0.5 ? worldHardFacts : indiaHardFacts;
  const item = pool[Math.floor(Math.random() * pool.length)];
  return { cat: pool === worldHardFacts ? "World GK" : "India GK", diff: "hard", q: item.q, a: item.a, o: shuffle(item.o) };
}

// ==================== BUILD 10-QUESTION ROUND: 5 EASY (50%) + 3 MEDIUM (30%) + 2 HARD (20%) ====================
function buildFreshRound(dept, level = "mix") {
  const counts = getRepeatCounts();
  const bank = deptBanks[dept] || deptBanks["General / Other"];
  const picked = [];
  const usedQ = new Set();

  function pickByDifficulty(diff, targetCount, deptQuota) {
    const curated = shuffle(bank[diff] || [])
      .filter((item) => (counts[item.q] || 0) < MAX_REPEATS && !usedQ.has(item.q))
      .sort((a, b) => (counts[a.q] || 0) - (counts[b.q] || 0));

    let added = 0;
    // 1. Add department curated questions first
    for (let i = 0; i < curated.length && added < deptQuota; i++) {
      const item = curated[i];
      usedQ.add(item.q);
      picked.push({ cat: dept, diff, q: item.q, a: item.a, o: shuffle(item.o) });
      added++;
    }

    // 2. Fill remaining department quota with department-specific dynamic questions
    let safety = 0;
    while (added < deptQuota && safety < 40) {
      safety++;
      const dq = generateDeptDynamic(dept, diff);
      if (!usedQ.has(dq.q) && (counts[dq.q] || 0) < MAX_REPEATS) {
        usedQ.add(dq.q);
        picked.push(dq);
        added++;
      }
    }

    // 3. Fill remaining slots of this difficulty with WB / India / World GK
    safety = 0;
    while (added < targetCount && safety < 50) {
      safety++;
      const gq = generateGlobalGK(diff);
      if (!usedQ.has(gq.q) && (counts[gq.q] || 0) < MAX_REPEATS) {
        usedQ.add(gq.q);
        picked.push(gq);
        added++;
      }
    }
  }

  // Level-based question distribution
  const lv = String(level || "mix").toLowerCase();
  if (lv === "normal" || lv === "easy") {
    pickByDifficulty("easy", 10, 7);
  } else if (lv === "medium") {
    pickByDifficulty("medium", 10, 7);
  } else if (lv === "hard") {
    pickByDifficulty("hard", 10, 7);
  } else {
    // Mix: 50% Easy (5) | 30% Medium (3) | 20% Hard (2)
    pickByDifficulty("easy", 5, 4);
    pickByDifficulty("medium", 3, 2);
    pickByDifficulty("hard", 2, 1);
  }

  recordShownQuestions(picked);
  return shuffle(picked);
}

// ==================== STUDENT PROFILE (24-HOUR SESSION) ====================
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

const URL_PARAMS = new URLSearchParams(window.location.search);
const QUIZ_MODE = URL_PARAMS.get("mode") || "solo";
const QUIZ_LEVEL = URL_PARAMS.get("level") || "mix";
const QUIZ_COURSE = (URL_PARAMS.get("course") || "major").toLowerCase();
const QUIZ_SUBJECT = URL_PARAMS.get("subject") || "";
const QUIZ_SEM = (URL_PARAMS.get("sem") || "sem1").toLowerCase();

// V39: Lazy-Loading Subject JSON Map (Loads ONLY the requested subject file!)
const SUBJECT_FILE_MAP = {
  "Bengali": "data/bengali.json",
  "English": "data/english.json",
  "Sanskrit": "data/sanskrit.json",
  "History": "data/history.json",
  "Geography": "data/geography.json",
  "Political Science": "data/political-science.json",
  "Philosophy": "data/philosophy.json",
  "Sociology": "data/sociology.json",
  "Education": "data/education.json",
  "Journalism & Mass Communication": "data/journalism.json",
  "Botany": "data/botany.json",
  "Zoology": "data/zoology.json",
  "Physical Education": "data/physical-education.json",
  "Food & Nutrition": "data/food-nutrition.json",
  "General / Other": "data/general.json"
};

async function loadLazySubjectQuestions(subject, sem, course, level) {
  const fileUrl = SUBJECT_FILE_MAP[subject];
  if (!fileUrl) return null;
  try {
    const res = await fetch(fileUrl);
    if (!res.ok) return null;
    const data = await res.json();
    const semObj = data[sem] || data["sem1"];
    if (!semObj) return null;

    const courseList = Array.isArray(semObj[course]) ? semObj[course] : [];
    // Also gather other courses in same semester as secondary pool if needed to reach 10 questions
    const otherList = ["major", "minor", "mdc"]
      .filter(c => c !== course)
      .flatMap(c => (Array.isArray(semObj[c]) ? semObj[c].map(x => ({ ...x, _ct: c })) : []));

    const semLabel = sem.toUpperCase().replace("SEM", "Sem ");
    const courseLabel = course.toUpperCase();
    const counts = getRepeatCounts();

    let primary = shuffle(courseList).map(item => ({
      cat: `${subject} (${semLabel} • ${courseLabel})`,
      diff: item.diff || "easy",
      q: item.q,
      a: item.a,
      o: shuffle([...item.o])
    }));

    const lv = String(level || "mix").toLowerCase();
    if (lv !== "mix") {
      const targetDiff = lv === "normal" ? "easy" : lv;
      const filtered = primary.filter(x => x.diff === targetDiff);
      if (filtered.length >= 3) primary = filtered;
    }

    primary.sort((a, b) => (counts[a.q] || 0) - (counts[b.q] || 0));
    const picked = [];
    const usedQ = new Set();

    for (const item of primary) {
      if (picked.length >= QUESTIONS_PER_ROUND) break;
      if (!usedQ.has(item.q)) {
        usedQ.add(item.q);
        picked.push(item);
      }
    }

    // Fill up to 10 from other course types in the SAME semester first
    for (const item of shuffle(otherList)) {
      if (picked.length >= QUESTIONS_PER_ROUND) break;
      if (!usedQ.has(item.q)) {
        usedQ.add(item.q);
        picked.push({
          cat: `${subject} (${semLabel} • ${item._ct.toUpperCase()})`,
          diff: item.diff || "medium",
          q: item.q,
          a: item.a,
          o: shuffle([...item.o])
        });
      }
    }

    if (picked.length > 0) {
      // If still under 10, pad from deptBanks/global fallback
      if (picked.length < QUESTIONS_PER_ROUND) {
        const extra = buildFreshRound(subject, level);
        for (const item of extra) {
          if (picked.length >= QUESTIONS_PER_ROUND) break;
          if (!usedQ.has(item.q)) {
            usedQ.add(item.q);
            picked.push(item);
          }
        }
      }
      recordShownQuestions(picked);
      return shuffle(picked);
    }
    return null;
  } catch (e) {
    return null;
  }
}
const FIREBASE_DB_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app";

let battleState = {
  active: false,
  roomCode: null,
  role: null, // "host" | "guest"
  pollTimer: null
};

let examState = {
  active: false,
  code: null,
  title: "",
  timeLimitSec: 0,
  submitted: false
};

async function fbGet(path) {
  const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`);
  if (!res.ok) throw new Error("Firebase GET failed");
  return await res.json();
}
async function fbPut(path, data) {
  const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Firebase PUT failed");
  return await res.json();
}
async function fbPatch(path, data) {
  const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Firebase PATCH failed");
  return await res.json();
}

function syncMyBattleProgress(isDone, elapsedSec) {
  if (!battleState.active || !battleState.roomCode || !battleState.role) return;
  const answered = userLog.length;
  const acc = answered > 0 ? Math.round((score / answered) * 100) : 0;
  fbPatch(`rooms/${battleState.roomCode}/${battleState.role}`, {
    score: score,
    qIndex: answered,
    done: !!isDone,
    timeSec: elapsedSec || Math.max(1, Math.floor((Date.now() - quizStartTime) / 1000)),
    accuracy: acc
  }).catch(() => {});
}

function updateBattleUI(room) {
  if (!room) return;
  const myRole = battleState.role;
  const oppRole = myRole === "host" ? "guest" : "host";
  const me = room[myRole] || { name: studentProfile.name, score: 0, qIndex: 0, done: false, timeSec: 0, accuracy: 0 };
  const opp = room[oppRole] || { name: "Waiting...", score: 0, qIndex: 0, done: false, timeSec: 0, accuracy: 0 };
  const totalQ = (room.questions && room.questions.length) || 10;

  const hudMeName = document.getElementById("hudMeName");
  const hudMeScore = document.getElementById("hudMeScore");
  const hudMeBar = document.getElementById("hudMeBar");
  const hudMeProg = document.getElementById("hudMeProg");
  const hudOppName = document.getElementById("hudOppName");
  const hudOppScore = document.getElementById("hudOppScore");
  const hudOppBar = document.getElementById("hudOppBar");
  const hudOppProg = document.getElementById("hudOppProg");

  if (hudMeName) hudMeName.textContent = me.name + " (You)";
  if (hudMeScore) hudMeScore.textContent = `${me.score}/${totalQ}`;
  if (hudMeBar) hudMeBar.style.width = `${Math.round((me.qIndex / totalQ) * 100)}%`;
  if (hudMeProg) hudMeProg.textContent = me.done ? "✅ Finished" : `Q ${Math.min(me.qIndex + 1, totalQ)}/${totalQ}`;

  if (hudOppName) hudOppName.textContent = opp.name;
  if (hudOppScore) hudOppScore.textContent = `${opp.score}/${totalQ}`;
  if (hudOppBar) hudOppBar.style.width = `${Math.round((opp.qIndex / totalQ) * 100)}%`;
  if (hudOppProg) hudOppProg.textContent = opp.done ? "✅ Finished" : `Q ${Math.min(opp.qIndex + 1, totalQ)}/${totalQ}`;

  // Update Post-Match Real-Time Analysis if result screen is visible
  const baBox = document.getElementById("battleAnalysisBox");
  if (baBox && !quizResult.classList.contains("hidden")) {
    baBox.classList.remove("hidden");
    document.getElementById("baMeHead").textContent = me.name + " (You)";
    document.getElementById("baOppHead").textContent = opp.name;
    document.getElementById("baMeScore").textContent = `${me.score}/${totalQ}`;
    document.getElementById("baOppScore").textContent = `${opp.score}/${totalQ}`;
    document.getElementById("baMeAcc").textContent = `${me.accuracy || 0}%`;
    document.getElementById("baOppAcc").textContent = `${opp.accuracy || 0}%`;
    document.getElementById("baMeTime").textContent = formatTime(me.timeSec || 0);
    document.getElementById("baOppTime").textContent = opp.done ? formatTime(opp.timeSec || 0) : "Playing...";
    document.getElementById("baMeSpeed").textContent = ((me.timeSec || 0) / totalQ).toFixed(1) + "s";
    document.getElementById("baOppSpeed").textContent = opp.done ? (((opp.timeSec || 0) / totalQ).toFixed(1) + "s") : "...";

    const banner = document.getElementById("baWinnerBanner");
    if (!opp.done) {
      banner.textContent = `⏳ Waiting for ${opp.name} to finish... (Live: Q ${Math.min(opp.qIndex + 1, totalQ)}/${totalQ} • Score ${opp.score})`;
      banner.className = "ba-winner-banner waiting";
    } else {
      clearInterval(battleState.pollTimer);
      if (me.score > opp.score || (me.score === opp.score && me.timeSec < opp.timeSec)) {
        banner.textContent = `🏆 You Won the 1v1 Battle! (${me.score} vs ${opp.score})`;
        banner.className = "ba-winner-banner win";
      } else if (me.score < opp.score || (me.score === opp.score && me.timeSec > opp.timeSec)) {
        banner.textContent = `🥈 ${opp.name} Won! (${opp.score} vs ${me.score})`;
        banner.className = "ba-winner-banner lose";
      } else {
        banner.textContent = `🤝 Exact Tie! Both scored ${me.score}/${totalQ}`;
        banner.className = "ba-winner-banner tie";
      }
    }
  }
}

function startBattlePolling() {
  clearInterval(battleState.pollTimer);
  battleState.pollTimer = setInterval(async () => {
    try {
      const room = await fbGet(`rooms/${battleState.roomCode}`);
      updateBattleUI(room);
    } catch (e) {}
  }, 1500);
}

async function initBattleMode() {
  const lobby = document.getElementById("battleLobby");
  const lobbyTitle = document.getElementById("lobbyTitle");
  const lobbySub = document.getElementById("lobbySub");
  const roomCodeBox = document.getElementById("roomCodeBox");
  const roomCodeDigits = document.getElementById("roomCodeDigits");
  const lobbyStatusPill = document.getElementById("lobbyStatusPill");
  const copyRoomCodeBtn = document.getElementById("copyRoomCodeBtn");
  const shareRoomLinkBtn = document.getElementById("shareRoomLinkBtn");
  const hud = document.getElementById("liveBattleHud");

  quizActive.classList.add("hidden");
  quizResult.classList.add("hidden");
  lobby.classList.remove("hidden");

  const action = URL_PARAMS.get("action") || "create";

  if (action === "create") {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const roundQs = buildFreshRound(studentProfile.department, QUIZ_LEVEL);
    battleState.active = true;
    battleState.roomCode = code;
    battleState.role = "host";

    try {
      await fbPut(`rooms/${code}`, {
        status: "waiting",
        level: QUIZ_LEVEL,
        dept: studentProfile.department,
        createdAt: Date.now(),
        questions: roundQs,
        host: { name: studentProfile.name, dept: studentProfile.department, score: 0, qIndex: 0, done: false, timeSec: 0, accuracy: 0 }
      });

      lobbyTitle.textContent = `Room Ready (${QUIZ_LEVEL.toUpperCase()} Level)`;
      roomCodeDigits.textContent = code;
      roomCodeBox.classList.remove("hidden");
      lobbyStatusPill.textContent = "⏳ Waiting for your friend to join...";

      copyRoomCodeBtn.onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText(code);
        copyRoomCodeBtn.textContent = "✅ Code Copied!";
        setTimeout(() => (copyRoomCodeBtn.textContent = "📋 Copy Code"), 2000);
      };
      shareRoomLinkBtn.onclick = () => {
        const inviteUrl = `${window.location.origin}/quiz.html?mode=battle&action=join&room=${code}`;
        if (navigator.clipboard) navigator.clipboard.writeText(inviteUrl);
        shareRoomLinkBtn.textContent = "✅ Link Copied!";
        setTimeout(() => (shareRoomLinkBtn.textContent = "🔗 Copy Invite Link"), 2000);
      };

      // Poll until guest joins
      battleState.pollTimer = setInterval(async () => {
        try {
          const room = await fbGet(`rooms/${code}`);
          if (room && room.status === "playing" && room.guest) {
            clearInterval(battleState.pollTimer);
            lobby.classList.add("hidden");
            hud.classList.remove("hidden");
            startQuizWithQuestions(room.questions);
            updateBattleUI(room);
            startBattlePolling();
          }
        } catch (e) {}
      }, 1500);
    } catch (e) {
      lobbyTitle.textContent = "Connection Error";
      lobbyStatusPill.textContent = "⚠️ Could not connect to Firebase. Check internet & try again.";
    }
  } else {
    const code = (URL_PARAMS.get("room") || "").trim();
    lobbyTitle.textContent = `Joining Room #${code}...`;
    lobbySub.textContent = "Syncing exact same questions with your friend...";
    try {
      const room = await fbGet(`rooms/${code}`);
      if (!room || !room.questions) {
        lobbyTitle.textContent = "Room Not Found";
        lobbyStatusPill.textContent = "⚠️ Invalid or expired 6-digit Room Code.";
        return;
      }
      battleState.active = true;
      battleState.roomCode = code;
      battleState.role = "guest";

      await fbPatch(`rooms/${code}`, {
        status: "playing",
        guest: { name: studentProfile.name, dept: studentProfile.department, score: 0, qIndex: 0, done: false, timeSec: 0, accuracy: 0 }
      });

      lobby.classList.add("hidden");
      hud.classList.remove("hidden");
      startQuizWithQuestions(room.questions);
      const freshRoom = await fbGet(`rooms/${code}`);
      updateBattleUI(freshRoom);
      startBattlePolling();
    } catch (e) {
      lobbyTitle.textContent = "Could Not Join Room";
      lobbyStatusPill.textContent = "⚠️ Network error. Please check your connection.";
    }
  }
}

function startQuizWithQuestions(preloadedQuestions) {
  activeQuestions = preloadedQuestions || buildFreshRound(studentProfile.department, QUIZ_LEVEL);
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

async function initExamMode() {
  const lobby = document.getElementById("battleLobby");
  const lobbyTitle = document.getElementById("lobbyTitle");
  const lobbySub = document.getElementById("lobbySub");
  const roomCodeBox = document.getElementById("roomCodeBox");
  const lobbyStatusPill = document.getElementById("lobbyStatusPill");
  const code = (URL_PARAMS.get("code") || "").trim();

  quizActive.classList.add("hidden");
  quizResult.classList.add("hidden");
  if (roomCodeBox) roomCodeBox.classList.add("hidden");
  if (lobby) lobby.classList.remove("hidden");

  if (!code || code.length !== 6) {
    lobbyTitle.textContent = "Invalid Exam Code";
    lobbySub.textContent = "Please return to Home and enter a valid 6-digit Exam Code.";
    lobbyStatusPill.textContent = "⚠️ Missing Exam Code";
    return;
  }

  lobbyTitle.textContent = `Loading Exam #${code}...`;
  lobbySub.textContent = "Verifying your Special UID and fetching questions...";
  lobbyStatusPill.textContent = "⏳ Connecting to exam server...";

  try {
    const exam = await fbGet(`exams/${code}`);
    if (!exam || !Array.isArray(exam.questions) || exam.questions.length === 0) {
      lobbyTitle.textContent = "Exam Not Found";
      lobbySub.textContent = "Ask your teacher to verify the 6-digit Exam Code.";
      lobbyStatusPill.textContent = "⚠️ No active exam with this code";
      return;
    }

    const myUid = getStudentUid(studentProfile);
    if (exam.submissions && exam.submissions[myUid]) {
      const prev = exam.submissions[myUid];
      lobbyTitle.textContent = "Exam Already Submitted";
      lobbySub.textContent = `Exam: ${exam.title || "Online Test"} • UID: ${myUid}`;
      lobbyStatusPill.textContent = `✅ Your Recorded Score: ${prev.score}/${prev.total} (${prev.accuracy}%)`;
      return;
    }

    examState.active = true;
    examState.code = code;
    examState.title = exam.title || "Teacher Exam";
    examState.timeLimitSec = Math.max(60, (parseInt(exam.timeLimitMin, 10) || 10) * 60);
    examState.submitted = false;

    const formattedQs = exam.questions.map((item) => ({
      cat: exam.title || exam.dept || "Teacher Exam",
      diff: "medium",
      q: item.q,
      a: item.a,
      o: item.o
    }));

    if (lobby) lobby.classList.add("hidden");
    startQuizWithQuestions(formattedQs);

    // Override timer with countdown for Exam Mode
    clearInterval(timerInterval);
    let remaining = examState.timeLimitSec;
    timerBadge.textContent = `⏳ ${formatTime(remaining)}`;
    timerInterval = setInterval(() => {
      remaining--;
      if (remaining <= 0) {
        clearInterval(timerInterval);
        timerBadge.textContent = "⏳ 00:00";
        if (!examState.submitted) showResult();
      } else {
        timerBadge.textContent = `⏳ ${formatTime(remaining)}`;
      }
    }, 1000);
  } catch (e) {
    lobbyTitle.textContent = "Connection Error";
    lobbySub.textContent = "Could not load exam. Check your internet connection or Firebase Rules.";
    lobbyStatusPill.textContent = "⚠️ Network / Permission Error";
  }
}

async function startQuiz() {
  const effectiveDept = QUIZ_SUBJECT || studentProfile.department || "General / Other";
  if (QUIZ_SUBJECT) {
    studentProfile.department = QUIZ_SUBJECT;
  }
  if (QUIZ_MODE === "battle") {
    initBattleMode();
  } else if (QUIZ_MODE === "exam") {
    initExamMode();
  } else {
    const lazyQs = await loadLazySubjectQuestions(effectiveDept, QUIZ_SEM, QUIZ_COURSE, QUIZ_LEVEL);
    startQuizWithQuestions(lazyQs);
  }
}

// ==================== V54: ENGLISH <-> BENGALI LIVE TRANSLATION ENGINE ====================
let quizLang = "en";
try {
  if (localStorage.getItem("bq_quiz_lang") === "bn") quizLang = "bn";
} catch (e) {}
const bnTranslateCache = new Map();
const translateQuizBtn = document.getElementById("translateQuizBtn");

async function translateTextEnToBn(text) {
  if (!text) return text;
  const key = String(text).trim();
  if (bnTranslateCache.has(key)) return bnTranslateCache.get(key);
  try {
    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q=" + encodeURIComponent(key);
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0].map((seg) => seg[0] || "").join("").trim();
        if (translated) {
          bnTranslateCache.set(key, translated);
          return translated;
        }
      }
    }
  } catch (e) {}
  try {
    const url2 = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(key) + "&langpair=en|bn";
    const res2 = await fetch(url2);
    if (res2.ok) {
      const data2 = await res2.json();
      const translated2 = data2 && data2.responseData && data2.responseData.translatedText;
      if (translated2) {
        bnTranslateCache.set(key, translated2);
        return translated2;
      }
    }
  } catch (e) {}
  return key;
}

function updateTranslateBtnUI(isLoading = false) {
  if (!translateQuizBtn) return;
  if (isLoading) {
    translateQuizBtn.disabled = true;
    translateQuizBtn.textContent = "⏳ অনুবাদ হচ্ছে...";
    return;
  }
  translateQuizBtn.disabled = false;
  if (quizLang === "bn") {
    translateQuizBtn.classList.add("active");
    translateQuizBtn.textContent = "🌐 English";
  } else {
    translateQuizBtn.classList.remove("active");
    translateQuizBtn.textContent = "🌐 বাংলা";
  }
}

async function batchTranslateEnToBn(list) {
  const results = list.map((t) => bnTranslateCache.get(String(t).trim()) || null);
  const missingIdx = [];
  const missingTexts = [];
  list.forEach((t, i) => {
    if (!results[i]) {
      missingIdx.push(i);
      missingTexts.push(String(t || "").trim());
    }
  });
  if (!missingTexts.length) return results;

  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts: missingTexts })
    });
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.translated)) {
        missingIdx.forEach((origIdx, j) => {
          const val = data.translated[j] || list[origIdx];
          bnTranslateCache.set(String(list[origIdx]).trim(), val);
          results[origIdx] = val;
        });
        return results;
      }
    }
  } catch (e) {}

  // Client fallback if /api/translate is unreachable
  for (let j = 0; j < missingIdx.length; j++) {
    const origIdx = missingIdx[j];
    results[origIdx] = await translateTextEnToBn(list[origIdx]);
  }
  return results;
}

async function applyQuizLanguageToCurrent(item, renderToken) {
  if (!item) return;
  const optSpans = optionsGrid.querySelectorAll(".option-text");
  if (quizLang !== "bn") {
    questionText.textContent = item.q;
    optSpans.forEach((sp, i) => {
      if (item.o[i] !== undefined) sp.textContent = item.o[i];
    });
    updateTranslateBtnUI(false);
    return;
  }

  updateTranslateBtnUI(true);
  const [qBn, ...optsBn] = await batchTranslateEnToBn([item.q, ...item.o]);
  if (renderToken !== currentIdx || quizLang !== "bn") {
    updateTranslateBtnUI(false);
    return;
  }
  questionText.textContent = qBn || item.q;
  optSpans.forEach((sp, i) => {
    if (optsBn[i]) sp.textContent = optsBn[i];
  });
  updateTranslateBtnUI(false);
}

if (translateQuizBtn) {
  translateQuizBtn.addEventListener("click", () => {
    quizLang = quizLang === "bn" ? "en" : "bn";
    try { localStorage.setItem("bq_quiz_lang", quizLang); } catch (e) {}
    const item = activeQuestions[currentIdx];
    applyQuizLanguageToCurrent(item, currentIdx);
  });
}

function renderQuestion() {
  const item = activeQuestions[currentIdx];
  const letters = ["A", "B", "C", "D"];
  const pct = Math.round(((currentIdx + 1) / activeQuestions.length) * 100);
  const diffLabel = item.diff === "hard" ? "🔴 Hard" : item.diff === "medium" ? "🟡 Medium" : "🟢 Easy";

  questionCounter.textContent = `Question ${currentIdx + 1} of ${activeQuestions.length}`;
  progressFill.style.width = `${pct}%`;
  qCategoryTag.textContent = `${item.cat} • ${diffLabel}`;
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
    btn.dataset.orig = opt;
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span class="option-text">${opt}</span>`;
    btn.addEventListener("click", () => handleAnswer(btn, opt, item));
    optionsGrid.appendChild(btn);
  });

  if (quizLang === "bn") {
    applyQuizLanguageToCurrent(item, currentIdx);
  } else {
    updateTranslateBtnUI(false);
  }
}

function handleAnswer(clickedBtn, chosen, item) {
  const buttons = optionsGrid.querySelectorAll(".option-btn");
  buttons.forEach((b) => (b.disabled = true));

  const isCorrect = chosen === item.a;
  if (isCorrect) {
    score++;
    clickedBtn.classList.add("correct");
    feedbackLine.textContent = quizLang === "bn" ? "✅ একদম সঠিক উত্তর!" : "✅ Correct! Great job.";
    feedbackLine.className = "feedback-line ok";
  } else {
    clickedBtn.classList.add("wrong");
    let shownAns = item.a;
    buttons.forEach((b) => {
      if (b.dataset.orig === item.a) {
        b.classList.add("correct");
        const sp = b.querySelector(".option-text");
        if (sp && sp.textContent) shownAns = sp.textContent;
      }
    });
    feedbackLine.textContent = quizLang === "bn"
      ? `❌ ভুল উত্তর! সঠিক উত্তর: ${shownAns}`
      : `❌ Oops! Correct answer: ${item.a}`;
    feedbackLine.className = "feedback-line bad";
  }

  userLog.push({ q: item.q, chosen, correct: item.a, ok: isCorrect, diff: item.diff });
  liveScorePill.textContent = `Score: ${score}`;
  nextBtn.disabled = false;
  syncMyBattleProgress(false);
}

function showResult() {
  clearInterval(timerInterval);
  const elapsed = Math.max(1, Math.floor((Date.now() - quizStartTime) / 1000));
  const percent = Math.round((score / activeQuestions.length) * 100);
  if (battleState.active) {
    syncMyBattleProgress(true, elapsed);
    const baBox = document.getElementById("battleAnalysisBox");
    if (baBox) baBox.classList.remove("hidden");
  }
  if (examState.active && !examState.submitted) {
    examState.submitted = true;
    const myUid = getStudentUid(studentProfile);
    fbPut(`exams/${examState.code}/submissions/${encodeURIComponent(myUid)}`, {
      uid: myUid,
      name: studentProfile.name,
      age: studentProfile.age,
      gender: studentProfile.gender,
      semester: studentProfile.semester,
      department: studentProfile.department,
      score: score,
      total: activeQuestions.length,
      accuracy: percent,
      timeSec: elapsed,
      submittedAt: Date.now()
    }).catch(() => {});
    if (retakeBtn) retakeBtn.classList.add("hidden");
  }

  let badge = "Quiz Explorer";
  let icon = "📘";
  let msg = "Nice try! Play another round to discover more fresh questions.";
  if (percent >= 80) {
    badge = "GK Champion";
    icon = "🏆";
    msg = "Awesome! Your department, WB, India & World GK is super sharp.";
  } else if (percent >= 50) {
    badge = "Smart Learner";
    icon = "🌟";
    msg = "Good job! Try another round to master Medium & Hard questions.";
  }

  resultGreeting.textContent = `🎯 ${studentProfile.name.toUpperCase()} (${studentProfile.department}) • ${badge.toUpperCase()}`;
  resultIcon.textContent = icon;
  resultTitle.textContent = `${score} / ${activeQuestions.length} (${percent}%)`;
  resultMeta.textContent = `Completed in ${formatTime(elapsed)} • ${studentProfile.semester} • 50% Easy / 30% Med / 20% Hard`;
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
    .map((r, i) => `<li><strong>Q${i + 1} (${r.diff}):</strong> ${r.ok ? "✅" : "❌"} ${r.chosen} ${r.ok ? "" : `(Ans: ${r.correct})`}</li>`)
    .join("");

  quizActive.classList.add("hidden");
  quizResult.classList.remove("hidden");
  quizResult.classList.add("q-animate");
  copyToast.classList.add("hidden");

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  saveScoreToHistory({
    d: dateStr,
    dept: studentProfile.department,
    s: score,
    t: activeQuestions.length,
    p: percent,
    tm: formatTime(elapsed)
  });

  sendToSheet({
    name: `${studentProfile.name} | Age:${studentProfile.age} | ${studentProfile.gender} | ${studentProfile.semester} | ${studentProfile.department}`,
    topCareer: `${score}/${activeQuestions.length} (${percent}%) - ${badge}`,
    timeTaken: formatTime(elapsed),
    breakdown: `Correct: ${score}, Wrong: ${activeQuestions.length - score}`,
    answersSummary: userLog.map((r, i) => `Q${i + 1}:${r.ok ? "OK" : "X"}(${r.chosen})`).join(" | ")
  });
}


// ==================== UNIQUE STUDENT ID & LOCAL SCORE HISTORY ====================
const SCORE_HISTORY_KEY = "cp_score_history_v1";
const UID_REGISTRY_KEY = "cp_uid_registry_v2";

function _legacyStudentUid(profile) {
  const raw = [
    (profile.name || "").trim().toLowerCase(),
    String(profile.age || "").trim(),
    (profile.gender || "").trim().toLowerCase(),
    (profile.semester || "").trim().toLowerCase()
  ].join("|");
  let hash = 5381;
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) + hash) + raw.charCodeAt(i);
    hash = hash & 0x7fffffff;
  }
  return "BQ-" + String((hash % 9000) + 1000);
}

function getStudentUid(profile) {
  const profileKey = [
    (profile.name || "").trim().toLowerCase().replace(/\s+/g, " "),
    String(profile.age || "").trim(),
    (profile.gender || "").trim().toLowerCase(),
    (profile.semester || "").trim().toLowerCase()
  ].join("|");

  let registry = { byProfile: {}, usedIds: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(UID_REGISTRY_KEY) || "null");
    if (saved && saved.byProfile && saved.usedIds) registry = saved;
  } catch (e) {}

  // If this exact person already has a permanent ID, return it
  if (registry.byProfile[profileKey]) {
    return registry.byProfile[profileKey];
  }

  // Generate collision-resistant 8-char alphanumeric ID (32^8 = 1.09 trillion combinations)
  const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function makeCode(seedStr) {
    let h1 = 0x811c9dc5;
    let h2 = 5381;
    for (let i = 0; i < seedStr.length; i++) {
      const c = seedStr.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = (((h2 << 5) + h2) ^ c) >>> 0;
    }
    let out = "";
    let v1 = h1, v2 = h2;
    for (let i = 0; i < 4; i++) {
      out += CHARS[v1 & 31];
      v1 = (v1 >>> 5) ^ (v2 & 7);
    }
    out += "-";
    for (let i = 0; i < 4; i++) {
      out += CHARS[v2 & 31];
      v2 = (v2 >>> 5) ^ (h1 & 7);
    }
    return "BQ-" + out;
  }

  let salt = 0;
  let candidate = makeCode(profileKey);
  // Strictly guarantee no two profiles on this device EVER get the same ID
  while (registry.usedIds[candidate] && registry.usedIds[candidate] !== profileKey) {
    salt++;
    candidate = makeCode(profileKey + "#" + salt);
  }

  registry.byProfile[profileKey] = candidate;
  registry.usedIds[candidate] = profileKey;
  try {
    localStorage.setItem(UID_REGISTRY_KEY, JSON.stringify(registry));
    // Migrate any previous 4-digit history seamlessly
    const oldId = _legacyStudentUid(profile);
    const allHist = JSON.parse(localStorage.getItem(SCORE_HISTORY_KEY) || "{}");
    if (Array.isArray(allHist[oldId]) && allHist[oldId].length > 0 && !allHist[candidate]) {
      allHist[candidate] = allHist[oldId];
      delete allHist[oldId];
      localStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(allHist));
    }
  } catch (e) {}

  return candidate;
}

function saveScoreToHistory(entry) {
  try {
    const uid = getStudentUid(studentProfile);
    const all = JSON.parse(localStorage.getItem(SCORE_HISTORY_KEY) || "{}");
    if (!Array.isArray(all[uid])) all[uid] = [];
    all[uid].unshift(entry);
    if (all[uid].length > 100) all[uid] = all[uid].slice(0, 100);
    localStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(all));
  } catch (e) {}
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
  const text = `${studentProfile.name} (${studentProfile.department}) scored ${score}/${activeQuestions.length} on BongoQuiz (1 Lakh+ GK Engine)!`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.classList.remove("hidden");
      setTimeout(() => copyToast.classList.add("hidden"), 2500);
    });
  }
});

startQuiz();
