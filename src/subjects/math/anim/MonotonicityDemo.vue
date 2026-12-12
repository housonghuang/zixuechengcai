<script setup lang="ts">
import { computed, ref } from 'vue'
import { useViewport } from './useViewport'
import GraphZoomBar from './GraphZoomBar.vue'

type Mode = 'increasing' | 'decreasing'
const mode = ref<Mode>('increasing')

const LEFT = 60
const RIGHT = 600
const TOP = 30
const BOTTOM = 280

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
} = useViewport(() => [-3, 3], () => [-6, 6])

function px(x: number) {
  return LEFT + ((x - xMin.value) / (xMax.value - xMin.value)) * (RIGHT - LEFT)
}
function py(y: number) {
  return BOTTOM - ((y - yMin.value) / (yMax.value - yMin.value)) * (BOTTOM - TOP)
}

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

const title = computed(() =>
  mode.value === 'increasing'
    ? '增区间：f′(x)>0，图像上升'
    : '减区间：f′(x)<0，图像下降'
)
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

    <svg viewBox="0 0 640 310" role="img" aria-label="单调性" @wheel.prevent="onWheel">
      <line :x1="LEFT" :y1="py(0)" :x2="RIGHT" :y2="py(0)" stroke="#64748b" stroke-width="1.5" />
      <line :x1="px(0)" :y1="TOP" :x2="px(0)" :y2="BOTTOM" stroke="#64748b" stroke-width="1.5" />

      <rect
        v-if="mode === 'increasing'"
        :x="px(-3)"
        :y="TOP"
        :width="px(-1) - px(-3)"
        :height="BOTTOM - TOP"
        fill="#3b82f6"
        opacity="0.16"
      />
      <rect
        v-if="mode === 'increasing'"
        :x="px(1)"
        :y="TOP"
        :width="px(3) - px(1)"
        :height="BOTTOM - TOP"
        fill="#3b82f6"
        opacity="0.16"
      />
      <rect
        v-if="mode === 'decreasing'"
        :x="px(-1)"
        :y="TOP"
        :width="px(1) - px(-1)"
        :height="BOTTOM - TOP"
        fill="#f472b6"
        opacity="0.16"
      />

      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3" />
      <circle :cx="px(-1)" :cy="py(f(-1))" r="4" fill="#fbbf24" />
      <circle :cx="px(1)" :cy="py(f(1))" r="4" fill="#fbbf24" />
      <text :x="px(-1) - 10" :y="py(f(-1)) - 8" font-size="11" fill="#fbbf24">x=−1</text>
      <text :x="px(1) + 6" :y="py(f(1)) - 8" font-size="11" fill="#fbbf24">x=1</text>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" />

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
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.summary { margin-top: 10px; font-size: 12.5px; color: #fbbf24; }
.note { margin-top: 6px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
