<script setup lang="ts">
import { computed, ref } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'

type Tab = 'simplify' | 'angle-transform'
const tab = ref<Tab>('simplify')

interface OptionItem {
  key: string
  text: string
}

/* ================= 例 1：诱导公式化简求值 ================= */
type FactorKey =
  | 'sin-pi-minus'
  | 'cos-two-pi-minus'
  | 'tan-pi-minus'
  | 'cos-neg-pi-minus'
  | 'sin-pi-plus'
const indFactors: { key: FactorKey; label: string; result: string; note: string }[] = [
  { key: 'sin-pi-minus', label: 'sin(π − α)', result: 'sinα', note: '关于 y 轴对称：纵坐标不变' },
  { key: 'cos-two-pi-minus', label: 'cos(2π − α)', result: 'cosα', note: '关于 x 轴对称：横坐标不变' },
  { key: 'tan-pi-minus', label: 'tan(π − α)', result: '−tanα', note: '关于 y 轴对称：纵坐标不变、横坐标变号，比值变号' },
  { key: 'cos-neg-pi-minus', label: 'cos(−α − π)', result: '−cosα', note: '终边与 π − α 相同：横坐标变号，纵坐标不变' },
  { key: 'sin-pi-plus', label: 'sin(π + α)', result: '−sinα', note: '关于原点对称：横、纵坐标都变号' }
]
const indFactor = ref<FactorKey>('sin-pi-minus')
const indAlphaDeg = ref(35)
const indStep = ref(0)
const IND_CX = 198
const IND_CY = 184
const IND_R = 116
const indAlphaRad = computed(() => (indAlphaDeg.value * Math.PI) / 180)
const indFactorInfo = computed(() => indFactors.find((f) => f.key === indFactor.value)!)
const indBetaDeg = computed(() => {
  const a = indAlphaDeg.value
  switch (indFactor.value) {
    case 'sin-pi-minus':
    case 'tan-pi-minus':
    case 'cos-neg-pi-minus':
      return 180 - a
    case 'cos-two-pi-minus':
      return 360 - a
    case 'sin-pi-plus':
      return 180 + a
  }
})
const indBetaRad = computed(() => (indBetaDeg.value * Math.PI) / 180)
function indPt(deg: number, r = IND_R) {
  const rad = (deg * Math.PI) / 180
  return { x: IND_CX + r * Math.cos(rad), y: IND_CY - r * Math.sin(rad) }
}
function indArc(deg: number, r: number) {
  const p = indPt(deg, r)
  const norm = ((deg % 360) + 360) % 360
  const large = norm > 180 ? 1 : 0
  return `M ${IND_CX + r} ${IND_CY} A ${r} ${r} 0 ${large} 0 ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
}
const indPAlpha = computed(() => indPt(indAlphaDeg.value))
const indPBeta = computed(() => indPt(indBetaDeg.value))
const indSteps = [
  '① 分子：sin(π − α) = sinα，cos(2π − α) = cosα，tan(π − α) = −tanα。',
  '② 分母：cos(−α − π) = cos(α + π) = −cosα，sin(π + α) = −sinα。',
  '③ 所以 f(α) = [sinα·cosα·(−tanα)]/[−cosα·(−sinα)] = −tanα（其中 sinαcosα ≠ 0）。',
  '④ 第（2）问：sinα = 3/5，α∈(π/2, π) ⇒ cosα = −4/5，tanα = −3/4 ⇒ f(α) = −tanα = 3/4。',
  '⑤ 第（3）问：f(α) = 2 ⇒ tanα = −2 ⇒ sinαcosα = (sinαcosα)/(sin²α + cos²α) = tanα/(1 + tan²α) = −2/5。方法：先化同名同角，再“弦化切”。'
]
function setIndStep(i: number) {
  const s = Math.max(0, Math.min(indSteps.length - 1, i))
  indStep.value = s
  if (s === 3) {
    indAlphaDeg.value = Number(((Math.PI - Math.asin(3 / 5)) * 180) / Math.PI)
    indFactor.value = 'sin-pi-minus'
  } else if (s === 4) {
    indAlphaDeg.value = Number((180 - (Math.atan(2) * 180) / Math.PI))
    indFactor.value = 'tan-pi-minus'
  } else if (s <= 2) {
    indAlphaDeg.value = 35
    if (s === 0) indFactor.value = 'sin-pi-minus'
    else if (s === 1) indFactor.value = 'cos-neg-pi-minus'
    else indFactor.value = 'tan-pi-minus'
  }
}

/* ================= 例 2：诱导公式中的角的变换 ================= */
const xfOptions: OptionItem[] = [
  { key: 'A', text: 'cos(π/3 − x) = −2√2/3' },
  { key: 'B', text: 'sin(π/6 + x) = 2√2/3' },
  { key: 'C', text: 'cos(7π/6 + x) = 1/3' },
  { key: 'D', text: 'sin(2π/3 + x) = 1/3' }
]
const xfSel = ref<string[]>([])
const xfChecked = ref(false)
const xfOk = computed(() => [...xfSel.value].sort().join('') === 'BD')
function toggleXf(key: string) {
  const i = xfSel.value.indexOf(key)
  if (i >= 0) xfSel.value.splice(i, 1)
  else xfSel.value.push(key)
  xfChecked.value = false
}
type XfFocus = 'A' | 'B' | 'C' | 'D'
const XF_FOCUSES: XfFocus[] = ['A', 'B', 'C', 'D']
const XF_FOCUS_BY_STEP: XfFocus[] = ['A', 'A', 'B', 'C', 'D']
const XF_THETA = Math.asin(1 / 3)
const XF_THETA_DEG = (XF_THETA * 180) / Math.PI
const xfFocus = ref<XfFocus>('A')
const xfStep = ref(0)
const XF_CX = 204
const XF_CY = 182
const XF_R = 118
const xfInfo = computed(() => {
  const th = XF_THETA_DEG
  if (xfFocus.value === 'A') {
    return {
      targetDeg: th,
      target: 'θ（即 π/3 − x）',
      relation: 'cos(π/3 − x) = cosθ',
      value: '2√2/3',
      ok: false,
      verdict: 'A 选项写成 −2√2/3，错误'
    }
  }
  if (xfFocus.value === 'B') {
    return {
      targetDeg: 90 - th,
      target: 'π/2 − θ（即 π/6 + x）',
      relation: 'sin(π/6 + x) = sin(π/2 − θ) = cosθ',
      value: '2√2/3',
      ok: true,
      verdict: 'B 正确'
    }
  }
  if (xfFocus.value === 'C') {
    return {
      targetDeg: 270 - th,
      target: '3π/2 − θ（即 7π/6 + x）',
      relation: 'cos(7π/6 + x) = cos(3π/2 − θ) = −sinθ',
      value: '−1/3',
      ok: false,
      verdict: 'C 选项写成 1/3，错误'
    }
  }
  return {
    targetDeg: 180 - th,
    target: 'π − θ（即 2π/3 + x）',
    relation: 'sin(2π/3 + x) = sin(π − θ) = sinθ',
    value: '1/3',
    ok: true,
    verdict: 'D 正确'
  }
})
const xfSteps = [
  '① 设 θ = π/3 − x，则 sinθ = 1/3。由 0 < x < π/2 得 −π/6 < θ < π/3；又 sinθ > 0，所以 0 < θ < π/3，cosθ = √(1 − 1/9) = 2√2/3。',
  '② A：cos(π/3 − x) = cosθ = 2√2/3 ≠ −2√2/3，A 错误。',
  '③ B：π/6 + x = π/2 − θ，所以 sin(π/6 + x) = sin(π/2 − θ) = cosθ = 2√2/3，B 正确。',
  '④ C：7π/6 + x = π + (π/6 + x) = π + (π/2 − θ)，cos(7π/6 + x) = −cos(π/2 − θ) = −sinθ = −1/3 ≠ 1/3，C 错误。',
  '⑤ D：2π/3 + x = π − (π/3 − x) = π − θ，所以 sin(2π/3 + x) = sinθ = 1/3，D 正确。答案 BD。方法：先找已知角与目标角的和差关系（互余、互补、相差 π 等），再整体代换。'
]
function setXfStep(i: number) {
  const s = Math.max(0, Math.min(xfSteps.length - 1, i))
  xfStep.value = s
  xfFocus.value = XF_FOCUS_BY_STEP[s]
}
function xfPt(deg: number, r = XF_R) {
  const rad = (deg * Math.PI) / 180
  return { x: XF_CX + r * Math.cos(rad), y: XF_CY - r * Math.sin(rad) }
}
function xfArc(deg: number, r: number) {
  const p = xfPt(deg, r)
  const large = deg > 180 ? 1 : 0
  return `M ${XF_CX + r} ${XF_CY} A ${r} ${r} 0 ${large} 0 ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
}
const xfPTheta = computed(() => xfPt(XF_THETA_DEG))
const xfPTarget = computed(() => xfPt(xfInfo.value.targetDeg))

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('induction-coach', tab.value, 5))
function onNarrationStart() {
  if (tab.value === 'simplify') {
    indStep.value = 0
    indAlphaDeg.value = 35
    indFactor.value = 'sin-pi-minus'
  } else {
    xfStep.value = 0
    xfFocus.value = 'A'
    xfSel.value = []
    xfChecked.value = false
  }
}
function onNarrationStep(step: number) {
  const s = Math.min(step, 4)
  if (tab.value === 'simplify') setIndStep(s)
  else setXfStep(s)
}
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">诱导公式 · 例题精讲</span>
      <span class="sub">公式化简求值、角的变换：单位圆变换、分步解析与语音讲解</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'simplify' }" @click="tab = 'simplify'">例 1 · 化简求值</button>
      <button :class="{ on: tab === 'angle-transform' }" @click="tab = 'angle-transform'">例 2 · 角的变换</button>
    </div>

    <NarrationButton :srcs="narrationSrcs" @start="onNarrationStart" @step="onNarrationStep" />

    <!-- ============ 例 1：化简求值 ============ -->
    <template v-if="tab === 'simplify'">
      <div class="qbox">
        <div class="qtitle">
          例 1 已知 f(α) = [sin(π − α)cos(2π − α)tan(π − α)]/[cos(−α − π)sin(π + α)]。<br />
          （1）化简 f(α)；<br />
          （2）若 sinα = 3/5，且 α∈(π/2, π)，求 f(α) 的值；<br />
          （3）若 f(α) = 2，求 sinαcosα 的值。
        </div>
      </div>

      <div class="formula">f(α) = [sinα·cosα·(−tanα)] / [(−cosα)(−sinα)] = −tanα</div>
      <div class="picks">
        <button v-for="f in indFactors" :key="f.key" :class="{ on: indFactor === f.key }" @click="indFactor = f.key">
          {{ f.label }}
        </button>
      </div>
      <svg viewBox="0 0 640 330" role="img" aria-label="诱导公式单位圆变换动画">
        <line :x1="IND_CX - IND_R - 28" :y1="IND_CY" :x2="IND_CX + IND_R + 34" :y2="IND_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="IND_CX" :y1="IND_CY + IND_R + 24" :x2="IND_CX" :y2="IND_CY - IND_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="IND_CX + IND_R + 38" :y="IND_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="IND_CX + 6" :y="IND_CY - IND_R - 26" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="IND_CX" :cy="IND_CY" :r="IND_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 角弧 -->
        <path :d="indArc(indAlphaDeg, 36)" fill="none" stroke="#60a5fa" stroke-width="2.5" />
        <path :d="indArc(indBetaDeg, 52)" fill="none" stroke="#f472b6" stroke-width="2.5" />
        <!-- 半径 -->
        <line :x1="IND_CX" :y1="IND_CY" :x2="indPAlpha.x" :y2="indPAlpha.y" stroke="#60a5fa" stroke-width="2.5" />
        <line :x1="IND_CX" :y1="IND_CY" :x2="indPBeta.x" :y2="indPBeta.y" stroke="#f472b6" stroke-width="2.5" />
        <!-- 对称辅助线 -->
        <line :x1="indPAlpha.x" :y1="indPAlpha.y" :x2="indPBeta.x" :y2="indPBeta.y" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <!-- 点 -->
        <circle :cx="indPAlpha.x" :cy="indPAlpha.y" r="6" fill="#60a5fa" />
        <circle :cx="indPBeta.x" :cy="indPBeta.y" r="6" fill="#f472b6" />
        <text :x="indPAlpha.x + 10" :y="indPAlpha.y - 8" font-size="12" font-weight="700" fill="#93c5fd">P(cosα, sinα)</text>
        <text :x="indPBeta.x - 10" :y="indPBeta.y - 8" text-anchor="end" font-size="12" font-weight="700" fill="#fbcfe8">P′</text>
        <text :x="IND_CX + 46" :y="IND_CY - 8" font-size="12" fill="#93c5fd">α = {{ indAlphaDeg.toFixed(1) }}°</text>
        <text :x="IND_CX + 58" :y="IND_CY - 34" font-size="12" fill="#fbcfe8">β = {{ indBetaDeg.toFixed(1) }}°</text>
        <!-- 右侧信息 -->
        <text x="364" y="50" font-size="14" font-weight="700" fill="#93c5fd">{{ indFactorInfo.label }}</text>
        <text x="364" y="80" font-size="14" font-weight="700" fill="#fbbf24">= {{ indFactorInfo.result }}</text>
        <text x="364" y="108" font-size="11.5" fill="#cbd5e1">{{ indFactorInfo.note }}</text>
        <text x="364" y="144" font-size="11.5" fill="#94a3b8">P(cosα, sinα)，α = {{ indAlphaDeg.toFixed(1) }}°</text>
        <text x="364" y="164" font-size="11.5" fill="#94a3b8">P′(cosβ, sinβ)，β = {{ indBetaDeg.toFixed(1) }}°</text>
        <text x="364" y="204" font-size="12" fill="#86efac">分子 = sinα·cosα·(−tanα) = −sin²α</text>
        <text x="364" y="228" font-size="12" fill="#86efac">分母 = (−cosα)(−sinα) = sinαcosα</text>
        <text x="364" y="258" font-size="14" font-weight="700" fill="#fbbf24">f(α) = −tanα</text>
        <text x="364" y="288" font-size="11" fill="#94a3b8">（2）f(α) = 3/4　（3）sinαcosα = −2/5</text>
      </svg>
      <div class="picks">
        <button @click="indAlphaDeg = 35">α = 35°（探索公式）</button>
        <button @click="indAlphaDeg = Number(((Math.PI - Math.asin(3 / 5)) * 180) / Math.PI); indFactor = 'sin-pi-minus'">第（2）问对应角</button>
        <button @click="indAlphaDeg = Number(180 - (Math.atan(2) * 180) / Math.PI); indFactor = 'tan-pi-minus'">第（3）问对应角</button>
      </div>
      <div class="sliders">
        <label><span>探索：α = {{ indAlphaDeg.toFixed(1) }}°</span><input v-model.number="indAlphaDeg" type="range" min="10" max="170" step="1" /></label>
      </div>

      <div class="readout">
        <span>当前公式：{{ indFactorInfo.label }} = {{ indFactorInfo.result }}</span>
        <span>P(cosα, sinα)：α = {{ indAlphaDeg.toFixed(1) }}°</span>
        <span>P′(cosβ, sinβ)：β = {{ indBetaDeg.toFixed(1) }}°</span>
        <span>化简结果 f(α) = −tanα</span>
        <span>（2）sinα = 3/5，α 在第二象限 ⇒ f(α) = 3/4</span>
        <span>（3）f(α) = 2 ⇒ tanα = −2 ⇒ sinαcosα = −2/5</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）f(α) = −tanα；（2）3/4；（3）−2/5。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）sin(π − α) = sinα，cos(2π − α) = cosα，tan(π − α) = −tanα；cos(−α − π) = cos(α + π) = −cosα，sin(π + α) = −sinα。所以 f(α) = [sinα·cosα·(−tanα)]/[−cosα·(−sinα)]，约去 cosα·sinα 得 f(α) = −tanα（sinαcosα ≠ 0）。<br />
          （2）sinα = 3/5，α∈(π/2, π) ⇒ cosα = −4/5 ⇒ tanα = −3/4，所以 f(α) = −tanα = 3/4。<br />
          （3）f(α) = 2 ⇒ −tanα = 2 ⇒ tanα = −2。所以 sinαcosα = (sinαcosα)/(sin²α + cos²α) = tanα/(1 + tan²α) = −2/(1 + 4) = −2/5。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in indSteps" :key="s" class="step" :class="{ active: i === indStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="indStep === 0" @click="setIndStep(indStep - 1)">上一步</button>
        <button :disabled="indStep >= indSteps.length - 1" @click="setIndStep(indStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>诱导公式化简：负角化正角、大角化小角、化到同名同角；分式约分前先注明 sinαcosα ≠ 0。已知 tanα 求 sinαcosα、sin²α、cos²α 等二次齐次式时，把分母看作 sin²α + cos²α = 1，再分子分母同除以 cos²α，化为 tanα 的式子，不必先求 sinα、cosα 的具体值。</span>
      </div>
    </template>

    <!-- ============ 例 2：角的变换 ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 2（多选）已知 sin(π/3 − x) = 1/3，且 0 &lt; x &lt; π/2，则以下正确的是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in xfOptions"
            :key="o.key"
            :class="{ on: xfSel.includes(o.key) }"
            @click="toggleXf(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!xfSel.length" @click="xfChecked = true">提交答案</button>
        </div>
        <div v-if="xfChecked" class="row" :class="xfOk ? 'ok' : 'bad'">
          <b>{{ xfOk ? '回答正确！答案 BD' : '再想一想：设整体角 θ = π/3 − x，把其余角都表示成 θ' }}</b>
          <span>π/6 + x = π/2 − θ；7π/6 + x = π + (π/2 − θ)；2π/3 + x = π − θ。</span>
        </div>
      </div>

      <div class="formula">设 θ = π/3 − x，则 sinθ = 1/3，0 &lt; θ &lt; π/3，cosθ = 2√2/3</div>
      <div class="picks">
        <button v-for="f in XF_FOCUSES" :key="f" :class="{ on: xfFocus === f }" @click="xfFocus = f">
          探索选项 {{ f }}
        </button>
      </div>
      <svg viewBox="0 0 640 330" role="img" aria-label="角的变换单位圆动画">
        <line :x1="XF_CX - XF_R - 28" :y1="XF_CY" :x2="XF_CX + XF_R + 34" :y2="XF_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="XF_CX" :y1="XF_CY + XF_R + 24" :x2="XF_CX" :y2="XF_CY - XF_R - 24" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="XF_CX + XF_R + 38" :y="XF_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="XF_CX + 6" :y="XF_CY - XF_R - 26" font-size="12" fill="#94a3b8">y</text>
        <circle :cx="XF_CX" :cy="XF_CY" :r="XF_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <!-- 角弧 -->
        <path :d="xfArc(XF_THETA_DEG, 35)" fill="none" stroke="#60a5fa" stroke-width="2.5" />
        <path :d="xfArc(xfInfo.targetDeg, 50)" fill="none" :stroke="xfInfo.ok ? '#34d399' : '#f472b6'" stroke-width="2.5" />
        <!-- 半径 -->
        <line :x1="XF_CX" :y1="XF_CY" :x2="xfPTheta.x" :y2="xfPTheta.y" stroke="#60a5fa" stroke-width="2.8" />
        <line :x1="XF_CX" :y1="XF_CY" :x2="xfPTarget.x" :y2="xfPTarget.y" :stroke="xfInfo.ok ? '#34d399' : '#f472b6'" stroke-width="2.8" />
        <circle :cx="xfPTheta.x" :cy="xfPTheta.y" r="6" fill="#60a5fa" />
        <circle :cx="xfPTarget.x" :cy="xfPTarget.y" r="6" :fill="xfInfo.ok ? '#34d399' : '#f472b6'" />
        <text :x="xfPTheta.x + 10" :y="xfPTheta.y + 4" font-size="12" font-weight="700" fill="#93c5fd">Pθ</text>
        <text :x="xfPTarget.x - 10" :y="xfPTarget.y - 8" text-anchor="end" font-size="12" font-weight="700" :fill="xfInfo.ok ? '#86efac' : '#fbcfe8'">P′</text>
        <text x="30" y="28" font-size="12" fill="#93c5fd">θ ≈ {{ XF_THETA_DEG.toFixed(1) }}°（sinθ = 1/3）</text>
        <!-- 右侧信息 -->
        <text x="364" y="46" font-size="13" font-weight="700" fill="#93c5fd">当前探索：选项 {{ xfFocus }} 对应角</text>
        <text x="364" y="76" font-size="13" font-weight="700" fill="#fbbf24">{{ xfInfo.target }}</text>
        <text x="364" y="104" font-size="11.5" fill="#cbd5e1">sinθ = 1/3，cosθ = 2√2/3</text>
        <text x="364" y="132" font-size="12.5" fill="#e2e8f0">{{ xfInfo.relation }}</text>
        <text x="364" y="162" font-size="14" font-weight="700" :fill="xfInfo.ok ? '#86efac' : '#fca5a5'">= {{ xfInfo.value }}　{{ xfInfo.ok ? '✓' : '✗' }}</text>
        <text x="364" y="194" font-size="12" :fill="xfInfo.ok ? '#86efac' : '#fca5a5'">{{ xfInfo.verdict }}</text>
        <text x="364" y="238" font-size="11" fill="#94a3b8">整体代换：把 π/3 − x 看成 θ；</text>
        <text x="364" y="258" font-size="11" fill="#94a3b8">π/6 + x = π/2 − θ（互余）</text>
        <text x="364" y="278" font-size="11" fill="#94a3b8">2π/3 + x = π − θ（互补）</text>
        <text x="364" y="298" font-size="11" fill="#94a3b8">7π/6 + x = π + (π/2 − θ)</text>
      </svg>

      <div class="readout">
        <span>θ = π/3 − x，θ∈(0, π/3)</span>
        <span>sinθ = 1/3</span>
        <span>cosθ = 2√2/3</span>
        <span :class="{ 'ok-text': xfInfo.ok }">选项 {{ xfFocus }}：{{ xfInfo.relation }} = {{ xfInfo.value }} {{ xfInfo.ok ? '✓' : '✗' }}</span>
        <span>选项 B：sin(π/6 + x) = cosθ = 2√2/3 ✓</span>
        <span>选项 D：sin(2π/3 + x) = sinθ = 1/3 ✓</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>BD</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          设 θ = π/3 − x，则 sinθ = 1/3。由 0 &lt; x &lt; π/2 得 −π/6 &lt; θ &lt; π/3，又 sinθ &gt; 0，所以 0 &lt; θ &lt; π/3，cosθ = √(1 − 1/9) = 2√2/3。<br />
          A：cos(π/3 − x) = cosθ = 2√2/3 ≠ −2√2/3，错误。<br />
          B：π/6 + x = π/2 − θ，sin(π/6 + x) = sin(π/2 − θ) = cosθ = 2√2/3，正确。<br />
          C：7π/6 + x = π + (π/6 + x) = π + (π/2 − θ)，cos(7π/6 + x) = −cos(π/2 − θ) = −sinθ = −1/3 ≠ 1/3，错误。<br />
          D：2π/3 + x = π − (π/3 − x) = π − θ，sin(2π/3 + x) = sin(π − θ) = sinθ = 1/3，正确。故选 BD。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in xfSteps" :key="s" class="step" :class="{ active: i === xfStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="xfStep === 0" @click="setXfStep(xfStep - 1)">上一步</button>
        <button :disabled="xfStep >= xfSteps.length - 1" @click="setXfStep(xfStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>“角的变换”是诱导公式求值的核心：把已知角和目标角都写成同一个整体角 θ 的表达式，观察两角互余（和为 π/2）、互补（和为 π）或相差 π、2π 的关系，再用诱导公式整体代换，不要急着展开或求 x。开方求 cosθ 时还要用角的范围确定符号。</span>
      </div>
    </template>

    <p class="note">
      通用思路：诱导公式“奇变偶不变，符号看象限”——先把角写成 k·π/2 ± α 的形式，k 为奇数函数名改变、k 为偶数函数名不变；再把 α 看成锐角，由原角所在象限判断符号。化简题先化同名同角，求值题优先做角的变换。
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
