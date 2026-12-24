/**
 * 构建文件清单（dist/files.json）的读取、校验与差异比较。
 *
 * 每个条目包含相对路径 url、内容 hash、原始大小 size、gzip 估算大小 gzipSize
 * 以及构建写出时间 mtime。更新时把远端清单与本地缓存清单逐项对比，只把
 * hash 发生变化的文件计入待下载列表；音频（audio/**）不在清单中，首次点击
 * 播放时才由 Service Worker 的 runtimeCaching 下载并缓存。
 */
export interface BuildFileEntry {
  url: string
  hash: string
  size: number
  gzipSize: number
  mtime: string
}

export interface BuildManifest {
  version: string
  files: BuildFileEntry[]
}

export interface ManifestDiff {
  changed: BuildFileEntry[]
  count: number
  /** 变更文件的 gzip 大小之和（字节），用于提示预计下载量 */
  bytes: number
  removed: string[]
}

const MANIFEST_KEY = 'zixue:v1:files'

function validSize(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0
}

function parseEntry(raw: unknown): BuildFileEntry | null {
  if (!raw || typeof raw !== 'object') return null
  const e = raw as Record<string, unknown>
  if (typeof e.url !== 'string' || !e.url) return null
  if (typeof e.hash !== 'string' || !e.hash) return null
  if (!validSize(e.size) || !validSize(e.gzipSize)) return null
  if (typeof e.mtime !== 'string' || !e.mtime) return null
  return {
    url: e.url,
    hash: e.hash,
    size: e.size,
    gzipSize: e.gzipSize,
    mtime: e.mtime
  }
}

/** 校验并规范化 files.json 内容；格式不合法时返回 null。 */
export function parseManifest(data: unknown): BuildManifest | null {
  if (!data || typeof data !== 'object') return null
  const obj = data as Record<string, unknown>
  if (typeof obj.version !== 'string' || !obj.version) return null
  if (!Array.isArray(obj.files)) return null
  const files: BuildFileEntry[] = []
  for (const raw of obj.files) {
    const entry = parseEntry(raw)
    if (!entry) return null
    files.push(entry)
  }
  return { version: obj.version, files }
}

/**
 * 比较本地清单与远端清单：同 url 且同 hash 的文件跳过；
 * 新文件或 hash 变化才进入 changed，远端已删除的文件记入 removed。
 */
export function diffManifests(
  previous: BuildManifest | BuildFileEntry[] | null | undefined,
  next: BuildFileEntry[]
): ManifestDiff {
  const oldList = Array.isArray(previous) ? previous : previous?.files ?? []
  const oldMap = new Map(oldList.map((f) => [f.url, f]))
  const changed: BuildFileEntry[] = []
  for (const file of next) {
    const old = oldMap.get(file.url)
    if (!old || old.hash !== file.hash) changed.push(file)
  }
  const nextUrls = new Set(next.map((f) => f.url))
  const removed = oldList.filter((f) => !nextUrls.has(f.url)).map((f) => f.url)
  const bytes = changed.reduce((sum, f) => sum + f.gzipSize, 0)
  return { changed, count: changed.length, bytes, removed }
}

/** 把字节数格式化为便于提示的「B / KB / MB」。 */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  if (bytes < 1024) return `${Math.round(bytes)} B`
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

/** 读取上次成功加载版本对应的文件清单（保存失败或损坏时返回 null）。 */
export function loadSavedManifest(): BuildManifest | null {
  try {
    const raw = localStorage.getItem(MANIFEST_KEY)
    if (!raw) return null
    return parseManifest(JSON.parse(raw))
  } catch {
    return null
  }
}

/** 保存当前页面加载版本的文件清单。 */
export function saveManifest(manifest: BuildManifest): void {
  try {
    localStorage.setItem(MANIFEST_KEY, JSON.stringify(manifest))
  } catch {
    /* ignore */
  }
}
