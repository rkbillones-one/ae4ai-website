/* AE4AI site content. Edit these arrays to update the site; pages render from them. */

/* Working groups. Member counts are computed from members.js at load. */
window.AE4AI_WG = [
  { id: "GOV", name: "AI Governance", color: "blue",
    lead: "Raphaël Weuts (Belgium) · Robert Kerwin Billones (Philippines)",
    focus: "Shared standards for data and algorithms, foresight-led regulation, and the university as a neutral bridge between regulators, industry and society.",
    action: "Proposed an Asia-Europe Policy Centre for AI Governance: expert exchanges on AI safety, analysis of jobs at risk, policy briefs and awareness events.",
    output: "White Paper on AI Governance (2025) · Open letter to Members of the European Parliament (Sept 2025)" },
  { id: "EDU", name: "AI in Education", color: "orange",
    lead: "Monika Sońta (Poland) · Rahul Bhandari (India) · Vicente Pitogo (Philippines)",
    focus: "Equitable AI learning, including low-code and no-code skills, universities leading public up- and reskilling, and flexible, collaborative teaching.",
    action: "Proposed a self-paced AI literacy course with local-language, train-the-trainer options and certification, plus a partnership and funding platform.",
    output: "White Paper on AI in Education (2025) · Micro-credential prototypes (ASEFInnoLab6, Manila 2025)" },
  { id: "SD", name: "AI for Sustainable Development", color: "teal",
    lead: "Sharina Yunus (Brunei Darussalam) · Yang Bong (United Kingdom)",
    focus: "Directing AI toward the UN SDGs, environmentally responsible AI that accounts for its carbon footprint, and socially inclusive, trustworthy systems.",
    action: "Proposed a virtual AI4SDG Asia-Europe open platform to showcase projects, courses, data sharing and best-practice forums.",
    output: "White Paper on AI for Sustainable Development (2025) · Public event “AI for the Common Good” (Nottingham, 2026)" },
  { id: "LL", name: "AI for Lifelong Learning", color: "violet",
    lead: "Newest working group",
    focus: "How universities can support equitable lifelong learning, reskilling and recognition of learning through AI, for adult and non-traditional learners.",
    action: "Builds on the ASEFInnoLab6 micro-credential work and the ASEFInnoLab7 paper on policy reforms for AI-enabled lifelong learning.",
    output: "Contributions to ASEFInnoLab7 White Paper 4 (2026)" }
];

/* 2025 white papers (ASEFInnoLab5). */
window.AE4AI_WP2025 = [
  { id: "gov", wg: "GOV", title: "AI Governance", cover: "assets/cover-gov.jpg", pages: 13,
    full: "White Paper for Universities on Navigating Artificial Intelligence Innovation Ecosystems in the area of AI Governance",
    leads: ["Raphaël Weuts — KU Leuven, Belgium", "Robert Kerwin Billones — De La Salle University, Philippines"],
    contributors: ["Johannes Bleher", "Pawel Pujszo", "Rozanne Tuesday Flores", "Zsolt Almási", "Guo Xuanyang", "Jerrold Soh"],
    summary: "Universities must lead in setting the direction of AI, act as a guiding voice on advanced AI risks, and anchor cross-border collaboration on AI policy. The paper plans for four futures: a new AI winter, sustained progress, near human-level AI, and AI beyond the human baseline.",
    points: ["Six principles: transparency, accountability, safety and reliability, fairness and inclusivity, social impact, flexibility", "Scenario-specific actions, stakeholders and measurable steps for university leaders", "HEIs as neutral bridges and certifiers of ethical AI practice"],
    pdf: "docs/AE4AI_WhitePaper_AI-Governance_2025.pdf",
    url: "https://asef.org/publications/asefinnolab-white-paper-governance/" },
  { id: "edu", wg: "EDU", title: "AI in Education", cover: "assets/cover-edu.jpg", pages: 15,
    full: "White Paper for Universities Navigating Artificial Intelligence Innovation Ecosystems in the area of AI in Education",
    leads: ["Monika Sońta — Kozminski University, Poland", "Vicente Pitogo — Caraga State University, Philippines"],
    contributors: ["Ummuhan Bardak", "Lafifa Jamal", "Francesco Sanasi", "Chee Kin Boey", "Pushpanadham Karanam", "Suphichaya Suppipat", "Chen Hui", "Urszula Lis", "Matteo Testa", "Jessica Chagnard", "Vera Lucke", "Bundit Thipakorn", "Paula Elksne-Reviliņa", "Bartlomiej Moniak", "Yang Junfeng", "Stefanie Engert", "Aida Nuranova", "Yong Yoon", "Balázs Horváth", "Ram B. Ramachandran"],
    summary: "Universities should treat AI as a catalyst for academic innovation and build their own socio-technical capacity rather than relying only on outside expertise, with faculty, students and administrative staff each given a defined role.",
    points: ["Three bold moves: personalised-learning technology, infrastructure, and empowered people", "Six key actions, from a university-backed AI network to redesigned rankings", "Governing frameworks for human-AI collaboration and student wellbeing"],
    pdf: "docs/AE4AI_WhitePaper_AI-in-Education_2025.pdf",
    url: "https://asef.org/publications/asefinnolab-white-paper-education/" },
  { id: "sd", wg: "SD", title: "AI for Sustainable Development", cover: "assets/cover-sd.jpg", pages: 15,
    full: "White Paper for Universities on Navigating Artificial Intelligence Innovation Ecosystems in AI for Sustainable Development",
    leads: ["Yang Bong — University of Nottingham, United Kingdom", "Sharina Yunus — Universiti Teknologi Brunei, Brunei Darussalam"],
    contributors: ["Rashikala Weerawarna", "Roman Senkerik", "Rui Tan", "Tehreem Masood", "Thomas Leoni", "Timothy Wawn", "Vanessa Camilleri"],
    summary: "With only 17% of SDG targets on track for 2030, universities are well placed to turn AI into SDG impact. Consultations across the AE4AI network show institutions ranging from established leaders to emerging adopters.",
    points: ["Bold Move 1: align ranking metrics with SDG impact", "Bold Move 2: stop competing, start collaborating", "Bold Moves 3–5: future-ready curricula, open AI-SDG data, lifelong faculty learning"],
    pdf: "docs/AE4AI_WhitePaper_AI-for-Sustainable-Development_2025.pdf",
    url: "https://asef.org/publications/asefinnolab-white-paper-sustainable-development",
    doi: "https://doi.org/10.25878/QWXR-RP84" }
];

/* 2026 white paper collection (ASEFInnoLab7). */
window.AE4AI_WP2026 = [
  { n: 1, p: 13, title: "Bridging the AI Divide in Higher Education through Asia–Europe Cooperation", authors: ["Shen Yi", "Zhang Shuyan", "Robert Kerwin Billones", "Lafifa Jamal", "Rachel Tan", "Ramneek Athwal", "Yang Xiuzhen"], take: "The divide has moved from access to capacity: governance, literacy and talent, infrastructure, and social and cultural gaps. Only 19% of HEIs have formal AI policies." },
  { n: 2, p: 27, title: "AI for Whose Good? A Governance Framework for University Investment in AI with Underserved Communities", authors: ["Yang Bong", "Neelima Sailaja", "Minjia Chen", "Devisakti Annamali", "Jin Tada", "Leïla Cellérier", "Muhammad Zahid Iqbal", "Vicente Pitogo"], take: "Universities should make explicit whose good their AI serves, using teaching, research and community engagement to co-create AI with communities." },
  { n: 3, p: 39, title: "The Need for a Contextualised Competence Framework for GenAI in Higher Education", authors: ["Daniel Burgos", "Radwan Eskhita", "Favour Borokini", "Xaysavath Soukchaleun", "Fernaz Narin Nur", "Rafis Abazov"], take: "GenAI serves the common good only through purposeful, clustered adoption, with role-specific competences for students, faculty, management and support staff." },
  { n: 4, p: 51, title: "What policy reforms are needed to enable universities to support equitable lifelong learning and reskilling through AI?", authors: ["Lampros Stergioulas", "Cinta Gallent-Torres", "Munir Moosa Sewani", "Anshumaan Goel", "Katerina Makri", "David Timis"], take: "AI-enabled lifelong learning is a governance challenge. Six policy functions, from funding and credential recognition to offerings beyond degrees." },
  { n: 5, p: 69, title: "Humanising Learning in the Age of AI: Policy Conditions for Pedagogy, Assessment and Learner Formation", authors: ["Mira Kartiwi", "Andri Ioannou", "Zainal Abidin Bin Sanusi", "Aneela Yasmin", "Joey Aviles", "Bogna Liziniewicz", "Vanessa Camilleri"], take: "Move from policing AI-produced work to supporting learner formation, with process-based assessment and proportionate, risk-based oversight." },
  { n: 6, p: 81, title: "Cross-Regional Generative AI Governance in Higher Education: From Reactive Policies to Coherent Institutional Frameworks", authors: ["Shalinka Jayatilleke", "Akhtar Jalbani", "Rashikala Weerawarna", "Sunyub Kim", "Julija Mironova", "Andrea Mascolo"], take: "A five-tier maturity model with 56 indicators across six domains, tested with 12 HEIs (scores 30–71/100) and offered as a public self-assessment tool." },
  { n: 7, p: 95, title: "Why Open Education Matters More Than Ever Before: Co-creating SDG-informed Open Education with Trusted AI across the Asia-Europe Axis", authors: ["João Pita Costa", "Anja Polajnar", "Davor Orlič", "Ebba Ossiannilsson", "Joost Groot Kormelink", "Ajita Deshmukh", "Chetanpal Singh", "Weiyao Meng"], take: "Open Education as public knowledge infrastructure for the AI era, and a proposed Asia–Europe University Sandbox for AI, open education and the SDGs." },
  { n: 8, p: 111, title: "Universities as Catalysts for Aligning AI Innovation with the Sustainable Development Goals", authors: ["Sharina Yunus", "Francesco Amighetti", "Emese Belenyesi", "Nimisha Parashar", "Muhammad Sohail", "Nur Lisa Zaharin"], take: "A two-stage diagnostic of 12 universities: seven showed broad AI and SDG activity, but only one showed a strong public implementation pathway." },
  { n: 9, p: 125, title: "A Framework for University Leaders to Choose Strategic AI Policy Postures: A Sandbox, An Accelerator, A Bridge and A Futures Architect / Policy Advocate", authors: ["Spriha Bhandari", "Tejpavan Gandhok", "Zeynep Yaradanakul", "Marion Lux Castro", "Pavlos Panagiotidis", "Antonio Pelegrina Jimenez", "Rustam Shariq Mujtaba"], take: "Four strategic postures that help a university decide its role in a specific AI application rather than a whole domain." }
];

/* ASEFInnoLab editions. */
window.AE4AI_EDITIONS = [
  { ed: 1, when: "Mar–May 2021", theme: "AI Innovation Ecosystems", where: "Online", partners: "Fudan University · APRU", url: "https://asef.org/projects/asefinnolab1/" },
  { ed: 2, when: "Nov–Dec 2021", theme: "Universities' Role in AI Innovation Ecosystems", where: "Online", partners: "Fudan University · RTU Riga Business School · APRU", url: "https://asef.org/projects/asefinnolab2/" },
  { ed: 3, when: "Jun–Jul 2023", theme: "Advancing Teaching AI Skills and Entrepreneurship", where: "Online", partners: "Fudan University · RTU Riga Business School", url: "https://asef.org/projects/3rd-asef-higher-education-innovation-laboratory-asefinnolab3/" },
  { ed: 4, when: "23–28 Oct 2023", theme: "Universities' Role in Teaching AI Skills and Entrepreneurship", where: "Shanghai, China", partners: "Fudan University · Shanghai Forum", url: "https://asef.org/projects/4th-asef-higher-education-innovation-laboratory-asefinnolab4/",
    ae4ai: "AE4AI Network launched with a Joint Statement of 20 founding members (26 Oct 2023).",
    links: [["Launch news", "https://asef.org/news/asefinnolab4-launches-the-asia-europe-for-artificial-intelligence-ae4ai-network/"], ["Joint Statement (PDF)", "https://asef.org/wp-content/uploads/2023/10/231028_AE4AI-Draft-Joint-Statement.pdf"]] },
  { ed: 5, when: "May–Oct 2024", theme: "Universities' Role in AI Innovation Ecosystems", where: "Online · Shanghai, China", partners: "Fudan University · DAAD · ASEM Education Secretariat · AE4AI", url: "https://asef.org/projects/innolab5/",
    ae4ai: "134 participants from 31 countries. Outputs: 16 position papers (28 Nov 2024) and three white papers on AE4AI's thematic areas (19 Feb 2025).",
    links: [["Position papers", "https://asef.org/publications/asefinnolab5-positionpapers-publication"]] },
  { ed: 6, when: "May–Dec 2025", theme: "Universities' Role in Developing Skills for an AI-Powered Future", where: "Online · Shanghai · Manila · Košice", partners: "Fudan University · De La Salle University · Pavol Jozef Šafárik University", url: "https://asef.org/projects/asefinnolab6/",
    ae4ai: "212 participants from 39 countries in 25 teams. AE4AI members took part online and onsite, producing academic papers for Springer and micro-credential prototypes.",
    links: [["Manila conference", "https://asef.org/news/asefinnolab6-conference-manila/"], ["Springer proceedings", "https://link.springer.com/book/9789819257430"]] },
  { ed: 7, when: "Feb–Nov 2026", theme: "The Role of Universities in Advancing AI for Good", where: "Online · Shanghai · Nottingham", partners: "Fudan University · University of Nottingham · IRCAI · IAU · UN IGF · DAAD · AES · AE4AI", url: "https://asef.org/projects/asefinnolab7/",
    ae4ai: "About 60 experts in nine white paper teams; conference at the University of Nottingham (24–29 Aug 2026); collection launched at the IAU 17th General Conference in Perth (Nov 2026).",
    links: [["Conference news", "https://asef.org/news/asefinnolab7-conference/"]] }
];

/* InnoLab6 detail */
window.AE4AI_IL6 = {
  stops: [
    { city: "Shanghai", country: "China", when: "14–17 Oct 2025", host: "Fudan University", what: "Academic paper presentations and peer review. 24 cohort members co-created the Shanghai Manifesto, a 13-principle call to action." },
    { city: "Manila", country: "Philippines", when: "3–7 Nov 2025", host: "De La Salle University", what: "Micro-credential design track with 25 participants from 21 countries, closing with a conference on AI Governance and Safety." },
    { city: "Košice", country: "Slovakia", when: "2–5 Dec 2025", host: "Pavol Jozef Šafárik University", what: "Interdisciplinary paper presentations with the ASEM Education Expert Group on Digitalisation and AI, and the Košice Manifesto." }
  ],
  micro: [
    "Micro-credential for Real-Life Learning, Supporting Lifelong Learners Beyond the Classroom",
    "Living AI: A Sandbox for Tomorrow's Applications & Today's Improvements",
    "Accelerating Digital Research Methods in Higher Education: Ethical and Practical AI Integration",
    "AI & Digital Ethics: A Micro-credential Program for Responsible Innovation & Trustworthy AI",
    "Fraud Risk Management: Theory and Practice in the AI-Powered Higher Education Environment",
    "Digital Transformation and Industry 5.0: A Joint Contribution from Asian and European AI (Augmented Intelligence)",
    "Incorporating AI Tools in Teaching and Assessment"
  ]
};

/* Founding members, as listed on the original AE4AI site. */
window.AE4AI_FOUNDERS = [
  ["Australia", "Akhtar Ali Jalbani"], ["Belgium", "Raphaël Weuts"], ["Brunei Darussalam", "Sharina Yunus"], ["China", "Shen Yi"], ["China", "Fan Weiwei"],
  ["Finland", "Andres Peña Archila"], ["India", "Rahul Bhandari"], ["Indonesia", "Iwan Adhicandra"], ["Indonesia", "Edi Triono Nuryatno"],
  ["Latvia", "Katerina Cernavska"], ["Latvia", "Claudio Rivera"], ["Latvia", "Paula Elksne-Revelina"], ["Netherlands", "Lampros Stergioulas"],
  ["Philippines", "Robert Kerwin Billones"], ["Philippines", "Vicente Pitogo"], ["Philippines", "Orland Tubola"], ["Poland", "Monika Sońta"],
  ["Slovakia", "Renata Bacarova"], ["United Kingdom", "Yang Bong"], ["United Kingdom", "Minjia Chen"], ["Viet Nam", "Ha Le Thu Hoai"],
  ["ASEF", "Reka Tozsa"], ["ASEF", "Cleo Cachapero"], ["ASEF", "Miguel Pangalangan"]
];

/* Thought leadership & activities.
   d = ISO date for sorting; when = date as displayed; time = posting time (GMT+8);
   reads = read count; mins = reading time. Times and read counts are SAMPLE values:
   replace them with your CMS / analytics figures (see SAMPLE_METRICS flag in index.html). */
window.AE4AI_INSIGHTS = [
  { d: "2026-12-17", when: "17 Dec 2026 · forthcoming", time: "10:00", reads: 412, mins: 3, type: "Publication", wg: ["EDU", "GOV", "SD"],
    title: "The Role of Universities in an AI-Driven Future: From Strategy to Skill Building",
    who: "Co-edited by Claudio Rivera, Lafifa Jamal, Renata Bacarova, Lampros Stergioulas, Robert Kerwin Billones, Johannes Bleher, Thomas Leoni and others",
    sum: "The ASEFInnoLab6 conference proceedings in Springer's Lecture Notes in Educational Technology series, collecting the academic papers developed by mixed Asia-Europe teams in Shanghai and Košice.",
    url: "https://link.springer.com/book/9789819257430", src: "Springer Nature" },
  { d: "2026-11-03", when: "Nov 2026", time: "09:30", reads: 1864, mins: 6, type: "Publication", wg: ["GOV", "EDU", "SD", "LL"], featured: true,
    title: "Nine new white papers on the role of universities in advancing AI for good",
    who: "ASEFInnoLab7 white paper teams, with AE4AI members among the leads and authors",
    sum: "Launched at the IAU 17th General Conference in Perth, the collection covers the AI divide, community-centred AI investment, GenAI competences, lifelong learning, humanised assessment, GenAI governance maturity, open education and strategic policy postures.",
    url: "https://asef.org/projects/asefinnolab7/", src: "Asia-Europe Foundation", link: "#white-papers" },
  { d: "2026-10-07", when: "7 Oct 2026", time: "20:15", reads: 936, mins: 6, type: "Article", wg: ["GOV"],
    title: "Universities should lead on AI governance, not wait for it",
    who: "Robert Kerwin Billones · De La Salle University",
    sum: "Six principles and eight actions for higher education institutions, drawn from the AE4AI white paper on AI governance, and why they matter after 2026's governance developments.",
    url: "https://rkbillones.com/universities-and-ai-governance.html", src: "rkbillones.com" },
  { d: "2026-10-07", when: "7 Oct 2026", time: "19:40", reads: 588, mins: 4, type: "Article", wg: ["GOV", "SD"],
    title: "AI's last mile is a people problem",
    who: "Robert Kerwin Billones · De La Salle University",
    sum: "A five-layer map of the AI value chain showing where AI projects stall for companies, agencies and universities, and what it takes to get them over the line.",
    url: "https://rkbillones.com/ai-last-mile-is-a-people-problem.html", src: "rkbillones.com" },
  { d: "2026-08-28", when: "28 Aug 2026", time: "17:00", reads: 703, mins: 3, type: "Event", wg: ["SD"],
    title: "AI for the Common Good: public event at the University of Nottingham",
    who: "Yang Bong and the ASEFInnoLab7 conference teams",
    sum: "A public forum during the ASEFInnoLab7 White Paper Conference on how AI for sustainable development is governed, who benefits, and what role universities should play, with industry and early-career researcher perspectives.",
    url: "https://www.asiaeurope4ai.org/post/public-event-ai-for-the-common-good-university-of-nottingham", src: "AE4AI" },
  { d: "2026-05-07", when: "Jan–May 2026", time: "14:00", reads: 1215, mins: 4, type: "Training", wg: ["GOV"],
    title: "AI Governance for Higher Education Institutions in Asia: a five-session workshop series",
    who: "Robert Kerwin Billones (programme designer and lead facilitator) with Jerrold Soh · United Board",
    sum: "Five virtual sessions from January to May 2026 reached 70 participants from 21 institutions in 8 countries, who produced 17 institutional AI governance action plans.",
    url: "https://unitedboard.org/programs/digital-content-and-programming/ai-governance-for-higher-education-institutions-in-asia/", src: "United Board" },
  { d: "2026-03-17", when: "17 Mar 2026", time: "11:20", reads: 644, mins: 3, type: "Publication", wg: ["GOV", "EDU"],
    title: "Handbook of Global Philosophies on AI Ethics: Toward Sustainable Futures",
    who: "Co-edited by Ram B. Ramachandran with Naresh Singh · Routledge",
    sum: "A 302-page volume exploring non-Western and global ethical traditions for fair, inclusive AI, with chapters by ASEFInnoLab alumni including Dalma Lilla Dominek and Alex Grech.",
    url: "https://www.routledge.com/Handbook-of-Global-Philosophies-on-AI-Ethics-Toward-Sustainable-Futures/Singh-Ramachandran/p/book/9781032955643", src: "Routledge" },
  { d: "2026-02-03", when: "3 Feb 2026", time: "16:00", reads: 521, mins: 4, type: "Event", wg: ["EDU", "SD"],
    title: "Artificial Intelligence Unscripted: mastering AI's strengths and addressing its weaknesses in higher education",
    who: "Zane Šime, Elizabeth Kasa-Mälksoo, Sara Ciabattoni, with Anja Gengo (UN IGF)",
    sum: "An ASEFInnoLab6 alumni session at Oslo Metropolitan University's SDG Conference 2026 that built on the Shanghai Manifesto: AI's climate footprint, assessment governance, the AI divide and AI literacy.",
    url: "https://www.asiaeurope4ai.org/post/highlights-from-artificial-intelligence-unscripted-the-quest-for-mastering-its-strengths-and-addr", src: "AE4AI" },
  { d: "2025-12-05", when: "2–5 Dec 2025", time: "15:30", reads: 478, mins: 3, type: "Event", wg: ["EDU", "LL"],
    title: "Košice conference and the Košice Manifesto on inclusive, ethical AI dissemination",
    who: "ASEFInnoLab6 teams · hosted by Pavol Jozef Šafárik University",
    sum: "46 participants and resource persons presented interdisciplinary papers and agreed a manifesto on how universities can spread AI inclusively and ethically.",
    url: "https://asef.org/projects/asefinnolab6/", src: "Asia-Europe Foundation" },
  { d: "2025-11-07", when: "3–7 Nov 2025", time: "18:00", reads: 1092, mins: 4, type: "Training", wg: ["EDU", "GOV", "LL"],
    title: "Designing micro-credentials for the AI era in Manila",
    who: "ASEFInnoLab6 teams · hosted by De La Salle University",
    sum: "Seven micro-credential prototypes, from AI and digital ethics to AI tools in teaching and assessment, plus a closing conference on AI governance and safety.",
    url: "https://asef.org/news/asefinnolab6-conference-manila/", src: "Asia-Europe Foundation" },
  { d: "2025-11-07", when: "7 Nov 2025", time: "10:30", reads: 389, mins: 3, type: "Project", wg: ["GOV"],
    title: "Frontiers Champions: AI Governance and Safety in the Philippines",
    who: "Robert Kerwin Billones · Royal Academy of Engineering (UK)",
    sum: "A 2025–2026 project on AI governance and safety capacity in the Philippines, presented at the AI Governance and Safety conference that closed the Manila programme.",
    url: "https://raeng.org.uk/programmes-and-prizes/programmes/international-programmes/frontiers/funding/frontiers-champions/2025-frontiers-champions/", src: "Royal Academy of Engineering" },
  { d: "2025-10-17", when: "14–17 Oct 2025", time: "12:00", reads: 566, mins: 3, type: "Event", wg: ["EDU", "GOV", "SD"],
    title: "Shanghai conference and the 13-principle Shanghai Manifesto",
    who: "ASEFInnoLab6 cohort · co-organised with Fudan University",
    sum: "33 academics and researchers presented and peer-reviewed papers; 24 cohort members co-created a call to action on universities and AI skills.",
    url: "https://asef.org/projects/asefinnolab6/", src: "Asia-Europe Foundation" },
  { d: "2025-09-23", when: "23 Sep 2025", time: "21:00", reads: 2287, mins: 5, type: "Policy", wg: ["GOV"],
    title: "Call to action on European leadership in global agentic AI governance",
    who: "AI Governance Working Group: Johannes Bleher, Raphaël Weuts, Zsolt Almási, Hannah Bleher, Rozanne Tuesday Flores, Pawel Pujszo, Guo Xuanyang, Robert Kerwin Billones",
    sum: "At the European Parliament the working group met MEPs Wouter Beke and Andrea Wechsler and Kai Zenner (office of MEP Axel Voss), presenting an open letter with five action points on AI safety expertise and governance.",
    url: "https://www.asiaeurope4ai.org/post/ae4ai-network-s-gov-working-group-presents-ai-governance-call-to-action-to-members-of-the-european-p", src: "AE4AI", pdf: "docs/AE4AI_AIGov_OpenLetter_EP_Sept2025.pdf" },
  { d: "2025-09-07", when: "7 Sep 2025", time: "08:45", reads: 1340, mins: 8, type: "Publication", wg: ["GOV", "EDU"],
    title: "AI Governance in Higher Education: a course design exploring regulatory, ethical and practical considerations",
    who: "Raphaël Weuts, Johannes Bleher, Hannah Bleher, Rozanne Tuesday Flores, Guo Xuanyang, Pawel Pujszo, Zsolt Almási",
    sum: "A modular, interdisciplinary curriculum that threads ethics, law and policy through the technical stack, linking recurring AI failures to regulatory regimes in the EU and China.",
    url: "https://arxiv.org/abs/2509.06176", src: "arXiv" },
  { d: "2025-08-01", when: "2025", time: "09:00", reads: 806, mins: 10, type: "Publication", wg: ["GOV"],
    title: "AE4AI governance white paper joins the SMU Centre for Digital Law series",
    who: "Raphaël Weuts, Robert Kerwin Billones and co-authors",
    sum: "The ASEFInnoLab white paper on AI governance is available on SSRN, making its four-scenario playbook for universities citable in legal and policy research.",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5419114", src: "SSRN" },
  { d: "2025-05-06", when: "6 May 2025", time: "16:00", reads: 452, mins: 2, type: "Event", wg: ["GOV", "EDU", "SD"],
    title: "First AE4AI General Assembly",
    who: "AE4AI members and working group coordinators",
    sum: "The network's first major virtual gathering after ASEFInnoLab5, taking stock of the white papers and planning working group activity.",
    url: "https://www.asiaeurope4ai.org/", src: "AE4AI" },
  { d: "2025-02-19", when: "19 Feb 2025", time: "15:00", reads: 2015, mins: 5, type: "Publication", wg: ["GOV", "EDU", "SD"],
    title: "Three white papers for university leaders on AI governance, education and sustainable development",
    who: "AE4AI working groups · ASEFInnoLab5",
    sum: "Strategic advice for university leadership with guiding principles, bold moves and recommended actions in each of the network's thematic areas.",
    url: "https://asef.org/projects/innolab5/", src: "Asia-Europe Foundation", link: "#white-papers" },
  { d: "2024-11-28", when: "28 Nov 2024", time: "11:00", reads: 973, mins: 4, type: "Publication", wg: ["GOV", "EDU", "SD"],
    title: "16 position papers on universities' role in AI ecosystems by 2060",
    who: "ASEFInnoLab5 participants, including AE4AI members",
    sum: "A 156-page collection imagining the future role of universities in AI, organised under AI governance, AI in education and AI for sustainable development.",
    url: "https://asef.org/publications/asefinnolab5-positionpapers-publication", src: "Asia-Europe Foundation" },
  { d: "2023-10-26", when: "26 Oct 2023", time: "14:30", reads: 1588, mins: 4, type: "Policy", wg: ["GOV", "EDU", "SD"],
    title: "Joint Statement and launch of the AE4AI Network",
    who: "20 founding members · ASEFInnoLab4, Shanghai",
    sum: "Founding members co-created a statement on universities' role in AI innovation ecosystems, with action lines for AI governance, AI in education and AI for sustainable development.",
    url: "https://asef.org/wp-content/uploads/2023/10/231028_AE4AI-Draft-Joint-Statement.pdf", src: "Asia-Europe Foundation" }
];
