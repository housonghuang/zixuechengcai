<script setup lang="ts">
import { computed, ref } from 'vue'
import { useViewport } from './useViewport'
import GraphZoomBar from './GraphZoomBar.vue'

const amp = ref(1)
const omega = ref(1)
const phi = ref(0)

const LEFT = 64
const RIGHT = 604
const TOP = 30
const BOTTOM = 280
const BASE_X_MIN = -Math.PI * 2
const BASE_X_MAX = Math.PI * 2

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
} = useViewport(
  () => [BASE_X_MIN, BASE_X_MAX],
  () => [-3, 3]
)

function px(x: number) {
  return LEFT + ((x - xMin.value) / (xMax.value - xMin.value)) * (RIGHT - LEFT)
}
function py(y: number) {
  return BOTTOM - ((y - yMin.value) / (yMax.value - yMin.value)) * (BOTTOM - TOP)
}

function pathOf(fn: (x: number) => number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 480; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 480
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

const basePath = computed(() => pathOf((x) => Math.sin(x)))
const transformedPath = computed(() => pathOf((x) => amp.value * Math.sin(omega.value * x + phi.value)))
const axisY = computed(() => py(0))

function fmt(v: number) {
  return v.toFixed(2)
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">y = A sin(ωx + φ)</span>
      <span class="sub">虚线为 y = sin x</span>
    </div>

    <svg viewBox="0 0 640 310" role="img" aria-label="三角函数变换" @wheel.prevent="onWheel">
      <line :x1="LEFT" :y1="axisY" :x2="RIGHT" :y2="axisY" stroke="#64748b" stroke-width="1.5" />
      <line :x1="px(0)" :y1="TOP" :x2="px(0)" :y2="BOTTOM" stroke="#64748b" stroke-width="1.5" />
      <path :d="basePath" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" />
      <path :d="transformedPath" fill="none" stroke="#60a5fa" stroke-width="3" />
      <text :x="RIGHT + 4" :y="axisY + 4" font-size="11" fill="#94a3b8">x</text>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" />

    <div class="summary">
      振幅 A = {{ amp }} · 周期 T = {{ fmt((2 * Math.PI) / Math.abs(omega || 1)) }} · 初相 φ = {{ phi }}
    </div>

    <div class="sliders">
      <label><span>A = {{ amp }}</span><input v-model.number="amp" type="range" min="-3" max="3" step="0.25" /></label>
      <label><span>ω = {{ omega }}</span><input v-model.number="omega" type="range" min="0.5" max="3" step="0.25" /></label>
      <label><span>φ = {{ phi }}</span><input v-model.number="phi" type="range" min="-3.14" max="3.14" step="0.1" /></label>
    </div>

    <div class="note">
      A 决定振幅，ω 决定周期，φ 决定左右平移。先伸缩后平移时，平移量要除以 ω。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.summary { margin-top: 10px; font-size: 12.5px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
