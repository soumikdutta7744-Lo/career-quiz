// Vercel Serverless Function: /api/ask
// Hardened V100: IP Rate Limiting + Strict XSS Escaping + Header API Key + Server-Side 2026-2027 GK Knowledge Base
const MINUTE_LIMIT = 12;      // Max 12 AI questions per minute per IP
const HOUR_LIMIT = 60;        // Max 60 AI questions per hour per IP
const MAX_Q_LENGTH = 320;     // Prevent huge prompt abuse
const ALLOWED_ORIGINS = new Set([
  "https://bongoquiz-gk.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

const KB_2026_ENTRIES = [{"id": "wb_assembly_election_2026", "subject": "Political Science & West Bengal GK", "period": "2026", "tags": ["west bengal", "election 2026", "cm", "chief minister", "suvendu adhikari", "bjp", "tmc", "aitc", "294 seats", "পশ্চিমবঙ্গ", "নির্বাচন ২০২৬", "মুখ্যমন্ত্রী", "শুভেন্দু অধিকারী", "বিধানসভা"], "fact_en": "2026 West Bengal Legislative Assembly Election (294 constituencies, held in April–May 2026, results declared on May 4, 2026): Bharatiya Janata Party (BJP) won a majority with 207/208 seats, while All India Trinamool Congress (AITC) won 80 seats. Suvendu Adhikari was sworn in on May 9, 2026 as the Chief Minister of West Bengal.", "fact_bn": "২০২৬ পশ্চিমবঙ্গ বিধানসভা নির্বাচন (২৯৪টি আসন, এপ্রিল–মে ২০২৬-এ অনুষ্ঠিত, ফলাফল ঘোষিত ৪ মে ২০২৬): ভারতীয় জনতা পার্টি (BJP) ২০৭/২০৮টি আসনে জয়ী হয়ে সংখ্যাগরিষ্ঠতা অর্জন করে এবং তৃণমূল কংগ্রেস (AITC) ৮০টি আসন পায়। ৯ মে ২০২৬ শুভেন্দু অধিকারী পশ্চিমবঙ্গের মুখ্যমন্ত্রী হিসেবে শপথ গ্রহণ করেন।"}, {"id": "wb_governor_highcourt_2026", "subject": "Political Science & West Bengal GK", "period": "2026", "tags": ["west bengal governor", "r n ravi", "calcutta high court", "chief justice", "ravindra v ghuge", "রাজ্যপাল", "কলকাতা হাইকোর্ট", "প্রধান বিচারপতি", "আর এন রবি"], "fact_en": "West Bengal Constitutional Appointments (2026): R. N. Ravi took charge as the Governor of West Bengal in March 2026. Justice Ravindra V. Ghuge was appointed as the Chief Justice of the Calcutta High Court in 2026.", "fact_bn": "পশ্চিমবঙ্গের সাংবিধানিক নিয়োগ (২০২৬): ২০২৬ সালের মার্চ মাসে আর. এন. রবি (R. N. Ravi) পশ্চিমবঙ্গের রাজ্যপাল হিসেবে দায়িত্ব গ্রহণ করেন এবং বিচারপতি রবীন্দ্র ভি. ঘুগে (Justice Ravindra V. Ghuge) কলকাতা হাইকোর্টের প্রধান বিচারপতি নিযুক্ত হন।"}, {"id": "wb_schemes_budget_2026_27", "subject": "Economics & West Bengal GK", "period": "2026", "tags": ["krishak bandhu", "atal krishak samriddhi yojana", "lakshmir bhandar", "wb budget 2026", "paddy msp", "potato farmers", "sikshashree", "jai bangla", "কৃষক বন্ধু", "অটল কৃষক সমৃদ্ধি যোজনা", "লক্ষ্মীর ভাণ্ডার", "পশ্চিমবঙ্গ বাজেট", "শিক্ষাশ্রী"], "fact_en": "West Bengal Schemes & Budget 2026-27 Updates: The 'Krishak Bandhu' scheme was renamed 'Atal Krishak Samriddhi Yojana' with single-instalment DBT/RTGS transfer, a ₹200/quintal state bonus over the Centre's ₹2,441/quintal paddy MSP, and ₹2,900 DBT support for potato farmers. In WB Budget 2026-27, ₹2,750 crore was allocated for Lakshmir Bhandar, ₹2,650.55 crore for Old Age Pension (Jai Bangla), ₹1,750 crore for Widow Pension, ₹112 crore for Bhavishyat Credit Card, and ₹90.30 crore for Sikshashree.", "fact_bn": "পশ্চিমবঙ্গ প্রকল্প ও বাজেট ২০২৬-২৭: 'কৃষক বন্ধু' প্রকল্পের নতুন নাম রাখা হয়েছে 'অটল কৃষক সমৃদ্ধি যোজনা' (এক কিস্তিতে সরাসরি DBT/RTGS পেমেন্ট, কেন্দ্রের ₹২,৪৪১/কুইন্টাল ধানের MSP-এর ওপর রাজ্যের ₹২০০ বোনাস এবং আলু চাষিদের ₹২,৯০০ সহায়তা)। ২০২৬-২৭ রাজ্য বাজেটে লক্ষ্মীর ভাণ্ডারে ₹২,৭৫০ কোটি, জয় বাংলা বার্ধক্য ভাতায় ₹২,৬৫০.৫৫ কোটি, বিধবা ভাতায় ₹১,৭৫০ কোটি, ভবিষ্যৎ ক্রেডিট কার্ডে ₹১১২ কোটি এবং শিক্ষাশ্রী প্রকল্পে ₹৯০.৩০ কোটি বরাদ্দ করা হয়েছে।"}, {"id": "india_constitutional_heads_2026", "subject": "Political Science & India GK", "period": "2026", "tags": ["chief justice of india", "cji", "surya kant", "vice president", "c p radhakrishnan", "cec", "chief election commissioner", "gyanesh kumar", "sukhbir singh sandhu", "vivek joshi", "international idea", "প্রধান বিচারপতি", "উপরাষ্ট্রপতি", "মুখ্য নির্বাচন কমিশনার", "সূর্য কান্ত", "জ্ঞানেশ কুমার"], "fact_en": "Key Indian Constitutional Appointments (2026): Justice Surya Kant serves as the 53rd Chief Justice of India (CJI). C. P. Radhakrishnan serves as the Vice President of India. Gyanesh Kumar is the 26th Chief Election Commissioner (CEC) of India alongside Election Commissioners Sukhbir Singh Sandhu and Vivek Joshi. India also assumed the Chairmanship of International IDEA in 2026.", "fact_bn": "ভারতের প্রধান সাংবিধানিক পদ (২০২৬): ভারতের ৫৩তম প্রধান বিচারপতি (CJI) বিচারপতি সূর্য কান্ত; ভারতের উপরাষ্ট্রপতি সি. পি. রাধাকৃষ্ণন; এবং ২৬তম মুখ্য নির্বাচন কমিশনার (CEC) জ্ঞানেশ কুমার (অন্য দুই নির্বাচন কমিশনার সুখবীর সিং সান্ধু ও বিবেক যোশী)। এছাড়া ২০২৬ সালে ভারত International IDEA-এর সভাপতিত্ব গ্রহণ করেছে।"}, {"id": "india_defence_intelligence_2026", "subject": "Political Science & India GK", "period": "2026", "tags": ["cds", "chief of defence staff", "n s raja subramani", "army chief", "dhiraj seth", "navy chief", "krishna swaminathan", "air chief", "ashutosh dixit", "bsf", "nia", "raw", "ib", "ed", "crpf", "cisf", "itbp", "সেনাপ্রধান", "প্রতিরক্ষা"], "fact_en": "Indian Defence & Security Chiefs (2026): Chief of Defence Staff (CDS): Gen. N. S. Raja Subramani; Chief of the Army Staff: Gen. Dhiraj Seth; Chief of the Naval Staff: Vice Admiral Krishna Swaminathan; 29th Chief of the Air Staff: Air Chief Marshal Ashutosh Dixit; DG BSF: Praveen Kumar; DG NIA: Rakesh Aggarwal; DG ITBP: Shatrujeet Singh Kapoor; DG CISF: Praveer Ranjan; DG CRPF: Gyanendra Pratap Singh; Chief of RAW: Parag Jain; Director of IB: Mahesh Dixit; Director of ED: Rahul Navin.", "fact_bn": "ভারতের প্রতিরক্ষা ও নিরাপত্তা প্রধান (২০২৬): চিফ অফ ডিফেন্স স্টাফ (CDS) জেনারেল এন. এস. রাজা সুব্রহ্মণি; স্থলসেনা প্রধান জেনারেল ধীরাজ শেঠ; নৌসেনা প্রধান ভাইস অ্যাডমিরাল কৃষ্ণ স্বামীনাথন; বায়ুসেনা প্রধান এয়ার চিফ মার্শাল আশুতোষ দীক্ষিত; BSF ডিজি প্রবীণ কুমার; NIA ডিজি রাকেশ আগরওয়াল; RAW প্রধান পরাগ জৈন; IB ডিরেক্টর মহেশ দীক্ষিত এবং ED ডিরেক্টর রাহুল নবীন।"}, {"id": "india_institutional_appointments_2026", "subject": "Political Science & India GK", "period": "2026", "tags": ["niti aayog", "anurag jain", "ashok kumar lahiri", "gsi", "varsha ashok aglawe", "cbse", "mandeep k bhandari", "cbic", "vivek chaturvedi", "bcci", "mithun manhas", "prasar bharati", "prasoon joshi", "press club of india", "নীতি আয়োগ", "নিয়োগ ২০২৬"], "fact_en": "Major Institutional Appointments in India (2026): Anurag Jain was appointed CEO of NITI Aayog and Dr. Ashok Kumar Lahiri became Vice Chairman of NITI Aayog. Varsha Ashok Aglawe became the 54th Director General of the Geological Survey of India (first woman to head GSI). Mandeep K. Bhandari became CBSE Chairperson; Vivek Chaturvedi became CBIC Chairman; Prasoon Joshi became Chairman of Prasar Bharati; Mithun Manhas became 37th BCCI President; Sangeeta Barooah Pisharoty became first woman President of Press Club of India.", "fact_bn": "ভারতের গুরুত্বপূর্ণ প্রাতিষ্ঠানিক নিয়োগ (২০২৬): নীতি আয়োগের CEO নিযুক্ত হয়েছেন অনুরাগ জৈন এবং ভাইস চেয়ারম্যান ড. অশোক কুমার লাহিড়ী। জিওলজিক্যাল সার্ভে অফ ইন্ডিয়ার (GSI) প্রথম মহিলা ডিরেক্টর জেনারেল হয়েছেন বর্ষা অশোক আগলাওয়ে। CBSE চেয়ারপার্সন মনদীপ কে. ভান্ডারী, CBIC চেয়ারম্যান বিবেক চতুর্বেদী, প্রসার ভারতীর চেয়ারম্যান প্রসূন যোশী এবং BCCI সভাপতি মিঠুন মানহাস নিযুক্ত হয়েছেন।"}, {"id": "union_budget_2026_27_macro", "subject": "Economics & India GK", "period": "2026", "tags": ["union budget 2026", "fiscal deficit", "4.3%", "capex", "semiconductor mission 2.0", "tcs", "sme growth fund", "carbon capture", "কেন্দ্রীয় বাজেট ২০২৬", "রাজকোষ ঘাটতি", "অর্থনীতি"], "fact_en": "Union Budget 2026-27 Key Figures & Initiatives: Fiscal deficit targeted at 4.3% of GDP (down from 4.4% in RE 2025-26), revenue deficit at 1.5% of GDP, and debt-to-GDP at 55.6%. Total expenditure estimated at ₹53.5 lakh crore with public capital expenditure (capex) raised to ₹12.2 lakh crore. Major launches: India Semiconductor Mission 2.0, Electronics Component Manufacturing outlay raised to ₹40,000 crore, ₹20,000 crore for Carbon Capture Utilisation & Storage (CCUS), ₹10,000 crore SME Growth Fund, and TCS on overseas education and medical remittances above ₹10 lakh reduced from 5% to 2%.", "fact_bn": "কেন্দ্রীয় বাজেট ২০২৬-২৭ মূল তথ্য: রাজকোষ ঘাটতির লক্ষ্যমাত্রা GDP-র ৪.৩%, রাজস্ব ঘাটতি ১.৫% এবং মোট সরকারি ব্যয় ₹৫৩.৫ লক্ষ কোটি (মূলধনী ব্যয় বা Capex বাড়িয়ে ₹১২.২ লক্ষ কোটি করা হয়েছে)। প্রধান উদ্যোগ: ইন্ডিয়া সেমিকন্ডাক্টর মিশন ২.০, ইলেকট্রনিক্স যন্ত্রাংশ উৎপাদনে ₹৪০,০০০ কোটি, কার্বন ক্যাপচারে ₹২০,০০০ কোটি, ₹১০,০০০ কোটির SME গ্রোথ ফান্ড এবং বিদেশে শিক্ষা ও চিকিৎসার জন্য ₹১০ লক্ষের বেশি রেমিট্যান্সে TCS ৫% থেকে কমিয়ে ২% করা হয়েছে।"}, {"id": "geography_earthquakes_2026", "subject": "Geography", "period": "2026", "tags": ["geography", "earthquake 2026", "mindanao", "flores", "panama", "venezuela", "colombia", "tibet", "kumamoto", "assam earthquake", "morigaon", "ভূগোল", "ভূমিকম্প ২০২৬"], "fact_en": "Major Global & Indian Earthquakes in 2026 (Geography): Key 7.0+ magnitude earthquakes in 2026 included Mindanao, Philippines (7.8 Mw, June 7, 2026), Flores/East Nusa Tenggara, Indonesia (7.8 Mw, Aug 14, 2026), Herrera, Panama (7.7 Mw, Oct 9, 2026), La Guaira/Yaracuy, Venezuela (7.5 & 7.2 Mw, June 24, 2026), Chocó, Colombia (7.4 Mw, Aug 10, 2026), and Tibet Autonomous Region, China (7.0 Mw, Oct 22, 2026). Japan experienced a 6.8 Mw earthquake in Kumamoto (July 28, 2026). In India, a 5.2 Mw earthquake struck near Dhing in Morigaon–Nagaon, Assam.", "fact_bn": "২০২৬ সালের প্রধান ভূমিকম্প (ভূগোল): ২০২৬ সালে বিশ্বের ৭.০ বা তার বেশি মাত্রার প্রধান ভূমিকম্পগুলোর মধ্যে রয়েছে ফিলিপাইনের মিন্দানাও (৭.৮, ৭ জুন), ইন্দোনেশিয়ার ফ্লোরেস (৭.৮, ১৪ আগস্ট), পানামা (৭.৭, ৯ অক্টোবর), ভেনেজুয়েলা (৭.৫ ও ৭.২, ২৪ জুন), কলম্বিয়া (৭.৪, ১০ আগস্ট) এবং চীনের তিব্বত (৭.০, ২২ অক্টোবর)। জাপানের কুমামোতোতে ৬.৮ মাত্রার ভূমিকম্প হয় (২৮ জুলাই) এবং ভারতের অসমের মরিগাঁও-নগাঁও অঞ্চলে ৫.২ মাত্রার ভূমিকম্প অনুভূত হয়।"}, {"id": "geography_ramsar_wetlands_2026", "subject": "Geography & Botany", "period": "2026", "tags": ["geography", "ramsar sites", "103 wetlands", "surha tal", "glaw lake", "sukhna wetland", "sauj jheel", "mishti", "mangrove", "রামসার সাইট", "জলাভূমি", "ভূগোল"], "fact_en": "India's Ramsar Wetlands Milestone in 2026 (Geography & Environment): India's tally of Wetlands of International Importance under the Ramsar Convention reached 103 sites covering over 13.87 lakh hectares in October 2026. Recent additions in 2026 include Surha Tal in Uttar Pradesh (100th site, June 2026), Glaw Lake in Arunachal Pradesh (101st site, August 2026), Sukhna Wetland in Chandigarh (102nd), and Sauj Jheel in Mainpuri, Uttar Pradesh (103rd site, October 15, 2026—a crucial habitat for the vulnerable sarus crane). Under the MISHTI scheme, ₹88.44 crore was disbursed to restore ~10,000 hectares of coastal mangroves.", "fact_bn": "ভারতের ১০৩টি রামসার জলাভূমি ২০২৬ (ভূগোল ও পরিবেশ): ২০২৬ সালের অক্টোবরে রামসার কনভেনশনের অধীনে ভারতের আন্তর্জাতিক গুরুত্বসম্পন্ন জলাভূমির সংখ্যা ১০৩টিতে পৌঁছেছে (মোট আয়তন ১৩.৮৭ লক্ষ হেক্টরের বেশি)। ২০২৬ সালে যুক্ত হওয়া উল্লেখযোগ্য জলাভূমি হলো উত্তরপ্রদেশের সুরহা তাল (১০০তম), অরুণাচল প্রদেশের গ্ল লেক (১০১তম), চণ্ডীগড়ের সুখনা জলাভূমি (১০২তম) এবং উত্তরপ্রদেশের মৈনপুরীর সৌজ ঝিল (১০৩তম, ১৫ অক্টোবর ২০২৬—সারস পাখির গুরুত্বপূর্ণ আবাসস্থল)।"}, {"id": "geography_corridors_cyclones_2026", "subject": "Geography", "period": "2026", "tags": ["geography", "freight corridor", "surat dankuni", "high speed rail", "rare earth corridor", "typhoon dujuan", "hurricane isaias", "floods 2026", "ফ্রেট করিডোর", "ভূগোল", "ঘূর্ণিঝড়"], "fact_en": "Indian Economic Geography & Global Weather Events (2026): Union Budget 2026-27 announced the East–West Surat–Dankuni Dedicated Freight Corridor (connecting Gujarat to Hooghly, West Bengal), 7 new High-Speed Rail Corridors, and Dedicated Rare Earth Mineral Corridors across Odisha, Kerala, Andhra Pradesh, and Tamil Nadu. Major 2026 weather disasters included Typhoon Dujuan in Japan, Hurricane Isaias in the southeastern US, severe floods in Nepal, China, Vietnam, Indonesia, and Kenya, and major wildfires in France.", "fact_bn": "ভারতের অর্থনৈতিক ভূগোল ও বিশ্ব জলবায়ু ঘটনা (২০২৬): ২০২৬-২৭ বাজেটে গুজরাটের সুরাট থেকে পশ্চিমবঙ্গের হুগলির ডানকুনি পর্যন্ত ডেডিকেটেড ফ্রেট করিডোর, ৭টি নতুন হাই-স্পিড রেল করিডোর এবং ওডিশা, কেরালা, অন্ধ্রপ্রদেশ ও তামিলনাড়ু জুড়ে রেয়ার আর্থ খনিজ করিডোরের ঘোষণা করা হয়েছে। ২০২৬ সালে বিশ্বজুড়ে উল্লেখযোগ্য প্রাকৃতিক দুর্যোগের মধ্যে ছিল জাপানে টাইফুন দুজুয়ান, আমেরিকায় হারিকেন ইসাইয়াস এবং নেপাল, চীন ও ইন্দোনেশিয়ায় ভয়াবহ বন্যা।"}, {"id": "history_world_wars_conflicts_2026", "subject": "History & Political Science", "period": "2026", "tags": ["history", "war 2026", "world war", "conflict 2026", "russia ukraine", "iran israel us", "sudan war", "myanmar", "rohingya", "icj", "ইতিহাস", "যুদ্ধ ২০২৬", "বিশ্ব সংঘাত"], "fact_en": "Major Global Wars & Armed Conflicts in 2026 (Contemporary World History): While no formal 'World War III' was declared in 2026, multiple major regional wars reshaped global geopolitics: (1) The Russia–Ukraine war continued into its fifth year in 2026 with heavy drone warfare and energy-infrastructure strikes. (2) Middle East conflict escalated sharply with direct military exchanges involving Israel, Iran, and the United States alongside Red Sea/Houthi maritime disruptions. (3) Sudan's civil war created one of the world's largest displacement and famine crises, while Ethiopia–Eritrea tensions rose in the Horn of Africa. (4) In Myanmar, civil war continued alongside the International Court of Justice (ICJ) ruling finding Myanmar committed genocide against the Rohingya. (5) Border clashes also flared along Thailand–Cambodia and Afghanistan–Pakistan frontiers.", "fact_bn": "২০২৬ সালের প্রধান যুদ্ধ ও বিশ্ব সংঘাত (সমসাময়িক বিশ্ব ইতিহাস): ২০২৬ সালে আনুষ্ঠানিক কোনো 'তৃতীয় বিশ্বযুদ্ধ' শুরু না হলেও একাধিক বড় আঞ্চলিক যুদ্ধ বিশ্ব রাজনীতিকে প্রভাবিত করেছে: (১) রাশিয়া–ইউক্রেন যুদ্ধ পঞ্চম বছরে গড়িয়েছে; (২) মধ্যপ্রাচ্যে ইজরায়েল, ইরান ও আমেরিকার মধ্যে সরাসরি সামরিক সংঘাত ও লোহিত সাগরে নৌ-বাণিজ্য ব্যাহত হয়েছে; (৩) সুদানের গৃহযুদ্ধে ভয়াবহ মানবিক ও দুর্ভিক্ষ সংকট তৈরি হয়েছে; (৪) মায়ানমারের গৃহযুদ্ধের পাশাপাশি আন্তর্জাতিক ন্যায়বিচার আদালত (ICJ) রোহিঙ্গাদের ওপর গণহত্যার রায় দিয়েছে; এবং (৫) থাইল্যান্ড–কম্বোডিয়া ও আফগানিস্তান–পাকিস্তান সীমান্তে সংঘর্ষ ঘটেছে।"}, {"id": "history_treaties_summits_2026", "subject": "History & Political Science", "period": "2026", "tags": ["history", "eu india fta", "nato ankara", "brics 2026", "sco tianjin", "paris agreement", "us supreme court", "ieepa", "চুক্তি ২০২৬", "ইতিহাস", "ব্রিকস", "ন্যাটো"], "fact_en": "Landmark Global Treaties, Summits & Legal Milestones in 2026: (1) EU–India Free Trade Agreement (FTA) negotiations concluded on January 27, 2026, alongside the India–UK trade deal entering force. (2) The United States' withdrawal from the Paris Climate Agreement took effect on January 27, 2026. (3) On February 20, 2026, the US Supreme Court ruled 6–3 that IEEPA does not authorize sweeping presidential tariffs. (4) NATO held its July 2026 summit in Ankara, advancing a 5%-of-GDP defence spending target by 2035. (5) India chaired BRICS in 2026, while the SCO met in Tianjin with Kyrgyzstan assuming the rotating chair.", "fact_bn": "২০২৬ সালের ঐতিহাসিক চুক্তি ও শীর্ষ সম্মেলন: (১) ২৭ জানুয়ারি ২০২৬ ইউরোপীয় ইউনিয়ন ও ভারতের মধ্যে মুক্ত বাণিজ্য চুক্তির (EU–India FTA) আলোচনা সম্পন্ন হয় এবং ভারত–যুক্তরাজ্য বাণিজ্য চুক্তি কার্যকর হয়। (২) ২৭ জানুয়ারি ২০২৬ প্যারিস জলবায়ু চুক্তি থেকে আমেরিকার প্রত্যাহার কার্যকর হয়। (৩) ২০ ফেব্রুয়ারি ২০২৬ মার্কিন সুপ্রিম কোর্ট ৬–৩ রায়ে জানায় IEEPA আইনে একতরফা শুল্ক আরোপ করা যায় না। (৪) ২০২৬ সালে ভারত BRICS-এর সভাপতিত্ব করে এবং তুরস্কের আঙ্কারায় NATO শীর্ষ সম্মেলন অনুষ্ঠিত হয়।"}, {"id": "history_centenaries_2026", "subject": "History & Bengali", "period": "2026", "tags": ["history", "centenary 2026", "1926", "bhupen hazarika", "100 years", "ইতিহাস", "শতবর্ষ ২০২৬", "ভূপেন হাজারিকা"], "fact_en": "Notable Historical Centenaries Observed in 2026 (1926–2026): 2026 marked the birth centenary (100 years) of legendary Assamese-Bengali singer, composer, poet, and Bharat Ratna recipient Dr. Bhupen Hazarika (born September 8, 1926), as well as the birth centenary of Queen Elizabeth II (born April 21, 1926) and the centenary of John Logie Baird's first public demonstration of television (January 1926).", "fact_bn": "২০২৬ সালে পালিত উল্লেখযোগ্য ঐতিহাসিক শতবর্ষ (১৯২৬–২০২৬): ২০২৬ সালে ভারতরত্ন ড. ভূপেন হাজারিকার জন্মশতবর্ষ (জন্ম ৮ সেপ্টেম্বর ১৯২৬), রানি দ্বিতীয় এলিজাবেথের জন্মশতবর্ষ (জন্ম ২১ এপ্রিল ১৯২৬) এবং জন লগি বেয়ার্ডের টেলিভিশন আবিষ্কারের জনসমক্ষে প্রদর্শনের শতবর্ষ (জানুয়ারি ১৯২৬) পালিত হয়েছে।"}, {"id": "zoology_tiger_census_tardigrade_2026", "subject": "Zoology & Environment", "period": "2026", "tags": ["zoology", "tiger census 2026", "m-stripes", "edna", "tardigrade", "denisovan", "wholistic", "প্রাণিবিদ্যা", "বাঘ গণনা ২০২৬"], "fact_en": "Zoology & Wildlife Milestones (2026): (1) All-India Tiger Estimation 2026: Conducted across India's tiger reserves using enhanced M-STrIPES GPS patrol apps, AI stripe-pattern recognition, thermal drones, and non-invasive environmental DNA (eDNA) & scat analysis, projecting wild tiger numbers above 4,000 (up from 3,682 in 2022). (2) Tardigrade Survival Mechanism (2026): Biologists discovered that tardigrades survive extreme dehydration (anhydrobiosis) by placing most cellular ribosomes into a dense, translation-inert hibernating state. (3) Ancient Human Evolution (2026): Three Denisovan bone fossils (167,000–134,000 years old) were confirmed via palaeoproteomics in Bianfu Cave, China.", "fact_bn": "প্রাণিবিদ্যা ও বন্যপ্রাণী আপডেট (২০২৬): (১) সর্বভারতীয় বাঘ গণনা ২০২৬: M-STrIPES অ্যাপ, AI ডোরাকাটা শনাক্তকরণ, থার্মাল ড্রোন ও eDNA প্রযুক্তির মাধ্যমে ভারতের বাঘের সংখ্যা ৪,০০০ ছাড়ানোর পূর্বাভাস মিলেছে। (২) টার্ডিগ্রেড গবেষণা (২০২৬): চরম জলশূন্যতায় টার্ডিগ্রেড কোষের রাইবোজোমগুলোকে সুপ্ত অবস্থায় রেখে বেঁচে থাকার কৌশল আবিষ্কৃত হয়েছে। (৩) চীনের বিয়ানফু গুহায় ১.৬৭ লক্ষ বছরের পুরোনো ডেনিসোভান মানবের জীবাশ্ম আবিষ্কৃত হয়েছে।"}, {"id": "botany_biotech_qt45_2026", "subject": "Botany & Biotechnology", "period": "2026", "tags": ["botany", "biotechnology", "qt45", "rna", "ribozyme", "biohybrid robot", "plant genetics", "উদ্ভিদবিদ্যা", "জৈবপ্রযুক্তি"], "fact_en": "Botany, Molecular Biology & Biotechnology Breakthroughs (2026): (1) Self-Replicating RNA Ribozyme QT45: Scientists engineered a 45-nucleotide RNA polymerase ribozyme named QT45 capable of copying its complementary strand with 94.1% fidelity, offering major experimental support for the RNA World origin-of-life hypothesis. (2) Biohybrid Robots: University of Tokyo researchers grew functional living muscle actuators generating 55.1 mN force (15.6x stronger contraction). (3) India expanded mangrove afforestation under MISHTI across ~10,000 coastal hectares.", "fact_bn": "উদ্ভিদবিদ্যা ও জৈবপ্রযুক্তি সাফল্য (২০২৬): (১) বিজ্ঞানীরা QT45 নামক ৪৫-নিউক্লিওটাইডের স্ব-প্রজননক্ষম RNA রাইবোজাইম তৈরি করেছেন যা ৯৪.১% নির্ভুলতায় প্রতিলিপি তৈরি করতে পারে (RNA World তত্ত্বের গুরুত্বপূর্ণ প্রমাণ)। (২) টোকিও বিশ্ববিদ্যালয়ের গবেষকরা জীবন্ত পেশীকলা চালিত বায়োহাইব্রিড রোবট তৈরি করেছেন। (৩) ভারতে MISHTI প্রকল্পের আওতায় প্রায় ১০,০০০ হেক্টর উপকূলীয় ম্যানগ্রোভ বনাঞ্চল পুনরুদ্ধার করা হয়েছে।"}, {"id": "isro_space_missions_2026", "subject": "Science & Space GK", "period": "2026", "tags": ["isro", "gaganyaan", "iadt 02", "nisar", "aditya l1", "velc", "euclid", "quasar", "attosecond", "ইসরো", "গগনযান", "নিসার", "আদিত্য এল১"], "fact_en": "ISRO & Global Space Milestones in 2026: (1) Gaganyaan Human Spaceflight: ISRO successfully completed the Second Integrated Air Drop Test (IADT-02) on April 10, 2026 (5.7-tonne crew module with 10 parachutes), the Integrated Main Parachute Air Drop Test on July 7, 2026, and Crew Module–Service Module Separation Tests on October 16, 2026. (2) NISAR Satellite: The NASA-ISRO synthetic aperture radar satellite completed 1 year in orbit in August 2026, with ISRO releasing S-band SAR scientific data on July 24, 2026. (3) Aditya-L1: On November 3, 2026, the VELC payload revealed asymmetric expansion of solar Coronal Mass Ejections (CMEs). (4) Deep Space & Physics: ESA's Euclid telescope discovered 31 distant quasars (redshift up to 7.77), and physicists achieved 170-attosecond hard X-ray pulse measurements.", "fact_bn": "ইসরো ও মহাকাশ বিজ্ঞান সাফল্য (২০২৬): (১) গগনযান মিশন: ইসরো ১০ এপ্রিল ২০২৬ দ্বিতীয় ইন্টিগ্রেটেড এয়ার ড্রপ টেস্ট (IADT-02), ৭ জুলাই মেইন প্যারাশুট এয়ার ড্রপ টেস্ট এবং ১৬ অক্টোবর ২০২৬ ক্রু-মডিউল সেপারেশন টেস্ট সফলভাবে সম্পন্ন করেছে। (২) NASA-ISRO যৌথ উপগ্রহ NISAR কক্ষপথে ১ বছর পূর্ণ করেছে ও S-ব্যান্ড SAR ডেটা প্রকাশ করেছে। (৩) আদিত্য-L1 মহাকাশযানের VELC যন্ত্র সূর্যের করোনাল মাস ইজেকশনের (CME) অসম প্রসারণ আবিষ্কার করেছে।"}, {"id": "nobel_prizes_2026_all", "subject": "General Knowledge & Science", "period": "2026", "tags": ["nobel prize 2026", "physics", "chemistry", "medicine", "literature", "peace", "economics", "francis halzen", "anne carson", "navi pillay", "karl deisseroth", "নোবেল পুরস্কার ২০২৬"], "fact_en": "2026 Nobel Prize Winners (All 6 Categories): (1) Physics: Francis Halzen (for pioneering the IceCube Neutrino Observatory and detecting high-energy astrophysical neutrinos). (2) Chemistry: Henri B. Kagan and Kenso Soai (for non-linear effects and autocatalysis in asymmetric organic synthesis). (3) Physiology or Medicine: Karl Deisseroth, Peter Hegemann, and Georg Nagel (for discovering light-gated microbial ion channels and developing optogenetics). (4) Literature: Anne Carson (Canadian poet, essayist, and classicist). (5) Peace (Oslo): Navanethem 'Navi' Pillay (South African jurist and former UN High Commissioner for Human Rights). (6) Economic Sciences: Robert E. Hall and Michael Woodford (for microeconomic foundations of macroeconomic stabilization).", "fact_bn": "নোবেল পুরস্কার ২০২৬ (৬টি বিভাগ): (১) পদার্থবিদ্যা: ফ্রান্সিস হ্যালজেন (IceCube নিউট্রিনো অবজারভেটরি); (২) রসায়ন: হেনরি বি. কাগান ও কেনসো সোয়াই (অপ্রতিসম জৈব সংশ্লেষণ); (৩) চিকিৎসাবিজ্ঞান: কার্ল ডেইসেরথ, পিটার হেগেম্যান ও জর্জ নাগেল (অপটোজেনেটিক্স); (৪) সাহিত্য: অ্যান কারসন (কানাডা); (৫) শান্তি: নাভি পিল্লাই (দক্ষিণ আফ্রিকা); এবং (৬) অর্থনীতি: রবার্ট ই. হল ও মাইকেল উডফোর্ড।"}, {"id": "padma_awards_2026_complete", "subject": "General Knowledge & West Bengal GK", "period": "2026", "tags": ["padma awards 2026", "padma vibhushan", "padma bhushan", "padma shri", "dharmendra", "rohit sharma", "harmanpreet kaur", "kumar bose", "west bengal padma", "পদ্ম পুরস্কার ২০২৬", "পদ্মবিভূষণ", "পদ্মভূষণ", "পদ্মশ্রী"], "fact_en": "Padma Awards 2026 (Total 131 Awards — 5 Padma Vibhushan, 13 Padma Bhushan, 113 Padma Shri): Padma Vibhushan (5): Dharmendra Singh Deol (Posthumous, Art), Justice K. T. Thomas (Public Affairs), N. Rajam (Art), P. Narayanan (Literature & Education), V. S. Achuthanandhan (Posthumous, Public Affairs). Padma Bhushan (13): Alka Yagnik, Bhagat Singh Koshyari, K. R. Palaniswamy, Mammootty, Dr. Nori Dattatreyudu, Piyush Pandey (Posthumous), S. K. M. Maeilanandhan, Shatavadhani R. Ganesh, Shibu Soren (Posthumous), Uday Kotak, V. K. Malhotra (Posthumous), Vellappally Natesan, Vijay Amritraj. West Bengal Padma Shri 2026 Recipients (6): Asok Kumar Haldar, Gambir Singh Yonzone, Hari Madhab Mukhopadhyay (Posthumous), Jyotish Debnath, Kumar Bose, Mahendra Nath Roy. Sports Padma Shri 2026: Rohit Sharma, Harmanpreet Kaur Bhullar, Savita Punia, Praveen Kumar.", "fact_bn": "পদ্ম পুরস্কার ২০২৬ (মোট ১৩১ জন — ৫ পদ্মবিভূষণ, ১৩ পদ্মভূষণ, ১১৩ পদ্মশ্রী): পদ্মবিভূষণ পেয়েছেন ধর্মেন্দ্র (মরণোত্তর), বিচারপতি কে. টি. থমাস, এন. রাজম, পি. নারায়ণন এবং ভি. এস. অচ্যুতানন্দন (মরণোত্তর)। পশ্চিমবঙ্গ থেকে ২০২৬ সালে পদ্মশ্রী পেয়েছেন ৬ জন: অশোক কুমার হালদার, গম্ভীর সিং ইয়োনজোন, হরিমাধব মুখোপাধ্যায় (মরণোত্তর), জ্যোতিষ দেবনাথ, কুমার বোস এবং মহেন্দ্র নাথ রায়। ক্রীড়ায় পদ্মশ্রী পেয়েছেন রোহিত শর্মা, হরমনপ্রীত কৌর, সবিতা পুনিয়া ও প্রবীণ কুমার।"}, {"id": "literary_awards_2026", "subject": "English, Bengali & Literature", "period": "2026", "tags": ["jnanpith award", "r vairamuthu", "international booker prize 2026", "taiwan travelogue", "yang shuang-zi", "lin king", "booker prize", "জ্ঞানপীঠ পুরস্কার", "বুকার পুরস্কার ২০২৬", "সাহিত্য"], "fact_en": "Major Literary Awards in 2026 (English, Indian & World Literature): (1) 60th Jnanpith Award (announced March 14, 2026): Conferred on eminent Tamil poet, lyricist, and novelist R. Vairamuthu (third Tamil writer to receive the honour after Akilan and Jayakanthan). (2) International Booker Prize 2026 (announced May 19, 2026): Won by 'Taiwan Travelogue', written by Yang Shuang-zi and translated from Mandarin Chinese by Lin King—the first Mandarin Chinese book to win the prize.", "fact_bn": "সাহিত্য পুরস্কার ২০২৬: (১) ৬০তম জ্ঞানপীঠ পুরস্কার (ঘোষিত ১৪ মার্চ ২০২৬): তামিল কবি ও গীতিকার আর. বৈরামুথু (R. Vairamuthu)-কে প্রদান করা হয়েছে। (২) ইন্টারন্যাশনাল বুকার প্রাইজ ২০২৬ (ঘোষিত ১৯ মে ২০২৬): ইয়াং শুয়াং-জি (Yang Shuang-zi) রচিত এবং লিন কিং অনূদিত 'Taiwan Travelogue' জিতেছে—যা ম্যান্ডারিন চাইনিজ ভাষায় লেখা প্রথম বিজয়ী বই।"}, {"id": "education_journalism_human_rights_2026", "subject": "Education, Sociology & Journalism", "period": "2026", "tags": ["education 2026", "university townships", "avgc labs", "human rights day 2026", "making humanity together", "journalism", "press club of india", "nep 2020", "শিক্ষা ২০২৬", "মানবাধিকার দিবস"], "fact_en": "Education, Journalism & Social Milestones (2026): (1) Education Policy 2026-27: Union Budget 2026-27 approved 5 University Townships near major industrial corridors, AVGC (Animation, Visual Effects, Gaming & Comics) Creator Labs in 15,000 secondary schools and 500 colleges, and expanded NEP 2020 multidisciplinary research grants. (2) Journalism & Media: Sangeeta Barooah Pisharoty became the first woman President of the Press Club of India, and Prasoon Joshi took charge as Chairman of Prasar Bharati. (3) Human Rights Day 2026 (December 10, 2026): Observed globally with the theme 'Making Humanity Together'.", "fact_bn": "শিক্ষা, সাংবাদিকতা ও সমাজতত্ত্ব আপডেট (২০২৬): (১) শিক্ষা ২০২৬-২৭: কেন্দ্রীয় বাজেটে ৫টি ইউনিভার্সিটি টাউনশিপ এবং ১৫,০০০ স্কুল ও ৫০০ কলেজে AVGC ক্রিয়েটর ল্যাব স্থাপনের ঘোষণা করা হয়েছে। (২) সাংবাদিকতা: সঙ্গীতা বড়ুয়া পিশারোটি প্রেস ক্লাব অফ ইন্ডিয়ার প্রথম মহিলা সভাপতি নির্বাচিত হয়েছেন এবং প্রসূন যোশী প্রসার ভারতীর চেয়ারম্যান হয়েছেন। (৩) বিশ্ব মানবাধিকার দিবস ২০২৬ (১০ ডিসেম্বর)-এর থিম ছিল 'Making Humanity Together'।"}, {"id": "sports_t20_wc_asian_cwg_2026", "subject": "Physical Education & Sports GK", "period": "2026", "tags": ["t20 world cup 2026", "sanju samson", "jasprit bumrah", "asian games 2026", "nagoya", "commonwealth games 2026", "glasgow", "neeraj chopra", "pv sindhu", "টি২০ বিশ্বকাপ ২০২৬", "এশিয়ান গেমস ২০২৬", "কমনওয়েলথ গেমস ২০২৬", "ক্রীড়া"], "fact_en": "Major Sports Achievements of India in 2026: (1) ICC Men's T20 World Cup 2026 (Co-hosted by India & Sri Lanka): India defeated New Zealand by 96 runs in the final at Narendra Modi Stadium, Ahmedabad (India 255/5; NZ 159) to become the first nation to win 3 Men's T20 World Cups (2007, 2024, 2026), retain the title, and win at home. Player of the Tournament: Sanju Samson (321 runs; 89 off 46 in final). Final Player of the Match: Jasprit Bumrah (4/15). (2) 20th Asian Games 2026 (Aichi-Nagoya, Japan, Sept 19–Oct 4, 2026): India finished 4th with 85 medals (21 Gold, 27 Silver, 37 Bronze); Indian Women's Hockey won gold after 44 years (beat China 1-0), Men's Hockey retained gold, and Cricket & Kabaddi teams won double gold. (3) 2026 Commonwealth Games (Glasgow, Scotland, July 23–Aug 2, 2026): India finished 4th with 39 medals (13 Gold, 17 Silver, 9 Bronze); Indian boxers won 10 medals (7 Gold) and Neeraj Chopra won javelin silver. (4) PV Sindhu was elected Chair of BWF Athletes' Commission (2026–2029).", "fact_bn": "২০২৬ সালে ক্রীড়াক্ষেত্রে ভারতের সাফল্য: (১) আইসিসি পুরুষ টি-২০ বিশ্বকাপ ২০২৬: আহমেদাবাদে ফাইনালে নিউজিল্যান্ডকে ৯৬ রানে হারিয়ে ভারত প্রথম দল হিসেবে ৩ বার টি-২০ বিশ্বকাপ জিতেছে (২০০৭, ২০২৪, ২০২৬)। টুর্নামেন্ট সেরা সঞ্জু স্যামসন (৩২১ রান) এবং ফাইনালের সেরা জসপ্রীত বুমরাহ (৪/১৫)। (২) ২০তম এশিয়ান গেমস ২০২৬ (নাগোয়া, জাপান): ভারত ২১টি সোনা, ২৭টি রুপো ও ৩৭টি ব্রোঞ্জসহ মোট ৮৫টি পদক জিতে ৪র্থ স্থানে শেষ করে; ভারতীয় মহিলা হকি দল ৪৪ বছর পর সোনা জেতে। (৩) কমনওয়েলথ গেমস ২০২৬ (গ্লাসগো): ভারত ১৩টি সোনা সহ মোট ৩৯টি পদক জিতে ৪র্থ হয়।"}, {"id": "food_nutrition_health_2026", "subject": "Food & Nutrition", "period": "2026", "tags": ["food and nutrition", "nutrition 2026", "poshan", "millets", "fortified rice", "food security", "পুষ্টি", "খাদ্য ও পুষ্টি ২০২৬"], "fact_en": "Food, Nutrition & Public Health Highlights (2026): Under India's strengthened Poshan 2.0 and PM POSHAN initiatives in 2026-27, fortified rice distribution, Shree Anna (millet) integration in mid-day meals, and maternal-child micronutrient supplementation (iron, folic acid, vitamin A, zinc) were expanded nationwide to combat anaemia and stunting.", "fact_bn": "খাদ্য, পুষ্টি ও জনস্বাস্থ্য আপডেট (২০২৬): ২০২৬-২৭ অর্থবর্ষে ভারতের পোষণ ২.০ ও পিএম পোষণ প্রকল্পের অধীনে রক্তাল্পতা ও অপুষ্টি দূর করতে ফর্টিফায়েড চাল, মিলেট (শ্রী অন্ন) এবং মা ও শিশুদের জন্য আয়রন, ফলিক অ্যাসিড ও ভিটামিন-এ সাপ্লিমেন্টেশন কর্মসূচি আরও বিস্তৃত করা হয়েছে।"}, {"id": "upcoming_events_late2026_2027", "subject": "Upcoming Events & Current Affairs 2027", "period": "Upcoming 2026-2027", "tags": ["upcoming", "future", "2027", "census 2027", "gaganyaan 2027", "world cup 2027", "cricket 2027", "good governance day", "ভবিষ্যৎ", "আগামী", "২০২৭", "জনগণনা ২০২৭", "গগনযান ২০২৭", "বিশ্বকাপ ২০২৭"], "fact_en": "Major Upcoming Scheduled Events (Late 2026 & 2027): (1) December 25, 2026: Good Governance Day in India (birth anniversary of former PM Atal Bihari Vajpayee). (2) January–February 2027 Home Cricket Season: India hosts Zimbabwe (starting Jan 3, 2027 at Eden Gardens, Kolkata; Jan 6 Hyderabad; Jan 9 Mumbai) followed by Australia (Jan 21 – Feb 27, 2027). (3) India's 2027 Digital Census (জনগণনা ২০২৭): India's next decennial population census—the country's first fully digital census with AI population analytics and self-enumeration—is scheduled to roll out in 2027. (4) ISRO Gaganyaan Crewed Spaceflight Target (2027): Following successful 2026 drop and separation tests, ISRO's uncrewed Vyommitra flight and India's maiden human spaceflight mission are targeted for 2027. (5) ICC Men's ODI Cricket World Cup 2027 (Oct–Nov 2027): To be co-hosted by South Africa, Zimbabwe, and Namibia (India opens vs Australia on Oct 7, 2027 in Cape Town and plays Pakistan on Oct 10 in Johannesburg).", "fact_bn": "আগামী ও ভবিষ্যতের নির্ধারিত ঘটনাবলি (শেষ ২০২৬ ও ২০২৭): (১) ২৫ ডিসেম্বর ২০২৬: প্রাক্তন প্রধানমন্ত্রী অটল বিহারী বাজপেয়ীর জন্মবার্ষিকীতে সুশাসন দিবস (Good Governance Day)। (২) জানুয়ারি–ফেব্রুয়ারি ২০২৭ ক্রিকেট সিরিজ: ৩ জানুয়ারি ২০২৭ কলকাতার ইডেন গার্ডেন্সে ভারত বনাম জিম্বাবুয়ে ম্যাচ দিয়ে নতুন বছরের ঘরোয়া সিরিজ শুরু এবং এরপর ভারত–অস্ট্রেলিয়া সিরিজ। (৩) ভারতের ২০২৭ ডিজিটাল জনগণনা (Census 2027): ভারতের প্রথম সম্পূর্ণ ডিজিটাল আদমশুমারি ২০২৭ সালে অনুষ্ঠিত হওয়ার কথা। (৪) ইসরো গগনযান মহাকাশ অভিযান (২০২৭): ২০২৬-এর সফল পরীক্ষার পর ২০২৭ সালে ব্যোমমিত্র রোবট মিশন ও ভারতের প্রথম মানব মহাকাশ অভিযানের লক্ষ্যমাত্রা রয়েছে। (৫) আইসিসি পুরুষ ওয়ানডে বিশ্বকাপ ২০২৭ (অক্টোবর–নভেম্বর ২০২৭): দক্ষিণ আফ্রিকা, জিম্বাবুয়ে ও নামিবিয়ায় অনুষ্ঠিত হবে (৭ অক্টোবর ২০২৭ কেপটাউনে ভারতের প্রথম ম্যাচ অস্ট্রেলিয়ার বিরুদ্ধে)।"}, {"id": "bongoquiz_platform_core_2026", "subject": "BongoQuiz-Gk Platform", "period": "2026", "tags": ["bongoquiz", "nep 2020", "15 subjects", "semester", "bengali translate", "quiz", "বঙ্গকুইজ", "সিলেবাস"], "fact_en": "BongoQuiz-Gk covers 15 NEP 2020 undergraduate subjects (Bengali, English, Sanskrit, History, Geography, Political Science, Philosophy, Sociology, Education, Journalism & Mass Communication, Botany, Zoology, Physical Education, Food & Nutrition, and General / All India & WB GK) across Semesters 1–8 (Major, Minor, MDC) with Easy/Medium/Hard difficulty levels and 1-click Bengali translation.", "fact_bn": "BongoQuiz-Gk প্ল্যাটফর্মে NEP 2020 সিলেবাসের ১৫টি স্নাতক বিষয় (বাংলা, ইংরেজি, সংস্কৃত, ইতিহাস, ভূগোল, রাষ্ট্রবিজ্ঞান, দর্শন, সমাজতত্ত্ব, এডুকেশন, জার্নালিজম, উদ্ভিদবিদ্যা, প্রাণিবিদ্যা, শারীরশিক্ষা, ফুড অ্যান্ড নিউট্রিশন এবং জেনারেল/WB ও ইন্ডিয়া GK)-এর সেমিস্টার ১ থেকে ৮ পর্যন্ত MCQ প্র্যাকটিস ও এক-ক্লিকে বাংলা অনুবাদের সুবিধা রয়েছে।"}];

const ipBuckets = new Map();

function applyCorsAndSecurityHeaders(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");
}

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) {
    return fwd.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;
  const oneMinAgo = now - 60 * 1000;

  let timestamps = ipBuckets.get(ip) || [];
  timestamps = timestamps.filter((t) => t > oneHourAgo);

  const lastMinCount = timestamps.filter((t) => t > oneMinAgo).length;
  if (lastMinCount >= MINUTE_LIMIT) {
    ipBuckets.set(ip, timestamps);
    return { allowed: false, reason: "Too many questions too fast. Please wait 30 seconds and try again." };
  }
  if (timestamps.length >= HOUR_LIMIT) {
    ipBuckets.set(ip, timestamps);
    return { allowed: false, reason: "Hourly AI limit reached. Please try again after some time." };
  }

  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  if (ipBuckets.size > 2000) ipBuckets.clear();
  return { allowed: true };
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSafeAnswerHtml(rawText) {
  const escaped = escapeHtml(rawText || "");
  return escaped
    .replace(/\*\*([^*<>]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");
}

function normalizeQuery(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[?!.,;:'"()\[\]{}।|\/\\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function retrieve2026Matches(question, maxItems) {
  const limit = maxItems || 4;
  const rawQ = normalizeQuery(question);
  if (!rawQ) return [];
  const tokens = rawQ.split(" ").filter((w) => w.length >= 2);
  const isBroad = /2026|২০২৬|2027|২০২৭|current affairs|latest|upcoming|সাম্প্রতিক|ভবিষ্যৎ/.test(rawQ);

  const scored = KB_2026_ENTRIES.map((entry) => {
    let score = 0;
    const hay = normalizeQuery(
      (entry.subject || "") + " " +
      (entry.period || "") + " " +
      (entry.tags || []).join(" ") + " " +
      (entry.fact_en || "") + " " +
      (entry.fact_bn || "")
    );
    for (const tag of (entry.tags || [])) {
      const nt = normalizeQuery(tag);
      if (nt && rawQ.includes(nt)) score += 10;
    }
    for (const tok of tokens) {
      if (tok === "2026" || tok === "২০২৬" || tok === "2027" || tok === "২০২৭") continue;
      if (hay.includes(tok)) score += 2.5;
    }
    if (score === 0 && isBroad) score = 1;
    return { entry, score };
  }).filter((x) => x.score > 0);

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.entry);
}

export default async function handler(req, res) {
  applyCorsAndSecurityHeaders(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return res.status(429).json({ error: rl.reason, rateLimited: true });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  const rawQ = body?.question;
  if (!rawQ || typeof rawQ !== "string") {
    return res.status(400).json({ error: "Invalid question" });
  }

  const cleanUserPart = rawQ.split("[VERIFIED BONGOQUIZ-GK")[0].split("[BongoQuiz-Gk Verified")[0];
  const question = cleanUserPart.replace(/[<>]/g, "").trim().slice(0, MAX_Q_LENGTH);
  if (question.length < 2) {
    return res.status(400).json({ error: "Question too short" });
  }

  const kbMatches = retrieve2026Matches(question, 4);
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();

  if (!apiKey) {
    if (kbMatches.length > 0) {
      const isBn = /[\u0980-\u09FF]/.test(question);
      const reply = kbMatches.slice(0, 2).map((m) => (isBn ? m.fact_bn : m.fact_en)).join("\n\n");
      return res.status(200).json({ answer: formatSafeAnswerHtml(reply), source: "kb-2026" });
    }
    return res.status(503).json({ error: "GEMINI_API_KEY not configured in Vercel Environment Variables." });
  }

  const kbContext = kbMatches.length
    ? "\n\nVerified 2026 & Upcoming 2027 Facts (use these exact facts when relevant):\n" +
      kbMatches.map((m, i) => `${i + 1}. [${m.subject}] ${m.fact_en}`).join("\n")
    : "";

  const systemPrompt =
    "You are BongoQuiz AI, a concise educational assistant for BongoQuiz-Gk (a West Bengal & Indian College NEP 2020 GK Quiz website). " +
    "You MUST ONLY answer questions about: (1) BongoQuiz website features (15 NEP 2020 subjects, 24-hour session, anti-repeat quiz, login/logout), " +
    "(2) West Bengal GK & 2026 current affairs, (3) India & World GK/2026-2027 current affairs (polity, history, geography, economy, science, sports, awards), " +
    "and (4) academic college subjects. " +
    "If the user asks ANYTHING outside these topics (such as movies, gossip, cooking recipes, personal advice), " +
    "reply ONLY with: ⚠️ **Not Valid Question:** I am BongoQuiz AI. I can only answer questions related to this website, West Bengal GK, India GK, 2026 current affairs, and college subjects. " +
    "Reply in the same language as the user (Bengali or simple English) and keep valid answers concise (under 4 short sentences)." +
    kbContext;

  try {
    const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nUser Question: ${question}` }] }]
      })
    });

    if (!response.ok) {
      if (kbMatches.length > 0) {
        const isBn = /[\u0980-\u09FF]/.test(question);
        const fallbackReply = kbMatches.slice(0, 2).map((m) => (isBn ? m.fact_bn : m.fact_en)).join("\n\n");
        return res.status(200).json({ answer: formatSafeAnswerHtml(fallbackReply), source: "kb-2026-fallback" });
      }
      return res.status(502).json({ error: "Gemini API error" });
    }

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return res.status(200).json({ answer: formatSafeAnswerHtml(answer) });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}
