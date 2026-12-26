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
const frac = (n: number) => (Math.abs(n - Math.round(n)) < 1e-6 ? String(Math.round(n)) : n.toFixed(3))

type Tab = 'sampling' | 'hist' | 'summary' | 'classical' | 'independent' | 'case' | 'event' | 'frequency' | 'sampling-simple' | 'hist-freq' | 'summary-compare' | 'summary-transform' | 'case-compare' | 'event-opposite' | 'classical-tree' | 'indep-match' | 'frequency-game'
const props = defineProps<{ initialTab?: string; only?: string[] }>()

const allTabs: { key: Tab; label: string }[] = [
  { key: 'sampling' as Tab, label: '分层抽样' },
  { key: 'hist' as Tab, label: '直方图与百分位数' },
  { key: 'summary' as Tab, label: '分层方差' },
  { key: 'classical' as Tab, label: '古典概型' },
  { key: 'independent' as Tab, label: '相互独立' },
  { key: 'case' as Tab, label: '统计案例' },
  { key: 'event' as Tab, label: '随机事件' },
  { key: 'frequency' as Tab, label: '频率与概率' },
  { key: 'sampling-simple' as Tab, label: '简单随机抽样' },
  { key: 'hist-freq' as Tab, label: '直方图求频率频数' },
  { key: 'summary-compare' as Tab, label: '稳定性比较' },
  { key: 'summary-transform' as Tab, label: '数据变换' },
  { key: 'case-compare' as Tab, label: '图表与决策' },
  { key: 'event-opposite' as Tab, label: '对立与至少' },
  { key: 'classical-tree' as Tab, label: '有放回摸球' },
  { key: 'indep-match' as Tab, label: '比赛问题' },
  { key: 'frequency-game' as Tab, label: '游戏公平性' }
]
const visibleTabs = computed(() =>
  props.only?.length ? allTabs.filter((t) => props.only!.includes(t.key)) : allTabs
)
const tab = ref<Tab>((props.initialTab as Tab) ?? 'sampling')

/* ================= 例 1：分层抽样 ================= */
const sampleN = ref(60)
const samplingInfo = computed(() => {
  const total = 500 + 400 + 300
  const ratio = sampleN.value / total
  const n1 = Math.round(500 * ratio)
  const n2 = Math.round(400 * ratio)
  const n3 = Math.max(0, sampleN.value - n1 - n2)
  return { total, n1, n2, n3, ratio }
})
const samplingQuiz = makeQuiz(
  [
    { key: 'A', text: '10 人' },
    { key: 'B', text: '15 人' },
    { key: 'C', text: '20 人' },
    { key: 'D', text: '25 人' }
  ],
  'B',
  '抽样比 = 60/1200 = 1/20，高三 300×1/20 = 15 人。',
  '高三占 300/1200 = 1/4，应抽 60×1/4 = 15 人。'
)
const samplingSteps = [
  '① 总体容量 N = 500 + 400 + 300 = 1200（人），样本容量 n = 60。',
  '② 抽样比 = n/N = 60/1200 = 1/20。',
  '③ 高一年级抽取 500×1/20 = 25 人；高二 400×1/20 = 20 人；高三 300×1/20 = 15 人。',
  '④ 检验：25 + 20 + 15 = 60，各层抽取比例均为 1/20，与总体结构一致。',
  '⑤ 方法：分层随机抽样按比例分配，某层抽取数 = 样本容量 × 该层人数/总人数。'
]
const samplingStep = ref(0)
function setSamplingStep(i: number) {
  samplingStep.value = clamp(i, 0, samplingSteps.length - 1)
  sampleN.value = [60, 60, 60, 60, 100][samplingStep.value]
}

/* ================= 例 2：直方图与百分位数 ================= */
const pct = ref(75)
const histBins = [
  { label: '[0,10)', mid: 5, f: 0.1 },
  { label: '[10,20)', mid: 15, f: 0.2 },
  { label: '[20,30)', mid: 25, f: 0.4 },
  { label: '[30,40)', mid: 35, f: 0.2 },
  { label: '[40,50)', mid: 45, f: 0.1 }
]
const histInfo = computed(() => {
  const mean = histBins.reduce((s, b) => s + b.mid * b.f, 0)
  const p = pct.value / 100
  let cum = 0
  let value = 50
  for (let i = 0; i < histBins.length; i++) {
    if (cum + histBins[i].f >= p) {
      const left = i * 10
      value = left + ((p - cum) / histBins[i].f) * 10
      break
    }
    cum += histBins[i].f
  }
  return { mean: fmt(mean), median: 25, pValue: value.toFixed(1) }
})
const histQuiz = makeQuiz(
  [
    { key: 'A', text: '20' },
    { key: 'B', text: '25' },
    { key: 'C', text: '30' },
    { key: 'D', text: '27.5' }
  ],
  'B',
  '平均数 = Σ(中点×频率) = 5×0.1+15×0.2+25×0.4+35×0.2+45×0.1 = 0.5+3+10+7+4.5 = 25。',
  '用各组中点值乘对应频率再求和：5×0.1+15×0.2+25×0.4+35×0.2+45×0.1 = 25。'
)
const histSteps = [
  '① 频率分布直方图中，小矩形面积 = 频率，这里 5 组频率依次为 0.1、0.2、0.4、0.2、0.1，和为 1。',
  '② 平均数估计：各组中点值×该组频率求和，即 5×0.1 + 15×0.2 + 25×0.4 + 35×0.2 + 45×0.1 = 25。',
  '③ 中位数：前两组累计频率 0.3，前三组 0.7，中位数在 [20,30) 内，满足 0.3 + 0.4×(t/10) = 0.5，解得 t = 5，中位数为 25。',
  '④ 第 75 百分位数：前 3 组累计 0.7，前 4 组累计 0.9，位于 [30,40) 内，由 0.7 + 0.2×(t/10) = 0.75 得 t = 2.5，即 32.5。',
  '⑤ 方法：直方图读图“面积是频率”；平均数用中点值加权；百分位数先找累计频率所在组，再按比例线性插值。'
]
const histStep = ref(0)
function setHistStep(i: number) {
  histStep.value = clamp(i, 0, histSteps.length - 1)
  pct.value = [50, 50, 50, 75, 50][histStep.value]
}

/* ================= 例 3：分层合并 ================= */
const m1 = ref(80)
const m2 = ref(90)
const n1 = ref(3)
const n2 = ref(3)
const summaryInfo = computed(() => {
  const total = n1.value + n2.value
  const mean = (n1.value * m1.value + n2.value * m2.value) / total
  const variance =
    (n1.value * (1 + (m1.value - mean) ** 2) + n2.value * (1 + (m2.value - mean) ** 2)) / total
  return {
    mean: mean.toFixed(2),
    variance: variance.toFixed(2),
    total,
    partA: n1.value * (1 + (m1.value - mean) ** 2),
    partB: n2.value * (1 + (m2.value - mean) ** 2)
  }
})
const summaryQuiz = makeQuiz(
  [
    { key: 'A', text: '10' },
    { key: 'B', text: '26' },
    { key: 'C', text: '50' },
    { key: 'D', text: '5' }
  ],
  'B',
  '合并平均数 = (3×80+3×90)/6 = 85；方差 = [3(1+25)+3(1+25)]/6 = 26。',
  '组间差异带来 25 的额外方差，合并后 s² = [3×(1+25)+3×(1+25)]/6 = 26。'
)
const summarySteps = [
  '① 甲组 3 个数据平均 80、方差 1；乙组 3 个数据平均 90、方差 1。',
  '② 合并后平均数 m = (3×80 + 3×90)/6 = 85。',
  '③ 甲组对方差的贡献为 n₁[s₁² + (m₁ − m)²] = 3×[1 + (80−85)²] = 3×26 = 78。',
  '④ 乙组贡献为 3×[1 + (90−85)²] = 78，合并方差 s² = (78+78)/6 = 26。',
  '⑤ 方法：分层样本合并方差 = [n₁(s₁²+(m₁−m)²) + n₂(s₂²+(m₂−m)²)]/n，注意“组内方差 + 组间偏差”两部分。'
]
const summaryStep = ref(0)
function setSummaryStep(i: number) {
  summaryStep.value = clamp(i, 0, summarySteps.length - 1)
  m1.value = 80; m2.value = 90; n1.value = 3; n2.value = 3
}

/* ================= 例 4：古典概型 ================= */
type BallPreset = 'bothRed' | 'atLeastRed' | 'oneRedOneWhite'
const ballPreset = ref<BallPreset>('bothRed')
const balls = [
  { id: 'R1', color: '红' },
  { id: 'R2', color: '红' },
  { id: 'W1', color: '白' },
  { id: 'W2', color: '白' }
]
const ballPairs = computed(() => {
  const out: { a: string; b: string; hit: boolean }[] = []
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (i === j) continue
      const ca = balls[i].color
      const cb = balls[j].color
      const hit =
        ballPreset.value === 'bothRed'
          ? ca === '红' && cb === '红'
          : ballPreset.value === 'atLeastRed'
            ? ca === '红' || cb === '红'
            : (ca === '红' && cb === '白') || (ca === '白' && cb === '红')
      out.push({ a: balls[i].id, b: balls[j].id, hit })
    }
  }
  return out
})
const ballInfo = computed(() => {
  const hits = ballPairs.value.filter((p) => p.hit).length
  return { hits, total: 12, p: `${hits}/12 = ${(hits / 12).toFixed(3)}` }
})
const classicalQuiz = makeQuiz(
  [
    { key: 'A', text: '1/6' },
    { key: 'B', text: '1/3' },
    { key: 'C', text: '1/2' },
    { key: 'D', text: '2/3' }
  ],
  'A',
  '有序摸球共 4×3 = 12 种，两次都红有 2×1 = 2 种，概率 2/12 = 1/6。',
  '第一次摸红球概率 2/4，第二次再摸红球概率 1/3，相乘得 2/4×1/3 = 1/6（不放回）。'
)
const classicalSteps = [
  '① 袋中有 2 红 2 白，不放回依次摸 2 球。所有等可能的有序结果有 4×3 = 12 个。',
  '② 两次都摸到红球：第一次有 2 种，第二次有 1 种，共 2×1 = 2 个结果，概率为 2/12 = 1/6。',
  '③ 两次都摸到白球同样有 2×1 = 2 个结果，概率为 1/6。',
  '④ 至少摸到一个红球的对立事件是“两个都是白球”，所以概率 = 1 − 1/6 = 5/6。',
  '⑤ 方法：列举时明确是否有序、是否放回；也可用“分步乘法”算基本事件数；注意对立事件简化“至少”问题。'
]
const classicalStep = ref(0)
function setClassicalStep(i: number) {
  classicalStep.value = clamp(i, 0, classicalSteps.length - 1)
  ballPreset.value = (['bothRed', 'bothRed', 'bothRed', 'atLeastRed', 'oneRedOneWhite'] as BallPreset[])[classicalStep.value]
}

/* ================= 例 5：相互独立 ================= */
const pA = ref(2 / 3)
const pB = ref(1 / 2)
const indepInfo = computed(() => {
  const ab = pA.value * pB.value
  const only = pA.value * (1 - pB.value) + (1 - pA.value) * pB.value
  const atLeast = 1 - (1 - pA.value) * (1 - pB.value)
  return {
    ab,
    only,
    atLeast,
    neither: (1 - pA.value) * (1 - pB.value),
    pa: frac(pA.value),
    pb: frac(pB.value)
  }
})
const indepQuiz = makeQuiz(
  [
    { key: 'A', text: '1/6' },
    { key: 'B', text: '1/3' },
    { key: 'C', text: '1/2' },
    { key: 'D', text: '5/6' }
  ],
  'B',
  '两人都通过：P(AB) = P(A)P(B) = 2/3×1/2 = 1/3。',
  'A、B 相互独立，P(AB) = 2/3 × 1/2 = 1/3。'
)
const indepSteps = [
  '① 设 A 为“甲通过”，B 为“乙通过”，由题意 A、B 相互独立，P(A) = 2/3，P(B) = 1/2。',
  '② 两人都通过：P(AB) = P(A)P(B) = 2/3×1/2 = 1/3。',
  '③ 恰好一人通过：P(AB̄) + P(ĀB) = 2/3×1/2 + 1/3×1/2 = 1/2。',
  '④ 至少一人通过的对立事件是“两人都没通过”，概率 = 1 − (1/3)×(1/2) = 1 − 1/6 = 5/6。',
  '⑤ 方法：独立事件乘法公式 P(AB)=P(A)P(B)；多个独立事件同时发生概率等于各自概率之积；“至少”用对立事件。'
]
const indepStep = ref(0)
function setIndepStep(i: number) {
  indepStep.value = clamp(i, 0, indepSteps.length - 1)
  pA.value = 2 / 3
  pB.value = 1 / 2
}
/* ================= 例 6：统计分析案例 ================= */
const caseTotal = ref(2000)
const caseSampleHit = ref(120)
const caseInfo = computed(() => {
  const rate = caseSampleHit.value / 200
  return { rate: (rate * 100).toFixed(1), estimate: Math.round(caseTotal.value * rate) }
})
const caseQuiz = makeQuiz(
  [
    { key: 'A', text: '800 人' },
    { key: 'B', text: '1000 人' },
    { key: 'C', text: '1200 人' },
    { key: 'D', text: '1500 人' }
  ],
  'C',
  '样本达标率 = 120/200 = 60%，用样本估计总体：全校达标人数约为 2000×60% = 1200 人。',
  '先算样本频率 120/200 = 0.6，再乘总体容量 2000，得 1200 人。'
)
const caseSteps = [
  '① 明确问题：估计全校 2000 名学生的运动达标人数。采用样本估计总体的思想。',
  '② 抽取一个容量为 200 的样本，其中达标 120 人，样本达标频率为 120/200 = 0.6。',
  '③ 用样本频率估计总体概率（比例），全校达标人数约为 2000×0.6 = 1200 人。',
  '④ 注意：样本必须具有随机性与代表性；样本容量越大，估计通常越稳定可靠，但估计值不一定是精确值。',
  '⑤ 方法：统计分析流程“明确问题 → 抽样 → 整理数据 → 用样本估计总体 → 作出结论”；解答题要写清样本频率与总体容量的乘积。'
]
const caseStep = ref(0)
function setCaseStep(i: number) {
  caseStep.value = clamp(i, 0, caseSteps.length - 1)
  caseTotal.value = 2000
  caseSampleHit.value = 120
}

/* ================= 例 7：随机事件与概率性质 ================= */
type EventPreset = 'intersect' | 'mutex' | 'opposite'
const eventPreset = ref<EventPreset>('intersect')
const eventInfo = computed(() => {
  const A = eventPreset.value === 'mutex' ? [1, 2] : eventPreset.value === 'opposite' ? [1, 3, 5] : [2, 4, 6]
  const B = eventPreset.value === 'mutex' ? [3, 4] : eventPreset.value === 'opposite' ? [2, 4, 6] : [5, 6]
  const inter = A.filter((x) => B.includes(x))
  const union = [...new Set([...A, ...B])]
  return {
    A,
    B,
    inter,
    union,
    pab: inter.length / 6,
    punion: union.length / 6,
    mutex: inter.length === 0,
    opposite: inter.length === 0 && union.length === 6
  }
})
const eventQuiz = makeQuiz(
  [
    { key: 'A', text: '1/2' },
    { key: 'B', text: '2/3' },
    { key: 'C', text: '5/6' },
    { key: 'D', text: '3/4' }
  ],
  'B',
  'A∩B = {6}，P(A∪B) = P(A) + P(B) − P(A∩B) = 3/6 + 2/6 − 1/6 = 4/6 = 2/3。',
  'A = {2,4,6}，B = {5,6}，A∪B = {2,4,5,6} 共 4 个样本点，P(A∪B) = 4/6 = 2/3。'
)
const eventSteps = [
  '① 掷一枚骰子，样本空间 Ω = {1,2,3,4,5,6}，共 6 个等可能样本点。',
  '② 设 A = “点数为偶数” = {2,4,6}，B = “点数大于 4” = {5,6}，则 P(A) = 3/6 = 1/2，P(B) = 2/6 = 1/3。',
  '③ A∩B = {6}，说明 A、B 可以同时发生，不互斥；P(A∩B) = 1/6。',
  '④ 由加法公式 P(A∪B) = P(A) + P(B) − P(A∩B) = 1/2 + 1/3 − 1/6 = 2/3；也可直接数 A∪B = {2,4,5,6} 得 4/6 = 2/3。',
  '⑤ 方法：概率性质题先列样本空间与事件集合，互斥看交集是否为空，对立看交集为空且并集为 Ω；“至少”常转化为对立事件。'
]
const eventStep = ref(0)
function setEventStep(i: number) {
  eventStep.value = clamp(i, 0, eventSteps.length - 1)
  eventPreset.value = (['intersect', 'intersect', 'intersect', 'intersect', 'opposite'] as EventPreset[])[eventStep.value]
}

/* ================= 例 8：频率与概率 ================= */
const freqP = ref(0.7)
const freqN = ref(100)
const freqSimN = ref(0)
const freqHeads = ref(0)
const freqInfo = computed(() => {
  const simFreq = freqSimN.value > 0 ? freqHeads.value / freqSimN.value : 0
  return {
    expected: Math.round(freqP.value * freqN.value),
    simFreq: simFreq.toFixed(3),
    simCount: freqSimN.value,
    hits: freqHeads.value
  }
})
function simulateFreq(times: number) {
  let h = freqHeads.value
  for (let i = 0; i < times; i++) if (Math.random() < freqP.value) h += 1
  freqHeads.value = h
  freqSimN.value += times
}
function resetFreq() {
  freqHeads.value = 0
  freqSimN.value = 0
}
const freqQuiz = makeQuiz(
  [
    { key: 'A', text: '频率就是概率' },
    { key: 'B', text: '概率随试验次数变化' },
    { key: 'C', text: '大量重复试验时，频率稳定在概率附近' },
    { key: 'D', text: '试验次数越多，频率一定等于概率' }
  ],
  'C',
  '频率是试验得到的变化的值，概率是确定的；大量重复试验下频率稳定于概率附近，但频率不一定等于概率。',
  '频率具有随机性，概率是事件固有属性；随着试验次数增加，频率会在概率附近摆动并趋于稳定。'
)
const freqSteps = [
  '① 频率 = 频数 / 试验次数，是试验得到的值，会随试验结果变化；概率是事件本身固有的确定值。',
  '② 大量重复试验中，频率会稳定在概率附近，因此可以用频率估计概率，例如抛硬币 1000 次正面 512 次，频率 0.512，可估计概率约为 0.5。',
  '③ 用随机数模拟：命中率为 0.7 的投篮可用 1~10 的随机整数模拟，出现 1~7 表示命中、8~10 表示未命中，再统计频率估计概率。',
  '④ 游戏公平性判断：分别计算双方获胜的概率，若相等则公平，否则可调整规则；也可用频率估计双方获胜概率。',
  '⑤ 方法：区分“频率（试验值、可变）”与“概率（客观值、确定）”；估计类问题用大量重复试验的频率；注意小概率事件也可能发生。'
]
const freqStep = ref(0)
function setFreqStep(i: number) {
  freqStep.value = clamp(i, 0, freqSteps.length - 1)
  freqP.value = 0.7
  freqN.value = [100, 100, 100, 100, 100][freqStep.value]
}
/* ================= 补充例题 ================= */
const exSamplingSimple = {
  title: '例题 某总体共有 100 个个体，用简单随机抽样从中抽取容量为 10 的样本。求每个个体被抽到的概率，并说明简单随机抽样的特点。',
  quizTitle: '自测：每个个体被抽到的概率为（　）',
  options: [
    { key: 'A', text: '1/100' },
    { key: 'B', text: '1/10' },
    { key: 'C', text: '1/90' },
    { key: 'D', text: '10' }
  ],
  answer: 'B',
  wrongTip: '每个个体被抽到的概率都相等，等于样本容量除以总体容量：10/100 = 1/10。',
  rightTip: '简单随机抽样中每个个体被抽到的机会相等，概率 = 10/100 = 1/10。',
  answerText: '每个个体被抽到的概率为 1/10。',
  analysis: '简单随机抽样要求总体中每个个体被抽到的机会相等，且通常采用不放回抽取。样本容量 10，总体容量 100，所以每个个体被抽到的概率为 10/100 = 1/10。',
  steps: [
    '① 简单随机抽样：总体中每个个体被抽到的机会相等，常用抽签法或随机数法。',
    '② 抽取容量 n = 10 的样本，总体容量 N = 100，每个个体被抽到的概率为 n/N = 10/100 = 1/10。',
    '③ 抽样过程中每个个体被抽到的概率相同，与抽取顺序无关；简单随机抽样是不放回抽样。',
    '④ 当总体容量较大时，可用随机数表法或随机数生成器产生编号进行抽取。',
    '⑤ 方法：简单随机抽样概率问题用“样本容量/总体容量”；注意与有放回抽样的区别。'
  ],
  method: '简单随机抽样两个关键词：机会相等、不放回；每个个体被抽到的概率为 n/N。'
}
const exHistFreq = {
  title: '例题 某频率分布直方图中，组距为 10，某一小组对应矩形的高为 0.025。若样本容量为 200，求该小组的频率与频数。',
  quizTitle: '自测：该小组的频数为（　）',
  options: [
    { key: 'A', text: '25' },
    { key: 'B', text: '40' },
    { key: 'C', text: '50' },
    { key: 'D', text: '100' }
  ],
  answer: 'C',
  wrongTip: '小矩形面积 = 频率 = 组距×高 = 10×0.025 = 0.25；频数 = 频率×样本容量 = 0.25×200 = 50。',
  rightTip: '频率 = 0.025×10 = 0.25，频数 = 0.25×200 = 50。',
  answerText: '频率为 0.25，频数为 50。',
  analysis: '直方图中纵轴是频率/组距，小矩形面积表示频率，所以该组频率为 0.025×10 = 0.25。样本容量为 200，频数 = 频率×样本容量 = 0.25×200 = 50。',
  steps: [
    '① 频率分布直方图纵轴为频率/组距，每组小矩形面积 = 组距×(频率/组距) = 频率。',
    '② 该组频率 = 10×0.025 = 0.25。',
    '③ 频数 = 频率×样本容量 = 0.25×200 = 50。',
    '④ 检验：所有小矩形面积之和应为 1，该组面积占 25%。',
    '⑤ 方法：直方图读图牢记“高×组距=频率”“频率×容量=频数”；注意纵轴不是频率本身。'
  ],
  method: '直方图两类计算：频率 = 组距×高；频数 = 频率×样本容量。审题先看纵轴标签和组距。'
}
const transformK = ref(3)
const transformC = ref(1)
const exSummaryCompare = {
  title: '例题 甲、乙两名射击运动员各射击 5 次，成绩如下（单位：环）：甲 8, 9, 10, 9, 9；乙 10, 10, 8, 8, 9。比较两人的平均成绩与稳定性。',
  quizTitle: '自测：下列说法正确的是（　）',
  options: [
    { key: 'A', text: '甲的平均成绩更高' },
    { key: 'B', text: '乙的成绩更稳定' },
    { key: 'C', text: '甲的成绩更稳定' },
    { key: 'D', text: '两人方差相等' }
  ],
  answer: 'C',
  wrongTip: '两人平均数都是 9；甲的方差 = (1+0+1+0+0)/5 = 0.4，乙的方差 = (1+1+1+1+0)/5 = 0.8，方差越小越稳定，甲更稳定。',
  rightTip: '平均数均为 9，甲方差 0.4 小于乙方差 0.8，所以甲更稳定。',
  answerText: 'C。',
  analysis: '甲的平均数为 (8+9+10+9+9)/5 = 9，方差 s甲² = [(−1)²+0²+1²+0²+0²]/5 = 0.4；乙的平均数为 (10+10+8+8+9)/5 = 9，方差 s乙² = [1²+1²+(−1)²+(−1)²+0²]/5 = 0.8。平均数相同，甲方差较小，所以甲的成绩更稳定。',
  steps: [
    '① 分别求平均数：甲、乙平均数都为 9，平均水平相同。',
    '② 甲方差 = [(8−9)²+(9−9)²+(10−9)²+(9−9)²+(9−9)²]/5 = 0.4。',
    '③ 乙方差 = [(10−9)²+(10−9)²+(8−9)²+(8−9)²+(9−9)²]/5 = 0.8。',
    '④ 甲方差 0.4 < 乙方差 0.8，方差越小波动越小，所以甲更稳定。',
    '⑤ 方法：比较稳定性先看平均数是否相同，再比较方差（或标准差）；方差越小越稳定。'
  ],
  method: '稳定性比较：平均数相同看方差，方差小者稳定；平均数不同时需结合标准差与平均水平综合判断。'
}
const exSummaryTransform = {
  title: '例题 已知一组数据 x₁, x₂, …, xₙ 的平均数为 2，方差为 3。（1）若每个数据变为 3xᵢ + 1，求新数据的平均数与方差。',
  quizTitle: '自测：新数据的方差为（　）',
  options: [
    { key: 'A', text: '9' },
    { key: 'B', text: '18' },
    { key: 'C', text: '27' },
    { key: 'D', text: '54' }
  ],
  answer: 'C',
  wrongTip: '每个数据乘 3 方差变为原来的 3² = 9 倍，加 1 不改变方差，所以新方差 = 3×9 = 27。',
  rightTip: '方差只受乘法影响：s新² = k²s² = 3²×3 = 27；加常数不改变方差。',
  answerText: '新数据平均数为 7，方差为 27。',
  analysis: '若每个数据变为 kxᵢ + c，则平均数变为 k×2 + c，方差变为 k² 倍。本题 k=3，c=1，所以新平均数 = 3×2+1 = 7，新方差 = 3²×3 = 27。',
  steps: [
    '① 数据变换规律：每个数据加同一个常数 c，平均数加 c，方差不变。',
    '② 每个数据乘同一个正数 k，平均数乘 k，方差变为 k² 倍。',
    '③ 本题先乘 3：平均数变为 2×3 = 6，方差变为 3×9 = 27。',
    '④ 再加 1：平均数变为 6+1 = 7，方差仍为 27。',
    '⑤ 方法：牢记“平移不影响方差，伸缩使标准差乘 |k|、方差乘 k²”；注意变换顺序不影响方差结果。'
  ],
  method: '数据变换：y = kx + c ⇒ ȳ = kx̄ + c，s_y² = k²s_x²，s_y = |k|s_x。'
}
const exCaseCompare = {
  title: '例题 某公司 A、B 两个部门员工的月工资（元）满足：A 部门平均工资 6000，方差 1000；B 部门平均工资 6500，方差 2500。哪个部门平均工资更高？哪个部门工资更稳定？',
  quizTitle: '自测：工资更稳定的部门是（　）',
  options: [
    { key: 'A', text: 'A 部门' },
    { key: 'B', text: 'B 部门' },
    { key: 'C', text: '一样稳定' },
    { key: 'D', text: '无法判断' }
  ],
  answer: 'A',
  wrongTip: '方差表示波动程度，A 部门方差 1000 小于 B 部门 2500，所以 A 部门工资更稳定；B 部门平均工资更高。',
  rightTip: '平均数反映平均水平，方差反映稳定性；A 方差更小，所以 A 部门更稳定。',
  answerText: 'B 部门平均工资更高，A 部门工资更稳定。',
  analysis: 'B 部门平均工资 6500 > 6000，所以 B 部门平均水平更高；A 部门方差 1000 < 2500，方差越小数据越集中，所以 A 部门工资更稳定。',
  steps: [
    '① 比较平均水平看平均数：B 部门 6500 大于 A 部门 6000，所以 B 部门平均工资更高。',
    '② 比较稳定性看方差：A 部门方差 1000 小于 B 部门 2500。',
    '③ 方差越小，说明工资数据越集中、波动越小，所以 A 部门工资更稳定。',
    '④ 注意“平均水平”和“稳定性”是两个不同角度，不能只看平均数大就说更好。',
    '⑤ 方法：统计分析结论要分别回答“平均”“稳定”等方面，并结合实际背景解释。'
  ],
  method: '用样本/数据做决策：平均数看“高低”，方差（标准差）看“稳不稳”；结论要对应问题并说明依据。'
}
const exEventOpposite = {
  title: '例题 将一枚质地均匀的硬币连续抛掷两次。求“至少有一次正面朝上”的概率。',
  quizTitle: '自测：至少有一次正面朝上的概率为（　）',
  options: [
    { key: 'A', text: '1/4' },
    { key: 'B', text: '1/2' },
    { key: 'C', text: '3/4' },
    { key: 'D', text: '1' }
  ],
  answer: 'C',
  wrongTip: '至少一次正面的对立事件是“两次都是反面”，概率 1/4，所以所求概率 = 1 − 1/4 = 3/4。',
  rightTip: '样本空间 4 个等可能结果，只有“反反”不满足；对立事件概率 1/4，所以所求 3/4。',
  answerText: '3/4。',
  analysis: '抛掷两次硬币的样本空间为 {(正,正),(正,反),(反,正),(反,反)}，共 4 个等可能结果。“至少一次正面”包含前 3 个结果，概率为 3/4；也可用对立事件：两次都是反面概率 1/4，所以 P = 1 − 1/4 = 3/4。',
  steps: [
    '① 列出样本空间：4 个等可能结果（正正、正反、反正、反反）。',
    '② “至少一次正面”的对立事件是“两次都是反面”，只有 1 个结果。',
    '③ P(两次都是反面) = 1/4，所以 P(至少一次正面) = 1 − 1/4 = 3/4。',
    '④ 也可直接数“至少一次正面”包含 3 个结果，概率 3/4。',
    '⑤ 方法：遇到“至少”“至多”先找对立事件，常能把计算简化；古典概型要确保样本点等可能。'
  ],
  method: '“至少一个”的对立事件是“一个都没有”，“至多一个”的对立事件是“至少两个”；用 1 − P(对立) 往往最快。'
}
const exClassicalTree = {
  title: '例题 袋中有 2 个红球、1 个白球，有放回地依次摸出 2 个球。求两次都摸到红球的概率。',
  quizTitle: '自测：两次都摸到红球的概率为（　）',
  options: [
    { key: 'A', text: '1/3' },
    { key: 'B', text: '4/9' },
    { key: 'C', text: '2/3' },
    { key: 'D', text: '1/9' }
  ],
  answer: 'B',
  wrongTip: '有放回：每次摸到红球的概率都是 2/3，且两次相互独立，所以两次都红概率 = 2/3×2/3 = 4/9。',
  rightTip: '有放回摸球每次概率不变，两次都红 = (2/3)×(2/3) = 4/9。',
  answerText: '4/9。',
  analysis: '有放回摸球，每次摸到红球的概率都是 2/3，两次摸球相互独立，所以两次都摸到红球的概率为 (2/3)×(2/3) = 4/9。也可列出 3×3 = 9 个等可能有序结果，其中两次都红有 2×2 = 4 个。',
  steps: [
    '① 有放回抽样：每次摸球后放回，下一次摸球时袋中仍为 2 红 1 白。',
    '② 每次摸到红球的概率均为 2/3，两次摸球相互独立。',
    '③ 所以 P(两次都红) = 2/3 × 2/3 = 4/9。',
    '④ 列举验证：把球编号，有序结果 3×3 = 9 个，两次都红有 2×2 = 4 个，概率 4/9。',
    '⑤ 对比：若不放回，两次都红概率 = 2/3×1/2 = 1/3，注意区分“有放回”与“不放回”。'
  ],
  method: '摸球模型先判断“有放回/不放回”“有序/无序”：有放回每次概率不变，不放回分母逐次减少。'
}
const exIndepMatch = {
  title: '例题 甲、乙两人进行三局两胜制比赛，每局甲获胜的概率为 0.6，各局结果相互独立（无平局）。求甲最终获胜的概率。',
  quizTitle: '自测：甲最终获胜的概率为（　）',
  options: [
    { key: 'A', text: '0.36' },
    { key: 'B', text: '0.48' },
    { key: 'C', text: '0.648' },
    { key: 'D', text: '0.72' }
  ],
  answer: 'C',
  wrongTip: '甲 2:0 胜概率 0.6²=0.36；甲 2:1 胜概率 2×0.6²×0.4=0.288；合计 0.648。',
  rightTip: '分两类：2:0 胜 0.36，2:1 胜 0.288，和为 0.648。',
  answerText: '0.648。',
  analysis: '甲获胜分两类：① 2:0 胜：前两局都胜，概率 0.6² = 0.36；② 2:1 胜：前两局一胜一负、第三局胜，概率 C₂¹×0.6×0.4×0.6 = 2×0.6²×0.4 = 0.288。所以甲获胜概率为 0.36 + 0.288 = 0.648。',
  steps: [
    '① 三局两胜制，甲获胜可能是 2:0 或 2:1。',
    '② 2:0 胜：前两局甲都胜，概率 0.6×0.6 = 0.36。',
    '③ 2:1 胜：前两局一胜一负（2 种顺序），第三局甲胜，概率 2×0.6×0.4×0.6 = 0.288。',
    '④ 两类互斥，相加得 0.36 + 0.288 = 0.648。',
    '⑤ 方法：比赛问题按“几局结束”分类，利用独立事件乘法与互斥事件加法；注意前两局顺序的 2 种情况。'
  ],
  method: '独立重复/比赛问题：先分类（几比几胜），每类拆成若干局结果相乘，再相加；互斥分类不重不漏。'
}
const exFrequencyGame = {
  title: '例题 小明和小华做游戏：掷一枚质地均匀的骰子，若点数大于 3 则小明赢，否则小华赢。这个游戏公平吗？',
  quizTitle: '自测：该游戏（　）',
  options: [
    { key: 'A', text: '公平' },
    { key: 'B', text: '不公平，小明占优' },
    { key: 'C', text: '不公平，小华占优' },
    { key: 'D', text: '无法判断' }
  ],
  answer: 'A',
  wrongTip: '骰子点数 4、5、6 共 3 个，1、2、3 共 3 个，双方获胜概率都是 3/6 = 1/2，所以公平。',
  rightTip: '双方获胜的结果数相等（各 3 个），概率均为 1/2，游戏公平。',
  answerText: '游戏公平。',
  analysis: '掷骰子 6 个等可能结果中，点数大于 3 的有 4、5、6 共 3 个，所以 P(小明赢) = 3/6 = 1/2；点数不大于 3 的有 1、2、3 共 3 个，P(小华赢) = 3/6 = 1/2。双方获胜概率相等，所以游戏公平。',
  steps: [
    '① 掷一枚均匀骰子，样本空间 {1,2,3,4,5,6}，6 个结果等可能。',
    '② 小明赢对应 {4,5,6}，共 3 个结果，P(小明赢) = 3/6 = 1/2。',
    '③ 小华赢对应 {1,2,3}，共 3 个结果，P(小华赢) = 3/6 = 1/2。',
    '④ 双方获胜概率相等，所以游戏公平；也可用大量重复试验的频率近似相等来判断。',
    '⑤ 方法：判断公平性核心是比较双方获胜概率是否相等；若不相等，可通过调整规则使概率相等。'
  ],
  method: '游戏公平 ⇔ 双方获胜概率相等；改写规则时先算清楚每种结果的概率，再用频率估计检验。'
}
</script>

<template>
  <div class="m2-anim stats-prob-coach">
    <div class="m2-head">
      <span class="m2-title">统计与概率 · 例题精讲</span>
      <span class="m2-sub">分层抽样、直方图与百分位数、分层方差、古典概型、独立事件、统计案例、随机事件、频率与概率</span>
    </div>
<div class="m2-tabs">
      <button v-for="t in visibleTabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">{{ t.label }}</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'sampling'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 1 某中学共有学生 1200 人，其中高一 500 人、高二 400 人、高三 300 人。用分层随机抽样抽取容量为 60 的样本，求各年级应抽取的人数。</div>
        <div class="m2-quiz-title">自测：高三年级应抽取（　）</div>
        <div class="m2-picks opts"><button v-for="o in samplingQuiz.options" :key="o.key" :class="{ on: samplingQuiz.sel === o.key }" @click="pickQuiz(samplingQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!samplingQuiz.sel" @click="samplingQuiz.checked = true">提交答案</button></div>
        <div v-if="samplingQuiz.checked" class="m2-row" :class="samplingQuiz.sel === samplingQuiz.answer ? 'ok' : 'bad'"><b>{{ samplingQuiz.sel === samplingQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + samplingQuiz.answer }}</b><span>{{ samplingQuiz.sel === samplingQuiz.answer ? samplingQuiz.rightTip : samplingQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">该层抽取数 = 样本容量 × 该层人数 / 总人数</div>
      <svg class="m2-svg" viewBox="0 0 640 280" role="img" aria-label="分层抽样演示">
        <g v-for="(item, i) in [
          { name: '高一', total: 500, n: samplingInfo.n1, color: '#60a5fa' },
          { name: '高二', total: 400, n: samplingInfo.n2, color: '#4ade80' },
          { name: '高三', total: 300, n: samplingInfo.n3, color: '#fbbf24' }
        ]" :key="item.name">
          <text x="40" :y="70 + i * 66" font-size="13" fill="#cbd5e1">{{ item.name }}（{{ item.total }} 人）</text>
          <rect x="190" :y="52 + i * 66" width="300" height="24" rx="6" fill="#0f172a" stroke="#334155" />
          <rect x="190" :y="52 + i * 66" :width="(item.total / 500) * 300" height="24" rx="6" :fill="item.color" opacity="0.8" />
          <rect x="190" :y="82 + i * 66" :width="Math.max(2, (item.n / sampleN) * 300)" height="12" rx="4" fill="#22c55e" />
          <text x="510" :y="72 + i * 66" font-size="12" fill="#86efac">抽 {{ item.n }} 人</text>
        </g>
        <text x="190" y="264" font-size="11" fill="#94a3b8">蓝色条：各层人数，绿色条：各层抽取人数（按同一比例）</text>
      </svg>
      <div class="m2-sliders"><label><span>样本容量 n = {{ sampleN }}</span><input v-model.number="sampleN" type="range" min="30" max="180" step="10" /></label></div>
      <div class="m2-readout"><span>抽样比 = {{ (samplingInfo.ratio * 100).toFixed(1) }}%</span><span>高一 {{ samplingInfo.n1 }} 人</span><span>高二 {{ samplingInfo.n2 }} 人</span><span class="ok-text">高三 {{ samplingInfo.n3 }} 人</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>高一 25 人，高二 20 人，高三 15 人。</span></div>
      <div class="m2-row"><b>解析</b><span>抽样比 = 60/1200 = 1/20。高一：500×1/20 = 25 人；高二：400×1/20 = 20 人；高三：300×1/20 = 15 人。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in samplingSteps" :key="i" class="m2-step" :class="{ active: i === samplingStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="samplingStep === 0" @click="setSamplingStep(samplingStep - 1)">上一步</button><button :disabled="samplingStep >= samplingSteps.length - 1" @click="setSamplingStep(samplingStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>分层抽样按比例分配样本量；若某层需抽取整数，按“比例×该层人数”计算并检验样本容量总和。</span></div>
    </template>

    <!-- 例 2 -->
    <template v-else-if="tab === 'hist'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 2 某样本的频率分布直方图分为 [0,10)、[10,20)、[20,30)、[30,40)、[40,50) 五组，频率依次为 0.1、0.2、0.4、0.2、0.1。估计样本的平均数与第 75 百分位数。</div>
        <div class="m2-quiz-title">自测：平均数约为（　）</div>
        <div class="m2-picks opts"><button v-for="o in histQuiz.options" :key="o.key" :class="{ on: histQuiz.sel === o.key }" @click="pickQuiz(histQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!histQuiz.sel" @click="histQuiz.checked = true">提交答案</button></div>
        <div v-if="histQuiz.checked" class="m2-row" :class="histQuiz.sel === histQuiz.answer ? 'ok' : 'bad'"><b>{{ histQuiz.sel === histQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + histQuiz.answer }}</b><span>{{ histQuiz.sel === histQuiz.answer ? histQuiz.rightTip : histQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">平均数 ≈ Σ（组中值 × 频率）；百分位数：累计频率达到 p 的位置</div>
      <svg class="m2-svg" viewBox="0 0 640 280" role="img" aria-label="频率分布直方图">
        <line class="m2-axis" x1="60" y1="230" x2="590" y2="230" />
        <line class="m2-axis" x1="60" y1="230" x2="60" y2="30" />
        <g v-for="(b, i) in histBins" :key="b.label">
          <rect :x="80 + i * 100" :y="230 - b.f * 360" width="70" :height="b.f * 360" rx="4" fill="#60a5fa" opacity="0.8" />
          <text :x="115 + i * 100" :y="222 - b.f * 360" text-anchor="middle" font-size="11" fill="#cbd5e1">{{ b.f }}</text>
          <text :x="115 + i * 100" y="250" text-anchor="middle" font-size="10.5" fill="#94a3b8">{{ b.label }}</text>
        </g>
        <line :x1="60 + (Number(histInfo.pValue) / 50) * 540" :y1="30" :x2="60 + (Number(histInfo.pValue) / 50) * 540" :y2="230" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 4" />
        <text :x="60 + (Number(histInfo.pValue) / 50) * 540 + 6" y="42" font-size="11" fill="#fbbf24">第 {{ pct }} 百分位数 ≈ {{ histInfo.pValue }}</text>
      </svg>
      <div class="m2-sliders"><label><span>百分位 p = {{ pct }}%</span><input v-model.number="pct" type="range" min="10" max="95" step="5" /></label></div>
      <div class="m2-readout"><span>平均数 ≈ {{ histInfo.mean }}</span><span>中位数 = {{ histInfo.median }}</span><span class="ok-text">第 {{ pct }} 百分位数 ≈ {{ histInfo.pValue }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>平均数约 25，第 75 百分位数为 32.5。</span></div>
      <div class="m2-row"><b>解析</b><span>平均数 ≈ 5×0.1 + 15×0.2 + 25×0.4 + 35×0.2 + 45×0.1 = 25。前 3 组累计频率 0.7，前 4 组累计 0.9，第 75 百分位数在 [30,40) 内：30 + (0.75−0.7)/0.2×10 = 32.5。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in histSteps" :key="i" class="m2-step" :class="{ active: i === histStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="histStep === 0" @click="setHistStep(histStep - 1)">上一步</button><button :disabled="histStep >= histSteps.length - 1" @click="setHistStep(histStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>直方图三类计算：频率 = 面积；平均数 = Σ组中值×频率；百分位数 = 先累计频率定位到组，再组内线性插值。</span></div>
    </template>

    <!-- 例 3 -->
    <template v-else-if="tab === 'summary'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 3 甲组有 3 个数据，平均数 80、方差 1；乙组有 3 个数据，平均数 90、方差 1。将两组数据合并，求合并后的平均数与方差。</div>
        <div class="m2-quiz-title">自测：合并后的方差为（　）</div>
        <div class="m2-picks opts"><button v-for="o in summaryQuiz.options" :key="o.key" :class="{ on: summaryQuiz.sel === o.key }" @click="pickQuiz(summaryQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!summaryQuiz.sel" @click="summaryQuiz.checked = true">提交答案</button></div>
        <div v-if="summaryQuiz.checked" class="m2-row" :class="summaryQuiz.sel === summaryQuiz.answer ? 'ok' : 'bad'"><b>{{ summaryQuiz.sel === summaryQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + summaryQuiz.answer }}</b><span>{{ summaryQuiz.sel === summaryQuiz.answer ? summaryQuiz.rightTip : summaryQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">m = (n₁m₁+n₂m₂)/(n₁+n₂)；s² = [n₁(s₁²+(m₁−m)²) + n₂(s₂²+(m₂−m)²)]/(n₁+n₂)</div>
      <svg class="m2-svg" viewBox="0 0 640 240" role="img" aria-label="分层合并方差演示">
        <text x="40" y="50" font-size="12" fill="#93c5fd">甲组：n₁ = {{ n1 }}，平均数 {{ m1 }}，方差 1</text>
        <text x="40" y="88" font-size="12" fill="#f9a8d4">乙组：n₂ = {{ n2 }}，平均数 {{ m2 }}，方差 1</text>
        <text x="40" y="130" font-size="13" fill="#86efac">合并：平均数 = {{ summaryInfo.mean }}，方差 = {{ summaryInfo.variance }}</text>
        <text x="40" y="166" font-size="11" fill="#94a3b8">甲组贡献 = n₁[s₁²+(m₁−m)²] = {{ summaryInfo.partA.toFixed(2) }}</text>
        <text x="40" y="190" font-size="11" fill="#94a3b8">乙组贡献 = n₂[s₂²+(m₂−m)²] = {{ summaryInfo.partB.toFixed(2) }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>甲组平均数 m₁ = {{ m1 }}</span><input v-model.number="m1" type="range" min="70" max="95" step="1" /></label>
        <label><span>乙组平均数 m₂ = {{ m2 }}</span><input v-model.number="m2" type="range" min="70" max="100" step="1" /></label>
        <label><span>甲组人数 n₁ = {{ n1 }}</span><input v-model.number="n1" type="range" min="1" max="8" step="1" /></label>
        <label><span>乙组人数 n₂ = {{ n2 }}</span><input v-model.number="n2" type="range" min="1" max="8" step="1" /></label>
      </div>
      <div class="m2-readout"><span>n = {{ summaryInfo.total }}</span><span>平均数 = {{ summaryInfo.mean }}</span><span class="ok-text">方差 = {{ summaryInfo.variance }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>平均数为 85，方差为 26。</span></div>
      <div class="m2-row"><b>解析</b><span>合并平均数 m = (3×80 + 3×90)/6 = 85。甲组贡献 3×[1+(80−85)²] = 78，乙组贡献 3×[1+(90−85)²] = 78，所以 s² = (78+78)/6 = 26。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in summarySteps" :key="i" class="m2-step" :class="{ active: i === summaryStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="summaryStep === 0" @click="setSummaryStep(summaryStep - 1)">上一步</button><button :disabled="summaryStep >= summarySteps.length - 1" @click="setSummaryStep(summaryStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>合并方差包含两部分：组内方差加权平均 + 各组平均数与总平均数的偏差平方加权；只把两个方差相加是常见错误。</span></div>
    </template>

    <!-- 例 4 -->
    <template v-else-if="tab === 'classical'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 4 袋中有 2 个红球、2 个白球，不放回地依次摸出 2 个球。（1）求两次都摸到红球的概率；（2）求至少摸到一个红球的概率。</div>
        <div class="m2-quiz-title">自测：两次都摸到红球的概率为（　）</div>
        <div class="m2-picks opts"><button v-for="o in classicalQuiz.options" :key="o.key" :class="{ on: classicalQuiz.sel === o.key }" @click="pickQuiz(classicalQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!classicalQuiz.sel" @click="classicalQuiz.checked = true">提交答案</button></div>
        <div v-if="classicalQuiz.checked" class="m2-row" :class="classicalQuiz.sel === classicalQuiz.answer ? 'ok' : 'bad'"><b>{{ classicalQuiz.sel === classicalQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + classicalQuiz.answer }}</b><span>{{ classicalQuiz.sel === classicalQuiz.answer ? classicalQuiz.rightTip : classicalQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">P(A) = A 包含的基本事件数 / 基本事件总数</div>
      <div class="m2-picks">
        <button :class="{ on: ballPreset === 'bothRed' }" @click="ballPreset = 'bothRed'">两次都红</button>
        <button :class="{ on: ballPreset === 'atLeastRed' }" @click="ballPreset = 'atLeastRed'">至少一红</button>
        <button :class="{ on: ballPreset === 'oneRedOneWhite' }" @click="ballPreset = 'oneRedOneWhite'">一红一白</button>
      </div>
      <div class="pair-grid">
        <div v-for="p in ballPairs" :key="p.a + p.b" class="pair-cell" :class="{ hit: p.hit }">{{ p.a }}{{ p.b }}</div>
      </div>
      <div class="m2-readout"><span>基本事件总数 = 12</span><span>满足条件 = {{ ballInfo.hits }}</span><span class="ok-text">P = {{ ballInfo.p }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>（1）1/6；（2）5/6。</span></div>
      <div class="m2-row"><b>解析</b><span>把 4 个球编号，依次摸 2 球共 4×3 = 12 个等可能结果。（1）两次都红有 2×1 = 2 个，概率 2/12 = 1/6。（2）两次都白也有 2 个结果，概率 1/6，所以至少一红的概率为 1 − 1/6 = 5/6。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in classicalSteps" :key="i" class="m2-step" :class="{ active: i === classicalStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="classicalStep === 0" @click="setClassicalStep(classicalStep - 1)">上一步</button><button :disabled="classicalStep >= classicalSteps.length - 1" @click="setClassicalStep(classicalStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>古典概型列举要“不重不漏”：分清有序/无序、放回/不放回；“至少”问题优先考虑对立事件。</span></div>
    </template>

    <!-- 例 5 -->
    <template v-else-if="tab === 'independent'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 5 甲、乙两人独立参加答题，甲通过的概率为 2/3，乙通过的概率为 1/2。（1）求两人都通过的概率；（2）求至少一人通过的概率。</div>
        <div class="m2-quiz-title">自测：两人都通过的概率为（　）</div>
        <div class="m2-picks opts"><button v-for="o in indepQuiz.options" :key="o.key" :class="{ on: indepQuiz.sel === o.key }" @click="pickQuiz(indepQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!indepQuiz.sel" @click="indepQuiz.checked = true">提交答案</button></div>
        <div v-if="indepQuiz.checked" class="m2-row" :class="indepQuiz.sel === indepQuiz.answer ? 'ok' : 'bad'"><b>{{ indepQuiz.sel === indepQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + indepQuiz.answer }}</b><span>{{ indepQuiz.sel === indepQuiz.answer ? indepQuiz.rightTip : indepQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">P(AB) = P(A)P(B)（A、B 独立）；P(至少一个) = 1 − P(都不)</div>
      <svg class="m2-svg" viewBox="0 0 640 240" role="img" aria-label="独立事件概率演示">
        <g v-for="(item, i) in [
          { label: '两人都通过 P(AB)', val: indepInfo.ab, color: '#4ade80' },
          { label: '恰好一人通过', val: indepInfo.only, color: '#fbbf24' },
          { label: '至少一人通过', val: indepInfo.atLeast, color: '#60a5fa' },
          { label: '两人都未通过', val: indepInfo.neither, color: '#f472b6' }
        ]" :key="item.label">
          <text x="40" :y="58 + i * 48" font-size="12" fill="#cbd5e1">{{ item.label }}</text>
          <rect x="240" :y="42 + i * 48" width="280" height="22" rx="6" fill="#0f172a" stroke="#334155" />
          <rect x="240" :y="42 + i * 48" :width="Math.max(2, item.val * 280)" height="22" rx="6" :fill="item.color" />
          <text :x="530" :y="58 + i * 48" font-size="12" fill="#e2e8f0">{{ item.val.toFixed(3) }}</text>
        </g>
      </svg>
      <div class="m2-sliders">
        <label><span>甲通过率 P(A) = {{ indepInfo.pa }}</span><input v-model.number="pA" type="range" min="0.1" max="0.9" step="0.05" /></label>
        <label><span>乙通过率 P(B) = {{ indepInfo.pb }}</span><input v-model.number="pB" type="range" min="0.1" max="0.9" step="0.05" /></label>
      </div>
      <div class="m2-readout"><span>P(AB) = {{ indepInfo.ab.toFixed(3) }}</span><span>恰一 = {{ indepInfo.only.toFixed(3) }}</span><span class="ok-text">至少一 = {{ indepInfo.atLeast.toFixed(3) }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>（1）1/3；（2）5/6。</span></div>
      <div class="m2-row"><b>解析</b><span>P(AB) = P(A)P(B) = 2/3×1/2 = 1/3。两人都没通过的概率为 (1−2/3)(1−1/2) = 1/3×1/2 = 1/6，所以至少一人通过的概率为 1 − 1/6 = 5/6。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in indepSteps" :key="i" class="m2-step" :class="{ active: i === indepStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="indepStep === 0" @click="setIndepStep(indepStep - 1)">上一步</button><button :disabled="indepStep >= indepSteps.length - 1" @click="setIndepStep(indepStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>独立事件“同时发生”用乘法；互斥事件“至少一个”用加法；“至少有一个”通用对立事件 1 − P(一个都没有)。</span></div>
    </template>
    <!-- 例 6 -->
    <template v-else-if="tab === 'case'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 6 某校共有学生 2000 人，随机抽取 200 人调查每周运动是否达标，其中 120 人达标。估计该校运动达标的学生人数。</div>
        <div class="m2-quiz-title">自测：估计全校达标人数约为（　）</div>
        <div class="m2-picks opts"><button v-for="o in caseQuiz.options" :key="o.key" :class="{ on: caseQuiz.sel === o.key }" @click="pickQuiz(caseQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!caseQuiz.sel" @click="caseQuiz.checked = true">提交答案</button></div>
        <div v-if="caseQuiz.checked" class="m2-row" :class="caseQuiz.sel === caseQuiz.answer ? 'ok' : 'bad'"><b>{{ caseQuiz.sel === caseQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + caseQuiz.answer }}</b><span>{{ caseQuiz.sel === caseQuiz.answer ? caseQuiz.rightTip : caseQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">估计总体中具有某特征的人数 = 总体容量 × 样本频率</div>
      <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="用样本估计总体演示">
        <text x="40" y="56" font-size="12" fill="#93c5fd">样本（200 人）</text>
        <rect x="40" y="70" width="520" height="30" rx="8" fill="#0f172a" stroke="#334155" />
        <rect x="40" y="70" :width="(caseSampleHit / 200) * 520" height="30" rx="8" fill="#4ade80" opacity="0.85" />
        <text x="572" y="90" font-size="12" fill="#86efac">{{ caseInfo.rate }}%</text>
        <text x="40" y="146" font-size="12" fill="#93c5fd">总体（{{ caseTotal }} 人）估计</text>
        <rect x="40" y="160" width="520" height="30" rx="8" fill="#0f172a" stroke="#334155" />
        <rect x="40" y="160" :width="caseInfo.estimate / caseTotal * 520" height="30" rx="8" fill="#fbbf24" opacity="0.85" />
        <text x="572" y="180" font-size="12" fill="#fde68a">≈ {{ caseInfo.estimate }} 人</text>
        <text x="40" y="224" font-size="11" fill="#94a3b8">样本达标率 120/200 = 0.6，估计总体达标人数 2000 × 0.6 = 1200</text>
      </svg>
      <div class="m2-sliders">
        <label><span>全校人数 = {{ caseTotal }}</span><input v-model.number="caseTotal" type="range" min="1000" max="3000" step="100" /></label>
        <label><span>样本中达标人数（样本容量 200）= {{ caseSampleHit }}</span><input v-model.number="caseSampleHit" type="range" min="60" max="180" step="10" /></label>
      </div>
      <div class="m2-readout"><span>样本达标率 = {{ caseInfo.rate }}%</span><span>总体容量 = {{ caseTotal }}</span><span class="ok-text">估计达标 ≈ {{ caseInfo.estimate }} 人</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>约 1200 人。</span></div>
      <div class="m2-row"><b>解析</b><span>样本达标频率 = 120/200 = 0.6。用样本频率估计总体比例，全校达标人数约为 2000×0.6 = 1200 人。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in caseSteps" :key="i" class="m2-step" :class="{ active: i === caseStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="caseStep === 0" @click="setCaseStep(caseStep - 1)">上一步</button><button :disabled="caseStep >= caseSteps.length - 1" @click="setCaseStep(caseStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>用样本估计总体：先求样本频率（比例或平均数），再乘总体容量；答题时交代样本具有代表性，并说明“约为”而非确定值。</span></div>
    </template>

    <!-- 例 7 -->
    <template v-else-if="tab === 'event'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 7 掷一枚质地均匀的骰子，设 A = “点数为偶数”，B = “点数大于 4”。求 P(A∪B)。</div>
        <div class="m2-quiz-title">自测：P(A∪B) =（　）</div>
        <div class="m2-picks opts"><button v-for="o in eventQuiz.options" :key="o.key" :class="{ on: eventQuiz.sel === o.key }" @click="pickQuiz(eventQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!eventQuiz.sel" @click="eventQuiz.checked = true">提交答案</button></div>
        <div v-if="eventQuiz.checked" class="m2-row" :class="eventQuiz.sel === eventQuiz.answer ? 'ok' : 'bad'"><b>{{ eventQuiz.sel === eventQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + eventQuiz.answer }}</b><span>{{ eventQuiz.sel === eventQuiz.answer ? eventQuiz.rightTip : eventQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">P(A∪B) = P(A) + P(B) − P(A∩B)；互斥时 P(A∩B) = 0</div>
      <div class="m2-picks">
        <button :class="{ on: eventPreset === 'intersect' }" @click="eventPreset = 'intersect'">例 7：A 偶，B &gt; 4</button>
        <button :class="{ on: eventPreset === 'mutex' }" @click="eventPreset = 'mutex'">互斥：A={1,2}，B={3,4}</button>
        <button :class="{ on: eventPreset === 'opposite' }" @click="eventPreset = 'opposite'">对立：奇数与偶数</button>
      </div>
      <svg class="m2-svg" viewBox="0 0 640 240" role="img" aria-label="随机事件关系演示">
        <text x="30" y="34" font-size="12" fill="#94a3b8">样本空间 Ω = {1, 2, 3, 4, 5, 6}</text>
        <g v-for="n in 6" :key="n">
          <rect
            :x="30 + (n - 1) * 92"
            y="56"
            width="72"
            height="72"
            rx="12"
            :fill="eventInfo.A.includes(n) || eventInfo.B.includes(n) ? '#172554' : '#0f172a'"
            stroke="#60a5fa"
            stroke-width="1.8"
          />
          <text :x="66 + (n - 1) * 92" y="100" text-anchor="middle" font-size="20" font-weight="700" fill="#93c5fd">{{ n }}</text>
          <text v-if="eventInfo.A.includes(n)" :x="66 + (n - 1) * 92" y="148" text-anchor="middle" font-size="11" fill="#86efac">A</text>
          <text v-if="eventInfo.B.includes(n)" :x="66 + (n - 1) * 92" y="166" text-anchor="middle" font-size="11" fill="#f9a8d4">B</text>
        </g>
        <text x="30" y="204" font-size="12" fill="#cbd5e1">A = { {{ eventInfo.A.join(', ') }} }，B = { {{ eventInfo.B.join(', ') }} }</text>
        <text x="30" y="230" font-size="12" fill="#fde68a">
          {{ eventInfo.mutex ? (eventInfo.opposite ? 'A、B 互斥且对立' : 'A、B 互斥：A∩B = ∅') : 'A∩B = {' + eventInfo.inter.join(', ') + '}，不互斥' }}
        </text>
      </svg>
      <div class="m2-readout"><span>P(A) = {{ eventInfo.A.length }}/6</span><span>P(B) = {{ eventInfo.B.length }}/6</span><span>P(A∩B) = {{ eventInfo.inter.length }}/6</span><span class="ok-text">P(A∪B) = {{ eventInfo.union.length }}/6 = {{ (eventInfo.punion).toFixed(2) }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>2/3。</span></div>
      <div class="m2-row"><b>解析</b><span>A = {2,4,6}，B = {5,6}，A∩B = {6} 非空，不互斥。P(A∪B) = P(A) + P(B) − P(A∩B) = 3/6 + 2/6 − 1/6 = 4/6 = 2/3（或直接数 A∪B = {2,4,5,6}）。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in eventSteps" :key="i" class="m2-step" :class="{ active: i === eventStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="eventStep === 0" @click="setEventStep(eventStep - 1)">上一步</button><button :disabled="eventStep >= eventSteps.length - 1" @click="setEventStep(eventStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>事件关系用集合理解：互斥 ⇔ 交集为空，对立 ⇔ 交集为空且并集为全集；概率加法公式别漏减交集；求“至少/至多”可考虑对立事件。</span></div>
    </template>

    <!-- 例 8 -->
    <template v-else-if="tab === 'frequency'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 8 某射手投篮命中率为 0.7，用 1~10 的随机整数模拟投篮（1~7 表示命中，8~10 表示未命中）。用频率估计概率，并判断下列说法。</div>
        <div class="m2-quiz-title">自测：下列关于频率与概率的说法正确的是（　）</div>
        <div class="m2-picks opts"><button v-for="o in freqQuiz.options" :key="o.key" :class="{ on: freqQuiz.sel === o.key }" @click="pickQuiz(freqQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!freqQuiz.sel" @click="freqQuiz.checked = true">提交答案</button></div>
        <div v-if="freqQuiz.checked" class="m2-row" :class="freqQuiz.sel === freqQuiz.answer ? 'ok' : 'bad'"><b>{{ freqQuiz.sel === freqQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + freqQuiz.answer }}</b><span>{{ freqQuiz.sel === freqQuiz.answer ? freqQuiz.rightTip : freqQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">频率 = 频数/试验次数；大量重复试验中频率稳定于概率附近</div>
      <svg class="m2-svg" viewBox="0 0 640 260" role="img" aria-label="频率与概率对比演示">
        <line class="m2-axis" x1="60" y1="210" x2="600" y2="210" />
        <line class="m2-axis" x1="60" y1="210" x2="60" y2="30" />
        <rect x="150" :y="210 - freqP * 180" width="90" :height="freqP * 180" rx="6" fill="#60a5fa" opacity="0.85" />
        <text x="195" :y="210 - freqP * 180 - 10" text-anchor="middle" font-size="12" fill="#93c5fd">概率 {{ freqP.toFixed(1) }}</text>
        <text x="195" y="232" text-anchor="middle" font-size="12" fill="#94a3b8">理论概率</text>
        <rect x="360" :y="210 - (freqSimN > 0 ? Number(freqInfo.simFreq) : 0) * 180" width="90" :height="(freqSimN > 0 ? Number(freqInfo.simFreq) : 0) * 180" rx="6" fill="#4ade80" opacity="0.85" />
        <text x="405" :y="210 - (freqSimN > 0 ? Number(freqInfo.simFreq) : 0) * 180 - 10" text-anchor="middle" font-size="12" fill="#86efac">频率 {{ freqInfo.simFreq }}</text>
        <text x="405" y="232" text-anchor="middle" font-size="12" fill="#94a3b8">模拟 {{ freqInfo.simCount }} 次（命中 {{ freqInfo.hits }}）</text>
        <line x1="60" :y1="210 - freqP * 180" x2="600" :y2="210 - freqP * 180" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 4" />
      </svg>
      <div class="m2-sliders">
        <label><span>命中率 p = {{ freqP.toFixed(1) }}</span><input v-model.number="freqP" type="range" min="0.1" max="0.9" step="0.1" /></label>
        <label><span>预计投篮次数 n = {{ freqN }}（命中约 {{ freqInfo.expected }} 次）</span><input v-model.number="freqN" type="range" min="100" max="1000" step="100" /></label>
      </div>
      <div class="m2-picks">
        <button @click="simulateFreq(20)">模拟 20 次</button>
        <button @click="simulateFreq(100)">模拟 100 次</button>
        <button @click="simulateFreq(500)">模拟 500 次</button>
        <button @click="resetFreq()">重置</button>
      </div>
      <div class="m2-readout"><span>理论概率 = {{ freqP.toFixed(1) }}</span><span>模拟频率 = {{ freqInfo.simFreq }}</span><span class="ok-text">预计 {{ freqN }} 次命中约 {{ freqInfo.expected }} 次</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>C。</span></div>
      <div class="m2-row"><b>解析</b><span>频率是试验值，会随试验次数变化；概率是确定的客观值。大量重复试验时频率稳定在概率附近，可用频率估计概率，但频率不一定等于概率。故 C 正确，A、B、D 错误。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in freqSteps" :key="i" class="m2-step" :class="{ active: i === freqStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="freqStep === 0" @click="setFreqStep(freqStep - 1)">上一步</button><button :disabled="freqStep >= freqSteps.length - 1" @click="setFreqStep(freqStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>随机模拟四步：建立概率模型 → 规定随机数含义 → 统计试验结果 → 用频率估计概率；小样本频率可能偏差大，试验次数越多估计通常越稳定。</span></div>
    </template>
    <!-- 补充：简单随机抽样 -->
    <template v-else-if="tab === 'sampling-simple'">
      <CoachExample v-bind="exSamplingSimple">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="简单随机抽样示意">
          <g v-for="i in 100" :key="i">
            <circle
              :cx="50 + ((i - 1) % 20) * 26"
              :cy="50 + Math.floor((i - 1) / 20) * 30"
              r="8"
              :fill="i <= 10 ? '#fbbf24' : '#1e293b'"
              stroke="#60a5fa"
              stroke-width="1"
            />
          </g>
          <text x="440" y="80" font-size="12" fill="#cbd5e1">总体 N = 100（每个个体机会相等）</text>
          <text x="440" y="110" font-size="12" fill="#fde68a">样本 n = 10</text>
          <text x="440" y="140" font-size="12" fill="#86efac">每个个体被抽到概率 10/100 = 1/10</text>
        </svg>
        <div class="m2-readout"><span>N = 100</span><span>n = 10</span><span class="ok-text">P = 1/10</span></div>
      </CoachExample>
    </template>

    <!-- 补充：直方图求频率频数 -->
    <template v-else-if="tab === 'hist-freq'">
      <CoachExample v-bind="exHistFreq">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="直方图求频数示意">
          <line class="m2-axis" x1="60" y1="190" x2="420" y2="190" />
          <line class="m2-axis" x1="60" y1="190" x2="60" y2="30" />
          <rect x="70" y="150" width="60" height="40" fill="#60a5fa" opacity="0.75" />
          <rect x="130" y="90" width="60" height="100" fill="#60a5fa" opacity="0.75" />
          <rect x="190" y="115" width="60" height="75" fill="#fbbf24" opacity="0.85" />
          <rect x="250" y="140" width="60" height="50" fill="#60a5fa" opacity="0.75" />
          <rect x="310" y="165" width="60" height="25" fill="#60a5fa" opacity="0.75" />
          <text x="196" y="108" font-size="11" fill="#fde68a">h = 0.025</text>
          <text x="440" y="80" font-size="12" fill="#cbd5e1">组距 = 10，高 = 0.025</text>
          <text x="440" y="110" font-size="12" fill="#86efac">频率 = 10×0.025 = 0.25</text>
          <text x="440" y="140" font-size="12" fill="#fde68a">频数 = 0.25×200 = 50</text>
        </svg>
        <div class="m2-readout"><span>频率 = 0.25</span><span class="ok-text">频数 = 50</span></div>
      </CoachExample>
    </template>

    <!-- 补充：稳定性比较 -->
    <template v-else-if="tab === 'summary-compare'">
      <CoachExample v-bind="exSummaryCompare">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="两组数据稳定性比较">
          <line class="m2-axis" x1="70" y1="190" x2="520" y2="190" />
          <line x1="70" y1="70" x2="520" y2="70" stroke="#64748b" stroke-dasharray="5 4" />
          <text x="70" y="60" font-size="11" fill="#94a3b8">平均 9 环</text>
          <g v-for="(v, i) in [8, 9, 10, 9, 9]" :key="'a' + i">
            <circle :cx="100 + i * 40" :cy="190 - (v - 7) * 40" r="8" fill="#60a5fa" />
          </g>
          <g v-for="(v, i) in [10, 10, 8, 8, 9]" :key="'b' + i">
            <circle :cx="320 + i * 40" :cy="190 - (v - 7) * 40" r="8" fill="#f472b6" />
          </g>
          <text x="90" y="215" font-size="12" fill="#93c5fd">甲：方差 0.4</text>
          <text x="310" y="215" font-size="12" fill="#f9a8d4">乙：方差 0.8</text>
          <text x="440" y="100" font-size="12" fill="#86efac">甲更稳定</text>
        </svg>
        <div class="m2-readout"><span>甲、乙平均成绩均为 9</span><span class="ok-text">甲方差 0.4，更稳定</span></div>
      </CoachExample>
    </template>

    <!-- 补充：数据变换 -->
    <template v-else-if="tab === 'summary-transform'">
      <CoachExample v-bind="exSummaryTransform">
        <svg class="m2-svg" viewBox="0 0 640 210" role="img" aria-label="数据变换示意">
          <text x="60" y="60" font-size="13" fill="#93c5fd">原数据：平均数 x̄ = 2，方差 s² = 3</text>
          <text x="60" y="100" font-size="13" fill="#cbd5e1">变换：y = {{ transformK }}x + {{ transformC }}</text>
          <text x="60" y="140" font-size="13" fill="#86efac">新平均数 = {{ transformK }}×2 + {{ transformC }} = {{ transformK * 2 + transformC }}</text>
          <text x="60" y="175" font-size="13" fill="#fde68a">新方差 = {{ transformK }}²×3 = {{ transformK * transformK * 3 }}</text>
        </svg>
        <div class="m2-sliders">
          <label><span>倍数 k = {{ transformK }}</span><input v-model.number="transformK" type="range" min="1" max="4" step="1" /></label>
          <label><span>平移 c = {{ transformC }}</span><input v-model.number="transformC" type="range" min="-2" max="5" step="1" /></label>
        </div>
        <div class="m2-readout"><span>新平均数 = {{ transformK * 2 + transformC }}</span><span class="ok-text">新方差 = {{ transformK * transformK * 3 }}</span></div>
      </CoachExample>
    </template>

    <!-- 补充：统计决策 -->
    <template v-else-if="tab === 'case-compare'">
      <CoachExample v-bind="exCaseCompare">
        <svg class="m2-svg" viewBox="0 0 640 220" role="img" aria-label="两部门工资比较">
          <text x="60" y="54" font-size="12" fill="#93c5fd">A 部门：平均 6000 元，方差 1000</text>
          <rect x="60" y="70" width="360" height="24" rx="6" fill="#60a5fa" opacity="0.8" />
          <text x="60" y="128" font-size="12" fill="#f9a8d4">B 部门：平均 6500 元，方差 2500</text>
          <rect x="60" y="144" width="390" height="24" rx="6" fill="#f472b6" opacity="0.8" />
          <text x="60" y="196" font-size="12" fill="#86efac">B 平均更高；A 方差更小更稳定</text>
        </svg>
        <div class="m2-readout"><span>B 平均更高</span><span class="ok-text">A 更稳定（方差更小）</span></div>
      </CoachExample>
    </template>

    <!-- 补充：对立事件 -->
    <template v-else-if="tab === 'event-opposite'">
      <CoachExample v-bind="exEventOpposite">
        <svg class="m2-svg" viewBox="0 0 640 220" role="img" aria-label="抛两枚硬币至少一次正面">
          <g v-for="(o, i) in ['正正', '正反', '反正', '反反']" :key="o">
            <rect :x="70 + i * 120" y="70" width="90" height="70" rx="10" :fill="i < 3 ? '#172554' : '#1e293b'" :stroke="i < 3 ? '#fbbf24' : '#64748b'" stroke-width="2" />
            <text :x="115 + i * 120" y="112" text-anchor="middle" font-size="18" font-weight="700" :fill="i < 3 ? '#fde68a' : '#94a3b8'">{{ o }}</text>
          </g>
          <text x="70" y="180" font-size="12" fill="#86efac">至少一次正面 = 前 3 个结果，P = 3/4</text>
          <text x="70" y="206" font-size="12" fill="#94a3b8">对立事件“两次都是反面”只有 1 个结果，概率 1/4</text>
        </svg>
        <div class="m2-readout"><span>P(两次反面) = 1/4</span><span class="ok-text">P(至少一次正面) = 3/4</span></div>
      </CoachExample>
    </template>

    <!-- 补充：有放回摸球 -->
    <template v-else-if="tab === 'classical-tree'">
      <CoachExample v-bind="exClassicalTree">
        <svg class="m2-svg" viewBox="0 0 640 230" role="img" aria-label="有放回摸球结果表">
          <g v-for="r in 3" :key="'r' + r">
            <g v-for="c in 3" :key="'c' + c">
              <rect
                :x="70 + (c - 1) * 72"
                :y="50 + (r - 1) * 50"
                width="60"
                height="40"
                rx="8"
                :fill="r <= 2 && c <= 2 ? '#172554' : '#1e293b'"
                :stroke="r <= 2 && c <= 2 ? '#fbbf24' : '#64748b'"
                stroke-width="1.6"
              />
              <text :x="100 + (c - 1) * 72" :y="76 + (r - 1) * 50" text-anchor="middle" font-size="12" fill="#cbd5e1">{{ r <= 2 && c <= 2 ? '红红' : r <= 2 || c <= 2 ? '红白' : '白白' }}</text>
            </g>
          </g>
          <text x="360" y="80" font-size="12" fill="#cbd5e1">3×3 = 9 个等可能结果</text>
          <text x="360" y="110" font-size="12" fill="#fde68a">两次都红：2×2 = 4 个</text>
          <text x="360" y="140" font-size="12" fill="#86efac">P = 4/9</text>
        </svg>
        <div class="m2-readout"><span>有放回：每次概率 2/3</span><span class="ok-text">P(两次都红) = 4/9</span></div>
      </CoachExample>
    </template>

    <!-- 补充：比赛问题 -->
    <template v-else-if="tab === 'indep-match'">
      <CoachExample v-bind="exIndepMatch">
        <svg class="m2-svg" viewBox="0 0 640 210" role="img" aria-label="三局两胜比赛概率">
          <text x="60" y="60" font-size="12" fill="#93c5fd">甲每局胜率 0.6，负率 0.4，各局独立</text>
          <text x="60" y="100" font-size="12" fill="#cbd5e1">甲 2:0 胜：0.6×0.6 = 0.36</text>
          <text x="60" y="130" font-size="12" fill="#cbd5e1">甲 2:1 胜：2×0.6×0.4×0.6 = 0.288</text>
          <text x="60" y="170" font-size="13" fill="#86efac">P(甲胜) = 0.36 + 0.288 = 0.648</text>
        </svg>
        <div class="m2-readout"><span>2:0 胜 0.36</span><span>2:1 胜 0.288</span><span class="ok-text">P = 0.648</span></div>
      </CoachExample>
    </template>

    <!-- 补充：游戏公平性 -->
    <template v-else>
      <CoachExample v-bind="exFrequencyGame">
        <svg class="m2-svg" viewBox="0 0 640 210" role="img" aria-label="骰子游戏公平性">
          <g v-for="n in 6" :key="n">
            <rect :x="60 + (n - 1) * 72" y="60" width="56" height="56" rx="10" :fill="n > 3 ? '#172554' : '#0f172a'" :stroke="n > 3 ? '#fbbf24' : '#60a5fa'" stroke-width="2" />
            <text :x="88 + (n - 1) * 72" y="96" text-anchor="middle" font-size="20" font-weight="700" :fill="n > 3 ? '#fde68a' : '#93c5fd'">{{ n }}</text>
          </g>
          <text x="60" y="150" font-size="12" fill="#fde68a">小明赢：4,5,6（3 个结果）</text>
          <text x="60" y="178" font-size="12" fill="#86efac">小华赢：1,2,3（3 个结果）</text>
          <text x="360" y="120" font-size="13" font-weight="700" fill="#86efac">双方概率均为 1/2，公平</text>
        </svg>
        <div class="m2-readout"><span>P(小明赢) = 1/2</span><span>P(小华赢) = 1/2</span><span class="ok-text">游戏公平</span></div>
      </CoachExample>
    </template>
  </div>
</template>

<style scoped>
.pair-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  margin-top: 8px;
  max-width: 360px;
}
.pair-cell {
  padding: 5px 4px;
  text-align: center;
  border-radius: 6px;
  background: #0f172a;
  border: 1px solid #334155;
  color: #94a3b8;
  font-size: 11px;
  font-family: Consolas, 'Courier New', monospace;
}
.pair-cell.hit {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
:global(.app-root.theme-light) .pair-cell {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #475569;
}
:global(.app-root.theme-light) .pair-cell.hit {
  background: #dbeafe;
  border-color: #2563eb;
  color: #1e40af;
}
</style>
