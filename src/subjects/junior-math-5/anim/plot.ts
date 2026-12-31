/** 函数采样与截断工具：曲线超出坐标视口时断开，避免被压成边界横线。 */
export function sampleCurve(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  px: (x: number) => number,
  py: (y: number) => number,
  samples = 240,
  exclude?: (x: number) => boolean
): string[] {
  const segments: string[] = []
  let current: string[] = []
  const pad = (yMax - yMin) * 0.02
  const lo = yMin - pad
  const hi = yMax + pad
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples
    if (exclude && exclude(x)) {
      if (current.length > 1) segments.push(current.join(' '))
      current = []
      continue
    }
    const y = fn(x)
    if (Number.isFinite(y) && y >= lo && y <= hi) {
      current.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`)
    } else if (current.length) {
      if (current.length > 1) segments.push(current.join(' '))
      current = []
    }
  }
  if (current.length > 1) segments.push(current.join(' '))
  return segments
}

/** 简单二次根式化简，用于二次方程展示 √Δ。 */
export function sqrtParts(n: number) {
  if (!Number.isFinite(n) || n < 0) return { s: 1, m: n }
  let s = 1
  let m = n
  for (let i = Math.floor(Math.sqrt(n)); i >= 2; i--) {
    const q = n / (i * i)
    if (Math.abs(q - Math.round(q)) < 1e-8) {
      s = i
      m = Math.round(q)
      break
    }
  }
  return { s, m }
}

export function fmtNum(n: number, d = 2) {
  if (!Number.isFinite(n)) return '—'
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
