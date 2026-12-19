import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// 构建版本号：直接使用构建时的 UTC 日期时间（精确到毫秒）。
// 构建产物 version.json 与前端内嵌值一致；每次构建都会生成新版本号，便于页面显示与快速比对。
const BUILD_ID = new Date().toISOString()
const VERSION_BODY = JSON.stringify({ version: BUILD_ID })

function versionFilePlugin(): Plugin {
  return {
    name: 'zixue-version-file',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url || '').split('?')[0]
        if (path === '/version.json') {
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(VERSION_BODY)
          return
        }
        next()
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: VERSION_BODY })
    }
  }
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(BUILD_ID)
  },
  plugins: [
    vue(),
    versionFilePlugin(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: null,
      includeAssets: ['icon.svg'],
      manifest: {
        name: '自学成才',
        short_name: '自学',
        description: '多学科可视化学习资料',
        theme_color: '#0f172a',
        background_color: '#0b1220',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
        ]
      },
      workbox: {
        globIgnores: ['version.json'],
        clientsClaim: true,
        runtimeCaching: [
          {
            urlPattern: /\/audio\/.*\.mp3$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'narration-audio',
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 180 }
            }
          }
        ]
      }
    })
  ]
})
