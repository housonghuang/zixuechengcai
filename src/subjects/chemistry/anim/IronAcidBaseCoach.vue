<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'valence' | 'oxides' | 'hydroxides' | 'redox' | 'removal' | 'storage' | 'calc'
const tab = ref<Tab>('valence')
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

/* ================= 例 1：价类二维图 ================= */
interface VCell {
  key: string
  label: string
  info: string
}
const valenceGrid: (VCell | null)[][] = [
  [
    { key: 'fe', label: 'Fe', info: '0 价单质：银白色金属，有还原性；与强氧化剂（Cl₂、稀 HNO₃ 过量）生成 Fe³⁺，与弱氧化剂（H⁺、Cu²⁺、S、I₂）生成 Fe²⁺。' },
    null,
    null,
    null
  ],
  [
    null,
    { key: 'feo', label: 'FeO', info: 'FeO：黑色粉末，碱性氧化物；FeO + 2H⁺ = Fe²⁺ + H₂O；不稳定，6FeO + O₂ =Δ= 2Fe₃O₄。' },
    { key: 'feoh2', label: 'Fe(OH)₂', info: 'Fe(OH)₂：白色难溶固体，弱碱；Fe(OH)₂ + 2H⁺ = Fe²⁺ + 2H₂O；极易被氧化为红褐色 Fe(OH)₃（白→灰绿→红褐）。' },
    { key: 'fe2salts', label: 'FeCl₂、FeSO₄', info: 'Fe²⁺ 盐溶液呈浅绿色；有还原性，可被 Cl₂、O₂、H₂O₂ 氧化为 Fe³⁺；与碱生成白色 Fe(OH)₂ 沉淀。' }
  ],
  [
    null,
    { key: 'fe2o3', label: 'Fe₂O₃', info: 'Fe₂O₃：红棕色（铁红），碱性氧化物；Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O；不溶于水，也不与水反应。' },
    { key: 'feoh3', label: 'Fe(OH)₃', info: 'Fe(OH)₃：红褐色难溶固体，弱碱；Fe(OH)₃ + 3H⁺ = Fe³⁺ + 3H₂O；受热分解 2Fe(OH)₃ =Δ= Fe₂O₃ + 3H₂O；不是两性氢氧化物。' },
    { key: 'fe3salts', label: 'FeCl₃、Fe₂(SO₄)₃', info: 'Fe³⁺ 盐溶液呈棕黄色；有氧化性，能氧化 Fe、Cu、I⁻、H₂S、SO₂；与碱生成红褐色 Fe(OH)₃ 沉淀。' }
  ]
]
const valenceFlat = [...valenceGrid.flat().filter((c): c is VCell => c !== null), {
  key: 'fe3o4',
  label: 'Fe₃O₄',
  info: 'Fe₃O₄：黑色（磁性氧化铁），纯净物可看作 FeO·Fe₂O₃，Fe²⁺ : Fe³⁺ = 1:2；Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O；不是碱性氧化物。'
}]
const cellPick = ref('fe2o3')
const cellCur = computed(() => valenceFlat.find((c) => c.key === cellPick.value)!)
const valenceOptions: OptionItem[] = [
  { key: 'A', text: 'Fe₃O₄ 是由 FeO 和 Fe₂O₃ 组成的混合物' },
  { key: 'B', text: 'Fe₂O₃ 能与水直接反应生成 Fe(OH)₃' },
  { key: 'C', text: 'FeO、Fe₂O₃ 都是碱性氧化物' },
  { key: 'D', text: 'Fe(OH)₃ 能与 NaOH 溶液反应生成 NaFeO₂' }
]
const valenceC = makeChoice('C')

/* ================= 例 2：铁的氧化物 ================= */
const oxideCases = [
  {
    key: 'feo',
    name: 'FeO',
    color: '黑色粉末',
    cat: '碱性氧化物',
    eq: 'FeO + 2H⁺ = Fe²⁺ + H₂O',
    extra: '不稳定：6FeO + O₂ =Δ= 2Fe₃O₄；与酸只生成 Fe²⁺'
  },
  {
    key: 'fe2o3',
    name: 'Fe₂O₃',
    color: '红棕色（俗称铁红）',
    cat: '碱性氧化物',
    eq: 'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
    extra: '不溶于水也不与水反应，不能一步生成 Fe(OH)₃；Fe₂O₃ + 3CO =高温= 2Fe + 3CO₂；2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃（铝热反应）'
  },
  {
    key: 'fe3o4',
    name: 'Fe₃O₄',
    color: '黑色（俗称磁性氧化铁）',
    cat: '纯净物（FeO·Fe₂O₃），不是碱性氧化物',
    eq: 'Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O',
    extra: 'Fe²⁺ : Fe³⁺ = 1:2；Fe₃O₄ + 4CO =高温= 3Fe + 4CO₂；3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂'
  }
]
const oxidePick = ref('fe3o4')
const oxideCur = computed(() => oxideCases.find((c) => c.key === oxidePick.value)!)
const oxideOptions: OptionItem[] = [
  { key: 'A', text: 'Fe₃O₄ 是纯净物' },
  { key: 'B', text: 'Fe₃O₄ 是碱性氧化物' },
  { key: 'C', text: 'Fe₂O₃ 与水反应可生成 Fe(OH)₃' },
  { key: 'D', text: 'FeO 不稳定，在空气中受热生成 Fe₃O₄' }
]
const oxideC = makeChoice('AD', true)

/* ================= 例 3：铁的氢氧化物 ================= */
const hydroxideCases = [
  {
    key: 'feoh2',
    name: 'Fe(OH)₂',
    color: '白色难溶固体',
    acid: 'Fe(OH)₂ + 2H⁺ = Fe²⁺ + 2H₂O',
    alkali: '与 NaOH 溶液不反应',
    stability: '极易被氧化：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃（现象：白色 → 灰绿色 → 红褐色）；隔绝空气受热分解：Fe(OH)₂ =Δ= FeO + H₂O'
  },
  {
    key: 'feoh3',
    name: 'Fe(OH)₃',
    color: '红褐色难溶固体',
    acid: 'Fe(OH)₃ + 3H⁺ = Fe³⁺ + 3H₂O',
    alkali: '与 NaOH 溶液不反应（不是两性氢氧化物，Al(OH)₃ 才是两性）',
    stability: '受热分解：2Fe(OH)₃ =Δ= Fe₂O₃ + 3H₂O'
  }
]
const hydroxidePick = ref('feoh2')
const hydroxideCur = computed(() => hydroxideCases.find((c) => c.key === hydroxidePick.value)!)
const hydroxideOptions: OptionItem[] = [
  { key: 'A', text: 'Fe(OH)₃ 是两性氢氧化物，能溶于 NaOH 溶液' },
  { key: 'B', text: 'Fe(OH)₂ 在空气中很稳定，不易被氧化' },
  { key: 'C', text: 'Fe(OH)₃ 受热分解生成 Fe₂O₃ 和 H₂O' },
  { key: 'D', text: 'Fe(OH)₂ 与稀盐酸不反应' }
]
const hydroxideC = makeChoice('C')

/* ================= 例 4：Fe³⁺ 氧化性与 Fe²⁺ 还原性 ================= */
const redoxCases = [
  {
    key: 'fecl3-fe',
    label: 'FeCl₃ + Fe',
    type: 'Fe³⁺ 氧化性',
    eq: '2Fe³⁺ + Fe = 3Fe²⁺',
    note: '溶液由棕黄色变浅绿色，铁粉溶解；可用于除去 FeCl₂ 中的 FeCl₃'
  },
  {
    key: 'fecl3-cu',
    label: 'FeCl₃ + Cu',
    type: 'Fe³⁺ 氧化性',
    eq: '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺',
    note: '溶液由棕黄色变蓝绿色，铜粉溶解；用于制作印刷电路板'
  },
  {
    key: 'fecl3-ki',
    label: 'FeCl₃ + KI',
    type: 'Fe³⁺ 氧化性',
    eq: '2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂',
    note: '生成的 I₂ 遇淀粉溶液变蓝；说明氧化性 Fe³⁺ > I₂'
  },
  {
    key: 'fecl3-h2s',
    label: 'FeCl₃ + H₂S',
    type: 'Fe³⁺ 氧化性',
    eq: '2Fe³⁺ + H₂S = 2Fe²⁺ + S↓ + 2H⁺',
    note: '生成淡黄色单质硫沉淀，Fe³⁺ 被还原为 Fe²⁺'
  },
  {
    key: 'fecl3-so2',
    label: 'FeCl₃ + SO₂',
    type: 'Fe³⁺ 氧化性',
    eq: '2Fe³⁺ + SO₂ + 2H₂O = 2Fe²⁺ + SO₄²⁻ + 4H⁺',
    note: 'SO₂ 被氧化为 SO₄²⁻，溶液棕黄色变浅'
  },
  {
    key: 'fecl2-cl2',
    label: 'FeCl₂ + Cl₂',
    type: 'Fe²⁺ 还原性',
    eq: '2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻',
    note: '用于除去 FeCl₃ 溶液中的 FeCl₂（通入适量 Cl₂）'
  },
  {
    key: 'fecl2-h2o2',
    label: 'FeCl₂ + H₂O₂',
    type: 'Fe²⁺ 还原性',
    eq: '2Fe²⁺ + H₂O₂ + 2H⁺ = 2Fe³⁺ + 2H₂O',
    note: 'H₂O₂ 作氧化剂，还原产物是 H₂O，不引入新杂质'
  },
  {
    key: 'fe2-o2',
    label: 'Fe²⁺ + O₂（酸性）',
    type: 'Fe²⁺ 还原性',
    eq: '4Fe²⁺ + O₂ + 4H⁺ = 4Fe³⁺ + 2H₂O',
    note: '酸性 Fe²⁺ 溶液在空气中易被氧化，需现配现用并加少量铁粉'
  }
]
const redoxPick = ref('fecl3-cu')
const redoxCur = computed(() => redoxCases.find((c) => c.key === redoxPick.value)!)
const redoxOptions: OptionItem[] = [
  { key: 'A', text: 'Fe³⁺ 与 Cu 反应：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺' },
  { key: 'B', text: 'Fe³⁺ 与 Fe 反应：Fe³⁺ + Fe = 2Fe²⁺' },
  { key: 'C', text: 'FeCl₂ 溶液中通入 Cl₂：2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻' },
  { key: 'D', text: 'Fe³⁺ 与 I⁻ 反应：2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂' }
]
const redoxC = makeChoice('ACD', true)

const cuProgress = ref(0)
const cuPlaying = ref(false)
let cuRaf = 0
let cuLast = 0
const cuFe3Dots = computed(() => Math.round(4 * (1 - cuProgress.value)))
const cuFe2Dots = computed(() => Math.round(4 * cuProgress.value))
const cuCu2Dots = computed(() => Math.round(2 * cuProgress.value))
const cuSolidWidth = computed(() => 110 * (1 - cuProgress.value))
function stopCu() {
  cuPlaying.value = false
  if (cuRaf) cancelAnimationFrame(cuRaf)
  cuRaf = 0
  cuLast = 0
}
function cuReset() {
  stopCu()
  cuProgress.value = 0
}
function cuTick(now: number) {
  if (!cuPlaying.value) return
  if (!cuLast) cuLast = now
  const dt = Math.min(0.06, (now - cuLast) / 1000)
  cuLast = now
  cuProgress.value += scalePlaybackDelta(dt * 0.25, playbackSpeed.value)
  if (cuProgress.value >= 1) {
    cuProgress.value = 1
    stopCu()
    return
  }
  cuRaf = requestAnimationFrame(cuTick)
}
function cuToggle() {
  if (cuPlaying.value) {
    stopCu()
    return
  }
  if (cuProgress.value >= 1) cuProgress.value = 0
  cuPlaying.value = true
  cuLast = 0
  cuRaf = requestAnimationFrame(cuTick)
}

/* ================= 例 5：除杂与试剂选择 ================= */
const removalCaseList = [
  {
    key: 'a',
    label: 'FeCl₂ 溶液（含 FeCl₃）',
    reagent: '加入过量铁粉，充分反应后过滤',
    eq: '2Fe³⁺ + Fe = 3Fe²⁺',
    note: '铁粉把 Fe³⁺ 还原为 Fe²⁺，过滤除去剩余铁粉；不能用 NaOH 或 Cu 粉'
  },
  {
    key: 'b',
    label: 'FeCl₃ 溶液（含 FeCl₂）',
    reagent: '通入适量 Cl₂（或加入适量 H₂O₂）',
    eq: '2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻',
    note: 'Cl₂ 必须适量，过量会引入新杂质'
  },
  {
    key: 'c',
    label: 'FeCl₂ 溶液（含 CuCl₂）',
    reagent: '加入过量铁粉，充分反应后过滤',
    eq: 'Cu²⁺ + Fe = Fe²⁺ + Cu',
    note: '铁置换出铜，过滤除去 Cu 和剩余铁粉'
  },
  {
    key: 'd',
    label: 'Fe₂(SO₄)₃ 溶液（含 FeSO₄）',
    reagent: '加入适量 H₂O₂',
    eq: '2Fe²⁺ + H₂O₂ + 2H⁺ = 2Fe³⁺ + 2H₂O',
    note: 'H₂O₂ 的还原产物是 H₂O，不引入新杂质'
  },
  {
    key: 'e',
    label: 'Fe 粉（含 Al 粉）',
    reagent: '加入过量 NaOH 溶液，充分反应后过滤、洗涤、干燥',
    eq: '2Al + 2OH⁻ + 2H₂O = 2AlO₂⁻ + 3H₂↑',
    note: 'Al 与 NaOH 溶液反应而 Fe 不反应'
  }
]
const removalPick = ref('a')
const removalCur = computed(() => removalCaseList.find((c) => c.key === removalPick.value)!)
const removalOptions: OptionItem[] = [
  { key: 'A', text: '除去 FeCl₂ 溶液中的 FeCl₃：加入过量铁粉，过滤' },
  { key: 'B', text: '除去 FeCl₃ 溶液中的 FeCl₂：通入过量 Cl₂' },
  { key: 'C', text: '除去 FeCl₂ 溶液中的 CuCl₂：加入过量铁粉，过滤' },
  { key: 'D', text: '除去 FeCl₂ 溶液中的 FeCl₃：加入过量 NaOH 溶液，过滤' }
]
const removalC = makeChoice('AC', true)

/* ================= 例 6：配制、保存与蒸干产物 ================= */
const storageCases = [
  {
    key: 'feso4',
    label: '配制 FeSO₄ 溶液',
    op: '加少量稀硫酸 + 少量铁粉，现配现用',
    why: '稀硫酸抑制 Fe²⁺ 水解；铁粉把被氧化的 Fe³⁺ 还原为 Fe²⁺，防止 Fe²⁺ 被氧化',
    result: '浅绿色溶液'
  },
  {
    key: 'fecl3',
    label: '配制 FeCl₃ 溶液',
    op: '加少量稀盐酸',
    why: '抑制 Fe³⁺ 水解生成 Fe(OH)₃，不能加 NaOH',
    result: '棕黄色溶液'
  },
  {
    key: 'evap-fecl3',
    label: '蒸发 FeCl₃ 溶液至干并灼烧',
    op: '蒸发浓缩 → 灼烧',
    why: '加热促进 Fe³⁺ 水解：FeCl₃ + 3H₂O ⇌ Fe(OH)₃ + 3HCl；Fe(OH)₃ 灼烧分解',
    result: '最终得到 Fe₂O₃'
  },
  {
    key: 'evap-fecl2',
    label: '蒸干 FeCl₂ 溶液并灼烧',
    op: '蒸发 → 在空气中灼烧',
    why: 'Fe²⁺ 被空气氧化为 Fe³⁺ 并水解，灼烧后 Fe(OH)₃ 分解',
    result: '最终得到 Fe₂O₃'
  },
  {
    key: 'etch',
    label: 'FeCl₃ 溶液腐蚀铜板',
    op: '用 FeCl₃ 溶液浸泡铜板',
    why: '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺，Fe³⁺ 把 Cu 氧化溶解',
    result: '用于制作印刷电路板'
  },
  {
    key: 'water',
    label: 'FeCl₃ 作净水剂',
    op: '溶于水后加入水中',
    why: 'Fe³⁺ 水解生成 Fe(OH)₃ 胶体，胶体粒子有吸附性，吸附水中悬浮杂质',
    result: '净水（不是消毒剂）'
  }
]
const storagePick = ref('feso4')
const storageCur = computed(() => storageCases.find((c) => c.key === storagePick.value)!)
const storageOptions: OptionItem[] = [
  { key: 'A', text: '加入少量铁粉和稀硫酸' },
  { key: 'B', text: '加入少量铁粉和 NaOH 溶液' },
  { key: 'C', text: '加入少量氯水和稀硫酸' },
  { key: 'D', text: '加入少量铜粉和稀盐酸' }
]
const storageC = makeChoice('A')

/* ================= 例 7：铁盐与硝酸计算 ================= */
const calcCu = ref(0.05)
const calcState = computed(() => {
  const cu = calcCu.value
  const fe3Used = Math.min(0.1, 2 * cu)
  const cuReacted = fe3Used / 2
  return {
    fe3: 0.1 - fe3Used,
    cu2: cuReacted,
    fe2: fe3Used,
    cuLeft: cu - cuReacted,
    e: 2 * cuReacted
  }
})
const calcOptions: OptionItem[] = [
  { key: 'A', text: '反应后 Fe³⁺ 剩余 0.05 mol' },
  { key: 'B', text: '反应后生成 Cu²⁺ 0.05 mol' },
  { key: 'C', text: '反应中转移电子 0.2 mol' },
  { key: 'D', text: '反应后溶液中有 Fe²⁺ 0.05 mol' }
]
const calcC = makeChoice('B')

watch(tab, () => {
  stopCu()
})
onBeforeUnmount(() => {
  stopCu()
})
</script>

<template>
  <div class="player coach iron-ab">
    <div class="head">
      <span class="title">铁的化合物与酸碱盐 · 高考常考例题精讲</span>
      <span class="sub">价类二维图、氧化物与氢氧化物、Fe³⁺/Fe²⁺ 氧化还原、除杂、溶液配制与计算</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'valence' }" @click="tab = 'valence'">例 1 · 价类二维图</button>
      <button :class="{ on: tab === 'oxides' }" @click="tab = 'oxides'">例 2 · 铁的氧化物</button>
      <button :class="{ on: tab === 'hydroxides' }" @click="tab = 'hydroxides'">例 3 · 铁的氢氧化物</button>
      <button :class="{ on: tab === 'redox' }" @click="tab = 'redox'">例 4 · 氧化性与还原性</button>
      <button :class="{ on: tab === 'removal' }" @click="tab = 'removal'">例 5 · 除杂试剂</button>
      <button :class="{ on: tab === 'storage' }" @click="tab = 'storage'">例 6 · 配制与保存</button>
      <button :class="{ on: tab === 'calc' }" @click="tab = 'calc'">例 7 · 铁盐计算</button>
    </div>

    <!-- ============ 例 1：价类二维图 ============ -->
    <template v-if="tab === 'valence'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 1（价类二维图与物质类别）</b>下列关于铁的氧化物和氢氧化物的说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in valenceOptions"
            :key="o.key"
            :class="{ on: valenceC.sel.includes(o.key) }"
            @click="valenceC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="valenceC.submit">提交答案</button>
          <span v-if="valenceC.checked" class="verdict" :class="valenceC.ok ? 'ok' : 'bad'">
            {{ valenceC.ok ? '回答正确：C' : '再想一想：Fe₃O₄ 是混合物吗？Fe₂O₃ 能与水反应吗？' }}
          </span>
        </div>
      </div>

      <div class="vgrid">
        <div class="vgrid-corner"></div>
        <div class="vgrid-head">单质</div>
        <div class="vgrid-head">氧化物</div>
        <div class="vgrid-head">氢氧化物</div>
        <div class="vgrid-head">盐</div>
        <template v-for="(row, ri) in valenceGrid" :key="ri">
          <div class="vgrid-row">{{ ri === 0 ? '0 价' : ri === 1 ? '+2 价' : '+3 价' }}</div>
          <template v-for="(cell, ci) in row" :key="ri + '-' + ci">
            <button
              v-if="cell"
              class="vgrid-cell"
              :class="{ on: cellPick === cell.key }"
              @click="cellPick = cell.key"
            >
              {{ cell.label }}
            </button>
            <div v-else class="vgrid-empty">—</div>
          </template>
        </template>
      </div>
      <div class="picks">
        <button :class="{ on: cellPick === 'fe3o4' }" @click="cellPick = 'fe3o4'">特殊：Fe₃O₄（+2、+3）</button>
      </div>
      <div class="row">
        <b>{{ cellCur.label }}</b>
        <span>{{ cellCur.info }}</span>
      </div>
      <div class="formula">横着走 = 类别通性（价态不变）；竖着走 = 氧化还原（价态改变）</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="valenceC.checked ? (valenceC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C。A 错：Fe₃O₄ 是纯净物；B 错：Fe₂O₃ 不溶于水也不与水反应；C 对：FeO、Fe₂O₃ 与酸反应只生成盐和水，都是碱性氧化物；D 错：Fe(OH)₃ 不与 NaOH 溶液反应，不是两性氢氧化物。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe₃O₄ 可写成 FeO·Fe₂O₃，但它是纯净物；它与酸生成 Fe²⁺ 和 Fe³⁺ 两种盐，不属于碱性氧化物。Al(OH)₃ 才是两性氢氧化物。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>价类二维图题先定位"价态 + 类别"：同类别横向转化抓通性（与酸、与碱、加热分解），同元素纵向转化抓氧化还原（加氧化剂升价、加还原剂降价），再注意颜色、溶解性和特殊物质（Fe₃O₄）。</span>
      </div>
    </template>

    <!-- ============ 例 2：铁的氧化物 ============ -->
    <template v-if="tab === 'oxides'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 2（铁的氧化物 · 多选）</b>下列关于铁的氧化物的说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in oxideOptions"
            :key="o.key"
            :class="{ on: oxideC.sel.includes(o.key) }"
            @click="oxideC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="oxideC.submit">提交答案</button>
          <span v-if="oxideC.checked" class="verdict" :class="oxideC.ok ? 'ok' : 'bad'">
            {{ oxideC.ok ? '回答正确：AD' : '想一想：Fe₃O₄ 与酸生成几种铁离子？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in oxideCases"
          :key="c.key"
          :class="{ on: oxidePick === c.key }"
          @click="oxidePick = c.key"
        >
          {{ c.name }}（{{ c.color }}）
        </button>
      </div>

      <svg viewBox="0 0 640 180" role="img" aria-label="三种铁的氧化物样品示意">
        <rect x="40" y="30" width="560" height="120" rx="12" class="it-panel" />
        <g v-for="(c, i) in oxideCases" :key="c.key">
          <circle
            :cx="140 + i * 180"
            cy="86"
            r="34"
            class="oxide-disc"
            :class="[c.key === 'fe2o3' ? 'oxide-red' : 'oxide-black', { 'oxide-on': oxidePick === c.key }]"
          />
          <text :x="140 + i * 180" y="91" class="oxide-name" text-anchor="middle">{{ c.name }}</text>
          <text :x="140 + i * 180" y="136" class="oxide-cap" text-anchor="middle">{{ c.color }}</text>
        </g>
      </svg>

      <div class="readout">
        <span>物质：{{ oxideCur.name }}</span>
        <span>颜色：{{ oxideCur.color }}</span>
        <span>类别：{{ oxideCur.cat }}</span>
      </div>
      <div class="formula">{{ oxideCur.eq }}</div>
      <div class="row">
        <b>其他反应</b>
        <span>{{ oxideCur.extra }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="oxideC.checked ? (oxideC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>AD。A 对：Fe₃O₄ 是纯净物，可看作 FeO·Fe₂O₃；B 错：Fe₃O₄ 与酸生成 Fe²⁺ 和 Fe³⁺ 两种盐，不是碱性氧化物；C 错：Fe₂O₃ 不溶于水，也不与水反应；D 对：6FeO + O₂ =Δ= 2Fe₃O₄。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe₃O₄ 中 Fe²⁺ : Fe³⁺ = 1:2，1 mol Fe₃O₄ 与足量盐酸反应生成 1 mol Fe²⁺ 和 2 mol Fe³⁺（需 8 mol H⁺）；不要写成 3Fe²⁺ 或 3Fe³⁺。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>铁的氧化物对比抓"颜色、类别、与酸产物、还原反应"：FeO 生成 Fe²⁺，Fe₂O₃ 生成 Fe³⁺，Fe₃O₄ 生成两种；三者都能被 CO、Al 高温还原为 Fe。</span>
      </div>
    </template>

    <!-- ============ 例 3：铁的氢氧化物 ============ -->
    <template v-if="tab === 'hydroxides'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 3（铁的氢氧化物）</b>下列关于 Fe(OH)₂ 和 Fe(OH)₃ 的说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in hydroxideOptions"
            :key="o.key"
            :class="{ on: hydroxideC.sel.includes(o.key) }"
            @click="hydroxideC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="hydroxideC.submit">提交答案</button>
          <span v-if="hydroxideC.checked" class="verdict" :class="hydroxideC.ok ? 'ok' : 'bad'">
            {{ hydroxideC.ok ? '回答正确：C' : '想一想：Fe(OH)₃ 与 NaOH 反应吗？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in hydroxideCases"
          :key="c.key"
          :class="{ on: hydroxidePick === c.key }"
          @click="hydroxidePick = c.key"
        >
          {{ c.name }}（{{ c.color }}）
        </button>
      </div>

      <svg viewBox="0 0 640 170" role="img" aria-label="Fe(OH)₂ 在空气中氧化的颜色变化">
        <rect x="40" y="24" width="560" height="122" rx="12" class="it-panel" />
        <g>
          <circle cx="140" cy="82" r="30" class="precip-white" />
          <text x="140" y="128" class="oxide-cap" text-anchor="middle">白色 Fe(OH)₂</text>
          <text x="290" y="88" class="arrow-label" text-anchor="middle">→ O₂ →</text>
          <circle cx="400" cy="82" r="30" class="precip-grey-green" />
          <text x="400" y="128" class="oxide-cap" text-anchor="middle">灰绿色（部分氧化）</text>
          <text x="500" y="88" class="arrow-label" text-anchor="middle">→</text>
          <circle cx="560" cy="82" r="30" class="precip-brown" />
          <text x="560" y="128" class="oxide-cap" text-anchor="middle">红褐色 Fe(OH)₃</text>
        </g>
        <text x="60" y="46" class="it-small-label">4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃（被空气氧化，与所选物质无关的常考现象）</text>
      </svg>

      <div class="readout">
        <span>物质：{{ hydroxideCur.name }}</span>
        <span>颜色：{{ hydroxideCur.color }}</span>
      </div>
      <div class="formula">{{ hydroxideCur.acid }}</div>
      <div class="row">
        <b>与碱</b>
        <span>{{ hydroxideCur.alkali }}。</span>
      </div>
      <div class="row">
        <b>稳定性</b>
        <span>{{ hydroxideCur.stability }}。</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="hydroxideC.checked ? (hydroxideC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C。A 错：Fe(OH)₃ 不与 NaOH 反应，不是两性氢氧化物；B 错：Fe(OH)₂ 极易被空气氧化（白→灰绿→红褐）；C 对：2Fe(OH)₃ =Δ= Fe₂O₃ + 3H₂O；D 错：Fe(OH)₂ 与盐酸发生中和反应：Fe(OH)₂ + 2HCl = FeCl₂ + 2H₂O。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe(OH)₂ 与盐酸反应、加热分解时 Fe 仍为 +2 价（隔绝空气）；Fe(OH)₂ 在空气中放置则被氧化为 Fe(OH)₃，不能直接写受热分解产物为 Fe₂O₃。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>氢氧化物对比抓"颜色、与酸、与碱、稳定性"；制备 Fe(OH)₂ 的防氧化措施（煮沸除氧、液面覆油、长滴管伸入液面下滴加）见下一节。</span>
      </div>
    </template>

    <!-- ============ 例 4：氧化性与还原性 ============ -->
    <template v-if="tab === 'redox'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 4（Fe³⁺ 氧化性与 Fe²⁺ 还原性 · 多选）</b>下列离子方程式书写正确的是：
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
            {{ redoxC.ok ? '回答正确：ACD' : '再检查电荷守恒：Fe³⁺ + Fe → 2Fe²⁺ 配平了吗？' }}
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
        <span>{{ redoxCur.type }}</span>
        <span>{{ redoxCur.label }}</span>
      </div>
      <div class="formula">{{ redoxCur.eq }}</div>
      <div class="row">
        <b>现象与要点</b>
        <span>{{ redoxCur.note }}。</span>
      </div>

      <svg viewBox="0 0 640 220" role="img" aria-label="FeCl₃ 溶液与铜粉反应的动画">
        <rect x="120" y="24" width="230" height="150" rx="12" class="it-beaker" />
        <rect x="126" y="86" width="218" height="82" rx="8" class="sol-amber" />
        <rect x="126" y="86" width="218" height="82" rx="8" class="sol-blue" :opacity="cuProgress" />
        <text x="235" y="140" class="sol-text" text-anchor="middle">FeCl₃ 溶液 + Cu</text>
        <rect x="150" y="170" :width="cuSolidWidth" height="10" rx="4" class="cu-metal" />
        <text x="235" y="205" class="it-small-label" text-anchor="middle">铜粉逐渐溶解，溶液由棕黄色变蓝绿色</text>
        <g v-for="i in cuFe3Dots" :key="'fe3' + i">
          <circle :cx="400 + (i - 1) * 44" cy="52" r="15" class="ion-amber" />
          <text :x="400 + (i - 1) * 44" y="57" class="ion-text" text-anchor="middle">Fe³⁺</text>
        </g>
        <g v-for="i in cuFe2Dots" :key="'fe2' + i">
          <circle :cx="400 + (i - 1) * 44" cy="98" r="15" class="ion-teal" />
          <text :x="400 + (i - 1) * 44" y="103" class="ion-text" text-anchor="middle">Fe²⁺</text>
        </g>
        <g v-for="i in cuCu2Dots" :key="'cu2' + i">
          <circle :cx="400 + (i - 1) * 44" cy="144" r="15" class="ion-blue" />
          <text :x="400 + (i - 1) * 44" y="149" class="ion-text" text-anchor="middle">Cu²⁺</text>
        </g>
        <text x="320" y="20" class="it-small-label" text-anchor="middle">2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺</text>
      </svg>
      <div class="readout">
        <span>进度：{{ (cuProgress * 100).toFixed(0) }}%</span>
        <span>Fe³⁺：剩余 {{ (4 * (1 - cuProgress)).toFixed(1) }} 份</span>
        <span>Fe²⁺：生成 {{ (4 * cuProgress).toFixed(1) }} 份</span>
        <span>Cu²⁺：生成 {{ (2 * cuProgress).toFixed(1) }} 份</span>
      </div>
      <div class="picks">
        <button @click="cuToggle">{{ cuPlaying ? '⏸ 暂停' : '▶ 播放 Cu + FeCl₃' }}</button>
        <button @click="cuReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="redoxC.checked ? (redoxC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>ACD。A 对：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺，电荷与原子守恒；B 错：应为 2Fe³⁺ + Fe = 3Fe²⁺（原式电荷不守恒）；C 对：2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻；D 对：2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe³⁺ 与 Fe、Cu 反应只生成 Fe²⁺，不会直接得到 Fe；Fe²⁺ 与 Cu 不反应；Fe³⁺ 与 S²⁻、SO₂、H₂S 反应时自身也被还原为 Fe²⁺。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>Fe³⁺/Fe²⁺ 反应抓"强弱顺序"：氧化性 Cl₂ > Br₂ > Fe³⁺ > Cu²⁺ > I₂ > H⁺ > Fe²⁺；Fe³⁺ 作氧化剂只降到 +2 价，Fe²⁺ 作还原剂只升到 +3 价；写离子方程式检查电荷与原子守恒。</span>
      </div>
    </template>

    <!-- ============ 例 5：除杂与试剂选择 ============ -->
    <template v-if="tab === 'removal'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 5（除杂方法 · 多选）</b>下列除杂方法正确的是：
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
            {{ removalC.ok ? '回答正确：AC' : '再想想：除杂能引入新杂质吗？能减少主要物质吗？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in removalCaseList"
          :key="c.key"
          :class="{ on: removalPick === c.key }"
          @click="removalPick = c.key"
        >
          {{ c.label }}
        </button>
      </div>
      <div class="readout">
        <span>对象：{{ removalCur.label }}</span>
        <span>试剂：{{ removalCur.reagent }}</span>
      </div>
      <div class="formula">{{ removalCur.eq }}</div>
      <div class="row">
        <b>说明</b>
        <span>{{ removalCur.note }}。</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="removalC.checked ? (removalC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>AC。A 对：过量铁粉把 Fe³⁺ 还原为 Fe²⁺，过滤除去剩余铁粉；B 错：Cl₂ 必须适量，过量会引入新杂质；C 对：铁粉置换 Cu²⁺，过滤除去 Cu 和剩余铁粉；D 错：NaOH 既使 Fe²⁺、Fe³⁺ 都沉淀，又引入 Na⁺，不符合除杂原则。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>除去 FeCl₂ 中的 FeCl₃ 不能用 Cu 粉（会引入 Cu²⁺），也不能用 NaOH（主要物质 Fe²⁺ 也会沉淀）；除去 FeCl₃ 中的 FeCl₂ 不能用铁粉（会把 Fe³⁺ 还原）。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>除杂先定"谁多谁少"：杂质少、主要物质多；再找"只与杂质反应、过量后可除去、不引入新杂质"的试剂：溶液除杂多用"过量固体过滤"或"适量氧化剂"。</span>
      </div>
    </template>

    <!-- ============ 例 6：配制、保存与蒸干产物 ============ -->
    <template v-if="tab === 'storage'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 6（FeSO₄ 溶液的配制）</b>配制 FeSO₄ 溶液时，为抑制 Fe²⁺ 水解并防止 Fe²⁺ 被氧化，通常加入少量：
        </div>
        <div class="picks opts">
          <button
            v-for="o in storageOptions"
            :key="o.key"
            :class="{ on: storageC.sel.includes(o.key) }"
            @click="storageC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="storageC.submit">提交答案</button>
          <span v-if="storageC.checked" class="verdict" :class="storageC.ok ? 'ok' : 'bad'">
            {{ storageC.ok ? '回答正确：A' : '想一想：抑制水解加什么酸？防止氧化加什么？' }}
          </span>
        </div>
      </div>

      <div class="picks">
        <button
          v-for="c in storageCases"
          :key="c.key"
          :class="{ on: storagePick === c.key }"
          @click="storagePick = c.key"
        >
          {{ c.label }}
        </button>
      </div>
      <div class="readout">
        <span>操作：{{ storageCur.op }}</span>
        <span>结果：{{ storageCur.result }}</span>
      </div>
      <div class="row">
        <b>原理</b>
        <span>{{ storageCur.why }}。</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="storageC.checked ? (storageC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>A。稀硫酸抑制 Fe²⁺ 水解；少量铁粉把被空气氧化生成的 Fe³⁺ 还原为 Fe²⁺，防止 Fe²⁺ 被氧化。B 中 NaOH 会与 Fe²⁺ 生成沉淀；C 中氯水会把 Fe²⁺ 氧化为 Fe³⁺；D 中铜粉虽能还原 Fe³⁺，但会引入 Cu²⁺。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>蒸干 FeCl₃ 溶液得到的是 Fe(OH)₃（继续灼烧得 Fe₂O₃），不是 FeCl₃ 固体；蒸干 FeCl₂ 溶液并灼烧也得到 Fe₂O₃，因为 Fe²⁺ 会被空气氧化且水解。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>记住"两盐两酸"：FeSO₄ 溶液 = 稀硫酸 + 铁粉；FeCl₃ 溶液 = 稀盐酸。蒸干盐溶液的问题抓"是否水解、是否被氧化、是否分解"。</span>
      </div>
    </template>

    <!-- ============ 例 7：铁盐计算 ============ -->
    <template v-if="tab === 'calc'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 7（铁盐与硝酸计算）</b>将 3.36 g 铁粉（0.06 mol）加入 100 mL 2 mol/L 稀硝酸中，充分反应，生成标准状况下 NO 1.12 L（0.05 mol），所得溶液体积仍为 100 mL。<br />
          （1）求溶液中 Fe³⁺、Fe²⁺ 的物质的量；（2）求转移电子的物质的量；（3）求所得溶液中 NO₃⁻ 的物质的量浓度。（M(Fe)=56 g/mol）<br />
          <b>自测：</b>向含 0.1 mol FeCl₃ 的溶液中加入 0.05 mol Cu 粉，充分反应后，下列说法正确的是：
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
            {{ calcC.ok ? '回答正确：B' : '算一算：0.1 mol Fe³⁺ 恰好消耗 0.05 mol Cu' }}
          </span>
        </div>
      </div>

      <div class="sliders">
        <label>
          <span>n(FeCl₃) 固定 0.1 mol，加入 Cu 粉 n(Cu) = {{ calcCu.toFixed(2) }} mol</span>
          <input v-model.number="calcCu" type="range" min="0" max="0.08" step="0.01" />
        </label>
      </div>
      <div class="readout">
        <span>n(Fe³⁺) 剩余 = {{ calcState.fe3.toFixed(2) }} mol</span>
        <span>n(Fe²⁺) = {{ calcState.fe2.toFixed(2) }} mol</span>
        <span>n(Cu²⁺) = {{ calcState.cu2.toFixed(2) }} mol</span>
        <span>剩余 Cu = {{ calcState.cuLeft.toFixed(2) }} mol</span>
        <span>转移电子 = {{ calcState.e.toFixed(2) }} mol</span>
      </div>
      <div class="formula">2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺；电子守恒：3n(Fe³⁺) + 2n(Fe²⁺) = 3n(NO)</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="calcC.checked ? (calcC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>B。0.1 mol Fe³⁺ 恰好与 0.05 mol Cu 完全反应：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺，生成 Cu²⁺ 0.05 mol、Fe²⁺ 0.1 mol，转移电子 0.05×2=0.1 mol，Fe³⁺ 无剩余，选 B。</span>
      </div>
      <div class="row">
        <b>第（1）～（3）问</b>
        <span>设 n(Fe³⁺)=x mol、n(Fe²⁺)=y mol：元素守恒 x+y=0.06；电子守恒 3x+2y=3n(NO)=3×0.05=0.15；解得 x=0.03、y=0.03，即 Fe³⁺ 0.03 mol、Fe²⁺ 0.03 mol，转移电子 0.15 mol。n(NO₃⁻)=n(HNO₃)−n(NO)=0.1 L×2 mol/L−0.05=0.15 mol，c(NO₃⁻)=0.15÷0.1=1.5 mol/L（电荷守恒也可验证：0.03×3+0.03×2=0.15）。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>Fe 与稀硝酸的反应产物由 n(Fe):n(HNO₃) 决定：本题 0.06:0.2=0.3，介于 1:4（0.25）与 3:8（0.375）之间，Fe³⁺、Fe²⁺ 共存，不能直接套某一个方程式，必须用守恒列方程。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>铁盐/硝酸计算三条守恒：① 元素守恒（Fe、N 原子）；② 电子守恒（Fe 失 = N 得，或 Cu 失 = Fe³⁺ 得）；③ 电荷守恒（阳离子电荷 = 阴离子电荷）。先判断"量"确定产物价态，再列方程求解。</span>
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
.vgrid {
  display: grid;
  grid-template-columns: 74px repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin-top: 10px;
}
.vgrid-head,
.vgrid-row,
.vgrid-corner,
.vgrid-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #94a3b8;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 6px 4px;
  min-height: 42px;
  font-family: Consolas, 'Courier New', monospace;
}
.vgrid-cell {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 6px 4px;
  font-size: 12px;
  cursor: pointer;
  min-height: 42px;
}
.vgrid-cell.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  margin-top: 8px;
}
svg .it-panel {
  fill: #0f172a;
  stroke: #334155;
  stroke-width: 1.5;
}
svg .oxide-disc {
  stroke-width: 2;
}
svg .oxide-black {
  fill: #1f2937;
  stroke: #94a3b8;
}
svg .oxide-red {
  fill: #9a3412;
  stroke: #fdba74;
}
svg .oxide-on {
  stroke: #38bdf8;
  stroke-width: 4;
}
svg .oxide-name {
  fill: #ffffff;
  font-size: 14px;
  font-weight: 700;
}
svg .oxide-cap {
  fill: #94a3b8;
  font-size: 12px;
}
svg .arrow-label {
  fill: #fbbf24;
  font-size: 14px;
  font-weight: 700;
}
svg .it-small-label {
  fill: #94a3b8;
  font-size: 11px;
}
svg .precip-white {
  fill: #f8fafc;
  stroke: #94a3b8;
  stroke-width: 2;
}
svg .precip-grey-green {
  fill: #6b7280;
  stroke: #9ca3af;
  stroke-width: 2;
}
svg .precip-brown {
  fill: #9a3412;
  stroke: #fdba74;
  stroke-width: 2;
}
svg .it-beaker {
  fill: none;
  stroke: #64748b;
  stroke-width: 3;
}
svg .sol-amber {
  fill: #854d0e;
}
svg .sol-blue {
  fill: #115e59;
}
svg .sol-text {
  fill: #ffffff;
  font-size: 13px;
  font-weight: 700;
}
svg .cu-metal {
  fill: #b45309;
  stroke: #fcd34d;
  stroke-width: 1;
}
svg .ion-amber {
  fill: #d97706;
  stroke: #fde68a;
  stroke-width: 1.5;
}
svg .ion-teal {
  fill: #0d9488;
  stroke: #99f6e4;
  stroke-width: 1.5;
}
svg .ion-blue {
  fill: #2563eb;
  stroke: #bfdbfe;
  stroke-width: 1.5;
}
svg .ion-text {
  fill: #ffffff;
  font-size: 11px;
  font-weight: 700;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 320px 1fr;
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
