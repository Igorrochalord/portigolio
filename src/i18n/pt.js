// Conteúdo em português — fonte da verdade original. Edite aqui pra mudar textos/dados em PT.
// Fontes: repositórios internos do Poder360 (/home/igor/poder360) + currículo do LinkedIn do Igor.

export default {
  ui: {
    nav: {
      servicos: "Serviços",
      impacto: "Impacto",
      automacao: "Automação",
      laboratorio: "Laboratório",
      skills: "Skills",
      projetos: "Projetos",
      trajetoria: "Trajetória",
      depoimentos: "Depoimentos",
      contato: "Contato",
      cv: "CV",
    },
    hero: {
      available: "Aceitando projetos freelance",
      hireMe: "Fale comigo",
      viewServices: "Ver serviços",
      nowLabel: "Atualmente",
      viewProjects: "Ver projetos",
      downloadCV: "Download CV",
      systemDashboard: "System Dashboard",
      productionOnline: "Production Online",
    },
    dashboard: {
      eyebrow: "ENGINEERING DASHBOARD",
      heading: "Métricas de infraestrutura, em tempo real",
      cloudCost: { title: "Cloud Cost Savings", legendSavings: "Economia", legendCurrent: "Custo atual" },
      deployTime: { title: "Deploy Time (min)" },
      automations: { title: "Automações Ativas" },
    },
    services: {
      eyebrow: "SERVIÇOS",
      heading: "Como posso ajudar o seu projeto",
      subheading:
        "Atendo empresas, startups e times de dados que precisam tirar uma ideia do papel ou colocar um sistema em produção com segurança — do backend à infraestrutura.",
      ctaTitle: "Tem um projeto em mente?",
      ctaText: "Conte o que você precisa. Respondo com uma proposta de escopo, prazo e valor sem compromisso.",
      ctaButton: "Pedir orçamento",
    },
    lab: {
      eyebrow: "LABORATÓRIO",
      title: "Código rodando de verdade",
      intro:
        "Pequenas demonstrações ao vivo do que faço no dia a dia: consumo de APIs em tempo real, coleta automatizada de dados e deploy contínuo.",
      economy: {
        title: "Economia ao vivo",
        subtitle: "Cotações consultadas direto do seu navegador e atualizadas a cada minuto, com indicadores oficiais do Banco Central.",
        loading: "Conectando às cotações…",
        updatedAt: (time) => `Atualizado às ${time}`,
        refreshNote: "atualiza a cada 60 s",
        unavailable: "Não consegui carregar as cotações agora. Tente novamente em instantes.",
        pairs: { USDBRL: "Dólar", EURBRL: "Euro", BTCBRL: "Bitcoin" },
        range: (low, high) => `mín. ${low} · máx. ${high} (hoje)`,
        last30: "últimos 30 dias",
        indicators: { selic: "Selic (meta)", cdi: "CDI (ao ano)", ipca: "IPCA (12 meses)" },
        refDate: (d) => `ref. ${d}`,
        sources: "Fontes: AwesomeAPI (cotações) e Banco Central do Brasil — API SGS (indicadores).",
      },
      heading: "Scraper de notícias",
      subheading:
        "A cada 3 horas, um robô em Python no GitHub Actions coleta as manchetes dos principais jornais do país e as buscas em alta no Google, e identifica os assuntos que vários veículos estão cobrindo ao mesmo tempo.",
      viewCode: "Ver o código",
      viewRuns: "Execuções",
      loading: "Carregando a última coleta…",
      unavailable: "A coleta ainda não está disponível. Ela roda automaticamente a cada deploy do site.",
      lastRun: "Última coleta",
      headlinesCount: (n) => `${n} manchetes`,
      sourcesOk: (ok, total) => `${ok}/${total} fontes OK`,
      duration: (ms) => `coletado em ${(ms / 1000).toFixed(1)} s`,
      topicsTitle: "Assuntos em alta nos jornais",
      topicsCaption: "Termos citados por mais veículos ao mesmo tempo (eixo = nº de jornais)",
      topicTooltip: (outlets, total) => `${outlets} jornais · ${total} manchetes`,
      clickHint: "Clique numa barra para ver as manchetes.",
      googleTitle: "Buscas em alta no Google",
      googleCaption: "Google Trends — Brasil, buscas aproximadas",
      googleUnavailable: "O Google Trends não respondeu nesta coleta.",
      searchTitle: "Teste o scraper",
      searchCaption: "Digite um assunto e veja quais jornais estão falando dele agora.",
      searchPlaceholder: "Ex.: Lula, inflação, Copa…",
      resultsSummary: (n, sources, q) =>
        n === 0 ? `Nenhuma manchete sobre “${q}” na última coleta.` : `${n} manchete${n > 1 ? "s" : ""} sobre “${q}” em ${sources} jornal${sources > 1 ? "is" : ""}.`,
      disclaimer:
        "Dados coletados de feeds RSS públicos de cada veículo e do Google Trends. Os títulos e links pertencem aos respectivos jornais.",
      justNow: "agora mesmo",
      minutesAgo: (n) => `há ${n} min`,
      hoursAgo: (n) => `há ${n}h`,
      daysAgo: (n) => `há ${n}d`,
    },
    impact: {
      eyebrow: "IMPACTO PROFISSIONAL",
      heading: "Resultados, não apenas cargos",
    },
    automation: {
      eyebrow: "DADOS PÚBLICOS EM ESCALA",
      heading: "Automação e coleta de dados do governo, em produção",
      subheading: "Scrapers, pipelines e streaming em tempo real que sustentam o jornalismo de dados do Poder360.",
      scrapersByCategory: {
        title: "Scrapers por categoria",
        badge: "191 ativos",
        caption: "Em tempo real: notícias, agências públicas, dados econômicos (Bacen), mercado de ações (CVM) e mais",
      },
      sseLoadTest: {
        title: "Teste de carga — Gateway SSE (eleições)",
        badge: "200K conexões",
        caption: "Conexões simultâneas suportadas, por degrau de carga",
        tooltipLabel: "conexões",
        tooltipName: "Carga",
      },
    },
    github: {
      eyebrow: "DEPLOY ACTIVITY",
      liveBadge: "AO VIVO — via GitHub API",
      heading: "Este site também é CI/CD",
      subtitle: "Cada push e cada coleta agendada passam por um pipeline no GitHub Actions. Estes são os últimos deploys, lidos ao vivo da API do GitHub.",
      viewOnGithub: "Ver no GitHub",
      errorPrefix: "Não consegui carregar os dados ao vivo agora. Veja direto em",
      loading: "Carregando atividade do GitHub…",
      durationCaption: "Duração dos últimos deploys (segundos)",
      tooltipDurationLabel: "Duração",
      noMessage: "sem mensagem",
      justNow: "agora mesmo",
      minutesAgo: (n) => `há ${n} min`,
      hoursAgo: (n) => `há ${n}h`,
      daysAgo: (n) => `há ${n}d`,
    },
    skills: {
      eyebrow: "STACK",
      heading: "Ferramentas que uso no dia a dia",
    },
    projects: {
      eyebrow: "PROJETOS",
      heading: "Projetos em destaque",
      subheading:
        "De plataformas de Machine Learning em HPC para a indústria de óleo e gás a sistemas de dados públicos em tempo real.",
      personalHeading: "Produtos próprios e projetos pessoais",
      personalSubheading: "Produtos que crio de ponta a ponta — do design à infraestrutura — fora do meu trabalho principal.",
    },
    timeline: {
      eyebrow: "TRAJETÓRIA",
      heading: "Linha do tempo",
    },
    engineeringMetrics: {
      eyebrow: "ENGINEERING METRICS",
      heading: "Números que contam a história",
    },
    testimonials: {
      eyebrow: "DEPOIMENTOS",
      heading: "O que dizem sobre trabalhar comigo",
      subheading: "Recomendações reais recebidas no LinkedIn.",
      translatedNote: "Traduzido do português",
    },
    contact: {
      eyebrow: "VAMOS CONVERSAR",
      heading: "Vamos construir algo juntos",
      subheading: () =>
        "APIs, automações, pipelines de dados ou infraestrutura em nuvem: me chame no WhatsApp ou por e-mail e conversamos sobre o seu projeto.",
      whatsapp: "WhatsApp",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "CV",
    },
    dedication: {
      eyebrow: "EM MEMÓRIA",
      helpTitle: "Você não precisa passar por isso sozinho",
      cvvLabel: "CVV — cvv.org.br · 188",
    },
    footer: {
      rights: (year, name) => `© ${year} ${name}. Todos os direitos reservados.`,
    },
    langToggle: {
      label: "EN",
      ariaLabel: "Mudar para inglês",
    },
  },

  profile: {
    name: "Igor Cabral Rocha",
    role: "Engenheiro de Software Python · Backend, MLOps & Cloud",
    location: "Brasília, DF · Remoto",
    tagline: "Construo backends, automações e plataformas de dados que rodam em produção com confiabilidade.",
    summary:
      "Hoje desenvolvo plataformas de Machine Learning e simulação em HPC e nuvem para P&D com a Petrobras no ICA/PUC-Rio. Antes, levei para produção os sistemas de dados em tempo real do Poder360.",
  },

  current: {
    role: "Engenheiro de Software · Especialista I",
    org: "ICA / PUC-Rio — P&D com a Petrobras",
  },

  services: [
    {
      icon: "server",
      title: "APIs e backends em Python",
      description: "Sistemas sob medida com FastAPI ou Django, bem documentados e prontos para crescer.",
      items: [
        "APIs REST com FastAPI / Django REST Framework",
        "Banco de dados PostgreSQL, Oracle ou MongoDB",
        "Login corporativo: SSO, OAuth2/OIDC e JWT",
        "Testes, documentação e boas práticas de código",
      ],
    },
    {
      icon: "brain",
      title: "MLOps e plataformas de dados",
      description: "Infraestrutura para cientistas de dados treinarem, rastrearem e executarem modelos.",
      items: [
        "Rastreamento de experimentos com MLflow",
        "Execução em cluster HPC (Slurm) ou na nuvem (SageMaker)",
        "SDKs Python para o time de dados",
        "Pipelines com pandas, Databricks e S3",
      ],
    },
    {
      icon: "workflow",
      title: "Automação e coleta de dados",
      description: "Robôs que buscam, tratam e entregam dados automaticamente, sem trabalho manual.",
      items: [
        "Web scraping resiliente (Scrapy, Selenium, APIs)",
        "Rotinas agendadas e alertas por e-mail ou Telegram",
        "Integração entre sistemas e planilhas",
        "Dashboards com os dados atualizados",
      ],
    },
    {
      icon: "cloud",
      title: "Cloud, Docker e CI/CD",
      description: "Coloco sua aplicação no ar com deploy automatizado, seguro e com custo sob controle.",
      items: [
        "Containerização com Docker",
        "Pipelines de CI/CD (GitHub Actions, GitLab, Sonar)",
        "AWS, Azure e GCP com permissões de menor privilégio",
        "Redução de custo e tempo de deploy",
      ],
    },
  ],

  skillGroups: [
    { title: "Linguagens", items: ["Python", "Rust", "Go", "TypeScript", "SQL", "PHP"] },
    { title: "Backend & APIs", items: ["FastAPI", "Django / DRF", "Flask", "SQLModel", "gRPC", "Celery", "React", "Tauri"] },
    { title: "Dados & ML", items: ["MLflow", "pandas", "Databricks", "NetworkX", "DEAP", "Scrapy", "Selenium"] },
    { title: "Bancos de dados", items: ["PostgreSQL", "Oracle", "MongoDB", "Redis", "SQLite", "BigQuery"] },
    { title: "Cloud & Infra", items: ["AWS", "Azure", "GCP", "Magalu Cloud", "Terraform", "Docker", "Kubernetes", "Nginx", "Slurm / HPC", "Singularity"] },
    { title: "Segurança & Qualidade", items: ["OAuth2 / OIDC", "JWT", "IAM", "GitHub Actions", "GitLab CI", "SonarQube", "Sphinx"] },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/igor-rocha-0bb14521a/",
    github: "https://github.com/Igorrochalord",
    whatsapp: "https://wa.me/5561991207786",
    cv: `${import.meta.env.BASE_URL}cv/curriculo_igor.pdf`,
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
      "Este portfólio é dedicado ao meu pai, Ismael. Cada linha de código aqui carrega um pouco da força que ele me ensinou. Ele partiu em 2026, mas segue presente em cada passo da minha carreira.",
    photos: [
      { src: "memoria/papai.jpg", alt: "Meu pai" },
      { src: "memoria/piscina.jpg", alt: "Meu pai comigo e meu irmão na piscina" },
      { src: "memoria/skate.jpg", alt: "Meu pai andando de skate" },
      { src: "memoria/futebol.jpg", alt: "Eu e meu pai" },
    ],
    helpMessage:
      "Se você está passando por um momento difícil, não precisa enfrentar isso sozinho. O CVV (Centro de Valorização da Vida) oferece apoio emocional gratuito, sigiloso e 24h por dia, todos os dias — por telefone (188), chat e e-mail.",
    helpLink: "https://cvv.org.br/",
  },

  maleSuicideIntro:
    "No Brasil, o suicídio afeta homens de forma desproporcional. Falar sobre isso abertamente é parte de honrar a memória do meu pai.",

  maleSuicideStats: [
    { value: "77,8%", label: "das mortes por suicídio no Brasil, em 2021, foram de homens" },
    { value: "18,1/100 mil", label: "maior taxa é entre homens acima de 70 anos — o grupo de maior risco" },
    { value: "1 a cada 34 min", label: "é a frequência média de mortes por suicídio no Brasil" },
  ],

  maleSuicideSource:
    "Fonte: Ministério da Saúde — Boletim Epidemiológico nº 4/2024 (Sistema de Informações sobre Mortalidade/DATASUS, dados de 2021).",

  heroMetrics: [
    { label: "uptime em produção", value: "99,9%" },
    { label: "tempo de deploy", value: "-70%" },
    { label: "automações entregues", value: "150+" },
    { label: "de custo em cloud", value: "-35%" },
  ],

  cloudCostData: [
    { name: "Custo atual", value: 65 },
    { name: "Economia", value: 35 },
  ],

  deployTrend: [
    { month: "Jan", minutes: 40 },
    { month: "Fev", minutes: 34 },
    { month: "Mar", minutes: 28 },
    { month: "Abr", minutes: 20 },
    { month: "Mai", minutes: 14 },
    { month: "Jun", minutes: 12 },
  ],

  automationBars: [
    { name: "Antes", value: 12 },
    { name: "Depois", value: 150 },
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
      title: "Plataformas de ML e simulação para P&D offshore com a Petrobras",
      period: "2026–atual",
      stack: ["Python", "FastAPI", "Django", "MLflow", "Slurm", "AWS", "Azure"],
      metrics: [
        { label: "Execução", value: "HPC + nuvem" },
        { label: "Ambientes de deploy", value: "DSV → PRD" },
        { label: "Sistemas mantidos", value: "3" },
        { label: "Autenticação", value: "SSO / JWT" },
      ],
    },
    {
      company: "Poder360",
      title: "Cobertura Eleitoral em Tempo Real + Automação de Dados Públicos",
      period: "2024–2026",
      stack: ["Go", "Python", "Terraform", "Docker", "GCP"],
      metrics: [
        { label: "Uptime", value: "99.9%" },
        { label: "Conexões testadas (SSE)", value: "200 mil" },
        { label: "Deploy time", value: "-70%" },
        { label: "Scrapers ativos", value: "150+" },
      ],
    },
    {
      company: "Demander",
      title: "Refatoração de Sistema Legado + Internacionalização",
      period: "2023–2024",
      stack: ["Laravel", "PHP", "SQL", "i18n"],
      metrics: [
        { label: "Bugs reduzidos", value: "-25%" },
        { label: "Otimização de queries", value: "-35%" },
      ],
    },
    {
      company: "LegalWtech",
      title: "Bots Jurídicos & Automação",
      period: "2023",
      stack: ["AWS", "Docker", "Python", "Rasa"],
      metrics: [
        { label: "Documentos processados/dia", value: "500+" },
        { label: "Precisão do chatbot (Rasa)", value: "+45%" },
      ],
    },
  ],

  projects: [
    {
      name: "Big Anchoring ML Module",
      company: "ICA / PUC-Rio · Petrobras",
      icon: "brain",
      tagline: "API que leva Machine Learning e simulação para o cluster HPC",
      stack: ["FastAPI", "Slurm", "Singularity", "MLflow", "PostgreSQL", "Oracle", "SQLModel"],
      bullets: [
        "Submete tarefas de ML e simulação ao cluster HPC (Slurm/Singularity)",
        "Rastreamento de experimentos e modelos com MLflow",
        "Persistência em PostgreSQL e Oracle via SQLModel",
        "Autenticação JWT integrada ao controle de acesso corporativo",
      ],
      link: "#",
    },
    {
      name: "SDK Python para Cientistas de Dados",
      company: "ICA / PUC-Rio · Petrobras",
      icon: "package",
      tagline: "Uma biblioteca para rodar tarefas no HPC ou na nuvem com poucas linhas",
      stack: ["Python", "gRPC", "AWS", "Azure", "Sphinx", "Jupyter Book"],
      bullets: [
        "Submete, acompanha e cancela tarefas on-premises e em nuvem (AWS/Azure)",
        "Streaming de dados via gRPC",
        "Documentação completa em Sphinx e Jupyter Book",
      ],
      link: "#",
    },
    {
      name: "SAFE",
      company: "ICA / PUC-Rio · Petrobras",
      icon: "flame",
      tagline: "Cálculo e otimização do sistema de combate a incêndio em FPSOs",
      stack: ["Django", "DRF", "NetworkX", "DEAP", "Databricks", "S3", "Authlib"],
      bullets: [
        "Automatiza o cálculo de demanda de água e espuma de combate a incêndio",
        "Otimiza a distribuição das linhas com grafos (NetworkX) e algoritmos genéticos (DEAP)",
        "Integração com Databricks e S3",
        "SSO com OAuth2/OIDC, renovação de tokens no servidor e revalidação de permissões",
      ],
      link: "#",
    },
    {
      name: "Políticos Coleta 2026",
      icon: "vote",
      tagline: "Base de candidatos em tempo real com o TSE",
      stack: ["Python", "MongoDB Atlas", "Google Cloud Storage", "Docker"],
      metrics: [
        { label: "Candidatos monitorados", value: "15.283+" },
        { label: "UFs cobertas", value: "28" },
      ],
      bullets: [
        "Engenharia reversa da API interna do TSE (não documentada)",
        "Sincronização automática a cada hora: doações, despesas, extratos e documentos",
        "Rate limiting defensivo (token bucket + backoff) contra bloqueios",
        "1º veículo com base de políticos 100% atualizada com o TSE",
      ],
      link: "#",
      chart: {
        type: "bar",
        caption: "Escala da base monitorada",
        data: [
          { name: "UFs cobertas", value: 28 },
          { name: "Sincs/dia", value: 24 },
        ],
      },
    },
    {
      name: "Eleições em Tempo Real",
      icon: "radio-tower",
      tagline: "Gateway SSE para apuração eleitoral ao vivo",
      stack: ["Go", "Redis", "Docker", "Kubernetes"],
      metrics: [
        { label: "Conexões testadas", value: "200 mil" },
        { label: "Shards de fanout", value: "256" },
      ],
      bullets: [
        "Streaming de resultados via Server-Sent Events com fanout sharded",
        "Replay do último evento conhecido para bootstrap instantâneo",
        "Rate limiting por IP e reconexão com backoff exponencial",
        "Ferramenta própria de teste de carga (p50/p95, ramp-up automatizado)",
        "99,9% de uptime sob pico de tráfego em cobertura eleitoral",
      ],
      link: "#",
      chart: {
        type: "area",
        caption: "Teste de carga: conexões simultâneas",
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
      tagline: "Repasses federais (SIOP, Siga Brasil, Tesouro Nacional) — parceria Google",
      stack: ["Python", "Node.js", "React", "MongoDB", "Docker", "CI/CD"],
      metrics: [
        { label: "Consolidação de dados", value: "+30% mais rápida" },
        { label: "Fontes", value: "SIOP, Siga Brasil, BB, Tesouro" },
      ],
      bullets: [
        "Containers dedicados à coleta, com pipeline CI/CD completo (build, run, scheduler)",
        "Dados padronizados e normalizados, armazenados em MongoDB",
        "API própria alimentando dashboards em tempo real (front-end React, back-end Node.js)",
        "Infraestrutura construída em parceria com o Google — hoje é produto público",
      ],
      link: "https://monitor-repasses.poder360.com.br",
      chart: {
        type: "bar",
        caption: "Tempo de consolidação dos dados (-30%)",
        data: [
          { name: "Antes", value: 100 },
          { name: "Com automação", value: 70 },
        ],
      },
    },
    {
      name: "Monitor Poder360",
      icon: "bot",
      tagline: "Notícias, dados econômicos e mercado de ações em tempo real",
      stack: ["Python", "Celery", "Docker", "Kubernetes"],
      metrics: [
        { label: "Scrapers ativos", value: "150+" },
        { label: "Taxa de sucesso", value: "98%" },
      ],
      bullets: [
        "Monitoramento em tempo real de Câmara, Senado e STF",
        "Dados econômicos (Bacen) e do mercado de ações (CVM) atualizados continuamente",
        "+90 scrapers de notícias monitorando agências, veículos e tribunais",
        "Monitoramento do Diário Oficial da União e agenda da Presidência",
        "Alertas automáticos por e-mail para assinantes",
      ],
      link: "#",
      chart: {
        type: "donut",
        caption: "Taxa de sucesso na coleta",
        data: [
          { name: "Sucesso", value: 98 },
          { name: "Falha", value: 2 },
        ],
      },
    },
  ],

  personalProjects: [
    {
      name: "Núcleo ERP",
      icon: "receipt",
      status: "Em desenvolvimento ativo",
      tagline: "ERP instalável para pequenos negócios — funciona com ou sem internet",
      stack: ["Rust", "Tauri v2", "React 19", "TypeScript", "SQLite", "GitHub Actions"],
      bullets: [
        "Vendas, estoque, financeiro (contas, extrato OFX, fluxo de caixa, DRE) e ordens de serviço",
        "Dados ficam no computador da empresa, com backup diário automático — sem servidor nem mensalidade de nuvem",
        "Núcleo em Rust com 70 testes automatizados e migrações versionadas no SQLite",
        "CI gera instaladores para Windows (.exe/.msi) e Linux (AppImage/.deb/.rpm) a cada release",
      ],
      link: "https://github.com/Igorrochalord/Esteio",
      links: [
        { label: "Baixar", href: "https://github.com/Igorrochalord/Esteio/releases/latest" },
        { label: "Repositório", href: "https://github.com/Igorrochalord/Esteio" },
      ],
    },
    {
      name: "FurHub",
      icon: "paw",
      status: "Em desenvolvimento",
      tagline: "SaaS de descoberta de eventos e gestão de convenções para o fandom furry",
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Docker", "Leaflet"],
      bullets: [
        "Agenda pública de eventos com mapa interativo e busca por proximidade",
        "Inscrições, ingressos, crachás e check-in por QR code",
        "Gestão de voluntários, Artist Alley e expositores",
        "Criador, arquiteto e desenvolvedor principal (backend, infra e produto)",
      ],
      link: "#",
    },
    {
      name: "BotEconomy",
      icon: "bot",
      tagline: "Bot de análise financeira e monitoramento de ações no Telegram",
      stack: ["Python", "Yahoo Finance API", "Matplotlib", "Docker"],
      bullets: [
        "Gráficos dinâmicos e relatórios em PDF sob demanda",
        "Alertas automáticos de mercado para investidores/traders",
      ],
      period: "ago 2024 – atual",
      link: "https://github.com/Igorrochalord/BotEconomy",
    },
    {
      name: "Finança Inteligente",
      icon: "wallet",
      tagline: "Ecossistema pessoal de gestão patrimonial",
      stack: ["Python", "Streamlit", "MongoDB Atlas", "YahooQuery"],
      bullets: [
        "Controle de fluxo de caixa + análise de mercado (ativos B3) em tempo real",
        "Cache e tratamento de exceções para APIs financeiras instáveis",
        "Relatórios executivos em PDF e cálculo automático de metas de independência financeira",
      ],
      period: "dez 2025 – fev 2026",
      link: "#",
    },
    {
      name: "Document Manager",
      icon: "file",
      tagline: "Aplicação web com autenticação e armazenamento seguro de documentos",
      stack: ["Flask", "MongoDB", "Docker Compose"],
      bullets: ["Infraestrutura containerizada", "Controle de acesso por perfil"],
      link: "#",
    },
  ],

  scraperCategories: [
    { name: "Notícias", value: 94 },
    { name: "Deputados", value: 19 },
    { name: "Senado", value: 17 },
    { name: "STF", value: 16 },
    { name: "Governo Federal", value: 14 },
    { name: "Portal Transparência", value: 12 },
    { name: "Outros (CVM, Bacen...)", value: 19 },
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
    { value: "150+", label: "Scrapers/automações ativos" },
    { value: "15.283+", label: "Candidatos monitorados por hora (TSE)" },
    { value: "200 mil", label: "Conexões SSE testadas em carga" },
    { value: "98%", label: "Taxa de sucesso na coleta de dados" },
  ],

  // Cor de cada empresa na linha do tempo.
  // LegalWtech: #071157 confirmado no CSS do site oficial (legalwtech.com.br).
  // Poder360: #fb5303 confirmado no SVG oficial da logo (laranja da marca).
  // Demander: não localizei a marca oficial — usando cor placeholder até confirmar.
  timeline: [
    {
      year: "2023",
      company: "LegalWtech",
      detail: "Bots jurídicos, AWS, Docker",
      color: "#071157",
      textColor: "#5b7fd6",
    },
    {
      year: "2023–2024",
      company: "Demander",
      detail: "Laravel, refatoração de legado, i18n",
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
      year: "2026–atual",
      company: "ICA / PUC-Rio",
      detail: "Engenheiro de Software — ML, HPC e Cloud para P&D com a Petrobras",
      color: "#6aab9a",
      textColor: "#86c2b2",
    },
  ],

  engineeringMetrics: [
    { value: "+120", label: "Bugs críticos corrigidos em sistemas legados" },
    { value: "-40%", label: "MTTR — tempo médio de resolução de incidentes" },
    { value: "-25%", label: "Bugs reduzidos (refatoração de legado, Demander)" },
    { value: "500+", label: "Documentos processados/dia (LegalWtech)" },
  ],

  testimonials: [
    {
      name: "Leonardo Campos Muniz",
      role: "Senior Software Engineer, Full Stack Developer",
      relation: "Supervisionou Igor diretamente · Poder360",
      quote:
        "Acompanhar o trabalho e a evolução do Igor de perto tem sido uma experiência muito bacana. Ele tem uma garra absurda para absorver e um profundo desejo pelo conhecimento na área de DevOps e automação, visto o trabalho que fez na migração de nossos sistemas. O que mais destaco nele é a proatividade: sempre levanta boas discussões nas dailies e está sempre buscando aplicar as melhores práticas do mercado. Tem um futuro gigante na área tech.",
    },
    {
      name: "Diego Tiemann",
      role: "Sócio e Diretor de Tecnologia na Demander",
      relation: "Supervisionou Igor diretamente · Demander",
      quote:
        "Durante o período em que trabalhamos juntos, pude observar o comprometimento e a determinação do Igor em suas responsabilidades como estagiário em nossa equipe. Ele sempre demonstrou um forte desejo de aprender e crescer profissionalmente, e sua dedicação foi evidente em seu trabalho diário. É um profissional esforçado, que busca constantemente maneiras de melhorar suas habilidades e contribuir de maneira positiva para a equipe.",
    },
    {
      name: "Pedro Abreu",
      role: "Análise de Dados, Python, Machine Learning, QA",
      relation: "Colega de trabalho",
      quote:
        "Tive o prazer de trabalhar ao lado do Igor, um desenvolvedor extremamente dedicado e talentoso. Ele demonstra grande habilidade em programação e, acima de tudo, uma enorme disposição para aprender novas tecnologias e compartilhar conhecimento. Sua força de vontade em ajudar no desenvolvimento das tarefas faz toda a diferença para a equipe, trazendo mais agilidade e colaboração ao trabalho.",
    },
    {
      name: "John Kennedy",
      role: "Desenvolvedor Fullstack — PHP, Laravel, Node, React",
      relation: "Mesma equipe · Poder360",
      quote:
        "Com grande entusiasmo, recomendo Igor, que desde seu início na empresa tem demonstrado notável potencial e determinação. Focado em DevOps, se destaca pela disposição em enfrentar desafios e pela rápida adaptação a novas situações. Sua abordagem proativa e capacidade de resolver problemas complexos são impressionantes.",
    },
    {
      name: "João Ricardo Rodrigues",
      role: "Desenvolvedor Full Stack — Java, Node.js, Python, React",
      relation: "Mesma equipe · Poder360",
      quote:
        "Tenho o prazer de recomendar o Igor, um profissional dedicado e promissor na área de DevOps. Se destaca por sua rápida aprendizagem, proatividade e capacidade de resolução de problemas. Contribui ativamente com a equipe, demonstrando grande comprometimento. Acredito em seu futuro brilhante e sucesso contínuo.",
    },
    {
      name: "Lucas Marques",
      role: "Software Engineer — AI Engineering, Cloud, DevSecOps",
      relation: "Mesma equipe · Poder360",
      quote:
        "Excelente profissional, atua com sabedoria, expertise em sua área e com atenção para aprender novas tecnologias.",
    },
  ],
};
