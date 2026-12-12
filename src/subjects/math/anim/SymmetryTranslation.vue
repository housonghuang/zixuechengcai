<script setup lang="ts">
import { computed, ref } from 'vue'

type Mode = 'translate' | 'axis' | 'center'

const mode = ref<Mode>('translate')
const h = ref(2)
const k = ref(1)
const a = ref(1)
const b = ref(0)

const LEFT = 64
const RIGHT = 604
const TOP = 28
const BOTTOM = 300
const X_MIN = -4
const X_MAX = 4
const Y_MIN = -10
const Y_MAX = 10

function px(x: number) {
  return LEFT + ((x - X_MIN) / (X_MAX - X_MIN)) * (RIGHT - LEFT)
}
function py(y: number) {
  return BOTTOM - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (BOTTOM - TOP)
}

function pathOf(fn: (x: number) => number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 400; i++) {
    const x = X_MIN + ((X_MAX - X_MIN) * i) / 400
    const y = fn(x)
    if (!Number.isFinite(y) || y < Y_MIN || y > Y_MAX) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x).toFixed(1)} ${py(y).toFixed(1)} `
    pen = true
  }
  return d
}

const baseFn = (x: number) => x * x
const movedFn = (x: number) => (x - h.value) * (x - h.value) + k.value
const axisFn = (x: number) => (x - a.value) * (x - a.value)
const centerFn = (x: number) => Math.pow(x - a.value, 3) + b.value

const basePath = computed(() => pathOf(baseFn))
const movedPath = computed(() => pathOf(movedFn))
const axisPath = computed(() => pathOf(axisFn))
const centerPath = computed(() => pathOf(centerFn))

const axisY = computed(() => py(0))
const axisX = computed(() => px(0))

function fmt(v: number) {
  return v.toFixed(2).replace(/\.?0+$/, '')
}

const summary = computed(() => {
  if (mode.value === 'translate') {
    return `y=(x−${fmt(h.value)})²+${fmt(k.value)}：${h.value >= 0 ? '右' : '左'}移 ${fmt(Math.abs(h.value))}，${k.value >= 0 ? '上' : '下'}移 ${fmt(Math.abs(k.value))}`
  }
  if (mode.value === 'axis') {
    return `关于直线 x=${fmt(a.value)} 对称；对称轴是竖直虚线`
  }
  return `关于点 (${fmt(a.value)},${fmt(b.value)}) 中心对称`
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">轴对称、中心对称与平移</span>
      <span class="sub">拖动参数观察图像</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'translate' }" @click="mode = 'translate'">平移</button>
      <button :class="{ on: mode === 'axis' }" @click="mode = 'axis'">轴对称</button>
      <button :class="{ on: mode === 'center' }" @click="mode = 'center'">中心对称</button>
    </div>

    <svg viewBox="0 0 640 340" role="img" aria-label="对称与平移">
      <line :x1="LEFT" :y1="axisY" :x2="RIGHT" :y2="axisY" stroke="#64748b" stroke-width="1.5" />
      <line :x1="axisX" :y1="TOP" :x2="axisX" :y2="BOTTOM" stroke="#64748b" stroke-width="1.5" />
      <text :x="RIGHT + 4" :y="axisY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="axisX + 5" :y="TOP + 2" font-size="11" fill="#94a3b8">y</text>

      <template v-if="mode === 'translate'">
        <path :d="basePath" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" />
        <path :d="movedPath" fill="none" stroke="#60a5fa" stroke-width="3" />
        <circle :cx="px(h)" :cy="py(k)" r="5" fill="#fbbf24" />
        <text :x="px(h) + 7" :y="py(k) - 7" font-size="11" fill="#fbbf24">顶点({{ fmt(h) }},{{ fmt(k) }})</text>
      </template>

      <template v-else-if="mode === 'axis'">
        <line :x1="px(a)" :y1="TOP" :x2="px(a)" :y2="BOTTOM" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
        <text :x="px(a) + 5" :y="TOP + 14" font-size="11" fill="#fbbf24">x={{ fmt(a) }}</text>
        <path :d="axisPath" fill="none" stroke="#60a5fa" stroke-width="3" />
        <circle :cx="px(a)" :cy="py(0)" r="5" fill="#fbbf24" />
        <text :x="px(a) + 7" :y="py(0) - 8" font-size="11" fill="#fbbf24">顶点({{ fmt(a) }},0)</text>
      </template>

      <template v-else>
        <line :x1="px(a)" :y1="TOP" :x2="px(a)" :y2="BOTTOM" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 4" />
        <line :x1="LEFT" :y1="py(b)" :x2="RIGHT" :y2="py(b)" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 4" />
        <path :d="centerPath" fill="none" stroke="#60a5fa" stroke-width="3" />
        <circle :cx="px(a)" :cy="py(b)" r="5" fill="#fbbf24" />
        <text :x="px(a) + 7" :y="py(b) - 8" font-size="11" fill="#fbbf24">中心({{ fmt(a) }},{{ fmt(b) }})</text>
      </template>
    </svg>

    <div class="summary">{{ summary }}</div>

    <div class="sliders">
      <template v-if="mode === 'translate'">
        <label><span>h = {{ h }}</span><input v-model.number="h" type="range" min="-3" max="3" step="0.5" /></label>
        <label><span>k = {{ k }}</span><input v-model.number="k" type="range" min="-3" max="3" step="0.5" /></label>
      </template>
      <template v-else-if="mode === 'axis'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-3" max="3" step="0.5" /></label>
      </template>
      <template v-else>
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-3" max="3" step="0.5" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-3" max="3" step="0.5" /></label>
      </template>
    </div>

    <div class="note">
      轴对称看直线 x=a；中心对称看点 (a,b)；平移口诀“左加右减，上加下减”。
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
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.summary { margin-top: 10px; font-size: 12.5px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 100px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
