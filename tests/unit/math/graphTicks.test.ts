import { describe, expect, it } from 'vitest'
import {
  baseMonotonic,
  fmt,
  fmtAngle,
  fmtCoeffRadical,
  fmtHookValue,
  fmtKStep,
  fmtPi,
  fmtQuadraticRoot,
  hookMonotonic,
  makePiTicks,
  makeTicks,
  monotonicBands,
  monotonicIntervals,
  powerMonotonic,
  quadraticMonotonic,
  trigAsymptoteExpr,
  trigAxisExpr,
  trigCenterExpr,
  trigMonotonic,
  trigPeriod,
  trigZeroExpr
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

describe('函数浏览器性质分析', () => {
  it('格式化角度与含 k 的周期步长', () => {
    expect(fmtAngle(0)).toBe('0')
    expect(fmtAngle(Math.PI / 2)).toBe('π/2')
    expect(fmtAngle(-Math.PI / 3)).toBe('−π/3')
    expect(fmtAngle(1.57)).toBe('π/2')
    expect(fmtAngle(0.5)).toBe('0.5')
    expect(fmtAngle(NaN)).toBe('—')
    expect(fmtAngle(Infinity)).toBe('—')

    expect(fmtKStep(2 * Math.PI)).toBe('2kπ')
    expect(fmtKStep(Math.PI)).toBe('kπ')
    expect(fmtKStep(Math.PI / 2)).toBe('kπ/2')
    expect(fmtKStep((4 * Math.PI) / 3)).toBe('4kπ/3')
    expect(fmtKStep(1.3)).toBe('k·1.3')
  })

  it('计算三角函数周期与通解表达式', () => {
    expect(trigPeriod('sine', 1)).toBe('2π')
    expect(trigPeriod('cosine', 2)).toBe('π')
    expect(trigPeriod('tangent', 1)).toBe('π')
    expect(trigPeriod('tangent', 2)).toBe('π/2')
    expect(trigPeriod('sine', 1.5)).toBe('4π/3')
    expect(trigPeriod('sine', 0)).toBe('2π')

    expect(trigZeroExpr('sine', 1, 0)).toBe('kπ')
    expect(trigZeroExpr('cosine', 1, 0)).toBe('π/2 + kπ')
    expect(trigZeroExpr('tangent', 2, 0)).toBe('kπ/2')
    expect(trigZeroExpr('sine', 2, Math.PI / 6)).toBe('−π/12 + kπ/2')
    expect(trigZeroExpr('sine', 0, 0)).toBe('kπ')

    expect(trigCenterExpr('sine', 1, 0)).toBe('kπ')
    expect(trigCenterExpr('cosine', 1, 0)).toBe('π/2 + kπ')
    expect(trigCenterExpr('tangent', 1, 0)).toBe('kπ/2')
    expect(trigCenterExpr('tangent', 2, 0)).toBe('kπ/4')
    expect(trigCenterExpr('tangent', 2, Math.PI / 6)).toBe('−π/12 + kπ/4')
    expect(trigCenterExpr('tangent', 1, Math.PI / 2)).toBe('−π/2 + kπ/2')
    expect(trigCenterExpr('sine', 2, Math.PI / 6)).toBe('−π/12 + kπ/2')

    expect(trigAxisExpr('sine', 1, 0)).toBe('π/2 + kπ')
    expect(trigAxisExpr('cosine', 1, 0)).toBe('kπ')
    expect(trigAxisExpr('sine', 2, Math.PI / 6)).toBe('π/6 + kπ/2')

    expect(trigAsymptoteExpr(1, 0)).toBe('π/2 + kπ')
    expect(trigAsymptoteExpr(2, 0)).toBe('π/4 + kπ/2')
  })

  it('生成二次函数、指对幂与对勾函数的单调区间', () => {
    expect(quadraticMonotonic(1, -2)).toEqual({
      up: ['[1, +∞)'],
      down: ['(−∞, 1]']
    })
    expect(quadraticMonotonic(-1, 2)).toEqual({
      up: ['(−∞, 1]'],
      down: ['[1, +∞)']
    })
    expect(quadraticMonotonic(0, 2)).toEqual({ up: ['R'], down: [] })
    expect(quadraticMonotonic(0, -2)).toEqual({ up: [], down: ['R'] })
    expect(quadraticMonotonic(0, 0)).toEqual({ up: [], down: [] })

    expect(baseMonotonic(2, 'R')).toEqual({ up: ['R'], down: [] })
    expect(baseMonotonic(0.5, '(0, +∞)')).toEqual({ up: [], down: ['(0, +∞)'] })
    expect(baseMonotonic(1, 'R')).toEqual({ up: [], down: [] })
    expect(baseMonotonic(0, 'R')).toEqual({ up: [], down: [] })

    expect(powerMonotonic(2)).toEqual({ up: ['(0, +∞)'], down: [] })
    expect(powerMonotonic(-1)).toEqual({ up: [], down: ['(0, +∞)'] })
    expect(powerMonotonic(0)).toEqual({ up: [], down: [] })

    expect(hookMonotonic(2)).toEqual({
      up: ['(−∞, −√2]', '[√2, +∞)'],
      down: ['[−√2, 0)', '(0, √2]']
    })
    expect(hookMonotonic(0)).toEqual({
      up: ['(−∞, 0)', '(0, +∞)'],
      down: []
    })
  })

  it('生成三角函数带 k 的单调区间', () => {
    expect(trigMonotonic('sine', 1, 1, 0)).toEqual({
      up: ['[−π/2 + 2kπ, π/2 + 2kπ]'],
      down: ['[π/2 + 2kπ, 3π/2 + 2kπ]']
    })
    expect(trigMonotonic('sine', -1, 1, 0)).toEqual({
      up: ['[π/2 + 2kπ, 3π/2 + 2kπ]'],
      down: ['[−π/2 + 2kπ, π/2 + 2kπ]']
    })
    expect(trigMonotonic('cosine', 1, 1, 0)).toEqual({
      up: ['[−π + 2kπ, 2kπ]'],
      down: ['[2kπ, π + 2kπ]']
    })
    expect(trigMonotonic('tangent', 1, 1, 0)).toEqual({
      up: ['(−π/2 + kπ, π/2 + kπ)'],
      down: []
    })
    expect(trigMonotonic('tangent', 1, 2, 0)).toEqual({
      up: ['(−π/4 + kπ/2, π/4 + kπ/2)'],
      down: []
    })
    expect(trigMonotonic('sine', 1, 2, Math.PI / 6)).toEqual({
      up: ['[−π/3 + kπ, π/6 + kπ]'],
      down: ['[π/6 + kπ, 2π/3 + kπ]']
    })
    expect(trigMonotonic('sine', 0, 1, 0)).toEqual({ up: [], down: [] })
    expect(trigMonotonic('sine', 1, 0, 0)).toEqual(trigMonotonic('sine', 1, 1, 0))
  })

  it('统一入口按函数类型返回单调区间', () => {
    expect(monotonicIntervals({ mode: 'quadratic' })).toEqual({
      up: ['[0, +∞)'],
      down: ['(−∞, 0]']
    })
    expect(monotonicIntervals({ mode: 'quadratic', a: 1, b: -2 })).toEqual({
      up: ['[1, +∞)'],
      down: ['(−∞, 1]']
    })
    expect(monotonicIntervals({ mode: 'exponential' })).toEqual({ up: ['R'], down: [] })
    expect(monotonicIntervals({ mode: 'exponential', base: 0.5 })).toEqual({
      up: [],
      down: ['R']
    })
    expect(monotonicIntervals({ mode: 'log' })).toEqual({ up: ['(0, +∞)'], down: [] })
    expect(monotonicIntervals({ mode: 'log', base: 0.5 })).toEqual({
      up: [],
      down: ['(0, +∞)']
    })
    expect(monotonicIntervals({ mode: 'power' })).toEqual({ up: ['(0, +∞)'], down: [] })
    expect(monotonicIntervals({ mode: 'power', alpha: -1 })).toEqual({
      up: [],
      down: ['(0, +∞)']
    })
    expect(monotonicIntervals({ mode: 'hook' }).up).toHaveLength(2)
    expect(monotonicIntervals({ mode: 'hook', k: 4 })).toEqual({
      up: ['(−∞, −2]', '[2, +∞)'],
      down: ['[−2, 0)', '(0, 2]']
    })
    expect(monotonicIntervals({ mode: 'sine' })).toEqual(trigMonotonic('sine', 1, 1, 0))
    expect(
      monotonicIntervals({ mode: 'cosine', amp: 2, omega: 2, phi: Math.PI / 6 })
    ).toEqual(trigMonotonic('cosine', 2, 2, Math.PI / 6))
    expect(
      monotonicIntervals({ mode: 'tangent', omega: 2, phi: Math.PI / 4 })
    ).toEqual(trigMonotonic('tangent', 1, 2, Math.PI / 4))
    expect(
      monotonicIntervals({ mode: 'asin', amp: 2, omega: 2, phi: Math.PI / 6 })
    ).toEqual(trigMonotonic('sine', 2, 2, Math.PI / 6))
  })

  it('生成视口内的单调区间着色带', () => {
    expect(monotonicBands({ mode: 'quadratic', a: 1, b: 0 }, -3, 3)).toEqual([
      { x0: -3, x1: 0, dir: 'down' },
      { x0: 0, x1: 3, dir: 'up' }
    ])
    expect(monotonicBands({ mode: 'quadratic', a: -1, b: 0 }, -3, 3)).toEqual([
      { x0: -3, x1: 0, dir: 'up' },
      { x0: 0, x1: 3, dir: 'down' }
    ])
    expect(monotonicBands({ mode: 'quadratic', a: 0, b: 2 }, -3, 3)).toEqual([
      { x0: -3, x1: 3, dir: 'up' }
    ])
    expect(monotonicBands({ mode: 'quadratic', a: 0, b: -2 }, -3, 3)).toEqual([
      { x0: -3, x1: 3, dir: 'down' }
    ])
    expect(monotonicBands({ mode: 'quadratic', a: 0, b: 0 }, -3, 3)).toEqual([])

    expect(monotonicBands({ mode: 'exponential' }, -2, 2)).toEqual([
      { x0: -2, x1: 2, dir: 'up' }
    ])
    expect(monotonicBands({ mode: 'exponential', base: 0.5 }, -2, 2)).toEqual([
      { x0: -2, x1: 2, dir: 'down' }
    ])
    expect(monotonicBands({ mode: 'exponential', base: 1 }, -2, 2)).toEqual([])
    expect(monotonicBands({ mode: 'exponential', base: 0 }, -2, 2)).toEqual([])

    expect(monotonicBands({ mode: 'log' }, -1, 3)).toEqual([
      { x0: 0, x1: 3, dir: 'up' }
    ])
    expect(monotonicBands({ mode: 'log', base: 0.5 }, -1, 3)).toEqual([
      { x0: 0, x1: 3, dir: 'down' }
    ])
    expect(monotonicBands({ mode: 'log', base: 1 }, -1, 3)).toEqual([])
    expect(monotonicBands({ mode: 'log', base: 0 }, -1, 3)).toEqual([])
    expect(monotonicBands({ mode: 'log' }, -3, -1)).toEqual([])

    expect(monotonicBands({ mode: 'power' }, -1, 3)).toEqual([
      { x0: 0, x1: 3, dir: 'up' }
    ])
    expect(monotonicBands({ mode: 'power', alpha: -1 }, -1, 3)).toEqual([
      { x0: 0, x1: 3, dir: 'down' }
    ])
    expect(monotonicBands({ mode: 'power', alpha: 0 }, -1, 3)).toEqual([])
    expect(monotonicBands({ mode: 'power' }, -3, -1)).toEqual([])

    const hook = monotonicBands({ mode: 'hook', k: 2 }, -3, 3)
    expect(hook).toHaveLength(4)
    expect(hook[0]).toEqual({ x0: -3, x1: -Math.SQRT2, dir: 'up' })
    expect(hook[1]).toEqual({ x0: -Math.SQRT2, x1: 0, dir: 'down' })
    expect(hook[2]).toEqual({ x0: 0, x1: Math.SQRT2, dir: 'down' })
    expect(hook[3]).toEqual({ x0: Math.SQRT2, x1: 3, dir: 'up' })
    expect(monotonicBands({ mode: 'hook', k: 0 }, -3, 3)).toEqual([
      { x0: -3, x1: 0, dir: 'up' },
      { x0: 0, x1: 3, dir: 'up' }
    ])

    const sin = monotonicBands({ mode: 'sine', amp: 1, omega: 1, phi: 0 }, -Math.PI, Math.PI)
    expect(sin).toHaveLength(3)
    expect(sin[0]).toEqual({ x0: -Math.PI, x1: -Math.PI / 2, dir: 'down' })
    expect(sin[1]).toEqual({ x0: -Math.PI / 2, x1: Math.PI / 2, dir: 'up' })
    expect(sin[2]).toEqual({ x0: Math.PI / 2, x1: Math.PI, dir: 'down' })
    expect(
      monotonicBands({ mode: 'sine', amp: 0, omega: 1, phi: 0 }, -Math.PI, Math.PI)
    ).toEqual([])

    const tan = monotonicBands({ mode: 'tangent', omega: 1, phi: 0 }, -Math.PI, Math.PI)
    expect(tan).toHaveLength(3)
    expect(tan.every((b) => b.dir === 'up')).toBe(true)
    expect(tan[0]).toEqual({ x0: -Math.PI, x1: -Math.PI / 2, dir: 'up' })
    expect(tan[1]).toEqual({ x0: -Math.PI / 2, x1: Math.PI / 2, dir: 'up' })
    expect(tan[2]).toEqual({ x0: Math.PI / 2, x1: Math.PI, dir: 'up' })

    expect(
      monotonicBands({ mode: 'tangent', omega: 0, phi: 0 }, -Math.PI, Math.PI)
    ).toEqual(tan)

    expect(
      monotonicBands({ mode: 'asin', amp: 1, omega: 1, phi: 0 }, -Math.PI, Math.PI)
    ).toEqual(sin)
  })
})
