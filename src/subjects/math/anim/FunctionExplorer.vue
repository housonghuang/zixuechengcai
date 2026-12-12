<script setup lang="ts">
import { computed, ref } from 'vue'
import { useViewport } from './useViewport'
import GraphZoomBar from './GraphZoomBar.vue'

type Mode = 'quadratic' | 'exponential' | 'log' | 'power' | 'sine'

const mode = ref<Mode>('quadratic')
const a = ref(1)
const b = ref(0)
const c = ref(0)
const base = ref(2)
const alpha = ref(2)
const amp = ref(1)
const omega = ref(1)
const phi = ref(0)

const TABS: { id: Mode; label: string }[] = [
  { id: 'quadratic', label: '二次函数' },
  { id: 'exponential', label: '指数函数' },
  { id: 'log', label: '对数函数' },
  { id: 'power', label: '幂函数' },
  { id: 'sine', label: '正弦型' }
]

const BASE_X_MIN = -6
const BASE_X_MAX = 6

function valueAt(x: number) {
  switch (mode.value) {
    case 'quadratic':
      return a.value * x * x + b.value * x + c.value
    case 'exponential':
      return Math.pow(base.value, x)
    case 'log':
      return x > 0 ? Math.log(x) / Math.log(base.value) : NaN
    case 'power':
      if (x === 0 && alpha.value < 0) return NaN
      if (x < 0 && !Number.isInteger(alpha.value)) return NaN
      return Math.pow(x, alpha.value)
    case 'sine':
      return amp.value * Math.sin(omega.value * x + phi.value)
  }
}

const baseSamples = computed(() => {
  const out: { x: number; y: number }[] = []
  for (let i = 0; i <= 480; i++) {
    const x = BASE_X_MIN + ((BASE_X_MAX - BASE_X_MIN) * i) / 480
    const y = valueAt(x)
    if (Number.isFinite(y)) out.push({ x, y })
  }
  return out
})

const baseYBounds = computed(() => {
  const ys = baseSamples.value.map((p) => p.y).filter((y) => Math.abs(y) < 1e4)
  let min = Math.min(-1, ...ys)
  let max = Math.max(1, ...ys)
  if (max - min < 2) {
    min -= 1
    max += 1
  }
  const pad = (max - min) * 0.12
  return { min: min - pad, max: max + pad }
})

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
  () => [baseYBounds.value.min, baseYBounds.value.max]
)

const samples = computed(() => {
  const out: { x: number; y: number }[] = []
  for (let i = 0; i <= 480; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 480
    const y = valueAt(x)
    if (Number.isFinite(y)) out.push({ x, y })
  }
  return out
})

const PLOT = { left: 64, right: 604, top: 28, bottom: 300 }

function px(x: number) {
  return PLOT.left + ((x - xMin.value) / (xMax.value - xMin.value)) * (PLOT.right - PLOT.left)
}
function py(y: number) {
  return PLOT.bottom - ((y - yMin.value) / (yMax.value - yMin.value)) * (PLOT.bottom - PLOT.top)
}

const path = computed(() => {
  let d = ''
  let pen = false
  for (const p of samples.value) {
    if (p.y < yMin.value || p.y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(p.x).toFixed(1)} ${py(p.y).toFixed(1)} `
    pen = true
  }
  return d
})

const axisY = computed(() => {
  const y = yMin.value <= 0 && yMax.value >= 0 ? 0 : yMin.value
  return py(y)
})

const formula = computed(() => {
  switch (mode.value) {
    case 'quadratic':
      return `y = ${a.value}x² ${b.value >= 0 ? '+' : '−'} ${Math.abs(b.value)}x ${c.value >= 0 ? '+' : '−'} ${Math.abs(c.value)}`
    case 'exponential':
      return `y = ${base.value}^x`
    case 'log':
      return `y = log_${base.value} x`
    case 'power':
      return `y = x^${alpha.value}`
    case 'sine':
      return `y = ${amp.value} sin(${omega.value}x ${phi.value >= 0 ? '+' : '−'} ${Math.abs(phi.value)})`
  }
})

const summary = computed(() => {
  switch (mode.value) {
    case 'quadratic':
      return `对称轴 x = ${(-b.value / (2 * a.value || 1)).toFixed(2)}，${a.value > 0 ? '开口向上，有最小值' : '开口向下，有最大值'}`
    case 'exponential':
      return base.value > 1 ? '底数 > 1：在 R 上单调递增' : '底数在 (0,1)：在 R 上单调递减'
    case 'log':
      return `定义域 x > 0，${base.value > 1 ? '单调递增' : '单调递减'}`
    case 'power':
      return alpha.value > 0 ? '在第一象限单调递增' : '在第一象限单调递减'
    case 'sine':
      return `振幅 ${amp.value}，周期 ${(2 * Math.PI / Math.abs(omega.value || 1)).toFixed(2)}`
  }
})

function preset(m: Mode) {
  mode.value = m
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">函数图像浏览器</span>
      <span class="sub">拖动参数，观察图像变化</span>
    </div>

    <div class="tabs">
      <button
        v-for="t in TABS"
        :key="t.id"
        :class="{ on: mode === t.id }"
        @click="preset(t.id)"
      >
        {{ t.label }}
      </button>
    </div>

    <svg viewBox="0 0 640 340" role="img" aria-label="函数图像" @wheel.prevent="onWheel">
      <g stroke="#1e293b" stroke-width="1">
        <line v-for="i in 11" :key="'v' + i" :x1="px(X_MIN + (i - 1) * 1.2)" :y1="PLOT.top" :x2="px(X_MIN + (i - 1) * 1.2)" :y2="PLOT.bottom" />
        <line v-for="i in 7" :key="'h' + i" x1="PLOT.left" :y1="PLOT.top + (i - 1) * 45" x2="PLOT.right" :y2="PLOT.top + (i - 1) * 45" />
      </g>
      <line :x1="PLOT.left" :y1="axisY" :x2="PLOT.right" :y2="axisY" stroke="#64748b" stroke-width="1.5" />
      <line :x1="px(0)" :y1="PLOT.top" :x2="px(0)" :y2="PLOT.bottom" stroke="#64748b" stroke-width="1.5" />
      <text :x="PLOT.right + 4" :y="axisY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="px(0) + 5" :y="PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>
      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3" />
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" />

    <div class="formula">{{ formula }}</div>
    <div class="summary">{{ summary }}</div>

    <div class="sliders">
      <template v-if="mode === 'quadratic'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-2" max="2" step="0.1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-5" max="5" step="0.5" /></label>
        <label><span>c = {{ c }}</span><input v-model.number="c" type="range" min="-5" max="5" step="0.5" /></label>
      </template>
      <template v-else-if="mode === 'exponential' || mode === 'log'">
        <label><span>底数 = {{ base }}</span><input v-model.number="base" type="range" min="1.2" max="4" step="0.1" /></label>
      </template>
      <template v-else-if="mode === 'power'">
        <label><span>α = {{ alpha }}</span><input v-model.number="alpha" type="range" min="-2" max="3" step="0.5" /></label>
      </template>
      <template v-else>
        <label><span>A = {{ amp }}</span><input v-model.number="amp" type="range" min="-3" max="3" step="0.25" /></label>
        <label><span>ω = {{ omega }}</span><input v-model.number="omega" type="range" min="0.5" max="3" step="0.25" /></label>
        <label><span>φ = {{ phi }}</span><input v-model.number="phi" type="range" min="-3.14" max="3.14" step="0.1" /></label>
      </template>
    </div>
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
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #fbbf24;
}
.summary {
  margin-top: 4px;
  font-size: 12.5px;
  color: #94a3b8;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
</style>
