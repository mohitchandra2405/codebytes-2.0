import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/codebytes-2.0/',   // 👈 important
  plugins: [react()],
})
