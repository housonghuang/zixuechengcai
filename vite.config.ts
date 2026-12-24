import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// 构建版本号：直接使用构建时间 UTC 时间（精确到毫秒）
// 同时生成 version.json 与页面内嵌值一致，每次构建都会生成新版本号，供页面快速比对。
const BUILD_ID = new Date().toISOString()
const VERSION_BODY = JSON.stringify({ version: BUILD_ID })

const UPDATE_MANIFEST_EXCLUDES = [
  /^version\.json$/,
  /^files\.json$/,
  /^sw\.js$/,
  /^workbox-[^/]+\.js$/,
  /^audio\//
]

function collectFiles(dir: string, root = dir, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collectFiles(full, root, out)
    } else if (entry.isFile()) {
      const rel = path.relative(root, full).split(path.sep).join('/')
      if (!UPDATE_MANIFEST_EXCLUDES.some((re) => re.test(rel))) out.push(rel)
    }
  }
  return out
}

/** 构建结束后写出 files.json：每个产物文件包含 hash、大小、gzip 大小和写出时间，音频不列入。 */
function writeFilesManifest(outDir: string) {
  if (!existsSync(outDir)) return
  const files = collectFiles(outDir)
    .sort()
    .map((url) => {
      const full = path.join(outDir, url)
      const buf = readFileSync(full)
      const hash = createHash('sha256').update(buf).digest('hex').slice(0, 16)
      const gz = gzipSync(buf).length
      return {
        url,
        hash,
        size: buf.length,
        gzipSize: Math.min(buf.length, gz),
        mtime: statSync(full).mtime.toISOString()
      }
    })
  writeFileSync(
    path.join(outDir, 'files.json'),
    JSON.stringify({ version: BUILD_ID, files }),
    'utf8'
  )
}

function versionFilePlugin(): Plugin {
  let outDir = path.resolve('dist')
  return {
    name: 'zixue-version-file',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqPath = (req.url || '').split('?')[0]
        if (reqPath === '/version.json') {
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
    },
    closeBundle() {
      writeFilesManifest(outDir)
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
        // version.json / files.json 不进入预缓存；音频按需在点击播放时下载并缓存
        globIgnores: ['version.json', 'files.json', 'audio/**'],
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
