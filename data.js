/* =====================================================================
   PORTFOLIO CONFIG — this is the only file you need to edit.
   ---------------------------------------------------------------------
   • Add a project:   copy one object in `projects` and fill it in.
   • Add a link:      put a URL in its `links` (github / demo / writeup /
                      paper / video). Empty strings are hidden.
   • Add a milestone: copy one object in `timeline`. Entries are sorted
                      by `date` (YYYY-MM) automatically.
   • Tie a project to the timeline: give the timeline entry
                      `project: "<project id>"` and it shows the links.
   ===================================================================== */

window.PORTFOLIO = {
  person: {
    name: "Atharva Nagare",
    shortName: "Atharva",
    role: "Software Engineer · Financial Systems",
    location: "Pune, India",
    timezone: "Asia/Kolkata",           // used by the local-time card
    photo: "",                          // optional, e.g. "assets/me.jpg" (square works best)
    // Intro on the entry page, first person. Each string is a paragraph.
    bio: [
      "Hi, I'm <b>Atharva Nagare</b>, a software engineer who builds financial systems.",
      "At Principal Financial Group I work on the cloud systems behind its asset management business: daily money movement across 442 mutual funds, and a mainframe-to-Snowflake migration handling about 1.3M records a day.",
      "After years of moving the numbers, I want to understand them. I'm applying for a master's in finance, financial engineering or computer science for Fall 2027.",
      "Outside work I host a weekend run club, play football, and build AI tools for personal finance.",
    ],
    email: "atharvanagare123@gmail.com",
    links: {
      github: "https://github.com/atharva240602",
      linkedin: "https://www.linkedin.com/in/atharva-nagare-109028210/",    // Blank = hidden.
    },
    now: {
      text: "Software Engineer at Principal Financial Group",
      sub: "Applying to Fall 2027 master's programmes",
      updated: "Dec 2026",
    },
  },

  // GitHub section: repos load live from the public GitHub API.
  github: {
    username: "atharva240602",
    hideForks: true,
    hide: ["wadExam", "WADL"],          // repo names to leave out
    pin: ["market-maker", "option-pricer", "finsight"],                  // shown first, highlighted
  },

  // CV viewer. The on-site CV is generated from this file.
  // Optionally add a PDF (e.g. "assets/Atharva_Nagare_CV.pdf"): it gets its
  // own "PDF" tab and a Download button.
  cv: {
    pdf: "",
    summary:
      "Software engineer with 2.5+ years building production financial systems at Principal Financial Group: serverless AWS, Snowflake and secure data pipelines for asset management. Applying to graduate study in finance, financial engineering and computer science.",
    education: [
      { when: "2020 — 2024", title: "B.E. Information Technology", org: "Pune Institute of Computer Technology (SPPU)", note: "CGPA 8.38 · O grades in Engineering Mathematics I & II" },
      { when: "2018 — 2020", title: "Higher Secondary (12th)", org: "Maharashtra State Board", note: "88.62% · MHT-CET state rank 253 of ~176,000" },
    ],
  },

  // Quiet facts on the entry page.
  highlights: [
    { value: "442", label: "mutual funds on my daily pipeline" },
    { value: "1.3M", label: "records / day migrated to the cloud" },
    { value: "99.9%", label: "uptime, 5-min SLA" },
    { value: "#253", label: "state rank, top 0.15%" },
  ],

  mission: {
    title: "The mission",
    statement:
      "Finance runs on software, but too few of the people who build that software understand the products it moves, and too few of the people who design those products can build. I want to be fluent in both: to build the quantitative, AI-driven systems that help asset managers make better decisions, and eventually to lead the teams that build them.",
    pillars: [
      { icon: "◆", title: "Engineer", text: "Production-grade, zero-data-loss systems on AWS and Snowflake, built for a Fortune 500 asset manager." },
      { icon: "∑", title: "Quant", text: "Time-series models, stochastic thinking and the derivatives theory I'm now pursuing formally." },
      { icon: "◎", title: "Builder", text: "Ship it, measure it, cite the source. Every project here grounds its answers in real data." },
    ],
  },

  /* ------------------------------------------------------------------
     TIMELINE — each entry is a chapter. Fields:
       date (YYYY-MM, used for sorting), when (label shown), kind
       (work | education | project | award | life | next), title, org,
       mission (one line that sums up the chapter), points [],
       tags [], project (optional id from `projects`)
     ------------------------------------------------------------------ */
  timeline: [
    {
      date: "2020-06",
      when: "2020",
      kind: "award",
      title: "Rank 253 of ~176,000",
      org: "Maharashtra engineering entrance (MHT-CET)",
      mission: "The first time I learned that disciplined preparation compounds.",
      points: [
        "Placed in the top 0.15% of the state, earning a seat at one of Maharashtra's most competitive computer engineering institutes.",
        "Finished 12th grade with 88.62% after 88.80% in 10th grade.",
      ],
      tags: ["Mathematics", "Physics", "Chemistry"],
    },
    {
      date: "2020-08",
      when: "2020 — 2024",
      kind: "education",
      title: "B.E. Information Technology",
      org: "Pune Institute of Computer Technology (SPPU)",
      mission: "Learn to turn mathematics into machines that work.",
      points: [
        "Graduated with a CGPA of 8.38 and Outstanding (O) grades in Engineering Mathematics I and II.",
        "Used Lagrange interpolation to fill gaps in campus power-load data and a least-squares parabola to forecast electricity penalties.",
        "Took Cloud Computing, Distributed Systems, High-Performance Computing and DevOps, which became the backbone of my engineering work.",
        "Started during the first Covid wave and taught myself much of the curriculum online.",
      ],
      tags: ["Algorithms", "Distributed Systems", "Engineering Maths", "HPC"],
    },
    {
      date: "2021-01",
      when: "2 years",
      kind: "life",
      title: "Student Coordinator, INC Tech Fest",
      org: "PICT · national-level student tech fest",
      mission: "Lead people under pressure, then automate what broke.",
      points: [
        "Helped coordinate the fest for two years, across participants, judges and exhibition logistics.",
        "Saw first-hand how much of the judging operation ran on manual effort, which became the problem my capstone project solved.",
        "Represented my school and club in football competitions across Maharashtra, volunteered for animal shelters ResQ and Pawga, and took part in MUNs.",
      ],
      tags: ["Leadership", "Operations", "Football"],
    },
    {
      date: "2022-08",
      when: "2022",
      kind: "project",
      title: "Can a model see the market move?",
      org: "Independent quantitative research",
      mission: "My first question about markets that code could test.",
      points: [
        "Pulled historical prices from Nasdaq's REST APIs and fitted ARIMA, SARIMA and SARIMAX models to forecast prices and flag anomalous moves.",
        "Built an LSTM anomaly detector with a standard-deviation threshold, then checked each flag against earnings calls and company news.",
        "Some flags lined up with earnings; many matched no event. I learned that a model's output is a hypothesis, not a strategy.",
      ],
      tags: ["Time Series", "ARIMA", "LSTM", "Keras"],
      project: "market-anomaly",
    },
    {
      date: "2023-01",
      when: "2023",
      kind: "project",
      title: "Face Emotion Detection",
      org: "Deep learning · selected for college exhibition",
      mission: "If the data doesn't represent the people, build the data.",
      points: [
        "Built a YOLOv8 emotion-detection system and created our own dataset after finding that Indian faces were under-represented in public datasets.",
        "Selected for exhibition at PICT.",
      ],
      tags: ["YOLOv8", "Computer Vision", "Dataset Design"],
      project: "face-emotion",
    },
    {
      date: "2023-08",
      when: "2023 — 2024",
      kind: "project",
      title: "Capstone: AI-run Tech Fest Platform",
      org: "SaaS · used to run INC at PICT",
      mission: "Replace a room full of spreadsheets with one intelligent system.",
      points: [
        "Fine-tuned a SciBERT transformer to classify student projects by research domain.",
        "Fed those classifications into a resource-allocation algorithm that matched judges to projects and generated the exhibition schedule.",
        "Built an LLM-powered chatbot that answered participant and judge queries from live MongoDB data.",
        "The system was accepted and used to run the college's flagship tech fest.",
      ],
      tags: ["NLP", "SciBERT", "LLMs", "Optimisation", "MongoDB"],
      project: "techfest",
    },
    {
      date: "2024-01",
      when: "Jan — Jun 2024",
      kind: "work",
      title: "Software Engineer Intern",
      org: "Principal Financial Group · Global Capability Centre",
      mission: "Learn how a Fortune 500 asset manager moves its data.",
      points: [
        "Built Informatica PowerCenter ETL workflows that map, aggregate and load raw financial files into the data warehouse, which introduced me to the medallion architecture.",
        "Delivered SQL views and Power BI dashboards for business reporting.",
        "Wrote Java Selenium test suites and wired them into the CI/CD pipeline to guard business-critical UI workflows.",
        "Converted to a full-time offer.",
      ],
      tags: ["Informatica", "SQL", "Power BI", "Selenium", "CI/CD"],
    },
    {
      date: "2024-06",
      when: "Jun 2024 — Present",
      kind: "work",
      title: "Software Engineer",
      org: "Principal Financial Group · Asset Management Technology",
      mission: "Keep the money correct, keep it on time, and make the system smarter every quarter.",
      points: [
        "Engineer on a SEV-1 serverless AWS application (Lambda, S3) that processes four daily money-movement files across 442 mutual funds, holding 99.9% availability under a 5-minute SLA with zero financial data loss.",
        "Designed and led the migration of a legacy COBOL + DB2 mainframe batch pipeline to a cloud-native AWS → Snowflake platform (S3, Glue, Snowpipe), replacing overnight batches with near-real-time ingestion of ~1.3M shareholder-activity records a day across 6 file types.",
        "Architected an event-driven notification system (Lambda, SNS, SQS) that turns raw trade data into real-time model updates for SMA and UMA accounts, removing all manual effort from the downstream workflow.",
        "Built field-level encryption, tokenisation and automated 90-day key rotation with HashiCorp Vault, keeping sensitive investor data compliant without breaking referential integrity.",
        "Automated cash sourcing within funds of funds. That project showed me what I didn't yet understand about the products, and is a big reason I'm applying to graduate school.",
        "Received 2 Spot Awards for impact.",
      ],
      tags: ["AWS Lambda", "Snowflake", "Glue", "SNS/SQS", "HashiCorp Vault", "Python"],
    },
    {
      date: "2025-06",
      when: "2025 — Present",
      kind: "life",
      title: "Host, Weekend Run Club",
      org: "Pune",
      mission: "Consistency is a strategy.",
      points: ["Host a weekly community run that has met every weekend since mid-2025."],
      tags: ["Community", "Leadership"],
    },
    {
      date: "2025-12",
      when: "Dec 2025",
      kind: "project",
      title: "UPI Spend Intelligence",
      org: "Personal finance · AI document intelligence",
      mission: "Give a billion-user payment network a brain for the individual.",
      points: [
        "Parses and standardises UPI transaction messages from GPay, PhonePe and Paytm into one ledger.",
        "An LLM classification layer sorts spending into 15+ categories with over 90% accuracy.",
        "A serverless AWS pipeline (Lambda, S3, Glue, Athena) feeds anomaly alerts and weekly insight dashboards.",
      ],
      tags: ["GenAI", "AWS", "Athena", "Snowflake", "Fintech"],
      project: "upi-intel",
    },
    {
      date: "2026-03",
      when: "Mar 2026",
      kind: "project",
      title: "FinSight: GenAI Financial Analyst",
      org: "RAG + SQL over Indian mutual funds",
      mission: "An AI analyst whose numbers never come from its imagination.",
      points: [
        "Ask questions in plain English about Indian mutual funds and funds of funds, and get answers with citations to the exact file and page they came from.",
        "A router sends each question to text-to-SQL over AMFI NAV history and computed returns, to retrieval over factsheets in ChromaDB, or to both.",
        "An LLM extracts AUM, expense ratios, holdings and FoF underlyings, each stored with the page it came from. An offline mode runs with no API key at all.",
      ],
      tags: ["RAG", "LangChain", "ChromaDB", "FastAPI", "Claude API", "SQLite"],
      project: "finsight",
    },
    {
      date: "2026-12",
      when: "Dec 2026",
      kind: "project",
      title: "Option Pricer",
      org: "Derivatives pricing in C++ and WebAssembly",
      mission: "Price it three ways, then check it against the market.",
      points: [
        "Built a C++17 library that prices European, American and Asian options with Black–Scholes, binomial trees and Monte Carlo, with Greeks and implied volatility, covered by 35 unit tests.",
        "Parallelised the Monte Carlo engine to 227M paths a second on 16 threads, 11.8x faster than one, with antithetic and control variates to cut the error.",
        "Tested it on real SPY option quotes. After adjusting for early exercise, call and put implied volatilities agreed within the bid–ask spread at all 30 strikes checked.",
        "The same C++ runs in the browser through WebAssembly, with a tab that shows the working behind each price.",
      ],
      tags: ["C++17", "WebAssembly", "Monte Carlo", "Black–Scholes", "Derivatives"],
      project: "option-pricer",
    },
    {
      date: "2026-12",
      when: "Dec 2026",
      kind: "project",
      title: "Twoway: Market-Making Simulator",
      org: "Market microstructure for Indian markets",
      mission: "Quote both sides, then find out who you were trading with.",
      points: [
        "Built a C++17 exchange simulator with a price-time order book, informed and uninformed traders, and NSE tick sizes and charges. It runs in the browser through WebAssembly.",
        "Splits every rupee of P&L into spread capture, adverse selection, inventory, closing cost and charges.",
        "Tested four quoting strategies over 3,000 simulated days not used for tuning. On the mid-cap share, the flow-aware bot averaged ₹802 a day after charges, against ₹404 for inventory skew and a loss of ₹825 for a fixed spread.",
        "Deployed on Cloudflare Workers with a D1 database. The server replays every ranked round to verify its score, and an options page analyses NSE option chains with my C++ pricer.",
      ],
      tags: ["C++17", "WebAssembly", "Market Microstructure", "React", "Cloudflare Workers"],
      project: "twoway",
    },
    {
      date: "2027-08",
      when: "Fall 2027",
      kind: "next",
      title: "Master's: where engineering meets finance",
      org: "MS Finance · Financial Engineering · Computer Science",
      mission: "Learn the why behind every number I've moved.",
      points: [
        "Formal training in derivatives, stochastic calculus and financial machine learning to put my time-series work on a rigorous footing.",
        "Bring three years of production financial engineering into the classroom, the student-managed fund and the research lab.",
      ],
      tags: ["Derivatives", "Financial ML", "Risk", "Portfolio Theory"],
    },
  ],

  /* ------------------------------------------------------------------
     PROJECTS — shown as cards. `featured: true` makes a card larger.
     links: any of github / demo / writeup / paper / video (blank = hidden)
     status: "live" | "building" | "archived"
     ------------------------------------------------------------------ */
  projects: [
    {
      id: "twoway",
      title: "Twoway",
      year: "2026",
      featured: true,
      status: "live",
      blurb: "A market-making simulator for Indian markets. Quote against informed and uninformed traders for one simulated day, then see how much you earned from the spread and lost to adverse selection. Includes an NSE option chain analyser.",
      stack: ["C++17", "WebAssembly", "React", "TypeScript", "Cloudflare Workers", "D1"],
      links: { github: "https://github.com/atharva240602/market-maker", demo: "https://twoway.atharvanagare123.workers.dev" },
    },
    {
      id: "option-pricer",
      title: "Option Pricer",
      year: "2026",
      featured: true,
      status: "live",
      blurb: "A C++ derivatives pricer that runs in your browser. Prices European, American and Asian options with Black–Scholes, binomial trees and Monte Carlo, and checks itself against real option quotes.",
      stack: ["C++17", "WebAssembly", "JavaScript", "CMake", "GoogleTest"],
      links: { github: "https://github.com/atharva240602/option-pricer", demo: "https://atharva240602.github.io/option-pricer/" },
    },
    {
      id: "finsight",
      title: "FinSight",
      year: "2026",
      featured: true,
      status: "live",
      blurb: "A GenAI financial analyst for Indian mutual funds. It answers in plain English, grounds every number in SQL and cites every document chunk to the page.",
      stack: ["Python", "LangChain", "ChromaDB", "FastAPI", "Claude API", "SQLite"],
      links: { github: "https://github.com/atharva240602/finsight", demo: "", writeup: "" },
    },
    {
      id: "upi-intel",
      title: "UPI Spend Intelligence",
      year: "2025",
      featured: true,
      status: "live",
      blurb: "Turns raw UPI messages from three payment apps into a categorised, anomaly-aware personal finance dashboard.",
      stack: ["Python", "AWS Lambda", "Glue", "Athena", "Snowflake", "LLMs"],
      links: { github: "", demo: "" },
    },
    {
      id: "techfest",
      title: "AI Tech Fest Platform",
      year: "2024",
      status: "archived",
      blurb: "SciBERT project classification, judge allocation and an LLM chatbot, used to run PICT's flagship tech fest.",
      stack: ["SciBERT", "NLP", "MongoDB", "Optimisation"],
      links: { github: "" },
    },
    {
      id: "market-anomaly",
      title: "Market Anomaly Lab",
      year: "2022",
      status: "archived",
      blurb: "ARIMA / SARIMA / SARIMAX forecasting and LSTM anomaly detection on Nasdaq price history, cross-checked against earnings events.",
      stack: ["Python", "statsmodels", "Keras", "Nasdaq API"],
      links: { github: "" },
    },
    {
      id: "face-emotion",
      title: "Face Emotion Detection",
      year: "2023",
      status: "archived",
      blurb: "YOLOv8 emotion recognition trained on a custom dataset built to represent Indian faces. Exhibited at PICT.",
      stack: ["YOLOv8", "PyTorch", "Computer Vision"],
      links: { github: "" },
    },
    {
      id: "student-perf",
      title: "Student Performance Indicator",
      year: "2022",
      status: "archived",
      blurb: "A Flask ML web app that predicts student performance from academic and demographic features, built with modular logging and exception handling.",
      stack: ["Flask", "scikit-learn"],
      links: { github: "" },
    },
  ],

  skills: {
    "Cloud & Data": ["AWS Lambda", "S3", "Glue", "Athena", "SNS / SQS", "Snowflake", "Snowpipe", "Informatica"],
    "AI / ML": ["LLMs & RAG", "LangChain", "ChromaDB", "Transformers", "LSTM", "YOLOv8", "Time-series (ARIMA family)"],
    "Engineering": ["Python", "Java", "C++", "SQL", "FastAPI", "Flask", "CI/CD", "Selenium", "HashiCorp Vault"],
    "Finance": ["Option pricing", "Market making", "Mutual funds & FoFs", "SMA / UMA", "Money movement", "NAV & returns", "Regulatory data security"],
  },

  certifications: [
    "Deep Learning Specialization · Coursera",
    "Blockchain Technology Fundamentals & Hands-on Applications · PICT",
    "2× Spot Award · Principal Financial Group",
  ],
};
