// =============================================
// DRIVER PAGE — UI layer
// Consome window.DriverData (driver-data.js). Não recalcula nada aqui,
// apenas formata/renderiza o que a camada de dados já entrega pronto.
// =============================================

// ---------------------------------------------
// I18N
// ---------------------------------------------
const driverI18n = {
  pt: {
    meta: { title: 'Piloto | Rodrigo de Sousa' },
    footer: { place: 'Barueri, São Paulo, Brasil' },
    cta: {
      title: 'Organiza uma liga ou equipe?',
      text: 'Também crio sistemas e sites para o automobilismo virtual. Vamos conversar.',
      btn: 'Falar comigo'
    },
    nav: {
      career: 'Carreira', projects: 'Projetos', tech: 'Tecnologias', contact: 'Contato', driver: 'Piloto', cv: 'Currículo'
    },
    hero: {
      tag: 'Perfil do piloto',
      since: 'Corro em simuladores desde',
      titlesLabel: 'Títulos de Piloto',
      constructorsLabel: 'Títulos de Construtores'
    },
    statsBar: {
      races: 'Corridas', podiums: 'Pódios', wins: 'Vitórias', poles: 'Poles',
      fastlaps: 'Voltas Mais Rápidas', hattricks: 'Hat-tricks', chelems: 'Chelems', titles: 'Títulos'
    },
    chart: {
      title: 'Performance por Ano', table: 'Ver dados em tabela', year: 'Ano',
      dsRaces: 'Corridas', dsPodiums: 'Pódios', dsWins: 'Vitórias', dsPoles: 'Poles'
    },
    tabs: {
      sectionTitle: 'Histórico Completo',
      label: 'Histórico',
      video: 'Vídeo',
      years: 'Histórico por Ano',
      leagues: 'Campeonatos por Liga',
      circuits: 'Histórico de Circuitos',
      loading: 'Carregando...',
      noData: 'Nenhum dado disponível',
      error: 'Não foi possível carregar os dados. Tente recarregar a página.',
      showAll: 'Mostrar todos os circuitos',
      seasonSingular: 'temporada', seasonPlural: 'temporadas',
      raceSingular: 'corrida', racePlural: 'corridas',
      championshipSingular: 'campeonato', championshipPlural: 'campeonatos'
    },
    circuitsTab: { top3Title: 'Top 3 por Circuito', dnf: 'Abandonos' },
    sidebar: {
      advancedTitle: 'Estatísticas Avançadas',
      podiumRate: 'Taxa de Pódios',
      winRate: 'Taxa de Vitórias',
      top10Rate: 'Taxa de Top 10',
      dnfRate: 'Taxa de Abandono',
      racesPerPodium: 'Corridas por Pódio',
      racesPerWin: 'Corridas por Vitória',
      highlightsTitle: 'Destaques',
      bestResult: 'Melhor Resultado',
      podiumStreak: 'Pódios Consecutivos',
      winStreak: 'Sequência de Vitórias',
      circuitsWon: 'Circuitos Vencidos',
      leaguesWithTitle: 'Ligas com Título',
      noHighlights: 'Sem destaques disponíveis',
      teamStartTitle: 'Equipe & Largada',
      avgStart: 'Largada Média',
      avgGain: 'Ganho Médio de Posições',
      bestStart: 'Melhor Largada',
      biggestGain: 'Maior Ganho de Posições',
      simuladorTitle: 'Por Simulador'
    },
    popover: {
      firstAchieved: 'Primeira vez',
      streakRaces: 'Corridas da sequência',
      of: 'de'
    },
    filter: {
      year: 'Ano', league: 'Liga', simulator: 'Simulador',
      all: 'Todos', allFem: 'Todas',
      clear: '✕ Limpar filtros'
    },
    timeline: {
      title: 'Linha do Tempo'
    },
    milestones: {
      firstRace: 'Primeira Corrida',
      firstPodium: 'Primeiro Pódio',
      firstWin: 'Primeira Vitória',
      firstPole: 'Primeira Pole',
      firstFastLap: 'Primeira Volta Mais Rápida',
      firstHatTrick: 'Primeiro Hat-Trick',
      firstChelem: 'Primeiro Chelem',
      firstDriverTitle: 'Primeiro Título (Piloto)',
      firstConstructorTitle: 'Primeiro Título (Construtores)'
    },
    modal: {
      close: 'Fechar',
      sortNewest: 'Mais Recentes',
      sortOldest: 'Mais Antigas',
      noVideo: 'Vídeo não disponível',
      titlesModalTitle: 'Títulos',
      badgeDriver: 'Piloto',
      badgeConstructor: 'Construtores',
      start: 'Largada', finish: 'Chegada', at: 'às'
    }
  },
  en: {
    meta: { title: 'Driver | Rodrigo de Sousa' },
    footer: { place: 'Barueri, São Paulo, Brazil' },
    cta: {
      title: 'Do you run a league or a team?',
      text: 'I also build systems and websites for virtual racing. Let\'s talk.',
      btn: 'Get in touch'
    },
    nav: {
      career: 'Career', projects: 'Projects', tech: 'Tech', contact: 'Contact', driver: 'Driver', cv: 'Résumé'
    },
    hero: {
      tag: 'Driver profile',
      since: 'Sim racing since',
      titlesLabel: 'Driver Titles',
      constructorsLabel: 'Constructors\' Titles'
    },
    statsBar: {
      races: 'Races', podiums: 'Podiums', wins: 'Wins', poles: 'Poles',
      fastlaps: 'Fastest Laps', hattricks: 'Hat-tricks', chelems: 'Grand Chelems', titles: 'Titles'
    },
    chart: {
      title: 'Performance by Year', table: 'View data as a table', year: 'Year',
      dsRaces: 'Races', dsPodiums: 'Podiums', dsWins: 'Wins', dsPoles: 'Poles'
    },
    tabs: {
      sectionTitle: 'Complete History',
      label: 'History',
      video: 'Video',
      years: 'History by Year',
      leagues: 'Championships by League',
      circuits: 'Circuit History',
      loading: 'Loading...',
      noData: 'No data available',
      error: 'The data could not be loaded. Try reloading the page.',
      showAll: 'Show all circuits',
      seasonSingular: 'season', seasonPlural: 'seasons',
      raceSingular: 'race', racePlural: 'races',
      championshipSingular: 'championship', championshipPlural: 'championships'
    },
    circuitsTab: { top3Title: 'Top 3 by Circuit', dnf: 'Retirements' },
    sidebar: {
      advancedTitle: 'Advanced Stats',
      podiumRate: 'Podium Rate',
      winRate: 'Win Rate',
      top10Rate: 'Top 10 Rate',
      dnfRate: 'DNF Rate',
      racesPerPodium: 'Races per Podium',
      racesPerWin: 'Races per Win',
      highlightsTitle: 'Highlights',
      bestResult: 'Best Result',
      podiumStreak: 'Consecutive Podiums',
      winStreak: 'Win Streak',
      circuitsWon: 'Circuits Won',
      leaguesWithTitle: 'Leagues with a Title',
      noHighlights: 'No highlights available',
      teamStartTitle: 'Team & Starting Grid',
      avgStart: 'Average Start',
      avgGain: 'Average Positions Gained',
      bestStart: 'Best Start',
      biggestGain: 'Most Positions Gained',
      simuladorTitle: 'By Simulator'
    },
    popover: {
      firstAchieved: 'First achieved',
      streakRaces: 'Streak races',
      of: 'of'
    },
    filter: {
      year: 'Year', league: 'League', simulator: 'Simulator',
      all: 'All', allFem: 'All',
      clear: '✕ Clear filters'
    },
    timeline: {
      title: 'Timeline'
    },
    milestones: {
      firstRace: 'First Race',
      firstPodium: 'First Podium',
      firstWin: 'First Win',
      firstPole: 'First Pole',
      firstFastLap: 'First Fastest Lap',
      firstHatTrick: 'First Hat-Trick',
      firstChelem: 'First Grand Chelem',
      firstDriverTitle: 'First Title (Driver)',
      firstConstructorTitle: 'First Title (Constructors)'
    },
    modal: {
      close: 'Close',
      sortNewest: 'Newest First',
      sortOldest: 'Oldest First',
      noVideo: 'Video not available',
      titlesModalTitle: 'Titles',
      badgeDriver: 'Driver',
      badgeConstructor: 'Constructors',
      start: 'Start', finish: 'Finish', at: 'at'
    }
  }
};

let t = driverI18n[SiteLang.get()];

function getKey(obj, path) {
  return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
}

// Mapeia os labels fixos (em pt-BR) devolvidos por DriverData.computeMilestones()
// para as chaves de tradução — a camada de dados não é alterada, só a exibição.
const MILESTONE_KEY_MAP = {
  'Primeira Corrida': 'firstRace',
  'Primeiro Pódio': 'firstPodium',
  'Primeira Vitória': 'firstWin',
  'Primeira Pole': 'firstPole',
  'Primeira Volta Mais Rápida': 'firstFastLap',
  'Primeiro Hat-Trick': 'firstHatTrick',
  'Primeiro Chelem': 'firstChelem',
  'Primeiro Título (Piloto)': 'firstDriverTitle',
  'Primeiro Título (Construtores)': 'firstConstructorTitle'
};

// Ícones SVG (traço em currentColor). A camada de dados devolve emojis como
// marcadores; withIcons() troca cada um pelo SVG correspondente na exibição.
const ICON_PATHS = {
  races: '<path d="M5 22V3h15v11H5M10 3v11M15 3v11M5 8.5h15"/>',
  podiums: '<path d="M2 21v-6h6.5V8h7v4H22v9z"/>',
  wins: '<circle cx="12" cy="15" r="6.5"/><path d="M8 9 5 2h14l-3 7M10.8 13.2l1.7-1V18"/>',
  second: '<circle cx="12" cy="15" r="6.5"/><path d="M8 9 5 2h14l-3 7M10.3 13.2c.6-1.6 3.4-1.2 3.2.5-.2 1.4-3.3 2.4-3.3 4.1h3.6"/>',
  third: '<circle cx="12" cy="15" r="6.5"/><path d="M8 9 5 2h14l-3 7M10.3 12.4h3.2L12 14.4c2.6 0 2.4 3.6 0 3.6-.9 0-1.5-.3-1.9-.9"/>',
  poles: '<path d="M5 22V3l14 5.5L5 14"/>',
  fastlaps: '<circle cx="12" cy="14" r="8"/><path d="M12 14V9M9 2h6M12 2v4M18.5 7.5 20 6"/>',
  hattricks: '<path d="M2 19h20M6 19V4h12v15M6 14h12"/>',
  chelems: '<path d="M3 19V6l5 5 4-7 4 7 5-5v13z"/>',
  titles: '<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3c0 4 1.5 5.5 4.5 6M17 5h4c0 4-1.5 5.5-4.5 6M12 14v6M7 21h10"/>',
  constructors: '<circle cx="8.5" cy="8" r="4"/><path d="M1.5 21c0-9 14-9 14 0M16 4.2a4 4 0 0 1 0 7.6M18.5 14.5c2.5 1 4 3.2 4 6.5"/>'
};

const EMOJI_ICONS = {
  '🏁': 'races', '🏅': 'podiums', '🥇': 'wins', '🥈': 'second', '🥉': 'third',
  '🚩': 'poles', '⚡': 'fastlaps', '⏱': 'fastlaps', '🎩': 'hattricks',
  '👑': 'chelems', '🏆': 'titles', '👥': 'constructors'
};

// A camada de dados marca a pole com o emoji da volta rápida; aqui ela usa a bandeira
// usada no resto da página.
function milestoneIcon(m) {
  return m.label === 'Primeira Pole' ? icon('poles') : withIcons(m.icon);
}

function iconLabel(name) {
  if (name === 'second') return 'P2';
  if (name === 'third') return 'P3';
  if (name === 'constructors') return t.modal.badgeConstructor;
  return t.statsBar[name] || '';
}

function icon(name) {
  const label = esc(iconLabel(name));
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" role="img" aria-label="${label}"><title>${label}</title>${ICON_PATHS[name]}</svg>`;
}

function withIcons(str) {
  return String(str || '').replace(/\uFE0F/g, '')
    .replace(/\p{Extended_Pictographic}/gu, ch => EMOJI_ICONS[ch] ? icon(EMOJI_ICONS[ch]) : ch);
}

// ---------------------------------------------
// STATE
// ---------------------------------------------
let etapas = [];
let top3Circuitos = [];
let dataLoaded = false;
let careerStartYear = null;

let allAnos = [];
let allLigas = [];
let allSimuladores = [];
let filters = { ano: '', liga: '', simulador: '' };

let statsBar = null;
let advancedStats = null;
let recordes = null;
let byAno = [];
let byLiga = [];
let byCircuito = [];
let byEquipe = [];
let bySimulador = [];
let startStats = null;
let milestones = [];

let yearlyChartInstance = null;

let currentModalRaces = [];
let statModalSortDesc = true;

// ---------------------------------------------
// HELPERS
// ---------------------------------------------
function esc(str) {
  return String(str === undefined || str === null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function pl(n, singular, plural) { return n === 1 ? singular : plural; }

function getFilteredEtapas() {
  return etapas.filter(r =>
    (!filters.ano || r['Ano'] === filters.ano) &&
    (!filters.liga || r['Liga'] === filters.liga) &&
    (!filters.simulador || DriverData.normalizeSimulador(r['Simulador']) === filters.simulador)
  );
}

function posClassFor(row) {
  const pos = DriverData.formatPosition(row);
  if (pos === 'P1') return 'p1';
  if (pos === 'P2') return 'p2';
  if (pos === 'P3') return 'p3';
  if (pos === 'DNF' || pos === 'DNS' || pos === 'DSQ') return 'dnf';
  return '';
}

// ---------------------------------------------
// POPOVERS — explicação/detalhe ao passar o mouse (ou tocar, no mobile)
// ---------------------------------------------
function popoverHtml(title, bodyHtml) {
  return `<div class="driver-popover">
    <div class="driver-popover-title">${esc(title)}</div>
    ${bodyHtml}
  </div>`;
}

function popoverRaceListHtml(rows) {
  if (!rows || !rows.length) return `<p class="driver-popover-empty">-</p>`;
  return `<ul class="driver-popover-list">
    ${rows.map(r => `<li>
      <span class="driver-popover-pos ${posClassFor(r)}">${esc(DriverData.formatPosition(r))}</span>
      <span class="driver-popover-item-main">${esc(r['Pista'])}</span>
      <span class="driver-popover-item-sub">${esc(fmtDate(r['Data']))}</span>
    </li>`).join('')}
  </ul>`;
}

function popoverTextListHtml(items) {
  if (!items || !items.length) return `<p class="driver-popover-empty">-</p>`;
  return `<ul class="driver-popover-list driver-popover-list--plain">
    ${items.map(i => `<li>${esc(i)}</li>`).join('')}
  </ul>`;
}

// Item de sidebar (label + valor) com popover opcional. `popover` já vem
// pronto (via popoverHtml) ou null/undefined pra um item sem explicação.
const SPELLING = {
  'Brasilia': 'Brasília', 'Goiania': 'Goiânia', 'Guapore': 'Guaporé', 'Taruma': 'Tarumã',
  'Velo Citta': 'Velo Città', 'Jacarepagua': 'Jacarepaguá', 'Cordoba': 'Córdoba',
  'Nurburgring': 'Nürburgring', 'Hockenhein': 'Hockenheim', 'Hermanos Rodriguez': 'Hermanos Rodríguez',
  'Campeonatos Classicos': 'Campeonatos Clássicos'
};

// 17/01/18 é ambíguo em inglês: vira 17 Jan 2018
function fmtDate(value) {
  const date = SiteLang.get() === 'en' && DriverData.parseDatePtBR(value);
  return date ? date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : value;
}

function fmtNumber(value) {
  return SiteLang.get() === 'pt' ? String(value).replace(/(\d)\.(\d)/, '$1,$2') : String(value);
}

function statItemHtml(label, value, popover) {
  const inner = `<span class="driver-highlight-label">${esc(label)}</span>
    <span class="driver-highlight-value">${esc(fmtNumber(value))}</span>`;
  if (!popover) return `<div class="driver-highlight-item">${inner}</div>`;
  return `<div class="driver-has-popover">
    <button type="button" class="driver-highlight-item" aria-expanded="false">${inner}</button>
    ${popover}
  </div>`;
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function toYouTubeEmbed(link) {
  const url = String(link || '').trim();
  if (!url || url.toUpperCase() === 'N/A' || url === '-') return null;
  if (!/^https?:\/\//i.test(url)) return null;
  try {
    if (url.includes('youtube.com/watch')) {
      const parsed = new URL(url);
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1].split('?')[0].split('&')[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch (e) {
    return null;
  }
  return null;
}

// Agrupa corridas com título (Campeão/Construtores) por Liga+Temporada+Categoria.
// Mesma chave de agrupamento usada em DriverData.computeStatsBar/summarize,
// só que aqui devolvemos os grupos em vez de só a contagem (para o modal de Títulos).
function computeTitleGroups(rows) {
  const map = new Map();
  rows.forEach(r => {
    const isCampeao = DriverData.isSim(r['Campeão']);
    const isConstrutores = DriverData.isSim(r['Construtores']);
    if (!isCampeao && !isConstrutores) return;
    const key = r['Liga'] + '|||' + r['Temporada'] + '|||' + r['Categoria'];
    if (!map.has(key)) {
      map.set(key, { liga: r['Liga'], temporada: r['Temporada'], categoria: r['Categoria'], piloto: false, construtores: false });
    }
    const g = map.get(key);
    if (isCampeao) g.piloto = true;
    if (isConstrutores) g.construtores = true;
  });
  return [...map.values()].sort((a, b) => a.temporada.localeCompare(b.temporada));
}

// ---------------------------------------------
// RENDER — HERO
// ---------------------------------------------
function renderHero() {
  const periodEl = document.getElementById('driverPeriod');
  if (periodEl) periodEl.textContent = `${t.hero.since} ${careerStartYear !== null ? careerStartYear : '-'}`;

  const medalsEl = document.getElementById('driverMedals');
  if (!medalsEl) return;
  const medals = [];
  if (statsBar.titulos > 0) medals.push(medalHtml(icon('titles'), statsBar.titulos, t.hero.titlesLabel, 'titles-driver'));
  if (statsBar.construtores > 0) medals.push(medalHtml(icon('constructors'), statsBar.construtores, t.hero.constructorsLabel, 'titles-constructor'));
  medalsEl.innerHTML = medals.join('');
}

function medalHtml(iconHtml, count, label, statType) {
  return `<button type="button" class="driver-medal" data-stat="${statType}">
    ${iconHtml}
    <span class="driver-medal-count">${count}</span>
    <span class="driver-medal-label">${esc(label)}</span>
  </button>`;
}

// ---------------------------------------------
// RENDER — STATS BAR
// ---------------------------------------------
const counterTimers = new WeakMap();

function animateCounterEl(el, target, duration) {
  if (!el) return;
  duration = duration || 800;
  const existing = counterTimers.get(el);
  if (existing) cancelAnimationFrame(existing);

  const start = parseInt(el.textContent, 10) || 0;
  if (start === target) { el.textContent = String(target); return; }
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    const value = Math.round(start + (target - start) * eased);
    el.textContent = String(value);
    if (progress < 1) {
      counterTimers.set(el, requestAnimationFrame(tick));
    } else {
      el.textContent = String(target);
      counterTimers.delete(el);
    }
  }
  counterTimers.set(el, requestAnimationFrame(tick));
}

function renderStatsBar() {
  const set = (id, val) => animateCounterEl(document.getElementById(id), val);
  set('statRaces', statsBar.corridas);
  set('statPodiums', statsBar.podios);
  set('statWins', statsBar.vitorias);
  set('statPoles', statsBar.poles);
  set('statFastLaps', statsBar.fastLaps);
  set('statHatTricks', statsBar.hatTricks);
  set('statChelems', statsBar.chelems);
  set('statTitles', statsBar.titulos + statsBar.construtores);
}

// ---------------------------------------------
// RENDER — SIDEBAR
// ---------------------------------------------
function renderSidebarAdvanced() {
  const container = document.getElementById('advancedStatsContainer');
  if (!container || !advancedStats) return;
  const a = advancedStats;

  const items = [
    statItemHtml(t.sidebar.podiumRate, a.taxaPodios,
      popoverHtml(t.sidebar.podiumRate, popoverTextListHtml([`${a.podios} ${pl(a.podios, t.tabs.raceSingular, t.tabs.racePlural)} ${t.popover.of} ${a.corridas}`]))),
    statItemHtml(t.sidebar.winRate, a.taxaVitorias,
      popoverHtml(t.sidebar.winRate, popoverTextListHtml([`${a.vitorias} ${pl(a.vitorias, t.tabs.raceSingular, t.tabs.racePlural)} ${t.popover.of} ${a.corridas}`]))),
    statItemHtml(t.sidebar.top10Rate, a.taxaTop10,
      popoverHtml(t.sidebar.top10Rate, popoverTextListHtml([`Top 10 ${t.popover.of} ${a.corridas}: ${a.top10}`]))),
    statItemHtml(t.sidebar.racesPerPodium, a.etapasPorPodio,
      popoverHtml(t.sidebar.racesPerPodium, popoverTextListHtml([`${a.corridas} ${pl(a.corridas, t.tabs.raceSingular, t.tabs.racePlural)}`, `${a.podios} ${t.statsBar.podiums.toLowerCase()}`]))),
    statItemHtml(t.sidebar.racesPerWin, a.etapasPorVitoria,
      popoverHtml(t.sidebar.racesPerWin, popoverTextListHtml([`${a.corridas} ${pl(a.corridas, t.tabs.raceSingular, t.tabs.racePlural)}`, `${a.vitorias} ${t.statsBar.wins.toLowerCase()}`]))),
    statItemHtml(t.sidebar.dnfRate, a.taxaAbandono,
      popoverHtml(t.sidebar.dnfRate, popoverTextListHtml([`DNF: ${a.abandonos} ${t.popover.of} ${a.corridas}`])))
  ];

  container.innerHTML = items.join('');
}

function renderRecordes() {
  const container = document.getElementById('recordesContainer');
  if (!container) return;
  if (!recordes) {
    container.innerHTML = `<p class="driver-loading-text">${esc(t.sidebar.noHighlights)}</p>`;
    return;
  }
  const items = [];
  if (recordes.melhorResultado !== null && recordes.melhorResultado !== undefined) {
    const pop = recordes.melhorResultadoRace
      ? popoverHtml(t.popover.firstAchieved, popoverRaceListHtml([recordes.melhorResultadoRace]))
      : null;
    items.push(statItemHtml(t.sidebar.bestResult, 'P' + recordes.melhorResultado, pop));
  }
  if (recordes.maxPodiosConsecutivos > 0) {
    items.push(statItemHtml(t.sidebar.podiumStreak, recordes.maxPodiosConsecutivos,
      popoverHtml(t.popover.streakRaces, popoverRaceListHtml(recordes.podiumStreakRaces))));
  }
  if (recordes.maxVitoriasConsecutivas > 0) {
    items.push(statItemHtml(t.sidebar.winStreak, recordes.maxVitoriasConsecutivas,
      popoverHtml(t.popover.streakRaces, popoverRaceListHtml(recordes.winStreakRaces))));
  }
  if (recordes.circuitosComVitoria > 0) {
    items.push(statItemHtml(t.sidebar.circuitsWon, recordes.circuitosComVitoria,
      popoverHtml(t.sidebar.circuitsWon, popoverTextListHtml(recordes.circuitosComVitoriaList))));
  }
  if (recordes.ligasComTitulo > 0) {
    items.push(statItemHtml(t.sidebar.leaguesWithTitle, recordes.ligasComTitulo,
      popoverHtml(t.sidebar.leaguesWithTitle, popoverTextListHtml(recordes.ligasComTituloList))));
  }

  container.innerHTML = items.length ? items.join('') : `<p class="driver-loading-text">${esc(t.sidebar.noHighlights)}</p>`;
}

function renderTeamStart() {
  const container = document.getElementById('teamStartContainer');
  if (!container) return;

  const items = [];
  byEquipe.forEach(g => {
    items.push(statItemHtml(g.equipe, `${g.rows.length} ${pl(g.rows.length, t.tabs.raceSingular, t.tabs.racePlural)}`));
  });
  if (startStats) {
    items.push(statItemHtml(t.sidebar.avgStart, 'P' + startStats.avgStart));
    items.push(statItemHtml(t.sidebar.avgGain, startStats.avgGain));
    const bestStartPop = startStats.melhorLargadaRace
      ? popoverHtml(t.popover.firstAchieved, popoverRaceListHtml([startStats.melhorLargadaRace]))
      : null;
    items.push(statItemHtml(t.sidebar.bestStart, 'P' + startStats.melhorLargada, bestStartPop));

    if (startStats.maiorGanho !== null && startStats.maiorGanhoRace) {
      const gainPop = popoverHtml(t.popover.firstAchieved, popoverRaceListHtml([startStats.maiorGanhoRace]));
      items.push(statItemHtml(t.sidebar.biggestGain, '+' + startStats.maiorGanho, gainPop));
    }
  }

  container.innerHTML = items.length ? items.join('') : `<p class="driver-loading-text">${esc(t.sidebar.noHighlights)}</p>`;
}

function renderSimulador() {
  const container = document.getElementById('simuladorContainer');
  if (!container) return;

  const items = bySimulador.map(g => {
    const s = g.stats;
    const pop = popoverHtml(g.simulador, popoverTextListHtml([
      `${t.statsBar.podiums}: ${s.podios}`,
      `${t.statsBar.wins}: ${s.vitorias}`,
      `${t.statsBar.poles}: ${s.poles}`,
      `${t.statsBar.fastlaps}: ${s.fastLaps}`,
      `${t.statsBar.hattricks}: ${s.hatTricks}`
    ]));
    return statItemHtml(g.simulador, `${g.rows.length} ${pl(g.rows.length, t.tabs.raceSingular, t.tabs.racePlural)}`, pop);
  });

  container.innerHTML = items.length ? items.join('') : `<p class="driver-loading-text">${esc(t.sidebar.noHighlights)}</p>`;
}

// ---------------------------------------------
// FILTRO GLOBAL (Ano / Liga / Simulador)
// ---------------------------------------------
function fillFilterSelect(id, values, current, allLabel) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = [`<option value="">${esc(allLabel)}</option>`]
    .concat(values.map(v => `<option value="${esc(v)}"${v === current ? ' selected' : ''}>${esc(v)}</option>`))
    .join('');
}

function renderFilterBar() {
  fillFilterSelect('filterAno', allAnos, filters.ano, t.filter.all);
  fillFilterSelect('filterLiga', allLigas, filters.liga, t.filter.allFem);
  fillFilterSelect('filterSimulador', allSimuladores, filters.simulador, t.filter.all);

  const clearBtn = document.getElementById('filterClearBtn');
  if (clearBtn) clearBtn.hidden = !(filters.ano || filters.liga || filters.simulador);
}

const filterAnoEl = document.getElementById('filterAno');
const filterLigaEl = document.getElementById('filterLiga');
const filterSimuladorEl = document.getElementById('filterSimulador');
const filterClearBtnEl = document.getElementById('filterClearBtn');

if (filterAnoEl) filterAnoEl.addEventListener('change', () => { filters.ano = filterAnoEl.value; onFiltersChanged(); });
if (filterLigaEl) filterLigaEl.addEventListener('change', () => { filters.liga = filterLigaEl.value; onFiltersChanged(); });
if (filterSimuladorEl) filterSimuladorEl.addEventListener('change', () => { filters.simulador = filterSimuladorEl.value; onFiltersChanged(); });
if (filterClearBtnEl) {
  filterClearBtnEl.addEventListener('click', () => {
    filters = { ano: '', liga: '', simulador: '' };
    renderFilterBar();
    onFiltersChanged();
    document.getElementById('filterAno').focus();
  });
}

// ---------------------------------------------
// RENDER — CHART
// ---------------------------------------------
function renderChartTable() {
  const cols = [
    [t.chart.dsRaces, 'corridas'], [t.chart.dsPodiums, 'podios'],
    [t.chart.dsWins, 'vitorias'], [t.chart.dsPoles, 'poles']
  ];
  document.getElementById('chartTable').innerHTML = `
    <thead><tr><th scope="col">${esc(t.chart.year)}</th>${cols.map(c => `<th scope="col">${esc(c[0])}</th>`).join('')}</tr></thead>
    <tbody>${byAno.map(a => `<tr><th scope="row">${esc(a.ano)}</th>${cols.map(c => `<td>${a.stats[c[1]]}</td>`).join('')}</tr>`).join('')}</tbody>`;
}

function renderChart() {
  const canvas = document.getElementById('yearlyChart');
  if (!canvas) return;
  const empty = !byAno.length;
  canvas.parentElement.hidden = empty;
  document.getElementById('chartData').hidden = empty;
  document.getElementById('chartEmpty').hidden = !empty;
  if (empty) return;
  renderChartTable();
  // Sem a biblioteca do gráfico, a tabela fica aberta no lugar dele
  if (typeof Chart === 'undefined') {
    canvas.parentElement.hidden = true;
    document.getElementById('chartData').open = true;
    return;
  }
  canvas.setAttribute('aria-label', `${t.chart.title}: ${t.chart.dsRaces}, ${t.chart.dsPodiums}, ${t.chart.dsWins}, ${t.chart.dsPoles}`);
  if (yearlyChartInstance) { yearlyChartInstance.destroy(); yearlyChartInstance = null; }

  const labels = byAno.map(a => a.ano);
  const ink = cssVar('--text');
  const textColor = cssVar('--text-dim');
  const lineColor = cssVar('--line');
  const font = { family: "'Saira', sans-serif", size: 14 };

  yearlyChartInstance = new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: t.chart.dsRaces, data: byAno.map(a => a.stats.corridas), backgroundColor: '#566073' },
        { label: t.chart.dsPodiums, data: byAno.map(a => a.stats.podios), backgroundColor: '#a9b2c1' },
        { label: t.chart.dsWins, data: byAno.map(a => a.stats.vitorias), backgroundColor: cssVar('--orange') },
        { label: t.chart.dsPoles, data: byAno.map(a => a.stats.poles), backgroundColor: ink }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', align: 'start', labels: { color: ink, boxWidth: 14, boxHeight: 14, padding: 18, font } },
        tooltip: { backgroundColor: cssVar('--raise'), cornerRadius: 4, padding: 12, titleFont: font, bodyFont: font }
      },
      scales: {
        y: { beginAtZero: true, border: { display: false }, ticks: { color: textColor, precision: 0, font }, grid: { color: lineColor } },
        x: { border: { color: ink }, ticks: { color: ink, font }, grid: { display: false } }
      }
    }
  });
}

// ---------------------------------------------
// RENDER — TIMELINE VISUAL
// ---------------------------------------------
function renderTimeline() {
  const container = document.getElementById('driverTimeline');
  if (!container) return;
  if (!milestones.length) {
    container.innerHTML = `<p class="driver-loading-text">${esc(t.tabs.noData)}</p>`;
    return;
  }

  const time = m => (DriverData.parseDatePtBR(m.race['Data']) || new Date(0)).getTime();
  const ordered = [...milestones].sort((a, b) => time(a) - time(b));

  const markersHtml = ordered.map(m => {
    const idx = etapas.indexOf(m.race);
    const key = MILESTONE_KEY_MAP[m.label];
    const label = key ? t.milestones[key] : m.label;
    return `
      <li><button type="button" class="driver-timeline-marker" data-row-idx="${idx}">
        <span class="driver-timeline-dot">${milestoneIcon(m)}</span>
        <span>
          <span class="driver-timeline-date">${esc(fmtDate(m.race['Data']))}</span>
          <span class="driver-timeline-label">${esc(label)}</span>
          <span class="driver-timeline-track-name">${esc(m.race['Pista'])}</span>
        </span>
      </button></li>`;
  }).join('');

  container.innerHTML = `<ol class="driver-timeline-track">${markersHtml}</ol>`;
}

// ---------------------------------------------
// RENDER — ACCORDION HELPERS
// ---------------------------------------------
function miniStatsHtml(s) {
  const parts = [];
  if (s.vitorias) parts.push(`<span>${icon('wins')} ${s.vitorias}</span>`);
  if (s.podios) parts.push(`<span>${icon('podiums')} ${s.podios}</span>`);
  if (s.poles) parts.push(`<span>${icon('poles')} ${s.poles}</span>`);
  if (s.fastLaps) parts.push(`<span>${icon('fastlaps')} ${s.fastLaps}</span>`);
  return parts.join('');
}

function titleBadgesFor(s) {
  return icon('titles').repeat(s.titulos || 0) + icon('constructors').repeat(s.construtores || 0);
}

function accItemHtml({ name, meta, miniStats, bodyHtml, nested }) {
  return `
    <div class="driver-acc-item${nested ? ' nested' : ''}">
      <button type="button" class="driver-acc-header" data-acc-toggle aria-expanded="false">
        <span class="driver-acc-header-left">
          <span class="driver-acc-name">${name}</span>
          <span class="driver-acc-meta">${meta}</span>
        </span>
        <span class="driver-acc-mini-stats">${miniStats}</span>
        <span class="driver-acc-toggle-icon"></span>
      </button>
      <div class="driver-acc-body"><div class="driver-acc-body-inner">${bodyHtml}</div></div>
    </div>`;
}

function raceItemHtml(row) {
  return raceButtonHtml(row, `data-row-idx="${etapas.indexOf(row)}"`, '');
}

function raceButtonHtml(row, attr, extraMeta) {
  const categoria = row['Categoria'] ? ` • ${esc(row['Categoria'])}` : '';
  return `
    <button type="button" class="driver-race-item" ${attr}>
      <span class="driver-race-pos ${posClassFor(row)}">${esc(DriverData.formatPosition(row))}</span>
      <span class="driver-race-main">
        <span class="driver-race-track">${esc(row['Pista'])}</span>
        <span class="driver-race-meta">${esc(row['Liga'])}${categoria} • ${esc(row['Temporada'])}${extraMeta}</span>
      </span>
      <span class="driver-race-badges">${withIcons(DriverData.badgesForRace(row))}</span>
    </button>`;
}

function racesListHtml(rows) {
  return rows.map(raceItemHtml).join('');
}

// ---------------------------------------------
// RENDER — TAB: HISTÓRICO POR ANO
// ---------------------------------------------
function renderAnosTab() {
  const container = document.getElementById('tabAnos');
  if (!container) return;
  if (!byAno.length) { container.innerHTML = `<p class="driver-loading-text">${esc(t.tabs.noData)}</p>`; return; }

  const anosDesc = [...byAno].reverse();
  const legend = ['wins', 'podiums', 'poles', 'fastlaps'].map(k => `<span>${icon(k)} ${esc(t.statsBar[k])}</span>`).join('');
  container.innerHTML = `<p class="driver-legend">${legend}</p>` + anosDesc.map(anoItem => {
    const temporadas = DriverData.computeByTemporada(anoItem.rows);
    const s = anoItem.stats;
    const badges = titleBadgesFor(s);
    const name = `${esc(anoItem.ano)}${badges ? ' ' + badges : ''}`;
    const meta = `${temporadas.length} ${pl(temporadas.length, t.tabs.seasonSingular, t.tabs.seasonPlural)} • ${s.corridas} ${pl(s.corridas, t.tabs.raceSingular, t.tabs.racePlural)}`;
    const body = temporadas.map(temp => {
      const ts = temp.stats;
      const tBadges = titleBadgesFor(ts);
      return accItemHtml({
        name: `${esc(temp.temporada)}${tBadges ? ' ' + tBadges : ''}`,
        meta: `${temp.rows.length} ${pl(temp.rows.length, t.tabs.raceSingular, t.tabs.racePlural)}`,
        miniStats: miniStatsHtml(ts),
        bodyHtml: racesListHtml(temp.rows),
        nested: true
      });
    }).join('');
    return accItemHtml({ name, meta, miniStats: miniStatsHtml(s), bodyHtml: body, nested: false });
  }).join('');
}

// ---------------------------------------------
// RENDER — TAB: CAMPEONATOS POR LIGA
// ---------------------------------------------
function renderLigasTab() {
  const container = document.getElementById('tabLigas');
  if (!container) return;
  if (!byLiga.length) { container.innerHTML = `<p class="driver-loading-text">${esc(t.tabs.noData)}</p>`; return; }

  container.innerHTML = byLiga.map(ligaItem => {
    const grupos = DriverData.computeByTemporadaCategoria(ligaItem.rows);
    const s = ligaItem.stats;
    const badges = titleBadgesFor(s);
    const name = `${esc(ligaItem.liga)}${badges ? ' ' + badges : ''}`;
    const meta = `${grupos.length} ${pl(grupos.length, t.tabs.championshipSingular, t.tabs.championshipPlural)} • ${s.corridas} ${pl(s.corridas, t.tabs.raceSingular, t.tabs.racePlural)}`;
    const body = grupos.map(g => {
      const gs = g.stats;
      const gBadges = titleBadgesFor(gs);
      const catSuffix = g.categoria ? ` • ${esc(g.categoria)}` : '';
      return accItemHtml({
        name: `${esc(g.temporada)}${catSuffix}${gBadges ? ' ' + gBadges : ''}`,
        meta: `${g.rows.length} ${pl(g.rows.length, t.tabs.raceSingular, t.tabs.racePlural)}`,
        miniStats: miniStatsHtml(gs),
        bodyHtml: racesListHtml(g.rows),
        nested: true
      });
    }).join('');
    return accItemHtml({ name, meta, miniStats: miniStatsHtml(s), bodyHtml: body, nested: false });
  }).join('');
}

// ---------------------------------------------
// RENDER — TAB: HISTÓRICO DE CIRCUITOS
// ---------------------------------------------
const CIRCUITS_SHOWN = 10;

// Rótulos fixos em português vindos da camada de dados
const TOP3_LABELS = {
  'Corridas': () => t.statsBar.races, 'Pódios': () => t.statsBar.podiums, 'Vitórias': () => t.statsBar.wins,
  'Poles': () => t.statsBar.poles, 'Fast Laps': () => t.statsBar.fastlaps, 'Hattricks': () => t.statsBar.hattricks,
  'Abandonos': () => t.circuitsTab.dnf
};

function renderCircuitosTab() {
  const container = document.getElementById('tabCircuitos');
  if (!container) return;
  if (!byCircuito.length) { container.innerHTML = `<p class="driver-loading-text">${esc(t.tabs.noData)}</p>`; return; }

  const top3Html = (top3Circuitos || []).map(cat => `
    <div class="driver-top3-card">
      <div class="driver-top3-label">${esc(TOP3_LABELS[cat.label] ? TOP3_LABELS[cat.label]() : cat.label)}</div>
      <ul class="driver-top3-list">
        ${cat.circuitos.map((c, i) => `<li><strong>${i + 1}</strong> ${esc(c.pista)} <span class="driver-top3-value">${esc(String(c.valor))}</span></li>`).join('')}
      </ul>
    </div>`).join('');

  const itemsHtml = byCircuito.map(circ => {
    const s = circ.stats;
    return accItemHtml({
      name: esc(circ.pista),
      meta: `${s.corridas} ${pl(s.corridas, t.tabs.raceSingular, t.tabs.racePlural)}`,
      miniStats: miniStatsHtml(s),
      bodyHtml: racesListHtml(circ.rows),
      nested: false
    });
  });
  const rest = itemsHtml.slice(CIRCUITS_SHOWN);
  const listHtml = itemsHtml.slice(0, CIRCUITS_SHOWN).join('') + (rest.length
    ? `<button type="button" class="btn driver-show-all" id="showAllCircuits">${esc(t.tabs.showAll)} (${itemsHtml.length})</button><div hidden>${rest.join('')}</div>`
    : '');

  container.innerHTML = `
    ${top3Html ? `<div class="driver-top3-title">${esc(t.circuitsTab.top3Title)}</div><div class="driver-top3-grid">${top3Html}</div>` : ''}
    ${listHtml}`;
}

// ---------------------------------------------
// MODALS — STAT DETAIL
// ---------------------------------------------
function statModalItemHtml(row, idx) {
  return raceButtonHtml(row, `data-modal-idx="${idx}"`, ` • ${esc(row['Ano'])}`);
}

// Todas as janelas usam <dialog>: o navegador cuida do foco, do Esc e de
// bloquear o fundo. Uma corrida aberta a partir de uma lista fica por cima dela.
function openDialog(titleHtml, bodyHtml, extraClass) {
  const opener = document.activeElement;
  const dialog = document.createElement('dialog');
  dialog.className = 'driver-modal-overlay';
  dialog.setAttribute('aria-labelledby', 'modalTitle' + (++dialogCount));
  dialog.innerHTML = `
    <div class="driver-modal ${extraClass || ''}">
      <button class="driver-modal-close" type="button" aria-label="${esc(t.modal.close)}">✕</button>
      <h2 class="driver-modal-title" id="modalTitle${dialogCount}">${titleHtml}</h2>
      ${bodyHtml}
    </div>`;
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (!document.querySelector('dialog[open]')) document.body.style.overflow = '';
    if (opener && opener.isConnected) opener.focus();
  });
  document.body.appendChild(dialog);
  document.body.style.overflow = 'hidden';
  dialog.showModal();
  return dialog;
}

let dialogCount = 0;

function openStatModal(statType) {
  statModalSortDesc = true;
  currentModalRaces = DriverData.sortByDateAsc(DriverData.filterByStatType(getFilteredEtapas(), statType)).reverse();
  const iconHtml = ICON_PATHS[statType] ? icon(statType) : '';
  openDialog(`${iconHtml} ${esc(t.statsBar[statType] || '')} (${currentModalRaces.length})`, `
    <div class="driver-modal-sort-container">
      <button class="driver-modal-sort-btn" type="button" id="statModalSortBtn"></button>
    </div>
    <div class="driver-modal-list" id="statModalList"></div>`);
  renderStatList();
}

function toggleStatSort() {
  statModalSortDesc = !statModalSortDesc;
  currentModalRaces = [...currentModalRaces].reverse();
  renderStatList();
}

function renderStatList() {
  document.getElementById('statModalSortBtn').innerHTML =
    `<span aria-hidden="true">${statModalSortDesc ? '↓' : '↑'}</span><span>${esc(statModalSortDesc ? t.modal.sortOldest : t.modal.sortNewest)}</span>`;
  document.getElementById('statModalList').innerHTML = currentModalRaces.length
    ? currentModalRaces.map(statModalItemHtml).join('')
    : `<p class="driver-loading-text">${esc(t.tabs.noData)}</p>`;
}

function titleGroupItemHtml(g) {
  const badges = [];
  if (g.piloto) badges.push(`<span>${icon('titles')} ${esc(t.modal.badgeDriver)}</span>`);
  if (g.construtores) badges.push(`<span>${icon('constructors')} ${esc(t.modal.badgeConstructor)}</span>`);
  const categoria = g.categoria ? esc(g.categoria) : '';
  return `
    <div class="driver-race-item static">
      <div class="driver-race-main">
        <div class="driver-race-track">${esc(g.liga)} • ${esc(g.temporada)}</div>
        <div class="driver-race-meta">${categoria}</div>
      </div>
      <span class="driver-race-badges driver-title-badges">${badges.join('')}</span>
    </div>`;
}

function openTitlesModal(filterType) {
  let groups = computeTitleGroups(getFilteredEtapas());
  let iconHtml = icon('titles');
  let title = t.modal.titlesModalTitle;
  if (filterType === 'titles-driver') {
    groups = groups.filter(g => g.piloto);
    title = t.hero.titlesLabel;
  } else if (filterType === 'titles-constructor') {
    groups = groups.filter(g => g.construtores);
    iconHtml = icon('constructors');
    title = t.hero.constructorsLabel;
  }
  // Um campeonato pode render os dois títulos; o total bate com o cartão da página
  const total = filterType
    ? groups.length
    : groups.reduce((n, g) => n + (g.piloto ? 1 : 0) + (g.construtores ? 1 : 0), 0);
  openDialog(`${iconHtml} ${esc(title)} (${total})`, `
    <div class="driver-modal-list">
      ${groups.length ? groups.map(titleGroupItemHtml).join('') : `<p class="driver-loading-text">${esc(t.tabs.noData)}</p>`}
    </div>`);
}

// ---------------------------------------------
// MODAL — RACE DETAIL
// ---------------------------------------------
function raceResultHtml(row) {
  const startNum = parseInt(row['Inicio'], 10);
  const hasStart = !isNaN(startNum);
  const finishPos = DriverData.formatPosition(row);
  const finishNum = parseInt(String(row['Final'] || '').trim(), 10);
  const hasFinish = !isNaN(finishNum);

  let arrowClass = 'neutral';
  let deltaHtml = '';
  if (hasStart && hasFinish) {
    const delta = startNum - finishNum;
    arrowClass = delta > 0 ? 'gained' : (delta < 0 ? 'lost' : 'neutral');
    if (delta !== 0) {
      deltaHtml = `<span class="driver-race-result-delta">${delta > 0 ? '+' : ''}${delta}</span>`;
    }
  } else if (!hasFinish) {
    arrowClass = 'lost';
  }

  const finishClass = posClassFor(row);

  return `
    <div class="driver-race-result">
      <div class="driver-race-result-pos">
        <span class="driver-race-result-label">${esc(t.modal.start)}</span>
        <span class="driver-race-result-value">${hasStart ? 'P' + startNum : '-'}</span>
      </div>
      <div class="driver-race-result-arrow ${arrowClass}">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h13M13 6l6 6-6 6"/>
        </svg>
        ${deltaHtml}
      </div>
      <div class="driver-race-result-pos ${finishClass}">
        <span class="driver-race-result-label">${esc(t.modal.finish)}</span>
        <span class="driver-race-result-value">${esc(finishPos || '-')}</span>
      </div>
    </div>`;
}

function buildVideoHtml(link, videoTitle) {
  const embed = toYouTubeEmbed(link);
  if (!embed) {
    return `<div class="driver-race-modal-no-video">
      <div>${esc(t.modal.noVideo)}</div>
    </div>`;
  }
  return `<div class="driver-race-modal-video-container">
    <iframe src="${embed}" title="${esc(videoTitle)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  </div>`;
}

function openRaceModal(row) {
  if (!row) return;
  const badges = withIcons(DriverData.badgesForRace(row));
  const categoria = row['Categoria'] ? ` • ${esc(row['Categoria'])}` : '';
  const dataHora = [fmtDate(row['Data']), row['Hora']].filter(Boolean).map(esc).join(` ${t.modal.at} `);

  openDialog(esc(row['Pista']), `
    <div class="driver-modal-subtitle">${esc(row['Liga'])}${categoria} • ${esc(row['Temporada'])} • ${esc(row['Ano'])}${dataHora ? ' • ' + dataHora : ''}</div>
    ${raceResultHtml(row)}
    ${badges ? `<div class="driver-race-modal-badges">${badges}</div>` : ''}
    ${buildVideoHtml(row['Transmissão'], `${t.tabs.video}: ${row['Pista']}`)}`, 'driver-race-modal');
}

// ---------------------------------------------
// RENDER ALL / COMPUTE ALL
// ---------------------------------------------
function computeAll() {
  const filtered = getFilteredEtapas();
  statsBar = DriverData.computeStatsBar(filtered);
  advancedStats = DriverData.computeAdvancedStats(filtered);
  recordes = DriverData.computeRecordes(filtered);
  byAno = DriverData.computeByAno(filtered);
  byLiga = DriverData.computeByLiga(filtered);
  byCircuito = DriverData.computeByCircuito(filtered);
  top3Circuitos = DriverData.computeTop3Circuitos(byCircuito);
  byEquipe = DriverData.computeByEquipe(filtered);
  bySimulador = DriverData.computeBySimulador(filtered);
  startStats = DriverData.computeStartStats(filtered);
  milestones = DriverData.computeMilestones(filtered);
}

function renderAll() {
  renderHero();
  renderStatsBar();
  renderChart();
  renderTimeline();
  renderAnosTab();
  renderLigasTab();
  renderCircuitosTab();
  renderSidebarAdvanced();
  renderRecordes();
  renderTeamStart();
  renderSimulador();
}

function onFiltersChanged() {
  computeAll();
  renderAll();
  const clearBtn = document.getElementById('filterClearBtn');
  if (clearBtn) clearBtn.hidden = !(filters.ano || filters.liga || filters.simulador);
}

async function init() {
  try {
    const data = await DriverData.loadDriverData();
    etapas = data.etapas;
    // Grafia correta só na exibição; o CSV fica como está
    etapas.forEach(r => {
      r['Pista'] = SPELLING[r['Pista']] || r['Pista'];
      r['Liga'] = SPELLING[r['Liga']] || r['Liga'];
    });

    const anos = etapas.map(r => parseInt(r['Ano'], 10)).filter(n => !isNaN(n));
    careerStartYear = anos.length ? Math.min(...anos) : null;
    allAnos = [...new Set(etapas.map(r => r['Ano']))].sort();
    allLigas = [...new Set(etapas.map(r => r['Liga']))].sort((a, b) => a.localeCompare(b));
    allSimuladores = [...new Set(etapas.map(r => DriverData.normalizeSimulador(r['Simulador'])))].sort((a, b) => a.localeCompare(b));

    renderFilterBar();
    computeAll();
    dataLoaded = true;
    renderAll();
  } catch (err) {
    console.error('Erro ao carregar dados do piloto:', err);
    document.querySelectorAll('.driver-loading-text').forEach(el => {
      el.dataset.i18n = 'tabs.error';
      el.textContent = t.tabs.error;
    });
    // Sem dados, nada de gráfico vazio nem de zeros clicáveis
    document.querySelector('.driver-chart-card').hidden = true;
    document.getElementById('chartData').hidden = true;
    document.getElementById('chartEmpty').hidden = false;
    document.querySelectorAll('.driver-filter-bar select, [data-stat]').forEach(el => { el.disabled = true; });
  }
}

// ---------------------------------------------
// I18N APPLY
// ---------------------------------------------
function applyTranslations() {
  t = driverI18n[SiteLang.get()];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = getKey(t, el.dataset.i18n);
    if (val !== null) el.textContent = val;
  });
  SiteLang.apply();
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  document.querySelector('.driver-tabs').setAttribute('aria-label', t.tabs.label);
  if (!dataLoaded) return;
  // Trocar o idioma não fecha o que o visitante já abriu
  const items = () => [...document.querySelectorAll('.driver-acc-item')];
  const wasOpen = items().map(el => el.classList.contains('open'));
  const showedAll = document.getElementById('tabCircuitos').children.length > 0 && !document.getElementById('showAllCircuits');
  renderFilterBar();
  renderAll();
  items().forEach((el, i) => {
    el.classList.toggle('open', !!wasOpen[i]);
    el.querySelector('[data-acc-toggle]').setAttribute('aria-expanded', String(!!wasOpen[i]));
  });
  const showAll = document.getElementById('showAllCircuits');
  if (showedAll && showAll) { showAll.nextElementSibling.hidden = false; showAll.remove(); }
}

const langToggleBtn = document.getElementById('lang-toggle');
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    SiteLang.toggle();
    applyTranslations();
  });
}

applyTranslations();

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------------------------------------------
// TABS
// ---------------------------------------------
const tabButtons = [...document.querySelectorAll('.driver-tab-btn')];

function selectTab(btn) {
  tabButtons.forEach(b => {
    const on = b === btn;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute('aria-controls')).classList.toggle('active', on);
  });
}

tabButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => selectTab(btn));
  btn.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabButtons[(i + step + tabButtons.length) % tabButtons.length];
    selectTab(next);
    next.focus();
  });
});

// ---------------------------------------------
// EVENTOS
// ---------------------------------------------
function closePopovers(except) {
  document.querySelectorAll('.driver-has-popover.open').forEach(el => {
    if (el === except) return;
    el.classList.remove('open');
    el.querySelector('button').setAttribute('aria-expanded', 'false');
  });
}

document.addEventListener('click', (e) => {
  const popoverBtn = e.target.closest('.driver-has-popover > button');
  closePopovers(popoverBtn && popoverBtn.parentElement);
  if (popoverBtn) {
    const open = popoverBtn.parentElement.classList.toggle('open');
    popoverBtn.setAttribute('aria-expanded', String(open));
    return;
  }

  const accHeader = e.target.closest('[data-acc-toggle]');
  if (accHeader) {
    const open = accHeader.closest('.driver-acc-item').classList.toggle('open');
    accHeader.setAttribute('aria-expanded', String(open));
    return;
  }

  const stat = e.target.closest('.driver-stat-card[data-stat], .driver-medal[data-stat]');
  if (stat) {
    const type = stat.dataset.stat;
    if (type === 'titles') openTitlesModal();
    else if (type.startsWith('titles-')) openTitlesModal(type);
    else openStatModal(type);
    return;
  }

  if (e.target.closest('#statModalSortBtn')) { toggleStatSort(); return; }

  const showAll = e.target.closest('#showAllCircuits');
  if (showAll) {
    const rest = showAll.nextElementSibling;
    rest.hidden = false;
    showAll.remove();
    rest.querySelector('button').focus();
    return;
  }

  const modalRace = e.target.closest('[data-modal-idx]');
  if (modalRace) { openRaceModal(currentModalRaces[Number(modalRace.dataset.modalIdx)]); return; }

  const race = e.target.closest('[data-row-idx]');
  if (race) { openRaceModal(etapas[Number(race.dataset.rowIdx)]); return; }

  // Fecha pelo X ou clicando fora da janela
  if (e.target.closest('.driver-modal-close') || e.target.matches('dialog')) e.target.closest('dialog').close();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.driver-has-popover.open > button');
  closePopovers();
  if (open) open.focus();
});

// ---------------------------------------------
// START
// ---------------------------------------------
init();
