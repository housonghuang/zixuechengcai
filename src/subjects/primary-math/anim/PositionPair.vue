<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const col = ref(4)
const row = ref(3)
const cols = ref(8)
const rows = ref(6)

watch(cols, (v) => {
  if (col.value > v) col.value = v
})
watch(rows, (v) => {
  if (row.value > v) row.value = v
})

const cell = 48
const left = 100
const top = 50

const pointX = computed(() => left + (col.value - 1) * cell + cell / 2)
const pointY = computed(() => top + (rows.value - row.value) * cell + cell / 2)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">用有序数对确定位置</span>
      <span class="sub">先说列，再说行，顺序不能交换</span>
    </div>

    <svg viewBox="0 0 640 380" role="img" aria-label="有序数对">
      <g stroke="#334155" stroke-width="1">
        <line v-for="i in cols + 1" :key="'v' + i" :x1="left + (i - 1) * cell" :y1="top" :x2="left + (i - 1) * cell" :y2="top + rows * cell" />
        <line v-for="i in rows + 1" :key="'h' + i" :x1="left" :y1="top + (i - 1) * cell" :x2="left + cols * cell" :y2="top + (i - 1) * cell" />
      </g>

      <text v-for="i in cols" :key="'ct' + i" :x="left + (i - 1) * cell + cell / 2" :y="top - 14" text-anchor="middle" font-size="12" fill="#94a3b8">{{ i }}</text>
      <text v-for="i in rows" :key="'rt' + i" :x="left - 18" :y="top + (rows - i) * cell + cell / 2 + 4" text-anchor="middle" font-size="12" fill="#94a3b8">{{ i }}</text>
      <text :x="left - 55" :y="top + (rows * cell) / 2" text-anchor="middle" font-size="12" fill="#64748b">行</text>
      <text :x="left + (cols * cell) / 2" y="22" text-anchor="middle" font-size="12" fill="#64748b">列</text>

      <circle :cx="pointX" :cy="pointY" r="14" fill="#fbbf24" stroke="#0b1220" stroke-width="2" />
      <text :x="pointX" :y="pointY + 4" text-anchor="middle" font-size="11" fill="#0b1220">●</text>
      <text :x="pointX + 20" :y="pointY - 12" font-size="14" fill="#fbbf24">({{ col }}, {{ row }})</text>

      <text x="320" y="360" text-anchor="middle" font-size="14" fill="#93c5fd">
        第 {{ col }} 列、第 {{ row }} 行，用数对表示是 ({{ col }}, {{ row }})
      </text>
    </svg>

    <div class="readout">
      <span>列 = {{ col }}</span>
      <span>行 = {{ row }}</span>
      <span>数对 = ({{ col }}, {{ row }})</span>
    </div>

    <div class="sliders">
      <label><span>列 = {{ col }}</span><input v-model.number="col" type="range" min="1" :max="cols" step="1" /></label>
      <label><span>行 = {{ row }}</span><input v-model.number="row" type="range" min="1" :max="rows" step="1" /></label>
      <label><span>总列数 = {{ cols }}</span><input v-model.number="cols" type="range" min="4" max="10" step="1" /></label>
      <label><span>总行数 = {{ rows }}</span><input v-model.number="rows" type="range" min="3" max="8" step="1" /></label>
    </div>

    <p class="note">
      数对 (a, b) 中，a 表示第几列，b 表示第几行。同一列的第一个数相同，同一行的第二个数相同。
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
.sliders label { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
