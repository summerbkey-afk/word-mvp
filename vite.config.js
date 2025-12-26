import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
  base: '/word-mvp/', // 仓库名，前后都要有斜杠
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '四季书屋背单词',
        short_name: '背单词',
        start_url: '/word-mvp/',
        scope: '/word-mvp/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1976d2',
        icons: [
          {
            src: '/word-mvp/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/word-mvp/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/word-mvp/apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        navigateFallback: '/word-mvp/index.html',
      },
      includeAssets: [
        'favicon.ico',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png'
      ]
    })
  ],
});