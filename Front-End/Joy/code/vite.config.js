import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  base: '/b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab/',
  plugins: [react(),tailwindcss()],
})
