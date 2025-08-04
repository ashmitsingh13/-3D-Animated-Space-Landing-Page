import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  theme: {
    extends: {
      keyframes: {
        rocket: {
          '0% , 100%': { transform: 'rotate(-2deg) translate(0px, 0px)' },
          "50%": { transform: 'rotate(2deg) translate(50px, 50px)' }
        }
      },
      animation: {
        rocket: 'rocket 3s linear infinite'
      }
    }
  }
})
