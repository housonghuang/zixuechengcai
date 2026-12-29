<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'concept' | 'property' | 'solve' | 'word'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'concept')

interface ConceptItem {
  text: string
  isEquation: boolean
  reason: string
}
const conceptItems: ConceptItem[] = [
  { text: '2x + 3 = 7', isEquation: true, reason: '是等式且含一个未知数，未知数次数为 1，是一元一次方程。' },
  { text: 'x² + 1 = 0', isEquation: true, reason: '是方程，但未知数最高次数为 2，不是一元一次方程。' },
  { text: 'x + y = 3', isEquation: true, reason: '是方程，但含有两个未知数，不是一元一次方程。' },
  { text: '3 + 5 = 8', isEquation: false, reason: '是等式，但不含未知数，不是方程。' },
  { text: '1/x = 2', isEquation: true, reason: '含有未知数，但分母含未知数，不是整式方程，不是一元一次方程。' }
]
const conceptIdx = ref(0)
const concept = computed(() => conceptItems[conceptIdx.value])

const propStep = ref(0)
const propSteps = [
  '原方程：3x − 5 = 7',
  '两边同加 5（等式性质 1）：3x = 12',
  '两边同除以 3（等式性质 2）：x = 4',
  '检验：左边 = 3×4 − 5 = 7 = 右边，所以 x = 4 是方程的解'
]

interface StepsPreset {
  label: string
  steps: string[]
}
const solvePresets: StepsPreset[] = [
  {
    label: '5x − 3(2 − x) = 10',
    steps: ['去括号：5x − 6 + 3x = 10', '移项：5x + 3x = 10 + 6', '合并同类项：8x = 16', '系数化为 1：x = 2']
  },
  {
    label: '(x + 1)/2 − (2x − 1)/3 = 1',
    steps: [
      '去分母（两边乘 6）：3(x + 1) − 2(2x − 1) = 6',
      '去括号：3x + 3 − 4x + 2 = 6',
      '合并同类项：−x + 5 = 6',
      '移项：−x = 1',
      '系数化为 1：x = −1'
    ]
  },
  {
    label: '2x + 5 = 3x − 1',
    steps: ['移项：2x − 3x = −1 − 5', '合并同类项：−x = −6', '系数化为 1：x = 6']
  },
  {
    label: '3[2(x − 1) − 4] = 6',
    steps: ['两边同除以 3：2(x − 1) − 4 = 2', '移项：2(x − 1) = 6', '两边同除以 2：x − 1 = 3', '移项：x = 4']
  }
]
const solveIdx = ref(0)
const solveStep = ref(0)
const solve = computed(() => solvePresets[solveIdx.value])

function pickSolve(i: number) {
  solveIdx.value = i
  solveStep.value = 0
}

const wordPresets: StepsPreset[] = [
  {
    label: '配套问题',
    steps: [
      '设安排 x 人生产螺钉，则 (22 − x) 人生产螺母。',
      '等量关系：螺母的个数 = 螺钉个数的 2 倍。',
      '列方程：2×1200x = 2000(22 − x)。',
      '解方程：2400x = 44000 − 2000x，4400x = 44000，x = 10。',
      '答：安排 10 人生产螺钉，12 人生产螺母。'
    ]
  },
  {
    label: '工程问题',
    steps: [
      '设两人合作 x 天完成，把总工作量看作 1。',
      '甲的效率是 1/10，乙的效率是 1/15。',
      '等量关系：甲的工作量 + 乙的工作量 = 1。',
      '列方程：x/10 + x/15 = 1，两边乘 30 得 3x + 2x = 30。',
      '解得 x = 6，答：两人合作 6 天完成。'
    ]
  },
  {
    label: '销售问题',
    steps: [
      '设打 x 折销售，则售价为 300 × x/10 元。',
      '等量关系：售价 − 进价 = 进价 × 利润率。',
      '列方程：300 × x/10 − 200 = 200 × 20%。',
      '化简：30x − 200 = 40，30x = 240，x = 8。',
      '答：打八折销售可获利 20%。'
    ]
  },
  {
    label: '方案选择',
    steps: [
      '设上网 x 小时两种方式的费用相同。',
      'A 方式费用：30 + x 元；B 方式费用：2x 元。',
      '列方程：30 + x = 2x。',
      '解得 x = 30。',
      '答：上网 30 小时两种方式费用相同；超过 30 小时选 A 合算。'
    ]
  }
]
const wordIdx = ref(0)
const wordStep = ref(0)
const word = computed(() => wordPresets[wordIdx.value])

function pickWord(i: number) {
  wordIdx.value = i
  wordStep.value = 0
}

const propPans = [
  { l: '3x − 5', r: '7' },
  { l: '3x', r: '12' },
  { l: 'x', r: '4' },
  { l: 'x = 4', r: '检验相等' }
]
const solvePipeline = ['去分母', '去括号', '移项', '合并同类项', '系数化为 1']
const wordPipeline = ['审题', '设未知数', '找等量关系', '列方程', '解方程并检验']
</script>

<template>
  <div class="player jm1-lab">
    <div class="head">
      <span class="title">一元一次方程实验室</span>
      <span class="sub">等式性质、解方程五步法、实际问题建模</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'concept' }" @click="tab = 'concept'">方程与解</button>
      <button :class="{ on: tab === 'property' }" @click="tab = 'property'">等式性质</button>
      <button :class="{ on: tab === 'solve' }" @click="tab = 'solve'">解方程</button>
      <button :class="{ on: tab === 'word' }" @click="tab = 'word'">实际问题</button>
    </div>

    <template v-if="tab === 'concept'">
      <div class="picks">
        <button v-for="(it, i) in conceptItems" :key="it.text" :class="{ on: conceptIdx === i }" @click="conceptIdx = i">
          {{ it.text }}
        </button>
      </div>
      <div class="formula">{{ concept.text }} —— {{ concept.isEquation ? '是方程' : '不是方程' }}</div>
      <svg class="lab-svg" viewBox="0 0 640 180" role="img" aria-label="方程与等式天平动态演示">
        <line x1="320" y1="34" x2="320" y2="118" class="lab-axis" stroke-width="2.5" />
        <line x1="150" y1="62" x2="490" y2="62" class="lab-amber" stroke-width="3.5" />
        <line x1="150" y1="62" x2="150" y2="110" class="lab-axis" />
        <line x1="490" y1="62" x2="490" y2="110" class="lab-axis" />
        <rect x="92" y="110" width="116" height="42" rx="9" class="lab-area" stroke="var(--j1-blue)" stroke-width="2" />
        <rect x="432" y="110" width="116" height="42" rx="9" class="lab-area-amber" stroke="var(--j1-amber)" stroke-width="2" />
        <text x="150" y="136" text-anchor="middle" font-size="13" fill="var(--j1-blue)">{{ concept.text.split('=')[0]?.trim() ?? '' }}</text>
        <text x="490" y="136" text-anchor="middle" font-size="13" fill="var(--j1-amber)">{{ concept.text.split('=')[1]?.trim() ?? '' }}</text>
        <circle cx="320" cy="142" r="20" :fill="concept.isEquation ? 'var(--j1-green)' : 'var(--j1-red)'" fill-opacity="0.22" :stroke="concept.isEquation ? 'var(--j1-green)' : 'var(--j1-red)'" stroke-width="2.5" />
        <text x="320" y="151" text-anchor="middle" font-size="22" :fill="concept.isEquation ? 'var(--j1-green)' : 'var(--j1-red)'">{{ concept.isEquation ? '✓' : '✗' }}</text>
        <text x="40" y="36" font-size="12" fill="var(--j1-blue)">天平平衡表示左右相等；含未知数且是等式的式子才可能是方程</text>
      </svg>
      <div class="row"><b>判断理由</b><span>{{ concept.reason }}</span></div>
      <div class="row"><b>一元一次方程</b><span>只含一个未知数，未知数的次数都是 1，等号两边都是整式；一般形式 ax + b = 0（a ≠ 0）。</span></div>
      <div class="row"><b>检验</b><span>把未知数的值代入方程，若左边 = 右边，则这个值就是方程的解。</span></div>
    </template>

    <template v-else-if="tab === 'property'">
      <div class="formula">用等式的性质解方程 3x − 5 = 7</div>
      <svg class="lab-svg" viewBox="0 0 640 190" role="img" aria-label="等式性质天平动态演示">
        <line x1="320" y1="36" x2="320" y2="120" class="lab-axis" stroke-width="2.5" />
        <line x1="150" y1="64" x2="490" y2="64" class="lab-amber" stroke-width="3.5" />
        <line x1="150" y1="64" x2="150" y2="112" class="lab-axis" />
        <line x1="490" y1="64" x2="490" y2="112" class="lab-axis" />
        <rect x="82" y="112" width="136" height="44" rx="9" class="lab-area" stroke="var(--j1-blue)" stroke-width="2" />
        <rect x="422" y="112" width="136" height="44" rx="9" class="lab-area-amber" stroke="var(--j1-amber)" stroke-width="2" />
        <text x="150" y="139" text-anchor="middle" font-size="13" fill="var(--j1-blue)">{{ propPans[propStep]?.l }}</text>
        <text x="490" y="139" text-anchor="middle" font-size="13" fill="var(--j1-amber)">{{ propPans[propStep]?.r }}</text>
        <text x="320" y="56" text-anchor="middle" font-size="12" fill="var(--j1-green)">两边同时进行相同变形，天平仍然平衡</text>
        <text x="40" y="186" font-size="12" class="lab-muted">等式性质 1：两边同加（减）同一个数或式子；性质 2：两边同乘同一个数或除以同一个不为 0 的数。</text>
      </svg>
      <div class="steps">
        <div v-for="(s, i) in propSteps" :key="s" class="step" :class="{ active: i === propStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="propStep === 0" @click="propStep--">上一步</button>
        <button :disabled="propStep >= propSteps.length - 1" @click="propStep++">下一步</button>
      </div>
      <div class="row"><b>性质 1</b><span>等式两边加（或减）同一个数（或式子），结果仍相等。</span></div>
      <div class="row"><b>性质 2</b><span>等式两边乘同一个数，或除以同一个不为 0 的数，结果仍相等。</span></div>
    </template>

    <template v-else-if="tab === 'solve'">
      <div class="picks">
        <button v-for="(p, i) in solvePresets" :key="p.label" :class="{ on: solveIdx === i }" @click="pickSolve(i)">
          {{ p.label }}
        </button>
      </div>
      <div class="formula">解方程：{{ solve.label }}</div>
      <svg class="lab-svg" viewBox="0 0 640 170" role="img" aria-label="解一元一次方程步骤动态演示">
        <g v-for="(s, i) in solvePipeline" :key="'sp' + i">
          <circle :cx="70 + i * 125" cy="72" :r="20" :class="i === Math.min(solveStep, solvePipeline.length - 1) ? 'lab-dot-amber' : 'lab-dot-blue'" opacity="0.9" />
          <text :x="70 + i * 125" y="77" text-anchor="middle" font-size="11" fill="#0b1220">{{ i + 1 }}</text>
          <text :x="70 + i * 125" y="116" text-anchor="middle" font-size="11" :fill="i === Math.min(solveStep, solvePipeline.length - 1) ? 'var(--j1-amber)' : 'var(--j1-muted)'">{{ s }}</text>
          <line v-if="i < 4" :x1="92 + i * 125" y1="72" :x2="168 + i * 125" y2="72" class="lab-axis" :class="{ 'lab-amber': i < solveStep }" />
        </g>
        <text x="320" y="150" text-anchor="middle" font-size="12" fill="var(--j1-amber)">{{ solve.steps[solveStep] }}</text>
      </svg>
      <div class="steps">
        <div v-for="(s, i) in solve.steps" :key="s" class="step" :class="{ active: i === solveStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="solveStep === 0" @click="solveStep--">上一步</button>
        <button :disabled="solveStep >= solve.steps.length - 1" @click="solveStep++">下一步</button>
      </div>
      <div class="row"><b>一般步骤</b><span>去分母 → 去括号 → 移项 → 合并同类项 → 系数化为 1。</span></div>
    </template>

    <template v-else>
      <div class="picks">
        <button v-for="(p, i) in wordPresets" :key="p.label" :class="{ on: wordIdx === i }" @click="pickWord(i)">
          {{ p.label }}
        </button>
      </div>
      <div class="formula">{{ word.label }}</div>
      <svg class="lab-svg" viewBox="0 0 640 170" role="img" aria-label="一元一次方程应用步骤动态演示">
        <rect x="60" y="38" width="520" height="34" rx="10" class="lab-panel" />
        <rect x="60" y="38" :width="Math.max(30, (520 * (wordStep + 1)) / word.steps.length)" height="34" rx="10" class="lab-area" />
        <text x="320" y="61" text-anchor="middle" font-size="12" fill="var(--j1-text)">建模进度 {{ wordStep + 1 }} / {{ word.steps.length }}</text>
        <g v-for="(s, i) in wordPipeline" :key="'wp' + i">
          <circle :cx="80 + i * 120" cy="112" :r="15" :class="i <= wordStep ? 'lab-dot-amber' : 'lab-dot-blue'" />
          <text :x="80 + i * 120" y="117" text-anchor="middle" font-size="10" fill="#0b1220">{{ i + 1 }}</text>
          <text :x="80 + i * 120" y="144" text-anchor="middle" font-size="10" class="lab-muted">{{ s }}</text>
        </g>
      </svg>
      <div class="steps">
        <div v-for="(s, i) in word.steps" :key="s" class="step" :class="{ active: i === wordStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="wordStep === 0" @click="wordStep--">上一步</button>
        <button :disabled="wordStep >= word.steps.length - 1" @click="wordStep++">下一步</button>
      </div>
      <div class="row"><b>解题步骤</b><span>审题 → 设未知数 → 找等量关系 → 列方程 → 解方程 → 检验并作答。</span></div>
    </template>

    <p class="note">
      解方程时注意：移项要变号；去括号时括号前是负号各项都变号，数字因数不能漏乘；去分母时每一项都要乘最小公倍数，分子是多项式要加括号。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 16px; color: #fbbf24; line-height: 1.6; }
.row { display: flex; gap: 8px; flex-wrap: wrap; align-items: baseline; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.6; }
.row b { color: #93c5fd; flex-shrink: 0; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button:disabled { opacity: 0.4; cursor: not-allowed; }
.steps { display: grid; gap: 6px; margin-top: 8px; }
.step { padding: 7px 10px; border-radius: 8px; background: #0f172a; border: 1px solid #334155; font-size: 12.5px; color: #94a3b8; line-height: 1.6; }
.step.active { border-color: #f59e0b; color: #fde68a; background: #1e293b; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
@media (max-width: 560px) {
  .tabs button { padding: 4px 10px; font-size: 11.5px; }
}
</style>
