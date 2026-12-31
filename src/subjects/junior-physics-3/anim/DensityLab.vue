<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'mass' | 'density' | 'measure-density' | 'density-life' | 'density-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'mass')
const headTitle = computed(() => props.title || '质量与密度实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6200, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 质量：托盘天平读数 */
const weightSet = ref<number[]>([100, 50, 20])
const rider = ref(2.4)
const weightOptions = [100, 50, 20, 10, 5]
function toggleWeight(w: number) {
  const i = weightSet.value.indexOf(w)
  if (i >= 0) weightSet.value.splice(i, 1)
  else weightSet.value.push(w)
}
const weightSum = computed(() => weightSet.value.reduce((a, b) => a + b, 0))
const balanceRead = computed(() => weightSum.value + rider.value)

/* 密度计算 */
const massG = ref(270)
const volCm3 = ref(100)
const rhoG = computed(() => massG.value / volCm3.value)
const materials = [
  { name: '铝', rho: 2.7 },
  { name: '铁', rho: 7.9 },
  { name: '铜', rho: 8.9 },
  { name: '水', rho: 1.0 },
  { name: '冰', rho: 0.9 }
]
const nearest = computed(() => materials.reduce((a, b) => (Math.abs(b.rho - rhoG.value) < Math.abs(a.rho - rhoG.value) ? b : a)))
const cubeSize = computed(() => 42 + Math.cbrt(volCm3.value) * 5)

/* 测量密度 */
const m1 = ref(180)
const m2 = ref(120)
const safeM2 = computed(() => Math.min(m2.value, m1.value - 10))
const cylV = ref(60)
const liquidRho = computed(() => (m1.value - safeM2.value) / cylV.value)
const method = ref<'remaining' | 'empty'>('remaining')
const volumeError = computed(() => (method.value === 'empty' ? Math.max(5, cylV.value - 5) : cylV.value))
const rhoMeasured = computed(() => (m1.value - safeM2.value) / volumeError.value)

/* 密度与生活 */
const lifeMat = ref<'ice' | 'aluminum' | 'iron' | 'wood'>('ice')
const lifeDensity = computed(() => ({ ice: 0.9, aluminum: 2.7, iron: 7.9, wood: 0.6 }[lifeMat.value]))
const lifeName = computed(() => ({ ice: '冰', aluminum: '铝', iron: '铁', wood: '木块（松木）' }[lifeMat.value]))
const floats = computed(() => lifeDensity.value < 1.0)
const submerge = computed(() => Math.min(96, (lifeDensity.value / 1.0) * 100))

/* m-V 图像 */
const graphMat = ref<'aluminum' | 'iron' | 'water' | 'ice'>('aluminum')
const graphRho = computed(() => ({ aluminum: 2.7, iron: 7.9, water: 1.0, ice: 0.9 }[graphMat.value]))
const graphName = computed(() => ({ aluminum: '铝', iron: '铁', water: '水', ice: '冰' }[graphMat.value]))
const graphV = ref(60)
const graphVShown = computed(() => (playing.value ? 100 * t.value : graphV.value))
const graphM = computed(() => graphRho.value * graphVShown.value)
const gx = (v: number) => 90 + (v / 100) * 480
const gy = (m: number) => 190 - (m / 800) * 150
const graphLine = computed(() => `${gx(0)},${gy(0)} ${gx(100)},${gy(graphRho.value * 100)}`)
const matList = [
  { value: 'aluminum' as const, label: '铝' },
  { value: 'iron' as const, label: '铁' },
  { value: 'water' as const, label: '水' },
  { value: 'ice' as const, label: '冰' }
]

const readout = computed(() => {
  switch (mode.value) {
    case 'mass':
      return `砝码总质量 ${weightSum.value} g + 游码 ${round(rider.value, 1)} g = ${round(balanceRead.value, 1)} g；天平读数 = 砝码质量 + 游码示数`
    case 'density':
      return `ρ = m/V = ${massG.value} g ÷ ${volCm3.value} cm³ = ${round(rhoG.value, 2)} g/cm³ = ${round(rhoG.value * 1000, 0)} kg/m³，最接近${nearest.value.name}`
    case 'measure-density':
      return method.value === 'remaining'
        ? `剩余法：ρ = (m₁ − m₂)/V = (${m1.value} − ${safeM2.value}) g ÷ ${cylV.value} cm³ = ${round(liquidRho.value, 2)} g/cm³`
        : `误差操作：先测空烧杯再倒入量筒，烧杯残留使 V 偏小、ρ 偏大：测得约 ${round(rhoMeasured.value, 2)} g/cm³（真实 ${round(liquidRho.value, 2)} g/cm³）`
    case 'density-life':
      return `${lifeName.value}密度 ${lifeDensity.value} g/cm³，${floats.value ? '密度小于水，漂浮在水面（浸入体积约占总体积 ' + round(submerge.value, 0) + '%）' : '密度大于水，放入水中下沉'}`
    default:
      return `m-V 图像：${graphName.value}的图线是过原点的倾斜直线，ρ = ${graphRho.value} g/cm³；V = ${round(graphVShown.value, 1)} cm³ 时 m = ${round(graphM.value, 1)} g`
  }
})
</script>

<template>
  <div class="player p8-lab density-lab">
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察质量与密度规律</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'mass'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="托盘天平读数">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="100" y1="188" x2="540" y2="188" class="lab-axis" stroke-width="4" />
        <rect x="292" y="152" width="56" height="34" rx="6" class="lab-panel-fill" stroke-width="2" />
        <line x1="320" y1="152" x2="180" y2="112" class="lab-muted" stroke-width="2" />
        <line x1="320" y1="152" x2="460" y2="112" class="lab-muted" stroke-width="2" />
        <line x1="110" y1="108" x2="250" y2="108" class="lab-blue-stroke" stroke-width="4" />
        <line x1="390" y1="108" x2="530" y2="108" class="lab-blue-stroke" stroke-width="4" />
        <line x1="320" y1="152" x2="320" y2="86" class="lab-amber-stroke" stroke-width="3" />
        <rect x="290" y="80" width="60" height="12" rx="6" class="lab-amber-fill" />
        <text x="180" y="88" text-anchor="middle" font-size="12" class="lab-blue">物体（左盘）</text>
        <text x="460" y="88" text-anchor="middle" font-size="12" class="lab-amber">砝码（右盘）</text>
        <g>
          <text x="170" y="154" text-anchor="middle" font-size="12" class="lab-amber">砝码：{{ weightSet.join(' + ') || '无' }} = {{ weightSum }} g</text>
          <text x="320" y="216" text-anchor="middle" font-size="13" class="lab-green">读数 = {{ weightSum }} g + {{ round(rider, 1) }} g = {{ round(balanceRead, 1) }} g</text>
        </g>
        <text x="520" y="154" text-anchor="middle" font-size="12" class="lab-muted">游码 {{ round(rider, 1) }} g</text>
        <text x="320" y="40" text-anchor="middle" font-size="12" class="lab-text">左物右码，镊子夹取砝码，游码读数以左侧为准</text>
      </svg>
    </div>

    <div v-else-if="mode === 'density'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="密度计算">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="210" :y="196 - cubeSize" :width="cubeSize" :height="cubeSize" rx="8" class="lab-blue-fill" opacity="0.78" />
        <text x="210" y="214" text-anchor="middle" font-size="12" class="lab-blue">物体</text>
        <text x="470" y="68" text-anchor="middle" font-size="15" class="lab-amber">ρ = {{ round(rhoG, 2) }} g/cm³</text>
        <text x="470" y="98" text-anchor="middle" font-size="13" class="lab-text">= {{ round(rhoG * 1000, 0) }} kg/m³</text>
        <text x="470" y="130" text-anchor="middle" font-size="12" class="lab-green">最接近材料：{{ nearest.name }}</text>
        <text x="470" y="160" text-anchor="middle" font-size="12" class="lab-muted">1 g/cm³ = 1.0×10³ kg/m³</text>
        <text x="320" y="40" text-anchor="middle" font-size="12" class="lab-muted">密度是物质的一种特性，同种物质（状态不变）密度与质量、体积无关</text>
      </svg>
    </div>

    <div v-else-if="mode === 'measure-density'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="测量液体密度">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M150,66 L250,66 L236,190 L164,190 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="170" y="112" width="62" height="72" rx="4" class="lab-blue-fill" opacity="0.35" />
        <text x="200" y="212" text-anchor="middle" font-size="12" class="lab-blue">烧杯 + 液体</text>
        <text x="200" y="48" text-anchor="middle" font-size="12" class="lab-amber">m₁ = {{ m1 }} g</text>
        <path d="M390,52 L450,52 L450,194 L390,194 Z" fill="none" class="lab-amber-stroke" stroke-width="3" />
        <rect x="395" :y="194 - (cylV / 150) * 110" width="50" :height="(cylV / 150) * 110" rx="3" class="lab-amber-fill" opacity="0.45" />
        <text x="420" y="214" text-anchor="middle" font-size="12" class="lab-amber">量筒 V = {{ cylV }} mL</text>
        <text x="540" y="110" text-anchor="middle" font-size="12" class="lab-text">倒入量筒后</text>
        <text x="540" y="136" text-anchor="middle" font-size="12" class="lab-green">剩余 m₂ = {{ safeM2 }} g</text>
        <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">剩余法：先测总质量 → 倒部分入量筒读体积 → 测剩余总质量</text>
      </svg>
    </div>

    <div v-else-if="mode === 'density-life'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="密度与社会生活">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="180" y="64" width="280" height="144" rx="10" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="184" y="118" width="272" height="86" rx="6" class="lab-blue-fill" opacity="0.25" />
        <rect v-if="floats" x="284" :y="118 - (submerge / 100) * 64" width="72" :height="(submerge / 100) * 64" rx="6" class="lab-amber-fill" />
        <rect v-else x="284" y="176" width="72" height="54" rx="6" class="lab-amber-fill" />
        <text x="320" y="52" text-anchor="middle" font-size="13" class="lab-amber">{{ lifeName }}（ρ = {{ lifeDensity }} g/cm³）</text>
        <text x="520" y="98" text-anchor="middle" font-size="12" :class="floats ? 'lab-green' : 'lab-red'">{{ floats ? '漂浮' : '下沉' }}</text>
        <text x="320" y="226" text-anchor="middle" font-size="12" class="lab-text">水结冰：质量不变，体积变大，密度变小（冬天水管冻裂）</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="m-V图像">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="90" y1="190" x2="580" y2="190" class="lab-axis" stroke-width="2" />
        <line x1="90" y1="190" x2="90" y2="34" class="lab-axis" stroke-width="2" />
        <text x="560" y="214" font-size="12" class="lab-muted">V/cm³</text>
        <text x="58" y="40" font-size="12" class="lab-muted">m/g</text>
        <text x="560" y="208" font-size="10" class="lab-muted">100</text>
        <text x="58" y="44" font-size="10" class="lab-muted">800</text>
        <text x="58" y="124" font-size="10" class="lab-muted">400</text>
        <line x1="90" y1="190" x2="570" y2="190" class="lab-axis" stroke-width="1" />
        <polyline :points="graphLine" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <line :x1="gx(graphVShown)" y1="190" :x2="gx(graphVShown)" :y2="gy(graphM)" class="lab-amber-stroke" stroke-dasharray="4 4" />
        <line x1="90" :y1="gy(graphM)" :x2="gx(graphVShown)" :y2="gy(graphM)" class="lab-amber-stroke" stroke-dasharray="4 4" />
        <circle :cx="gx(graphVShown)" :cy="gy(graphM)" r="7" class="lab-amber-fill" />
        <text x="450" y="56" font-size="13" class="lab-amber">{{ graphName }}：ρ = {{ graphRho }} g/cm³</text>
        <text x="320" y="226" text-anchor="middle" font-size="12" class="lab-text">同种物质 m 与 V 成正比，图线斜率表示密度；越陡密度越大</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'mass'" class="sliders">
      <label>游码示数（g）<input v-model.number="rider" type="range" min="0" max="5" step="0.1" /></label>
      <div class="picks">
        <button v-for="w in weightOptions" :key="w" type="button" :class="{ on: weightSet.includes(w) }" @click="toggleWeight(w)">{{ w }} g</button>
      </div>
    </div>
    <div v-else-if="mode === 'density'" class="sliders">
      <label>质量 m（g）<input v-model.number="massG" type="range" min="10" max="540" step="10" /></label>
      <label>体积 V（cm³）<input v-model.number="volCm3" type="range" min="10" max="200" step="5" /></label>
    </div>
    <div v-else-if="mode === 'measure-density'" class="sliders">
      <label>烧杯+液体总质量 m₁（g）<input v-model.number="m1" type="range" min="100" max="300" step="5" /></label>
      <label>剩余总质量 m₂（g）<input v-model.number="m2" type="range" min="30" max="280" step="5" /></label>
      <label>量筒中液体体积 V（mL）<input v-model.number="cylV" type="range" min="20" max="150" step="5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: method === 'remaining' }" @click="method = 'remaining'">剩余法（准确）</button>
        <button type="button" :class="{ on: method === 'empty' }" @click="method = 'empty'">先测空烧杯（有误差）</button>
      </div>
    </div>
    <div v-else-if="mode === 'density-life'" class="picks">
      <button type="button" :class="{ on: lifeMat === 'ice' }" @click="lifeMat = 'ice'">冰 0.9</button>
      <button type="button" :class="{ on: lifeMat === 'wood' }" @click="lifeMat = 'wood'">松木 0.6</button>
      <button type="button" :class="{ on: lifeMat === 'aluminum' }" @click="lifeMat = 'aluminum'">铝 2.7</button>
      <button type="button" :class="{ on: lifeMat === 'iron' }" @click="lifeMat = 'iron'">铁 7.9</button>
    </div>
    <div v-else class="sliders">
      <label>体积 V（cm³）<input v-model.number="graphV" type="range" min="0" max="100" step="1" /></label>
      <div class="picks">
        <button v-for="m in matList" :key="m.value" type="button" :class="{ on: graphMat === m.value }" @click="graphMat = m.value">{{ m.label }}</button>
      </div>
    </div>
  </div>
</template>
