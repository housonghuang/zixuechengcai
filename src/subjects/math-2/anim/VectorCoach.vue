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

type Tab = 'concept' | 'linear' | 'dot' | 'basis' | 'coords' | 'triangle' | 'judge' | 'linear-simplify' | 'dot-param' | 'basis-coef' | 'coords-mod'
const props = defineProps<{ initialTab?: string; only?: string[] }>()

const allTabs: { key: Tab; label: string }[] = [
  { key: 'concept' as Tab, label: '概念与线性运算' },
  { key: 'linear' as Tab, label: '三点共线' },
  { key: 'dot' as Tab, label: '数量积' },
  { key: 'basis' as Tab, label: '基底分解' },
  { key: 'coords' as Tab, label: '坐标条件' },
  { key: 'triangle' as Tab, label: '中线与模' },
  { key: 'judge' as Tab, label: '概念辨析' },
  { key: 'linear-simplify' as Tab, label: '线性运算化简' },
  { key: 'dot-param' as Tab, label: '数量积与模综合' },
  { key: 'basis-coef' as Tab, label: '基底与系数' },
  { key: 'coords-mod' as Tab, label: '坐标求模与夹角' }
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
/* ================= 补充例题 ================= */
const exJudge = {
  title: '例题 下列说法中正确的是（　）。',
  quizTitle: '自测：选择正确的一项',
  options: [
    { key: 'A', text: '若 |a| = |b|，则 a = b' },
    { key: 'B', text: '零向量方向任意，且与任意向量平行' },
    { key: 'C', text: '单位向量都相等' },
    { key: 'D', text: '平行向量方向一定相同' }
  ],
  answer: 'B',
  wrongTip: '相等向量要求模相等且方向相同；单位向量模都为 1 但方向可不同；平行向量方向可以相同也可以相反。',
  rightTip: '零向量的方向任意，规定它与任意向量平行，所以 B 正确。',
  answerText: 'B。',
  analysis: 'A 错：模相等方向不一定相同；B 对：规定零向量与任意向量平行；C 错：单位向量方向不同就不相等；D 错：平行向量方向可相反。',
  steps: [
    '① 向量有两个要素：大小（模）和方向；两个向量相等必须模相等且方向相同。',
    '② 零向量模为 0，方向任意，规定它与任意向量平行；单位向量模为 1，每个方向都有一个单位向量。',
    '③ 平行向量（共线向量）方向相同或相反；相反向量模相等、方向相反。',
    '④ 向量不能比较大小，但向量的模是非负实数，可以比较大小。',
    '⑤ 方法：概念辨析逐项回到定义判断，重点检查“模相等是否配方向相同”“零向量与任意向量的平行规定”。'
  ],
  method: '概念题逐个选项对照定义，特别警惕“模相等就相等”“平行就同向”“零向量没有方向”等常见错误表述。'
}
const exLinearSimplify = {
  title: '例题 在 △ABC 中，D 为 BC 的中点，E 为 AD 的中点，用 AB、AC 表示向量 BE。',
  quizTitle: '自测：BE =（　）',
  options: [
    { key: 'A', text: '3/4 AB + 1/4 AC' },
    { key: 'B', text: '−3/4 AB + 1/4 AC' },
    { key: 'C', text: '1/4 AB − 3/4 AC' },
    { key: 'D', text: '1/2 AB + 1/2 AC' }
  ],
  answer: 'B',
  wrongTip: '先由中点得 AD = ½(AB+AC)，再得 AE = ¼(AB+AC)，最后 BE = AE − AB = −3/4 AB + 1/4 AC。',
  rightTip: 'AD = ½(AB+AC)，AE = ½AD = ¼(AB+AC)，所以 BE = AE − AB = −3/4 AB + 1/4 AC。',
  answerText: 'BE = −3/4 AB + 1/4 AC。',
  analysis: 'D 为 BC 中点，由中点向量公式 AD = ½(AB+AC)；E 为 AD 中点，所以 AE = ½AD = ¼(AB+AC)。于是 BE = AE − AB = ¼(AB+AC) − AB = −3/4 AB + 1/4 AC。',
  steps: [
    '① 看到中点，优先用中点向量公式：D 为 BC 中点 ⇒ AD = ½(AB+AC)。',
    '② E 为 AD 中点 ⇒ AE = ½AD = ¼(AB+AC)。',
    '③ 求 BE 用减法：BE = AE − AB（共起点 A，由 AB 终点指向 AE 终点）。',
    '④ 代入得 BE = ¼AB + ¼AC − AB = −3/4 AB + 1/4 AC。',
    '⑤ 方法：用基底表示向量时，从中点、重心等几何关系出发，逐步把目标向量拆成基底 AB、AC 的线性组合。'
  ],
  method: '中点向量公式 AD = ½(AB+AC) 是解题核心；求向量时统一用“共起点相减”或“首尾相接”，最后合并同类项。'
}
const dotParamDeg = ref(60)
const dotParamInfo = computed(() => {
  const th = (dotParamDeg.value * Math.PI) / 180
  const dot = 2 * Math.cos(th)
  return { dot: dot.toFixed(2), sum: Math.sqrt(5 + 2 * dot).toFixed(2), angle: dotParamDeg.value }
})
const exDotParam = {
  title: '例题 已知 |a| = 2，|b| = 1，a·b = 1。求 |a + b| 与 a 与 b 的夹角。',
  quizTitle: '自测：|a + b| =（　）',
  options: [
    { key: 'A', text: '√5' },
    { key: 'B', text: '√7' },
    { key: 'C', text: '3' },
    { key: 'D', text: '√3' }
  ],
  answer: 'B',
  wrongTip: '|a+b|² = |a|² + 2a·b + |b|² = 4 + 2 + 1 = 7，所以 |a+b| = √7。',
  rightTip: '把模平方转化为数量积：|a+b|² = 4 + 2×1 + 1 = 7，开方得 √7。',
  answerText: '|a + b| = √7；夹角为 60°。',
  analysis: '|a+b|² = |a|² + 2a·b + |b|² = 4 + 2 + 1 = 7，所以 |a+b| = √7。设 a、b 夹角为 θ，则 cosθ = a·b/(|a||b|) = 1/(2×1) = 1/2，又 θ∈[0, π]，所以 θ = 60°。',
  steps: [
    '① 求模先平方：|a+b|² = |a|² + 2a·b + |b|²。',
    '② 代入 |a| = 2，|b| = 1，a·b = 1，得 |a+b|² = 4 + 2 + 1 = 7，|a+b| = √7。',
    '③ 求夹角用公式 cosθ = a·b/(|a||b|) = 1/(2×1) = 1/2。',
    '④ 因为夹角 θ∈[0, π]，所以 θ = 60°（或 π/3）。',
    '⑤ 方法：已知数量积、模求模或夹角时，平方展开与夹角公式是最常用的两条路；注意夹角范围 [0, π]。'
  ],
  method: '“求模先平方，求角用余弦”；注意 a·b > 0 只能说明夹角为锐角或 0°，判断锐角时要排除共线同向。'
}
const basisLam = ref(4)
const basisCoefInfo = computed(() => {
  const a = { x: 1, y: 2 }
  const b = { x: 2, y: basisLam.value }
  return { a, b, collinear: Math.abs(a.x * b.y - a.y * b.x) < 1e-9 }
})
const exBasisCoef = {
  title: '例题 设 e₁、e₂ 不共线，a = e₁ + 2e₂，b = 2e₁ + λe₂。若 a∥b，求 λ。',
  quizTitle: '自测：λ =（　）',
  options: [
    { key: 'A', text: '2' },
    { key: 'B', text: '3' },
    { key: 'C', text: '4' },
    { key: 'D', text: '−4' }
  ],
  answer: 'C',
  wrongTip: 'a∥b 且基底不共线，对应系数成比例：λ/2 = 2/1，所以 λ = 4。',
  rightTip: '由 a∥b 得 2e₁ + λe₂ = k(e₁+2e₂)，比较系数 k=2，λ=2k=4。',
  answerText: 'λ = 4。',
  analysis: '因为 e₁、e₂ 不共线，a∥b 且 b 可由 a 数乘得到：设 b = k a，则 2e₁ + λe₂ = k e₁ + 2k e₂，比较系数得 k = 2，λ = 2k = 4。',
  steps: [
    '① 基底 e₁、e₂ 不共线，向量在该基底下的表示唯一。',
    '② a∥b 且 a≠0，所以存在实数 k 使 b = k a。',
    '③ 即 2e₁ + λe₂ = k(e₁ + 2e₂) = k e₁ + 2k e₂。',
    '④ 由系数唯一性：k = 2，λ = 2k = 4。',
    '⑤ 方法：用基底表示后，“共线 ⇔ 对应系数成比例”；也可用坐标交叉相乘差为 0。'
  ],
  method: '基底不共线时表示唯一，共线问题转化为“存在 λ 使 b=λa”或系数成比例；注意书写时说明基底不共线。'
}
const cmodX = ref(-2)
const coordsModInfo = computed(() => {
  const a = { x: 1, y: 2 }
  const b = { x: cmodX.value, y: 1 }
  const dot = a.x * b.x + a.y * b.y
  const la = Math.sqrt(a.x * a.x + a.y * a.y)
  const lb = Math.sqrt(b.x * b.x + b.y * b.y)
  const sum = Math.sqrt((a.x + b.x) ** 2 + (a.y + b.y) ** 2)
  const cos = la * lb > 0 ? dot / (la * lb) : 0
  return { a, b, dot, la: la.toFixed(2), lb: lb.toFixed(2), sum: sum.toFixed(2), perp: Math.abs(dot) < 1e-9, cos: cos.toFixed(2) }
})
const exCoordsMod = {
  title: '例题 已知 a = (1, 2)，b = (−2, 1)。（1）求 |a|、|b|；（2）判断 a 与 b 是否垂直；（3）求 |a + b|。',
  quizTitle: '自测：|a + b| =（　）',
  options: [
    { key: 'A', text: '√10' },
    { key: 'B', text: '√5' },
    { key: 'C', text: '5' },
    { key: 'D', text: '√13' }
  ],
  answer: 'A',
  wrongTip: 'a + b = (1−2, 2+1) = (−1, 3)，所以 |a+b| = √((−1)²+3²) = √10。',
  rightTip: '先求坐标 a+b = (−1, 3)，再用模公式 √(x²+y²) 得 √10。',
  answerText: '（1）|a| = |b| = √5；（2）a·b = 0，所以 a⊥b；（3）|a+b| = √10。',
  analysis: '|a| = √(1²+2²) = √5，|b| = √((−2)²+1²) = √5；a·b = 1×(−2) + 2×1 = 0，所以 a⊥b；a+b = (−1, 3)，|a+b| = √(1+9) = √10。',
  steps: [
    '① 模的坐标公式：|a| = √(x²+y²) = √(1+4) = √5，|b| = √(4+1) = √5。',
    '② 数量积坐标公式：a·b = x₁x₂ + y₁y₂ = 1×(−2) + 2×1 = 0。',
    '③ 由 a·b = 0 得 a⊥b（两向量均为非零向量）。',
    '④ a+b = (1−2, 2+1) = (−1, 3)，|a+b| = √((−1)²+3²) = √10。',
    '⑤ 方法：向量坐标化后，模用平方和开方、垂直用数量积为 0、夹角用余弦公式，几何问题转化为代数运算。'
  ],
  method: '坐标法三件套：模 √(x²+y²)、垂直 x₁x₂+y₁y₂=0、平行 x₁y₂−x₂y₁=0；运算前先写清坐标。'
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
    <template v-else-if="tab === 'concept'">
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
    <!-- 补充：概念辨析 -->
    <template v-else-if="tab === 'judge'">
      <CoachExample v-bind="exJudge">
        <svg class="m2-svg" viewBox="0 0 640 220" role="img" aria-label="向量概念辨析示意">
          <line x1="80" y1="150" x2="240" y2="150" stroke="#60a5fa" stroke-width="2.6" />
          <line x1="80" y1="150" x2="240" y2="150" stroke="#4ade80" stroke-width="2.6" stroke-dasharray="6 4" />
          <text x="250" y="145" font-size="12" fill="#93c5fd">a</text>
          <text x="250" y="165" font-size="12" fill="#86efac">与 a 相等的向量（平移后重合）</text>
          <line x1="80" y1="90" x2="160" y2="90" stroke="#f472b6" stroke-width="2.2" />
          <line x1="80" y1="90" x2="160" y2="90" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 4" />
          <text x="180" y="86" font-size="12" fill="#f9a8d4">单位向量（模 1，方向不同）</text>
          <text x="80" y="190" font-size="12" fill="#fde68a">零向量 0：方向任意，与任意向量平行</text>
        </svg>
        <div class="m2-readout"><span>模相等 + 方向相同 ⇒ 相等向量</span><span class="ok-text">零向量与任意向量平行</span></div>
      </CoachExample>
    </template>

    <!-- 补充：线性运算化简 -->
    <template v-else-if="tab === 'linear-simplify'">
      <CoachExample v-bind="exLinearSimplify">
        <svg class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="三角形中点向量化简">
          <polygon points="140,250 480,250 300,70" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
          <line x1="300" y1="70" x2="310" y2="250" stroke="#fbbf24" stroke-width="2.2" />
          <line x1="140" y1="250" x2="305" y2="160" stroke="#4ade80" stroke-width="2.2" />
          <text x="120" y="270" font-size="13" fill="#93c5fd">A</text>
          <text x="484" y="270" font-size="13" fill="#93c5fd">B</text>
          <text x="294" y="60" font-size="13" fill="#93c5fd">C</text>
          <text x="316" y="268" font-size="13" fill="#fbbf24">D（BC 中点）</text>
          <text x="286" y="158" font-size="13" fill="#86efac">E（AD 中点）</text>
          <text x="410" y="100" font-size="12" fill="#cbd5e1">AD = ½(AB + AC)</text>
          <text x="410" y="128" font-size="12" fill="#cbd5e1">AE = ¼(AB + AC)</text>
          <text x="410" y="156" font-size="12" fill="#fde68a">BE = AE − AB = −3/4 AB + 1/4 AC</text>
        </svg>
      </CoachExample>
    </template>

    <!-- 补充：数量积与模综合 -->
    <template v-else-if="tab === 'dot-param'">
      <CoachExample v-bind="exDotParam">
        <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="数量积与夹角演示">
          <line class="m2-axis" x1="90" y1="190" x2="500" y2="190" />
          <line class="m2-axis" x1="90" y1="210" x2="90" y2="40" />
          <line x1="90" y1="190" x2="90 + 180" y2="190" stroke="#60a5fa" stroke-width="2.6" />
          <line x1="90" y1="190" :x2="90 + 90 * Math.cos((dotParamDeg * Math.PI) / 180)" :y2="190 - 90 * Math.sin((dotParamDeg * Math.PI) / 180)" stroke="#f472b6" stroke-width="2.6" />
          <text x="276" y="184" font-size="12" fill="#93c5fd">a（|a|=2）</text>
          <text :x="90 + 90 * Math.cos((dotParamDeg * Math.PI) / 180) + 8" :y="190 - 90 * Math.sin((dotParamDeg * Math.PI) / 180) - 8" font-size="12" fill="#f9a8d4">b（|b|=1）</text>
          <text x="360" y="64" font-size="12" fill="#cbd5e1">θ = {{ dotParamDeg }}°</text>
          <text x="360" y="92" font-size="12" fill="#86efac">a·b = 2cosθ = {{ dotParamInfo.dot }}</text>
          <text x="360" y="120" font-size="12" fill="#fde68a">|a+b| = √(5+2a·b) = {{ dotParamInfo.sum }}</text>
        </svg>
        <div class="m2-sliders"><label><span>探索：夹角 θ = {{ dotParamDeg }}°</span><input v-model.number="dotParamDeg" type="range" min="0" max="180" step="5" /></label></div>
        <div class="m2-readout"><span>a·b = {{ dotParamInfo.dot }}</span><span class="ok-text">|a+b| = {{ dotParamInfo.sum }}</span></div>
      </CoachExample>
    </template>

    <!-- 补充：基底与系数 -->
    <template v-else-if="tab === 'basis-coef'">
      <CoachExample v-bind="exBasisCoef">
        <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="基底与共线系数演示">
          <line class="m2-axis" x1="90" y1="190" x2="360" y2="190" />
          <line class="m2-axis" x1="90" y1="190" x2="90" y2="40" />
          <line x1="90" y1="190" x2="90 + 60" y2="190" stroke="#60a5fa" stroke-width="2.2" />
          <line x1="90" y1="190" x2="90" y2="130" stroke="#93c5fd" stroke-width="2.2" />
          <line x1="90" y1="190" x2="90 + 60" y2="70" stroke="#86efac" stroke-width="2.6" />
          <line x1="90" y1="190" :x2="90 + 120" :y2="190 - basisLam * 60" stroke="#f472b6" stroke-width="2.6" />
          <text x="150" y="206" font-size="11" fill="#93c5fd">e₁</text>
          <text x="96" y="126" font-size="11" fill="#93c5fd">e₂</text>
          <text x="142" y="82" font-size="11" fill="#86efac">a = e₁+2e₂</text>
          <text :x="90 + 120" :y="190 - basisLam * 60" font-size="11" fill="#f9a8d4">b = 2e₁+λe₂</text>
          <text x="390" y="80" font-size="12" fill="#cbd5e1">λ = {{ basisLam }}</text>
          <text x="390" y="110" font-size="12" :fill="basisCoefInfo.collinear ? '#86efac' : '#94a3b8'">{{ basisCoefInfo.collinear ? 'a ∥ b（系数成比例）' : 'a 与 b 不共线' }}</text>
        </svg>
        <div class="m2-sliders"><label><span>λ = {{ basisLam }}</span><input v-model.number="basisLam" type="range" min="0" max="8" step="0.5" /></label></div>
        <div class="m2-readout"><span>a = e₁ + 2e₂</span><span>b = 2e₁ + {{ basisLam }}e₂</span><span v-if="basisCoefInfo.collinear" class="ok-text">a ∥ b</span></div>
      </CoachExample>
    </template>

    <!-- 补充：坐标求模与夹角 -->
    <template v-else>
      <CoachExample v-bind="exCoordsMod">
        <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="坐标求模与夹角演示">
          <line class="m2-axis" x1="70" y1="190" x2="360" y2="190" />
          <line class="m2-axis" x1="230" y1="250" x2="230" y2="40" />
          <line x1="230" y1="190" x2="230 + coordsModInfo.a.x * 40" :y2="190 - coordsModInfo.a.y * 40" stroke="#60a5fa" stroke-width="2.6" />
          <line x1="230" y1="190" :x2="230 + coordsModInfo.b.x * 40" :y2="190 - coordsModInfo.b.y * 40" stroke="#f472b6" stroke-width="2.6" />
          <text :x="230 + coordsModInfo.a.x * 40 + 6" :y="190 - coordsModInfo.a.y * 40" font-size="11" fill="#93c5fd">a=(1,2)</text>
          <text :x="230 + coordsModInfo.b.x * 40 - 50" :y="190 - coordsModInfo.b.y * 40 - 8" font-size="11" fill="#f9a8d4">b=({{ cmodX }},1)</text>
          <text x="390" y="64" font-size="12" fill="#cbd5e1">|a| ≈ {{ coordsModInfo.la }}，|b| ≈ {{ coordsModInfo.lb }}</text>
          <text x="390" y="92" font-size="12" fill="#86efac">a·b = {{ coordsModInfo.dot }}</text>
          <text x="390" y="120" font-size="12" fill="#fde68a">|a+b| ≈ {{ coordsModInfo.sum }}</text>
          <text x="390" y="150" font-size="12" :fill="coordsModInfo.perp ? '#86efac' : '#94a3b8'">{{ coordsModInfo.perp ? 'a ⊥ b' : 'cos〈a,b〉≈ ' + coordsModInfo.cos }}</text>
        </svg>
        <div class="m2-sliders"><label><span>探索：b 的横坐标 x = {{ cmodX }}</span><input v-model.number="cmodX" type="range" min="-3" max="3" step="1" /></label></div>
        <div class="m2-readout"><span>|a| ≈ {{ coordsModInfo.la }}</span><span>a·b = {{ coordsModInfo.dot }}</span><span class="ok-text">|a+b| ≈ {{ coordsModInfo.sum }}</span></div>
      </CoachExample>
    </template>
  </div>
</template>
