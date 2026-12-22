import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from /My_protofilo_Rahma_mohamed/, while Vercel (and npm run dev)
// serve it from the domain root. Vercel sets the VERCEL variable during its build.
const onVercel = !!process.env.VERCEL
export default defineConfig(({ mode }) => ({
  base: mode === 'production' && !onVercel ? '/My_protofilo_Rahma_mohamed/' : '/',
  plugins: [react()],
}))
