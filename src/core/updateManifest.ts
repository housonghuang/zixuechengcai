/**
 * 更新清单（dist/files.json、dist/subjects.json）的读取、校验与差异比较。
 *
 * files.json 采用轻量条目：
 * - Vite 产物本身带内容哈希文件名，直接以 URL 作为版本，条目为 [url, gzipSize]；
 * - 少数稳定文件名（index.html / manifest.webmanifest / favicon.svg / 各 PNG 图标）附带 8 位校验码 rev，
 *   条目为 [url, gzipSize, rev]。
 * 更新比较只做 URL / rev 字符串比对，不在浏览器端计算任何哈希或读取时间戳。
 *
 * subjects.json 只列出 8 个“年级/学期 + 学科”数据模块的产物 URL，前端按需动态加载。
 */
export interface BuildFileEntry {
  url: string
  gzipSize: number
  rev?: string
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

export interface SubjectUnitEntry {
  url: string
  size: number
  gzipSize: number
}

export interface SubjectManifest {
  version: string
  units: Record<string, SubjectUnitEntry>
}

const MANIFEST_KEY = 'zixue:v1:files'
const SUBJECTS_KEY = 'zixue:v1:subjects'

function validSize(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0
}

function parseEntry(raw: unknown): BuildFileEntry | null {
  let url: unknown
  let gzipSize: unknown
  let rev: unknown
  if (Array.isArray(raw)) {
    url = raw[0]
    gzipSize = raw[1]
    rev = raw[2]
  } else if (raw && typeof raw === 'object') {
    const e = raw as Record<string, unknown>
    url = e.url
    gzipSize = e.gzipSize
    rev = e.rev
  } else {
    return null
  }
  if (typeof url !== 'string' || !url) return null
  if (!validSize(gzipSize)) return null
  if (rev !== undefined && (typeof rev !== 'string' || !rev)) return null
  const entry: BuildFileEntry = { url, gzipSize }
  if (typeof rev === 'string') entry.rev = rev
  return entry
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
 * 比较本地清单与远端清单：
 * 新 URL 或稳定文件 rev 变化才进入 changed，远端已删除的文件记入 removed。
 * 带哈希的产物 URL 不变即内容不变，无需计算或比较内容哈希。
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
    if (!old || (old.rev ?? '') !== (file.rev ?? '')) changed.push(file)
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

function parseUnit(raw: unknown): SubjectUnitEntry | null {
  if (!raw || typeof raw !== 'object') return null
  const e = raw as Record<string, unknown>
  if (typeof e.url !== 'string' || !e.url) return null
  if (!validSize(e.size) || !validSize(e.gzipSize)) return null
  return { url: e.url, size: e.size, gzipSize: e.gzipSize }
}

/** 校验并规范化 subjects.json 内容；格式不合法时返回 null。 */
export function parseSubjectManifest(data: unknown): SubjectManifest | null {
  if (!data || typeof data !== 'object') return null
  const obj = data as Record<string, unknown>
  if (typeof obj.version !== 'string' || !obj.version) return null
  if (!obj.units || typeof obj.units !== 'object' || Array.isArray(obj.units)) return null
  const units: Record<string, SubjectUnitEntry> = {}
  for (const [key, raw] of Object.entries(obj.units as Record<string, unknown>)) {
    const unit = parseUnit(raw)
    if (!unit) return null
    units[key] = unit
  }
  return { version: obj.version, units }
}

export function loadSavedSubjectManifest(): SubjectManifest | null {
  try {
    const raw = localStorage.getItem(SUBJECTS_KEY)
    if (!raw) return null
    return parseSubjectManifest(JSON.parse(raw))
  } catch {
    return null
  }
}

export function saveSubjectManifest(manifest: SubjectManifest): void {
  try {
    localStorage.setItem(SUBJECTS_KEY, JSON.stringify(manifest))
  } catch {
    /* ignore */
  }
}
