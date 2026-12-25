<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'
import { useEqualAxes } from './useEqualAxes'
import { GRAPH_HEIGHT, GRAPH_PLOT, GRAPH_WIDTH } from './graphLayout'
import GraphZoomBar from './GraphZoomBar.vue'
import { fmt, fmtPi, makePiTicks, makeTicks } from './graphTicks'

type Tab = 'sumdiff' | 'double' | 'auxiliary' | 'angle' | 'simplify' | 'given' | 'deform'
const tab = ref<Tab>('sumdiff')

interface OptionItem {
  key: string
  text: string
}
interface Quiz {
  options: OptionItem[]
  answer: string
  wrongTip: string
  rightTip: string
  sel: string
  checked: boolean
}

function makeQuiz(
  options: OptionItem[],
  answer: string,
  wrongTip: string,
  rightTip: string
): Quiz {
  return reactive({ options, answer, wrongTip, rightTip, sel: '', checked: false })
}
function pickQuiz(q: Quiz, key: string) {
  q.sel = key
  q.checked = false
}
function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}
function pointOn(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) }
}
function arcPath(cx: number, cy: number, r: number, fromDeg: number, toDeg: number) {
  const p1 = pointOn(cx, cy, r, fromDeg)
  const p2 = pointOn(cx, cy, r, toDeg)
  const delta = toDeg - fromDeg
  const large = Math.abs(delta) > 180 ? 1 : 0
  const sweep = delta >= 0 ? 0 : 1
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 ${large} ${sweep} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
}

/* ================= 例 1：两角和与差公式（给角求值、公式逆用） ================= */
const SUM_CX = 196
const SUM_CY = 172
const SUM_R = 112
const sumAlphaDeg = ref(45)
const sumBetaDeg = ref(30)
const sumStep = ref(0)
const sumQuiz = makeQuiz(
  [
    { key: 'A', text: '(√6 − √2)/4' },
    { key: 'B', text: '(√6 + √2)/4' },
    { key: 'C', text: '(√3 + √2)/4' },
    { key: 'D', text: '√2/2' }
  ],
  'B',
  '注意两角差的余弦公式是“余余 + 正正”，15° = 45° − 30°，代入后两项都是正号。',
  'cos15° = cos(45° − 30°) = cos45°cos30° + sin45°sin30° = (√6 + √2)/4。'
)
const sumPts = computed(() => ({
  a: pointOn(SUM_CX, SUM_CY, SUM_R, sumAlphaDeg.value),
  b: pointOn(SUM_CX, SUM_CY, SUM_R, sumBetaDeg.value)
}))
const sumArcs = computed(() => ({
  alpha: arcPath(SUM_CX, SUM_CY, 42, 0, sumAlphaDeg.value),
  beta: arcPath(SUM_CX, SUM_CY, 28, 0, sumBetaDeg.value),
  diff: arcPath(SUM_CX, SUM_CY, 64, sumBetaDeg.value, sumAlphaDeg.value)
}))
const sumLabels = computed(() => {
  const mid = (sumAlphaDeg.value + sumBetaDeg.value) / 2
  return {
    a: pointOn(SUM_CX, SUM_CY, 86, sumAlphaDeg.value),
    b: pointOn(SUM_CX, SUM_CY, 72, sumBetaDeg.value),
    diff: pointOn(SUM_CX, SUM_CY, 84, mid)
  }
})
const sumVals = computed(() => {
  const a = sumAlphaDeg.value
  const b = sumBetaDeg.value
  const ar = (a * Math.PI) / 180
  const br = (b * Math.PI) / 180
  const cosDiff = Math.cos(ar - br)
  const rhs = Math.cos(ar) * Math.cos(br) + Math.sin(ar) * Math.sin(br)
  return {
    alpha: `${a}°`,
    beta: `${b}°`,
    diff: `${a - b}°`,
    cosDiff: cosDiff.toFixed(4),
    rhs: rhs.toFixed(4),
    same: Math.abs(cosDiff - rhs) < 1e-9,
    pa: `(${Math.cos(ar).toFixed(2)}, ${Math.sin(ar).toFixed(2)})`,
    pb: `(${Math.cos(br).toFixed(2)}, ${Math.sin(br).toFixed(2)})`
  }
})
const sumSteps = [
  '① 15° = 45° − 30°，把非特殊角拆成两个特殊角的差；15°、75° 都可以由 45° 与 30° 组合得到。',
  '② cos15° = cos(45°−30°) = cos45°cos30° + sin45°sin30° = √6/4 + √2/4 = (√6+√2)/4。',
  '③ sin15° = sin(45°−30°) = sin45°cos30° − cos45°sin30° = (√6−√2)/4；所以 tan15° = sin15°/cos15° = 2−√3（也可用 tan(45°−30°) 计算）。',
  '④ 逆用公式：cos75°cos15° + sin75°sin15° = cos(75°−15°) = cos60° = 1/2；sin75°cos15° − cos75°sin15° = sin(75°−15°) = sin60° = √3/2。',
  '⑤ 方法：非特殊角化为两个特殊角的和或差；逆用公式先看结构（cosαcosβ+sinαsinβ → cos(α−β)，sinαcosβ±cosαsinβ → sin(α±β)）；用正切公式时注意分母 1∓tanαtanβ ≠ 0。'
]
function setSumPreset(a: number, b: number) {
  sumAlphaDeg.value = a
  sumBetaDeg.value = b
}
function setSumStep(i: number) {
  const s = clamp(i, 0, sumSteps.length - 1)
  sumStep.value = s
  if (s <= 2) setSumPreset(45, 30)
  else setSumPreset(75, 15)
}

/* ================= 例 2：二倍角公式与降幂 ================= */
const D_CX = 196
const D_CY = 172
const D_R = 112
const DOUBLE_DEG = 180 - (Math.asin(3 / 5) * 180) / Math.PI
const doubleDeg = ref(DOUBLE_DEG)
const doubleStep = ref(0)
const doubleShowQ = ref(true)
const doubleP = computed(() => pointOn(D_CX, D_CY, D_R, doubleDeg.value))
const doubleQ = computed(() => pointOn(D_CX, D_CY, D_R, 2 * doubleDeg.value))
const doubleArcA = computed(() => arcPath(D_CX, D_CY, 40, 0, doubleDeg.value))
const doubleArc2 = computed(() => arcPath(D_CX, D_CY, 66, 0, 2 * doubleDeg.value))
const doubleIsPreset = computed(() => Math.abs(doubleDeg.value - DOUBLE_DEG) < 0.05)
const doubleVals = computed(() => {
  const rad = (doubleDeg.value * Math.PI) / 180
  const s = Math.sin(rad)
  const c = Math.cos(rad)
  const s2 = 2 * s * c
  const c2 = Math.cos(2 * rad)
  const t2 = Math.abs(c2) < 1e-6 ? null : s2 / c2
  return {
    rad,
    sin: s.toFixed(3),
    cos: c.toFixed(3),
    sin2: s2.toFixed(3),
    cos2: c2.toFixed(3),
    tan2: t2 === null ? '不存在' : t2.toFixed(3),
    sinSum: (s2 * Math.SQRT1_2 + c2 * Math.SQRT1_2).toFixed(3),
    deg: `${doubleDeg.value.toFixed(1)}°`,
    deg2: `${(2 * doubleDeg.value).toFixed(1)}°`
  }
})
const doubleQuiz = makeQuiz(
  [
    { key: 'A', text: '24/7' },
    { key: 'B', text: '−24/7' },
    { key: 'C', text: '−7/24' },
    { key: 'D', text: '7/24' }
  ],
  'B',
  'tan2α = sin2α/cos2α，sin2α = −24/25，cos2α = 7/25，商为 −24/7。',
  'tan2α = sin2α/cos2α = (−24/25)/(7/25) = −24/7。'
)
const doubleSteps = [
  '① α∈(π/2, π) 且 sinα = 3/5，所以 cosα < 0，cosα = −√(1−9/25) = −4/5。',
  '② sin2α = 2sinαcosα = 2×(3/5)×(−4/5) = −24/25。',
  '③ cos2α = cos²α − sin²α = 16/25 − 9/25 = 7/25（用 1−2sin²α 或 2cos²α−1 验算，结果同样为 7/25）。',
  '④ tan2α = sin2α/cos2α = (−24/25)/(7/25) = −24/7（也可用 2tanα/(1−tan²α)，其中 tanα = −3/4）。',
  '⑤ sin(2α+π/4) = sin2α·cos(π/4) + cos2α·sin(π/4) = (−24/25 + 7/25)×√2/2 = −17√2/50。方法：二倍角公式可以“升角”也可以“降幂”；由 sinα 求 cosα 先定象限符号；求 sin(2α+φ) 时把 2α 看成整体再用和角公式。'
]
function setDoubleStep(i: number) {
  const s = clamp(i, 0, doubleSteps.length - 1)
  doubleStep.value = s
  doubleDeg.value = DOUBLE_DEG
  doubleShowQ.value = s >= 1
}

/* ================= 例 3：辅助角公式与函数性质 ================= */
const BASE_X_MIN = -Math.PI / 2
const BASE_X_MAX = (3 * Math.PI) / 2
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
  baseY: () => [-2.5, 2.5],
  plot: GRAPH_PLOT,
  viewWidth: GRAPH_WIDTH
})
function pathOf(fn: (x: number) => number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 520; i++) {
    const x = xMin.value + ((xMax.value - xMin.value) * i) / 520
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
const auxMainPath = computed(() => pathOf((x) => 2 * Math.sin(2 * x + Math.PI / 6)))
const auxPartSin = computed(() => pathOf((x) => Math.sqrt(3) * Math.sin(2 * x)))
const auxPartCos = computed(() => pathOf((x) => Math.cos(2 * x)))
const auxAxisY = computed(() => clamp(py(0), GRAPH_PLOT.top, GRAPH_PLOT.bottom))
const auxAxisX = computed(() => clamp(px(0), GRAPH_PLOT.left, GRAPH_PLOT.right))
const auxXTicks = computed(() => makePiTicks(xMin.value, xMax.value, 2))
const auxYTicks = computed(() => makeTicks(yMin.value, yMax.value))
const auxX = ref(0)
const auxStep = ref(0)
const auxShowParts = ref(true)
const auxQuiz = makeQuiz(
  [
    { key: 'A', text: '[−1, 2]' },
    { key: 'B', text: '[−1, 1]' },
    { key: 'C', text: '[−1/2, 1]' },
    { key: 'D', text: '[−2, 2]' }
  ],
  'A',
  't = 2x + π/6 ∈ [π/6, 7π/6]，sin t ∈ [−1/2, 1]，还要乘振幅 2，所以值域是 [−1, 2]。',
  't = 2x + π/6 ∈ [π/6, 7π/6]，sin t ∈ [−1/2, 1]，f(x) = 2sin t ∈ [−1, 2]。'
)
const auxTracerRad = computed(() => (auxX.value * Math.PI) / 180)
const auxTracerVal = computed(() => 2 * Math.sin(2 * auxTracerRad.value + Math.PI / 6))
const auxXLabel = computed(() => `${auxX.value}° = ${fmtPi(auxTracerRad.value)}`)
const auxBoundGuides = computed(() => {
  const arr: { y: number; label: string }[] = []
  for (const y of [2, -2]) {
    if (y >= yMin.value && y <= yMax.value) {
      arr.push({ y, label: `y=${fmt(y)}` })
    }
  }
  return arr
})
interface GraphPoint {
  x: number
  y: number
  label: string
  tip: string
  anchor: 'start' | 'middle' | 'end'
  dx: number
  dy: number
}
const auxKeyPoints = computed<GraphPoint[]>(() => {
  const pts: GraphPoint[] = [
    { x: 0, y: 1, label: '(0, 1)', tip: '区间左端点：(0, 1)', anchor: 'start', dx: 8, dy: -8 },
    {
      x: Math.PI / 6,
      y: 2,
      label: '(π/6, 2)',
      tip: '最高点：(π/6, 2)，此时 2x+π/6 = π/2',
      anchor: 'middle',
      dx: 0,
      dy: -10
    },
    {
      x: Math.PI / 2,
      y: -1,
      label: '(π/2, −1)',
      tip: '最低点：(π/2, −1)，此时 2x+π/6 = 7π/6',
      anchor: 'end',
      dx: -4,
      dy: 16
    }
  ]
  return pts.filter(
    (p) => p.x >= xMin.value && p.x <= xMax.value && p.y >= yMin.value && p.y <= yMax.value
  )
})
const auxSteps = [
  '① 二倍角与降幂：2√3 sinx cosx = √3 sin2x，2cos²x − 1 = cos2x，所以 f(x) = √3 sin2x + cos2x。',
  '② 辅助角：f(x) = 2(√3/2 sin2x + 1/2 cos2x) = 2sin(2x + π/6)。振幅 A = 2，ω = 2，最小正周期 T = 2π/2 = π。',
  '③ 单调递增：令 −π/2 + 2kπ ≤ 2x + π/6 ≤ π/2 + 2kπ（k∈Z），解得 −π/3 + kπ ≤ x ≤ π/6 + kπ，所以增区间为 [−π/3+kπ, π/6+kπ]（k∈Z）。',
  '④ 当 x∈[0, π/2] 时，t = 2x + π/6 ∈ [π/6, 7π/6]，sin t ∈ [−1/2, 1]，所以 f(x) = 2sin t ∈ [−1, 2]。',
  '⑤ 最大值 2 在 2x+π/6 = π/2 即 x = π/6 处取得；最小值 −1 在 2x+π/6 = 7π/6 即 x = π/2 处取得。方法：先化为单一正弦型函数，再把整体角换成 t，求周期、单调区间与值域。'
]
function setAuxStep(i: number) {
  const s = clamp(i, 0, auxSteps.length - 1)
  auxStep.value = s
  auxShowParts.value = true
  if (s === 0) auxX.value = 0
  else if (s <= 3) auxX.value = 30
  else auxX.value = 90
}
function fitAuxView() {
  fit({ xMin: -Math.PI / 2, xMax: Math.PI, yMin: -2.5, yMax: 2.5 })
}

/* ================= 例 4：给值求角 ================= */
const ANG_CX = 196
const ANG_CY = 172
const ANG_R = 112
const ANG_A0 = (Math.atan(1 / 2) * 180) / Math.PI
const ANG_B0 = (Math.atan(1 / 3) * 180) / Math.PI
const angAlpha = ref(ANG_A0)
const angBeta = ref(ANG_B0)
const angStep = ref(0)
const angQuiz = makeQuiz(
  [
    { key: 'A', text: 'π/6' },
    { key: 'B', text: 'π/4' },
    { key: 'C', text: 'π/3' },
    { key: 'D', text: '3π/4' }
  ],
  'B',
  '先求出 cos(α+β) = √2/2，再由 α,β∈(0,π/2) 得 α+β∈(0,π)，余弦值为正的角只有 π/4。',
  'cos(α+β) = cosαcosβ − sinαsinβ = √2/2，且 α+β∈(0,π)，所以 α+β = π/4。'
)
const angPoints = computed(() => {
  const a = angAlpha.value
  const b = angBeta.value
  const s = a + b
  return {
    a: pointOn(ANG_CX, ANG_CY, ANG_R, a),
    b: pointOn(ANG_CX, ANG_CY, ANG_R, b),
    s: pointOn(ANG_CX, ANG_CY, ANG_R, s),
    labA: pointOn(ANG_CX, ANG_CY, 84, a),
    labB: pointOn(ANG_CX, ANG_CY, 56, b),
    labS: pointOn(ANG_CX, ANG_CY, 94, s)
  }
})
const angArcs = computed(() => ({
  alpha: arcPath(ANG_CX, ANG_CY, 40, 0, angAlpha.value),
  beta: arcPath(ANG_CX, ANG_CY, 26, 0, angBeta.value),
  sum: arcPath(ANG_CX, ANG_CY, 66, 0, angAlpha.value + angBeta.value)
}))
const angExact = computed(
  () =>
    Math.abs(angAlpha.value - ANG_A0) < 0.02 && Math.abs(angBeta.value - ANG_B0) < 0.02
)
const angVals = computed(() => {
  const a = angAlpha.value
  const b = angBeta.value
  const s = a + b
  const ar = (a * Math.PI) / 180
  const br = (b * Math.PI) / 180
  const sr = (s * Math.PI) / 180
  return {
    a: a.toFixed(1),
    b: b.toFixed(1),
    sum: s.toFixed(2),
    sumRad: ((s * Math.PI) / 180).toFixed(3),
    cosSum: Math.cos(sr).toFixed(4),
    sinSum: Math.sin(sr).toFixed(4),
    rhs: (Math.cos(ar) * Math.cos(br) - Math.sin(ar) * Math.sin(br)).toFixed(4)
  }
})
const angSteps = [
  '① 由 α,β∈(0, π/2) 得 cosα = √(1−sin²α) = √(1−1/5) = 2√5/5，cosβ = √(1−sin²β) = √(1−1/10) = 3√10/10。',
  '② cos(α+β) = cosαcosβ − sinαsinβ = (2√5/5)(3√10/10) − (√5/5)(√10/10) = (6√50 − √50)/50 = 5√50/50 = √2/2。',
  '③ 定范围：α,β∈(0, π/2) ⇒ α+β∈(0, π)。在 (0, π) 内，余弦值为 √2/2 的角只有 π/4，所以 α+β = π/4。',
  '④ 对比：若只求 sin(α+β) = √2/2，在 (0, π) 内 α+β 可能为 π/4 或 3π/4，不能唯一确定；所以给值求角优先选余弦或正切，或先用已知数据缩小角的范围。',
  '⑤ 方法：给值求角三步——求所求角的某个三角函数值；确定角的范围；在该范围内选出唯一角。范围偏大时，先用已知角和特殊角比较缩小范围。'
]
function setAngPreset() {
  angAlpha.value = ANG_A0
  angBeta.value = ANG_B0
}
function setAngStep(i: number) {
  const s = clamp(i, 0, angSteps.length - 1)
  angStep.value = s
  setAngPreset()
}

/* ================= 例 5：化简与证明 ================= */
function fmtNum(v: number | null) {
  if (v === null || !Number.isFinite(v)) return '不存在'
  const n = Math.abs(v) < 5e-5 ? 0 : v
  return n.toFixed(4).replace('-', '−')
}
const SIMP_L = 58
const SIMP_R = 618
const SIMP_T = 26
const SIMP_B = 286
const SIMP_Y_MIN = -0.6
const SIMP_Y_MAX = 2.0
function simpX(x: number) {
  return SIMP_L + (x / (2 * Math.PI)) * (SIMP_R - SIMP_L)
}
function simpY(y: number) {
  return SIMP_B - ((y - SIMP_Y_MIN) / (SIMP_Y_MAX - SIMP_Y_MIN)) * (SIMP_B - SIMP_T)
}
function simplifyOrig(x: number) {
  const s = Math.sin(x)
  const c = Math.cos(x)
  return s * s + Math.sqrt(3) * s * c
}
function simplifySimp(x: number) {
  return 0.5 + Math.sin(2 * x - Math.PI / 6)
}
function simpPath(fn: (x: number) => number) {
  let d = ''
  for (let i = 0; i <= 240; i++) {
    const x = (2 * Math.PI * i) / 240
    d += `${i ? 'L' : 'M'} ${simpX(x).toFixed(1)} ${simpY(fn(x)).toFixed(1)} `
  }
  return d
}
const simplifyOrigPath = simpPath(simplifyOrig)
const simplifySimpPath = simpPath(simplifySimp)
const SIMP_X_TICKS = [
  { x: 0, label: '0' },
  { x: Math.PI / 2, label: 'π/2' },
  { x: Math.PI, label: 'π' },
  { x: (3 * Math.PI) / 2, label: '3π/2' },
  { x: 2 * Math.PI, label: '2π' }
]
const SIMP_Y_TICKS = [0, 0.5, 1, 1.5]
const simplifyDeg = ref(30)
const simplifyStep = ref(0)
const simplifyRad = computed(() => (simplifyDeg.value * Math.PI) / 180)
const simplifyValOrig = computed(() => simplifyOrig(simplifyRad.value))
const simplifyValSimp = computed(() => simplifySimp(simplifyRad.value))
const simplifySin2 = computed(() => Math.sin(2 * simplifyRad.value))
const simplifyCosSq = computed(() => Math.cos(simplifyRad.value) ** 2)
const simplifyTan = computed(() =>
  Math.abs(Math.cos(simplifyRad.value)) < 1e-9 ? null : Math.tan(simplifyRad.value)
)
const simplifyIdLeft = computed(() =>
  Math.abs(simplifyCosSq.value) < 1e-9 ? null : (1 + simplifySin2.value) / simplifyCosSq.value
)
const simplifyIdRight = computed(() =>
  simplifyTan.value === null ? null : (simplifyTan.value + 1) ** 2
)
const simplifyTracer = computed(() => ({
  x: simpX(simplifyRad.value),
  y: simpY(simplifyValOrig.value)
}))
const simplifyCheckText = computed(() =>
  simplifyIdLeft.value === null ? 'α = 90° 或 270° 时分母 cos²α = 0，恒等式不适用' : '左边 = 右边 ✓'
)
const simplifyQuiz = makeQuiz(
  [
    { key: 'A', text: '1/2 + sin(2x − π/6)' },
    { key: 'B', text: '1/2 + sin(2x + π/6)' },
    { key: 'C', text: '1/2 + cos(2x − π/6)' },
    { key: 'D', text: '1 + sin(2x − π/6)' }
  ],
  'A',
  '降幂后是 1/2 − (1/2)cos2x 与 (√3/2)sin2x，提取振幅 1 后为 sin(2x − π/6)，注意中间是减号。',
  'f(x) = (1−cos2x)/2 + (√3/2)sin2x = 1/2 + sin(2x − π/6)。'
)
const simplifySteps = [
  '① 化简方向：看到 sin²x 与 sinx·cosx 同时出现，先用降幂公式与二倍角公式统一成 2x 的一次式：sin²x = (1−cos2x)/2，sinx·cosx = (1/2)sin2x。',
  '② 代入整理：f(x) = (1−cos2x)/2 + √3·(1/2)sin2x = 1/2 + (√3/2)sin2x − (1/2)cos2x。',
  '③ 辅助角：括号内 (√3/2)sin2x − (1/2)cos2x = sin(2x − π/6)（cosφ = √3/2，sinφ = −1/2 ⇒ φ = −π/6），所以 f(x) = 1/2 + sin(2x − π/6)。',
  '④ 证明恒等式：左边 = (sin²α + cos²α + sin2α)/cos²α = (sinα + cosα)²/cos²α = (tanα + 1)² = 右边；每一步都要求 cosα ≠ 0，即 α ≠ π/2 + kπ（k∈Z）。',
  '⑤ 方法提炼：化简与证明从复杂的一边入手，统一函数名、统一角——切化弦、降幂、二倍角、辅助角；证明恒等式常用左右归一或作差，并写明分母不为 0 等成立条件。'
]
function setSimplifyStep(i: number) {
  const s = clamp(i, 0, simplifySteps.length - 1)
  simplifyStep.value = s
  simplifyDeg.value = 30
}


/* ================= 例 6：化简与给值求值（配角法） ================= */
const GIVEN_L = 58
const GIVEN_R = 618
const GIVEN_T = 26
const GIVEN_B = 286
const GIVEN_X_MAX = Math.PI / 2
const GIVEN_Y_MIN = -0.15
const GIVEN_Y_MAX = 1.1
const GIVEN_TARGET = 1 / Math.sqrt(3)
const GIVEN_ALPHA0 = (Math.PI - Math.asin(GIVEN_TARGET) - Math.PI / 3) / 2
function givenX(x: number) {
  return GIVEN_L + (x / GIVEN_X_MAX) * (GIVEN_R - GIVEN_L)
}
function givenY(y: number) {
  return GIVEN_B - ((y - GIVEN_Y_MIN) / (GIVEN_Y_MAX - GIVEN_Y_MIN)) * (GIVEN_B - GIVEN_T)
}
function givenFn(x: number) {
  return Math.sin(2 * x + Math.PI / 3)
}
function givenPath() {
  let d = ''
  for (let i = 0; i <= 240; i++) {
    const x = (GIVEN_X_MAX * i) / 240
    d += `${i ? 'L' : 'M'} ${givenX(x).toFixed(1)} ${givenY(givenFn(x)).toFixed(1)} `
  }
  return d
}
const givenCurvePath = givenPath()
const GIVEN_X_TICKS = [
  { x: 0, label: '0' },
  { x: Math.PI / 6, label: 'π/6' },
  { x: Math.PI / 3, label: 'π/3' },
  { x: Math.PI / 2, label: 'π/2' }
]
const GIVEN_Y_TICKS = [
  { y: 0, label: '0' },
  { y: 0.5, label: '1/2' },
  { y: Math.sqrt(3) / 2, label: '√3/2' },
  { y: 1, label: '1' }
]
const givenDeg = ref((GIVEN_ALPHA0 * 180) / Math.PI)
const givenStep = ref(0)
const givenRad = computed(() => (givenDeg.value * Math.PI) / 180)
const givenF = computed(() => givenFn(givenRad.value))
const givenT = computed(() => 2 * givenRad.value + Math.PI / 3)
const givenTdeg = computed(() => (givenT.value * 180) / Math.PI)
const givenIsTarget = computed(() => Math.abs(givenF.value - GIVEN_TARGET) < 0.01)
const givenPoint = computed(() => ({ x: givenX(givenRad.value), y: givenY(givenF.value) }))
const givenTargetX = givenX(GIVEN_ALPHA0)
const givenQuiz = makeQuiz(
  [
    { key: 'A', text: 'sin(2x + π/3)' },
    { key: 'B', text: 'sin(2x − π/3)' },
    { key: 'C', text: '2sin(2x + π/3)' },
    { key: 'D', text: 'sin(2x + 5π/6)' }
  ],
  'A',
  'cos(x+3π/4) = cos[(x−π/4)+π] = −cos(x−π/4)，乘积化为 −√3 sin(2x−π/2) = √3 cos2x，再与 sin(2x−π/3) 展开合并。',
  'cos(x+3π/4) = −cos(x−π/4)，所以 f(x) = sin(2x−π/3) + √3cos2x = (1/2)sin2x + (√3/2)cos2x = sin(2x+π/3)。'
)
const givenSteps = [
  '① 化简：cos(x+3π/4) = cos[(x−π/4)+π] = −cos(x−π/4)，所以 2√3 sin(x−π/4)cos(x+3π/4) = −√3 sin(2x−π/2) = √3 cos2x。',
  '② 展开：sin(2x−π/3) = (1/2)sin2x − (√3/2)cos2x，所以 f(x) = (1/2)sin2x + (√3/2)cos2x = sin(2x+π/3)。于是 f(π/3) = sin(2π/3+π/3) = sinπ = 0。',
  '③ 由 f(α) = √3/3 得 sin(2α+π/3) = √3/3；α 为锐角，α∈(0, π/2) ⇒ 2α+π/3∈(π/3, 4π/3)。',
  '④ 定范围与符号：在 (π/3, 4π/3) 内，sin(2α+π/3) = √3/3 < √3/2，结合正弦图像可知 2α+π/3∈(2π/3, π)，此时 cos(2α+π/3) = −√(1−1/3) = −√6/3。',
  '⑤ 配角：2α = (2α+π/3) − π/3，所以 sin2α = sin(2α+π/3)cos(π/3) − cos(2α+π/3)sin(π/3) = (√3/3)(1/2) − (−√6/3)(√3/2) = (√3+3√2)/6。'
]
function setGivenStep(i: number) {
  const s = clamp(i, 0, givenSteps.length - 1)
  givenStep.value = s
  givenDeg.value = (GIVEN_ALPHA0 * 180) / Math.PI
}

/* ================= 例 7：公式变形与整体代换（切化弦） ================= */
const deformStep = ref(0)
const deformQuiz = makeQuiz(
  [
    { key: 'A', text: '−3m' },
    { key: 'B', text: '−m/3' },
    { key: 'C', text: 'm/3' },
    { key: 'D', text: '3m' }
  ],
  'A',
  'tanαtanβ = 2 等价于 sinαsinβ = 2cosαcosβ；由 cos(α+β) = cosαcosβ − sinαsinβ = m 求出两个整体，再代入 cos(α−β) 的展开式。',
  'cosαcosβ = −m，sinαsinβ = −2m，所以 cos(α−β) = cosαcosβ + sinαsinβ = −3m。'
)
const deformSteps = [
  '① 切化弦：tanαtanβ = (sinαsinβ)/(cosαcosβ) = 2，所以 sinαsinβ = 2cosαcosβ（由正切有意义知 cosαcosβ ≠ 0）。',
  '② 代入两角和的余弦：cos(α+β) = cosαcosβ − sinαsinβ = cosαcosβ − 2cosαcosβ = −cosαcosβ = m，所以 cosαcosβ = −m，sinαsinβ = −2m。',
  '③ 代入两角差的余弦：cos(α−β) = cosαcosβ + sinαsinβ = (−m) + (−2m) = −3m，选 A。',
  '④ 整体视角：设 cosαcosβ = x，则 sinαsinβ = 2x；由 x − 2x = m 得 x = −m，于是 cos(α−β) = x + 2x = 3x = −3m。',
  '⑤ 方法：条件中同时出现 tanαtanβ 与 cos(α±β) 时，先切化弦，把 cosαcosβ 与 sinαsinβ 当作两个整体，联立和角、差角的展开式用方程思想整体代换，不必单独求 α、β。'
]
function setDeformStep(i: number) {
  deformStep.value = clamp(i, 0, deformSteps.length - 1)
}

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('trig-identity-coach', tab.value, 5))
function onNarrationStart() {
  if (tab.value === 'sumdiff') setSumStep(0)
  else if (tab.value === 'double') setDoubleStep(0)
  else if (tab.value === 'auxiliary') setAuxStep(0)
  else if (tab.value === 'angle') setAngStep(0)
  else setSimplifyStep(0)
}
function onNarrationStep(step: number) {
  const s = clamp(step, 0, 4)
  if (tab.value === 'sumdiff') setSumStep(s)
  else if (tab.value === 'double') setDoubleStep(s)
  else if (tab.value === 'auxiliary') setAuxStep(s)
  else if (tab.value === 'angle') setAngStep(s)
  else setSimplifyStep(s)
}
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">三角恒等变换 · 例题精讲</span>
      <span class="sub">两角和差、二倍角、辅助角、给值求角、化简证明、给值求值、公式变形</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'sumdiff' }" @click="tab = 'sumdiff'">例 1 · 两角和差</button>
      <button :class="{ on: tab === 'double' }" @click="tab = 'double'">例 2 · 二倍角</button>
      <button :class="{ on: tab === 'auxiliary' }" @click="tab = 'auxiliary'">例 3 · 辅助角与性质</button>
      <button :class="{ on: tab === 'angle' }" @click="tab = 'angle'">例 4 · 给值求角</button>
      <button :class="{ on: tab === 'simplify' }" @click="tab = 'simplify'">例 5 · 化简与证明</button>
      <button :class="{ on: tab === 'given' }" @click="tab = 'given'">例 6 · 给值求值</button>
      <button :class="{ on: tab === 'deform' }" @click="tab = 'deform'">例 7 · 公式变形</button>
    </div>

    <NarrationButton
      v-if="tab === 'sumdiff' || tab === 'double' || tab === 'auxiliary' || tab === 'angle'"
      :srcs="narrationSrcs"
      @start="onNarrationStart"
      @step="onNarrationStep"
    />

    <!-- ============ 例 1：两角和差 ============ -->
    <template v-if="tab === 'sumdiff'">
      <div class="qbox">
        <div class="qtitle">
          例 1 求 cos15°、sin15°、tan15° 的值，并计算 cos75°cos15° + sin75°sin15°。
        </div>
        <div class="quiz-title">自测：cos15° =（　）</div>
        <div class="picks opts">
          <button
            v-for="o in sumQuiz.options"
            :key="o.key"
            :class="{ on: sumQuiz.sel === o.key }"
            @click="pickQuiz(sumQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!sumQuiz.sel" @click="sumQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="sumQuiz.checked"
          class="row"
          :class="sumQuiz.sel === sumQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ sumQuiz.sel === sumQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${sumQuiz.answer}` }}</b>
          <span>{{ sumQuiz.sel === sumQuiz.answer ? sumQuiz.rightTip : sumQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">单位圆上两半径的夹角：α − β；cos(α−β) = cosαcosβ + sinαsinβ</div>
      <div class="picks">
        <button :class="{ on: sumAlphaDeg === 45 && sumBetaDeg === 30 }" @click="setSumPreset(45, 30)">
          45° 与 30°（例 1）
        </button>
        <button :class="{ on: sumAlphaDeg === 75 && sumBetaDeg === 15 }" @click="setSumPreset(75, 15)">
          75° 与 15°（逆用公式）
        </button>
      </div>
      <svg viewBox="0 0 640 340" role="img" aria-label="两角差余弦公式单位圆演示">
        <line :x1="SUM_CX - SUM_R - 28" :y1="SUM_CY" :x2="SUM_CX + SUM_R + 34" :y2="SUM_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="SUM_CX" :y1="SUM_CY + SUM_R + 24" :x2="SUM_CX" :y2="SUM_CY - SUM_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="SUM_CX + SUM_R + 38" :y="SUM_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="SUM_CX + 6" :y="SUM_CY - SUM_R - 26" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="SUM_CX" :cy="SUM_CY" :r="SUM_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 角弧 -->
        <path :d="sumArcs.alpha" fill="none" stroke="#60a5fa" stroke-width="2.4" />
        <path :d="sumArcs.beta" fill="none" stroke="#f472b6" stroke-width="2.4" />
        <path :d="sumArcs.diff" fill="none" stroke="#fbbf24" stroke-width="2.6" />
        <!-- 半径 -->
        <line :x1="SUM_CX" :y1="SUM_CY" :x2="sumPts.a.x" :y2="sumPts.a.y" stroke="#60a5fa" stroke-width="2.5" />
        <line :x1="SUM_CX" :y1="SUM_CY" :x2="sumPts.b.x" :y2="sumPts.b.y" stroke="#f472b6" stroke-width="2.5" />
        <!-- 点 -->
        <circle :cx="sumPts.a.x" :cy="sumPts.a.y" r="6" fill="#60a5fa" />
        <circle :cx="sumPts.b.x" :cy="sumPts.b.y" r="6" fill="#f472b6" />
        <circle :cx="SUM_CX" :cy="SUM_CY" r="3.5" fill="#94a3b8" />
        <text :x="SUM_CX + 8" :y="SUM_CY + 18" font-size="11" fill="#94a3b8">O</text>
        <text :x="sumLabels.a.x" :y="sumLabels.a.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="#93c5fd">α</text>
        <text :x="sumLabels.b.x" :y="sumLabels.b.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="#fbcfe8">β</text>
        <text :x="sumLabels.diff.x" :y="sumLabels.diff.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24">α−β</text>
        <!-- 右侧信息 -->
        <text x="352" y="48" font-size="13" font-weight="700" fill="#93c5fd">cos(α−β) = cosαcosβ + sinαsinβ</text>
        <text x="352" y="82" font-size="12" fill="#cbd5e1">α = {{ sumVals.alpha }}，β = {{ sumVals.beta }}，α−β = {{ sumVals.diff }}</text>
        <text x="352" y="110" font-size="12" fill="#cbd5e1">Pα = (cosα, sinα) = {{ sumVals.pa }}</text>
        <text x="352" y="134" font-size="12" fill="#cbd5e1">Pβ = (cosβ, sinβ) = {{ sumVals.pb }}</text>
        <text x="352" y="170" font-size="12" fill="#cbd5e1">直接计算：cos(α−β) = {{ sumVals.cosDiff }}</text>
        <text x="352" y="194" font-size="12" fill="#cbd5e1">右边公式：cosαcosβ + sinαsinβ = {{ sumVals.rhs }}</text>
        <text x="352" y="228" font-size="13" font-weight="700" :fill="sumVals.same ? '#86efac' : '#fca5a5'">
          {{ sumVals.same ? '✓ 两种算法结果相同' : '✗ 结果不一致' }}
        </text>
        <text x="352" y="268" font-size="11" fill="#94a3b8">Pα、Pβ 是单位圆上角 α、β 的终边与圆的交点。</text>
        <text x="352" y="286" font-size="11" fill="#94a3b8">两条半径的夹角就是 α−β，</text>
        <text x="352" y="304" font-size="11" fill="#94a3b8">所以 cos(α−β) 等于两条半径向量的数量积。</text>
      </svg>
      <div class="readout">
        <span>α = {{ sumVals.alpha }}</span>
        <span>β = {{ sumVals.beta }}</span>
        <span>α − β = {{ sumVals.diff }}</span>
        <span class="ok-text">cos(α−β) = {{ sumVals.cosDiff }}</span>
        <span class="ok-text">cosαcosβ + sinαsinβ = {{ sumVals.rhs }}</span>
      </div>
      <div class="sliders">
        <label><span>探索：α = {{ sumAlphaDeg }}°</span><input v-model.number="sumAlphaDeg" type="range" min="15" max="75" step="1" /></label>
        <label><span>探索：β = {{ sumBetaDeg }}°</span><input v-model.number="sumBetaDeg" type="range" min="15" max="75" step="1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>cos15° = (√6+√2)/4，sin15° = (√6−√2)/4，tan15° = 2−√3；cos75°cos15° + sin75°sin15° = 1/2。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          cos15° = cos(45°−30°) = cos45°cos30° + sin45°sin30° = √2/2·√3/2 + √2/2·1/2 = (√6+√2)/4。<br />
          sin15° = sin(45°−30°) = sin45°cos30° − cos45°sin30° = (√6−√2)/4。<br />
          tan15° = sin15°/cos15° = (√6−√2)/(√6+√2) = 2−√3；或 tan(45°−30°) = (1−√3/3)/(1+√3/3) = 2−√3。<br />
          逆用：cos75°cos15° + sin75°sin15° = cos(75°−15°) = cos60° = 1/2。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in sumSteps" :key="s" class="step" :class="{ active: i === sumStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="sumStep === 0" @click="setSumStep(sumStep - 1)">上一步</button>
        <button :disabled="sumStep >= sumSteps.length - 1" @click="setSumStep(sumStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>非特殊角拆成两个特殊角的和或差（15°=45°−30°，75°=45°+30°）；两角差公式“余余 + 正正”，两角和公式“余余 − 正正”，正弦“正余 ± 余正”；逆用公式要先辨认结构；用正切公式时分母 1∓tanαtanβ 不能为 0。</span>
      </div>
    </template>

    <!-- ============ 例 2：二倍角 ============ -->
    <template v-else-if="tab === 'double'">
      <div class="qbox">
        <div class="qtitle">
          例 2 已知 sinα = 3/5，且 α∈(π/2, π)。<br />
          （1）求 sin2α、cos2α、tan2α；<br />
          （2）求 sin(2α + π/4) 的值。
        </div>
        <div class="quiz-title">自测：tan2α =（　）</div>
        <div class="picks opts">
          <button
            v-for="o in doubleQuiz.options"
            :key="o.key"
            :class="{ on: doubleQuiz.sel === o.key }"
            @click="pickQuiz(doubleQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!doubleQuiz.sel" @click="doubleQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="doubleQuiz.checked"
          class="row"
          :class="doubleQuiz.sel === doubleQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ doubleQuiz.sel === doubleQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${doubleQuiz.answer}` }}</b>
          <span>{{ doubleQuiz.sel === doubleQuiz.answer ? doubleQuiz.rightTip : doubleQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">sin2α = 2sinαcosα，cos2α = cos²α − sin²α，tan2α = 2tanα/(1−tan²α)</div>
      <div class="picks">
        <button :class="{ on: doubleIsPreset }" @click="doubleDeg = DOUBLE_DEG">回到例 2（sinα = 3/5）</button>
        <button :class="{ on: doubleShowQ }" @click="doubleShowQ = !doubleShowQ">
          {{ doubleShowQ ? '隐藏' : '显示' }}角 2α 的终边
        </button>
      </div>
      <svg viewBox="0 0 640 340" role="img" aria-label="二倍角单位圆动画">
        <line :x1="D_CX - D_R - 28" :y1="D_CY" :x2="D_CX + D_R + 34" :y2="D_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="D_CX" :y1="D_CY + D_R + 24" :x2="D_CX" :y2="D_CY - D_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="D_CX + D_R + 38" :y="D_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="D_CX + 6" :y="D_CY - D_R - 26" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="D_CX" :cy="D_CY" :r="D_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 角弧 -->
        <path :d="doubleArcA" fill="none" stroke="#60a5fa" stroke-width="2.4" />
        <path v-if="doubleShowQ" :d="doubleArc2" fill="none" stroke="#fbbf24" stroke-width="2.4" />
        <!-- 半径 -->
        <line :x1="D_CX" :y1="D_CY" :x2="doubleP.x" :y2="doubleP.y" stroke="#60a5fa" stroke-width="2.5" />
        <line v-if="doubleShowQ" :x1="D_CX" :y1="D_CY" :x2="doubleQ.x" :y2="doubleQ.y" stroke="#fbbf24" stroke-width="2.5" />
        <!-- 点 -->
        <circle :cx="doubleP.x" :cy="doubleP.y" r="6" fill="#60a5fa" />
        <circle v-if="doubleShowQ" :cx="doubleQ.x" :cy="doubleQ.y" r="6" fill="#fbbf24" />
        <circle :cx="D_CX" :cy="D_CY" r="3.5" fill="#94a3b8" />
        <text :x="D_CX + 8" :y="D_CY + 18" font-size="11" fill="#94a3b8">O</text>
        <text :x="doubleP.x + 8" :y="doubleP.y - 10" font-size="12" font-weight="700" fill="#93c5fd">P（角 α）</text>
        <text
          v-if="doubleShowQ"
          :x="doubleQ.x + 8"
          :y="doubleQ.y + 18"
          font-size="12"
          font-weight="700"
          fill="#fbbf24"
        >Q（角 2α）</text>
        <!-- 右侧信息 -->
        <text x="352" y="48" font-size="13" font-weight="700" fill="#93c5fd">当前 α = {{ doubleVals.deg }}，2α = {{ doubleVals.deg2 }}</text>
        <text x="352" y="82" font-size="12" fill="#cbd5e1">sinα ≈ {{ doubleVals.sin }}，cosα ≈ {{ doubleVals.cos }}</text>
        <text x="352" y="110" font-size="12" fill="#cbd5e1">sin2α = 2sinαcosα ≈ {{ doubleVals.sin2 }}</text>
        <text x="352" y="138" font-size="12" fill="#cbd5e1">cos2α = cos²α − sin²α ≈ {{ doubleVals.cos2 }}</text>
        <text x="352" y="166" font-size="12" fill="#cbd5e1">tan2α = sin2α/cos2α ≈ {{ doubleVals.tan2 }}</text>
        <text x="352" y="194" font-size="12" fill="#cbd5e1">sin(2α+π/4) ≈ {{ doubleVals.sinSum }}</text>
        <text x="352" y="230" font-size="11" fill="#94a3b8">点 P 是角 α 的终边与单位圆的交点；</text>
        <text x="352" y="248" font-size="11" fill="#94a3b8">把角 α 的终边再逆时针旋转 α，</text>
        <text x="352" y="266" font-size="11" fill="#94a3b8">得到角 2α 的终边与单位圆交点 Q。</text>
        <text x="352" y="292" font-size="11" fill="#94a3b8">拖动下方滑块，观察二倍角点 Q 的轨迹。</text>
      </svg>
      <div class="readout">
        <template v-if="doubleIsPreset">
          <span>sinα = 3/5，cosα = −4/5</span>
          <span>sin2α = −24/25</span>
          <span>cos2α = 7/25</span>
          <span>tan2α = −24/7</span>
          <span class="ok-text">sin(2α+π/4) = −17√2/50</span>
        </template>
        <template v-else>
          <span>sinα ≈ {{ doubleVals.sin }}</span>
          <span>cosα ≈ {{ doubleVals.cos }}</span>
          <span>sin2α ≈ {{ doubleVals.sin2 }}</span>
          <span>cos2α ≈ {{ doubleVals.cos2 }}</span>
          <span>tan2α ≈ {{ doubleVals.tan2 }}</span>
        </template>
      </div>
      <div class="sliders">
        <label><span>探索：α = {{ doubleDeg.toFixed(1) }}°</span><input v-model.number="doubleDeg" type="range" min="95" max="175" step="0.5" @input="doubleShowQ = true" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）sin2α = −24/25，cos2α = 7/25，tan2α = −24/7；（2）sin(2α+π/4) = −17√2/50。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          因为 α∈(π/2, π)，sinα = 3/5，所以 cosα = −√(1−9/25) = −4/5。<br />
          sin2α = 2sinαcosα = 2×(3/5)×(−4/5) = −24/25。<br />
          cos2α = cos²α − sin²α = 16/25 − 9/25 = 7/25（也可由 1−2sin²α 或 2cos²α−1 得到）。<br />
          tan2α = sin2α/cos2α = (−24/25)/(7/25) = −24/7。<br />
          sin(2α+π/4) = sin2αcos(π/4) + cos2αsin(π/4) = (−24/25 + 7/25)·√2/2 = −17√2/50。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in doubleSteps" :key="s" class="step" :class="{ active: i === doubleStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="doubleStep === 0" @click="setDoubleStep(doubleStep - 1)">上一步</button>
        <button :disabled="doubleStep >= doubleSteps.length - 1" @click="setDoubleStep(doubleStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>二倍角公式“升角、降幂”：sin2α = 2sinαcosα，cos2α 有三种形式，按已知条件选最省的一种；tan2α = 2tanα/(1−tan²α)。已知 sinα 求 cosα 先由象限定符号；求 sin(2α+φ) 把 2α 看成整体再用和角公式。</span>
      </div>
    </template>

    <!-- ============ 例 3：辅助角公式与函数性质 ============ -->
    <template v-else-if="tab === 'auxiliary'">
      <div class="qbox">
        <div class="qtitle">
          例 3 已知函数 f(x) = 2√3 sinx cosx + 2cos²x − 1。<br />
          （1）求 f(x) 的最小正周期；（2）求 f(x) 的单调递增区间；（3）求 f(x) 在 [0, π/2] 上的值域。
        </div>
        <div class="quiz-title">自测：f(x) 在 [0, π/2] 上的值域是（　）</div>
        <div class="picks opts">
          <button
            v-for="o in auxQuiz.options"
            :key="o.key"
            :class="{ on: auxQuiz.sel === o.key }"
            @click="pickQuiz(auxQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!auxQuiz.sel" @click="auxQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="auxQuiz.checked"
          class="row"
          :class="auxQuiz.sel === auxQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ auxQuiz.sel === auxQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${auxQuiz.answer}` }}</b>
          <span>{{ auxQuiz.sel === auxQuiz.answer ? auxQuiz.rightTip : auxQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">
        f(x) = √3 sin2x + cos2x = 2sin(2x + π/6)；振幅 2，周期 π
      </div>
      <div class="picks">
        <button :class="{ on: auxShowParts }" @click="auxShowParts = !auxShowParts">
          {{ auxShowParts ? '隐藏' : '显示' }}分解曲线 √3sin2x 与 cos2x
        </button>
        <button :class="{ on: auxX === 0 }" @click="auxX = 0">x = 0</button>
        <button :class="{ on: auxX === 30 }" @click="auxX = 30">x = π/6（最高点）</button>
        <button :class="{ on: auxX === 90 }" @click="auxX = 90">x = π/2（最低点）</button>
      </div>
      <svg
        class="graph-svg"
        :class="{ dragging }"
        :viewBox="`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`"
        role="img"
        aria-label="辅助角公式与三角函数图像"
        @wheel.prevent="onWheel"
        @pointerdown="onPanStart"
        @pointermove="onPanMove"
        @pointerup="onPanEnd"
        @pointercancel="onPanEnd"
      >
        <!-- 方格 -->
        <g stroke="#1e293b" stroke-width="1">
          <line v-for="t in auxXTicks" :key="'v' + t" :x1="px(t)" :y1="GRAPH_PLOT.top" :x2="px(t)" :y2="GRAPH_PLOT.bottom" />
          <line v-for="t in auxYTicks" :key="'h' + t" :x1="GRAPH_PLOT.left" :y1="py(t)" :x2="GRAPH_PLOT.right" :y2="py(t)" />
        </g>
        <!-- 区间 [0, π/2] 高亮 -->
        <rect
          :x="px(0)"
          :y="GRAPH_PLOT.top"
          :width="Math.max(0, px(Math.PI / 2) - px(0))"
          :height="GRAPH_PLOT.bottom - GRAPH_PLOT.top"
          fill="#fbbf24"
          opacity="0.1"
        />
        <!-- 坐标轴 -->
        <line :x1="GRAPH_PLOT.left" :y1="auxAxisY" :x2="GRAPH_PLOT.right" :y2="auxAxisY" stroke="#64748b" stroke-width="1.5" />
        <line :x1="auxAxisX" :y1="GRAPH_PLOT.top" :x2="auxAxisX" :y2="GRAPH_PLOT.bottom" stroke="#64748b" stroke-width="1.5" />
        <!-- 刻度 -->
        <g font-size="10" fill="#94a3b8">
          <text
            v-for="t in auxXTicks"
            :key="'xt' + t"
            :x="px(t)"
            :y="Math.min(GRAPH_PLOT.bottom - 2, auxAxisY + 14)"
            text-anchor="middle"
          >{{ fmtPi(t) }}</text>
          <text
            v-for="t in auxYTicks"
            :key="'yt' + t"
            :x="auxAxisX - 6"
            :y="py(t) + 3"
            text-anchor="end"
          >{{ fmt(t) }}</text>
        </g>
        <text :x="GRAPH_PLOT.right + 4" :y="auxAxisY + 4" font-size="11" fill="#94a3b8">x</text>
        <text :x="auxAxisX + 5" :y="GRAPH_PLOT.top + 2" font-size="11" fill="#94a3b8">y</text>
        <!-- 振幅边界 -->
        <g v-for="g in auxBoundGuides" :key="'bound' + g.y">
          <line
            :x1="GRAPH_PLOT.left"
            :y1="py(g.y)"
            :x2="GRAPH_PLOT.right"
            :y2="py(g.y)"
            stroke="#fbbf24"
            stroke-width="1.3"
            stroke-dasharray="5 4"
          >
            <title>振幅边界：{{ g.label }}</title>
          </line>
          <text :x="GRAPH_PLOT.right - 4" :y="py(g.y) - 4" font-size="10" fill="#fbbf24" text-anchor="end">{{ g.label }}</text>
        </g>
        <!-- 分解曲线 -->
        <template v-if="auxShowParts">
          <path :d="auxPartSin" fill="none" stroke="#34d399" stroke-width="1.8" stroke-dasharray="6 4">
            <title>分解曲线：y = √3 sin2x</title>
          </path>
          <path :d="auxPartCos" fill="none" stroke="#f472b6" stroke-width="1.8" stroke-dasharray="3 4">
            <title>分解曲线：y = cos2x</title>
          </path>
        </template>
        <!-- 主曲线 -->
        <path :d="auxMainPath" fill="none" stroke="#60a5fa" stroke-width="3">
          <title>f(x) = 2sin(2x + π/6)</title>
        </path>
        <!-- 关键点 -->
        <g v-for="p in auxKeyPoints" :key="p.tip">
          <circle :cx="px(p.x)" :cy="py(p.y)" r="5" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5">
            <title>{{ p.tip }}</title>
          </circle>
          <text
            :x="px(p.x) + p.dx"
            :y="py(p.y) + p.dy"
            :text-anchor="p.anchor"
            font-size="10.5"
            fill="#fbbf24"
          >{{ p.label }}</text>
        </g>
        <!-- 当前动点 -->
        <line
          :x1="px(auxTracerRad)"
          :y1="auxAxisY"
          :x2="px(auxTracerRad)"
          :y2="py(auxTracerVal)"
          stroke="#fbbf24"
          stroke-width="1.4"
          stroke-dasharray="4 4"
        />
        <circle :cx="px(auxTracerRad)" :cy="py(auxTracerVal)" r="6.5" fill="#fde68a" stroke="#f59e0b" stroke-width="2">
          <title>当前点：x = {{ auxXLabel }}，f(x) ≈ {{ auxTracerVal.toFixed(3) }}</title>
        </circle>
      </svg>
      <GraphZoomBar
        :zoom="zoom"
        @zoom-in="zoomIn"
        @zoom-out="zoomOut"
        @reset="reset"
        @fit="fitAuxView"
      />
      <div class="readout">
        <span>f(x) = 2sin(2x + π/6)</span>
        <span>当前 x = {{ auxXLabel }}</span>
        <span>f(x) ≈ {{ auxTracerVal.toFixed(3) }}</span>
        <span>A = 2，ω = 2，T = π</span>
        <span class="ok-text">在 [0, π/2] 上的值域：[−1, 2]</span>
      </div>
      <div class="sliders">
        <label><span>区间 [0, π/2] 上取点：x = {{ auxX }}°</span><input v-model.number="auxX" type="range" min="0" max="90" step="1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）T = π；（2）单调递增区间为 [−π/3+kπ, π/6+kπ]（k∈Z）；（3）值域为 [−1, 2]。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          f(x) = 2√3 sinx cosx + 2cos²x − 1 = √3 sin2x + cos2x = 2(√3/2 sin2x + 1/2 cos2x) = 2sin(2x + π/6)。<br />
          （1）ω = 2，最小正周期 T = 2π/2 = π。<br />
          （2）令 −π/2 + 2kπ ≤ 2x + π/6 ≤ π/2 + 2kπ（k∈Z），得 −2π/3 + 2kπ ≤ 2x ≤ π/3 + 2kπ，即 −π/3 + kπ ≤ x ≤ π/6 + kπ（k∈Z）。<br />
          （3）当 x∈[0, π/2] 时，2x + π/6∈[π/6, 7π/6]，sin(2x+π/6)∈[−1/2, 1]，所以 f(x)∈[−1, 2]。最大值为 2（x = π/6），最小值为 −1（x = π/2）。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in auxSteps" :key="s" class="step" :class="{ active: i === auxStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="auxStep === 0" @click="setAuxStep(auxStep - 1)">上一步</button>
        <button :disabled="auxStep >= auxSteps.length - 1" @click="setAuxStep(auxStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>asinx + bcosx = √(a²+b²)sin(x+φ)（tanφ = b/a，φ 所在象限由点 (a,b) 确定）；看到 sin2x、cos2x 同时出现先想二倍角与降幂，再想辅助角化成单一正弦型，最后把整体角当作新元求周期、单调区间与值域。</span>
      </div>
    </template>

    <!-- ============ 例 4：给值求角 ============ -->
    <template v-else-if="tab === 'angle'">
      <div class="qbox">
        <div class="qtitle">
          例 4 已知 α,β∈(0, π/2)，sinα = √5/5，sinβ = √10/10，求 α + β 的值。
        </div>
        <div class="quiz-title">自测：α + β =（　）</div>
        <div class="picks opts">
          <button
            v-for="o in angQuiz.options"
            :key="o.key"
            :class="{ on: angQuiz.sel === o.key }"
            @click="pickQuiz(angQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!angQuiz.sel" @click="angQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="angQuiz.checked"
          class="row"
          :class="angQuiz.sel === angQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ angQuiz.sel === angQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${angQuiz.answer}` }}</b>
          <span>{{ angQuiz.sel === angQuiz.answer ? angQuiz.rightTip : angQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">先求 cos(α+β)，再由 α+β∈(0, π) 确定唯一的角</div>
      <div class="picks">
        <button :class="{ on: angExact }" @click="setAngPreset">回到例 4（α+β = π/4）</button>
      </div>
      <svg viewBox="0 0 640 340" role="img" aria-label="给值求角单位圆演示">
        <line :x1="ANG_CX - ANG_R - 28" :y1="ANG_CY" :x2="ANG_CX + ANG_R + 34" :y2="ANG_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="ANG_CX" :y1="ANG_CY + ANG_R + 24" :x2="ANG_CX" :y2="ANG_CY - ANG_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="ANG_CX + ANG_R + 38" :y="ANG_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="ANG_CX + 6" :y="ANG_CY - ANG_R - 26" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="ANG_CX" :cy="ANG_CY" :r="ANG_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 角弧 -->
        <path :d="angArcs.alpha" fill="none" stroke="#60a5fa" stroke-width="2.4" />
        <path :d="angArcs.beta" fill="none" stroke="#f472b6" stroke-width="2.4" />
        <path :d="angArcs.sum" fill="none" stroke="#fbbf24" stroke-width="2.6" />
        <!-- 半径 -->
        <line :x1="ANG_CX" :y1="ANG_CY" :x2="angPoints.a.x" :y2="angPoints.a.y" stroke="#60a5fa" stroke-width="2.3" />
        <line :x1="ANG_CX" :y1="ANG_CY" :x2="angPoints.b.x" :y2="angPoints.b.y" stroke="#f472b6" stroke-width="2.3" />
        <line :x1="ANG_CX" :y1="ANG_CY" :x2="angPoints.s.x" :y2="angPoints.s.y" stroke="#fbbf24" stroke-width="3" />
        <!-- 点 -->
        <circle :cx="angPoints.a.x" :cy="angPoints.a.y" r="5" fill="#60a5fa" />
        <circle :cx="angPoints.b.x" :cy="angPoints.b.y" r="5" fill="#f472b6" />
        <circle :cx="angPoints.s.x" :cy="angPoints.s.y" r="6.5" fill="#fbbf24" stroke="#0b1220" stroke-width="1.5" />
        <circle :cx="ANG_CX" :cy="ANG_CY" r="3.5" fill="#94a3b8" />
        <text :x="ANG_CX + 8" :y="ANG_CY + 18" font-size="11" fill="#94a3b8">O</text>
        <text :x="angPoints.labA.x" :y="angPoints.labA.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="#93c5fd">α</text>
        <text :x="angPoints.labB.x" :y="angPoints.labB.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="#fbcfe8">β</text>
        <text :x="angPoints.labS.x" :y="angPoints.labS.y - 4" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24">α+β</text>
        <!-- 右侧信息 -->
        <text x="352" y="48" font-size="13" font-weight="700" fill="#93c5fd">cos(α+β) = cosαcosβ − sinαsinβ</text>
        <text x="352" y="82" font-size="12" fill="#cbd5e1">α ≈ {{ angVals.a }}°，β ≈ {{ angVals.b }}°</text>
        <text x="352" y="108" font-size="12" fill="#fbbf24">α + β ≈ {{ angVals.sum }}° ≈ {{ angVals.sumRad }} rad</text>
        <text x="352" y="140" font-size="12" fill="#cbd5e1">公式右边 ≈ {{ angVals.rhs }}</text>
        <text x="352" y="164" font-size="12" fill="#86efac">cos(α+β) ≈ {{ angVals.cosSum }}</text>
        <text x="352" y="188" font-size="12" fill="#cbd5e1">sin(α+β) ≈ {{ angVals.sinSum }}</text>
        <text x="352" y="226" font-size="11" fill="#94a3b8">从 x 轴正半轴出发，先旋转角 α，</text>
        <text x="352" y="244" font-size="11" fill="#94a3b8">再逆时针旋转角 β，终边对应角 α+β。</text>
        <text x="352" y="270" font-size="11" fill="#94a3b8">α、β∈(0, π/2) 时 α+β∈(0, π)，</text>
        <text x="352" y="288" font-size="11" fill="#94a3b8">再由余弦值就能唯一确定角。</text>
      </svg>
      <div class="readout">
        <template v-if="angExact">
          <span>sinα = √5/5，cosα = 2√5/5</span>
          <span>sinβ = √10/10，cosβ = 3√10/10</span>
          <span>cos(α+β) = √2/2</span>
          <span>α+β ∈ (0, π)</span>
          <span class="ok-text">α + β = π/4</span>
        </template>
        <template v-else>
          <span>α ≈ {{ angVals.a }}°</span>
          <span>β ≈ {{ angVals.b }}°</span>
          <span>α + β ≈ {{ angVals.sum }}°</span>
          <span>cos(α+β) ≈ {{ angVals.cosSum }}</span>
          <span>sin(α+β) ≈ {{ angVals.sinSum }}</span>
        </template>
      </div>
      <div class="sliders">
        <label><span>探索：α = {{ angAlpha.toFixed(1) }}°</span><input v-model.number="angAlpha" type="range" min="5" max="80" step="0.5" /></label>
        <label><span>探索：β = {{ angBeta.toFixed(1) }}°</span><input v-model.number="angBeta" type="range" min="5" max="80" step="0.5" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>α + β = π/4。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          因为 α,β∈(0, π/2)，所以 cosα = √(1−1/5) = 2√5/5，cosβ = √(1−1/10) = 3√10/10。<br />
          cos(α+β) = cosαcosβ − sinαsinβ = (2√5/5)(3√10/10) − (√5/5)(√10/10) = (6√50 − √50)/50 = 5√50/50 = √2/2。<br />
          又 α+β∈(0, π)，在这个范围内余弦值为 √2/2 的角只有 π/4，所以 α+β = π/4。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in angSteps" :key="s" class="step" :class="{ active: i === angStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="angStep === 0" @click="setAngStep(angStep - 1)">上一步</button>
        <button :disabled="angStep >= angSteps.length - 1" @click="setAngStep(angStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>给值求角三步：求所求角的某个三角函数值 → 确定角的范围 → 在范围内取唯一角。先缩范围（如 α,β∈(0,π/2) ⇒ α+β∈(0,π)）；只用 sin 定角可能有两解，常用 cos 或 tan 定角，必要时比较角与特殊角的大小进一步缩小范围。</span>
      </div>
    </template>

    <!-- ============ 例 5：化简与证明 ============ -->
    <template v-else-if="tab === 'simplify'">
      <div class="qbox">
        <div class="qtitle">
          例 5 （1）化简：f(x) = sin²x + √3 sinx cosx；<br />
          （2）证明：(1 + sin2α) / cos²α = (tanα + 1)²（cosα ≠ 0）。
        </div>
        <div class="quiz-title">自测：f(x) 化简后的结果是（　）</div>
        <div class="picks opts">
          <button
            v-for="o in simplifyQuiz.options"
            :key="o.key"
            :class="{ on: simplifyQuiz.sel === o.key }"
            @click="pickQuiz(simplifyQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!simplifyQuiz.sel" @click="simplifyQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="simplifyQuiz.checked"
          class="row"
          :class="simplifyQuiz.sel === simplifyQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ simplifyQuiz.sel === simplifyQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${simplifyQuiz.answer}` }}</b>
          <span>{{ simplifyQuiz.sel === simplifyQuiz.answer ? simplifyQuiz.rightTip : simplifyQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">
        f(x) = sin²x + √3sinxcosx = 1/2 + sin(2x − π/6)；(1+sin2α)/cos²α = (tanα+1)²
      </div>
      <div class="picks">
        <button :class="{ on: simplifyDeg === 30 }" @click="simplifyDeg = 30">回到例 5（α = 30°）</button>
      </div>
      <svg class="simplify-svg" viewBox="0 0 640 340" role="img" aria-label="化简与证明：原式与化简式曲线重合演示">
        <!-- 网格 -->
        <g class="simp-grid" stroke="#334155" stroke-width="1">
          <line
            v-for="t in SIMP_X_TICKS"
            :key="'gx' + t.label"
            :x1="simpX(t.x)"
            :y1="SIMP_T"
            :x2="simpX(t.x)"
            :y2="SIMP_B"
          />
          <line
            v-for="t in SIMP_Y_TICKS"
            :key="'gy' + t"
            :x1="SIMP_L"
            :y1="simpY(t)"
            :x2="SIMP_R"
            :y2="simpY(t)"
          />
        </g>
        <!-- 坐标轴 -->
        <line class="simp-axis" :x1="SIMP_L" :y1="simpY(0)" :x2="SIMP_R + 6" :y2="simpY(0)" stroke="#94a3b8" stroke-width="1.6" />
        <line class="simp-axis" :x1="SIMP_L" :y1="SIMP_T - 6" :x2="SIMP_L" :y2="SIMP_B + 6" stroke="#94a3b8" stroke-width="1.6" />
        <!-- 刻度 -->
        <g font-size="10.5" fill="#94a3b8">
          <text
            v-for="t in SIMP_X_TICKS"
            :key="'tx' + t.label"
            :x="simpX(t.x)"
            :y="simpY(0) + 16"
            text-anchor="middle"
          >{{ t.label }}</text>
          <text
            v-for="t in SIMP_Y_TICKS"
            :key="'ty' + t"
            :x="SIMP_L - 7"
            :y="simpY(t) + 3.5"
            text-anchor="end"
          >{{ t }}</text>
        </g>
        <text :x="SIMP_R + 10" :y="simpY(0) + 4" font-size="11" fill="#94a3b8">x</text>
        <text :x="SIMP_L + 6" :y="SIMP_T - 8" font-size="11" fill="#94a3b8">y</text>
        <!-- 原式（粗虚线）与化简式（实线）重合 -->
        <path :d="simplifyOrigPath" class="simp-orig" fill="none" stroke="#fbbf24" stroke-width="6" stroke-dasharray="2 0" opacity="0.55" />
        <path :d="simplifySimpPath" class="simp-line" fill="none" stroke="#60a5fa" stroke-width="2.4" />
        <!-- 当前动点 -->
        <line :x1="simplifyTracer.x" :y1="simpY(0)" :x2="simplifyTracer.x" :y2="simplifyTracer.y" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <circle :cx="simplifyTracer.x" :cy="simplifyTracer.y" r="6" class="simp-dot" fill="#fbbf24" stroke="#b45309" stroke-width="1.5" />
        <!-- 图例 -->
        <line :x1="SIMP_L + 8" :y1="SIMP_T + 12" :x2="SIMP_L + 34" :y2="SIMP_T + 12" stroke="#fbbf24" stroke-width="5" opacity="0.55" />
        <text :x="SIMP_L + 40" :y="SIMP_T + 16" font-size="11" fill="#94a3b8">原式 y = sin²x + √3sinxcosx</text>
        <line :x1="SIMP_L + 8" :y1="SIMP_T + 32" :x2="SIMP_L + 34" :y2="SIMP_T + 32" stroke="#60a5fa" stroke-width="2.4" />
        <text :x="SIMP_L + 40" :y="SIMP_T + 36" font-size="11" fill="#94a3b8">化简式 y = 1/2 + sin(2x − π/6)</text>
      </svg>
      <div class="readout">
        <span>α = {{ simplifyDeg }}°</span>
        <span>原式 f(α) ≈ {{ fmtNum(simplifyValOrig) }}</span>
        <span>化简式 ≈ {{ fmtNum(simplifyValSimp) }}</span>
        <span>恒等式左边 ≈ {{ fmtNum(simplifyIdLeft) }}</span>
        <span>恒等式右边 ≈ {{ fmtNum(simplifyIdRight) }}</span>
        <span class="ok-text">{{ simplifyCheckText }}</span>
      </div>
      <div class="sliders">
        <label><span>探索：α = {{ simplifyDeg }}°</span><input v-model.number="simplifyDeg" type="range" min="0" max="360" step="5" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）f(x) = 1/2 + sin(2x − π/6)；（2）证明见解析。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）sin²x = (1−cos2x)/2，√3sinxcosx = (√3/2)sin2x，<br />
          所以 f(x) = 1/2 + (√3/2)sin2x − (1/2)cos2x = 1/2 + sin(2x − π/6)（其中 cosφ = √3/2，sinφ = −1/2，取 φ = −π/6）。<br />
          （2）左边 = (sin²α + cos²α + 2sinαcosα)/cos²α = (sinα + cosα)²/cos²α = [(sinα + cosα)/cosα]² = (tanα + 1)² = 右边，<br />
          其中 cosα ≠ 0（α ≠ π/2 + kπ，k∈Z），所以原恒等式成立。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in simplifySteps" :key="s" class="step" :class="{ active: i === simplifyStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="simplifyStep === 0" @click="setSimplifyStep(simplifyStep - 1)">上一步</button>
        <button :disabled="simplifyStep >= simplifySteps.length - 1" @click="setSimplifyStep(simplifyStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>化简：从复杂的一边入手，统一函数名、统一角——切化弦、降幂、二倍角、辅助角；证明恒等式：左右归一或作差，移项前先写明分母不为 0 等成立条件。拖动 α 滑块可看到原式与化简式曲线完全重合、恒等式两边数值相等。</span>
      </div>
    </template>

    <!-- ============ 例 6：化简与给值求值（配角法） ============ -->
    <template v-else-if="tab === 'given'">
      <div class="qbox">
        <div class="qtitle">
          例 6 已知函数 f(x) = sin(2x − π/3) + 2√3 sin(x − π/4)cos(x + 3π/4)。<br />
          （1）求 f(π/3) 的值；<br />
          （2）若锐角 α 满足 f(α) = √3/3，求 sin2α 的值。
        </div>
        <div class="quiz-title">自测：化简后 f(x) =（　）</div>
        <div class="picks opts">
          <button
            v-for="o in givenQuiz.options"
            :key="o.key"
            :class="{ on: givenQuiz.sel === o.key }"
            @click="pickQuiz(givenQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!givenQuiz.sel" @click="givenQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="givenQuiz.checked"
          class="row"
          :class="givenQuiz.sel === givenQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ givenQuiz.sel === givenQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${givenQuiz.answer}` }}</b>
          <span>{{ givenQuiz.sel === givenQuiz.answer ? givenQuiz.rightTip : givenQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = sin(2x + π/3)；f(α) = √3/3 ⇒ 2α = (2α + π/3) − π/3</div>
      <div class="picks">
        <button :class="{ on: givenIsTarget }" @click="givenDeg = (GIVEN_ALPHA0 * 180) / Math.PI">
          回到例 6（f(α) = √3/3）
        </button>
      </div>
      <svg class="simplify-svg" viewBox="0 0 640 340" role="img" aria-label="例 6：f(x)=sin(2x+π/3) 与水平线 y=√3/3 的交点">
        <g class="simp-grid" stroke="#334155" stroke-width="1">
          <line
            v-for="t in GIVEN_X_TICKS"
            :key="'gx' + t.label"
            :x1="givenX(t.x)"
            :y1="GIVEN_T"
            :x2="givenX(t.x)"
            :y2="GIVEN_B"
          />
          <line
            v-for="t in GIVEN_Y_TICKS"
            :key="'gy' + t.label"
            :x1="GIVEN_L"
            :y1="givenY(t.y)"
            :x2="GIVEN_R"
            :y2="givenY(t.y)"
          />
        </g>
        <line class="simp-axis" :x1="GIVEN_L" :y1="givenY(0)" :x2="GIVEN_R + 6" :y2="givenY(0)" stroke="#94a3b8" stroke-width="1.6" />
        <line class="simp-axis" :x1="GIVEN_L" :y1="GIVEN_T - 6" :x2="GIVEN_L" :y2="GIVEN_B + 6" stroke="#94a3b8" stroke-width="1.6" />
        <g font-size="10.5" fill="#94a3b8">
          <text
            v-for="t in GIVEN_X_TICKS"
            :key="'tx' + t.label"
            :x="givenX(t.x)"
            :y="givenY(0) + 16"
            text-anchor="middle"
          >{{ t.label }}</text>
          <text
            v-for="t in GIVEN_Y_TICKS"
            :key="'ty' + t.label"
            :x="GIVEN_L - 7"
            :y="givenY(t.y) + 3.5"
            text-anchor="end"
          >{{ t.label }}</text>
        </g>
        <text :x="GIVEN_R + 10" :y="givenY(0) + 4" font-size="11" fill="#94a3b8">x</text>
        <text :x="GIVEN_L + 6" :y="GIVEN_T - 8" font-size="11" fill="#94a3b8">y</text>
        <path class="simp-line" :d="givenCurvePath" fill="none" stroke="#60a5fa" stroke-width="2.4" />
        <line :x1="GIVEN_L" :y1="givenY(GIVEN_TARGET)" :x2="GIVEN_R" :y2="givenY(GIVEN_TARGET)" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 4" />
        <text :x="GIVEN_R - 4" :y="givenY(GIVEN_TARGET) - 8" text-anchor="end" font-size="11" fill="#fbbf24">y = √3/3</text>
        <line :x1="givenTargetX" :y1="givenY(0)" :x2="givenTargetX" :y2="givenY(GIVEN_TARGET)" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <circle :cx="givenPoint.x" :cy="givenPoint.y" r="6" class="simp-dot" fill="#fbbf24" stroke="#b45309" stroke-width="1.5" />
        <text :x="givenPoint.x + 8" :y="givenPoint.y - 10" font-size="11" fill="#fde68a">(α, f(α))</text>
        <text :x="GIVEN_L + 10" :y="GIVEN_T + 14" font-size="11.5" fill="#93c5fd">f(x) = sin(2x + π/3)，x∈[0, π/2]</text>
      </svg>
      <div class="readout">
        <span>α = {{ givenDeg.toFixed(1) }}°</span>
        <span>2α + π/3 = {{ givenTdeg.toFixed(1) }}°</span>
        <span>f(α) ≈ {{ givenF.toFixed(3) }}</span>
        <span>目标 √3/3 ≈ {{ GIVEN_TARGET.toFixed(3) }}</span>
        <span :class="{ 'ok-text': givenIsTarget }">
          {{ givenIsTarget ? '✓ f(α)=√3/3，sin2α=(√3+3√2)/6' : '拖动滑块，使 f(α) 接近 √3/3' }}
        </span>
      </div>
      <div class="sliders">
        <label><span>探索：α = {{ givenDeg.toFixed(1) }}°</span><input v-model.number="givenDeg" type="range" min="0" max="90" step="0.5" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）f(π/3) = 0；（2）sin2α = (√3 + 3√2)/6。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          因为 cos(x + 3π/4) = cos[(x − π/4) + π] = −cos(x − π/4)，<br />
          所以 f(x) = sin(2x − π/3) − 2√3 sin(x − π/4)cos(x − π/4) = sin(2x − π/3) − √3 sin(2x − π/2) = sin(2x − π/3) + √3 cos2x<br />
          = (1/2)sin2x − (√3/2)cos2x + √3 cos2x = (1/2)sin2x + (√3/2)cos2x = sin(2x + π/3)。<br />
          （1）f(π/3) = sin(2π/3 + π/3) = sinπ = 0。<br />
          （2）由 f(α) = √3/3 得 sin(2α + π/3) = √3/3。因为 α∈(0, π/2)，所以 2α + π/3∈(π/3, 4π/3)。<br />
          又 √3/3 &lt; √3/2，结合正弦图像知 2α + π/3∈(2π/3, π)，cos(2α + π/3) = −√(1 − 1/3) = −√6/3。<br />
          所以 sin2α = sin[(2α + π/3) − π/3] = sin(2α + π/3)cos(π/3) − cos(2α + π/3)sin(π/3) = (√3/3)(1/2) − (−√6/3)(√3/2) = (√3 + 3√2)/6。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in givenSteps" :key="s" class="step" :class="{ active: i === givenStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="givenStep === 0" @click="setGivenStep(givenStep - 1)">上一步</button>
        <button :disabled="givenStep >= givenSteps.length - 1" @click="setGivenStep(givenStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>化简顺序：诱导公式统一角 → 二倍角 → 展开或辅助角；给值求值时先求整体角（2α+π/3）的正弦，再由范围定余弦符号，最后用配角 2α = (2α+π/3) − π/3 代入和差公式。角的范围决定符号，不能直接开正根。</span>
      </div>
    </template>

    <!-- ============ 例 7：公式变形与整体代换 ============ -->
    <template v-else-if="tab === 'deform'">
      <div class="qbox">
        <div class="qtitle">
          例 7 已知 cos(α + β) = m，tanα·tanβ = 2，则 cos(α − β) =（　）
        </div>
        <div class="quiz-title">自测：cos(α − β) =（　）</div>
        <div class="picks opts">
          <button
            v-for="o in deformQuiz.options"
            :key="o.key"
            :class="{ on: deformQuiz.sel === o.key }"
            @click="pickQuiz(deformQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!deformQuiz.sel" @click="deformQuiz.checked = true">提交答案</button>
        </div>
        <div
          v-if="deformQuiz.checked"
          class="row"
          :class="deformQuiz.sel === deformQuiz.answer ? 'ok' : 'bad'"
        >
          <b>{{ deformQuiz.sel === deformQuiz.answer ? '回答正确！' : `再想一想，正确答案是 ${deformQuiz.answer}` }}</b>
          <span>{{ deformQuiz.sel === deformQuiz.answer ? deformQuiz.rightTip : deformQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">tanα·tanβ = (sinα·sinβ)/(cosα·cosβ)；cos(α±β) = cosαcosβ ∓ sinαsinβ</div>
      <svg class="simplify-svg" viewBox="0 0 640 340" role="img" aria-label="例 7：切化弦与整体代换推导链">
        <rect x="24" y="18" width="592" height="76" rx="12" class="chain-box" :class="{ active: deformStep >= 0 }" />
        <text x="40" y="46" font-size="13.5" font-weight="700" fill="#93c5fd">① 切化弦：把正切积化成正弦积与余弦积的比</text>
        <text x="40" y="76" font-size="13" fill="#cbd5e1">tanα·tanβ = (sinα·sinβ)/(cosα·cosβ) = 2　⇒　sinα·sinβ = 2cosα·cosβ</text>
        <rect x="24" y="110" width="592" height="108" rx="12" class="chain-box" :class="{ active: deformStep >= 1 }" />
        <text x="40" y="138" font-size="13.5" font-weight="700" fill="#93c5fd">② 代入两角和的余弦，求出两个整体</text>
        <text x="40" y="166" font-size="13" fill="#cbd5e1">cos(α+β) = cosα·cosβ − sinα·sinβ = cosα·cosβ − 2cosα·cosβ = −cosα·cosβ = m</text>
        <text x="40" y="196" font-size="13" fill="#fbbf24">⇒　cosα·cosβ = −m，　sinα·sinβ = −2m</text>
        <rect x="24" y="234" width="592" height="84" rx="12" class="chain-box" :class="{ active: deformStep >= 2 }" />
        <text x="40" y="262" font-size="13.5" font-weight="700" fill="#93c5fd">③ 代入两角差的余弦</text>
        <text x="40" y="292" font-size="13" fill="#cbd5e1">cos(α−β) = cosα·cosβ + sinα·sinβ = (−m) + (−2m) = −3m</text>
      </svg>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>A（−3m）。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          由 tanα·tanβ = 2 得 sinα·sinβ = 2cosα·cosβ（cosα·cosβ ≠ 0）。<br />
          cos(α+β) = cosα·cosβ − sinα·sinβ = cosα·cosβ − 2cosα·cosβ = −cosα·cosβ = m，<br />
          所以 cosα·cosβ = −m，sinα·sinβ = −2m。<br />
          于是 cos(α−β) = cosα·cosβ + sinα·sinβ = (−m) + (−2m) = −3m，选 A。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in deformSteps" :key="s" class="step" :class="{ active: i === deformStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="deformStep === 0" @click="setDeformStep(deformStep - 1)">上一步</button>
        <button :disabled="deformStep >= deformSteps.length - 1" @click="setDeformStep(deformStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>条件里同时出现 tanα·tanβ 与 cos(α±β) 时：先切化弦得 sinαsinβ = k·cosαcosβ，再把 cosαcosβ 与 sinαsinβ 当作两个整体，联立和角、差角的展开式用方程思想整体代换，不必单独求出 α、β。</span>
      </div>
    </template>

    <p class="note">
      通用思路：见角拆角、见幂降幂、见和差化积；先把式子化为同名同角或单一正弦型函数，再由角的范围确定符号与唯一解。
    </p>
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
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: #e2e8f0;
  margin-bottom: 8px;
}
.quiz-title {
  font-size: 12.5px;
  color: #93c5fd;
  margin: 2px 0 4px;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #fbbf24;
  line-height: 1.6;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.row.ok {
  border-color: #22c55e;
  background: #052e16;
  color: #bbf7d0;
}
.row.ok b {
  color: #86efac;
}
.row.bad {
  border-color: #ef4444;
  background: #450a0a;
  color: #fecaca;
}
.row.bad b {
  color: #fca5a5;
}
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.readout span {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
.readout span.ok-text {
  border-color: #22c55e;
  color: #86efac;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.picks button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.picks.opts {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.picks.opts button {
  text-align: left;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: normal;
}
.picks.opts button b {
  color: #93c5fd;
}
.picks.opts button.on b {
  color: #dbeafe;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 8px;
}
.step {
  padding: 7px 10px;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
.step.active {
  border-color: #f59e0b;
  color: #fde68a;
  background: #1e293b;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  margin-top: 8px;
}
svg.graph-svg {
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
}
svg.graph-svg.dragging {
  cursor: grabbing;
}
.chain-box {
  fill: #0f172a;
  stroke: #334155;
  stroke-width: 1.4;
}
.chain-box.active {
  fill: #1e293b;
  stroke: #f59e0b;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 560px) {
  .tabs button {
    padding: 4px 10px;
    font-size: 11.5px;
  }
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
