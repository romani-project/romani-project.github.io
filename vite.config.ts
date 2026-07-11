import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'


export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext', //browsers can handle the latest ES features
    rollupOptions: {
      input: resolve(__dirname, 'index.vite.html'),
    },
  }
})
