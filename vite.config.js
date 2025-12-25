import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/word-mvp/', // 仓库名，前后都要有斜杠
  plugins: [react()],
});