import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ab: {
          black: '#0A0A0A',
          'black-soft': '#121212',
          'dark-gray': '#1A1A1A',
          'medium-gray': '#2A2A2A',
          'light-gray': '#3A3A3A',
          white: '#FFFFFF',
          'off-white': '#F5F5F5',
          gold: '#D4A843',
          'gold-light': '#E8C56D',
          'gold-dark': '#B89030',
          purple: '#6B3FA0',
          'purple-light': '#8B5FC4',
          'purple-dark': '#4A2D7A',
          teal: '#00BFA6',
          'teal-light': '#33D9C1',
          'teal-dark': '#009985',
        },
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      fontSize: {
        // Min was 4rem (64px): "ABUNDANCE & BALANCE" (the longest word is
        // "ABUNDANCE" itself, unbreakable) measured 398px wide at 64px
        // bold/tracking-tight against a 342px-wide container at 390px
        // viewport (iPhone 13) -- a real ~56px text clip on narrow
        // phones, not just a design nicety -- and still clipped at 320px
        // (272px container) even at 52px. 2.75rem (44px) clears both
        // tested breakpoints with margin to spare; only affects viewports
        // narrow enough that 12vw would be under this anyway (~367px and
        // below), so desktop/tablet sizing is untouched.
        // Capped at 10.5rem (was 14rem): at 1920px+ the old 224px cap made
        // "AB XPRESSION" wrap onto two lines and blew the hero up to 1600px.
        'hero': ['clamp(2.75rem, 12vw, 10.5rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        'hero-sm': ['clamp(3rem, 8vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.75rem, 4vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'heading': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.2' }],
        'subheading': ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.3' }],
        'body-lg': ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.6' }],
        'body': ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.7' }],
        'body-sm': ['clamp(0.875rem, 1vw, 1rem)', { lineHeight: '1.6' }],
        'caption': ['clamp(0.75rem, 0.9vw, 0.875rem)', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '40': '10rem',
        '50': '12.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-down': 'slideDown 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'reveal-text': 'revealText 1s ease-out forwards',
        'marquee': 'marquee 20s linear infinite',
        'marquee-reverse': 'marqueeReverse 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'shimmer-sweep': 'shimmerSweep 1.1s ease-in-out',
        'glitch-slice-a': 'glitchSliceA 0.42s steps(6, jump-none) 1',
        'glitch-slice-b': 'glitchSliceB 0.42s steps(6, jump-none) 1',
      },
      keyframes: {
        glitchSliceA: {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0' },
          '15%': { transform: 'translate(-4px, 1px)', opacity: '0.8' },
          '35%': { transform: 'translate(3px, -1px)', opacity: '0.6' },
          '55%': { transform: 'translate(-2px, 0)', opacity: '0.7' },
          '80%': { transform: 'translate(1px, 1px)', opacity: '0.3' },
        },
        glitchSliceB: {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0' },
          '15%': { transform: 'translate(4px, -1px)', opacity: '0.8' },
          '35%': { transform: 'translate(-3px, 1px)', opacity: '0.6' },
          '55%': { transform: 'translate(2px, 0)', opacity: '0.7' },
          '80%': { transform: 'translate(-1px, -1px)', opacity: '0.3' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        revealText: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-150%) skewX(-20deg)' },
          '100%': { transform: 'translateX(250%) skewX(-20deg)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-gradient': 'linear-gradient(135deg, #0A0A0A 0%, #1A0A2E 50%, #0A0A0A 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4A843 0%, #E8C56D 50%, #B89030 100%)',
        'purple-gradient': 'linear-gradient(135deg, #6B3FA0 0%, #8B5FC4 50%, #4A2D7A 100%)',
        'teal-gradient': 'linear-gradient(135deg, #00BFA6 0%, #33D9C1 50%, #009985 100%)',
      },
    },
  },
  plugins: [],
}
export default config