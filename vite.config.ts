import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// 构建版本号：直接使用构建时间 UTC 时间（精确到毫秒）
// 同时生成 version.json、写入 index.html 的 meta，每次构建都会生成新版本号，供页面快速比对。
const BUILD_ID = new Date().toISOString()
const VERSION_BODY = JSON.stringify({ version: BUILD_ID })

/** 按“年级/学期 + 学科”拆分的学科数据入口，更新某一个学科时只影响该学科自己的文件 */
const SUBJECT_UNITS = [
  { key: 'g1s1/math', entry: 'g1s1-math' },
  { key: 'g1s1/physics', entry: 'g1s1-physics' },
  { key: 'g1s1/chemistry', entry: 'g1s1-chemistry' },
  { key: 'g1s1/biology', entry: 'g1s1-biology' },
  { key: 'g1s2/math', entry: 'g1s2-math' },
  { key: 'g1s2/physics', entry: 'g1s2-physics' },
  { key: 'g1s2/chemistry', entry: 'g1s2-chemistry' },
  { key: 'g1s2/biology', entry: 'g1s2-biology' },
  { key: 'g2s1/math', entry: 'g2s1-math' },
  { key: 'g2s1/physics', entry: 'g2s1-physics' },
  { key: 'g2s1/chemistry', entry: 'g2s1-chemistry' },
  { key: 'g2s1/biology', entry: 'g2s1-biology' },
  { key: 'g2s2/math', entry: 'g2s2-math' },
  { key: 'g2s2/physics', entry: 'g2s2-physics' },
  { key: 'g2s2/chemistry', entry: 'g2s2-chemistry' },
  { key: 'g2s2/biology', entry: 'g2s2-biology' },
  { key: 'g6s1/math', entry: 'g6s1-math' },
  { key: 'g6s2/math', entry: 'g6s2-math' },
  { key: 'g7s1/math', entry: 'g7s1-math' },
  { key: 'g7s1/biology', entry: 'g7s1-biology' },
  { key: 'g7s2/math', entry: 'g7s2-math' },
  { key: 'g7s2/biology', entry: 'g7s2-biology' },
  { key: 'g8s1/math', entry: 'g8s1-math' },
  { key: 'g8s1/physics', entry: 'g8s1-physics' },
  { key: 'g8s1/biology', entry: 'g8s1-biology' },
  { key: 'g8s2/math', entry: 'g8s2-math' },
  { key: 'g8s2/physics', entry: 'g8s2-physics' },
  { key: 'g8s2/biology', entry: 'g8s2-biology' },
  { key: 'g9s1/math', entry: 'g9s1-math' },
  { key: 'g9s2/math', entry: 'g9s2-math' },
  { key: 'g9s1/physics', entry: 'g9s1-physics' },
  { key: 'g9s1/chemistry', entry: 'g9s1-chemistry' },
  { key: 'g9s2/chemistry', entry: 'g9s2-chemistry' }
] as const

const UPDATE_MANIFEST_EXCLUDES = [
  /^version\.json$/,
  /^files\.json$/,
  /^subjects\.json$/,
  /^sw\.js$/,
  /^workbox-[^/]+\.js$/,
  /^audio\//
]

/** Vite 产物带内容哈希的文件名，文件名本身即版本，无需再计算 content hash 比较 */
const HASHED_ASSET_RE = /^assets\/.*-[A-Za-z0-9_-]{8}\.[^/]+$/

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

/**
 * 构建结束后写出 files.json：
 * - 带哈希的产物直接以 URL 作为版本，条目为 [url, gzipSize]；
 * - 少数稳定文件名（index.html / manifest.webmanifest / favicon.svg / 各 PNG 图标）附带 8 位内容校验码 [url, gzipSize, rev]；
 * 客户端只做 URL + rev 字符串比对，不计算哈希、不依赖构建时间戳。
 */
function writeFilesManifest(outDir: string) {
  if (!existsSync(outDir)) return
  const files = collectFiles(outDir)
    .sort()
    .map((url) => {
      const full = path.join(outDir, url)
      const buf = readFileSync(full)
      const gz = gzipSync(buf).length
      const gzipSize = Math.min(buf.length, gz)
      if (HASHED_ASSET_RE.test(url)) return [url, gzipSize] as [string, number]
      const rev = createHash('md5').update(buf).digest('hex').slice(0, 8)
      return [url, gzipSize, rev] as [string, number, string]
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
    // 版本号写入 index.html 的 meta，不进入 JS 包，避免每次构建时间变化导致主包及依赖它的懒加载 chunk 全部改名
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { name: 'app-version', content: BUILD_ID },
          injectTo: 'head-prepend'
        }
      ]
    },
    generateBundle(_options, bundle) {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: VERSION_BODY })

      const units: Record<string, { url: string; size: number; gzipSize: number }> = {}
      for (const unit of SUBJECT_UNITS) {
        const suffix = `/src/subject-entries/${unit.entry}.ts`
        const chunk = Object.values(bundle).find(
          (item) =>
            item.type === 'chunk' &&
            item.isEntry &&
            item.facadeModuleId?.replace(/\\/g, '/').endsWith(suffix)
        )
        if (!chunk || chunk.type !== 'chunk') continue
        const buf = Buffer.from(chunk.code, 'utf8')
        units[unit.key] = {
          url: chunk.fileName,
          size: buf.length,
          gzipSize: Math.min(buf.length, gzipSync(buf).length)
        }
      }
      this.emitFile({
        type: 'asset',
        fileName: 'subjects.json',
        source: JSON.stringify({ version: BUILD_ID, units })
      })
    },
    closeBundle() {
      writeFilesManifest(outDir)
    }
  }
}

const subjectInputs: Record<string, string> = {}
for (const unit of SUBJECT_UNITS) {
  subjectInputs[`subject-${unit.entry}`] = fileURLToPath(
    new URL(`./src/subject-entries/${unit.entry}.ts`, import.meta.url)
  )
}

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      // 学科数据入口需要保留 default 导出（Vite 应用构建默认不保留入口签名，会摇掉学科对象）
      preserveEntrySignatures: 'strict',
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        ...subjectInputs
      },
      output: {
        manualChunks(id) {
          // Vue SFC 编译注入的 export helper 也放进稳定 vendor，避免懒加载 chunk 依赖主入口
          if (id.includes('plugin-vue:export-helper')) return 'vue-vendor'
          // 被 MindMap 等懒加载组件与主入口共用的主题模块单独成块，避免主入口改名连带懒加载 chunk
          if (id.replace(/\\/g, '/').endsWith('/src/core/storage/theme.ts')) return 'core-theme'
          if (!id.includes('node_modules')) return undefined
          if (/node_modules[\\/](markmap|d3|internmap|delaunator|robust-predicates)/.test(id)) {
            // markmap 及其 d3 依赖放在单独的懒加载 vendor 中，避免进入首屏
            return 'markmap-vendor'
          }
          if (/node_modules[\\/](katex|marked)/.test(id)) return 'markdown-vendor'
          if (/node_modules[\\/](@vue|vue|vue-router)[\\/]/.test(id)) return 'vue-vendor'
          return undefined
        }
      }
    }
  },
  plugins: [
    vue(),
    versionFilePlugin(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      registerType: 'prompt',
      injectRegister: null,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'pwa-192x192.png', 'pwa-512x512.png', 'pwa-maskable-512x512.png'],
      manifest: {
        name: '自学成才',
        short_name: '自学',
        description: '跨年级多学科可视化学习资料',
        theme_color: '#0f172a',
        background_color: '#0b1220',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      injectManifest: {
        rollupFormat: 'iife',
        globPatterns: ['**/*.{js,css,html,json,ico,png,svg,woff2,woff,ttf,webmanifest}'],
        // version.json / files.json 不进入预缓存（由前端 no-store 获取）；
        // 音频按需在点击播放时下载并缓存（见 src/sw.ts）
        globIgnores: ['version.json', 'files.json', 'audio/**'],
        dontCacheBustURLsMatching: /-/
      }
    })
  ]
})
