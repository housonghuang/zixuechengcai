<script setup lang="ts">
import { computed, ref } from 'vue'

type TabKey = 'griffith' | 'avery' | 'hershey'
type EnzymeKey = 'none' | 'protease' | 'rnase' | 'lipase' | 'dnase'

const tab = ref<TabKey>('griffith')
const gStep = ref(1)
const enzyme = ref<EnzymeKey>('none')
const hLabel = ref<'S' | 'P'>('S')
const hStep = ref(1)

const tabs: { key: TabKey; name: string }[] = [
  { key: 'griffith', name: '格里菲思：体内转化' },
  { key: 'avery', name: '艾弗里：体外转化' },
  { key: 'hershey', name: '赫尔希-蔡斯：噬菌体侵染' }
]

// ===== 格里菲思实验 =====
const griffithSteps = [
  {
    key: 1,
    label: '活 R 型菌',
    alive: true,
    sFound: false,
    showR: true,
    showS: false,
    showHeat: false,
    desc: '小鼠不死亡，体内分离不出 S 型菌。',
    conclusion: 'R 型菌菌落粗糙、无荚膜、无毒性，不致病。'
  },
  {
    key: 2,
    label: '活 S 型菌',
    alive: false,
    sFound: true,
    showR: false,
    showS: true,
    showHeat: false,
    desc: '小鼠死亡，从体内分离出 S 型活菌。',
    conclusion: 'S 型菌菌落光滑、有荚膜、有毒性，可致病。'
  },
  {
    key: 3,
    label: '加热致死的 S 型菌',
    alive: true,
    sFound: false,
    showR: false,
    showS: false,
    showHeat: true,
    desc: '小鼠不死亡，体内分离不出 S 型菌。',
    conclusion: '加热致死的 S 型菌失去致病能力。'
  },
  {
    key: 4,
    label: '加热致死的 S 型菌 + 活 R 型菌',
    alive: false,
    sFound: true,
    showR: true,
    showS: false,
    showHeat: true,
    desc: '小鼠死亡，从体内分离出 S 型活菌。',
    conclusion: '加热致死的 S 型菌中含有某种“转化因子”，能使 R 型菌转化为 S 型活菌。'
  }
]
const currentG = computed(() => griffithSteps.find((s) => s.key === gStep.value) ?? griffithSteps[0])

// ===== 艾弗里实验 =====
const enzymes: { key: EnzymeKey; name: string }[] = [
  { key: 'none', name: '不加酶（对照）' },
  { key: 'protease', name: '蛋白酶' },
  { key: 'rnase', name: 'RNA 酶' },
  { key: 'lipase', name: '酯酶' },
  { key: 'dnase', name: 'DNA 酶' }
]
const enzymeName = computed(() => enzymes.find((e) => e.key === enzyme.value)?.name ?? '')
const hasS = computed(() => enzyme.value !== 'dnase')
const averyNote = computed(() =>
  enzyme.value === 'dnase'
    ? 'DNA 被 DNA 酶分解后，转化活性消失，只出现 R 型菌，说明 DNA 是使 R 型菌产生稳定遗传变化的物质。'
    : enzyme.value === 'none'
      ? 'S 型菌细胞提取物能使部分 R 型菌转化为 S 型菌，作为对照说明提取物具有转化活性。'
      : `${enzymeName.value}专一去除提取物中的相应成分后，仍出现 S 型菌，说明该成分不是转化因子。`
)

const rColonies = [
  { x: 352, y: 126 },
  { x: 396, y: 104 },
  { x: 445, y: 112 },
  { x: 382, y: 172 },
  { x: 428, y: 194 },
  { x: 468, y: 164 },
  { x: 344, y: 182 }
]
const sColonies = [
  { x: 404, y: 140 },
  { x: 450, y: 138 },
  { x: 418, y: 214 }
]

// ===== 赫尔希-蔡斯实验 =====
const hSteps = [
  { key: 1, name: '① 同位素标记噬菌体' },
  { key: 2, name: '② 侵染细菌（保温）' },
  { key: 3, name: '③ 搅拌' },
  { key: 4, name: '④ 离心并检测放射性' }
]
const hStepName = computed(() => hSteps.find((s) => s.key === hStep.value)?.name ?? '')
const hDots = computed(() => {
  const sup: { x: number; y: number }[] = []
  const pre: { x: number; y: number }[] = []
  const highSup = hLabel.value === 'S'
  const supCount = highSup ? 9 : 2
  const preCount = highSup ? 2 : 9
  for (let i = 0; i < supCount; i++) sup.push({ x: 400 + (i % 3) * 36, y: 102 + Math.floor(i / 3) * 26 })
  for (let i = 0; i < preCount; i++) pre.push({ x: 400 + (i % 3) * 36, y: 210 + Math.floor(i / 3) * 26 })
  return { sup, pre }
})
const hResult = computed(() => {
  if (hStep.value === 1) {
    return hLabel.value === 'S'
      ? '用 ³⁵S 标记噬菌体的蛋白质外壳（培养基中含 ³⁵S）'
      : '用 ³²P 标记噬菌体的 DNA（培养基中含 ³²P）'
  }
  if (hStep.value === 2) return '保温：噬菌体侵染大肠杆菌，DNA 注入细菌，蛋白质外壳留在细菌外面'
  if (hStep.value === 3) return '搅拌：使吸附在细菌外表的噬菌体（蛋白质外壳）与细菌分离'
  return hLabel.value === 'S'
    ? '³⁵S 组：放射性主要在上清液中，沉淀物中很低 → 蛋白质外壳未进入细菌'
    : '³²P 组：放射性主要在沉淀物中，上清液中很低 → DNA 进入了细菌'
})
const hDesc = computed(() => {
  if (hStep.value === 1) {
    return hLabel.value === 'S'
      ? '标记方法：先用含 ³⁵S 的培养基培养大肠杆菌，再用噬菌体侵染，使噬菌体的蛋白质外壳被 ³⁵S 标记。'
      : '标记方法：先用含 ³²P 的培养基培养大肠杆菌，再用噬菌体侵染，使噬菌体的 DNA 被 ³²P 标记。'
  }
  if (hStep.value === 2) return '短时间保温，让噬菌体吸附并把 DNA 注入大肠杆菌，蛋白质外壳留在细菌外面。'
  if (hStep.value === 3) return '搅拌的目的是使吸附在细菌外表的噬菌体与细菌分离，而不是使 DNA 与蛋白质分离。'
  return '离心的目的是让上清液中析出重量较轻的噬菌体颗粒和蛋白质外壳，沉淀物中留下被侵染的大肠杆菌。'
})

function setTab(k: TabKey) {
  tab.value = k
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">DNA 是主要的遗传物质</span>
      <span class="sub">肺炎链球菌转化实验与噬菌体侵染细菌实验</span>
    </div>

    <div class="picks">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="setTab(t.key)">{{ t.name }}</button>
    </div>

    <!-- 格里菲思 -->
    <template v-if="tab === 'griffith'">
      <div class="picks sub-picks">
        <button v-for="s in griffithSteps" :key="s.key" :class="{ on: gStep === s.key }" @click="gStep = s.key">
          {{ s.key }}. {{ s.label }}
        </button>
      </div>
      <svg viewBox="0 0 620 300" role="img" aria-label="格里菲思肺炎链球菌体内转化实验示意图">
        <rect x="0" y="0" width="620" height="300" class="b2-bg" />
        <text x="310" y="24" text-anchor="middle" class="b2-accent" font-size="14">格里菲思：肺炎链球菌体内转化实验</text>

        <rect x="24" y="48" width="212" height="200" rx="12" class="b2-panel" />
        <text x="130" y="68" text-anchor="middle" class="b2-text" font-size="11">注射物质</text>

        <!-- 活 R 型菌（无荚膜） -->
        <template v-if="currentG.showR">
          <g v-for="p in [{ x: 86, y: 172 }, { x: 126, y: 190 }, { x: 158, y: 170 }]" :key="'r' + p.x">
            <circle :cx="p.x" cy="178" r="6" class="r-coccus" />
            <circle :cx="p.x + 11" cy="178" r="6" class="r-coccus" />
          </g>
          <text x="120" y="230" text-anchor="middle" class="b2-text" font-size="9.5">活 R 型菌（无荚膜）</text>
        </template>

        <!-- 活 S 型菌（有荚膜） -->
        <template v-if="currentG.showS">
          <g v-for="p in [{ x: 88, y: 118 }, { x: 150, y: 150 }]" :key="'s' + p.x">
            <ellipse :cx="p.x + 6" cy="126" rx="19" ry="12" class="s-capsule" />
            <circle :cx="p.x" cy="126" r="6" class="s-coccus" />
            <circle :cx="p.x + 12" cy="126" r="6" class="s-coccus" />
          </g>
          <text x="120" y="106" text-anchor="middle" class="b2-text" font-size="9.5">活 S 型菌（有荚膜）</text>
        </template>

        <!-- 加热致死的 S 型菌 -->
        <template v-if="currentG.showHeat">
          <g opacity="0.55">
            <g v-for="p in [{ x: 78, y: 118 }, { x: 146, y: 132 }]" :key="'h' + p.x">
              <ellipse :cx="p.x + 8" cy="128" rx="19" ry="12" class="s-capsule dead" />
              <circle :cx="p.x + 2" cy="128" r="6" class="s-coccus dead" />
              <circle :cx="p.x + 14" cy="128" r="6" class="s-coccus dead" />
            </g>
          </g>
          <text x="120" y="210" text-anchor="middle" class="b2-text" font-size="9.5">加热致死的 S 型菌</text>
        </template>

        <!-- 注射箭头 -->
        <line x1="242" y1="150" x2="296" y2="150" class="flow-arrow" />
        <text x="270" y="140" text-anchor="middle" class="b2-text" font-size="10">注射</text>

        <!-- 小鼠 -->
        <g :class="currentG.alive ? 'mouse alive' : 'mouse dead'">
          <path d="M 516 156 q 34 -8 48 22" class="mouse-tail" />
          <ellipse cx="436" cy="158" rx="82" ry="54" class="mouse-body" />
          <ellipse cx="366" cy="150" rx="38" ry="30" class="mouse-body" />
          <circle cx="348" cy="124" r="14" class="mouse-ear" />
          <circle cx="378" cy="124" r="14" class="mouse-ear" />
          <circle cx="352" cy="144" r="4" class="mouse-eye" />
          <template v-if="!currentG.alive">
            <line x1="344" y1="136" x2="360" y2="152" class="mouse-x" />
            <line x1="360" y1="136" x2="344" y2="152" class="mouse-x" />
          </template>
          <line x1="424" y1="210" x2="424" y2="228" class="mouse-leg" />
          <line x1="462" y1="210" x2="462" y2="228" class="mouse-leg" />
        </g>
        <text x="456" y="262" text-anchor="middle" class="b2-accent" font-size="13">
          {{ currentG.alive ? '小鼠存活' : '小鼠死亡' }}
        </text>
        <text x="456" y="54" text-anchor="middle" class="b2-text" font-size="10">
          {{ currentG.sFound ? '体内分离出 S 型活菌' : '体内未分离出 S 型菌' }}
        </text>
        <text x="310" y="286" text-anchor="middle" class="b2-text" font-size="11">{{ currentG.desc }}</text>
      </svg>
      <div class="info">
        <p class="feature"><b>步骤 {{ gStep }}：</b>{{ currentG.label }} → {{ currentG.desc }}</p>
        <p class="tip"><b>结论：</b>{{ currentG.conclusion }}格里菲思实验只能证明存在“转化因子”，不能证明转化因子是 DNA。</p>
      </div>
    </template>

    <!-- 艾弗里 -->
    <template v-else-if="tab === 'avery'">
      <div class="picks sub-picks">
        <button v-for="e in enzymes" :key="e.key" :class="{ on: enzyme === e.key }" @click="enzyme = e.key">
          {{ e.name }}
        </button>
      </div>
      <svg viewBox="0 0 620 300" role="img" aria-label="艾弗里肺炎链球菌体外转化实验示意图">
        <rect x="0" y="0" width="620" height="300" class="b2-bg" />
        <text x="310" y="24" text-anchor="middle" class="b2-accent" font-size="14">艾弗里：肺炎链球菌体外转化实验</text>

        <!-- 试管 -->
        <path d="M 92 62 L 92 190 Q 92 230 132 230 Q 172 230 172 190 L 172 62 Z" class="tube" />
        <path d="M 102 132 L 102 190 Q 102 220 132 220 Q 162 220 162 190 L 162 132 Z" class="liquid" />
        <text x="132" y="46" text-anchor="middle" class="b2-text" font-size="10">S 型菌细胞提取物</text>
        <rect x="76" y="78" width="112" height="24" rx="12" class="b2-panel enzyme-chip" />
        <text x="132" y="95" text-anchor="middle" class="b2-accent" font-size="11">{{ enzymeName }}</text>
        <text x="132" y="252" text-anchor="middle" class="b2-text" font-size="9.5">加入含 R 型菌的培养基</text>

        <line x1="196" y1="155" x2="286" y2="155" class="flow-arrow" />
        <text x="240" y="145" text-anchor="middle" class="b2-text" font-size="10">混合培养</text>

        <!-- 培养皿 -->
        <circle cx="424" cy="160" r="108" class="plate" />
        <circle cx="424" cy="160" r="94" class="plate-inner" />
        <circle v-for="(p, i) in rColonies" :key="'r' + i" :cx="p.x" :cy="p.y" r="5.5" class="r-coccus" />
        <template v-if="hasS">
          <g v-for="(p, i) in sColonies" :key="'s' + i">
            <ellipse :cx="p.x" :cy="p.y" rx="13" ry="9" class="s-capsule" />
            <circle :cx="p.x" :cy="p.y" r="5" class="s-coccus" />
          </g>
        </template>
        <text x="424" y="286" text-anchor="middle" class="b2-accent" font-size="11">
          {{ hasS ? '出现 R 型菌和 S 型菌落 → 转化发生' : '只出现 R 型菌落 → 转化未发生' }}
        </text>

        <!-- 图例 -->
        <circle cx="52" cy="274" r="5" class="r-coccus" />
        <text x="62" y="278" class="b2-text" font-size="9">R 型菌落</text>
        <ellipse cx="132" cy="274" rx="11" ry="8" class="s-capsule" />
        <circle cx="132" cy="274" r="4.5" class="s-coccus" />
        <text x="150" y="278" class="b2-text" font-size="9">S 型菌落</text>
      </svg>
      <div class="info">
        <p class="feature"><b>处理：</b>{{ enzymeName }}<span v-if="enzyme !== 'none'"> 处理 S 型菌细胞提取物</span>。{{ averyNote }}</p>
        <p class="tip">
          <b>实验思路：</b>把 DNA 与蛋白质、多糖等物质分开，单独、直接地观察它们的作用；只有 DNA 酶处理使转化活性消失，说明 DNA 是遗传物质。蛋白酶、RNA 酶、酯酶处理不影响转化活性。
        </p>
      </div>
    </template>

    <!-- 赫尔希-蔡斯 -->
    <template v-else>
      <div class="picks sub-picks">
        <button :class="{ on: hLabel === 'S' }" @click="hLabel = 'S'">³⁵S 标记蛋白质</button>
        <button :class="{ on: hLabel === 'P' }" @click="hLabel = 'P'">³²P 标记 DNA</button>
        <span class="sep"></span>
        <button v-for="s in hSteps" :key="s.key" :class="{ on: hStep === s.key }" @click="hStep = s.key">{{ s.name }}</button>
      </div>
      <svg viewBox="0 0 640 350" role="img" aria-label="赫尔希-蔡斯噬菌体侵染细菌实验示意图">
        <rect x="0" y="0" width="640" height="350" class="b2-bg" />
        <text x="320" y="24" text-anchor="middle" class="b2-accent" font-size="14">
          赫尔希-蔡斯：T2 噬菌体侵染大肠杆菌（{{ hLabel === 'S' ? '³⁵S 标记蛋白质外壳' : '³²P 标记 DNA' }}）
        </text>
        <text x="20" y="50" class="b2-text" font-size="11">{{ hStepName }}</text>

        <!-- 步骤 1：标记 -->
        <template v-if="hStep === 1">
          <polygon points="220,86 270,112 270,164 220,190 170,164 170,112" class="phage-head" :class="{ on: hLabel === 'S' }" />
          <path d="M 196 126 q 12 16 24 0 q 12 -16 24 0 q 0 26 -24 32 q -24 -6 -24 -32" class="dna-in" :class="{ on: hLabel === 'P' }" />
          <line x1="220" y1="190" x2="220" y2="244" class="phage-tail" />
          <line x1="200" y1="248" x2="240" y2="248" class="phage-tail" />
          <line x1="200" y1="248" x2="184" y2="266" class="phage-tail" />
          <line x1="240" y1="248" x2="256" y2="266" class="phage-tail" />
          <text x="310" y="120" class="b2-text" font-size="11" :class="{ 'accent-txt': hLabel === 'S' }">
            蛋白质外壳：{{ hLabel === 'S' ? '被 ³⁵S 标记' : '未被标记' }}
          </text>
          <text x="310" y="148" class="b2-text" font-size="11" :class="{ 'accent-txt': hLabel === 'P' }">
            DNA：{{ hLabel === 'P' ? '被 ³²P 标记' : '未被标记' }}
          </text>
          <text x="310" y="190" class="b2-text" font-size="10">
            {{ hLabel === 'S' ? '³⁵S 存在于蛋白质的含硫氨基酸中' : '³²P 存在于 DNA 的磷酸基团中' }}
          </text>
          <text x="310" y="220" class="b2-text" font-size="10">T2 噬菌体专性寄生在大肠杆菌中</text>
        </template>

        <!-- 步骤 2：侵染 -->
        <template v-else-if="hStep === 2">
          <rect x="340" y="176" width="250" height="82" rx="41" class="bacterium" />
          <text x="465" y="278" text-anchor="middle" class="b2-text" font-size="10">大肠杆菌（未被标记）</text>
          <polygon points="248,52 292,74 292,118 248,140 204,118 204,74" class="phage-head" :class="{ on: hLabel === 'S' }" />
          <line x1="248" y1="140" x2="300" y2="182" class="phage-tail" />
          <line x1="300" y1="182" x2="284" y2="196" class="phage-tail" />
          <line x1="300" y1="182" x2="318" y2="194" class="phage-tail" />
          <path d="M 248 92 q 14 12 26 0 q 14 -12 28 0 q 0 22 -28 26 q -28 -4 -26 -26" class="dna-in" :class="{ on: hLabel === 'P' }" />
          <path d="M 326 212 q 16 -14 32 0 q 16 14 32 0 q 16 -14 32 0 q 16 14 32 0" class="dna-in" :class="{ on: hLabel === 'P' }" />
          <text x="248" y="40" text-anchor="middle" class="b2-text" font-size="10">T2 噬菌体</text>
          <text x="500" y="80" text-anchor="middle" class="b2-text" font-size="10.5">保温：噬菌体吸附并注入 DNA</text>
          <text x="500" y="102" text-anchor="middle" class="b2-accent" font-size="10.5">蛋白质外壳留在细菌外面</text>
        </template>

        <!-- 步骤 3：搅拌 -->
        <template v-else-if="hStep === 3">
          <rect x="356" y="182" width="236" height="78" rx="39" class="bacterium" />
          <path d="M 382 220 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0" class="dna-in" :class="{ on: hLabel === 'P' }" />
          <g v-for="p in [{ x: 168, y: 116 }, { x: 252, y: 176 }, { x: 174, y: 244 }, { x: 320, y: 96 }]" :key="p.x" :transform="`translate(${p.x} ${p.y})`">
            <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" class="phage-head ghost" :class="{ on: hLabel === 'S' }" />
            <line x1="0" y1="28" x2="10" y2="48" class="phage-tail" />
          </g>
          <path d="M 418 122 a 54 54 0 0 1 62 40" class="stir" />
          <path d="M 480 172 l -16 -2 l 8 -14" class="stir" />
          <text x="500" y="86" text-anchor="middle" class="b2-accent" font-size="11">搅拌</text>
          <text x="500" y="108" text-anchor="middle" class="b2-text" font-size="10">使吸附在细菌外的噬菌体与细菌分离</text>
        </template>

        <!-- 步骤 4：离心与检测 -->
        <template v-else>
          <path d="M 392 72 L 392 276 Q 392 310 452 310 Q 512 310 512 276 L 512 72 Z" class="tube" />
          <path d="M 402 104 L 402 276 Q 402 300 452 300 Q 502 300 502 276 L 502 104 Z" class="supernatant" />
          <rect x="402" y="196" width="100" height="104" class="precipitate" />
          <g v-for="p in [{ x: 424, y: 280 }, { x: 452, y: 286 }, { x: 480, y: 280 }, { x: 438, y: 266 }, { x: 466, y: 266 }]" :key="p.x">
            <ellipse :cx="p.x" :cy="p.y" rx="13" ry="6" class="bacterium-pellet" />
          </g>
          <circle v-for="(d, i) in hDots.sup" :key="'sup' + i" :cx="d.x" :cy="d.y" r="5" :class="hLabel === 'S' ? 'dot-s' : 'dot-p'" />
          <circle v-for="(d, i) in hDots.pre" :key="'pre' + i" :cx="d.x" :cy="d.y" r="5" :class="hLabel === 'S' ? 'dot-s' : 'dot-p'" />
          <line x1="220" y1="142" x2="390" y2="142" class="leader" />
          <text x="214" y="146" text-anchor="end" class="b2-text" font-size="10.5">上清液：噬菌体颗粒、蛋白质外壳</text>
          <line x1="250" y1="244" x2="390" y2="244" class="leader" />
          <text x="244" y="248" text-anchor="end" class="b2-text" font-size="10.5">沉淀物：被侵染的大肠杆菌</text>
          <text x="528" y="128" class="b2-accent" font-size="10">上清液放射性：{{ hLabel === 'S' ? '高' : '低' }}</text>
          <text x="528" y="244" class="b2-accent" font-size="10">沉淀物放射性：{{ hLabel === 'S' ? '低' : '高' }}</text>
          <circle cx="534" cy="166" r="5" :class="hLabel === 'S' ? 'dot-s' : 'dot-p'" />
          <text x="546" y="170" class="b2-text" font-size="9.5">{{ hLabel === 'S' ? '³⁵S' : '³²P' }} 放射性</text>
        </template>

        <text x="320" y="342" text-anchor="middle" class="b2-accent" font-size="11">{{ hResult }}</text>
      </svg>
      <div class="info">
        <p class="feature"><b>{{ hStepName }}：</b>{{ hDesc }}</p>
        <p class="tip">
          <b>结论：</b>{{ hResult }}。噬菌体侵染细菌时 DNA 进入细菌细胞中，蛋白质外壳留在外面，子代噬菌体的性状通过亲代 DNA 遗传，因此 DNA 是遗传物质。
        </p>
      </div>
    </template>

    <div class="notes">
      <p v-if="tab === 'hershey'"><b>误差分析：</b>³²P 标记组上清液出现少量放射性，可能是保温时间过短部分噬菌体未侵入细菌，或保温时间过长部分细菌裂解释放子代噬菌体；³⁵S 标记组沉淀物出现少量放射性，可能是搅拌不充分，部分蛋白质外壳仍吸附在细菌表面。</p>
      <p><b>综合结论：</b>一切有细胞结构的生物，遗传物质都是 DNA；少数病毒（如烟草花叶病毒、HIV 等 RNA 病毒）的遗传物质是 RNA。因此说 DNA 是主要的遗传物质。</p>
      <p><b>易错提醒：</b>格里菲思实验只证明存在“转化因子”；艾弗里实验的关键是把各成分分开单独观察；噬菌体实验中搅拌是使吸附的噬菌体与细菌分开，离心是使轻重物质分层。</p>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.sub-picks { margin-top: -2px; }
.sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.accent-txt { fill: #fbbf24; }
.tube { fill: #0f172a; stroke: #93c5fd; stroke-width: 2.5; }
.liquid { fill: #1e3a8a; opacity: 0.85; }
.enzyme-chip { stroke: #3b82f6; }
.flow-arrow { stroke: #fbbf24; stroke-width: 2.5; stroke-linecap: round; }
.r-coccus { fill: #60a5fa; stroke: #bfdbfe; stroke-width: 1; }
.s-capsule { fill: #422006; stroke: #fb923c; stroke-width: 1.5; }
.s-capsule.dead { fill: none; stroke-dasharray: 3 2; stroke: #94a3b8; }
.s-coccus { fill: #fb923c; }
.s-coccus.dead { fill: #64748b; }
.mouse-body { fill: #0f172a; stroke: #cbd5e1; stroke-width: 2; }
.mouse-ear { fill: #1e293b; stroke: #cbd5e1; stroke-width: 1.5; }
.mouse-tail { fill: none; stroke: #cbd5e1; stroke-width: 2; stroke-linecap: round; }
.mouse-leg { stroke: #cbd5e1; stroke-width: 2; stroke-linecap: round; }
.mouse-eye { fill: #e2e8f0; }
.mouse-x { stroke: #f87171; stroke-width: 2.5; stroke-linecap: round; }
.mouse.dead .mouse-body, .mouse.dead .mouse-tail, .mouse.dead .mouse-leg { stroke: #f87171; }
.plate { fill: #0f172a; stroke: #93c5fd; stroke-width: 2.5; }
.plate-inner { fill: #111c33; stroke: #334155; stroke-width: 1.5; }
.phage-head { fill: #0f172a; stroke: #94a3b8; stroke-width: 2.5; }
.phage-head.on { fill: #431407; stroke: #fb923c; }
.phage-head.ghost { fill: none; stroke-dasharray: 4 3; }
.dna-in { fill: none; stroke: #64748b; stroke-width: 3; stroke-linecap: round; }
.dna-in.on { stroke: #4ade80; }
.phage-tail { stroke: #93c5fd; stroke-width: 3; stroke-linecap: round; }
.bacterium { fill: #0f172a; stroke: #34d399; stroke-width: 2.5; }
.bacterium-pellet { fill: #34d399; opacity: 0.7; }
.stir { fill: none; stroke: #fbbf24; stroke-width: 2.5; stroke-linecap: round; }
.supernatant { fill: #172554; opacity: 0.9; }
.precipitate { fill: #052e16; opacity: 0.9; }
.dot-s { fill: #fb923c; stroke: #fed7aa; stroke-width: 1; }
.dot-p { fill: #4ade80; stroke: #bbf7d0; stroke-width: 1; }
.leader { stroke: #94a3b8; stroke-width: 1.2; stroke-dasharray: 4 3; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; margin-top: 10px; }
.feature { margin: 0; font-size: 12.5px; color: #cbd5e1; line-height: 1.75; }
.feature b { color: #93c5fd; }
.tip { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.tip b { color: #fbbf24; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
</style>
