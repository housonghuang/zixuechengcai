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

export function fmt(v: number) {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) >= 100) return v.toFixed(0)
  return v.toFixed(2).replace(/\.?0+$/, '')
}
