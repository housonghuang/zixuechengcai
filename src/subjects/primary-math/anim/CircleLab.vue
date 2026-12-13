<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'know' | 'perimeter' | 'area' | 'sector'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'know')
const r = ref(3)
const angle = ref(90)

const pi = 3.14
const cx = 320
const cy = 180
const R = computed(() => 30 + r.value * 14)
const circumference = computed(() => 2 * pi * r.value)
const area = computed(() => pi * r.value * r.value)
const sectorArea = computed(() => (angle.value / 360) * area.value)
const arcLength = computed(() => (angle.value / 360) * circumference.value)

const sectorPath = computed(() => {
  const start = -Math.PI / 2
  const end = start + (angle.value * Math.PI) / 180
  const x1 = cx + R.value * Math.cos(start)
  const y1 = cy + R.value * Math.sin(start)
  const x2 = cx + R.value * Math.cos(end)
  const y2 = cy + R.value * Math.sin(end)
  const large = angle.value > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${x1} ${y1} A ${R.value} ${R.value} 0 ${large} 1 ${x2} ${y2} Z`
})

const radiusX = computed(() => cx + R.value)

const caption = computed(() => {
  if (tab.value === 'perimeter') return `C = 2πr = 2 × 3.14 × ${r.value} = ${circumference.value.toFixed(2)}`
  if (tab.value === 'area') return `S = πr² = 3.14 × ${r.value}² = ${area.value.toFixed(2)}`
  if (tab.value === 'sector')
    return `扇形面积 = ${angle.value}/360 × ${area.value.toFixed(2)} = ${sectorArea.value.toFixed(2)}`
  return `圆心 O，半径 r = ${r.value}，直径 d = ${2 * r.value}`
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">圆的认识与计算</span>
      <span class="sub">半径决定圆的大小，π ≈ 3.14</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'know' }" @click="tab = 'know'">认识圆</button>
      <button :class="{ on: tab === 'perimeter' }" @click="tab = 'perimeter'">周长</button>
      <button :class="{ on: tab === 'area' }" @click="tab = 'area'">面积</button>
      <button :class="{ on: tab === 'sector' }" @click="tab = 'sector'">扇形</button>
    </div>

    <svg viewBox="0 0 640 360" role="img" aria-label="圆与扇形">
      <circle
        :cx="cx"
        :cy="cy"
        :r="R"
        :fill="tab === 'area' ? 'rgba(59,130,246,0.18)' : 'rgba(30,58,138,0.12)'"
        :stroke="tab === 'perimeter' ? '#fbbf24' : '#3b82f6'"
        :stroke-width="tab === 'perimeter' ? 6 : 3"
      />

      <template v-if="tab === 'sector'">
        <path :d="sectorPath" fill="rgba(251,191,36,0.35)" stroke="#fbbf24" stroke-width="2" />
        <line :x1="cx" :y1="cy" :x2="radiusX" :y2="cy" stroke="#93c5fd" stroke-width="2" />
        <text :x="cx + R / 2" :y="cy - 8" text-anchor="middle" font-size="13" fill="#93c5fd">r = {{ r }}</text>
      </template>

      <template v-else>
        <line :x1="cx - R" :y1="cy" :x2="cx + R" :y2="cy" stroke="#334155" stroke-dasharray="4 4" />
        <line :x1="cx" :y1="cy" :x2="radiusX" :y2="cy" stroke="#fbbf24" stroke-width="3" />
        <text :x="cx + R / 2" :y="cy - 10" text-anchor="middle" font-size="13" fill="#fbbf24">r = {{ r }}</text>
        <text :x="cx - R / 2" :y="cy + 22" text-anchor="middle" font-size="12" fill="#94a3b8">d = {{ 2 * r }}</text>
      </template>

      <circle :cx="cx" :cy="cy" r="5" fill="#22d3ee" />
      <text :x="cx + 10" :y="cy + 18" font-size="12" fill="#22d3ee">O</text>

      <text x="320" y="345" text-anchor="middle" font-size="15" fill="#93c5fd">{{ caption }}</text>
    </svg>

    <div class="readout">
      <span>半径 r = {{ r }}</span>
      <span>直径 d = {{ 2 * r }}</span>
      <span>周长 C ≈ {{ circumference.toFixed(2) }}</span>
      <span>面积 S ≈ {{ area.toFixed(2) }}</span>
    </div>

    <div class="sliders">
      <label><span>半径 r = {{ r }}</span><input v-model.number="r" type="range" min="1" max="10" step="1" /></label>
      <label v-if="tab === 'sector'"><span>圆心角 = {{ angle }}°</span><input v-model.number="angle" type="range" min="30" max="330" step="15" /></label>
    </div>

    <div v-if="tab === 'sector'" class="formula">
      弧长 = {{ angle }}/360 × 2πr = {{ arcLength.toFixed(2) }}
    </div>

    <p class="note">
      d = 2r；C = πd = 2πr；S = πr²；扇形面积 = 圆心角/360 × 圆的面积。
    </p>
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
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 130px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
