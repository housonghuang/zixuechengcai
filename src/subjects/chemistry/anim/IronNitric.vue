<script setup lang="ts">
import { ref } from 'vue'

const playing = ref(false)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">铁与稀硝酸：看“量”定产物</span>
      <span class="sub">Fe + HNO₃(稀)</span>
    </div>

    <svg viewBox="0 0 640 340" :class="{ playing }" role="img" aria-label="铁与稀硝酸的量">
      <!-- 左：硝酸过量 -->
      <path d="M110 80 L110 250 Q110 274 134 274 L246 274 Q270 274 270 250 L270 80" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
      <rect class="liquid left" x="118" y="160" width="144" height="106" rx="4" fill="#dbeafe" />
      <g class="bubbles">
        <circle class="bub" cx="160" cy="230" r="4" fill="#e2e8f0" style="animation-delay: 0s" />
        <circle class="bub" cx="190" cy="240" r="3" fill="#e2e8f0" style="animation-delay: 0.25s" />
        <circle class="bub" cx="220" cy="232" r="4" fill="#e2e8f0" style="animation-delay: 0.5s" />
      </g>
      <text x="190" y="300" text-anchor="middle" font-size="12.5" fill="#cbd5e1">硝酸过量</text>
      <text x="190" y="318" text-anchor="middle" font-size="11.5" fill="#fbbf24">Fe³⁺（黄色）</text>

      <!-- 右：铁过量 -->
      <path d="M370 80 L370 250 Q370 274 394 274 L506 274 Q530 274 530 250 L530 80" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
      <rect class="liquid right" x="378" y="160" width="144" height="106" rx="4" fill="#dbeafe" />
      <g class="bubbles">
        <circle class="bub" cx="420" cy="228" r="4" fill="#e2e8f0" style="animation-delay: 0.15s" />
        <circle class="bub" cx="450" cy="240" r="3" fill="#e2e8f0" style="animation-delay: 0.4s" />
        <circle class="bub" cx="480" cy="230" r="4" fill="#e2e8f0" style="animation-delay: 0.65s" />
      </g>
      <!-- 过量铁粉 -->
      <g class="iron" fill="#94a3b8" stroke="#475569" stroke-width="1.5">
        <circle cx="400" cy="262" r="6" />
        <circle cx="420" cy="266" r="5" />
        <circle cx="440" cy="263" r="6" />
        <circle cx="460" cy="267" r="5" />
        <circle cx="480" cy="263" r="6" />
        <circle cx="500" cy="266" r="5" />
      </g>
      <text x="450" y="300" text-anchor="middle" font-size="12.5" fill="#cbd5e1">铁过量</text>
      <text x="450" y="318" text-anchor="middle" font-size="11.5" fill="#86efac">Fe²⁺（浅绿色）</text>
    </svg>

    <div class="controls">
      <button class="btn" @click="playing = !playing">{{ playing ? '重置' : '▶ 演示反应' }}</button>
    </div>

    <div class="eqs">
      <div>酸过量：Fe + 4HNO₃ = Fe(NO₃)₃ + NO↑ + 2H₂O</div>
      <div>铁过量：3Fe + 8HNO₃ = 3Fe(NO₃)₂ + 2NO↑ + 4H₂O</div>
    </div>

    <p class="note">
      本质：铁过量时，生成的 Fe³⁺ 会被过量的 Fe 还原为 Fe²⁺。所以产物取决于“谁过量”。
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
.liquid {
  transition: fill 1.4s ease;
}
.playing .liquid.left {
  fill: #fde047;
}
.playing .liquid.right {
  fill: #86efac;
}
.bub {
  opacity: 0;
}
.playing .bub {
  animation: rise 1.4s ease-in infinite;
}
@keyframes rise {
  0% {
    transform: translateY(0);
    opacity: 0.85;
  }
  100% {
    transform: translateY(-70px);
    opacity: 0;
  }
}
.iron {
  opacity: 0;
  transition: opacity 0.6s;
}
.playing .iron {
  opacity: 1;
}
.controls {
  margin-top: 10px;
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
.btn:hover {
  background: #2563eb;
}
.eqs {
  margin-top: 12px;
  background: #0b1220;
  border-radius: 10px;
  padding: 12px 16px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  line-height: 2;
  color: #7dd3fc;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
