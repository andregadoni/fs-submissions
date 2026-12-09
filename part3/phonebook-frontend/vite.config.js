import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // in development the frontend runs on port 5173 and the backend on 3001,
    // so requests to /api are forwarded to the phonebook backend
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
