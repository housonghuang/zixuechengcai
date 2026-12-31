<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'concept' | 'parallel' | 'judge' | 'property' | 'apply' | 'homothetic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '图形的相似' },
  { value: 'parallel', label: '平行线分线段成比例' },
  { value: 'judge', label: '相似三角形的判定' },
  { value: 'property', label: '相似三角形的性质' },
  { value: 'apply', label: '相似三角形的应用' },
  { value: 'homothetic', label: '位似' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '相似实验室')

const scale = ref(1.5)
const ratio = ref(2)
const angle = ref(55)
const kProp = ref(2)
const personH = ref(1.6)
const kHom = ref(2)
const side = ref(1)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5200, (p) => { t.value = p })

const effScale = computed(() => (playing.value ? 1 + 1.5 * pingPong(t.value) : Number(scale.value)))
const effRatio = computed(() => (playing.value ? 1 + 3 * pingPong(t.value) : Number(ratio.value)))
const effAngle = computed(() => (playing.value ? 35 + 35 * pingPong(t.value) : Number(angle.value)))
const effKProp = computed(() => (playing.value ? 1 + 2 * pingPong(t.value) : Number(kProp.value)))
const effPerson = computed(() => Number(personH.value))
const effKHom = computed(() => (playing.value ? 0.5 + 2.5 * pingPong(t.value) : Number(kHom.value)))

/* 概念：两个相似四边形 */
const baseQuad = [
  { x: 0, y: 2 },
  { x: 2, y: 2.4 },
  { x: 2.6, y: 0.4 },
  { x: 0.6, y: 0 }
]
const quadSvg = computed(() => {
  const cx = 210
  const cy = 175
  const s = 30
  return baseQuad.map((p) => ({ x: cx + p.x * s, y: cy - p.y * s }))
})
const scaledQuadSvg = computed(() => {
  const cx = 210
  const cy = 175
  const s = 30 * effScale.value
  return baseQuad.map((p) => ({ x: cx + p.x * s, y: cy - p.y * s }))
})
function pts(points: { x: number; y: number }[]) {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
}

/* 平行线：A 字型 */
const parallelAD = 1
const parallelDB = computed(() => effRatio.value)
const parallelFrac = computed(() => parallelAD / (parallelAD + parallelDB.value))
const pA = { x: 300, y: 40 }
const pB = { x: 130, y: 270 }
const pC = { x: 520, y: 270 }
const pD = computed(() => ({ x: pA.x + (pB.x - pA.x) * parallelFrac.value, y: pA.y + (pB.y - pA.y) * parallelFrac.value }))
const pE = computed(() => ({ x: pA.x + (pC.x - pA.x) * parallelFrac.value, y: pA.y + (pC.y - pA.y) * parallelFrac.value }))

/* 判定：两个相似三角形 */
const judgeFrac = 0.55
const jA = { x: 190, y: 50 }
const jB = { x: 80, y: 260 }
const jC = { x: 440, y: 260 }
const jD = { x: jA.x + (jB.x - jA.x) * judgeFrac, y: jA.y + (jB.y - jA.y) * judgeFrac }
const jE = { x: jA.x + (jC.x - jA.x) * judgeFrac, y: jA.y + (jC.y - jA.y) * judgeFrac }

/* 性质：相似三角形与面积 */
const propBase = 70
const propHeight = 55
const propTriangles = computed(() => {
  const k = effKProp.value
  const b1 = propBase
  const h1 = propHeight
  const b2 = propBase * k
  const h2 = propHeight * k
  const y = 290
  const t1 = { a: { x: 100, y: y - h1 }, b: { x: 100 - b1 / 2, y }, c: { x: 100 + b1 / 2, y } }
  const t2 = { a: { x: 390, y: y - h2 }, b: { x: 390 - b2 / 2, y }, c: { x: 390 + b2 / 2, y } }
  return { t1, t2 }
})

/* 应用：影长测高 */
const applyRatio = computed(() => effPerson.value / 2)
const treeH = computed(() => applyRatio.value * 8)

/* 位似：坐标网格 */
const ox = 190
const oy = 250
const unit = 30
const homoSide = computed(() => side.value)
const effSignedK = computed(() => effKHom.value * homoSide.value)
const homPts = [
  { x: 1, y: 2 },
  { x: 2.5, y: 0.4 },
  { x: 0.4, y: 0 }
]
const homoSvg = computed(() =>
  homPts.map((p) => ({ x: ox + p.x * unit, y: oy - p.y * unit }))
)
const homoScaledSvg = computed(() =>
  homPts.map((p) => ({ x: ox + p.x * unit * effSignedK.value, y: oy - p.y * unit * effSignedK.value }))
)

const formula = computed(() => {
  if (tab.value === 'concept') {
    return `两个相似四边形的对应角相等、对应边成比例；相似比 k = ${fmtNum(effScale.value, 2)}，对应边之比为 1 : ${fmtNum(effScale.value, 2)}`
  }
  if (tab.value === 'parallel') {
    return `DE ∥ BC，AD : DB = 1 : ${fmtNum(effRatio.value, 1)} ⇒ AE : EC = 1 : ${fmtNum(effRatio.value, 1)}，AD : AB = 1 : ${fmtNum(1 + effRatio.value, 1)}`
  }
  if (tab.value === 'judge') {
    return `A 字型：DE ∥ BC 时 ∠ADE = ∠ABC，∠AED = ∠ACB，所以 △ADE ∽ △ABC（AA）；∠A = ${fmtNum(effAngle.value, 0)}°`
  }
  if (tab.value === 'property') {
    const k = effKProp.value
    return `相似比 k = ${fmtNum(k, 2)}：对应高之比 = ${fmtNum(k, 2)}，周长之比 = ${fmtNum(k, 2)}，面积之比 = k² = ${fmtNum(k * k, 2)}`
  }
  if (tab.value === 'apply') {
    return `同一时刻：身高 1 : 影长 2 = 树高 : 树影 8 ⇒ 树高 = ${fmtNum(effPerson.value, 1)} ÷ 2 × 8 = ${fmtNum(treeH.value, 2)} m`
  }
  const k = effSignedK.value
  return `以原点 O 为位似中心，位似比 ${side.value > 0 ? '' : '−'}${fmtNum(effKHom.value, 2)}：A(1, 2) → A′(${fmtNum(k * 1, 2)}, ${fmtNum(k * 2, 2)})，面积比为 k² = ${fmtNum(k * k, 2)}`
})
const notes = computed(() => {
  if (tab.value === 'concept') return '相似多边形的对应角相等，对应边成比例；两个条件缺一不可。相似比有顺序，全等是相似比为 1 的特殊相似。'
  if (tab.value === 'parallel') return '两条直线被一组平行线所截，对应线段成比例。三角形中平行于一边的直线截两边，可用“上比下 = 上比下”或“上比全 = 上比全”。'
  if (tab.value === 'judge') return '相似三角形的判定方法有 AA、SAS、SSS，直角三角形还有 HL；平行于三角形一边的直线与其他两边相交，所构成的三角形与原三角形相似。'
  if (tab.value === 'property') return '相似三角形的对应高、对应中线、对应角平分线的比都等于相似比，周长比等于相似比，面积比等于相似比的平方。'
  if (tab.value === 'apply') return '同一时刻、同一地点太阳光可看作平行光，物高与影长成比例。还可以利用标杆、镜面反射或 X 字型构造相似三角形测量高度和宽度。'
  return '位似图形一定相似，相似图形不一定是位似图形；位似图形的对应顶点连线交于位似中心，对应边平行或共线。以原点为位似中心时，坐标乘以 k 或 −k。'
})

watch(tab, () => {
  stop()
  t.value = 0
})
function resetAll() {
  resetLoop()
  scale.value = 1.5
  ratio.value = 2
  angle.value = 55
  kProp.value = 2
  personH.value = 1.6
  kHom.value = 2
  side.value = 1
}
</script>

<template>
  <div class="player jm6-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">调节参数观察相似关系 · 支持播放/暂停与倍速</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg v-if="tab === 'concept'" class="lab-svg" viewBox="0 0 640 340" role="img" aria-label="相似多边形动态演示">
      <rect x="8" y="8" width="624" height="324" rx="14" class="lab-panel" />
      <polygon :points="pts(quadSvg)" class="lab-shape-blue" />
      <polygon :points="pts(scaledQuadSvg)" class="lab-shape-amber" />
      <text x="140" y="48" font-size="12" fill="var(--j6-blue)">原图形</text>
      <text x="420" y="48" font-size="12" fill="var(--j6-amber)">相似图形（放大 {{ fmtNum(effScale, 2) }} 倍）</text>
      <text x="320" y="315" text-anchor="middle" font-size="12" class="lab-faint">对应角相等，对应边成比例，两个条件缺一不可</text>
    </svg>

    <svg v-else-if="tab === 'parallel'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="平行线分线段成比例动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <polygon :points="`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`" class="lab-shape-blue" />
      <line :x1="pD.x" :y1="pD.y" :x2="pE.x" :y2="pE.y" stroke="var(--j6-amber)" stroke-width="3" />
      <text :x="pA.x + 8" :y="pA.y + 4" font-size="12" class="lab-faint">A</text>
      <text :x="pB.x - 18" :y="pB.y + 4" font-size="12" class="lab-faint">B</text>
      <text :x="pC.x + 8" :y="pC.y + 4" font-size="12" class="lab-faint">C</text>
      <text :x="pD.x - 18" :y="pD.y + 4" font-size="12" fill="var(--j6-blue)">D</text>
      <text :x="pE.x + 8" :y="pE.y + 4" font-size="12" fill="var(--j6-blue)">E</text>
      <text x="470" y="80" font-size="12" fill="var(--j6-amber)">AD : DB = 1 : {{ fmtNum(effRatio, 1) }}</text>
      <text x="470" y="108" font-size="12" fill="var(--j6-amber)">AE : EC = 1 : {{ fmtNum(effRatio, 1) }}</text>
      <text x="470" y="136" font-size="12" class="lab-faint">DE ∥ BC ⇒ △ADE ∽ △ABC</text>
    </svg>

    <svg v-else-if="tab === 'judge'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="相似三角形判定动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <polygon :points="`${jA.x},${jA.y} ${jB.x},${jB.y} ${jC.x},${jC.y}`" class="lab-shape-blue" />
      <polygon :points="`${jA.x},${jA.y} ${jD.x},${jD.y} ${jE.x},${jE.y}`" class="lab-shape-amber" />
      <text :x="jA.x + 10" :y="jA.y + 18" font-size="12" class="lab-faint">A</text>
      <text :x="jB.x - 18" :y="jB.y + 4" font-size="12" class="lab-faint">B</text>
      <text :x="jC.x + 8" :y="jC.y + 4" font-size="12" class="lab-faint">C</text>
      <text :x="jD.x - 20" :y="jD.y + 4" font-size="12" fill="var(--j6-blue)">D</text>
      <text :x="jE.x + 8" :y="jE.y + 4" font-size="12" fill="var(--j6-blue)">E</text>
      <text x="486" y="72" font-size="13" fill="var(--j6-amber)">∠A = {{ fmtNum(effAngle, 0) }}°</text>
      <text x="486" y="104" font-size="12" class="lab-faint">∠ADE = ∠ABC</text>
      <text x="486" y="130" font-size="12" class="lab-faint">∠AED = ∠ACB</text>
      <text x="486" y="164" font-size="12" fill="var(--j6-green)">△ADE ∽ △ABC（AA）</text>
      <text x="320" y="305" text-anchor="middle" font-size="12" class="lab-faint">A 字型：平行线截得的三角形与原三角形相似</text>
    </svg>

    <svg v-else-if="tab === 'property'" class="lab-svg" viewBox="0 0 640 340" role="img" aria-label="相似三角形性质动态演示">
      <rect x="8" y="8" width="624" height="324" rx="14" class="lab-panel" />
      <polygon :points="`${propTriangles.t1.a.x},${propTriangles.t1.a.y} ${propTriangles.t1.b.x},${propTriangles.t1.b.y} ${propTriangles.t1.c.x},${propTriangles.t1.c.y}`" class="lab-shape-blue" />
      <polygon :points="`${propTriangles.t2.a.x},${propTriangles.t2.a.y} ${propTriangles.t2.b.x},${propTriangles.t2.b.y} ${propTriangles.t2.c.x},${propTriangles.t2.c.y}`" class="lab-shape-amber" />
      <line :x1="propTriangles.t1.a.x" :y1="propTriangles.t1.a.y" :x2="propTriangles.t1.a.x" :y2="290" class="lab-guide" stroke-dasharray="4 4" />
      <line :x1="propTriangles.t2.a.x" :y1="propTriangles.t2.a.y" :x2="propTriangles.t2.a.x" :y2="290" class="lab-guide" stroke-dasharray="4 4" />
      <text x="100" y="44" text-anchor="middle" font-size="12" fill="var(--j6-blue)">原三角形</text>
      <text x="390" y="44" text-anchor="middle" font-size="12" fill="var(--j6-amber)">相似三角形（相似比 {{ fmtNum(effKProp, 2) }}）</text>
      <text x="320" y="322" text-anchor="middle" font-size="12" class="lab-faint">对应高之比 = 相似比 = {{ fmtNum(effKProp, 2) }}；面积比 = 相似比² = {{ fmtNum(effKProp * effKProp, 2) }}</text>
    </svg>

    <svg v-else-if="tab === 'apply'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="相似三角形测高动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <line x1="40" y1="262" x2="600" y2="262" class="lab-axis" />
      <line x1="520" y1="262" x2="520" y2="70" stroke="var(--j6-amber)" stroke-width="4" />
      <polygon points="520,70 500,106 540,106" class="lab-shape-amber" />
      <line x1="150" y1="262" x2="150" :y2="262 - effPerson * 42" stroke="var(--j6-blue)" stroke-width="4" />
      <line x1="150" y1="262" x2="230" y2="262" stroke="var(--j6-purple)" stroke-width="3" />
      <line x1="520" y1="262" x2="560" y2="262" stroke="var(--j6-purple)" stroke-width="3" />
      <line x1="150" :y1="262 - effPerson * 42" x2="560" y2="262" class="lab-guide" stroke-dasharray="5 5" />
      <line x1="520" y1="70" x2="600" y2="262" class="lab-guide" stroke-dasharray="3 5" />
      <text x="150" y="286" text-anchor="middle" font-size="12" fill="var(--j6-blue)">身高 {{ fmtNum(effPerson, 1) }} m</text>
      <text x="190" y="286" text-anchor="middle" font-size="12" fill="var(--j6-purple)">影长 2 m</text>
      <text x="540" y="286" text-anchor="middle" font-size="12" fill="var(--j6-purple)">树影 8 m</text>
      <text x="560" y="64" font-size="12" fill="var(--j6-amber)">树高 {{ fmtNum(treeH, 2) }} m</text>
      <text x="120" y="56" font-size="12" class="lab-faint">太阳光线（平行光）</text>
      <line x1="66" y1="74" x2="132" y2="42" class="lab-guide" />
      <line x1="86" y1="82" x2="152" y2="50" class="lab-guide" />
      <text x="320" y="310" text-anchor="middle" font-size="12" class="lab-faint">同一时刻物高与影长成比例：身高 : 影长 = 树高 : 树影</text>
    </svg>

    <svg v-else class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="位似变换动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <g v-for="g in [-2, -1, 1, 2, 3, 4, 5, 6]" :key="'gx' + g">
        <line :x1="ox + g * unit" y1="26" :x2="ox + g * unit" y2="294" class="lab-grid" />
        <text :x="ox + g * unit" y="308" text-anchor="middle" font-size="10" class="lab-faint">{{ g }}</text>
      </g>
      <g v-for="g in [-2, -1, 1, 2, 3, 4, 5, 6]" :key="'gy' + g">
        <line x1="30" :y1="oy - g * unit" x2="610" :y2="oy - g * unit" class="lab-grid" />
        <text x="22" :y="oy - g * unit + 3" text-anchor="end" font-size="10" class="lab-faint">{{ g }}</text>
      </g>
      <line x1="30" :y1="oy" x2="610" :y2="oy" class="lab-axis" />
      <line :x1="ox" y1="26" :x2="ox" y2="294" class="lab-axis" />
      <text x="600" :y="oy - 8" font-size="11" class="lab-faint">x</text>
      <text :x="ox + 8" y="40" font-size="11" class="lab-faint">y</text>
      <polygon :points="pts(homoSvg)" class="lab-shape-blue" />
      <polygon :points="pts(homoScaledSvg)" class="lab-shape-amber" />
      <line :x1="ox" :y1="oy" :x2="homoSvg[0].x" :y2="homoSvg[0].y" class="lab-guide" stroke-dasharray="4 4" />
      <line :x1="ox" :y1="oy" :x2="homoScaledSvg[0].x" :y2="homoScaledSvg[0].y" class="lab-guide" stroke="var(--j6-amber)" stroke-dasharray="5 4" />
      <circle :cx="ox" :cy="oy" r="4" class="lab-point-green" />
      <text :x="ox + 8" :y="oy + 16" font-size="11" fill="var(--j6-green)">O</text>
      <text :x="homoSvg[0].x + 8" :y="homoSvg[0].y - 8" font-size="11" fill="var(--j6-blue)">A(1, 2)</text>
      <text :x="homoScaledSvg[0].x + 8" :y="homoScaledSvg[0].y - 8" font-size="11" fill="var(--j6-amber)">A′({{ fmtNum(effSignedK, 2) }}, {{ fmtNum(effSignedK * 2, 2) }})</text>
      <text x="100" y="44" font-size="12" fill="var(--j6-amber)">位似比 k = {{ fmtNum(effKHom, 2) }}（{{ side > 0 ? '同侧' : '异侧' }}）</text>
    </svg>

    <div class="sliders">
      <label v-if="tab === 'concept'"><span>相似比 k = {{ fmtNum(effScale, 2) }}</span><input v-model.number="scale" type="range" min="1" max="3" step="0.25" /></label>
      <label v-if="tab === 'parallel'"><span>AD : DB = 1 : {{ fmtNum(effRatio, 1) }}</span><input v-model.number="ratio" type="range" min="1" max="4" step="1" /></label>
      <label v-if="tab === 'judge'"><span>顶角 ∠A = {{ fmtNum(effAngle, 0) }}°</span><input v-model.number="angle" type="range" min="35" max="70" step="5" /></label>
      <label v-if="tab === 'property'"><span>相似比 k = {{ fmtNum(effKProp, 2) }}</span><input v-model.number="kProp" type="range" min="1" max="3" step="0.5" /></label>
      <label v-if="tab === 'apply'"><span>身高 h = {{ fmtNum(effPerson, 1) }} m</span><input v-model.number="personH" type="range" min="1" max="2" step="0.2" /></label>
      <template v-if="tab === 'homothetic'">
        <label><span>位似比 k = {{ fmtNum(effKHom, 2) }}</span><input v-model.number="kHom" type="range" min="0.5" max="3" step="0.5" /></label>
        <div class="picks">
          <button type="button" :class="{ on: side === 1 }" @click="side = 1">同侧</button>
          <button type="button" :class="{ on: side === -1 }" @click="side = -1">异侧</button>
        </div>
      </template>
    </div>
    <div class="readout">
      <span v-if="tab === 'concept'">对应角相等 · 对应边成比例 · 相似比有顺序</span>
      <span v-if="tab === 'parallel'">AD/AB = 1/{{ fmtNum(1 + effRatio, 1) }} · DE ∥ BC</span>
      <span v-if="tab === 'judge'">两角分别相等 ⇒ 相似（AA）</span>
      <span v-if="tab === 'property'">k = {{ fmtNum(effKProp, 2) }} · k² = {{ fmtNum(effKProp * effKProp, 2) }}</span>
      <span v-if="tab === 'apply'">树高 ≈ {{ fmtNum(treeH, 2) }} m</span>
      <span v-if="tab === 'homothetic'">A(1, 2) → A′({{ fmtNum(effSignedK, 2) }}, {{ fmtNum(effSignedK * 2, 2) }})</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
