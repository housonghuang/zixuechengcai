import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  diffManifests,
  formatBytes,
  loadSavedManifest,
  parseManifest,
  saveManifest,
  type BuildFileEntry,
  type BuildManifest
} from '../../src/core/updateManifest'

const e1: BuildFileEntry = {
  url: 'index.html',
  hash: 'aaa',
  size: 1000,
  gzipSize: 800
}
const e2: BuildFileEntry = {
  url: 'assets/main.js',
  hash: 'bbb',
  size: 50000,
  gzipSize: 15000
}

describe('updateManifest', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('parseManifest 接受合法清单并规范化字段', () => {
    const parsed = parseManifest({ version: 'v2', files: [e1] })
    expect(parsed).toEqual({ version: 'v2', files: [e1] })
  })

  it('parseManifest 拒绝非法结构或条目', () => {
    expect(parseManifest(null)).toBeNull()
    expect(parseManifest('x')).toBeNull()
    expect(parseManifest({ files: [] })).toBeNull()
    expect(parseManifest({ version: '', files: [] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: {} })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [null] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ ...e1, url: '' }] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ ...e1, hash: '' }] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ ...e1, size: -1 }] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ ...e1, gzipSize: 'x' }] })).toBeNull()
  })

  it('parseManifest 忽略条目中的多余字段（如旧清单的 mtime）', () => {
    const parsed = parseManifest({
      version: 'v2',
      files: [{ ...e1, mtime: '2026-12-24T00:00:00.000Z' }]
    })
    expect(parsed).toEqual({ version: 'v2', files: [e1] })
  })

  it('diffManifests 只把新增或 hash 变化的文件计入待更新', () => {
    const next: BuildFileEntry[] = [
      { ...e1, hash: 'aaa-new' },
      e2,
      { url: 'assets/new.js', hash: 'ccc', size: 100, gzipSize: 60 }
    ]
    const prev: BuildManifest = { version: 'v1', files: [e1, { ...e2, hash: 'old' }, { ...e2, url: 'assets/gone.js' }] }
    const diff = diffManifests(prev, next)
    expect(diff.changed.map((f) => f.url)).toEqual(['index.html', 'assets/main.js', 'assets/new.js'])
    expect(diff.count).toBe(3)
    expect(diff.bytes).toBe(800 + 15000 + 60)
    expect(diff.removed).toEqual(['assets/gone.js'])
  })

  it('diffManifests 支持未缓存清单、数组输入和零变更', () => {
    expect(diffManifests(null, [e1]).count).toBe(1)
    expect(diffManifests(undefined, [e1]).count).toBe(1)
    expect(diffManifests([e1], [e1])).toEqual({ changed: [], count: 0, bytes: 0, removed: [] })
    expect(diffManifests([], [e1]).count).toBe(1)
  })

  it('formatBytes 覆盖 B / KB / MB 与异常值', () => {
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(-5)).toBe('0 B')
    expect(formatBytes(Number.NaN)).toBe('0 B')
    expect(formatBytes(512)).toBe('512 B')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(200 * 1024)).toBe('200 KB')
    expect(formatBytes(3 * 1024 * 1024)).toBe('3.00 MB')
  })

  it('保存与读取本地清单', () => {
    expect(loadSavedManifest()).toBeNull()
    const manifest: BuildManifest = { version: 'v1', files: [e1] }
    saveManifest(manifest)
    expect(loadSavedManifest()).toEqual(manifest)
  })

  it('本地清单损坏或 localStorage 不可用时安全降级', () => {
    localStorage.setItem('zixue:v1:files', '{bad')
    expect(loadSavedManifest()).toBeNull()
    localStorage.setItem('zixue:v1:files', JSON.stringify({ version: 'v1', files: [{ url: 'x' }] }))
    expect(loadSavedManifest()).toBeNull()
    localStorage.removeItem('zixue:v1:files')
    expect(() => saveManifest({ version: 'v1', files: [] })).not.toThrow()
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => saveManifest({ version: 'v1', files: [] })).not.toThrow()
  })
})
