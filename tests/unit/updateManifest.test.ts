import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  diffManifests,
  formatBytes,
  loadSavedManifest,
  loadSavedSubjectManifest,
  parseManifest,
  parseSubjectManifest,
  saveManifest,
  saveSubjectManifest,
  type BuildFileEntry,
  type BuildManifest,
  type SubjectManifest
} from '../../src/core/updateManifest'

const e1: BuildFileEntry = {
  url: 'index.html',
  gzipSize: 800,
  rev: 'abcd1234'
}
const e2: BuildFileEntry = {
  url: 'assets/main-ABCD1234.js',
  gzipSize: 15000
}

const subjectManifest: SubjectManifest = {
  version: 'v2',
  units: {
    'g1s1/math': { url: 'assets/subject-g1s1-math-ABCD1234.js', size: 1000, gzipSize: 400 }
  }
}

describe('updateManifest', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('parseManifest 接受紧凑数组与对象格式并规范化字段', () => {
    expect(parseManifest({ version: 'v2', files: [e1] })).toEqual({ version: 'v2', files: [e1] })
    expect(
      parseManifest({
        version: 'v2',
        files: [
          ['index.html', 800, 'abcd1234'],
          ['assets/main-ABCD1234.js', 15000]
        ]
      })
    ).toEqual({ version: 'v2', files: [e1, e2] })
    expect(
      parseManifest({
        version: 'v2',
        files: [{ url: 'index.html', gzipSize: 800, hash: 'ignored', mtime: 'ignored' }]
      })
    ).toEqual({ version: 'v2', files: [{ url: 'index.html', gzipSize: 800 }] })
  })

  it('parseManifest 拒绝非法结构或条目', () => {
    expect(parseManifest(null)).toBeNull()
    expect(parseManifest('x')).toBeNull()
    expect(parseManifest({ files: [] })).toBeNull()
    expect(parseManifest({ version: '', files: [] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: {} })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [null] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [[]] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ url: '', gzipSize: 1 }] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ url: 'x', gzipSize: -1 }] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ url: 'x', gzipSize: '1' }] })).toBeNull()
    expect(parseManifest({ version: 'v2', files: [{ url: 'x', gzipSize: 1, rev: '' }] })).toBeNull()
  })

  it('diffManifests 按 URL 与稳定文件 rev 判断变更，无需计算内容哈希', () => {
    const next: BuildFileEntry[] = [
      { ...e1, rev: 'new-rev' },
      e2,
      { url: 'assets/new-ABCD1234.js', gzipSize: 60 }
    ]
    const prev: BuildManifest = {
      version: 'v1',
      files: [
        e1,
        { ...e2, gzipSize: 999 },
        { url: 'assets/gone-ABCD1234.js', gzipSize: 10 }
      ]
    }
    const diff = diffManifests(prev, next)
    expect(diff.changed.map((f) => f.url)).toEqual(['index.html', 'assets/new-ABCD1234.js'])
    expect(diff.count).toBe(2)
    expect(diff.bytes).toBe(800 + 60)
    expect(diff.removed).toEqual(['assets/gone-ABCD1234.js'])
  })

  it('diffManifests 对同 URL 的哈希资源直接视为未变化，支持未缓存/数组/零变更', () => {
    expect(diffManifests(null, [e1]).count).toBe(1)
    expect(diffManifests(undefined, [e1]).count).toBe(1)
    expect(diffManifests([e1], [e1])).toEqual({ changed: [], count: 0, bytes: 0, removed: [] })
    expect(diffManifests([e2], [{ ...e2, rev: 'ignored-new' }]).count).toBe(1)
    expect(diffManifests([{ ...e2, rev: 'x' }], [{ ...e2, rev: 'y' }]).count).toBe(1)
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

  it('保存与读取本地文件清单', () => {
    expect(loadSavedManifest()).toBeNull()
    const manifest: BuildManifest = { version: 'v1', files: [e1] }
    saveManifest(manifest)
    expect(loadSavedManifest()).toEqual(manifest)
    localStorage.setItem('zixue:v1:files', '{bad')
    expect(loadSavedManifest()).toBeNull()
    localStorage.setItem('zixue:v1:files', JSON.stringify({ version: 'v1', files: [{ url: 'x' }] }))
    expect(loadSavedManifest()).toBeNull()
  })

  it('parseSubjectManifest 校验并规范化学科清单', () => {
    expect(parseSubjectManifest(subjectManifest)).toEqual(subjectManifest)
    expect(parseSubjectManifest(null)).toBeNull()
    expect(parseSubjectManifest({ version: '', units: {} })).toBeNull()
    expect(parseSubjectManifest({ version: 'v2', units: [] })).toBeNull()
    expect(parseSubjectManifest({ version: 'v2', units: { math: null } })).toBeNull()
    expect(
      parseSubjectManifest({ version: 'v2', units: { math: { url: '', size: 1, gzipSize: 1 } } })
    ).toBeNull()
    expect(
      parseSubjectManifest({ version: 'v2', units: { math: { url: 'x', size: -1, gzipSize: 1 } } })
    ).toBeNull()
  })

  it('保存与读取本地学科清单，损坏内容安全降级', () => {
    expect(loadSavedSubjectManifest()).toBeNull()
    saveSubjectManifest(subjectManifest)
    expect(loadSavedSubjectManifest()).toEqual(subjectManifest)
    localStorage.setItem('zixue:v1:subjects', '{bad')
    expect(loadSavedSubjectManifest()).toBeNull()
  })

  it('localStorage 不可用时保存安全降级', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => saveManifest({ version: 'v1', files: [] })).not.toThrow()
    expect(() => saveSubjectManifest({ version: 'v1', units: {} })).not.toThrow()
  })
})
