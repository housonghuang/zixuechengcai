<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

interface OptionItem { key: string; text: string }
interface Quiz { options: OptionItem[]; answer: string; wrongTip: string; rightTip: string; sel: string; checked: boolean }
function makeQuiz(options: OptionItem[], answer: string, wrongTip: string, rightTip: string): Quiz {
  return reactive({ options, answer, wrongTip, rightTip, sel: '', checked: false })
}
function pickQuiz(q: Quiz, key: string) {
  q.sel = key
  q.checked = false
}
function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}
const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2))

type Tab = 'concept' | 'ops' | 'geo' | 'period' | 'trig'
const props = defineProps<{ initialTab?: string; only?: string[] }>()

const allTabs: { key: Tab; label: string }[] = [
  { key: 'concept' as Tab, label: '概念分类' },
  { key: 'ops' as Tab, label: '四则运算' },
  { key: 'geo' as Tab, label: '几何意义' },
  { key: 'period' as Tab, label: 'i 的周期' },
  { key: 'trig' as Tab, label: '三角形式' }
]
const visibleTabs = computed(() =>
  props.only?.length ? allTabs.filter((t) => props.only!.includes(t.key)) : allTabs
)
const tab = ref<Tab>((props.initialTab as Tab) ?? 'concept')

/* ================= 例 1：复数的概念与分类 ================= */
const cm = ref(1)
const conceptInfo = computed(() => {
  const re = cm.value * cm.value - 4
  const im = cm.value + 2
  const type = im === 0 ? '实数' : re === 0 ? '纯虚数' : '虚数（非纯虚数）'
  return { re, im, type, z: `${fmt(re)} ${im >= 0 ? '+' : '−'} ${fmt(Math.abs(im))}i` }
})
const conceptQuiz = makeQuiz(
  [
    { key: 'A', text: '−2' },
    { key: 'B', text: '2' },
    { key: 'C', text: '±2' },
    { key: 'D', text: '0' }
  ],
  'B',
  '纯虚数要求实部为 0 且虚部不为 0：m² − 4 = 0 得 m = ±2，又 m + 2 ≠ 0 排除 m = −2，所以 m = 2。',
  '实部 m² − 4 = 0 ⇒ m = ±2；虚部 m + 2 ≠ 0 ⇒ m ≠ −2，所以 m = 2。'
)
const conceptSteps = [
  '① 复数 z = a + bi（a, b∈R），当 b = 0 时为实数；当 b ≠ 0 时为虚数；当 a = 0 且 b ≠ 0 时为纯虚数。',
  '② 本题实部 a = m² − 4，虚部 b = m + 2。若 z 为纯虚数，需 a = 0 且 b ≠ 0。',
  '③ 由 m² − 4 = 0 得 m = 2 或 m = −2；由 m + 2 ≠ 0 得 m ≠ −2，所以 m = 2。',
  '④ 若 z 为实数，则只需虚部 b = m + 2 = 0，得 m = −2；此时 z = 0。',
  '⑤ 方法：复数分类先看代数形式 z = a + bi 的实部、虚部，再按定义列方程（组），注意纯虚数要求 a = 0 且 b ≠ 0。'
]
const conceptStep = ref(0)
function setConceptStep(i: number) {
  conceptStep.value = clamp(i, 0, conceptSteps.length - 1)
  cm.value = [1, 1, 2, -2, 1][conceptStep.value]
}
const conceptSvg = computed(() => {
  const S = 26
  const CX = 180
  const CY = 160
  return {
    x: CX + conceptInfo.value.re * S,
    y: CY - conceptInfo.value.im * S,
    CX,
    CY,
    S
  }
})

/* ================= 例 2：复数的四则运算 ================= */
const opsA = ref(1)
const opsB = ref(2)
const opsInfo = computed(() => {
  const a = opsA.value
  const b = opsB.value
  const c = 1
  const d = -1
  return {
    z: `${fmt(a)} + ${fmt(b)}i`,
    w: '1 − i',
    sum: `${fmt(a + c)} + ${fmt(b + d)}i`,
    prod: `${fmt(a * c - b * d)} + ${fmt(a * d + b * c)}i`,
    quot: `${fmt((a * c + b * d) / 2)} + ${fmt((b * c - a * d) / 2)}i`,
    prodRe: a * c - b * d,
    prodIm: a * d + b * c,
    quotRe: (a * c + b * d) / 2,
    quotIm: (b * c - a * d) / 2
  }
})
const opsQuiz = makeQuiz(
  [
    { key: 'A', text: '−1/2 + 3/2 i' },
    { key: 'B', text: '1/2 + 3/2 i' },
    { key: 'C', text: '−1/2 − 3/2 i' },
    { key: 'D', text: '3/2 + 1/2 i' }
  ],
  'A',
  '分子分母同乘分母的共轭 1 + i：(1+2i)(1+i)/2 = (1 + 3i + 2i²)/2 = (−1 + 3i)/2 = −1/2 + 3/2 i。',
  '(1+2i)/(1−i) = (1+2i)(1+i)/[(1−i)(1+i)] = (−1+3i)/2 = −1/2 + 3/2 i。'
)
const opsSteps = [
  '① 加法：实部与实部、虚部与虚部分别相加减。z + w = (1 + 2i) + (1 − i) = 2 + i。',
  '② 乘法：按多项式展开，并用 i² = −1。z·w = (1+2i)(1−i) = 1 − i + 2i − 2i² = 3 + i。',
  '③ 除法：分子分母同乘分母的共轭复数，把分母实数化。',
  '④ z/w = (1+2i)/(1−i) = (1+2i)(1+i)/[(1−i)(1+i)] = (1 + i + 2i + 2i²)/2 = (−1+3i)/2 = −1/2 + 3/2 i。',
  '⑤ 方法：加减“实对实、虚对虚”；乘法“展开 + i²=−1”；除法“分母实数化（乘共轭）”，最后结果写成 a + bi 形式。'
]
const opsStep = ref(0)
function setOpsStep(i: number) {
  opsStep.value = clamp(i, 0, opsSteps.length - 1)
  opsA.value = 1
  opsB.value = 2
}

/* ================= 例 3：几何意义与模 ================= */
const geoA = ref(3)
const geoB = ref(-4)
const geoInfo = computed(() => {
  const a = geoA.value
  const b = geoB.value
  const mod = Math.hypot(a, b)
  const quadrant = a > 0 && b > 0 ? '第一象限' : a < 0 && b > 0 ? '第二象限' : a < 0 && b < 0 ? '第三象限' : a > 0 && b < 0 ? '第四象限' : '坐标轴上'
  return { a, b, mod: mod.toFixed(2), conj: `${fmt(a)} ${b >= 0 ? '−' : '+'} ${fmt(Math.abs(b))}i`, quadrant }
})
const geoSvg = computed(() => {
  const S = 26
  const CX = 190
  const CY = 150
  return { x: CX + geoInfo.value.a * S, y: CY - geoInfo.value.b * S, yc: CY + geoInfo.value.b * S, CX, CY, S }
})
const geoQuiz = makeQuiz(
  [
    { key: 'A', text: '7' },
    { key: 'B', text: '5' },
    { key: 'C', text: '25' },
    { key: 'D', text: '√7' }
  ],
  'B',
  '|z| = √(a² + b²) = √(3² + (−4)²) = √25 = 5。',
  '|z| 表示点 Z(a,b) 到原点的距离：|3 − 4i| = √(3² + (−4)²) = 5。'
)
const geoSteps = [
  '① 复数 z = a + bi 与复平面内的点 Z(a, b) 一一对应，也与向量 OZ 一一对应。',
  '② 复数 z = 3 − 4i 对应点 (3, −4)，位于第四象限；共轭复数 z̄ = 3 + 4i 对应点 (3, 4)，关于实轴对称。',
  '③ 模 |z| = √(a² + b²) 表示点 Z 到原点的距离：|3 − 4i| = √(3² + (−4)²) = 5。',
  '④ 两点 Z₁、Z₂ 的距离为 |z₁ − z₂|；若 z 对应向量，加减法对应向量的加减（平行四边形法则）。',
  '⑤ 方法：复数问题“见数想形”，利用复平面上的点、向量、距离解释模与加减法；共轭就是关于实轴对称。'
]
const geoStep = ref(0)
function setGeoStep(i: number) {
  geoStep.value = clamp(i, 0, geoSteps.length - 1)
  geoA.value = 3
  geoB.value = -4
}

/* ================= 例 4：i 的周期性 ================= */
const powN = ref(2025)
const periodInfo = computed(() => {
  const r = ((powN.value % 4) + 4) % 4
  const val = ['1', 'i', '−1', '−i'][r]
  return { r, val, quotient: Math.floor(powN.value / 4), rem: r }
})
const periodQuiz = makeQuiz(
  [
    { key: 'A', text: '1' },
    { key: 'B', text: 'i' },
    { key: 'C', text: '−1' },
    { key: 'D', text: '−i' }
  ],
  'B',
  'i 的幂以 4 为周期；2025 = 4×506 + 1，所以 i²⁰²⁵ = i¹ = i。',
  '2025 ÷ 4 余 1，i 的幂周期为 4：i¹ = i，i² = −1，i³ = −i，i⁴ = 1，所以 i²⁰²⁵ = i。'
)
const periodSteps = [
  '① 虚数单位 i 满足 i² = −1，由此得 i¹ = i，i² = −1，i³ = −i，i⁴ = 1，之后以 4 为周期循环。',
  '② 计算 i 的高次幂，只需把指数除以 4 看余数：2025 = 4×506 + 1，余数为 1。',
  '③ 所以 i²⁰²⁵ = i¹ = i。',
  '④ 常用结论：i⁴ᵏ = 1，i⁴ᵏ⁺¹ = i，i⁴ᵏ⁺² = −1，i⁴ᵏ⁺³ = −i（k∈Z）；(1+i)² = 2i，(1−i)² = −2i。',
  '⑤ 方法：遇到 i 的高次幂先“降幂”——用周期 4 化简；复数的模与共轭有 z·z̄ = |z|² = |z̄|²。'
]
const periodStep = ref(0)
function setPeriodStep(i: number) {
  periodStep.value = clamp(i, 0, periodSteps.length - 1)
  powN.value = [2025, 2025, 2025, 2024, 2026][periodStep.value]
}

/* ================= 例 5：三角形式与乘方 ================= */
const trigR = ref(2)
const trigDeg = ref(60)
const trigInfo = computed(() => {
  const th = (trigDeg.value * Math.PI) / 180
  const x = trigR.value * Math.cos(th)
  const y = trigR.value * Math.sin(th)
  const n = 3
  const rn = Math.pow(trigR.value, n)
  const ang = (trigDeg.value * n) % 360
  return {
    x: x.toFixed(2),
    y: y.toFixed(2),
    r: fmt(trigR.value),
    deg: trigDeg.value,
    n,
    rn: fmt(rn),
    ang,
    power: `${fmt(rn)}(cos ${ang}° + i sin ${ang}°)`,
    svgX: 190 + x * 42,
    svgY: 150 - y * 42
  }
})
const trigQuiz = makeQuiz(
  [
    { key: 'A', text: '−8' },
    { key: 'B', text: '8' },
    { key: 'C', text: '−8i' },
    { key: 'D', text: '8i' }
  ],
  'A',
  'z = 2(cos60° + i sin60°)，由棣莫弗定理 z³ = 2³(cos180° + i sin180°) = 8×(−1) = −8。',
  'r³ = 2³ = 8，3θ = 180°，cos180° = −1，sin180° = 0，所以 z³ = −8。'
)
const trigSteps = [
  '① 复数 z = 2(cos60° + i sin60°) 的模 r = 2，辐角 θ = 60°。',
  '② 化为代数形式：z = 2(1/2 + (√3/2)i) = 1 + √3 i。',
  '③ 棣莫弗定理：zⁿ = rⁿ(cos nθ + i sin nθ)，所以 z³ = 2³(cos180° + i sin180°)。',
  '④ 计算得 z³ = 8(−1 + 0i) = −8。',
  '⑤ 方法：复数三角形式 z = r(cosθ + i sinθ)，乘法“模相乘、辐角相加”，除法“模相除、辐角相减”，乘方用棣莫弗定理；注意辐角与模的对应。'
]
const trigStep = ref(0)
function setTrigStep(i: number) {
  trigStep.value = clamp(i, 0, trigSteps.length - 1)
  trigR.value = 2
  trigDeg.value = 60
}
</script>

<template>
  <div class="m2-anim complex-coach">
    <div class="m2-head">
      <span class="m2-title">复数 · 例题精讲</span>
      <span class="m2-sub">概念分类、四则运算、几何意义与模、i 的周期性、三角形式与乘方</span>
    </div>
<div class="m2-tabs">
      <button v-for="t in visibleTabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">{{ t.label }}</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'concept'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 1 已知 m∈R，复数 z = (m² − 4) + (m + 2)i。若 z 是纯虚数，求 m 的值。</div>
        <div class="m2-quiz-title">自测：z 为纯虚数时，m =（　）</div>
        <div class="m2-picks opts"><button v-for="o in conceptQuiz.options" :key="o.key" :class="{ on: conceptQuiz.sel === o.key }" @click="pickQuiz(conceptQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!conceptQuiz.sel" @click="conceptQuiz.checked = true">提交答案</button></div>
        <div v-if="conceptQuiz.checked" class="m2-row" :class="conceptQuiz.sel === conceptQuiz.answer ? 'ok' : 'bad'"><b>{{ conceptQuiz.sel === conceptQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + conceptQuiz.answer }}</b><span>{{ conceptQuiz.sel === conceptQuiz.answer ? conceptQuiz.rightTip : conceptQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">z = a + bi：b = 0 实数；b ≠ 0 虚数；a = 0 且 b ≠ 0 纯虚数</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="复数分类演示">
        <line class="m2-axis" :x1="conceptSvg.CX - 150" :y1="conceptSvg.CY" :x2="conceptSvg.CX + 150" :y2="conceptSvg.CY" />
        <line class="m2-axis" :x1="conceptSvg.CX" :y1="conceptSvg.CY + 110" :x2="conceptSvg.CX" :y2="conceptSvg.CY - 110" />
        <line :x1="conceptSvg.CX" :y1="conceptSvg.CY" :x2="conceptSvg.x" :y2="conceptSvg.y" stroke="#60a5fa" stroke-width="2.5" />
        <circle :cx="conceptSvg.x" :cy="conceptSvg.y" r="6" fill="#60a5fa" />
        <text :x="conceptSvg.x + 8" :y="conceptSvg.y - 8" font-size="12" font-weight="700" fill="#93c5fd">z = {{ conceptInfo.z }}</text>
        <text x="350" y="54" font-size="12" fill="#cbd5e1">m = {{ fmt(cm) }}</text>
        <text x="350" y="82" font-size="12" fill="#cbd5e1">实部 a = m² − 4 = {{ fmt(conceptInfo.re) }}</text>
        <text x="350" y="110" font-size="12" fill="#cbd5e1">虚部 b = m + 2 = {{ fmt(conceptInfo.im) }}</text>
        <text x="350" y="142" font-size="13" font-weight="700" fill="#fde68a">类型：{{ conceptInfo.type }}</text>
        <text x="350" y="176" font-size="11" fill="#94a3b8">实部为 0 且虚部不为 0 ⇔ 纯虚数</text>
      </svg>
      <div class="m2-sliders"><label><span>m = {{ fmt(cm) }}</span><input v-model.number="cm" type="range" min="-3" max="3" step="0.5" /></label></div>
      <div class="m2-readout"><span>实部 = {{ fmt(conceptInfo.re) }}</span><span>虚部 = {{ fmt(conceptInfo.im) }}</span><span class="ok-text">{{ conceptInfo.type }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>m = 2。</span></div>
      <div class="m2-row"><b>解析</b><span>z 为纯虚数需实部 m² − 4 = 0 且虚部 m + 2 ≠ 0。由 m² − 4 = 0 得 m = ±2，又 m ≠ −2，所以 m = 2。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in conceptSteps" :key="i" class="m2-step" :class="{ active: i === conceptStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="conceptStep === 0" @click="setConceptStep(conceptStep - 1)">上一步</button><button :disabled="conceptStep >= conceptSteps.length - 1" @click="setConceptStep(conceptStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>分类问题先指出实部、虚部，再按定义列方程；纯虚数别漏掉“虚部不为 0”；复数相等 ⇔ 实部相等且虚部相等。</span></div>
    </template>

    <!-- 例 2 -->
    <template v-else-if="tab === 'ops'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 2 已知 z = 1 + 2i，w = 1 − i。求 z + w、z·w 与 z/w。</div>
        <div class="m2-quiz-title">自测：z/w =（　）</div>
        <div class="m2-picks opts"><button v-for="o in opsQuiz.options" :key="o.key" :class="{ on: opsQuiz.sel === o.key }" @click="pickQuiz(opsQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!opsQuiz.sel" @click="opsQuiz.checked = true">提交答案</button></div>
        <div v-if="opsQuiz.checked" class="m2-row" :class="opsQuiz.sel === opsQuiz.answer ? 'ok' : 'bad'"><b>{{ opsQuiz.sel === opsQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + opsQuiz.answer }}</b><span>{{ opsQuiz.sel === opsQuiz.answer ? opsQuiz.rightTip : opsQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">(a + bi)(c + di) = (ac − bd) + (ad + bc)i；(a+bi)/(c+di) = (a+bi)(c−di)/(c²+d²)</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="复数运算演示">
        <line class="m2-axis" x1="40" y1="180" x2="360" y2="180" />
        <line class="m2-axis" x1="160" y1="280" x2="160" y2="30" />
        <line x1="160" y1="180" x2="160 + opsA * 45" y2="180 - opsB * 45" stroke="#60a5fa" stroke-width="2.5" />
        <line x1="160" y1="180" x2="205" y2="225" stroke="#f472b6" stroke-width="2.5" />
        <line x1="160" y1="180" x2="160 + (opsA + 1) * 45" y2="180 - (opsB - 1) * 45" stroke="#4ade80" stroke-width="2" stroke-dasharray="6 4" />
        <circle :cx="160 + opsA * 45" :cy="180 - opsB * 45" r="6" fill="#60a5fa" />
        <circle cx="205" cy="225" r="5" fill="#f472b6" />
        <circle :cx="160 + (opsA + 1) * 45" :cy="180 - (opsB - 1) * 45" r="5" fill="#4ade80" />
        <text :x="160 + opsA * 45 + 8" :y="180 - opsB * 45 - 8" font-size="12" fill="#93c5fd">z</text>
        <text x="212" y="236" font-size="12" fill="#f9a8d4">w</text>
        <text x="400" y="56" font-size="12" fill="#cbd5e1">z = {{ opsInfo.z }}，w = 1 − i</text>
        <text x="400" y="84" font-size="12" fill="#86efac">z + w = {{ opsInfo.sum }}</text>
        <text x="400" y="112" font-size="12" fill="#fde68a">z·w = {{ opsInfo.prod }}</text>
        <text x="400" y="140" font-size="12" fill="#93c5fd">z/w = {{ opsInfo.quot }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>z 实部 a = {{ fmt(opsA) }}</span><input v-model.number="opsA" type="range" min="-2" max="4" step="0.5" /></label>
        <label><span>z 虚部 b = {{ fmt(opsB) }}</span><input v-model.number="opsB" type="range" min="-2" max="4" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>z + w = {{ opsInfo.sum }}</span><span>z·w = {{ opsInfo.prod }}</span><span class="ok-text">z/w = {{ opsInfo.quot }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>z + w = 2 + i；z·w = 3 + i；z/w = −1/2 + 3/2 i。</span></div>
      <div class="m2-row"><b>解析</b><span>z + w = (1+1) + (2−1)i = 2 + i；z·w = (1+2i)(1−i) = 1 − i + 2i − 2i² = 3 + i；z/w = (1+2i)(1+i)/[(1−i)(1+i)] = (−1+3i)/2 = −1/2 + 3/2 i。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in opsSteps" :key="i" class="m2-step" :class="{ active: i === opsStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="opsStep === 0" @click="setOpsStep(opsStep - 1)">上一步</button><button :disabled="opsStep >= opsSteps.length - 1" @click="setOpsStep(opsStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>复数运算把 i 当作字母展开，遇到 i² 换成 −1；除法关键是乘分母共轭实现“分母实数化”；解完检查结果是否为 a + bi 形式。</span></div>
    </template>

    <!-- 例 3 -->
    <template v-else-if="tab === 'geo'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 3 已知复数 z = 3 − 4i。求 |z|、共轭复数 z̄，并指出 z 在复平面内对应的点所在象限。</div>
        <div class="m2-quiz-title">自测：|z| =（　）</div>
        <div class="m2-picks opts"><button v-for="o in geoQuiz.options" :key="o.key" :class="{ on: geoQuiz.sel === o.key }" @click="pickQuiz(geoQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!geoQuiz.sel" @click="geoQuiz.checked = true">提交答案</button></div>
        <div v-if="geoQuiz.checked" class="m2-row" :class="geoQuiz.sel === geoQuiz.answer ? 'ok' : 'bad'"><b>{{ geoQuiz.sel === geoQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + geoQuiz.answer }}</b><span>{{ geoQuiz.sel === geoQuiz.answer ? geoQuiz.rightTip : geoQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">z = a + bi ↔ 点 Z(a, b) ↔ 向量 OZ；|z| = √(a² + b²)</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="复数几何意义演示">
        <line class="m2-axis" :x1="geoSvg.CX - 150" :y1="geoSvg.CY" :x2="geoSvg.CX + 150" :y2="geoSvg.CY" />
        <line class="m2-axis" :x1="geoSvg.CX" :y1="geoSvg.CY + 120" :x2="geoSvg.CX" :y2="geoSvg.CY - 120" />
        <line :x1="geoSvg.CX" :y1="geoSvg.CY" :x2="geoSvg.x" :y2="geoSvg.y" stroke="#60a5fa" stroke-width="2.5" />
        <line :x1="geoSvg.x" :y1="geoSvg.y" :x2="geoSvg.x" :y2="geoSvg.CY" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" />
        <circle :cx="geoSvg.x" :cy="geoSvg.y" r="6" fill="#60a5fa" />
        <circle :cx="geoSvg.x" :cy="geoSvg.yc" r="5" fill="#f472b6" />
        <text :x="geoSvg.x + 8" :y="geoSvg.y - 8" font-size="12" font-weight="700" fill="#93c5fd">z = {{ fmt(geoInfo.a) }}{{ geoInfo.b >= 0 ? '+' : '−' }}{{ fmt(Math.abs(geoInfo.b)) }}i</text>
        <text :x="geoSvg.x + 8" :y="geoSvg.yc + 17" font-size="11" fill="#f9a8d4">z̄（关于实轴对称）</text>
        <text x="360" y="54" font-size="12" fill="#cbd5e1">点 Z({{ fmt(geoInfo.a) }}, {{ fmt(geoInfo.b) }})</text>
        <text x="360" y="82" font-size="12" fill="#cbd5e1">所在象限：{{ geoInfo.quadrant }}</text>
        <text x="360" y="110" font-size="12" fill="#86efac">|z| = √(a²+b²) = {{ geoInfo.mod }}</text>
        <text x="360" y="138" font-size="12" fill="#f9a8d4">z̄ = {{ geoInfo.conj }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>实部 a = {{ fmt(geoA) }}</span><input v-model.number="geoA" type="range" min="-4" max="4" step="0.5" /></label>
        <label><span>虚部 b = {{ fmt(geoB) }}</span><input v-model.number="geoB" type="range" min="-4" max="4" step="0.5" /></label>
      </div>
      <div class="m2-picks"><button @click="geoA = 3; geoB = -4">例 3：3 − 4i</button><button @click="geoA = -2; geoB = 3">第二象限：−2 + 3i</button><button @click="geoA = 0; geoB = 2">纯虚数：2i</button></div>
      <div class="m2-readout"><span>|z| = {{ geoInfo.mod }}</span><span>z̄ = {{ geoInfo.conj }}</span><span class="ok-text">{{ geoInfo.quadrant }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>|z| = 5，z̄ = 3 + 4i，z 对应的点 (3, −4) 在第四象限。</span></div>
      <div class="m2-row"><b>解析</b><span>|z| = √(3² + (−4)²) = √25 = 5；共轭复数为 3 + 4i；点 (3, −4) 横坐标正、纵坐标负，在第四象限。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in geoSteps" :key="i" class="m2-step" :class="{ active: i === geoStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="geoStep === 0" @click="setGeoStep(geoStep - 1)">上一步</button><button :disabled="geoStep >= geoSteps.length - 1" @click="setGeoStep(geoStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>“复数 ↔ 点 ↔ 向量”三位一体；求模用 √(a²+b²)；共轭关于实轴对称；|z₁−z₂| 表示两点距离。</span></div>
    </template>

    <!-- 例 4 -->
    <template v-else-if="tab === 'period'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 4 计算 i²⁰²⁵ 的值，并说明理由。</div>
        <div class="m2-quiz-title">自测：i²⁰²⁵ =（　）</div>
        <div class="m2-picks opts"><button v-for="o in periodQuiz.options" :key="o.key" :class="{ on: periodQuiz.sel === o.key }" @click="pickQuiz(periodQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!periodQuiz.sel" @click="periodQuiz.checked = true">提交答案</button></div>
        <div v-if="periodQuiz.checked" class="m2-row" :class="periodQuiz.sel === periodQuiz.answer ? 'ok' : 'bad'"><b>{{ periodQuiz.sel === periodQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + periodQuiz.answer }}</b><span>{{ periodQuiz.sel === periodQuiz.answer ? periodQuiz.rightTip : periodQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">i¹ = i，i² = −1，i³ = −i，i⁴ = 1；周期为 4</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="虚数单位幂周期演示">
        <line class="m2-axis" x1="110" y1="150" x2="290" y2="150" />
        <line class="m2-axis" x1="200" y1="250" x2="200" y2="40" />
        <circle cx="200" cy="150" r="70" fill="none" stroke="#64748b" stroke-width="1.5" />
        <g v-for="(pt, i) in [{ x: 270, y: 150, t: '1' }, { x: 200, y: 80, t: 'i' }, { x: 130, y: 150, t: '−1' }, { x: 200, y: 220, t: '−i' }]" :key="pt.t">
          <circle :cx="pt.x" :cy="pt.y" r="22" :fill="i === periodInfo.r ? '#fbbf24' : '#1e293b'" :stroke="i === periodInfo.r ? '#fbbf24' : '#60a5fa'" stroke-width="2" />
          <text :x="pt.x" :y="pt.y + 5" text-anchor="middle" font-size="14" font-weight="700" :fill="i === periodInfo.r ? '#0f172a' : '#93c5fd'">{{ pt.t }}</text>
        </g>
        <text x="330" y="60" font-size="12" fill="#cbd5e1">n = {{ powN }}</text>
        <text x="330" y="90" font-size="12" fill="#cbd5e1">{{ powN }} = 4×{{ periodInfo.quotient }} + {{ periodInfo.rem }}</text>
        <text x="330" y="122" font-size="13" font-weight="700" fill="#fde68a">i^{{ powN }} = {{ periodInfo.val }}</text>
        <text x="330" y="156" font-size="11" fill="#94a3b8">幂以 4 为周期循环</text>
      </svg>
      <div class="m2-sliders"><label><span>指数 n = {{ powN }}</span><input v-model.number="powN" type="range" min="2020" max="2028" step="1" /></label></div>
      <div class="m2-readout"><span>n mod 4 = {{ periodInfo.rem }}</span><span class="ok-text">i^{{ powN }} = {{ periodInfo.val }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>i²⁰²⁵ = i。</span></div>
      <div class="m2-row"><b>解析</b><span>因为 i⁴ = 1，i 的幂以 4 为周期。2025 = 4×506 + 1，所以 i²⁰²⁵ = (i⁴)⁵⁰⁶·i = i。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in periodSteps" :key="i" class="m2-step" :class="{ active: i === periodStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="periodStep === 0" @click="setPeriodStep(periodStep - 1)">上一步</button><button :disabled="periodStep >= periodSteps.length - 1" @click="setPeriodStep(periodStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>i 的高次幂先除以 4 看余数；常用 (1+i)² = 2i、(1−i)² = −2i 加速化简；z·z̄ = |z|² 可把模的平方转为复数乘法。</span></div>
    </template>

    <!-- 例 5 -->
    <template v-else>
      <div class="m2-qbox">
        <div class="m2-qtitle">例 5 已知复数 z = 2(cos60° + i sin60°)。（1）将 z 化为代数形式；（2）求 z³。</div>
        <div class="m2-quiz-title">自测：z³ =（　）</div>
        <div class="m2-picks opts"><button v-for="o in trigQuiz.options" :key="o.key" :class="{ on: trigQuiz.sel === o.key }" @click="pickQuiz(trigQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!trigQuiz.sel" @click="trigQuiz.checked = true">提交答案</button></div>
        <div v-if="trigQuiz.checked" class="m2-row" :class="trigQuiz.sel === trigQuiz.answer ? 'ok' : 'bad'"><b>{{ trigQuiz.sel === trigQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + trigQuiz.answer }}</b><span>{{ trigQuiz.sel === trigQuiz.answer ? trigQuiz.rightTip : trigQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">z = r(cosθ + i sinθ)；zⁿ = rⁿ(cos nθ + i sin nθ)</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="复数三角形式演示">
        <line class="m2-axis" x1="40" y1="150" x2="340" y2="150" />
        <line class="m2-axis" x1="190" y1="270" x2="190" y2="30" />
        <circle cx="190" cy="150" :r="trigR * 42" fill="none" stroke="#64748b" stroke-width="1.5" />
        <line x1="190" y1="150" :x2="trigInfo.svgX" :y2="trigInfo.svgY" stroke="#60a5fa" stroke-width="2.5" />
        <path :d="`M ${190 + 34} 150 A 34 34 0 0 0 ${190 + 34 * Math.cos((trigDeg * Math.PI) / 180)} ${150 - 34 * Math.sin((trigDeg * Math.PI) / 180)}`" fill="none" stroke="#fbbf24" stroke-width="2" />
        <circle :cx="trigInfo.svgX" :cy="trigInfo.svgY" r="6" fill="#60a5fa" />
        <text :x="trigInfo.svgX + 8" :y="trigInfo.svgY - 8" font-size="12" font-weight="700" fill="#93c5fd">z</text>
        <text x="370" y="56" font-size="12" fill="#cbd5e1">r = {{ trigInfo.r }}，θ = {{ trigInfo.deg }}°</text>
        <text x="370" y="84" font-size="12" fill="#cbd5e1">代数形式 z = {{ trigInfo.x }} + {{ trigInfo.y }}i</text>
        <text x="370" y="112" font-size="12" fill="#86efac">z^{{ trigInfo.n }} = {{ trigInfo.power }}</text>
        <text x="370" y="140" font-size="12" fill="#fde68a">r^{{ trigInfo.n }} = {{ trigInfo.rn }}，{{ trigInfo.n }}θ = {{ trigInfo.ang }}°</text>
      </svg>
      <div class="m2-sliders">
        <label><span>模 r = {{ fmt(trigR) }}</span><input v-model.number="trigR" type="range" min="1" max="2" step="0.1" /></label>
        <label><span>辐角 θ = {{ trigDeg }}°</span><input v-model.number="trigDeg" type="range" min="0" max="330" step="30" /></label>
      </div>
      <div class="m2-picks"><button @click="trigR = 2; trigDeg = 60">例 5：r=2，θ=60°</button><button @click="trigR = 1; trigDeg = 90">i：r=1，θ=90°</button><button @click="trigR = 1; trigDeg = 180">−1：r=1，θ=180°</button></div>
      <div class="m2-readout"><span>z = {{ trigInfo.x }} + {{ trigInfo.y }}i</span><span class="ok-text">z{{ trigInfo.n }} = {{ trigInfo.power }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>（1）z = 1 + √3 i；（2）z³ = −8。</span></div>
      <div class="m2-row"><b>解析</b><span>（1）z = 2(cos60° + i sin60°) = 2(1/2 + (√3/2)i) = 1 + √3 i。（2）由棣莫弗定理 z³ = 2³(cos180° + i sin180°) = 8(−1) = −8。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in trigSteps" :key="i" class="m2-step" :class="{ active: i === trigStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="trigStep === 0" @click="setTrigStep(trigStep - 1)">上一步</button><button :disabled="trigStep >= trigSteps.length - 1" @click="setTrigStep(trigStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>三角形式 z = r(cosθ + i sinθ)；乘法模相乘、辐角相加；乘方用棣莫弗定理；代数形式与三角形式互化时注意用 cos、sin 的特殊值。</span></div>
    </template>
  </div>
</template>
