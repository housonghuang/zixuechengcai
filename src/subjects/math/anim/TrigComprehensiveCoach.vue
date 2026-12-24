<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { fmt, fmtPi, makePiTicks } from './graphTicks'

type Tab = 'simplify' | 'graph' | 'range' | 'mono' | 'sym' | 'substitute'
const tab = ref<Tab>('simplify')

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
const CY = 122
const SY = 28

function px(x: number, xmin: number, xmax: number) {
  return L + ((x - xmin) / (xmax - xmin)) * (R - L)
}
function py(y: number, zero = CY, sy = SY) {
  return zero - y * sy
}
function curve(
  fn: (x: number) => number,
  xmin: number,
  xmax: number,
  zero = CY,
  sy = SY
) {
  let d = ''
  let pen = false
  for (let i = 0; i <= 420; i++) {
    const x = xmin + ((xmax - xmin) * i) / 420
    const y = fn(x)
    const sy2 = py(y, zero, sy)
    if (!Number.isFinite(y) || sy2 < TOP || sy2 > BOTTOM) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x, xmin, xmax).toFixed(1)} ${sy2.toFixed(1)} `
    pen = true
  }
  return d
}
function xTicks(xmin: number, xmax: number, den = 2) {
  return makePiTicks(xmin, xmax, den).map((v) => ({ v, x: px(v, xmin, xmax) }))
}

/* ================= 例 1：化简与性质综合 ================= */
const simpXmin = -Math.PI / 2
const simpXmax = Math.PI
const simpCurve = computed(() => curve((x) => 2 * Math.sin(2 * x + Math.PI / 6), simpXmin, simpXmax))
const simpTicks = computed(() => xTicks(simpXmin, simpXmax, 2))
const simpQuiz = makeQuiz(
  [
    { key: 'A', text: 'f(x)=2sin(2x+π/6)' },
    { key: 'B', text: 'f(x)=2sin(2x−π/6)' },
    { key: 'C', text: 'f(x)=2cos(2x+π/6)' },
    { key: 'D', text: 'f(x)=2sin(2x+π/3)' }
  ],
  'A',
  '2√3 sinx cosx=√3 sin2x，2cos²x−1=cos2x，合并后用辅助角公式时 cosφ=√3/2、sinφ=1/2，所以 φ=π/6。',
  'f(x)=√3 sin2x+cos2x=2(√3/2 sin2x+1/2 cos2x)=2sin(2x+π/6)，选 A。'
)
const simpSteps = [
  '① 二倍角公式：2√3 sinx cosx = √3 sin2x，2cos²x−1 = cos2x。',
  '② 所以 f(x)=√3 sin2x+cos2x=2[(√3/2)sin2x+(1/2)cos2x]。',
  '③ 令 cosφ=√3/2，sinφ=1/2，取 φ=π/6，由辅助角公式得 f(x)=2sin(2x+π/6)。',
  '④ 周期 T=2π/2=π；最大值 2，最小值 −2。',
  '⑤ 单调递增区间：由 −π/2+2kπ≤2x+π/6≤π/2+2kπ 得 −π/3+kπ≤x≤π/6+kπ（k∈Z）。',
  '⑥ 方法：看到 sin²x、cos²x、sinx cosx 同时出现，先用二倍角/降幂统一成 2x 的 sin、cos，再用辅助角化成一个正弦型函数。'
]

/* ================= 例 2：由图像求解析式 ================= */
const graphFn = (x: number) => 2 * Math.sin(2 * x - Math.PI / 6) + 1
const graphXmin = 0
const graphXmax = Math.PI
const graphCY = 130
const graphCurve = computed(() => curve(graphFn, graphXmin, graphXmax, graphCY, 28))
const graphTicks = computed(() => xTicks(graphXmin, graphXmax, 2))
const graphMax = { x: Math.PI / 3, y: 3 }
const graphMin = { x: (5 * Math.PI) / 6, y: -1 }
const graphQuiz = makeQuiz(
  [
    { key: 'A', text: 'f(x)=2sin(2x−π/6)+1' },
    { key: 'B', text: 'f(x)=2sin(2x+π/6)+1' },
    { key: 'C', text: 'f(x)=2sin(2x−π/3)+1' },
    { key: 'D', text: 'f(x)=2sin(x−π/6)+1' }
  ],
  'A',
  'A=(3−(−1))/2=2，b=(3+(−1))/2=1；相邻最高点与最低点横坐标差为 T/2=π/2，得 ω=2；代入最高点求 φ 并注意 |φ| 范围。',
  'ω=2，2×π/3+φ=π/2+2kπ ⇒ φ=−π/6+2kπ；取 |φ|<π/2 内 φ=−π/6，选 A。'
)
const graphSteps = [
  '① 最高点 (π/3,3)，最低点 (5π/6,−1)：A=(3−(−1))/2=2，b=(3+(−1))/2=1。',
  '② 相邻最高点与最低点的横坐标之差为 T/2：5π/6−π/3=5π/6−2π/6=π/2，所以 T=π，ω=2π/T=2。',
  '③ 设 f(x)=2sin(2x+φ)+1，代入最高点 (π/3,3)：2×(π/3)+φ=π/2+2kπ，得 φ=−π/6+2kπ。',
  '④ 结合 |φ|<π/2 取 φ=−π/6，所以 f(x)=2sin(2x−π/6)+1。',
  '⑤ 检验：x=5π/6 时 2x−π/6=3π/2，f=2×(−1)+1=−1，与最低点一致。'
]

/* ================= 例 3：区间值域与方程根 ================= */
const rangeFn = (x: number) => 2 * Math.sin(2 * x + Math.PI / 6) + 1
const rangeXmin = -Math.PI / 6
const rangeXmax = Math.PI / 2
const rangeAll = computed(() => curve(rangeFn, rangeXmin, rangeXmax))
const rangePart = computed(() => curve(rangeFn, 0, Math.PI / 2))
const rangeTicks = computed(() => xTicks(rangeXmin, rangeXmax, 4))
const rangeIdx = ref(12)
const rangeX = computed(() => (rangeIdx.value / 18) * (Math.PI / 2))
const rangeVal = computed(() => rangeFn(rangeX.value))
const rangeQuiz = makeQuiz(
  [
    { key: 'A', text: '[2, 3)' },
    { key: 'B', text: '[0, 3]' },
    { key: 'C', text: '[2, 3]' },
    { key: 'D', text: '(2, 3]' }
  ],
  'A',
  '先求值域 [0,3]；再观察图像在 [0,π/2] 上先增后减：f(0)=2，最高点 3 在 x=π/6，f(π/2)=0。水平线 y=m 与图像有两个交点时需 2≤m<3。',
  'f(x)=m 有两个不同实根 ⇔ 水平线 y=m 与 [0,π/2] 上的图像有两个交点；m=2 时交于 x=0 和 x=π/3，m=3 时只有一个交点 x=π/6，所以 m∈[2,3)，选 A。'
)
const rangeSteps = [
  '① 当 x∈[0,π/2] 时，t=2x+π/6∈[π/6,7π/6]，sin t∈[−1/2,1]。',
  '② 所以 f(x)=2sin t+1∈[0,3]，最大值为 3（t=π/2，即 x=π/6），最小值为 0（t=7π/6，即 x=π/2）。',
  '③ 画图：f(0)=2sin(π/6)+1=2，在 x=π/6 处达到最高点 3，在 x=π/2 处降到 0。',
  '④ 方程 f(x)=m：在 [0,π/6] 上 f 从 2 增到 3，在 [π/6,π/2] 上从 3 减到 0。',
  '⑤ 要有两个不同交点，水平线 y=m 需满足 2≤m<3：m=2 时交点为 x=0 与 x=π/3（两个），m=3 时只有 x=π/6 一个交点。故 m∈[2,3)。',
  '⑥ 拖动动点观察 f(x) 在区间内的变化，注意最大值在区间内部取得。'
]
function setRangeStep(i: number) {
  const s = Math.max(0, Math.min(rangeSteps.length - 1, i))
  rangeIdx.value = [0, 6, 12, 18, 12, 9][s]
}

/* ================= 例 4：单调性与参数 ω ================= */
const monoOmega = ref(1.5)
const monoFn = (x: number) => 2 * Math.sin(monoOmega.value * x - Math.PI / 3)
const monoXmin = 0
const monoXmax = Math.PI / 3
const monoCurve = computed(() => curve(monoFn, monoXmin, monoXmax))
const monoTicks = computed(() => xTicks(monoXmin, monoXmax, 6))
const monoEnd = computed(() => (monoOmega.value * Math.PI) / 3 - Math.PI / 3)
const monoOk = computed(() => monoEnd.value <= Math.PI / 2 + 1e-9)
const monoQuiz = makeQuiz(
  [
    { key: 'A', text: '3/2' },
    { key: 'B', text: '2' },
    { key: 'C', text: '5/2' },
    { key: 'D', text: '3' }
  ],
  'C',
  '左端点 t=−π/3 已在 [−π/2,π/2] 内，所以整体角右端点不能超过 π/2：ω×π/3−π/3≤π/2，解得 ω≤5/2。',
  't=ωx−π/3∈[−π/3, ωπ/3−π/3]；正弦在 [−π/2,π/2] 上递增，需 ωπ/3−π/3≤π/2，得 ω≤5/2，选 C。'
)
const monoSteps = [
  '① 当 x∈[0,π/3] 时，t=ωx−π/3∈[−π/3, ωπ/3−π/3]。',
  '② 正弦 y=sin t 在 [−π/2,π/2] 上单调递增，而区间左端点 −π/3∈[−π/2,π/2]。',
  '③ 要使 f(x) 在 [0,π/3] 上单调递增，只需整体角右端点不超过 π/2（不能跨到 π/2 之后的递减段）。',
  '④ ωπ/3−π/3≤π/2 ⇒ ω≤5/2；又 ω>0，所以 ω 最大值为 5/2。',
  '⑤ 检验：ω=5/2 时 t∈[−π/3,π/2]，f 单调递增；ω>5/2 时区间跨过 π/2，先增后减。拖动滑杆观察。'
]

/* ================= 例 5：平移与奇偶性 ================= */
const symM = ref(0.5)
const symXmin = -Math.PI
const symXmax = Math.PI
const symFn = (x: number) => 2 * Math.sin(2 * x + Math.PI / 3 - 2 * symM.value)
const symCurve = computed(() => curve(symFn, symXmin, symXmax))
const symTicks = computed(() => xTicks(symXmin, symXmax, 2))
const symEven = computed(() => Math.abs(Math.abs(Math.sin(Math.PI / 3 - 2 * symM.value)) - 1) < 0.02)
const symQuiz = makeQuiz(
  [
    { key: 'A', text: 'π/12' },
    { key: 'B', text: 'π/6' },
    { key: 'C', text: 'π/4' },
    { key: 'D', text: '5π/12' }
  ],
  'D',
  '向右平移 m 得 g(x)=2sin(2x+π/3−2m)，为偶函数需 π/3−2m=π/2+kπ，注意 m>0 时要取合适的 k 使 m 最小。',
  'π/3−2m=π/2+kπ ⇒ 2m=−π/6−kπ；取 k=−1 得 2m=5π/6，m=5π/12（此时 g(x)=−2cos2x 为偶函数），选 D。'
)
const symSteps = [
  '① 将 f(x)=2sin(2x+π/3) 向右平移 m 个单位，得 g(x)=2sin[2(x−m)+π/3]=2sin(2x+π/3−2m)。',
  '② g(x) 为偶函数，需初相 π/3−2m=π/2+kπ（k∈Z），即 2m=−π/6−kπ。',
  '③ 因为 m>0，取 k=−1 得 2m=5π/6，m=5π/12 为最小正值。',
  '④ 此时 g(x)=2sin(2x−π/2)=−2cos2x，确为偶函数。',
  '⑤ 拖动 m 滑杆观察图像何时关于 y 轴对称；注意“向右平移”是对 x 减去 m，整体角变化 2m。'
]

/* ================= 例 6：换元与二次函数最值 ================= */
const subX = ref(0.8)
const subT = computed(() => Math.sin(subX.value) + Math.cos(subX.value))
const subY = computed(() => Math.sin(subX.value) + Math.cos(subX.value) + Math.sin(subX.value) * Math.cos(subX.value))
const SUB_QMAX = 1 / 2 + Math.SQRT2
const subSteps = [
  '① 设 t=sinx+cosx，由辅助角公式 t=√2 sin(x+π/4)∈[−√2,√2]。',
  '② 两边平方得 t²=1+2sinx cosx，所以 sinx cosx=(t²−1)/2。',
  '③ 原式化为 y=t+(t²−1)/2=1/2(t+1)²−1，其中 t∈[−√2,√2]。',
  '④ 二次函数开口向上，对称轴 t=−1 在区间内：t=−1 时取最小值 −1；离对称轴最远的端点是 t=√2，此时取最大值 1/2(√2+1)²−1=1/2+√2。',
  '⑤ 所以函数的值域为 [−1, 1/2+√2]，最大值 1/2+√2，最小值 −1。',
  '⑥ 方法：sinx+cosx 与 sinx cosx 同时出现时，设 t=sinx+cosx，用 t²=1+2sinx cosx 消去 sinx cosx，转化为二次函数在闭区间上的最值；换元后必须写清 t 的范围。'
]
const subQuiz = makeQuiz(
  [
    { key: 'A', text: '最大值 1/2+√2，最小值 −1' },
    { key: 'B', text: '最大值 1/2+√2，最小值 −1/2' },
    { key: 'C', text: '最大值 1，最小值 −1' },
    { key: 'D', text: '最大值 √2+1/2，最小值 0' }
  ],
  'A',
  '换元 t=sinx+cosx 后范围是 [−√2,√2]，对称轴 t=−1 处取最小值 −1，端点 t=√2 处取最大值 1/2+√2。',
  'y=1/2(t+1)²−1，t∈[−√2,√2]：t=−1 时最小值为 −1；t=√2 时最大值为 1/2+√2，选 A。'
)
const subXmin = 0
const subXmax = 2 * Math.PI
const subCurve = computed(() => {
  let d = ''
  let pen = false
  for (let i = 0; i <= 360; i++) {
    const x = (i / 360) * 2 * Math.PI
    const y = Math.sin(x) + Math.cos(x) + Math.sin(x) * Math.cos(x)
    const sy = py(y, CY, 32)
    if (sy < TOP || sy > BOTTOM) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'} ${px(x, subXmin, subXmax).toFixed(1)} ${sy.toFixed(1)} `
    pen = true
  }
  return d
})
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">专题：三角函数图像与性质综合 · 例题精讲</span>
      <span class="sub">化简→标准形→整体代换→图像性质：值域、参数、零点、平移、换元与恒成立</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'simplify' }" @click="tab = 'simplify'">例 1 · 化简与性质</button>
      <button :class="{ on: tab === 'graph' }" @click="tab = 'graph'">例 2 · 由图像求式</button>
      <button :class="{ on: tab === 'range' }" @click="tab = 'range'">例 3 · 值域与方程根</button>
      <button :class="{ on: tab === 'mono' }" @click="tab = 'mono'">例 4 · 单调与 ω</button>
      <button :class="{ on: tab === 'sym' }" @click="tab = 'sym'">例 5 · 平移与奇偶</button>
      <button :class="{ on: tab === 'substitute' }" @click="tab = 'substitute'">例 6 · 换元与最值</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'simplify'">
      <div class="qbox">
        <div class="qtitle">
          例 1 已知函数 f(x)=2√3 sinx cosx + 2cos²x − 1。<br />
          （1）化简 f(x) 为 Asin(ωx+φ) 的形式；<br />
          （2）求最小正周期、最大值和单调递增区间。
        </div>
        <div class="picks opts">
          <button
            v-for="o in simpQuiz.options"
            :key="o.key"
            :class="{ on: simpQuiz.sel === o.key }"
            @click="pickQuiz(simpQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!simpQuiz.sel" @click="simpQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="simpQuiz.checked" class="row" :class="simpQuiz.sel === simpQuiz.answer ? 'ok' : 'bad'">
          <b>{{ simpQuiz.sel === simpQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ simpQuiz.sel === simpQuiz.answer ? simpQuiz.rightTip : simpQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = 2sin(2x + π/6)</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="化简与图像">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, simpXmin, simpXmax)" :y1="BOTTOM" :x2="px(0, simpXmin, simpXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in simpTicks" :key="'sm' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-2, -1, 1, 2]" :key="'smy' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <path :d="simpCurve" fill="none" stroke="#60a5fa" stroke-width="2.8" />
      </svg>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in simpSteps" :key="s" class="step" :class="{ active: i === 2 }">{{ s }}</div>
      </div>
      <p class="note">方法：降幂、二倍角、辅助角是化简的三大工具；化成一个正弦型函数后，周期、单调、对称、最值都变成整体角 t=ωx+φ 的问题。</p>
    </template>

    <!-- 例 2 -->
    <template v-if="tab === 'graph'">
      <div class="qbox">
        <div class="qtitle">
          例 2 已知函数 f(x)=Asin(ωx+φ)+b（A>0，ω>0，|φ|&lt;π/2）的图象上相邻的一个最高点为 (π/3,3)，一个最低点为 (5π/6,−1)，则 f(x) 的解析式为（　）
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

      <div class="formula">f(x) = 2sin(2x − π/6) + 1</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="由图像求解析式含b">
        <line :x1="L" :y1="graphCY" :x2="R + 12" :y2="graphCY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, graphXmin, graphXmax)" :y1="BOTTOM" :x2="px(0, graphXmin, graphXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in graphTicks" :key="'gg' + t.v">
          <line :x1="t.x" :y1="graphCY - 4" :x2="t.x" :y2="graphCY + 4" stroke="#64748b" />
          <text :x="t.x" :y="graphCY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-1, 1, 2, 3]" :key="'ggy' + y" :x1="L - 4" :y1="py(y, graphCY, 28)" :x2="L + 4" :y2="py(y, graphCY, 28)" stroke="#64748b" />
        <text v-for="y in [-1, 3]" :key="'ggyl' + y" :x="L - 8" :y="py(y, graphCY, 28) + 4" text-anchor="end" font-size="10" fill="#94a3b8">{{ y }}</text>
        <path :d="graphCurve" fill="none" stroke="#60a5fa" stroke-width="2.8" />
        <circle :cx="px(graphMax.x, graphXmin, graphXmax)" :cy="py(graphMax.y, graphCY, 28)" r="5" fill="#fbbf24" />
        <text :x="px(graphMax.x, graphXmin, graphXmax) + 6" :y="py(graphMax.y, graphCY, 28) - 8" font-size="11" fill="#fbbf24">最高点 (π/3, 3)</text>
        <circle :cx="px(graphMin.x, graphXmin, graphXmax)" :cy="py(graphMin.y, graphCY, 28)" r="5" fill="#fbbf24" />
        <text :x="px(graphMin.x, graphXmin, graphXmax) - 6" :y="py(graphMin.y, graphCY, 28) + 20" text-anchor="end" font-size="11" fill="#fbbf24">最低点 (5π/6, −1)</text>
      </svg>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in graphSteps" :key="s" class="step" :class="{ active: i === 3 }">{{ s }}</div>
      </div>
      <p class="note">方法：带上下平移 b 时，A=(最大值−最小值)/2，b=(最大值+最小值)/2；φ 优先代最高点或最低点。</p>
    </template>

    <!-- 例 3 -->
    <template v-if="tab === 'range'">
      <div class="qbox">
        <div class="qtitle">
          例 3 已知函数 f(x)=2sin(2x+π/6)+1。若方程 f(x)=m 在区间 [0,π/2] 上有两个不同的实数根，则 m 的取值范围是（　）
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

      <div class="formula">f(x) = 2sin(2x + π/6) + 1，x ∈ [0, π/2]</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="区间值域与方程根">
        <rect :x="px(0, rangeXmin, rangeXmax)" :y="TOP" :width="px(Math.PI / 2, rangeXmin, rangeXmax) - px(0, rangeXmin, rangeXmax)" :height="BOTTOM - TOP" fill="#3b82f6" opacity="0.14" />
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, rangeXmin, rangeXmax)" :y1="BOTTOM" :x2="px(0, rangeXmin, rangeXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in rangeTicks" :key="'rr' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [1, 2, 3]" :key="'rry' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <text v-for="y in [0, 3]" :key="'rryl' + y" :x="L - 8" :y="py(y) + 4" text-anchor="end" font-size="10" fill="#94a3b8">{{ y }}</text>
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
        <span>值域 [0, 3]</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in rangeSteps" :key="s" class="step" :class="{ active: i === 4 }">{{ s }}</div>
      </div>
      <div class="picks">
        <button @click="setRangeStep(0)">↺ 重置</button>
      </div>
      <p class="note">方法：整体代换求值域；方程根/零点个数用“图象 + 水平线”数形结合，注意区间端点与最高点的取等。</p>
    </template>

    <!-- 例 4 -->
    <template v-if="tab === 'mono'">
      <div class="qbox">
        <div class="qtitle">
          例 4 已知函数 f(x)=2sin(ωx−π/3)（ω>0）在区间 [0,π/3] 上单调递增，则 ω 的最大值为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in monoQuiz.options"
            :key="o.key"
            :class="{ on: monoQuiz.sel === o.key }"
            @click="pickQuiz(monoQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!monoQuiz.sel" @click="monoQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="monoQuiz.checked" class="row" :class="monoQuiz.sel === monoQuiz.answer ? 'ok' : 'bad'">
          <b>{{ monoQuiz.sel === monoQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ monoQuiz.sel === monoQuiz.answer ? monoQuiz.rightTip : monoQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">f(x) = 2sin({{ monoOmega.toFixed(2) }}x − π/3)，x ∈ [0, π/3]</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="单调性与参数 omega">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, monoXmin, monoXmax)" :y1="BOTTOM" :x2="px(0, monoXmin, monoXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <g v-for="t in monoTicks" :key="'mt' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <path :d="monoCurve" fill="none" :stroke="monoOk ? '#34d399' : '#60a5fa'" stroke-width="2.8" />
      </svg>
      <div class="sliders">
        <label><span>ω = {{ monoOmega.toFixed(2) }}</span><input v-model.number="monoOmega" type="range" min="0.5" max="3" step="0.05" /></label>
      </div>
      <div class="readout">
        <span>整体角 t ∈ [−π/3, {{ fmtPi(monoEnd) }}]</span>
        <span :class="{ 'ok-text': monoOk }">{{ monoOk ? '在 [0, π/3] 上单调递增' : '区间内先增后减，不单调' }}</span>
        <span>ω 最大 5/2</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in monoSteps" :key="s" class="step" :class="{ active: i === 3 }">{{ s }}</div>
      </div>
      <p class="note">方法：已知在区间 I 上单调，令整体角范围包含于正弦的一个单调区间；注意端点取等和 ω>0。</p>
    </template>

    <!-- 例 5 -->
    <template v-if="tab === 'sym'">
      <div class="qbox">
        <div class="qtitle">
          例 5 将函数 f(x)=2sin(2x+π/3) 的图象向右平移 m（m>0）个单位后，所得图象关于 y 轴对称，则 m 的最小值为（　）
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

      <div class="formula">g(x) = 2sin(2x + π/3 − 2m)，向右平移 m = {{ fmtPi(symM) }}</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="平移后为偶函数">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, symXmin, symXmax)" :y1="BOTTOM" :x2="px(0, symXmin, symXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" :stroke-dasharray="symEven ? '0' : '5 4'" />
        <g v-for="t in symTicks" :key="'st' + t.v">
          <line :x1="t.x" :y1="CY - 4" :x2="t.x" :y2="CY + 4" stroke="#64748b" />
          <text :x="t.x" :y="CY + 18" text-anchor="middle" font-size="10" fill="#94a3b8">{{ fmtPi(t.v) }}</text>
        </g>
        <line v-for="y in [-2, 2]" :key="'sty' + y" :x1="L - 4" :y1="py(y)" :x2="L + 4" :y2="py(y)" stroke="#64748b" />
        <path :d="symCurve" fill="none" :stroke="symEven ? '#34d399' : '#60a5fa'" stroke-width="2.8" />
      </svg>
      <div class="sliders">
        <label><span>向右平移 m = {{ fmtPi(symM) }}</span><input v-model.number="symM" type="range" min="0" :max="Math.PI" step="0.01" /></label>
      </div>
      <div class="readout">
        <span>初相 π/3−2m = {{ fmtPi(Math.PI / 3 - 2 * symM) }}</span>
        <span :class="{ 'ok-text': symEven }">{{ symEven ? '图像关于 y 轴对称（偶函数）' : '尚未关于 y 轴对称' }}</span>
        <span>最小 m = 5π/12</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in symSteps" :key="s" class="step" :class="{ active: i === 3 }">{{ s }}</div>
      </div>
      <p class="note">方法：平移后为偶函数 ⇔ 新初相=π/2+kπ；为奇函数 ⇔ 新初相=kπ；求最小正平移量要选使 m 最小的整数 k。</p>
    </template>

    <!-- 例 6 -->
    <template v-if="tab === 'substitute'">
      <div class="qbox">
        <div class="qtitle">
          例 6 求函数 y=sinx+cosx+sinx cosx 的最大值和最小值。
        </div>
        <div class="picks opts">
          <button
            v-for="o in subQuiz.options"
            :key="o.key"
            :class="{ on: subQuiz.sel === o.key }"
            @click="pickQuiz(subQuiz, o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!subQuiz.sel" @click="subQuiz.checked = true">提交答案</button>
        </div>
        <div v-if="subQuiz.checked" class="row" :class="subQuiz.sel === subQuiz.answer ? 'ok' : 'bad'">
          <b>{{ subQuiz.sel === subQuiz.answer ? '回答正确！' : '再想一想' }}</b>
          <span>{{ subQuiz.sel === subQuiz.answer ? subQuiz.rightTip : subQuiz.wrongTip }}</span>
        </div>
      </div>

      <div class="formula">t = sinx + cosx ∈ [−√2, √2]，y = ½(t+1)² − 1</div>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="换元与二次函数最值">
        <line :x1="L" :y1="CY" :x2="R + 12" :y2="CY" stroke="#94a3b8" stroke-width="1.5" />
        <line :x1="px(0, subXmin, subXmax)" :y1="BOTTOM" :x2="px(0, subXmin, subXmax)" :y2="TOP" stroke="#94a3b8" stroke-width="1.5" />
        <path :d="subCurve" fill="none" stroke="#60a5fa" stroke-width="2.5" />
        <circle :cx="px(subX, subXmin, subXmax)" :cy="py(subY, CY, 32)" r="5" fill="#f97316" />
      </svg>
      <div class="sliders">
        <label><span>动点 x = {{ fmt(subX) }}</span><input v-model.number="subX" type="range" min="0" :max="2 * Math.PI" step="0.02" /></label>
      </div>
      <div class="readout">
        <span>t = sinx+cosx = {{ fmt(subT) }}</span>
        <span>y = {{ fmt(subY) }}</span>
        <span>最大值 ½+√2 ≈ {{ fmt(SUB_QMAX) }}</span>
        <span>最小值 −1</span>
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div v-for="(s, i) in subSteps" :key="s" class="step" :class="{ active: i === 3 }">{{ s }}</div>
      </div>
      <p class="note">方法：sinx+cosx 与 sinx cosx 同时出现，设 t=sinx+cosx，用 (sinx+cosx)²=1+2sinx cosx 消元，化为二次函数在闭区间上的最值；换元后务必写出 t 的范围。</p>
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
