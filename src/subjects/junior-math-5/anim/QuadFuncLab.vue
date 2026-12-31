<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { useLabLoop } from './useLabLoop'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { fmtNum, sampleCurve, sqrtParts } from './plot'

type Tab = 'concept' | 'ax2' | 'vertex' | 'general' | 'equation' | 'apply'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '二次函数概念' },
  { value: 'ax2', label: 'y = ax²' },
  { value: 'vertex', label: '顶点式' },
  { value: 'general', label: '一般式' },
  { value: 'equation', label: '与一元二次方程' },
  { value: 'apply', label: '实际应用' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '二次函数实验室')

const a = ref(1)
const b = ref(0)
const c = ref(-4)
const h = ref(1)
const k = ref(-4)
const xProbe = ref(2)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(6000, (p) => { t.value = p })

const view = useEqualAxes({
  baseX: () => {
    if (tab.value === 'apply') return [-1, 8]
    return [-6, 6]
  },
  baseY: () => (tab.value === 'apply' ? [-2, 10] : [-6, 9]),
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH,
  minZoom: 0.3,
  maxZoom: 10
})

const coeff = computed(() => {
  const av = Number(a.value) || 1
  if (tab.value === 'ax2') return { a: av, b: 0, c: 0 }
  if (tab.value === 'vertex') {
    const hv = Number(h.value)
    const kv = Number(k.value)
    return { a: av, b: -2 * av * hv, c: av * hv * hv + kv }
  }
  return { a: av, b: Number(b.value), c: Number(c.value) }
})
const fx = (x: number) => coeff.value.a * x * x + coeff.value.b * x + coeff.value.c
const vertex = computed(() => {
  const { a: av, b: bv, c: cv } = coeff.value
  const vx = -bv / (2 * av)
  const vy = (4 * av * cv - bv * bv) / (4 * av)
  return { x: vx, y: vy }
})
const discriminant = computed(() => {
  const { a: av, b: bv, c: cv } = coeff.value
  return bv * bv - 4 * av * cv
})
const rootsText = computed(() => {
  const { a: av, b: bv } = coeff.value
  const d = discriminant.value
  if (d < -1e-9) return '没有实数根（与 x 轴无交点）'
  if (Math.abs(d) <= 1e-9) return `有两个相等实数根 x₁ = x₂ = ${fmtNum(-bv / (2 * av))}`
  const sq = Math.sqrt(d)
  const r = Math.round(Math.sqrt(d))
  if (Math.abs(r * r - d) < 1e-8) {
    return `有两个不相等实数根 x₁ = ${fmtNum((-bv - r) / (2 * av))}，x₂ = ${fmtNum((-bv + r) / (2 * av))}`
  }
  const { s, m } = sqrtParts(d)
  const radical = s === 1 ? `√${m}` : `${s}√${m}`
  const den = fmtNum(2 * av)
  const mid = fmtNum(-bv)
  return `有两个不相等实数根 x = (${mid} ± ${radical})/${den}（保留根号）`
})

const curve = computed(() =>
  sampleCurve(fx, view.xMin.value, view.xMax.value, view.yMin.value, view.yMax.value, view.px, view.py, 260)
)
const probeX = computed(() => {
  if (playing.value) return view.xMin.value + (view.xMax.value - view.xMin.value) * t.value
  return Number(xProbe.value)
})
const probeY = computed(() => fx(probeX.value))

const hover = ref<{ x: number; y: number } | null>(null)
function onMove(e: MouseEvent) {
  const el = e.currentTarget as SVGSVGElement
  const rect = el.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const sx = ((e.clientX - rect.left) / rect.width) * GRAPH_WIDTH
  const sy = ((e.clientY - rect.top) / rect.height) * GRAPH_HEIGHT
  if (sx < GRAPH_PLOT.left || sx > GRAPH_PLOT.right || sy < GRAPH_PLOT.top || sy > GRAPH_PLOT.bottom) {
    hover.value = null
    return
  }
  const xv = view.xMin.value + ((sx - GRAPH_PLOT.left) / (GRAPH_PLOT.right - GRAPH_PLOT.left)) * view.spanX.value
  const yv = view.yMin.value + ((GRAPH_PLOT.bottom - sy) / (GRAPH_PLOT.bottom - GRAPH_PLOT.top)) * view.spanY.value
  hover.value = { x: xv, y: yv }
}
const hoverOnCurve = computed(() => {
  if (!hover.value) return false
  return Math.abs(fx(hover.value.x) - hover.value.y) < Math.max(0.35, view.spanY.value * 0.025)
})

const xTicks = computed(() => ticks(view.xMin.value, view.xMax.value))
const yTicks = computed(() => ticks(view.yMin.value, view.yMax.value))
function ticks(min: number, max: number) {
  const span = max - min
  const raw = span / 8
  const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)))
  const n = raw / pow
  const step = (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * pow
  const start = Math.ceil(min / step) * step
  const out: number[] = []
  for (let v = start; v <= max + 1e-9 && out.length < 16; v += step) out.push(+v.toFixed(6))
  return out
}

function fitImage() {
  const { a: av, b: bv, c: cv } = coeff.value
  const vx = -bv / (2 * av)
  const vy = (4 * av * cv - bv * bv) / (4 * av)
  const d = discriminant.value
  const spread = Math.abs(av) > 1e-6 ? Math.max(2, Math.sqrt(Math.max(0, d)) / Math.abs(av)) : 4
  view.fit({
    xMin: vx - Math.max(2, spread + 1),
    xMax: vx + Math.max(2, spread + 1),
    yMin: Math.min(vy - 2, -1),
    yMax: Math.max(vy + 4, 4)
  })
}

const formula = computed(() => {
  const { a: av, b: bv, c: cv } = coeff.value
  if (tab.value === 'vertex') {
    return `y = ${fmtNum(av)}(x − ${fmtNum(Number(h.value))})² + ${fmtNum(Number(k.value))}，顶点 (${fmtNum(Number(h.value))}, ${fmtNum(Number(k.value))})，对称轴 x = ${fmtNum(Number(h.value))}`
  }
  return `y = ${fmtNum(av)}x² ${bv >= 0 ? '+' : '−'} ${fmtNum(Math.abs(bv))}x ${cv >= 0 ? '+' : '−'} ${fmtNum(Math.abs(cv))}；顶点 (${fmtNum(vertex.value.x)}, ${fmtNum(vertex.value.y)})，对称轴 x = ${fmtNum(vertex.value.x)}`
})
const notes = computed(() => {
  if (tab.value === 'equation') return `Δ = b² − 4ac = ${fmtNum(discriminant.value)}；${rootsText.value}。抛物线与 x 轴交点的横坐标就是对应一元二次方程的根。`
  if (tab.value === 'apply') return '实际问题中先建立二次函数模型，再根据顶点坐标求最大利润或最大面积；注意自变量的实际取值范围。'
  if (tab.value === 'vertex') return '顶点式 y = a(x − h)² + k 中，顶点为 (h, k)，对称轴为 x = h；a 决定开口方向与大小。'
  if (tab.value === 'ax2') return 'y = ax² 的图象是顶点在原点、对称轴为 y 轴的抛物线：a > 0 开口向上，a < 0 开口向下，|a| 越大开口越小。'
  if (tab.value === 'general') return '一般式通过配方可得对称轴 x = −b/(2a)，顶点 (−b/(2a), (4ac − b²)/(4a))；a > 0 时开口向上，有最小值。'
  return '形如 y = ax² + bx + c（a ≠ 0）的函数叫二次函数；判断时要抓住二次项系数不为 0。'
})

watch(tab, () => {
  stop()
  t.value = 0
  view.reset()
})
function resetAll() {
  resetLoop()
  a.value = 1
  b.value = 0
  c.value = -4
  h.value = 1
  k.value = -4
  xProbe.value = 2
  view.reset()
}
</script>

<template>
  <div class="player jm5-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">等比例坐标 · 拖动平移 · 滚轮缩放 · 悬停查看坐标</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg
      class="lab-svg"
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="二次函数动态图象"
      @wheel.prevent="view.onWheel"
      @pointerdown="view.onPanStart"
      @pointermove="(e) => { view.onPanMove(e); onMove(e) }"
      @pointerup="view.onPanEnd"
      @pointerleave="view.onPanEnd"
    >
      <rect x="8" y="8" :width="GRAPH_WIDTH - 16" :height="GRAPH_HEIGHT - 16" rx="14" class="lab-panel" />
      <rect
        :x="GRAPH_PLOT.left"
        :y="GRAPH_PLOT.top"
        :width="GRAPH_PLOT.right - GRAPH_PLOT.left"
        :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top"
        class="lab-plot"
      />
      <g v-for="g in xTicks" :key="'gx' + g">
        <line :x1="view.px(g)" :y1="GRAPH_PLOT.top" :x2="view.px(g)" :y2="GRAPH_PLOT.bottom" class="lab-grid" />
        <text :x="view.px(g)" :y="GRAPH_PLOT.bottom + 16" text-anchor="middle" font-size="10" class="lab-faint">{{ fmtNum(g, 1) }}</text>
      </g>
      <g v-for="g in yTicks" :key="'gy' + g">
        <line :x1="GRAPH_PLOT.left" :y1="view.py(g)" :x2="GRAPH_PLOT.right" :y2="view.py(g)" class="lab-grid" />
        <text :x="GRAPH_PLOT.left - 8" :y="view.py(g) + 3" text-anchor="end" font-size="10" class="lab-faint">{{ fmtNum(g, 1) }}</text>
      </g>
      <line v-if="view.yMin.value <= 0 && view.yMax.value >= 0" :x1="GRAPH_PLOT.left" :y1="view.py(0)" :x2="GRAPH_PLOT.right" :y2="view.py(0)" class="lab-axis" />
      <line v-if="view.xMin.value <= 0 && view.xMax.value >= 0" :x1="view.px(0)" :y1="GRAPH_PLOT.top" :x2="view.px(0)" :y2="GRAPH_PLOT.bottom" class="lab-axis" />
      <text :x="GRAPH_PLOT.right - 4" :y="view.py(0) - 6" font-size="11" class="lab-faint">x</text>
      <text :x="view.px(0) + 7" y="34" font-size="11" class="lab-faint">y</text>
      <polyline v-for="(seg, i) in curve" :key="'curve' + i" :points="seg" fill="none" class="lab-curve" />
      <line v-if="view.xMin.value <= vertex.x && vertex.x <= view.xMax.value" :x1="view.px(vertex.x)" :y1="GRAPH_PLOT.top" :x2="view.px(vertex.x)" :y2="GRAPH_PLOT.bottom" class="lab-guide" stroke-dasharray="5 5" />
      <circle
        v-if="view.xMin.value <= vertex.x && vertex.x <= view.xMax.value && view.yMin.value <= vertex.y && vertex.y <= view.yMax.value"
        :cx="view.px(vertex.x)"
        :cy="view.py(vertex.y)"
        r="5"
        class="lab-point-amber"
      />
      <text
        v-if="view.xMin.value <= vertex.x && vertex.x <= view.xMax.value && view.yMin.value <= vertex.y && vertex.y <= view.yMax.value"
        :x="view.px(vertex.x) + 8"
        :y="view.py(vertex.y) - 8"
        font-size="11"
        class="lab-amber-text"
      >顶点 ({{ fmtNum(vertex.x) }}, {{ fmtNum(vertex.y) }})</text>
      <g v-if="view.yMin.value <= probeY && probeY <= view.yMax.value">
        <line :x1="view.px(probeX)" :y1="view.py(0)" :x2="view.px(probeX)" :y2="view.py(probeY)" class="lab-guide" stroke-dasharray="4 4" />
        <circle :cx="view.px(probeX)" :cy="view.py(probeY)" r="6" class="lab-point" />
      </g>
      <g v-if="hover">
        <line :x1="view.px(hover.x)" :y1="GRAPH_PLOT.top" :x2="view.px(hover.x)" :y2="GRAPH_PLOT.bottom" class="lab-guide" stroke-dasharray="2 6" />
        <circle v-if="hoverOnCurve" :cx="view.px(hover.x)" :cy="view.py(fx(hover.x))" r="5" class="lab-point-green" />
      </g>
      <rect x="72" y="34" width="196" height="52" rx="10" class="lab-area-amber" />
      <text x="170" y="55" text-anchor="middle" font-size="12" fill="var(--j5-amber)">追踪点 ({{ fmtNum(probeX) }}, {{ fmtNum(probeY) }})</text>
      <text x="170" y="74" text-anchor="middle" font-size="11" class="lab-faint">{{ playing ? '自动扫描中' : '拖动滑块改变 x' }}</text>
    </svg>
    <GraphZoomBar
      :zoom="view.zoom.value"
      @zoom-in="view.zoomIn"
      @zoom-out="view.zoomOut"
      @reset="view.reset"
      @fit="fitImage"
    />
    <div class="sliders">
      <label><span>二次项 a = {{ a }}</span><input v-model.number="a" type="range" min="-3" max="3" step="0.5" /></label>
      <label v-if="tab !== 'ax2' && tab !== 'vertex'"><span>一次项 b = {{ b }}</span><input v-model.number="b" type="range" min="-8" max="8" step="1" /></label>
      <label v-if="tab !== 'ax2' && tab !== 'vertex'"><span>常数项 c = {{ c }}</span><input v-model.number="c" type="range" min="-8" max="8" step="1" /></label>
      <label v-if="tab === 'vertex'"><span>顶点横坐标 h = {{ h }}</span><input v-model.number="h" type="range" min="-5" max="5" step="1" /></label>
      <label v-if="tab === 'vertex'"><span>顶点纵坐标 k = {{ k }}</span><input v-model.number="k" type="range" min="-8" max="8" step="1" /></label>
      <label><span>追踪 x = {{ fmtNum(probeX) }}</span><input v-model.number="xProbe" type="range" :min="fmtNum(view.xMin.value, 1)" :max="fmtNum(view.xMax.value, 1)" step="0.25" /></label>
    </div>
    <div class="readout">
      <span>a = {{ coeff.a }}</span>
      <span>b = {{ fmtNum(coeff.b) }}</span>
      <span>c = {{ fmtNum(coeff.c) }}</span>
      <span>Δ = {{ fmtNum(discriminant) }}</span>
      <span>开口：{{ coeff.a > 0 ? '向上' : '向下' }}</span>
      <span v-if="hover">鼠标坐标 ({{ fmtNum(hover.x) }}, {{ fmtNum(hover.y) }}){{ hoverOnCurve ? ' · 在图象上' : '' }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
