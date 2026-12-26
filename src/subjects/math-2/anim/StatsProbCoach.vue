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
const frac = (n: number) => (Math.abs(n - Math.round(n)) < 1e-6 ? String(Math.round(n)) : n.toFixed(3))

type Tab = 'sampling' | 'hist' | 'summary' | 'classical' | 'independent'
const tab = ref<Tab>('sampling')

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
</script>

<template>
  <div class="m2-anim stats-prob-coach">
    <div class="m2-head">
      <span class="m2-title">统计与概率 · 例题精讲</span>
      <span class="m2-sub">分层抽样、直方图与百分位数、分层方差、古典概型、独立事件</span>
    </div>
    <div class="m2-tabs">
      <button :class="{ on: tab === 'sampling' }" @click="tab = 'sampling'">例 1 · 分层抽样</button>
      <button :class="{ on: tab === 'hist' }" @click="tab = 'hist'">例 2 · 直方图与百分位数</button>
      <button :class="{ on: tab === 'summary' }" @click="tab = 'summary'">例 3 · 分层方差</button>
      <button :class="{ on: tab === 'classical' }" @click="tab = 'classical'">例 4 · 古典概型</button>
      <button :class="{ on: tab === 'independent' }" @click="tab = 'independent'">例 5 · 相互独立</button>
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
    <template v-else>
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
