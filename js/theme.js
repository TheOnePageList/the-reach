// Theme toggle
    (() => {
      const btn = document.getElementById('theme-toggle');
      const icon = document.getElementById('toggle-icon');
      const label = document.getElementById('toggle-label');
      let saved = 'dark'; try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
      document.documentElement.setAttribute('data-theme', saved);
      icon.textContent = saved === 'light' ? '◑' : '◐';
      if (label) label.textContent = saved === 'light' ? 'Light' : 'Dark';
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        const next = cur === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        icon.textContent = next === 'light' ? '◑' : '◐';
        if (label) label.textContent = next === 'light' ? 'Light' : 'Dark';
      });
    })();
