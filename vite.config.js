import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Root URL (e.g. username.github.io). Use base: '/repo-name/' only for project URLs.
  base: '/',

  plugins: [
    tailwindcss(),
    react()
  ],
})
