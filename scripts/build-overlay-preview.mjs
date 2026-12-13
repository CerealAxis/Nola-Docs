import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const target = process.argv[2]
if (!target) throw new Error('Pass the output directory for the website overlay preview.')

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(root, 'media-src')
const renderer = resolve(root, 'desktop/src/renderer')

await build({
  configFile: false,
  root: source,
  base: './',
  publicDir: false,
  resolve: {
    alias: { '@': renderer, '@renderer': renderer },
    dedupe: ['react', 'react-dom'],
  },
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(target),
    emptyOutDir: false,
    rollupOptions: { input: resolve(source, 'overlay-preview.html') },
  },
})
