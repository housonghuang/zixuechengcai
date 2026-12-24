import { afterEach, describe, expect, it, vi } from 'vitest'
import { formatVersionTime, readAppVersion } from '../../src/core/version'

function addVersionMeta(content: string) {
  const meta = document.createElement('meta')
  meta.name = 'app-version'
  meta.content = content
  document.head.appendChild(meta)
}

describe('version', () => {
  afterEach(() => {
    document.head.innerHTML = ''
    vi.resetModules()
  })

  it('从 meta 读取构建版本号', () => {
    addVersionMeta('2026-12-24T09:24:47.519Z')
    expect(readAppVersion()).toBe('2026-12-24T09:24:47.519Z')
  })

  it('缺少 meta 时返回空字符串', () => {
    expect(readAppVersion()).toBe('')
  })

  it('模块加载时读取版本号并导出 APP_VERSION 与 APP_VERSION_TEXT', async () => {
    addVersionMeta('2026-12-19T10:45:12.345Z')
    vi.resetModules()
    const mod = await import('../../src/core/version')
    expect(mod.APP_VERSION).toBe('2026-12-19T10:45:12.345Z')
    expect(mod.APP_VERSION_TEXT).toBe(formatVersionTime('2026-12-19T10:45:12.345Z'))
  })

  it('按指定时区格式化为日期和时间', () => {
    expect(formatVersionTime('2026-12-19T10:45:12.345Z', 'Asia/Shanghai')).toBe(
      '2026-12-19 18:45'
    )
    expect(formatVersionTime('2026-12-19T23:05:00.000Z', 'UTC')).toBe('2026-12-19 23:05')
    expect(formatVersionTime('2026-12-31T16:30:00.000Z', 'Asia/Shanghai')).toBe(
      '2027-01-01 00:30'
    )
  })

  it('非法版本号原样返回', () => {
    expect(formatVersionTime('not-a-date')).toBe('not-a-date')
  })
})
