module.exports = {
  /** @type {import('tailwindcss').Config} */
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(0 0% 4%)',
        foreground: 'hsl(0 0% 98%)',
        primary: {
          DEFAULT: 'hsl(38 92% 50%)',
          foreground: 'hsl(0 0% 4%)',
        },
        accent: {
          DEFAULT: 'hsl(38 70% 40%)',
          foreground: 'hsl(0 0% 98%)',
        },
        muted: {
          DEFAULT: 'hsl(0 0% 15%)',
          foreground: 'hsl(0 0% 60%)',
        },
        border: 'hsl(0 0% 15%)',
        card: 'hsl(0 0% 6%)',
        'deep-red': '#280d0f',
      },
      fontFamily: {
        'antipoda': ['Antic Didone', 'Playfair Display', 'serif'],
        'display': ['Bebas Neue', 'sans-serif'],
        'seasons': ['Playfair Display', 'serif'],
        'bebas': ['Bebas Neue', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 18s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
