import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/gemini': {
        target: 'https://frontline-3d-coins.pages.dev',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
