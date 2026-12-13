import { describe, expect, it } from 'vitest'
import { DEFAULT_GRADE, getGrade, grades, isGrade } from '../../src/core/grades'

describe('grades', () => {
  it('默认年级是高一上学期', () => {
    expect(DEFAULT_GRADE).toBe('g1s1')
    expect(getGrade(DEFAULT_GRADE)?.name).toBe('高一上学期')
  })

  it('按 id 查找年级', () => {
    expect(getGrade('g2s1')?.short).toBe('高二上')
    expect(getGrade('missing')).toBeUndefined()
  })

  it('判断年级是否存在', () => {
    expect(isGrade('g3s2')).toBe(true)
    expect(isGrade('g9s9')).toBe(false)
    expect(isGrade('')).toBe(false)
  })

  it('年级列表包含六个高中学期和六年级上册', () => {
    expect(grades).toHaveLength(8)
    expect(grades[0].id).toBe('g6s1')
    expect(grades[1].id).toBe('g6s2')
    expect(new Set(grades.map((g) => g.id)).size).toBe(8)
  })
})
