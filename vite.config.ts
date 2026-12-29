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
    // Año de la compilación, para el pie de página (ver src/components/ui/CurrentYear.tsx).
    define: { __BUILD_YEAR__: new Date().getFullYear() },
    plugins: [react(), tailwindcss()],
    build: {
      // Sin sourcemaps en producción: menos peso y sin exponer el código fuente.
      sourcemap: false,
      // Páginas estáticas, cada una en su carpeta (inicio, gracias y las legales):
      // así funcionan en cualquier hosting sin configurar el servidor.
      rollupOptions: {
        input: {
          index: 'index.html',
          gracias: 'gracias/index.html',
          privacidad: 'privacidad/index.html',
          cookies: 'cookies/index.html',
          accesibilidad: 'accesibilidad/index.html',
          sms: 'sms/index.html',
        },
      },
    },
  }
})
