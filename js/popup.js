// Pop-up — one modal, filled from the clicked card's data-* (no duplicate markup)
  (() => {
    const popup = document.getElementById('popup');
    const panel = document.getElementById('popup-panel');
    const titleEl = document.getElementById('popup-title');
    const pillEl = document.getElementById('popup-pill');
    const imgEl = document.getElementById('popup-image');
    const descEl = document.getElementById('popup-desc');
    const priceEl = document.getElementById('popup-price');
    const durEl = document.getElementById('popup-duration');
    const incEl = document.getElementById('popup-includes');
    const bookEl = document.getElementById('popup-book');
    const optsEl = document.getElementById('popup-options');
    let lastFocus = null, baseWa = '', currentOption = '';
    const pillLabel = __PILL_LABELS__;
    const OPT = 'option-btn flex flex-1 cursor-pointer items-center justify-center gap-1.5 px-2.5 py-1.5 text-center text-[11px] font-medium transition-all duration-200 text-[var(--muted)] hover:text-[var(--fg)]';
    function updateBook(){ const msg = currentOption ? baseWa + ' (' + currentOption + ')' : baseWa; bookEl.href = 'https://wa.me/__WA_NUMBER__?text=' + encodeURIComponent(msg); }
    function renderOptions(str){
      const opts = (str||'').split('|').filter(Boolean);
      optsEl.innerHTML = opts.map((o,i)=>'<button type="button" data-option="'+o+'" class="'+OPT+(i===0?' is-active':'')+'"><span>'+o+'</span></button>').join('');
      currentOption = opts[0]||''; updateBook();
      optsEl.querySelectorAll('.option-btn').forEach(b=>b.addEventListener('click',()=>{ optsEl.querySelectorAll('.option-btn').forEach(x=>x.classList.remove('is-active')); b.classList.add('is-active'); currentOption=b.dataset.option; updateBook(); }));
    }
    function open(card){
      const d = card.dataset;
      titleEl.textContent = card.querySelector('h3')?.textContent || d.title || '';
      descEl.innerHTML = d.desc || ''; priceEl.textContent = d.price || ''; durEl.textContent = d.duration || '';
      pillEl.textContent = pillLabel[d.category] || d.category || '';
      imgEl.style.backgroundImage = "url('" + (d.image||'image1.jpg') + "')";
      incEl.innerHTML = (d.includes||'').split('|').filter(Boolean).map(s=>'<li class="flex gap-2"><span class="text-[var(--fg)]">✓</span><span>'+s+'</span></li>').join('');
      baseWa = decodeURIComponent(d.wa||''); renderOptions(d.options);
      lastFocus = document.activeElement;
      popup.classList.remove('is-closed'); popup.classList.add('is-open'); popup.setAttribute('aria-hidden','false');
      document.body.style.overflow='hidden'; panel.querySelector('[data-close-popup]')?.focus();
    }

    function trapTab(e){ if(e.key!=='Tab'||!popup.classList.contains('is-open')) return; const els=[...popup.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null||el===document.activeElement); if(!els.length) return; const first=els[0], last=els[els.length-1]; if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); } else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); } }
    popup.addEventListener('keydown', trapTab); // trap Tab inside the open pop-up
    function close(){ popup.classList.remove('is-open'); popup.classList.add('is-closed'); popup.setAttribute('aria-hidden','true'); document.body.style.overflow=''; lastFocus?.focus(); }
    document.querySelectorAll('[data-open-popup]').forEach(el=>{ el.setAttribute('tabindex','0'); el.setAttribute('role','button'); el.setAttribute('aria-label','View ' + (el.dataset.title || 'service')); el.addEventListener('click',()=>open(el)); el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(el); } }); });
    document.querySelectorAll('[data-close-popup]').forEach(el=>el.addEventListener('click',close));
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&popup.classList.contains('is-open')) close(); });
  })();
