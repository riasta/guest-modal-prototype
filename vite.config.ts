import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  // Set base path for GitHub Pages deployment
  // For local development, this will be '/'
  // For production, it should be set to '/repo-name/' in GitHub Actions
  base: process.env.NODE_ENV === 'production' ? './' : '/',
  plugins: [vue()],
})
