// Конфигурация Vite: подключаем плагин React (JSX и Fast Refresh)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
