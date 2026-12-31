<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'buoyancy' | 'archimedes' | 'float-sink' | 'buoyancy-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'buoyancy')
const headTitle = computed(() => props.title || '浮力实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6000, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 称重法 */
const weightG = ref(6)
const volCm3 = ref(300)
const buoyF = computed(() => 1000 * 10 * volCm3.value * 1e-6)
const scaleRead = computed(() => Math.max(0, weightG.value - buoyF.value))
const hanging = computed(() => buoyF.value < weightG.value)
const immersed = computed(() => (playing.value ? 350 + 250 * pingPong(t.value) : volCm3.value))

/* 阿基米德原理 */
const liq = ref<'water' | 'salt' | 'alcohol'>('water')
const liqRho = computed(() => (liq.value === 'water' ? 1000 : liq.value === 'salt' ? 1100 : 800))
const vDisp = ref(300)
const fullOverflow = ref(true)
const archF = computed(() => liqRho.value * 10 * vDisp.value * 1e-6)
const bucketG = computed(() => (fullOverflow.value ? archF.value : archF.value * 0.72))
const archState = computed(() => !fullOverflow.value && archF.value > 0.01 ? '溢水杯未装满：先填满溢水口，收集到的水偏少，测得 G排 偏小' : '溢水杯装满：G排 = G总 − G桶 = ρ液gV排')

/* 浮沉条件 */
const mat = ref<'wood' | 'ice' | 'water' | 'aluminum' | 'iron'>('wood')
const liq2 = ref<'water' | 'salt' | 'alcohol'>('water')
const matRho = computed(() => ({ wood: 0.6, ice: 0.9, water: 1.0, aluminum: 2.7, iron: 7.9 }[mat.value]))
const matName = computed(() => ({ wood: '木块', ice: '冰块', water: '水（悬浮模型）', aluminum: '铝块', iron: '铁块' }[mat.value]))
const liq2Rho = computed(() => ({ water: 1.0, salt: 1.1, alcohol: 0.8 }[liq2.value]))
const state = computed(() => {
  if (matRho.value < liq2Rho.value) return '漂浮'
  if (Math.abs(matRho.value - liq2Rho.value) < 0.01) return '悬浮'
  return '下沉'
})
const submerge = computed(() => {
  if (state.value === '漂浮') return matRho.value / liq2Rho.value
  if (state.value === '悬浮') return 1
  return 1
})
const blockY = computed(() => (state.value === '漂浮' ? 130 - submerge.value * 40 : state.value === '悬浮' ? 122 : 168))
const matOptions = [
  { value: 'wood' as const, label: '木块 0.6' },
  { value: 'ice' as const, label: '冰块 0.9' },
  { value: 'water' as const, label: '水 1.0' },
  { value: 'aluminum' as const, label: '铝 2.7' },
  { value: 'iron' as const, label: '铁 7.9' }
]

/* 综合应用 */
const app = ref<'ship' | 'hydrometer'>('ship')
const cargoT = ref(2000)
const shipWater = ref<'river' | 'sea'>('river')
const shipRho = computed(() => (shipWater.value === 'river' ? 1000 : 1030))
const totalMassKg = computed(() => (5000 + cargoT.value) * 1000)
const shipF = computed(() => totalMassKg.value * 10)
const shipV = computed(() => totalMassKg.value / shipRho.value)
const hydroRho = ref(1.0)
const hydroY = computed(() => 52 + (1.2 - hydroRho.value) * 80)

const readout = computed(() => {
  switch (mode.value) {
    case 'buoyancy':
      return `G = ${weightG.value} N，V排 = ${round(immersed.value, 0)} cm³：F浮 = ρ水gV排 = ${round(1000 * 10 * immersed.value * 1e-6, 2)} N，${buoyF.value >= weightG.value ? 'F浮 ≥ G，物体上浮，弹簧测力计示数不能为零以下' : `弹簧测力计示数 F示 = G − F浮 = ${round(scaleRead.value, 2)} N`}`
    case 'archimedes':
      return `ρ液 = ${liqRho.value} kg/m³，V排 = ${vDisp.value} cm³：F浮 = ρ液gV排 = ${round(archF.value, 2)} N，G排 = ${round(bucketG.value, 2)} N；${archState.value}`
    case 'float-sink':
      return `${matName.value} ρ物 = ${matRho.value} g/cm³，液体 ρ液 = ${liq2Rho.value} g/cm³：${state.value}；${state.value === '漂浮' ? `F浮 = G，V排/V物 = ρ物/ρ液 = ${round(submerge.value * 100, 0)}%` : state.value === '悬浮' ? 'F浮 = G，V排 = V物，ρ物 = ρ液' : 'F浮 < G，物体下沉，沉底后还受支持力'}`
    default:
      return app.value === 'ship'
        ? `轮船总质量 ${round(totalMassKg.value / 1000, 0)} t：漂浮 F浮 = G = ${round(shipF.value / 1e6, 2)}×10⁶ N，V排 = ${round(shipV.value, 1)} m³；从河里到海里浮力不变，海水密度大，V排变小，船身上浮一些`
        : `密度计漂浮：F浮 = G 不变；液体密度 ρ液 = ${hydroRho.value.toFixed(2)} g/cm³ 越大，V排 越小，密度计越上浮；刻度上小下大、不均匀`
  }
})
</script>

<template>
  <div class="player p8b-lab buoyancy-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bb-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bb-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bb-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bb-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察浮力变化</span>
    </div>
    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'buoyancy'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="称重法测浮力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="150" y="28" width="14" height="64" rx="6" class="lab-panel-fill" stroke-width="2" />
        <rect x="162" y="48" width="44" height="24" rx="6" class="lab-amber-fill" opacity="0.85" />
        <text x="184" y="64" text-anchor="middle" font-size="11" fill="#0b1220">{{ round(hanging ? scaleRead : 0, 2) }} N</text>
        <line x1="157" y1="70" x2="157" y2="108" class="lab-muted" stroke-width="2" />
        <rect x="126" y="108" width="62" height="40" rx="7" class="lab-blue-fill" opacity="0.85" />
        <text x="157" y="133" text-anchor="middle" font-size="11" fill="#0b1220">物块</text>
        <rect x="90" y="104" width="180" height="102" rx="6" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="94" y="130" width="172" height="72" rx="4" class="lab-blue-fill" opacity="0.3" />
        <line x1="157" y1="108" x2="157" y2="172" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bb-amber)" />
        <line x1="157" y1="150" x2="157" y2="70" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bb-green)" />
        <text x="410" y="72" font-size="13" class="lab-text">G = {{ weightG }} N</text>
        <text x="410" y="104" font-size="13" class="lab-green">F浮 = {{ round(1000 * 10 * immersed * 1e-6, 2) }} N</text>
        <text x="410" y="136" font-size="13" class="lab-amber">F示 = G − F浮</text>
        <text x="410" y="168" font-size="12" class="lab-muted">称重法：F浮 = G − F示</text>
        <text x="320" y="224" text-anchor="middle" font-size="12" class="lab-text">物体浸在液体中受到竖直向上的浮力，施力物体是液体</text>
      </svg>
    </div>

    <div v-else-if="mode === 'archimedes'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="阿基米德原理溢水杯实验">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M120,72 L330,72 L330,170 Q330,180 320,180 L130,180 Q120,180 120,170 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="124" y="88" width="202" height="88" rx="4" class="lab-blue-fill" opacity="0.3" />
        <path d="M330,88 L372,88" class="lab-blue-stroke" stroke-width="5" />
        <rect x="380" y="114" width="92" height="66" rx="6" fill="none" class="lab-amber-stroke" stroke-width="3" />
        <rect x="384" y="146" width="84" height="30" rx="4" class="lab-amber-fill" opacity="0.5" />
        <text x="426" y="206" text-anchor="middle" font-size="12" class="lab-amber">小桶：G排 = {{ round(bucketG, 2) }} N</text>
        <rect x="200" y="82" width="64" height="44" rx="8" class="lab-purple-fill" opacity="0.8" />
        <text x="232" y="108" text-anchor="middle" font-size="11" fill="#0b1220">物块</text>
        <text x="140" y="56" font-size="12" class="lab-blue">溢水杯</text>
        <text x="500" y="78" font-size="13" class="lab-green">F浮 = {{ round(archF, 2) }} N</text>
        <text x="500" y="108" font-size="13" class="lab-amber">G排 = {{ round(bucketG, 2) }} N</text>
        <text x="500" y="140" font-size="12" :class="fullOverflow ? 'lab-green' : 'lab-red'">{{ fullOverflow ? '溢水杯装满 → G排 = F浮' : '未装满 → G排 偏小' }}</text>
        <text x="320" y="226" text-anchor="middle" font-size="12" class="lab-text">阿基米德原理：F浮 = G排 = ρ液gV排（适用于液体和气体）</text>
      </svg>
    </div>

    <div v-else-if="mode === 'float-sink'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="物体的浮沉条件">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="170" y="58" width="240" height="144" rx="8" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="174" y="94" width="232" height="104" rx="5" class="lab-blue-fill" opacity="0.28" />
        <rect x="238" :y="blockY" width="104" height="48" rx="8" class="lab-amber-fill" opacity="0.8" />
        <text x="290" :y="blockY + 29" text-anchor="middle" font-size="12" fill="#0b1220">{{ matName }}</text>
        <line x1="290" :y1="blockY + 24" x2="290" :y2="blockY + 64" class="lab-red-stroke" stroke-width="3" marker-end="url(#p8bb-red)" />
        <line x1="290" :y1="blockY + 24" x2="290" :y2="blockY - 14" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bb-green)" />
        <text x="460" y="86" font-size="13" class="lab-text">ρ物 = {{ matRho }} g/cm³</text>
        <text x="460" y="116" font-size="13" class="lab-blue">ρ液 = {{ liq2Rho }} g/cm³</text>
        <text x="460" y="152" font-size="16" :class="state === '下沉' ? 'lab-red' : 'lab-green'">{{ state }}</text>
        <text x="460" y="184" font-size="12" class="lab-muted">{{ state === '漂浮' ? 'F浮 = G，V排 < V物' : state === '悬浮' ? 'F浮 = G，V排 = V物' : 'F浮 < G，沉底受支持力' }}</text>
        <text x="320" y="224" text-anchor="middle" font-size="12" class="lab-text">浸没时比较 F浮 与 G（或 ρ物 与 ρ液）判断上浮、悬浮、下沉</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="浮力应用">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <template v-if="app === 'ship'">
          <line x1="40" y1="118" x2="600" y2="118" class="lab-blue-stroke" stroke-width="2" />
          <path d="M200,118 L500,118 L460,164 L240,164 Z" class="lab-purple-fill" opacity="0.75" />
          <rect x="280" y="78" width="140" height="40" rx="6" class="lab-amber-fill" opacity="0.8" />
          <text x="350" y="104" text-anchor="middle" font-size="12" fill="#0b1220">货物 {{ cargoT }} t</text>
          <text x="350" y="58" text-anchor="middle" font-size="13" class="lab-text">轮船：漂浮 F浮 = G</text>
          <text x="320" y="208" text-anchor="middle" font-size="12" class="lab-green">V排 = {{ round(shipV, 1) }} m³（{{ shipWater === 'river' ? '河水 ρ=1000 kg/m³' : '海水 ρ=1030 kg/m³' }}）</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">河 → 海：浮力不变，V排变小，船身上浮一些</text>
        </template>
        <template v-else>
          <rect x="180" y="44" width="210" height="132" rx="8" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="184" y="76" width="202" height="96" rx="5" class="lab-blue-fill" opacity="0.28" />
          <rect x="276" :y="hydroY" width="26" height="88" rx="10" class="lab-amber-fill" opacity="0.85" />
          <text x="289" :y="hydroY + 28" text-anchor="middle" font-size="10" fill="#0b1220">密度计</text>
          <text x="460" y="90" font-size="13" class="lab-text">ρ液 = {{ hydroRho.toFixed(2) }} g/cm³</text>
          <text x="460" y="122" font-size="13" class="lab-green">F浮 = G（不变）</text>
          <text x="460" y="154" font-size="12" class="lab-amber">ρ液越大，V排越小，越上浮</text>
          <text x="320" y="218" text-anchor="middle" font-size="12" class="lab-text">密度计刻度：上小下大、不均匀</text>
        </template>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'buoyancy'" class="sliders">
      <label>物重 G（N）<input v-model.number="weightG" type="range" min="1" max="10" step="0.5" /></label>
      <label>排开水的体积 V排（cm³）<input v-model.number="volCm3" type="range" min="50" max="900" step="25" /></label>
    </div>
    <div v-else-if="mode === 'archimedes'" class="sliders">
      <label>排开液体体积 V排（cm³）<input v-model.number="vDisp" type="range" min="50" max="500" step="25" /></label>
      <div class="picks">
        <button type="button" :class="{ on: liq === 'water' }" @click="liq = 'water'">水 1.0×10³</button>
        <button type="button" :class="{ on: liq === 'salt' }" @click="liq = 'salt'">盐水 1.1×10³</button>
        <button type="button" :class="{ on: liq === 'alcohol' }" @click="liq = 'alcohol'">酒精 0.8×10³</button>
        <button type="button" :class="{ on: !fullOverflow }" @click="fullOverflow = !fullOverflow">{{ fullOverflow ? '溢水杯装满' : '溢水杯未装满' }}</button>
      </div>
    </div>
    <div v-else-if="mode === 'float-sink'" class="sliders">
      <div class="picks">
        <button v-for="m in matOptions" :key="m.value" type="button" :class="{ on: mat === m.value }" @click="mat = m.value">{{ m.label }}</button>
      </div>
      <div class="picks">
        <button type="button" :class="{ on: liq2 === 'water' }" @click="liq2 = 'water'">水 1.0</button>
        <button type="button" :class="{ on: liq2 === 'salt' }" @click="liq2 = 'salt'">盐水 1.1</button>
        <button type="button" :class="{ on: liq2 === 'alcohol' }" @click="liq2 = 'alcohol'">酒精 0.8</button>
      </div>
    </div>
    <div v-else class="sliders">
      <div class="picks">
        <button type="button" :class="{ on: app === 'ship' }" @click="app = 'ship'">轮船</button>
        <button type="button" :class="{ on: app === 'hydrometer' }" @click="app = 'hydrometer'">密度计</button>
      </div>
      <template v-if="app === 'ship'">
        <label>货物质量（t）<input v-model.number="cargoT" type="range" min="0" max="5000" step="250" /></label>
        <div class="picks">
          <button type="button" :class="{ on: shipWater === 'river' }" @click="shipWater = 'river'">河水</button>
          <button type="button" :class="{ on: shipWater === 'sea' }" @click="shipWater = 'sea'">海水</button>
        </div>
      </template>
      <label v-else>液体密度（g/cm³）<input v-model.number="hydroRho" type="range" min="0.8" max="1.2" step="0.02" /></label>
    </div>
  </div>
</template>
