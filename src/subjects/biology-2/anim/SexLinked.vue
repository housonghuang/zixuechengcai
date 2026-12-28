<script setup lang="ts">
import { computed, ref } from 'vue'

type Mode = 'xr' | 'xd' | 'y'
type Sex = '女' | '男'

interface Offspring {
  genotype: string
  sex: Sex
  phenotype: string
  affected: boolean
  prob: string
}
interface Combo {
  key: string
  label: string
  mother: string
  father: string
  motherGeno: string
  fatherGeno: string
  motherAffected: boolean
  fatherAffected: boolean
  offspring: Offspring[]
  summary: string
}
interface ModeInfo {
  key: Mode
  name: string
  title: string
  gene: string
  features: string[]
  genotypes: string[]
  combos: Combo[]
}

const modes: { key: Mode; name: string }[] = [
  { key: 'xr', name: '伴 X 隐性（红绿色盲）' },
  { key: 'xd', name: '伴 X 显性（抗维生素 D 佝偻病）' },
  { key: 'y', name: '伴 Y 遗传（外耳道多毛症）' }
]

const data: Record<Mode, ModeInfo> = {
  xr: {
    key: 'xr',
    name: '伴 X 染色体隐性遗传',
    title: '红绿色盲（伴 X 隐性遗传）',
    gene: 'B / b',
    features: [
      '男性患者多于女性患者',
      '隔代交叉遗传：男性患者的致病基因来自母亲，又传给女儿',
      '女性患者的父亲和儿子一定患病（女病父子必病）'
    ],
    genotypes: ['正常男性 X^B Y', '色盲男性 X^b Y', '正常女性 X^B X^B', '携带者女性 X^B X^b', '色盲女性 X^b X^b'],
    combos: [
      {
        key: 'carrier',
        label: 'X^B X^b × X^B Y',
        mother: '正常女性（携带者）',
        father: '正常男性',
        motherGeno: 'X^B X^b',
        fatherGeno: 'X^B Y',
        motherAffected: false,
        fatherAffected: false,
        offspring: [
          { genotype: 'X^B X^B', sex: '女', phenotype: '正常', affected: false, prob: '1/4' },
          { genotype: 'X^B X^b', sex: '女', phenotype: '携带者（正常）', affected: false, prob: '1/4' },
          { genotype: 'X^B Y', sex: '男', phenotype: '正常', affected: false, prob: '1/4' },
          { genotype: 'X^b Y', sex: '男', phenotype: '色盲', affected: true, prob: '1/4' }
        ],
        summary: '儿子中色盲占 1/2；女儿全部正常，其中 1/2 为携带者；后代中色盲男孩（既色盲又是男孩）的概率为 1/4，男孩中色盲占 1/2。'
      },
      {
        key: 'affectedMother',
        label: 'X^b X^b × X^B Y',
        mother: '色盲女性',
        father: '正常男性',
        motherGeno: 'X^b X^b',
        fatherGeno: 'X^B Y',
        motherAffected: true,
        fatherAffected: false,
        offspring: [
          { genotype: 'X^B X^b', sex: '女', phenotype: '携带者（正常）', affected: false, prob: '1/2' },
          { genotype: 'X^b Y', sex: '男', phenotype: '色盲', affected: true, prob: '1/2' }
        ],
        summary: '女儿全为携带者（表现正常），儿子全为色盲：女性患者的儿子一定患病，可用于优生优育指导。'
      },
      {
        key: 'affectedFather',
        label: 'X^B X^B × X^b Y',
        mother: '正常女性（纯合）',
        father: '色盲男性',
        motherGeno: 'X^B X^B',
        fatherGeno: 'X^b Y',
        motherAffected: false,
        fatherAffected: true,
        offspring: [
          { genotype: 'X^B X^b', sex: '女', phenotype: '携带者（正常）', affected: false, prob: '1/2' },
          { genotype: 'X^B Y', sex: '男', phenotype: '正常', affected: false, prob: '1/2' }
        ],
        summary: '女儿全为携带者，儿子全部正常：男性患者的 X 染色体只传给女儿，不传给儿子。'
      }
    ]
  },
  xd: {
    key: 'xd',
    name: '伴 X 染色体显性遗传',
    title: '抗维生素 D 佝偻病（伴 X 显性遗传）',
    gene: 'D / d',
    features: [
      '女性患者多于男性患者',
      '世代连续遗传',
      '男性患者的母亲和女儿一定患病（男病母女必病）'
    ],
    genotypes: ['正常男性 X^d Y', '患病男性 X^D Y', '正常女性 X^d X^d', '杂合患病女性 X^D X^d', '纯合患病女性 X^D X^D'],
    combos: [
      {
        key: 'affectedFather',
        label: 'X^d X^d × X^D Y',
        mother: '正常女性',
        father: '患病男性',
        motherGeno: 'X^d X^d',
        fatherGeno: 'X^D Y',
        motherAffected: false,
        fatherAffected: true,
        offspring: [
          { genotype: 'X^D X^d', sex: '女', phenotype: '患病', affected: true, prob: '1/2' },
          { genotype: 'X^d Y', sex: '男', phenotype: '正常', affected: false, prob: '1/2' }
        ],
        summary: '女儿全部患病（致病 X^D 来自父亲），儿子全部正常：男性患者的女儿一定患病。'
      },
      {
        key: 'heteroMother',
        label: 'X^D X^d × X^d Y',
        mother: '患病女性（杂合）',
        father: '正常男性',
        motherGeno: 'X^D X^d',
        fatherGeno: 'X^d Y',
        motherAffected: true,
        fatherAffected: false,
        offspring: [
          { genotype: 'X^D X^d', sex: '女', phenotype: '患病', affected: true, prob: '1/4' },
          { genotype: 'X^d X^d', sex: '女', phenotype: '正常', affected: false, prob: '1/4' },
          { genotype: 'X^D Y', sex: '男', phenotype: '患病', affected: true, prob: '1/4' },
          { genotype: 'X^d Y', sex: '男', phenotype: '正常', affected: false, prob: '1/4' }
        ],
        summary: '女儿中患病占 1/2，儿子中患病占 1/2，即子女中患病概率均为 1/2；系谱中常表现为世代连续遗传。'
      },
      {
        key: 'homoMother',
        label: 'X^D X^D × X^d Y',
        mother: '患病女性（纯合）',
        father: '正常男性',
        motherGeno: 'X^D X^D',
        fatherGeno: 'X^d Y',
        motherAffected: true,
        fatherAffected: false,
        offspring: [
          { genotype: 'X^D X^d', sex: '女', phenotype: '患病', affected: true, prob: '1/2' },
          { genotype: 'X^D Y', sex: '男', phenotype: '患病', affected: true, prob: '1/2' }
        ],
        summary: '子女全部患病：女儿为杂合患者，儿子为患者，致病基因来自母亲。'
      }
    ]
  },
  y: {
    key: 'y',
    name: '伴 Y 染色体遗传',
    title: '外耳道多毛症（伴 Y 遗传）',
    gene: 'Y^H',
    features: ['患者全为男性', '传男不传女：父传子、子传孙', '致病基因位于 Y 染色体上，X 染色体上没有其等位基因'],
    genotypes: ['正常男性 XY', '患病男性 XY^H', '正常女性 XX'],
    combos: [
      {
        key: 'affectedFather',
        label: 'XX × XY^H',
        mother: '正常女性',
        father: '患病男性',
        motherGeno: 'XX',
        fatherGeno: 'XY^H',
        motherAffected: false,
        fatherAffected: true,
        offspring: [
          { genotype: 'XX', sex: '女', phenotype: '正常', affected: false, prob: '1/2' },
          { genotype: 'XY^H', sex: '男', phenotype: '患病', affected: true, prob: '1/2' }
        ],
        summary: '传男不传女：父亲把 Y^H 传给儿子，儿子全部患病；女儿获得父亲的 X，全部正常。'
      },
      {
        key: 'normalFather',
        label: 'XX × XY',
        mother: '正常女性',
        father: '正常男性',
        motherGeno: 'XX',
        fatherGeno: 'XY',
        motherAffected: false,
        fatherAffected: false,
        offspring: [
          { genotype: 'XX', sex: '女', phenotype: '正常', affected: false, prob: '1/2' },
          { genotype: 'XY', sex: '男', phenotype: '正常', affected: false, prob: '1/2' }
        ],
        summary: '父亲正常，没有 Y^H，子女全部正常。'
      }
    ]
  }
}

const mode = ref<Mode>('xr')
const comboKey = ref('carrier')

const currentMode = computed(() => data[mode.value])
const current = computed(
  () => currentMode.value.combos.find((c) => c.key === comboKey.value) ?? currentMode.value.combos[0]
)

const cards = computed(() => {
  const list = current.value.offspring
  const w = 132
  const gap = 8
  const total = list.length * w + (list.length - 1) * gap
  const start = (640 - total) / 2
  return list.map((o, i) => ({ ...o, x: start + i * (w + gap), cx: start + i * (w + gap) + w / 2 }))
})

const dropY = 164
const cardTop = 178

function setMode(m: Mode) {
  mode.value = m
  comboKey.value = data[m].combos[0].key
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">伴性遗传</span>
      <span class="sub">选择遗传方式与亲代组合，观察系谱与后代概率</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.name }}
      </button>
    </div>
    <div class="picks combos">
      <span class="pick-label">亲代组合：</span>
      <button v-for="c in currentMode.combos" :key="c.key" :class="{ on: comboKey === c.key }" @click="comboKey = c.key">
        {{ c.label }}
      </button>
    </div>

    <div class="stage-wrap">
      <svg viewBox="0 0 640 340" role="img" aria-label="伴性遗传系谱与后代基因型示意图">
        <rect x="0" y="0" width="640" height="340" class="b2-bg" />
        <text x="320" y="24" text-anchor="middle" class="b2-accent" font-size="14">{{ currentMode.title }}</text>
        <text x="20" y="62" class="b2-text" font-size="11">亲代 P</text>

        <!-- 母亲 -->
        <circle cx="170" cy="86" r="24" class="ped" :class="{ aff: current.motherAffected }" />
        <text x="170" y="91" text-anchor="middle" class="ped-sex" font-size="15">♀</text>
        <text x="170" y="56" text-anchor="middle" class="b2-text" font-size="10.5">母亲：{{ current.mother }}</text>
        <text x="170" y="130" text-anchor="middle" class="b2-accent" font-size="12">{{ current.motherGeno }}</text>
        <text x="170" y="147" text-anchor="middle" class="b2-text" font-size="9.5">
          {{ current.motherAffected ? '患病' : '表现正常' }}
        </text>

        <!-- 父亲 -->
        <rect x="446" y="62" width="48" height="48" rx="5" class="ped" :class="{ aff: current.fatherAffected }" />
        <text x="470" y="93" text-anchor="middle" class="ped-sex" font-size="15">♂</text>
        <text x="470" y="56" text-anchor="middle" class="b2-text" font-size="10.5">父亲：{{ current.father }}</text>
        <text x="470" y="130" text-anchor="middle" class="b2-accent" font-size="12">{{ current.fatherGeno }}</text>
        <text x="470" y="147" text-anchor="middle" class="b2-text" font-size="9.5">
          {{ current.fatherAffected ? '患病' : '表现正常' }}
        </text>

        <!-- 婚配线与子代连线 -->
        <line x1="194" y1="86" x2="446" y2="86" class="ped-line" />
        <text x="320" y="79" text-anchor="middle" class="b2-accent" font-size="16">×</text>
        <line x1="320" y1="86" x2="320" :y2="dropY" class="ped-line" />
        <line :x1="cards[0]?.cx ?? 320" :y1="dropY" :x2="cards[cards.length - 1]?.cx ?? 320" :y2="dropY" class="ped-line" />
        <line v-for="c in cards" :key="c.cx" :x1="c.cx" :y1="dropY" :x2="c.cx" :y2="cardTop" class="ped-line" />

        <!-- 子代卡片 -->
        <g v-for="c in cards" :key="c.genotype + c.sex">
          <rect :x="c.x" :y="cardTop" width="132" height="126" rx="9" class="b2-panel" :class="{ on: c.affected }" />
          <template v-if="c.sex === '女'">
            <circle :cx="c.cx" :cy="cardTop + 32" r="17" class="ped" :class="{ aff: c.affected }" />
          </template>
          <template v-else>
            <rect :x="c.cx - 16" :y="cardTop + 16" width="32" height="32" rx="4" class="ped" :class="{ aff: c.affected }" />
          </template>
          <text :x="c.cx" :y="cardTop + 38" text-anchor="middle" class="ped-sex" font-size="13">{{ c.sex === '女' ? '♀' : '♂' }}</text>
          <text :x="c.cx" :y="cardTop + 72" text-anchor="middle" class="b2-accent" font-size="12">{{ c.genotype }}</text>
          <text :x="c.cx" :y="cardTop + 93" text-anchor="middle" class="b2-text" font-size="9.5" :class="{ 'aff-text': c.affected }">
            {{ c.sex }}性 · {{ c.phenotype }}
          </text>
          <text :x="c.cx" :y="cardTop + 113" text-anchor="middle" class="b2-text" font-size="10">概率 {{ c.prob }}</text>
        </g>

        <text x="20" y="330" class="b2-text" font-size="9.5">
          ○ 正常女性　● 患病女性　□ 正常男性　■ 患病男性　　基因符号：{{ currentMode.gene }}
        </text>
      </svg>

      <div class="info">
        <div class="name-row">
          <b>{{ currentMode.name }}</b>
          <span class="tag">{{ currentMode.gene }}</span>
        </div>
        <ul class="features">
          <li v-for="f in currentMode.features" :key="f">{{ f }}</li>
        </ul>
        <p class="feature"><b>亲代：</b>{{ current.mother }}（{{ current.motherGeno }}）× {{ current.father }}（{{ current.fatherGeno }}）</p>
        <table class="off-table">
          <thead>
            <tr><th>子代</th><th>基因型</th><th>表现型</th><th>概率</th></tr>
          </thead>
          <tbody>
            <tr v-for="o in current.offspring" :key="o.genotype + o.sex">
              <td>{{ o.sex }}</td>
              <td>{{ o.genotype }}</td>
              <td :class="{ bad: o.affected }">{{ o.phenotype }}</td>
              <td>{{ o.prob }}</td>
            </tr>
          </tbody>
        </table>
        <p class="tip"><b>概率分析：</b>{{ current.summary }}</p>
      </div>
    </div>

    <div class="notes">
      <p><b>常见基因型：</b>{{ currentMode.genotypes.join('；') }}。</p>
      <p><b>系谱图判断：</b>先看是否全为男性且父传子（伴 Y）；再判断显隐性（无中生有为隐性、有中生无为显性）；最后看是否符合“女病父子必病”（伴 X 隐性）或“男病母女必病”（伴 X 显性）。</p>
      <p><b>易错：</b>“色盲男孩”指所有后代中既色盲又是男孩的概率；“男孩色盲”指男孩中色盲所占比例。伴性遗传同样遵循分离定律。</p>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 11px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks.combos { margin-top: -2px; }
.pick-label { font-size: 11.5px; color: #94a3b8; }
.stage-wrap { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 12px; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-panel.on { stroke: #f87171; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.b2-text.aff-text { fill: #fca5a5; }
.ped { fill: #0f172a; stroke: #93c5fd; stroke-width: 2.5; }
.ped.aff { fill: #b91c1c; stroke: #fca5a5; }
.ped-sex { fill: #bfdbfe; }
.ped-line { stroke: #94a3b8; stroke-width: 1.8; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.tag { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.features { margin: 8px 0 0; padding-left: 18px; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.feature { margin: 8px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.off-table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 11px; }
.off-table th { background: #172554; color: #93c5fd; padding: 4px 3px; border: 1px solid #334155; }
.off-table td { text-align: center; padding: 5px 3px; border: 1px solid #334155; color: #cbd5e1; }
.off-table td.bad { color: #fca5a5; font-weight: 700; }
.tip { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.tip b { color: #fbbf24; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 720px) { .stage-wrap { grid-template-columns: 1fr; } }
</style>
