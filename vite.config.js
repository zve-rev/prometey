import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sri from 'vite-plugin-sri4' // Импортируем плагин

export default defineConfig({
  plugins: [
    react(),
    sri({ hashAlgorithm: 'sha384' }) // Добавляем плагин, по умолчанию sha384
  ],
  base: '/', // абсолютные пути — критично для BrowserRouter и вложенных маршрутов (/send, /read)
  server: {
    proxy: {
      '/ipfs-api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ipfs-api/, '')
      }
    }
  },
  preview: {                        // ← добавьте это
    proxy: {
      '/ipfs-api': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ipfs-api/, '')
      }
    }
  }
})