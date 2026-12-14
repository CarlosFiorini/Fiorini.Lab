// Configuração principal do estúdio Fiorini.Lab — v0.8
const CONFIG = {
  email: 'Contato@FioriniLab.Art',
  whatsappNumber: '5561991383542',
  whatsappDisplay: '+55 61 99138-3542',
  phoneDisplay: '+55 61 983163943',
  instagramHandle: '@Fiorini.Lab',
  siteDomain: 'FioriniLab.Art',
  // Opcional: cole aqui sua URL gratuita do Formspree (ex.: 'https://formspree.io/f/seu_id')
  formspreeEndpoint: ''
};

// Projetos reais da Fiorini.Lab
const PROJECTS = [
  {
    id: 'chocobros',
    title: 'ChocoBros — Doces & Biscoitos',
    category: 'Embalagem & Produto',
    year: '2026',
    client: 'Projeto Autoral · Confeitaria',
    summary: 'Meu primeiro projeto empreendedor, criado para provar na prática como uma identidade visual autêntica valoriza o produto — combinando pesquisa de público e nostalgia dos games e séries dos anos 2000.',
    story: 'A ChocoBros nasceu como meu primeiro projeto pessoal para levantar recursos próprios — e foi onde enxerguei, na prática, o quanto uma identidade visual diferente agrega valor direto aos produtos. Estudei a fundo o público-alvo e a cultura que conecta essa geração e, unindo essa pesquisa ao meu repertório pessoal, desenvolvi toda a marca com referências marcantes de séries e jogos clássicos dos anos 2000.',
    deliverables: ['Logotipo & Mascotes', 'Versões de Redução', 'Adesivos & Embalagem', 'Pesquisa de Público'],
    palette: ['#4A2C1A', '#D4C09E', '#E09F52', '#F5ECE0'],
    coverImg: './assets/chocobros-mascotes.png',
    coverBg: '#F5ECE0',
    coverFit: 'contain',
    gallery: [
      { src: './assets/chocobros-mascotes.png', label: 'Logo com Mascotes', bg: '#F5ECE0', fit: 'contain' },
      { src: './assets/chocobros-logo.png', label: 'Versão Chapéu de Chef', bg: '#F5ECE0', fit: 'contain' },
      { src: './assets/chocobros-flat.png', label: 'Versão Flat / Redução', bg: '#FFFFFF', fit: 'contain' }
    ]
  },
  {
    id: 'olimpo',
    title: 'Olimpo — Doces Finos & Barras',
    category: 'Embalagem & Produto',
    year: '2026',
    client: '@chocolates_olimpo',
    summary: 'Posicionamento criado para dialogar com um público mais seleto em doces elaborados, unindo códigos de marcas de grife à estética clássica e às origens da arte ocidental.',
    story: 'Ao desenvolver receitas e chocolates mais elaborados, percebi a necessidade de elevar a comunicação para conversar com um público mais exigente e seleto. Construí a identidade da Olimpo inspirada na sobriedade das grandes marcas de grife e em um período histórico ligado diretamente à arte clássica e ao berço da cultura ocidental — traduzindo sofisticação em cada barra, bombom e aplicação.',
    deliverables: ['Identidade de Grife', 'Arte Digital em Tinta', 'Direção de Produto', 'Estética Clássica'],
    palette: ['#1675B8', '#0E4D82', '#FFFFFF', '#D4A647', '#3B1E14'],
    coverImg: './assets/olimpo-logo.png',
    coverBg: '#1675B8',
    coverFit: 'cover',
    gallery: [
      { src: './assets/olimpo-logo.png', label: 'Identidade Principal', bg: '#1675B8', fit: 'cover' },
      { src: './assets/olimpo-tinta.png', label: 'Versão Textura em Tinta', bg: '#1675B8', fit: 'cover' },
      { src: './assets/olimpo-bombom.jpg', label: 'Bombom Olimpo Dourado', bg: '#0C0E14', fit: 'cover' }
    ]
  },
  {
    id: 'debora-santana',
    title: "Débora Sant'Ana — Fonoaudiologia Infantil",
    category: 'Identidade Visual',
    year: '2026',
    client: '@Debora.Fono',
    summary: 'Identidade única e lúdica para fonoaudiologia infantil, desenhada para encantar as crianças no consultório e transmitir segurança e credibilidade imediata aos pais.',
    story: "Débora me procurou buscando uma identidade visual única e lúdica, capaz de acolher o público infantil e, ao mesmo tempo, passar sólida credibilidade para os pais. Todo o sistema — do monograma que une balão de fala e coração à tipografia, ícones autorais, papelaria e ambientação da clínica — foi construído com elementos orgânicos que celebram a infância, a comunicação e o desenvolvimento infantil.",
    deliverables: ['Logotipo & Monograma', 'Manual de Marca (24 págs.)', 'Ícones & Ilustrações', 'Clínica & Papelaria'],
    palette: ['#EF7A74', '#FFD670', '#8ECBA9', '#89C4EB', '#B88CC7', '#0F726D'],
    coverImg: './assets/debora-logo.png',
    coverBg: '#F2FAFA',
    coverFit: 'contain',
    gallery: [
      { src: './assets/debora-logo.png', label: 'Logotipo Principal', bg: '#F2FAFA', fit: 'contain' },
      { src: './assets/debora-clinica.png', label: 'Clínica, Jaleco & Aplicações', bg: '#F2FAFA', fit: 'cover' },
      { src: './assets/debora-papelaria.png', label: 'Papelaria & Adesivos Lúdicos', bg: '#F2FAFA', fit: 'cover' },
      { src: './assets/debora-monograma.png', label: 'Monograma & Combinações', bg: '#F2FAFA', fit: 'cover' }
    ]
  },
  {
    id: 'fastcook',
    title: 'FastCook — E-book Social UnB & UNICEF',
    category: 'Social & Conteúdo',
    year: '2026',
    client: 'Projeto Estudantes UnB · Ação UNICEF',
    summary: 'Identidade criada para um grupo de estudantes da UnB no lançamento de um e-book gastronômico com vendas revertidas ao combate à desnutrição infantil via UNICEF.',
    story: 'Um grupo de estudantes da Universidade de Brasília (UnB) me procurou para dar identidade e força visual a uma iniciativa social: um e-book de receitas criado para ser comercializado com renda revertida à luta contra a desnutrição infantil por meio do UNICEF. Criei um universo visual vibrante, com mascote próprio e linguagem ágil, pensado para engajar pessoas na causa e impulsionar a arrecadação.',
    deliverables: ['Identidade para Campanha', 'Criação de Mascote', 'Direção para E-book', 'Social Media'],
    palette: ['#1652D4', '#0A2B7A', '#FFC300', '#EFE0C6'],
    coverImg: './assets/fastcook-logo.png',
    coverBg: '#1652D4',
    coverFit: 'cover',
    gallery: [
      { src: './assets/fastcook-logo.png', label: 'Key Visual Principal', bg: '#1652D4', fit: 'cover' },
      { src: './assets/fastcook-mascote.png', label: 'Mascote Guepardo', bg: '#1652D4', fit: 'contain' },
      { src: './assets/fastcook-ativo.png', label: 'Wordmark Colagem', bg: '#1652D4', fit: 'contain' }
    ]
  },
  {
    id: 'fiorini-lab',
    title: 'Fiorini.Lab — Marca do Estúdio',
    category: 'Identidade Visual',
    year: '2026',
    client: 'Estúdio Autoral · FioriniLab.Art',
    summary: 'A materialização do sonho de ter meu próprio estúdio: uma identidade que reflete meu gosto e personalidade real, unindo estudo diário de design e novas tecnologias.',
    story: 'Desde sempre sonhei em construir minha própria agência, mas fazia questão de uma identidade que retratasse meu gosto e minha personalidade de verdade. A marca da Fiorini.Lab foi desenvolvida aliando o repertório e o rigor técnico de quem estuda design diariamente ao potencial das novas tecnologias, resultando em um sistema visual autêntico, preciso e memorável.',
    deliverables: ['Logotipo V5 alinhado', 'Brand Book Interativo', 'Animação SVG', 'Site & Motion'],
    palette: ['#1B3BF5', '#0C0E14', '#D9FF00', '#F2F3F7'],
    coverSVG: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <rect width="480" height="300" fill="#1B3BF5"/>
        <rect x="92" y="92" width="84" height="84" fill="#D9FF00"/>
        <rect x="86" y="86" width="84" height="84" fill="#0C0E14"/>
        <text x="129" y="144" text-anchor="middle" fill="#FFFFFF" font-family="Arial Black, sans-serif" font-weight="900" font-size="46">F.</text>
        <text x="188" y="114" fill="#FFFFFF" font-family="Arial Black, sans-serif" font-weight="900" font-size="38" textLength="202" lengthAdjust="spacing">FIORINI</text>
        <rect x="189.4" y="128.4" width="199.2" height="40.2" fill="none" stroke="#D9FF00" stroke-width="2.8"/>
        <text x="289" y="157" text-anchor="middle" fill="#D9FF00" font-family="Arial Black, sans-serif" font-weight="900" font-size="25" letter-spacing="2">.LAB</text>
      </svg>`
  }
];

let activeCategory = 'Todos';
const CATEGORIES = ['Todos', 'Embalagem & Produto', 'Identidade Visual', 'Social & Conteúdo'];

let featuredProjectId = PROJECTS[0].id;
let bentoSide = 'left';
let bentoAnimating = false;
let bentoHoverTimer = null;

/* ==================== TEMA CLARO / ESCURO ==================== */
function getPreferredTheme() {
  try {
    const saved = localStorage.getItem('fiorini_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀ CLARO' : '☾ ESCURO';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro');
    btn.setAttribute('title', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
  }
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('fiorini_theme', next);
  } catch (e) {}
  applyTheme(next);
  showToast(next === 'dark' ? 'Tema Escuro ativado' : 'Tema Claro ativado');
}

function initTheme() {
  applyTheme(getPreferredTheme());
  const btn = document.getElementById('themeToggleBtn');
  if (btn) btn.addEventListener('click', toggleTheme);

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (ev) => {
      try {
        if (!localStorage.getItem('fiorini_theme')) {
          applyTheme(ev.matches ? 'dark' : 'light');
        }
      } catch (e) {
        applyTheme(ev.matches ? 'dark' : 'light');
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', listener);
  }
}

/* ==================== TRAVA DE ALTURA PARA EXPANSÃO HORIZONTAL ==================== */
function lockExpandingRowHeights() {
  const selectors = '.pillars-grid, .presence-grid, .services-grid, .timeline-grid, .faq-grid, .projects-row';
  const rows = document.querySelectorAll(selectors);
  if (!rows.length) return;

  const isDesktop = window.innerWidth >= 900;
  rows.forEach((row) => {
    row.style.height = '';
    row.style.width = '';
    if (!isDesktop) return;

    const cards = Array.from(row.children);
    if (cards.length < 2) return;

    // Mede a altura quando o card está comprimido lateralmente (~76% da largura)
    // para que nenhuma expansão lateral faça o card mudar de altura ou empurrar a página.
    row.style.width = '76%';
    let maxH = 0;
    cards.forEach((card) => {
      const h = card.getBoundingClientRect().height;
      if (h > maxH) maxH = h;
    });
    row.style.width = '';
    if (maxH > 0) {
      row.style.height = `${Math.ceil(maxH)}px`;
    }
  });
}

/* ==================== PORTFÓLIO & PALCO 1 + (2×2) ==================== */
function renderFilters() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map(cat => `
    <button type="button" class="filter-btn ${activeCategory === cat ? 'active' : ''}" onclick="setFilter('${cat}')">${cat}</button>
  `).join('');
}

function renderCover(p) {
  if (p.coverImg) {
    const fitClass = p.coverFit === 'contain' ? 'fit-contain' : 'fit-cover';
    return `<img class="project-cover-img ${fitClass}" src="${p.coverImg}" alt="${p.title}" loading="lazy" />`;
  }
  return p.coverSVG;
}

function previewCardCover(ev, projectId, imgIdx) {
  if (ev) ev.stopPropagation();
  const p = PROJECTS.find(x => x.id === projectId);
  if (!p || !p.gallery || !p.gallery[imgIdx]) return;
  const cover = document.getElementById(`cover-${projectId}`);
  if (!cover) return;

  const item = p.gallery[imgIdx];
  cover.style.background = item.bg || '#0C0E14';
  const fitClass = item.fit === 'contain' ? 'fit-contain' : 'fit-cover';
  const img = cover.querySelector('img.project-cover-img');
  if (img) {
    img.src = item.src;
    img.alt = item.label;
    img.className = `project-cover-img ${fitClass}`;
  }

  const card = cover.closest('.project-card');
  if (card) {
    card.querySelectorAll('.card-mini-thumb').forEach((el, idx) => {
      el.classList.toggle('active', idx === imgIdx);
    });
  }
}

function resetCardCover(projectId) {
  const p = PROJECTS.find(x => x.id === projectId);
  if (!p || !p.coverImg) return;
  const cover = document.getElementById(`cover-${projectId}`);
  if (!cover) return;

  cover.style.background = p.coverBg || '#1B3BF5';
  const fitClass = p.coverFit === 'contain' ? 'fit-contain' : 'fit-cover';
  const img = cover.querySelector('img.project-cover-img');
  if (img) {
    img.src = p.coverImg;
    img.alt = p.title;
    img.className = `project-cover-img ${fitClass}`;
  }

  const card = cover.closest('.project-card');
  if (card) {
    card.querySelectorAll('.card-mini-thumb').forEach((el, idx) => {
      el.classList.toggle('active', idx === 0);
    });
  }
}

function buildMiniGalleryHtml(p) {
  if (!p.gallery || !p.gallery.length) return '';
  return `<div class="card-mini-thumbs" aria-label="Pré-visualizar entregas de ${p.title}">
    ${p.gallery.map((g, idx) => {
      const thumbFit = g.fit === 'contain' ? 'object-fit:contain;padding:4px;' : 'object-fit:cover;';
      return `<button type="button" class="card-mini-thumb ${idx === 0 ? 'active' : ''}" style="background:${g.bg || '#0C0E14'};" onmouseenter="previewCardCover(event, '${p.id}', ${idx})" onfocus="previewCardCover(event, '${p.id}', ${idx})" onclick="event.stopPropagation(); openProject('${p.id}', ${idx})" title="${g.label}" aria-label="Ver ${g.label}">
        <img src="${g.src}" alt="${g.label}" style="${thumbFit}" />
      </button>`;
    }).join('')}
  </div>`;
}

function renderBentoCardHtml(p, slotClass, stateClass) {
  const miniGalleryHtml = buildMiniGalleryHtml(p);
  return `
    <article class="project-card bento-card ${slotClass} ${stateClass}" data-id="${p.id}" onclick="openProject('${p.id}', 0)" onmouseleave="resetCardCover('${p.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openProject('${p.id}', 0)">
      <div id="cover-${p.id}" class="project-cover" style="background:${p.coverBg || '#1B3BF5'};">
        ${renderCover(p)}
        <span class="cover-expand-hint">${stateClass === 'is-featured' ? 'VER CASE COMPLETO ↗' : 'DESTACAR MARCA ↗'}</span>
      </div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-tag">${p.category}</span>
          <span>${p.year}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-swatches" aria-label="Paleta de cores">
          ${p.palette.map(hex => `<span class="project-swatch-dot" style="background:${hex};" title="${hex}"></span>`).join('')}
        </div>

        <div class="bento-featured-details">
          <div class="expand-story-box">
            <div class="expand-story-label">Bastidores do Projeto</div>
            <p class="expand-story-text">${p.story}</p>
          </div>
          ${miniGalleryHtml}
          <div class="expand-chips">
            ${p.deliverables.map(d => `<span class="expand-chip">${d}</span>`).join('')}
          </div>
        </div>

        <div class="project-footer">
          <span>${p.client}</span>
          <span>ABRIR CASE →</span>
        </div>
      </div>
    </article>
  `;
}

function renderFilteredCardHtml(p) {
  const miniGalleryHtml = buildMiniGalleryHtml(p);
  return `
    <article class="project-card" onclick="openProject('${p.id}', 0)" onmouseleave="resetCardCover('${p.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openProject('${p.id}', 0)">
      <div id="cover-${p.id}" class="project-cover" style="background:${p.coverBg || '#1B3BF5'};">
        ${renderCover(p)}
        <span class="cover-expand-hint">VER CASE ↗</span>
      </div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-tag">${p.category}</span>
          <span>${p.year}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-swatches" aria-label="Paleta de cores">
          ${p.palette.map(hex => `<span class="project-swatch-dot" style="background:${hex};" title="${hex}"></span>`).join('')}
        </div>
        <div class="bento-featured-details" style="margin-top:4px;">
          <div class="expand-story-box">
            <div class="expand-story-label">Bastidores do Projeto</div>
            <p class="expand-story-text">${p.story}</p>
          </div>
          ${miniGalleryHtml}
        </div>
        <div class="project-footer">
          <span>${p.client}</span>
          <span>ABRIR CASE →</span>
        </div>
      </div>
    </article>
  `;
}

function switchBentoFeatured(nextId) {
  const stage = document.getElementById('portfolioBento');
  if (!stage || bentoAnimating || nextId === featuredProjectId || window.innerWidth < 900) return;

  const cards = Array.from(stage.querySelectorAll('.bento-card'));
  const prevId = featuredProjectId;

  bentoAnimating = true;
  clearTimeout(bentoHoverTimer);

  // FLIP: 1) Medir posições atuais
  const firstRects = new Map();
  cards.forEach((card) => {
    firstRects.set(card.dataset.id, card.getBoundingClientRect());
  });

  // 2) Alternar lado do destaque para evitar que o cursor saia de cima do card focado
  bentoSide = bentoSide === 'left' ? 'right' : 'left';
  featuredProjectId = nextId;
  resetCardCover(prevId);

  stage.classList.remove('mode-left', 'mode-right');
  stage.classList.add(`mode-${bentoSide}`);

  let slotIndex = 1;
  PROJECTS.forEach((proj) => {
    const el = cards.find(c => c.dataset.id === proj.id);
    if (!el) return;
    el.classList.remove('slot-featured', 'slot-1', 'slot-2', 'slot-3', 'slot-4', 'is-featured', 'is-mini');
    const hint = el.querySelector('.cover-expand-hint');
    if (proj.id === nextId) {
      el.classList.add('slot-featured', 'is-featured');
      if (hint) hint.textContent = 'VER CASE COMPLETO ↗';
    } else {
      el.classList.add(`slot-${slotIndex}`, 'is-mini');
      if (hint) hint.textContent = 'DESTACAR MARCA ↗';
      slotIndex += 1;
    }
  });

  // 3) Medir novas posições e animar suavemente
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && cards[0] && typeof cards[0].animate === 'function') {
    cards.forEach((card) => {
      const first = firstRects.get(card.dataset.id);
      const last = card.getBoundingClientRect();
      if (!first || !last || !last.width || !last.height) return;

      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;

      card.animate(
        [
          { transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          { transformOrigin: 'top left', transform: 'translate(0px, 0px) scale(1, 1)' }
        ],
        {
          duration: 380,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        }
      );
    });
  }

  setTimeout(() => {
    bentoAnimating = false;
  }, reduceMotion ? 20 : 410);
}

function attachBentoInteractions() {
  const stage = document.getElementById('portfolioBento');
  if (!stage) return;

  stage.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (window.innerWidth < 900 || card.classList.contains('is-featured')) return;
      clearTimeout(bentoHoverTimer);
      bentoHoverTimer = setTimeout(() => {
        switchBentoFeatured(card.dataset.id);
      }, 55);
    });

    card.addEventListener('mouseleave', () => {
      clearTimeout(bentoHoverTimer);
    });

    card.addEventListener('focus', () => {
      if (window.innerWidth < 900 || card.classList.contains('is-featured')) return;
      switchBentoFeatured(card.dataset.id);
    });
  });
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const filtered = activeCategory === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  const countEl = document.getElementById('projectsCount');
  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'case exibido' : 'cases exibidos'}`;
  }

  if (filtered.length === 5) {
    if (!filtered.some(p => p.id === featuredProjectId)) {
      featuredProjectId = filtered[0].id;
    }

    let slotIndex = 1;
    const cardsHtml = filtered.map((p) => {
      if (p.id === featuredProjectId) {
        return renderBentoCardHtml(p, 'slot-featured', 'is-featured');
      }
      const cls = `slot-${slotIndex}`;
      slotIndex += 1;
      return renderBentoCardHtml(p, cls, 'is-mini');
    }).join('');

    grid.className = '';
    grid.innerHTML = `<div id="portfolioBento" class="portfolio-bento mode-${bentoSide}">${cardsHtml}</div>`;
    attachBentoInteractions();
  } else {
    grid.className = 'projects-showcase';
    grid.innerHTML = `<div class="projects-row">${filtered.map(renderFilteredCardHtml).join('')}</div>`;
    lockExpandingRowHeights();
  }
}

function setFilter(cat) {
  activeCategory = cat;
  renderFilters();
  renderProjects();
}

function selectModalImage(index) {
  const stage = document.getElementById('modalStage');
  const thumbs = document.querySelectorAll('.modal-thumb');
  const item = window.__activeGallery && window.__activeGallery[index];
  if (!stage || !item) return;

  stage.style.background = item.bg || '#0C0E14';
  const fitStyle = item.fit === 'contain' ? 'object-fit:contain;padding:24px;' : 'object-fit:cover;';
  stage.innerHTML = `<img src="${item.src}" alt="${item.label}" style="${fitStyle}" />`;

  thumbs.forEach((btn, idx) => {
    btn.classList.toggle('active', idx === index);
  });
}

function openProject(id, initialIdx = 0) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;

  window.__activeGallery = p.gallery || [];
  document.getElementById('modalCategory').textContent = `${p.category.toUpperCase()} // ${p.year}`;
  document.getElementById('modalTitle').textContent = p.title;

  let mediaHtml = '';
  if (p.gallery && p.gallery.length) {
    const safeIdx = (initialIdx >= 0 && initialIdx < p.gallery.length) ? initialIdx : 0;
    const first = p.gallery[safeIdx];
    const firstFit = first.fit === 'contain' ? 'object-fit:contain;padding:24px;' : 'object-fit:cover;';
    mediaHtml = `
      <div id="modalStage" class="modal-stage" style="background:${first.bg || '#0C0E14'};">
        <img src="${first.src}" alt="${first.label}" style="${firstFit}" />
      </div>
      <div class="modal-gallery">
        ${p.gallery.map((g, idx) => {
          const thumbFit = g.fit === 'contain' ? 'object-fit:contain;padding:6px;' : 'object-fit:cover;';
          return `<button type="button" class="modal-thumb ${idx === safeIdx ? 'active' : ''}" style="background:${g.bg || '#0C0E14'};" onclick="selectModalImage(${idx})" title="${g.label}" aria-label="Ver ${g.label}">
            <img src="${g.src}" alt="${g.label}" style="${thumbFit}" />
          </button>`;
        }).join('')}
      </div>
    `;
  } else {
    mediaHtml = `<div class="modal-stage" style="background:${p.coverBg || '#1B3BF5'};">${p.coverSVG}</div>`;
  }

  document.getElementById('modalBody').innerHTML = `
    ${mediaHtml}
    <div class="modal-story-panel">
      <div class="expand-story-label">A História por Trás da Marca</div>
      <p style="margin:0;font-size:0.95rem;color:var(--text-primary);line-height:1.65;">${p.story}</p>
    </div>
    <div style="display:grid;gap:12px;">
      <div>
        <div class="font-mono text-xs" style="font-weight:700;margin-bottom:6px;text-transform:uppercase;">Paleta do Projeto</div>
        <div class="swatch-row">
          ${p.palette.map(hex => `<span class="swatch-chip"><i style="background:${hex};"></i>${hex}</span>`).join('')}
        </div>
      </div>
      <div>
        <div class="font-mono text-xs" style="font-weight:700;margin-bottom:6px;text-transform:uppercase;">Entregáveis</div>
        <div class="swatch-row">
          ${p.deliverables.map(d => `<span class="swatch-chip">${d}</span>`).join('')}
        </div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border-subtle);">
      <button type="button" class="btn btn-royal" onclick="chooseServiceFromCase('${p.title.replace(/'/g, "\\'")}')">Quero um projeto assim →</button>
      <button type="button" class="btn btn-outline-dark" onclick="closeModal()">Voltar ao portfólio</button>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function chooseService(serviceName) {
  const select = document.getElementById('fServico');
  if (select) {
    select.value = serviceName;
    const formSection = document.getElementById('briefingForm');
    if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
    showToast(`Pacote selecionado: ${serviceName}`);
    return;
  }
  window.location.href = `./contato.html?servico=${encodeURIComponent(serviceName)}`;
}

function chooseServiceFromCase(caseTitle) {
  closeModal();
  const msg = document.getElementById('fMensagem');
  if (msg) {
    if (!msg.value) {
      msg.value = `Gostei da referência do projeto "${caseTitle}" e quero criar uma identidade visual para minha marca.`;
    }
    msg.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  window.location.href = `./contato.html?referencia=${encodeURIComponent(caseTitle)}`;
}

/* ==================== CONTATO & BRIEFING ==================== */
function prefillContactFromURL() {
  const form = document.getElementById('briefingForm');
  if (!form || !window.location.search) return;

  const params = new URLSearchParams(window.location.search);
  const servico = params.get('servico');
  const referencia = params.get('referencia');

  if (servico) {
    const select = document.getElementById('fServico');
    if (select) {
      const match = Array.from(select.options).find(o => o.value === servico);
      if (match) {
        select.value = servico;
        showToast(`Serviço pré-selecionado: ${servico}`);
      }
    }
  }

  if (referencia) {
    const msg = document.getElementById('fMensagem');
    if (msg && !msg.value) {
      msg.value = `Gostei da referência "${referencia}" do portfólio e quero solicitar um orçamento parecido para minha marca.`;
      showToast(`Referência aplicada: ${referencia}`);
    }
  }
}

function getFormData() {
  const val = (id, fallback = '') => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : fallback;
  };
  return {
    nome: val('fNome'),
    email: val('fEmail'),
    whatsapp: val('fWhatsapp') || 'Não informado',
    marca: val('fMarca') || 'Não informada',
    canal: val('fCanal') || 'Não informado',
    servico: val('fServico', 'Marca Completa + Brand Book'),
    momento: val('fMomento') || 'Não informado',
    investimento: val('fInvestimento', 'A definir sob proposta'),
    prazo: val('fPrazo', 'Flexível'),
    mensagem: val('fMensagem')
  };
}

function buildBriefingText(d) {
  return [
    `Olá Fiorini.Lab! Quero enviar um briefing para criação/evolução de marca:`,
    `• Nome: ${d.nome}`,
    `• E-mail: ${d.email}`,
    `• WhatsApp/Telefone: ${d.whatsapp}`,
    `• Marca/Projeto: ${d.marca}`,
    `• Instagram ou Site atual: ${d.canal}`,
    `• Serviço desejado: ${d.servico}`,
    `• Momento da marca: ${d.momento}`,
    `• Faixa de investimento: ${d.investimento}`,
    `• Prazo desejado: ${d.prazo}`,
    `• Detalhes & Referências: ${d.mensagem}`
  ].join('\n');
}

function sendWhatsApp() {
  const d = getFormData();
  if (!d.nome || !d.mensagem) {
    showToast('Preencha ao menos seu nome e detalhes do projeto.');
    return;
  }
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(buildBriefingText(d))}`;
  window.open(url, '_blank', 'noopener');
}

function copyBriefing() {
  const d = getFormData();
  if (!d.nome || !d.mensagem) {
    showToast('Preencha ao menos seu nome e os detalhes antes de copiar.');
    return;
  }
  copyText(buildBriefingText(d), 'Briefing copiado para a área de transferência!');
}

function copyText(text, toastMessage = 'Copiado!') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(toastMessage)).catch(() => {
      showToast('Copie manualmente: ' + text);
    });
  } else {
    showToast(text);
  }
}

async function handleSubmit(ev) {
  ev.preventDefault();
  const d = getFormData();

  if (CONFIG.formspreeEndpoint) {
    try {
      const res = await fetch(CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(d)
      });
      if (res.ok) {
        ev.target.reset();
        showToast('Briefing enviado! Responderei em até 24h úteis.');
        return;
      }
    } catch (e) {
      // Fallback para mailto abaixo
    }
  }

  const subject = encodeURIComponent(`[FioriniLab.Art] Briefing — ${d.marca} (${d.servico})`);
  const body = encodeURIComponent(buildBriefingText(d));
  window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  showToast('Abrindo seu aplicativo de e-mail com o briefing...');
}

/* ==================== MENU MOBILE & UTILIDADES ==================== */
function toggleMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;
  const open = drawer.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) drawer.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ==================== INICIALIZAÇÃO ==================== */
let resizeTimer;
document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileBtn) mobileBtn.addEventListener('click', toggleMobileMenu);

  const form = document.getElementById('briefingForm');
  if (form) {
    form.addEventListener('submit', handleSubmit);
    prefillContactFromURL();
  }

  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  renderFilters();
  renderProjects();
  lockExpandingRowHeights();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(lockExpandingRowHeights);
  }
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(lockExpandingRowHeights, 140);
  });
});
