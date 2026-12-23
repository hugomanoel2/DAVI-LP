(() => {
  'use strict';
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => [...root.querySelectorAll(q)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();
  const showPage = () => {
    clearTimeout(window.loadingEscape);
    document.documentElement.classList.add('loaded');
  };
  if (reduce) showPage();
  else Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1600))])
    .then(() => setTimeout(showPage, Math.max(0, 1350 - (performance.now() - started))));

  const menu = $('#mobile-menu'), toggle = $('.menu-toggle');
  const closeMenu = () => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
  });
  $$('a', menu).forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); }
  });
  document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.header')) closeMenu(); });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

  const descriptions = {
    cliente: 'Quem deve comprar de você, quem evitar e o que faz essa pessoa decidir. Dores, desejos e objeções traduzidos em direção para o seu marketing.',
    concorrentes: 'Analisamos de três a cinco concorrentes: oferta, posicionamento, conteúdo, anúncios, site e avaliações. Você entende o que adaptar e onde existe espaço para se diferenciar.',
    empresa: 'Suas forças e fraquezas, colocadas em perspectiva com o mercado. Cada ponto vem acompanhado de uma ação, para sair da análise e orientar as próximas decisões.',
    cenario: 'O que está mudando no seu setor, quais oportunidades merecem atenção e que ameaças podem afetar o negócio. Uma leitura de cenário para planejar com mais consciência.',
    plano: 'Metas, três prioridades e ações por trimestre, com responsáveis e indicadores. Um planejamento de marketing para 2027 que ajuda o seu time a saber por onde começar.'
  };
  const tabs = $$('.deliverable-tabs [role="tab"]'), panel = $('#deliverable-panel');
  function selectTab(tab, focus) {
    tabs.forEach(t => { const active = t === tab; t.setAttribute('aria-selected', String(active)); t.tabIndex = active ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    $('p', panel).textContent = descriptions[tab.dataset.deliverable];
    panel.classList.remove('is-changing');
    requestAnimationFrame(() => panel.classList.add('is-changing'));
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab, false));
    tab.addEventListener('keydown', e => {
      let next;
      if (e.key === 'ArrowDown') next = (index + 1) % tabs.length;
      if (e.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { e.preventDefault(); selectTab(tabs[next], true); }
    });
  });
  $$('.accordion-list').forEach(list => {
    const items = $$('details', list);
    items.forEach(item => item.addEventListener('toggle', () => {
      if (item.open) items.forEach(other => { if (other !== item && other.open) other.open = false; });
    }));
  });

  const formatCount = (el, value) => value.toLocaleString('pt-BR', {minimumFractionDigits: +(el.dataset.decimals || 0), maximumFractionDigits: +(el.dataset.decimals || 0)});
  const animateCount = el => {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = +el.dataset.count, duration = 1100, start = performance.now();
    if (reduce) return;
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration), eased = 1 - Math.pow(1 - progress, 3);
      const value = el.dataset.decimals ? Math.round(target * eased * 10) / 10 : Math.round(target * eased);
      el.textContent = formatCount(el, value);
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in-view');
    if (entry.target.matches('[data-count]')) animateCount(entry.target);
    observer.unobserve(entry.target);
  }), {threshold: .1, rootMargin: '0px 0px -25px 0px'});
  $$('[data-reveal], [data-count]').forEach(el => observer.observe(el));
  $('#year').textContent = new Date().getFullYear();
  const progress = $('.reading-progress');
  const journey = $('.process-timeline'), journeyLine = $('.process-line', journey);
  const journeyNodes = $$('.process-dot', journey), journeySteps = $$('.process-grid article', journey);
  let journeyVertical = false, journeyLength = 1;
  let pending = false;
  function measureJourney() {
    const bounds = journey.getBoundingClientRect();
    const first = journeyNodes[0].getBoundingClientRect(), last = journeyNodes.at(-1).getBoundingClientRect();
    journeyVertical = matchMedia('(max-width: 640px)').matches;
    journeyLength = Math.max(1, journeyVertical ? last.top - first.top : last.left - first.left);
    journeyLine.style.left = `${first.left - bounds.left + first.width / 2}px`;
    journeyLine.style.top = `${first.top - bounds.top + first.height / 2}px`;
    journeyLine.style.width = journeyVertical ? '1px' : `${journeyLength}px`;
    journeyLine.style.height = journeyVertical ? `${journeyLength}px` : '1px';
    updateScroll();
  }
  function updateScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    const top = journey.getBoundingClientRect().top;
    const raw = journeyVertical ? (innerHeight * .72 - top - 11) / journeyLength : (innerHeight * .8 - top) / Math.max(320, innerHeight * .58);
    const position = reduce ? 1 : Math.max(0, Math.min(1, raw));
    journey.style.setProperty('--journey-progress', position.toFixed(4));
    journeySteps.forEach((step, index) => step.classList.toggle('is-connected', position > 0 && position >= index / (journeySteps.length - 1)));
    pending = false;
  }
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateScroll); } }, {passive: true});
  addEventListener('resize', () => { if (!pending) { pending = true; requestAnimationFrame(measureJourney); } }, {passive: true});
  new ResizeObserver(() => { if (!pending) { pending = true; requestAnimationFrame(measureJourney); } }).observe(journey);
  document.fonts.ready.then(measureJourney);
  measureJourney();
})();
