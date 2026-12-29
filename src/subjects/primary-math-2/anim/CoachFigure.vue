<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { resolveCoachVisual } from './coachVisuals'
import { pingPong } from './useLabLoop'

const props = defineProps<{
  lessonId: string
  tabIndex: number
  step: number
  progress: number
  playing: boolean
}>()

const visual = computed(() => resolveCoachVisual(props.lessonId, props.tabIndex))
const param = ref(0)
watch(
  () => [props.lessonId, props.tabIndex] as const,
  () => {
    param.value = visual.value.param
  },
  { immediate: true }
)

const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const pulse = computed(() => 5 + (props.playing ? 2 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 0))
const moving = computed(() => (props.playing ? pingPong(props.progress) : 0.65))
const activeStep = computed(() => props.step % 4)

const sliderCfg = computed<{ min: number; max: number; step: number; label: string } | null>(() => {
  const v = visual.value
  if (v.kind === 'number') return { min: -10, max: 10, step: 1, label: '数值' }
  if (v.kind === 'percent') return { min: 0, max: 120, step: 1, label: '百分比' }
  if (v.kind === 'solid') return { min: 1, max: 5, step: 1, label: '半径 / 尺寸' }
  if (v.kind === 'pigeon') return { min: 3, max: 12, step: 1, label: '物品数' }
  if (v.kind === 'ratio') {
    if (v.mode === 'proportion' || v.mode === 'property') return { min: 1, max: 8, step: 1, label: '参数 a' }
    if (v.mode === 'solve') return { min: 1, max: 12, step: 1, label: '未知数 x' }
    if (v.mode === 'direct') return { min: 1, max: 5, step: 1, label: '比值 k' }
    if (v.mode === 'inverse') return { min: 4, max: 36, step: 2, label: '乘积 k' }
    if (v.mode === 'scale') return { min: 100, max: 3000, step: 100, label: '实际距离（米）' }
    if (v.mode === 'zoom') return { min: 0.5, max: 4, step: 0.5, label: '放大倍数' }
    if (v.mode === 'gear') return { min: 30, max: 52, step: 2, label: '前齿轮齿数' }
    return null
  }
  if (v.kind === 'thinking') {
    if (v.mode === 'pattern') return { min: 1, max: 8, step: 1, label: '第 n 项' }
    if (v.mode === 'cubes') return { min: 1, max: 4, step: 1, label: '叠放位置' }
    if (v.mode === 'cycle') return { min: 0, max: 12, step: 0.5, label: '时间（分钟）' }
    return null
  }
  return null
})

/* ---------- number ---------- */
const numVal = computed(() => (props.playing ? Math.round(-10 + 20 * pingPong(props.progress)) : clamp(param.value, -10, 10)))
const signed = computed(() => {
  const v = Math.round(numVal.value)
  return v > 0 ? `+${v}` : String(v).replace('-', '−')
})
const thermY = (v: number) => 40 + ((10 - v) / 20) * 180

/* ---------- percent ---------- */
const pct = computed(() => clamp(param.value, 0, 120))
const growth = computed(() => (props.playing ? 0.15 + 0.85 * pingPong(props.progress) : 1))

/* ---------- solid ---------- */
const solR = computed(() => clamp(param.value, 1, 5))
const solK = computed(() => (props.playing ? pingPong(props.progress) : 0.65))
const cylW = computed(() => 44 + solR.value * 16)
const netCircleTop = computed(() => 62 - 28 * solK.value)
const netCircleBottom = computed(() => 192 + 28 * solK.value)

/* ---------- ratio ---------- */
const ratioA = computed(() => clamp(Math.round(param.value), 1, 8))
const ratioB = 4
const ratioC = computed(() => ratioA.value * 2)
const ratioD = 8
const solveX = computed(() => clamp(Math.round(param.value), 1, 12))
const directK = computed(() => clamp(Math.round(param.value), 1, 5))
const inverseK = computed(() => clamp(Math.round(param.value), 4, 36))
const scaleActual = computed(() => clamp(param.value, 100, 3000))
const scaleCm = computed(() => (scaleActual.value * 100) / 50000)
const zoomF = computed(() => clamp(param.value, 0.5, 4))
const gearFront = computed(() => clamp(Math.round(param.value), 30, 52))
const gearRatio = computed(() => gearFront.value / 16)
const gearAngle = computed(() => (props.playing ? props.progress * 360 * 2 : 30))

/* ---------- pigeon ---------- */
const pigeonN = computed(() => clamp(Math.round(param.value), 3, 12))
const pigeonGroups = computed(() => {
  const n = pigeonN.value
  const q = Math.floor(n / 3)
  const r = n % 3
  return [0, 1, 2].map((i) => q + (i < r ? 1 : 0))
})
const pigeonLeast = computed(() => Math.floor(pigeonN.value / 3) + (pigeonN.value % 3 > 0 ? 1 : 0))

/* ---------- chart ---------- */
const chartData = [
  { name: '步行', value: 30, color: '#60a5fa' },
  { name: '骑车', value: 25, color: '#fbbf24' },
  { name: '公交', value: 30, color: '#34d399' },
  { name: '私家车', value: 15, color: '#c084fc' }
]
function piePath(cx0: number, cy0: number, r: number, a1: number, a2: number) {
  const p1 = { x: cx0 + r * Math.cos(a1), y: cy0 + r * Math.sin(a1) }
  const p2 = { x: cx0 + r * Math.cos(a2), y: cy0 + r * Math.sin(a2) }
  return `M ${cx0} ${cy0} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${p2.x} ${p2.y} Z`
}
const pieSlices = computed(() => {
  let start = -Math.PI / 2
  return chartData.map((d) => {
    const a = (d.value / 100) * Math.PI * 2 * growth.value
    const slice = { ...d, path: piePath(180, 118, 82, start, start + a) }
    start += a
    return slice
  })
})
const statData = [80, 90, 85, 95, 90]
const statMean = statData.reduce((s, n) => s + n, 0) / statData.length
const statMedian = 90

/* ---------- thinking ---------- */
const patternN = computed(() => clamp(Math.round(param.value), 1, 8))
const patternCells = computed(() => Array.from({ length: patternN.value * patternN.value }, (_, i) => i))
const spaceTop = computed(() => clamp(Math.round(param.value), 1, 4))
const cycleMin = computed(() => (props.playing ? Math.round(pingPong(props.progress) * 12 * 10) / 10 : clamp(param.value, 0, 12)))
const cycleHeight = computed(() => {
  const m = cycleMin.value
  if (m <= 3) return 2 + (m / 3) * 10
  if (m <= 6) return 12 + ((m - 3) / 3) * 10
  if (m <= 9) return 22 - ((m - 6) / 3) * 10
  return 12 - ((m - 9) / 3) * 10
})
const cycleAngle = computed(() => (cycleMin.value / 12) * Math.PI * 2 - Math.PI / 2)
const leverTilt = computed(() => (props.playing ? 4 * Math.sin(props.progress * Math.PI * 2) : 0))
</script>

<template>
  <div class="coach-figure">
    <div class="cf-head">
      <b>例 {{ props.tabIndex + 1 }} · 动态示意 · {{ visual.caption }}</b>
      <span>随分步播放同步变化{{ sliderCfg ? '，可拖动滑块探索' : '' }}</span>
    </div>

    <!-- 负数与数轴 -->
    <svg v-if="visual.kind === 'number'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'thermometer'">
        <text x="40" y="28" font-size="12" fill="var(--cf-blue)">{{ visual.caption }}：以 0 为基准，高于记正、低于记负</text>
        <rect x="140" y="42" width="30" height="184" rx="15" class="cf-panel" stroke="var(--cf-border)" stroke-width="2" />
        <circle cx="155" cy="232" r="20" class="cf-panel" stroke="var(--cf-border)" stroke-width="2" />
        <line :x1="155" :y1="thermY(Math.round(numVal))" x2="155" y2="232" :stroke="numVal >= 0 ? '#f87171' : '#60a5fa'" stroke-width="12" stroke-linecap="round" />
        <circle cx="155" cy="232" r="12" :fill="numVal >= 0 ? '#f87171' : '#60a5fa'" />
        <g v-for="v in [10, 5, 0, -5, -10]" :key="v">
          <line x1="172" :y1="thermY(v)" x2="190" :y2="thermY(v)" class="cf-axis" />
          <text x="198" :y="thermY(v) + 4" font-size="11" class="cf-muted">{{ v }}</text>
        </g>
        <text x="300" y="110" font-size="28" :fill="numVal > 0 ? 'var(--cf-red)' : numVal < 0 ? 'var(--cf-blue)' : 'var(--cf-amber)'">{{ signed }} ℃</text>
        <text x="300" y="150" font-size="13">{{ numVal > 0 ? '零上温度，记作正数' : numVal < 0 ? '零下温度，记作负数' : '0℃ 既不是零上也不是零下' }}</text>
        <text x="300" y="188" font-size="12" class="cf-muted">0 是正数和负数的分界；相反意义的量先找基准</text>
      </template>
      <template v-else>
        <text x="40" y="28" font-size="12" fill="var(--cf-blue)">{{ visual.caption }}：数轴上右边的数总比左边的大</text>
        <line x1="36" y1="126" x2="604" y2="126" class="cf-axis" />
        <polygon points="604,126 590,120 590,132" fill="var(--cf-muted)" />
        <g v-for="v in 21" :key="'nt' + v">
          <line :x1="60 + (v - 1) * 26" :y1="v === 11 ? 114 : 120" :x2="60 + (v - 1) * 26" :y2="v === 11 ? 138 : 132" :stroke="v === 11 ? '#fbbf24' : 'var(--cf-muted)'" />
          <text :x="60 + (v - 1) * 26" y="156" text-anchor="middle" font-size="10" class="cf-muted">{{ v - 11 }}</text>
        </g>
        <line :x1="60 + (clamp(Math.round(numVal), -10, 10) + 10) * 26" y1="88" :x2="60 + (clamp(Math.round(numVal), -10, 10) + 10) * 26" y2="164" class="cf-green" stroke-dasharray="4 4" />
        <circle :cx="60 + (clamp(Math.round(numVal), -10, 10) + 10) * 26" cy="126" :r="pulse + 1" class="cf-dot-amber" />
        <text :x="60 + (clamp(Math.round(numVal), -10, 10) + 10) * 26" y="80" text-anchor="middle" font-size="12" fill="var(--cf-amber)">{{ Math.round(numVal) }}</text>
        <text x="40" y="200" font-size="12" class="cf-muted">到原点距离 = |{{ Math.round(numVal) }}| = {{ Math.abs(Math.round(numVal)) }}；两个负数比较，绝对值大的反而小</text>
      </template>
    </svg>

    <!-- 百分数 -->
    <svg v-else-if="visual.kind === 'percent'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <text x="40" y="30" font-size="12" fill="var(--cf-blue)">{{ visual.caption }}：把原来的量看作单位“1”（100%）</text>
      <text x="40" y="78" font-size="12" class="cf-muted">原量（100%）</text>
      <rect x="170" y="60" width="420" height="34" rx="9" class="cf-panel" stroke="var(--cf-border)" stroke-width="1.5" />
      <rect x="170" y="60" width="420" height="34" rx="9" class="cf-area" />
      <text x="380" y="83" text-anchor="middle" font-size="13" fill="var(--cf-blue)">单位“1”</text>
      <text x="40" y="142" font-size="12" class="cf-muted">{{ fmt(pct) }}%</text>
      <rect x="170" y="124" width="420" height="36" rx="9" class="cf-panel" stroke="var(--cf-border)" stroke-width="1.5" />
      <rect x="170" y="124" :width="Math.min(420, 420 * (pct / 100) * growth)" height="36" rx="9" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
      <text :x="180 + Math.min(420, 420 * (pct / 100) * growth)" y="148" font-size="13" fill="var(--cf-amber)">{{ fmt(pct) }}%</text>
      <text x="40" y="200" font-size="13" fill="var(--cf-green)">
        {{ pct <= 100 ? `部分量 = 单位“1” × ${fmt(pct)}%，还剩下 ${fmt(100 - pct)}%` : `比单位“1”多 ${fmt(pct - 100)}%，用 (1 + ${fmt(pct - 100)}%) 计算` }}
      </text>
      <text x="40" y="230" font-size="12" class="cf-muted">折扣、成数、税率、利率都是百分数应用：先找单位“1”，再看求单位“1”的百分之几还是已知部分求整体</text>
    </svg>

    <!-- 圆柱与圆锥 -->
    <svg v-else-if="visual.kind === 'solid'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'cylinder' || visual.mode === 'cylinder-volume'">
        <ellipse cx="220" cy="70" :rx="cylW" ry="24" class="cf-panel" stroke="var(--cf-amber)" stroke-width="2.5" />
        <path :d="`M ${220 - cylW} 70 V 190 A ${cylW} 24 0 0 0 ${220 + cylW} 190 V 70`" class="cf-area" stroke="var(--cf-blue)" stroke-width="2.5" />
        <ellipse cx="220" cy="70" :rx="cylW" ry="24" fill="var(--cf-panel)" stroke="var(--cf-amber)" stroke-width="2.5" />
        <rect v-if="visual.mode === 'cylinder-volume'" :x="220 - cylW" :y="190 - 120 * solK" :width="cylW * 2" :height="120 * solK" class="cf-area-amber" opacity="0.55" />
        <line x1="220" y1="70" x2="220" y2="190" class="cf-amber" stroke-dasharray="5 4" />
        <text x="230" y="132" font-size="12" fill="var(--cf-amber)">h</text>
        <text x="300" y="116" font-size="13" fill="var(--cf-blue)">{{ visual.mode === 'cylinder-volume' ? 'V = πr²h' : '圆柱：两个底面 + 一个侧面' }}</text>
        <text x="300" y="148" font-size="12">底面半径 r = {{ fmt(solR) }}，高 h 与底面垂直</text>
        <circle :cx="220" :cy="190" :r="pulse" class="cf-dot-amber" opacity="0.6" />
      </template>
      <template v-else-if="visual.mode === 'cylinder-surface'">
        <rect :x="220 - cylW" :y="88" :width="cylW * 2" height="96" rx="4" class="cf-area" stroke="var(--cf-blue)" stroke-width="2.5" />
        <ellipse cx="220" :cy="netCircleTop" :rx="cylW * 0.55" ry="17" class="cf-panel" stroke="var(--cf-amber)" stroke-width="2.5" />
        <ellipse cx="220" :cy="netCircleBottom" :rx="cylW * 0.55" ry="17" class="cf-panel" stroke="var(--cf-amber)" stroke-width="2.5" />
        <text x="320" y="94" font-size="13" fill="var(--cf-blue)">圆柱表面积 = 侧面积 + 2 个底面积</text>
        <text x="320" y="126" font-size="12">S侧 = 2πrh，S底 = πr²</text>
        <text x="320" y="158" font-size="12" fill="var(--cf-amber)">S表 = 2πrh + 2πr²</text>
        <text x="40" y="232" font-size="12" class="cf-muted">侧面沿高展开是长方形：长 = 底面周长 2πr，宽 = 高 h；无盖只加一个底面，通风管只算侧面积。</text>
      </template>
      <template v-else-if="visual.mode === 'cone'">
        <path :d="`M 220 56 L ${220 + cylW} 184 A ${cylW} 26 0 0 1 ${220 - cylW} 184 Z`" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2.5" />
        <ellipse cx="220" cy="184" :rx="cylW" ry="26" class="cf-panel" stroke="var(--cf-blue)" stroke-width="2.5" />
        <line x1="220" y1="56" x2="220" y2="184" class="cf-amber" stroke-dasharray="5 4" />
        <text x="300" y="108" font-size="13" fill="var(--cf-amber)">圆锥：一个底面 + 一个侧面</text>
        <text x="300" y="140" font-size="12">底面是圆，侧面展开是扇形</text>
        <text x="300" y="172" font-size="12" class="cf-muted">从顶点到底面圆心的距离是高 h</text>
        <circle :cx="220" :cy="184" :r="pulse" class="cf-dot-blue" opacity="0.6" />
      </template>
      <template v-else>
        <ellipse cx="380" cy="70" rx="56" ry="18" class="cf-panel" stroke="var(--cf-amber)" stroke-width="2" />
        <path d="M 324 70 V 190 A 56 18 0 0 0 436 190 V 70" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="324" :y="190 - 120 * solK" width="112" :height="120 * solK" class="cf-area-amber" opacity="0.55" />
        <path :d="`M 150 70 L ${150 + 48} 176 A 48 18 0 0 1 ${150 - 48} 176 Z`" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <ellipse cx="150" cy="176" rx="48" ry="18" class="cf-panel" stroke="var(--cf-blue)" stroke-width="2" />
        <text x="500" y="86" font-size="13" fill="var(--cf-amber)">等底等高</text>
        <text x="500" y="118" font-size="12">V锥 = 1/3 V柱</text>
        <text x="500" y="150" font-size="12" fill="var(--cf-blue)">V锥 = 1/3 πr²h</text>
        <text x="40" y="236" font-size="12" class="cf-muted">倒水实验：圆锥装满水倒入等底等高的圆柱，正好 3 次装满，所以圆锥体积是圆柱的 1/3。</text>
      </template>
    </svg>

    <!-- 比例与图形运动 -->
    <svg v-else-if="visual.kind === 'ratio'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'proportion' || visual.mode === 'property'">
        <text x="320" y="56" text-anchor="middle" font-size="25" fill="var(--cf-blue)">{{ ratioA }} : {{ ratioB }} = {{ ratioC }} : {{ ratioD }}</text>
        <text x="320" y="102" text-anchor="middle" font-size="15" fill="var(--cf-amber)">外项积 {{ ratioA }} × {{ ratioD }} = {{ ratioA * ratioD }}，内项积 {{ ratioB }} × {{ ratioC }} = {{ ratioB * ratioC }}</text>
        <line x1="220" y1="40" x2="420" y2="70" class="cf-green" stroke-dasharray="4 4" />
        <line x1="420" y1="40" x2="220" y2="70" class="cf-green" stroke-dasharray="4 4" />
        <text x="320" y="150" text-anchor="middle" font-size="14" fill="var(--cf-green)">
          外项积 = 内项积，所以 {{ visual.mode === 'proportion' ? '能组成比例' : '比例的基本性质成立' }}
        </text>
        <text x="320" y="188" text-anchor="middle" font-size="12" class="cf-muted">判断两个比能否组成比例，可以看比值是否相等，也可以看外项积是否等于内项积</text>
        <circle :cx="320" :cy="218" :r="pulse" class="cf-dot-amber" opacity="0.7" />
      </template>
      <template v-else-if="visual.mode === 'solve'">
        <text x="320" y="52" text-anchor="middle" font-size="24" fill="var(--cf-blue)">2 : 5 = x : 15</text>
        <text x="320" y="98" text-anchor="middle" font-size="15" fill="var(--cf-amber)">交叉相乘：5x = 2 × 15 = 30</text>
        <text x="320" y="140" text-anchor="middle" font-size="16" :fill="solveX === 6 ? 'var(--cf-green)' : 'var(--cf-red)'">
          x = {{ solveX }} {{ solveX === 6 ? '✓ 5 × 6 = 30' : '（继续调整到 6）' }}
        </text>
        <text x="320" y="184" text-anchor="middle" font-size="12" class="cf-muted">解比例依据比例的基本性质：外项积 = 内项积，转化为方程求解后要检验</text>
        <circle :cx="320" :cy="214" :r="pulse" :class="solveX === 6 ? 'cf-dot-green' : 'cf-dot-amber'" opacity="0.7" />
      </template>
      <template v-else-if="visual.mode === 'direct'">
        <line x1="70" y1="210" x2="580" y2="210" class="cf-axis" />
        <line x1="70" y1="210" x2="70" y2="34" class="cf-axis" />
        <line x1="70" y1="210" x2="560" :y2="210 - directK * 26" class="cf-blue" stroke-width="3" />
        <line x1="70" y1="210" x2="70" y2="60" class="cf-axis" />
        <line :x1="70" y1="210" :x2="70 + 460 * moving" :y2="210 - directK * 26 * (460 * moving) / 490" class="cf-amber" stroke-dasharray="4 4" />
        <circle :cx="70 + 420 * moving" :cy="210 - (directK * 26 * (420 * moving)) / 490" :r="pulse + 1" class="cf-dot-amber" />
        <text x="360" y="58" font-size="13" fill="var(--cf-blue)">y = {{ directK }}x</text>
        <text x="360" y="90" font-size="12" fill="var(--cf-amber)">y ÷ x = {{ directK }}（一定）</text>
        <text x="360" y="122" font-size="12" class="cf-muted">图像是一条经过原点的直线</text>
        <text x="40" y="240" font-size="12" class="cf-muted">正比例：两个量的比值一定，一个量扩大几倍，另一个量也扩大几倍</text>
      </template>
      <template v-else-if="visual.mode === 'inverse'">
        <line x1="70" y1="210" x2="580" y2="210" class="cf-axis" />
        <line x1="70" y1="210" x2="70" y2="34" class="cf-axis" />
        <polyline :points="Array.from({ length: 30 }, (_, i) => `${70 + (i + 1) * 16},${210 - Math.min(170, ((inverseK / (i * 0.35 + 1)) / inverseK) * 170)}`).join(' ')" class="cf-amber" stroke-width="3" />
        <circle :cx="70 + 30 + 260 * moving" :cy="210 - Math.min(170, 170 / (1 + 2 * moving))" :r="pulse + 1" class="cf-dot-amber" />
        <text x="370" y="58" font-size="13" fill="var(--cf-amber)">x × y = {{ inverseK }}（一定）</text>
        <text x="370" y="90" font-size="12" class="cf-muted">图像是一条曲线（双曲线的一支）</text>
        <text x="370" y="122" font-size="12" class="cf-muted">x 增大时 y 减小</text>
        <text x="40" y="240" font-size="12" class="cf-muted">反比例：两个量的乘积一定，一个量扩大几倍，另一个量反而缩小到原来的几分之一</text>
      </template>
      <template v-else-if="visual.mode === 'scale'">
        <text x="40" y="34" font-size="12" fill="var(--cf-blue)">比例尺 1 : 50000</text>
        <text x="40" y="84" font-size="15" fill="var(--cf-amber)">实际距离 {{ scaleActual }} 米 = {{ scaleActual * 100 }} 厘米</text>
        <text x="40" y="126" font-size="15">图上距离 = {{ scaleActual * 100 }} × 1/50000 = {{ scaleCm.toFixed(2) }} 厘米</text>
        <line x1="70" y1="176" x2="570" y2="176" class="cf-axis" stroke-width="2" />
        <line x1="70" y1="164" x2="70" y2="188" class="cf-amber" stroke-width="2.5" />
        <line :x1="70 + Math.min(480, scaleActual / 6)" y1="164" :x2="70 + Math.min(480, scaleActual / 6)" y2="188" class="cf-amber" stroke-width="2.5" />
        <rect x="70" y="164" :width="Math.min(480, scaleActual / 6)" height="24" class="cf-area-amber" opacity="0.4" />
        <text :x="70 + Math.min(480, scaleActual / 6)" y="204" text-anchor="middle" font-size="12" fill="var(--cf-amber)">{{ scaleActual }} 米</text>
        <text x="40" y="236" font-size="12" class="cf-muted">比例尺 = 图上距离 : 实际距离；先统一单位，再计算</text>
      </template>
      <template v-else-if="visual.mode === 'zoom'">
        <rect x="80" y="140" width="90" height="56" class="cf-area" stroke="var(--cf-blue)" stroke-width="2.5" />
        <text x="125" y="216" text-anchor="middle" font-size="12" fill="var(--cf-blue)">原图</text>
        <rect x="360" y="120" :width="90 * zoomF" :height="56 * zoomF" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2.5" />
        <text :x="360 + (90 * zoomF) / 2" :y="132 + 56 * zoomF" text-anchor="middle" font-size="12" fill="var(--cf-amber)">放大后</text>
        <text x="80" y="44" font-size="14" fill="var(--cf-blue)">按 {{ zoomF }} : 1 放大</text>
        <text x="80" y="78" font-size="13">各边变为原来的 {{ zoomF }} 倍，形状不变</text>
        <text x="80" y="108" font-size="13" fill="var(--cf-green)">面积变为原来的 {{ fmt(zoomF * zoomF) }} 倍</text>
        <circle :cx="360 + (90 * zoomF) / 2" :cy="120 + (56 * zoomF) / 2" :r="pulse" class="cf-dot-amber" opacity="0.55" />
      </template>
      <template v-else-if="visual.mode === 'gear'">
        <g :transform="`rotate(${gearAngle} 190 130)`">
          <circle cx="190" cy="130" r="84" class="cf-panel" stroke="var(--cf-blue)" stroke-width="3" />
          <line v-for="i in 6" :key="'g1' + i" x1="190" y1="130" :x2="190 + 84 * Math.cos((i * Math.PI) / 3)" :y2="130 + 84 * Math.sin((i * Math.PI) / 3)" class="cf-blue" />
          <circle cx="190" cy="130" r="16" class="cf-dot-blue" />
        </g>
        <g :transform="`rotate(${-gearAngle * gearRatio} 450 130)`">
          <circle cx="450" cy="130" r="42" class="cf-panel" stroke="var(--cf-amber)" stroke-width="3" />
          <line v-for="i in 4" :key="'g2' + i" x1="450" y1="130" :x2="450 + 42 * Math.cos((i * Math.PI) / 2)" :y2="130 + 42 * Math.sin((i * Math.PI) / 2)" class="cf-amber" />
          <circle cx="450" cy="130" r="10" class="cf-dot-amber" />
        </g>
        <line x1="190" y1="46" x2="450" y2="88" class="cf-axis" stroke-dasharray="5 4" />
        <text x="190" y="32" text-anchor="middle" font-size="12" fill="var(--cf-blue)">前齿轮 {{ gearFront }} 齿</text>
        <text x="450" y="202" text-anchor="middle" font-size="12" fill="var(--cf-amber)">后齿轮 16 齿</text>
        <text x="320" y="232" text-anchor="middle" font-size="13" fill="var(--cf-green)">前齿轮转 1 圈，后轮转 {{ fmt(gearRatio, 2) }} 圈；前进路程 = 车轮周长 × {{ fmt(gearRatio, 2) }}</text>
      </template>
    </svg>

    <!-- 鸽巢问题 -->
    <svg v-else-if="visual.kind === 'pigeon'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <text x="40" y="30" font-size="12" fill="var(--cf-blue)">{{ pigeonN }} 个物品放进 3 个抽屉：尽量平均分，至少有一个抽屉不少于 ⌈{{ pigeonN }} ÷ 3⌉ = {{ pigeonLeast }} 个</text>
      <g v-for="(count, i) in pigeonGroups" :key="'ph' + i">
        <rect :x="70 + i * 174" y="56" width="150" height="136" rx="12" class="cf-panel" stroke="var(--cf-blue)" stroke-width="2" />
        <text :x="145 + i * 174" y="48" text-anchor="middle" font-size="12" fill="var(--cf-blue)">抽屉 {{ i + 1 }}</text>
        <g v-for="k in count" :key="'pp' + i + '-' + k">
          <circle :cx="104 + i * 174 + ((k - 1) % 3) * 40" :cy="94 + Math.floor((k - 1) / 3) * 34" r="9" :class="k === count && count === pigeonLeast ? 'cf-dot-amber' : 'cf-dot-blue'" />
        </g>
        <text :x="145 + i * 174" y="188" text-anchor="middle" font-size="12">{{ count }} 个</text>
      </g>
      <circle :cx="320" cy="220" :r="pulse" class="cf-dot-amber" opacity="0.6" />
      <text x="320" y="242" text-anchor="middle" font-size="12" class="cf-muted">先平均分，余下的再各放 1 个；求“至少”用最不利原则</text>
    </svg>

    <!-- 统计与概率 -->
    <svg v-else-if="visual.kind === 'chart'" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'bar'">
        <line x1="70" y1="198" x2="590" y2="198" class="cf-axis" />
        <line x1="70" y1="198" x2="70" y2="34" class="cf-axis" />
        <g v-for="(d, i) in chartData" :key="d.name">
          <rect :x="120 + i * 115" :y="198 - (d.value / 40) * 130 * growth" width="58" :height="(d.value / 40) * 130 * growth" rx="6" :fill="d.color" fill-opacity="0.35" :stroke="d.color" stroke-width="2" />
          <text :x="149 + i * 115" :y="198 - (d.value / 40) * 130 * growth - 8" text-anchor="middle" font-size="12" :fill="d.color">{{ d.value }}%</text>
          <text :x="149 + i * 115" y="220" text-anchor="middle" font-size="12">{{ d.name }}</text>
        </g>
        <text x="24" y="238" font-size="12" class="cf-muted">条形统计图：便于比较各种数量的多少；纵轴表示百分比或数量</text>
      </template>
      <template v-else-if="visual.mode === 'line'">
        <line x1="70" y1="198" x2="590" y2="198" class="cf-axis" />
        <line x1="70" y1="198" x2="70" y2="34" class="cf-axis" />
        <polyline :points="chartData.map((d, i) => `${90 + i * 160},${190 - (d.value / 40) * 140 * growth}`).join(' ')" class="cf-amber" stroke-width="3" />
        <g v-for="(d, i) in chartData" :key="'cl' + d.name">
          <circle :cx="90 + i * 160" :cy="190 - (d.value / 40) * 140 * growth" r="6" :fill="d.color" />
          <text :x="90 + i * 160" :y="182 - (d.value / 40) * 140 * growth" text-anchor="middle" font-size="12" :fill="d.color">{{ d.value }}%</text>
          <text :x="90 + i * 160" y="220" text-anchor="middle" font-size="12">{{ d.name }}</text>
        </g>
        <text x="24" y="238" font-size="12" class="cf-muted">折线统计图：便于看出数量增减变化的趋势</text>
      </template>
      <template v-else-if="visual.mode === 'pie'">
        <g v-for="s in pieSlices" :key="s.name">
          <path :d="s.path" :fill="s.color" fill-opacity="0.4" :stroke="s.color" stroke-width="2" />
        </g>
        <circle cx="180" cy="118" r="34" fill="var(--cf-bg)" stroke="var(--cf-border)" />
        <text x="180" y="123" text-anchor="middle" font-size="12" fill="var(--cf-amber)">100%</text>
        <g v-for="(d, i) in chartData" :key="'cp' + d.name">
          <rect x="340" :y="56 + i * 34" width="11" height="11" rx="3" :fill="d.color" />
          <text x="360" :y="66 + i * 34" font-size="12">{{ d.name }}：{{ d.value }}%（圆心角 {{ d.value * 3.6 }}°）</text>
        </g>
        <text x="24" y="238" font-size="12" class="cf-muted">扇形统计图：表示各部分数量与总数的关系，先用总数 × 百分比求部分量</text>
      </template>
      <template v-else>
        <line x1="70" y1="190" x2="590" y2="190" class="cf-axis" />
        <g v-for="(n, i) in statData" :key="'st' + i">
          <rect :x="120 + i * 88" :y="190 - n * 1.25" width="48" :height="n * 1.25" rx="5" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
          <text :x="144 + i * 88" :y="190 - n * 1.25 - 6" text-anchor="middle" font-size="11" fill="var(--cf-blue)">{{ n }}</text>
        </g>
        <text x="320" y="40" text-anchor="middle" font-size="13" fill="var(--cf-amber)">平均数 {{ fmt(statMean) }}，中位数 {{ statMedian }}，众数 90</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="cf-muted">加入一个很小的极端值 10 后，平均数变小，中位数和众数不变；可能性看数量多少</text>
      </template>
    </svg>

    <!-- 数学思考与综合实践 -->
    <svg v-else viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <template v-if="visual.mode === 'pattern'">
        <g v-for="i in patternCells" :key="'pt' + i">
          <rect :x="60 + (i % patternN) * 28" :y="46 + Math.floor(i / patternN) * 24" width="22" height="20" rx="3" class="cf-panel" :stroke="i < (patternN - 1) * (patternN - 1) ? 'var(--cf-blue)' : 'var(--cf-amber)'" stroke-width="1.8" />
        </g>
        <text x="420" y="86" font-size="14" fill="var(--cf-amber)">n = {{ patternN }}</text>
        <text x="420" y="120" font-size="14">1 + 3 + 5 + … = n² = {{ patternN * patternN }}</text>
        <text x="420" y="154" font-size="12" class="cf-muted">第 n 个奇数是 2n − 1</text>
        <text x="40" y="236" font-size="12" class="cf-muted">从简单情况入手，多写几个例子找变化规律，再用含字母的式子表示并检验</text>
      </template>
      <template v-else-if="visual.mode === 'cubes'">
        <g v-for="i in 4" :key="'cu' + i">
          <rect :x="80 + (i - 1) * 76" y="128" width="62" height="62" rx="6" class="cf-panel" stroke="var(--cf-blue)" stroke-width="2" />
          <text :x="111 + (i - 1) * 76" y="164" text-anchor="middle" font-size="11" class="cf-muted">{{ i }}</text>
          <rect v-if="i === spaceTop" :x="86 + (i - 1) * 76" y="66" width="50" height="50" rx="6" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        </g>
        <text x="420" y="92" font-size="13" fill="var(--cf-amber)">叠放在第 {{ spaceTop }} 个上面</text>
        <text x="420" y="124" font-size="12" class="cf-muted">从上面看仍是 4 个正方形排成一行</text>
        <text x="420" y="156" font-size="12" class="cf-muted">共有 4 种摆法，形状不变</text>
        <text x="40" y="232" font-size="12" class="cf-muted">从上面看到的形状由每一列最下面的小正方体位置决定</text>
      </template>
      <template v-else-if="visual.mode === 'cycle'">
        <circle cx="190" cy="128" r="82" fill="none" stroke="var(--cf-blue)" stroke-width="3" />
        <line x1="190" y1="128" x2="190" y2="46" class="cf-axis" />
        <line x1="190" y1="128" :x2="190 + 82 * Math.cos(cycleAngle)" :y2="128 + 82 * Math.sin(cycleAngle)" class="cf-amber" stroke-width="2.5" />
        <circle :cx="190 + 82 * Math.cos(cycleAngle)" :cy="128 + 82 * Math.sin(cycleAngle)" :r="pulse + 1" class="cf-dot-green" />
        <text x="350" y="86" font-size="13" fill="var(--cf-amber)">第 {{ fmt(cycleMin) }} 分钟</text>
        <text x="350" y="122" font-size="13">高度 = {{ fmt(cycleHeight) }} 米</text>
        <text x="350" y="158" font-size="12" class="cf-muted">周期 12 分钟：0 分 2 米，6 分 22 米，12 分回到 2 米</text>
        <text x="40" y="238" font-size="12" class="cf-muted">周期问题：总时间 ÷ 周期，余数是几就从起点数几；余数 0 表示回到起点</text>
      </template>
      <template v-else-if="visual.mode === 'stamp'">
        <g v-for="i in 2" :key="'sa' + i">
          <rect :x="100 + (i - 1) * 68" y="70" width="56" height="50" rx="6" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
          <text :x="128 + (i - 1) * 68" y="101" text-anchor="middle" font-size="11" fill="var(--cf-amber)">1.2 元</text>
        </g>
        <g v-for="i in 2" :key="'sb' + i">
          <rect :x="100 + (i - 1) * 68" y="146" width="56" height="50" rx="6" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
          <text :x="128 + (i - 1) * 68" y="177" text-anchor="middle" font-size="11" fill="var(--cf-blue)">0.8 元</text>
        </g>
        <text x="330" y="92" font-size="14" fill="var(--cf-amber)">1.2 × 2 + 0.8 × 2 = 2.4 + 1.6 = 4.0 元</text>
        <text x="330" y="132" font-size="14" fill="var(--cf-green)">或 0.8 × 5 = 4.0 元</text>
        <text x="330" y="172" font-size="12" class="cf-muted">有序列举并检验总面值</text>
        <circle cx="540" cy="120" :r="pulse" class="cf-dot-amber" opacity="0.6" />
      </template>
      <template v-else-if="visual.mode === 'travel'">
        <g v-for="(d, i) in chartData" :key="'tv' + d.name">
          <text x="50" :y="74 + i * 42" font-size="12">{{ d.name }}</text>
          <rect x="130" :y="60 + i * 42" :width="Math.max(4, d.value * 7 * growth)" height="24" rx="7" :fill="d.color" fill-opacity="0.35" :stroke="d.color" stroke-width="2" />
          <text :x="140 + Math.max(4, d.value * 7 * growth)" :y="77 + i * 42" font-size="11" :fill="d.color">{{ d.value }}%</text>
        </g>
        <text x="50" y="234" font-size="12" fill="var(--cf-amber)">私家车占剩余部分，绿色出行占多数；建议近距离步行骑车、远距离优先公交地铁</text>
      </template>
      <template v-else-if="visual.mode === 'budget'">
        <g v-for="(item, i) in [{ n: '往返高铁', v: 2400 }, { n: '住宿 4 晚', v: 1600 }, { n: '餐饮与市内交通', v: 1250 }, { n: '景点门票', v: 600 }]" :key="item.n">
          <text x="40" :y="72 + i * 42" font-size="12">{{ item.n }}</text>
          <rect x="190" :y="56 + i * 42" :width="(item.v / 2400) * 280 * growth" height="24" rx="7" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
          <text :x="198 + (item.v / 2400) * 280 * growth" :y="74 + i * 42" font-size="11" fill="var(--cf-blue)">{{ item.v }} 元</text>
        </g>
        <text x="40" y="236" font-size="12" fill="var(--cf-green)">总费用 = 2400 + 1600 + 1250 + 600 = 5850 元，与预算 6000 元比较，还剩 150 元</text>
      </template>
      <template v-else-if="visual.mode === 'lever'">
        <line x1="320" y1="56" x2="320" y2="186" class="cf-axis" stroke-width="3" />
        <line x1="130" :y1="106 + leverTilt" x2="510" :y2="106 - leverTilt" class="cf-amber" stroke-width="4" />
        <line x1="130" :y1="106 + leverTilt" x2="130" y2="156" class="cf-axis" />
        <line x1="510" :y1="106 - leverTilt" x2="510" y2="156" class="cf-axis" />
        <rect x="80" :y="156 + leverTilt * 0.5" width="100" height="34" rx="8" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="460" :y="156 - leverTilt * 0.5" width="100" height="34" rx="8" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="130" :y="178 + leverTilt * 0.5" text-anchor="middle" font-size="12" fill="var(--cf-blue)">刻度 3 × 4 个</text>
        <text x="510" :y="178 - leverTilt * 0.5" text-anchor="middle" font-size="12" fill="var(--cf-amber)">刻度 2 × 6 个</text>
        <text x="320" y="42" text-anchor="middle" font-size="14" fill="var(--cf-green)">平衡：3 × 4 = 2 × 6 = 12</text>
        <text x="320" y="228" text-anchor="middle" font-size="12" class="cf-muted">杠杆平衡规律：左边刻度数 × 左边钩码数 = 右边刻度数 × 右边钩码数</text>
      </template>
    </svg>

    <div v-if="sliderCfg" class="cf-sliders">
      <label>
        <span>{{ sliderCfg.label }} = {{ fmt(param, sliderCfg.step < 1 ? 1 : 0) }}</span>
        <input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" />
      </label>
    </div>
    <div class="cf-readout">
      <span>步骤 {{ props.step + 1 }} / 4</span>
      <span>{{ props.playing ? '播放中：示意随进度变化' : '暂停：可拖动滑块或点击步骤' }}</span>
    </div>
  </div>
</template>
