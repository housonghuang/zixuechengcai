<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialTab?: 'concept' | 'ops' | 'trig' }>()
type Tab = 'concept' | 'ops' | 'trig'
const tab = ref<Tab>(props.initialTab ?? 'concept')
watch(
  () => props.initialTab,
  (t) => {
    if (t) tab.value = t
  }
)
const a = ref(3)
const b = ref(2)
const c = ref(1)
const d = ref(-2)

const S = 36
const CX = 280
const CY = 190
const px = (x: number) => CX + x * S
const py = (y: number) => CY - y * S
const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2))

const grid = computed(() => {
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let i = -7; i <= 7; i++) lines.push({ x1: px(i), y1: py(-5), x2: px(i), y2: py(5) })
  for (let j = -5; j <= 5; j++) lines.push({ x1: px(-7), y1: py(j), x2: px(7), y2: py(j) })
  return lines
})

const ops = computed(() => {
  const r1 = a.value + b.value * 1
  const wReal = a.value + c.value
  const wImag = b.value + d.value
  const pReal = a.value * c.value - b.value * d.value
  const pImag = a.value * d.value + b.value * c.value
  const denom = c.value * c.value + d.value * d.value
  const qReal = denom > 0 ? (a.value * c.value + b.value * d.value) / denom : NaN
  const qImag = denom > 0 ? (b.value * c.value - a.value * d.value) / denom : NaN
  const mod = Math.hypot(a.value, b.value)
  const arg = Math.atan2(b.value, a.value)
  return {
    z: `${fmt(a.value)} + ${fmt(b.value)}i`,
    w: `${fmt(c.value)} + ${fmt(d.value)}i`,
    sum: `${fmt(wReal)} + ${fmt(wImag)}i`,
    prod: `${fmt(pReal)} + ${fmt(pImag)}i`,
    quot: denom > 0 ? `${fmt(qReal)} + ${fmt(qImag)}i` : '分母为 0',
    mod: mod.toFixed(2),
    argDeg: ((arg * 180) / Math.PI).toFixed(1),
    argRad: arg.toFixed(2),
    conj: `${fmt(a.value)} − ${fmt(b.value)}i`,
    opp: `${fmt(-a.value)} − ${fmt(b.value)}i`
  }
})

const zPoint = computed(() => ({ x: px(a.value), y: py(b.value) }))
const wPoint = computed(() => ({ x: px(c.value), y: py(d.value) }))
const sumPoint = computed(() => ({ x: px(a.value + c.value), y: py(b.value + d.value) }))
const prodPoint = computed(() => ({
  x: px(a.value * c.value - b.value * d.value),
  y: py(a.value * d.value + b.value * c.value)
}))

function preset(kind: 'pure' | 'real' | 'conj') {
  if (kind === 'pure') { a.value = 0; b.value = 3 }
  else if (kind === 'real') { a.value = 4; b.value = 0 }
  else { a.value = 3; b.value = -2 }
}
</script>

<template>
  <div class="m2-anim complex-plane">
    <div class="m2-head">
      <span class="m2-title">复数 · 复平面与运算演示</span>
      <span class="m2-sub">拖动滑块改变复数 z、w，观察点、向量、模与辐角</span>
    </div>
    <div class="m2-tabs">
      <button :class="{ on: tab === 'concept' }" @click="tab = 'concept'">概念与几何意义</button>
      <button :class="{ on: tab === 'ops' }" @click="tab = 'ops'">四则运算</button>
      <button :class="{ on: tab === 'trig' }" @click="tab = 'trig'">三角形式</button>
    </div>

    <svg class="m2-svg" viewBox="0 0 640 380" role="img" aria-label="复平面动态演示">
      <g class="m2-grid">
        <line v-for="(l, i) in grid" :key="i" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" />
      </g>
      <line class="m2-axis" :x1="px(-7)" :y1="py(0)" :x2="px(7)" :y2="py(0)" />
      <line class="m2-axis" :x1="px(0)" :y1="py(-5)" :x2="px(0)" :y2="py(5)" />
      <text :x="px(7) - 10" :y="py(0) - 6" font-size="12" fill="#94a3b8">实轴</text>
      <text :x="px(0) + 8" :y="py(5) + 14" font-size="12" fill="#94a3b8">虚轴</text>

      <!-- z 的向量 -->
      <line :x1="CX" :y1="CY" :x2="zPoint.x" :y2="zPoint.y" stroke="#60a5fa" stroke-width="2.5" />
      <circle :cx="zPoint.x" :cy="zPoint.y" r="6" fill="#60a5fa" />
      <text :x="zPoint.x + 8" :y="zPoint.y - 8" font-size="13" font-weight="700" fill="#93c5fd">z = {{ ops.z }}</text>
      <!-- 共轭点 -->
      <circle v-if="tab === 'concept'" :cx="zPoint.x" :cy="py(-b)" r="4.5" fill="#94a3b8" />
      <text v-if="tab === 'concept'" :x="zPoint.x + 8" :y="py(-b) + 16" font-size="11" fill="#94a3b8">z̄ = {{ ops.conj }}</text>
      <!-- 模与辐角 -->
      <template v-if="tab === 'trig' || tab === 'concept'">
        <path
          :d="`M ${CX + 38} ${CY} A 38 38 0 0 ${b >= 0 ? 0 : 1} ${CX + 38 * Math.cos(Math.atan2(b, a))} ${CY - 38 * Math.sin(Math.atan2(b, a))}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <text :x="CX + 52" :y="CY - 16" font-size="11" fill="#fbbf24">θ ≈ {{ ops.argDeg }}°</text>
      </template>

      <!-- 四则运算 -->
      <template v-if="tab === 'ops'">
        <line :x1="CX" :y1="CY" :x2="wPoint.x" :y2="wPoint.y" stroke="#f472b6" stroke-width="2.5" />
        <circle :cx="wPoint.x" :cy="wPoint.y" r="5.5" fill="#f472b6" />
        <text :x="wPoint.x + 8" :y="wPoint.y + 16" font-size="12" font-weight="700" fill="#f9a8d4">w</text>
        <line :x1="CX" :y1="CY" :x2="sumPoint.x" :y2="sumPoint.y" stroke="#4ade80" stroke-width="2" stroke-dasharray="6 4" />
        <circle :cx="sumPoint.x" :cy="sumPoint.y" r="5" fill="#4ade80" />
        <text :x="sumPoint.x + 8" :y="sumPoint.y - 8" font-size="12" fill="#86efac">z + w</text>
        <circle :cx="prodPoint.x" :cy="prodPoint.y" r="5" fill="#fbbf24" />
        <text :x="prodPoint.x + 8" :y="prodPoint.y + 16" font-size="12" fill="#fde68a">z·w</text>
      </template>

      <!-- 右侧信息 -->
      <rect x="420" y="24" width="200" height="170" rx="12" class="m2-cell" />
      <text x="434" y="50" font-size="12" font-weight="700" fill="#93c5fd">z = a + bi</text>
      <text x="434" y="74" font-size="12" fill="#cbd5e1">实部 a = {{ fmt(a) }}，虚部 b = {{ fmt(b) }}</text>
      <text x="434" y="98" font-size="12" fill="#cbd5e1">模 |z| = √(a²+b²) ≈ {{ ops.mod }}</text>
      <text x="434" y="122" font-size="12" fill="#cbd5e1">辐角 θ ≈ {{ ops.argDeg }}°</text>
      <text x="434" y="146" font-size="12" fill="#cbd5e1">共轭 z̄ = {{ ops.conj }}</text>
      <text x="434" y="170" font-size="11" fill="#94a3b8">对应复平面内的点 (a, b)</text>
      <text x="434" y="186" font-size="11" fill="#94a3b8">或向量 OZ</text>
    </svg>

    <div class="m2-sliders">
      <label><span>z 实部 a = {{ fmt(a) }}</span><input v-model.number="a" type="range" min="-5" max="5" step="0.5" /></label>
      <label><span>z 虚部 b = {{ fmt(b) }}</span><input v-model.number="b" type="range" min="-4" max="4" step="0.5" /></label>
      <template v-if="tab === 'ops'">
        <label><span>w 实部 c = {{ fmt(c) }}</span><input v-model.number="c" type="range" min="-5" max="5" step="0.5" /></label>
        <label><span>w 虚部 d = {{ fmt(d) }}</span><input v-model.number="d" type="range" min="-4" max="4" step="0.5" /></label>
      </template>
    </div>
    <div class="m2-picks">
      <button @click="preset('pure')">纯虚数 (0, 3)</button>
      <button @click="preset('real')">实数 (4, 0)</button>
      <button @click="preset('conj')">第四象限 (3, −2)</button>
    </div>

    <div class="m2-readout">
      <span>z = {{ ops.z }}</span>
      <span>|z| = {{ ops.mod }}</span>
      <template v-if="tab === 'ops'">
        <span>w = {{ ops.w }}</span>
        <span>z + w = {{ ops.sum }}</span>
        <span>z·w = {{ ops.prod }}</span>
        <span>z/w = {{ ops.quot }}</span>
      </template>
      <template v-if="tab === 'trig'">
        <span>z = {{ ops.mod }}(cos {{ ops.argRad }} + i sin {{ ops.argRad }})</span>
      </template>
    </div>
    <div class="m2-note">
      <template v-if="tab === 'concept'">复数 z = a + bi 与复平面内的点 (a, b)、向量 OZ 一一对应；|z| = √(a²+b²) 表示点到原点的距离；实部为 0 且虚部不为 0 时是纯虚数，虚部为 0 时是实数。</template>
      <template v-else-if="tab === 'ops'">加减法：实部与实部、虚部与虚部分别相加减；乘法按多项式展开并用 i² = −1；除法分子分母同乘分母的共轭复数，把分母实数化。</template>
      <template v-else>复数三角形式 z = r(cosθ + i sinθ)，r = |z|，θ 为辐角；乘法模相乘、辐角相加，除法模相除、辐角相减，乘方用棣莫弗定理 zⁿ = rⁿ(cos nθ + i sin nθ)。</template>
    </div>
  </div>
</template>
