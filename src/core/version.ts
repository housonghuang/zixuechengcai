/**
 * 当前页面构建版本号（构建时间 ISO 字符串，UTC），与线上 version.json 一致。
 * 版本号由构建插件写入 index.html 的 <meta name="app-version">，不进入 JS 包。
 */
export function readAppVersion(doc: Document = document): string {
  const meta = doc.querySelector('meta[name="app-version"]')
  return meta?.getAttribute('content')?.trim() ?? ''
}

export const APP_VERSION = readAppVersion()

/** 把构建时间格式化为本机时区的「YYYY-MM-DD HH:mm」；timeZone 可指定时区（便于测试）。 */
export function formatVersionTime(version: string, timeZone?: string): string {
  const date = new Date(version)
  if (Number.isNaN(date.getTime())) return version
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date)
  const map: Record<string, string> = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  return `${map.year}-${map.month}-${map.day} ${map.hour}:${map.minute}`
}

/** 页面上展示的当前版本，例如「2026-12-19 18:45」。 */
export const APP_VERSION_TEXT = formatVersionTime(APP_VERSION)
