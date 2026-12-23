(() => {
  'use strict';
  const section = document.querySelector('.diagnostic-loop');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  function update() {
    const running = inView && !document.hidden && !reduced.matches;
    section.style.setProperty('--motion', running ? 'running' : 'paused');
    section.classList.toggle('is-reduced', reduced.matches);
  }
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; update(); }, {threshold:.04}).observe(section);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  update();
})();
