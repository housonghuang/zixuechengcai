<script setup lang="ts">
import { computed, ref } from 'vue'

const front = ref(48)
const rear = ref(16)
const wheelR = ref(0.3)
const pedals = ref(5)

const ratio = computed(() => front.value / rear.value)
const wheelC = computed(() => 2 * 3.14 * wheelR.value)
const perPedal = computed(() => wheelC.value * ratio.value)
const total = computed(() => perPedal.value * pedals.value)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">自行车里的数学</span>
      <span class="sub">齿数比 = 转速比，车轮周长决定前进距离</span>
    </div>

    <svg viewBox="0 0 640 300" role="img" aria-label="自行车齿轮">
      <circle cx="180" cy="150" r="80" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="3" />
      <circle cx="180" cy="150" r="20" fill="#3b82f6" />
      <text x="180" y="45" text-anchor="middle" font-size="13" fill="#93c5fd">前齿轮 {{ front }} 齿</text>

      <circle cx="450" cy="150" r="48" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="3" />
      <circle cx="450" cy="150" r="14" fill="#f59e0b" />
      <text x="450" y="45" text-anchor="middle" font-size="13" fill="#fbbf24">后齿轮 {{ rear }} 齿</text>

      <line x1="180" y1="70" x2="450" y2="70" stroke="#475569" stroke-dasharray="6 4" />
      <text x="315" y="55" text-anchor="middle" font-size="13" fill="#94a3b8">链条</text>

      <text x="320" y="255" text-anchor="middle" font-size="15" fill="#93c5fd">
        前齿轮转 1 圈，后轮转 {{ ratio.toFixed(2) }} 圈
      </text>
      <text x="320" y="282" text-anchor="middle" font-size="14" fill="#fbbf24">
        车轮周长 {{ wheelC.toFixed(3) }} 米，前进 {{ perPedal.toFixed(2) }} 米
      </text>
    </svg>

    <div class="readout">
      <span>前齿轮 = {{ front }} 齿</span>
      <span>后齿轮 = {{ rear }} 齿</span>
      <span>齿数比 = {{ ratio.toFixed(2) }}</span>
      <span>车轮周长 = {{ wheelC.toFixed(3) }} 米</span>
    </div>

    <div class="sliders">
      <label><span>前齿轮齿数 = {{ front }}</span><input v-model.number="front" type="range" min="32" max="52" step="4" /></label>
      <label><span>后齿轮齿数 = {{ rear }}</span><input v-model.number="rear" type="range" min="11" max="28" step="1" /></label>
      <label><span>车轮半径 = {{ wheelR }} 米</span><input v-model.number="wheelR" type="range" min="0.25" max="0.4" step="0.01" /></label>
      <label><span>脚踏圈数 = {{ pedals }}</span><input v-model.number="pedals" type="range" min="1" max="20" step="1" /></label>
    </div>

    <div class="formula">前进路程 = 车轮周长 × 齿数比 × 脚踏圈数 = {{ wheelC.toFixed(3) }} × {{ ratio.toFixed(2) }} × {{ pedals }} = {{ total.toFixed(2) }} 米</div>

    <p class="note">
      前齿轮齿数 ÷ 后齿轮齿数 = 后轮转数；车轮转一圈前进的距离等于车轮周长 2πr。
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
.sliders label { display: grid; grid-template-columns: 170px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 13px; color: #fbbf24; line-height: 1.7; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
