import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Listen on all interfaces so localhost works over both IPv4 and IPv6
  server: { host: true },
  preview: { host: true },
})
