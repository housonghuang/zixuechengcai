<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'

type Tab = 'homogeneous' | 'unit-circle' | 'sum-product'
const tab = ref<Tab>('homogeneous')

interface OptionItem {
  key: string
  text: string
}

/* ================= 例 1：同角关系与齐次式 ================= */
const homOptions: OptionItem[] = [
  { key: 'A', text: 'sinαcosα = 2/5' },
  { key: 'B', text: 'sin²α − 2sinαcosα + 3 = 3' },
  { key: 'C', text: 'sin⁴α − cos⁴α = 3/5' },
  { key: 'D', text: 'sinα + cosα = 3√5/5' }
]
const homSel = ref('')
const homChecked = ref(false)
const homOk = computed(() => homSel.value === 'D')
function pickHom(key: string) {
  homSel.value = key
  homChecked.value = false
}
const homQuad = ref<'I' | 'III'>('I')
const homStep = ref(0)
const HOM_CX = 190
const HOM_CY = 186
const HOM_R = 112
const homAngle = computed(() => (homQuad.value === 'I' ? Math.atan(2) : Math.PI + Math.atan(2)))
const homP = computed(() => ({
  x: HOM_CX + HOM_R * Math.cos(homAngle.value),
  y: HOM_CY - HOM_R * Math.sin(homAngle.value)
}))
const homValues = computed(() => {
  const positive = homQuad.value === 'I'
  const sign = positive ? '' : '−'
  const cos = Math.cos(homAngle.value)
  const sin = Math.sin(homAngle.value)
  return {
    sinLabel: `${sign}2√5/5`,
    cosLabel: `${sign}√5/5`,
    cos,
    sin,
    dValue: positive ? '3√5/5' : '−3√5/5',
    dOk: positive
  }
})
const homSteps = [
  '① 已知分式等于 4/5，交叉相乘：5(3sinα − 2cosα) = 4(2sinα + cosα)，整理得 7sinα = 14cosα，所以 tanα = 2。',
  '② 由 tanα = 2 得 sinα = 2cosα，代入 sin²α + cos²α = 1：5cos²α = 1，所以 cos²α = 1/5，sin²α = 4/5，sinαcosα = 2cos²α = 2/5（sinα 与 cosα 同号），A 正确。',
  '③ B：sin²α − 2sinαcosα + 3 = 4/5 − 4/5 + 3 = 3；C：sin⁴α − cos⁴α = (sin²α − cos²α)(sin²α + cos²α) = 4/5 − 1/5 = 3/5，均正确。',
  '④ D：(sinα + cosα)² = 1 + 2sinαcosα = 1 + 4/5 = 9/5，所以 sinα + cosα = ±3√5/5；α 在第一象限时为 3√5/5，在第三象限时为 −3√5/5，D 不一定成立。',
  '⑤ 题目问错误的是，答案 D。方法：sin、cos 的齐次分式先化 tan；求 sinα ± cosα 时先平方，开方后必须根据象限定符号。'
]
function setHomStep(i: number) {
  const s = Math.max(0, Math.min(homSteps.length - 1, i))
  homStep.value = s
  if (s <= 2) homQuad.value = 'I'
  else if (s === 3) homQuad.value = 'III'
}

/* ================= 例 2：单位圆上的对称点 ================= */
const UC_CX = 204
const UC_CY = 182
const UC_R = 118
const UC_P2_DEG = (Math.atan2(3, 4) * 180) / Math.PI
const ucDeg = ref(30)
const ucMode = ref<'p1' | 'p2' | 'free'>('p1')
const ucStep = ref(0)
const ucRad = computed(() => (ucDeg.value * Math.PI) / 180)
const ucA = computed(() => ({
  x: UC_CX + UC_R * Math.cos(ucRad.value),
  y: UC_CY - UC_R * Math.sin(ucRad.value)
}))
const ucB = computed(() => ({ x: 2 * UC_CX - ucA.value.x, y: ucA.value.y }))
function ucArc(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180
  const x = UC_CX + r * Math.cos(rad)
  const y = UC_CY - r * Math.sin(rad)
  return `M ${UC_CX + r} ${UC_CY} A ${r} ${r} 0 0 0 ${x.toFixed(1)} ${y.toFixed(1)}`
}
const ucAlphaArc = computed(() => ucArc(36, ucDeg.value))
const ucBetaArc = computed(() => ucArc(52, 180 - ucDeg.value))
function ucSetP1() {
  ucDeg.value = 30
  ucMode.value = 'p1'
}
function ucSetP2() {
  ucDeg.value = UC_P2_DEG
  ucMode.value = 'p2'
}
const ucValues = computed(() => {
  const c = Math.cos(ucRad.value)
  const s = Math.sin(ucRad.value)
  if (ucMode.value === 'p1') {
    return {
      alpha: 'π/6',
      A: '(√3/2, 1/2)',
      B: '(−√3/2, 1/2)',
      m: '1/2',
      tan: '√3/3',
      sinBeta: '1/2',
      diff: '√3/3 − 1/2'
    }
  }
  if (ucMode.value === 'p2') {
    return { alpha: 'π − arcsin(3/5)', A: '(4/5, 3/5)', B: '(−4/5, 3/5)', m: '3/5', tan: '3/4', sinBeta: '3/5', diff: '3/20' }
  }
  return {
    alpha: `${ucDeg.value}°`,
    A: `(${c.toFixed(3)}, ${s.toFixed(3)})`,
    B: `(${(-c).toFixed(3)}, ${s.toFixed(3)})`,
    m: s.toFixed(3),
    tan: (s / c).toFixed(3),
    sinBeta: s.toFixed(3),
    diff: (s / c - s).toFixed(3)
  }
})
const ucSteps = [
  '① 单位圆上点的坐标为 (cosθ, sinθ)，所以 A(cosα, sinα)；A、B 关于 y 轴对称，横坐标相反、纵坐标相同，所以 B(−cosα, sinα)。',
  '② A 在第一象限，α 为锐角；β = ∠MOB 是从 x 轴正半轴逆时针转到 OB 的角，β = π − α，所以 sinβ = sin(π − α) = sinα。',
  '③ 第（1）问 α = π/6：A(cos(π/6), sin(π/6)) = (√3/2, 1/2)，B(−√3/2, 1/2)。',
  '④ 第（2）问 A(4/5, m) 在第一象限的单位圆上：m = √(1 − 16/25) = 3/5，所以 tanα = (3/5)/(4/5) = 3/4，sinβ = sinα = 3/5。',
  '⑤ 所以 tanα − sinβ = 3/4 − 3/5 = 3/20。方法：单位圆上点的坐标就是 (cos, sin)；几何角 β∈(0, π)，关于 y 轴对称的纵坐标相等，sinβ 就是 B 的纵坐标。'
]
function setUcStep(i: number) {
  const s = Math.max(0, Math.min(ucSteps.length - 1, i))
  ucStep.value = s
  if (s === 2) ucSetP1()
  else if (s >= 3) ucSetP2()
}

/* ================= 例 3：sinα + cosα 与 sinαcosα ================= */
const SP_CX = 204
const SP_CY = 186
const SP_R = 130
const spShowInvalid = ref(true)
const spStep = ref(0)
const spPx = (x: number) => SP_CX + SP_R * x
const spPy = (y: number) => SP_CY - SP_R * y
const spP = { x: -0.6, y: 0.8 }
const spQ = { x: 0.8, y: -0.6 }
const spLine = { x1: spPx(-0.92), y1: spPy(1.12), x2: spPx(1.12), y2: spPy(-0.92) }
const spArc = (() => {
  const alpha = Math.atan2(0.8, -0.6)
  const r = 40
  return `M ${SP_CX + r} ${SP_CY} A ${r} ${r} 0 0 0 ${(SP_CX + r * Math.cos(alpha)).toFixed(1)} ${(SP_CY - r * Math.sin(alpha)).toFixed(1)}`
})()
const spSteps = [
  '① 两边平方：(sinα + cosα)² = 1/25 ⇒ 1 + 2sinαcosα = 1/25 ⇒ 2sinαcosα = −24/25，sinαcosα = −12/25 < 0。',
  '② 因为 0 < α < π，所以 sinα > 0；又 sinαcosα < 0，所以 cosα < 0，α 在第二象限（π/2 < α < π），sinα − cosα > 0。',
  '③ (sinα − cosα)² = 1 − 2sinαcosα = 1 + 24/25 = 49/25，所以 sinα − cosα = 7/5。',
  '④ 联立 sinα + cosα = 1/5 与 sinα − cosα = 7/5：sinα = 4/5，cosα = −3/5（也满足平方和等于 1）。',
  '⑤ tanα = sinα/cosα = (4/5)/(−3/5) = −4/3。方法：sinα ± cosα 与 sinαcosα 知一求二，平方后开方一定要用象限确定符号。'
]
function setSpStep(i: number) {
  spStep.value = Math.max(0, Math.min(spSteps.length - 1, i))
}

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('trig-concept-coach', tab.value, 5))
function onNarrationStart() {
  if (tab.value === 'homogeneous') {
    homStep.value = 0
    homQuad.value = 'I'
  } else if (tab.value === 'unit-circle') {
    ucStep.value = 0
    ucSetP1()
  } else {
    spStep.value = 0
  }
}
function onNarrationStep(step: number) {
  const s = Math.min(step, 4)
  if (tab.value === 'homogeneous') setHomStep(s)
  else if (tab.value === 'unit-circle') setUcStep(s)
  else setSpStep(s)
}
watch(tab, () => {
  if (tab.value === 'unit-circle') ucSetP1()
})
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">三角函数的概念 · 例题精讲</span>
      <span class="sub">同角关系与齐次式、单位圆对称点、sinα±cosα 求值</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'homogeneous' }" @click="tab = 'homogeneous'">例 1 · 同角关系</button>
      <button :class="{ on: tab === 'unit-circle' }" @click="tab = 'unit-circle'">例 2 · 单位圆对称点</button>
      <button :class="{ on: tab === 'sum-product' }" @click="tab = 'sum-product'">例 3 · sinα+cosα</button>
    </div>

    <NarrationButton :srcs="narrationSrcs" @start="onNarrationStart" @step="onNarrationStep" />

    <!-- ============ 例 1：同角关系与齐次式 ============ -->
    <template v-if="tab === 'homogeneous'">
      <div class="qbox">
        <div class="qtitle">
          例 1 已知 (3sinα − 2cosα)/(2sinα + cosα) = 4/5，则下列错误的是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in homOptions"
            :key="o.key"
            :class="{ on: homSel === o.key }"
            @click="pickHom(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!homSel" @click="homChecked = true">提交答案</button>
        </div>
        <div v-if="homChecked" class="row" :class="homOk ? 'ok' : 'bad'">
          <b>{{ homOk ? '回答正确！答案 D' : '再想一想：sinα + cosα 的符号由 α 所在象限决定' }}</b>
          <span>由条件得 tanα = 2，sinα 与 cosα 同号；α 在第一或第三象限时 (sinα + cosα)² = 9/5，开方后有两个符号。</span>
        </div>
      </div>

      <div class="formula">条件 ⇒ tanα = 2；当前取 α 在 {{ homQuad === 'I' ? '第一象限' : '第三象限' }}</div>
      <div class="picks">
        <button :class="{ on: homQuad === 'I' }" @click="homQuad = 'I'">α 在第一象限</button>
        <button :class="{ on: homQuad === 'III' }" @click="homQuad = 'III'">α 在第三象限</button>
      </div>
      <svg viewBox="0 0 640 330" role="img" aria-label="同角三角函数关系单位圆动画">
        <line :x1="HOM_CX - HOM_R - 28" :y1="HOM_CY" :x2="HOM_CX + HOM_R + 34" :y2="HOM_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="HOM_CX" :y1="HOM_CY + HOM_R + 24" :x2="HOM_CX" :y2="HOM_CY - HOM_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="HOM_CX + HOM_R + 38" :y="HOM_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="HOM_CX + 6" :y="HOM_CY - HOM_R - 26" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="HOM_CX" :cy="HOM_CY" :r="HOM_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 投影 -->
        <line :x1="homP.x" :y1="homP.y" :x2="homP.x" :y2="HOM_CY" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4 4" />
        <line :x1="HOM_CX" :y1="homP.y" :x2="homP.x" :y2="homP.y" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 4" />
        <line :x1="HOM_CX" :y1="HOM_CY" :x2="homP.x" :y2="homP.y" stroke="#fbbf24" stroke-width="3" />
        <circle :cx="homP.x" :cy="homP.y" r="6" fill="#fbbf24" />
        <text :x="homP.x + (homQuad === 'I' ? 10 : -10)" :y="homP.y - 12" :text-anchor="homQuad === 'I' ? 'start' : 'end'" font-size="12" font-weight="700" fill="#fbbf24">
          P({{ homValues.cosLabel }}, {{ homValues.sinLabel }})
        </text>
        <text :x="HOM_CX + 10" :y="HOM_CY + 20" font-size="11" fill="#94a3b8">O</text>
        <text :x="HOM_CX - 12" :y="HOM_CY - HOM_R - 6" text-anchor="end" font-size="10" fill="#94a3b8">1</text>
        <text :x="HOM_CX + HOM_R + 6" :y="HOM_CY - 8" font-size="10" fill="#94a3b8">1</text>
        <!-- 右侧信息 -->
        <text x="364" y="54" font-size="13" font-weight="700" fill="#93c5fd">tanα = 2 ⇒ sinα = 2cosα</text>
        <text x="364" y="86" font-size="12" fill="#cbd5e1">sinα = {{ homValues.sinLabel }} ≈ {{ homValues.sin.toFixed(3) }}</text>
        <text x="364" y="110" font-size="12" fill="#cbd5e1">cosα = {{ homValues.cosLabel }} ≈ {{ homValues.cos.toFixed(3) }}</text>
        <text x="364" y="146" font-size="12" fill="#86efac">A：sinαcosα = 2/5 ✓</text>
        <text x="364" y="172" font-size="12" fill="#86efac">B：sin²α − 2sinαcosα + 3 = 3 ✓</text>
        <text x="364" y="198" font-size="12" fill="#86efac">C：sin⁴α − cos⁴α = 3/5 ✓</text>
        <text x="364" y="224" font-size="12" :fill="homValues.dOk ? '#86efac' : '#fca5a5'">
          D：sinα + cosα = {{ homValues.dValue }} {{ homValues.dOk ? '✓（仅第一象限）' : '✗（≠ 3√5/5）' }}
        </text>
        <text x="364" y="264" font-size="11" fill="#94a3b8">已知 tanα = 2 只确定 sinα 与 cosα 的比值和</text>
        <text x="364" y="282" font-size="11" fill="#94a3b8">同号关系，不能确定它们同时取正还是同时取负。</text>
      </svg>

      <div class="readout">
        <span>tanα = 2</span>
        <span>sinαcosα = 2/5（两种象限都成立）</span>
        <span>α 在第一象限：sinα + cosα = 3√5/5</span>
        <span>α 在第三象限：sinα + cosα = −3√5/5</span>
        <span>所以 D 不一定成立</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>D</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          由 (3sinα − 2cosα)/(2sinα + cosα) = 4/5 交叉相乘得 15sinα − 10cosα = 8sinα + 4cosα，即 7sinα = 14cosα，tanα = 2。于是 sinα = 2cosα，结合 sin²α + cos²α = 1 得 cos²α = 1/5，sin²α = 4/5，sinαcosα = 2/5，A 正确。B：sin²α − 2sinαcosα + 3 = 4/5 − 4/5 + 3 = 3，正确；C：sin⁴α − cos⁴α = (sin²α − cos²α)(sin²α + cos²α) = 3/5，正确。D：(sinα + cosα)² = 1 + 2sinαcosα = 9/5，sinα + cosα = ±3√5/5，符号取决于 α 在第一还是第三象限，不一定等于 3√5/5，D 错误。故选 D。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in homSteps" :key="s" class="step" :class="{ active: i === homStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="homStep === 0" @click="setHomStep(homStep - 1)">上一步</button>
        <button :disabled="homStep >= homSteps.length - 1" @click="setHomStep(homStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>sinα、cosα 的齐次分式（分子分母次数相同）可同除以 cosα 化为 tanα；已知 tanα 求 sinα ± cosα、sinαcosα 时，用 sinα = cosα·tanα 与 sin²α + cos²α = 1 求出平方值，开方时根据象限定符号——tanα 的正负只能确定 sinα、cosα 同号或异号，不能确定具体象限。</span>
      </div>
    </template>

    <!-- ============ 例 2：单位圆上的对称点 ============ -->
    <template v-else-if="tab === 'unit-circle'">
      <div class="qbox">
        <div class="qtitle">
          例 2 已知单位圆 O 与 x 轴正半轴交于点 M，点 A、B 均在单位圆上，其中点 A 在第一象限，A、B 关于 y 轴对称。记 ∠MOA = α，∠MOB = β。<br />
          （1）若 α = π/6，求点 A、B 的坐标；<br />
          （2）若点 A 的坐标为 (4/5, m)，求 tanα − sinβ 的值。
        </div>
      </div>

      <div class="formula">单位圆：A(cosα, sinα)，B(−cosα, sinα)，β = π − α</div>
      <div class="picks">
        <button :class="{ on: ucMode === 'p1' }" @click="ucSetP1">第（1）问：α = π/6</button>
        <button :class="{ on: ucMode === 'p2' }" @click="ucSetP2">第（2）问：A(4/5, 3/5)</button>
      </div>
      <svg viewBox="0 0 640 330" role="img" aria-label="单位圆对称点动画">
        <line :x1="UC_CX - UC_R - 30" :y1="UC_CY" :x2="UC_CX + UC_R + 36" :y2="UC_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="UC_CX" :y1="UC_CY + UC_R + 26" :x2="UC_CX" :y2="UC_CY - UC_R - 26" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="UC_CX + UC_R + 40" :y="UC_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="UC_CX + 6" :y="UC_CY - UC_R - 28" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="UC_CX" :cy="UC_CY" :r="UC_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <line :x1="UC_CX" :y1="UC_CY + UC_R + 8" :x2="UC_CX" :y2="UC_CY - UC_R - 8" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 4" />
        <!-- 角弧 -->
        <path :d="ucAlphaArc" fill="none" stroke="#60a5fa" stroke-width="2.5" />
        <path :d="ucBetaArc" fill="none" stroke="#f472b6" stroke-width="2.5" />
        <!-- 半径 -->
        <line :x1="UC_CX" :y1="UC_CY" :x2="ucA.x" :y2="ucA.y" stroke="#60a5fa" stroke-width="2.5" />
        <line :x1="UC_CX" :y1="UC_CY" :x2="ucB.x" :y2="ucB.y" stroke="#f472b6" stroke-width="2.5" />
        <!-- 投影虚线 -->
        <line :x1="ucA.x" :y1="ucA.y" :x2="ucA.x" :y2="UC_CY" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3" />
        <line :x1="ucB.x" :y1="ucB.y" :x2="ucB.x" :y2="UC_CY" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="3 3" />
        <line :x1="ucA.x" :y1="ucA.y" :x2="ucB.x" :y2="ucB.y" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 4" />
        <!-- 点 -->
        <circle :cx="ucA.x" :cy="ucA.y" r="6" fill="#60a5fa" />
        <circle :cx="ucB.x" :cy="ucB.y" r="6" fill="#f472b6" />
        <circle :cx="UC_CX + UC_R" :cy="UC_CY" r="5" fill="#fbbf24" />
        <text :x="UC_CX + UC_R + 4" :y="UC_CY + 20" font-size="12" fill="#fbbf24">M</text>
        <text :x="UC_CX + 10" :y="UC_CY + 18" font-size="11" fill="#94a3b8">O</text>
        <text :x="ucA.x + 10" :y="ucA.y - 8" font-size="12" font-weight="700" fill="#93c5fd">A</text>
        <text :x="ucB.x - 10" :y="ucB.y - 8" text-anchor="end" font-size="12" font-weight="700" fill="#fbcfe8">B</text>
        <text :x="UC_CX + 62" :y="UC_CY - 10" font-size="12" fill="#93c5fd">α</text>
        <text :x="UC_CX + 52" :y="UC_CY - 36" font-size="12" fill="#fbcfe8">β</text>
        <!-- 右侧信息 -->
        <text x="366" y="48" font-size="13" font-weight="700" fill="#93c5fd">当前：{{ ucValues.alpha }}</text>
        <text x="366" y="80" font-size="12" fill="#cbd5e1">A {{ ucValues.A }}</text>
        <text x="366" y="104" font-size="12" fill="#cbd5e1">B {{ ucValues.B }}</text>
        <text x="366" y="140" font-size="12" fill="#86efac">m = sinα = {{ ucValues.m }}</text>
        <text x="366" y="164" font-size="12" fill="#86efac">tanα = {{ ucValues.tan }}</text>
        <text x="366" y="188" font-size="12" fill="#86efac">sinβ = sin(π − α) = sinα = {{ ucValues.sinBeta }}</text>
        <text x="366" y="224" font-size="13" font-weight="700" fill="#fbbf24">tanα − sinβ = {{ ucValues.diff }}</text>
        <text x="366" y="264" font-size="11" fill="#94a3b8">单位圆上：横坐标 = cos，纵坐标 = sin；</text>
        <text x="366" y="282" font-size="11" fill="#94a3b8">关于 y 轴对称：横坐标相反，纵坐标不变。</text>
      </svg>
      <div class="sliders">
        <label><span>探索：α = {{ ucDeg.toFixed(1) }}°</span><input v-model.number="ucDeg" type="range" min="15" max="75" step="1" @input="ucMode = 'free'" /></label>
      </div>

      <div class="readout">
        <span>A(cosα, sinα) = {{ ucValues.A }}</span>
        <span>B(−cosα, sinα) = {{ ucValues.B }}</span>
        <span>β = π − α，sinβ = sinα = {{ ucValues.sinBeta }}</span>
        <span>tanα = {{ ucValues.tan }}</span>
        <span>tanα − sinβ = {{ ucValues.diff }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）A(√3/2, 1/2)，B(−√3/2, 1/2)；（2）3/20。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）单位圆上点的坐标为 (cosθ, sinθ)。α = π/6 时，A(cos(π/6), sin(π/6)) = (√3/2, 1/2)；A、B 关于 y 轴对称，所以 B(−√3/2, 1/2)。<br />
          （2）A(4/5, m) 在第一象限的单位圆上，所以 m = √(1 − (4/5)²) = 3/5，即 sinα = 3/5，cosα = 4/5，tanα = 3/4。B 与 A 关于 y 轴对称，B(−4/5, 3/5)。β = ∠MOB 是 0 到 π 内的角，β = π − α，所以 sinβ = sin(π − α) = sinα = 3/5（即 B 的纵坐标）。因此 tanα − sinβ = 3/4 − 3/5 = 3/20。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in ucSteps" :key="s" class="step" :class="{ active: i === ucStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="ucStep === 0" @click="setUcStep(ucStep - 1)">上一步</button>
        <button :disabled="ucStep >= ucSteps.length - 1" @click="setUcStep(ucStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>单位圆定义：角 α 终边与单位圆交于 P，则 P(cosα, sinα)。关于 y 轴对称的两点横坐标互为相反数、纵坐标相等，对应角 α 与 β 满足 β = π − α（β 取 0 到 π 内的几何角），所以 sinβ = sinα，cosβ = −cosα。注意 β 是几何角 ∠MOB，不是任意终边角。</span>
      </div>
    </template>

    <!-- ============ 例 3：sinα + cosα 与 sinαcosα ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 3 若 sinα + cosα = 1/5，且 0 &lt; α &lt; π，求 tanα。
        </div>
        <div class="row">
          <b>提示</b>
          <span>把 sinα 看作纵坐标 y、cosα 看作横坐标 x，则点 (cosα, sinα) 在单位圆上，且满足直线 x + y = 1/5。</span>
        </div>
      </div>

      <div class="formula">单位圆 x² + y² = 1 与直线 x + y = 1/5 的交点</div>
      <div class="picks">
        <button :class="{ on: spShowInvalid }" @click="spShowInvalid = !spShowInvalid">
          {{ spShowInvalid ? '隐藏' : '显示' }}另一个交点（舍去）
        </button>
      </div>
      <svg viewBox="0 0 640 330" role="img" aria-label="sinα+cosα 与单位圆交点动画">
        <line :x1="SP_CX - SP_R - 26" :y1="SP_CY" :x2="SP_CX + SP_R + 34" :y2="SP_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="SP_CX" :y1="SP_CY + SP_R + 24" :x2="SP_CX" :y2="SP_CY - SP_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="SP_CX + SP_R + 38" :y="SP_CY + 5" font-size="12" fill="#94a3b8">x（cosα）</text>
        <text :x="SP_CX + 8" :y="SP_CY - SP_R - 26" font-size="12" fill="#94a3b8">y（sinα）</text>
        <circle :cx="SP_CX" :cy="SP_CY" :r="SP_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 直线 x + y = 1/5 -->
        <line :x1="spLine.x1" :y1="spLine.y1" :x2="spLine.x2" :y2="spLine.y2" stroke="#fbbf24" stroke-width="2" stroke-dasharray="7 4" />
        <text :x="spPx(-0.98) - 4" :y="spPy(1.18) - 6" font-size="12" fill="#fbbf24">x + y = 1/5</text>
        <!-- 角弧与半径 -->
        <path :d="spArc" fill="none" stroke="#fbbf24" stroke-width="2.2" />
        <line :x1="SP_CX" :y1="SP_CY" :x2="spPx(spP.x)" :y2="spPy(spP.y)" stroke="#34d399" stroke-width="3" />
        <line :x1="spPx(spP.x)" :y1="spPy(spP.y)" :x2="spPx(spP.x)" :y2="SP_CY" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3 3" />
        <line :x1="SP_CX" :y1="spPy(spP.y)" :x2="spPx(spP.x)" :y2="spPy(spP.y)" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3 3" />
        <!-- 有效交点 P -->
        <circle :cx="spPx(spP.x)" :cy="spPy(spP.y)" r="7" fill="#34d399" />
        <text :x="spPx(spP.x) - 12" :y="spPy(spP.y) - 12" text-anchor="end" font-size="12" font-weight="700" fill="#86efac">P(−3/5, 4/5)</text>
        <text :x="SP_CX + 44" :y="SP_CY - 8" font-size="12" fill="#fbbf24">α</text>
        <!-- 无效交点 Q -->
        <template v-if="spShowInvalid">
          <circle :cx="spPx(spQ.x)" :cy="spPy(spQ.y)" r="6" fill="#64748b" />
          <text :x="spPx(spQ.x) + 12" :y="spPy(spQ.y) + 20" font-size="11" fill="#94a3b8">Q(4/5, −3/5)</text>
          <text :x="spPx(spQ.x) + 12" :y="spPy(spQ.y) + 36" font-size="11" fill="#fca5a5">sinα &lt; 0，舍去</text>
        </template>
        <!-- 右侧信息 -->
        <text x="374" y="48" font-size="13" font-weight="700" fill="#93c5fd">sinα + cosα = 1/5</text>
        <text x="374" y="76" font-size="12" fill="#cbd5e1">平方：1 + 2sinαcosα = 1/25</text>
        <text x="374" y="100" font-size="12" fill="#fbbf24">⇒ 2sinαcosα = −24/25</text>
        <text x="374" y="124" font-size="12" fill="#fbbf24">⇒ sinαcosα = −12/25 &lt; 0</text>
        <text x="374" y="156" font-size="12" fill="#86efac">0 &lt; α &lt; π ⇒ sinα &gt; 0 ⇒ cosα &lt; 0</text>
        <text x="374" y="180" font-size="12" fill="#86efac">⇒ α 在第二象限，取 P(−3/5, 4/5)</text>
        <text x="374" y="206" font-size="12" fill="#cbd5e1">合：sinα = 4/5，cosα = −3/5</text>
        <text x="374" y="238" font-size="14" font-weight="700" fill="#fbbf24">tanα = (4/5)/(−3/5) = −4/3</text>
      </svg>

      <div class="readout">
        <span>直线与单位圆交于 P(−3/5, 4/5) 与 Q(4/5, −3/5)</span>
        <span>0 &lt; α &lt; π ⇒ sinα &gt; 0，只能取第二象限点 P</span>
        <span>sinα = 4/5，cosα = −3/5</span>
        <span>sinα − cosα = 7/5（(sinα−cosα)² = 49/25）</span>
        <span class="ok-text">tanα = −4/3</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>tanα = −4/3</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          两边平方得 1 + 2sinαcosα = 1/25，所以 2sinαcosα = −24/25，sinαcosα = −12/25 &lt; 0。因为 0 &lt; α &lt; π，所以 sinα &gt; 0，从而 cosα &lt; 0，α 在第二象限，sinα − cosα &gt; 0。又 (sinα − cosα)² = 1 − 2sinαcosα = 1 + 24/25 = 49/25，所以 sinα − cosα = 7/5。联立 sinα + cosα = 1/5 得 sinα = 4/5，cosα = −3/5，所以 tanα = sinα/cosα = −4/3。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in spSteps" :key="s" class="step" :class="{ active: i === spStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="spStep === 0" @click="setSpStep(spStep - 1)">上一步</button>
        <button :disabled="spStep >= spSteps.length - 1" @click="setSpStep(spStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>sinα + cosα、sinα − cosα、sinαcosα 三者“知一求二”：利用 (sinα ± cosα)² = 1 ± 2sinαcosα。平方后开方有两个符号，必须由角的范围确定 sinα、cosα 的符号与大小关系（如 0 &lt; α &lt; π 且 sinαcosα &lt; 0 ⇒ 第二象限，sinα − cosα &gt; 0）。</span>
      </div>
    </template>

    <p class="note">
      通用思路：看到 sinα 与 cosα 的齐次分式，先化 tanα；看到单位圆上的点，坐标就是 (cos, sin)；看到 sinα ± cosα 与 sinαcosα，想到平方关系；每一步开方或去绝对值前先由象限确定符号。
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
  margin-bottom: 8px;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 15px;
  color: #fbbf24;
  line-height: 1.6;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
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
.row.ok {
  border-color: #22c55e;
  background: #052e16;
  color: #bbf7d0;
}
.row.ok b {
  color: #86efac;
}
.row.bad {
  border-color: #ef4444;
  background: #450a0a;
  color: #fecaca;
}
.row.bad b {
  color: #fca5a5;
}
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.readout span {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
.readout span.ok-text {
  border-color: #22c55e;
  color: #86efac;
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
.picks.opts {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.picks.opts button {
  text-align: left;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: normal;
}
.picks.opts button b {
  color: #93c5fd;
}
.picks.opts button.on b {
  color: #dbeafe;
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
