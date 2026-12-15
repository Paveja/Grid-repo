import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-preview',
  },
  preview: {
    allowedHosts: [`4173-${process.env.REVOLTE_PREVIEW_DOMAIN}`],
  },
  test: {
    environment: 'jsdom',
  },
})
