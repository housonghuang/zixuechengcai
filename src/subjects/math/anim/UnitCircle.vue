<script setup lang="ts">
import { computed, ref } from 'vue'
import { fmtPi } from './graphTicks'

const deg = ref(30)
const rad = computed(() => (deg.value * Math.PI) / 180)
const cos = computed(() => Math.cos(rad.value))
const sin = computed(() => Math.sin(rad.value))
const tan = computed(() => (Math.abs(cos.value) < 1e-8 ? NaN : sin.value / cos.value))

const CX = 180
const CY = 180
const R = 120

const px = computed(() => CX + R * cos.value)
const py = computed(() => CY - R * sin.value)

const quadrant = computed(() => {
  const d = ((deg.value % 360) + 360) % 360
  if (d === 0 || d === 90 || d === 180 || d === 270) return '轴线角'
  if (d < 90) return '第一象限'
  if (d < 180) return '第二象限'
  if (d < 270) return '第三象限'
  return '第四象限'
})

const presets = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330]

function fmt(v: number) {
  if (!Number.isFinite(v)) return '不存在'
  return v.toFixed(3)
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">单位圆与三角函数</span>
      <span class="sub">拖动角度，观察 sin / cos / tan</span>
    </div>

    <svg viewBox="0 0 360 360" role="img" aria-label="单位圆">
      <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="#475569" stroke-width="1.5" />
      <line :x1="CX - R - 20" :y1="CY" :x2="CX + R + 20" :y2="CY" stroke="#475569" stroke-width="1.2" />
      <line :x1="CX" :y1="CY - R - 20" :x2="CX" :y2="CY + R + 20" stroke="#475569" stroke-width="1.2" />

      <line :x1="CX" :y1="CY" :x2="px" :y2="py" stroke="#60a5fa" stroke-width="2.5" />
      <line :x1="px" :y1="py" :x2="px" :y2="CY" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3" />
      <line :x1="CX" :y1="CY" :x2="px" :y2="CY" stroke="#f472b6" stroke-width="2" stroke-dasharray="4 3" />

      <circle :cx="px" :cy="py" r="5" fill="#93c5fd" />
      <text :x="px + 8" :y="py - 8" font-size="12" fill="#bfdbfe">P</text>
      <text :x="CX + 6" :y="CY - 6" font-size="11" fill="#94a3b8">O</text>

      <text :x="CX + R + 4" :y="CY - 6" font-size="11" fill="#94a3b8">x</text>
      <text :x="CX + 6" :y="CY - R - 8" font-size="11" fill="#94a3b8">y</text>
    </svg>

    <div class="readout">
      <span>θ = {{ deg }}° = {{ fmtPi(rad) }} rad</span>
      <span>sinθ = {{ fmt(sin) }}</span>
      <span>cosθ = {{ fmt(cos) }}</span>
      <span>tanθ = {{ fmt(tan) }}</span>
      <span>{{ quadrant }}</span>
    </div>

    <div class="slider">
      <input v-model.number="deg" type="range" min="0" max="360" step="1" />
    </div>

    <div class="presets">
      <button v-for="d in presets" :key="d" @click="deg = d">{{ d }}°</button>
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
svg {
  width: 100%;
  max-width: 420px;
  height: auto;
  display: block;
  margin: 0 auto;
  background: #0b1220;
  border-radius: 12px;
}
.readout {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
  font-size: 12px;
  color: #cbd5e1;
}
.readout span {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 4px 9px;
  font-family: Consolas, 'Courier New', monospace;
}
.slider {
  margin-top: 10px;
}
.slider input {
  width: 100%;
  accent-color: #3b82f6;
}
.presets {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.presets button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 11.5px;
  cursor: pointer;
}
.presets button:hover {
  border-color: #3b82f6;
  color: #bfdbfe;
}
</style>
