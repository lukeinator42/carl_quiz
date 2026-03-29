import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Change 'amat-basic-quiz' to your GitHub repo name if different
  base: '/carl_quiz/',
})
