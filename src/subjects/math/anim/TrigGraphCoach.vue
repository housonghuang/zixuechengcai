<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'

type Tab = 'range' | 'mono' | 'sym' | 'parity'
const tab = ref<Tab>('range')

interface OptionItem {
  key: string
  text: string
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}
/** 把 π 的系数 k 写成 −3π/4、π/2、2π/3、π/9 等形式 */
function piLabel(k: number): string {
  if (Math.abs(k) < 1e-9) return '0'
  const sign = k < 0 ? '−' : ''
  const a = Math.abs(k)
  for (let d = 1; d <= 48; d++) {
    const n = a * d
    if (Math.abs(n - Math.round(n)) < 1e-8) {
      const ni = Math.round(n)
      const g = gcd(ni, d)
      const nn = ni / g
      const dd = d / g
      return `${sign}${nn === 1 ? 'π' : nn + 'π'}${dd === 1 ? '' : `/${dd}`}`
    }
  }
  return `${k.toFixed(2)}π`
}
function fmt(n: number, digits = 2): string {
  const v = Number(n.toFixed(digits))
  return Object.is(v, -0) ? '0' : String(v)
}

/* ================= 例 1：值域与最值（整体代换） ================= */
const rangeOptions: OptionItem[] = [
  { key: 'A', text: '−1' },
  { key: 'B', text: '−√2/2' },
  { key: 'C', text: '−1/2' },
  { key: 'D', text: '0' }
]
const rangeSel = ref('')
const rangeChecked = ref(false)
const rangeOk = computed(() => rangeSel.value === 'B')
function pickRange(key: string) {
  rangeSel.value = key
  rangeChecked.value = false
}

const R_XMIN = -Math.PI / 4
const R_XMAX = (3 * Math.PI) / 4
const R_L = 54
const R_R = 600
const R_T = 34
const R_B = 206
const R_Y0 = 120
const R_YS = 62
const rPx = (x: number) => R_L + ((x - R_XMIN) / (R_XMAX - R_XMIN)) * (R_R - R_L)
const rPy = (y: number) => R_Y0 - y * R_YS
const rF = (x: number) => Math.sin(2 * x - Math.PI / 4)
const rangeCurve = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 160; i++) {
    const x = R_XMIN + ((R_XMAX - R_XMIN) * i) / 160
    pts.push(`${rPx(x).toFixed(1)},${rPy(rF(x)).toFixed(1)}`)
  }
  return pts.join(' ')
})
const rangeTicks = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]
const rangeIdx = ref(0)
const rangeX = computed(() => (rangeIdx.value * Math.PI) / 24)
const rangeInner = computed(() => 2 * rangeX.value - Math.PI / 4)
const rangeVal = computed(() => Math.sin(rangeInner.value))
const rangePlaying = ref(false)
let rangeRaf = 0
let rangeLast = 0
let rangeAcc = 0
function stopRange() {
  rangePlaying.value = false
  if (rangeRaf) cancelAnimationFrame(rangeRaf)
  rangeRaf = 0
  rangeLast = 0
  rangeAcc = 0
}
function rangeTick(now: number) {
  if (!rangePlaying.value) return
  if (!rangeLast) rangeLast = now
  rangeAcc += now - rangeLast
  rangeLast = now
  if (rangeAcc >= 150) {
    rangeAcc = 0
    rangeIdx.value = (rangeIdx.value + 1) % 13
  }
  rangeRaf = requestAnimationFrame(rangeTick)
}
function rangeToggle() {
  if (rangePlaying.value) {
    stopRange()
    return
  }
  rangePlaying.value = true
  rangeLast = 0
  rangeAcc = 0
  rangeRaf = requestAnimationFrame(rangeTick)
}
function rangeReset() {
  stopRange()
  rangeIdx.value = 0
}
const rangeSteps = [
  '① 由 x∈[0, π/2] 求整体角 t = 2x − π/4 的范围：t∈[−π/4, 3π/4]。',
  '② 结合 y = sin t 在 [−π/4, 3π/4] 上的图像：最小值在 t = −π/4 处取得，为 sin(−π/4) = −√2/2。',
  '③ t = −π/4 对应 2x − π/4 = −π/4，即 x = 0，在区间端点处取得最小值。',
  '④ 最大值在 t = π/2 处取得，为 1，此时 2x − π/4 = π/2，即 x = 3π/8（在区间内）。',
  '⑤ 所以 f(x) 在 [0, π/2] 上的最小值为 −√2/2，最大值为 1，选 B。'
]
const rangeStep = ref(0)

/* ================= 例 2：单调性与参数 ================= */
const monoOptions: OptionItem[] = [
  { key: 'A', text: '2/3' },
  { key: 'B', text: '3/4' },
  { key: 'C', text: '4/3' },
  { key: 'D', text: '3/2' }
]
const monoSel = ref('')
const monoChecked = ref(false)
const monoOk = computed(() => monoSel.value === 'C')
function pickMono(key: string) {
  monoSel.value = key
  monoChecked.value = false
}
const monoIdx = ref(16)
const monoOmega = computed(() => monoIdx.value / 12)
const monoPresets = [
  { idx: 8, label: 'ω = 2/3' },
  { idx: 9, label: 'ω = 3/4' },
  { idx: 16, label: 'ω = 4/3' },
  { idx: 18, label: 'ω = 3/2' }
]
const M_XMAX = (3 * Math.PI) / 4
const M_L = 54
const M_R = 600
const M_T = 34
const M_B = 210
const M_Y0 = 122
const M_YS = 42
const mPx = (x: number) => M_L + (x / M_XMAX) * (M_R - M_L)
const mPy = (y: number) => M_Y0 - y * M_YS
const mF = (x: number) => 2 * Math.cos(Math.PI / 3 - 2 * monoOmega.value * x)
const monoCurve = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 260; i++) {
    const x = (M_XMAX * i) / 260
    pts.push(`${mPx(x).toFixed(1)},${mPy(mF(x)).toFixed(1)}`)
  }
  return pts.join(' ')
})
const monoValid = computed(() => monoOmega.value >= 1 - 1e-6 && monoOmega.value <= 4 / 3 + 1e-6)
const monoStatus = computed(() => {
  if (monoValid.value) return '在 (π/6, π/2) 上单调递减 ✓'
  if (monoOmega.value < 1) return '区间内先增后减，不单调 ✗'
  return '区间内先减后增，不单调 ✗'
})
const monoT1 = computed(() => ((monoOmega.value - 1) * Math.PI) / 3)
const monoT2 = computed(() => (monoOmega.value - 1 / 3) * Math.PI)
const monoTicks = [Math.PI / 6, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]
const monoSteps = [
  '① 用诱导公式（余弦为偶函数）把系数化为正：f(x) = 2cos(π/3 − 2ωx) = 2cos(2ωx − π/3)。',
  '② 当 x∈(π/6, π/2) 时，整体角 t = 2ωx − π/3 ∈ ((ω−1)π/3, (ω−1/3)π)。',
  '③ y = 2cos t 的单调递减区间为 (2kπ, π + 2kπ)（k∈Z）；由 ω>0 只需落在 (0, π) 内。',
  '④ 需要区间 ((ω−1)π/3, (ω−1/3)π) ⊆ (0, π)，因此 (ω−1)/3 ≥ 0 且 ω − 1/3 ≤ 1。',
  '⑤ 解得 1 ≤ ω ≤ 4/3，所以 ω 的最大值为 4/3，选 C。'
]
const monoStep = ref(0)

/* ================= 例 3：周期、对称轴与求值（2023 全国乙卷） ================= */
const symOptions: OptionItem[] = [
  { key: 'A', text: '−√3/2' },
  { key: 'B', text: '−1/2' },
  { key: 'C', text: '1/2' },
  { key: 'D', text: '√3/2' }
]
const symSel = ref('')
const symChecked = ref(false)
const symOk = computed(() => symSel.value === 'D')
function pickSym(key: string) {
  symSel.value = key
  symChecked.value = false
}
const SYM_XMIN = -Math.PI / 2
const SYM_XMAX = (5 * Math.PI) / 6
const SYM_L = 54
const SYM_R = 600
const SYM_T = 36
const SYM_B = 204
const SYM_Y0 = 120
const SYM_YS = 58
const symPx = (x: number) => SYM_L + ((x - SYM_XMIN) / (SYM_XMAX - SYM_XMIN)) * (SYM_R - SYM_L)
const symPy = (y: number) => SYM_Y0 - y * SYM_YS
const symF = (x: number) => Math.sin(2 * x - (5 * Math.PI) / 6)
const symSamples = Array.from({ length: 161 }, (_, i) => {
  const x = SYM_XMIN + ((SYM_XMAX - SYM_XMIN) * i) / 160
  return { xp: symPx(x), yp: symPy(symF(x)) }
})
const symProgress = ref(1)
let symRaf = 0
function playSym() {
  if (symRaf) cancelAnimationFrame(symRaf)
  symProgress.value = 0
  const start = performance.now()
  const dur = 900
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / dur)
    symProgress.value = 1 - Math.pow(1 - k, 3)
    if (k < 1) symRaf = requestAnimationFrame(step)
    else symRaf = 0
  }
  symRaf = requestAnimationFrame(step)
}
const symPath = computed(() => {
  const count = Math.max(2, Math.ceil(symProgress.value * 160))
  return symSamples
    .slice(0, count + 1)
    .map((s, i) => `${i === 0 ? 'M' : 'L'} ${s.xp.toFixed(1)} ${s.yp.toFixed(1)}`)
    .join(' ')
})
const symReady = computed(() => symProgress.value > 0.82)
const symTicks = [0, Math.PI / 6, Math.PI / 2, (2 * Math.PI) / 3, (5 * Math.PI) / 6]
const symSteps = [
  '① 两条相邻对称轴 x = π/6 与 x = 2π/3 之间的距离为半个周期：T/2 = 2π/3 − π/6 = π/2，所以 T = π，ω = 2π/T = 2。',
  '② 因为 f(x) 在 (π/6, 2π/3) 上单调递增，且 x = π/6 是对称轴，所以 x = π/6 处取得最小值 −1。',
  '③ 代入 sin(2×π/6 + φ) = −1，得 π/3 + φ = −π/2 + 2kπ，即 φ = −5π/6 + 2kπ（k∈Z）；取 k = 0 得 φ = −5π/6。',
  '④ 所以 f(x) = sin(2x − 5π/6)，f(−5π/12) = sin(−5π/6 − 5π/6) = sin(−5π/3) = sin(π/3) = √3/2。',
  '⑤ 故选 D。'
]
const symStep = ref(0)

/* ================= 例 4：奇偶性与参数 φ ================= */
const parityOptions: OptionItem[] = [
  { key: 'A', text: 'π' },
  { key: 'B', text: 'π/2' },
  { key: 'C', text: 'π/4' },
  { key: 'D', text: 'π/8' }
]
const paritySel = ref('')
const parityChecked = ref(false)
const parityOk = computed(() => paritySel.value === 'B')
function pickParity(key: string) {
  paritySel.value = key
  parityChecked.value = false
}
const parityStep = ref(0)
const parityPhi = computed(() => (parityStep.value * Math.PI) / 12)
const parityPhiLabel = computed(() => piLabel(parityStep.value / 12))
const parityType = computed(() => {
  const s = parityStep.value % 24
  if (s % 12 === 0) {
    return {
      label: '奇函数',
      ok: true,
      note: '图象关于原点对称，满足 f(−x) = −f(x)'
    }
  }
  if (s % 12 === 6) {
    return {
      label: '偶函数',
      ok: true,
      note: '图象关于 y 轴对称，满足 f(−x) = f(x)'
    }
  }
  return {
    label: '非奇非偶函数',
    ok: false,
    note: '图象既不关于原点对称，也不关于 y 轴对称'
  }
})
const parityPlaying = ref(false)
let parityRaf = 0
let parityLast = 0
let parityAcc = 0
function stopParity() {
  parityPlaying.value = false
  if (parityRaf) cancelAnimationFrame(parityRaf)
  parityRaf = 0
  parityLast = 0
  parityAcc = 0
}
function parityTick(now: number) {
  if (!parityPlaying.value) return
  if (!parityLast) parityLast = now
  parityAcc += now - parityLast
  parityLast = now
  if (parityAcc >= 180) {
    parityAcc = 0
    parityStep.value = (parityStep.value + 1) % 24
  }
  parityRaf = requestAnimationFrame(parityTick)
}
function parityToggle() {
  if (parityPlaying.value) {
    stopParity()
    return
  }
  parityPlaying.value = true
  parityLast = 0
  parityAcc = 0
  parityRaf = requestAnimationFrame(parityTick)
}
const parityPresets = [
  { step: 0, label: 'φ = 0' },
  { step: 3, label: 'φ = π/4' },
  { step: 6, label: 'φ = π/2' },
  { step: 12, label: 'φ = π' },
  { step: 18, label: 'φ = 3π/2' }
]
function parityPreset(step: number) {
  stopParity()
  parityStep.value = step
}
const P_XMIN = -Math.PI
const P_XMAX = Math.PI
const P_L = 54
const P_R = 600
const P_T = 34
const P_B = 206
const P_Y0 = 120
const P_YS = 62
const pPx = (x: number) => P_L + ((x - P_XMIN) / (P_XMAX - P_XMIN)) * (P_R - P_L)
const pPy = (y: number) => P_Y0 - y * P_YS
const pF = (x: number) => Math.sin(2 * x + parityPhi.value)
const parityCurve = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 240; i++) {
    const x = P_XMIN + ((P_XMAX - P_XMIN) * i) / 240
    pts.push(`${pPx(x).toFixed(1)},${pPy(pF(x)).toFixed(1)}`)
  }
  return pts.join(' ')
})
const parityTicks = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]
const paritySteps = [
  '① f(x) = sin(2x + φ) 为偶函数 ⇔ 对任意 x 都有 f(−x) = f(x)。',
  '② 展开：sin(−2x + φ) = sin(2x + φ)，即 −sin2x·cosφ + cos2x·sinφ = sin2x·cosφ + cos2x·sinφ。',
  '③ 化简得 2sin2x·cosφ = 0 对任意 x 恒成立，所以 cosφ = 0，即 φ = π/2 + kπ（k∈Z）。',
  '④ 取 k = 0 得最小正数 φ = π/2；此时 f(x) = sin(2x + π/2) = cos2x，确为偶函数。',
  '⑤ 故选 B。'
]
const parityStepIdx = ref(0)

function stopAll() {
  stopRange()
  if (symRaf) {
    cancelAnimationFrame(symRaf)
    symRaf = 0
  }
  stopParity()
}

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('trig-graph', tab.value, 5))
function onNarrationStart() {
  if (tab.value === 'range') {
    rangeStep.value = 0
    stopRange()
    rangeIdx.value = 0
  } else if (tab.value === 'mono') {
    monoStep.value = 0
    monoIdx.value = 8
  } else if (tab.value === 'sym') {
    symStep.value = 0
    playSym()
  } else {
    parityStepIdx.value = 0
    stopParity()
    parityStep.value = 3
  }
}
function onNarrationStep(step: number) {
  const s = Math.min(step, 4)
  if (tab.value === 'range') {
    rangeStep.value = s
    stopRange()
    rangeIdx.value = [0, 0, 0, 9, 9][s]
  } else if (tab.value === 'mono') {
    monoStep.value = s
    monoIdx.value = s <= 2 ? 8 : 16
  } else if (tab.value === 'sym') {
    symStep.value = s
    if (s === 0) playSym()
  } else {
    parityStepIdx.value = s
    stopParity()
    parityStep.value = [3, 0, 6, 6, 6][s]
  }
}
watch(tab, (t) => {
  stopAll()
  if (t === 'sym') playSym()
})
onBeforeUnmount(() => {
  stopAll()
})
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">三角函数的图像与性质 · 例题精讲</span>
      <span class="sub">图像动画、整体代换、单调性、周期对称与奇偶性，逐步拆解典型例题</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'range' }" @click="tab = 'range'">例 1 · 值域与最值</button>
      <button :class="{ on: tab === 'mono' }" @click="tab = 'mono'">例 2 · 单调性与参数</button>
      <button :class="{ on: tab === 'sym' }" @click="tab = 'sym'">例 3 · 周期与对称轴</button>
      <button :class="{ on: tab === 'parity' }" @click="tab = 'parity'">例 4 · 奇偶性与 φ</button>
    </div>

    <NarrationButton :srcs="narrationSrcs" @start="onNarrationStart" @step="onNarrationStep" />

    <!-- ============ 例 1 ============ -->
    <template v-if="tab === 'range'">
      <div class="qbox">
        <div class="qtitle">
          例 1（整体代换求值域）函数 f(x) = sin(2x − π/4) 在区间 [0, π/2] 上的最小值为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in rangeOptions"
            :key="o.key"
            :class="{ on: rangeSel === o.key }"
            @click="pickRange(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!rangeSel" @click="rangeChecked = true">提交答案</button>
        </div>
        <div v-if="rangeChecked" class="row" :class="rangeOk ? 'ok' : 'bad'">
          <b>{{ rangeOk ? '回答正确！答案 B（最小值 −√2/2，最大值 1）' : '再想一想：先求整体角 t = 2x − π/4 的范围' }}</b>
          <span>x∈[0, π/2] ⇒ t = 2x − π/4∈[−π/4, 3π/4]，结合 y = sin t 的图像求最值。</span>
        </div>
      </div>

      <div class="formula">f(x) = sin(2x − π/4)，考察区间 x∈[0, π/2]</div>
      <svg viewBox="0 0 640 240" role="img" aria-label="例1 正弦型函数值域图像">
        <defs>
          <marker id="trg-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>
        <!-- 考察区间高亮 -->
        <rect
          :x="rPx(0)"
          :y="R_T"
          :width="rPx(Math.PI / 2) - rPx(0)"
          :height="R_B - R_T"
          fill="#3b82f6"
          opacity="0.14"
        />
        <line :x1="rPx(0)" :y1="R_T" :x2="rPx(0)" :y2="R_B" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="5 4" />
        <line :x1="rPx(Math.PI / 2)" :y1="R_T" :x2="rPx(Math.PI / 2)" :y2="R_B" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="5 4" />
        <text :x="(rPx(0) + rPx(Math.PI / 2)) / 2" y="26" text-anchor="middle" font-size="11" fill="#93c5fd">
          考察区间 [0, π/2]
        </text>
        <!-- 坐标轴 -->
        <line :x1="R_L - 12" :y1="R_Y0" :x2="R_R + 16" :y2="R_Y0" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-1)" />
        <line :x1="R_L" :y1="R_B + 6" :x2="R_L" :y2="R_T - 10" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-1)" />
        <text :x="R_L - 8" :y="R_Y0 + 16" text-anchor="end" font-size="11" fill="#94a3b8">O</text>
        <g v-for="t in rangeTicks" :key="'rt' + t">
          <line :x1="rPx(t)" :y1="R_Y0 - 4" :x2="rPx(t)" :y2="R_Y0 + 4" stroke="#64748b" />
          <text :x="rPx(t)" :y="R_Y0 + 18" text-anchor="middle" font-size="11" fill="#94a3b8">{{ piLabel(t / Math.PI) }}</text>
        </g>
        <line :x1="R_L - 5" :y1="rPy(1)" :x2="R_L" :y2="rPy(1)" stroke="#64748b" />
        <line :x1="R_L - 5" :y1="rPy(-1)" :x2="R_L" :y2="rPy(-1)" stroke="#64748b" />
        <text :x="R_L - 8" :y="rPy(1) + 4" text-anchor="end" font-size="11" fill="#94a3b8">1</text>
        <text :x="R_L - 8" :y="rPy(-1) + 4" text-anchor="end" font-size="11" fill="#94a3b8">−1</text>

        <!-- 曲线 -->
        <polyline :points="rangeCurve" fill="none" stroke="#60a5fa" stroke-width="3" />
        <!-- 最值点 -->
        <circle :cx="rPx(0)" :cy="rPy(-Math.SQRT1_2)" r="5" fill="#fbbf24" />
        <text :x="rPx(0) + 8" :y="rPy(-Math.SQRT1_2) + 22" font-size="11" fill="#fbbf24">最小值 −√2/2（x = 0）</text>
        <circle :cx="rPx((3 * Math.PI) / 8)" :cy="rPy(1)" r="5" fill="#34d399" />
        <text :x="rPx((3 * Math.PI) / 8) + 6" :y="rPy(1) - 10" font-size="11" fill="#86efac">最大值 1（x = 3π/8）</text>
        <!-- 动点 -->
        <line :x1="rPx(rangeX)" :y1="R_Y0" :x2="rPx(rangeX)" :y2="rPy(rangeVal)" stroke="#f97316" stroke-width="1.5" stroke-dasharray="4 4" />
        <circle :cx="rPx(rangeX)" :cy="rPy(rangeVal)" r="5.5" fill="#f97316" />
      </svg>
      <div class="readout">
        <span>x = {{ piLabel(rangeX / Math.PI) }}</span>
        <span>t = 2x − π/4 = {{ piLabel(rangeInner / Math.PI) }}</span>
        <span>f(x) = sin t = {{ fmt(rangeVal) }}</span>
        <span v-if="rangeIdx === 0">t = −π/4：最小值 −√2/2</span>
        <span v-else-if="rangeIdx === 9">t = π/2：最大值 1</span>
      </div>
      <div class="picks">
        <button @click="rangeToggle">{{ rangePlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="rangeReset">↺ 重置</button>
      </div>
      <div class="sliders">
        <label><span>动点 x = {{ piLabel(rangeX / Math.PI) }}</span><input v-model.number="rangeIdx" type="range" min="0" max="12" step="1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>B（最小值 −√2/2，最大值 1）</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>因为 x∈[0, π/2]，所以 t = 2x − π/4∈[−π/4, 3π/4]。结合 y = sin t 的图像：当 t = −π/4，即 x = 0 时取得最小值 −√2/2；当 t = π/2，即 x = 3π/8 时取得最大值 1。所以值域为 [−√2/2, 1]，最小值为 −√2/2，选 B。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in rangeSteps" :key="s" class="step" :class="{ active: i === rangeStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="rangeStep === 0" @click="rangeStep--">上一步</button>
        <button :disabled="rangeStep >= rangeSteps.length - 1" @click="rangeStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>形如 y = Asin(ωx + φ) 在给定区间上的值域（最值）：先由 x 的范围求出整体角 t = ωx + φ 的范围，再结合 y = sin t 的图像求最值；不能只把区间端点代入，必须检查区间内是否经过最高点或最低点。</span>
      </div>
    </template>

    <!-- ============ 例 2 ============ -->
    <template v-else-if="tab === 'mono'">
      <div class="qbox">
        <div class="qtitle">
          例 2（单调性与参数）若函数 f(x) = 2cos(π/3 − 2ωx)（ω &gt; 0）在区间 (π/6, π/2) 上单调递减，则 ω 的最大值为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in monoOptions"
            :key="o.key"
            :class="{ on: monoSel === o.key }"
            @click="pickMono(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!monoSel" @click="monoChecked = true">提交答案</button>
        </div>
        <div v-if="monoChecked" class="row" :class="monoOk ? 'ok' : 'bad'">
          <b>{{ monoOk ? '回答正确！答案 C（ω 的最大值为 4/3）' : '再想一想：把 2ωx − π/3 看成一个整体角 t' }}</b>
          <span>先化为 f(x) = 2cos(2ωx − π/3)，再让 t 的区间落在余弦的单调递减区间内。</span>
        </div>
      </div>

      <div class="formula">f(x) = 2cos(π/3 − 2ωx) = 2cos(2ωx − π/3)，当前 ω = {{ fmt(monoOmega) }}</div>
      <svg viewBox="0 0 640 240" role="img" aria-label="例2 单调性与参数图像">
        <defs>
          <marker id="trg-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>
        <rect
          :x="mPx(Math.PI / 6)"
          :y="M_T"
          :width="mPx(Math.PI / 2) - mPx(Math.PI / 6)"
          :height="M_B - M_T"
          fill="#3b82f6"
          opacity="0.14"
        />
        <line :x1="mPx(Math.PI / 6)" :y1="M_T" :x2="mPx(Math.PI / 6)" :y2="M_B" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="5 4" />
        <line :x1="mPx(Math.PI / 2)" :y1="M_T" :x2="mPx(Math.PI / 2)" :y2="M_B" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="5 4" />
        <text :x="(mPx(Math.PI / 6) + mPx(Math.PI / 2)) / 2" y="26" text-anchor="middle" font-size="11" fill="#93c5fd">
          考察区间 (π/6, π/2)
        </text>
        <line :x1="M_L - 12" :y1="M_Y0" :x2="M_R + 16" :y2="M_Y0" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-2)" />
        <line :x1="M_L" :y1="M_B + 6" :x2="M_L" :y2="M_T - 10" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-2)" />
        <text :x="M_L - 8" :y="M_Y0 + 16" text-anchor="end" font-size="11" fill="#94a3b8">O</text>
        <g v-for="t in monoTicks" :key="'mt' + t">
          <line :x1="mPx(t)" :y1="M_Y0 - 4" :x2="mPx(t)" :y2="M_Y0 + 4" stroke="#64748b" />
          <text :x="mPx(t)" :y="M_Y0 + 18" text-anchor="middle" font-size="11" fill="#94a3b8">{{ piLabel(t / Math.PI) }}</text>
        </g>
        <line :x1="M_L - 5" :y1="mPy(2)" :x2="M_L" :y2="mPy(2)" stroke="#64748b" />
        <line :x1="M_L - 5" :y1="mPy(-2)" :x2="M_L" :y2="mPy(-2)" stroke="#64748b" />
        <text :x="M_L - 8" :y="mPy(2) + 4" text-anchor="end" font-size="11" fill="#94a3b8">2</text>
        <text :x="M_L - 8" :y="mPy(-2) + 4" text-anchor="end" font-size="11" fill="#94a3b8">−2</text>
        <polyline :points="monoCurve" fill="none" stroke="#60a5fa" stroke-width="3" />
        <circle :cx="mPx(Math.PI / 6)" :cy="mPy(mF(Math.PI / 6))" r="4.5" fill="#fbbf24" />
        <circle :cx="mPx(Math.PI / 2)" :cy="mPy(mF(Math.PI / 2))" r="4.5" fill="#fbbf24" />
      </svg>
      <div class="readout">
        <span>ω = {{ fmt(monoOmega) }}</span>
        <span>t = 2ωx − π/3 ∈ ({{ piLabel(monoT1 / Math.PI) }}, {{ piLabel(monoT2 / Math.PI) }})</span>
        <span :class="{ 'ok-text': monoValid }">{{ monoStatus }}</span>
      </div>
      <div class="picks">
        <button v-for="p in monoPresets" :key="p.idx" :class="{ on: monoIdx === p.idx }" @click="monoIdx = p.idx">
          {{ p.label }}
        </button>
      </div>
      <div class="sliders">
        <label><span>ω = {{ fmt(monoOmega) }}</span><input v-model.number="monoIdx" type="range" min="5" max="22" step="1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>C（ω 的最大值为 4/3）</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>因为余弦函数是偶函数，所以 f(x) = 2cos(π/3 − 2ωx) = 2cos(2ωx − π/3)。当 x∈(π/6, π/2) 时，整体角 t = 2ωx − π/3∈((ω−1)π/3, (ω−1/3)π)。y = 2cos t 的单调递减区间是 (2kπ, π + 2kπ)（k∈Z）。由 ω &gt; 0 及区间长度可知只需让该区间包含于 (0, π)：于是 (ω−1)/3 ≥ 0 且 ω − 1/3 ≤ 1，解得 1 ≤ ω ≤ 4/3。所以 ω 的最大值为 4/3，选 C。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in monoSteps" :key="s" class="step" :class="{ active: i === monoStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="monoStep === 0" @click="monoStep--">上一步</button>
        <button :disabled="monoStep >= monoSteps.length - 1" @click="monoStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>已知三角函数在给定区间上的单调性求参数范围：先利用诱导公式把 x 的系数化为正，再将 ωx + φ 视为整体角 t，由 x 的范围写出 t 的范围；然后让 t 的区间包含于相应的单调区间（子集法），列不等式组求解；也可结合周期性（区间端点到对称中心/对称轴的距离）检验。</span>
      </div>
    </template>

    <!-- ============ 例 3 ============ -->
    <template v-else-if="tab === 'sym'">
      <div class="qbox">
        <div class="qtitle">
          例 3（2023 全国乙卷）已知函数 f(x) = sin(ωx + φ) 在区间 (π/6, 2π/3) 单调递增，直线 x = π/6 和 x = 2π/3 为函数 y = f(x) 的图象的两条对称轴，则 f(−5π/12) =（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in symOptions"
            :key="o.key"
            :class="{ on: symSel === o.key }"
            @click="pickSym(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!symSel" @click="symChecked = true">提交答案</button>
          <button @click="playSym">▶ 重播图像</button>
        </div>
        <div v-if="symChecked" class="row" :class="symOk ? 'ok' : 'bad'">
          <b>{{ symOk ? '回答正确！答案 D（√3/2）' : '再想一想：两条相邻对称轴之间的距离是半个周期' }}</b>
          <span>相邻对称轴 x = π/6 与 x = 2π/3 的距离为 T/2，由此求 T 和 ω。</span>
        </div>
      </div>

      <div class="formula">相邻对称轴间距离 = T/2；f(x) = sin(2x − 5π/6)</div>
      <svg viewBox="0 0 640 238" role="img" aria-label="例3 周期对称轴与求值图像">
        <defs>
          <marker id="trg-arrow-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>
        <rect
          :x="symPx(Math.PI / 6)"
          :y="SYM_T"
          :width="symPx((2 * Math.PI) / 3) - symPx(Math.PI / 6)"
          :height="SYM_B - SYM_T"
          fill="#3b82f6"
          opacity="0.14"
        />
        <line :x1="symPx(Math.PI / 6)" :y1="SYM_T" :x2="symPx(Math.PI / 6)" :y2="SYM_B" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 4" />
        <line :x1="symPx((2 * Math.PI) / 3)" :y1="SYM_T" :x2="symPx((2 * Math.PI) / 3)" :y2="SYM_B" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 4" />
        <text :x="symPx(Math.PI / 6)" y="26" text-anchor="middle" font-size="11" fill="#fbbf24">x = π/6（最低点）</text>
        <text :x="symPx((2 * Math.PI) / 3)" y="26" text-anchor="middle" font-size="11" fill="#fbbf24">x = 2π/3（最高点）</text>
        <text
          :x="(symPx(Math.PI / 6) + symPx((2 * Math.PI) / 3)) / 2"
          y="48"
          text-anchor="middle"
          font-size="11"
          fill="#93c5fd"
        >
          在 (π/6, 2π/3) 上单调递增
        </text>
        <line :x1="SYM_L - 12" :y1="SYM_Y0" :x2="SYM_R + 16" :y2="SYM_Y0" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-3)" />
        <line :x1="SYM_L" :y1="SYM_B + 6" :x2="SYM_L" :y2="SYM_T - 10" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-3)" />
        <text :x="SYM_L - 8" :y="SYM_Y0 + 16" text-anchor="end" font-size="11" fill="#94a3b8">O</text>
        <g v-for="t in symTicks" :key="'st' + t">
          <line :x1="symPx(t)" :y1="SYM_Y0 - 4" :x2="symPx(t)" :y2="SYM_Y0 + 4" stroke="#64748b" />
          <text :x="symPx(t)" :y="SYM_Y0 + 18" text-anchor="middle" font-size="11" fill="#94a3b8">{{ piLabel(t / Math.PI) }}</text>
        </g>
        <line :x1="SYM_L - 5" :y1="symPy(1)" :x2="SYM_L" :y2="symPy(1)" stroke="#64748b" />
        <line :x1="SYM_L - 5" :y1="symPy(-1)" :x2="SYM_L" :y2="symPy(-1)" stroke="#64748b" />
        <text :x="SYM_L - 8" :y="symPy(1) + 4" text-anchor="end" font-size="11" fill="#94a3b8">1</text>
        <text :x="SYM_L - 8" :y="symPy(-1) + 4" text-anchor="end" font-size="11" fill="#94a3b8">−1</text>

        <path :d="symPath" fill="none" stroke="#60a5fa" stroke-width="3" />
        <template v-if="symReady">
          <circle :cx="symPx(Math.PI / 6)" :cy="symPy(-1)" r="5" fill="#fbbf24" />
          <circle :cx="symPx((2 * Math.PI) / 3)" :cy="symPy(1)" r="5" fill="#fbbf24" />
          <line
            :x1="symPx(-5 * Math.PI / 12)"
            :y1="SYM_Y0"
            :x2="symPx(-5 * Math.PI / 12)"
            :y2="symPy(Math.sqrt(3) / 2)"
            stroke="#f97316"
            stroke-width="1.5"
            stroke-dasharray="4 4"
          />
          <circle :cx="symPx(-5 * Math.PI / 12)" :cy="symPy(Math.sqrt(3) / 2)" r="5.5" fill="#f97316" />
          <text :x="symPx(-5 * Math.PI / 12) + 10" :y="symPy(Math.sqrt(3) / 2) - 12" font-size="11" fill="#fb923c">
            f(−5π/12) = √3/2
          </text>
        </template>
      </svg>
      <div class="readout">
        <span>x = π/6：f = −1（对称轴，最低点）</span>
        <span>x = 2π/3：f = 1（对称轴，最高点）</span>
        <span>T = 2×(2π/3 − π/6) = π，ω = 2</span>
        <span>φ = −5π/6（取 k = 0）</span>
        <span>f(−5π/12) = sin(π/3) = √3/2</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>D（√3/2）</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>相邻两条对称轴之间的距离为半个周期，所以 T/2 = 2π/3 − π/6 = π/2，T = π，ω = 2π/T = 2。因为 f(x) 在 (π/6, 2π/3) 上单调递增，且 x = π/6、x = 2π/3 是对称轴，所以 x = π/6 处取最小值 −1：sin(2×π/6 + φ) = −1，即 π/3 + φ = −π/2 + 2kπ，φ = −5π/6 + 2kπ（k∈Z）；取 k = 0 得 φ = −5π/6。所以 f(x) = sin(2x − 5π/6)，f(−5π/12) = sin(−5π/6 − 5π/6) = sin(−5π/3) = sin(π/3) = √3/2，选 D。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in symSteps" :key="s" class="step" :class="{ active: i === symStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="symStep === 0" @click="symStep--">上一步</button>
        <button :disabled="symStep >= symSteps.length - 1" @click="symStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>正弦、余弦曲线相邻两条对称轴（或相邻两个对称中心）之间的距离是半个周期 T/2，相邻对称中心与对称轴之间的距离是 T/4。已知对称轴与单调性求解析式时：先由对称轴间距求 T、ω；再根据单调增（减）判断对称轴处是最高点还是最低点，列 ωx + φ = π/2 + 2kπ 或 −π/2 + 2kπ 求 φ；最后用诱导公式求目标函数值。</span>
      </div>
    </template>

    <!-- ============ 例 4 ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 4（奇偶性与参数）使函数 f(x) = sin(2x + φ) 为偶函数的最小正数 φ 为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in parityOptions"
            :key="o.key"
            :class="{ on: paritySel === o.key }"
            @click="pickParity(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!paritySel" @click="parityChecked = true">提交答案</button>
          <button @click="parityToggle">{{ parityPlaying ? '⏸ 暂停' : '▶ 演示 φ 变化' }}</button>
        </div>
        <div v-if="parityChecked" class="row" :class="parityOk ? 'ok' : 'bad'">
          <b>{{ parityOk ? '回答正确！答案 B（φ = π/2）' : '再想一想：偶函数图象关于 y 轴对称，x = 0 处取最值' }}</b>
          <span>f(x) = sin(2x + φ) 为偶函数 ⇔ 对任意 x 有 f(−x) = f(x)，也可令 x = 0 时 sinφ = ±1。</span>
        </div>
      </div>

      <div class="formula">f(x) = sin(2x + φ)，当前 φ = {{ parityPhiLabel }}，类型：{{ parityType.label }}</div>
      <svg viewBox="0 0 640 240" role="img" aria-label="例4 奇偶性参数图像">
        <defs>
          <marker id="trg-arrow-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>
        <line :x1="P_L - 12" :y1="P_Y0" :x2="P_R + 16" :y2="P_Y0" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-4)" />
        <line :x1="P_L" :y1="P_B + 6" :x2="P_L" :y2="P_T - 10" stroke="#94a3b8" stroke-width="2" marker-end="url(#trg-arrow-4)" />
        <line :x1="pPx(0)" :y1="P_T" :x2="pPx(0)" :y2="P_B" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 4" />
        <text :x="pPx(0)" y="26" text-anchor="middle" font-size="11" fill="#fbbf24">y 轴（x = 0）</text>
        <text :x="P_L - 8" :y="P_Y0 + 16" text-anchor="end" font-size="11" fill="#94a3b8">O</text>
        <g v-for="t in parityTicks" :key="'pt' + t">
          <line :x1="pPx(t)" :y1="P_Y0 - 4" :x2="pPx(t)" :y2="P_Y0 + 4" stroke="#64748b" />
          <text :x="pPx(t)" :y="P_Y0 + 18" text-anchor="middle" font-size="11" fill="#94a3b8">{{ piLabel(t / Math.PI) }}</text>
        </g>
        <line :x1="P_L - 5" :y1="pPy(1)" :x2="P_L" :y2="pPy(1)" stroke="#64748b" />
        <line :x1="P_L - 5" :y1="pPy(-1)" :x2="P_L" :y2="pPy(-1)" stroke="#64748b" />
        <text :x="P_L - 8" :y="pPy(1) + 4" text-anchor="end" font-size="11" fill="#94a3b8">1</text>
        <text :x="P_L - 8" :y="pPy(-1) + 4" text-anchor="end" font-size="11" fill="#94a3b8">−1</text>

        <polyline :points="parityCurve" fill="none" stroke="#60a5fa" stroke-width="3" />
        <circle :cx="pPx(0)" :cy="pPy(Math.sin(parityPhi))" r="5.5" fill="#fbbf24" />
        <text :x="pPx(0) + 10" :y="pPy(Math.sin(parityPhi)) + 4" font-size="11" fill="#fbbf24">
          f(0) = sinφ = {{ fmt(Math.sin(parityPhi)) }}
        </text>
      </svg>
      <div class="readout">
        <span>φ = {{ parityPhiLabel }}</span>
        <span :class="{ 'ok-text': parityType.ok }">{{ parityType.label }}</span>
        <span>{{ parityType.note }}</span>
        <span>f(0) = sinφ = {{ fmt(Math.sin(parityPhi)) }}</span>
      </div>
      <div class="picks">
        <button v-for="p in parityPresets" :key="p.step" :class="{ on: parityStep === p.step }" @click="parityPreset(p.step)">
          {{ p.label }}
        </button>
        <button @click="parityPreset(0)">↺ 重置</button>
      </div>
      <div class="sliders">
        <label><span>φ = {{ parityPhiLabel }}</span><input v-model.number="parityStep" type="range" min="0" max="24" step="1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>B（φ = π/2）</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>若 f(x) = sin(2x + φ) 为偶函数，则对任意 x 都有 f(−x) = f(x)，即 sin(−2x + φ) = sin(2x + φ)。展开得 −sin2x·cosφ + cos2x·sinφ = sin2x·cosφ + cos2x·sinφ，化简得 2sin2x·cosφ = 0 对任意 x 恒成立，所以 cosφ = 0，φ = π/2 + kπ（k∈Z）。取 k = 0 得最小正数 φ = π/2；此时 f(x) = sin(2x + π/2) = cos2x，是偶函数，选 B。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in paritySteps" :key="s" class="step" :class="{ active: i === parityStepIdx }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="parityStepIdx === 0" @click="parityStepIdx--">上一步</button>
        <button :disabled="parityStepIdx >= paritySteps.length - 1" @click="parityStepIdx++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>对 f(x) = Asin(ωx + φ)（A &gt; 0，ω &gt; 0）：f(x) 为奇函数 ⇔ φ = kπ；f(x) 为偶函数 ⇔ φ = π/2 + kπ（k∈Z）。也可用特殊点快速判断：奇函数 f(0) = 0；偶函数在 x = 0 处取最值，即 |f(0)| = A。判断奇偶性前要先用诱导公式化简解析式，并先看定义域是否关于原点对称。</span>
      </div>
    </template>

    <p class="note">
      通用思路：三角函数图像与性质问题，先化简解析式（诱导公式、和差角、二倍角等），再把 ωx + φ 看成整体角 t；求值域先定 t 的范围，求单调区间先看 t 所在单调区间，求对称轴/中心令 t 等于相应特殊角，求参数则把已知区间或对称关系转化为子集、周期或端点条件。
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
  font-size: 16px;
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
