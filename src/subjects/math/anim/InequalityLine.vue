<script setup lang="ts">
import { computed, ref } from 'vue'

interface Preset {
  label: string
  a: number
  b: number
  c: number
  op: '>' | '<'
}

const presets: Preset[] = [
  { label: 'x²−3x+2>0', a: 1, b: -3, c: 2, op: '>' },
  { label: 'x²−3x+2<0', a: 1, b: -3, c: 2, op: '<' },
  { label: 'x²−4≤0', a: 1, b: 0, c: -4, op: '<' },
  { label: '−x²+2x+3>0', a: -1, b: 2, c: 3, op: '>' }
]
const idx = ref(0)
const p = computed(() => presets[idx.value])
const roots = computed(() => {
  const d = p.value.b * p.value.b - 4 * p.value.a * p.value.c
  if (d < 0) return []
  if (d === 0) return [-p.value.b / (2 * p.value.a)]
  return [
    (-p.value.b - Math.sqrt(d)) / (2 * p.value.a),
    (-p.value.b + Math.sqrt(d)) / (2 * p.value.a)
  ].sort((x, y) => x - y)
})

const solution = computed(() => {
  const r = roots.value
  if (!r.length) return p.value.a > 0 ? (p.value.op === '>' ? 'R' : '∅') : (p.value.op === '>' ? '∅' : 'R')
  if (r.length === 1) {
    const x = r[0].toFixed(1)
    if (p.value.op === '>') return p.value.a > 0 ? `x≠${x}` : '∅'
    return p.value.a > 0 ? '∅' : `x≠${x}`
  }
  const [x1, x2] = r.map((v) => v.toFixed(1))
  const a = p.value.a
  if (p.value.op === '>') return a > 0 ? `x<${x1} 或 x>${x2}` : `${x1}<x<${x2}`
  return a > 0 ? `${x1}<x<${x2}` : `x<${x1} 或 x>${x2}`
})

const X = (x: number) => 60 + ((x + 5) / 10) * 520
const Y = 96
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">一元二次不等式 · 数轴解集</span>
      <span class="sub">{{ p.label }}</span>
    </div>

    <div class="tabs">
      <button v-for="(q, i) in presets" :key="q.label" :class="{ on: i === idx }" @click="idx = i">
        {{ q.label }}
      </button>
    </div>

    <svg viewBox="0 0 640 190" role="img" aria-label="不等式数轴">
      <line x1="40" :y1="Y" x2="600" :y2="Y" stroke="#64748b" stroke-width="2" />
      <polygon points="600,96 588,90 588,102" fill="#64748b" />
      <line v-for="i in 11" :key="i" :x1="X(i - 6)" :y1="Y - 6" :x2="X(i - 6)" :y2="Y + 6" stroke="#475569" />
      <text v-for="i in 11" :key="'t' + i" :x="X(i - 6)" :y="Y + 24" font-size="10" fill="#94a3b8" text-anchor="middle">{{ i - 6 }}</text>

      <g v-if="roots.length === 2">
        <rect :x="X(roots[0])" :y="Y - 8" :width="X(roots[1]) - X(roots[0])" height="16" fill="#3b82f6" opacity="0.35" />
        <circle :cx="X(roots[0])" :cy="Y" r="5" fill="#60a5fa" />
        <circle :cx="X(roots[1])" :cy="Y" r="5" fill="#60a5fa" />
      </g>
      <circle v-else-if="roots.length === 1" :cx="X(roots[0])" :cy="Y" r="5" fill="#60a5fa" />

      <text x="320" y="166" text-anchor="middle" font-size="13" fill="#fbbf24">解集：{{ solution }}</text>
    </svg>

    <div class="note">
      先化二次项系数为正，再求根；大于取两边，小于取中间。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12.5px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; }
</style>
