<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'structure' | 'number' | 'breeding'
type SvType = 'deletion' | 'duplication' | 'inversion' | 'translocation'
type NumCase = 'fly' | 'wheat' | 'trisomy'
type Breed = 'haploid' | 'polyploid'

const tabs: { key: Tab; label: string }[] = [
  { key: 'structure', label: '染色体结构变异' },
  { key: 'number', label: '染色体数目变异与染色体组' },
  { key: 'breeding', label: '单倍体与多倍体育种' }
]

interface SvInfo {
  label: string
  desc: string
  example: string
  mutated: string[]
  changed: number[]
  mark: string
}

const svInfo: Record<SvType, SvInfo> = {
  deletion: {
    label: '缺失',
    desc: '染色体中某一片段缺失，导致排列在染色体上的基因数目减少。',
    example: '实例：人的 5 号染色体部分缺失会引起猫叫综合征。',
    mutated: ['A', 'B', 'C', 'E', 'F'],
    changed: [],
    mark: 'D 片段缺失'
  },
  duplication: {
    label: '重复',
    desc: '染色体中增加某一片段，导致排列在染色体上的基因数目增加。',
    example: '实例：果蝇 X 染色体某片段重复可形成棒状眼。',
    mutated: ['A', 'B', 'C', 'D', 'D', 'E', 'F'],
    changed: [3, 4],
    mark: 'D 片段重复'
  },
  inversion: {
    label: '倒位',
    desc: '染色体中某一片段位置颠倒，导致排列在染色体上的基因顺序发生改变。',
    example: '实例：C、D 片段倒位后变为 D、C；倒位杂合子减数分裂时可形成倒位环。',
    mutated: ['A', 'B', 'D', 'C', 'E', 'F'],
    changed: [2, 3],
    mark: 'C、D 片段倒位'
  },
  translocation: {
    label: '易位',
    desc: '染色体的某一片段移接到另一条非同源染色体上，属于染色体结构变异。',
    example: '实例：非同源染色体之间片段移接，如慢性粒细胞白血病患者的费城染色体（9 号与 22 号染色体易位）。',
    mutated: ['A', 'B', 'C', 'D'],
    changed: [],
    mark: 'E、F 片段移接到非同源染色体 2 上'
  }
}

interface NumInfo {
  label: string
  title: string
  desc: string
  groups: string
  perGroup: string
  detail: string
}

const numCases: Record<NumCase, NumInfo> = {
  fly: {
    label: '果蝇',
    title: '果蝇体细胞：2n = 8',
    desc: '果蝇体细胞中有 4 对同源染色体，共 8 条染色体，含有 2 个染色体组；每个染色体组由 4 条形态、功能各不相同的非同源染色体组成。',
    groups: '2 个染色体组',
    perGroup: '每组 4 条',
    detail: '同种形态的染色体有 2 条 → 含有 2 个染色体组。'
  },
  wheat: {
    label: '普通小麦',
    title: '普通小麦体细胞：6n = 42',
    desc: '普通小麦是六倍体，体细胞中有 42 条染色体，含有 6 个染色体组；每个染色体组有 7 条染色体。其配子含 3 个染色体组、21 条染色体。',
    groups: '6 个染色体组',
    perGroup: '每组 7 条',
    detail: '同种形态的染色体有 6 条 → 含有 6 个染色体组。'
  },
  trisomy: {
    label: '21 三体综合征',
    title: '21 三体综合征：47 条染色体',
    desc: '患者体细胞中 21 号染色体有 3 条，比正常人多 1 条，属于个别染色体数目增加引起的染色体数目变异。',
    groups: '个别染色体增加',
    perGroup: '47 = 46 + 1',
    detail: '21 号染色体多 1 条，形成 21 三体；唐氏综合征属于染色体异常遗传病。'
  }
}

const origSegments = ['A', 'B', 'C', 'D', 'E', 'F']
const svKeys = Object.keys(svInfo) as SvType[]
const numKeys = Object.keys(numCases) as NumCase[]
const flyPairs = [
  { h: 110, color: '#60a5fa' },
  { h: 96, color: '#f472b6' },
  { h: 74, color: '#fbbf24' },
  { h: 48, color: '#34d399' }
]
const wheatHeights = [42, 38, 34, 30, 44, 28, 36]
const wheatColors = ['#60a5fa', '#f472b6', '#fbbf24', '#34d399', '#a78bfa', '#fb923c', '#22d3ee']
const haploidBoxes = [
  { x: 20, title: '二倍体植株', sub: '2n（如 Aa）', bars: ['#f472b6', '#60a5fa', '#fbbf24', '#34d399'] },
  { x: 245, title: '单倍体幼苗', sub: 'n（如 A、a）', bars: ['#f472b6', '#fbbf24'] },
  { x: 470, title: '纯合二倍体', sub: '2n（AA 或 aa）', bars: ['#f472b6', '#f472b6', '#fbbf24', '#fbbf24'] }
]

const tab = ref<Tab>('structure')
const sv = ref<SvType>('deletion')
const numCase = ref<NumCase>('fly')
const breed = ref<Breed>('haploid')

const curSv = computed(() => svInfo[sv.value])
const curNum = computed(() => numCases[numCase.value])

function wheatBarX(g: number, c: number) {
  return 34 + (g - 1) * 97 + ((c - 1) % 4) * 16
}
function wheatBarY(c: number) {
  return 56 + Math.floor((c - 1) / 4) * 70
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">染色体变异</span>
      <span class="sub">切换变异类型和实例，认识染色体结构、数目变异及育种应用</span>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">
        {{ t.label }}
      </button>
    </div>

    <!-- 染色体结构变异 -->
    <template v-if="tab === 'structure'">
      <div class="picks">
        <span class="pick-label">变异类型：</span>
        <button v-for="key in svKeys" :key="key" :class="{ on: sv === key }" @click="sv = key">
          {{ svInfo[key].label }}
        </button>
      </div>
      <svg viewBox="0 0 620 250" role="img" aria-label="染色体结构变异示意图：缺失、重复、倒位、易位">
        <rect class="b2-bg" x="0" y="0" width="620" height="250" rx="14" />
        <text class="b2-text small b2-accent" x="20" y="24">染色体结构变异：{{ curSv.label }}</text>
        <g v-if="sv !== 'translocation'">
          <text class="b2-text tiny" x="20" y="74">原染色体</text>
          <g v-for="(s, i) in origSegments" :key="'o' + i">
            <rect class="b2-panel seg" :class="{ removed: sv === 'deletion' && i === 3 }" :x="130 + i * 68" y="52" width="62" height="40" rx="8" />
            <text class="b2-text mid" :x="161 + i * 68" y="78" text-anchor="middle">{{ s }}</text>
          </g>
          <text class="b2-text small b2-accent" x="310" y="124" text-anchor="middle">↓ 变异（{{ curSv.label }}）</text>
          <text class="b2-text tiny" x="20" y="168">变异后</text>
          <g v-for="(s, i) in curSv.mutated" :key="'m' + i">
            <rect class="b2-panel seg" :class="{ changed: curSv.changed.includes(i) }" :x="130 + i * 68" y="146" width="62" height="40" rx="8" />
            <text class="b2-text mid" :x="161 + i * 68" y="172" text-anchor="middle">{{ s }}</text>
          </g>
          <text class="b2-text small b2-accent" x="310" y="216" text-anchor="middle">{{ curSv.mark }}</text>
          <text class="b2-text tiny" x="310" y="238" text-anchor="middle">染色体结构变异会改变排列在染色体上的基因数目或排列顺序</text>
        </g>
        <g v-else>
          <text class="b2-text tiny" x="20" y="42">原染色体</text>
          <g v-for="(s, i) in origSegments" :key="'ta' + i">
            <rect class="b2-panel seg chr1" :x="36 + i * 42" y="50" width="38" height="36" rx="7" />
            <text class="b2-text small" :x="55 + i * 42" y="73" text-anchor="middle">{{ s }}</text>
          </g>
          <g v-for="(s, i) in ['M', 'N', 'O', 'P']" :key="'tb' + i">
            <rect class="b2-panel seg chr2" :x="308 + i * 42" y="50" width="38" height="36" rx="7" />
            <text class="b2-text small" :x="327 + i * 42" y="73" text-anchor="middle">{{ s }}</text>
          </g>
          <text class="b2-text small b2-accent" x="310" y="108" text-anchor="middle">↓ 易位（E、F 片段移接）</text>
          <text class="b2-text tiny" x="20" y="138">变异后</text>
          <g v-for="(s, i) in ['A', 'B', 'C', 'D']" :key="'ma' + i">
            <rect class="b2-panel seg chr1" :x="36 + i * 42" y="126" width="38" height="36" rx="7" />
            <text class="b2-text small" :x="55 + i * 42" y="149" text-anchor="middle">{{ s }}</text>
          </g>
          <g v-for="(s, i) in ['M', 'N', 'O', 'P', 'E', 'F']" :key="'mb' + i">
            <rect class="b2-panel seg" :class="i < 4 ? 'chr2' : 'changed'" :x="308 + i * 42" y="126" width="38" height="36" rx="7" />
            <text class="b2-text small" :x="327 + i * 42" y="149" text-anchor="middle">{{ s }}</text>
          </g>
          <text class="b2-text small b2-accent" x="310" y="190" text-anchor="middle">{{ curSv.mark }}</text>
          <text class="b2-text tiny" x="310" y="212" text-anchor="middle">蓝色：染色体 1；粉色：染色体 2（非同源染色体）</text>
          <text class="b2-text tiny" x="310" y="234" text-anchor="middle">易位属于染色体结构变异；同源染色体非姐妹染色单体交叉互换属于基因重组</text>
        </g>
      </svg>
      <div class="info">
        <b>{{ curSv.label }}</b>
        <p>{{ curSv.desc }}</p>
        <p class="example">{{ curSv.example }}</p>
      </div>
    </template>

    <!-- 染色体数目变异与染色体组 -->
    <template v-else-if="tab === 'number'">
      <div class="picks">
        <span class="pick-label">实例：</span>
        <button v-for="key in numKeys" :key="key" :class="{ on: numCase === key }" @click="numCase = key">
          {{ numCases[key].label }}
        </button>
      </div>
      <svg viewBox="0 0 620 250" role="img" aria-label="染色体数目变异与染色体组示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="250" rx="14" />
        <template v-if="numCase === 'fly'">
          <text class="b2-text small b2-accent" x="20" y="24">果蝇体细胞：4 对同源染色体，2 个染色体组</text>
          <text class="b2-text tiny" x="310" y="54" text-anchor="middle">4 对同源染色体 = 8 条染色体（2n = 8）</text>
          <g v-for="(p, i) in flyPairs" :key="'fly' + i">
            <rect :x="75 + i * 125" :y="196 - p.h" width="16" :height="p.h" rx="8" :fill="p.color" />
            <rect :x="101 + i * 125" :y="196 - p.h" width="16" :height="p.h" rx="8" :fill="p.color" opacity="0.78" />
            <text class="b2-text small" :x="96 + i * 125" y="218" text-anchor="middle">第 {{ i + 1 }} 对</text>
          </g>
          <text class="b2-text small" x="310" y="240" text-anchor="middle">一种形态的染色体有 2 条 → 2 个染色体组（每组 4 条非同源染色体）</text>
        </template>
        <template v-else-if="numCase === 'wheat'">
          <text class="b2-text small b2-accent" x="20" y="24">普通小麦体细胞：6 个染色体组 × 7 条 = 42 条（6n = 42）</text>
          <g v-for="g in 6" :key="'wg' + g">
            <rect class="b2-panel" :x="24 + (g - 1) * 97" y="42" width="80" height="154" rx="12" />
            <g v-for="c in 7" :key="'wc' + c">
              <rect :x="wheatBarX(g, c)" :y="wheatBarY(c)" width="10" :height="wheatHeights[c - 1]" rx="5" :fill="wheatColors[c - 1]" />
            </g>
            <text class="b2-text tiny" :x="64 + (g - 1) * 97" y="214" text-anchor="middle">第 {{ g }} 组</text>
          </g>
          <text class="b2-text small" x="310" y="240" text-anchor="middle">每组含 7 条非同源染色体；同种形态有 6 条 → 6 个染色体组</text>
        </template>
        <template v-else>
          <text class="b2-text small b2-accent" x="20" y="24">21 三体综合征：体细胞 47 条染色体（个别染色体数目增加）</text>
          <rect class="b2-panel" x="40" y="48" width="240" height="152" rx="14" />
          <text class="b2-text small" x="160" y="74" text-anchor="middle">正常：46 条</text>
          <text class="b2-text tiny" x="160" y="96" text-anchor="middle">21 号染色体：2 条</text>
          <rect x="120" y="116" width="18" height="58" rx="9" fill="#60a5fa" />
          <rect x="166" y="116" width="18" height="58" rx="9" fill="#60a5fa" />
          <text class="b2-text tiny" x="160" y="190" text-anchor="middle">一对 21 号染色体</text>
          <rect class="b2-panel" x="340" y="48" width="240" height="152" rx="14" />
          <text class="b2-text small" x="460" y="74" text-anchor="middle">患者：47 条</text>
          <text class="b2-text tiny red" x="460" y="96" text-anchor="middle">21 号染色体：3 条</text>
          <rect x="406" y="116" width="18" height="58" rx="9" fill="#f472b6" />
          <rect x="451" y="116" width="18" height="58" rx="9" fill="#f472b6" />
          <rect x="496" y="116" width="18" height="58" rx="9" fill="#f87171" stroke="#fbbf24" stroke-width="2" />
          <text class="b2-text tiny" x="460" y="190" text-anchor="middle">21 号染色体多 1 条</text>
          <text class="b2-text small" x="310" y="232" text-anchor="middle">47 = 46 + 1；唐氏综合征属于染色体异常遗传病</text>
        </template>
      </svg>
      <div class="info">
        <b>{{ curNum.title }}</b>
        <p>{{ curNum.desc }}</p>
        <div class="stat-row">
          <span><small>染色体组数</small><strong>{{ curNum.groups }}</strong></span>
          <span><small>每组染色体</small><strong>{{ curNum.perGroup }}</strong></span>
          <span><small>判断依据</small><strong>{{ curNum.detail }}</strong></span>
        </div>
        <p class="example">染色体组：细胞中的一组非同源染色体，在形态和功能上各不相同，但又互相协调，共同控制生物的生长、发育、遗传和变异。</p>
      </div>
    </template>

    <!-- 单倍体与多倍体育种 -->
    <template v-else>
      <div class="picks">
        <span class="pick-label">育种方式：</span>
        <button :class="{ on: breed === 'haploid' }" @click="breed = 'haploid'">单倍体育种</button>
        <button :class="{ on: breed === 'polyploid' }" @click="breed = 'polyploid'">多倍体育种</button>
      </div>
      <svg v-if="breed === 'haploid'" viewBox="0 0 620 230" role="img" aria-label="单倍体育种流程图">
        <rect class="b2-bg" x="0" y="0" width="620" height="230" rx="14" />
        <text class="b2-text small b2-accent" x="20" y="24">单倍体育种：花药离体培养 + 秋水仙素处理</text>
        <g v-for="(b, i) in haploidBoxes" :key="b.title">
          <rect class="b2-panel breed-box" :x="b.x" y="70" width="130" height="92" rx="12" />
          <text class="b2-text small" :x="b.x + 65" y="98" text-anchor="middle" font-weight="700">{{ b.title }}</text>
          <text class="b2-text tiny" :x="b.x + 65" y="118" text-anchor="middle">{{ b.sub }}</text>
          <rect
            v-for="(c, k) in b.bars"
            :key="k"
            :x="b.x + 65 - (b.bars.length * 18 - 8) / 2 + k * 18"
            y="134"
            width="10"
            height="18"
            rx="5"
            :fill="c"
          />
        </g>
        <line x1="156" y1="116" x2="236" y2="116" stroke="#34d399" stroke-width="2.5" />
        <path d="M232 110 L242 116 L232 122 Z" fill="#34d399" />
        <text class="b2-text small green" x="197" y="102" text-anchor="middle">花药离体培养</text>
        <line x1="381" y1="116" x2="461" y2="116" stroke="#34d399" stroke-width="2.5" />
        <path d="M457 110 L467 116 L457 122 Z" fill="#34d399" />
        <text class="b2-text small green" x="422" y="102" text-anchor="middle">秋水仙素处理</text>
        <text class="b2-text small" x="310" y="190" text-anchor="middle">原理：染色体数目变异；花药离体培养获得单倍体，再用秋水仙素使染色体数目加倍</text>
        <text class="b2-text tiny" x="310" y="214" text-anchor="middle">优点：明显缩短育种年限，后代不发生性状分离；单倍体不一定只含一个染色体组</text>
      </svg>
      <svg v-else viewBox="0 0 620 260" role="img" aria-label="多倍体育种与三倍体无子西瓜示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="260" rx="14" />
        <text class="b2-text small b2-accent" x="20" y="24">多倍体育种：秋水仙素使染色体数目加倍</text>
        <rect class="b2-panel breed-box" x="40" y="44" width="160" height="56" rx="12" />
        <text class="b2-text small" x="120" y="68" text-anchor="middle" font-weight="700">二倍体幼苗（2n）</text>
        <text class="b2-text tiny" x="120" y="88" text-anchor="middle">染色体 2 组</text>
        <line x1="206" y1="72" x2="396" y2="72" stroke="#34d399" stroke-width="2.5" />
        <path d="M392 66 L402 72 L392 78 Z" fill="#34d399" />
        <text class="b2-text small green" x="300" y="60" text-anchor="middle">秋水仙素处理</text>
        <text class="b2-text tiny" x="300" y="94" text-anchor="middle">抑制有丝分裂前期纺锤体形成</text>
        <rect class="b2-panel breed-box good" x="410" y="44" width="170" height="56" rx="12" />
        <text class="b2-text small" x="495" y="68" text-anchor="middle" font-weight="700">四倍体植株（4n）</text>
        <text class="b2-text tiny" x="495" y="88" text-anchor="middle">染色体 4 组</text>
        <text class="b2-text small b2-accent" x="310" y="126" text-anchor="middle">实例：三倍体无子西瓜</text>
        <rect class="b2-panel breed-box" x="40" y="142" width="110" height="56" rx="12" />
        <text class="b2-text small" x="95" y="166" text-anchor="middle" font-weight="700">四倍体（母本）</text>
        <text class="b2-text tiny" x="95" y="186" text-anchor="middle">4n</text>
        <text class="b2-text mid" x="167" y="177" text-anchor="middle">×</text>
        <rect class="b2-panel breed-box" x="180" y="142" width="110" height="56" rx="12" />
        <text class="b2-text small" x="235" y="166" text-anchor="middle" font-weight="700">二倍体（父本）</text>
        <text class="b2-text tiny" x="235" y="186" text-anchor="middle">2n</text>
        <line x1="296" y1="170" x2="350" y2="170" stroke="#34d399" stroke-width="2.5" />
        <path d="M346 164 L356 170 L346 176 Z" fill="#34d399" />
        <text class="b2-text tiny green" x="324" y="158" text-anchor="middle">杂交</text>
        <rect class="b2-panel breed-box good" x="360" y="142" width="222" height="56" rx="12" />
        <text class="b2-text small" x="471" y="166" text-anchor="middle" font-weight="700">三倍体植株（3n，无子西瓜）</text>
        <text class="b2-text tiny" x="471" y="186" text-anchor="middle">联会紊乱，不能形成正常配子</text>
        <text class="b2-text small" x="310" y="226" text-anchor="middle">无子原因：三倍体减数分裂时同源染色体联会紊乱，不能形成正常配子</text>
        <text class="b2-text tiny" x="310" y="248" text-anchor="middle">秋水仙素作用时期是有丝分裂前期；低温处理也能抑制纺锤体形成，使染色体数目加倍</text>
      </svg>
      <div class="info">
        <template v-if="breed === 'haploid'">
          <b>单倍体育种</b>
          <p>方法：花药（花粉）离体培养获得单倍体幼苗 → 用秋水仙素处理使染色体数目加倍，得到纯合二倍体植株。</p>
          <p>原理：染色体数目变异。优点：明显缩短育种年限，后代不发生性状分离；缺点：技术较复杂，需与植物组织培养结合。</p>
          <p class="example">注意：单倍体是由配子直接发育而来的个体，不一定只含一个染色体组；如六倍体小麦的单倍体含 3 个染色体组、21 条染色体。</p>
        </template>
        <template v-else>
          <b>多倍体育种</b>
          <p>方法：用秋水仙素处理萌发的种子或幼苗，抑制细胞分裂前期纺锤体的形成，使染色体不能移向细胞两极，从而引起细胞内染色体数目加倍。</p>
          <p>原理：染色体数目变异。实例：三倍体无子西瓜（四倍体母本 × 二倍体父本获得三倍体种子，开花时用二倍体花粉刺激子房发育成果实）、八倍体小黑麦；多倍体植株常表现为器官较大、营养物质含量高。</p>
          <p class="example">注意：三倍体西瓜无子是因为减数分裂时联会紊乱、不能形成正常配子，不是不能开花。</p>
        </template>
      </div>
    </template>

    <div class="notes">
      <p><b>结构变异与基因重组：</b>非同源染色体之间交换片段属于染色体结构变异中的易位；同源染色体的非姐妹染色单体之间交叉互换属于基因重组。</p>
      <p><b>概念辨析：</b>由受精卵发育而来、体细胞含两个染色体组的个体是二倍体；含三个或三个以上染色体组的个体是多倍体；由配子直接发育而来的个体是单倍体。</p>
    </div>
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
.tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 12px;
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
.b2-accent { fill: #fcd34d; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 13px; }
.green { fill: #6ee7b7; }
.red { fill: #fca5a5; }
.b2-panel.seg { stroke: #64748b; stroke-width: 1.5; }
.b2-panel.seg.chr1 { fill: rgba(96, 165, 250, 0.16); stroke: #60a5fa; stroke-width: 2; }
.b2-panel.seg.chr2 { fill: rgba(244, 114, 182, 0.16); stroke: #f472b6; stroke-width: 2; }
.b2-panel.seg.removed { fill: #450a0a; stroke: #f87171; stroke-width: 2; stroke-dasharray: 5 3; }
.b2-panel.seg.changed { fill: #422006; stroke: #fbbf24; stroke-width: 2.5; }
.b2-panel.breed-box.good { stroke: #34d399; }
.info { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.info > b { color: #fbbf24; font-size: 13px; }
.info p { margin: 6px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.info .example { color: #fde68a; }
.stat-row { display: grid; grid-template-columns: 0.9fr 0.8fr 1.5fr; gap: 8px; margin-top: 9px; }
.stat-row span { background: #0f172a; border: 1px solid #334155; border-radius: 9px; padding: 7px 9px; display: flex; flex-direction: column; gap: 3px; }
.stat-row small { font-size: 10px; color: #94a3b8; }
.stat-row strong { font-size: 12px; color: #7dd3fc; font-weight: 600; line-height: 1.5; }
.notes { margin-top: 8px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 8px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 640px) {
  .stat-row { grid-template-columns: 1fr; }
}
</style>
