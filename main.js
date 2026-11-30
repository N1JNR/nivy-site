/* ==========================================================
   NIVY — interações
   Ajuste aqui os contatos antes de publicar.
   ========================================================== */
// Os contatos ficam embaralhados (texto invertido + base64) para não aparecerem
// em texto puro no código nem na busca do GitHub. Para gerar um valor novo:
//   node -e "console.log(Buffer.from([...process.argv[1]].reverse().join('')).toString('base64'))" VALOR
const revelar = (s) => [...atob(s)].reverse().join('');
const CONFIG = {
  whatsapp: revelar('OTkzNDg3Njk5MTE1NQ=='),            // DDI + DDD + número, só dígitos
  email: revelar('bW9jLmxpYW1nQGFtbGFwb3JpZWJpcmo='),
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/* ---------- Topbar com borda ao rolar ---------- */
const topbar = document.querySelector('[data-topbar]');
const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Ano no rodapé ---------- */
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

/* ---------- E-mail ---------- */
document.querySelectorAll('[data-email-link]').forEach((a) => {
  a.href = `mailto:${CONFIG.email}`;
  a.textContent = CONFIG.email;
});

/* ---------- Hero: telas inclinam com o cursor, a luz acompanha ---------- */
(function devices() {
  const hero = document.querySelector('[data-hero]');
  const stage = document.querySelector('[data-devices]');
  if (!hero || !stage) return;

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    hero.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  });

  if (reducedMotion) return;

  let tx = 0, ty = 0, x = 0, y = 0, running = false;

  const tick = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    stage.style.setProperty('--px', x.toFixed(4));
    stage.style.setProperty('--py', y.toFixed(4));
    if (Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001) { running = false; return; }
    requestAnimationFrame(tick);
  };
  const start = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    start();
  });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; start(); });
})();

/* ---------- Hero: carrossel de exemplos ----------
   Cada exemplo é um cliente fictício com site, landing page e tema próprios.
   Para adicionar outro, copie um objeto e ajuste textos e cores. */
const EXEMPLOS = [
  {
    nicho: 'clínica odontológica',
    legenda: 'site institucional e landing page para uma clínica odontológica',
    url: 'solodontologia.com.br',
    pedido: 'Oi! Vi o site e quero agendar uma avaliação para sexta.',
    site: {
      nome: 'Sol Odontologia', menu: ['Tratamentos', 'Equipe', 'Convênios'], botao: 'Agendar consulta',
      selo: 'Atendimento também aos sábados', titulo: 'Seu sorriso em boas mãos.',
      texto: 'Clínica odontológica com agendamento online, mais de 20 convênios e equipe especializada.',
      cta: 'Agendar pelo WhatsApp', link: 'Ver tratamentos', nota: '4,9 no Google', arte: 'sun',
      blocos: [['Agendamento online', 'Escolha o horário em 1 minuto'], ['20+ convênios', 'Consulte o seu antes de ir'], ['Perto de você', 'Rota direto pelo Google Maps']],
      tema: {},
    },
    lp: {
      selo: 'Oferta de dezembro', titulo: 'Clareamento em 3 sessões', texto: 'Avaliação gratuita e parcelamento em até 10x.',
      campos: ['Seu nome', 'WhatsApp'], cta: 'Quero agendar', nota: 'Resposta em até 1 hora', tema: {},
    },
  },
  {
    nicho: 'hamburgueria',
    legenda: 'site com cardápio e landing page de promoção para uma hamburgueria',
    url: 'brasaburger.com.br',
    pedido: 'Quero 2 combos duplos para entrega no centro. Aceitam Pix?',
    site: {
      nome: 'Brasa Burger', menu: ['Cardápio', 'Unidades', 'Delivery'], botao: 'Pedir agora',
      selo: 'Aberto até 23h', titulo: 'Hambúrguer de verdade, feito na brasa.',
      texto: 'Blend da casa, pão de fermentação natural e entrega rápida em toda a região.',
      cta: 'Pedir pelo WhatsApp', link: 'Ver cardápio', nota: '4,8 no iFood', arte: 'burger',
      blocos: [['Entrega em 40 min', 'Acompanhe o pedido em tempo real'], ['Cardápio com fotos', 'Preços sempre atualizados'], ['Retire no balcão', 'Peça antes e pule a fila']],
      tema: { bg: '#FFF8EE', ink: '#2B1408', muted: '#7A5E4C', line: '#F1E2CF', accent: '#D9381E', soft: '#FDE3D6', 'soft-ink': '#B02A14', 'logo-a': '#FF8A4C', 'logo-b': '#D9381E' },
    },
    lp: {
      selo: 'Só nesta sexta', titulo: 'Combo duplo por R$ 39,90', texto: 'Dois burgers, batata e refri. Válido até as 23h.',
      campos: ['Seu nome', 'Endereço de entrega'], cta: 'Quero o combo', nota: 'Entrega grátis acima de R$ 60',
      tema: { bg1: '#3A1A0B', bg2: '#1C0B04', accent: '#FFB020', 'accent-ink': '#2B1408' },
    },
  },
  {
    nicho: 'escritório de contabilidade',
    legenda: 'site e landing page de captação para um escritório de contabilidade',
    url: 'prismacontabil.com.br',
    pedido: 'Sou MEI e quero virar ME. Vocês fazem a migração?',
    site: {
      nome: 'Prisma Contábil', menu: ['Serviços', 'Planos', 'Abrir empresa'], botao: 'Falar com contador',
      selo: 'Atendimento 100% online', titulo: 'Sua contabilidade sem dor de cabeça.',
      texto: 'Abertura de empresa, impostos e folha de pagamento com um contador que responde no mesmo dia.',
      cta: 'Falar no WhatsApp', link: 'Ver planos', nota: '4,9 no Google', arte: 'chart',
      blocos: [['Abertura de CNPJ', 'Do zero ao CNPJ em 7 dias'], ['Impostos em dia', 'Guias no seu e-mail todo mês'], ['Plano fixo', 'Sem surpresa na mensalidade']],
      tema: { bg: '#F4F6FB', ink: '#121A33', muted: '#5B6480', line: '#E2E7F2', accent: '#1E3A8A', soft: '#E3E9FB', 'soft-ink': '#1E3A8A', 'logo-a': '#7C9BFF', 'logo-b': '#1E3A8A' },
    },
    lp: {
      selo: 'Para MEI e ME', titulo: 'Abra sua empresa em 7 dias', texto: 'Do contrato social ao CNPJ, sem sair de casa.',
      campos: ['Seu nome', 'Tipo de negócio'], cta: 'Quero abrir minha empresa', nota: 'Primeira consulta gratuita',
      tema: { bg1: '#172248', bg2: '#0A1022', accent: '#F5C451', 'accent-ink': '#1A1405' },
    },
  },
  {
    nicho: 'academia',
    legenda: 'site e landing page de matrícula para uma academia',
    url: 'pulsoacademia.com.br',
    pedido: 'Posso fazer a aula experimental amanhã às 7h?',
    site: {
      nome: 'Pulso Academia', menu: ['Modalidades', 'Planos', 'Unidades'], botao: 'Aula grátis',
      selo: 'Aberto 24 horas', titulo: 'Treine no seu horário, com quem entende.',
      texto: 'Musculação, funcional e aulas coletivas com acompanhamento de professores.',
      cta: 'Agendar aula experimental', link: 'Ver planos', nota: '4,8 dos alunos', arte: 'pulse',
      blocos: [['App do aluno', 'Treino e evolução no celular'], ['Aulas coletivas', 'Reserve sua vaga pelo site'], ['Sem fidelidade', 'Cancele quando quiser']],
      tema: { bg: '#F3F4F0', ink: '#111311', muted: '#5E635C', line: '#E2E5DD', accent: '#111311', 'accent-ink': '#C6F135', soft: '#E9F5C4', 'soft-ink': '#3E5200', 'logo-a': '#DDFF6B', 'logo-b': '#8DBA00' },
    },
    lp: {
      selo: 'Matrícula zero', titulo: 'Primeiro mês por R$ 79', texto: 'Sem taxa de matrícula até o fim do mês.',
      campos: ['Seu nome', 'WhatsApp'], cta: 'Garantir minha vaga', nota: 'Vagas limitadas por unidade',
      tema: { bg1: '#1B1E18', bg2: '#070806', accent: '#C6F135', 'accent-ink': '#111311' },
    },
  },
];

(function carousel() {
  const siteTrack = document.querySelector('[data-site-track]');
  const lpTrack = document.querySelector('[data-lp-track]');
  const dotsEl = document.querySelector('[data-dots]');
  const stage = document.querySelector('[data-devices]');
  if (!siteTrack || !lpTrack || !dotsEl || EXEMPLOS.length < 2) return;

  const INTERVAL = 5500;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const vars = (prefix, tema) => Object.entries(tema).map(([k, v]) => `--${prefix}-${k}:${v}`).join(';');

  const ARTES = {
    sun: '<span class="art-sun"></span><span class="art-hill art-hill--a"></span><span class="art-hill art-hill--b"></span>',
    burger: '<span class="art-plate"></span><span class="art-burger"><i class="art-bun-top"></i><i class="art-lettuce"></i><i class="art-cheese"></i><i class="art-patty"></i><i class="art-bun-bottom"></i></span>',
    chart: '<span class="art-bars"><i style="height:30%"></i><i style="height:44%"></i><i style="height:40%"></i><i style="height:62%"></i><i style="height:86%"></i></span><span class="art-badge">Impostos em dia ✓</span>',
    pulse: '<span class="art-ring"></span><span class="art-ring"></span><span class="art-ring"></span><svg class="art-pulse" viewBox="0 0 200 40" preserveAspectRatio="none"><polyline points="0,20 60,20 72,20 80,6 90,34 100,2 110,30 118,20 140,20 200,20"/></svg>',
  };

  const siteHTML = ({ site: s }) => `
    <div class="site" style="${vars('s', s.tema)}">
      <div class="site__nav">
        <span class="site__logo"><i></i>${esc(s.nome)}</span>
        <span class="site__links">${s.menu.map((m) => `<span>${esc(m)}</span>`).join('')}</span>
        <span class="site__btn">${esc(s.botao)}</span>
      </div>
      <div class="site__hero">
        <div class="site__copy">
          <span class="site__pill">${esc(s.selo)}</span>
          <p class="site__h">${esc(s.titulo)}</p>
          <p class="site__p">${esc(s.texto)}</p>
          <div class="site__ctas"><span class="site__btn site__btn--lg">${esc(s.cta)}</span><span class="site__link">${esc(s.link)}</span></div>
        </div>
        <div class="site__art site__art--${s.arte}">
          ${ARTES[s.arte] || ''}
          <span class="site__review"><b>★★★★★</b> ${esc(s.nota)}</span>
        </div>
      </div>
      <div class="site__tiles">${s.blocos.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
    </div>`;

  const lpHTML = ({ lp }) => `
    <div class="lp" style="${vars('l', lp.tema)}">
      <span class="lp__tag">${esc(lp.selo)}</span>
      <p class="lp__h">${esc(lp.titulo)}</p>
      <p class="lp__p">${esc(lp.texto)}</p>
      ${lp.campos.map((c) => `<span class="lp__field">${esc(c)}</span>`).join('')}
      <span class="lp__cta">${esc(lp.cta)}</span>
      <span class="lp__note">${esc(lp.nota)}</span>
    </div>`;

  siteTrack.innerHTML = EXEMPLOS.map(siteHTML).join('');
  lpTrack.innerHTML = EXEMPLOS.map(lpHTML).join('');
  const sites = [...siteTrack.children];
  const lps = [...lpTrack.children];

  // textos que acompanham o exemplo
  const swaps = {
    url: document.querySelector('[data-url]'),
    deploy: document.querySelector('[data-deploy]'),
    lead: document.querySelector('[data-lead]'),
    caption: document.querySelector('[data-caption]'),
  };
  const setText = (el, text) => {
    if (!el || el.textContent === text) return;
    el.classList.add('is-out');
    setTimeout(() => { el.textContent = text; el.classList.remove('is-out'); }, 350);
  };

  // indicadores
  dotsEl.style.setProperty('--dur', `${INTERVAL}ms`);
  dotsEl.innerHTML = EXEMPLOS.map((ex, i) =>
    `<button type="button" class="dot" aria-label="Ver exemplo ${i + 1} de ${EXEMPLOS.length}: ${esc(ex.nicho)}"><i></i></button>`).join('');
  dotsEl.hidden = false;
  const dots = [...dotsEl.children];

  let current = 0;
  let timer = null;
  let paused = false;
  let visible = true;

  const show = (next) => {
    if (next === current && sites[current].classList.contains('is-active')) return;
    [sites, lps].forEach((list) => {
      list.forEach((el) => el.classList.remove('is-leaving'));
      list[current].classList.remove('is-active');
      list[current].classList.add('is-leaving');
      list[next].classList.add('is-active');
    });
    const ex = EXEMPLOS[next];
    setText(swaps.url, ex.url);
    setText(swaps.deploy, ex.url);
    setText(swaps.lead, `“${ex.pedido}”`);
    setText(swaps.caption, `Exemplo: ${ex.legenda}.`);
    current = next;
    markDot();
  };

  const markDot = () => {
    dots.forEach((d, i) => {
      d.removeAttribute('aria-current');
      if (i === current) {
        // reinicia a barra de progresso
        const bar = d.firstElementChild;
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
        d.setAttribute('aria-current', 'true');
      }
    });
  };

  const schedule = () => {
    clearTimeout(timer);
    if (reducedMotion || paused || !visible || document.hidden) return;
    timer = setTimeout(() => { show((current + 1) % EXEMPLOS.length); schedule(); }, INTERVAL);
  };
  const setPaused = (p) => {
    paused = p;
    dotsEl.classList.toggle('is-paused', p);
    if (!p) markDot();
    schedule();
  };

  dots.forEach((d, i) => d.addEventListener('click', () => { show(i); schedule(); }));
  stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setPaused(true); });
  stage.addEventListener('pointerleave', () => setPaused(false));
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(stage);

  sites[0].classList.add('is-active');
  lps[0].classList.add('is-active');
  markDot();
  schedule();
})();

/* ---------- Formulário → WhatsApp ---------- */
(function form() {
  const form = document.querySelector('[data-form]');
  if (!form) return;

  const showError = (input, show) => {
    const err = document.getElementById(`${input.id}-erro`);
    input.setAttribute('aria-invalid', show ? 'true' : 'false');
    if (show) input.setAttribute('aria-describedby', err.id);
    else input.removeAttribute('aria-describedby');
    err.hidden = !show;
  };

  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) showError(e.target, false);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome;
    const mensagem = form.mensagem;
    const missing = [nome, mensagem].filter((el) => !el.value.trim());
    [nome, mensagem].forEach((el) => showError(el, missing.includes(el)));
    if (missing.length) { missing[0].focus(); return; }

    const tipos = [...form.querySelectorAll('input[name="tipo"]:checked')].map((i) => i.value);
    const empresa = form.empresa.value.trim();

    const linhas = [
      `Olá, NIVY! Meu nome é ${nome.value.trim()}${empresa ? `, da ${empresa}` : ''}.`,
      tipos.length ? `Tenho interesse em: ${tipos.join(', ')}.` : '',
      '',
      mensagem.value.trim(),
    ].filter((l, i, arr) => l !== '' || (i > 0 && arr[i - 1] !== ''));

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });
})();
