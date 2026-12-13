<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

const stages = [
  { color: '#f8fafc', pcolor: '#e2e8f0', label: '① 白色沉淀  Fe(OH)₂', eq: 'FeCl₂ + 2NaOH = Fe(OH)₂↓ + 2NaCl' },
  { color: '#7f9a8e', pcolor: '#8aa79a', label: '② 部分氧化 → 灰绿色', eq: '4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃（部分）' },
  { color: '#a0522d', pcolor: '#b45309', label: '③ 完全氧化 → 红褐色 Fe(OH)₃', eq: '4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃' }
]

const idx = ref(-1)
const running = ref(false)
let timers: number[] = []

const liquidColor = computed(() => (idx.value >= 0 ? stages[idx.value].color : '#f8fafc'))
const particleColor = computed(() => (idx.value >= 0 ? stages[idx.value].pcolor : '#e2e8f0'))
const label = computed(() =>
  idx.value >= 0 ? stages[idx.value].label : '点击“播放”观察颜色变化'
)
const eqText = computed(() =>
  idx.value >= 0 ? stages[idx.value].eq : 'FeCl₂ + 2NaOH = Fe(OH)₂↓ + 2NaCl'
)

function play() {
  if (running.value) return
  running.value = true
  idx.value = 0
  timers.push(window.setTimeout(() => (idx.value = 1), 1400))
  timers.push(
    window.setTimeout(() => {
      idx.value = 2
      running.value = false
    }, 3000)
  )
}

function reset() {
  timers.forEach((t) => clearTimeout(t))
  timers = []
  running.value = false
  idx.value = -1
}

onUnmounted(reset)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">Fe(OH)₂ 被氧化</span>
      <span class="sub">白 → 灰绿 → 红褐</span>
    </div>

    <svg class="beaker" viewBox="0 0 640 320" role="img" aria-label="氢氧化亚铁变色">
      <path
        class="glass-outline"
        d="M 220 60 L 220 240 Q 220 270 250 270 L 390 270 Q 420 270 420 240 L 420 60"
        fill="none"
        stroke="#94a3b8"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect
        class="liquid"
        x="230"
        y="150"
        width="180"
        height="110"
        rx="6"
        :fill="liquidColor"
        style="transition: fill 1.2s ease"
      />
      <line x1="230" y1="150" x2="410" y2="150" stroke="#cbd5e1" stroke-width="2" />
      <g opacity="0.85">
        <circle class="particle" cx="280" cy="220" r="5" :fill="particleColor" style="transition: fill 1.2s" />
        <circle class="particle" cx="320" cy="235" r="6" :fill="particleColor" style="transition: fill 1.2s" />
        <circle class="particle" cx="360" cy="215" r="5" :fill="particleColor" style="transition: fill 1.2s" />
        <circle class="particle" cx="300" cy="200" r="4" :fill="particleColor" style="transition: fill 1.2s" />
        <circle class="particle" cx="345" cy="195" r="4" :fill="particleColor" style="transition: fill 1.2s" />
        <circle class="particle" cx="255" cy="240" r="4" :fill="particleColor" style="transition: fill 1.2s" />
        <circle class="particle" cx="390" cy="240" r="4" :fill="particleColor" style="transition: fill 1.2s" />
      </g>
      <text x="320" y="105" text-anchor="middle" font-size="14" fill="#94a3b8">
        FeCl₂ 溶液 + NaOH
      </text>
    </svg>

    <div class="stage-label">{{ label }}</div>

    <div class="controls">
      <button class="btn" :disabled="running" @click="play">▶ 播放</button>
      <button class="btn ghost" @click="reset">重置</button>
    </div>

    <div class="eq">{{ eqText }}</div>

    <p class="note">
      制备 Fe(OH)₂ 必须<b>隔绝氧气</b>：煮沸除氧、液面覆油、长滴管深入液面下加碱。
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
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  padding: 4px;
}
.stage-label {
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: #fbbf24;
  margin-top: 8px;
  min-height: 22px;
}
.controls {
  margin-top: 6px;
}
.btn {
  appearance: none;
  border: 0;
  border-radius: 10px;
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  background: #3b82f6;
  color: #fff;
  transition: 0.2s;
}
.btn:hover:not(:disabled) {
  background: #2563eb;
}
.btn:disabled {
  opacity: 0.6;
  cursor: default;
}
.btn.ghost {
  background: #334155;
  color: #cbd5e1;
  margin-left: 8px;
}
.btn.ghost:hover {
  background: #475569;
}
.eq {
  margin-top: 12px;
  background: #0b1220;
  border: 1px solid #1e3a8a;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.9;
  font-family: Consolas, 'Courier New', monospace;
  color: #7dd3fc;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
