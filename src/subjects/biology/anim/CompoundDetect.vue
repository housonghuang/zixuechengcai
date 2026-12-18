<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'detect' | 'elements'>('detect')

type SampleKey = 'pear' | 'peanut' | 'soy' | 'potato'
type ReagentKey = 'fehling' | 'sudan' | 'biuret' | 'iodine'

const samples: Record<SampleKey, { name: string; target: string; tip: string }> = {
  pear: { name: '梨匀浆', target: '还原糖', tip: '富含还原糖，颜色浅，适合检测' },
  peanut: { name: '花生子叶切片', target: '脂肪', tip: '需制作切片并用显微镜观察' },
  soy: { name: '豆浆', target: '蛋白质', tip: '富含蛋白质，颜色较浅' },
  potato: { name: '马铃薯匀浆', target: '淀粉', tip: '富含淀粉' }
}

const reagents: Record<
  ReagentKey,
  { name: string; target: string; condition: string; result: string; color: string; steps: string[] }
> = {
  fehling: {
    name: '斐林试剂',
    target: '还原糖',
    condition: '水浴加热',
    result: '砖红色沉淀',
    color: '#b45309',
    steps: ['甲液和乙液等量混匀，现配现用', '加入样液后水浴加热', '出现砖红色沉淀']
  },
  sudan: {
    name: '苏丹Ⅲ染液',
    target: '脂肪',
    condition: '显微镜观察',
    result: '橘黄色',
    color: '#f59e0b',
    steps: ['花生子叶切片', '滴加苏丹Ⅲ染液染色', '体积分数 50% 酒精洗去浮色', '显微镜下观察到橘黄色脂肪颗粒']
  },
  biuret: {
    name: '双缩脲试剂',
    target: '蛋白质',
    condition: '常温',
    result: '紫色',
    color: '#7c3aed',
    steps: ['先加 A 液（0.1 g/mL NaOH），摇匀', '再加少量 B 液（0.01 g/mL CuSO₄）', '摇匀后呈紫色，不需要加热']
  },
  iodine: {
    name: '碘液',
    target: '淀粉',
    condition: '常温',
    result: '蓝色',
    color: '#1d4ed8',
    steps: ['取马铃薯匀浆', '滴加碘液', '溶液变蓝色']
  }
}

const sample = ref<SampleKey>('pear')
const reagent = ref<ReagentKey>('fehling')
const tested = ref(false)

const isMatch = computed(() => reagents[reagent.value].target === samples[sample.value].target)
const result = computed(() => reagents[reagent.value])
const tubeColor = computed(() => {
  if (!tested.value) return '#1e293b'
  return isMatch.value ? result.value.color : '#475569'
})

const elements = [
  { group: '大量元素', items: 'C、H、O、N、P、S、K、Ca、Mg', color: '#60a5fa' },
  { group: '微量元素', items: 'Fe、Mn、Zn、Cu、B、Mo', color: '#fbbf24' },
  { group: '最基本元素', items: 'C', color: '#4ade80' }
]
const freshBars = [
  { name: '水', pct: 85, color: '#38bdf8' },
  { name: '蛋白质', pct: 7.5, color: '#a78bfa' },
  { name: '脂质', pct: 2, color: '#fbbf24' },
  { name: '糖类、核酸等', pct: 3, color: '#4ade80' },
  { name: '无机盐', pct: 2.5, color: '#f472b6' }
]
const dryBars = [
  { name: '蛋白质', pct: 55, color: '#a78bfa' },
  { name: '脂质', pct: 15, color: '#fbbf24' },
  { name: '糖类', pct: 15, color: '#4ade80' },
  { name: '核酸', pct: 8, color: '#38bdf8' },
  { name: '无机盐', pct: 7, color: '#f472b6' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞中的元素和化合物</span>
      <span class="sub">选择材料与试剂，观察显色反应</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'detect' }" @click="tab = 'detect'">物质鉴定实验</button>
      <button :class="{ on: tab === 'elements' }" @click="tab = 'elements'">元素与含量</button>
    </div>

    <template v-if="tab === 'detect'">
      <div class="lab">
        <div class="panel">
          <div class="p-title">① 选择材料</div>
          <div class="picks">
            <button
              v-for="(s, key) in samples"
              :key="key"
              :class="{ on: sample === key }"
              @click="sample = key as SampleKey; tested = false"
            >
              {{ s.name }}
            </button>
          </div>
          <p class="hint">{{ samples[sample].tip }}（目标：{{ samples[sample].target }}）</p>

          <div class="p-title">② 选择试剂</div>
          <div class="picks">
            <button
              v-for="(r, key) in reagents"
              :key="key"
              :class="{ on: reagent === key }"
              @click="reagent = key as ReagentKey; tested = false"
            >
              {{ r.name }}
            </button>
          </div>
          <p class="hint">{{ reagents[reagent].condition }}</p>

          <button class="btn" @click="tested = true">开始检测</button>
        </div>

        <div class="panel tube-panel">
          <div class="p-title">③ 观察现象</div>
          <svg viewBox="0 0 160 190" role="img" aria-label="试管显色示意图">
            <path d="M50 18 h60 v118 a30 30 0 0 1 -60 0 z" fill="#0b1220" stroke="#64748b" stroke-width="3" />
            <path
              d="M55 78 h50 v58 a25 25 0 0 1 -50 0 z"
              :fill="tubeColor"
              style="transition: fill 0.5s ease"
            />
            <path d="M50 18 h60" stroke="#94a3b8" stroke-width="4" />
            <text x="80" y="182" text-anchor="middle" font-size="11" fill="#94a3b8">
              {{ tested ? (isMatch ? result.name + ' → ' + result.result : '试剂选择不合适') : '等待检测' }}
            </text>
          </svg>
          <div v-if="tested" class="result" :class="isMatch ? 'ok' : 'bad'">
            <template v-if="isMatch">
              <b>{{ samples[sample].name }} + {{ result.name }}</b>
              <p>{{ result.condition }}，出现 <b>{{ result.result }}</b>。</p>
              <ol>
                <li v-for="st in result.steps" :key="st">{{ st }}</li>
              </ol>
            </template>
            <template v-else>
              <b>材料与试剂不匹配</b>
              <p>{{ samples[sample].name }} 主要含 {{ samples[sample].target }}，而 {{ result.name }} 用于检测 {{ result.target }}。</p>
            </template>
          </div>
          <p v-else class="hint">选好材料与试剂后点击“开始检测”。</p>
        </div>
      </div>

      <div class="tips">
        <span>斐林试剂：甲乙液等量混匀、现配现用、水浴加热</span>
        <span>双缩脲试剂：先加 A 液，再加少量 B 液，不加热</span>
        <span>脂肪鉴定：50% 酒精洗去浮色</span>
      </div>
    </template>

    <template v-else>
      <div class="el-groups">
        <div v-for="g in elements" :key="g.group" class="box" :style="{ borderColor: g.color }">
          <b :style="{ color: g.color }">{{ g.group }}</b>
          <p>{{ g.items }}</p>
        </div>
      </div>

      <div class="weight">
        <div class="box">
          <div class="w-head"><b>细胞鲜重</b><small>含量最多元素：O；最多化合物：水</small></div>
          <div class="bar">
            <span v-for="b in freshBars" :key="b.name" :style="{ width: b.pct + '%', background: b.color }" :title="b.name"></span>
          </div>
          <div class="legend">
            <span v-for="b in freshBars" :key="b.name"><i :style="{ background: b.color }"></i>{{ b.name }} {{ b.pct }}%</span>
          </div>
        </div>
        <div class="box">
          <div class="w-head"><b>细胞干重</b><small>含量最多元素：C；最多化合物：蛋白质</small></div>
          <div class="bar">
            <span v-for="b in dryBars" :key="b.name" :style="{ width: b.pct + '%', background: b.color }" :title="b.name"></span>
          </div>
          <div class="legend">
            <span v-for="b in dryBars" :key="b.name"><i :style="{ background: b.color }"></i>{{ b.name }} {{ b.pct }}%</span>
          </div>
        </div>
      </div>

      <p class="note">
        生物界与非生物界在元素种类上具有统一性，在元素含量上具有差异性。细胞鲜重中含量最多的化合物是水，干重中含量最多的化合物是蛋白质。
      </p>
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
  margin-bottom: 10px;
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
.lab {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 12px;
}
.panel {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.p-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #fbbf24;
  margin: 8px 0 8px;
}
.p-title:first-child {
  margin-top: 0;
}
.picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.hint {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.65;
  margin: 8px 0;
}
.btn {
  border: 0;
  border-radius: 9px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  background: #3b82f6;
  color: #fff;
  cursor: pointer;
  margin-top: 4px;
}
.tube-panel {
  display: flex;
  flex-direction: column;
}
.tube-panel svg {
  width: 100%;
  max-width: 190px;
  align-self: center;
  background: transparent;
}
.result {
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 12.5px;
  line-height: 1.7;
  margin-top: 8px;
}
.result.ok {
  background: #052e16;
  border: 1px solid #166534;
  color: #bbf7d0;
}
.result.bad {
  background: #450a0a;
  border: 1px solid #991b1b;
  color: #fecaca;
}
.result b {
  color: #fde68a;
}
.result p {
  margin: 4px 0;
}
.result ol {
  margin: 4px 0 0;
  padding-left: 18px;
}
.tips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.tips span {
  font-size: 11px;
  border-radius: 999px;
  padding: 4px 9px;
  background: #172554;
  border: 1px solid #1e3a8a;
  color: #93c5fd;
}
.el-groups {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.el-groups b {
  font-size: 13px;
}
.el-groups p {
  margin: 6px 0 0;
  color: #cbd5e1;
  font-size: 12.5px;
  line-height: 1.7;
}
.weight {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}
.w-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.w-head b {
  color: #93c5fd;
  font-size: 13px;
}
.w-head small {
  color: #fbbf24;
  font-size: 11px;
}
.bar {
  display: flex;
  height: 18px;
  border-radius: 999px;
  overflow: hidden;
  margin: 10px 0;
  background: #1e293b;
}
.bar span {
  display: block;
  min-width: 2px;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
}
.legend span {
  font-size: 11px;
  color: #cbd5e1;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.legend i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 10px 0 0;
}
@media (max-width: 720px) {
  .lab,
  .el-groups,
  .weight {
    grid-template-columns: 1fr;
  }
}
</style>
