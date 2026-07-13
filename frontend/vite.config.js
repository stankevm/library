import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API calls to the backend during local dev so the app can use
    // same-origin relative "/api" URLs (mirrors the nginx proxy in prod).
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
