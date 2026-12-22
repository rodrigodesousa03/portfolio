// =============================================
// TEXTOS (home e currículo)
// O HTML já traz a versão em português; este arquivo troca o idioma.
// =============================================
const i18nData = {
  pt: {
    meta: {
      home: "Rodrigo de Sousa | Engenheiro de Software Especialista",
      cv: "Rodrigo de Sousa - Currículo - Engenheiro de Software Especialista"
    },
    footer: {
      place: "Barueri, São Paulo, Brasil"
    },
    nav: {
      career: "Carreira",
      projects: "Projetos",
      tech: "Tecnologias",
      contact: "Contato",
      driver: "Piloto",
      cv: "Currículo"
    },
    topo: {
      title: "Engenheiro de software especialista em backend",
      lead: "Trabalho com Go e Java, hoje no PicPay. Nas horas vagas, sou piloto virtual.",
      a1: "Estou recrutando",
      a1sub: "Carreira e currículo",
      a2: "Sou de tecnologia",
      a2sub: "Projetos e código",
      a3: "Quero uma parceria",
      a3sub: "Contato direto",
      start: "Dar a largada"
    },
    carreira: {
      title: "Carreira",
      lead: "De desenvolvedor júnior, em 2013, a especialista no PicPay, desde agosto de 2026.",
      cvBtn: "Ver currículo",
      eduTitle: "Formação",
      jobBtn: "Falar sobre uma vaga",
      jobSubject: "Vaga para Rodrigo de Sousa",
      jobBody: "Oi, Rodrigo.\n\nEmpresa:\n\nVaga:\n\nModelo de trabalho e local:\n"
    },
    jobs: {
      j1Date: "ago/2026 a hoje",
      j1Role: "Engenheiro de Software Especialista",
      j2Date: "ago/2024 a ago/2026",
      j2Role: "Analista de Desenvolvimento de Sistemas Sênior",
      j3Date: "nov/2022 a ago/2024",
      j3Role: "Líder Técnico",
      j4Date: "abr/2022 a nov/2022",
      j4Role: "Engenheiro de Software Sênior",
      j5Date: "jul/2021 a abr/2022",
      j5Role: "Analista Desenvolvedor Sênior",
      j6Date: "ago/2015 a jul/2021",
      j6Role: "Java Developer",
      j7Date: "nov/2014 a ago/2015",
      j7Role: "Desenvolvedor Pleno",
      j8Date: "jan/2014 a nov/2014",
      j8Role: "Desenvolvedor Júnior",
      j9Date: "ago/2013 a dez/2013",
      j9Role: "Desenvolvedor Júnior"
    },
    empresas: {
      inicio: "DOit, Scopus e ITag, de desenvolvedor júnior a Java developer",
      picpay: "Banco digital: conta, cartão, empréstimos e pagamentos",
      napp: "Integração de dados para o varejo e shoppings",
      getnet: "Meios de pagamento, do grupo Santander",
      doit: "Sistemas de gestão on-line, com foco em escritórios de arquitetura",
      scopus: "Empresa de tecnologia do grupo Bradesco",
      itag: "Software, leitores e etiquetas de identificação por radiofrequência (RFID)",
      doit2: "A volta para a empresa, por quase seis anos"
    },
    edu: {
      e1: "Pós-graduação em Desenvolvimento e Gestão de Projetos em Fábrica de Software",
      e2: "Bacharelado em Sistemas de Informação"
    },
    projetos: {
      title: "Projetos",
      lead: "Um sistema, uma ferramenta e um site, todos nascidos das corridas virtuais.",
      github: "Ver meu GitHub",
      hubAlt: "Página inicial da Wiselaps, com os números do clube e a próxima corrida",
      hubDesc: "O sistema por trás do site da Wiselaps, clube de automobilismo virtual. Reúne pilotos, campeonatos, corridas e estatísticas em um só lugar.",
      hubBtn: "Ver o Race Hub na Wiselaps",
      resDesc: "Programa que lê o arquivo gerado pelo simulador e monta a tabela de resultados. Java, 37 versões publicadas.",
      gripDesc: "Site oficial da equipe de automobilismo virtual pela qual corro, com a história dela desde 2008.",
      visitSite: "Visitar site",
      viewGithub: "Ver código no GitHub"
    },
    pecas: {
      title: "O que tem debaixo do capô",
      lead: "Backend é como a mecânica de um carro: ninguém vê, mas é o que faz andar. Aqui nos boxes dá para ver as tecnologias com que trabalho.",
      alt: "Carro de corrida nos boxes, com a carroceria suspensa e a mecânica à mostra",
      motor: "Motor",
      motorT: "Go, Java e Spring Boot",
      motorD: "Onde rodam as regras do sistema.",
      cambio: "Câmbio",
      cambioT: "Kafka, SQS e SNS",
      cambioD: "Leva mensagens de um sistema a outro sem um travar o outro.",
      tanque: "Tanque",
      tanqueT: "PostgreSQL, MySQL e MongoDB",
      tanqueD: "Onde os dados ficam guardados.",
      conexoes: "Conexões",
      conexoesT: "APIs REST e microsserviços",
      conexoesD: "Por onde as partes conversam entre si e com o mundo.",
      freios: "Freios",
      freiosT: "TDD e testes automatizados",
      freiosD: "Seguram o erro antes de ele chegar à pista.",
      rodas: "Rodas",
      rodasT: "CI/CD e GCP",
      rodasD: "Levam o código pronto para o asfalto.",
      telemetria: "Telemetria",
      telemetriaT: "Dynatrace e Grafana",
      telemetriaD: "Mostra se está tudo bem, e onde olhar quando não está.",
      other: "Também uso Python, Maven e Git."
    },
    contato: {
      title: "Vamos conquistar juntos?",
      lead: "Uma vaga, um sistema para construir ou um problema técnico para resolver: me conte em poucas linhas.",
      copy: "Copiar e-mail",
      copied: "E-mail copiado",
      copyFail: "Copie o endereço selecionado",
      driver: "O carro não é por acaso: sou piloto virtual desde 2018.",
      driverBtn: "Veja meu histórico nas pistas"
    },
    volta: {
      s0: "Largada",
      s1: "Carreira",
      s2: "Projetos",
      s3: "Boxes",
      s4: "Contato",
      sector: "Setor",
      to: "a",
      now: "hoje",
      of: "de",
      company: "Parada",
      here: "Onde trabalho hoje",
      go: "Acelerar",
      again: "Nova volta",
      until: "até",
      back: "voltar à largada",
      skip: "clique para pular",
      map: "Mapa do site",
      you: "Você",
      r1: "Especialista, antes sênior",
      r2: "Líder técnico, antes sênior",
      r3: "Desenvolvedor sênior",
      r4: "Onde comecei"
    },
    stack: {
      title: "Stack",
      main: "Principais",
      data: "Dados",
      msg: "Mensageria",
      ops: "Entrega e operação",
      quality: "Qualidade",
      other: "Também uso",
      tests: "Testes automatizados"
    },
    cv: {
      print: "Baixar currículo em PDF",
      role: "Engenheiro de Software Especialista",
      summaryTitle: "Resumo",
      expTitle: "Experiência",
      projTitle: "Projetos pessoais",
      summary: "Engenheiro de software especialista no PicPay, promovido em agosto de 2026, com mais de 10 anos de experiência em backend. Trabalho com Go, Java e Spring Boot em microsserviços e APIs REST, com mensageria (Kafka, SQS, SNS) e bancos relacionais e não relacionais. Fui líder técnico na NAPP de 2022 a 2024.",
      hub: "Sistema de gerenciamento e exibição de resultados de corridas virtuais. Go, Next.js, REST API.",
      res: "Ferramenta que transforma logs de simuladores em resultados formatados. Java, 37 versões publicadas.",
      grip: "Site oficial da equipe Grip Racing. HTML, CSS e JavaScript.",
      place: "Barueri, São Paulo, Brasil"
    }
  },
  en: {
    meta: {
      home: "Rodrigo de Sousa | Specialist Software Engineer",
      cv: "Rodrigo de Sousa - Résumé - Specialist Software Engineer"
    },
    footer: {
      place: "Barueri, São Paulo, Brazil"
    },
    nav: {
      career: "Career",
      projects: "Projects",
      tech: "Tech",
      contact: "Contact",
      driver: "Driver",
      cv: "Résumé"
    },
    topo: {
      title: "Specialist backend engineer",
      lead: "I work with Go and Java, now at PicPay. In my spare time, I'm a virtual racing driver.",
      a1: "I'm recruiting",
      a1sub: "Career and résumé",
      a2: "I work in tech",
      a2sub: "Projects and code",
      a3: "I have a project or an idea",
      a3sub: "Get in touch",
      start: "Start the lap"
    },
    carreira: {
      title: "Career",
      lead: "From junior developer in 2013 to specialist, the level above senior, at PicPay since August 2026.",
      cvBtn: "View résumé",
      eduTitle: "Education",
      jobBtn: "Talk about a role",
      jobSubject: "Role for Rodrigo de Sousa",
      jobBody: "Hi Rodrigo,\n\nCompany:\n\nRole:\n\nWork model and location:\n"
    },
    jobs: {
      j1Date: "Aug 2026 to present",
      j1Role: "Specialist Software Engineer",
      j2Date: "Aug 2024 to Aug 2026",
      j2Role: "Senior Software Engineer",
      j3Date: "Nov 2022 to Aug 2024",
      j3Role: "Tech Lead",
      j4Date: "Apr 2022 to Nov 2022",
      j4Role: "Senior Software Engineer",
      j5Date: "Jul 2021 to Apr 2022",
      j5Role: "Senior Software Engineer",
      j6Date: "Aug 2015 to Jul 2021",
      j6Role: "Java Developer",
      j7Date: "Nov 2014 to Aug 2015",
      j7Role: "Mid-level Developer",
      j8Date: "Jan 2014 to Nov 2014",
      j8Role: "Junior Developer",
      j9Date: "Aug 2013 to Dec 2013",
      j9Role: "Junior Developer"
    },
    empresas: {
      inicio: "DOit, Scopus and ITag, from junior to Java developer",
      picpay: "Digital bank: accounts, cards, loans and payments",
      napp: "Data integration for retail and shopping malls",
      getnet: "Payments company, part of the Santander group",
      doit: "Online management systems, mainly for architecture firms",
      scopus: "Technology company of the Bradesco group",
      itag: "Software, readers and tags for radio-frequency identification (RFID)",
      doit2: "Back at the company, for almost six years"
    },
    edu: {
      e1: "Postgraduate degree in Software Project Development and Management",
      e2: "Bachelor's degree in Information Systems"
    },
    projetos: {
      title: "Projects",
      lead: "A system, a tool and a website, all born from virtual racing.",
      github: "See my GitHub",
      hubAlt: "Wiselaps home page, showing the club's numbers and the next race",
      hubDesc: "The system behind the website of Wiselaps, a virtual racing club. It brings drivers, championships, races and statistics together in one place.",
      hubBtn: "See Race Hub on Wiselaps",
      resDesc: "A program that reads the file the simulator creates and builds the results table. Java, 37 releases.",
      gripDesc: "Official website of the virtual racing team I drive for, with its history since 2008.",
      visitSite: "Visit site",
      viewGithub: "View code on GitHub"
    },
    pecas: {
      title: "What's under the hood",
      lead: "Backend is like the mechanics of a car: nobody sees it, but it's what makes it go. Here in the pits you can see the technologies I work with.",
      alt: "Race car in the pits, with the bodywork lifted and the mechanics on show",
      motor: "Engine",
      motorT: "Go, Java and Spring Boot",
      motorD: "Where the system's rules run.",
      cambio: "Gearbox",
      cambioT: "Kafka, SQS and SNS",
      cambioD: "Carries messages between systems without one holding up the other.",
      tanque: "Tank",
      tanqueT: "PostgreSQL, MySQL and MongoDB",
      tanqueD: "Where the data is kept.",
      conexoes: "Wiring",
      conexoesT: "REST APIs and microservices",
      conexoesD: "How the parts talk to each other and to the world.",
      freios: "Brakes",
      freiosT: "TDD and automated testing",
      freiosD: "Stop a mistake before it reaches the track.",
      rodas: "Wheels",
      rodasT: "CI/CD and GCP",
      rodasD: "Take finished code to the asphalt.",
      telemetria: "Telemetry",
      telemetriaT: "Dynatrace and Grafana",
      telemetriaD: "Shows whether all is well, and where to look when it isn't.",
      other: "I also use Python, Maven and Git."
    },
    contato: {
      title: "Shall we win together?",
      lead: "A role, a system to build or a technical problem to solve: tell me about it in a few lines.",
      copy: "Copy email",
      copied: "Email copied",
      copyFail: "Copy the selected address",
      driver: "The car is no accident: I have been a virtual racing driver since 2018.",
      driverBtn: "See my racing record"
    },
    volta: {
      s0: "Start",
      s1: "Career",
      s2: "Projects",
      s3: "Pits",
      s4: "Contact",
      sector: "Sector",
      to: "to",
      now: "today",
      of: "of",
      company: "Stop",
      here: "Where I work today",
      go: "Accelerate",
      again: "New lap",
      until: "to",
      back: "back to the start",
      skip: "click to skip",
      map: "Site map",
      you: "You",
      r1: "Specialist, previously senior",
      r2: "Tech lead, previously senior",
      r3: "Senior engineer",
      r4: "Where I started"
    },
    stack: {
      title: "Stack",
      main: "Main",
      data: "Data",
      msg: "Messaging",
      ops: "Delivery and operations",
      quality: "Quality",
      other: "I also use",
      tests: "Automated testing"
    },
    cv: {
      print: "Download résumé (PDF)",
      role: "Specialist Software Engineer",
      summaryTitle: "Summary",
      expTitle: "Experience",
      projTitle: "Personal projects",
      summary: "Specialist software engineer at PicPay, promoted in August 2026, with more than 10 years of backend experience. I work with Go, Java and Spring Boot on microservices and REST APIs, with messaging (Kafka, SQS, SNS) and relational and non-relational databases. Tech lead at NAPP from 2022 to 2024.",
      hub: "System for managing and displaying virtual racing results. Go, Next.js, REST API.",
      res: "Tool that turns simulator logs into formatted results. Java, 37 releases.",
      grip: "Official website of the Grip Racing team. HTML, CSS and JavaScript.",
      place: "Barueri, São Paulo, Brazil"
    }
  }
};

function getKey(obj, path) {
  return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
}

const EMAIL = 'rdsousa91@gmail.com';
const text = key => getKey(i18nData[SiteLang.get()], key);

window.siteText = text;   // usado pela home em 3D

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = text(el.dataset.i18n);
    if (val !== null) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = text(el.dataset.i18nAlt); });
  document.querySelectorAll('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', text(el.dataset.i18nLabel)); });
  // Assunto e corpo do e-mail acompanham o idioma
  document.querySelectorAll('[data-subject]').forEach(el => {
    const body = el.dataset.body ? '&body=' + encodeURIComponent(text(el.dataset.body).replace(/\n/g, '\r\n')) : '';
    el.href = `mailto:${EMAIL}?subject=${encodeURIComponent(text(el.dataset.subject))}${body}`;
  });
  const cv = document.getElementById('cvDownload');
  if (cv) cv.href = SiteLang.get() === 'pt' ? 'Rodrigo-de-Sousa-Curriculo.pdf' : 'Rodrigo-de-Sousa-Resume.pdf';
  SiteLang.apply();
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  SiteLang.toggle();
  applyTranslations();
  document.dispatchEvent(new Event('idioma'));
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
applyTranslations();

// =============================================
// CONTATO — copiar e-mail
// =============================================
const copyBtn = document.getElementById('copyEmail');
if (copyBtn) {
  let copyTimer;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = text('contato.copied');
    } catch (e) {
      // Sem permissão para copiar: deixa o endereço selecionado
      getSelection().selectAllChildren(document.getElementById('emailAddress'));
      copyBtn.textContent = text('contato.copyFail');
    }
    document.getElementById('copyStatus').textContent = copyBtn.textContent;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.textContent = text('contato.copy');
      document.getElementById('copyStatus').textContent = '';
    }, 2500);
  });
}
