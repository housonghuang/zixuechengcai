<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'chain' | 'na' | 'structure' | 'redox' | 'conc' | 'gas' | 'prep'
const tab = ref<Tab>('chain')
const { speed: playbackSpeed } = usePlaybackSpeed()

interface OptionItem {
  key: string
  text: string
}

function makeChoice(answer: string, multiple = false) {
  const correct = [...answer].sort().join('')
  const state = reactive({
    sel: [] as string[],
    checked: false,
    ok: false,
    pick(key: string) {
      if (multiple) {
        const i = state.sel.indexOf(key)
        if (i >= 0) state.sel.splice(i, 1)
        else state.sel.push(key)
      } else {
        state.sel = [key]
      }
      state.checked = false
      state.ok = [...state.sel].sort().join('') === correct
    },
    submit() {
      state.checked = true
      state.ok = [...state.sel].sort().join('') === correct
    }
  })
  return state
}

/* ================= 例 1：以 n 为桥梁的换算链 ================= */
const chainList = [
  { name: 'H₂O', M: 18, gas: false, atoms: 3, note: '标况下 H₂O 是液体，不能用 22.4 L/mol' },
  { name: 'CO₂', M: 44, gas: true, atoms: 3, note: '标况下是气体，可用 22.4 L/mol' },
  { name: 'O₂', M: 32, gas: true, atoms: 2, note: '标况下是气体，可用 22.4 L/mol' },
  { name: 'H₂SO₄', M: 98, gas: false, atoms: 7, note: '标况下是液体，不能用 22.4 L/mol' }
]
const chainIdx = ref(1)
const chainSub = computed(() => chainList[chainIdx.value])
const chainN = ref(1)
const chainM = computed(() => chainN.value * chainSub.value.M)
const chainCount = computed(() => chainN.value * 6.02)
const chainAtoms = computed(() => chainN.value * chainSub.value.atoms)
const chainV = computed(() => (chainSub.value.gas ? chainN.value * 22.4 : null))
const chainOptions: OptionItem[] = [
  { key: 'A', text: '0.1NA' },
  { key: 'B', text: '0.2NA' },
  { key: 'C', text: '0.4NA' },
  { key: 'D', text: '4.48NA' }
]
const chainC = makeChoice('C')
const chainProgress = ref(0)
const chainPlaying = ref(false)
let chainRaf = 0
let chainLast = 0
const chainStep = computed(() => Math.min(3, Math.floor(chainProgress.value)))
function stopChain() {
  chainPlaying.value = false
  if (chainRaf) cancelAnimationFrame(chainRaf)
  chainRaf = 0
  chainLast = 0
}
function chainReset() {
  stopChain()
  chainProgress.value = 0
}
function chainTick(now: number) {
  if (!chainPlaying.value) return
  if (!chainLast) chainLast = now
  const dt = Math.min(0.06, (now - chainLast) / 1000)
  chainLast = now
  chainProgress.value += scalePlaybackDelta(dt * 1.6, playbackSpeed.value)
  if (chainProgress.value >= 4) {
    chainProgress.value = 4
    stopChain()
    return
  }
  chainRaf = requestAnimationFrame(chainTick)
}
function chainToggle() {
  if (chainPlaying.value) {
    stopChain()
    return
  }
  if (chainProgress.value >= 4) chainProgress.value = 0
  chainPlaying.value = true
  chainLast = 0
  chainRaf = requestAnimationFrame(chainTick)
}
watch(chainIdx, () => {
  chainReset()
})

/* ================= 例 2：NA 正误判断 ================= */
const naOptions: OptionItem[] = [
  { key: 'A', text: '标准状况下，22.4 L H₂O 中含有的分子数为 NA' },
  { key: 'B', text: '常温常压下，16 g O₂ 中含有的氧原子数为 NA' },
  { key: 'C', text: '标准状况下，22.4 L N₂ 和 CO 的混合气体中含有的分子数为 NA' },
  { key: 'D', text: '1 L 0.1 mol/L Na₂CO₃ 溶液中含有的 CO₃²⁻ 数为 0.1NA' }
]
const naC = makeChoice('BC', true)
const naInfo: Record<string, { verdict: string; trap: string; detail: string }> = {
  A: {
    verdict: '错误',
    trap: '状态陷阱',
    detail: '标准状况下 H₂O 是液体，不能用 22.4 L/mol 计算；22.4 L 水的物质的量远大于 1 mol。'
  },
  B: {
    verdict: '正确',
    trap: '条件陷阱（常温常压）',
    detail: '质量不受条件影响：n(O₂)=16 g ÷ 32 g/mol=0.5 mol，含氧原子 0.5×2=1 mol，即 NA。'
  },
  C: {
    verdict: '正确',
    trap: '混合气体',
    detail: '标准状况下任何气体（包括混合气体）22.4 L 均为 1 mol，含 NA 个分子，与组分无关。'
  },
  D: {
    verdict: '错误',
    trap: '水解陷阱',
    detail: 'CO₃²⁻ 会水解：CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻，溶液中 CO₃²⁻ 数小于 0.1NA。'
  }
}
const naPick = ref('A')
const naCur = computed(() => naInfo[naPick.value])

/* ================= 例 3：物质结构与微粒数 ================= */
const structOptions: OptionItem[] = [
  { key: 'A', text: '1 mol Na₂O₂ 中含有的阴离子数为 2NA' },
  { key: 'B', text: '1 mol 苯分子中含有的碳碳双键数为 3NA' },
  { key: 'C', text: '1 mol 金刚石中含有的 C—C 键数为 2NA' },
  { key: 'D', text: '1.8 g D₂O 中含有的中子数为 0.9NA' }
]
const structC = makeChoice('CD', true)
type StructCase = 'peroxide' | 'oxide' | 'water'
const structCase = ref<StructCase>('peroxide')
const structInfo: Record<StructCase, { title: string; desc: string }> = {
  peroxide: {
    title: 'Na₂O₂ 的构成',
    desc: '1 mol Na₂O₂ 含 2 mol Na⁺ 和 1 mol O₂²⁻（过氧根离子，不是 O²⁻），共 3 mol 离子。'
  },
  oxide: {
    title: 'Na₂O 的构成',
    desc: '1 mol Na₂O 含 2 mol Na⁺ 和 1 mol O²⁻，共 3 mol 离子。'
  },
  water: {
    title: '2Na₂O₂ + 2H₂O = 4NaOH + O₂↑',
    desc: '2 mol Na₂O₂ 参加反应转移 2 mol 电子、生成 1 mol O₂；即 1 mol Na₂O₂ 转移 1 mol 电子，生成 0.5 mol O₂。'
  }
}
const structCur = computed(() => structInfo[structCase.value])
const structProgress = ref(0)
const structPlaying = ref(false)
let structRaf = 0
let structLast = 0
function stopStruct() {
  structPlaying.value = false
  if (structRaf) cancelAnimationFrame(structRaf)
  structRaf = 0
  structLast = 0
}
function structReset() {
  stopStruct()
  structProgress.value = 0
}
function structTick(now: number) {
  if (!structPlaying.value) return
  if (!structLast) structLast = now
  const dt = Math.min(0.06, (now - structLast) / 1000)
  structLast = now
  structProgress.value += scalePlaybackDelta(dt * 0.8, playbackSpeed.value)
  if (structProgress.value >= 1) {
    structProgress.value = 1
    stopStruct()
    return
  }
  structRaf = requestAnimationFrame(structTick)
}
function structToggle() {
  if (structPlaying.value) {
    stopStruct()
    return
  }
  if (structProgress.value >= 1) structProgress.value = 0
  structPlaying.value = true
  structLast = 0
  structRaf = requestAnimationFrame(structTick)
}
watch(structCase, () => {
  structReset()
})

/* ================= 例 4：氧化还原与可逆反应中的 NA ================= */
const redoxOptions: OptionItem[] = [
  { key: 'A', text: '1 mol Cl₂ 与足量 NaOH 溶液反应，转移电子数为 NA' },
  { key: 'B', text: '1 mol Cl₂ 与足量水反应，转移电子数为 NA' },
  { key: 'C', text: '1 mol Fe 与足量稀硝酸反应，转移电子数为 2NA' },
  { key: 'D', text: '46 g NO₂ 与 N₂O₄ 的混合气体中含有的原子总数为 3NA' }
]
const redoxC = makeChoice('AD', true)
const redoxCases = [
  {
    key: 'cl2-oh',
    label: 'Cl₂ + NaOH',
    eq: 'Cl₂ + 2NaOH = NaCl + NaClO + H₂O',
    e: '1 mol Cl₂ 转移 1 mol e⁻',
    note: '完全反应，可直接按化学计量数计算'
  },
  {
    key: 'cl2-h2o',
    label: 'Cl₂ + H₂O',
    eq: 'Cl₂ + H₂O ⇌ HCl + HClO',
    e: '1 mol Cl₂ 转移电子数 < 1 mol',
    note: '可逆反应，不能按完全反应计算'
  },
  {
    key: 'fe-cl2',
    label: 'Fe + Cl₂',
    eq: '2Fe + 3Cl₂ =点燃= 2FeCl₃',
    e: '1 mol Fe 转移 3 mol e⁻',
    note: 'Cl₂ 是强氧化剂，把 Fe 氧化为 +3 价'
  },
  {
    key: 'fe-hcl',
    label: 'Fe + 稀盐酸',
    eq: 'Fe + 2HCl = FeCl₂ + H₂↑',
    e: '1 mol Fe 转移 2 mol e⁻',
    note: 'H⁺ 是弱氧化剂，Fe 只被氧化为 +2 价'
  },
  {
    key: 'fe-hno3',
    label: 'Fe + 足量稀硝酸',
    eq: 'Fe + 4HNO₃(稀) = Fe(NO₃)₃ + NO↑ + 2H₂O',
    e: '1 mol Fe 转移 3 mol e⁻',
    note: '酸过量生成 Fe³⁺；Fe 过量时最终生成 Fe²⁺'
  },
  {
    key: 'cu-cl2',
    label: 'Cu + Cl₂',
    eq: 'Cu + Cl₂ =点燃= CuCl₂',
    e: '1 mol Cu 转移 2 mol e⁻',
    note: 'Cl₂ 把 Cu 氧化为 +2 价'
  },
  {
    key: 'cu-s',
    label: 'Cu + S',
    eq: '2Cu + S =Δ= Cu₂S',
    e: '1 mol Cu 转移 1 mol e⁻',
    note: 'S 氧化性较弱，Cu 只升到 +1 价'
  }
]
const redoxPick = ref('cl2-oh')
const redoxCur = computed(() => redoxCases.find((c) => c.key === redoxPick.value)!)

/* ================= 例 5：物质的量浓度与稀释 ================= */
const concOptions: OptionItem[] = [
  { key: 'A', text: '取出 50 mL 后，剩余溶液中 c(Na₂CO₃) 变为 0.18 mol/L' },
  { key: 'B', text: '取出 50 mL 溶液中含 Na⁺ 的物质的量为 0.02 mol' },
  { key: 'C', text: '将原溶液加水稀释至 1 L 后，c(Na₂CO₃) 变为 0.2 mol/L' },
  { key: 'D', text: '原溶液中 c(Na⁺) = c(CO₃²⁻)' }
]
const concC = makeChoice('B')
const concList = [
  { name: 'Na₂CO₃', M: 106, ions: [{ sym: 'Na⁺', count: 2 }, { sym: 'CO₃²⁻', count: 1 }] },
  { name: 'Al₂(SO₄)₃', M: 342, ions: [{ sym: 'Al³⁺', count: 2 }, { sym: 'SO₄²⁻', count: 3 }] },
  { name: 'BaCl₂', M: 208, ions: [{ sym: 'Ba²⁺', count: 1 }, { sym: 'Cl⁻', count: 2 }] }
]
const concIdx = ref(0)
const concMass = ref(10.6)
const concVol = ref(0.5)
const concSub = computed(() => concList[concIdx.value])
const concN = computed(() => concMass.value / concSub.value.M)
const concCon = computed(() => concN.value / concVol.value)
const concIons = computed(() =>
  concSub.value.ions.map((i) => ({ ...i, c: concCon.value * i.count }))
)
const concVolOptions = [0.1, 0.25, 0.5, 1]

/* ================= 例 6：阿伏加德罗定律与混合气体 ================= */
const gasOptions: OptionItem[] = [
  { key: 'A', text: '质量之比为 11:7' },
  { key: 'B', text: '密度之比为 7:11' },
  { key: 'C', text: '原子总数之比为 1:1' },
  { key: 'D', text: '分子数之比为 7:11' }
]
const gasC = makeChoice('B')
const coFrac = ref(50)
const gasMbar = computed(() => (28 * coFrac.value + 44 * (100 - coFrac.value)) / 100)
const gasRho = computed(() => gasMbar.value / 22.4)
const gasD = computed(() => gasMbar.value / 2)
const gasMass = computed(() => gasMbar.value * 0.5)
const nCO = computed(() => 0.5 * (coFrac.value / 100))
const nCO2 = computed(() => 0.5 - nCO.value)

/* ================= 例 7：配制误差分析 ================= */
const prepOptions: OptionItem[] = [
  { key: 'A', text: '称量后未洗涤烧杯和玻璃棒' },
  { key: 'B', text: '定容时俯视刻度线' },
  { key: 'C', text: '溶解后未冷却至室温就转移定容' },
  { key: 'D', text: '容量瓶中原有少量蒸馏水' },
  { key: 'E', text: '定容摇匀后液面低于刻度线，又加水至刻度线' }
]
const prepC = makeChoice('BC', true)
const prepCases = [
  {
    key: 'wash',
    label: '未洗涤烧杯、玻璃棒',
    effect: '偏低',
    nd: 'n 偏小',
    vd: 'V 不变',
    reason: '少量溶质残留在烧杯和玻璃棒上，n 偏小，c 偏低'
  },
  {
    key: 'down',
    label: '定容时俯视刻度线',
    effect: '偏高',
    nd: 'n 不变',
    vd: 'V 偏小',
    reason: '俯视时实际液面低于刻度线，加水不足，V 偏小，c 偏高'
  },
  {
    key: 'up',
    label: '定容时仰视刻度线',
    effect: '偏低',
    nd: 'n 不变',
    vd: 'V 偏大',
    reason: '仰视时实际液面高于刻度线，加水偏多，V 偏大，c 偏低'
  },
  {
    key: 'hot',
    label: '未冷却就转移定容',
    effect: '偏高',
    nd: 'n 不变',
    vd: 'V 偏小',
    reason: '溶液受热膨胀，冷却后体积缩小，V 偏小，c 偏高'
  },
  {
    key: 'water',
    label: '容量瓶中有少量蒸馏水',
    effect: '无影响',
    nd: 'n 不变',
    vd: 'V 不变',
    reason: '溶质的量和最终溶液体积都不变，c 不变'
  },
  {
    key: 'spill',
    label: '转移时溶液洒到瓶外',
    effect: '偏低',
    nd: 'n 偏小',
    vd: 'V 不变',
    reason: '溶质损失，n 偏小，c 偏低'
  },
  {
    key: 'over',
    label: '加水超刻度线后吸出少量',
    effect: '偏低',
    nd: 'n 偏小',
    vd: 'V 不变',
    reason: '吸出的是溶液，溶质随之损失，n 偏小，必须重新配制'
  },
  {
    key: 'add',
    label: '摇匀后再加水至刻度线',
    effect: '偏低',
    nd: 'n 不变',
    vd: 'V 偏大',
    reason: '摇匀后液面低于刻度线属正常，再加水使 V 偏大，c 偏低'
  }
]
const prepPick = ref('down')
const prepCur = computed(() => prepCases.find((c) => c.key === prepPick.value)!)
const prepBadgeClass = computed(() =>
  prepCur.value.effect === '偏高' ? 'up' : prepCur.value.effect === '偏低' ? 'down' : 'flat'
)

watch(tab, () => {
  stopChain()
  stopStruct()
})
onBeforeUnmount(() => {
  stopChain()
  stopStruct()
})
</script>

<template>
  <div class="player coach mole-coach">
    <div class="head">
      <span class="title">物质的量 · 高考常考例题精讲</span>
      <span class="sub">换算链、NA 判断、微粒结构、电子转移、浓度稀释、混合气体与配制误差</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'chain' }" @click="tab = 'chain'">例 1 · 换算链 n</button>
      <button :class="{ on: tab === 'na' }" @click="tab = 'na'">例 2 · NA 正误判断</button>
      <button :class="{ on: tab === 'structure' }" @click="tab = 'structure'">例 3 · 结构与微粒数</button>
      <button :class="{ on: tab === 'redox' }" @click="tab = 'redox'">例 4 · 电子转移与可逆</button>
      <button :class="{ on: tab === 'conc' }" @click="tab = 'conc'">例 5 · 浓度与稀释</button>
      <button :class="{ on: tab === 'gas' }" @click="tab = 'gas'">例 6 · 阿伏加德罗定律</button>
      <button :class="{ on: tab === 'prep' }" @click="tab = 'prep'">例 7 · 配制误差分析</button>
    </div>

    <!-- ============ 例 1：换算链 ============ -->
    <template v-if="tab === 'chain'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 1（以 n 为中心的换算）</b>以物质的量 n 为桥梁，质量 m、微粒数 N、标准状况下气体体积 V 可以相互换算。<br />
          <b>自测：</b>标准状况下，4.48 L CO₂ 中含有的氧原子数为：
        </div>
        <div class="picks opts">
          <button
            v-for="o in chainOptions"
            :key="o.key"
            :class="{ on: chainC.sel.includes(o.key) }"
            @click="chainC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="chainC.submit">提交答案</button>
          <span v-if="chainC.checked" class="verdict" :class="chainC.ok ? 'ok' : 'bad'">
            {{ chainC.ok ? '回答正确：C（0.4NA）' : '再算一算：先由 V 求 n，再乘 CO₂ 中氧原子个数' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="(s, i) in chainList"
          :key="s.name"
          :class="{ on: chainIdx === i }"
          @click="chainIdx = i"
        >
          {{ s.name }}
        </button>
      </div>
      <div class="sliders">
        <label>
          <span>选择物质：{{ chainSub.name }}（M = {{ chainSub.M }} g/mol）</span>
          <input v-model.number="chainN" type="range" min="0.1" max="2" step="0.1" />
        </label>
        <div class="note">拖动滑块改变 n：当前 n = {{ chainN.toFixed(1) }} mol；{{ chainSub.note }}。</div>
      </div>

      <svg viewBox="0 0 640 150" role="img" aria-label="以物质的量为中心的换算链">
        <line x1="60" y1="75" x2="580" y2="75" class="mc-axis" stroke="#475569" stroke-width="2" />
        <g :class="{ 'mc-on': chainProgress > 0 && chainStep === 0 }">
          <rect x="20" y="30" width="120" height="90" rx="10" class="mc-panel" :class="{ 'mc-panel-on': chainProgress > 0 && chainStep === 0 }" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
          <text x="80" y="56" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">质量 m</text>
          <text x="80" y="84" class="mc-blue" fill="#7dd3fc" font-size="18" text-anchor="middle">{{ chainM.toFixed(1) }} g</text>
          <text x="80" y="106" class="mc-label" fill="#94a3b8" font-size="11" text-anchor="middle">m = n · M</text>
        </g>
        <g :class="{ 'mc-on': chainProgress > 0 && chainStep === 1 }">
          <rect x="170" y="30" width="120" height="90" rx="10" class="mc-panel" :class="{ 'mc-panel-on': chainProgress > 0 && chainStep === 1 }" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
          <text x="230" y="56" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">物质的量 n（桥梁）</text>
          <text x="230" y="84" class="mc-amber" fill="#fbbf24" font-size="18" text-anchor="middle">{{ chainN.toFixed(1) }} mol</text>
          <text x="230" y="106" class="mc-label" fill="#94a3b8" font-size="11" text-anchor="middle">中心物理量</text>
        </g>
        <g :class="{ 'mc-on': chainProgress > 0 && chainStep === 2 }">
          <rect x="320" y="30" width="130" height="90" rx="10" class="mc-panel" :class="{ 'mc-panel-on': chainProgress > 0 && chainStep === 2 }" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
          <text x="385" y="56" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">微粒数 N</text>
          <text x="385" y="84" class="mc-blue" fill="#7dd3fc" font-size="17" text-anchor="middle">{{ chainCount.toFixed(2) }} × 10²³</text>
          <text x="385" y="106" class="mc-label" fill="#94a3b8" font-size="11" text-anchor="middle">N = n · NA</text>
        </g>
        <g :class="{ 'mc-on': chainProgress > 0 && chainStep === 3 }">
          <rect x="480" y="30" width="140" height="90" rx="10" class="mc-panel" :class="{ 'mc-panel-on': chainProgress > 0 && chainStep === 3 }" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
          <text x="550" y="56" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">标况气体体积 V</text>
          <text v-if="chainV !== null" x="550" y="84" class="mc-blue" fill="#7dd3fc" font-size="18" text-anchor="middle">{{ chainV.toFixed(1) }} L</text>
          <text v-else x="550" y="84" class="mc-amber" fill="#fbbf24" font-size="13" text-anchor="middle">不是气体</text>
          <text x="550" y="106" class="mc-label" fill="#94a3b8" font-size="11" text-anchor="middle">22.4 L/mol 不适用</text>
        </g>
      </svg>
      <div class="readout">
        <span>m = n·M = {{ chainM.toFixed(1) }} g</span>
        <span>N = n·NA = {{ chainCount.toFixed(2) }}×10²³</span>
        <span>原子 = {{ chainAtoms.toFixed(1) }} mol</span>
        <span v-if="chainV !== null">V = n×22.4 = {{ chainV.toFixed(1) }} L</span>
        <span v-else>标况下不能用 22.4 L/mol</span>
      </div>
      <div class="picks">
        <button @click="chainToggle">{{ chainPlaying ? '⏸ 暂停' : '▶ 播放换算流程' }}</button>
        <button @click="chainReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="formula">n = m / M = N / NA = V / V_m（标况气体）= c · V(溶液)</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="chainC.checked ? (chainC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C。n(CO₂)=4.48 L ÷ 22.4 L/mol=0.2 mol，1 个 CO₂ 含 2 个 O 原子，故氧原子为 0.2×2=0.4 mol，即 0.4NA。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>CO₂ 含 2 个氧原子，不止 0.2NA；若问"原子总数"则为 0.6NA。用 22.4 L/mol 之前先确认"标准状况 + 气体"两个条件。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>所有换算先化为 n：质量用 M，微粒数用 NA，标况气体体积用 22.4 L/mol，溶液用 c·V(溶液)；再注意化学式中的原子/离子个数。</span>
      </div>
    </template>

    <!-- ============ 例 2：NA 正误判断 ============ -->
    <template v-if="tab === 'na'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 2（高考高频 · 多选）</b>设 NA 为阿伏加德罗常数的值，下列说法正确的是：<br />
          <span class="note">点击下方选项作答，再点"陷阱速查"逐项检查。</span>
        </div>
        <div class="picks opts">
          <button
            v-for="o in naOptions"
            :key="o.key"
            :class="{ on: naC.sel.includes(o.key) }"
            @click="naC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="naC.submit">提交答案</button>
          <span v-if="naC.checked" class="verdict" :class="naC.ok ? 'ok' : 'bad'">
            {{ naC.ok ? '回答正确：BC' : '再看看：标况下 H₂O 是什么状态？CO₃²⁻ 会水解吗？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="o in naOptions"
          :key="o.key"
          :class="{ on: naPick === o.key }"
          @click="naPick = o.key"
        >
          陷阱速查 {{ o.key }}
        </button>
      </div>
      <div class="readout">
        <span>选项 {{ naPick }}：{{ naCur.verdict }}</span>
        <span>陷阱类型：{{ naCur.trap }}</span>
      </div>
      <div class="row">
        <b>逐项分析</b>
        <span>{{ naCur.detail }}</span>
      </div>
      <div class="formula">先看条件与状态，再看结构，再看可逆，最后看溶液中的微粒数</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="naC.checked ? (naC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>BC。A 错误：标况下 H₂O 不是气体；B 正确：16 g O₂ 为 0.5 mol，含 1 mol 氧原子；C 正确：标况下 22.4 L 任何气体（包括混合气体）均为 1 mol；D 错误：CO₃²⁻ 水解使 CO₃²⁻ 数小于 0.1NA。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>B 写的是"常温常压下"，但计算用质量，与条件无关，不要一看到非常温标况就判错；D 中溶质为 1 L×0.1 mol/L=0.1 mol，若完全电离 CO₃²⁻ 为 0.1 mol，但 CO₃²⁻ 水解后小于 0.1 mol。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>NA 判断题"四看"：一看条件状态（是否标况、是否气体）；二看物质结构（分子组成、离子种类、化学键）；三看电子转移（是否可逆、是否变价）；四看溶液与微粒（缺体积、水解、下标）。</span>
      </div>
    </template>

    <!-- ============ 例 3：物质结构与微粒数 ============ -->
    <template v-if="tab === 'structure'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 3（结构陷阱 · 多选）</b>设 NA 为阿伏加德罗常数的值，下列说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in structOptions"
            :key="o.key"
            :class="{ on: structC.sel.includes(o.key) }"
            @click="structC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="structC.submit">提交答案</button>
          <span v-if="structC.checked" class="verdict" :class="structC.ok ? 'ok' : 'bad'">
            {{ structC.ok ? '回答正确：CD' : '再判断：Na₂O₂ 的阴离子是什么？苯中有碳碳双键吗？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button :class="{ on: structCase === 'peroxide' }" @click="structCase = 'peroxide'">Na₂O₂ 构成</button>
        <button :class="{ on: structCase === 'oxide' }" @click="structCase = 'oxide'">Na₂O 构成</button>
        <button :class="{ on: structCase === 'water' }" @click="structCase = 'water'">Na₂O₂ + H₂O 电子转移</button>
      </div>

      <svg viewBox="0 0 640 200" role="img" aria-label="Na₂O₂、Na₂O 构成与与水反应的电子转移">
        <template v-if="structCase === 'peroxide' || structCase === 'oxide'">
          <text x="320" y="34" class="mc-label" fill="#94a3b8" font-size="13" text-anchor="middle">
            {{ structCase === 'peroxide' ? 'Na₂O₂：2Na⁺ + O₂²⁻' : 'Na₂O：2Na⁺ + O²⁻' }}
          </text>
          <circle cx="190" cy="110" r="24" class="mc-dot-blue" fill="#2563eb" stroke="#bfdbfe" stroke-width="1.5" />
          <text x="190" y="115" class="mc-white" fill="#ffffff" font-size="13" text-anchor="middle">Na⁺</text>
          <circle cx="260" cy="110" r="24" class="mc-dot-blue" fill="#2563eb" stroke="#bfdbfe" stroke-width="1.5" />
          <text x="260" y="115" class="mc-white" fill="#ffffff" font-size="13" text-anchor="middle">Na⁺</text>
          <template v-if="structCase === 'peroxide'">
            <circle cx="390" cy="110" r="22" class="mc-dot-amber" fill="#d97706" stroke="#fde68a" stroke-width="1.5" />
            <circle cx="434" cy="110" r="22" class="mc-dot-amber" fill="#d97706" stroke="#fde68a" stroke-width="1.5" />
            <text x="390" y="115" class="mc-white" fill="#ffffff" font-size="13" text-anchor="middle">O</text>
            <text x="434" y="115" class="mc-white" fill="#ffffff" font-size="13" text-anchor="middle">O</text>
            <text x="412" y="162" class="mc-amber" fill="#fbbf24" font-size="13" text-anchor="middle">O₂²⁻（过氧根，整体带 2 个负电荷）</text>
          </template>
          <template v-else>
            <circle cx="412" cy="110" r="30" class="mc-dot-red" fill="#dc2626" stroke="#fecaca" stroke-width="1.5" />
            <text x="412" y="115" class="mc-white" fill="#ffffff" font-size="13" text-anchor="middle">O²⁻</text>
          </template>
          <text x="320" y="186" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">
            1 mol 该物质含 3 mol 离子（2 mol Na⁺ + 1 mol 阴离子）
          </text>
        </template>
        <template v-else>
          <text x="320" y="30" class="mc-amber" fill="#fbbf24" font-size="13" text-anchor="middle">
            2Na₂O₂ + 2H₂O = 4NaOH + O₂↑，转移 2e⁻
          </text>
          <rect x="40" y="65" width="190" height="80" rx="10" class="mc-panel" :class="{ 'mc-panel-on': structProgress > 0 }" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
          <text x="135" y="96" class="mc-blue" fill="#7dd3fc" font-size="14" text-anchor="middle">2Na₂O₂</text>
          <text x="135" y="122" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">O：−1 价</text>
          <line x1="245" y1="105" x2="405" y2="105" class="mc-axis" stroke="#64748b" stroke-width="2" />
          <polyline points="395,97 407,105 395,113" fill="none" class="mc-axis" stroke="#64748b" stroke-width="2" />
          <circle :cx="260 + structProgress * 125" cy="105" r="8" class="mc-dot-amber" fill="#fbbf24" />
          <text x="325" y="88" class="mc-amber" fill="#fbbf24" font-size="12" text-anchor="middle">2e⁻</text>
          <rect x="420" y="65" width="180" height="80" rx="10" class="mc-panel" :class="{ 'mc-panel-on': structProgress > 0.6 }" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
          <text x="510" y="96" class="mc-blue" fill="#7dd3fc" font-size="14" text-anchor="middle">O₂↑（0 价）</text>
          <text x="510" y="122" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">O：−1 → 0 与 −2</text>
          <text x="320" y="180" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">
            Na₂O₂ 既是氧化剂又是还原剂；1 mol Na₂O₂ 转移 1 mol 电子
          </text>
        </template>
      </svg>

      <template v-if="structCase === 'water'">
        <div class="readout">
          <span>进度：{{ (structProgress * 100).toFixed(0) }}%</span>
          <span>2 mol Na₂O₂ → 转移 2 mol e⁻</span>
          <span>1 mol Na₂O₂ → 转移 1 mol e⁻，生成 0.5 mol O₂</span>
        </div>
        <div class="picks">
          <button @click="structToggle">{{ structPlaying ? '⏸ 暂停' : '▶ 播放电子转移' }}</button>
          <button @click="structReset">↺ 重置</button>
          <PlaybackSpeedControl v-model="playbackSpeed" />
        </div>
      </template>
      <div class="row">
        <b>图示说明</b>
        <span>{{ structCur.title }}：{{ structCur.desc }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="structC.checked ? (structC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>CD。A 错误：1 mol Na₂O₂ 含 1 mol O₂²⁻ 阴离子（2NA 个 Na⁺ 才是 2 mol）；B 错误：苯分子中不含碳碳双键，1 mol 苯含 6 mol C—H 键；C 正确：金刚石中每个 C 与 4 个 C 成键，每个 C—C 键被 2 个 C 共用，1 mol C 含 4÷2=2 mol C—C 键；D 正确：M(D₂O)=20 g/mol，n=1.8÷20=0.09 mol，1 个 D₂O 含 10 个中子，中子数为 0.9NA。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Na₂O₂ 中阴离子是 O₂²⁻ 而非 O²⁻；稀有气体是单原子分子；苯不含 C=C；SiO₂ 中 1 mol 含 4 mol Si—O 键，与金刚石同理都是"数键除以 2"。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>结构类 NA 题先写出物质的构成微粒，再数键：共价键数 = 每个原子的成键数之和 ÷ 2；遇到 D₂O、¹⁸O₂ 先算摩尔质量，再算单个微粒的中子数。</span>
      </div>
    </template>

    <!-- ============ 例 4：电子转移与可逆反应 ============ -->
    <template v-if="tab === 'redox'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 4（电子转移与可逆 · 多选）</b>设 NA 为阿伏加德罗常数的值，下列说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in redoxOptions"
            :key="o.key"
            :class="{ on: redoxC.sel.includes(o.key) }"
            @click="redoxC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="redoxC.submit">提交答案</button>
          <span v-if="redoxC.checked" class="verdict" :class="redoxC.ok ? 'ok' : 'bad'">
            {{ redoxC.ok ? '回答正确：AD' : '再看看：Cl₂ 与水可逆吗？Fe 与稀硝酸生成几价铁？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in redoxCases"
          :key="c.key"
          :class="{ on: redoxPick === c.key }"
          @click="redoxPick = c.key"
        >
          {{ c.label }}
        </button>
      </div>
      <div class="readout">
        <span>方程式：{{ redoxCur.eq }}</span>
        <span>电子转移：{{ redoxCur.e }}</span>
      </div>
      <div class="row">
        <b>要点</b>
        <span>{{ redoxCur.note }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="redoxC.checked ? (redoxC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>AD。A 正确：Cl₂ + 2NaOH = NaCl + NaClO + H₂O，Cl 由 0 价分别变为 −1、+1，1 mol Cl₂ 转移 1 mol 电子；B 错误：Cl₂ + H₂O ⇌ HCl + HClO 是可逆反应，1 mol Cl₂ 不能完全反应，转移电子数小于 NA；C 错误：足量稀硝酸把 Fe 氧化为 Fe³⁺，1 mol Fe 转移 3 mol 电子；D 正确：NO₂ 与 N₂O₄ 的最简式均为 NO₂，46 g 混合气体相当于 1 mol NO₂，含原子 3 mol，即 3NA。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe 与不同氧化剂产物不同：Cl₂、足量稀硝酸 → Fe³⁺；稀盐酸、稀硫酸、Cu²⁺ → Fe²⁺。Cu 与 Cl₂ 生成 CuCl₂（+2 价），与 S 生成 Cu₂S（+1 价）。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>电子转移计算"三步"：① 正确写出方程式（注意可逆号、产物价态）；② 标出变价元素及单个原子的得失电子数；③ 按"每摩尔物质"换算，可逆反应取小于完全反应的值。</span>
      </div>
    </template>

    <!-- ============ 例 5：浓度与稀释 ============ -->
    <template v-if="tab === 'conc'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 5（物质的量浓度与稀释）</b>将 10.6 g Na₂CO₃ 固体溶于水配成 500 mL 溶液（M(Na₂CO₃)=106 g/mol）。<br />
          （1）求 c(Na₂CO₃)；（2）求 c(Na⁺) 和 c(CO₃²⁻)；（3）取出 50 mL 该溶液，求其中 n(Na⁺)；（4）将原 500 mL 溶液加水稀释至 1 L，求 c(Na₂CO₃)。<br />
          <b>自测：</b>下列有关该溶液的说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in concOptions"
            :key="o.key"
            :class="{ on: concC.sel.includes(o.key) }"
            @click="concC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="concC.submit">提交答案</button>
          <span v-if="concC.checked" class="verdict" :class="concC.ok ? 'ok' : 'bad'">
            {{ concC.ok ? '回答正确：B' : '再算一算：溶液均一，取出部分浓度不变' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="(s, i) in concList"
          :key="s.name"
          :class="{ on: concIdx === i }"
          @click="concIdx = i"
        >
          {{ s.name }}
        </button>
        <button
          v-for="v in concVolOptions"
          :key="v"
          :class="{ on: concVol === v }"
          @click="concVol = v"
        >
          V = {{ v * 1000 }} mL
        </button>
      </div>
      <div class="sliders">
        <label>
          <span>溶质质量 m = {{ concMass.toFixed(1) }} g（{{ concSub.name }}，M = {{ concSub.M }} g/mol）</span>
          <input v-model.number="concMass" type="range" min="1" max="50" step="0.1" />
        </label>
      </div>
      <div class="readout">
        <span>n = m/M = {{ concN.toFixed(3) }} mol</span>
        <span>c = n/V = {{ concCon.toFixed(3) }} mol/L</span>
        <span v-for="ion in concIons" :key="ion.sym">c({{ ion.sym }}) = {{ ion.c.toFixed(3) }} mol/L</span>
      </div>
      <div class="formula">c = n / V(溶液)；离子浓度 = 溶质浓度 × 下标；稀释 c₁V₁ = c₂V₂</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="concC.checked ? (concC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>B。n(Na₂CO₃)=10.6÷106=0.1 mol，c(Na₂CO₃)=0.1÷0.5=0.2 mol/L，c(Na⁺)=0.4 mol/L。50 mL 溶液中 n(Na⁺)=0.05 L×0.4 mol/L=0.02 mol，B 正确。</span>
      </div>
      <div class="row">
        <b>第（1）（2）问</b>
        <span>c(Na₂CO₃)=0.2 mol/L；1 mol Na₂CO₃ 电离出 2 mol Na⁺ 和 1 mol CO₃²⁻，故 c(Na⁺)=0.4 mol/L，c(CO₃²⁻)=0.2 mol/L。</span>
      </div>
      <div class="row">
        <b>第（3）问</b>
        <span>溶液均一透明，取出 50 mL 后浓度不变；n(Na⁺)=c·V=0.4 mol/L×0.05 L=0.02 mol。A 错误（剩余溶液浓度仍为 0.2 mol/L），D 错误（c(Na⁺)=2c(CO₃²⁻)）。</span>
      </div>
      <div class="row">
        <b>第（4）问</b>
        <span>依据溶质守恒 c₁V₁=c₂V₂：0.2 mol/L×0.5 L=c₂×1 L，c₂=0.1 mol/L。C 错误（说成 0.2 mol/L）。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>浓度计算先求溶质的 n，再除以溶液体积；"取出部分"浓度不变、物质的量按体积算；"加水稀释"抓溶质守恒 c₁V₁=c₂V₂；离子浓度记得乘下标。</span>
      </div>
    </template>

    <!-- ============ 例 6：阿伏加德罗定律与混合气体 ============ -->
    <template v-if="tab === 'gas'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 6（混合气体与阿伏加德罗定律）</b>标准状况下，CO 和 CO₂ 的混合气体 11.2 L，质量为 18 g。<br />
          （1）求混合气体的总物质的量；（2）求 CO、CO₂ 各自的物质的量；（3）求平均摩尔质量；（4）求标况下的密度和对 H₂ 的相对密度；（5）求 CO 的体积分数。<br />
          <b>自测：</b>同温同压下，等体积的 CO 和 CO₂ 两种气体，下列说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in gasOptions"
            :key="o.key"
            :class="{ on: gasC.sel.includes(o.key) }"
            @click="gasC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="gasC.submit">提交答案</button>
          <span v-if="gasC.checked" class="verdict" :class="gasC.ok ? 'ok' : 'bad'">
            {{ gasC.ok ? '回答正确：B' : '想一想：同温同压等体积 → 物质的量相等' }}
          </span>
        </div>
      </div>

      <div class="sliders">
        <label>
          <span>CO 的体积分数（物质的量分数）= {{ coFrac }}%（0.5 mol 混合气体）</span>
          <input v-model.number="coFrac" type="range" min="0" max="100" step="5" />
        </label>
      </div>
      <div class="readout">
        <span>n(CO) = {{ nCO.toFixed(2) }} mol</span>
        <span>n(CO₂) = {{ nCO2.toFixed(2) }} mol</span>
        <span>m(0.5 mol 混合气) = {{ gasMass.toFixed(2) }} g</span>
        <span>M̄ = {{ gasMbar.toFixed(1) }} g/mol</span>
        <span>ρ(标况) = {{ gasRho.toFixed(3) }} g/L</span>
        <span>D(H₂) = {{ gasD.toFixed(1) }}</span>
      </div>
      <div class="formula">M̄ = M₁x₁ + M₂x₂ = 28x + 44(1 − x)；ρ = M̄ / 22.4；D = M̄ / 2</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="gasC.checked ? (gasC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>B。同温同压下等体积 → 物质的量相等 → 分子数之比 1:1（D 错）；质量比 = M 之比 = 28:44 = 7:11（A 错）；同温同压下密度比 = 摩尔质量比 = 7:11（B 对）；原子数之比 = (1×2):(1×3) = 2:3（C 错）。</span>
      </div>
      <div class="row">
        <b>第（1）（2）问</b>
        <span>n(总)=11.2÷22.4=0.5 mol。设 CO 为 x mol、CO₂ 为 (0.5−x) mol：28x+44(0.5−x)=18，解得 x=0.25，即 CO、CO₂ 各 0.25 mol。</span>
      </div>
      <div class="row">
        <b>第（3）（4）（5）问</b>
        <span>M̄=18 g÷0.5 mol=36 g/mol；ρ=36÷22.4≈1.61 g/L；D(H₂)=36÷2=18；体积分数等于物质的量分数，均为 50%。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>混合气体计算常用"总 n + 总质量 + 方程组"或"十字交叉/平均摩尔质量"；阿伏加德罗定律推论抓"同 T、p 时 V ∝ n、ρ ∝ M"。</span>
      </div>
    </template>

    <!-- ============ 例 7：配制误差分析 ============ -->
    <template v-if="tab === 'prep'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 7（配制一定物质的量浓度溶液的误差）</b>配制 100 mL 1.00 mol/L NaCl 溶液，下列操作对所配浓度有何影响（偏高 / 偏低 / 无影响）：① 未洗涤烧杯、玻璃棒；② 定容时俯视刻度线；③ 定容时仰视刻度线；④ 未冷却就转移定容；⑤ 容量瓶中原有少量蒸馏水；⑥ 加水超过刻度线后吸出少量。<br />
          <b>自测（多选）：</b>下列操作导致所配溶液浓度偏高的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in prepOptions"
            :key="o.key"
            :class="{ on: prepC.sel.includes(o.key) }"
            @click="prepC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="prepC.submit">提交答案</button>
          <span v-if="prepC.checked" class="verdict" :class="prepC.ok ? 'ok' : 'bad'">
            {{ prepC.ok ? '回答正确：BC' : '再判断：从 c = n / V 看 n、V 怎么变' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in prepCases"
          :key="c.key"
          :class="{ on: prepPick === c.key }"
          @click="prepPick = c.key"
        >
          {{ c.label }}
        </button>
      </div>

      <svg viewBox="0 0 640 230" role="img" aria-label="容量瓶定容视线与误差示意">
        <line x1="40" y1="214" x2="600" y2="214" class="mc-axis" stroke="#475569" stroke-width="2" />
        <path d="M 300 30 L 300 122 L 252 198 Q 248 212 262 212 L 378 212 Q 392 212 388 198 L 340 122 L 340 30" class="mc-panel" fill="none" stroke="#94a3b8" stroke-width="3" />
        <line x1="284" y1="24" x2="356" y2="24" class="mc-axis" stroke="#94a3b8" stroke-width="3" />
        <line x1="300" y1="112" x2="344" y2="112" class="mc-dash" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3" />
        <text x="350" y="108" class="mc-amber" fill="#fbbf24" font-size="11">刻度线</text>
        <text x="320" y="176" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">100 mL 容量瓶</text>
        <template v-if="prepPick === 'down'">
          <line x1="412" y1="58" x2="324" y2="108" class="mc-dash" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4" />
          <circle cx="426" cy="48" r="10" class="mc-eye" fill="#f59e0b" />
          <text x="452" y="52" class="mc-amber" fill="#fbbf24" font-size="12">俯视：视线斜向下</text>
          <text x="452" y="72" class="mc-label" fill="#94a3b8" font-size="12">实际液面低于刻度线 → V 偏小</text>
        </template>
        <template v-else-if="prepPick === 'up'">
          <line x1="412" y1="184" x2="324" y2="114" class="mc-dash" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4" />
          <circle cx="426" cy="194" r="10" class="mc-eye" fill="#f59e0b" />
          <text x="452" y="180" class="mc-amber" fill="#fbbf24" font-size="12">仰视：视线斜向上</text>
          <text x="452" y="200" class="mc-label" fill="#94a3b8" font-size="12">实际液面高于刻度线 → V 偏大</text>
        </template>
        <template v-else>
          <text x="476" y="104" class="mc-amber" fill="#fbbf24" font-size="12" text-anchor="middle">{{ prepCur.label }}</text>
          <text x="476" y="128" class="mc-label" fill="#94a3b8" font-size="12" text-anchor="middle">{{ prepCur.nd }}，{{ prepCur.vd }}</text>
        </template>
      </svg>

      <div class="readout">
        <span>操作：{{ prepCur.label }}</span>
        <span :class="prepBadgeClass">结论：{{ prepCur.effect }}</span>
        <span>{{ prepCur.nd }}</span>
        <span>{{ prepCur.vd }}</span>
      </div>
      <div class="row">
        <b>原因</b>
        <span>{{ prepCur.reason }}。</span>
      </div>
      <div class="formula">c = n / V(溶液)：溶质损失 → c 偏低；V 偏小 → c 偏高；V 偏大 → c 偏低</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="prepC.checked ? (prepC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>BC。B 俯视使加水不足，V 偏小，c 偏高；C 未冷却时溶液体积偏大，冷却后体积缩小，V 偏小，c 偏高。A 未洗涤使 n 偏小，偏低；D 容量瓶有水不影响 n 和 V，无影响；E 摇匀后再加水使 V 偏大，偏低。</span>
      </div>
      <div class="row">
        <b>逐项结论</b>
        <span>① 偏低（n 偏小）；② 偏高（V 偏小）；③ 偏低（V 偏大）；④ 偏高（V 偏小）；⑤ 无影响；⑥ 偏低（溶质随溶液吸出而损失，需重配）。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>误差分析只抓公式 c = n / V：先判断操作影响 n 还是 V，再判断偏大还是偏小；容量瓶中有水、摇匀后液面下降都不用处理，不影响浓度。</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: #e2e8f0;
  margin-bottom: 8px;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #fbbf24;
  line-height: 1.65;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.row.ok {
  border-color: #22c55e;
  background: #052e16;
  color: #bbf7d0;
}
.row.ok b {
  color: #86efac;
}
.row.bad {
  border-color: #ef4444;
  background: #450a0a;
  color: #fecaca;
}
.row.bad b {
  color: #fca5a5;
}
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.readout span {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
.readout span.up {
  border-color: #ef4444;
  color: #fca5a5;
}
.readout span.down {
  border-color: #38bdf8;
  color: #7dd3fc;
}
.readout span.flat {
  border-color: #22c55e;
  color: #86efac;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 8px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.picks.opts {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.picks.opts button {
  text-align: left;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: normal;
}
.picks.opts button b {
  color: #93c5fd;
}
.picks.opts button.on b {
  color: #dbeafe;
}
.verdict {
  font-size: 12px;
  line-height: 1.6;
}
.verdict.ok {
  color: #86efac;
}
.verdict.bad {
  color: #fca5a5;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  margin-top: 8px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 640px) {
  .tabs button {
    padding: 4px 10px;
    font-size: 11.5px;
  }
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
