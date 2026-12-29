(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(); toggle.focus();
    }
  });
  const input = document.querySelector('#pub-search');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const groups = [...document.querySelectorAll('.publication-group')];
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#empty-state');
  let selected = 'all';
  const update = () => {
    let visible = 0;
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    for (const group of groups) {
      let matches = 0;
      for (const paper of group.querySelectorAll('.publication')) {
        const content = paper.textContent.toLowerCase();
        const show = (selected === 'all' || selected === paper.dataset.kind) && words.every(word => content.includes(word));
        paper.hidden = !show;
        if (show) matches++;
      }
      group.hidden = matches === 0;
      visible += matches;
    }
    count.textContent = visible + (visible === 1 ? ' paper' : ' papers');
    empty.hidden = visible !== 0;
  };
  input.addEventListener('input', update);
  filters.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    for (const filter of filters) {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    }
    update();
  }));
  update();
})();
