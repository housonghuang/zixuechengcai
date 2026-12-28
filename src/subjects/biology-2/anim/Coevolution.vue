<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'coevolution' | 'diversity' | 'history' | 'theory'
type ExampleKey = 'orchid' | 'cheetah' | 'sex'
type LevelKey = 'gene' | 'species' | 'ecosystem'

const tabs: { key: Tab; label: string }[] = [
  { key: 'coevolution', label: '协同进化实例' },
  { key: 'diversity', label: '生物多样性三层次' },
  { key: 'history', label: '生物进化历程' },
  { key: 'theory', label: '现代进化理论与保护' }
]
const tab = ref<Tab>('coevolution')

const example = ref<ExampleKey>('orchid')
const examples: { key: ExampleKey; label: string }[] = [
  { key: 'orchid', label: '兰花与传粉蛾' },
  { key: 'cheetah', label: '猎豹与羚羊' },
  { key: 'sex', label: '有性生殖与捕食者' }
]
const exampleDescs: Record<ExampleKey, string> = {
  orchid: '某些兰花具有细长的花距，花蜜藏在花距底部；具有相应细长口器的蛾类才能吸到花蜜并为其传粉。兰花与传粉蛾在相互影响中相互适应、协同进化。',
  cheetah: '捕食者捕食能力增强，被捕食者奔跑和躲避能力也增强；双方在相互选择中“军备竞赛”，协同进化，并非“你死我活”的单向关系。',
  sex: '有性生殖过程中基因重组产生丰富的变异类型，使后代更能适应复杂多变的环境（包括捕食者的选择）；捕食者与被捕食者在相互选择中协同进化。'
}
const cheetahSpots = [
  [140, 136], [160, 130], [180, 140], [200, 134], [220, 140], [160, 146], [192, 146], [214, 128]
]

const level = ref<LevelKey>('gene')
const levels: { key: LevelKey; label: string; desc: string }[] = [
  {
    key: 'gene',
    label: '遗传多样性（基因多样性）',
    desc: '同一物种内不同个体之间基因的差异，是生物多样性的根本原因，为生物适应环境和育种提供基础（如不同品种的水稻）。'
  },
  {
    key: 'species',
    label: '物种多样性',
    desc: '地球上多种多样的生物种类，是生物多样性最直观的体现，也是维持生态系统稳定的重要基础。'
  },
  {
    key: 'ecosystem',
    label: '生态系统多样性',
    desc: '生态系统类型和组成的多样性，如森林、草原、湿地、海洋等生态系统，保障物质循环和能量流动。'
  }
]
const curLevel = computed(() => levels.find((l) => l.key === level.value) ?? levels[0])

const era = ref(0)
const eraInfos = [
  {
    name: '前寒武纪',
    time: '约 46 亿年前起',
    title: '原核生物 → 真核生物',
    points: [
      '地球形成初期出现原始生命，早期以原核生物（如蓝细菌）为主；',
      '蓝细菌光合作用释放氧气，逐渐改变原始大气成分；',
      '后来出现真核生物，并逐渐出现多细胞生物。'
    ]
  },
  {
    name: '古生代',
    time: '约 5.41—2.52 亿年前',
    title: '海洋无脊椎动物 → 鱼类 → 两栖类',
    points: [
      '早期：寒武纪大爆发，三叶虫等海洋无脊椎动物繁盛；',
      '中期：鱼类繁盛，蕨类植物逐渐繁盛；',
      '后期：两栖类出现，生物由水生向陆生过渡。'
    ]
  },
  {
    name: '中生代',
    time: '约 2.52—0.66 亿年前',
    title: '爬行动物与裸子植物繁盛',
    points: [
      '爬行动物（恐龙等）繁盛，被称为“爬行动物时代”；',
      '裸子植物繁盛，成为主要的植物类群；',
      '鸟类出现，哺乳动物开始发展。'
    ]
  },
  {
    name: '新生代',
    time: '约 6600 万年前至今',
    title: '哺乳动物与被子植物繁盛',
    points: [
      '哺乳动物和被子植物繁盛；',
      '人类出现；',
      '生物进化总体趋势：从简单到复杂、从低等到高等、从水生到陆生。'
    ]
  }
]
const curEra = computed(() => eraInfos[era.value])

const theoryPoints = [
  '① 种群是生物进化的基本单位',
  '② 突变和基因重组提供进化的原材料',
  '③ 自然选择使基因频率定向改变，决定进化方向',
  '④ 隔离是物种形成的必要条件（生殖隔离是标志）',
  '⑤ 协同进化导致生物多样性的形成'
]
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">协同进化与生物多样性的形成</span>
      <span class="sub">不同物种之间、生物与无机环境之间相互影响、共同进化</span>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">
        {{ t.label }}
      </button>
    </div>

    <!-- 协同进化实例 -->
    <template v-if="tab === 'coevolution'">
      <div class="picks">
        <span class="pick-label">选择实例：</span>
        <button v-for="e in examples" :key="e.key" :class="{ on: example === e.key }" @click="example = e.key">
          {{ e.label }}
        </button>
      </div>

      <svg viewBox="0 0 560 260" role="img" aria-label="协同进化实例示意图：兰花与传粉蛾、猎豹与羚羊、有性生殖与捕食者">
        <rect class="b2-bg" x="0" y="0" width="560" height="260" rx="12" />

        <template v-if="example === 'orchid'">
          <text class="b2-text small amber" x="16" y="24">兰花与传粉蛾：相互适应、协同进化</text>
          <text class="b2-text small" x="140" y="48" text-anchor="middle">兰花</text>
          <text class="b2-text small" x="412" y="38" text-anchor="middle">传粉蛾</text>
          <line x1="140" y1="120" x2="140" y2="200" stroke="#4ade80" stroke-width="4" />
          <ellipse class="leaf" cx="116" cy="162" rx="24" ry="9" transform="rotate(-25 116 162)" />
          <ellipse class="leaf" cx="164" cy="178" rx="22" ry="8" transform="rotate(20 164 178)" />
          <ellipse class="petal" cx="140" cy="82" rx="12" ry="26" />
          <ellipse class="petal" cx="120" cy="104" rx="24" ry="10" transform="rotate(-25 120 104)" />
          <ellipse class="petal" cx="160" cy="104" rx="24" ry="10" transform="rotate(25 160 104)" />
          <circle cx="140" cy="104" r="8" fill="#fde68a" />
          <path class="spur" d="M140 116 C 160 190 220 196 292 160" />
          <circle cx="292" cy="160" r="5" fill="#fde68a" />
          <ellipse class="moth" cx="392" cy="112" rx="34" ry="12" />
          <circle class="moth" cx="352" cy="104" r="10" />
          <path class="moth-wing" d="M382 104 Q400 46 442 60 Q424 98 392 110 Z" />
          <path class="moth-wing" d="M394 116 Q430 132 438 172 Q404 152 384 128 Z" />
          <path class="moth-line" d="M350 96 Q340 78 326 74 M356 95 Q352 76 342 68" />
          <circle class="dark" cx="349" cy="102" r="2" />
          <path class="proboscis" d="M344 112 C 322 172 304 174 292 160" />
          <text class="b2-text tiny" x="196" y="222">细长花距（花蜜在底部）</text>
          <text class="b2-text tiny" x="340" y="204">细长口器</text>
          <text class="b2-text tiny" x="280" y="246" text-anchor="middle">
            只有口器长度与花距相匹配的蛾才能吸到花蜜并传粉，二者相互适应
          </text>
        </template>

        <template v-else-if="example === 'cheetah'">
          <text class="b2-text small amber" x="16" y="24">猎豹与羚羊：捕食者与被捕食者的“军备竞赛”</text>
          <text class="b2-text tiny" x="170" y="62" text-anchor="middle">捕食能力增强 ↑</text>
          <text class="b2-text tiny" x="440" y="62" text-anchor="middle">奔跑速度加快 ↑</text>

          <g>
            <path class="animal-cheetah" d="M110 160 Q150 132 220 144 Q250 148 262 160 Q238 180 190 176 Q140 182 110 160 Z" />
            <ellipse class="animal-cheetah" cx="272" cy="152" rx="17" ry="11" />
            <path class="animal-line" d="M278 146 L288 136 L274 150" />
            <path class="animal-line" d="M110 158 Q70 142 58 112" stroke-width="5" />
            <path class="animal-line" d="M246 172 L258 210 M232 174 L238 210 M150 174 L130 210 M170 174 L156 210" />
            <circle v-for="(s, i) in cheetahSpots" :key="i" class="spot" :cx="s[0]" :cy="s[1] + 20" r="2.5" />
          </g>
          <g>
            <path class="animal-antelope" d="M342 160 Q390 136 450 148 Q476 152 484 164 Q456 180 400 174 Q360 178 342 160 Z" />
            <ellipse class="animal-antelope" cx="496" cy="148" rx="14" ry="10" />
            <path class="animal-line" d="M498 138 Q504 114 518 108 M490 138 Q492 116 504 106" />
            <path class="animal-line" d="M462 170 L474 210 M448 172 L452 210 M372 168 L360 210 M390 170 L382 210" />
            <path class="animal-line" d="M344 158 Q328 150 322 138" stroke-width="3" />
          </g>
          <text class="b2-text tiny" x="180" y="232" text-anchor="middle">猎豹（捕食者）</text>
          <text class="b2-text tiny" x="430" y="232" text-anchor="middle">羚羊（被捕食者）</text>
          <text class="b2-text tiny" x="280" y="250" text-anchor="middle">
            双方在相互选择中协同进化：捕食能力增强 → 防御能力增强 → 捕食能力进一步增强
          </text>
        </template>

        <template v-else>
          <text class="b2-text small amber" x="16" y="24">有性生殖与捕食者：基因重组提供丰富变异</text>
          <text class="b2-text tiny" x="62" y="58" text-anchor="middle">亲代</text>
          <text class="b2-text tiny" x="214" y="58" text-anchor="middle">子代（基因重组）</text>
          <text class="b2-text tiny" x="426" y="58" text-anchor="middle">捕食者选择后</text>

          <circle class="parent-cell" cx="62" cy="100" r="24" />
          <circle class="parent-cell" cx="62" cy="176" r="24" />
          <line class="allele c-blue" x1="48" y1="96" x2="76" y2="96" />
          <line class="allele c-orange" x1="48" y1="106" x2="76" y2="106" />
          <line class="allele c-blue" x1="48" y1="172" x2="76" y2="172" />
          <line class="allele c-purple" x1="48" y1="182" x2="76" y2="182" />
          <line x1="94" y1="138" x2="150" y2="138" stroke="#94a3b8" stroke-width="2" />
          <path d="M142 132 L150 138 L142 144" fill="none" stroke="#94a3b8" stroke-width="2" />

          <circle class="org-1" cx="188" cy="96" r="17" />
          <circle class="org-2" cx="240" cy="96" r="17" />
          <circle class="org-3" cx="188" cy="176" r="17" />
          <circle class="org-4" cx="240" cy="176" r="17" />

          <line x1="266" y1="138" x2="330" y2="138" stroke="#94a3b8" stroke-width="2" />
          <path d="M322 132 L330 138 L322 144" fill="none" stroke="#94a3b8" stroke-width="2" />
          <text class="b2-text tiny" x="298" y="126" text-anchor="middle">捕食者选择</text>

          <polygon class="funnel" points="352,74 500,100 500,176 352,202" />
          <circle class="org-1" cx="420" cy="116" r="16" />
          <circle class="org-3" cx="420" cy="162" r="16" />
          <text class="b2-text tiny" x="280" y="246" text-anchor="middle">
            基因重组产生丰富变异，为适应多变环境（包括捕食者选择）提供原材料
          </text>
        </template>
      </svg>

      <div class="info">
        <p><b>协同进化的概念：</b>不同物种之间、生物与无机环境之间在相互影响中不断进化和发展，这就是协同进化。</p>
        <p><b>当前实例：</b>{{ exampleDescs[example] }}</p>
        <p class="note">生物与无机环境的协同进化：蓝细菌光合作用释放氧气改变原始大气成分，为好氧生物出现和进化创造条件。</p>
      </div>
    </template>

    <!-- 生物多样性三层次 -->
    <template v-else-if="tab === 'diversity'">
      <div class="picks">
        <span class="pick-label">选择层次：</span>
        <button v-for="lv in levels" :key="lv.key" :class="{ on: level === lv.key }" @click="level = lv.key">
          {{ lv.label }}
        </button>
      </div>

      <svg viewBox="0 0 560 250" role="img" aria-label="生物多样性三个层次：遗传多样性、物种多样性、生态系统多样性">
        <rect class="b2-bg" x="0" y="0" width="560" height="250" rx="12" />
        <text class="b2-text small amber" x="16" y="24">生物多样性的三个层次（由外到内）</text>

        <rect class="b2-panel level-box" :class="{ on: level === 'ecosystem' }" x="14" y="34" width="532" height="180" rx="14" />
        <text class="b2-text small" x="26" y="54">生态系统多样性：类型和组成多样（森林、草原、湿地、海洋等）</text>

        <rect class="b2-panel level-box" :class="{ on: level === 'species' }" x="64" y="68" width="432" height="132" rx="14" />
        <text class="b2-text small" x="76" y="88">物种多样性：地球上多种多样的生物种类</text>

        <rect class="b2-panel level-box" :class="{ on: level === 'gene' }" x="124" y="102" width="312" height="84" rx="12" />
        <text class="b2-text small" x="136" y="124">遗传多样性（基因多样性）</text>
        <text class="b2-text tiny" x="136" y="144">同一物种内不同个体之间基因的差异</text>
        <text class="b2-text tiny" x="136" y="162">如不同品种的水稻（基因组成不同）</text>

        <text class="b2-text tiny" x="280" y="236" text-anchor="middle">
          生物多样性是生物长期进化的结果，也是协同进化的结果
        </text>
      </svg>

      <div class="info">
        <p><b>{{ curLevel.label }}：</b>{{ curLevel.desc }}</p>
        <p class="note">三个层次相互联系、相互影响：遗传多样性是物种多样性的基础，物种多样性是生态系统多样性的重要组成，生态系统多样性为物种提供多样的生存环境。</p>
      </div>
    </template>

    <!-- 生物进化历程 -->
    <template v-else-if="tab === 'history'">
      <div class="picks">
        <span class="pick-label">选择地质年代：</span>
        <button v-for="(e, i) in eraInfos" :key="e.name" :class="{ on: era === i }" @click="era = i">
          {{ e.name }}
        </button>
      </div>

      <svg viewBox="0 0 560 270" role="img" aria-label="生物进化历程时间轴：前寒武纪、古生代、中生代、新生代">
        <rect class="b2-bg" x="0" y="0" width="560" height="270" rx="12" />
        <text class="b2-text small amber" x="16" y="24">生物进化历程：从水生到陆生、从简单到复杂、从低等到高等</text>

        <line x1="40" y1="64" x2="520" y2="64" stroke="#475569" stroke-width="3" />
        <template v-for="(e, i) in eraInfos" :key="e.name">
          <circle class="node" :class="{ on: era === i }" :cx="76 + i * 136" cy="64" r="8" />
          <rect
            class="b2-panel era-card"
            :class="{ on: era === i }"
            :x="14 + i * 136"
            y="84"
            width="124"
            height="126"
            rx="10"
          />
          <text class="b2-text small" :x="76 + i * 136" y="104" text-anchor="middle">{{ e.name }}</text>
          <text class="b2-text tiny" :x="76 + i * 136" y="120" text-anchor="middle">{{ e.time }}</text>
          <text class="b2-text tiny" :x="76 + i * 136" y="190" text-anchor="middle">
            {{ i === 0 ? '原核 → 真核生物' : i === 1 ? '三叶虫、鱼类、两栖类' : i === 2 ? '恐龙、裸子植物' : '哺乳动物、被子植物' }}
          </text>

          <g :transform="`translate(${76 + i * 136} 158)`">
            <template v-if="i === 0">
              <circle class="era-fill" cx="-22" cy="4" r="8" />
              <circle class="era-fill" cx="0" cy="-6" r="9" />
              <circle class="era-fill" cx="22" cy="4" r="8" />
              <path class="era-line" d="M-14 4 Q-8 -6 0 -6 Q10 -6 14 4" />
            </template>
            <template v-else-if="i === 1">
              <ellipse class="era-fill" cx="-16" cy="2" rx="16" ry="9" />
              <path class="era-line" d="M-8 -6 L-8 10 M0 -9 L0 11 M8 -6 L8 10" />
              <path class="era-fill" d="M14 0 Q26 -10 40 0 Q26 10 14 0 Z" />
              <path class="era-line" d="M40 0 L50 -7 L50 7 Z" />
            </template>
            <template v-else-if="i === 2">
              <ellipse class="era-fill" cx="-4" cy="2" rx="24" ry="12" />
              <path class="era-line" d="M18 -4 Q30 -14 38 -26" stroke-width="4" />
              <circle class="era-fill" cx="40" cy="-28" r="6" />
              <path class="era-line" d="M-24 2 Q-38 6 -46 0" stroke-width="4" />
              <path class="era-line" d="M-14 12 L-16 28 M10 12 L12 28" stroke-width="3" />
            </template>
            <template v-else>
              <ellipse class="era-fill" cx="-4" cy="2" rx="22" ry="12" />
              <circle class="era-fill" cx="20" cy="-4" r="8" />
              <path class="era-line" d="M16 -11 L19 -18 M24 -11 L27 -18" stroke-width="2" />
              <path class="era-line" d="M-12 12 L-14 28 M8 12 L10 28" stroke-width="3" />
              <path class="era-line" d="M-26 2 Q-36 0 -40 -8" stroke-width="3" />
            </template>
          </g>
        </template>

        <text class="b2-text tiny" x="280" y="232" text-anchor="middle">
          生物进化不是线性的，而是呈树状或网络状分支；不同类群在不同环境中独立演化
        </text>
        <text class="b2-text tiny" x="280" y="250" text-anchor="middle">
          当前查看：{{ curEra.name }}（{{ curEra.time }}）——{{ curEra.title }}
        </text>
      </svg>

      <div class="info">
        <p><b>{{ curEra.name }}：</b>{{ curEra.time }}，{{ curEra.title }}。</p>
        <ul class="era-points">
          <li v-for="(pt, i) in curEra.points" :key="i">{{ pt }}</li>
        </ul>
      </div>
    </template>

    <!-- 现代进化理论与生物多样性保护 -->
    <template v-else>
      <svg viewBox="0 0 560 270" role="img" aria-label="现代生物进化理论要点与生物多样性保护措施示意图">
        <rect class="b2-bg" x="0" y="0" width="560" height="270" rx="12" />
        <text class="b2-text small amber" x="16" y="24">现代生物进化理论与生物多样性保护</text>
        <text class="b2-text small amber" x="16" y="46">现代生物进化理论</text>
        <text class="b2-text small amber" x="304" y="46">保护措施</text>

        <template v-for="(pt, i) in theoryPoints" :key="i">
          <rect class="b2-panel theory-box" x="14" :y="54 + i * 38" width="272" height="32" rx="8" />
          <text class="b2-text tiny" x="24" :y="74 + i * 38">{{ pt }}</text>
        </template>

        <!-- 保护措施 2×2 -->
        <rect class="b2-panel protect" x="304" y="54" width="118" height="72" rx="10" />
        <text class="b2-accent tiny" x="363" y="72" text-anchor="middle">就地保护</text>
        <line x1="363" y1="98" x2="363" y2="84" stroke="#4ade80" stroke-width="3" />
        <circle cx="363" cy="82" r="9" class="icon-green" />
        <text class="b2-text tiny" x="363" y="116" text-anchor="middle">自然保护区（最有效）</text>

        <rect class="b2-panel protect" x="430" y="54" width="118" height="72" rx="10" />
        <text class="b2-accent tiny" x="489" y="72" text-anchor="middle">迁地保护</text>
        <path class="icon-line" d="M477 96 L489 82 L501 96 M477 96 L477 104 L501 104 L501 96" />
        <text class="b2-text tiny" x="489" y="116" text-anchor="middle">动物园、植物园</text>

        <rect class="b2-panel protect" x="304" y="134" width="118" height="72" rx="10" />
        <text class="b2-accent tiny" x="363" y="152" text-anchor="middle">种质资源库</text>
        <ellipse class="icon-green" cx="363" cy="174" rx="10" ry="7" />
        <path class="icon-line" d="M363 167 Q365 158 372 157" />
        <text class="b2-text tiny" x="363" y="196" text-anchor="middle">种子库、精子库</text>

        <rect class="b2-panel protect" x="430" y="134" width="118" height="72" rx="10" />
        <text class="b2-accent tiny" x="489" y="152" text-anchor="middle">法律法规</text>
        <rect class="icon-doc" x="480" y="162" width="18" height="22" rx="3" />
        <path class="icon-line" d="M484 168 L494 168 M484 174 L494 174 M484 179 L491 179" />
        <text class="b2-text tiny" x="489" y="196" text-anchor="middle">防治外来物种入侵</text>

        <text class="b2-text tiny" x="280" y="236" text-anchor="middle">
          保护生物多样性是保护人类赖以生存和发展的物质基础与生态环境
        </text>
        <text class="b2-text tiny" x="280" y="254" text-anchor="middle">
          保护生物多样性不等于禁止开发和利用，应在遵循生态规律的前提下合理利用
        </text>
      </svg>

      <div class="info">
        <p><b>现代生物进化理论：</b>种群是生物进化的基本单位；突变和基因重组产生进化的原材料；自然选择导致种群基因频率的定向改变，决定生物进化的方向；隔离是物种形成的必要条件，生殖隔离是物种形成的标志；协同进化导致生物多样性的形成。</p>
        <p><b>保护措施：</b>就地保护（建立自然保护区，最有效的保护）、迁地保护（动物园、植物园、繁育中心等）、建立种质资源库、制定相关法律法规；对生物资源合理开发利用，防治外来物种入侵。</p>
        <p class="note">保护生物多样性并不意味着禁止开发和利用，而是在遵循生态规律的前提下合理利用。</p>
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
.tabs, .picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.tabs button, .picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 11px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
.pick-label { font-size: 12px; color: #94a3b8; }
svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 12px;
  background: #0b1220;
  margin-bottom: 9px;
}
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9.5px; }
.small { font-size: 10.5px; }
.amber { fill: #fcd34d; }
.dark { fill: #0f172a; }
.leaf { fill: rgba(74, 222, 128, 0.25); stroke: #4ade80; stroke-width: 1.5; }
.petal { fill: rgba(244, 114, 182, 0.22); stroke: #f472b6; stroke-width: 1.8; }
.spur { fill: none; stroke: #f472b6; stroke-width: 7; stroke-linecap: round; }
.proboscis { fill: none; stroke: #fbbf24; stroke-width: 3; stroke-linecap: round; }
.moth { fill: rgba(203, 213, 225, 0.25); stroke: #cbd5e1; stroke-width: 1.8; }
.moth-wing { fill: rgba(251, 191, 36, 0.16); stroke: #fbbf24; stroke-width: 1.8; }
.moth-line { fill: none; stroke: #cbd5e1; stroke-width: 1.5; stroke-linecap: round; }
.animal-cheetah { fill: rgba(251, 191, 36, 0.2); stroke: #fbbf24; stroke-width: 2; }
.animal-antelope { fill: rgba(148, 163, 184, 0.22); stroke: #cbd5e1; stroke-width: 2; }
.animal-line { fill: none; stroke: #cbd5e1; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.spot { fill: #92400e; }
.parent-cell { fill: rgba(96, 165, 250, 0.14); stroke: #60a5fa; stroke-width: 2; }
.allele { stroke-width: 4; stroke-linecap: round; }
.c-blue { stroke: #60a5fa; }
.c-orange { stroke: #fb923c; }
.c-purple { stroke: #c084fc; }
.org-1 { fill: rgba(96, 165, 250, 0.3); stroke: #60a5fa; stroke-width: 2; }
.org-2 { fill: rgba(251, 146, 60, 0.3); stroke: #fb923c; stroke-width: 2; }
.org-3 { fill: rgba(192, 132, 252, 0.3); stroke: #c084fc; stroke-width: 2; }
.org-4 { fill: rgba(52, 211, 153, 0.3); stroke: #34d399; stroke-width: 2; }
.funnel { fill: rgba(52, 211, 153, 0.1); stroke: #34d399; stroke-width: 2; stroke-dasharray: 6 4; }
.b2-panel.level-box { transition: stroke 0.15s; }
.b2-panel.level-box.on { fill: rgba(52, 211, 153, 0.12); stroke: #34d399; stroke-width: 2.5; }
.node { fill: #0f172a; stroke: #64748b; stroke-width: 2; }
.node.on { fill: #34d399; stroke: #a7f3d0; }
.b2-panel.era-card.on { fill: rgba(52, 211, 153, 0.12); stroke: #34d399; stroke-width: 2; }
.era-fill { fill: rgba(52, 211, 153, 0.2); stroke: #34d399; stroke-width: 1.8; }
.era-line { fill: none; stroke: #34d399; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.b2-panel.theory-box { fill: rgba(96, 165, 250, 0.08); stroke: #1d4ed8; }
.b2-panel.protect { fill: rgba(52, 211, 153, 0.07); stroke: #0f766e; }
.icon-green { fill: rgba(74, 222, 128, 0.35); stroke: #4ade80; stroke-width: 1.8; }
.icon-line { fill: none; stroke: #94a3b8; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.icon-doc { fill: #0f172a; stroke: #94a3b8; stroke-width: 1.5; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; margin-top: 9px; }
.info p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.info p b { color: #93c5fd; }
.info .note { color: #fde68a; }
.era-points { margin: 6px 0 0; padding-left: 20px; }
.era-points li { font-size: 12px; color: #cbd5e1; line-height: 1.8; }
</style>
