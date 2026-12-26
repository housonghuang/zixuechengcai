<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import CoachExample from './CoachExample.vue'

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

type Tab = 'cosine' | 'sine' | 'shape' | 'area' | 'app' | 'app-distance' | 'app-route'
const props = defineProps<{ initialTab?: string; only?: string[] }>()

const allTabs: { key: Tab; label: string }[] = [
  { key: 'cosine' as Tab, label: '余弦定理' },
  { key: 'sine' as Tab, label: '正弦定理' },
  { key: 'shape' as Tab, label: '判断形状' },
  { key: 'area' as Tab, label: '面积最值' },
  { key: 'app' as Tab, label: '测量高度' },
  { key: 'app-distance' as Tab, label: '测量距离' },
  { key: 'app-route' as Tab, label: '方向角与距离' }
]
const visibleTabs = computed(() =>
  props.only?.length ? allTabs.filter((t) => props.only!.includes(t.key)) : allTabs
)
const tab = ref<Tab>((props.initialTab as Tab) ?? 'cosine')

/* ================= 例 1：余弦定理 ================= */
const cosB = ref(2)
const cosC = ref(3)
const cosA = ref(60)
const cosInfo = computed(() => {
  const Ar = (cosA.value * Math.PI) / 180
  const b = cosB.value
  const c = cosC.value
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(Ar))
  return { a: a.toFixed(2), b, c, Ar }
})
const cosQuiz = makeQuiz(
  [
    { key: 'A', text: '√7' },
    { key: 'B', text: '√13' },
    { key: 'C', text: '7' },
    { key: 'D', text: '5' }
  ],
  'A',
  '余弦定理 a² = b² + c² − 2bc cosA = 4 + 9 − 2×2×3×1/2 = 7，所以 a = √7。',
  'a² = b² + c² − 2bc cosA = 4 + 9 − 6 = 7，所以 a = √7。'
)
const cosSteps = [
  '① 已知 b = 2，c = 3，A = 60°，所求边 a 是角 A 的对边。',
  '② 由余弦定理 a² = b² + c² − 2bc cosA = 2² + 3² − 2×2×3×cos60°。',
  '③ 计算得 a² = 4 + 9 − 6 = 7，所以 a = √7。',
  '④ 若已知三边求角，用推论 cosA = (b² + c² − a²)/(2bc)；拖动滑块可观察 a 随 A、b、c 的变化。',
  '⑤ 方法：已知两边及其夹角求第三边用余弦定理；已知三边求角用余弦定理推论；注意大边对大角。'
]
const cosStep = ref(0)
function setCosStep(i: number) {
  cosStep.value = clamp(i, 0, cosSteps.length - 1)
  cosB.value = 2
  cosC.value = 3
  cosA.value = [60, 60, 60, 90, 120][cosStep.value]
}

/* ================= 例 2：正弦定理 ================= */
const sinA = ref(30)
const sinB = ref(45)
const sinBside = ref(2)
const sinInfo = computed(() => {
  const A = (sinA.value * Math.PI) / 180
  const B = (sinB.value * Math.PI) / 180
  const C = Math.PI - A - B
  if (C <= 0.01) return null
  const b = sinBside.value
  const a = (b * Math.sin(A)) / Math.sin(B)
  const c = (b * Math.sin(C)) / Math.sin(B)
  const S = 100
  const p = { x: 60, y: 290 }
  const q = { x: p.x + c * S, y: p.y }
  const r = { x: p.x + b * Math.cos(A) * S, y: p.y - b * Math.sin(A) * S }
  return { A: sinA.value, B: sinB.value, Cdeg: (C * 180) / Math.PI, a: a.toFixed(2), b: b.toFixed(2), c: c.toFixed(2), p, q, r, twoSolutions: false }
})
const sinQuiz = makeQuiz(
  [
    { key: 'A', text: '√2' },
    { key: 'B', text: '√3' },
    { key: 'C', text: '2√2' },
    { key: 'D', text: '1' }
  ],
  'A',
  '由正弦定理 a/sinA = b/sinB，a = b sinA/sinB = 2×(1/2)/(√2/2) = √2。',
  'a = b sinA/sinB = 2×sin30°/sin45° = 2×(1/2)/(√2/2) = √2。'
)
const sinSteps = [
  '① 已知 A = 30°，B = 45°，b = 2，要求角 A 的对边 a。',
  '② 由正弦定理 a/sinA = b/sinB，得 a = b sinA / sinB。',
  '③ 代入 a = 2×sin30°/sin45° = 2×(1/2)/(√2/2) = √2。',
  '④ 两角一边型可直接用正弦定理；若已知两边及其中一边的对角，求角时可能有两解，需用“大边对大角”判断。',
  '⑤ 方法：边角互化——a/sinA = b/sinB = c/sinC = 2R；求角优先用余弦定理避免多解，求边用正弦定理更直接。'
]
const sinStep = ref(0)
function setSinStep(i: number) {
  sinStep.value = clamp(i, 0, sinSteps.length - 1)
  sinA.value = 30
  sinB.value = 45
  sinBside.value = 2
}

/* ================= 例 3：判断形状 ================= */
const shapeA = ref(50)
const shapeInfo = computed(() => {
  const A = shapeA.value
  const B = shapeA.value === 45 ? 45 : 180 - 2 * A > 0 ? 180 - 2 * A : 40
  return { A, B }
})
const shapeQuiz = makeQuiz(
  [
    { key: 'A', text: '等腰三角形' },
    { key: 'B', text: '直角三角形' },
    { key: 'C', text: '等腰三角形或直角三角形' },
    { key: 'D', text: '等边三角形' }
  ],
  'C',
  'a cosA = b cosB 化角得 sin2A = sin2B，所以 2A = 2B 或 2A + 2B = 180°，即 A=B 或 A+B=90°，两种都可能。',
  '由正弦定理 sinA cosA = sinB cosB，即 sin2A = sin2B，得 A=B 或 A+B=90°，所以是等腰或直角三角形。'
)
const shapeSteps = [
  '① 已知 a cosA = b cosB。由正弦定理 a = 2R sinA，b = 2R sinB，代入得 sinA cosA = sinB cosB。',
  '② 利用二倍角公式 sin2A = 2sinA cosA，得 ½sin2A = ½sin2B，即 sin2A = sin2B。',
  '③ 因为 A、B∈(0, π)，所以 2A、2B∈(0, 2π)。由 sin2A = sin2B 得 2A = 2B 或 2A + 2B = π。',
  '④ 即 A = B（等腰）或 A + B = π/2（直角）。两种情况都可能，所以是等腰三角形或直角三角形。',
  '⑤ 方法：判断形状常用“边化角”或“角化边”：a = 2R sinA 把边化为角，a = b cosC + c cosB 等把角化为边；注意排除多解。'
]
const shapeStep = ref(0)
function setShapeStep(i: number) {
  shapeStep.value = clamp(i, 0, shapeSteps.length - 1)
  shapeA.value = [50, 50, 50, 45, 30][shapeStep.value]
}

/* ================= 例 4：面积最值 ================= */
const areaB = ref(2)
const areaInfo = computed(() => {
  const b = areaB.value
  const A = Math.PI / 3
  const a = 2
  const disc = a * a - b * b * Math.sin(A) * Math.sin(A)
  const valid = disc >= 0
  const c = valid ? b * Math.cos(A) + Math.sqrt(disc) : 0
  const area = valid ? 0.5 * b * c * Math.sin(A) : 0
  return { b: b.toFixed(2), c: c.toFixed(2), area: area.toFixed(3), valid }
})
const areaQuiz = makeQuiz(
  [
    { key: 'A', text: '√3' },
    { key: 'B', text: '2' },
    { key: 'C', text: '2√3' },
    { key: 'D', text: '4' }
  ],
  'A',
  '由余弦定理 4 = b² + c² − bc ≥ 2bc − bc = bc，所以 bc ≤ 4，S = ½bc sin60° ≤ ½×4×√3/2 = √3。',
  'a² = b² + c² − 2bc cosA ⇒ 4 = b² + c² − bc ≥ bc，S = ½bc sinA ≤ √3，当且仅当 b=c=2 时取到。'
)
const areaSteps = [
  '① 已知 a = 2，A = 60°，由余弦定理 a² = b² + c² − 2bc cosA，得 4 = b² + c² − bc。',
  '② 由基本不等式 b² + c² ≥ 2bc，得 4 = b² + c² − bc ≥ 2bc − bc = bc，所以 bc ≤ 4。',
  '③ 面积 S = ½bc sinA = ½bc×√3/2 = √3/4·bc ≤ √3/4×4 = √3。',
  '④ 当且仅当 b = c = 2 时取等号，此时三角形为等边三角形，最大面积为 √3。',
  '⑤ 方法：面积最值把“余弦定理 + 基本不等式”结合，先限边积 bc 的范围，再代入面积公式；也可用辅助角或二次函数。'
]
const areaStep = ref(0)
function setAreaStep(i: number) {
  areaStep.value = clamp(i, 0, areaSteps.length - 1)
  areaB.value = [2, 2, 1.5, 2, 2][areaStep.value]
}

/* ================= 例 5：测量高度 ================= */
const appD = ref(20)
const appAlpha = ref(30)
const appBeta = ref(45)
const appInfo = computed(() => {
  const a = (appAlpha.value * Math.PI) / 180
  const b = (appBeta.value * Math.PI) / 180
  const denom = 1 / Math.tan(a) - 1 / Math.tan(b)
  const h = denom > 1e-9 ? appD.value / denom : 0
  return { h: h.toFixed(2), denom, valid: denom > 1e-9 }
})
const appQuiz = makeQuiz(
  [
    { key: 'A', text: '10√3 m' },
    { key: 'B', text: '10(√3 + 1) m' },
    { key: 'C', text: '20√3 m' },
    { key: 'D', text: '20 m' }
  ],
  'B',
  '设塔高 h，由 h/tan30° − h/tan45° = 20，得 h(√3 − 1) = 20，h = 20/(√3−1) = 10(√3+1)。',
  'h cot30° − h cot45° = 20 ⇒ h(√3 − 1) = 20 ⇒ h = 10(√3 + 1) m。'
)
const appSteps = [
  '① 在塔底所在直线上取 A、B 两点，AB = 20 m，在 A 处测得塔顶仰角 30°，在 B 处测得仰角 45°（B 离塔更近）。',
  '② 设塔高为 h，则 A 到塔底距离为 h/tan30° = √3h，B 到塔底距离为 h/tan45° = h。',
  '③ 由 AB = √3h − h = 20，得 h = 20/(√3−1) = 10(√3+1) ≈ 27.32 m。',
  '④ 也可在三角形中用正弦定理：∠ADB = 15°，AB/sin15° = h/sin30° 求出 h（需先求 sin15°）。',
  '⑤ 方法：测量问题先画示意图，把实际量转化为三角形的边角；仰角、俯角是视线与水平线的夹角，注意区分。'
]
const appStep = ref(0)
function setAppStep(i: number) {
  appStep.value = clamp(i, 0, appSteps.length - 1)
  appD.value = 20
  appAlpha.value = [30, 30, 30, 30, 30][appStep.value]
  appBeta.value = [45, 45, 45, 45, 45][appStep.value]
}
/* ================= 补充应用例题 ================= */
const exAppDistance = {
  title: '例题 A、B 两点隔河相望。在河岸一侧选点 C，测得 AC = 50 m，BC = 80 m，∠ACB = 60°。求 AB 的长。',
  quizTitle: '自测：AB =（　）',
  options: [
    { key: 'A', text: '70 m' },
    { key: 'B', text: '√1900 m' },
    { key: 'C', text: '130 m' },
    { key: 'D', text: '50√2 m' }
  ],
  answer: 'A',
  wrongTip: '由余弦定理 AB² = AC² + BC² − 2·AC·BC·cos∠ACB = 2500 + 6400 − 4000 = 4900，所以 AB = 70 m。',
  rightTip: '已知两夹角两边求第三边用余弦定理：AB² = 50²+80²−2×50×80×cos60° = 4900，AB = 70。',
  answerText: 'AB = 70 m。',
  analysis: '在 △ABC 中，AC = 50，BC = 80，∠ACB = 60°。由余弦定理 AB² = AC² + BC² − 2·AC·BC·cos∠ACB = 2500 + 6400 − 2×50×80×1/2 = 4900，所以 AB = 70 m。',
  steps: [
    '① 把实际问题抽象为三角形：求隔河两点距离 AB，已知 AC = 50，BC = 80，夹角 ∠ACB = 60°。',
    '② 已知两边及其夹角，选择余弦定理：AB² = AC² + BC² − 2·AC·BC·cos∠ACB。',
    '③ 代入得 AB² = 2500 + 6400 − 4000 = 4900，所以 AB = 70 m。',
    '④ 检验：AB 为正值，结果符合实际距离范围。',
    '⑤ 方法：距离不可直接测量时，构造三角形，测量可测的两边及夹角，用余弦定理求第三边。'
  ],
  method: '测量距离常构造“两边夹角”或“两角一边”三角形：可测两边夹角用余弦定理，可测两角一边用正弦定理。'
}
const exAppRoute = {
  title: '例题 在一条东西走向的公路旁有 A、B 两个观测点，AB = 2 km（B 在 A 的正东）。在 A 测得目标 C 在北偏东 45° 方向，在 B 测得 C 在北偏西 45° 方向。求 AC 的长。',
  quizTitle: '自测：AC =（　）',
  options: [
    { key: 'A', text: '1 km' },
    { key: 'B', text: '√2 km' },
    { key: 'C', text: '2 km' },
    { key: 'D', text: '2√2 km' }
  ],
  answer: 'B',
  wrongTip: '∠CAB = 45°，∠CBA = 45°，所以 ∠ACB = 90°，△ABC 是等腰直角三角形，AC = BC = AB/√2 = √2 km。',
  rightTip: '由方位角得 ∠A = 45°、∠B = 45°，C = 90°，斜边 AB = 2，所以 AC = AB·sin45° = √2 km。',
  answerText: 'AC = √2 km。',
  analysis: '由题意，AB 为东西方向，A 处看 C 北偏东 45°，所以 ∠CAB = 45°；B 在 A 东侧，B 处看 C 北偏西 45°，所以 ∠CBA = 45°。于是 ∠ACB = 90°，△ABC 为等腰直角三角形，AC = AB·sin45° = 2×√2/2 = √2 km。',
  steps: [
    '① 画出东西方向的 AB，标出从 A 看 C 的北偏东 45°、从 B 看 C 的北偏西 45°。',
    '② 由方向角得 ∠CAB = 45°，∠CBA = 45°；三角形内角和得 ∠ACB = 90°。',
    '③ 在 Rt△ABC 中，斜边 AB = 2，∠CAB = 45°，所以 AC = AB·cos45° = 2×√2/2 = √2 km。',
    '④ 也可用正弦定理：AC/sin45° = AB/sin90°，同样得 AC = √2 km。',
    '⑤ 方法：方向角问题先画准“南北方向”的参照线，把方向角转化为三角形的内角，再用正弦定理或余弦定理。'
  ],
  method: '方向角从南北方向起算，画图时先画十字方向标；把方向角转化为三角形内角后，再选正弦定理或余弦定理求解。'
}
</script>

<template>
  <div class="m2-anim triangle-coach">
    <div class="m2-head">
      <span class="m2-title">解三角形 · 例题精讲</span>
      <span class="m2-sub">余弦定理、正弦定理、判断形状、面积最值、测量应用</span>
    </div>
<div class="m2-tabs">
      <button v-for="t in visibleTabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">{{ t.label }}</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'cosine'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 1 在 △ABC 中，b = 2，c = 3，A = 60°，求边 a。</div>
        <div class="m2-quiz-title">自测：a =（　）</div>
        <div class="m2-picks opts"><button v-for="o in cosQuiz.options" :key="o.key" :class="{ on: cosQuiz.sel === o.key }" @click="pickQuiz(cosQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!cosQuiz.sel" @click="cosQuiz.checked = true">提交答案</button></div>
        <div v-if="cosQuiz.checked" class="m2-row" :class="cosQuiz.sel === cosQuiz.answer ? 'ok' : 'bad'"><b>{{ cosQuiz.sel === cosQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + cosQuiz.answer }}</b><span>{{ cosQuiz.sel === cosQuiz.answer ? cosQuiz.rightTip : cosQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">a² = b² + c² − 2bc cosA；cosA = (b² + c² − a²)/(2bc)</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="余弦定理演示">
        <line x1="120" y1="250" :x2="120 + cosInfo.c * 55" y2="250" stroke="#60a5fa" stroke-width="2.4" />
        <line x1="120" y1="250" :x2="120 + cosInfo.b * Math.cos(cosInfo.Ar) * 55" :y2="250 - cosInfo.b * Math.sin(cosInfo.Ar) * 55" stroke="#4ade80" stroke-width="2.4" />
        <line :x1="120 + cosInfo.b * Math.cos(cosInfo.Ar) * 55" :y1="250 - cosInfo.b * Math.sin(cosInfo.Ar) * 55" :x2="120 + cosInfo.c * 55" y2="250" stroke="#f472b6" stroke-width="2.4" />
        <text x="130" y="270" font-size="12" fill="#fde68a">c = {{ cosC }}</text>
        <text :x="120 + cosInfo.b * Math.cos(cosInfo.Ar) * 55 - 44" :y="250 - cosInfo.b * Math.sin(cosInfo.Ar) * 55" font-size="12" fill="#86efac">b = {{ cosB }}</text>
        <text :x="(120 + cosInfo.c * 55 + 120 + cosInfo.b * Math.cos(cosInfo.Ar) * 55) / 2 - 24" :y="(250 + 250 - cosInfo.b * Math.sin(cosInfo.Ar) * 55) / 2" font-size="12" fill="#f9a8d4">a = {{ cosInfo.a }}</text>
        <text x="400" y="48" font-size="12" fill="#cbd5e1">A = {{ cosA }}°，b = {{ cosB }}，c = {{ cosC }}</text>
        <text x="400" y="76" font-size="12" fill="#86efac">a² = b²+c²−2bc cosA = {{ (cosInfo.b ** 2 + cosInfo.c ** 2 - 2 * cosInfo.b * cosInfo.c * Math.cos(cosInfo.Ar)).toFixed(2) }}</text>
        <text x="400" y="104" font-size="12" fill="#fde68a">a = {{ cosInfo.a }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>b = {{ cosB }}</span><input v-model.number="cosB" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>c = {{ cosC }}</span><input v-model.number="cosC" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>A = {{ cosA }}°</span><input v-model.number="cosA" type="range" min="30" max="150" step="5" /></label>
      </div>
      <div class="m2-readout"><span>a² = {{ (cosInfo.b ** 2 + cosInfo.c ** 2 - 2 * cosInfo.b * cosInfo.c * Math.cos(cosInfo.Ar)).toFixed(2) }}</span><span class="ok-text">a = {{ cosInfo.a }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>a = √7。</span></div>
      <div class="m2-row"><b>解析</b><span>由余弦定理 a² = b² + c² − 2bc cosA = 4 + 9 − 2×2×3×1/2 = 7，所以 a = √7。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in cosSteps" :key="i" class="m2-step" :class="{ active: i === cosStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="cosStep === 0" @click="setCosStep(cosStep - 1)">上一步</button><button :disabled="cosStep >= cosSteps.length - 1" @click="setCosStep(cosStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>“两边夹角求第三边”用余弦定理；“三边求角”用余弦定理推论；垂直时退化为勾股定理。</span></div>
    </template>

    <!-- 例 2 -->
    <template v-else-if="tab === 'sine'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 2 在 △ABC 中，A = 30°，B = 45°，b = 2，求边 a。</div>
        <div class="m2-quiz-title">自测：a =（　）</div>
        <div class="m2-picks opts"><button v-for="o in sinQuiz.options" :key="o.key" :class="{ on: sinQuiz.sel === o.key }" @click="pickQuiz(sinQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!sinQuiz.sel" @click="sinQuiz.checked = true">提交答案</button></div>
        <div v-if="sinQuiz.checked" class="m2-row" :class="sinQuiz.sel === sinQuiz.answer ? 'ok' : 'bad'"><b>{{ sinQuiz.sel === sinQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + sinQuiz.answer }}</b><span>{{ sinQuiz.sel === sinQuiz.answer ? sinQuiz.rightTip : sinQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">a/sinA = b/sinB = c/sinC = 2R</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="正弦定理演示">
        <template v-if="sinInfo">
          <polygon :points="`${sinInfo.p.x},${sinInfo.p.y} ${sinInfo.q.x},${sinInfo.q.y} ${sinInfo.r.x},${sinInfo.r.y}`" fill="#1e293b" stroke="#60a5fa" stroke-width="2.2" />
          <text :x="sinInfo.p.x - 16" :y="sinInfo.p.y + 16" font-size="12" fill="#93c5fd">A</text>
          <text :x="sinInfo.q.x + 6" :y="sinInfo.q.y + 16" font-size="12" fill="#93c5fd">B</text>
          <text :x="sinInfo.r.x - 12" :y="sinInfo.r.y - 8" font-size="12" fill="#93c5fd">C</text>
        </template>
        <text x="420" y="50" font-size="12" fill="#cbd5e1">A = {{ sinA }}°，B = {{ sinB }}°，C = {{ sinInfo ? sinInfo.Cdeg.toFixed(1) : '—' }}°</text>
        <text x="420" y="78" font-size="12" fill="#cbd5e1">a ≈ {{ sinInfo ? sinInfo.a : '—' }}</text>
        <text x="420" y="106" font-size="12" fill="#cbd5e1">b = {{ sinBside }}</text>
        <text x="420" y="134" font-size="12" fill="#fde68a">a = b sinA/sinB = {{ sinInfo ? sinInfo.a : '—' }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>A = {{ sinA }}°</span><input v-model.number="sinA" type="range" min="15" max="100" step="5" /></label>
        <label><span>B = {{ sinB }}°</span><input v-model.number="sinB" type="range" min="15" max="100" step="5" /></label>
        <label><span>b = {{ sinBside }}</span><input v-model.number="sinBside" type="range" min="1" max="4" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>a ≈ {{ sinInfo ? sinInfo.a : '—' }}</span><span>c ≈ {{ sinInfo ? sinInfo.c : '—' }}</span><span class="ok-text">a = b sinA/sinB</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>a = √2。</span></div>
      <div class="m2-row"><b>解析</b><span>由正弦定理 a/sinA = b/sinB，得 a = b sinA / sinB = 2×(1/2)/(√2/2) = √2。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in sinSteps" :key="i" class="m2-step" :class="{ active: i === sinStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="sinStep === 0" @click="setSinStep(sinStep - 1)">上一步</button><button :disabled="sinStep >= sinSteps.length - 1" @click="setSinStep(sinStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>正弦定理适合“两角一边”和“两边及一边对角”；注意可能有两解，需结合内角和与大边对大角检验。</span></div>
    </template>

    <!-- 例 3 -->
    <template v-else-if="tab === 'shape'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 3 在 △ABC 中，若 a cosA = b cosB，判断 △ABC 的形状。</div>
        <div class="m2-quiz-title">自测：该三角形是（　）</div>
        <div class="m2-picks opts"><button v-for="o in shapeQuiz.options" :key="o.key" :class="{ on: shapeQuiz.sel === o.key }" @click="pickQuiz(shapeQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!shapeQuiz.sel" @click="shapeQuiz.checked = true">提交答案</button></div>
        <div v-if="shapeQuiz.checked" class="m2-row" :class="shapeQuiz.sel === shapeQuiz.answer ? 'ok' : 'bad'"><b>{{ shapeQuiz.sel === shapeQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + shapeQuiz.answer }}</b><span>{{ shapeQuiz.sel === shapeQuiz.answer ? shapeQuiz.rightTip : shapeQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">a = 2R sinA，b = 2R sinB；sin2A = sin2B ⇒ A = B 或 A + B = 90°</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="判断三角形形状演示">
        <text x="40" y="40" font-size="12" fill="#cbd5e1">取 A = {{ shapeInfo.A }}°，B = {{ shapeInfo.B }}°，C = {{ (180 - shapeInfo.A - shapeInfo.B).toFixed(0) }}°</text>
        <text x="40" y="68" font-size="12" fill="#fbbf24">
          {{ shapeInfo.A === shapeInfo.B ? 'A = B，等腰三角形' : shapeInfo.A + shapeInfo.B === 90 ? 'A + B = 90°，直角三角形' : '一般三角形，不满足 a cosA = b cosB' }}
        </text>
        <g transform="translate(210 250) scale(45 -45)">
          <line class="m2-axis" x1="-4" y1="0" x2="5" y2="0" />
          <line class="m2-axis" x1="0" y1="-1" x2="0" y2="4" />
          <line x1="0" y1="0" x2="0" y2="3" stroke="#60a5fa" stroke-width="2.2" />
          <line x1="0" y1="0" x2="3" y2="0" stroke="#4ade80" stroke-width="2.2" />
          <line x1="0" y1="3" x2="3" y2="0" stroke="#f472b6" stroke-width="2.2" />
        </g>
      </svg>
      <div class="m2-sliders"><label><span>探索：A = {{ shapeA }}°</span><input v-model.number="shapeA" type="range" min="30" max="75" step="5" /></label></div>
      <div class="m2-readout"><span>A = {{ shapeInfo.A }}°</span><span>B = {{ shapeInfo.B }}°</span><span :class="{ 'ok-text': shapeInfo.A === shapeInfo.B || shapeInfo.A + shapeInfo.B === 90 }">{{ shapeInfo.A === shapeInfo.B ? '等腰' : shapeInfo.A + shapeInfo.B === 90 ? '直角' : '一般三角形' }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>等腰三角形或直角三角形。</span></div>
      <div class="m2-row"><b>解析</b><span>由正弦定理 a = 2R sinA，b = 2R sinB，代入 a cosA = b cosB 得 sinA cosA = sinB cosB，即 sin2A = sin2B。因为 A、B∈(0, π)，所以 2A = 2B 或 2A + 2B = π，即 A = B 或 A + B = π/2。故为等腰三角形或直角三角形。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in shapeSteps" :key="i" class="m2-step" :class="{ active: i === shapeStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="shapeStep === 0" @click="setShapeStep(shapeStep - 1)">上一步</button><button :disabled="shapeStep >= shapeSteps.length - 1" @click="setShapeStep(shapeStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>判断形状注意“边化角”与“角化边”；出现 sin2A = sin2B 时不要漏掉 A + B = 90° 的情形。</span></div>
    </template>

    <!-- 例 4 -->
    <template v-else-if="tab === 'area'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 4 在 △ABC 中，a = 2，A = 60°，求 △ABC 面积的最大值。</div>
        <div class="m2-quiz-title">自测：面积最大值为（　）</div>
        <div class="m2-picks opts"><button v-for="o in areaQuiz.options" :key="o.key" :class="{ on: areaQuiz.sel === o.key }" @click="pickQuiz(areaQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!areaQuiz.sel" @click="areaQuiz.checked = true">提交答案</button></div>
        <div v-if="areaQuiz.checked" class="m2-row" :class="areaQuiz.sel === areaQuiz.answer ? 'ok' : 'bad'"><b>{{ areaQuiz.sel === areaQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + areaQuiz.answer }}</b><span>{{ areaQuiz.sel === areaQuiz.answer ? areaQuiz.rightTip : areaQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">4 = b² + c² − bc ≥ 2bc − bc = bc ⇒ bc ≤ 4；S = ½bc sinA ≤ √3</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="面积最值演示">
        <line x1="110" y1="240" x2="410" y2="240" stroke="#60a5fa" stroke-width="2.5" />
        <line x1="110" y1="240" :x2="110 + 130 * Math.cos(Math.PI / 3)" :y2="240 - 130 * Math.sin(Math.PI / 3)" stroke="#4ade80" stroke-width="2.5" />
        <line :x1="110 + 130 * Math.cos(Math.PI / 3)" :y1="240 - 130 * Math.sin(Math.PI / 3)" x2="410" y2="240" stroke="#f472b6" stroke-width="2.5" />
        <text x="100" y="262" font-size="12" fill="#fde68a">a = 2</text>
        <text x="360" y="70" font-size="12" fill="#cbd5e1">b = {{ areaInfo.b }}，c = {{ areaInfo.c }}</text>
        <text x="360" y="98" font-size="12" fill="#fde68a">bc = {{ (Number(areaInfo.b) * Number(areaInfo.c)).toFixed(2) }}</text>
        <text x="360" y="126" font-size="12" fill="#86efac">面积 S = {{ areaInfo.area }}</text>
      </svg>
      <div class="m2-sliders"><label><span>b = {{ areaB }}</span><input v-model.number="areaB" type="range" min="1" max="2.3" step="0.05" /></label></div>
      <div class="m2-readout"><span>bc = {{ (Number(areaInfo.b) * Number(areaInfo.c)).toFixed(2) }}</span><span>S = {{ areaInfo.area }}</span><span class="ok-text">当 b = c = 2 时 S 最大为 √3</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>√3。</span></div>
      <div class="m2-row"><b>解析</b><span>由余弦定理 4 = b² + c² − bc，又 b² + c² ≥ 2bc，所以 4 ≥ bc，即 bc ≤ 4。S = ½bc sin60° = √3/4·bc ≤ √3，当且仅当 b = c = 2 时取等号。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in areaSteps" :key="i" class="m2-step" :class="{ active: i === areaStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="areaStep === 0" @click="setAreaStep(areaStep - 1)">上一步</button><button :disabled="areaStep >= areaSteps.length - 1" @click="setAreaStep(areaStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>面积最值常由余弦定理得到边的关系，再用基本不等式求 bc 的范围，最后代入面积公式；注意验证等号成立条件。</span></div>
    </template>

    <!-- 例 5 -->
    <template v-else-if="tab === 'app'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 5 在塔底所在直线上取 A、B 两点，AB = 20 m，在 A 处测得塔顶仰角 30°，在 B 处测得仰角 45°（B 离塔更近）。求塔高 h。</div>
        <div class="m2-quiz-title">自测：塔高 h =（　）</div>
        <div class="m2-picks opts"><button v-for="o in appQuiz.options" :key="o.key" :class="{ on: appQuiz.sel === o.key }" @click="pickQuiz(appQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!appQuiz.sel" @click="appQuiz.checked = true">提交答案</button></div>
        <div v-if="appQuiz.checked" class="m2-row" :class="appQuiz.sel === appQuiz.answer ? 'ok' : 'bad'"><b>{{ appQuiz.sel === appQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + appQuiz.answer }}</b><span>{{ appQuiz.sel === appQuiz.answer ? appQuiz.rightTip : appQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">h(1/tanα − 1/tanβ) = AB ⇒ h = AB / (cotα − cotβ)</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="测量塔高演示">
        <line x1="80" y1="250" x2="580" y2="250" stroke="#64748b" stroke-width="1.5" />
        <line x1="420" y1="250" x2="420" y2="70" stroke="#60a5fa" stroke-width="2.5" />
        <line x1="160" y1="250" x2="420" y2="70" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
        <line x1="330" y1="250" x2="420" y2="70" stroke="#f472b6" stroke-width="1.6" stroke-dasharray="5 4" />
        <circle cx="160" cy="250" r="4" fill="#93c5fd" />
        <circle cx="330" cy="250" r="4" fill="#f9a8d4" />
        <text x="150" y="270" font-size="12" fill="#93c5fd">A</text>
        <text x="322" y="270" font-size="12" fill="#f9a8d4">B</text>
        <text x="426" y="74" font-size="12" fill="#fde68a">塔顶</text>
        <text x="380" y="190" font-size="12" fill="#86efac">h = {{ appInfo.h }} m</text>
        <text x="200" y="230" font-size="11" fill="#fbbf24">α = {{ appAlpha }}°</text>
        <text x="330" y="230" font-size="11" fill="#f9a8d4">β = {{ appBeta }}°</text>
        <text x="230" y="274" font-size="11" fill="#94a3b8">AB = {{ appD }} m</text>
      </svg>
      <div class="m2-sliders">
        <label><span>AB = {{ appD }} m</span><input v-model.number="appD" type="range" min="10" max="50" step="5" /></label>
        <label><span>α = {{ appAlpha }}°</span><input v-model.number="appAlpha" type="range" min="15" max="50" step="5" /></label>
        <label><span>β = {{ appBeta }}°</span><input v-model.number="appBeta" type="range" min="35" max="70" step="5" /></label>
      </div>
      <div class="m2-readout"><span>AB = {{ appD }} m</span><span>α = {{ appAlpha }}°</span><span>β = {{ appBeta }}°</span><span class="ok-text">h ≈ {{ appInfo.h }} m</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>h = 10(√3 + 1) ≈ 27.32 m。</span></div>
      <div class="m2-row"><b>解析</b><span>A 到塔底距离为 h/tan30° = √3h，B 到塔底距离为 h/tan45° = h。由 √3h − h = 20 得 h = 20/(√3−1) = 10(√3+1) ≈ 27.32 m。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in appSteps" :key="i" class="m2-step" :class="{ active: i === appStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="appStep === 0" @click="setAppStep(appStep - 1)">上一步</button><button :disabled="appStep >= appSteps.length - 1" @click="setAppStep(appStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>测量问题三步：画示意图 → 标已知量（注意仰角、俯角、方向角）→ 选正弦或余弦定理求解，最后检验实际意义。</span></div>
    </template>
    <!-- 补充：测量距离 -->
    <template v-else-if="tab === 'app-distance'">
      <CoachExample v-bind="exAppDistance">
        <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="隔河测量距离示意">
          <path d="M60 190 Q 180 205 300 185 T 580 195" fill="none" stroke="#60a5fa" stroke-width="6" opacity="0.5" />
          <line x1="130" y1="110" x2="520" y2="110" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="6 4" />
          <line x1="130" y1="110" x2="325" y2="90" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 4" />
          <line x1="520" y1="110" x2="325" y2="90" stroke="#f472b6" stroke-width="2" />
          <circle cx="130" cy="110" r="5" fill="#93c5fd" />
          <circle cx="520" cy="110" r="5" fill="#93c5fd" />
          <circle cx="325" cy="90" r="5" fill="#f9a8d4" />
          <text x="118" y="100" font-size="12" fill="#93c5fd">A</text>
          <text x="528" y="104" font-size="12" fill="#93c5fd">B</text>
          <text x="330" y="78" font-size="12" fill="#f9a8d4">C</text>
          <text x="300" y="128" font-size="11" fill="#cbd5e1">∠ACB = 60°</text>
          <text x="180" y="150" font-size="11" fill="#fde68a">AC = 50</text>
          <text x="410" y="150" font-size="11" fill="#f9a8d4">BC = 80</text>
          <text x="300" y="60" font-size="12" fill="#86efac">AB = 70</text>
          <text x="70" y="230" font-size="11" fill="#94a3b8">河</text>
        </svg>
        <div class="m2-readout"><span>AC = 50</span><span>BC = 80</span><span>∠ACB = 60°</span><span class="ok-text">AB = 70 m</span></div>
      </CoachExample>
    </template>

    <!-- 补充：方向角 -->
    <template v-else>
      <CoachExample v-bind="exAppRoute">
        <svg class="m2-svg" viewBox="0 0 640 280" role="img" aria-label="方向角测量示意">
          <line x1="90" y1="220" x2="530" y2="220" stroke="#64748b" stroke-width="2" />
          <line x1="130" y1="220" x2="130" y2="70" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
          <line x1="380" y1="220" x2="380" y2="70" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
          <line x1="130" y1="220" x2="255" y2="95" stroke="#fbbf24" stroke-width="2" />
          <line x1="380" y1="220" x2="255" y2="95" stroke="#f472b6" stroke-width="2" />
          <circle cx="130" cy="220" r="5" fill="#93c5fd" />
          <circle cx="380" cy="220" r="5" fill="#93c5fd" />
          <circle cx="255" cy="95" r="5" fill="#f9a8d4" />
          <text x="116" y="240" font-size="12" fill="#93c5fd">A</text>
          <text x="386" y="240" font-size="12" fill="#93c5fd">B</text>
          <text x="260" y="84" font-size="12" fill="#f9a8d4">C</text>
          <text x="160" y="205" font-size="11" fill="#fde68a">45°</text>
          <text x="330" y="205" font-size="11" fill="#f9a8d4">45°</text>
          <text x="235" y="246" font-size="11" fill="#cbd5e1">AB = 2 km</text>
          <text x="360" y="120" font-size="12" fill="#86efac">∠ACB = 90°</text>
          <text x="360" y="144" font-size="12" fill="#fde68a">AC = √2 km</text>
        </svg>
        <div class="m2-readout"><span>∠A = 45°</span><span>∠B = 45°</span><span class="ok-text">∠C = 90°，AC = √2 km</span></div>
      </CoachExample>
    </template>
  </div>
</template>
