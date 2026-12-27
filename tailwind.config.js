// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
//   theme: {
//     extend: {
//       fontFamily: {
//         display: ['Syne', 'Sora', 'sans-serif'],
//         body: ['Sora', 'system-ui', 'sans-serif'],
//         mono: ['JetBrains Mono', 'monospace'],
//       },
//       colors: {
//         ink: '#000000',
//         paper: '#ffffff',
//         soft: '#d4d4d4',
//       },
//       animation: {
//         'fade-in-up': 'fadeInUp 0.8s ease-out both',
//         'marquee-slow': 'marquee 36s linear infinite',
//         shine: 'shine 5s linear infinite',
//         'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
//       },
//       keyframes: {
//         fadeInUp: {
//           '0%': { opacity: '0', transform: 'translateY(24px)' },
//           '100%': { opacity: '1', transform: 'translateY(0)' },
//         },
//         marquee: {
//           '0%': { transform: 'translateX(0)' },
//           '100%': { transform: 'translateX(-50%)' },
//         },
//         shine: {
//           '0%': { backgroundPosition: '200% center' },
//           '100%': { backgroundPosition: '-200% center' },
//         },
//         pulseGlow: {
//           '0%, 100%': { opacity: '0.5' },
//           '50%': { opacity: '1' },
//         },
//       },
//     },
//   },
//   plugins: [],
// };


/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#050308',
        surface: '#0D0A12',
        surfaceLight: '#14101B',
        line: '#1F1926',
        violetGlow: '#8B2CF5',
        violetBright: '#A855F7',
        paper: '#FFFFFF',
        muted: '#8E8A99',
        soft: '#B8B4C2',
      },
      boxShadow: {
        'violet-pill': '0 0 28px rgba(168, 85, 247, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.45)',
        'violet-soft': '0 0 40px rgba(139, 44, 245, 0.25)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out both',
        'marquee-slow': 'marquee 36s linear infinite',
        shine: 'shine 5s linear infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.95' },
        },
      },
    },
  },
  plugins: [],
};
