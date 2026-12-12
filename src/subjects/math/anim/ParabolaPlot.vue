<script setup lang="ts">
import { computed, ref } from 'vue'
import { useViewport } from './useViewport'
import GraphZoomBar from './GraphZoomBar.vue'

const a = ref(0.6)
const b = ref(0)
const c = ref(-2)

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
} = useViewport(() => [-6, 6], () => [-8, 12])

function px(x: number) {
  return 24 + ((x - xMin.value) / (xMax.value - xMin.value)) * 352
}
function py(y: number) {
  return 300 - ((y - yMin.value) / (yMax.value - yMin.value)) * 260
}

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

const axisX = computed(() => py(0))
const axisY = computed(() => px(0))

const equation = computed(() => {
  const term = (n: number) => (n >= 0 ? `+ ${n.toFixed(1)}` : `- ${Math.abs(n).toFixed(1)}`)
  return `y = ${a.value.toFixed(1)}x² ${term(b.value)}x ${term(c.value)}`
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">二次函数图像</span>
      <span class="eq">{{ equation }}</span>
    </div>

    <svg viewBox="0 0 400 320" role="img" aria-label="二次函数图像" @wheel.prevent="onWheel">
      <!-- 坐标轴 -->
      <line x1="24" :y1="axisX" x2="376" :y2="axisX" stroke="#475569" stroke-width="1.5" />
      <line :x1="axisY" y1="40" :x2="axisY" y2="300" stroke="#475569" stroke-width="1.5" />
      <!-- 刻度 -->
      <text :x="px(-4)" :y="axisX + 16" text-anchor="middle" font-size="10" fill="#64748b">-4</text>
      <text :x="px(4)" :y="axisX + 16" text-anchor="middle" font-size="10" fill="#64748b">4</text>
      <text :x="axisY - 8" :y="py(8)" text-anchor="end" font-size="10" fill="#64748b">8</text>
      <text :x="axisY - 8" :y="py(-4)" text-anchor="end" font-size="10" fill="#64748b">-4</text>

      <!-- 抛物线 -->
      <path :d="path" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round" />
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" />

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
