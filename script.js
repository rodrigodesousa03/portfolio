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
    footer: { place: "Barueri, São Paulo, Brasil" },
    nav: { career: "Carreira", projects: "Projetos", partner: "Parcerias", driver: "Piloto", cv: "Currículo" },
    hero: {
      headline: "Engenheiro de software especialista em backend, com Go e Java.",
      sub: "Trabalho no PicPay desde 2024 e tenho mais de 10 anos de experiência em backend. Fora do trabalho, crio sistemas e sites para o automobilismo virtual.",
      doors: "O que te traz aqui?",
      d1: "Estou recrutando", d1sub: "Cargo atual, trajetória, formação e currículo",
      d2: "Sou de tecnologia", d2sub: "Meus projetos e a stack que uso",
      d3: "Quero uma parceria", d3sub: "O que já fiz, no que posso ajudar e como falar comigo"
    },
    carreira: {
      title: "Minha carreira, hoje no PicPay",
      lead: "Entrei no PicPay em 2024 como sênior e fui promovido a especialista em agosto de 2026. Antes, fui líder técnico na NAPP e passei por Getnet Brasil, DOit, Scopus e ITag.",
      cvBtn: "Ver currículo",
      eduTitle: "Formação",
      jobBtn: "Falar sobre uma vaga",
      jobSubject: "Vaga para Rodrigo de Sousa",
      jobBody: "Oi, Rodrigo.\n\nEmpresa:\n\nVaga:\n\nModelo de trabalho e local:\n"
    },
    jobs: {
      j1Date: "ago/2026 a hoje", j1Role: "Engenheiro de Software Especialista",
      j2Date: "ago/2024 a ago/2026", j2Role: "Analista de Desenvolvimento de Sistemas Sênior",
      j3Date: "nov/2022 a ago/2024", j3Role: "Líder Técnico",
      j4Date: "abr/2022 a nov/2022", j4Role: "Engenheiro de Software Sênior",
      j5Date: "jul/2021 a abr/2022", j5Role: "Analista Desenvolvedor Sênior",
      j6Date: "ago/2015 a jul/2021", j6Role: "Java Developer",
      j7Date: "nov/2014 a ago/2015", j7Role: "Desenvolvedor Pleno",
      j8Date: "jan/2014 a nov/2014", j8Role: "Desenvolvedor Júnior",
      j9Date: "ago/2013 a dez/2013", j9Role: "Desenvolvedor Júnior"
    },
    empresas: {
      picpay: "Banco digital: conta, cartão, empréstimos e pagamentos",
      napp: "Integração de dados para o varejo e shoppings",
      getnet: "Meios de pagamento, do grupo Santander",
      doit: "Sistemas de gestão on-line, com foco em escritórios de arquitetura",
      scopus: "Empresa de tecnologia do grupo Bradesco",
      itag: "Software, leitores e etiquetas de identificação por radiofrequência (RFID)"
    },
    edu: {
      e1: "Pós-graduação em Desenvolvimento e Gestão de Projetos em Fábrica de Software",
      e2: "Bacharelado em Sistemas de Informação"
    },
    projetos: {
      title: "O que crio fora do trabalho",
      lead: "Corro em simuladores desde 2018, e meus projetos pessoais giram em torno do automobilismo virtual.",
      hubDesc: "O sistema por trás do site da Wiselaps, clube de automobilismo virtual. Reúne pilotos, campeonatos, corridas e estatísticas em um só lugar.",
      hubAlt: "Página inicial da Wiselaps, com os números do clube e a próxima corrida",
      resDesc: "Depois da corrida, o simulador gera um arquivo difícil de ler. Este programa transforma esse arquivo em uma tabela de resultados. Funciona com iRacing, Assetto Corsa, Automobilista, rFactor e outros, e já teve 37 versões publicadas.",
      resLog: "Log do simulador", resOut: "Resultado formatado", resNote: "Exemplo ilustrativo", resDriver: "Piloto",
      gripDesc: "Site oficial da equipe de automobilismo virtual pela qual corro, com a história dela desde 2008.",
      gripNote: "Números da equipe",
      grip1: "pilotos", grip2: "títulos", grip3: "anos de história",
      visitSite: "Visitar site", viewGithub: "Ver código no GitHub",
      hubBtn: "Ver o Race Hub na Wiselaps",
      releases: "Ver versões publicadas"
    },
    stack: {
      title: "Stack",
      main: "Principais", mainDesc: "Go e Java (com Spring Boot) em APIs REST e microsserviços.",
      github: "Ver meu GitHub",
      data: "Dados", msg: "Mensageria", ops: "Entrega e operação", quality: "Qualidade", other: "Também uso",
      tests: "Testes automatizados"
    },
    parceria: {
      title: "Vamos conversar sobre o seu projeto?",
      lead: "Escolha um assunto abaixo. Seu e-mail abre com três perguntas curtas para você responder.",
      p1: "Um sistema ou site para minha liga ou equipe", p1sub: "Resultados, campeonatos, estatísticas, história da equipe",
      p2: "Um sistema ou site para outra ideia", p2sub: "Do zero ou a partir de algo que já existe",
      p3: "Ajuda com um problema técnico", p3sub: "Sistema lento, integração entre sistemas, decisões de arquitetura",
      or: "Se o seu e-mail não abrir, use o endereço:",
      proof: "Projetos que já fiz",
      proof1: "Site com pilotos, campeonatos, resultados e estatísticas de uma liga.",
      proof2: "Programa que lê o arquivo do simulador e monta o resultado da corrida.",
      proof3: "Site da minha equipe, com a história dela desde 2008.",
      p1subject: "Projeto para minha liga ou equipe",
      p2subject: "Tenho uma ideia de projeto",
      p3subject: "Preciso de ajuda com um problema técnico",
      body: "Oi, Rodrigo.\n\nO que eu preciso:\n\nPara quem é:\n\nPrazo, se houver:\n",
      copy: "Copiar e-mail",
      copied: "E-mail copiado",
      copyFail: "Copie o endereço selecionado",
      gmail: "Abrir no Gmail"
    },
    piloto: {
      title: "Também sou piloto virtual", races: "corridas", wins: "vitórias", titles: "títulos de piloto",
      btn: "Ver meu histórico completo",
      teamTitles: "títulos de construtores"
    },
    cv: {
      print: "Baixar currículo em PDF", role: "Engenheiro de Software Especialista",
      summaryTitle: "Resumo", expTitle: "Experiência", projTitle: "Projetos pessoais",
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
    footer: { place: "Barueri, São Paulo, Brazil" },
    nav: { career: "Career", projects: "Projects", partner: "Work together", driver: "Driver", cv: "Résumé" },
    hero: {
      headline: "Specialist backend engineer, working with Go and Java.",
      sub: "I have been at PicPay since 2024 and have over 10 years of backend experience. Outside work, I build systems and websites for virtual racing.",
      doors: "What brings you here?",
      d1: "I'm recruiting", d1sub: "Current role, career, education and résumé",
      d2: "I work in tech", d2sub: "My projects and the stack I use",
      d3: "I have a project or an idea", d3sub: "What I have done, how I can help and how to reach me"
    },
    carreira: {
      title: "My career, now at PicPay",
      lead: "I joined PicPay as a senior engineer in 2024 and was promoted to specialist, the level above senior, in August 2026. Before that, I was a tech lead at NAPP and worked at Getnet Brasil, DOit, Scopus and ITag.",
      cvBtn: "View résumé",
      eduTitle: "Education",
      jobBtn: "Talk about a role",
      jobSubject: "Role for Rodrigo de Sousa",
      jobBody: "Hi Rodrigo,\n\nCompany:\n\nRole:\n\nWork model and location:\n"
    },
    jobs: {
      j1Date: "Aug 2026 to present", j1Role: "Specialist Software Engineer",
      j2Date: "Aug 2024 to Aug 2026", j2Role: "Senior Software Engineer",
      j3Date: "Nov 2022 to Aug 2024", j3Role: "Tech Lead",
      j4Date: "Apr 2022 to Nov 2022", j4Role: "Senior Software Engineer",
      j5Date: "Jul 2021 to Apr 2022", j5Role: "Senior Software Engineer",
      j6Date: "Aug 2015 to Jul 2021", j6Role: "Java Developer",
      j7Date: "Nov 2014 to Aug 2015", j7Role: "Mid-level Developer",
      j8Date: "Jan 2014 to Nov 2014", j8Role: "Junior Developer",
      j9Date: "Aug 2013 to Dec 2013", j9Role: "Junior Developer"
    },
    empresas: {
      picpay: "Digital bank: accounts, cards, loans and payments",
      napp: "Data integration for retail and shopping malls",
      getnet: "Payments company, part of the Santander group",
      doit: "Online management systems, mainly for architecture firms",
      scopus: "Technology company of the Bradesco group",
      itag: "Software, readers and tags for radio-frequency identification (RFID)"
    },
    edu: {
      e1: "Postgraduate degree in Software Project Development and Management",
      e2: "Bachelor's degree in Information Systems"
    },
    projetos: {
      title: "What I build outside work",
      lead: "I have raced in simulators since 2018, and my personal projects revolve around virtual motorsport.",
      hubDesc: "The system behind the website of Wiselaps, a virtual racing club. It brings drivers, championships, races and statistics together in one place.",
      hubAlt: "Wiselaps home page, showing the club's numbers and the next race",
      resDesc: "After a race, the simulator leaves behind a file that is hard to read. This program turns it into a results table. It works with iRacing, Assetto Corsa, Automobilista, rFactor and others, and has had 37 releases.",
      resLog: "Simulator log", resOut: "Formatted result", resNote: "Illustrative example", resDriver: "Driver",
      gripDesc: "Official website of the virtual racing team I drive for, with its history since 2008.",
      gripNote: "Team figures",
      grip1: "drivers", grip2: "titles", grip3: "years of history",
      visitSite: "Visit site", viewGithub: "View code on GitHub",
      hubBtn: "See Race Hub on Wiselaps",
      releases: "See releases"
    },
    stack: {
      title: "Stack",
      main: "Main", mainDesc: "Go and Java (with Spring Boot) for REST APIs and microservices.",
      github: "See my GitHub",
      data: "Data", msg: "Messaging", ops: "Delivery and operations", quality: "Quality", other: "I also use",
      tests: "Automated testing"
    },
    parceria: {
      title: "Want to talk about your project?",
      lead: "Pick a subject below. Your email app opens with three short questions for you to answer.",
      p1: "A system or site for my league or team", p1sub: "Results, championships, statistics, team history",
      p2: "A system or site for another idea", p2sub: "From scratch or building on what you have",
      p3: "Help with a technical problem", p3sub: "Slow systems, integrations, architecture decisions",
      or: "If your email app does not open, use the address:",
      proof: "Projects I have built",
      proof1: "A site with a league's drivers, championships, results and statistics.",
      proof2: "A program that reads the simulator's file and builds the race results.",
      proof3: "My team's website, with its history since 2008.",
      p1subject: "Project for my league or team",
      p2subject: "I have a project idea",
      p3subject: "I need help with a technical problem",
      body: "Hi Rodrigo,\n\nWhat I need:\n\nWho it is for:\n\nDeadline, if any:\n",
      copy: "Copy email",
      copied: "Email copied",
      copyFail: "Copy the selected address",
      gmail: "Open in Gmail"
    },
    piloto: {
      title: "I'm also a virtual racing driver", races: "races", wins: "wins", titles: "driver titles",
      btn: "See my full record",
      teamTitles: "constructors' titles"
    },
    cv: {
      print: "Download résumé (PDF)", role: "Specialist Software Engineer",
      summaryTitle: "Summary", expTitle: "Experience", projTitle: "Personal projects",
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

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = text(el.dataset.i18n);
    if (val !== null) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = text(el.dataset.i18nAlt); });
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
});

document.getElementById('year').textContent = new Date().getFullYear();
applyTranslations();

// =============================================
// MENU — destaca a seção visível
// =============================================
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
    if (link) link.classList.toggle('active', entry.isIntersecting);
  });
}, { rootMargin: '-45% 0px -55% 0px' });

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// =============================================
// CARREIRA — a faixa do emprego atual cresce com o tempo
// flex-grow de cada empresa = meses trabalhados
// =============================================
const stripNow = document.getElementById('stripNow');
if (stripNow) {
  const now = new Date();
  stripNow.style.flexGrow = (now.getFullYear() - 2024) * 12 + now.getMonth() + 1 - 7;
}

// =============================================
// CONTATO — copiar e-mail
// =============================================
const copyBtn = document.getElementById('copyEmail');
if (copyBtn) {
  let copyTimer;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = text('parceria.copied');
    } catch (e) {
      // Sem permissão para copiar: deixa o endereço selecionado
      getSelection().selectAllChildren(document.getElementById('emailAddress'));
      copyBtn.textContent = text('parceria.copyFail');
    }
    document.getElementById('copyStatus').textContent = copyBtn.textContent;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.textContent = text('parceria.copy');
      document.getElementById('copyStatus').textContent = '';
    }, 2500);
  });
}

// =============================================
// PILOTO — números do mesmo CSV da página do piloto,
// baixado só quando a seção está perto de aparecer
// =============================================
const pilotSection = document.getElementById('piloto');
if (pilotSection && window.DriverData) {
  const pilotObserver = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    pilotObserver.disconnect();
    DriverData.loadDriverData().then(({ etapas }) => {
      const s = DriverData.computeStatsBar(etapas);
      document.getElementById('homeRaces').textContent = s.corridas;
      document.getElementById('homeWins').textContent = s.vitorias;
      document.getElementById('homeTitles').textContent = s.titulos;
      document.getElementById('homeTeamTitles').textContent = s.construtores;
    }).catch(() => { /* ficam os números já escritos no HTML */ });
  }, { rootMargin: '800px' });
  pilotObserver.observe(pilotSection);
}
