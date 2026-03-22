/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a',
        darker: '#020617',
        card: '#1e293b',
        primary: '#3b82f6',
        shift: '#2563eb',
        rest: '#10b981',
        absence: '#ef4444',
        vacation: '#f59e0b'
      }
    },
  },
  plugins: [],
}
