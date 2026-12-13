<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, fmt, fmtQuadraticRoot } from './graphTicks'

const a = ref(0.6)
const b = ref(0)
const c = ref(-2)

const vertexPoint = computed(() => {
  if (a.value === 0) return null
  const x = -b.value / (2 * a.value)
  return { x, y: a.value * x * x + b.value * x + c.value }
})

const baseY = computed<[number, number]>(() => {
  const vy = vertexPoint.value?.y ?? c.value
  return [Math.min(vy, 0) - 2, Math.max(vy, 0) + 4]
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
  baseX: () => [-4, 4],
  baseY: () => baseY.value,
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

const path = computed(() => {
  let d = ''
  let pen = false
  for (let i = 0; i <= 240; i++) {
    const x = xMin.value + (i / 240) * (xMax.value - xMin.value)
    const y = a.value * x * x + b.value * x + c.value
    // 超出纵轴范围时断开曲线，避免在上下边界被截断成多余横线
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
  axisScreenX.value < GRAPH_PLOT.left + 36 ? axisScreenX.value + 5 : axisScreenX.value - 5
)
const yLabelAnchor = computed(() =>
  axisScreenX.value < GRAPH_PLOT.left + 36 ? 'start' : 'end'
)

const xTicks = computed(() => makeTicks(xMin.value, xMax.value))
const yTicks = computed(() => makeTicks(yMin.value, yMax.value))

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
  if (a.value !== 0) {
    const vx = -b.value / (2 * a.value)
    const vy = a.value * vx * vx + b.value * vx + c.value
    push(vx, vy, `顶点(${fmt(vx)},${fmt(vy)})`)
    const d = b.value * b.value - 4 * a.value * c.value
    if (d >= 0) {
      const r1 = (-b.value - Math.sqrt(d)) / (2 * a.value)
      const r2 = (-b.value + Math.sqrt(d)) / (2 * a.value)
      push(r1, 0, `零点(${fmtQuadraticRoot(a.value, b.value, c.value, false) ?? fmt(r1)},0)`)
      if (Math.abs(r2 - r1) > 1e-9) {
        push(r2, 0, `零点(${fmtQuadraticRoot(a.value, b.value, c.value, true) ?? fmt(r2)},0)`)
      }
    }
  }
  push(0, c.value, `(0,${fmt(c.value)})`)
  return out
})

const symmetryX = computed(() => (a.value === 0 ? null : -b.value / (2 * a.value)))

const equation = computed(() => {
  const term = (n: number) => (n >= 0 ? `+ ${n.toFixed(1)}` : `- ${Math.abs(n).toFixed(1)}`)
  return `y = ${a.value.toFixed(1)}x² ${term(b.value)}x ${term(c.value)}`
})

function fitView() {
  const vx = vertexPoint.value?.x ?? 0
  const vy = vertexPoint.value?.y ?? c.value
  fit({
    xMin: vx - 3.5,
    xMax: vx + 3.5,
    yMin: Math.min(vy, 0) - 2,
    yMax: Math.max(vy, 0) + 4
  })
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">二次函数图像</span>
      <span class="eq">{{ equation }}</span>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="二次函数图像"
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

      <line :x1="GRAPH_PLOT.left" :y1="axisScreenY" :x2="GRAPH_PLOT.right" :y2="axisScreenY" stroke="#475569" stroke-width="1.5" />
      <line :x1="axisScreenX" :y1="GRAPH_PLOT.top" :x2="axisScreenX" :y2="GRAPH_PLOT.bottom" stroke="#475569" stroke-width="1.5" />

      <g font-size="10" fill="#64748b">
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

      <path :d="path" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round">
        <title>{{ equation }}</title>
      </path>

      <g>
        <circle v-for="p in points" :key="'p' + p.x + p.label" :cx="px(p.x)" :cy="py(p.y)" r="4" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
          <title>点：{{ p.label }}</title>
        </circle>
        <text v-for="p in points" :key="'pt' + p.x + p.label" :x="px(p.x) + 6" :y="py(p.y) - 6" font-size="10" fill="#fbbf24">{{ p.label }}</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="controls">
      <label>
        <span>a = {{ a.toFixed(1) }}</span>
        <input v-model.number="a" type="range" min="-2" max="2" step="0.1" />
      </label>
      <label>
        <span>b = {{ b.toFixed(1) }}</span>
        <input v-model.number="b" type="range" min="-6" max="6" step="0.5" />
      </label>
      <label>
        <span>c = {{ c.toFixed(1) }}</span>
        <input v-model.number="c" type="range" min="-8" max="8" step="0.5" />
      </label>
    </div>

    <p class="note">拖动滑块观察 a、b、c 对开口方向、对称轴和顶点的影响。</p>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #d8b4fe;
  font-size: 15px;
}
.eq {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  color: #e9d5ff;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  touch-action: pan-y;
  cursor: grab; user-select: none;
}
svg.dragging {
  cursor: grabbing;
}
.controls {
  margin-top: 12px;
  display: grid;
  gap: 8px;
}
.controls label {
  display: grid;
  grid-template-columns: 90px 1fr;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #a855f7;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
