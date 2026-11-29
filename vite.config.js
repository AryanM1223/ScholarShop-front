import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const api = env.VITE_MAIN_BACKEND_URL || 'http://localhost:5000'
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/admin': api,
        '/auth/login': api,
        '/auth/signup': api,
        '/auth/google': api,
        '/auth/logout': api,
        '/api': api,
      },
    },
  }
})
