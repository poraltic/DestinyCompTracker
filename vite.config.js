import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Served from https://poraltic.github.io/DestinyCompTracker/
  base: '/DestinyCompTracker/',
  plugins: [react()],
  server: {
    port: 8080
  }
})
