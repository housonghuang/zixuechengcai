<script setup lang="ts">
import { computed, ref } from 'vue'

interface Vehicle {
  v0: number
  a: number
  color: string
  name: string
}

interface Case {
  id: string
  name: string
  gap: number
  rear: Vehicle
  front: Vehicle
  result: string
}

const cases: Case[] = [
  {
    id: 'accel',
    name: '加速追匀速',
    gap: 5,
    rear: { v0: 0, a: 2, color: '#60a5fa', name: '后车（加速）' },
    front: { v0: 8, a: 0, color: '#f472b6', name: '前车（匀速）' },
    result: '速度相等时距离最大 21 m，之后后车追上'
  },
  {
    id: 'uniform-accel',
    name: '匀速追加速',
    gap: 20,
    rear: { v0: 10, a: 0, color: '#60a5fa', name: '后车（匀速）' },
    front: { v0: 4, a: 1, color: '#f472b6', name: '前车（加速）' },
    result: '速度相等时距离最小 2 m，追不上'
  },
  {
    id: 'decel',
    name: '减速追匀速',
    gap: 30,
    rear: { v0: 20, a: -2, color: '#60a5fa', name: '后车（减速）' },
    front: { v0: 10, a: 0, color: '#f472b6', name: '前车（匀速）' },
    result: '速度相等时距离最小 5 m，追不上'
  },
  {
    id: 'uniform-decel',
    name: '匀速追减速',
    gap: 10,
    rear: { v0: 10, a: 0, color: '#60a5fa', name: '后车（匀速）' },
    front: { v0: 20, a: -2, color: '#f472b6', name: '前车（减速）' },
    result: '前车 10 s 停止，后车约 11 s 追上'
  }
]

const selected = ref(cases[0])
const T = 12

function vAt(v: Vehicle, t: number) {
  return Math.max(0, v.v0 + v.a * t)
}

const px = (t: number) => 54 + (t / T) * 520
const py = (v: number) => 270 - (v / 22) * 230

const rearPath = computed(() =>
  Array.from({ length: 121 }, (_, i) => {
    const t = (T * i) / 120
    return `${i === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${py(vAt(selected.value.rear, t)).toFixed(1)}`
  }).join(' ')
)
const frontPath = computed(() =>
  Array.from({ length: 121 }, (_, i) => {
    const t = (T * i) / 120
    return `${i === 0 ? 'M' : 'L'} ${px(t).toFixed(1)} ${py(vAt(selected.value.front, t)).toFixed(1)}`
  }).join(' ')
)

const criticalT = computed(() => {
  for (let i = 0; i <= 1200; i++) {
    const t = (T * i) / 1200
    if (Math.abs(vAt(selected.value.rear, t) - vAt(selected.value.front, t)) < 0.05) return t
  }
  return null
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">追及问题 · 四类情形</span>
      <span class="sub">v-t 图像交点 = 速度相等</span>
    </div>

    <div class="tabs">
      <button
        v-for="c in cases"
        :key="c.id"
        :class="{ on: c.id === selected.id }"
        @click="selected = c"
      >
        {{ c.name }}
      </button>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="追及问题图像">
      <line x1="54" :y1="py(0)" x2="580" :y2="py(0)" stroke="#475569" stroke-width="1.5" />
      <line :x1="px(0)" y1="30" :x2="px(0)" y2="282" stroke="#475569" stroke-width="1.5" />
      <text x="590" :y="py(0) + 4" font-size="11" fill="#94a3b8">t/s</text>
      <text :x="px(0) - 8" y="28" font-size="11" fill="#94a3b8" text-anchor="end">v/(m·s⁻¹)</text>

      <path :d="rearPath" fill="none" :stroke="selected.rear.color" stroke-width="3" />
      <path :d="frontPath" fill="none" :stroke="selected.front.color" stroke-width="3" />

      <g v-if="criticalT !== null">
        <line
          :x1="px(criticalT)"
          y1="40"
          :x2="px(criticalT)"
          :y2="py(0)"
          stroke="#fbbf24"
          stroke-width="1.5"
          stroke-dasharray="4 4"
        />
        <circle :cx="px(criticalT)" :cy="py(vAt(selected.rear, criticalT))" r="5" fill="#fbbf24" />
        <text :x="px(criticalT)" y="34" text-anchor="middle" font-size="10" fill="#fbbf24">
          t = {{ criticalT.toFixed(1) }} s
        </text>
      </g>

      <text x="320" y="304" text-anchor="middle" font-size="12" fill="#fbbf24">
        {{ selected.result }}
      </text>
    </svg>

    <div class="legend">
      <span><i :style="{ background: selected.rear.color }"></i>{{ selected.rear.name }}</span>
      <span><i :style="{ background: selected.front.color }"></i>{{ selected.front.name }}</span>
      <span>初始间距 {{ selected.gap }} m</span>
    </div>

    <p class="note">
      两图线交点处速度相等，是距离出现极值的临界点。加速追匀速此时距离最大；匀速追加速、减速追匀速此时距离最小。
    </p>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.legend {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 8px;
  font-size: 11.5px;
  color: #94a3b8;
}
.legend i {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  margin-right: 5px;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
