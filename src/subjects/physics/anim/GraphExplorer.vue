<script setup lang="ts">
import { computed, ref } from 'vue'

type Mode = 'x-t' | 'v-t' | 'a-t'

const mode = ref<Mode>('v-t')
const v0 = ref(5)
const a = ref(2)
const T = 5

function valueAt(t: number) {
  if (mode.value === 'x-t') return v0.value * t + 0.5 * a.value * t * t
  if (mode.value === 'v-t') return v0.value + a.value * t
  return a.value
}

const values = computed(() =>
  Array.from({ length: 101 }, (_, i) => valueAt((T * i) / 100))
)
const yMin = computed(() => Math.min(0, ...values.value) - 1)
const yMax = computed(() => Math.max(0, ...values.value) + 1)

const px = (t: number) => 54 + (t / T) * 520
const py = (y: number) => 270 - ((y - yMin.value) / (yMax.value - yMin.value || 1)) * 230

const path = computed(() =>
  values.value
    .map((y, i) => `${i === 0 ? 'M' : 'L'} ${px((T * i) / 100).toFixed(1)} ${py(y).toFixed(1)}`)
    .join(' ')
)

const area = computed(
  () => `M ${px(0)} ${py(0)} L ${px(0)} ${py(valueAt(0))} ${path.value.replace(/^M/, 'L')} L ${px(T)} ${py(0)} Z`
)

const tangent = computed(() => {
  if (mode.value !== 'x-t') return null
  const t = 2.5
  const x = v0.value * t + 0.5 * a.value * t * t
  const k = v0.value + a.value * t
  return {
    x1: px(t - 1),
    y1: py(x - k),
    x2: px(t + 1),
    y2: py(x + k)
  }
})

const summary = computed(() => {
  if (mode.value === 'x-t') return '斜率 = 速度；曲线弯曲说明速度在变化'
  if (mode.value === 'v-t') {
    const x = v0.value * T + 0.5 * a.value * T * T
    return `斜率 = 加速度；面积 = 位移 = ${x.toFixed(1)} m`
  }
  return `面积 = 速度变化量 Δv = ${(a.value * T).toFixed(1)} m/s`
})

function preset(v: number, acc: number) {
  v0.value = v
  a.value = acc
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">运动图像浏览器</span>
      <span class="sub">x-t / v-t / a-t 对照</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'x-t' }" @click="mode = 'x-t'">x-t 图像</button>
      <button :class="{ on: mode === 'v-t' }" @click="mode = 'v-t'">v-t 图像</button>
      <button :class="{ on: mode === 'a-t' }" @click="mode = 'a-t'">a-t 图像</button>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="运动图像">
      <line :x1="px(0)" :y1="py(0)" :x2="px(T)" :y2="py(0)" stroke="#475569" stroke-width="1.5" />
      <line :x1="px(0)" y1="30" :x2="px(0)" y2="282" stroke="#475569" stroke-width="1.5" />
      <text :x="px(T) + 8" :y="py(0) + 4" font-size="11" fill="#94a3b8">t/s</text>
      <text :x="px(0) - 8" y="28" font-size="11" fill="#94a3b8" text-anchor="end">
        {{ mode === 'x-t' ? 'x/m' : mode === 'v-t' ? 'v/(m·s⁻¹)' : 'a/(m·s⁻²)' }}
      </text>

      <path v-if="mode !== 'x-t'" :d="area" fill="#3b82f6" opacity="0.14" />
      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3" />
      <line
        v-if="tangent"
        :x1="tangent.x1"
        :y1="tangent.y1"
        :x2="tangent.x2"
        :y2="tangent.y2"
        stroke="#fbbf24"
        stroke-width="2"
        stroke-dasharray="5 4"
      />

      <text x="320" y="304" text-anchor="middle" font-size="12" fill="#fbbf24">
        {{ summary }}
      </text>
    </svg>

    <div class="presets">
      <button @click="preset(0, 0)">静止</button>
      <button @click="preset(5, 0)">匀速</button>
      <button @click="preset(0, 2)">匀加速</button>
      <button @click="preset(10, -2)">匀减速</button>
    </div>

    <div class="sliders">
      <label>
        <span>v₀ = {{ v0.toFixed(1) }} m/s</span>
        <input v-model.number="v0" type="range" min="-5" max="10" step="0.5" />
      </label>
      <label>
        <span>a = {{ a.toFixed(1) }} m/s²</span>
        <input v-model.number="a" type="range" min="-4" max="4" step="0.5" />
      </label>
    </div>

    <p class="note">
      x-t：斜率是速度；v-t：斜率是加速度、面积是位移；a-t：面积是速度变化量。
    </p>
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
  margin: 8px 0;
}
.tabs button,
.presets button {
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
.presets {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
