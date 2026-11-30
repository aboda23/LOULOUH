import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' => the built site works from any folder / static host / even file://
export default defineConfig({
  base: './',
  plugins: [react()],
})
