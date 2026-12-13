import { describe, expect, it, vi } from 'vitest'
import { useEqualAxes } from '../../../src/subjects/math/anim/useEqualAxes'
import { GRAPH_PLOT, GRAPH_WIDTH } from '../../../src/subjects/math/anim/graphLayout'

function setup() {
  return useEqualAxes({
    baseX: () => [-5, 5],
    baseY: () => [-5, 5],
    plot: GRAPH_PLOT,
    viewWidth: GRAPH_WIDTH
  })
}

function pointerEvent(overrides: Record<string, unknown> = {}) {
  return {
    pointerType: 'mouse',
    button: 0,
    clientX: 100,
    clientY: 100,
    pointerId: 1,
    currentTarget: {
      setPointerCapture: vi.fn(),
      releasePointerCapture: vi.fn(),
      getBoundingClientRect: () => ({ width: GRAPH_WIDTH, height: 400 })
    },
    ...overrides
  } as unknown as PointerEvent
}

describe('useEqualAxes', () => {
  it('默认视图保持横纵单位等长', () => {
    const v = setup()
    const spanX = v.xMax.value - v.xMin.value
    const spanY = v.yMax.value - v.yMin.value
    const plotW = GRAPH_PLOT.right - GRAPH_PLOT.left
    const plotH = GRAPH_PLOT.bottom - GRAPH_PLOT.top
    expect(spanY / spanX).toBeCloseTo(plotH / plotW, 10)
    expect(v.px(0)).toBeCloseTo((GRAPH_PLOT.left + GRAPH_PLOT.right) / 2, 6)
    expect(v.py(0)).toBeCloseTo((GRAPH_PLOT.top + GRAPH_PLOT.bottom) / 2, 6)
    expect(v.spanX.value).toBeCloseTo(spanX, 10)
    expect(v.spanY.value).toBeCloseTo(spanY, 10)
  })

  it('缩放按钮在 25% 到 800% 之间', () => {
    const v = setup()
    v.zoomIn()
    expect(v.zoom.value).toBe(1.25)
    v.zoomOut()
    expect(v.zoom.value).toBe(1)
    for (let i = 0; i < 20; i++) v.zoomOut()
    expect(v.zoom.value).toBe(0.25)
    for (let i = 0; i < 30; i++) v.zoomIn()
    expect(v.zoom.value).toBe(8)
    v.reset()
    expect(v.zoom.value).toBe(1)
    expect(v.xMin.value).toBe(-v.xMax.value)
  })

  it('滚轮向上放大、向下缩小', () => {
    const v = setup()
    v.onWheel({ deltaY: -1 } as WheelEvent)
    expect(v.zoom.value).toBe(1.25)
    v.onWheel({ deltaY: 1 } as WheelEvent)
    expect(v.zoom.value).toBe(1)
  })

  it('适应指定区域并保持等比', () => {
    const v = setup()
    v.fit({ xMin: 0, xMax: 4, yMin: 0, yMax: 3 })
    expect((v.xMin.value + v.xMax.value) / 2).toBeCloseTo(2, 6)
    expect((v.yMin.value + v.yMax.value) / 2).toBeCloseTo(1.5, 6)
    const plotW = GRAPH_PLOT.right - GRAPH_PLOT.left
    const plotH = GRAPH_PLOT.bottom - GRAPH_PLOT.top
    const spanX = v.xMax.value - v.xMin.value
    const spanY = v.yMax.value - v.yMin.value
    expect(spanY / spanX).toBeCloseTo(plotH / plotW, 10)
    expect(v.zoom.value).toBeGreaterThan(1)
  })

  it('适应过小区域时限制最大缩放，过大时限制最小缩放', () => {
    const v = setup()
    v.fit({ xMin: 0, xMax: 0.001, yMin: 0, yMax: 0.001 })
    expect(v.zoom.value).toBe(8)
    v.fit({ xMin: -1000, xMax: 1000, yMin: -1000, yMax: 1000 })
    expect(v.zoom.value).toBe(0.25)
  })

  it('拖动可以平移视图', () => {
    const v = setup()
    const startX = v.xMin.value
    const startY = v.yMin.value
    v.onPanStart(pointerEvent())
    expect(v.dragging.value).toBe(true)
    v.onPanMove(pointerEvent({ clientX: 200, clientY: 150 }))
    expect(v.xMin.value).toBeLessThan(startX)
    expect(v.yMin.value).toBeGreaterThan(startY)
    v.onPanEnd(pointerEvent())
    expect(v.dragging.value).toBe(false)

    const stableX = v.xMin.value
    v.onPanMove(pointerEvent({ clientX: 300, clientY: 300 }))
    expect(v.xMin.value).toBe(stableX)
  })

  it('鼠标右键不触发拖动', () => {
    const v = setup()
    v.onPanStart(pointerEvent({ button: 2 }))
    expect(v.dragging.value).toBe(false)
  })

  it('指针捕获失败也不影响平移', () => {
    const v = setup()
    const el = {
      setPointerCapture: () => {
        throw new Error('unsupported')
      },
      releasePointerCapture: () => {
        throw new Error('unsupported')
      },
      getBoundingClientRect: () => ({ width: GRAPH_WIDTH, height: 400 })
    }
    const ev = pointerEvent({ currentTarget: el, clientX: 0, clientY: 0 })
    expect(() => v.onPanStart(ev)).not.toThrow()
    expect(v.dragging.value).toBe(true)
    expect(() => v.onPanEnd(ev)).not.toThrow()
    expect(v.dragging.value).toBe(false)
  })

  it('元素宽度为 0 时按 1 缩放比例处理', () => {
    const v = setup()
    const el = {
      setPointerCapture: vi.fn(),
      releasePointerCapture: vi.fn(),
      getBoundingClientRect: () => ({ width: 0, height: 0 })
    }
    v.onPanStart(pointerEvent({ currentTarget: el, clientX: 0, clientY: 0 }))
    expect(() => v.onPanMove(pointerEvent({ currentTarget: el, clientX: 10, clientY: 0 }))).not.toThrow()
    expect(v.xMin.value).not.toBe(-v.xMax.value)
  })

  it('未开始拖动时 pointermove 不改变视图', () => {
    const v = setup()
    const before = v.xMin.value
    v.onPanMove(pointerEvent({ clientX: 500 }))
    expect(v.xMin.value).toBe(before)
  })
})
