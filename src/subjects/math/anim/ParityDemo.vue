<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, fmt } from './graphTicks'

type Mode = 'odd' | 'even'
const mode = ref<Mode>('odd')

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
  baseX: () => [-3, 3],
  baseY: () => (mode.value === 'odd' ? [-4, 4] : [-1, 9]),
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

watch(mode, () => reset())

function pathOf(fn: (x: number) => number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 400; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 400
    const y = fn(x)
    if (y < yMin.value || y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x).toFixed(1)} ${py(y).toFixed(1)} `
    pen = true
  }
  return d
}

const path = computed(() => (mode.value === 'odd' ? pathOf((x) => x * x * x) : pathOf((x) => x * x)))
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

const title = computed(() => (mode.value === 'odd' ? '奇函数：f(−x)=−f(x)' : '偶函数：f(−x)=f(x)'))
const example = computed(() => (mode.value === 'odd' ? 'y = x³' : 'y = x²'))

function fitView() {
  if (mode.value === 'odd') {
    fit({ xMin: -2.5, xMax: 2.5, yMin: -2.5, yMax: 2.5 })
  } else {
    fit({ xMin: -3, xMax: 3, yMin: -1, yMax: 8 })
  }
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">奇偶性与图像对称</span>
      <span class="sub">{{ title }}</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'odd' }" @click="mode = 'odd'">奇函数 y=x³</button>
      <button :class="{ on: mode === 'even' }" @click="mode = 'even'">偶函数 y=x²</button>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="奇偶性图像"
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

      <text :x="GRAPH_PLOT.left + 8" :y="GRAPH_PLOT.top + 14" font-size="12" fill="#93c5fd">{{ example }}</text>
      <text :x="GRAPH_PLOT.right + 4" :y="axisScreenY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="axisScreenX + 5" :y="GRAPH_PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>
      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3">
        <title>{{ example }}</title>
      </path>

      <g v-if="mode === 'odd'">
        <line :x1="px(1)" :y1="py(1)" :x2="px(-1)" :y2="py(-1)" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4">
          <title>关于原点对称的对应点</title>
        </line>
        <circle :cx="px(1)" :cy="py(1)" r="4" fill="#fbbf24">
          <title>点 (1,1)</title>
        </circle>
        <circle :cx="px(-1)" :cy="py(-1)" r="4" fill="#fbbf24">
          <title>点 (−1,−1)</title>
        </circle>
        <text :x="px(1) + 6" :y="py(1) - 6" font-size="11" fill="#fbbf24">(1,1)</text>
        <text :x="px(-1) - 52" :y="py(-1) - 6" font-size="11" fill="#fbbf24">(−1,−1)</text>
      </g>
      <g v-else>
        <line :x1="px(1)" :y1="py(1)" :x2="px(-1)" :y2="py(1)" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4">
          <title>关于 y 轴对称的对应点</title>
        </line>
        <circle :cx="px(1)" :cy="py(1)" r="4" fill="#fbbf24">
          <title>点 (1,1)</title>
        </circle>
        <circle :cx="px(-1)" :cy="py(1)" r="4" fill="#fbbf24">
          <title>点 (−1,1)</title>
        </circle>
        <text :x="px(1) + 6" :y="py(1) - 6" font-size="11" fill="#fbbf24">(1,1)</text>
        <text :x="px(-1) - 52" :y="py(1) - 6" font-size="11" fill="#fbbf24">(−1,1)</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="note">
      {{ example }}：{{ mode === 'odd' ? '图像关于原点对称' : '图像关于 y 轴对称' }}。判断前先看定义域是否关于原点对称。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12.5px; color: #fbbf24; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; touch-action: pan-y; cursor: grab; user-select: none; }
svg.dragging { cursor: grabbing; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
