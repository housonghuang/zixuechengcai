export function niceStep(span: number) {
  const raw = span / 8
  const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)))
  const n = raw / pow
  const mult = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10
  return mult * pow
}

export function makeTicks(min: number, max: number, maxCount = 24) {
  const step = niceStep(max - min)
  const start = Math.ceil(min / step) * step
  const arr: number[] = []
  for (let v = start; v <= max + 1e-9 && arr.length < maxCount; v += step) {
    arr.push(+v.toFixed(8))
  }
  return arr
}

/** 生成 π/den 的整数倍刻度，用于三角函数图像。 */
export function makePiTicks(min: number, max: number, den = 2, maxCount = 24) {
  const step = Math.PI / den
  const start = Math.ceil(min / step) * step
  const arr: number[] = []
  for (let v = start; v <= max + 1e-9 && arr.length < maxCount; v += step) {
    arr.push(+v.toFixed(8))
  }
  return arr
}

export function fmt(v: number) {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) >= 100) return v.toFixed(0)
  return v.toFixed(2).replace(/\.?0+$/, '')
}

/** 把弧度值格式化为 π 的分数形式，如 π/2、3π/4、−π/3；无法化简时用 0.35π。 */
export function fmtPi(x: number) {
  if (!Number.isFinite(x)) return '—'
  const t = x / Math.PI
  if (Math.abs(t) < 1e-8) return '0'
  for (let q = 1; q <= 12; q++) {
    const p = Math.round(t * q)
    if (Math.abs(t - p / q) < 1e-3) {
      if (p === 0) return '0'
      const sign = p < 0 ? '−' : ''
      const ap = Math.abs(p)
      if (q === 1) return `${sign}${ap === 1 ? '' : ap}π`
      return `${sign}${ap === 1 ? '' : ap}π/${q}`
    }
  }
  return `${t.toFixed(2)}π`
}

function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    const t = a % b
    a = b
    b = t
  }
  return a || 1
}

function toFraction(v: number, maxDen = 100) {
  for (let q = 1; q <= maxDen; q++) {
    const p = Math.round(v * q)
    if (Math.abs(v - p / q) < 1e-8) return { p, q }
  }
  return null
}

function simplifySqrt(n: number) {
  if (!Number.isFinite(n) || n < 0) return { s: 1, m: n }
  let s = 1
  let m = n
  for (let i = Math.floor(Math.sqrt(n)); i >= 2; i--) {
    const q = n / (i * i)
    if (Math.abs(q - Math.round(q)) < 1e-8) {
      s = i
      m = q
      break
    }
  }
  return { s, m }
}

/** 把系数 × √m 写成带根号的简洁形式。 */
export function fmtCoeffRadical(coeff: number, m: number) {
  if (Math.abs(m - 1) < 1e-8) return fmt(coeff)
  const sign = coeff < 0 ? '−' : ''
  const c = Math.abs(coeff)
  if (Math.abs(c - 1) < 1e-8) return `${sign}√${fmt(m)}`
  const frac = toFraction(c, 100)
  if (frac && frac.q > 1) return `${sign}${frac.p}√${fmt(m)}/${frac.q}`
  return `${sign}${fmt(c)}√${fmt(m)}`
}

/** 对勾函数 y=x+k/x 的极值坐标分量：mult × √k（mult=1 或 2）。 */
export function fmtHookValue(k: number, mult = 1, negative = false) {
  const p0 = Math.round(k * 2)
  const q0 = 2
  const g = gcd(p0, q0)
  const p = p0 / g
  const q = q0 / g
  const n = p * q
  const { s, m } = simplifySqrt(n)
  const coeff = (mult * s) / q
  const text = fmtCoeffRadical(coeff, m)
  return negative ? (text.startsWith('−') ? text.slice(1) : `−${text}`) : text
}

/** 二次方程 ax²+bx+c=0 的根，保留根号形式。 */
export function fmtQuadraticRoot(a: number, b: number, c: number, plus: boolean) {
  const d = b * b - 4 * a * c
  if (d < 0) return null
  const sqrtD = Math.sqrt(d)
  const rational = toFraction(sqrtD, 100)
  if (rational) {
    const x = (-b + (plus ? 1 : -1) * sqrtD) / (2 * a)
    return fmt(x)
  }

  const { s, m } = simplifySqrt(d)
  if (Math.abs(b) < 1e-8) {
    const coeff = ((plus ? 1 : -1) * s) / (2 * a)
    return fmtCoeffRadical(coeff, m)
  }
  const sign = plus ? '+' : '−'
  const radical = s === 1 ? `√${fmt(m)}` : `${fmt(s)}√${fmt(m)}`
  const numerator = `${fmt(-b)} ${sign} ${radical}`
  const den = fmt(2 * a)
  return den === '1' ? `(${numerator})` : `(${numerator})/${den}`
}

/** 函数浏览器中的函数类型。 */
export type FunctionMode =
  | 'quadratic'
  | 'exponential'
  | 'log'
  | 'power'
  | 'hook'
  | 'sine'
  | 'cosine'
  | 'tangent'
  | 'asin'

export type TrigKind = 'sine' | 'cosine' | 'tangent'
export type MonotonicDir = 'up' | 'down'

export interface MonotonicInput {
  mode: FunctionMode
  a?: number
  b?: number
  base?: number
  alpha?: number
  k?: number
  amp?: number
  omega?: number
  phi?: number
}

export interface MonotonicText {
  up: string[]
  down: string[]
}

export interface MonotonicBand {
  x0: number
  x1: number
  dir: MonotonicDir
}

/**
 * 弧度显示：能化为 π 的简单分数（含滑块近似值）时写成 π 形式，
 * 否则按普通小数输出，避免把任意滑块值都写成不准确的 0.xxπ。
 */
export function fmtAngle(v: number) {
  if (!Number.isFinite(v)) return '—'
  const t = v / Math.PI
  for (let q = 1; q <= 12; q++) {
    const p = Math.round(t * q)
    if (Math.abs(t - p / q) < 1e-3) return fmtPi(v)
  }
  return fmt(v)
}

/** 周期步长写成含 k 的 π 形式，如 2π → 2kπ、π/2 → kπ/2；非 π 倍数退回 k·数值。 */
export function fmtKStep(step: number) {
  const t = step / Math.PI
  for (let q = 1; q <= 12; q++) {
    const p = Math.round(t * q)
    if (p > 0 && Math.abs(t - p / q) < 1e-6) {
      const pText = p === 1 ? '' : String(p)
      return q === 1 ? `${pText}kπ` : `${pText}kπ/${q}`
    }
  }
  return `k·${fmt(step)}`
}

function withK(base: number, step: number) {
  if (Math.abs(base) < 1e-8) return fmtKStep(step)
  return `${fmtAngle(base)} + ${fmtKStep(step)}`
}

function solvePiOffset(offset: number, omega: number, phi: number, step?: number) {
  const w = omega || 1
  return withK((offset - phi) / w, step ?? Math.PI / w)
}

/** 三角函数的周期（文本），如 π、2π/3。 */
export function trigPeriod(kind: TrigKind, omega: number) {
  const w = omega || 1
  return fmtAngle((kind === 'tangent' ? Math.PI : 2 * Math.PI) / w)
}

/** 三角函数的零点通解 x（不含 “x =” 前缀），如 −π/6 + kπ/2。 */
export function trigZeroExpr(kind: TrigKind, omega: number, phi: number) {
  return solvePiOffset(kind === 'cosine' ? Math.PI / 2 : 0, omega, phi)
}

/**
 * 三角函数对称中心横坐标的通解 x（不含 “(” 与 “,0)”）。
 * 正弦 / 余弦与零点相同；正切满足 ωx+φ=kπ/2，相邻中心间距为 π/(2ω)。
 */
export function trigCenterExpr(kind: TrigKind, omega: number, phi: number) {
  if (kind === 'tangent') {
    const w = omega || 1
    return solvePiOffset(0, omega, phi, Math.PI / (2 * w))
  }
  return solvePiOffset(kind === 'cosine' ? Math.PI / 2 : 0, omega, phi)
}

/** 正弦 / 余弦函数对称轴的通解 x。 */
export function trigAxisExpr(kind: 'sine' | 'cosine', omega: number, phi: number) {
  return solvePiOffset(kind === 'sine' ? Math.PI / 2 : 0, omega, phi)
}

/** 正切函数渐近线的通解 x。 */
export function trigAsymptoteExpr(omega: number, phi: number) {
  return solvePiOffset(Math.PI / 2, omega, phi)
}

export function quadraticMonotonic(a: number, b: number): MonotonicText {
  if (a === 0) {
    if (b > 0) return { up: ['R'], down: [] }
    if (b < 0) return { up: [], down: ['R'] }
    return { up: [], down: [] }
  }
  const vx = fmt(-b / (2 * a))
  return a > 0
    ? { up: [`[${vx}, +∞)`], down: [`(−∞, ${vx}]`] }
    : { up: [`(−∞, ${vx}]`], down: [`[${vx}, +∞)`] }
}

export function baseMonotonic(base: number, domain: 'R' | '(0, +∞)'): MonotonicText {
  if (base > 1) return { up: [domain], down: [] }
  if (base > 0 && base < 1) return { up: [], down: [domain] }
  return { up: [], down: [] }
}

export function powerMonotonic(alpha: number): MonotonicText {
  if (alpha > 0) return { up: ['(0, +∞)'], down: [] }
  if (alpha < 0) return { up: [], down: ['(0, +∞)'] }
  return { up: [], down: [] }
}

export function hookMonotonic(k: number): MonotonicText {
  if (k > 0) {
    const pos = fmtHookValue(k, 1, false)
    const neg = fmtHookValue(k, 1, true)
    return {
      up: [`(−∞, ${neg}]`, `[${pos}, +∞)`],
      down: [`[${neg}, 0)`, `(0, ${pos}]`]
    }
  }
  return { up: ['(−∞, 0)', '(0, +∞)'], down: [] }
}

interface TrigPiece {
  dir: MonotonicDir
  lo: number
  hi: number
  step: number
  open: boolean
}

/** 三角函数单调区间的基本段（k = 0 时的区间与周期步长）。 */
function trigPieces(kind: TrigKind, amp: number, omega: number, phi: number): TrigPiece[] {
  const w = omega || 1
  if (kind === 'tangent') {
    return [
      {
        dir: 'up',
        lo: (-Math.PI / 2 - phi) / w,
        hi: (Math.PI / 2 - phi) / w,
        step: Math.PI / w,
        open: true
      }
    ]
  }
  if (amp === 0) return []
  const step = (2 * Math.PI) / w
  const flip = amp < 0
  const base =
    kind === 'sine'
      ? [
          { dir: 'up' as const, lo: -Math.PI / 2, hi: Math.PI / 2 },
          { dir: 'down' as const, lo: Math.PI / 2, hi: (3 * Math.PI) / 2 }
        ]
      : [
          { dir: 'up' as const, lo: -Math.PI, hi: 0 },
          { dir: 'down' as const, lo: 0, hi: Math.PI }
        ]
  return base.map((seg) => ({
    dir: flip ? (seg.dir === 'up' ? 'down' : 'up') : seg.dir,
    lo: (seg.lo - phi) / w,
    hi: (seg.hi - phi) / w,
    step,
    open: false
  }))
}

export function trigMonotonic(
  kind: TrigKind,
  amp: number,
  omega: number,
  phi: number
): MonotonicText {
  const out: MonotonicText = { up: [], down: [] }
  for (const p of trigPieces(kind, amp, omega, phi)) {
    const text = `${p.open ? '(' : '['}${withK(p.lo, p.step)}, ${withK(p.hi, p.step)}${p.open ? ')' : ']'}`
    out[p.dir].push(text)
  }
  return out
}

/** 统一计算各函数的单调区间文本（周期函数自动带 k∈Z 的通解形式）。 */
export function monotonicIntervals(input: MonotonicInput): MonotonicText {
  switch (input.mode) {
    case 'quadratic':
      return quadraticMonotonic(input.a ?? 1, input.b ?? 0)
    case 'exponential':
      return baseMonotonic(input.base ?? 2, 'R')
    case 'log':
      return baseMonotonic(input.base ?? 2, '(0, +∞)')
    case 'power':
      return powerMonotonic(input.alpha ?? 2)
    case 'hook':
      return hookMonotonic(input.k ?? 2)
    case 'sine':
    case 'cosine':
    case 'tangent':
      return trigMonotonic(input.mode, input.amp ?? 1, input.omega ?? 1, input.phi ?? 0)
    case 'asin':
      return trigMonotonic('sine', input.amp ?? 1, input.omega ?? 1, input.phi ?? 0)
  }
}

function clipBand(
  dir: MonotonicDir,
  lo: number,
  hi: number,
  xMin: number,
  xMax: number,
  out: MonotonicBand[]
) {
  const a = Math.max(lo, xMin)
  const b = Math.min(hi, xMax)
  if (b - a > 1e-9) {
    out.push({ x0: a === 0 ? 0 : a, x1: b === 0 ? 0 : b, dir })
  }
}

function pushPeriodicBand(
  p: TrigPiece,
  xMin: number,
  xMax: number,
  out: MonotonicBand[]
) {
  const kStart = Math.ceil((xMin - p.hi) / p.step)
  const kEnd = Math.floor((xMax - p.lo) / p.step)
  for (let k = kStart; k <= kEnd; k++) {
    clipBand(p.dir, p.lo + k * p.step, p.hi + k * p.step, xMin, xMax, out)
  }
}

/** 当前视口内用于着色的单调区间带（按 x0 排序）。 */
export function monotonicBands(
  input: MonotonicInput,
  xMin: number,
  xMax: number
): MonotonicBand[] {
  const out: MonotonicBand[] = []
  const mode = input.mode
  if (mode === 'quadratic') {
    const a = input.a ?? 1
    const b = input.b ?? 0
    if (a === 0) {
      if (b > 0) clipBand('up', -Infinity, Infinity, xMin, xMax, out)
      else if (b < 0) clipBand('down', -Infinity, Infinity, xMin, xMax, out)
    } else {
      const vx = -b / (2 * a)
      const left: MonotonicDir = a > 0 ? 'down' : 'up'
      const right: MonotonicDir = a > 0 ? 'up' : 'down'
      clipBand(left, -Infinity, vx, xMin, xMax, out)
      clipBand(right, vx, Infinity, xMin, xMax, out)
    }
  } else if (mode === 'exponential') {
    const base = input.base ?? 2
    if (base > 1) clipBand('up', -Infinity, Infinity, xMin, xMax, out)
    else if (base > 0 && base < 1) clipBand('down', -Infinity, Infinity, xMin, xMax, out)
  } else if (mode === 'log') {
    const base = input.base ?? 2
    if (base > 0 && base !== 1) {
      const dir: MonotonicDir = base > 1 ? 'up' : 'down'
      clipBand(dir, 0, Infinity, xMin, xMax, out)
    }
  } else if (mode === 'power') {
    const alpha = input.alpha ?? 2
    if (alpha > 0) clipBand('up', 0, Infinity, xMin, xMax, out)
    else if (alpha < 0) clipBand('down', 0, Infinity, xMin, xMax, out)
  } else if (mode === 'hook') {
    const k = input.k ?? 2
    if (k > 0) {
      const s = Math.sqrt(Math.abs(k))
      clipBand('up', -Infinity, -s, xMin, xMax, out)
      clipBand('down', -s, 0, xMin, xMax, out)
      clipBand('down', 0, s, xMin, xMax, out)
      clipBand('up', s, Infinity, xMin, xMax, out)
    } else {
      clipBand('up', -Infinity, 0, xMin, xMax, out)
      clipBand('up', 0, Infinity, xMin, xMax, out)
    }
  } else {
    const kind = mode === 'asin' ? 'sine' : mode
    for (const p of trigPieces(kind, input.amp ?? 1, input.omega ?? 1, input.phi ?? 0)) {
      pushPeriodicBand(p, xMin, xMax, out)
    }
  }
  out.sort((a, b) => a.x0 - b.x0)
  return out
}

