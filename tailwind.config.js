/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // We can define custom names that map to our system colors
        bgPrimary: '#0b0f19',
        bgSecondary: '#131a26',
        bgTertiary: '#1b2535',
        textPrimary: '#f3f4f6',
        textSecondary: '#9ca3af',
        accentColor: '#8b5cf6',
        successColor: '#10b981',
        warningColor: '#f59e0b',
        dangerColor: '#ef4444',
        borderColor: '#243048',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'Courier New', 'Courier', 'monospace'],
      }
    },
  },
  plugins: [],
}
