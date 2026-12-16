import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  // GitHub Pages serves from /nasreen-portfolio-react/, Netlify serves from the root
  base: process.env.NETLIFY ? '/' : '/nasreen-portfolio-react/',
})
