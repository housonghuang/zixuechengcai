<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { fmtPi } from './graphTicks'

/* ============ 通用工具 ============ */
function rad(deg: number) {
  return (deg * Math.PI) / 180
}
function fmtN(v: number | null | undefined) {
  if (v === null || v === undefined || !Number.isFinite(v)) return '不存在'
  const n = Math.abs(v) < 5e-5 ? 0 : v
  return n.toFixed(4).replace('-', '−')
}
function fmtVal(v: number | null | undefined, digits = 2) {
  if (v === null || v === undefined || !Number.isFinite(v)) return '不存在'
  const n = Math.abs(v) < 5e-5 ? 0 : v
  return String(Number(n.toFixed(digits))).replace('-', '−')
}
function fmtDeg(v: number, digits = 1) {
  return `${fmtVal(v, digits)}°`
}
function clampRange(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}
function readRange(e: Event) {
  return Number((e.target as HTMLInputElement).value)
}
function signText(v: number | null | undefined) {
  if (v === null || v === undefined || !Number.isFinite(v)) return '不存在'
  if (Math.abs(v) < 1e-9) return '0（轴上）'
  return v > 0 ? '正号' : '负号'
}
function signClass(v: number | null | undefined) {
  if (v === null || v === undefined || !Number.isFinite(v) || Math.abs(v) < 1e-9) return 'zero'
  return v > 0 ? 'pos' : 'neg'
}
function quadrantOf(deg: number) {
  const d = ((deg % 360) + 360) % 360
  const near = (t: number) => Math.abs(d - t) < 1e-6
  if (near(0) || near(90) || near(180) || near(270)) return '坐标轴上'
  if (d < 90) return '第一象限'
  if (d < 180) return '第二象限'
  if (d < 270) return '第三象限'
  return '第四象限'
}

/* ============ 平面直角坐标 / 弧线工具（SVG 中 y 轴向下） ============ */
function ptAt(cx: number, cy: number, radius: number, angleDeg: number) {
  const a = rad(angleDeg)
  return { x: cx + radius * Math.cos(a), y: cy - radius * Math.sin(a) }
}
function arcAt(cx: number, cy: number, radius: number, fromDeg: number, toDeg: number) {
  const delta = toDeg - fromDeg
  if (Math.abs(delta) <= 0.001) return ''
  const a = ptAt(cx, cy, radius, fromDeg)
  const b = ptAt(cx, cy, radius, toDeg)
  const large = Math.abs(delta) > 180 ? 1 : 0
  const sweep = delta >= 0 ? 0 : 1
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${radius} ${radius} 0 ${large} ${sweep} ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
}
function labelAt(cx: number, cy: number, radius: number, angleDeg: number, pad = 18) {
  const a = rad(angleDeg)
  const x = cx + (radius + pad) * Math.cos(a)
  const y = cy - (radius + pad) * Math.sin(a) + 4
  const c = Math.cos(a)
  const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'
  return { x, y, anchor }
}

/* ============ 标签页元数据 ============ */
type TabKey = 'cos-minus' | 'cos-plus' | 'sumdiff' | 'double' | 'power' | 'half' | 'aux'
interface TabMeta {
  key: TabKey
  label: string
  sub: string
  goal: string
}
const TABS: TabMeta[] = [
  {
    key: 'cos-minus',
    label: 'C(α−β)',
    sub: '单位圆 + 两点间距离（旋转保距）',
    goal: '用单位圆和两点间距离推出 cos(α−β) = cosαcosβ + sinαsinβ'
  },
  {
    key: 'cos-plus',
    label: 'C(α+β)',
    sub: '把 C(α−β) 中的 β 换成 −β：代入 + 诱导公式',
    goal: '由 C(α−β) 令 β→−β，用诱导公式推出 cos(α+β) = cosαcosβ − sinαsinβ'
  },
  {
    key: 'sumdiff',
    label: 'S / T 和差角',
    sub: '由余弦和差公式推出正弦、正切和差公式',
    goal: '从 C(α±β) 出发，推出 S(α±β) 与 T(α±β) 公式并明确使用条件'
  },
  {
    key: 'double',
    label: '二倍角',
    sub: '令 β = α：和角公式的特例',
    goal: '由和角公式推出 sin2α、cos2α（三种形式）与 tan2α'
  },
  {
    key: 'power',
    label: '降幂',
    sub: '降幂扩角：二次式 → 一次式，α → 2α',
    goal: '由二倍角公式反解 cos²α、sin²α、tan²α 与 sinαcosα'
  },
  {
    key: 'half',
    label: '半角',
    sub: '降幂换元 + 象限定号',
    goal: '推出半角正弦、余弦、正切公式，并由 α/2 所在象限确定符号'
  },
  {
    key: 'aux',
    label: '辅助角',
    sub: '向量 (a,b) + 逆用正弦和角公式',
    goal: '推出 a sinx + b cosx = √(a²+b²) sin(x+φ) 并确定 φ'
  }
]
const tab = ref<TabKey>('cos-minus')
const tabMeta = computed(() => TABS.find((t) => t.key === tab.value) ?? TABS[0])

/* ============ 推导步骤内容 ============ */
interface StepMeta {
  title: string
  desc: string
  formulas: string[]
}

const STEPS_MINUS: StepMeta[] = [
  {
    title: '① 单位圆上取点',
    desc: '在单位圆上取 P₁(cosα, sinα)、P₂(cosβ, sinβ)，两条半径的夹角 ∠P₁OP₂ = α − β。',
    formulas: ['P₁(cosα, sinα)，P₂(cosβ, sinβ)', '圆心角 ∠P₁OP₂ = α − β']
  },
  {
    title: '② 用坐标算 |P₁P₂|²',
    desc: '由两点间距离公式，把坐标差平方展开：',
    formulas: [
      '|P₁P₂|² = (cosα − cosβ)² + (sinα − sinβ)²',
      '= cos²α − 2cosαcosβ + cos²β + sin²α − 2sinαsinβ + sin²β',
      '= 2 − 2(cosαcosβ + sinαsinβ)'
    ]
  },
  {
    title: '③ 绕 O 顺时针旋转 β',
    desc: '把整个图形绕原点 O 顺时针旋转 β：P₂ 落到 A(1, 0)，P₁ 落到 P(cos(α−β), sin(α−β))；旋转不改变两点间距离，|P₁P₂| = |AP|。',
    formulas: [
      'P₂ → A(1, 0)',
      'P₁ → P(cos(α−β), sin(α−β))',
      '旋转保距：|P₁P₂| = |AP|'
    ]
  },
  {
    title: '④ 用坐标算 |AP|²',
    desc: '在旋转后的位置再用一次两点间距离公式：',
    formulas: [
      '|AP|² = (cos(α−β) − 1)² + (sin(α−β) − 0)²',
      '= cos²(α−β) − 2cos(α−β) + 1 + sin²(α−β)',
      '= 2 − 2cos(α−β)'
    ]
  },
  {
    title: '⑤ 距离相等，消去 2',
    desc: '两种方法算的是同一段弦长，所以距离平方相等，两边消去 2 再除以 −2：',
    formulas: [
      '2 − 2(cosαcosβ + sinαsinβ) = 2 − 2cos(α−β)',
      '⇒ cos(α−β) = cosαcosβ + sinαsinβ'
    ]
  },
  {
    title: '⑥ 推广：和角与正弦、正切',
    desc: '在 C(α−β) 中把 β 替换为 −β（见「C(α+β)」标签页）即得两角和的余弦；再由诱导公式 sinθ = cos(π/2 − θ) 与 tanθ = sinθ/cosθ，可继续推出正弦、正切的和差角公式（见「S/T 和差角」标签页）。',
    formulas: [
      'C(α±β)：cos(α±β) = cosαcosβ ∓ sinαsinβ',
      'S(α±β)：sin(α±β) = sinαcosβ ± cosαsinβ',
      'T(α±β)：tan(α±β) = (tanα ± tanβ) / (1 ∓ tanαtanβ)'
    ]
  }
]

const STEPS_PLUS: StepMeta[] = [
  {
    title: '① 起点：C(α−β) 对任意角成立',
    desc: '两角差的余弦公式对任意角 α、β 都成立，所以 −β 也可以代入；把 β 换成 −β 后，左边正好变成 cos(α−(−β)) = cos(α+β)。',
    formulas: [
      'C(α−β)：cos(α−β) = cosαcosβ + sinαsinβ',
      '令 β → −β：左边 = cos(α−(−β)) = cos(α+β)'
    ]
  },
  {
    title: '② 把 β 全部换成 −β',
    desc: '在 C(α−β) 的右边，把出现的 β 都替换成 −β：',
    formulas: ['cos(α+β) = cosαcos(−β) + sinαsin(−β)']
  },
  {
    title: '③ 用诱导公式化简 −β',
    desc: '由诱导公式：单位圆上 β 与 −β 的终边关于 x 轴对称，横坐标相同、纵坐标相反，所以余弦是偶函数、正弦是奇函数：',
    formulas: [
      'cos(−β) = cosβ，sin(−β) = −sinβ',
      'cos(α+β) = cosαcosβ + sinα·(−sinβ)'
    ]
  },
  {
    title: '④ 整理得 C(α+β)',
    desc: '把负号提到乘积前面即得两角和的余弦公式；与 C(α−β) 相比，只有 sinαsinβ 前的符号由 + 变成 −。',
    formulas: [
      'cos(α+β) = cosαcosβ − sinαsinβ',
      '对比：cos(α−β) = cosαcosβ + sinαsinβ'
    ]
  },
  {
    title: '⑤ 数值验证与结论',
    desc: '不需要再画一次单位圆：C(α+β) 只是 C(α−β) 在 β → −β 下的特殊代换。拖动 α、β 滑杆可实时核对 cos(α+β) 的计算值与公式右边相等。',
    formulas: [
      'cos(α+β) = cosαcosβ − sinαsinβ',
      '推导依据：C(α−β) + 诱导公式 cos(−β)=cosβ、sin(−β)=−sinβ'
    ]
  }
]

const STEPS_SUMDIFF: StepMeta[] = [
  {
    title: '① 起点：余弦和差公式',
    desc: '两角和与差的余弦公式已由单位圆推导得到，是推出正弦、正切和差角公式的起点。',
    formulas: [
      'C(α−β)：cos(α−β) = cosαcosβ + sinαsinβ',
      'C(α+β)：cos(α+β) = cosαcosβ − sinαsinβ'
    ]
  },
  {
    title: '② 用诱导公式推出正弦和角',
    desc: '利用诱导公式 sinθ = cos(π/2 − θ)，把 sin(α+β) 化成余弦，再用 C(α−β) 展开：',
    formulas: [
      'sin(α+β) = cos(π/2 − (α+β)) = cos((π/2 − α) − β)',
      '= cos(π/2 − α)cosβ + sin(π/2 − α)sinβ',
      '= sinαcosβ + cosαsinβ'
    ]
  },
  {
    title: '③ 正弦差角与结构规律',
    desc: '在 sin(α+β) 中以 −β 替换 β，得 sin(α−β)；余弦、正弦的符号规律恰好相反。',
    formulas: [
      'S(α+β)：sin(α+β) = sinαcosβ + cosαsinβ',
      'S(α−β)：sin(α−β) = sinαcosβ − cosαsinβ',
      '规律：余弦「余余正正符号反」，正弦「正余余正符号同」'
    ]
  },
  {
    title: '④ 相除推出正切和差角',
    desc: '由 tanθ = sinθ/cosθ，分子、分母同除以 cosαcosβ（要求 cosα≠0、cosβ≠0 且分母不为 0）：',
    formulas: [
      'tan(α+β) = (sinαcosβ + cosαsinβ)/(cosαcosβ − sinαsinβ)',
      '= (tanα + tanβ)/(1 − tanαtanβ)',
      'tan(α−β) = (tanα − tanβ)/(1 + tanαtanβ)'
    ]
  },
  {
    title: '⑤ 条件与数值验证',
    desc: '正切公式要求 tanα、tanβ 有意义（cosα≠0、cosβ≠0），且分母 1∓tanαtanβ 不能为 0；三组公式均可用滑杆实时验证。',
    formulas: [
      'T(α±β)：tan(α±β) = (tanα ± tanβ)/(1 ∓ tanαtanβ)',
      '条件：cosαcosβ ≠ 0，且 1 ∓ tanαtanβ ≠ 0',
      '记忆：正切分子符号同、分母符号反'
    ]
  }
]

const STEPS_DOUBLE: StepMeta[] = [
  {
    title: '① 令 β = α：从和角公式出发',
    desc: '把和角公式中的 β 全部换成 α，左边就是 2α 的三角函数，合并同类项即得二倍角公式。',
    formulas: [
      'S(α+β)：sin(α+β) = sinαcosβ + cosαsinβ',
      'C(α+β)：cos(α+β) = cosαcosβ − sinαsinβ',
      'T(α+β)：tan(α+β) = (tanα + tanβ)/(1 − tanαtanβ)'
    ]
  },
  {
    title: '② 正弦二倍角',
    desc: '令 β = α 后两项相同，合并得：',
    formulas: ['sin2α = sin(α+α) = sinαcosα + cosαsinα', '= 2sinαcosα']
  },
  {
    title: '③ 余弦二倍角（三种形式）',
    desc: '令 β = α 得 cos2α = cos²α − sin²α，再用 sin²α + cos²α = 1 消去一个平方项，得到三种等价形式：',
    formulas: [
      'cos2α = cos²α − sin²α',
      '= 2cos²α − 1（消去 sin²α）',
      '= 1 − 2sin²α（消去 cos²α）'
    ]
  },
  {
    title: '④ 正切二倍角与条件',
    desc: '令 β = α 并化简；要求 tanα、tan2α 都有意义，且分母 1 − tan²α ≠ 0：',
    formulas: [
      'tan2α = tan(α+α) = (tanα + tanα)/(1 − tanαtanα)',
      '= 2tanα/(1 − tan²α)',
      '条件：α ≠ π/2 + kπ 且 α ≠ π/4 + kπ/2（k∈Z）'
    ]
  },
  {
    title: '⑤ 选用与数值验证',
    desc: '已知 sinα（或 cosα）求 cos2α 时，选只含该函数的形式；已知 tanα 求 tan2α 时直接用正切倍角公式。',
    formulas: [
      '已知 cosα：cos2α = 2cos²α − 1',
      '已知 sinα：cos2α = 1 − 2sin²α',
      '已知 sinα、cosα：cos2α = cos²α − sin²α'
    ]
  }
]

const STEPS_POWER: StepMeta[] = [
  {
    title: '① 从二倍角余弦出发',
    desc: '写出余弦二倍角公式的两种变形，把含 α 的平方项解出来：',
    formulas: [
      'cos2α = 2cos²α − 1 ⇒ 2cos²α = 1 + cos2α',
      'cos2α = 1 − 2sin²α ⇒ 2sin²α = 1 − cos2α'
    ]
  },
  {
    title: '② 余弦降幂公式',
    desc: '两边除以 2，把二次的 cos²α 写成一次式，角由 α 扩大为 2α：',
    formulas: ['cos²α = (1 + cos2α)/2']
  },
  {
    title: '③ 正弦降幂公式',
    desc: '同理得：',
    formulas: ['sin²α = (1 − cos2α)/2']
  },
  {
    title: '④ 正切与积的降幂',
    desc: '两式相除得 tan²α；把二倍角正弦公式 sin2α = 2sinαcosα 反解，得 sinαcosα 的一次式。',
    formulas: [
      'tan²α = sin²α/cos²α = (1 − cos2α)/(1 + cos2α)（cosα ≠ 0）',
      'sinαcosα = ½sin2α'
    ]
  },
  {
    title: '⑤ 降幂扩角与数值验证',
    desc: '口诀「降幂扩角」：次数由二次降为一次，角由 α 扩大为 2α；逆用则是「升幂缩角」。',
    formulas: [
      '降幂：cos²α = (1 + cos2α)/2，sin²α = (1 − cos2α)/2',
      '扩角：α → 2α；升幂缩角则把 2α 收缩为 α'
    ]
  }
]

const STEPS_HALF: StepMeta[] = [
  {
    title: '① 用 α/2 替换降幂式中的角',
    desc: '在降幂公式 cos²θ = (1 + cos2θ)/2、sin²θ = (1 − cos2θ)/2 中令 θ = α/2，得：',
    formulas: ['cos²(α/2) = (1 + cosα)/2', 'sin²(α/2) = (1 − cosα)/2']
  },
  {
    title: '② 开方得半角正弦',
    desc: '两边开方时先写 ±，正负号不能直接取正，要由 α/2 的终边所在象限（或轴上位置）决定：',
    formulas: ['sin(α/2) = ±√((1 − cosα)/2)']
  },
  {
    title: '③ 开方得半角余弦',
    desc: '同理：',
    formulas: ['cos(α/2) = ±√((1 + cosα)/2)']
  },
  {
    title: '④ 相除得半角正切',
    desc: 'sin(α/2) 除以 cos(α/2) 得根式形式；分子分母同乘 (1 ∓ cosα) 可化为不含根号的形式（各分母不为 0）：',
    formulas: [
      'tan(α/2) = ±√((1 − cosα)/(1 + cosα))',
      '= sinα/(1 + cosα) = (1 − cosα)/sinα',
      '条件：sinα ≠ 0 且 cosα ≠ −1'
    ]
  },
  {
    title: '⑤ 看象限定符号并验证',
    desc: '先判断 α/2 的终边位置：第一象限全正、第二象限正弦正、第三象限正切正、第四象限余弦正；滑杆可观察 α/2 所在象限与符号变化。',
    formulas: [
      'sin(α/2) 的符号由 α/2 的纵坐标符号决定',
      'cos(α/2) 的符号由 α/2 的横坐标符号决定',
      'tan(α/2) 的符号 = sin(α/2) 与 cos(α/2) 的符号之商'
    ]
  }
]

const STEPS_AUX: StepMeta[] = [
  {
    title: '① 提出 r = √(a² + b²)',
    desc: '当 a、b 不同时为 0 时，把左边的两个系数同时除以 r，提出公因子 r：',
    formulas: [
      'r = √(a² + b²)',
      'a sinx + b cosx = r[(a/r)sinx + (b/r)cosx]'
    ]
  },
  {
    title: '② 构造辅助角 φ',
    desc: '令 cosφ = a/r、sinφ = b/r，则 tanφ = b/a（a ≠ 0）。φ 的终边经过点 (a,b)，所以 φ 的象限由 (a,b) 决定：',
    formulas: [
      'cosφ = a/r，sinφ = b/r',
      'tanφ = b/a（a ≠ 0）',
      '点 (a,b) 在第几象限，φ 就在第几象限（轴上同理）'
    ]
  },
  {
    title: '③ 逆用正弦和角公式',
    desc: '括号内正好是 sinx cosφ + cosx sinφ，逆用 S(α+β) 得：',
    formulas: ['a sinx + b cosx = r(sinx cosφ + cosx sinφ)', '= r sin(x + φ)']
  },
  {
    title: '④ 常用特例与条件',
    desc: '辅助角公式把同角正、余弦的一次和化成单个正弦型函数，可直接读出振幅 r 与最值 ±r。',
    formulas: [
      'sinx ± cosx = √2 sin(x ± π/4)',
      '√3 sinx + cosx = 2sin(x + π/6)',
      'sinx + √3 cosx = 2sin(x + π/3)',
      '条件：a、b 不同时为 0；φ 的象限由 (a,b) 确定，不能只看 tanφ'
    ]
  },
  {
    title: '⑤ 数值验证与最值',
    desc: '拖动 a、b、x 滑杆，核对 a sinx + b cosx 与 r sin(x + φ) 的值相等；函数 r sin(x + φ) 的最大值为 r，最小值为 −r。',
    formulas: [
      'a sinx + b cosx = r sin(x + φ)',
      '最大值 = r，最小值 = −r',
      '相位由 (a,b) 所在象限确定'
    ]
  }
]

const STEPS_MAP: Record<TabKey, StepMeta[]> = {
  'cos-minus': STEPS_MINUS,
  'cos-plus': STEPS_PLUS,
  sumdiff: STEPS_SUMDIFF,
  double: STEPS_DOUBLE,
  power: STEPS_POWER,
  half: STEPS_HALF,
  aux: STEPS_AUX
}
const stepsList = computed(() => STEPS_MAP[tab.value])
const step = ref(0)
const current = computed(
  () => stepsList.value[Math.min(step.value, stepsList.value.length - 1)] ?? STEPS_MINUS[0]
)
const playing = ref(false)

/* ============ C(α−β) / C(α+β) 单位圆几何 ============ */
const CX = 200
const CY = 200
const R = 125
function pt(angleDeg: number, radius = R) {
  return ptAt(CX, CY, radius, angleDeg)
}
function arcPath(fromDeg: number, toDeg: number, radius: number) {
  return arcAt(CX, CY, radius, fromDeg, toDeg)
}
function labelPos(angleDeg: number) {
  return labelAt(CX, CY, R, angleDeg, 18)
}

const isCosMinus = computed(() => tab.value === 'cos-minus')

/* C(α−β)：单位圆几何 */
const cmAlpha = ref(75)
const cmBeta = ref(30)
/* C(α+β)：由 C(α−β) 令 β→−β 的代数推导，仅需数值验证滑杆 */
const cpAlpha = ref(45)
const cpBeta = ref(30)

const geomAlphaDeg = computed(() => cmAlpha.value)
const geomBetaDeg = computed(() => cmBeta.value)
const geomAlphaMin = 45
const geomAlphaMax = 150
const geomBetaMin = 15
const geomBetaMax = computed(() => Math.max(15, cmAlpha.value - 15))

/* C(α−β)：P₂ 取 +β，绕 O 顺时针旋转到 A(1,0)，结果角 α−β */
const rotTarget = computed(() => -geomBetaDeg.value)
const resultDeg = computed(() => geomAlphaDeg.value - geomBetaDeg.value)
const resultLabel = 'α−β'

const geomAlpha = computed(() => rad(geomAlphaDeg.value))
const geomBeta = computed(() => rad(geomBetaDeg.value))
const resultRad = computed(() => rad(resultDeg.value))
const cA = computed(() => Math.cos(geomAlpha.value))
const sA = computed(() => Math.sin(geomAlpha.value))
const cB = computed(() => Math.cos(geomBeta.value))
const sB = computed(() => Math.sin(geomBeta.value))
const cosResult = computed(() => Math.cos(resultRad.value))
const sinResult = computed(() => Math.sin(resultRad.value))
const distOrig2 = computed(() => (cA.value - cB.value) ** 2 + (sA.value - sB.value) ** 2)
const distRot2 = computed(() => (cosResult.value - 1) ** 2 + sinResult.value ** 2)
const rhs = computed(() => cA.value * cB.value + sA.value * sB.value)

/* C(α+β)：把 β 换成 −β 代入 C(α−β)，再用诱导公式 */
const plusARad = computed(() => rad(cpAlpha.value))
const plusBRad = computed(() => rad(cpBeta.value))
const plusCosA = computed(() => Math.cos(plusARad.value))
const plusSinA = computed(() => Math.sin(plusARad.value))
const plusCosB = computed(() => Math.cos(plusBRad.value))
const plusSinB = computed(() => Math.sin(plusBRad.value))
const plusSumDeg = computed(() => cpAlpha.value + cpBeta.value)
const plusSumRad = computed(() => rad(plusSumDeg.value))
const plusCosSumActual = computed(() => Math.cos(plusSumRad.value))
const plusCosNegB = computed(() => Math.cos(-plusBRad.value))
const plusSinNegB = computed(() => Math.sin(-plusBRad.value))
const plusSubstituted = computed(
  () => plusCosA.value * plusCosNegB.value + plusSinA.value * plusSinNegB.value
)
const plusRhs = computed(() => plusCosA.value * plusCosB.value - plusSinA.value * plusSinB.value)
const plusSubStage = computed(() => (step.value === 0 ? 0 : step.value === 1 ? 1 : step.value === 2 ? 2 : 3))

const rot = ref(0)
let raf = 0
let rotFrom = 0
let rotTo = 0
let rotStart = 0
const ROT_DURATION = 900

function cancelRotAnim() {
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}
function animateRotTo(target: number) {
  cancelRotAnim()
  const from = rot.value
  if (Math.abs(from - target) < 0.01) {
    rot.value = target
    return
  }
  rotFrom = from
  rotTo = target
  rotStart = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - rotStart) / ROT_DURATION)
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
    rot.value = rotFrom + (rotTo - rotFrom) * ease
    if (t < 1) {
      raf = requestAnimationFrame(tick)
    } else {
      raf = 0
      rot.value = rotTo
    }
  }
  raf = requestAnimationFrame(tick)
}

/* ============ 自动演示与步骤切换 ============ */
let playTimer: number | undefined

function stopPlay() {
  playing.value = false
  if (playTimer) {
    window.clearTimeout(playTimer)
    playTimer = undefined
  }
}
function syncRotation(prev: number, next: number) {
  if (!isCosMinus.value) {
    cancelRotAnim()
    rot.value = 0
    return
  }
  if (next >= 2 && prev < 2) {
    animateRotTo(rotTarget.value)
  } else if (next < 2 && prev >= 2) {
    animateRotTo(0)
  } else if (next >= 2) {
    cancelRotAnim()
    rot.value = rotTarget.value
  } else {
    cancelRotAnim()
    rot.value = 0
  }
}
function setStep(next: number) {
  const prev = step.value
  const clamped = clampRange(next, 0, stepsList.value.length - 1)
  step.value = clamped
  syncRotation(prev, clamped)
}
function goTo(i: number) {
  stopPlay()
  setStep(i)
}
function scheduleNext() {
  if (playTimer) window.clearTimeout(playTimer)
  playTimer = window.setTimeout(() => {
    if (!playing.value) return
    if (step.value >= stepsList.value.length - 1) {
      playing.value = false
      return
    }
    setStep(step.value + 1)
    scheduleNext()
  }, 2600)
}
function togglePlay() {
  if (playing.value) {
    stopPlay()
    return
  }
  if (step.value >= stepsList.value.length - 1) setStep(0)
  playing.value = true
  scheduleNext()
}
function switchTab(key: TabKey) {
  if (tab.value === key) return
  stopPlay()
  cancelRotAnim()
  tab.value = key
  step.value = 0
  rot.value = 0
}

/* 约束与旋转状态同步 */
watch(cmAlpha, (a) => {
  if (cmBeta.value > a - 15) cmBeta.value = a - 15
})
watch(cmBeta, () => {
  cancelRotAnim()
  rot.value = isCosMinus.value && step.value >= 2 ? rotTarget.value : 0
})

function onGeomAlpha(e: Event) {
  stopPlay()
  const v = clampRange(readRange(e), geomAlphaMin, geomAlphaMax)
  cmAlpha.value = v
  if (cmBeta.value > v - 15) cmBeta.value = v - 15
}
function onGeomBeta(e: Event) {
  stopPlay()
  cmBeta.value = clampRange(readRange(e), geomBetaMin, geomBetaMax.value)
}

const rotated = computed(() => isCosMinus.value && step.value >= 2)
const p1Angle = computed(() => geomAlphaDeg.value + rot.value)
const p2Angle = computed(() => geomBetaDeg.value + rot.value)
const p1 = computed(() => pt(p1Angle.value))
const p2 = computed(() => pt(p2Angle.value))
const p1Label = computed(() => labelPos(p1Angle.value))
const p2Label = computed(() => labelPos(p2Angle.value))

const arcAlpha = computed(() =>
  rotated.value ? '' : arcPath(0, geomAlphaDeg.value, R * 0.46)
)
const arcBeta = computed(() => (rotated.value ? '' : arcPath(0, geomBetaDeg.value, R * 0.28)))
const arcDiff = computed(() => arcPath(p2Angle.value, p1Angle.value, R * 0.72))
const alphaArcLabel = computed(() => pt(geomAlphaDeg.value / 2, R * 0.46 + 14))
const betaArcLabel = computed(() => pt(geomBetaDeg.value / 2, R * 0.28 + 14))
const diffArcLabel = computed(() => pt((p1Angle.value + p2Angle.value) / 2, R * 0.72 + 15))
const ghostP1 = computed(() => pt(geomAlphaDeg.value))
const ghostP2 = computed(() => pt(geomBetaDeg.value))

const cosCaption = computed(() =>
  rotated.value
    ? '绕 O 顺时针旋转 β（点和弦一起旋转，距离不变）'
    : '蓝色是 α 的终边交点 P₁，粉色是 β 的终边交点 P₂'
)
const cosAria = '两角差余弦公式的单位圆推导动画'

/* ============ S / T 和差角 ============ */
const stAlpha = ref(45)
const stBeta = ref(30)
const stARad = computed(() => rad(stAlpha.value))
const stBRad = computed(() => rad(stBeta.value))
const stSinA = computed(() => Math.sin(stARad.value))
const stCosA = computed(() => Math.cos(stARad.value))
const stSinB = computed(() => Math.sin(stBRad.value))
const stCosB = computed(() => Math.cos(stBRad.value))
const stTanA = computed(() =>
  Math.abs(stCosA.value) < 1e-9 ? null : stSinA.value / stCosA.value
)
const stTanB = computed(() =>
  Math.abs(stCosB.value) < 1e-9 ? null : stSinB.value / stCosB.value
)
const stSumDeg = computed(() => stAlpha.value + stBeta.value)
const stDiffDeg = computed(() => stAlpha.value - stBeta.value)
const stSinSumActual = computed(() => Math.sin(rad(stSumDeg.value)))
const stSinSumRhs = computed(
  () => stSinA.value * stCosB.value + stCosA.value * stSinB.value
)
const stSinDiffActual = computed(() => Math.sin(rad(stDiffDeg.value)))
const stSinDiffRhs = computed(
  () => stSinA.value * stCosB.value - stCosA.value * stSinB.value
)
const stCosSumActual = computed(() => Math.cos(rad(stSumDeg.value)))
const stCosSumRhs = computed(
  () => stCosA.value * stCosB.value - stSinA.value * stSinB.value
)
const stCosDiffActual = computed(() => Math.cos(rad(stDiffDeg.value)))
const stCosDiffRhs = computed(
  () => stCosA.value * stCosB.value + stSinA.value * stSinB.value
)
const stTanSumActual = computed(() =>
  Math.abs(stCosSumActual.value) < 1e-9 ? null : Math.tan(rad(stSumDeg.value))
)
const stTanDiffActual = computed(() =>
  Math.abs(stCosDiffActual.value) < 1e-9 ? null : Math.tan(rad(stDiffDeg.value))
)
const stTanSumFormula = computed(() => {
  if (stTanA.value === null || stTanB.value === null) return null
  const den = 1 - stTanA.value * stTanB.value
  return Math.abs(den) < 1e-9 ? null : (stTanA.value + stTanB.value) / den
})
const stTanDiffFormula = computed(() => {
  if (stTanA.value === null || stTanB.value === null) return null
  const den = 1 + stTanA.value * stTanB.value
  return Math.abs(den) < 1e-9 ? null : (stTanA.value - stTanB.value) / den
})
const stStage = computed(() => (step.value === 0 ? 0 : step.value <= 2 ? 1 : 2))

/* ============ 二倍角 ============ */
const D_CX = 200
const D_CY = 180
const D_R = 112
const dblAlpha = ref(30)
const dblARad = computed(() => rad(dblAlpha.value))
const dblDoubleDeg = computed(() => 2 * dblAlpha.value)
const dblDoubleRad = computed(() => rad(dblDoubleDeg.value))
const dblSin = computed(() => Math.sin(dblARad.value))
const dblCos = computed(() => Math.cos(dblARad.value))
const dblTan = computed(() =>
  Math.abs(dblCos.value) < 1e-9 ? null : dblSin.value / dblCos.value
)
const dblSin2Actual = computed(() => Math.sin(dblDoubleRad.value))
const dblSin2Rhs = computed(() => 2 * dblSin.value * dblCos.value)
const dblCos2Actual = computed(() => Math.cos(dblDoubleRad.value))
const dblCos2Diff = computed(() => dblCos.value ** 2 - dblSin.value ** 2)
const dblCos2Cos = computed(() => 2 * dblCos.value ** 2 - 1)
const dblCos2Sin = computed(() => 1 - 2 * dblSin.value ** 2)
const dblTan2Actual = computed(() =>
  Math.abs(dblCos2Actual.value) < 1e-9 ? null : Math.tan(dblDoubleRad.value)
)
const dblTan2Rhs = computed(() => {
  if (dblTan.value === null) return null
  const den = 1 - dblTan.value ** 2
  return Math.abs(den) < 1e-9 ? null : (2 * dblTan.value) / den
})
const dblP = computed(() => ptAt(D_CX, D_CY, D_R, dblAlpha.value))
const dblQ = computed(() => ptAt(D_CX, D_CY, D_R, dblDoubleDeg.value))
const dblPOut = computed(() => labelAt(D_CX, D_CY, D_R, dblAlpha.value, 18))
const dblQOut = computed(() => labelAt(D_CX, D_CY, D_R, dblDoubleDeg.value, 18))
const dblArcFirst = computed(() =>
  arcAt(D_CX, D_CY, D_R * 0.4, 0, dblAlpha.value)
)
const dblArcSecond = computed(() =>
  arcAt(D_CX, D_CY, D_R * 0.68, dblAlpha.value, dblDoubleDeg.value)
)
const dblArcFirstLabel = computed(() =>
  ptAt(D_CX, D_CY, D_R * 0.4 + 14, dblAlpha.value / 2)
)
const dblArcSecondLabel = computed(() =>
  ptAt(D_CX, D_CY, D_R * 0.68 + 14, dblAlpha.value * 1.5)
)

/* ============ 降幂 ============ */
const powAlpha = ref(30)
const powARad = computed(() => rad(powAlpha.value))
const powDoubleDeg = computed(() => 2 * powAlpha.value)
const powSin = computed(() => Math.sin(powARad.value))
const powCos = computed(() => Math.cos(powARad.value))
const powCos2 = computed(() => Math.cos(rad(powDoubleDeg.value)))
const powSin2 = computed(() => Math.sin(rad(powDoubleDeg.value)))
const powCosSq = computed(() => powCos.value ** 2)
const powSinSq = computed(() => powSin.value ** 2)
const powCosRhs = computed(() => (1 + powCos2.value) / 2)
const powSinRhs = computed(() => (1 - powCos2.value) / 2)
const powTanSq = computed(() =>
  Math.abs(powCos.value) < 1e-9 ? null : (powSin.value / powCos.value) ** 2
)
const powTanSqRhs = computed(() =>
  Math.abs(1 + powCos2.value) < 1e-9
    ? null
    : (1 - powCos2.value) / (1 + powCos2.value)
)
const powSinCos = computed(() => powSin.value * powCos.value)
const powSinCosRhs = computed(() => 0.5 * powSin2.value)

/* ============ 半角 ============ */
const HALF_CX = 200
const HALF_CY = 176
const HALF_R = 112
const halfAlpha = ref(480)
const halfDeg = computed(() => halfAlpha.value / 2)
const halfARad = computed(() => rad(halfAlpha.value))
const halfSinA = computed(() => Math.sin(halfARad.value))
const halfCosA = computed(() => Math.cos(halfARad.value))
const halfSinActual = computed(() => Math.sin(rad(halfDeg.value)))
const halfCosActual = computed(() => Math.cos(rad(halfDeg.value)))
const halfTanActual = computed(() =>
  Math.abs(halfCosActual.value) < 1e-9 ? null : Math.tan(rad(halfDeg.value))
)
const halfSinRoot = computed(() => Math.sqrt(Math.max(0, (1 - halfCosA.value) / 2)))
const halfCosRoot = computed(() => Math.sqrt(Math.max(0, (1 + halfCosA.value) / 2)))
const halfTanRoot = computed(() =>
  Math.abs(halfCosRoot.value) < 1e-9 ? null : halfSinRoot.value / halfCosRoot.value
)
const halfTanSinForm = computed(() =>
  Math.abs(1 + halfCosA.value) < 1e-9 ? null : halfSinA.value / (1 + halfCosA.value)
)
const halfTanCosForm = computed(() =>
  Math.abs(halfSinA.value) < 1e-9 ? null : (1 - halfCosA.value) / halfSinA.value
)
const halfQuadrant = computed(() => quadrantOf(halfDeg.value))

const HALF_PRESETS = [
  { label: 'α=120°（α/2 第一象限）', deg: 120 },
  { label: 'α=240°（α/2 第二象限）', deg: 240 },
  { label: 'α=480°（α/2 第三象限）', deg: 480 },
  { label: 'α=600°（α/2 第四象限）', deg: 600 }
]
function setHalfPreset(deg: number) {
  stopPlay()
  halfAlpha.value = deg
}
const halfMod = computed(() => ((halfDeg.value % 360) + 360) % 360)
const halfGhostMod = computed(() => ((halfAlpha.value % 360) + 360) % 360)
const halfPoint = computed(() => ptAt(HALF_CX, HALF_CY, HALF_R, halfMod.value))
const halfPointOut = computed(() => labelAt(HALF_CX, HALF_CY, HALF_R, halfMod.value, 18))
const halfGhostPoint = computed(() => ptAt(HALF_CX, HALF_CY, HALF_R, halfGhostMod.value))
const halfGhostOut = computed(() =>
  labelAt(HALF_CX, HALF_CY, HALF_R, halfGhostMod.value, 16)
)
const halfArc = computed(() => arcAt(HALF_CX, HALF_CY, HALF_R * 0.62, 0, halfMod.value))
const halfArcLabel = computed(() =>
  ptAt(HALF_CX, HALF_CY, HALF_R * 0.62 + 14, halfMod.value / 2)
)
const halfWedge = computed(() => {
  const d = halfMod.value
  const onAxis =
    Math.abs(d) < 1e-6 ||
    Math.abs(d - 90) < 1e-6 ||
    Math.abs(d - 180) < 1e-6 ||
    Math.abs(d - 270) < 1e-6
  if (onAxis) return ''
  const q = Math.floor(d / 90)
  const start = q * 90
  const end = start + 90
  const p0 = ptAt(HALF_CX, HALF_CY, HALF_R, start)
  const p1 = ptAt(HALF_CX, HALF_CY, HALF_R, end)
  return `M ${HALF_CX} ${HALF_CY} L ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A ${HALF_R} ${HALF_R} 0 0 0 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Z`
})
const halfCaption = computed(
  () =>
    `α = ${halfAlpha.value}°，α/2 = ${halfDeg.value}°（${halfQuadrant.value}）；蓝色虚线是 α 的终边`
)

/* ============ 辅助角 ============ */
const AUX_CX = 200
const AUX_CY = 180
const AUX_SCALE = 16
const auxA = ref(3)
const auxB = ref(4)
const auxX = ref(30)
const auxR = computed(() => Math.hypot(auxA.value, auxB.value))
const auxPhiRad = computed(() => Math.atan2(auxB.value, auxA.value))
const auxPhiDeg = computed(() => (auxPhiRad.value * 180) / Math.PI)
const auxXRad = computed(() => rad(auxX.value))
const auxLeft = computed(
  () => auxA.value * Math.sin(auxXRad.value) + auxB.value * Math.cos(auxXRad.value)
)
const auxRight = computed(() =>
  auxR.value === 0 ? 0 : auxR.value * Math.sin(auxXRad.value + auxPhiRad.value)
)
const auxCosPhi = computed(() => (auxR.value === 0 ? null : auxA.value / auxR.value))
const auxSinPhi = computed(() => (auxR.value === 0 ? null : auxB.value / auxR.value))
const auxTanPhi = computed(() =>
  Math.abs(auxA.value) < 1e-9 ? null : auxB.value / auxA.value
)
const auxQ = computed(() => quadrantOf(auxPhiDeg.value))

interface AuxPreset {
  label: string
  a: number
  b: number
}
const AUX_PRESETS: AuxPreset[] = [
  { label: 'sin x + cos x', a: 1, b: 1 },
  { label: '√3 sin x + cos x', a: Math.sqrt(3), b: 1 },
  { label: 'sin x + √3 cos x', a: 1, b: Math.sqrt(3) },
  { label: '3sin x − 4cos x', a: 3, b: -4 }
]
function isAuxPreset(p: AuxPreset) {
  return Math.abs(auxA.value - p.a) < 1e-6 && Math.abs(auxB.value - p.b) < 1e-6
}
function applyAuxPreset(p: AuxPreset) {
  stopPlay()
  auxA.value = p.a
  auxB.value = p.b
}
function onAuxA(e: Event) {
  stopPlay()
  auxA.value = clampRange(readRange(e), -6, 6)
  if (Math.abs(auxA.value) < 1e-9 && Math.abs(auxB.value) < 1e-9) auxB.value = 0.5
}
function onAuxB(e: Event) {
  stopPlay()
  auxB.value = clampRange(readRange(e), -6, 6)
  if (Math.abs(auxA.value) < 1e-9 && Math.abs(auxB.value) < 1e-9) auxA.value = 0.5
}
const auxLenPx = computed(() => Math.hypot(auxA.value, auxB.value) * AUX_SCALE)
const auxPoint = computed(() => ({
  x: AUX_CX + auxA.value * AUX_SCALE,
  y: AUX_CY - auxB.value * AUX_SCALE
}))
const auxXProj = computed(() => ({ x: auxPoint.value.x, y: AUX_CY }))
const auxYProj = computed(() => ({ x: AUX_CX, y: auxPoint.value.y }))
const auxArc = computed(() => arcAt(AUX_CX, AUX_CY, 36, 0, auxPhiDeg.value))
const auxArcLabel = computed(() => ptAt(AUX_CX, AUX_CY, 52, auxPhiDeg.value / 2))
const auxEndLabel = computed(() =>
  labelAt(AUX_CX, AUX_CY, auxLenPx.value, auxPhiDeg.value, 14)
)
const auxRLabel = computed(() =>
  ptAt(AUX_CX, AUX_CY, auxLenPx.value / 2, auxPhiDeg.value + 9)
)
const auxHasA = computed(() => Math.abs(auxA.value) > 0.05)
const auxHasB = computed(() => Math.abs(auxB.value) > 0.05)

/* ============ 重置、固定文字与数值验证 ============ */
function resetAll() {
  stopPlay()
  cancelRotAnim()
  step.value = 0
  rot.value = 0
  switch (tab.value) {
    case 'cos-minus':
      cmAlpha.value = 75
      cmBeta.value = 30
      break
    case 'cos-plus':
      cpAlpha.value = 45
      cpBeta.value = 30
      break
    case 'sumdiff':
      stAlpha.value = 45
      stBeta.value = 30
      break
    case 'double':
      dblAlpha.value = 30
      break
    case 'power':
      powAlpha.value = 30
      break
    case 'half':
      halfAlpha.value = 480
      break
    case 'aux':
      auxA.value = 3
      auxB.value = 4
      auxX.value = 30
      break
  }
}

const IDEA_TEXT: Record<TabKey, string> = {
  'cos-minus':
    '同一段弦长用两种坐标表示：先在原位置用 P₁、P₂ 的坐标算 |P₁P₂|²；再绕 O 顺时针旋转 β，把 P₂ 转到 A(1,0)、P₁ 转到 P(cos(α−β), sin(α−β))。旋转保持距离不变，所以两次算出的距离平方相等，消去 2 并除以 −2 得 cos(α−β) = cosαcosβ + sinαsinβ。',
  'cos-plus':
    '把 C(α−β) 中的 β 全部换成 −β：左边变成 cos(α−(−β)) = cos(α+β)，右边变成 cosαcos(−β) + sinαsin(−β)。由诱导公式 cos(−β) = cosβ、sin(−β) = −sinβ，化简得 cos(α+β) = cosαcosβ − sinαsinβ。',
  sumdiff:
    '余弦和差公式是起点：用 sinθ = cos(π/2 − θ) 把正弦化为余弦，再用 C(α∓β) 展开即得 S(α±β)；由 tanθ = sinθ/cosθ，分子分母同除以 cosαcosβ 即得 T(α±β)。',
  double:
    '在和角公式中令 β = α，两项合并得到 sin2α、tan2α；余弦倍角再用 sin²α + cos²α = 1 化为只含 cosα 或只含 sinα 的形式，按已知条件选用。',
  power:
    '由 cos2α = 2cos²α − 1 与 cos2α = 1 − 2sin²α 反解平方项，把二次式降为一次式，同时角由 α 扩大为 2α；两式相除得 tan²α，二倍角正弦反解出 sinαcosα。',
  half: '把降幂公式中的角换成 α/2，开方得半角正弦、余弦，相除得半角正切；开方后的正负号必须由 α/2 的终边所在象限（或轴上位置）决定。',
  aux: '提出 r = √(a²+b²)，令 cosφ = a/r、sinφ = b/r，把原式写成 r(sinx cosφ + cosx sinφ)，逆用正弦和角公式得 r sin(x+φ)；φ 由点 (a,b) 所在象限确定。'
}
const NOTE_TEXT: Record<TabKey, string> = {
  'cos-minus':
    '弦长公式对任意角 α、β 都成立；把 β 换成 −β 得到两角和的余弦公式。推导中只用到两点间距离公式和 sin²θ + cos²θ = 1，是「以形助数」的典型例子。',
  'cos-plus':
    '不需要再画一次单位圆：C(α+β) 只是 C(α−β) 中令 β→−β 的特例代换，关键是诱导公式 cos(−β)=cosβ、sin(−β)=−sinβ。对比两式：余弦「余余正正符号反」，和角时 sinαsinβ 前为减号。',
  sumdiff:
    '记忆口诀：余弦「余余正正符号反」，正弦「正余余正符号同」，正切「分子同号、分母反号」。使用正切公式时，必须保证 cosα、cosβ 及分母 1∓tanαtanβ 都不为 0。',
  double:
    '倍角公式是和角公式的特例，不是新公式；余弦倍角三种形式按已知量选用：已知 sinα 用 1−2sin²α，已知 cosα 用 2cos²α−1。',
  power:
    '口诀「降幂扩角」：次数减半，角度加倍；逆用则是「升幂缩角」。注意 tan²α 要求 cosα≠0，含 tan 的式子还要 tanα 有意义。',
  half: '半角公式开方后先写 ±，再根据 α/2 所在象限定号；tan(α/2) = sinα/(1+cosα) 要求 cosα≠−1，tan(α/2) = (1−cosα)/sinα 要求 sinα≠0。',
  aux: '辅助角 φ 的终边过点 (a,b)，象限由 (a,b) 决定而不是只看 tanφ = b/a；若 a=0，则 φ = ±π/2。a、b 不同时为 0，r sin(x+φ) 的最大值为 r、最小值为 −r。'
}
const ideaText = computed(() => IDEA_TEXT[tab.value])
const noteText = computed(() => NOTE_TEXT[tab.value])

const numericLines = computed<string[]>(() => {
  const s = step.value
  if (isCosMinus.value) {
    switch (s) {
      case 0:
        return [
          `α = ${geomAlphaDeg.value}°，β = ${geomBetaDeg.value}°，α−β = ${resultDeg.value}°`
        ]
      case 1:
        return [
          `≈ (${fmtN(cA.value)} − ${fmtN(cB.value)})² + (${fmtN(sA.value)} − ${fmtN(sB.value)})² = ${fmtN(distOrig2.value)}`
        ]
      case 2:
        return [
          `旋转后 A(1, 0)，P(${fmtN(cosResult.value)}, ${fmtN(sinResult.value)})`
        ]
      case 3:
        return [
          `≈ (${fmtN(cosResult.value)} − 1)² + (${fmtN(sinResult.value)})² = ${fmtN(distRot2.value)}`
        ]
      case 4:
        return [
          `左边 cosαcosβ + sinαsinβ ≈ ${fmtN(rhs.value)}；右边 cos(α−β) ≈ ${fmtN(cosResult.value)}`
        ]
      default:
        return ['C(α+β)、S(α±β)、T(α±β) 可在后续标签页继续查看']
    }
  }
  if (tab.value === 'cos-plus') {
    switch (s) {
      case 0:
        return [
          `α = ${cpAlpha.value}°，β = ${cpBeta.value}°；令 β→−β：α−(−β) = ${plusSumDeg.value}°`
        ]
      case 1:
        return [
          `cosαcos(−β) + sinαsin(−β) ≈ ${fmtN(plusSubstituted.value)}`
        ]
      case 2:
        return [
          `cos(−β) ≈ ${fmtN(plusCosNegB.value)} = cosβ ≈ ${fmtN(plusCosB.value)}；sin(−β) ≈ ${fmtN(plusSinNegB.value)} = −sinβ ≈ ${fmtN(-plusSinB.value)}`
        ]
      case 3:
        return [
          `cos(α+β) ≈ ${fmtN(plusCosSumActual.value)}；cosαcosβ − sinαsinβ ≈ ${fmtN(plusRhs.value)}`
        ]
      default:
        return [
          `cos(α+β) 计算值 ≈ ${fmtN(plusCosSumActual.value)} = 公式右边 ≈ ${fmtN(plusRhs.value)} ✓`
        ]
    }
  }
  if (tab.value === 'sumdiff') {
    switch (s) {
      case 0:
        return [
          `cos(α+β) ≈ ${fmtN(stCosSumActual.value)}；cos(α−β) ≈ ${fmtN(stCosDiffActual.value)}`
        ]
      case 1:
        return [
          `sin(α+β) ≈ ${fmtN(stSinSumActual.value)}；sinαcosβ + cosαsinβ ≈ ${fmtN(stSinSumRhs.value)}`
        ]
      case 2:
        return [
          `cos(α−β) ≈ ${fmtN(stCosDiffActual.value)}；sin(α−β) ≈ ${fmtN(stSinDiffActual.value)}；公式 ≈ ${fmtN(stSinDiffRhs.value)}`
        ]
      case 3:
        return [
          `tan(α+β) ≈ ${fmtN(stTanSumActual.value)}（公式 ≈ ${fmtN(stTanSumFormula.value)}）；tan(α−β) ≈ ${fmtN(stTanDiffActual.value)}（公式 ≈ ${fmtN(stTanDiffFormula.value)}）`
        ]
      default:
        return [
          `α+β = ${stSumDeg.value}°，α−β = ${stDiffDeg.value}°；S、C、T 三组公式数值均吻合`
        ]
    }
  }
  if (tab.value === 'double') {
    switch (s) {
      case 0:
        return [`sin2α ≈ ${fmtN(dblSin2Actual.value)}；cos2α ≈ ${fmtN(dblCos2Actual.value)}`]
      case 1:
        return [
          `sin2α ≈ ${fmtN(dblSin2Actual.value)}；2sinαcosα ≈ ${fmtN(dblSin2Rhs.value)}`
        ]
      case 2:
        return [
          `cos2α ≈ ${fmtN(dblCos2Actual.value)}；cos²α−sin²α ≈ ${fmtN(dblCos2Diff.value)}；2cos²α−1 ≈ ${fmtN(dblCos2Cos.value)}；1−2sin²α ≈ ${fmtN(dblCos2Sin.value)}`
        ]
      case 3:
        return [
          `tanα ≈ ${fmtN(dblTan.value)}；tan2α 实际 ≈ ${fmtN(dblTan2Actual.value)}；公式 ≈ ${fmtN(dblTan2Rhs.value)}`
        ]
      default:
        return [
          `三种 cos2α 形式一致：${fmtN(dblCos2Diff.value)} ≈ ${fmtN(dblCos2Cos.value)} ≈ ${fmtN(dblCos2Sin.value)}；sin2α ≈ ${fmtN(dblSin2Actual.value)}`
        ]
    }
  }
  if (tab.value === 'power') {
    switch (s) {
      case 0:
        return [
          `cos2α ≈ ${fmtN(powCos2.value)}；2cos²α−1 ≈ ${fmtN(2 * powCosSq.value - 1)}；1−2sin²α ≈ ${fmtN(1 - 2 * powSinSq.value)}`
        ]
      case 1:
        return [
          `cos²α ≈ ${fmtN(powCosSq.value)}；(1+cos2α)/2 ≈ ${fmtN(powCosRhs.value)}`
        ]
      case 2:
        return [
          `sin²α ≈ ${fmtN(powSinSq.value)}；(1−cos2α)/2 ≈ ${fmtN(powSinRhs.value)}`
        ]
      case 3:
        return [
          `tan²α ≈ ${fmtN(powTanSq.value)}；(1−cos2α)/(1+cos2α) ≈ ${fmtN(powTanSqRhs.value)}；sinαcosα ≈ ${fmtN(powSinCos.value)} = ½sin2α ≈ ${fmtN(powSinCosRhs.value)}`
        ]
      default:
        return [
          `α → 2α = ${powDoubleDeg.value}°：cos²α ≈ ${fmtN(powCosRhs.value)}，sin²α ≈ ${fmtN(powSinRhs.value)}`
        ]
    }
  }
  if (tab.value === 'half') {
    switch (s) {
      case 0:
        return [`cosα ≈ ${fmtN(halfCosA.value)}，sinα ≈ ${fmtN(halfSinA.value)}`]
      case 1:
        return [
          `sin(α/2) 实际 ≈ ${fmtN(halfSinActual.value)}；±√((1−cosα)/2) = ±${fmtN(halfSinRoot.value)}（取${signText(halfSinActual.value)}）`
        ]
      case 2:
        return [
          `cos(α/2) 实际 ≈ ${fmtN(halfCosActual.value)}；±√((1+cosα)/2) = ±${fmtN(halfCosRoot.value)}（取${signText(halfCosActual.value)}）`
        ]
      case 3:
        return [
          `tan(α/2) 实际 ≈ ${fmtN(halfTanActual.value)}；根式 ≈ ${fmtN(halfTanRoot.value)}；sinα/(1+cosα) ≈ ${fmtN(halfTanSinForm.value)}；(1−cosα)/sinα ≈ ${fmtN(halfTanCosForm.value)}`
        ]
      default:
        return [
          `α/2 = ${halfDeg.value}°，位于${halfQuadrant.value}；sin：${signText(halfSinActual.value)}，cos：${signText(halfCosActual.value)}，tan：${signText(halfTanActual.value)}`
        ]
    }
  }
  switch (s) {
    case 0:
      return [
        `a = ${fmtVal(auxA.value)}，b = ${fmtVal(auxB.value)}，r = √(a²+b²) ≈ ${fmtN(auxR.value)}`
      ]
    case 1:
      return [
        `cosφ = a/r ≈ ${fmtN(auxCosPhi.value)}，sinφ = b/r ≈ ${fmtN(auxSinPhi.value)}，tanφ ≈ ${fmtN(auxTanPhi.value)}`
      ]
    case 2:
      return [
        `x+φ ≈ ${fmtDeg(auxX.value + auxPhiDeg.value, 1)}；r sin(x+φ) ≈ ${fmtN(auxRight.value)}`
      ]
    case 3:
      return [`当前 (a,b) 对应 φ ≈ ${fmtDeg(auxPhiDeg.value, 1)}（${auxQ.value}）`]
    default:
      return [
        `左边 a sinx + b cosx ≈ ${fmtN(auxLeft.value)}；右边 r sin(x+φ) ≈ ${fmtN(auxRight.value)}；最大值 ≈ ${fmtN(auxR.value)}`
      ]
  }
})

onBeforeUnmount(() => {
  stopPlay()
  cancelRotAnim()
})
</script>

<template>
  <div class="player cosdiff">
    <div class="head">
      <span class="title">三角恒等变换公式推导</span>
      <span class="sub">{{ tabMeta.sub }}</span>
    </div>

    <div class="tabs" role="tablist" aria-label="公式推导标签页">
      <button
        v-for="t in TABS"
        :key="t.key"
        type="button"
        role="tab"
        :aria-selected="tab === t.key"
        :class="{ on: tab === t.key }"
        @click="switchTab(t.key)"
      >
        {{ t.label }}
      </button>
    </div>

    <div class="qbox">
      <div class="qtitle">目标：{{ tabMeta.goal }}</div>
    </div>

    <div class="stage">
      <div class="canvas">
        <!-- ============ C(α−β)：单位圆 ============ -->
        <svg v-if="isCosMinus" viewBox="0 0 420 392" role="img" :aria-label="cosAria">
          <line :x1="CX - R - 26" :y1="CY" :x2="CX + R + 26" :y2="CY" stroke="#94a3b8" stroke-width="1.6" />
          <line :x1="CX" :y1="CY + R + 26" :x2="CX" :y2="CY - R - 26" stroke="#94a3b8" stroke-width="1.6" />
          <text :x="CX + R + 32" :y="CY + 4" font-size="11" fill="#94a3b8" class="axis-t">x</text>
          <text :x="CX + 6" :y="CY - R - 30" font-size="11" fill="#94a3b8" class="axis-t">y</text>
          <text :x="CX - 13" :y="CY + 15" font-size="11" fill="#94a3b8" class="axis-t">O</text>
          <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="#64748b" stroke-width="1.7" />
          <circle :cx="CX + R" :cy="CY" r="2.6" fill="#94a3b8" />
          <circle :cx="CX - R" :cy="CY" r="2.6" fill="#94a3b8" />
          <circle :cx="CX" :cy="CY - R" r="2.6" fill="#94a3b8" />
          <circle :cx="CX" :cy="CY + R" r="2.6" fill="#94a3b8" />

          <path v-if="arcAlpha" :d="arcAlpha" class="arc-alpha" fill="none" stroke="#60a5fa" stroke-width="2.4" />
          <path v-if="arcBeta" :d="arcBeta" class="arc-beta" fill="none" stroke="#f472b6" stroke-width="2.4" />
          <path v-if="arcDiff" :d="arcDiff" class="arc-diff" fill="none" stroke="#fbbf24" stroke-width="2.6" />

          <text v-if="!rotated" :x="alphaArcLabel.x" :y="alphaArcLabel.y" text-anchor="middle" font-size="12" font-weight="700" fill="#93c5fd" class="lbl-alpha">α</text>
          <text v-if="!rotated" :x="betaArcLabel.x" :y="betaArcLabel.y" text-anchor="middle" font-size="12" font-weight="700" fill="#fbcfe8" class="lbl-beta">β</text>
          <text v-if="arcDiff" :x="diffArcLabel.x" :y="diffArcLabel.y" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">{{ resultLabel }}</text>

          <g v-if="rotated" opacity="0.28">
            <line :x1="CX" :y1="CY" :x2="ghostP1.x" :y2="ghostP1.y" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="4 4" />
            <line :x1="CX" :y1="CY" :x2="ghostP2.x" :y2="ghostP2.y" stroke="#f472b6" stroke-width="1.8" stroke-dasharray="4 4" />
            <circle :cx="ghostP1.x" :cy="ghostP1.y" r="3.5" fill="#60a5fa" />
            <circle :cx="ghostP2.x" :cy="ghostP2.y" r="3.5" fill="#f472b6" />
          </g>

          <line :x1="CX" :y1="CY" :x2="p1.x" :y2="p1.y" class="ray-a" stroke="#60a5fa" stroke-width="2.4" />
          <line :x1="CX" :y1="CY" :x2="p2.x" :y2="p2.y" class="ray-b" stroke="#f472b6" stroke-width="2.4" />
          <line :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" class="chord-line" stroke="#fbbf24" stroke-width="2.8" />

          <circle :cx="CX" :cy="CY" r="3.2" fill="#94a3b8" />
          <circle :cx="p1.x" :cy="p1.y" r="5.6" class="pt-a" fill="#60a5fa" />
          <circle :cx="p2.x" :cy="p2.y" r="5.6" class="pt-b" fill="#f472b6" />
          <text :x="p1Label.x" :y="p1Label.y" :text-anchor="p1Label.anchor" font-size="11.5" font-weight="700" fill="#bfdbfe" class="lbl-p1">
            {{ rotated ? 'P' : 'P₁' }}
          </text>
          <text :x="p2Label.x" :y="p2Label.y" :text-anchor="p2Label.anchor" font-size="11.5" font-weight="700" fill="#fbcfe8" class="lbl-p2">
            {{ rotated ? 'A(1,0)' : 'P₂' }}
          </text>

          <text x="210" y="373" text-anchor="middle" font-size="11" fill="#94a3b8" class="cap-t">
            {{ cosCaption }}
          </text>
        </svg>

        <!-- ============ C(α+β)：在 C(α−β) 中令 β→−β ============ -->
        <template v-else-if="tab === 'cos-plus'">
          <div class="board">
            <div class="board-title">代换链：在 C(α−β) 中把 β 全部换成 −β</div>
            <div class="chain">
              <div class="chain-node" :class="{ on: plusSubStage === 0 }">
                <b>C(α−β) · 对任意角成立</b>
                <span>cos(α−β) = cosαcosβ + sinαsinβ</span>
              </div>
              <div class="chain-arrow">↓ 把 β 全部换成 −β</div>
              <div class="chain-node" :class="{ on: plusSubStage === 1 }">
                <b>代入 −β</b>
                <span>cos(α+β) = cosαcos(−β) + sinαsin(−β)</span>
              </div>
              <div class="chain-arrow">↓ 诱导公式：cos(−β) = cosβ，sin(−β) = −sinβ</div>
              <div class="chain-node" :class="{ on: plusSubStage === 2 }">
                <b>化简 −β</b>
                <span>cos(α+β) = cosαcosβ + sinα·(−sinβ)</span>
              </div>
              <div class="chain-arrow">↓ 整理符号</div>
              <div class="chain-node" :class="{ on: plusSubStage === 3 }">
                <b>C(α+β) · 两角和的余弦</b>
                <span>cos(α+β) = cosαcosβ − sinαsinβ</span>
              </div>
            </div>
            <div class="b-grid">
              <div class="b-card" :class="{ on: step >= 2 }">
                <div class="b-sub">偶函数：cos(−β) = cosβ</div>
                <div class="b-v">cos(−β) ≈ {{ fmtN(plusCosNegB) }}</div>
                <div class="b-check">= cosβ ≈ {{ fmtN(plusCosB) }}</div>
              </div>
              <div class="b-card" :class="{ on: step >= 2 }">
                <div class="b-sub">奇函数：sin(−β) = −sinβ</div>
                <div class="b-v">sin(−β) ≈ {{ fmtN(plusSinNegB) }}</div>
                <div class="b-check">= −sinβ ≈ {{ fmtN(-plusSinB) }}</div>
              </div>
            </div>
            <div class="board-foot">
              本次数值：cos(α+β) ≈ {{ fmtN(plusCosSumActual) }}；公式右边 cosαcosβ − sinαsinβ ≈ {{ fmtN(plusRhs) }}
            </div>
          </div>
          <div class="sliders">
            <label>
              <span>α = {{ cpAlpha }}°（{{ fmtPi(plusARad) }}）</span>
              <input v-model.number="cpAlpha" type="range" min="20" max="140" step="1" @input="stopPlay" />
            </label>
            <label>
              <span>β = {{ cpBeta }}°（{{ fmtPi(plusBRad) }}）</span>
              <input v-model.number="cpBeta" type="range" min="10" max="80" step="1" @input="stopPlay" />
            </label>
          </div>
        </template>

        <!-- ============ S / T 和差角 ============ -->
        <template v-else-if="tab === 'sumdiff'">
          <div class="board">
            <div class="board-title">公式链：从余弦到正弦、正切</div>
            <div class="chain">
              <div class="chain-node" :class="{ on: stStage === 0 }">
                <b>C(α±β) · 余弦</b>
                <span>cos(α±β) = cosαcosβ ∓ sinαsinβ</span>
              </div>
              <div class="chain-arrow">↓ 诱导公式 sinθ = cos(π/2 − θ)</div>
              <div class="chain-node" :class="{ on: stStage === 1 }">
                <b>S(α±β) · 正弦</b>
                <span>sin(α±β) = sinαcosβ ± cosαsinβ</span>
              </div>
              <div class="chain-arrow">↓ 商数关系 tanθ = sinθ / cosθ</div>
              <div class="chain-node" :class="{ on: stStage === 2 }">
                <b>T(α±β) · 正切</b>
                <span>tan(α±β) = (tanα ± tanβ) / (1 ∓ tanαtanβ)</span>
              </div>
            </div>
            <div class="board-foot">
              分母条件：cosα、cosβ ≠ 0，且 1 ∓ tanαtanβ ≠ 0
            </div>
          </div>
          <div class="sliders">
            <label>
              <span>α = {{ stAlpha }}°</span>
              <input v-model.number="stAlpha" type="range" min="15" max="75" step="1" @input="stopPlay" />
            </label>
            <label>
              <span>β = {{ stBeta }}°</span>
              <input v-model.number="stBeta" type="range" min="10" max="60" step="1" @input="stopPlay" />
            </label>
          </div>
        </template>

        <!-- ============ 二倍角 ============ -->
        <template v-else-if="tab === 'double'">
          <svg viewBox="0 0 400 360" role="img" aria-label="二倍角公式单位圆演示">
            <line :x1="D_CX - D_R - 24" :y1="D_CY" :x2="D_CX + D_R + 24" :y2="D_CY" stroke="#94a3b8" stroke-width="1.6" />
            <line :x1="D_CX" :y1="D_CY + D_R + 24" :x2="D_CX" :y2="D_CY - D_R - 24" stroke="#94a3b8" stroke-width="1.6" />
            <text :x="D_CX + D_R + 30" :y="D_CY + 4" font-size="11" fill="#94a3b8" class="axis-t">x</text>
            <text :x="D_CX + 6" :y="D_CY - D_R - 28" font-size="11" fill="#94a3b8" class="axis-t">y</text>
            <text :x="D_CX - 12" :y="D_CY + 15" font-size="11" fill="#94a3b8" class="axis-t">O</text>
            <circle :cx="D_CX" :cy="D_CY" :r="D_R" fill="none" stroke="#64748b" stroke-width="1.7" />
            <circle :cx="D_CX + D_R" :cy="D_CY" r="2.6" fill="#94a3b8" />
            <circle :cx="D_CX" :cy="D_CY - D_R" r="2.6" fill="#94a3b8" />

            <path v-if="dblArcFirst" :d="dblArcFirst" class="arc-alpha" fill="none" stroke="#60a5fa" stroke-width="2.4" />
            <path v-if="dblArcSecond" :d="dblArcSecond" class="arc-diff" fill="none" stroke="#fbbf24" stroke-width="2.6" />

            <line :x1="D_CX" :y1="D_CY" :x2="dblP.x" :y2="dblP.y" class="ray-a" stroke="#60a5fa" stroke-width="2.2" />
            <line :x1="D_CX" :y1="D_CY" :x2="dblQ.x" :y2="dblQ.y" class="chord-line" stroke="#fbbf24" stroke-width="2.6" />

            <text :x="dblArcFirstLabel.x" :y="dblArcFirstLabel.y" text-anchor="middle" font-size="11.5" font-weight="700" fill="#93c5fd" class="lbl-alpha">α</text>
            <text :x="dblArcSecondLabel.x" :y="dblArcSecondLabel.y" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">α</text>

            <circle :cx="D_CX" :cy="D_CY" r="3.2" fill="#94a3b8" />
            <circle :cx="dblP.x" :cy="dblP.y" r="5.2" class="pt-a" fill="#60a5fa" />
            <circle :cx="dblQ.x" :cy="dblQ.y" r="5.6" class="pt-amber" fill="#fbbf24" />
            <text :x="dblPOut.x" :y="dblPOut.y" :text-anchor="dblPOut.anchor" font-size="11.5" font-weight="700" fill="#bfdbfe" class="lbl-p1">P(α)</text>
            <text :x="dblQOut.x" :y="dblQOut.y" :text-anchor="dblQOut.anchor" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">Q(2α)</text>

            <text x="200" y="348" text-anchor="middle" font-size="11" fill="#94a3b8" class="cap-t">
              从 α 的终边再旋转 α，就得到 2α 的终边
            </text>
          </svg>
          <div class="sliders">
            <label>
              <span>α = {{ dblAlpha }}°（{{ fmtPi(dblARad) }}）</span>
              <input v-model.number="dblAlpha" type="range" min="5" max="85" step="1" @input="stopPlay" />
            </label>
          </div>
        </template>

        <!-- ============ 降幂 ============ -->
        <template v-else-if="tab === 'power'">
          <div class="board">
            <div class="board-title">降幂扩角：二次式 → 一次式，α → 2α</div>
            <div class="b-grid">
              <div class="b-card" :class="{ on: step === 0 || step === 1 || step === 4 }">
                <div class="b-sub">余弦降幂（由 cos2α = 2cos²α − 1）</div>
                <div class="b-v">cos²α = (1 + cos2α) / 2</div>
                <div class="b-check">≈ {{ fmtN(powCosRhs) }} = {{ fmtN(powCosSq) }}</div>
              </div>
              <div class="b-card" :class="{ on: step === 0 || step === 2 || step === 4 }">
                <div class="b-sub">正弦降幂（由 cos2α = 1 − 2sin²α）</div>
                <div class="b-v">sin²α = (1 − cos2α) / 2</div>
                <div class="b-check">≈ {{ fmtN(powSinRhs) }} = {{ fmtN(powSinSq) }}</div>
              </div>
              <div class="b-card" :class="{ on: step === 3 || step === 4 }">
                <div class="b-sub">两式相除（cosα ≠ 0）</div>
                <div class="b-v">tan²α = (1 − cos2α) / (1 + cos2α)</div>
                <div class="b-check">≈ {{ fmtN(powTanSqRhs) }} = {{ fmtN(powTanSq) }}</div>
              </div>
              <div class="b-card" :class="{ on: step === 3 || step === 4 }">
                <div class="b-sub">二倍角正弦反解</div>
                <div class="b-v">sinαcosα = ½sin2α</div>
                <div class="b-check">≈ {{ fmtN(powSinCosRhs) }} = {{ fmtN(powSinCos) }}</div>
              </div>
            </div>
            <div class="board-foot">
              次数：2 次 → 1 次；角：α → 2α（逆用即「升幂缩角」）
            </div>
          </div>
          <div class="sliders">
            <label>
              <span>α = {{ powAlpha }}°（{{ fmtPi(powARad) }}）</span>
              <input v-model.number="powAlpha" type="range" min="10" max="85" step="1" @input="stopPlay" />
            </label>
          </div>
        </template>

        <!-- ============ 半角 ============ -->
        <template v-else-if="tab === 'half'">
          <svg viewBox="0 0 400 360" role="img" aria-label="半角公式象限定号单位圆">
            <line :x1="HALF_CX - HALF_R - 24" :y1="HALF_CY" :x2="HALF_CX + HALF_R + 24" :y2="HALF_CY" stroke="#94a3b8" stroke-width="1.6" />
            <line :x1="HALF_CX" :y1="HALF_CY + HALF_R + 24" :x2="HALF_CX" :y2="HALF_CY - HALF_R - 24" stroke="#94a3b8" stroke-width="1.6" />
            <text :x="HALF_CX + HALF_R + 30" :y="HALF_CY + 4" font-size="11" fill="#94a3b8" class="axis-t">x</text>
            <text :x="HALF_CX + 6" :y="HALF_CY - HALF_R - 28" font-size="11" fill="#94a3b8" class="axis-t">y</text>
            <text :x="HALF_CX - 12" :y="HALF_CY + 15" font-size="11" fill="#94a3b8" class="axis-t">O</text>

            <path v-if="halfWedge" :d="halfWedge" class="half-quad" fill="#fbbf24" fill-opacity="0.18" />
            <circle :cx="HALF_CX" :cy="HALF_CY" :r="HALF_R" fill="none" stroke="#64748b" stroke-width="1.7" />
            <circle :cx="HALF_CX + HALF_R" :cy="HALF_CY" r="2.6" fill="#94a3b8" />
            <circle :cx="HALF_CX" :cy="HALF_CY - HALF_R" r="2.6" fill="#94a3b8" />

            <line :x1="HALF_CX" :y1="HALF_CY" :x2="halfGhostPoint.x" :y2="halfGhostPoint.y" class="ray-a" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
            <circle :cx="halfGhostPoint.x" :cy="halfGhostPoint.y" r="3.2" class="pt-a" fill="#60a5fa" />
            <text :x="halfGhostOut.x" :y="halfGhostOut.y" :text-anchor="halfGhostOut.anchor" font-size="11" font-weight="700" fill="#93c5fd" class="lbl-alpha">α</text>

            <path v-if="halfArc" :d="halfArc" class="arc-diff" fill="none" stroke="#fbbf24" stroke-width="2.6" />
            <line :x1="HALF_CX" :y1="HALF_CY" :x2="halfPoint.x" :y2="halfPoint.y" class="chord-line" stroke="#fbbf24" stroke-width="2.6" />
            <text v-if="halfArc" :x="halfArcLabel.x" :y="halfArcLabel.y" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">α/2</text>

            <circle :cx="HALF_CX" :cy="HALF_CY" r="3.2" fill="#94a3b8" />
            <circle :cx="halfPoint.x" :cy="halfPoint.y" r="5.4" class="pt-amber" fill="#fbbf24" />
            <text :x="halfPointOut.x" :y="halfPointOut.y" :text-anchor="halfPointOut.anchor" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">α/2 终边</text>

            <text x="200" y="348" text-anchor="middle" font-size="11" fill="#94a3b8" class="cap-t">
              {{ halfCaption }}
            </text>
          </svg>
          <div class="sliders">
            <label>
              <span>α = {{ halfAlpha }}°（{{ fmtPi(halfARad) }}）</span>
              <input v-model.number="halfAlpha" type="range" min="0" max="720" step="15" @input="stopPlay" />
            </label>
          </div>
          <div class="presets">
            <button
              v-for="p in HALF_PRESETS"
              :key="p.deg"
              type="button"
              :class="{ on: halfAlpha === p.deg }"
              @click="setHalfPreset(p.deg)"
            >
              {{ p.label }}
            </button>
          </div>
          <div class="sign-board">
            <b>α/2 = {{ halfDeg }}°（{{ halfQuadrant }}）</b>
            <span class="sign-chip" :class="signClass(halfSinActual)">sin：{{ signText(halfSinActual) }}</span>
            <span class="sign-chip" :class="signClass(halfCosActual)">cos：{{ signText(halfCosActual) }}</span>
            <span class="sign-chip" :class="signClass(halfTanActual)">tan：{{ signText(halfTanActual) }}</span>
          </div>
        </template>

        <!-- ============ 辅助角 ============ -->
        <template v-else>
          <svg viewBox="0 0 400 360" role="img" aria-label="辅助角公式向量图">
            <line :x1="AUX_CX - 126" :y1="AUX_CY" :x2="AUX_CX + 126" :y2="AUX_CY" stroke="#94a3b8" stroke-width="1.6" />
            <line :x1="AUX_CX" :y1="AUX_CY + 126" :x2="AUX_CX" :y2="AUX_CY - 126" stroke="#94a3b8" stroke-width="1.6" />
            <text :x="AUX_CX + 132" :y="AUX_CY + 4" font-size="11" fill="#94a3b8" class="axis-t">x</text>
            <text :x="AUX_CX + 6" :y="AUX_CY - 130" font-size="11" fill="#94a3b8" class="axis-t">y</text>
            <text :x="AUX_CX - 12" :y="AUX_CY + 15" font-size="11" fill="#94a3b8" class="axis-t">O</text>

            <line v-if="auxHasA && auxHasB" :x1="auxPoint.x" :y1="auxPoint.y" :x2="auxYProj.x" :y2="auxYProj.y" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4" />
            <line v-if="auxHasA && auxHasB" :x1="auxPoint.x" :y1="auxPoint.y" :x2="auxXProj.x" :y2="auxXProj.y" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4" />

            <path v-if="auxArc" :d="auxArc" class="arc-diff" fill="none" stroke="#fbbf24" stroke-width="2.2" />
            <text v-if="auxArc" :x="auxArcLabel.x" :y="auxArcLabel.y" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24" class="lbl-diff">φ</text>

            <line :x1="AUX_CX" :y1="AUX_CY" :x2="auxPoint.x" :y2="auxPoint.y" class="chord-line" stroke="#fbbf24" stroke-width="2.8" />
            <circle :cx="AUX_CX" :cy="AUX_CY" r="3.2" fill="#94a3b8" />
            <circle :cx="auxPoint.x" :cy="auxPoint.y" r="5.5" class="pt-amber" fill="#fbbf24" />

            <text v-if="auxHasA" :x="auxXProj.x" :y="AUX_CY + 18" text-anchor="middle" font-size="12" font-weight="700" fill="#93c5fd" class="lbl-alpha">a</text>
            <text v-if="auxHasB" :x="AUX_CX - 8" :y="auxYProj.y + 4" text-anchor="end" font-size="12" font-weight="700" fill="#fbcfe8" class="lbl-beta">b</text>
            <text :x="auxRLabel.x" :y="auxRLabel.y" text-anchor="middle" font-size="12" font-weight="700" fill="#bfdbfe" class="lbl-p1">r</text>
            <text :x="auxEndLabel.x" :y="auxEndLabel.y" :text-anchor="auxEndLabel.anchor" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">({{ fmtVal(auxA) }}, {{ fmtVal(auxB) }})</text>

            <text x="200" y="350" text-anchor="middle" font-size="11" fill="#94a3b8" class="cap-t">
              向量 (a, b) 的模是 r，与 x 轴正方向的夹角是 φ（由 (a,b) 所在象限确定）
            </text>
          </svg>
          <div class="sliders">
            <label>
              <span>a = {{ fmtVal(auxA) }}</span>
              <input type="range" min="-6" max="6" step="0.1" :value="auxA" @input="onAuxA" />
            </label>
            <label>
              <span>b = {{ fmtVal(auxB) }}</span>
              <input type="range" min="-6" max="6" step="0.1" :value="auxB" @input="onAuxB" />
            </label>
            <label>
              <span>x = {{ auxX }}°</span>
              <input v-model.number="auxX" type="range" min="0" max="360" step="5" @input="stopPlay" />
            </label>
          </div>
          <div class="presets">
            <button
              v-for="p in AUX_PRESETS"
              :key="p.label"
              type="button"
              :class="{ on: isAuxPreset(p) }"
              @click="applyAuxPreset(p)"
            >
              {{ p.label }}
            </button>
          </div>
        </template>

        <div v-if="isCosMinus" class="sliders">
          <label>
            <span>α = {{ geomAlphaDeg }}°（{{ fmtPi(geomAlpha) }}）</span>
            <input
              type="range"
              :min="geomAlphaMin"
              :max="geomAlphaMax"
              step="1"
              :value="geomAlphaDeg"
              @input="onGeomAlpha"
            />
          </label>
          <label>
            <span>β = {{ geomBetaDeg }}°（{{ fmtPi(geomBeta) }}）</span>
            <input
              type="range"
              :min="geomBetaMin"
              :max="geomBetaMax"
              step="1"
              :value="geomBetaDeg"
              @input="onGeomBeta"
            />
          </label>
        </div>
      </div>

      <div class="explain">
        <div class="step-head">{{ step + 1 }} / {{ stepsList.length }} · {{ current.title }}</div>
        <div class="step-desc">{{ current.desc }}</div>
        <div class="formulas">
          <div v-for="f in current.formulas" :key="f" class="f-line">{{ f }}</div>
          <div v-for="f in numericLines" :key="f" class="f-line num">{{ f }}</div>
        </div>
      </div>
    </div>

    <div class="steps">
      <div
        v-for="(s, i) in stepsList"
        :key="s.title"
        class="step"
        :class="{ active: i === step, done: i < step }"
        @click="goTo(i)"
      >
        {{ s.title }}
      </div>
    </div>

    <div class="picks">
      <button type="button" :disabled="step === 0" @click="goTo(step - 1)">上一步</button>
      <button type="button" :disabled="step >= stepsList.length - 1" @click="goTo(step + 1)">下一步</button>
      <button v-if="playing" type="button" class="on" @click="stopPlay">暂停自动演示</button>
      <button v-else type="button" @click="togglePlay">
        {{ step >= stepsList.length - 1 ? '从头自动演示' : '自动演示' }}
      </button>
      <button type="button" @click="resetAll">重置</button>
    </div>

    <div v-if="isCosMinus" class="readout">
      <span>α = {{ geomAlphaDeg }}° = {{ fmtPi(geomAlpha) }}</span>
      <span>β = {{ geomBetaDeg }}° = {{ fmtPi(geomBeta) }}</span>
      <span>α−β = {{ resultDeg }}° = {{ fmtPi(resultRad) }}</span>
      <span>P₁({{ fmtN(cA) }}, {{ fmtN(sA) }})</span>
      <span>P₂({{ fmtN(cB) }}, {{ fmtN(sB) }})</span>
      <span>|P₁P₂|² ≈ {{ fmtN(distOrig2) }}</span>
      <span>|AP|² ≈ {{ fmtN(distRot2) }}</span>
      <span class="ok-text">cos(α−β) ≈ {{ fmtN(cosResult) }}</span>
    </div>

    <div v-else-if="tab === 'cos-plus'" class="readout">
      <span>α = {{ cpAlpha }}° = {{ fmtPi(plusARad) }}</span>
      <span>β = {{ cpBeta }}° = {{ fmtPi(plusBRad) }}</span>
      <span>α+β = {{ plusSumDeg }}° = {{ fmtPi(plusSumRad) }}</span>
      <span>cosα ≈ {{ fmtN(plusCosA) }}，sinα ≈ {{ fmtN(plusSinA) }}</span>
      <span>cosβ ≈ {{ fmtN(plusCosB) }}，sinβ ≈ {{ fmtN(plusSinB) }}</span>
      <span>cosαcosβ − sinαsinβ ≈ {{ fmtN(plusRhs) }}</span>
      <span class="ok-text">cos(α+β) ≈ {{ fmtN(plusCosSumActual) }}</span>
    </div>

    <div v-else-if="tab === 'sumdiff'" class="readout">
      <span>α = {{ stAlpha }}°，β = {{ stBeta }}°</span>
      <span>sin(α+β) ≈ {{ fmtN(stSinSumActual) }}</span>
      <span>sin(α−β) ≈ {{ fmtN(stSinDiffActual) }}</span>
      <span>cos(α+β) ≈ {{ fmtN(stCosSumActual) }}</span>
      <span>cos(α−β) ≈ {{ fmtN(stCosDiffActual) }}</span>
      <span>tan(α+β) ≈ {{ fmtN(stTanSumActual) }}</span>
      <span>tan(α−β) ≈ {{ fmtN(stTanDiffActual) }}</span>
      <span class="ok-text">α+β = {{ stSumDeg }}°</span>
    </div>

    <div v-else-if="tab === 'double'" class="readout">
      <span>α = {{ dblAlpha }}° = {{ fmtPi(dblARad) }}</span>
      <span>2α = {{ dblDoubleDeg }}° = {{ fmtPi(dblDoubleRad) }}</span>
      <span>sin2α ≈ {{ fmtN(dblSin2Actual) }}</span>
      <span>cos2α ≈ {{ fmtN(dblCos2Actual) }}</span>
      <span>tan2α ≈ {{ fmtN(dblTan2Actual) }}</span>
      <span>2sinαcosα ≈ {{ fmtN(dblSin2Rhs) }}</span>
      <span class="ok-text">1−2sin²α ≈ {{ fmtN(dblCos2Sin) }}</span>
    </div>

    <div v-else-if="tab === 'power'" class="readout">
      <span>α = {{ powAlpha }}° = {{ fmtPi(powARad) }}</span>
      <span>2α = {{ powDoubleDeg }}°</span>
      <span>cos²α ≈ {{ fmtN(powCosSq) }} = {{ fmtN(powCosRhs) }}</span>
      <span>sin²α ≈ {{ fmtN(powSinSq) }} = {{ fmtN(powSinRhs) }}</span>
      <span>tan²α ≈ {{ fmtN(powTanSq) }} = {{ fmtN(powTanSqRhs) }}</span>
      <span>sinαcosα ≈ {{ fmtN(powSinCos) }} = ½sin2α ≈ {{ fmtN(powSinCosRhs) }}</span>
      <span class="ok-text">cos2α ≈ {{ fmtN(powCos2) }}</span>
    </div>

    <div v-else-if="tab === 'half'" class="readout">
      <span>α = {{ halfAlpha }}° = {{ fmtPi(halfARad) }}</span>
      <span>α/2 = {{ halfDeg }}°（{{ halfQuadrant }}）</span>
      <span>cosα ≈ {{ fmtN(halfCosA) }}，sinα ≈ {{ fmtN(halfSinA) }}</span>
      <span>sin(α/2) ≈ {{ fmtN(halfSinActual) }}（{{ signText(halfSinActual) }}）</span>
      <span>cos(α/2) ≈ {{ fmtN(halfCosActual) }}（{{ signText(halfCosActual) }}）</span>
      <span class="ok-text">tan(α/2) ≈ {{ fmtN(halfTanActual) }}（{{ signText(halfTanActual) }}）</span>
    </div>

    <div v-else class="readout">
      <span>a = {{ fmtVal(auxA) }}，b = {{ fmtVal(auxB) }}</span>
      <span>r = √(a²+b²) ≈ {{ fmtN(auxR) }}</span>
      <span>φ ≈ {{ fmtDeg(auxPhiDeg, 1) }}（{{ auxQ }}）</span>
      <span>x = {{ auxX }}°</span>
      <span>a sinx + b cosx ≈ {{ fmtN(auxLeft) }}</span>
      <span>r sin(x+φ) ≈ {{ fmtN(auxRight) }}</span>
      <span class="ok-text">最大值 ≈ {{ fmtN(auxR) }}</span>
    </div>

    <div class="row">
      <b>推导思路</b>
      <span>{{ ideaText }}</span>
    </div>

    <p class="note">{{ noteText }}</p>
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
  margin: 8px 0 4px;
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
.tabs button:hover {
  border-color: #60a5fa;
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
  line-height: 1.7;
  color: #e2e8f0;
}
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 12px;
  align-items: start;
}
.canvas,
.explain {
  min-width: 0;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.explain {
  display: grid;
  gap: 8px;
}
.step-head {
  font-size: 13px;
  font-weight: 700;
  color: #93c5fd;
  line-height: 1.6;
}
.step-desc {
  font-size: 12.5px;
  line-height: 1.75;
  color: #cbd5e1;
}
.formulas {
  display: grid;
  gap: 6px;
  padding: 9px 11px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.f-line {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 12.5px;
  color: #fbbf24;
  line-height: 1.65;
  word-break: break-word;
  overflow-wrap: anywhere;
}
.f-line.num {
  color: #86efac;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 205px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
  width: 100%;
  min-width: 0;
}
.presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.presets button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 11.5px;
  cursor: pointer;
}
.presets button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.presets button:hover {
  border-color: #60a5fa;
}
.board {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.board-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #93c5fd;
  line-height: 1.6;
  margin-bottom: 8px;
}
.chain {
  display: grid;
  gap: 6px;
}
.chain-node {
  display: grid;
  gap: 3px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  min-width: 0;
}
.chain-node b {
  font-size: 12.5px;
  color: #e2e8f0;
}
.chain-node span {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 12px;
  color: #fbbf24;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.chain-node.on {
  border-color: #3b82f6;
  background: #172554;
  box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.35);
}
.chain-node.on b {
  color: #bfdbfe;
}
.chain-node.on span {
  color: #fde68a;
}
.chain-arrow {
  text-align: center;
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.45;
}
.board-foot {
  margin-top: 8px;
  font-size: 11.5px;
  line-height: 1.6;
  color: #94a3b8;
}
.b-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 8px;
}
.b-card {
  display: grid;
  gap: 5px;
  min-width: 0;
  padding: 9px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.b-card.on {
  border-color: #f59e0b;
  background: #1e293b;
}
.b-sub {
  font-size: 11.5px;
  line-height: 1.5;
  color: #94a3b8;
}
.b-v {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.6;
  color: #fbbf24;
  overflow-wrap: anywhere;
}
.b-check {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 11.5px;
  line-height: 1.5;
  color: #86efac;
  overflow-wrap: anywhere;
}
.sign-board {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 7px 9px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
}
.sign-board b {
  font-size: 12px;
  color: #93c5fd;
}
.sign-chip {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 11.5px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #cbd5e1;
  white-space: nowrap;
}
.sign-chip.pos {
  border-color: #22c55e;
  color: #86efac;
}
.sign-chip.neg {
  border-color: #f87171;
  color: #fca5a5;
}
.sign-chip.zero {
  color: #cbd5e1;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 7px 10px;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.6;
  cursor: pointer;
}
.step.active {
  border-color: #f59e0b;
  color: #fde68a;
  background: #1e293b;
  font-weight: 700;
}
.step.done {
  color: #cbd5e1;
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
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.readout span {
  font-size: 11.5px;
  color: #cbd5e1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 4px 8px;
  font-family: Consolas, 'Courier New', monospace;
}
.readout span.ok-text {
  border-color: #22c55e;
  color: #86efac;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 10px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.row span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.note {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 760px) {
  .stage {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .player {
    padding: 12px;
  }
  .tabs button {
    padding: 4px 10px;
    font-size: 11.5px;
  }
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .b-grid {
    grid-template-columns: 1fr;
  }
  .presets button {
    padding: 4px 8px;
  }
}
</style>
