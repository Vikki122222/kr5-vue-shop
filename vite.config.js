// Подключаем инструменты Node.js для формирования абсолютного пути к папке src.
import { fileURLToPath, URL } from 'node:url'

// defineConfig помогает настроить Vite с подсказками редактора.
import { defineConfig } from 'vite'

// Плагины обеспечивают поддержку Vue Single File Components и Vue DevTools.
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools()
  ],
  resolve: {
    alias: {
      // Теперь вместо длинного относительного пути можно использовать @/...
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
