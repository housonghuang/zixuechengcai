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

type Tab = 'concept' | 'linear' | 'dot' | 'basis' | 'coords' | 'triangle'
const props = defineProps<{ initialTab?: string; only?: string[] }>()

const allTabs: { key: Tab; label: string }[] = [
  { key: 'concept' as Tab, label: '概念与线性运算' },
  { key: 'linear' as Tab, label: '三点共线' },
  { key: 'dot' as Tab, label: '数量积' },
  { key: 'basis' as Tab, label: '基底分解' },
  { key: 'coords' as Tab, label: '坐标条件' },
  { key: 'triangle' as Tab, label: '中线与模' }
]
const visibleTabs = computed(() =>
  props.only?.length ? allTabs.filter((t) => props.only!.includes(t.key)) : allTabs
)
const tab = ref<Tab>((props.initialTab as Tab) ?? 'linear')

/* ================= 例 1：三点共线 ================= */
const colX = ref(0.4)
const COL = { A: { x: 120, y: 260 }, B: { x: 520, y: 80 } }
const colP = computed(() => ({
  x: COL.B.x + colX.value * (COL.A.x - COL.B.x),
  y: COL.B.y + colX.value * (COL.A.y - COL.B.y)
}))
const colQuiz = makeQuiz(
  [
    { key: 'A', text: '−1' },
    { key: 'B', text: '0' },
    { key: 'C', text: '1' },
    { key: 'D', text: '2' }
  ],
  'C',
  '三点 A、B、P 共线的充要条件是 OP = x·OA + y·OB 且 x + y = 1，注意系数和固定为 1。',
  '因为 OP = x·OA + (1−x)·OB，令 y = 1−x，所以 x + y = 1。'
)
const colSteps = [
  '① 若 P、A、B 三点共线，则存在实数 t 使 AP = t·AB，即 OP − OA = t(OB − OA)，整理得 OP = (1−t)OA + t·OB。',
  '② 记 x = 1−t，y = t，则 OP = x·OA + y·OB，且 x + y = (1−t) + t = 1。',
  '③ 反过来，若 OP = x·OA + y·OB 且 x + y = 1，则 OP − OB = x(OA − OB)，即 BP = x·BA，所以 P、A、B 三点共线。',
  '④ 拖动滑块改变 x，点 P 始终在直线 AB 上，且 y = 1 − x 随 x 变化，验证 x + y = 1 恒成立。',
  '⑤ 方法：判断三点共线可用“共起点、系数和为 1”；也可直接用 AB = λ·AC。'
]
const colStep = ref(0)
function setColStep(i: number) {
  colStep.value = clamp(i, 0, colSteps.length - 1)
  colX.value = [0.2, 0.4, 0.6, 0.4, 0.7][colStep.value]
}

/* ================= 例 2：数量积 ================= */
const dotDeg = ref(60)
const DOT_A = { x: 3, y: 0 }
const dotInfo = computed(() => {
  const th = (dotDeg.value * Math.PI) / 180
  const b = { x: 2 * Math.cos(th), y: 2 * Math.sin(th) }
  const a = DOT_A
  const dot = a.x * b.x + a.y * b.y
  return {
    b,
    dot,
    cos: Math.cos(th).toFixed(3),
    angle: dotDeg.value,
    la: 3,
    lb: 2,
    proj: (dot / 2).toFixed(2),
    plus: Math.sqrt(9 + 4 + 2 * dot).toFixed(2),
    minus: Math.sqrt(9 + 4 - 2 * dot).toFixed(2)
  }
})
const dotQuiz = makeQuiz(
  [
    { key: 'A', text: '3' },
    { key: 'B', text: '6' },
    { key: 'C', text: '3√3' },
    { key: 'D', text: '−3' }
  ],
  'A',
  'a·b = |a||b|cosθ = 3×2×cos60° = 6×1/2 = 3，注意不要漏乘余弦。',
  'a·b = |a||b|cosθ = 3×2×cos60° = 3。'
)
const dotSteps = [
  '① 已知 |a| = 3，|b| = 2，夹角 θ = 60°，由定义 a·b = |a||b|cosθ = 3×2×1/2 = 3。',
  '② a 在 b 方向上的投影数量为 |a|cosθ = 3×1/2 = 3/2（也等于 a·b/|b| = 3/2）。',
  '③ |a+b|² = |a|² + 2a·b + |b|² = 9 + 6 + 4 = 19，所以 |a+b| = √19 ≈ 4.36。',
  '④ |a−b|² = |a|² − 2a·b + |b|² = 9 − 6 + 4 = 7，所以 |a−b| = √7 ≈ 2.65。',
  '⑤ 方法：求模先平方再开方；求夹角用 cosθ = a·b/(|a||b|)；注意 a·b>0 只说明夹角为锐角或 0°。'
]
const dotStep = ref(0)
function setDotStep(i: number) {
  dotStep.value = clamp(i, 0, dotSteps.length - 1)
  dotDeg.value = [60, 60, 60, 60, 120][dotStep.value]
}

/* ================= 例 3：基底分解 ================= */
const basisX = ref(2)
const basisY = ref(1)
const basisInfo = computed(() => {
  const a = { x: basisX.value + basisY.value, y: basisX.value - basisY.value }
  return { a, x: basisX.value, y: basisY.value }
})
const basisQuiz = makeQuiz(
  [
    { key: 'A', text: '1' },
    { key: 'B', text: '2' },
    { key: 'C', text: '3' },
    { key: 'D', text: '4' }
  ],
  'B',
  '由 (3, 1) = x(1, 1) + y(1, −1) 得 x+y=3、x−y=1，两式相加得 x=2。',
  '解方程组 x+y=3，x−y=1，得 x=2，y=1。'
)
const basisSteps = [
  '① 取基底 e₁ = (1, 1)，e₂ = (1, −1)，两个向量不共线，因此平面内任一向量都可唯一表示。',
  '② 设 (3, 1) = x e₁ + y e₂ = (x+y, x−y)，得方程组 x + y = 3，x − y = 1。',
  '③ 两式相加得 2x = 4，x = 2；代入得 y = 1。所以 (3, 1) = 2e₁ + e₂。',
  '④ 拖动滑块改变 x、y，右侧显示对应的向量 x e₁ + y e₂，观察不同的 (x, y) 对应不同的向量。',
  '⑤ 方法：用基底表示向量时，设 a = x e₁ + y e₂，利用坐标或几何关系列方程组求解；基底必须不共线。'
]
const basisStep = ref(0)
function setBasisStep(i: number) {
  basisStep.value = clamp(i, 0, basisSteps.length - 1)
  basisX.value = [1, 2, 2, 1.5, 2][basisStep.value]
  basisY.value = [1, 1, 1, 0.5, 1][basisStep.value]
}

/* ================= 例 4：坐标与垂直平行 ================= */
const coordX = ref(1)
const coordInfo = computed(() => {
  const a = { x: 2, y: 1 }
  const b = { x: coordX.value, y: 2 }
  return { dot: 2 * coordX.value + 2, cross: 2 * 2 - 1 * coordX.value, perp: Math.abs(2 * coordX.value + 2) < 1e-9, para: Math.abs(4 - coordX.value) < 1e-9 }
})
const coordQuiz = makeQuiz(
  [
    { key: 'A', text: '−1' },
    { key: 'B', text: '1' },
    { key: 'C', text: '−2' },
    { key: 'D', text: '4' }
  ],
  'A',
  'a⊥b ⇔ x₁x₂ + y₁y₂ = 0，即 2x + 1×2 = 0，解得 x = −1。',
  'a·b = 2x + 2 = 0，解得 x = −1。'
)
const coordSteps = [
  '① 已知 a = (2, 1)，b = (x, 2)，则 a·b = 2x + 1×2 = 2x + 2。',
  '② 若 a⊥b，则 a·b = 0，即 2x + 2 = 0，解得 x = −1。',
  '③ 若 a∥b，则 x₁y₂ − x₂y₁ = 0，即 2×2 − 1×x = 0，解得 x = 4。',
  '④ 拖动滑块改变 x，观察 a·b 的符号与两向量垂直/平行的条件何时成立。',
  '⑤ 方法：坐标法把几何关系转化为方程——垂直 ⇔ 数量积为 0，平行 ⇔ 交叉相乘之差为 0。'
]
const coordStep = ref(0)
function setCoordStep(i: number) {
  coordStep.value = clamp(i, 0, coordSteps.length - 1)
  coordX.value = [1, -1, 4, 1, -1][coordStep.value]
}

/* ================= 例 5：三角形中线 ================= */
const triB = ref(4)
const triC = ref(3)
const triA = ref(60)
const triInfo = computed(() => {
  const Ar = (triA.value * Math.PI) / 180
  const b = triB.value
  const c = triC.value
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(Ar))
  const median = 0.5 * Math.sqrt(2 * b * b + 2 * c * c - a * a)
  const dot = b * c * Math.cos(Ar)
  const S = 40
  const A = { x: 120, y: 300 }
  const B = { x: A.x + c * S * 0.75, y: A.y }
  const C = { x: A.x + b * S * Math.cos(Ar) * 0.75, y: A.y - b * S * Math.sin(Ar) * 0.75 }
  const D = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }
  return { a: a.toFixed(2), median: median.toFixed(2), dot: dot.toFixed(2), A, B, C, D, b, c }
})
const triQuiz = makeQuiz(
  [
    { key: 'A', text: '√3' },
    { key: 'B', text: '3' },
    { key: 'C', text: '√7' },
    { key: 'D', text: '2' }
  ],
  'A',
  'D 为 BC 中点，AD = ½(AB+AC)，平方得 |AD|² = ¼(|AB|²+|AC|²+2AB·AC) = ¼(4+4+4×1/2×2×1/2)=3，所以 |AD| = √3。',
  '|AD| = ½√(2b²+2c²−a²)，当 b=c=2、A=60° 时 a=2，代入得 ½√(8+8−4)=√3。'
)
const triSteps = [
  '① D 为 BC 中点，则 BD = DC，所以 AD = AB + BD = AB + ½BC = AB + ½(AC − AB) = ½(AB + AC)。',
  '② |AD|² = ¼(|AB|² + 2AB·AC + |AC|²) = ¼(c² + 2bc cosA + b²)。',
  '③ 当 b = AC = 2，c = AB = 2，A = 60° 时，AB·AC = 2×2×1/2 = 2，所以 |AD|² = ¼(4+4+4) = 3，|AD| = √3。',
  '④ 一般地，中点向量公式为 AD = ½(AB + AC)；若用三边表示中线长，则 AD = ½√(2b²+2c²−a²)。',
  '⑤ 方法：遇到中点优先用“向量中点公式”；把模平方转化为数量积，结合夹角求解。'
]
const triStep = ref(0)
function setTriStep(i: number) {
  triStep.value = clamp(i, 0, triSteps.length - 1)
  if (triStep.value === 0) { triB.value = 2; triC.value = 2; triA.value = 60 }
  else if (triStep.value === 2) { triB.value = 2; triC.value = 2; triA.value = 60 }
  else { triB.value = 4; triC.value = 3; triA.value = 60 }
}
/* ================= 例 6：概念与线性运算 ================= */
const conceptT = ref(0.5)
const conceptQuiz = makeQuiz(
  [
    { key: 'A', text: 'AC' },
    { key: 'B', text: 'BD' },
    { key: 'C', text: 'CA' },
    { key: 'D', text: 'DB' }
  ],
  'A',
  '在 ▱ABCD 中，AB 与 AD 是共起点 A 的两个邻边，由平行四边形法则，对角线 AC = AB + AD。',
  '以 AB、AD 为邻边作平行四边形 ABCD，共起点的对角线 AC 就是 AB + AD。'
)
const conceptSteps = [
  '① 平行四边形法则：以同一起点 A 的两个向量 AB、AD 为邻边作平行四边形 ABCD，则共起点的对角线 AC = AB + AD。',
  '② 减法法则：AB − AD = DB（共起点，连终点，指向被减向量的终点 B）；也可写成 AB − AD = AB + DA。',
  '③ 数乘：λa 与 a 共线，|λa| = |λ||a|；λ > 0 同向，λ < 0 反向，λ = 0 得零向量。',
  '④ 概念辨析：零向量方向任意且与任意向量平行；单位向量模为 1 但方向不一定相同；向量不能比较大小，模可以比较。',
  '⑤ 方法：线性运算化简优先画三角形/平行四边形；判断共线用 b = λa（a ≠ 0）；遇到中线想“中点向量公式”。'
]
const conceptStep = ref(0)
function setConceptStep(i: number) {
  conceptStep.value = clamp(i, 0, conceptSteps.length - 1)
  conceptT.value = [0.5, 0.2, 0.8, 0.5, 0.6][conceptStep.value]
}
</script>

<template>
  <div class="m2-anim vec-coach">
    <div class="m2-head">
      <span class="m2-title">平面向量 · 例题精讲</span>
      <span class="m2-sub">概念与线性运算、三点共线、数量积与投影、基底分解、坐标条件、三角形中线</span>
    </div>
<div class="m2-tabs">
      <button v-for="t in visibleTabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">{{ t.label }}</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'linear'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 1 设 O 为平面内任意一点，A、B、P 三点共线，且 OP = x·OA + y·OB。判断 x + y 的值，并说明理由。</div>
        <div class="m2-quiz-title">自测：x + y =（　）</div>
        <div class="m2-picks opts">
          <button v-for="o in colQuiz.options" :key="o.key" :class="{ on: colQuiz.sel === o.key }" @click="pickQuiz(colQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button>
        </div>
        <div class="m2-picks"><button :disabled="!colQuiz.sel" @click="colQuiz.checked = true">提交答案</button></div>
        <div v-if="colQuiz.checked" class="m2-row" :class="colQuiz.sel === colQuiz.answer ? 'ok' : 'bad'">
          <b>{{ colQuiz.sel === colQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + colQuiz.answer }}</b>
          <span>{{ colQuiz.sel === colQuiz.answer ? colQuiz.rightTip : colQuiz.wrongTip }}</span>
        </div>
      </div>
      <div class="m2-formula">三点共线 ⇔ OP = x·OA + y·OB 且 x + y = 1</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="三点共线演示">
        <line :x1="COL.A.x" :y1="COL.A.y" :x2="COL.B.x" :y2="COL.B.y" stroke="#60a5fa" stroke-width="2.2" />
        <circle :cx="COL.A.x" :cy="COL.A.y" r="6" fill="#93c5fd" />
        <circle :cx="COL.B.x" :cy="COL.B.y" r="6" fill="#93c5fd" />
        <circle :cx="colP.x" :cy="colP.y" r="7" fill="#fbbf24" />
        <text :x="COL.A.x - 20" :y="COL.A.y + 20" font-size="13" fill="#93c5fd">A</text>
        <text :x="COL.B.x + 8" :y="COL.B.y - 8" font-size="13" fill="#93c5fd">B</text>
        <text :x="colP.x + 8" :y="colP.y - 12" font-size="13" font-weight="700" fill="#fbbf24">P</text>
        <text x="360" y="40" font-size="12" fill="#cbd5e1">x = {{ colX.toFixed(2) }}，y = 1 − x = {{ (1 - colX).toFixed(2) }}</text>
        <text x="360" y="66" font-size="12" fill="#86efac">x + y = 1 恒成立</text>
      </svg>
      <div class="m2-sliders">
        <label><span>x = {{ colX.toFixed(2) }}</span><input v-model.number="colX" type="range" min="0" max="1" step="0.02" /></label>
      </div>
      <div class="m2-readout"><span>x = {{ colX.toFixed(2) }}</span><span>y = {{ (1 - colX).toFixed(2) }}</span><span class="ok-text">x + y = 1</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>x + y = 1。</span></div>
      <div class="m2-row"><b>解析</b><span>由 P、A、B 共线，AP = t·AB，即 OP − OA = t(OB − OA)，整理 OP = (1−t)OA + t·OB。令 x = 1−t，y = t，则 x+y = 1。反之若 x+y=1，则 OP − OB = x(OA − OB)，即 BP = x·BA，故三点共线。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in colSteps" :key="i" class="m2-step" :class="{ active: i === colStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="colStep === 0" @click="setColStep(colStep - 1)">上一步</button><button :disabled="colStep >= colSteps.length - 1" @click="setColStep(colStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>共起点、系数和为 1 是三点共线的向量充要条件；也可设 AP = t·AB 列方程，注意系数与点一一对应。</span></div>
    </template>

    <!-- 例 2 -->
    <template v-else-if="tab === 'dot'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 2 已知 |a| = 3，|b| = 2，a 与 b 的夹角为 60°。求 a·b、a 在 b 上的投影数量及 |a + b|。</div>
        <div class="m2-quiz-title">自测：a·b =（　）</div>
        <div class="m2-picks opts"><button v-for="o in dotQuiz.options" :key="o.key" :class="{ on: dotQuiz.sel === o.key }" @click="pickQuiz(dotQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!dotQuiz.sel" @click="dotQuiz.checked = true">提交答案</button></div>
        <div v-if="dotQuiz.checked" class="m2-row" :class="dotQuiz.sel === dotQuiz.answer ? 'ok' : 'bad'"><b>{{ dotQuiz.sel === dotQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + dotQuiz.answer }}</b><span>{{ dotQuiz.sel === dotQuiz.answer ? dotQuiz.rightTip : dotQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">a·b = |a||b|cosθ；|a ± b|² = |a|² ± 2a·b + |b|²</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="数量积演示">
        <line :x1="100" :y1="230" :x2="400" :y2="230" stroke="#60a5fa" stroke-width="3" />
        <line :x1="100" :y1="230" :x2="100 + dotInfo.b.x * 60" :y2="230 - dotInfo.b.y * 60" stroke="#f472b6" stroke-width="3" />
        <line :x1="100 + dotInfo.b.x * 60" :y1="230 - dotInfo.b.y * 60" :x2="100 + 3 * 60" :y2="230" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <circle cx="100" cy="230" r="4" fill="#94a3b8" />
        <text x="410" y="234" font-size="13" font-weight="700" fill="#93c5fd">a</text>
        <text :x="100 + dotInfo.b.x * 60 + 8" :y="230 - dotInfo.b.y * 60 - 8" font-size="13" font-weight="700" fill="#f9a8d4">b</text>
        <text x="110" y="250" font-size="11" fill="#94a3b8">|a| = 3</text>
        <text x="360" y="40" font-size="12" fill="#cbd5e1">夹角 θ = {{ dotDeg }}°，a·b = {{ fmt(dotInfo.dot) }}</text>
        <text x="360" y="66" font-size="12" fill="#cbd5e1">a 在 b 上的投影 = {{ dotInfo.proj }}</text>
        <text x="360" y="92" font-size="12" fill="#cbd5e1">|a+b| = √(9+4+2a·b) = {{ dotInfo.plus }}</text>
        <text x="360" y="118" font-size="12" fill="#cbd5e1">|a−b| = √(9+4−2a·b) = {{ dotInfo.minus }}</text>
      </svg>
      <div class="m2-sliders"><label><span>探索：夹角 θ = {{ dotDeg }}°</span><input v-model.number="dotDeg" type="range" min="0" max="180" step="5" /></label></div>
      <div class="m2-readout"><span>|a| = 3</span><span>|b| = 2</span><span>a·b = {{ fmt(dotInfo.dot) }}</span><span>投影 = {{ dotInfo.proj }}</span><span>|a+b| = {{ dotInfo.plus }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>a·b = 3；投影数量为 3/2；|a + b| = √19。</span></div>
      <div class="m2-row"><b>解析</b><span>a·b = |a||b|cos60° = 3×2×1/2 = 3；投影数量 = |a|cos60° = 3/2；|a+b|² = |a|² + 2a·b + |b|² = 9+6+4 = 19，所以 |a+b| = √19。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in dotSteps" :key="i" class="m2-step" :class="{ active: i === dotStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="dotStep === 0" @click="setDotStep(dotStep - 1)">上一步</button><button :disabled="dotStep >= dotSteps.length - 1" @click="setDotStep(dotStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>数量积定义“模乘模乘余弦”；求模先平方；投影可正可负可为零，等于 |a|cosθ；判断垂直用 a·b = 0。</span></div>
    </template>

    <!-- 例 3 -->
    <template v-else-if="tab === 'basis'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 3 取基底 e₁ = (1, 1)，e₂ = (1, −1)，将向量 (3, 1) 表示为 x e₁ + y e₂，求 x、y。</div>
        <div class="m2-quiz-title">自测：x =（　）</div>
        <div class="m2-picks opts"><button v-for="o in basisQuiz.options" :key="o.key" :class="{ on: basisQuiz.sel === o.key }" @click="pickQuiz(basisQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!basisQuiz.sel" @click="basisQuiz.checked = true">提交答案</button></div>
        <div v-if="basisQuiz.checked" class="m2-row" :class="basisQuiz.sel === basisQuiz.answer ? 'ok' : 'bad'"><b>{{ basisQuiz.sel === basisQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + basisQuiz.answer }}</b><span>{{ basisQuiz.sel === basisQuiz.answer ? basisQuiz.rightTip : basisQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">若 e₁、e₂ 不共线，则任意向量 a = x e₁ + y e₂ 的表示唯一</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="基底分解演示">
        <g transform="translate(140 170) scale(45 -45)">
          <line class="m2-axis" x1="-3" y1="0" x2="7" y2="0" />
          <line class="m2-axis" x1="0" y1="-3" x2="0" y2="5" />
          <line x1="0" y1="0" x2="1" y2="1" stroke="#60a5fa" stroke-width="10" stroke-linecap="round" opacity="0.7" />
          <line x1="0" y1="0" x2="1" y2="-1" stroke="#f472b6" stroke-width="10" stroke-linecap="round" opacity="0.7" />
          <line x1="0" y1="0" x2="basisInfo.x" y2="basisInfo.x" stroke="#60a5fa" stroke-width="2" stroke-dasharray="2 2" opacity="0.6" />
          <line x1="basisInfo.x" y1="basisInfo.x" x2="basisInfo.x + basisInfo.y" y2="basisInfo.x - basisInfo.y" stroke="#f472b6" stroke-width="2" stroke-dasharray="2 2" opacity="0.6" />
          <line x1="0" y1="0" x2="basisInfo.a.x" y2="basisInfo.a.y" stroke="#fbbf24" stroke-width="3" />
          <circle :cx="basisInfo.a.x" :cy="basisInfo.a.y" r="1.8" fill="#fbbf24" />
        </g>
        <text x="430" y="60" font-size="12" fill="#93c5fd">e₁ = (1, 1)</text>
        <text x="430" y="86" font-size="12" fill="#f9a8d4">e₂ = (1, −1)</text>
        <text x="430" y="118" font-size="12" fill="#fde68a">x = {{ basisInfo.x }}，y = {{ basisInfo.y }}</text>
        <text x="430" y="146" font-size="12" fill="#cbd5e1">x e₁ + y e₂ = ({{ fmt(basisInfo.a.x) }}, {{ fmt(basisInfo.a.y) }})</text>
      </svg>
      <div class="m2-sliders">
        <label><span>x = {{ basisX }}</span><input v-model.number="basisX" type="range" min="-2" max="4" step="0.5" /></label>
        <label><span>y = {{ basisY }}</span><input v-model.number="basisY" type="range" min="-2" max="4" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>x = {{ basisX }}</span><span>y = {{ basisY }}</span><span class="ok-text">x e₁ + y e₂ = ({{ fmt(basisInfo.a.x) }}, {{ fmt(basisInfo.a.y) }})</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>x = 2，y = 1，即 (3, 1) = 2e₁ + e₂。</span></div>
      <div class="m2-row"><b>解析</b><span>设 (3, 1) = x(1, 1) + y(1, −1) = (x+y, x−y)，得 x+y = 3，x−y = 1，解得 x = 2，y = 1。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in basisSteps" :key="i" class="m2-step" :class="{ active: i === basisStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="basisStep === 0" @click="setBasisStep(basisStep - 1)">上一步</button><button :disabled="basisStep >= basisSteps.length - 1" @click="setBasisStep(basisStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>平面向量基本定理保证基底不共线时表示唯一；用坐标表示列方程组，用几何表示画平行四边形。</span></div>
    </template>

    <!-- 例 4 -->
    <template v-else-if="tab === 'coords'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 4 已知 a = (2, 1)，b = (x, 2)。（1）若 a⊥b，求 x；（2）若 a∥b，求 x。</div>
        <div class="m2-quiz-title">自测：若 a⊥b，则 x =（　）</div>
        <div class="m2-picks opts"><button v-for="o in coordQuiz.options" :key="o.key" :class="{ on: coordQuiz.sel === o.key }" @click="pickQuiz(coordQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!coordQuiz.sel" @click="coordQuiz.checked = true">提交答案</button></div>
        <div v-if="coordQuiz.checked" class="m2-row" :class="coordQuiz.sel === coordQuiz.answer ? 'ok' : 'bad'"><b>{{ coordQuiz.sel === coordQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + coordQuiz.answer }}</b><span>{{ coordQuiz.sel === coordQuiz.answer ? coordQuiz.rightTip : coordQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">垂直：x₁x₂ + y₁y₂ = 0　　平行：x₁y₂ − x₂y₁ = 0</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="向量垂直平行演示">
        <g transform="translate(160 190) scale(40 -40)">
          <line class="m2-axis" x1="-3" y1="0" x2="8" y2="0" />
          <line class="m2-axis" x1="0" y1="-3" x2="0" y2="5" />
          <line x1="0" y1="0" x2="2" y2="1" stroke="#60a5fa" stroke-width="2.6" />
          <line x1="0" y1="0" :x2="coordX" y2="2" stroke="#f472b6" stroke-width="2.6" />
          <circle cx="2" cy="1" r="1.5" fill="#60a5fa" />
          <circle :cx="coordX" cy="2" r="1.5" fill="#f472b6" />
        </g>
        <text x="400" y="64" font-size="12" fill="#93c5fd">a = (2, 1)</text>
        <text x="400" y="92" font-size="12" fill="#f9a8d4">b = ({{ coordX }}, 2)</text>
        <text x="400" y="124" font-size="12" fill="#cbd5e1">a·b = 2x + 2 = {{ fmt(coordInfo.dot) }}</text>
        <text x="400" y="152" font-size="12" :fill="coordInfo.perp ? '#86efac' : '#94a3b8'">{{ coordInfo.perp ? 'a ⊥ b' : coordInfo.para ? 'a ∥ b' : '既不垂直也不平行' }}</text>
      </svg>
      <div class="m2-sliders"><label><span>x = {{ coordX }}</span><input v-model.number="coordX" type="range" min="-3" max="5" step="0.5" /></label></div>
      <div class="m2-readout"><span>a·b = {{ fmt(coordInfo.dot) }}</span><span>x₁y₂−x₂y₁ = {{ fmt(coordInfo.cross) }}</span><span v-if="coordInfo.perp" class="ok-text">a ⊥ b</span><span v-if="coordInfo.para" class="ok-text">a ∥ b</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>（1）x = −1；（2）x = 4。</span></div>
      <div class="m2-row"><b>解析</b><span>（1）a⊥b ⇔ a·b = 2x + 2 = 0，所以 x = −1。（2）a∥b ⇔ 2×2 − 1×x = 0，所以 x = 4。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in coordSteps" :key="i" class="m2-step" :class="{ active: i === coordStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="coordStep === 0" @click="setCoordStep(coordStep - 1)">上一步</button><button :disabled="coordStep >= coordSteps.length - 1" @click="setCoordStep(coordStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>坐标化后，几何条件直接变成代数方程；注意“向量平行”包含同向与反向两种情形。</span></div>
    </template>

    <!-- 例 5 -->
    <template v-else-if="tab === 'triangle'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 5 在 △ABC 中，AB = AC = 2，A = 60°，D 为 BC 的中点。求 |AD|。</div>
        <div class="m2-quiz-title">自测：|AD| =（　）</div>
        <div class="m2-picks opts"><button v-for="o in triQuiz.options" :key="o.key" :class="{ on: triQuiz.sel === o.key }" @click="pickQuiz(triQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!triQuiz.sel" @click="triQuiz.checked = true">提交答案</button></div>
        <div v-if="triQuiz.checked" class="m2-row" :class="triQuiz.sel === triQuiz.answer ? 'ok' : 'bad'"><b>{{ triQuiz.sel === triQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + triQuiz.answer }}</b><span>{{ triQuiz.sel === triQuiz.answer ? triQuiz.rightTip : triQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">D 为 BC 中点：AD = ½(AB + AC)；|AD| = ½√(2b² + 2c² − a²)</div>
      <svg class="m2-svg" viewBox="0 0 640 340" role="img" aria-label="三角形中线向量演示">
        <polygon :points="`${triInfo.A.x},${triInfo.A.y} ${triInfo.B.x},${triInfo.B.y} ${triInfo.C.x},${triInfo.C.y}`" fill="#1e293b" stroke="#60a5fa" stroke-width="2.2" />
        <line :x1="triInfo.A.x" :y1="triInfo.A.y" :x2="triInfo.D.x" :y2="triInfo.D.y" stroke="#fbbf24" stroke-width="2.6" />
        <circle :cx="triInfo.D.x" :cy="triInfo.D.y" r="5" fill="#fbbf24" />
        <text :x="triInfo.A.x - 16" :y="triInfo.A.y + 18" font-size="13" fill="#93c5fd">A</text>
        <text :x="triInfo.B.x + 6" :y="triInfo.B.y + 18" font-size="13" fill="#93c5fd">B</text>
        <text :x="triInfo.C.x - 14" :y="triInfo.C.y - 8" font-size="13" fill="#93c5fd">C</text>
        <text :x="triInfo.D.x + 8" :y="triInfo.D.y + 18" font-size="13" fill="#fbbf24">D</text>
        <text x="410" y="50" font-size="12" fill="#cbd5e1">AB = c = {{ fmt(triInfo.c) }}，AC = b = {{ fmt(triInfo.b) }}</text>
        <text x="410" y="76" font-size="12" fill="#cbd5e1">∠A = {{ triA }}°，BC = a = {{ triInfo.a }}</text>
        <text x="410" y="106" font-size="12" fill="#86efac">AB·AC = {{ triInfo.dot }}</text>
        <text x="410" y="134" font-size="12" fill="#fde68a">中线 |AD| = {{ triInfo.median }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>b = AC = {{ triB }}</span><input v-model.number="triB" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>c = AB = {{ triC }}</span><input v-model.number="triC" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>∠A = {{ triA }}°</span><input v-model.number="triA" type="range" min="20" max="150" step="5" /></label>
      </div>
      <div class="m2-readout"><span>a = {{ triInfo.a }}</span><span>AB·AC = {{ triInfo.dot }}</span><span class="ok-text">|AD| = {{ triInfo.median }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>|AD| = √3。</span></div>
      <div class="m2-row"><b>解析</b><span>D 为 BC 中点，AD = ½(AB + AC)。|AD|² = ¼(|AB|² + 2AB·AC + |AC|²) = ¼(4 + 2×2×2×cos60° + 4) = ¼(4+4+4) = 3，所以 |AD| = √3。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in triSteps" :key="i" class="m2-step" :class="{ active: i === triStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="triStep === 0" @click="setTriStep(triStep - 1)">上一步</button><button :disabled="triStep >= triSteps.length - 1" @click="setTriStep(triStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>中点向量公式 AD = ½(AB+AC)；求模先平方转化为数量积；中线长公式可由向量法直接推出。</span></div>
    </template>
    <!-- 例 6 -->
    <template v-else>
      <div class="m2-qbox">
        <div class="m2-qtitle">例 6 在平行四边形 ABCD 中，AB + AD =（　）；AB − AD =（　）。</div>
        <div class="m2-quiz-title">自测：AB + AD =（　）</div>
        <div class="m2-picks opts"><button v-for="o in conceptQuiz.options" :key="o.key" :class="{ on: conceptQuiz.sel === o.key }" @click="pickQuiz(conceptQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!conceptQuiz.sel" @click="conceptQuiz.checked = true">提交答案</button></div>
        <div v-if="conceptQuiz.checked" class="m2-row" :class="conceptQuiz.sel === conceptQuiz.answer ? 'ok' : 'bad'"><b>{{ conceptQuiz.sel === conceptQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + conceptQuiz.answer }}</b><span>{{ conceptQuiz.sel === conceptQuiz.answer ? conceptQuiz.rightTip : conceptQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">平行四边形法则：AB + AD = AC；减法：AB − AD = DB</div>
      <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="向量概念与线性运算演示">
        <defs>
          <marker id="vc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa" />
          </marker>
          <marker id="vc-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
          </marker>
        </defs>
        <polygon points="100,260 320,260 400,130 180,130" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <line x1="100" y1="260" x2="320" y2="260" stroke="#60a5fa" stroke-width="2.6" marker-end="url(#vc-arrow)" />
        <line x1="100" y1="260" x2="180" y2="130" stroke="#4ade80" stroke-width="2.6" marker-end="url(#vc-arrow)" />
        <line x1="100" y1="260" x2="400" y2="130" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#vc-arrow-amber)" />
        <circle :cx="100 + conceptT * 300" :cy="260 - conceptT * 130" r="6" fill="#fbbf24" />
        <text x="86" y="282" font-size="13" fill="#93c5fd">A</text>
        <text x="326" y="282" font-size="13" fill="#93c5fd">B</text>
        <text x="406" y="128" font-size="13" fill="#93c5fd">C</text>
        <text x="166" y="122" font-size="13" fill="#93c5fd">D</text>
        <text x="190" y="282" font-size="12" fill="#93c5fd">AB</text>
        <text x="118" y="190" font-size="12" fill="#86efac">AD</text>
        <text x="270" y="170" font-size="12" fill="#fde68a">AC = AB + AD</text>
        <text x="420" y="60" font-size="12" fill="#cbd5e1">P 在 AC 上：AP = t·AC，t = {{ conceptT.toFixed(2) }}</text>
        <text x="420" y="90" font-size="12" fill="#cbd5e1">AB − AD = DB（由 D 指向 B）</text>
        <text x="420" y="120" font-size="12" fill="#94a3b8">|λa| = |λ||a|，方向由 λ 正负决定</text>
      </svg>
      <div class="m2-sliders"><label><span>对角线上的点 P：t = {{ conceptT.toFixed(2) }}</span><input v-model.number="conceptT" type="range" min="0" max="1" step="0.05" /></label></div>
      <div class="m2-readout"><span>AB + AD = AC</span><span>AB − AD = DB</span><span class="ok-text">P = A + t·AC</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>AB + AD = AC；AB − AD = DB。</span></div>
      <div class="m2-row"><b>解析</b><span>由向量加法的平行四边形法则，共起点的对角线 AC = AB + AD；由减法法则，AB − AD = AB + DA = DB。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in conceptSteps" :key="i" class="m2-step" :class="{ active: i === conceptStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="conceptStep === 0" @click="setConceptStep(conceptStep - 1)">上一步</button><button :disabled="conceptStep >= conceptSteps.length - 1" @click="setConceptStep(conceptStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>概念辨析抓“零向量、单位向量、相等与共线”；线性化简化成三角形或平行四边形，减法口诀“共起点、连终点、指向被减向量终点”。</span></div>
    </template>
  </div>
</template>
