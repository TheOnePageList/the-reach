// Filter + Search — category pills AND live search, both at once
  (() => {
    const btns = document.querySelectorAll('.filter-btn');
    const strips = document.querySelectorAll('#cards .strip');
    const countEl = document.getElementById('filter-count');
    const emptyEl = document.getElementById('filter-empty');
    const searchEl = document.getElementById('strip-search');
    const clearEl = document.getElementById('search-clear');
    const ACTIVE = ['bg-[var(--cat)]','font-semibold','text-[var(--bg)]','shadow-sm'];
    const IDLE = ['text-[var(--muted)]','hover:text-[var(--fg)]'];
    let currentFilter = 'all';
    strips.forEach(s => { const d = s.querySelector('.strip-duration'); if (d) d.textContent = s.dataset.duration || ''; });
    function setActive(activeBtn) {
      btns.forEach(b => {
        const on = b === activeBtn;
        b.classList.remove(...ACTIVE, ...IDLE);
        b.classList.add(...(on ? ACTIVE : IDLE));
        b.classList.toggle('is-active-filter', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    function apply() {
      const q = (searchEl.value || '').trim().toLowerCase();
      let shown = 0;
      strips.forEach(c => {
        const catMatch = currentFilter === 'all' || c.dataset.category === currentFilter;
        const hay = ((c.dataset.title||'') + ' ' + (c.dataset.desc||'') + ' ' + (c.dataset.category||'') + ' ' + (c.dataset.price||'') + ' ' + (c.dataset.options||'') + ' ' + (c.dataset.includes||'') + ' ' + (c.dataset.duration||'')).toLowerCase();
        const match = catMatch && (!q || hay.includes(q));
        c.classList.toggle('is-hidden', !match);
        c.classList.toggle('is-shown', match);
        if (match) shown++;
      });
      countEl.textContent = q ? 'Showing ' + shown + ' of ' + strips.length + ' services for "' + searchEl.value.trim() + '"' : 'Showing ' + shown + ' of ' + strips.length + ' services';
      emptyEl.classList.toggle('hidden', shown !== 0);
      if (shown === 0) emptyEl.textContent = q ? 'No matches for "' + searchEl.value.trim() + '" — try another word, or tap All.' : 'No services in this category yet — try All.';
      clearEl.classList.toggle('hidden', !q);
    }
    btns.forEach(b => b.addEventListener('click', () => { currentFilter = b.dataset.filter; setActive(b); apply(); }));
    searchEl.addEventListener('input', apply);
    clearEl.addEventListener('click', () => { searchEl.value = ''; apply(); searchEl.focus(); });
    apply();
  })();
