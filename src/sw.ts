/**
 * 轻量 Service Worker：
 * - 预缓存清单由 vite-plugin-pwa 注入到 self.__WB_MANIFEST；
 * - 安装时一次性读取缓存键集合，只在内存中对比 URL / revision，单次批量检查，
 *   不再逐条 cacheMatch；只并行下载缺失/变更的文件；
 * - 沿用 Workbox 的预缓存缓存名与缓存键格式，升级时可复用旧缓存；音频单独运行时缓存。
 */
interface PrecacheEntry {
  url: string
  revision: string | null
}

declare global {
  interface Window {
    __WB_MANIFEST?: PrecacheEntry[]
  }
}

interface ServiceWorkerLike {
  registration: { scope: string }
  addEventListener: (type: string, listener: (event: any) => void) => void
  skipWaiting: () => Promise<void>
  clients: { claim: () => Promise<void> }
}

export {}

const sw = self as unknown as ServiceWorkerLike
const scope = sw.registration.scope
const scopeOrigin = new URL(scope).origin

// 与 Workbox 默认预缓存缓存名保持一致（workbox-precache-v2-<scope>），升级后可复用已缓存文件
const PRECACHE_CACHE = `workbox-precache-v2-${scope}`
const AUDIO_CACHE = 'narration-audio'
const AUDIO_MAX_ENTRIES = 80
const AUDIO_MAX_AGE_MS = 60 * 60 * 24 * 180 * 1000
const FETCH_CONCURRENCY = 6

function resolveUrl(url: string): string {
  return new URL(url, scope).href
}

function cacheKeyFor(entry: PrecacheEntry): string {
  const absolute = resolveUrl(entry.url)
  if (!entry.revision) return absolute
  return `${absolute}?__WB_REVISION__=${encodeURIComponent(entry.revision)}`
}

// 预缓存清单去重（构建插件可能把 favicon.svg / manifest.webmanifest 同时通过 glob 和 includeAssets 注入）
const seenKeys = new Set<string>()
const rawManifest: PrecacheEntry[] = self.__WB_MANIFEST ?? []
const manifest = rawManifest.filter((entry) => {
  if (!entry || !entry.url || entry.url.startsWith('audio/')) return false
  const key = cacheKeyFor(entry)
  if (seenKeys.has(key)) return false
  seenKeys.add(key)
  return true
})

const urlToCacheKey = new Map<string, string>()
for (const entry of manifest) {
  urlToCacheKey.set(resolveUrl(entry.url), cacheKeyFor(entry))
}
const indexKey = urlToCacheKey.get(resolveUrl('index.html')) ?? ''

async function precacheMissing(): Promise<void> {
  const cache = await caches.open(PRECACHE_CACHE)
  const cached = new Set((await cache.keys()).map((request) => request.url))
  const missing = manifest.filter((entry) => !cached.has(cacheKeyFor(entry)))
  if (!missing.length) return

  let cursor = 0
  const worker = async () => {
    while (cursor < missing.length) {
      const entry = missing[cursor++]
      const response = await fetch(resolveUrl(entry.url), {
        cache: entry.revision ? 'reload' : 'default'
      })
      if (!response.ok) {
        throw new Error(`预缓存失败：${entry.url}（HTTP ${response.status}）`)
      }
      await cache.put(cacheKeyFor(entry), response)
    }
  }
  const workers = Array.from(
    { length: Math.min(FETCH_CONCURRENCY, missing.length) },
    () => worker()
  )
  await Promise.all(workers)
}

async function activateCleanup(): Promise<void> {
  const cache = await caches.open(PRECACHE_CACHE)
  const expected = new Set(manifest.map((entry) => cacheKeyFor(entry)))
  const existing = await cache.keys()
  await Promise.all(
    existing.filter((request) => !expected.has(request.url)).map((request) => cache.delete(request))
  )
  await sw.clients.claim()
}

async function handleNavigate(request: Request): Promise<Response> {
  if (indexKey) {
    const cache = await caches.open(PRECACHE_CACHE)
    const cached = await cache.match(indexKey)
    if (cached) return cached
  }
  try {
    return await fetch(request)
  } catch {
    return new Response('当前无网络，且尚未缓存页面', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    })
  }
}

async function handlePrecache(request: Request, cacheKey: string): Promise<Response> {
  const cache = await caches.open(PRECACHE_CACHE)
  const cached = await cache.match(cacheKey)
  if (cached) return cached
  return fetch(request)
}

async function handleAudio(request: Request): Promise<Response> {
  const cache = await caches.open(AUDIO_CACHE)
  const cached = await cache.match(request)
  if (cached) {
    const dateHeader = cached.headers.get('date')
    const age = dateHeader ? Date.now() - Date.parse(dateHeader) : 0
    if (!dateHeader || age <= AUDIO_MAX_AGE_MS) return cached
    await cache.delete(request)
  }
  const response = await fetch(request)
  if (response.ok) {
    await cache.put(request, response.clone())
    const keys = await cache.keys()
    for (let i = 0; i < keys.length - AUDIO_MAX_ENTRIES; i++) {
      await cache.delete(keys[i])
    }
  }
  return response
}

sw.addEventListener('install', (event: any) => {
  event.waitUntil(precacheMissing())
})

sw.addEventListener('activate', (event: any) => {
  event.waitUntil(activateCleanup())
})

sw.addEventListener('message', (event: any) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    void sw.skipWaiting()
  }
})

sw.addEventListener('fetch', (event: any) => {
  const request: Request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== scopeOrigin) return

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigate(request))
    return
  }
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(handleAudio(request))
    return
  }
  const cacheKey = urlToCacheKey.get(url.href)
  if (cacheKey) {
    event.respondWith(handlePrecache(request, cacheKey))
  }
})
