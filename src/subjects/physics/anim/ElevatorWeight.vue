<script setup lang="ts">
import { computed, ref } from 'vue'

const mass = ref(60)
const accel = ref(2)
const dir = ref<'up' | 'down'>('up')

const G = 9.8
const mg = computed(() => mass.value * G)
const normal = computed(() =>
  dir.value === 'up' ? mass.value * (G + accel.value) : mass.value * (G - accel.value)
)
const state = computed(() => {
  if (accel.value === 0) return '平衡'
  return dir.value === 'up' ? '超重' : '失重'
})
const stateClass = computed(() =>
  accel.value === 0 ? 'normal' : dir.value === 'up' ? 'over' : 'under'
)

function setDir(d: 'up' | 'down') {
  dir.value = d
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">超重与失重</span>
      <span class="sub">视重 = 支持力 N，不是重力变化</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="超重与失重">
      <!-- 电梯 -->
      <rect x="230" y="40" width="180" height="230" rx="10" fill="#0b1220" stroke="#94a3b8" stroke-width="3" />
      <line x1="320" y1="40" x2="320" y2="14" stroke="#94a3b8" stroke-width="3" />

      <!-- 人 -->
      <circle cx="320" cy="120" r="16" fill="#60a5fa" />
      <line x1="320" y1="136" x2="320" y2="190" stroke="#60a5fa" stroke-width="6" />
      <line x1="320" y1="150" x2="292" y2="176" stroke="#60a5fa" stroke-width="5" />
      <line x1="320" y1="150" x2="348" y2="176" stroke="#60a5fa" stroke-width="5" />
      <line x1="320" y1="190" x2="298" y2="228" stroke="#60a5fa" stroke-width="5" />
      <line x1="320" y1="190" x2="342" y2="228" stroke="#60a5fa" stroke-width="5" />

      <!-- 体重计 -->
      <rect x="278" y="232" width="84" height="22" rx="5" fill="#334155" />
      <text x="320" y="247" text-anchor="middle" font-size="11" fill="#e2e8f0">
        {{ normal.toFixed(0) }} N
      </text>

      <!-- 加速度箭头 -->
      <line
        x1="470"
        y1="150"
        x2="470"
        :y2="dir === 'up' ? 100 : 200"
        stroke="#fbbf24"
        stroke-width="4"
        marker-end="url(#au)"
      />
      <defs>
        <marker id="au" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
        </marker>
      </defs>
      <text x="470" y="86" text-anchor="middle" font-size="12" fill="#fbbf24">a</text>

      <text x="320" y="300" text-anchor="middle" font-size="13" font-weight="700" :class="stateClass">
        {{ state }}：N = {{ normal.toFixed(1) }} N，mg = {{ mg.toFixed(1) }} N
      </text>
    </svg>

    <div class="modes">
      <button :class="{ on: dir === 'up' }" @click="setDir('up')">加速度向上</button>
      <button :class="{ on: dir === 'down' }" @click="setDir('down')">加速度向下</button>
    </div>

    <div class="sliders">
      <label>
        <span>质量 m = {{ mass }} kg</span>
        <input v-model.number="mass" type="range" min="40" max="100" step="5" />
      </label>
      <label>
        <span>加速度 a = {{ accel.toFixed(1) }} m/s²</span>
        <input v-model.number="accel" type="range" min="0" max="5" step="0.5" />
      </label>
    </div>

    <p class="note">
      加速度向上 → 超重（N &gt; mg）；加速度向下 → 失重（N &lt; mg）；a = 0 时 N = mg。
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
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.modes {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.modes button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12.5px;
  cursor: pointer;
}
.modes button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.over {
  fill: #fca5a5;
}
.under {
  fill: #86efac;
}
.normal {
  fill: #cbd5e1;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
