<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { useLabLoop } from './useLabLoop'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { fmtNum, sampleCurve, sqrtParts } from './plot'

type Tab = 'concept' | 'complete' | 'formula' | 'factor' | 'vieta' | 'apply'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '一元二次方程概念' },
  { value: 'complete', label: '配方法' },
  { value: 'formula', label: '公式法' },
  { value: 'factor', label: '因式分解法' },
  { value: 'vieta', label: '根与系数的关系' },
  { value: 'apply', label: '实际问题' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '一元二次方程实验室')

const a = ref(1)
const b = ref(-5)
const c = ref(6)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5600, (p) => { t.value = p })

const av = computed(() => (Number(a.value) === 0 ? 1 : Number(a.value)))
const bv = computed(() => Number(b.value))
const cv = computed(() => Number(c.value))
const delta = computed(() => bv.value * bv.value - 4 * av.value * cv.value)
const roots = computed(() => {
  const d = delta.value
  if (d < -1e-9) return [] as number[]
  if (Math.abs(d) <= 1e-9) return [-bv.value / (2 * av.value)]
  const s = Math.sqrt(d)
  return [(-bv.value - s) / (2 * av.value), (-bv.value + s) / (2 * av.value)].sort((x, y) => x - y)
})
const rootText = computed(() => {
  const d = delta.value
  if (d < -1e-9) return 'Δ < 0，方程没有实数根'
  if (Math.abs(d) <= 1e-9) return `Δ = 0，x₁ = x₂ = ${fmtNum(-bv.value / (2 * av.value))}`
  const r = Math.sqrt(d)
  if (Math.abs(Math.round(r) * Math.round(r) - d) < 1e-8 && Number.isInteger(-bv.value)) {
    return `x₁ = ${fmtNum((-bv.value - Math.round(r)) / (2 * av.value))}，x₂ = ${fmtNum((-bv.value + Math.round(r)) / (2 * av.value))}`
  }
  const { s, m } = sqrtParts(d)
  const radical = s === 1 ? `√${m}` : `${s}√${m}`
  return `x = (${fmtNum(-bv.value)} ± ${radical})/${fmtNum(2 * av.value)}（保留根号）`
})
const sumRoots = computed(() => fmtNum(-bv.value / av.value))
const prodRoots = computed(() => fmtNum(cv.value / av.value))

const view = useEqualAxes({
  baseX: () => {
    const rs = roots.value
    if (rs.length) {
      const pad = Math.max(3, (rs[rs.length - 1] - rs[0]) * 0.8)
      return [rs[0] - pad, rs[rs.length - 1] + pad]
    }
    const vx = -bv.value / (2 * av.value)
    return [vx - 5, vx + 5]
  },
  baseY: () => [-6, 8],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH,
  minZoom: 0.3,
  maxZoom: 8
})
const fx = (x: number) => av.value * x * x + bv.value * x + cv.value
const curve = computed(() =>
  sampleCurve(fx, view.xMin.value, view.xMax.value, view.yMin.value, view.yMax.value, view.px, view.py, 220)
)
const scanX = computed(() => view.xMin.value + (view.xMax.value - view.xMin.value) * t.value)
const vx = computed(() => -bv.value / (2 * av.value))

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
function fitImage() {
  const rs = roots.value
  const cx = rs.length ? (rs[0] + rs[rs.length - 1]) / 2 : vx.value
  const half = rs.length ? Math.max(3, (rs[rs.length - 1] - rs[0]) / 2 + 2) : 5
  view.fit({ xMin: cx - half, xMax: cx + half, yMin: -5, yMax: 7 })
}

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

const formula = computed(() => {
  const eq = `${fmtNum(av.value)}x² ${bv.value >= 0 ? '+' : '−'} ${fmtNum(Math.abs(bv.value))}x ${cv.value >= 0 ? '+' : '−'} ${fmtNum(Math.abs(cv.value))} = 0`
  if (tab.value === 'vieta') return `${eq}；x₁ + x₂ = −b/a = ${sumRoots.value}，x₁·x₂ = c/a = ${prodRoots.value}`
  if (tab.value === 'formula') return `${eq}；Δ = b² − 4ac = ${fmtNum(delta.value)}，${rootText.value}`
  if (tab.value === 'complete') {
    const h = -bv.value / (2 * av.value)
    const k = cv.value - av.value * h * h
    return `${eq} 两边配方：(x − ${fmtNum(h)})² = ${fmtNum(-k / av.value)}，${rootText.value}`
  }
  if (tab.value === 'apply') return `若每轮增长率为 x，则 a(1 + x)² = b；本实验用方程 ${eq} 演示“列方程—解方程—检验取舍”`
  if (tab.value === 'factor') return `${eq}：把左边分解为两个一次因式，令每个因式为 0，得到 ${rootText.value}`
  return `${eq}：二次项系数 a = ${fmtNum(av.value)} ≠ 0，${rootText.value}`
})
const notes = computed(() => {
  if (tab.value === 'concept') return '一元二次方程必须同时满足：只含一个未知数、未知数最高次数是 2、整式方程，且二次项系数 a ≠ 0。'
  if (tab.value === 'complete') return '配方法关键是把二次项系数化为 1，再在两边加上一次项系数一半的平方，凑成完全平方式。'
  if (tab.value === 'formula') return '求根公式 x = (−b ± √(b² − 4ac))/(2a) 对任意一元二次方程都适用，使用前先化成一般式并判断 Δ。'
  if (tab.value === 'factor') return '因式分解法先把方程右边化为 0，再把左边分解成两个一次因式的积，依据“若 AB = 0，则 A = 0 或 B = 0”。'
  if (tab.value === 'vieta') return '若 x₁、x₂ 是方程 ax² + bx + c = 0（a ≠ 0）的两根，则 x₁ + x₂ = −b/a，x₁x₂ = c/a；使用前注意 a ≠ 0 且 Δ ≥ 0。'
  return '实际问题先审题找等量关系，设未知数列方程，解出后必须检验是否符合实际意义（如长度、增长率、人数等取值限制）。'
})
watch(tab, () => {
  stop()
  t.value = 0
  view.reset()
})
function resetAll() {
  resetLoop()
  a.value = 1
  b.value = -5
  c.value = 6
  view.reset()
}
</script>

<template>
  <div class="player jm5-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">调节系数观察判别式、根与抛物线交点</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg
      class="lab-svg"
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="一元二次方程动态演示"
      @wheel.prevent="view.onWheel"
      @pointerdown="view.onPanStart"
      @pointermove="(e) => { view.onPanMove(e); onMove(e) }"
      @pointerup="view.onPanEnd"
      @pointerleave="view.onPanEnd"
    >
      <rect x="8" y="8" :width="GRAPH_WIDTH - 16" :height="GRAPH_HEIGHT - 16" rx="14" class="lab-panel" />
      <rect :x="GRAPH_PLOT.left" :y="GRAPH_PLOT.top" :width="GRAPH_PLOT.right - GRAPH_PLOT.left" :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top" class="lab-plot" />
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
      <polyline v-for="(seg, i) in curve" :key="'qc' + i" :points="seg" fill="none" class="lab-curve" />
      <line v-if="view.xMin.value <= vx && vx <= view.xMax.value" :x1="view.px(vx)" :y1="GRAPH_PLOT.top" :x2="view.px(vx)" :y2="GRAPH_PLOT.bottom" class="lab-guide" stroke-dasharray="5 5" />
      <g v-for="(r, i) in roots" :key="'root' + i">
        <circle :cx="view.px(r)" :cy="view.py(0)" r="6" class="lab-point-green" />
        <text :x="view.px(r)" :y="view.py(0) + 22" text-anchor="middle" font-size="11" class="lab-green-text">x{{ i + 1 }} = {{ fmtNum(r) }}</text>
      </g>
      <circle v-if="playing && scanX >= view.xMin.value && scanX <= view.xMax.value && fx(scanX) >= view.yMin.value && fx(scanX) <= view.yMax.value" :cx="view.px(scanX)" :cy="view.py(fx(scanX))" r="6" class="lab-point" />
      <g v-if="hover">
        <line :x1="view.px(hover.x)" :y1="GRAPH_PLOT.top" :x2="view.px(hover.x)" :y2="GRAPH_PLOT.bottom" class="lab-guide" stroke-dasharray="2 6" />
        <circle v-if="hoverOnCurve" :cx="view.px(hover.x)" :cy="view.py(fx(hover.x))" r="5" class="lab-point-green" />
      </g>
      <rect x="72" y="34" width="212" height="60" rx="10" class="lab-area-amber" />
      <text x="178" y="55" text-anchor="middle" font-size="12" fill="var(--j5-amber)">Δ = b² − 4ac = {{ fmtNum(delta) }}</text>
      <text x="178" y="77" text-anchor="middle" font-size="11" class="lab-faint">{{ delta > 0 ? '两个不相等实数根' : delta === 0 ? '两个相等实数根' : '没有实数根' }}</text>
    </svg>
    <GraphZoomBar :zoom="view.zoom.value" @zoom-in="view.zoomIn" @zoom-out="view.zoomOut" @reset="view.reset" @fit="fitImage" />
    <div class="sliders">
      <label><span>二次项 a = {{ av }}</span><input v-model.number="a" type="range" min="-3" max="3" step="1" /></label>
      <label><span>一次项 b = {{ bv }}</span><input v-model.number="b" type="range" min="-8" max="8" step="1" /></label>
      <label><span>常数项 c = {{ cv }}</span><input v-model.number="c" type="range" min="-10" max="10" step="1" /></label>
    </div>
    <div class="readout">
      <span>a = {{ fmtNum(av) }} ≠ 0</span>
      <span>Δ = {{ fmtNum(delta) }}</span>
      <span>两根之和 x₁ + x₂ = {{ sumRoots }}</span>
      <span>两根之积 x₁·x₂ = {{ prodRoots }}</span>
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
