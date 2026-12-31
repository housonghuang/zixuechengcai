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
const OY = 280
const SX = 40
const SY = 30
const px = (x: number) => OX + x * SX
const py = (y: number) => OY - y * SY

function initialValue(v: CoachVisual): number {
  const { kind, mode } = v
  if (kind === 'seq') {
    if (mode === 'concept') return 3
    if (mode === 'arithmetic') return 1
    if (mode === 'geometric') return 1.2
    return 2
  }
  if (kind === 'deriv') {
    if (mode === 'concept') return 1.5
    if (mode === 'calc') return 1
    return 1.5
  }
  if (kind === 'count') {
    if (mode === 'principles') return 2
    if (mode === 'perm') return 4
    return 4
  }
  if (kind === 'prob') {
    if (mode === 'cprob') return 0.5
    if (mode === 'rvar' || mode === 'numc' || mode === 'bino') return 0.5
    return 1.2
  }
  if (mode === 'corr') return 0.8
  if (mode === 'regress') return 1.5
  return 8
}

interface SliderDef {
  min: number
  max: number
  step: number
  label: string
  unit: string
}

const slider = ref<number>(initialValue(props.visual))
const sliderDef = computed<SliderDef>(() => {
  const { kind, mode } = props.visual
  if (kind === 'seq') {
    if (mode === 'concept') return { min: 1, max: 6, step: 1, label: '项数 n', unit: '' }
    if (mode === 'arithmetic') return { min: 0.5, max: 1.5, step: 0.1, label: '公差 d', unit: '' }
    if (mode === 'geometric') return { min: 0.5, max: 1.5, step: 0.1, label: '公比 q', unit: '' }
    return { min: 1, max: 4, step: 1, label: '项数 k', unit: '' }
  }
  if (kind === 'deriv') {
    if (mode === 'concept') return { min: -2, max: 2, step: 0.2, label: '切点横坐标 x₀', unit: '' }
    if (mode === 'calc') return { min: 0.5, max: 2, step: 0.1, label: '系数 a', unit: '' }
    return { min: 0.5, max: 3, step: 0.1, label: '参数 a', unit: '' }
  }
  if (kind === 'count') {
    if (mode === 'principles') return { min: 1, max: 4, step: 1, label: '类别数 m', unit: '' }
    if (mode === 'perm') return { min: 2, max: 5, step: 1, label: '元素个数 n', unit: '' }
    return { min: 1, max: 5, step: 1, label: '指数 n', unit: '' }
  }
  if (kind === 'prob') {
    if (mode === 'cprob') return { min: 0.1, max: 0.9, step: 0.05, label: 'P(A)', unit: '' }
    if (mode === 'rvar') return { min: 0.1, max: 0.9, step: 0.05, label: '成功概率 p', unit: '' }
    if (mode === 'numc') return { min: 0.1, max: 0.9, step: 0.05, label: '概率 p', unit: '' }
    if (mode === 'bino') return { min: 0.1, max: 0.9, step: 0.05, label: '成功概率 p', unit: '' }
    return { min: 0.5, max: 2.5, step: 0.1, label: '标准差 σ', unit: '' }
  }
  if (mode === 'corr') return { min: -0.95, max: 0.95, step: 0.05, label: '相关系数 r', unit: '' }
  if (mode === 'regress') return { min: 0.5, max: 2.5, step: 0.1, label: '斜率 b', unit: '' }
  return { min: 0, max: 20, step: 0.5, label: 'χ² 观测值', unit: '' }
})

watch(
  () => props.visual,
  (v) => {
    slider.value = initialValue(v)
  }
)

function segPath(points: [number, number][]): string {
  return points
    .filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y))
    .map(([x, y], i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`)
    .join(' ')
}

/** 画 y=f(x)，超出视图的部分断开 */
function fnPath(
  f: (x: number) => number,
  xmin: number,
  xmax: number,
  steps = 120,
  yLimit = 8.6
): string {
  const parts: string[] = []
  let pen = false
  for (let i = 0; i <= steps; i++) {
    const x = xmin + ((xmax - xmin) * i) / steps
    const y = f(x)
    if (!Number.isFinite(y) || Math.abs(y) > yLimit) {
      pen = false
      continue
    }
    parts.push(`${pen ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`)
    pen = true
  }
  return parts.join(' ')
}

function axes(xr = 5.2, yr = 8.6): El[] {
  const out: El[] = []
  out.push({ t: 'line', x1: px(-xr), y1: py(0), x2: px(xr), y2: py(0), cls: 'axis' })
  out.push({ t: 'line', x1: px(0), y1: py(-0.6), x2: px(0), y2: py(yr), cls: 'axis' })
  out.push({ t: 'text', x: px(xr) - 6, y: py(0) - 8, text: 'n/x', cls: 'axis-label' })
  out.push({ t: 'text', x: px(0) + 8, y: py(yr) + 12, text: 'y', cls: 'axis-label' })
  return out
}

/* ================= 数列示意 ================= */
function seqScene(): { els: El[]; readout: string; caption: string } {
  const { mode } = props.visual
  const s = slider.value
  const els: El[] = axes(5.6, 8.8)
  if (mode === 'concept') {
    const term = (n: number) => (n * (n + 1)) / 6
    for (let n = 1; n <= 6; n++) {
      const y = term(n)
      els.push({
        t: 'point',
        cx: px(n),
        cy: py(y),
        cls: n === Math.round(s) ? 'point on' : 'point'
      })
    }
    const k = Math.round(s)
    els.push({ t: 'text', x: px(k) + 6, y: py(term(k)) - 10, text: `a${k}`, cls: 'label strong' })
    return {
      els,
      caption: '数列是定义在正整数集上的函数，通项公式 aₙ=n(n+1)/6 给出每一项。',
      readout: `aₙ = n(n+1)/6，n = ${k} 时 a${k} = ${term(k).toFixed(2)}`
    }
  }
  if (mode === 'arithmetic') {
    const term = (n: number) => 1 + (n - 1) * s
    for (let n = 1; n <= 6; n++) {
      els.push({ t: 'point', cx: px(n), cy: py(term(n)), cls: props.step >= 1 ? 'point on' : 'point' })
    }
    els.push({ t: 'path', d: segPath([0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n * 0.8, term(n * 0.8)])), cls: 'curve' })
    const s6 = 6 * 1 + (6 * 5 * s) / 2
    return {
      els,
      caption: '等差数列的通项 aₙ=a₁+(n−1)d 是关于 n 的一次函数，图象是一条直线上的点列。',
      readout: `a₁ = 1，d = ${s.toFixed(1)}，a₆ = ${term(6).toFixed(2)}，S₆ = ${s6.toFixed(2)}`
    }
  }
  if (mode === 'geometric') {
    const term = (n: number) => Math.pow(s, n - 1)
    for (let n = 1; n <= 6; n++) {
      els.push({ t: 'point', cx: px(n), cy: py(term(n)), cls: props.step >= 1 ? 'point on' : 'point' })
    }
    els.push({ t: 'path', d: segPath([0, 1, 2, 3, 4, 5, 6].map((n) => [n, term(n)])), cls: 'curve' })
    const s6 = Math.abs(s - 1) < 1e-6 ? 6 : (1 - Math.pow(s, 6)) / (1 - s)
    return {
      els,
      caption: '等比数列的通项 aₙ=a₁qⁿ⁻¹ 随 n 指数变化，q>1 时递增、0<q<1 时递减。',
      readout: `a₁ = 1，q = ${s.toFixed(1)}，a₅ = ${term(5).toFixed(2)}，S₆ = ${s6.toFixed(2)}`
    }
  }
  const k = Math.max(1, Math.round(s))
  for (let n = 1; n <= 4; n++) {
    els.push({
      t: 'point',
      cx: px(n),
      cy: py(2 * n - 1),
      cls: n <= k ? 'point on' : 'point'
    })
  }
  els.push({ t: 'text', x: px(4.4), y: py(2 * k - 1), text: `1+3+…+${2 * k - 1} = ${k}²`, cls: 'label strong' })
  return {
    els,
    caption: '数学归纳法：先验证 n=1，再由 n=k 推出 n=k+1，从而对一切正整数成立。',
    readout: `前 ${k} 个奇数之和 = ${k}² = ${k * k}（归纳递推增加项 ${2 * k + 1}）`
  }
}

/* ================= 导数示意 ================= */
function derivScene(): { els: El[]; readout: string; caption: string } {
  const { mode } = props.visual
  const s = slider.value
  const els: El[] = axes(5.2, 8.8)
  if (mode === 'concept') {
    const x0 = s
    const f = (x: number) => (x * x) / 2
    els.push({ t: 'path', d: fnPath(f, -4, 4, 120), cls: 'curve' })
    const k = x0
    els.push({
      t: 'path',
      d: segPath([
        [x0 - 2, f(x0) + k * -2],
        [x0 + 2, f(x0) + k * 2]
      ]),
      cls: 'aux'
    })
    els.push({ t: 'point', cx: px(x0), cy: py(f(x0)), cls: props.step >= 1 ? 'point on' : 'point' })
    return {
      els,
      caption: '切线的斜率就是函数在该点处的导数，即瞬时变化率。',
      readout: `f(x)=x²/2，x₀=${x0.toFixed(1)}，切点 (${x0.toFixed(1)}, ${f(x0).toFixed(2)})，斜率 f′(x₀)=${k.toFixed(2)}`
    }
  }
  if (mode === 'calc') {
    const a = s
    const f = (x: number) => a * x * x
    els.push({ t: 'path', d: fnPath(f, -2.6, 2.6, 120), cls: 'curve' })
    els.push({
      t: 'path',
      d: segPath([
        [-1, f(1) + 2 * a * -2],
        [3, f(1) + 2 * a * 2]
      ]),
      cls: 'aux'
    })
    els.push({ t: 'point', cx: px(1), cy: py(f(1)), cls: props.step >= 1 ? 'point on' : 'point' })
    return {
      els,
      caption: '利用基本初等函数导数与求导法则可以求曲线在任意点处的切线。',
      readout: `f(x)=${a.toFixed(1)}x²，f′(x)=${(2 * a).toFixed(1)}x，在 x=1 处斜率 = ${(2 * a).toFixed(2)}`
    }
  }
  const a = s
  const f = (x: number) => (x * x * x) / 3 - a * x
  els.push({ t: 'path', d: fnPath(f, -4, 4, 160), cls: 'curve' })
  const r = Math.sqrt(a)
  const extrema: [number, number][] = [
    [-r, f(-r)],
    [r, f(r)]
  ]
  for (const [x, y] of extrema) {
    if (Number.isFinite(x) && Number.isFinite(y) && Math.abs(y) <= 8.4) {
      els.push({ t: 'point', cx: px(x), cy: py(y), cls: props.step >= 1 ? 'point on' : 'point' })
    }
  }
  els.push({ t: 'line', x1: px(-r), y1: py(-8.4), x2: px(-r), y2: py(8.4), cls: 'aux' })
  els.push({ t: 'line', x1: px(r), y1: py(-8.4), x2: px(r), y2: py(8.4), cls: 'aux' })
  return {
    els,
    caption: '导数的正负决定函数的单调性，导数为零且左右变号处取得极值。',
    readout: `f(x)=x³/3−${a.toFixed(1)}x，f′(x)=x²−${a.toFixed(1)}，极值点 x=±${r.toFixed(2)}，极大值 ${f(-r).toFixed(2)}，极小值 ${f(r).toFixed(2)}`
  }
}

/* ================= 计数原理示意 ================= */
function countScene(): { els: El[]; readout: string; caption: string } {
  const { mode } = props.visual
  const s = slider.value
  const els: El[] = []
  if (mode === 'principles') {
    const m = Math.max(1, Math.round(s))
    const n = 3
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        els.push({
          t: 'point',
          cx: 160 + i * 90 + j * 20,
          cy: 120 + i * 50,
          cls: props.step >= 1 ? 'point on' : 'point'
        })
      }
      els.push({
        t: 'text',
        x: 80,
        y: 126 + i * 50,
        text: `第 ${i + 1} 步`,
        cls: 'label'
      })
    }
    return {
      els,
      caption: '分步乘法计数原理：完成一件事需要 n 个步骤，各步方法数相乘。',
      readout: `分 ${m} 步，每步有 ${n} 种方法，共有 ${m}×${n} = ${m * n} 种方法`
    }
  }
  if (mode === 'perm') {
    const n = Math.max(2, Math.round(s))
    for (let i = 0; i < n; i++) {
      const cx = 320 - ((n - 1) * 60) / 2 + i * 60
      els.push({ t: 'circle', cx, cy: 180, r: 16, cls: 'area' })
      els.push({ t: 'text', x: cx - 4, y: 186, text: String(i + 1), cls: 'label strong' })
    }
    if (props.step >= 1) {
      els.push({ t: 'circle', cx: 320 - ((n - 1) * 60) / 2, cy: 180, r: 22, cls: 'point on' })
    }
    const a = n * (n - 1)
    const c = a / 2
    return {
      els,
      caption: '排列与组合的区别在于是否与顺序有关：有序用排列数 A，无序用组合数 C。',
      readout: `n = ${n}：Aₙ² = ${n}×${(n - 1).toFixed(0)} = ${a.toFixed(0)}，Cₙ² = Aₙ²/2! = ${c.toFixed(0)}`
    }
  }
  const n = Math.max(1, Math.round(s))
  for (let k = 0; k <= n; k++) {
    let coeff = 1
    for (let j = 0; j <= k; j++) {
      if (j > 0) coeff = (coeff * (k - j + 1)) / j
      const cx = 320 - (k * 44) / 2 + j * 44
      els.push({ t: 'text', x: cx - 8, y: 80 + k * 42, text: String(Math.round(coeff)), cls: 'label' })
    }
  }
  let mid = 1
  for (let j = 1; j <= Math.floor(n / 2); j++) mid = (mid * (n - j + 1)) / j
  return {
    els,
    caption: '二项式定理：展开式的二项式系数恰好是杨辉三角的第 n 行，系数和为 2ⁿ。',
    readout: `n = ${n}：二项式系数和 2^${n} = ${Math.pow(2, n)}，中间二项式系数 ≈ ${Math.round(mid)}`
  }
}

/* ================= 概率分布示意 ================= */
function probScene(): { els: El[]; readout: string; caption: string } {
  const { mode } = props.visual
  const s = slider.value
  const els: El[] = []
  if (mode === 'cprob') {
    const pA = s
    const pAB = pA * 0.5
    els.push({ t: 'rect', x: 60, y: 60, w: 520, h: 240, cls: 'area' })
    els.push({ t: 'circle', cx: 250, cy: 180, r: 70 + pA * 30, cls: 'curve' })
    els.push({ t: 'circle', cx: 390, cy: 180, r: 80, cls: 'aux' })
    els.push({ t: 'text', x: 170, y: 110, text: 'A', cls: 'label strong' })
    els.push({ t: 'text', x: 420, y: 110, text: 'B', cls: 'label strong' })
    if (props.step >= 1) els.push({ t: 'point', cx: 320, cy: 180, cls: 'point on' })
    return {
      els,
      caption: '条件概率：在事件 A 发生的条件下事件 B 发生的概率 P(B|A)=P(AB)/P(A)。',
      readout: `P(A)=${pA.toFixed(2)}，P(B|A)=0.50，P(AB)=P(A)P(B|A)=${pAB.toFixed(3)}`
    }
  }
  if (mode === 'normal') {
    const sigma = s
    const gx = (x: number) => 320 + x * 70
    const gy = (y: number) => 310 - y * 320
    const pdf = (x: number) => Math.exp((-x * x) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI))
    const pts: [number, number][] = []
    for (let i = 0; i <= 160; i++) {
      const x = -4 + (8 * i) / 160
      const y = pdf(x)
      if (Number.isFinite(y)) pts.push([x, y])
    }
    const d = pts
      .map(([x, y], i) => `${i ? 'L' : 'M'}${gx(x).toFixed(1)} ${gy(y).toFixed(1)}`)
      .join(' ')
    els.push({ t: 'line', x1: 40, y1: 310, x2: 600, y2: 310, cls: 'axis' })
    els.push({ t: 'path', d, cls: 'curve' })
    for (const m of [-2, -1, 1, 2]) {
      els.push({
        t: 'line',
        x1: gx(m * sigma),
        y1: 310,
        x2: gx(m * sigma),
        y2: 90,
        cls: 'aux'
      })
    }
    els.push({ t: 'line', x1: gx(0), y1: 310, x2: gx(0), y2: 50, cls: 'aux' })
    if (props.step >= 1) els.push({ t: 'point', cx: gx(0), cy: gy(pdf(0)), cls: 'point on' })
    return {
      els,
      caption: '正态曲线关于 x=μ 对称，σ 越小曲线越“瘦高”，σ 越大曲线越“矮胖”。',
      readout: `N(0, ${sigma.toFixed(1)}²)：峰值 ${(1 / (sigma * Math.sqrt(2 * Math.PI))).toFixed(3)}，P(|X|<σ)≈0.6827，P(|X|<2σ)≈0.9545`
    }
  }
  const dist: { label: string; p: number }[] = []
  if (mode === 'rvar') {
    const p = s
    dist.push({ label: '0', p: (1 - p) * (1 - p) })
    dist.push({ label: '1', p: 2 * p * (1 - p) })
    dist.push({ label: '2', p: p * p })
  } else if (mode === 'numc') {
    const p = s
    dist.push({ label: '0', p: 1 - p })
    dist.push({ label: '1', p })
  } else {
    const p = s
    let coeff = 1
    for (let k = 0; k <= 4; k++) {
      if (k > 0) coeff = (coeff * (4 - k + 1)) / k
      dist.push({ label: String(k), p: coeff * Math.pow(p, k) * Math.pow(1 - p, 4 - k) })
    }
  }
  const baseY = 300
  const scaleY = 180
  const stepX = 480 / Math.max(1, dist.length)
  dist.forEach((d, i) => {
    const bx = 80 + i * stepX + stepX * 0.25
    const bw = stepX * 0.5
    const bh = Math.max(0, d.p * scaleY)
    els.push({ t: 'rect', x: bx, y: baseY - bh, w: bw, h: bh, cls: props.step >= 1 ? 'area' : 'curve' })
    els.push({ t: 'text', x: bx + bw / 2 - 6, y: baseY + 22, text: d.label, cls: 'label' })
    els.push({ t: 'text', x: bx + bw / 2 - 18, y: baseY - bh - 8, text: d.p.toFixed(2), cls: 'label' })
  })
  els.push({ t: 'line', x1: 60, y1: baseY, x2: 600, y2: baseY, cls: 'axis' })
  if (mode === 'rvar') {
    return {
      els,
      caption: '分布列表示离散型随机变量取各个值的概率，各概率之和为 1。',
      readout: `X~B(2,${s.toFixed(2)})：P(0)=${dist[0].p.toFixed(3)}，P(1)=${dist[1].p.toFixed(3)}，P(2)=${dist[2].p.toFixed(3)}，E(X)=${(2 * s).toFixed(2)}`
    }
  }
  if (mode === 'numc') {
    return {
      els,
      caption: '期望描述平均水平，方差描述偏离平均值的程度：D(X)=E(X²)−[E(X)]²。',
      readout: `P(X=1)=${s.toFixed(2)}：E(X)=${s.toFixed(2)}，D(X)=${(s * (1 - s)).toFixed(3)}，E(2X+1)=${(2 * s + 1).toFixed(2)}`
    }
  }
  const p2 = dist[2].p
  return {
    els,
    caption: 'n 次独立重复试验中事件发生的次数服从二项分布 B(n,p)。',
    readout: `X~B(4,${s.toFixed(2)})：E(X)=${(4 * s).toFixed(2)}，D(X)=${(4 * s * (1 - s)).toFixed(2)}，P(X=2)=${p2.toFixed(3)}`
  }
}

/* ================= 统计示意 ================= */
function statScene(): { els: El[]; readout: string; caption: string } {
  const { mode } = props.visual
  const s = slider.value
  const els: El[] = axes(5.4, 8.8)
  if (mode === 'corr') {
    const r = s
    const spread = Math.sqrt(Math.max(0, 1 - r * r))
    for (let i = 0; i < 12; i++) {
      const x = -3 + 0.55 * i
      const y = r * x * 0.8 + 0.7 * spread * Math.sin(i * 1.9)
      els.push({ t: 'point', cx: px(x), cy: py(y), cls: props.step >= 1 ? 'point on' : 'point' })
    }
    els.push({ t: 'path', d: segPath([[-4, -4 * r * 0.8], [4, 4 * r * 0.8]]), cls: 'aux' })
    return {
      els,
      caption: '散点图可以直观看出相关方向：从左下到右上为正相关，r>0；反之为负相关。',
      readout: `r = ${r.toFixed(2)}，${Math.abs(r) < 0.3 ? '线性相关很弱' : r > 0 ? '正相关' : '负相关'}（|r| 越接近 1 线性相关越强）`
    }
  }
  if (mode === 'regress') {
    const b = s
    const a = 0.5
    for (let i = 0; i < 7; i++) {
      const x = i * 0.7
      const y = b * x + a + 0.25 * Math.sin(i * 1.7)
      els.push({ t: 'point', cx: px(x), cy: py(y), cls: props.step >= 1 ? 'point on' : 'point' })
      els.push({ t: 'line', x1: px(x), y1: py(y), x2: px(x), y2: py(b * x + a), cls: 'aux' })
    }
    els.push({ t: 'path', d: segPath([[-1, -b + a], [4.6, 4.6 * b + a]]), cls: 'curve' })
    return {
      els,
      caption: '经验回归直线 ŷ=b̂x+â 经过样本中心点 (x̄,ȳ)，竖直小线段表示残差。',
      readout: `ŷ = ${b.toFixed(2)}x + ${a.toFixed(2)}，x=4 时 ŷ = ${(4 * b + a).toFixed(2)}（b>0 表示正相关）`
    }
  }
  const chi = s
  const gx = (x: number) => 60 + x * 26
  const gy = (y: number) => 310 - y * 300
  const pts: [number, number][] = []
  for (let i = 0; i <= 200; i++) {
    const x = 0.05 + (19.95 * i) / 200
    const y = Math.exp(-x / 2) / Math.sqrt(2 * Math.PI * x)
    if (Number.isFinite(y)) pts.push([x, y])
  }
  const d = pts
    .map(([x, y], i) => `${i ? 'L' : 'M'}${gx(x).toFixed(1)} ${gy(y).toFixed(1)}`)
    .join(' ')
  els.push({ t: 'line', x1: 40, y1: 310, x2: 620, y2: 310, cls: 'axis' })
  els.push({ t: 'path', d, cls: 'curve' })
  els.push({ t: 'line', x1: gx(3.841), y1: 310, x2: gx(3.841), y2: 80, cls: 'aux' })
  els.push({ t: 'line', x1: gx(6.635), y1: 310, x2: gx(6.635), y2: 80, cls: 'aux' })
  els.push({ t: 'line', x1: gx(10.828), y1: 310, x2: gx(10.828), y2: 140, cls: 'aux' })
  els.push({ t: 'text', x: gx(3.841) - 16, y: 70, text: '3.841', cls: 'label' })
  els.push({ t: 'text', x: gx(6.635) - 16, y: 70, text: '6.635', cls: 'label' })
  els.push({ t: 'point', cx: gx(Math.max(0, chi)), cy: 310, cls: props.step >= 1 ? 'point on' : 'point' })
  const level = chi > 10.828 ? 'α=0.001' : chi > 6.635 ? 'α=0.01' : chi > 3.841 ? 'α=0.05' : chi > 2.706 ? 'α=0.1' : '不拒绝独立'
  return {
    els,
    caption: '独立性检验：χ² 越大，观测数据与“两个变量独立”的假设偏离越大。',
    readout: `χ² = ${chi.toFixed(1)}，临界值 3.841(α=0.05)、6.635(α=0.01)：${level}`
  }
}

const scene = computed(() => {
  const kind = props.visual.kind
  if (kind === 'seq') return seqScene()
  if (kind === 'deriv') return derivScene()
  if (kind === 'count') return countScene()
  if (kind === 'prob') return probScene()
  return statScene()
})

const sliderText = computed(() => {
  const d = sliderDef.value
  return `${slider.value.toFixed(d.step < 1 ? 2 : 0)}${d.unit}`
})
</script>

<template>
  <div class="m4-figure" :class="[`fig-${visual.kind}`, `mode-${visual.mode}`, { playing }]">
    <div class="m4-figure-head">
      <span class="m4-figure-title">动态示意图</span>
      <span class="m4-figure-caption">{{ scene.caption }}</span>
    </div>
    <svg class="m4-svg" :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="scene.caption">
      <rect x="0" y="0" :width="W" :height="H" class="m4-svg-bg" />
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
    <div class="m4-figure-controls">
      <label class="m4-slider">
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
      <div class="m4-readout">{{ scene.readout }}</div>
    </div>
  </div>
</template>
