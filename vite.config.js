import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/Vehicle-Tracking-System/' : '/',
  build: { outDir: 'docs', assetsInlineLimit: 100000 },
}))
