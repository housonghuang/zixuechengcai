import { describe, expect, it } from 'vitest'
import {
  fmt,
  fmtCoeffRadical,
  fmtHookValue,
  fmtPi,
  fmtQuadraticRoot,
  makePiTicks,
  makeTicks
} from '../../../src/subjects/math/anim/graphTicks'

describe('graphTicks', () => {
  it('生成普通刻度', () => {
    expect(makeTicks(-5, 5)).toEqual([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5])
    expect(makeTicks(0, 8, 3)).toEqual([0, 1, 2])
    expect(makeTicks(0, 16, 3)).toEqual([0, 2, 4])
    expect(makeTicks(0, 1000, 3)).toEqual([0, 100, 200])
    const decimals = makeTicks(0, 0.5)
    expect(decimals[0]).toBe(0)
    expect(decimals.at(-1)).toBeCloseTo(0.5, 8)
  })

  it('生成 π 分数刻度', () => {
    const ticks = makePiTicks(-Math.PI, Math.PI)
    expect(ticks).toHaveLength(5)
    expect(ticks[0]).toBeCloseTo(-Math.PI)
    expect(ticks[2]).toBe(0)
    expect(ticks[4]).toBeCloseTo(Math.PI)
    expect(makePiTicks(0, Math.PI, 4, 2)).toHaveLength(2)
  })

  it('格式化普通数值', () => {
    expect(fmt(0)).toBe('0')
    expect(fmt(0.5)).toBe('0.5')
    expect(fmt(1.25)).toBe('1.25')
    expect(fmt(-3.5)).toBe('-3.5')
    expect(fmt(100)).toBe('100')
    expect(fmt(1234.56)).toBe('1235')
    expect(fmt(NaN)).toBe('—')
    expect(fmt(Infinity)).toBe('—')
  })

  it('格式化 π 分数', () => {
    expect(fmtPi(0)).toBe('0')
    expect(fmtPi(1e-9)).toBe('0')
    expect(fmtPi(Math.PI)).toBe('π')
    expect(fmtPi(-Math.PI)).toBe('−π')
    expect(fmtPi(Math.PI / 2)).toBe('π/2')
    expect(fmtPi(-Math.PI / 2)).toBe('−π/2')
    expect(fmtPi((3 * Math.PI) / 4)).toBe('3π/4')
    expect(fmtPi((2 * Math.PI) / 3)).toBe('2π/3')
    expect(fmtPi(-Math.PI / 3)).toBe('−π/3')
    expect(fmtPi(Math.PI * 2)).toBe('2π')
    expect(fmtPi(Math.PI * 0.35)).toBe('0.35π')
    expect(fmtPi(NaN)).toBe('—')
  })

  it('格式化带根号的系数', () => {
    expect(fmtCoeffRadical(2.5, 1)).toBe('2.5')
    expect(fmtCoeffRadical(1, 2)).toBe('√2')
    expect(fmtCoeffRadical(-1, 2)).toBe('−√2')
    expect(fmtCoeffRadical(3, 2)).toBe('3√2')
    expect(fmtCoeffRadical(1.5, 2)).toBe('3√2/2')
    expect(fmtCoeffRadical(-0.5, 2)).toBe('−1√2/2')
    expect(fmtCoeffRadical(2, 5)).toBe('2√5')
  })

  it('格式化对勾函数极值', () => {
    expect(fmtHookValue(2, 1)).toBe('√2')
    expect(fmtHookValue(2, 2)).toBe('2√2')
    expect(fmtHookValue(4, 1)).toBe('2')
    expect(fmtHookValue(4, 2)).toBe('4')
    expect(fmtHookValue(9, 1)).toBe('3')
    expect(fmtHookValue(9, 2)).toBe('6')
    expect(fmtHookValue(2, 1, true)).toBe('−√2')
    expect(fmtHookValue(4, 2, true)).toBe('−4')
    expect(fmtHookValue(18, 1)).toBe('3√2')
    expect(fmtHookValue(18, 2)).toBe('6√2')
    expect(fmtHookValue(0.5, 1)).toBe('1√2/2')
  })

  it('无实根时返回 null', () => {
    expect(fmtQuadraticRoot(1, 0, 1, true)).toBeNull()
    expect(fmtQuadraticRoot(1, 0, 1, false)).toBeNull()
  })

  it('有理根直接输出小数', () => {
    expect(fmtQuadraticRoot(1, -3, 2, false)).toBe('1')
    expect(fmtQuadraticRoot(1, -3, 2, true)).toBe('2')
    expect(fmtQuadraticRoot(1, -2, 1, true)).toBe('1')
  })

  it('b=0 时的无理根', () => {
    expect(fmtQuadraticRoot(1, 0, -2, true)).toBe('√2')
    expect(fmtQuadraticRoot(1, 0, -2, false)).toBe('−√2')
  })

  it('一般二次函数的无理根保留根号形式', () => {
    expect(fmtQuadraticRoot(1, -2, -1, true)).toBe('(2 + 2√2)/2')
    expect(fmtQuadraticRoot(1, -2, -1, false)).toBe('(2 − 2√2)/2')
    expect(fmtQuadraticRoot(2, 4, 1, true)).toBe('(-4 + 2√2)/4')
    expect(fmtQuadraticRoot(2, 4, 1, false)).toBe('(-4 − 2√2)/4')
  })
})
