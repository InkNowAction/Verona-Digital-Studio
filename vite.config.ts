import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: el sitio funciona en la raíz de un dominio (Railway), en una
  // subcarpeta (GitHub Pages) o dentro de cualquier carpeta, sin cambiar nada.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // Sin sourcemaps en producción: menos peso y sin exponer el código fuente.
    sourcemap: false,
    // Dos páginas estáticas: el sitio y la página de gracias (/gracias/), que así
    // funciona en cualquier hosting sin necesitar configuración del servidor.
    rollupOptions: {
      input: { index: 'index.html', gracias: 'gracias/index.html' },
    },
  },
})
