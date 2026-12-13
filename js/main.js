/* Static portfolio: no dependencies, backend, database or external API calls. */
(() => {
  const html = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  let saved; try { saved = localStorage.getItem('aneesh-theme'); } catch (_) {}
  function setTheme(theme) {
    html.dataset.theme = theme;
    if (toggle) {
      toggle.querySelector('span').textContent = theme === 'dark' ? '☼' : '☾';
      toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1320' : '#f8fafc');
    try { localStorage.setItem('aneesh-theme', theme); } catch (_) {}
  }
  setTheme(saved === 'light' ? 'light' : 'dark');
  toggle?.addEventListener('click', () => setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark'));
  const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#navigation');
  function closeMenu() { nav?.classList.remove('open'); menu?.setAttribute('aria-expanded','false'); menu?.setAttribute('aria-label','Open menu'); if(menu) menu.textContent='☰'; }
  menu?.addEventListener('click', () => { if(nav.classList.contains('open')) closeMenu(); else {nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');menu.textContent='×';} });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if(event.key === 'Escape' && nav?.classList.contains('open')) { closeMenu(); menu.focus(); } });
  const filters = [...document.querySelectorAll('[data-filter]')], cards = [...document.querySelectorAll('.project-card')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    let visible = 0;
    cards.forEach(card => { const show = button.dataset.filter === 'all' || card.dataset.category.split(' ').includes(button.dataset.filter);card.hidden = !show;if(show) visible++; });
    const count = document.querySelector('#filter-count'); if(count) count.textContent = `${visible} project${visible===1?'':'s'}`;
  }));
  document.querySelector('.copy-email')?.addEventListener('click', async (event) => {
    const email = event.currentTarget.dataset.email, status = document.querySelector('#copy-status');
    try { if(!navigator.clipboard) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(email); status.textContent = 'Copied: ' + email; }
    catch (_) { status.textContent = 'Email: ' + email + ' (select and copy manually)'; }
  });
  const year = document.querySelector('#year'); if(year) year.textContent = new Date().getFullYear();
  if('IntersectionObserver' in window && cards.length) {
    const sections = [...document.querySelectorAll('main section[id]')].filter(s => nav?.querySelector(`a[href="#${s.id}"]`));
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if(entry.isIntersecting) {nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#'+entry.target.id));} }); }, {rootMargin:'-20% 0px -55% 0px'});
    sections.forEach(section => observer.observe(section));
  }
})();
