<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { useLabLoop } from './useLabLoop'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { fmtNum, sampleCurve } from './plot'

type Tab = 'concept' | 'graph' | 'apply'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '反比例函数概念' },
  { value: 'graph', label: '图象与性质' },
  { value: 'apply', label: '实际应用' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '反比例函数实验室')

const k = ref(4)
const xProbe = ref(2)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(6000, (p) => { t.value = p })

const view = useEqualAxes({
  baseX: () => [-7, 7],
  baseY: () => [-6, 6],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH,
  minZoom: 0.3,
  maxZoom: 10
})
const kk = computed(() => (Number(k.value) === 0 ? 1 : Number(k.value)))
const fx = (x: number) => kk.value / x

const branches = computed(() =>
  sampleCurve(
    fx,
    view.xMin.value,
    view.xMax.value,
    view.yMin.value,
    view.yMax.value,
    view.px,
    view.py,
    260,
    (x) => Math.abs(x) < 0.02
  )
)
const probeX = computed(() => {
  if (playing.value) {
    // 只在同一支上往返扫描，避开 x = 0 的渐近线
    const sign = kk.value > 0 ? 1 : -1
    const lo = sign > 0 ? Math.max(0.35, view.xMin.value + 0.35) : view.xMin.value
    const hi = sign > 0 ? view.xMax.value : Math.min(-0.35, view.xMax.value - 0.35)
    return lo + (hi - lo) * t.value
  }
  const raw = Number(xProbe.value)
  return Math.abs(raw) < 0.15 ? (raw < 0 ? -0.5 : 0.5) : raw
})
const probeY = computed(() => fx(probeX.value))
const probeVisible = computed(
  () => probeX.value >= view.xMin.value && probeX.value <= view.xMax.value && probeY.value >= view.yMin.value && probeY.value <= view.yMax.value
)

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
  if (!hover.value || Math.abs(hover.value.x) < 0.05) return false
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
  const ak = Math.abs(kk.value)
  const r = Math.max(3, Math.sqrt(ak) * 2.2, Math.min(8, ak + 1))
  view.fit({ xMin: -r, xMax: r, yMin: -r * 0.8, yMax: r * 0.8 })
}

const branchNote = computed(() =>
  kk.value > 0 ? '两支分别位于第一、三象限，在每一个象限内 y 随 x 增大而减小' : '两支分别位于第二、四象限，在每一个象限内 y 随 x 增大而增大'
)
const formula = computed(() => {
  if (tab.value === 'apply') {
    const prod = fmtNum(Math.abs(kk.value))
    return `反比例函数模型 y = ${fmtNum(kk.value)}/x（xy = ${fmtNum(kk.value)}）；当 x = ${fmtNum(probeX.value)} 时，y = ${fmtNum(probeY.value)}，两变量乘积保持 ${prod}`
  }
  if (tab.value === 'graph') {
    const rectArea = Math.abs(probeX.value * probeY.value)
    return `y = ${fmtNum(kk.value)}/x：${branchNote.value}；图象上点 P(${fmtNum(probeX.value)}, ${fmtNum(probeY.value)}) 与坐标轴围成矩形面积 = |k| = ${fmtNum(rectArea)}`
  }
  return `形如 y = k/x（k ≠ 0）的函数叫反比例函数；这里 k = ${fmtNum(kk.value)}，也可写成 xy = ${fmtNum(kk.value)}，自变量 x ≠ 0`
})
const notes = computed(() => {
  if (tab.value === 'apply') return '实际问题中，面积一定时长与宽成反比例，路程一定时速度与时间成反比例；注意实际自变量 x > 0，图象通常只取第一象限的一支。'
  if (tab.value === 'graph') return '反比例函数图象是双曲线，关于原点成中心对称，也关于直线 y = x 与 y = −x 成轴对称；增减性必须强调“在每一个象限内”。'
  return '判断反比例函数要看能否化成 y = k/x（k ≠ 0）的形式；y = k/x 中 x 在分母上，x 与 y 的乘积是非零常数。'
})
watch(tab, () => {
  stop()
  t.value = 0
  view.reset()
})
function resetAll() {
  resetLoop()
  k.value = 4
  xProbe.value = 2
  view.reset()
}
</script>

<template>
  <div class="player jm5-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">等比例坐标 · 双曲线两支分别绘制 · 拖动/缩放/悬停</span>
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
      aria-label="反比例函数动态图象"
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
      <text :x="GRAPH_PLOT.right - 4" :y="view.py(0) - 6" font-size="11" class="lab-faint">x</text>
      <text :x="view.px(0) + 7" y="34" font-size="11" class="lab-faint">y</text>
      <polyline v-for="(seg, i) in branches" :key="'hb' + i" :points="seg" fill="none" class="lab-curve" />
      <g v-if="probeVisible">
        <line :x1="view.px(probeX)" :y1="view.py(0)" :x2="view.px(probeX)" :y2="view.py(probeY)" class="lab-guide" stroke-dasharray="4 4" />
        <line :x1="view.px(0)" :y1="view.py(probeY)" :x2="view.px(probeX)" :y2="view.py(probeY)" class="lab-guide" stroke-dasharray="4 4" />
        <rect
          v-if="tab !== 'concept'"
          :x="Math.min(view.px(0), view.px(probeX))"
          :y="Math.min(view.py(0), view.py(probeY))"
          :width="Math.abs(view.px(probeX) - view.px(0))"
          :height="Math.abs(view.py(probeY) - view.py(0))"
          class="lab-area-blue"
        />
        <circle :cx="view.px(probeX)" :cy="view.py(probeY)" r="6" class="lab-point" />
      </g>
      <g v-if="hover">
        <line :x1="view.px(hover.x)" :y1="GRAPH_PLOT.top" :x2="view.px(hover.x)" :y2="GRAPH_PLOT.bottom" class="lab-guide" stroke-dasharray="2 6" />
        <circle v-if="hoverOnCurve" :cx="view.px(hover.x)" :cy="view.py(fx(hover.x))" r="5" class="lab-point-green" />
      </g>
      <rect x="72" y="34" width="214" height="52" rx="10" class="lab-area-amber" />
      <text x="179" y="55" text-anchor="middle" font-size="12" fill="var(--j5-amber)">P ({{ fmtNum(probeX) }}, {{ fmtNum(probeY) }})</text>
      <text x="179" y="74" text-anchor="middle" font-size="11" class="lab-faint">xy = {{ fmtNum(kk) }}，矩形面积 |k| = {{ fmtNum(Math.abs(kk)) }}</text>
    </svg>
    <GraphZoomBar :zoom="view.zoom.value" @zoom-in="view.zoomIn" @zoom-out="view.zoomOut" @reset="view.reset" @fit="fitImage" />
    <div class="sliders">
      <label><span>比例系数 k = {{ kk }}</span><input v-model.number="k" type="range" min="-6" max="6" step="1" /></label>
      <label><span>追踪 x = {{ fmtNum(probeX) }}</span><input v-model.number="xProbe" type="range" :min="fmtNum(Math.max(-8, view.xMin.value), 1)" :max="fmtNum(Math.min(8, view.xMax.value), 1)" step="0.5" /></label>
    </div>
    <div class="readout">
      <span>k = {{ fmtNum(kk) }}</span>
      <span>象限：{{ kk > 0 ? '一、三' : '二、四' }}</span>
      <span>{{ kk > 0 ? '每个象限内 y 随 x 增大而减小' : '每个象限内 y 随 x 增大而增大' }}</span>
      <span>|k| = {{ fmtNum(Math.abs(kk)) }}</span>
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
