import { describe, expect, it } from 'vitest'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from '../../../src/subjects/math/anim/graphLayout'

describe('graphLayout', () => {
  it('绘图区在画布内且接近方形', () => {
    expect(GRAPH_WIDTH).toBe(640)
    expect(GRAPH_HEIGHT).toBe(480)
    expect(GRAPH_PLOT.left).toBeGreaterThan(0)
    expect(GRAPH_PLOT.right).toBeLessThan(GRAPH_WIDTH)
    expect(GRAPH_PLOT.top).toBeGreaterThan(0)
    expect(GRAPH_PLOT.bottom).toBeLessThan(GRAPH_HEIGHT)
    const w = GRAPH_PLOT.right - GRAPH_PLOT.left
    const h = GRAPH_PLOT.bottom - GRAPH_PLOT.top
    expect(h / w).toBeGreaterThan(0.7)
    expect(h / w).toBeLessThan(0.9)
  })
})
