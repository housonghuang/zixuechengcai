<script setup lang="ts">
import { computed, ref } from 'vue'

const k = 100
const F = ref(4)
const x = computed(() => F.value / k)

const BASE = 80
const springLen = computed(() => BASE + x.value * 800)
const bottom = computed(() => 40 + springLen.value)

const coils = computed(() => {
  const top = 40
  const len = springLen.value
  const n = 8
  const pts: string[] = []
  for (let i = 0; i <= n * 2; i++) {
    const yy = top + (len * i) / (n * 2)
    const xx = 320 + (i % 2 === 0 ? 14 : -14)
    pts.push(`${i === 0 ? 'M' : 'L'} ${xx} ${yy}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">胡克定律 · F-x 图像</span>
      <span class="sub">F = kx，劲度系数 k = {{ k }} N/m</span>
    </div>

    <svg viewBox="0 0 640 340" role="img" aria-label="胡克定律">
      <line x1="280" y1="40" x2="360" y2="40" stroke="#94a3b8" stroke-width="5" />
      <path :d="coils" fill="none" stroke="#60a5fa" stroke-width="3" />
      <line x1="320" :y1="bottom" x2="320" :y2="bottom + 24" stroke="#94a3b8" stroke-width="2" />
      <rect :x="290" :y="bottom + 24" width="60" height="34" rx="4" fill="#334155" stroke="#94a3b8" />
      <text x="320" :y="bottom + 47" text-anchor="middle" font-size="12" fill="#e2e8f0">F</text>

      <text x="470" y="90" font-size="13" fill="#94a3b8">F = {{ F.toFixed(1) }} N</text>
      <text x="470" y="116" font-size="13" fill="#94a3b8">x = {{ (x * 100).toFixed(1) }} cm</text>
      <text x="470" y="142" font-size="13" fill="#86efac">k = F / x = {{ k }} N/m</text>

      <!-- F-x 小图 -->
      <g transform="translate(460,180)">
        <line x1="0" y1="100" x2="120" y2="100" stroke="#475569" />
        <line x1="0" y1="100" x2="0" y2="0" stroke="#475569" />
        <line x1="0" y1="100" :x2="x * 1000" :y2="100 - F * 8" stroke="#fbbf24" stroke-width="3" />
        <circle :cx="x * 1000" :cy="100 - F * 8" r="4" fill="#fbbf24" />
        <text x="124" y="104" font-size="9" fill="#64748b">x</text>
        <text x="-16" y="8" font-size="9" fill="#64748b">F</text>
      </g>
    </svg>

    <div class="sliders">
      <label>
        <span>拉力 F = {{ F.toFixed(1) }} N</span>
        <input v-model.number="F" type="range" min="0" max="10" step="0.5" />
      </label>
    </div>

    <p class="note">
      F-x 图像是一条过原点的直线，斜率等于劲度系数 k。实验时不能超过弹簧的弹性限度。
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
  font-family: Consolas, 'Courier New', monospace;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
