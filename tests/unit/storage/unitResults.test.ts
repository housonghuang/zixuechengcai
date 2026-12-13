import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  recordUnitResult,
  updateUnitScore,
  useUnitResults
} from '../../../src/core/storage/unitResults'

function reset() {
  const state = useUnitResults()
  for (const key of Object.keys(state)) delete state[key]
}

describe('unit results storage', () => {
  beforeEach(() => {
    localStorage.clear()
    reset()
  })

  it('首次记录成绩', () => {
    recordUnitResult('math/m1', 42, false)
    const r = useUnitResults()['math/m1']
    expect(r.bestScore).toBe(42)
    expect(r.passed).toBe(false)
    expect(r.attempts).toBe(1)
    expect(typeof r.lastAt).toBe('number')
    expect(localStorage.getItem('zixue:v1:unit-results')).toContain('math/m1')
  })

  it('保留最高分和通过状态并累加次数', () => {
    recordUnitResult('k', 60, false)
    recordUnitResult('k', 48, true)
    recordUnitResult('k', 72, false)
    const r = useUnitResults()['k']
    expect(r.bestScore).toBe(72)
    expect(r.passed).toBe(true)
    expect(r.attempts).toBe(3)
  })

  it('自评更新成绩但不增加练习次数', () => {
    recordUnitResult('k', 50, false)
    updateUnitScore('k', 58, true)
    const r = useUnitResults()['k']
    expect(r.bestScore).toBe(58)
    expect(r.passed).toBe(true)
    expect(r.attempts).toBe(1)
  })

  it('没有历史时自评默认次数为 1', () => {
    updateUnitScore('new', 30, false)
    expect(useUnitResults().new.attempts).toBe(1)
    expect(useUnitResults().new.bestScore).toBe(30)
  })

  it('写入失败时不抛错', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => recordUnitResult('k', 10, false)).not.toThrow()
  })

  it('损坏数据回退为空对象', async () => {
    localStorage.setItem('zixue:v1:unit-results', '{bad')
    vi.resetModules()
    const mod = await import('../../../src/core/storage/unitResults')
    expect(mod.useUnitResults()).toEqual({})
  })

  it('可以从本地数据恢复', async () => {
    localStorage.setItem(
      'zixue:v1:unit-results',
      JSON.stringify({ k: { bestScore: 66, passed: true, attempts: 2, lastAt: 1 } })
    )
    vi.resetModules()
    const mod = await import('../../../src/core/storage/unitResults')
    expect(mod.useUnitResults().k.bestScore).toBe(66)
  })
})
