<script setup lang="ts">
import { computed, ref } from 'vue'

const a1 = ref(-1)
const a2 = ref(2)
const b1 = ref(-2)
const b2 = ref(3)

const contained = computed(() => a1.value >= b1.value && a2.value <= b2.value)
const overlap = computed(() => a1.value <= b2.value && a2.value >= b1.value)

const LEFT = 60
const RIGHT = 600
const X_MIN = -5
const X_MAX = 5

function px(x: number) {
  return LEFT + ((x - X_MIN) / (X_MAX - X_MIN)) * (RIGHT - LEFT)
}

const A = computed(() => {
  const x1 = Math.min(a1.value, a2.value)
  const x2 = Math.max(a1.value, a2.value)
  return { x: px(x1), w: px(x2) - px(x1) }
})
const B = computed(() => {
  const x1 = Math.min(b1.value, b2.value)
  const x2 = Math.max(b1.value, b2.value)
  return { x: px(x1), w: px(x2) - px(x1) }
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">区间包含关系</span>
      <span class="sub">判断 A⊆B</span>
    </div>

    <svg viewBox="0 0 640 210" role="img" aria-label="区间包含">
      <line x1="40" y1="120" x2="600" y2="120" stroke="#64748b" stroke-width="2" />
      <line v-for="i in 11" :key="i" :x1="px(i - 6)" y1="114" :x2="px(i - 6)" y2="126" stroke="#475569" />
      <text v-for="i in 11" :key="'t' + i" :x="px(i - 6)" y="146" font-size="10" fill="#94a3b8" text-anchor="middle">{{ i - 6 }}</text>

      <rect :x="B.x" y="72" :width="B.w" height="14" rx="7" fill="#f472b6" opacity="0.55" />
      <rect :x="A.x" y="100" :width="A.w" height="14" rx="7" fill="#60a5fa" opacity="0.75" />
      <text :x="B.x + 4" y="66" font-size="11" fill="#fbcfe8">B</text>
      <text :x="A.x + 4" y="94" font-size="11" fill="#bfdbfe">A</text>

      <text x="320" y="186" text-anchor="middle" font-size="13" :fill="contained ? '#86efac' : '#fca5a5'">
        {{ contained ? 'A⊆B 成立' : 'A⊆B 不成立' }}
      </text>
    </svg>

    <div class="readout">
      <span>A = [{{ a1 }}, {{ a2 }}]</span>
      <span>B = [{{ b1 }}, {{ b2 }}]</span>
      <span>{{ overlap ? '有公共部分' : '不相交' }}</span>
    </div>

    <div class="sliders">
      <label><span>A 左端 {{ a1 }}</span><input v-model.number="a1" type="range" min="-5" max="5" step="0.5" /></label>
      <label><span>A 右端 {{ a2 }}</span><input v-model.number="a2" type="range" min="-5" max="5" step="0.5" /></label>
      <label><span>B 左端 {{ b1 }}</span><input v-model.number="b1" type="range" min="-5" max="5" step="0.5" /></label>
      <label><span>B 右端 {{ b2 }}</span><input v-model.number="b2" type="range" min="-5" max="5" step="0.5" /></label>
    </div>

    <div class="note">
      A⊆B 需要 A 的左端点不小于 B 的左端点，且 A 的右端点不大于 B 的右端点。端点能否取等号要代回检验。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.readout { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.readout span { font-size: 12px; color: #cbd5e1; background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 4px 9px; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 130px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
