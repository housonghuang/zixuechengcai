import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getLastGrade, getLastSubject, setLastGrade, setLastSubject } from '../../../src/core/storage/prefs'

describe('prefs storage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  it('没有记录时返回空字符串', () => {
    expect(getLastGrade()).toBe('')
    expect(getLastSubject()).toBe('')
  })

  it('保存并读取上次年级和学科', () => {
    setLastGrade('g2s1')
    setLastSubject('physics')
    expect(getLastGrade()).toBe('g2s1')
    expect(getLastSubject()).toBe('physics')
    expect(localStorage.getItem('zixue:v1:grade')).toBe('g2s1')
    expect(localStorage.getItem('zixue:v1:subject')).toBe('physics')
  })

  it('存储读取失败时安全降级', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(getLastGrade()).toBe('')
    expect(getLastSubject()).toBe('')
  })

  it('存储写入失败时不抛错', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => setLastGrade('g1s1')).not.toThrow()
    expect(() => setLastSubject('math')).not.toThrow()
  })
})
