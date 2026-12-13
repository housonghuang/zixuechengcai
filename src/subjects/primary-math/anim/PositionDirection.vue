<script setup lang="ts">
import { computed, ref } from 'vue'

type Dir = 'NE' | 'NW' | 'SE' | 'SW'
const dir = ref<Dir>('NE')
const angle = ref(30)
const distance = ref(300)

const names: Record<Dir, string> = {
  NE: '北偏东',
  NW: '北偏西',
  SE: '南偏东',
  SW: '南偏西'
}

const cx = 320
const cy = 230
const radius = computed(() => 45 + distance.value * 0.3)
const rad = computed(() => (angle.value * Math.PI) / 180)

const target = computed(() => {
  const r = radius.value
  const sin = Math.sin(rad.value)
  const cos = Math.cos(rad.value)
  if (dir.value === 'NE') return { x: cx + r * sin, y: cy - r * cos }
  if (dir.value === 'NW') return { x: cx - r * sin, y: cy - r * cos }
  if (dir.value === 'SE') return { x: cx + r * sin, y: cy + r * cos }
  return { x: cx - r * sin, y: cy + r * cos }
})

const description = computed(
  () => `目标在观测点的${names[dir.value]} ${angle.value}° 方向，距离 ${distance.value} 米。`
)

const arcPath = computed(() => {
  const ref = dir.value === 'NE' || dir.value === 'NW' ? { x: 0, y: -1 } : { x: 0, y: 1 }
  const ux = (target.value.x - cx) / radius.value
  const uy = (target.value.y - cy) / radius.value
  const a0 = Math.atan2(ref.y, ref.x)
  const a1 = Math.atan2(uy, ux)
  let delta = a1 - a0
  while (delta > Math.PI) delta -= Math.PI * 2
  while (delta < -Math.PI) delta += Math.PI * 2
  const pts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const t = a0 + (delta * i) / 20
    pts.push(`${(cx + 55 * Math.cos(t)).toFixed(1)} ${(cy + 55 * Math.sin(t)).toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">位置与方向</span>
      <span class="sub">方向、角度、距离，三样都要说清楚</span>
    </div>

    <svg viewBox="0 0 640 460" role="img" aria-label="位置与方向示意">
      <circle :cx="cx" :cy="cy" r="180" fill="none" stroke="#1e293b" stroke-dasharray="4 6" />
      <line :x1="cx" y1="40" :x2="cx" y2="420" stroke="#1e293b" />
      <line x1="130" :y1="cy" x2="510" :y2="cy" stroke="#1e293b" />

      <text :x="cx" y="28" text-anchor="middle" font-size="13" fill="#94a3b8">北</text>
      <text :x="cx" y="442" text-anchor="middle" font-size="13" fill="#94a3b8">南</text>
      <text x="112" :y="cy + 4" text-anchor="middle" font-size="13" fill="#94a3b8">西</text>
      <text x="528" :y="cy + 4" text-anchor="middle" font-size="13" fill="#94a3b8">东</text>

      <line
        :x1="cx"
        :y1="cy"
        :x2="target.x"
        :y2="target.y"
        stroke="#3b82f6"
        stroke-width="4"
        stroke-linecap="round"
      />
      <circle :cx="target.x" :cy="target.y" r="11" fill="#fbbf24" stroke="#0b1220" stroke-width="2" />
      <text :x="target.x + 15" :y="target.y - 10" font-size="13" fill="#fbbf24">目标</text>

      <circle :cx="cx" :cy="cy" r="8" fill="#22d3ee" />
      <text :x="cx + 12" :y="cy + 22" font-size="13" fill="#22d3ee">观测点</text>

      <path :d="arcPath" fill="none" stroke="#f59e0b" stroke-width="2" />
      <text :x="cx + 8" :y="cy - 64" font-size="12" fill="#fbbf24">{{ angle }}°</text>

      <text x="320" y="430" text-anchor="middle" font-size="14" fill="#93c5fd">{{ description }}</text>
    </svg>

    <div class="dirs">
      <button v-for="(label, key) in names" :key="key" :class="{ on: dir === key }" @click="dir = key">
        {{ label }}
      </button>
    </div>

    <div class="sliders">
      <label><span>角度 = {{ angle }}°</span><input v-model.number="angle" type="range" min="0" max="90" step="5" /></label>
      <label><span>距离 = {{ distance }} 米</span><input v-model.number="distance" type="range" min="100" max="500" step="50" /></label>
    </div>

    <div class="info">{{ description }}</div>

    <p class="note">
      北偏东表示从正北方向向东转；南偏西表示从正南方向向西转。角度从正北或正南量起。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.dirs { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.dirs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 6px 14px; font-size: 12.5px; cursor: pointer; }
.dirs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 130px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.info { margin-top: 10px; background: #0b1220; border-radius: 9px; padding: 8px 12px; font-size: 13px; color: #fbbf24; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
