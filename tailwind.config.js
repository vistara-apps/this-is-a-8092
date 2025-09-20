/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 25%, 97%)',
        accent: 'hsl(160, 70%, 50%)',
        primary: 'hsl(210, 95%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(210, 25%, 15%)',
        textSecondary: 'hsl(210, 25%, 45%)',
        dark: {
          bg: 'hsl(220, 13%, 18%)',
          surface: 'hsl(220, 13%, 23%)',
          border: 'hsl(220, 13%, 33%)',
          textPrimary: 'hsl(210, 40%, 98%)',
          textSecondary: 'hsl(215, 20%, 65%)',
        }
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'modal': '0 12px 40px hsla(0, 0%, 0%, 0.16)',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.22,1,0.36,1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}