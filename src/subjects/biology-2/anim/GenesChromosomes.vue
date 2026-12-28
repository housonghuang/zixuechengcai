<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'sutton' | 'morgan'>('sutton')
const activeRow = ref(0)
const morganStage = ref<'P' | 'F1' | 'F2'>('F2')

const parallelRows = [
  {
    short: '成对与分离',
    gene: '体细胞中成对存在，配子中只有成对基因的一个',
    chr: '体细胞中成对存在，配子中只有成对染色体的一条'
  },
  {
    short: '来源',
    gene: '成对基因一个来自父方、一个来自母方',
    chr: '同源染色体一条来自父方、一条来自母方'
  },
  {
    short: '自由组合',
    gene: '非等位基因自由组合',
    chr: '非同源染色体自由组合'
  },
  {
    short: '完整性 / 稳定性',
    gene: '杂交过程中保持完整性和独立性',
    chr: '配子形成和受精中形态结构相对稳定'
  }
]

const activeDetail = computed(() => {
  const row = parallelRows[activeRow.value]
  return `基因：${row.gene}；染色体：${row.chr}。二者行为高度平行，萨顿据此用类比推理提出假说：基因是由染色体携带着从亲代传递给子代的，即基因在染色体上。`
})

interface ChrGlyph {
  x: number
  type: 'X' | 'Y'
  allele: 'W' | 'w' | ''
}
interface MorganRow {
  key: 'P' | 'F1'
  title: string
  cross: string
  female: string
  male: string
  chroms: ChrGlyph[]
  detail: string
}

const morganRows: MorganRow[] = [
  {
    key: 'P',
    title: 'P（亲本）',
    cross: '红眼雌果蝇 × 白眼雄果蝇',
    female: '♀ 红眼 X^W X^W',
    male: '♂ 白眼 X^w Y',
    chroms: [
      { x: 360, type: 'X', allele: 'W' },
      { x: 400, type: 'X', allele: 'W' },
      { x: 536, type: 'X', allele: 'w' },
      { x: 576, type: 'Y', allele: '' }
    ],
    detail: '亲本红眼雌果蝇为纯合子 X^W X^W，白眼雄果蝇为 X^w Y。假设控制眼色的基因位于 X 染色体上，Y 染色体上没有它的等位基因。'
  },
  {
    key: 'F1',
    title: 'F₁（子一代）',
    cross: 'F₁ 雌雄果蝇相互交配',
    female: '♀ 红眼 X^W X^w',
    male: '♂ 红眼 X^W Y',
    chroms: [
      { x: 360, type: 'X', allele: 'W' },
      { x: 400, type: 'X', allele: 'w' },
      { x: 536, type: 'X', allele: 'W' },
      { x: 576, type: 'Y', allele: '' }
    ],
    detail: 'F₁ 雌果蝇从母本获得 X^W、从父本获得 X^w，基因型为 X^W X^w（红眼）；雄果蝇从母本获得 X^W、从父本获得 Y，基因型为 X^W Y（红眼）。F₁ 全为红眼，说明红眼为显性。'
  }
]

const f2Detail =
  'F₁ 雌果蝇产生 X^W、X^w 两种卵细胞，雄果蝇产生 X^W、Y 两种精子，随机结合得到 4 种基因型：X^W X^W（红眼雌）、X^W X^w（红眼雌）、X^W Y（红眼雄）、X^w Y（白眼雄），各占 1/4。红眼 : 白眼 = 3 : 1，且白眼全为雄性，与“白眼基因位于 X 染色体上”的假说预期相符。'

const morganDetail = computed(() =>
  morganStage.value === 'F2' ? f2Detail : morganRows.find((r) => r.key === morganStage.value)?.detail ?? ''
)

interface F2Card {
  genotype: string
  phenotype: string
  sex: '女' | '男'
  affected: boolean
  chroms: { type: 'X' | 'Y'; allele: 'W' | 'w' | '' }[]
}
const f2Cards: F2Card[] = [
  { genotype: 'X^W X^W', phenotype: '红眼雌', sex: '女', affected: false, chroms: [{ type: 'X', allele: 'W' }, { type: 'X', allele: 'W' }] },
  { genotype: 'X^W X^w', phenotype: '红眼雌', sex: '女', affected: false, chroms: [{ type: 'X', allele: 'W' }, { type: 'X', allele: 'w' }] },
  { genotype: 'X^W Y', phenotype: '红眼雄', sex: '男', affected: false, chroms: [{ type: 'X', allele: 'W' }, { type: 'Y', allele: '' }] },
  { genotype: 'X^w Y', phenotype: '白眼雄', sex: '男', affected: true, chroms: [{ type: 'X', allele: 'w' }, { type: 'Y', allele: '' }] }
]
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">基因在染色体上</span>
      <span class="sub">从萨顿的类比推理到摩尔根果蝇白眼实验的实验证据</span>
    </div>

    <div class="picks tabs">
      <button :class="{ on: tab === 'sutton' }" @click="tab = 'sutton'">萨顿假说（类比推理）</button>
      <button :class="{ on: tab === 'morgan' }" @click="tab = 'morgan'">摩尔根果蝇白眼实验</button>
    </div>

    <template v-if="tab === 'sutton'">
      <svg viewBox="0 0 620 390" role="img" aria-label="基因与染色体平行关系示意图">
        <rect x="0" y="0" width="620" height="390" class="b2-bg" />
        <text x="310" y="26" text-anchor="middle" class="b2-accent" font-size="14">萨顿假说：基因与染色体行为平行（类比推理）</text>
        <rect x="30" y="42" width="260" height="28" rx="8" class="b2-panel" />
        <text x="160" y="61" text-anchor="middle" class="b2-accent" font-size="12">基因的行为</text>
        <text x="310" y="62" text-anchor="middle" class="b2-accent" font-size="14">≈</text>
        <rect x="330" y="42" width="260" height="28" rx="8" class="b2-panel" />
        <text x="460" y="61" text-anchor="middle" class="b2-accent" font-size="12">染色体的行为</text>

        <g v-for="(r, i) in parallelRows" :key="i">
          <rect x="30" :y="84 + i * 50" width="260" height="40" rx="8" class="b2-panel" :class="{ on: activeRow === i }" />
          <text x="160" :y="109 + i * 50" text-anchor="middle" class="b2-text" font-size="10.5">{{ r.gene }}</text>
          <text x="310" :y="109 + i * 50" text-anchor="middle" class="b2-accent" font-size="13">↔</text>
          <rect x="330" :y="84 + i * 50" width="260" height="40" rx="8" class="b2-panel" :class="{ on: activeRow === i }" />
          <text x="460" :y="109 + i * 50" text-anchor="middle" class="b2-text" font-size="10.5">{{ r.chr }}</text>
        </g>

        <!-- 基因在染色体上呈线性排列示意 -->
        <rect x="176" y="300" width="20" height="58" rx="10" class="sutton-chr s-a" />
        <rect x="214" y="300" width="20" height="58" rx="10" class="sutton-chr s-b" />
        <line x1="178" y1="320" x2="232" y2="320" class="band" />
        <line x1="178" y1="340" x2="232" y2="340" class="band" />
        <text x="160" y="324" text-anchor="end" class="b2-text" font-size="10">A / a</text>
        <text x="160" y="344" text-anchor="end" class="b2-text" font-size="10">B / b</text>
        <text x="250" y="320" class="b2-text" font-size="10">等位基因位于同源染色体的相同位置</text>
        <text x="250" y="344" class="b2-text" font-size="10">一条染色体上有多个基因，呈线性排列</text>
        <text x="310" y="380" text-anchor="middle" class="b2-text" font-size="9.5">说明：类比推理的结论不具有逻辑必然性，需要实验证据检验</text>
      </svg>

      <div class="picks row-picks">
        <button v-for="(r, i) in parallelRows" :key="i" :class="{ on: activeRow === i }" @click="activeRow = i">
          {{ i + 1 }}. {{ r.short }}
        </button>
      </div>
      <div class="info">
        <p class="feature"><b>平行关系 {{ activeRow + 1 }}：</b>{{ activeDetail }}</p>
        <p class="tip">
          萨顿研究方法：类比推理。局限性：类比推理得出的结论并不具有逻辑必然性，必须通过实验证据检验。
        </p>
      </div>
    </template>

    <template v-else>
      <svg viewBox="0 0 680 440" role="img" aria-label="摩尔根果蝇白眼杂交实验遗传图解">
        <rect x="0" y="0" width="680" height="440" class="b2-bg" />
        <text x="340" y="26" text-anchor="middle" class="b2-accent" font-size="14">
          摩尔根果蝇杂交实验：假设白眼基因位于 X 染色体上
        </text>

        <g v-for="(row, ri) in morganRows" :key="row.key" @click="morganStage = row.key">
          <rect x="20" :y="44 + ri * 118" width="640" height="102" rx="10" class="b2-panel" :class="{ on: morganStage === row.key }" />
          <text x="34" :y="64 + ri * 118" class="b2-accent" font-size="12">{{ row.title }}</text>
          <text x="120" :y="64 + ri * 118" class="b2-text" font-size="10.5">{{ row.cross }}（红眼为显性）</text>
          <text x="320" :y="128 + ri * 118" text-anchor="middle" class="b2-text" font-size="9.5">{{ row.female }}</text>
          <text x="556" :y="128 + ri * 118" text-anchor="middle" class="b2-text" font-size="9.5">{{ row.male }}</text>
          <g v-for="(c, ci) in row.chroms" :key="ci" :transform="`translate(${c.x} ${96 + ri * 118})`">
            <template v-if="c.type === 'X'">
              <path d="M-9 -15 L9 15 M9 -15 L-9 15" :class="['mchr', c.allele === 'W' ? 'chr-W' : 'chr-w']" />
              <circle cx="0" cy="0" r="3" class="b2-accent" />
              <text x="0" y="-22" text-anchor="middle" class="b2-text" font-size="9">
                {{ c.allele === 'W' ? 'X^W' : 'X^w' }}
              </text>
            </template>
            <template v-else>
              <path d="M-3 -14 L3 0 L1 15" class="mchr chr-Y" />
              <text x="0" y="-22" text-anchor="middle" class="b2-text" font-size="9">Y</text>
            </template>
          </g>
          <text x="300" :y="96 + ri * 118" text-anchor="middle" class="b2-accent" font-size="13">×</text>
        </g>

        <!-- F2 分解 -->
        <rect x="20" y="280" width="640" height="146" rx="10" class="b2-panel" :class="{ on: morganStage === 'F2' }" @click="morganStage = 'F2'" />
        <text x="34" y="300" class="b2-accent" font-size="12">F₂（F₁ 雌雄交配所得）</text>
        <text x="180" y="300" class="b2-text" font-size="10.5">红眼 : 白眼 = 3 : 1，白眼果蝇全为雄性</text>

        <g v-for="(card, i) in f2Cards" :key="i" :transform="`translate(${26 + i * 160} 312)`" @click="morganStage = 'F2'">
          <rect x="0" y="0" width="148" height="102" rx="9" class="b2-panel" :class="{ on: card.affected }" />
          <text x="74" y="19" text-anchor="middle" class="b2-accent" font-size="11">{{ card.genotype }}</text>
          <rect x="42" y="34" width="28" height="28" rx="6" class="sex-sym" :class="{ aff: card.affected }" />
          <text x="56" y="53" text-anchor="middle" class="sex-sym-text" font-size="13">{{ card.sex === '女' ? '♀' : '♂' }}</text>
          <g v-for="(c, ci) in card.chroms" :key="ci" :transform="`translate(${92 + ci * 26} 48)`">
            <template v-if="c.type === 'X'">
              <path d="M-7 -11 L7 11 M7 -11 L-7 11" :class="['mchr', c.allele === 'W' ? 'chr-W' : 'chr-w']" />
            </template>
            <template v-else>
              <path d="M-2 -10 L3 0 L1 11" class="mchr chr-Y" />
            </template>
          </g>
          <text x="74" y="84" text-anchor="middle" class="b2-text" font-size="10.5" :class="{ 'aff-text': card.affected }">
            {{ card.phenotype }} · 1/4
          </text>
        </g>
        <text x="340" y="434" text-anchor="middle" class="b2-text" font-size="9.5">
          测交验证：F₁ 红眼雌（X^W X^w）× 白眼雄（X^w Y）→ 后代红眼雌、白眼雌、红眼雄、白眼雄各占 1/4
        </text>
      </svg>

      <div class="picks row-picks">
        <button :class="{ on: morganStage === 'P' }" @click="morganStage = 'P'">P 亲代</button>
        <button :class="{ on: morganStage === 'F1' }" @click="morganStage = 'F1'">F₁ 子一代</button>
        <button :class="{ on: morganStage === 'F2' }" @click="morganStage = 'F2'">F₂ 子二代与基因型推理</button>
      </div>
      <div class="info">
        <p class="feature"><b>{{ morganStage === 'F2' ? 'F₂ 基因型推理：' : '遗传分析：' }}</b>{{ morganDetail }}</p>
        <p class="tip">
          研究方法：假说-演绎法。结论：控制果蝇白眼的基因位于 X 染色体上，Y 染色体上无其等位基因，证明了基因在染色体上；摩尔根还绘出了基因在染色体上呈线性排列的图。
        </p>
      </div>
    </template>

    <div class="notes">
      <p><b>孟德尔规律的现代解释：</b>等位基因随同源染色体的分开而分离（减Ⅰ后期）；非同源染色体上的非等位基因随非同源染色体的自由组合而自由组合（减Ⅰ后期）。</p>
      <p><b>易错提醒：</b>萨顿运用类比推理，摩尔根运用假说-演绎法；一条染色体上有多个基因，基因在染色体上呈线性排列。</p>
    </div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button {
  background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px;
  padding: 6px 11px; font-size: 12px; cursor: pointer;
}
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.row-picks { margin: 10px 0; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.b2-panel.on { fill: #1e293b; stroke: #3b82f6; stroke-width: 2; }
.sutton-chr { fill: #0f172a; stroke-width: 6; }
.s-a { stroke: #f472b6; }
.s-b { stroke: #c084fc; }
.band { stroke: #fbbf24; stroke-width: 1.5; stroke-dasharray: 4 3; }
.mchr { fill: none; stroke-width: 4.5; stroke-linecap: round; }
.chr-W { stroke: #f87171; }
.chr-w { stroke: #e2e8f0; }
.chr-Y { stroke: #60a5fa; stroke-width: 4; }
.sex-sym { fill: #1e293b; stroke: #93c5fd; stroke-width: 1.5; }
.sex-sym.aff { stroke: #f87171; fill: #3b1220; }
.sex-sym-text { fill: #bfdbfe; }
.aff-text { fill: #fca5a5; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.feature { margin: 0; font-size: 12px; color: #cbd5e1; line-height: 1.8; }
.feature b { color: #93c5fd; }
.tip { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
</style>
