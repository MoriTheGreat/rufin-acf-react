import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001, // Ganti dengan port yang Anda inginkan (misal: 3000)
    strictPort: true, // Pastikan port ini digunakan secara kaku
  }
})
