<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialMode?: 'int' | 'fraction' | 'decimal' }>()

const mode = ref<'int' | 'fraction' | 'decimal'>(props.initialMode ?? 'int')
const a = ref(3)
const b = ref(8)
const n = ref(4)
const c = ref(2)
const d = ref(5)
const dec = ref(0.8)

watch(b, (v) => {
  if (a.value >= v) a.value = v - 1
})
watch(d, (v) => {
  if (c.value >= v) c.value = v - 1
})

function gcd(x: number, y: number): number {
  x = Math.abs(x)
  y = Math.abs(y)
  while (y) {
    const t = x % y
    x = y
    y = t
  }
  return x || 1
}

function decimalToFraction(x: number) {
  let den = 1
  while (Math.abs(x * den - Math.round(x * den)) > 1e-6 && den < 1000) den *= 10
  const num = Math.round(x * den)
  const g = gcd(num, den)
  return { num: num / g, den: den / g }
}

const decimalAsFraction = computed(() => decimalToFraction(dec.value))
const decimalValue = computed(() => (a.value / b.value) * dec.value)

const result = computed(() => {
  if (mode.value === 'int') return { num: a.value * n.value, den: b.value }
  if (mode.value === 'decimal') {
    const frac = decimalToFraction(dec.value)
    return { num: a.value * frac.num, den: b.value * frac.den }
  }
  return { num: a.value * c.value, den: b.value * d.value }
})
const simplified = computed(() => {
  const g = gcd(result.value.num, result.value.den)
  return { num: result.value.num / g, den: result.value.den / g }
})
const resultText = computed(() => {
  const s = simplified.value
  return s.den === 1 ? String(s.num) : `${s.num}/${s.den}`
})

const intCols = computed(() => b.value * n.value)
const intCell = computed(() => 560 / intCols.value)
const fracCols = computed(() => b.value)
const fracRows = computed(() => d.value)
const fracCellW = computed(() => 560 / fracCols.value)
const fracCellH = computed(() => 200 / fracRows.value)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">分数乘法</span>
      <span class="sub">先分再取，看看“几分之几”是怎么乘出来的</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'int' }" @click="mode = 'int'">分数 × 整数</button>
      <button :class="{ on: mode === 'fraction' }" @click="mode = 'fraction'">分数 × 分数</button>
      <button :class="{ on: mode === 'decimal' }" @click="mode = 'decimal'">分数 × 小数</button>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="分数乘法模型">
      <template v-if="mode === 'int'">
        <text x="320" y="28" text-anchor="middle" font-size="14" fill="#94a3b8">
          {{ a }}/{{ b }} × {{ n }}：把 {{ a }}/{{ b }} 重复取 {{ n }} 次
        </text>
        <g>
          <rect
            v-for="i in intCols"
            :key="'c' + i"
            :x="40 + (i - 1) * intCell"
            y="90"
            :width="intCell + 0.5"
            height="100"
            :fill="(i - 1) % b < a ? '#3b82f6' : '#0b1220'"
            stroke="#1e293b"
            stroke-width="1"
            opacity="0.9"
          />
        </g>
        <text x="320" y="230" text-anchor="middle" font-size="16" fill="#fbbf24">
          共取了 {{ a * n }} 个 1/{{ b }}，也就是 {{ a * n }}/{{ b }}
        </text>
        <text x="320" y="270" text-anchor="middle" font-size="22" fill="#93c5fd">
          {{ a }}/{{ b }} × {{ n }} = {{ resultText }}
        </text>
      </template>

      <template v-else-if="mode === 'fraction'">
        <text x="320" y="28" text-anchor="middle" font-size="14" fill="#94a3b8">
          {{ a }}/{{ b }} × {{ c }}/{{ d }}：先取 {{ a }}/{{ b }}，再取其中的 {{ c }}/{{ d }}
        </text>
        <g>
          <template v-for="r in fracRows" :key="'r' + r">
            <rect
              v-for="col in fracCols"
              :key="'cell' + r + '-' + col"
              :x="40 + (col - 1) * fracCellW"
              :y="60 + (r - 1) * fracCellH"
              :width="fracCellW + 0.5"
              :height="fracCellH + 0.5"
              :fill="col <= a && r <= c ? '#2563eb' : col <= a || r <= c ? '#1e3a8a' : '#0b1220'"
              stroke="#334155"
              stroke-width="1"
            />
          </template>
        </g>
        <text x="320" y="292" text-anchor="middle" font-size="20" fill="#93c5fd">
          {{ a }}/{{ b }} × {{ c }}/{{ d }} = {{ a * c }}/{{ b * d }} = {{ resultText }}
        </text>
      </template>

      <template v-else>
        <text x="320" y="28" text-anchor="middle" font-size="14" fill="#94a3b8">
          {{ a }}/{{ b }} × {{ dec }}：把小数化成 {{ decimalAsFraction.num }}/{{ decimalAsFraction.den }} 再乘
        </text>
        <text x="60" y="80" font-size="12" fill="#94a3b8">{{ a }}/{{ b }}</text>
        <rect x="60" y="90" width="520" height="44" rx="8" fill="#0b1220" stroke="#334155" />
        <rect x="60" y="90" :width="(520 * a) / b" height="44" rx="8" fill="#3b82f6" />
        <text :x="60 + (520 * a) / b + 8" y="118" font-size="13" fill="#93c5fd">{{ a }}/{{ b }}</text>

        <text x="60" y="172" font-size="12" fill="#94a3b8">结果</text>
        <rect x="60" y="182" width="520" height="44" rx="8" fill="#0b1220" stroke="#334155" />
        <rect
          x="60"
          y="182"
          :width="520 * Math.min(1, decimalValue)"
          height="44"
          rx="8"
          fill="#f59e0b"
        />
        <text :x="60 + 520 * Math.min(1, decimalValue) + 8" y="210" font-size="13" fill="#fbbf24">
          {{ decimalValue.toFixed(2) }}
        </text>

        <text x="320" y="268" text-anchor="middle" font-size="18" fill="#93c5fd">
          {{ a }}/{{ b }} × {{ decimalAsFraction.num }}/{{ decimalAsFraction.den }} = {{ resultText }}
        </text>
      </template>
    </svg>

    <div class="formula">
      <template v-if="mode === 'int'">{{ a }}/{{ b }} × {{ n }} = {{ resultText }}</template>
      <template v-else-if="mode === 'fraction'">{{ a }}/{{ b }} × {{ c }}/{{ d }} = {{ resultText }}</template>
      <template v-else>{{ a }}/{{ b }} × {{ dec }} = {{ resultText }}</template>
    </div>

    <div class="sliders">
      <label><span>分子 a = {{ a }}</span><input v-model.number="a" type="range" min="1" :max="b - 1" step="1" /></label>
      <label><span>分母 b = {{ b }}</span><input v-model.number="b" type="range" min="2" max="10" step="1" /></label>
      <template v-if="mode === 'int'">
        <label><span>整数 n = {{ n }}</span><input v-model.number="n" type="range" min="1" max="6" step="1" /></label>
      </template>
      <template v-else-if="mode === 'fraction'">
        <label><span>分子 c = {{ c }}</span><input v-model.number="c" type="range" min="1" :max="d - 1" step="1" /></label>
        <label><span>分母 d = {{ d }}</span><input v-model.number="d" type="range" min="2" max="8" step="1" /></label>
      </template>
      <template v-else>
        <label><span>小数 = {{ dec }}</span><input v-model.number="dec" type="range" min="0.1" max="2" step="0.1" /></label>
      </template>
    </div>

    <p class="note">
      分数乘整数：分子乘整数，分母不变；分数乘分数：分子乘分子，分母乘分母。能约分的先约分。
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
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 15px; color: #fbbf24; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
