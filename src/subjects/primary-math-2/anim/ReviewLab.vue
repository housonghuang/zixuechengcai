<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'stats' | 'thinking' | 'practice'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'stats', label: '统计与概率' },
  { value: 'thinking', label: '数学思考' },
  { value: 'practice', label: '综合与实践' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'stats')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '整理与复习实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})
const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}

/* ---------- 统计与概率 ---------- */
type ChartType = 'bar' | 'line' | 'pie'
const chartType = ref<ChartType>('bar')
const CHART_DATA = [
  { name: '步行', value: 30, color: '#60a5fa' },
  { name: '骑车', value: 25, color: '#fbbf24' },
  { name: '公交', value: 30, color: '#34d399' },
  { name: '私家车', value: 15, color: '#c084fc' }
]
const growth = computed(() => (playing.value ? 0.15 + 0.85 * pingPong(t.value) : 1))
function piePath(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) }
  const p2 = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) }
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${p2.x} ${p2.y} Z`
}
const pieSlices = computed(() => {
  let start = -Math.PI / 2
  return CHART_DATA.map((d) => {
    const ang = (d.value / 100) * Math.PI * 2 * growth.value
    const slice = { ...d, path: piePath(185, 132, 96, start, start + ang) }
    start += ang
    return slice
  })
})
const linePts = computed(() =>
  CHART_DATA.map((d, i) => `${80 + i * 150},${220 - (d.value / 40) * 150 * growth.value}`).join(' ')
)
const baseData = [80, 90, 85, 95, 90]
const extreme = ref(false)
const dataSet = computed(() => (extreme.value ? [...baseData, 10] : baseData))
const mean = computed(() => dataSet.value.reduce((s, n) => s + n, 0) / dataSet.value.length)
const sortedData = computed(() => [...dataSet.value].sort((a, b) => a - b))
const median = computed(() => {
  const arr = sortedData.value
  const mid = Math.floor(arr.length / 2)
  return arr.length % 2 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2
})
const mode = computed(() => {
  const freq = new Map<number, number>()
  dataSet.value.forEach((n) => freq.set(n, (freq.get(n) ?? 0) + 1))
  let best = 0
  let bestCount = 0
  freq.forEach((count, value) => {
    if (count > bestCount) {
      bestCount = count
      best = value
    }
  })
  return best
})

/* ---------- 数学思考 ---------- */
type ThinkMode = 'pattern' | 'cycle' | 'space'
const thinkMode = ref<ThinkMode>('pattern')
const THINK_MODES: { value: ThinkMode; label: string }[] = [
  { value: 'pattern', label: '找规律' },
  { value: 'cycle', label: '周期问题' },
  { value: 'space', label: '观察物体' }
]
const patternN = ref(5)
const shownPatternN = computed(() => (playing.value ? 1 + Math.floor(pingPong(t.value) * 7) : patternN.value))
const patternSquares = computed(() => {
  const n = shownPatternN.value
  return Array.from({ length: n * n }, (_, i) => ({ x: 60 + (i % n) * 30, y: 40 + Math.floor(i / n) * 26 }))
})
const cycleMin = ref(6)
const shownCycleMin = computed(() =>
  playing.value ? Math.round(pingPong(t.value) * 12 * 10) / 10 : cycleMin.value
)
const wheelHeight = computed(() => {
  const m = shownCycleMin.value
  if (m <= 3) return 2 + (m / 3) * 10
  if (m <= 6) return 12 + ((m - 3) / 3) * 10
  if (m <= 9) return 22 - ((m - 6) / 3) * 10
  return 12 - ((m - 9) / 3) * 10
})
const wheelAngle = computed(() => (shownCycleMin.value / 12) * Math.PI * 2 - Math.PI / 2)
const spaceTop = ref(2)
const spaceCols = [0, 1, 2, 3]

/* ---------- 综合与实践 ---------- */
type PracticeMode = 'travel' | 'budget' | 'stamp' | 'lever'
const practiceMode = ref<PracticeMode>('travel')
const PRACTICE_MODES: { value: PracticeMode; label: string }[] = [
  { value: 'travel', label: '绿色出行' },
  { value: 'budget', label: '五日游预算' },
  { value: 'stamp', label: '邮票中的数学' },
  { value: 'lever', label: '有趣的平衡' }
]
const travelTotal = ref(200)
const travelCar = computed(() => Math.max(0, travelTotal.value - 140))
const travelCarPct = computed(() => Math.round((travelCar.value / travelTotal.value) * 100))
const budget = ref(6000)
const tripTotal = 5850
const tripRemain = computed(() => budget.value - tripTotal)
const stamp12 = ref(2)
const stamp08 = ref(2)
const stampTotal = computed(() => Number((stamp12.value * 1.2 + stamp08.value * 0.8).toFixed(1)))
const stampOk = computed(() => Math.abs(stampTotal.value - 4) < 1e-6)
const leverLeftDist = 3
const leverRightDist = 2
const leverLeftHooks = 4
const leverRightHooks = ref(6)
const leverTilt = computed(() =>
  Math.max(-18, Math.min(18, (leverLeftDist * leverLeftHooks - leverRightDist * leverRightHooks.value) * 3))
)
const leverBalanced = computed(() => leverLeftDist * leverLeftHooks === leverRightDist * leverRightHooks.value)
</script>

<template>
  <div class="player pm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">读统计图、找规律、做实验：把整理与复习中的重点变成可交互演示</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <!-- 统计与概率 -->
    <template v-if="tab === 'stats'">
      <div class="picks">
        <button type="button" :class="{ on: chartType === 'bar' }" @click="chartType = 'bar'">条形图</button>
        <button type="button" :class="{ on: chartType === 'line' }" @click="chartType = 'line'">折线图</button>
        <button type="button" :class="{ on: chartType === 'pie' }" @click="chartType = 'pie'">扇形图</button>
        <button type="button" :class="{ on: extreme }" @click="extreme = !extreme">
          {{ extreme ? '移除极端值 10' : '加入极端值 10' }}
        </button>
      </div>
      <div class="formula">
        {{ chartType === 'bar' ? '条形统计图：便于比较各种数量的多少' : chartType === 'line' ? '折线统计图：便于看出数量增减变化的趋势' : '扇形统计图：反映各部分数量与总数的关系' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="统计与概率动态演示">
        <template v-if="chartType === 'bar'">
          <line x1="70" y1="230" x2="590" y2="230" class="lab-axis" />
          <line x1="70" y1="230" x2="70" y2="36" class="lab-axis" />
          <g v-for="(d, i) in CHART_DATA" :key="d.name">
            <rect :x="120 + i * 115" :y="230 - (d.value / 40) * 160 * growth" width="58" :height="(d.value / 40) * 160 * growth" rx="6" :fill="d.color" fill-opacity="0.35" :stroke="d.color" stroke-width="2" />
            <text :x="149 + i * 115" :y="230 - (d.value / 40) * 160 * growth - 8" text-anchor="middle" font-size="12" :fill="d.color">{{ d.value }}%</text>
            <text :x="149 + i * 115" y="252" text-anchor="middle" font-size="12">{{ d.name }}</text>
          </g>
        </template>
        <template v-else-if="chartType === 'line'">
          <line x1="70" y1="230" x2="590" y2="230" class="lab-axis" />
          <line x1="70" y1="230" x2="70" y2="36" class="lab-axis" />
          <polyline :points="linePts" class="lab-amber" stroke-width="3" />
          <g v-for="(d, i) in CHART_DATA" :key="'ln' + d.name">
            <circle :cx="80 + i * 150" :cy="220 - (d.value / 40) * 150 * growth" r="6" :fill="d.color" />
            <text :x="80 + i * 150" :y="220 - (d.value / 40) * 150 * growth - 12" text-anchor="middle" font-size="12" :fill="d.color">{{ d.value }}%</text>
            <text :x="80 + i * 150" y="252" text-anchor="middle" font-size="12">{{ d.name }}</text>
          </g>
        </template>
        <template v-else>
          <g v-for="s in pieSlices" :key="'pie' + s.name">
            <path :d="s.path" :fill="s.color" fill-opacity="0.4" :stroke="s.color" stroke-width="2" />
          </g>
          <circle cx="185" cy="132" r="42" fill="var(--pm2-bg)" stroke="var(--pm2-border)" />
          <text x="185" y="137" text-anchor="middle" font-size="12" fill="var(--pm2-amber)">100%</text>
          <g v-for="(d, i) in CHART_DATA" :key="'pl' + d.name">
            <rect x="360" :y="58 + i * 34" width="11" height="11" rx="3" :fill="d.color" />
            <text x="380" :y="68 + i * 34" font-size="12">{{ d.name }}：{{ d.value }}% → 圆心角 {{ d.value * 3.6 }}°</text>
          </g>
        </template>
        <text x="40" y="284" font-size="12" class="lab-muted">
          数据：{{ dataSet.join('、') }}　平均数 {{ fmt(mean) }}　中位数 {{ fmt(median) }}　众数 {{ mode }}
        </text>
      </svg>
      <div class="readout">
        <span>平均数 = {{ fmt(mean) }}</span>
        <span>中位数 = {{ fmt(median) }}</span>
        <span>众数 = {{ mode }}</span>
        <span>{{ extreme ? '加入 10 后平均数明显变小，中位数和众数不变' : '平均数容易受极端值影响' }}</span>
      </div>
      <p class="note">选择统计图看目的：比较数量用条形图，表示部分与整体关系用扇形图，看变化趋势用折线图；平均数、中位数、众数从不同角度描述数据。</p>
    </template>

    <!-- 数学思考 -->
    <template v-else-if="tab === 'thinking'">
      <div class="picks">
        <button v-for="m in THINK_MODES" :key="m.value" type="button" :class="{ on: thinkMode === m.value }" @click="thinkMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        {{ thinkMode === 'pattern' ? '从 1 开始连续 n 个奇数的和等于 n²：1 + 3 + 5 + … = n²' : thinkMode === 'cycle' ? '摩天轮每 12 分钟转一圈，高度每 12 分钟重复一次' : '添 1 个小正方体，从上面看到的形状不变：只能叠放在原有小正方体上面' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="数学思考动态演示">
        <template v-if="thinkMode === 'pattern'">
          <g v-for="(q, i) in patternSquares" :key="'sq' + i">
            <rect :x="q.x" :y="q.y" width="24" height="22" rx="3" class="lab-panel" :stroke="i < (shownPatternN - 1) * (shownPatternN - 1) ? 'var(--pm2-blue)' : 'var(--pm2-amber)'" stroke-width="1.8" />
          </g>
          <text x="420" y="84" font-size="15" fill="var(--pm2-amber)">n = {{ shownPatternN }}</text>
          <text x="420" y="120" font-size="13">n² = {{ shownPatternN * shownPatternN }}</text>
          <text x="420" y="152" font-size="12" class="lab-muted">正方形点阵有 {{ shownPatternN * shownPatternN }} 个点</text>
          <text x="420" y="184" font-size="12" class="lab-muted">第 n 个奇数 = 2n − 1</text>
        </template>
        <template v-else-if="thinkMode === 'cycle'">
          <circle cx="190" cy="150" r="92" fill="none" stroke="var(--pm2-blue)" stroke-width="3" />
          <line x1="190" y1="150" x2="190" y2="58" class="lab-axis" />
          <circle cx="190" cy="150" r="8" class="lab-dot-amber" />
          <line x1="190" y1="150" :x2="190 + 92 * Math.cos(wheelAngle)" :y2="150 + 92 * Math.sin(wheelAngle)" class="lab-amber" stroke-width="2.5" />
          <circle :cx="190 + 92 * Math.cos(wheelAngle)" :cy="150 + 92 * Math.sin(wheelAngle)" r="8" class="lab-dot-green" />
          <text x="390" y="86" font-size="14" fill="var(--pm2-amber)">第 {{ fmt(shownCycleMin) }} 分钟</text>
          <text x="390" y="122" font-size="13">座舱离地面高度 = {{ fmt(wheelHeight) }} 米</text>
          <text x="390" y="158" font-size="12" class="lab-muted">0 分 2 米 → 6 分 22 米 → 12 分 2 米</text>
          <text x="390" y="190" font-size="12" class="lab-muted">周期 12 分钟；时间 ÷ 12 看余数</text>
        </template>
        <template v-else>
          <g v-for="i in spaceCols" :key="'sp' + i">
            <rect :x="80 + (i - 1) * 80" y="150" width="66" height="66" rx="6" class="lab-panel" stroke="var(--pm2-blue)" stroke-width="2" />
            <text :x="113 + (i - 1) * 80" y="188" text-anchor="middle" font-size="11" class="lab-muted">{{ i }}</text>
            <rect v-if="i === spaceTop" :x="86 + (i - 1) * 80" y="84" width="54" height="54" rx="6" class="lab-area-amber" stroke="var(--pm2-amber)" stroke-width="2" />
          </g>
          <text x="420" y="94" font-size="13" fill="var(--pm2-amber)">新增小正方体叠放在第 {{ spaceTop }} 个上面</text>
          <text x="420" y="124" font-size="12" class="lab-muted">从上面看仍是 4 个正方形排成一行</text>
          <text x="420" y="154" font-size="12" class="lab-muted">如果放在桌面新位置，从上面就会多看到一个正方形</text>
          <text x="80" y="256" font-size="12" class="lab-muted">共有 4 种叠放位置；观察物体要从上面、正面、左面分别想象。</text>
        </template>
      </svg>
      <template v-if="thinkMode === 'pattern'">
        <div class="sliders">
          <label><span>奇数个数 n = {{ shownPatternN }}</span><input v-model.number="patternN" type="range" min="1" max="8" step="1" /></label>
        </div>
        <div class="readout">
          <span>1 + 3 + … + (2×{{ shownPatternN }} − 1) = {{ shownPatternN * shownPatternN }}</span>
        </div>
      </template>
      <template v-else-if="thinkMode === 'cycle'">
        <div class="sliders">
          <label><span>时间（分钟）= {{ fmt(shownCycleMin) }}</span><input v-model.number="cycleMin" type="range" min="0" max="12" step="0.5" /></label>
        </div>
        <div class="readout">
          <span>第 {{ fmt(shownCycleMin) }} 分钟高度 {{ fmt(wheelHeight) }} 米</span>
          <span>{{ fmt(shownCycleMin % 12) }} 分钟后与第 {{ fmt(shownCycleMin % 12) }} 分钟相同</span>
        </div>
      </template>
      <template v-else>
        <div class="picks">
          <button v-for="i in spaceCols" :key="'sb' + i" type="button" :class="{ on: spaceTop === i }" @click="spaceTop = i">
            叠放在第 {{ i }} 个上面
          </button>
        </div>
      </template>
      <p class="note">找规律要多验证几个例子；周期问题看余数；观察物体从上面看到的形状由每一列最下面的小正方体位置决定。</p>
    </template>

    <!-- 综合与实践 -->
    <template v-else>
      <div class="picks">
        <button v-for="m in PRACTICE_MODES" :key="m.value" type="button" :class="{ on: practiceMode === m.value }" @click="practiceMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        {{ practiceMode === 'travel' ? '绿色出行：用百分数分析出行方式并提出建议' : practiceMode === 'budget' ? '五日游预算：交通 + 住宿 + 餐饮交通 + 门票' : practiceMode === 'stamp' ? '邮票凑邮资：1.2 元和 0.8 元邮票凑出 4.0 元' : '杠杆平衡：左边刻度 × 钩码数 = 右边刻度 × 钩码数' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="综合与实践动态演示">
        <template v-if="practiceMode === 'travel'">
          <text x="50" y="40" font-size="13" fill="var(--pm2-blue)">调查总人数 {{ travelTotal }} 人</text>
          <g v-for="(d, i) in CHART_DATA" :key="'tr' + d.name">
            <text x="50" :y="84 + i * 42" font-size="12">{{ d.name }}</text>
            <rect x="130" :y="70 + i * 42" :width="Math.max(4, d.value * 7 * growth)" height="24" rx="7" :fill="d.color" fill-opacity="0.35" :stroke="d.color" stroke-width="2" />
            <text :x="140 + Math.max(4, d.value * 7 * growth)" :y="87 + i * 42" font-size="11" :fill="d.color">{{ d.value }}%</text>
          </g>
          <text x="50" y="262" font-size="12" fill="var(--pm2-amber)">私家车 {{ travelCar }} 人，占 {{ travelCarPct }}%；建议近距离步行骑车，远距离优先公交。</text>
        </template>
        <template v-else-if="practiceMode === 'budget'">
          <g v-for="(item, i) in [{ n: '往返高铁', v: 2400 }, { n: '住宿 4 晚', v: 1600 }, { n: '餐饮与市内交通', v: 1250 }, { n: '景点门票', v: 600 }]" :key="item.n">
            <text x="40" :y="72 + i * 44" font-size="12">{{ item.n }}</text>
            <rect x="190" :y="56 + i * 44" :width="(item.v / 2400) * 280 * growth" height="26" rx="7" class="lab-area" stroke="var(--pm2-blue)" stroke-width="2" />
            <text :x="198 + (item.v / 2400) * 280 * growth" :y="75 + i * 44" font-size="11" fill="var(--pm2-blue)">{{ item.v }} 元</text>
          </g>
          <line x1="40" y1="248" x2="600" y2="248" class="lab-axis" />
          <text x="50" y="278" font-size="13" :fill="tripRemain >= 0 ? 'var(--pm2-green)' : 'var(--pm2-red)'">
            总费用 {{ tripTotal }} 元，预算 {{ budget }} 元，{{ tripRemain >= 0 ? '够用，还剩 ' + tripRemain + ' 元' : '不够，还差 ' + -tripRemain + ' 元' }}
          </text>
        </template>
        <template v-else-if="practiceMode === 'stamp'">
          <g v-for="i in 5" :key="'s1' + i">
            <rect :x="60 + (i - 1) * 58" y="70" width="48" height="46" rx="5" :class="i <= stamp12 ? 'lab-area-amber' : 'lab-panel'" :stroke="i <= stamp12 ? 'var(--pm2-amber)' : 'var(--pm2-border)'" stroke-width="1.8" />
            <text :x="84 + (i - 1) * 58" y="98" text-anchor="middle" font-size="10" :fill="i <= stamp12 ? 'var(--pm2-amber)' : 'var(--pm2-muted)'">1.2</text>
          </g>
          <g v-for="i in 5" :key="'s2' + i">
            <rect :x="60 + (i - 1) * 58" y="160" width="48" height="46" rx="5" :class="i <= stamp08 ? 'lab-area' : 'lab-panel'" :stroke="i <= stamp08 ? 'var(--pm2-blue)' : 'var(--pm2-border)'" stroke-width="1.8" />
            <text :x="84 + (i - 1) * 58" y="188" text-anchor="middle" font-size="10" :fill="i <= stamp08 ? 'var(--pm2-blue)' : 'var(--pm2-muted)'">0.8</text>
          </g>
          <text x="380" y="94" font-size="14" fill="var(--pm2-amber)">1.2 元 × {{ stamp12 }} = {{ fmt(stamp12 * 1.2) }} 元</text>
          <text x="380" y="132" font-size="14" fill="var(--pm2-blue)">0.8 元 × {{ stamp08 }} = {{ fmt(stamp08 * 0.8) }} 元</text>
          <text x="380" y="176" font-size="15" :fill="stampOk ? 'var(--pm2-green)' : 'var(--pm2-red)'">合计 {{ stampTotal.toFixed(1) }} 元 {{ stampOk ? '✓ 正好 4.0 元' : '≠ 4.0 元' }}</text>
          <text x="380" y="212" font-size="12" class="lab-muted">有序列举，检验总面值</text>
        </template>
        <template v-else>
          <line x1="320" y1="70" x2="320" y2="210" class="lab-axis" stroke-width="3" />
          <line x1="120" :y1="110 + leverTilt" x2="520" :y2="110 - leverTilt" class="lab-amber" stroke-width="4" />
          <line x1="120" :y1="110 + leverTilt" x2="120" y2="170" class="lab-axis" />
          <line x1="520" :y1="110 - leverTilt" x2="520" y2="170" class="lab-axis" />
          <rect x="70" :y="170 + leverTilt * 0.6" width="100" height="38" rx="8" class="lab-area" stroke="var(--pm2-blue)" stroke-width="2" />
          <rect x="470" :y="170 - leverTilt * 0.6" width="100" height="38" rx="8" class="lab-area-amber" stroke="var(--pm2-amber)" stroke-width="2" />
          <text x="120" :y="194 + leverTilt * 0.6" text-anchor="middle" font-size="12" fill="var(--pm2-blue)">刻度 3 × {{ leverLeftHooks }} 个</text>
          <text x="520" :y="194 - leverTilt * 0.6" text-anchor="middle" font-size="12" fill="var(--pm2-amber)">刻度 2 × {{ leverRightHooks }} 个</text>
          <text x="320" y="44" text-anchor="middle" font-size="15" :fill="leverBalanced ? 'var(--pm2-green)' : 'var(--pm2-red)'">
            {{ leverBalanced ? '杠杆平衡：3 × 4 = 2 × 6' : '左边乘积 ' + leverLeftDist * leverLeftHooks + '，右边乘积 ' + leverRightDist * leverRightHooks }}
          </text>
          <text x="320" y="264" text-anchor="middle" font-size="12" class="lab-muted">刻度数相当于到支点的距离，钩码数相当于重量</text>
        </template>
      </svg>

      <template v-if="practiceMode === 'travel'">
        <div class="sliders">
          <label><span>调查总人数 = {{ travelTotal }}</span><input v-model.number="travelTotal" type="range" min="160" max="300" step="20" /></label>
        </div>
        <div class="readout">
          <span>步行 30 人，骑车 40 人，公交 70 人</span>
          <span>私家车 {{ travelCar }} 人，占 {{ travelCarPct }}%</span>
        </div>
      </template>
      <template v-else-if="practiceMode === 'budget'">
        <div class="sliders">
          <label><span>预算 = {{ budget }} 元</span><input v-model.number="budget" type="range" min="5000" max="8000" step="100" /></label>
        </div>
        <div class="readout">
          <span>总费用 {{ tripTotal }} 元</span>
          <span>{{ tripRemain >= 0 ? '还剩 ' + tripRemain + ' 元' : '还差 ' + -tripRemain + ' 元' }}</span>
        </div>
      </template>
      <template v-else-if="practiceMode === 'stamp'">
        <div class="sliders">
          <label><span>1.2 元邮票张数 = {{ stamp12 }}</span><input v-model.number="stamp12" type="range" min="0" max="5" step="1" /></label>
          <label><span>0.8 元邮票张数 = {{ stamp08 }}</span><input v-model.number="stamp08" type="range" min="0" max="5" step="1" /></label>
        </div>
        <div class="readout">
          <span>总面值 = {{ stampTotal.toFixed(1) }} 元</span>
          <span>{{ stampOk ? '正好凑出 4.0 元' : '继续调整张数' }}</span>
        </div>
      </template>
      <template v-else>
        <div class="sliders">
          <label><span>右边刻度 2 处钩码数 = {{ leverRightHooks }}</span><input v-model.number="leverRightHooks" type="range" min="1" max="10" step="1" /></label>
        </div>
        <div class="readout">
          <span>左边乘积 = 3 × {{ leverLeftHooks }} = {{ leverLeftDist * leverLeftHooks }}</span>
          <span>右边乘积 = 2 × {{ leverRightHooks }} = {{ leverRightDist * leverRightHooks }}</span>
          <span>{{ leverBalanced ? '平衡，右边应挂 6 个' : '不平衡' }}</span>
        </div>
      </template>
      <p class="note">综合实践先明确问题、收集整理数据，再计算分析、形成结论，建议要有数据支持；杠杆平衡看“刻度 × 钩码数”的乘积相等。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
