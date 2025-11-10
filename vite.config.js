import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/docusaurus-ci-exam/',
  build: {
    outDir: 'dist'
  },
  test: {
    globals: true,
    environment: 'jsdom'
  }
})

// Made by ElieTheeGeek