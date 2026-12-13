import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearWrongBook,
  exportWrongBook,
  importWrongBook,
  recordReview,
  recordWrong,
  removeWrong,
  setMastered,
  useWrongBook
} from '../../../src/core/storage/wrongbook'
import type { Exercise } from '../../../src/core/types'

function ex(overrides: Partial<Exercise> = {}): Exercise {
  return {
    id: 'q1',
    type: 'single',
    stem: '题干',
    options: ['A', 'B'],
    answer: 'A',
    ...overrides
  }
}

const ctx = {
  gradeId: 'g1s1',
  subjectId: 'chemistry',
  chapterId: 'ch1',
  lessonId: 'ions',
  lessonTitle: '离子反应'
}

describe('wrongbook storage', () => {
  beforeEach(() => {
    localStorage.clear()
    clearWrongBook()
  })

  it('首次答错时记录完整信息', () => {
    recordWrong(ex({ analysis: '解析', source: '真题', difficulty: 2, tags: ['离子'] }), ctx, 'B')
    const item = useWrongBook().items[0]
    expect(item).toMatchObject({
      id: 'q1',
      gradeId: 'g1s1',
      subjectId: 'chemistry',
      chapterId: 'ch1',
      lessonId: 'ions',
      lessonTitle: '离子反应',
      type: 'single',
      answer: 'A',
      analysis: '解析',
      source: '真题',
      difficulty: 2,
      userAnswer: 'B',
      wrongCount: 1,
      correctCount: 0,
      mastered: false
    })
    expect(item.tags).toEqual(['离子'])
    expect(localStorage.getItem('zixue:v1:wrongbook')).toContain('q1')
  })

  it('上下文缺省时使用默认值', () => {
    recordWrong(ex({ tags: undefined }), { subjectId: 'math', chapterId: 'm1' }, '')
    const item = useWrongBook().items[0]
    expect(item.gradeId).toBe('g1s1')
    expect(item.lessonId).toBe('unit')
    expect(item.lessonTitle).toBe('单元过关练习')
  })

  it('再次答错会累加次数并更新答案', () => {
    recordWrong(ex(), ctx, 'B')
    recordWrong(ex({ tags: ['新标签'] }), ctx, 'C')
    recordWrong(ex({ tags: [] }), ctx, 'D')
    const item = useWrongBook().items.find((x) => x.id === 'q1')!
    expect(useWrongBook().items).toHaveLength(1)
    expect(item.wrongCount).toBe(3)
    expect(item.userAnswer).toBe('D')
    expect(item.mastered).toBe(false)
    expect(item.tags).toEqual(['新标签'])
  })

  it('复习答对累加正确次数', () => {
    recordWrong(ex(), ctx, 'B')
    recordReview('q1', true)
    const item = useWrongBook().items[0]
    expect(item.correctCount).toBe(1)
    expect(item.lastReviewedAt).toBeTypeOf('number')
  })

  it('复习答错累加错误次数并取消掌握', () => {
    recordWrong(ex(), ctx, 'B')
    setMastered('q1', true)
    recordReview('q1', false)
    const item = useWrongBook().items[0]
    expect(item.wrongCount).toBe(2)
    expect(item.mastered).toBe(false)
  })

  it('不存在的题号复习/掌握操作安全忽略', () => {
    expect(() => recordReview('missing', true)).not.toThrow()
    expect(() => setMastered('missing', true)).not.toThrow()
  })

  it('设置掌握状态', () => {
    recordWrong(ex(), ctx, 'B')
    setMastered('q1', true)
    expect(useWrongBook().items[0].mastered).toBe(true)
  })

  it('删除单题与清空错题本', () => {
    recordWrong(ex({ id: 'a' }), ctx, '')
    recordWrong(ex({ id: 'b' }), ctx, '')
    removeWrong('missing')
    expect(useWrongBook().items).toHaveLength(2)
    removeWrong('a')
    expect(useWrongBook().items.map((x) => x.id)).toEqual(['b'])
    clearWrongBook()
    expect(useWrongBook().items).toEqual([])
  })

  it('导出包含版本与时间', () => {
    recordWrong(ex(), ctx, 'B')
    const text = exportWrongBook()
    const data = JSON.parse(text)
    expect(data.version).toBe(1)
    expect(data.exportedAt).toBeTypeOf('string')
    expect(data.items).toHaveLength(1)
  })

  it('导入数组并跳过无效条目', () => {
    const result = importWrongBook(
      JSON.stringify([
        { id: 'x1', stem: '题目一' },
        { id: 'x2' },
        null,
        { stem: '没有 id' }
      ])
    )
    expect(result).toEqual({ added: 1, merged: 0 })
    const item = useWrongBook().items[0]
    expect(item.id).toBe('x1')
    expect(item.subjectId).toBe('chemistry')
    expect(item.type).toBe('single')
    expect(item.wrongCount).toBe(1)
  })

  it('导入对象格式并合并已有记录', () => {
    recordWrong(ex({ id: 'x1' }), ctx, '')
    const existing = useWrongBook().items[0]
    existing.mastered = true
    const result = importWrongBook(
      JSON.stringify({
        items: [
          {
            id: 'x1',
            stem: '覆盖题干',
            wrongCount: 5,
            correctCount: 3,
            lastWrongAt: existing.lastWrongAt + 100,
            mastered: false
          },
          {
            id: 'x2',
            stem: '新题',
            lastWrongAt: Date.now() + 1000
          }
        ]
      })
    )
    expect(result).toEqual({ added: 1, merged: 1 })
    const merged = useWrongBook().items.find((x) => x.id === 'x1')!
    expect(merged.wrongCount).toBe(5)
    expect(merged.correctCount).toBe(3)
    expect(merged.mastered).toBe(false)
    expect(useWrongBook().items[0].id).toBe('x2')
  })

  it('导入格式错误时抛出异常', () => {
    expect(() => importWrongBook('not-json')).toThrow()
    expect(() => importWrongBook(JSON.stringify({ foo: 1 }))).toThrow('格式不正确')
    expect(() => importWrongBook(JSON.stringify(42))).toThrow('格式不正确')
  })

  it('写入失败时只警告不中断', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => recordWrong(ex(), ctx, 'B')).not.toThrow()
    expect(warn).toHaveBeenCalled()
  })

  it('兼容旧版数组存储', async () => {
    localStorage.setItem(
      'zixue:v1:wrongbook',
      JSON.stringify([{ id: 'old', stem: '旧题', subjectId: 'math', chapterId: 'm1' }])
    )
    vi.resetModules()
    const mod = await import('../../../src/core/storage/wrongbook')
    expect(mod.useWrongBook().items[0].id).toBe('old')
  })

  it('兼容对象存储并忽略损坏数据', async () => {
    localStorage.setItem(
      'zixue:v1:wrongbook',
      JSON.stringify({ version: 1, items: [{ id: 'obj', stem: '对象', subjectId: 'math', chapterId: 'm1' }] })
    )
    vi.resetModules()
    const mod = await import('../../../src/core/storage/wrongbook')
    expect(mod.useWrongBook().items[0].id).toBe('obj')

    localStorage.setItem('zixue:v1:wrongbook', '{bad')
    vi.resetModules()
    const mod2 = await import('../../../src/core/storage/wrongbook')
    expect(mod2.useWrongBook().items).toEqual([])

    localStorage.setItem('zixue:v1:wrongbook', JSON.stringify({ foo: 1 }))
    vi.resetModules()
    const mod3 = await import('../../../src/core/storage/wrongbook')
    expect(mod3.useWrongBook().items).toEqual([])
  })
})
