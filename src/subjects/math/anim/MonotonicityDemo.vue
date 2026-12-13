<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, fmt } from './graphTicks'

type Mode = 'increasing' | 'decreasing'
const mode = ref<Mode>('increasing')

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
  baseX: () => [-3.5, 3.5],
  baseY: () => [-3, 3],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

function f(x: number) {
  return x * x * x - 3 * x
}

const path = computed(() => {
  let d = ''
  let pen = false
  for (let i = 0; i <= 400; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 400
    const y = f(x)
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

const points = computed(() => {
  const out: { x: number; y: number; label: string }[] = []
  const push = (x: number, y: number, label: string) => {
    if (x >= xMin.value && x <= xMax.value && y >= yMin.value && y <= yMax.value) {
      out.push({ x, y, label })
    }
  }
  push(-1, 2, `极大值(${fmt(-1)},${fmt(2)})`)
  push(1, -2, `极小值(${fmt(1)},${fmt(-2)})`)
  return out
})

const vGuides = computed(() => {
  const arr: { x: number; label: string }[] = []
  for (const x of [-1, 1]) {
    if (x >= xMin.value && x <= xMax.value) arr.push({ x, label: `x=${fmt(x)}` })
  }
  return arr
})

const title = computed(() =>
  mode.value === 'increasing'
    ? '增区间：f′(x)>0，图像上升'
    : '减区间：f′(x)<0，图像下降'
)

function fitView() {
  fit({ xMin: -2.5, xMax: 2.5, yMin: -2.5, yMax: 2.5 })
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">函数的单调性</span>
      <span class="sub">以 f(x)=x³−3x 为例</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'increasing' }" @click="mode = 'increasing'">看增区间</button>
      <button :class="{ on: mode === 'decreasing' }" @click="mode = 'decreasing'">看减区间</button>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="单调性"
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

      <rect
        v-if="mode === 'increasing'"
        :x="px(-3)"
        :y="GRAPH_PLOT.top"
        :width="px(-1) - px(-3)"
        :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top"
        fill="#3b82f6"
        opacity="0.16"
      />
      <rect
        v-if="mode === 'increasing'"
        :x="px(1)"
        :y="GRAPH_PLOT.top"
        :width="px(3) - px(1)"
        :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top"
        fill="#3b82f6"
        opacity="0.16"
      />
      <rect
        v-if="mode === 'decreasing'"
        :x="px(-1)"
        :y="GRAPH_PLOT.top"
        :width="px(1) - px(-1)"
        :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top"
        fill="#f472b6"
        opacity="0.16"
      />

      <line
        v-for="g in vGuides"
        :key="'g' + g.x"
        :x1="px(g.x)"
        :y1="GRAPH_PLOT.top"
        :x2="px(g.x)"
        :y2="GRAPH_PLOT.bottom"
        stroke="#fbbf24"
        stroke-width="1.2"
        stroke-dasharray="5 4"
      >
        <title>关键线：{{ g.label }}</title>
      </line>
      <text v-for="g in vGuides" :key="'gt' + g.x" :x="px(g.x) + 4" :y="GRAPH_PLOT.top + 12" font-size="10" fill="#fbbf24">{{ g.label }}</text>

      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3">
        <title>f(x) = x³ − 3x</title>
      </path>

      <g>
        <circle v-for="p in points" :key="'p' + p.x" :cx="px(p.x)" :cy="py(p.y)" r="4" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
          <title>点：{{ p.label }}</title>
        </circle>
        <text v-for="p in points" :key="'pt' + p.x" :x="px(p.x) + 7" :y="py(p.y) - 7" font-size="10" fill="#fbbf24">{{ p.label }}</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="summary">{{ title }}</div>
    <div class="note">
      f′(x)=3x²−3。f′(x)>0 的区间为 (−∞,−1) 和 (1,+∞)；f′(x)<0 的区间为 (−1,1)。两个单调区间要分开写，不能并。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; touch-action: pan-y; cursor: grab; user-select: none; }
svg.dragging { cursor: grabbing; }
.summary { margin-top: 10px; font-size: 12.5px; color: #fbbf24; }
.note { margin-top: 6px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
