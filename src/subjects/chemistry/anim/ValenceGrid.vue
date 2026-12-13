<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'h' | 'v'>('h')

const cols = ['单质', '氧化物', '氢氧化物', '盐']
const rows = [
  { v: '+3', color: '#d97706', cells: ['—', 'Fe₂O₃', 'Fe(OH)₃', 'FeCl₃ / Fe₂(SO₄)₃'] },
  { v: '+2', color: '#16a34a', cells: ['—', 'FeO', 'Fe(OH)₂', 'FeCl₂ / FeSO₄'] },
  { v: '0', color: '#2563eb', cells: ['Fe', '—', '—', '—'] }
]
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">铁的价类二维图</span>
      <span class="sub">横着走 = 酸碱盐，竖着走 = 氧化还原</span>
    </div>

    <div class="modes">
      <button :class="{ on: mode === 'h' }" @click="mode = 'h'">横向：类别通性</button>
      <button :class="{ on: mode === 'v' }" @click="mode = 'v'">纵向：氧化还原</button>
    </div>

    <table class="grid" :class="mode">
      <thead>
        <tr>
          <th class="corner">价态 \\ 类别</th>
          <th v-for="(c, i) in cols" :key="c" :style="{ animationDelay: i * 0.08 + 's' }">
            {{ c }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(r, ri) in rows"
          :key="r.v"
          :class="'valence-' + r.v.replace('+', 'p')"
        >
          <th :style="{ background: r.color }">{{ r.v }}</th>
          <td
            v-for="(cell, ci) in r.cells"
            :key="ci"
            :class="{ empty: cell === '—' }"
            :style="{ animationDelay: (ri * 4 + ci) * 0.05 + 's' }"
          >
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </table>

    <div class="caption">
      <template v-if="mode === 'h'">
        横向：<b>氧化物、氢氧化物、盐</b>与酸 / 碱反应，<b>化合价不变</b>。例如 Fe₂O₃ + 6HCl = 2FeCl₃ + 3H₂O。
      </template>
      <template v-else>
        纵向：<b>同种元素不同价态</b>之间的转化，属于<b>氧化还原反应</b>。例如 2FeCl₃ + Fe = 3FeCl₂。
      </template>
    </div>

    <p class="note">
      Fe₃O₄ 是纯净物（FeO·Fe₂O₃），同时含 +2 和 +3；Fe 不与碱反应，Al 才与碱反应。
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
  margin-bottom: 10px;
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
.modes {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.modes button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12.5px;
  cursor: pointer;
  transition: 0.2s;
}
.modes button:hover {
  border-color: #3b82f6;
}
.modes button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.grid {
  width: 100%;
  border-collapse: separate;
  border-spacing: 5px;
  font-size: 12.5px;
}
.grid th {
  color: #e2e8f0;
  font-weight: 700;
  padding: 8px 6px;
  border-radius: 8px;
  background: #0b1220;
}
.grid .corner {
  color: #64748b;
  font-size: 11px;
  font-weight: 400;
}
.grid td {
  text-align: center;
  padding: 12px 8px;
  border-radius: 8px;
  background: #0b1220;
  border: 1px solid #1e293b;
  color: #cbd5e1;
}
.grid td.empty {
  color: #334155;
}
.grid.h tbody td {
  animation: glowH 0.45s ease both;
}
.grid.v tbody td {
  animation: glowV 0.45s ease both;
}
@keyframes glowH {
  from {
    border-color: #1e293b;
  }
  to {
    border-color: #3b82f6;
    box-shadow: inset 0 0 12px rgba(59, 130, 246, 0.18);
  }
}
@keyframes glowV {
  from {
    border-color: #1e293b;
  }
  to {
    border-color: #f59e0b;
    box-shadow: inset 0 0 12px rgba(245, 158, 11, 0.18);
  }
}
.caption {
  margin-top: 12px;
  background: #0b1220;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.8;
  color: #cbd5e1;
}
.caption b {
  color: #fbbf24;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
