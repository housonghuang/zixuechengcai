<script setup lang="ts">
import { computed, ref } from 'vue'

const rows = ref([
  { name: '小明', made: 12, total: 20, color: '#3b82f6' },
  { name: '小红', made: 18, total: 25, color: '#f59e0b' },
  { name: '小刚', made: 15, total: 30, color: '#22c55e' }
])

const data = computed(() =>
  rows.value.map((r) => ({
    ...r,
    rate: r.total ? (r.made / r.total) * 100 : 0
  }))
)
const best = computed(() => data.value.reduce((a, b) => (b.rate > a.rate ? b : a)))

const pass = ref(40)
const passRate = ref(80)
const passCount = computed(() => Math.round((pass.value * passRate.value) / 100))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">体育中的数学</span>
      <span class="sub">用百分数比较命中率，用统计图整理数据</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="命中率统计">
      <line x1="80" y1="250" x2="600" y2="250" stroke="#475569" />
      <line x1="80" y1="60" x2="80" y2="250" stroke="#475569" />
      <text x="60" y="70" text-anchor="end" font-size="11" fill="#94a3b8">100%</text>
      <text x="60" y="160" text-anchor="end" font-size="11" fill="#94a3b8">50%</text>
      <text x="60" y="254" text-anchor="end" font-size="11" fill="#94a3b8">0</text>

      <g v-for="(d, i) in data" :key="d.name">
        <rect :x="130 + i * 150" :y="250 - d.rate * 1.8" width="70" :height="d.rate * 1.8" rx="6" :fill="d.color" />
        <text :x="165 + i * 150" :y="275" text-anchor="middle" font-size="13" fill="#cbd5e1">{{ d.name }}</text>
        <text :x="165 + i * 150" :y="250 - d.rate * 1.8 - 8" text-anchor="middle" font-size="12" fill="#fbbf24">{{ d.rate.toFixed(0) }}%</text>
      </g>
      <text x="340" y="308" text-anchor="middle" font-size="13" fill="#93c5fd">
        命中率最高：{{ best.name }}（{{ best.rate.toFixed(0) }}%）
      </text>
    </svg>

    <div class="table">
      <div v-for="d in data" :key="'r' + d.name" class="row">
        <b>{{ d.name }}</b>
        <span>投中 {{ d.made }} / 投篮 {{ d.total }}</span>
        <span>{{ d.made }} ÷ {{ d.total }} × 100% = {{ d.rate.toFixed(0) }}%</span>
      </div>
    </div>

    <div class="sliders">
      <label><span>总人数 = {{ pass }}</span><input v-model.number="pass" type="range" min="20" max="100" step="10" /></label>
      <label><span>达标率 = {{ passRate }}%</span><input v-model.number="passRate" type="range" min="50" max="100" step="5" /></label>
    </div>
    <div class="formula">{{ pass }} × {{ passRate }}% = {{ passCount }}（人达标）</div>

    <p class="note">
      命中率 = 投中次数 ÷ 投篮次数 × 100%；达标率 = 达标人数 ÷ 总人数 × 100%。比较命中率时，不能只看投中次数。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.table { display: grid; gap: 6px; margin-top: 10px; }
.row { display: grid; grid-template-columns: 80px 1fr 1.6fr; gap: 8px; background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 7px 10px; font-size: 12px; color: #cbd5e1; }
.row b { color: #93c5fd; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 140px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
