<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, fmt } from './graphTicks'

const base = ref(2)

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
  baseX: () => [-2, 4],
  baseY: () => [-1, 8],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

function pathOf(fn: (x: number) => number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 400; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 400
    const y = fn(x)
    if (!Number.isFinite(y) || y < yMin.value || y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x).toFixed(1)} ${py(y).toFixed(1)} `
    pen = true
  }
  return d
}

const expPath = computed(() => pathOf((x) => Math.pow(base.value, x)))
const logPath = computed(() => pathOf((x) => (x > 0 ? Math.log(x) / Math.log(base.value) : NaN)))
const linePath = computed(() => pathOf((x) => x))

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

const points = computed(() => {
  const out: { x: number; y: number; label: string }[] = []
  const push = (x: number, y: number, label: string) => {
    if (
      x >= xMin.value &&
      x <= xMax.value &&
      y >= yMin.value &&
      y <= yMax.value
    ) {
      out.push({ x, y, label })
    }
  }
  push(0, 1, '(0,1)')
  push(1, 0, '(1,0)')
  return out
})

function fitView() {
  fit({ xMin: -1.5, xMax: 4, yMin: -1, yMax: 5.5 })
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">指数函数与对数函数</span>
      <span class="sub">互为反函数，图像关于 y=x 对称</span>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="指数对数图像"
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

      <line :x1="GRAPH_PLOT.left" :y1="py(0)" :x2="GRAPH_PLOT.right" :y2="py(0)" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="5 4">
        <title>渐近线：y = 0</title>
      </line>
      <line :x1="px(0)" :y1="GRAPH_PLOT.top" :x2="px(0)" :y2="GRAPH_PLOT.bottom" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="5 4">
        <title>渐近线：x = 0</title>
      </line>
      <text :x="GRAPH_PLOT.right - 4" :y="py(0) - 5" font-size="10" fill="#fbbf24" text-anchor="end">y=0</text>
      <text :x="px(0) + 5" :y="GRAPH_PLOT.top + 12" font-size="10" fill="#fbbf24">x=0</text>

      <path :d="linePath" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="5 4">
        <title>y = x（对称轴）</title>
      </path>
      <path :d="expPath" fill="none" stroke="#60a5fa" stroke-width="3">
        <title>y = {{ base }}^x</title>
      </path>
      <path :d="logPath" fill="none" stroke="#f472b6" stroke-width="3">
        <title>y = log_{{ base }} x</title>
      </path>

      <text :x="GRAPH_PLOT.right + 4" :y="axisScreenY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="axisScreenX + 5" :y="GRAPH_PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>

      <g>
        <circle v-for="p in points" :key="'p' + p.label" :cx="px(p.x)" :cy="py(p.y)" r="4" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
          <title>定点：{{ p.label }}</title>
        </circle>
        <text v-for="p in points" :key="'pt' + p.label" :x="px(p.x) + 6" :y="py(p.y) - 6" font-size="10" fill="#fbbf24">{{ p.label }}</text>
      </g>

      <g font-size="11">
        <rect x="80" y="42" width="160" height="24" rx="6" fill="#0b1220" />
        <line x1="90" y1="54" x2="110" y2="54" stroke="#60a5fa" stroke-width="3" />
        <text x="116" y="58" fill="#bfdbfe">y = a^x</text>
        <line x1="190" y1="54" x2="210" y2="54" stroke="#f472b6" stroke-width="3" />
        <text x="216" y="58" fill="#fbcfe8">y = log_a x</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="slider">
      <label><span>底数 a = {{ base }}</span><input v-model.number="base" type="range" min="1.2" max="4" step="0.1" /></label>
    </div>

    <div class="note">
      指数函数 y=a^x 过 (0,1)，对数函数 y=log_a x 过 (1,0)；底数大于 1 时都单调递增。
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
.slider { margin-top: 10px; }
.slider label { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
