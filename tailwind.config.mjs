/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        card: 'var(--color-card)',
        border: 'var(--color-border)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          start: 'var(--color-accent-start)',
          end: 'var(--color-accent-end)',
        },
        titanium: 'var(--color-titanium)',
        secondary: 'var(--color-text-secondary)',
        muted: 'var(--color-text-muted)',
      },
      spacing: {
        '4': 'var(--space-4)',
        '8': 'var(--space-8)',
        '12': 'var(--space-12)',
        '16': 'var(--space-16)',
        '24': 'var(--space-24)',
        '32': 'var(--space-32)',
        '48': 'var(--space-48)',
        '64': 'var(--space-64)',
        '96': 'var(--space-96)',
        '128': 'var(--space-128)',
      },
      borderRadius: {
        '8': 'var(--radius-8)',
        '14': 'var(--radius-14)',
        '22': 'var(--radius-22)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        glow: 'var(--shadow-glow)',
      },
      transitionDuration: {
        '90': 'var(--duration-90)',
        '180': 'var(--duration-180)',
        '320': 'var(--duration-320)',
        '600': 'var(--duration-600)',
        '1100': 'var(--duration-1100)',
      },
      transitionTimingFunction: {
        'out-expo': 'var(--ease-out-expo)',
        'in-out': 'var(--ease-in-out)',
        spring: 'var(--ease-spring)',
      },
      fontFamily: {
        headline: ['"Space Grotesk"', '"Space Grotesk Fallback"', 'Arial', 'sans-serif'],
        body: ['"Inter"', '"Inter Fallback"', 'Arial', 'sans-serif'],
        mono: ['"Space Grotesk"', '"Space Grotesk Fallback"', '"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, var(--color-accent-start) 0%, var(--color-accent-end) 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.00) 100%)',
      },
    },
  },
  plugins: [],
};
