import { computed, ref } from 'vue'
import type { PlotBox } from './graphLayout'

export interface GraphBox {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

/**
 * 等比坐标视口。
 *
 * 与普通 viewport 不同：横轴和纵轴始终使用相同的单位长度，
 * 纵轴可见范围由绘图区宽高比自动决定，避免函数图像被压扁/拉长。
 * 支持缩放、拖动平移和自适应聚焦。
 */
export function useEqualAxes(opts: {
  baseX: () => [number, number]
  baseY: () => [number, number]
  plot: PlotBox
  viewWidth: number
  minZoom?: number
  maxZoom?: number
}) {
  const plotW = Math.max(1, opts.plot.right - opts.plot.left)
  const plotH = Math.max(1, opts.plot.bottom - opts.plot.top)
  const aspect = plotH / plotW

  const zoom = ref(1)
  const panX = ref(0)
  const panY = ref(0)
  const dragging = ref(false)

  /** 默认视图：选取能完整容纳 baseX/baseY 的最小等比窗口。 */
  const baseRect = computed(() => {
    const [x0, x1] = opts.baseX()
    const [y0, y1] = opts.baseY()
    const cx = (x0 + x1) / 2
    const cy = (y0 + y1) / 2
    const span = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0) / aspect, 1e-6)
    return { cx, cy, span: span * 1.04 }
  })

  const spanX = computed(() => baseRect.value.span / zoom.value)
  const spanY = computed(() => spanX.value * aspect)

  const xMin = computed(() => baseRect.value.cx + panX.value - spanX.value / 2)
  const xMax = computed(() => baseRect.value.cx + panX.value + spanX.value / 2)
  const yMin = computed(() => baseRect.value.cy + panY.value - spanY.value / 2)
  const yMax = computed(() => baseRect.value.cy + panY.value + spanY.value / 2)

  function px(x: number) {
    return opts.plot.left + ((x - xMin.value) / spanX.value) * plotW
  }
  function py(y: number) {
    return opts.plot.bottom - ((y - yMin.value) / spanY.value) * plotH
  }

  function zoomIn() {
    zoom.value = Math.min(opts.maxZoom ?? 8, +(zoom.value * 1.25).toFixed(2))
  }
  function zoomOut() {
    zoom.value = Math.max(opts.minZoom ?? 0.25, +(zoom.value / 1.25).toFixed(2))
  }
  function reset() {
    zoom.value = 1
    panX.value = 0
    panY.value = 0
  }
  /** 把指定区域作为新的中心视图（保持等比）。 */
  function fit(box: GraphBox) {
    const w = Math.max(1e-6, box.xMax - box.xMin)
    const h = Math.max(1e-6, box.yMax - box.yMin)
    const want = Math.max(w, h / aspect) * 1.06
    const next = baseRect.value.span / want
    zoom.value = Math.min(opts.maxZoom ?? 8, Math.max(opts.minZoom ?? 0.25, +next.toFixed(4)))
    panX.value = (box.xMin + box.xMax) / 2 - baseRect.value.cx
    panY.value = (box.yMin + box.yMax) / 2 - baseRect.value.cy
  }
  function onWheel(e: WheelEvent) {
    if (e.deltaY < 0) zoomIn()
    else zoomOut()
  }

  let drag: { x: number; y: number; panX: number; panY: number } | null = null

  function onPanStart(e: PointerEvent) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag = { x: e.clientX, y: e.clientY, panX: panX.value, panY: panY.value }
    dragging.value = true
    try {
      ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
    } catch {
      /* 忽略不支持指针捕获的环境 */
    }
  }

  function onPanMove(e: PointerEvent) {
    if (!drag) return
    const el = e.currentTarget as Element
    const rect = el.getBoundingClientRect()
    const ratio = rect.width > 0 ? opts.viewWidth / rect.width : 1
    const unitPerPx = (spanX.value / plotW) * ratio
    panX.value = drag.panX - (e.clientX - drag.x) * unitPerPx
    panY.value = drag.panY + (e.clientY - drag.y) * unitPerPx
  }

  function onPanEnd(e: PointerEvent) {
    if (!drag) return
    drag = null
    dragging.value = false
    try {
      ;(e.currentTarget as Element).releasePointerCapture(e.pointerId)
    } catch {
      /* 忽略 */
    }
  }

  return {
    zoom,
    dragging,
    xMin,
    xMax,
    yMin,
    yMax,
    spanX,
    spanY,
    px,
    py,
    zoomIn,
    zoomOut,
    reset,
    fit,
    onWheel,
    onPanStart,
    onPanMove,
    onPanEnd
  }
}
