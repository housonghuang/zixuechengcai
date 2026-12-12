<script setup lang="ts">
import { computed, ref } from 'vue'
import { fmtPi } from './graphTicks'

type Mode = 'pi-minus' | 'pi-plus' | 'negative' | 'half-minus' | 'half-plus' | 'two-pi-minus'

const mode = ref<Mode>('pi-minus')
const deg = ref(35)

const modes: { id: Mode; label: string; short: string }[] = [
  { id: 'pi-minus', label: 'π−α', short: '第二象限' },
  { id: 'pi-plus', label: 'π+α', short: '第三象限' },
  { id: 'negative', label: '−α', short: '第四象限' },
  { id: 'half-minus', label: 'π/2−α', short: '余角' },
  { id: 'half-plus', label: 'π/2+α', short: '第二象限' },
  { id: 'two-pi-minus', label: '2π−α', short: '第四象限' }
]

const alpha = computed(() => (deg.value * Math.PI) / 180)
const beta = computed(() => {
  const a = alpha.value
  switch (mode.value) {
    case 'pi-minus':
      return Math.PI - a
    case 'pi-plus':
      return Math.PI + a
    case 'negative':
      return -a
    case 'half-minus':
      return Math.PI / 2 - a
    case 'half-plus':
      return Math.PI / 2 + a
    case 'two-pi-minus':
      return 2 * Math.PI - a
  }
})

const CX = 200
const CY = 190
const R = 120

const p1 = computed(() => ({ x: CX + R * Math.cos(alpha.value), y: CY - R * Math.sin(alpha.value) }))
const p2 = computed(() => ({ x: CX + R * Math.cos(beta.value), y: CY - R * Math.sin(beta.value) }))

const sinA = computed(() => Math.sin(alpha.value))
const cosA = computed(() => Math.cos(alpha.value))
const tanA = computed(() => (Math.abs(cosA.value) < 1e-8 ? NaN : sinA.value / cosA.value))
const sinB = computed(() => Math.sin(beta.value))
const cosB = computed(() => Math.cos(beta.value))
const tanB = computed(() => (Math.abs(cosB.value) < 1e-8 ? NaN : sinB.value / cosB.value))

function fmt(v: number) {
  if (!Number.isFinite(v)) return '不存在'
  return v.toFixed(2)
}

function arcPath(angle: number) {
  const r = 42
  const x = CX + r * Math.cos(angle)
  const y = CY - r * Math.sin(angle)
  const large = Math.abs(angle) > Math.PI ? 1 : 0
  const sweep = angle >= 0 ? 0 : 1
  return `M ${CX + r} ${CY} A ${r} ${r} 0 ${large} ${sweep} ${x.toFixed(1)} ${y.toFixed(1)}`
}

const formulas = computed(() => {
  switch (mode.value) {
    case 'pi-minus':
      return ['sin(π−α)=sinα', 'cos(π−α)=−cosα', 'tan(π−α)=−tanα']
    case 'pi-plus':
      return ['sin(π+α)=−sinα', 'cos(π+α)=−cosα', 'tan(π+α)=tanα']
    case 'negative':
      return ['sin(−α)=−sinα', 'cos(−α)=cosα', 'tan(−α)=−tanα']
    case 'half-minus':
      return ['sin(π/2−α)=cosα', 'cos(π/2−α)=sinα', 'tan(π/2−α)=1/tanα']
    case 'half-plus':
      return ['sin(π/2+α)=cosα', 'cos(π/2+α)=−sinα', 'tan(π/2+α)=−1/tanα']
    case 'two-pi-minus':
      return ['sin(2π−α)=−sinα', 'cos(2π−α)=cosα', 'tan(2π−α)=−tanα']
  }
})

const guide = computed(() => {
  switch (mode.value) {
    case 'pi-minus':
      return 'y-axis'
    case 'negative':
    case 'two-pi-minus':
      return 'x-axis'
    case 'pi-plus':
      return 'origin'
    case 'half-minus':
      return 'y=x'
    case 'half-plus':
      return 'rotate'
  }
})

const arcBeta = computed(() =>
  mode.value === 'two-pi-minus' ? -alpha.value : beta.value
)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">诱导公式 · 单位圆变换</span>
      <span class="sub">把 α 看作锐角，符号看象限</span>
    </div>

    <div class="tabs">
      <button v-for="m in modes" :key="m.id" :class="{ on: mode === m.id }" @click="mode = m.id">
        {{ m.label }}
      </button>
    </div>

    <svg viewBox="0 0 400 380" role="img" aria-label="诱导公式单位圆">
      <line :x1="40" :y1="CY" :x2="360" :y2="CY" stroke="#475569" stroke-width="1.4" />
      <line :x1="CX" y1="30" :x2="CX" y2="350" stroke="#475569" stroke-width="1.4" />
      <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="#475569" stroke-width="1.5" />

      <!-- 对称参照线 -->
      <line v-if="guide === 'y-axis'" :x1="CX" y1="30" :x2="CX" y2="350" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 4" />
      <line v-if="guide === 'x-axis'" x1="40" :y1="CY" x2="360" :y2="CY" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 4" />
      <line v-if="guide === 'y=x'" x1="70" y1="310" x2="330" y2="70" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 4" />
      <line v-if="guide === 'origin'" :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 4" />

      <!-- 角度弧 -->
      <path :d="arcPath(alpha)" fill="none" stroke="#60a5fa" stroke-width="2" />
      <path :d="arcPath(arcBeta)" fill="none" stroke="#f472b6" stroke-width="2" />
      <!-- 半径与投影 -->
      <line :x1="CX" :y1="CY" :x2="p1.x" :y2="p1.y" stroke="#60a5fa" stroke-width="2.2" />
      <line :x1="CX" :y1="CY" :x2="p2.x" :y2="p2.y" stroke="#f472b6" stroke-width="2.2" />
      <line :x1="p1.x" :y1="p1.y" :x2="p1.x" :y2="CY" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3" />
      <line :x1="CX" :y1="CY" :x2="p1.x" :y2="CY" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3" />

      <circle :cx="p1.x" :cy="p1.y" r="5" fill="#60a5fa" />
      <circle :cx="p2.x" :cy="p2.y" r="5" fill="#f472b6" />
      <text :x="p1.x + 8" :y="p1.y - 8" font-size="12" fill="#bfdbfe">P(cosα,sinα)</text>
      <text :x="p2.x + 8" :y="p2.y - 8" font-size="12" fill="#fbcfe8">P′</text>

      <text :x="CX + 48" :y="CY - 8" font-size="12" fill="#60a5fa">α</text>
      <text :x="CX + 48" :y="CY + 18" font-size="12" fill="#f472b6">β</text>
    </svg>

    <div class="formulas">
      <div v-for="f in formulas" :key="f" class="f-line">{{ f }}</div>
    </div>

    <div class="readout">
      <span>α = {{ deg }}° = {{ fmtPi(alpha) }}</span>
      <span>sinα = {{ fmt(sinA) }}</span>
      <span>cosα = {{ fmt(cosA) }}</span>
      <span>tanα = {{ fmt(tanA) }}</span>
    </div>
    <div class="readout">
      <span>β = {{ modes.find((m) => m.id === mode)?.label }} = {{ fmtPi(beta) }}</span>
      <span>sinβ = {{ fmt(sinB) }}</span>
      <span>cosβ = {{ fmt(cosB) }}</span>
      <span>tanβ = {{ fmt(tanB) }}</span>
    </div>

    <div class="slider">
      <label><span>α = {{ deg }}° ({{ fmtPi(alpha) }})</span><input v-model.number="deg" type="range" min="10" max="80" step="1" /></label>
    </div>

    <div class="note">
      终边关于 y 轴对称：横坐标变号、纵坐标不变；关于 x 轴对称：纵坐标变号；关于原点对称：横纵坐标都变号；关于 y=x 对称：横纵坐标互换。
    </div>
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
svg { width: 100%; max-width: 460px; height: auto; display: block; margin: 0 auto; background: #0b1220; border-radius: 12px; }
.formulas { display: grid; gap: 4px; margin-top: 10px; }
.f-line { font-family: Consolas, 'Courier New', monospace; font-size: 13px; color: #fbbf24; }
.readout { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.readout span { font-size: 11.5px; color: #cbd5e1; background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 3px 8px; font-family: Consolas, 'Courier New', monospace; }
.slider { margin-top: 10px; }
.slider label { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
