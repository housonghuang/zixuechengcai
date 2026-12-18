<script setup lang="ts">
import { computed, ref } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'
import { fmtPi } from './graphTicks'

type Mode = 'period' | 'pi-plus' | 'negative' | 'pi-minus' | 'half-minus' | 'half-plus' | 'two-pi-minus'

interface ModeMeta {
  id: Mode
  label: string
  formulaTitle: string
  group: string
  betaLabel: string
  relation: string
  transformText: string
  transform: (x: number, y: number) => [number, number]
  betaAngle: (deg: number) => number
  formulas: [string, string, string]
  steps: [string, string, string, string]
}

const MODES: ModeMeta[] = [
  {
    id: 'period',
    label: 'α+2kπ',
    formulaTitle: '公式一（终边相同的角）',
    group: '终边相同：坐标不变',
    betaLabel: 'α + 2kπ（k∈Z）',
    relation: 'β 与 α 的终边相同，与单位圆交于同一点',
    transformText: 'P′ = P：坐标不变',
    transform: (x, y) => [x, y],
    betaAngle: (d) => d,
    formulas: ['sin(α + 2kπ) = sinα', 'cos(α + 2kπ) = cosα', 'tan(α + 2kπ) = tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② α + 2kπ（k∈Z）与 α 的终边相同，与单位圆的交点仍是同一个点。',
      '③ 因此 P′ = P，坐标仍为 (x, y) = (cosα, sinα)。',
      '④ 由定义：sin(α+2kπ) = y = sinα，cos(α+2kπ) = x = cosα，tan(α+2kπ) = y/x = tanα。'
    ]
  },
  {
    id: 'pi-plus',
    label: 'π+α',
    formulaTitle: '公式二（关于原点中心对称）',
    group: '中心对称：横、纵坐标都变号',
    betaLabel: 'π + α',
    relation: 'β 的终边与 α 的终边关于原点 O 中心对称',
    transformText: '(x, y) → (−x, −y)；O 是 PP′ 的中点',
    transform: (x, y) => [-x, -y],
    betaAngle: (d) => 180 + d,
    formulas: ['sin(π + α) = −sinα', 'cos(π + α) = −cosα', 'tan(π + α) = tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② π + α 的终边与 α 的终边关于原点 O 中心对称，P 关于原点的对称点是 P′。',
      '③ 中心对称横、纵坐标都变号：P′ = (−x, −y) = (−cosα, −sinα)。',
      '④ sin(π+α) = y′ = −y = −sinα；cos(π+α) = x′ = −x = −cosα；tan(π+α) = y′/x′ = y/x = tanα。'
    ]
  },
  {
    id: 'negative',
    label: '−α',
    formulaTitle: '公式三（关于 x 轴对称）',
    group: '关于 x 轴对称：横坐标不变，纵坐标变号',
    betaLabel: '−α',
    relation: 'β 的终边与 α 的终边关于 x 轴对称',
    transformText: '(x, y) → (x, −y)；P、P′ 到 x 轴距离相等',
    transform: (x, y) => [x, -y],
    betaAngle: (d) => -d,
    formulas: ['sin(−α) = −sinα', 'cos(−α) = cosα', 'tan(−α) = −tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② −α 的终边与 α 的终边关于 x 轴对称，P 关于 x 轴的对称点是 P′。',
      '③ 关于 x 轴对称横坐标不变、纵坐标变号：P′ = (x, −y) = (cosα, −sinα)。',
      '④ sin(−α) = y′ = −y = −sinα；cos(−α) = x′ = x = cosα；tan(−α) = y′/x′ = −y/x = −tanα。'
    ]
  },
  {
    id: 'pi-minus',
    label: 'π−α',
    formulaTitle: '公式四（关于 y 轴对称）',
    group: '关于 y 轴对称：横坐标变号，纵坐标不变',
    betaLabel: 'π − α',
    relation: 'β 的终边与 α 的终边关于 y 轴对称',
    transformText: '(x, y) → (−x, y)；P、P′ 到 y 轴距离相等',
    transform: (x, y) => [-x, y],
    betaAngle: (d) => 180 - d,
    formulas: ['sin(π − α) = sinα', 'cos(π − α) = −cosα', 'tan(π − α) = −tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② π − α 的终边与 α 的终边关于 y 轴对称，P 关于 y 轴的对称点是 P′。',
      '③ 关于 y 轴对称横坐标变号、纵坐标不变：P′ = (−x, y) = (−cosα, sinα)。',
      '④ sin(π−α) = y′ = y = sinα；cos(π−α) = x′ = −x = −cosα；tan(π−α) = y′/x′ = −y/x = −tanα。'
    ]
  },
  {
    id: 'half-minus',
    label: 'π/2−α',
    formulaTitle: '公式五（关于直线 y = x 对称）',
    group: '关于 y = x 对称：横、纵坐标互换',
    betaLabel: 'π/2 − α',
    relation: 'β 的终边与 α 的终边关于直线 y = x 对称',
    transformText: '(x, y) → (y, x)；横、纵坐标互换',
    transform: (x, y) => [y, x],
    betaAngle: (d) => 90 - d,
    formulas: ['sin(π/2 − α) = cosα', 'cos(π/2 − α) = sinα', 'tan(π/2 − α) = 1/tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② π/2 − α 的终边与 α 的终边关于直线 y = x 对称，P 关于 y = x 的对称点是 P′。',
      '③ 关于 y = x 对称横、纵坐标互换：P′ = (y, x) = (sinα, cosα)。',
      '④ cos(π/2−α) = x′ = y = sinα；sin(π/2−α) = y′ = x = cosα；tan(π/2−α) = y′/x′ = x/y = 1/tanα。'
    ]
  },
  {
    id: 'half-plus',
    label: 'π/2+α',
    formulaTitle: '公式六（绕原点逆时针旋转 90°）',
    group: '旋转 90°：横、纵坐标交换并变号',
    betaLabel: 'π/2 + α',
    relation: 'β 的终边由 α 的终边绕原点 O 逆时针旋转 90° 得到',
    transformText: '(x, y) → (−y, x)；也可看作 π/2 + α = π/2 − (−α)',
    transform: (x, y) => [-y, x],
    betaAngle: (d) => 90 + d,
    formulas: ['sin(π/2 + α) = cosα', 'cos(π/2 + α) = −sinα', 'tan(π/2 + α) = −1/tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② π/2 + α 的终边由 α 的终边绕原点 O 逆时针旋转 90° 得到（也可用 π/2 − (−α) 理解）。',
      '③ 旋转 90° 后坐标变为 (−y, x)：P′ = (−sinα, cosα)。',
      '④ sin(π/2+α) = y′ = x = cosα；cos(π/2+α) = x′ = −y = −sinα；tan(π/2+α) = y′/x′ = −x/y = −1/tanα（也可由公式五、三推出）。'
    ]
  },
  {
    id: 'two-pi-minus',
    label: '2π−α',
    formulaTitle: '公式三 + 公式一（2π−α 与 −α 终边相同）',
    group: '关于 x 轴对称：横坐标不变，纵坐标变号',
    betaLabel: '2π − α',
    relation: 'β 与 −α 终边相同，与 α 的终边关于 x 轴对称',
    transformText: '(x, y) → (x, −y)；P、P′ 到 x 轴距离相等',
    transform: (x, y) => [x, -y],
    betaAngle: (d) => 360 - d,
    formulas: ['sin(2π − α) = −sinα', 'cos(2π − α) = cosα', 'tan(2π − α) = −tanα'],
    steps: [
      '① 角 α 的终边与单位圆交于 P(cosα, sinα)，记 x = cosα，y = sinα。',
      '② 2π − α 与 −α 终边相同，与 α 的终边关于 x 轴对称，P′ 是 P 关于 x 轴的对称点。',
      '③ 关于 x 轴对称横坐标不变、纵坐标变号：P′ = (x, −y) = (cosα, −sinα)。',
      '④ sin(2π−α) = y′ = −y = −sinα；cos(2π−α) = x′ = x = cosα；tan(2π−α) = y′/x′ = −y/x = −tanα。'
    ]
  }
]

const mode = ref<Mode>('period')
const meta = computed(() => MODES.find((m) => m.id === mode.value)!)
const deg = ref(35)
const deriveStep = ref(0)
const alpha = computed(() => (deg.value * Math.PI) / 180)
const cosA = computed(() => Math.cos(alpha.value))
const sinA = computed(() => Math.sin(alpha.value))
const transformed = computed(() => meta.value.transform(cosA.value, sinA.value))
const x2 = computed(() => transformed.value[0])
const y2 = computed(() => transformed.value[1])
const betaDeg = computed(() => meta.value.betaAngle(deg.value))

const CX = 260
const CY = 208
const R = 138
function pt(angleDeg: number, r: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: CX + r * Math.cos(rad), y: CY - r * Math.sin(rad) }
}
const p1 = computed(() => ({ x: CX + R * cosA.value, y: CY - R * sinA.value }))
const p2 = computed(() => ({ x: CX + R * x2.value, y: CY - R * y2.value }))
const arcAlpha = computed(() => arcPath(deg.value, 34))
const arcBeta = computed(() => (mode.value === 'period' ? '' : arcPath(betaDeg.value, 48)))
function arcPath(angleDeg: number, r: number) {
  if (Math.abs(angleDeg) < 0.01) return ''
  const p = pt(angleDeg, r)
  const large = Math.abs(angleDeg) > 180 ? 1 : 0
  const sweep = angleDeg >= 0 ? 0 : 1
  return `M ${CX + r} ${CY} A ${r} ${r} 0 ${large} ${sweep} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
}
const alphaArcLabel = computed(() => pt(deg.value / 2, 66))
const betaArcLabel = computed(() => pt(betaDeg.value / 2, 82))
const yxLine = computed(() => ({ a: pt(45, R), b: pt(225, R) }))
const rotationArc = computed(
  () => `M ${p1.value.x.toFixed(1)} ${p1.value.y.toFixed(1)} A ${R} ${R} 0 0 0 ${p2.value.x.toFixed(1)} ${p2.value.y.toFixed(1)}`
)
const rotationLabel = computed(() => pt(deg.value + 45, R + 26))
const isOverlap = computed(
  () => Math.abs(p1.value.x - p2.value.x) < 1 && Math.abs(p1.value.y - p2.value.y) < 1
)
const p1Label = computed(() => ({
  x: p1.value.x + (p1.value.x >= CX ? 12 : -12),
  y: p1.value.y - 10,
  anchor: p1.value.x >= CX ? 'start' : 'end'
}))
const p2Label = computed(() => ({
  x: p2.value.x + (p2.value.x >= CX ? 12 : -12),
  y: p2.value.y - (isOverlap.value ? -22 : 10),
  anchor: p2.value.x >= CX ? 'start' : 'end'
}))
const tanB = computed(() => (Math.abs(x2.value) < 1e-8 ? NaN : y2.value / x2.value))
function fmtSigned(v: number) {
  if (!Number.isFinite(v)) return '不存在'
  const s = v.toFixed(3)
  return v < 0 ? s.replace('-', '−') : s
}

function chooseMode(id: Mode) {
  mode.value = id
  deriveStep.value = 0
}

/* ================= 语音推导讲解 ================= */
const NARRATION_MODES: Mode[] = ['period', 'pi-plus', 'negative', 'pi-minus', 'half-minus', 'half-plus']
const narrationSrcs = computed(() =>
  Array.from({ length: 6 }, (_, i) => `audio/induction-formula/overview-${i}.mp3`)
)
function onNarrationStart() {
  mode.value = NARRATION_MODES[0]
  deriveStep.value = 3
}
function onNarrationStep(step: number) {
  const i = Math.max(0, Math.min(NARRATION_MODES.length - 1, step))
  mode.value = NARRATION_MODES[i]
  deriveStep.value = 3
}
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">诱导公式 · 单位圆推导</span>
      <span class="sub">从单位圆上的对称与旋转，推出公式一至公式六</span>
    </div>

    <div class="tabs">
      <button v-for="m in MODES" :key="m.id" :class="{ on: mode === m.id }" @click="chooseMode(m.id)">
        {{ m.label }}
      </button>
    </div>

    <NarrationButton :srcs="narrationSrcs" label="推导语音讲解" @start="onNarrationStart" @step="onNarrationStep" />

    <div class="qbox">
      <div class="qtitle">
        {{ meta.formulaTitle }}：β = {{ meta.betaLabel }}，{{ meta.relation }}
      </div>
      <div class="formula">{{ meta.transformText }}</div>
    </div>

    <div class="group-note">
      分组：公式一（终边相同）｜公式二～四（关于原点、x 轴、y 轴对称）｜公式五、六（关于 y = x 对称 / 旋转 90°）
    </div>

    <svg viewBox="0 0 540 420" role="img" :aria-label="`诱导公式单位圆推导：${meta.label}`">
      <defs>
        <marker id="indf-rot-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
        </marker>
      </defs>
      <!-- 坐标轴与单位圆 -->
      <line :x1="CX - R - 34" :y1="CY" :x2="CX + R + 34" :y2="CY" stroke="#94a3b8" stroke-width="1.8" />
      <line :x1="CX" :y1="CY + R + 30" :x2="CX" :y2="CY - R - 30" stroke="#94a3b8" stroke-width="1.8" />
      <text :x="CX + R + 40" :y="CY + 5" font-size="12" fill="#94a3b8">x</text>
      <text :x="CX + 6" :y="CY - R - 34" font-size="12" fill="#94a3b8">y</text>
      <text :x="CX - 12" :y="CY + 18" font-size="11" fill="#94a3b8">O</text>
      <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="#64748b" stroke-width="1.8" />
      <circle :cx="CX + R" :cy="CY" r="3" fill="#94a3b8" />

      <!-- 模式辅助线 -->
      <template v-if="mode === 'negative' || mode === 'two-pi-minus'">
        <line :x1="CX - R - 16" :y1="CY" :x2="CX + R + 16" :y2="CY" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 4" />
        <line :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
        <path :d="`M ${p1.x - 9} ${CY} L ${p1.x - 9} ${CY - 9} L ${p1.x} ${CY - 9}`" fill="none" stroke="#fbbf24" stroke-width="1.4" />
        <text x="430" :y="CY - 12" font-size="11" fill="#fbbf24">关于 x 轴对称</text>
      </template>

      <template v-if="mode === 'pi-minus'">
        <line :x1="CX" :y1="CY - R - 16" :x2="CX" :y2="CY + R + 16" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 4" />
        <line :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
        <path :d="`M ${CX} ${p1.y - 9} L ${CX + 9} ${p1.y - 9} L ${CX + 9} ${p1.y}`" fill="none" stroke="#fbbf24" stroke-width="1.4" />
        <text x="430" :y="CY - R - 6" font-size="11" fill="#fbbf24">关于 y 轴对称</text>
      </template>

      <template v-if="mode === 'pi-plus'">
        <line :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
        <circle :cx="CX" :cy="CY" r="6" fill="none" stroke="#fbbf24" stroke-width="2" />
        <text x="430" :y="CY + 24" font-size="11" fill="#fbbf24">O 是 PP′ 的中点</text>
      </template>

      <template v-if="mode === 'half-minus'">
        <line :x1="yxLine.a.x" :y1="yxLine.a.y" :x2="yxLine.b.x" :y2="yxLine.b.y" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 4" />
        <line :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
        <circle :cx="(p1.x + p2.x) / 2" :cy="(p1.y + p2.y) / 2" r="3" fill="#fbbf24" />
        <text x="400" y="86" font-size="11" fill="#fbbf24">对称轴 y = x</text>
      </template>

      <template v-if="mode === 'half-plus'">
        <path :d="rotationArc" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="7 5" marker-end="url(#indf-rot-arrow)" />
        <text :x="rotationLabel.x" :y="rotationLabel.y" text-anchor="middle" font-size="11" fill="#fbbf24">逆时针旋转 90°</text>
      </template>

      <text v-if="mode === 'period'" :x="CX" y="26" text-anchor="middle" font-size="12" fill="#fbbf24">终边相同：多转 k 个整圈（+2kπ），交点不变</text>

      <!-- 投影虚线：P 蓝色，P′ 粉色 -->
      <line :x1="p1.x" :y1="p1.y" :x2="p1.x" :y2="CY" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.75" />
      <line :x1="p1.x" :y1="p1.y" :x2="CX" :y2="p1.y" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.75" />
      <line :x1="p2.x" :y1="p2.y" :x2="p2.x" :y2="CY" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8" />
      <line :x1="p2.x" :y1="p2.y" :x2="CX" :y2="p2.y" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8" />

      <!-- 角弧 -->
      <path :d="arcAlpha" fill="none" stroke="#60a5fa" stroke-width="2.5" />
      <path v-if="arcBeta" :d="arcBeta" fill="none" stroke="#f472b6" stroke-width="2.5" />

      <!-- 终边与点 -->
      <line :x1="CX" :y1="CY" :x2="p1.x" :y2="p1.y" stroke="#60a5fa" stroke-width="2.6" />
      <line v-if="!isOverlap" :x1="CX" :y1="CY" :x2="p2.x" :y2="p2.y" stroke="#f472b6" stroke-width="2.6" />
      <circle :cx="p1.x" :cy="p1.y" r="5.5" fill="#60a5fa" />
      <circle v-if="!isOverlap" :cx="p2.x" :cy="p2.y" r="5.5" fill="#f472b6" />
      <circle v-else :cx="p2.x" :cy="p2.y" r="10" fill="none" stroke="#f472b6" stroke-width="2.2" />

      <text :x="alphaArcLabel.x" :y="alphaArcLabel.y" font-size="12" fill="#93c5fd">α</text>
      <text v-if="mode !== 'period'" :x="betaArcLabel.x" :y="betaArcLabel.y" font-size="12" fill="#fbcfe8">β</text>

      <text :x="p1Label.x" :y="p1Label.y" :text-anchor="p1Label.anchor" font-size="11" fill="#bfdbfe">
        P({{ fmtSigned(cosA) }}, {{ fmtSigned(sinA) }})
      </text>
      <text :x="p2Label.x" :y="p2Label.y" :text-anchor="p2Label.anchor" font-size="11" fill="#fbcfe8">
        P′({{ fmtSigned(x2) }}, {{ fmtSigned(y2) }})
      </text>
    </svg>

    <div class="readout">
      <span>α = {{ deg }}° = {{ fmtPi(alpha) }}</span>
      <span>P(cosα, sinα) ≈ ({{ fmtSigned(cosA) }}, {{ fmtSigned(sinA) }})</span>
      <span>P′(x′, y′) ≈ ({{ fmtSigned(x2) }}, {{ fmtSigned(y2) }})</span>
      <span>sinβ = y′ ≈ {{ fmtSigned(y2) }}</span>
      <span>cosβ = x′ ≈ {{ fmtSigned(x2) }}</span>
      <span>tanβ = y′/x′ ≈ {{ fmtSigned(tanB) }}</span>
    </div>

    <div class="sliders">
      <label>
        <span>探索：α = {{ deg }}°（{{ fmtPi(alpha) }}）</span>
        <input v-model.number="deg" type="range" min="10" max="80" step="1" />
      </label>
    </div>

    <div class="formulas">
      <div v-for="f in meta.formulas" :key="f" class="f-line">{{ f }}</div>
    </div>

    <div class="steps">
      <div v-for="(s, i) in meta.steps" :key="s" class="step" :class="{ active: i === deriveStep }">{{ s }}</div>
    </div>
    <div class="picks">
      <button :disabled="deriveStep === 0" @click="deriveStep--">上一步</button>
      <button :disabled="deriveStep >= meta.steps.length - 1" @click="deriveStep++">下一步</button>
      <button @click="deriveStep = meta.steps.length - 1">显示完整推导</button>
    </div>

    <div class="row">
      <b>推导要点</b>
      <span>
        把角放在单位圆上：点 P 的坐标就是 (cosα, sinα)。角的终边之间是什么对称/旋转关系，对应点的坐标就做什么变换：关于 x 轴对称横坐标不变、纵坐标变号；关于 y 轴对称横坐标变号、纵坐标不变；关于原点对称两者都变号；关于 y = x 对称两者互换；逆时针旋转 90° 变为 (−y, x)。最后再由定义 sinβ = y′、cosβ = x′、tanβ = y′/x′ 读出公式。
      </span>
    </div>

    <p class="note">
      口诀“奇变偶不变，符号看象限”是推导结果的记忆方法：把角写成 k·π/2 ± α，k 为奇数时函数名改变（sin ↔ cos，tan ↔ cot），k 为偶数时函数名不变；符号由原角所在象限决定。推导时注意 α 的可取范围与 tan、cot 的分母不为零条件。
    </p>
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
  margin-bottom: 6px;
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
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: #e2e8f0;
  margin-bottom: 4px;
}
.formula {
  margin-top: 6px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #fbbf24;
  line-height: 1.6;
}
.group-note {
  margin: 8px 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
}
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.readout span {
  font-size: 11.5px;
  color: #cbd5e1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 4px 8px;
  font-family: Consolas, 'Courier New', monospace;
}
.formulas {
  display: grid;
  gap: 5px;
  margin-top: 10px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.f-line {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  color: #fbbf24;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 8px;
}
.step {
  padding: 7px 10px;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
.step.active {
  border-color: #f59e0b;
  color: #fde68a;
  background: #1e293b;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.picks button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  margin-top: 8px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 560px) {
  .tabs button {
    padding: 4px 10px;
    font-size: 11.5px;
  }
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
