/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#E63946',
        'primary-dark': '#D62828',
        secondary: '#457B9D',
        background: '#F8F9FA',
        'background-dark': '#121212',
        surface: '#FFFFFF',
        'surface-dark': '#1E1E1E',
        text: '#1D3557',
        'text-light': '#6C757D',
        'text-dark': '#F1FAEE',
        error: '#E63946',
        success: '#2A9D8F',
        warning: '#E9C46A',
        border: '#E0E0E0',
        'border-dark': '#333333',
      },
      fontFamily: {
        sans: ['Poppins_400Regular'],
        medium: ['Poppins_500Medium'],
        semibold: ['Poppins_600SemiBold'],
        bold: ['Poppins_700Bold'],
      }
    },
  },
  plugins: [],
}
