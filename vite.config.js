import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: './', // relative paths, so it works on GitHub Pages (/portfolio/) and at a domain root
  plugins: [react()],
})
