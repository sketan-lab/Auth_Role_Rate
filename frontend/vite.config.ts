import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: {
    proxy: {
      "/login": "http://localhost:3000",
      "/register": "http://localhost:3000",
      "/protected": "http://localhost:3000"
    }
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
})
