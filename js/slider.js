// Cover slider
    (() => {
      const taglines = __TAGLINES__;
      const slides = document.querySelectorAll('.cover-slide');
      const dots = document.querySelectorAll('.cover-dot');
      const taglineEl = document.getElementById('hero-tagline');
      const coverWrap = document.getElementById('cover-wrap');
      const INTERVAL = 4500;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let current = 0, timer = null, taglineTimer = null;

      __HERO_IMAGES__.forEach(src => { const i = new Image(); i.onload = () => console.log('✅ LOADED:', src); i.onerror = () => console.log('❌ MISSING:', src); i.src = src; });

      function goTo(i) {
        if (i === current) return;
        slides[current].style.opacity = '0';
        dots[current].classList.remove('w-6','bg-white'); dots[current].removeAttribute('aria-current');
        dots[current].classList.add('w-3','bg-white/40');
        current = i;
        slides[current].style.opacity = '1';
        dots[current].classList.add('w-6','bg-white'); dots[current].setAttribute('aria-current','true');
        dots[current].classList.remove('w-3','bg-white/40');
        if (taglineEl) {
          taglineEl.style.opacity = '0';
          taglineEl.style.transform = 'translateY(6px)';
          clearTimeout(taglineTimer); // a rapid click must not land an old tagline on the new slide
          taglineTimer = setTimeout(() => {
            taglineEl.textContent = taglines[current];
            taglineEl.style.opacity = '1';
            taglineEl.style.transform = 'translateY(0)';
          }, 200);
        }
      }
      function next() { goTo((current + 1) % slides.length); }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      function start() { stop(); if (prefersReduced) return; timer = setInterval(next, INTERVAL); } // idempotent: never stacks a second interval
      dots.forEach((d, i) => { d.addEventListener('click', () => { stop(); goTo(i); start(); }); });
      document.getElementById('prev-slide').addEventListener('click', () => { stop(); goTo((current - 1 + slides.length) % slides.length); start(); });
      document.getElementById('next-slide').addEventListener('click', () => { stop(); goTo((current + 1) % slides.length); start(); });
      coverWrap.addEventListener('mouseenter', stop);
      coverWrap.addEventListener('mouseleave', start);
      coverWrap.addEventListener('focusin', stop); // pause on keyboard focus, same as hover
      coverWrap.addEventListener('focusout', (e) => { if (!coverWrap.contains(e.relatedTarget)) start(); }); // only resume when focus leaves the slider entirely, not when moving dot-to-dot
      document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); }); // don't burn through slides in a background tab
      start();
    })();
