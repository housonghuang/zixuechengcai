<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab =
  | 'intersect'
  | 'perpendicular'
  | 'three'
  | 'concept'
  | 'judge'
  | 'property'
  | 'proposition'
  | 'translation'
  | 'inflection'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'intersect', label: '对顶角与邻补角' },
  { value: 'perpendicular', label: '垂直与垂线段' },
  { value: 'three', label: '三线八角' },
  { value: 'concept', label: '平行公理' },
  { value: 'judge', label: '平行线判定' },
  { value: 'property', label: '平行线性质' },
  { value: 'proposition', label: '命题与反例' },
  { value: 'translation', label: '平移' },
  { value: 'inflection', label: '拐点模型' }
]

const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'intersect')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '相交线与平行线实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5200, (p) => {
  t.value = p
})

watch(tab, () => {
  stop()
  t.value = 0
})

const deg = (r: number) => (r * 180) / Math.PI
const rad = (d: number) => (d * Math.PI) / 180
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1))

/* ---------- 对顶角 ---------- */
const ang = ref(50)
const O = { x: 320, y: 155 }
const R = 190
const ray = (a: number, len = R) => ({
  x: O.x + len * Math.cos(rad(a)),
  y: O.y - len * Math.sin(rad(a))
})
const lineA = { a: ray(0, 235), b: ray(180, 235) }
const lineB = { c: ray(ang.value), d: ray(ang.value + 180) }
const vertPairs: [number, number][] = [
  [ang.value, 180 + ang.value],
  [180 - ang.value, 360 - ang.value]
]

/* ---------- 垂直 ---------- */
const px = ref(320)
const qx = ref(470)
const perpY = 195
const P = computed(() => ({ x: px.value, y: 80 }))
const H = computed(() => ({ x: px.value, y: perpY }))
const shownQ = computed(() => (playing.value ? 130 + 390 * pingPong(t.value) : qx.value))
const Q = computed(() => ({ x: shownQ.value, y: perpY }))
const pqDist = computed(() => Math.hypot(Q.value.x - P.value.x, Q.value.y - P.value.y) / 20)
const phDist = computed(() => (perpY - 80) / 20)

/* ---------- 三线八角 ---------- */
type Rel = 'corresponding' | 'alternate' | 'cointerior' | 'count'
const RELS: { value: Rel; label: string }[] = [
  { value: 'corresponding', label: '同位角' },
  { value: 'alternate', label: '内错角' },
  { value: 'cointerior', label: '同旁内角' },
  { value: 'count', label: '数量关系' }
]
const rel = ref<Rel>('corresponding')
const shownRel = computed<Rel>(() => {
  if (!playing.value) return rel.value
  return RELS[Math.floor(t.value * 4) % 4].value
})
const TL = { x: 335, y: 100 }
const BL = { x: 390, y: 210 }
const secR = 34
const sectors = [
  { id: 1, cx: TL.x, cy: TL.y, a1: 180, a2: 243.4, label: '∠1', lx: TL.x - 42, ly: TL.y - 20 },
  { id: 2, cx: TL.x, cy: TL.y, a1: 243.4, a2: 360, label: '∠2', lx: TL.x + 34, ly: TL.y - 26 },
  { id: 3, cx: TL.x, cy: TL.y, a1: 63.4, a2: 180, label: '∠3', lx: TL.x - 44, ly: TL.y + 30 },
  { id: 4, cx: TL.x, cy: TL.y, a1: 0, a2: 63.4, label: '∠4', lx: TL.x + 32, ly: TL.y + 28 },
  { id: 5, cx: BL.x, cy: BL.y, a1: 180, a2: 243.4, label: '∠5', lx: BL.x - 42, ly: BL.y - 20 },
  { id: 6, cx: BL.x, cy: BL.y, a1: 243.4, a2: 360, label: '∠6', lx: BL.x + 34, ly: BL.y - 26 },
  { id: 7, cx: BL.x, cy: BL.y, a1: 63.4, a2: 180, label: '∠7', lx: BL.x - 44, ly: BL.y + 30 },
  { id: 8, cx: BL.x, cy: BL.y, a1: 0, a2: 63.4, label: '∠8', lx: BL.x + 32, ly: BL.y + 28 }
]
function sectorPath(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx + r * Math.cos(rad(a1)), y: cy + r * Math.sin(rad(a1)) }
  const p2 = { x: cx + r * Math.cos(rad(a2)), y: cy + r * Math.sin(rad(a2)) }
  const large = a2 - a1 > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y} Z`
}
const highlightedSectors = computed<number[]>(() => {
  if (shownRel.value === 'corresponding') return [1, 5]
  if (shownRel.value === 'alternate') return [3, 6]
  if (shownRel.value === 'cointerior') return [3, 5]
  return []
})
function sectorCls(id: number) {
  const list = highlightedSectors.value
  if (!list.length) return { active: false, amber: false }
  return { active: list.includes(id), amber: list.length > 0 && !list.includes(id) }
}

/* ---------- 平行公理 ---------- */
const candAngle = ref(0)
const candShown = computed(() => (playing.value ? Math.round(-24 * pingPong(t.value)) : candAngle.value))
const candPoint = computed(() => {
  const cx = 320
  const cy = 78
  return {
    x1: cx - 240,
    y1: cy + Math.tan(rad(candShown.value)) * 240,
    x2: cx + 240,
    y2: cy - Math.tan(rad(candShown.value)) * 240
  }
})

/* ---------- 平行线判定 / 性质 ---------- */
const judgeAngle = ref(0)
const judgeShown = computed(() => (playing.value ? Math.round(-20 * pingPong(t.value)) : judgeAngle.value))
const judgeRel = ref<Rel>('corresponding')
const judgeRelShown = computed<Rel>(() => (playing.value ? RELS[Math.floor(t.value * 3) % 3].value : judgeRel.value))
const propAngle = ref(68)
const propRel = ref<Rel>('corresponding')
const propRelShown = computed<Rel>(() => (playing.value ? RELS[Math.floor(t.value * 3) % 3].value : propRel.value))
const propTop = computed(() => propAngle.value)
const propBottomCorresponding = computed(() => (propRelShown.value === 'corresponding' ? propAngle.value : 180 - propAngle.value))
const propBottomInterior = computed(() => (propRelShown.value === 'cointerior' ? 180 - propAngle.value : propAngle.value))

/* ---------- 命题 ---------- */
interface PropItem {
  label: string
  text: string
  truth: boolean
  tip: string
  kind: 'vertical' | 'square' | 'alternate' | 'supplement'
}
const propItems: PropItem[] = [
  { label: '① 对顶角相等', text: '对顶角相等', truth: true, tip: '真命题：同角的补角相等可推出对顶角相等。', kind: 'vertical' },
  { label: '② 若 a² = b²，则 a = b', text: '若 a² = b²，则 a = b', truth: false, tip: '反例：a = 2，b = −2，平方相等但两数不等。', kind: 'square' },
  { label: '③ 内错角相等', text: '内错角相等', truth: false, tip: '反例：两直线不平行时，内错角不一定相等。', kind: 'alternate' },
  { label: '④ 同角的补角相等', text: '同角的补角相等', truth: true, tip: '真命题：都等于 180° 减去这个角。', kind: 'supplement' }
]
const propIdx = ref(0)
const propShown = computed(() => (playing.value ? Math.floor(t.value * propItems.length) % propItems.length : propIdx.value))
const propItem = computed(() => propItems[propShown.value])

/* ---------- 平移 ---------- */
const transT = ref(0.55)
const transShown = computed(() => (playing.value ? pingPong(t.value) : transT.value))
const triBase = [
  { x: 170, y: 110 },
  { x: 250, y: 100 },
  { x: 200, y: 190 }
]
const vec = { x: 150, y: 55 }
const translated = computed(() =>
  triBase.map((p) => ({ x: p.x + vec.x * transShown.value, y: p.y + vec.y * transShown.value }))
)
const poly = (pts: { x: number; y: number }[]) => pts.map((p) => `${p.x},${p.y}`).join(' ')
const roundPt = (p: { x: number; y: number }) => `(${fmt(p.x)}, ${fmt(p.y)})`

/* ---------- 拐点模型 ---------- */
const infPx = ref(320)
const infPy = ref(150)
const infShown = computed(() => ({
  x: playing.value ? 210 + 220 * pingPong(t.value) : infPx.value,
  y: playing.value ? 150 + 24 * Math.sin(t.value * Math.PI * 2) : infPy.value
}))
const A = { x: 130, y: 78 }
const B = { x: 530, y: 78 }
const D = { x: 130, y: 228 }
const C = { x: 530, y: 228 }
const angleAt = (p: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) => {
  const v1 = { x: a.x - p.x, y: a.y - p.y }
  const v2 = { x: b.x - p.x, y: b.y - p.y }
  const cos = (v1.x * v2.x + v1.y * v2.y) / (Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y))
  return deg(Math.acos(Math.max(-1, Math.min(1, cos))))
}
const infAngles = computed(() => {
  const P = infShown.value
  return {
    bap: angleAt(A, B, P),
    dcp: angleAt(C, D, P),
    apc: angleAt(P, A, C)
  }
})
const arcPath = (p: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }, r: number) => {
  const a1 = Math.atan2(a.y - p.y, a.x - p.x)
  const a2 = Math.atan2(b.y - p.y, b.x - p.x)
  const p1 = { x: p.x + r * Math.cos(a1), y: p.y + r * Math.sin(a1) }
  const p2 = { x: p.x + r * Math.cos(a2), y: p.y + r * Math.sin(a2) }
  let diff = a2 - a1
  while (diff < -Math.PI) diff += Math.PI * 2
  while (diff > Math.PI) diff -= Math.PI * 2
  const sweep = diff > 0 ? 1 : 0
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 ${sweep} ${p2.x} ${p2.y}`
}
const infP = computed(() => infShown.value)
const infArcA = computed(() => arcPath(A, B, infP.value, 34))
const infArcC = computed(() => arcPath(C, D, infP.value, 34))
const infArcP = computed(() => arcPath(infP.value, A, C, 38))
</script>

<template>
  <div class="player jm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">调滑块、看变化、找依据：让相交线、平行线与平移“动”起来</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button
        v-for="tb in allowedTabs"
        :key="tb.value"
        type="button"
        :class="{ on: tab === tb.value }"
        @click="tab = tb.value"
      >
        {{ tb.label }}
      </button>
    </div>

    <!-- 对顶角与邻补角 -->
    <template v-if="tab === 'intersect'">
      <div class="formula">∠BOC = ∠AOD = {{ ang }}°；∠AOC = ∠BOD = {{ 180 - ang }}°</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="对顶角与邻补角动态演示">
        <line :x1="lineA.a.x" :y1="lineA.a.y" :x2="lineA.b.x" :y2="lineA.b.y" class="lab-axis" />
        <line :x1="lineB.c.x" :y1="lineB.c.y" :x2="lineB.d.x" :y2="lineB.d.y" class="lab-amber" />
        <path :d="sectorPath(O.x, O.y, 42, 0, ang)" class="lab-area" />
        <path :d="sectorPath(O.x, O.y, 42, 180, 180 + ang)" class="lab-area" />
        <path :d="sectorPath(O.x, O.y, 42, ang, 180)" class="lab-area-amber" />
        <path :d="sectorPath(O.x, O.y, 42, 180 + ang, 360)" class="lab-area-amber" />
        <text :x="lineA.b.x + 6" :y="lineA.b.y + 4" class="lab-faint">B</text>
        <text :x="lineA.a.x - 14" :y="lineA.a.y + 4" class="lab-faint">A</text>
        <text :x="lineB.c.x + 8" :y="lineB.c.y - 4" class="lab-faint">C</text>
        <text :x="lineB.d.x - 16" :y="lineB.d.y + 10" class="lab-faint">D</text>
        <circle :cx="O.x" :cy="O.y" r="4" class="lab-dot-amber" />
        <text :x="O.x + 8" :y="O.y - 8" class="lab-faint">O</text>
        <text :x="O.x + 70" :y="O.y - 22" font-size="12">{{ ang }}°</text>
        <text :x="O.x - 105" :y="O.y - 22" font-size="12">{{ ang }}°</text>
        <text :x="O.x - 110" :y="O.y + 34" font-size="12">{{ 180 - ang }}°</text>
        <text :x="O.x + 68" :y="O.y + 34" font-size="12">{{ 180 - ang }}°</text>
      </svg>
      <div class="legend">
        <span><i style="background: #3b82f6"></i>对顶角相等</span>
        <span><i style="background: #f59e0b"></i>邻补角互补（和为 180°）</span>
      </div>
      <div class="sliders">
        <label><span>直线 CD 倾斜角 = {{ ang }}°</span><input v-model.number="ang" type="range" min="20" max="160" step="1" /></label>
      </div>
      <div class="readout">
        <span>∠BOC = {{ ang }}°</span>
        <span>∠AOC = {{ 180 - ang }}°</span>
        <span>{{ ang }}° + {{ 180 - ang }}° = 180°</span>
      </div>
      <p class="note">拖动滑块观察：两条直线相交时，对顶角始终相等，邻补角始终互补；四个角中两两配对，不要漏掉位置关系。</p>
    </template>

    <!-- 垂直与垂线段 -->
    <template v-else-if="tab === 'perpendicular'">
      <div class="formula">垂线段 PH = {{ fmt(phDist) }}；PQ = {{ fmt(pqDist) }} ≥ PH</div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="垂直与垂线段最短动态演示">
        <line x1="70" :y1="perpY" x2="580" :y2="perpY" class="lab-axis" />
        <line :x1="P.x" :y1="P.y" :x2="H.x" :y2="H.y" class="lab-blue" />
        <line :x1="P.x" :y1="P.y" :x2="Q.x" :y2="Q.y" class="lab-green lab-dash" />
        <path :d="`M ${H.x - 14} ${perpY} L ${H.x - 14} ${perpY - 14} L ${H.x} ${perpY - 14}`" class="lab-amber" />
        <circle :cx="P.x" :cy="P.y" r="6" class="lab-dot-blue" />
        <circle :cx="H.x" :cy="H.y" r="4" class="lab-dot-amber" />
        <circle :cx="Q.x" :cy="Q.y" r="6" class="lab-dot-green" />
        <text :x="P.x + 10" :y="P.y - 8" font-size="13">P</text>
        <text :x="H.x - 16" :y="perpY + 20" font-size="12" class="lab-faint">H（垂足）</text>
        <text :x="Q.x + 8" :y="perpY + 22" font-size="13">Q</text>
        <text :x="P.x + 18" :y="(P.y + H.y) / 2" font-size="12" class="lab-faint">PH = {{ fmt(phDist) }}</text>
        <text :x="(P.x + Q.x) / 2 + 6" :y="(P.y + Q.y) / 2 - 8" font-size="12" class="lab-faint">PQ = {{ fmt(pqDist) }}</text>
        <text x="80" y="270" font-size="12" class="lab-faint">点 Q 在直线 l 上移动：垂线段 PH 始终最短</text>
      </svg>
      <div class="sliders">
        <label><span>点 P 的横坐标 = {{ px }}</span><input v-model.number="px" type="range" min="150" max="490" step="5" /></label>
        <label><span>点 Q 的位置 = {{ Math.round(shownQ) }}</span><input v-model.number="qx" type="range" min="110" max="540" step="5" /></label>
      </div>
      <div class="readout">
        <span>PH = {{ fmt(phDist) }}</span>
        <span>PQ = {{ fmt(pqDist) }}</span>
        <span>PH ⊥ l，PQ ≥ PH</span>
      </div>
      <p class="note">由垂直得 90°；点 P 到直线 l 的距离是垂线段 PH 的长度，不是线段 PQ。</p>
    </template>

    <!-- 三线八角 -->
    <template v-else-if="tab === 'three'">
      <div class="picks">
        <button v-for="r in RELS" :key="r.value" type="button" :class="{ on: shownRel === r.value }" @click="rel = r.value">
          {{ r.label }}
        </button>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="三线八角动态演示">
        <line x1="70" y1="100" x2="570" y2="100" class="lab-axis" />
        <line x1="90" y1="210" x2="560" y2="210" class="lab-blue" />
        <line x1="300" y1="28" x2="420" y2="272" class="lab-amber" />
        <text x="580" y="104" class="lab-faint">a</text>
        <text x="570" y="214" class="lab-faint">b</text>
        <text x="424" y="282" class="lab-faint">c</text>
        <g v-for="s in sectors" :key="s.id">
          <path
            v-if="sectorCls(s.id).active || sectorCls(s.id).amber"
            :d="sectorPath(s.cx, s.cy, secR, s.a1, s.a2)"
            :class="sectorCls(s.id).active ? 'lab-area-green' : 'lab-area'"
          />
          <text :x="s.lx" :y="s.ly" font-size="12" :class="sectorCls(s.id).active ? '' : 'lab-faint'">{{ s.label }}</text>
        </g>
        <text x="80" y="34" font-size="13" class="lab-faint">
          {{ shownRel === 'corresponding' ? '同位角：截线同旁、两直线同方（∠1 与 ∠5）' : shownRel === 'alternate' ? '内错角：截线两旁、两直线之间（∠3 与 ∠6）' : shownRel === 'cointerior' ? '同旁内角：截线同旁、两直线之间（∠3 与 ∠5）' : '三线八角：4 对同位角、2 对内错角、2 对同旁内角' }}
        </text>
      </svg>
      <div class="readout">
        <span>同位角 4 对</span>
        <span>内错角 2 对</span>
        <span>同旁内角 2 对</span>
      </div>
      <p class="note">点击上方按钮切换角的关系；先确定截线 c，再看两个角在截线的同旁还是两旁、在两直线之间还是同侧。</p>
    </template>

    <!-- 平行公理 -->
    <template v-else-if="tab === 'concept'">
      <div class="formula">过直线外一点 P，只有倾斜角为 0° 时与直线 a 平行</div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="平行公理动态演示">
        <line x1="70" y1="210" x2="570" y2="210" class="lab-axis" />
        <text x="580" y="214" class="lab-faint">a</text>
        <line :x1="candPoint.x1" :y1="candPoint.y1" :x2="candPoint.x2" :y2="candPoint.y2" :class="candShown === 0 ? 'lab-blue' : 'lab-amber lab-dash'" />
        <line x1="80" y1="78" x2="560" y2="78" class="lab-green lab-dash" />
        <circle cx="320" cy="78" r="6" class="lab-dot-amber" />
        <text x="332" y="70" font-size="13">P</text>
        <text x="566" y="82" class="lab-faint">b ∥ a</text>
        <text x="80" y="38" font-size="12" class="lab-faint">
          {{ candShown === 0 ? '当前直线经过 P 且与 a 平行：有且只有这一条' : '当前直线经过 P 但与 a 相交，不是平行线' }}
        </text>
        <circle v-if="candShown !== 0" :cx="320 - (210 - 78) / Math.tan(rad(candShown))" cy="210" r="5" class="lab-dot-red" />
      </svg>
      <div class="sliders">
        <label><span>过 P 的直线倾斜角 = {{ candShown }}°</span><input v-model.number="candAngle" type="range" min="-28" max="28" step="1" /></label>
      </div>
      <div class="readout">
        <span>{{ candShown === 0 ? '唯一一条平行线' : '与直线 a 相交' }}</span>
        <span>平行公理：经过直线外一点，有且只有一条直线与这条直线平行</span>
      </div>
    </template>

    <!-- 平行线判定 -->
    <template v-else-if="tab === 'judge'">
      <div class="picks">
        <button v-for="r in RELS.slice(0, 3)" :key="r.value" type="button" :class="{ on: judgeRelShown === r.value }" @click="judgeRel = r.value">
          {{ r.label }}
        </button>
      </div>
      <div class="formula">
        {{ judgeShown === 0 ? '同位角相等 / 内错角相等 / 同旁内角互补 → a ∥ b' : '角的关系不满足，a 与 b 不平行' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="平行线判定动态演示">
        <line x1="70" y1="100" x2="570" y2="100" class="lab-axis" />
        <text x="580" y="104" class="lab-faint">a</text>
        <line x1="300" y1="30" x2="420" y2="270" class="lab-amber" />
        <text x="424" y="282" class="lab-faint">c</text>
        <line x1="130" :y1="210 - Math.tan(rad(judgeShown)) * 260" x2="560" :y2="210 + Math.tan(rad(judgeShown)) * 170" :class="judgeShown === 0 ? 'lab-blue' : 'lab-red'" />
        <text x="570" y="232" class="lab-faint">b</text>
        <path :d="sectorPath(TL.x, TL.y, 32, 0, 63.4)" class="lab-area" />
        <text :x="TL.x + 36" :y="TL.y + 28" font-size="12">60°</text>
        <path :d="sectorPath(390, 210, 32, 0, 63.4 + judgeShown)" :class="judgeShown === 0 ? 'lab-area-green' : 'lab-area-red'" />
        <text :x="390 + 38" :y="210 + 28" font-size="12">{{ 60 + judgeShown }}°</text>
        <text x="80" y="36" font-size="12" class="lab-faint">固定 ∠1 = 60°，拖动滑块改变 b 的倾斜角，观察同位角</text>
      </svg>
      <div class="sliders">
        <label><span>直线 b 相对水平的倾斜角 = {{ judgeShown }}°</span><input v-model.number="judgeAngle" type="range" min="-22" max="22" step="1" /></label>
      </div>
      <div class="readout">
        <span>∠1 = 60°</span>
        <span>∠2 = {{ 60 + judgeShown }}°</span>
        <span>{{ judgeShown === 0 ? '∠1 = ∠2，两直线平行' : '∠1 ≠ ∠2，两直线不平行' }}</span>
      </div>
      <p class="note">同位角相等、内错角相等、同旁内角互补都能判定两直线平行；拖动滑块观察“角变→线变”的对应关系。</p>
    </template>

    <!-- 平行线性质 -->
    <template v-else-if="tab === 'property'">
      <div class="picks">
        <button v-for="r in RELS.slice(0, 3)" :key="r.value" type="button" :class="{ on: propRelShown === r.value }" @click="propRel = r.value">
          {{ r.label }}
        </button>
      </div>
      <div class="formula">两直线平行 ⇒ {{ propRelShown === 'corresponding' ? '同位角相等' : propRelShown === 'alternate' ? '内错角相等' : '同旁内角互补' }}</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="平行线性质动态演示">
        <line x1="70" y1="100" x2="570" y2="100" class="lab-axis" />
        <line x1="70" y1="210" x2="570" y2="210" class="lab-blue" />
        <text x="580" y="104" class="lab-faint">a</text>
        <text x="580" y="214" class="lab-faint">b</text>
        <line x1="300" y1="28" x2="420" y2="272" class="lab-amber" />
        <path :d="sectorPath(TL.x, TL.y, 34, propRelShown === 'corresponding' ? 0 : 63.4, propRelShown === 'corresponding' ? propTop : propTop + 63.4)" class="lab-area" />
        <path :d="sectorPath(BL.x, BL.y, 34, propRelShown === 'corresponding' ? 0 : 63.4, propRelShown === 'corresponding' ? propBottomCorresponding : propBottomInterior + 63.4)" class="lab-area-green" />
        <text :x="TL.x + 38" :y="TL.y + 30" font-size="12">{{ propTop }}°</text>
        <text :x="BL.x + 38" :y="BL.y + 30" font-size="12">{{ propRelShown === 'cointerior' ? 180 - propTop : propTop }}°</text>
        <text x="80" y="34" font-size="12" class="lab-faint">平移截线：改变倾斜角，观察两个角始终相等或互补</text>
      </svg>
      <div class="sliders">
        <label><span>截线倾斜角 = {{ propAngle }}°</span><input v-model.number="propAngle" type="range" min="35" max="145" step="1" /></label>
      </div>
      <div class="readout">
        <span>∠1 = {{ propTop }}°</span>
        <span>{{ propRelShown === 'cointerior' ? '同旁内角 = ' + (180 - propTop) + '°' : '另一角 = ' + propTop + '°' }}</span>
        <span>{{ propRelShown === 'cointerior' ? '和为 180°' : '两角相等' }}</span>
      </div>
    </template>

    <!-- 命题与反例 -->
    <template v-else-if="tab === 'proposition'">
      <div class="picks">
        <button v-for="(p, i) in propItems" :key="p.label" type="button" :class="{ on: propShown === i }" @click="propIdx = i">
          {{ p.label }}
        </button>
      </div>
      <div class="formula">{{ propItem.text }} —— {{ propItem.truth ? '真命题' : '假命题' }}</div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="命题真假与反例动态演示">
        <template v-if="propItem.kind === 'vertical'">
          <line x1="160" y1="155" x2="480" y2="155" class="lab-axis" />
          <line x1="250" y1="55" x2="390" y2="245" class="lab-amber" />
          <text x="330" y="130" font-size="12">对顶角</text>
          <text x="250" y="185" font-size="12">对顶角</text>
        </template>
        <template v-else-if="propItem.kind === 'square'">
          <line x1="80" y1="150" x2="560" y2="150" class="lab-axis" />
          <line v-for="x in [230, 410]" :key="x" :x1="x" y1="150" :x2="x" y2="70" class="lab-blue" />
          <text :x="230" y="62" text-anchor="middle" font-size="12">a = 2</text>
          <text :x="410" y="62" text-anchor="middle" font-size="12">b = −2</text>
          <text x="230" y="190" text-anchor="middle" font-size="12">a² = 4</text>
          <text x="410" y="190" text-anchor="middle" font-size="12">b² = 4</text>
          <text x="320" y="225" text-anchor="middle" font-size="13">平方相等，但 2 ≠ −2</text>
        </template>
        <template v-else-if="propItem.kind === 'alternate'">
          <line x1="80" y1="90" x2="560" y2="90" class="lab-axis" />
          <line x1="120" y1="200" x2="520" y2="160" class="lab-blue" />
          <line x1="310" y1="40" x2="340" y2="250" class="lab-amber" />
          <text x="360" y="120" font-size="12">∠1 = 70°</text>
          <text x="370" y="190" font-size="12">∠2 = 55°</text>
          <text x="80" y="240" font-size="12" class="lab-faint">两直线不平行时，内错角不相等</text>
        </template>
        <template v-else>
          <line x1="120" y1="150" x2="430" y2="150" class="lab-axis" />
          <line x1="430" y1="150" x2="300" y2="65" class="lab-blue" />
          <line x1="430" y1="150" x2="500" y2="75" class="lab-amber lab-dash" />
          <text x="150" y="135" font-size="12">∠1 = 60°</text>
          <text x="452" y="104" font-size="12">180° − 60° = 120°</text>
          <text x="120" y="210" font-size="12">两个补角都等于 120°，所以相等</text>
        </template>
        <circle :cx="540" :cy="40" r="8" :class="propItem.truth ? 'lab-dot-green' : 'lab-dot-red'" :opacity="0.55 + 0.45 * Math.abs(Math.sin(t * Math.PI * 2))" />
      </svg>
      <div class="row" :class="{ ok: propItem.truth }">
        <b>{{ propItem.truth ? '真命题' : '反例' }}</b>
        <span>{{ propItem.tip }}</span>
      </div>
      <p class="note">要证明真命题需要推理；要说明假命题，只需举出一个满足题设但不满足结论的反例。</p>
    </template>

    <!-- 平移 -->
    <template v-else-if="tab === 'translation'">
      <div class="formula">平移向量 ({{ vec.x }}, {{ vec.y }})，当前平移进度 t = {{ transShown.toFixed(2) }}</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="平移动态演示">
        <g v-for="(p, i) in triBase" :key="'grid' + i">
          <line :x1="p.x" :y1="p.y" :x2="translated[i].x" :y2="translated[i].y" class="lab-faint lab-dash" />
        </g>
        <polygon :points="poly(triBase)" class="lab-area" stroke="var(--j2-blue)" stroke-width="2" fill-opacity="0.1" />
        <polygon :points="poly(translated)" fill="var(--j2-amber)" fill-opacity="0.2" stroke="var(--j2-amber)" stroke-width="2.5" />
        <g v-for="(p, i) in triBase" :key="'p' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-blue" />
          <text :x="p.x - 8" :y="p.y - 10" font-size="12">{{ ['A', 'B', 'C'][i] }}</text>
        </g>
        <g v-for="(p, i) in translated" :key="'q' + i">
          <circle :cx="p.x" :cy="p.y" r="4.5" class="lab-dot-amber" />
          <text :x="p.x + 8" :y="p.y - 10" font-size="12">{{ ["A′", "B′", "C′"][i] }}</text>
        </g>
        <line x1="300" y1="60" :x2="300 + 150" :y2="60 - 18" class="lab-green" />
        <text x="380" y="46" font-size="12" class="lab-faint">平移方向与距离相同</text>
      </svg>
      <div class="sliders">
        <label><span>平移进度 t = {{ transShown.toFixed(2) }}</span><input v-model.number="transT" type="range" min="0" max="1" step="0.01" /></label>
      </div>
      <div class="readout">
        <span>A{{ roundPt(triBase[0]) }} → A′{{ roundPt(translated[0]) }}</span>
        <span>对应点连线平行且相等</span>
      </div>
      <p class="note">图形平移时所有顶点按同一方向、同一距离移动，形状和大小都不改变；对应线段平行（或在同一直线上）且相等。</p>
    </template>

    <!-- 拐点模型 -->
    <template v-else>
      <div class="formula">∠APC = {{ fmt(infAngles.apc) }}°；∠BAP + ∠DCP = {{ fmt(infAngles.bap) }}° + {{ fmt(infAngles.dcp) }}° = {{ fmt(infAngles.bap + infAngles.dcp) }}°</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="平行线拐点模型动态演示">
        <line x1="70" :y1="A.y" x2="570" :y2="A.y" class="lab-axis" />
        <line x1="70" :y1="D.y" x2="570" :y2="D.y" class="lab-blue" />
        <text :x="B.x + 8" :y="B.y - 8" class="lab-faint">B</text>
        <text :x="A.x - 18" :y="A.y - 8" class="lab-faint">A</text>
        <text :x="C.x + 8" :y="C.y + 16" class="lab-faint">C</text>
        <text :x="D.x - 18" :y="D.y + 16" class="lab-faint">D</text>
        <line :x1="A.x" :y1="A.y" :x2="infP.x" :y2="infP.y" class="lab-amber" />
        <line :x1="C.x" :y1="C.y" :x2="infP.x" :y2="infP.y" class="lab-amber" />
        <line :x1="infP.x" :y1="infP.y" :x2="infP.x" :y2="A.y - 18" class="lab-green lab-dash" />
        <path :d="infArcA" class="lab-purple" />
        <path :d="infArcC" class="lab-purple" />
        <path :d="infArcP" class="lab-green" />
        <circle :cx="infP.x" :cy="infP.y" r="6" class="lab-dot-green" />
        <text :x="infP.x + 10" :y="infP.y - 8" font-size="13">P</text>
        <text :x="A.x + 56" :y="A.y + 28" font-size="12">∠BAP = {{ fmt(infAngles.bap) }}°</text>
        <text :x="C.x - 150" :y="C.y - 14" font-size="12">∠DCP = {{ fmt(infAngles.dcp) }}°</text>
        <text :x="infP.x + 12" :y="infP.y + 26" font-size="12">∠APC = {{ fmt(infAngles.apc) }}°</text>
        <text x="80" y="285" font-size="12" class="lab-faint">过拐点 P 作 AB 的平行线，把 ∠APC 分成两个内错角</text>
      </svg>
      <div class="sliders">
        <label><span>拐点 P 横坐标 = {{ Math.round(infShown.x) }}</span><input v-model.number="infPx" type="range" min="210" max="440" step="5" /></label>
        <label><span>拐点 P 纵坐标 = {{ Math.round(infShown.y) }}</span><input v-model.number="infPy" type="range" min="112" max="192" step="2" /></label>
      </div>
      <div class="readout">
        <span>∠BAP = {{ fmt(infAngles.bap) }}°</span>
        <span>∠DCP = {{ fmt(infAngles.dcp) }}°</span>
        <span>∠APC = {{ fmt(infAngles.apc) }}°</span>
        <span>{{ Math.abs(infAngles.apc - (infAngles.bap + infAngles.dcp)) < 0.2 ? '满足 ∠APC = ∠BAP + ∠DCP' : '观察两侧角的变化' }}</span>
      </div>
      <p class="note">猪蹄模型结论：∠APC = ∠BAP + ∠DCP；铅笔头模型三角之和为 360°。关键辅助线都是“过拐点作平行线”。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
