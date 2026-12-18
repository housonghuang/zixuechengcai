<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'monomial' | 'like' | 'bracket' | 'value'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'monomial')

const SUP = ['', '', '²', '³']
const coef = ref(-3)
const ex = ref(2)
const ey = ref(1)

const termText = computed(() => {
  if (coef.value === 0) return '0'
  const sign = coef.value < 0 ? '−' : ''
  const abs = Math.abs(coef.value)
  const hasLetter = ex.value > 0 || ey.value > 0
  const num = abs === 1 && hasLetter ? '' : String(abs)
  const xp = ex.value === 0 ? '' : ex.value === 1 ? 'x' : `x${SUP[ex.value]}`
  const yp = ey.value === 0 ? '' : ey.value === 1 ? 'y' : `y${SUP[ey.value]}`
  return `${sign}${num}${xp}${yp}`
})
const termDegree = computed(() => (coef.value === 0 ? 0 : ex.value + ey.value))

const c1 = ref(3)
const c2 = ref(-5)
const c3 = ref(2)
const likeSum = computed(() => c1.value + c2.value + c3.value)

const a = ref(2)
const b = ref(-1)
const c = ref(3)
const d = ref(2)
const brA = computed(() => a.value - c.value)
const brB = computed(() => a.value * b.value + c.value * d.value)

const k = ref(4)
const m = ref(2)
const n = ref(3)
const wholeResult = computed(() => m.value * k.value - n.value)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">整式加减实验室</span>
      <span class="sub">认识单项式与多项式，合并同类项，去括号与化简求值</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'monomial' }" @click="tab = 'monomial'">单项式</button>
      <button :class="{ on: tab === 'like' }" @click="tab = 'like'">合并同类项</button>
      <button :class="{ on: tab === 'bracket' }" @click="tab = 'bracket'">去括号</button>
      <button :class="{ on: tab === 'value' }" @click="tab = 'value'">化简求值</button>
    </div>

    <template v-if="tab === 'monomial'">
      <div class="formula">单项式：{{ termText }}</div>
      <div class="readout">
        <span>系数 = {{ coef }}</span>
        <span>次数 = {{ termDegree }}</span>
        <span>字母指数和：{{ ex }} + {{ ey }} = {{ termDegree }}</span>
      </div>
      <div class="row">
        <b>注意</b>
        <span>系数是数字因数，要带符号；次数是所有字母的指数之和；π 是常数不是字母。</span>
      </div>
      <div class="sliders">
        <label><span>系数 = {{ coef }}</span><input v-model.number="coef" type="range" min="-5" max="5" step="1" /></label>
        <label><span>x 的指数 = {{ ex }}</span><input v-model.number="ex" type="range" min="0" max="3" step="1" /></label>
        <label><span>y 的指数 = {{ ey }}</span><input v-model.number="ey" type="range" min="0" max="3" step="1" /></label>
      </div>
      <p class="note">几个单项式的和叫做多项式；单项式与多项式统称整式。分母中含有字母的式子不是整式。</p>
    </template>

    <template v-else-if="tab === 'like'">
      <div class="formula">({{ c1 }})x² + ({{ c2 }})x² + ({{ c3 }})x² = {{ likeSum }}x²</div>
      <div class="row">
        <b>合并同类项</b>
        <span>同类项的系数相加：{{ c1 }} + ({{ c2 }}) + ({{ c3 }}) = {{ likeSum }}，字母和字母的指数保持不变。</span>
      </div>
      <div class="row">
        <b>同类项条件</b>
        <span>所含字母相同，并且相同字母的指数也相同；与系数无关，与字母排列顺序无关；常数项也是同类项。</span>
      </div>
      <div class="sliders">
        <label><span>第一项系数 = {{ c1 }}</span><input v-model.number="c1" type="range" min="-5" max="5" step="1" /></label>
        <label><span>第二项系数 = {{ c2 }}</span><input v-model.number="c2" type="range" min="-5" max="5" step="1" /></label>
        <label><span>第三项系数 = {{ c3 }}</span><input v-model.number="c3" type="range" min="-5" max="5" step="1" /></label>
      </div>
      <p class="note">当系数相加为 0 时，合并结果为 0；2a + 3b 中字母不同，不能合并。</p>
    </template>

    <template v-else-if="tab === 'bracket'">
      <div class="formula">{{ a }}(x + ({{ b }})) − {{ c }}(x − ({{ d }}))</div>
      <div class="row">
        <b>第一步 去括号</b>
        <span>数字因数要乘遍括号内每一项：{{ a }}x + ({{ a * b }}) − {{ c }}x + ({{ c * d }})</span>
      </div>
      <div class="row">
        <b>第二步 合并同类项</b>
        <span>({{ a }} − {{ c }})x + ({{ a * b }} + {{ c * d }}) = {{ brA }}x + ({{ brB }})</span>
      </div>
      <div class="readout">
        <span>结果：{{ brA }}x + ({{ brB }})</span>
        <span>括号前是“−”，各项都要变号</span>
      </div>
      <div class="sliders">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="-3" max="3" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="-3" max="3" step="1" /></label>
        <label><span>c = {{ c }}</span><input v-model.number="c" type="range" min="-3" max="3" step="1" /></label>
        <label><span>d = {{ d }}</span><input v-model.number="d" type="range" min="-3" max="3" step="1" /></label>
      </div>
      <p class="note">括号前是“+”号，去括号后各项符号不变；括号前是“−”号，去括号后括号内各项都要变号。</p>
    </template>

    <template v-else>
      <div class="formula">已知 x² + 2x = {{ k }}，求 {{ m }}(x² + 2x) − {{ n }} 的值</div>
      <div class="row">
        <b>整体代入</b>
        <span>{{ m }}(x² + 2x) − {{ n }} = {{ m }} × {{ k }} − {{ n }} = {{ wholeResult }}</span>
      </div>
      <div class="row">
        <b>化简求值步骤</b>
        <span>一化（去括号、合并同类项）→ 二代（代入数值）→ 三算（按顺序计算）。</span>
      </div>
      <div class="readout">
        <span>结果 = {{ wholeResult }}</span>
        <span>含 x 的项系数为 0 时，式子的值与 x 无关</span>
      </div>
      <div class="sliders">
        <label><span>x² + 2x = {{ k }}</span><input v-model.number="k" type="range" min="1" max="8" step="1" /></label>
        <label><span>系数 m = {{ m }}</span><input v-model.number="m" type="range" min="1" max="5" step="1" /></label>
        <label><span>减数 n = {{ n }}</span><input v-model.number="n" type="range" min="-8" max="8" step="1" /></label>
      </div>
      <p class="note">若代数式的值与某个字母的取值无关，则化简后含该字母的各项系数都为 0。</p>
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
.sliders label { display: grid; grid-template-columns: 160px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
@media (max-width: 560px) {
  .sliders label { grid-template-columns: 1fr; gap: 4px; }
  .tabs button { padding: 4px 10px; font-size: 11.5px; }
}
</style>
