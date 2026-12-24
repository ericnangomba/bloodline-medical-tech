import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 4175 },
  preview: { host: '127.0.0.1', port: 4175 },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        solutions: resolve(__dirname, 'solutions.html'),
        innovation: resolve(__dirname, 'innovation.html'),
        mobileHealthcare: resolve(__dirname, 'mobile-healthcare.html'),
        ourStory: resolve(__dirname, 'our-story.html'),
      },
    },
  },
})
