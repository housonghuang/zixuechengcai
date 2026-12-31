<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CoachVisual } from './coachKit'

const props = defineProps<{
  visual: CoachVisual
  step: number
  playing?: boolean
}>()

interface El {
  t: 'line' | 'path' | 'circle' | 'poly' | 'text' | 'point' | 'rect'
  x1?: number
  y1?: number
  x2?: number
  y2?: number
  cx?: number
  cy?: number
  r?: number
  d?: string
  pts?: string
  x?: number
  y?: number
  w?: number
  h?: number
  text?: string
  cls?: string
}

const W = 640
const H = 360
const OX = 320
const OY = 190
const S = 40
const px = (x: number) => OX + x * S
const py = (y: number) => OY - y * S

/** 三维斜投影：x 向右、y 向右上、z 向上 */
const p3 = (x: number, y: number, z: number): [number, number] => [
  230 + 40 * x + 24 * y,
  272 - 34 * y - 34 * z
]

function initialValue(v: CoachVisual): number {
  if (v.kind === 'space') {
    if (v.mode === 'ops') return 60
    if (v.mode === 'basis') return 1
    if (v.mode === 'coord') return 1
    return 35
  }
  if (v.kind === 'line') {
    if (v.mode === 'slope') return 60
    if (v.mode === 'equation') return 1.5
    if (v.mode === 'distance') return 2
    if (v.mode === 'circle') return 2
    return 2
  }
  if (v.mode === 'ellipse') return 2.2
  if (v.mode === 'hyperbola') return 1.5
  if (v.mode === 'parabola') return 1.5
  return 1
}

const slider = ref(initialValue(props.visual))
const sliderDef = computed(() => {
  const { kind, mode } = props.visual
  if (kind === 'space') {
    if (mode === 'ops') return { min: 30, max: 150, step: 1, label: '辅助夹角 θ', unit: '°' }
    if (mode === 'basis') return { min: -1.5, max: 1.5, step: 0.1, label: '系数 x', unit: '' }
    if (mode === 'coord') return { min: -2, max: 2, step: 0.1, label: 'a 的 z 分量', unit: '' }
    return { min: 0, max: 90, step: 1, label: '方向向量倾角 φ', unit: '°' }
  }
  if (kind === 'line') {
    if (mode === 'slope') return { min: 10, max: 170, step: 1, label: '倾斜角 α', unit: '°' }
    if (mode === 'equation') return { min: -3, max: 3, step: 0.1, label: '斜率 k', unit: '' }
    if (mode === 'distance') return { min: -3, max: 5, step: 0.1, label: '点 P 横坐标', unit: '' }
    if (mode === 'circle') return { min: 0.5, max: 3.5, step: 0.1, label: '半径 r', unit: '' }
    return { min: 0, max: 5, step: 0.1, label: '直线参数 m', unit: '' }
  }
  if (mode === 'ellipse') return { min: 0.8, max: 2.8, step: 0.05, label: '短半轴 b', unit: '' }
  if (mode === 'hyperbola') return { min: 0.6, max: 2.4, step: 0.05, label: '虚半轴 b', unit: '' }
  if (mode === 'parabola') return { min: 0.5, max: 2.5, step: 0.05, label: '焦准距 p', unit: '' }
  return { min: -2, max: 2, step: 0.05, label: '直线斜率 k', unit: '' }
})

watch(
  () => props.visual,
  (v) => {
    slider.value = initialValue(v)
  }
)

function planeAxes(): El[] {
  const out: El[] = []
  out.push({ t: 'line', x1: px(-5.1), y1: py(0), x2: px(5.1), y2: py(0), cls: 'axis' })
  out.push({ t: 'line', x1: px(0), y1: py(-3.9), x2: px(0), y2: py(3.9), cls: 'axis' })
  out.push({ t: 'text', x: px(5.1) - 6, y: py(0) - 8, text: 'x', cls: 'axis-label' })
  out.push({ t: 'text', x: px(0) + 8, y: py(3.9) + 12, text: 'y', cls: 'axis-label' })
  for (let i = -4; i <= 4; i++) {
    if (i === 0) continue
    out.push({ t: 'line', x1: px(i), y1: py(0) - 3, x2: px(i), y2: py(0) + 3, cls: 'tick' })
    out.push({ t: 'line', x1: px(0) - 3, y1: py(i), x2: px(0) + 3, y2: py(i), cls: 'tick' })
  }
  return out
}

function segPath(points: [number, number][]): string {
  return points
    .filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y))
    .map(([x, y], i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`)
    .join(' ')
}

/** 画 y=f(x)，超出视图的部分断开 */
function fnPath(f: (x: number) => number, xmin: number, xmax: number, steps = 120): string {
  const parts: string[] = []
  let pen = false
  for (let i = 0; i <= steps; i++) {
    const x = xmin + ((xmax - xmin) * i) / steps
    const y = f(x)
    if (!Number.isFinite(y) || Math.abs(y) > 4.2) {
      pen = false
      continue
    }
    parts.push(`${pen ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`)
    pen = true
  }
  return parts.join(' ')
}

/* ================= 空间向量示意 ================= */
function spaceScene(): { els: El[]; readout: string; caption: string } {
  const mode = props.visual.mode
  const els: El[] = []
  const O = p3(0, 0, 0)
  const ax = [p3(1.4, 0, 0), p3(0, 1.4, 0), p3(0, 0, 1.4)]
  for (const [i, p] of ax.entries()) {
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: p[0], y2: p[1], cls: 'axis' })
    els.push({
      t: 'text',
      x: p[0] + (i === 2 ? -10 : 6),
      y: p[1] + (i === 2 ? -4 : 14),
      text: ['x', 'y', 'z'][i],
      cls: 'axis-label'
    })
  }
  if (mode === 'ops') {
    const a = p3(1.4, 0, 0)
    const b = p3(0, 1.4, 0)
    const c = p3(0, 0, 1.4)
    const ab = p3(1.4, 1.4, 0)
    const abc = p3(1.4, 1.4, 1.4)
    els.push({ t: 'poly', pts: `${O} ${a} ${ab} ${b}`, cls: 'area' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: a[0], y2: a[1], cls: 'vec-a' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: b[0], y2: b[1], cls: 'vec-b' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: c[0], y2: c[1], cls: 'vec-c' })
    els.push({ t: 'line', x1: ab[0], y1: ab[1], x2: ab[0], y2: ab[1], cls: 'aux' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: abc[0], y2: abc[1], cls: 'aux' })
    els.push({ t: 'point', cx: abc[0], cy: abc[1], cls: props.step >= 2 ? 'point on' : 'point' })
    els.push({ t: 'text', x: a[0] + 4, y: a[1] + 16, text: 'a', cls: 'label' })
    els.push({ t: 'text', x: b[0] + 8, y: b[1] - 2, text: 'b', cls: 'label' })
    els.push({ t: 'text', x: c[0] - 12, y: c[1] + 4, text: 'c', cls: 'label' })
    els.push({ t: 'text', x: abc[0] + 10, y: abc[1] - 4, text: 'a+b+c', cls: 'label strong' })
    const deg = slider.value
    return {
      els,
      caption: '平行六面体中以同一顶点出发的三条棱为 a、b、c，体对角线对应 a+b+c；拖动滑块观察夹角 θ 改变时平行四边形形状的变化。',
      readout: `AC₁→ = a+b+c = (1, 1, 1)，|AC₁→| = √3；当前辅助角 θ = ${deg.toFixed(0)}°`
    }
  }
  if (mode === 'basis') {
    const x = slider.value
    const e1 = p3(1.2, 0, 0)
    const e2 = p3(0, 1.2, 0)
    const e3 = p3(0, 0, 1.2)
    const P = p3(x, 1, 0.5)
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: e1[0], y2: e1[1], cls: 'vec-a' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: e2[0], y2: e2[1], cls: 'vec-b' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: e3[0], y2: e3[1], cls: 'vec-c' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: P[0], y2: P[1], cls: 'aux' })
    els.push({ t: 'point', cx: P[0], cy: P[1], cls: 'point on' })
    els.push({ t: 'text', x: e1[0] + 4, y: e1[1] + 16, text: 'e₁', cls: 'label' })
    els.push({ t: 'text', x: e2[0] + 8, y: e2[1] - 2, text: 'e₂', cls: 'label' })
    els.push({ t: 'text', x: e3[0] - 12, y: e3[1] + 4, text: 'e₃', cls: 'label' })
    els.push({ t: 'text', x: P[0] + 10, y: P[1] - 6, text: 'p', cls: 'label strong' })
    return {
      els,
      caption: '三个不共面的向量构成基底，改变系数 x 时 p = x e₁ + e₂ + 0.5 e₃ 的终点沿直线移动。',
      readout: `p = ${x.toFixed(1)}e₁ + 1.0e₂ + 0.5e₃，对应坐标 (${x.toFixed(1)}, 1.0, 0.5)`
    }
  }
  if (mode === 'coord') {
    const z = slider.value
    const a = p3(1.2, 2, z)
    const b = p3(2, 0, 1)
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: a[0], y2: a[1], cls: 'vec-a' })
    els.push({ t: 'line', x1: O[0], y1: O[1], x2: b[0], y2: b[1], cls: 'vec-b' })
    els.push({ t: 'point', cx: a[0], cy: a[1], cls: 'point on' })
    els.push({ t: 'text', x: a[0] + 8, y: a[1] + 6, text: 'a', cls: 'label' })
    els.push({ t: 'text', x: b[0] + 6, y: b[1] - 8, text: 'b', cls: 'label' })
    const dot = 1.2 * 2 + 2 * 0 + z * 1
    return {
      els,
      caption: '空间向量写成坐标后，数量积、模与夹角都可以直接代数计算。',
      readout: `a = (1.2, 2, ${z.toFixed(1)})，b = (2, 0, 1)，a·b = ${dot.toFixed(1)}`
    }
  }
  const phi = (slider.value * Math.PI) / 180
  const corners: [number, number, number][] = [
    [-1, -1, 0],
    [2, -1, 0],
    [2, 1.5, 0],
    [-1, 1.5, 0]
  ]
  const plane = corners.map((c) => p3(c[0], c[1], c[2]))
  const n = p3(0, 0, 1.4)
  const u: [number, number] = p3(1.6 * Math.cos(phi), 0, 1.6 * Math.sin(phi))
  const foot: [number, number] = p3(1.6 * Math.cos(phi), 0, 0)
  els.push({ t: 'poly', pts: plane.map((p) => p.join(',')).join(' '), cls: 'area' })
  els.push({ t: 'line', x1: O[0], y1: O[1], x2: n[0], y2: n[1], cls: 'aux' })
  els.push({ t: 'text', x: n[0] + 8, y: n[1] + 8, text: 'n', cls: 'label strong' })
  els.push({ t: 'line', x1: O[0], y1: O[1], x2: u[0], y2: u[1], cls: 'vec-a' })
  els.push({ t: 'line', x1: u[0], y1: u[1], x2: foot[0], y2: foot[1], cls: 'aux' })
  els.push({ t: 'point', cx: u[0], cy: u[1], cls: 'point on' })
  els.push({ t: 'text', x: u[0] + 8, y: u[1] + 8, text: 'u', cls: 'label' })
  const sin = Math.sin(phi)
  return {
    els,
    caption: '平面法向量为 n、直线方向向量为 u 时，线面角 θ 满足 sinθ = |u·n|/(|u||n|)。',
    readout: `φ = ${slider.value.toFixed(0)}°，sinθ = ${sin.toFixed(3)}，θ ≈ ${((Math.asin(sin) * 180) / Math.PI).toFixed(1)}°`
  }
}

/* ================= 直线与圆示意 ================= */
function lineScene(): { els: El[]; readout: string; caption: string } {
  const mode = props.visual.mode
  const els = planeAxes()
  const s = slider.value
  if (mode === 'slope') {
    const deg = s
    const vertical = Math.abs(deg - 90) < 0.6
    if (vertical) {
      els.push({ t: 'line', x1: px(1), y1: py(-3.6), x2: px(1), y2: py(3.6), cls: 'curve' })
      els.push({ t: 'point', cx: px(1), cy: py(0), cls: 'point on' })
      return {
        els,
        caption: '倾斜角 α=90° 时直线垂直于 x 轴，斜率不存在。',
        readout: `α = 90°，斜率不存在`
      }
    }
    const rad = (deg * Math.PI) / 180
    const k = Math.tan(rad)
    els.push({ t: 'path', d: fnPath((x) => k * x, -4.8, 4.8), cls: 'curve' })
    els.push({ t: 'point', cx: px(0), cy: py(0), cls: 'point on' })
    els.push({ t: 'text', x: px(1.2), y: py(0) - 8, text: 'α', cls: 'label strong' })
    return {
      els,
      caption: '倾斜角 α 增大时，斜率 k=tanα 在 [0°,90°) 内递增到 +∞，在 (90°,180°) 内从 −∞ 递增到 0。',
      readout: `α = ${deg.toFixed(0)}°，k = tanα = ${k.toFixed(2)}`
    }
  }
  if (mode === 'equation') {
    const k = s
    const b = 1
    els.push({ t: 'path', d: fnPath((x) => k * x + b, -5, 5), cls: 'curve' })
    els.push({ t: 'point', cx: px(0), cy: py(b), cls: 'point on' })
    els.push({ t: 'text', x: px(0) + 8, y: py(b) - 8, text: `(0, 1)`, cls: 'label' })
    if (Math.abs(k) > 1e-6) {
      const xi = -b / k
      if (Math.abs(xi) <= 5) {
        els.push({ t: 'point', cx: px(xi), cy: py(0), cls: 'point' })
        els.push({ t: 'text', x: px(xi) - 20, y: py(0) + 20, text: 'x 截距', cls: 'label' })
      }
    }
    return {
      els,
      caption: '点斜式、斜截式都要求斜率存在；斜率不存在时直线为 x=x₀。',
      readout: `y = ${k.toFixed(1)}x + 1，斜率 k = ${k.toFixed(1)}，纵截距 b = 1${Math.abs(k) > 1e-6 ? `，横截距 = ${(-b / k).toFixed(2)}` : '，无横截距'}`
    }
  }
  if (mode === 'distance') {
    const t = s
    const f = (x: number) => (12 - 3 * x) / 4
    els.push({ t: 'path', d: fnPath(f, -4, 4.4), cls: 'curve' })
    const Px = px(t)
    const Py = py(2)
    const val = 3 * t + 4 * 2 - 12
    const fx = t - (3 * val) / 25
    const fy = 2 - (4 * val) / 25
    els.push({ t: 'point', cx: Px, cy: Py, cls: 'point on' })
    els.push({ t: 'line', x1: Px, y1: Py, x2: px(fx), y2: py(fy), cls: 'aux' })
    els.push({ t: 'point', cx: px(fx), cy: py(fy), cls: 'point' })
    els.push({ t: 'text', x: Px + 8, y: Py - 8, text: `P(${t.toFixed(1)}, 2)`, cls: 'label' })
    const d = Math.abs(val) / 5
    return {
      els,
      caption: '点到直线的距离等于垂线段长度：d = |Ax₀+By₀+C|/√(A²+B²)。',
      readout: `直线 3x+4y−12=0，P(${t.toFixed(1)}, 2)，d = |3t−4|/5 = ${d.toFixed(2)}`
    }
  }
  if (mode === 'circle') {
    const r = s
    const cx = 1
    const cy = 1
    els.push({ t: 'circle', cx: px(cx), cy: py(cy), r: r * S, cls: 'curve' })
    els.push({ t: 'point', cx: px(cx), cy: py(cy), cls: 'point on' })
    els.push({ t: 'text', x: px(cx) + 8, y: py(cy) + 16, text: `C(1, 1)`, cls: 'label' })
    els.push({ t: 'line', x1: px(cx), y1: py(cy), x2: px(cx + r), y2: py(cy), cls: 'aux' })
    els.push({ t: 'text', x: px(cx + r / 2), y: py(cy) - 8, text: `r=${r.toFixed(1)}`, cls: 'label strong' })
    return {
      els,
      caption: '圆的标准方程由圆心 C(a,b) 与半径 r 唯一确定。',
      readout: `(x − 1)² + (y − 1)² = ${(r * r).toFixed(2)}，r = ${r.toFixed(2)}`
    }
  }
  const m = s
  const r = 2
  const d = Math.abs(m) / Math.SQRT2
  els.push({ t: 'circle', cx: px(0), cy: py(0), r: r * S, cls: 'curve' })
  els.push({ t: 'path', d: fnPath((x) => m - x, -5, 5), cls: 'aux' })
  els.push({ t: 'point', cx: px(0), cy: py(0), cls: 'point on' })
  let status = '相离'
  let chord = 0
  if (d < r - 1e-6) {
    status = '相交'
    chord = 2 * Math.sqrt(r * r - d * d)
    const disc = 8 - m * m
    if (disc >= 0) {
      const x1 = (m - Math.sqrt(disc / 2)) / 2
      const x2 = (m + Math.sqrt(disc / 2)) / 2
      els.push({ t: 'point', cx: px(x1), cy: py(m - x1), cls: 'point on' })
      els.push({ t: 'point', cx: px(x2), cy: py(m - x2), cls: 'point on' })
    }
  } else if (Math.abs(d - r) <= 1e-6) {
    status = '相切'
    const tx = m / 2
    els.push({ t: 'point', cx: px(tx), cy: py(tx), cls: 'point on' })
  }
  return {
    els,
    caption: '比较圆心到直线的距离 d 与半径 r：d<r 相交、d=r 相切、d>r 相离。',
    readout: `x²+y²=4，直线 x+y=${m.toFixed(1)}，d=${d.toFixed(2)}，${status}${status === '相交' ? `，弦长=${chord.toFixed(2)}` : ''}`
  }
}

/* ================= 圆锥曲线示意 ================= */
function conicScene(): { els: El[]; readout: string; caption: string } {
  const mode = props.visual.mode
  const els = planeAxes()
  const s = slider.value
  if (mode === 'ellipse') {
    const a = 3
    const b = s
    const c = Math.sqrt(Math.max(0, a * a - b * b))
    const pts: [number, number][] = []
    for (let i = 0; i <= 120; i++) {
      const th = (i / 120) * Math.PI * 2
      pts.push([a * Math.cos(th), b * Math.sin(th)])
    }
    els.push({ t: 'path', d: segPath(pts), cls: 'curve' })
    for (const sx of [-c, c]) {
      els.push({ t: 'point', cx: px(sx), cy: py(0), cls: 'point on' })
      els.push({ t: 'text', x: px(sx) - 8, y: py(0) + 20, text: sx < 0 ? 'F₁' : 'F₂', cls: 'label' })
    }
    els.push({ t: 'text', x: px(-a) - 10, y: py(0) + 20, text: '−a', cls: 'label' })
    els.push({ t: 'text', x: px(a) + 4, y: py(0) - 10, text: `x²/9+y²/${(b * b).toFixed(2)}=1`, cls: 'label strong' })
    return {
      els,
      caption: '椭圆 |PF₁|+|PF₂|=2a 恒成立；a 固定时 b 越接近 a，椭圆越接近圆。',
      readout: `a=3，b=${b.toFixed(2)}，c=${c.toFixed(2)}，e=c/a=${(c / a).toFixed(3)}`
    }
  }
  if (mode === 'hyperbola') {
    const a = 2
    const b = s
    const c = Math.sqrt(a * a + b * b)
    const slope = b / a
    if (Math.abs(slope) * 4.8 <= 4) {
      els.push({ t: 'line', x1: px(-4.8), y1: py(-4.8 * slope), x2: px(4.8), y2: py(4.8 * slope), cls: 'aux' })
      els.push({ t: 'line', x1: px(-4.8), y1: py(4.8 * slope), x2: px(4.8), y2: py(-4.8 * slope), cls: 'aux' })
    } else {
      const xLim = 3.9 / slope
      els.push({ t: 'line', x1: px(-xLim), y1: py(3.9), x2: px(xLim), y2: py(-3.9), cls: 'aux' })
      els.push({ t: 'line', x1: px(-xLim), y1: py(-3.9), x2: px(xLim), y2: py(3.9), cls: 'aux' })
    }
    const right: [number, number][] = []
    const left: [number, number][] = []
    for (let i = 0; i <= 100; i++) {
      const y = -3.6 + (7.2 * i) / 100
      const x = a * Math.sqrt(1 + (y * y) / (b * b))
      if (x <= 5) {
        right.push([x, y])
        left.push([-x, y])
      }
    }
    els.push({ t: 'path', d: segPath(right), cls: 'curve' })
    els.push({ t: 'path', d: segPath(left), cls: 'curve' })
    els.push({ t: 'point', cx: px(a), cy: py(0), cls: 'point on' })
    els.push({ t: 'point', cx: px(-a), cy: py(0), cls: 'point on' })
    els.push({ t: 'text', x: px(0) + 8, y: py(0) - 10, text: `渐近线 y=±${(b / a).toFixed(2)}x`, cls: 'label strong' })
    return {
      els,
      caption: '双曲线 x²/a²−y²/b²=1 的两条渐近线为 y=±(b/a)x，离心率 e=c/a>1。',
      readout: `a=2，b=${b.toFixed(2)}，c=${c.toFixed(2)}，e=${(c / a).toFixed(3)}，渐近线斜率 ±${(b / a).toFixed(2)}`
    }
  }
  if (mode === 'parabola') {
    const p = s
    const xmax = Math.min(4.8, 16 / (2 * p))
    const up: [number, number][] = []
    const down: [number, number][] = []
    for (let i = 0; i <= 120; i++) {
      const x = (xmax * i) / 120
      const y = Math.sqrt(2 * p * x)
      if (y <= 3.8) {
        up.push([x, y])
        down.push([x, -y])
      }
    }
    els.push({ t: 'path', d: segPath(up), cls: 'curve' })
    els.push({ t: 'path', d: segPath(down), cls: 'curve' })
    els.push({ t: 'line', x1: px(-p / 2), y1: py(-3.8), x2: px(-p / 2), y2: py(3.8), cls: 'aux' })
    els.push({ t: 'point', cx: px(p / 2), cy: py(0), cls: 'point on' })
    els.push({ t: 'text', x: px(p / 2) - 4, y: py(0) + 20, text: 'F', cls: 'label' })
    els.push({ t: 'text', x: px(-p / 2) - 34, y: py(3.1), text: '准线', cls: 'label' })
    els.push({ t: 'text', x: px(2.0), y: py(2.6), text: `y²=${(2 * p).toFixed(1)}x`, cls: 'label strong' })
    return {
      els,
      caption: '抛物线上的点到焦点 F 的距离等于到准线的距离，离心率 e=1。',
      readout: `y² = ${(2 * p).toFixed(2)}x，p=${p.toFixed(2)}，焦点 (${(p / 2).toFixed(2)}, 0)，准线 x=${(-p / 2).toFixed(2)}`
    }
  }
  const k = s
  const m = 0.6
  const A = 1 / 4 + k * k
  const B = 2 * k * m
  const C = m * m - 1
  const disc = B * B - 4 * A * C
  const a = 2
  const b = 1
  const pts: [number, number][] = []
  for (let i = 0; i <= 120; i++) {
    const th = (i / 120) * Math.PI * 2
    pts.push([a * Math.cos(th), b * Math.sin(th)])
  }
  els.push({ t: 'path', d: segPath(pts), cls: 'curve' })
  els.push({ t: 'path', d: fnPath((x) => k * x + m, -5, 5), cls: 'aux' })
  let chord = 0
  if (disc > 0) {
    const x1 = (-B - Math.sqrt(disc)) / (2 * A)
    const x2 = (-B + Math.sqrt(disc)) / (2 * A)
    if (Math.abs(x1) <= 5 && Math.abs(x2) <= 5) {
      els.push({ t: 'point', cx: px(x1), cy: py(k * x1 + m), cls: 'point on' })
      els.push({ t: 'point', cx: px(x2), cy: py(k * x2 + m), cls: 'point on' })
    }
    chord = Math.sqrt(1 + k * k) * Math.abs(x2 - x1)
  }
  els.push({ t: 'text', x: px(-4.6), y: py(3.2), text: `y=${k.toFixed(2)}x+0.6`, cls: 'label strong' })
  return {
    els,
    caption: '联立直线与圆锥曲线消元，用判别式 Δ 判断公共点个数，用韦达定理与弦长公式求弦长。',
    readout: `x²/4+y²=1 与 y=${k.toFixed(2)}x+0.6：Δ=${disc.toFixed(2)}，${disc > 0 ? `两个交点，弦长≈${chord.toFixed(2)}` : disc === 0 ? '相切' : '相离'}`
  }
}

const scene = computed(() => {
  const kind = props.visual.kind
  if (kind === 'space') return spaceScene()
  if (kind === 'line') return lineScene()
  return conicScene()
})

const sliderText = computed(() => {
  const d = sliderDef.value
  return `${slider.value.toFixed(d.step < 1 ? 2 : 0)}${d.unit}`
})
</script>

<template>
  <div class="m3-figure" :class="[`fig-${visual.kind}`, `mode-${visual.mode}`, { playing }]">
    <div class="m3-figure-head">
      <span class="m3-figure-title">动态示意图</span>
      <span class="m3-figure-caption">{{ scene.caption }}</span>
    </div>
    <svg class="m3-svg" :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="scene.caption">
      <rect x="0" y="0" :width="W" :height="H" class="m3-svg-bg" />
      <template v-for="(el, i) in scene.els" :key="i">
        <line
          v-if="el.t === 'line'"
          :x1="el.x1"
          :y1="el.y1"
          :x2="el.x2"
          :y2="el.y2"
          :class="el.cls"
        />
        <path v-else-if="el.t === 'path'" :d="el.d" :class="el.cls" fill="none" />
        <circle
          v-else-if="el.t === 'circle'"
          :cx="el.cx"
          :cy="el.cy"
          :r="el.r"
          :class="el.cls"
          fill="none"
        />
        <polygon v-else-if="el.t === 'poly'" :points="el.pts" :class="el.cls" />
        <circle v-else-if="el.t === 'point'" :cx="el.cx" :cy="el.cy" r="5" :class="el.cls" />
        <text v-else-if="el.t === 'text'" :x="el.x" :y="el.y" :class="el.cls">{{ el.text }}</text>
        <rect
          v-else-if="el.t === 'rect'"
          :x="el.x"
          :y="el.y"
          :width="el.w"
          :height="el.h"
          :class="el.cls"
        />
      </template>
    </svg>
    <div class="m3-figure-controls">
      <label class="m3-slider">
        <span>{{ sliderDef.label }}</span>
        <input
          v-model.number="slider"
          type="range"
          :min="sliderDef.min"
          :max="sliderDef.max"
          :step="sliderDef.step"
        />
        <b>{{ sliderText }}</b>
      </label>
      <div class="m3-readout">{{ scene.readout }}</div>
    </div>
  </div>
</template>
