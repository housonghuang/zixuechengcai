<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { makeTicks, makePiTicks, fmt, fmtPi } from './graphTicks'

const amp = ref(2)
const omega = ref(1)
const phi = ref(0)

const BASE_X_MIN = -Math.PI * 2
const BASE_X_MAX = Math.PI * 2

const {
  zoom,
  dragging,
  xMin,
  xMax,
  yMin,
  yMax,
  px,
  py,
  zoomIn,
  zoomOut,
  reset,
  fit,
  onWheel,
  onPanStart,
  onPanMove,
  onPanEnd
} = useEqualAxes({
  baseX: () => [BASE_X_MIN, BASE_X_MAX],
  baseY: () => [-3.5, 3.5],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

function pathOf(fn: (x: number) => number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 480; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 480
    const y = fn(x)
    if (!Number.isFinite(y) || y < yMin.value || y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x).toFixed(1)} ${py(y).toFixed(1)} `
    pen = true
  }
  return d
}

const basePath = computed(() => pathOf((x) => Math.sin(x)))
const transformedPath = computed(() =>
  pathOf((x) => amp.value * Math.sin(omega.value * x + phi.value))
)

const axisScreenY = computed(() => Math.min(GRAPH_PLOT.bottom, Math.max(GRAPH_PLOT.top, py(0))))
const axisScreenX = computed(() => Math.min(GRAPH_PLOT.right, Math.max(GRAPH_PLOT.left, px(0))))

const xTicks = computed(() => makePiTicks(xMin.value, xMax.value, 2))
const yTicks = computed(() => makeTicks(yMin.value, yMax.value))

interface Pt {
  x: number
  y: number
  label: string
  tip: string
}

const points = computed<Pt[]>(() => {
  const out: Pt[] = []
  const w = omega.value || 1
  const A = amp.value
  const push = (x: number, y: number, label: string, tip: string) => {
    if (
      x >= xMin.value &&
      x <= xMax.value &&
      y >= yMin.value &&
      y <= yMax.value
    ) {
      out.push({ x, y, label, tip })
    }
  }

  const zeros: number[] = []
  const extrema: number[] = []
  for (let n = -30; n <= 30; n++) {
    const zx = (n * Math.PI - phi.value) / w
    if (zx >= xMin.value && zx <= xMax.value) zeros.push(zx)
    const ex = (Math.PI / 2 + n * Math.PI - phi.value) / w
    if (ex >= xMin.value && ex <= xMax.value) extrema.push(ex)
  }

  const pickBoth = (arr: number[], max: number) => {
    if (arr.length <= max) return arr
    const half = Math.floor(max / 2)
    return [...arr.slice(0, half), ...arr.slice(-half)]
  }

  pickBoth(zeros, 6).forEach((x) => {
    push(x, 0, `零点(${fmtPi(x)},0)`, `零点：(${fmtPi(x)}, 0)`)
  })
  if (Math.abs(A) > 1e-6) {
    pickBoth(extrema, 6).forEach((x) => {
      const y = A * Math.sin(w * x + phi.value)
      push(x, y, `极值(${fmtPi(x)},${fmt(y)})`, `极值点：(${fmtPi(x)}, ${fmt(y)})`)
    })
  }
  return out
})

interface VGuide {
  x: number
  label: string
  tip: string
}
interface HGuide {
  y: number
  label: string
  tip: string
}

const vGuides = computed<VGuide[]>(() => {
  const w = omega.value || 1
  const arr: VGuide[] = []
  for (let n = -30; n <= 30; n++) {
    const x = (Math.PI / 2 + n * Math.PI - phi.value) / w
    if (x >= xMin.value && x <= xMax.value) {
      arr.push({ x, label: `对称轴 x=${fmtPi(x)}`, tip: `对称轴：x = ${fmtPi(x)}` })
    }
  }
  if (arr.length <= 6) return arr
  const half = 3
  return [...arr.slice(0, half), ...arr.slice(-half)]
})

const hGuides = computed<HGuide[]>(() => {
  const A = Math.abs(amp.value)
  if (A < 1e-6) return []
  const arr: HGuide[] = []
  for (const y of [A, -A]) {
    if (y >= yMin.value && y <= yMax.value) {
      arr.push({ y, label: `y=${fmt(y)}`, tip: `振幅边界：y = ${fmt(y)}` })
    }
  }
  return arr
})

const formula = computed(
  () =>
    `y = ${amp.value} sin(${omega.value}x ${phi.value >= 0 ? '+' : '−'} ${fmtPi(Math.abs(phi.value))})`
)
const summary = computed(
  () =>
    `振幅 ${fmt(amp.value)}，周期 ${fmtPi((2 * Math.PI) / Math.abs(omega.value || 1))}，初相 ${fmtPi(phi.value)}`
)

function fitView() {
  const A = Math.abs(amp.value)
  fit({
    xMin: -2 * Math.PI,
    xMax: 2 * Math.PI,
    yMin: -A - 1,
    yMax: A + 1
  })
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">y = A sin(ωx + φ)</span>
      <span class="sub">虚线为 y = sin x；悬停关键点/线可看坐标与方程</span>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="三角函数变换"
      :class="{ dragging }"
      @wheel.prevent="onWheel"
      @pointerdown="onPanStart"
      @pointermove="onPanMove"
      @pointerup="onPanEnd"
      @pointercancel="onPanEnd"
    >
      <g stroke="#1e293b" stroke-width="1">
        <line v-for="t in xTicks" :key="'v' + t" :x1="px(t)" :y1="GRAPH_PLOT.top" :x2="px(t)" :y2="GRAPH_PLOT.bottom" />
        <line v-for="t in yTicks" :key="'h' + t" :x1="GRAPH_PLOT.left" :y1="py(t)" :x2="GRAPH_PLOT.right" :y2="py(t)" />
      </g>

      <line :x1="GRAPH_PLOT.left" :y1="axisScreenY" :x2="GRAPH_PLOT.right" :y2="axisScreenY" stroke="#64748b" stroke-width="1.5" />
      <line :x1="axisScreenX" :y1="GRAPH_PLOT.top" :x2="axisScreenX" :y2="GRAPH_PLOT.bottom" stroke="#64748b" stroke-width="1.5" />

      <g font-size="10" fill="#94a3b8">
        <text v-for="t in xTicks" :key="'xt' + t" :x="px(t)" :y="Math.min(GRAPH_PLOT.bottom - 2, axisScreenY + 14)" text-anchor="middle">{{ fmtPi(t) }}</text>
        <text v-for="t in yTicks" :key="'yt' + t" :x="axisScreenX - 6" :y="py(t) + 3" text-anchor="end">{{ fmt(t) }}</text>
      </g>

      <text :x="GRAPH_PLOT.right + 4" :y="axisScreenY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="axisScreenX + 5" :y="GRAPH_PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>

      <line
        v-for="g in hGuides"
        :key="'hg' + g.y"
        :x1="GRAPH_PLOT.left"
        :y1="py(g.y)"
        :x2="GRAPH_PLOT.right"
        :y2="py(g.y)"
        stroke="#fbbf24"
        stroke-width="1.4"
        stroke-dasharray="5 4"
      >
        <title>{{ g.tip }}</title>
      </line>
      <text v-for="g in hGuides" :key="'hgt' + g.y" :x="GRAPH_PLOT.right - 4" :y="py(g.y) - 4" font-size="10" fill="#fbbf24" text-anchor="end">{{ g.label }}</text>

      <line
        v-for="g in vGuides"
        :key="'vg' + g.x"
        :x1="px(g.x)"
        :y1="GRAPH_PLOT.top"
        :x2="px(g.x)"
        :y2="GRAPH_PLOT.bottom"
        stroke="#fbbf24"
        stroke-width="1.3"
        stroke-dasharray="5 4"
      >
        <title>{{ g.tip }}</title>
      </line>
      <text v-for="g in vGuides" :key="'vgt' + g.x" :x="px(g.x) + 4" :y="GRAPH_PLOT.top + 12" font-size="10" fill="#fbbf24">{{ g.label }}</text>

      <path :d="basePath" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4">
        <title>y = sin x（基准图像）</title>
      </path>
      <path :d="transformedPath" fill="none" stroke="#60a5fa" stroke-width="3">
        <title>{{ formula }}</title>
      </path>

      <g>
        <circle v-for="p in points" :key="'p' + p.x + p.label" :cx="px(p.x)" :cy="py(p.y)" r="4" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
          <title>{{ p.tip }}</title>
        </circle>
        <text v-for="p in points" :key="'pt' + p.x + p.label" :x="px(p.x) + 6" :y="py(p.y) - 6" font-size="10" fill="#fbbf24">{{ p.label }}</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="formula">{{ formula }}</div>
    <div class="summary">{{ summary }}</div>

    <div class="sliders">
      <label><span>A = {{ amp }}</span><input v-model.number="amp" type="range" min="-3" max="3" step="0.25" /></label>
      <label><span>ω = {{ omega }}</span><input v-model.number="omega" type="range" min="0.5" max="3" step="0.25" /></label>
      <label><span>φ = {{ fmtPi(phi) }}</span><input v-model.number="phi" type="range" min="-3.14" max="3.14" step="0.1" /></label>
    </div>

    <div class="note">
      A 决定振幅，ω 决定周期，φ 决定左右平移。零点、极值点、对称轴与振幅边界都会随视图更新。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; touch-action: pan-y; cursor: grab; user-select: none; }
svg.dragging { cursor: grabbing; }
.formula { margin-top: 10px; font-size: 12.5px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.summary { margin-top: 4px; font-size: 12.5px; color: #94a3b8; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
