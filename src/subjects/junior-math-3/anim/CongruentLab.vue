<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'sss' | 'sas' | 'asa' | 'hl' | 'bisector' | 'model'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '全等与对应' },
  { value: 'sss', label: 'SSS 判定' },
  { value: 'sas', label: 'SAS 判定' },
  { value: 'asa', label: 'ASA / AAS' },
  { value: 'hl', label: 'HL 判定' },
  { value: 'bisector', label: '角平分线' },
  { value: 'model', label: '全等模型' }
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
const displayTitle = computed(() => props.title || '全等三角形实验室')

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
/** 在边 p→q 上画 count 条等长标记短线 */
function sideTicks(p: Pt, q: Pt, count: number) {
  const mx = (p.x + q.x) / 2
  const my = (p.y + q.y) / 2
  const dx = q.x - p.x
  const dy = q.y - p.y
  const len = Math.hypot(dx, dy) || 1
  const ux = -dy / len
  const uy = dx / len
  const offs = count === 1 ? [0] : count === 2 ? [-5, 5] : [-7, 0, 7]
  return offs.map((o) => ({
    x1: mx + ux * o - (dx / len) * 5,
    y1: my + uy * o - (dy / len) * 5,
    x2: mx + ux * o + (dx / len) * 5,
    y2: my + uy * o + (dy / len) * 5
  }))
}
function rotatePt(p: Pt, c: Pt, d: number): Pt {
  const a = rad(d)
  const dx = p.x - c.x
  const dy = p.y - c.y
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) }
}

/* ================= 全等与对应 ================= */
const cSize = ref(4)
const cMode = ref<'translate' | 'rotate' | 'flip'>('translate')
const cModes: { value: 'translate' | 'rotate' | 'flip'; label: string }[] = [
  { value: 'translate', label: '平移' },
  { value: 'rotate', label: '旋转' },
  { value: 'flip', label: '翻折' }
]
const cProg = ref(100)
const cShown = computed(() => (playing.value ? pingPong(t.value) : cProg.value / 100))
const cGeom = computed(() => {
  const s = cSize.value * 20
  const A: Pt = { x: 160, y: 132 - s * 0.58 }
  const B: Pt = { x: 120, y: 132 + s * 0.48 }
  const C: Pt = { x: 120 + s * 1.02, y: 132 + s * 0.26 }
  const cen = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }
  const q = cShown.value
  const T2 = [A, B, C].map((p) => {
    if (cMode.value === 'translate') return { x: p.x + 310 * q, y: p.y }
    if (cMode.value === 'rotate') {
      const r = rotatePt(p, cen, 150 * q)
      return { x: r.x + 310 * q, y: r.y }
    }
    return { x: p.x + (660 - 2 * p.x) * q, y: p.y }
  })
  const [D, E, F] = T2
  return {
    A, B, C, D, E, F,
    ab: Math.hypot(A.x - B.x, A.y - B.y) / 20,
    bc: Math.hypot(B.x - C.x, B.y - C.y) / 20,
    ac: Math.hypot(A.x - C.x, A.y - C.y) / 20,
    angA: angleAt(A, B, C),
    angB: angleAt(B, A, C),
    angC: angleAt(C, A, B),
    prog: Math.round(q * 100)
  }
})

/* ================= SSS / SSA ================= */
const sssLen = ref(5)
const sssMode = ref<'sss' | 'ssa'>('sss')
const sssGeom = computed(() => {
  if (sssMode.value === 'sss') {
    const c = clamp(sssLen.value, 2, 6)
    const x = (16 + c * c - 9) / (2 * c)
    const y = -Math.sqrt(Math.max(0.01, 16 - x * x))
    const raw1 = [
      { x: 0, y: 0 },
      { x: c, y: 0 },
      { x, y }
    ]
    const off = c + 2.2
    const raw2 = raw1.map((p) => ({ x: p.x + off, y: p.y }))
    const f = fitPts([...raw1, ...raw2], 0, 36, 640, 214, 46)
    const t1 = f.slice(0, 3)
    const t2 = f.slice(3, 6)
    return { sss: true as const, c, t1, t2, len: [4, 3, c] }
  }
  const proj = 5 * Math.cos(rad(30))
  const h = 5 * Math.sin(rad(30))
  const B: Pt = { x: 0, y: h }
  const A: Pt = { x: proj, y: 0 }
  // AB = 5，∠B = 30°，AC = 3.4，满足条件的 C 有两个
  const half = Math.sqrt(Math.max(0, 3.4 * 3.4 - h * h))
  const C1: Pt = { x: proj - half, y: h }
  const C2: Pt = { x: proj + half, y: h }
  const [Bp, Ap, C1p, C2p] = fitPts([B, A, C1, C2], 0, 36, 640, 214, 50)
  return { sss: false as const, Bp, Ap, C1p, C2p }
})

/* ================= SAS ================= */
const sasAng = ref(60)
const sasShown = computed(() => (playing.value ? 30 + 100 * pingPong(t.value) : sasAng.value))
const sasGeom = computed(() => {
  const a = clamp(sasShown.value, 20, 130)
  const raw1: Pt[] = [
    { x: 0, y: 0 },
    { x: 4, y: 0 },
    { x: 3.2 * Math.cos(rad(a)), y: -3.2 * Math.sin(rad(a)) }
  ]
  const off = 5.6
  const raw2 = raw1.map((p) => ({ x: p.x + off, y: p.y }))
  const f = fitPts([...raw1, ...raw2], 0, 38, 640, 208, 50)
  return { a, t1: f.slice(0, 3), t2: f.slice(3, 6) }
})

/* ================= ASA / AAS / AAA ================= */
const asaA = ref(50)
const asaB = ref(55)
const asaMode = ref<'asa' | 'aas' | 'aaa'>('asa')
const asaModes: { value: 'asa' | 'aas' | 'aaa'; label: string }[] = [
  { value: 'asa', label: 'ASA 角边角' },
  { value: 'aas', label: 'AAS 角角边' },
  { value: 'aaa', label: 'AAA 反例' }
]
const asaGeom = computed(() => {
  const A = clamp(playing.value ? 30 + 38 * pingPong(t.value) : asaA.value, 30, 68)
  const B = clamp(asaB.value, 35, 75)
  const C = 180 - A - B
  const ab = 4
  const ac = (ab * Math.sin(rad(B))) / Math.sin(rad(C))
  const raw1: Pt[] = [
    { x: 0, y: 0 },
    { x: ab, y: 0 },
    { x: ac * Math.cos(rad(A)), y: -ac * Math.sin(rad(A)) }
  ]
  const scale2 = asaMode.value === 'aaa' ? 0.62 : 1
  if (asaMode.value === 'aaa') {
    const off = 0.5
    const raw2 = raw1.map((p) => ({ x: p.x * scale2 + 4.6 + off, y: p.y * scale2 + 0.9 }))
    const f = fitPts([...raw1, ...raw2], 0, 36, 640, 212, 48)
    return { A, B, C, t1: f.slice(0, 3), t2: f.slice(3, 6) }
  }
  const off = 5.6
  const raw2 = raw1.map((p) => ({ x: p.x + off, y: p.y }))
  const f = fitPts([...raw1, ...raw2], 0, 36, 640, 212, 48)
  return { A, B, C, t1: f.slice(0, 3), t2: f.slice(3, 6) }
})

/* ================= HL ================= */
const hlLeg = ref(6)
const hlShown = computed(() => (playing.value ? 3 + 5.5 * pingPong(t.value) : hlLeg.value))
const hlGeom = computed(() => {
  const leg = clamp(hlShown.value, 3, 8.5)
  const other = Math.sqrt(Math.max(0.01, 100 - leg * leg))
  const raw1: Pt[] = [
    { x: 0, y: 0 },
    { x: other, y: 0 },
    { x: 0, y: -leg }
  ]
  const off = 11.6
  const raw2 = raw1.map((p) => ({ x: p.x + off, y: p.y }))
  const f = fitPts([...raw1, ...raw2], 0, 34, 640, 214, 50)
  return { leg, other, t1: f.slice(0, 3), t2: f.slice(3, 6) }
})

/* ================= 角平分线 ================= */
const biAng = ref(56)
const biDist = ref(230)
const biShown = computed(() => ({
  ang: clamp(playing.value ? 24 + 60 * pingPong(t.value) : biAng.value, 20, 90),
  dist: biDist.value
}))
const biGeom = computed(() => {
  const ang = biShown.value.ang
  const dist = biShown.value.dist
  const O: Pt = { x: 120, y: 218 }
  const A: Pt = { x: 600, y: 218 }
  const uu = { x: Math.cos(rad(ang)), y: -Math.sin(rad(ang)) }
  const uh = { x: Math.cos(rad(ang / 2)), y: -Math.sin(rad(ang / 2)) }
  const B: Pt = { x: O.x + uu.x * 440, y: O.y + uu.y * 440 }
  const P: Pt = { x: O.x + uh.x * dist, y: O.y + uh.y * dist }
  const D: Pt = { x: P.x, y: O.y }
  const proj = (P.x - O.x) * uu.x + (P.y - O.y) * uu.y
  const E: Pt = { x: O.x + uu.x * proj, y: O.y + uu.y * proj }
  const pd = Math.hypot(P.x - D.x, P.y - D.y) / 20
  const pe = Math.hypot(P.x - E.x, P.y - E.y) / 20
  const vx = (P.x - E.x) / Math.max(1e-6, Math.hypot(P.x - E.x, P.y - E.y))
  const vy = (P.y - E.y) / Math.max(1e-6, Math.hypot(P.x - E.x, P.y - E.y))
  return {
    ang, O, A, B, P, D, E, pd, pe,
    // 直角标记顶点
    e1: { x: E.x + uu.x * 12, y: E.y + uu.y * 12 },
    e2: { x: E.x + uu.x * 12 + vx * 12, y: E.y + uu.y * 12 + vy * 12 },
    e3: { x: E.x + vx * 12, y: E.y + vy * 12 }
  }
})

/* ================= 全等模型 ================= */
type Model = 'median' | 'hand' | 'k'
const models: { value: Model; label: string }[] = [
  { value: 'median', label: '倍长中线' },
  { value: 'hand', label: '手拉手模型' },
  { value: 'k', label: '一线三等角' }
]
const model = ref<Model>('median')
const mQ = ref(100)
const mRot = ref(40)
const mKAngle = ref(70)
const mKP = ref(290)
const medianGeom = computed(() => {
  const q = playing.value ? pingPong(t.value) : mQ.value / 100
  const B: Pt = { x: 90, y: 176 }
  const C: Pt = { x: 390, y: 176 }
  const A: Pt = { x: 212, y: 84 }
  const D = mid(B, C)
  const E: Pt = { x: D.x + (D.x - A.x) * q, y: D.y + (D.y - A.y) * q }
  return {
    A, B, C, D, E, q,
    ac: Math.hypot(A.x - C.x, A.y - C.y) / 20,
    be: Math.hypot(B.x - E.x, B.y - E.y) / 20,
    ad: Math.hypot(A.x - D.x, A.y - D.y) / 20,
    de: Math.hypot(D.x - E.x, D.y - E.y) / 20
  }
})
const handGeom = computed(() => {
  const phi = clamp(playing.value ? 60 * pingPong(t.value) : mRot.value, 0, 60)
  const A: Pt = { x: 300, y: 86 }
  const ray = (len: number, a: number): Pt => ({ x: A.x + len * Math.cos(rad(a)), y: A.y - len * Math.sin(rad(a)) })
  const B = ray(150, 210)
  const C = ray(150, 330)
  const D = ray(84, 210 + phi)
  const E = ray(84, 330 + phi)
  return { phi, A, B, C, D, E }
})
const kGeom = computed(() => {
  const A: Pt = { x: 140, y: 250 }
  const B: Pt = { x: 440, y: 250 }
  const px = playing.value ? 200 + 150 * pingPong(t.value) : mKP.value
  const P: Pt = { x: px, y: 250 }
  const alpha = clamp(playing.value ? 50 + 36 * pingPong(t.value) : mKAngle.value, 45, 88)
  const p = P.x - A.x
  const q = B.x - P.x
  const C: Pt = { x: A.x + p * Math.cos(rad(alpha)), y: A.y - p * Math.sin(rad(alpha)) }
  const D: Pt = { x: B.x - q * Math.cos(rad(alpha)), y: B.y - q * Math.sin(rad(alpha)) }
  return { A, B, P, C, D, alpha, p: p / 20, q: q / 20 }
})
</script>

<template>
  <div class="player jm3-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">重合看对应、判定找条件：把全等三角形的五种判定与常见模型“动”起来</span>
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

    <!-- 全等与对应 -->
    <template v-if="tab === 'concept'">
      <div class="formula">
        △ABC ≌ △DEF：AB = DE = {{ fmt(cGeom.ab, 2) }}，BC = EF = {{ fmt(cGeom.bc, 2) }}，AC = DF = {{ fmt(cGeom.ac, 2) }}（{{ cMode === 'translate' ? '平移' : cMode === 'rotate' ? '旋转' : '翻折' }}进度 {{ cGeom.prog }}%）
      </div>
      <div class="picks">
        <button v-for="m in cModes" :key="m.value" type="button" :class="{ on: cMode === m.value }" @click="cMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="全等三角形对应关系动态演示">
        <polygon :points="poly([cGeom.A, cGeom.B, cGeom.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <polygon :points="poly([cGeom.D, cGeom.E, cGeom.F])" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <line v-for="(k, i) in sideTicks(cGeom.A, cGeom.B, 1)" :key="'a1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(cGeom.D, cGeom.E, 1)" :key="'d1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <line v-for="(k, i) in sideTicks(cGeom.B, cGeom.C, 2)" :key="'b2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(cGeom.E, cGeom.F, 2)" :key="'e2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <line v-for="(k, i) in sideTicks(cGeom.A, cGeom.C, 3)" :key="'c3' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(cGeom.D, cGeom.F, 3)" :key="'f3' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <circle :cx="cGeom.A.x" :cy="cGeom.A.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="cGeom.B.x" :cy="cGeom.B.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="cGeom.C.x" :cy="cGeom.C.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="cGeom.D.x" :cy="cGeom.D.y" r="4.5" class="lab-dot-amber" />
        <circle :cx="cGeom.E.x" :cy="cGeom.E.y" r="4.5" class="lab-dot-amber" />
        <circle :cx="cGeom.F.x" :cy="cGeom.F.y" r="4.5" class="lab-dot-amber" />
        <text :x="cGeom.A.x - 14" :y="cGeom.A.y - 8" font-size="13">A</text>
        <text :x="cGeom.B.x - 16" :y="cGeom.B.y + 14" font-size="13">B</text>
        <text :x="cGeom.C.x + 8" :y="cGeom.C.y + 10" font-size="13">C</text>
        <text :x="cGeom.D.x - 8" :y="cGeom.D.y - 10" font-size="13" fill="var(--j3-amber)">D</text>
        <text :x="cGeom.E.x - 4" :y="cGeom.E.y + 18" font-size="13" fill="var(--j3-amber)">E</text>
        <text :x="cGeom.F.x + 8" :y="cGeom.F.y + 10" font-size="13" fill="var(--j3-amber)">F</text>
        <text x="24" y="24" font-size="12" class="lab-faint">对应顶点写在对应位置：A↔D，B↔E，C↔F；公共边、对顶角、公共角常是隐含条件</text>
        <text x="24" y="258" font-size="12" class="lab-faint">全等三角形对应边相等、对应角相等；面积相等或形状相同的图形不一定全等</text>
      </svg>
      <div class="sliders">
        <label><span>对应边 AB 长度 = {{ cSize }}</span><input v-model.number="cSize" type="range" min="2" max="6" step="0.5" /></label>
        <label><span>{{ cMode === 'translate' ? '平移' : cMode === 'rotate' ? '旋转' : '翻折' }}进度 = {{ cGeom.prog }}%</span><input v-model.number="cProg" type="range" min="0" max="100" step="1" /></label>
      </div>
      <div class="readout">
        <span>AB = DE = {{ fmt(cGeom.ab, 2) }}</span>
        <span>BC = EF = {{ fmt(cGeom.bc, 2) }}</span>
        <span>AC = DF = {{ fmt(cGeom.ac, 2) }}</span>
        <span>∠A = ∠D = {{ fmt(cGeom.angA) }}°</span>
        <span>∠B = ∠E = {{ fmt(cGeom.angB) }}°</span>
        <span>∠C = ∠F = {{ fmt(cGeom.angC) }}°</span>
      </div>
      <p class="note">平移、旋转、翻折只改变图形的位置，不改变图形的形状和大小。写全等三角形时，对应顶点必须按顺序书写，这样才能直接看出对应边和对应角。</p>
    </template>

    <!-- SSS -->
    <template v-else-if="tab === 'sss'">
      <div class="picks">
        <button type="button" :class="{ on: sssMode === 'sss' }" @click="sssMode = 'sss'">SSS 三边</button>
        <button type="button" :class="{ on: sssMode === 'ssa' }" @click="sssMode = 'ssa'">SSA 反例</button>
      </div>
      <template v-if="sssGeom.sss">
        <div class="formula">AB = DE = 4，AC = DF = 3，BC = EF = {{ fmt(sssGeom.c) }} → 三边分别相等，△ABC ≌ △DEF（SSS）</div>
        <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="SSS 全等判定动态演示">
          <polygon :points="poly(sssGeom.t1)" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <polygon :points="poly(sssGeom.t2)" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <line v-for="(k, i) in sideTicks(sssGeom.t1[0], sssGeom.t1[1], 1)" :key="'s1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(sssGeom.t2[0], sssGeom.t2[1], 1)" :key="'t1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <line v-for="(k, i) in sideTicks(sssGeom.t1[1], sssGeom.t1[2], 2)" :key="'s2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(sssGeom.t2[1], sssGeom.t2[2], 2)" :key="'t2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <line v-for="(k, i) in sideTicks(sssGeom.t1[0], sssGeom.t1[2], 3)" :key="'s3' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(sssGeom.t2[0], sssGeom.t2[2], 3)" :key="'t3' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <g v-for="(p, i) in sssGeom.t1" :key="'p1' + i">
            <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-blue" />
            <text :x="p.x - 10" :y="p.y - 8" font-size="13">{{ ['B', 'C', 'A'][i] }}</text>
          </g>
          <g v-for="(p, i) in sssGeom.t2" :key="'p2' + i">
            <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-amber" />
            <text :x="p.x - 10" :y="p.y - 8" font-size="13" fill="var(--j3-amber)">{{ ['E', 'F', 'D'][i] }}</text>
          </g>
          <text x="24" y="24" font-size="12" class="lab-faint">三边分别相等的两个三角形全等（SSS）；书写时对应顶点顺序一致</text>
          <text x="24" y="260" font-size="12" class="lab-faint">尺规作一个角等于已知角，依据的正是 SSS：构造三边对应相等的两个三角形</text>
        </svg>
        <div class="sliders">
          <label><span>BC 边长 = {{ fmt(sssGeom.c) }}</span><input v-model.number="sssLen" type="range" min="2" max="6" step="0.5" /></label>
        </div>
        <div class="readout">
          <span>AB = DE = 4</span>
          <span>AC = DF = 3</span>
          <span>BC = EF = {{ fmt(sssGeom.c) }}</span>
          <span>判定：SSS</span>
        </div>
      </template>
      <template v-else>
        <div class="formula">∠B = 30°，AB = 5，AC = 3.4：以 A 为圆心、3.4 为半径画弧与射线 BC 有两个交点 → SSA 不能判定全等</div>
        <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="SSA 不能判定全等动态演示">
          <line :x1="sssGeom.Bp.x" :y1="sssGeom.Bp.y" :x2="sssGeom.C2p.x + 40" :y2="sssGeom.Bp.y" class="lab-axis" />
          <polygon :points="poly([sssGeom.Ap, sssGeom.Bp, sssGeom.C1p])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <polygon :points="poly([sssGeom.Ap, sssGeom.Bp, sssGeom.C2p])" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <path :d="arcPath(sssGeom.Bp, sssGeom.Ap, sssGeom.C2p, 40)" class="lab-area-green" />
          <circle :cx="sssGeom.Ap.x" :cy="sssGeom.Ap.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="sssGeom.Bp.x" :cy="sssGeom.Bp.y" r="4.5" class="lab-dot-amber" />
          <circle :cx="sssGeom.C1p.x" :cy="sssGeom.C1p.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="sssGeom.C2p.x" :cy="sssGeom.C2p.y" r="4.5" class="lab-dot-amber" />
          <text :x="sssGeom.Ap.x" :y="sssGeom.Ap.y - 10" font-size="13">A</text>
          <text :x="sssGeom.Bp.x - 16" :y="sssGeom.Bp.y + 16" font-size="13">B</text>
          <text :x="sssGeom.C1p.x - 12" :y="sssGeom.C1p.y + 22" font-size="13" fill="var(--j3-blue)">C₁</text>
          <text :x="sssGeom.C2p.x + 6" :y="sssGeom.C2p.y + 22" font-size="13" fill="var(--j3-amber)">C₂</text>
          <text :x="sssGeom.Bp.x + 46" :y="sssGeom.Bp.y - 14" font-size="12" fill="var(--j3-green)">∠B = 30°</text>
          <text :x="(sssGeom.Ap.x + sssGeom.Bp.x) / 2 - 26" :y="(sssGeom.Ap.y + sssGeom.Bp.y) / 2 - 6" font-size="12" class="lab-faint">AB = 5</text>
          <text :x="(sssGeom.Ap.x + sssGeom.C1p.x) / 2 + 8" :y="(sssGeom.Ap.y + sssGeom.C1p.y) / 2 - 6" font-size="12" fill="var(--j3-blue)">AC₁ = 3.4</text>
          <text :x="(sssGeom.Ap.x + sssGeom.C2p.x) / 2 - 40" :y="(sssGeom.Ap.y + sssGeom.C2p.y) / 2 + 16" font-size="12" fill="var(--j3-amber)">AC₂ = 3.4</text>
          <text x="24" y="24" font-size="12" class="lab-faint">两边及其中一边的对角分别相等（SSA）时，两个三角形不一定全等</text>
          <text x="24" y="260" font-size="12" class="lab-faint">△ABC₁ 与 △ABC₂ 满足 AB 公共、AC₁ = AC₂、∠B 公共，但并不全等</text>
        </svg>
        <div class="readout">
          <span>∠B = 30°</span>
          <span>AB = 5</span>
          <span>AC = 3.4</span>
          <span>两个三角形不全等 → SSA 不成立</span>
        </div>
      </template>
      <p class="note">判定两个三角形全等必须找准“对应”：SSS 看三边，SAS 看两边及夹角；注意“边边角（SSA）”不能作为全等判定依据。</p>
    </template>

    <!-- SAS -->
    <template v-else-if="tab === 'sas'">
      <div class="formula">AB = DE = 4，AC = DF = 3.2，∠A = ∠D = {{ fmt(sasGeom.a, 0) }}° → 两边及其夹角分别相等，△ABC ≌ △DEF（SAS）</div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="SAS 全等判定动态演示">
        <polygon :points="poly(sasGeom.t1)" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <polygon :points="poly(sasGeom.t2)" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <path :d="arcPath(sasGeom.t1[0], sasGeom.t1[1], sasGeom.t1[2], 42)" class="lab-area-green" />
        <path :d="arcPath(sasGeom.t2[0], sasGeom.t2[1], sasGeom.t2[2], 42)" class="lab-area-green" />
        <line v-for="(k, i) in sideTicks(sasGeom.t1[0], sasGeom.t1[1], 1)" :key="'s1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(sasGeom.t2[0], sasGeom.t2[1], 1)" :key="'t1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <line v-for="(k, i) in sideTicks(sasGeom.t1[0], sasGeom.t1[2], 2)" :key="'s2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(sasGeom.t2[0], sasGeom.t2[2], 2)" :key="'t2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <g v-for="(p, i) in sasGeom.t1" :key="'p1' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-blue" />
          <text :x="p.x - 12" :y="p.y + (i === 0 ? -8 : 18)" font-size="13">{{ ['A', 'B', 'C'][i] }}</text>
        </g>
        <g v-for="(p, i) in sasGeom.t2" :key="'p2' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-amber" />
          <text :x="p.x - 12" :y="p.y + (i === 0 ? -8 : 18)" font-size="13" fill="var(--j3-amber)">{{ ['D', 'E', 'F'][i] }}</text>
        </g>
        <text :x="sasGeom.t1[0].x + 46" :y="sasGeom.t1[0].y - 8" font-size="12" fill="var(--j3-green)">{{ fmt(sasGeom.a, 0) }}°</text>
        <text :x="sasGeom.t2[0].x + 46" :y="sasGeom.t2[0].y - 8" font-size="12" fill="var(--j3-green)">{{ fmt(sasGeom.a, 0) }}°</text>
        <text x="24" y="24" font-size="12" class="lab-faint">两边及其夹角分别相等的两个三角形全等（SAS）；“夹角”必须是两条边的公共角</text>
        <text x="24" y="260" font-size="12" class="lab-faint">手拉手模型、倍长中线模型都通过等式性质找出相等的夹角，再用 SAS 证全等</text>
      </svg>
      <div class="sliders">
        <label><span>夹角 ∠A = {{ fmt(sasGeom.a, 0) }}°</span><input v-model.number="sasAng" type="range" min="20" max="130" step="1" /></label>
      </div>
      <div class="readout">
        <span>AB = DE = 4</span>
        <span>AC = DF = 3.2</span>
        <span>∠A = ∠D = {{ fmt(sasGeom.a, 0) }}°</span>
        <span>判定：SAS</span>
      </div>
      <p class="note">用 SAS 时先找两条对应边，再看它们的夹角是否相等；若给的是两边和其中一边的对角，则不能判定全等。</p>
    </template>

    <!-- ASA / AAS / AAA -->
    <template v-else-if="tab === 'asa'">
      <div class="picks">
        <button v-for="m in asaModes" :key="m.value" type="button" :class="{ on: asaMode === m.value }" @click="asaMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        <template v-if="asaMode === 'asa'">∠A = ∠D = {{ fmt(asaGeom.A, 0) }}°，AB = DE，∠B = ∠E = {{ fmt(asaGeom.B, 0) }}° → 两角及其夹边分别相等（ASA）</template>
        <template v-else-if="asaMode === 'aas'">∠A = ∠D = {{ fmt(asaGeom.A, 0) }}°，∠B = ∠E = {{ fmt(asaGeom.B, 0) }}°，BC = EF → 两角及其中一角的对边分别相等（AAS）</template>
        <template v-else>三角分别相等（∠A = {{ fmt(asaGeom.A, 0) }}°，∠B = {{ fmt(asaGeom.B, 0) }}°，∠C = {{ fmt(asaGeom.C, 0) }}°），但大小不同 → AAA 不能判定全等</template>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="ASA 与 AAS 全等判定动态演示">
        <polygon :points="poly(asaGeom.t1)" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <polygon :points="poly(asaGeom.t2)" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <path :d="arcPath(asaGeom.t1[0], asaGeom.t1[1], asaGeom.t1[2], 36)" class="lab-area-green" />
        <path :d="arcPath(asaGeom.t1[1], asaGeom.t1[0], asaGeom.t1[2], 36)" class="lab-area-amber" />
        <path :d="arcPath(asaGeom.t2[0], asaGeom.t2[1], asaGeom.t2[2], 36)" class="lab-area-green" />
        <path :d="arcPath(asaGeom.t2[1], asaGeom.t2[0], asaGeom.t2[2], 36)" class="lab-area-amber" />
        <template v-if="asaMode === 'asa'">
          <line v-for="(k, i) in sideTicks(asaGeom.t1[0], asaGeom.t1[1], 1)" :key="'a1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(asaGeom.t2[0], asaGeom.t2[1], 1)" :key="'d1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        </template>
        <template v-else-if="asaMode === 'aas'">
          <line v-for="(k, i) in sideTicks(asaGeom.t1[1], asaGeom.t1[2], 2)" :key="'a2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(asaGeom.t2[1], asaGeom.t2[2], 2)" :key="'d2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        </template>
        <g v-for="(p, i) in asaGeom.t1" :key="'p1' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-blue" />
          <text :x="p.x - 12" :y="p.y + (i === 0 ? 18 : -8)" font-size="13">{{ ['A', 'B', 'C'][i] }}</text>
        </g>
        <g v-for="(p, i) in asaGeom.t2" :key="'p2' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-amber" />
          <text :x="p.x - 12" :y="p.y + (i === 0 ? 18 : -8)" font-size="13" fill="var(--j3-amber)">{{ ['D', 'E', 'F'][i] }}</text>
        </g>
        <text x="24" y="24" font-size="12" class="lab-faint">
          {{ asaMode === 'aaa' ? '三个角分别相等的两个三角形形状相同、大小不一定相同' : '两角及夹边对应相等用 ASA；两角及一角对边对应相等用 AAS' }}
        </text>
        <text x="24" y="260" font-size="12" class="lab-faint">证明全等时常用“平行线 → 内错角/同位角相等”“公共角/对顶角”补充角相等条件</text>
      </svg>
      <div class="sliders">
        <label><span>∠A = {{ fmt(asaGeom.A, 0) }}°</span><input v-model.number="asaA" type="range" min="30" max="68" step="1" /></label>
        <label><span>∠B = {{ fmt(asaGeom.B, 0) }}°</span><input v-model.number="asaB" type="range" min="35" max="75" step="1" /></label>
      </div>
      <div class="readout">
        <span>∠A = {{ fmt(asaGeom.A, 0) }}°</span>
        <span>∠B = {{ fmt(asaGeom.B, 0) }}°</span>
        <span>∠C = {{ fmt(asaGeom.C, 0) }}°</span>
        <span>{{ asaMode === 'asa' ? '判定：ASA' : asaMode === 'aas' ? '判定：AAS' : 'AAA 不能判定全等' }}</span>
      </div>
      <p class="note">ASA 的边是两个角的夹边；AAS 的边是其中一个角的对边。两者本质相通，因为三角形内角和为 180°，两角相等第三角也相等。</p>
    </template>

    <!-- HL -->
    <template v-else-if="tab === 'hl'">
      <div class="formula">斜边 AC = DF = 10，直角边 AB = DE = {{ fmt(hlGeom.leg) }}，∠B = ∠E = 90° → 斜边和一条直角边分别相等（HL）</div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="HL 全等判定动态演示">
        <polygon :points="poly(hlGeom.t1)" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <polygon :points="poly(hlGeom.t2)" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <path
          :d="`M ${hlGeom.t1[0].x + 14} ${hlGeom.t1[0].y} L ${hlGeom.t1[0].x + 14} ${hlGeom.t1[0].y - 14} L ${hlGeom.t1[0].x} ${hlGeom.t1[0].y - 14}`"
          class="lab-blue"
        />
        <path
          :d="`M ${hlGeom.t2[0].x + 14} ${hlGeom.t2[0].y} L ${hlGeom.t2[0].x + 14} ${hlGeom.t2[0].y - 14} L ${hlGeom.t2[0].x} ${hlGeom.t2[0].y - 14}`"
          class="lab-amber"
        />
        <line v-for="(k, i) in sideTicks(hlGeom.t1[0], hlGeom.t1[2], 1)" :key="'g1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(hlGeom.t2[0], hlGeom.t2[2], 1)" :key="'g2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <line v-for="(k, i) in sideTicks(hlGeom.t1[1], hlGeom.t1[2], 2)" :key="'h1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
        <line v-for="(k, i) in sideTicks(hlGeom.t2[1], hlGeom.t2[2], 2)" :key="'h2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
        <g v-for="(p, i) in hlGeom.t1" :key="'p1' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-blue" />
          <text :x="p.x + (i === 0 ? -16 : i === 1 ? 6 : -12)" :y="p.y + (i === 0 ? -8 : 16)" font-size="13">{{ ['B', 'C', 'A'][i] }}</text>
        </g>
        <g v-for="(p, i) in hlGeom.t2" :key="'p2' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-amber" />
          <text :x="p.x + (i === 0 ? -16 : i === 1 ? 6 : -12)" :y="p.y + (i === 0 ? -8 : 16)" font-size="13" fill="var(--j3-amber)">{{ ['E', 'F', 'D'][i] }}</text>
        </g>
        <text x="24" y="24" font-size="12" class="lab-faint">斜边和一条直角边分别相等的两个直角三角形全等（HL）</text>
        <text x="24" y="260" font-size="12" class="lab-faint">HL 只适用于直角三角形；判断时要先说明两个三角形是直角三角形</text>
      </svg>
      <div class="sliders">
        <label><span>直角边 AB = {{ fmt(hlGeom.leg) }}</span><input v-model.number="hlLeg" type="range" min="3" max="8.5" step="0.5" /></label>
      </div>
      <div class="readout">
        <span>斜边 = 10</span>
        <span>直角边 = {{ fmt(hlGeom.leg) }}</span>
        <span>另一直角边 ≈ {{ fmt(hlGeom.other, 2) }}</span>
        <span>判定：HL</span>
      </div>
      <p class="note">HL 是直角三角形特有的判定方法：找斜边和一条直角边。解题时先写“∵ ∠B = ∠E = 90°”，再写“在 Rt△ABC 和 Rt△DEF 中”配合 HL。</p>
    </template>

    <!-- 角平分线 -->
    <template v-else-if="tab === 'bisector'">
      <div class="formula">OC 平分 ∠AOB = {{ fmt(biGeom.ang, 0) }}°，PD ⊥ OA，PE ⊥ OB → PD = PE = {{ fmt(biGeom.pd, 2) }}</div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="角平分线性质动态演示">
        <line :x1="biGeom.O.x" :y1="biGeom.O.y" :x2="biGeom.A.x" :y2="biGeom.A.y" class="lab-blue" />
        <line :x1="biGeom.O.x" :y1="biGeom.O.y" :x2="biGeom.B.x" :y2="biGeom.B.y" class="lab-blue" />
        <line :x1="biGeom.O.x" :y1="biGeom.O.y" :x2="biGeom.P.x" :y2="biGeom.P.y" class="lab-amber" />
        <line :x1="biGeom.P.x" :y1="biGeom.P.y" :x2="biGeom.D.x" :y2="biGeom.D.y" class="lab-green" />
        <line :x1="biGeom.P.x" :y1="biGeom.P.y" :x2="biGeom.E.x" :y2="biGeom.E.y" class="lab-green" />
        <path :d="arcPath(biGeom.O, biGeom.A, biGeom.P, 62)" class="lab-area" />
        <path :d="arcPath(biGeom.O, biGeom.P, biGeom.B, 62)" class="lab-area-amber" />
        <path :d="`M ${biGeom.D.x - 12} ${biGeom.D.y} L ${biGeom.D.x - 12} ${biGeom.D.y - 12} L ${biGeom.D.x} ${biGeom.D.y - 12}`" class="lab-green" />
        <polyline :points="poly([biGeom.e1, biGeom.e2, biGeom.e3])" class="lab-green" fill="none" />
        <circle :cx="biGeom.O.x" :cy="biGeom.O.y" r="4.5" class="lab-dot-blue" />
        <circle :cx="biGeom.P.x" :cy="biGeom.P.y" r="5.5" class="lab-dot-amber" />
        <circle :cx="biGeom.D.x" :cy="biGeom.D.y" r="4" class="lab-dot-green" />
        <circle :cx="biGeom.E.x" :cy="biGeom.E.y" r="4" class="lab-dot-green" />
        <text :x="biGeom.O.x - 18" :y="biGeom.O.y + 8" font-size="13">O</text>
        <text :x="biGeom.A.x + 4" :y="biGeom.A.y + 6" font-size="13">A</text>
        <text :x="biGeom.B.x + 6" :y="biGeom.B.y + 4" font-size="13">B</text>
        <text :x="biGeom.P.x + 10" :y="biGeom.P.y - 8" font-size="13" fill="var(--j3-amber)">P</text>
        <text :x="biGeom.D.x" :y="biGeom.D.y + 20" text-anchor="middle" font-size="12" class="lab-faint">D</text>
        <text :x="biGeom.E.x + 10" :y="biGeom.E.y - 8" font-size="12" class="lab-faint">E</text>
        <text :x="biGeom.P.x + 12" :y="biGeom.P.y + 20" font-size="12" fill="var(--j3-green)">PD = {{ fmt(biGeom.pd, 2) }}</text>
        <text :x="biGeom.E.x + 12" :y="biGeom.E.y + 20" font-size="12" fill="var(--j3-green)">PE = {{ fmt(biGeom.pe, 2) }}</text>
        <text x="24" y="24" font-size="12" class="lab-faint">角平分线上的点到角两边的距离相等；到角两边距离相等的点在角的平分线上</text>
        <text x="240" y="256" font-size="12" class="lab-faint">拖动滑块改变角的大小与 P 的位置：PD 与 PE 始终相等</text>
      </svg>
      <div class="sliders">
        <label><span>∠AOB = {{ fmt(biGeom.ang, 0) }}°</span><input v-model.number="biAng" type="range" min="20" max="90" step="1" /></label>
        <label><span>OP 长度 = {{ biDist }}</span><input v-model.number="biDist" type="range" min="120" max="300" step="5" /></label>
      </div>
      <div class="readout">
        <span>∠AOC = ∠BOC = {{ fmt(biGeom.ang / 2, 1) }}°</span>
        <span>PD ⊥ OA，PE ⊥ OB</span>
        <span>PD = {{ fmt(biGeom.pd, 2) }}</span>
        <span>PE = {{ fmt(biGeom.pe, 2) }}</span>
        <span>PD = PE</span>
      </div>
      <p class="note">用角平分线性质时，必须写出“点到两边的垂线段”；反过来，到角两边距离相等的点在角平分线上，可用来证明角相等或确定点的位置。</p>
    </template>

    <!-- 全等模型 -->
    <template v-else>
      <div class="picks">
        <button v-for="m in models" :key="m.value" type="button" :class="{ on: model === m.value }" @click="model = m.value">
          {{ m.label }}
        </button>
      </div>
      <template v-if="model === 'median'">
        <div class="formula">D 为 BC 中点，延长 AD 到 E 使 DE = AD → △ADC ≌ △EDB（SAS），得 BE = AC = {{ fmt(medianGeom.ac, 2) }}（当前 BE = {{ fmt(medianGeom.be, 2) }}）</div>
        <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="倍长中线模型动态演示">
          <polygon :points="poly([medianGeom.A, medianGeom.B, medianGeom.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <line :x1="medianGeom.A.x" :y1="medianGeom.A.y" :x2="medianGeom.E.x" :y2="medianGeom.E.y" class="lab-amber" />
          <line :x1="medianGeom.E.x" :y1="medianGeom.E.y" :x2="medianGeom.B.x" :y2="medianGeom.B.y" class="lab-green" stroke-dasharray="5 4" />
          <line :x1="medianGeom.A.x" :y1="medianGeom.A.y" :x2="medianGeom.C.x" :y2="medianGeom.C.y" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(medianGeom.A, medianGeom.D, 1)" :key="'md1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <line v-for="(k, i) in sideTicks(medianGeom.D, medianGeom.E, 1)" :key="'md2' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <line v-for="(k, i) in sideTicks(medianGeom.B, medianGeom.D, 2)" :key="'mb1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-green" />
          <line v-for="(k, i) in sideTicks(medianGeom.D, medianGeom.C, 2)" :key="'mc1' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-green" />
          <circle :cx="medianGeom.A.x" :cy="medianGeom.A.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="medianGeom.B.x" :cy="medianGeom.B.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="medianGeom.C.x" :cy="medianGeom.C.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="medianGeom.D.x" :cy="medianGeom.D.y" r="4" class="lab-dot-green" />
          <circle :cx="medianGeom.E.x" :cy="medianGeom.E.y" r="4.5" class="lab-dot-amber" />
          <text :x="medianGeom.A.x - 16" :y="medianGeom.A.y - 6" font-size="13">A</text>
          <text :x="medianGeom.B.x - 18" :y="medianGeom.B.y + 18" font-size="13">B</text>
          <text :x="medianGeom.C.x + 8" :y="medianGeom.C.y + 18" font-size="13">C</text>
          <text :x="medianGeom.D.x - 4" :y="medianGeom.D.y + 20" font-size="12" class="lab-faint">D</text>
          <text :x="medianGeom.E.x + 8" :y="medianGeom.E.y + 6" font-size="13" fill="var(--j3-amber)">E</text>
          <text x="24" y="24" font-size="12" class="lab-faint">延长 AD 到 E，使 DE = AD，连接 BE；由对顶角与中点得 SAS 全等，把 AC “搬”到 BE</text>
          <text x="24" y="288" font-size="12" class="lab-faint">倍长中线常用来转移线段或角，证明两条线段的和差关系；也可同时倍长另一条中线</text>
        </svg>
        <div class="sliders">
          <label><span>延长进度 = {{ Math.round(medianGeom.q * 100) }}%</span><input v-model.number="mQ" type="range" min="0" max="100" step="1" /></label>
        </div>
        <div class="readout">
          <span>AD = {{ fmt(medianGeom.ad, 2) }}</span>
          <span>DE = {{ fmt(medianGeom.de, 2) }}</span>
          <span>AC = {{ fmt(medianGeom.ac, 2) }}</span>
          <span>BE = {{ fmt(medianGeom.be, 2) }}</span>
        </div>
      </template>
      <template v-else-if="model === 'hand'">
        <div class="formula">AB = AC，AD = AE，∠BAC = ∠DAE = 120°，∠BAD = ∠CAE = {{ fmt(handGeom.phi, 0) }}° → △ABD ≌ △ACE（SAS）</div>
        <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="手拉手全等模型动态演示">
          <polygon :points="poly([handGeom.A, handGeom.B, handGeom.D])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <polygon :points="poly([handGeom.A, handGeom.C, handGeom.E])" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <line :x1="handGeom.A.x" :y1="handGeom.A.y" :x2="handGeom.B.x" :y2="handGeom.B.y" class="lab-blue" />
          <line :x1="handGeom.A.x" :y1="handGeom.A.y" :x2="handGeom.C.x" :y2="handGeom.C.y" class="lab-blue" />
          <line :x1="handGeom.A.x" :y1="handGeom.A.y" :x2="handGeom.D.x" :y2="handGeom.D.y" class="lab-amber" />
          <line :x1="handGeom.A.x" :y1="handGeom.A.y" :x2="handGeom.E.x" :y2="handGeom.E.y" class="lab-amber" />
          <line :x1="handGeom.B.x" :y1="handGeom.B.y" :x2="handGeom.D.x" :y2="handGeom.D.y" class="lab-purple" stroke-dasharray="5 4" />
          <line :x1="handGeom.C.x" :y1="handGeom.C.y" :x2="handGeom.E.x" :y2="handGeom.E.y" class="lab-purple" stroke-dasharray="5 4" />
          <line v-for="(k, i) in sideTicks(handGeom.A, handGeom.B, 1)" :key="'hb' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(handGeom.A, handGeom.C, 1)" :key="'hc' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-blue" />
          <line v-for="(k, i) in sideTicks(handGeom.A, handGeom.D, 2)" :key="'hd' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <line v-for="(k, i) in sideTicks(handGeom.A, handGeom.E, 2)" :key="'he' + i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" class="lab-amber" />
          <circle :cx="handGeom.A.x" :cy="handGeom.A.y" r="5" class="lab-dot-green" />
          <circle :cx="handGeom.B.x" :cy="handGeom.B.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="handGeom.C.x" :cy="handGeom.C.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="handGeom.D.x" :cy="handGeom.D.y" r="4.5" class="lab-dot-amber" />
          <circle :cx="handGeom.E.x" :cy="handGeom.E.y" r="4.5" class="lab-dot-amber" />
          <text :x="handGeom.A.x" :y="handGeom.A.y - 12" text-anchor="middle" font-size="13">A</text>
          <text :x="handGeom.B.x - 16" :y="handGeom.B.y + 18" font-size="13">B</text>
          <text :x="handGeom.C.x + 8" :y="handGeom.C.y + 18" font-size="13">C</text>
          <text :x="handGeom.D.x - 16" :y="handGeom.D.y + 6" font-size="13" fill="var(--j3-amber)">D</text>
          <text :x="handGeom.E.x + 8" :y="handGeom.E.y + 6" font-size="13" fill="var(--j3-amber)">E</text>
          <text x="24" y="24" font-size="12" class="lab-faint">两个共顶点的等腰三角形（或等边三角形）→ 旋转角就是相等夹角 → SAS 得全等</text>
          <text x="24" y="264" font-size="12" class="lab-faint">全等后对应边 BD = CE、对应角相等；常用来求线段相等或角的度数</text>
        </svg>
        <div class="sliders">
          <label><span>旋转角 φ = {{ fmt(handGeom.phi, 0) }}°</span><input v-model.number="mRot" type="range" min="0" max="60" step="1" /></label>
        </div>
        <div class="readout">
          <span>AB = AC，AD = AE</span>
          <span>∠BAD = ∠CAE = {{ fmt(handGeom.phi, 0) }}°</span>
          <span>△ABD ≌ △ACE</span>
          <span>BD = CE</span>
        </div>
      </template>
      <template v-else>
        <div class="formula">∠A = ∠B = ∠CPD = {{ fmt(kGeom.alpha, 0) }}°，AC = AP = {{ fmt(kGeom.p, 2) }}，BD = BP = {{ fmt(kGeom.q, 2) }} → 一线三等角</div>
        <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="一线三等角模型动态演示">
          <line :x1="60" :y1="250" x2="580" :y2="250" class="lab-axis" />
          <polygon :points="poly([kGeom.A, kGeom.C, kGeom.P])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <polygon :points="poly([kGeom.B, kGeom.D, kGeom.P])" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <line :x1="kGeom.A.x" :y1="kGeom.A.y" :x2="kGeom.C.x" :y2="kGeom.C.y" class="lab-blue" />
          <line :x1="kGeom.B.x" :y1="kGeom.B.y" :x2="kGeom.D.x" :y2="kGeom.D.y" class="lab-amber" />
          <path :d="arcPath(kGeom.A, kGeom.B, kGeom.C, 36)" class="lab-area-green" />
          <path :d="arcPath(kGeom.B, kGeom.A, kGeom.D, 36)" class="lab-area-green" />
          <path :d="arcPath(kGeom.P, kGeom.C, kGeom.D, 34)" class="lab-area-green" />
          <circle :cx="kGeom.A.x" :cy="kGeom.A.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="kGeom.B.x" :cy="kGeom.B.y" r="4.5" class="lab-dot-amber" />
          <circle :cx="kGeom.P.x" :cy="kGeom.P.y" r="5" class="lab-dot-green" />
          <circle :cx="kGeom.C.x" :cy="kGeom.C.y" r="4.5" class="lab-dot-blue" />
          <circle :cx="kGeom.D.x" :cy="kGeom.D.y" r="4.5" class="lab-dot-amber" />
          <text :x="kGeom.A.x - 16" :y="kGeom.A.y + 20" font-size="13">A</text>
          <text :x="kGeom.B.x + 6" :y="kGeom.B.y + 20" font-size="13">B</text>
          <text :x="kGeom.P.x - 4" :y="kGeom.P.y + 22" font-size="13" fill="var(--j3-green)">P</text>
          <text :x="kGeom.C.x - 6" :y="kGeom.C.y - 10" font-size="13" fill="var(--j3-blue)">C</text>
          <text :x="kGeom.D.x - 6" :y="kGeom.D.y - 10" font-size="13" fill="var(--j3-amber)">D</text>
          <text :x="kGeom.A.x + 20" :y="kGeom.A.y - 22" font-size="12" fill="var(--j3-green)">α = {{ fmt(kGeom.alpha, 0) }}°</text>
          <text :x="kGeom.B.x - 76" :y="kGeom.B.y - 22" font-size="12" fill="var(--j3-green)">α</text>
          <text :x="kGeom.P.x - 14" :y="kGeom.P.y - 26" font-size="12" fill="var(--j3-green)">∠CPD = α</text>
          <text x="24" y="24" font-size="12" class="lab-faint">A、P、B 在同一直线上，∠A = ∠B = ∠CPD = α，取 AC = AP、BD = BP → ∠ACP = ∠BPD</text>
          <text x="24" y="272" font-size="12" class="lab-faint">“一线三直角”是 α = 90° 的特例；结合同角的余角相等可证两个三角形全等</text>
        </svg>
        <div class="sliders">
          <label><span>等角 α = {{ fmt(kGeom.alpha, 0) }}°</span><input v-model.number="mKAngle" type="range" min="45" max="88" step="1" /></label>
          <label><span>点 P 的横坐标 = {{ kGeom.P.x }}</span><input v-model.number="mKP" type="range" min="200" max="370" step="5" /></label>
        </div>
        <div class="readout">
          <span>∠A = ∠B = ∠CPD = {{ fmt(kGeom.alpha, 0) }}°</span>
          <span>AC = AP = {{ fmt(kGeom.p, 2) }}</span>
          <span>BD = BP = {{ fmt(kGeom.q, 2) }}</span>
          <span>{{ Math.abs(kGeom.p - kGeom.q) < 0.05 ? 'P 为中点时两三角形全等' : '两三角形形状相同、大小随 AP、BP 变化' }}</span>
        </div>
      </template>
      <p class="note">全等模型的关键是“构造”：倍长中线构造对顶角与中点，手拉手利用公共顶点与旋转角，一线三等角利用平角与同角（余角）关系找相等角。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
