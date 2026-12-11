<script setup lang="ts">
import { computed, ref } from 'vue'

const stage = ref(0)

const hPos = computed(() => (stage.value >= 2 ? { x: 288, y: 214 } : { x: 150, y: 214 }))
const ohPos = computed(() => (stage.value >= 2 ? { x: 352, y: 214 } : { x: 490, y: 214 }))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">离子方程式：拆与不拆</span>
      <span class="sub">HCl + NaOH</span>
    </div>

    <svg viewBox="0 0 640 340" role="img" aria-label="离子方程式拆与不拆">
      <!-- 分子 -->
      <g v-if="stage === 0">
        <rect x="90" y="96" width="120" height="56" rx="12" fill="#1e293b" stroke="#3b82f6" stroke-width="2" />
        <text x="150" y="130" text-anchor="middle" font-size="20" fill="#bfdbfe">HCl</text>
        <rect x="430" y="96" width="120" height="56" rx="12" fill="#1e293b" stroke="#3b82f6" stroke-width="2" />
        <text x="490" y="130" text-anchor="middle" font-size="20" fill="#bfdbfe">NaOH</text>
        <text x="320" y="130" text-anchor="middle" font-size="22" fill="#64748b">+</text>
      </g>

      <!-- 离子 -->
      <g v-if="stage >= 1">
        <g :transform="`translate(${hPos.x},${hPos.y})`" style="transition: transform 0.6s ease">
          <circle r="27" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <text text-anchor="middle" dominant-baseline="central" font-size="16" fill="#fff">H⁺</text>
        </g>
        <g transform="translate(240,214)">
          <circle r="27" fill="#334155" stroke="#94a3b8" stroke-width="2" />
          <text text-anchor="middle" dominant-baseline="central" font-size="16" fill="#e2e8f0">Cl⁻</text>
        </g>
        <g transform="translate(400,214)">
          <circle r="27" fill="#334155" stroke="#94a3b8" stroke-width="2" />
          <text text-anchor="middle" dominant-baseline="central" font-size="16" fill="#e2e8f0">Na⁺</text>
        </g>
        <g :transform="`translate(${ohPos.x},${ohPos.y})`" style="transition: transform 0.6s ease">
          <circle r="27" fill="#9a3412" stroke="#fdba74" stroke-width="2" />
          <text text-anchor="middle" dominant-baseline="central" font-size="16" fill="#fff">OH⁻</text>
        </g>
      </g>

      <!-- 生成水 -->
      <g v-if="stage >= 2">
        <rect x="280" y="66" width="80" height="44" rx="10" fill="#0b1220" stroke="#22d3ee" stroke-width="2" />
        <text x="320" y="94" text-anchor="middle" font-size="18" fill="#a5f3fc">H₂O</text>
        <line x1="294" y1="110" x2="294" y2="188" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4 4" />
        <line x1="346" y1="110" x2="346" y2="188" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4 4" />
      </g>

      <g v-if="stage >= 2">
        <text x="240" y="268" text-anchor="middle" font-size="11" fill="#64748b">旁观离子</text>
        <text x="400" y="268" text-anchor="middle" font-size="11" fill="#64748b">旁观离子</text>
      </g>

      <text x="320" y="318" text-anchor="middle" font-size="13" fill="#fbbf24">
        {{ stage === 0 ? '① 写出化学方程式' : stage === 1 ? '② 拆成离子' : '③ 删去旁观离子，得到净离子方程式' }}
      </text>
    </svg>

    <div class="eqbox">
      <div v-if="stage === 0">HCl + NaOH = NaCl + H₂O</div>
      <div v-else-if="stage === 1">H⁺ + Cl⁻ + Na⁺ + OH⁻</div>
      <div v-else class="net">H⁺ + OH⁻ = H₂O</div>
    </div>

    <div class="controls">
      <button class="btn" :disabled="stage >= 1" @click="stage = 1">① 拆成离子</button>
      <button class="btn" :disabled="stage !== 1" @click="stage = 2">② 结合成水</button>
      <button class="btn ghost" @click="stage = 0">重置</button>
    </div>

    <p class="note">
      强酸、强碱、可溶性盐要拆；水、沉淀、气体、弱电解质不拆。Na⁺ 和 Cl⁻ 没有参加反应，是旁观离子。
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
.eqbox {
  margin-top: 12px;
  background: #0b1220;
  border: 1px solid #1e3a8a;
  border-radius: 10px;
  padding: 12px 16px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  color: #7dd3fc;
}
.eqbox .net {
  color: #fbbf24;
  font-weight: 700;
}
.controls {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.btn {
  appearance: none;
  border: 0;
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 13px;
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
  opacity: 0.5;
  cursor: default;
}
.btn.ghost {
  background: #334155;
  color: #cbd5e1;
}
.btn.ghost:hover {
  background: #475569;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
