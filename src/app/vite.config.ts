import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [vue()],
  build: {
    copyPublicDir: !isSsrBuild,
    // Keep route styles available for prerendered HTML before JavaScript runs.
    cssCodeSplit: false,
  },
  server: {
    proxy: { '/api': { target: 'http://127.0.0.1:7071', changeOrigin: false } },
  },
}))
