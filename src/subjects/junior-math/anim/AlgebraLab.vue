<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'expr' | 'value' | 'pattern'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'expr')

interface ExprScenario {
  label: string
  formula: string
  calc: (x: number) => number
}
const scenarios: ExprScenario[] = [
  { label: '比 x 的 3 倍大 2', formula: '3x + 2', calc: (x) => 3 * x + 2 },
  { label: 'x 的 2 倍与 5 的差', formula: '2x − 5', calc: (x) => 2 * x - 5 },
  { label: '边长为 x 的正方形周长', formula: '4x', calc: (x) => 4 * x },
  { label: '原价 x 元打八折', formula: '0.8x', calc: (x) => 0.8 * x },
  { label: '十位是 x、个位比 x 大 3 的两位数', formula: '10x + (x + 3) = 11x + 3', calc: (x) => 11 * x + 3 }
]
const scIdx = ref(0)
const x = ref(4)
const sc = computed(() => scenarios[scIdx.value])
const scValue = computed(() => {
  const v = sc.value.calc(x.value)
  return Number.isInteger(v) ? String(v) : v.toFixed(1)
})

const a = ref(-2)
const b = ref(3)
const valA = computed(() => a.value * a.value - 2 * a.value * b.value + b.value * b.value)
const valB = computed(() => (a.value - b.value) * (a.value - b.value))

const k = ref(3)
const m = ref(2)
const c = ref(5)
const wholeValue = computed(() => m.value * k.value - c.value)

interface PatternRule {
  seq: string
  formula: string
  term: (n: number) => string
}
const rules: PatternRule[] = [
  { seq: '2，5，8，11，…', formula: '3n − 1', term: (n) => String(3 * n - 1) },
  { seq: '1，4，9，16，…', formula: 'n²', term: (n) => String(n * n) },
  { seq: '1/2，2/5，3/10，4/17，…', formula: 'n/(n² + 1)', term: (n) => `${n}/(${n * n + 1})` },
  { seq: '4，7，10，13，…（火柴棒）', formula: '3n + 1', term: (n) => String(3 * n + 1) }
]
const ruleIdx = ref(0)
const n = ref(5)
const rule = computed(() => rules[ruleIdx.value])
const firstTerms = computed(() =>
  Array.from({ length: 5 }, (_, i) => rule.value.term(i + 1))
)
const nthTerm = computed(() => rule.value.term(n.value))
</script>

<template>
  <div class="player jm1-lab">
    <div class="head">
      <span class="title">代数式实验室</span>
      <span class="sub">用字母表示数，代入求值，在规律中体会整体思想</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'expr' }" @click="tab = 'expr'">列代数式</button>
      <button :class="{ on: tab === 'value' }" @click="tab = 'value'">代数式的值</button>
      <button :class="{ on: tab === 'pattern' }" @click="tab = 'pattern'">找规律</button>
    </div>

    <template v-if="tab === 'expr'">
      <div class="picks">
        <button v-for="(s, i) in scenarios" :key="s.label" :class="{ on: scIdx === i }" @click="scIdx = i">
          {{ s.label }}
        </button>
      </div>
      <div class="formula">{{ sc.label }} 可表示为：{{ sc.formula }}</div>
      <svg class="lab-svg" viewBox="0 0 640 180" role="img" aria-label="列代数式与代入求值动态演示">
        <text x="40" y="34" font-size="12" fill="var(--j1-blue)">用字母表示数：当 x = {{ x }} 时，字母的取值决定代数式的值</text>
        <text x="40" y="74" font-size="12" class="lab-muted">x 的长度</text>
        <rect x="150" y="58" :width="Math.max(14, x * 22)" height="26" rx="7" class="lab-area" stroke="var(--j1-blue)" stroke-width="2" />
        <text x="40" y="120" font-size="12" class="lab-muted">{{ sc.formula }}</text>
        <rect x="150" y="104" :width="Math.max(14, Math.min(430, Math.abs(Number(scValue)) * 8))" height="26" rx="7" class="lab-area-amber" stroke="var(--j1-amber)" stroke-width="2" />
        <text :x="158 + Math.max(14, Math.min(430, Math.abs(Number(scValue)) * 8))" y="123" font-size="12" fill="var(--j1-amber)">{{ scValue }}</text>
        <text x="40" y="160" font-size="12" class="lab-muted">书写规范：数字写在字母前面、省略乘号；带分数化假分数；和差带单位要加括号。</text>
      </svg>
      <div class="row"><b>书写规范</b><span>数字写在字母前面、省略乘号；带分数化假分数；除法写成分数；和差带单位要加括号。</span></div>
      <div class="readout">
        <span>当 x = {{ x }} 时</span>
        <span>{{ sc.formula }} = {{ scValue }}</span>
      </div>
      <div class="sliders">
        <label><span>x = {{ x }}</span><input v-model.number="x" type="range" min="1" max="9" step="1" /></label>
      </div>
    </template>

    <template v-else-if="tab === 'value'">
      <div class="formula">a² − 2ab + b²，当 a = {{ a }}，b = {{ b }}</div>
      <svg class="lab-svg" viewBox="0 0 640 190" role="img" aria-label="代数式求值与整体代入动态演示">
        <text x="40" y="34" font-size="12" fill="var(--j1-blue)">比较 a² − 2ab + b² 与 (a − b)²：两式恒相等</text>
        <text x="40" y="76" font-size="12">a² − 2ab + b² = {{ valA }}</text>
        <rect x="190" y="58" :width="Math.max(8, Math.min(260, Math.abs(valA) * 6))" height="24" rx="6" class="lab-area" stroke="var(--j1-blue)" stroke-width="2" />
        <text x="40" y="120" font-size="12">(a − b)² = {{ valB }}</text>
        <rect x="190" y="102" :width="Math.max(8, Math.min(260, Math.abs(valB) * 6))" height="24" rx="6" class="lab-area-green" stroke="var(--j1-green)" stroke-width="2" />
        <text x="40" y="160" font-size="12" class="lab-muted">整体代入：x² + 2x = {{ k }} ⇒ {{ m }}(x² + 2x) − {{ c }} = {{ wholeValue }}</text>
        <circle cx="560" cy="122" :r="5 + 3 * Math.abs(Math.sin((k + m + c) * 1.3))" class="lab-dot-amber" opacity="0.7" />
      </svg>
      <div class="row">
        <b>代入计算</b>
        <span>({{ a }})² − 2×({{ a }})×({{ b }}) + ({{ b }})² = {{ a * a }} − ({{ 2 * a * b }}) + {{ b * b }} = {{ valA }}</span>
      </div>
      <div class="row">
        <b>对比</b>
        <span>(a − b)² = ({{ a }} − {{ b }})² = ({{ a - b }})² = {{ valB }}，与 a² − 2ab + b² {{ valA === valB ? '相等' : '不等' }}</span>
      </div>
      <div class="readout">
        <span>已知 x² + 2x = {{ k }}</span>
        <span>{{ m }}(x² + 2x) − {{ c }} = {{ wholeValue }}</span>
      </div>
      <div class="sliders">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-4" max="4" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-4" max="4" step="1" /></label>
        <label><span>x² + 2x = {{ k }}</span><input v-model.number="k" type="range" min="1" max="8" step="1" /></label>
        <label><span>系数 m = {{ m }}</span><input v-model.number="m" type="range" min="1" max="5" step="1" /></label>
        <label><span>常数 c = {{ c }}</span><input v-model.number="c" type="range" min="-8" max="8" step="1" /></label>
      </div>
      <p class="note">代入负数、分数或乘方底数时要加括号；整体代入时先把式子看成一个整体，再配出系数。</p>
    </template>

    <template v-else>
      <div class="picks">
        <button v-for="(r, i) in rules" :key="r.formula" :class="{ on: ruleIdx === i }" @click="ruleIdx = i">
          {{ r.seq }}
        </button>
      </div>
      <div class="formula">第 n 个数（或根数）：{{ rule.formula }}</div>
      <svg class="lab-svg" viewBox="0 0 640 190" role="img" aria-label="找规律动态演示">
        <text x="40" y="34" font-size="12" fill="var(--j1-blue)">观察相邻两项的差，再检验第 n 项公式</text>
        <g v-for="i in 6" :key="'pat' + i">
          <circle
            :cx="70 + (i - 1) * 98"
            cy="92"
            :r="i === n ? 22 : 16"
            :class="i === n ? 'lab-dot-amber' : 'lab-dot-blue'"
            opacity="0.85"
          />
          <text :x="70 + (i - 1) * 98" y="97" text-anchor="middle" font-size="11" fill="#0b1220">{{ i }}</text>
          <text :x="70 + (i - 1) * 98" y="140" text-anchor="middle" font-size="11" class="lab-muted">{{ rule.term(i) }}</text>
        </g>
        <text x="320" y="172" text-anchor="middle" font-size="12" fill="var(--j1-amber)">当 n = {{ n }} 时，第 n 项为 {{ nthTerm }}</text>
      </svg>
      <div class="row">
        <b>前 5 项</b>
        <span>{{ firstTerms.join('，') }}</span>
      </div>
      <div class="readout">
        <span>n = {{ n }}</span>
        <span>第 {{ n }} 项 = {{ nthTerm }}</span>
      </div>
      <div class="sliders">
        <label><span>n = {{ n }}</span><input v-model.number="n" type="range" min="1" max="9" step="1" /></label>
      </div>
      <p class="note">找规律时先看相邻两项的差是否一定，再验证 n = 1，2，3；符号交替时引入 (−1)ⁿ。</p>
    </template>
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
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 170px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
@media (max-width: 560px) {
  .sliders label { grid-template-columns: 1fr; gap: 4px; }
  .tabs button { padding: 4px 10px; font-size: 11.5px; }
}
</style>
