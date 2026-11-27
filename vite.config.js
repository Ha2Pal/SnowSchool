import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { bookingApi } from './booking-api.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), bookingApi()],
  server: {
    watch: {
      ignored: ['**/.local-bookings/**', '**/work/**', '**/outputs/**'],
    },
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/.local-bookings/**',
        '**/work/**',
      ],
    },
  },
})
