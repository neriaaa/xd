import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/xd/', // ВАЖНО: здесь должно быть точное имя твоего репозитория в слешах!
})