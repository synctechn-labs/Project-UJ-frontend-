/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          // Primary: Midnight Navy
          navy: {
            50:  '#eef2f8',
            100: '#d4dff0',
            200: '#a9c0e1',
            300: '#7d9fd2',
            400: '#527fc3',
            500: '#2d5faf',
            600: '#234d94',
            700: '#1e4080',
            800: '#19346b',
            900: '#1E293B', // hover
            950: '#0F172A', // PRIMARY — Midnight Navy
          },
          // Secondary: Luxury Gold
          gold: {
            50:  '#FAF6F0',
            100: '#f9edd4',
            200: '#f3d9a3',
            300: '#ecc06d',
            400: '#e4a83a',
            500: '#C5A880', // PRIMARY Gold
            600: '#A99260',
            700: '#8a6423',
            800: '#72511c',
            900: '#5e4317',
          },
          // Accent: Terracotta
          terra: {
            50:  '#FAF0ED',
            100: '#fae0d8',
            200: '#f5bfb0',
            300: '#ee9580',
            400: '#e57055',
            500: '#A75D45', // ACCENT — Terracotta
            600: '#a64d2e',
            700: '#8a3e23',
            800: '#72311b',
            900: '#5c2714',
          },
          // Background: Warm Ivory
          sand: {
            50:  '#F8FAFC', // Main background
            100: '#F1F5F9',
            200: '#EBE5D8',
            300: '#DDD4C0',
            400: '#CEC3A8',
          },
          // Legacy green kept for backward compatibility (mapped to navy)
          green: {
            50:  '#eef2f8',
            100: '#d4dff0',
            200: '#a9c0e1',
            300: '#7d9fd2',
            400: '#527fc3',
            500: '#2d5faf',
            600: '#234d94',
            700: '#1e4080',
            800: '#19346b',
            900: '#1E293B',
            950: '#0F172A', // Mapped to Navy for backward compat
          },
        }
      },
      boxShadow: {
        'premium': '0 8px 32px rgba(30, 58, 95, 0.12)',
        'gold': '0 4px 24px rgba(200, 155, 60, 0.2)',
        'card': '0 2px 16px rgba(0, 0, 0, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
