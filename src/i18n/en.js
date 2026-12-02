// English content — translated from src/i18n/pt.js. Keep the same shape when editing.

export default {
  ui: {
    nav: {
      servicos: "Services",
      impacto: "Impact",
      automacao: "Automation",
      laboratorio: "Lab",
      skills: "Skills",
      projetos: "Projects",
      trajetoria: "Timeline",
      depoimentos: "Testimonials",
      contato: "Contact",
      cv: "Resume",
    },
    hero: {
      available: "Open to freelance projects",
      hireMe: "Get in touch",
      viewServices: "See services",
      nowLabel: "Currently",
      viewProjects: "View projects",
      downloadCV: "Download Resume",
      systemDashboard: "System Dashboard",
      productionOnline: "Production Online",
    },
    dashboard: {
      eyebrow: "ENGINEERING DASHBOARD",
      heading: "Infrastructure metrics, in real time",
      cloudCost: { title: "Cloud Cost Savings", legendSavings: "Savings", legendCurrent: "Current cost" },
      deployTime: { title: "Deploy Time (min)" },
      automations: { title: "Active Automations" },
    },
    services: {
      eyebrow: "SERVICES",
      heading: "How I can help your project",
      subheading:
        "I work with companies, startups and data teams that need to turn an idea into software or ship a system to production safely — from backend to infrastructure.",
      ctaTitle: "Have a project in mind?",
      ctaText: "Tell me what you need. I'll reply with a no-strings proposal covering scope, timeline and price.",
      ctaButton: "Request a quote",
    },
    lab: {
      eyebrow: "LAB",
      title: "Code that's actually running",
      intro:
        "Small live demos of what I do every day: real-time API consumption, automated data collection and continuous deployment.",
      economy: {
        title: "Live economy",
        subtitle: "Exchange rates fetched straight from your browser and refreshed every minute, plus official indicators from Brazil's Central Bank.",
        loading: "Connecting to live rates…",
        updatedAt: (time) => `Updated at ${time}`,
        refreshNote: "refreshes every 60 s",
        unavailable: "Couldn't load exchange rates right now. Please try again shortly.",
        pairs: { USDBRL: "US Dollar", EURBRL: "Euro", BTCBRL: "Bitcoin" },
        range: (low, high) => `low ${low} · high ${high} (today)`,
        last30: "last 30 days",
        indicators: { selic: "Selic (target)", cdi: "CDI (annual)", ipca: "IPCA inflation (12 mo.)" },
        refDate: (d) => `ref. ${d}`,
        sources: "Sources: AwesomeAPI (exchange rates) and Banco Central do Brasil — SGS API (indicators).",
      },
      heading: "News scraper",
      subheading:
        "Every 3 hours, a Python bot on GitHub Actions collects headlines from Brazil's main newspapers and trending Google searches, then finds the stories several outlets are covering at the same time.",
      viewCode: "View the code",
      viewRuns: "Runs",
      loading: "Loading the latest run…",
      unavailable: "The data isn't available yet. It's collected automatically on every site deploy.",
      lastRun: "Last run",
      headlinesCount: (n) => `${n} headlines`,
      sourcesOk: (ok, total) => `${ok}/${total} sources OK`,
      duration: (ms) => `collected in ${(ms / 1000).toFixed(1)} s`,
      topicsTitle: "Trending topics in the news",
      topicsCaption: "Terms covered by the most outlets at once (axis = number of newspapers)",
      topicTooltip: (outlets, total) => `${outlets} outlets · ${total} headlines`,
      clickHint: "Click a bar to see the headlines.",
      googleTitle: "Trending on Google",
      googleCaption: "Google Trends — Brazil, approximate searches",
      googleUnavailable: "Google Trends didn't respond in this run.",
      searchTitle: "Try the scraper",
      searchCaption: "Type a topic and see which Brazilian newspapers are covering it right now (headlines are in Portuguese).",
      searchPlaceholder: "e.g. Lula, inflação, Copa…",
      resultsSummary: (n, sources, q) =>
        n === 0 ? `No headlines about “${q}” in the latest run.` : `${n} headline${n > 1 ? "s" : ""} about “${q}” across ${sources} outlet${sources > 1 ? "s" : ""}.`,
      disclaimer:
        "Data collected from each outlet's public RSS feed and from Google Trends. Headlines and links belong to their respective publishers.",
      justNow: "just now",
      minutesAgo: (n) => `${n} min ago`,
      hoursAgo: (n) => `${n}h ago`,
      daysAgo: (n) => `${n}d ago`,
    },
    impact: {
      eyebrow: "PROFESSIONAL IMPACT",
      heading: "Results, not just job titles",
    },
    automation: {
      eyebrow: "PUBLIC DATA AT SCALE",
      heading: "Government data automation and collection, in production",
      subheading: "Scrapers, pipelines, and real-time streaming that power Poder360's data journalism.",
      scrapersByCategory: {
        title: "Scrapers by category",
        badge: "191 active",
        caption: "In real time: news, government agencies, economic data (Central Bank), stock market (SEC-equivalent) and more",
      },
      sseLoadTest: {
        title: "Load test — SSE Gateway (elections)",
        badge: "200K connections",
        caption: "Concurrent connections supported, per load step",
        tooltipLabel: "connections",
        tooltipName: "Load",
      },
    },
    github: {
      eyebrow: "DEPLOY ACTIVITY",
      liveBadge: "LIVE — via GitHub API",
      heading: "This site is CI/CD too",
      subtitle: "Every push and every scheduled collection goes through a GitHub Actions pipeline. These are the latest deploys, read live from the GitHub API.",
      viewOnGithub: "View on GitHub",
      errorPrefix: "Couldn't load live data right now. Check it directly at",
      loading: "Loading GitHub activity…",
      durationCaption: "Duration of the latest deploys (seconds)",
      tooltipDurationLabel: "Duration",
      noMessage: "no message",
      justNow: "just now",
      minutesAgo: (n) => `${n} min ago`,
      hoursAgo: (n) => `${n}h ago`,
      daysAgo: (n) => `${n}d ago`,
    },
    skills: {
      eyebrow: "STACK",
      heading: "Tools I use every day",
    },
    projects: {
      eyebrow: "PROJECTS",
      heading: "Featured projects",
      subheading:
        "From Machine Learning platforms on HPC for the oil & gas industry to real-time public-data systems.",
      personalHeading: "Own products and side projects",
      personalSubheading: "Products I build end to end — from design to infrastructure — outside my main job.",
    },
    timeline: {
      eyebrow: "CAREER PATH",
      heading: "Timeline",
    },
    engineeringMetrics: {
      eyebrow: "ENGINEERING METRICS",
      heading: "Numbers that tell the story",
    },
    testimonials: {
      eyebrow: "TESTIMONIALS",
      heading: "What people say about working with me",
      subheading: "Real recommendations received on LinkedIn.",
      translatedNote: "Translated from Portuguese",
    },
    contact: {
      eyebrow: "LET'S TALK",
      heading: "Let's build something together",
      subheading: () =>
        "APIs, automations, data pipelines or cloud infrastructure: message me on WhatsApp or by email and let's talk about your project.",
      whatsapp: "WhatsApp",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Resume",
    },
    dedication: {
      eyebrow: "IN MEMORY OF",
      helpTitle: "You don't have to go through this alone",
      cvvLabel: "CVV (Brazil) — cvv.org.br · 188",
    },
    footer: {
      rights: (year, name) => `© ${year} ${name}. All rights reserved.`,
    },
    langToggle: {
      label: "PT",
      ariaLabel: "Switch to Portuguese",
    },
  },

  profile: {
    name: "Igor Cabral Rocha",
    role: "Python Software Engineer · Backend, MLOps & Cloud",
    location: "Brasília, Brazil · Remote",
    tagline: "I build backends, automations and data platforms that run reliably in production.",
    summary:
      "Today I develop Machine Learning and simulation platforms on HPC and cloud for R&D with Petrobras at ICA/PUC-Rio. Before that, I shipped Poder360's real-time data systems to production.",
  },

  current: {
    role: "Software Engineer · Specialist I",
    org: "ICA / PUC-Rio — R&D with Petrobras",
  },

  services: [
    {
      icon: "server",
      title: "Python APIs and backends",
      description: "Custom systems with FastAPI or Django, well documented and ready to grow.",
      items: [
        "REST APIs with FastAPI / Django REST Framework",
        "PostgreSQL, Oracle or MongoDB databases",
        "Enterprise login: SSO, OAuth2/OIDC and JWT",
        "Tests, documentation and clean code practices",
      ],
    },
    {
      icon: "brain",
      title: "MLOps and data platforms",
      description: "Infrastructure for data scientists to train, track and run models.",
      items: [
        "Experiment tracking with MLflow",
        "Execution on HPC clusters (Slurm) or in the cloud (SageMaker)",
        "Python SDKs for data teams",
        "Pipelines with pandas, Databricks and S3",
      ],
    },
    {
      icon: "workflow",
      title: "Automation and data collection",
      description: "Bots that fetch, clean and deliver data automatically, with no manual work.",
      items: [
        "Resilient web scraping (Scrapy, Selenium, APIs)",
        "Scheduled jobs and alerts by email or Telegram",
        "Integrations between systems and spreadsheets",
        "Dashboards with always-fresh data",
      ],
    },
    {
      icon: "cloud",
      title: "Cloud, Docker and CI/CD",
      description: "I get your application online with automated, secure deploys and costs under control.",
      items: [
        "Containerization with Docker",
        "CI/CD pipelines (GitHub Actions, GitLab, Sonar)",
        "AWS, Azure and GCP with least-privilege permissions",
        "Lower cloud costs and faster deploys",
      ],
    },
  ],

  skillGroups: [
    { title: "Languages", items: ["Python", "Rust", "Go", "TypeScript", "SQL", "PHP"] },
    { title: "Backend & APIs", items: ["FastAPI", "Django / DRF", "Flask", "SQLModel", "gRPC", "Celery", "React", "Tauri"] },
    { title: "Data & ML", items: ["MLflow", "pandas", "Databricks", "NetworkX", "DEAP", "Scrapy", "Selenium"] },
    { title: "Databases", items: ["PostgreSQL", "Oracle", "MongoDB", "Redis", "SQLite", "BigQuery"] },
    { title: "Cloud & Infra", items: ["AWS", "Azure", "GCP", "Magalu Cloud", "Terraform", "Docker", "Kubernetes", "Nginx", "Slurm / HPC", "Singularity"] },
    { title: "Security & Quality", items: ["OAuth2 / OIDC", "JWT", "IAM", "GitHub Actions", "GitLab CI", "SonarQube", "Sphinx"] },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/igor-rocha-0bb14521a/?locale=en-US",
    github: "https://github.com/Igorrochalord",
    whatsapp: "https://wa.me/5561991207786",
    cv: `${import.meta.env.BASE_URL}cv/curriculo_igor_en.pdf`,
    email: "mailto:igorprofessionaljob@gmail.com",
  },

  githubRepo: {
    owner: "Igorrochalord",
    name: "portigolio",
    workflow: "deploy.yml",
  },

  dedication: {
    name: "Ismael Alves da Silva Araújo",
    years: "2026",
    message:
      "This portfolio is dedicated to my father, Ismael. Every line of code here carries a bit of the strength he taught me. He passed away in 2026, but he remains present in every step of my career.",
    photos: [
      { src: "memoria/papai.jpg", alt: "My father" },
      { src: "memoria/piscina.jpg", alt: "My father, my brother and me at the pool" },
      { src: "memoria/skate.jpg", alt: "My father skateboarding" },
      { src: "memoria/futebol.jpg", alt: "My father and me" },
    ],
    helpMessage:
      "If you're going through a hard time, you don't have to face it alone. CVV (Centro de Valorização da Vida) offers free, confidential emotional support 24/7, every day — by phone (188, Brazil), chat, and email.",
    helpLink: "https://cvv.org.br/",
  },

  maleSuicideIntro:
    "In Brazil, suicide disproportionately affects men. Talking about it openly is part of honoring my father's memory.",

  maleSuicideStats: [
    { value: "77.8%", label: "of suicide deaths in Brazil in 2021 were men" },
    { value: "18.1/100k", label: "the highest rate is among men over 70 — the highest-risk group" },
    { value: "1 every 34 min", label: "the average frequency of suicide deaths in Brazil" },
  ],

  maleSuicideSource:
    "Source: Brazilian Ministry of Health — Epidemiological Bulletin No. 4/2024 (Mortality Information System/DATASUS, 2021 data).",

  heroMetrics: [
    { label: "production uptime", value: "99.9%" },
    { label: "deploy time", value: "-70%" },
    { label: "automations shipped", value: "150+" },
    { label: "cloud cost", value: "-35%" },
  ],

  cloudCostData: [
    { name: "Current cost", value: 65 },
    { name: "Savings", value: 35 },
  ],

  deployTrend: [
    { month: "Jan", minutes: 40 },
    { month: "Feb", minutes: 34 },
    { month: "Mar", minutes: 28 },
    { month: "Apr", minutes: 20 },
    { month: "May", minutes: 14 },
    { month: "Jun", minutes: 12 },
  ],

  automationBars: [
    { name: "Before", value: 12 },
    { name: "After", value: 150 },
  ],

  skills: [
    { name: "Python", level: 95 },
    { name: "Docker", level: 90 },
    { name: "Terraform", level: 80 },
    { name: "AWS / GCP", level: 80 },
    { name: "SQL / BigQuery", level: 85 },
    { name: "Flask / APIs", level: 85 },
    { name: "Scrapy / Selenium", level: 88 },
    { name: "MongoDB", level: 78 },
  ],

  cases: [
    {
      company: "ICA / PUC-Rio",
      title: "ML and simulation platforms for offshore R&D with Petrobras",
      period: "2026–present",
      stack: ["Python", "FastAPI", "Django", "MLflow", "Slurm", "AWS", "Azure"],
      metrics: [
        { label: "Execution", value: "HPC + cloud" },
        { label: "Deploy environments", value: "DEV → PROD" },
        { label: "Systems maintained", value: "3" },
        { label: "Authentication", value: "SSO / JWT" },
      ],
    },
    {
      company: "Poder360",
      title: "Real-Time Election Coverage + Public Data Automation",
      period: "2024–2026",
      stack: ["Go", "Python", "Terraform", "Docker", "GCP"],
      metrics: [
        { label: "Uptime", value: "99.9%" },
        { label: "Connections tested (SSE)", value: "200K" },
        { label: "Deploy time", value: "-70%" },
        { label: "Active scrapers", value: "150+" },
      ],
    },
    {
      company: "Demander",
      title: "Legacy System Refactor + Internationalization",
      period: "2023–2024",
      stack: ["Laravel", "PHP", "SQL", "i18n"],
      metrics: [
        { label: "Bugs reduced", value: "-25%" },
        { label: "Query optimization", value: "-35%" },
      ],
    },
    {
      company: "LegalWtech",
      title: "Legal Bots & Automation",
      period: "2023",
      stack: ["AWS", "Docker", "Python", "Rasa"],
      metrics: [
        { label: "Documents processed/day", value: "500+" },
        { label: "Chatbot accuracy (Rasa)", value: "+45%" },
      ],
    },
  ],

  projects: [
    {
      name: "Big Anchoring ML Module",
      company: "ICA / PUC-Rio · Petrobras",
      icon: "brain",
      tagline: "An API that brings Machine Learning and simulation to the HPC cluster",
      stack: ["FastAPI", "Slurm", "Singularity", "MLflow", "PostgreSQL", "Oracle", "SQLModel"],
      bullets: [
        "Submits ML and simulation jobs to the HPC cluster (Slurm/Singularity)",
        "Experiment and model tracking with MLflow",
        "Persistence in PostgreSQL and Oracle via SQLModel",
        "JWT authentication integrated with corporate access control",
      ],
      link: "#",
    },
    {
      name: "Python SDK for Data Scientists",
      company: "ICA / PUC-Rio · Petrobras",
      icon: "package",
      tagline: "A library to run jobs on HPC or in the cloud with a few lines of code",
      stack: ["Python", "gRPC", "AWS", "Azure", "Sphinx", "Jupyter Book"],
      bullets: [
        "Submits, tracks and cancels jobs on-premises and in the cloud (AWS/Azure)",
        "Data streaming over gRPC",
        "Full documentation with Sphinx and Jupyter Book",
      ],
      link: "#",
    },
    {
      name: "SAFE",
      company: "ICA / PUC-Rio · Petrobras",
      icon: "flame",
      tagline: "Calculating and optimizing firefighting systems on FPSOs",
      stack: ["Django", "DRF", "NetworkX", "DEAP", "Databricks", "S3", "Authlib"],
      bullets: [
        "Automates the water and foam demand calculation for firefighting",
        "Optimizes fire-line layout with graphs (NetworkX) and genetic algorithms (DEAP)",
        "Integration with Databricks and S3",
        "SSO with OAuth2/OIDC, server-side token refresh and periodic permission revalidation",
      ],
      link: "#",
    },
    {
      name: "Políticos Coleta 2026",
      icon: "vote",
      tagline: "Real-time candidate database synced with Brazil's Electoral Court (TSE)",
      stack: ["Python", "MongoDB Atlas", "Google Cloud Storage", "Docker"],
      metrics: [
        { label: "Candidates monitored", value: "15,283+" },
        { label: "States covered", value: "28" },
      ],
      bullets: [
        "Reverse-engineered the TSE's undocumented internal API",
        "Automatic hourly sync: donations, expenses, bank statements, and documents",
        "Defensive rate limiting (token bucket + backoff) against blocks",
        "1st outlet with a candidate database 100% in sync with the TSE",
      ],
      link: "#",
      chart: {
        type: "bar",
        caption: "Scale of the monitored database",
        data: [
          { name: "States covered", value: 28 },
          { name: "Syncs/day", value: 24 },
        ],
      },
    },
    {
      name: "Real-Time Elections",
      icon: "radio-tower",
      tagline: "SSE gateway for live election coverage",
      stack: ["Go", "Redis", "Docker", "Kubernetes"],
      metrics: [
        { label: "Connections tested", value: "200K" },
        { label: "Fanout shards", value: "256" },
      ],
      bullets: [
        "Result streaming via Server-Sent Events with sharded fanout",
        "Replay of the last known event for instant bootstrap",
        "Per-IP rate limiting and reconnection with exponential backoff",
        "In-house load-testing tool (p50/p95, automated ramp-up)",
        "99.9% uptime under traffic spikes during election coverage",
      ],
      link: "#",
      chart: {
        type: "area",
        caption: "Load test: concurrent connections",
        data: [
          { name: "1K", value: 1000 },
          { name: "25K", value: 25000 },
          { name: "50K", value: 50000 },
          { name: "100K", value: 100000 },
          { name: "150K", value: 150000 },
          { name: "200K", value: 200000 },
        ],
      },
    },
    {
      name: "Monitor de Repasses",
      icon: "banknote",
      tagline: "Federal transfers (SIOP, Siga Brasil, National Treasury) — Google partnership",
      stack: ["Python", "Node.js", "React", "MongoDB", "Docker", "CI/CD"],
      metrics: [
        { label: "Data consolidation", value: "+30% faster" },
        { label: "Sources", value: "SIOP, Siga Brasil, BB, Treasury" },
      ],
      bullets: [
        "Dedicated collection containers with a full CI/CD pipeline (build, run, scheduler)",
        "Standardized, normalized data stored in MongoDB",
        "In-house API powering real-time dashboards (React front-end, Node.js back-end)",
        "Data infrastructure built in partnership with Google — now a public product",
      ],
      link: "https://monitor-repasses.poder360.com.br",
      chart: {
        type: "bar",
        caption: "Data consolidation time (-30%)",
        data: [
          { name: "Before", value: 100 },
          { name: "With automation", value: 70 },
        ],
      },
    },
    {
      name: "Monitor Poder360",
      icon: "bot",
      tagline: "Real-time news, economic data, and stock market coverage",
      stack: ["Python", "Celery", "Docker", "Kubernetes"],
      metrics: [
        { label: "Active scrapers", value: "150+" },
        { label: "Success rate", value: "98%" },
      ],
      bullets: [
        "Real-time monitoring of Brazil's Chamber of Deputies, Senate, and Supreme Court",
        "Economic data (Central Bank) and stock market data (SEC-equivalent) updated continuously",
        "+90 news scrapers monitoring agencies, outlets, and courts",
        "Monitoring of the Federal Official Gazette and the Presidency's agenda",
        "Automatic email alerts for subscribers",
      ],
      link: "#",
      chart: {
        type: "donut",
        caption: "Collection success rate",
        data: [
          { name: "Success", value: 98 },
          { name: "Failure", value: 2 },
        ],
      },
    },
  ],

  personalProjects: [
    {
      name: "Núcleo ERP",
      icon: "receipt",
      status: "Active development",
      tagline: "Installable ERP for small businesses — works with or without internet",
      stack: ["Rust", "Tauri v2", "React 19", "TypeScript", "SQLite", "GitHub Actions"],
      bullets: [
        "Sales, stock, finance (payables, OFX statements, cash flow, income statement) and service orders",
        "Data stays on the company's computer with automatic daily backups — no server, no cloud subscription",
        "Rust core with 70 automated tests and versioned SQLite migrations",
        "CI builds Windows (.exe/.msi) and Linux (AppImage/.deb/.rpm) installers on every release",
      ],
      link: "https://github.com/Igorrochalord/Esteio",
      links: [
        { label: "Download", href: "https://github.com/Igorrochalord/Esteio/releases/latest" },
        { label: "Repository", href: "https://github.com/Igorrochalord/Esteio" },
      ],
    },
    {
      name: "FurHub",
      icon: "paw",
      status: "In development",
      tagline: "SaaS for event discovery and convention management in the furry fandom",
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Docker", "Leaflet"],
      bullets: [
        "Public event listings with an interactive map and nearby search",
        "Registration, ticketing, badges and QR-based check-in",
        "Volunteer, Artist Alley and dealer management",
        "Creator, architect and lead developer (backend, infra and product)",
      ],
      link: "#",
    },
    {
      name: "BotEconomy",
      icon: "bot",
      tagline: "Financial analysis and stock monitoring Telegram bot",
      stack: ["Python", "Yahoo Finance API", "Matplotlib", "Docker"],
      bullets: [
        "Dynamic charts and on-demand PDF reports",
        "Automatic market alerts for investors/traders",
      ],
      period: "Aug 2024 – present",
      link: "https://github.com/Igorrochalord/BotEconomy",
    },
    {
      name: "Finança Inteligente",
      icon: "wallet",
      tagline: "Personal wealth-management ecosystem",
      stack: ["Python", "Streamlit", "MongoDB Atlas", "YahooQuery"],
      bullets: [
        "Real-time cash-flow control + market analysis (B3 stock exchange assets)",
        "Caching and exception handling for unstable financial APIs",
        "Executive PDF reports and automatic financial-independence goal calculation",
      ],
      period: "Dec 2025 – Feb 2026",
      link: "#",
    },
    {
      name: "Document Manager",
      icon: "file",
      tagline: "Web app with authentication and secure document storage",
      stack: ["Flask", "MongoDB", "Docker Compose"],
      bullets: ["Containerized infrastructure", "Role-based access control"],
      link: "#",
    },
  ],

  scraperCategories: [
    { name: "News", value: 94 },
    { name: "Deputies", value: 19 },
    { name: "Senate", value: 17 },
    { name: "Supreme Court", value: 16 },
    { name: "Federal Government", value: 14 },
    { name: "Transparency Portal", value: 12 },
    { name: "Other (SEC, Central Bank...)", value: 19 },
  ],

  sseLoadTest: [
    { step: "1K", conexoes: 1000 },
    { step: "25K", conexoes: 25000 },
    { step: "50K", conexoes: 50000 },
    { step: "100K", conexoes: 100000 },
    { step: "150K", conexoes: 150000 },
    { step: "200K", conexoes: 200000 },
  ],

  automationStats: [
    { value: "150+", label: "Active scrapers/automations" },
    { value: "15,283+", label: "Candidates monitored per hour (TSE)" },
    { value: "200K", label: "SSE connections load-tested" },
    { value: "98%", label: "Data collection success rate" },
  ],

  timeline: [
    {
      year: "2023",
      company: "LegalWtech",
      detail: "Legal bots, AWS, Docker",
      color: "#071157",
      textColor: "#5b7fd6",
    },
    {
      year: "2023–2024",
      company: "Demander",
      detail: "Laravel, legacy refactor, i18n",
      color: "#7c3aed",
      textColor: "#a58be0",
    },
    {
      year: "2024–2026",
      company: "Poder360",
      detail: "Backend, DevOps, Cloud",
      color: "#fb5303",
      textColor: "#f08a5d",
    },
    {
      year: "2026–present",
      company: "ICA / PUC-Rio",
      detail: "Software Engineer — ML, HPC and Cloud for R&D with Petrobras",
      color: "#6aab9a",
      textColor: "#86c2b2",
    },
  ],

  engineeringMetrics: [
    { value: "+120", label: "Critical bugs fixed in legacy systems" },
    { value: "-40%", label: "MTTR — mean time to resolve incidents" },
    { value: "-25%", label: "Bugs reduced (legacy refactor, Demander)" },
    { value: "500+", label: "Documents processed/day (LegalWtech)" },
  ],

  testimonials: [
    {
      name: "Leonardo Campos Muniz",
      role: "Senior Software Engineer, Full Stack Developer",
      relation: "Directly supervised Igor · Poder360",
      quote:
        "Watching Igor's work and growth up close has been a really great experience. He has an incredible drive to absorb knowledge and a deep desire to learn about DevOps and automation, as shown by the work he did migrating our systems. What stands out most to me is his proactivity: he always raises good discussions in our dailies and is constantly looking to apply market best practices. He has a huge future in tech.",
    },
    {
      name: "Diego Tiemann",
      role: "Partner & CTO at Demander",
      relation: "Directly supervised Igor · Demander",
      quote:
        "During the time we worked together, I saw Igor's commitment and determination in his responsibilities as an intern on our team. He always showed a strong desire to learn and grow professionally, and his dedication was evident in his daily work. He's a hard-working professional who constantly looks for ways to improve his skills and contribute positively to the team.",
    },
    {
      name: "Pedro Abreu",
      role: "Data Analysis, Python, Machine Learning, QA",
      relation: "Coworker",
      quote:
        "I had the pleasure of working alongside Igor, an extremely dedicated and talented developer. He shows great programming ability and, above all, a huge willingness to learn new technologies and share knowledge. His drive to help move tasks forward makes a real difference for the team, bringing more agility and collaboration to our work.",
    },
    {
      name: "John Kennedy",
      role: "Fullstack Developer — PHP, Laravel, Node, React",
      relation: "Same team · Poder360",
      quote:
        "With great enthusiasm, I recommend Igor, who since joining the company has shown remarkable potential and determination. Focused on DevOps, he stands out for his willingness to take on challenges and his quick adaptability to new situations. His proactive approach and ability to solve complex problems are impressive.",
    },
    {
      name: "João Ricardo Rodrigues",
      role: "Full Stack Developer — Java, Node.js, Python, React",
      relation: "Same team · Poder360",
      quote:
        "I'm pleased to recommend Igor, a dedicated and promising DevOps professional. He stands out for his fast learning, proactivity, and problem-solving ability. He contributes actively to the team, showing great commitment. I believe in his bright future and continued success.",
    },
    {
      name: "Lucas Marques",
      role: "Software Engineer — AI Engineering, Cloud, DevSecOps",
      relation: "Same team · Poder360",
      quote:
        "Excellent professional — works with sound judgment, deep expertise in his field, and a real focus on learning new technologies.",
    },
  ],
};
