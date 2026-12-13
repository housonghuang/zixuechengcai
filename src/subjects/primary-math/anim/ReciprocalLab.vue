<script setup lang="ts">
import { ref, watch } from 'vue'

const a = ref(3)
const b = ref(7)

watch(b, (v) => {
  if (a.value >= v) a.value = v - 1
})

const examples = [
  { text: '5/8 与 8/5', product: '5/8 × 8/5 = 1' },
  { text: '6 与 1/6', product: '6 × 1/6 = 1' },
  { text: '2 1/3 与 3/7', product: '7/3 × 3/7 = 1' },
  { text: '0.25 与 4', product: '1/4 × 4 = 1' }
]
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">倒数</span>
      <span class="sub">乘积是 1 的两个数互为倒数</span>
    </div>

    <svg viewBox="0 0 640 260" role="img" aria-label="倒数示意">
      <rect x="70" y="80" width="180" height="100" rx="14" fill="#1e3a8a" stroke="#3b82f6" stroke-width="2" />
      <text x="160" y="140" text-anchor="middle" font-size="30" fill="#bfdbfe">{{ a }}/{{ b }}</text>

      <text x="320" y="140" text-anchor="middle" font-size="30" fill="#94a3b8">×</text>

      <rect x="390" y="80" width="180" height="100" rx="14" fill="#164e63" stroke="#22d3ee" stroke-width="2" />
      <text x="480" y="140" text-anchor="middle" font-size="30" fill="#a5f3fc">{{ b }}/{{ a }}</text>

      <text x="320" y="225" text-anchor="middle" font-size="18" fill="#fbbf24">
        {{ a }}/{{ b }} × {{ b }}/{{ a }} = 1
      </text>
    </svg>

    <div class="formula">{{ a }}/{{ b }} 的倒数是 {{ b }}/{{ a }}</div>

    <div class="sliders">
      <label><span>分子 a = {{ a }}</span><input v-model.number="a" type="range" min="1" :max="b - 1" step="1" /></label>
      <label><span>分母 b = {{ b }}</span><input v-model.number="b" type="range" min="2" max="12" step="1" /></label>
    </div>

    <div class="examples">
      <div v-for="e in examples" :key="e.text" class="example">
        <b>{{ e.text }}</b>
        <span>{{ e.product }}</span>
      </div>
    </div>

    <p class="note">
      求倒数：分数交换分子、分母；整数写成 1/整数；带分数先化成假分数，小数先化成分数。0 没有倒数。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 15px; color: #fbbf24; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.examples { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px; margin-top: 12px; }
.example { background: #0b1220; border: 1px solid #334155; border-radius: 9px; padding: 8px 10px; font-size: 12.5px; display: flex; flex-direction: column; gap: 2px; }
.example b { color: #cbd5e1; }
.example span { color: #7dd3fc; font-family: Consolas, 'Courier New', monospace; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
