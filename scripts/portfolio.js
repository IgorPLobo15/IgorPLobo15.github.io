if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
        colors: {
          surface: {
            0: '#000000',
            1: '#0A0A0A',
            2: '#121212',
            3: '#1A1A1A',
            4: '#222222',
          },
          accent: '#6366F1',
        },
        animation: {
          'fade-in': 'fadeIn 0.8s ease-out forwards',
          'slide-up': 'slideUp 0.6s ease-out forwards',
          'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          slideUp: {
            '0%': { opacity: '0', transform: 'translateY(24px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          pulseDot: {
            '0%, 100%': { opacity: '1' },
            '50%': { opacity: '0.4' },
          },
        },
      },
    },
  }
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem('portfolio-language');
} catch {
  // The language links still work when storage is unavailable.
}

const languageLink = document.querySelector('[data-language]');
if (languageLink) {
  const browserLanguage = navigator.languages?.[0] || navigator.language || '';
  const currentLanguage = document.documentElement.lang;
  const browserUsesPortuguese = browserLanguage.toLowerCase().split('-')[0] === 'pt';
  const selectedLanguage = savedLanguage || (browserUsesPortuguese ? 'pt-BR' : 'en');
  const destination = new URL(languageLink.href);
  destination.hash = location.hash;
  languageLink.href = destination.href;

  // Only the main page auto-selects a language. A direct link to /en/ stays in English.
  if (currentLanguage === 'pt-BR' && selectedLanguage === 'en' &&
      new URLSearchParams(location.search).get('lang') !== 'pt') {
    location.replace(destination.href);
  }

  languageLink.addEventListener('click', () => {
    try {
      localStorage.setItem('portfolio-language', languageLink.dataset.language);
    } catch {
      // Keep a manually selected Portuguese page when storage is unavailable.
    }
  });
}

// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', String(mobileMenu.classList.toggle('open')));
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const portrait = document.querySelector('.portrait');
const intro = document.querySelector('.intro');
let portraitFrame;

function updatePortrait() {
  portraitFrame = undefined;
  if (!motion.matches || window.scrollY > intro.offsetHeight) return;

  const offset = Math.min(window.scrollY * 0.12, 44);
  portrait.style.setProperty('--portrait-offset', offset + 'px');
}

function queuePortraitUpdate() {
  if (motion.matches && portraitFrame === undefined) {
    portraitFrame = requestAnimationFrame(updatePortrait);
  }
}

window.addEventListener('scroll', queuePortraitUpdate, { passive: true });
motion.addEventListener('change', queuePortraitUpdate);
queuePortraitUpdate();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (motion.matches) {
        entry.target.classList.add('reveal-in');
      }
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -24px 0px' });

  document.querySelectorAll('.reveal:not(#projetos .reveal), #projetos article').forEach((element) => {
    observer.observe(element);
  });
}
