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

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 80) {
    navbar.classList.add('bg-surface-0/95');
  } else {
    navbar.classList.remove('bg-surface-0/95');
  }
});
