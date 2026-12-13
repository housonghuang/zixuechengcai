<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialMode?: 'int' | 'fraction' }>()

const mode = ref<'int' | 'fraction'>(props.initialMode ?? 'int')
const a = ref(3)
const b = ref(4)
const n = ref(2)
const m = ref(2)
const c = ref(2)
const d = ref(3)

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

function fracText(num: number, den: number) {
  const g = gcd(num, den)
  const p = num / g
  const q = den / g
  return q === 1 ? String(p) : `${p}/${q}`
}

const intResult = computed(() => {
  const num = a.value
  const den = b.value * n.value
  return { num, den, text: fracText(num, den) }
})

const fracResult = computed(() => {
  const num = m.value * d.value
  const den = c.value
  return { num, den, text: fracText(num, den) }
})

const cells = computed(() => {
  const total = m.value * d.value
  return Array.from({ length: total }, (_, i) => i)
})
const cellW = computed(() => 520 / (m.value * d.value))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">分数除法</span>
      <span class="sub">除以一个数，就是乘这个数的倒数</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'int' }" @click="mode = 'int'">分数 ÷ 整数</button>
      <button :class="{ on: mode === 'fraction' }" @click="mode = 'fraction'">一个数 ÷ 分数</button>
    </div>

    <svg viewBox="0 0 640 330" role="img" aria-label="分数除法模型">
      <template v-if="mode === 'int'">
        <text x="320" y="28" text-anchor="middle" font-size="14" fill="#94a3b8">
          把 {{ a }}/{{ b }} 平均分成 {{ n }} 份，每份是多少？
        </text>
        <rect x="60" y="90" width="520" height="90" rx="8" fill="#0b1220" stroke="#334155" />
        <rect x="60" y="90" :width="(520 * a) / b" height="90" rx="8" fill="#1d4ed8" opacity="0.9" />
        <g v-for="i in n - 1" :key="'div' + i">
          <line
            :x1="60 + ((520 * a) / b) * (i / n)"
            y1="90"
            :x2="60 + ((520 * a) / b) * (i / n)"
            y2="180"
            stroke="#fbbf24"
            stroke-width="2"
            stroke-dasharray="4 4"
          />
        </g>
        <text x="60" y="210" font-size="12" fill="#94a3b8">0</text>
        <text :x="60 + (520 * a) / b" y="210" text-anchor="middle" font-size="12" fill="#93c5fd">
          {{ a }}/{{ b }}
        </text>
        <text x="320" y="250" text-anchor="middle" font-size="16" fill="#fbbf24">
          把 {{ a }}/{{ b }} 平均分成 {{ n }} 份，每份是 {{ a }}/{{ b * n }}
        </text>
        <text x="320" y="295" text-anchor="middle" font-size="22" fill="#bfdbfe">
          {{ a }}/{{ b }} ÷ {{ n }} = {{ intResult.text }}
        </text>
      </template>

      <template v-else>
        <text x="320" y="28" text-anchor="middle" font-size="14" fill="#94a3b8">
          {{ m }} 里面有几个 {{ c }}/{{ d }}？
        </text>
        <g>
          <rect
            v-for="i in cells"
            :key="'cell' + i"
            :x="60 + i * cellW"
            y="90"
            :width="cellW + 0.5"
            height="100"
            :fill="i % d < c ? '#2563eb' : '#0b1220'"
            stroke="#334155"
          />
        </g>
        <text x="60" y="215" font-size="12" fill="#94a3b8">0</text>
        <text x="580" y="215" text-anchor="end" font-size="12" fill="#94a3b8">{{ m }}</text>
        <text x="320" y="255" text-anchor="middle" font-size="16" fill="#fbbf24">
          每个 {{ c }}/{{ d }} 占 {{ c }} 小格，一共有 {{ m * d }} 小格
        </text>
        <text x="320" y="298" text-anchor="middle" font-size="22" fill="#bfdbfe">
          {{ m }} ÷ {{ c }}/{{ d }} = {{ m }} × {{ d }}/{{ c }} = {{ fracResult.text }}
        </text>
      </template>
    </svg>

    <div class="formula">
      {{ mode === 'int' ? `${a}/${b} ÷ ${n}` : `${m} ÷ ${c}/${d}` }} =
      {{ mode === 'int' ? intResult.text : fracResult.text }}
    </div>

    <div class="sliders">
      <template v-if="mode === 'int'">
        <label><span>分子 a = {{ a }}</span><input v-model.number="a" type="range" min="1" :max="b - 1" step="1" /></label>
        <label><span>分母 b = {{ b }}</span><input v-model.number="b" type="range" min="2" max="10" step="1" /></label>
        <label><span>除以 n = {{ n }}</span><input v-model.number="n" type="range" min="2" max="6" step="1" /></label>
      </template>
      <template v-else>
        <label><span>被除数 m = {{ m }}</span><input v-model.number="m" type="range" min="1" max="4" step="1" /></label>
        <label><span>分子 c = {{ c }}</span><input v-model.number="c" type="range" min="1" :max="d - 1" step="1" /></label>
        <label><span>分母 d = {{ d }}</span><input v-model.number="d" type="range" min="2" max="6" step="1" /></label>
      </template>
    </div>

    <p class="note">
      分数除以整数：分子不变，分母乘整数；一个数除以分数：乘这个分数的倒数。能约分的先约分。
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
.sliders label { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
