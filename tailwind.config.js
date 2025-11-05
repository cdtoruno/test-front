/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['InterVariable', 'Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        primary: {
          50:'#EEF2FF',100:'#E0E7FF',200:'#C7D2FE',300:'#A5B4FC',400:'#818CF8',
          500:'#4F46E5',600:'#3730A3',700:'#1E2A44',800:'#172036',900:'#0E1525',
        },
        neutral: {
          50:'#F8FAFC',100:'#F1F5F9',200:'#E2E8F0',300:'#CBD5E1',400:'#94A3B8',
          500:'#64748B',600:'#475569',700:'#334155',800:'#1F2937',900:'#0F172A',
        },
        success: { DEFAULT:'#059669' },
        warning: { DEFAULT:'#D97706' },
        danger:  { DEFAULT:'#DC2626' },
      },
      boxShadow: { card: '0 8px 30px rgba(2,6,23,0.08)' },
      borderRadius: { xl2: '1rem' },
      container: { center: true, padding: '1rem' },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
