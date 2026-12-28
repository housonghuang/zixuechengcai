<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'mutation' | 'recombination'
type MutMode = 'sub' | 'add' | 'del'
type SubExample = 'syn' | 'mis'
type RecMode = 'cross' | 'free'

interface MutationCase {
  kindLabel: string
  orig: string[]
  mut: string[]
  origAa: string[]
  mutAa: string[]
  changed: number[]
  mutSeq: string
  trait: string
  changedTrait: boolean
  explain: string
  note: string
}

const tab = ref<Tab>('mutation')
const mode = ref<MutMode>('sub')
const subExample = ref<SubExample>('syn')
const recMode = ref<RecMode>('cross')

const cases: Record<string, MutationCase> = {
  'sub-syn': {
    kindLabel: '碱基替换',
    orig: ['AUG', 'GCU', 'UUC', 'AAG', 'CCU'],
    mut: ['AUG', 'GCU', 'UUU', 'AAG', 'CCU'],
    origAa: ['甲硫氨酸', '丙氨酸', '苯丙氨酸', '赖氨酸', '脯氨酸'],
    mutAa: ['甲硫氨酸', '丙氨酸', '苯丙氨酸', '赖氨酸', '脯氨酸'],
    changed: [2],
    mutSeq: 'AUGGCUUUUAAGCCU',
    trait: '一般不改变性状（氨基酸序列不变）',
    changedTrait: false,
    explain: '密码子 UUC 变为 UUU，但仍编码苯丙氨酸（密码子简并性），蛋白质结构和性状一般不改变。',
    note: '同义突变说明：基因突变不一定改变生物体的性状。'
  },
  'sub-mis': {
    kindLabel: '碱基替换',
    orig: ['AUG', 'GAG', 'UUC', 'AAG', 'CCU'],
    mut: ['AUG', 'GUG', 'UUC', 'AAG', 'CCU'],
    origAa: ['甲硫氨酸', '谷氨酸', '苯丙氨酸', '赖氨酸', '脯氨酸'],
    mutAa: ['甲硫氨酸', '缬氨酸', '苯丙氨酸', '赖氨酸', '脯氨酸'],
    changed: [1],
    mutSeq: 'AUGGUGUUCAAGCCU',
    trait: '可能改变性状（氨基酸序列改变）',
    changedTrait: true,
    explain: '示例：镰状细胞贫血。控制血红蛋白 β 链的基因中一个碱基对发生替换，mRNA 上 GAG 变为 GUG，谷氨酸被缬氨酸替换，蛋白质结构异常，红细胞呈镰刀状。',
    note: '错义突变：碱基替换导致编码的氨基酸改变，可能引起蛋白质结构和性状改变。'
  },
  add: {
    kindLabel: '碱基增添',
    orig: ['AUG', 'GCU', 'UUC', 'AAG', 'CCU'],
    mut: ['AUG', 'GCU', 'AUU', 'CAA', 'GCC', '…'],
    origAa: ['甲硫氨酸', '丙氨酸', '苯丙氨酸', '赖氨酸', '脯氨酸'],
    mutAa: ['甲硫氨酸', '丙氨酸', '异亮氨酸', '谷氨酰胺', '丙氨酸', '…'],
    changed: [2, 3, 4],
    mutSeq: 'AUGGCUAUUCAAGCCU',
    trait: '一般改变性状（移码突变）',
    changedTrait: true,
    explain: '在 GCU 后增添 1 个碱基 A 后，突变位点之后的密码子全部改变（移码突变），氨基酸序列发生很大变化。',
    note: '如图：UUC→AUU（苯丙氨酸→异亮氨酸），AAG→CAA（赖氨酸→谷氨酰胺），CCU→GCC（脯氨酸→丙氨酸）。'
  },
  del: {
    kindLabel: '碱基缺失',
    orig: ['AUG', 'GCU', 'UUC', 'AAG', 'CCU'],
    mut: ['AUG', 'GCU', 'UCA', 'AGC', '…'],
    origAa: ['甲硫氨酸', '丙氨酸', '苯丙氨酸', '赖氨酸', '脯氨酸'],
    mutAa: ['甲硫氨酸', '丙氨酸', '丝氨酸', '丝氨酸', '…'],
    changed: [2, 3],
    mutSeq: 'AUGGCUUCAAGCCU',
    trait: '一般改变性状（移码突变）',
    changedTrait: true,
    explain: '从 UUC 中缺失 1 个碱基 U 后，突变位点之后的密码子全部改变（移码突变），氨基酸序列改变。',
    note: '如图：UUC→UCA（苯丙氨酸→丝氨酸），AAG→AGC（赖氨酸→丝氨酸）；缺失后 mRNA 上剩余碱基不足以组成完整密码子。'
  }
}

const activeKey = computed(() => {
  if (mode.value === 'sub') return subExample.value === 'syn' ? 'sub-syn' : 'sub-mis'
  return mode.value
})
const currentCase = computed(() => cases[activeKey.value])
const origSeq = computed(() => currentCase.value.orig.join(''))
const origBases = computed(() => origSeq.value.split(''))
const mutBases = computed(() => currentCase.value.mutSeq.split(''))

const diff = computed(() => {
  const a = origSeq.value
  const b = currentCase.value.mutSeq
  let start = 0
  while (start < a.length && start < b.length && a[start] === b[start]) start++
  let endA = a.length
  let endB = b.length
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--
    endB--
  }
  return { aStart: start, aEnd: endA, bStart: start, bEnd: endB }
})

function origChanged(i: number) {
  return i >= diff.value.aStart && i < diff.value.aEnd
}
function mutChanged(i: number) {
  return i >= diff.value.bStart && i < diff.value.bEnd
}
function aaClass(i: number) {
  const c = currentCase.value
  if (!c.changed.includes(i)) return ''
  return c.origAa[i] === c.mutAa[i] ? 'same' : 'diff'
}
function xAt(i: number) {
  return 78 + i * 32
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">基因突变和基因重组</span>
      <span class="sub">切换突变类型和重组类型，比较变异前后的密码子与氨基酸</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'mutation' }" @click="tab = 'mutation'">基因突变</button>
      <button :class="{ on: tab === 'recombination' }" @click="tab = 'recombination'">基因重组</button>
    </div>

    <template v-if="tab === 'mutation'">
      <div class="picks">
        <span class="pick-label">突变类型：</span>
        <button :class="{ on: mode === 'sub' }" @click="mode = 'sub'">碱基替换</button>
        <button :class="{ on: mode === 'add' }" @click="mode = 'add'">碱基增添</button>
        <button :class="{ on: mode === 'del' }" @click="mode = 'del'">碱基缺失</button>
        <template v-if="mode === 'sub'">
          <button :class="{ on: subExample === 'syn' }" @click="subExample = 'syn'">示例：同义突变</button>
          <button :class="{ on: subExample === 'mis' }" @click="subExample = 'mis'">示例：错义突变</button>
        </template>
      </div>

      <svg viewBox="0 0 620 230" role="img" aria-label="基因突变前后 mRNA 碱基序列变化示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="230" rx="14" />
        <text class="b2-text small amber" x="20" y="24">基因突变：{{ currentCase.kindLabel }}</text>
        <text class="b2-text tiny" x="600" y="24" text-anchor="end">mRNA 碱基序列（5'→3'，由 DNA 模板链转录而来）</text>
        <text class="b2-text tiny" x="14" y="62">突变前</text>
        <text class="b2-text tiny" x="14" y="150">突变后</text>
        <g v-for="(b, i) in origBases" :key="'ob' + i">
          <circle class="base" :class="{ changed: origChanged(i) }" :cx="xAt(i)" cy="58" r="13" />
          <text class="b2-text tiny" :x="xAt(i)" y="62" text-anchor="middle">{{ b }}</text>
        </g>
        <g v-for="(b, i) in mutBases" :key="'mb' + i">
          <circle class="base" :class="{ changed: mutChanged(i) }" :cx="xAt(i)" cy="146" r="13" />
          <text class="b2-text tiny" :x="xAt(i)" y="150" text-anchor="middle">{{ b }}</text>
        </g>
        <text class="b2-text small amber" x="310" y="108" text-anchor="middle">↓ {{ currentCase.kindLabel }} ↓</text>
        <text class="b2-text small" x="310" y="188" text-anchor="middle">mRNA 上相邻 3 个碱基决定 1 个氨基酸；黄色标记为发生改变的碱基</text>
        <text class="b2-text tiny" x="310" y="210" text-anchor="middle">基因突变不一定改变性状：密码子简并性、隐性突变、发生在非编码序列等</text>
      </svg>

      <div class="compare">
        <div class="row">
          <span class="row-label">突变前密码子</span>
          <div class="chips">
            <span v-for="(c, i) in currentCase.orig" :key="'oc' + i" class="codon" :class="{ changed: currentCase.changed.includes(i) }">{{ c }}</span>
          </div>
        </div>
        <div class="row">
          <span class="row-label">突变前氨基酸</span>
          <div class="chips">
            <span v-for="(a, i) in currentCase.origAa" :key="'oa' + i" class="aa" :class="{ changed: currentCase.changed.includes(i) }">{{ a }}</span>
          </div>
        </div>
        <div class="divider">↓ {{ currentCase.kindLabel }}</div>
        <div class="row">
          <span class="row-label">突变后密码子</span>
          <div class="chips">
            <span v-for="(c, i) in currentCase.mut" :key="'mc' + i" class="codon" :class="{ changed: currentCase.changed.includes(i), ellipsis: c === '…' }">{{ c }}</span>
          </div>
        </div>
        <div class="row">
          <span class="row-label">突变后氨基酸</span>
          <div class="chips">
            <span v-for="(a, i) in currentCase.mutAa" :key="'ma' + i" class="aa" :class="aaClass(i)">{{ a }}</span>
          </div>
        </div>
      </div>

      <div class="outcome" :class="{ unchanged: !currentCase.changedTrait }">
        <b>性状变化：{{ currentCase.trait }}</b>
        <p>{{ currentCase.explain }}</p>
        <p class="note">{{ currentCase.note }}</p>
      </div>

      <div class="notes">
        <p><b>基因突变：</b>DNA 分子中发生碱基的替换、增添或缺失，而引起的基因碱基序列的改变。主要发生在细胞分裂间期（DNA 复制时）。</p>
        <p><b>特点与意义：</b>普遍性、随机性、不定向性、低频性、多害少利性；是产生新基因的途径，是生物变异的根本来源，为生物进化提供原始材料。</p>
      </div>
    </template>

    <template v-else>
      <div class="picks">
        <span class="pick-label">重组类型：</span>
        <button :class="{ on: recMode === 'cross' }" @click="recMode = 'cross'">交叉互换</button>
        <button :class="{ on: recMode === 'free' }" @click="recMode = 'free'">自由组合</button>
      </div>

      <svg v-if="recMode === 'cross'" viewBox="0 0 620 250" role="img" aria-label="减数第一次分裂前期同源染色体非姐妹染色单体交叉互换示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="250" rx="14" />
        <text class="b2-text small amber" x="20" y="24">交叉互换：减数第一次分裂前期（四分体时期）</text>
        <text class="b2-text tiny" x="228" y="48">同源染色体 1</text>
        <text class="b2-text tiny" x="352" y="48">同源染色体 2</text>
        <rect x="228" y="64" width="14" height="130" rx="7" fill="#f472b6" />
        <circle cx="235" cy="98" r="5" fill="#fef3c7" />
        <rect x="260" y="64" width="14" height="62" rx="7" fill="#f472b6" />
        <rect x="260" y="132" width="14" height="62" rx="7" fill="#60a5fa" />
        <circle cx="267" cy="98" r="5" fill="#fef3c7" />
        <rect x="348" y="64" width="14" height="62" rx="7" fill="#60a5fa" />
        <rect x="348" y="132" width="14" height="62" rx="7" fill="#f472b6" />
        <circle cx="355" cy="98" r="5" fill="#fef3c7" />
        <rect x="380" y="64" width="14" height="130" rx="7" fill="#60a5fa" />
        <circle cx="387" cy="98" r="5" fill="#fef3c7" />
        <path d="M274 128 C292 146 324 146 342 128" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5 4" />
        <path d="M274 146 C292 128 324 128 342 146" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5 4" />
        <text class="b2-text tiny amber" x="311" y="112" text-anchor="middle">交叉互换</text>
        <text class="b2-text small" x="310" y="218" text-anchor="middle">同源染色体的非姐妹染色单体之间交换片段，非等位基因重新组合</text>
        <text class="b2-text tiny" x="310" y="240" text-anchor="middle">属于基因重组，不产生新基因；注意与非同源染色体间的易位区分</text>
      </svg>

      <svg v-else viewBox="0 0 620 250" role="img" aria-label="减数第一次分裂后期非同源染色体自由组合示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="250" rx="14" />
        <text class="b2-text small amber" x="20" y="24">自由组合：减数第一次分裂后期</text>
        <circle cx="160" cy="132" r="88" fill="none" stroke="#818cf8" stroke-width="2" stroke-dasharray="7 5" />
        <text class="b2-text tiny lilac" x="160" y="62" text-anchor="middle">初级性母细胞</text>
        <rect x="104" y="94" width="24" height="64" rx="10" fill="#f472b6" />
        <text class="b2-dark small" x="116" y="132" text-anchor="middle" font-weight="700">A</text>
        <rect x="146" y="146" width="24" height="64" rx="10" fill="#60a5fa" />
        <text class="b2-dark small" x="158" y="184" text-anchor="middle" font-weight="700">a</text>
        <rect x="194" y="86" width="18" height="42" rx="8" fill="#fbbf24" />
        <text class="b2-dark tiny" x="203" y="112" text-anchor="middle" font-weight="700">B</text>
        <rect x="210" y="160" width="18" height="42" rx="8" fill="#34d399" />
        <text class="b2-dark tiny" x="219" y="186" text-anchor="middle" font-weight="700">b</text>
        <text class="b2-accent arrow-text" x="288" y="138" text-anchor="middle">→</text>
        <text class="b2-text tiny green" x="465" y="42" text-anchor="middle">配子（4 种）</text>
        <g v-for="(g, i) in ['AB', 'Ab', 'aB', 'ab']" :key="g">
          <circle :cx="i % 2 === 0 ? 405 : 535" :cy="i < 2 ? 92 : 182" r="34" fill="#0f172a" stroke="#34d399" stroke-width="2" />
          <text class="b2-text mid green" :x="i % 2 === 0 ? 405 : 535" :y="i < 2 ? 97 : 187" text-anchor="middle" font-weight="700">{{ g }}</text>
        </g>
        <text class="b2-text small" x="310" y="240" text-anchor="middle">非同源染色体上的非等位基因随非同源染色体的自由组合而组合</text>
      </svg>

      <div class="outcome">
        <template v-if="recMode === 'cross'">
          <b>交叉互换型</b>
          <p>减数第一次分裂前期（四分体时期），同源染色体上的非姐妹染色单体之间发生交叉互换，导致同源染色体上的非等位基因重组。</p>
          <p class="note">实例：同源染色体上分别携带 A/a、B/b 时，交叉互换可产生新的基因组合；属于基因重组，不产生新基因。</p>
        </template>
        <template v-else>
          <b>自由组合型</b>
          <p>减数第一次分裂后期，非同源染色体自由组合，非同源染色体上的非等位基因随之自由组合，产生多种配子。</p>
          <p class="note">实例：含 A/a、B/b 两对等位基因的个体可产生 AB、Ab、aB、ab 4 种配子；n 对同源染色体可产生 2ⁿ 种配子（不考虑交叉互换）。</p>
        </template>
      </div>

      <div class="notes">
        <p><b>基因重组：</b>生物体进行有性生殖的过程中，控制不同性状的基因的重新组合；包括自由组合型、交叉互换型，基因工程也属于基因重组。</p>
        <p><b>与基因突变的区别：</b>基因突变产生新基因，是变异的根本来源；基因重组只使原有基因重新组合，产生新的基因型，是生物多样性的重要原因。</p>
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
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; margin-bottom: 8px; }
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 18px;
  font-size: 12.5px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.pick-label { font-size: 12px; color: #94a3b8; }
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; background: #0b1220; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-dark { fill: #0f172a; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 13px; }
.arrow-text { font-size: 26px; font-weight: 700; }
.amber { fill: #fcd34d; }
.green { fill: #6ee7b7; }
.lilac { fill: #c4b5fd; }
.base { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.base.changed { fill: #7c2d12; stroke: #fbbf24; stroke-width: 2.5; }
.compare { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.row { display: flex; align-items: flex-start; gap: 10px; margin: 5px 0; }
.row-label { flex: 0 0 84px; font-size: 11.5px; color: #94a3b8; padding-top: 5px; }
.chips { display: flex; flex-wrap: wrap; gap: 5px; flex: 1; }
.codon, .aa { border-radius: 7px; padding: 4px 8px; font-size: 11.5px; line-height: 1.4; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; }
.codon { font-family: Consolas, monospace; font-weight: 700; }
.codon.changed { border-color: #fbbf24; background: #422006; color: #fde68a; }
.codon.ellipsis { color: #64748b; border-color: #1e293b; background: transparent; }
.aa.changed, .aa.diff { border-color: #f87171; background: #450a0a; color: #fecaca; }
.aa.same { border-color: #34d399; background: #052e2b; color: #a7f3d0; }
.divider { text-align: center; color: #fbbf24; font-size: 11.5px; margin: 7px 0; font-weight: 700; }
.outcome { margin-top: 10px; background: #0b1220; border: 1px solid #92400e; border-radius: 12px; padding: 10px 12px; }
.outcome.unchanged { border-color: #0f766e; }
.outcome b { font-size: 12.5px; color: #fbbf24; }
.outcome.unchanged b { color: #6ee7b7; }
.outcome p { margin: 6px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.outcome .note { color: #fde68a; }
.notes { margin-top: 8px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 8px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 640px) {
  .row { flex-direction: column; gap: 4px; }
  .row-label { flex: none; padding-top: 0; }
}
</style>
