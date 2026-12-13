<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, fmt } from './graphTicks'

type Mode = 'translate' | 'axis' | 'center'

const mode = ref<Mode>('translate')
const h = ref(2)
const k = ref(1)
const a = ref(1)
const b = ref(0)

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
  baseY: () => [-2, 7],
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

const baseFn = (x: number) => x * x
const movedFn = (x: number) => (x - h.value) * (x - h.value) + k.value
const axisFn = (x: number) => (x - a.value) * (x - a.value)
const centerFn = (x: number) => Math.pow(x - a.value, 3) + b.value

const basePath = computed(() => pathOf(baseFn))
const movedPath = computed(() => pathOf(movedFn))
const axisPath = computed(() => pathOf(axisFn))
const centerPath = computed(() => pathOf(centerFn))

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

const summary = computed(() => {
  if (mode.value === 'translate') {
    return `y=(x−${fmt(h.value)})²+${fmt(k.value)}：${h.value >= 0 ? '右' : '左'}移 ${fmt(Math.abs(h.value))}，${k.value >= 0 ? '上' : '下'}移 ${fmt(Math.abs(k.value))}`
  }
  if (mode.value === 'axis') {
    return `关于直线 x=${fmt(a.value)} 对称；对称轴是竖直虚线`
  }
  return `关于点 (${fmt(a.value)},${fmt(b.value)}) 中心对称`
})

watch(mode, () => reset())

function fitView() {
  if (mode.value === 'translate') {
    fit({ xMin: h.value - 3.5, xMax: h.value + 3.5, yMin: k.value - 2, yMax: k.value + 4 })
  } else if (mode.value === 'axis') {
    fit({ xMin: a.value - 3, xMax: a.value + 3, yMin: -1, yMax: 6 })
  } else {
    fit({ xMin: a.value - 3, xMax: a.value + 3, yMin: b.value - 3, yMax: b.value + 3 })
  }
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">轴对称、中心对称与平移</span>
      <span class="sub">拖动参数观察图像</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'translate' }" @click="mode = 'translate'">平移</button>
      <button :class="{ on: mode === 'axis' }" @click="mode = 'axis'">轴对称</button>
      <button :class="{ on: mode === 'center' }" @click="mode = 'center'">中心对称</button>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="对称与平移"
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

      <text :x="GRAPH_PLOT.right + 4" :y="axisScreenY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="axisScreenX + 5" :y="GRAPH_PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>

      <template v-if="mode === 'translate'">
        <path :d="basePath" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4">
          <title>y = x²（原图）</title>
        </path>
        <path :d="movedPath" fill="none" stroke="#60a5fa" stroke-width="3">
          <title>y = (x−{{ fmt(h) }})² + {{ fmt(k) }}</title>
        </path>
        <circle :cx="px(h)" :cy="py(k)" r="5" fill="#fbbf24">
          <title>顶点：({{ fmt(h) }}, {{ fmt(k) }})</title>
        </circle>
        <text :x="px(h) + 7" :y="py(k) - 7" font-size="11" fill="#fbbf24">顶点({{ fmt(h) }},{{ fmt(k) }})</text>
      </template>

      <template v-else-if="mode === 'axis'">
        <line :x1="px(a)" :y1="GRAPH_PLOT.top" :x2="px(a)" :y2="GRAPH_PLOT.bottom" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4">
          <title>对称轴：x = {{ fmt(a) }}</title>
        </line>
        <text :x="px(a) + 5" :y="GRAPH_PLOT.top + 14" font-size="11" fill="#fbbf24">x={{ fmt(a) }}</text>
        <path :d="axisPath" fill="none" stroke="#60a5fa" stroke-width="3">
          <title>y = (x−{{ fmt(a) }})²</title>
        </path>
        <circle :cx="px(a)" :cy="py(0)" r="5" fill="#fbbf24">
          <title>顶点：({{ fmt(a) }}, 0)</title>
        </circle>
        <text :x="px(a) + 7" :y="py(0) - 8" font-size="11" fill="#fbbf24">顶点({{ fmt(a) }},0)</text>
      </template>

      <template v-else>
        <line :x1="px(a)" :y1="GRAPH_PLOT.top" :x2="px(a)" :y2="GRAPH_PLOT.bottom" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 4">
          <title>对称中心横坐标：x = {{ fmt(a) }}</title>
        </line>
        <line :x1="GRAPH_PLOT.left" :y1="py(b)" :x2="GRAPH_PLOT.right" :y2="py(b)" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 4">
          <title>对称中心纵坐标：y = {{ fmt(b) }}</title>
        </line>
        <path :d="centerPath" fill="none" stroke="#60a5fa" stroke-width="3">
          <title>y = (x−{{ fmt(a) }})³ + {{ fmt(b) }}</title>
        </path>
        <circle :cx="px(a)" :cy="py(b)" r="5" fill="#fbbf24">
          <title>对称中心：({{ fmt(a) }}, {{ fmt(b) }})</title>
        </circle>
        <text :x="px(a) + 7" :y="py(b) - 8" font-size="11" fill="#fbbf24">中心({{ fmt(a) }},{{ fmt(b) }})</text>
      </template>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="summary">{{ summary }}</div>

    <div class="sliders">
      <template v-if="mode === 'translate'">
        <label><span>h = {{ h }}</span><input v-model.number="h" type="range" min="-3" max="3" step="0.5" /></label>
        <label><span>k = {{ k }}</span><input v-model.number="k" type="range" min="-3" max="3" step="0.5" /></label>
      </template>
      <template v-else-if="mode === 'axis'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-3" max="3" step="0.5" /></label>
      </template>
      <template v-else>
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-3" max="3" step="0.5" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-3" max="3" step="0.5" /></label>
      </template>
    </div>

    <div class="note">
      轴对称看直线 x=a；中心对称看点 (a,b)；平移口诀“左加右减，上加下减”。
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
.summary { margin-top: 10px; font-size: 12.5px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 100px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
