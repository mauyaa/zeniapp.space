/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Use class strategy so ThemeProvider's `document.documentElement.classList.add('dark')`
  // activates all `dark:` utility variants consistently across the app.
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        /* Single sans across the product; serif is opt-in for editorial only. */
        sans: ['"Instrument Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Iowan Old Style"', '"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        /* Design-system tokens, usable as bg-ink / text-accent / border-line etc. */
        ink: {
          DEFAULT: '#1e293b',
          hover: '#0f172a',
        },
        accent: {
          DEFAULT: '#3b723e',
          wash: '#e1f0e1',
          line: 'rgba(59,114,62,0.15)',
        },
        line: '#e2e8f0',
        subtle: '#f8fafc',
        zeni: {
          background: '#F8F9FA',
          surface: '#FFFFFF',
          foreground: '#09090B',
          /* Bumped from zinc-500 to zinc-600 for WCAG AA compliance */
          muted: '#52525B',
          border: 'hsl(var(--zeni-border, 220 13% 91%))',
          'border-strong': '#E4E4E7',
          /* Slightly darker green for better contrast on light bg */
          'signal-live': '#16A34A',
          'signal-unread': '#DC2626',
          'signal-warning': '#D97706',
        },
        border: 'hsl(var(--zeni-border, 220 13% 91%))',
        background: '#F8F9FA',
        foreground: '#09090B',
      },
      /* Design-system radius scale: buttons/inputs 8px, cards/panels 12px. */
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '12px',
        '2xl': '12px',
        pill: '100px',
      },
      maxWidth: {
        container: '1200px',
        narrow: '900px',
        prose: '700px',
      },
      letterSpacing: {
        widest: '0.15em',
        ultra: '0.2em',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(15,23,42,.06)',
        md: '0 2px 8px rgba(15,23,42,.12)',
        lg: '0 4px 24px rgba(15,23,42,.05)',
        xl: '0 12px 32px rgba(30,41,59,.12)',
        'zeni-card': '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        'zeni-card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
      },
      transitionDuration: {
        zeni: '200ms',
      },
    },
  },
  plugins: [
    /* Accessible state variants for ARIA attributes */
    function ({ addVariant }) {
      addVariant('aria-selected', '&[aria-selected="true"]');
      addVariant('aria-current', '&[aria-current="page"]');
      addVariant('aria-expanded', '&[aria-expanded="true"]');
      addVariant('aria-disabled', '&[aria-disabled="true"]');
    },
  ],
};
