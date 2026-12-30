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

})();// EXPANDABLE EXPLANATIONS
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
