<script setup lang="ts">
import { computed, ref } from 'vue'

type Op = '>' | '<' | '≥' | '≤'

interface Preset {
  label: string
  a: number
  b: number
  c: number
  op: Op
}

const presets: Preset[] = [
  { label: 'x²−3x+2>0', a: 1, b: -3, c: 2, op: '>' },
  { label: 'x²−3x+2<0', a: 1, b: -3, c: 2, op: '<' },
  { label: 'x²−4≤0', a: 1, b: 0, c: -4, op: '≤' },
  { label: '−x²+2x+3>0', a: -1, b: 2, c: 3, op: '>' }
]
const idx = ref(0)
const p = computed(() => presets[idx.value])

const X_MIN = -5
const X_MAX = 5

const roots = computed(() => {
  const d = p.value.b * p.value.b - 4 * p.value.a * p.value.c
  if (d < 0) return []
  if (d === 0) return [-p.value.b / (2 * p.value.a)]
  return [
    (-p.value.b - Math.sqrt(d)) / (2 * p.value.a),
    (-p.value.b + Math.sqrt(d)) / (2 * p.value.a)
  ].sort((x, y) => x - y)
})

const inclusive = computed(() => p.value.op === '≥' || p.value.op === '≤')

type Kind = 'all' | 'empty' | 'outside' | 'between' | 'except' | 'point'

const kind = computed<Kind>(() => {
  const r = roots.value
  const positive = p.value.a > 0
  const greater = p.value.op === '>' || p.value.op === '≥'
  if (r.length === 0) {
    if (positive) return greater ? 'all' : 'empty'
    return greater ? 'empty' : 'all'
  }
  if (r.length === 1) {
    if (positive) {
      if (p.value.op === '>') return 'except'
      if (p.value.op === '≥') return 'all'
      if (p.value.op === '<') return 'empty'
      return 'point'
    }
    if (p.value.op === '>') return 'empty'
    if (p.value.op === '≥') return 'point'
    if (p.value.op === '<') return 'except'
    return 'all'
  }
  // 两个根
  if (positive) return greater ? 'outside' : 'between'
  return greater ? 'between' : 'outside'
})

interface Seg {
  x1: number
  x2: number
}
interface Pt {
  x: number
  filled: boolean
}

function clampSeg(x1: number, x2: number): Seg | null {
  const a = Math.max(X_MIN, Math.min(X_MAX, x1))
  const b = Math.max(X_MIN, Math.min(X_MAX, x2))
  return b > a ? { x1: a, x2: b } : null
}

const segments = computed<Seg[]>(() => {
  const r = roots.value
  switch (kind.value) {
    case 'all':
      return [{ x1: X_MIN, x2: X_MAX }]
    case 'empty':
      return []
    case 'outside': {
      const [r1, r2] = r
      return [clampSeg(X_MIN, r1), clampSeg(r2, X_MAX)].filter((s): s is Seg => Boolean(s))
    }
    case 'between': {
      const [r1, r2] = r
      const s = clampSeg(r1, r2)
      return s ? [s] : []
    }
    case 'except': {
      const r1 = r[0]
      return [clampSeg(X_MIN, r1), clampSeg(r1, X_MAX)].filter((s): s is Seg => Boolean(s))
    }
    default:
      return []
  }
})

const boundaryPoints = computed<Pt[]>(() => {
  const r = roots.value.filter((x) => x >= X_MIN && x <= X_MAX)
  switch (kind.value) {
    case 'outside':
    case 'between':
      return r.map((x) => ({ x, filled: inclusive.value }))
    case 'except':
      return r.map((x) => ({ x, filled: false }))
    case 'point':
      return r.map((x) => ({ x, filled: true }))
    default:
      return []
  }
})

function fmtRoot(x: number) {
  return Number.isInteger(x) ? String(x) : x.toFixed(2)
}

const solution = computed(() => {
  const r = roots.value
  switch (kind.value) {
    case 'all':
      return 'R'
    case 'empty':
      return '∅'
    case 'outside': {
      const [r1, r2] = r
      const l = inclusive.value ? '≤' : '<'
      const g = inclusive.value ? '≥' : '>'
      return `x${l}${fmtRoot(r1)} 或 x${g}${fmtRoot(r2)}`
    }
    case 'between': {
      const [r1, r2] = r
      const l = inclusive.value ? '≤' : '<'
      const g = inclusive.value ? '≤' : '<'
      return `${fmtRoot(r1)}${l}x${g}${fmtRoot(r2)}`
    }
    case 'except':
      return `x≠${fmtRoot(r[0])}`
    case 'point':
      return `x=${fmtRoot(r[0])}`
  }
})

const X = (x: number) => 60 + ((x - X_MIN) / (X_MAX - X_MIN)) * 520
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

      <rect
        v-for="(s, i) in segments"
        :key="'seg' + i"
        :x="X(s.x1)"
        :y="Y - 8"
        :width="X(s.x2) - X(s.x1)"
        height="16"
        fill="#3b82f6"
        opacity="0.35"
      />

      <circle
        v-for="pt in boundaryPoints"
        :key="'pt' + pt.x"
        :cx="X(pt.x)"
        :cy="Y"
        r="5"
        :fill="pt.filled ? '#60a5fa' : '#0b1220'"
        stroke="#60a5fa"
        stroke-width="2"
      />

      <text x="320" y="166" text-anchor="middle" font-size="13" fill="#fbbf24">解集：{{ solution }}</text>
    </svg>

    <div class="note">
      先化二次项系数为正，再求根；大于取两边，小于取中间。空心点表示开区间，实心点表示包含端点。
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
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
