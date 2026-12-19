import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Base del sitio: "/" para un dominio propio (lo normal). Para probarlo en una subcarpeta,
  // define VITE_BASE_PATH en un archivo .env (ej.: VITE_BASE_PATH=/mi-repo/).
  const env = loadEnv(mode, '.', 'VITE_')

  return {
    base: env.VITE_BASE_PATH || '/',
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
  }
})
