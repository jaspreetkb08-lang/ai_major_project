/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4169E1',
        lavender: '#E9E5FF',
        surface: '#F8F9FC',
        limeAccent: '#C8F169',
        navy: '#17233D',
        mutedText: '#778197',
        borderSubtle: '#E6E9F0',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(23, 35, 61, 0.05), 0 1px 2px -1px rgba(23, 35, 61, 0.03)',
        elevated: '0 10px 25px -5px rgba(23, 35, 61, 0.07), 0 4px 10px -3px rgba(65, 105, 225, 0.06)',
      },
    },
  },
  plugins: [],
};
