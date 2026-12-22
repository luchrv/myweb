type ConsentChoice = 'accepted' | 'rejected';

type AnalyticsWindow = Window & {
  __gaLoaded?: boolean;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const root = document.documentElement;
const THEME_KEY = 'theme';
const CONSENT_KEY = 'consent-v1';

const safeStorage = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage may be unavailable */
    }
  },
};

function initThemeToggle(): void {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  const updateLabel = () => {
    button.setAttribute('aria-label', root.classList.contains('dark') ? 'Switch to light mode' : 'Switch to dark mode');
  };

  updateLabel();
  button.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    safeStorage.set(THEME_KEY, isDark ? 'dark' : 'light');
    updateLabel();
  });
}

function initMobileMenu(): void {
  const button = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!button || !menu) return;

  const setOpen = (open: boolean, returnFocus = false) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && returnFocus) button.focus();
  };

  button.addEventListener('click', () => setOpen(menu.hidden));
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) setOpen(false, true);
  });
}

function initHeaderAndNavigation(): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav ?? ''))
    .filter((section): section is HTMLElement => section !== null);

  const refresh = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 20);

    const reachedBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 60;
    let active = reachedBottom ? sections[sections.length - 1]?.id : undefined;

    if (!active) {
      for (const section of sections) {
        if (window.scrollY >= section.offsetTop - 130) active = section.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('on', link.dataset.nav === active);
    });
  };

  window.addEventListener('scroll', refresh, { passive: true });
  refresh();
}

function initScrollReveal(): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  root.classList.add('js');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
  );

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function initFooterYear(): void {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

function initConsent(): void {
  const gaId = document.querySelector<HTMLMetaElement>('meta[name="ga-id"]')?.content;
  const banner = document.getElementById('er-privacy-panel-9c41');
  const settingsButton = document.getElementById('cookie-settings');
  if (!gaId || !banner) return;

  const disableFlag = `ga-disable-${gaId}`;

  const loadAnalytics = () => {
    const w = window as AnalyticsWindow;
    if (w.__gaLoaded) return;
    w.__gaLoaded = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      w.dataLayer!.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', gaId);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  };

  const setAnalyticsDisabled = (disabled: boolean) => {
    const flagWindow = window as unknown as Record<string, boolean>;
    if (disabled) {
      flagWindow[disableFlag] = true;
    } else {
      delete flagWindow[disableFlag];
    }
  };

  const applyChoice = (choice: string | null) => {
    if (choice === 'accepted') {
      setAnalyticsDisabled(false);
      loadAnalytics();
      banner.hidden = true;
    } else if (choice === 'rejected') {
      setAnalyticsDisabled(true);
      banner.hidden = true;
    } else {
      banner.hidden = false;
    }
  };

  banner.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((button) => {
    button.addEventListener('click', () => {
      const choice = button.dataset.consent as ConsentChoice;
      safeStorage.set(CONSENT_KEY, choice);
      applyChoice(choice);
    });
  });

  settingsButton?.addEventListener('click', () => {
    banner.hidden = false;
    banner.querySelector<HTMLButtonElement>('[data-consent]')?.focus();
  });

  applyChoice(safeStorage.get(CONSENT_KEY));
}

initThemeToggle();
initMobileMenu();
initHeaderAndNavigation();
initScrollReveal();
initFooterYear();
initConsent();
