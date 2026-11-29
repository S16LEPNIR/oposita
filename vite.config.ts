import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
// @ts-expect-error módulo JS sin tipos
import { vozNeural } from './scripts/servidor_voz.mjs';

// App personal de estudio. Sin backend. Funciona sin conexión (PWA) una vez cargada.
// Versión publicada en GitHub Pages: BASE=/oposita/pc/ (o /movil/), VITE_ONLINE=1 y VITE_VARIANTE=pc|movil.
const MOVIL = process.env.VITE_VARIANTE === 'movil';
const BASE = process.env.BASE || '/';

export default defineConfig({
  base: BASE,
  server: { port: 5173, strictPort: false },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
  plugins: [
    vozNeural(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icono.svg', 'favicon.png', 'apple-touch-icon.png'],
      manifest: {
        name: MOVIL ? 'Oposita móvil · Repaso de oposiciones' : 'Oposita · Repaso de oposiciones',
        short_name: MOVIL ? 'Oposita móvil' : 'Oposita',
        id: BASE,
        start_url: BASE,
        scope: BASE,
        description: 'Repaso personal de oposiciones de la AGE',
        lang: 'es-ES',
        theme_color: '#8B7CF6',
        background_color: '#F3F1FA',
        display: 'standalone',
        orientation: MOVIL ? 'portrait' : 'any',
        icons: [
          { src: 'iconos/icono-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'iconos/icono-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'iconos/icono-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,mp3,json}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
    }),
  ],
});
