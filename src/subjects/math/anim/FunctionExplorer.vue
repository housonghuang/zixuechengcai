<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import {
  fmtPi,
  makePiTicks,
  fmtHookValue,
  fmtQuadraticRoot,
  monotonicIntervals,
  monotonicBands,
  trigPeriod,
  trigZeroExpr,
  trigCenterExpr,
  trigAxisExpr,
  trigAsymptoteExpr,
  type FunctionMode,
  type TrigKind
} from './graphTicks'

type Mode = FunctionMode

const TABS: { id: Mode; label: string }[] = [
  { id: 'quadratic', label: '二次函数' },
  { id: 'exponential', label: '指数函数' },
  { id: 'log', label: '对数函数' },
  { id: 'power', label: '幂函数' },
  { id: 'hook', label: '对勾函数' },
  { id: 'sine', label: '正弦型' },
  { id: 'cosine', label: '余弦型' },
  { id: 'tangent', label: '正切型' },
  { id: 'asin', label: 'y=Asin(ωx+φ)' }
]

type FeatureId =
  | 'vertex'
  | 'zeros'
  | 'axes'
  | 'monotonic'
  | 'period'
  | 'centers'
  | 'extrema'
  | 'asymptotes'
  | 'bounds'
  | 'key'
  | 'intercept'

interface FeatureOption {
  id: FeatureId
  label: string
}

const TRIG_FEATURES: FeatureOption[] = [
  { id: 'zeros', label: '零点' },
  { id: 'centers', label: '对称中心' },
  { id: 'axes', label: '对称轴' },
  { id: 'extrema', label: '极值点' },
  { id: 'period', label: '周期' },
  { id: 'monotonic', label: '单调区间' }
]

const FEATURES: Record<Mode, FeatureOption[]> = {
  quadratic: [
    { id: 'vertex', label: '顶点' },
    { id: 'zeros', label: '零点' },
    { id: 'axes', label: '对称轴' },
    { id: 'monotonic', label: '单调区间' },
    { id: 'intercept', label: 'y 轴交点' }
  ],
  exponential: [
    { id: 'key', label: '定点' },
    { id: 'asymptotes', label: '渐近线' },
    { id: 'monotonic', label: '单调区间' }
  ],
  log: [
    { id: 'key', label: '定点' },
    { id: 'asymptotes', label: '渐近线' },
    { id: 'monotonic', label: '单调区间' }
  ],
  power: [
    { id: 'key', label: '定点' },
    { id: 'asymptotes', label: '渐近线' },
    { id: 'monotonic', label: '单调区间' }
  ],
  hook: [
    { id: 'extrema', label: '极值点' },
    { id: 'centers', label: '对称中心' },
    { id: 'asymptotes', label: '渐近线' },
    { id: 'monotonic', label: '单调区间' }
  ],
  sine: TRIG_FEATURES,
  cosine: TRIG_FEATURES,
  tangent: [
    { id: 'zeros', label: '零点' },
    { id: 'centers', label: '对称中心' },
    { id: 'asymptotes', label: '渐近线' },
    { id: 'period', label: '周期' },
    { id: 'monotonic', label: '单调区间' }
  ],
  asin: [{ id: 'bounds', label: '振幅边界' }, ...TRIG_FEATURES]
}

const props = defineProps<{ initialMode?: Mode }>()

const mode = ref<Mode>(props.initialMode ?? 'quadratic')
const a = ref(1)
const b = ref(0)
const c = ref(0)
const base = ref(2)
const alpha = ref(2)
const amp = ref(props.initialMode === 'asin' ? 2 : 1)
const omega = ref(1)
const phi = ref(0)
const k = ref(2)

const active = ref<Partial<Record<FeatureId, boolean>>>({})

function isActive(id: FeatureId) {
  return Boolean(active.value[id])
}

function toggleFeature(id: FeatureId) {
  active.value = { ...active.value, [id]: !active.value[id] }
}

const featureOptions = computed(() => FEATURES[mode.value])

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
    case 'asin':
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
  } else if (mode.value === 'sine' || mode.value === 'cosine' || mode.value === 'asin') {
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
  if (mode.value === 'asin') return [-2 * Math.PI, 2 * Math.PI]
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

watch(mode, () => {
  active.value = {}
  reset()
})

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

/** y = Asin(ωx+φ) 模式下的基准曲线 y = sin x（虚线对照）。 */
const baseSinPath = computed(() => {
  let d = ''
  let pen = false
  for (let i = 0; i <= 480; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 480
    const y = Math.sin(x)
    if (y < yMin.value || y > yMax.value) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x).toFixed(1)} ${py(y).toFixed(1)} `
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
  () =>
    mode.value === 'sine' ||
    mode.value === 'cosine' ||
    mode.value === 'tangent' ||
    mode.value === 'asin'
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
  if (
    mode.value === 'sine' ||
    mode.value === 'cosine' ||
    mode.value === 'tangent' ||
    mode.value === 'asin'
  ) {
    return fmtPi(v)
  }
  return fmt(v)
}

function pickBoth<T>(arr: T[], max: number): T[] {
  if (arr.length <= max) return arr
  const half = Math.floor(max / 2)
  return [...arr.slice(0, half), ...arr.slice(-half)]
}

interface Pt {
  x: number
  y: number
  label: string
}

const points = computed<Pt[]>(() => {
  const raw: { x: number; y: number; name: string; coord?: string }[] = []
  const inView = (x: number, y: number) =>
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    x >= xMin.value &&
    x <= xMax.value &&
    y >= yMin.value &&
    y <= yMax.value
  const addPoint = (
    feature: FeatureId,
    x: number,
    y: number,
    name: string,
    coord?: string
  ) => {
    if (!isActive(feature) || !inView(x, y)) return
    raw.push({ x, y, name, coord })
  }

  const m = mode.value
  if (m === 'quadratic') {
    if (a.value !== 0) {
      const vx = -b.value / (2 * a.value)
      const vy = a.value * vx * vx + b.value * vx + c.value
      addPoint('vertex', vx, vy, '顶点')
    }
    if (isActive('zeros')) {
      if (a.value !== 0) {
        const d = b.value * b.value - 4 * a.value * c.value
        if (d >= 0) {
          const r1 = (-b.value - Math.sqrt(d)) / (2 * a.value)
          const r2 = (-b.value + Math.sqrt(d)) / (2 * a.value)
          addPoint(
            'zeros',
            r1,
            0,
            '零点',
            `(${fmtQuadraticRoot(a.value, b.value, c.value, false) ?? fmt(r1)},0)`
          )
          if (Math.abs(r2 - r1) > 1e-9) {
            addPoint(
              'zeros',
              r2,
              0,
              '零点',
              `(${fmtQuadraticRoot(a.value, b.value, c.value, true) ?? fmt(r2)},0)`
            )
          }
        }
      } else if (b.value !== 0) {
        addPoint('zeros', -c.value / b.value, 0, '零点')
      }
    }
    addPoint('intercept', 0, c.value, 'y 轴交点', `(0,${fmt(c.value)})`)
  } else if (m === 'exponential') {
    addPoint('key', 0, 1, '定点', '(0,1)')
  } else if (m === 'log') {
    addPoint('key', 1, 0, '定点', '(1,0)')
  } else if (m === 'power') {
    addPoint('key', 1, 1, '定点', '(1,1)')
    if (alpha.value > 0) addPoint('key', 0, 0, '定点', '(0,0)')
  } else if (m === 'hook') {
    if (k.value > 0) {
      const s = Math.sqrt(Math.abs(k.value))
      addPoint(
        'extrema',
        s,
        2 * s,
        '极小值点',
        `(${fmtHookValue(k.value, 1, false)},${fmtHookValue(k.value, 2, false)})`
      )
      addPoint(
        'extrema',
        -s,
        -2 * s,
        '极大值点',
        `(${fmtHookValue(k.value, 1, true)},${fmtHookValue(k.value, 2, true)})`
      )
    }
    addPoint('centers', 0, 0, '对称中心', '(0,0)')
  } else {
    const w = omega.value || 1
    const wantZero = isActive('zeros')
    const wantCenter = isActive('centers')
    const constantZero = m !== 'tangent' && amp.value === 0
    if ((wantZero || wantCenter) && !constantZero) {
      if (m === 'tangent') {
        if (wantZero) {
          const zeros: number[] = []
          for (let n = -60; n <= 60; n++) {
            const x = (n * Math.PI - phi.value) / w
            if (x >= xMin.value && x <= xMax.value) zeros.push(x)
          }
          for (const x of pickBoth(zeros, 6)) {
            addPoint('zeros', x, 0, '零点')
          }
        }
        if (wantCenter) {
          // 正切对称中心满足 ωx+φ=kπ/2：除零点外，每个渐近线位置也是对称中心
          const centers: number[] = []
          for (let n = -60; n <= 60; n++) {
            const x = ((n * Math.PI) / 2 - phi.value) / w
            if (x >= xMin.value && x <= xMax.value) centers.push(x)
          }
          for (const x of pickBoth(centers, 10)) {
            addPoint('centers', x, 0, '对称中心')
          }
        }
      } else {
        const zeroOffset = m === 'cosine' ? Math.PI / 2 : 0
        const zeros: number[] = []
        for (let n = -30; n <= 30; n++) {
          const x = (n * Math.PI + zeroOffset - phi.value) / w
          if (x >= xMin.value && x <= xMax.value) zeros.push(x)
        }
        for (const x of pickBoth(zeros, 6)) {
          addPoint('zeros', x, 0, '零点')
          addPoint('centers', x, 0, '对称中心')
        }
      }
    }
    if (m !== 'tangent' && isActive('extrema') && amp.value !== 0) {
      const extOffset = m === 'sine' || m === 'asin' ? Math.PI / 2 : 0
      const extrema: number[] = []
      for (let n = -30; n <= 30; n++) {
        const x = (n * Math.PI + extOffset - phi.value) / w
        if (x >= xMin.value && x <= xMax.value) extrema.push(x)
      }
      for (const x of pickBoth(extrema, 6)) {
        addPoint('extrema', x, valueAt(x), '极值点')
      }
    }
  }

  const merged = new Map<
    string,
    { x: number; y: number; names: string[]; coord: string }
  >()
  for (const p of raw) {
    const key = `${p.x.toFixed(6)}|${p.y.toFixed(6)}`
    const coord = p.coord ?? `(${fmtX(p.x)},${fmt(p.y)})`
    const hit = merged.get(key)
    if (hit) {
      if (!hit.names.includes(p.name)) hit.names.push(p.name)
      if (p.coord) hit.coord = p.coord
    } else {
      merged.set(key, { x: p.x, y: p.y, names: [p.name], coord })
    }
  }
  return [...merged.values()].map((p) => ({
    x: p.x,
    y: p.y,
    label: `${p.names.join('/')}${p.coord}`
  }))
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
  if (mode.value === 'quadratic') {
    if (!isActive('axes') || a.value === 0) return []
    const x = -b.value / (2 * a.value)
    return inX(x) ? [{ x, label: `对称轴 x=${fmt(x)}` }] : []
  }
  if (mode.value === 'log') {
    return isActive('asymptotes') && inX(0) ? [{ x: 0, label: '渐近线 x=0' }] : []
  }
  if (mode.value === 'power') {
    return isActive('asymptotes') && alpha.value < 0 && inX(0)
      ? [{ x: 0, label: '渐近线 x=0' }]
      : []
  }
  if (mode.value === 'hook') {
    return isActive('asymptotes') && inX(0) ? [{ x: 0, label: '渐近线 x=0' }] : []
  }
  if (mode.value === 'sine' || mode.value === 'cosine' || mode.value === 'asin') {
    if (!isActive('axes')) return []
    const w = omega.value || 1
    const offset = mode.value === 'sine' || mode.value === 'asin' ? Math.PI / 2 : 0
    const arr: VGuide[] = []
    for (let n = -30; n <= 30; n++) {
      const x = (n * Math.PI + offset - phi.value) / w
      if (inX(x)) arr.push({ x, label: `对称轴 x=${fmtX(x)}` })
    }
    return pickBoth(arr, 6)
  }
  if (mode.value === 'tangent') {
    if (!isActive('asymptotes')) return []
    const w = omega.value || 1
    const arr: VGuide[] = []
    for (let n = -30; n <= 30; n++) {
      const x = (n * Math.PI + Math.PI / 2 - phi.value) / w
      if (inX(x)) arr.push({ x, label: `渐近线 x=${fmtX(x)}` })
    }
    return pickBoth(arr, 6)
  }
  return []
})

const hGuides = computed<HGuide[]>(() => {
  const inY = (y: number) => y >= yMin.value && y <= yMax.value
  if (mode.value === 'asin') {
    if (!isActive('bounds')) return []
    const A = Math.abs(amp.value)
    if (A < 1e-6) return []
    const rows: HGuide[] = []
    for (const y of [A, -A]) {
      if (inY(y)) rows.push({ y, label: `y=${fmt(y)}` })
    }
    return rows
  }
  if (!isActive('asymptotes')) return []
  if (mode.value === 'exponential') return inY(0) ? [{ y: 0, label: '渐近线 y=0' }] : []
  if (mode.value === 'power' && alpha.value < 0) {
    return inY(0) ? [{ y: 0, label: '渐近线 y=0' }] : []
  }
  return []
})

const oblique = computed(() => mode.value === 'hook' && isActive('asymptotes'))

const obliqueLine = computed(() => {
  if (!oblique.value) return null
  const x1 = Math.max(xMin.value, yMin.value)
  const x2 = Math.min(xMax.value, yMax.value)
  if (x2 <= x1) return null
  return { x1, y1: x1, x2, y2: x2 }
})

const mono = computed(() =>
  monotonicIntervals({
    mode: mode.value,
    a: a.value,
    b: b.value,
    base: base.value,
    alpha: alpha.value,
    k: k.value,
    amp: amp.value,
    omega: omega.value,
    phi: phi.value
  })
)

const monoBands = computed(() => {
  if (!isActive('monotonic')) return []
  return monotonicBands(
    {
      mode: mode.value,
      a: a.value,
      b: b.value,
      base: base.value,
      alpha: alpha.value,
      k: k.value,
      amp: amp.value,
      omega: omega.value,
      phi: phi.value
    },
    xMin.value,
    xMax.value
  )
})

const periodMark = computed(() => {
  if (!isActive('period')) return null
  const m = mode.value
  if (m !== 'sine' && m !== 'cosine' && m !== 'tangent' && m !== 'asin') return null
  if (m !== 'tangent' && amp.value === 0) return null
  const kind: TrigKind = m === 'tangent' ? 'tangent' : m === 'cosine' ? 'cosine' : 'sine'
  const T = (kind === 'tangent' ? Math.PI : 2 * Math.PI) / (omega.value || 1)
  if (T > xMax.value - xMin.value + 1e-9) return null
  const center = (xMin.value + xMax.value) / 2
  return {
    x0: center - T / 2,
    x1: center + T / 2,
    y: GRAPH_PLOT.bottom - 18,
    label: `T = ${trigPeriod(kind, omega.value)}`
  }
})

function monoLines(periodic: boolean) {
  const suffix = periodic ? '（k∈Z）' : ''
  const out: string[] = []
  if (mono.value.up.length) out.push(`增区间：${mono.value.up.join(' ∪ ')}${suffix}`)
  if (mono.value.down.length) out.push(`减区间：${mono.value.down.join(' ∪ ')}${suffix}`)
  if (!out.length) out.push('常函数，无单调区间')
  return out
}

interface PropRow {
  label: string
  lines: string[]
}

const propRows = computed<PropRow[]>(() => {
  const rows: PropRow[] = []
  const addRow = (label: string, lines: string[]) => rows.push({ label, lines })
  const m = mode.value

  if (m === 'quadratic') {
    if (isActive('vertex')) {
      if (a.value !== 0) {
        const vx = -b.value / (2 * a.value)
        const vy = a.value * vx * vx + b.value * vx + c.value
        addRow('顶点', [`(${fmt(vx)}, ${fmt(vy)})`])
      } else {
        addRow('顶点', ['a = 0 时不是二次函数，无顶点'])
      }
    }
    if (isActive('zeros')) {
      if (a.value !== 0) {
        const d = b.value * b.value - 4 * a.value * c.value
        if (d < 0) {
          addRow('零点', [`无实零点（Δ = ${fmt(d)} < 0）`])
        } else {
          const r1 =
            fmtQuadraticRoot(a.value, b.value, c.value, false) ??
            fmt((-b.value - Math.sqrt(d)) / (2 * a.value))
          const r2 =
            fmtQuadraticRoot(a.value, b.value, c.value, true) ??
            fmt((-b.value + Math.sqrt(d)) / (2 * a.value))
          addRow('零点', r1 === r2 ? [`x = ${r1}`] : [`x₁ = ${r1}`, `x₂ = ${r2}`])
        }
      } else if (b.value !== 0) {
        addRow('零点', [`x = ${fmt(-c.value / b.value)}`])
      } else if (c.value === 0) {
        addRow('零点', ['恒为 0，定义域内每个 x 都是零点'])
      } else {
        addRow('零点', ['无零点'])
      }
    }
    if (isActive('axes')) {
      addRow(
        '对称轴',
        a.value !== 0
          ? [`x = ${fmt(-b.value / (2 * a.value))}`]
          : ['a = 0 时不是二次函数，无对称轴']
      )
    }
    if (isActive('monotonic')) addRow('单调区间', monoLines(false))
    if (isActive('intercept')) addRow('y 轴交点', [`(0, ${fmt(c.value)})`])
  } else if (m === 'exponential') {
    if (isActive('key')) addRow('定点', ['(0, 1)'])
    if (isActive('asymptotes')) addRow('渐近线', ['y = 0'])
    if (isActive('monotonic')) addRow('单调区间', monoLines(false))
  } else if (m === 'log') {
    if (isActive('key')) addRow('定点', ['(1, 0)'])
    if (isActive('asymptotes')) addRow('渐近线', ['x = 0'])
    if (isActive('monotonic')) addRow('单调区间', monoLines(false))
  } else if (m === 'power') {
    if (isActive('key')) {
      addRow('定点', alpha.value > 0 ? ['(1, 1)', '(0, 0)'] : ['(1, 1)'])
    }
    if (isActive('asymptotes')) {
      addRow('渐近线', alpha.value < 0 ? ['x = 0、y = 0'] : ['无渐近线'])
    }
    if (isActive('monotonic')) addRow('单调区间', monoLines(false))
  } else if (m === 'hook') {
    if (isActive('extrema')) {
      if (k.value > 0) {
        addRow('极值点', [
          `极小值点 (${fmtHookValue(k.value, 1, false)}, ${fmtHookValue(k.value, 2, false)})`,
          `极大值点 (${fmtHookValue(k.value, 1, true)}, ${fmtHookValue(k.value, 2, true)})`
        ])
      } else {
        addRow('极值点', ['k ≤ 0 时无局部极值'])
      }
    }
    if (isActive('centers')) addRow('对称中心', ['(0, 0)'])
    if (isActive('asymptotes')) addRow('渐近线', ['x = 0、y = x'])
    if (isActive('monotonic')) addRow('单调区间', monoLines(false))
  } else if (m === 'sine' || m === 'cosine' || m === 'asin') {
    const kind: 'sine' | 'cosine' = m === 'cosine' ? 'cosine' : 'sine'
    const constFn = amp.value === 0
    if (isActive('bounds')) {
      const A = fmt(Math.abs(amp.value))
      addRow('振幅边界', [
        constFn ? 'A = 0 时图像为 x 轴，无振幅边界' : `y = ${A}、y = −${A}`
      ])
    }
    if (isActive('zeros')) {
      addRow('零点', [
        constFn
          ? 'A = 0 时为常函数 y = 0，每个 x 都是零点'
          : `x = ${trigZeroExpr(kind, omega.value, phi.value)}（k∈Z）`
      ])
    }
    if (isActive('centers')) {
      addRow('对称中心', [
        constFn
          ? '图像为 x 轴，无孤立的对称中心'
          : `(${trigCenterExpr(kind, omega.value, phi.value)}, 0)（k∈Z）`
      ])
    }
    if (isActive('axes')) {
      addRow('对称轴', [
        constFn
          ? '常函数图像为 x 轴，无竖直对称轴'
          : `x = ${trigAxisExpr(kind, omega.value, phi.value)}（k∈Z）`
      ])
    }
    if (isActive('extrema')) {
      const A = fmt(Math.abs(amp.value))
      addRow('极值点', [
        constFn ? '常函数，无极大/极小值点' : `x 同对称轴，最大值 ${A}、最小值 −${A}`
      ])
    }
    if (isActive('period')) {
      addRow('周期', [constFn ? '常函数，无最小正周期' : `T = ${trigPeriod(kind, omega.value)}`])
    }
    if (isActive('monotonic')) addRow('单调区间', monoLines(!constFn))
  } else if (m === 'tangent') {
    if (isActive('zeros')) {
      addRow('零点', [`x = ${trigZeroExpr('tangent', omega.value, phi.value)}（k∈Z）`])
    }
    if (isActive('centers')) {
      addRow('对称中心', [
        `(${trigCenterExpr('tangent', omega.value, phi.value)}, 0)（k∈Z）`
      ])
    }
    if (isActive('asymptotes')) {
      addRow('渐近线', [
        `x = ${trigAsymptoteExpr(omega.value, phi.value)}（k∈Z）`
      ])
    }
    if (isActive('period')) addRow('周期', [`T = ${trigPeriod('tangent', omega.value)}`])
    if (isActive('monotonic')) addRow('单调区间', monoLines(true))
  }

  return rows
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
    case 'asin':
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
      if (a.value === 0) {
        return b.value === 0 ? 'a = 0、b = 0 时为常函数 y = c' : 'a = 0 时退化为一次函数'
      }
      return a.value > 0 ? '二次函数，开口向上' : '二次函数，开口向下'
    case 'exponential':
      return base.value > 1
        ? '底数 > 1（增长型）'
        : base.value > 0 && base.value < 1
          ? '底数在 (0, 1)（衰减型）'
          : '底数为 1，退化为常函数 y = 1'
    case 'log':
      return '定义域 x > 0'
    case 'power':
      return '幂函数（第一象限有图像）'
    case 'sine':
    case 'cosine':
      return amp.value === 0
        ? 'A = 0 时为常函数 y = 0'
        : `振幅 ${amp.value}，初相 ${fmtPi(phi.value)}`
    case 'asin':
      return amp.value === 0
        ? 'A = 0 时为常函数 y = 0'
        : `振幅 ${fmt(Math.abs(amp.value))}，周期 ${trigPeriod('sine', omega.value)}，初相 ${fmtPi(phi.value)}`
    case 'tangent':
      return `初相 ${fmtPi(phi.value)}`
    case 'hook':
      return k.value > 0
        ? 'k > 0：图像位于第一、三象限'
        : k.value < 0
          ? 'k < 0：图像位于第二、四象限'
          : 'k = 0：x ≠ 0 时 y = x'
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
    case 'cosine':
    case 'asin': {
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
      <span v-if="mode === 'asin'" class="sub">虚线：y = sin x（基准图像），蓝色：y = A sin(ωx+φ)</span>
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

    <div class="features">
      <span class="features-label">显示性质</span>
      <button
        v-for="f in featureOptions"
        :key="f.id"
        type="button"
        :class="{ on: isActive(f.id) }"
        :aria-pressed="isActive(f.id)"
        @click="toggleFeature(f.id)"
      >
        {{ f.label }}
      </button>
      <span class="features-tip">默认隐藏，点击显示</span>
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
      <g v-if="monoBands.length" pointer-events="none">
        <rect
          v-for="(band, i) in monoBands"
          :key="'mb' + i"
          :x="px(band.x0)"
          :y="GRAPH_PLOT.top"
          :width="Math.max(0, px(band.x1) - px(band.x0))"
          :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top"
          class="mono-band"
          :class="band.dir"
        />
      </g>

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

      <g v-if="periodMark" class="period-mark" pointer-events="none">
        <line :x1="px(periodMark.x0)" :y1="periodMark.y" :x2="px(periodMark.x1)" :y2="periodMark.y" />
        <line :x1="px(periodMark.x0)" :y1="periodMark.y - 4" :x2="px(periodMark.x0)" :y2="periodMark.y + 4" />
        <line :x1="px(periodMark.x1)" :y1="periodMark.y - 4" :x2="px(periodMark.x1)" :y2="periodMark.y + 4" />
        <text :x="(px(periodMark.x0) + px(periodMark.x1)) / 2" :y="periodMark.y - 6" text-anchor="middle">{{ periodMark.label }}</text>
      </g>

      <path v-if="mode === 'asin'" :d="baseSinPath" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4">
        <title>y = sin x（基准图像）</title>
      </path>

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

    <div v-if="propRows.length" class="props">
      <div v-for="row in propRows" :key="row.label" class="prop-row">
        <span class="prop-label">{{ row.label }}</span>
        <div class="prop-values">
          <span v-for="(line, i) in row.lines" :key="i" class="prop-value">{{ line }}</span>
        </div>
      </div>
    </div>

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
      <template v-else-if="mode === 'sine' || mode === 'cosine' || mode === 'asin'">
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
.features {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin: 2px 0 10px;
}
.features-label {
  font-size: 12px;
  color: #94a3b8;
}
.features button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 4px 11px;
  font-size: 12px;
  cursor: pointer;
}
.features button:hover {
  border-color: #f59e0b;
  color: #fde68a;
}
.features button.on {
  background: #422006;
  border-color: #f59e0b;
  color: #fde68a;
  font-weight: 700;
}
.features-tip {
  font-size: 11px;
  color: #64748b;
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
.mono-band.up {
  fill: rgba(34, 197, 94, 0.13);
}
.mono-band.down {
  fill: rgba(251, 146, 60, 0.13);
}
.period-mark line {
  stroke: #c084fc;
  stroke-width: 1.6;
}
.period-mark text {
  fill: #d8b4fe;
  font-size: 10px;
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
.props {
  margin-top: 10px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 12px;
  display: grid;
  gap: 6px;
}
.prop-row {
  display: flex;
  gap: 10px;
  align-items: baseline;
  font-size: 12.5px;
}
.prop-label {
  flex: 0 0 68px;
  color: #93c5fd;
  font-weight: 600;
}
.prop-values {
  display: grid;
  gap: 3px;
  min-width: 0;
}
.prop-value {
  color: #e2e8f0;
  font-family: Consolas, 'Courier New', monospace;
  line-height: 1.55;
  overflow-wrap: anywhere;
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
