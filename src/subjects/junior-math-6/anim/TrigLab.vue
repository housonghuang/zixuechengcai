<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'concept' | 'special' | 'solve' | 'apply'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '锐角三角函数' },
  { value: 'special', label: '特殊角的三角函数值' },
  { value: 'solve', label: '解直角三角形' },
  { value: 'apply', label: '解直角三角形的应用' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '锐角三角函数实验室')

const angle = ref(37)
const adj = ref(4)
const specialAngle = ref(45)
const solveAngle = ref(30)
const hyp = ref(10)
const elev = ref(30)
const dist = ref(30)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5200, (p) => { t.value = p })

const effAngle = computed(() => (playing.value ? 20 + 50 * pingPong(t.value) : Number(angle.value)))
const effSpecial = computed(() => {
  const raw = Number(specialAngle.value)
  if (playing.value) return 30 + 30 * pingPong(t.value)
  return raw
})
const effSolveAngle = computed(() => {
  if (playing.value) return 30 + 30 * pingPong(t.value)
  return Number(solveAngle.value)
})
const effHyp = computed(() => Number(hyp.value))
const effElev = computed(() => (playing.value ? 20 + 45 * pingPong(t.value) : Number(elev.value)))
const effDist = computed(() => Number(dist.value))

/* 直角三角形通用计算（邻边 b = adj） */
const right = computed(() => {
  const a = effAngle.value * Math.PI / 180
  const b = Number(adj.value)
  const opp = b * Math.tan(a)
  const c = b / Math.cos(a)
  return { b, opp, c, sin: Math.sin(a), cos: Math.cos(a), tan: Math.tan(a) }
})
const conceptGeo = computed(() => {
  const b = right.value.b
  const opp = right.value.opp
  const scale = Math.min(230 / b, 190 / Math.max(0.1, opp))
  const A = { x: 130, y: 262 }
  const C = { x: A.x + b * scale, y: 262 }
  const B = { x: C.x, y: 262 - opp * scale }
  return { A, B, C, scale }
})

/* 特殊角三角形 */
const specialGeo = computed(() => {
  const alpha = effSpecial.value
  const rad = alpha * Math.PI / 180
  const A = { x: 140, y: 262 }
  const base = 230
  let bx: number
  let by: number
  if (Math.abs(alpha - 45) < 1e-6) {
    bx = A.x + base
    by = 262 - base
  } else if (alpha <= 45) {
    // 30° 直角三角形：对边短，邻边长
    bx = A.x + base
    by = 262 - base * Math.tan(rad)
  } else {
    const tan = Math.tan(rad)
    const b = Math.min(230, 190 / Math.max(0.1, tan))
    bx = A.x + b
    by = 262 - b * tan
  }
  return { A, B: { x: bx, y: by }, C: { x: bx, y: 262 } }
})
const specialValues = computed(() => {
  const deg = Math.round(effSpecial.value)
  if (deg <= 30) return { label: '30°', sin: '1/2', cos: '√3/2', tan: '√3/3', ratio: '1 : √3 : 2' }
  if (deg >= 60) return { label: '60°', sin: '√3/2', cos: '1/2', tan: '√3', ratio: '1 : √3 : 2' }
  return { label: '45°', sin: '√2/2', cos: '√2/2', tan: '1', ratio: '1 : 1 : √2' }
})

/* 解直角三角形：已知斜边 c 和一锐角 A */
const solveGeo = computed(() => {
  const Adeg = effSolveAngle.value
  const aRad = Adeg * Math.PI / 180
  const c = effHyp.value
  const a = c * Math.sin(aRad)
  const b = c * Math.cos(aRad)
  const scale = Math.min(250 / Math.max(0.1, c), 220 / Math.max(0.1, c))
  const A = { x: 130, y: 262 }
  const C = { x: A.x + b * scale, y: 262 }
  const B = { x: C.x, y: 262 - a * scale }
  return { A, B, C, a, b, c, Bdeg: 90 - Adeg }
})

/* 应用：仰角测高 */
const applyHeight = computed(() => effDist.value * Math.tan((effElev.value * Math.PI) / 180))
const applyGeo = computed(() => {
  const baseX = 140
  const groundY = 262
  const d = effDist.value
  const h = applyHeight.value
  const scale = Math.min(360 / Math.max(1, d), 200 / Math.max(0.1, h))
  return {
    groundY,
    baseX,
    bx: baseX + d * scale,
    topY: groundY - h * scale,
    offset: 18 + 2 * Math.sin(t.value * Math.PI * 2)
  }
})

const formula = computed(() => {
  if (tab.value === 'concept') {
    return `Rt△ 中 ∠C = 90°，∠A = ${fmtNum(effAngle.value, 0)}°，sin A = ${fmtNum(right.value.sin, 3)}，cos A = ${fmtNum(right.value.cos, 3)}，tan A = ${fmtNum(right.value.tan, 3)}`
  }
  if (tab.value === 'special') {
    const v = specialValues.value
    return `特殊角 ${v.label}：sin = ${v.sin}，cos = ${v.cos}，tan = ${v.tan}；三边比 ${v.ratio}`
  }
  if (tab.value === 'solve') {
    const g = solveGeo.value
    return `已知斜边 c = ${fmtNum(g.c, 0)}，∠A = ${fmtNum(effSolveAngle.value, 0)}° ⇒ ∠B = ${fmtNum(g.Bdeg, 0)}°，a = c·sinA = ${fmtNum(g.a, 2)}，b = c·cosA = ${fmtNum(g.b, 2)}`
  }
  return `仰角 α = ${fmtNum(effElev.value, 0)}°，观测点到楼底距离 d = ${fmtNum(effDist.value, 0)} m ⇒ 楼高 h = d·tanα = ${fmtNum(applyHeight.value, 2)} m`
})
const notes = computed(() => {
  if (tab.value === 'concept') return '锐角三角函数只与锐角的大小有关，与直角三角形的边长无关；sin A = 对边/斜边，cos A = 邻边/斜边，tan A = 对边/邻边，且 sin²A + cos²A = 1。'
  if (tab.value === 'special') return '30°、45°、60° 的三角函数值可由含 30° 角的直角三角形（三边比 1 : √3 : 2）和等腰直角三角形（三边比 1 : 1 : √2）推导并记忆。'
  if (tab.value === 'solve') return '解直角三角形时，已知两个元素（至少有一个是边）就可以求出其余元素；根据已知边和所求边相对于已知角的位置选择合适的三角函数。'
  return '仰角、俯角都是视线与水平线的夹角；坡度 i = 铅直高度 / 水平宽度 = tan α；方位角以正北或正南方向为基准。解应用题的关键是把实际情境转化为直角三角形。'
})

watch(tab, () => {
  stop()
  t.value = 0
})
function resetAll() {
  resetLoop()
  angle.value = 37
  adj.value = 4
  specialAngle.value = 45
  solveAngle.value = 30
  hyp.value = 10
  elev.value = 30
  dist.value = 30
}
</script>

<template>
  <div class="player jm6-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动滑块或播放，观察边角关系与函数值变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg v-if="tab === 'concept'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="锐角三角函数动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <polygon :points="`${conceptGeo.A.x},${conceptGeo.A.y} ${conceptGeo.B.x},${conceptGeo.B.y} ${conceptGeo.C.x},${conceptGeo.C.y}`" class="lab-shape-blue" />
      <rect :x="conceptGeo.C.x - 14" :y="conceptGeo.C.y - 14" width="14" height="14" fill="none" stroke="var(--j6-amber)" stroke-width="1.5" />
      <path :d="`M ${conceptGeo.A.x + 30} ${conceptGeo.A.y} A 30 30 0 0 0 ${conceptGeo.A.x + 30 * Math.cos((effAngle * Math.PI) / 180)} ${conceptGeo.A.y - 30 * Math.sin((effAngle * Math.PI) / 180)}`" fill="none" stroke="var(--j6-amber)" stroke-width="2" />
      <text :x="conceptGeo.A.x + 36" :y="conceptGeo.A.y - 8" font-size="12" fill="var(--j6-amber)">∠A = {{ fmtNum(effAngle, 0) }}°</text>
      <text :x="(conceptGeo.A.x + conceptGeo.C.x) / 2" :y="conceptGeo.C.y + 20" text-anchor="middle" font-size="12" class="lab-faint">邻边 b = {{ fmtNum(right.b, 1) }}</text>
      <text :x="conceptGeo.B.x + 10" :y="(conceptGeo.B.y + conceptGeo.C.y) / 2" font-size="12" class="lab-faint">对边 a = {{ fmtNum(right.opp, 2) }}</text>
      <text :x="(conceptGeo.A.x + conceptGeo.B.x) / 2 - 20" :y="(conceptGeo.A.y + conceptGeo.B.y) / 2 - 8" font-size="12" fill="var(--j6-green)">斜边 c = {{ fmtNum(right.c, 2) }}</text>
      <text :x="conceptGeo.A.x" :y="conceptGeo.A.y + 18" font-size="12" class="lab-faint">A</text>
      <text :x="conceptGeo.B.x + 6" :y="conceptGeo.B.y - 4" font-size="12" class="lab-faint">B</text>
      <text :x="conceptGeo.C.x + 6" :y="conceptGeo.C.y + 14" font-size="12" class="lab-faint">C</text>
      <text x="430" y="72" font-size="13" fill="var(--j6-amber)">sin A = {{ fmtNum(right.sin, 3) }}</text>
      <text x="430" y="100" font-size="13" fill="var(--j6-amber)">cos A = {{ fmtNum(right.cos, 3) }}</text>
      <text x="430" y="128" font-size="13" fill="var(--j6-amber)">tan A = {{ fmtNum(right.tan, 3) }}</text>
      <text x="320" y="304" text-anchor="middle" font-size="12" class="lab-faint">三角函数值只与锐角大小有关，与三角形边长无关</text>
    </svg>

    <svg v-else-if="tab === 'special'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="特殊角三角函数值动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <polygon :points="`${specialGeo.A.x},${specialGeo.A.y} ${specialGeo.B.x},${specialGeo.B.y} ${specialGeo.C.x},${specialGeo.C.y}`" class="lab-shape-blue" />
      <rect :x="specialGeo.C.x - 14" :y="specialGeo.C.y - 14" width="14" height="14" fill="none" stroke="var(--j6-amber)" stroke-width="1.5" />
      <path :d="`M ${specialGeo.A.x + 34} ${specialGeo.A.y} A 34 34 0 0 0 ${specialGeo.A.x + 34 * Math.cos((effSpecial * Math.PI) / 180)} ${specialGeo.A.y - 34 * Math.sin((effSpecial * Math.PI) / 180)}`" fill="none" stroke="var(--j6-amber)" stroke-width="2" />
      <text :x="specialGeo.A.x + 40" :y="specialGeo.A.y - 8" font-size="12" fill="var(--j6-amber)">{{ specialValues.label }}</text>
      <text x="410" y="74" font-size="13" fill="var(--j6-amber)">sin {{ specialValues.label }} = {{ specialValues.sin }}</text>
      <text x="410" y="104" font-size="13" fill="var(--j6-amber)">cos {{ specialValues.label }} = {{ specialValues.cos }}</text>
      <text x="410" y="134" font-size="13" fill="var(--j6-amber)">tan {{ specialValues.label }} = {{ specialValues.tan }}</text>
      <text x="410" y="168" font-size="12" class="lab-faint">三边之比：{{ specialValues.ratio }}</text>
      <circle :cx="specialGeo.A.x + (specialGeo.B.x - specialGeo.A.x) * (0.3 + 0.4 * Math.abs(Math.sin(t * Math.PI * 2)))" :cy="specialGeo.A.y + (specialGeo.B.y - specialGeo.A.y) * (0.3 + 0.4 * Math.abs(Math.sin(t * Math.PI * 2)))" r="5" class="lab-point-green" />
      <text x="320" y="304" text-anchor="middle" font-size="12" class="lab-faint">30°、45°、60° 的特殊值由两块三角尺的三边比推出</text>
    </svg>

    <svg v-else-if="tab === 'solve'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="解直角三角形动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <polygon :points="`${solveGeo.A.x},${solveGeo.A.y} ${solveGeo.B.x},${solveGeo.B.y} ${solveGeo.C.x},${solveGeo.C.y}`" class="lab-shape-blue" />
      <rect :x="solveGeo.C.x - 14" :y="solveGeo.C.y - 14" width="14" height="14" fill="none" stroke="var(--j6-amber)" stroke-width="1.5" />
      <path :d="`M ${solveGeo.A.x + 32} ${solveGeo.A.y} A 32 32 0 0 0 ${solveGeo.A.x + 32 * Math.cos((effSolveAngle * Math.PI) / 180)} ${solveGeo.A.y - 32 * Math.sin((effSolveAngle * Math.PI) / 180)}`" fill="none" stroke="var(--j6-amber)" stroke-width="2" />
      <text :x="solveGeo.A.x + 38" :y="solveGeo.A.y - 8" font-size="12" fill="var(--j6-amber)">∠A = {{ fmtNum(effSolveAngle, 0) }}°</text>
      <text :x="(solveGeo.A.x + solveGeo.C.x) / 2" :y="solveGeo.C.y + 20" text-anchor="middle" font-size="12" class="lab-faint">b = {{ fmtNum(solveGeo.b, 2) }}</text>
      <text :x="solveGeo.B.x + 10" :y="(solveGeo.B.y + solveGeo.C.y) / 2" font-size="12" class="lab-faint">a = {{ fmtNum(solveGeo.a, 2) }}</text>
      <text :x="(solveGeo.A.x + solveGeo.B.x) / 2 - 30" :y="(solveGeo.A.y + solveGeo.B.y) / 2 - 8" font-size="12" fill="var(--j6-green)">c = {{ fmtNum(solveGeo.c, 0) }}</text>
      <text :x="solveGeo.B.x + 6" :y="solveGeo.B.y - 4" font-size="12" class="lab-faint">B</text>
      <text :x="solveGeo.C.x + 6" :y="solveGeo.C.y + 14" font-size="12" class="lab-faint">C</text>
      <text x="420" y="74" font-size="13" fill="var(--j6-amber)">∠B = {{ fmtNum(solveGeo.Bdeg, 0) }}°</text>
      <text x="420" y="104" font-size="12" class="lab-faint">a = c · sin A</text>
      <text x="420" y="130" font-size="12" class="lab-faint">b = c · cos A</text>
      <text x="420" y="156" font-size="12" class="lab-faint">a² + b² = c²</text>
    </svg>

    <svg v-else class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="解直角三角形应用动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <line x1="40" :y1="applyGeo.groundY" x2="600" :y2="applyGeo.groundY" class="lab-axis" />
      <line :x1="applyGeo.bx" :y1="applyGeo.groundY" :x2="applyGeo.bx" :y2="applyGeo.topY" stroke="var(--j6-amber)" stroke-width="4" />
      <line :x1="applyGeo.baseX" :y1="applyGeo.groundY" :x2="applyGeo.bx" :y2="applyGeo.groundY" stroke="var(--j6-purple)" stroke-width="3" />
      <line :x1="applyGeo.baseX" :y1="applyGeo.groundY" :x2="applyGeo.bx" :y2="applyGeo.topY" stroke="var(--j6-green)" stroke-width="2" />
      <path :d="`M ${applyGeo.baseX + 42} ${applyGeo.groundY} A 42 42 0 0 0 ${applyGeo.baseX + 42 * Math.cos((effElev * Math.PI) / 180)} ${applyGeo.groundY - 42 * Math.sin((effElev * Math.PI) / 180)}`" fill="none" stroke="var(--j6-amber)" stroke-width="2" />
      <text :x="applyGeo.baseX + 48" :y="applyGeo.groundY - 8" font-size="12" fill="var(--j6-amber)">α = {{ fmtNum(effElev, 0) }}°</text>
      <text :x="(applyGeo.baseX + applyGeo.bx) / 2" :y="applyGeo.groundY + 20" text-anchor="middle" font-size="12" class="lab-faint">d = {{ fmtNum(effDist, 0) }} m</text>
      <text :x="applyGeo.bx + 10" :y="(applyGeo.groundY + applyGeo.topY) / 2" font-size="12" fill="var(--j6-amber)">h = {{ fmtNum(applyHeight, 2) }} m</text>
      <circle :cx="applyGeo.baseX" :cy="applyGeo.groundY" r="4" class="lab-point-green" />
      <circle :cx="applyGeo.bx + applyGeo.offset" :cy="applyGeo.topY" r="4" class="lab-point" />
      <text x="320" y="304" text-anchor="middle" font-size="12" class="lab-faint">tan α = 对边 / 邻边 = h / d，所以 h = d · tan α</text>
    </svg>

    <div class="sliders">
      <template v-if="tab === 'concept'">
        <label><span>锐角 ∠A = {{ fmtNum(effAngle, 0) }}°</span><input v-model.number="angle" type="range" min="20" max="70" step="5" /></label>
        <label><span>邻边 b = {{ fmtNum(adj, 1) }}</span><input v-model.number="adj" type="range" min="2" max="6" step="0.5" /></label>
      </template>
      <label v-if="tab === 'special'"><span>锐角 α = {{ fmtNum(effSpecial, 0) }}°（30°/45°/60°）</span><input v-model.number="specialAngle" type="range" min="30" max="60" step="15" /></label>
      <template v-if="tab === 'solve'">
        <label><span>锐角 ∠A = {{ fmtNum(effSolveAngle, 0) }}°</span><input v-model.number="solveAngle" type="range" min="30" max="60" step="15" /></label>
        <label><span>斜边 c = {{ fmtNum(hyp, 0) }}</span><input v-model.number="hyp" type="range" min="6" max="12" step="1" /></label>
      </template>
      <template v-if="tab === 'apply'">
        <label><span>仰角 α = {{ fmtNum(effElev, 0) }}°</span><input v-model.number="elev" type="range" min="20" max="65" step="5" /></label>
        <label><span>观测距离 d = {{ fmtNum(dist, 0) }} m</span><input v-model.number="dist" type="range" min="10" max="50" step="5" /></label>
      </template>
    </div>
    <div class="readout">
      <span v-if="tab === 'concept'">sin²A + cos²A = {{ fmtNum(right.sin ** 2 + right.cos ** 2, 2) }}</span>
      <span v-if="tab === 'special'">sin {{ specialValues.label }} = {{ specialValues.sin }}</span>
      <span v-if="tab === 'solve'">∠B = {{ fmtNum(solveGeo.Bdeg, 0) }}°</span>
      <span v-if="tab === 'apply'">h ≈ {{ fmtNum(applyHeight, 2) }} m</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
