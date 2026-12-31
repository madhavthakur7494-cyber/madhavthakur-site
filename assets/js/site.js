(() => {
  'use strict';

  const root = document.documentElement;

  // THEME
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('mt-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.dataset.theme = savedTheme;
  }

  const updateThemeLabel = () => {
    if (!themeToggle) return;

    const label = themeToggle.querySelector('small');
    if (label) {
      label.textContent =
        root.dataset.theme === 'dark' ? 'Light' : 'Dark';
    }

    themeToggle.setAttribute(
      'aria-label',
      root.dataset.theme === 'dark'
        ? 'Switch to light theme'
        : 'Switch to dark theme'
    );
  };

  updateThemeLabel();

  themeToggle?.addEventListener('click', () => {
    root.dataset.theme =
      root.dataset.theme === 'dark' ? 'light' : 'dark';

    localStorage.setItem('mt-theme', root.dataset.theme);
    updateThemeLabel();
  });


  // CURRENT YEAR
  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
  });


  // MOBILE NAVIGATION
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    primaryNav?.classList.toggle('is-open', !isOpen);
  });

  primaryNav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });


  // SCROLL REVEAL
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add('is-visible');
    });
  }


  // READING PROGRESS
  const progressBar = document.querySelector('.reading-progress span');

  const updateProgress = () => {
    if (!progressBar) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();


  // WELCOME PANEL
  const welcome = document.querySelector('[data-welcome]');

  if (welcome && !localStorage.getItem('mt-welcome-seen')) {
    const nameInput = welcome.querySelector('[name="name"]');
    const welcomeForm = welcome.querySelector('form');
    const closeButtons = welcome.querySelectorAll('[data-welcome-close]');

    const closeWelcome = () => {
      welcome.hidden = true;
      welcome.setAttribute('hidden', '');
      localStorage.setItem('mt-welcome-seen', 'true');
    };

    window.setTimeout(() => {
      welcome.hidden = false;
      welcome.removeAttribute('hidden');
      nameInput?.focus();
    }, 1800);

    welcomeForm?.addEventListener('submit', event => {
      event.preventDefault();

      const name = nameInput?.value.trim();

      const greeting = welcome.querySelector('[data-welcome-greeting]');

      if (greeting) {
        greeting.textContent = name
          ? `Welcome, ${name}. Take your time and explore.`
          : 'Lovely to have you here. Take your time and explore.';
      }

      window.setTimeout(closeWelcome, 1600);
    });

    closeButtons.forEach(button => {
      button.addEventListener('click', closeWelcome);
    });

    welcome.addEventListener('click', event => {
      if (event.target === welcome) closeWelcome();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !welcome.hidden) {
        closeWelcome();
      }
    });
  }


  // MT MONOGRAM — water-surface pulse and fast escaping photons
  const mtCore = document.querySelector('.orbit-core');
  const orbitScene = mtCore?.closest('.orbit-scene');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mtTimers = [];

  const clearMtEffects = () => {
    mtTimers.forEach(id => window.clearTimeout(id));
    mtTimers = [];
    orbitScene?.querySelectorAll('.mt-wave, .mt-photon').forEach(node => node.remove());
  };

  if (mtCore && orbitScene && !mtCore.dataset.mtBound) {
    mtCore.dataset.mtBound = 'true';

    mtCore.addEventListener('click', () => {
      clearMtEffects();
      mtCore.classList.remove('is-bursting');
      void mtCore.offsetWidth;
      mtCore.classList.add('is-bursting');

      if (reducedMotion.matches) {
        mtTimers.push(window.setTimeout(() => mtCore.classList.remove('is-bursting'), 200));
        return;
      }

      // Stage A — soft layered water-surface ripples from the shared (50%, 50%) centre
      [0, 110, 220].forEach((delay, index) => {
        const wave = document.createElement('i');
        wave.className = 'mt-wave';
        wave.setAttribute('aria-hidden', 'true');
        wave.style.setProperty('--wave-size', `${220 + index * 40}px`);
        wave.style.setProperty('--wave-delay', `${delay}ms`);
        orbitScene.appendChild(wave);
        mtTimers.push(window.setTimeout(() => wave.remove(), 1250 + delay));
      });

      // Stage B — 46 golden photons released just after the ripple begins
      const count = 46;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i / count) + (Math.random() - 0.5) * 0.2;
        const distance = 155 + Math.random() * 130;
        const direction = i % 2 ? 1 : -1;
        const tangent = 24 + Math.random() * 48;
        const px = Math.cos(angle) * distance;
        const py = Math.sin(angle) * distance;
        const tx = -Math.sin(angle) * tangent * direction;
        const ty = Math.cos(angle) * tangent * direction;
        const size = 2.5 + Math.random() * 3;
        const duration = 500 + Math.random() * 300;
        const delay = 55 + Math.random() * 90;

        const photon = document.createElement('i');
        photon.className = 'mt-photon';
        photon.setAttribute('aria-hidden', 'true');
        photon.style.setProperty('--px', `${px}px`);
        photon.style.setProperty('--py', `${py}px`);
        photon.style.setProperty('--tx', `${tx}px`);
        photon.style.setProperty('--ty', `${ty}px`);
        photon.style.setProperty('--size', `${size.toFixed(1)}px`);
        photon.style.setProperty('--dur', `${Math.round(duration)}ms`);
        photon.style.setProperty('--delay', `${Math.round(delay)}ms`);
        orbitScene.appendChild(photon);
        mtTimers.push(window.setTimeout(() => photon.remove(), duration + delay + 80));
      }

      // Stage C — clean return
      mtTimers.push(window.setTimeout(() => mtCore.classList.remove('is-bursting'), 950));
    });
  }

})();

// EXPANDABLE EXPLANATIONS
document.querySelectorAll('.expand').forEach(button => {
    button.addEventListener('click', () => {
        const extra = button.nextElementSibling;
        if (!extra) return;

        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        button.setAttribute('aria-expanded', String(!isExpanded));
        extra.hidden = isExpanded;

        const label = button.childNodes[0];
        if (label && label.nodeType === Node.TEXT_NODE) {
            label.textContent = isExpanded
                ? 'Explore the explanation '
                : 'Close explanation ';
        }

        const symbol = button.querySelector('b');
        if (symbol) symbol.textContent = isExpanded ? '+' : '−';
    });
});
