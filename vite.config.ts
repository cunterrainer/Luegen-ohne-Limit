import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

function normalizeBase(input: string | undefined): string {
  if (!input || input === '/' || input === './') return '/'
  const trimmed = input.trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE),
  plugins: [
    react(),
    tailwindcss(),
    ...(process.env.VITEST
      ? []
      : [
          VitePWA({
            registerType: 'prompt',
            includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
            manifest: {
              name: 'Lügen ohne Limit',
              short_name: 'Lügen',
              description: 'Begleiter für das Partyspiel Lügen ohne Limit. Eine Frage, ein Würfel, eine Herausforderung.',
              lang: 'de',
              dir: 'ltr',
              display: 'standalone',
              start_url: '.',
              scope: '.',
              background_color: '#F4F0E8',
              theme_color: '#202124',
              icons: [
                { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
                { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
                { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
              ],
            },
            workbox: {
              globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
              navigateFallback: 'index.html',
            },
          }),
        ]),
  ],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
