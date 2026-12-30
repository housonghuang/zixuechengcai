<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'side' | 'lines' | 'angle' | 'exterior' | 'topic'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '概念与分类' },
  { value: 'side', label: '三边关系' },
  { value: 'lines', label: '三条重要线段' },
  { value: 'angle', label: '内角和' },
  { value: 'exterior', label: '外角性质' },
  { value: 'topic', label: '三角形模型' }
]

const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '三角形实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

type Pt = { x: number; y: number }
const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI
const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const poly = (pts: Pt[]) => pts.map((p) => `${p.x},${p.y}`).join(' ')
const mid = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })

function angleAt(v: Pt, a: Pt, b: Pt) {
  const v1 = { x: a.x - v.x, y: a.y - v.y }
  const v2 = { x: b.x - v.x, y: b.y - v.y }
  const den = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y)
  if (!den) return 0
  return deg(Math.acos(clamp((v1.x * v2.x + v1.y * v2.y) / den, -1, 1)))
}
function arcPath(v: Pt, a: Pt, b: Pt, r: number) {
  const a1 = Math.atan2(a.y - v.y, a.x - v.x)
  const a2 = Math.atan2(b.y - v.y, b.x - v.x)
  const p1 = { x: v.x + r * Math.cos(a1), y: v.y + r * Math.sin(a1) }
  const p2 = { x: v.x + r * Math.cos(a2), y: v.y + r * Math.sin(a2) }
  let diff = a2 - a1
  while (diff < -Math.PI) diff += Math.PI * 2
  while (diff > Math.PI) diff -= Math.PI * 2
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 ${diff > 0 ? 1 : 0} ${p2.x} ${p2.y}`
}
/** 把原始点集等比缩放并居中放进指定画框 */
function fitPts(pts: Pt[], x0: number, y0: number, w: number, h: number, pad = 40): Pt[] {
  const xs = pts.map((p) => p.x)
  const ys = pts.map((p) => p.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const sw = Math.max(1e-6, maxX - minX)
  const sh = Math.max(1e-6, maxY - minY)
  const s = Math.min((w - 2 * pad) / sw, (h - 2 * pad) / sh)
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  return pts.map((p) => ({ x: x0 + w / 2 + (p.x - cx) * s, y: y0 + h / 2 + (p.y - cy) * s }))
}

/* ================= 概念与分类 ================= */
const cN = ref(3)
const cApex = ref(60)
const cApexShown = computed(() => (playing.value ? 30 + 96 * pingPong(t.value) : cApex.value))
const cTri = computed(() => {
  const apex = clamp(cApexShown.value, 20, 150)
  const base = (180 - apex) / 2
  const half = 180 * Math.cos(rad(base))
  const h = 180 * Math.sin(rad(base))
  const A = { x: 320, y: 236 - h }
  const B = { x: 320 - half, y: 236 }
  const C = { x: 320 + half, y: 236 }
  const kind = apex < 89.5 ? '锐角三角形' : Math.abs(apex - 90) < 0.5 ? '直角三角形' : '钝角三角形'
  const n = clamp(Math.round(cN.value), 1, 5)
  const marks = Array.from({ length: n }, (_, i) => {
    const f = (i + 1) / (n + 1)
    return { x: B.x + (C.x - B.x) * f, y: B.y }
  })
  return { A, B, C, apex, base, kind, marks, n, count: ((n + 2) * (n + 1)) / 2 }
})

/* ================= 三边关系 ================= */
const sC = ref(5)
const sCShown = computed(() => (playing.value ? 2 + 9.6 * pingPong(t.value) : sC.value))
const sideTri = computed(() => {
  const c = clamp(sCShown.value, 1, 13)
  const a = 4
  const b = 7
  const valid = c > Math.abs(b - a) && c < a + b
  const rawB = { x: 0, y: 0 }
  const rawC = { x: c, y: 0 }
  let rawA = { x: c / 2, y: 1.2 }
  if (valid) {
    const x = (a * a + c * c - b * b) / (2 * c)
    rawA = { x, y: -Math.sqrt(Math.max(0, a * a - x * x)) }
  }
  const [B, C, A] = fitPts([rawB, rawC, rawA], 0, 30, 640, 240, 46)
  const ints = []
  for (let k = Math.floor(Math.abs(b - a)) + 1; k <= Math.ceil(a + b) - 1; k++) {
    if (k > Math.abs(b - a) && k < a + b) ints.push(k)
  }
  const odds = ints.filter((k) => k % 2 === 1)
  return { c: Number(c.toFixed(1)), valid, A, B, C, ints, odds, a, b }
})

/* ================= 三条重要线段 ================= */
const lAx = ref(280)
const lAy = ref(140)
const lMode = ref<'median' | 'altitude' | 'bisector'>('median')
const lModes: { value: 'median' | 'altitude' | 'bisector'; label: string }[] = [
  { value: 'median', label: '中线 AD' },
  { value: 'altitude', label: '高 AH' },
  { value: 'bisector', label: '角平分线 AE' }
]
const lGeom = computed(() => {
  const ax = playing.value ? 150 + 240 * pingPong(t.value) : lAx.value
  const ay = lAy.value
  const rawB: Pt = { x: 0, y: 0 }
  const rawC: Pt = { x: 360, y: 0 }
  const rawA: Pt = { x: ax - 40, y: -ay }
  const [B, C, A] = fitPts([rawB, rawC, rawA], 0, 34, 640, 236, 42)
  const D = mid(B, C)
  const H = { x: A.x, y: (B.y + C.y) / 2 }
  // 角平分线：E 分 BC 为 AB : AC
  const ab = Math.hypot(A.x - B.x, A.y - B.y)
  const ac = Math.hypot(A.x - C.x, A.y - C.y)
  const E = { x: B.x + ((C.x - B.x) * ab) / (ab + ac), y: B.y }
  const angA = angleAt(A, B, C)
  const angB = angleAt(B, A, C)
  const angC = angleAt(C, A, B)
  const area = Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / 2 / 900
  return { A, B, C, D, H, E, angA, angB, angC, area, ah: Math.abs(B.y - A.y) / 18, ratio: ab / ac }
})

/* ================= 内角和 ================= */
const aA = ref(50)
const aB = ref(60)
const aAShown = computed(() => (playing.value ? 30 + 44 * pingPong(t.value) : aA.value))
const angGeom = computed(() => {
  const A = clamp(aAShown.value, 30, 80)
  const B = clamp(aB.value, 30, 80)
  const C = 180 - A - B
  const bc = 260
  const ab = (bc * Math.sin(rad(C))) / Math.sin(rad(A))
  const rawB: Pt = { x: 0, y: 0 }
  const rawC: Pt = { x: bc, y: 0 }
  const rawA: Pt = { x: ab * Math.cos(rad(B)), y: -ab * Math.sin(rad(B)) }
  const [pB, pC, pA] = fitPts([rawB, rawC, rawA], 0, 40, 640, 228, 46)
  return { A, B, C, A0: pA, B0: pB, C0: pC, right: Math.abs(C - 90) < 0.6 }
})

/* ================= 外角 ================= */
const eA = ref(40)
const eAShown = computed(() => (playing.value ? 20 + 48 * pingPong(t.value) : eA.value))
const extGeom = computed(() => {
  const A = clamp(eAShown.value, 20, 70)
  const B = 62
  const C = 180 - A - B
  const bc = 280
  const ab = (bc * Math.sin(rad(C))) / Math.sin(rad(A))
  const rawB: Pt = { x: 0, y: 0 }
  const rawC: Pt = { x: bc, y: 0 }
  const rawA: Pt = { x: ab * Math.cos(rad(B)), y: -ab * Math.sin(rad(B)) }
  const [pB, pC, pA] = fitPts([rawB, rawC, rawA], 0, 36, 640, 230, 52)
  const D = { x: pC.x + 86, y: pC.y }
  const extC = A + B
  const extA = 180 - A
  const extB = 180 - B
  return { A, B, C, extC, extA, extB, A0: pA, B0: pB, C0: pC, D }
})

/* ================= 三角形模型 ================= */
type Model = 'bowtie' | 'dart' | 'bisector' | 'equality'
const topicModels: { value: Model; label: string }[] = [
  { value: 'bowtie', label: '8 字模型' },
  { value: 'dart', label: '飞镖模型' },
  { value: 'bisector', label: '双角平分线' },
  { value: 'equality', label: '三边等式' }
]
const topicModel = ref<Model>('bowtie')
const topicA = ref(45)
const topicAShown = computed(() => (playing.value ? 30 + 40 * pingPong(t.value) : topicA.value))
const bowtie = computed(() => {
  const A = clamp(topicAShown.value, 20, 70)
  const C = 55
  // 8 字：线段 AD 与 BC 交于 O，∠A + ∠C = ∠B + ∠D
  const P: Pt = { x: 110, y: 58 }
  const Q: Pt = { x: 530, y: 58 }
  const R: Pt = { x: 110, y: 226 }
  const S: Pt = { x: 530, y: 226 }
  // 让 O 位于中间：A 上方左、D 下方右、B 下方左、C 上方右
  const O: Pt = { x: 320, y: 142 }
  const angA = A
  const angC = C
  const angB = 48
  const angD = angA + angC - angB
  return { P, Q, R, S, O, angA, angC, angB, angD }
})
const dart = computed(() => {
  const A = clamp(topicAShown.value, 20, 70)
  const Bx = 150
  const Cx = 500
  const topY = 52
  const baseY = 228
  const Apex: Pt = { x: 320, y: topY }
  const B: Pt = { x: Bx, y: baseY }
  const C: Pt = { x: Cx, y: baseY }
  const D: Pt = { x: 320, y: 178 }
  const angA = angleAt(Apex, B, C)
  const angB = angleAt(B, Apex, D)
  const angC = angleAt(C, Apex, D)
  const innerD = angleAt(D, B, C)
  return { Apex, B, C, D, angA, angB, angC, innerD, outerD: 360 - innerD, sum: angA + angB + angC }
})
const doubleBis = computed(() => {
  const A = clamp(topicAShown.value * 1.6, 30, 120)
  const B = (180 - A) / 2
  const boc = 90 + A / 2
  const w = 200 * Math.cos(rad(B))
  const baseY = 200 * Math.sin(rad(B))
  const rawA: Pt = { x: 0, y: 0 }
  const rawB: Pt = { x: w, y: baseY }
  const rawC: Pt = { x: -w, y: baseY }
  // O：两底角平分线交点，在对称轴上，到底边距离 = w·tan(B/2)
  const inRaw: Pt = { x: 0, y: baseY - w * Math.tan(rad(B / 2)) }
  const [Ap, Bp, Cp, Op] = fitPts([rawA, rawB, rawC, inRaw], 0, 40, 640, 224, 54)
  return { A, B, B0: Bp, C0: Cp, A0: Ap, O: Op, boc }
})
const equality = computed(() => {
  const a = clamp(Math.round(topicAShown.value / 8), 1, 7)
  const b = 4
  const c = 4
  const diff = a * a + b * b + c * c - a * b - b * c - c * a
  const half = ((a - b) ** 2 + (b - c) ** 2 + (c - a) ** 2) / 2
  return { a, b, c, diff, half, equi: diff === 0 }
})
</script>

<template>
  <div class="player jm3-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖滑块、看变化、说依据：把三角形的边、角与重要线段“动”起来</span>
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

    <!-- 概念与分类 -->
    <template v-if="tab === 'concept'">
      <div class="formula">按角分类：{{ cTri.kind }}（顶角 {{ fmt(cTri.apex, 0) }}°）；底边分点 {{ cTri.n }} 个 → 共 {{ cTri.count }} 个三角形</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="三角形概念与分类动态演示">
        <polygon :points="poly([cTri.A, cTri.B, cTri.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <line v-for="(m, i) in cTri.marks" :key="'cm' + i" :x1="cTri.A.x" :y1="cTri.A.y" :x2="m.x" :y2="m.y" class="lab-amber" :opacity="0.75" />
        <line :x1="cTri.A.x" :y1="cTri.A.y" :x2="cTri.B.x" :y2="cTri.B.y" class="lab-blue" />
        <line :x1="cTri.A.x" :y1="cTri.A.y" :x2="cTri.C.x" :y2="cTri.C.y" class="lab-blue" />
        <line :x1="cTri.B.x" :y1="cTri.B.y" :x2="cTri.C.x" :y2="cTri.C.y" class="lab-blue" />
        <path :d="arcPath(cTri.A, cTri.B, cTri.C, 32)" class="lab-amber" />
        <circle :cx="cTri.A.x" :cy="cTri.A.y" r="5" class="lab-dot-amber" />
        <circle :cx="cTri.B.x" :cy="cTri.B.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="cTri.C.x" :cy="cTri.C.y" r="4.5" class="lab-dot-blue" />
        <circle v-for="(m, i) in cTri.marks" :key="'cp' + i" :cx="m.x" :cy="m.y" r="3.5" class="lab-dot-amber" />
        <text :x="cTri.A.x" :y="cTri.A.y - 12" text-anchor="middle" font-size="13">A</text>
        <text :x="cTri.B.x - 16" :y="cTri.B.y + 6" font-size="13">B</text>
        <text :x="cTri.C.x + 8" :y="cTri.C.y + 6" font-size="13">C</text>
        <text :x="cTri.A.x + 36" :y="cTri.A.y + 30" font-size="12" class="lab-faint">{{ fmt(cTri.apex, 0) }}°</text>
        <text :x="cTri.B.x + 12" :y="cTri.B.y - 16" font-size="12" class="lab-faint">{{ fmt(cTri.base, 1) }}°</text>
        <text :x="cTri.C.x - 50" :y="cTri.C.y - 16" font-size="12" class="lab-faint">{{ fmt(cTri.base, 1) }}°</text>
        <text x="24" y="26" font-size="12" class="lab-faint">{{ cTri.kind }}：三个角都小于 90° 是锐角；有一个角是 90° 是直角；有一个角大于 90° 是钝角</text>
        <text x="24" y="268" font-size="12" class="lab-faint">底边上的点与 A 连线：线段数 = 1 + 2 + … + {{ cTri.n + 1 }} = {{ cTri.count }}</text>
      </svg>
      <div class="legend">
        <span><i style="background: #60a5fa"></i>三角形三边</span>
        <span><i style="background: #fbbf24"></i>底边分点与连线</span>
      </div>
      <div class="sliders">
        <label><span>顶角 ∠A = {{ fmt(cTri.apex, 0) }}°</span><input v-model.number="cApex" type="range" min="20" max="140" step="1" /></label>
        <label><span>底边分点数 = {{ cN }}</span><input v-model.number="cN" type="range" min="1" max="5" step="1" /></label>
      </div>
      <div class="readout">
        <span>类型：{{ cTri.kind }}</span>
        <span>∠A = {{ fmt(cTri.apex, 0) }}°</span>
        <span>∠B = ∠C = {{ fmt(cTri.base, 1) }}°</span>
        <span>共 {{ cTri.count }} 个三角形</span>
      </div>
      <p class="note">按角分类看最大角；按边分类看两边是否相等（等腰）或三边是否相等（等边）。数三角形时按底边线段有序数，做到不重不漏。</p>
    </template>

    <!-- 三边关系 -->
    <template v-else-if="tab === 'side'">
      <div class="formula">
        已知两边为 4、7，第三边 c = {{ sideTri.c }}：|7 − 4| &lt; c &lt; 7 + 4 → {{ sideTri.valid ? '能组成三角形' : '不能组成三角形' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="三角形三边关系动态演示">
        <polygon v-if="sideTri.valid" :points="poly([sideTri.A, sideTri.B, sideTri.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <line v-if="!sideTri.valid" :x1="sideTri.B.x" :y1="sideTri.B.y" :x2="sideTri.C.x" :y2="sideTri.C.y" class="lab-red" stroke-width="3" />
        <line :x1="sideTri.B.x" :y1="sideTri.B.y" :x2="sideTri.C.x" :y2="sideTri.C.y" class="lab-blue" />
        <line :x1="sideTri.A.x" :y1="sideTri.A.y" :x2="sideTri.B.x" :y2="sideTri.B.y" class="lab-green" />
        <line :x1="sideTri.A.x" :y1="sideTri.A.y" :x2="sideTri.C.x" :y2="sideTri.C.y" class="lab-green" />
        <circle :cx="sideTri.A.x" :cy="sideTri.A.y" r="5" class="lab-dot-amber" />
        <circle :cx="sideTri.B.x" :cy="sideTri.B.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="sideTri.C.x" :cy="sideTri.C.y" r="4.5" class="lab-dot-blue" />
        <text :x="sideTri.A.x" :y="sideTri.A.y - 12" text-anchor="middle" font-size="13">A</text>
        <text :x="sideTri.B.x - 16" :y="sideTri.B.y + 6" font-size="13">B</text>
        <text :x="sideTri.C.x + 8" :y="sideTri.C.y + 6" font-size="13">C</text>
        <text :x="(sideTri.A.x + sideTri.B.x) / 2 - 26" :y="(sideTri.A.y + sideTri.B.y) / 2" font-size="13" fill="var(--j3-green)">AB = 4</text>
        <text :x="(sideTri.A.x + sideTri.C.x) / 2 + 8" :y="(sideTri.A.y + sideTri.C.y) / 2" font-size="13" fill="var(--j3-green)">AC = 7</text>
        <text :x="(sideTri.B.x + sideTri.C.x) / 2" :y="sideTri.B.y + 24" text-anchor="middle" font-size="13" fill="var(--j3-blue)">BC = {{ sideTri.c }}</text>
        <text x="24" y="26" font-size="12" :fill="sideTri.valid ? 'var(--j3-green)' : 'var(--j3-red)'">
          {{ sideTri.valid ? '4 + 7 > ' + sideTri.c + '，7 − 4 < ' + sideTri.c + '，满足两边之和大于第三边' : '不满足两边之和大于第三边，三条线段不能围成三角形' }}
        </text>
        <text x="24" y="268" font-size="12" class="lab-faint">
          整数边 c 可取：{{ sideTri.ints.join('、') }}；其中奇数有 {{ sideTri.odds.length }} 个（{{ sideTri.odds.join('、') }}）
        </text>
      </svg>
      <div class="legend">
        <span><i style="background: #34d399"></i>已知两边 4、7</span>
        <span><i style="background: #60a5fa"></i>第三边 c</span>
      </div>
      <div class="sliders">
        <label><span>第三边 c = {{ sideTri.c }}</span><input v-model.number="sC" type="range" min="1" max="13" step="0.2" /></label>
      </div>
      <div class="readout">
        <span>三边：4、7、{{ sideTri.c }}</span>
        <span>取值范围：3 &lt; c &lt; 11</span>
        <span>{{ sideTri.valid ? '能构成三角形' : '不能构成三角形' }}</span>
        <span>整数边 {{ sideTri.ints.length }} 个</span>
      </div>
      <p class="note">判断三条线段能否组成三角形，只需比较较短的两边之和是否大于最长边；求第三边范围时用“两边之差 &lt; 第三边 &lt; 两边之和”。</p>
    </template>

    <!-- 三条重要线段 -->
    <template v-else-if="tab === 'lines'">
      <div class="formula">
        {{ lMode === 'median' ? '中线 AD：D 为 BC 中点 → S△ABD = S△ACD = ½S△ABC' : lMode === 'altitude' ? '高 AH：AH ⊥ BC，垂足为 H' : '角平分线 AE：∠BAE = ∠CAE = ½∠A' }}
      </div>
      <div class="picks">
        <button v-for="m in lModes" :key="m.value" type="button" :class="{ on: lMode === m.value }" @click="lMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 290" role="img" aria-label="三角形三条重要线段动态演示">
        <polygon :points="poly([lGeom.A, lGeom.B, lGeom.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <template v-if="lMode === 'median'">
          <polygon :points="poly([lGeom.A, lGeom.B, lGeom.D])" class="lab-area-amber" />
          <polygon :points="poly([lGeom.A, lGeom.C, lGeom.D])" class="lab-area-green" />
          <line :x1="lGeom.A.x" :y1="lGeom.A.y" :x2="lGeom.D.x" :y2="lGeom.D.y" class="lab-amber" />
          <circle :cx="lGeom.D.x" :cy="lGeom.D.y" r="4.5" class="lab-dot-amber" />
          <text :x="lGeom.D.x" :y="lGeom.D.y + 20" text-anchor="middle" font-size="12" class="lab-faint">D（BC 中点）</text>
        </template>
        <template v-else-if="lMode === 'altitude'">
          <line :x1="lGeom.A.x" :y1="lGeom.A.y" :x2="lGeom.H.x" :y2="lGeom.H.y" class="lab-amber" />
          <path :d="`M ${lGeom.H.x} ${lGeom.H.y} L ${lGeom.H.x + 12} ${lGeom.H.y} L ${lGeom.H.x + 12} ${lGeom.H.y - 12}`" class="lab-green" />
          <circle :cx="lGeom.H.x" :cy="lGeom.H.y" r="4.5" class="lab-dot-amber" />
          <text :x="lGeom.H.x + 8" :y="lGeom.H.y + 20" font-size="12" class="lab-faint">H（垂足）</text>
        </template>
        <template v-else>
          <line :x1="lGeom.A.x" :y1="lGeom.A.y" :x2="lGeom.E.x" :y2="lGeom.E.y" class="lab-amber" />
          <path :d="arcPath(lGeom.A, lGeom.B, lGeom.E, 28)" class="lab-purple" />
          <path :d="arcPath(lGeom.A, lGeom.E, lGeom.C, 28)" class="lab-purple" />
          <circle :cx="lGeom.E.x" :cy="lGeom.E.y" r="4.5" class="lab-dot-amber" />
          <text :x="lGeom.E.x" :y="lGeom.E.y + 20" text-anchor="middle" font-size="12" class="lab-faint">E</text>
          <text :x="lGeom.A.x + 36" :y="lGeom.A.y + 30" font-size="11" class="lab-faint">∠BAE = {{ fmt(lGeom.angA / 2, 1) }}°</text>
          <text :x="lGeom.A.x - 84" :y="lGeom.A.y + 34" font-size="11" class="lab-faint">∠CAE = {{ fmt(lGeom.angA / 2, 1) }}°</text>
        </template>
        <circle :cx="lGeom.A.x" :cy="lGeom.A.y" r="5" class="lab-dot-amber" />
        <circle :cx="lGeom.B.x" :cy="lGeom.B.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="lGeom.C.x" :cy="lGeom.C.y" r="4.5" class="lab-dot-blue" />
        <text :x="lGeom.A.x" :y="lGeom.A.y - 12" text-anchor="middle" font-size="13">A</text>
        <text :x="lGeom.B.x - 16" :y="lGeom.B.y + 6" font-size="13">B</text>
        <text :x="lGeom.C.x + 8" :y="lGeom.C.y + 6" font-size="13">C</text>
        <text x="24" y="26" font-size="12" class="lab-faint">
          拖动顶点 A 的横坐标，观察中线、高、角平分线的位置与长度变化（三角形不一定等腰）
        </text>
      </svg>
      <div class="sliders">
        <label><span>A 点横坐标 = {{ lAx }}</span><input v-model.number="lAx" type="range" min="150" max="400" step="5" /></label>
        <label><span>A 点高度 = {{ lAy }}</span><input v-model.number="lAy" type="range" min="70" max="190" step="5" /></label>
      </div>
      <div class="readout">
        <span>∠A = {{ fmt(lGeom.angA) }}°</span>
        <span>∠B = {{ fmt(lGeom.angB) }}°</span>
        <span>∠C = {{ fmt(lGeom.angC) }}°</span>
        <template v-if="lMode === 'median'">
          <span>BD = DC，S△ABD = S△ACD</span>
        </template>
        <template v-else-if="lMode === 'altitude'">
          <span>AH = {{ fmt(lGeom.ah) }}（示意长度）</span>
          <span>AH ⊥ BC</span>
        </template>
        <template v-else>
          <span>BE : EC = AB : AC = {{ fmt(lGeom.ratio, 2) }}</span>
          <span>∠BAE = ∠CAE = {{ fmt(lGeom.angA / 2) }}°</span>
        </template>
      </div>
      <p class="note">三角形的三条中线交于重心，三条高（所在直线）交于垂足所在直线，三条角平分线交于内心；中线把三角形分成面积相等的两部分。</p>
    </template>

    <!-- 内角和 -->
    <template v-else-if="tab === 'angle'">
      <div class="formula">∠A + ∠B + ∠C = {{ angGeom.A }}° + {{ angGeom.B }}° + {{ angGeom.C }}° = 180°</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="三角形内角和动态演示">
        <polygon :points="poly([angGeom.A0, angGeom.B0, angGeom.C0])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <path :d="arcPath(angGeom.A0, angGeom.B0, angGeom.C0, 34)" class="lab-area-amber" />
        <path :d="arcPath(angGeom.B0, angGeom.A0, angGeom.C0, 32)" class="lab-area-green" />
        <path :d="arcPath(angGeom.C0, angGeom.A0, angGeom.B0, 30)" class="lab-area-red" />
        <circle :cx="angGeom.A0.x" :cy="angGeom.A0.y" r="5" class="lab-dot-amber" />
        <circle :cx="angGeom.B0.x" :cy="angGeom.B0.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="angGeom.C0.x" :cy="angGeom.C0.y" r="4.5" class="lab-dot-blue" />
        <text :x="angGeom.A0.x" :y="angGeom.A0.y - 14" text-anchor="middle" font-size="13">A</text>
        <text :x="angGeom.B0.x - 16" :y="angGeom.B0.y + 22" font-size="13">B</text>
        <text :x="angGeom.C0.x + 8" :y="angGeom.C0.y + 22" font-size="13">C</text>
        <text :x="angGeom.A0.x + 30" :y="angGeom.A0.y + 34" font-size="12" fill="var(--j3-amber)">∠A = {{ angGeom.A }}°</text>
        <text :x="angGeom.B0.x + 42" :y="angGeom.B0.y - 14" font-size="12" fill="var(--j3-green)">∠B = {{ angGeom.B }}°</text>
        <text :x="angGeom.C0.x - 110" :y="angGeom.C0.y - 14" font-size="12" fill="var(--j3-red)">∠C = {{ angGeom.C }}°</text>
        <text x="24" y="26" font-size="12" class="lab-faint">
          {{ angGeom.right ? '当前 ∠C = 90°，是直角三角形：两锐角互余（∠A + ∠B = 90°）' : '任意三角形的三个内角之和恒等于 180°' }}
        </text>
        <text x="24" y="268" font-size="12" class="lab-faint">过顶点作对边的平行线，可把三个内角“拼”成一个平角，从而说明内角和为 180°</text>
      </svg>
      <div class="legend">
        <span><i style="background: #fbbf24"></i>∠A</span>
        <span><i style="background: #34d399"></i>∠B</span>
        <span><i style="background: #f87171"></i>∠C</span>
      </div>
      <div class="sliders">
        <label><span>∠A = {{ angGeom.A }}°</span><input v-model.number="aA" type="range" min="30" max="74" step="1" /></label>
        <label><span>∠B = {{ angGeom.B }}°</span><input v-model.number="aB" type="range" min="30" max="80" step="1" /></label>
      </div>
      <div class="readout">
        <span>∠A = {{ angGeom.A }}°</span>
        <span>∠B = {{ angGeom.B }}°</span>
        <span>∠C = {{ angGeom.C }}°</span>
        <span>三角之和 = 180°</span>
      </div>
      <p class="note">已知两角求第三角用“180° 减去另外两角”；直角三角形两锐角互余；折叠问题中常常利用对应角相等把未知角转化到三角形中。</p>
    </template>

    <!-- 外角性质 -->
    <template v-else-if="tab === 'exterior'">
      <div class="formula">外角 ∠ACD = ∠A + ∠B = {{ extGeom.A }}° + {{ extGeom.B }}° = {{ extGeom.extC }}°</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="三角形外角性质动态演示">
        <polygon :points="poly([extGeom.A0, extGeom.B0, extGeom.C0])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <line :x1="extGeom.C0.x" :y1="extGeom.C0.y" :x2="extGeom.D.x" :y2="extGeom.D.y" class="lab-amber" />
        <path :d="arcPath(extGeom.C0, extGeom.A0, extGeom.D, 44)" class="lab-area-amber" />
        <path :d="arcPath(extGeom.A0, extGeom.B0, extGeom.C0, 32)" class="lab-area-green" />
        <path :d="arcPath(extGeom.B0, extGeom.A0, extGeom.C0, 30)" class="lab-area-green" />
        <circle :cx="extGeom.A0.x" :cy="extGeom.A0.y" r="5" class="lab-dot-amber" />
        <circle :cx="extGeom.B0.x" :cy="extGeom.B0.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="extGeom.C0.x" :cy="extGeom.C0.y" r="4.5" class="lab-dot-blue" />
        <text :x="extGeom.A0.x" :y="extGeom.A0.y - 14" text-anchor="middle" font-size="13">A</text>
        <text :x="extGeom.B0.x - 16" :y="extGeom.B0.y + 20" font-size="13">B</text>
        <text :x="extGeom.C0.x" :y="extGeom.C0.y + 24" text-anchor="middle" font-size="13">C</text>
        <text :x="extGeom.D.x - 10" :y="extGeom.D.y + 22" font-size="13" class="lab-faint">D</text>
        <text :x="extGeom.A0.x + 24" :y="extGeom.A0.y + 34" font-size="12" fill="var(--j3-green)">∠A = {{ extGeom.A }}°</text>
        <text :x="extGeom.B0.x + 34" :y="extGeom.B0.y - 12" font-size="12" fill="var(--j3-green)">∠B = {{ extGeom.B }}°</text>
        <text :x="extGeom.C0.x + 24" :y="extGeom.C0.y - 44" font-size="12" fill="var(--j3-amber)">外角 = {{ extGeom.extC }}°</text>
        <text x="24" y="26" font-size="12" class="lab-faint">三角形的外角等于与它不相邻的两个内角的和；外角与相邻内角互补</text>
        <text x="24" y="268" font-size="12" class="lab-faint">
          三个外角：{{ extGeom.extA }}°、{{ extGeom.extB }}°、{{ extGeom.extC }}°，和为 {{ extGeom.extA + extGeom.extB + extGeom.extC }}°
        </text>
      </svg>
      <div class="sliders">
        <label><span>∠A = {{ extGeom.A }}°</span><input v-model.number="eA" type="range" min="20" max="70" step="1" /></label>
      </div>
      <div class="readout">
        <span>∠A = {{ extGeom.A }}°</span>
        <span>∠B = {{ extGeom.B }}°</span>
        <span>∠ACB = {{ extGeom.C }}°</span>
        <span>外角 ∠ACD = {{ extGeom.extC }}°</span>
        <span>外角和 = 360°</span>
      </div>
      <p class="note">求外角常用“不相邻两内角之和”，也可用“180° 减去相邻内角”；三角形外角和恒为 360°，与三角形形状无关。</p>
    </template>

    <!-- 三角形模型 -->
    <template v-else>
      <div class="picks">
        <button v-for="m in topicModels" :key="m.value" type="button" :class="{ on: topicModel === m.value }" @click="topicModel = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        <template v-if="topicModel === 'bowtie'">8 字模型：∠A + ∠C = {{ bowtie.angA }}° + {{ bowtie.angC }}° = {{ bowtie.angA + bowtie.angC }}° = ∠B + ∠D</template>
        <template v-else-if="topicModel === 'dart'">飞镖模型：∠BDC（凹侧外角）= ∠A + ∠B + ∠C = {{ fmt(dart.sum) }}°</template>
        <template v-else-if="topicModel === 'bisector'">双内角平分线：∠BOC = 90° + ½∠A = 90° + {{ fmt(doubleBis.A / 2) }}° = {{ fmt(doubleBis.boc) }}°</template>
        <template v-else>三边等式：a² + b² + c² − ab − bc − ca = {{ equality.diff }} {{ equality.equi ? '= 0 → 等边三角形' : '≠ 0 → 不是等边三角形' }}</template>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="三角形常见模型动态演示">
        <template v-if="topicModel === 'bowtie'">
          <line :x1="bowtie.P.x" :y1="bowtie.P.y" :x2="bowtie.S.x" :y2="bowtie.S.y" class="lab-blue" />
          <line :x1="bowtie.Q.x" :y1="bowtie.Q.y" :x2="bowtie.R.x" :y2="bowtie.R.y" class="lab-amber" />
          <polygon :points="poly([bowtie.P, bowtie.O, bowtie.Q])" class="lab-area" />
          <polygon :points="poly([bowtie.R, bowtie.O, bowtie.S])" class="lab-area-amber" />
          <circle :cx="bowtie.O.x" :cy="bowtie.O.y" r="4.5" class="lab-dot-green" />
          <circle :cx="bowtie.P.x" :cy="bowtie.P.y" r="4" class="lab-dot-blue" />
          <circle :cx="bowtie.Q.x" :cy="bowtie.Q.y" r="4" class="lab-dot-blue" />
          <circle :cx="bowtie.R.x" :cy="bowtie.R.y" r="4" class="lab-dot-amber" />
          <circle :cx="bowtie.S.x" :cy="bowtie.S.y" r="4" class="lab-dot-amber" />
          <text :x="bowtie.P.x - 18" :y="bowtie.P.y + 4" font-size="13">A</text>
          <text :x="bowtie.Q.x + 8" :y="bowtie.Q.y + 4" font-size="13">C</text>
          <text :x="bowtie.R.x - 18" :y="bowtie.R.y + 4" font-size="13">B</text>
          <text :x="bowtie.S.x + 8" :y="bowtie.S.y + 4" font-size="13">D</text>
          <text :x="bowtie.O.x - 4" :y="bowtie.O.y - 10" font-size="12" class="lab-faint">O</text>
          <text :x="bowtie.P.x + 26" :y="bowtie.P.y + 26" font-size="12" fill="var(--j3-blue)">∠A = {{ bowtie.angA }}°</text>
          <text :x="bowtie.Q.x - 86" :y="bowtie.Q.y + 26" font-size="12" fill="var(--j3-blue)">∠C = {{ bowtie.angC }}°</text>
          <text :x="bowtie.R.x + 26" :y="bowtie.R.y - 12" font-size="12" fill="var(--j3-amber)">∠B = {{ bowtie.angB }}°</text>
          <text :x="bowtie.S.x - 100" :y="bowtie.S.y - 12" font-size="12" fill="var(--j3-amber)">∠D = {{ fmt(bowtie.angD) }}°</text>
          <text x="24" y="26" font-size="12" class="lab-faint">对顶角 ∠AOB = ∠COD，由三角形内角和得 ∠A + ∠C = ∠B + ∠D</text>
        </template>
        <template v-else-if="topicModel === 'dart'">
          <polygon :points="poly([dart.Apex, dart.B, dart.D, dart.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <line :x1="dart.B.x" :y1="dart.B.y" :x2="dart.D.x" :y2="dart.D.y" class="lab-blue" />
          <line :x1="dart.C.x" :y1="dart.C.y" :x2="dart.D.x" :y2="dart.D.y" class="lab-blue" />
          <path :d="arcPath(dart.Apex, dart.B, dart.C, 34)" class="lab-area-amber" />
          <circle :cx="dart.Apex.x" :cy="dart.Apex.y" r="5" class="lab-dot-amber" />
          <circle :cx="dart.B.x" :cy="dart.B.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="dart.C.x" :cy="dart.C.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="dart.D.x" :cy="dart.D.y" r="5" class="lab-dot-green" />
          <text :x="dart.Apex.x" :y="dart.Apex.y - 12" text-anchor="middle" font-size="13">A</text>
          <text :x="dart.B.x - 16" :y="dart.B.y + 16" font-size="13">B</text>
          <text :x="dart.C.x + 8" :y="dart.C.y + 16" font-size="13">C</text>
          <text :x="dart.D.x + 10" :y="dart.D.y + 4" font-size="13" fill="var(--j3-green)">D</text>
          <text :x="dart.Apex.x + 40" :y="dart.Apex.y + 36" font-size="12" fill="var(--j3-amber)">∠A = {{ fmt(dart.angA) }}°</text>
          <text :x="dart.B.x + 28" :y="dart.B.y - 46" font-size="12" fill="var(--j3-blue)">∠B = {{ fmt(dart.angB) }}°</text>
          <text :x="dart.C.x - 100" :y="dart.C.y - 46" font-size="12" fill="var(--j3-blue)">∠C = {{ fmt(dart.angC) }}°</text>
          <text :x="dart.D.x - 48" :y="dart.D.y + 40" font-size="12" fill="var(--j3-green)">∠BDC 外角 = {{ fmt(dart.outerD) }}°</text>
          <text x="24" y="26" font-size="12" class="lab-faint">连接 AD 并延长：飞镖的凹角（外侧）等于三个尖角之和</text>
        </template>
        <template v-else-if="topicModel === 'bisector'">
          <polygon :points="poly([doubleBis.A0, doubleBis.B0, doubleBis.C0])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <line :x1="doubleBis.B0.x" :y1="doubleBis.B0.y" :x2="doubleBis.O.x" :y2="doubleBis.O.y" class="lab-amber" />
          <line :x1="doubleBis.C0.x" :y1="doubleBis.C0.y" :x2="doubleBis.O.x" :y2="doubleBis.O.y" class="lab-amber" />
          <polygon :points="poly([doubleBis.B0, doubleBis.O, doubleBis.C0])" class="lab-area-amber" />
          <circle :cx="doubleBis.A0.x" :cy="doubleBis.A0.y" r="5" class="lab-dot-amber" />
          <circle :cx="doubleBis.B0.x" :cy="doubleBis.B0.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="doubleBis.C0.x" :cy="doubleBis.C0.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="doubleBis.O.x" :cy="doubleBis.O.y" r="5" class="lab-dot-green" />
          <text :x="doubleBis.A0.x" :y="doubleBis.A0.y - 12" text-anchor="middle" font-size="13">A</text>
          <text :x="doubleBis.B0.x - 16" :y="doubleBis.B0.y + 16" font-size="13">B</text>
          <text :x="doubleBis.C0.x + 8" :y="doubleBis.C0.y + 16" font-size="13">C</text>
          <text :x="doubleBis.O.x + 8" :y="doubleBis.O.y + 4" font-size="13" fill="var(--j3-green)">O</text>
          <text :x="doubleBis.A0.x + 26" :y="doubleBis.A0.y + 34" font-size="12" fill="var(--j3-amber)">∠A = {{ fmt(doubleBis.A) }}°</text>
          <text :x="doubleBis.O.x - 96" :y="doubleBis.O.y - 12" font-size="12" fill="var(--j3-green)">∠BOC = {{ fmt(doubleBis.boc) }}°</text>
          <text x="24" y="26" font-size="12" class="lab-faint">BO、CO 分别平分 ∠ABC、∠ACB，则 ∠BOC = 90° + ½∠A</text>
        </template>
        <template v-else>
          <rect x="96" y="62" width="112" height="112" rx="12" :class="equality.equi ? 'lab-area-green' : 'lab-area'" stroke="var(--j3-blue)" stroke-width="2" />
          <rect x="266" y="62" width="112" height="112" rx="12" class="lab-area" stroke="var(--j3-amber)" stroke-width="2" />
          <rect x="436" y="62" width="112" height="112" rx="12" class="lab-area" stroke="var(--j3-green)" stroke-width="2" />
          <line x1="96" y1="216" x2="548" y2="216" class="lab-axis" />
          <line :x1="152" :x2="152" y1="216" :y2="216 - equality.a * 18" class="lab-blue" stroke-width="5" />
          <line :x1="322" :x2="322" y1="216" :y2="216 - equality.b * 18" class="lab-amber" stroke-width="5" />
          <line :x1="492" :x2="492" y1="216" :y2="216 - equality.c * 18" class="lab-green" stroke-width="5" />
          <text x="152" y="118" text-anchor="middle" font-size="18" fill="var(--j3-blue)">a = {{ equality.a }}</text>
          <text x="322" y="118" text-anchor="middle" font-size="18" fill="var(--j3-amber)">b = {{ equality.b }}</text>
          <text x="492" y="118" text-anchor="middle" font-size="18" fill="var(--j3-green)">c = {{ equality.c }}</text>
          <text x="320" y="252" text-anchor="middle" font-size="13" :fill="equality.equi ? 'var(--j3-green)' : 'var(--j3-amber)'">
            a² + b² + c² − ab − bc − ca = ½[(a − b)² + (b − c)² + (c − a)²] = {{ equality.diff }}
          </text>
          <text x="24" y="30" font-size="12" class="lab-faint">
            {{ equality.equi ? 'a = b = c，三边相等 → 等边三角形' : '三个平方项不全为 0，等式不成立 → 不是等边三角形' }}
          </text>
        </template>
      </svg>
      <div class="sliders">
        <label><span>{{ topicModel === 'equality' ? '三边中的 a' : '角 A 参数' }} = {{ topicModel === 'equality' ? equality.a : topicAShown }}</span><input v-model.number="topicA" type="range" min="16" max="70" step="2" /></label>
      </div>
      <div class="readout">
        <span>模型：{{ topicModels.find((m) => m.value === topicModel)?.label }}</span>
        <span v-if="topicModel === 'bowtie'">∠A + ∠C = {{ bowtie.angA + bowtie.angC }}°</span>
        <span v-if="topicModel === 'dart'">∠A + ∠B + ∠C = {{ fmt(dart.sum) }}° = 凹侧外角</span>
        <span v-if="topicModel === 'bisector'">∠BOC = 90° + ½∠A = {{ fmt(doubleBis.boc) }}°</span>
        <span v-if="topicModel === 'equality'">{{ equality.equi ? 'a = b = c = 4' : '等式不成立' }}</span>
      </div>
      <p class="note">模型的关键是“找公共角/对顶角/三角形内角和”：8 字模型用对顶角，飞镖模型连接顶点并延长构造外角，双角平分线用内角和消元，三边等式用配方法与非负性。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
