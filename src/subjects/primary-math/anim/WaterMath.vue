<script setup lang="ts">
import { computed, ref } from 'vue'

const total = ref(4)
const data = [
  { name: '洗澡', pct: 30, color: '#3b82f6' },
  { name: '洗衣', pct: 22, color: '#f59e0b' },
  { name: '做饭', pct: 18, color: '#22c55e' },
  { name: '冲厕', pct: 20, color: '#a855f7' },
  { name: '其他', pct: 10, color: '#64748b' }
]
const sum = computed(() => data.reduce((n, d) => n + d.pct, 0))
const maxItem = computed(() => data.reduce((a, b) => (b.pct > a.pct ? b : a)))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">水是生命之源</span>
      <span class="sub">用百分数分析家庭用水，提出节水建议</span>
    </div>

    <svg viewBox="0 0 640 280" role="img" aria-label="家庭用水统计">
      <text x="80" y="35" font-size="13" fill="#94a3b8">家庭一周用水：{{ total }} 吨</text>
      <rect x="80" y="60" width="480" height="70" rx="10" fill="#0b1220" stroke="#334155" />
      <g v-for="(d, i) in data" :key="d.name">
        <rect
          :x="80 + (480 * data.slice(0, i).reduce((n, x) => n + x.pct, 0)) / 100"
          y="60"
          :width="(480 * d.pct) / 100"
          height="70"
          :fill="d.color"
        />
      </g>
      <g v-for="(d, i) in data" :key="'l' + d.name">
        <rect x="80" :y="160 + i * 22" width="14" height="14" rx="3" :fill="d.color" />
        <text x="102" :y="172 + i * 22" font-size="13" fill="#cbd5e1">
          {{ d.name }} {{ d.pct }}% · {{ ((total * d.pct) / 100).toFixed(2) }} 吨
        </text>
      </g>
      <text x="80" y="272" font-size="12" fill="#94a3b8">各项百分比之和 = {{ sum }}%；用水最多的是{{ maxItem.name }}。</text>
    </svg>

    <div class="formula">{{ total }} × 30% = {{ (total * 0.3).toFixed(2) }} 吨（洗澡用水）</div>

    <div class="sliders">
      <label><span>一周总用水 = {{ total }} 吨</span><input v-model.number="total" type="range" min="1" max="10" step="1" /></label>
    </div>

    <div class="tips">
      <span>用洗菜水浇花</span>
      <span>缩短洗澡时间</span>
      <span>及时关水龙头</span>
      <span>洗衣水冲厕</span>
    </div>

    <p class="note">
      先调查并记录用水数据，再计算各项用水占家庭总用水量的百分比，找出用水最多的项目，最后提出具体、可操作的节水建议。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 160px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.tips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.tips span { background: #0b1220; border: 1px solid #334155; border-radius: 999px; padding: 4px 11px; font-size: 12px; color: #93c5fd; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
