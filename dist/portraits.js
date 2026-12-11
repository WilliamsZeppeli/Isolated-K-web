/* Native transparent video frames, with separate PNG-based alternate forms. */
(() => {
  'use strict';
  const profiles = window.IKAnimationProfiles || {};
  // Portraits always autoplay while visible; obsolete saved pause choices are ignored.
  const aliases = {radio:'hood-transformation',dartox:'invisible-woman',riquiog:'luna-snow',vector:'spider-man',paisa:'winter-soldier',boreal:'captain-america'};
  const cards = [...document.querySelectorAll('.player-visual')].flatMap(visual => {
    const image = visual.querySelector('.character-image');
    const key = visual.dataset.animation || aliases[visual.dataset.character];
    const profile = profiles[key];
    if (!image || !profile?.motion) return [];
    const motion = new Image();
    motion.className = 'portrait-motion';
    motion.width = motion.height = 256;
    motion.alt = '';
    motion.setAttribute('aria-hidden', 'true');
    motion.hidden = true;
    image.after(motion);
    if (profile.poster) image.src = profile.poster;
    const item = {visual, image, motion, profile, visible:false, active:false, failed:false};
    motion.onload = () => {
      if (!item.active || item.failed) return;
      motion.hidden = false;
      image.classList.add('portrait-enhanced');
      motion.dataset.ready = 'true';
    };
    motion.onerror = () => {
      if (!item.active) return;
      item.failed = true;
      stop(item);
      visual.dataset.effectError = 'animation-unavailable';
    };
    visual.dataset.animationSource = profile.source;
    return [item];
  });
  function stop(item) {
    item.active = false;
    item.motion.hidden = true;
    item.motion.removeAttribute('src');
    delete item.motion.dataset.ready;
    item.image.classList.remove('portrait-enhanced');
  }
  function update(item) {
    const active = item.visible && !document.hidden && !item.failed;
    if (active === item.active) return;
    if (!active) { stop(item); return; }
    item.active = true;
    item.motion.src = item.profile.motion;
  }
  if ('IntersectionObserver' in window) {
    const byElement = new Map(cards.map(item => [item.visual, item]));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const item = byElement.get(entry.target);
        item.visible = entry.isIntersecting;
        update(item);
      }
    }, {threshold:0.01});
    cards.forEach(item => observer.observe(item.visual));
  } else {
    cards.forEach(item => { item.visible = true; update(item); });
  }
  const updateAll = () => cards.forEach(update);
  document.addEventListener('visibilitychange', updateAll);
  window.addEventListener('pageshow', updateAll);
  document.documentElement.dataset.portraitPlayback = 'playing';
  document.documentElement.dataset.portraitEngine = 'extracted-webp';
})();
