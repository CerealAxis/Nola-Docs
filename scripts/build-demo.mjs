import { build } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'artifacts/website-demo')
await build({
  configFile: false,
  root: resolve(root, 'media-src'),
  base: './',
  publicDir: resolve(root, 'desktop/src/renderer/public'),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(root, 'desktop/src/renderer'),
      '@renderer': resolve(root, 'desktop/src/renderer'),
      react: resolve(root, 'node_modules/react'),
      'react-dom': resolve(root, 'node_modules/react-dom'),
    },
  },
  build: {
    outDir, emptyOutDir: true,
    rollupOptions: { input: resolve(root, 'media-src/index.html') },
  },
})
