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

type Tab = 'intuitive' | 'metric' | 'sphere' | 'parallel' | 'perp' | 'shape' | 'relation' | 'shape-net' | 'intuitive-reverse' | 'metric-frustum' | 'sphere-inner' | 'relation-coplanar' | 'parallel-plane' | 'perp-face'
const props = defineProps<{ initialTab?: string; only?: string[] }>()

const allTabs: { key: Tab; label: string }[] = [
  { key: 'shape' as Tab, label: '基本立体图形' },
  { key: 'intuitive' as Tab, label: '斜二测' },
  { key: 'metric' as Tab, label: '表面积体积' },
  { key: 'sphere' as Tab, label: '外接球' },
  { key: 'parallel' as Tab, label: '线面平行' },
  { key: 'perp' as Tab, label: '线面角' },
  { key: 'relation' as Tab, label: '位置与异面角' },
  { key: 'shape-net' as Tab, label: '旋转体与展开图' },
  { key: 'intuitive-reverse' as Tab, label: '直观图还原原图' },
  { key: 'metric-frustum' as Tab, label: '圆台体积侧面积' },
  { key: 'sphere-inner' as Tab, label: '内切球' },
  { key: 'relation-coplanar' as Tab, label: '共面问题' },
  { key: 'parallel-plane' as Tab, label: '面面平行' },
  { key: 'perp-face' as Tab, label: '面面垂直' }
]
const visibleTabs = computed(() =>
  props.only?.length ? allTabs.filter((t) => props.only!.includes(t.key)) : allTabs
)
const tab = ref<Tab>((props.initialTab as Tab) ?? 'intuitive')

/* ================= 例 1：斜二测 ================= */
const side = ref(2)
const intuitiveInfo = computed(() => {
  const S原 = side.value * side.value
  const S直 = (Math.SQRT2 / 4) * S原
  const k = 26
  const y0 = 220
  const x0 = 150
  const orig = { x: x0, y: y0, w: side.value * k, h: side.value * k }
  const dx = side.value * k * Math.cos(Math.PI / 4)
  const dy = side.value * k * 0.5 * Math.sin(Math.PI / 4)
  const intuitive = `${x0 + 200},${y0} ${x0 + 200 + side.value * k},${y0} ${x0 + 200 + side.value * k + dx},${y0 - dy} ${x0 + 200 + dx},${y0 - dy}`
  return { S原, S直: S直.toFixed(2), orig, intuitive, dx, dy }
})
const intuitiveQuiz = makeQuiz(
  [
    { key: 'A', text: '4' },
    { key: 'B', text: '√2' },
    { key: 'C', text: '2√2' },
    { key: 'D', text: '2' }
  ],
  'B',
  '直观图面积 = 原图面积×√2/4 = 4×√2/4 = √2，记住斜二测面积比 √2/4。',
  'S原图 = 2×2 = 4，S直观图 = √2/4×4 = √2。'
)
const intuitiveSteps = [
  '① 斜二测画法规则：x 轴与 x′ 轴重合（平行于 x 轴的长度不变）；y′ 轴与 x′ 轴成 45°（或 135°）；平行于 y 轴的线段长度变为原来的一半。',
  '② 原图是边长为 2 的正方形，面积 S原 = 2×2 = 4。',
  '③ 画出直观图后，其仍是一个平行四边形，底为 2，高为 (2/2)×sin45° = √2/2。',
  '④ 直观图面积 = 2×(√2/2) = √2，恰好等于 (√2/4)×S原。',
  '⑤ 方法：记住面积关系 S直观图 = (√2/4)S原图；画图时“横不变、纵减半、角 45°”。'
]
const intuitiveStep = ref(0)
function setIntuitiveStep(i: number) {
  intuitiveStep.value = clamp(i, 0, intuitiveSteps.length - 1)
  side.value = [2, 2, 2, 2, 3][intuitiveStep.value]
}

/* ================= 例 2：圆柱 ================= */
const cylR = ref(2)
const cylH = ref(3)
const cylInfo = computed(() => {
  const r = cylR.value
  const h = cylH.value
  const lateral = 2 * Math.PI * r * h
  const surface = 2 * Math.PI * r * r + 2 * Math.PI * r * h
  const volume = Math.PI * r * r * h
  return {
    r,
    h,
    lateral: `${fmt(lateral / Math.PI)}π`,
    surface: `${fmt(surface / Math.PI)}π`,
    volume: `${fmt(volume / Math.PI)}π`,
    lateralNum: lateral / Math.PI,
    volumeNum: volume / Math.PI
  }
})
const cylQuiz = makeQuiz(
  [
    { key: 'A', text: '6π' },
    { key: 'B', text: '12π' },
    { key: 'C', text: '20π' },
    { key: 'D', text: '24π' }
  ],
  'B',
  '圆柱侧面积 S侧 = 2πrh = 2π×2×3 = 12π。',
  '侧面展开图是矩形，长 2πr = 4π，宽 h = 3，S侧 = 2πrh = 12π。'
)
const cylSteps = [
  '① 圆柱的侧面展开图是矩形：长为底面周长 2πr = 4π，宽为高 h = 3。',
  '② 侧面积 S侧 = 2πrh = 2π×2×3 = 12π。',
  '③ 表面积 S表 = 2S底 + S侧 = 2πr² + 2πrh = 8π + 12π = 20π。',
  '④ 体积 V = S底·h = πr²h = π×4×3 = 12π。',
  '⑤ 方法：柱体体积 = 底面积×高；侧面积用展开图法，注意“周长×高”对应矩形面积。'
]
const cylStep = ref(0)
function setCylStep(i: number) {
  cylStep.value = clamp(i, 0, cylSteps.length - 1)
  cylR.value = 2
  cylH.value = 3
}

/* ================= 例 3：外接球 ================= */
const boxA = ref(3)
const boxB = ref(4)
const boxC = ref(5)
const boxInfo = computed(() => {
  const diag = Math.sqrt(boxA.value ** 2 + boxB.value ** 2 + boxC.value ** 2)
  const R = diag / 2
  const surface = 4 * Math.PI * R * R
  return {
    diag: diag.toFixed(2),
    R: R.toFixed(2),
    surface: `${fmt(surface / Math.PI)}π`,
    surfaceNum: surface / Math.PI,
    volume: (boxA.value * boxB.value * boxC.value).toFixed(2)
  }
})
const boxQuiz = makeQuiz(
  [
    { key: 'A', text: '25π' },
    { key: 'B', text: '50π' },
    { key: 'C', text: '100π' },
    { key: 'D', text: '75π' }
  ],
  'B',
  '长方体对角线为 √(3²+4²+5²) = √50 = 5√2，即外接球直径 2R = 5√2，R² = 25/2，球表面积 = 4πR² = 50π。',
  '2R = √(3²+4²+5²) = 5√2 ⇒ R² = 25/2，S球 = 4πR² = 50π。'
)
const boxSteps = [
  '① 长方体的外接球球心是体对角线的中点，体对角线长等于外接球直径。',
  '② 体对角线 d = √(a² + b² + c²) = √(3² + 4² + 5²) = √50 = 5√2。',
  '③ 所以 2R = 5√2，R = 5√2/2，R² = 25/2。',
  '④ 外接球表面积 S = 4πR² = 4π×25/2 = 50π。',
  '⑤ 方法：长方体、正方体的外接球用“补形法”找直径；三条棱两两垂直的“墙角模型”也可补成长方体。'
]
const boxStep = ref(0)
function setBoxStep(i: number) {
  boxStep.value = clamp(i, 0, boxSteps.length - 1)
  boxA.value = 3
  boxB.value = 4
  boxC.value = 5
}

/* ================= 例 4：线面平行 ================= */
const parStep = ref(0)
const parSteps = [
  '① 在四棱锥 P-ABCD 中，底面 ABCD 为正方形，E 为 PD 的中点。要证 PB∥平面 AEC。',
  '② 连接 BD，交 AC 于 O，连接 EO。因为 ABCD 是正方形，所以 O 为 BD 的中点。',
  '③ 在 △PBD 中，O 为 BD 中点，E 为 PD 中点，所以 EO 是 △PBD 的中位线，EO∥PB。',
  '④ 又 EO⊂平面 AEC，PB⊄平面 AEC，由线面平行的判定定理得 PB∥平面 AEC。',
  '⑤ 方法：证线面平行找“线线平行”——常用中位线、平行四边形对边；写证明时务必交代“平面内一条线、平面外一条线”。'
]
const parQuiz = makeQuiz(
  [
    { key: 'A', text: '连接 PA、PB' },
    { key: 'B', text: '连接 BD 交 AC 于 O，连接 EO' },
    { key: 'C', text: '取 AD 中点 F，连接 EF' },
    { key: 'D', text: '连接 PC' }
  ],
  'B',
  '要证 PB∥平面 AEC，需要在平面 AEC 内找一条与 PB 平行的直线：连接 BD 交 AC 于 O，则 O 为 BD 中点，又 E 为 PD 中点，所以 EO∥PB。',
  '连接 BD 交 AC 于 O，连接 EO，利用中位线得 EO∥PB。'
)

/* ================= 例 5：线面角 ================= */
const perpStep = ref(0)
const perpSteps = [
  '① 在棱长为 1 的正方体 ABCD-A₁B₁C₁D₁ 中，求直线 AB₁ 与平面 ABCD 所成的角。',
  '② 因为 BB₁⊥平面 ABCD，所以 AB 是 AB₁ 在平面 ABCD 内的射影，∠B₁AB 就是 AB₁ 与平面 ABCD 所成的角。',
  '③ 在 Rt△ABB₁ 中，AB = 1，BB₁ = 1，所以 tan∠B₁AB = BB₁/AB = 1。',
  '④ 因为 ∠B₁AB 为锐角，所以 ∠B₁AB = 45°。',
  '⑤ 方法：求线面角先找（或作）垂线，再找射影，把空间角转化为直角三角形中的角；范围是 [0°, 90°]。'
]
const perpQuiz = makeQuiz(
  [
    { key: 'A', text: '30°' },
    { key: 'B', text: '45°' },
    { key: 'C', text: '60°' },
    { key: 'D', text: '90°' }
  ],
  'B',
  'BB₁⊥平面 ABCD，AB 是 AB₁ 的射影，所求角为 ∠B₁AB，tan∠B₁AB = 1，所以为 45°。',
  '∠B₁AB 为 AB₁ 与平面 ABCD 所成角，tan∠B₁AB = BB₁/AB = 1，故为 45°。'
)
/* ================= 例 6：基本立体图形 ================= */
type ShapeKey = 'prism' | 'pyramid' | 'frustum' | 'cylinder' | 'cone' | 'sphere'
const shapeSel = ref<ShapeKey>('prism')
const shapeKeys: ShapeKey[] = ['prism', 'pyramid', 'frustum', 'cylinder', 'cone', 'sphere']
const shapeNames: Record<ShapeKey, string> = {
  prism: '棱柱',
  pyramid: '棱锥',
  frustum: '棱台',
  cylinder: '圆柱',
  cone: '圆锥',
  sphere: '球'
}
const shapeDesc = computed(() => {
  const map: Record<ShapeKey, string> = {
    prism: '两个底面平行且全等，侧棱互相平行；侧面是平行四边形。',
    pyramid: '一个底面和一个公共顶点，侧面是三角形；底面可以是任意多边形。',
    frustum: '用平行于底面的平面截棱锥，底面与截面之间的部分；上下底面相似。',
    cylinder: '矩形绕一边旋转一周形成；轴截面是矩形。',
    cone: '直角三角形绕一条直角边旋转一周形成；轴截面是等腰三角形。',
    sphere: '半圆绕直径旋转一周形成；任意截面都是圆。'
  }
  return map[shapeSel.value]
})
const shapeQuiz = makeQuiz(
  [
    { key: 'A', text: '棱台的上、下底面全等' },
    { key: 'B', text: '棱柱的侧棱互相平行' },
    { key: 'C', text: '棱锥的底面一定是三角形' },
    { key: 'D', text: '圆柱的轴截面是圆' }
  ],
  'B',
  '棱柱的侧棱互相平行且相等，B 正确；棱台上下底面相似不一定全等；棱锥底面可以是任意多边形；圆柱轴截面是矩形。',
  '棱柱结构特征：两底面平行全等，侧棱互相平行且相等。'
)
const shapeSteps = [
  '① 多面体：棱柱有两个平行且全等的底面、侧棱互相平行；棱锥有一个底面和一个公共顶点；棱台由平行于底面的平面截棱锥得到，上下底面相似。',
  '② 旋转体：圆柱由矩形绕一边旋转得到，圆锥由直角三角形绕直角边旋转得到，圆台由直角梯形绕直角腰旋转得到，球由半圆绕直径旋转得到。',
  '③ 辨析：棱台的上下底面相似但不一定全等；棱锥底面可以是三角形、四边形等多边形；圆柱轴截面是矩形，圆锥轴截面是等腰三角形。',
  '④ 选择按钮切换几何体，观察右侧特征描述；考试中常结合展开图、截面、切接问题考查。',
  '⑤ 方法：结构辨析抓“底面形状、侧棱/母线、轴截面”；旋转体优先用轴截面把空间问题化为平面图形。'
]
const shapeStep = ref(0)
function setShapeStep(i: number) {
  shapeStep.value = clamp(i, 0, shapeSteps.length - 1)
  shapeSel.value = (['prism', 'cylinder', 'cone', 'frustum', 'sphere'] as ShapeKey[])[shapeStep.value]
}

/* ================= 例 7：位置关系与异面直线 ================= */
const relationShowAux = ref(true)
const relationQuiz = makeQuiz(
  [
    { key: 'A', text: '30°' },
    { key: 'B', text: '45°' },
    { key: 'C', text: '60°' },
    { key: 'D', text: '90°' }
  ],
  'C',
  '把 B₁C 平移到 A₁D，则 ∠BA₁D 就是异面直线 A₁B 与 B₁C 所成的角；△A₁BD 三边都是正方体面对角线，是等边三角形，所以为 60°。',
  'B₁C∥A₁D，连接 BD，则 △A₁BD 是等边三角形（三边均为面对角线），∠BA₁D = 60°。'
)
const relationSteps = [
  '① 正方体中 A₁B 与 B₁C 是异面直线；求异面直线所成角的方法是把其中一条平移，使两条直线相交。',
  '② 因为 B₁C∥A₁D（它们分别是相对面内的平行面对角线），把 B₁C 平移到 A₁D，则 A₁B 与 A₁D 相交于 A₁。',
  '③ ∠BA₁D 就是异面直线 A₁B 与 B₁C 所成的角。连接 BD。',
  '④ 设正方体棱长为 a，则 A₁B = A₁D = BD = √2a，所以 △A₁BD 是等边三角形，∠BA₁D = 60°。',
  '⑤ 方法：异面直线所成角范围 (0°, 90°]，平移顶点到同一点后用余弦定理或构造三角形求解；空间位置关系判断注意“异面直线不同在任何一个平面内”。'
]
const relationStep = ref(0)
function setRelationStep(i: number) {
  relationStep.value = clamp(i, 0, relationSteps.length - 1)
  relationShowAux.value = relationStep.value >= 1
}
/* ================= 补充例题 ================= */
const exShapeNet = {
  title: '例题 已知圆锥的侧面展开图是一个半圆，母线长为 4，求圆锥的底面半径。',
  quizTitle: '自测：底面半径 r =（　）',
  options: [
    { key: 'A', text: '1' },
    { key: 'B', text: '2' },
    { key: 'C', text: '4' },
    { key: 'D', text: '2√2' }
  ],
  answer: 'B',
  wrongTip: '半圆的弧长 = 展开图弧长 = 底面周长：π×4 = 2πr，所以 r = 2。',
  rightTip: '侧面展开图半圆半径等于母线 4，弧长 4π 等于底面周长 2πr，得 r = 2。',
  answerText: 'r = 2。',
  analysis: '圆锥侧面展开图是半径为母线 l = 4 的半圆，其弧长为 πl = 4π。展开图的弧长等于底面圆的周长 2πr，所以 2πr = 4π，r = 2。',
  steps: [
    '① 圆锥侧面展开图是扇形，扇形半径等于母线 l，扇形弧长等于底面圆的周长 2πr。',
    '② 本题展开图是半圆，半径为 l = 4，弧长 = ½×(2π×4) = 4π。',
    '③ 由 2πr = 4π 得 r = 2。',
    '④ 拓展：若展开图圆心角为 θ，则 θl = 2πr，即 r/l = θ/(2π)。',
    '⑤ 方法：侧面展开图“弧长 = 底面周长、半径 = 母线”，是圆锥、圆柱展开图问题的核心等量关系。'
  ],
  method: '圆锥展开图扇形：弧长 = 2πr，半径 = l；圆心角 θ = 2πr/l。抓住这两个等量关系列方程。'
}
const exIntuitiveReverse = {
  title: '例题 已知一个平面图形的斜二测直观图面积为 √2，求原图形的面积。',
  quizTitle: '自测：原图面积 =（　）',
  options: [
    { key: 'A', text: '1' },
    { key: 'B', text: '2' },
    { key: 'C', text: '4' },
    { key: 'D', text: '2√2' }
  ],
  answer: 'C',
  wrongTip: 'S直观图 = (√2/4)S原图，所以 S原图 = S直观图 × 4/√2 = √2 × 2√2 = 4。',
  rightTip: '原图面积是直观图的 2√2 倍：√2 × 2√2 = 4。',
  answerText: '原图面积为 4。',
  analysis: '由斜二测画法的面积关系 S直观图 = (√2/4)S原图，得 S原图 = (4/√2)S直观图 = 2√2×√2 = 4。',
  steps: [
    '① 斜二测画法中，平行于 x 轴的长度不变，平行于 y 轴的长度减半且夹角为 45°。',
    '② 面积关系：S直观图 = (√2/4)S原图，即 S原图 = 2√2·S直观图。',
    '③ 代入 S直观图 = √2，得 S原图 = 2√2×√2 = 4。',
    '④ 注意：面积比是固定值 √2/4，与图形形状无关。',
    '⑤ 方法：由直观图求原图面积直接用 S原图 = 2√2 S直观图；由原图求直观图面积乘 √2/4。'
  ],
  method: '斜二测面积公式双向使用：S直 = (√2/4)S原 ⇔ S原 = 2√2 S直；切记不是简单加减面积。'
}
const exMetricFrustum = {
  title: '例题 已知圆台的上底面半径为 1，下底面半径为 2，高为 3。求圆台的体积和侧面积。',
  quizTitle: '自测：圆台体积 V =（　）',
  options: [
    { key: 'A', text: '3π' },
    { key: 'B', text: '7π' },
    { key: 'C', text: '9π' },
    { key: 'D', text: '21π' }
  ],
  answer: 'B',
  wrongTip: 'V = ⅓πh(R²+Rr+r²) = ⅓π×3×(4+2+1) = 7π。',
  rightTip: '代入台体体积公式：⅓π×3×(2²+2×1+1²) = 7π。',
  answerText: 'V = 7π，侧面积 S侧 = 3√10π。',
  analysis: '由台体体积公式 V = ⅓πh(R² + Rr + r²) = ⅓π×3×(4+2+1) = 7π。母线 l = √(h²+(R−r)²) = √(9+1) = √10，侧面积 S侧 = π(R+r)l = π×3×√10 = 3√10π。',
  steps: [
    '① 圆台可看成大圆锥截去小圆锥，体积公式 V = ⅓πh(R²+Rr+r²)，其中 R=2，r=1，h=3。',
    '② 代入得 V = ⅓π×3×(4+2+1) = 7π。',
    '③ 求母线：l = √(h²+(R−r)²) = √(3²+1²) = √10。',
    '④ 侧面积 S侧 = π(R+r)l = π×(2+1)×√10 = 3√10π。',
    '⑤ 方法：台体问题常用“补成锥体”或直接套公式；侧面积展开为扇环，S侧 = π(R+r)l。'
  ],
  method: '台体体积 V = ⅓h(S₁+√(S₁S₂)+S₂)，圆台 S侧 = π(R+r)l，母线 l = √(h²+(R−r)²)。'
}
const exSphereInner = {
  title: '例题 棱长为 2 的正方体的内切球与外接球半径之比为（　）。',
  quizTitle: '自测：内切球半径 : 外接球半径 =（　）',
  options: [
    { key: 'A', text: '1 : 2' },
    { key: 'B', text: '1 : √2' },
    { key: 'C', text: '1 : √3' },
    { key: 'D', text: '1 : 3' }
  ],
  answer: 'C',
  wrongTip: '内切球直径等于棱长 2，r=1；外接球直径等于体对角线 2√3，R=√3，所以 r:R = 1:√3。',
  rightTip: '内切球半径 r = a/2 = 1，外接球半径 R = (√3/2)a = √3，故比为 1:√3。',
  answerText: '1 : √3。',
  analysis: '正方体内切球与六个面相切，直径等于棱长 a=2，所以 r=1；外接球过八个顶点，直径等于体对角线 √(2²+2²+2²)=2√3，所以 R=√3。因此 r:R = 1:√3。',
  steps: [
    '① 内切球与正方体六个面相切：球直径 = 棱长 a，r = a/2 = 1。',
    '② 外接球过正方体八个顶点：球直径 = 体对角线 √3 a = 2√3，R = √3。',
    '③ 所以内切球半径 : 外接球半径 = 1 : √3。',
    '④ 记忆：棱长 a 的正方体，内切球半径 a/2，棱切球半径 √2a/2，外接球半径 √3a/2。',
    '⑤ 方法：切接球问题抓“相切/过顶点”对应的几何距离，把直径或半径与棱长、面对角线、体对角线建立等式。'
  ],
  method: '正方体三球半径：内切 a/2、棱切 √2a/2、外接 √3a/2；长方体（墙角）外接球 2R = √(a²+b²+c²)。'
}
const exRelationCoplanar = {
  title: '例题 下列关于空间图形与平面的说法中，正确的是（　）。',
  quizTitle: '自测：选择正确的一项',
  options: [
    { key: 'A', text: '三点确定一个平面' },
    { key: 'B', text: '梯形一定是平面图形' },
    { key: 'C', text: '两两相交的三条直线一定确定一个平面' },
    { key: 'D', text: '四条边相等的四边形一定是平面图形' }
  ],
  answer: 'B',
  wrongTip: '三点共线时不能确定平面；梯形有一组对边平行，两条平行直线确定一个平面，所以梯形一定是平面图形。',
  rightTip: '梯形有平行对边，两条平行直线确定一个平面，故梯形的四个顶点共面，B 正确。',
  answerText: 'B。',
  analysis: 'A 错：共线的三点不能确定平面；B 对：梯形两底平行，两条平行直线确定一个平面，四个顶点在该平面内；C 错：三条直线交于同一点且不共面时确定三个平面；D 错：可构成空间四边形（如正四面体的两条对棱对应的四边形）。',
  steps: [
    '① 基本事实：不共线三点确定一个平面；两条相交或平行直线确定一个平面；一条直线和直线外一点确定一个平面。',
    '② 梯形有一组对边平行，两条平行直线确定一个平面，因此梯形四顶点共面，B 正确。',
    '③ A 缺少“不共线”条件；C 若三线共点且不共面，可确定 3 个平面；D 空间四边形的四边也可以相等。',
    '④ 判断共面常用“平移/相交直线”或“三点定面后验证第四点也在面内”。',
    '⑤ 方法：符号语言辨析抓住基本事实的前提条件，注意排除共线、共点等特殊情形。'
  ],
  method: '共面判断优先找“两条相交或平行直线”，用基本事实定面；举反例时常用共线三点、空间四边形、三线共点不共面。'
}
const exParallelPlane = {
  title: '例题 在正方体 ABCD-A₁B₁C₁D₁ 中，求证：平面 AB₁D₁ ∥ 平面 C₁BD。',
  quizTitle: '自测：能推出面面平行的是（　）',
  options: [
    { key: 'A', text: '一个平面内两条相交直线分别平行于另一个平面' },
    { key: 'B', text: '一个平面内有一条直线平行于另一个平面' },
    { key: 'C', text: '一个平面内两条平行直线分别平行于另一个平面' },
    { key: 'D', text: '两个平面同时垂直于第三个平面' }
  ],
  answer: 'A',
  wrongTip: '面面平行判定定理要求一个平面内的两条相交直线分别平行于另一个平面，缺了“相交”不行。',
  rightTip: '面面平行判定定理：一个平面内两条相交直线分别平行于另一个平面，则这两个平面平行。',
  answerText: '证明见解析；判定定理选 A。',
  analysis: '在正方体中，B₁D₁∥BD，AB₁∥DC₁（它们分别是平行面内的面对角线）。又 B₁D₁、AB₁ 是平面 AB₁D₁ 内的两条相交直线，BD、DC₁ 是平面 C₁BD 内的两条相交直线，所以平面 AB₁D₁∥平面 C₁BD。',
  steps: [
    '① 在正方体中，上底面 A₁B₁C₁D₁ 与下底面 ABCD 平行，所以 B₁D₁∥BD。',
    '② 面 ABB₁A₁ 与面 DCC₁D₁ 平行，面对角线 AB₁ 与 DC₁ 对应平行，所以 AB₁∥DC₁。',
    '③ 在平面 AB₁D₁ 内，B₁D₁∩AB₁ = B₁，两条直线相交。',
    '④ 它们分别平行于平面 C₁BD 内的 BD 与 DC₁，满足面面平行判定定理的条件，所以两平面平行。',
    '⑤ 方法：面面平行证明“找两组相交线线平行”，转化为线面平行或直接用判定定理；书写时强调“相交”。'
  ],
  method: '面面平行判定：一个面内两条相交直线分别平行于另一个面；证明时通常找平行四边形或中位线提供两对平行。'
}
const exPerpFace = {
  title: '例题 在正方体 ABCD-A₁B₁C₁D₁ 中，求证：平面 ACC₁A₁ ⊥ 平面 BDD₁B₁。',
  quizTitle: '自测：面面垂直的判定定理是（　）',
  options: [
    { key: 'A', text: '一个平面经过另一个平面的垂线，则两个平面垂直' },
    { key: 'B', text: '一个平面内有两条平行线垂直于另一个平面' },
    { key: 'C', text: '两个平面没有公共点' },
    { key: 'D', text: '两个平面与同一直线所成角相等' }
  ],
  answer: 'A',
  wrongTip: '面面垂直判定定理：如果一个平面经过另一个平面的一条垂线，那么这两个平面垂直。',
  rightTip: '一个平面经过另一个平面的垂线，则这两个平面垂直，A 正确。',
  answerText: '证明见解析；判定定理选 A。',
  analysis: '在正方体中，底面 ABCD 是正方形，所以 AC⊥BD。又 BB₁⊥平面 ABCD，AC⊂平面 ABCD，所以 AC⊥BB₁。BD∩BB₁ = B，BD、BB₁⊂平面 BDD₁B₁，所以 AC⊥平面 BDD₁B₁。又 AC⊂平面 ACC₁A₁，由面面垂直的判定定理得平面 ACC₁A₁⊥平面 BDD₁B₁。',
  steps: [
    '① 目标：证平面 ACC₁A₁⊥平面 BDD₁B₁，只需在平面 ACC₁A₁ 内找一条直线垂直于平面 BDD₁B₁。',
    '② 底面 ABCD 是正方形，对角线 AC⊥BD。',
    '③ BB₁⊥平面 ABCD，而 AC⊂平面 ABCD，所以 AC⊥BB₁。',
    '④ BD∩BB₁ = B，且 BD、BB₁⊂平面 BDD₁B₁，所以 AC⊥平面 BDD₁B₁。',
    '⑤ 又 AC⊂平面 ACC₁A₁，由面面垂直判定定理，两平面垂直。',
    '⑥ 方法：面面垂直证明“线面垂直 + 线在面内”；面面垂直性质反之可得线面垂直，二者相互转化。'
  ],
  method: '面面垂直证明路径：在一个面内找线 ⊥ 另一个面（需垂直面内两条相交直线），再用“经过垂线的平面垂直于该平面”。'
}
</script>

<template>
  <div class="m2-anim solid-coach">
    <div class="m2-head">
      <span class="m2-title">立体几何 · 例题精讲</span>
      <span class="m2-sub">基本立体图形、斜二测、表面积体积、外接球、线面平行、线面角、空间位置关系</span>
    </div>
<div class="m2-tabs">
      <button v-for="t in visibleTabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">{{ t.label }}</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'intuitive'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 1 用斜二测画法画出边长为 2 的正方形的直观图，求直观图的面积。</div>
        <div class="m2-quiz-title">自测：直观图面积 =（　）</div>
        <div class="m2-picks opts"><button v-for="o in intuitiveQuiz.options" :key="o.key" :class="{ on: intuitiveQuiz.sel === o.key }" @click="pickQuiz(intuitiveQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!intuitiveQuiz.sel" @click="intuitiveQuiz.checked = true">提交答案</button></div>
        <div v-if="intuitiveQuiz.checked" class="m2-row" :class="intuitiveQuiz.sel === intuitiveQuiz.answer ? 'ok' : 'bad'"><b>{{ intuitiveQuiz.sel === intuitiveQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + intuitiveQuiz.answer }}</b><span>{{ intuitiveQuiz.sel === intuitiveQuiz.answer ? intuitiveQuiz.rightTip : intuitiveQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">S直观图 = (√2/4) × S原图</div>
      <svg class="m2-svg" viewBox="0 0 640 280" role="img" aria-label="斜二测画法演示">
        <rect :x="intuitiveInfo.orig.x" :y="intuitiveInfo.orig.y - intuitiveInfo.orig.h" :width="intuitiveInfo.orig.w" :height="intuitiveInfo.orig.h" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <text :x="intuitiveInfo.orig.x + 8" :y="intuitiveInfo.orig.y - intuitiveInfo.orig.h - 10" font-size="12" fill="#93c5fd">原图：正方形，边长 {{ side }}</text>
        <polygon :points="intuitiveInfo.intuitive" fill="#1e293b" stroke="#fbbf24" stroke-width="2" />
        <line :x1="350" :y1="120" :x2="350 + intuitiveInfo.dx" :y2="120 - intuitiveInfo.dy" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <text x="350" y="40" font-size="12" fill="#fbbf24">直观图：平行四边形</text>
        <text x="350" y="64" font-size="12" fill="#cbd5e1">面积 = {{ intuitiveInfo.S直 }}</text>
        <text x="120" y="264" font-size="12" fill="#cbd5e1">原图面积 = {{ intuitiveInfo.S原 }}，直观图 / 原图 = √2/4 ≈ 0.354</text>
      </svg>
      <div class="m2-sliders"><label><span>正方形边长 = {{ side }}</span><input v-model.number="side" type="range" min="1" max="4" step="0.5" /></label></div>
      <div class="m2-readout"><span>S原 = {{ intuitiveInfo.S原 }}</span><span class="ok-text">S直观图 = {{ intuitiveInfo.S直 }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>√2。</span></div>
      <div class="m2-row"><b>解析</b><span>原正方形面积 S原 = 2×2 = 4。斜二测直观图中，底边长度仍为 2，高为 (2/2)·sin45° = √2/2，所以 S直观图 = 2×√2/2 = √2 = (√2/4)×4。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in intuitiveSteps" :key="i" class="m2-step" :class="{ active: i === intuitiveStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="intuitiveStep === 0" @click="setIntuitiveStep(intuitiveStep - 1)">上一步</button><button :disabled="intuitiveStep >= intuitiveSteps.length - 1" @click="setIntuitiveStep(intuitiveStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>斜二测口诀“横不变、纵减半、夹角 45°”；面积关系 S直观图 = √2/4·S原图，原图面积是直观图的 2√2 倍。</span></div>
    </template>

    <!-- 例 2 -->
    <template v-else-if="tab === 'metric'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 2 已知圆柱的底面半径为 2，高为 3。求它的侧面积、表面积和体积。</div>
        <div class="m2-quiz-title">自测：侧面积 =（　）</div>
        <div class="m2-picks opts"><button v-for="o in cylQuiz.options" :key="o.key" :class="{ on: cylQuiz.sel === o.key }" @click="pickQuiz(cylQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!cylQuiz.sel" @click="cylQuiz.checked = true">提交答案</button></div>
        <div v-if="cylQuiz.checked" class="m2-row" :class="cylQuiz.sel === cylQuiz.answer ? 'ok' : 'bad'"><b>{{ cylQuiz.sel === cylQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + cylQuiz.answer }}</b><span>{{ cylQuiz.sel === cylQuiz.answer ? cylQuiz.rightTip : cylQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">S侧 = 2πrh，S表 = 2πr² + 2πrh，V = πr²h</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="圆柱表面积体积演示">
        <ellipse cx="210" cy="230" rx="90" ry="26" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <rect x="120" y="70" width="180" height="160" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <ellipse cx="210" cy="70" rx="90" ry="26" fill="#172554" stroke="#93c5fd" stroke-width="2" />
        <line x1="210" y1="230" x2="300" y2="230" stroke="#94a3b8" stroke-dasharray="4 4" />
        <text x="240" y="248" font-size="12" fill="#94a3b8">r = {{ cylR }}</text>
        <text x="310" y="150" font-size="12" fill="#cbd5e1">h = {{ cylH }}</text>
        <text x="380" y="70" font-size="12" fill="#cbd5e1">侧面展开：矩形 {{ fmt(2 * cylR) }}π × {{ cylH }}</text>
        <text x="380" y="100" font-size="12" fill="#86efac">S侧 = {{ cylInfo.lateral }}</text>
        <text x="380" y="128" font-size="12" fill="#fde68a">S表 = {{ cylInfo.surface }}</text>
        <text x="380" y="156" font-size="12" fill="#93c5fd">V = {{ cylInfo.volume }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>底面半径 r = {{ cylR }}</span><input v-model.number="cylR" type="range" min="1" max="4" step="0.5" /></label>
        <label><span>高 h = {{ cylH }}</span><input v-model.number="cylH" type="range" min="1" max="6" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>S侧 = {{ cylInfo.lateral }}</span><span>S表 = {{ cylInfo.surface }}</span><span class="ok-text">V = {{ cylInfo.volume }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>侧面积 12π，表面积 20π，体积 12π。</span></div>
      <div class="m2-row"><b>解析</b><span>S侧 = 2πrh = 2π×2×3 = 12π；S表 = 2πr² + 2πrh = 8π + 12π = 20π；V = πr²h = π×4×3 = 12π。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in cylSteps" :key="i" class="m2-step" :class="{ active: i === cylStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="cylStep === 0" @click="setCylStep(cylStep - 1)">上一步</button><button :disabled="cylStep >= cylSteps.length - 1" @click="setCylStep(cylStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>柱体侧面积用展开图法；锥体侧面积展开为扇形；台体展开为扇环。记住柱、锥、台体积公式之间的统一关系。</span></div>
    </template>

    <!-- 例 3 -->
    <template v-else-if="tab === 'sphere'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 3 长方体的长、宽、高分别为 3、4、5，求其外接球的表面积。</div>
        <div class="m2-quiz-title">自测：外接球表面积 =（　）</div>
        <div class="m2-picks opts"><button v-for="o in boxQuiz.options" :key="o.key" :class="{ on: boxQuiz.sel === o.key }" @click="pickQuiz(boxQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!boxQuiz.sel" @click="boxQuiz.checked = true">提交答案</button></div>
        <div v-if="boxQuiz.checked" class="m2-row" :class="boxQuiz.sel === boxQuiz.answer ? 'ok' : 'bad'"><b>{{ boxQuiz.sel === boxQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + boxQuiz.answer }}</b><span>{{ boxQuiz.sel === boxQuiz.answer ? boxQuiz.rightTip : boxQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">墙角的球：2R = √(a² + b² + c²)，S球 = 4πR²</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="长方体外接球演示">
        <g stroke="#60a5fa" stroke-width="1.8" fill="none">
          <polygon points="140,210 310,210 370,170 200,170" fill="#1e293b" />
          <polygon points="140,210 200,170 200,70 140,110" fill="#0f172a" />
          <polygon points="200,170 370,170 370,70 200,70" fill="#172554" />
          <line x1="140" y1="110" x2="310" y2="110" stroke-dasharray="5 4" />
          <line x1="310" y1="110" x2="370" y2="70" stroke-dasharray="5 4" />
          <line x1="310" y1="110" x2="310" y2="210" stroke-dasharray="5 4" />
          <line x1="140" y1="110" x2="370" y2="70" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 3" />
        </g>
        <text x="395" y="60" font-size="12" fill="#cbd5e1">a = {{ boxA }}，b = {{ boxB }}，c = {{ boxC }}</text>
        <text x="395" y="88" font-size="12" fill="#cbd5e1">体对角线 d = {{ boxInfo.diag }}</text>
        <text x="395" y="116" font-size="12" fill="#cbd5e1">外接球半径 R = {{ boxInfo.R }}</text>
        <text x="395" y="144" font-size="12" fill="#86efac">S球 = {{ boxInfo.surface }}</text>
        <text x="395" y="172" font-size="12" fill="#93c5fd">V长方体 = {{ boxInfo.volume }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>长 a = {{ boxA }}</span><input v-model.number="boxA" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>宽 b = {{ boxB }}</span><input v-model.number="boxB" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>高 c = {{ boxC }}</span><input v-model.number="boxC" type="range" min="1" max="6" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>d = {{ boxInfo.diag }}</span><span>R = {{ boxInfo.R }}</span><span class="ok-text">S球 = {{ boxInfo.surface }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>50π。</span></div>
      <div class="m2-row"><b>解析</b><span>长方体体对角线长 d = √(3² + 4² + 5²) = √50 = 5√2，它等于外接球直径，所以 R = 5√2/2，R² = 25/2。S球 = 4πR² = 4π×25/2 = 50π。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in boxSteps" :key="i" class="m2-step" :class="{ active: i === boxStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="boxStep === 0" @click="setBoxStep(boxStep - 1)">上一步</button><button :disabled="boxStep >= boxSteps.length - 1" @click="setBoxStep(boxStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>外接球问题关键是找球心与半径：长方体（正方体）外接球 2R = 体对角线；三棱锥补形为长方体；直棱柱用上下底面外接圆圆心连线的中点。</span></div>
    </template>

    <!-- 例 4 -->
    <template v-else-if="tab === 'parallel'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 4 在四棱锥 P-ABCD 中，底面 ABCD 是正方形，E 为 PD 的中点。求证：PB∥平面 AEC。</div>
        <div class="m2-quiz-title">自测：证明时添加的关键辅助线是（　）</div>
        <div class="m2-picks opts"><button v-for="o in parQuiz.options" :key="o.key" :class="{ on: parQuiz.sel === o.key }" @click="pickQuiz(parQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!parQuiz.sel" @click="parQuiz.checked = true">提交答案</button></div>
        <div v-if="parQuiz.checked" class="m2-row" :class="parQuiz.sel === parQuiz.answer ? 'ok' : 'bad'"><b>{{ parQuiz.sel === parQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + parQuiz.answer }}</b><span>{{ parQuiz.sel === parQuiz.answer ? parQuiz.rightTip : parQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">线面平行判定：a⊄α，b⊂α，a∥b ⇒ a∥α</div>
      <svg class="m2-svg" viewBox="0 0 640 310" role="img" aria-label="线面平行证明示意图">
        <polygon points="150,250 390,250 460,195 220,195" fill="#1e293b" stroke="#64748b" stroke-width="1.5" />
        <line x1="150" y1="250" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="390" y1="250" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="460" y1="195" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <line x1="220" y1="195" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <!-- 辅助线 -->
        <line v-if="parStep >= 1" x1="220" y1="195" x2="390" y2="250" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <line v-if="parStep >= 1" x1="150" y1="250" x2="460" y2="195" stroke="#fbbf24" stroke-width="1.8" />
        <line v-if="parStep >= 2" x1="390" y1="250" x2="320" y2="55" stroke="#4ade80" stroke-width="2.2" />
        <line v-if="parStep >= 2" x1="390" y1="250" x2="305" y2="152" stroke="#4ade80" stroke-width="2.2" />
        <circle cx="320" cy="55" r="5" fill="#93c5fd" />
        <circle cx="150" cy="250" r="4" fill="#93c5fd" />
        <circle cx="390" cy="250" r="4" fill="#93c5fd" />
        <circle cx="460" cy="195" r="4" fill="#93c5fd" />
        <circle cx="220" cy="195" r="4" fill="#93c5fd" />
        <circle cx="305" cy="152" r="5" fill="#4ade80" />
        <circle v-if="parStep >= 1" cx="305" cy="222" r="5" fill="#fbbf24" />
        <text x="326" y="48" font-size="12" fill="#93c5fd">P</text>
        <text x="134" y="266" font-size="12" fill="#93c5fd">A</text>
        <text x="392" y="268" font-size="12" fill="#93c5fd">B</text>
        <text x="466" y="200" font-size="12" fill="#93c5fd">C</text>
        <text x="204" y="190" font-size="12" fill="#93c5fd">D</text>
        <text x="314" y="150" font-size="12" fill="#4ade80">E</text>
        <text v-if="parStep >= 1" x="310" y="236" font-size="12" fill="#fbbf24">O</text>
        <text x="400" y="80" font-size="12" fill="#cbd5e1">绿色：EO（△PBD 中位线）</text>
        <text x="400" y="106" font-size="12" fill="#cbd5e1">黄色：AC、BD（交于 O）</text>
        <text x="400" y="132" font-size="12" fill="#cbd5e1">PB∥EO ⇒ PB∥平面 AEC</text>
      </svg>
      <div class="m2-readout"><span>O：AC∩BD（BD 中点）</span><span>E：PD 中点</span><span class="ok-text">EO∥PB ⇒ PB∥平面 AEC</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>证明见解析。</span></div>
      <div class="m2-row"><b>解析</b><span>连接 BD，与 AC 交于 O，连接 EO。因为 ABCD 是正方形，所以 O 为 BD 的中点；又 E 为 PD 的中点，所以 EO 是 △PBD 的中位线，EO∥PB。因为 EO⊂平面 AEC，PB⊄平面 AEC，所以 PB∥平面 AEC。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in parSteps" :key="i" class="m2-step" :class="{ active: i === parStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="parStep === 0" @click="parStep = Math.max(0, parStep - 1)">上一步</button><button :disabled="parStep >= parSteps.length - 1" @click="parStep = Math.min(parSteps.length - 1, parStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>线面平行证明“先找线线平行，再写判定”：中位线、平行四边形是最常见的平行来源；注意写全“线在面外、线在面内”的条件。</span></div>
    </template>

    <!-- 例 5 -->
    <template v-else-if="tab === 'perp'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 5 在棱长为 1 的正方体 ABCD-A₁B₁C₁D₁ 中，求直线 AB₁ 与平面 ABCD 所成的角。</div>
        <div class="m2-quiz-title">自测：所成角为（　）</div>
        <div class="m2-picks opts"><button v-for="o in perpQuiz.options" :key="o.key" :class="{ on: perpQuiz.sel === o.key }" @click="pickQuiz(perpQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!perpQuiz.sel" @click="perpQuiz.checked = true">提交答案</button></div>
        <div v-if="perpQuiz.checked" class="m2-row" :class="perpQuiz.sel === perpQuiz.answer ? 'ok' : 'bad'"><b>{{ perpQuiz.sel === perpQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + perpQuiz.answer }}</b><span>{{ perpQuiz.sel === perpQuiz.answer ? perpQuiz.rightTip : perpQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">线面角的范围是 [0°, 90°]；sinθ = 距离 / 斜线段长</div>
      <svg class="m2-svg" viewBox="0 0 640 310" role="img" aria-label="线面角示意图">
        <!-- 底面 ABCD (斜投影) -->
        <polygon points="150,245 380,245 440,195 210,195" fill="#1e293b" stroke="#64748b" stroke-width="1.6" />
        <!-- 竖直棱 -->
        <line x1="150" y1="245" x2="150" y2="110" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="380" y1="245" x2="380" y2="110" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="440" y1="195" x2="440" y2="60" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <line x1="210" y1="195" x2="210" y2="60" stroke="#60a5fa" stroke-width="1.8" />
        <!-- 顶面 -->
        <polygon points="150,110 380,110 440,60 210,60" fill="none" stroke="#60a5fa" stroke-width="1.6" />
        <!-- AB1 与射影 AB -->
        <line x1="150" y1="245" x2="380" y2="110" stroke="#fbbf24" stroke-width="2.4" />
        <line x1="150" y1="245" x2="380" y2="245" stroke="#4ade80" stroke-width="2.4" />
        <circle cx="150" cy="245" r="4.5" fill="#93c5fd" />
        <circle cx="380" cy="245" r="4.5" fill="#93c5fd" />
        <circle cx="380" cy="110" r="4.5" fill="#fbbf24" />
        <text x="134" y="262" font-size="12" fill="#93c5fd">A</text>
        <text x="382" y="264" font-size="12" fill="#93c5fd">B</text>
        <text x="386" y="104" font-size="12" fill="#fbbf24">B₁</text>
        <text x="330" y="190" font-size="12" fill="#fbbf24">AB₁（斜线）</text>
        <text x="226" y="240" font-size="12" fill="#4ade80">AB（射影）</text>
        <text x="170" y="220" font-size="12" fill="#cbd5e1">θ = 45°</text>
      </svg>
      <div class="m2-readout"><span>AB = 1</span><span>BB₁ = 1</span><span class="ok-text">tanθ = 1 ⇒ θ = 45°</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>45°。</span></div>
      <div class="m2-row"><b>解析</b><span>因为 BB₁⊥平面 ABCD，所以 AB 是斜线 AB₁ 在平面 ABCD 内的射影，∠B₁AB 即为直线 AB₁ 与平面 ABCD 所成的角。在 Rt△ABB₁ 中，AB = BB₁ = 1，所以 tan∠B₁AB = 1，∠B₁AB = 45°。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in perpSteps" :key="i" class="m2-step" :class="{ active: i === perpStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="perpStep === 0" @click="perpStep = Math.max(0, perpStep - 1)">上一步</button><button :disabled="perpStep >= perpSteps.length - 1" @click="perpStep = Math.min(perpSteps.length - 1, perpStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>求线面角三步：找垂足 → 连射影 → 在直角三角形中求角；也可用空间向量求 sinθ = |cos〈方向向量, 法向量〉|，注意线面角范围。</span></div>
    </template>
    <!-- 例 6 -->
    <template v-else-if="tab === 'shape'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 6 下列关于基本立体图形的说法中，正确的是（　）。</div>
        <div class="m2-quiz-title">自测：选择正确的一项</div>
        <div class="m2-picks opts"><button v-for="o in shapeQuiz.options" :key="o.key" :class="{ on: shapeQuiz.sel === o.key }" @click="pickQuiz(shapeQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!shapeQuiz.sel" @click="shapeQuiz.checked = true">提交答案</button></div>
        <div v-if="shapeQuiz.checked" class="m2-row" :class="shapeQuiz.sel === shapeQuiz.answer ? 'ok' : 'bad'"><b>{{ shapeQuiz.sel === shapeQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + shapeQuiz.answer }}</b><span>{{ shapeQuiz.sel === shapeQuiz.answer ? shapeQuiz.rightTip : shapeQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">棱柱：两底面平行全等、侧棱平行；棱台：上下底面相似；旋转体看轴截面</div>
      <div class="m2-picks">
        <button v-for="k in shapeKeys" :key="k" :class="{ on: shapeSel === k }" @click="shapeSel = k">{{ shapeNames[k] }}</button>
      </div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="基本立体图形演示">
        <template v-if="shapeSel === 'prism'">
          <polygon points="140,220 310,220 370,180 200,180" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <polygon points="140,220 200,180 200,90 140,130" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <polygon points="200,180 370,180 370,90 200,90" fill="#172554" stroke="#60a5fa" stroke-width="1.8" />
          <line x1="140" y1="130" x2="310" y2="130" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="310" y1="130" x2="370" y2="90" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="310" y1="130" x2="310" y2="220" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
        </template>
        <template v-else-if="shapeSel === 'pyramid'">
          <polygon points="140,230 330,230 390,190 200,190" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <polygon points="140,230 330,230 265,80" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <line x1="330" y1="230" x2="265" y2="80" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="390" y1="190" x2="265" y2="80" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="200" y1="190" x2="265" y2="80" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <circle cx="265" cy="80" r="4" fill="#93c5fd" />
        </template>
        <template v-else-if="shapeSel === 'frustum'">
          <polygon points="130,230 340,230 400,190 190,190" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <polygon points="200,140 320,140 355,110 235,110" fill="#172554" stroke="#93c5fd" stroke-width="1.8" />
          <line x1="130" y1="230" x2="200" y2="140" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="190" y1="190" x2="235" y2="110" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="340" y1="230" x2="320" y2="140" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="400" y1="190" x2="355" y2="110" stroke="#60a5fa" stroke-width="1.6" />
        </template>
        <template v-else-if="shapeSel === 'cylinder'">
          <ellipse cx="230" cy="230" rx="90" ry="24" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <rect x="140" y="90" width="180" height="140" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <ellipse cx="230" cy="90" rx="90" ry="24" fill="#172554" stroke="#93c5fd" stroke-width="1.8" />
          <line x1="230" y1="230" x2="320" y2="230" stroke="#94a3b8" stroke-dasharray="4 4" />
        </template>
        <template v-else-if="shapeSel === 'cone'">
          <ellipse cx="230" cy="230" rx="90" ry="24" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <line x1="230" y1="80" x2="140" y2="230" stroke="#60a5fa" stroke-width="1.8" />
          <line x1="230" y1="80" x2="320" y2="230" stroke="#60a5fa" stroke-width="1.8" />
          <circle cx="230" cy="80" r="4" fill="#93c5fd" />
        </template>
        <template v-else>
          <circle cx="230" cy="160" r="85" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
          <ellipse cx="230" cy="160" rx="85" ry="24" fill="none" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="5 4" />
          <ellipse cx="230" cy="160" rx="32" ry="85" fill="none" stroke="#fbbf24" stroke-width="1.4" />
        </template>
        <text x="400" y="66" font-size="14" font-weight="700" fill="#93c5fd">{{ shapeNames[shapeSel] }}</text>
        <text x="400" y="98" font-size="12" fill="#cbd5e1">{{ shapeDesc }}</text>
        <text x="400" y="132" font-size="11" fill="#94a3b8">切换上方按钮，观察不同几何体的结构特征</text>
      </svg>
      <div class="m2-readout"><span>当前：{{ shapeNames[shapeSel] }}</span><span class="ok-text">{{ shapeDesc }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>B。</span></div>
      <div class="m2-row"><b>解析</b><span>A 错：棱台的上下底面相似但不一定全等；B 对：棱柱侧棱互相平行且相等；C 错：棱锥底面可以是任意多边形；D 错：圆柱轴截面是矩形。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in shapeSteps" :key="i" class="m2-step" :class="{ active: i === shapeStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="shapeStep === 0" @click="setShapeStep(shapeStep - 1)">上一步</button><button :disabled="shapeStep >= shapeSteps.length - 1" @click="setShapeStep(shapeStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>结构辨析抓底面与侧棱/母线特征；旋转体用轴截面转化为平面图形；棱台、圆台注意“上下底面相似”。</span></div>
    </template>

    <!-- 例 7 -->
    <template v-else-if="tab === 'relation'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 7 在正方体 ABCD-A₁B₁C₁D₁ 中，求异面直线 A₁B 与 B₁C 所成的角。</div>
        <div class="m2-quiz-title">自测：所成角为（　）</div>
        <div class="m2-picks opts"><button v-for="o in relationQuiz.options" :key="o.key" :class="{ on: relationQuiz.sel === o.key }" @click="pickQuiz(relationQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!relationQuiz.sel" @click="relationQuiz.checked = true">提交答案</button></div>
        <div v-if="relationQuiz.checked" class="m2-row" :class="relationQuiz.sel === relationQuiz.answer ? 'ok' : 'bad'"><b>{{ relationQuiz.sel === relationQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + relationQuiz.answer }}</b><span>{{ relationQuiz.sel === relationQuiz.answer ? relationQuiz.rightTip : relationQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">异面直线所成角：平移→相交→解三角形，范围 (0°, 90°]</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="异面直线所成角演示">
        <line x1="150" y1="250" x2="370" y2="250" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="370" y1="250" x2="450" y2="200" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="450" y1="200" x2="230" y2="200" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <line x1="230" y1="200" x2="150" y2="250" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="150" y1="250" x2="150" y2="110" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="370" y1="250" x2="370" y2="110" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="450" y1="200" x2="450" y2="60" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <line x1="230" y1="200" x2="230" y2="60" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="150" y1="110" x2="370" y2="110" stroke="#60a5fa" stroke-width="1.6" />
        <line x1="370" y1="110" x2="450" y2="60" stroke="#60a5fa" stroke-width="1.6" />
        <line x1="450" y1="60" x2="230" y2="60" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" />
        <line x1="230" y1="60" x2="150" y2="110" stroke="#60a5fa" stroke-width="1.6" />
        <!-- 异面直线 -->
        <line x1="150" y1="110" x2="370" y2="250" stroke="#fbbf24" stroke-width="2.4" />
        <line x1="370" y1="110" x2="450" y2="200" stroke="#f472b6" stroke-width="2.4" />
        <!-- 平移辅助线 A1D || B1C -->
        <line v-if="relationShowAux" x1="150" y1="110" x2="230" y2="200" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 3" />
        <line v-if="relationShowAux" x1="230" y1="200" x2="370" y2="250" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 4" />
        <circle cx="150" cy="110" r="4.5" fill="#93c5fd" />
        <circle cx="230" cy="200" r="4.5" fill="#93c5fd" />
        <circle cx="370" cy="250" r="4.5" fill="#93c5fd" />
        <text x="136" y="104" font-size="12" fill="#93c5fd">A₁</text>
        <text x="234" y="218" font-size="12" fill="#93c5fd">D</text>
        <text x="374" y="268" font-size="12" fill="#93c5fd">B</text>
        <text x="360" y="104" font-size="12" fill="#f9a8d4">B₁</text>
        <text x="454" y="200" font-size="12" fill="#93c5fd">C</text>
        <text x="190" y="176" font-size="12" fill="#fde68a">A₁B</text>
        <text x="414" y="158" font-size="12" fill="#f9a8d4">B₁C</text>
        <text v-if="relationShowAux" x="162" y="150" font-size="11" fill="#86efac">A₁D∥B₁C</text>
        <text x="360" y="50" font-size="12" fill="#cbd5e1">△A₁BD 三边均为面对角线 ⇒ 等边三角形</text>
        <text x="360" y="78" font-size="13" font-weight="700" fill="#fde68a">∠BA₁D = 60°</text>
      </svg>
      <div class="m2-picks"><button :class="{ on: relationShowAux }" @click="relationShowAux = !relationShowAux">{{ relationShowAux ? '隐藏' : '显示' }}平移辅助线</button></div>
      <div class="m2-readout"><span>B₁C∥A₁D</span><span>∠BA₁D 为所求角</span><span class="ok-text">∠BA₁D = 60°</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>60°。</span></div>
      <div class="m2-row"><b>解析</b><span>因为 B₁C∥A₁D，所以 A₁B 与 B₁C 所成的角等于 A₁B 与 A₁D 所成的角 ∠BA₁D。连接 BD，设棱长为 a，则 A₁B = A₁D = BD = √2a，△A₁BD 为等边三角形，所以 ∠BA₁D = 60°。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in relationSteps" :key="i" class="m2-step" :class="{ active: i === relationStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="relationStep === 0" @click="setRelationStep(relationStep - 1)">上一步</button><button :disabled="relationStep >= relationSteps.length - 1" @click="setRelationStep(relationStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>异面直线所成角：选一个顶点作平移（常用平行面对角线、中位线）→ 把角放到三角形中 → 用余弦定理或等边/直角关系求角；注意范围 (0°, 90°]。</span></div>
    </template>
    <!-- 补充：旋转体与展开图 -->
    <template v-else-if="tab === 'shape-net'">
      <CoachExample v-bind="exShapeNet">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="圆锥侧面展开图">
          <path d="M 120 170 A 120 120 0 0 1 360 170 Z" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
          <line x1="240" y1="170" x2="120" y2="170" stroke="#93c5fd" stroke-width="1.5" />
          <line x1="240" y1="170" x2="360" y2="170" stroke="#93c5fd" stroke-width="1.5" />
          <text x="220" y="190" font-size="12" fill="#cbd5e1">展开：半圆，半径 l = 4</text>
          <text x="410" y="70" font-size="12" fill="#86efac">弧长 = π×4 = 4π</text>
          <text x="410" y="100" font-size="12" fill="#fde68a">2πr = 4π ⇒ r = 2</text>
          <text x="410" y="130" font-size="11" fill="#94a3b8">弧长 = 底面周长</text>
        </svg>
        <div class="m2-readout"><span>l = 4</span><span>弧长 = 4π</span><span class="ok-text">r = 2</span></div>
      </CoachExample>
    </template>

    <!-- 补充：直观图还原原图 -->
    <template v-else-if="tab === 'intuitive-reverse'">
      <CoachExample v-bind="exIntuitiveReverse">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="直观图还原原图">
          <rect x="60" y="80" width="90" height="90" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
          <text x="70" y="200" font-size="12" fill="#93c5fd">原图 S原 = 4</text>
          <polygon points="250,170 340,170 380,110 290,110" fill="#172554" stroke="#fbbf24" stroke-width="2" />
          <text x="250" y="200" font-size="12" fill="#fbbf24">直观图 S直 = √2</text>
          <text x="430" y="100" font-size="12" fill="#cbd5e1">S直 = (√2/4) S原</text>
          <text x="430" y="128" font-size="12" fill="#86efac">S原 = 2√2 · S直</text>
          <text x="430" y="156" font-size="12" fill="#fde68a">= 2√2×√2 = 4</text>
        </svg>
        <div class="m2-readout"><span>S直 = √2</span><span class="ok-text">S原 = 2√2 × √2 = 4</span></div>
      </CoachExample>
    </template>

    <!-- 补充：圆台 -->
    <template v-else-if="tab === 'metric-frustum'">
      <CoachExample v-bind="exMetricFrustum">
        <svg class="m2-svg" viewBox="0 0 640 240" role="img" aria-label="圆台体积示意">
          <ellipse cx="220" cy="185" rx="95" ry="22" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8" />
          <ellipse cx="220" cy="75" rx="48" ry="12" fill="#172554" stroke="#93c5fd" stroke-width="1.8" />
          <line x1="125" y1="185" x2="172" y2="75" stroke="#60a5fa" stroke-width="1.8" />
          <line x1="315" y1="185" x2="268" y2="75" stroke="#60a5fa" stroke-width="1.8" />
          <text x="330" y="70" font-size="12" fill="#cbd5e1">R = 2，r = 1，h = 3</text>
          <text x="330" y="98" font-size="12" fill="#86efac">V = ⅓πh(R²+Rr+r²) = 7π</text>
          <text x="330" y="126" font-size="12" fill="#fde68a">l = √(h²+(R−r)²) = √10</text>
          <text x="330" y="154" font-size="12" fill="#93c5fd">S侧 = π(R+r)l = 3√10π</text>
        </svg>
        <div class="m2-readout"><span>R = 2，r = 1，h = 3</span><span class="ok-text">V = 7π</span><span>S侧 = 3√10π</span></div>
      </CoachExample>
    </template>

    <!-- 补充：内切球 -->
    <template v-else-if="tab === 'sphere-inner'">
      <CoachExample v-bind="exSphereInner">
        <svg class="m2-svg" viewBox="0 0 640 240" role="img" aria-label="正方体内切球与外接球">
          <rect x="90" y="70" width="120" height="120" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
          <circle cx="150" cy="130" r="60" fill="none" stroke="#86efac" stroke-width="1.8" stroke-dasharray="5 4" />
          <circle cx="150" cy="130" r="104" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="6 4" />
          <text x="270" y="80" font-size="12" fill="#86efac">内切球：2r = a = 2 ⇒ r = 1</text>
          <text x="270" y="110" font-size="12" fill="#fde68a">外接球：2R = √3a = 2√3 ⇒ R = √3</text>
          <text x="270" y="140" font-size="12" fill="#93c5fd">r : R = 1 : √3</text>
        </svg>
        <div class="m2-readout"><span>内切 r = 1</span><span>外接 R = √3</span><span class="ok-text">r : R = 1 : √3</span></div>
      </CoachExample>
    </template>

    <!-- 补充：共面问题 -->
    <template v-else-if="tab === 'relation-coplanar'">
      <CoachExample v-bind="exRelationCoplanar">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="梯形共面示意">
          <polygon points="80,170 420,170 360,90 140,90" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
          <text x="110" y="190" font-size="12" fill="#93c5fd">A</text>
          <text x="420" y="190" font-size="12" fill="#93c5fd">B</text>
          <text x="362" y="82" font-size="12" fill="#93c5fd">C</text>
          <text x="130" y="82" font-size="12" fill="#93c5fd">D</text>
          <text x="220" y="140" font-size="12" fill="#fde68a">AD∥BC ⇒ 两平行线确定一个平面 ⇒ 梯形共面</text>
        </svg>
        <div class="m2-readout"><span>平行两直线 ⇒ 确定唯一平面</span><span class="ok-text">梯形一定是平面图形</span></div>
      </CoachExample>
    </template>

    <!-- 补充：面面平行 -->
    <template v-else-if="tab === 'parallel-plane'">
      <CoachExample v-bind="exParallelPlane">
        <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="面面平行证明示意">
          <line x1="150" y1="220" x2="390" y2="220" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="390" y1="220" x2="460" y2="180" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="460" y1="180" x2="220" y2="180" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" />
          <line x1="220" y1="180" x2="150" y2="220" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="150" y1="220" x2="150" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="390" y1="220" x2="390" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="460" y1="180" x2="460" y2="60" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="220" y1="180" x2="220" y2="60" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="150" y1="100" x2="390" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="390" y1="100" x2="460" y2="60" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="460" y1="60" x2="220" y2="60" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="220" y1="60" x2="150" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <!-- AB1D1 与 C1BD -->
          <polyline points="150,100 390,220 150,220" fill="none" stroke="#fbbf24" stroke-width="2.2" />
          <polyline points="390,100 150,220 460,180" fill="none" stroke="#4ade80" stroke-width="2.2" />
          <text x="340" y="40" font-size="12" fill="#cbd5e1">B₁D₁∥BD，AB₁∥DC₁</text>
          <text x="340" y="66" font-size="12" fill="#86efac">平面 AB₁D₁ ∥ 平面 C₁BD</text>
        </svg>
        <div class="m2-readout"><span>B₁D₁∥BD</span><span>AB₁∥DC₁</span><span class="ok-text">平面 AB₁D₁ ∥ 平面 C₁BD</span></div>
      </CoachExample>
    </template>

    <!-- 补充：面面垂直 -->
    <template v-else>
      <CoachExample v-bind="exPerpFace">
        <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="面面垂直证明示意">
          <line x1="150" y1="220" x2="390" y2="220" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="390" y1="220" x2="460" y2="180" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="460" y1="180" x2="220" y2="180" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" />
          <line x1="220" y1="180" x2="150" y2="220" stroke="#60a5fa" stroke-width="1.6" />
          <line x1="150" y1="220" x2="150" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="390" y1="220" x2="390" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="460" y1="180" x2="460" y2="60" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="220" y1="180" x2="220" y2="60" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="150" y1="100" x2="390" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="390" y1="100" x2="460" y2="60" stroke="#60a5fa" stroke-width="1.4" />
          <line x1="460" y1="60" x2="220" y2="60" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="220" y1="60" x2="150" y2="100" stroke="#60a5fa" stroke-width="1.4" />
          <polygon points="150,220 460,180 460,60 150,100" fill="#fbbf24" opacity="0.18" stroke="#fbbf24" stroke-width="2" />
          <polygon points="390,220 220,180 220,60 390,100" fill="#4ade80" opacity="0.18" stroke="#4ade80" stroke-width="2" />
          <line x1="150" y1="220" x2="460" y2="180" stroke="#fbbf24" stroke-width="2" />
          <line x1="390" y1="220" x2="220" y2="180" stroke="#4ade80" stroke-width="2" />
          <text x="330" y="42" font-size="12" fill="#cbd5e1">AC⊥BD，AC⊥BB₁ ⇒ AC⊥平面 BDD₁B₁</text>
          <text x="330" y="68" font-size="12" fill="#86efac">AC⊂平面 ACC₁A₁ ⇒ 两平面垂直</text>
        </svg>
        <div class="m2-readout"><span>AC⊥BD</span><span>AC⊥BB₁</span><span class="ok-text">面 ACC₁A₁ ⊥ 面 BDD₁B₁</span></div>
      </CoachExample>
    </template>
  </div>
</template>
