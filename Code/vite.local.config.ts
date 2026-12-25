import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Fast standalone preview. The full vite.config.ts remains available for Figma Make.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 8443,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 8443,
    strictPort: true,
  },
})
