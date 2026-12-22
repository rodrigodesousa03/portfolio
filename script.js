// =============================================
// TEXTOS (home e currículo)
// O HTML já traz a versão em português; este arquivo troca o idioma.
// =============================================
const i18nData = {
  pt: {
    nav: { career: "Carreira", projects: "Projetos", partner: "Parcerias", driver: "Piloto", cv: "Currículo" },
    hero: {
      headline: "Engenheiro de software especialista em backend, com Go e Java.",
      sub: "Trabalho no PicPay desde 2024 e tenho mais de 10 anos de experiência. Moro em Barueri, São Paulo.",
      doors: "O que traz você aqui?",
      d1: "Estou recrutando", d1sub: "Cargo atual, trajetória, formação e currículo",
      d2: "Sou de tecnologia", d2sub: "O que eu já construí, o código e a stack",
      d3: "Quero uma parceria", d3sub: "No que posso ajudar e como falar comigo"
    },
    carreira: {
      title: "Mais de dez anos de backend, hoje no PicPay",
      lead: "Já atuei em startups, fintechs e grandes empresas do mercado brasileiro, como desenvolvedor e como líder técnico. Meu trabalho é construir sistemas robustos, escaláveis e de alta performance.",
      cvBtn: "Ver currículo",
      eduTitle: "Formação"
    },
    jobs: {
      j1Date: "ago/2026 a hoje", j1Role: "Engenheiro de Software Especialista",
      j2Date: "ago/2024 a ago/2026", j2Role: "Analista de Desenvolvimento de Sistemas Sênior",
      j3Date: "nov/2022 a ago/2024", j3Role: "Líder Técnico",
      j4Date: "abr/2022 a nov/2022", j4Role: "Engenheiro de Software Sênior",
      j5Date: "jul/2021 a abr/2022", j5Role: "Analista Desenvolvedor Sênior",
      j6Date: "ago/2015 a jul/2021", j6Role: "Java Developer"
    },
    edu: {
      e1: "Pós-graduação em Desenvolvimento e Gestão de Projetos em Fábrica de Software",
      e2: "Bacharelado em Sistemas de Informação"
    },
    projetos: {
      title: "O que construo fora do trabalho",
      lead: "Corro em simuladores desde 2018, e meus projetos pessoais giram em torno do automobilismo virtual.",
      hubDesc: "Sistema completo para gerenciar e exibir resultados de corridas virtuais, com dados de pilotos, campeonatos e estatísticas detalhadas.",
      hub1: "Pilotos", hub2: "Campeonatos", hub3: "Resultados", hub4: "Estatísticas",
      resDesc: "Ferramenta desktop que transforma os logs dos simuladores em resultados formatados. Suporta iRacing, Assetto Corsa, Automobilista, rFactor e outros. O código está no GitHub, com 37 releases publicadas.",
      resLog: "Log do simulador", resOut: "Resultado formatado", resNote: "Exemplo ilustrativo", resDriver: "Piloto",
      gripDesc: "Site oficial da equipe de automobilismo virtual pela qual corro, no ar com toda a história dela desde 2008.",
      grip1: "pilotos", grip2: "títulos", grip3: "anos de história",
      visitSite: "Visitar site", viewGithub: "Ver código no GitHub"
    },
    stack: {
      title: "Stack",
      main: "Principais", mainDesc: "Go e Java com Spring Boot, em APIs REST e microserviços.",
      data: "Dados", msg: "Mensageria", ops: "Entrega e operação", quality: "Qualidade", other: "Também uso",
      tests: "Testes automatizados"
    },
    parceria: {
      title: "Quer construir algo comigo?",
      lead: "Estou aberto a novos projetos, desafios técnicos e colaborações. Escolha o assunto e o e-mail já abre com o título preenchido.",
      p1: "Tirar um projeto do papel", p1sub: "Um sistema, uma API ou um site",
      p2: "Resolver um desafio técnico", p2sub: "Arquitetura, desempenho, integração",
      p3: "Algo no automobilismo virtual", p3sub: "Para ligas, equipes e campeonatos",
      or: "Ou me encontre por aqui"
    },
    piloto: {
      title: "Também sou piloto virtual", races: "corridas", wins: "vitórias", titles: "títulos",
      btn: "Ver meu histórico completo"
    },
    cv: {
      print: "Imprimir ou salvar em PDF", role: "Engenheiro de Software Especialista",
      summaryTitle: "Resumo", expTitle: "Experiência", projTitle: "Projetos pessoais",
      summary: "Engenheiro de software com mais de 10 anos de experiência em backend, especializado em Go, Java, microserviços e APIs de alto desempenho. Forte domínio de mensageria, bancos relacionais e não relacionais e práticas de DevOps e Cloud. Já atuei como líder técnico.",
      hub: "Sistema de gerenciamento e exibição de resultados de corridas virtuais. Go, REST API.",
      res: "Ferramenta que transforma logs de simuladores em resultados formatados. Java, 37 releases.",
      grip: "Site oficial da equipe Grip Racing. HTML, CSS e JavaScript."
    }
  },
  en: {
    nav: { career: "Career", projects: "Projects", partner: "Work together", driver: "Driver", cv: "Résumé" },
    hero: {
      headline: "Specialist backend engineer, working with Go and Java.",
      sub: "I have been at PicPay since 2024 and have more than 10 years of experience. I live in Barueri, São Paulo, Brazil.",
      doors: "What brings you here?",
      d1: "I'm recruiting", d1sub: "Current role, career, education and résumé",
      d2: "I work in tech", d2sub: "What I have built, the code and the stack",
      d3: "I want to team up", d3sub: "How I can help and how to reach me"
    },
    carreira: {
      title: "Over ten years of backend, now at PicPay",
      lead: "I have worked at startups, fintechs and large companies in the Brazilian market, as a developer and as a tech lead. My job is building robust, scalable, high-performance systems.",
      cvBtn: "View résumé",
      eduTitle: "Education"
    },
    jobs: {
      j1Date: "Aug 2026 to today", j1Role: "Specialist Software Engineer",
      j2Date: "Aug 2024 to Aug 2026", j2Role: "Senior Systems Development Analyst",
      j3Date: "Nov 2022 to Aug 2024", j3Role: "Tech Lead",
      j4Date: "Apr 2022 to Nov 2022", j4Role: "Senior Software Engineer",
      j5Date: "Jul 2021 to Apr 2022", j5Role: "Senior Development Analyst",
      j6Date: "Aug 2015 to Jul 2021", j6Role: "Java Developer"
    },
    edu: {
      e1: "Postgraduate degree in Software Factory Project Development and Management",
      e2: "Bachelor's degree in Information Systems"
    },
    projetos: {
      title: "What I build outside work",
      lead: "I have raced in simulators since 2018, and my personal projects revolve around virtual motorsport.",
      hubDesc: "Complete system for managing and displaying virtual racing results, with driver data, championships and detailed statistics.",
      hub1: "Drivers", hub2: "Championships", hub3: "Results", hub4: "Statistics",
      resDesc: "Desktop tool that turns simulator logs into formatted results. Supports iRacing, Assetto Corsa, Automobilista, rFactor and others. The code is on GitHub, with 37 published releases.",
      resLog: "Simulator log", resOut: "Formatted result", resNote: "Illustrative example", resDriver: "Driver",
      gripDesc: "Official website of the virtual racing team I drive for, telling its whole story since 2008.",
      grip1: "drivers", grip2: "titles", grip3: "years of history",
      visitSite: "Visit site", viewGithub: "View code on GitHub"
    },
    stack: {
      title: "Stack",
      main: "Main", mainDesc: "Go and Java with Spring Boot, in REST APIs and microservices.",
      data: "Data", msg: "Messaging", ops: "Delivery and operations", quality: "Quality", other: "I also use",
      tests: "Automated testing"
    },
    parceria: {
      title: "Want to build something with me?",
      lead: "I am open to new projects, technical challenges and collaborations. Pick a subject and the e-mail opens with the title filled in.",
      p1: "Get a project off the ground", p1sub: "A system, an API or a website",
      p2: "Solve a technical challenge", p2sub: "Architecture, performance, integration",
      p3: "Something in virtual racing", p3sub: "For leagues, teams and championships",
      or: "Or find me here"
    },
    piloto: {
      title: "I am also a virtual racing driver", races: "races", wins: "wins", titles: "titles",
      btn: "See my full record"
    },
    cv: {
      print: "Print or save as PDF", role: "Specialist Software Engineer",
      summaryTitle: "Summary", expTitle: "Experience", projTitle: "Personal projects",
      summary: "Software engineer with more than 10 years of backend experience, specialized in Go, Java, microservices and high-performance APIs. Strong command of messaging, relational and non-relational databases, and DevOps and Cloud practices. Previously a tech lead.",
      hub: "System for managing and displaying virtual racing results. Go, REST API.",
      res: "Tool that turns simulator logs into formatted results. Java, 37 releases.",
      grip: "Official website of the Grip Racing team. HTML, CSS and JavaScript."
    }
  }
};

let currentLang = localStorage.getItem('lang') || 'pt';

function getKey(obj, path) {
  return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = getKey(i18nData[currentLang], el.dataset.i18n);
    if (val !== null) el.textContent = val;
  });
  // O assunto do e-mail acompanha o idioma
  document.querySelectorAll('[data-subject]').forEach(el => {
    el.href = 'mailto:rdsousa91@gmail.com?subject=' + encodeURIComponent(getKey(i18nData[currentLang], el.dataset.subject));
  });
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  currentLang = currentLang === 'pt' ? 'en' : 'pt';
  localStorage.setItem('lang', currentLang);
  applyTranslations();
});

document.getElementById('year').textContent = new Date().getFullYear();
applyTranslations();

// =============================================
// MENU
// =============================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
    if (link) link.classList.toggle('active', entry.isIntersecting);
  });
}, { rootMargin: '-45% 0px -55% 0px' });

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// =============================================
// CARREIRA — barras proporcionais ao tempo em cada cargo
// data-from / data-to no formato AAAA-MM; sem data-to, vai até hoje.
// =============================================
const career = document.querySelector('.career');
if (career) {
  const today = new Date();
  const toYears = s => { const [y, m] = s.split('-').map(Number); return y + (m - 1) / 12; };
  const start = 2015;
  const end = today.getFullYear() + (today.getMonth() + 1) / 12;
  const pct = v => ((v - start) / (end - start)) * 100;

  career.querySelectorAll('li').forEach(li => {
    const from = toYears(li.dataset.from);
    const to = li.dataset.to ? toYears(li.dataset.to) : end;
    li.style.setProperty('--from', pct(from) + '%');
    li.style.setProperty('--size', (pct(to) - pct(from)) + '%');
  });

  document.querySelector('.career-axis').innerHTML = [2015, 2018, 2021, 2024]
    .map(y => `<span style="left:${pct(y)}%">${y}</span>`).join('');
}

// =============================================
// PILOTO — números vindos do mesmo CSV da página do piloto
// =============================================
if (window.DriverData && document.getElementById('homeRaces')) {
  DriverData.loadDriverData().then(({ etapas }) => {
    const s = DriverData.computeStatsBar(etapas);
    document.getElementById('homeRaces').textContent = s.corridas;
    document.getElementById('homeWins').textContent = s.vitorias;
    document.getElementById('homeTitles').textContent = s.titulos + s.construtores;
  }).catch(() => { /* ficam os números já escritos no HTML */ });
}
