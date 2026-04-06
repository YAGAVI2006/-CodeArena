import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    global: 'window',
  },
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
        '/api/leaderboard': {
            target: 'http://localhost:8080',
            changeOrigin: true,
            secure: false
        },
        '/api': {
            target: 'http://localhost:5000',
            changeOrigin: true,
            secure: false
        }
    }
  }
})
