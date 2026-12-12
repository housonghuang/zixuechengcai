<script setup lang="ts">
import { computed, ref } from 'vue'
import { useViewport } from './useViewport'
import GraphZoomBar from './GraphZoomBar.vue'

const base = ref(2)

const LEFT = 70
const RIGHT = 600
const TOP = 30
const BOTTOM = 290

const {
  zoom,
  xMin,
  xMax,
  yMin,
  yMax,
  zoomIn,
  zoomOut,
  reset,
  onWheel
} = useViewport(() => [-2, 4], () => [-2, 8])

function px(x: number) {
  return LEFT + ((x - xMin.value) / (xMax.value - xMin.value)) * (RIGHT - LEFT)
}
function py(y: number) {
  return BOTTOM - ((y - yMin.value) / (yMax.value - yMin.value)) * (BOTTOM - TOP)
}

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

const yAxis = computed(() => py(0))
const xAxis = computed(() => px(0))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">指数函数与对数函数</span>
      <span class="sub">互为反函数，图像关于 y=x 对称</span>
    </div>

    <svg viewBox="0 0 640 340" role="img" aria-label="指数对数图像" @wheel.prevent="onWheel">
      <line :x1="LEFT" :y1="yAxis" :x2="RIGHT" :y2="yAxis" stroke="#64748b" stroke-width="1.5" />
      <line :x1="xAxis" :y1="TOP" :x2="xAxis" :y2="BOTTOM" stroke="#64748b" stroke-width="1.5" />
      <path :d="linePath" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="5 4" />
      <path :d="expPath" fill="none" stroke="#60a5fa" stroke-width="3" />
      <path :d="logPath" fill="none" stroke="#f472b6" stroke-width="3" />

      <text :x="RIGHT + 4" :y="yAxis + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="xAxis + 5" :y="TOP + 2" font-size="11" fill="#94a3b8">y</text>

      <g font-size="11">
        <rect x="80" y="42" width="160" height="24" rx="6" fill="#0b1220" />
        <line x1="90" y1="54" x2="110" y2="54" stroke="#60a5fa" stroke-width="3" />
        <text x="116" y="58" fill="#bfdbfe">y = a^x</text>
        <line x1="190" y1="54" x2="210" y2="54" stroke="#f472b6" stroke-width="3" />
        <text x="216" y="58" fill="#fbcfe8">y = log_a x</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" />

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
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.slider { margin-top: 10px; }
.slider label { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
