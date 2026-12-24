(() => {
  'use strict';
  const section = document.querySelector('.diagnostic-loop');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false, scheduled = false;
  function updateScroll() {
    scheduled = false;
    const bounds = section.getBoundingClientRect();
    const start = innerHeight * .75;
    const range = Math.max(1, bounds.height - innerHeight * .15);
    const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (start - bounds.top) / range));
    section.style.setProperty('--diagnostic-scroll', progress.toFixed(4));
  }
  function scheduleScroll() {
    if (!inView || scheduled || document.hidden) return;
    scheduled = true;
    requestAnimationFrame(updateScroll);
  }
  function update() {
    const running = inView && !document.hidden && !reduced.matches;
    section.style.setProperty('--motion', running ? 'running' : 'paused');
    section.classList.toggle('is-reduced', reduced.matches);
    if (inView) scheduleScroll();
  }
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; update(); }, {threshold:.04}).observe(section);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  addEventListener('scroll', scheduleScroll, {passive:true});
  addEventListener('resize', scheduleScroll, {passive:true});
  new ResizeObserver(scheduleScroll).observe(section);
  document.fonts.ready.then(updateScroll);
  update();
})();
