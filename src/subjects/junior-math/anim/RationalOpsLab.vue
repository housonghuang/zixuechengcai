<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'add' | 'mul' | 'power' | 'mixed' | 'scientific'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'add')

const a = ref(-7)
const b = ref(3)
const base = ref(-2)
const exp = ref(3)

const sum = computed(() => a.value + b.value)
const diff = computed(() => a.value - b.value)
const product = computed(() => a.value * b.value)
const quotient = computed(() => (b.value === 0 ? null : a.value / b.value))
const power = computed(() => Math.pow(base.value, exp.value))

const addRule = computed(() => {
  if (a.value === 0 || b.value === 0) return '一个数与 0 相加，仍得这个数'
  if (a.value + b.value === 0) return '互为相反数的两个数相加得 0'
  if (a.value > 0 === b.value > 0) return '同号两数相加：取相同的符号，并把绝对值相加'
  return '异号两数相加：取绝对值较大的加数的符号，并用较大的绝对值减去较小的绝对值'
})

const mulRule = computed(() => {
  if (a.value === 0 || b.value === 0) return '任何数与 0 相乘都得 0'
  return a.value * b.value > 0 ? '同号得正，并把绝对值相乘' : '异号得负，并把绝对值相乘'
})

const quotientText = computed(() => {
  if (quotient.value === null) return '0 不能作除数'
  const q = quotient.value
  return Number.isInteger(q) ? String(q) : q.toFixed(2)
})

const powerRule = computed(() => {
  if (base.value === 0) return '0 的任何正整数次幂都是 0'
  if (base.value > 0) return '正数的任何正整数次幂都是正数'
  return exp.value % 2 === 0 ? '负数的偶次幂是正数' : '负数的奇次幂是负数'
})

interface MixedPreset {
  expr: string
  steps: string[]
  value: string
}
const mixedPresets: MixedPreset[] = [
  {
    expr: '−3² + 4×(−2) − (−12)÷3',
    steps: ['先算乘方：−9 + 4×(−2) − (−12)÷3', '再算乘除：−9 − 8 + 4', '最后算加减：−13'],
    value: '−13'
  },
  {
    expr: '(−24)×(1/3 − 1/4 + 1/6)',
    steps: ['括号内通分：1/3 − 1/4 + 1/6 = 1/4', '用分配律：−24×1/3 + 24×1/4 − 24×1/6', '= −8 + 6 − 4 = −6'],
    value: '−6'
  },
  {
    expr: '−1²⁰²⁴ + (1/2 − 1/3)×6',
    steps: ['先算乘方：−1 + (1/2 − 1/3)×6', '括号内：1/2 − 1/3 = 1/6', '= −1 + 1 = 0'],
    value: '0'
  }
]
const mixedIdx = ref(0)
const mixedStep = ref(0)
const mixed = computed(() => mixedPresets[mixedIdx.value])

function pickMixed(i: number) {
  mixedIdx.value = i
  mixedStep.value = 0
}

const sign = ref(1)
const mantissa = ref(5.2)
const n = ref(7)
const m = computed(() => Number(mantissa.value.toFixed(1)))
const original = computed(() => Math.round(m.value * Math.pow(10, n.value)) * sign.value)
const sci = computed(
  () => `${sign.value < 0 ? '−' : ''}${m.value.toFixed(1)} × 10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n.value] ?? n.value}`
)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">有理数运算实验室</span>
      <span class="sub">先定符号，再算绝对值；先乘方，再乘除，最后加减</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'add' }" @click="tab = 'add'">加减法</button>
      <button :class="{ on: tab === 'mul' }" @click="tab = 'mul'">乘除法</button>
      <button :class="{ on: tab === 'power' }" @click="tab = 'power'">乘方</button>
      <button :class="{ on: tab === 'mixed' }" @click="tab = 'mixed'">混合运算</button>
      <button :class="{ on: tab === 'scientific' }" @click="tab = 'scientific'">科学记数法</button>
    </div>

    <template v-if="tab === 'add'">
      <div class="formula">({{ a }}) + ({{ b }}) = {{ sum }}</div>
      <div class="row"><b>加法法则</b><span>{{ addRule }}</span></div>
      <div class="row"><b>减法</b><span>({{ a }}) − ({{ b }}) = ({{ a }}) + ({{ -b }}) = {{ diff }}</span></div>
      <div class="sliders">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-9" max="9" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-9" max="9" step="1" /></label>
      </div>
    </template>

    <template v-else-if="tab === 'mul'">
      <div class="formula">({{ a }}) × ({{ b }}) = {{ product }}</div>
      <div class="row"><b>乘法法则</b><span>{{ mulRule }}</span></div>
      <div class="row"><b>除法</b><span>({{ a }}) ÷ ({{ b }}) = {{ quotientText }}</span></div>
      <div class="sliders">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-9" max="9" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-9" max="9" step="1" /></label>
      </div>
    </template>

    <template v-else-if="tab === 'power'">
      <div class="formula">({{ base }}){{ '⁰¹²³⁴⁵⁶⁷⁸⁹'[exp] }} = {{ power }}</div>
      <div class="row"><b>符号规律</b><span>{{ powerRule }}</span></div>
      <div class="row">
        <b>易混对比</b>
        <span>底数是负数要加括号：({{ base }}){{ '⁰¹²³⁴⁵⁶⁷⁸⁹'[exp] }} = {{ power }}；而 −{{ Math.abs(base) }}{{ '⁰¹²³⁴⁵⁶⁷⁸⁹'[exp] }} = {{ -Math.pow(Math.abs(base), exp) }}</span>
      </div>
      <div class="sliders">
        <label><span>底数 = {{ base }}</span><input v-model.number="base" type="range" min="-4" max="4" step="1" /></label>
        <label><span>指数 = {{ exp }}</span><input v-model.number="exp" type="range" min="1" max="6" step="1" /></label>
      </div>
    </template>

    <template v-else-if="tab === 'mixed'">
      <div class="formula">{{ mixed.expr }}</div>
      <div class="picks">
        <button v-for="(p, i) in mixedPresets" :key="p.expr" :class="{ on: mixedIdx === i }" @click="pickMixed(i)">
          例 {{ i + 1 }}
        </button>
      </div>
      <div class="steps">
        <div v-for="(s, i) in mixed.steps" :key="s" class="step" :class="{ active: i === mixedStep }">{{ s }}</div>
      </div>
      <div class="row"><b>结果</b><span>{{ mixed.value }}</span></div>
      <div class="row">
        <b>运算顺序</b>
        <span>先乘方 → 再乘除 → 最后加减；有括号先算括号里面；同级运算从左到右。</span>
      </div>
      <div class="picks">
        <button :disabled="mixedStep === 0" @click="mixedStep--">上一步</button>
        <button :disabled="mixedStep >= mixed.steps.length - 1" @click="mixedStep++">下一步</button>
      </div>
    </template>

    <template v-else>
      <div class="formula">{{ sign < 0 ? '−' : '' }}{{ m.toFixed(1) }} × 10{{ '⁰¹²³⁴⁵⁶⁷⁸⁹'[n] }} = {{ original }}</div>
      <div class="row"><b>科学记数法</b><span>a × 10ⁿ，其中 1 ≤ |a| < 10，n 为正整数</span></div>
      <div class="row"><b>指数 n</b><span>等于原数的整数位数减 1：当前 n = {{ n }}</span></div>
      <div class="picks">
        <button :class="{ on: sign > 0 }" @click="sign = 1">正数</button>
        <button :class="{ on: sign < 0 }" @click="sign = -1">负数</button>
      </div>
      <div class="sliders">
        <label><span>a = {{ m.toFixed(1) }}</span><input v-model.number="mantissa" type="range" min="1" max="9.9" step="0.1" /></label>
        <label><span>n = {{ n }}</span><input v-model.number="n" type="range" min="3" max="9" step="1" /></label>
      </div>
    </template>

    <p class="note">
      有理数运算先观察式子特点：能约分的先约分，能结合的先结合，能逆用分配律的逆用分配律；特别注意 (−3)² 与 −3² 的区别以及除以一个数等于乘它的倒数。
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
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 17px; color: #fbbf24; }
.row { display: flex; gap: 8px; flex-wrap: wrap; align-items: baseline; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.6; }
.row b { color: #93c5fd; flex-shrink: 0; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 140px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button:disabled { opacity: 0.4; cursor: not-allowed; }
.steps { display: grid; gap: 6px; margin-top: 8px; }
.step { padding: 7px 10px; border-radius: 8px; background: #0f172a; border: 1px solid #334155; font-size: 12.5px; color: #94a3b8; font-family: Consolas, 'Courier New', monospace; }
.step.active { border-color: #f59e0b; color: #fde68a; background: #1e293b; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
@media (max-width: 560px) {
  .sliders label { grid-template-columns: 1fr; gap: 4px; }
  .tabs button { padding: 4px 10px; font-size: 11.5px; }
}
</style>
