/* Navigation and optional hints. All reported values are available in HTML. */
(() => {
  'use strict';
  const mast = document.querySelector('.mast');
  const menu = mast.querySelector('button.menu');
  const nav = document.getElementById('navigation');
  const links = [...nav.querySelectorAll('a')];
  const print = mast.querySelector('button.print');
  const compact = matchMedia('(max-width: 975px)');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.hidden = print.hidden = false;
  mast.classList.add('enhanced');
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  print.addEventListener('click', () => { setMenu(false); window.print(); });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!mast.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  compact.addEventListener('change', () => setMenu(false));

  function reveal(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    let item = target.closest('details');
    while (item) {
      item.open = true;
      item = item.parentElement.closest('details');
    }
  }
  function followLocation() {
    reveal(location.hash);
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({block:'start'});
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.hash);
  });
  window.addEventListener('hashchange', followLocation);
  if (location.hash) followLocation();

  const blocks = links.map(link => document.getElementById(link.hash.slice(1)));
  let frame = 0;
  function markSection() {
    frame = 0;
    let active = 0;
    const threshold = mast.offsetHeight + 55;
    blocks.forEach((block, i) => { if (block.getBoundingClientRect().top <= threshold) active = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) active = blocks.length - 1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(markSection); };
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  document.addEventListener('toggle', schedule, true);
  markSection();

  const trend = document.querySelector('.trend');
  const plot = trend.querySelector('.series');
  const tip = trend.querySelector('.tip');
  const months = document.querySelectorAll('#monthly tbody tr');
  const dots = plot.querySelectorAll('.dot');
  let marked;
  function clear() {
    tip.hidden = true;
    if (marked) marked.classList.remove('highlight');
    marked = null;
  }
  function show(event) {
    const point = event.target.closest('[data-point]');
    if (!point) { clear(); return; }
    const n = Number(point.dataset.point);
    if (marked === dots[n]) return;
    clear();
    marked = dots[n];
    marked.classList.add('highlight');
    const row = months[n].cells;
    tip.textContent = row[0].textContent + ' · ' + row[1].textContent + ' children';
    tip.hidden = false;
    const rect = marked.getBoundingClientRect();
    const box = trend.getBoundingClientRect();
    const left = rect.left - box.left - tip.offsetWidth / 2;
    tip.style.left = Math.max(0, Math.min(left, box.width - tip.offsetWidth)) + 'px';
    tip.style.bottom = box.bottom - rect.top + 10 + 'px';
  }
  plot.addEventListener('pointermove', show);
  plot.addEventListener('pointerdown', show);
  plot.addEventListener('pointerleave', clear);
  plot.addEventListener('pointercancel', clear);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') clear(); });
})();
