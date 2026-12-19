import { describe, expect, it } from 'vitest'
import { APP_VERSION, formatVersionTime } from '../../src/core/version'

describe('version', () => {
  it('构建版本号是合法的 ISO 时间', () => {
    expect(Number.isNaN(new Date(APP_VERSION).getTime())).toBe(false)
    expect(APP_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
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
