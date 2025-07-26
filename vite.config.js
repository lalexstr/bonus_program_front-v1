import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,    // Удаляет все console.* вызовы
        drop_debugger: true,   // Удаляет все debugger statements
        pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.warn'], // Удаляет конкретные функции консоли
        passes: 2              // Количество проходов для лучшей оптимизации
      },
      format: {
        comments: false        // Удаляет все комментарии
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue']    // Выносит Vue в отдельный чанк для лучшего кеширования
        }
      }
    }
  },
  esbuild: {
    drop: ['console', 'debugger'] // Дополнительное удаление через esbuild
  }
})
 