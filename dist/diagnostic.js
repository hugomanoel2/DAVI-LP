(() => {
  'use strict';
  const section = document.querySelector('.diagnostic-loop');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false, pending = false;
  function update() {
    const running = inView && !document.hidden && !reduced.matches;
    section.style.setProperty('--motion', running ? 'running' : 'paused');
    section.classList.toggle('is-reduced', reduced.matches);
  }
  function checkVisibility() {
    pending = false;
    const bounds = section.getBoundingClientRect();
    inView = bounds.bottom > -100 && bounds.top < innerHeight + 100;
    update();
  }
  function scheduleCheck() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(checkVisibility);
  }
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    update();
  }, {threshold:0, rootMargin:'100px 0px'}).observe(section);
  document.addEventListener('visibilitychange', checkVisibility);
  addEventListener('pageshow', scheduleCheck);
  addEventListener('resize', scheduleCheck, {passive:true});
  reduced.addEventListener('change', checkVisibility);
  document.fonts.ready.then(scheduleCheck);
  checkVisibility();
})();
