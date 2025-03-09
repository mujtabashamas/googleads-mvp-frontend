/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        '9xl': '105rem', // Adjust the value as needed
      },
      colors: {

        purple: {
          50: '#eef2ff',    // Lightest shade
          100: '#dde6ff',
          200: '#baccff',
          300: '#96b2ff',
          400: '#7298f5',
          500: '#889de7',    // Base shade
          600: '#6374b7',
          700: '#4d5a8f',
          800: '#363f67',
          900: '#202640',    // Darkest shade
        },
        red: {
          50: '#ffe5e5',    // Lightest shade
          100: '#ffc9c9',
          200: '#ffa3a3',
          300: '#ff7e7e',
          400: '#ff6262',    // Base shade
          500: '#e74b4b',
          600: '#c93e3e',
          700: '#a33030',
          800: '#7e2323',
          900: '#5a1616',    // Darkest shade
        },
        gray: {
          50: '#f9f9f9',    // Lightest shade
          100: '#f2f2f2',
          200: '#e5e5e5',
          300: '#cccccc',
          400: '#999999',
          500: '#666666',    // Neutral gray
          600: '#4b4b4b',
          700: '#333333',
          800: '#1a1a1a',
          900: '#040404',     // Base shade
        },
        blue: {
          50: '#889de7',
          100: '#e0e0ff',
          200: '#bdbdff',
          300: '#9999ff',
          400: '#5252ff',
          500: '#1b1aff', // main brand color
          600: '#1817e6',
          700: '#1413bf',
          800: '#100f99',
          900: '#0c0b73',
        }
      },
      keyframes: {
        slide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        slide: 'slide 10s linear infinite', // Adjust duration as needed
      },
    },
  },
  plugins: [
    require("tailwind-scrollbar"), // Add this line
  ],
};
