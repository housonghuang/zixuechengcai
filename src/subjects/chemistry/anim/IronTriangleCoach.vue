<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'routes' | 'strong' | 'amount' | 'priority' | 'mixture' | 'removal' | 'calc'
const tab = ref<Tab>('routes')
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

/* ================= 例 1：铁三角转化路线 ================= */
const routeOptions: OptionItem[] = [
  { key: 'A', text: 'Fe → FeCl₂（加稀盐酸）' },
  { key: 'B', text: 'Fe → FeCl₃（加 Cl₂ 点燃）' },
  { key: 'C', text: 'Fe₂O₃ → Fe(OH)₃（加水）' },
  { key: 'D', text: 'FeCl₂ → FeCl₃（通入 Cl₂）' }
]
const routeC = makeChoice('C')
const routeList = [
  {
    key: 'fe-fe2',
    title: 'Fe → Fe²⁺',
    agent: '弱氧化剂：H⁺、Cu²⁺、S、I₂',
    eq: 'Fe + 2H⁺ = Fe²⁺ + H₂↑',
    note: 'Fe + 2HCl = FeCl₂ + H₂↑（稀盐酸）；Fe + CuSO₄ = FeSO₄ + Cu'
  },
  {
    key: 'fe-fe3',
    title: 'Fe → Fe³⁺',
    agent: '强氧化剂：Cl₂、Br₂、稀 HNO₃（酸过量）、O₂（点燃）',
    eq: '2Fe + 3Cl₂ =点燃= 2FeCl₃',
    note: 'Fe 与 Cl₂ 无论用量比如何，产物都是 FeCl₃'
  },
  {
    key: 'fe2-fe3',
    title: 'Fe²⁺ → Fe³⁺',
    agent: '氧化剂：Cl₂、O₂、H₂O₂、酸性 KMnO₄、稀 HNO₃',
    eq: '2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻',
    note: 'H₂O₂ 作氧化剂不引入杂质：2Fe²⁺ + H₂O₂ + 2H⁺ = 2Fe³⁺ + 2H₂O'
  },
  {
    key: 'fe3-fe2',
    title: 'Fe³⁺ → Fe²⁺',
    agent: '还原剂：Fe、Cu、I⁻、S²⁻、SO₂',
    eq: '2Fe³⁺ + Fe = 3Fe²⁺',
    note: 'Fe³⁺ + Cu：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺；Fe³⁺ + I⁻：2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂'
  },
  {
    key: 'fe3-fe',
    title: 'Fe³⁺ → Fe',
    agent: '高温还原：CO、Al（铝热）、H₂、C；Zn 过量置换',
    eq: 'Fe₂O₃ + 3CO =高温= 2Fe + 3CO₂',
    note: 'Zn 过量：2Fe³⁺ + 3Zn = 2Fe + 3Zn²⁺（先还原 Fe³⁺ 到 Fe²⁺，再置换出 Fe）'
  },
  {
    key: 'fe2-fe',
    title: 'Fe²⁺ → Fe',
    agent: '活泼金属置换：Zn、Al、Mg',
    eq: 'Fe²⁺ + Zn = Zn²⁺ + Fe',
    note: '不能用 K、Na 等极活泼金属（会先与水反应）'
  }
]
const routePick = ref('fe-fe2')
const routeCur = computed(() => routeList.find((r) => r.key === routePick.value)!)

/* ================= 例 2：强弱氧化剂与产物价态 ================= */
const strongOptions: OptionItem[] = [
  { key: 'A', text: 'Fe 与 Cl₂ 在点燃条件下反应生成 FeCl₃' },
  { key: 'B', text: 'Fe 与稀硫酸反应生成 Fe₂(SO₄)₃ 和 H₂' },
  { key: 'C', text: 'Fe 与过量稀硝酸反应最终生成 Fe³⁺' },
  { key: 'D', text: 'Fe 与 CuSO₄ 溶液反应生成 Fe₂(SO₄)₃ 和 Cu' }
]
const strongC = makeChoice('AC', true)
const strongCases = [
  {
    key: 'cl2',
    label: 'Fe + Cl₂',
    ox: '强氧化剂 Cl₂',
    product: 'FeCl₃（+3）',
    eq: '2Fe + 3Cl₂ =点燃= 2FeCl₃',
    note: '不论 Fe、Cl₂ 用量比如何，产物都是 FeCl₃'
  },
  {
    key: 's',
    label: 'Fe + S',
    ox: '弱氧化剂 S',
    product: 'FeS（+2）',
    eq: 'Fe + S =Δ= FeS',
    note: 'S 氧化性弱，只能把 Fe 氧化到 +2 价'
  },
  {
    key: 'hcl',
    label: 'Fe + 稀盐酸',
    ox: '弱氧化剂 H⁺',
    product: 'FeCl₂（+2）',
    eq: 'Fe + 2HCl = FeCl₂ + H₂↑',
    note: 'H⁺ 只能把 Fe 氧化到 +2 价'
  },
  {
    key: 'hno3',
    label: 'Fe + 过量稀硝酸',
    ox: '强氧化剂 HNO₃',
    product: 'Fe(NO₃)₃（+3）',
    eq: 'Fe + 4HNO₃(稀) = Fe(NO₃)₃ + NO↑ + 2H₂O',
    note: '酸过量生成 Fe³⁺；Fe 过量则最终生成 Fe²⁺'
  },
  {
    key: 'cuso4',
    label: 'Fe + CuSO₄',
    ox: '弱氧化剂 Cu²⁺',
    product: 'FeSO₄（+2）+ Cu',
    eq: 'Fe + Cu²⁺ = Fe²⁺ + Cu',
    note: '置换反应，Fe 只升到 +2 价'
  },
  {
    key: 'i2',
    label: 'Fe + I₂',
    ox: '弱氧化剂 I₂',
    product: 'FeI₂（+2）',
    eq: 'Fe + I₂ =Δ= FeI₂',
    note: 'Fe³⁺ 能氧化 I⁻，故 Fe 与 I₂ 不能生成 FeI₃'
  },
  {
    key: 'o2',
    label: 'Fe + O₂（点燃）',
    ox: 'O₂',
    product: 'Fe₃O₄（+2、+3）',
    eq: '3Fe + 2O₂ =点燃= Fe₃O₄',
    note: 'Fe₃O₄ 是纯净物，同时含 +2、+3 价铁'
  }
]
const strongPick = ref('cl2')
const strongCur = computed(() => strongCases.find((c) => c.key === strongPick.value)!)

/* ================= 例 3：Fe 与稀硝酸的“量”问题 ================= */
const AMT_HNO3 = 0.4
const amtFe = ref(0.1)
const amt = computed(() => {
  const f = amtFe.value
  const fmin = AMT_HNO3 / 4
  const fmax = (3 / 8) * AMT_HNO3
  if (f <= fmin + 1e-9) {
    return {
      fe3: f,
      fe2: 0,
      no: f,
      feLeft: 0,
      hno3Left: AMT_HNO3 - 4 * f,
      stage: '酸过量：产物为 Fe³⁺',
      eq: 'Fe + 4HNO₃(稀) = Fe(NO₃)₃ + NO↑ + 2H₂O'
    }
  }
  if (f >= fmax - 1e-9) {
    return {
      fe3: 0,
      fe2: fmax,
      no: AMT_HNO3 / 4,
      feLeft: f - fmax,
      hno3Left: 0,
      stage: 'Fe 过量：产物为 Fe²⁺，铁有剩余',
      eq: '3Fe + 8HNO₃(稀) = 3Fe(NO₃)₂ + 2NO↑ + 4H₂O'
    }
  }
  const fe3 = (3 * AMT_HNO3) / 4 - 2 * f
  const fe2 = f - fe3
  return {
    fe3,
    fe2,
    no: AMT_HNO3 / 4,
    feLeft: 0,
    hno3Left: 0,
    stage: '两者共存：Fe³⁺ 与 Fe²⁺ 都有',
    eq: '电子守恒：3n(Fe³⁺) + 2n(Fe²⁺) = 3n(NO)；n(Fe³⁺) + n(Fe²⁺) = n(Fe)'
  }
})
const amtMarkerX = computed(() => 60 + (amtFe.value / 0.2) * 520)
const amtOptions: OptionItem[] = [
  { key: 'A', text: '反应后溶液中 c(Fe²⁺) = 1.0 mol/L' },
  { key: 'B', text: '标准状况下生成 NO 的体积为 1.12 L' },
  { key: 'C', text: '反应后剩余铁粉 5.6 g' },
  { key: 'D', text: '反应后溶液中 c(NO₃⁻) = 2.0 mol/L' }
]
const amtC = makeChoice('B')

/* ================= 例 4：离子反应先后顺序 ================= */
const priProgress = ref(0)
const priPlaying = ref(false)
let priRaf = 0
let priLast = 0
const priClamp = (v: number) => Math.max(0, Math.min(1, v))
const priState = computed(() => {
  const p = priProgress.value
  const s1 = priClamp(p / 0.5)
  const s2 = priClamp((p - 0.5) / 0.5)
  const fe3 = 0.02 * (1 - s1)
  const fe2 = 0.03 * s1 + 0.01 * s2
  const feUsed = 0.01 * s1 + 0.01 * s2
  const cu2 = 0.02 - 0.01 * s2
  const cu = 0.01 * s2
  return { fe3, fe2, feUsed, cu2, cu, h: 0.02 }
})
const priFe3Dots = computed(() => Math.round(priState.value.fe3 / 0.005))
const priFe2Dots = computed(() => Math.round(priState.value.fe2 / 0.01))
const priCu2Dots = computed(() => Math.round(priState.value.cu2 / 0.01))
const priCuSolids = computed(() => Math.round(priState.value.cu / 0.01))
const priStage = computed(() => {
  const p = priProgress.value
  if (p <= 0) return '尚未加入铁粉'
  if (p < 0.5) return '第 1 步：Fe 先还原 Fe³⁺（2Fe³⁺ + Fe = 3Fe²⁺）'
  if (p < 1) return '第 2 步：Fe 置换 Cu²⁺（Cu²⁺ + Fe = Fe²⁺ + Cu）'
  return '铁粉已用完：Cu²⁺ 有剩余，H⁺ 未反应'
})
const priOptions: OptionItem[] = [
  { key: 'A', text: '反应开始时，Fe³⁺ 先被还原' },
  { key: 'B', text: '最终溶液中有 Fe²⁺ 0.04 mol' },
  { key: 'C', text: '最终剩余 Cu²⁺ 0.01 mol' },
  { key: 'D', text: '反应过程中有 H₂ 放出' }
]
const priC = makeChoice('ABC', true)
function stopPri() {
  priPlaying.value = false
  if (priRaf) cancelAnimationFrame(priRaf)
  priRaf = 0
  priLast = 0
}
function priReset() {
  stopPri()
  priProgress.value = 0
}
function priTick(now: number) {
  if (!priPlaying.value) return
  if (!priLast) priLast = now
  const dt = Math.min(0.06, (now - priLast) / 1000)
  priLast = now
  priProgress.value += scalePlaybackDelta(dt * 0.28, playbackSpeed.value)
  if (priProgress.value >= 1) {
    priProgress.value = 1
    stopPri()
    return
  }
  priRaf = requestAnimationFrame(priTick)
}
function priToggle() {
  if (priPlaying.value) {
    stopPri()
    return
  }
  if (priProgress.value >= 1) priProgress.value = 0
  priPlaying.value = true
  priLast = 0
  priRaf = requestAnimationFrame(priTick)
}

/* ================= 例 5：Fe + Fe₂O₃ 溶于盐酸 ================= */
const mixOptions: OptionItem[] = [
  { key: 'A', text: 'n(Fe) = n(Fe₂O₃)' },
  { key: 'B', text: 'n(Fe) < n(Fe₂O₃)' },
  { key: 'C', text: 'n(Fe) > n(Fe₂O₃)' },
  { key: 'D', text: '无法确定' }
]
const mixC = makeChoice('C')
const mixFe = ref(0.1)
const MIX_OX = 0.1
const mixRes = computed(() => {
  const nFe = mixFe.value
  const fe3Need = 2 * MIX_OX
  if (nFe <= MIX_OX + 1e-9) {
    const fe3 = fe3Need - 2 * nFe
    return {
      fe3,
      fe2: 3 * nFe,
      h2: 0,
      kscn: fe3 > 1e-9 ? '变血红色' : '不变红色',
      color: fe3 > 1e-9 ? '棕黄色' : '浅绿色',
      note:
        nFe < MIX_OX - 1e-9
          ? 'Fe 不足：Fe³⁺ 有剩余，滴加 KSCN 溶液变血红色'
          : '恰好完全反应：Fe 全部用于还原 Fe³⁺，KSCN 不变红，无气体'
    }
  }
  return {
    fe3: 0,
    fe2: 3 * MIX_OX + (nFe - MIX_OX),
    h2: nFe - MIX_OX,
    kscn: '不变红色',
    color: '浅绿色',
    note: 'Fe 过量：Fe³⁺ 全部被还原；多余的 Fe 与 H⁺ 反应放出 H₂'
  }
})
const mixGreen = computed(() => mixRes.value.color === '浅绿色')

/* ================= 例 6：离子检验与除杂 ================= */
const removalOptions: OptionItem[] = [
  { key: 'A', text: '滴加 KSCN 溶液，若变血红色，说明已部分变质' },
  { key: 'B', text: '滴加 NaOH 溶液，立即产生红褐色沉淀' },
  { key: 'C', text: '通入足量 Cl₂ 后滴加 KSCN 溶液，变血红色' },
  { key: 'D', text: '加入过量铁粉，振荡后滴加 KSCN 溶液，不变红色' }
]
const removalC = makeChoice('A')
const removalCases = [
  {
    key: 'fecl2-fecl3',
    label: 'FeCl₂ 溶液（含 FeCl₃）',
    reagent: '加入过量铁粉，充分反应后过滤',
    eq: '2Fe³⁺ + Fe = 3Fe²⁺',
    why: '铁粉把 Fe³⁺ 还原为 Fe²⁺，过量铁粉过滤除去，不引入新杂质'
  },
  {
    key: 'fecl3-fecl2',
    label: 'FeCl₃ 溶液（含 FeCl₂）',
    reagent: '通入适量 Cl₂（或加入适量 H₂O₂）',
    eq: '2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻',
    why: '把 Fe²⁺ 氧化为 Fe³⁺；必须"适量"，Cl₂ 过量会引入新杂质'
  },
  {
    key: 'fecl2-cucl2',
    label: 'FeCl₂ 溶液（含 CuCl₂）',
    reagent: '加入过量铁粉，充分反应后过滤',
    eq: 'Cu²⁺ + Fe = Fe²⁺ + Cu',
    why: '铁置换出铜，过滤除去 Cu 和剩余铁粉'
  },
  {
    key: 'fe-al',
    label: '铁粉（含铝粉）',
    reagent: '加入过量 NaOH 溶液，充分反应后过滤',
    eq: '2Al + 2OH⁻ + 2H₂O = 2AlO₂⁻ + 3H₂↑',
    why: 'Al 能与 NaOH 溶液反应而 Fe 不反应，过滤、洗涤、干燥得铁粉'
  }
]
const removalPick = ref('fecl2-fecl3')
const removalCur = computed(() => removalCases.find((c) => c.key === removalPick.value)!)

/* ================= 例 7：铁三角计算（守恒法） ================= */
const calcOptions: OptionItem[] = [
  { key: 'A', text: '反应后溶液中有 Fe²⁺ 和 Fe³⁺' },
  { key: 'B', text: '标准状况下生成 NO 2.24 L' },
  { key: 'C', text: '反应后剩余铁粉 1.4 g' },
  { key: 'D', text: '反应中转移电子 0.4 mol' }
]
const calcC = makeChoice('B')
const calcCases = [
  {
    key: 'excess',
    label: '100 mL 2 mol/L HNO₃ + 5.6 g Fe',
    nHno3: 0.2,
    nFe: 0.1,
    fe3: 0,
    fe2: 0.075,
    no: 0.05,
    feLeft: 0.025,
    cNo3: 1.5,
    desc: 'n(Fe) : n(HNO₃) = 1:2 > 3:8 → Fe 过量，产物为 Fe²⁺，铁有剩余'
  },
  {
    key: 'exact',
    label: '200 mL 2 mol/L HNO₃ + 5.6 g Fe',
    nHno3: 0.4,
    nFe: 0.1,
    fe3: 0.1,
    fe2: 0,
    no: 0.1,
    feLeft: 0,
    cNo3: 1.5,
    desc: 'n(Fe) : n(HNO₃) = 1:4 → 酸恰好足量，产物为 Fe³⁺，无铁剩余'
  }
]
const calcPick = ref('excess')
const calcCur = computed(() => calcCases.find((c) => c.key === calcPick.value)!)

watch(tab, () => {
  stopPri()
})
onBeforeUnmount(() => {
  stopPri()
})
</script>

<template>
  <div class="player coach iron-coach">
    <div class="head">
      <span class="title">铁三角 · 高考常考例题精讲</span>
      <span class="sub">转化路线、强弱氧化剂、量的问题、反应先后顺序、Fe₂O₃ 混合物、检验除杂与守恒计算</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'routes' }" @click="tab = 'routes'">例 1 · 转化路线</button>
      <button :class="{ on: tab === 'strong' }" @click="tab = 'strong'">例 2 · 强弱氧化剂</button>
      <button :class="{ on: tab === 'amount' }" @click="tab = 'amount'">例 3 · 量的问题</button>
      <button :class="{ on: tab === 'priority' }" @click="tab = 'priority'">例 4 · 先后顺序</button>
      <button :class="{ on: tab === 'mixture' }" @click="tab = 'mixture'">例 5 · Fe + Fe₂O₃</button>
      <button :class="{ on: tab === 'removal' }" @click="tab = 'removal'">例 6 · 检验与除杂</button>
      <button :class="{ on: tab === 'calc' }" @click="tab = 'calc'">例 7 · 守恒计算</button>
    </div>

    <!-- ============ 例 1：转化路线 ============ -->
    <template v-if="tab === 'routes'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 1（铁三角转化）</b>下列物质间的转化，<b>不能</b>通过一步反应实现的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in routeOptions"
            :key="o.key"
            :class="{ on: routeC.sel.includes(o.key) }"
            @click="routeC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="routeC.submit">提交答案</button>
          <span v-if="routeC.checked" class="verdict" :class="routeC.ok ? 'ok' : 'bad'">
            {{ routeC.ok ? '回答正确：C' : '再想一想：Fe₂O₃ 能溶于水吗？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="r in routeList"
          :key="r.key"
          :class="{ on: routePick === r.key }"
          @click="routePick = r.key"
        >
          {{ r.title }}
        </button>
      </div>

      <svg viewBox="0 0 640 230" role="img" aria-label="铁三角转化关系图">
        <line
          x1="292"
          y1="74"
          x2="184"
          y2="158"
          class="it-edge"
          :class="{ 'it-edge-on': routePick === 'fe-fe2' }"
        />
        <line
          x1="348"
          y1="74"
          x2="456"
          y2="158"
          class="it-edge"
          :class="{ 'it-edge-on': routePick === 'fe-fe3' }"
        />
        <line
          x1="190"
          y1="196"
          x2="450"
          y2="196"
          class="it-edge"
          :class="{ 'it-edge-on': routePick === 'fe2-fe3' || routePick === 'fe3-fe2' }"
        />
        <text x="196" y="104" class="it-label" text-anchor="end">Fe ⇌ Fe²⁺</text>
        <text x="444" y="104" class="it-label" text-anchor="start">Fe ⇌ Fe³⁺</text>
        <text x="320" y="218" class="it-label" text-anchor="middle">Fe²⁺ ⇌ Fe³⁺</text>
        <circle cx="320" cy="52" r="26" class="it-node-fe" />
        <text x="320" y="57" class="it-node-text" text-anchor="middle">Fe</text>
        <text x="320" y="16" class="it-label" text-anchor="middle">0 价</text>
        <circle cx="160" cy="180" r="26" class="it-node-fe2" />
        <text x="160" y="185" class="it-node-text" text-anchor="middle">Fe²⁺</text>
        <text x="160" y="146" class="it-label" text-anchor="middle">+2 价</text>
        <circle cx="480" cy="180" r="26" class="it-node-fe3" />
        <text x="480" y="185" class="it-node-text" text-anchor="middle">Fe³⁺</text>
        <text x="480" y="146" class="it-label" text-anchor="middle">+3 价</text>
      </svg>

      <div class="readout">
        <span>转化：{{ routeCur.title }}</span>
        <span>{{ routeCur.agent }}</span>
      </div>
      <div class="formula">{{ routeCur.eq }}</div>
      <div class="row">
        <b>补充</b>
        <span>{{ routeCur.note }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="routeC.checked ? (routeC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C。Fe + 2HCl = FeCl₂ + H₂↑，A 能一步实现；2Fe + 3Cl₂ =点燃= 2FeCl₃，B 能；Fe₂O₃ 不溶于水也不与水反应，不能一步生成 Fe(OH)₃，C 不能；2FeCl₂ + Cl₂ = 2FeCl₃，D 能。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>判断"一步能否实现"先看价态是否改变：价态不变想"类别通性"（酸、碱、盐、氧化物），价态改变想"氧化剂/还原剂强弱"；氧化物到碱只有对应的可溶性碱的氧化物（如 Na₂O、CaO）能与水直接反应。</span>
      </div>
    </template>

    <!-- ============ 例 2：强弱氧化剂 ============ -->
    <template v-if="tab === 'strong'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 2（强弱氧化剂与产物 · 多选）</b>下列有关铁及其化合物的说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in strongOptions"
            :key="o.key"
            :class="{ on: strongC.sel.includes(o.key) }"
            @click="strongC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="strongC.submit">提交答案</button>
          <span v-if="strongC.checked" class="verdict" :class="strongC.ok ? 'ok' : 'bad'">
            {{ strongC.ok ? '回答正确：AC' : '再想一想：H⁺、Cu²⁺ 是弱氧化剂，只能把 Fe 氧化到 +2 价' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in strongCases"
          :key="c.key"
          :class="{ on: strongPick === c.key }"
          @click="strongPick = c.key"
        >
          {{ c.label }}
        </button>
      </div>
      <div class="readout">
        <span>氧化剂：{{ strongCur.ox }}</span>
        <span>产物：{{ strongCur.product }}</span>
      </div>
      <div class="formula">{{ strongCur.eq }}</div>
      <div class="row">
        <b>要点</b>
        <span>{{ strongCur.note }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="strongC.checked ? (strongC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>AC。A 对：Cl₂ 是强氧化剂，Fe 与 Cl₂ 点燃生成 FeCl₃；B 错：稀硫酸中 H⁺ 是弱氧化剂，生成 FeSO₄ 和 H₂；C 对：稀硝酸是强氧化剂，酸过量时 Fe 被氧化为 Fe³⁺；D 错：Cu²⁺ 是弱氧化剂，Fe 与 CuSO₄ 反应生成 FeSO₄ 和 Cu。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe 与 Cl₂ 无论谁过量都生成 FeCl₃，但 Fe 与稀硝酸要看"量"：酸过量生成 Fe³⁺，Fe 过量最终生成 Fe²⁺；Fe 与 I₂ 只生成 FeI₂。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>判断产物价态抓两条：① 氧化剂越强，Fe 被氧化到的价态越高；② 弱氧化剂（H⁺、S、I₂、Cu²⁺）只能把 Fe 氧化到 +2 价，强氧化剂（Cl₂、Br₂、稀 HNO₃）可氧化到 +3 价。</span>
      </div>
    </template>

    <!-- ============ 例 3：量的问题 ============ -->
    <template v-if="tab === 'amount'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 3（Fe 与稀 HNO₃ 的"量"问题）</b>向 100 mL 2 mol/L 稀硝酸中加入 5.6 g 铁粉，充分反应。<br />
          （1）求生成 NO 的物质的量及标准状况下的体积；（2）求溶液中 Fe²⁺、Fe³⁺ 的物质的量；（3）求剩余铁粉的质量；（4）求溶液中 NO₃⁻ 的物质的量浓度。（M(Fe)=56 g/mol）<br />
          <b>自测：</b>下列关于该反应的说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in amtOptions"
            :key="o.key"
            :class="{ on: amtC.sel.includes(o.key) }"
            @click="amtC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="amtC.submit">提交答案</button>
          <span v-if="amtC.checked" class="verdict" :class="amtC.ok ? 'ok' : 'bad'">
            {{ amtC.ok ? '回答正确：B' : '先算 n(Fe) 与 n(HNO₃) 之比，再判断“量”' }}
          </span>
        </div>
      </div>

      <div class="sliders">
        <label>
          <span>n(HNO₃) 固定 0.4 mol（200 mL 2 mol/L），n(Fe) = {{ amtFe.toFixed(2) }} mol</span>
          <input v-model.number="amtFe" type="range" min="0" max="0.2" step="0.01" />
        </label>
      </div>

      <svg viewBox="0 0 640 130" role="img" aria-label="Fe 与稀硝酸反应产物随铁量变化示意">
        <rect x="60" y="40" width="260" height="34" rx="6" class="it-zone-fe3" />
        <rect x="320" y="40" width="130" height="34" rx="6" class="it-zone-both" />
        <rect x="450" y="40" width="130" height="34" rx="6" class="it-zone-fe2" />
        <text x="190" y="62" class="it-zone-text" text-anchor="middle">Fe³⁺ 为主</text>
        <text x="385" y="62" class="it-zone-text" text-anchor="middle">Fe³⁺ + Fe²⁺</text>
        <text x="515" y="62" class="it-zone-text" text-anchor="middle">Fe²⁺ 为主</text>
        <text x="60" y="98" class="it-label" text-anchor="middle">0.00</text>
        <text x="320" y="98" class="it-label" text-anchor="middle">0.10（1:4）</text>
        <text x="450" y="98" class="it-label" text-anchor="middle">0.15（3:8）</text>
        <text x="580" y="98" class="it-label" text-anchor="middle">0.20</text>
        <circle :cx="amtMarkerX" cy="57" r="9" class="it-marker" />
        <line :x1="amtMarkerX" y1="30" :x2="amtMarkerX" y2="86" class="it-marker-line" />
      </svg>

      <div class="readout">
        <span>n(Fe³⁺) = {{ amt.fe3.toFixed(3) }} mol</span>
        <span>n(Fe²⁺) = {{ amt.fe2.toFixed(3) }} mol</span>
        <span>n(NO) = {{ amt.no.toFixed(3) }} mol</span>
        <span>剩余 Fe = {{ amt.feLeft.toFixed(3) }} mol</span>
        <span>剩余 HNO₃ = {{ amt.hno3Left.toFixed(3) }} mol</span>
      </div>
      <div class="row">
        <b>当前阶段</b>
        <span>{{ amt.stage }}。{{ amt.eq }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="amtC.checked ? (amtC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>B。n(Fe)=5.6÷56=0.1 mol，n(HNO₃)=0.1 L×2 mol/L=0.2 mol，n(Fe):n(HNO₃)=1:2 > 3:8，Fe 过量，按 3Fe + 8HNO₃ = 3Fe(NO₃)₂ + 2NO↑ + 4H₂O 计算：n(NO)=0.2×2/8=0.05 mol，标况下 V=0.05×22.4=1.12 L，B 正确。</span>
      </div>
      <div class="row">
        <b>第（2）（3）（4）问</b>
        <span>由方程式，0.2 mol HNO₃ 消耗 Fe 0.075 mol，生成 Fe²⁺ 0.075 mol，Fe³⁺ 为 0；剩余 Fe 0.1−0.075=0.025 mol，质量 0.025×56=1.4 g；n(NO₃⁻)=n(HNO₃)−n(NO)=0.2−0.05=0.15 mol，c(NO₃⁻)=0.15÷0.1=1.5 mol/L。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>不能只看"铁粉 5.6 g"就按 Fe 完全反应算；必须先比较 n(Fe) 与 n(HNO₃) 的比例：≤1:4 生成 Fe³⁺，≥3:8 生成 Fe²⁺，介于两者之间两者共存。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>"量"的问题三步：① 算 n(Fe) 与 n(HNO₃) 的比值，定产物价态；② 酸为限量时按酸算 NO（n(NO)=n(HNO₃)/4）；③ 用电子守恒或元素守恒求 Fe²⁺、Fe³⁺、NO₃⁻。</span>
      </div>
    </template>

    <!-- ============ 例 4：离子反应先后顺序 ============ -->
    <template v-if="tab === 'priority'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 4（离子反应先后顺序 · 多选）</b>某混合溶液中含有 Fe³⁺ 0.02 mol、Cu²⁺ 0.02 mol、H⁺ 0.02 mol。向其中加入 0.02 mol 铁粉，充分反应。下列说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in priOptions"
            :key="o.key"
            :class="{ on: priC.sel.includes(o.key) }"
            @click="priC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="priC.submit">提交答案</button>
          <span v-if="priC.checked" class="verdict" :class="priC.ok ? 'ok' : 'bad'">
            {{ priC.ok ? '回答正确：ABC' : '想一想：氧化性 Fe³⁺ > Cu²⁺ > H⁺，铁粉优先和谁反应？' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 230" role="img" aria-label="铁粉与 Fe³⁺、Cu²⁺、H⁺ 混合溶液的先后反应动画">
        <rect x="70" y="40" width="500" height="150" rx="14" class="it-beaker" />
        <g v-for="i in priFe3Dots" :key="'fe3' + i">
          <circle :cx="110 + (i - 1) * 42" cy="74" r="15" class="it-ion-amber" />
          <text :x="110 + (i - 1) * 42" y="79" class="it-ion-text" text-anchor="middle">Fe³⁺</text>
        </g>
        <g v-for="i in priCu2Dots" :key="'cu2' + i">
          <circle :cx="110 + (i - 1) * 42" cy="118" r="15" class="it-ion-blue" />
          <text :x="110 + (i - 1) * 42" y="123" class="it-ion-text" text-anchor="middle">Cu²⁺</text>
        </g>
        <g v-for="i in 2" :key="'h' + i">
          <circle :cx="340 + (i - 1) * 42" cy="118" r="15" class="it-ion-green" />
          <text :x="340 + (i - 1) * 42" y="123" class="it-ion-text" text-anchor="middle">H⁺</text>
        </g>
        <g v-for="i in priFe2Dots" :key="'fe2' + i">
          <circle :cx="110 + (i - 1) * 42" cy="160" r="15" class="it-ion-teal" />
          <text :x="110 + (i - 1) * 42" y="165" class="it-ion-text" text-anchor="middle">Fe²⁺</text>
        </g>
        <g v-for="i in priCuSolids" :key="'cu' + i">
          <circle :cx="500 + (i - 1) * 40" cy="160" r="14" class="it-cu-solid" />
          <text :x="500 + (i - 1) * 40" y="165" class="it-ion-text" text-anchor="middle">Cu</text>
        </g>
        <text x="86" y="212" class="it-label">溶液中的离子随反应进行变化（Fe³⁺ → Cu²⁺ → H⁺）</text>
      </svg>

      <div class="readout">
        <span>进度：{{ (priProgress * 100).toFixed(0) }}%</span>
        <span>n(Fe³⁺) = {{ priState.fe3.toFixed(3) }} mol</span>
        <span>n(Cu²⁺) = {{ priState.cu2.toFixed(3) }} mol</span>
        <span>n(Fe²⁺) = {{ priState.fe2.toFixed(3) }} mol</span>
        <span>n(Fe 已反应) = {{ priState.feUsed.toFixed(3) }} mol</span>
        <span>n(H⁺) = {{ priState.h.toFixed(3) }} mol</span>
      </div>
      <div class="picks">
        <button @click="priToggle">{{ priPlaying ? '⏸ 暂停' : '▶ 播放反应过程' }}</button>
        <button @click="priReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="verdict">{{ priStage }}</span>
      </div>
      <div class="formula">氧化性：Fe³⁺ > Cu²⁺ > H⁺；2Fe³⁺ + Fe = 3Fe²⁺ → Cu²⁺ + Fe = Fe²⁺ + Cu → Fe + 2H⁺ = Fe²⁺ + H₂↑</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="priC.checked ? (priC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>ABC。A 对：Fe³⁺ 氧化性最强，先被还原；B 对：0.02 mol Fe³⁺ 消耗 Fe 0.01 mol，生成 Fe²⁺ 0.03 mol；余下 0.01 mol Fe 置换 Cu²⁺ 0.01 mol，又生成 Fe²⁺ 0.01 mol，共 0.04 mol；C 对：Cu²⁺ 原有 0.02 mol，反应 0.01 mol，剩余 0.01 mol；D 错：铁粉已全部用完，没有铁再与 H⁺ 反应，不产生 H₂。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>写离子方程式时不要把 0.02 mol 铁全部分配给 H⁺；必须先判断前一步是否把 Fe 消耗完。只有 Fe 足量（或前两步反应完还有剩余）才会与 H⁺ 反应放出 H₂。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>先后顺序问题：① 排出氧化性（或还原性）强弱顺序；② 按顺序逐段计算，前一步把 Fe 用完则后面的反应不发生；③ 每段用离子方程式计量关系与元素、电荷守恒检查。</span>
      </div>
    </template>

    <!-- ============ 例 5：Fe + Fe₂O₃ 溶于盐酸 ============ -->
    <template v-if="tab === 'mixture'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 5（Fe 与 Fe₂O₃ 混合物）</b>将 Fe 和 Fe₂O₃ 的混合物溶于足量稀盐酸，充分反应后滴加 KSCN 溶液。固定 Fe₂O₃ 为 0.1 mol（16 g），调节 Fe 的物质的量，观察现象。<br />
          <b>自测：</b>若 KSCN 溶液不变红且有气体生成，则混合物中 n(Fe) 与 n(Fe₂O₃) 的关系是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in mixOptions"
            :key="o.key"
            :class="{ on: mixC.sel.includes(o.key) }"
            @click="mixC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="mixC.submit">提交答案</button>
          <span v-if="mixC.checked" class="verdict" :class="mixC.ok ? 'ok' : 'bad'">
            {{ mixC.ok ? '回答正确：C' : '再想一想：有气体说明 Fe 先还原完 Fe³⁺ 后仍有剩余' }}
          </span>
        </div>
      </div>

      <div class="sliders">
        <label>
          <span>n(Fe₂O₃) 固定 0.1 mol（16 g），n(Fe) = {{ mixFe.toFixed(2) }} mol</span>
          <input v-model.number="mixFe" type="range" min="0" max="0.2" step="0.01" />
        </label>
      </div>

      <svg viewBox="0 0 640 210" role="img" aria-label="Fe 与 Fe₂O₃ 溶于盐酸后的溶液颜色与 KSCN 现象">
        <path d="M 250 26 L 250 112 L 205 178 Q 200 194 218 194 L 422 194 Q 440 194 435 178 L 390 112 L 390 26" class="it-beaker" />
        <line x1="238" y1="20" x2="402" y2="20" class="it-beaker" />
        <rect
          x="212"
          y="130"
          width="216"
          height="58"
          rx="10"
          class="it-solution"
          :class="mixGreen ? 'it-sol-green' : 'it-sol-yellow'"
        />
        <text x="320" y="164" class="it-solution-text" text-anchor="middle">{{ mixRes.color }}溶液</text>
        <line x1="250" y1="118" x2="390" y2="118" class="it-beaker" />
        <text x="470" y="80" class="it-label">KSCN 现象</text>
        <text x="470" y="108" class="it-kscn" :class="{ 'it-kscn-red': !mixGreen }">{{ mixRes.kscn }}</text>
        <text x="470" y="144" class="it-label">n(Fe³⁺) 剩余 {{ mixRes.fe3.toFixed(3) }} mol</text>
        <text x="470" y="168" class="it-label">n(H₂) = {{ mixRes.h2.toFixed(3) }} mol</text>
      </svg>

      <div class="readout">
        <span>n(Fe³⁺) = {{ mixRes.fe3.toFixed(3) }} mol</span>
        <span>n(Fe²⁺) = {{ mixRes.fe2.toFixed(3) }} mol</span>
        <span>n(H₂) = {{ mixRes.h2.toFixed(3) }} mol</span>
        <span>KSCN：{{ mixRes.kscn }}</span>
        <span>溶液颜色：{{ mixRes.color }}</span>
      </div>
      <div class="row">
        <b>当前现象</b>
        <span>{{ mixRes.note }}。</span>
      </div>
      <div class="formula">Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O；Fe + 2Fe³⁺ = 3Fe²⁺；Fe + 2H⁺ = Fe²⁺ + H₂↑</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="mixC.checked ? (mixC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C。KSCN 不变红说明 Fe³⁺ 全部被还原，n(Fe) ≥ n(Fe₂O₃)；又有气体（H₂）生成，说明还原 Fe³⁺ 后 Fe 还有剩余，与 H⁺ 反应，故 n(Fe) > n(Fe₂O₃)，选 C。</span>
      </div>
      <div class="row">
        <b>典型计算</b>
        <span>若 Fe 与 Fe₂O₃ 混合物共 21.6 g，加足量稀盐酸后无气体产生、KSCN 不变红，设 n(Fe)=x、n(Fe₂O₃)=y：Fe³⁺ 恰被完全还原得 x=y，又 56x+160y=21.6，解得 x=y=0.1 mol，即 Fe 5.6 g、Fe₂O₃ 16 g；溶液中 Fe²⁺ 为 0.3 mol（总反应 Fe + Fe₂O₃ + 6HCl = 3FeCl₂ + 3H₂O）。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>抓住"KSCN 不变红"⇔ 无 Fe³⁺ ⇔ Fe 至少足量（n(Fe) ≥ n(Fe₂O₃)）；再看"有无气体"区分恰好反应（n(Fe)=n(Fe₂O₃)）与 Fe 过量（n(Fe)>n(Fe₂O₃)）。</span>
      </div>
    </template>

    <!-- ============ 例 6：检验与除杂 ============ -->
    <template v-if="tab === 'removal'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 6（离子检验与除杂）</b>要证明某 FeCl₂ 溶液已部分变质（含 Fe³⁺），最简便的方法是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in removalOptions"
            :key="o.key"
            :class="{ on: removalC.sel.includes(o.key) }"
            @click="removalC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="removalC.submit">提交答案</button>
          <span v-if="removalC.checked" class="verdict" :class="removalC.ok ? 'ok' : 'bad'">
            {{ removalC.ok ? '回答正确：A' : '想一想：Fe³⁺ 的特征检验试剂是什么？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in removalCases"
          :key="c.key"
          :class="{ on: removalPick === c.key }"
          @click="removalPick = c.key"
        >
          {{ c.label }}
        </button>
      </div>
      <div class="readout">
        <span>除杂对象：{{ removalCur.label }}</span>
        <span>试剂：{{ removalCur.reagent }}</span>
      </div>
      <div class="formula">{{ removalCur.eq }}</div>
      <div class="row">
        <b>为什么</b>
        <span>{{ removalCur.why }}。</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="removalC.checked ? (removalC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>A。取少量溶液滴加 KSCN 溶液，若变血红色说明含 Fe³⁺，即已部分变质，操作最简便、现象明显。B 中 Fe²⁺ 也会产生白色沉淀并逐渐变色，现象不直接；C 中通入 Cl₂ 会把原来的 Fe²⁺ 也氧化为 Fe³⁺，无法说明原溶液含 Fe³⁺；D 中铁粉会把 Fe³⁺ 还原，KSCN 不变红不能证明原溶液不含 Fe³⁺。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>检验 Fe²⁺ 时要"先加 KSCN 不变色，再加氯水（或 H₂O₂）变红"，顺序不能颠倒；除杂时试剂要"过量"（把杂质除尽）且"易分离"（过滤），或"适量"（不引入新杂质）。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>Fe³⁺ 检验用 KSCN（特征红色）；Fe²⁺ 检验抓"先排除 Fe³⁺ + 再氧化 + 变红"；除杂抓"不引入新杂质、不减少主要物质、易分离"三原则，优先选只与杂质反应的试剂。</span>
      </div>
    </template>

    <!-- ============ 例 7：守恒计算 ============ -->
    <template v-if="tab === 'calc'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 7（铁三角守恒计算）</b>向 100 mL 2 mol/L 稀硝酸中加入 5.6 g 铁粉，充分反应。<br />
          （1）生成 NO 的物质的量和标准状况下体积；（2）溶液中 Fe²⁺、Fe³⁺ 的物质的量；（3）剩余铁粉的质量；（4）溶液中 NO₃⁻ 的物质的量浓度。<br />
          <b>自测：</b>若改为向 200 mL 2 mol/L 稀硝酸中加入 5.6 g 铁粉，下列说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in calcOptions"
            :key="o.key"
            :class="{ on: calcC.sel.includes(o.key) }"
            @click="calcC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="calcC.submit">提交答案</button>
          <span v-if="calcC.checked" class="verdict" :class="calcC.ok ? 'ok' : 'bad'">
            {{ calcC.ok ? '回答正确：B' : '先算 n(Fe):n(HNO₃)：1:4 恰好生成 Fe³⁺' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in calcCases"
          :key="c.key"
          :class="{ on: calcPick === c.key }"
          @click="calcPick = c.key"
        >
          {{ c.label }}
        </button>
      </div>
      <div class="readout">
        <span>n(Fe) = {{ calcCur.nFe }} mol</span>
        <span>n(HNO₃) = {{ calcCur.nHno3 }} mol</span>
        <span>n(Fe³⁺) = {{ calcCur.fe3 }} mol</span>
        <span>n(Fe²⁺) = {{ calcCur.fe2 }} mol</span>
        <span>n(NO) = {{ calcCur.no }} mol</span>
        <span>剩余 Fe = {{ calcCur.feLeft }} mol</span>
        <span>c(NO₃⁻) = {{ calcCur.cNo3 }} mol/L</span>
      </div>
      <div class="row">
        <b>判断</b>
        <span>{{ calcCur.desc }}。</span>
      </div>
      <div class="formula">电子守恒：3n(Fe³⁺) + 2n(Fe²⁺) = 3n(NO)；元素守恒：n(NO₃⁻) = n(HNO₃) − n(NO)</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="calcC.checked ? (calcC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>B。n(Fe)=0.1 mol，n(HNO₃)=0.4 mol，n(Fe):n(HNO₃)=1:4，按 Fe + 4HNO₃ = Fe(NO₃)₃ + NO↑ + 2H₂O 恰好完全反应：生成 Fe³⁺ 0.1 mol、NO 0.1 mol（标况 2.24 L），转移电子 0.3 mol，无铁剩余，选 B。</span>
      </div>
      <div class="row">
        <b>第（1）～（4）问</b>
        <span>100 mL 2 mol/L HNO₃ 为 0.2 mol，与 0.1 mol Fe 之比为 1:2 > 3:8，Fe 过量。按 3Fe + 8HNO₃ = 3Fe(NO₃)₂ + 2NO↑ + 4H₂O：n(NO)=0.05 mol，标况 V=1.12 L；n(Fe²⁺)=0.075 mol，n(Fe³⁺)=0；剩余 Fe 0.025 mol，质量 1.4 g；n(NO₃⁻)=0.2−0.05=0.15 mol，c(NO₃⁻)=1.5 mol/L。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>用电子守恒时要注意 Fe 的产物价态（+2 或 +3）对应失 2e⁻ 或 3e⁻；算 NO₃⁻ 时别忘了被还原为 NO 的那部分硝酸根已经离开溶液。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>铁三角计算优先用守恒：① 电子守恒（Fe 失 = HNO₃/Cl₂ 得）；② 元素守恒（Fe、N 原子）；③ 电荷守恒（求 c(NO₃⁻)）；必要时再用"量"的比例确定产物价态。</span>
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
  color: #94a3b8;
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
svg .it-edge {
  stroke: #475569;
  stroke-width: 2;
}
svg .it-edge-on {
  stroke: #38bdf8;
  stroke-width: 4;
}
svg .it-label {
  fill: #94a3b8;
  font-size: 12px;
}
svg .it-node-fe {
  fill: #2563eb;
  stroke: #bfdbfe;
  stroke-width: 1.5;
}
svg .it-node-fe2 {
  fill: #16a34a;
  stroke: #bbf7d0;
  stroke-width: 1.5;
}
svg .it-node-fe3 {
  fill: #d97706;
  stroke: #fde68a;
  stroke-width: 1.5;
}
svg .it-node-text {
  fill: #ffffff;
  font-size: 14px;
  font-weight: 700;
}
svg .it-zone-fe3 {
  fill: #172554;
  stroke: #3b82f6;
}
svg .it-zone-both {
  fill: #451a03;
  stroke: #f59e0b;
}
svg .it-zone-fe2 {
  fill: #052e16;
  stroke: #22c55e;
}
svg .it-zone-text {
  fill: #e2e8f0;
  font-size: 13px;
}
svg .it-marker {
  fill: #fbbf24;
  stroke: #ffffff;
  stroke-width: 1.5;
}
svg .it-marker-line {
  stroke: #fbbf24;
  stroke-width: 1.5;
  stroke-dasharray: 4 3;
}
svg .it-beaker {
  fill: none;
  stroke: #64748b;
  stroke-width: 3;
}
svg .it-ion-amber {
  fill: #d97706;
  stroke: #fde68a;
  stroke-width: 1.5;
}
svg .it-ion-blue {
  fill: #2563eb;
  stroke: #bfdbfe;
  stroke-width: 1.5;
}
svg .it-ion-green {
  fill: #16a34a;
  stroke: #bbf7d0;
  stroke-width: 1.5;
}
svg .it-ion-teal {
  fill: #0d9488;
  stroke: #99f6e4;
  stroke-width: 1.5;
}
svg .it-ion-text {
  fill: #ffffff;
  font-size: 11px;
  font-weight: 700;
}
svg .it-cu-solid {
  fill: #b45309;
  stroke: #fcd34d;
  stroke-width: 1.5;
}
svg .it-solution {
  stroke-width: 1.5;
}
svg .it-solution-text {
  fill: #ffffff;
  font-size: 13px;
  font-weight: 700;
}
svg .it-sol-yellow {
  fill: #854d0e;
  stroke: #fbbf24;
}
svg .it-sol-green {
  fill: #14532d;
  stroke: #86efac;
}
svg .it-kscn {
  fill: #94a3b8;
  font-size: 14px;
  font-weight: 700;
}
svg .it-kscn-red {
  fill: #f87171;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 330px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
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
