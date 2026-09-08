/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        // Light material palette — quiet whites with Apple/Samsung-like restraint
        ink: {
          DEFAULT: '#171717',   // primary text
          soft: '#51545C',      // supporting text
          muted: '#737780',     // labels and supporting details
          dim: '#9A9DA5',       // quiet metadata only
        },
        // Accent — restrained luminous blue
        accent: {
          DEFAULT: '#3B82F6',
          hover: '#60A5FA',
          glow: 'rgba(59, 130, 246, 0.15)',
        },
        // Light surface system — tonal differences, not stark white
        void: '#FFFFFF',         // primary canvas
        carbon: '#F7F7F8',       // soft section background
        slate: {
          850: '#ECEEF1',        // raised surface
          900: '#000000',        // selected-work surface only
        },
        line: {
          DEFAULT: '#DCDDE1',    // borders
          soft: '#ECEDEF',       // softer borders
          bright: '#C5C7CC',     // brighter borders for highlights
        },
        // Legacy aliases kept for compatibility
        paper: '#FFFFFF',
        offwhite: '#F7F7F8',
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        widest: '0.25em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        smooth2: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite',
        'float-slowest': 'float 16s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
