<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, fmt, fmtQuadraticRoot } from './graphTicks'

const a = ref(1)
const b = ref(-2)
const c = ref(-3)

const BASE_X_MIN = -5
const BASE_X_MAX = 5

const delta = computed(() => b.value * b.value - 4 * a.value * c.value)
const roots = computed(() => {
  if (delta.value < 0 || a.value === 0) return []
  if (delta.value === 0) return [-b.value / (2 * a.value)]
  return [
    (-b.value - Math.sqrt(delta.value)) / (2 * a.value),
    (-b.value + Math.sqrt(delta.value)) / (2 * a.value)
  ].sort((x, y) => x - y)
})

const baseY = computed<[number, number]>(() => {
  if (a.value === 0) {
    return [Math.min(-2, c.value) - 2, Math.max(2, c.value) + 2]
  }
  const vx = -b.value / (2 * a.value)
  const vy = a.value * vx * vx + b.value * vx + c.value
  return [Math.min(vy, 0) - 1, Math.max(vy, 0) + 3]
})

const {
  zoom,
  dragging,
  xMin,
  xMax,
  yMin,
  yMax,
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
} = useEqualAxes({
  baseX: () => [BASE_X_MIN, BASE_X_MAX],
  baseY: () => baseY.value,
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

const path = computed(() => {
  let d = ''
  let pen = false
  for (let i = 0; i <= 300; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 300
    const y = a.value * x * x + b.value * x + c.value
    if (y < yMin.value || y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x).toFixed(1)} ${py(y).toFixed(1)} `
    pen = true
  }
  return d
})

const axisScreenY = computed(() => Math.min(GRAPH_PLOT.bottom, Math.max(GRAPH_PLOT.top, py(0))))
const axisScreenX = computed(() => Math.min(GRAPH_PLOT.right, Math.max(GRAPH_PLOT.left, px(0))))
const yLabelX = computed(() =>
  axisScreenX.value < GRAPH_PLOT.left + 42 ? axisScreenX.value + 6 : axisScreenX.value - 6
)
const yLabelAnchor = computed(() =>
  axisScreenX.value < GRAPH_PLOT.left + 42 ? 'start' : 'end'
)

const xTicks = computed(() => makeTicks(xMin.value, xMax.value))
const yTicks = computed(() => makeTicks(yMin.value, yMax.value))

const vertex = computed(() => {
  if (a.value === 0) return null
  const x = -b.value / (2 * a.value)
  const y = a.value * x * x + b.value * x + c.value
  return { x, y }
})

const symmetryX = computed(() => (a.value === 0 ? null : -b.value / (2 * a.value)))

function fitView() {
  const vx = vertex.value?.x ?? 0
  const vy = vertex.value?.y ?? c.value
  fit({
    xMin: vx - 3.5,
    xMax: vx + 3.5,
    yMin: Math.min(vy, 0) - 2,
    yMax: Math.max(vy, 0) + 3
  })
}

interface Pt {
  x: number
  y: number
  label: string
}

const points = computed<Pt[]>(() => {
  const out: Pt[] = []
  const push = (x: number, y: number, label: string) => {
    if (
      Number.isFinite(x) &&
      Number.isFinite(y) &&
      x >= xMin.value &&
      x <= xMax.value &&
      y >= yMin.value &&
      y <= yMax.value
    ) {
      out.push({ x, y, label })
    }
  }
  if (vertex.value) push(vertex.value.x, vertex.value.y, `顶点(${fmt(vertex.value.x)},${fmt(vertex.value.y)})`)
  const sqrtD = Math.sqrt(delta.value)
  const plusRoot = (-b.value + sqrtD) / (2 * a.value)
  roots.value.forEach((r) => {
    const isPlus = Math.abs(r - plusRoot) < 1e-9
    push(r, 0, `零点(${fmtQuadraticRoot(a.value, b.value, c.value, isPlus) ?? fmt(r)},0)`)
  })
  push(0, c.value, `(0,${fmt(c.value)})`)
  return out
})

const rootLabels = computed(() => {
  if (!roots.value.length) return []
  const sqrtD = Math.sqrt(delta.value)
  const plusRoot = (-b.value + sqrtD) / (2 * a.value)
  return roots.value.map(
    (r) => fmtQuadraticRoot(a.value, b.value, c.value, Math.abs(r - plusRoot) < 1e-9) ?? fmt(r)
  )
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">二次函数与判别式</span>
      <span class="sub">观察图像与 x 轴的交点</span>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="二次函数判别式"
      :class="{ dragging }"
      @wheel.prevent="onWheel"
      @pointerdown="onPanStart"
      @pointermove="onPanMove"
      @pointerup="onPanEnd"
      @pointercancel="onPanEnd"
    >
      <g stroke="#1e293b" stroke-width="1">
        <line v-for="t in xTicks" :key="'v' + t" :x1="px(t)" :y1="GRAPH_PLOT.top" :x2="px(t)" :y2="GRAPH_PLOT.bottom" />
        <line v-for="t in yTicks" :key="'h' + t" :x1="GRAPH_PLOT.left" :y1="py(t)" :x2="GRAPH_PLOT.right" :y2="py(t)" />
      </g>

      <line :x1="GRAPH_PLOT.left" :y1="axisScreenY" :x2="GRAPH_PLOT.right" :y2="axisScreenY" stroke="#64748b" stroke-width="1.5" />
      <line :x1="axisScreenX" :y1="GRAPH_PLOT.top" :x2="axisScreenX" :y2="GRAPH_PLOT.bottom" stroke="#64748b" stroke-width="1.5" />

      <g font-size="10" fill="#94a3b8">
        <text v-for="t in xTicks" :key="'xt' + t" :x="px(t)" :y="Math.min(GRAPH_PLOT.bottom - 2, axisScreenY + 14)" text-anchor="middle">{{ fmt(t) }}</text>
        <text v-for="t in yTicks" :key="'yt' + t" :x="yLabelX" :y="py(t) + 3" :text-anchor="yLabelAnchor">{{ fmt(t) }}</text>
      </g>

      <line
        v-if="symmetryX !== null && symmetryX >= xMin && symmetryX <= xMax"
        :x1="px(symmetryX)"
        :y1="GRAPH_PLOT.top"
        :x2="px(symmetryX)"
        :y2="GRAPH_PLOT.bottom"
        stroke="#fbbf24"
        stroke-width="1.3"
        stroke-dasharray="5 4"
      >
        <title>对称轴：x = {{ fmt(symmetryX) }}</title>
      </line>
      <text
        v-if="symmetryX !== null && symmetryX >= xMin && symmetryX <= xMax"
        :x="px(symmetryX) + 4"
        :y="GRAPH_PLOT.top + 12"
        font-size="10"
        fill="#fbbf24"
      >
        对称轴 x={{ fmt(symmetryX) }}
      </text>

      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3">
        <title>二次函数图像</title>
      </path>

      <g>
        <circle v-for="p in points" :key="'p' + p.x + p.label" :cx="px(p.x)" :cy="py(p.y)" r="4" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
          <title>点：{{ p.label }}</title>
        </circle>
        <text v-for="p in points" :key="'pt' + p.x + p.label" :x="px(p.x) + 6" :y="py(p.y) - 6" font-size="10" fill="#fbbf24">{{ p.label }}</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="summary">
      Δ = b²−4ac = {{ delta }} ·
      {{ roots.length === 0 ? '无实根' : roots.length === 1 ? '两个相等实根' : '两个不等实根' }}
      <span v-if="roots.length"> · x = {{ rootLabels.join('，') }}</span>
    </div>

    <div class="sliders">
      <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-2" max="2" step="0.1" /></label>
      <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-5" max="5" step="0.5" /></label>
      <label><span>c = {{ c }}</span><input v-model.number="c" type="range" min="-5" max="5" step="0.5" /></label>
    </div>

    <div class="note">
      Δ>0：两个交点；Δ=0：一个交点；Δ<0：没有交点。a 决定开口方向。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; touch-action: pan-y; cursor: grab; user-select: none; }
svg.dragging { cursor: grabbing; }
.summary { margin-top: 10px; font-size: 12.5px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; }
</style>
