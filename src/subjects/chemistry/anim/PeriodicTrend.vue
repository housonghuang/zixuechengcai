<script setup lang="ts">
import { computed, ref } from 'vue'

type Mode = 'radius' | 'metal' | 'nonmetal'

const groups = ['ⅠA', 'ⅡA', 'ⅢA', 'ⅣA', 'ⅤA', 'ⅥA', 'ⅦA']
const periods = ['2', '3', '4']
const rows = [
  ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'],
  ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'],
  ['K', 'Ca', 'Ga', 'Ge', 'As', 'Se', 'Br']
]

const mode = ref<Mode>('radius')

const info = computed(() => {
  if (mode.value === 'radius') {
    return {
      name: '原子半径',
      row: '同周期从左到右：逐渐减小 →',
      col: '同主族从上到下：逐渐增大 ↓'
    }
  }
  if (mode.value === 'metal') {
    return {
      name: '金属性',
      row: '同周期从左到右：逐渐减弱 →',
      col: '同主族从上到下：逐渐增强 ↓'
    }
  }
  return {
    name: '非金属性',
    row: '同周期从左到右：逐渐增强 →',
    col: '同主族从上到下：逐渐减弱 ↓'
  }
})

function cellStyle(ci: number, ri: number) {
  let a = 0
  if (mode.value === 'nonmetal') {
    a = 0.12 + ci * 0.085 - (2 - ri) * 0.03
  } else {
    a = 0.72 - ci * 0.08 + (2 - ri) * 0.05
  }
  a = Math.max(0.08, Math.min(0.85, a))
  return {
    background: `rgba(96, 165, 250, ${a.toFixed(2)})`,
    animationDelay: `${((ri * 7 + ci) * 0.02).toFixed(2)}s`
  }
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">元素周期律</span>
      <span class="sub">点击切换递变规律</span>
    </div>

    <div class="modes">
      <button :class="{ on: mode === 'radius' }" @click="mode = 'radius'">原子半径</button>
      <button :class="{ on: mode === 'metal' }" @click="mode = 'metal'">金属性</button>
      <button :class="{ on: mode === 'nonmetal' }" @click="mode = 'nonmetal'">非金属性</button>
    </div>

    <div class="trend-row">{{ info.row }}</div>

    <div class="board">
      <div class="grid" :key="mode">
        <div class="corner"></div>
        <div v-for="g in groups" :key="g" class="gh">{{ g }}</div>
        <template v-for="(row, ri) in rows" :key="periods[ri]">
          <div class="rh">{{ periods[ri] }}</div>
          <div
            v-for="(el, ci) in row"
            :key="el"
            class="cell"
            :style="cellStyle(ci, ri)"
          >
            {{ el }}
          </div>
        </template>
      </div>
      <div class="trend-col">{{ info.col }}</div>
    </div>

    <p class="note">
      当前显示：<b>{{ info.name }}</b
      >。比较半径时先看电子层数；电子层结构相同时，核电荷数越大半径越小。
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
.trend-row {
  text-align: center;
  font-size: 12.5px;
  color: #fbbf24;
  margin-bottom: 8px;
}
.board {
  display: flex;
  gap: 10px;
  align-items: stretch;
}
.grid {
  flex: 1;
  display: grid;
  grid-template-columns: 40px repeat(7, 1fr);
  gap: 5px;
}
.corner,
.gh,
.rh {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #94a3b8;
  font-weight: 700;
}
.rh {
  color: #60a5fa;
}
.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border-radius: 8px;
  color: #f8fafc;
  font-size: 13px;
  font-weight: 700;
  animation: pop 0.35s ease both;
}
@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
.trend-col {
  writing-mode: vertical-rl;
  font-size: 12px;
  color: #fbbf24;
  display: flex;
  align-items: center;
  justify-content: center;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 12px 0 0;
  line-height: 1.7;
}
</style>
