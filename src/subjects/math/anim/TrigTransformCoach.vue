<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { fmt, fmtPi, makePiTicks } from './graphTicks'

type Tab = 'params' | 'shift' | 'graph' | 'range' | 'omega' | 'sym'
const tab = ref<Tab>('params')

interface OptionItem {
  key: string
  text: string
}
interface Quiz {
  options: OptionItem[]
  answer: string
  wrongTip: string
  rightTip: string
  sel: string
  checked: boolean
}

function makeQuiz(
  options: OptionItem[],
  answer: string,
  wrongTip: string,
  rightTip: string
): Quiz {
  return reactive({ options, answer, wrongTip, rightTip, sel: '', checked: false })
}
function pickQuiz(q: Quiz, key: string) {
  q.sel = key
  q.checked = false
}

const W = 640
const H = 240
const L = 52
const R = 612
const TOP = 24
const BOTTOM = 214
const CY = 126
const SY = 30

function px(x: number, xmin: number, xmax: number) {
  return L + ((x - xmin) / (xmax - xmin)) * (R - L)
}
function py(y: number) {
  return CY - y * SY
}
function curve(fn: (x: number) => number, xmin: number, xmax: number) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 420; i++) {
    const x = xmin + ((xmax - xmin) * i) / 420
    const y = fn(x)
    const sy = py(y)
    if (!Number.isFinite(y) || sy < TOP || sy > BOTTOM) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x, xmin, xmax).toFixed(1)} ${sy.toFixed(1)} `
    pen = true
  }
  return d
}
function xTicks(xmin: number, xmax: number, den = 2) {
  return makePiTicks(xmin, xmax, den).map((v) => ({ v, x: px(v, xmin, xmax) }))
}
const Y_TICKS = [-3, -2, -1, 1, 2, 3]

/* ================= 例 1：参数与图像变换 ================= */
const pa = ref(2)
const po = ref(2)
const pphiStep = ref(4)
const pphi = computed(() => (pphiStep.value * Math.PI) / 12)
const P_XMIN = -2 * Math.PI
const P_XMAX = 2 * Math.PI
const paramsBase = computed(() => curve((x) => Math.sin(x), P_XMIN, P_XMAX))
const paramsCurve = computed(() =>
  curve((x) => pa.value * Math.sin(po.value * x + pphi.value), P_XMIN, P_XMAX)
)
const paramsTicks = computed(() => xTicks(P_XMIN, P_XMAX, 2))
const paramsQuiz = makeQuiz(
  [
    { key: 'A', text: '振幅 2，周期 π，初相 π/3' },
    { key: 'B', text: '振幅 2，周期 2π，初相 π/3' },
    { key: 'C', text: '振幅 2，周期 π，初相 π/6' },
    { key: 'D', text: '振幅 1，周期 π，初相 π/3' }
  ],
  'A',
  '振幅看 A，周期看 T = 2π/ω，初相是 x = 0 时的相位 φ，不是平移量。',
  'f(x)=2sin(2x+π/3)：A=2，T=2π/2=π，初相 φ=π/3，选 A。'
)
const paramsSteps = [
  '① 一般式 y = A sin(ωx + φ)（A>0，ω>0）：振幅 A，最小正周期 T = 2π/ω，初相 φ。',
  '② 对 f(x)=2sin(2x+π/3)：A=2，ω=2，所以 T=2π/2=π，初相 φ=π/3。',
  '③ 先平移后伸缩：y=sin x 向左平移 π/3 得 y=sin(x+π/3)，再把横坐标缩短到原来的 1/2 得 y=sin(2x+π/3)，最后纵坐标伸长为原来的 2 倍。',
  '④ 先伸缩后平移：y=sin x 横坐标缩短到 1/2 得 y=sin2x，再向左平移 π/6（不是 π/3）得 y=sin(2x+π/3)，最后纵坐标伸长为 2 倍。',
  '⑤ 拖动滑杆改变 A、ω、φ，观察振幅、周期和图像左右移动；注意相位平移量除以 ω 才是 x 方向的平移量。'
]
function setParamsStep(i: number) {
  const s = Math.max(0, Math.min(paramsSteps.length - 1, i))
  pa.value = 2
  po.value = 2
  pphiStep.value = s <= 2 ? 4 : 4
  if (s === 3) pphiStep.value = 2
}

/* ================= 例 2：先伸缩后平移 ================= */
const shiftO = ref(2)
const shiftPhi = ref(-1)
const shiftPhiRad = computed(() => (shiftPhi.value * Math.PI) / 12)
const shiftXmin = -2 * Math.PI
const shiftXmax = 2 * Math.PI
const shiftBaseCurve = computed(() => curve((x) => Math.sin(x), shiftXmin, shiftXmax))
const shiftCurve = computed(() =>
  curve((x) => Math.sin(shiftO.value * x + shiftPhiRad.value), shiftXmin, shiftXmax)
)
const shiftTicks = computed(() => xTicks(shiftXmin, shiftXmax, 2))
const shiftReadout = computed(() => ({
  shift1: fmtPi(Math.abs(shiftPhiRad.value)),
  shift2: fmtPi(Math.abs(shiftPhiRad.value) / shiftO.value),
  dir: shiftPhiRad.value >= 0 ? '向左' : '向右'
}))
const shiftQuiz = makeQuiz(
  [
    { key: 'A', text: 'π/3' },
    { key: 'B', text: 'π/6' },
    { key: 'C', text: 'π/12' },
    { key: 'D', text: '2π/3' }
  ],
  'B',
  '先伸缩后平移是对 x 本身平移，平移量 = |φ|/ω，这里 |φ|/ω = (π/3)/2 = π/6。',
  'y=sin2x 向右平移 m 得 y=sin2(x−m)=sin(2x−π/3)，所以 2m=π/3，m=π/6。'
)
const shiftSteps = [
  '① 目标：由 y=sin x 得到 y=sin(2x−π/3)，其中 ω=2，φ=−π/3。',
  '② 先伸缩后平移：横坐标缩短到 1/2 得 y=sin2x；设向右平移 m，得 y=sin2(x−m)=sin(2x−2m)。',
  '③ 令 2m=π/3，得 m=π/6，所以先压缩再向右平移 π/6。',
  '④ 若先平移后伸缩：y=sin x 向右平移 π/3 得 y=sin(x−π/3)，再压缩横坐标到 1/2 得 y=sin(2x−π/3)，此时平移量是 π/3。',
  '⑤ 结论：两种顺序都能得到目标图像，但先伸缩后平移的平移量是 |φ|/ω；拖动滑杆观察两条曲线是否重合。'
]
function setShiftStep(i: number) {
  shiftO.value = 2
  shiftPhi.value = -1
  if (i >= 2) shiftPhi.value = -1
}

/* ================= 例 3：由图像求解析式 ================= */
const graphTarget = (x: number) => 2 * Math.sin(2 * x + Math.PI / 6)
const graphXmin = -Math.PI / 2
const graphXmax = Math.PI
const graphCurve = computed(() => curve(graphTarget, graphXmin, graphXmax))
const graphTicks = computed(() => xTicks(graphXmin, graphXmax, 2))
const graphMax = { x: Math.PI / 6, y: 2 }
const graphMin = { x: (2 * Math.PI) / 3, y: -2 }
const graphQuiz = makeQuiz(
  [
    { key: 'A', text: 'f(x)=2sin(2x+π/6)' },
    { key: 'B', text: 'f(x)=2sin(2x−π/6)' },
    { key: 'C', text: 'f(x)=2sin(x+π/6)' },
    { key: 'D', text: 'f(x)=2sin(2x+π/3)' }
  ],
  'A',
  '先由最高点与最低点之差求 A，再由 T/2 求 ω，最后代最高点求 φ 并检验。',
  'A=2，T/2=2π/3−π/6=π/2 ⇒ T=π ⇒ ω=2；2×π/6+φ=π/2+2kπ ⇒ φ=π/6，选 A。'
)
const graphSteps = [
  '① 最高点 (π/6,2)，最低点 (2π/3,−2)：A = (2−(−2))/2 = 2。',
  '② 相邻最高点与最低点的横坐标之差为半个周期：T/2 = 2π/3 − π/6 = π/2，所以 T = π，ω = 2π/T = 2。',
  '③ 代入最高点 (π/6,2)：2×(π/6)+φ = π/2 + 2kπ，得 φ = π/6 + 2kπ。',
  '④ 结合 |φ|<π/2 取 φ=π/6，所以 f(x)=2sin(2x+π/6)。',
  '⑤ 检验：x=0 时 f(0)=1，与图中 y 轴交点一致；最低点处 2×(2π/3)+π/6=3π/2，函数取 −2，正确。'
]
function setGraphStep(i: number) {
  graphStep.value = Math.max(0, Math.min(graphSteps.length - 1, i))
}
const graphStep = ref(0)

/* ================= 例 4：给定区间值域 ================= */
const rangeFn = (x: number) => 2 * Math.sin(2 * x + Math.PI / 6)
const rangeXmin = -Math.PI / 3
const rangeXmax = Math.PI / 2
const rangeAll = computed(() => curve(rangeFn, rangeXmin, rangeXmax))
const rangePart = computed(() => curve(rangeFn, 0, Math.PI / 2))
const rangeTicks = computed(() => xTicks(rangeXmin, rangeXmax, 4))
const rangeIdx = ref(9)
const rangeX = computed(() => (rangeIdx.value / 18) * (Math.PI / 2))
const rangeVal = computed(() => rangeFn(rangeX.value))
const rangeQuiz = makeQuiz(
  [
    { key: 'A', text: '[−1, 2]' },
    { key: 'B', text: '[−2, 2]' },
    { key: 'C', text: '[1, 2]' },
    { key: 'D', text: '[−1, 1]' }
  ],
  'A',
  '先求整体角 t=2x+π/6 的范围 [π/6,7π/6]，再结合 y=sin t 的图像，区间经过最高点 π/2，最大值是 2，最小值在 7π/6 处为 −1/2 乘 2 得 −1。',
  'x∈[0,π/2] ⇒ t∈[π/6,7π/6]；sin t∈[−1/2,1]，所以 f(x)∈[−1,2]。'
)
const rangeSteps = [
  '① 令 t=2x+π/6；由 x∈[0,π/2] 得 t∈[π/6,7π/6]。',
  '② 画出 y=sin t 在 [π/6,7π/6] 上的图像：t=π/2 时取最大值 1，t=7π/6 时取最小值 −1/2。',
  '③ 所以 f(x)=2sin t∈[−1,2]，最大值为 2（x=π/6），最小值为 −1（x=π/2）。',
  '④ 端点值：f(0)=2sin(π/6)=1，f(π/2)=2sin(7π/6)=−1；最大值在区间内部 x=π/6 处取得，不能只代端点。',
  '⑤ 拖动动点观察 f(x) 随 x 的变化，注意整体角超过 π/2 后函数开始下降。'
]
function setRangeStep(i: number) {
  const s = Math.max(0, Math.min(rangeSteps.length - 1, i))
  rangeIdx.value = [0, 6, 12, 18, 9][s]
}

/* ================= 例 5：零点个数与 ω 范围 ================= */
const omegaVal = ref(2.4)
const omegaFn = (x: number) => 2 * Math.sin(omegaVal.value * x + Math.PI / 6)
const omegaXmax = Math.PI
const omegaCurve = computed(() => curve(omegaFn, 0, omegaXmax))
const omegaTicks = computed(() => xTicks(0, omegaXmax, 2))
const omegaZeros = computed(() => {
  const out: number[] = []
  for (let k = 1; k <= 5; k++) {
    const x = (k * Math.PI - Math.PI / 6) / omegaVal.value
    if (x > 0 && x < Math.PI) out.push(x)
  }
  return out
})
const omegaQuiz = makeQuiz(
  [
    { key: 'A', text: '(11/6, 17/6]' },
    { key: 'B', text: '(11/6, 17/6)' },
    { key: 'C', text: '[11/6, 17/6]' },
    { key: 'D', text: '(5/6, 11/6]' }
  ],
  'A',
  '零点通式 x=(kπ−π/6)/ω；在 (0,π) 内恰有两个零点，需要第二个零点小于 π、第三个零点不小于 π（x=π 不属于开区间，所以第三个零点可以等于 π）。',
  '由 11π/(6ω)<π 得 ω>11/6；由 17π/(6ω)≥π 得 ω≤17/6，所以 ω∈(11/6,17/6]。'
)
const omegaSteps = [
  '① 令 2sin(ωx+π/6)=0，得 ωx+π/6=kπ（k∈Z），即 x=(kπ−π/6)/ω。',
  '② 在 (0,π) 内零点从 k=1 起依次为 x₁=5π/(6ω)，x₂=11π/(6ω)，x₃=17π/(6ω)，…。',
  '③ 恰有两个零点需 x₂<π 且 x₃≥π：由 11π/(6ω)<π 得 ω>11/6；由 17π/(6ω)≥π 得 ω≤17/6。',
  '④ 注意到区间 (0,π) 是开区间，x₃=π 时不算零点，所以 ω=17/6 可取，而 ω=11/6 时 x₂=π 不在区间内，不能取。',
  '⑤ 故 ω∈(11/6,17/6]。拖动 ω 滑杆观察区间 (0,π) 内零点个数的变化。'
]
function setOmegaStep(i: number) {
  const s = Math.max(0, Math.min(omegaSteps.length - 1, i))
  omegaVal.value = [2.4, 2.4, 2.2, 2.6, 2.6][s]
}

/* ================= 例 6：平移后为偶函数 ================= */
const symPhi = ref(0.2)
const symXmin = -Math.PI
const symXmax = Math.PI
const symFn = (x: number) => 2 * Math.sin(2 * (x + symPhi.value) + Math.PI / 3)
const symCurve = computed(() => curve(symFn, symXmin, symXmax))
const symTicks = computed(() => xTicks(symXmin, symXmax, 2))
const symEven = computed(() => Math.abs(Math.abs(Math.sin(2 * symPhi.value + Math.PI / 3)) - 1) < 0.02)
const symQuiz = makeQuiz(
  [
    { key: 'A', text: 'π/12' },
    { key: 'B', text: 'π/6' },
    { key: 'C', text: 'π/4' },
    { key: 'D', text: 'π/3' }
  ],
  'A',
  '向左平移 φ 得 g(x)=2sin(2x+2φ+π/3)，偶函数需 2φ+π/3=π/2+kπ，再结合 0<φ<π/2 取最小值。',
  '2φ+π/3=π/2+kπ ⇒ φ=π/12+kπ/2，最小正值为 π/12，选 A。'
)
const symSteps = [
  '① 将 f(x)=2sin(2x+π/3) 向左平移 φ 个单位，得 g(x)=2sin[2(x+φ)+π/3]=2sin(2x+2φ+π/3)。',
  '② g(x) 为偶函数，则 g(0)=±2 且图像关于 y 轴对称，需初相 2φ+π/3=π/2+kπ（k∈Z）。',
  '③ 解得 2φ=π/6+kπ，即 φ=π/12+kπ/2（k∈Z）。',
  '④ 由 0<φ<π/2，取 k=0 得 φ=π/12，此时 g(x)=2sin(2x+π/2)=2cos2x 为偶函数。',
  '⑤ 拖动 φ 滑杆，观察图像何时关于 y 轴对称；注意“偶函数 ⇔ 初相 = π/2 + kπ”。'
]
function setSymStep(i: number) {
  const s = Math.max(0, Math.min(symSteps.length - 1, i))
  symPhi.value = s >= 3 ? Math.PI / 12 : 0.22
}
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">函数 y=Asin(ωx+φ) · 例题精讲</span>
      <span class="sub">参数、两种变换顺序、由图像求解析式、区间值域、参数 ω 范围、平移与奇偶性</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'params' }" @click="tab = 'params'">例 1 · 参数与变换</button>
      <button :class="{ on: tab === 'shift' }" @click="tab = 'shift'">例 2 · 先伸缩后平移</button>
      <button :class="{ on: tab === 'graph' }" @click="tab = 'graph'">例 3 · 由图像求式</button>
      <button :class="{ on: tab === 'range' }" @click="tab = 'range'">例 4 · 区间值域</button>
      <button :class="{ on: tab === 'omega' }" @click="tab = 'omega'">例 5 · 零点与 ω</button>
      <button :class="{ on: tab === 'sym' }" @click="tab = 'sym'">例 6 · 平移与奇偶</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'params'">
      <div class="qbox">
        <div class="qtitle">
          例 1 已知函数 f(x)=2sin(2x+π/3)。<br />
          （1）求 f(x) 的振幅、最小正周期和初相；<br />
          （2）说明由 y=sin x 的图象如何变换得到 f(x) 的图象。
        </div>
        <div class="picks opts">
          <button
            v-for="o in paramsQuiz.options"
            :key="o.key"
            :class="{ on: paramsQuiz.sel === o.key }"
            @click="pickQuiz(paramsQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!paramsQuiz.sel" @click="paramsQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="paramsQuiz.checked" class="row" :class="paramsQuiz.sel === paramsQuiz.answer ? 'ok' : 'bad'">
          <b>{{ paramsQuiz.sel === paramsQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ paramsQuiz.sel === paramsQuiz.answer ? paramsQuiz.rightTip : paramsQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = {{ fmt(pa) }} sin({{ fmt(po) }}x + {{ fmtPi(pphi) }})</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="参数与图像变换">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, P_XMIN, P_XMAX)" :y1="BOTTOM" :x2="px(0, P_XMIN, P_XMAX)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in paramsTicks" :key="'pt' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in Y_TICKS" :key="'py' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <text v-for="y in Y_TICKS" :key="'pyl' + y" :x="L - 8" :y="py(y) + 4" text-anchor="end" font-size="10" fill="#94a3b8">{{ y }}</text>
        <path :d="paramsBase" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4" />
        <path :d="paramsCurve" fill="none" stroke="#60a5fa" stroke-width="2.5" />
      </svg>
      <div class="sliders">
        <label><span>A = {{ fmt(pa) }}</span><input v-model.number="pa" type="range" min="1" max="3" step="0.5" /></label>
        <label><span>ω = {{ fmt(po) }}</span><input v-model.number="po" type="range" min="0.5" max="3" step="0.5" /></label>
        <label><span>φ = {{ fmtPi(pphi) }}</span><input v-model.number="pphiStep" type="range" min="-12" max="12" step="1" /></label>
      </div>
      <div class="readout">
        <span>振幅 A = {{ fmt(pa) }}</span>
        <span>周期 T = 2π/{{ fmt(po) }} = {{ fmtPi((2 * Math.PI) / po) }}</span>
        <span>初相 φ = {{ fmtPi(pphi) }}</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in paramsSteps" :key="s" class="step" :class="{ active: i === 0 }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setParamsStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：A 看振幅，T=2π/ω 看周期，φ 是 x=0 时的相位；先平移后伸缩平移 |φ|，先伸缩后平移平移 |φ|/ω。</p>
    </template>

    <!-- 例 2 -->
    <template v-if="tab === 'shift'">
      <div class="qbox">
        <div class="qtitle">
          例 2 要由 y=sin x 的图象得到 y=sin(2x−π/3) 的图象，若先把横坐标缩短到原来的 1/2（纵坐标不变），则应再把图象向哪个方向平移多少个单位？
        </div>
        <div class="picks opts">
          <button
            v-for="o in shiftQuiz.options"
            :key="o.key"
            :class="{ on: shiftQuiz.sel === o.key }"
            @click="pickQuiz(shiftQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> 向右平移 {{ o.text }} 个单位
          </button>
        </div>
        <div class="picks">
          <button :disabled="!shiftQuiz.sel" @click="shiftQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="shiftQuiz.checked" class="row" :class="shiftQuiz.sel === shiftQuiz.answer ? 'ok' : 'bad'">
          <b>{{ shiftQuiz.sel === shiftQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ shiftQuiz.sel === shiftQuiz.answer ? shiftQuiz.rightTip : shiftQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">y = sin({{ fmt(shiftO) }}x + {{ fmtPi(shiftPhiRad) }})</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="平移与伸缩">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, shiftXmin, shiftXmax)" :y1="BOTTOM" :x2="px(0, shiftXmin, shiftXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in shiftTicks" :key="'st' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in Y_TICKS" :key="'sy' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <path :d="shiftBaseCurve" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4" />
        <path :d="shiftCurve" fill="none" stroke="#60a5fa" stroke-width="2.5" />
      </svg>
      <div class="sliders">
        <label><span>ω = {{ fmt(shiftO) }}</span><input v-model.number="shiftO" type="range" min="1" max="3" step="1" /></label>
        <label><span>φ = {{ fmtPi(shiftPhiRad) }}</span><input v-model.number="shiftPhi" type="range" min="-6" max="6" step="1" /></label>
      </div>
      <div class="readout">
        <span>先平移后伸缩：{{ shiftReadout.dir }}平移 {{ shiftReadout.shift1 }}</span>
        <span>先伸缩后平移：{{ shiftReadout.dir }}平移 {{ shiftReadout.shift2 }}</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in shiftSteps" :key="s" class="step" :class="{ active: i === 2 }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setShiftStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：左右平移只对 x 本身“左加右减”；先伸缩后平移时，平移量 = |φ|/ω。</p>
    </template>

    <!-- 例 3 -->
    <template v-if="tab === 'graph'">
      <div class="qbox">
        <div class="qtitle">
          例 3 已知函数 f(x)=Asin(ωx+φ)（A>0，ω>0，|φ|&lt;π/2）的图象上相邻的一个最高点为 (π/6,2)，一个最低点为 (2π/3,−2)，则 f(x) 的解析式为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in graphQuiz.options"
            :key="o.key"
            :class="{ on: graphQuiz.sel === o.key }"
            @click="pickQuiz(graphQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!graphQuiz.sel" @click="graphQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="graphQuiz.checked" class="row" :class="graphQuiz.sel === graphQuiz.answer ? 'ok' : 'bad'">
          <b>{{ graphQuiz.sel === graphQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ graphQuiz.sel === graphQuiz.answer ? graphQuiz.rightTip : graphQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = 2sin(2x + π/6)</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="由图像求解析式">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, graphXmin, graphXmax)" :y1="BOTTOM" :x2="px(0, graphXmin, graphXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in graphTicks" :key="'gt' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-2, -1, 1, 2]" :key="'gy' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <text v-for="y in [-2, 2]" :key="'gyl' + y" :x="L - 8" :y="py(y) + 4" text-anchor="end" font-size="10" fill="#94a3b8">{{ y }}</text>
        <path :d="graphCurve" fill="none" stroke="#60a5fa" stroke-width="2.5" />
        <line :x1="px(graphMax.x, graphXmin, graphXmax)" :y1="py(graphMax.y)" :x2="px(graphMax.x, graphXmin, graphXmax)" :y2="CY" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 4" />
        <line :x1="px(graphMin.x, graphXmin, graphXmax)" :y1="py(graphMin.y)" :x2="px(graphMin.x, graphXmin, graphXmax)" :y2="CY" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 4" />
        <circle :cx="px(graphMax.x, graphXmin, graphXmax)" :cy="py(graphMax.y)" r="5" fill="#fbbf24" />
        <text :x="px(graphMax.x, graphXmin, graphXmax) + 8" :y="py(graphMax.y) - 8" font-size="11" fill="#fbbf24">最高点 (π/6, 2)</text>
        <circle :cx="px(graphMin.x, graphXmin, graphXmax)" :cy="py(graphMin.y)" r="5" fill="#fbbf24" />
        <text :x="px(graphMin.x, graphXmin, graphXmax) - 8" :y="py(graphMin.y) + 20" text-anchor="end" font-size="11" fill="#fbbf24">最低点 (2π/3, −2)</text>
      </svg>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in graphSteps" :key="s" class="step" :class="{ active: i === graphStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setGraphStep(Math.max(0, graphStep - 1))">上一步</button>
        <button @click="setGraphStep(Math.min(graphSteps.length - 1, graphStep + 1))">下一步</button>
        <button @click="setGraphStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：A 由最值求，ω 由周期求，φ 代最高点或最低点求；最后一定要用 φ 的范围取舍并检验。</p>
    </template>

    <!-- 例 4 -->
    <template v-if="tab === 'range'">
      <div class="qbox">
        <div class="qtitle">
          例 4 函数 f(x)=2sin(2x+π/6) 在区间 [0,π/2] 上的值域为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in rangeQuiz.options"
            :key="o.key"
            :class="{ on: rangeQuiz.sel === o.key }"
            @click="pickQuiz(rangeQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!rangeQuiz.sel" @click="rangeQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="rangeQuiz.checked" class="row" :class="rangeQuiz.sel === rangeQuiz.answer ? 'ok' : 'bad'">
          <b>{{ rangeQuiz.sel === rangeQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ rangeQuiz.sel === rangeQuiz.answer ? rangeQuiz.rightTip : rangeQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = 2sin(2x + π/6)，x ∈ [0, π/2]</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="给定区间值域">
        <rect :x="px(0, rangeXmin, rangeXmax)" :y="TOP" :width="px(Math.PI / 2, rangeXmin, rangeXmax) - px(0, rangeXmin, rangeXmax)" :height="BOTTOM - TOP" fill="#3b82f6" opacity="0.14" />
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, rangeXmin, rangeXmax)" :y1="BOTTOM" :x2="px(0, rangeXmin, rangeXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in rangeTicks" :key="'rt' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-2, -1, 1, 2]" :key="'ry' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <text v-for="y in [-2, 2]" :key="'ryl' + y" :x="L - 8" :y="py(y) + 4" text-anchor="end" font-size="10" fill="#94a3b8">{{ y }}</text>
        <path :d="rangeAll" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="5 4" />
        <path :d="rangePart" fill="none" stroke="#60a5fa" stroke-width="3" />
        <line :x1="px(rangeX, rangeXmin, rangeXmax)" :y1="CY" :x2="px(rangeX, rangeXmin, rangeXmax)" :y2="py(rangeVal)" stroke="#f97316" stroke-width="1.3" stroke-dasharray="4 4" />
        <circle :cx="px(rangeX, rangeXmin, rangeXmax)" :cy="py(rangeVal)" r="5" fill="#f97316" />
      </svg>
      <div class="sliders">
        <label><span>动点 x = {{ fmtPi(rangeX) }}</span><input v-model.number="rangeIdx" type="range" min="0" max="18" step="1" /></label>
      </div>
      <div class="readout">
        <span>x = {{ fmtPi(rangeX) }}</span>
        <span>t = 2x+π/6 = {{ fmtPi(2 * rangeX + Math.PI / 6) }}</span>
        <span>f(x) = {{ fmt(rangeVal) }}</span>
        <span>值域 [−1, 2]</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in rangeSteps" :key="s" class="step" :class="{ active: i === 3 }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setRangeStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：整体角 t=ωx+φ 的范围 → sin t 的简图 → 最值；尤其检查区间内是否经过 π/2 + kπ 或 −π/2 + kπ。</p>
    </template>

    <!-- 例 5 -->
    <template v-if="tab === 'omega'">
      <div class="qbox">
        <div class="qtitle">
          例 5 若函数 f(x)=2sin(ωx+π/6)（ω>0）在区间 (0,π) 内恰有两个零点，则 ω 的取值范围是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in omegaQuiz.options"
            :key="o.key"
            :class="{ on: omegaQuiz.sel === o.key }"
            @click="pickQuiz(omegaQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!omegaQuiz.sel" @click="omegaQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="omegaQuiz.checked" class="row" :class="omegaQuiz.sel === omegaQuiz.answer ? 'ok' : 'bad'">
          <b>{{ omegaQuiz.sel === omegaQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ omegaQuiz.sel === omegaQuiz.answer ? omegaQuiz.rightTip : omegaQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = 2sin({{ omegaVal.toFixed(2) }}x + π/6)，x ∈ (0, π)</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="零点个数与 omega">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, 0, omegaXmax)" :y1="BOTTOM" :x2="px(0, 0, omegaXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in omegaTicks" :key="'ot' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-2, 2]" :key="'oy' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <path :d="omegaCurve" fill="none" stroke="#60a5fa" stroke-width="2.5" />
        <g v-for="z in omegaZeros" :key="'oz' + z">
          <circle :cx="px(z, 0, omegaXmax)" :cy="py(0)" r="5" fill="#fbbf24" />
          <text :x="px(z, 0, omegaXmax)" :y="CY + 34" text-anchor="middle" font-size="10" fill="#fbbf24">{{ fmtPi(z) }}</text>
        </g>
      </svg>
      <div class="sliders">
        <label><span>ω = {{ omegaVal.toFixed(2) }}</span><input v-model.number="omegaVal" type="range" min="1" max="3" step="0.05" /></label>
      </div>
      <div class="readout">
        <span>(0, π) 内零点个数：{{ omegaZeros.length }}</span>
        <span v-for="(z, i) in omegaZeros" :key="'zr' + i">x{{ i + 1 }} = {{ fmtPi(z) }}</span>
        <span :class="{ 'ok-text': omegaZeros.length === 2 }">恰有两个零点</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in omegaSteps" :key="s" class="step" :class="{ active: i === 4 }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setOmegaStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：写出零点通式 x=(kπ−π/6)/ω，按“第二个在区间内、第三个在区间外”列不等式；开区间端点不计入，等号取舍要回代检验。</p>
    </template>

    <!-- 例 6 -->
    <template v-if="tab === 'sym'">
      <div class="qbox">
        <div class="qtitle">
          例 6 将函数 f(x)=2sin(2x+π/3) 的图象向左平移 φ（0&lt;φ&lt;π/2）个单位后，所得图象对应的函数为偶函数，则 φ 的最小值为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in symQuiz.options"
            :key="o.key"
            :class="{ on: symQuiz.sel === o.key }"
            @click="pickQuiz(symQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!symQuiz.sel" @click="symQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="symQuiz.checked" class="row" :class="symQuiz.sel === symQuiz.answer ? 'ok' : 'bad'">
          <b>{{ symQuiz.sel === symQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ symQuiz.sel === symQuiz.answer ? symQuiz.rightTip : symQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">g(x) = 2sin(2x + 2φ + π/3)，向左平移 φ = {{ fmtPi(symPhi) }}</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="平移后偶函数">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, symXmin, symXmax)" :y1="BOTTOM" :x2="px(0, symXmin, symXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" :stroke-dasharray="symEven ? '0' : '5 4'" />
        <g v-for="t in symTicks" :key="'yt' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-2, 2]" :key="'yy' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <path :d="symCurve" fill="none" :stroke="symEven ? '#34d399' : '#60a5fa'" stroke-width="2.8" />
      </svg>
      <div class="sliders">
        <label><span>向左平移 φ = {{ fmtPi(symPhi) }}</span><input v-model.number="symPhi" type="range" min="0" :max="Math.PI / 2" step="0.01" /></label>
      </div>
      <div class="readout">
        <span>初相 2φ+π/3 = {{ fmtPi(2 * symPhi + Math.PI / 3) }}</span>
        <span :class="{ 'ok-text': symEven }">{{ symEven ? '图像关于 y 轴对称（偶函数）' : '尚未关于 y 轴对称' }}</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in symSteps" :key="s" class="step" :class="{ active: i === 3 }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setSymStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：y=Asin(ωx+φ) 为偶函数 ⇔ φ=π/2+kπ；为奇函数 ⇔ φ=kπ。平移后求 φ 时先把新初相写出来，再代入条件。</p>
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
}
</style>
