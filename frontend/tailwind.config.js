/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        card: '#151b2b',
        primary: '#6366f1',
        secondary: '#a855f7',
        accent: '#f43f5e',
        happy: '#10b981',
        sad: '#3b82f6',
        angry: '#ef4444',
        neutral: '#6b7280',
        fear: '#8b5cf6',
        surprise: '#f59e0b',
        disgust: '#84cc16'
      }
    },
  },
  plugins: [],
}
