const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Abrir menú'); }
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menuButton.focus(); } });
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab, focus = false) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); activateTab(tabs[next], true); }
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

// Retain the original peak-emblem pulse, with visibility and motion preferences.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ranks = [...document.querySelectorAll('.rank-image')].map((image, index) => {
    const animation = image.animate([
      { transform: 'scale(1)', filter: 'brightness(1) drop-shadow(0 3px 8px #0007)' },
      { transform: 'scale(1.12)', filter: 'brightness(1.28) drop-shadow(0 0 10px #d2c0ff99)' },
      { transform: 'scale(1)', filter: 'brightness(1) drop-shadow(0 3px 8px #0007)' }
    ], { duration: 2800 + (index % 6) * 120, iterations: Infinity, easing: 'ease-in-out' });
    animation.pause();
    return { image, animation, visible: false };
  });
  function sync() {
    ranks.forEach(item => {
      if (reduced.matches) { item.animation.pause(); item.animation.currentTime = 0; }
      else if (item.visible && !document.hidden) item.animation.play();
      else item.animation.pause();
    });
  }
  if ('IntersectionObserver' in window) {
    const byImage = new Map(ranks.map(item => [item.image, item]));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { byImage.get(entry.target).visible = entry.isIntersecting; }); sync();
    });
    ranks.forEach(item => observer.observe(item.image));
  } else ranks.forEach(item => { item.visible = true; });
  reduced.addEventListener('change', sync); document.addEventListener('visibilitychange', sync); sync();
})();
