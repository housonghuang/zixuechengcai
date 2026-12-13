<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { fmtPi, makePiTicks, fmtHookValue, fmtQuadraticRoot } from './graphTicks'

type Mode = 'quadratic' | 'exponential' | 'log' | 'power' | 'hook' | 'sine' | 'cosine' | 'tangent'

const mode = ref<Mode>('quadratic')
const a = ref(1)
const b = ref(0)
const c = ref(0)
const base = ref(2)
const alpha = ref(2)
const amp = ref(1)
const omega = ref(1)
const phi = ref(0)
const k = ref(2)

const TABS: { id: Mode; label: string }[] = [
  { id: 'quadratic', label: '二次函数' },
  { id: 'exponential', label: '指数函数' },
  { id: 'log', label: '对数函数' },
  { id: 'power', label: '幂函数' },
  { id: 'hook', label: '对勾函数' },
  { id: 'sine', label: '正弦型' },
  { id: 'cosine', label: '余弦型' },
  { id: 'tangent', label: '正切型' }
]

const BASE_X_MIN = -6
const BASE_X_MAX = 6

function valueAt(x: number) {
  switch (mode.value) {
    case 'quadratic':
      return a.value * x * x + b.value * x + c.value
    case 'exponential':
      return Math.pow(base.value, x)
    case 'log':
      return x > 0 ? Math.log(x) / Math.log(base.value) : NaN
    case 'power':
      if (x === 0 && alpha.value < 0) return NaN
      if (x < 0 && !Number.isInteger(alpha.value)) return NaN
      return Math.pow(x, alpha.value)
    case 'sine':
      return amp.value * Math.sin(omega.value * x + phi.value)
    case 'cosine':
      return amp.value * Math.cos(omega.value * x + phi.value)
    case 'tangent':
      return Math.tan(omega.value * x + phi.value)
    case 'hook':
      return x === 0 ? NaN : x + k.value / x
  }
}

const baseSamples = computed(() => {
  const out: { x: number; y: number }[] = []
  for (let i = 0; i <= 480; i++) {
    const x = BASE_X_MIN + ((BASE_X_MAX - BASE_X_MIN) * i) / 480
    const y = valueAt(x)
    if (Number.isFinite(y)) out.push({ x, y })
  }
  return out
})

const baseYBounds = computed(() => {
  let min = -10
  let max = 10

  if (mode.value === 'quadratic') {
    if (a.value !== 0) {
      const vx = -b.value / (2 * a.value)
      const vy = a.value * vx * vx + b.value * vx + c.value
      min = Math.min(vy, 0) - 3
      max = Math.max(vy, 0) + 5
    } else {
      const ys = baseSamples.value.map((p) => p.y).filter((y) => Math.abs(y) < 1e4)
      min = Math.max(-20, Math.min(-2, ...ys))
      max = Math.min(20, Math.max(2, ...ys))
    }
  } else if (mode.value === 'exponential') {
    min = -1
    max = 7
  } else if (mode.value === 'log') {
    min = -4
    max = 4
  } else if (mode.value === 'power') {
    min = -4
    max = 6
  } else if (mode.value === 'sine' || mode.value === 'cosine') {
    const A = Math.abs(amp.value) || 1
    min = -A - 1.5
    max = A + 1.5
  } else if (mode.value === 'tangent') {
    min = -5
    max = 5
  } else if (mode.value === 'hook') {
    min = -5
    max = 5
  }

  if (max - min < 2) {
    min -= 1
    max += 1
  }
  const pad = (max - min) * 0.06
  return { min: min - pad, max: max + pad }
})

const baseXRange = computed<[number, number]>(() => {
  if (mode.value === 'log') return [-1, 7]
  if (mode.value === 'exponential') return [-4, 4]
  return [BASE_X_MIN, BASE_X_MAX]
})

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
  baseX: () => baseXRange.value,
  baseY: () => [baseYBounds.value.min, baseYBounds.value.max],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})

watch(mode, () => reset())

const samples = computed(() => {
  const out: { x: number; y: number }[] = []
  for (let i = 0; i <= 480; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 480
    const y = valueAt(x)
    if (Number.isFinite(y)) out.push({ x, y })
  }
  return out
})

const path = computed(() => {
  let d = ''
  let pen = false
  for (const p of samples.value) {
    if (p.y < yMin.value || p.y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(p.x).toFixed(1)} ${py(p.y).toFixed(1)} `
    pen = true
  }
  return d
})

const axisScreenY = computed(() =>
  Math.min(GRAPH_PLOT.bottom, Math.max(GRAPH_PLOT.top, py(0)))
)
const axisScreenX = computed(() =>
  Math.min(GRAPH_PLOT.right, Math.max(GRAPH_PLOT.left, px(0)))
)
const yLabelX = computed(() =>
  axisScreenX.value < GRAPH_PLOT.left + 42 ? axisScreenX.value + 6 : axisScreenX.value - 6
)
const yLabelAnchor = computed(() =>
  axisScreenX.value < GRAPH_PLOT.left + 42 ? 'start' : 'end'
)

function niceStep(span: number) {
  const raw = span / 8
  const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)))
  const n = raw / pow
  const mult = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10
  return mult * pow
}

function makeTicks(min: number, max: number) {
  const step = niceStep(max - min)
  const start = Math.ceil(min / step) * step
  const arr: number[] = []
  for (let v = start; v <= max + 1e-9 && arr.length < 24; v += step) {
    arr.push(+v.toFixed(8))
  }
  return arr
}

const isTrig = computed(
  () => mode.value === 'sine' || mode.value === 'cosine' || mode.value === 'tangent'
)
const xTicks = computed(() =>
  isTrig.value ? makePiTicks(xMin.value, xMax.value, 2) : makeTicks(xMin.value, xMax.value)
)
const yTicks = computed(() => makeTicks(yMin.value, yMax.value))

function fmt(v: number) {
  if (Math.abs(v) >= 100) return v.toFixed(0)
  return v.toFixed(2).replace(/\.?0+$/, '')
}

function fmtX(v: number) {
  if (mode.value === 'sine' || mode.value === 'cosine' || mode.value === 'tangent') {
    return fmtPi(v)
  }
  return fmt(v)
}

interface Pt {
  x: number
  y: number
  label: string
}

const points = computed<Pt[]>(() => {
  const out: Pt[] = []
  const push = (x: number, y: number, label: string) => {
    if (
      Number.isFinite(x) &&
      Number.isFinite(y) &&
      x >= xMin.value &&
      x <= xMax.value &&
      y >= yMin.value &&
      y <= yMax.value
    ) {
      out.push({ x, y, label })
    }
  }

  if (mode.value === 'quadratic') {
    if (a.value !== 0) {
      const vx = -b.value / (2 * a.value)
      const vy = a.value * vx * vx + b.value * vx + c.value
      push(vx, vy, `顶点(${fmt(vx)},${fmt(vy)})`)
    }
    const d = b.value * b.value - 4 * a.value * c.value
    if (d >= 0 && a.value !== 0) {
      const r1 = (-b.value - Math.sqrt(d)) / (2 * a.value)
      const r2 = (-b.value + Math.sqrt(d)) / (2 * a.value)
      push(r1, 0, `零点(${fmtQuadraticRoot(a.value, b.value, c.value, false) ?? fmt(r1)},0)`)
      if (Math.abs(r2 - r1) > 1e-9) {
        push(r2, 0, `零点(${fmtQuadraticRoot(a.value, b.value, c.value, true) ?? fmt(r2)},0)`)
      }
    }
    push(0, c.value, `(0,${fmt(c.value)})`)
  } else if (mode.value === 'exponential') {
    push(0, 1, '(0,1)')
  } else if (mode.value === 'log') {
    push(1, 0, '(1,0)')
  } else if (mode.value === 'power') {
    push(1, 1, '(1,1)')
    if (alpha.value > 0) push(0, 0, '(0,0)')
  } else if (mode.value === 'sine' || mode.value === 'cosine' || mode.value === 'tangent') {
    const w = omega.value || 1
    const pickBoth = (arr: number[], max: number) => {
      if (arr.length <= max) return arr
      const half = Math.floor(max / 2)
      return [...arr.slice(0, half), ...arr.slice(-half)]
    }

    if (mode.value === 'tangent') {
      const zeros: number[] = []
      for (let n = -30; n <= 30; n++) {
        const x = (n * Math.PI - phi.value) / w
        if (x >= xMin.value && x <= xMax.value) zeros.push(x)
      }
      pickBoth(zeros, 6).forEach((x, i) => push(x, 0, `零点/对称中心(${fmtX(x)},0)`))
    } else {
      const zeroOffset = mode.value === 'sine' ? 0 : Math.PI / 2
      const extremeOffset = mode.value === 'sine' ? Math.PI / 2 : 0
      const zeros: number[] = []
      const extrema: number[] = []
      for (let n = -30; n <= 30; n++) {
        const zx = (n * Math.PI + zeroOffset - phi.value) / w
        if (zx >= xMin.value && zx <= xMax.value) zeros.push(zx)
        const ex = (n * Math.PI + extremeOffset - phi.value) / w
        if (ex >= xMin.value && ex <= xMax.value) extrema.push(ex)
      }
      pickBoth(zeros, 6).forEach((x, i) =>
        push(x, 0, i === 0 ? `对称中心(${fmtX(x)},0)` : `零点(${fmtX(x)},0)`)
      )
      pickBoth(extrema, 6).forEach((x) => {
        const y = valueAt(x)
        push(x, y, `极值点(${fmtX(x)},${fmt(y)})`)
      })
    }
  } else if (mode.value === 'hook') {
    const s = Math.sqrt(Math.abs(k.value))
    if (k.value > 0) {
      push(s, 2 * s, `极小值(${fmtHookValue(k.value, 1, false)},${fmtHookValue(k.value, 2, false)})`)
      push(-s, -2 * s, `极大值(${fmtHookValue(k.value, 1, true)},${fmtHookValue(k.value, 2, true)})`)
    }
  }
  return out
})

interface VGuide {
  x: number
  label: string
}
interface HGuide {
  y: number
  label: string
}

const vGuides = computed<VGuide[]>(() => {
  const inX = (x: number) => x >= xMin.value && x <= xMax.value
  if (mode.value === 'quadratic' && a.value !== 0) {
    const x = -b.value / (2 * a.value)
    return inX(x) ? [{ x, label: `对称轴 x=${fmt(x)}` }] : []
  }
  if (mode.value === 'log') return inX(0) ? [{ x: 0, label: '渐近线 x=0' }] : []
  if (mode.value === 'power' && alpha.value < 0) return inX(0) ? [{ x: 0, label: '渐近线 x=0' }] : []
  if (mode.value === 'hook') return inX(0) ? [{ x: 0, label: '渐近线 x=0' }] : []
  if (mode.value === 'sine' || mode.value === 'cosine' || mode.value === 'tangent') {
    const w = omega.value || 1
    const offset = mode.value === 'cosine' ? 0 : Math.PI / 2
    const arr: VGuide[] = []
    for (let n = -30; n <= 30; n++) {
      const x = (n * Math.PI + offset - phi.value) / w
      if (inX(x)) {
        arr.push({
          x,
          label: mode.value === 'tangent' ? `渐近线 x=${fmtX(x)}` : `对称轴 x=${fmtX(x)}`
        })
      }
    }
    if (arr.length <= 6) return arr
    const half = 3
    return [...arr.slice(0, half), ...arr.slice(-half)]
  }
  return []
})

const hGuides = computed<HGuide[]>(() => {
  const inY = (y: number) => y >= yMin.value && y <= yMax.value
  if (mode.value === 'exponential') return inY(0) ? [{ y: 0, label: '渐近线 y=0' }] : []
  if (mode.value === 'power' && alpha.value < 0) return inY(0) ? [{ y: 0, label: '渐近线 y=0' }] : []
  return []
})

const oblique = computed(() => mode.value === 'hook')

const obliqueLine = computed(() => {
  if (!oblique.value) return null
  const x1 = Math.max(xMin.value, yMin.value)
  const x2 = Math.min(xMax.value, yMax.value)
  if (x2 <= x1) return null
  return { x1, y1: x1, x2, y2: x2 }
})

const formula = computed(() => {
  switch (mode.value) {
    case 'quadratic':
      return `y = ${a.value}x² ${b.value >= 0 ? '+' : '−'} ${Math.abs(b.value)}x ${c.value >= 0 ? '+' : '−'} ${Math.abs(c.value)}`
    case 'exponential':
      return `y = ${base.value}^x`
    case 'log':
      return `y = log_${base.value} x`
    case 'power':
      return `y = x^${alpha.value}`
    case 'sine':
      return `y = ${amp.value} sin(${omega.value}x ${phi.value >= 0 ? '+' : '−'} ${fmtPi(Math.abs(phi.value))})`
    case 'cosine':
      return `y = ${amp.value} cos(${omega.value}x ${phi.value >= 0 ? '+' : '−'} ${fmtPi(Math.abs(phi.value))})`
    case 'tangent':
      return `y = tan(${omega.value}x ${phi.value >= 0 ? '+' : '−'} ${fmtPi(Math.abs(phi.value))})`
    case 'hook':
      return `y = x + ${k.value}/x`
  }
})

const summary = computed(() => {
  switch (mode.value) {
    case 'quadratic':
      return `对称轴 x = ${fmt(-b.value / (2 * a.value || 1))}，${a.value > 0 ? '开口向上，有最小值' : '开口向下，有最大值'}`
    case 'exponential':
      return base.value > 1 ? '底数 > 1：在 R 上单调递增；渐近线 y=0' : '底数在 (0,1)：在 R 上单调递减；渐近线 y=0'
    case 'log':
      return `定义域 x > 0，${base.value > 1 ? '单调递增' : '单调递减'}；渐近线 x=0`
    case 'power':
      return alpha.value > 0 ? '在第一象限单调递增' : '在第一象限单调递减；渐近线 x=0、y=0'
    case 'sine':
      return `振幅 ${amp.value}，周期 ${fmtPi((2 * Math.PI) / Math.abs(omega.value || 1))}，初相 ${fmtPi(phi.value)}；零点为对称中心，极值点为对称轴`
    case 'cosine':
      return `振幅 ${amp.value}，周期 ${fmtPi((2 * Math.PI) / Math.abs(omega.value || 1))}，初相 ${fmtPi(phi.value)}；零点为对称中心，极值点为对称轴`
    case 'tangent':
      return `周期 ${fmtPi(Math.PI / Math.abs(omega.value || 1))}，初相 ${fmtPi(phi.value)}；渐近线 ωx+φ=π/2+kπ，零点为对称中心`
    case 'hook':
      return `k>0：x>0 时最小值 ${fmtHookValue(k.value, 2)}，渐近线 x=0、y=x`
  }
})

function preset(m: Mode) {
  mode.value = m
}

/** 把视图聚焦到当前函数最有信息量的区域。 */
function fitView() {
  switch (mode.value) {
    case 'quadratic': {
      const vx = a.value !== 0 ? -b.value / (2 * a.value) : 0
      const vy = a.value * vx * vx + b.value * vx + c.value
      fit({
        xMin: vx - 3.5,
        xMax: vx + 3.5,
        yMin: Math.min(vy, 0) - 2,
        yMax: Math.max(vy, 0) + 4
      })
      break
    }
    case 'exponential':
      fit({ xMin: -2.5, xMax: 2.5, yMin: -1, yMax: 5 })
      break
    case 'log':
      fit({ xMin: 0, xMax: 5, yMin: -2, yMax: 2 })
      break
    case 'power':
      fit({ xMin: -3, xMax: 3, yMin: -2, yMax: 5 })
      break
    case 'hook':
      fit({ xMin: -4, xMax: 4, yMin: -4, yMax: 4 })
      break
    case 'sine':
    case 'cosine': {
      const A = Math.abs(amp.value) || 1
      fit({ xMin: -2 * Math.PI, xMax: 2 * Math.PI, yMin: -A - 1, yMax: A + 1 })
      break
    }
    case 'tangent':
      fit({ xMin: -2 * Math.PI, xMax: 2 * Math.PI, yMin: -5, yMax: 5 })
      break
  }
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">函数图像浏览器</span>
      <span class="sub">横纵坐标等比例 · 拖动图像平移，滚轮缩放，或点“适应图像”</span>
    </div>

    <div class="tabs">
      <button
        v-for="t in TABS"
        :key="t.id"
        :class="{ on: mode === t.id }"
        @click="preset(t.id)"
      >
        {{ t.label }}
      </button>
    </div>

    <svg
      :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
      role="img"
      aria-label="函数图像"
      class="graph"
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
        <text v-for="t in xTicks" :key="'xt' + t" :x="px(t)" :y="Math.min(GRAPH_PLOT.bottom - 2, axisScreenY + 14)" text-anchor="middle">{{ fmtX(t) }}</text>
        <text v-for="t in yTicks" :key="'yt' + t" :x="yLabelX" :y="py(t) + 3" :text-anchor="yLabelAnchor">{{ fmt(t) }}</text>
      </g>

      <text :x="GRAPH_PLOT.right + 4" :y="axisScreenY + 4" font-size="11" fill="#94a3b8">x</text>
      <text :x="axisScreenX + 5" :y="GRAPH_PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>

      <g>
        <line
          v-for="g in vGuides"
          :key="'vg' + g.x"
          :x1="px(g.x)"
          :y1="GRAPH_PLOT.top"
          :x2="px(g.x)"
          :y2="GRAPH_PLOT.bottom"
          stroke="#fbbf24"
          stroke-width="1.4"
          stroke-dasharray="5 4"
        >
          <title>{{ g.label }}</title>
        </line>
        <text v-for="g in vGuides" :key="'vgt' + g.x" :x="px(g.x) + 4" :y="GRAPH_PLOT.top + 12" font-size="10" fill="#fbbf24">{{ g.label }}</text>
      </g>
      <g>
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
          <title>{{ g.label }}</title>
        </line>
        <text v-for="g in hGuides" :key="'hgt' + g.y" :x="GRAPH_PLOT.right - 4" :y="py(g.y) - 4" font-size="10" fill="#fbbf24" text-anchor="end">{{ g.label }}</text>
      </g>
      <line
        v-if="obliqueLine"
        :x1="px(obliqueLine.x1)"
        :y1="py(obliqueLine.y1)"
        :x2="px(obliqueLine.x2)"
        :y2="py(obliqueLine.y2)"
        stroke="#fbbf24"
        stroke-width="1.4"
        stroke-dasharray="5 4"
      >
        <title>渐近线：y = x</title>
      </line>
      <text v-if="obliqueLine" :x="px(obliqueLine.x2) - 4" :y="py(obliqueLine.y2) - 4" font-size="10" fill="#fbbf24" text-anchor="end">y=x</text>

      <path :d="path" fill="none" stroke="#60a5fa" stroke-width="3">
        <title>{{ formula }}</title>
      </path>

      <g>
        <circle v-for="p in points" :key="'p' + p.x + p.label" :cx="px(p.x)" :cy="py(p.y)" r="4" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
          <title>点：{{ p.label }}</title>
        </circle>
        <text v-for="p in points" :key="'pt' + p.x + p.label" :x="px(p.x) + 6" :y="py(p.y) - 6" font-size="10" fill="#fbbf24">{{ p.label }}</text>
      </g>
    </svg>

    <GraphZoomBar :zoom="zoom" @zoom-in="zoomIn" @zoom-out="zoomOut" @reset="reset" @fit="fitView" />

    <div class="formula">{{ formula }}</div>
    <div class="summary">{{ summary }}</div>

    <div class="sliders">
      <template v-if="mode === 'quadratic'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-2" max="2" step="0.1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-5" max="5" step="0.5" /></label>
        <label><span>c = {{ c }}</span><input v-model.number="c" type="range" min="-5" max="5" step="0.5" /></label>
      </template>
      <template v-else-if="mode === 'exponential' || mode === 'log'">
        <label><span>底数 = {{ base }}</span><input v-model.number="base" type="range" min="1.2" max="4" step="0.1" /></label>
      </template>
      <template v-else-if="mode === 'power'">
        <label><span>α = {{ alpha }}</span><input v-model.number="alpha" type="range" min="-2" max="3" step="0.5" /></label>
      </template>
      <template v-else-if="mode === 'hook'">
        <label><span>k = {{ k }}</span><input v-model.number="k" type="range" min="1" max="6" step="0.5" /></label>
      </template>
      <template v-else-if="mode === 'sine' || mode === 'cosine'">
        <label><span>A = {{ amp }}</span><input v-model.number="amp" type="range" min="-3" max="3" step="0.25" /></label>
        <label><span>ω = {{ omega }}</span><input v-model.number="omega" type="range" min="0.5" max="3" step="0.25" /></label>
        <label><span>φ = {{ fmtPi(phi) }}</span><input v-model.number="phi" type="range" min="-3.14" max="3.14" step="0.1" /></label>
      </template>
      <template v-else>
        <label><span>ω = {{ omega }}</span><input v-model.number="omega" type="range" min="0.5" max="3" step="0.25" /></label>
        <label><span>φ = {{ fmtPi(phi) }}</span><input v-model.number="phi" type="range" min="-3.14" max="3.14" step="0.1" /></label>
      </template>
    </div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  touch-action: pan-y;
  cursor: grab; user-select: none;
}
svg.dragging {
  cursor: grabbing;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #fbbf24;
}
.summary {
  margin-top: 4px;
  font-size: 12.5px;
  color: #94a3b8;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
</style>
