import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createVendorAliasPlugin } from './viteVendorPlugin'

export default defineConfig({
  base: './',
  plugins: [
    createVendorAliasPlugin({
      boarduiDir: resolve('vendor/boardui'),
      beautifulUiDir: resolve('vendor/beautiful-ui'),
      appSrcDir: resolve('src'),
      shimsDir: resolve('src/shims')
    }),
    tailwindcss(),
    react()
  ]
})
