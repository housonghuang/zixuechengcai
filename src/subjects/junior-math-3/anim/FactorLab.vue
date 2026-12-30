<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'common' | 'formula' | 'topic'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'common', label: '提公因式法' },
  { value: 'formula', label: '公式法' },
  { value: 'topic', label: '综合与模型' }
]

const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'common')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '因式分解实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5400, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

const fmt = (n: number, d = 2) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))

/* ================= 提公因式法 ================= */
const commonK = ref(3)
const commonA = ref(2)
const commonB = ref(3)
const commonShown = computed(() => ({
  k: clamp(Math.round(playing.value ? 1 + 4 * pingPong(t.value) : commonK.value), 1, 5),
  a: clamp(Math.round(playing.value ? 1 + 3 * pingPong(t.value) : commonA.value), 1, 4),
  b: clamp(Math.round(playing.value ? 1 + 3 * pingPong(t.value) : commonB.value), 1, 4)
}))
const commonGeom = computed(() => {
  const { k, a, b } = commonShown.value
  const common = k
  const left = k * a
  const right = k * b
  const sum = k * a + k * b
  return {
    k, a, b, common, left, right, sum,
    factored: k * (a + b),
    rect: { w: 30 * a, h: 24 * k, w2: 30 * b },
    x0: 60,
    y0: 58
  }
})

/* ================= 公式法 ================= */
type FormulaMode = 'sqdiff' | 'perfect' | 'cross'
const formulaModes: { value: FormulaMode; label: string }[] = [
  { value: 'sqdiff', label: '平方差' },
  { value: 'perfect', label: '完全平方' },
  { value: 'cross', label: '十字相乘（拓展）' }
]
const formulaMode = ref<FormulaMode>('sqdiff')
const fmA = ref(5)
const fmB = ref(2)
const fmShown = computed(() => {
  if (playing.value) {
    return {
      a: clamp(Math.round(2 + 4 * pingPong(t.value)), 3, 8),
      b: clamp(Math.round(1 + 2 * pingPong(t.value * 1.3 + 0.2)), 1, 3)
    }
  }
  return { a: clamp(Math.round(fmA.value), 2, 9), b: clamp(Math.round(fmB.value), 1, 4) }
})
const fmGeom = computed(() => {
  const a = fmShown.value.a
  const b = Math.min(fmShown.value.b, a - 1)
  const diff = a * a - b * b
  const plus = (a + b) * (a - b)
  return {
    a, b,
    diff, plus,
    a2: a * a, b2: b * b,
    perfect: a * a + 2 * a * b + b * b,
    p1: a + b, p2: a - b,
    // 十字相乘：x² + (p+q)x + pq，取 p = a, q = b
    p: a, q: b, mid: a + b, constTerm: a * b
  }
})

/* ================= 综合与模型 ================= */
type TopicMode = 'divisibility' | 'swap' | 'triangle'
const topicModes: { value: TopicMode; label: string }[] = [
  { value: 'divisibility', label: '整除问题' },
  { value: 'swap', label: '整体代换' },
  { value: 'triangle', label: '三角形三边关系' }
]
const topicMode = ref<TopicMode>('divisibility')
const topicN = ref(5)
const topicNShown = computed(() => (playing.value ? 1 + Math.round(5 * pingPong(t.value)) : clamp(Math.round(topicN.value), 1, 7)))
const divGeom = computed(() => {
  const n = topicNShown.value
  const odd = 2 * n + 1
  const next = 2 * n + 3
  const product = odd * next
  const plusOne = product + 1
  const square = (2 * n + 2) ** 2
  return { n, odd, next, product, plusOne, square, ok: plusOne === square }
})
const swapA = ref(3)
const swapB = ref(2)
const swapGeom = computed(() => {
  const x = clamp(swapA.value, 1, 6)
  const y = clamp(swapB.value, 1, 6)
  const sum = x + y
  const prod = x * y
  const x2y2 = sum * sum - 2 * prod
  const xy2 = x * x - 2 * prod + y * y
  return { x, y, sum, prod, x2y2, xy2 }
})
const triA = ref(5)
const triB = ref(4)
const triC = ref(3)
const triGeom = computed(() => {
  const a = clamp(Math.round(triA.value), 1, 7)
  const b = clamp(Math.round(triB.value), 1, 7)
  const c = clamp(Math.round(triC.value), 1, 7)
  const valid = a + b > c && a + c > b && b + c > a
  const p = a + b + c
  const s = p / 2
  const area2 = s * (s - a) * (s - b) * (s - c)
  // 用恒等变形：a²+b²+c²+2ab+2bc+2ca = (a+b+c)²
  const sq = (a + b + c) ** 2
  const expand = a * a + b * b + c * c + 2 * (a * b + b * c + c * a)
  return { a, b, c, valid, p, s, area2, sq, expand, area: s > 0 && area2 > 0 ? Math.sqrt(area2) : 0 }
})
</script>

<template>
  <div class="player jm3-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">提公因式、套公式、整体代换：把因式分解“还原成整式乘法”看个明白</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button
        v-for="tb in allowedTabs"
        :key="tb.value"
        type="button"
        :class="{ on: tab === tb.value }"
        @click="tab = tb.value"
      >
        {{ tb.label }}
      </button>
    </div>

    <!-- 提公因式法 -->
    <template v-if="tab === 'common'">
      <div class="formula">
        ka + kb = k(a + b)；取 k = {{ commonGeom.k }}，a = {{ commonGeom.a }}，b = {{ commonGeom.b }}：
        {{ commonGeom.left }} + {{ commonGeom.right }} = {{ commonGeom.k }} × ({{ commonGeom.a }} + {{ commonGeom.b }}) = {{ commonGeom.sum }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="提公因式法面积模型动态演示">
        <rect :x="commonGeom.x0" :y="commonGeom.y0" :width="commonGeom.rect.w" :height="commonGeom.rect.h" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <rect :x="commonGeom.x0 + commonGeom.rect.w" :y="commonGeom.y0" :width="commonGeom.rect.w2" :height="commonGeom.rect.h" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <text :x="commonGeom.x0 + commonGeom.rect.w / 2" :y="commonGeom.y0 + commonGeom.rect.h / 2 + 5" text-anchor="middle" font-size="15" fill="var(--j3-blue)">k·a = {{ commonGeom.left }}</text>
        <text :x="commonGeom.x0 + commonGeom.rect.w + commonGeom.rect.w2 / 2" :y="commonGeom.y0 + commonGeom.rect.h / 2 + 5" text-anchor="middle" font-size="15" fill="var(--j3-amber)">k·b = {{ commonGeom.right }}</text>
        <text :x="commonGeom.x0 + (commonGeom.rect.w + commonGeom.rect.w2) / 2" :y="commonGeom.y0 - 12" text-anchor="middle" font-size="13" class="lab-faint">宽 a + b = {{ commonGeom.a + commonGeom.b }}</text>
        <text :x="commonGeom.x0 - 14" :y="commonGeom.y0 + commonGeom.rect.h / 2" text-anchor="end" font-size="13" class="lab-faint">高 k = {{ commonGeom.k }}</text>
        <text x="52" y="182" font-size="15" fill="var(--j3-blue)">整式乘法：k(a + b) = ka + kb</text>
        <text x="52" y="214" font-size="15" fill="var(--j3-green)">因式分解：ka + kb = k(a + b)（面积不变，形式互逆）</text>
        <text x="52" y="252" font-size="12" class="lab-faint">公因式 = 系数的最大公约数 × 各项都含有的字母及其最低次幂；提完后检查括号内是否还能分解</text>
      </svg>
      <div class="legend">
        <span><i style="background: #60a5fa"></i>k·a</span>
        <span><i style="background: #fbbf24"></i>k·b</span>
      </div>
      <div class="sliders">
        <label><span>公因数 k = {{ commonGeom.k }}</span><input v-model.number="commonK" type="range" min="1" max="5" step="1" /></label>
        <label><span>a = {{ commonGeom.a }}</span><input v-model.number="commonA" type="range" min="1" max="4" step="1" /></label>
        <label><span>b = {{ commonGeom.b }}</span><input v-model.number="commonB" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>ka + kb = {{ commonGeom.left }} + {{ commonGeom.right }} = {{ commonGeom.sum }}</span>
        <span>k(a + b) = {{ commonGeom.k }} × {{ commonGeom.a + commonGeom.b }} = {{ commonGeom.factored }}</span>
        <span>因式分解与整式乘法互为逆运算</span>
      </div>
      <p class="note">提公因式时，系数取各项系数的最大公约数；字母取各项都含有的字母，指数取最低次幂。首项系数为负时先提出“−”号，括号内各项都要变号。</p>
    </template>

    <!-- 公式法 -->
    <template v-else-if="tab === 'formula'">
      <div class="picks">
        <button v-for="m in formulaModes" :key="m.value" type="button" :class="{ on: formulaMode === m.value }" @click="formulaMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        <template v-if="formulaMode === 'sqdiff'">
          a² − b² = (a + b)(a − b)；取 a = {{ fmGeom.a }}，b = {{ fmGeom.b }}：{{ fmGeom.a2 }} − {{ fmGeom.b2 }} = {{ fmGeom.diff }} = ({{ fmGeom.p1 }})({{ fmGeom.p2 }})
        </template>
        <template v-else-if="formulaMode === 'perfect'">
          a² + 2ab + b² = (a + b)²；取 a = {{ fmGeom.a }}，b = {{ fmGeom.b }}：{{ fmGeom.a2 }} + {{ 2 * fmGeom.a * fmGeom.b }} + {{ fmGeom.b2 }} = {{ fmGeom.perfect }} = ({{ fmGeom.a }} + {{ fmGeom.b }})²
        </template>
        <template v-else>
          x² + (p + q)x + pq = (x + p)(x + q)；取 p = {{ fmGeom.p }}，q = {{ fmGeom.q }}：x² + {{ fmGeom.mid }}x + {{ fmGeom.constTerm }} = (x + {{ fmGeom.p }})(x + {{ fmGeom.q }})
        </template>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="公式法因式分解动态演示">
        <template v-if="formulaMode === 'sqdiff'">
          <rect x="60" y="56" :width="fmGeom.a * 22" :height="fmGeom.a * 22" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <rect :x="60 + fmGeom.a * 22 - fmGeom.b * 22" :y="56 + fmGeom.a * 22 - fmGeom.b * 22" :width="fmGeom.b * 22" :height="fmGeom.b * 22" fill="var(--j3-red)" fill-opacity="0.22" stroke="var(--j3-red)" stroke-dasharray="5 4" />
          <text :x="60 + fmGeom.a * 11" :y="56 + fmGeom.a * 11 - 16" text-anchor="middle" font-size="15" fill="var(--j3-blue)">a² = {{ fmGeom.a2 }}</text>
          <text :x="60 + fmGeom.a * 22 - fmGeom.b * 11" :y="56 + fmGeom.a * 22 - fmGeom.b * 11 + 4" text-anchor="middle" font-size="11" fill="var(--j3-red)">b² = {{ fmGeom.b2 }}</text>
          <rect x="360" y="92" :width="(fmGeom.a + fmGeom.b) * 16" :height="(fmGeom.a - fmGeom.b) * 20" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <text x="360" y="80" font-size="13" fill="var(--j3-amber)">长 a + b = {{ fmGeom.p1 }}</text>
          <text x="372" y="220" font-size="13" fill="var(--j3-amber)">宽 a − b = {{ fmGeom.p2 }}</text>
          <text x="360" y="252" font-size="14" fill="var(--j3-green)">(a + b)(a − b) = {{ fmGeom.p1 }} × {{ fmGeom.p2 }} = {{ fmGeom.plus }}</text>
        </template>
        <template v-else-if="formulaMode === 'perfect'">
          <rect x="60" y="56" :width="fmGeom.a * 24 + fmGeom.b * 24" :height="fmGeom.a * 24 + fmGeom.b * 24" fill="none" stroke="var(--j3-border)" stroke-width="1.5" />
          <rect x="60" y="56" :width="fmGeom.a * 24" :height="fmGeom.a * 24" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <rect :x="60 + fmGeom.a * 24" y="56" :width="fmGeom.b * 24" :height="fmGeom.a * 24" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <rect x="60" :y="56 + fmGeom.a * 24" :width="fmGeom.a * 24" :height="fmGeom.b * 24" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <rect :x="60 + fmGeom.a * 24" :y="56 + fmGeom.a * 24" :width="fmGeom.b * 24" :height="fmGeom.b * 24" class="lab-area-green" stroke="var(--j3-green)" stroke-width="2" />
          <text :x="60 + fmGeom.a * 12" :y="56 + fmGeom.a * 12 + 5" text-anchor="middle" font-size="15" fill="var(--j3-blue)">a² = {{ fmGeom.a2 }}</text>
          <text :x="60 + fmGeom.a * 24 + fmGeom.b * 12" :y="56 + fmGeom.a * 12 + 4" text-anchor="middle" font-size="11" fill="var(--j3-amber)">ab</text>
          <text :x="60 + fmGeom.a * 12" :y="56 + fmGeom.a * 24 + fmGeom.b * 12 + 4" text-anchor="middle" font-size="11" fill="var(--j3-amber)">ab</text>
          <text :x="60 + fmGeom.a * 24 + fmGeom.b * 12" :y="56 + fmGeom.a * 24 + fmGeom.b * 12 + 4" text-anchor="middle" font-size="11" fill="var(--j3-green)">b² = {{ fmGeom.b2 }}</text>
          <text x="360" y="110" font-size="15" fill="var(--j3-blue)">(a + b)² = a² + 2ab + b²</text>
          <text x="360" y="146" font-size="15" fill="var(--j3-amber)">({{ fmGeom.a }} + {{ fmGeom.b }})² = {{ fmGeom.perfect }}</text>
          <text x="360" y="184" font-size="13" class="lab-faint">中间项 2ab = 2 × {{ fmGeom.a }} × {{ fmGeom.b }} = {{ 2 * fmGeom.a * fmGeom.b }}</text>
          <text x="360" y="216" font-size="13" fill="var(--j3-green)">{{ fmGeom.a2 }} + {{ 2 * fmGeom.a * fmGeom.b }} + {{ fmGeom.b2 }} = {{ fmGeom.perfect }}</text>
        </template>
        <template v-else>
          <rect x="80" y="80" width="300" height="120" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <text x="230" y="124" text-anchor="middle" font-size="20" fill="var(--j3-blue)">x² + {{ fmGeom.mid }}x + {{ fmGeom.constTerm }}</text>
          <text x="230" y="170" text-anchor="middle" font-size="14" class="lab-faint">一次项系数 = p + q = {{ fmGeom.mid }}，常数项 = p·q = {{ fmGeom.constTerm }}</text>
          <text x="420" y="116" font-size="18" fill="var(--j3-green)">(x + {{ fmGeom.p }})(x + {{ fmGeom.q }})</text>
          <text x="420" y="152" font-size="13" class="lab-faint">检验：{{ fmGeom.p }} + {{ fmGeom.q }} = {{ fmGeom.mid }}</text>
          <text x="420" y="180" font-size="13" class="lab-faint">{{ fmGeom.p }} × {{ fmGeom.q }} = {{ fmGeom.constTerm }}</text>
        </template>
        <text x="52" y="266" font-size="12" class="lab-faint">
          {{ formulaMode === 'sqdiff' ? '平方差公式：两项都能写成平方，且符号相反（a² − b²）' : formulaMode === 'perfect' ? '完全平方公式：两项是平方且同号，中间项是它们底数乘积的 ±2 倍' : '十字相乘（拓展）：常数项拆成 p·q，且 p + q 等于一次项系数' }}
        </text>
      </svg>
      <div class="sliders">
        <label><span>a = {{ fmGeom.a }}</span><input v-model.number="fmA" type="range" min="2" max="9" step="1" /></label>
        <label><span>b = {{ fmGeom.b }}</span><input v-model.number="fmB" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>a² = {{ fmGeom.a2 }}，b² = {{ fmGeom.b2 }}</span>
        <span>a² − b² = {{ fmGeom.diff }}</span>
        <span>(a + b)(a − b) = {{ fmGeom.plus }}</span>
        <template v-if="formulaMode === 'perfect'">
          <span>a² + 2ab + b² = {{ fmGeom.perfect }}</span>
        </template>
        <template v-else-if="formulaMode === 'cross'">
          <span>(x + p)(x + q) = x² + {{ fmGeom.mid }}x + {{ fmGeom.constTerm }}</span>
        </template>
      </div>
      <p class="note">因式分解要“先看公因式，再用公式，最后检查能否继续分解”。平方差要求“两项、异号、都是平方”；完全平方要求“三项、两项平方同号、中间项是底数乘积的 2 倍”。</p>
    </template>

    <!-- 综合与模型 -->
    <template v-else>
      <div class="picks">
        <button v-for="m in topicModes" :key="m.value" type="button" :class="{ on: topicMode === m.value }" @click="topicMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <template v-if="topicMode === 'divisibility'">
        <div class="formula">
          连续两个奇数之积加 1 是完全平方：取 n = {{ divGeom.n }}，({{ divGeom.odd }}) × ({{ divGeom.next }}) + 1 = {{ divGeom.plusOne }} = {{ 2 * divGeom.n + 2 }}²
        </div>
        <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="因式分解与整除规律动态演示">
          <rect x="70" y="64" width="220" height="110" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <text x="180" y="108" text-anchor="middle" font-size="18" fill="var(--j3-blue)">(2n + 1)(2n + 3) + 1</text>
          <text x="180" y="144" text-anchor="middle" font-size="14" class="lab-faint">= 4n² + 8n + 4 = (2n + 2)²</text>
          <text x="360" y="102" font-size="15" fill="var(--j3-green)">n = {{ divGeom.n }} 时：{{ divGeom.odd }} × {{ divGeom.next }} + 1 = {{ divGeom.plusOne }}</text>
          <text x="360" y="140" font-size="15" fill="var(--j3-amber)">(2n + 2)² = {{ 2 * divGeom.n + 2 }}² = {{ divGeom.square }}</text>
          <text x="360" y="176" font-size="13" class="lab-faint">{{ divGeom.ok ? '验证成立：和是 2n + 2 的平方' : '验证失败' }}</text>
          <text x="70" y="226" font-size="13" class="lab-faint">先展开、再配方成完全平方，是证明“某式是完全平方数 / 能被某数整除”的常用方法</text>
          <text x="70" y="254" font-size="12" class="lab-faint">类似地：a² − b² 能被 a + b 与 a − b 整除；n³ − n = n(n − 1)(n + 1) 是三个连续整数的积</text>
        </svg>
        <div class="sliders">
          <label><span>n = {{ divGeom.n }}</span><input v-model.number="topicN" type="range" min="1" max="7" step="1" /></label>
        </div>
        <div class="readout">
          <span>奇数：{{ divGeom.odd }} 与 {{ divGeom.next }}</span>
          <span>乘积 + 1 = {{ divGeom.plusOne }}</span>
          <span>({{ 2 * divGeom.n + 2 }})² = {{ divGeom.square }}</span>
          <span>{{ divGeom.ok ? '完全平方' : '不成立' }}</span>
        </div>
      </template>
      <template v-else-if="topicMode === 'swap'">
        <div class="formula">
          x + y = {{ swapGeom.sum }}，xy = {{ swapGeom.prod }} → x² + y² = (x + y)² − 2xy = {{ swapGeom.sum }}² − 2 × {{ swapGeom.prod }} = {{ swapGeom.x2y2 }}
        </div>
        <svg class="lab-svg" viewBox="0 0 640 260" role="img" aria-label="整体代换求值动态演示">
          <rect x="60" y="62" width="250" height="112" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <text x="185" y="104" text-anchor="middle" font-size="17" fill="var(--j3-blue)">(x + y)² = x² + 2xy + y²</text>
          <text x="185" y="140" text-anchor="middle" font-size="14" fill="var(--j3-blue)">{{ swapGeom.sum }}² = x² + y² + 2 × {{ swapGeom.prod }}</text>
          <text x="348" y="102" font-size="15" fill="var(--j3-green)">x² + y² = (x + y)² − 2xy</text>
          <text x="348" y="138" font-size="15" fill="var(--j3-green)">= {{ swapGeom.sum * swapGeom.sum }} − {{ 2 * swapGeom.prod }} = {{ swapGeom.x2y2 }}</text>
          <text x="348" y="174" font-size="14" fill="var(--j3-amber)">(x − y)² = (x + y)² − 4xy = {{ swapGeom.xy2 }}</text>
          <text x="60" y="218" font-size="13" class="lab-faint">取 x = {{ swapGeom.x }}，y = {{ swapGeom.y }}：x² + y² = {{ swapGeom.x * swapGeom.x + swapGeom.y * swapGeom.y }}，与公式结果一致</text>
          <text x="60" y="244" font-size="12" class="lab-faint">遇到“已知和与积，求平方和”类问题，直接用完全平方公式变形整体代入，不必分别求出 x、y</text>
        </svg>
        <div class="sliders">
          <label><span>x = {{ swapGeom.x }}</span><input v-model.number="swapA" type="range" min="1" max="6" step="1" /></label>
          <label><span>y = {{ swapGeom.y }}</span><input v-model.number="swapB" type="range" min="1" max="6" step="1" /></label>
        </div>
        <div class="readout">
          <span>x + y = {{ swapGeom.sum }}</span>
          <span>xy = {{ swapGeom.prod }}</span>
          <span>x² + y² = {{ swapGeom.x2y2 }}</span>
          <span>(x − y)² = {{ swapGeom.xy2 }}</span>
        </div>
      </template>
      <template v-else>
        <div class="formula">
          三边 a = {{ triGeom.a }}，b = {{ triGeom.b }}，c = {{ triGeom.c }}：{{ triGeom.valid ? '满足三角形三边关系' : '不满足三边关系' }}；周长 p = {{ triGeom.p }}，(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)
        </div>
        <svg class="lab-svg" viewBox="0 0 640 260" role="img" aria-label="三边关系与恒等变形动态演示">
          <polygon v-if="triGeom.valid" points="160,60 260,210 60,210" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <text v-if="triGeom.valid" x="160" y="44" text-anchor="middle" font-size="12" class="lab-faint">示意三角形</text>
          <text v-if="!triGeom.valid" x="160" y="140" text-anchor="middle" font-size="13" fill="var(--j3-red)">三条线段不能围成三角形</text>
          <text x="330" y="78" font-size="15" fill="var(--j3-blue)">(a + b + c)² = {{ triGeom.sq }}</text>
          <text x="330" y="112" font-size="14" class="lab-faint">展开 = a² + b² + c² + 2(ab + bc + ca)</text>
          <text x="330" y="146" font-size="14" class="lab-faint">= {{ triGeom.expand }}</text>
          <text x="330" y="182" font-size="14" fill="var(--j3-green)">{{ triGeom.valid ? '面积 ≈ ' + fmt(triGeom.area, 2) + '（海伦公式 s(s−a)(s−b)(s−c)）' : '边长不满足任意两边之和大于第三边' }}</text>
          <text x="60" y="244" font-size="12" class="lab-faint">因式分解与完全平方恒等式常用来处理“三边关系 + 代数变形”的综合题</text>
        </svg>
        <div class="sliders">
          <label><span>a = {{ triGeom.a }}</span><input v-model.number="triA" type="range" min="1" max="7" step="1" /></label>
          <label><span>b = {{ triGeom.b }}</span><input v-model.number="triB" type="range" min="1" max="7" step="1" /></label>
          <label><span>c = {{ triGeom.c }}</span><input v-model.number="triC" type="range" min="1" max="7" step="1" /></label>
        </div>
        <div class="readout">
          <span>a + b + c = {{ triGeom.p }}</span>
          <span>(a + b + c)² = {{ triGeom.sq }}</span>
          <span>展开 = {{ triGeom.expand }}</span>
          <span>{{ triGeom.valid ? '能构成三角形' : '不能构成三角形' }}</span>
          <span v-if="triGeom.valid">面积 ≈ {{ fmt(triGeom.area, 2) }}</span>
        </div>
      </template>
      <p class="note">综合题里因式分解常与“整体代换、配方、非负性、整除”结合：先把式子化成乘积或平方形式，再根据已知条件整体代入或判断符号。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
