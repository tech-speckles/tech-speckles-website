/* Highlight the current section in article navigation. Anchors work without JS. */
(() => {
  const links = [...document.querySelectorAll('.editorial-detail .editorial-rail a')];
  if (!links.length) return;
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let queued = false;
  function update() {
    const threshold = Math.min(180, innerHeight * 0.3);
    let current = 0;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= threshold) current = index;
    });
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    queued = false;
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('hashchange', schedule);
  update();
})();
