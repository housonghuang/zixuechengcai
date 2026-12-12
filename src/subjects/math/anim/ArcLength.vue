<script setup lang="ts">
import { computed, ref } from 'vue'
import { fmtPi } from './graphTicks'

const r = ref(3)
const deg = ref(120)
const rad = computed(() => (deg.value * Math.PI) / 180)
const arc = computed(() => r.value * rad.value)
const area = computed(() => 0.5 * r.value * r.value * rad.value)

const CX = 180
const CY = 170
const R = 120

const end = computed(() => {
  const a = rad.value
  return { x: CX + R * Math.cos(a), y: CY - R * Math.sin(a) }
})

const largeArc = computed(() => (rad.value > Math.PI ? 1 : 0))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">弧度制 · 弧长与扇形面积</span>
      <span class="sub">l = |α|r，S = ½|α|r²</span>
    </div>

    <svg viewBox="0 0 360 300" role="img" aria-label="扇形">
      <path
        :d="`M ${CX} ${CY} L ${CX + R} ${CY} A ${R} ${R} 0 ${largeArc} 0 ${end.x} ${end.y} Z`"
        fill="#3b82f6"
        opacity="0.3"
      />
      <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="#475569" stroke-width="1.5" />
      <line :x1="CX" :y1="CY" :x2="CX + R" :y2="CY" stroke="#60a5fa" stroke-width="2" />
      <line :x1="CX" :y1="CY" :x2="end.x" :y2="end.y" stroke="#60a5fa" stroke-width="2" />
      <path
        :d="`M ${CX + 30} ${CY} A 30 30 0 ${largeArc} 0 ${CX + 30 * Math.cos(rad)} ${CY - 30 * Math.sin(rad)}`"
        fill="none"
        stroke="#fbbf24"
        stroke-width="2"
      />
      <text :x="CX + 38" :y="CY - 12" font-size="11" fill="#fbbf24">α</text>
    </svg>

    <div class="readout">
      <span>r = {{ r }}</span>
      <span>α = {{ deg }}° = {{ fmtPi(rad) }} rad</span>
      <span>弧长 l = {{ arc.toFixed(2) }}</span>
      <span>面积 S = {{ area.toFixed(2) }}</span>
    </div>

    <div class="sliders">
      <label><span>半径 r = {{ r }}</span><input v-model.number="r" type="range" min="1" max="5" step="0.5" /></label>
      <label><span>圆心角 = {{ deg }}°</span><input v-model.number="deg" type="range" min="0" max="360" step="5" /></label>
    </div>

    <div class="note">使用弧长、扇形面积公式时，圆心角必须用弧度制。</div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; background: #0b1220; border-radius: 12px; }
.readout { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.readout span { font-size: 12px; color: #cbd5e1; background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 4px 9px; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 130px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; }
</style>
