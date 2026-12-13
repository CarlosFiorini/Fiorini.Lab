// Configuração principal do estúdio Fiorini.Lab
// Edite seus dados reais de contato e adicione seus projetos abaixo.
const CONFIG = {
  email: 'Contato@FioriniLab.Art',
  // Formato internacional sem +, espaços ou traços (ex.: 5511999999999)
  whatsappNumber: '5561991383542',
  // Opcional: cole aqui sua URL gratuita do Formspree (ex.: 'https://formspree.io/f/seu_id')
  // ou Web3Forms para envio direto sem abrir o app de e-mail do visitante.
  formspreeEndpoint: ''
};

// Projetos reais da Fiorini.Lab
const PROJECTS = [
  {
    id: 'chocobros',
    title: 'ChocoBros — Doces & Biscoitos',
    category: 'Embalagem & Produto',
    year: '2026',
    client: 'ChocoBros Confeitaria',
    summary: 'Criação da identidade visual e mascotes ilustrados para a ChocoBros, marca artesanal de doces e biscoitos. Tipografia arredondada de alto impacto com moldura em tom cacau e aplicações versáteis para adesivos, caixas e barras.',
    deliverables: ['Logotipo & Mascotes', 'Versões de Redução', 'Adesivos & Embalagem', 'Direção Visual'],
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
    summary: 'Identidade visual inspirada na mitologia clássica para confeitaria de doces finos e barras de chocolate recheadas. Combina templo grego estilizado, letterings geométricos angulares, texturas em tinta e apresentação de bombons dourados.',
    deliverables: ['Identidade Visual', 'Arte Digital em Tinta', 'Direção de Produto (Bombons & Barras)', 'Social Media'],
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
    id: 'fastcook',
    title: 'FastCook — Receitas no Instagram',
    category: 'Social & Conteúdo',
    year: '2026',
    client: 'FastCook Digital',
    summary: 'Identidade visual e mascote oficial para perfil de Instagram voltado a receitas rápidas e nutritivas. Mistura colagem de papel rasgado com fita adesiva, raio tipográfico e o mascote guepardo cozinheiro sobre azul vibrante.',
    deliverables: ['Identidade para Instagram', 'Criação de Mascote (Guepardo)', 'Key Visuals & eBook', 'Planejamento Visual'],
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
    title: 'Fiorini.Lab — Marca Pessoal',
    category: 'Identidade Visual',
    year: '2026',
    client: 'Estúdio Autoral',
    summary: 'Identidade visual baseada em arquitetura sólida (monólito F. alinhado à altura do logotipo e cantos 0px) tensionada por acentos street em Volt Spray sobre Royal Cobalt.',
    deliverables: ['Logotipo V5 alinhado', 'Brand Book Interativo', 'Animação SVG', 'Tokens CSS & Papelaria'],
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
const CATEGORIES = ['Todos', 'Embalagem & Produto', 'Social & Conteúdo', 'Identidade Visual'];

function renderFilters() {
  const bar = document.getElementById('filterBar');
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

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const filtered = activeCategory === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  grid.innerHTML = filtered.map(p => `
    <article class="project-card" onclick="openProject('${p.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openProject('${p.id}')">
      <div class="project-cover" style="background:${p.coverBg || '#1B3BF5'};">${renderCover(p)}</div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-tag">${p.category}</span>
          <span>${p.year}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-footer">
          <span>${p.client}</span>
          <span>VER CASE →</span>
        </div>
      </div>
    </article>
  `).join('');
}

function setFilter(cat) {
  activeCategory = cat;
  renderFilters();
  renderProjects();
}

function selectModalImage(index) {
  const stage = document.getElementById('modalStage');
  const thumbs = document.querySelectorAll('.modal-thumb');
  const item = window.__activeGallery[index];
  if (!stage || !item) return;

  stage.style.background = item.bg || '#0C0E14';
  const fitStyle = item.fit === 'contain' ? 'object-fit:contain;padding:24px;' : 'object-fit:cover;';
  stage.innerHTML = `<img src="${item.src}" alt="${item.label}" style="${fitStyle}" />`;

  thumbs.forEach((btn, idx) => {
    btn.classList.toggle('active', idx === index);
  });
}

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;

  window.__activeGallery = p.gallery || [];
  document.getElementById('modalCategory').textContent = `${p.category.toUpperCase()} // ${p.year}`;
  document.getElementById('modalTitle').textContent = p.title;

  let mediaHtml = '';
  if (p.gallery && p.gallery.length) {
    const first = p.gallery[0];
    const firstFit = first.fit === 'contain' ? 'object-fit:contain;padding:24px;' : 'object-fit:cover;';
    mediaHtml = `
      <div id="modalStage" class="modal-stage" style="background:${first.bg || '#0C0E14'};">
        <img src="${first.src}" alt="${first.label}" style="${firstFit}" />
      </div>
      <div class="modal-gallery">
        ${p.gallery.map((g, idx) => {
          const thumbFit = g.fit === 'contain' ? 'object-fit:contain;padding:6px;' : 'object-fit:cover;';
          return `<button type="button" class="modal-thumb ${idx === 0 ? 'active' : ''}" style="background:${g.bg || '#0C0E14'};" onclick="selectModalImage(${idx})" title="${g.label}" aria-label="Ver ${g.label}">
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
    <p style="margin:0;font-size:0.95rem;color:#374151;line-height:1.6;">${p.summary}</p>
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
          ${p.deliverables.map(d => `<span class="swatch-chip" style="background:#F2F3F7;">${d}</span>`).join('')}
        </div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid #D5D8E2;">
      <button type="button" class="btn btn-royal" onclick="chooseServiceFromCase('${p.title}')">Quero um projeto assim →</button>
      <button type="button" class="btn btn-outline-dark" onclick="closeModal()">Voltar ao portfólio</button>
    </div>
  `;

  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}

function chooseService(serviceName) {
  const select = document.getElementById('fServico');
  select.value = serviceName;
  document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
  showToast(`Pacote selecionado: ${serviceName}`);
}

function chooseServiceFromCase(caseTitle) {
  closeModal();
  const msg = document.getElementById('fMensagem');
  if (!msg.value) {
    msg.value = `Gostei da referência do projeto "${caseTitle}" e quero criar uma identidade visual para minha marca.`;
  }
  document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
}

function getFormData() {
  return {
    nome: document.getElementById('fNome').value.trim(),
    email: document.getElementById('fEmail').value.trim(),
    marca: document.getElementById('fMarca').value.trim() || 'Não informada',
    servico: document.getElementById('fServico').value,
    investimento: document.getElementById('fInvestimento').value,
    prazo: document.getElementById('fPrazo').value,
    mensagem: document.getElementById('fMensagem').value.trim()
  };
}

function buildBriefingText(d) {
  return [
    `Olá Fiorini.Lab! Quero solicitar um orçamento de marca:`,
    `• Nome: ${d.nome}`,
    `• E-mail: ${d.email}`,
    `• Marca/Projeto: ${d.marca}`,
    `• Serviço: ${d.servico}`,
    `• Investimento: ${d.investimento}`,
    `• Prazo: ${d.prazo}`,
    `• Detalhes: ${d.mensagem}`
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

function toggleMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const open = drawer.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeMobileMenu() {
  document.getElementById('mobileDrawer').classList.remove('open');
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// Init
document.getElementById('contactEmailLink').href = `mailto:${CONFIG.email}`;
document.getElementById('contactEmailLink').textContent = CONFIG.email;
document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
document.getElementById('briefingForm').addEventListener('submit', handleSubmit);
document.getElementById('projectModal').addEventListener('click', (e) => {
  if (e.target.id === 'projectModal') closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

renderFilters();
renderProjects();
