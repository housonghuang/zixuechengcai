<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { coachVisuals, type CoachVisual } from './coachVisuals'
import { pingPong } from './useLabLoop'
import { fmtNum } from './plot'

const props = defineProps<{
  lessonId: string
  tabIndex: number
  step: number
  progress: number
  playing: boolean
}>()

const visual = computed<CoachVisual>(() => {
  const list = coachVisuals[props.lessonId] ?? []
  return list[props.tabIndex] ?? list[0] ?? { kind: 'similar', mode: 'concept', caption: '动态示意', param: 2 }
})
const param = ref(2)
watch(
  () => [props.lessonId, props.tabIndex] as const,
  () => {
    param.value = visual.value.param ?? 2
  },
  { immediate: true }
)
const p = computed(() => (props.playing ? pingPong(props.progress) : 0.6))
const pulse = computed(() => (props.playing ? 1 + 0.25 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 1))
const sideSign = computed(() => (props.step % 2 === 0 ? 1 : -1))

const sliderCfg = computed<{ min: number; max: number; step: number; label: string }>(() => {
  const k = visual.value.kind
  if (k === 'similar') return { min: 1, max: 4, step: 0.5, label: '相似比 / 比例 k' }
  if (k === 'trig') return { min: 15, max: 75, step: 5, label: '锐角 ∠A（度）' }
  if (k === 'view') return { min: 1, max: 8, step: 0.5, label: '物体高度 / 尺寸 h' }
  return { min: 1, max: 10, step: 1, label: '数量 / 参数' }
})

/* ---------- 相似图形 ---------- */
const simScale = computed(() => Math.max(0.5, Number(param.value)))
const simQuad = [
  { x: 0, y: 1.6 },
  { x: 1.4, y: 1.9 },
  { x: 1.8, y: 0.4 },
  { x: 0.4, y: 0 }
]
function polyStr(points: { x: number; y: number }[]) {
  return points.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')
}
const simOriginal = computed(() => simQuad.map((pt) => ({ x: 200 + pt.x * 26, y: 210 - pt.y * 26 })))
const simScaled = computed(() => simQuad.map((pt) => ({ x: 200 + pt.x * 26 * simScale.value, y: 210 - pt.y * 26 * simScale.value })))
const simParallelFrac = computed(() => 1 / (1 + Math.max(1, Number(param.value))))
const simParallel = computed(() => {
  const A = { x: 320, y: 32 }
  const B = { x: 130, y: 210 }
  const C = { x: 520, y: 210 }
  const f = simParallelFrac.value
  const D = { x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f }
  const E = { x: A.x + (C.x - A.x) * f, y: A.y + (C.y - A.y) * f }
  return { A, B, C, D, E }
})
const simProperty = computed(() => {
  const k = simScale.value
  const b1 = 50
  const h1 = 42
  const y = 218
  const t1 = { a: { x: 110, y: y - h1 }, b: { x: 110 - b1 / 2, y }, c: { x: 110 + b1 / 2, y } }
  const t2 = { a: { x: 390, y: y - h1 * k }, b: { x: 390 - (b1 * k) / 2, y }, c: { x: 390 + (b1 * k) / 2, y } }
  return { t1, t2 }
})
const simTreeH = computed(() => Math.max(1, Number(param.value)) * 4)
const simHom = computed(() => {
  const k = sideSign.value * simScale.value
  const ox = 200
  const oy = 200
  const unit = 22
  const pts = [
    { x: 1, y: 1.5 },
    { x: 2.2, y: 0.4 },
    { x: 0.4, y: 0 }
  ]
  return {
    ox,
    oy,
    unit,
    orig: pts.map((pt) => ({ x: ox + pt.x * unit, y: oy - pt.y * unit })),
    img: pts.map((pt) => ({ x: ox + pt.x * unit * k, y: oy - pt.y * unit * k })),
    k
  }
})

/* ---------- 锐角三角函数 ---------- */
const trigAngle = computed(() => Math.max(15, Math.min(75, Number(param.value))))
const trigGeo = computed(() => {
  const a = (trigAngle.value * Math.PI) / 180
  const b = 3
  const opp = b * Math.tan(a)
  const c = b / Math.cos(a)
  const scale = Math.min(140 / b, 140 / Math.max(0.1, opp))
  const A = { x: 110, y: 215 }
  const C = { x: A.x + b * scale, y: 215 }
  const B = { x: C.x, y: 215 - opp * scale }
  return { A, B, C, angle: trigAngle.value, sin: Math.sin(a), cos: Math.cos(a), tan: Math.tan(a), a, b, c, opp, oppPix: opp * scale }
})
const trigSpecial = computed(() => {
  const raw = trigAngle.value
  const deg = raw <= 37 ? 30 : raw >= 53 ? 60 : 45
  if (deg === 30) return { deg, sin: '1/2', cos: '√3/2', tan: '√3/3' }
  if (deg === 60) return { deg, sin: '√3/2', cos: '1/2', tan: '√3' }
  return { deg, sin: '√2/2', cos: '√2/2', tan: '1' }
})
const trigSolve = computed(() => {
  const deg = trigAngle.value
  const rad = (deg * Math.PI) / 180
  const c = 10
  const a = c * Math.sin(rad)
  const b = c * Math.cos(rad)
  const scale = Math.min(150 / c, 150 / c)
  const A = { x: 120, y: 215 }
  const C = { x: A.x + b * scale, y: 215 }
  const B = { x: C.x, y: 215 - a * scale }
  return { A, B, C, deg, Bdeg: 90 - deg, a, b, c, scale }
})
const trigApply = computed(() => {
  const rad = (trigAngle.value * Math.PI) / 180
  const h = 10 * Math.tan(rad)
  const scale = Math.min(170 / 10, 150 / Math.max(0.1, h))
  const baseX = 120
  const groundY = 220
  const bx = baseX + 10 * scale
  return { baseX, groundY, bx, topY: groundY - h * scale, h }
})

/* ---------- 投影与视图 ---------- */
const viewPole = computed(() => {
  const h = Math.max(1, Number(param.value))
  const shadow = h / Math.tan(Math.PI / 4)
  const scale = 120 / Math.max(1, h, shadow)
  return { x: 140, groundY: 215, h, shadow, hp: h * scale, sp: shadow * scale }
})
const viewDraw = computed(() => {
  const h = Math.max(1, Number(param.value))
  return { l: 130, w: 75, h: h * 12 }
})
const viewRestore = computed(() => {
  const h = Math.max(1, Number(param.value))
  const r = 2
  const l = Math.sqrt(r * r + h * h)
  return { r, h, l, volume: (Math.PI * r * r * h) / 3, lateral: Math.PI * r * l }
})

/* ---------- 概率 ---------- */
const probCount = computed(() => Math.max(1, Math.round(Number(param.value))))
const probBag = computed(() => {
  const red = Math.min(8, probCount.value)
  const white = 4
  return { red, white, total: red + white, pRed: red / (red + white) }
})
const probSectors = computed(() => {
  const red = Math.min(8, probCount.value)
  const n = 8
  const cx = 180
  const cy = 125
  const r = 88
  return Array.from({ length: n }, (_, i) => {
    const a0 = (i * 2 * Math.PI) / n - Math.PI / 2
    const a1 = ((i + 1) * 2 * Math.PI) / n - Math.PI / 2
    const x0 = cx + r * Math.cos(a0)
    const y0 = cy + r * Math.sin(a0)
    const x1 = cx + r * Math.cos(a1)
    const y1 = cy + r * Math.sin(a1)
    return { d: `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`, red: i < red }
  })
})
const probFreq = computed(() => {
  const n = Math.max(1, probCount.value) * 100
  const f = 0.5 + (0.5 * Math.sin(n * 0.017) + 0.3 * Math.cos(n * 0.031)) / Math.sqrt(n)
  return { n, f: Math.max(0.05, Math.min(0.95, f)) }
})
const probCurve = computed(() => {
  const samples = 60
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const n = 10 + (990 * i) / samples
    const f = 0.5 + (0.5 * Math.sin(n * 0.17) + 0.3 * Math.cos(n * 0.31)) / Math.sqrt(n)
    const ff = Math.max(0.05, Math.min(0.95, f))
    pts.push(`${(60 + (n / 1000) * 470).toFixed(1)},${(200 - ((ff - 0.05) / 0.9) * 160).toFixed(1)}`)
  }
  return pts.join(' ')
})

const formulaText = computed(() => {
  const k = visual.value.kind
  const mode = visual.value.mode
  if (k === 'similar') {
    if (mode === 'concept') return `相似比 k = ${fmtNum(simScale.value, 1)}，对应边之比 = 1 : ${fmtNum(simScale.value, 1)}`
    if (mode === 'parallel') return `DE ∥ BC，AD : DB = 1 : ${fmtNum(Math.max(1, Number(param.value)), 1)}`
    if (mode === 'judge') return `DE ∥ BC ⇒ △ADE ∽ △ABC（AA）`
    if (mode === 'property') return `相似比 k = ${fmtNum(simScale.value, 1)}，面积比 = k² = ${fmtNum(simScale.value ** 2, 2)}`
    if (mode === 'apply') return `身高 ${fmtNum(Math.max(1, Number(param.value)), 1)}，影长 2 ⇒ 树高 = ${fmtNum(Math.max(1, Number(param.value)), 1)} × 4 = ${fmtNum(simTreeH.value, 2)}`
    return `以原点为位似中心，位似比 k = ${fmtNum(simHom.value.k, 2)}`
  }
  if (k === 'trig') {
    if (mode === 'concept') return `∠A = ${fmtNum(trigGeo.value.angle, 0)}°：sin A = ${fmtNum(trigGeo.value.sin, 2)}，cos A = ${fmtNum(trigGeo.value.cos, 2)}，tan A = ${fmtNum(trigGeo.value.tan, 2)}`
    if (mode === 'special') return `特殊角 ${trigSpecial.value.deg}°：sin = ${trigSpecial.value.sin}，cos = ${trigSpecial.value.cos}，tan = ${trigSpecial.value.tan}`
    if (mode === 'solve') return `斜边 c = 10，∠A = ${fmtNum(trigSolve.value.deg, 0)}°：a = ${fmtNum(trigSolve.value.a, 2)}，b = ${fmtNum(trigSolve.value.b, 2)}，∠B = ${fmtNum(trigSolve.value.Bdeg, 0)}°`
    return `仰角 α = ${fmtNum(trigAngle.value, 0)}°，d = 10 ⇒ 楼高 h = d·tanα = ${fmtNum(trigApply.value.h, 2)}`
  }
  if (k === 'view') {
    if (mode === 'projection') return `平行投影：物高 h = ${fmtNum(viewPole.value.h, 1)}，影长 = ${fmtNum(viewPole.value.shadow, 1)}`
    if (mode === 'draw') return `长方体：主视图长×高，左视图宽×高，俯视图长×宽（长对正、高平齐、宽相等）`
    return `圆锥：r = ${fmtNum(viewRestore.value.r, 1)}，h = ${fmtNum(viewRestore.value.h, 1)}，V = ${fmtNum(viewRestore.value.volume, 2)}，S侧 = ${fmtNum(viewRestore.value.lateral, 2)}`
  }
  if (mode === 'event') return `袋中红球 ${probBag.value.red} 个、白球 ${probBag.value.white} 个：摸到红球是随机事件，P(红) = ${fmtNum(probBag.value.pRed, 3)}`
  if (mode === 'concept') return `转盘 8 等份，红色 ${Math.min(8, probCount.value)} 份 ⇒ P(红) = ${fmtNum(Math.min(8, probCount.value) / 8, 3)}`
  if (mode === 'list') return `两枚硬币 4 种等可能结果：两枚都正面概率 = 1/4，一正一反概率 = 2/4`
  return `抛硬币 n = ${fmtNum(probFreq.value.n, 0)}，正面频率 = ${fmtNum(probFreq.value.f, 3)}，稳定在 0.5 附近`
})
</script>

<template>
  <div class="player cf-figure coach-figure">
    <div class="cf-head">
      <span class="cf-caption">{{ visual.caption }}</span>
      <span class="cf-step">步骤 {{ step + 1 }}</span>
    </div>
    <svg class="cf-svg" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <rect x="6" y="6" width="628" height="238" rx="12" class="cf-bg" />

      <!-- 相似 -->
      <template v-if="visual.kind === 'similar' && visual.mode === 'concept'">
        <polygon :points="polyStr(simOriginal)" class="cf-shape-blue" />
        <polygon :points="polyStr(simScaled)" class="cf-shape-amber" />
        <text x="140" y="34" font-size="12" fill="var(--cf-blue)">原图形</text>
        <text x="400" y="34" font-size="12" fill="var(--cf-amber)">相似图形（k = {{ fmtNum(simScale, 1) }}）</text>
        <text x="320" y="232" text-anchor="middle" font-size="11" class="cf-faint">对应角相等、对应边成比例</text>
      </template>
      <template v-else-if="visual.kind === 'similar' && visual.mode === 'parallel'">
        <polygon :points="polyStr([simParallel.A, simParallel.B, simParallel.C])" class="cf-shape-blue" />
        <line :x1="simParallel.D.x" :y1="simParallel.D.y" :x2="simParallel.E.x" :y2="simParallel.E.y" stroke="var(--cf-amber)" stroke-width="3" />
        <text :x="simParallel.A.x + 8" :y="simParallel.A.y + 16" font-size="11" class="cf-faint">A</text>
        <text :x="simParallel.B.x - 14" :y="simParallel.B.y + 4" font-size="11" class="cf-faint">B</text>
        <text :x="simParallel.C.x + 6" :y="simParallel.C.y + 4" font-size="11" class="cf-faint">C</text>
        <text :x="simParallel.D.x - 14" :y="simParallel.D.y + 4" font-size="11" fill="var(--cf-blue)">D</text>
        <text :x="simParallel.E.x + 6" :y="simParallel.E.y + 4" font-size="11" fill="var(--cf-blue)">E</text>
        <text x="460" y="70" font-size="12" fill="var(--cf-amber)">AD : DB = 1 : {{ fmtNum(Math.max(1, Number(param)), 1) }}</text>
        <text x="460" y="98" font-size="12" class="cf-faint">DE ∥ BC ⇒ 对应线段成比例</text>
      </template>
      <template v-else-if="visual.kind === 'similar' && visual.mode === 'judge'">
        <polygon :points="`320,34 140,214 510,214`" class="cf-shape-blue" />
        <polygon :points="`320,34 239,131 424,131`" class="cf-shape-amber" />
        <text x="330" y="54" font-size="11" class="cf-faint">A</text>
        <text x="128" y="210" font-size="11" class="cf-faint">B</text>
        <text x="516" y="210" font-size="11" class="cf-faint">C</text>
        <text x="220" y="136" font-size="11" fill="var(--cf-blue)">D</text>
        <text x="432" y="136" font-size="11" fill="var(--cf-blue)">E</text>
        <text x="460" y="70" font-size="12" fill="var(--cf-amber)">∠ADE = ∠ABC</text>
        <text x="460" y="98" font-size="12" fill="var(--cf-amber)">∠AED = ∠ACB</text>
        <text x="460" y="128" font-size="12" fill="var(--cf-green)">△ADE ∽ △ABC（AA）</text>
      </template>
      <template v-else-if="visual.kind === 'similar' && visual.mode === 'property'">
        <polygon :points="`${simProperty.t1.a.x},${simProperty.t1.a.y} ${simProperty.t1.b.x},${simProperty.t1.b.y} ${simProperty.t1.c.x},${simProperty.t1.c.y}`" class="cf-shape-blue" />
        <polygon :points="`${simProperty.t2.a.x},${simProperty.t2.a.y} ${simProperty.t2.b.x},${simProperty.t2.b.y} ${simProperty.t2.c.x},${simProperty.t2.c.y}`" class="cf-shape-amber" />
        <text x="320" y="232" text-anchor="middle" font-size="11" class="cf-faint">对应高之比 = 相似比 = {{ fmtNum(simScale, 1) }}；面积比 = {{ fmtNum(simScale ** 2, 2) }}</text>
      </template>
      <template v-else-if="visual.kind === 'similar' && visual.mode === 'apply'">
        <line x1="40" y1="210" x2="600" y2="210" class="cf-axis" />
        <line x1="150" y1="210" x2="150" y2="150" stroke="var(--cf-blue)" stroke-width="4" />
        <line x1="150" y1="210" x2="220" y2="210" stroke="var(--cf-purple)" stroke-width="3" />
        <line x1="500" y1="210" x2="500" y2="80" stroke="var(--cf-amber)" stroke-width="4" />
        <line x1="500" y1="210" x2="560" y2="210" stroke="var(--cf-purple)" stroke-width="3" />
        <line x1="150" y1="150" x2="560" y2="210" class="cf-guide" stroke-dasharray="4 4" />
        <text x="150" y="230" text-anchor="middle" font-size="11" fill="var(--cf-blue)">身高 {{ fmtNum(Math.max(1, Number(param)), 1) }}</text>
        <text x="185" y="230" text-anchor="middle" font-size="11" fill="var(--cf-purple)">影长 2</text>
        <text x="530" y="230" text-anchor="middle" font-size="11" fill="var(--cf-purple)">树影 8</text>
        <text x="530" y="70" font-size="12" fill="var(--cf-amber)">树高 {{ fmtNum(simTreeH, 2) }}</text>
        <text x="80" y="40" font-size="11" class="cf-faint">平行光</text>
      </template>
      <template v-else-if="visual.kind === 'similar' && visual.mode === 'homothetic'">
        <g v-for="g in [-2, -1, 1, 2, 3, 4, 5, 6]" :key="'hx' + g">
          <line :x1="simHom.ox + g * simHom.unit" y1="18" :x2="simHom.ox + g * simHom.unit" y2="232" class="cf-grid" />
        </g>
        <g v-for="g in [-2, -1, 1, 2, 3, 4, 5, 6]" :key="'hy' + g">
          <line x1="40" :y1="simHom.oy - g * simHom.unit" x2="600" :y2="simHom.oy - g * simHom.unit" class="cf-grid" />
        </g>
        <line x1="40" :y1="simHom.oy" x2="600" :y2="simHom.oy" class="cf-axis" />
        <line :x1="simHom.ox" y1="18" :x2="simHom.ox" y2="232" class="cf-axis" />
        <polygon :points="polyStr(simHom.orig)" class="cf-shape-blue" />
        <polygon :points="polyStr(simHom.img)" class="cf-shape-amber" />
        <circle :cx="simHom.ox" :cy="simHom.oy" r="4" class="cf-point" />
        <text :x="simHom.ox + 8" :y="simHom.oy + 16" font-size="11" class="cf-faint">O</text>
        <text x="430" y="36" font-size="12" fill="var(--cf-amber)">位似比 k = {{ fmtNum(simHom.k, 2) }}</text>
      </template>

      <!-- 锐角三角函数 -->
      <template v-else-if="visual.kind === 'trig' && (visual.mode === 'concept' || visual.mode === 'special' || visual.mode === 'solve')">
        <polygon
          v-if="visual.mode === 'solve'"
          :points="`${trigSolve.A.x},${trigSolve.A.y} ${trigSolve.B.x},${trigSolve.B.y} ${trigSolve.C.x},${trigSolve.C.y}`"
          class="cf-shape-blue"
        />
        <polygon
          v-else
          :points="`${trigGeo.A.x},${trigGeo.A.y} ${trigGeo.B.x},${trigGeo.B.y} ${trigGeo.C.x},${trigGeo.C.y}`"
          class="cf-shape-blue"
        />
        <template v-if="visual.mode === 'solve'">
          <rect :x="trigSolve.C.x - 12" :y="trigSolve.C.y - 12" width="12" height="12" fill="none" stroke="var(--cf-amber)" />
          <text :x="trigSolve.A.x + 6" :y="trigSolve.A.y + 16" font-size="11" class="cf-faint">A</text>
          <text :x="trigSolve.B.x + 5" :y="trigSolve.B.y - 4" font-size="11" class="cf-faint">B</text>
          <text :x="trigSolve.C.x + 5" :y="trigSolve.C.y + 14" font-size="11" class="cf-faint">C</text>
          <text x="380" y="70" font-size="12" fill="var(--cf-amber)">∠A = {{ fmtNum(trigSolve.deg, 0) }}°，∠B = {{ fmtNum(trigSolve.Bdeg, 0) }}°</text>
          <text x="380" y="98" font-size="12" class="cf-faint">a = {{ fmtNum(trigSolve.a, 2) }}，b = {{ fmtNum(trigSolve.b, 2) }}，c = 10</text>
        </template>
        <template v-else>
          <rect :x="trigGeo.C.x - 12" :y="trigGeo.C.y - 12" width="12" height="12" fill="none" stroke="var(--cf-amber)" />
          <text :x="trigGeo.A.x + 6" :y="trigGeo.A.y + 16" font-size="11" class="cf-faint">A</text>
          <text :x="trigGeo.B.x + 5" :y="trigGeo.B.y - 4" font-size="11" class="cf-faint">B</text>
          <text :x="trigGeo.C.x + 5" :y="trigGeo.C.y + 14" font-size="11" class="cf-faint">C</text>
          <text x="370" y="64" font-size="12" fill="var(--cf-amber)">∠A = {{ fmtNum(trigGeo.angle, 0) }}°</text>
          <text x="370" y="92" font-size="12" class="cf-faint">sin = {{ visual.mode === 'special' ? trigSpecial.sin : fmtNum(trigGeo.sin, 2) }}</text>
          <text x="370" y="118" font-size="12" class="cf-faint">cos = {{ visual.mode === 'special' ? trigSpecial.cos : fmtNum(trigGeo.cos, 2) }}</text>
          <text x="370" y="144" font-size="12" class="cf-faint">tan = {{ visual.mode === 'special' ? trigSpecial.tan : fmtNum(trigGeo.tan, 2) }}</text>
        </template>
      </template>
      <template v-else-if="visual.kind === 'trig'">
        <line x1="30" y1="210" x2="610" y2="210" class="cf-axis" />
        <line :x1="trigApply.bx" y1="210" :x2="trigApply.bx" :y2="trigApply.topY" stroke="var(--cf-amber)" stroke-width="4" />
        <line :x1="trigApply.baseX" y1="210" :x2="trigApply.bx" y2="210" stroke="var(--cf-purple)" stroke-width="3" />
        <line :x1="trigApply.baseX" y1="210" :x2="trigApply.bx" :y2="trigApply.topY" class="cf-guide" />
        <text :x="trigApply.baseX + 12" :y="198" font-size="12" fill="var(--cf-amber)">α = {{ fmtNum(trigAngle, 0) }}°</text>
        <text :x="(trigApply.baseX + trigApply.bx) / 2" y="232" text-anchor="middle" font-size="11" class="cf-faint">d = 10 m</text>
        <text :x="trigApply.bx + 10" :y="(210 + trigApply.topY) / 2" font-size="12" fill="var(--cf-amber)">h = {{ fmtNum(trigApply.h, 2) }} m</text>
      </template>

      <!-- 投影与视图 -->
      <template v-else-if="visual.kind === 'view' && visual.mode === 'projection'">
        <line x1="30" y1="215" x2="610" y2="215" class="cf-axis" />
        <line :x1="viewPole.x" y1="215" :x2="viewPole.x" :y2="215 - viewPole.hp" stroke="var(--cf-blue)" stroke-width="5" />
        <line :x1="viewPole.x" y1="215" :x2="viewPole.x + viewPole.sp" y2="215" stroke="var(--cf-purple)" stroke-width="4" />
        <line :x1="viewPole.x" :y1="215 - viewPole.hp" :x2="viewPole.x + viewPole.sp" y2="215" class="cf-guide" stroke-dasharray="4 4" />
        <text :x="viewPole.x" :y="215 - viewPole.hp - 10" text-anchor="middle" font-size="11" fill="var(--cf-blue)">物高 {{ fmtNum(viewPole.h, 1) }}</text>
        <text :x="viewPole.x + viewPole.sp / 2" y="234" text-anchor="middle" font-size="11" fill="var(--cf-purple)">影长 {{ fmtNum(viewPole.shadow, 1) }}</text>
        <text x="360" y="60" font-size="12" fill="var(--cf-amber)">平行投影：物高 : 影长 = tan θ</text>
      </template>
      <template v-else-if="visual.kind === 'view' && visual.mode === 'draw'">
        <rect x="120" y="46" :width="viewDraw.l" :height="viewDraw.h" class="cf-shape-blue" />
        <rect :x="120 + viewDraw.l + 50" y="46" :width="viewDraw.w" :height="viewDraw.h" class="cf-shape-amber" />
        <rect x="120" :y="46 + viewDraw.h + 20" :width="viewDraw.l" :height="viewDraw.w" class="cf-shape-green" />
        <text x="120" y="36" font-size="11" fill="var(--cf-blue)">主视图</text>
        <text :x="120 + viewDraw.l + 50" y="36" font-size="11" fill="var(--cf-amber)">左视图</text>
        <text x="120" :y="46 + viewDraw.h + 14" font-size="11" fill="var(--cf-green)">俯视图</text>
        <text x="430" y="120" font-size="11" class="cf-faint">长对正 · 高平齐 · 宽相等</text>
      </template>
      <template v-else-if="visual.kind === 'view'">
        <polygon points="150,46 90,190 210,190" class="cf-shape-blue" />
        <polygon points="300,46 240,190 360,190" class="cf-shape-amber" />
        <circle cx="470" cy="122" r="70" class="cf-shape-green" />
        <circle cx="470" cy="122" r="4" class="cf-point" />
        <text x="150" y="34" text-anchor="middle" font-size="11" fill="var(--cf-blue)">主视图</text>
        <text x="300" y="34" text-anchor="middle" font-size="11" fill="var(--cf-amber)">左视图</text>
        <text x="470" y="34" text-anchor="middle" font-size="11" fill="var(--cf-green)">俯视图</text>
        <text x="320" y="228" text-anchor="middle" font-size="11" class="cf-faint">圆锥：r = {{ fmtNum(viewRestore.r, 1) }}，h = {{ fmtNum(viewRestore.h, 1) }}，V = {{ fmtNum(viewRestore.volume, 2) }}</text>
      </template>

      <!-- 概率 -->
      <template v-else-if="visual.kind === 'prob' && visual.mode === 'event'">
        <rect x="70" y="48" width="200" height="160" rx="22" class="cf-bag" />
        <g v-for="i in probBag.red" :key="'pr' + i">
          <circle :cx="92 + ((i - 1) % 5) * 38" :cy="92 + Math.floor((i - 1) / 5) * 40" r="14" class="cf-ball-red" />
        </g>
        <g v-for="i in probBag.white" :key="'pw' + i">
          <circle :cx="92 + ((i - 1) % 5) * 38" :cy="168 + Math.floor((i - 1) / 5) * 30" r="14" class="cf-ball-white" />
        </g>
        <text x="360" y="78" font-size="12" fill="var(--cf-amber)">红球 {{ probBag.red }} 个，白球 {{ probBag.white }} 个</text>
        <text x="360" y="108" font-size="12" class="cf-faint">摸到红球：随机事件</text>
        <text x="360" y="136" font-size="12" class="cf-faint">P(红) = {{ probBag.red }}/{{ probBag.total }} = {{ fmtNum(probBag.pRed, 3) }}</text>
        <circle cx="520" cy="178" r="14" class="cf-point" :opacity="pulse" />
      </template>
      <template v-else-if="visual.kind === 'prob' && visual.mode === 'concept'">
        <path v-for="(s, i) in probSectors" :key="'ps' + i" :d="s.d" :class="s.red ? 'cf-sector-red' : 'cf-shape-blue'" />
        <circle cx="180" cy="125" r="10" class="cf-point" />
        <text x="360" y="82" font-size="12" fill="var(--cf-amber)">转盘等分 8 份，红色 {{ Math.min(8, probCount) }} 份</text>
        <text x="360" y="112" font-size="12" class="cf-faint">P(停在红色) = {{ Math.min(8, probCount) }}/8 = {{ fmtNum(Math.min(8, probCount) / 8, 3) }}</text>
      </template>
      <template v-else-if="visual.kind === 'prob' && visual.mode === 'list'">
        <g v-for="(label, i) in ['（正，正）', '（正，反）', '（反，正）', '（反，反）']" :key="'pl' + i">
          <rect :x="70 + (i % 2) * 230" :y="50 + Math.floor(i / 2) * 90" width="190" height="66" rx="12" :class="i === 0 ? 'cf-area-amber' : 'cf-area-blue'" />
          <text :x="165 + (i % 2) * 230" :y="88 + Math.floor(i / 2) * 90" text-anchor="middle" font-size="13" class="cf-text">{{ label }}</text>
        </g>
        <text x="520" y="90" font-size="12" fill="var(--cf-amber)">两枚都正面：1/4</text>
        <text x="520" y="118" font-size="12" class="cf-faint">一正一反：2/4 = 1/2</text>
      </template>
      <template v-else-if="visual.kind === 'prob'">
        <line x1="60" y1="200" x2="530" y2="200" class="cf-axis" />
        <line x1="60" y1="40" x2="60" y2="200" class="cf-axis" />
        <line x1="60" y1="120" x2="530" y2="120" class="cf-guide" stroke-dasharray="4 4" stroke="var(--cf-amber)" />
        <polyline :points="probCurve" fill="none" stroke="var(--cf-purple)" stroke-width="2.5" />
        <circle :cx="60 + (probFreq.n / 1000) * 470" :cy="200 - ((probFreq.f - 0.05) / 0.9) * 160" r="5" class="cf-point" />
        <text x="540" y="50" font-size="12" fill="var(--cf-amber)">n = {{ fmtNum(probFreq.n, 0) }}</text>
        <text x="540" y="78" font-size="12" class="cf-faint">频率 = {{ fmtNum(probFreq.f, 3) }}</text>
        <text x="320" y="230" text-anchor="middle" font-size="11" class="cf-faint">大量重复试验，频率稳定在 0.5 附近</text>
      </template>
    </svg>
    <div class="cf-sliders sliders">
      <label>
        <span>{{ sliderCfg.label }} = {{ fmtNum(param, 1) }}</span>
        <input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" />
      </label>
    </div>
    <div class="cf-readout">
      <span>步骤 {{ step + 1 }} / 4</span>
      <span>{{ playing ? '播放中：参数随时间变化' : '暂停：可拖动滑块或点击步骤' }}</span>
      <span>{{ visual.caption }}</span>
      <span>{{ formulaText }}</span>
    </div>
  </div>
</template>
