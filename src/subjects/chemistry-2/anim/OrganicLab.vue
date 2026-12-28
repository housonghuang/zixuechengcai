<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Case { label: string; color: string; result: string; detail: string; formula?: string }
interface Tab { key: string; label: string; cases: Case[] }
interface Config { title: string; sub: string; tabs: Tab[] }

const props = withDefaults(defineProps<{ mode?: 'methane' | 'ethylene' | 'ethanol' | 'nutrient' }>(), {
  mode: 'methane'
})

const configs: Record<string, Config> = {
  methane: {
    title: '认识有机化合物 · 甲烷与烷烃',
    sub: '选择条件或试剂，观察现象并区分反应类型',
    tabs: [
      {
        key: 'sub', label: '取代反应',
        cases: [
          { label: '甲烷 + Cl₂（光照）', color: '#a3e635', result: '黄绿色变浅，生成油状液滴和 HCl 白雾', detail: '光照下发生分步取代，生成 CH₃Cl、CH₂Cl₂、CHCl₃、CCl₄ 和 HCl 的混合物。', formula: 'CH₄ + Cl₂ =光照= CH₃Cl + HCl' },
          { label: '甲烷 + Cl₂（暗处）', color: '#94a3b8', result: '不反应', detail: '甲烷与氯气的取代反应必须光照，黑暗中不反应；点燃则发生燃烧，不属于取代。' },
          { label: '甲烷 + 氯水', color: '#bae6fd', result: '不反应', detail: '氯水中 Cl₂ 浓度低且取代需光照，甲烷不能使氯水褪色；不能用氯水检验甲烷。' }
        ]
      },
      {
        key: 'burn', label: '氧化与鉴别',
        cases: [
          { label: '甲烷燃烧', color: '#fbbf24', result: '淡蓝色火焰，放出大量热', detail: 'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O；点燃前必须验纯，甲烷在空气中体积分数 5%~15% 时易爆炸。', formula: 'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O' },
          { label: '甲烷通入酸性 KMnO₄', color: '#c084fc', result: '不褪色', detail: '甲烷不能使酸性 KMnO₄ 溶液褪色，可用于鉴别甲烷与乙烯。' },
          { label: '异丁烷与正丁烷', color: '#60a5fa', result: '分子式相同，结构不同', detail: '二者均为 C₄H₁₀，互为同分异构体；物理性质不同，化学性质相似。' }
        ]
      }
    ]
  },
  ethylene: {
    title: '乙烯与有机高分子材料 · 性质探究',
    sub: '选择试剂或反应，观察现象并理解加成与加聚',
    tabs: [
      {
        key: 'add', label: '加成反应',
        cases: [
          { label: '乙烯 + 溴水', color: '#f97316', result: '溴水褪色，液体变为无色油状', detail: '乙烯碳碳双键打开，两个 Br 原子加到两个碳上，生成 1,2-二溴乙烷，属于加成反应。可用于检验碳碳双键。', formula: 'CH₂=CH₂ + Br₂ → CH₂BrCH₂Br' },
          { label: '乙烯 + 酸性 KMnO₄', color: '#c084fc', result: '紫红色褪去', detail: '乙烯被氧化为 CO₂，体现还原性。不能用于除去甲烷中的乙烯，因为会引入 CO₂ 新杂质。' },
          { label: '乙烯 + H₂O（催化剂）', color: '#93c5fd', result: '生成乙醇', detail: '乙烯与水发生加成反应生成乙醇，是工业制乙醇的方法之一。', formula: 'CH₂=CH₂ + H₂O =催化剂/Δ、加压= CH₃CH₂OH' }
        ]
      },
      {
        key: 'poly', label: '加聚反应',
        cases: [
          { label: '乙烯加聚', color: '#34d399', result: '生成聚乙烯', detail: 'n 个乙烯分子双键打开相互连接，生成高分子聚乙烯；n 不同，属于混合物。', formula: 'n CH₂=CH₂ =催化剂= [CH₂—CH₂]ₙ' },
          { label: '聚乙烯 + 溴水', color: '#94a3b8', result: '不褪色', detail: '聚乙烯分子中不含碳碳双键，不能发生加成反应，也不能被酸性 KMnO₄ 氧化。' },
          { label: '聚氯乙烯用途', color: '#f472b6', result: '不宜包装食品', detail: '聚氯乙烯含氯，受热或燃烧可能释放有害物质，不用于直接接触食品的包装；聚乙烯可用于食品包装。' }
        ]
      }
    ]
  },
  ethanol: {
    title: '乙醇与乙酸 · 性质与酯化',
    sub: '选择实验，观察官能团决定的性质',
    tabs: [
      {
        key: 'alcohol', label: '乙醇的性质',
        cases: [
          { label: '乙醇 + 金属钠', color: '#fbbf24', result: '钠沉底，缓慢产生气泡', detail: '钠密度大于乙醇，沉在底部；反应比钠与水缓和，生成乙醇钠和 H₂，说明羟基氢较活泼但乙醇不是电解质。', formula: '2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂↑' },
          { label: '乙醇催化氧化', color: '#fb923c', result: '生成刺激性气味气体（乙醛）', detail: '铜或银作催化剂并加热，乙醇被氧化为乙醛，可用该反应检验乙醇的还原性。', formula: '2CH₃CH₂OH + O₂ =Cu 或 Ag/Δ= 2CH₃CHO + 2H₂O' },
          { label: '乙醇 + 酸性 K₂Cr₂O₇', color: '#f97316', result: '橙色变为绿色', detail: '乙醇被强氧化剂氧化，酸性 K₂Cr₂O₇ 被还原为 Cr³⁺ 显绿色，可用于检测乙醇（酒驾检测原理）。' }
        ]
      },
      {
        key: 'acid', label: '乙酸的酸性',
        cases: [
          { label: '乙酸 + 石蕊', color: '#f472b6', result: '溶液变红', detail: '乙酸是一元弱酸，在溶液中部分电离：CH₃COOH ⇌ CH₃COO⁻ + H⁺，能使紫色石蕊溶液变红。' },
          { label: '乙酸 + NaHCO₃', color: '#bae6fd', result: '产生无色无味气体', detail: 'CO₂ 使澄清石灰水变浑浊，说明乙酸酸性强于碳酸（强酸制弱酸）。', formula: 'CH₃COOH + NaHCO₃ = CH₃COONa + H₂O + CO₂↑' },
          { label: '乙酸 + NaOH', color: '#86efac', result: '发生中和反应', detail: '乙酸与 NaOH 发生中和反应生成乙酸钠和水，体现乙酸的酸性。', formula: 'CH₃COOH + NaOH = CH₃COONa + H₂O' }
        ]
      },
      {
        key: 'ester', label: '酯化反应',
        cases: [
          { label: '乙酸 + 乙醇（浓硫酸，Δ）', color: '#facc15', result: '生成有香味的无色油状液体', detail: '乙酸乙酯无色、有芳香气味、难溶于水、密度比水小，属于酯化反应（取代反应），可逆。', formula: 'CH₃COOH + CH₃CH₂OH ⇌浓硫酸/Δ CH₃COOCH₂CH₃ + H₂O' },
          { label: '乙酸乙酯 + NaOH（Δ）', color: '#93c5fd', result: '油层逐渐消失', detail: '酯的碱性水解不可逆，生成乙酸钠和乙醇；油脂的碱性水解称为皂化反应。', formula: 'CH₃COOCH₂CH₃ + NaOH =Δ= CH₃COONa + CH₃CH₂OH' },
          { label: '¹⁸O 标记乙醇', color: '#34d399', result: '¹⁸O 出现在乙酸乙酯中', detail: '酯化反应中酸脱羟基、醇脱氢，乙醇羟基上的氧原子留在生成的酯中，水中的氧来自乙酸。' }
        ]
      }
    ]
  },
  nutrient: {
    title: '基本营养物质 · 特征检验',
    sub: '选择检验对象，观察特征现象并理解条件',
    tabs: [
      {
        key: 'sugar', label: '糖类检验',
        cases: [
          { label: '葡萄糖 + 新制 Cu(OH)₂（Δ）', color: '#ef4444', result: '产生砖红色沉淀', detail: '葡萄糖具有还原性，在碱性条件下加热还原 Cu(OH)₂ 生成砖红色 Cu₂O 沉淀，可用于检验葡萄糖。' },
          { label: '淀粉 + 碘水', color: '#3b82f6', result: '溶液变蓝色', detail: '淀粉遇碘变蓝，可用于检验淀粉；淀粉水解最终生成葡萄糖。' },
          { label: '淀粉水解液 + Cu(OH)₂', color: '#f59e0b', result: '先中和酸至碱性才能检验', detail: '水解用稀硫酸催化，溶液显酸性；直接加 Cu(OH)₂ 会被酸溶解，必须先加 NaOH 中和至碱性。' }
        ]
      },
      {
        key: 'oil', label: '油脂与皂化',
        cases: [
          { label: '植物油 + 溴水', color: '#fb923c', result: '溴水褪色', detail: '植物油烃基中含碳碳双键，能与 Br₂ 发生加成反应；动物脂肪多为饱和烃基，不能使溴水褪色。' },
          { label: '油脂 + NaOH（Δ）', color: '#fde047', result: '生成黏稠皂液', detail: '油脂在碱性条件下水解生成高级脂肪酸盐和甘油，称为皂化反应；高级脂肪酸盐是肥皂的主要成分。' },
          { label: '油脂 + H₂（催化剂）', color: '#e2e8f0', result: '液态油转化为固态脂肪', detail: '不饱和烃基与 H₂ 加成，生成硬化油；油脂不是高分子化合物。' }
        ]
      },
      {
        key: 'protein', label: '蛋白质性质',
        cases: [
          { label: '蛋白质 + 饱和 Na₂SO₄', color: '#bae6fd', result: '析出白色沉淀，加水又溶解', detail: '浓轻金属盐溶液使蛋白质溶解度降低而析出，属于盐析，是物理变化、可逆过程。' },
          { label: '蛋白质 + 加热 / 重金属盐', color: '#f87171', result: '凝结析出，加水不再溶解', detail: '受热、紫外线、重金属盐、强酸强碱、乙醇、甲醛等使蛋白质变性，空间结构改变、失去生理活性，不可逆。' },
          { label: '蛋白质 + 浓硝酸', color: '#facc15', result: '变黄色', detail: '含苯环的蛋白质遇浓硝酸变黄，可用于鉴别蛋白质；蛋白质灼烧有烧焦羽毛气味。' }
        ]
      }
    ]
  }
}

const activeTab = ref('')
const caseIdx = ref(0)
const cfg = computed(() => configs[props.mode] ?? configs.methane)
const tabs = computed(() => cfg.value.tabs)
const active = computed(() => tabs.value.find((t) => t.key === activeTab.value) ?? tabs.value[0])
const activeCase = computed(() => active.value.cases[caseIdx.value] ?? active.value.cases[0])

function init() {
  activeTab.value = tabs.value[0].key
  caseIdx.value = 0
}
watch(() => props.mode, init, { immediate: true })
</script>

<template>
  <div class="player lesson-coach lab2 organic-lab">
    <div class="head">
      <span class="title">{{ cfg.title }}</span>
      <span class="sub">{{ cfg.sub }}</span>
    </div>
    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" type="button" :class="{ on: t.key === active.key }" @click="activeTab = t.key; caseIdx = 0">
        {{ t.label }}
      </button>
    </div>
    <div class="picks opts">
      <button v-for="(c, i) in active.cases" :key="c.label" type="button" :class="{ on: i === caseIdx }" @click="caseIdx = i">
        {{ c.label }}
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 500 210" role="img" :aria-label="cfg.title">
        <rect x="0" y="0" width="500" height="210" rx="14" class="lab-bg" />
        <rect x="176" y="46" width="108" height="132" rx="12" fill="none" class="lab-tube" stroke-width="3" />
        <rect x="182" y="78" width="96" height="94" rx="8" :fill="activeCase.color" opacity="0.7" />
        <circle v-for="i in 6" :key="i" :cx="194 + (i % 3) * 28" :cy="100 + Math.floor(i / 3) * 34" r="4" class="lab-bubble" />
        <text x="230" y="34" text-anchor="middle" class="lab-text" font-size="12">{{ activeCase.label }}</text>
        <text x="310" y="96" class="lab-text" font-size="13" font-weight="700">{{ activeCase.result }}</text>
        <foreignObject x="306" y="108" width="172" height="88">
          <div xmlns="http://www.w3.org/1999/xhtml" class="lab-note">{{ activeCase.detail }}</div>
        </foreignObject>
      </svg>
    </div>
    <div v-if="activeCase.formula" class="formula">{{ activeCase.formula }}</div>
    <div class="row">
      <b>结论</b>
      <span>{{ activeCase.result }}。{{ activeCase.detail }}</span>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.picks.opts button { border-radius: 10px; text-align: left; line-height: 1.55; padding: 6px 12px; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 10px; }
.stage svg { display: block; width: 100%; height: auto; }
.lab-bg { fill: #0b1220; }
.lab-text { fill: #e2e8f0; }
.lab-tube { stroke: #94a3b8; fill: rgba(15, 23, 42, 0.55); }
.lab-bubble { fill: #ffffff; opacity: 0.72; }
.lab-note { color: #cbd5e1; font-size: 12px; line-height: 1.6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; line-height: 1.65; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.row b { color: #93c5fd; flex-shrink: 0; }
</style>
