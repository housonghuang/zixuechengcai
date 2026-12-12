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
    if (Math.abs(t - p / q) < 1e-7) {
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

