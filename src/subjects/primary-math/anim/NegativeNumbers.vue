<script setup lang="ts">
import { computed, ref } from 'vue'

const a = ref(-3)
const b = ref(2)
const min = -10
const max = 10
const x0 = 60
const x1 = 580
const step = (x1 - x0) / (max - min)

function px(v: number) {
  return x0 + (v - min) * step
}

const relation = computed(() => {
  if (a.value < b.value) return `${a.value} < ${b.value}`
  if (a.value > b.value) return `${a.value} > ${b.value}`
  return `${a.value} = ${b.value}`
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">认识负数</span>
      <span class="sub">0 是正数和负数的分界，数轴上右边的数更大</span>
    </div>

    <svg viewBox="0 0 640 300" role="img" aria-label="负数数轴">
      <line :x1="x0 - 30" y1="160" :x2="x1 + 30" y2="160" stroke="#64748b" stroke-width="2" />
      <polygon :points="`${x1 + 30},160 ${x1 + 18},154 ${x1 + 18},166`" fill="#64748b" />

      <g v-for="v in 21" :key="'t' + v">
        <line
          :x1="px(v - 11)"
          :y1="v === 11 ? 146 : 152"
          :x2="px(v - 11)"
          :y2="v === 11 ? 174 : 168"
          :stroke="v === 11 ? '#fbbf24' : '#475569'"
          :stroke-width="v === 11 ? 2 : 1"
        />
        <text
          :x="px(v - 11)"
          y="194"
          text-anchor="middle"
          font-size="11"
          :fill="v === 11 ? '#fbbf24' : '#64748b'"
        >
          {{ v - 11 }}
        </text>
      </g>

      <circle :cx="px(a)" cy="160" r="9" fill="#3b82f6" />
      <text :x="px(a)" y="132" text-anchor="middle" font-size="13" fill="#93c5fd">a = {{ a }}</text>

      <circle :cx="px(b)" cy="160" r="9" fill="#f59e0b" />
      <text :x="px(b)" y="228" text-anchor="middle" font-size="13" fill="#fbbf24">b = {{ b }}</text>

      <text x="320" y="262" text-anchor="middle" font-size="20" fill="#fbbf24">{{ relation }}</text>
    </svg>

    <div class="readout">
      <span>|a| = {{ Math.abs(a) }}</span>
      <span>|b| = {{ Math.abs(b) }}</span>
      <span>a - b = {{ a - b }}</span>
    </div>

    <div class="sliders">
      <label><span>a = {{ a }}</span><input v-model.number="a" type="range" :min="min" :max="max" step="1" /></label>
      <label><span>b = {{ b }}</span><input v-model.number="b" type="range" :min="min" :max="max" step="1" /></label>
    </div>

    <p class="note">
      0 既不是正数，也不是负数。在数轴上，右边的数总比左边的数大；两个负数比较，离 0 越远的数越小。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
