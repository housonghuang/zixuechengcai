import { beforeEach, describe, expect, it, vi } from 'vitest'
import { recordRecent, useRecent, type RecentItem } from '../../../src/core/storage/recent'

const base = {
  gradeId: 'g1s1',
  subjectId: 'math',
  subjectName: '数学',
  chapterId: 'm1',
  chapterTitle: '第一章',
  lessonId: 'sets',
  title: '集合'
}

function item(overrides: Partial<RecentItem> = {}): Omit<RecentItem, 'at'> {
  return { ...base, ...overrides }
}

describe('recent storage', () => {
  beforeEach(() => {
    localStorage.clear()
    useRecent().value = []
  })

  it('记录最近学习并带上时间戳', () => {
    recordRecent(item())
    const list = useRecent().value
    expect(list).toHaveLength(1)
    expect(list[0].lessonId).toBe('sets')
    expect(typeof list[0].at).toBe('number')
    expect(JSON.parse(localStorage.getItem('zixue:v1:recent')!)[0].title).toBe('集合')
  })

  it('同一小节重复学习时只保留一条并置顶', () => {
    recordRecent(item({ lessonId: 'sets', title: '集合' }))
    recordRecent(item({ lessonId: 'logic', title: '逻辑' }))
    recordRecent(item({ lessonId: 'sets', title: '集合（重学）' }))
    const list = useRecent().value
    expect(list).toHaveLength(2)
    expect(list[0].lessonId).toBe('sets')
    expect(list[0].title).toBe('集合（重学）')
  })

  it('最多保留 12 条记录', () => {
    for (let i = 0; i < 15; i++) {
      recordRecent(item({ lessonId: `l${i}`, title: `第 ${i} 节` }))
    }
    const list = useRecent().value
    expect(list).toHaveLength(12)
    expect(list[0].lessonId).toBe('l14')
    expect(list[11].lessonId).toBe('l3')
  })

  it('写入失败时不抛错', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => recordRecent(item())).not.toThrow()
  })

  it('损坏的本地数据回退为空数组', async () => {
    localStorage.setItem('zixue:v1:recent', '{oops')
    vi.resetModules()
    const mod = await import('../../../src/core/storage/recent')
    expect(mod.useRecent().value).toEqual([])
  })

  it('非数组数据回退为空数组', async () => {
    localStorage.setItem('zixue:v1:recent', '{"a":1}')
    vi.resetModules()
    const mod = await import('../../../src/core/storage/recent')
    expect(mod.useRecent().value).toEqual([])
  })

  it('可以从本地数据恢复数组', async () => {
    localStorage.setItem(
      'zixue:v1:recent',
      JSON.stringify([{ ...item(), at: 123 }])
    )
    vi.resetModules()
    const mod = await import('../../../src/core/storage/recent')
    expect(mod.useRecent().value[0].at).toBe(123)
  })
})
