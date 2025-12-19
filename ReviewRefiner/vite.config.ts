import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  base: './', // CRITICAL: Ensures assets load correctly in the extension
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        background: resolve(__dirname, 'src/scripts/background.ts'),
        content: resolve(__dirname, 'src/scripts/content.ts'),
      },
      output: {
        entryFileNames: 'assets/[name].js',
      },
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})