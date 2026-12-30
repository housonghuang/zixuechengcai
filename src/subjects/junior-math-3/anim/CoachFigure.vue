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
  return list[props.tabIndex] ?? list[0] ?? { kind: 'triangle', mode: 'concept', caption: '动态示意', param: 2 }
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
const pulseR = computed(() => 5 + (props.playing ? 2 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 0))
const activeStep = computed(() => props.step % 4)

function sector(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx + r * Math.cos(a1 * RAD), y: cy + r * Math.sin(a1 * RAD) }
  const p2 = { x: cx + r * Math.cos(a2 * RAD), y: cy + r * Math.sin(a2 * RAD) }
  const large = Math.abs(a2 - a1) > 180 ? 1 : 0
  const sweep = a2 > a1 ? 1 : 0
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} ${sweep} ${p2.x} ${p2.y} Z`
}
function angleAt(a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }) {
  const v1 = { x: b.x - a.x, y: b.y - a.y }
  const v2 = { x: c.x - a.x, y: c.y - a.y }
  const den = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y)
  if (!den) return 0
  return (Math.acos(clamp((v1.x * v2.x + v1.y * v2.y) / den, -1, 1)) * 180) / Math.PI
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
function rotatePt(pt: { x: number; y: number }, c: { x: number; y: number }, deg: number) {
  const a = deg * RAD
  const dx = pt.x - c.x
  const dy = pt.y - c.y
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) }
}
const ptsStr = (list: { x: number; y: number }[]) => list.map((q) => `${q.x},${q.y}`).join(' ')

/* ---------- slider 配置 ---------- */
const sliderCfg = computed<{ min: number; max: number; step: number; label: string } | null>(() => {
  const v = visual.value
  const mode = v.mode
  if (v.kind === 'triangle') {
    if (mode === 'concept') return { min: 0, max: 5, step: 1, label: '底边分点数' }
    if (mode === 'sides') return { min: 1, max: 12, step: 1, label: '第三边 x' }
    if (mode === 'lines') return { min: 25, max: 100, step: 1, label: '∠A' }
    if (mode === 'angles') return { min: 20, max: 80, step: 1, label: '∠A' }
    if (mode === 'exterior') return { min: 20, max: 90, step: 1, label: '∠A' }
    return { min: 20, max: 80, step: 1, label: '∠A' }
  }
  if (v.kind === 'congruent') {
    if (mode === 'transform') return { min: 0, max: 100, step: 1, label: '重合进度' }
    if (mode === 'sss') return { min: 3, max: 8, step: 1, label: 'BC 边长' }
    if (mode === 'sas') return { min: 20, max: 140, step: 1, label: '夹角' }
    if (mode === 'asa') return { min: 20, max: 60, step: 1, label: '∠A' }
    if (mode === 'hl') return { min: 2, max: 8, step: 1, label: '直角边' }
    if (mode === 'bisector') return { min: 20, max: 80, step: 1, label: '∠AOB' }
    return { min: 0, max: 90, step: 1, label: '旋转角' }
  }
  if (v.kind === 'axis') {
    if (mode === 'fold') return { min: 0, max: 100, step: 1, label: '折叠进度' }
    if (mode === 'perp-bisector') return { min: 0, max: 100, step: 1, label: 'P 的位置' }
    if (mode === 'coord') return { min: -4, max: 4, step: 1, label: '点 P 的横坐标' }
    if (mode === 'isosceles') return { min: 20, max: 120, step: 1, label: '顶角' }
    if (mode === 'equilateral') return { min: 2, max: 8, step: 1, label: '边长' }
    return { min: 100, max: 540, step: 5, label: '点 P 的位置' }
  }
  if (v.kind === 'algebra') {
    if (mode === 'power') return { min: 1, max: 6, step: 1, label: '指数 n' }
    if (mode === 'power-power') return { min: 1, max: 5, step: 1, label: '指数 n' }
    if (mode === 'poly') return { min: 1, max: 6, step: 1, label: '常数 b' }
    if (mode === 'square-diff') return { min: 1, max: 5, step: 1, label: '常数 b' }
    return { min: 1, max: 4, step: 1, label: '常数 b' }
  }
  if (v.kind === 'factor') {
    if (mode === 'topic') return { min: 1, max: 5, step: 1, label: '字母 a' }
    return { min: 1, max: 5, step: 1, label: '常数 b' }
  }
  if (v.kind === 'fraction') {
    if (mode === 'concept') return { min: -3, max: 4, step: 1, label: 'x 的值' }
    if (mode === 'property') return { min: 1, max: 5, step: 1, label: '倍数 k' }
    if (mode === 'multiply') return { min: 1, max: 6, step: 1, label: 'a' }
    if (mode === 'add') return { min: 2, max: 6, step: 1, label: 'x' }
    if (mode === 'exponent') return { min: 1, max: 5, step: 1, label: '指数 n' }
    return { min: -1, max: 5, step: 1, label: '候选解 x' }
  }
  return null
})

/* ================= 三角形 ================= */
const tConceptN = computed(() => clamp(Math.round(param.value), 0, 5))
const tConceptPts = computed(() => {
  const n = tConceptN.value
  const A = { x: 320, y: 48 }
  const pts = Array.from({ length: n + 2 }, (_, i) => ({ x: 120 + (i * 400) / (n + 1), y: 210 }))
  return { A, pts, count: ((n + 2) * (n + 1)) / 2 }
})
const tSides = computed(() => {
  const c = clamp(param.value, 1, 12)
  const s = 32
  const B = { x: 150, y: 200 }
  const bc = c * s
  const C = { x: B.x + bc, y: 200 }
  const ab = 4 * s
  const ac = 7 * s
  const valid = c > 3 && c < 11
  const x = (ab * ab + bc * bc - ac * ac) / (2 * bc)
  const y2 = ab * ab - x * x
  const A = { x: B.x + x, y: 200 - Math.sqrt(Math.max(0, y2)) }
  return { B, C, A, valid, c }
})
const tLines = computed(() => {
  const ang = clamp(param.value, 25, 100)
  return {
    ang,
    A: { x: 220 + (ang - 50) * 1.4, y: 55 },
    B: { x: 120, y: 205 },
    C: { x: 520, y: 205 },
    D: { x: 320, y: 205 }
  }
})
const tAngles = computed(() => {
  const a = clamp(param.value, 20, 80)
  return { a, b: 60, c: 120 - a }
})
const tExterior = computed(() => {
  const a = clamp(param.value, 20, 90)
  return { a, b: 60, ext: a + 60 }
})
const tTopic = computed(() => {
  const a = clamp(param.value, 20, 80)
  return { a, b: 40, c: 60, d: a + 20 }
})

/* ================= 全等 ================= */
const cTri1 = [{ x: 130, y: 66 }, { x: 100, y: 190 }, { x: 236, y: 164 }]
const cTri2Target = [{ x: 330, y: 66 }, { x: 300, y: 190 }, { x: 436, y: 164 }]
const cTransform = computed(() => {
  const t = clamp(param.value, 0, 100) / 100
  const start = [{ x: 420, y: 70 }, { x: 390, y: 194 }, { x: 526, y: 168 }]
  const mid = start.map((q, i) => ({
    x: q.x + (cTri2Target[i].x - q.x) * t,
    y: q.y + (cTri2Target[i].y - q.y) * t
  }))
  return { t, mid }
})
const cSss = computed(() => {
  const w = clamp(param.value, 3, 8) * 20
  const t1 = [{ x: 84, y: 192 }, { x: 84 + w, y: 192 }, { x: 84 + w * 0.42, y: 62 }]
  const t2 = t1.map((q) => ({ x: q.x + 250, y: q.y }))
  return { w, t1, t2 }
})
const cSas = computed(() => {
  const ang = clamp(param.value, 20, 140)
  const mk = (bx: number) => {
    const B = { x: bx, y: 192 }
    const C = { x: bx + 150, y: 192 }
    const A = { x: bx + 140 * Math.cos(ang * RAD), y: 192 - 140 * Math.sin(ang * RAD) }
    return { A, B, C }
  }
  return { ang, t1: mk(160), t2: mk(420) }
})
const cAsa = computed(() => {
  const a = clamp(param.value, 20, 60)
  const mk = (ox: number) => {
    const A = { x: ox, y: 190 }
    const B = { x: ox + 175, y: 190 }
    const Cang = 120 - a
    const ac = (175 * Math.sin(60 * RAD)) / Math.sin(Cang * RAD)
    const C = { x: A.x + ac * Math.cos(a * RAD), y: A.y - ac * Math.sin(a * RAD) }
    return { A, B, C }
  }
  return { a, t1: mk(70), t2: mk(390) }
})
const cHl = computed(() => {
  const leg = clamp(param.value, 2, 8)
  const other = Math.sqrt(100 - leg * leg)
  const s = 22
  const mk = (ox: number) => {
    const B = { x: ox, y: 200 }
    const A = { x: ox, y: 200 - leg * s }
    const C = { x: ox + Math.max(30, other * s), y: 200 }
    return { A, B, C }
  }
  return { leg, other, t1: mk(90), t2: mk(360) }
})
const cBisector = computed(() => {
  const ang = clamp(param.value, 20, 80)
  const O = { x: 160, y: 195 }
  const P = { x: O.x + 250 * Math.cos((ang / 2) * RAD), y: O.y - 250 * Math.sin((ang / 2) * RAD) }
  const D = { x: P.x, y: O.y }
  const B = { x: O.x + 380 * Math.cos(ang * RAD), y: O.y - 380 * Math.sin(ang * RAD) }
  const len = Math.hypot(P.x - O.x, P.y - O.y)
  const proj = ((P.x - O.x) * Math.cos(ang * RAD) + (P.y - O.y) * -Math.sin(ang * RAD)) / 1
  const E = { x: O.x + proj * Math.cos(ang * RAD), y: O.y - proj * Math.sin(ang * RAD) }
  return { ang, O, P, D, E, B, dist: (len * Math.sin((ang / 2) * RAD)) / 18 }
})
const cModel = computed(() => {
  const theta = clamp(param.value, 0, 90)
  const A = { x: 300, y: 135 }
  const B = { x: 170, y: 70 }
  const D = { x: 240, y: 225 }
  return { theta, A, B, D, C: rotatePt(B, A, theta), E: rotatePt(D, A, theta) }
})

/* ================= 轴对称 ================= */
const aFold = computed(() => ({ t: clamp(param.value, 0, 100) / 100 }))
const aPerp = computed(() => {
  const P = { x: 320, y: 200 - clamp(param.value, 0, 100) * 1.25 }
  const A = { x: 160, y: 200 }
  const B = { x: 480, y: 200 }
  return { P, A, B, M: { x: 320, y: 200 }, dist: (200 - P.y) / 20 }
})
const axCx = (x: number) => 320 + x * 52
const axCy = (y: number) => 132 - y * 32
const aCoord = computed(() => {
  const x = clamp(Math.round(param.value), -4, 4)
  return { x, P: { x, y: 2 }, Q: { x: -x, y: 2 }, R: { x, y: -2 } }
})
const aIso = computed(() => {
  const apex = clamp(param.value, 20, 120)
  const half = 130 * Math.tan((apex / 2) * RAD)
  return { apex, base: (180 - apex) / 2, A: { x: 320, y: 65 }, B: { x: 320 - half, y: 200 }, C: { x: 320 + half, y: 200 } }
})
const aEqui = computed(() => {
  const s = clamp(param.value, 2, 8)
  const half = s * 15
  return { s, A: { x: 320, y: 205 - half * Math.sqrt(3) }, B: { x: 320 - half, y: 205 }, C: { x: 320 + half, y: 205 }, M: { x: 320, y: 205 } }
})
const aShort = computed(() => {
  const A = { x: 160, y: 60 }
  const Aprime = { x: 160, y: 220 }
  const B = { x: 430, y: 75 }
  const P = { x: clamp(param.value, 100, 540), y: 140 }
  const minLen = Math.hypot(B.x - Aprime.x, B.y - Aprime.y)
  const total = Math.hypot(P.x - A.x, P.y - A.y) + Math.hypot(P.x - B.x, P.y - B.y)
  return { A, Aprime, B, P, minLen, total, pa: Math.hypot(P.x - A.x, P.y - A.y), pb: Math.hypot(P.x - B.x, P.y - B.y) }
})

/* ================= 整式乘法 ================= */
const algN = computed(() => clamp(Math.round(param.value), 1, 6))
const algB = computed(() => clamp(Math.round(param.value), 1, 6))
const algPolyH = computed(() => clamp(Math.round(param.value), 1, 6) * 15)
const algSqB = computed(() => clamp(Math.round(param.value), 1, 5) * 22)
const algPerfB = computed(() => clamp(Math.round(param.value), 1, 4) * 22)

/* ================= 因式分解 ================= */
const facB = computed(() => clamp(Math.round(param.value), 1, 5))
const facTopicA = computed(() => clamp(Math.round(param.value), 1, 5))

/* ================= 分式 ================= */
const frX = computed(() => clamp(Math.round(param.value), -3, 4))
const frPropK = computed(() => clamp(Math.round(param.value), 1, 5))
const frMulA = computed(() => clamp(Math.round(param.value), 1,6))
const frAddX = computed(() => clamp(Math.round(param.value), 2, 6))
const frExpN = computed(() => clamp(Math.round(param.value), 1, 5))
const frEqX = computed(() => clamp(Math.round(param.value), -1, 5))
const fracBar = (cx: number, y: number, w: number) => `M ${cx - w} ${y} L ${cx + w} ${y}`
</script>

<template>
  <div class="coach-figure">
    <div class="cf-head">
      <b>动态示意 · {{ visual.caption }}</b>
      <span>随分步播放同步变化{{ sliderCfg ? '，可拖动滑块探索' : '' }}</span>
    </div>

    <!-- ================= 三角形 ================= -->
    <svg v-if="visual.kind === 'triangle'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'concept'">
        <template v-for="(q, i) in tConceptPts.pts" :key="'tc' + i">
          <line :x1="tConceptPts.A.x" :y1="tConceptPts.A.y" :x2="q.x" :y2="q.y" class="cf-amber" :opacity="i === 0 || i === tConceptPts.pts.length - 1 ? 1 : 0.6" />
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-blue" />
          <text :x="q.x" :y="q.y + 20" text-anchor="middle" font-size="10" class="cf-muted">{{ i === 0 ? 'B' : i === tConceptPts.pts.length - 1 ? 'C' : 'D' + i }}</text>
        </template>
        <circle :cx="tConceptPts.A.x" :cy="tConceptPts.A.y" :r="pulseR" class="cf-dot-amber" />
        <text :x="tConceptPts.A.x" :y="tConceptPts.A.y - 12" text-anchor="middle" font-size="12">A</text>
        <text x="24" y="26" font-size="12" class="cf-muted">底边共 {{ tConceptN + 2 }} 个点，任取两点与 A 构成三角形：共 {{ tConceptPts.count }} 个</text>
        <text x="24" y="228" font-size="12" fill="var(--cf-blue)">线段数 = 1 + 2 + … + {{ tConceptN + 1 }} = {{ tConceptPts.count }}</text>
      </template>

      <template v-else-if="visual.mode === 'sides'">
        <polygon :points="ptsStr([tSides.A, tSides.B, tSides.C])" :class="tSides.valid ? 'cf-area' : 'cf-area-amber'" stroke="var(--cf-amber)" stroke-width="2" />
        <line :x1="tSides.A.x" :y1="tSides.A.y" :x2="tSides.B.x" :y2="tSides.B.y" class="cf-blue" />
        <line :x1="tSides.A.x" :y1="tSides.A.y" :x2="tSides.C.x" :y2="tSides.C.y" class="cf-green" />
        <circle :cx="tSides.B.x" :cy="tSides.B.y" r="5" class="cf-dot-blue" />
        <circle :cx="tSides.C.x" :cy="tSides.C.y" r="5" class="cf-dot-amber" />
        <circle :cx="tSides.A.x" :cy="tSides.A.y" :r="pulseR" class="cf-dot-green" />
        <text :x="tSides.B.x - 18" :y="tSides.B.y + 4" font-size="12">B</text>
        <text :x="tSides.C.x + 6" :y="tSides.C.y + 4" font-size="12">C</text>
        <text :x="tSides.A.x - 4" :y="tSides.A.y - 10" font-size="12">A</text>
        <text x="24" y="28" font-size="12" :fill="tSides.valid ? 'var(--cf-green)' : 'var(--cf-red)'">
          {{ tSides.valid ? '4 + 7 > ' + tSides.c + '，能组成三角形' : '不满足两边之和大于第三边，不能组成三角形' }}
        </text>
        <text x="24" y="228" font-size="12" class="cf-muted">三边关系：|7 − 4| &lt; x &lt; 7 + 4，即 3 &lt; x &lt; 11</text>
      </template>

      <template v-else-if="visual.mode === 'lines'">
        <polygon :points="ptsStr([tLines.A, tLines.B, tLines.C])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr([tLines.A, tLines.B, tLines.D])" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="1.5" />
        <line :x1="tLines.A.x" :y1="tLines.A.y" :x2="tLines.D.x" :y2="tLines.D.y" class="cf-green" />
        <line :x1="tLines.A.x" :y1="tLines.A.y" :x2="tLines.A.x" :y2="205" class="cf-amber" stroke-dasharray="5 4" />
        <circle :cx="tLines.D.x" :cy="tLines.D.y" r="4" class="cf-dot-amber" />
        <text :x="tLines.A.x - 4" :y="tLines.A.y - 10" font-size="12">A</text>
        <text :x="tLines.B.x - 16" :y="215" font-size="12">B</text>
        <text :x="tLines.C.x + 6" :y="215" font-size="12">C</text>
        <text :x="tLines.D.x + 4" :y="226" font-size="11" class="cf-muted">D 为 BC 中点</text>
        <text x="24" y="28" font-size="12" class="cf-muted">AD 是中线：S△ABD = S△ACD = ½ S△ABC</text>
        <text x="24" y="236" font-size="12" fill="var(--cf-green)">当前 ∠A = {{ tLines.ang }}°，等底同高，两块阴影面积相等</text>
      </template>

      <template v-else-if="visual.mode === 'angles'">
        <polygon points="320,55 130,200 510,200" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <path :d="sector(320, 55, 40, 70, 110)" class="cf-area-amber" />
        <path :d="sector(130, 200, 40, -50, 0)" class="cf-area-green" />
        <path :d="sector(510, 200, 40, 180, 230)" class="cf-area-green" />
        <text x="330" y="92" font-size="12" fill="var(--cf-amber)">∠A = {{ tAngles.a }}°</text>
        <text x="176" y="188" font-size="12" fill="var(--cf-green)">∠B = {{ tAngles.b }}°</text>
        <text x="420" y="188" font-size="12" fill="var(--cf-green)">∠C = {{ tAngles.c }}°</text>
        <circle cx="320" cy="55" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="26" font-size="12" class="cf-muted">内角和：{{ tAngles.a }}° + {{ tAngles.b }}° + {{ tAngles.c }}° = 180°</text>
        <text x="24" y="234" font-size="12" class="cf-muted">直角三角形两锐角互余；折叠问题中对应角相等</text>
      </template>

      <template v-else-if="visual.mode === 'exterior'">
        <polygon points="250,62 120,200 420,200" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <line x1="420" y1="200" x2="575" y2="200" class="cf-amber" />
        <path :d="sector(420, 200, 44, 0, 55)" class="cf-area-amber" />
        <text x="260" y="86" font-size="12" fill="var(--cf-blue)">∠A = {{ tExterior.a }}°</text>
        <text x="150" y="188" font-size="12" fill="var(--cf-green)">∠B = {{ tExterior.b }}°</text>
        <text x="444" y="180" font-size="12" fill="var(--cf-amber)">外角 = {{ tExterior.ext }}°</text>
        <text x="200" y="222" font-size="12" class="cf-muted">∠C = {{ 180 - tExterior.ext }}°</text>
        <circle cx="420" cy="200" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="26" font-size="12" class="cf-muted">外角 = 不相邻两内角之和：{{ tExterior.a }}° + {{ tExterior.b }}° = {{ tExterior.ext }}°</text>
        <text x="24" y="240" font-size="11" class="cf-muted">外角与相邻内角互补；三角形外角和恒为 360°</text>
      </template>

      <template v-else>
        <line x1="150" y1="60" x2="490" y2="190" class="cf-blue" />
        <line x1="490" y1="60" x2="150" y2="190" class="cf-amber" />
        <line x1="150" y1="60" x2="490" y2="60" class="cf-green" />
        <line x1="150" y1="190" x2="490" y2="190" class="cf-green" />
        <circle cx="320" cy="125" r="4" class="cf-dot-amber" />
        <text x="310" y="118" font-size="11" class="cf-muted">O</text>
        <text x="142" y="54" font-size="12">A</text>
        <text x="498" y="54" font-size="12">C</text>
        <text x="498" y="208" font-size="12">B</text>
        <text x="142" y="208" font-size="12">D</text>
        <text x="196" y="78" font-size="12" fill="var(--cf-blue)">∠A = {{ tTopic.a }}°</text>
        <text x="434" y="78" font-size="12" fill="var(--cf-green)">∠C = {{ tTopic.c }}°</text>
        <text x="434" y="186" font-size="12" fill="var(--cf-amber)">∠B = {{ tTopic.b }}°</text>
        <text x="162" y="186" font-size="12" fill="var(--cf-purple, #c084fc)">∠D = {{ tTopic.d }}°</text>
        <text x="24" y="26" font-size="12" class="cf-muted">8 字模型：∠A + ∠C = {{ tTopic.a + tTopic.c }}° = ∠B + ∠D</text>
        <text x="24" y="236" font-size="12" class="cf-muted">飞镖模型：凹角 = 三个尖角之和；双内角平分线：∠BOC = 90° + ½∠A</text>
      </template>
    </svg>

    <!-- ================= 全等三角形 ================= -->
    <svg v-else-if="visual.kind === 'congruent'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'transform'">
        <polygon :points="ptsStr(cTri1)" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr(cTransform.mid)" fill="var(--cf-amber)" fill-opacity="0.22" stroke="var(--cf-amber)" stroke-width="2.5" />
        <g v-for="(q, i) in cTri1" :key="'ct' + i">
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-blue" />
          <text :x="q.x - 12" :y="q.y - 6" font-size="11">{{ ['A', 'B', 'C'][i] }}</text>
        </g>
        <g v-for="(q, i) in cTransform.mid" :key="'cm' + i">
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-amber" />
          <text :x="q.x + 8" :y="q.y - 6" font-size="11" fill="var(--cf-amber)">{{ ['D', 'E', 'F'][i] }}</text>
        </g>
        <text x="24" y="26" font-size="12" class="cf-muted">△ABC ≌ △DEF：平移后完全重合，对应边、对应角相等；进度 {{ Math.round(cTransform.t * 100) }}%</text>
        <text x="24" y="234" font-size="12" class="cf-muted">全等符号按对应顶点顺序书写：A↔D，B↔E，C↔F</text>
      </template>

      <template v-else-if="visual.mode === 'sss'">
        <polygon :points="ptsStr(cSss.t1)" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr(cSss.t2)" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <g v-for="(q, i) in cSss.t1" :key="'s1' + i">
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-blue" />
          <text :x="q.x - 10" :y="q.y - 8" font-size="11">{{ ['A', 'B', 'C'][i] }}</text>
        </g>
        <g v-for="(q, i) in cSss.t2" :key="'s2' + i">
          <circle :cx="q.x" :cy="q.y" r="4" class="cf-dot-amber" />
          <text :x="q.x + 8" :y="q.y - 8" font-size="11" fill="var(--cf-amber)">{{ ['D', 'E', 'F'][i] }}</text>
        </g>
        <text x="24" y="26" font-size="12" class="cf-muted">BC = EF = {{ cSss.w / 20 }}：三边分别相等 → SSS</text>
        <text x="24" y="234" font-size="12" class="cf-muted">SSA（两边及一边对角）不能判定全等；尺规作等角依据 SSS</text>
      </template>

      <template v-else-if="visual.mode === 'sas'">
        <polygon :points="ptsStr([cSas.t1.A, cSas.t1.B, cSas.t1.C])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr([cSas.t2.A, cSas.t2.B, cSas.t2.C])" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <path :d="sector(cSas.t1.B.x, cSas.t1.B.y, 32, -cSas.ang, 0)" class="cf-area-green" />
        <path :d="sector(cSas.t2.B.x, cSas.t2.B.y, 32, -cSas.ang, 0)" class="cf-area-green" />
        <text :x="cSas.t1.B.x + 36" :y="cSas.t1.B.y - 20" font-size="12" fill="var(--cf-green)">{{ cSas.ang }}°</text>
        <text :x="cSas.t2.B.x + 36" :y="cSas.t2.B.y - 20" font-size="12" fill="var(--cf-green)">{{ cSas.ang }}°</text>
        <circle :cx="cSas.t1.A.x" :cy="cSas.t1.A.y" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="26" font-size="12" class="cf-muted">两边及其夹角分别相等 → SAS；夹角必须夹在两条边之间</text>
        <text x="24" y="238" font-size="12" class="cf-muted">手拉手模型：等式两边同减公共角，得相等夹角再用 SAS</text>
      </template>

      <template v-else-if="visual.mode === 'asa'">
        <polygon :points="ptsStr([cAsa.t1.A, cAsa.t1.B, cAsa.t1.C])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr([cAsa.t2.A, cAsa.t2.B, cAsa.t2.C])" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <path :d="sector(cAsa.t1.A.x, cAsa.t1.A.y, 30, 0, -cAsa.a)" class="cf-area-green" />
        <path :d="sector(cAsa.t1.B.x, cAsa.t1.B.y, 30, 180, 240)" class="cf-area-green" />
        <text :x="cAsa.t1.A.x + 40" :y="cAsa.t1.A.y - 16" font-size="11" fill="var(--cf-green)">{{ cAsa.a }}°</text>
        <text :x="cAsa.t1.B.x - 58" :y="cAsa.t1.B.y - 16" font-size="11" fill="var(--cf-green)">60°</text>
        <circle v-for="(q, i) in cAsa.t1" :key="'asa' + i" :cx="q.x" :cy="q.y" r="3.5" class="cf-dot-blue" />
        <text x="24" y="26" font-size="12" class="cf-muted">两角及其夹边分别相等 → ASA；角边角中边是两角的夹边</text>
        <text x="24" y="236" font-size="12" class="cf-muted">AAA 不能判定全等；两角及一角对边用 AAS</text>
      </template>

      <template v-else-if="visual.mode === 'hl'">
        <polygon :points="ptsStr([cHl.t1.A, cHl.t1.B, cHl.t1.C])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr([cHl.t2.A, cHl.t2.B, cHl.t2.C])" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <path :d="`M ${cHl.t1.B.x + 14} ${cHl.t1.B.y} L ${cHl.t1.B.x + 14} ${cHl.t1.B.y - 14} L ${cHl.t1.B.x} ${cHl.t1.B.y - 14}`" class="cf-amber" />
        <path :d="`M ${cHl.t2.B.x + 14} ${cHl.t2.B.y} L ${cHl.t2.B.x + 14} ${cHl.t2.B.y - 14} L ${cHl.t2.B.x} ${cHl.t2.B.y - 14}`" class="cf-amber" />
        <circle :cx="cHl.t1.C.x" :cy="cHl.t1.C.y" :r="pulseR" class="cf-dot-green" />
        <text x="24" y="26" font-size="12" class="cf-muted">斜边 = 10，直角边 = {{ cHl.leg }}，另一直角边 = √(100 − {{ cHl.leg }}²) ≈ {{ fmt(cHl.other) }}</text>
        <text x="24" y="238" font-size="12" class="cf-muted">斜边和一条直角边分别相等的两个直角三角形全等（HL）</text>
      </template>

      <template v-else-if="visual.mode === 'bisector'">
        <line :x1="cBisector.O.x" :y1="cBisector.O.y" x2="600" :y2="cBisector.O.y" class="cf-blue" />
        <line :x1="cBisector.O.x" :y1="cBisector.O.y" :x2="cBisector.B.x" :y2="cBisector.B.y" class="cf-blue" />
        <line :x1="cBisector.O.x" :y1="cBisector.O.y" :x2="cBisector.P.x" :y2="cBisector.P.y" class="cf-amber" />
        <line :x1="cBisector.P.x" :y1="cBisector.P.y" :x2="cBisector.D.x" :y2="cBisector.D.y" class="cf-green" />
        <line :x1="cBisector.P.x" :y1="cBisector.P.y" :x2="cBisector.E.x" :y2="cBisector.E.y" class="cf-green" />
        <path :d="sector(cBisector.O.x, cBisector.O.y, 48, -cBisector.ang, 0)" class="cf-area" />
        <path :d="sector(cBisector.O.x, cBisector.O.y, 60, -cBisector.ang / 2, 0)" class="cf-area-amber" />
        <circle :cx="cBisector.O.x" :cy="cBisector.O.y" r="4" class="cf-dot-blue" />
        <circle :cx="cBisector.P.x" :cy="cBisector.P.y" :r="pulseR" class="cf-dot-amber" />
        <circle :cx="cBisector.D.x" :cy="cBisector.D.y" r="3.5" class="cf-dot-green" />
        <circle :cx="cBisector.E.x" :cy="cBisector.E.y" r="3.5" class="cf-dot-green" />
        <text x="200" y="186" font-size="12" class="cf-muted">O</text>
        <text :x="cBisector.P.x + 8" :y="cBisector.P.y - 8" font-size="12" fill="var(--cf-amber)">P</text>
        <text x="24" y="26" font-size="12" class="cf-muted">∠AOB = {{ cBisector.ang }}°，OC 平分，∠AOC = {{ cBisector.ang / 2 }}°</text>
        <text x="250" y="80" font-size="12" fill="var(--cf-green)">PD = PE = {{ fmt(cBisector.dist) }}（到两边的距离相等）</text>
      </template>

      <template v-else>
        <polygon :points="ptsStr([cModel.A, cModel.B, cModel.D])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon :points="ptsStr([cModel.A, cModel.C, cModel.E])" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <circle :cx="cModel.A.x" :cy="cModel.A.y" r="4" class="cf-dot-green" />
        <circle :cx="cModel.B.x" :cy="cModel.B.y" r="4" class="cf-dot-blue" />
        <circle :cx="cModel.D.x" :cy="cModel.D.y" r="4" class="cf-dot-blue" />
        <circle :cx="cModel.C.x" :cy="cModel.C.y" r="4" class="cf-dot-amber" />
        <circle :cx="cModel.E.x" :cy="cModel.E.y" r="4" class="cf-dot-amber" />
        <text :x="cModel.A.x + 8" :y="cModel.A.y + 4" font-size="12">A</text>
        <text :x="cModel.B.x - 16" :y="cModel.B.y" font-size="11">B</text>
        <text :x="cModel.D.x - 4" :y="cModel.D.y + 16" font-size="11">D</text>
        <text :x="cModel.C.x + 6" :y="cModel.C.y" font-size="11" fill="var(--cf-amber)">C</text>
        <text :x="cModel.E.x + 6" :y="cModel.E.y" font-size="11" fill="var(--cf-amber)">E</text>
        <text x="24" y="26" font-size="12" class="cf-muted">手拉手模型：AB = AC，AD = AE，旋转角 {{ cModel.theta }}°，∠BAD = ∠CAE</text>
        <text x="24" y="238" font-size="12" class="cf-muted">由 SAS 得 △ABD ≌ △ACE；倍长中线、截长补短同样构造全等</text>
      </template>
    </svg>

    <!-- ================= 轴对称 ================= -->
    <svg v-else-if="visual.kind === 'axis'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'fold'">
        <line x1="320" y1="20" x2="320" y2="234" class="cf-amber" stroke-dasharray="6 4" />
        <polygon points="250,55 230,205 320,205" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <polygon points="390,55 410,205 320,205" fill="var(--cf-amber)" :fill-opacity="0.25 * aFold.t" stroke="var(--cf-amber)" stroke-width="2" />
        <path :d="`M 250 55 Q 320 ${55 - 18 * aFold.t} 390 55`" class="cf-green" stroke-dasharray="4 4" />
        <circle :cx="250" :cy="55" r="4" class="cf-dot-blue" />
        <circle :cx="390" :cy="55" r="4" class="cf-dot-amber" />
        <text x="332" y="30" font-size="11" class="cf-muted">对称轴 l</text>
        <text x="24" y="26" font-size="12" class="cf-muted">沿对称轴折叠，左右两部分完全重合（进度 {{ Math.round(aFold.t * 100) }}%）</text>
        <text x="24" y="236" font-size="12" class="cf-muted">成轴对称必全等；全等不一定成轴对称；对称轴垂直平分对应点连线</text>
      </template>

      <template v-else-if="visual.mode === 'perp-bisector'">
        <line :x1="aPerp.A.x" :y1="aPerp.A.y" :x2="aPerp.B.x" :y2="aPerp.B.y" class="cf-blue" />
        <line x1="320" y1="30" x2="320" y2="236" class="cf-amber" stroke-dasharray="6 4" />
        <line :x1="aPerp.P.x" :y1="aPerp.P.y" :x2="aPerp.A.x" :y2="aPerp.A.y" class="cf-green" />
        <line :x1="aPerp.P.x" :y1="aPerp.P.y" :x2="aPerp.B.x" :y2="aPerp.B.y" class="cf-green" />
        <path d="M 306 200 L 306 186 L 320 186" class="cf-amber" />
        <circle :cx="aPerp.A.x" :cy="aPerp.A.y" r="5" class="cf-dot-blue" />
        <circle :cx="aPerp.B.x" :cy="aPerp.B.y" r="5" class="cf-dot-blue" />
        <circle :cx="aPerp.M.x" :cy="aPerp.M.y" r="4" class="cf-dot-amber" />
        <circle :cx="aPerp.P.x" :cy="aPerp.P.y" :r="pulseR" class="cf-dot-green" />
        <text :x="aPerp.A.x - 16" :y="220" font-size="12">A</text>
        <text :x="aPerp.B.x + 6" :y="220" font-size="12">B</text>
        <text :x="aPerp.P.x + 10" :y="aPerp.P.y - 8" font-size="12" fill="var(--cf-green)">P</text>
        <text x="24" y="26" font-size="12" class="cf-muted">PA = PB = {{ fmt(Math.hypot(160, 200 - aPerp.P.y) / 20) }}：垂直平分线上的点到两端点距离相等</text>
        <text x="24" y="240" font-size="12" class="cf-muted">反之，到线段两端点距离相等的点在线段的垂直平分线上</text>
      </template>

      <template v-else-if="visual.mode === 'coord'">
        <line v-for="x in 11" :key="'axg' + x" :x1="axCx(x - 6)" y1="16" :x2="axCx(x - 6)" y2="234" class="cf-grid" />
        <line v-for="y in 7" :key="'ayg' + y" x1="56" :y1="axCy(y - 4)" x2="584" :y2="axCy(y - 4)" class="cf-grid" />
        <line x1="56" :y1="axCy(0)" x2="588" :y2="axCy(0)" class="cf-axis" />
        <line :x1="axCx(0)" y1="16" :x2="axCx(0)" y2="238" class="cf-axis" />
        <line :x1="axCx(aCoord.P.x)" :y1="axCy(aCoord.P.y)" :x2="axCx(aCoord.Q.x)" :y2="axCy(aCoord.Q.y)" class="cf-green" stroke-dasharray="4 4" />
        <line :x1="axCx(aCoord.P.x)" :y1="axCy(aCoord.P.y)" :x2="axCx(aCoord.R.x)" :y2="axCy(aCoord.R.y)" class="cf-amber" stroke-dasharray="4 4" />
        <circle :cx="axCx(aCoord.P.x)" :cy="axCy(aCoord.P.y)" :r="pulseR" class="cf-dot-blue" />
        <circle :cx="axCx(aCoord.Q.x)" :cy="axCy(aCoord.Q.y)" r="5" class="cf-dot-green" />
        <circle :cx="axCx(aCoord.R.x)" :cy="axCy(aCoord.R.y)" r="5" class="cf-dot-amber" />
        <text :x="axCx(aCoord.P.x) + 8" :y="axCy(aCoord.P.y) - 8" font-size="11" fill="var(--cf-blue)">P({{ aCoord.x }}, 2)</text>
        <text :x="axCx(aCoord.Q.x) + 8" :y="axCy(aCoord.Q.y) - 8" font-size="11" fill="var(--cf-green)">关于 y 轴：({{ -aCoord.x }}, 2)</text>
        <text :x="axCx(aCoord.R.x) + 8" :y="axCy(aCoord.R.y) + 16" font-size="11" fill="var(--cf-amber)">关于 x 轴：({{ aCoord.x }}, −2)</text>
        <text x="24" y="232" font-size="12" class="cf-muted">关于 x 轴对称“横同纵反”，关于 y 轴对称“纵同横反”</text>
      </template>

      <template v-else-if="visual.mode === 'isosceles'">
        <polygon :points="ptsStr([aIso.A, aIso.B, aIso.C])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <path :d="sector(aIso.A.x, aIso.A.y, 42, 90 - aIso.apex / 2, 90 + aIso.apex / 2)" class="cf-area-amber" />
        <line :x1="aIso.A.x" :y1="aIso.A.y" :x2="aIso.A.x" :y2="200" class="cf-green" stroke-dasharray="5 4" />
        <line :x1="aIso.A.x - 14" :y1="200" :x2="aIso.A.x" :y2="200" class="cf-amber" />
        <line :x1="aIso.A.x - 14" :y1="200" :x2="aIso.A.x - 14" :y2="186" class="cf-amber" />
        <circle :cx="aIso.A.x" :cy="aIso.A.y" r="5" class="cf-dot-amber" />
        <circle :cx="aIso.B.x" :cy="aIso.B.y" r="5" class="cf-dot-blue" />
        <circle :cx="aIso.C.x" :cy="aIso.C.y" r="5" class="cf-dot-blue" />
        <text :x="aIso.A.x" :y="aIso.A.y - 10" text-anchor="middle" font-size="12">A</text>
        <text :x="aIso.B.x - 14" :y="214" font-size="12">B</text>
        <text :x="aIso.C.x + 6" :y="214" font-size="12">C</text>
        <text x="24" y="26" font-size="12" class="cf-muted">AB = AC，顶角 ∠A = {{ aIso.apex }}°，两底角 = (180° − {{ aIso.apex }}°) ÷ 2 = {{ fmt(aIso.base) }}°</text>
        <text x="360" y="60" font-size="12" fill="var(--cf-green)">三线合一：中线 = 高 = 角平分线</text>
      </template>

      <template v-else-if="visual.mode === 'equilateral'">
        <polygon :points="ptsStr([aEqui.A, aEqui.B, aEqui.C])" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <line :x1="aEqui.A.x" :y1="aEqui.A.y" :x2="aEqui.M.x" :y2="aEqui.M.y" class="cf-green" />
        <path :d="`M ${aEqui.M.x - 12} ${aEqui.M.y} L ${aEqui.M.x - 12} ${aEqui.M.y - 12} L ${aEqui.M.x} ${aEqui.M.y - 12}`" class="cf-amber" />
        <path :d="sector(aEqui.B.x, aEqui.B.y, 32, -60, 0)" class="cf-area-amber" />
        <circle :cx="aEqui.A.x" :cy="aEqui.A.y" r="5" class="cf-dot-amber" />
        <circle :cx="aEqui.B.x" :cy="aEqui.B.y" r="5" class="cf-dot-blue" />
        <circle :cx="aEqui.C.x" :cy="aEqui.C.y" r="5" class="cf-dot-blue" />
        <text :x="aEqui.A.x" :y="aEqui.A.y - 10" text-anchor="middle" font-size="12">A</text>
        <text :x="aEqui.M.x" :y="aEqui.M.y - 10" text-anchor="middle" font-size="11" class="cf-muted">D</text>
        <text x="24" y="26" font-size="12" class="cf-muted">等边三角形边长 {{ aEqui.s }}，三边相等、三个角都是 60°</text>
        <text x="24" y="238" font-size="12" class="cf-muted">AD⊥BC：∠B = 60°，∠BAD = 30°，BD = ½AB = {{ fmt(aEqui.s / 2) }}</text>
      </template>

      <template v-else>
        <line x1="40" y1="140" x2="600" y2="140" class="cf-axis" />
        <text x="606" y="144" font-size="11" class="cf-muted">l</text>
        <line :x1="aShort.Aprime.x" :y1="aShort.Aprime.y" :x2="aShort.B.x" :y2="aShort.B.y" class="cf-green" stroke-dasharray="5 4" />
        <line :x1="aShort.P.x" :y1="aShort.P.y" :x2="aShort.A.x" :y2="aShort.A.y" class="cf-blue" />
        <line :x1="aShort.P.x" :y1="aShort.P.y" :x2="aShort.B.x" :y2="aShort.B.y" class="cf-amber" />
        <line :x1="aShort.P.x" :y1="aShort.P.y" :x2="aShort.Aprime.x" :y2="aShort.Aprime.y" class="cf-green" stroke-dasharray="4 4" />
        <circle :cx="aShort.A.x" :cy="aShort.A.y" r="5" class="cf-dot-blue" />
        <circle :cx="aShort.B.x" :cy="aShort.B.y" r="5" class="cf-dot-amber" />
        <circle :cx="aShort.Aprime.x" :cy="aShort.Aprime.y" r="5" class="cf-dot-green" />
        <circle :cx="aShort.P.x" :cy="aShort.P.y" :r="pulseR" class="cf-dot-amber" />
        <text :x="aShort.A.x - 20" :y="aShort.A.y" font-size="12">A</text>
        <text :x="aShort.B.x + 8" :y="aShort.B.y" font-size="12">B</text>
        <text :x="aShort.Aprime.x - 26" :y="aShort.Aprime.y + 4" font-size="12" fill="var(--cf-green)">A′</text>
        <text :x="aShort.P.x" :y="160" text-anchor="middle" font-size="12" fill="var(--cf-amber)">P</text>
        <text x="24" y="26" font-size="12" class="cf-muted">PA + PB = PA′ + PB = {{ fmt(aShort.total / 20) }} ≥ A′B = {{ fmt(aShort.minLen / 20) }}（两点之间线段最短）</text>
        <text x="24" y="234" font-size="12" class="cf-muted">同侧作对称点转化；异侧直接连线；拖动 P 观察和的变化</text>
      </template>
    </svg>

    <!-- ================= 整式的乘法 ================= -->
    <svg v-else-if="visual.kind === 'algebra'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'power'">
        <rect x="80" y="80" width="150" height="70" rx="12" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <text x="155" y="122" text-anchor="middle" font-size="22" fill="var(--cf-blue)">a²</text>
        <text x="258" y="122" text-anchor="middle" font-size="24">·</text>
        <rect x="290" y="80" width="150" height="70" rx="12" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="365" y="122" text-anchor="middle" font-size="22" fill="var(--cf-amber)">a{{ '^' + algN }}</text>
        <text x="468" y="122" text-anchor="middle" font-size="24">=</text>
        <rect x="492" y="80" width="120" height="70" rx="12" class="cf-area-green" stroke="var(--cf-green)" stroke-width="2" />
        <text x="552" y="122" text-anchor="middle" font-size="22" fill="var(--cf-green)">a{{ '^' + (algN + 2) }}</text>
        <text x="320" y="188" text-anchor="middle" font-size="14" fill="var(--cf-amber)">a² · a{{ '^' + algN }} = a²⁺{{ algN }} = a{{ '^' + (algN + 2) }}</text>
        <circle :cx="155" :cy="70" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="240" font-size="12" class="cf-muted">同底数幂相乘：底数不变、指数相加；勿与合并同类项混淆</text>
      </template>

      <template v-else-if="visual.mode === 'power-power'">
        <rect x="70" y="76" width="110" height="78" rx="12" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <text x="125" y="124" text-anchor="middle" font-size="22" fill="var(--cf-blue)">a²</text>
        <text x="200" y="124" text-anchor="middle" font-size="22">×</text>
        <g v-for="i in algN" :key="'pp' + i">
          <rect :x="215 + (i - 1) * 58" y="92" width="50" height="46" rx="8" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
          <text :x="240 + (i - 1) * 58" y="122" text-anchor="middle" font-size="16" fill="var(--cf-amber)">a²</text>
        </g>
        <text x="235 + algN * 58" y="124" text-anchor="middle" font-size="22">=</text>
        <text :x="275 + algN * 58" y="124" font-size="22" fill="var(--cf-green)">a{{ '^' + algN * 2 }}</text>
        <text x="320" y="196" text-anchor="middle" font-size="14" fill="var(--cf-amber)">(a²){{ '^' + algN }} = a²ˣ{{ algN }} = a{{ '^' + algN * 2 }}</text>
        <text x="24" y="238" font-size="12" class="cf-muted">幂的乘方：底数不变、指数相乘；积的乘方每个因式分别乘方</text>
      </template>

      <template v-else-if="visual.mode === 'poly'">
        <rect x="100" y="40" :width="120" :height="120" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="220" y="40" width="44" :height="120" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <rect x="100" :y="160" width="120" :height="algPolyH" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <rect x="220" :y="160" width="44" :height="algPolyH" class="cf-area-green" stroke="var(--cf-green)" stroke-width="2" />
        <text x="160" y="106" text-anchor="middle" font-size="18" fill="var(--cf-blue)">x²</text>
        <text x="242" y="106" text-anchor="middle" font-size="13" fill="var(--cf-amber)">2x</text>
        <text x="160" :y="166 + algPolyH / 2" text-anchor="middle" font-size="13" fill="var(--cf-amber)">{{ algB }}x</text>
        <text x="242" :y="166 + algPolyH / 2" text-anchor="middle" font-size="13" fill="var(--cf-green)">{{ algB * 2 }}</text>
        <text x="160" y="28" text-anchor="middle" font-size="12" class="cf-muted">宽 x + 2</text>
        <text x="286" y="100" font-size="12" class="cf-muted">高 x + {{ algB }}</text>
        <text x="360" y="112" font-size="14" fill="var(--cf-amber)">(x + 2)(x + {{ algB }})</text>
        <text x="360" y="148" font-size="14" fill="var(--cf-green)">= x² + {{ algB + 2 }}x + {{ algB * 2 }}</text>
        <circle :cx="242" :cy="180" :r="pulseR" class="cf-dot-green" />
        <text x="24" y="238" font-size="12" class="cf-muted">多项式乘法用面积模型：每一项分别相乘，最后合并同类项</text>
      </template>

      <template v-else-if="visual.mode === 'square-diff'">
        <rect x="100" y="24" width="210" height="210" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect :x="310 - algSqB" :y="234 - algSqB" :width="algSqB" :height="algSqB" class="cf-area-amber" stroke="var(--cf-red)" stroke-width="2" />
        <line :x1="310 - algSqB" y1="24" :x2="310 - algSqB" :y2="234" class="cf-green" stroke-dasharray="5 4" />
        <line x1="100" :y1="234 - algSqB" x2="310" :y2="234 - algSqB" class="cf-green" stroke-dasharray="5 4" />
        <text x="205" y="128" text-anchor="middle" font-size="18" fill="var(--cf-blue)">a² − b²</text>
        <text :x="310 - algSqB / 2" :y="234 - algSqB / 2 + 4" text-anchor="middle" font-size="12" fill="var(--cf-red)">b²</text>
        <text x="360" y="88" font-size="14" fill="var(--cf-blue)">a² − b² = (a + b)(a − b)</text>
        <text x="360" y="128" font-size="14" fill="var(--cf-amber)">令 a = 10，b = {{ algSqB / 22 }}</text>
        <text x="360" y="164" font-size="14" fill="var(--cf-green)">(10 + {{ algSqB / 22 }})(10 − {{ algSqB / 22 }}) = {{ 100 - (algSqB / 22) * (algSqB / 22) }}</text>
        <circle :cx="310 - algSqB" :cy="234 - algSqB" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="244" font-size="11" class="cf-muted">平方差公式适用于“一项相同、一项互为相反数”的两个二项式相乘</text>
      </template>

      <template v-else>
        <rect x="150" y="28" :width="150 + algPerfB" :height="150 + algPerfB" fill="none" stroke="var(--cf-border)" stroke-width="2" />
        <rect x="150" y="28" width="150" height="150" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect :x="300" y="28" :width="algPerfB" height="150" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <rect x="150" :y="178" width="150" :height="algPerfB" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <rect :x="300" :y="178" :width="algPerfB" :height="algPerfB" class="cf-area-green" stroke="var(--cf-green)" stroke-width="2" />
        <text x="225" y="108" text-anchor="middle" font-size="18" fill="var(--cf-blue)">a²</text>
        <text x="225" :y="184 + algPerfB / 2" text-anchor="middle" font-size="12" fill="var(--cf-amber)">ab</text>
        <text :x="300 + algPerfB / 2" y="108" text-anchor="middle" font-size="12" fill="var(--cf-amber)">ab</text>
        <text :x="300 + algPerfB / 2" :y="184 + algPerfB / 2" text-anchor="middle" font-size="12" fill="var(--cf-green)">b²</text>
        <text x="380" y="100" font-size="14" fill="var(--cf-blue)">(a + b)² = a² + 2ab + b²</text>
        <text x="380" y="140" font-size="14" fill="var(--cf-amber)">令 a = 5，b = {{ algPerfB / 22 }}：</text>
        <text x="380" y="176" font-size="14" fill="var(--cf-green)">(5 + {{ algPerfB / 22 }})² = {{ (5 + algPerfB / 22) * (5 + algPerfB / 22) }}</text>
        <circle :cx="300" :cy="178" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="240" font-size="12" class="cf-muted">完全平方公式不要漏掉中间项 2ab；中间项符号随括号内符号变化</text>
      </template>
    </svg>

    <!-- ================= 因式分解 ================= -->
    <svg v-else-if="visual.kind === 'factor'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'common'">
        <rect x="100" y="70" width="150" height="120" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="250" y="70" width="120" height="120" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="175" y="136" text-anchor="middle" font-size="18" fill="var(--cf-blue)">ab</text>
        <text x="310" y="136" text-anchor="middle" font-size="18" fill="var(--cf-amber)">ac</text>
        <text x="86" y="136" text-anchor="end" font-size="13" class="cf-muted">a</text>
        <text x="175" y="208" text-anchor="middle" font-size="12" class="cf-muted">b = {{ facB }}</text>
        <text x="310" y="208" text-anchor="middle" font-size="12" class="cf-muted">c = 3</text>
        <text x="390" y="112" font-size="15" fill="var(--cf-blue)">ab + ac = a(b + c)</text>
        <text x="390" y="152" font-size="14" fill="var(--cf-amber)">令 a = 4：4 × {{ facB }} + 4 × 3 = 4 × {{ facB + 3 }}</text>
        <circle :cx="175" :cy="70" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="238" font-size="12" class="cf-muted">公因式 = 系数最大公约数 × 相同字母最低次幂；首项为负先提负号</text>
      </template>

      <template v-else-if="visual.mode === 'formula'">
        <rect x="100" y="24" width="200" height="200" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect :x="300 - algSqB * 1.2" :y="224 - algSqB * 1.2" :width="algSqB * 1.2" :height="algSqB * 1.2" class="cf-area-amber" stroke="var(--cf-red)" stroke-width="2" />
        <text x="190" y="120" text-anchor="middle" font-size="18" fill="var(--cf-blue)">x² − b²</text>
        <text x="358" y="118" font-size="15" fill="var(--cf-blue)">x² − b² = (x + b)(x − b)</text>
        <text x="358" y="156" font-size="14" fill="var(--cf-amber)">b = {{ facB }}：x² − {{ facB * facB }} = (x + {{ facB }})(x − {{ facB }})</text>
        <text x="358" y="192" font-size="14" fill="var(--cf-green)">完全平方：x² ± 2bx + b² = (x ± b)²</text>
        <circle :cx="190" :cy="24" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="240" font-size="12" class="cf-muted">先提公因式，再用公式；分解要彻底到每个因式都不能再分解</text>
      </template>

      <template v-else>
        <rect x="50" y="70" width="150" height="94" rx="14" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <text x="125" y="126" text-anchor="middle" font-size="24" fill="var(--cf-blue)">a</text>
        <text x="214" y="124" text-anchor="middle" font-size="20">·</text>
        <rect x="228" y="70" width="140" height="94" rx="14" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="298" y="126" text-anchor="middle" font-size="19" fill="var(--cf-amber)">(a + 1)</text>
        <text x="382" y="124" text-anchor="middle" font-size="20">·</text>
        <rect x="396" y="70" width="140" height="94" rx="14" class="cf-area-green" stroke="var(--cf-green)" stroke-width="2" />
        <text x="466" y="126" text-anchor="middle" font-size="19" fill="var(--cf-green)">(a − 1)</text>
        <text x="110" y="46" font-size="14" fill="var(--cf-blue)">a = {{ facTopicA }}</text>
        <text x="320" y="200" text-anchor="middle" font-size="15" fill="var(--cf-amber)">
          a³ − a = {{ facTopicA }}³ − {{ facTopicA }} = {{ facTopicA ** 3 - facTopicA }} = {{ facTopicA }} × {{ facTopicA + 1 }} × {{ facTopicA - 1 }}
        </text>
        <circle :cx="125" :cy="164" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="238" font-size="12" class="cf-muted">综合分解口诀：一提（公因式）、二套（公式）、三检查（是否彻底）</text>
      </template>
    </svg>

    <!-- ================= 分式 ================= -->
    <svg v-else viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'concept'">
        <text x="190" y="72" text-anchor="middle" font-size="22" fill="var(--cf-blue)">x + 1</text>
        <text x="190" y="104" text-anchor="middle" font-size="22" fill="var(--cf-blue)">──────</text>
        <text x="190" y="136" text-anchor="middle" font-size="22" fill="var(--cf-amber)">x − 2</text>
        <text x="190" y="186" text-anchor="middle" font-size="14" class="cf-muted">当 x = {{ frX }} 时</text>
        <text x="360" y="88" font-size="15" fill="var(--cf-blue)">x + 1 = {{ frX + 1 }}</text>
        <text x="360" y="122" font-size="15" :fill="frX === 2 ? 'var(--cf-red)' : 'var(--cf-amber)'">x − 2 = {{ frX - 2 }}</text>
        <text x="360" y="160" font-size="16" :fill="frX === 2 ? 'var(--cf-red)' : 'var(--cf-green)'">
          {{ frX === 2 ? '分母为 0，分式无意义' : '分式的值 = ' + fmt((frX + 1) / (frX - 2), 2) }}
        </text>
        <circle :cx="500" :cy="110" :r="pulseR" :class="frX === 2 ? 'cf-dot-red' : 'cf-dot-green'" />
        <text x="24" y="232" font-size="12" class="cf-muted">分式有意义：分母 ≠ 0；分式值为 0：分子 = 0 且分母 ≠ 0</text>
      </template>

      <template v-else-if="visual.mode === 'property'">
        <text x="150" y="72" text-anchor="middle" font-size="22" fill="var(--cf-blue)">2</text>
        <text x="150" y="104" text-anchor="middle" font-size="22" fill="var(--cf-blue)">────</text>
        <text x="150" y="136" text-anchor="middle" font-size="22" fill="var(--cf-blue)">5</text>
        <text x="236" y="104" text-anchor="middle" font-size="22">=</text>
        <text x="340" y="72" text-anchor="middle" font-size="22" fill="var(--cf-amber)">{{ 2 * frPropK }}</text>
        <text x="340" y="104" text-anchor="middle" font-size="22" fill="var(--cf-amber)">──────</text>
        <text x="340" y="136" text-anchor="middle" font-size="22" fill="var(--cf-amber)">{{ 5 * frPropK }}</text>
        <text x="236" y="104" text-anchor="middle" font-size="22">=</text>
        <text x="470" y="72" text-anchor="middle" font-size="22" fill="var(--cf-green)">{{ 2 * frPropK }} ÷ {{ frPropK }}</text>
        <text x="470" y="104" text-anchor="middle" font-size="22" fill="var(--cf-green)">────────</text>
        <text x="470" y="136" text-anchor="middle" font-size="22" fill="var(--cf-green)">{{ 5 * frPropK }} ÷ {{ frPropK }}</text>
        <text x="320" y="186" text-anchor="middle" font-size="14" fill="var(--cf-amber)">× {{ frPropK }} 后值不变：{{ 2 * frPropK }}/{{ 5 * frPropK }} = 2/5</text>
        <circle :cx="340" :cy="160" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="232" font-size="12" class="cf-muted">分式基本性质：分子分母同乘（或除以）同一个不为 0 的整式，值不变</text>
      </template>

      <template v-else-if="visual.mode === 'multiply'">
        <text x="130" y="74" text-anchor="middle" font-size="24" fill="var(--cf-blue)">{{ frMulA }}</text>
        <text x="130" y="106" text-anchor="middle" font-size="24" fill="var(--cf-blue)">──</text>
        <text x="130" y="138" text-anchor="middle" font-size="24" fill="var(--cf-blue)">2</text>
        <text x="212" y="106" text-anchor="middle" font-size="22">·</text>
        <text x="300" y="74" text-anchor="middle" font-size="24" fill="var(--cf-amber)">4</text>
        <text x="300" y="106" text-anchor="middle" font-size="24" fill="var(--cf-amber)">────</text>
        <text x="300" y="138" text-anchor="middle" font-size="24" fill="var(--cf-amber)">{{ frMulA * frMulA }}</text>
        <text x="388" y="106" text-anchor="middle" font-size="22">=</text>
        <text x="470" y="74" text-anchor="middle" font-size="24" fill="var(--cf-green)">{{ 4 * frMulA }}</text>
        <text x="470" y="106" text-anchor="middle" font-size="24" fill="var(--cf-green)">────</text>
        <text x="470" y="138" text-anchor="middle" font-size="24" fill="var(--cf-green)">{{ 2 * frMulA * frMulA }}</text>
        <text x="562" y="106" text-anchor="middle" font-size="22">=</text>
        <text x="540" y="186" text-anchor="middle" font-size="15" fill="var(--cf-green)">约分后 = 2/{{ frMulA }} = {{ fmt(2 / frMulA, 2) }}</text>
        <circle :cx="130" :cy="160" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="232" font-size="12" class="cf-muted">分式乘法：分子乘分子、分母乘分母；除法变乘法（乘除式的倒数）</text>
      </template>

      <template v-else-if="visual.mode === 'add'">
        <text x="120" y="74" text-anchor="middle" font-size="20" fill="var(--cf-blue)">1</text>
        <text x="120" y="106" text-anchor="middle" font-size="20" fill="var(--cf-blue)">─────</text>
        <text x="120" y="138" text-anchor="middle" font-size="20" fill="var(--cf-blue)">x − 1</text>
        <text x="200" y="106" text-anchor="middle" font-size="20">−</text>
        <text x="282" y="74" text-anchor="middle" font-size="20" fill="var(--cf-amber)">1</text>
        <text x="282" y="106" text-anchor="middle" font-size="20" fill="var(--cf-amber)">──</text>
        <text x="282" y="138" text-anchor="middle" font-size="20" fill="var(--cf-amber)">x</text>
        <text x="360" y="106" text-anchor="middle" font-size="20">=</text>
        <text x="450" y="74" text-anchor="middle" font-size="20" fill="var(--cf-green)">x − (x − 1)</text>
        <text x="450" y="106" text-anchor="middle" font-size="20" fill="var(--cf-green)">──────────</text>
        <text x="450" y="138" text-anchor="middle" font-size="20" fill="var(--cf-green)">x(x − 1)</text>
        <text x="540" y="106" text-anchor="middle" font-size="20">=</text>
        <text x="320" y="186" text-anchor="middle" font-size="14" fill="var(--cf-amber)">
          x = {{ frAddX }}：1/{{ frAddX - 1 }} − 1/{{ frAddX }} = 1/[{{ frAddX }}({{ frAddX - 1 }})] = {{ fmt(1 / (frAddX * (frAddX - 1)), 2) }}
        </text>
        <circle :cx="450" :cy="160" :r="pulseR" class="cf-dot-green" />
        <text x="24" y="232" font-size="12" class="cf-muted">异分母先通分找最简公分母，同分母分母不变、分子相加减</text>
      </template>

      <template v-else-if="visual.mode === 'exponent'">
        <text x="150" y="96" text-anchor="middle" font-size="28" fill="var(--cf-blue)">2⁻{{ frExpN }}</text>
        <text x="240" y="96" text-anchor="middle" font-size="24">=</text>
        <text x="330" y="72" text-anchor="middle" font-size="24" fill="var(--cf-amber)">1</text>
        <text x="330" y="102" text-anchor="middle" font-size="24" fill="var(--cf-amber)">────</text>
        <text x="330" y="136" text-anchor="middle" font-size="24" fill="var(--cf-amber)">2{{ '^' + frExpN }}</text>
        <text x="420" y="96" text-anchor="middle" font-size="24">=</text>
        <text x="500" y="72" text-anchor="middle" font-size="22" fill="var(--cf-green)">1</text>
        <text x="500" y="102" text-anchor="middle" font-size="22" fill="var(--cf-green)">────</text>
        <text x="500" y="136" text-anchor="middle" font-size="22" fill="var(--cf-green)">{{ 2 ** frExpN }}</text>
        <text x="320" y="188" text-anchor="middle" font-size="15" fill="var(--cf-green)">2⁻{{ frExpN }} = 1/2{{ '^' + frExpN }} = {{ fmt(1 / 2 ** frExpN, 4) }}</text>
        <circle :cx="150" :cy="66" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="232" font-size="12" class="cf-muted">a⁻ⁿ = 1/aⁿ（a ≠ 0）；a⁰ = 1（a ≠ 0）；科学记数法负指数表示小数</text>
      </template>

      <template v-else>
        <text x="140" y="82" text-anchor="middle" font-size="20" fill="var(--cf-blue)">2</text>
        <text x="140" y="112" text-anchor="middle" font-size="20" fill="var(--cf-blue)">──────</text>
        <text x="140" y="142" text-anchor="middle" font-size="20" fill="var(--cf-blue)">x − 2</text>
        <text x="226" y="112" text-anchor="middle" font-size="22">=</text>
        <text x="310" y="112" text-anchor="middle" font-size="22" fill="var(--cf-amber)">1</text>
        <text x="390" y="72" font-size="14" class="cf-muted">候选解 x = {{ frEqX }}</text>
        <text x="390" y="104" font-size="14" :fill="frEqX === 2 ? 'var(--cf-red)' : 'var(--cf-blue)'">左边 = 2/({{ frEqX - 2 }})</text>
        <text x="390" y="140" font-size="14" :fill="frEqX === 2 ? 'var(--cf-red)' : frEqX === 4 ? 'var(--cf-green)' : 'var(--cf-red)'">
          {{ frEqX === 2 ? '分母为 0，无意义' : frEqX === 4 ? '左边 = 2/2 = 1 = 右边，成立' : '左边 ≠ 1，不成立' }}
        </text>
        <circle :cx="520" :cy="112" :r="pulseR" :class="frEqX === 4 ? 'cf-dot-green' : 'cf-dot-red'" />
        <text x="24" y="200" font-size="12" class="cf-muted">解分式方程：两边乘最简公分母去分母，求出整式方程的解后必须检验</text>
        <text x="24" y="232" font-size="12" class="cf-muted">使最简公分母为 0 的根是增根，必须舍去；分式方程可能无解</text>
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
      <span v-if="visual.kind === 'triangle' && visual.mode === 'angles'">∠C = {{ tAngles.c }}°</span>
      <span v-if="visual.kind === 'axis' && visual.mode === 'coord'">P({{ aCoord.x }}, 2) 关于 y 轴 → ({{ -aCoord.x }}, 2)</span>
      <span v-if="visual.kind === 'fraction' && visual.mode === 'equation'">当前候选解 x = {{ frEqX }}</span>
    </div>
  </div>
</template>
