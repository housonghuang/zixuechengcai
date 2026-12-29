<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { coachVisuals, type CoachVisual } from './coachVisuals'
import { pingPong } from './useLabLoop'

const props = defineProps<{
  lessonId: string
  tabIndex: number
  step: number
  progress: number
  playing: boolean
}>()

const visual = computed<CoachVisual>(() => {
  const list = coachVisuals[props.lessonId] ?? []
  return list[props.tabIndex] ?? list[0] ?? { kind: 'lines', mode: 'vertical', caption: '动态示意', param: 60 }
})
const param = ref(0)
watch(
  () => [props.lessonId, props.tabIndex] as const,
  () => {
    param.value = visual.value.param ?? 0
  },
  { immediate: true }
)

const RAD = Math.PI / 180
const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const p = computed(() => (props.playing ? pingPong(props.progress) : 0.65))
const activeStep = computed(() => props.step % 4)
const pulseR = computed(() => 5 + (props.playing ? 2 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 0))

function sector(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx + r * Math.cos(a1 * RAD), y: cy + r * Math.sin(a1 * RAD) }
  const p2 = { x: cx + r * Math.cos(a2 * RAD), y: cy + r * Math.sin(a2 * RAD) }
  const large = Math.abs(a2 - a1) > 180 ? 1 : 0
  const sweep = a2 > a1 ? 1 : 0
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} ${sweep} ${p2.x} ${p2.y} Z`
}
function arcAt(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) }
  const p2 = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) }
  let diff = a2 - a1
  while (diff < -Math.PI) diff += Math.PI * 2
  while (diff > Math.PI) diff -= Math.PI * 2
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 ${diff > 0 ? 1 : 0} ${p2.x} ${p2.y}`
}
function angleAt(a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }) {
  const v1 = { x: b.x - a.x, y: b.y - a.y }
  const v2 = { x: c.x - a.x, y: c.y - a.y }
  const den = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y)
  if (!den) return 0
  return Math.acos(clamp((v1.x * v2.x + v1.y * v2.y) / den, -1, 1))
}
function reflect(pt: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len2 = dx * dx + dy * dy
  if (!len2) return pt
  const t = ((pt.x - a.x) * dx + (pt.y - a.y) * dy) / len2
  const foot = { x: a.x + t * dx, y: a.y + t * dy }
  return { x: 2 * foot.x - pt.x, y: 2 * foot.y - pt.y }
}
const ptsStr = (list: { x: number; y: number }[]) => list.map((q) => `${q.x},${q.y}`).join(' ')

/* ---------- slider 配置 ---------- */
const sliderCfg = computed<{ min: number; max: number; step: number; label: string } | null>(() => {
  const v = visual.value
  const mode = v.mode
  if (v.kind === 'lines') {
    if (mode === 'vertical') return { min: 20, max: 160, step: 1, label: '倾斜角' }
    if (mode === 'perpendicular') return { min: 1, max: 8, step: 1, label: '点 Q 位置' }
    if (mode === 'parallel') return { min: 35, max: 145, step: 1, label: '截线倾斜角' }
    if (mode === 'parallel-judge') return { min: -20, max: 20, step: 1, label: '直线 b 倾斜角' }
    if (mode === 'fold') return { min: 30, max: 85, step: 1, label: '∠AFE' }
    if (mode === 'bisector') return { min: 20, max: 60, step: 1, label: '∠BEC' }
    if (mode === 'inflection') return { min: 200, max: 440, step: 5, label: '拐点 P 横坐标' }
    return null
  }
  if (v.kind === 'numberline') {
    if (mode === 'square') return { min: 2, max: 12, step: 1, label: '边长 n' }
    if (mode === 'cube') return { min: -5, max: 5, step: 1, label: '棱长 n' }
    if (mode === 'irrational') return { min: -3, max: 3, step: 0.1, label: '扫描点 x' }
    if (mode === 'estimate') return { min: 1, max: 30, step: 1, label: '被开方数 n' }
    return null
  }
  if (v.kind === 'coord') {
    if (mode === 'translate') return { min: 1, max: 5, step: 1, label: '向右平移 dx' }
    if (mode === 'pattern') return { min: 1, max: 12, step: 1, label: '序号 n' }
    return null
  }
  if (v.kind === 'algebra') {
    if (mode === 'line' || mode === 'substitute') return { min: 0, max: 4.5, step: 0.1, label: '动点横坐标 x' }
    if (mode === 'balance') return { min: 0, max: 28, step: 1, label: '生产螺栓人数 x' }
    if (mode === 'application') return { min: 0, max: 28, step: 1, label: '第一部分数量 x' }
    if (mode === 'param') return { min: 0.5, max: 2.5, step: 0.1, label: '参数 k' }
    return null
  }
  if (v.kind === 'inequality') {
    if (mode === 'interval-closed' || mode === 'interval-open') return { min: -4, max: 4, step: 1, label: '边界值 a' }
    if (mode === 'property') return { min: -3, max: 3, step: 1, label: '乘数 m' }
    if (mode === 'system') return { min: -4, max: 3, step: 1, label: '左边界 a' }
    if (mode === 'param-line') return { min: 0.5, max: 4, step: 0.1, label: '参数 a' }
    if (mode === 'plan') return { min: 0, max: 24, step: 1, label: '次数 x' }
    if (mode === 'water') return { min: 0, max: 40, step: 1, label: '用水量 x' }
    return null
  }
  if (v.kind === 'chart') {
    if (mode === 'sample') return { min: 10, max: 50, step: 1, label: '样本容量 n' }
    if (mode === 'histogram') return { min: 5, max: 15, step: 1, label: '组距' }
    return null
  }
  return null
})

/* ---------- lines 几何 ---------- */
const V_O = { x: 320, y: 125 }
const vAngle = computed(() => clamp(param.value, 20, 160))
const vRay = computed(() => {
  const a = vAngle.value * RAD
  return { x: V_O.x + 175 * Math.cos(a), y: V_O.y - 175 * Math.sin(a) }
})
const perpQ = computed(() => clamp(120 + param.value * 48, 110, 540))
const threeT = { x: 327.5, y: 85 }
const threeB = { x: 372.5, y: 175 }
const threeSectors = [
  { id: 1, cx: threeT.x, cy: threeT.y, a1: 180, a2: 243.4, lx: threeT.x - 42, ly: threeT.y - 16 },
  { id: 2, cx: threeT.x, cy: threeT.y, a1: 243.4, a2: 360, lx: threeT.x + 30, ly: threeT.y - 18 },
  { id: 3, cx: threeT.x, cy: threeT.y, a1: 63.4, a2: 180, lx: threeT.x - 42, ly: threeT.y + 28 },
  { id: 4, cx: threeT.x, cy: threeT.y, a1: 0, a2: 63.4, lx: threeT.x + 28, ly: threeT.y + 26 },
  { id: 5, cx: threeB.x, cy: threeB.y, a1: 180, a2: 243.4, lx: threeB.x - 42, ly: threeB.y - 16 },
  { id: 6, cx: threeB.x, cy: threeB.y, a1: 243.4, a2: 360, lx: threeB.x + 30, ly: threeB.y - 18 },
  { id: 7, cx: threeB.x, cy: threeB.y, a1: 63.4, a2: 180, lx: threeB.x - 42, ly: threeB.y + 28 },
  { id: 8, cx: threeB.x, cy: threeB.y, a1: 0, a2: 63.4, lx: threeB.x + 28, ly: threeB.y + 26 }
]
const threePair = computed<number[]>(() => {
  if (visual.value.mode === 'three-alternate') return [3, 6]
  if (visual.value.mode === 'three-cointerior') return [3, 5]
  if (visual.value.mode === 'three-count') return [1, 3, 5, 6]
  return [1, 5]
})
const parallelAngle = computed(() => clamp(param.value, 35, 145))
const parallelTrans = computed(() => {
  const a = parallelAngle.value * RAD
  const dir = { x: Math.cos(a), y: Math.sin(a) }
  const tTop = -90
  const tBottom = 90 / Math.max(0.25, Math.sin(a))
  return {
    x1: 320 + dir.x * tTop,
    y1: 90 + dir.y * tTop,
    x2: 320 + dir.x * 125,
    y2: 90 + dir.y * 125,
    bx: 320 + dir.x * tBottom,
    by: 90 + dir.y * tBottom
  }
})
const judgeTilt = computed(() => param.value)
const judgeParallel = computed(() => Math.abs(judgeTilt.value) < 0.5)
const judgeLine = computed(() => {
  const t = Math.tan(judgeTilt.value * RAD)
  const yAt = (x: number) => 190 + (x - 300) * t
  return { x1: 90, y1: yAt(90), x2: 550, y2: yAt(550) }
})
const foldGeom = computed(() => {
  const a = clamp(param.value, 30, 85)
  const F = { x: 210, y: 122 }
  const dir = { x: Math.cos(a * RAD), y: -Math.sin(a * RAD) }
  const E = { x: F.x + dir.x * 108, y: F.y + dir.y * 108 }
  const A = { x: 146, y: 122 }
  const Aprime = reflect(A, F, E)
  return { a, F, E, A, Aprime, a2fb: Math.max(0, 180 - 2 * a) }
})
const bisectorGeom = computed(() => {
  const ang = clamp(param.value, 20, 60)
  return {
    ang,
    A: { x: 110, y: 86 },
    B: { x: 190, y: 86 },
    D: { x: 110, y: 186 },
    C: { x: 530, y: 186 },
    E: { x: 356, y: 186 }
  }
})
const transT = computed(() => (props.playing ? pingPong(props.progress) : 0.65))
const baseTri = [{ x: 150, y: 120 }, { x: 232, y: 98 }, { x: 188, y: 190 }]
const movedTri = computed(() => baseTri.map((q) => ({ x: q.x + 170 * transT.value, y: q.y + 52 * transT.value })))
const inflA = { x: 120, y: 80 }
const inflB = { x: 520, y: 80 }
const inflC = { x: 520, y: 190 }
const inflD = { x: 120, y: 190 }
const inflP = computed(() => ({ x: clamp(param.value, 200, 440), y: 135 }))
const inflAngles = computed(() => {
  const P = inflP.value
  return {
    bap: angleAt(inflA, inflB, P),
    dcp: angleAt(inflC, inflD, P),
    apc: angleAt(P, inflA, inflC)
  }
})
const inflArcA = computed(() => {
  const P = inflP.value
  return arcAt(inflA.x, inflA.y, 34, Math.atan2(P.y - inflA.y, P.x - inflA.x), 0)
})
const inflArcC = computed(() => {
  const P = inflP.value
  return arcAt(inflC.x, inflC.y, 34, Math.atan2(P.y - inflC.y, P.x - inflC.x), Math.PI)
})
const inflArcP = computed(() => {
  const P = inflP.value
  return arcAt(P.x, P.y, 36, Math.atan2(inflA.y - P.y, inflA.x - P.x), Math.atan2(inflC.y - P.y, inflC.x - P.x))
})
const logicTruth = computed(() => param.value >= 0.5)
const logicNegative = computed(() => visual.value.mode === 'logic' && props.tabIndex === 1)

/* ---------- numberline 几何 ---------- */
const nlPx = (v: number) => 70 + ((v + 4) / 8) * 500
const sqN = computed(() => clamp(Math.round(param.value), 2, 12))
const sqSize = 145
const sqGrid = computed(() => {
  const n = sqN.value
  const cells: { x: number; y: number }[] = []
  const st = sqSize / n
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cells.push({ x: 100 + i * st, y: 62 + j * st })
  return { cells, st }
})
const cubeN = computed(() => clamp(Math.round(param.value), -5, 5))
const cubeS = computed(() => 34 + Math.abs(cubeN.value) * 16)
const cubeFaces = computed(() => {
  const s = cubeS.value
  const dx = s * 0.45
  const dy = s * 0.3
  const o = { x: 170, y: 135 }
  return {
    front: `${o.x},${o.y} ${o.x + s},${o.y} ${o.x + s},${o.y + s} ${o.x},${o.y + s}`,
    top: `${o.x},${o.y} ${o.x + dx},${o.y - dy} ${o.x + s + dx},${o.y - dy} ${o.x + s},${o.y}`,
    side: `${o.x + s},${o.y} ${o.x + s + dx},${o.y - dy} ${o.x + s + dx},${o.y + s - dy} ${o.x + s},${o.y + s}`
  }
})
const irrProbe = computed(() => clamp(param.value, -3, 3))
const estN = computed(() => clamp(Math.round(param.value), 1, 30))
const estRoot = computed(() => Math.sqrt(estN.value))
const estFloor = computed(() => Math.floor(estRoot.value))
const estCeil = computed(() => (estFloor.value * estFloor.value === estN.value ? estFloor.value : estFloor.value + 1))
const estPx = (v: number) => 70 + (v / 6) * 500

/* ---------- coord 几何 ---------- */
const cx = (x: number) => 320 + x * 44
const cy = (y: number) => 130 - y * 28
const coordPts = computed(() => (visual.value.points ?? [[2, 3]]).map(([x, y]) => ({ x, y })))
const coordPoly = computed(() => coordPts.value.map((q) => ({ x: cx(q.x), y: cy(q.y) })))
const coordArea = computed(() => {
  const pts = coordPts.value
  if (pts.length < 3) return 0
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % pts.length]
    s += a.x * b.y - b.x * a.y
  }
  return Math.abs(s) / 2
})
const coordMid = computed(() => {
  const pts = coordPts.value
  if (pts.length < 2) return { x: 0, y: 0 }
  return { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 }
})
const locPt = computed(() => coordPts.value[0] ?? { x: 2, y: 3 })
const locDot = computed(() => {
  const k = props.playing ? pingPong(props.progress) : 0.65
  const q = locPt.value
  if (k <= 0.5) return { x: q.x * (k * 2), y: 0 }
  return { x: q.x, y: q.y * ((k - 0.5) * 2) }
})
const coordTransDx = computed(() => clamp(Math.round(param.value), 1, 5))
const coordTransT = computed(() => (props.playing ? pingPong(props.progress) : 1))
const coordBase = [{ x: -4, y: -1 }, { x: -2, y: -1 }, { x: -3, y: 1 }]
const coordMoved = computed(() =>
  coordBase.map((q) => ({ x: q.x + coordTransDx.value * coordTransT.value, y: q.y + 1 * coordTransT.value }))
)
const patternN = computed(() => clamp(Math.round(param.value), 1, 12))
const patternPt = computed(() => ({ x: patternN.value, y: patternN.value % 2 === 1 ? 1 : 0 }))
const patternPts = Array.from({ length: 8 }, (_, i) => ({ x: i + 1, y: (i + 1) % 2 === 1 ? 1 : 0 }))

/* ---------- algebra 几何 ---------- */
const ax = (x: number) => 80 + ((x + 1) / 7) * 530
const ay = (y: number) => 215 - ((y + 2) / 8) * 190
const algMode = computed(() => visual.value.mode)
const algX = computed(() => clamp(param.value, 0, 4.5))
const algLines = computed(() => {
  const m = algMode.value
  if (m === 'line') return [{ a: 2, b: 1, c: 7, cls: 'cf-blue' }]
  if (m === 'substitute') return [{ a: 2, b: -1, c: 1, cls: 'cf-blue' }, { a: 3, b: 2, c: 12, cls: 'cf-amber' }]
  if (m === 'eliminate') return [{ a: 2, b: 1, c: 5, cls: 'cf-blue' }, { a: 1, b: -1, c: 1, cls: 'cf-amber' }]
  if (m === 'param') return [{ a: 2, b: 1, c: 5 * clamp(param.value, 0.5, 2.5), cls: 'cf-blue' }, { a: 1, b: -1, c: 2, cls: 'cf-amber' }]
  return []
})
function algLinePath(e: { a: number; b: number; c: number }) {
  const pts: string[] = []
  for (let x = -1; x <= 6.001; x += 0.05) {
    const y = (e.c - e.a * x) / e.b
    if (y >= -2 && y <= 6) pts.push(`${ax(x).toFixed(1)},${ay(y).toFixed(1)}`)
  }
  return pts.join(' ')
}
const algIntersect = computed(() => {
  const ls = algLines.value
  if (ls.length < 2) return null
  const [e1, e2] = ls
  const det = e1.a * e2.b - e2.a * e1.b
  if (Math.abs(det) < 1e-9) return null
  return { x: (e1.c * e2.b - e2.c * e1.b) / det, y: (e1.a * e2.c - e2.a * e1.c) / det }
})
const algPoint = computed(() => {
  if (algMode.value === 'line') return { x: algX.value, y: 7 - 2 * algX.value }
  if (algMode.value === 'substitute') return { x: algX.value, y: 2 * algX.value - 1 }
  return algIntersect.value
})
const algRes = computed(() => {
  if (algMode.value === 'substitute') {
    const q = algPoint.value
    return q ? 3 * q.x + 2 * q.y - 12 : NaN
  }
  if (algMode.value === 'param') {
    const q = algIntersect.value
    return q ? q.x + q.y : NaN
  }
  return 0
})
const appTotal = 28
const appX = computed(() => clamp(Math.round(param.value), 0, appTotal))
const balX = computed(() => clamp(Math.round(param.value), 0, 28))
const balBolts = computed(() => 12 * balX.value)
const balNuts = computed(() => 18 * (28 - balX.value))
const balNeed = computed(() => 24 * balX.value)
const balMatch = computed(() => balNeed.value === balNuts.value)
const triVals = [1, 2, 3]

/* ---------- inequality 几何 ---------- */
const inPx = (v: number) => 320 + v * 50
const intA = computed(() => clamp(param.value, -4, 4))
const intProbe = computed(() => (props.playing ? -5 + 10 * pingPong(props.progress) : intA.value + 1.2))
const intClosed = computed(() => visual.value.mode === 'interval-closed')
const intMatch = computed(() => (intClosed.value ? intProbe.value >= intA.value : intProbe.value > intA.value))
const propM = computed(() => clamp(Math.round(param.value), -3, 3))
const propSign = computed(() => (propM.value > 0 ? '>' : propM.value < 0 ? '<' : '='))
const sysA = computed(() => clamp(param.value, -4, 3))
const sysB = computed(() => sysA.value + 2)
const sysProbe = computed(() => (props.playing ? -5 + 10 * pingPong(props.progress) : sysA.value + 0.7))
const sysMatch = computed(() => sysProbe.value >= sysA.value && sysProbe.value <= sysB.value)
const paramLineA = computed(() => clamp(param.value, 0.5, 4))
const paramLineDir = computed(() => {
  const c = paramLineA.value - 2
  if (Math.abs(c) < 0.08) return 'zero'
  return c > 0 ? 'greater' : 'less'
})
const planX = computed(() => clamp(Math.round(param.value), 0, 24))
const planCostA = computed(() => 180 + 10 * planX.value)
const planCostB = computed(() => 25 * planX.value)
const waterX = computed(() => clamp(Math.round(param.value), 0, 40))
const waterFee = computed(() => (waterX.value <= 20 ? 2.5 * waterX.value : 50 + 3.5 * (waterX.value - 20)))

/* ---------- chart 几何 ---------- */
const chartCats = [
  { name: '篮球', value: 35, color: '#60a5fa' },
  { name: '足球', value: 30, color: '#fbbf24' },
  { name: '乒乓球', value: 25, color: '#34d399' },
  { name: '其他', value: 10, color: '#c084fc' }
]
const population: string[] = Array.from({ length: 100 }, (_, i) => {
  const r = (i * 37 + 11) % 100
  if (r < 35) return '运动'
  if (r < 65) return '阅读'
  if (r < 88) return '科技'
  return '艺术'
})
const sampleOrder = Array.from({ length: 100 }, (_, i) => (i * 53 + 7) % 100)
const sampleN = computed(() => clamp(Math.round(param.value), 10, 50))
const sampledSet = computed(() => new Set(sampleOrder.slice(0, sampleN.value)))
const sampleCatColors: Record<string, string> = { 运动: '#60a5fa', 阅读: '#fbbf24', 科技: '#34d399', 艺术: '#c084fc' }
const sampleCounts = computed(() => {
  const map: Record<string, number> = { 运动: 0, 阅读: 0, 科技: 0, 艺术: 0 }
  sampleOrder.slice(0, sampleN.value).forEach((idx) => (map[population[idx]] += 1))
  return map
})
const scores = [
  52, 55, 58, 60, 61, 63, 63, 65, 66, 67, 68, 68, 70, 71, 71, 72, 72, 73, 74, 75,
  75, 76, 76, 77, 78, 78, 79, 80, 81, 81, 82, 83, 83, 84, 85, 85, 86, 87, 88, 89,
  90, 91, 92, 93, 94, 96, 97, 98
]
const histBin = computed(() => clamp(Math.round(param.value), 5, 15))
const histMin = Math.min(...scores)
const histMax = Math.max(...scores)
const histBins = computed(() => {
  const range = histMax - histMin
  const count = Math.ceil(range / histBin.value)
  const out: { start: number; count: number }[] = []
  for (let i = 0; i < count; i++) {
    const start = histMin + i * histBin.value
    const end = start + histBin.value
    out.push({ start, count: scores.filter((s) => (i === count - 1 ? s >= start && s <= histMax : s >= start && s < end)).length })
  }
  return out
})
const histMaxBin = computed(() => Math.max(1, ...histBins.value.map((b) => b.count)))
const chartGrowth = computed(() => (props.playing ? 0.15 + 0.85 * pingPong(props.progress) : 1))
function piePath(cx0: number, cy0: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx0 + r * Math.cos(a1), y: cy0 + r * Math.sin(a1) }
  const p2 = { x: cx0 + r * Math.cos(a2), y: cy0 + r * Math.sin(a2) }
  return `M ${cx0} ${cy0} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${p2.x} ${p2.y} Z`
}
const pieSlices = computed(() => {
  let start = -Math.PI / 2
  return chartCats.map((d) => {
    const ang = (d.value / 100) * Math.PI * 2 * chartGrowth.value
    const slice = { ...d, path: piePath(185, 125, 92, start, start + ang) }
    start += ang
    return slice
  })
})
const linePts = computed(() =>
  chartCats
    .map((d, i) => `${80 + i * 150},${205 - (d.value / 40) * 150 * chartGrowth.value}`)
    .join(' ')
)
</script>

<template>
  <div class="coach-figure">
    <div class="cf-head">
      <b>动态示意 · {{ visual.caption }}</b>
      <span>随分步播放同步变化{{ sliderCfg ? '，可拖动滑块探索' : '' }}</span>
    </div>

    <!-- ================= 相交线与平行线 ================= -->
    <svg v-if="visual.kind === 'lines'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'vertical'">
        <line x1="110" :y1="V_O.y" x2="530" :y2="V_O.y" class="cf-axis" />
        <line :x1="V_O.x - 190" :y1="V_O.y" :x2="V_O.x + 190" :y2="V_O.y" class="cf-axis" />
        <line :x1="V_O.x - vRay.x + V_O.x" :y1="V_O.y - vRay.y + V_O.y" :x2="vRay.x" :y2="vRay.y" class="cf-amber" />
        <path :d="sector(V_O.x, V_O.y, 44, 0, vAngle)" class="cf-area" />
        <path :d="sector(V_O.x, V_O.y, 44, 180, 180 + vAngle)" class="cf-area" />
        <path :d="sector(V_O.x, V_O.y, 44, vAngle, 180)" class="cf-area-amber" />
        <path :d="sector(V_O.x, V_O.y, 44, 180 + vAngle, 360)" class="cf-area-amber" />
        <circle :cx="V_O.x" :cy="V_O.y" r="4" class="cf-dot-amber" />
        <circle :cx="vRay.x" :cy="vRay.y" :r="pulseR" class="cf-dot-amber" opacity="0.85" />
        <text :x="V_O.x + 64" :y="V_O.y - 24" font-size="12" fill="var(--cf-amber)">{{ fmt(vAngle) }}°</text>
        <text :x="V_O.x - 118" :y="V_O.y - 24" font-size="12" fill="var(--cf-amber)">{{ fmt(vAngle) }}°</text>
        <text :x="V_O.x - 118" :y="V_O.y + 34" font-size="12" fill="var(--cf-blue)">{{ fmt(180 - vAngle) }}°</text>
        <text :x="V_O.x + 64" :y="V_O.y + 34" font-size="12" fill="var(--cf-blue)">{{ fmt(180 - vAngle) }}°</text>
        <text x="24" y="30" font-size="12" class="cf-muted">对顶角相等，邻补角互补；拖动滑块改变倾斜角</text>
      </template>

      <template v-else-if="visual.mode === 'perpendicular'">
        <line x1="70" y1="190" x2="570" y2="190" class="cf-axis" />
        <line x1="320" y1="64" x2="320" y2="190" class="cf-blue" />
        <line x1="320" y1="64" :x2="perpQ" y2="190" class="cf-green" stroke-dasharray="5 4" />
        <path d="M 306 190 L 306 176 L 320 176" class="cf-amber" />
        <circle cx="320" cy="64" r="6" class="cf-dot-blue" />
        <circle cx="320" cy="190" r="4" class="cf-dot-amber" />
        <circle :cx="perpQ" cy="190" :r="pulseR" class="cf-dot-green" />
        <text x="332" y="58" font-size="12">P</text>
        <text x="300" y="210" text-anchor="end" font-size="11" class="cf-muted">H 垂足</text>
        <text :x="perpQ + 8" y="210" font-size="12">Q</text>
        <text x="330" y="130" font-size="11" fill="var(--cf-blue)">PH 最短</text>
        <text x="24" y="28" font-size="12" class="cf-muted">点 Q 在直线上移动：垂线段 PH 始终小于其他线段</text>
      </template>

      <template v-else-if="visual.mode.startsWith('three')">
        <line x1="70" y1="85" x2="570" y2="85" class="cf-axis" />
        <line x1="80" y1="175" x2="560" y2="175" class="cf-blue" />
        <line x1="300" y1="28" x2="400" y2="232" class="cf-amber" />
        <g v-for="s in threeSectors" :key="s.id">
          <path
            v-if="threePair.includes(s.id) || visual.mode === 'three-count'"
            :d="sector(s.cx, s.cy, 26, s.a1, s.a2)"
            :class="threePair.includes(s.id) ? 'cf-area-green' : 'cf-area'"
          />
          <text :x="s.lx" :y="s.ly" font-size="11" :fill="threePair.includes(s.id) ? 'var(--cf-green)' : 'var(--cf-muted)'">∠{{ s.id }}</text>
        </g>
        <circle :cx="threeT.x" :cy="threeT.y" :r="pulseR" class="cf-dot-amber" opacity="0.75" />
        <text x="24" y="26" font-size="12" class="cf-muted">
          {{ visual.mode === 'three-alternate' ? '内错角相等（两直线平行时）' : visual.mode === 'three-cointerior' ? '同旁内角互补（两直线平行时）' : visual.mode === 'three-count' ? '4 对同位角、2 对内错角、2 对同旁内角' : '同位角相等（两直线平行时）' }}
        </text>
      </template>

      <template v-else-if="visual.mode === 'parallel'">
        <line x1="60" y1="90" x2="580" y2="90" class="cf-axis" />
        <line x1="60" y1="180" x2="580" y2="180" class="cf-blue" />
        <line :x1="parallelTrans.x1" :y1="parallelTrans.y1" :x2="parallelTrans.x2" :y2="parallelTrans.y2" class="cf-amber" />
        <path :d="sector(320, 90, 34, 0, parallelAngle)" class="cf-area" />
        <path :d="sector(parallelTrans.bx, parallelTrans.by, 34, 0, parallelAngle)" class="cf-area-green" />
        <text :x="320 + 44" :y="90 + 34" font-size="12" fill="var(--cf-blue)">{{ fmt(parallelAngle) }}°</text>
        <text :x="parallelTrans.bx + 44" :y="parallelTrans.by - 16" font-size="12" fill="var(--cf-green)">{{ fmt(parallelAngle) }}°</text>
        <circle :cx="320" :cy="90" :r="pulseR" class="cf-dot-amber" opacity="0.75" />
        <text x="24" y="28" font-size="12" class="cf-muted">两直线平行：同位角相等、内错角相等、同旁内角互补</text>
      </template>

      <template v-else-if="visual.mode === 'parallel-judge'">
        <line x1="60" y1="90" x2="580" y2="90" class="cf-axis" />
        <line :x1="judgeLine.x1" :y1="judgeLine.y1" :x2="judgeLine.x2" :y2="judgeLine.y2" :class="judgeParallel ? 'cf-blue' : 'cf-red'" />
        <line x1="300" y1="30" x2="300" y2="230" class="cf-amber" />
        <path :d="sector(300, 90, 32, 0, 90)" class="cf-area" />
        <path :d="sector(300, 190, 32, 0, 90 + judgeTilt)" :class="judgeParallel ? 'cf-area-green' : 'cf-area-amber'" />
        <text x="338" y="122" font-size="12" fill="var(--cf-blue)">90°</text>
        <text x="338" y="222" font-size="12" :fill="judgeParallel ? 'var(--cf-green)' : 'var(--cf-red)'">{{ fmt(90 + judgeTilt) }}°</text>
        <text x="24" y="28" font-size="12" :fill="judgeParallel ? 'var(--cf-green)' : 'var(--cf-red)'">
          {{ judgeParallel ? '对应角相等 → 两直线平行' : '对应角不相等 → 两直线不平行' }}
        </text>
        <circle :cx="300" :cy="190" :r="pulseR" class="cf-dot-amber" opacity="0.75" />
      </template>

      <template v-else-if="visual.mode === 'fold'">
        <rect x="110" y="50" width="400" height="180" rx="6" fill="none" stroke="var(--cf-muted)" stroke-width="2" />
        <line :x1="foldGeom.F.x" :y1="foldGeom.F.y" :x2="foldGeom.E.x" :y2="foldGeom.E.y" class="cf-amber" />
        <polygon :points="ptsStr([foldGeom.F, foldGeom.Aprime, foldGeom.E])" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <line :x1="foldGeom.F.x" :y1="foldGeom.F.y" :x2="foldGeom.A.x" :y2="foldGeom.A.y" class="cf-blue" stroke-dasharray="5 4" />
        <circle :cx="foldGeom.F.x" :cy="foldGeom.F.y" r="4" class="cf-dot-amber" />
        <circle :cx="foldGeom.Aprime.x" :cy="foldGeom.Aprime.y" class="cf-dot-green" :r="pulseR" />
        <text :x="foldGeom.F.x - 26" :y="foldGeom.F.y + 16" font-size="12" fill="var(--cf-amber)">{{ fmt(foldGeom.a) }}°</text>
        <text x="24" y="28" font-size="12" class="cf-muted">折叠前后对应角相等：∠A′FB = 180° − 2∠AFE = {{ fmt(foldGeom.a2fb) }}°</text>
        <text x="380" y="222" font-size="12" fill="var(--cf-green)">A′ 为折叠后对应点</text>
      </template>

      <template v-else-if="visual.mode === 'bisector'">
        <line x1="60" y1="86" x2="580" y2="86" class="cf-axis" />
        <line x1="60" y1="186" x2="580" y2="186" class="cf-blue" />
        <line :x1="bisectorGeom.B.x" :y1="bisectorGeom.B.y" :x2="bisectorGeom.E.x" :y2="bisectorGeom.E.y" class="cf-amber" />
        <line :x1="bisectorGeom.B.x" :y1="bisectorGeom.B.y" :x2="bisectorGeom.C.x" :y2="bisectorGeom.C.y" class="cf-green" />
        <path :d="sector(bisectorGeom.B.x, bisectorGeom.B.y, 42, 0, Math.atan2(bisectorGeom.E.y - 86, bisectorGeom.E.x - bisectorGeom.B.x) * 180 / Math.PI)" class="cf-area" />
        <path :d="arcAt(bisectorGeom.E.x, bisectorGeom.E.y, 38, Math.atan2(bisectorGeom.B.y - 186, bisectorGeom.B.x - bisectorGeom.E.x), Math.PI)" class="cf-amber" />
        <text x="250" y="112" font-size="12" fill="var(--cf-amber)">∠BEC = {{ fmt(bisectorGeom.ang) }}°</text>
        <text x="250" y="142" font-size="12" fill="var(--cf-blue)">∠ABC = 2∠BEC = {{ fmt(2 * bisectorGeom.ang) }}°</text>
        <circle :cx="bisectorGeom.E.x" :cy="bisectorGeom.E.y" :r="pulseR" class="cf-dot-amber" opacity="0.8" />
      </template>

      <template v-else-if="visual.mode === 'logic'">
        <rect x="100" y="44" width="440" height="70" rx="14" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <text x="320" y="86" text-anchor="middle" font-size="15">{{ visual.caption }}</text>
        <circle cx="320" cy="172" r="42" :fill="logicTruth ? 'var(--cf-green)' : 'var(--cf-red)'" fill-opacity="0.2" :stroke="logicTruth ? 'var(--cf-green)' : 'var(--cf-red)'" stroke-width="3" />
        <text x="320" y="186" text-anchor="middle" font-size="40" :fill="logicTruth ? 'var(--cf-green)' : 'var(--cf-red)'">{{ logicTruth ? '✓' : '✗' }}</text>
        <text x="320" y="234" text-anchor="middle" font-size="12" :fill="logicTruth ? 'var(--cf-green)' : 'var(--cf-red)'">
          {{ logicTruth ? '真命题：需要推理证明' : logicNegative ? '反例：a = 2，b = −2，a² = b² 但 a ≠ b' : '假命题：举出一个反例即可' }}
        </text>
        <circle cx="540" cy="56" :r="pulseR + 3" class="cf-dot-amber" opacity="0.7" />
      </template>

      <template v-else-if="visual.mode === 'translation'">
        <line x1="60" y1="215" x2="580" y2="215" class="cf-grid" />
        <line x1="100" y1="40" x2="100" y2="230" class="cf-grid" />
        <polygon :points="ptsStr(baseTri)" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr(movedTri)" fill="var(--cf-amber)" fill-opacity="0.2" stroke="var(--cf-amber)" stroke-width="2.5" />
        <g v-for="(q, i) in baseTri" :key="'t0' + i">
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-blue" />
          <line :x1="q.x" :y1="q.y" :x2="movedTri[i].x" :y2="movedTri[i].y" class="cf-grid" stroke-dasharray="4 4" />
        </g>
        <g v-for="(q, i) in movedTri" :key="'t1' + i">
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-amber" />
        </g>
        <text x="24" y="28" font-size="12" class="cf-muted">平移不改变图形的形状和大小；对应点连线平行且相等</text>
        <text x="180" y="238" font-size="11" fill="var(--cf-green)">平移向量：向右、向下（或向上）按同一距离移动</text>
      </template>

      <template v-else-if="visual.mode === 'inflection'">
        <line x1="60" :y1="inflA.y" x2="580" :y2="inflA.y" class="cf-axis" />
        <line x1="60" :y1="inflD.y" x2="580" :y2="inflD.y" class="cf-blue" />
        <line :x1="inflA.x" :y1="inflA.y" :x2="inflP.x" :y2="inflP.y" class="cf-amber" />
        <line :x1="inflC.x" :y1="inflC.y" :x2="inflP.x" :y2="inflP.y" class="cf-amber" />
        <line :x1="inflP.x" :y1="inflP.y" :x2="inflP.x" :y2="inflA.y - 16" class="cf-green" stroke-dasharray="5 4" />
        <path :d="inflArcA" class="cf-amber" />
        <path :d="inflArcC" class="cf-amber" />
        <path :d="inflArcP" class="cf-green" />
        <circle :cx="inflP.x" :cy="inflP.y" :r="pulseR + 1" class="cf-dot-green" />
        <text :x="inflA.x + 42" :y="inflA.y + 28" font-size="11" fill="var(--cf-amber)">∠BAP = {{ fmt((inflAngles.bap * 180) / Math.PI) }}°</text>
        <text :x="inflC.x - 150" :y="inflC.y - 16" font-size="11" fill="var(--cf-amber)">∠DCP = {{ fmt((inflAngles.dcp * 180) / Math.PI) }}°</text>
        <text :x="inflP.x + 12" :y="inflP.y + 26" font-size="12" fill="var(--cf-green)">∠APC = {{ fmt((inflAngles.apc * 180) / Math.PI) }}°</text>
        <text x="24" y="28" font-size="12" class="cf-muted">过拐点 P 作平行线：∠APC = ∠BAP + ∠DCP</text>
      </template>
    </svg>

    <!-- ================= 实数 ================= -->
    <svg v-else-if="visual.kind === 'numberline'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'square'">
        <text x="100" y="44" font-size="13" fill="var(--cf-blue)">正方形边长 n = {{ sqN }}，面积 n² = {{ sqN * sqN }}</text>
        <rect x="100" y="62" :width="sqSize" :height="sqSize" fill="none" stroke="var(--cf-blue)" stroke-width="2.5" />
        <rect v-for="(c, i) in sqGrid.cells" :key="i" :x="c.x" :y="c.y" :width="sqGrid.st" :height="sqGrid.st" fill="none" stroke="var(--cf-border)" stroke-width="0.7" />
        <text x="380" y="84" font-size="14" fill="var(--cf-amber)">x² = {{ sqN * sqN }}</text>
        <text x="380" y="118" font-size="13">x = ±√{{ sqN * sqN }} = ±{{ sqN }}</text>
        <text x="380" y="150" font-size="13" fill="var(--cf-green)">算术平方根 √{{ sqN * sqN }} = {{ sqN }}</text>
        <text x="380" y="182" font-size="12" class="cf-muted">{{ sqN === 0 ? '0 的平方根是 0' : '正数有两个平方根，互为相反数' }}</text>
        <text x="380" y="212" font-size="12" class="cf-muted">负数没有平方根；开平方与平方互为逆运算</text>
        <circle :cx="172" :cy="134" :r="pulseR" class="cf-dot-amber" opacity="0.55" />
      </template>

      <template v-else-if="visual.mode === 'cube'">
        <text x="100" y="42" font-size="13" fill="var(--cf-blue)">正方体棱长 n = {{ cubeN }}，体积 n³ = {{ cubeN * cubeN * cubeN }}</text>
        <polygon :points="cubeFaces.front" :fill="cubeN >= 0 ? 'var(--cf-blue)' : 'var(--cf-red)'" fill-opacity="0.2" stroke="var(--cf-blue)" stroke-width="2.5" />
        <polygon :points="cubeFaces.top" fill="var(--cf-amber)" fill-opacity="0.18" stroke="var(--cf-amber)" stroke-width="2" />
        <polygon :points="cubeFaces.side" fill="var(--cf-green)" fill-opacity="0.16" stroke="var(--cf-green)" stroke-width="2" />
        <text x="380" y="98" font-size="14" fill="var(--cf-amber)">体积 = {{ cubeN * cubeN * cubeN }}</text>
        <text x="380" y="132" font-size="13">∛{{ cubeN * cubeN * cubeN }} = {{ cubeN }}</text>
        <text x="380" y="166" font-size="12" class="cf-muted">{{ cubeN < 0 ? '负数的立方根是负数' : cubeN > 0 ? '正数的立方根是正数' : '0 的立方根是 0' }}</text>
        <text x="380" y="198" font-size="12" class="cf-muted">任何实数都有唯一的立方根</text>
        <circle :cx="250" :cy="180" :r="pulseR" class="cf-dot-amber" opacity="0.5" />
      </template>

      <template v-else-if="visual.mode === 'irrational'">
        <line x1="40" y1="150" x2="600" y2="150" class="cf-axis" />
        <polygon points="600,150 586,144 586,156" fill="var(--cf-muted)" />
        <g v-for="v in 9" :key="'nt' + v">
          <line :x1="nlPx(v - 5)" y1="142" :x2="nlPx(v - 5)" y2="158" class="cf-axis" />
          <text :x="nlPx(v - 5)" y="176" text-anchor="middle" font-size="11" class="cf-muted">{{ v - 5 }}</text>
        </g>
        <g v-for="q in [{ label: '−√2', value: -Math.SQRT2 }, { label: '√2', value: Math.SQRT2 }, { label: 'π', value: Math.PI }]" :key="q.label">
          <circle :cx="nlPx(q.value)" cy="150" r="5" class="cf-dot-amber" />
          <text :x="nlPx(q.value)" y="124" text-anchor="middle" font-size="11" fill="var(--cf-amber)">{{ q.label }}</text>
        </g>
        <line :x1="nlPx(irrProbe)" y1="130" :x2="nlPx(irrProbe)" y2="170" class="cf-green" />
        <circle :cx="nlPx(irrProbe)" cy="150" :r="pulseR + 1" class="cf-dot-green" />
        <text :x="nlPx(irrProbe)" y="204" text-anchor="middle" font-size="12" fill="var(--cf-green)">扫描点 x = {{ fmt(irrProbe) }}</text>
        <text x="24" y="30" font-size="12" class="cf-muted">实数与数轴上的点一一对应；π、√2 等无限不循环小数是无理数</text>
        <text x="24" y="228" font-size="12" class="cf-muted">整数、分数、有限小数、循环小数都是有理数；有理数和无理数统称实数</text>
      </template>

      <template v-else-if="visual.mode === 'estimate'">
        <text x="24" y="30" font-size="12" class="cf-muted">估算 √{{ estN }}：找被开方数两侧最接近的完全平方数</text>
        <line x1="40" y1="150" x2="600" y2="150" class="cf-axis" />
        <g v-for="v in 7" :key="'et' + v">
          <line :x1="estPx(v - 1)" y1="142" :x2="estPx(v - 1)" y2="158" class="cf-axis" />
          <text :x="estPx(v - 1)" y="176" text-anchor="middle" font-size="11" class="cf-muted">{{ v - 1 }}</text>
        </g>
        <rect :x="estPx(estFloor)" y="104" :width="Math.max(6, estPx(estCeil) - estPx(estFloor))" height="66" class="cf-area-amber" />
        <circle :cx="estPx(estFloor)" cy="150" r="4" class="cf-dot-blue" />
        <circle :cx="estPx(estCeil)" cy="150" r="4" class="cf-dot-blue" />
        <circle :cx="estPx(estRoot)" cy="150" :r="pulseR + 1" class="cf-dot-amber" />
        <text :x="estPx(estRoot)" y="94" text-anchor="middle" font-size="12" fill="var(--cf-amber)">√{{ estN }} ≈ {{ estRoot.toFixed(3) }}</text>
        <text :x="(estPx(estFloor) + estPx(estCeil)) / 2" y="204" text-anchor="middle" font-size="13">
          {{ estFloor }} &lt; √{{ estN }} &lt; {{ estCeil }}
        </text>
        <text x="24" y="232" font-size="12" class="cf-muted">{{ estFloor }}² = {{ estFloor * estFloor }}，{{ estCeil }}² = {{ estCeil * estCeil }}；整数部分 {{ estFloor }}，小数部分 √{{ estN }} − {{ estFloor }}</text>
      </template>
    </svg>

    <!-- ================= 平面直角坐标系 ================= -->
    <svg v-else-if="visual.kind === 'coord'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <g>
        <line v-for="x in 13" :key="'cgx' + x" :x1="cx(x - 7)" y1="12" :x2="cx(x - 7)" y2="242" class="cf-grid" />
        <line v-for="y in 9" :key="'cgy' + y" x1="86" :y1="cy(y - 5)" x2="554" :y2="cy(y - 5)" class="cf-grid" />
      </g>
      <line x1="86" :y1="cy(0)" x2="560" :y2="cy(0)" class="cf-axis" />
      <line :x1="cx(0)" y1="16" :x2="cx(0)" y2="244" class="cf-axis" />
      <text x="562" :y="cy(0) - 8" font-size="11" class="cf-muted">x</text>
      <text :x="cx(0) + 8" y="28" font-size="11" class="cf-muted">y</text>
      <text :x="cx(0) - 10" :y="cy(0) + 14" font-size="10" class="cf-muted">O</text>
      <g v-for="x in 11" :key="'ctx' + x">
        <text :x="cx(x - 6)" :y="cy(0) + 14" text-anchor="middle" font-size="9" class="cf-muted">{{ x - 6 }}</text>
      </g>
      <g v-for="y in 7" :key="'cty' + y">
        <text :x="cx(0) - 8" :y="cy(y - 4) + 3" text-anchor="end" font-size="9" class="cf-muted">{{ y - 4 }}</text>
      </g>

      <template v-if="visual.mode === 'quadrant'">
        <template v-if="coordPts[0].x !== 0 && coordPts[0].y !== 0">
          <rect
            :x="coordPts[0].x > 0 ? cx(0) : cx(coordPts[0].x)"
            :y="coordPts[0].y > 0 ? cy(coordPts[0].y) : cy(0)"
            :width="Math.abs(cx(coordPts[0].x) - cx(0))"
            :height="Math.abs(cy(coordPts[0].y) - cy(0))"
            class="cf-area"
          />
        </template>
        <line :x1="cx(coordPts[0].x)" :y1="cy(0)" :x2="cx(coordPts[0].x)" :y2="cy(coordPts[0].y)" class="cf-blue" stroke-dasharray="4 4" />
        <line :x1="cx(0)" :y1="cy(coordPts[0].y)" :x2="cx(coordPts[0].x)" :y2="cy(coordPts[0].y)" class="cf-blue" stroke-dasharray="4 4" />
        <circle :cx="cx(coordPts[0].x)" :cy="cy(coordPts[0].y)" :r="pulseR + 1" class="cf-dot-amber" />
        <text :x="cx(coordPts[0].x) + 10" :y="cy(coordPts[0].y) - 8" font-size="12" fill="var(--cf-amber)">P({{ coordPts[0].x }}, {{ coordPts[0].y }})</text>
        <text x="24" y="28" font-size="12" class="cf-muted">到 x 轴距离 = |y| = {{ Math.abs(coordPts[0].y) }}；到 y 轴距离 = |x| = {{ Math.abs(coordPts[0].x) }}</text>
        <text x="24" y="234" font-size="12" class="cf-muted">象限符号：一 (+,+)　二 (−,+)　三 (−,−)　四 (+,−)；坐标轴上的点不属于任何象限</text>
      </template>

      <template v-else-if="visual.mode === 'triangle'">
        <template v-if="coordPts.length === 2">
          <line :x1="coordPoly[0].x" :y1="coordPoly[0].y" :x2="coordPoly[1].x" :y2="coordPoly[1].y" class="cf-blue" />
          <circle :cx="coordPoly[0].x" :cy="coordPoly[0].y" r="5" class="cf-dot-blue" />
          <circle :cx="coordPoly[1].x" :cy="coordPoly[1].y" r="5" class="cf-dot-blue" />
          <circle :cx="cx(coordMid.x)" :cy="cy(coordMid.y)" :r="pulseR + 1" class="cf-dot-amber" />
          <text :x="cx(coordMid.x) + 10" :y="cy(coordMid.y) - 8" font-size="12" fill="var(--cf-amber)">中点 ({{ fmt(coordMid.x) }}, {{ fmt(coordMid.y) }})</text>
        </template>
        <template v-else>
          <polygon :points="ptsStr(coordPoly)" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
          <g v-for="(q, i) in coordPoly" :key="'cp' + i">
            <circle :cx="q.x" :cy="q.y" r="5" :class="i === activeStep % coordPoly.length ? 'cf-dot-amber' : 'cf-dot-blue'" />
            <text :x="q.x + 8" :y="q.y - 8" font-size="11">({{ coordPts[i].x }}, {{ coordPts[i].y }})</text>
          </g>
          <text x="24" y="28" font-size="12" class="cf-muted">多边形面积可用割补法 / 分割法：S = {{ fmt(coordArea) }}</text>
        </template>
      </template>

      <template v-else-if="visual.mode === 'location'">
        <line :x1="cx(0)" :y1="cy(0)" :x2="cx(locPt.x)" :y2="cy(0)" class="cf-green" stroke-dasharray="4 4" />
        <line :x1="cx(locPt.x)" :y1="cy(0)" :x2="cx(locPt.x)" :y2="cy(locPt.y)" class="cf-blue" stroke-dasharray="4 4" />
        <line :x1="cx(0)" :y1="cy(0)" :x2="cx(locPt.x)" :y2="cy(locPt.y)" class="cf-amber" />
        <circle :cx="cx(0)" :cy="cy(0)" r="5" class="cf-dot-green" />
        <circle :cx="cx(locPt.x)" :cy="cy(locPt.y)" :r="pulseR + 2" class="cf-dot-amber" />
        <circle :cx="cx(locDot.x)" :cy="cy(locDot.y)" :r="pulseR" class="cf-dot-green" />
        <text :x="cx(locPt.x) + 10" :y="cy(locPt.y) - 8" font-size="12" fill="var(--cf-amber)">({{ locPt.x }}, {{ locPt.y }})</text>
        <text x="24" y="28" font-size="12" class="cf-muted">以原点为参照：东西看横坐标，南北看纵坐标；单位长度表示实际距离</text>
        <text x="24" y="234" font-size="12" class="cf-muted">东/西 {{ Math.abs(locPt.x) }} 个单位，南/北 {{ Math.abs(locPt.y) }} 个单位；可换算成实际距离</text>
      </template>

      <template v-else-if="visual.mode === 'translate'">
        <polygon :points="ptsStr(coordBase.map((q) => ({ x: cx(q.x), y: cy(q.y) })))" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon
          :points="ptsStr(coordMoved.map((q) => ({ x: cx(q.x), y: cy(q.y) })))"
          fill="var(--cf-amber)"
          fill-opacity="0.2"
          stroke="var(--cf-amber)"
          stroke-width="2.5"
        />
        <g v-for="(q, i) in coordBase" :key="'ct' + i">
          <circle :cx="cx(q.x)" :cy="cy(q.y)" r="4" class="cf-dot-blue" />
          <line :x1="cx(q.x)" :y1="cy(q.y)" :x2="cx(coordMoved[i].x)" :y2="cy(coordMoved[i].y)" class="cf-grid" stroke-dasharray="4 4" />
        </g>
        <g v-for="(q, i) in coordMoved" :key="'ct2' + i">
          <circle :cx="cx(q.x)" :cy="cy(q.y)" r="4" class="cf-dot-amber" />
        </g>
        <text x="24" y="28" font-size="12" class="cf-muted">右加左减横坐标，上加下减纵坐标；当前平移向量 ({{ coordTransDx }}, 1)</text>
        <text x="24" y="234" font-size="12" class="cf-muted">平移后各顶点坐标按同一规律变化，图形形状与大小不变</text>
      </template>

      <template v-else-if="visual.mode === 'pattern'">
        <g v-for="q in patternPts" :key="'pp' + q.x">
          <circle :cx="cx(q.x)" :cy="cy(q.y)" r="4.5" class="cf-dot-blue" />
          <text :x="cx(q.x)" :y="cy(q.y) - 10" text-anchor="middle" font-size="10" class="cf-muted">A{{ q.x }}({{ q.x }}, {{ q.y }})</text>
        </g>
        <circle :cx="cx(patternPt.x)" :cy="cy(patternPt.y)" :r="pulseR + 2" class="cf-dot-amber" />
        <line :x1="cx(patternPt.x)" :y1="cy(0)" :x2="cx(patternPt.x)" :y2="cy(patternPt.y)" class="cf-amber" stroke-dasharray="4 4" />
        <text :x="cx(patternPt.x)" :y="cy(patternPt.y) + 24" text-anchor="middle" font-size="12" fill="var(--cf-amber)">
          A{{ patternN }}({{ patternN }}, {{ patternPt.y }})
        </text>
        <text x="24" y="28" font-size="12" class="cf-muted">横坐标等于序号 n；纵坐标按 1, 0, 1, 0, … 循环（奇数 1、偶数 0）</text>
      </template>
    </svg>

    <!-- ================= 二元一次方程组 ================= -->
    <svg v-else-if="visual.kind === 'algebra'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'line' || visual.mode === 'substitute' || visual.mode === 'eliminate' || visual.mode === 'param'">
        <g>
          <line v-for="x in 8" :key="'agx' + x" :x1="ax(x - 2)" :y1="ay(-2)" :x2="ax(x - 2)" :y2="ay(6)" class="cf-grid" />
          <line v-for="y in 9" :key="'agy' + y" :x1="ax(-1)" :y1="ay(y - 3)" :x2="ax(6)" :y2="ay(y - 3)" class="cf-grid" />
        </g>
        <line :x1="ax(-1)" :y1="ay(0)" :x2="ax(6)" :y2="ay(0)" class="cf-axis" />
        <line :x1="ax(0)" :y1="ay(-2)" :x2="ax(0)" :y2="ay(6)" class="cf-axis" />
        <text :x="ax(6) + 10" :y="ay(0) - 8" font-size="11" class="cf-muted">x</text>
        <text :x="ax(0) + 6" :y="ay(6) - 10" font-size="11" class="cf-muted">y</text>
        <text :x="ax(0) - 10" :y="ay(0) + 14" font-size="10" class="cf-muted">O</text>
        <g v-for="(ln, i) in algLines" :key="'al' + i">
          <polyline :points="algLinePath(ln)" :class="ln.cls" />
        </g>
        <circle v-if="algIntersect" :cx="ax(algIntersect.x)" :cy="ay(algIntersect.y)" r="7" fill="none" stroke="var(--cf-green)" stroke-width="2.5" />
        <circle v-if="algPoint" :cx="ax(algPoint.x)" :cy="ay(algPoint.y)" :r="pulseR + 1" class="cf-dot-amber" />
        <text v-if="algPoint" :x="ax(algPoint.x) + 12" :y="ay(algPoint.y) - 10" font-size="12" fill="var(--cf-amber)">
          ({{ fmt(algPoint.x) }}, {{ fmt(algPoint.y) }})
        </text>
        <text x="24" y="26" font-size="12" class="cf-muted">
          {{ visual.mode === 'line' ? '方程 2x + y = 7 的无数个解' : visual.mode === 'substitute' ? `代入消元：3x + 2y − 12 = ${fmt(algRes)}` : visual.mode === 'eliminate' ? '两式相加消去 y，得 3x = 6，公共解 x = 2，y = 1' : `含参方程组：x + y = ${fmt(algRes)}` }}
        </text>
      </template>

      <template v-else-if="visual.mode === 'application'">
        <text x="24" y="30" font-size="12" class="cf-muted">把总量 {{ appTotal }} 分成两部分：x = {{ appX }}，另一部分 = {{ appTotal - appX }}</text>
        <g v-for="i in appTotal" :key="'ap' + i">
          <circle :cx="48 + (i - 1) * 20" :cy="90" r="7" :class="i <= appX ? 'cf-dot-blue' : 'cf-dot-amber'" />
        </g>
        <rect x="80" y="136" :width="appX * 14" height="32" rx="7" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="80" y="186" :width="(appTotal - appX) * 14" height="32" rx="7" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="430" y="158" font-size="12" fill="var(--cf-blue)">x = {{ appX }}</text>
        <text x="430" y="208" font-size="12" fill="var(--cf-amber)">{{ appTotal }} − x = {{ appTotal - appX }}</text>
        <text x="24" y="236" font-size="12" class="cf-muted">根据两个等量关系列方程组，再消元求解并检验实际意义</text>
      </template>

      <template v-else-if="visual.mode === 'balance'">
        <text x="24" y="28" font-size="12" class="cf-muted">配套问题：安排 {{ balX }} 人生产螺栓，{{ 28 - balX }} 人生产螺母</text>
        <rect x="80" y="66" :width="Math.min(470, balNeed * 1.1)" height="34" rx="7" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="80" y="130" :width="Math.min(470, balNuts * 1.1)" height="34" rx="7" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="88" y="88" font-size="12" fill="var(--cf-blue)">2 × 螺栓 = {{ balNeed }}</text>
        <text x="88" y="152" font-size="12" fill="var(--cf-amber)">螺母 = {{ balNuts }}</text>
        <text x="320" y="204" text-anchor="middle" font-size="13" :fill="balMatch ? 'var(--cf-green)' : 'var(--cf-red)'">
          {{ balMatch ? '恰好配套：x = 12，螺栓 144 个，螺母 288 个' : balNeed > balNuts ? '螺母不够，需要增加生产螺母的人数' : '螺母过多，可增加生产螺栓的人数' }}
        </text>
        <text x="24" y="236" font-size="12" class="cf-muted">配套关系：18(28 − x) = 2 × 12x；人数关系：x + y = 28</text>
      </template>

      <template v-else-if="visual.mode === 'triple'">
        <g v-for="(s, i) in ['三个方程并列', '消 z 得到二元方程组', '再消 y 得到一元一次方程', '回代求出 x、y、z']" :key="s">
          <rect x="40" :y="18 + i * 46" width="560" height="36" rx="9" class="cf-area" :opacity="i === activeStep ? 0.32 : 0.1" />
          <circle :cx="66" :cy="36 + i * 46" r="11" :class="i === activeStep ? 'cf-dot-amber' : 'cf-dot-blue'" />
          <text :x="66" :y="40 + i * 46" text-anchor="middle" font-size="10" fill="#0b1220">{{ i + 1 }}</text>
          <text x="88" :y="41 + i * 46" font-size="12" :fill="i === activeStep ? 'var(--cf-amber)' : 'var(--cf-text)'">{{ s }}</text>
        </g>
        <text x="220" y="232" font-size="13" fill="var(--cf-blue)">x = 1</text>
        <text x="320" y="232" font-size="13" fill="var(--cf-amber)">y = 2</text>
        <text x="420" y="232" font-size="13" fill="var(--cf-green)">z = 3</text>
        <circle :cx="150 + activeStep * 130" cy="228" :r="pulseR" class="cf-dot-amber" />
      </template>
    </svg>

    <!-- ================= 不等式与不等式组 ================= -->
    <svg v-else-if="visual.kind === 'inequality'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'property'">
        <line x1="320" y1="54" x2="320" y2="176" class="cf-axis" stroke-width="2.5" />
        <line x1="150" :y1="86 + (3 * propM - propM) * 3" x2="490" :y2="86 - (3 * propM - propM) * 3" class="cf-amber" stroke-width="3.5" />
        <line x1="150" :y1="86 + (3 * propM - propM) * 3" x2="150" y2="156" class="cf-axis" />
        <line x1="490" :y1="86 - (3 * propM - propM) * 3" x2="490" y2="156" class="cf-axis" />
        <rect x="100" y="156" width="100" height="34" rx="8" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="440" y="156" width="100" height="34" rx="8" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="150" y="178" text-anchor="middle" font-size="12" fill="var(--cf-blue)">3m = {{ 3 * propM }}</text>
        <text x="490" y="178" text-anchor="middle" font-size="12" fill="var(--cf-amber)">1m = {{ propM }}</text>
        <text x="320" y="42" text-anchor="middle" font-size="18" fill="var(--cf-amber)">{{ 3 * propM }} {{ propSign }} {{ propM }}</text>
        <text x="24" y="228" font-size="12" class="cf-muted">
          {{ propM < 0 ? '乘（除以）负数：不等号方向改变！' : propM > 0 ? '乘（除以）正数：不等号方向不变' : '乘 0：两边都等于 0' }}
        </text>
      </template>

      <template v-else-if="visual.mode === 'plan'">
        <line x1="80" y1="210" x2="580" y2="210" class="cf-axis" />
        <line x1="80" y1="210" x2="80" y2="40" class="cf-axis" />
        <line x1="80" y1="210" x2="580" y2="54" class="cf-blue" />
        <line x1="80" y1="210" x2="560" y2="86" class="cf-amber" />
        <line :x1="80 + planX * 20" y1="40" :x2="80 + planX * 20" y2="210" class="cf-green" stroke-dasharray="4 4" />
        <circle :cx="80 + planX * 20" :cy="210 - planCostA * 0.55" :r="pulseR" class="cf-dot-blue" />
        <circle :cx="80 + planX * 20" :cy="210 - planCostB * 0.55" :r="pulseR" class="cf-dot-amber" />
        <text x="92" y="52" font-size="12" fill="var(--cf-blue)">方式一：180 + 10x</text>
        <text x="92" y="74" font-size="12" fill="var(--cf-amber)">方式二：25x</text>
        <text x="320" y="236" text-anchor="middle" font-size="13" fill="var(--cf-green)">
          x = {{ planX }}：方式一 {{ planCostA }} 元，方式二 {{ planCostB }} 元 → {{ planCostA < planCostB ? '方式一合算' : planCostA > planCostB ? '方式二合算' : '费用相同' }}
        </text>
      </template>

      <template v-else-if="visual.mode === 'water'">
        <line x1="80" y1="210" x2="580" y2="210" class="cf-axis" />
        <line x1="80" y1="210" x2="80" y2="40" class="cf-axis" />
        <line x1="80" y1="116" x2="580" y2="116" class="cf-red" stroke-dasharray="5 4" />
        <text x="500" y="106" font-size="11" fill="var(--cf-red)">85 元上限</text>
        <rect x="80" :y="210 - waterFee * 1.15" :width="waterX * 12" :height="waterFee * 1.15" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <line :x1="80 + waterX * 12" y1="44" :x2="80 + waterX * 12" y2="210" class="cf-green" stroke-dasharray="4 4" />
        <text :x="80 + waterX * 12" y="38" text-anchor="middle" font-size="12" fill="var(--cf-green)">{{ waterX }} 吨</text>
        <text x="320" y="236" text-anchor="middle" font-size="13" :fill="waterFee <= 85 ? 'var(--cf-green)' : 'var(--cf-red)'">
          水费 = {{ fmt(waterFee) }} 元（{{ waterX <= 20 ? '2.5 元/吨' : '超出 20 吨部分 3.5 元/吨' }}）
        </text>
      </template>

      <template v-else-if="visual.mode === 'param-line'">
        <text x="24" y="32" font-size="13" fill="var(--cf-amber)">(a − 2)x &gt; a − 2，当前 a = {{ fmt(paramLineA) }}</text>
        <line x1="40" y1="150" x2="600" y2="150" class="cf-axis" />
        <g v-for="v in 11" :key="'pl' + v">
          <line :x1="inPx(v - 6)" y1="142" :x2="inPx(v - 6)" y2="158" class="cf-axis" />
          <text :x="inPx(v - 6)" y="176" text-anchor="middle" font-size="11" class="cf-muted">{{ v - 6 }}</text>
        </g>
        <template v-if="paramLineDir === 'greater'">
          <line :x1="inPx(1)" y1="150" x2="580" y2="150" class="cf-green" stroke-width="4" />
          <circle :cx="inPx(1)" cy="150" r="7" fill="var(--cf-bg)" stroke="var(--cf-green)" stroke-width="2.5" />
          <text x="360" y="116" font-size="13" fill="var(--cf-green)">a &gt; 2：不等号方向不变，解集 x &gt; 1</text>
        </template>
        <template v-else-if="paramLineDir === 'less'">
          <line x1="60" y1="150" :x2="inPx(1)" y2="150" class="cf-blue" stroke-width="4" />
          <circle :cx="inPx(1)" cy="150" r="7" fill="var(--cf-bg)" stroke="var(--cf-blue)" stroke-width="2.5" />
          <text x="320" y="116" font-size="13" fill="var(--cf-blue)">a &lt; 2：除以负数，方向改变，解集 x &lt; 1</text>
        </template>
        <template v-else>
          <text x="320" y="112" text-anchor="middle" font-size="13" fill="var(--cf-red)">a = 2：0 · x &gt; 0 不成立，无解</text>
        </template>
        <circle :cx="inPx(intProbe)" cy="150" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="228" font-size="12" class="cf-muted">含参不等式：两边同除以含参数的式子时，必须讨论参数的正负与是否为 0</text>
      </template>

      <template v-else>
        <line x1="40" y1="150" x2="600" y2="150" class="cf-axis" />
        <g v-for="v in 11" :key="'in' + v">
          <line :x1="inPx(v - 6)" y1="142" :x2="inPx(v - 6)" y2="158" class="cf-axis" />
          <text :x="inPx(v - 6)" y="176" text-anchor="middle" font-size="11" class="cf-muted">{{ v - 6 }}</text>
        </g>
        <template v-if="visual.mode === 'system'">
          <line :x1="inPx(sysA)" y1="150" :x2="inPx(sysB)" y2="150" class="cf-green" stroke-width="6" />
          <line :x1="inPx(sysA)" y1="150" x2="590" y2="150" class="cf-blue" stroke-width="3" />
          <line x1="50" y1="150" :x2="inPx(sysB)" y2="150" class="cf-amber" stroke-width="3" />
          <line :x1="inPx(sysA)" y1="112" :x2="inPx(sysA)" y2="188" class="cf-blue" stroke-dasharray="4 4" />
          <line :x1="inPx(sysB)" y1="112" :x2="inPx(sysB)" y2="188" class="cf-amber" stroke-dasharray="4 4" />
          <circle :cx="inPx(sysA)" cy="150" r="7" class="cf-dot-blue" />
          <circle :cx="inPx(sysB)" cy="150" r="7" class="cf-dot-amber" />
          <circle :cx="inPx(sysProbe)" cy="150" :r="pulseR" :class="sysMatch ? 'cf-dot-green' : 'cf-dot-red'" />
          <text x="24" y="30" font-size="12" class="cf-muted">公共部分：{{ sysA }} ≤ x ≤ {{ sysB }}（含 {{ sysB - sysA + 1 }} 个整数解）</text>
          <text :x="inPx(sysA)" y="106" text-anchor="middle" font-size="11" fill="var(--cf-blue)">x ≥ {{ sysA }}</text>
          <text :x="inPx(sysB)" y="208" text-anchor="middle" font-size="11" fill="var(--cf-amber)">x ≤ {{ sysB }}</text>
        </template>
        <template v-else>
          <line :x1="inPx(intA)" y1="150" x2="590" y2="150" class="cf-green" stroke-width="4" />
          <line :x1="inPx(intA)" y1="112" :x2="inPx(intA)" y2="188" class="cf-green" stroke-dasharray="4 4" />
          <circle
            :cx="inPx(intA)"
            cy="150"
            r="7"
            :fill="intClosed ? 'var(--cf-green)' : 'var(--cf-bg)'"
            stroke="var(--cf-green)"
            stroke-width="2.5"
          />
          <circle :cx="inPx(intProbe)" cy="150" :r="pulseR" :class="intMatch ? 'cf-dot-green' : 'cf-dot-red'" />
          <text :x="inPx(intProbe)" y="118" text-anchor="middle" font-size="11" :fill="intMatch ? 'var(--cf-green)' : 'var(--cf-red)'">x = {{ fmt(intProbe) }}</text>
          <text :x="inPx(intA)" y="206" text-anchor="middle" font-size="12" fill="var(--cf-green)">解集：x {{ intClosed ? '≥' : '>' }} {{ fmt(intA) }}</text>
        </template>
        <text x="24" y="232" font-size="12" class="cf-muted">大于向右、小于向左；有等号实心、无等号空心；不等式组取公共部分</text>
      </template>
    </svg>

    <!-- ================= 统计调查与统计图 ================= -->
    <svg v-else-if="visual.kind === 'chart'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'sample'">
        <g v-for="i in 100" :key="'sd' + i">
          <circle
            :cx="46 + ((i - 1) % 10) * 20"
            :cy="48 + Math.floor((i - 1) / 10) * 19"
            r="6"
            :fill="sampledSet.has(i - 1) ? sampleCatColors[population[i - 1]] : 'var(--cf-border)'"
          />
        </g>
        <text x="35" y="26" font-size="11" class="cf-muted">总体 100 人（彩色为样本 n = {{ sampleN }}）</text>
        <rect x="300" y="38" width="310" height="180" rx="12" fill="none" stroke="var(--cf-border)" />
        <g v-for="(c, i) in ['运动', '阅读', '科技', '艺术']" :key="c">
          <text x="318" :y="70 + i * 36" font-size="11">{{ c }}</text>
          <rect x="365" :y="58 + i * 36" width="170" height="10" rx="4" fill="var(--cf-border)" opacity="0.4" />
          <rect x="365" :y="58 + i * 36" :width="170 * (sampleCounts[c] / sampleN)" height="10" rx="4" :fill="sampleCatColors[c]" />
          <text x="542" :y="68 + i * 36" font-size="10" class="cf-muted">{{ ((sampleCounts[c] / sampleN) * 100).toFixed(0) }}%</text>
        </g>
        <text x="318" y="204" font-size="11" class="cf-muted">频率 = 频数 ÷ 总数；样本容量不带单位</text>
      </template>

      <template v-else-if="visual.mode === 'histogram'">
        <line x1="60" y1="204" x2="590" y2="204" class="cf-axis" />
        <line x1="60" y1="204" x2="60" y2="30" class="cf-axis" />
        <g v-for="(b, i) in histBins" :key="'hb' + i">
          <rect
            :x="66 + i * (510 / Math.max(1, histBins.length)) + 2"
            :y="204 - (b.count / histMaxBin) * 140 * chartGrowth"
            :width="Math.max(4, 510 / Math.max(1, histBins.length) - 4)"
            :height="(b.count / histMaxBin) * 140 * chartGrowth"
            class="cf-area"
            stroke="var(--cf-blue)"
            stroke-width="2"
          />
          <text :x="66 + i * (510 / Math.max(1, histBins.length)) + (510 / Math.max(1, histBins.length)) / 2" :y="204 - (b.count / histMaxBin) * 140 * chartGrowth - 5" text-anchor="middle" font-size="10" fill="var(--cf-blue)">{{ b.count }}</text>
          <text :x="66 + i * (510 / Math.max(1, histBins.length)) + (510 / Math.max(1, histBins.length)) / 2" y="222" text-anchor="middle" font-size="9" class="cf-muted">{{ b.start }}</text>
        </g>
        <text x="24" y="24" font-size="12" class="cf-muted">极差 {{ histMax - histMin }}，组距 {{ histBin }}，组数 {{ histBins.length }}；各组频数之和 = {{ scores.length }}</text>
        <text x="420" y="24" font-size="11" class="cf-muted">组数向上取整</text>
      </template>

      <template v-else-if="visual.mode === 'bar'">
        <line x1="70" y1="208" x2="590" y2="208" class="cf-axis" />
        <line x1="70" y1="208" x2="70" y2="34" class="cf-axis" />
        <g v-for="(d, i) in chartCats" :key="d.name">
          <rect :x="120 + i * 112" :y="208 - (d.value / 40) * 150 * chartGrowth" width="56" :height="(d.value / 40) * 150 * chartGrowth" rx="6" :fill="d.color" fill-opacity="0.35" :stroke="d.color" stroke-width="2" />
          <text :x="148 + i * 112" :y="208 - (d.value / 40) * 150 * chartGrowth - 8" text-anchor="middle" font-size="11" :fill="d.color">{{ d.value }}%</text>
          <text :x="148 + i * 112" y="228" text-anchor="middle" font-size="11">{{ d.name }}</text>
        </g>
        <text x="24" y="24" font-size="12" class="cf-muted">条形统计图：便于比较各类数量的多少</text>
      </template>

      <template v-else-if="visual.mode === 'pie'">
        <g v-for="s in pieSlices" :key="s.name">
          <path :d="s.path" :fill="s.color" fill-opacity="0.4" :stroke="s.color" stroke-width="2" />
        </g>
        <circle cx="185" cy="125" r="38" fill="var(--cf-bg)" stroke="var(--cf-border)" />
        <text x="185" y="130" text-anchor="middle" font-size="12" fill="var(--cf-amber)">100%</text>
        <g v-for="(d, i) in chartCats" :key="'pl' + d.name">
          <rect x="360" :y="62 + i * 34" width="11" height="11" rx="3" :fill="d.color" />
          <text x="380" :y="72 + i * 34" font-size="12">{{ d.name }}：{{ d.value }}% → 圆心角 {{ d.value * 3.6 }}°</text>
        </g>
        <text x="24" y="24" font-size="12" class="cf-muted">扇形统计图：表示各部分占总体的百分比，圆心角 = 360° × 百分比</text>
      </template>

      <template v-else>
        <line x1="70" y1="208" x2="590" y2="208" class="cf-axis" />
        <line x1="70" y1="208" x2="70" y2="34" class="cf-axis" />
        <polyline :points="linePts" class="cf-amber" stroke-width="3" />
        <g v-for="(d, i) in chartCats" :key="'ln' + d.name">
          <circle :cx="80 + i * 150" :cy="205 - (d.value / 40) * 150 * chartGrowth" :r="pulseR + 1" :fill="d.color" />
          <text :x="80 + i * 150" :y="205 - (d.value / 40) * 150 * chartGrowth - 12" text-anchor="middle" font-size="11" :fill="d.color">{{ d.value }}%</text>
          <text :x="80 + i * 150" y="228" text-anchor="middle" font-size="11">{{ d.name }}</text>
        </g>
        <text x="24" y="24" font-size="12" class="cf-muted">折线统计图：便于看出数据的变化趋势</text>
      </template>
    </svg>

    <div v-if="sliderCfg" class="cf-sliders">
      <label>
        <span>{{ sliderCfg.label }} = {{ fmt(param, sliderCfg.step < 1 ? 1 : 0) }}</span>
        <input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" />
      </label>
    </div>
    <div class="cf-readout">
      <span>步骤 {{ props.step + 1 }} / 4</span>
      <span>{{ props.playing ? '播放中：动点/参数随时间变化' : '暂停：可拖动滑块或点击步骤' }}</span>
      <span v-if="visual.mode === 'vertical'">∠BOC = {{ fmt(vAngle) }}°，∠AOC = {{ fmt(180 - vAngle) }}°</span>
      <span v-if="visual.kind === 'coord' && visual.mode === 'translate'">平移向量 ({{ coordTransDx }}, 1)，进度 {{ fmt(coordTransT, 2) }}</span>
      <span v-if="visual.kind === 'numberline' && visual.mode === 'estimate'">√{{ estN }} ≈ {{ estRoot.toFixed(3) }}</span>
      <span v-if="visual.kind === 'chart' && visual.mode === 'sample'">样本容量 n = {{ sampleN }}</span>
    </div>
  </div>
</template>
