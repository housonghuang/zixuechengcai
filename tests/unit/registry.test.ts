import { describe, expect, it } from 'vitest'
import {
  getChapter,
  getChaptersForGrade,
  getLesson,
  getSubject,
  getSubjectsForGrade,
  getAvailableGrades,
  gradeOf,
  subjects
} from '../../src/core/registry'
import { DEFAULT_GRADE } from '../../src/core/grades'
import type { Chapter } from '../../src/core/types'

describe('registry', () => {
  it('注册了数学、物理、化学、生物和小学六年级数学', () => {
    expect(subjects.map((s) => s.id)).toEqual([
      'math',
      'physics',
      'chemistry',
      'biology',
      'primary-math',
      'primary-math-2'
    ])
    expect(getSubject('math')?.name).toBe('数学')
    expect(getSubject('biology')?.name).toBe('生物')
    expect(getSubject('biology')?.chapters.every((c) => c.gradeId === 'g1s1')).toBe(true)
    expect(getSubject('primary-math')?.name).toBe('数学')
    expect(getSubject('primary-math')?.chapters.every((c) => c.gradeId === 'g6s1')).toBe(true)
    expect(getSubject('primary-math-2')?.chapters.every((c) => c.gradeId === 'g6s2')).toBe(true)
  })

  it('gradeOf 缺省使用默认年级', () => {
    const withGrade = { gradeId: 'g2s1' } as Chapter
    const withoutGrade = {} as Chapter
    expect(gradeOf(withGrade)).toBe('g2s1')
    expect(gradeOf(withoutGrade)).toBe(DEFAULT_GRADE)
  })

  it('按年级筛选学科', () => {
    const list = getSubjectsForGrade('g1s1')
    expect(list.map((s) => s.id)).toEqual(
      expect.arrayContaining(['math', 'physics', 'chemistry', 'biology'])
    )
    expect(getSubjectsForGrade('g9s9')).toEqual([])
  })

  it('只返回有内容的年级', () => {
    const available = getAvailableGrades()
    expect(available.length).toBeGreaterThan(0)
    expect(available.map((g) => g.id)).toEqual(expect.arrayContaining(['g1s1', 'g6s1']))
  })

  it('按学科和年级取章节', () => {
    const chapters = getChaptersForGrade('math', 'g1s1')
    expect(chapters.length).toBeGreaterThan(0)
    expect(chapters.every((c) => (c.gradeId ?? DEFAULT_GRADE) === 'g1s1')).toBe(true)
    expect(getChaptersForGrade('math', 'g9s9')).toEqual([])
    const biologyChapters = getChaptersForGrade('biology', 'g1s1')
    expect(biologyChapters).toHaveLength(6)
    expect(biologyChapters.every((c) => (c.gradeId ?? DEFAULT_GRADE) === 'g1s1')).toBe(true)
    expect(getChaptersForGrade('history', 'g1s1')).toEqual([])
  })

  it('取章节与小节', () => {
    expect(getChapter('math', 'm1')?.title).toContain('集合')
    expect(getChapter('math', 'missing')).toBeUndefined()
    expect(getChapter('biology', 'b1')?.title).toContain('走近细胞')
    expect(getChapter('biology', 'm1')).toBeUndefined()
    expect(getLesson('math', 'm1', 'sets')?.title).toBe('集合的概念与表示')
    expect(getLesson('biology', 'b1', 'cell-unit')?.title).toBe('细胞是生命活动的基本单位')
    expect(getLesson('math', 'm1', 'missing')).toBeUndefined()
    expect(getLesson('math', 'missing', 'sets')).toBeUndefined()
  })
})
