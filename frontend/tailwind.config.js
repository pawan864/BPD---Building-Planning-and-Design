/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bpd: {
          navy: '#102A56',
          'navy-dark': '#0B1D3A',
          'navy-light': '#1A3C78',
          blue: '#2563EB',
          'blue-hover': '#1D4ED8',
          'blue-light': '#EFF6FF',
          bg: '#F5F7FB',
          card: '#FFFFFF',
          green: '#16A34A',
          orange: '#F59E0B',
          red: '#DC2626',
          border: '#E2E8F0',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'bpd-sm': '0 1px 3px 0 rgba(16, 42, 86, 0.05)',
        'bpd-md': '0 4px 6px -1px rgba(16, 42, 86, 0.08), 0 2px 4px -2px rgba(16, 42, 86, 0.04)',
        'bpd-lg': '0 10px 15px -3px rgba(16, 42, 86, 0.08), 0 4px 6px -4px rgba(16, 42, 86, 0.03)',
        'bpd-xl': '0 20px 25px -5px rgba(16, 42, 86, 0.1), 0 8px 10px -6px rgba(16, 42, 86, 0.05)',
      },
    },
  },
  plugins: [],
};
