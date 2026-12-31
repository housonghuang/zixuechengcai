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

  it('年级列表包含六个高中学期、小学六年级、初一上下学期、初二上下学期和初三上下学期', () => {
    expect(grades).toHaveLength(14)
    expect(grades[0].id).toBe('g6s1')
    expect(grades[1].id).toBe('g6s2')
    expect(grades[2].id).toBe('g7s1')
    expect(grades[3].id).toBe('g7s2')
    expect(grades[4].id).toBe('g8s1')
    expect(grades[5].id).toBe('g8s2')
    expect(grades[6].id).toBe('g9s1')
    expect(grades[7].id).toBe('g9s2')
    expect(getGrade('g7s1')?.name).toBe('七年级上学期')
    expect(getGrade('g7s1')?.short).toBe('七年级上')
    expect(getGrade('g7s2')?.name).toBe('七年级下学期')
    expect(getGrade('g7s2')?.short).toBe('七年级下')
    expect(getGrade('g8s1')?.name).toBe('八年级上学期')
    expect(getGrade('g8s1')?.short).toBe('八年级上')
    expect(getGrade('g8s2')?.name).toBe('八年级下学期')
    expect(getGrade('g8s2')?.short).toBe('八年级下')
    expect(getGrade('g9s1')?.name).toBe('九年级上学期')
    expect(getGrade('g9s1')?.short).toBe('九年级上')
    expect(getGrade('g9s2')?.name).toBe('九年级下学期')
    expect(getGrade('g9s2')?.short).toBe('九年级下')
    expect(new Set(grades.map((g) => g.id)).size).toBe(14)
  })
})
