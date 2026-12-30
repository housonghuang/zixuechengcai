<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'perp' | 'coord' | 'isosceles' | 'equilateral' | 'shortest'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '轴对称与对称轴' },
  { value: 'perp', label: '垂直平分线' },
  { value: 'coord', label: '坐标中的对称' },
  { value: 'isosceles', label: '等腰三角形' },
  { value: 'equilateral', label: '等边三角形' },
  { value: 'shortest', label: '将军饮马' }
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
const displayTitle = computed(() => props.title || '轴对称实验室')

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
const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const poly = (pts: Pt[]) => pts.map((p) => `${p.x},${p.y}`).join(' ')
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

/* ================= 轴对称与对称轴 ================= */
type Shape = 'iso' | 'equi' | 'rect' | 'circle'
const shapes: { value: Shape; label: string }[] = [
  { value: 'iso', label: '等腰三角形' },
  { value: 'equi', label: '等边三角形' },
  { value: 'rect', label: '矩形' },
  { value: 'circle', label: '圆' }
]
const shape = ref<Shape>('iso')
const fold = ref(60)
const foldShown = computed(() => (playing.value ? pingPong(t.value) : fold.value / 100))
const conceptGeom = computed(() => {
  const q = foldShown.value
  const mirrorX = (p: Pt, axisX = 320) => ({ x: axisX + (p.x - axisX) * (1 - 2 * q), y: p.y })
  if (shape.value === 'iso') {
    const A = { x: 320, y: 44 }
    const B = { x: 230, y: 224 }
    const C = { x: 410, y: 224 }
    const M = { x: 320, y: 224 }
    return {
      left: [A, B, M],
      right: [A, C, M].map((p) => mirrorX(p)),
      axes: [{ x1: 320, y1: 26, x2: 320, y2: 244 }],
      axisCount: 1,
      label: '等腰三角形：1 条对称轴（顶角平分线所在直线）'
    }
  }
  if (shape.value === 'equi') {
    const A = { x: 320, y: 46 }
    const B = { x: 196, y: 208 }
    const C = { x: 444, y: 208 }
    const M = { x: 320, y: 208 }
    return {
      left: [A, B, M],
      right: [A, C, M].map((p) => mirrorX(p)),
      axes: [
        { x1: 320, y1: 26, x2: 320, y2: 236 },
        { x1: 320 - 124 * Math.cos(rad(30)) - 8, y1: 208 + 8, x2: 320 + 124 * Math.cos(rad(30)) + 8, y2: 208 - 124 * Math.sin(rad(30)) - 8 },
        { x1: 320 - 124 * Math.cos(rad(30)) - 8, y1: 208 - 124 * Math.sin(rad(30)) - 8, x2: 320 + 124 * Math.cos(rad(30)) + 8, y2: 208 + 8 }
      ],
      axisCount: 3,
      label: '等边三角形：3 条对称轴（三边的垂直平分线）'
    }
  }
  if (shape.value === 'rect') {
    const L1 = { x: 220, y: 86 }
    const L2 = { x: 320, y: 86 }
    const L3 = { x: 320, y: 214 }
    const L4 = { x: 220, y: 214 }
    const R1 = { x: 420, y: 86 }
    const R2 = { x: 320, y: 86 }
    const R3 = { x: 320, y: 214 }
    const R4 = { x: 420, y: 214 }
    return {
      left: [L1, L2, L3, L4],
      right: [R1, R2, R3, R4].map((p) => mirrorX(p)),
      axes: [
        { x1: 320, y1: 34, x2: 320, y2: 250 },
        { x1: 190, y1: 150, x2: 450, y2: 150 }
      ],
      axisCount: 2,
      label: '矩形：2 条对称轴（对边中点的连线所在直线）'
    }
  }
  return {
    left: [],
    right: [],
    axes: [
      { x1: 180, y1: 150, x2: 460, y2: 150 },
      { x1: 320, y1: 40, x2: 320, y2: 260 },
      { x1: 240, y1: 70, x2: 400, y2: 230 },
      { x1: 240, y1: 230, x2: 400, y2: 70 }
    ],
    axisCount: 0,
    label: '圆：无数条对称轴（任意一条直径所在直线）'
  }
})

/* ================= 垂直平分线 ================= */
const perpOff = ref(0)
const perpHigh = ref(80)
const perpShown = computed(() => ({
  off: playing.value ? -80 + 160 * pingPong(t.value) : perpOff.value,
  high: perpHigh.value
}))
const perpGeom = computed(() => {
  const A: Pt = { x: 140, y: 210 }
  const B: Pt = { x: 500, y: 210 }
  const M: Pt = { x: 320, y: 210 }
  const P: Pt = { x: 320 + perpShown.value.off, y: 210 - perpShown.value.high }
  const pa = Math.hypot(P.x - A.x, P.y - A.y) / 20
  const pb = Math.hypot(P.x - B.x, P.y - B.y) / 20
  return { A, B, M, P, pa, pb, equal: Math.abs(pa - pb) < 0.02, off: perpShown.value.off }
})

/* ================= 坐标中的对称 ================= */
const coordX = ref(3)
const coordY = ref(2)
const coordShown = computed(() => ({
  x: clamp(playing.value ? -4 + 8 * pingPong(t.value) : coordX.value, -4, 4),
  y: clamp(coordY.value, -3, 3)
}))
const cx = (x: number) => 320 + x * 54
const cy = (y: number) => 150 - y * 30
const coordGeom = computed(() => {
  const x = Math.round(coordShown.value.x)
  const y = Math.round(coordShown.value.y)
  return { x, y, P: { x: cx(x), y: cy(y) }, Qx: { x: cx(x), y: cy(-y) }, Qy: { x: cx(-x), y: cy(y) }, O: { x: cx(-x), y: cy(-y) } }
})

/* ================= 等腰三角形 ================= */
const isoApex = ref(50)
const isoLen = ref(150)
const isoShown = computed(() => clamp(playing.value ? 24 + 96 * pingPong(t.value) : isoApex.value, 20, 120))
const isoGeom = computed(() => {
  const apex = isoShown.value
  const half = isoLen.value * Math.sin(rad(apex / 2))
  const h = isoLen.value * Math.cos(rad(apex / 2))
  const A = { x: 320, y: 224 - h }
  const B = { x: 320 - half, y: 224 }
  const C = { x: 320 + half, y: 224 }
  const D = { x: 320, y: 224 }
  return { apex, base: (180 - apex) / 2, A, B, C, D, h }
})

/* ================= 等边三角形 ================= */
const equiSide = ref(6)
const equiGeom = computed(() => {
  const a = clamp(equiSide.value, 2, 8)
  const s = 150
  const half = s / 2
  const height = s * Math.sqrt(3) / 2
  const A = { x: 320, y: 226 - height }
  const B = { x: 320 - half, y: 226 }
  const C = { x: 320 + half, y: 226 }
  const D = { x: 320, y: 226 }
  return { a, s, height, A, B, C, D, area: (Math.sqrt(3) / 4) * a * a }
})

/* ================= 将军饮马 ================= */
const shortSide = ref<'same' | 'opp'>('same')
const shortPx = ref(240)
const shortShown = computed(() => (playing.value ? 110 + 420 * pingPong(t.value) : shortPx.value))
const shortGeom = computed(() => {
  const yLine = 158
  const A: Pt = { x: 150, y: 62 }
  const same = shortSide.value === 'same'
  const B: Pt = same ? { x: 450, y: 74 } : { x: 450, y: 242 }
  const A2: Pt = same ? { x: 150, y: 2 * yLine - A.y } : A
  // 最优 P：同侧为 A′B 与 l 的交点，异侧为 AB 与 l 的交点
  const tOpt = (yLine - A2.y) / (B.y - A2.y)
  const optX = A2.x + (B.x - A2.x) * tOpt
  const P: Pt = { x: shortShown.value, y: yLine }
  const pa = Math.hypot(P.x - A.x, P.y - A.y) / 20
  const pb = Math.hypot(P.x - B.x, P.y - B.y) / 20
  const minLen = Math.hypot(B.x - A2.x, B.y - A2.y) / 20
  const near = Math.abs(P.x - optX) < 5
  return { yLine, A, B, A2, P, pa, pb, sum: pa + pb, minLen, optX, near, same }
})
</script>

<template>
  <div class="player jm3-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">折一折、量一量、连一连：把轴对称、等腰三角形与最短路径“动”起来</span>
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

    <!-- 轴对称与对称轴 -->
    <template v-if="tab === 'concept'">
      <div class="formula">{{ conceptGeom.label }}；折叠进度 {{ Math.round(foldShown * 100) }}%</div>
      <div class="picks">
        <button v-for="s in shapes" :key="s.value" type="button" :class="{ on: shape === s.value }" @click="shape = s.value">
          {{ s.label }}
        </button>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="轴对称图形与对称轴动态演示">
        <template v-if="shape === 'circle'">
          <circle cx="320" cy="150" r="92" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <line v-for="(a, i) in conceptGeom.axes" :key="'ca' + i" :x1="a.x1" :y1="a.y1" :x2="a.x2" :y2="a.y2" class="lab-amber" stroke-dasharray="6 4" />
        </template>
        <template v-else>
          <polygon :points="poly(conceptGeom.left)" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <polygon :points="poly(conceptGeom.right)" fill="var(--j3-amber)" fill-opacity="0.24" stroke="var(--j3-amber)" stroke-width="2.5" />
          <line v-for="(a, i) in conceptGeom.axes" :key="'ax' + i" :x1="a.x1" :y1="a.y1" :x2="a.x2" :y2="a.y2" class="lab-amber" stroke-dasharray="6 4" />
          <text :x="conceptGeom.axes[0].x1 + 8" :y="conceptGeom.axes[0].y1 + 16" font-size="12" fill="var(--j3-amber)">对称轴 l</text>
        </template>
        <text x="24" y="24" font-size="12" class="lab-faint">沿对称轴折叠，两侧能够完全重合的图形是轴对称图形；对称轴是一条直线</text>
        <text x="24" y="258" font-size="12" class="lab-faint">
          {{ shape === 'circle' ? '圆有无数条对称轴' : shape === 'iso' ? '等腰三角形只有 1 条对称轴' : shape === 'equi' ? '等边三角形有 3 条对称轴' : '矩形有 2 条对称轴，不是 4 条' }}
        </text>
      </svg>
      <div class="legend">
        <span><i style="background: #60a5fa"></i>原图形</span>
        <span><i style="background: #fbbf24"></i>折叠后的另一半</span>
      </div>
      <div class="sliders">
        <label><span>折叠进度 = {{ Math.round(foldShown * 100) }}%</span><input v-model.number="fold" type="range" min="0" max="100" step="1" /></label>
      </div>
      <div class="readout">
        <span>图形：{{ shapes.find((s) => s.value === shape)?.label }}</span>
        <span>对称轴条数：{{ shape === 'circle' ? '无数条' : conceptGeom.axisCount + ' 条' }}</span>
        <span>成轴对称的两个图形全等</span>
      </div>
      <p class="note">判断轴对称图形，关键是找到一条直线，使图形沿它折叠后两侧完全重合；全等的两个图形不一定成轴对称，还要看位置关系。</p>
    </template>

    <!-- 垂直平分线 -->
    <template v-else-if="tab === 'perp'">
      <div class="formula">
        线段 AB 的垂直平分线为直线 l（过中点 M 且垂直于 AB）；当前 P {{ perpGeom.equal ? '在 l 上' : '不在 l 上' }}：PA = {{ fmt(perpGeom.pa, 2) }}，PB = {{ fmt(perpGeom.pb, 2) }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="垂直平分线动态演示">
        <line :x1="70" :y1="210" x2="580" :y2="210" class="lab-axis" />
        <line x1="320" y1="26" x2="320" y2="264" class="lab-amber" stroke-dasharray="6 4" />
        <line :x1="perpGeom.P.x" :y1="perpGeom.P.y" :x2="perpGeom.A.x" :y2="perpGeom.A.y" class="lab-blue" />
        <line :x1="perpGeom.P.x" :y1="perpGeom.P.y" :x2="perpGeom.B.x" :y2="perpGeom.B.y" :class="perpGeom.equal ? 'lab-green' : 'lab-red'" />
        <path d="M 306 210 L 306 196 L 320 196" class="lab-amber" />
        <path d="M 320 210 L 334 210 L 334 196" class="lab-amber" />
        <circle :cx="perpGeom.A.x" :cy="perpGeom.A.y" r="5" class="lab-dot-blue" />
        <circle :cx="perpGeom.B.x" :cy="perpGeom.B.y" r="5" class="lab-dot-blue" />
        <circle :cx="perpGeom.M.x" :cy="perpGeom.M.y" r="4" class="lab-dot-amber" />
        <circle :cx="perpGeom.P.x" :cy="perpGeom.P.y" r="5.5" :class="perpGeom.equal ? 'lab-dot-green' : 'lab-dot-red'" />
        <text :x="perpGeom.A.x - 18" :y="perpGeom.A.y + 22" font-size="13">A</text>
        <text :x="perpGeom.B.x + 8" :y="perpGeom.B.y + 22" font-size="13">B</text>
        <text :x="perpGeom.M.x + 8" :y="perpGeom.M.y + 20" font-size="12" class="lab-faint">M</text>
        <text :x="perpGeom.P.x + 10" :y="perpGeom.P.y - 8" font-size="13" fill="var(--j3-green)">P</text>
        <text x="336" y="46" font-size="12" fill="var(--j3-amber)">l 垂直平分 AB</text>
        <text :x="(perpGeom.A.x + perpGeom.P.x) / 2 - 26" :y="(perpGeom.A.y + perpGeom.P.y) / 2 - 8" font-size="12" fill="var(--j3-blue)">PA = {{ fmt(perpGeom.pa, 2) }}</text>
        <text :x="(perpGeom.B.x + perpGeom.P.x) / 2 + 6" :y="(perpGeom.B.y + perpGeom.P.y) / 2 - 8" font-size="12" :fill="perpGeom.equal ? 'var(--j3-green)' : 'var(--j3-red)'">PB = {{ fmt(perpGeom.pb, 2) }}</text>
        <text x="24" y="24" font-size="12" class="lab-faint">线段垂直平分线上的点到线段两端点的距离相等；反之，到两端点距离相等的点在垂直平分线上</text>
        <text x="24" y="258" font-size="12" class="lab-faint">拖动 P 的横坐标：只有当 P 落在直线 l 上（偏移为 0）时，PA = PB</text>
      </svg>
      <div class="sliders">
        <label><span>P 相对 l 的横坐标偏移 = {{ Math.round(perpGeom.off) }}</span><input v-model.number="perpOff" type="range" min="-80" max="80" step="5" /></label>
        <label><span>P 到 AB 的高度 = {{ perpHigh }}</span><input v-model.number="perpHigh" type="range" min="30" max="160" step="5" /></label>
      </div>
      <div class="readout">
        <span>AM = MB</span>
        <span>l ⊥ AB</span>
        <span>PA = {{ fmt(perpGeom.pa, 2) }}</span>
        <span>PB = {{ fmt(perpGeom.pb, 2) }}</span>
        <span>{{ perpGeom.equal ? 'PA = PB' : 'PA ≠ PB' }}</span>
      </div>
      <p class="note">遇到“垂直平分线 + 一点”时，常连接该点与线段两端点，把 PA 转化为 PB，从而求三角形周长或证明线段相等。</p>
    </template>

    <!-- 坐标中的对称 -->
    <template v-else-if="tab === 'coord'">
      <div class="formula">
        P({{ coordGeom.x }}, {{ coordGeom.y }}) 关于 x 轴 → ({{ coordGeom.x }}, {{ -coordGeom.y }})；关于 y 轴 → ({{ -coordGeom.x }}, {{ coordGeom.y }})；关于原点 → ({{ -coordGeom.x }}, {{ -coordGeom.y }})
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="平面直角坐标系中的轴对称动态演示">
        <line v-for="gx in 11" :key="'gx' + gx" :x1="cx(gx - 6)" y1="18" :x2="cx(gx - 6)" y2="260" class="lab-grid" />
        <line v-for="gy in 9" :key="'gy' + gy" x1="38" :y1="cy(gy - 5)" x2="602" :y2="cy(gy - 5)" class="lab-grid" />
        <line x1="38" :y1="cy(0)" x2="606" :y2="cy(0)" class="lab-axis" />
        <line :x1="cx(0)" y1="14" :x2="cx(0)" y2="262" class="lab-axis" />
        <text :x="cx(5) + 6" :y="cy(0) - 6" font-size="11" class="lab-faint">x</text>
        <text :x="cx(0) + 6" y="22" font-size="11" class="lab-faint">y</text>
        <line :x1="coordGeom.P.x" :y1="coordGeom.P.y" :x2="coordGeom.Qx.x" :y2="coordGeom.Qx.y" class="lab-amber" stroke-dasharray="5 4" />
        <line :x1="coordGeom.P.x" :y1="coordGeom.P.y" :x2="coordGeom.Qy.x" :y2="coordGeom.Qy.y" class="lab-green" stroke-dasharray="5 4" />
        <line :x1="coordGeom.P.x" :y1="coordGeom.P.y" :x2="coordGeom.O.x" :y2="coordGeom.O.y" class="lab-purple" stroke-dasharray="5 4" />
        <circle :cx="coordGeom.P.x" :cy="coordGeom.P.y" r="5.5" class="lab-dot-blue" />
        <circle :cx="coordGeom.Qx.x" :cy="coordGeom.Qx.y" r="5" class="lab-dot-amber" />
        <circle :cx="coordGeom.Qy.x" :cy="coordGeom.Qy.y" r="5" class="lab-dot-green" />
        <circle :cx="coordGeom.O.x" :cy="coordGeom.O.y" r="5" class="lab-dot-red" />
        <text :x="coordGeom.P.x + 8" :y="coordGeom.P.y - 8" font-size="11" fill="var(--j3-blue)">P({{ coordGeom.x }}, {{ coordGeom.y }})</text>
        <text :x="coordGeom.Qx.x + 8" :y="coordGeom.Qx.y + 16" font-size="11" fill="var(--j3-amber)">关于 x 轴：({{ coordGeom.x }}, {{ -coordGeom.y }})</text>
        <text :x="coordGeom.Qy.x + 8" :y="coordGeom.Qy.y - 8" font-size="11" fill="var(--j3-green)">关于 y 轴：({{ -coordGeom.x }}, {{ coordGeom.y }})</text>
        <text :x="coordGeom.O.x + 8" :y="coordGeom.O.y + 16" font-size="11" fill="var(--j3-red)">关于原点：({{ -coordGeom.x }}, {{ -coordGeom.y }})</text>
        <text x="24" y="258" font-size="12" class="lab-faint">关于 x 轴对称“横同纵反”，关于 y 轴对称“纵同横反”，关于原点对称“横纵都反”</text>
      </svg>
      <div class="sliders">
        <label><span>点 P 的横坐标 x = {{ coordGeom.x }}</span><input v-model.number="coordX" type="range" min="-4" max="4" step="1" /></label>
        <label><span>点 P 的纵坐标 y = {{ coordGeom.y }}</span><input v-model.number="coordY" type="range" min="-3" max="3" step="1" /></label>
      </div>
      <div class="readout">
        <span>P({{ coordGeom.x }}, {{ coordGeom.y }})</span>
        <span>关于 x 轴：({{ coordGeom.x }}, {{ -coordGeom.y }})</span>
        <span>关于 y 轴：({{ -coordGeom.x }}, {{ coordGeom.y }})</span>
        <span>关于原点：({{ -coordGeom.x }}, {{ -coordGeom.y }})</span>
      </div>
      <p class="note">坐标对称规律可以借助图形记忆：关于哪条轴对称，对应坐标不变，另一个坐标变为相反数；关于原点对称，两个坐标都变号。</p>
    </template>

    <!-- 等腰三角形 -->
    <template v-else-if="tab === 'isosceles'">
      <div class="formula">
        AB = AC，顶角 ∠A = {{ fmt(isoGeom.apex, 0) }}°，两底角 ∠B = ∠C = (180° − {{ fmt(isoGeom.apex, 0) }}°) ÷ 2 = {{ fmt(isoGeom.base, 1) }}°
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="等腰三角形动态演示">
        <polygon :points="poly([isoGeom.A, isoGeom.B, isoGeom.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <path :d="arcPath(isoGeom.A, isoGeom.B, isoGeom.C, 40)" class="lab-area-amber" />
        <path :d="arcPath(isoGeom.B, isoGeom.A, isoGeom.C, 30)" class="lab-area-green" />
        <path :d="arcPath(isoGeom.C, isoGeom.A, isoGeom.B, 30)" class="lab-area-green" />
        <line :x1="isoGeom.A.x" :y1="isoGeom.A.y" :x2="isoGeom.D.x" :y2="isoGeom.D.y" class="lab-purple" stroke-dasharray="6 4" />
        <path :d="`M ${isoGeom.D.x - 13} ${isoGeom.D.y} L ${isoGeom.D.x - 13} ${isoGeom.D.y - 13} L ${isoGeom.D.x} ${isoGeom.D.y - 13}`" class="lab-purple" />
        <circle :cx="isoGeom.A.x" :cy="isoGeom.A.y" r="5" class="lab-dot-amber" />
        <circle :cx="isoGeom.B.x" :cy="isoGeom.B.y" r="5" class="lab-dot-blue" />
        <circle :cx="isoGeom.C.x" :cy="isoGeom.C.y" r="5" class="lab-dot-blue" />
        <circle :cx="isoGeom.D.x" :cy="isoGeom.D.y" r="3.5" class="lab-dot-green" />
        <text :x="isoGeom.A.x" :y="isoGeom.A.y - 12" text-anchor="middle" font-size="13">A</text>
        <text :x="isoGeom.B.x - 18" :y="isoGeom.B.y + 20" font-size="13">B</text>
        <text :x="isoGeom.C.x + 8" :y="isoGeom.C.y + 20" font-size="13">C</text>
        <text :x="isoGeom.D.x" :y="isoGeom.D.y + 20" text-anchor="middle" font-size="12" class="lab-faint">D</text>
        <text :x="isoGeom.A.x + 34" :y="isoGeom.A.y + 36" font-size="12" fill="var(--j3-amber)">{{ fmt(isoGeom.apex, 0) }}°</text>
        <text :x="isoGeom.B.x + 34" :y="isoGeom.B.y - 12" font-size="12" fill="var(--j3-green)">{{ fmt(isoGeom.base, 1) }}°</text>
        <text :x="isoGeom.C.x - 72" :y="isoGeom.C.y - 12" font-size="12" fill="var(--j3-green)">{{ fmt(isoGeom.base, 1) }}°</text>
        <text x="24" y="24" font-size="12" class="lab-faint">等边对等角：AB = AC ⇒ ∠B = ∠C；等角对等边：∠B = ∠C ⇒ AB = AC</text>
        <text x="24" y="258" font-size="12" class="lab-faint">三线合一：顶角平分线、底边上的中线、底边上的高互相重合（图中 AD）</text>
      </svg>
      <div class="sliders">
        <label><span>顶角 ∠A = {{ fmt(isoGeom.apex, 0) }}°</span><input v-model.number="isoApex" type="range" min="20" max="120" step="1" /></label>
        <label><span>腰长 = {{ isoLen }}</span><input v-model.number="isoLen" type="range" min="120" max="170" step="5" /></label>
      </div>
      <div class="readout">
        <span>顶角 = {{ fmt(isoGeom.apex, 0) }}°</span>
        <span>底角 = {{ fmt(isoGeom.base, 1) }}°</span>
        <span>∠A + 2∠B = {{ fmt(isoGeom.apex + 2 * isoGeom.base, 0) }}°</span>
        <span>{{ Math.abs(isoGeom.apex - 90) < 0.5 ? '直角三角形等腰 → 底角 45°' : isoGeom.apex < 90 ? '锐角等腰三角形' : '钝角等腰三角形' }}</span>
      </div>
      <p class="note">求等腰三角形的角或边时，常要分类讨论：已知角是顶角还是底角？已知边是腰还是底边？求出结果后还要用三边关系检验。</p>
    </template>

    <!-- 等边三角形 -->
    <template v-else-if="tab === 'equilateral'">
      <div class="formula">
        等边三角形边长 a = {{ equiGeom.a }}：三边相等，三个角都是 60°；高 AD = (√3/2)a ≈ {{ fmt(equiGeom.a * Math.sqrt(3) / 2, 2) }}，面积 ≈ {{ fmt(equiGeom.area, 2) }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="等边三角形动态演示">
        <polygon :points="poly([equiGeom.A, equiGeom.B, equiGeom.C])" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <polygon :points="poly([equiGeom.A, equiGeom.B, equiGeom.D])" class="lab-area-amber" />
        <line :x1="equiGeom.A.x" :y1="equiGeom.A.y" :x2="equiGeom.D.x" :y2="equiGeom.D.y" class="lab-purple" stroke-dasharray="6 4" />
        <path :d="`M ${equiGeom.D.x - 13} ${equiGeom.D.y} L ${equiGeom.D.x - 13} ${equiGeom.D.y - 13} L ${equiGeom.D.x} ${equiGeom.D.y - 13}`" class="lab-purple" />
        <path :d="arcPath(equiGeom.B, equiGeom.A, equiGeom.C, 30)" class="lab-area-green" />
        <path :d="arcPath(equiGeom.C, equiGeom.A, equiGeom.B, 30)" class="lab-area-green" />
        <line x1="320" :y1="equiGeom.A.y - 14" x2="320" y2="244" class="lab-amber" stroke-dasharray="4 5" opacity="0.65" />
        <circle :cx="equiGeom.A.x" :cy="equiGeom.A.y" r="5" class="lab-dot-amber" />
        <circle :cx="equiGeom.B.x" :cy="equiGeom.B.y" r="5" class="lab-dot-blue" />
        <circle :cx="equiGeom.C.x" :cy="equiGeom.C.y" r="5" class="lab-dot-blue" />
        <circle :cx="equiGeom.D.x" :cy="equiGeom.D.y" r="3.5" class="lab-dot-green" />
        <text :x="equiGeom.A.x" :y="equiGeom.A.y - 12" text-anchor="middle" font-size="13">A</text>
        <text :x="equiGeom.B.x - 18" :y="equiGeom.B.y + 20" font-size="13">B</text>
        <text :x="equiGeom.C.x + 8" :y="equiGeom.C.y + 20" font-size="13">C</text>
        <text :x="equiGeom.D.x" :y="equiGeom.D.y + 20" text-anchor="middle" font-size="12" class="lab-faint">D</text>
        <text :x="equiGeom.A.x + 26" :y="equiGeom.A.y + 40" font-size="11" fill="var(--j3-amber)">30°</text>
        <text :x="equiGeom.B.x + 34" :y="equiGeom.B.y - 10" font-size="12" fill="var(--j3-green)">60°</text>
        <text :x="equiGeom.C.x - 64" :y="equiGeom.C.y - 10" font-size="12" fill="var(--j3-green)">60°</text>
        <text :x="equiGeom.D.x + 10" :y="equiGeom.A.y + (equiGeom.D.y - equiGeom.A.y) / 2" font-size="12" class="lab-faint">AD = √3/2 · a</text>
        <text x="24" y="24" font-size="12" class="lab-faint">等边三角形是特殊的等腰三角形：三边相等，三个角都是 60°，有 3 条对称轴</text>
        <text x="24" y="258" font-size="12" class="lab-faint">在 Rt△ABD 中，∠BAD = 30°，BD = ½AB：30° 角所对的直角边等于斜边的一半</text>
      </svg>
      <div class="sliders">
        <label><span>边长 a = {{ equiGeom.a }}</span><input v-model.number="equiSide" type="range" min="2" max="8" step="1" /></label>
      </div>
      <div class="readout">
        <span>三边相等：a = {{ equiGeom.a }}</span>
        <span>三角都是 60°</span>
        <span>周长 = {{ 3 * equiGeom.a }}</span>
        <span>高 ≈ {{ fmt(equiGeom.a * Math.sqrt(3) / 2, 2) }}</span>
        <span>面积 ≈ {{ fmt(equiGeom.area, 2) }}</span>
      </div>
      <p class="note">判定等边三角形的方法：三边都相等；三个角都相等；有一个角是 60° 的等腰三角形。计算时常作高，把等边三角形分成两个含 30° 角的直角三角形。</p>
    </template>

    <!-- 将军饮马 -->
    <template v-else>
      <div class="picks">
        <button type="button" :class="{ on: shortSide === 'same' }" @click="shortSide = 'same'">同侧：作对称点</button>
        <button type="button" :class="{ on: shortSide === 'opp' }" @click="shortSide = 'opp'">异侧：直接连</button>
      </div>
      <div class="formula">
        {{ shortSide === 'same' ? '作 A 关于 l 的对称点 A′，连接 A′B 交 l 于 P，此时 PA + PB = A′B 最小' : 'A、B 在 l 异侧，直接连接 AB 交 l 于 P，此时 PA + PB = AB 最小' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="将军饮马最短路径动态演示">
        <line x1="40" :y1="shortGeom.yLine" x2="600" :y2="shortGeom.yLine" class="lab-axis" />
        <text x="604" :y="shortGeom.yLine + 4" font-size="12" class="lab-faint">l</text>
        <template v-if="shortGeom.same">
          <line :x1="shortGeom.A.x" :y1="shortGeom.A.y" :x2="shortGeom.A2.x" :y2="shortGeom.A2.y" class="lab-faint lab-dash" />
          <circle :cx="shortGeom.A2.x" :cy="shortGeom.A2.y" r="5" class="lab-dot-green" />
          <text :x="shortGeom.A2.x - 28" :y="shortGeom.A2.y + 4" font-size="12" fill="var(--j3-green)">A′</text>
        </template>
        <line :x1="shortGeom.A2.x" :y1="shortGeom.A2.y" :x2="shortGeom.B.x" :y2="shortGeom.B.y" class="lab-green" stroke-dasharray="6 4" />
        <line :x1="shortGeom.P.x" :y1="shortGeom.P.y" :x2="shortGeom.A.x" :y2="shortGeom.A.y" class="lab-blue" />
        <line :x1="shortGeom.P.x" :y1="shortGeom.P.y" :x2="shortGeom.B.x" :y2="shortGeom.B.y" class="lab-amber" />
        <line v-if="shortGeom.same" :x1="shortGeom.P.x" :y1="shortGeom.P.y" :x2="shortGeom.A2.x" :y2="shortGeom.A2.y" class="lab-green" stroke-dasharray="3 4" opacity="0.7" />
        <circle :cx="shortGeom.A.x" :cy="shortGeom.A.y" r="5" class="lab-dot-blue" />
        <circle :cx="shortGeom.B.x" :cy="shortGeom.B.y" r="5" class="lab-dot-amber" />
        <circle :cx="shortGeom.P.x" :cy="shortGeom.P.y" r="5.5" :class="shortGeom.near ? 'lab-dot-green' : 'lab-dot-red'" />
        <text :x="shortGeom.A.x - 20" :y="shortGeom.A.y + 4" font-size="13">A</text>
        <text :x="shortGeom.B.x + 8" :y="shortGeom.B.y + 4" font-size="13">B</text>
        <text :x="shortGeom.P.x" :y="shortGeom.P.y - 12" text-anchor="middle" font-size="13" fill="var(--j3-amber)">P</text>
        <text :x="shortGeom.P.x" :y="shortGeom.yLine + 22" text-anchor="middle" font-size="11" class="lab-faint">{{ Math.round(shortGeom.P.x) }}</text>
        <text x="24" y="24" font-size="12" :fill="shortGeom.near ? 'var(--j3-green)' : 'var(--j3-red)'">
          {{ shortGeom.near ? 'P 在最优位置：PA + PB 取得最小值 ' + fmt(shortGeom.minLen, 2) : '拖动滑块/播放，观察 PA + PB 的变化，寻找最小值' }}
        </text>
        <text x="24" y="268" font-size="12" class="lab-faint">PA + PB = {{ fmt(shortGeom.pa, 2) }} + {{ fmt(shortGeom.pb, 2) }} = {{ fmt(shortGeom.sum, 2) }} ≥ {{ fmt(shortGeom.minLen, 2) }}（最小值）</text>
      </svg>
      <div class="sliders">
        <label><span>点 P 的横坐标 = {{ Math.round(shortGeom.P.x) }}</span><input v-model.number="shortPx" type="range" min="110" max="530" step="5" /></label>
      </div>
      <div class="readout">
        <span>PA = {{ fmt(shortGeom.pa, 2) }}</span>
        <span>PB = {{ fmt(shortGeom.pb, 2) }}</span>
        <span>PA + PB = {{ fmt(shortGeom.sum, 2) }}</span>
        <span>最小值 {{ fmt(shortGeom.minLen, 2) }}</span>
        <span>最优横坐标 ≈ {{ Math.round(shortGeom.optX) }}</span>
      </div>
      <p class="note">最短路径问题的核心是“化折为直”：同侧两点作其中一点关于直线的对称点，把两条线段转化到一条直线上；异侧两点直接连线即可，依据是“两点之间线段最短”。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
