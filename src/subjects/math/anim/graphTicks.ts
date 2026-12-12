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

