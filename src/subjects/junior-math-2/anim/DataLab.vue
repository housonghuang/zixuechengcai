<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'survey' | 'histogram' | 'chart'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'survey', label: '统计调查与频率' },
  { value: 'histogram', label: '频数分布直方图' },
  { value: 'chart', label: '统计图的选择' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'survey')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '数据的收集与整理实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6200, (p) => {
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

/* ---------- 统计调查 ---------- */
type Cat = '运动' | '阅读' | '科技' | '艺术'
const CATS: { name: Cat; color: string }[] = [
  { name: '运动', color: '#60a5fa' },
  { name: '阅读', color: '#fbbf24' },
  { name: '科技', color: '#34d399' },
  { name: '艺术', color: '#c084fc' }
]
// 100 个学生的固定“模拟总体”：按规律分布，便于观察样本频率接近总体频率
const population: Cat[] = Array.from({ length: 100 }, (_, i) => {
  const r = (i * 37 + 11) % 100
  if (r < 35) return '运动'
  if (r < 65) return '阅读'
  if (r < 88) return '科技'
  return '艺术'
})
const sampleOrder = Array.from({ length: 100 }, (_, i) => (i * 53 + 7) % 100)
const sampleSize = ref(30)
const sampleShown = computed(() =>
  playing.value ? Math.round(10 + 40 * pingPong(t.value)) : sampleSize.value
)
const sampledIndices = computed(() => new Set(sampleOrder.slice(0, sampleShown.value)))
const popCounts = computed(() => {
  const map: Record<Cat, number> = { 运动: 0, 阅读: 0, 科技: 0, 艺术: 0 }
  population.forEach((c) => (map[c] += 1))
  return map
})
const sampleCounts = computed(() => {
  const map: Record<Cat, number> = { 运动: 0, 阅读: 0, 科技: 0, 艺术: 0 }
  sampleOrder.slice(0, sampleShown.value).forEach((idx) => {
    const c = population[idx]
    map[c] += 1
  })
  return map
})
const sampleFreq = (c: Cat) => sampleCounts.value[c] / Math.max(1, sampleShown.value)
const popFreq = (c: Cat) => popCounts.value[c] / 100
const dotColor = (i: number, c: Cat) => {
  if (!sampledIndices.value.has(i)) return 'var(--j2-border)'
  return CATS.find((x) => x.name === c)?.color ?? 'var(--j2-muted)'
}

/* ---------- 直方图 ---------- */
const scores = [
  52, 55, 58, 60, 61, 63, 63, 65, 66, 67, 68, 68, 70, 71, 71, 72, 72, 73, 74, 75,
  75, 76, 76, 77, 78, 78, 79, 80, 81, 81, 82, 83, 83, 84, 85, 85, 86, 87, 88, 89,
  90, 91, 92, 93, 94, 96, 97, 98
]
const binWidth = ref(10)
const shownBin = computed(() => (playing.value ? Math.max(5, Math.round(5 + 10 * pingPong(t.value))) : binWidth.value))
const scoreMin = Math.min(...scores)
const scoreMax = Math.max(...scores)
const scoreRange = scoreMax - scoreMin
const binCount = computed(() => Math.ceil(scoreRange / shownBin.value))
const bins = computed(() => {
  const out: { start: number; end: number; count: number }[] = []
  for (let i = 0; i < binCount.value; i++) {
    const start = scoreMin + i * shownBin.value
    const end = start + shownBin.value
    const count = scores.filter((s) => (i === binCount.value - 1 ? s >= start && s <= scoreMax : s >= start && s < end)).length
    out.push({ start, end, count })
  }
  return out
})
const maxBin = computed(() => Math.max(1, ...bins.value.map((b) => b.count)))
const barW = computed(() => Math.min(70, 500 / Math.max(1, binCount.value) - 6))
const histLeft = computed(() => 80)
const histBase = 238

/* ---------- 统计图选择 ---------- */
interface ChartDatum {
  name: string
  value: number
  color: string
}
const chartData: ChartDatum[] = [
  { name: '篮球', value: 35, color: '#60a5fa' },
  { name: '足球', value: 30, color: '#fbbf24' },
  { name: '乒乓球', value: 25, color: '#34d399' },
  { name: '其他', value: 10, color: '#c084fc' }
]
const totalPct = chartData.reduce((s, d) => s + d.value, 0)
const chartType = ref<'bar' | 'pie' | 'line'>('bar')
const purpose = ref<'quantity' | 'share' | 'trend'>('quantity')
const totalStudents = ref(1500)
const focusCat = ref(0)
const growth = computed(() => (playing.value ? 0.08 + 0.92 * pingPong(t.value) : 1))
const recommended = computed(() => (purpose.value === 'quantity' ? 'bar' : purpose.value === 'share' ? 'pie' : 'line'))
const purposeLabel = computed(
  () => ({ quantity: '比较各类别的数量多少', share: '表示各部分占总体的百分比', trend: '反映数据的变化趋势' }[purpose.value])
)
const chartTypeName = computed(
  () => ({ bar: '条形统计图', pie: '扇形统计图', line: '折线统计图' }[chartType.value])
)
const estimate = computed(() => Math.round(totalStudents.value * (chartData[focusCat.value].value / totalPct)))

function piePath(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) }
  const p2 = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) }
  const large = a2 - a1 > Math.PI ? 1 : 0
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y} Z`
}
const pieSlices = computed(() => {
  let start = -Math.PI / 2
  return chartData.map((d) => {
    const angle = (d.value / totalPct) * Math.PI * 2 * growth.value
    const slice = { ...d, path: piePath(200, 150, 110, start, start + angle) }
    start += angle
    return slice
  })
})
const linePoints = computed(() => {
  const step = 460 / Math.max(1, chartData.length - 1)
  return chartData
    .map((d, i) => `${90 + i * step},${230 - (d.value / 40) * 170 * growth.value}`)
    .join(' ')
})
</script>

<template>
  <div class="player jm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">从总体中抽样、把数据分组、按目的选图：让统计图表随数据实时变化</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <div class="formula">
      <template v-if="tab === 'survey'">从 100 人的总体中随机抽取 {{ sampleShown }} 人：样本越大，样本频率越接近总体频率</template>
      <template v-else-if="tab === 'histogram'">极差 = {{ scoreMax }} − {{ scoreMin }} = {{ scoreRange }}，组距 = {{ shownBin }}，组数 = ⌈{{ scoreRange }} ÷ {{ shownBin }}⌉ = {{ binCount }}</template>
      <template v-else>调查目的：{{ purposeLabel }} → 推荐使用 {{ recommended === 'bar' ? '条形统计图' : recommended === 'pie' ? '扇形统计图' : '折线统计图' }}</template>
    </div>

    <!-- 统计调查 -->
    <template v-if="tab === 'survey'">
      <svg class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="统计调查与样本频率动态演示">
        <text x="34" y="26" font-size="12" class="lab-faint">总体 100 人（彩色为被抽中的样本）</text>
        <g v-for="i in 100" :key="'dot' + i">
          <circle
            :cx="54 + ((i - 1) % 10) * 24"
            :cy="52 + Math.floor((i - 1) / 10) * 22"
            r="7"
            :fill="dotColor(i - 1, population[i - 1])"
            stroke="var(--j2-border)"
            stroke-width="1"
          />
        </g>
        <rect x="330" y="42" width="272" height="216" rx="12" class="lab-panel" />
        <text x="350" y="70" font-size="12">样本频率 vs 总体频率</text>
        <g v-for="(c, i) in CATS" :key="c.name">
          <text x="350" :y="104 + i * 38" font-size="12" fill="var(--j2-text)">{{ c.name }}</text>
          <rect x="400" :y="92 + i * 38" width="130" height="11" rx="4" fill="var(--j2-border)" opacity="0.4" />
          <rect x="400" :y="92 + i * 38" :width="130 * sampleFreq(c.name)" height="11" rx="4" :fill="c.color" />
          <text x="540" :y="102 + i * 38" font-size="11" fill="var(--j2-muted)">{{ (sampleFreq(c.name) * 100).toFixed(0) }}%（总体 {{ (popFreq(c.name) * 100).toFixed(0) }}%）</text>
        </g>
        <text x="350" y="242" font-size="11" class="lab-faint">样本容量：{{ sampleShown }}（不带单位）</text>
      </svg>
      <div class="legend">
        <span v-for="c in CATS" :key="c.name"><i :style="{ background: c.color }"></i>{{ c.name }}</span>
      </div>
      <div class="sliders">
        <label><span>样本容量 n = {{ sampleShown }}</span><input v-model.number="sampleSize" type="range" min="10" max="50" step="1" /></label>
      </div>
      <div class="readout">
        <span>样本容量 {{ sampleShown }}</span>
        <span>运动频率 {{ (sampleFreq('运动') * 100).toFixed(0) }}%</span>
        <span>阅读频率 {{ (sampleFreq('阅读') * 100).toFixed(0) }}%</span>
        <span>科技频率 {{ (sampleFreq('科技') * 100).toFixed(0) }}%</span>
      </div>
      <p class="note">全面调查调查全部对象，结果准确但工作量大；抽样调查只调查一部分对象，样本应随机、广泛、有代表性；样本容量是样本中个体的数目，不带单位。</p>
    </template>

    <!-- 直方图 -->
    <template v-else-if="tab === 'histogram'">
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="频数分布直方图动态演示">
        <line :x1="60" :y1="histBase" x2="600" :y2="histBase" class="lab-axis" />
        <line :x1="60" :y1="histBase" x2="60" y2="30" class="lab-axis" />
        <line v-for="k in 5" :key="'gy' + k" :x1="60" :y1="histBase - k * 36" x2="600" :y2="histBase - k * 36" class="lab-grid" />
        <g v-for="(b, i) in bins" :key="i">
          <rect
            :x="histLeft + i * ((500 - 20) / Math.max(1, binCount)) + 2"
            :y="histBase - (b.count / maxBin) * 180 * growth"
            :width="Math.max(4, (500 - 20) / Math.max(1, binCount) - 4)"
            :height="(b.count / maxBin) * 180 * growth"
            class="lab-area"
            stroke="var(--j2-blue)"
            stroke-width="2"
          />
          <text :x="histLeft + i * ((500 - 20) / Math.max(1, binCount)) + Math.max(4, (500 - 20) / Math.max(1, binCount) - 4) / 2" :y="histBase - (b.count / maxBin) * 180 * growth - 6" text-anchor="middle" font-size="11" fill="var(--j2-blue)">{{ b.count }}</text>
          <text :x="histLeft + i * ((500 - 20) / Math.max(1, binCount)) + Math.max(4, (500 - 20) / Math.max(1, binCount) - 4) / 2" :y="histBase + 18" text-anchor="middle" font-size="10" class="lab-faint">{{ b.start }}</text>
        </g>
        <text x="80" y="48" font-size="12" class="lab-faint">纵轴：频数；横轴：成绩分组（每组 {{ shownBin }} 分）</text>
        <text x="510" y="48" font-size="12" class="lab-faint">数据总数 {{ scores.length }}</text>
      </svg>
      <div class="sliders">
        <label><span>组距 = {{ shownBin }} 分</span><input v-model.number="binWidth" type="range" min="5" max="15" step="1" /></label>
      </div>
      <div class="readout">
        <span>极差 = {{ scoreRange }}</span>
        <span>组数 = {{ binCount }}</span>
        <span>组距 = {{ shownBin }}</span>
        <span>各组频数之和 = {{ bins.reduce((s, b) => s + b.count, 0) }}</span>
      </div>
      <p class="note">画频数分布直方图：先求极差，再定组距与组数（组数 = 极差 ÷ 组距，向上取整），列频数分布表，最后画直方图；各组频数之和等于数据总数。</p>
    </template>

    <!-- 统计图选择 -->
    <template v-else>
      <div class="picks">
        <button type="button" :class="{ on: purpose === 'quantity' }" @click="purpose = 'quantity'; chartType = 'bar'">比较数量 → 条形图</button>
        <button type="button" :class="{ on: purpose === 'share' }" @click="purpose = 'share'; chartType = 'pie'">看占比 → 扇形图</button>
        <button type="button" :class="{ on: purpose === 'trend' }" @click="purpose = 'trend'; chartType = 'line'">看趋势 → 折线图</button>
      </div>
      <div class="formula">当前图表：{{ chartTypeName }}（推荐：{{ recommended === 'bar' ? '条形统计图' : recommended === 'pie' ? '扇形统计图' : '折线统计图' }}）</div>
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="统计图选择动态演示">
        <template v-if="chartType === 'bar'">
          <line x1="70" y1="250" x2="590" y2="250" class="lab-axis" />
          <line x1="70" y1="250" x2="70" y2="36" class="lab-axis" />
          <g v-for="(d, i) in chartData" :key="d.name">
            <rect :x="120 + i * 115" :y="250 - (d.value / 40) * 190 * growth" width="58" :height="(d.value / 40) * 190 * growth" rx="6" :fill="d.color" fill-opacity="0.35" :stroke="d.color" stroke-width="2" />
            <text :x="149 + i * 115" :y="250 - (d.value / 40) * 190 * growth - 8" text-anchor="middle" font-size="12" :fill="d.color">{{ d.value }}%</text>
            <text :x="149 + i * 115" y="272" text-anchor="middle" font-size="12">{{ d.name }}</text>
          </g>
        </template>
        <template v-else-if="chartType === 'pie'">
          <g v-for="s in pieSlices" :key="s.name">
            <path :d="s.path" :fill="s.color" fill-opacity="0.4" :stroke="s.color" stroke-width="2" />
          </g>
          <circle cx="200" cy="150" r="44" fill="var(--j2-bg)" stroke="var(--j2-border)" />
          <text x="200" y="146" text-anchor="middle" font-size="12">总占比</text>
          <text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--j2-amber)">100%</text>
          <g v-for="(d, i) in chartData" :key="d.name">
            <rect x="380" :y="72 + i * 34" width="12" height="12" rx="3" :fill="d.color" />
            <text x="400" :y="83 + i * 34" font-size="12">{{ d.name }}：{{ d.value }}%（圆心角 {{ d.value * 3.6 }}°）</text>
          </g>
        </template>
        <template v-else>
          <line x1="70" y1="240" x2="590" y2="240" class="lab-axis" />
          <line x1="70" y1="240" x2="70" y2="36" class="lab-axis" />
          <polyline :points="linePoints" class="lab-amber" stroke-width="3" />
          <g v-for="(d, i) in chartData" :key="d.name">
            <circle :cx="90 + i * (460 / Math.max(1, chartData.length - 1))" :cy="230 - (d.value / 40) * 170 * growth" r="6" :fill="d.color" />
            <text :x="90 + i * (460 / Math.max(1, chartData.length - 1))" :y="230 - (d.value / 40) * 170 * growth - 12" text-anchor="middle" font-size="12" :fill="d.color">{{ d.value }}%</text>
            <text :x="90 + i * (460 / Math.max(1, chartData.length - 1))" y="262" text-anchor="middle" font-size="12">{{ d.name }}</text>
          </g>
        </template>
      </svg>
      <div class="picks">
        <button v-for="(d, i) in chartData" :key="d.name" type="button" :class="{ on: focusCat === i }" @click="focusCat = i">{{ d.name }}</button>
      </div>
      <div class="sliders">
        <label><span>全校总人数 = {{ totalStudents }}</span><input v-model.number="totalStudents" type="range" min="500" max="2500" step="100" /></label>
      </div>
      <div class="readout">
        <span>喜爱{{ chartData[focusCat].name }}占 {{ chartData[focusCat].value }}%</span>
        <span>估计全校约有 {{ estimate }} 人</span>
        <span>扇形圆心角 = 360° × {{ chartData[focusCat].value }}% = {{ chartData[focusCat].value * 3.6 }}°</span>
      </div>
      <p class="note">条形统计图便于比较数量多少；扇形统计图表示各部分占总体的百分比；折线统计图便于看出变化趋势。用样本估计总体时，用“样本比例 × 总体数量”。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
