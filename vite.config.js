import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // абсолютные пути — критично для BrowserRouter и вложенных маршрутов (/send, /read)
  server: {
    proxy: {
      '/ipfs-api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ipfs-api/, '')
      }
    }
  }
})